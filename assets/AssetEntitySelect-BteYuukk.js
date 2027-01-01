const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/gs1QrUtils-D4SpPNo2.js","assets/rolldown-runtime-aKtaBQYM.js","assets/documentIntegrity-BeAPZOPr.js","assets/systemSettingsService-TKDPcfqG.js","assets/react-BLJmJXjR.js","assets/supabase-Bsml5Um-.js"])))=>i.map(i=>d[i]);
import{i as e,t}from"./rolldown-runtime-aKtaBQYM.js";import{t as n}from"./react-BLJmJXjR.js";import{$ as r,X as i,Y as a,Z as o,et as s,tt as c}from"./assetEnhancementService-CRh8HNMc.js";import{B as l,Bn as u,E as d,Et as f,F as p,Ht as m,I as h,It as g,K as _,Kt as v,L as y,Lt as b,O as x,P as S,Rn as C,St as w,Tt as T,Vt as E,Yt as D,_ as O,bt as k,cn as A,d as j,fn as M,i as N,j as P,ln as F,mn as I,n as L,nn as R,on as z,qt as ee,tn as B,un as te,vn as ne,xt as re,zt as V}from"./supabase-Bsml5Um-.js";import{o as ie}from"./documentIntegrity-BeAPZOPr.js";import{n as H,r as ae}from"./triangle-alert-CNL7TYBf.js";import{a as oe,c as se,d as ce,f as le,i as ue,l as de,n as fe,o as pe,p as me,r as he,s as ge,t as _e,u as ve}from"./hierarchySelectHelpers-BOczPQEH.js";import{a as ye,f as be,n as xe,r as Se,t as Ce}from"./pdfGenerator-BQEPkNg2.js";import{r as we}from"./systemSettingsService-TKDPcfqG.js";var Te=t(((e,t)=>{((n,r)=>{typeof e==`object`&&t!==void 0?t.exports=r():typeof define==`function`&&define.amd?define(r):(n=typeof globalThis<`u`?globalThis:n||self).Dexie=r()})(e,function(){var e=function(t,n){return(e=Object.setPrototypeOf||({__proto__:[]}instanceof Array?function(e,t){e.__proto__=t}:function(e,t){for(var n in t)Object.prototype.hasOwnProperty.call(t,n)&&(e[n]=t[n])}))(t,n)},t=function(){return(t=Object.assign||function(e){for(var t,n=1,r=arguments.length;n<r;n++)for(var i in t=arguments[n])Object.prototype.hasOwnProperty.call(t,i)&&(e[i]=t[i]);return e}).apply(this,arguments)};function n(e,t,n){if(n||arguments.length===2)for(var r,i=0,a=t.length;i<a;i++)!r&&i in t||((r||=Array.prototype.slice.call(t,0,i))[i]=t[i]);return e.concat(r||Array.prototype.slice.call(t))}var r=typeof globalThis<`u`?globalThis:typeof self<`u`?self:typeof window<`u`?window:global,i=Object.keys,a=Array.isArray;function o(e,t){return typeof t==`object`&&i(t).forEach(function(n){e[n]=t[n]}),e}typeof Promise>`u`||r.Promise||(r.Promise=Promise);var s=Object.getPrototypeOf,c={}.hasOwnProperty;function l(e,t){return c.call(e,t)}function u(e,t){typeof t==`function`&&(t=t(s(e))),(typeof Reflect>`u`?i:Reflect.ownKeys)(t).forEach(function(n){f(e,n,t[n])})}var d=Object.defineProperty;function f(e,t,n,r){d(e,t,o(n&&l(n,`get`)&&typeof n.get==`function`?{get:n.get,set:n.set,configurable:!0}:{value:n,configurable:!0,writable:!0},r))}function p(e){return{from:function(t){return e.prototype=Object.create(t.prototype),f(e.prototype,`constructor`,e),{extend:u.bind(null,e.prototype)}}}}var m=Object.getOwnPropertyDescriptor,h=[].slice;function g(e,t,n){return h.call(e,t,n)}function _(e,t){return t(e)}function v(e){if(!e)throw Error(`Assertion Failed`)}function y(e){r.setImmediate?setImmediate(e):setTimeout(e,0)}function b(e,t){if(typeof t==`string`&&l(e,t))return e[t];if(!t)return e;if(typeof t!=`string`){for(var n=[],r=0,i=t.length;r<i;++r){var a=b(e,t[r]);n.push(a)}return n}var o,s=t.indexOf(`.`);return s===-1||(o=e[t.substr(0,s)])==null?void 0:b(o,t.substr(s+1))}function x(e,t,n){if(e&&t!==void 0&&!(`isFrozen`in Object&&Object.isFrozen(e)))if(typeof t!=`string`&&`length`in t){v(typeof n!=`string`&&`length`in n);for(var r=0,i=t.length;r<i;++r)x(e,t[r],n[r])}else{var o=t.indexOf(`.`);if(o!==-1){var s=t.substr(0,o),o=t.substr(o+1);if(o===``)n===void 0?a(e)&&!isNaN(parseInt(s))?e.splice(s,1):delete e[s]:e[s]=n;else{var c=e[s];if(!c||!l(e,s)){if(n===void 0)return;c=e[s]={}}x(c,o,n)}}else n===void 0?a(e)&&!isNaN(parseInt(t))?e.splice(t,1):delete e[t]:e[t]=n}}function S(e){var t,n={};for(t in e)l(e,t)&&(n[t]=e[t]);return n}var C=[].concat;function w(e){return C.apply([],e)}var T=`BigUint64Array,BigInt64Array,Array,Boolean,String,Date,RegExp,Blob,File,FileList,FileSystemFileHandle,FileSystemDirectoryHandle,ArrayBuffer,DataView,Uint8ClampedArray,ImageBitmap,ImageData,Map,Set,CryptoKey`.split(`,`).concat(w([8,16,32,64].map(function(e){return[`Int`,`Uint`,`Float`].map(function(t){return t+e+`Array`})}))).filter(function(e){return r[e]}),E=new Set(T.map(function(e){return r[e]})),D=null;function O(e){return D=new WeakMap,e=function e(t){if(!t||typeof t!=`object`)return t;var n=D.get(t);if(n)return n;if(a(t)){n=[],D.set(t,n);for(var r=0,i=t.length;r<i;++r)n.push(e(t[r]))}else if(E.has(t.constructor))n=t;else{var o,c=s(t);for(o in n=c===Object.prototype?{}:Object.create(c),D.set(t,n),t)l(t,o)&&(n[o]=e(t[o]))}return n}(e),D=null,e}var k={}.toString;function A(e){return k.call(e).slice(8,-1)}var j=typeof Symbol<`u`?Symbol.iterator:`@@iterator`,M=typeof j==`symbol`?function(e){var t;return e!=null&&(t=e[j])&&t.apply(e)}:function(){return null};function N(e,t){t=e.indexOf(t),0<=t&&e.splice(t,1)}var P={};function F(e){var t,n,r,i;if(arguments.length===1){if(a(e))return e.slice();if(this===P&&typeof e==`string`)return[e];if(i=M(e))for(n=[];!(r=i.next()).done;)n.push(r.value);else{if(e==null||typeof(t=e.length)!=`number`)return[e];for(n=Array(t);t--;)n[t]=e[t]}}else for(t=arguments.length,n=Array(t);t--;)n[t]=arguments[t];return n}var I=typeof Symbol<`u`?function(e){return e[Symbol.toStringTag]===`AsyncFunction`}:function(){return!1},T=[`Unknown`,`Constraint`,`Data`,`TransactionInactive`,`ReadOnly`,`Version`,`NotFound`,`InvalidState`,`InvalidAccess`,`Abort`,`Timeout`,`QuotaExceeded`,`Syntax`,`DataClone`],L=[`Modify`,`Bulk`,`OpenFailed`,`VersionChange`,`Schema`,`Upgrade`,`InvalidTable`,`MissingAPI`,`NoSuchDatabase`,`InvalidArgument`,`SubTransaction`,`Unsupported`,`Internal`,`DatabaseClosed`,`PrematureCommit`,`ForeignAwait`].concat(T),R={VersionChanged:`Database version changed by other database connection`,DatabaseClosed:`Database has been closed`,Abort:`Transaction aborted`,TransactionInactive:`Transaction has already completed or failed`,MissingAPI:`IndexedDB API missing. Please visit https://tinyurl.com/y2uuvskb`};function z(e,t){this.name=e,this.message=t}function ee(e,t){return e+`. Errors: `+Object.keys(t).map(function(e){return t[e].toString()}).filter(function(e,t,n){return n.indexOf(e)===t}).join(`
`)}function B(e,t,n,r){this.failures=t,this.failedKeys=r,this.successCount=n,this.message=ee(e,t)}function te(e,t){this.name=`BulkError`,this.failures=Object.keys(t).map(function(e){return t[e]}),this.failuresByPos=t,this.message=ee(e,this.failures)}p(z).from(Error).extend({toString:function(){return this.name+`: `+this.message}}),p(B).from(z),p(te).from(z);var ne=L.reduce(function(e,t){return e[t]=t+`Error`,e},{}),re=z,V=L.reduce(function(e,t){var n=t+`Error`;function r(e,r){this.name=n,e?typeof e==`string`?(this.message=`${e}${r?`
 `+r:``}`,this.inner=r||null):typeof e==`object`&&(this.message=`${e.name} ${e.message}`,this.inner=e):(this.message=R[t]||n,this.inner=null)}return p(r).from(re),e[t]=r,e},{}),ie=(V.Syntax=SyntaxError,V.Type=TypeError,V.Range=RangeError,T.reduce(function(e,t){return e[t+`Error`]=V[t],e},{}));T=L.reduce(function(e,t){return[`Syntax`,`Type`,`Range`].indexOf(t)===-1&&(e[t+`Error`]=V[t]),e},{});function H(){}function ae(e){return e}function oe(e,t){return e==null||e===ae?t:function(n){return t(e(n))}}function se(e,t){return function(){e.apply(this,arguments),t.apply(this,arguments)}}function ce(e,t){return e===H?t:function(){var n=e.apply(this,arguments),r=(n!==void 0&&(arguments[0]=n),this.onsuccess),i=this.onerror,a=(this.onsuccess=null,this.onerror=null,t.apply(this,arguments));return r&&(this.onsuccess=this.onsuccess?se(r,this.onsuccess):r),i&&(this.onerror=this.onerror?se(i,this.onerror):i),a===void 0?n:a}}function le(e,t){return e===H?t:function(){e.apply(this,arguments);var n=this.onsuccess,r=this.onerror;this.onsuccess=this.onerror=null,t.apply(this,arguments),n&&(this.onsuccess=this.onsuccess?se(n,this.onsuccess):n),r&&(this.onerror=this.onerror?se(r,this.onerror):r)}}function ue(e,t){return e===H?t:function(n){var r=e.apply(this,arguments),n=(o(n,r),this.onsuccess),i=this.onerror,a=(this.onsuccess=null,this.onerror=null,t.apply(this,arguments));return n&&(this.onsuccess=this.onsuccess?se(n,this.onsuccess):n),i&&(this.onerror=this.onerror?se(i,this.onerror):i),r===void 0?a===void 0?void 0:a:o(r,a)}}function de(e,t){return e===H?t:function(){return!1!==t.apply(this,arguments)&&e.apply(this,arguments)}}function fe(e,t){return e===H?t:function(){var n=e.apply(this,arguments);if(n&&typeof n.then==`function`){for(var r=this,i=arguments.length,a=Array(i);i--;)a[i]=arguments[i];return n.then(function(){return t.apply(r,a)})}return t.apply(this,arguments)}}T.ModifyError=B,T.DexieError=z,T.BulkError=te;var pe=typeof location<`u`&&/^(http|https):\/\/(localhost|127\.0\.0\.1)/.test(location.href);function me(e){pe=e}var he={},ge=100,_e=typeof Promise>`u`?[]:(L=Promise.resolve(),typeof crypto<`u`&&crypto.subtle?[_e=crypto.subtle.digest(`SHA-512`,new Uint8Array([0])),s(_e),L]:[L,s(L),L]),L=_e[0],ve=_e[1],ve=ve&&ve.then,ye=L&&L.constructor,be=!!_e[2],xe=function(e,t){Oe.push([e,t]),Ce&&=(queueMicrotask(Le),!1)},Se=!0,Ce=!0,we=[],Te=[],Ee=ae,De={id:`global`,global:!0,ref:0,unhandleds:[],onunhandled:H,pgp:!1,env:{},finalize:H},U=De,Oe=[],ke=0,Ae=[];function W(e){if(typeof this!=`object`)throw TypeError(`Promises must be constructed via new`);this._listeners=[],this._lib=!1;var t=this._PSD=U;if(typeof e!=`function`){if(e!==he)throw TypeError(`Not a function`);this._state=arguments[1],this._value=arguments[2],!1===this._state&&Ne(this,this._value)}else this._state=null,this._value=null,++t.ref,function e(t,n){try{n(function(n){if(t._state===null){if(n===t)throw TypeError(`A promise cannot be resolved with itself.`);var r=t._lib&&Re();n&&typeof n.then==`function`?e(t,function(e,t){n instanceof W?n._then(e,t):n.then(e,t)}):(t._state=!0,t._value=n,Pe(t)),r&&ze()}},Ne.bind(null,t))}catch(e){Ne(t,e)}}(this,e)}var je={get:function(){var e=U,t=qe;function n(n,r){var i=this,a=!e.global&&(e!==U||t!==qe),o=a&&!Ze(),s=new W(function(t,s){Fe(i,new Me(rt(n,e,a,o),rt(r,e,a,o),t,s,e))});return this._consoleTask&&(s._consoleTask=this._consoleTask),s}return n.prototype=he,n},set:function(e){f(this,`then`,e&&e.prototype===he?je:{get:function(){return e},set:je.set})}};function Me(e,t,n,r,i){this.onFulfilled=typeof e==`function`?e:null,this.onRejected=typeof t==`function`?t:null,this.resolve=n,this.reject=r,this.psd=i}function Ne(e,t){var n,r;Te.push(t),e._state===null&&(n=e._lib&&Re(),t=Ee(t),e._state=!1,e._value=t,r=e,we.some(function(e){return e._value===r._value})||we.push(r),Pe(e),n)&&ze()}function Pe(e){var t=e._listeners;e._listeners=[];for(var n=0,r=t.length;n<r;++n)Fe(e,t[n]);var i=e._PSD;--i.ref||i.finalize(),ke===0&&(++ke,xe(function(){--ke==0&&Be()},[]))}function Fe(e,t){if(e._state===null)e._listeners.push(t);else{var n=e._state?t.onFulfilled:t.onRejected;if(n===null)return(e._state?t.resolve:t.reject)(e._value);++t.psd.ref,++ke,xe(Ie,[n,e,t])}}function Ie(e,t,n){try{var r,i=t._value;!t._state&&Te.length&&(Te=[]),r=pe&&t._consoleTask?t._consoleTask.run(function(){return e(i)}):e(i),t._state||Te.indexOf(i)!==-1||(e=>{for(var t=we.length;t;)if(we[--t]._value===e._value)return we.splice(t,1)})(t),n.resolve(r)}catch(e){n.reject(e)}finally{--ke==0&&Be(),--n.psd.ref||n.psd.finalize()}}function Le(){nt(De,function(){Re()&&ze()})}function Re(){var e=Se;return Ce=Se=!1,e}function ze(){var e,t,n;do for(;0<Oe.length;)for(e=Oe,Oe=[],n=e.length,t=0;t<n;++t){var r=e[t];r[0].apply(null,r[1])}while(0<Oe.length);Ce=Se=!0}function Be(){for(var e=we,t=(we=[],e.forEach(function(e){e._PSD.onunhandled.call(null,e._value,e)}),Ae.slice(0)),n=t.length;n;)t[--n]()}function Ve(e){return new W(he,!1,e)}function He(e,t){var n=U;return function(){var r=Re(),i=U;try{return et(n,!0),e.apply(this,arguments)}catch(e){t&&t(e)}finally{et(i,!1),r&&ze()}}}u(W.prototype,{then:je,_then:function(e,t){Fe(this,new Me(null,null,e,t,U))},catch:function(e){var t,n;return arguments.length===1?this.then(null,e):(t=e,n=arguments[1],typeof t==`function`?this.then(null,function(e){return(e instanceof t?n:Ve)(e)}):this.then(null,function(e){return(e&&e.name===t?n:Ve)(e)}))},finally:function(e){return this.then(function(t){return W.resolve(e()).then(function(){return t})},function(t){return W.resolve(e()).then(function(){return Ve(t)})})},timeout:function(e,t){var n=this;return e<1/0?new W(function(r,i){var a=setTimeout(function(){return i(new V.Timeout(t))},e);n.then(r,i).finally(clearTimeout.bind(null,a))}):this}}),typeof Symbol<`u`&&Symbol.toStringTag&&f(W.prototype,Symbol.toStringTag,`Dexie.Promise`),De.env=tt(),u(W,{all:function(){var e=F.apply(null,arguments).map(Qe);return new W(function(t,n){e.length===0&&t([]);var r=e.length;e.forEach(function(i,a){return W.resolve(i).then(function(n){e[a]=n,--r||t(e)},n)})})},resolve:function(e){return e instanceof W?e:e&&typeof e.then==`function`?new W(function(t,n){e.then(t,n)}):new W(he,!0,e)},reject:Ve,race:function(){var e=F.apply(null,arguments).map(Qe);return new W(function(t,n){e.map(function(e){return W.resolve(e).then(t,n)})})},PSD:{get:function(){return U},set:function(e){return U=e}},totalEchoes:{get:function(){return qe}},newPSD:Ye,usePSD:nt,scheduler:{get:function(){return xe},set:function(e){xe=e}},rejectionMapper:{get:function(){return Ee},set:function(e){Ee=e}},follow:function(e,t){return new W(function(n,r){return Ye(function(t,n){var r=U;r.unhandleds=[],r.onunhandled=n,r.finalize=se(function(){var e,r=this;e=function(){r.unhandleds.length===0?t():n(r.unhandleds[0])},Ae.push(function t(){e(),Ae.splice(Ae.indexOf(t),1)}),++ke,xe(function(){--ke==0&&Be()},[])},r.finalize),e()},t,n,r)})}}),ye&&(ye.allSettled&&f(W,`allSettled`,function(){var e=F.apply(null,arguments).map(Qe);return new W(function(t){e.length===0&&t([]);var n=e.length,r=Array(n);e.forEach(function(e,i){return W.resolve(e).then(function(e){return r[i]={status:`fulfilled`,value:e}},function(e){return r[i]={status:`rejected`,reason:e}}).then(function(){return--n||t(r)})})})}),ye.any&&typeof AggregateError<`u`&&f(W,`any`,function(){var e=F.apply(null,arguments).map(Qe);return new W(function(t,n){e.length===0&&n(AggregateError([]));var r=e.length,i=Array(r);e.forEach(function(e,a){return W.resolve(e).then(function(e){return t(e)},function(e){i[a]=e,--r||n(AggregateError(i))})})})}),ye.withResolvers)&&(W.withResolvers=ye.withResolvers);var Ue={awaits:0,echoes:0,id:0},We=0,Ge=[],Ke=0,qe=0,Je=0;function Ye(e,t,n,r){var i=U,a=Object.create(i),t=(a.parent=i,a.ref=0,a.global=!1,a.id=++Je,De.env,a.env=be?{Promise:W,PromiseProp:{value:W,configurable:!0,writable:!0},all:W.all,race:W.race,allSettled:W.allSettled,any:W.any,resolve:W.resolve,reject:W.reject}:{},t&&o(a,t),++i.ref,a.finalize=function(){--this.parent.ref||this.parent.finalize()},nt(a,e,n,r));return a.ref===0&&a.finalize(),t}function Xe(){return Ue.id||=++We,++Ue.awaits,Ue.echoes+=ge,Ue.id}function Ze(){return!!Ue.awaits&&(--Ue.awaits==0&&(Ue.id=0),Ue.echoes=Ue.awaits*ge,!0)}function Qe(e){return Ue.echoes&&e&&e.constructor===ye?(Xe(),e.then(function(e){return Ze(),e},function(e){return Ze(),at(e)})):e}function $e(){var e=Ge[Ge.length-1];Ge.pop(),et(e,!1)}function et(e,t){var n,i,a=U;(t?!Ue.echoes||Ke++&&e===U:!Ke||--Ke&&e===U)||queueMicrotask(t?function(e){++qe,Ue.echoes&&--Ue.echoes!=0||(Ue.echoes=Ue.awaits=Ue.id=0),Ge.push(U),et(e,!0)}.bind(null,e):$e),e!==U&&(U=e,a===De&&(De.env=tt()),be)&&(n=De.env.Promise,i=e.env,a.global||e.global)&&(Object.defineProperty(r,"Promise",i.PromiseProp),n.all=i.all,n.race=i.race,n.resolve=i.resolve,n.reject=i.reject,i.allSettled&&(n.allSettled=i.allSettled),i.any)&&(n.any=i.any)}function tt(){var e=r.Promise;return be?{Promise:e,PromiseProp:Object.getOwnPropertyDescriptor(r,`Promise`),all:e.all,race:e.race,allSettled:e.allSettled,any:e.any,resolve:e.resolve,reject:e.reject}:{}}function nt(e,t,n,r,i){var a=U;try{return et(e,!0),t(n,r,i)}finally{et(a,!1)}}function rt(e,t,n,r){return typeof e==`function`?function(){var i=U;n&&Xe(),et(t,!0);try{return e.apply(this,arguments)}finally{et(i,!1),r&&queueMicrotask(Ze)}}:e}function it(e){Promise===ye&&Ue.echoes===0?Ke===0?e():enqueueNativeMicroTask(e):setTimeout(e,0)}(``+ve).indexOf(`[native code]`)===-1&&(Xe=Ze=H);var at=W.reject,ot=`￿`,st=`Invalid key provided. Keys must be of type string, number, Date or Array<string | number | Date>.`,ct=`String expected.`,lt=`__dbnames`,ut=`readonly`,dt=`readwrite`;function ft(e,t){return e?t?function(){return e.apply(this,arguments)&&t.apply(this,arguments)}:e:t}var pt={type:3,lower:-1/0,lowerOpen:!1,upper:[[]],upperOpen:!1};function mt(e){return typeof e!=`string`||/\./.test(e)?function(e){return e}:function(t){return t[e]===void 0&&e in t&&delete(t=O(t))[e],t}}function ht(){throw V.Type(`Entity instances must never be new:ed. Instances are generated by the framework bypassing the constructor.`)}function G(e,t){try{var n=gt(e),r=gt(t);if(n!==r)return n===`Array`?1:r===`Array`?-1:n===`binary`?1:r===`binary`?-1:n===`string`?1:r===`string`?-1:n===`Date`?1:r===`Date`?-1:NaN;switch(n){case`number`:case`Date`:case`string`:return t<e?1:e<t?-1:0;case`binary`:for(var i=_t(e),a=_t(t),o=i.length,s=a.length,c=o<s?o:s,l=0;l<c;++l)if(i[l]!==a[l])return i[l]<a[l]?-1:1;return o===s?0:o<s?-1:1;case`Array`:for(var u=e,d=t,f=u.length,p=d.length,m=f<p?f:p,h=0;h<m;++h){var g=G(u[h],d[h]);if(g!==0)return g}return f===p?0:f<p?-1:1}}catch{}return NaN}function gt(e){var t=typeof e;return t==`object`&&(ArrayBuffer.isView(e)||(t=A(e))===`ArrayBuffer`)?`binary`:t}function _t(e){return e instanceof Uint8Array?e:ArrayBuffer.isView(e)?new Uint8Array(e.buffer,e.byteOffset,e.byteLength):new Uint8Array(e)}function vt(e,t,n){var r=e.schema.yProps;return r?(t&&0<n.numFailures&&(t=t.filter(function(e,t){return!n.failures[t]})),Promise.all(r.map(function(n){return n=n.updatesTable,t?e.db.table(n).where(`k`).anyOf(t).delete():e.db.table(n).clear()})).then(function(){return n})):n}bt.prototype.execute=function(e){var t=this[`@@propmod`];if(t.add!==void 0){var r=t.add;if(a(r))return n(n([],a(e)?e:[],!0),r,!0).sort();if(typeof r==`number`)return(Number(e)||0)+r;if(typeof r==`bigint`)try{return BigInt(e)+r}catch{return BigInt(0)+r}throw TypeError(`Invalid term ${r}`)}if(t.remove!==void 0){var i=t.remove;if(a(i))return a(e)?e.filter(function(e){return!i.includes(e)}).sort():[];if(typeof i==`number`)return Number(e)-i;if(typeof i==`bigint`)try{return BigInt(e)-i}catch{return BigInt(0)-i}throw TypeError(`Invalid subtrahend ${i}`)}return r=(r=t.replacePrefix)?.[0],r&&typeof e==`string`&&e.startsWith(r)?t.replacePrefix[1]+e.substring(r.length):e};var yt=bt;function bt(e){this[`@@propmod`]=e}function xt(e,t){for(var n=i(t),r=n.length,a=!1,o=0;o<r;++o){var s=n[o],c=t[s],l=b(e,s);c instanceof yt?(x(e,s,c.execute(l)),a=!0):l!==c&&(x(e,s,c),a=!0)}return a}Ct.prototype._trans=function(e,t,n){var r=this._tx||U.trans,i=this.name,a=pe&&typeof console<`u`&&console.createTask&&console.createTask(`Dexie: ${e===`readonly`?`read`:`write`} ${this.name}`);function o(e,n,r){if(r.schema[i])return t(r.idbtrans,r);throw new V.NotFound(`Table `+i+` not part of transaction`)}var s=Re();try{var c=r&&r.db._novip===this.db._novip?r===U.trans?r._promise(e,o,n):Ye(function(){return r._promise(e,o,n)},{trans:r,transless:U.transless||U}):function e(t,n,r,i){if(t.idbdb&&(t._state.openComplete||U.letThrough||t._vip)){var a=t._createTransaction(n,r,t._dbSchema);try{a.create(),t._state.PR1398_maxLoop=3}catch(a){return a.name===ne.InvalidState&&t.isOpen()&&0<--t._state.PR1398_maxLoop?(console.warn(`Dexie: Need to reopen db`),t.close({disableAutoOpen:!1}),t.open().then(function(){return e(t,n,r,i)})):at(a)}return a._promise(n,function(e,t){return Ye(function(){return U.trans=a,i(e,t,a)})}).then(function(e){if(n===`readwrite`)try{a.idbtrans.commit()}catch{}return n===`readonly`?e:a._completion.then(function(){return e})})}if(t._state.openComplete)return at(new V.DatabaseClosed(t._state.dbOpenError));if(!t._state.isBeingOpened){if(!t._state.autoOpen)return at(new V.DatabaseClosed);t.open().catch(H)}return t._state.dbReadyPromise.then(function(){return e(t,n,r,i)})}(this.db,e,[this.name],o);return a&&(c._consoleTask=a,c=c.catch(function(e){return console.trace(e),at(e)})),c}finally{s&&ze()}},Ct.prototype.get=function(e,t){var n=this;return e&&e.constructor===Object?this.where(e).first(t):e==null?at(new V.Type(`Invalid argument to Table.get()`)):this._trans(`readonly`,function(t){return n.core.get({trans:t,key:e}).then(function(e){return n.hook.reading.fire(e)})}).then(t)},Ct.prototype.where=function(e){if(typeof e==`string`)return new this.db.WhereClause(this,e);if(a(e))return new this.db.WhereClause(this,`[${e.join(`+`)}]`);var t=i(e);if(t.length===1)return this.where(t[0]).equals(e[t[0]]);var n=this.schema.indexes.concat(this.schema.primKey).filter(function(e){if(e.compound&&t.every(function(t){return 0<=e.keyPath.indexOf(t)})){for(var n=0;n<t.length;++n)if(t.indexOf(e.keyPath[n])===-1)return!1;return!0}return!1}).sort(function(e,t){return e.keyPath.length-t.keyPath.length})[0];if(n&&this.db._maxKey!==ot)return s=n.keyPath.slice(0,t.length),this.where(s).equals(s.map(function(t){return e[t]}));!n&&pe&&console.warn(`The query ${JSON.stringify(e)} on ${this.name} would benefit from a compound index [${t.join(`+`)}]`);var r=this.schema.idxByName;function o(e,t){return G(e,t)===0}var s=t.reduce(function(t,n){var i=t[0],t=t[1],s=r[n],c=e[n];return[i||s,i||!s?ft(t,s&&s.multi?function(e){return e=b(e,n),a(e)&&e.some(function(e){return o(c,e)})}:function(e){return o(c,b(e,n))}):t]},[null,null]),c=s[0],s=s[1];return c?this.where(c.name).equals(e[c.keyPath]).filter(s):n?this.filter(s):this.where(t).equals(``)},Ct.prototype.filter=function(e){return this.toCollection().and(e)},Ct.prototype.count=function(e){return this.toCollection().count(e)},Ct.prototype.offset=function(e){return this.toCollection().offset(e)},Ct.prototype.limit=function(e){return this.toCollection().limit(e)},Ct.prototype.each=function(e){return this.toCollection().each(e)},Ct.prototype.toArray=function(e){return this.toCollection().toArray(e)},Ct.prototype.toCollection=function(){return new this.db.Collection(new this.db.WhereClause(this))},Ct.prototype.orderBy=function(e){return new this.db.Collection(new this.db.WhereClause(this,a(e)?`[${e.join(`+`)}]`:e))},Ct.prototype.reverse=function(){return this.toCollection().reverse()},Ct.prototype.mapToClass=function(t){for(var n=this.db,r=this.name,i=((this.schema.mappedClass=t).prototype instanceof ht&&(t=(t=>{var i=s,a=t;if(typeof a!=`function`&&a!==null)throw TypeError(`Class extends value `+String(a)+` is not a constructor or null`);function o(){this.constructor=i}function s(){return t!==null&&t.apply(this,arguments)||this}return e(i,a),i.prototype=a===null?Object.create(a):(o.prototype=a.prototype,new o),Object.defineProperty(s.prototype,"db",{get:function(){return n},enumerable:!1,configurable:!0}),s.prototype.table=function(){return r},s})(t)),new Set),a=t.prototype;a;a=s(a))Object.getOwnPropertyNames(a).forEach(function(e){return i.add(e)});function o(e){if(!e)return e;var n,r=Object.create(t.prototype);for(n in e)if(!i.has(n))try{r[n]=e[n]}catch{}return r}return this.schema.readHook&&this.hook.reading.unsubscribe(this.schema.readHook),this.schema.readHook=o,this.hook(`reading`,o),t},Ct.prototype.defineClass=function(){return this.mapToClass(function(e){o(this,e)})},Ct.prototype.add=function(e,t){var n=this,r=this.schema.primKey,i=r.auto,a=r.keyPath,o=e;return a&&i&&(o=mt(a)(e)),this._trans(`readwrite`,function(e){return n.core.mutate({trans:e,type:`add`,keys:t==null?null:[t],values:[o]})}).then(function(e){return e.numFailures?W.reject(e.failures[0]):e.lastResult}).then(function(t){if(a)try{x(e,a,t)}catch{}return t})},Ct.prototype.upsert=function(e,t){var n=this,r=this.schema.primKey.keyPath;return this._trans(`readwrite`,function(i){return n.core.get({trans:i,key:e}).then(function(a){var o=a??{};return xt(o,t),r&&x(o,r,e),n.core.mutate({trans:i,type:`put`,values:[o],keys:[e],upsert:!0,updates:{keys:[e],changeSpecs:[t]}}).then(function(e){return e.numFailures?W.reject(e.failures[0]):!!a})})})},Ct.prototype.update=function(e,t){return typeof e!=`object`||a(e)?this.where(`:id`).equals(e).modify(t):(e=b(e,this.schema.primKey.keyPath))===void 0?at(new V.InvalidArgument(`Given object does not contain its primary key`)):this.where(`:id`).equals(e).modify(t)},Ct.prototype.put=function(e,t){var n=this,r=this.schema.primKey,i=r.auto,a=r.keyPath,o=e;return a&&i&&(o=mt(a)(e)),this._trans(`readwrite`,function(e){return n.core.mutate({trans:e,type:`put`,values:[o],keys:t==null?null:[t]})}).then(function(e){return e.numFailures?W.reject(e.failures[0]):e.lastResult}).then(function(t){if(a)try{x(e,a,t)}catch{}return t})},Ct.prototype.delete=function(e){var t=this;return this._trans(`readwrite`,function(n){return t.core.mutate({trans:n,type:`delete`,keys:[e]}).then(function(n){return vt(t,[e],n)}).then(function(e){return e.numFailures?W.reject(e.failures[0]):void 0})})},Ct.prototype.clear=function(){var e=this;return this._trans(`readwrite`,function(t){return e.core.mutate({trans:t,type:`deleteRange`,range:pt}).then(function(t){return vt(e,null,t)})}).then(function(e){return e.numFailures?W.reject(e.failures[0]):void 0})},Ct.prototype.bulkGet=function(e){var t=this;return this._trans(`readonly`,function(n){return t.core.getMany({keys:e,trans:n}).then(function(e){return e.map(function(e){return t.hook.reading.fire(e)})})})},Ct.prototype.bulkAdd=function(e,t,n){var r=this,i=Array.isArray(t)?t:void 0,a=(n||=i?void 0:t)?n.allKeys:void 0;return this._trans(`readwrite`,function(t){var n=r.schema.primKey,o=n.auto,n=n.keyPath;if(n&&i)throw new V.InvalidArgument(`bulkAdd(): keys argument invalid on tables with inbound keys`);if(i&&i.length!==e.length)throw new V.InvalidArgument(`Arguments objects and keys must have the same length`);var s=e.length,o=n&&o?e.map(mt(n)):e;return r.core.mutate({trans:t,type:`add`,keys:i,values:o,wantResults:a}).then(function(e){var t=e.numFailures,n=e.failures;if(t===0)return a?e.results:e.lastResult;throw new te(`${r.name}.bulkAdd(): ${t} of ${s} operations failed`,n)})})},Ct.prototype.bulkPut=function(e,t,n){var r=this,i=Array.isArray(t)?t:void 0,a=(n||=i?void 0:t)?n.allKeys:void 0;return this._trans(`readwrite`,function(t){var n=r.schema.primKey,o=n.auto,n=n.keyPath;if(n&&i)throw new V.InvalidArgument(`bulkPut(): keys argument invalid on tables with inbound keys`);if(i&&i.length!==e.length)throw new V.InvalidArgument(`Arguments objects and keys must have the same length`);var s=e.length,o=n&&o?e.map(mt(n)):e;return r.core.mutate({trans:t,type:`put`,keys:i,values:o,wantResults:a}).then(function(e){var t=e.numFailures,n=e.failures;if(t===0)return a?e.results:e.lastResult;throw new te(`${r.name}.bulkPut(): ${t} of ${s} operations failed`,n)})})},Ct.prototype.bulkUpdate=function(e){var t=this,n=this.core,r=e.map(function(e){return e.key}),i=e.map(function(e){return e.changes}),a=[];return this._trans(`readwrite`,function(o){return n.getMany({trans:o,keys:r,cache:`clone`}).then(function(s){var c=[],l=[],u=(e.forEach(function(e,n){var r=e.key,i=e.changes,o=s[n];if(o){for(var u=0,d=Object.keys(i);u<d.length;u++){var f=d[u],p=i[f];if(f===t.schema.primKey.keyPath){if(G(p,r)!==0)throw new V.Constraint(`Cannot update primary key in bulkUpdate()`)}else x(o,f,p)}a.push(n),c.push(r),l.push(o)}}),c.length);return n.mutate({trans:o,type:`put`,keys:c,values:l,updates:{keys:r,changeSpecs:i}}).then(function(e){var n=e.numFailures,r=e.failures;if(n===0)return u;for(var i=0,o=Object.keys(r);i<o.length;i++){var s,c=o[i],l=a[Number(c)];l!=null&&(s=r[c],delete r[c],r[l]=s)}throw new te(`${t.name}.bulkUpdate(): ${n} of ${u} operations failed`,r)})})})},Ct.prototype.bulkDelete=function(e){var t=this,n=e.length;return this._trans(`readwrite`,function(n){return t.core.mutate({trans:n,type:`delete`,keys:e}).then(function(n){return vt(t,e,n)})}).then(function(e){var r=e.numFailures,i=e.failures;if(r===0)return e.lastResult;throw new te(`${t.name}.bulkDelete(): ${r} of ${n} operations failed`,i)})};var St=Ct;function Ct(){}function wt(e){function t(t,r){if(r){for(var i=arguments.length,a=Array(i-1);--i;)a[i-1]=arguments[i];return n[t].subscribe.apply(null,a),e}if(typeof t==`string`)return n[t]}var n={};t.addEventType=s;for(var r=1,o=arguments.length;r<o;++r)s(arguments[r]);return t;function s(e,r,o){var c,l;if(typeof e!=`object`)return r||=de,l={subscribers:[],fire:o||=H,subscribe:function(e){l.subscribers.indexOf(e)===-1&&(l.subscribers.push(e),l.fire=r(l.fire,e))},unsubscribe:function(e){l.subscribers=l.subscribers.filter(function(t){return t!==e}),l.fire=l.subscribers.reduce(r,o)}},n[e]=t[e]=l;i(c=e).forEach(function(e){var t=c[e];if(a(t))s(e,c[e][0],c[e][1]);else{if(t!==`asap`)throw new V.InvalidArgument(`Invalid event config`);var n=s(e,ae,function(){for(var e=arguments.length,t=Array(e);e--;)t[e]=arguments[e];n.subscribers.forEach(function(e){y(function(){e.apply(null,t)})})})}})}}function Tt(e,t){return p(t).from({prototype:e}),t}function Et(e,t){return!(e.filter||e.algorithm||e.or)&&(t?e.justLimit:!e.replayFilter)}function Dt(e,t){e.filter=ft(e.filter,t)}function Ot(e,t,n){var r=e.replayFilter;e.replayFilter=r?function(){return ft(r(),t())}:t,e.justLimit=n&&!r}function kt(e,t){if(e.isPrimKey)return t.primaryKey;var n=t.getIndexByKeyPath(e.index);if(n)return n;throw new V.Schema(`KeyPath `+e.index+` on object store `+t.name+` is not indexed`)}function At(e,t,n){var r=kt(e,t.schema);return t.openCursor({trans:n,values:!e.keysOnly,reverse:e.dir===`prev`,unique:!!e.unique,query:{index:r,range:e.range}})}function jt(e,t,n,r){var i,a,o=e.replayFilter?ft(e.filter,e.replayFilter()):e.filter;return e.or?(i={},a=function(e,n,r){var a,s;o&&!o(n,r,function(e){return n.stop(e)},function(e){return n.fail(e)})||((s=``+(a=n.primaryKey))==`[object ArrayBuffer]`&&(s=``+new Uint8Array(a)),l(i,s))||(i[s]=!0,t(e,n,r))},Promise.all([e.or._iterate(a,n),Mt(At(e,r,n),e.algorithm,a,!e.keysOnly&&e.valueMapper)])):Mt(At(e,r,n),ft(e.algorithm,o),t,!e.keysOnly&&e.valueMapper)}function Mt(e,t,n,r){var i=He(r?function(e,t,i){return n(r(e),t,i)}:n);return e.then(function(e){if(e)return e.start(function(){var n=function(){return e.continue()};t&&!t(e,function(e){return n=e},function(t){e.stop(t),n=H},function(t){e.fail(t),n=H})||i(e.value,e,function(e){return n=e}),n()})})}K.prototype._read=function(e,t){var n=this._ctx;return n.error?n.table._trans(null,at.bind(null,n.error)):n.table._trans(`readonly`,e).then(t)},K.prototype._write=function(e){var t=this._ctx;return t.error?t.table._trans(null,at.bind(null,t.error)):t.table._trans(`readwrite`,e,`locked`)},K.prototype._addAlgorithm=function(e){var t=this._ctx;t.algorithm=ft(t.algorithm,e)},K.prototype._iterate=function(e,t){return jt(this._ctx,e,t,this._ctx.table.core)},K.prototype.clone=function(e){var t=Object.create(this.constructor.prototype),n=Object.create(this._ctx);return e&&o(n,e),t._ctx=n,t},K.prototype.raw=function(){return this._ctx.valueMapper=null,this},K.prototype.each=function(e){var t=this._ctx;return this._read(function(n){return jt(t,e,n,t.table.core)})},K.prototype.count=function(e){var t=this;return this._read(function(e){var n,r=t._ctx,i=r.table.core;return Et(r,!0)?i.count({trans:e,query:{index:kt(r,i.schema),range:r.range}}).then(function(e){return Math.min(e,r.limit)}):(n=0,jt(r,function(){return++n,!1},e,i).then(function(){return n}))}).then(e)},K.prototype.sortBy=function(e,t){var n=e.split(`.`).reverse(),r=n[0],i=n.length-1;function a(e,t){return t?a(e[n[t]],t-1):e[r]}var o=this._ctx.dir===`next`?1:-1;function s(e,t){return G(a(e,i),a(t,i))*o}return this.toArray(function(e){return e.slice().sort(s)}).then(t)},K.prototype.toArray=function(e){var t=this;return this._read(function(e){var n,r,i,a=t._ctx;return Et(a,!0)&&0<a.limit?(n=a.valueMapper,r=kt(a,a.table.core.schema),a.table.core.query({trans:e,limit:a.limit,values:!0,direction:a.dir===`prev`?`prev`:void 0,query:{index:r,range:a.range}}).then(function(e){return e=e.result,n?e.map(n):e})):(i=[],jt(a,function(e){return i.push(e)},e,a.table.core).then(function(){return i}))},e)},K.prototype.offset=function(e){var t=this._ctx;return e<=0||(t.offset+=e,Et(t)?Ot(t,function(){var t=e;return function(e,n){return t===0||(t===1?--t:n(function(){e.advance(t),t=0}),!1)}}):Ot(t,function(){var t=e;return function(){return--t<0}})),this},K.prototype.limit=function(e){return this._ctx.limit=Math.min(this._ctx.limit,e),Ot(this._ctx,function(){var t=e;return function(e,n,r){return--t<=0&&n(r),0<=t}},!0),this},K.prototype.until=function(e,t){return Dt(this._ctx,function(n,r,i){return!e(n.value)||(r(i),t)}),this},K.prototype.first=function(e){return this.limit(1).toArray(function(e){return e[0]}).then(e)},K.prototype.last=function(e){return this.reverse().first(e)},K.prototype.filter=function(e){var t;return Dt(this._ctx,function(t){return e(t.value)}),(t=this._ctx).isMatch=ft(t.isMatch,e),this},K.prototype.and=function(e){return this.filter(e)},K.prototype.or=function(e){return new this.db.WhereClause(this._ctx.table,e,this)},K.prototype.reverse=function(){return this._ctx.dir=this._ctx.dir===`prev`?`next`:`prev`,this._ondirectionchange&&this._ondirectionchange(this._ctx.dir),this},K.prototype.desc=function(){return this.reverse()},K.prototype.eachKey=function(e){var t=this._ctx;return t.keysOnly=!t.isMatch,this.each(function(t,n){e(n.key,n)})},K.prototype.eachUniqueKey=function(e){return this._ctx.unique=`unique`,this.eachKey(e)},K.prototype.eachPrimaryKey=function(e){var t=this._ctx;return t.keysOnly=!t.isMatch,this.each(function(t,n){e(n.primaryKey,n)})},K.prototype.keys=function(e){var t=this._ctx,n=(t.keysOnly=!t.isMatch,[]);return this.each(function(e,t){n.push(t.key)}).then(function(){return n}).then(e)},K.prototype.primaryKeys=function(e){var t=this._ctx;if(Et(t,!0)&&0<t.limit)return this._read(function(e){var n=kt(t,t.table.core.schema);return t.table.core.query({trans:e,values:!1,limit:t.limit,direction:t.dir===`prev`?`prev`:void 0,query:{index:n,range:t.range}})}).then(function(e){return e.result}).then(e);t.keysOnly=!t.isMatch;var n=[];return this.each(function(e,t){n.push(t.primaryKey)}).then(function(){return n}).then(e)},K.prototype.uniqueKeys=function(e){return this._ctx.unique=`unique`,this.keys(e)},K.prototype.firstKey=function(e){return this.limit(1).keys(function(e){return e[0]}).then(e)},K.prototype.lastKey=function(e){return this.reverse().firstKey(e)},K.prototype.distinct=function(){var e,t=this._ctx,t=t.index&&t.table.schema.idxByName[t.index];return t&&t.multi&&(e={},Dt(this._ctx,function(t){var t=t.primaryKey.toString(),n=l(e,t);return e[t]=!0,!n})),this},K.prototype.modify=function(e){var t=this,n=this._ctx;return this._write(function(r){function a(e,t){var n=t.failures;p+=e-t.numFailures;for(var r=0,a=i(n);r<a.length;r++){var o=a[r];f.push(n[o])}}var o=typeof e==`function`?e:function(t){return xt(t,e)},s=n.table.core,c=s.schema.primaryKey,l=c.outbound,u=c.extractKey,d=200,c=t.db._options.modifyChunkSize,f=(c&&(d=typeof c==`object`?c[s.name]||c[`*`]||200:c),[]),p=0,m=[],h=e===Pt;return t.clone().primaryKeys().then(function(t){function i(f){var p=Math.min(d,t.length-f),m=t.slice(f,f+p);return(h?Promise.resolve([]):s.getMany({trans:r,keys:m,cache:`immutable`})).then(function(g){var _=[],v=[],y=l?[]:null,b=h?m:[];if(!h)for(var x=0;x<p;++x){var S=g[x],C={value:O(S),primKey:t[f+x]};!1!==o.call(C,C.value,C)&&(C.value==null?b.push(t[f+x]):l||G(u(S),u(C.value))===0?(v.push(C.value),l&&y.push(t[f+x])):(b.push(t[f+x]),_.push(C.value)))}return Promise.resolve(0<_.length&&s.mutate({trans:r,type:`add`,values:_}).then(function(e){for(var t in e.failures)b.splice(parseInt(t),1);a(_.length,e)})).then(function(){return(0<v.length||c&&typeof e==`object`)&&s.mutate({trans:r,type:`put`,keys:y,values:v,criteria:c,changeSpec:typeof e!=`function`&&e,isAdditionalChunk:0<f}).then(function(e){return a(v.length,e)})}).then(function(){return(0<b.length||c&&h)&&s.mutate({trans:r,type:`delete`,keys:b,criteria:c,isAdditionalChunk:0<f}).then(function(e){return vt(n.table,b,e)}).then(function(e){return a(b.length,e)})}).then(function(){return t.length>f+p&&i(f+d)})})}var c=Et(n)&&n.limit===1/0&&(typeof e!=`function`||h)&&{index:n.index,range:n.range};return i(0).then(function(){if(0<f.length)throw new B(`Error modifying one or more objects`,f,p,m);return t.length})})})},K.prototype.delete=function(){var e=this._ctx,t=e.range;return!Et(e)||e.table.schema.yProps||!e.isPrimKey&&t.type!==3?this.modify(Pt):this._write(function(n){var r=e.table.core.schema.primaryKey,i=t;return e.table.core.count({trans:n,query:{index:r,range:i}}).then(function(t){return e.table.core.mutate({trans:n,type:`deleteRange`,range:i}).then(function(e){var n=e.failures,e=e.numFailures;if(e)throw new B(`Could not delete some values`,Object.keys(n).map(function(e){return n[e]}),t-e);return t-e})})})};var Nt=K;function K(){}var Pt=function(e,t){return t.value=null};function Ft(e,t){return e<t?-1:e===t?0:1}function It(e,t){return t<e?-1:e===t?0:1}function Lt(e,t,n){return e=e instanceof q?new e.Collection(e):e,e._ctx.error=new(n||TypeError)(t),e}function Rt(e){return new e.Collection(e,function(){return Vt(``)}).limit(0)}function zt(e,t,n,r){var i,a,o,s,c,l,u,d=n.length;if(!n.every(function(e){return typeof e==`string`}))return Lt(e,ct);function f(e){i=e===`next`?function(e){return e.toUpperCase()}:function(e){return e.toLowerCase()},a=e===`next`?function(e){return e.toLowerCase()}:function(e){return e.toUpperCase()},o=e===`next`?Ft:It;var t=n.map(function(e){return{lower:a(e),upper:i(e)}}).sort(function(e,t){return o(e.lower,t.lower)});s=t.map(function(e){return e.upper}),c=t.map(function(e){return e.lower}),u=(l=e)===`next`?``:r}f(`next`);var e=new e.Collection(e,function(){return Bt(s[0],c[d-1]+r)}),p=(e._ondirectionchange=function(e){f(e)},0);return e._addAlgorithm(function(e,n,r){var i=e.key;if(typeof i==`string`){var f=a(i);if(t(f,c,p))return!0;for(var m=null,h=p;h<d;++h){var g=((e,t,n,r,i,a)=>{for(var o=Math.min(e.length,r.length),s=-1,c=0;c<o;++c){var l=t[c];if(l!==r[c])return i(e[c],n[c])<0?e.substr(0,c)+n[c]+n.substr(c+1):i(e[c],r[c])<0?e.substr(0,c)+r[c]+n.substr(c+1):0<=s?e.substr(0,s)+t[s]+n.substr(s+1):null;i(e[c],l)<0&&(s=c)}return o<r.length&&a===`next`?e+n.substr(e.length):o<e.length&&a===`prev`?e.substr(0,n.length):s<0?null:e.substr(0,s)+r[s]+n.substr(s+1)})(i,f,s[h],c[h],o,l);g===null&&m===null?p=h+1:(m===null||0<o(m,g))&&(m=g)}n(m===null?r:function(){e.continue(m+u)})}return!1}),e}function Bt(e,t,n,r){return{type:2,lower:e,upper:t,lowerOpen:n,upperOpen:r}}function Vt(e){return{type:1,lower:e,upper:e}}Object.defineProperty(J.prototype,"Collection",{get:function(){return this._ctx.table.db.Collection},enumerable:!1,configurable:!0}),J.prototype.between=function(e,t,n,r){n=!1!==n,r=!0===r;try{return 0<this._cmp(e,t)||this._cmp(e,t)===0&&(n||r)&&(!n||!r)?Rt(this):new this.Collection(this,function(){return Bt(e,t,!n,!r)})}catch{return Lt(this,st)}},J.prototype.equals=function(e){return e==null?Lt(this,st):new this.Collection(this,function(){return Vt(e)})},J.prototype.above=function(e){return e==null?Lt(this,st):new this.Collection(this,function(){return Bt(e,void 0,!0)})},J.prototype.aboveOrEqual=function(e){return e==null?Lt(this,st):new this.Collection(this,function(){return Bt(e,void 0,!1)})},J.prototype.below=function(e){return e==null?Lt(this,st):new this.Collection(this,function(){return Bt(void 0,e,!1,!0)})},J.prototype.belowOrEqual=function(e){return e==null?Lt(this,st):new this.Collection(this,function(){return Bt(void 0,e)})},J.prototype.startsWith=function(e){return typeof e==`string`?this.between(e,e+ot,!0,!0):Lt(this,ct)},J.prototype.startsWithIgnoreCase=function(e){return e===``?this.startsWith(e):zt(this,function(e,t){return e.indexOf(t[0])===0},[e],ot)},J.prototype.equalsIgnoreCase=function(e){return zt(this,function(e,t){return e===t[0]},[e],``)},J.prototype.anyOfIgnoreCase=function(){var e=F.apply(P,arguments);return e.length===0?Rt(this):zt(this,function(e,t){return t.indexOf(e)!==-1},e,``)},J.prototype.startsWithAnyOfIgnoreCase=function(){var e=F.apply(P,arguments);return e.length===0?Rt(this):zt(this,function(e,t){return t.some(function(t){return e.indexOf(t)===0})},e,ot)},J.prototype.anyOf=function(){var e,t,n=this,r=F.apply(P,arguments),i=this._cmp;try{r.sort(i)}catch{return Lt(this,st)}return r.length===0?Rt(this):((e=new this.Collection(this,function(){return Bt(r[0],r[r.length-1])}))._ondirectionchange=function(e){i=e===`next`?n._ascending:n._descending,r.sort(i)},t=0,e._addAlgorithm(function(e,n,a){for(var o=e.key;0<i(o,r[t]);)if(++t===r.length)return n(a),!1;return i(o,r[t])===0||(n(function(){e.continue(r[t])}),!1)}),e)},J.prototype.notEqual=function(e){return this.inAnyRange([[-1/0,e],[e,this.db._maxKey]],{includeLowers:!1,includeUppers:!1})},J.prototype.noneOf=function(){var e=F.apply(P,arguments);if(e.length===0)return new this.Collection(this);try{e.sort(this._ascending)}catch{return Lt(this,st)}var t=e.reduce(function(e,t){return e?e.concat([[e[e.length-1][1],t]]):[[-1/0,t]]},null);return t.push([e[e.length-1],this.db._maxKey]),this.inAnyRange(t,{includeLowers:!1,includeUppers:!1})},J.prototype.inAnyRange=function(e,t){var n=this,r=this._cmp,i=this._ascending,a=this._descending,o=this._min,s=this._max;if(e.length===0)return Rt(this);if(!e.every(function(e){return e[0]!==void 0&&e[1]!==void 0&&i(e[0],e[1])<=0}))return Lt(this,`First argument to inAnyRange() must be an Array of two-value Arrays [lower,upper] where upper must not be lower than lower`,V.InvalidArgument);var c=!t||!1!==t.includeLowers,l=t&&!0===t.includeUppers,u,d=i;function f(e,t){return d(e[0],t[0])}try{(u=e.reduce(function(e,t){for(var n=0,i=e.length;n<i;++n){var a=e[n];if(r(t[0],a[1])<0&&0<r(t[1],a[0])){a[0]=o(a[0],t[0]),a[1]=s(a[1],t[1]);break}}return n===i&&e.push(t),e},[])).sort(f)}catch{return Lt(this,st)}var p=0,m=l?function(e){return 0<i(e,u[p][1])}:function(e){return 0<=i(e,u[p][1])},h=c?function(e){return 0<a(e,u[p][0])}:function(e){return 0<=a(e,u[p][0])},g=m,t=new this.Collection(this,function(){return Bt(u[0][0],u[u.length-1][1],!c,!l)});return t._ondirectionchange=function(e){d=e===`next`?(g=m,i):(g=h,a),u.sort(f)},t._addAlgorithm(function(e,t,r){for(var a,o=e.key;g(o);)if(++p===u.length)return t(r),!1;return!m(a=o)&&!h(a)||(n._cmp(o,u[p][1])===0||n._cmp(o,u[p][0])===0||t(function(){d===i?e.continue(u[p][0]):e.continue(u[p][1])}),!1)}),t},J.prototype.startsWithAnyOf=function(){var e=F.apply(P,arguments);return e.every(function(e){return typeof e==`string`})?e.length===0?Rt(this):this.inAnyRange(e.map(function(e){return[e,e+ot]})):Lt(this,`startsWithAnyOf() only works with strings`)};var q=J;function J(){}function Y(e){return He(function(t){return Ht(t),e(t.target.error),!1})}function Ht(e){e.stopPropagation&&e.stopPropagation(),e.preventDefault&&e.preventDefault()}var Ut=`storagemutated`,X=`x-storagemutated-1`,Z=wt(null,Ut),Wt=(Gt.prototype._lock=function(){return v(!U.global),++this._reculock,this._reculock!==1||U.global||(U.lockOwnerFor=this),this},Gt.prototype._unlock=function(){if(v(!U.global),--this._reculock==0)for(U.global||(U.lockOwnerFor=null);0<this._blockedFuncs.length&&!this._locked();){var e=this._blockedFuncs.shift();try{nt(e[1],e[0])}catch{}}return this},Gt.prototype._locked=function(){return this._reculock&&U.lockOwnerFor!==this},Gt.prototype.create=function(e){var t=this;if(this.mode){var n=this.db.idbdb,r=this.db._state.dbOpenError;if(v(!this.idbtrans),!e&&!n)switch(r&&r.name){case`DatabaseClosedError`:throw new V.DatabaseClosed(r);case`MissingAPIError`:throw new V.MissingAPI(r.message,r);default:throw new V.OpenFailed(r)}if(!this.active)throw new V.TransactionInactive;v(this._completion._state===null),(e=this.idbtrans=e||(this.db.core||n).transaction(this.storeNames,this.mode,{durability:this.chromeTransactionDurability})).onerror=He(function(n){Ht(n),t._reject(e.error)}),e.onabort=He(function(n){Ht(n),t.active&&t._reject(new V.Abort(e.error)),t.active=!1,t.on(`abort`).fire(n)}),e.oncomplete=He(function(){t.active=!1,t._resolve(),`mutatedParts`in e&&Z.storagemutated.fire(e.mutatedParts)})}return this},Gt.prototype._promise=function(e,t,n){var r,i=this;return e===`readwrite`&&this.mode!==`readwrite`?at(new V.ReadOnly(`Transaction is readonly`)):this.active?this._locked()?new W(function(r,a){i._blockedFuncs.push([function(){i._promise(e,t,n).then(r,a)},U])}):n?Ye(function(){var e=new W(function(e,n){i._lock();var r=t(e,n,i);r&&r.then&&r.then(e,n)});return e.finally(function(){return i._unlock()}),e._lib=!0,e}):((r=new W(function(e,n){var r=t(e,n,i);r&&r.then&&r.then(e,n)}))._lib=!0,r):at(new V.TransactionInactive)},Gt.prototype._root=function(){return this.parent?this.parent._root():this},Gt.prototype.waitFor=function(e){var t,n=this._root(),r=W.resolve(e),i=(n._waitingFor?n._waitingFor=n._waitingFor.then(function(){return r}):(n._waitingFor=r,n._waitingQueue=[],t=n.idbtrans.objectStore(n.storeNames[0]),function e(){for(++n._spinCount;n._waitingQueue.length;)n._waitingQueue.shift()();n._waitingFor&&(t.get(-1/0).onsuccess=e)}()),n._waitingFor);return new W(function(e,t){r.then(function(t){return n._waitingQueue.push(He(e.bind(null,t)))},function(e){return n._waitingQueue.push(He(t.bind(null,e)))}).finally(function(){n._waitingFor===i&&(n._waitingFor=null)})})},Gt.prototype.abort=function(){this.active&&(this.active=!1,this.idbtrans&&this.idbtrans.abort(),this._reject(new V.Abort))},Gt.prototype.table=function(e){var t=this._memoizedTables||={};if(l(t,e))return t[e];var n=this.schema[e];if(n)return(n=new this.db.Table(e,n,this)).core=this.db.core.table(e),t[e]=n;throw new V.NotFound(`Table `+e+` not part of transaction`)},Gt);function Gt(){}function Kt(e,t,n,r,i,a,o,s){return{name:e,keyPath:t,unique:n,multi:r,auto:i,compound:a,src:(n&&!o?`&`:``)+(r?`*`:``)+(i?`++`:``)+qt(t),type:s}}function qt(e){return typeof e==`string`?e:e?`[`+[].join.call(e,`+`)+`]`:``}function Jt(e,t,n){return{name:e,primKey:t,indexes:n,mappedClass:null,idxByName:(r=function(e){return[e.name,e]},n.reduce(function(e,t,n){return t=r(t,n),t&&(e[t[0]]=t[1]),e},{}))};var r}var Yt=function(e){try{return e.only([[]]),Yt=function(){return[[]]},[[]]}catch{return Yt=function(){return ot},ot}};function Xt(e){return e==null?function(){}:typeof e==`string`?(t=e).split(`.`).length===1?function(e){return e[t]}:function(e){return b(e,t)}:function(t){return b(t,e)};var t}function Zt(e){return[].slice.call(e)}var Qt=0;function $t(e){return e==null?`:id`:typeof e==`string`?e:`[${e.join(`+`)}]`}function en(e,t,n){function r(e){if(e.type===3)return null;if(e.type===4)throw Error(`Cannot convert never type to IDBKeyRange`);var n=e.lower,r=e.upper,i=e.lowerOpen,e=e.upperOpen;return n===void 0?r===void 0?null:t.upperBound(r,!!e):r===void 0?t.lowerBound(n,!!i):t.bound(n,r,!!i,!!e)}function i(e){var t,n,i=e.name;return{name:i,schema:e,mutate:function(e){var t=e.trans,n=e.type,a=e.keys,o=e.values,s=e.range;return new Promise(function(e,c){e=He(e);var l=t.objectStore(i),u=l.keyPath==null,d=n===`put`||n===`add`;if(!d&&n!==`delete`&&n!==`deleteRange`)throw Error(`Invalid operation type: `+n);var f,p=(a||o||{length:1}).length;if(a&&o&&a.length!==o.length)throw Error(`Given keys array must have same length as given values array.`);if(p===0)return e({numFailures:0,failures:{},results:[],lastResult:void 0});function m(e){++_,Ht(e)}var h=[],g=[],_=0;if(n===`deleteRange`){if(s.type===4)return e({numFailures:_,failures:g,results:[],lastResult:void 0});s.type===3?h.push(f=l.clear()):h.push(f=l.delete(r(s)))}else{var u=d?u?[o,a]:[o,null]:[a,null],v=u[0],y=u[1];if(d)for(var b=0;b<p;++b)h.push(f=y&&y[b]!==void 0?l[n](v[b],y[b]):l[n](v[b])),f.onerror=m;else for(b=0;b<p;++b)h.push(f=l[n](v[b])),f.onerror=m}function x(t){t=t.target.result,h.forEach(function(e,t){return e.error!=null&&(g[t]=e.error)}),e({numFailures:_,failures:g,results:n===`delete`?a:h.map(function(e){return e.result}),lastResult:t})}f.onerror=function(e){m(e),x(e)},f.onsuccess=x})},getMany:function(e){var t=e.trans,n=e.keys;return new Promise(function(e,r){e=He(e);for(var a,o=t.objectStore(i),s=n.length,c=Array(s),l=0,u=0,d=function(t){t=t.target,c[t._pos]=t.result,++u===l&&e(c)},f=Y(r),p=0;p<s;++p)n[p]!=null&&((a=o.get(n[p]))._pos=p,a.onsuccess=d,a.onerror=f,++l);l===0&&e(c)})},get:function(e){var t=e.trans,n=e.key;return new Promise(function(e,r){e=He(e);var a=t.objectStore(i).get(n);a.onsuccess=function(t){return e(t.target.result)},a.onerror=Y(r)})},query:(t=c,n=l,function(e){return new Promise(function(a,o){a=He(a);var s,c,l,u,d=e.trans,f=e.values,p=e.limit,m=e.query,h=(h=e.direction)??`next`,g=p===1/0?void 0:p,_=m.index,m=m.range,d=d.objectStore(i),d=_.isPrimaryKey?d:d.index(_.name),_=r(m);if(p===0)return a({result:[]});n?(m={query:_,count:g,direction:h},(s=f?d.getAll(m):d.getAllKeys(m)).onsuccess=function(e){return a({result:e.target.result})},s.onerror=Y(o)):t&&h===`next`?((s=f?d.getAll(_,g):d.getAllKeys(_,g)).onsuccess=function(e){return a({result:e.target.result})},s.onerror=Y(o)):(c=0,l=!f&&`openKeyCursor`in d?d.openKeyCursor(_,h):d.openCursor(_,h),u=[],l.onsuccess=function(){var e=l.result;return!e||(u.push(f?e.value:e.primaryKey),++c===p)?a({result:u}):void e.continue()},l.onerror=Y(o))})}),openCursor:function(e){var t=e.trans,n=e.values,a=e.query,o=e.reverse,s=e.unique;return new Promise(function(e,c){e=He(e);var l=a.index,u=a.range,d=t.objectStore(i),d=l.isPrimaryKey?d:d.index(l.name),l=o?s?`prevunique`:`prev`:s?`nextunique`:`next`,f=!n&&`openKeyCursor`in d?d.openKeyCursor(r(u),l):d.openCursor(r(u),l);f.onerror=Y(c),f.onsuccess=He(function(n){var r,i,a,o,s=f.result;s?(s.___id=++Qt,s.done=!1,r=s.continue.bind(s),i=(i=s.continuePrimaryKey)&&i.bind(s),a=s.advance.bind(s),o=function(){throw Error(`Cursor not stopped`)},s.trans=t,s.stop=s.continue=s.continuePrimaryKey=s.advance=function(){throw Error(`Cursor not started`)},s.fail=He(c),s.next=function(){var e=this,t=1;return this.start(function(){return t--?e.continue():e.stop()}).then(function(){return e})},s.start=function(e){function t(){if(f.result)try{e()}catch(e){s.fail(e)}else s.done=!0,s.start=function(){throw Error(`Cursor behind last entry`)},s.stop()}var n=new Promise(function(e,t){e=He(e),f.onerror=Y(t),s.fail=t,s.stop=function(t){s.stop=s.continue=s.continuePrimaryKey=s.advance=o,e(t)}});return f.onsuccess=He(function(e){f.onsuccess=t,t()}),s.continue=r,s.continuePrimaryKey=i,s.advance=a,t(),n},e(s)):e(null)},c)})},count:function(e){var t=e.query,n=e.trans,a=t.index,o=t.range;return new Promise(function(e,t){var s=n.objectStore(i),s=a.isPrimaryKey?s:s.index(a.name),c=r(o),c=c?s.count(c):s.count();c.onsuccess=He(function(t){return e(t.target.result)}),c.onerror=Y(t)})}}}o=n,s=Zt((n=e).objectStoreNames),u=0<s.length?o.objectStore(s[0]):{};var o,n={schema:{name:n.name,tables:s.map(function(e){return o.objectStore(e)}).map(function(e){var t=e.keyPath,n=e.autoIncrement,r=a(t),i={},r={name:e.name,primaryKey:{name:null,isPrimaryKey:!0,outbound:t==null,compound:r,keyPath:t,autoIncrement:n,unique:!0,extractKey:Xt(t)},indexes:Zt(e.indexNames).map(function(t){return e.index(t)}).map(function(e){var t=e.name,n=e.unique,r=e.multiEntry,e=e.keyPath,t={name:t,compound:a(e),keyPath:e,unique:n,multiEntry:r,extractKey:Xt(e)};return i[$t(e)]=t}),getIndexByKeyPath:function(e){return i[$t(e)]}};return i[`:id`]=r.primaryKey,t!=null&&(i[$t(t)]=r.primaryKey),r})},hasGetAll:0<s.length&&`getAll`in u&&!(typeof navigator<`u`&&/Safari/.test(navigator.userAgent)&&!/(Chrome\/|Edge\/)/.test(navigator.userAgent)&&[].concat(navigator.userAgent.match(/Safari\/(\d*)/))[1]<604),hasIdb3Features:`getAllRecords`in u},s=n.schema,c=n.hasGetAll,l=n.hasIdb3Features,u=s.tables.map(i),d={};return u.forEach(function(e){return d[e.name]=e}),{stack:`dbcore`,transaction:e.transaction.bind(e),table:function(e){if(d[e])return d[e];throw Error(`Table '${e}' not found`)},MIN_KEY:-1/0,MAX_KEY:Yt(t),schema:s}}function tn(e,n,r,i){return r=r.IDBKeyRange,n=en(n,r,i),{dbcore:e.dbcore.reduce(function(e,n){return n=n.create,t(t({},e),n(e))},n)}}function nn(e,t){var n=t.db,n=tn(e._middlewares,n,e._deps,t);e.core=n.dbcore,e.tables.forEach(function(t){var n=t.name;e.core.schema.tables.some(function(e){return e.name===n})&&(t.core=e.core.table(n),e[n]instanceof e.Table)&&(e[n].core=t.core)})}function rn(e,t,n,r){n.forEach(function(n){var i=r[n];t.forEach(function(t){var r=function e(t,n){return m(t,n)||(t=s(t))&&e(t,n)}(t,n);(!r||`value`in r&&r.value===void 0)&&(t===e.Transaction.prototype||t instanceof e.Transaction?f(t,n,{get:function(){return this.table(n)},set:function(e){d(this,n,{value:e,writable:!0,configurable:!0,enumerable:!0})}}):t[n]=new e.Table(n,i))})})}function an(e,t){t.forEach(function(t){for(var n in t)t[n]instanceof e.Table&&delete t[n]})}function on(e,t){return e._cfg.version-t._cfg.version}function sn(e,t,n,r){var a=e._dbSchema,o=(n.objectStoreNames.contains(`$meta`)&&!a.$meta&&(a.$meta=Jt(`$meta`,mn(``)[0],[]),e._storeNames.push(`$meta`)),e._createTransaction(`readwrite`,e._storeNames,a)),s=(o.create(n),o._completion.catch(r),o._reject.bind(o)),c=U.transless||U;Ye(function(){if(U.trans=o,U.transless=c,t!==0)return nn(e,n),l=t,((r=o).storeNames.includes(`$meta`)?r.table(`$meta`).get(`version`).then(function(e){return e??l}):W.resolve(l)).then(function(t){var r=e,a=t,s=o,c=n,l=[],t=r._versions,u=r._dbSchema=Q(0,r.idbdb,c);return(t=t.filter(function(e){return e._cfg.version>=a})).length===0?W.resolve():(t.forEach(function(e){l.push(function(){var t,n,o,l=u,d=e._cfg.dbschema,f=(pn(r,l,c),pn(r,d,c),u=r._dbSchema=d,ln(l,d)),p=(f.add.forEach(function(e){un(c,e[0],e[1].primKey,e[1].indexes)}),f.change.forEach(function(e){if(e.recreate)throw new V.Upgrade(`Not yet support for changing primary key`);var t=c.objectStore(e.name);e.add.forEach(function(e){return fn(t,e)}),e.change.forEach(function(e){t.deleteIndex(e.name),fn(t,e)}),e.del.forEach(function(e){return t.deleteIndex(e)})}),e._cfg.contentUpgrade);if(p&&e._cfg.version>a)return nn(r,c),s._memoizedTables={},t=S(d),f.del.forEach(function(e){t[e]=l[e]}),an(r,[r.Transaction.prototype]),rn(r,[r.Transaction.prototype],i(t),t),s.schema=t,(n=I(p))&&Xe(),d=W.follow(function(){var e;(o=p(s))&&n&&(e=Ze.bind(null,null),o.then(e,e))}),o&&typeof o.then==`function`?W.resolve(o):d.then(function(){return o})}),l.push(function(t){var n=e._cfg.dbschema,i=t;[].slice.call(i.db.objectStoreNames).forEach(function(e){return n[e]==null&&i.db.deleteObjectStore(e)}),an(r,[r.Transaction.prototype]),rn(r,[r.Transaction.prototype],r._storeNames,r._dbSchema),s.schema=r._dbSchema}),l.push(function(t){r.idbdb.objectStoreNames.contains(`$meta`)&&(Math.ceil(r.idbdb.version/10)===e._cfg.version?(r.idbdb.deleteObjectStore(`$meta`),delete r._dbSchema.$meta,r._storeNames=r._storeNames.filter(function(e){return e!==`$meta`})):t.objectStore(`$meta`).put(e._cfg.version,`version`))})}),function e(){return l.length?W.resolve(l.shift()(s.idbtrans)).then(e):W.resolve()}().then(function(){dn(u,c)}))}).catch(s);var r,l;i(a).forEach(function(e){un(n,e,a[e].primKey,a[e].indexes)}),nn(e,n),W.follow(function(){return e.on.populate.fire(o)}).catch(s)})}function cn(e,t){dn(e._dbSchema,t),t.db.version%10!=0||t.objectStoreNames.contains(`$meta`)||t.db.createObjectStore(`$meta`).add(Math.ceil(t.db.version/10-1),`version`);var n=Q(0,e.idbdb,t);pn(e,e._dbSchema,t);for(var r=0,i=ln(n,e._dbSchema).change;r<i.length;r++){var a=(e=>{if(e.change.length||e.recreate)return console.warn(`Unable to patch indexes of table ${e.name} because it has changes on the type of index or primary key.`),{value:void 0};var n=t.objectStore(e.name);e.add.forEach(function(t){pe&&console.debug(`Dexie upgrade patch: Creating missing index ${e.name}.${t.src}`),fn(n,t)})})(i[r]);if(typeof a==`object`)return a.value}}function ln(e,t){var n,r={del:[],add:[],change:[]};for(n in e)t[n]||r.del.push(n);for(n in t){var i=e[n],a=t[n];if(i){var o={name:n,def:a,recreate:!1,del:[],add:[],change:[]};if(``+(i.primKey.keyPath||``)!=``+(a.primKey.keyPath||``)||i.primKey.auto!==a.primKey.auto)o.recreate=!0,r.change.push(o);else{var s=i.idxByName,c=a.idxByName,l=void 0;for(l in s)c[l]||o.del.push(l);for(l in c){var u=s[l],d=c[l];u?u.src!==d.src&&o.change.push(d):o.add.push(d)}(0<o.del.length||0<o.add.length||0<o.change.length)&&r.change.push(o)}}else r.add.push([n,a])}return r}function un(e,t,n,r){var i=e.db.createObjectStore(t,n.keyPath?{keyPath:n.keyPath,autoIncrement:n.auto}:{autoIncrement:n.auto});r.forEach(function(e){return fn(i,e)})}function dn(e,t){i(e).forEach(function(n){t.db.objectStoreNames.contains(n)||(pe&&console.debug(`Dexie: Creating missing table`,n),un(t,n,e[n].primKey,e[n].indexes))})}function fn(e,t){e.createIndex(t.name,t.keyPath,{unique:t.unique,multiEntry:t.multi})}function Q(e,t,n){var r={};return g(t.objectStoreNames,0).forEach(function(e){for(var t=n.objectStore(e),i=Kt(qt(c=t.keyPath),c||``,!0,!1,!!t.autoIncrement,c&&typeof c!=`string`,!0),a=[],o=0;o<t.indexNames.length;++o){var s=t.index(t.indexNames[o]),c=s.keyPath,s=Kt(s.name,c,!!s.unique,!!s.multiEntry,!1,c&&typeof c!=`string`,!1);a.push(s)}r[e]=Jt(e,i,a)}),r}function pn(e,t,n){for(var i=n.db.objectStoreNames,a=0;a<i.length;++a){var o=i[a],s=n.objectStore(o);e._hasGetAll=`getAll`in s;for(var c=0;c<s.indexNames.length;++c){var l,u=s.indexNames[c],d=s.index(u).keyPath,d=typeof d==`string`?d:`[`+g(d).join(`+`)+`]`;t[o]&&(l=t[o].idxByName[d])&&(l.name=u,delete t[o].idxByName[d],t[o].idxByName[u]=l)}}typeof navigator<`u`&&/Safari/.test(navigator.userAgent)&&!/(Chrome\/|Edge\/)/.test(navigator.userAgent)&&r.WorkerGlobalScope&&r instanceof r.WorkerGlobalScope&&[].concat(navigator.userAgent.match(/Safari\/(\d*)/))[1]<604&&(e._hasGetAll=!1)}function mn(e){return e.split(`,`).map(function(e,t){var n=e.split(`:`),r=(r=n[1])?.trim(),n=(e=n[0].trim()).replace(/([&*]|\+\+)/g,``),i=/^\[/.test(n)?n.match(/^\[(.*)\]$/)[1].split(`+`):n;return Kt(n,i||null,/\&/.test(e),/\*/.test(e),/\+\+/.test(e),a(i),t===0,r)})}gn.prototype._createTableSchema=Jt,gn.prototype._parseIndexSyntax=mn,gn.prototype._parseStoresSpec=function(e,t){var n=this;i(e).forEach(function(r){if(e[r]!==null){var i=n._parseIndexSyntax(e[r]),a=i.shift();if(!a)throw new V.Schema(`Invalid schema for table `+r+`: `+e[r]);if(a.unique=!0,a.multi)throw new V.Schema(`Primary key cannot be multiEntry*`);i.forEach(function(e){if(e.auto)throw new V.Schema(`Only primary key can be marked as autoIncrement (++)`);if(!e.keyPath)throw new V.Schema(`Index must have a name and cannot be an empty string`)}),a=n._createTableSchema(r,a,i),t[r]=a}})},gn.prototype.stores=function(e){var t=this.db,e=(this._cfg.storesSource=this._cfg.storesSource?o(this._cfg.storesSource,e):e,t._versions),n={},r={};return e.forEach(function(e){o(n,e._cfg.storesSource),r=e._cfg.dbschema={},e._parseStoresSpec(n,r)}),t._dbSchema=r,an(t,[t._allTables,t,t.Transaction.prototype]),rn(t,[t._allTables,t,t.Transaction.prototype,this._cfg.tables],i(r),r),t._storeNames=i(r),this},gn.prototype.upgrade=function(e){return this._cfg.contentUpgrade=fe(this._cfg.contentUpgrade||H,e),this};var hn=gn;function gn(){}var _n=(()=>{var e,t,n;return typeof FinalizationRegistry<`u`&&typeof WeakRef<`u`?(e=new Set,t=new FinalizationRegistry(function(t){e.delete(t)}),{toArray:function(){return Array.from(e).map(function(e){return e.deref()}).filter(function(e){return e!==void 0})},add:function(n){var r=new WeakRef(n._novip);e.add(r),t.register(n._novip,r,r),e.size>n._options.maxConnections&&(r=e.values().next().value,e.delete(r),t.unregister(r))},remove:function(n){if(n)for(var r=e.values(),i=r.next();!i.done;){var a=i.value;if(a.deref()===n._novip)return e.delete(a),void t.unregister(a);i=r.next()}}}):(n=[],{toArray:function(){return n},add:function(e){n.push(e._novip)},remove:function(e){e&&(e=n.indexOf(e._novip))!==-1&&n.splice(e,1)}})})();function vn(e,t){var n=e._dbNamesDB;return n||(n=e._dbNamesDB=new nr(lt,{addons:[],indexedDB:e,IDBKeyRange:t})).version(1).stores({dbnames:`name`}),n.table(`dbnames`)}function yn(e){return e&&typeof e.databases==`function`}function $(e){return Ye(function(){return U.letThrough=!0,e()})}function bn(e){return!(`from`in e)}var xn=function(e,t){var n;if(!this)return n=new xn,e&&`d`in e&&o(n,e),n;o(this,arguments.length?{d:1,from:e,to:1<arguments.length?t:e}:{d:0})};function Sn(e,t,n){var r=G(t,n);if(!isNaN(r)){if(0<r)throw RangeError();if(bn(e))return o(e,{from:t,to:n,d:1});var r=e.l,i=e.r;if(G(n,e.from)<0)return r?Sn(r,t,n):e.l={from:t,to:n,d:1,l:null,r:null},En(e);if(0<G(t,e.to))return i?Sn(i,t,n):e.r={from:t,to:n,d:1,l:null,r:null},En(e);G(t,e.from)<0&&(e.from=t,e.l=null,e.d=i?i.d+1:1),0<G(n,e.to)&&(e.to=n,e.r=null,e.d=e.l?e.l.d+1:1),t=!e.r,r&&!e.l&&Cn(e,r),i&&t&&Cn(e,i)}}function Cn(e,t){bn(t)||function e(t,n){var r=n.from,i=n.l,a=n.r;Sn(t,r,n.to),i&&e(t,i),a&&e(t,a)}(e,t)}function wn(e,t){var n=Tn(t),r=n.next();if(!r.done)for(var i=r.value,a=Tn(e),o=a.next(i.from),s=o.value;!r.done&&!o.done;){if(G(s.from,i.to)<=0&&0<=G(s.to,i.from))return!0;G(i.from,s.from)<0?i=(r=n.next(s.from)).value:s=(o=a.next(i.from)).value}return!1}function Tn(e){var t=bn(e)?null:{s:0,n:e};return{next:function(e){for(var n=0<arguments.length;t;)switch(t.s){case 0:if(t.s=1,n)for(;t.n.l&&G(e,t.n.from)<0;)t={up:t,n:t.n.l,s:1};else for(;t.n.l;)t={up:t,n:t.n.l,s:1};case 1:if(t.s=2,!n||G(e,t.n.to)<=0)return{value:t.n,done:!1};case 2:if(t.n.r){t.s=3,t={up:t,n:t.n.r,s:0};continue}case 3:t=t.up}return{done:!0}}}}function En(e){var n,r,i,a=((a=e.r)?.d||0)-((a=e.l)?.d||0),a=1<a?`r`:a<-1?`l`:``;a&&(n=a==`r`?`l`:`r`,r=t({},e),i=e[a],e.from=i.from,e.to=i.to,e[a]=i[a],r[a]=i[n],(e[n]=r).d=Dn(r)),e.d=Dn(e)}function Dn(e){var t=e.r,e=e.l;return(t?e?Math.max(t.d,e.d):t.d:e?e.d:0)+1}function On(e,t){return i(t).forEach(function(n){e[n]?Cn(e[n],t[n]):e[n]=function e(t){var n,r,i={};for(n in t)l(t,n)&&(r=t[n],i[n]=!r||typeof r!=`object`||E.has(r.constructor)?r:e(r));return i}(t[n])}),e}function kn(e,t){return e.all||t.all||Object.keys(e).some(function(n){return t[n]&&wn(t[n],e[n])})}u(xn.prototype,((L={add:function(e){return Cn(this,e),this},addKey:function(e){return Sn(this,e,e),this},addKeys:function(e){var t=this;return e.forEach(function(e){return Sn(t,e,e)}),this},hasKey:function(e){var t=Tn(this).next(e).value;return t&&G(t.from,e)<=0&&0<=G(t.to,e)}})[j]=function(){return Tn(this)},L));var An={},jn={},Mn=!1;function Nn(e){On(jn,e),Mn||(Mn=!0,setTimeout(function(){Mn=!1,Pn(jn,!(jn={}))},0))}function Pn(e,t){t===void 0&&(t=!1);var n=new Set;if(e.all)for(var r=0,i=Object.values(An);r<i.length;r++)Fn(s=i[r],e,n,t);else for(var a in e){var o,s,a=/^idb\:\/\/(.*)\/(.*)\//.exec(a);a&&(o=a[1],a=a[2],s=An[`idb://${o}/${a}`])&&Fn(s,e,n,t)}n.forEach(function(e){return e()})}function Fn(e,t,n,r){for(var i=[],a=0,o=Object.entries(e.queries.query);a<o.length;a++){for(var s=o[a],c=s[0],l=[],u=0,d=s[1];u<d.length;u++){var f=d[u];kn(t,f.obsSet)?f.subscribers.forEach(function(e){return n.add(e)}):r&&l.push(f)}r&&i.push([c,l])}if(r)for(var p=0,m=i;p<m.length;p++){var h=m[p],c=h[0],l=h[1];e.queries.query[c]=l}}function In(e){var t=e._state,n=e._deps.indexedDB;if(t.isBeingOpened||e.idbdb)return t.dbReadyPromise.then(function(){return t.dbOpenError?at(t.dbOpenError):e});t.isBeingOpened=!0,t.dbOpenError=null,t.openComplete=!1;var r=t.openCanceller,a=Math.round(10*e.verno),o=!1;function s(){if(t.openCanceller!==r)throw new V.DatabaseClosed(`db.open() was cancelled`)}function c(){return new W(function(r,l){if(s(),!n)throw new V.MissingAPI;var u=e.name,p=t.autoSchema||!a?n.open(u):n.open(u,a);if(!p)throw new V.MissingAPI;p.onerror=Y(l),p.onblocked=He(e._fireOnBlocked),p.onupgradeneeded=He(function(r){var i;d=p.transaction,t.autoSchema&&!e._options.allowEmptyDB?(p.onerror=Ht,d.abort(),p.result.close(),(i=n.deleteDatabase(u)).onsuccess=i.onerror=He(function(){l(new V.NoSuchDatabase(`Database ${u} doesnt exist`))})):(d.onerror=Y(l),i=r.oldVersion>2**62?0:r.oldVersion,f=i<1,e.idbdb=p.result,o&&cn(e,d),sn(e,i/10,d,l))},l),p.onsuccess=He(function(){d=null;var n,s,l,m,h,_,v=e.idbdb=p.result,y=g(v.objectStoreNames);if(0<y.length)try{var b=v.transaction((h=y).length===1?h[0]:h,`readonly`);if(t.autoSchema)_=v,m=b,(l=e).verno=_.version/10,m=l._dbSchema=Q(0,_,m),l._storeNames=g(_.objectStoreNames,0),rn(l,[l._allTables],i(m),m);else if(pn(e,e._dbSchema,b),s=b,((s=ln(Q(0,(n=e).idbdb,s),n._dbSchema)).add.length||s.change.some(function(e){return e.add.length||e.change.length}))&&!o)return console.warn(`Dexie SchemaDiff: Schema was extended without increasing the number passed to db.version(). Dexie will add missing parts and increment native version number to workaround this.`),v.close(),a=v.version+1,o=!0,r(c());nn(e,b)}catch{}_n.add(e),v.onversionchange=He(function(n){t.vcFired=!0,e.on(`versionchange`).fire(n)}),v.onclose=He(function(){e.close({disableAutoOpen:!1})}),f&&(y=e._deps,h=u,yn(_=y.indexedDB)||h===lt||vn(_,y.IDBKeyRange).put({name:h}).catch(H)),r()},l)}).catch(function(e){switch(e?.name){case`UnknownError`:if(0<t.PR1398_maxLoop)return t.PR1398_maxLoop--,console.warn(`Dexie: Workaround for Chrome UnknownError on open()`),c();break;case`VersionError`:if(0<a)return a=0,c()}return W.reject(e)})}var l,u=t.dbReadyResolve,d=null,f=!1;return W.race([r,(typeof navigator>`u`?W.resolve():!navigator.userAgentData&&/Safari\//.test(navigator.userAgent)&&!/Chrom(e|ium)\//.test(navigator.userAgent)&&indexedDB.databases?new Promise(function(e){function t(){return indexedDB.databases().finally(e)}l=setInterval(t,100),t()}).finally(function(){return clearInterval(l)}):Promise.resolve()).then(c)]).then(function(){return s(),t.onReadyBeingFired=[],W.resolve($(function(){return e.on.ready.fire(e.vip)})).then(function n(){var r;if(0<t.onReadyBeingFired.length)return r=t.onReadyBeingFired.reduce(fe,H),t.onReadyBeingFired=[],W.resolve($(function(){return r(e.vip)})).then(n)})}).finally(function(){t.openCanceller===r&&(t.onReadyBeingFired=null,t.isBeingOpened=!1)}).catch(function(n){t.dbOpenError=n;try{d&&d.abort()}catch{}return r===t.openCanceller&&e._close(),at(n)}).finally(function(){t.openComplete=!0,u()}).then(function(){var t;return f&&(t={},e.tables.forEach(function(n){n.schema.indexes.forEach(function(r){r.name&&(t[`idb://${e.name}/${n.name}/${r.name}`]=new xn(-1/0,[[[]]]))}),t[`idb://${e.name}/${n.name}/`]=t[`idb://${e.name}/${n.name}/:dels`]=new xn(-1/0,[[[]]])}),Z(Ut).fire(t),Pn(t,!0)),e})}function Ln(e){function t(t){return e.next(t)}var n=i(t),r=i(function(t){return e.throw(t)});function i(e){return function(t){var t=e(t),i=t.value;return t.done?i:i&&typeof i.then==`function`?i.then(n,r):a(i)?Promise.all(i).then(n,r):n(i)}}return i(t)()}function Rn(e,t,n){for(var r=a(e)?e.slice():[e],i=0;i<n;++i)r.push(t);return r}var zn={stack:`dbcore`,name:`VirtualIndexMiddleware`,level:1,create:function(e){return t(t({},e),{table:function(n){var r=e.table(n),n=r.schema,i={},a=[];function o(e,n,r){var s=$t(e),c=i[s]=i[s]||[],l=e==null?0:typeof e==`string`?1:e.length,u=0<n,s=t(t({},r),{name:u?`${s}(virtual-from:${r.name})`:r.name,lowLevelIndex:r,isVirtual:u,keyTail:n,keyLength:l,extractKey:Xt(e),unique:!u&&r.unique});return c.push(s),s.isPrimaryKey||a.push(s),1<l&&o(l===2?e[0]:e.slice(0,l-1),n+1,r),c.sort(function(e,t){return e.keyTail-t.keyTail}),s}var s=o(n.primaryKey.keyPath,0,n.primaryKey);i[`:id`]=[s];for(var c=0,l=n.indexes;c<l.length;c++){var u=l[c];o(u.keyPath,0,u)}function d(n){var r,i=n.query.index;return i.isVirtual?t(t({},n),{query:{index:i.lowLevelIndex,range:(r=n.query.range,i=i.keyTail,{type:r.type===1?2:r.type,lower:Rn(r.lower,r.lowerOpen?e.MAX_KEY:e.MIN_KEY,i),lowerOpen:!0,upper:Rn(r.upper,r.upperOpen?e.MIN_KEY:e.MAX_KEY,i),upperOpen:!0})}}):n}return t(t({},r),{schema:t(t({},n),{primaryKey:s,indexes:a,getIndexByKeyPath:function(e){return(e=i[$t(e)])&&e[0]}}),count:function(e){return r.count(d(e))},query:function(e){return r.query(d(e))},openCursor:function(t){var n=t.query.index,i=n.keyTail,a=n.keyLength;return n.isVirtual?r.openCursor(d(t)).then(function(e){return e&&o(e)}):r.openCursor(t);function o(n){return Object.create(n,{continue:{value:function(r){r==null?t.unique?n.continue(n.key.slice(0,a).concat(t.reverse?e.MIN_KEY:e.MAX_KEY,i)):n.continue():n.continue(Rn(r,t.reverse?e.MAX_KEY:e.MIN_KEY,i))}},continuePrimaryKey:{value:function(t,r){n.continuePrimaryKey(Rn(t,e.MAX_KEY,i),r)}},primaryKey:{get:function(){return n.primaryKey}},key:{get:function(){var e=n.key;return a===1?e[0]:e.slice(0,a)}},value:{get:function(){return n.value}}})}}})}})}};function Bn(e,t,n,r){return n||={},r||=``,i(e).forEach(function(i){var a,o,s;l(t,i)?(a=e[i],o=t[i],typeof a==`object`&&typeof o==`object`&&a&&o?(s=A(a))===A(o)?s===`Object`?Bn(a,o,n,r+i+`.`):a!==o&&(n[r+i]=t[i]):n[r+i]=t[i]:a!==o&&(n[r+i]=t[i])):n[r+i]=void 0}),i(t).forEach(function(i){l(e,i)||(n[r+i]=t[i])}),n}function Vn(e,t){return t.type===`delete`?t.keys:t.keys||t.values.map(e.extractKey)}var Hn={stack:`dbcore`,name:`HooksMiddleware`,level:2,create:function(e){return t(t({},e),{table:function(r){var i=e.table(r),a=i.schema.primaryKey;return t(t({},i),{mutate:function(e){var o=U.trans,s=o.table(r).hook,c=s.deleting,u=s.creating,d=s.updating;switch(e.type){case`add`:if(u.fire===H)break;return o._promise(`readwrite`,function(){return f(e)},!0);case`put`:if(u.fire===H&&d.fire===H)break;return o._promise(`readwrite`,function(){return f(e)},!0);case`delete`:if(c.fire===H)break;return o._promise(`readwrite`,function(){return f(e)},!0);case`deleteRange`:if(c.fire===H)break;return o._promise(`readwrite`,function(){return function e(n,r,o){return i.query({trans:n,values:!1,query:{index:a,range:r},limit:o}).then(function(i){var a=i.result;return f({type:`delete`,keys:a,trans:n}).then(function(i){return 0<i.numFailures?Promise.reject(i.failures[0]):a.length<o?{failures:[],numFailures:0,lastResult:void 0}:e(n,t(t({},r),{lower:a[a.length-1],lowerOpen:!0}),o)})})}(e.trans,e.range,1e4)},!0)}return i.mutate(e);function f(e){var r,o,s,f=U.trans,p=e.keys||Vn(a,e);if(p)return(e=e.type===`add`||e.type===`put`?t(t({},e),{keys:p}):t({},e)).type!==`delete`&&(e.values=n([],e.values,!0)),e.keys&&=n([],e.keys,!0),r=i,s=p,((o=e).type===`add`?Promise.resolve([]):r.getMany({trans:o.trans,keys:s,cache:`immutable`})).then(function(t){var n=p.map(function(n,r){var i,o,s,p=t[r],m={onerror:null,onsuccess:null};return e.type===`delete`?c.fire.call(m,n,p,f):e.type===`add`||p===void 0?(i=u.fire.call(m,n,e.values[r],f),n==null&&i!=null&&(e.keys[r]=n=i,a.outbound||x(e.values[r],a.keyPath,n))):(i=Bn(p,e.values[r]),(o=d.fire.call(m,i,n,p,f))&&(s=e.values[r],Object.keys(o).forEach(function(e){l(s,e)?s[e]=o[e]:x(s,e,o[e])}))),m});return i.mutate(e).then(function(r){for(var i=r.failures,a=r.results,o=r.numFailures,r=r.lastResult,s=0;s<p.length;++s){var c=(a||p)[s],l=n[s];c==null?l.onerror&&l.onerror(i[s]):l.onsuccess&&l.onsuccess(e.type===`put`&&t[s]?e.values[s]:c)}return{failures:i,results:a,numFailures:o,lastResult:r}}).catch(function(e){return n.forEach(function(t){return t.onerror&&t.onerror(e)}),Promise.reject(e)})});throw Error(`Keys missing`)}}})}})}};function Un(e,t,n){try{if(!t||t.keys.length<e.length)return null;for(var r=[],i=0,a=0;i<t.keys.length&&a<e.length;++i)G(t.keys[i],e[a])===0&&(r.push(n?O(t.values[i]):t.values[i]),++a);return r.length===e.length?r:null}catch{return null}}var Wn={stack:`dbcore`,level:-1,create:function(e){return{table:function(n){var r=e.table(n);return t(t({},r),{getMany:function(e){var t;return e.cache?(t=Un(e.keys,e.trans._cache,e.cache===`clone`))?W.resolve(t):r.getMany(e).then(function(t){return e.trans._cache={keys:e.keys,values:e.cache===`clone`?O(t):t},t}):r.getMany(e)},mutate:function(e){return e.type!==`add`&&(e.trans._cache=null),r.mutate(e)}})}}}};function Gn(e,t){return e.trans.mode===`readonly`&&!!e.subscr&&!e.trans.explicit&&e.trans.db._options.cache!==`disabled`&&!t.schema.primaryKey.outbound}function Kn(e,t){switch(e){case`query`:return t.values&&!t.unique;case`get`:case`getMany`:case`count`:case`openCursor`:return!1}}var qn={stack:`dbcore`,level:0,name:`Observability`,create:function(e){var n=e.schema.name,r=new xn(e.MIN_KEY,e.MAX_KEY);return t(t({},e),{transaction:function(t,n,r){if(U.subscr&&n!==`readonly`)throw new V.ReadOnly(`Readwrite transaction in liveQuery context. Querier source: ${U.querier}`);return e.transaction(t,n,r)},table:function(o){function s(t){var t=t.query;return[t.index,new xn((t=t.range).lower??e.MIN_KEY,t.upper??e.MAX_KEY)]}var c=e.table(o),l=c.schema,u=l.primaryKey,d=l.indexes,f=u.extractKey,p=u.outbound,m=u.autoIncrement&&d.filter(function(e){return e.compound&&e.keyPath.includes(u.keyPath)}),h=t(t({},c),{mutate:function(t){function i(e){return e=`idb://${n}/${o}/${e}`,h[e]||(h[e]=new xn)}var s,d,f,p=t.trans,h=t.mutatedParts||={},g=i(``),_=i(`:dels`),v=t.type,y=t.type===`deleteRange`?[t.range]:t.type===`delete`?[t.keys]:t.values.length<50?[Vn(u,t).filter(function(e){return e}),t.values]:[],b=y[0],y=y[1],x=t.trans._cache;return a(b)?(g.addKeys(b),(v=v===`delete`||b.length===y.length?Un(b,x):null)||_.addKeys(b),(v||y)&&(s=i,d=v,f=y,l.indexes.forEach(function(e){var t=s(e.name||``);function n(t){return t==null?null:e.extractKey(t)}function r(n){e.multiEntry&&a(n)?n.forEach(function(e){return t.addKey(e)}):t.addKey(n)}(d||f).forEach(function(e,t){var i=d&&n(d[t]),t=f&&n(f[t]);G(i,t)!==0&&(i!=null&&r(i),t!=null)&&r(t)})}))):b?(y={from:(x=b.lower)??e.MIN_KEY,to:(v=b.upper)??e.MAX_KEY},_.add(y),g.add(y)):(g.add(r),_.add(r),l.indexes.forEach(function(e){return i(e.name).add(r)})),c.mutate(t).then(function(e){return!b||t.type!==`add`&&t.type!==`put`||(g.addKeys(e.results),m&&m.forEach(function(n){for(var r=t.values.map(function(e){return n.extractKey(e)}),a=n.keyPath.findIndex(function(e){return e===u.keyPath}),o=0,s=e.results.length;o<s;++o)r[o][a]=e.results[o];i(n.name).addKeys(r)})),p.mutatedParts=On(p.mutatedParts||{},h),e})}}),g={get:function(e){return[u,new xn(e.key)]},getMany:function(e){return[u,new xn().addKeys(e.keys)]},count:s,query:s,openCursor:s};return i(g).forEach(function(e){h[e]=function(i){var a=U.subscr,s=!!a,l=Gn(U,c)&&Kn(e,i)?i.obsSet={}:a;if(s){var u,a=function(e){return e=`idb://${n}/${o}/${e}`,l[e]||(l[e]=new xn)},d=a(``),m=a(`:dels`),s=g[e](i),h=s[0],s=s[1];if((e===`query`&&h.isPrimaryKey&&!i.values?m:a(h.name||``)).add(s),!h.isPrimaryKey){if(e!==`count`)return u=e===`query`&&p&&i.values&&c.query(t(t({},i),{values:!1})),c[e].apply(this,arguments).then(function(t){if(e===`query`){if(p&&i.values)return u.then(function(e){return e=e.result,d.addKeys(e),t});var n=i.values?t.result.map(f):t.result;(i.values?d:m).addKeys(n)}else{var r,a;if(e===`openCursor`)return a=i.values,(r=t)&&Object.create(r,{key:{get:function(){return m.addKey(r.primaryKey),r.key}},primaryKey:{get:function(){var e=r.primaryKey;return m.addKey(e),e}},value:{get:function(){return a&&d.addKey(r.primaryKey),r.value}}})}return t});m.add(r)}}return c[e].apply(this,arguments)}}),h}})}};function Jn(e,n,r){var i;return r.numFailures===0?n:n.type===`deleteRange`||(i=n.keys?n.keys.length:`values`in n&&n.values?n.values.length:1,r.numFailures===i)?null:(i=t({},n),a(i.keys)&&(i.keys=i.keys.filter(function(e,t){return!(t in r.failures)})),`values`in i&&a(i.values)&&(i.values=i.values.filter(function(e,t){return!(t in r.failures)})),i)}function Yn(e,t){return n=e,((r=t).lower===void 0||(r.lowerOpen?0<G(n,r.lower):0<=G(n,r.lower)))&&(n=e,(r=t).upper===void 0||(r.upperOpen?G(n,r.upper)<0:G(n,r.upper)<=0));var n,r}function Xn(e,t,n,r,i,o){var s,c,l,u,d,f,p;return!n||n.length===0||(s=t.query.index,c=s.multiEntry,l=t.query.range,u=r.schema.primaryKey.extractKey,d=s.extractKey,f=(s.lowLevelIndex||s).extractKey,(r=n.reduce(function(e,n){var r=e,i=[];if(n.type===`add`||n.type===`put`)for(var o=new xn,s=n.values.length-1;0<=s;--s){var f,p=n.values[s],m=u(p);!o.hasKey(m)&&(f=d(p),c&&a(f)?f.some(function(e){return Yn(e,l)}):Yn(f,l))&&(o.addKey(m),i.push(p))}switch(n.type){case`add`:var h=new xn().addKeys(t.values?e.map(function(e){return u(e)}):e),r=e.concat(t.values?i.filter(function(e){return e=u(e),!h.hasKey(e)&&(h.addKey(e),!0)}):i.map(function(e){return u(e)}).filter(function(e){return!h.hasKey(e)&&(h.addKey(e),!0)}));break;case`put`:var g=new xn().addKeys(n.values.map(function(e){return u(e)}));r=e.filter(function(e){return!g.hasKey(t.values?u(e):e)}).concat(t.values?i:i.map(function(e){return u(e)}));break;case`delete`:var _=new xn().addKeys(n.keys);r=e.filter(function(e){return!_.hasKey(t.values?u(e):e)});break;case`deleteRange`:var v=n.range;r=e.filter(function(e){return!Yn(u(e),v)})}return r},e))===e)?e:(p=function(e,t){return G(f(e),f(t))||G(u(e),u(t))},r.sort(t.direction===`prev`||t.direction===`prevunique`?function(e,t){return p(t,e)}:p),t.limit&&t.limit<1/0&&(r.length>t.limit?r.length=t.limit:e.length===t.limit&&r.length<t.limit&&(i.dirty=!0)),o?Object.freeze(r):r)}function Zn(e,t){return G(e.lower,t.lower)===0&&G(e.upper,t.upper)===0&&!!e.lowerOpen==!!t.lowerOpen&&!!e.upperOpen==!!t.upperOpen}function Qn(e,t){return((e,t,n,r)=>{if(e===void 0)return t===void 0?0:-1;if(t===void 0)return 1;if((e=G(e,t))===0){if(n&&r)return 0;if(n)return 1;if(r)return-1}return e})(e.lower,t.lower,e.lowerOpen,t.lowerOpen)<=0&&0<=((e,t,n,r)=>{if(e===void 0)return t===void 0?0:1;if(t===void 0)return-1;if((e=G(e,t))===0){if(n&&r)return 0;if(n)return-1;if(r)return 1}return e})(e.upper,t.upper,e.upperOpen,t.upperOpen)}function $n(e,t,n,r){e.subscribers.add(n),r.addEventListener(`abort`,function(){var r,i;e.subscribers.delete(n),e.subscribers.size===0&&(r=e,i=t,setTimeout(function(){r.subscribers.size===0&&N(i,r)},3e3))})}var er={stack:`dbcore`,level:0,name:`Cache`,create:function(e){var n=e.schema.name;return t(t({},e),{transaction:function(t,r,i){var a,o,s=e.transaction(t,r,i);return r===`readwrite`&&(i=(a=new AbortController).signal,s.addEventListener(`abort`,(o=function(i){return function(){if(a.abort(),r===`readwrite`){for(var o=new Set,c=0,l=t;c<l.length;c++){var u=l[c],d=An[`idb://${n}/${u}`];if(d){var f=e.table(u),p=d.optimisticOps.filter(function(e){return e.trans===s});if(s._explicit&&i&&s.mutatedParts)for(var m=0,h=Object.values(d.queries.query);m<h.length;m++)for(var g=0,_=(b=h[m]).slice();g<_.length;g++)kn((x=_[g]).obsSet,s.mutatedParts)&&(N(b,x),x.subscribers.forEach(function(e){return o.add(e)}));else if(0<p.length){d.optimisticOps=d.optimisticOps.filter(function(e){return e.trans!==s});for(var v=0,y=Object.values(d.queries.query);v<y.length;v++)for(var b,x,S,C=0,w=(b=y[v]).slice();C<w.length;C++)(x=w[C]).res!=null&&s.mutatedParts&&(i&&!x.dirty?(S=Object.isFrozen(x.res),S=Xn(x.res,x.req,p,f,x,S),x.dirty?(N(b,x),x.subscribers.forEach(function(e){return o.add(e)})):S!==x.res&&(x.res=S,x.promise=W.resolve({result:S}))):(x.dirty&&N(b,x),x.subscribers.forEach(function(e){return o.add(e)})))}}}o.forEach(function(e){return e()})}}})(!1),{signal:i}),s.addEventListener(`error`,o(!1),{signal:i}),s.addEventListener(`complete`,o(!0),{signal:i})),s},table:function(r){var i=e.table(r),a=i.schema.primaryKey;return t(t({},i),{mutate:function(e){var o,s=U.trans;return!a.outbound&&s.db._options.cache!==`disabled`&&!s.explicit&&s.idbtrans.mode===`readwrite`&&(o=An[`idb://${n}/${r}`])?(s=i.mutate(e),e.type!==`add`&&e.type!==`put`||!(50<=e.values.length||Vn(a,e).some(function(e){return e==null}))?(o.optimisticOps.push(e),e.mutatedParts&&Nn(e.mutatedParts),s.then(function(t){0<t.numFailures&&(N(o.optimisticOps,e),(t=Jn(0,e,t))&&o.optimisticOps.push(t),e.mutatedParts)&&Nn(e.mutatedParts)}),s.catch(function(){N(o.optimisticOps,e),e.mutatedParts&&Nn(e.mutatedParts)})):s.then(function(n){var r=Jn(0,t(t({},e),{values:e.values.map(function(e,r){var i;return n.failures[r]?e:(x(i=(i=a.keyPath)!=null&&i.includes(`.`)?O(e):t({},e),a.keyPath,n.results[r]),i)})}),n);o.optimisticOps.push(r),queueMicrotask(function(){return e.mutatedParts&&Nn(e.mutatedParts)})}),s):i.mutate(e)},query:function(e){var t,a,o,s,c,l,u;return Gn(U,i)&&Kn(`query`,e)?(t=(o=U.trans)?.db._options.cache===`immutable`,a=(o=U).requery,o=o.signal,l=((e,t,n,r)=>{var i=An[`idb://${e}/${t}`];if(!i)return[];if(!(e=i.queries[n]))return[null,!1,i,null];var a=e[(r.query?r.query.index.name:null)||``];if(!a)return[null,!1,i,null];switch(n){case`query`:var o=(s=r.direction)??`next`,s=a.find(function(e){return e.req.limit===r.limit&&e.req.values===r.values&&(e.req.direction??`next`)===o&&Zn(e.req.query.range,r.query.range)});return s?[s,!0,i,a]:[a.find(function(e){return(`limit`in e.req?e.req.limit:1/0)>=r.limit&&(e.req.direction??`next`)===o&&(!r.values||e.req.values)&&Qn(e.req.query.range,r.query.range)}),!1,i,a];case`count`:return s=a.find(function(e){return Zn(e.req.query.range,r.query.range)}),[s,!!s,i,a]}})(n,r,`query`,e),u=l[0],s=l[2],c=l[3],u&&l[1]?u.obsSet=e.obsSet:(l=i.query(e).then(function(e){var n=e.result;if(u&&(u.res=n),t){for(var r=0,i=n.length;r<i;++r)Object.freeze(n[r]);Object.freeze(n)}return e}).catch(function(e){return c&&u&&N(c,u),Promise.reject(e)}),u={obsSet:e.obsSet,promise:l,subscribers:new Set,type:`query`,req:e,dirty:!1},c?c.push(u):(c=[u],(s||=An[`idb://${n}/${r}`]={queries:{query:{},count:{}},objs:new Map,optimisticOps:[],unsignaledParts:{}}).queries.query[e.query.index.name||``]=c)),$n(u,c,a,o),u.promise.then(function(n){return n=Xn(n.result,e,s?.optimisticOps,i,u,t),{result:t?n:O(n)}})):i.query(e)}})}})}};function tr(e,t){return new Proxy(e,{get:function(e,n,r){return n===`db`?t:Reflect.get(e,n,r)}})}rr.prototype.version=function(e){if(isNaN(e)||e<.1)throw new V.Type(`Given version is not a positive number`);if(e=Math.round(10*e)/10,this.idbdb||this._state.isBeingOpened)throw new V.Schema(`Cannot add version when database is open`);this.verno=Math.max(this.verno,e);var t=this._versions,n=t.filter(function(t){return t._cfg.version===e})[0];return n||(n=new this.Version(e),t.push(n),t.sort(on),n.stores({}),this._state.autoSchema=!1),n},rr.prototype._whenReady=function(e){var t=this;return this.idbdb&&(this._state.openComplete||U.letThrough||this._vip)?e():new W(function(e,n){if(t._state.openComplete)return n(new V.DatabaseClosed(t._state.dbOpenError));if(!t._state.isBeingOpened){if(!t._state.autoOpen)return void n(new V.DatabaseClosed);t.open().catch(H)}t._state.dbReadyPromise.then(e,n)}).then(e)},rr.prototype.use=function(e){var t=e.stack,n=e.create,r=e.level,e=e.name,i=(e&&this.unuse({stack:t,name:e}),this._middlewares[t]||(this._middlewares[t]=[]));return i.push({stack:t,create:n,level:r??10,name:e}),i.sort(function(e,t){return e.level-t.level}),this},rr.prototype.unuse=function(e){var t=e.stack,n=e.name,r=e.create;return t&&this._middlewares[t]&&(this._middlewares[t]=this._middlewares[t].filter(function(e){return r?e.create!==r:!!n&&e.name!==n})),this},rr.prototype.open=function(){var e=this;return nt(De,function(){return In(e)})},rr.prototype._close=function(){this.on.close.fire(new CustomEvent(`close`));var e=this._state;if(_n.remove(this),this.idbdb){try{this.idbdb.close()}catch{}this.idbdb=null}e.isBeingOpened||(e.dbReadyPromise=new W(function(t){e.dbReadyResolve=t}),e.openCanceller=new W(function(t,n){e.cancelOpen=n}))},rr.prototype.close=function(e){var e=(e===void 0?{disableAutoOpen:!0}:e).disableAutoOpen,t=this._state;e?(t.isBeingOpened&&t.cancelOpen(new V.DatabaseClosed),this._close(),t.autoOpen=!1,t.dbOpenError=new V.DatabaseClosed):(this._close(),t.autoOpen=this._options.autoOpen||t.isBeingOpened,t.openComplete=!1,t.dbOpenError=null)},rr.prototype.delete=function(e){var t=this,n=(e===void 0&&(e={disableAutoOpen:!0}),0<arguments.length&&typeof arguments[0]!=`object`),r=this._state;return new W(function(i,a){function o(){t.close(e);var n=t._deps.indexedDB.deleteDatabase(t.name);n.onsuccess=He(function(){var e=t._deps,n=t.name,r;yn(r=e.indexedDB)||n===lt||vn(r,e.IDBKeyRange).delete(n).catch(H),i()}),n.onerror=Y(a),n.onblocked=t._fireOnBlocked}if(n)throw new V.InvalidArgument(`Invalid closeOptions argument to db.delete()`);r.isBeingOpened?r.dbReadyPromise.then(o):o()})},rr.prototype.backendDB=function(){return this.idbdb},rr.prototype.isOpen=function(){return this.idbdb!==null},rr.prototype.hasBeenClosed=function(){var e=this._state.dbOpenError;return e&&e.name===`DatabaseClosed`},rr.prototype.hasFailed=function(){return this._state.dbOpenError!==null},rr.prototype.dynamicallyOpened=function(){return this._state.autoSchema},Object.defineProperty(rr.prototype,"tables",{get:function(){var e=this;return i(this._allTables).map(function(t){return e._allTables[t]})},enumerable:!1,configurable:!0}),rr.prototype.transaction=function(){var e=function(e,t,n){var r=arguments.length;if(r<2)throw new V.InvalidArgument(`Too few arguments`);for(var i=Array(r-1);--r;)i[r-1]=arguments[r];return n=i.pop(),[e,w(i),n]}.apply(this,arguments);return this._transaction.apply(this,e)},rr.prototype._transaction=function(e,t,n){var r,i,a=this,o=U.trans,s=(o&&o.db===this&&e.indexOf(`!`)===-1||(o=null),e.indexOf(`?`)!==-1);e=e.replace(`!`,``).replace(`?`,``);try{if(i=t.map(function(e){if(e=e instanceof a.Table?e.name:e,typeof e!=`string`)throw TypeError(`Invalid table argument to Dexie.transaction(). Only Table or String are allowed`);return e}),e==`r`||e===ut)r=ut;else{if(e!=`rw`&&e!=dt)throw new V.InvalidArgument(`Invalid transaction mode: `+e);r=dt}if(o){if(o.mode===ut&&r===dt){if(!s)throw new V.SubTransaction(`Cannot enter a sub-transaction with READWRITE mode when parent transaction is READONLY`);o=null}o&&i.forEach(function(e){if(o&&o.storeNames.indexOf(e)===-1){if(!s)throw new V.SubTransaction(`Table `+e+` not included in parent transaction.`);o=null}}),s&&o&&!o.active&&(o=null)}}catch(e){return o?o._promise(null,function(t,n){n(e)}):at(e)}var c=function e(t,n,r,i,a){return W.resolve().then(function(){var o=U.transless||U,s=t._createTransaction(n,r,t._dbSchema,i),o=(s.explicit=!0,{trans:s,transless:o});if(i)s.idbtrans=i.idbtrans;else try{s.create(),s.idbtrans._explicit=!0,t._state.PR1398_maxLoop=3}catch(i){return i.name===ne.InvalidState&&t.isOpen()&&0<--t._state.PR1398_maxLoop?(console.warn(`Dexie: Need to reopen db`),t.close({disableAutoOpen:!1}),t.open().then(function(){return e(t,n,r,null,a)})):at(i)}var c,l=I(a),o=(l&&Xe(),W.follow(function(){var e;(c=a.call(s,s))&&(l?(e=Ze.bind(null,null),c.then(e,e)):typeof c.next==`function`&&typeof c.throw==`function`&&(c=Ln(c)))},o));return(c&&typeof c.then==`function`?W.resolve(c).then(function(e){return s.active?e:at(new V.PrematureCommit(`Transaction committed too early. See http://bit.ly/2kdckMn`))}):o.then(function(){return c})).then(function(e){return i&&s._resolve(),s._completion.then(function(){return e})}).catch(function(e){return s._reject(e),at(e)})})}.bind(null,this,r,i,o,n);return o?o._promise(r,c,`lock`):U.trans?nt(U.transless,function(){return a._whenReady(c)}):this._whenReady(c)},rr.prototype.table=function(e){if(l(this._allTables,e))return this._allTables[e];throw new V.InvalidTable(`Table ${e} does not exist`)};var nr=rr;function rr(e,n){var r,i,a,o,s,c=this,l=(this._middlewares={},this.verno=0,rr.dependencies),l=(this._options=n=t({addons:rr.addons,autoOpen:!0,indexedDB:l.indexedDB,IDBKeyRange:l.IDBKeyRange,cache:`cloned`,maxConnections:1e3},n),this._deps={indexedDB:n.indexedDB,IDBKeyRange:n.IDBKeyRange},n.addons),u=(this._dbSchema={},this._versions=[],this._storeNames=[],this._allTables={},this.idbdb=null,this._novip=this,{dbOpenError:null,isBeingOpened:!1,onReadyBeingFired:null,openComplete:!1,dbReadyResolve:H,dbReadyPromise:null,cancelOpen:H,openCanceller:null,autoSchema:!0,PR1398_maxLoop:3,autoOpen:n.autoOpen}),d=(u.dbReadyPromise=new W(function(e){u.dbReadyResolve=e}),u.openCanceller=new W(function(e,t){u.cancelOpen=t}),this._state=u,this.name=e,this.on=wt(this,`populate`,`blocked`,`versionchange`,`close`,{ready:[fe,H]}),this.once=function(e,t){var n=function(){var r=[...arguments];c.on(e).unsubscribe(n),t.apply(c,r)};return c.on(e,n)},this.on.ready.subscribe=_(this.on.ready.subscribe,function(e){return function(t,n){rr.vip(function(){var r,i=c._state;i.openComplete?(i.dbOpenError||W.resolve().then(t),n&&e(t)):i.onReadyBeingFired?(i.onReadyBeingFired.push(t),n&&e(t)):(e(t),r=c,n||e(function e(){r.on.ready.unsubscribe(t),r.on.ready.unsubscribe(e)}))})}}),this.Collection=(r=this,Tt(Nt.prototype,function(e,t){this.db=r;var n=pt,i=null;if(t)try{n=t()}catch(e){i=e}var t=e._ctx,e=t.table,a=e.hook.reading.fire;this._ctx={table:e,index:t.index,isPrimKey:!t.index||e.schema.primKey.keyPath&&t.index===e.schema.primKey.name,range:n,keysOnly:!1,dir:`next`,unique:``,algorithm:null,filter:null,replayFilter:null,justLimit:!0,isMatch:null,offset:0,limit:1/0,error:i,or:t.or,valueMapper:a===ae?null:a}})),this.Table=(i=this,Tt(St.prototype,function(e,t,n){this.db=i,this._tx=n,this.name=e,this.schema=t,this.hook=i._allTables[e]?i._allTables[e].hook:wt(null,{creating:[ce,H],reading:[oe,ae],updating:[ue,H],deleting:[le,H]})})),this.Transaction=(a=this,Tt(Wt.prototype,function(e,t,n,r,i){var o=this;e!==`readonly`&&t.forEach(function(e){e=(e=n[e])?.yProps,e&&(t=t.concat(e.map(function(e){return e.updatesTable})))}),this.db=a,this.mode=e,this.storeNames=t,this.schema=n,this.chromeTransactionDurability=r,this.idbtrans=null,this.on=wt(this,`complete`,`error`,`abort`),this.parent=i||null,this.active=!0,this._reculock=0,this._blockedFuncs=[],this._resolve=null,this._reject=null,this._waitingFor=null,this._waitingQueue=null,this._spinCount=0,this._completion=new W(function(e,t){o._resolve=e,o._reject=t}),this._completion.then(function(){o.active=!1,o.on.complete.fire()},function(e){var t=o.active;return o.active=!1,o.on.error.fire(e),o.parent?o.parent._reject(e):t&&o.idbtrans&&o.idbtrans.abort(),at(e)})})),this.Version=(o=this,Tt(hn.prototype,function(e){this.db=o,this._cfg={version:e,storesSource:null,dbschema:{},tables:{},contentUpgrade:null}})),this.WhereClause=(s=this,Tt(q.prototype,function(e,t,n){if(this.db=s,this._ctx={table:e,index:t===`:id`?null:t,or:n},this._cmp=this._ascending=G,this._descending=function(e,t){return G(t,e)},this._max=function(e,t){return 0<G(e,t)?e:t},this._min=function(e,t){return G(e,t)<0?e:t},this._IDBKeyRange=s._deps.IDBKeyRange,!this._IDBKeyRange)throw new V.MissingAPI})),this.on(`versionchange`,function(e){0<e.newVersion?console.warn(`Another connection wants to upgrade database '${c.name}'. Closing db now to resume the upgrade.`):console.warn(`Another connection wants to delete database '${c.name}'. Closing db now to resume the delete request.`),c.close({disableAutoOpen:!1})}),this.on(`blocked`,function(e){!e.newVersion||e.newVersion<e.oldVersion?console.warn(`Dexie.delete('${c.name}') was blocked`):console.warn(`Upgrade '${c.name}' blocked by other connection holding version ${e.oldVersion/10}`)}),this._maxKey=Yt(n.IDBKeyRange),this._createTransaction=function(e,t,n,r){return new c.Transaction(e,t,n,c._options.chromeTransactionDurability,r)},this._fireOnBlocked=function(e){c.on(`blocked`).fire(e),_n.toArray().filter(function(e){return e.name===c.name&&e!==c&&!e._state.vcFired}).map(function(t){return t.on(`versionchange`).fire(e)})},this.use(Wn),this.use(er),this.use(qn),this.use(zn),this.use(Hn),new Proxy(this,{get:function(e,t,n){var r;return t===`_vip`||(t===`table`?function(e){return tr(c.table(e),d)}:(r=Reflect.get(e,t,n))instanceof St?tr(r,d):t===`tables`?r.map(function(e){return tr(e,d)}):t===`_createTransaction`?function(){return tr(r.apply(this,arguments),d)}:r)}}));this.vip=d,l.forEach(function(e){return e(c)})}var ir,ve=typeof Symbol<`u`&&`observable`in Symbol?Symbol.observable:`@@observable`,ar=(or.prototype.subscribe=function(e,t,n){return this._subscribe(e&&typeof e!=`function`?e:{next:e,error:t,complete:n})},or.prototype[ve]=function(){return this},or);function or(e){this._subscribe=e}try{ir={indexedDB:r.indexedDB||r.mozIndexedDB||r.webkitIndexedDB||r.msIndexedDB,IDBKeyRange:r.IDBKeyRange||r.webkitIDBKeyRange}}catch{ir={indexedDB:null,IDBKeyRange:null}}function sr(e){var t,n=!1,r=new ar(function(r){var i=I(e),a,o=!1,s={},c={},l={get closed(){return o},unsubscribe:function(){o||(o=!0,a&&a.abort(),u&&Z.storagemutated.unsubscribe(p))}},u=(r.start&&r.start(l),!1),d=function(){return it(m)};function f(){return kn(c,s)}var p=function(e){On(s,e),f()&&d()},m=function(){var l,m,h;!o&&ir.indexedDB&&(s={},l={},a&&a.abort(),a=new AbortController,h=(t=>{var n=Re();try{i&&Xe();var r=Ye(e,t);return r=i?r.finally(Ze):r}finally{n&&ze()}})(m={subscr:l,signal:a.signal,requery:d,querier:e,trans:null}),u||=(Z.storagemutated.subscribe(p),!0),Promise.resolve(h).then(function(e){n=!0,t=e,o||m.signal.aborted||(f()||(c=l,f())?d():(s={},it(function(){return!o&&r.next&&r.next(e)})))},function(e){n=!1,[`DatabaseClosedError`,`AbortError`].includes(e?.name)||o||it(function(){o||r.error&&r.error(e)})}))};return setTimeout(d,0),l});return r.hasValue=function(){return n},r.getValue=function(){return t},r}var cr=nr;function lr(e){var t=dr;try{dr=!0,Z.storagemutated.fire(e),Pn(e,!0)}finally{dr=t}}u(cr,t(t({},T),{delete:function(e){return new cr(e,{addons:[]}).delete()},exists:function(e){return new cr(e,{addons:[]}).open().then(function(e){return e.close(),!0}).catch(`NoSuchDatabaseError`,function(){return!1})},getDatabaseNames:function(e){try{return t=cr.dependencies,n=t.indexedDB,t=t.IDBKeyRange,(yn(n)?Promise.resolve(n.databases()).then(function(e){return e.map(function(e){return e.name}).filter(function(e){return e!==lt})}):vn(n,t).toCollection().primaryKeys()).then(e)}catch{return at(new V.MissingAPI)}var t,n},defineClass:function(){return function(e){o(this,e)}},ignoreTransaction:function(e){return U.trans?nt(U.transless||De,e):e()},vip:$,async:function(e){return function(){try{var t=Ln(e.apply(this,arguments));return t&&typeof t.then==`function`?t:W.resolve(t)}catch(e){return at(e)}}},spawn:function(e,t,n){try{var r=Ln(e.apply(n,t||[]));return r&&typeof r.then==`function`?r:W.resolve(r)}catch(e){return at(e)}},currentTransaction:{get:function(){return U.trans||null}},waitFor:function(e,t){return e=W.resolve(typeof e==`function`?cr.ignoreTransaction(e):e).timeout(t||6e4),U.trans?U.trans.waitFor(e):e},Promise:W,debug:{get:function(){return pe},set:function(e){me(e)}},derive:p,extend:o,props:u,override:_,Events:wt,on:Z,liveQuery:sr,extendObservabilitySet:On,getByKeyPath:b,setByKeyPath:x,delByKeyPath:function(e,t){typeof t==`string`?x(e,t,void 0):`length`in t&&[].map.call(t,function(t){x(e,t,void 0)})},shallowClone:S,deepClone:O,getObjectDiff:Bn,cmp:G,asap:y,minKey:-1/0,addons:[],connections:{get:_n.toArray},errnames:ne,dependencies:ir,cache:An,semVer:`4.4.4`,version:`4.4.4`.split(`.`).map(function(e){return parseInt(e)}).reduce(function(e,t,n){return e+t/10**(2*n)})})),cr.maxKey=Yt(cr.dependencies.IDBKeyRange),typeof dispatchEvent<`u`&&typeof addEventListener<`u`&&(Z(Ut,function(e){dr||=(e=new CustomEvent(X,{detail:e}),dr=!0,dispatchEvent(e),!1)}),addEventListener(X,function(e){e=e.detail,dr||lr(e)}));var ur,dr=!1,fr=function(){};return typeof BroadcastChannel<`u`&&((fr=function(){(ur=new BroadcastChannel(X)).onmessage=function(e){return e.data&&lr(e.data)}})(),typeof ur.unref==`function`&&ur.unref(),Z(Ut,function(e){dr||ur.postMessage(e)})),typeof addEventListener<`u`&&(addEventListener(`pagehide`,function(e){if(!nr.disableBfCache&&e.persisted){pe&&console.debug(`Dexie: handling persisted pagehide`),ur?.close();for(var t=0,n=_n.toArray();t<n.length;t++)n[t].close({disableAutoOpen:!1})}}),addEventListener(`pageshow`,function(e){!nr.disableBfCache&&e.persisted&&(pe&&console.debug(`Dexie: handling persisted pageshow`),fr(),lr({all:new xn(-1/0,[[]])}))})),W.rejectionMapper=function(e,t){return!e||e instanceof z||e instanceof TypeError||e instanceof SyntaxError||!e.name||!ie[e.name]?e:(t=new ie[e.name](t||e.message,e),`stack`in e&&f(t,`stack`,{get:function(){return this.inner.stack}}),t)},me(pe),t(nr,Object.freeze({__proto__:null,DEFAULT_MAX_CONNECTIONS:1e3,Dexie:nr,Entity:ht,PropModification:yt,RangeSet:xn,add:function(e){return new yt({add:e})},cmp:G,default:nr,liveQuery:sr,mergeRanges:Cn,rangesOverlap:wn,remove:function(e){return new yt({remove:e})},replacePrefix:function(e,t){return new yt({replacePrefix:[e,t]})}}),{default:nr}),nr})})),Ee=e(n(),1),De=c(),U=ae(),Oe=e(Te(),1),ke=Symbol.for(`Dexie`),Ae=globalThis[ke]||(globalThis[ke]=Oe.default);if(Oe.default.semVer!==Ae.semVer)throw Error(`Two different versions of Dexie loaded in the same app: ${Oe.default.semVer} and ${Ae.semVer}`);var{liveQuery:W,mergeRanges:je,rangesOverlap:Me,RangeSet:Ne,cmp:Pe,Entity:Fe,PropModification:Ie,replacePrefix:Le,add:Re,remove:ze,DexieYProvider:Be}=Ae,Ve=new Ae(`EMMReferenceCacheDB`);Ve.version(1).stores({profiles:`[user_id+id], user_id, department_id, status`,departments:`[user_id+id], user_id, dep_status`,rooms:`[user_id+id], user_id, room_code`,cache_metadata:`[user_id+resource], user_id, resource, last_checked_at`}),Ve.version(2).stores({profiles:`[user_id+id], user_id, department_id, status`,departments:`[user_id+id], user_id, dep_status`,rooms:`[user_id+id], user_id, room_code`,cache_metadata:`[user_id+resource], user_id, resource, last_checked_at`,report_meetings:`[user_id+id], user_id, [user_id+meeting_date], meeting_date, updated_at`}),Ve.version(3).stores({profiles:`[user_id+id], user_id, department_id, status`,departments:`[user_id+id], user_id, dep_status`,meeting_rooms:`[user_id+id], user_id, room_code`,rooms:null,cache_metadata:`[user_id+resource], user_id, resource, last_checked_at`,report_meetings:`[user_id+id], user_id, [user_id+meeting_date], meeting_date, updated_at`});var He=[`profiles`,`departments`,`meeting_rooms`,`report_meetings`,`cache_metadata`],Ue=(e,t)=>Ve.cache_metadata.get([e,t]),We=(e,t,n)=>Ve.cache_metadata.put({user_id:e,resource:t,...n}),Ge=async e=>{e&&await Ve.transaction(`rw`,...He.map(e=>Ve[e]),async()=>{await Promise.all(He.map(t=>Ve[t].where(`user_id`).equals(e).delete()))})},Ke=1800*1e3,qe=`emm_ref_cache_checked_`,Je=new Map,Ye={departments:{table:`departments`,fetchRows:()=>L.from(`departments`).select(`*`).order(`sort_order`,{ascending:!0}).order(`name`,{ascending:!0}),checkSignature:()=>L.from(`departments`).select(`updated_at`,{count:`exact`}).order(`updated_at`,{ascending:!1}).limit(1)},meeting_rooms:{table:`meeting_rooms`,fetchRows:()=>L.from(`meeting_rooms`).select(`*`).eq(`is_active`,!0).order(`sort_order`,{ascending:!0}).order(`room_code`,{ascending:!0}),checkSignature:()=>L.from(`meeting_rooms`).select(`updated_at`,{count:`exact`}).eq(`is_active`,!0).order(`updated_at`,{ascending:!1}).limit(1)},profiles:{table:`v_public_profiles`,fetchRows:()=>L.from(`v_public_profiles`).select(`*`).order(`full_name`,{ascending:!0}),checkSignature:()=>L.from(`v_public_profiles`).select(`updated_at`,{count:`exact`}).order(`updated_at`,{ascending:!1}).limit(1)}},Xe=async(e,t,n,r)=>{let i=Date.now();await Ve.transaction(`rw`,Ve[t],Ve.cache_metadata,async()=>{await Ve[t].where(`user_id`).equals(e).delete(),n.length>0&&await Ve[t].bulkPut(n.map(t=>({...t,user_id:e}))),await Ve.cache_metadata.put({user_id:e,resource:t,last_checked_at:i,last_synced_at:i,max_updated_at:r||null,row_count:n.length})})},Ze=async(e,t,{force:n=!1}={})=>{let r=Ye[t];if(!r)return!1;let[i,a]=await Promise.all([Ue(e,t),Ve[t].where(`user_id`).equals(e).count()]),o=null,s=null,c=n||a===0||!i;if(!c){let{data:e,count:t,error:n}=await r.checkSignature();if(n)c=!0;else{o=e?.[0]?.updated_at||null,s=typeof t==`number`?t:null;let n=s!==null&&s!==i.row_count,r=o!==(i.max_updated_at||null);(n||r)&&(c=!0)}}if(!c)return await We(e,t,{...i,last_checked_at:Date.now()}),!1;let{data:l,error:u}=await r.fetchRows();if(u)throw u;let d=l||[];return await Xe(e,t,d,o||d.reduce((e,t)=>{let n=t.updated_at||``;return n>e?n:e},``)||null),!0},Qe=async e=>{try{if(!sessionStorage.getItem(`${qe}${e}`))return!0}catch{return!0}let t=await Promise.all([Ue(e,`departments`),Ue(e,`meeting_rooms`),Ue(e,`profiles`)]),n=Date.now();return t.some(e=>!e?.last_checked_at||n-e.last_checked_at>=18e5)},$e=async(e,{force:t=!1}={})=>{if(!e)return{checked:!1,updated:[]};let n=`${e}:${t?`force`:`auto`}`;if(Je.has(n))return Je.get(n);let r=(async()=>{if(!t&&!await Qe(e))return{checked:!1,updated:[]};let n=await Promise.all([`departments`,`meeting_rooms`,`profiles`].map(async n=>await Ze(e,n,{force:t})?n:null));try{sessionStorage.setItem(`${qe}${e}`,String(Date.now()))}catch{}return{checked:!0,updated:n.filter(Boolean)}})().finally(()=>{Je.delete(n)});return Je.set(n,r),r},et=async(e,t)=>{if(!e||!Ye[t])return!1;let n=await Ze(e,t,{force:!0});return window.dispatchEvent(new CustomEvent(`emm-reference-updated`,{detail:{userId:e,resource:t}})),n},tt=async e=>{e&&(await $e(e,{force:!0}),window.dispatchEvent(new CustomEvent(`emm-data-refresh`,{detail:{userId:e,at:Date.now()}})))},nt=async e=>{if(!e)return{departments:[],rooms:[],profiles:[]};let[t,n,r]=await Promise.all([Ve.departments.where(`user_id`).equals(e).toArray(),Ve.meeting_rooms.where(`user_id`).equals(e).toArray(),Ve.profiles.where(`user_id`).equals(e).toArray()]),i=new Map(t.map(e=>[e.id,e])),a=r.map(e=>{let t=e.department_id?i.get(e.department_id):null,n=e.departments||t||(e.dep_code||e.department_name?{dep_code:e.dep_code,name:e.department_name}:null);return{...e,departments:n}});return{departments:t,rooms:[...n].sort((e,t)=>{let n=(Number(e?.sort_order)||0)-(Number(t?.sort_order)||0);return n===0?(e.room_code||e.room_name||``).localeCompare(t.room_code||t.room_name||``,`vi`,{sensitivity:`base`}):n}),profiles:a}},rt=H(`eye-off`,[[`path`,{d:`M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49`,key:`ct8e1f`}],[`path`,{d:`M14.084 14.158a3 3 0 0 1-4.242-4.242`,key:`151rxh`}],[`path`,{d:`M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143`,key:`13bj9a`}],[`path`,{d:`m2 2 20 20`,key:`1ooewy`}]]),it=H(`user`,[[`path`,{d:`M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2`,key:`975kel`}],[`circle`,{cx:`12`,cy:`7`,r:`4`,key:`17ys0d`}]]),at=(e,t)=>String(e||``).localeCompare(String(t||``),`vi`,{numeric:!0,sensitivity:`base`}),ot=(e,t)=>{if(!Array.isArray(t)||t.length===0)return e.map(e=>({type:`person`,p:e,depth:0}));let n=t.filter(e=>e?.id),r=new Map(n.map(e=>[e.id,e])),i=new Map;n.forEach(e=>{let t=e.parent_id&&r.has(e.parent_id)&&e.parent_id!==e.id?e.parent_id:null,n=i.get(t)||[];n.push(e),i.set(t,n)});let a=e=>[...e].sort((e,t)=>{let n=e.sort_order??2**53-1,r=t.sort_order??2**53-1;return n===r?at(e.dep_code||e.code||``,t.dep_code||t.code||``)||at(e.name||``,t.name||``):n-r}),o=[],s=new Set,c=(e,t)=>{a(i.get(e)||[]).forEach(e=>{s.has(e.id)||(s.add(e.id),o.push({dept:e,depth:t}),c(e.id,t+1))})};c(null,0),a(n).forEach(e=>{s.has(e.id)||(s.add(e.id),o.push({dept:e,depth:0}))});let l=new Map,u=[];e.forEach(e=>{let t=e.department_id||e.departments?.id||null;if(t&&r.has(t)){let n=l.get(t)||[];n.push(e),l.set(t,n)}else u.push(e)});let d=e=>[...e].sort((e,t)=>at(e.full_name||``,t.full_name||``)||at(e.employee_code||``,t.employee_code||``)),f=[];return o.forEach(({dept:e,depth:t})=>{let n=l.get(e.id);!n||n.length===0||(f.push({type:`header`,key:`hdr-${e.id}`,code:e.dep_code||e.code||``,label:e.name||`Phòng ban`,depth:t}),d(n).forEach(e=>{f.push({type:`person`,p:e,depth:t+1})}))}),u.length>0&&(f.push({type:`header`,key:`hdr-unassigned`,code:``,label:`Chưa phân phòng`,depth:0}),d(u).forEach(e=>{f.push({type:`person`,p:e,depth:1})})),f},st=({profiles:e=[],departments:t=null,value:n=``,onChange:c,placeholder:l=`-- Chưa gán --`,fallbackLabel:u=``,disabled:d=!1,size:f=`md`,className:p=``})=>{let[m,h]=(0,Ee.useState)(!1),[g,_]=(0,Ee.useState)(``),[v,y]=(0,Ee.useState)({top:0,left:0,width:280,openUp:!1}),b=(0,Ee.useRef)(null),x=(0,Ee.useRef)(null),S=(0,Ee.useRef)(null),C=(0,Ee.useMemo)(()=>e.find(e=>e.id===n)||null,[e,n]),w=(0,Ee.useMemo)(()=>ot(e,t),[e,t]),T=(0,Ee.useMemo)(()=>{let t=String(g||``).trim();return t?e.map((e,n)=>({p:e,idx:n,score:a(t,e.full_name,e.employee_code,e.company_email,e.dep_code,e.department_name,e.job_position)})).filter(e=>e.score>0).sort((e,t)=>t.score-e.score||e.idx-t.idx).map(e=>({type:`person`,p:e.p,depth:0})):w},[e,w,g]),E=(0,Ee.useMemo)(()=>T.filter(e=>e.type===`person`).map(e=>e.p),[T]),D=()=>{if(!b.current)return;let e=b.current.getBoundingClientRect(),t=Math.max(e.width,280),n=window.innerHeight-e.bottom,r=n<280&&e.top>n,i=Math.max(8,window.innerWidth-t-8),a=Math.min(Math.max(8,e.left),i);y({top:r?e.top-6:e.bottom+6,left:a,width:t,openUp:r})};(0,Ee.useEffect)(()=>{if(!m)return;D();let e=window.setTimeout(()=>{S.current?.focus()},10),t=()=>D(),n=e=>{b.current?.contains(e.target)||x.current?.contains(e.target)||h(!1)},r=e=>{e.key===`Escape`&&h(!1)};return window.addEventListener(`resize`,t),window.addEventListener(`scroll`,t,!0),document.addEventListener(`mousedown`,n),document.addEventListener(`keydown`,r),()=>{window.clearTimeout(e),window.removeEventListener(`resize`,t),window.removeEventListener(`scroll`,t,!0),document.removeEventListener(`mousedown`,n),document.removeEventListener(`keydown`,r)}},[m]);let O=e=>{h(!1),_(``),e!==(n||``)&&c?.(e),window.requestAnimationFrame(()=>{b.current?.focus()})},k=f===`sm`?`h-8 px-2.5 rounded-lg text-xs`:`h-9 px-3 rounded-xl text-xs`;return(0,U.jsxs)(`div`,{className:`relative ${p}`,onClick:e=>e.stopPropagation(),onMouseDown:e=>e.stopPropagation(),children:[(0,U.jsxs)(`button`,{ref:b,type:`button`,disabled:d,onClick:e=>{e.stopPropagation(),d||h(e=>{let t=!e;return t&&_(``),t})},className:`w-full ${k} bg-black/30 hover:bg-black/45 border ${m?`border-orange-500`:`border-white/15`} text-left flex items-center justify-between gap-2 transition-colors disabled:opacity-50 outline-none`,children:[(0,U.jsxs)(`span`,{className:`truncate flex items-center gap-1.5 min-w-0`,children:[(0,U.jsx)(it,{className:`w-3.5 h-3.5 text-white/35 shrink-0`}),C?(0,U.jsxs)(`span`,{className:`truncate text-white font-medium`,children:[C.full_name,C.employee_code?(0,U.jsxs)(`span`,{className:`ml-1 text-[11px] font-mono text-orange-300/90`,children:[`(`,C.employee_code,`)`]}):null]}):u?(0,U.jsx)(`span`,{className:`truncate text-white/55 italic`,children:u}):(0,U.jsx)(`span`,{className:`truncate text-white/40`,children:l})]}),(0,U.jsx)(r,{className:`w-3.5 h-3.5 text-white/45 shrink-0 transition-transform ${m?`rotate-180 text-orange-400`:``}`})]}),m&&(0,De.createPortal)((0,U.jsxs)(`div`,{ref:x,onClick:e=>e.stopPropagation(),onMouseDown:e=>e.stopPropagation(),style:{position:`fixed`,top:v.top,left:v.left,width:v.width,transform:v.openUp?`translateY(-100%)`:`none`,zIndex:9999},className:`bg-slate-900/98 backdrop-blur-xl border border-white/15 rounded-2xl shadow-2xl overflow-hidden text-xs text-white`,children:[(0,U.jsx)(`div`,{className:`p-2 border-b border-white/10 bg-black/25`,children:(0,U.jsxs)(`div`,{className:`relative`,children:[(0,U.jsx)(o,{className:`w-3.5 h-3.5 text-white/40 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none`}),(0,U.jsx)(`input`,{ref:S,type:`text`,value:g,onChange:e=>_(e.target.value),onKeyDown:e=>{e.key===`Enter`&&E.length>0?(e.preventDefault(),O(E[0].id)):e.key===`Escape`?(e.preventDefault(),h(!1),window.requestAnimationFrame(()=>{b.current?.focus()})):e.key===`Tab`&&(h(!1),b.current?.focus())},placeholder:`Tìm theo tên hoặc mã NV...`,className:`w-full h-8 pl-8 pr-7 rounded-xl bg-black/40 border border-white/10 focus:border-orange-500 text-xs text-white placeholder:text-white/35 outline-none`}),g&&(0,U.jsx)(`button`,{type:`button`,onClick:()=>_(``),className:`absolute right-2 top-1/2 -translate-y-1/2 text-white/40 hover:text-white`,"aria-label":`Xóa từ khóa`,children:(0,U.jsx)(i,{className:`w-3.5 h-3.5`})})]})}),(0,U.jsxs)(`div`,{className:`max-h-56 overflow-y-auto divide-y divide-white/5 p-1`,children:[(0,U.jsxs)(`button`,{type:`button`,onClick:()=>O(``),className:`w-full px-2.5 py-2 rounded-xl text-left flex items-center justify-between gap-2 transition-colors ${n?`text-white/60 hover:bg-white/10 hover:text-white`:`bg-orange-500/15 text-orange-300 font-semibold`}`,children:[(0,U.jsx)(`span`,{children:l}),!n&&(0,U.jsx)(s,{className:`w-3.5 h-3.5 shrink-0`})]}),E.length===0?(0,U.jsx)(`div`,{className:`px-3 py-4 text-center text-white/40 text-[11px]`,children:`Không tìm thấy nhân sự phù hợp.`}):T.map(e=>{if(e.type===`header`)return(0,U.jsxs)(`div`,{style:{paddingLeft:`${10+Math.min(e.depth||0,5)*12}px`},className:`pr-2.5 py-1.5 text-[10px] font-bold uppercase tracking-wider text-sky-300/80 bg-white/[0.03] select-none`,children:[e.code?`${e.code} · `:``,e.label]},e.key);let t=e.p,r=t.id===n,i=[t.dep_code||t.department_name,t.job_position].filter(Boolean).join(` · `);return(0,U.jsxs)(`button`,{type:`button`,style:{paddingLeft:`${e.depth>0?10+Math.min(e.depth,6)*12:10}px`},onClick:()=>O(t.id),className:`w-full pr-2.5 py-2 rounded-xl text-left flex items-center justify-between gap-2 transition-colors ${r?`bg-orange-500/20 text-white`:`text-white/85 hover:bg-white/10`}`,children:[(0,U.jsxs)(`div`,{className:`min-w-0`,children:[(0,U.jsxs)(`p`,{className:`truncate font-semibold`,children:[t.full_name,t.employee_code?(0,U.jsxs)(`span`,{className:`ml-1.5 text-[11px] font-mono text-orange-400`,children:[`(`,t.employee_code,`)`]}):null]}),i&&(0,U.jsx)(`p`,{className:`truncate text-[10px] text-white/45 mt-0.5`,children:i})]}),r&&(0,U.jsx)(s,{className:`w-3.5 h-3.5 text-orange-400 shrink-0`})]},t.id)})]})]}),document.body)]})},ct=(e=[],t=20)=>{let n=Array.isArray(e)?e:[],r=t===`ALL`||t===1/0?`ALL`:Math.max(1,parseInt(t,10)||20),[i,a]=Ee.useState(r),[o,s]=Ee.useState(1),c=n.length,l=i===`ALL`||i===1/0,u=l?Math.max(1,c):i,d=l?1:Math.max(1,Math.ceil(c/u)),f=Math.min(Math.max(1,o),d),p=l?0:(f-1)*u,m=l?c:Math.min(p+u,c),h=(0,Ee.useMemo)(()=>n.slice(p,m),[n,p,m]);return{pageSize:l?`ALL`:i,currentPage:f,totalItems:c,totalPages:d,startIndex:p,endIndex:m,paginatedRows:h,setPage:e=>{let t=parseInt(e,10);Number.isNaN(t)||s(Math.min(Math.max(1,t),d))},setPageSize:e=>{if(e===`ALL`||e===1/0||e===`---`){a(`ALL`),s(1);return}let t=parseInt(e,10);Number.isNaN(t)||t<1||(a(t),s(1))}}},lt=({pagination:e,itemLabel:t=`dòng`,leftActions:n=null,className:r=``})=>{let{pageSize:i,currentPage:a,totalItems:o,totalPages:s,startIndex:c,endIndex:l,setPage:u,setPageSize:d}=e,f=o===0?0:c+1,p=o===0?0:l;return(0,U.jsxs)(`div`,{className:`flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 px-4 py-2.5 border-t border-white/10 bg-black/25 text-xs text-white/75 ${r}`,children:[(0,U.jsxs)(`div`,{className:`flex flex-wrap items-center gap-3`,children:[(0,U.jsxs)(`div`,{className:`text-[11px] text-white/55`,children:[`Hiển thị`,` `,(0,U.jsxs)(`span`,{className:`font-mono font-bold text-white/85`,children:[f,`–`,p]}),` `,`/ `,(0,U.jsx)(`span`,{className:`font-mono font-bold text-white/85`,children:o}),` `,t]}),n]}),(0,U.jsxs)(`div`,{className:`flex flex-wrap items-center justify-between sm:justify-end gap-3`,children:[(0,U.jsxs)(`div`,{className:`flex items-center gap-1.5 text-[11px] text-white/60`,children:[(0,U.jsx)(`span`,{children:`Số dòng/trang:`}),(0,U.jsx)(`div`,{className:`inline-flex items-center bg-black/40 border border-white/15 rounded-lg p-0.5 gap-0.5`,children:[10,20,50,100,200,500,`---`].map(e=>(0,U.jsx)(`button`,{type:`button`,onClick:()=>d(e===`---`?`ALL`:e),className:`px-2 py-1 rounded-md text-[11px] font-mono font-bold transition-colors ${(e===`---`?i===`ALL`:i===e)?`bg-orange-500 text-white shadow`:`text-white/70 hover:text-white hover:bg-white/10`}`,title:e===`---`?`Hiển thị toàn bộ`:`Hiển thị ${e} dòng mỗi trang`,children:e},String(e)))})]}),(0,U.jsxs)(`div`,{className:`flex items-center gap-1`,children:[(0,U.jsx)(`button`,{type:`button`,disabled:a<=1,onClick:()=>u(1),"aria-label":`Trang đầu`,title:`Trang đầu`,className:`h-7 min-w-[30px] px-2 rounded-lg bg-white/5 hover:bg-white/15 border border-white/10 text-[11px] font-mono font-bold text-white transition-colors disabled:opacity-35 disabled:cursor-not-allowed`,children:`<<`}),(0,U.jsx)(`button`,{type:`button`,disabled:a<=1,onClick:()=>u(a-1),"aria-label":`Trang trước`,title:`Trang trước`,className:`h-7 min-w-[28px] px-2 rounded-lg bg-white/5 hover:bg-white/15 border border-white/10 text-[11px] font-mono font-bold text-white transition-colors disabled:opacity-35 disabled:cursor-not-allowed`,children:`<`}),(0,U.jsxs)(`span`,{className:`px-2.5 text-[11px] font-mono text-white/80 whitespace-nowrap`,children:[`Trang `,(0,U.jsx)(`strong`,{className:`text-orange-400`,children:a}),` / `,s]}),(0,U.jsx)(`button`,{type:`button`,disabled:a>=s,onClick:()=>u(a+1),"aria-label":`Trang tiếp theo`,title:`Trang tiếp theo`,className:`h-7 min-w-[28px] px-2 rounded-lg bg-white/5 hover:bg-white/15 border border-white/10 text-[11px] font-mono font-bold text-white transition-colors disabled:opacity-35 disabled:cursor-not-allowed`,children:`>`}),(0,U.jsx)(`button`,{type:`button`,disabled:a>=s,onClick:()=>u(s),"aria-label":`Trang cuối`,title:`Trang cuối`,className:`h-7 min-w-[30px] px-2 rounded-lg bg-white/5 hover:bg-white/15 border border-white/10 text-[11px] font-mono font-bold text-white transition-colors disabled:opacity-35 disabled:cursor-not-allowed`,children:`>>`})]})]})]})},ut=({visible:e,onToggle:t,className:n=``})=>(0,U.jsxs)(`button`,{type:`button`,onClick:t,title:e?`Ẩn dòng nhập liệu nhanh ở cuối bảng`:`Hiện dòng nhập liệu nhanh ở cuối bảng`,className:`inline-flex items-center gap-1.5 h-7 px-2.5 rounded-lg border text-[11px] font-semibold transition-colors ${e?`bg-orange-500/15 border-orange-500/30 text-orange-300 hover:bg-orange-500/25`:`bg-white/5 border-white/15 text-white/75 hover:bg-white/10 hover:text-white`} ${n}`,children:[e?(0,U.jsx)(rt,{className:`w-3.5 h-3.5`}):(0,U.jsx)(be,{className:`w-3.5 h-3.5`}),(0,U.jsx)(`span`,{children:e?`Ẩn dòng nhập nhanh`:`Hiện dòng nhập nhanh`})]}),dt=`Một người đảm nhiệm nhiều vai trò — tự động điền cùng chữ ký`,ft=e=>{if(!e||typeof e!=`object`)return!1;let t=String(e.method||``).trim().toUpperCase();return t===`HAND_SIGNED_SCAN`||t===`SCAN`||e.confirmed_by_scan===!0},pt=e=>{if(!e||typeof e!=`object`||ft(e))return!1;let t=String(e.method||``).trim().toUpperCase();return e.signature_base64&&String(e.signature_base64).trim()?!0:t!==`SUBMIT`&&!!(e.signed_at||e.confirmed_at||t===`DIGITAL_DRAW`||t===`ELECTRONIC`)},mt=e=>ft(e)?`SCAN`:pt(e)?`ELECTRONIC`:`PENDING`,ht=e=>{let t=mt(e);return t===`SCAN`?`Đã ký tay — Xác nhận bản scan`:t===`ELECTRONIC`?`Đã ký điện tử`:`Chờ ký xác nhận`},G=e=>{let t=mt(e);return t===`SCAN`?`Đã ký tay — Xác nhận bản scan`:t===`ELECTRONIC`?`Đã ký điện tử`:`Chờ ký xác nhận`},gt=e=>{let t=String(e||``).trim().replace(/\s+/g,` `).toLowerCase();return!t||t===`---`||t===`n/a`||/^[.\-_…\s]+$/.test(t)?``:t},_t=e=>!!(e&&typeof e==`object`&&!e.is_proxy&&(ft(e)||pt(e))),vt=(e,t=null,n=``)=>{let r=e?.user_id||t||null;if(r)return`uid:${String(r).trim().toLowerCase()}`;let i=gt(e?.full_name||e?.signer_name||n);return i?`name:${i}`:``},yt=(e=[])=>{if(!Array.isArray(e)||e.length===0)return e;let t=new Map,n=new Map;e.forEach(e=>{if(!e||e.isUnilateralVacant)return;let r=e.sigData;if(!_t(r))return;let i=r?.user_id||e.expectedUserId||null;i&&!t.has(String(i))&&t.set(String(i),r);let a=gt(r?.full_name||r?.signer_name||e.expectedName);a&&!n.has(a)&&n.set(a,r)});let r=e.map(e=>{if(!e||e.isUnilateralVacant)return e;let r=e.sigData;if(r&&(ft(r)||pt(r)))return{...e};let i=e.expectedUserId?String(e.expectedUserId):``,a=gt(e.expectedName),o=i&&t.get(i)||a&&n.get(a)||null;return o?{...e,sigData:{...o,auto_filled_same_user:!0,auto_filled_reason:dt}}:{...e}}),i=new Map;return r.forEach(e=>{if(!e||e.isUnilateralVacant||!_t(e.sigData))return;let t=vt(e.sigData,e.expectedUserId,e.expectedName);t&&i.set(t,(i.get(t)||0)+1)}),r.map(e=>{if(!e||e.isUnilateralVacant||!_t(e.sigData))return e;let t=vt(e.sigData,e.expectedUserId,e.expectedName);return t&&(i.get(t)||0)>1?{...e,sigData:{...e.sigData,auto_filled_same_user:!0,auto_filled_reason:e.sigData.auto_filled_reason||`Một người đảm nhiệm nhiều vai trò — tự động điền cùng chữ ký`}}:e})},bt=(e={},t={},n={})=>{let r=e&&typeof e==`object`?{...e}:{},i=new Set((Array.isArray(n.skipRoles)?n.skipRoles:[]).map(e=>String(e).toUpperCase()));return yt(Object.entries(t||{}).map(([e,t])=>({roleKey:e,expectedUserId:typeof t==`string`?t:t?.id||t?.user_id||null,expectedName:typeof t==`object`&&t&&(t.full_name||t.name)||``,sigData:r[e]||null,isUnilateralVacant:i.has(String(e).toUpperCase())}))).forEach(e=>{e?.roleKey&&e.sigData&&!e.isUnilateralVacant&&(r[e.roleKey]=e.sigData)}),r},xt=(e,t=[])=>{if(!e||typeof e!=`object`)return null;let n=e.signatures&&typeof e.signatures==`object`?e.signatures:{};for(let e of t){let t=n[e];if(t&&typeof t==`object`&&(ft(t)||pt(t)))return t}if(n.HAND_SIGNED_SCAN&&ft(n.HAND_SIGNED_SCAN))return n.HAND_SIGNED_SCAN;let r=Array.isArray(e.scanned_docs)&&e.scanned_docs.length>0;return e.step_completed_by_scan===!0&&r?{method:`HAND_SIGNED_SCAN`,confirmed_by_scan:!0,confirmed_at:e.acted_at||null,confirmed_by_name:e.confirmed_by_name||null}:null},St=`emm_asset_mgmt_pending_focus_v1`,Ct=(e={})=>{if(!e||typeof e!=`object`)return e;let t=e.ref_type?String(e.ref_type).trim().toUpperCase():null,n=e.ref_id||null,r=e.workflow_case_id||(t===`WORKFLOW_CASE`?n:null)||null,i=e.transaction_id||(t===`TRANSACTION`?n:null)||null,a=e.maintenance_ticket_id||(t===`MAINTENANCE_TICKET`?n:null)||null,o=t;(!o||o===`SYSTEM`)&&(r?o=`WORKFLOW_CASE`:i?o=`TRANSACTION`:a&&(o=`MAINTENANCE_TICKET`));let s=n||r||i||a||null;return{...e,body:e.body||e.message||``,message:e.message||e.body||``,workflow_case_id:r,transaction_id:i,maintenance_ticket_id:a,ref_type:o,ref_id:s}},wt=(e=``)=>{let t=String(e||``).toUpperCase().match(/\b[A-Z]{2,6}-[A-Z0-9-]{2,24}\b/g);return t?Array.from(new Set(t)):[]},Tt=(e,{workflowCases:t=[],transactions:n=[],tickets:r=[]}={})=>{let i=Ct(e||{}),a=String(i.notification_type||``).trim().toUpperCase(),o=String(i.ref_type||``).trim().toUpperCase(),s=e=>e&&t.find(t=>t.id===e)||null,c=e=>e&&n.find(t=>t.id===e)||null,l=e=>e&&r.find(t=>t.id===e)||null,u=s(i.workflow_case_id||(o===`WORKFLOW_CASE`?i.ref_id:null)),d=c(i.transaction_id||(o===`TRANSACTION`?i.ref_id:null)),f=l(i.maintenance_ticket_id||(o===`MAINTENANCE_TICKET`?i.ref_id:null));if(!u&&!d&&!f){let e=wt(`${i.title||``} ${i.body||``} ${i.message||``}`);e.length>0&&(u=t.find(t=>e.includes(String(t.case_code||``).toUpperCase()))||null,u||(d=n.find(t=>e.includes(String(t.code||``).toUpperCase()))||null),!u&&!d&&(f=r.find(t=>e.includes(String(t.code||``).toUpperCase()))||null))}let p=o===`TRANSACTION`||a===`FAST_TRACK_INTERNAL_TRANSFER`||!i.workflow_case_id&&!!i.transaction_id,m=o===`MAINTENANCE_TICKET`||a.includes(`MAINTENANCE`)||!i.workflow_case_id&&!i.transaction_id&&!!i.maintenance_ticket_id,h=`UNKNOWN`,g=null,_=`workflows`;p&&(d||i.transaction_id||o===`TRANSACTION`&&i.ref_id)?(h=`TRANSACTION`,g=d?.id||i.transaction_id||i.ref_id||null,_=`transactions`):m&&(f||i.maintenance_ticket_id||o===`MAINTENANCE_TICKET`&&i.ref_id)?(h=`MAINTENANCE_TICKET`,g=f?.id||i.maintenance_ticket_id||i.ref_id||null,_=`maintenance`):u||i.workflow_case_id||o===`WORKFLOW_CASE`&&i.ref_id?(h=`WORKFLOW_CASE`,g=u?.id||i.workflow_case_id||i.ref_id||null,_=`workflows`):d||i.transaction_id?(h=`TRANSACTION`,g=d?.id||i.transaction_id||null,_=`transactions`):(f||i.maintenance_ticket_id)&&(h=`MAINTENANCE_TICKET`,g=f?.id||i.maintenance_ticket_id||null,_=`maintenance`),!u&&d?.workflow_case_id&&(u=s(d.workflow_case_id)),!u&&f?.workflow_case_id&&(u=s(f.workflow_case_id));let v=null;if(u){let e=[...u.asset_workflow_steps||[]].sort((e,t)=>Number(e.step_order||0)-Number(t.step_order||0));if(v=e.find(e=>e.status===`ACTIVE`)||e[e.length-1]||null,!d){let e=v?.linked_transaction_id||u.linked_transaction_id;e&&(d=c(e))}}return{notification:i,kind:h,refId:g,mgmtTab:_,wfCase:u,activeStep:v,tx:d,ticket:f}},Et=(e={})=>{if(!(typeof window>`u`||!e?.refId))try{let t={tab:e.tab||`workflows`,kind:e.kind||`WORKFLOW_CASE`,refId:e.refId,createdAt:Date.now()};window.sessionStorage?.setItem(St,JSON.stringify(t))}catch{}},Dt=(e=6e4)=>{if(typeof window>`u`)return null;try{let t=window.sessionStorage?.getItem(St);if(!t)return null;window.sessionStorage?.removeItem(St);let n=JSON.parse(t);return!n||typeof n!=`object`||!n.refId||Date.now()-Number(n.createdAt||0)>e?null:n}catch{return null}};Object.freeze({location_ids:[],using_department_ids:[],managing_department_ids:[],asset_statuses:[],employee_ids:[]});var Ot=Object.freeze([`IN_STOCK`,`IN_USE`,`MAINTENANCE`,`BROKEN`,`PENDING_LIQUIDATION`,`LOST`]),kt=e=>Array.from(new Set((Array.isArray(e)?e:[]).map(e=>String(e||``).trim()).filter(Boolean))),At=(e={})=>{let t=e&&typeof e==`object`?e:{};return{location_ids:kt(t.location_ids),using_department_ids:kt(t.using_department_ids),managing_department_ids:kt(t.managing_department_ids),asset_statuses:kt(t.asset_statuses).filter(e=>e!==`LIQUIDATED`),employee_ids:kt(t.employee_ids)}},jt=e=>{let t=At(e);return t.location_ids.length>0||t.using_department_ids.length>0||t.managing_department_ids.length>0||t.asset_statuses.length>0||t.employee_ids.length>0},Mt=e=>{if(!e)return[];let t=kt(e.scope_filters?.location_ids);if(t.length>0)return t;let n=kt(e.location_ids);return n.length>0?n:e.location_id?[e.location_id]:[]},Nt=e=>{if(!e)return{mode:`CUSTOM`,scope_type:`CUSTOM`,scope_filters:At({}),include_bulk_stock:!0};let t=String(e.scope_type||`ALL`).trim().toUpperCase(),n=t!==`EMPLOYEE`,r=typeof e.include_bulk_stock==`boolean`?e.include_bulk_stock:n;if(t===`ALL`)return{mode:`ALL`,scope_type:`ALL`,scope_filters:At({}),include_bulk_stock:r};let i=At(e.scope_filters);if(t===`CUSTOM`||jt(i))return{mode:`CUSTOM`,scope_type:`CUSTOM`,scope_filters:i,include_bulk_stock:r};let a=At({});return t===`LOCATION`?a.location_ids=Mt(e):t===`USING_DEPARTMENT`||t===`DEPARTMENT`?e.department_id&&(a.using_department_ids=[e.department_id]):t===`MANAGING_DEPARTMENT`?e.department_id&&(a.managing_department_ids=[e.department_id]):t===`EMPLOYEE`&&e.employee_id&&(a.employee_ids=[e.employee_id]),{mode:`CUSTOM`,scope_type:t,scope_filters:a,include_bulk_stock:r}},K=({mode:e=`CUSTOM`,scopeFilters:t={},includeBulkStock:n=!0}={})=>{let r=e===`ALL`,i=At(r?{}:t),a=i.using_department_ids.length===1&&i.managing_department_ids.length===0?i.using_department_ids[0]:i.managing_department_ids.length===1&&i.using_department_ids.length===0?i.managing_department_ids[0]:null;return{scope_type:r?`ALL`:`CUSTOM`,scope_filters:i,include_bulk_stock:!!n,location_id:r?null:i.location_ids[0]||null,location_ids:r?[]:i.location_ids,department_id:r?null:a,employee_id:!r&&i.employee_ids.length===1?i.employee_ids[0]:null}},Pt=(e,t)=>{let n=new Set;return kt(e).forEach(e=>{re(e,t).forEach(e=>n.add(e))}),n},Ft=({assets:e=[],stocks:t=[],scopeType:n=`CUSTOM`,scopeFilters:r=null,includeBulkStock:i=!0,locationIds:a=[],departmentId:o=``,employeeId:s=``,departments:c=[],profiles:l=[],locations:u=[],itemDefinitions:d=[],categories:f=[]}={})=>{let p=new Map((c||[]).map(e=>[e.id,e])),m=new Map((l||[]).map(e=>[e.id,e])),h=new Map((f||[]).map(e=>[e.id,e])),g=new Map((d||[]).map(e=>[e.id,e]));if(n===`ALL`)return{snapshotAssets:(e||[]).filter(e=>e&&e.status!==`LIQUIDATED`),snapshotStocks:i===!1?[]:(t||[]).filter(e=>e&&Number(e.quantity_on_hand||0)>0),deptSubtreeIds:new Set,deptEmpIds:new Set,deptLocIds:new Set,usingDeptLocIds:new Set,bulkSkippedReason:null};if(n===`CUSTOM`||r!==null){let n=At(r||{}),a=jt(n),o=new Set(n.location_ids),s=new Set(n.asset_statuses),d=new Set(n.employee_ids),f=Pt(n.using_department_ids,c),_=Pt(n.managing_department_ids,c),v=f.size>0?new Set((l||[]).filter(e=>f.has(e.department_id||``)).map(e=>e.id)):new Set,y=f.size>0?new Set((u||[]).filter(e=>f.has(e.department_id||``)).map(e=>e.id)):new Set,b=a?(e||[]).filter(e=>{if(!e||e.status===`LIQUIDATED`||o.size>0&&!o.has(e.location_id))return!1;if(f.size>0){let t=V(e,m,p);if(!(t&&f.has(t)||e.current_holder_id&&v.has(e.current_holder_id)))return!1}if(_.size>0){let t=e.item_definition_id?g.get(e.item_definition_id):null,n=e.category_id||t?.default_category_id||null,r=e.managing_department_id||F(n,h,c,e,m);if(!r||!_.has(r))return!1}return!(s.size>0&&!s.has(e.status)||d.size>0&&!d.has(e.current_holder_id))}):[],x=o.size>0||f.size>0||_.size>0,S=s.size>0||d.size>0,C=null;return i===!1?C=`DISABLED`:a?!x&&S&&(C=`NO_BULK_COMPATIBLE_FILTER`):C=`NO_FILTER`,{snapshotAssets:b,snapshotStocks:i===!1||!a||!x?[]:(t||[]).filter(e=>{if(!e||Number(e.quantity_on_hand||0)<=0||o.size>0&&!o.has(e.location_id)||f.size>0&&!y.has(e.location_id))return!1;if(_.size>0){let t=F((e.item_definition_id?g.get(e.item_definition_id):null)?.default_category_id||null,h,c,null,m);if(!t||!_.has(t))return!1}return!0}),deptSubtreeIds:f,deptEmpIds:v,deptLocIds:y,usingDeptLocIds:y,bulkSkippedReason:C}}let _=new Set(kt(a)),v=[`USING_DEPARTMENT`,`MANAGING_DEPARTMENT`,`DEPARTMENT`].includes(n),y=v&&o?re(o,c):new Set,b=v?new Set((l||[]).filter(e=>y.has(e.department_id||``)).map(e=>e.id)):new Set,x=v?new Set((u||[]).filter(e=>y.has(e.department_id||``)).map(e=>e.id)):new Set;return{snapshotAssets:(e||[]).filter(e=>{if(!e||e.status===`LIQUIDATED`)return!1;if(n===`LOCATION`)return _.size>0&&_.has(e.location_id);if(n===`EMPLOYEE`)return!!s&&e.current_holder_id===s;if(n===`USING_DEPARTMENT`){let t=V(e,m,p);return t&&y.has(t)||e.current_holder_id&&b.has(e.current_holder_id)}if(n===`MANAGING_DEPARTMENT`){let t=e.item_definition_id?g.get(e.item_definition_id):null,n=e.category_id||t?.default_category_id||null,r=e.managing_department_id||F(n,h,c,e,m);return!!(r&&y.has(r))}return n===`DEPARTMENT`?y.has(e.using_department_id||``)||b.has(e.current_holder_id)||x.has(e.location_id):!1}),snapshotStocks:i===!1||n===`EMPLOYEE`?[]:(t||[]).filter(e=>{if(!e||Number(e.quantity_on_hand||0)<=0)return!1;if(n===`LOCATION`)return _.size>0&&_.has(e.location_id);if(n===`USING_DEPARTMENT`||n===`DEPARTMENT`)return x.has(e.location_id);if(n===`MANAGING_DEPARTMENT`){let t=F((e.item_definition_id?g.get(e.item_definition_id):null)?.default_category_id||null,h,c,null,m);return!!(t&&y.has(t))}return!1}),deptSubtreeIds:y,deptEmpIds:b,deptLocIds:x,usingDeptLocIds:x,bulkSkippedReason:i===!1?`DISABLED`:null}},It=(e,t,n)=>{if(!t||t.length===0)return null;let r=t.map(n).filter(Boolean);return r.length===0?`${e} (${t.length})`:r.length<=2?`${e}: ${r.join(`, `)}`:`${e} (${r.length}): ${r.slice(0,2).join(`, `)}...`},Lt=(e,{deptMap:t,locMap:n,profMap:r,scopeMeta:i,statusMeta:a=O}={})=>{if(!e)return``;let o=i?.[e.scope_type]||e.scope_type||``,s=e.include_bulk_stock===!1?` · Không kèm BULK`:``;if(e.scope_type===`ALL`)return`${o||`Toàn hệ thống`}${s}`;if(e.scope_type===`CUSTOM`||jt(e.scope_filters)){let i=At(e.scope_filters),c=[It(`Kho/VT`,i.location_ids,e=>n?.get(e)?.name||n?.get(e)?.location_code||e),It(`ĐVSD`,i.using_department_ids,e=>t?.get(e)?.name||t?.get(e)?.dep_code||e),It(`ĐVQL`,i.managing_department_ids,e=>t?.get(e)?.name||t?.get(e)?.dep_code||e),It(`Trạng thái`,i.asset_statuses,e=>a?.[e]?.label||e),It(`Nhân sự`,i.employee_ids,e=>r?.get(e)?.full_name||r?.get(e)?.email||e)].filter(Boolean);return c.length===0?`${o||`Đa điều kiện`}${s}`:`${c.join(` · `)}${s}`}if(e.scope_type===`LOCATION`){let t=Mt(e);if(t.length===0)return o;let r=t.map(e=>n?.get(e)?.name||n?.get(e)?.location_code||e);return r.length<=2?`${o}: ${r.join(`, `)}${s}`:`${o} (${r.length} vị trí): ${r.slice(0,2).join(`, `)}...${s}`}if([`USING_DEPARTMENT`,`MANAGING_DEPARTMENT`,`DEPARTMENT`].includes(e.scope_type)){let n=e.department_id?t?.get(e.department_id):null;return n?`${o}: ${n.name}${s}`:`${o}${s}`}if(e.scope_type===`EMPLOYEE`){let t=e.employee_id?r?.get(e.employee_id):null;return t?`${o}: ${t.full_name||t.email}`:o}return`${o}${s}`},Rt=`CÔNG TY CỔ PHẦN CHẾ TẠO ĐIỆN CƠ HEM`,zt=`Công ty Cổ phần Chế tạo Điện cơ HEM`,Bt=`HEM EMM`,Vt=[{id:`ledger_fixed_asset`,group:`Sổ theo dõi & Thẻ`,label:`Sổ theo dõi Tài sản cố định`,shortLabel:`Sổ theo dõi TSCĐ`,orientation:`landscape`},{id:`ledger_tool`,group:`Sổ theo dõi & Thẻ`,label:`Sổ theo dõi Công cụ dụng cụ`,shortLabel:`Sổ theo dõi CCDC`,orientation:`landscape`},{id:`ledger_individual_by_unit`,group:`Sổ theo dõi & Thẻ`,label:`Sổ theo dõi tài sản định danh cá thể (theo Đơn vị sử dụng)`,shortLabel:`Sổ TS cá thể (ĐVSD)`,orientation:`landscape`},{id:`ledger_individual_by_location`,group:`Sổ theo dõi & Thẻ`,label:`Sổ theo dõi tài sản định danh cá thể (theo Kho / Vị trí)`,shortLabel:`Sổ TS cá thể (Vị trí)`,orientation:`landscape`},{id:`asset_card`,group:`Sổ theo dõi & Thẻ`,label:`Thẻ Tài sản cố định / Công cụ dụng cụ`,shortLabel:`Thẻ TS / CCDC`,orientation:`portrait`},{id:`allocation_request`,group:`Cấp phát & Kho`,label:`Giấy đề xuất cấp phát TSCĐ / CCDC`,shortLabel:`Đề xuất cấp phát`,orientation:`portrait`},{id:`warehouse_receipt`,group:`Cấp phát & Kho`,label:`Phiếu nhập kho vật tư, linh kiện, CCDC`,shortLabel:`Phiếu nhập kho`,orientation:`portrait`},{id:`warehouse_issue`,group:`Cấp phát & Kho`,label:`Phiếu xuất kho vật tư, linh kiện, CCDC`,shortLabel:`Phiếu xuất kho`,orientation:`portrait`},{id:`purchase_request`,group:`Mua sắm & Thanh toán`,label:`Phiếu đề xuất mua sắm / trang bị TSCĐ, CCDC`,shortLabel:`Đề xuất mua sắm`,orientation:`portrait`},{id:`advance_payment_request`,group:`Mua sắm & Thanh toán`,label:`Giấy đề nghị tạm ứng`,shortLabel:`Đề nghị tạm ứng`,orientation:`portrait`},{id:`payment_request`,group:`Mua sắm & Thanh toán`,label:`Giấy đề nghị thanh toán`,shortLabel:`Đề nghị thanh toán`,orientation:`portrait`},{id:`acceptance_commissioning`,group:`Mua sắm & Thanh toán`,label:`Biên bản nghiệm thu & đưa vào sử dụng`,shortLabel:`Nghiệm thu ĐVSD`,orientation:`portrait`},{id:`transfer_request`,group:`Điều chuyển, Thu hồi & Bàn giao`,label:`Giấy đề nghị điều chuyển TSCĐ / CCDC`,shortLabel:`Đề nghị điều chuyển`,orientation:`portrait`},{id:`decision`,group:`Điều chuyển, Thu hồi & Bàn giao`,label:`Quyết định điều động Tài sản cố định`,shortLabel:`QĐ điều động TSCĐ`,orientation:`portrait`},{id:`handover`,group:`Điều chuyển, Thu hồi & Bàn giao`,label:`Biên bản bàn giao Tài sản cố định / Công cụ dụng cụ`,shortLabel:`Biên bản bàn giao`,orientation:`portrait`},{id:`broken`,group:`Điều chỉnh / Sửa / Bảo trì`,label:`Biên bản báo hỏng & Kiểm tra kỹ thuật / Báo mất đột xuất`,shortLabel:`BB báo hỏng / mất`,orientation:`portrait`},{id:`service_request_bqt06`,group:`Điều chỉnh / Sửa / Bảo trì`,label:`Phiếu yêu cầu & Đánh giá dịch vụ sửa chữa`,shortLabel:`YC & Đánh giá DV`,orientation:`portrait`},{id:`input_service_check_bm04`,group:`Điều chỉnh / Sửa / Bảo trì`,label:`Biên bản kiểm tra dịch vụ đầu vào`,shortLabel:`Kiểm tra DV đầu vào`,orientation:`portrait`},{id:`vehicle_repair_acceptance_bm07`,group:`Điều chỉnh / Sửa / Bảo trì`,label:`Biên bản nghiệm thu sửa chữa xe ô tô`,shortLabel:`NT sửa chữa xe`,orientation:`portrait`},{id:`equipment_commissioning_bm08`,group:`Điều chỉnh / Sửa / Bảo trì`,label:`Biên bản nghiệm thu & bàn giao MMTB sau sửa chữa`,shortLabel:`NT & BG MMTB`,orientation:`portrait`},{id:`qt_tl_proposal_bm01`,group:`Thanh lý TSCĐ`,label:`Đề xuất thanh lý tài sản / vật tư`,shortLabel:`Đề xuất thanh lý`,orientation:`portrait`},{id:`disposal_council_decision`,group:`Thanh lý TSCĐ`,label:`Quyết định thành lập Hội đồng thanh lý TSCĐ`,shortLabel:`QĐ lập HĐTL`,orientation:`portrait`},{id:`qt_tl_council_minutes_bm02`,group:`Thanh lý TSCĐ`,label:`Biên bản họp Hội đồng thanh lý`,shortLabel:`BB họp HĐTL`,orientation:`portrait`},{id:`qt_tl_fixed_inventory_bm03a`,group:`Thanh lý TSCĐ`,label:`Bảng kiểm kê TSCĐ đề nghị thanh lý (A4 ngang)`,shortLabel:`Kiểm kê TSCĐ TL`,orientation:`landscape`},{id:`qt_tl_revaluation_bm04`,group:`Thanh lý TSCĐ`,label:`Biên bản đánh giá lại tài sản thanh lý`,shortLabel:`BB đánh giá lại`,orientation:`portrait`},{id:`disposal_decision`,group:`Thanh lý TSCĐ`,label:`Quyết định thanh lý Tài sản cố định`,shortLabel:`QĐ thanh lý TSCĐ`,orientation:`portrait`},{id:`disposal_minutes`,group:`Thanh lý TSCĐ`,label:`Biên bản thanh lý Tài sản cố định`,shortLabel:`BB thanh lý TSCĐ`,orientation:`portrait`},{id:`qt_tl_handover_bm06`,group:`Thanh lý TSCĐ`,label:`Biên bản bàn giao / giao nhận tài sản thanh lý`,shortLabel:`BB bàn giao TL`,orientation:`portrait`},{id:`qt_tl_destruction_bm07`,group:`Thanh lý TSCĐ`,label:`Biên bản hủy tài sản / vật tư (kèm ảnh trước & sau)`,shortLabel:`BB hủy tài sản`,orientation:`portrait`},{id:`tool_disposal_request`,group:`Thanh lý / Hủy CCDC`,label:`Giấy đề nghị thanh lý / hủy CCDC`,shortLabel:`ĐN hủy CCDC`,orientation:`portrait`},{id:`qt_tl_tool_inventory_bm03b`,group:`Thanh lý / Hủy CCDC`,label:`Bảng kiểm kê CCDC / HTK đề nghị thanh lý (A4 ngang)`,shortLabel:`Kiểm kê CCDC TL`,orientation:`landscape`},{id:`stocktake_decision`,group:`Kiểm kê Tài sản`,label:`Quyết định thành lập Ban kiểm kê tài sản`,shortLabel:`QĐ Ban kiểm kê`,orientation:`portrait`},{id:`stocktake_minutes`,group:`Kiểm kê Tài sản`,label:`Biên bản kiểm kê định kỳ TSCĐ / CCDC (A4 ngang)`,shortLabel:`BB kiểm kê`,orientation:`landscape`},{id:`stocktake_fixed_asset_bm08`,group:`Kiểm kê Tài sản`,label:`Biên bản kiểm kê Tài sản cố định (BM-MS08)`,shortLabel:`BB KK TSCĐ (MS08)`,orientation:`portrait`},{id:`stocktake_fixed_asset_bm08_2`,group:`Kiểm kê Tài sản`,label:`Biên bản kiểm kê Tài sản cố định (BM-MS08.2 - Tình trạng SD)`,shortLabel:`BB KK TSCĐ (MS08.2)`,orientation:`portrait`},{id:`stocktake_tool_bm09`,group:`Kiểm kê Tài sản`,label:`Biên bản kiểm kê Công cụ dụng cụ (BM-MS09)`,shortLabel:`BB KK CCDC (MS09)`,orientation:`portrait`},{id:`stocktake_tool_bm09_2`,group:`Kiểm kê Tài sản`,label:`Biên bản kiểm kê Công cụ dụng cụ (BM-MS09.2 - Tình trạng SD)`,shortLabel:`BB KK CCDC (MS09.2)`,orientation:`portrait`},{id:`stocktake_tool_personal_bm09cn`,group:`Kiểm kê Tài sản`,label:`Biểu kiểm kê Công cụ dụng cụ cá nhân (BM-MS09-CN)`,shortLabel:`BB KK CCDC CN (MS09-CN)`,orientation:`portrait`},{id:`stocktake_variance`,group:`Kiểm kê Tài sản`,label:`Biên bản xử lý chênh lệch kiểm kê`,shortLabel:`XL chênh lệch KK`,orientation:`portrait`},{id:`loss_resolution_decision`,group:`Xử lý mất tài sản`,label:`Quyết định xử lý mất tài sản, bồi thường & ghi giảm`,shortLabel:`QĐ xử lý mất TS`,orientation:`portrait`}],q=e=>e==null?``:String(e).replace(/&/g,`&amp;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`).replace(/"/g,`&quot;`).replace(/'/g,`&#39;`),J=(e,t=``)=>`<span class="val-user ${t}">${q(e)}</span>`,Y=(e,t=``)=>`<span class="val-db ${t}">${q(e)}</span>`,Ht=e=>{if(e==null||e===``)return`---`;let t=Number(e);return Number.isFinite(t)?`${new Intl.NumberFormat(`vi-VN`).format(Math.round(t))}`:`---`},Ut=(e,t=``)=>{if(e==null||e===``)return``;let n=Number(e);return!Number.isFinite(n)||Math.round(n)===0?``:`${Ht(n)}${t}`},X=e=>{if(!e)return`Không rõ`;let t=String(e).trim();if(!t)return`Không rõ`;let n=t.match(/^(\d{4})-(\d{2})-(\d{2})/);if(n)return`${n[3]}/${n[2]}/${n[1]}`;let r=new Date(t);return Number.isNaN(r.getTime())?`Không rõ`:`${String(r.getDate()).padStart(2,`0`)}/${String(r.getMonth()+1).padStart(2,`0`)}/${r.getFullYear()}`},Z=e=>{let t=e?new Date(e):new Date,n=Number.isNaN(t.getTime())?new Date:t;return{day:String(n.getDate()).padStart(2,`0`),month:String(n.getMonth()+1).padStart(2,`0`),year:String(n.getFullYear())}},Wt=e=>{if(!e)return``;let t=new Date(e);return Number.isNaN(t.getTime())?``:t.toLocaleString(`vi-VN`,{day:`2-digit`,month:`2-digit`,year:`numeric`,hour:`2-digit`,minute:`2-digit`})},Gt=e=>{if(!e)return``;let t=new Date(e);if(Number.isNaN(t.getTime()))return``;let n=Z(t);return`${n.day}/${n.month}/${n.year}`},Kt=(e,t,n)=>{let r=String(e||t||``).trim(),i=Gt(n);return r?i?`${r} ngày ${i}`:r:``},qt=(e,t={})=>{let n=[];if(!e)return n;let r=Array.isArray(t.workflowCases)?t.workflowCases:[],i=Array.isArray(t.maintenanceTickets)?t.maintenanceTickets:[],a=Array.isArray(t.departments)?t.departments:[],o=new Map(r.map(e=>[e.id,e])),s=new Map(i.map(e=>[e.id,e])),c=new Map(a.map(e=>[e.id,e])),l=e.workflow_case_id?o.get(e.workflow_case_id):null,u=Array.isArray(l?.asset_workflow_steps)?l.asset_workflow_steps:[],d=e.decision_number?`Quyết định điều động số ${e.decision_number}${Gt(e.decision_date)?` ngày ${Gt(e.decision_date)}`:``}`:``;if(l){let e=l.workflow_type||l.case_type||``,t=Kt(l.official_doc_number,l.case_code,l.created_at),r=l.requesting_department_id?c.get(l.requesting_department_id):null,i=r?.name?` của ${r.name}`:``,a=l.parent_case_id?o.get(l.parent_case_id):null,f=u.find(e=>[`PURCHASE_INVOICE_UPLOAD`,`PURCHASE_EXECUTION`].includes(e.step_code))?.payload||{},p=Array.isArray(l.invoice_docs)?l.invoice_docs:[],m=f.invoice_number||p[0]?.invoice_number||p[0]?.file_name||``,h=Gt(f.invoice_date||p[0]?.invoice_date),g=f.vendor_name||``;if(e===`ALLOCATION_REQUEST`)n.push(`Giấy đề xuất cấp phát số ${t}${i}`);else if(e===`PURCHASE`){let e=`Đề xuất mua sắm số ${t}${i}`;if(a){let t=a.workflow_type||a.case_type||``,n=Kt(a.official_doc_number,a.case_code,a.created_at);n&&(e+=` (phục vụ ${t===`ALLOCATION_REQUEST`?`Đề xuất cấp phát`:`Hồ sơ`} số ${n})`)}n.push(e),m&&n.push(`Hóa đơn / chứng từ mua hàng số ${m}${h?` ngày ${h}`:``}${g?` (${g})`:``}`)}else if(e===`INTERNAL_TRANSFER`)n.push(`Giấy đề nghị điều chuyển số ${t}${i}`),d&&n.push(d);else if(e===`RETURN_RECALL`){let e=`Yêu cầu thu hồi số ${t}${i}`;if(a&&(a.workflow_type||a.case_type)===`ALLOCATION_REQUEST`){let t=Kt(a.official_doc_number,a.case_code,a.created_at);t&&(e+=` (phục vụ Đề xuất cấp phát số ${t})`)}n.push(e)}else e===`INCIDENT_ADJUSTMENT`||e===`PERIODIC_MAINTENANCE`?n.push(`Hồ sơ sự cố / sửa chữa số ${t}`):t&&n.push(`Hồ sơ đề xuất số ${t}${i}`);if(l.linked_ticket_id){let e=s.get(l.linked_ticket_id);if(e){let t=Kt(e.official_doc_number,e.code,e.reported_at||e.created_at);t&&n.push(`Phiếu báo hỏng / kiểm tra kỹ thuật số ${t}`)}}}else d&&n.push(d);return n},Jt=(e,t={},n=null)=>{let r=Array.isArray(t.workflowCases)?t.workflowCases:[],i=e?.parent_case_id?r.find(t=>t.id===e.parent_case_id):null,a=i?.workflow_type||i?.case_type||``,o=Kt(e?.official_doc_number,e?.case_code,e?.created_at),s=i&&a===`ALLOCATION_REQUEST`?Kt(i.official_doc_number,i.case_code,i.created_at):``,c=xt(n,[`DIRECTOR`,`ACTOR`]);return{purchaseRequestRef:o,parentAllocationRef:s,directorApprovalRef:n&&(n.status===`APPROVED`||n.status===`COMPLETED`||c)?Kt(n?.payload?.decision_number||n?.payload?.doc_number||e?.official_doc_number,e?.case_code,n?.acted_at||c?.signed_at):``}},Yt=(e=new Date)=>{let t=e instanceof Date?e:new Date(e),n=Number.isNaN(t.getTime())?new Date:t;return`${String(n.getHours()).padStart(2,`0`)}:${String(n.getMinutes()).padStart(2,`0`)}`},Xt=(e=new Date)=>{let t=e instanceof Date?e:new Date(e),n=new Date(t.getFullYear(),t.getMonth(),t.getDate()),r=n.getFullYear(),i=[{milestone:new Date(r-1,11,31),fromDate:`${r-1}-07-01`,toDate:`${r-1}-12-31`},{milestone:new Date(r,5,30),fromDate:`${r}-01-01`,toDate:`${r}-06-30`},{milestone:new Date(r,11,31),fromDate:`${r}-07-01`,toDate:`${r}-12-31`}],a=i[0],o=Math.abs(n.getTime()-i[0].milestone.getTime());for(let e=1;e<i.length;e+=1){let t=Math.abs(n.getTime()-i[e].milestone.getTime());t<o&&(o=t,a=i[e])}return{fromDate:a.fromDate,toDate:a.toDate}},Zt=(e=1,t=new Date().getFullYear())=>e===1?{fromDate:`${t}-01-01`,toDate:`${t}-06-30`}:{fromDate:`${t}-07-01`,toDate:`${t}-12-31`},Qt=(e=new Date)=>{let t=(e instanceof Date?e:new Date(e)).getFullYear()-1;return{fromDate:`${t}-01-01`,toDate:`${t}-12-31`}},$t=(e,t=null,n=null)=>{let r=n||t;return String(e?.asset_code||``).trim()||String(e?.serial_number||``).trim()||String(r?.code||``).trim()||`---`},en=(e,t,n=null)=>{let r=[],i=B(e?.attributes_schema),a=new Map(i.map(e=>[String(e.key||e.name||``).trim(),String(e.label||e.key||e.name||``).trim()])),o={...e?.attributes&&typeof e.attributes==`object`?e.attributes:{},...e?.specifications&&typeof e.specifications==`object`?e.specifications:{},...t?.attributes&&typeof t.attributes==`object`?t.attributes:{}};if(Object.entries(o).forEach(([e,t])=>{if(t==null)return;let n=String(t).trim();if(!n)return;let i=a.get(e)||e;r.push(`${i}: ${n}`)}),n?.tracking_mode===`BULK`||Number(n?.quantity||0)>1&&!t?.asset_code){let t=Number(n?.quantity||1),i=n?.unit||e?.unit||`Cái`;r.push(`Số lượng: ${t} ${i}`)}else t?.serial_number&&t?.asset_code&&t.serial_number!==t.asset_code&&r.push(`S/N: ${t.serial_number}`);return e?.brand&&!r.some(e=>e.toLowerCase().includes(`hãng`))&&r.unshift(`Hãng: ${e.brand}`),n?.notes&&r.push(`Ghi chú: ${n.notes}`),r.length>0?r.join(`; `):e?.description||`Theo tiêu chuẩn kỹ thuật nhà sản xuất`},tn=(e,t)=>{let n=String(e?.app_permissions?.taisan||e?.asset_role||e?.emp_role||e?.role||``).toLowerCase(),r=String(t?.dep_code||t?.code||t?.short_name||``).toUpperCase(),i=String(t?.name||``).toLowerCase();return!!([`director`,`general_director`].includes(n)||[`BGĐ`,`BGD`,`BĐH`,`BDH`].includes(r)||i.includes(`ban giám đốc`)||i.includes(`ban điều hành`)||i.includes(`tổng giám đốc`))},nn=e=>String(e?.dep_code||e?.code||e?.short_name||``).trim().toUpperCase()||`EMM`,rn=(e,t=``)=>e?.job_position||e?.position||t,an=e=>E(e),on=(e,t=[],n=null)=>{if(!e)return null;if(e.manager_id){let r=n?n.get(e.manager_id):t.find(t=>t.id===e.manager_id);if(r)return r}return t.find(t=>t.department_id===e.id&&[`manager`,`admin`,`director`,`general_director`].includes(an(t))&&[`working`,`probation`].includes(t.status))||null},sn=(e=[])=>{let t=e.filter(e=>[`working`,`probation`].includes(String(e.status||``).toLowerCase()));return t.find(e=>E(e)===`general_director`)||t.find(e=>{let t=String(e.job_position||``).toLowerCase();return t.includes(`tổng giám đốc`)&&!t.includes(`phó`)})||null},cn=(e=[])=>e.find(e=>[`asset_manager`,`admin`].includes(an(e))&&[`working`,`probation`].includes(e.status))||null,ln=(e=[])=>{let t=(e||[]).filter(e=>[`working`,`probation`].includes(String(e.status||``).toLowerCase())&&String(e?.app_permissions?.taisan||e?.asset_role||``).toLowerCase()===`asset_manager`).map(e=>e.full_name).filter(Boolean);return t.length>0?Array.from(new Set(t)).join(`, `):cn(e)?.full_name||`Bộ phận Quản lý tài sản`},un=e=>{if(!e||typeof e!=`string`)return e;let t=e;return t=t.replace(/\{\{VERSION_PILL_HTML\}\}/g,``),t=t.replace(/<div[^>]*class=["'][^"']*version-pill[^"']*["'][^>]*>[\s\S]*?<\/div>/gi,``),t=t.replace(/Lịch sử ký:\s*Final\s*[—–-]?\s*Hoàn tất[^<\n]*/gi,``),t},dn=({fromDeptCode:e=``,toDeptCode:t=``,fromDeptName:n=``,toDeptName:r=``,fromHolderId:i=null,toHolderId:a=null,fromManagerId:o=null,toManagerId:s=null,fromHolderName:c=``,toHolderName:l=``,fromManagerName:u=``,toManagerName:d=``,isFromDirector:f=!1,isToDirector:p=!1,skipFromManager:m=!1,skipToManager:h=!1,txType:g=``,hasFromHolder:_=!0,hasToHolder:v=!0,isFastTrack:y=!1,isSamplePreview:b=!1,unilateralRecall:x=!1,signatures:S={}})=>{let C=String(e||n||``).trim().toUpperCase(),w=String(t||r||``).trim().toUpperCase(),T=!!(C&&w&&C===w),E=String(g||``).trim().toUpperCase(),D=!!S.DELIVERER,O=!!S.RECEIVER,k=!!(S.DELIVERER_MANAGER||S.FROM_MANAGER||S.UNIT_MANAGER),A=!!(S.RECEIVER_MANAGER||S.TO_MANAGER||S.UNIT_MANAGER),j=k||A,M=!b&&E===`IMPORT`&&_===!1&&!D,N=!b&&E===`LIQUIDATION`&&v===!1&&!O&&!A,P=!b&&(y||E===`IMPORT`)&&!j,F=P||!b&&(f||m)&&!k,I=P||!b&&(p||h||E===`LIQUIDATION`&&v===!1)&&!A,L=[];return M||L.push({roleKey:`DELIVERER`,title:`BÊN GIAO`,subtitle:x&&!S.DELIVERER?`(Vắng mặt — Thu hồi đơn phương)`:`(Người trực tiếp giao)`,expectedUserId:i||null,expectedName:x&&!S.DELIVERER?c||`(Bỏ trống — Thu hồi vắng mặt)`:c||`---`,deptLabel:n||e||``,sigData:S.DELIVERER||null,isUnilateralVacant:!!(x&&!S.DELIVERER)}),T&&!F&&!I?L.push({roleKey:`DELIVERER_MANAGER`,title:`QUẢN LÝ ĐƠN VỊ`,subtitle:`(Xác nhận bàn giao nội bộ)`,expectedUserId:o||s||null,expectedName:u||d||`---`,deptLabel:n||r||``,sigData:S.DELIVERER_MANAGER||S.RECEIVER_MANAGER||S.UNIT_MANAGER||S.FROM_MANAGER||S.TO_MANAGER||null}):(F||L.push({roleKey:`DELIVERER_MANAGER`,title:`ĐẠI DIỆN ĐƠN VỊ GIAO`,subtitle:`(Quản lý đơn vị giao)`,expectedUserId:o||null,expectedName:u||`---`,deptLabel:n||e||``,sigData:S.DELIVERER_MANAGER||S.FROM_MANAGER||null}),I||L.push({roleKey:`RECEIVER_MANAGER`,title:`ĐẠI DIỆN ĐƠN VỊ NHẬN`,subtitle:`(Quản lý đơn vị nhận)`,expectedUserId:s||null,expectedName:d||`---`,deptLabel:r||t||``,sigData:S.RECEIVER_MANAGER||S.TO_MANAGER||null})),N||L.push({roleKey:`RECEIVER`,title:`BÊN NHẬN`,subtitle:`(Người trực tiếp nhận)`,expectedUserId:a||null,expectedName:l||`---`,deptLabel:r||t||``,sigData:S.RECEIVER||null}),yt(L)},fn=(e,t=`#0f172a`)=>{let n=`<svg xmlns="http://www.w3.org/2000/svg" width="220" height="72" viewBox="0 0 220 72">
    <path d="M18,46 C34,16 52,16 54,42 C56,54 76,20 92,36 C108,50 126,22 146,33 C166,42 185,26 202,36" fill="none" stroke="${t}" stroke-width="2.6" stroke-linecap="round"/>
    <path d="M24,54 Q110,47 194,52" fill="none" stroke="${t}" stroke-width="1.3" stroke-linecap="round" opacity="0.7"/>
    <text x="110" y="67" text-anchor="middle" font-family="Noto Serif, Times New Roman, serif" font-style="italic" font-size="10.5" fill="${t}">${q(String(e||`Đã ký xác nhận`).slice(0,32))}</text>
  </svg>`;return`data:image/svg+xml;utf8,${encodeURIComponent(n)}`},Q=(e,t=`digital`,n=`Chữ ký`,r={})=>{let{isSamplePreview:i=!1,sampleTitle:a=``,color:o=`#0f172a`,compact:s=!1}=r||{},c=s?58:72,l=e?.is_proxy?`<div class="sig-proxy-badge">KÝ THAY</div>`:``;if(t===`paper`)return`<div class="sig-box" style="height:${c}px;"></div>`;if(ft(e)){let t=Wt(e.confirmed_at||e.signed_at);return`
      ${l}
      <div class="sig-box" style="height:${c}px;">
        <div class="sig-scan-badge">
          Đã ký tay — Xác nhận bản scan${t?`<br/><span>${q(t)}</span>`:``}
        </div>
      </div>`}if(e?.signature_base64&&String(e.signature_base64).trim())return`${l}<div class="sig-box" style="height:${c}px;"><img src="${q(e.signature_base64)}" alt="${q(n)}" /></div>`;if(pt(e)){let t=Wt(e.signed_at||e.confirmed_at);return`
      ${l}
      <div class="sig-box" style="height:${c}px;">
        <div class="sig-electronic-badge">
          ${q(ht(e))}${t?`<br/><span>${q(t)}</span>`:``}
        </div>
      </div>`}return i?`<div class="sig-box" style="height:${c}px;"><img src="${q(fn(a||n||`Đã ký`,o))}" alt="${q(n)}" /></div>`:`<div class="sig-box" style="height:${c}px;"><div class="sig-pending-box">Chờ ký xác nhận</div></div>`},pn=(e,t=``)=>e?.full_name||e?.signer_name||t,mn=(e,t=``,n=`digital`,r={})=>{if(n===`paper`)return t?`<div class="sig-meta">${Y(t)}</div>`:``;let i=`${e?.is_proxy?`<div class="sig-meta sig-proxy-note">Ký thay${e.proxy_for_name?` cho ${Y(e.proxy_for_name)}`:``}${e.proxy_reason?` — Lý do: ${J(e.proxy_reason)}`:``}</div>`:``}${e?.is_delegated?`<div class="sig-meta" style="color:#9a3412;font-weight:700;">(Thừa ủy quyền Tổng Giám đốc)</div>`:``}${e?.auto_filled_same_user?`<div class="sig-meta" style="color:#1d4ed8;">(${q(e.auto_filled_reason||`Ký gộp — kiêm nhiệm`)})</div>`:``}`,a=e?.signed_at||e?.confirmed_at;return ft(e)?`${i}<div class="sig-meta">Xác nhận scan${Y(e?.confirmed_by_name?` bởi ${e.confirmed_by_name}`:``)}</div>`:a&&(pt(e)||ft(e))?`${i}<div class="sig-meta">Đã ký điện tử: ${Y(Wt(a))}</div>`:r?.isSamplePreview&&r?.sampleTime?`${i}<div class="sig-meta">Đã ký điện tử: ${Y(r.sampleTime)}</div>`:t?`${i}<div class="sig-meta">${Y(t)}</div>`:i},hn=(e=`portrait`)=>{let t=e===`landscape`,n=t?`A4 landscape`:`A4 portrait`,r=t?`297mm`:`210mm`,i=t?`210mm`:`297mm`,a=t?`11mm 12mm 12mm 14mm`:`14mm 14mm 15mm 18mm`;return`
  @page {
    size: ${n};
    margin: ${a};
  }
  * {
    box-sizing: border-box;
    font-family: "Noto Serif", "Times New Roman", Times, serif;
  }
  html, body {
    margin: 0;
    padding: 0;
    background: #ffffff;
    color: #0f172a;
    font-family: "Noto Serif", "Times New Roman", Times, serif;
    font-size: ${t?`12px`:`13px`};
    line-height: 1.42;
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
  }
  .val-user { color: #0b3b8c; }
  .val-db { color: #4c1d6e; }
  .a4-page {
    width: ${r};
    min-height: ${i};
    margin: 0 auto;
    padding: ${a};
    background: #ffffff;
    position: relative;
  }
  @media print {
    html, body { width: ${r}; }
    .a4-page {
      width: auto;
      min-height: auto;
      margin: 0;
      padding: 0;
    }
    .no-print { display: none !important; }
    *, .val-user, .val-db, .sig-role-sub, .sig-meta, .doc-footer-note {
      color: #000000 !important;
    }
    .sig-scan-badge,
    .sig-electronic-badge {
      border-color: #0f172a !important;
      background: #ffffff !important;
      color: #000000 !important;
    }
    .sig-proxy-badge {
      border-color: #000000 !important;
      background: #ffffff !important;
      color: #000000 !important;
    }
    .sig-proxy-note {
      color: #000000 !important;
    }
  }
  .header-table {
    width: 100%;
    border-collapse: collapse;
    margin-bottom: 10px;
  }
  .header-table td { vertical-align: top; padding: 0; }
  .header-left { width: 46%; text-align: center; padding-right: 8px; }
  .header-right { width: 54%; text-align: center; padding-left: 8px; }
  .company-name {
    font-size: 12px;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.1px;
    line-height: 1.3;
  }
  .company-short {
    font-size: 13px;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.4px;
    margin: 3px 0 2px;
  }
  .doc-number-line { font-size: 12.5px; margin-top: 2px; }
  .nation-title { font-size: 12px; font-weight: 700; text-transform: uppercase; line-height: 1.3; }
  .nation-motto { font-size: 12.5px; font-weight: 700; margin-top: 2px; }
  .motto-rule { width: 138px; height: 1px; background: #0f172a; margin: 3px auto 0; }
  .header-date-italic { font-style: italic; font-size: 12.5px; margin-top: 8px; text-align: right; }
  .doc-title-block { text-align: center; margin: 10px 0 12px; }
  .doc-title-main {
    font-size: 16.5px;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.4px;
    margin: 0;
  }
  .doc-title-sub { font-size: 13.5px; font-weight: 700; margin: 3px 0 0; }
  .doc-title-rule { width: 160px; height: 1px; background: #0f172a; margin: 5px auto 0; }
  .para { margin: 5px 0; text-align: justify; }
  .para-indent { text-indent: 24px; }
  .section-heading { font-weight: 700; font-size: 13px; margin: 10px 0 5px; }
  table.data-table {
    width: 100%;
    border-collapse: collapse;
    margin: 8px 0 10px;
    font-size: ${t?`11.5px`:`12px`};
  }
  table.data-table th,
  table.data-table td {
    border: 1px solid #0f172a;
    padding: 4px 6px;
    vertical-align: top;
  }
  table.data-table td {
    word-break: break-word;
  }
  table.data-table th {
    background: #f8fafc;
    font-weight: 700;
    text-align: center;
    vertical-align: middle;
    word-break: normal;
  }
  .group-row td {
    background: #f1f5f9;
    font-weight: 700;
    text-transform: uppercase;
    font-size: 11.5px;
  }
  .subgroup-row td {
    background: #f8fafc;
    font-weight: 700;
    font-size: 11px;
    color: #1e293b;
    padding-left: 14px;
  }
  .total-row td {
    background: #f8fafc;
    font-weight: 700;
  }
  .text-center { text-align: center; }
  .text-right { text-align: right; }
  .font-bold { font-weight: 700; }
  .italic { font-style: italic; }
  .mono { font-weight: 700; font-size: ${t?`11px`:`12px`}; font-variant-numeric: tabular-nums; }
  .party-box {
    margin: 6px 0 8px;
    border: 1px solid #cbd5e1;
    border-radius: 3px;
    padding: 7px 10px;
    background: #fcfcfd;
  }
  .party-grid { width: 100%; border-collapse: collapse; font-size: 12.5px; }
  .party-grid td { padding: 2px 4px; vertical-align: top; }
  .warn-banner {
    margin: 6px 0 8px;
    border: 1px solid #f59e0b;
    background: #fffbeb;
    color: #92400e;
    padding: 5px 9px;
    font-size: 11.5px;
    border-radius: 3px;
  }
  .sig-table {
    width: 100%;
    border-collapse: collapse;
    margin-top: 14px;
    table-layout: fixed;
    page-break-inside: avoid;
  }
  .sig-table td { text-align: center; vertical-align: top; padding: 4px 5px; }
  .sig-role-title { font-weight: 700; font-size: 12px; text-transform: uppercase; }
  .sig-role-sub { font-style: italic; font-size: 11px; color: #334155; margin-top: 1px; }
  .sig-box {
    height: 74px;
    display: flex;
    align-items: center;
    justify-content: center;
    margin: 4px auto;
    padding: 3px;
  }
  .sig-box img { max-width: 100%; max-height: 66px; object-fit: contain; }
  .sig-pending-box {
    width: 92%;
    height: 60px;
    border: 1px dashed #94a3b8;
    border-radius: 4px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-style: italic;
    font-size: 10.5px;
    color: #64748b;
    padding: 4px;
  }
  .sig-scan-badge {
    width: 94%;
    min-height: 54px;
    border: 1.4px solid #047857;
    background: #ecfdf5;
    color: #065f46;
    border-radius: 4px;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    font-size: 10.5px;
    font-weight: 700;
    line-height: 1.3;
    padding: 4px;
  }
  .sig-scan-badge span {
    font-weight: 400;
    font-size: 10px;
  }
  .sig-electronic-badge {
    width: 94%;
    min-height: 54px;
    border: 1.4px solid #1d4ed8;
    background: #eff6ff;
    color: #1e3a8a;
    border-radius: 4px;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    font-size: 10.5px;
    font-weight: 700;
    line-height: 1.3;
    padding: 4px;
  }
  .sig-electronic-badge span {
    font-weight: 400;
    font-size: 10px;
  }
  .sig-name { font-weight: 700; font-size: 12.5px; margin-top: 2px; }
  .sig-meta { font-size: 10.5px; color: #475569; margin-top: 2px; }
  .sig-proxy-badge {
    display: inline-block;
    margin: 3px auto 0;
    padding: 1px 7px;
    border: 1.5px solid #dc2626;
    border-radius: 3px;
    background: #fef2f2;
    color: #b91c1c;
    font-size: 10px;
    font-weight: 700;
    letter-spacing: 0.4px;
    text-transform: uppercase;
  }
  .sig-proxy-note {
    color: #b91c1c;
    font-weight: 700;
  }
  .checkbox-line { margin: 4px 0; display: flex; align-items: flex-start; gap: 7px; }
  .checkbox-square {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 14px;
    height: 14px;
    min-width: 14px;
    border: 1.2px solid #0f172a;
    font-size: 11px;
    font-weight: 700;
    line-height: 1;
    margin-top: 2px;
  }
  .doc-footer-note {
    margin-top: 12px;
    padding-top: 6px;
    border-top: 1px dotted #94a3b8;
    font-size: 10.5px;
    color: #475569;
    display: flex;
    justify-content: space-between;
    gap: 10px;
  }
  .method-row { text-align: center; font-size: 13px; margin-bottom: 4px; }
  .method-item { display: inline-block; margin: 0 22px; }
  .acct-box { text-align: right; font-size: 12.5px; line-height: 1.4; margin-bottom: 8px; padding-right: 12px; }
  .meta-line { margin: 4px 0; font-size: 13px; }
  .meta-split { display: flex; flex-wrap: wrap; gap: 8px 22px; align-items: baseline; }
  .budget-row { margin: 7px 0 12px; display: flex; justify-content: space-between; gap: 16px; font-size: 13px; }
  table.pay-table { width: 100%; border-collapse: collapse; margin: 8px 0 10px; font-size: 12.5px; }
  table.pay-table th, table.pay-table td { border: 1px solid #0f172a; padding: 4px 7px; vertical-align: middle; }
  table.pay-table th { font-weight: 700; text-align: center; background: #ffffff; }
  .date-line { text-align: right; margin: 10px 14px 12px 0; font-size: 13px; }
  table.sig-grid { width: 100%; border-collapse: collapse; margin-top: 6px; }
  table.sig-grid td { width: 25%; text-align: center; vertical-align: top; padding: 4px; border: none; }
  .sig-role { font-weight: 700; font-size: 13px; }
  .sig-sub { font-style: italic; font-size: 12px; margin-top: 2px; }
  .photo-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; margin-top: 6px; }
  .photo-card { border: 1px solid #cbd5e1; border-radius: 3px; padding: 4px; text-align: center; font-size: 10.5px; }
  .photo-card img { width: 100%; height: 96px; object-fit: cover; display: block; margin-bottom: 3px; }
`},gn=hn(`portrait`),_n=hn(`landscape`),vn=`
  <table class="header-table">
    <tr>
      <td class="header-left">
        <div class="company-name">${Rt}</div>
        <div class="company-short">${Bt}</div>
        <div class="doc-number-line">{{DOC_NUMBER_LINE_HTML}}</div>
      </td>
      <td class="header-right">
        <div class="nation-title">CỘNG HÒA XÃ HỘI CHỦ NGHĨA VIỆT NAM</div>
        <div class="nation-motto">Độc lập - Tự do - Hạnh phúc</div>
        <div class="motto-rule"></div>
        <div class="header-date-italic">{{HEADER_DATE_HTML}}</div>
      </td>
    </tr>
  </table>
`,yn=(e=``)=>{let t=String(e||``);if(!t||!t.includes(`HEM EMM`))return t;let n=t.split(/(<[^>]+>)/g),r=``,i=0;return n.map(e=>{if(!e)return``;if(e.startsWith(`<`)&&e.endsWith(`>`)){let t=e.toLowerCase(),n=/\/>$/.test(e)||/^<\s*(br|hr|img|input|meta|link)\b/i.test(e),a=t.match(/^<\s*\/\s*([a-z0-9]+)/);if(a){let e=a[1];r===e&&(r=``),(e===`strong`||e===`b`)&&(i=Math.max(0,i-1))}else if(!n){let e=t.match(/^<\s*([a-z0-9]+)/);if(e){let t=e[1];!r&&(t===`style`||t===`script`||t===`title`)&&(r=t),(t===`strong`||t===`b`)&&(i+=1)}}return e}return r||i>0||!e.includes(`HEM EMM`)?e:e.replace(/HEM EMM/g,`<strong>HEM EMM</strong>`)}).join(``)},$=({title:e,orientation:t=`portrait`,docNumberLineHtml:n=``,headerDateHtml:r=``,bodyHtml:i=``,footerLeftHtml:a=``,footerRightHtml:o=Rt,customHeaderRightHtml:s=null})=>{let c=t===`landscape`?_n:gn,l=n?`<div class="doc-number-line" style="margin-top:3px;">${n}</div>`:``,u=s?`
      <table class="header-table">
        <tr>
          <td class="header-left" style="text-align:left;">
            <div class="company-name">${Rt}</div>
            ${l}
          </td>
          <td class="header-right" style="text-align:right;">
            ${s}
          </td>
        </tr>
      </table>`:`
      <table class="header-table">
        <tr>
          <td class="header-left">
            <div class="company-name">${Rt}</div>
            <div class="company-short">${Bt}</div>
            ${n?`<div class="doc-number-line">${n}</div>`:``}
          </td>
          <td class="header-right">
            <div class="nation-title">CỘNG HÒA XÃ HỘI CHỦ NGHĨA VIỆT NAM</div>
            <div class="nation-motto">Độc lập - Tự do - Hạnh phúc</div>
            <div class="motto-rule"></div>
            <div class="header-date-italic">${r}</div>
          </td>
        </tr>
      </table>`;return yn(`<!DOCTYPE html>
<html lang="vi">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${q(e)}</title>
  <style>${c}</style>
</head>
<body>
  <div class="a4-page">
    ${u}
    ${i}
    <div class="doc-footer-note">
      <span>${a}</span>
      <span>${q(o)}</span>
    </div>
  </div>
</body>
</html>`)},bn={handover:`<!DOCTYPE html>
<html lang="vi">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>{{PAGE_TITLE}}</title>
  <style>${gn}</style>
</head>
<body>
  <div class="a4-page">
    ${vn}

    <div class="doc-title-block">
      <div class="doc-title-main">{{HANDOVER_TITLE_MAIN}}</div>
      <div class="doc-title-sub" style="text-transform:uppercase;">{{ASSET_SCOPE_TITLE}}</div>
      <div class="doc-title-rule"></div>
    </div>

    <div class="para para-indent">{{DECISION_CLAUSE_HTML}}</div>
    <div class="para para-indent">{{HANDOVER_TIME_LOC_HTML}}</div>

    <div class="party-box">
      <table class="party-grid">
        {{PARTIES_ROWS_HTML}}
      </table>
    </div>

    <div class="para">
      Hai bên thống nhất tiến hành kiểm tra thực tế và bàn giao tài sản cố định / công cụ dụng cụ theo danh mục dưới đây:
    </div>

    <table class="data-table">
      <thead>
        <tr>
          <th style="width:34px;">STT</th>
          <th style="width:20%;">Tên tài sản cố định / CCDC</th>
          <th style="width:12%;">Thời gian đưa vào sử dụng</th>
          <th style="width:14%;">Số kiểm kê</th>
          <th>Mô tả / Thông số kỹ thuật</th>
          <th style="width:18%;">Tài liệu kỹ thuật &amp; Tiếp nhận</th>
        </tr>
      </thead>
      <tbody>
        {{ITEMS_ROWS_HTML}}
      </tbody>
    </table>

    {{NOTES_HTML}}
    {{SCANNED_DOCS_HTML}}

    <div class="para para-indent">
      Hai bên xác nhận đã giao nhận đúng số lượng, chủng loại, tình trạng thực tế và tài liệu kỹ thuật, vật tư kèm theo (nếu có).
      Biên bản chỉ có giá trị hoàn tất chuyển giao quyền quản lý và sử dụng trên hệ thống khi có đủ chữ ký xác nhận của các bên liên quan./.
    </div>

    <table class="sig-table">
      <tr>
        {{SIGNATURE_CELLS_HTML}}
      </tr>
    </table>

    <div class="doc-footer-note">
      <span>Mã biên bản: {{DOC_CODE_HTML}} · Hình thức: {{SIGNING_FORM_LABEL}}</span>
      <span>${Rt}</span>
    </div>
  </div>
</body>
</html>`,decision:`<!DOCTYPE html>
<html lang="vi">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>{{PAGE_TITLE}}</title>
  <style>${gn}</style>
</head>
<body>
  <div class="a4-page">
    ${vn}

    <div class="doc-title-block" style="margin-top:12px;">
      <div class="doc-title-main">QUYẾT ĐỊNH</div>
      <div class="doc-title-sub">Về việc điều động {{ASSET_SCOPE_LABEL}}</div>
      <div class="doc-title-rule"></div>
    </div>

    <div class="text-center font-bold" style="font-size:13px;text-transform:uppercase;margin:8px 0 10px;line-height:1.4;">
      TỔNG GIÁM ĐỐC<br/>${Rt}
    </div>

    <div class="para para-indent italic">
      Căn cứ Luật Doanh nghiệp số 59/2020/QH14 đã được Quốc hội nước Cộng hòa xã hội chủ nghĩa Việt Nam thông qua ngày 17 tháng 6 năm 2020;
    </div>
    <div class="para para-indent italic">
      Căn cứ Điều lệ ${zt} và Quy định quản lý, sử dụng tài sản cố định và công cụ dụng cụ hiện hành của Công ty;
    </div>
    <div class="para para-indent italic">
      Căn cứ vào nhu cầu sử dụng tài sản, thiết bị phục vụ sản xuất kinh doanh của các đơn vị trong Công ty;
    </div>
    <div class="para para-indent italic">
      Xét đề nghị của {{PROPOSER_HTML}}{{REF_DOC_HTML}},
    </div>

    <div class="text-center font-bold" style="font-size:14px;text-transform:uppercase;margin:10px 0 8px;">
      QUYẾT ĐỊNH:
    </div>

    <div class="para para-indent">
      <span class="font-bold">Điều 1.</span> Điều động {{ASSET_SCOPE_LABEL_LOWER}} từ
      {{FROM_UNIT_HTML}} sang {{TO_UNIT_HTML}} để quản lý và sử dụng phục vụ công việc, chi tiết như sau:
    </div>

    {{ITEMS_DETAIL_HTML}}

    <div class="para para-indent">
      <span class="font-bold">Điều 2.</span> Quyết định này có hiệu lực kể từ ngày ký.
      {{FROM_UNIT_PLAIN}} và {{TO_UNIT_PLAIN}} có trách nhiệm lập Biên bản bàn giao theo đúng quy trình; đơn vị tiếp nhận chịu trách nhiệm quản lý, bảo quản, theo dõi và sử dụng tài sản đúng mục đích, hiệu quả theo quy định của Công ty.
    </div>

    <div class="para para-indent">
      <span class="font-bold">Điều 3.</span> Các Ông/Bà Trưởng phòng Tài chính Kế toán, Phụ trách Quản lý tài sản, Trưởng các đơn vị liên quan và
      {{FROM_REP_HTML}}, {{TO_REP_HTML}} chịu trách nhiệm thi hành Quyết định này./.
    </div>

    <table style="width:100%;border-collapse:collapse;margin-top:18px;page-break-inside:avoid;">
      <tr>
        <td style="width:48%;vertical-align:top;font-size:11.5px;padding-right:10px;">
          <div class="font-bold italic" style="text-decoration:underline;">Nơi nhận:</div>
          <div style="margin-top:3px;">- Như Điều 3;</div>
          <div>- Phòng TCKT, Quản lý tài sản;</div>
          <div>- {{ARCHIVE_RECIPIENT_LINE}}</div>
        </td>
        <td style="width:52%;vertical-align:top;text-align:center;">
          {{DIRECTOR_SIGN_BLOCK_HTML}}
        </td>
      </tr>
    </table>

    <div class="doc-footer-note">
      <span>{{DECISION_FOOTER_LEFT}}</span>
      <span>${Rt}</span>
    </div>
  </div>
</body>
</html>`,broken:`<!DOCTYPE html>
<html lang="vi">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>{{PAGE_TITLE}}</title>
  <style>${gn}</style>
</head>
<body>
  <div class="a4-page">
    ${vn}

    <div class="doc-title-block">
      <div class="doc-title-main">{{INCIDENT_TITLE_MAIN}}</div>
      <div class="doc-title-sub">{{INCIDENT_TITLE_SUB}}</div>
      <div class="doc-title-rule"></div>
    </div>

    <div class="para para-indent">
      Căn cứ Quy định quản lý, sử dụng tài sản cố định và công cụ dụng cụ của ${zt};
    </div>
    <div class="para para-indent">{{INTRO_TIME_LOC_HTML}}</div>

    <div class="section-heading">I. THÔNG TIN ĐƠN VỊ &amp; NGƯỜI BÁO CÁO</div>
    <div class="party-box">
      <table class="party-grid">
        <tr>
          <td style="width:145px;font-weight:700;">{{REPORTER_FIELD_LABEL}}:</td>
          <td>{{REPORTER_HTML}} — {{REPORTER_TITLE_HTML}}</td>
        </tr>
        <tr>
          <td style="font-weight:700;">Đơn vị sử dụng:</td>
          <td>{{USING_UNIT_HTML}}</td>
        </tr>
        <tr>
          <td style="font-weight:700;">Thời điểm ghi nhận:</td>
          <td>{{REPORTED_AT_HTML}}</td>
        </tr>
      </table>
    </div>

    <div class="section-heading">II. DANH MỤC TÀI SẢN / CCDC {{SECTION2_SUFFIX}}</div>
    <table class="data-table">
      <thead>
        <tr>
          <th style="width:34px;">STT</th>
          <th style="width:15%;">Số kiểm kê</th>
          <th style="width:20%;">Tên TSCĐ / CCDC</th>
          <th style="width:13%;">Thời gian ĐVSD</th>
          <th style="width:15%;">Đơn vị sử dụng</th>
          <th>Mô tả / Thông số kỹ thuật</th>
        </tr>
      </thead>
      <tbody>
        {{ITEMS_ROWS_HTML}}
      </tbody>
    </table>

    <div class="section-heading">III. {{SECTION3_TITLE}}</div>
    <table class="data-table">
      <tr>
        <td style="width:30%;font-weight:700;background:#f8fafc;">{{SYMPTOM_ROW_LABEL}}</td>
        <td>{{SYMPTOM_HTML}}</td>
      </tr>
      <tr>
        <td style="font-weight:700;background:#f8fafc;">2. Nguyên nhân ghi nhận</td>
        <td>{{ROOT_CAUSE_HTML}}</td>
      </tr>
      <tr>
        <td style="font-weight:700;background:#f8fafc;">3. Xem xét trách nhiệm</td>
        <td>{{RESPONSIBILITY_BLOCK_HTML}}</td>
      </tr>
      <tr>
        <td style="font-weight:700;background:#f8fafc;">4. Bảo hiểm &amp; Luồng xử lý</td>
        <td>{{INSURANCE_INFO_HTML}}</td>
      </tr>
    </table>

    {{TECH_INSPECTION_BLOCK_HTML}}

    <div class="section-heading">V. PHƯƠNG ÁN XỬ LÝ / THU HỒI ĐỀ XUẤT</div>
    <div class="party-box" style="padding:8px 12px;">
      {{DISPOSITION_OPTIONS_HTML}}
    </div>

    {{SCANNED_DOCS_HTML}}

    <div class="para para-indent" style="margin-top:8px;">
      Kính trình Ban lãnh đạo xem xét, phê duyệt phương án xử lý theo đúng quy định hiện hành của Công ty./.
    </div>

    <table class="sig-table">
      <tr>
        {{SIGNATURE_CELLS_HTML}}
      </tr>
    </table>

    <div class="doc-footer-note">
      <span>Mã biên bản: {{DOC_CODE_HTML}}</span>
      <span>${Rt}</span>
    </div>
  </div>
</body>
</html>`},xn=e=>bn[e]?bn[e]:_i(e,{},null),Sn=(e,t={})=>{let n=String(e||``);return Object.entries(t).forEach(([e,t])=>{let r=RegExp(`\\{\\{${e}\\}\\}`,`g`);n=n.replace(r,()=>String(t??``))}),yn(n)},Cn=(e={},t=null)=>{let n=e.mode===`paper`?`paper`:`digital`,r=Z(e.directorSignedAt||e.decisionDate),i=e.decisionNumber||`..../${r.year}/QĐ-TGĐ/HEM EMM`,a=e.assetScopeLabel||`Tài sản cố định / Công cụ dụng cụ`,o=e.fromUnitName||`Phòng / Kho xuất`,s=e.toUnitName||`Phòng / Đơn vị tiếp nhận`,c=e.fromRepresentative||`Đại diện ${o}`,l=e.toRepresentative||`Đại diện ${s}`,u=e.proposerLabel||`Bộ phận Quản lý tài sản & Đơn vị đề xuất`,d=e.refDocCode||``,f=e.directorName||``,p=e.directorSig||(e.directorSignatureBase64?{method:`DIGITAL_DRAW`,signature_base64:e.directorSignatureBase64,full_name:f,signed_at:e.directorSignedAt}:null),m=Array.isArray(e.items)&&e.items.length>0?e.items:[],h=n===`paper`?`Hà Nội, ngày &nbsp;&nbsp;&nbsp;&nbsp;&nbsp; tháng &nbsp;&nbsp;&nbsp;&nbsp;&nbsp; năm &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;`:`Hà Nội, ngày ${q(r.day)} tháng ${q(r.month)} năm ${q(r.year)}`,g=``;if(m.length===1){let e=m[0];g=`
      <table class="data-table" style="margin-top:6px;">
        <tr>
          <td style="width:34%;font-weight:700;background:#f8fafc;">Tên tài sản cố định / CCDC</td>
          <td class="font-bold">${Y(e.name||`---`)}</td>
        </tr>
        <tr>
          <td style="font-weight:700;background:#f8fafc;">Số kiểm kê</td>
          <td class="mono">${Y(e.inventoryCode||`---`)}</td>
        </tr>
        <tr>
          <td style="font-weight:700;background:#f8fafc;">Thời gian đưa vào sử dụng</td>
          <td>${Y(e.commissionedDateText||`Không rõ`)}</td>
        </tr>
        <tr>
          <td style="font-weight:700;background:#f8fafc;">Mô tả / Thông số kỹ thuật</td>
          <td>${Y(e.specs||`---`)}</td>
        </tr>
        <tr>
          <td style="font-weight:700;background:#f8fafc;">Trang bị cho</td>
          <td>${Y(e.equippedFor||s)}</td>
        </tr>
        ${e.attachments?`<tr><td style="font-weight:700;background:#f8fafc;">Tài liệu kỹ thuật &amp; Vật tư kèm theo</td><td>${J(e.attachments)}</td></tr>`:``}
      </table>
    `}else g=`
      <table class="data-table">
        <thead>
          <tr>
            <th style="width:34px;">STT</th>
            <th style="width:19%;">Tên tài sản cố định / CCDC</th>
            <th style="width:15%;">Số kiểm kê</th>
            <th style="width:13%;">Thời gian ĐVSD</th>
            <th>Mô tả / Thông số kỹ thuật</th>
            <th style="width:17%;">Trang bị cho</th>
          </tr>
        </thead>
        <tbody>
          ${m.length>0?m.map((e,t)=>`
                  <tr>
                    <td class="text-center">${t+1}</td>
                    <td class="font-bold">${Y(e.name||`---`)}</td>
                    <td class="mono text-center">${Y(e.inventoryCode||`---`)}</td>
                    <td class="text-center">${Y(e.commissionedDateText||`Không rõ`)}</td>
                    <td>${Y(e.specs||`---`)}</td>
                    <td>${Y(e.equippedFor||s)}</td>
                  </tr>`).join(``):`<tr><td colspan="6" class="text-center italic">Chưa có danh mục tài sản điều động</td></tr>`}
        </tbody>
      </table>
    `;let _=``;if(n===`paper`)_=`
      <div class="font-bold" style="font-size:13px;text-transform:uppercase;">TỔNG GIÁM ĐỐC</div>
      <div class="italic" style="font-size:11.5px;color:#334155;">(Ký, ghi rõ họ tên và đóng dấu)</div>
      <div style="height:80px;"></div>
      <div class="font-bold" style="font-size:13px;">
        ${f?Y(f):`................................................`}
      </div>
    `;else{let t=ft(p),r=!!p?.is_delegated,i=!!e.isSamplePreview,a=pn(p,f)||(i?`Tổng Giám đốc`:``);_=`
      <div class="font-bold" style="font-size:13px;text-transform:uppercase;">
        ${r?`TUQ. TỔNG GIÁM ĐỐC`:`TỔNG GIÁM ĐỐC`}
      </div>
      <div class="italic" style="font-size:11.5px;color:#334155;">
        ${t?`(Đã ký tay &amp; xác nhận bản scan)`:r?`(Người được ủy quyền ký duyệt)`:`(Đã ký xác thực trên ứng dụng)`}
      </div>
      ${Q(p,n,`Chữ ký Tổng Giám đốc`,{isSamplePreview:i,sampleTitle:a||`Tổng Giám đốc`,color:`#0b3b8c`})}
      <div class="font-bold" style="font-size:13px;">
        ${Y(a||`................................................`)}
      </div>
      ${mn(p,``,n,{isSamplePreview:i,sampleTime:e.sampleSignedAt})}
    `}let v=String(e.transferRequestRef||``).trim(),y=String(e.managingDeptReviewNote||``).trim(),b=[];v?b.push(`căn cứ Giấy đề nghị điều chuyển số ${Y(v,`mono`)}`):d&&b.push(`Hồ sơ/Phiếu tham chiếu: ${Y(d,`mono`)}`),y&&b.push(Y(y));let x=b.length>0?` (${b.join(`; `)})`:``,S={PAGE_TITLE:q(`Quyet_dinh_dieu_dong_${i}`),DOC_NUMBER_LINE_HTML:`Số: ${J(i,`font-bold`)}`,HEADER_DATE_HTML:h,ASSET_SCOPE_LABEL:J(a),ASSET_SCOPE_LABEL_LOWER:J(a.toLowerCase()),PROPOSER_HTML:J(u),REF_DOC_HTML:x,FROM_UNIT_HTML:Y(o,`font-bold`),TO_UNIT_HTML:Y(s,`font-bold`),FROM_UNIT_PLAIN:Y(o),TO_UNIT_PLAIN:Y(s),ITEMS_DETAIL_HTML:g,FROM_REP_HTML:Y(c),TO_REP_HTML:Y(l),ARCHIVE_RECIPIENT_LINE:n===`digital`?`Lưu: Văn thư, Server Ứng dụng.`:`Lưu: Văn thư.`,DIRECTOR_SIGN_BLOCK_HTML:_,DECISION_FOOTER_LEFT:d?`Hồ sơ bàn giao tham chiếu: ${Y(d,`mono`)}`:`Số quyết định: ${J(i,`mono`)}`};return Sn(t||bn.decision,S)},wn=(e=[],t={})=>{if(!Array.isArray(e)||e.length===0)return``;let n=e.map(e=>e.file_name||e.name||`Tệp scan`).join(`, `),r=Object.values(t||{}).find(e=>ft(e)&&e?.uploader_signature_meta?.signer_name),i=r?` · Người tải &amp; xác nhận trách nhiệm: ${Y(r.uploader_signature_meta.signer_name)}`:``;return`<div class="para" style="font-size:11.5px;color:#065f46;"><span class="font-bold">Hồ sơ bản scan ký tay đã đối chiếu:</span> ${Y(n)} (${e.length} tệp)${i}</div>`},Tn=(e={},t=null)=>{let n=Z(e.handoverDate||e.createdAt),r=e.docCode||`BBBG${n.year.slice(-2)}${n.month}${n.day}01-IT-KT`,i=String(e.locationText||``).trim()||`Tại Công ty`,a=String(e.decisionCode||``).trim(),o=e.decisionDate?X(e.decisionDate):``,s=e.assetScopeTitle||`TÀI SẢN CỐ ĐỊNH / CÔNG CỤ DỤNG CỤ`,c=e.isToolExchange?`BIÊN BẢN BÀN GIAO / ĐỔI CCDC HƯ HỎNG`:`BIÊN BẢN BÀN GIAO`,l=e.mode===`paper`?`paper`:`digital`,u=e.fromDeptName||`Bộ phận bàn giao`,d=e.toDeptName||`Bộ phận tiếp nhận`,f=e.fromDeptCode||`EMM`,p=e.toDeptCode||`EMM`,m=e.fromHolderName||`---`,h=e.toHolderName||`---`,g=e.fromHolderTitle||`Người trực tiếp giao`,_=e.toHolderTitle||`Người trực tiếp nhận`,v=e.fromManagerName||``,y=e.toManagerName||``,b=e.categoryManagerName||``,x=e.categoryManagingDeptName||``,S=!!e.isFromDirector,C=!!e.isToDirector,w=!!e.unilateralRecall,T=String(e.unilateralRecallReason||``).trim(),E=String(f).toUpperCase()===String(p).toUpperCase()&&!S&&!C,D=Array.isArray(e.items)&&e.items.length>0?e.items:[],O=!!e.isSamplePreview,k=dn({fromDeptCode:f,toDeptCode:p,fromDeptName:u,toDeptName:d,fromHolderId:e.fromHolderId||null,toHolderId:e.toHolderId||null,fromManagerId:e.fromManagerId||null,toManagerId:e.toManagerId||null,fromHolderName:w&&!e.signatures?.DELIVERER?``:m,toHolderName:h,fromManagerName:v,toManagerName:y,categoryManagerName:b,categoryManagingDeptName:x,isFromDirector:S,isToDirector:C,skipFromManager:!!e.skipFromManager,skipToManager:!!e.skipToManager,txType:e.txType||``,hasFromHolder:e.hasFromHolder!==!1,hasToHolder:e.hasToHolder!==!1,isFastTrack:!!e.isFastTrack,isSamplePreview:O,unilateralRecall:w,signatures:e.signatures||{}}),A=`${(100/Math.max(k.length,1)).toFixed(2)}%`,j=t=>{let n=t.sigData,r=t.isUnilateralVacant?e.fromHolderName?`${e.fromHolderName} (Vắng mặt)`:`(Bỏ trống — Thu hồi đơn phương)`:pn(n,t.expectedName),i=t.isUnilateralVacant&&!n&&l!==`paper`?`<div class="sig-box" style="height:72px;"><div class="sig-pending-box">Thu hồi vắng mặt (Miễn chữ ký)</div></div>`:Q(n,l,`Chữ ký ${t.title}`,{isSamplePreview:O,sampleTitle:r===`---`?t.title:r,color:`#0f172a`});return`
      <td style="width:${A};">
        <div class="sig-role-title">${q(t.title)}</div>
        <div class="sig-role-sub">${q(t.subtitle)}</div>
        ${i}
        <div class="sig-name">${Y(r||`........................`)}</div>
        ${mn(n,t.deptLabel,l,{isSamplePreview:O,sampleTime:e.sampleSignedAt})}
      </td>
    `},M=Array.isArray(e.sourceBasisLines)?e.sourceBasisLines.map(e=>String(e||``).trim()).filter(Boolean):[],N=M.some(e=>a&&e.toLowerCase().includes(a.toLowerCase())),P=[];a&&!N&&P.push(`Căn cứ Quyết định điều động số: ${J(a,`font-bold`)}${o&&o!==`Không rõ`?` ngày ${J(o)}`:``};`),M.forEach(e=>{P.push(`<span class="italic">Căn cứ ${Y(e)};</span>`)});let F=P.length>0?P.join(`<br/>`):`Căn cứ Quy định quản lý, sử dụng tài sản cố định và công cụ dụng cụ hiện hành của ${zt} và nhu cầu giao nhận thực tế;`,I=`Hôm nay, ngày ${q(n.day)} tháng ${q(n.month)} năm ${q(n.year)}, tại ${J(i,`font-bold`)}, chúng tôi gồm:`,L=`
    <tr>
      <td style="width:118px;font-weight:700;">1. BÊN GIAO:</td>
      <td>
        ${w?`<span class="italic" style="color:#b91c1c;font-weight:700;">Thu hồi đơn phương (Người đang giữ vắng mặt / chưa ký bàn giao)</span>${m&&m!==`---`?`<br/>Nhân sự liên quan: ${Y(m)}`:``}`:`Ông/Bà: ${Y(m,`font-bold`)}&nbsp;—&nbsp; Chức vụ/Vai trò: ${Y(g)}`}
        <br/>
        Đơn vị: ${Y(u,`font-bold`)} (${Y(f)})
        ${S?`<br/><span class="italic" style="font-size:11.5px;color:#475569;">(Ban Điều Hành trực tiếp bàn giao — miễn chữ ký quản lý đơn vị giao)</span>`:!E&&v?`<br/>Quản lý đơn vị giao: ${Y(v,`font-bold`)}`:``}
      </td>
    </tr>
    <tr>
      <td style="font-weight:700;padding-top:5px;">2. BÊN NHẬN:</td>
      <td style="padding-top:5px;">
        Ông/Bà: ${Y(h,`font-bold`)}
        &nbsp;—&nbsp; Chức vụ/Vai trò: ${Y(_)}
        <br/>
        Đơn vị: ${Y(d,`font-bold`)} (${Y(p)})
        ${C?`<br/><span class="italic" style="font-size:11.5px;color:#475569;">(Ban Điều Hành trực tiếp tiếp nhận — miễn chữ ký quản lý đơn vị nhận)</span>`:!E&&y?`<br/>Quản lý đơn vị nhận: ${Y(y,`font-bold`)}`:``}
      </td>
    </tr>
    ${E?`<tr>
            <td style="font-weight:700;padding-top:5px;">3. QUẢN LÝ ĐV:</td>
            <td style="padding-top:5px;">
              Ông/Bà: ${Y(v||y||`---`,`font-bold`)}
              — Trưởng/Quản lý ${Y(u)}
              <span class="italic" style="font-size:11.5px;color:#475569;">(Bàn giao nội bộ đơn vị — xác nhận 1 lần)</span>
            </td>
          </tr>`:``}
    <tr>
      <td style="font-weight:700;padding-top:4px;">ĐỊA ĐIỂM:</td>
      <td style="padding-top:4px;">${J(i)}</td>
    </tr>
  `,R=D.length>0?D.map((e,t)=>{let n=e.targetDisposition||e.targetRecipientText?`<div style="font-size:10.5px;color:#475569;margin-top:2px;">Tiếp nhận: ${q(e.targetDisposition===`PUT_IN_STOCK`?`Nhập kho`:`Giao sử dụng`)}${e.targetRecipientText?` — ${q(e.targetRecipientText)}`:``}</div>`:``;return`
          <tr>
            <td class="text-center">${t+1}</td>
            <td class="font-bold">${Y(e.name||`---`)}</td>
            <td class="text-center">${Y(e.commissionedDateText||`Không rõ`)}</td>
            <td class="mono text-center">${Y(e.inventoryCode||`---`)}</td>
            <td>${Y(e.specs||`---`)}</td>
            <td>${J(e.technicalDocs||`Không có`)}${n}</td>
          </tr>`}).join(``):`<tr><td colspan="6" class="text-center italic">Chưa có dòng tài sản bàn giao</td></tr>`,z=String(e.generalNote||e.notes||``).trim(),ee=String(e.delivererNote||``).trim(),B=String(e.receiverNote||``).trim(),te=Object.entries(e.signatures||{}).filter(([,e])=>e?.is_proxy).map(([e,t])=>{let n=t.proxy_for_name||e,r=t.proxy_reason?` — Lý do: ${t.proxy_reason}`:``;return`[KÝ THAY cho ${n}]${t.full_name?` Người ký: ${t.full_name}`:``}${r}`}),ne=[w?`<div class="para" style="color:#b91c1c;"><span class="font-bold">Ghi nhận thu hồi đơn phương (vắng mặt):</span> ${J(T||`Người đang giữ tài sản vắng mặt / chưa thể ký trực tiếp`)}</div>`:``,z?`<div class="para"><span class="font-bold">Ghi chú chung:</span> ${J(z)}</div>`:``,ee?`<div class="para"><span class="font-bold">Ghi chú bên giao:</span> ${J(ee)}</div>`:``,B?`<div class="para"><span class="font-bold">Ghi chú bên nhận:</span> ${J(B)}</div>`:``,...te.map(e=>`<div class="para" style="font-size:11.5px;color:#b91c1c;"><span class="font-bold">Lưu ý ký thay:</span> ${J(e)}</div>`)].filter(Boolean).join(``),re={PAGE_TITLE:q(`Bien_ban_ban_giao_${r}`),VERSION_PILL_HTML:``,DOC_NUMBER_LINE_HTML:`Số: ${Y(r,`mono`)}`,HEADER_DATE_HTML:`Ngày ${q(n.day)} tháng ${q(n.month)} năm ${q(n.year)}`,HANDOVER_TITLE_MAIN:q(c),ASSET_SCOPE_TITLE:J(s),DECISION_CLAUSE_HTML:F,HANDOVER_TIME_LOC_HTML:I,PARTIES_ROWS_HTML:L,ITEMS_ROWS_HTML:R,NOTES_HTML:ne,SCANNED_DOCS_HTML:wn(e.scannedDocs,e.signatures),SIGNATURE_CELLS_HTML:k.map(j).join(``),DOC_CODE_HTML:Y(r,`mono`),SIGNING_FORM_LABEL:l===`paper`?`Bản in ký giấy / Scan đối chiếu`:`Ký xác thực trên ứng dụng / Scan đối chiếu`};return Sn(un(t||bn.handover),re)},En=[{value:`KEEP_AT_SITE`,label:`Không thu hồi — Giữ nguyên vị trí (sửa chữa / theo dõi tại chỗ)`},{value:`RETURN_TO_MANAGING_UNIT`,label:`Thu hồi về kho / đơn vị quản lý`},{value:`RETURN_FOR_MAINTENANCE`,label:`Thu hồi về kho xử lý / bảo trì`},{value:`COMPENSATION_OR_WRITEOFF`,label:`Lập hồ sơ bồi thường / Đề nghị ghi giảm mất tài sản (áp dụng khi báo mất)`}],Dn=(e={},t=null)=>{let n=String(e.incidentType||`BROKEN`).toUpperCase(),r=n===`LOST`,i=n===`NONE`,a=Z(e.reportedAt),o=e.docCode||`${r?`BBBM`:i?`BBBD`:`BBBH`}${a.year.slice(-2)}${a.month}${a.day}01`,s=e.reporterName||`---`,c=e.reporterTitle||`Nhân sự sử dụng / quản lý`,u=e.usingUnitName||`Đơn vị sử dụng`,f=String(e.locationText||``).trim()||`Tại Công ty`,p=e.managerName||``,m=e.assetManagerName||``,h=e.symptomDescription||`---`,g=e.technicalFinding||e.rootCause||(r?`Đang xác minh nguyên nhân thất lạc / mất`:i?`Kiểm tra / Bảo dưỡng định kỳ hoặc đột xuất theo yêu cầu quản lý`:`Đang kiểm tra / Chờ bộ phận kỹ thuật đánh giá`),_=e.responsibilityType||`PENDING`,v=[`WEAR_AND_TEAR`,`FORCE_MAJEURE`,`NATURAL`].includes(_),y=[`USER_NEGLIGENCE`,`USER_FAULT`].includes(_),b=e.responsibilityNote||``,x=e.disposition||(r?`COMPENSATION_OR_WRITEOFF`:`RETURN_FOR_MAINTENANCE`),S=e.mode===`paper`?`paper`:`digital`,C=!!e.isSamplePreview,w=e.signatures||{},T=l[e.repairTrack]?.label||`TBVP / Sửa chữa thuê ngoài chung`,E=d[e.incidentStage]?.label||``,D=Array.isArray(e.driverPhotoUrls)?e.driverPhotoUrls:[],O=Array.isArray(e.inspectionAttachments)?e.inspectionAttachments:[],k=[...D,...O],A=Array.isArray(e.items)&&e.items.length>0?e.items:[],j=(t,n,r,i,a,o=`25%`)=>{let s=pn(a,i);return`
    <td style="width:${o};">
      <div class="sig-role-title">${q(n)}</div>
      <div class="sig-role-sub">${q(r)}</div>
      ${Q(a,S,n,{isSamplePreview:C,sampleTitle:s||n,color:`#0f172a`})}
      <div class="sig-name">${Y(s||`........................`)}</div>
      ${mn(a,``,S,{isSamplePreview:C,sampleTime:e.sampleSignedAt})}
    </td>
  `},M=A.length>0?A.map((e,t)=>`
          <tr>
            <td class="text-center">${t+1}</td>
            <td class="mono text-center">${Y(e.inventoryCode||`---`)}</td>
            <td class="font-bold">${Y(e.name||`---`)}</td>
            <td class="text-center">${Y(e.commissionedDateText||`Không rõ`)}</td>
            <td>${Y(e.usingUnit||u)}</td>
            <td>${Y(e.specs||`---`)}</td>
          </tr>`).join(``):`<tr><td colspan="6" class="text-center italic">Chưa chọn thiết bị</td></tr>`,N=`
    <div class="checkbox-line">
      <span class="checkbox-square">${v?`<span class="val-user">X</span>`:`&nbsp;`}</span>
      <span class="${v?`val-user`:``}">
        ${r?`Nguyên nhân khách quan / Bất khả kháng (cháy nổ, thiên tai, trộm cắp đã có xác nhận)`:`Hao mòn tự nhiên / Sự cố kỹ thuật khách quan trong quá trình vận hành đúng quy trình`}
      </span>
    </div>
    <div class="checkbox-line">
      <span class="checkbox-square">${y?`<span class="val-user">X</span>`:`&nbsp;`}</span>
      <span class="${y?`val-user`:``}">
        ${r?`Lỗi chủ quan / Thiếu trách nhiệm quản lý bảo quản (cá nhân / đơn vị chịu trách nhiệm bồi thường)`:`Lỗi chủ quan / Vi phạm quy trình sử dụng, bảo quản (cần xem xét trách nhiệm bồi thường)`}
      </span>
    </div>
    ${b?`<div style="margin-top:4px;"><span class="font-bold">Ý kiến bổ sung:</span> ${J(b)}</div>`:``}
  `,P=`
    <div><span class="font-bold">Nhóm luồng xử lý:</span> ${Y(T)}${E?` · <span class="font-bold">Trạng thái:</span> ${Y(E)}`:``}</div>
    <div style="margin-top:2px;">
      <span class="font-bold">Bảo hiểm tài sản:</span> ${e.hasInsurance?`<span class="val-user font-bold">Đã mua bảo hiểm</span>${e.insuranceClaimNote?` — Hồ sơ/Ghi chú BH: ${J(e.insuranceClaimNote)}`:``}`:`Không có / Tự xử lý nội bộ`}
      ${e.driveFolderCode?` &nbsp;|&nbsp; <span class="font-bold">Thư mục hồ sơ:</span> <span class="mono">${Y(e.driveFolderCode)}</span>`:``}
    </div>
    ${e.replacementAssetCode?`<div style="margin-top:2px;"><span class="font-bold">Đã ưu tiên cấp/đổi TS thay thế:</span> <span class="mono val-user">${Y(e.replacementAssetCode)}</span></div>`:``}
  `,F=e.inspectionConclusion===`NORMAL`?`HOẠT ĐỘNG BÌNH THƯỜNG / ĐẠT YÊU CẦU — Tiếp tục sử dụng & Cập nhật lịch bảo dưỡng tiếp theo`:e.inspectionConclusion===`REPAIRABLE`?`CÓ THỂ SỬA CHỮA KHẮC PHỤC (< 500 triệu — Chuyển Giai đoạn 2A)`:e.inspectionConclusion===`UNREPAIRABLE`?`KHÔNG THỂ SỬA CHỮA — ĐỀ NGHỊ ĐỔI TRẢ / THANH LÝ TÀI SẢN (Chuyển Giai đoạn 2B)`:e.repairTrack===`VEHICLE_QD201`&&D.length>0?`Lái xe đã tải ảnh hiện trạng — Đủ căn cứ xem xét sửa chữa ngay`:`Đang chờ Bộ phận chuyên môn kiểm tra thực tế`,I=k.length>0?`<div style="margin-top:4px;"><span class="font-bold">Ảnh &amp; tài liệu hiện trạng (${k.length} tệp):</span> ${k.map((e,t)=>`<span class="mono">${t+1}. ${q(e.file_name||e.name||`Tep_${t+1}`)}</span>`).join(`; `)}</div>`:``,L=r?``:`
    <div class="section-heading">IV. KẾT QUẢ KIỂM TRA KỸ THUẬT CỦA BỘ PHẬN CHUYÊN MÔN (HOẶC ẢNH LÁI XE)</div>
    <table class="data-table">
      <tr>
        <td style="width:30%;font-weight:700;background:#f8fafc;">1. Bộ phận / Người kiểm tra</td>
        <td>${Y(e.inspectedByName||(e.repairTrack===`VEHICLE_QD201`&&D.length>0?`${s} (Lái xe tải ảnh hiện trạng)`:`Bộ phận chuyên môn / Kỹ thuật`))}${e.inspectedAt?` — Ngày: ${Y(Wt(e.inspectedAt))}`:``}</td>
      </tr>
      <tr>
        <td style="font-weight:700;background:#f8fafc;">2. Mô tả kỹ thuật &amp; dự toán sơ bộ</td>
        <td>${J(e.inspectionSummary||(e.repairTrack===`VEHICLE_QD201`&&D.length>0?`Đã đính kèm ảnh chụp hiện trạng xe.`:`Chờ cập nhật kết quả kiểm tra thực tế.`))}${Number(e.estimatedRepairCost||0)>0?` — Dự toán sửa chữa: <span class="mono font-bold">${J(Ht(e.estimatedRepairCost))} VNĐ</span>`:``}${I}</td>
      </tr>
      <tr>
        <td style="font-weight:700;background:#f8fafc;">3. Kết luận phương án</td>
        <td class="font-bold">${J(F)}</td>
      </tr>
    </table>`,R=i?`<div class="checkbox-line"><span class="checkbox-square"><span class="val-user">X</span></span><span class="font-bold val-user">${e.inspectionConclusion===`NORMAL`?`Thiết bị đạt yêu cầu — Tiếp tục đưa vào sử dụng và tự động gia hạn lịch bảo trì kỳ tiếp theo`:`Thực hiện kiểm tra, bảo dưỡng định kỳ / đột xuất (nếu phát hiện hư hỏng sẽ tự động chuyển sang luồng Sửa chữa)`}</span></div>`:En.map(e=>`
        <div class="checkbox-line">
          <span class="checkbox-square">${x===e.value?`<span class="val-user">X</span>`:`&nbsp;`}</span>
          <span class="${x===e.value?`font-bold val-user`:``}">${q(e.label)}</span>
        </div>`).join(``),z=r?[{roleKey:`REPORTER`,title:`NGƯỜI BÁO MẤT`,subtitle:`(Xác nhận báo cáo sự việc)`,expectedUserId:e.reporterId||null,expectedName:s,sigData:w.REPORTER||null},{roleKey:`UNIT_MANAGER`,title:`TRƯỞNG ĐƠN VỊ SỬ DỤNG`,subtitle:`(Xác nhận sự việc & trách nhiệm)`,expectedUserId:e.managerId||null,expectedName:p||(C?`Trưởng đơn vị sử dụng`:``),sigData:w.UNIT_MANAGER||null},{roleKey:`ASSET_MANAGER`,title:`BỘ PHẬN QUẢN LÝ TÀI SẢN`,subtitle:`(Tiếp nhận & Đề nghị xử lý)`,expectedUserId:e.assetManagerId||null,expectedName:m||(C?`Chuyên viên Quản lý Tài sản`:``),sigData:w.ASSET_MANAGER||null}]:[{roleKey:`REPORTER`,title:i?`NGƯỜI ĐỀ XUẤT / GIỮ TS`:`NGƯỜI BÁO HỎNG`,subtitle:`(ĐVSD / Lái xe)`,expectedUserId:e.reporterId||null,expectedName:s,sigData:w.REPORTER||null},{roleKey:`UNIT_MANAGER`,title:`TRƯỞNG ĐƠN VỊ`,subtitle:i?`(Xác nhận kế hoạch)`:`(Xác nhận sự cố)`,expectedUserId:e.managerId||null,expectedName:p||(C?`Trưởng đơn vị sử dụng`:``),sigData:w.UNIT_MANAGER||null},{roleKey:`SPECIALIST`,title:`BP CHUYÊN MÔN`,subtitle:`(Kiểm tra / Bảo dưỡng)`,expectedUserId:e.inspectedById||null,expectedName:e.inspectedByName||(C?`Chuyên viên Kỹ thuật / QC`:``),sigData:w.SPECIALIST||null},{roleKey:`ASSET_MANAGER`,title:`QUẢN LÝ TÀI SẢN`,subtitle:`(Tiếp nhận & Điều phối)`,expectedUserId:e.assetManagerId||null,expectedName:m||(C?`Chuyên viên Quản lý Tài sản`:``),sigData:w.ASSET_MANAGER||null}],ee=!C&&e.skipUnitManagerSig&&!w.UNIT_MANAGER?z.filter(e=>e.roleKey!==`UNIT_MANAGER`):z,B=`${(100/Math.max(ee.length,1)).toFixed(2)}%`,te=yt(ee).map(e=>j(e.roleKey,e.title,e.subtitle,e.expectedName,e.sigData,B)),ne={PAGE_TITLE:q(`${r?`Bien_ban_bao_mat`:i?`Phieu_kiem_tra_bao_duong`:`Bien_ban_bao_hong_kiem_tra`}_${o}`),VERSION_PILL_HTML:``,DOC_NUMBER_LINE_HTML:`Số: ${Y(o,`mono`)}`,HEADER_DATE_HTML:`Hà Nội, ngày ${q(a.day)} tháng ${q(a.month)} năm ${q(a.year)}`,INCIDENT_TITLE_MAIN:r?`BIÊN BẢN BÁO MẤT ĐỘT XUẤT`:i?`PHIẾU KIỂM TRA &amp; BẢO DƯỠNG TÀI SẢN`:`BIÊN BẢN BÁO HỎNG &amp; KIỂM TRA KỸ THUẬT`,INCIDENT_TITLE_SUB:r?`TÀI SẢN CỐ ĐỊNH — CÔNG CỤ DỤNG CỤ (NGOÀI KỲ KIỂM KÊ)`:`TÀI SẢN CỐ ĐỊNH — CÔNG CỤ DỤNG CỤ`,INTRO_TIME_LOC_HTML:r?`Hôm nay, ngày ${q(a.day)} tháng ${q(a.month)} năm ${q(a.year)}, tại ${J(f,`font-bold`)}, chúng tôi lập Biên bản báo mất đột xuất tài sản / CCDC với nội dung sau:`:i?`Hôm nay, ngày ${q(a.day)} tháng ${q(a.month)} năm ${q(a.year)}, tại ${J(f,`font-bold`)}, chúng tôi lập Phiếu kiểm tra kỹ thuật / bảo dưỡng định kỳ hoặc đột xuất đối với tài sản / CCDC với nội dung sau:`:`Hôm nay, ngày ${q(a.day)} tháng ${q(a.month)} năm ${q(a.year)}, tại ${J(f,`font-bold`)}, chúng tôi lập Biên bản báo hỏng và kiểm tra tình trạng kỹ thuật tài sản / CCDC với nội dung sau:`,REPORTER_FIELD_LABEL:r?`Người phát hiện / báo mất`:i?`Người đề xuất / sử dụng`:`Người báo hỏng`,REPORTER_HTML:Y(s,`font-bold`),REPORTER_TITLE_HTML:Y(c),USING_UNIT_HTML:Y(u,`font-bold`),REPORTED_AT_HTML:Y(Wt(e.reportedAt)||`${a.day}/${a.month}/${a.year}`),SECTION2_SUFFIX:r?`BỊ MẤT / THẤT LẠC`:i?`KIỂM TRA / BẢO DƯỠNG`:`GẶP SỰ CỐ`,ITEMS_ROWS_HTML:M,SECTION3_TITLE:r?`DIỄN BIẾN SỰ VIỆC MẤT, NGUYÊN NHÂN &amp; XEM XÉT TRÁCH NHIỆM`:i?`NỘI DUNG BẢO DƯỠNG / KIỂM TRA &amp; TÌNH TRẠNG VẬN HÀNH`:`HIỆN TRẠNG HƯ HỎNG, NGUYÊN NHÂN &amp; XEM XÉT TRÁCH NHIỆM`,SYMPTOM_ROW_LABEL:r?`1. Diễn biến sự việc mất`:i?`1. Hạng mục kiểm tra / bảo dưỡng`:`1. Hiện trạng / Biểu hiện sự cố`,SYMPTOM_HTML:J(h),ROOT_CAUSE_HTML:J(g),RESPONSIBILITY_BLOCK_HTML:i?`<div class="italic">Kiểm tra / bảo dưỡng định kỳ hoặc chủ động — không phát sinh bồi thường.</div>`:N,INSURANCE_INFO_HTML:P,TECH_INSPECTION_BLOCK_HTML:L,DISPOSITION_OPTIONS_HTML:R,SCANNED_DOCS_HTML:wn(e.scannedDocs),SIGNATURE_CELLS_HTML:te.join(``),DOC_CODE_HTML:Y(o,`mono`)};return Sn(t||bn.broken,ne)},On=`__UNGROUPED__`,kn=`Chưa phân nhóm`,An=e=>!!(e&&(e.is_system_root||!e.parent_id)),jn=(e,t,n=null)=>{if(!e||!t)return null;let r=t instanceof Map?t.get(e):t[e];if(!r||An(r))return null;let i=new Set,a=r,o=null,s=null;for(;a&&!i.has(a.id);){if(i.add(a.id),An(a)){s=a;break}o=a,a=a.parent_id?t instanceof Map?t.get(a.parent_id):t[a.parent_id]:null}if(!o)return null;let c=s?.root_asset_type||o.root_asset_type||r.root_asset_type||null;return n&&c&&c!==n?null:o},Mn=e=>{if(e==null||e===``)return 2**53-1;let t=Number(e);return Number.isFinite(t)?t:2**53-1},Nn=(e,t)=>String(e||``).localeCompare(String(t||``),`vi`,{numeric:!0,sensitivity:`base`}),Pn=(e,t)=>{let n=String(e||``).trim(),r=String(t||``).trim();return!n&&!r?0:n?r?Nn(n,r):-1:1},Fn=(e,t)=>{let n=String(e||``).trim(),r=String(t||``).trim();return!n&&!r?0:n?r?r.localeCompare(n):-1:1},In=(e=[])=>{let t=new Set(e.map(e=>e?.id).filter(Boolean)),n=new Set,r=[],i=(e,t)=>{let n=Mn(e?.sort_order)-Mn(t?.sort_order);if(n!==0)return n;let r=Nn(e?.dep_code,t?.dep_code);return r===0?Nn(e?.name,t?.name):r},a=(o=null)=>{e.filter(e=>!e?.id||n.has(e.id)?!1:(e.parent_id&&t.has(e.parent_id)?e.parent_id:null)===o).sort(i).forEach(e=>{n.has(e.id)||(n.add(e.id),r.push(e.id),a(e.id))})};return a(null),e.filter(e=>e?.id&&!n.has(e.id)).sort(i).forEach(e=>{n.has(e.id)||(n.add(e.id),r.push(e.id),a(e.id))}),new Map(r.map((e,t)=>[e,t]))},Ln=(e,t)=>{let n=Nn(e?.name,t?.name);return n===0?Nn(e?.assetCode??e?.code,t?.assetCode??t?.code):n},Rn=(e,t)=>{let n=Pn(e?.locationSortName,t?.locationSortName);if(n!==0)return n;let r=Pn(e?.holderSortName,t?.holderSortName);if(r!==0)return r;let i=Pn(e?.itemDefSortName,t?.itemDefSortName);if(i!==0)return i;let a=Fn(e?.commissionedSortDate,t?.commissionedSortDate);return a===0?Ln(e,t):a},zn=(e,t)=>{if(!!e.isUngrouped!=!!t.isUngrouped)return e.isUngrouped?1:-1;let n=Mn(e.sortOrder),r=Mn(t.sortOrder);if(n!==r)return n-r;let i=Nn(e.title,t.title);return i===0?Nn(e.code,t.code):i},Bn=(e,t)=>{let n=t?t.id:On;return e.has(n)||e.set(n,{key:n,title:t&&(t.name||t.code)||kn,code:t?.code||``,sortOrder:t?t.sort_order:null,isUngrouped:!t,rows:[]}),e.get(n)},Vn=(e=0)=>{let t=Math.floor(Number(e));(!Number.isFinite(t)||t<0)&&(t=0);let n=``,r=t;do n=String.fromCharCode(65+r%26)+n,r=Math.floor(r/26)-1;while(r>=0);return n},Hn=(e=1)=>{let t=Math.floor(Number(e));if(!Number.isFinite(t)||t<=0)return String(e||``);let n=[[1e3,`M`],[900,`CM`],[500,`D`],[400,`CD`],[100,`C`],[90,`XC`],[50,`L`],[40,`XL`],[10,`X`],[9,`IX`],[5,`V`],[4,`IV`],[1,`I`]],r=``;return n.forEach(([e,n])=>{for(;t>=e;)r+=n,t-=e}),r},Un=`__UNASSIGNED_STOCK__`,Wn=`Chưa sử dụng / Tại kho`,Gn=`__UNASSIGNED_LOCATION__`,Kn=`Chưa xác định vị trí`,qn={IN_STOCK:`Chưa sử dụng / Trong kho`,IN_USE:`Đang sử dụng`,MAINTENANCE:`Đang bảo trì`,BROKEN:`Hỏng chờ xử lý`,PENDING_LIQUIDATION:`Chờ thanh lý`,LOST:`Đã báo mất`,LIQUIDATED:`Đã thanh lý`},Jn=({asset:e,logs:t,regRows:n,fromDate:r,toDate:i})=>{let a=n.filter(e=>[`INCREASE`,`TOOL_TO_FIXED_INCREASE`].includes(e.entry_type)).sort((e,t)=>String(e.entry_date||``).localeCompare(String(t.entry_date||``)))[0],o=String(a?.entry_date||e.commissioned_date||e.purchased_date||e.created_at||``).slice(0,10),s=n.filter(e=>e.entry_type===`DECREASE`).sort((e,t)=>String(t.entry_date||``).localeCompare(String(e.entry_date||``)))[0],c=e.disposed_date?String(e.disposed_date).slice(0,10):s?.entry_date?String(s.entry_date).slice(0,10):``,l=e.disposal_reason||s?.reason||``;if(!c&&[`LIQUIDATED`,`LOST`].includes(e.status)){let n=t.find(e=>[`LIQUIDATED`,`LOST`].includes(e.new_status));c=n?.created_at?String(n.created_at).slice(0,10):``,l||=e.status===`LOST`?`Mất / Thất lạc`:`Thanh lý`}if(i&&o&&o>i||r&&c&&c<r)return null;let u=Number(e.original_cost||0),d=!r||o&&o<r,f=!!(r&&o&&o>=r&&(!i||o<=i)),p=!!(c&&(!r||c>=r)&&(!i||c<=i)),m=0,h=0,g=0,_=0,v=0,y=0;if(n.length>0){let e=0,t=0,a=0;n.forEach(n=>{let o=String(n.entry_date||``).slice(0,10),s=Number(n.delta_amount||0);i&&o&&o>i||(r&&(!o||o<r)?e+=s:s>0?t+=s:s<0&&(a+=Math.abs(s)))}),d?(m=1,h=e>0?e:u,t>0&&(_=t)):f&&(g=1,_=t>0?t:u),p&&(v=1,y=a>0?a:u)}else d?(m=1,h=u):f&&(g=1,_=u),p&&(v=1,y=u);let b=t.find(e=>[`CREATED`,`ALLOCATED`,`TRANSFERRED`,`UPGRADED`,`IMPORT`,`CREATE`,`ALLOCATE`].includes(e.event_type)),x=f?`${X(o)}${b?.notes?` (${b.notes})`:``}`:`Đầu kỳ (${X(o)})`,S=c?`${X(c)}${l?` — ${l}`:``}`:``;return{cost:u,startDate:o,openingCountDelta:m,openingCostDelta:h,increaseCountDelta:g,increaseCostDelta:_,decreaseCountDelta:v,decreaseCostDelta:y,missingBaselineLog:t.length===0&&n.length===0,increaseNote:x,decreaseNote:S}},Yn=(e,t,n,r,i,a=null)=>z(e,e?i.get(e.item_definition_id):null,r,t,n,a),Xn=(e={},t={})=>{let{fromDate:n=``,toDate:r=``,departmentId:i=``,usingDepartmentId:a=``,categoryId:o=``,currentUserProfile:s=null}=t,c=e.assets||[],l=e.itemDefinitions||[],u=e.categories||[],d=e.departments||[],f=e.locations||[],p=e.profiles||[],m=e.assetHistory||[],h=e.registerEntries||[],g=new Map(l.map(e=>[e.id,e])),_=new Map(u.map(e=>[e.id,e])),v=new Map(d.map(e=>[e.id,e])),y=new Map(f.map(e=>[e.id,e])),b=new Map(p.map(e=>[e.id,e])),x=o?k(o,u):null,S=i?re(i,d):null,C=a?re(a,d):null,w=new Map;m.forEach(e=>{e.asset_id&&(w.has(e.asset_id)||w.set(e.asset_id,[]),w.get(e.asset_id).push(e))});let T=new Map;h.filter(e=>e.register_type===`MAU_01`&&e.asset_id).forEach(e=>{T.has(e.asset_id)||T.set(e.asset_id,[]),T.get(e.asset_id).push(e)});let E=c.filter(e=>{let t=g.get(e.item_definition_id);if((e.asset_class||te(e.category_id,_)||`TOOL`)!==`FIXED_ASSET`)return!1;if(S){let n=z(e,t,_,b,y,v);if(!S.has(n||``))return!1}if(C){let t=V(e,b,v);if(!C.has(t||``))return!1}return!(x&&!x.has(e.category_id||``))}),D=0,O=0,A=0,j=0,M=0,N=0,P=0,F=new Map;E.forEach(e=>{let t=g.get(e.item_definition_id),i=e.category_id?_.get(e.category_id):null,a=jn(e.category_id,_,`FIXED_ASSET`),o=e.location_id?y.get(e.location_id):null,s=e.current_holder_id?b.get(e.current_holder_id):null,c=V(e,b,v),l=c?v.get(c):null,u=w.get(e.id)||[],d=T.get(e.id)||[],f=d.filter(e=>[`INCREASE`,`TOOL_TO_FIXED_INCREASE`].includes(e.entry_type)).sort((e,t)=>String(e.entry_date||``).localeCompare(String(t.entry_date||``)))[0],p=String(f?.entry_date||e.commissioned_date||e.purchased_date||e.created_at||``).slice(0,10),m=d.filter(e=>e.entry_type===`DECREASE`).sort((e,t)=>String(t.entry_date||``).localeCompare(String(e.entry_date||``)))[0],h=e.disposed_date?String(e.disposed_date).slice(0,10):m?.entry_date?String(m.entry_date).slice(0,10):``,x=e.disposal_reason||m?.reason||``;if(!h&&[`LIQUIDATED`,`LOST`].includes(e.status)){let t=u.find(e=>[`LIQUIDATED`,`LOST`].includes(e.new_status));h=t?.created_at?String(t.created_at).slice(0,10):``,x||=e.status===`LOST`?`Mất / Thất lạc`:`Thanh lý`}if(r&&p&&p>r||n&&h&&h<n)return;let S=Number(e.original_cost||0),C=!n||p&&p<n,E=!!(n&&p&&p>=n&&(!r||p<=r)),k=!!(h&&(!n||h>=n)&&(!r||h<=r));if(d.length>0){let e=0,t=0,i=0;d.forEach(a=>{let o=String(a.entry_date||``).slice(0,10),s=Number(a.delta_amount||0);r&&o&&o>r||(n&&(!o||o<n)?e+=s:s>0?t+=s:s<0&&(i+=Math.abs(s)))}),C?(D+=1,O+=e>0?e:S,t>0&&(j+=t)):E&&(A+=1,j+=t>0?t:S),k&&(M+=1,N+=i>0?i:S)}else C?(D+=1,O+=S):E&&(A+=1,j+=S),k&&(M+=1,N+=S);u.length===0&&d.length===0&&(P+=1);let I=Bn(F,a),L=l?`${l.dep_code?`${l.dep_code} · `:``}${l.name}`:o?.name||s?.full_name||`---`,R=u.find(e=>[`CREATED`,`ALLOCATED`,`TRANSFERRED`,`UPGRADED`,`IMPORT`,`CREATE`,`ALLOCATE`].includes(e.event_type)),z=E?`${X(p)}${R?.notes?` (${R.notes})`:``}`:`Đầu kỳ (${X(p)})`,ee=h?`${X(h)}${x?` — ${x}`:``}`:``;I.rows.push({id:e.id,assetCode:e.asset_code||`---`,name:e.name||t?.name||`---`,categoryName:i?.name||``,groupKey:I.key,groupTitle:I.title,unitLabel:L,commissionedDateText:X(e.commissioned_date||e.purchased_date),purchaseCost:S,increaseNote:z,decreaseNote:ee,statusLabel:{IN_STOCK:`Chưa sử dụng / Trong kho`,IN_USE:`Đang sử dụng`,MAINTENANCE:`Đang bảo trì`,BROKEN:`Hỏng chờ xử lý`,PENDING_LIQUIDATION:`Chờ thanh lý`,LOST:`Đã báo mất`,LIQUIDATED:`Đã thanh lý`}[e.status]||e.status,notes:e.notes||``})});let I=D+A-M,L=O+j-N,R=i?v.get(i):null,ee=a?v.get(a):null,B=o?_.get(o):null,ne=s||e.currentUser||null,ie=Array.from(F.values()).filter(e=>e.rows.length>0).map(e=>({...e,rows:[...e.rows].sort(Ln)})).sort(zn).map((e,t)=>({...e,alphaLabel:Vn(t)}));return{fromDate:n,toDate:r,departmentId:i,departmentLabel:R?`${R.dep_code||``} ${R.name}`.trim():`Toàn Công ty`,usingDepartmentId:a,usingDepartmentLabel:ee?`${ee.dep_code||``} ${ee.name}`.trim():`Tất cả ĐVSD`,categoryId:o,categoryLabel:B?`${B.code?`${B.code} · `:``}${B.name}`.trim():`Tất cả danh mục`,groups:ie,summary:{openingCount:D,openingCost:O,increaseCount:A,increaseCost:j,decreaseCount:M,decreaseCost:N,closingCount:I,closingCost:L,totalRows:E.length,missingBaselineLogCount:P},preparedBy:ne?.full_name||`Người dùng hệ thống`,exportedTime:Yt(),assetManagerNames:ln(p),chiefAccountant:``,directorName:sn(p)?.full_name||``}},Zn=(e={})=>{let t=e.fromDate?X(e.fromDate):`Từ đầu kỳ`,n=e.toDate?X(e.toDate):X(new Date().toISOString()),r=e.departmentLabel||`Toàn Công ty`,i=e.usingDepartmentLabel||`Tất cả ĐVSD`,a=e.categoryLabel||`Tất cả danh mục`,o=Array.isArray(e.groups)?e.groups:[],s=e.summary||{openingCount:0,openingCost:0,increaseCount:0,increaseCost:0,decreaseCount:0,decreaseCost:0,closingCount:0,closingCost:0,totalRows:0,missingBaselineLogCount:0},c=Z(new Date),l=e.mode===`paper`?`paper`:`digital`,u=!!e.isSamplePreview,d=e.signatures||{},f=e.preparedBy||(u?`Chuyên viên Quản lý Tài sản`:`Người dùng hệ thống`),p=e.exportedTime||Yt(),m=e.assetManagerNames||`Bộ phận Quản lý tài sản`,h=0,g=o.filter(e=>e?.rows?.length>0).map((e,t)=>`
        <tr class="group-row">
          <td colspan="7">${q(`${Vn(t)}. ${e.title}`)} (${e.rows.length} tài sản)</td>
        </tr>`+e.rows.map(e=>(h+=1,`
            <tr>
              <td class="text-center">${h}</td>
              <td class="mono text-center">${Y(e.assetCode)}</td>
              <td class="font-bold">${Y(e.name)}</td>
              <td>${Y(e.unitLabel)}</td>
              <td class="text-center">${Y(e.commissionedDateText)}</td>
              <td class="text-right mono">${Y(Ut(e.purchaseCost))}</td>
              <td>${Y(e.statusLabel)}</td>
            </tr>`)).join(``)).join(``),_=`
    <div class="doc-title-block" style="margin:6px 0 8px;">
      <div class="doc-title-main">SỔ THEO DÕI TÀI SẢN CỐ ĐỊNH</div>
      <div class="doc-title-sub">Đơn vị quản lý: ${J(r)} · Đơn vị sử dụng: ${J(i)}</div>
      <div class="doc-title-sub" style="margin-top:2px;">Danh mục: ${J(a)} · Kỳ báo cáo: Từ ngày ${J(t)} đến ngày ${J(n)}</div>
      <div class="doc-title-rule"></div>
    </div>

    ${s.missingBaselineLogCount>0?`<div class="warn-banner">Lưu ý đối soát: Có ${s.missingBaselineLogCount} tài sản khởi tạo trực tiếp chưa có bút toán lịch sử phát sinh trước đó; ngày đưa vào sử dụng được lấy theo ngày ĐVSD / ngày mua trên thẻ tài sản.</div>`:``}

    <table class="data-table">
      <thead>
        <tr>
          <th style="width:36px;">STT</th>
          <th style="width:13%;">Số kiểm kê / Mã TS</th>
          <th style="width:24%;">Tên tài sản cố định</th>
          <th style="width:20%;">Đơn vị đang sử dụng</th>
          <th style="width:12%;">Ngày đưa vào sử dụng</th>
          <th style="width:14%;">Nguyên giá (VNĐ)</th>
          <th style="width:12%;">Tình trạng</th>
        </tr>
      </thead>
      <tbody>
        ${g||`<tr><td colspan="7" class="text-center italic">Không có Tài sản cố định phát sinh trong kỳ lọc</td></tr>`}
        <tr class="total-row">
          <td colspan="5" class="text-right">Tổng hợp (Đầu kỳ: ${s.openingCount} TS · Tăng: +${s.increaseCount} TS · Giảm: -${s.decreaseCount} TS · Cuối kỳ: ${s.closingCount} TS):</td>
          <td class="text-right mono">${Y(Ut(s.closingCost))}</td>
          <td class="text-center">VNĐ</td>
        </tr>
      </tbody>
    </table>

    <table style="width:100%;border-collapse:collapse;margin-top:14px;page-break-inside:avoid;">
      <tr>
        <td style="width:58%;vertical-align:top;padding-right:16px;font-size:11.5px;line-height:1.55;color:#1e293b;">
          <div>Danh sách Tài sản cố định — Đơn vị quản lý: <span class="font-bold">${J(r)}</span> · Đơn vị sử dụng: <span class="font-bold">${J(i)}</span> · Danh mục: <span class="font-bold">${J(a)}</span>.</div>
          <div>Dữ liệu được trích xuất từ phần mềm bởi <span class="font-bold">${Y(f)}</span> vào lúc <span class="font-bold mono">${Y(p)}</span>.</div>
          <div>Chịu trách nhiệm vận hành/bảo trì phần mềm: <span class="font-bold">Bộ phận Công nghệ thông tin</span>.</div>
          <div>Chịu trách nhiệm dữ liệu phân hệ tài sản: <span class="font-bold">${Y(m)}</span>.</div>
        </td>
        <td style="width:42%;vertical-align:top;text-align:center;">
          <div class="sig-role-title">NGƯỜI LẬP BIỂU</div>
          <div class="sig-role-sub">(Ký, ghi rõ họ tên)</div>
          ${Q(d.PREPARER,l,`Người lập biểu`,{isSamplePreview:u,sampleTitle:f,color:`#0b3b8c`,compact:!0})}
          <div class="sig-name">${Y(f)}</div>
        </td>
      </tr>
    </table>
  `;return $({title:`So_Theo_Doi_TSCD`,orientation:`landscape`,docNumberLineHtml:``,headerDateHtml:`Ngày lập sổ: ${c.day}/${c.month}/${c.year}`,bodyHtml:_,footerLeftHtml:`Sổ theo dõi Tài sản cố định (${t} → ${n})`})},Qn=(e={},t={})=>{let{fromDate:n=``,toDate:r=``,departmentId:i=``,usingDepartmentId:a=``,categoryId:o=``,currentUserProfile:s=null}=t,c=e.assets||[],l=e.itemDefinitions||[],u=e.categories||[],d=e.departments||[],f=e.locations||[],p=e.profiles||[],m=e.inventoryStocks||[],h=e.itemAllocations||[],g=e.assetHistory||[],_=e.registerEntries||[],v=new Map(u.map(e=>[e.id,e])),y=new Map(d.map(e=>[e.id,e])),b=new Map(f.map(e=>[e.id,e])),x=new Map(p.map(e=>[e.id,e])),S=o?k(o,u):null,C=i?re(i,d):null,w=a?re(a,d):null,T=l.filter(e=>te(e.default_category_id||e.default_tool_category_id,v)!==`FIXED_ASSET`||!!e.default_tool_category_id),E=[],D=!1,O=(e,t)=>!t||t.has(b.get(e)?.department_id||``),j=(e,t)=>!t||t.has(x.get(e)?.department_id||``),M=(e,t)=>!t||t.has(e.department_id||``)||t.has(x.get(e.employee_id)?.department_id||``);T.forEach(e=>{let t=e.default_tool_category_id||e.default_category_id,i=t?v.get(t):null,a=A(t,v),o=a.mode===`FIXED_DEPT`&&!!a.deptId;if(C&&o&&!C.has(a.deptId))return;let s=!!(C&&!o),l=!!(s||w),u=e=>(!s||O(e,C))&&(!w||O(e,w)),d=e=>(!s||j(e,C))&&(!w||j(e,w)),f=e=>(!s||M(e,C))&&(!w||M(e,w));if(e.tracking_mode===`ITEM`){let a=c.filter(n=>{if(n.item_definition_id!==e.id||(n.asset_class||te(n.category_id,v))===`FIXED_ASSET`)return!1;if(C){let t=z(n,e,v,x,b,y);if(!C.has(t||``))return!1}if(w){let e=V(n,x,y);if(!w.has(e||``))return!1}if(S){let e=n.category_id||t||``;if(!S.has(e))return!1}return!0});if(a.length===0)return;let o=new Map;a.forEach(e=>{let t=jn(e.category_id,v,`TOOL`),n=t?t.id:On;o.has(n)||o.set(n,{topCat:t,items:[]}),o.get(n).items.push(e)}),o.forEach(({topCat:t,items:a})=>{let o=0,s=0,c=0,l=0,u=0,d=new Set;a.forEach(e=>{let t=String(e.commissioned_date||e.purchased_date||e.created_at||``).slice(0,10),i=e.disposed_date?String(e.disposed_date).slice(0,10):``;if(!i&&[`LIQUIDATED`,`LOST`].includes(e.status)){let t=g.find(t=>t.asset_id===e.id&&[`LIQUIDATED`,`LOST`].includes(t.new_status));i=t?.created_at?String(t.created_at).slice(0,10):``}r&&t&&t>r||n&&i&&i<n||(!n||t&&t<n?o+=1:t>=n&&(!r||t<=r)&&(s+=1),i&&(!n||i>=n)&&(!r||i<=r)&&(c+=1),e.original_cost&&(l+=Number(e.original_cost),u+=1),e.current_holder_id&&x.get(e.current_holder_id)?d.add(x.get(e.current_holder_id).full_name):e.location_id&&b.get(e.location_id)&&d.add(b.get(e.location_id).name))});let f=o+s-c;if(o===0&&s===0&&c===0&&f===0)return;let p=a[0]?.category_id?v.get(a[0].category_id):i,m=t?t.id:On,h=t&&(t.name||t.code)||kn;E.push({code:e.code||`---`,name:e.name||`---`,categoryName:p?.name||``,groupKey:m,groupTitle:h,groupCode:t?.code||``,groupSortOrder:t?t.sort_order:null,isUngrouped:!t,trackingMode:`ITEM`,unit:e.unit||`Cái`,unitCost:u>0?l/u:null,openingQty:o,increaseQty:s,decreaseQty:c,closingQty:f,holdersText:Array.from(d).slice(0,3).join(`, `)||`Tại kho`,notes:``})})}else{if(S&&!S.has(t||``))return;let a=m.filter(t=>t.item_definition_id===e.id&&(!l||u(t.location_id))).reduce((e,t)=>e+Number(t.quantity_on_hand??0),0)+h.filter(t=>t.item_definition_id===e.id&&Number(t.quantity||0)>0&&(!l||f(t))).reduce((e,t)=>e+Number(t.quantity||0),0),o=g.filter(t=>t.item_definition_id===e.id&&!t.asset_id),s=0,c=0,p=0,y=!1;o.forEach(e=>{let t=Number(e.quantity||0),i=Math.abs(t),a=String(e.created_at||``).slice(0,10),o=0,f=0,m=0;if(!l)e.event_type===`CREATED`||e.event_type===`ALLOCATED`&&!e.old_location_id&&!e.old_holder_id?(o=i,f=i):e.event_type===`LIQUIDATED`?(o=-i,m=i):e.event_type===`STOCKTAKE_ADJUSTED`?(o=t,t>0?f=t:t<0&&(m=Math.abs(t))):o=0;else{let n=e.old_location_id&&u(e.old_location_id)||e.old_holder_id&&d(e.old_holder_id),r=e.new_location_id&&u(e.new_location_id)||e.new_holder_id&&d(e.new_holder_id);e.event_type===`STOCKTAKE_ADJUSTED`&&r?(o=t,t>0?f=t:t<0&&(m=Math.abs(t))):r&&!n?(o=i,f=i):n&&!r&&(o=-i,m=i)}n&&a<n&&(y=!0),r&&a>r?s+=o:(!n||a>=n)&&(c+=f,p+=m)});let C=Math.max(0,a-s),w=Math.max(0,C-(c-p));if(w>0&&!y&&o.length===0&&(D=!0),w===0&&c===0&&p===0&&C===0)return;let T=_.find(t=>t.register_type===`MAU_02`&&t.item_definition_id===e.id&&Number(t.unit_cost||0)>0),O=T?Number(T.unit_cost):null,k=new Set;m.filter(t=>t.item_definition_id===e.id&&Number(t.quantity_on_hand??0)>0&&(!l||u(t.location_id))).forEach(e=>{let t=b.get(e.location_id);t&&k.add(`${t.name} (${Number(e.quantity_on_hand??0)})`)}),h.filter(t=>t.item_definition_id===e.id&&Number(t.quantity||0)>0&&(!l||f(t))).forEach(e=>{let t=x.get(e.employee_id);t&&k.add(`${t.full_name} (${Number(e.quantity)})`)});let A=jn(t,v,`TOOL`);E.push({code:e.code||`---`,name:e.name||`---`,categoryName:i?.name||``,groupKey:A?A.id:On,groupTitle:A&&(A.name||A.code)||kn,groupCode:A?.code||``,groupSortOrder:A?A.sort_order:null,isUngrouped:!A,trackingMode:`BULK`,unit:e.unit||`Cái`,unitCost:O,openingQty:w,increaseQty:c,decreaseQty:p,closingQty:C,holdersText:Array.from(k).slice(0,3).join(`; `)||`Tại kho`,notes:``})}});let N=new Map;E.forEach(e=>{let t=e.groupKey||On;N.has(t)||N.set(t,{key:t,title:e.groupTitle||kn,code:e.groupCode||``,sortOrder:e.groupSortOrder??null,isUngrouped:!!e.isUngrouped,rows:[]}),N.get(t).rows.push(e)});let P=Array.from(N.values()).filter(e=>e.rows.length>0).map(e=>({...e,rows:[...e.rows].sort(Ln)})).sort(zn).map((e,t)=>({...e,alphaLabel:Vn(t)})),F=P.flatMap(e=>e.rows.map(t=>({...t,groupAlphaLabel:e.alphaLabel}))),I=F.reduce((e,t)=>({openingQty:e.openingQty+t.openingQty,increaseQty:e.increaseQty+t.increaseQty,decreaseQty:e.decreaseQty+t.decreaseQty,closingQty:e.closingQty+t.closingQty}),{openingQty:0,increaseQty:0,decreaseQty:0,closingQty:0}),L=i?y.get(i):null,R=a?y.get(a):null,ee=o?v.get(o):null,B=s||e.currentUser||null;return{fromDate:n,toDate:r,departmentId:i,departmentLabel:L?`${L.dep_code||``} ${L.name}`.trim():`Toàn Công ty`,usingDepartmentId:a,usingDepartmentLabel:R?`${R.dep_code||``} ${R.name}`.trim():`Tất cả ĐVSD`,categoryId:o,categoryLabel:ee?`${ee.code?`${ee.code} · `:``}${ee.name}`.trim():`Tất cả danh mục`,groups:P,rows:F,totals:I,missingBaselineNotice:D,preparedBy:B?.full_name||`Người dùng hệ thống`,exportedTime:Yt(),assetManagerNames:ln(p),assetManagerName:cn(p)?.full_name||``,chiefAccountant:``}},$n=(e={})=>{let t=e.fromDate?X(e.fromDate):`Từ đầu kỳ`,n=e.toDate?X(e.toDate):X(new Date().toISOString()),r=e.departmentLabel||`Toàn Công ty`,i=e.usingDepartmentLabel||`Tất cả ĐVSD`,a=e.categoryLabel||`Tất cả danh mục`,o=Array.isArray(e.groups)?e.groups.filter(e=>e?.rows?.length>0):[],s=Array.isArray(e.rows)?e.rows:[],c=e.totals||{openingQty:0,increaseQty:0,decreaseQty:0,closingQty:0},l=Z(new Date),u=e.mode===`paper`?`paper`:`digital`,d=!!e.isSamplePreview,f=e.signatures||{},p=e.preparedBy||(d?`Chuyên viên Quản lý Tài sản`:`Người dùng hệ thống`),m=e.exportedTime||Yt(),h=e.assetManagerNames||`Bộ phận Quản lý tài sản`,g=0,_=o.length>0?o.map((e,t)=>`
              <tr class="group-row">
                <td colspan="9">${q(`${Vn(t)}. ${e.title}`)} (${e.rows.length} loại)</td>
              </tr>`+e.rows.map(e=>(g+=1,`
                  <tr>
                    <td class="text-center">${g}</td>
                    <td class="mono text-center">${Y(e.code)}</td>
                    <td class="font-bold">${Y(e.name)}</td>
                    <td class="text-center">${Y(e.unit)}</td>
                    <td class="text-right mono">${Y(e.openingQty)}</td>
                    <td class="text-right mono">${Y(e.increaseQty)}</td>
                    <td class="text-right mono">${Y(e.decreaseQty)}</td>
                    <td class="text-right mono font-bold">${Y(e.closingQty)}</td>
                    <td>${Y(e.notes||``)}</td>
                  </tr>`)).join(``)).join(``):s.length>0?s.map((e,t)=>`
          <tr>
            <td class="text-center">${t+1}</td>
            <td class="mono text-center">${Y(e.code)}</td>
            <td class="font-bold">${Y(e.name)}</td>
            <td class="text-center">${Y(e.unit)}</td>
            <td class="text-right mono">${Y(e.openingQty)}</td>
            <td class="text-right mono">${Y(e.increaseQty)}</td>
            <td class="text-right mono">${Y(e.decreaseQty)}</td>
            <td class="text-right mono font-bold">${Y(e.closingQty)}</td>
            <td>${Y(e.notes||``)}</td>
          </tr>`).join(``):`<tr><td colspan="9" class="text-center italic">Không có Công cụ dụng cụ / Vật tư trong kỳ lọc</td></tr>`,v=`
    <div class="doc-title-block" style="margin:6px 0 8px;">
      <div class="doc-title-main">SỔ THEO DÕI CÔNG CỤ DỤNG CỤ</div>
      <div class="doc-title-sub">Đơn vị quản lý: ${J(r)} · Đơn vị sử dụng: ${J(i)}</div>
      <div class="doc-title-sub" style="margin-top:2px;">Danh mục: ${J(a)} · Kỳ báo cáo: Từ ngày ${J(t)} đến ngày ${J(n)}</div>
      <div class="doc-title-rule"></div>
    </div>

    ${e.missingBaselineNotice?`<div class="warn-banner">Lưu ý đối soát: Số dư đầu kỳ của một số CCDC BULK được suy ngược từ tồn hiện tại do chưa có bút toán nhập kho đầu kỳ trong sổ cái.</div>`:``}

    <table class="data-table">
      <thead>
        <tr>
          <th style="width:36px;">STT</th>
          <th style="width:12%;">Mã CCDC</th>
          <th style="width:28%;">Tên CCDC / Quy cách</th>
          <th style="width:65px;">ĐVT</th>
          <th style="width:9%;">Tồn đầu kỳ</th>
          <th style="width:9%;">Tăng trong kỳ</th>
          <th style="width:9%;">Giảm trong kỳ</th>
          <th style="width:9%;">Tồn cuối kỳ</th>
          <th style="width:16%;">Ghi chú</th>
        </tr>
      </thead>
      <tbody>
        ${_}
        <tr class="total-row">
          <td colspan="4" class="text-right">Tổng cộng (${s.length} loại công cụ dụng cụ):</td>
          <td class="text-right mono">${Y(c.openingQty)}</td>
          <td class="text-right mono">${Y(c.increaseQty)}</td>
          <td class="text-right mono">${Y(c.decreaseQty)}</td>
          <td class="text-right mono">${Y(c.closingQty)}</td>
          <td></td>
        </tr>
      </tbody>
    </table>

    <table style="width:100%;border-collapse:collapse;margin-top:14px;page-break-inside:avoid;">
      <tr>
        <td style="width:58%;vertical-align:top;padding-right:16px;font-size:11.5px;line-height:1.55;color:#1e293b;">
          <div>Danh sách Công cụ dụng cụ — Đơn vị quản lý: <span class="font-bold">${J(r)}</span> · Đơn vị sử dụng: <span class="font-bold">${J(i)}</span> · Danh mục: <span class="font-bold">${J(a)}</span>.</div>
          <div>Dữ liệu được trích xuất từ phần mềm bởi <span class="font-bold">${Y(p)}</span> vào lúc <span class="font-bold mono">${Y(m)}</span>.</div>
          <div>Chịu trách nhiệm vận hành/bảo trì phần mềm: <span class="font-bold">Bộ phận Công nghệ thông tin</span>.</div>
          <div>Chịu trách nhiệm dữ liệu phân hệ tài sản: <span class="font-bold">${Y(h)}</span>.</div>
        </td>
        <td style="width:42%;vertical-align:top;text-align:center;">
          <div class="sig-role-title">NGƯỜI LẬP BIỂU</div>
          <div class="sig-role-sub">(Ký, ghi rõ họ tên)</div>
          ${Q(f.PREPARER,u,`Người lập biểu`,{isSamplePreview:d,sampleTitle:p,color:`#0b3b8c`,compact:!0})}
          <div class="sig-name">${Y(p)}</div>
        </td>
      </tr>
    </table>
  `;return $({title:`So_Theo_Doi_CCDC`,orientation:`landscape`,docNumberLineHtml:``,headerDateHtml:`Ngày lập sổ: ${l.day}/${l.month}/${l.year}`,bodyHtml:v,footerLeftHtml:`Sổ theo dõi Công cụ dụng cụ (${t} → ${n})`})},er=e=>{if(!e)return{};if(typeof e==`string`)try{let t=JSON.parse(e);return t&&typeof t==`object`&&!Array.isArray(t)?t:{}}catch{return{}}return typeof e==`object`&&!Array.isArray(e)?e:{}},tr=(e,t)=>{let n={...er(e?.attributes),...er(e?.specifications),...er(t?.attributes),...er(t?.specifications)},r=[];return Object.entries(n).forEach(([e,t])=>{let n=String(e||``).trim();if(!n||t==null)return;let i=typeof t==`object`?JSON.stringify(t):String(t).trim();i&&r.push(`${n}: ${i}`)}),r.join(`, `)},nr=(e={},t={},n=`UNIT`)=>{let r=String(n||`UNIT`).toUpperCase()===`LOCATION`?`LOCATION`:`UNIT`,{fromDate:i=``,toDate:a=``,departmentId:o=``,usingDepartmentId:s=``,categoryId:c=``,currentUserProfile:l=null}=t,u=e.assets||[],d=e.itemDefinitions||[],f=e.categories||[],p=e.departments||[],m=e.locations||[],h=e.profiles||[],g=e.assetHistory||[],_=e.registerEntries||[],v=new Map(d.map(e=>[e.id,e])),y=new Map(f.map(e=>[e.id,e])),b=new Map(p.map(e=>[e.id,e])),x=In(p),S=new Map(m.map(e=>[e.id,e])),C=new Map(h.map(e=>[e.id,e])),w=c?k(c,f):null,T=o?re(o,p):null,E=s?re(s,p):null,D=new Map;g.forEach(e=>{e.asset_id&&(D.has(e.asset_id)||D.set(e.asset_id,[]),D.get(e.asset_id).push(e))});let O=new Map;_.filter(e=>e.asset_id&&(e.register_type===`MAU_01`||e.register_type===`MAU_02`)).forEach(e=>{O.has(e.asset_id)||O.set(e.asset_id,[]),O.get(e.asset_id).push(e)});let A=u.filter(e=>{let t=v.get(e.item_definition_id);if(t&&String(t.tracking_mode||``).toUpperCase()===`BULK`)return!1;if(T){let n=z(e,t,y,C,S,b);if(!T.has(n||``))return!1}if(E){let t=V(e,C,b);if(!E.has(t||``))return!1}return!(w&&!w.has(e.category_id||``))}),j=0,M=0,N=0,P=0,F=0,I=0,L=0,R=0,ee=0,B=new Map;A.forEach(e=>{let t=v.get(e.item_definition_id),n=e.asset_class||te(e.category_id,y)||`TOOL`,o=D.get(e.id)||[],s=O.get(e.id)||[],c=n===`FIXED_ASSET`?`MAU_01`:`MAU_02`,l=s.filter(e=>e.register_type===c),u=Jn({asset:e,logs:o,regRows:l.length>0?l:s,fromDate:i,toDate:a});if(!u)return;j+=u.openingCountDelta,M+=u.openingCostDelta,N+=u.increaseCountDelta,P+=u.increaseCostDelta,F+=u.decreaseCountDelta,I+=u.decreaseCostDelta,u.missingBaselineLog&&(ee+=1),n===`FIXED_ASSET`?L+=1:R+=1;let d=n===`FIXED_ASSET`,f=r===`UNIT`?null:jn(e.category_id,y,null),p=r===`UNIT`?d?`FIXED_ASSET`:`TOOL`:f?f.id:On;B.has(p)||(r===`UNIT`?B.set(p,{key:p,title:d?`Tài sản cố định`:`Công cụ dụng cụ`,code:d?`TSCD`:`CCDC`,sortOrder:d?1:2,isUngrouped:!1,subGroupMap:new Map}):B.set(p,{key:p,title:f&&(f.name||f.code)||kn,code:f?.code||``,sortOrder:f?f.sort_order:null,isUngrouped:!f,subGroupMap:new Map}));let m=B.get(p),h=e.category_id?y.get(e.category_id):null,g=e.location_id?S.get(e.location_id):null,_=String(e.status||``).toUpperCase()!==`IN_STOCK`&&e.current_holder_id?C.get(e.current_holder_id):null,w=V(e,C,b),T=w?b.get(w):null,E=T?`${T.dep_code?`${T.dep_code} · `:``}${T.name}`:Wn,k=g?`${g.code?`${g.code} · `:``}${g.name}`:Kn,A,z,ne=!1,re=2**53-1;r===`LOCATION`?g?(A=g.id,z=k):(A=Gn,z=Kn,ne=!0):T?(A=T.id,z=E,re=x.has(T.id)?x.get(T.id):Mn(T.sort_order)):(A=Un,z=Wn,ne=!0),m.subGroupMap.has(A)||m.subGroupMap.set(A,{key:A,title:z,isFallback:ne,deptSortIndex:re,rows:[]}),m.subGroupMap.get(A).rows.push({id:e.id,assetCode:e.asset_code||`---`,name:e.name||t?.name||`---`,specs:tr(t,e),assetClass:n,assetClassLabel:d?`TSCĐ`:`CCDC`,categoryName:h?.name||``,groupKey:p,groupTitle:m.title,subGroupKey:A,subGroupTitle:z,unitLabel:E,locationLabel:g?k:r===`UNIT`?`---`:_?.full_name||`---`,holderName:_?.full_name||`---`,locationSortName:g?.name||``,holderSortName:_?.full_name||``,itemDefSortName:t?.name||e.name||h?.name||``,commissionedSortDate:String(e.commissioned_date||e.purchased_date||u.startDate||``).slice(0,10),commissionedDateText:X(e.commissioned_date||e.purchased_date),purchaseCost:u.cost,increaseNote:u.increaseNote,decreaseNote:u.decreaseNote,statusLabel:qn[e.status]||e.status,notes:e.notes||``})});let ne=Array.from(B.values()).map(e=>{let t=Array.from(e.subGroupMap.values()).filter(e=>e.rows.length>0).map(e=>({...e,rows:[...e.rows].sort(r===`UNIT`?Rn:Ln)})).sort((e,t)=>{if(!!e.isFallback!=!!t.isFallback)return e.isFallback?1:-1;if(r===`UNIT`){let n=Number.isFinite(e.deptSortIndex)?e.deptSortIndex:2**53-1,r=Number.isFinite(t.deptSortIndex)?t.deptSortIndex:2**53-1;if(n!==r)return n-r}return Nn(e.title,t.title)}).map((e,t)=>({...e,romanLabel:Hn(t+1)})),n=t.reduce((e,t)=>e+t.rows.length,0);return{key:e.key,title:e.title,code:e.code,sortOrder:e.sortOrder,isUngrouped:e.isUngrouped,totalCount:n,subGroups:t}}).filter(e=>e.totalCount>0).sort(zn).map((e,t)=>({...e,alphaLabel:Vn(t)})),ie=j+N-F,H=M+P-I,ae=o?b.get(o):null,oe=s?b.get(s):null,se=c?y.get(c):null,ce=l||e.currentUser||null;return{groupByMode:r,fromDate:i,toDate:a,departmentId:o,departmentLabel:ae?`${ae.dep_code||``} ${ae.name}`.trim():`Toàn Công ty`,usingDepartmentId:s,usingDepartmentLabel:oe?`${oe.dep_code||``} ${oe.name}`.trim():`Tất cả ĐVSD`,categoryId:c,categoryLabel:se?`${se.code?`${se.code} · `:``}${se.name}`.trim():`Tất cả danh mục`,groups:ne,summary:{openingCount:j,openingCost:M,increaseCount:N,increaseCost:P,decreaseCount:F,decreaseCost:I,closingCount:ie,closingCost:H,fixedCount:L,toolCount:R,totalRows:L+R,missingBaselineLogCount:ee},preparedBy:ce?.full_name||`Người dùng hệ thống`,exportedTime:Yt(),assetManagerNames:ln(h),chiefAccountant:``,directorName:sn(h)?.full_name||``}},rr=(e={},t=null)=>{let n=(String(t||e.groupByMode||`UNIT`).toUpperCase()===`LOCATION`?`LOCATION`:`UNIT`)==`LOCATION`,r=e.fromDate?X(e.fromDate):`Từ đầu kỳ`,i=e.toDate?X(e.toDate):X(new Date().toISOString()),a=e.departmentLabel||`Toàn Công ty`,o=e.usingDepartmentLabel||`Tất cả ĐVSD`,s=e.categoryLabel||`Tất cả danh mục`,c=Array.isArray(e.groups)?e.groups:[],l=e.summary||{openingCount:0,openingCost:0,increaseCount:0,increaseCost:0,decreaseCount:0,decreaseCost:0,closingCount:0,closingCost:0,fixedCount:0,toolCount:0,totalRows:0,missingBaselineLogCount:0},u=Z(new Date),d=e.mode===`paper`?`paper`:`digital`,f=!!e.isSamplePreview,p=e.signatures||{},m=e.preparedBy||(f?`Chuyên viên Quản lý Tài sản`:`Người dùng hệ thống`),h=e.exportedTime||Yt(),g=e.assetManagerNames||`Bộ phận Quản lý tài sản`,_=n?`SỔ THEO DÕI TÀI SẢN ĐỊNH DANH CÁ THỂ (THEO KHO / VỊ TRÍ)`:`SỔ THEO DÕI TÀI SẢN ĐỊNH DANH CÁ THỂ (THEO ĐƠN VỊ SỬ DỤNG)`,v=n?`Đơn vị đang sử dụng`:`Kho / Vị trí sử dụng`,y=n?`So_TS_Ca_The_Theo_Vi_Tri`:`So_TS_Ca_The_Theo_DVSD`,b=n?9:10,x=0,S=c.map(e=>({...e,subGroups:(Array.isArray(e.subGroups)?e.subGroups:[]).filter(e=>e?.rows?.length>0)})).filter(e=>e.subGroups.length>0).map((e,t)=>{let r=Vn(t),i=e.subGroups.reduce((e,t)=>e+t.rows.length,0);return`
        <tr class="group-row">
          <td colspan="${b}">${q(`${r}. ${e.title}`)} (${i} tài sản)</td>
        </tr>`+e.subGroups.map((e,t)=>{let r=Hn(t+1);return`
            <tr class="subgroup-row">
              <td colspan="${b}">${q(`${r}. ${e.title}`)} (${e.rows.length} tài sản)</td>
            </tr>`+e.rows.map(e=>{x+=1;let t=n?e.unitLabel:e.locationLabel,r=n?``:`<td>${Y(e.holderName||`---`)}</td>`;return`
                <tr>
                  <td class="text-center">${x}</td>
                  <td class="mono text-center">${Y(e.assetCode)}</td>
                  <td class="font-bold">${Y(e.name)}</td>
                  <td style="font-size:10.5px;">${Y(e.specs||`---`)}</td>
                  <td class="text-center">${Y(e.assetClassLabel||(e.assetClass===`FIXED_ASSET`?`TSCĐ`:`CCDC`))}</td>
                  <td>${Y(t||`---`)}</td>
                  ${r}
                  <td class="text-center">${Y(e.commissionedDateText)}</td>
                  <td class="text-right mono">${Y(Ut(e.purchaseCost))}</td>
                  <td>${Y(e.statusLabel)}</td>
                </tr>`}).join(``)}).join(``)}).join(``),C=`
    <div class="doc-title-block" style="margin:6px 0 8px;">
      <div class="doc-title-main">${_}</div>
      <div class="doc-title-sub">Đơn vị quản lý: ${J(a)} · Đơn vị sử dụng: ${J(o)}</div>
      <div class="doc-title-sub" style="margin-top:2px;">Danh mục: ${J(s)} · Kỳ báo cáo: Từ ngày ${J(r)} đến ngày ${J(i)}</div>
      <div class="doc-title-rule"></div>
    </div>

    ${l.missingBaselineLogCount>0?`<div class="warn-banner">Lưu ý đối soát: Có ${l.missingBaselineLogCount} tài sản khởi tạo trực tiếp chưa có bút toán lịch sử phát sinh trước đó; ngày đưa vào sử dụng được lấy theo ngày ĐVSD / ngày mua trên thẻ tài sản.</div>`:``}

    <table class="data-table">
      <thead>
        <tr>
          <th style="width:32px;">STT</th>
          <th style="width:${n?`10%`:`9%`};">Số kiểm kê / Mã TS</th>
          <th style="width:${n?`19%`:`17%`};">Tên tài sản</th>
          <th style="width:${n?`19%`:`16%`};">Thông số kỹ thuật</th>
          <th style="width:5%;">Loại</th>
          <th style="width:${n?`14%`:`13%`};">${v}</th>
          ${n?``:`<th style="width:12%;">Người sử dụng trực tiếp</th>`}
          <th style="width:${n?`9%`:`8%`};">Ngày ĐVSD</th>
          <th style="width:${n?`11%`:`10%`};">Nguyên giá (VNĐ)</th>
          <th style="width:${n?`9%`:`8%`};">Tình trạng</th>
        </tr>
      </thead>
      <tbody>
        ${S||`<tr><td colspan="${b}" class="text-center italic">Không có tài sản định danh cá thể phát sinh trong kỳ lọc</td></tr>`}
        <tr class="total-row">
          <td colspan="${b-2}" class="text-right">Tổng hợp (${l.fixedCount||0} TSCĐ · ${l.toolCount||0} CCDC cá thể | Đầu kỳ: ${l.openingCount} · Tăng: +${l.increaseCount} · Giảm: -${l.decreaseCount} · Cuối kỳ: ${l.closingCount}):</td>
          <td class="text-right mono">${Y(Ut(l.closingCost))}</td>
          <td class="text-center">VNĐ</td>
        </tr>
      </tbody>
    </table>

    <table style="width:100%;border-collapse:collapse;margin-top:14px;page-break-inside:avoid;">
      <tr>
        <td style="width:58%;vertical-align:top;padding-right:16px;font-size:11.5px;line-height:1.55;color:#1e293b;">
          <div>Danh sách tài sản định danh cá thể (${n?`phân nhóm theo Kho / Vị trí`:`phân nhóm theo Đơn vị sử dụng`}) — Đơn vị quản lý: <span class="font-bold">${J(a)}</span> · Đơn vị sử dụng: <span class="font-bold">${J(o)}</span> · Danh mục: <span class="font-bold">${J(s)}</span>.</div>
          <div>Dữ liệu được trích xuất từ phần mềm bởi <span class="font-bold">${Y(m)}</span> vào lúc <span class="font-bold mono">${Y(h)}</span>.</div>
          <div>Chịu trách nhiệm vận hành/bảo trì phần mềm: <span class="font-bold">Bộ phận Công nghệ thông tin</span>.</div>
          <div>Chịu trách nhiệm dữ liệu phân hệ tài sản: <span class="font-bold">${Y(g)}</span>.</div>
        </td>
        <td style="width:42%;vertical-align:top;text-align:center;">
          <div class="sig-role-title">NGƯỜI LẬP BIỂU</div>
          <div class="sig-role-sub">(Ký, ghi rõ họ tên)</div>
          ${Q(p.PREPARER,d,`Người lập biểu`,{isSamplePreview:f,sampleTitle:m,color:`#0b3b8c`,compact:!0})}
          <div class="sig-name">${Y(m)}</div>
        </td>
      </tr>
    </table>
  `;return $({title:y,orientation:`landscape`,docNumberLineHtml:``,headerDateHtml:`Ngày lập sổ: ${u.day}/${u.month}/${u.year}`,bodyHtml:C,footerLeftHtml:`${n?`Sổ theo dõi tài sản định danh cá thể (theo Kho / Vị trí)`:`Sổ theo dõi tài sản định danh cá thể (theo ĐVSD)`} (${r} → ${i})`})},ir=(e,t={},n={})=>{if(!e)return null;let{fromDate:r=``,toDate:i=``}=n,a=t.profiles||[],o=t.departments||[],s=t.locations||[],c=t.categories||[],l=t.itemDefinitions||[],u=t.assetHistory||[],d=t.maintenanceTickets||[],f=new Map(a.map(e=>[e.id,e])),g=new Map(o.map(e=>[e.id,e])),_=new Map(s.map(e=>[e.id,e])),v=new Map(c.map(e=>[e.id,e])),y=new Map(l.map(e=>[e.id,e])).get(e.item_definition_id),b=e.category_id||y?.default_category_id||y?.default_fixed_category_id||y?.default_tool_category_id||null,S=b?v.get(b):null,w=e.location_id?_.get(e.location_id):null,T=e.current_holder_id?f.get(e.current_holder_id):null,E=V(e,f,g),D=E?g.get(E):null,O=e=>{if(!r&&!i)return!0;let t=e?String(e).slice(0,10):``;return!t||!(r&&t<r||i&&t>i)},k=u.filter(t=>t.asset_id===e.id&&O(t.created_at)).sort((e,t)=>new Date(e.created_at)-new Date(t.created_at)).map(e=>({dateText:X(e.created_at),action:m(e.event_type),fromTo:[e.old_holder_id?f.get(e.old_holder_id)?.full_name:``,e.new_holder_id?f.get(e.new_holder_id)?.full_name:``].filter(Boolean).join(` → `)||_.get(e.new_location_id||e.old_location_id)?.name||`---`,statusChange:`${e.old_status||``} → ${e.new_status||``}`,notes:e.notes||``})),A=d.filter(t=>t.asset_id===e.id&&O(t.reported_at||t.created_at)).sort((e,t)=>new Date(t.reported_at||t.created_at)-new Date(e.reported_at||e.created_at)).map(e=>{let t=h[e.maintenance_type]||e.maintenance_type||`Bảo trì`,n=x[e.inspection_conclusion]?.short||``,r=p[e.status]?.label||e.status;return{code:e.code,dateText:X(e.completed_at||e.reported_at||e.created_at),maintTypeLabel:t,summary:[e.symptom_description,e.resolution_summary].filter(Boolean).join(` → `)||`---`,conclusionLabel:n||r,cost:Number(e.subtotal_amount||0)+Number(e.tax_amount||0),status:r}}),j=C(e,y);return{assetId:e.id,fromDate:r,toDate:i,assetCode:e.asset_code||`---`,serialNumber:e.serial_number||`---`,name:e.name||y?.name||`---`,categoryName:S?.name||`Tài sản cố định / CCDC`,unitName:D?`${D.dep_code||``} · ${D.name}`.trim():w?.name||`Công ty`,locationName:w?.name||`---`,holderName:T?`${T.full_name} (${T.employee_code||``})`:`Tại kho`,purchasedDateText:X(e.purchased_date),commissionedDateText:X(e.commissioned_date),purchaseCost:e.original_cost,specs:en(y,e),usagePurpose:e.usage_purpose||`Phục vụ hoạt động SXKD của Công ty`,maintenancePolicyLabel:j.label,lastInspectedDateText:e.last_inspected_date?X(e.last_inspected_date):`---`,nextMaintenanceDateText:j.policy===`NONE`?`Không áp dụng`:e.next_maintenance_date?X(e.next_maintenance_date):`Chưa đặt lịch`,status:e.status,disposedDateText:e.disposed_date?X(e.disposed_date):``,disposalReason:e.disposal_reason||``,histories:k,tickets:A,assetManagerName:cn(a)?.full_name||``}},ar=(e={})=>{let t=Z(new Date),n=e.mode===`paper`?`paper`:`digital`,r=!!e.isSamplePreview,i=e.signatures||{},a=Array.isArray(e.histories)?e.histories:[],o=Array.isArray(e.tickets)?e.tickets:[],s=e.fromDate||e.toDate?` · Giai đoạn: ${J(e.fromDate?X(e.fromDate):`Đầu kỳ`)} → ${J(e.toDate?X(e.toDate):`Hiện tại`)}`:``,c=e.chiefAccountantName||(r?`Kế toán viên Tài chính kế toán`:``),l=e.assetManagerName||(r?`Chuyên viên Quản lý Tài sản`:``),u=`
    <div class="doc-title-block">
      <div class="doc-title-main">THẺ TÀI SẢN CỐ ĐỊNH / CÔNG CỤ DỤNG CỤ</div>
      <div class="doc-title-sub">Mã quản lý/Số kiểm kê: ${Y(e.assetCode||`---`,`mono`)}${s}</div>
      <div class="doc-title-rule"></div>
    </div>

    <table class="data-table">
      <tr>
        <td style="width:28%;font-weight:700;background:#f8fafc;">Tên tài sản cố định / CCDC</td>
        <td colspan="3" class="font-bold">${Y(e.name||`---`)}</td>
      </tr>
      <tr>
        <td style="font-weight:700;background:#f8fafc;">Mã quản lý / Số Serial</td>
        <td style="width:28%;" class="mono">${Y(e.assetCode||`---`)} / ${Y(e.serialNumber||`---`)}</td>
        <td style="width:20%;font-weight:700;background:#f8fafc;">Nhóm tài sản</td>
        <td>${Y(e.categoryName||`---`)}</td>
      </tr>
      <tr>
        <td style="font-weight:700;background:#f8fafc;">Ngày mua</td>
        <td>${Y(e.purchasedDateText||`Không rõ`)}</td>
        <td style="font-weight:700;background:#f8fafc;">Ngày đưa vào sử dụng</td>
        <td>${Y(e.commissionedDateText||`Không rõ`)}</td>
      </tr>
      <tr>
        <td style="font-weight:700;background:#f8fafc;">Nguyên giá</td>
        <td class="mono">${Y(Ut(e.purchaseCost,` VNĐ`))}</td>
        <td style="font-weight:700;background:#f8fafc;">Trạng thái hiện tại</td>
        <td class="font-bold">${Y(qn[e.status]||e.status||`---`)}</td>
      </tr>
      <tr>
        <td style="font-weight:700;background:#f8fafc;">Đơn vị / Vị trí đặt</td>
        <td>${Y(e.unitName||`---`)} (${Y(e.locationName||`---`)})</td>
        <td style="font-weight:700;background:#f8fafc;">Người đang giữ</td>
        <td>${Y(e.holderName||`Tại kho`)}</td>
      </tr>
      <tr>
        <td style="font-weight:700;background:#f8fafc;">Mô tả/Thông số kỹ thuật</td>
        <td colspan="3">${Y(e.specs||`---`)}</td>
      </tr>
      <tr>
        <td style="font-weight:700;background:#f8fafc;">Mục đích sử dụng</td>
        <td colspan="3">${Y(e.usagePurpose||`Phục vụ hoạt động SXKD của Công ty`)}</td>
      </tr>
      <tr>
        <td style="font-weight:700;background:#f8fafc;">Chế độ bảo dưỡng / BT</td>
        <td>${Y(e.maintenancePolicyLabel||`---`)}</td>
        <td style="font-weight:700;background:#f8fafc;">KT gần nhất / Kỳ tới</td>
        <td>${Y(e.lastInspectedDateText||`---`)} · <span class="font-bold">${Y(e.nextMaintenanceDateText||`---`)}</span></td>
      </tr>
      ${e.disposedDateText&&e.disposedDateText!==`Không rõ`?`<tr><td style="font-weight:700;background:#f8fafc;">Ghi giảm / Thanh lý</td><td colspan="3">Ngày ${Y(e.disposedDateText)} — ${Y(e.disposalReason||`---`)}</td></tr>`:``}
    </table>

    <div class="section-heading">I. QUÁ TRÌNH LUÂN CHUYỂN &amp; BIẾN ĐỘNG TÀI SẢN</div>
    <table class="data-table">
      <thead>
        <tr>
          <th style="width:90px;">Ngày</th>
          <th style="width:120px;">Nghiệp vụ</th>
          <th style="width:28%;">Điều chuyển / Vị trí</th>
          <th style="width:130px;">Trạng thái</th>
          <th>Ghi chú</th>
        </tr>
      </thead>
      <tbody>
        ${a.length>0?a.map(e=>`
                <tr>
                  <td class="text-center">${Y(e.dateText)}</td>
                  <td class="text-center">${Y(e.action)}</td>
                  <td>${Y(e.fromTo)}</td>
                  <td class="text-center">${Y(e.statusChange)}</td>
                  <td>${Y(e.notes||`---`)}</td>
                </tr>`).join(``):`<tr><td colspan="5" class="text-center italic">Chưa có biến động luân chuyển được ghi nhận</td></tr>`}
      </tbody>
    </table>

    <div class="section-heading">II. LỊCH SỬ BẢO DƯỠNG, SỬA CHỮA &amp; KIỂM TRA</div>
    <table class="data-table">
      <thead>
        <tr>
          <th style="width:110px;">Mã phiếu</th>
          <th style="width:86px;">Ngày</th>
          <th style="width:120px;">Loại công việc</th>
          <th>Nội dung kiểm tra / sửa chữa &amp; Kết quả</th>
          <th style="width:100px;">Chi phí (VNĐ)</th>
          <th style="width:110px;">Kết luận / TT</th>
        </tr>
      </thead>
      <tbody>
        ${o.length>0?o.map(e=>`
                <tr>
                  <td class="mono text-center">${Y(e.code)}</td>
                  <td class="text-center">${Y(e.dateText)}</td>
                  <td>${Y(e.maintTypeLabel||`---`)}</td>
                  <td>${Y(e.summary)}</td>
                  <td class="text-right mono">${Y(Ht(e.cost))}</td>
                  <td class="text-center">${Y(e.conclusionLabel||e.status)}</td>
                </tr>`).join(``):`<tr><td colspan="6" class="text-center italic">Chưa phát sinh phiếu bảo dưỡng / sửa chữa</td></tr>`}
      </tbody>
    </table>

    <table class="sig-table">
      <tr>
        <td style="width:50%;">
          <div class="sig-role-title">KẾ TOÁN TÀI SẢN</div>
          <div class="sig-role-sub">(Ký, ghi rõ họ tên)</div>
          ${Q(i.ACCOUNTANT,n,`Kế toán Tài sản`,{isSamplePreview:r,sampleTitle:c||`Kế toán Tài sản`,color:`#0f766e`})}
          <div class="sig-name">${Y(c||`........................`)}</div>
        </td>
        <td style="width:50%;">
          <div class="sig-role-title">QUẢN LÝ TÀI SẢN</div>
          <div class="sig-role-sub">(Ký, ghi rõ họ tên)</div>
          ${Q(i.ASSET_MANAGER,n,`Quản lý Tài sản`,{isSamplePreview:r,sampleTitle:l||`Quản lý Tài sản`,color:`#0b3b8c`})}
          <div class="sig-name">${Y(l||`........................`)}</div>
        </td>
      </tr>
    </table>
  `;return $({title:`The_TSCD_CCDC_${e.assetCode||`preview`}`,docNumberLineHtml:`Thẻ TSCĐ/CCDC · Mã: ${Y(e.assetCode||`---`,`mono`)}`,headerDateHtml:`Hà Nội, ngày ${t.day} tháng ${t.month} năm ${t.year}`,bodyHtml:u,footerLeftHtml:`Thẻ Tài sản cố định / Công cụ dụng cụ (${e.assetCode||`---`})`})},or=(e,t={})=>{if(!e)return{};let n=t.profiles||[],r=t.departments||[],i=t.locations||[],a=t.categories||[],o=t.itemDefinitions||[],s=new Map(n.map(e=>[e.id,e])),c=new Map(r.map(e=>[e.id,e])),l=new Map(i.map(e=>[e.id,e])),u=new Map(a.map(e=>[e.id,e])),d=new Map(o.map(e=>[e.id,e])),f=d.get(e.item_definition_id),p=Yn(e,s,l,u,d,c),m=p?c.get(p):null,h=e.location_id?l.get(e.location_id):null,g=sn(n),_=cn(n),v=on(m,n,s),y=new Date().getFullYear(),b={assetCode:e.asset_code||`---`,name:e.name||f?.name||`---`,unit:f?.unit||`Cái`,quantity:1,commissionedDateText:X(e.commissioned_date||e.purchased_date),purchaseCost:e.original_cost,specs:en(f,e),disposalReason:e.disposal_reason||`Hư hỏng không còn khả năng sửa chữa / Hết nhu cầu sử dụng`,disposedDateText:X(e.disposed_date||new Date().toISOString()),unitName:m?.name||h?.name||`Kho / Đơn vị`},x={docDate:e.disposed_date||new Date().toISOString(),councilDecisionNumber:`..../${y}/QĐ-HĐTL/HEM EMM`,disposalMinutesCode:`BBTL-${e.asset_code||`TSCD`}`,disposalDecisionNumber:`..../${y}/QĐ-TL/HEM EMM`,toolRequestCode:`ĐNTL-${e.asset_code||`CCDC`}`,proposingUnit:m?.name||`Bộ phận Quản lý tài sản`,proposerName:v?.full_name||_?.full_name||`---`,directorName:g?.full_name||``,assetManagerName:_?.full_name||``,items:[b],disposalReason:b.disposalReason,disposalDocumentUrl:e.disposal_document_url||``};return{disposalCouncilData:x,disposalMinutesData:x,disposalDecisionData:x,toolDisposalRequestData:x}},sr=(e={})=>{let t=Z(e.docDate),n=e.councilDecisionNumber||`..../${t.year}/QĐ-HĐTL/HEM EMM`,r=Array.isArray(e.items)&&e.items.length>0?e.items:[],i=e.mode===`paper`?`paper`:`digital`,a=!!e.isSamplePreview,o=e.signatures||{},s=e.directorName||(a?`Tổng Giám đốc`:``),c=`
    <div class="doc-title-block">
      <div class="doc-title-main">QUYẾT ĐỊNH</div>
      <div class="doc-title-sub">Về việc thành lập Hội đồng thanh lý tài sản cố định</div>
      <div class="doc-title-rule"></div>
    </div>

    <div class="text-center font-bold" style="margin:8px 0 10px;line-height:1.4;">
      TỔNG GIÁM ĐỐC<br/>${Rt}
    </div>

    <div class="para para-indent italic">Căn cứ Luật Doanh nghiệp và Điều lệ ${zt};</div>
    <div class="para para-indent italic">Căn cứ Quy định quản lý, sử dụng tài sản cố định và công cụ dụng cụ hiện hành của Công ty;</div>
    <div class="para para-indent italic">Xét đề nghị của ${Y(e.proposingUnit||`Phòng Hành chính nhân sự`)} về việc thanh lý tài sản cố định không còn sử dụng được;</div>

    <div class="text-center font-bold" style="font-size:14px;margin:10px 0 8px;">QUYẾT ĐỊNH:</div>

    <div class="para para-indent">
      <span class="font-bold">Điều 1.</span> Thành lập Hội đồng thanh lý tài sản cố định của ${zt} gồm các Ông/Bà giữ chức vụ sau:
    </div>
    <table class="data-table">
      <thead>
        <tr>
          <th style="width:40px;">STT</th>
          <th>Đại diện / Chức vụ</th>
          <th style="width:32%;">Đơn vị trực thuộc</th>
          <th style="width:26%;">Nhiệm vụ trong Hội đồng</th>
        </tr>
      </thead>
      <tbody>
        <tr><td class="text-center">1</td><td class="font-bold">${J(s||`Phó Tổng Giám đốc`)}</td><td>Ban Điều hành</td><td>Chủ tịch Hội đồng</td></tr>
        <tr><td class="text-center">2</td><td>Trưởng phòng Tài chính kế toán</td><td>Phòng Tài chính kế toán</td><td>Ủy viên thường trực</td></tr>
        <tr><td class="text-center">3</td><td>${Y(e.assetManagerName||`Chuyên viên Quản lý Tài sản`)}</td><td>Phòng Hành chính nhân sự</td><td>Ủy viên / Thư ký</td></tr>
        <tr><td class="text-center">4</td><td>${Y(e.proposerName||`Trưởng đơn vị đề nghị`)}</td><td>${Y(e.proposingUnit||`Đơn vị sử dụng`)}</td><td>Ủy viên</td></tr>
      </tbody>
    </table>

    <div class="para para-indent">
      <span class="font-bold">Điều 2.</span> Hội đồng có nhiệm vụ kiểm tra thực tế, đánh giá tình trạng kỹ thuật và tổ chức thực hiện các thủ tục thanh lý đối với danh mục tài sản dưới đây:
    </div>
    <table class="data-table">
      <thead>
        <tr>
          <th style="width:34px;">STT</th>
          <th style="width:16%;">Số kiểm kê</th>
          <th style="width:28%;">Tên TSCĐ</th>
          <th style="width:13%;">Ngày ĐVSD</th>
          <th style="width:15%;">Nguyên giá (VNĐ)</th>
          <th>Lý do đề nghị thanh lý</th>
        </tr>
      </thead>
      <tbody>
        ${r.length>0?r.map((t,n)=>`
                <tr>
                  <td class="text-center">${n+1}</td>
                  <td class="mono text-center">${Y(t.assetCode||`---`)}</td>
                  <td class="font-bold">${Y(t.name||`---`)}</td>
                  <td class="text-center">${Y(t.commissionedDateText||`Không rõ`)}</td>
                  <td class="text-right mono">${Y(Ut(t.purchaseCost))}</td>
                  <td>${J(t.disposalReason||e.disposalReason||`---`)}</td>
                </tr>`).join(``):`<tr><td colspan="6" class="text-center italic">Theo danh mục đính kèm</td></tr>`}
      </tbody>
    </table>

    <div class="para para-indent">
      <span class="font-bold">Điều 3.</span> Quyết định này có hiệu lực kể từ ngày ký. Hội đồng tự giải thể sau khi hoàn thành nhiệm vụ. Các Ông/Bà có chức vụ tại Điều 1 và Trưởng các đơn vị liên quan chịu trách nhiệm thi hành Quyết định này./.
    </div>

    <table style="width:100%;border-collapse:collapse;margin-top:16px;">
      <tr>
        <td style="width:48%;vertical-align:top;font-size:11.5px;">
          <div class="font-bold italic" style="text-decoration:underline;">Nơi nhận:</div>
          <div>- Như Điều 3;</div>
          <div>- Lưu: Văn thư, Phòng TCKT, Phòng HCNS.</div>
        </td>
        <td style="width:52%;text-align:center;">
          <div class="font-bold">TỔNG GIÁM ĐỐC</div>
          <div class="italic" style="font-size:11px;">(Ký, ghi rõ họ tên và đóng dấu)</div>
          ${Q(o.DIRECTOR,i,`Tổng Giám đốc`,{isSamplePreview:a,sampleTitle:s||`Tổng Giám đốc`,color:`#0b3b8c`})}
          <div class="font-bold">${Y(s||`........................`)}</div>
        </td>
      </tr>
    </table>
  `;return $({title:`QD_Thanh_lap_HD_Thanh_ly_${n}`,docNumberLineHtml:`Số: ${J(n,`font-bold`)}`,headerDateHtml:`Hà Nội, ngày ${t.day} tháng ${t.month} năm ${t.year}`,bodyHtml:c,footerLeftHtml:`Quyết định thành lập Hội đồng thanh lý Tài sản cố định`})},cr=(e={})=>{let t=Z(e.docDate),n=e.disposalMinutesCode||`BBTL-${t.year}${t.month}${t.day}`,r=Array.isArray(e.items)&&e.items.length>0?e.items:[],i=e.mode===`paper`?`paper`:`digital`,a=!!e.isSamplePreview,o=e.signatures||{},s=e.directorName||(a?`Phó Tổng Giám đốc`:``),c=e.chiefAccountantName||(a?`Trưởng phòng Tài chính kế toán`:``),l=e.assetManagerName||(a?`Chuyên viên Quản lý Tài sản`:``),u=e.proposerName||(a?`Quản đốc Xưởng / Trưởng đơn vị`:``),d=`
    <div class="doc-title-block">
      <div class="doc-title-main">BIÊN BẢN THANH LÝ TÀI SẢN CỐ ĐỊNH</div>
      <div class="doc-title-sub">Số: ${Y(n,`mono`)}</div>
      <div class="doc-title-rule"></div>
    </div>

    <div class="para para-indent">
      Căn cứ Quyết định số ${J(e.councilDecisionNumber||`..../QĐ-HĐTL`)} về việc thành lập Hội đồng thanh lý tài sản cố định;
    </div>
    <div class="para para-indent">
      Hôm nay, ngày ${t.day} tháng ${t.month} năm ${t.year}, tại ${zt}, Hội đồng thanh lý tài sản cố định đã tiến hành kiểm tra, đánh giá và lập Biên bản thanh lý tài sản cố định như sau:
    </div>

    <div class="section-heading">I. DANH MỤC TÀI SẢN CỐ ĐỊNH THANH LÝ</div>
    <table class="data-table">
      <thead>
        <tr>
          <th style="width:34px;">STT</th>
          <th style="width:15%;">Số kiểm kê</th>
          <th style="width:24%;">Tên tài sản cố định</th>
          <th style="width:12%;">Ngày ĐVSD</th>
          <th style="width:14%;">Nguyên giá (VNĐ)</th>
          <th>Thông số &amp; Hiện trạng / Lý do thanh lý</th>
        </tr>
      </thead>
      <tbody>
        ${r.length>0?r.map((t,n)=>`
                <tr>
                  <td class="text-center">${n+1}</td>
                  <td class="mono text-center">${Y(t.assetCode||`---`)}</td>
                  <td class="font-bold">${Y(t.name||`---`)}</td>
                  <td class="text-center">${Y(t.commissionedDateText||`Không rõ`)}</td>
                  <td class="text-right mono">${Y(Ut(t.purchaseCost))}</td>
                  <td>${Y(t.specs||``)}<br/><span class="font-bold">Lý do:</span> ${J(t.disposalReason||e.disposalReason||`---`)}</td>
                </tr>`).join(``):`<tr><td colspan="6" class="text-center italic">Chưa có tài sản thanh lý</td></tr>`}
      </tbody>
    </table>

    <div class="section-heading">II. KẾT LUẬN CỦA HỘI ĐỒNG THANH LÝ</div>
    <div class="para para-indent">
      Tài sản nêu trên không còn đủ điều kiện kỹ thuật tiếp tục sử dụng / hiệu quả sử dụng thấp. Hội đồng thống nhất đề nghị Tổng Giám đốc phê duyệt Quyết định thanh lý và giao Phòng Tài chính kế toán, Phòng Hành chính nhân sự thực hiện ghi giảm trên sổ sách, thu hồi phế liệu (nếu có) theo quy định của Công ty./.
    </div>

    ${`<table class="sig-table"><tr>${yt([{roleKey:`CHAIRMAN`,title:`CHỦ TỊCH HỘI ĐỒNG`,subtitle:`(Ký, ghi rõ họ tên)`,expectedName:s||`........................`,sigData:o.CHAIRMAN||null,color:`#0b3b8c`},{roleKey:`ACCOUNTANT`,title:`PHÒNG TCKT`,subtitle:`(Ký, ghi rõ họ tên)`,expectedName:c||`........................`,sigData:o.ACCOUNTANT||null,color:`#0f766e`},{roleKey:`ASSET_MANAGER`,title:`QUẢN LÝ TÀI SẢN`,subtitle:`(Ký, ghi rõ họ tên)`,expectedName:l||`........................`,sigData:o.ASSET_MANAGER||null,color:`#1d4ed8`},{roleKey:`USING_DEPT`,title:`ĐƠN VỊ SỬ DỤNG`,subtitle:`(Ký, ghi rõ họ tên)`,expectedName:u||`........................`,sigData:o.USING_DEPT||null,color:`#7c2d12`}]).map(t=>`
        <td style="width:25%;">
          <div class="sig-role-title">${q(t.title)}</div>
          <div class="sig-role-sub">${q(t.subtitle)}</div>
          ${Q(t.sigData,i,t.title,{isSamplePreview:a,sampleTitle:pn(t.sigData,t.expectedName),color:t.color})}
          <div class="sig-name">${Y(pn(t.sigData,t.expectedName))}</div>
          ${mn(t.sigData,``,i,{isSamplePreview:a,sampleTime:e.sampleSignedAt})}
        </td>`).join(``)}</tr></table>`}
  `;return $({title:`Bien_ban_thanh_ly_TSCD_${n}`,docNumberLineHtml:`Số: ${Y(n,`mono`)}`,headerDateHtml:`Hà Nội, ngày ${t.day} tháng ${t.month} năm ${t.year}`,bodyHtml:d,footerLeftHtml:`Biên bản thanh lý Tài sản cố định (${n})`})},lr=(e={})=>{let t=Z(e.docDate),n=e.disposalDecisionNumber||`..../${t.year}/QĐ-TL/HEM EMM`,r=Array.isArray(e.items)&&e.items.length>0?e.items:[],i=e.mode===`paper`?`paper`:`digital`,a=!!e.isSamplePreview,o=e.signatures||{},s=e.directorName||(a?`Tổng Giám đốc`:``),c=`
    <div class="doc-title-block">
      <div class="doc-title-main">QUYẾT ĐỊNH</div>
      <div class="doc-title-sub">Về việc thanh lý tài sản cố định</div>
      <div class="doc-title-rule"></div>
    </div>

    <div class="text-center font-bold" style="margin:8px 0 10px;line-height:1.4;">
      TỔNG GIÁM ĐỐC<br/>${Rt}
    </div>

    <div class="para para-indent italic">Căn cứ Điều lệ ${zt} và Quy định quản lý, sử dụng TSCĐ và CCDC hiện hành;</div>
    ${e.linkedTicketCode?`<div class="para para-indent italic">Căn cứ Phiếu báo hỏng / Biên bản kiểm tra kỹ thuật số ${Y(e.linkedTicketCode,`mono`)};</div>`:``}
    ${e.linkedStocktakeCode?`<div class="para para-indent italic">Căn cứ Biên bản kiểm kê và đề nghị xử lý tài sản thuộc đợt kiểm kê ${Y(e.linkedStocktakeCode,`mono`)};</div>`:``}
    ${e.proposalCode?`<div class="para para-indent italic">Căn cứ Tờ trình / Đề xuất thanh lý tài sản cố định số ${Y(e.proposalCode,`mono`)};</div>`:``}
    ${e.hasCouncilDecision?`<div class="para para-indent italic">Căn cứ Quyết định thành lập Hội đồng thanh lý tài sản cố định số ${Y(e.councilDecisionRef||e.councilDecisionNumber||`..../QĐ-HĐTL`,`mono`)} (Mẫu 05);</div>`:``}
    <div class="para para-indent italic">Căn cứ Biên bản họp / thanh lý tài sản cố định số ${Y(e.councilMinutesRef||e.disposalMinutesCode||`..../BBTL`,`mono`)}${e.councilMinutesRef?``:` ngày ${t.day}/${t.month}/${t.year}`} của Hội đồng thanh lý TSCĐ;</div>

    <div class="text-center font-bold" style="font-size:14px;margin:10px 0 8px;">QUYẾT ĐỊNH:</div>

    <div class="para para-indent">
      <span class="font-bold">Điều 1.</span> Phê duyệt thanh lý và ghi giảm tài sản cố định khỏi sổ theo dõi của Công ty theo danh mục sau:
    </div>
    <table class="data-table">
      <thead>
        <tr>
          <th style="width:34px;">STT</th>
          <th style="width:16%;">Số kiểm kê</th>
          <th style="width:28%;">Tên tài sản cố định</th>
          <th style="width:13%;">Ngày ĐVSD</th>
          <th style="width:15%;">Nguyên giá (VNĐ)</th>
          <th>Lý do thanh lý</th>
        </tr>
      </thead>
      <tbody>
        ${r.length>0?r.map((t,n)=>`
                <tr>
                  <td class="text-center">${n+1}</td>
                  <td class="mono text-center">${Y(t.assetCode||`---`)}</td>
                  <td class="font-bold">${Y(t.name||`---`)}</td>
                  <td class="text-center">${Y(t.commissionedDateText||`Không rõ`)}</td>
                  <td class="text-right mono">${Y(Ut(t.purchaseCost))}</td>
                  <td>${J(t.disposalReason||e.disposalReason||`---`)}</td>
                </tr>`).join(``):`<tr><td colspan="6" class="text-center italic">Theo Biên bản thanh lý đính kèm</td></tr>`}
      </tbody>
    </table>

    <div class="para para-indent">
      <span class="font-bold">Điều 2.</span> Giao Bộ phận Quản lý tài sản (Phòng Hành chính nhân sự) và Phòng Tài chính kế toán tổ chức xử lý tài sản thanh lý, cập nhật trạng thái trên hệ thống và hạch toán ghi giảm theo đúng quy định hiện hành.
    </div>
    <div class="para para-indent">
      <span class="font-bold">Điều 3.</span> Các Ông/Bà Trưởng phòng Tài chính kế toán, Trưởng phòng Hành chính nhân sự, Phụ trách Quản lý tài sản và Trưởng các đơn vị liên quan chịu trách nhiệm thi hành Quyết định này./.
    </div>

    <table style="width:100%;border-collapse:collapse;margin-top:16px;">
      <tr>
        <td style="width:48%;vertical-align:top;font-size:11.5px;">
          <div class="font-bold italic" style="text-decoration:underline;">Nơi nhận:</div>
          <div>- Như Điều 3;</div>
          <div>- Lưu: Văn thư, Phòng TCKT, Phòng HCNS.</div>
        </td>
        <td style="width:52%;text-align:center;">
          <div class="font-bold">TỔNG GIÁM ĐỐC</div>
          <div class="italic" style="font-size:11px;">(Ký, ghi rõ họ tên và đóng dấu)</div>
          ${Q(o.DIRECTOR,i,`Tổng Giám đốc`,{isSamplePreview:a,sampleTitle:s||`Tổng Giám đốc`,color:`#0b3b8c`})}
          <div class="font-bold">${Y(s||`........................`)}</div>
        </td>
      </tr>
    </table>
  `;return $({title:`QD_Thanh_ly_TSCD_${n}`,docNumberLineHtml:`Số: ${J(n,`font-bold`)}`,headerDateHtml:`Hà Nội, ngày ${t.day} tháng ${t.month} năm ${t.year}`,bodyHtml:c,footerLeftHtml:`Quyết định thanh lý Tài sản cố định`})},ur=(e={})=>{let t=Z(e.docDate),n=e.toolRequestCode||`ĐNTL-CCDC-${t.year}${t.month}${t.day}`,r=Array.isArray(e.items)&&e.items.length>0?e.items:[],i=e.mode===`paper`?`paper`:`digital`,a=!!e.isSamplePreview,o=e.signatures||{},s=e.proposerName||(a?`Trưởng đơn vị đề nghị`:``),c=e.assetManagerName||(a?`Chuyên viên Quản lý Tài sản`:``),l=e.directorName||(a?`Tổng Giám đốc`:``),u=`
    <div class="doc-title-block">
      <div class="doc-title-main">GIẤY ĐỀ NGHỊ THANH LÝ / HỦY CÔNG CỤ DỤNG CỤ</div>
      <div class="doc-title-sub">Số: ${Y(n,`mono`)}</div>
      <div class="doc-title-rule"></div>
    </div>

    <div class="para para-indent">
      <span class="font-bold">Kính gửi:</span> Ban Điều hành / Bộ phận Quản lý tài sản ${zt}.
    </div>
    ${e.linkedTicketCode?`<div class="para para-indent italic">Căn cứ Phiếu báo hỏng / Biên bản kiểm tra kỹ thuật số ${Y(e.linkedTicketCode,`mono`)};</div>`:``}
    ${e.linkedStocktakeCode?`<div class="para para-indent italic">Căn cứ Biên bản kiểm kê và xử lý chênh lệch thuộc đợt kiểm kê ${Y(e.linkedStocktakeCode,`mono`)};</div>`:``}
    <div class="para para-indent">
      Đơn vị đề nghị: ${Y(e.proposingUnit||`Đơn vị sử dụng`,`font-bold`)} — Đại diện: ${Y(s||`---`)}.
      Nay đơn vị lập giấy đề nghị thanh lý / xuất hủy công cụ dụng cụ không còn giá trị sử dụng như sau:
    </div>

    <table class="data-table">
      <thead>
        <tr>
          <th style="width:34px;">STT</th>
          <th style="width:16%;">Mã CCDC</th>
          <th style="width:26%;">Tên CCDC</th>
          <th style="width:65px;">ĐVT / SL</th>
          <th style="width:13%;">Ngày ĐVSD</th>
          <th>Tình trạng &amp; Lý do đề nghị thanh lý / hủy</th>
        </tr>
      </thead>
      <tbody>
        ${r.length>0?r.map((t,n)=>`
                <tr>
                  <td class="text-center">${n+1}</td>
                  <td class="mono text-center">${Y(t.assetCode||`---`)}</td>
                  <td class="font-bold">${Y(t.name||`---`)}</td>
                  <td class="text-center">${Y(t.quantity||1)} ${Y(t.unit||`Cái`)}</td>
                  <td class="text-center">${Y(t.commissionedDateText||`Không rõ`)}</td>
                  <td>${J(t.disposalReason||e.disposalReason||`Hư hỏng không sửa chữa được`)}</td>
                </tr>`).join(``):`<tr><td colspan="6" class="text-center italic">Chưa có danh mục CCDC đề nghị</td></tr>`}
      </tbody>
    </table>

    <div class="para para-indent">
      Đề nghị Bộ phận Quản lý tài sản kiểm tra thực tế và trình duyệt cho xuất hủy / ghi giảm khỏi sổ theo dõi CCDC theo quy định./.
    </div>

    ${`<table class="sig-table"><tr>${yt([{roleKey:`PROPOSER`,title:`TRƯỞNG ĐƠN VỊ ĐỀ NGHỊ`,subtitle:`(Ký, ghi rõ họ tên)`,expectedName:s||`........................`,sigData:o.PROPOSER||null,color:`#0f172a`},{roleKey:`ASSET_MANAGER`,title:`QUẢN LÝ TÀI SẢN`,subtitle:`(Kiểm tra, xác nhận)`,expectedName:c||`........................`,sigData:o.ASSET_MANAGER||null,color:`#0f766e`},{roleKey:`DIRECTOR`,title:`BAN LÃNH ĐẠO PHÊ DUYỆT`,subtitle:`(Ký duyệt)`,expectedName:l||`........................`,sigData:o.DIRECTOR||null,color:`#0b3b8c`}]).map(t=>`
        <td style="width:33.33%;">
          <div class="sig-role-title">${q(t.title)}</div>
          <div class="sig-role-sub">${q(t.subtitle)}</div>
          ${Q(t.sigData,i,t.title,{isSamplePreview:a,sampleTitle:pn(t.sigData,t.expectedName),color:t.color})}
          <div class="sig-name">${Y(pn(t.sigData,t.expectedName))}</div>
          ${mn(t.sigData,``,i,{isSamplePreview:a,sampleTime:e.sampleSignedAt})}
        </td>`).join(``)}</tr></table>`}
  `;return $({title:`De_nghi_thanh_ly_CCDC_${n}`,docNumberLineHtml:`Số: ${Y(n,`mono`)}`,headerDateHtml:`Hà Nội, ngày ${t.day} tháng ${t.month} năm ${t.year}`,bodyHtml:u,footerLeftHtml:`Giấy đề nghị thanh lý / hủy CCDC (${n})`})},dr=(e,t={})=>{if(!e)return{};let n=t.profiles||[],r=t.departments||[],i=t.itemDefinitions||[],a=e.asset_workflow_steps||t.workflowSteps||e.steps||[],o=new Map(n.map(e=>[e.id,e])),s=new Map(r.map(e=>[e.id,e])),c=new Map(i.map(e=>[e.id,e])),l=e.created_by||null,u=l?o.get(l):null,d=e.requesting_department_id||u?.department_id||null,f=d?s.get(d):null,p=on(f,n,o),m=e.managing_department_id?s.get(e.managing_department_id):null,h=on(m,n,o),g=a.filter(t=>!t.workflow_case_id||t.workflow_case_id===e.id),_=g.find(e=>[`ALLOCATION_REQUEST`,`PROPOSE`].includes(e.step_code)),v=g.find(e=>[`DEPT_MANAGER_REVIEW`,`REQ_DEPT_MANAGER_REVIEW`].includes(e.step_code)),y=g.find(e=>[`ALLOCATION_DEPT_REVIEW`,`MANAGING_DEPT_ALLOCATE_OR_ROUTE`].includes(e.step_code)),b={REQUESTER:xt(_,[`REQUESTER`,`PROPOSER`,`ACTOR`]),DEPT_MANAGER:xt(v,[`DEPT_MANAGER`,`UNIT_MANAGER`,`ACTOR`]),MANAGING_MANAGER:xt(y,[`MANAGING_MANAGER`,`ACTOR`])},x=bt(b,{REQUESTER:u,DEPT_MANAGER:p,MANAGING_MANAGER:h}),S=m?.name||`Đơn vị sử dụng tự quản lý`,C=(Array.isArray(e.asset_workflow_case_items)?e.asset_workflow_case_items:[]).map(t=>{let n=t.item_definition_id?c.get(t.item_definition_id):null,r=String(t.specs||``).trim();return{name:t.item_name||n?.name||e.title||`---`,specs:r||(n?en(n,null):t.notes||`Theo nhu cầu sử dụng thực tế`),unit:t.unit||n?.unit||`Cái`,quantity:Number(t.requested_quantity||1),notes:t.notes||``}}),w=!!(u&&tn(u,f)),T=!!((!p||w||v?.status===`SKIPPED`&&p?.id!==u?.id)&&!b.DEPT_MANAGER),E=y?.status===`SKIPPED`&&!b.MANAGING_MANAGER;return{docCode:e.case_code||`DXCP`,docDate:e.created_at,proposingUnit:f?`${f.dep_code?`${f.dep_code} · `:``}${f.name}`:`Đơn vị đề xuất`,proposerId:u?.id||null,proposerName:u?.full_name||``,proposerTitle:rn(u,`Người đề xuất`),unitManagerId:p?.id||null,unitManagerName:p?.full_name||``,unitManagerTitle:rn(p,`Trưởng đơn vị đề xuất`),managingUnit:m?`${m.dep_code?`${m.dep_code} · `:``}${m.name}`:`Đơn vị quản lý tài sản / CCDC`,managingManagerId:h?.id||null,managingManagerName:h?.full_name||``,managingManagerTitle:rn(h,`Trưởng đơn vị quản lý TS/CCDC`),skipDeptManagerSig:T,skipManagingManagerSig:E,groupLabel:S,reason:e.notes||e.title||`Trang bị phục vụ công việc chuyên môn và sản xuất kinh doanh.`,allocationDecision:e.allocation_decision||null,items:C,signatures:x}},fr=(e={})=>{let t=Z(e.docDate),n=e.docCode||`DXCP-${t.year}${t.month}${t.day}-01`,r=Array.isArray(e.items)&&e.items.length>0?e.items:[],i=e.mode===`paper`?`paper`:`digital`,a=!!e.isSamplePreview,o=e.signatures||{},s=e.proposerName||(a?`Chuyên viên đơn vị đề xuất`:``),c=e.unitManagerName||(a?`Trưởng đơn vị đề xuất`:``),l=e.managingManagerName||(a?`Trưởng đơn vị quản lý TS/CCDC`:``),u=e.managingUnit||`Đơn vị quản lý TSCĐ / CCDC`,d=String(e.allocationDecision||``).toUpperCase(),f=e=>e?`&#9745;`:`&#9744;`,p=`
    <div class="doc-title-block">
      <div class="doc-title-main">GIẤY ĐỀ XUẤT CẤP PHÁT TSCĐ / CCDC</div>
      <div class="doc-title-sub">Số: ${J(n,`mono`)}</div>
      <div class="doc-title-rule"></div>
    </div>

    <div class="para para-indent"><span class="font-bold">Kính gửi:</span> ${J(u,`font-bold`)} &amp; Ban Điều hành ${zt}.</div>
    <div class="para">
      <div><span class="font-bold">Đơn vị đề xuất cấp phát:</span> ${J(e.proposingUnit||`Đơn vị đề xuất`,`font-bold`)}</div>
      <div><span class="font-bold">Người lập đề xuất:</span> ${J(s||`---`)}${e.proposerTitle?` (${Y(e.proposerTitle)})`:``}</div>
      ${e.groupLabel?`<div><span class="font-bold">Nhóm quản lý hợp nhất:</span> ${Y(e.groupLabel)}</div>`:``}
      <div><span class="font-bold">Mục đích / Lý do sử dụng:</span> ${J(e.reason||`Phục vụ hoạt động sản xuất kinh doanh của đơn vị.`)}</div>
    </div>
    <div class="para para-indent">
      Căn cứ nhu cầu công việc thực tế tại đơn vị, kính đề nghị Đơn vị quản lý tài sản xem xét điều phối, cấp phát từ kho/tài sản hiện có (hoặc đề xuất mua sắm bổ sung nếu không đủ tồn kho) theo danh mục nhu cầu dưới đây:
    </div>

    <table class="data-table">
      <thead>
        <tr>
          <th style="width:36px;">STT</th>
          <th style="width:28%;">Tên TSCĐ / CCDC đề xuất</th>
          <th style="width:34%;">Quy cách / Yêu cầu kỹ thuật</th>
          <th style="width:65px;">ĐVT</th>
          <th style="width:70px;">Số lượng</th>
          <th style="width:16%;">Ghi chú</th>
        </tr>
      </thead>
      <tbody>
        ${r.length>0?r.map((e,t)=>`
                <tr>
                  <td class="text-center">${t+1}</td>
                  <td class="font-bold">${J(e.name||`---`)}</td>
                  <td>${J(e.specs||`---`)}</td>
                  <td class="text-center">${J(e.unit||`Cái`)}</td>
                  <td class="text-right mono">${J(e.quantity||1)}</td>
                  <td>${J(e.notes||``)}</td>
                </tr>`).join(``):`<tr><td class="text-center">1</td><td>........................................</td><td>........................................</td><td class="text-center">Cái</td><td class="text-right">1</td><td>............</td></tr>`}
      </tbody>
    </table>

    <div class="para" style="border:1px solid #cbd5e1; padding:8px 10px; margin-top:8px; background:#f8fafc;">
      <div class="font-bold" style="margin-bottom:4px;">Ý kiến xem xét của Đơn vị quản lý TSCĐ / CCDC:</div>
      <div>${f(d===`ALLOCATE_FULL`)} Cấp phát đủ từ kho / tài sản hiện có</div>
      <div>${f(d===`BUY_NEW`)} Không có sẵn tại kho — Chuyển đề xuất mua mới toàn bộ</div>
      <div>${f(d===`PARTIAL_ALLOCATE_AND_BUY`)} Cấp trước 1 phần có sẵn + Lập đề xuất mua bổ sung phần thiếu</div>
    </div>

    <div class="para para-indent" style="margin-top:8px;">Kính đề nghị Trưởng đơn vị và Đơn vị quản lý xem xét giải quyết theo quy định./.</div>

    ${(()=>{let t=[{roleKey:`REQUESTER`,title:`NGƯỜI ĐỀ XUẤT`,subtitle:`(Ký, ghi rõ chức danh)`,expectedUserId:e.proposerId||null,expectedName:s||`....................`,sigData:o.REQUESTER||null,color:`#0f172a`,nameSpan:J}];(a||!e.skipDeptManagerSig||o.DEPT_MANAGER)&&t.push({roleKey:`DEPT_MANAGER`,title:`TRƯỞNG ĐƠN VỊ ĐỀ XUẤT`,subtitle:`(Xác nhận nhu cầu)`,expectedUserId:e.unitManagerId||null,expectedName:c||`....................`,sigData:o.DEPT_MANAGER||null,color:`#0f766e`,nameSpan:Y}),(a||!e.skipManagingManagerSig||o.MANAGING_MANAGER)&&t.push({roleKey:`MANAGING_MANAGER`,title:`ĐƠN VỊ QUẢN LÝ TS/CCDC`,subtitle:`(Xem xét cấp phát / mua mới)`,expectedUserId:e.managingManagerId||null,expectedName:l||`....................`,sigData:o.MANAGING_MANAGER||null,color:`#0b3b8c`,nameSpan:Y});let n=yt(t),r=`${(100/Math.max(n.length,1)).toFixed(2)}%`;return`<table class="sig-table"><tr>${n.map(t=>`
        <td style="width:${r};">
          <div class="sig-role-title">${q(t.title)}</div>
          <div class="sig-role-sub">${q(t.subtitle)}</div>
          ${Q(t.sigData,i,t.title,{isSamplePreview:a,sampleTitle:pn(t.sigData,t.expectedName),color:t.color})}
          <div class="sig-name">${t.nameSpan(pn(t.sigData,t.expectedName))}</div>
          ${mn(t.sigData,``,i,{isSamplePreview:a,sampleTime:e.sampleSignedAt})}
        </td>`).join(``)}</tr></table>`})()}
  `;return $({title:`De_xuat_cap_phat_${n}`,docNumberLineHtml:`Số: ${J(n,`mono`)}`,headerDateHtml:`Hà Nội, ngày ${t.day} tháng ${t.month} năm ${t.year}`,bodyHtml:p,footerLeftHtml:`Giấy đề xuất cấp phát TSCĐ / CCDC`})},pr=(e,t={})=>{if(!e)return{};let n=t.profiles||[],r=t.departments||[],i=t.itemDefinitions||[],a=e.asset_workflow_steps||t.workflowSteps||e.steps||[],o=new Map(n.map(e=>[e.id,e])),s=new Map(r.map(e=>[e.id,e])),c=new Map(i.map(e=>[e.id,e])),l=e.created_by?o.get(e.created_by):null,u=e.requesting_department_id||l?.department_id||null,d=u?s.get(u):null,f=on(d,n,o),p=a.find(e=>[`PURCHASE_REQUEST`,`PROPOSE`].includes(e.step_code)),m=a.find(e=>[`DEPT_MANAGER_REVIEW`,`REQ_DEPT_MANAGER_REVIEW`].includes(e.step_code)),h=a.find(e=>[`INVOICE_ACCOUNTING_REVIEW`,`ACCOUNTANT_REVIEW`].includes(e.step_code)),g=a.find(e=>e.step_code===`DIRECTOR_APPROVAL`),_=(Array.isArray(e.asset_workflow_case_items)?e.asset_workflow_case_items:[]).map(t=>{let n=t.item_definition_id?c.get(t.item_definition_id):null,r=Number(t.purchase_quantity||t.requested_quantity||1),i=Number(t.unit_price||0),a=String(t.specs||``).trim();return{name:t.item_name||n?.name||e.title||`---`,specs:a||(n?en(n,null):t.notes||e.title||`---`),unit:t.unit||n?.unit||`Cái`,quantity:r,estimatedCost:i>0?r*i+Number(t.vat_amount||0):null}}),v=sn(n),y={PROPOSER:xt(p,[`PROPOSER`,`REQUESTER`,`ACTOR`]),DEPT_MANAGER:xt(m,[`DEPT_MANAGER`,`UNIT_MANAGER`,`ACTOR`]),ACCOUNTANT:xt(h,[`ACCOUNTANT`,`ACTOR`]),DIRECTOR:xt(g,[`DIRECTOR`,`ACTOR`])},b=bt(y,{PROPOSER:l,DEPT_MANAGER:f,DIRECTOR:v}),x=t.workflowCases||[],S=e.parent_case_id&&x.find(t=>t.id===e.parent_case_id)||null,C=e.parent_case_code||e.metadata?.parent_case_code||(()=>{let t=String(e.title||``).match(/^Mua bổ sung từ\s+([A-Z0-9-]+)\s*:/i);return t?t[1]:``})(),w=!!(S?.workflow_type===`ALLOCATION_REQUEST`||!S&&e.parent_case_id&&/^DXCP-/i.test(C||``)||/^DXCP-/i.test(C||``)),T=S?.requesting_department_id?s.get(S.requesting_department_id):null,E=a.find(e=>e.step_code===`MANAGING_DEPT_REVIEW`),D=!!(l&&tn(l,d)),O=!!((!f||D||m?.status===`SKIPPED`&&f?.id!==l?.id)&&!y.DEPT_MANAGER),k=E?.status===`SKIPPED`&&!y.ACCOUNTANT,A=g?.status===`SKIPPED`&&!y.DIRECTOR;return{docCode:e.case_code||`ĐNMS`,docDate:e.created_at,proposingUnit:d?`${d.dep_code?`${d.dep_code} · `:``}${d.name}`:`Phòng / Phân xưởng đề xuất`,proposerId:l?.id||null,proposerName:l?.full_name||`---`,unitManagerId:f?.id||null,unitManagerName:f?.full_name||``,directorId:v?.id||null,directorName:v?.full_name||``,skipDeptManagerSig:O,skipAccountantSig:k,skipDirectorSig:A,parentCaseId:S?.id||e.parent_case_id||null,parentCaseType:S?.workflow_type||(w?`ALLOCATION_REQUEST`:``),parentCaseCode:S?.case_code||C||``,parentOfficialDocNumber:S?.official_doc_number||``,parentCaseDate:S?.created_at||null,parentCaseTitle:S?.title||``,parentRequestingUnit:T?.name||``,parentAllocationDecision:S?.allocation_decision||``,signatures:b,items:_}},mr=(e={})=>{let t=Z(e.docDate),n=e.docCode||`ĐNMS-${t.year}${t.month}${t.day}-01`,r=Array.isArray(e.items)&&e.items.length>0?e.items:[],i=e.mode===`paper`?`paper`:`digital`,a=!!e.isSamplePreview,o=e.signatures||{},s=e.proposerName||(a?`Chuyên viên đơn vị đề xuất`:``),c=e.unitManagerName||(a?`Trưởng đơn vị đề xuất`:``),l=e.assetManagerName||e.chiefAccountantName||(a?`Trưởng phòng Tài chính kế toán`:``),u=e.directorName||(a?`Tổng Giám đốc`:``),d=`
    <div class="doc-title-block">
      <div class="doc-title-main">PHIẾU ĐỀ XUẤT MUA SẮM / TRANG BỊ TSCĐ, CCDC</div>
      <div class="doc-title-sub">Số: ${J(n,`mono`)}</div>
      <div class="doc-title-rule"></div>
    </div>

    <div class="para para-indent"><span class="font-bold">Kính gửi:</span> Tổng Giám đốc ${zt}.</div>
    <div class="para">
      <div><span class="font-bold">Đơn vị đề xuất:</span> ${J(e.proposingUnit||`Đơn vị đề xuất`,`font-bold`)}</div>
      <div><span class="font-bold">Người lập:</span> ${J(s||`---`)}</div>
    </div>
    ${(()=>{let t=String(e.parentCaseCode||``).trim(),n=String(e.parentOfficialDocNumber||``).trim();if(!((e.parentCaseType===`ALLOCATION_REQUEST`||/^DXCP-/i.test(t))&&(n||t)))return`<div class="para para-indent">
      Căn cứ nhu cầu phục vụ hoạt động sản xuất kinh doanh, đơn vị kính đề nghị phê duyệt mua sắm / trang bị tài sản, công cụ dụng cụ theo danh mục dưới đây:
    </div>`;let r=n&&t&&n!==t?`${n} (mã hồ sơ: ${t})`:n||t,i=e.parentCaseDate?Z(e.parentCaseDate):null,a=i?` ngày ${i.day}/${i.month}/${i.year}`:``,o=e.parentAllocationDecision===`PARTIAL_ALLOCATE_AND_BUY`?` (cấp phát một phần, đề xuất mua bổ sung phần còn thiếu)`:e.parentAllocationDecision===`BUY_NEW`?` (không đủ tồn kho, chuyển đề xuất mua mới)`:``,s=String(e.parentRequestingUnit||``).trim();return`<div class="para para-indent italic">
      Căn cứ Giấy đề xuất cấp phát số ${Y(r,`mono font-bold`)}${a}${s?` của ${Y(s)}`:``}${o};
    </div>
    <div class="para para-indent">
      Căn cứ kết quả xem xét cấp phát của Đơn vị quản lý và nhu cầu phục vụ hoạt động sản xuất kinh doanh, đơn vị kính đề nghị phê duyệt mua sắm / trang bị tài sản, công cụ dụng cụ theo danh mục dưới đây:
    </div>`})()}

    <table class="data-table">
      <thead>
        <tr>
          <th style="width:36px;">STT</th>
          <th style="width:28%;">Tên TSCĐ / CCDC đề nghị</th>
          <th style="width:32%;">Quy cách / Thông số kỹ thuật</th>
          <th style="width:65px;">ĐVT</th>
          <th style="width:70px;">Số lượng</th>
          <th style="width:16%;">Dự toán (VNĐ)</th>
        </tr>
      </thead>
      <tbody>
        ${r.length>0?r.map((e,t)=>`
                <tr>
                  <td class="text-center">${t+1}</td>
                  <td class="font-bold">${J(e.name||`---`)}</td>
                  <td>${J(e.specs||`---`)}</td>
                  <td class="text-center">${J(e.unit||`Cái`)}</td>
                  <td class="text-right mono">${J(e.quantity||1)}</td>
                  <td class="text-right mono">${J(e.estimatedCost?Ht(e.estimatedCost):`---`)}</td>
                </tr>`).join(``):`<tr><td class="text-center">1</td><td>........................................</td><td>........................................</td><td class="text-center">Cái</td><td class="text-right">1</td><td class="text-right">............</td></tr>`}
      </tbody>
    </table>

    <div class="para para-indent">Kính trình Tổng Giám đốc xem xét, phê duyệt để đơn vị và bộ phận mua hàng triển khai thực hiện./.</div>

    ${(()=>{let t=[{roleKey:`PROPOSER`,title:`NGƯỜI ĐỀ XUẤT`,subtitle:`(Ký, ghi rõ chức danh)`,expectedUserId:e.proposerId||null,expectedName:s||`....................`,sigData:o.PROPOSER||null,color:`#0f172a`,nameSpan:J}];(a||!e.skipDeptManagerSig||o.DEPT_MANAGER||o.UNIT_MANAGER)&&t.push({roleKey:`DEPT_MANAGER`,title:`TRƯỞNG ĐƠN VỊ`,subtitle:`(Xác nhận nhu cầu)`,expectedUserId:e.unitManagerId||null,expectedName:c||`....................`,sigData:o.DEPT_MANAGER||o.UNIT_MANAGER||null,color:`#0f766e`,nameSpan:Y}),(a||!e.skipAccountantSig||o.ACCOUNTANT||o.ASSET_MANAGER)&&t.push({roleKey:`ACCOUNTANT`,title:`TÀI CHÍNH KẾ TOÁN / QLTS`,subtitle:`(Thẩm định)`,expectedUserId:e.assetManagerId||null,expectedName:l||`....................`,sigData:o.ACCOUNTANT||o.ASSET_MANAGER||null,color:`#1d4ed8`,nameSpan:Y}),(a||!e.skipDirectorSig||o.DIRECTOR)&&t.push({roleKey:`DIRECTOR`,title:`TỔNG GIÁM ĐỐC`,subtitle:`(Phê duyệt)`,expectedUserId:e.directorId||null,expectedName:u||`....................`,sigData:o.DIRECTOR||null,color:`#0b3b8c`,nameSpan:Y});let n=yt(t),r=`${(100/Math.max(n.length,1)).toFixed(2)}%`;return`<table class="sig-table"><tr>${n.map(t=>`
        <td style="width:${r};">
          <div class="sig-role-title">${q(t.title)}</div>
          <div class="sig-role-sub">${q(t.subtitle)}</div>
          ${Q(t.sigData,i,t.title,{isSamplePreview:a,sampleTitle:pn(t.sigData,t.expectedName),color:t.color})}
          <div class="sig-name">${t.nameSpan(pn(t.sigData,t.expectedName))}</div>
          ${mn(t.sigData,``,i,{isSamplePreview:a,sampleTime:e.sampleSignedAt})}
        </td>`).join(``)}</tr></table>`})()}
  `;return $({title:`De_xuat_mua_sam_${n}`,docNumberLineHtml:`Số: ${J(n,`mono`)}`,headerDateHtml:`Hà Nội, ngày ${t.day} tháng ${t.month} năm ${t.year}`,bodyHtml:d,footerLeftHtml:`Phiếu đề xuất mua sắm / trang bị TSCĐ, CCDC`})},hr=[`không`,`một`,`hai`,`ba`,`bốn`,`năm`,`sáu`,`bảy`,`tám`,`chín`],gr=[``,`nghìn`,`triệu`,`tỷ`,`nghìn tỷ`,`triệu tỷ`],_r=(e,t)=>{let n=Math.floor(e/100),r=Math.floor(e%100/10),i=e%10,a=[];return(n>0||t)&&a.push(`${hr[n]} trăm`),r>1?(a.push(`${hr[r]} mươi`),i===1?a.push(`mốt`):i===4?a.push(`tư`):i===5?a.push(`lăm`):i>0&&a.push(hr[i])):r===1?(a.push(`mười`),i===5?a.push(`lăm`):i>0&&a.push(hr[i])):i>0&&((n>0||t)&&a.push(`lẻ`),a.push(hr[i])),a.join(` `).trim()},vr=e=>{let t=Math.round(Math.abs(Number(e||0)));if(!Number.isFinite(t)||t===0)return`Không đồng`;let n=[],r=t;for(;r>0;)n.push(r%1e3),r=Math.floor(r/1e3);let i=[];for(let e=n.length-1;e>=0;--e){let t=n[e];if(t>0){let r=_r(t,e<n.length-1),a=gr[e]||``;i.push(`${r}${a?` ${a}`:``}`.trim())}}let a=`${i.join(` `).replace(/\s+/g,` `).trim()} đồng`;return a.charAt(0).toUpperCase()+a.slice(1)},yr=e=>e?`<svg width="13" height="13" viewBox="0 0 14 14" style="vertical-align:-2px;margin-right:5px;"><rect x="0.7" y="0.7" width="12.6" height="12.6" rx="2" fill="#475569" stroke="#334155" stroke-width="1.2"/><path d="M3.2 7.2L5.8 9.8L10.8 4.2" fill="none" stroke="#ffffff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`:`<svg width="13" height="13" viewBox="0 0 14 14" style="vertical-align:-2px;margin-right:5px;"><rect x="0.7" y="0.7" width="12.6" height="12.6" rx="2" fill="#ffffff" stroke="#334155" stroke-width="1.2"/></svg>`,br=(e,t={},n={})=>{if(!e)return{...n};let r=t.profiles||[],i=t.departments||[],a=t.itemDefinitions||[],o=new Map(r.map(e=>[e.id,e])),s=new Map(i.map(e=>[e.id,e])),c=new Map(a.map(e=>[e.id,e])),l=e.created_by&&o.get(e.created_by)||null,u=e.requesting_department_id&&s.get(e.requesting_department_id)||l?.department_id&&s.get(l.department_id)||null,d=u?.manager_id?o.get(u.manager_id):null,f=r.find(e=>{let t=String(e.job_position||``).toLowerCase();return t.includes(`kế toán trưởng`)||t.includes(`trưởng phòng tài chính`)}),p=sn(r),m=Array.isArray(e.asset_workflow_steps)?e.asset_workflow_steps:[],h=m.find(e=>e.step_code===`DIRECTOR_APPROVAL`),g=m.find(e=>[`REQ_DEPT_MANAGER_REVIEW`,`DEPT_MANAGER_REVIEW`].includes(e.step_code)),_=Number(e.estimated_amount||e.actual_amount||0),{purchaseRequestRef:v,parentAllocationRef:y,directorApprovalRef:b}=Jt(e,t,h),x=xt(h,[`DIRECTOR`,`ACTOR`]),S=xt(g,[`DEPT_MANAGER`,`UNIT_MANAGER`,`ACTOR`]),C=xt(m.find(e=>[`PURCHASE_REQUEST`,`PROPOSE`,`ALLOCATION_REQUEST`,`INCIDENT_REPORT`].includes(e.step_code)),[`PROPOSER`,`REQUESTER`,`REPORTER`,`ACTOR`]),w=!!(l&&tn(l,u)),T=!!((!d||w||g?.status===`SKIPPED`&&d?.id!==l?.id)&&!S),E=Array.isArray(e.asset_workflow_case_items)?e.asset_workflow_case_items:[];return{docCode:`TU-${e.case_code||`ĐNTU`}`,docDate:e.created_at||new Date().toISOString(),paymentMethod:n.paymentMethod||`BANK_TRANSFER`,requesterId:l?.id||null,requesterName:n.requesterName||l?.full_name||`---`,requesterTitle:l?.job_position||`Chuyên viên đơn vị đề nghị`,deptName:n.deptName||u?.name||`---`,deptCode:n.deptCode||u?.dep_code||``,advancePurpose:n.advancePurpose||e.title||`Tạm ứng chi phí mua sắm / sửa chữa TSCĐ, CCDC`,advanceAmount:n.advanceAmount??_,repaymentDueDate:n.repaymentDueDate||``,purchaseRequestRef:v,parentAllocationRef:y,directorApprovalRef:b,attachedDocsText:n.attachedDocsText||`Phiếu đề xuất mua sắm được duyệt, báo giá nhà cung cấp`,directorId:p?.id||null,directorName:p?.full_name||``,chiefAccountantId:f?.id||null,chiefAccountantName:f?.full_name||``,deptManagerId:d?.id||null,deptManagerName:d?.full_name||``,skipDeptManagerSig:T,directorSig:x,deptManagerSig:S,requesterSig:C,items:E.map(t=>{let n=t.item_definition_id?c.get(t.item_definition_id):null,r=Number(t.purchase_quantity||t.requested_quantity||1);return{description:n?.name||e.title||`Nội dung tạm ứng`,amount:r*Number(t.unit_price||0)+Number(t.vat_amount||0),note:t.notes||``}})}},xr=(e={})=>{let t=Z(e.docDate),n=e.docCode||`ĐNTU-${t.year}${t.month}${t.day}`,r=e.paymentMethod||`BANK_TRANSFER`,i=r===`CASH`,a=r===`BANK_TRANSFER`,o=e.mode===`paper`?`paper`:`digital`,s=!!e.isSamplePreview,c=e.signatures||{},l=Array.isArray(e.items)&&e.items.length>0?e.items:[{description:e.advancePurpose||`Tạm ứng thực hiện mua sắm / sửa chữa theo đề xuất`,amount:Number(e.advanceAmount||0),note:``}],u=Number(e.advanceAmount||0)>0?Number(e.advanceAmount):l.reduce((e,t)=>e+Math.max(0,Number(t.amount||0)),0),d=e.amountInWords||vr(u),f=e.requesterName||(s?`Chuyên viên Mua hàng`:``),p=e.deptManagerName||(s?`Trưởng phòng Mua hàng`:``),m=e.chiefAccountantName||(s?`Trưởng phòng Tài chính kế toán`:``),h=e.directorName||(s?`Tổng Giám đốc`:``),g=`
    <div class="doc-title-block" style="margin:6px 0 8px;">
      <div class="doc-title-main">GIẤY ĐỀ NGHỊ TẠM ỨNG</div>
      <div class="doc-title-sub">Số: ${Y(n,`mono`)}</div>
      <div class="doc-title-rule"></div>
    </div>

    <div class="para para-indent"><span class="font-bold">Kính gửi:</span> Tổng Giám đốc và Phòng Tài chính kế toán ${zt}.</div>

    <div class="method-row">
      <span class="method-item">${yr(i)}Tiền mặt</span>
      <span class="method-item">${yr(a)}Chuyển khoản</span>
    </div>

    <div class="acct-box">
      <div>Nợ: ${q(e.debitAccount||`......................`)}</div>
      <div>Có: ${q(e.creditAccount||`......................`)}</div>
    </div>

    <div class="meta-line meta-split">
      <span>Người đề nghị tạm ứng:&nbsp;&nbsp;<span class="font-bold">${q(f||`................................`)}</span></span>
      <span>Đơn vị:&nbsp;&nbsp;${q(e.deptName||`........................`)}</span>
      <span>Mã đơn vị:&nbsp;&nbsp;${q(e.deptCode||`...............`)}</span>
    </div>

    <div class="meta-line">
      Nội dung tạm ứng:&nbsp;&nbsp;<span class="font-bold">${q(e.advancePurpose||`Tạm ứng thực hiện mua sắm / sửa chữa tài sản theo đề xuất đã duyệt`)}</span>
    </div>
    ${e.purchaseRequestRef||e.directorApprovalRef||e.parentAllocationRef?`<div class="meta-line italic" style="font-size:12px;color:#334155;">Căn cứ:&nbsp;${[e.purchaseRequestRef?`Đề xuất mua sắm số <span class="mono">${q(e.purchaseRequestRef)}</span>`:``,e.parentAllocationRef?`Đề xuất cấp phát số <span class="mono">${q(e.parentAllocationRef)}</span>`:``,e.directorApprovalRef?`Phê duyệt của Tổng Giám đốc số <span class="mono">${q(e.directorApprovalRef)}</span>`:``].filter(Boolean).join(`; `)}.</div>`:``}

    <table class="pay-table">
      <thead>
        <tr>
          <th style="width:42px;">STT</th>
          <th>Nội dung chi tiết khoản tạm ứng</th>
          <th style="width:140px;">Số tiền (VNĐ)</th>
          <th style="width:130px;">Ghi chú</th>
        </tr>
      </thead>
      <tbody>
        ${l.map((e,t)=>`
          <tr>
            <td class="text-center font-bold">${t+1}</td>
            <td>${q(e.description||``)}</td>
            <td class="text-right mono">${Number(e.amount||0)>0?q(Ht(e.amount)):``}</td>
            <td>${q(e.note||``)}</td>
          </tr>`).join(``)}
        <tr>
          <td></td>
          <td class="font-bold">Tổng số tiền đề nghị tạm ứng</td>
          <td class="text-right font-bold mono">${u>0?q(Ht(u)):``}</td>
          <td></td>
        </tr>
      </tbody>
    </table>

    <div class="meta-line" style="margin:10px 0 8px;">
      Số tiền bằng chữ:&nbsp;&nbsp;<span class="font-bold italic">${q(d)}</span>
    </div>
    <div class="meta-line">
      Thời hạn hoàn ứng:&nbsp;&nbsp;${q(e.repaymentDueDate||`Trong vòng 07 ngày làm việc sau khi hoàn tất nghiệm thu / nhận hóa đơn`)}
    </div>
    <div class="meta-line">
      Chứng từ kèm theo:&nbsp;&nbsp;${q(e.attachedDocsText||`Phiếu đề xuất được duyệt, báo giá nhà cung cấp`)}
    </div>

    <div class="date-line">
      Hà Nội, ngày ${t.day} tháng ${t.month} năm ${t.year}
    </div>

    ${(()=>{let t=e.deptManagerSig||c.DEPT_MANAGER||null,n=[{roleKey:`DIRECTOR`,title:`Tổng Giám đốc`,subtitle:`Phê duyệt`,expectedUserId:e.directorId||null,expectedName:h||`Tổng Giám đốc`,sigData:e.directorSig||c.DIRECTOR||null,color:`#0b3b8c`},{roleKey:`CHIEF_ACCOUNTANT`,title:`Trưởng phòng TCKT`,subtitle:`Kiểm soát tài chính`,expectedUserId:e.chiefAccountantId||null,expectedName:m||`Trưởng phòng TCKT`,sigData:c.CHIEF_ACCOUNTANT||null,color:`#0f766e`}];(s||!e.skipDeptManagerSig||t)&&n.push({roleKey:`DEPT_MANAGER`,title:`Trưởng đơn vị`,subtitle:`Xem xét`,expectedUserId:e.deptManagerId||null,expectedName:p||`Trưởng đơn vị`,sigData:t,color:`#1d4ed8`}),n.push({roleKey:`REQUESTER`,title:`Người đề nghị`,subtitle:`Ký, ghi rõ chức danh`,expectedUserId:e.requesterId||null,expectedName:f||`Người đề nghị`,sigData:e.requesterSig||c.REQUESTER||null,color:`#0f172a`});let r=yt(n),i=`${(100/Math.max(r.length,1)).toFixed(2)}%`;return`<table class="sig-grid"><tr>${r.map(e=>`
        <td style="width:${i};">
          <div class="sig-role">${q(e.title)}</div>
          <div class="sig-sub">${q(e.subtitle)}</div>
          ${Q(e.sigData,o,e.title,{isSamplePreview:s,sampleTitle:pn(e.sigData,e.expectedName),color:e.color,compact:!0})}
          <div style="font-size:12px;font-weight:700;">${q(pn(e.sigData,e.expectedName))}</div>
        </td>`).join(``)}</tr></table>`})()}
  `;return $({title:`Giay_de_nghi_tam_ung_${n}`,docNumberLineHtml:`Số: ${Y(n,`mono`)}`,headerDateHtml:`Hà Nội, ngày ${t.day} tháng ${t.month} năm ${t.year}`,bodyHtml:g,footerLeftHtml:`Giấy đề nghị tạm ứng (${n})`})},Sr=(e,t={},n={})=>{if(!e)return{...n};let r=t.profiles||[],i=t.departments||[],a=t.itemDefinitions||[],o=new Map(r.map(e=>[e.id,e])),s=new Map(i.map(e=>[e.id,e])),c=new Map(a.map(e=>[e.id,e])),l=e.created_by&&o.get(e.created_by)||null,u=e.requesting_department_id&&s.get(e.requesting_department_id)||l?.department_id&&s.get(l.department_id)||null,d=u?.manager_id?o.get(u.manager_id):null,f=r.find(e=>{let t=String(e.job_position||``).toLowerCase();return t.includes(`kế toán trưởng`)||t.includes(`trưởng phòng tài chính`)}),p=sn(r),m=Array.isArray(e.asset_workflow_steps)?e.asset_workflow_steps:[],h=m.find(e=>[`PURCHASE_INVOICE_UPLOAD`,`PURCHASE_EXECUTION`].includes(e.step_code)),g=m.find(e=>e.step_code===`DIRECTOR_APPROVAL`),_=m.find(e=>[`REQ_DEPT_MANAGER_REVIEW`,`DEPT_MANAGER_REVIEW`].includes(e.step_code)),v=h?.payload||{},{purchaseRequestRef:y,parentAllocationRef:b,directorApprovalRef:x}=Jt(e,t,g),S=Array.isArray(e.invoice_docs)?e.invoice_docs:[],C=Array.isArray(e.asset_workflow_case_items)?e.asset_workflow_case_items:[],w=n.invoiceNo||v.invoice_number||S[0]?.invoice_number||``,T=Gt(v.invoice_date||S[0]?.invoice_date),E=n.payeeName||v.vendor_name||``,D=w?`${w}${T?` ngày ${T}`:``}${E?` (${E})`:``}`:``,O=Number(e.actual_amount||e.estimated_amount||0),k=[];Array.isArray(n.items)&&n.items.length>0?k=n.items:C.length>0?k=C.map((t,n)=>{let r=t.item_definition_id?c.get(t.item_definition_id):null,i=Math.max(1,Number(t.purchase_quantity||t.requested_quantity||1))*Number(t.unit_price||0),a=t.vat_amount!=null&&t.vat_amount!==``?Number(t.vat_amount):Math.round(i*Number(t.vat_rate??e.vat_rate??0)/100);return{invoiceNo:n===0?w:``,description:r?.name||e.title||`Thanh toán mua sắm TSCĐ/CCDC`,amount:i+a,note:t.notes||``}}):O>0&&(k=[{invoiceNo:w,description:e.title||`Thanh toán mua sắm TSCĐ/CCDC`,amount:O,note:``}]);let A=xt(g,[`DIRECTOR`,`ACTOR`]),j=xt(_,[`DEPT_MANAGER`,`UNIT_MANAGER`,`ACTOR`]),M=xt(m.find(e=>[`PURCHASE_REQUEST`,`PROPOSE`,`ALLOCATION_REQUEST`,`INCIDENT_REPORT`].includes(e.step_code)),[`PROPOSER`,`REQUESTER`,`REPORTER`,`ACTOR`]),N=!!(l&&tn(l,u)),P=!!((!d||N||_?.status===`SKIPPED`&&d?.id!==l?.id)&&!j);return{docCode:e.case_code||`GNTT`,docDate:v.invoice_date||e.created_at||new Date().toISOString(),paymentMethod:n.paymentMethod||`BANK_TRANSFER`,debitAccount:n.debitAccount||``,creditAccount:n.creditAccount||``,requesterId:l?.id||null,requesterName:n.requesterName||l?.full_name||`---`,deptName:n.deptName||u?.name||`---`,deptCode:n.deptCode||u?.dep_code||``,payeeName:E,bankAccount:n.bankAccount||``,bankName:n.bankName||``,budgetMode:n.budgetMode||`NONE`,items:k,advancedAmount:n.advancedAmount??``,refundAmount:n.refundAmount??``,purchaseRequestRef:y,parentAllocationRef:b,directorApprovalRef:x,invoiceRef:D,attachedDocsText:n.attachedDocsText||`Đề xuất, báo giá, hóa đơn`,paymentDueDate:n.paymentDueDate||``,projectName:n.projectName||``,directorId:p?.id||null,directorName:p?.full_name||``,chiefAccountantId:f?.id||null,chiefAccountantName:f?.full_name||``,deptManagerId:d?.id||null,deptManagerName:d?.full_name||``,skipDeptManagerSig:P,directorSig:A,deptManagerSig:j,requesterSig:M}},Cr=(e={})=>{let t=Z(e.docDate),n=e.paymentMethod||`BANK_TRANSFER`,r=n===`CASH`,i=n===`BANK_TRANSFER`,a=e.mode===`paper`?`paper`:`digital`,o=!!e.isSamplePreview,s=e.signatures||{},c=e.budgetMode||`NONE`,l=Array.isArray(e.items)?e.items:[],u=[...l];for(;u.length<3;)u.push({invoiceNo:``,description:``,amount:null,note:``});let d=l.reduce((e,t)=>e+Math.max(0,Number(t.amount||0)),0),f=e.advancedAmount!==``&&e.advancedAmount!=null?Number(e.advancedAmount):0,p=e.refundAmount!==``&&e.refundAmount!=null?Number(e.refundAmount):0,m=Math.max(0,d-f+p),h=e.amountInWords||vr(d),g=e.directorName||(o?`Tổng Giám đốc`:``),_=e.chiefAccountantName||(o?`Trưởng phòng Tài chính kế toán`:``),v=e.deptManagerName||(o?`Trưởng đơn vị`:``),y=e.requesterName||(o?`Người đề nghị`:``),b=`
    <div class="doc-title-block" style="margin:6px 0 8px;">
      <div class="doc-title-main">GIẤY ĐỀ NGHỊ THANH TOÁN</div>
      <div class="doc-title-rule"></div>
    </div>

    <div class="method-row">
      <span class="method-item">${yr(r)}Tiền mặt</span>
      <span class="method-item">${yr(i)}Chuyển khoản</span>
    </div>

    <div class="acct-box">
      <div>Nợ: ${q(e.debitAccount||`......................`)}</div>
      <div>Có: ${q(e.creditAccount||`......................`)}</div>
    </div>

    <div class="meta-line meta-split">
      <span>Người đề nghị:&nbsp;&nbsp;&nbsp;&nbsp;${q(y||`................................`)}</span>
      <span>Đơn vị:&nbsp;&nbsp;${q(e.deptName||`........................`)}</span>
      <span>Mã đơn vị:&nbsp;&nbsp;${q(e.deptCode||`...............`)}</span>
    </div>

    <div class="meta-line">
      Công ty/người nhận tiền:&nbsp;&nbsp;&nbsp;&nbsp;<span class="font-bold">${q(e.payeeName||`................................................................`)}</span>
    </div>

    <div class="meta-line meta-split">
      <span>Số tài khoản:&nbsp;&nbsp;${q(e.bankAccount||`........................`)}</span>
      <span>Tại ngân hàng:&nbsp;&nbsp;${q(e.bankName||`................................................`)}</span>
    </div>

    <div class="budget-row">
      <span>${yr(c===`IN_BUDGET`)}Đã lập trong KHNS</span>
      <span>${yr(c===`OUT_OF_BUDGET`)}Phát sinh ngoài KHNS có kèm tờ trình điều chỉnh</span>
    </div>
    ${e.purchaseRequestRef||e.directorApprovalRef||e.parentAllocationRef||e.invoiceRef?`<div class="meta-line italic" style="font-size:12px;color:#334155;">Căn cứ:&nbsp;${[e.purchaseRequestRef?`Đề xuất mua sắm số <span class="mono">${q(e.purchaseRequestRef)}</span>`:``,e.parentAllocationRef?`Đề xuất cấp phát số <span class="mono">${q(e.parentAllocationRef)}</span>`:``,e.directorApprovalRef?`Phê duyệt của Tổng Giám đốc số <span class="mono">${q(e.directorApprovalRef)}</span>`:``,e.invoiceRef?`Hóa đơn / chứng từ số <span class="mono">${q(e.invoiceRef)}</span>`:``].filter(Boolean).join(`; `)}.</div>`:``}

    <table class="pay-table">
      <thead>
        <tr>
          <th style="width:42px;">STT</th>
          <th style="width:92px;">Số hóa đơn</th>
          <th>Nội dung thanh toán</th>
          <th style="width:126px;">Số tiền thanh toán</th>
          <th style="width:110px;">Ghi chú</th>
        </tr>
      </thead>
      <tbody>
        ${u.map((e,t)=>`
          <tr>
            <td class="text-center font-bold">${t+1}</td>
            <td>${q(e.invoiceNo||``)}</td>
            <td>${q(e.description||``)}</td>
            <td class="text-right">${e.amount!=null&&Number(e.amount)>0?q(Ht(e.amount)):``}</td>
            <td>${q(e.note||``)}</td>
          </tr>`).join(``)}
        <tr>
          <td></td>
          <td class="font-bold">Tổng</td>
          <td></td>
          <td class="text-right font-bold">${d>0?q(Ht(d)):``}</td>
          <td></td>
        </tr>
      </tbody>
    </table>

    <div class="meta-line" style="margin:10px 0 12px;">
      Số tiền bằng chữ:&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span>${q(h)}</span>
    </div>

    <div class="meta-line">Trong đó:</div>
    <table class="pay-table">
      <thead>
        <tr>
          <th style="width:42px;">STT</th>
          <th>Nội dung</th>
          <th style="width:132px;">Số tiền (VNĐ)</th>
          <th style="width:118px;">Ghi chú</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td class="text-center font-bold">1</td>
          <td class="italic">Số tiền công ty đã ứng (nếu có)</td>
          <td class="text-right">${f>0?q(Ht(f)):``}</td>
          <td></td>
        </tr>
        <tr>
          <td class="text-center font-bold">2</td>
          <td class="italic">Số tiền hoàn lại công ty (nếu có)</td>
          <td class="text-right">${p>0?q(Ht(p)):``}</td>
          <td></td>
        </tr>
        <tr>
          <td class="text-center font-bold">3</td>
          <td class="italic">Số tiền phải thanh toán thêm (nếu có)</td>
          <td class="text-right font-bold">${m>0?q(Ht(m)):``}</td>
          <td></td>
        </tr>
      </tbody>
    </table>

    <div class="meta-line" style="margin-top:12px;">
      Chứng từ kèm theo:&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;${q(e.attachedDocsText||`Đề xuất, báo giá, hóa đơn`)}
    </div>
    <div class="meta-line">
      Thời hạn thanh toán:&nbsp;&nbsp;&nbsp;&nbsp;${q(e.paymentDueDate||``)}
    </div>
    <div class="meta-line">
      Tên dự án – mã vụ việc (nếu có):&nbsp;&nbsp;${q(e.projectName||``)}
    </div>

    <div class="date-line">
      Hà Nội, Ngày ${t.day}, tháng ${t.month}, năm ${t.year}
    </div>

    ${(()=>{let t=e.deptManagerSig||s.DEPT_MANAGER||null,n=[{roleKey:`DIRECTOR`,title:`Tổng Giám đốc`,subtitle:`Phê duyệt`,expectedUserId:e.directorId||null,expectedName:g||`Tổng Giám đốc`,sigData:e.directorSig||s.DIRECTOR||null,color:`#0b3b8c`},{roleKey:`CHIEF_ACCOUNTANT`,title:`Trưởng phòng TCKT`,subtitle:`Kiểm soát`,expectedUserId:e.chiefAccountantId||null,expectedName:_||`Trưởng phòng TCKT`,sigData:s.CHIEF_ACCOUNTANT||null,color:`#0f766e`}];(o||!e.skipDeptManagerSig||t)&&n.push({roleKey:`DEPT_MANAGER`,title:`Trưởng đơn vị`,subtitle:`Xem xét`,expectedUserId:e.deptManagerId||null,expectedName:v||`Trưởng đơn vị`,sigData:t,color:`#1d4ed8`}),n.push({roleKey:`REQUESTER`,title:`Người đề nghị`,subtitle:`Ký, ghi rõ chức danh`,expectedUserId:e.requesterId||null,expectedName:y||`Người đề nghị`,sigData:e.requesterSig||s.REQUESTER||null,color:`#0f172a`});let r=yt(n),i=`${(100/Math.max(r.length,1)).toFixed(2)}%`;return`<table class="sig-grid"><tr>${r.map(e=>`
        <td style="width:${i};">
          <div class="sig-role">${q(e.title)}</div>
          <div class="sig-sub">${q(e.subtitle)}</div>
          ${Q(e.sigData,a,e.title,{isSamplePreview:o,sampleTitle:pn(e.sigData,e.expectedName),color:e.color,compact:!0})}
          <div style="font-size:12px;font-weight:700;">${q(pn(e.sigData,e.expectedName))}</div>
        </td>`).join(``)}</tr></table>`})()}
  `;return $({title:`Giay_de_nghi_thanh_toan_${e.docCode||`GNTT`}`,docNumberLineHtml:`Số: ${Y(e.docCode||`..../ĐNTT`,`mono`)}`,headerDateHtml:`Hà Nội, ngày ${t.day} tháng ${t.month} năm ${t.year}`,bodyHtml:b,footerLeftHtml:`Giấy đề nghị thanh toán (${e.docCode||`ĐNTT`})`})},wr=(e={})=>{let t=Z(e.handoverDate||e.createdAt),n=e.docCode?`BBNT-${e.docCode}`:`BBNT-${t.year}${t.month}${t.day}`,r=Array.isArray(e.items)&&e.items.length>0?e.items:[],i=e.mode===`paper`?`paper`:`digital`,a=!!e.isSamplePreview,o=e.signatures||{},s=e.supplierName||e.fromHolderName||(a?`Đại diện Nhà cung cấp`:``),c=e.fromManagerName||(a?`Trưởng phòng Kỹ thuật / QLTS`:``),l=e.toHolderName||(a?`Đại diện Đơn vị sử dụng`:``),u=`
    <div class="doc-title-block">
      <div class="doc-title-main">BIÊN BẢN NGHIỆM THU &amp; ĐƯA VÀO SỬ DỤNG</div>
      <div class="doc-title-sub">TÀI SẢN CỐ ĐỊNH / CÔNG CỤ DỤNG CỤ</div>
      <div class="doc-title-rule"></div>
    </div>

    <div class="para para-indent">
      Hôm nay, ngày ${t.day} tháng ${t.month} năm ${t.year}, tại ${J(e.locationText||`Công ty Cổ phần Chế tạo Điện cơ HEM`,`font-bold`)},
      chúng tôi tiến hành nghiệm thu kỹ thuật và đưa vào sử dụng tài sản cố định / CCDC theo danh mục sau:
    </div>

    <div class="party-box">
      <table class="party-grid">
        <tr><td style="width:160px;font-weight:700;">Nhà cung cấp / Bên giao:</td><td>${Y(s||`---`)}</td></tr>
        <tr><td style="font-weight:700;">Đơn vị tiếp nhận SD:</td><td>${Y(e.toDeptName||`---`)} — Đại diện: ${Y(l||`---`)}</td></tr>
        <tr><td style="font-weight:700;">Chứng từ tham chiếu:</td><td>${Y(e.docCode||`---`,`mono`)}</td></tr>
      </table>
    </div>

    <table class="data-table">
      <thead>
        <tr>
          <th style="width:34px;">STT</th>
          <th style="width:15%;">Mã TS / Kiểm kê</th>
          <th style="width:22%;">Tên TSCĐ / CCDC</th>
          <th style="width:12%;">Ngày ĐVSD</th>
          <th>Thông số kỹ thuật &amp; Kết quả kiểm tra / chạy thử</th>
          <th style="width:15%;">Kết luận</th>
        </tr>
      </thead>
      <tbody>
        ${r.length>0?r.map((e,n)=>`
                <tr>
                  <td class="text-center">${n+1}</td>
                  <td class="mono text-center">${Y(e.inventoryCode||`---`)}</td>
                  <td class="font-bold">${Y(e.name||`---`)}</td>
                  <td class="text-center">${Y(e.commissionedDateText||`${t.day}/${t.month}/${t.year}`)}</td>
                  <td>${Y(e.specs||`---`)}</td>
                  <td class="text-center font-bold">Đạt yêu cầu, đưa vào sử dụng</td>
                </tr>`).join(``):`<tr><td colspan="6" class="text-center italic">Chưa có danh mục nghiệm thu</td></tr>`}
      </tbody>
    </table>

    <div class="para para-indent">
      Các bên thống nhất nghiệm thu đạt yêu cầu kỹ thuật, đủ điều kiện đưa vào sử dụng và quản lý theo quy định của Công ty./.
    </div>

    <table class="sig-table">
      <tr>
        <td style="width:33.33%;">
          <div class="sig-role-title">BÊN GIAO / NHÀ CUNG CẤP</div>
          <div class="sig-role-sub">(Ký, ghi rõ chức danh)</div>
          ${Q(o.DELIVERER||o.SUPPLIER,i,`Bên giao / NCC`,{isSamplePreview:a,sampleTitle:s||`Đại diện Nhà cung cấp`,color:`#0f172a`})}
          <div class="sig-name">${Y(s||`....................`)}</div>
        </td>
        <td style="width:33.33%;">
          <div class="sig-role-title">BỘ PHẬN KỸ THUẬT / QLTS</div>
          <div class="sig-role-sub">(Kiểm tra &amp; xác nhận)</div>
          ${Q(o.TECH_CHECKER||o.ASSET_MANAGER,i,`Kỹ thuật / QLTS`,{isSamplePreview:a,sampleTitle:c||`Kỹ thuật / QLTS`,color:`#1d4ed8`})}
          <div class="sig-name">${Y(c||`....................`)}</div>
        </td>
        <td style="width:33.33%;">
          <div class="sig-role-title">ĐƠN VỊ SỬ DỤNG</div>
          <div class="sig-role-sub">(Nhận &amp; ký xác nhận)</div>
          ${Q(o.RECEIVER||o.USING_DEPT,i,`Đơn vị sử dụng`,{isSamplePreview:a,sampleTitle:l||`Đơn vị sử dụng`,color:`#0f766e`})}
          <div class="sig-name">${Y(l||`....................`)}</div>
        </td>
      </tr>
    </table>
  `;return $({title:`Bien_ban_nghiem_thu_${n}`,docNumberLineHtml:`Số: ${Y(n,`mono`)}`,headerDateHtml:`Hà Nội, ngày ${t.day} tháng ${t.month} năm ${t.year}`,bodyHtml:u,footerLeftHtml:`Biên bản nghiệm thu & đưa vào sử dụng (${n})`})},Tr=(e={},t=`receipt`)=>{let n=t===`receipt`,r=Z(e.handoverDate||e.createdAt),i=e.docCode||`${n?`PNK`:`PXK`}-${r.year}${r.month}${r.day}`,a=Array.isArray(e.items)&&e.items.length>0?e.items:[],o=a.reduce((e,t)=>e+Number(t.quantity||1)*Number(t.unitCost||0),0),s=e.mode===`paper`?`paper`:`digital`,c=!!e.isSamplePreview,l=e.signatures||{},u=e.creatorName||(c?`Chuyên viên Quản lý Tài sản`:``),d=n?e.fromHolderName||(c?`Đại diện Nhà cung cấp / Người giao`:``):e.toHolderName||(c?`Đại diện Đơn vị nhận hàng`:``),f=e.storekeeperName||(n?e.toHolderName||(c?`Thủ kho Công ty`:``):e.fromHolderName||(c?`Thủ kho Công ty`:``)),p=e.chiefAccountantName||(c?`Kế toán viên Tài chính kế toán`:``),m=`
    <div class="doc-title-block">
      <div class="doc-title-main">${n?`PHIẾU NHẬP KHO`:`PHIẾU XUẤT KHO`} VẬT TƯ, LINH KIỆN, CCDC</div>
      <div class="doc-title-sub">Số: ${Y(i,`mono`)}</div>
      <div class="doc-title-rule"></div>
    </div>

    <div class="party-box">
      <table class="party-grid">
        <tr>
          <td style="width:170px;font-weight:700;">${n?`Người giao / Nhà cung cấp:`:`Người nhận hàng / Đơn vị:`}</td>
          <td>${Y(n?e.supplierName||d||`---`:`${d||`---`}${e.toDeptName?` (${e.toDeptName})`:``}`)}</td>
        </tr>
        <tr>
          <td style="font-weight:700;">${n?`Nhập tại kho:`:`Xuất tại kho:`}</td>
          <td>${Y(n?e.toDeptName||`Kho Công ty`:e.fromDeptName||`Kho Công ty`)}</td>
        </tr>
        <tr>
          <td style="font-weight:700;">Lý do ${n?`nhập`:`xuất`}:</td>
          <td>${J(e.notes||(n?`Nhập kho vật tư / CCDC / thu hồi`:`Xuất kho cấp phát / thay thế / thanh lý`))}</td>
        </tr>
        ${(()=>{let t=Array.isArray(e.sourceBasisLines)?e.sourceBasisLines.map(e=>String(e||``).trim()).filter(Boolean):[];return t.length===0?``:`<tr>
          <td style="font-weight:700;">Căn cứ chứng từ:</td>
          <td class="italic">${t.map(e=>Y(e)).join(`; `)}</td>
        </tr>`})()}
      </table>
    </div>

    <table class="data-table">
      <thead>
        <tr>
          <th style="width:34px;">STT</th>
          <th style="width:15%;">Mã vật tư / CCDC</th>
          <th style="width:28%;">Tên vật tư, linh kiện, CCDC</th>
          <th style="width:55px;">ĐVT</th>
          <th style="width:65px;">Số lượng</th>
          <th style="width:14%;">Đơn giá (VNĐ)</th>
          <th style="width:15%;">Thành tiền (VNĐ)</th>
        </tr>
      </thead>
      <tbody>
        ${a.length>0?a.map((e,t)=>{let n=Number(e.quantity||1),r=Number(e.unitCost||0);return`
                    <tr>
                      <td class="text-center">${t+1}</td>
                      <td class="mono text-center">${Y(e.inventoryCode||`---`)}</td>
                      <td class="font-bold">${Y(e.name||`---`)}</td>
                      <td class="text-center">${Y(e.unit||`Cái`)}</td>
                      <td class="text-right mono">${Y(n)}</td>
                      <td class="text-right mono">${Y(r>0?Ht(r):`---`)}</td>
                      <td class="text-right mono">${Y(r>0?Ht(n*r):`---`)}</td>
                    </tr>`}).join(``):`<tr><td colspan="7" class="text-center italic">Chưa có dòng chi tiết</td></tr>`}
        <tr class="total-row">
          <td colspan="6" class="text-right">Tổng cộng giá trị:</td>
          <td class="text-right mono">${Y(o>0?Ht(o):`---`)}</td>
        </tr>
      </tbody>
    </table>

    ${(()=>{let t=String(e.txType||``).trim().toUpperCase(),r=!c&&(n&&t===`IMPORT`&&e.hasFromHolder===!1&&!l.DELIVERER||!n&&t===`LIQUIDATION`&&e.hasToHolder===!1&&!l.RECEIVER),i=!c&&!!e.skipAccountantSig&&!l.ACCOUNTANT,a=[{roleKey:`CREATOR`,title:`NGƯỜI LẬP PHIẾU`,subtitle:`(Ký, ghi rõ chức danh)`,expectedUserId:e.creatorId||null,expectedName:u||`....................`,sigData:l.CREATOR||null,color:`#0f172a`}];r||a.push({roleKey:n?`DELIVERER`:`RECEIVER`,title:n?`NGƯỜI GIAO HÀNG`:`NGƯỜI NHẬN HÀNG`,subtitle:`(Ký, ghi rõ chức danh)`,expectedUserId:n?e.fromHolderId||null:e.toHolderId||null,expectedName:d||`....................`,sigData:(n?l.DELIVERER:l.RECEIVER)||null,color:`#1d4ed8`}),a.push({roleKey:`STOREKEEPER`,title:`THỦ KHO`,subtitle:`(Ký, ghi rõ chức danh)`,expectedUserId:e.storekeeperId||null,expectedName:f||`....................`,sigData:l.STOREKEEPER||null,color:`#0f766e`}),i||a.push({roleKey:`ACCOUNTANT`,title:`KẾ TOÁN / PHÊ DUYỆT`,subtitle:`(Ký, ghi rõ chức danh)`,expectedUserId:e.chiefAccountantId||null,expectedName:p||`....................`,sigData:l.ACCOUNTANT||null,color:`#0b3b8c`});let o=yt(a),m=`${(100/Math.max(o.length,1)).toFixed(2)}%`;return`<table class="sig-table"><tr>${o.map(e=>`
        <td style="width:${m};">
          <div class="sig-role-title">${q(e.title)}</div>
          <div class="sig-role-sub">${q(e.subtitle)}</div>
          ${Q(e.sigData,s,e.title,{isSamplePreview:c,sampleTitle:pn(e.sigData,e.expectedName),color:e.color})}
          <div class="sig-name">${Y(pn(e.sigData,e.expectedName))}</div>
        </td>`).join(``)}</tr></table>`})()}
  `;return $({title:`${n?`Phieu_nhap_kho`:`Phieu_xuat_kho`}_${i}`,docNumberLineHtml:`Số: ${Y(i,`mono`)}`,headerDateHtml:`Hà Nội, ngày ${r.day} tháng ${r.month} năm ${r.year}`,bodyHtml:m,footerLeftHtml:`${n?`Phiếu nhập kho`:`Phiếu xuất kho`} (${i})`})},Er=(e={})=>{let t=Z(e.handoverDate||e.createdAt),n=e.docCode?`ĐNĐC-${e.docCode}`:`ĐNĐC-${t.year}${t.month}${t.day}`,r=Array.isArray(e.items)&&e.items.length>0?e.items:[],i=e.mode===`paper`?`paper`:`digital`,a=!!e.isSamplePreview,o=e.signatures||{},s=o.DELIVERER_MANAGER||o.FROM_MANAGER||o.UNIT_MANAGER||null,c=o.RECEIVER_MANAGER||o.TO_MANAGER||o.UNIT_MANAGER||null,l=pn(s,e.fromManagerName||(a?`Trưởng đơn vị giao`:``)),u=pn(c,e.toManagerName||(a?`Trưởng đơn vị nhận`:``)),d=pn(o.DIRECTOR,e.directorName||(a?`Tổng Giám đốc`:``)),f=`
    <div class="doc-title-block">
      <div class="doc-title-main">GIẤY ĐỀ NGHỊ ĐIỀU CHUYỂN TÀI SẢN / CCDC</div>
      <div class="doc-title-sub">Số: ${Y(n,`mono`)}</div>
      <div class="doc-title-rule"></div>
    </div>

    <div class="para para-indent">
      <span class="font-bold">Kính gửi:</span> Ban Tổng Giám đốc và Bộ phận Quản lý tài sản ${zt}.
    </div>
    <div class="para para-indent">
      Căn cứ nhu cầu điều phối sử dụng tài sản giữa các đơn vị, nay chúng tôi đề nghị điều chuyển tài sản từ
      ${Y(e.fromDeptName||`Đơn vị giao`,`font-bold`)} sang ${Y(e.toDeptName||`Đơn vị nhận`,`font-bold`)} với chi tiết như sau:
    </div>

    <table class="data-table">
      <thead>
        <tr>
          <th style="width:34px;">STT</th>
          <th style="width:16%;">Số kiểm kê</th>
          <th style="width:24%;">Tên TSCĐ / CCDC</th>
          <th style="width:12%;">Ngày ĐVSD</th>
          <th>Thông số kỹ thuật</th>
          <th style="width:18%;">Đơn vị tiếp nhận</th>
        </tr>
      </thead>
      <tbody>
        ${r.length>0?r.map((t,n)=>`
                <tr>
                  <td class="text-center">${n+1}</td>
                  <td class="mono text-center">${Y(t.inventoryCode||`---`)}</td>
                  <td class="font-bold">${Y(t.name||`---`)}</td>
                  <td class="text-center">${Y(t.commissionedDateText||`Không rõ`)}</td>
                  <td>${Y(t.specs||`---`)}</td>
                  <td>${Y(t.equippedFor||e.toDeptName||`---`)}</td>
                </tr>`).join(``):`<tr><td colspan="6" class="text-center italic">Chưa có dòng tài sản điều chuyển</td></tr>`}
      </tbody>
    </table>

    <div class="para"><span class="font-bold">Lý do điều chuyển:</span> ${J(e.notes||`Điều phối phục vụ sản xuất kinh doanh và tối ưu sử dụng tài sản`)}</div>

    ${(()=>{let t=String(e.fromDeptCode||e.fromDeptName||``).trim().toUpperCase(),n=String(e.toDeptCode||e.toDeptName||``).trim().toUpperCase(),r=!!(t&&n&&t===n),f=!a&&!!(e.isFromDirector||e.skipFromManager)&&!s,p=!a&&!!(e.isToDirector||e.skipToManager)&&!c,m=!a&&e.requiresDirectorApproval===!1&&!o.DIRECTOR,h=[];if(r&&!f&&!p?h.push({roleKey:`DELIVERER_MANAGER`,title:`TRƯỞNG ĐƠN VỊ`,subtitle:`(Xác nhận điều chuyển nội bộ)`,expectedUserId:e.fromManagerId||e.toManagerId||null,expectedName:l||u||`....................`,sigData:s||c,color:`#0f766e`}):(f||h.push({roleKey:`DELIVERER_MANAGER`,title:`TRƯỞNG ĐƠN VỊ GIAO`,subtitle:`(Xác nhận đồng ý giao)`,expectedUserId:e.fromManagerId||null,expectedName:l||`....................`,sigData:s,color:`#0f766e`}),p||h.push({roleKey:`RECEIVER_MANAGER`,title:`TRƯỞNG ĐƠN VỊ NHẬN`,subtitle:`(Đề nghị tiếp nhận)`,expectedUserId:e.toManagerId||null,expectedName:u||`....................`,sigData:c,color:`#1d4ed8`})),m||h.push({roleKey:`DIRECTOR`,title:`BAN LÃNH ĐẠO PHÊ DUYỆT`,subtitle:`(Chấp thuận điều chuyển)`,expectedUserId:e.directorId||null,expectedName:d||`....................`,sigData:o.DIRECTOR||null,color:`#0b3b8c`}),h.length===0)return``;let g=yt(h),_=`${(100/Math.max(g.length,1)).toFixed(2)}%`;return`<table class="sig-table"><tr>${g.map(t=>`
        <td style="width:${_};">
          <div class="sig-role-title">${q(t.title)}</div>
          <div class="sig-role-sub">${q(t.subtitle)}</div>
          ${Q(t.sigData,i,t.title,{isSamplePreview:a,sampleTitle:pn(t.sigData,t.expectedName),color:t.color})}
          <div class="sig-name">${Y(pn(t.sigData,t.expectedName))}</div>
          ${mn(t.sigData,``,i,{isSamplePreview:a,sampleTime:e.sampleSignedAt})}
        </td>`).join(``)}</tr></table>`})()}
  `;return $({title:`Giay_de_nghi_dieu_chuyen_${n}`,docNumberLineHtml:`Số: ${Y(n,`mono`)}`,headerDateHtml:`Hà Nội, ngày ${t.day} tháng ${t.month} năm ${t.year}`,bodyHtml:f,footerLeftHtml:`Giấy đề nghị điều chuyển (${n})`})},Dr=e=>{if(!e)return``;let t=String(e).trim();if(!t)return``;let n=t.match(/^(\d{4})/);if(n)return n[1];let r=t.match(/\/(\d{4})$/);if(r)return r[1];let i=new Date(t);return Number.isNaN(i.getTime())?``:String(i.getFullYear())},Or=(e,t,n)=>{if(e?.asset_class===`FIXED_ASSET`)return`FIXED_ASSET`;if(e?.asset_class===`TOOL`)return`TOOL`;let r=e?.category_id||t?.category_id||t?.default_asset_category_id||t?.default_tool_category_id||null;if(r&&n?.size>0){let e=te(r,n);if(e===`FIXED_ASSET`||e===`TOOL`)return e}return t?.default_tool_category_id||t?.tracking_mode===`BULK`?`TOOL`:e&&Number(e.original_cost||0)>=3e7?`FIXED_ASSET`:`TOOL`},kr={groupByCategory:!0,groupByUsingDept:!1,groupByCommissionedYear:!0,groupByCondition:!1,conditionDisplay:`neutral`,inventoryCodeDisplay:`full`,yearDisplay:`auto`,extraBlankRows:0},Ar={default:{label:`Mặc định`,options:{...kr}},field_stocktake:{label:`Kiểm kê thực địa`,options:{groupByCategory:!0,groupByUsingDept:!1,groupByCommissionedYear:!0,groupByCondition:!1,conditionDisplay:`abnormal_only`,inventoryCodeDisplay:`full`,yearDisplay:`auto`,extraBlankRows:5}},compact_summary:{label:`Tổng hợp gọn`,options:{groupByCategory:!0,groupByUsingDept:!1,groupByCommissionedYear:!0,groupByCondition:!0,conditionDisplay:`neutral`,inventoryCodeDisplay:`compact`,yearDisplay:`auto`,extraBlankRows:0}}},jr=(e={})=>{let t=e&&typeof e==`object`?e:{},n=[`neutral`,`abnormal_only`,`blank`].includes(t.conditionDisplay)?t.conditionDisplay:kr.conditionDisplay,r=[`full`,`compact`,`blank`].includes(t.inventoryCodeDisplay)?t.inventoryCodeDisplay:kr.inventoryCodeDisplay,i=[`auto`,`blank`].includes(t.yearDisplay)?t.yearDisplay:kr.yearDisplay,a=Number(t.extraBlankRows),o=Number.isFinite(a)&&a>0?Math.min(20,Math.floor(a)):0;return{groupByCategory:t.groupByCategory===void 0?kr.groupByCategory:!!t.groupByCategory,groupByUsingDept:t.groupByUsingDept===void 0?kr.groupByUsingDept:!!t.groupByUsingDept,groupByCommissionedYear:t.groupByCommissionedYear===void 0?kr.groupByCommissionedYear:!!t.groupByCommissionedYear,groupByCondition:t.groupByCondition===void 0?kr.groupByCondition:!!t.groupByCondition,conditionDisplay:n,inventoryCodeDisplay:r,yearDisplay:i,extraBlankRows:o}},Mr=(e=``)=>{let t=String(e||``).toUpperCase();return!t||t===`IN_USE`||t===`IN_STOCK`},Nr=(e,t=``,n=`neutral`)=>{if(n===`blank`)return``;let r=String(t||``).trim();if(r)return r;if(!e)return``;let i=String(e.status||``).toUpperCase();return n===`abnormal_only`&&Mr(i)?``:i===`BROKEN`?`Bị hỏng`:i===`PENDING_LIQUIDATION`?`Chờ thanh lý`:i===`MAINTENANCE`?`Đang bảo trì`:i===`LOST`?`Mất / Thất lạc`:i===`IN_STOCK`?`Tại kho / Chưa sử dụng`:i===`IN_USE`?`Đang sử dụng`:qn[i]||``},Pr=(e=``,t=``,n=`neutral`)=>n===`blank`?``:String(t||``).trim()||(n===`abnormal_only`?``:e),Fr=(e=[],t=`full`)=>{if(t===`blank`)return``;let n=[];return(e||[]).forEach(e=>{let t=String(e||``).trim();t&&!n.includes(t)&&n.push(t)}),t===`compact`&&n.length>5?`${n.slice(0,2).join(`, `)}, ... (${n.length} mã)`:n.join(`, `)},Ir=(e,t)=>{let n=Array.from(e.entries()).filter(([e])=>e);if(n.length===0)return``;if(n.length===1){let[e,r]=n[0];if(r===t||n.length===1)return e}return n.sort((e,t)=>t[1]-e[1]),n.map(([e,t])=>`${e}: ${t}`).join(`; `)},Lr=e=>{let t=Array.from(e.entries()).filter(([e])=>e);return t.length===0?``:t.length===1?t[0][0]:t.map(([e,t])=>`${e} (${t})`).join(`, `)},Rr=(e=[],t={})=>{let n=jr(t),r=new Map;return e.forEach((e,t)=>{let i=n.groupByCategory?e._categoryName||e.name||`---`:e._individualName||e.name||`---`,a=e._conditionResolved===void 0?n.conditionDisplay===`blank`||n.conditionDisplay===`abnormal_only`&&e._isNormalWithoutNote?``:e.conditionNote||``:e._conditionResolved,o=n.yearDisplay===`blank`?``:String(e.commissionedYear||``).trim(),s=String(e.unit||``).trim().toLowerCase(),c=String(e.unitName||``).trim(),l=[s];n.groupByCategory?l.push(String(e._groupKey||i||``).trim().toLowerCase()):l.push(String(e._individualKey||`${e._groupKey||i}__${t}`).trim().toLowerCase()),n.groupByUsingDept||l.push(c.toLowerCase()),n.groupByCommissionedYear||l.push(o),n.groupByCondition||l.push(String(a||``).trim().toLowerCase());let u=l.join(`||`);r.has(u)||r.set(u,{toolCodeCol:``,name:i,unit:e.unit||`Cái`,quantity:0,_years:[],_deptCounts:new Map,_codes:[],_condCounts:new Map,_usageCondCounts:new Map});let d=r.get(u),f=Number(e.quantity),p=Number.isFinite(f)?f:0;d.quantity+=p,o&&o.split(`,`).forEach(e=>{let t=e.trim();t&&!d._years.includes(t)&&d._years.push(t)}),c&&d._deptCounts.set(c,(d._deptCounts.get(c)||0)+p),(e._codes||[]).forEach(e=>{let t=String(e||``).trim();t&&!d._codes.includes(t)&&d._codes.push(t)}),a&&d._condCounts.set(a,(d._condCounts.get(a)||0)+p);let m=String(e.usageCondition||``).trim();m&&d._usageCondCounts.set(m,(d._usageCondCounts.get(m)||0)+p)}),Array.from(r.values()).map(e=>{let t=[...e._years].sort((e,t)=>{let n=Number(e),r=Number(t);return Number.isFinite(n)&&Number.isFinite(r)?n-r:e.localeCompare(t,`vi`)});return{toolCodeCol:``,name:e.name,unit:e.unit,quantity:e.quantity,commissionedYear:n.yearDisplay===`blank`?``:t.join(`, `),unitName:n.groupByUsingDept?Lr(e._deptCounts):Array.from(e._deptCounts.keys())[0]||``,inventoryCode:Fr(e._codes,n.inventoryCodeDisplay),conditionNote:n.conditionDisplay===`blank`?``:n.groupByCondition?Ir(e._condCounts,e.quantity):Array.from(e._condCounts.keys())[0]||``,usageCondition:n.conditionDisplay===`blank`?``:n.groupByCondition?Ir(e._usageCondCounts,e.quantity):Array.from(e._usageCondCounts.keys())[0]||``}})},zr=({loc:e,usingDept:t,noUsingDept:n=!1,managingDept:r,fallback:i=zt}={})=>e&&t?`${e.name} (${t.name})`:e&&n?`${e.name} (Không có ĐV sử dụng)`:e&&r?`${e.name} (${r.name})`:e?e.name:t?t.name:n?`Công ty (Không có ĐV sử dụng)`:r?r.name:i,Br=(e={},t={})=>{let n=e.assets||[],r=e.itemDefinitions||[],i=e.categories||[],a=e.departments||[],o=e.locations||[],s=e.profiles||[],c=new Map(r.map(e=>[e.id,e])),l=new Map(i.map(e=>[e.id,e])),u=new Map(a.map(e=>[e.id,e])),d=new Map(o.map(e=>[e.id,e])),f=new Map(s.map(e=>[e.id,e])),p=In(a),m=t.categoryId?k(t.categoryId,i):null,h=t.departmentId||``,g=h?re(h,a):null,_=t.usingDepartmentId||``,v=_===y,x=!v&&_?re(_,a):null,S=t.locationId||``,C=S?w(S,o):null,T=n.filter(e=>{if(!e||String(e.status||``).toUpperCase()===`LIQUIDATED`)return!1;let t=e.item_definition_id?c.get(e.item_definition_id):null;if(Or(e,t,l)!==`FIXED_ASSET`||m&&!m.has(e.category_id||t?.category_id))return!1;let n=e.location_id||e.current_location_id||``;if(C&&!C.has(n))return!1;if(g){let n=z(e,t,l,f,d,u);if(!g.has(n||``))return!1}if(v){if(V(e,f,u))return!1}else if(x){let t=V(e,f,u);if(!x.has(t||``))return!1}return!0});T.sort((e,t)=>{let n=V(e,f,u)||``,r=V(t,f,u)||``,i=n?p.get(n)??2**53-1:2**53-1,a=r?p.get(r)??2**53-1:2**53-1;if(i!==a)return i-a;let o=n&&u.get(n)?.name||``,s=r&&u.get(r)?.name||``,c=o.localeCompare(s,`vi`);if(c!==0)return c;let l=String(e.name||``).localeCompare(String(t.name||``),`vi`);return l===0?String(e.asset_code||``).localeCompare(String(t.asset_code||``),`vi`):l});let E=T.map(e=>{let t=e.item_definition_id?c.get(e.item_definition_id):null,n=V(e,f,u),r=n?u.get(n):null,i=e.location_id||e.current_location_id||``,a=i?d.get(i):null;return{assetCodeCol:``,name:e.name||t?.name||`---`,originCountry:``,manufactureYear:Dr(e.purchased_date),commissionedYear:Dr(e.commissioned_date),unitName:r?.name||(e.status===`IN_STOCK`?a?.name?`Tại kho (${a.name})`:`Chưa sử dụng / Tại kho`:a?.name||``),inventoryCode:String(e.asset_code||``).trim(),conditionNote:Nr(e,``),usageCondition:b(e.usage_condition||(e.status===`IN_STOCK`?`UNUSED`:`NORMAL`))}}),D=new Set,O=!1;T.forEach(e=>{let t=z(e,e.item_definition_id?c.get(e.item_definition_id):null,l,f,d,u);t?D.add(t):O=!0});let A=`Toàn Công ty`;if(h&&u.get(h))A=u.get(h).name;else if(!O&&D.size===1){let e=Array.from(D)[0];u.get(e)&&(A=u.get(e).name)}let j=t.categoryId&&l.get(t.categoryId)?l.get(t.categoryId).name:`Tài sản cố định`,M=zr({loc:S?d.get(S):null,usingDept:!v&&_?u.get(_):null,noUsingDept:v,managingDept:h?u.get(h):null,fallback:zt});return{code:`BM-MS08`,title:`Kiểm kê tài sản cố định`,categoryLabel:j,managingDeptLabel:A,locationId:S,scopeLabel:M,snapshotAt:t.toDate||new Date().toISOString(),rows:E}},Vr=(e={},t={})=>{let n=e.assets||[],r=e.itemDefinitions||[],i=e.categories||[],a=e.departments||[],o=e.locations||[],s=e.profiles||[],c=e.inventoryStocks||[],l=e.itemAllocations||[],u=new Map(r.map(e=>[e.id,e])),d=new Map(i.map(e=>[e.id,e])),f=new Map(a.map(e=>[e.id,e])),p=new Map(o.map(e=>[e.id,e])),m=new Map(s.map(e=>[e.id,e])),h=In(a),g=t.categoryId?k(t.categoryId,i):null,_=t.departmentId||``,v=_?re(_,a):null,x=t.usingDepartmentId||``,S=x===y,C=!S&&x?re(x,a):null,T=t.locationId||``,E=T?w(T,o):null,D=jr(t.bm09Options),O=[];n.forEach(e=>{if(!e||String(e.status||``).toUpperCase()===`LIQUIDATED`)return;let t=e.item_definition_id?u.get(e.item_definition_id):null;if(Or(e,t,d)!==`TOOL`||g&&!g.has(e.category_id||t?.category_id))return;let n=e.location_id||e.current_location_id||``;if(E&&!E.has(n))return;if(v){let n=z(e,t,d,m,p,f);if(!v.has(n||``))return}let r=V(e,m,f);if(S){if(r)return}else if(C&&!C.has(r||``))return;let i=r?f.get(r):null,a=n?p.get(n):null,o=z(e,t,d,m,p,f);O.push({_groupKey:t?.id||e.item_definition_id||e.name||``,_individualKey:e.id||e.asset_code||e.name||``,_categoryName:t?.name||e.name||`---`,_individualName:e.name||t?.name||`---`,_orgOrder:r?h.get(r)??2**53-1:2**53-1,_managingDeptId:o||null,name:t?.name||e.name||`---`,unit:t?.unit||`Cái`,quantity:1,commissionedYear:Dr(e.commissioned_date),unitName:i?.name||(e.status===`IN_STOCK`?a?.name?`Tại kho (${a.name})`:`Chưa sử dụng / Tại kho`:a?.name||``),_codes:e.asset_code?[String(e.asset_code).trim()]:[],conditionNote:Nr(e,``,D.conditionDisplay),_conditionResolved:Nr(e,``,D.conditionDisplay),usageCondition:b(e.usage_condition||(e.status===`IN_STOCK`?`UNUSED`:`NORMAL`))})}),c.forEach(e=>{let t=Number(e.quantity_on_hand??e.quantity??0);if(!(t>0))return;let n=e.item_definition_id?u.get(e.item_definition_id):null;if(!n||Or(null,n,d)!==`TOOL`||n.tracking_mode!==`BULK`||g&&!g.has(n.category_id||n.default_tool_category_id)||E&&!E.has(e.location_id||``)||x&&!S)return;if(v){let e=F(n.category_id||n.default_tool_category_id,d,f);if(!v.has(e||``))return}let r=e.location_id?p.get(e.location_id):null,i=F(n.category_id||n.default_tool_category_id,d,f),a=Pr(`Tại kho / Chưa sử dụng`,``,D.conditionDisplay);O.push({_groupKey:n.id||n.name||``,_individualKey:`stock_${e.id||n.id||``}_${e.location_id||``}`,_categoryName:n.name||`---`,_individualName:n.name||`---`,_orgOrder:2**53-1,_managingDeptId:i||null,name:n.name||`---`,unit:n.unit||`Cái`,quantity:t,commissionedYear:``,unitName:r?.name?`Tại kho (${r.name})`:`Chưa sử dụng / Tại kho`,_codes:[],conditionNote:a,_conditionResolved:a,usageCondition:b(`UNUSED`)})}),l.forEach(e=>{let t=Number(e.quantity??e.quantity_allocated??0);if(!(t>0))return;let n=e.item_definition_id?u.get(e.item_definition_id):null;if(!n||Or(null,n,d)!==`TOOL`||n.tracking_mode!==`BULK`||g&&!g.has(n.category_id||n.default_tool_category_id)||E&&!E.has(e.location_id||``))return;let r=e.holder_id?m.get(e.holder_id):null,i=e.department_id||(r?I(r,f):null)||null;if(S){if(i)return}else if(C&&!C.has(i||``))return;if(v){let e=F(n.category_id||n.default_tool_category_id,d,f);if(!v.has(e||``))return}let a=i?f.get(i):null,o=F(n.category_id||n.default_tool_category_id,d,f),s=Pr(`Đang sử dụng`,``,D.conditionDisplay);O.push({_groupKey:n.id||n.name||``,_individualKey:`alloc_${e.id||n.id||``}_${e.holder_id||``}`,_categoryName:n.name||`---`,_individualName:n.name||`---`,_orgOrder:i?h.get(i)??2**53-1:2**53-1,_managingDeptId:o||null,name:n.name||`---`,unit:n.unit||`Cái`,quantity:t,commissionedYear:Dr(e.allocated_at||e.created_at),unitName:a?.name||``,_codes:[],conditionNote:s,_conditionResolved:s,usageCondition:b(`NORMAL`)})}),O.sort((e,t)=>{if(e._orgOrder!==t._orgOrder)return e._orgOrder-t._orgOrder;let n=String(e.unitName||``).localeCompare(String(t.unitName||``),`vi`);return n===0?String(e.name||``).localeCompare(String(t.name||``),`vi`):n});let A=new Set(O.map(e=>e._managingDeptId).filter(Boolean)),j=O.some(e=>!e._managingDeptId),M=`Toàn Công ty`;if(_&&f.get(_))M=f.get(_).name;else if(!j&&A.size===1){let e=Array.from(A)[0];f.get(e)&&(M=f.get(e).name)}let N=t.categoryId&&d.get(t.categoryId)?d.get(t.categoryId).name:`Công cụ dụng cụ`,P=zr({loc:T?p.get(T):null,usingDept:!S&&x?f.get(x):null,noUsingDept:S,managingDept:_?f.get(_):null,fallback:zt});return{code:`BM-MS09`,title:`Kiểm kê công cụ dụng cụ`,categoryLabel:N,managingDeptLabel:M,locationId:T,scopeLabel:P,snapshotAt:t.toDate||new Date().toISOString(),bm09Options:D,extraBlankRows:D.extraBlankRows,rows:Rr(O,D)}},Hr=(e={},t={})=>{let n=t.employeeId||``,r=e.assets||[],i=e.itemDefinitions||[],a=e.categories||[],o=e.departments||[],s=e.locations||[],c=e.profiles||[],l=e.itemAllocations||[],u=new Map(i.map(e=>[e.id,e])),d=new Map(a.map(e=>[e.id,e])),f=new Map(o.map(e=>[e.id,e])),p=new Map(s.map(e=>[e.id,e])),m=new Map(c.map(e=>[e.id,e])),h=jr(t.bm09Options),g=t.categoryId?k(t.categoryId,a):null,_=t.locationId||``,v=_?w(_,s):null,y=n?m.get(n):null,b=y?y.department_id||I(y,f):null,x=b?f.get(b):null,S=y?.employee_code?` (${y.employee_code})`:``,C=y?`${y.full_name||`---`}${S}`:``,T=y?.job_position?String(y.job_position).trim():``,E=y?T?`${T}: ${C}`:C:``,D=x?.name||y?.department_name||``,O=t.categoryId&&d.get(t.categoryId)?d.get(t.categoryId).name:`Công cụ dụng cụ`;if(!n)return{code:`BM-MS09-CN`,title:`Kiểm kê công cụ dụng cụ cá nhân`,employeeId:``,employeeLabel:``,employeeDeptLabel:``,categoryLabel:O,managingDeptLabel:`Toàn Công ty`,scopeLabel:`........................`,snapshotAt:t.toDate||new Date().toISOString(),bm09Options:h,extraBlankRows:h.extraBlankRows,rows:[]};let A=[];r.forEach(e=>{if(!e||String(e.status||``).toUpperCase()===`LIQUIDATED`||e.current_holder_id!==n)return;let t=e.item_definition_id?u.get(e.item_definition_id):null;if(Or(e,t,d)!==`TOOL`||g&&!g.has(e.category_id||t?.category_id))return;let r=e.location_id||e.current_location_id||``;if(v&&!v.has(r))return;let i=V(e,m,f)||b||null,a=i?f.get(i):null,o=z(e,t,d,m,p,f),s=Nr(e,``,h.conditionDisplay);A.push({_groupKey:t?.id||e.item_definition_id||e.name||``,_individualKey:e.id||e.asset_code||e.name||``,_categoryName:t?.name||e.name||`---`,_individualName:e.name||t?.name||`---`,_managingDeptId:o||null,name:t?.name||e.name||`---`,unit:t?.unit||`Cái`,quantity:1,commissionedYear:Dr(e.commissioned_date),unitName:a?.name||D||``,_codes:e.asset_code?[String(e.asset_code).trim()]:[],conditionNote:s,_conditionResolved:s})}),l.forEach(e=>{if(!e||e.holder_id!==n)return;let t=Number(e.quantity??e.quantity_allocated??0);if(!(t>0))return;let r=e.item_definition_id?u.get(e.item_definition_id):null;if(!r||Or(null,r,d)!==`TOOL`||r.tracking_mode!==`BULK`||g&&!g.has(r.category_id||r.default_tool_category_id)||v&&!v.has(e.location_id||``))return;let i=e.department_id||b||null,a=i?f.get(i):null,o=F(r.category_id||r.default_tool_category_id,d,f),s=Pr(`Đang sử dụng`,``,h.conditionDisplay);A.push({_groupKey:r.id||r.name||``,_individualKey:`alloc_${e.id||r.id||``}_${n}`,_categoryName:r.name||`---`,_individualName:r.name||`---`,_managingDeptId:o||null,name:r.name||`---`,unit:r.unit||`Cái`,quantity:t,commissionedYear:Dr(e.allocated_at||e.created_at),unitName:a?.name||D||``,_codes:[],conditionNote:s,_conditionResolved:s})}),A.sort((e,t)=>String(e.name||``).localeCompare(String(t.name||``),`vi`));let j=new Set(A.map(e=>e._managingDeptId).filter(Boolean)),M=A.some(e=>!e._managingDeptId),N=`Toàn Công ty`;if(!M&&j.size===1){let e=Array.from(j)[0];f.get(e)&&(N=f.get(e).name)}let P=_&&p.get(_)?p.get(_).name:`Công ty`;return{code:`BM-MS09-CN`,title:`Kiểm kê công cụ dụng cụ cá nhân`,employeeId:n,employeeLabel:E,employeeDeptLabel:D,categoryLabel:O,managingDeptLabel:N,locationId:_,scopeLabel:P,snapshotAt:t.toDate||new Date().toISOString(),bm09Options:h,extraBlankRows:h.extraBlankRows,rows:Rr(A,h)}},Ur=(e,t={},n={})=>{if(!e)return{};let r=t.assets||[],i=t.itemDefinitions||[],a=t.categories||[],o=t.locations||[],s=t.departments||[],c=t.profiles||[],l=new Map(r.map(e=>[e.id,e])),u=new Map(i.map(e=>[e.id,e])),d=new Map(a.map(e=>[e.id,e])),f=new Map(o.map(e=>[e.id,e])),p=new Map(s.map(e=>[e.id,e])),m=new Map(c.map(e=>[e.id,e])),h=In(s),g=n.locationId||``,_=g?w(g,o):null,v=g?f.get(g):null,x=n.usingDepartmentId||``,S=x===y,C=!S&&x?re(x,s):null,T=!S&&x?p.get(x):null,E=`Toàn Công ty`;v||T||S?E=zr({loc:v,usingDept:T,noUsingDept:S,fallback:`Toàn Công ty`}):e.scope_type===`CUSTOM`||jt(e.scope_filters)||e.scope_type===`LOCATION`&&Array.isArray(e.location_ids)&&e.location_ids.length>0||[`USING_DEPARTMENT`,`MANAGING_DEPARTMENT`].includes(e.scope_type)?E=Lt(e,{deptMap:p,locMap:f,profMap:m})||`Toàn Công ty`:e.scope_type===`LOCATION`&&e.location_id?E=f.get(e.location_id)?.name||`---`:e.scope_type===`DEPARTMENT`&&e.department_id?E=`Đơn vị: ${p.get(e.department_id)?.name||`---`}`:e.scope_type===`EMPLOYEE`&&e.employee_id&&(E=`Nhân sự: ${m.get(e.employee_id)?.full_name||`---`}`);let D=jr(n.bm09Options),O=n.employeeId||(e.scope_type===`EMPLOYEE`?e.employee_id:``)||``,k=O?m.get(O):null,A=k?k.department_id||I(k,p):null,j=A&&p.get(A)?.name||k?.department_name||``,M=(e.stocktake_items||[]).filter(t=>{let n=t.asset_id?l.get(t.asset_id):null;if(_){let e=t.location_id||n?.location_id||n?.current_location_id||``;if(!_.has(e))return!1}if(S||C){let r=t.snapshot_holder_id?m.get(t.snapshot_holder_id):null,i=(n?V(n,m,p):null)||(r?I(r,p):null)||(n?.status===`IN_STOCK`?null:e.department_id)||null;if(S&&i||!S&&C&&!C.has(i||``))return!1}return!0}),N=[],P=[],L=[],R=new Set,ee=new Set,B=new Set,te=!1,ne=!1,ie=!1,H=M.map(t=>{let n=t.asset_id?l.get(t.asset_id):null,r=u.get(t.item_definition_id),i=t.location_id?f.get(t.location_id):null,a=t.snapshot_holder_id?m.get(t.snapshot_holder_id):null,o=Number(t.system_quantity||0),s=t.counted_quantity===null||t.counted_quantity===void 0?null:Number(t.counted_quantity),c=s===null?null:s-o,g=Or(n,r,d),_=(n?V(n,m,p):null)||(a?I(a,p):null)||(n?.status===`IN_STOCK`?null:e.department_id)||null,v=(_?p.get(_):null)?.name||(n?.status===`IN_STOCK`?`Chưa sử dụng / Tại kho`:i?.name||``),y=t.discrepancy_reason||t.notes||``,x=Nr(n,y,`neutral`),S=n?Nr(n,y,D.conditionDisplay):Pr(`Đang sử dụng`,y,D.conditionDisplay),C=b(n?n.usage_condition||(n.status===`IN_STOCK`?`UNUSED`:`NORMAL`):`NORMAL`),w=n?z(n,r,d,m,f,p):F(r?.category_id||r?.default_asset_category_id||r?.default_tool_category_id,d,p);if(g===`FIXED_ASSET`)w?R.add(w):te=!0,N.push({_orgOrder:_?h.get(_)??2**53-1:2**53-1,assetCodeCol:``,name:n?.name||r?.name||`---`,originCountry:``,manufactureYear:Dr(n?.purchased_date),commissionedYear:Dr(n?.commissioned_date),unitName:v,inventoryCode:String(n?.asset_code||``).trim(),conditionNote:x,usageCondition:C});else{w?ee.add(w):ne=!0;let e=s===null?o:s,i={_groupKey:r?.id||n?.item_definition_id||r?.name||n?.name||``,_individualKey:n?.id||t.id||`${r?.id||``}_${t.location_id||``}`,_categoryName:r?.name||n?.name||`---`,_individualName:n?.name||r?.name||`---`,_orgOrder:_?h.get(_)??2**53-1:2**53-1,name:r?.name||n?.name||`---`,unit:r?.unit||`Cái`,quantity:e,commissionedYear:Dr(n?.commissioned_date),unitName:v,_codes:n?.asset_code?[String(n.asset_code).trim()]:[],conditionNote:S,_conditionResolved:S,usageCondition:C};P.push(i);let a=t.snapshot_holder_id||n?.current_holder_id||``;O&&a===O&&(w?B.add(w):ie=!0,L.push(i))}return{id:t.id,code:$t(n,r),name:n?.name||r?.name||`---`,unit:r?.unit||`Cái`,trackingMode:t.tracking_mode,holderOrLoc:a?`${a.full_name}${i?` (${i.name})`:``}`:i?.name||`---`,systemQty:o,countedQty:s,variance:c,reason:t.discrepancy_reason||t.notes||``,adjustments:(t.stocktake_adjustments||[]).map(e=>({type:e.adjustment_type,delta:Number(e.quantity_delta||0),targetStatus:e.target_status||``,targetHolder:e.target_holder_id?m.get(e.target_holder_id)?.full_name:``,targetLocation:e.target_location_id?f.get(e.target_location_id)?.name:``,isApplied:!!e.is_applied,notes:e.notes||``}))}});N.sort((e,t)=>{if(e._orgOrder!==t._orgOrder)return e._orgOrder-t._orgOrder;let n=String(e.unitName||``).localeCompare(String(t.unitName||``),`vi`);if(n!==0)return n;let r=String(e.name||``).localeCompare(String(t.name||``),`vi`);return r===0?String(e.inventoryCode||``).localeCompare(String(t.inventoryCode||``),`vi`):r}),P.sort((e,t)=>{if(e._orgOrder!==t._orgOrder)return e._orgOrder-t._orgOrder;let n=String(e.unitName||``).localeCompare(String(t.unitName||``),`vi`);return n===0?String(e.name||``).localeCompare(String(t.name||``),`vi`):n});let ae=new Date(e.snapshot_at||e.created_at||Date.now()).getFullYear(),oe={code:e.official_doc_number||e.code||`KK-PREVIEW`,rawCode:e.code||``,officialDocNumber:e.official_doc_number||null,decisionNumber:e.official_doc_number||`..../${ae}/QĐ-BKK/HEM EMM`,title:e.title||`Kiểm kê định kỳ TSCĐ & CCDC`,scopeLabel:E,snapshotAt:e.snapshot_at||e.created_at,approvedAt:e.approved_at||null,status:e.status||`IN_PROGRESS`,notes:e.notes||``,creatorName:e.created_by?m.get(e.created_by)?.full_name:``,approverName:e.approved_by?m.get(e.approved_by)?.full_name:``,directorName:sn(c)?.full_name||``,committeeMembers:[{role:`Trưởng ban kiểm kê`,name:sn(c)?.full_name||`Phó Tổng Giám đốc`,dept:`DH · Ban Điều hành`},{role:`Phó ban thường trực`,name:`Trưởng phòng Tài chính kế toán`,dept:`TC · Phòng Tài chính kế toán`},{role:`Ủy viên kiểm soát`,name:`Trưởng Bộ phận Kiểm soát nội bộ`,dept:`KS · Bộ phận Kiểm soát nội bộ`},{role:`Ủy viên / Thư ký`,name:`Trưởng phòng Hành chính nhân sự`,dept:`HC · Phòng Hành chính nhân sự`},{role:`Ủy viên chuyên môn`,name:`Trưởng Bộ phận Công nghệ thông tin`,dept:`IT · Bộ phận Công nghệ thông tin`},{role:`Ủy viên kỹ thuật`,name:`Trưởng phòng Kỹ thuật`,dept:`KT · Phòng Kỹ thuật`},{role:`Ủy viên sản xuất`,name:`Quản đốc Xưởng Sản xuất`,dept:`SX · Xưởng Sản xuất`}],rows:H},se=(t,n)=>{if(e.department_id&&p.get(e.department_id))return p.get(e.department_id).name;if(!n&&t.size===1){let e=Array.from(t)[0];if(p.get(e))return p.get(e).name}return`Toàn Công ty`},ce=k?.employee_code?` (${k.employee_code})`:``,le=k?`${k.full_name||`---`}${ce}`:``,ue=k?.job_position?String(k.job_position).trim():``,de=k?ue?`${ue}: ${le}`:le:``;return{stocktakeDecisionData:oe,stocktakeMinutesData:oe,stocktakeVarianceData:oe,stocktakeFixedBm08Data:{...oe,code:`${oe.code}-MS08`,categoryLabel:`Tài sản cố định`,managingDeptLabel:se(R,te),rows:N.map(({_orgOrder:e,...t})=>t)},stocktakeFixedBm08V2Data:{...oe,code:`${oe.code}-MS08.2`,categoryLabel:`Tài sản cố định`,managingDeptLabel:se(R,te),rows:N.map(({_orgOrder:e,...t})=>t)},stocktakeToolBm09Data:{...oe,code:`${oe.code}-MS09`,categoryLabel:`Công cụ dụng cụ`,managingDeptLabel:se(ee,ne),bm09Options:D,extraBlankRows:D.extraBlankRows,rows:Rr(P,D)},stocktakeToolBm09V2Data:{...oe,code:`${oe.code}-MS09.2`,categoryLabel:`Công cụ dụng cụ`,managingDeptLabel:se(ee,ne),bm09Options:D,extraBlankRows:D.extraBlankRows,rows:Rr(P,D)},stocktakeToolPersonalBm09CnData:{...oe,code:`${oe.code}-MS09-CN`,employeeId:O,employeeLabel:de,employeeDeptLabel:j,categoryLabel:`Công cụ dụng cụ`,managingDeptLabel:se(B,ie),scopeLabel:v?v.name:`Công ty`,locationId:g,bm09Options:D,extraBlankRows:D.extraBlankRows,rows:Rr(L,D)}}},Wr=(e={})=>{let t=Z(e.snapshotAt||e.docDate),n=e.decisionNumber||`..../${t.year}/QĐ-BKK/HEM EMM`,r=e.mode===`paper`?`paper`:`digital`,i=!!e.isSamplePreview,a=e.signatures||{},o=e.directorName||(i?`Tổng Giám đốc`:``),s=Array.isArray(e.committeeMembers)&&e.committeeMembers.length>0?e.committeeMembers:[{role:`Trưởng ban kiểm kê`,name:`Phó Tổng Giám đốc`,dept:`DH · Ban Điều hành`},{role:`Phó ban thường trực`,name:`Trưởng phòng Tài chính kế toán`,dept:`TC · Phòng Tài chính kế toán`},{role:`Ủy viên kiểm soát`,name:`Trưởng Bộ phận Kiểm soát nội bộ`,dept:`KS · Bộ phận Kiểm soát nội bộ`},{role:`Ủy viên / Thư ký`,name:`Trưởng phòng Hành chính nhân sự`,dept:`HC · Phòng Hành chính nhân sự`},{role:`Ủy viên chuyên môn`,name:`Trưởng Bộ phận Công nghệ thông tin`,dept:`IT · Bộ phận Công nghệ thông tin`},{role:`Ủy viên kỹ thuật`,name:`Trưởng phòng Kỹ thuật`,dept:`KT · Phòng Kỹ thuật`},{role:`Ủy viên sản xuất`,name:`Quản đốc Xưởng Sản xuất`,dept:`SX · Xưởng Sản xuất`}],c=`
    <div class="doc-title-block">
      <div class="doc-title-main">QUYẾT ĐỊNH</div>
      <div class="doc-title-sub">Về việc thành lập Ban kiểm kê tài sản cố định, công cụ dụng cụ và hàng tồn kho</div>
      <div class="doc-title-rule"></div>
    </div>

    <div class="text-center font-bold" style="margin:8px 0 10px;line-height:1.4;">
      TỔNG GIÁM ĐỐC<br/>${Rt}
    </div>

    <div class="para para-indent italic">Căn cứ Điều lệ tổ chức và hoạt động của ${zt};</div>
    <div class="para para-indent italic">Căn cứ Quy định quản lý, sử dụng Tài sản cố định và Công cụ dụng cụ hiện hành;</div>
    <div class="para para-indent italic">Xét yêu cầu công tác kiểm kê định kỳ / đột xuất (${Y(e.title||`Đợt kiểm kê tài sản`)});</div>

    <div class="text-center font-bold" style="font-size:14px;margin:10px 0 8px;">QUYẾT ĐỊNH:</div>

    <div class="para para-indent">
      <span class="font-bold">Điều 1.</span> Thành lập Ban kiểm kê tài sản cố định, công cụ dụng cụ và vật tư tại ${Y(e.scopeLabel||`Toàn Công ty`,`font-bold`)} gồm các chức danh đại diện sau:
    </div>

    <table class="data-table">
      <thead>
        <tr>
          <th style="width:40px;">STT</th>
          <th style="width:28%;">Chức danh / Thành viên</th>
          <th style="width:36%;">Đơn vị công tác</th>
          <th>Nhiệm vụ trong Ban kiểm kê</th>
        </tr>
      </thead>
      <tbody>
        ${s.map((e,t)=>`
          <tr>
            <td class="text-center">${t+1}</td>
            <td class="font-bold">${Y(e.name||`---`)}</td>
            <td>${Y(e.dept||`---`)}</td>
            <td>${Y(e.role||`Ủy viên Ban kiểm kê`)}</td>
          </tr>`).join(``)}
      </tbody>
    </table>

    <div class="para para-indent">
      <span class="font-bold">Điều 2.</span> Thời điểm chốt số liệu sổ sách: ${Y(Wt(e.snapshotAt)||`${t.day}/${t.month}/${t.year}`)}. Ban kiểm kê có trách nhiệm kiểm đếm thực tế hiện trạng, đối chiếu số kiểm kê, lập Biên bản kiểm kê và kiến nghị phương án xử lý chênh lệch (nếu có) trình Tổng Giám đốc phê duyệt.
    </div>
    <div class="para para-indent">
      <span class="font-bold">Điều 3.</span> Các Ông/Bà Trưởng các đơn vị có tên tại Điều 1 và Trưởng các phòng ban, phân xưởng chịu trách nhiệm thi hành Quyết định này./.
    </div>

    <table style="width:100%;border-collapse:collapse;margin-top:14px;">
      <tr>
        <td style="width:48%;vertical-align:top;font-size:11.5px;">
          <div class="font-bold italic" style="text-decoration:underline;">Nơi nhận:</div>
          <div>- Như Điều 3;</div>
          <div>- Lưu: Văn thư, Phòng TCKT, Phòng HCNS.</div>
        </td>
        <td style="width:52%;text-align:center;">
          <div class="font-bold">TỔNG GIÁM ĐỐC</div>
          <div class="italic" style="font-size:11px;">(Ký, ghi rõ chức danh và đóng dấu)</div>
          ${Q(a.DIRECTOR,r,`Tổng Giám đốc`,{isSamplePreview:i,sampleTitle:o||`Tổng Giám đốc`,color:`#0b3b8c`})}
          <div class="font-bold">${Y(o||`........................`)}</div>
        </td>
      </tr>
    </table>
  `;return $({title:`QD_Thanh_lap_Ban_kiem_ke_${e.code||`KK`}`,docNumberLineHtml:`Số: ${J(n,`font-bold`)}`,headerDateHtml:`Hà Nội, ngày ${t.day} tháng ${t.month} năm ${t.year}`,bodyHtml:c,footerLeftHtml:`Quyết định thành lập Ban kiểm kê tài sản (${e.code||`KK`})`})},Gr=(e={})=>{let t=Z(e.snapshotAt),n=Array.isArray(e.rows)?e.rows:[],r=n.filter(e=>e.countedQty!==null).length,i=n.filter(e=>e.variance!==null&&e.variance!==0).length,a=e.mode===`paper`?`paper`:`digital`,o=!!e.isSamplePreview,s=e.signatures||{},c=e.creatorName||(o?`Chuyên viên Kiểm soát nội bộ / QLTS`:``),l=e.auditedUnitRep||(o?`Trưởng đơn vị được kiểm kê`:``),u=e.approverName||e.directorName||(o?`Trưởng Ban kiểm kê / Phó Tổng Giám đốc`:``),d=`
    <div class="doc-title-block" style="margin:6px 0 8px;">
      <div class="doc-title-main">BIÊN BẢN KIỂM KÊ ĐỊNH KỲ TÀI SẢN CỐ ĐỊNH &amp; CCDC</div>
      <div class="doc-title-sub">Đợt kiểm kê: ${Y(e.title||`---`)} · Số: ${Y(e.code||`---`,`mono`)}</div>
      <div class="doc-title-rule"></div>
    </div>

    <div class="para para-indent">
      Thời điểm chốt sổ: ${Y(Wt(e.snapshotAt)||`${t.day}/${t.month}/${t.year}`)} ·
      Phạm vi kiểm kê: ${Y(e.scopeLabel||`---`,`font-bold`)} ·
      Tổng hạng mục: ${Y(n.length)} (Đã kiểm đếm: ${Y(r)} · Dòng chênh lệch: ${Y(i)}).
    </div>

    <table class="data-table">
      <thead>
        <tr>
          <th style="width:32px;">STT</th>
          <th style="width:13%;">Mã TS / CCDC</th>
          <th style="width:24%;">Tên tài sản / Công cụ dụng cụ</th>
          <th style="width:55px;">ĐVT</th>
          <th style="width:18%;">Vị trí / Người giữ chốt sổ</th>
          <th style="width:7%;">SL sổ sách</th>
          <th style="width:7%;">SL thực tế</th>
          <th style="width:7%;">Chênh lệch</th>
          <th>Ghi chú / Nguyên nhân</th>
        </tr>
      </thead>
      <tbody>
        ${n.length>0?n.map((e,t)=>`
                <tr>
                  <td class="text-center">${t+1}</td>
                  <td class="mono text-center">${Y(e.code)}</td>
                  <td class="font-bold">${Y(e.name)}</td>
                  <td class="text-center">${Y(e.unit)}</td>
                  <td>${Y(e.holderOrLoc)}</td>
                  <td class="text-right mono">${Y(e.systemQty)}</td>
                  <td class="text-right mono">${Y(e.countedQty??`---`)}</td>
                  <td class="text-right mono font-bold">${e.variance===null?`---`:Y(e.variance>0?`+${e.variance}`:e.variance)}</td>
                  <td>${J(e.reason||`---`)}</td>
                </tr>`).join(``):`<tr><td colspan="9" class="text-center italic">Chưa có danh mục chốt sổ kiểm kê</td></tr>`}
      </tbody>
    </table>

    <table class="sig-table">
      <tr>
        <td style="width:33.33%;">
          <div class="sig-role-title">TỔ KIỂM KÊ / NGƯỜI LẬP</div>
          <div class="sig-role-sub">(Ký, ghi rõ chức danh)</div>
          ${Q(s.CREATOR,a,`Tổ kiểm kê`,{isSamplePreview:o,sampleTitle:c||`Tổ kiểm kê`,color:`#0f172a`})}
          <div class="sig-name">${Y(c||`....................`)}</div>
        </td>
        <td style="width:33.33%;">
          <div class="sig-role-title">ĐẠI DIỆN ĐƠN VỊ ĐƯỢC KIỂM KÊ</div>
          <div class="sig-role-sub">(Xác nhận số thực tế)</div>
          ${Q(s.AUDITED_UNIT,a,`Đơn vị được kiểm kê`,{isSamplePreview:o,sampleTitle:l||`Đơn vị được kiểm kê`,color:`#0f766e`})}
          <div class="sig-name">${Y(l||`....................`)}</div>
        </td>
        <td style="width:33.33%;">
          <div class="sig-role-title">TRƯỞNG BAN KIỂM KÊ / PHÊ DUYỆT</div>
          <div class="sig-role-sub">(Ký duyệt)</div>
          ${Q(s.APPROVER||s.DIRECTOR,a,`Trưởng Ban kiểm kê`,{isSamplePreview:o,sampleTitle:u||`Trưởng Ban kiểm kê`,color:`#0b3b8c`})}
          <div class="sig-name">${Y(u||`....................`)}</div>
        </td>
      </tr>
    </table>
  `;return $({title:`Bien_ban_kiem_ke_${e.code||`KK`}`,orientation:`landscape`,docNumberLineHtml:`Số: ${Y(e.code||`---`,`mono`)}`,headerDateHtml:`Hà Nội, ngày ${t.day} tháng ${t.month} năm ${t.year}`,bodyHtml:d,footerLeftHtml:`Biên bản kiểm kê định kỳ (${e.code||`---`})`})},Kr=(e={})=>{let t=!e.isSamplePreview&&e.scopeLabel?String(e.scopeLabel).trim():`........................`;if(e.isPdfExport){let n=e.exportedAt||new Date,r=n instanceof Date?n:new Date(n),i=Number.isNaN(r.getTime())?new Date:r;return`Thời điểm ${String(i.getHours()).padStart(2,`0`)} giờ ${String(i.getMinutes()).padStart(2,`0`)} phút, ngày ${String(i.getDate()).padStart(2,`0`)} tháng ${String(i.getMonth()+1).padStart(2,`0`)} năm ${i.getFullYear()}, tại ${t}`}return`Thời điểm .... giờ .... phút, ngày .... tháng .... năm ........, tại ${t}`},qr=(e={},t=`---`)=>{let n=String(e.categoryLabel||t||`---`).trim(),r=String(e.employeeLabel||``).trim();if(r){let t=String(e.employeeDeptLabel||``).trim(),i=[];return t&&i.push(t),i.push(r),i.push(`Danh mục kiểm kê: ${n}`),i.join(` · `)}return`Danh mục kiểm kê: ${n}`},Jr=({title:e,formCode:t,heading:n,subHeading:r=``,metaLineHtml:i,subtitleHtml:a,headerCells:o,numberCells:s,rowsHtml:c})=>yn(`<!DOCTYPE html>
<html lang="vi">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${q(e)}</title>
  <style>${gn}
    .bm-inv-code {
      text-align: right;
      font-weight: 700;
      font-size: 12px;
      padding-top: 2px;
    }
    .bm-inv-heading {
      text-align: center;
      font-weight: 700;
      font-size: 14.5px;
      text-transform: uppercase;
      letter-spacing: 0.2px;
      margin: 6px 0 3px;
    }
    .bm-inv-subheading {
      text-align: center;
      font-style: italic;
      font-weight: 400;
      font-size: 11px;
      color: #334155;
      margin: -1px 0 4px;
    }
    .bm-inv-meta {
      text-align: center;
      font-weight: 600;
      font-size: 11px;
      margin: 0 0 3px;
    }
    .bm-inv-sub {
      text-align: center;
      font-weight: 700;
      font-size: 11.5px;
      margin: 0 0 10px;
    }
    .bm-inv-table {
      width: 100%;
      border-collapse: collapse;
      font-size: 10.5px;
      margin-bottom: 14px;
      table-layout: fixed;
      word-wrap: break-word;
    }
    .bm-inv-table th,
    .bm-inv-table td {
      border: 1px solid #111827;
      padding: 4px 4px;
      vertical-align: middle;
    }
    .bm-inv-table thead th {
      font-weight: 700;
      text-align: center;
      background: #f8fafc;
      font-size: 10px;
      line-height: 1.25;
    }
    .bm-inv-table tr.bm-inv-num-row td {
      text-align: center;
      font-weight: 400;
      font-size: 10px;
      padding: 2px 3px;
      background: #ffffff;
    }
    .bm-inv-sig-table {
      width: 100%;
      border-collapse: collapse;
      margin: 12px 0 38px;
      font-size: 10.5px;
      page-break-inside: avoid;
    }
    .bm-inv-sig-table td {
      width: 20%;
      text-align: center;
      vertical-align: top;
      font-weight: 700;
      text-transform: uppercase;
      padding: 3px 3px;
    }
  </style>
</head>
<body>
  <div class="a4-page">
    <table class="header-table" style="margin-bottom:8px;">
      <tr>
        <td class="header-left" style="width:62%;text-align:center;vertical-align:top;padding-right:8px;">
          <div class="company-name">${Rt}</div>
          <div class="company-short">${Bt}</div>
        </td>
        <td class="header-right" style="width:38%;text-align:right;vertical-align:top;padding-left:8px;">
          <div class="bm-inv-code">${q(t)}</div>
        </td>
      </tr>
    </table>
    <div class="bm-inv-heading">${q(n)}</div>
    ${r?`<div class="bm-inv-subheading">${q(r)}</div>`:``}
    <div class="bm-inv-meta">${i}</div>
    <div class="bm-inv-sub">${a}</div>

    <table class="bm-inv-table">
      <thead>
        <tr>
          ${o.map(e=>`<th style="width:${e.width};">${q(e.label)}</th>`).join(``)}
        </tr>
      </thead>
      <tbody>
        <tr class="bm-inv-num-row">
          ${s.map(e=>`<td>${q(e)}</td>`).join(``)}
        </tr>
        ${c}
      </tbody>
    </table>

    <table class="bm-inv-sig-table">
      <tr>
        <td>NGƯỜI GHI SỔ</td>
        <td>ĐV SỬ DỤNG</td>
        <td>ĐV QUẢN LÝ</td>
        <td>PHÒNG TCKT</td>
        <td>TỔNG GIÁM ĐỐC</td>
      </tr>
    </table>
  </div>
</body>
</html>`),Yr=(e={},{formCode:t=`Mẫu BM-MS08`,titlePrefix:n=`Bien_ban_kiem_ke_TSCD_BM_MS08`,defaultCode:r=`MS08`,col9Header:i=`Ghi chú hiện trạng`,useUsageCondition:a=!1}={})=>{let o=q(qr(e,`Tài sản cố định`)),s=q(Kr(e)),c=Array.isArray(e.rows)?e.rows:[],l=c.length===0?10:0,u=c.length>0?c.map((e,t)=>`
          <tr>
            <td class="text-center">${t+1}</td>
            <td class="text-center"></td>
            <td>${Y(e.name||`---`)}</td>
            <td class="text-center"></td>
            <td class="text-center mono">${q(e.manufactureYear||``)}</td>
            <td class="text-center mono">${q(e.commissionedYear||``)}</td>
            <td>${Y(e.unitName||``)}</td>
            <td class="text-center mono">${q(e.inventoryCode||``)}</td>
            <td>${J(a?e.usageCondition||``:e.conditionNote||``)}</td>
          </tr>`).join(``):Array.from({length:l}).map(()=>`
          <tr>
            <td style="height:24px;">&nbsp;</td>
            <td>&nbsp;</td>
            <td>&nbsp;</td>
            <td>&nbsp;</td>
            <td>&nbsp;</td>
            <td>&nbsp;</td>
            <td>&nbsp;</td>
            <td>&nbsp;</td>
            <td>&nbsp;</td>
          </tr>`).join(``);return Jr({title:`${n}_${e.code||r}`,formCode:t,heading:`BIÊN BẢN KIỂM KÊ TÀI SẢN CỐ ĐỊNH`,metaLineHtml:o,subtitleHtml:s,headerCells:[{label:`STT`,width:`4.5%`},{label:`Mã TS`,width:`9%`},{label:`Tài sản cố định`,width:`25.5%`},{label:`Nước SX`,width:`7%`},{label:`Năm SX`,width:`6.5%`},{label:`Năm đưa vào sử dụng`,width:`8.5%`},{label:`Đơn vị sử dụng`,width:`14%`},{label:`Số kiểm kê`,width:`12%`},{label:i,width:`13%`}],numberCells:[`1`,`2`,`3`,`4`,`5`,`6`,`7`,`8`,`9`],rowsHtml:u})},Xr=(e={})=>Yr(e,{formCode:`Mẫu BM-MS08.2`,titlePrefix:`Bien_ban_kiem_ke_TSCD_BM_MS08_2`,defaultCode:`MS08_2`,col9Header:`Tình trạng sử dụng`,useUsageCondition:!0}),Zr=(e=[],t=0,n=!1)=>{let r=Number.isFinite(Number(t))&&Number(t)>0?Math.min(20,Math.floor(Number(t))):0,i=`
          <tr>
            <td style="height:24px;">&nbsp;</td>
            <td>&nbsp;</td>
            <td>&nbsp;</td>
            <td>&nbsp;</td>
            <td>&nbsp;</td>
            <td>&nbsp;</td>
            <td>&nbsp;</td>
            <td>&nbsp;</td>
            <td>&nbsp;</td>
          </tr>`;return e.length===0?Array.from({length:Math.max(10,r)}).map(()=>i).join(``):`${e.map((e,t)=>`
          <tr>
            <td class="text-center">${t+1}</td>
            <td class="text-center"></td>
            <td>${Y(e.name||`---`)}</td>
            <td class="text-center">${q(e.unit||``)}</td>
            <td class="text-center mono">${e.quantity===null||e.quantity===void 0||e.quantity===``?``:q(e.quantity)}</td>
            <td class="text-center mono">${q(e.commissionedYear||``)}</td>
            <td>${Y(e.unitName||``)}</td>
            <td class="text-center mono">${q(e.inventoryCode||``)}</td>
            <td>${J(n?e.usageCondition||``:e.conditionNote||``)}</td>
          </tr>`).join(``)}${r>0?Array.from({length:r}).map(()=>i).join(``):``}`},Qr=(e={},{formCode:t=`Mẫu BM-MS09`,titlePrefix:n=`Bieu_kiem_ke_CCDC_BM_MS09`,defaultCode:r=`MS09`,col9Header:i=`Ghi chú hiện trạng`,useUsageCondition:a=!1}={})=>{let o=q(qr(e,`Công cụ dụng cụ`)),s=q(Kr(e)),c=Array.isArray(e.rows)?e.rows:[],l=e.extraBlankRows??e.bm09Options?.extraBlankRows??0;return Jr({title:`${n}_${e.code||r}`,formCode:t,heading:`BIỂU KIỂM KÊ CÔNG CỤ DỤNG CỤ`,metaLineHtml:o,subtitleHtml:s,headerCells:[{label:`STT`,width:`4.5%`},{label:`Mã công cụ`,width:`9.5%`},{label:`Tên công cụ`,width:`24%`},{label:`Đơn vị tính`,width:`7.5%`},{label:`Số lượng`,width:`6.5%`},{label:`Năm đưa vào sử dụng`,width:`8.5%`},{label:`Đơn vị sử dụng`,width:`13.5%`},{label:`Số kiểm kê (nếu có)`,width:`13%`},{label:i,width:`13%`}],numberCells:[`1`,`2`,`3`,`4`,`5`,`6`,`7`,`8`,`9`],rowsHtml:Zr(c,l,a)})},$r=(e={})=>Qr(e,{formCode:`Mẫu BM-MS09.2`,titlePrefix:`Bieu_kiem_ke_CCDC_BM_MS09_2`,defaultCode:`MS09_2`,col9Header:`Tình trạng sử dụng`,useUsageCondition:!0}),ei=(e={})=>{let t=q(qr(e,`Công cụ dụng cụ`)),n=q(Kr(e)),r=Array.isArray(e.rows)?e.rows:[],i=e.extraBlankRows??e.bm09Options?.extraBlankRows??0;return Jr({title:`Bieu_kiem_ke_CCDC_ca_nhan_BM_MS09_CN_${e.code||`MS09_CN`}`,formCode:`Mẫu BM-MS09-CN`,heading:`BIỂU KIỂM KÊ CÔNG CỤ DỤNG CỤ`,subHeading:`Mẫu riêng cá nhân Ban Điều hành / trường hợp đặc biệt`,metaLineHtml:t,subtitleHtml:n,headerCells:[{label:`STT`,width:`4.5%`},{label:`Mã công cụ`,width:`9.5%`},{label:`Tên công cụ`,width:`24%`},{label:`Đơn vị tính`,width:`7.5%`},{label:`Số lượng`,width:`6.5%`},{label:`Năm đưa vào sử dụng`,width:`8.5%`},{label:`Đơn vị sử dụng`,width:`13.5%`},{label:`Số kiểm kê (nếu có)`,width:`13%`},{label:`Ghi chú hiện trạng`,width:`13%`}],numberCells:[`1`,`2`,`3`,`4`,`5`,`6`,`7`,`8`,`9`],rowsHtml:Zr(r,i)})},ti=(e={})=>{let t=Z(e.approvedAt||e.snapshotAt),n=(Array.isArray(e.rows)?e.rows:[]).filter(e=>e.variance!==null&&e.variance!==0||e.adjustments?.length>0),r=e.mode===`paper`?`paper`:`digital`,i=!!e.isSamplePreview,a=e.signatures||{},o=e.creatorName||(i?`Trưởng Ban kiểm kê`:``),s=e.chiefAccountantName||(i?`Trưởng phòng Tài chính kế toán`:``),c=e.approverName||e.directorName||(i?`Tổng Giám đốc`:``),l={INCREASE_STOCK:`Tăng tồn kho BULK`,DECREASE_STOCK:`Giảm tồn kho BULK`,UPDATE_HOLDER_OR_LOCATION:`Cập nhật người giữ / vị trí`,MARK_LOST:`Ghi nhận mất (LOST)`},u=`
    <div class="doc-title-block">
      <div class="doc-title-main">BIÊN BẢN XỬ LÝ CHÊNH LỆCH KIỂM KÊ &amp; QUYẾT ĐỊNH XỬ LÝ</div>
      <div class="doc-title-sub">Đợt kiểm kê: ${Y(e.title||`---`)} (${Y(e.code||`---`,`mono`)})</div>
      <div class="doc-title-rule"></div>
    </div>

    <div class="para para-indent">
      Căn cứ Biên bản kiểm kê ${Y(e.code||`---`,`mono`)} đối với ${Y(e.scopeLabel||`---`,`font-bold`)},
      Ban kiểm kê tổng hợp các khoản chênh lệch thừa/thiếu và đề xuất bút toán cân bằng số liệu như sau:
    </div>

    <table class="data-table">
      <thead>
        <tr>
          <th style="width:32px;">STT</th>
          <th style="width:14%;">Mã TS / CCDC</th>
          <th style="width:22%;">Tên tài sản / CCDC</th>
          <th style="width:12%;">Sổ sách / Thực tế</th>
          <th style="width:8%;">Lệch</th>
          <th>Bút toán cân bằng &amp; Phương án xử lý</th>
        </tr>
      </thead>
      <tbody>
        ${n.length>0?n.map((e,t)=>{let n=e.adjustments&&e.adjustments.length>0?e.adjustments.map(e=>`${l[e.type]||e.type}${e.delta?` (SL: ${e.delta})`:``}${e.targetHolder?` → ${e.targetHolder}`:``}${e.targetLocation?` → ${e.targetLocation}`:``}${e.notes?` · ${e.notes}`:``} [${e.isApplied?`Đã áp dụng`:`Đề xuất`}]`).join(`<br/>`):e.reason||`Chờ lập bút toán cân bằng`;return`
                    <tr>
                      <td class="text-center">${t+1}</td>
                      <td class="mono text-center">${Y(e.code)}</td>
                      <td class="font-bold">${Y(e.name)}</td>
                      <td class="text-center mono">${Y(e.systemQty)} / ${Y(e.countedQty??`---`)}</td>
                      <td class="text-center mono font-bold">${e.variance===null?`---`:Y(e.variance>0?`+${e.variance}`:e.variance)}</td>
                      <td>${J(n)}</td>
                    </tr>`}).join(``):`<tr><td colspan="6" class="text-center italic">Không phát sinh chênh lệch hoặc bút toán điều chỉnh trong đợt kiểm kê này.</td></tr>`}
      </tbody>
    </table>

    <div class="para para-indent">
      Thủ trưởng đơn vị và Bộ phận Quản lý tài sản phê duyệt thực hiện điều chỉnh sổ theo dõi / thẻ tài sản theo đúng các bút toán nêu trên và xem xét trách nhiệm bồi thường (nếu có) theo quy định Công ty./.
    </div>

    ${`<table class="sig-table"><tr>${yt([{roleKey:`CREATOR`,title:`TRƯỞNG BAN KIỂM KÊ`,subtitle:`(Ký, ghi rõ chức danh)`,expectedName:o||`....................`,sigData:a.CREATOR||null,color:`#0f172a`},{roleKey:`ACCOUNTANT`,title:`PHÒNG TÀI CHÍNH KẾ TOÁN`,subtitle:`(Xác nhận điều chỉnh sổ)`,expectedName:s||`....................`,sigData:a.ACCOUNTANT||null,color:`#0f766e`},{roleKey:`DIRECTOR`,title:`TỔNG GIÁM ĐỐC PHÊ DUYỆT`,subtitle:`(Ký duyệt xử lý)`,expectedName:c||`....................`,sigData:a.DIRECTOR||null,color:`#0b3b8c`}]).map(t=>`
        <td style="width:33.33%;">
          <div class="sig-role-title">${q(t.title)}</div>
          <div class="sig-role-sub">${q(t.subtitle)}</div>
          ${Q(t.sigData,r,t.title,{isSamplePreview:i,sampleTitle:pn(t.sigData,t.expectedName),color:t.color})}
          <div class="sig-name">${Y(pn(t.sigData,t.expectedName))}</div>
          ${mn(t.sigData,``,r,{isSamplePreview:i,sampleTime:e.sampleSignedAt})}
        </td>`).join(``)}</tr></table>`}
  `;return $({title:`Xu_ly_chenh_lech_kiem_ke_${e.code||`KK`}`,docNumberLineHtml:`Số: XLCL-${Y(e.code||`---`,`mono`)}`,headerDateHtml:`Hà Nội, ngày ${t.day} tháng ${t.month} năm ${t.year}`,bodyHtml:u,footerLeftHtml:`Xử lý chênh lệch kiểm kê (${e.code||`---`})`})},ni=(e={})=>{let t=Z(e.docDate||e.reportedAt),n=e.docCode||`YCDV-${t.year}${t.month}${t.day}`,r=Array.isArray(e.items)&&e.items.length>0?e.items:[],i=Number(e.totalAmount||e.estimatedCost||0),a=i>0&&i<2e7,o=e.evaluationResult!==`FAIL`,s=e.mode===`paper`?`paper`:`digital`,c=!!e.isSamplePreview,l=e.signatures||{},u=e.requesterName||(c?`Chuyên viên đơn vị đề nghị`:``),d=e.managerName||(c?`Trưởng đơn vị yêu cầu`:``),f=e.purchasingName||(c?`Trưởng phòng Mua hàng`:``),p=e.directorName||(c?`Tổng Giám đốc`:``),m=`
    <div class="doc-title-block">
      <div class="doc-title-main">PHIẾU YÊU CẦU &amp; ĐÁNH GIÁ DỊCH VỤ SỬA CHỮA</div>
      <div class="doc-title-sub">Áp dụng sửa chữa thuê ngoài / bảo trì tài sản</div>
      <div class="doc-title-rule"></div>
    </div>

    <div class="party-box">
      <table class="party-grid">
        <tr><td style="width:170px;font-weight:700;">Đơn vị yêu cầu:</td><td>${Y(e.usingUnitName||`Đơn vị sử dụng`)} — Người đề nghị: ${Y(u||`---`)}</td></tr>
        <tr><td style="font-weight:700;">Mục đích / Lý do:</td><td>${J(e.purpose||e.symptomDescription||`Sửa chữa, khắc phục hư hỏng tài sản phục vụ SXKD`)}</td></tr>
        <tr><td style="font-weight:700;">Nhà cung cấp đề xuất:</td><td>${J(e.vendorName||`Theo báo giá / Phê duyệt của Phòng Mua hàng`)}${e.responseDeadline?` · Thời gian đáp ứng: ${J(e.responseDeadline)}`:``}</td></tr>
        <tr><td style="font-weight:700;">Chi phí dự kiến / Thực tế:</td><td class="mono font-bold">${i>0?`${J(Ht(i))} VNĐ`:`Theo báo giá đính kèm`} ${a?`<span class="italic" style="font-weight:400;">(&lt; 20 triệu: Đánh giá trực tiếp trên phiếu này)</span>`:`<span class="italic" style="font-weight:400;">(≥ 20 triệu: Kèm Biên bản kiểm tra dịch vụ đầu vào / Nghiệm thu)</span>`}</td></tr>
      </table>
    </div>

    <table class="data-table">
      <thead>
        <tr>
          <th style="width:34px;">STT</th>
          <th style="width:16%;">Mã TS / CCDC</th>
          <th style="width:26%;">Tên tài sản / Dịch vụ yêu cầu</th>
          <th>Nội dung sửa chữa / Quy cách kỹ thuật</th>
          <th style="width:16%;">Thành tiền (VNĐ)</th>
        </tr>
      </thead>
      <tbody>
        ${r.length>0?r.map((t,n)=>`
              <tr>
                <td class="text-center">${n+1}</td>
                <td class="mono text-center">${Y(t.inventoryCode||`---`)}</td>
                <td class="font-bold">${Y(t.name||`---`)}</td>
                <td>${J(t.workDescription||t.specs||e.symptomDescription||`---`)}</td>
                <td class="text-right mono">${Number(t.amount||i)>0?J(Ht(t.amount||i)):`---`}</td>
              </tr>`).join(``):`<tr><td colspan="5" class="text-center italic">Chưa có nội dung dịch vụ</td></tr>`}
      </tbody>
    </table>

    <div class="section-heading">PHẦN ĐÁNH GIÁ KẾT QUẢ THỰC HIỆN DỊCH VỤ (SAU SỬA CHỮA)</div>
    <div class="party-box">
      <div class="checkbox-line"><span class="checkbox-square">${o?`X`:`&nbsp;`}</span><span>Đạt yêu cầu chất lượng, tiến độ và an toàn kỹ thuật — Đủ điều kiện nghiệm thu thanh toán</span></div>
      <div class="checkbox-line"><span class="checkbox-square">${o?`&nbsp;`:`X`}</span><span>Chưa đạt / Cần khắc phục bổ sung: ${J(e.evaluationNote||``)}</span></div>
    </div>

    <table class="sig-table">
      <tr>
        <td style="width:25%;">
          <div class="sig-role-title">NGƯỜI ĐỀ NGHỊ</div>
          <div class="sig-role-sub">(Ký, ghi rõ chức danh)</div>
          ${Q(l.REQUESTER,s,`Người đề nghị`,{isSamplePreview:c,sampleTitle:u||`Người đề nghị`,color:`#0f172a`})}
          <div class="sig-name">${Y(u||`....................`)}</div>
        </td>
        <td style="width:25%;">
          <div class="sig-role-title">TRƯỞNG ĐƠN VỊ</div>
          <div class="sig-role-sub">(Xác nhận nhu cầu)</div>
          ${Q(l.UNIT_MANAGER||l.DEPT_MANAGER||l.MANAGING_MANAGER,s,`Trưởng đơn vị`,{isSamplePreview:c,sampleTitle:d||`Trưởng đơn vị`,color:`#0f766e`})}
          <div class="sig-name">${Y(d||`....................`)}</div>
        </td>
        <td style="width:25%;">
          <div class="sig-role-title">PHÒNG MUA HÀNG / HCNS</div>
          <div class="sig-role-sub">(Xem xét &amp; Đặt dịch vụ)</div>
          ${Q(l.PURCHASING,s,`Phòng Mua hàng`,{isSamplePreview:c,sampleTitle:f||`Trưởng phòng Mua hàng`,color:`#1d4ed8`})}
          <div class="sig-name">${Y(f||`....................`)}</div>
        </td>
        <td style="width:25%;">
          <div class="sig-role-title">TỔNG GIÁM ĐỐC</div>
          <div class="sig-role-sub">(Phê duyệt thực hiện)</div>
          ${Q(l.DIRECTOR,s,`Tổng Giám đốc`,{isSamplePreview:c,sampleTitle:p||`Tổng Giám đốc`,color:`#0b3b8c`})}
          <div class="sig-name">${Y(p||`....................`)}</div>
        </td>
      </tr>
    </table>
  `;return $({title:`Phieu_yeu_cau_danh_gia_dich_vu_${n}`,docNumberLineHtml:`Số: ${Y(n,`mono`)}`,headerDateHtml:`Hà Nội, ngày ${t.day} tháng ${t.month} năm ${t.year}`,bodyHtml:m,footerLeftHtml:`Phiếu yêu cầu & đánh giá dịch vụ sửa chữa (${n})`})},ri=(e={})=>{let t=Z(e.docDate||e.completedAt),n=e.docCode||`KTDV-${t.year}${t.month}${t.day}`,r=Array.isArray(e.items)&&e.items.length>0?e.items:[],i=e.mode===`paper`?`paper`:`digital`,a=!!e.isSamplePreview,o=e.signatures||{},s=e.vendorRep||e.vendorName||(a?`Đại diện Nhà cung cấp dịch vụ`:``),c=e.inspectorName||e.requesterName||(a?`Kỹ thuật viên Kiểm soát chất lượng`:``),l=e.purchasingName||(a?`Chuyên viên Mua hàng`:``),u=`
    <div class="doc-title-block">
      <div class="doc-title-main">BIÊN BẢN KIỂM TRA DỊCH VỤ ĐẦU VÀO</div>
      <div class="doc-title-sub">Nghiệm thu khối lượng &amp; chất lượng dịch vụ sửa chữa, bảo trì</div>
      <div class="doc-title-rule"></div>
    </div>

    <div class="party-box">
      <table class="party-grid">
        <tr><td style="width:170px;font-weight:700;">Nhà cung cấp dịch vụ:</td><td>${Y(e.vendorName||`---`)}</td></tr>
        <tr><td style="font-weight:700;">Hợp đồng / Báo giá số:</td><td>${Y(e.quoteRef||e.docCode||`---`,`mono`)}${e.invoiceNumber?` · Hóa đơn số: ${Y(e.invoiceNumber,`mono`)}`:``}</td></tr>
        <tr><td style="font-weight:700;">Đơn vị tiếp nhận SD:</td><td>${Y(e.usingUnitName||`---`)}</td></tr>
        ${e.repairBasisText?`<tr><td style="font-weight:700;">Căn cứ:</td><td class="italic">${Y(e.repairBasisText)}</td></tr>`:``}
      </table>
    </div>

    <table class="data-table">
      <thead>
        <tr>
          <th style="width:34px;">STT</th>
          <th style="width:28%;">Nội dung dịch vụ / Hạng mục sửa chữa</th>
          <th style="width:14%;">ĐVT / SL</th>
          <th>Tiêu chí kiểm tra kỹ thuật &amp; Hồ sơ kèm theo</th>
          <th style="width:16%;">Kết quả kiểm tra</th>
        </tr>
      </thead>
      <tbody>
        ${r.length>0?r.map((t,n)=>`
              <tr>
                <td class="text-center">${n+1}</td>
                <td class="font-bold">${Y(t.name||`---`)}</td>
                <td class="text-center">${Y(t.quantity||1)} ${Y(t.unit||`Gói`)}</td>
                <td>${J(t.specs||e.inspectionSummary||`Kiểm tra vận hành ổn định, đúng khối lượng báo giá`)}</td>
                <td class="text-center font-bold">Đạt yêu cầu</td>
              </tr>`).join(``):`<tr><td colspan="5" class="text-center italic">Chưa có dòng kiểm tra</td></tr>`}
      </tbody>
    </table>

    <div class="para para-indent">
      <span class="font-bold">Kết luận:</span> Dịch vụ đầu vào đảm bảo đúng chủng loại, khối lượng và yêu cầu kỹ thuật; đủ cơ sở làm thủ tục nghiệm thu &amp; thanh toán theo quy định./.
    </div>

    <table class="sig-table">
      <tr>
        <td style="width:33.33%;">
          <div class="sig-role-title">ĐẠI DIỆN NHÀ CUNG CẤP</div>
          <div class="sig-role-sub">(Ký, ghi rõ chức danh)</div>
          ${Q(o.VENDOR,i,`Đại diện Nhà cung cấp`,{isSamplePreview:a,sampleTitle:s||`Đại diện Nhà cung cấp`,color:`#0f172a`})}
          <div class="sig-name">${Y(s||`....................`)}</div>
        </td>
        <td style="width:33.33%;">
          <div class="sig-role-title">ĐƠN VỊ SỬ DỤNG / CHUYÊN MÔN</div>
          <div class="sig-role-sub">(Kiểm tra kỹ thuật)</div>
          ${Q(o.INSPECTOR,i,`Kiểm tra kỹ thuật`,{isSamplePreview:a,sampleTitle:c||`Kiểm tra kỹ thuật`,color:`#1d4ed8`})}
          <div class="sig-name">${Y(c||`....................`)}</div>
        </td>
        <td style="width:33.33%;">
          <div class="sig-role-title">PHÒNG MUA HÀNG / TCKT</div>
          <div class="sig-role-sub">(Xác nhận chứng từ)</div>
          ${Q(o.PURCHASING,i,`Phòng Mua hàng / TCKT`,{isSamplePreview:a,sampleTitle:l||`Chuyên viên Mua hàng`,color:`#0f766e`})}
          <div class="sig-name">${Y(l||`....................`)}</div>
        </td>
      </tr>
    </table>
  `;return $({title:`Bien_ban_kiem_tra_dich_vu_dau_vao_${n}`,docNumberLineHtml:`Số: ${Y(n,`mono`)}`,headerDateHtml:`Hà Nội, ngày ${t.day} tháng ${t.month} năm ${t.year}`,bodyHtml:u,footerLeftHtml:`Biên bản kiểm tra dịch vụ đầu vào (${n})`})},ii=(e={})=>{let t=Z(e.docDate||e.completedAt),n=e.docCode||`NTXE-${t.year}${t.month}${t.day}`,r=Array.isArray(e.items)&&e.items.length>0?e.items:[],i=Array.isArray(e.reclaimedParts)?e.reclaimedParts:[],a=Number(e.totalAmount||e.estimatedCost||0),o=e.mode===`paper`?`paper`:`digital`,s=!!e.isSamplePreview,c=e.signatures||{},l=e.driverName||e.requesterName||(s?`Nhân viên lái xe (HC)`:``),u=e.managerName||(s?`Trưởng phòng Hành chính nhân sự`:``),d=e.vendorName||(s?`Đại diện Gara sửa chữa`:``),f=e.assetManagerName||(s?`Chuyên viên Quản lý Tài sản`:``),p=`
    <div class="doc-title-block">
      <div class="doc-title-main">BIÊN BẢN NGHIỆM THU SỬA CHỮA XE Ô TÔ</div>
      <div class="doc-title-sub">Theo Quy định quản lý &amp; sử dụng phương tiện vận tải</div>
      <div class="doc-title-rule"></div>
    </div>

    <div class="party-box">
      <table class="party-grid">
        <tr><td style="width:170px;font-weight:700;">Phương tiện / Biển số:</td><td class="font-bold">${Y(e.vehicleName||r[0]?.name||`---`)} (${Y(e.assetCode||r[0]?.inventoryCode||`---`,`mono`)})</td></tr>
        <tr><td style="font-weight:700;">Lái xe / Đơn vị quản lý:</td><td>${Y(l||`---`)} — ${Y(e.usingUnitName||`Phòng Hành chính nhân sự`)}</td></tr>
        <tr><td style="font-weight:700;">Đơn vị sửa chữa (Gara):</td><td>${J(d||`---`)}${a>0?` · Giá trị quyết toán: <span class="mono font-bold">${J(Ht(a))} VNĐ</span>`:``}</td></tr>
        <tr><td style="font-weight:700;">Thẩm quyền phê duyệt:</td><td>${a>0&&a<5e5?`Sửa chữa nhỏ (&lt; 500.000đ) — Phòng HCNS tự xử lý`:`Sửa chữa ≥ 500.000đ — Đã đối chiếu tối thiểu 02 báo giá &amp; TGĐ phê duyệt`}</td></tr>
        ${e.repairBasisText?`<tr><td style="font-weight:700;">Căn cứ:</td><td class="italic">${Y(e.repairBasisText)}</td></tr>`:``}
      </table>
    </div>

    <div class="section-heading">I. NỘI DUNG SỬA CHỮA, THAY THẾ PHỤ TÙNG ĐÃ THỰC HIỆN</div>
    <table class="data-table">
      <thead>
        <tr>
          <th style="width:34px;">STT</th>
          <th style="width:32%;">Hạng mục sửa chữa / Phụ tùng thay mới</th>
          <th style="width:65px;">ĐVT / SL</th>
          <th style="width:16%;">Thành tiền (VNĐ)</th>
          <th>Tình trạng vận hành sau sửa chữa</th>
        </tr>
      </thead>
      <tbody>
        ${r.length>0?r.map((e,t)=>`
              <tr>
                <td class="text-center">${t+1}</td>
                <td class="font-bold">${Y(e.workDescription||e.name||`---`)}</td>
                <td class="text-center">${Y(e.quantity||1)} ${Y(e.unit||`Lần`)}</td>
                <td class="text-right mono">${Number(e.amount||a)>0?J(Ht(e.amount||a)):`---`}</td>
                <td>${J(e.resultNote||`Xe vận hành an toàn, đúng thông số kỹ thuật`)}</td>
              </tr>`).join(``):`<tr><td colspan="5" class="text-center italic">Theo bảng kê sửa chữa đính kèm</td></tr>`}
      </tbody>
    </table>

    <div class="section-heading">II. PHỤ TÙNG, VẬT TƯ CŨ THU HỒI NHẬP KHO (NẾU CÓ)</div>
    <table class="data-table">
      <thead>
        <tr>
          <th style="width:34px;">STT</th>
          <th style="width:36%;">Tên phụ tùng / vật tư cũ thu hồi</th>
          <th style="width:80px;">Số lượng</th>
          <th>Tình trạng &amp; Nhập kho / Xử lý</th>
        </tr>
      </thead>
      <tbody>
        ${i.length>0?i.map((e,t)=>`
              <tr>
                <td class="text-center">${t+1}</td>
                <td class="font-bold">${J(e.name||`---`)}</td>
                <td class="text-center mono">${J(e.qty||1)} ${J(e.unit||`Cái`)}</td>
                <td>${J(e.note||`Đã bàn giao lại cho Tổ xe / Thủ kho`)}</td>
              </tr>`).join(``):`<tr><td colspan="4" class="text-center italic">Không phát sinh phụ tùng thu hồi / Đã xác nhận tại gara</td></tr>`}
      </tbody>
    </table>

    <table class="sig-table">
      <tr>
        <td style="width:25%;">
          <div class="sig-role-title">LÁI XE / NVĐX</div>
          <div class="sig-role-sub">(Nhận xe &amp; kiểm tra)</div>
          ${Q(c.DRIVER,o,`Lái xe / NVĐX`,{isSamplePreview:s,sampleTitle:l||`Nhân viên lái xe`,color:`#0f172a`})}
          <div class="sig-name">${Y(l||`....................`)}</div>
        </td>
        <td style="width:25%;">
          <div class="sig-role-title">PHÒNG HCNS</div>
          <div class="sig-role-sub">(Kiểm tra &amp; thu hồi PT)</div>
          ${Q(c.UNIT_MANAGER||c.DEPT_MANAGER||c.MANAGING_MANAGER,o,`Phòng HCNS`,{isSamplePreview:s,sampleTitle:u||`Trưởng phòng HCNS`,color:`#0f766e`})}
          <div class="sig-name">${Y(u||`....................`)}</div>
        </td>
        <td style="width:25%;">
          <div class="sig-role-title">ĐẠI DIỆN GARA / NCC</div>
          <div class="sig-role-sub">(Bàn giao &amp; bảo hành)</div>
          ${Q(c.VENDOR,o,`Đại diện Gara`,{isSamplePreview:s,sampleTitle:d||`Đại diện Gara`,color:`#7c2d12`})}
          <div class="sig-name">${Y(d||`....................`)}</div>
        </td>
        <td style="width:25%;">
          <div class="sig-role-title">QUẢN LÝ TÀI SẢN</div>
          <div class="sig-role-sub">(Ghi Thẻ TSCĐ)</div>
          ${Q(c.ASSET_MANAGER,o,`Quản lý Tài sản`,{isSamplePreview:s,sampleTitle:f||`Quản lý Tài sản`,color:`#1d4ed8`})}
          <div class="sig-name">${Y(f||`....................`)}</div>
        </td>
      </tr>
    </table>
  `;return $({title:`Bien_ban_nghiem_thu_sua_chua_xe_oto_${n}`,docNumberLineHtml:`Số: ${Y(n,`mono`)}`,headerDateHtml:`Hà Nội, ngày ${t.day} tháng ${t.month} năm ${t.year}`,bodyHtml:p,footerLeftHtml:`Biên bản nghiệm thu sửa chữa xe ô tô (${n})`})},ai=(e={})=>{let t=Z(e.docDate||e.completedAt),n=e.docCode||`NTMM-${t.year}${t.month}${t.day}`,r=Array.isArray(e.items)&&e.items.length>0?e.items:[],i=!!e.recalibrationConfirmed,a=e.mode===`paper`?`paper`:`digital`,o=!!e.isSamplePreview,s=e.signatures||{},c=e.vendorName||(o?`Trưởng phòng Kỹ thuật`:``),l=e.inspectorName||(o?`Trưởng phòng Kiểm soát chất lượng`:``),u=e.requesterName||(o?`Quản đốc Xưởng Sản xuất`:``),d=`
    <div class="doc-title-block">
      <div class="doc-title-main">BIÊN BẢN NGHIỆM THU &amp; BÀN GIAO MMTB SAU SỬA CHỮA</div>
      <div class="doc-title-sub">Kiểm định vận hành &amp; Hiệu chuẩn lại thiết bị sản xuất / dụng cụ đo</div>
      <div class="doc-title-rule"></div>
    </div>

    <div class="party-box">
      <table class="party-grid">
        <tr><td style="width:175px;font-weight:700;">Đơn vị sử dụng thiết bị:</td><td>${Y(e.usingUnitName||`Xưởng Sản xuất`)}</td></tr>
        <tr><td style="font-weight:700;">Đơn vị sửa chữa / Hiệu chuẩn:</td><td>${J(c||`Phòng Kỹ thuật / Nhà cung cấp dịch vụ`)}</td></tr>
        <tr><td style="font-weight:700;">Tình trạng hiệu chuẩn:</td><td>${i?`<span class="val-user font-bold">Đã hiệu chuẩn đạt chuẩn trước khi bàn giao</span>${e.recalibrationDocNo?` · Số GCN/Tem hiệu chuẩn: <span class="mono">${J(e.recalibrationDocNo)}</span>`:``}`:`Không thuộc diện hiệu chuẩn đo lường / Chờ cập nhật GCN`}</td></tr>
        ${e.repairBasisText?`<tr><td style="font-weight:700;">Căn cứ:</td><td class="italic">${Y(e.repairBasisText)}</td></tr>`:``}
      </table>
    </div>

    <table class="data-table">
      <thead>
        <tr>
          <th style="width:34px;">STT</th>
          <th style="width:15%;">Số kiểm kê</th>
          <th style="width:24%;">Tên máy móc thiết bị / Dụng cụ đo</th>
          <th>Thông số vận hành, kết quả chạy thử &amp; Hiệu chuẩn</th>
          <th style="width:16%;">Kết luận</th>
        </tr>
      </thead>
      <tbody>
        ${r.length>0?r.map((t,n)=>`
              <tr>
                <td class="text-center">${n+1}</td>
                <td class="mono text-center">${Y(t.inventoryCode||`---`)}</td>
                <td class="font-bold">${Y(t.name||`---`)}</td>
                <td>${J(t.specs||e.inspectionSummary||`Máy chạy êm, đạt độ chính xác kỹ thuật và an toàn vận hành`)}</td>
                <td class="text-center font-bold">Đạt — Đưa vào sử dụng lại</td>
              </tr>`).join(``):`<tr><td colspan="5" class="text-center italic">Chưa có thiết bị nghiệm thu</td></tr>`}
      </tbody>
    </table>

    <table class="sig-table">
      <tr>
        <td style="width:33.33%;">
          <div class="sig-role-title">ĐƠN VỊ SỬA CHỮA</div>
          <div class="sig-role-sub">(Bàn giao kỹ thuật)</div>
          ${Q(s.REPAIRER,a,`Đơn vị sửa chữa`,{isSamplePreview:o,sampleTitle:c||`Phòng Kỹ thuật`,color:`#0f172a`})}
          <div class="sig-name">${Y(c||`....................`)}</div>
        </td>
        <td style="width:33.33%;">
          <div class="sig-role-title">PHÒNG QC / KỸ THUẬT</div>
          <div class="sig-role-sub">(Kiểm tra &amp; Hiệu chuẩn)</div>
          ${Q(s.INSPECTOR,a,`Phòng QC / Kỹ thuật`,{isSamplePreview:o,sampleTitle:l||`Phòng QC / Kỹ thuật`,color:`#1d4ed8`})}
          <div class="sig-name">${Y(l||`....................`)}</div>
        </td>
        <td style="width:33.33%;">
          <div class="sig-role-title">ĐƠN VỊ SỬ DỤNG</div>
          <div class="sig-role-sub">(Tiếp nhận vận hành)</div>
          ${Q(s.USING_DEPT,a,`Đơn vị sử dụng`,{isSamplePreview:o,sampleTitle:u||`Đơn vị sử dụng`,color:`#0f766e`})}
          <div class="sig-name">${Y(u||`....................`)}</div>
        </td>
      </tr>
    </table>
  `;return $({title:`Bien_ban_nghiem_thu_ban_giao_MMTB_${n}`,docNumberLineHtml:`Số: ${Y(n,`mono`)}`,headerDateHtml:`Hà Nội, ngày ${t.day} tháng ${t.month} năm ${t.year}`,bodyHtml:d,footerLeftHtml:`Biên bản nghiệm thu & bàn giao MMTB sau sửa chữa (${n})`})},oi=(e={})=>{let t=Z(e.docDate),n=e.docCode||`DXTL-${t.year}${t.month}${t.day}`,r=Array.isArray(e.items)&&e.items.length>0?e.items:[],i=P[e.liquidationMethod]?.label||P[e.liquidationMethod]||`Bán thanh lý / Hủy bỏ`,a=e.mode===`paper`?`paper`:`digital`,o=!!e.isSamplePreview,s=e.signatures||{},c=e.proposerName||(o?`Trưởng đơn vị đề xuất`:``),l=e.assetManagerName||(o?`Chuyên viên Quản lý Tài sản`:``),u=e.directorName||(o?`Tổng Giám đốc`:``),d=`
    <div class="doc-title-block">
      <div class="doc-title-main">ĐỀ XUẤT THANH LÝ TÀI SẢN / VẬT TƯ</div>
      <div class="doc-title-sub">Theo Quy trình Thanh lý tài sản, vật tư Công ty</div>
      <div class="doc-title-rule"></div>
    </div>

    <div class="para para-indent"><span class="font-bold">Kính gửi:</span> Tổng Giám đốc ${e.boardApprovalRequired?`và Hội đồng Quản trị `:``}${zt}.</div>
    <div class="party-box">
      <table class="party-grid">
        <tr><td style="width:170px;font-weight:700;">Đơn vị đề xuất:</td><td>${Y(e.proposingUnit||`---`)} — Người lập: ${Y(c||`---`)}</td></tr>
        <tr><td style="font-weight:700;">Phương án kiến nghị:</td><td class="font-bold">${J(i)}</td></tr>
        <tr><td style="font-weight:700;">Thẩm quyền phê duyệt:</td><td>${e.boardApprovalRequired?`<span class="val-user font-bold">TSCĐ nguyên giá ≥ 30 triệu VNĐ — Cần trình Hội đồng Quản trị (HĐQT) thông qua</span>`:`Tổng Giám đốc phê duyệt theo phân cấp`}</td></tr>
      </table>
    </div>

    <table class="data-table">
      <thead>
        <tr>
          <th style="width:34px;">STT</th>
          <th style="width:15%;">Mã TS / CCDC</th>
          <th style="width:26%;">Tên tài sản / vật tư đề xuất thanh lý</th>
          <th style="width:12%;">Ngày ĐVSD</th>
          <th style="width:15%;">Nguyên giá (VNĐ)</th>
          <th>Hiện trạng &amp; Lý do thanh lý</th>
        </tr>
      </thead>
      <tbody>
        ${r.length>0?r.map((t,n)=>`
              <tr>
                <td class="text-center">${n+1}</td>
                <td class="mono text-center">${Y(t.assetCode||`---`)}</td>
                <td class="font-bold">${Y(t.name||`---`)}</td>
                <td class="text-center">${Y(t.commissionedDateText||`Không rõ`)}</td>
                <td class="text-right mono">${Y(Ut(t.purchaseCost))}</td>
                <td>${J(t.disposalReason||e.disposalReason||`Hư hỏng không còn khả năng sửa chữa`)}</td>
              </tr>`).join(``):`<tr><td colspan="6" class="text-center italic">Chưa có danh mục đề xuất</td></tr>`}
      </tbody>
    </table>

    <table class="sig-table">
      <tr>
        <td style="width:33.33%;">
          <div class="sig-role-title">ĐƠN VỊ ĐỀ XUẤT</div>
          <div class="sig-role-sub">(Ký, ghi rõ chức danh)</div>
          ${Q(s.PROPOSER,a,`Đơn vị đề xuất`,{isSamplePreview:o,sampleTitle:c||`Đơn vị đề xuất`,color:`#0f172a`})}
          <div class="sig-name">${Y(c||`....................`)}</div>
        </td>
        <td style="width:33.33%;">
          <div class="sig-role-title">BP QUẢN LÝ TÀI SẢN / KT</div>
          <div class="sig-role-sub">(Thẩm định hiện trạng)</div>
          ${Q(s.ASSET_MANAGER,a,`Quản lý Tài sản`,{isSamplePreview:o,sampleTitle:l||`Quản lý Tài sản`,color:`#0f766e`})}
          <div class="sig-name">${Y(l||`....................`)}</div>
        </td>
        <td style="width:33.33%;">
          <div class="sig-role-title">TỔNG GIÁM ĐỐC</div>
          <div class="sig-role-sub">(Phê duyệt thành lập HĐTL)</div>
          ${Q(s.DIRECTOR,a,`Tổng Giám đốc`,{isSamplePreview:o,sampleTitle:u||`Tổng Giám đốc`,color:`#0b3b8c`})}
          <div class="sig-name">${Y(u||`....................`)}</div>
        </td>
      </tr>
    </table>
  `;return $({title:`De_xuat_thanh_ly_tai_san_${n}`,docNumberLineHtml:`Số: ${Y(n,`mono`)}`,headerDateHtml:`Hà Nội, ngày ${t.day} tháng ${t.month} năm ${t.year}`,bodyHtml:d,footerLeftHtml:`Đề xuất thanh lý tài sản / vật tư (${n})`})},si=(e={})=>{let t=Z(e.docDate),n=e.docCode||`BBH-${t.year}${t.month}${t.day}`,r=Array.isArray(e.items)&&e.items.length>0?e.items:[],i=Array.isArray(e.councilMembers)?e.councilMembers:[],a=e.mode===`paper`?`paper`:`digital`,o=!!e.isSamplePreview,s=e.signatures||{},c=e.directorName||(o?`Phó Tổng Giám đốc`:``),l=e.chiefAccountantName||(o?`Trưởng phòng Tài chính kế toán`:``),u=e.assetManagerName||(o?`Chuyên viên Quản lý Tài sản`:``),d=P[e.liquidationMethod]?.label||P[e.liquidationMethod]||`Bán thanh lý hoặc Hủy bỏ theo quy định`,f=`
    <div class="doc-title-block">
      <div class="doc-title-main">BIÊN BẢN HỌP HỘI ĐỒNG THANH LÝ TÀI SẢN</div>
      <div class="doc-title-sub">Đánh giá hiện trạng, phương án xử lý &amp; Thẩm quyền phê duyệt</div>
      <div class="doc-title-rule"></div>
    </div>

    <div class="para para-indent">
      Hôm nay, ngày ${t.day} tháng ${t.month} năm ${t.year}, Hội đồng thanh lý ${zt} họp xem xét hồ sơ thanh lý ${Y(e.docCode||`---`,`mono`)}.
      ${e.boardApprovalRequired?`Lưu ý thẩm quyền: TSCĐ nguyên giá ≥ 30 triệu VNĐ — <span class="font-bold">Số Nghị quyết/QĐ HĐQT thông qua: ${J(e.boardDecisionNo||`Chờ cấp số NQ HĐQT`)}</span>.`:``}
    </div>

    <div class="section-heading">I. THÀNH PHẦN HỘI ĐỒNG THAM DỰ</div>
    <table class="data-table">
      <thead>
        <tr><th style="width:40px;">STT</th><th>Chức danh / Thành viên</th><th style="width:32%;">Đơn vị công tác</th><th style="width:26%;">Vai trò trong HĐ</th></tr>
      </thead>
      <tbody>
        ${i.length>0?i.map((e,t)=>`
              <tr>
                <td class="text-center">${t+1}</td>
                <td class="font-bold">${Y(e.name||e.full_name||`---`)}</td>
                <td>${Y(e.dept||e.job_position||e.job_title||`---`)}</td>
                <td>${Y(e.role||`Thành viên Hội đồng`)}</td>
              </tr>`).join(``):`
              <tr><td class="text-center">1</td><td class="font-bold">${Y(c||`Phó Tổng Giám đốc`)}</td><td>Ban Điều hành</td><td>Chủ tịch Hội đồng</td></tr>
              <tr><td class="text-center">2</td><td>${Y(l||`Trưởng phòng Tài chính kế toán`)}</td><td>Phòng Tài chính kế toán</td><td>Ủy viên thường trực</td></tr>
              <tr><td class="text-center">3</td><td>${Y(u||`Chuyên viên Quản lý Tài sản`)}</td><td>Phòng Hành chính nhân sự</td><td>Ủy viên / Thư ký</td></tr>`}
      </tbody>
    </table>

    <div class="section-heading">II. NỘI DUNG XEM XÉT &amp; KẾT LUẬN BIỂU QUYẾT</div>
    <div class="para para-indent">
      Sau khi kiểm tra thực tế ${Y(r.length)} hạng mục tài sản / vật tư, Hội đồng thống nhất kết luận phương án xử lý:
      <span class="font-bold">${J(d)}</span>.
      ${e.notes?`<br/>Ý kiến ghi nhận: ${J(e.notes)}`:``}
    </div>

    <table class="sig-table">
      <tr>
        <td style="width:33.33%;">
          <div class="sig-role-title">CHỦ TỊCH HỘI ĐỒNG</div>
          <div class="sig-role-sub">(Ký, ghi rõ chức danh)</div>
          ${Q(s.CHAIRMAN,a,`Chủ tịch Hội đồng`,{isSamplePreview:o,sampleTitle:c||`Chủ tịch Hội đồng`,color:`#0b3b8c`})}
          <div class="sig-name">${Y(c||`....................`)}</div>
        </td>
        <td style="width:33.33%;">
          <div class="sig-role-title">PHÒNG TÀI CHÍNH KẾ TOÁN</div>
          <div class="sig-role-sub">(Ủy viên)</div>
          ${Q(s.ACCOUNTANT,a,`Phòng TCKT`,{isSamplePreview:o,sampleTitle:l||`Trưởng phòng TCKT`,color:`#0f766e`})}
          <div class="sig-name">${Y(l||`....................`)}</div>
        </td>
        <td style="width:33.33%;">
          <div class="sig-role-title">THƯ KÝ HỘI ĐỒNG</div>
          <div class="sig-role-sub">(Quản lý tài sản)</div>
          ${Q(s.ASSET_MANAGER,a,`Thư ký Hội đồng`,{isSamplePreview:o,sampleTitle:u||`Quản lý Tài sản`,color:`#1d4ed8`})}
          <div class="sig-name">${Y(u||`....................`)}</div>
        </td>
      </tr>
    </table>
  `;return $({title:`Bien_ban_hop_Hoi_dong_thanh_ly_${n}`,docNumberLineHtml:`Số: ${Y(n,`mono`)}`,headerDateHtml:`Hà Nội, ngày ${t.day} tháng ${t.month} năm ${t.year}`,bodyHtml:f,footerLeftHtml:`Biên bản họp Hội đồng thanh lý (${n})`})},ci=(e={})=>{let t=Z(e.docDate),n=e.docCode||`KKTL-TS-${t.year}${t.month}${t.day}`,r=Array.isArray(e.items)&&e.items.length>0?e.items:[],i=r.reduce((e,t)=>e+Number(t.purchaseCost||0),0),a=e.mode===`paper`?`paper`:`digital`,o=!!e.isSamplePreview,s=e.signatures||{},c=e.assetManagerName||(o?`Chuyên viên Quản lý Tài sản`:``),l=e.proposerName||(o?`Trưởng đơn vị sử dụng`:``),u=e.directorName||(o?`Chủ tịch Hội đồng thanh lý`:``),d=`
    <div class="doc-title-block" style="margin:6px 0 8px;">
      <div class="doc-title-main">BẢNG KIỂM KÊ TÀI SẢN CỐ ĐỊNH ĐỀ NGHỊ THANH LÝ</div>
      <div class="doc-title-sub">Hồ sơ thanh lý số: ${Y(n,`mono`)}</div>
      <div class="doc-title-rule"></div>
    </div>

    <table class="data-table">
      <thead>
        <tr>
          <th style="width:34px;">STT</th>
          <th style="width:13%;">Số kiểm kê / Mã TS</th>
          <th style="width:22%;">Tên tài sản cố định</th>
          <th style="width:10%;">Ngày ĐVSD</th>
          <th style="width:16%;">Đơn vị đang sử dụng</th>
          <th style="width:13%;">Nguyên giá (VNĐ)</th>
          <th>Tình trạng kỹ thuật thực tế</th>
          <th style="width:13%;">Phương án đề xuất</th>
        </tr>
      </thead>
      <tbody>
        ${r.length>0?r.map((t,n)=>`
              <tr>
                <td class="text-center">${n+1}</td>
                <td class="mono text-center">${Y(t.assetCode||`---`)}</td>
                <td class="font-bold">${Y(t.name||`---`)}</td>
                <td class="text-center">${Y(t.commissionedDateText||`Không rõ`)}</td>
                <td>${Y(t.unitName||e.proposingUnit||`---`)}</td>
                <td class="text-right mono">${Y(Ut(t.purchaseCost))}</td>
                <td>${J(t.disposalReason||t.specs||`Hư hỏng không thể sửa chữa`)}</td>
                <td class="text-center">${J(e.liquidationMethod===`DESTROY`?`Hủy bỏ`:`Bán thanh lý`)}</td>
              </tr>`).join(``):`<tr><td colspan="8" class="text-center italic">Chưa có TSCĐ trong bảng kiểm kê</td></tr>`}
        <tr class="total-row">
          <td colspan="5" class="text-right">Tổng cộng (${r.length} TSCĐ):</td>
          <td class="text-right mono">${Y(Ut(i))}</td>
          <td colspan="2"></td>
        </tr>
      </tbody>
    </table>

    <table class="sig-table">
      <tr>
        <td style="width:33.33%;">
          <div class="sig-role-title">NGƯỜI LẬP BẢNG</div>
          <div class="sig-role-sub">(Quản lý tài sản)</div>
          ${Q(s.ASSET_MANAGER,a,`Người lập bảng`,{isSamplePreview:o,sampleTitle:c||`Quản lý Tài sản`,color:`#0f172a`,compact:!0})}
          <div class="sig-name">${Y(c||`....................`)}</div>
        </td>
        <td style="width:33.33%;">
          <div class="sig-role-title">ĐƠN VỊ SỬ DỤNG</div>
          <div class="sig-role-sub">(Xác nhận kiểm kê)</div>
          ${Q(s.USING_DEPT,a,`Đơn vị sử dụng`,{isSamplePreview:o,sampleTitle:l||`Đơn vị sử dụng`,color:`#0f766e`,compact:!0})}
          <div class="sig-name">${Y(l||`....................`)}</div>
        </td>
        <td style="width:33.33%;">
          <div class="sig-role-title">CHỦ TỊCH HỘI ĐỒNG</div>
          <div class="sig-role-sub">(Phê duyệt kiểm kê)</div>
          ${Q(s.DIRECTOR,a,`Chủ tịch Hội đồng`,{isSamplePreview:o,sampleTitle:u||`Chủ tịch Hội đồng`,color:`#0b3b8c`,compact:!0})}
          <div class="sig-name">${Y(u||`....................`)}</div>
        </td>
      </tr>
    </table>
  `;return $({title:`Bang_kiem_ke_TSCD_thanh_ly_${n}`,orientation:`landscape`,docNumberLineHtml:`Số: ${Y(n,`mono`)}`,headerDateHtml:`Hà Nội, ngày ${t.day} tháng ${t.month} năm ${t.year}`,bodyHtml:d,footerLeftHtml:`Bảng kiểm kê TSCĐ đề nghị thanh lý (${n})`})},li=(e={})=>{let t=Z(e.docDate),n=e.docCode||`KKTL-VT-${t.year}${t.month}${t.day}`,r=Array.isArray(e.items)&&e.items.length>0?e.items:[],i=e.mode===`paper`?`paper`:`digital`,a=!!e.isSamplePreview,o=e.signatures||{},s=e.assetManagerName||(a?`Thủ kho / Quản lý Tài sản`:``),c=e.proposerName||(a?`Trưởng đơn vị đề nghị`:``),l=e.directorName||(a?`Chủ tịch Hội đồng thanh lý`:``),u=`
    <div class="doc-title-block" style="margin:6px 0 8px;">
      <div class="doc-title-main">BẢNG KIỂM KÊ CCDC / HÀNG TỒN KHO ĐỀ NGHỊ THANH LÝ</div>
      <div class="doc-title-sub">Hồ sơ thanh lý số: ${Y(n,`mono`)}</div>
      <div class="doc-title-rule"></div>
    </div>

    <table class="data-table">
      <thead>
        <tr>
          <th style="width:34px;">STT</th>
          <th style="width:14%;">Mã CCDC / Vật tư</th>
          <th style="width:24%;">Tên CCDC / Vật tư / Hàng tồn kho</th>
          <th style="width:65px;">ĐVT</th>
          <th style="width:70px;">Số lượng</th>
          <th style="width:11%;">Ngày ĐVSD</th>
          <th>Tình trạng thực tế &amp; Lý do thanh lý / hủy</th>
          <th style="width:13%;">Phương án xử lý</th>
        </tr>
      </thead>
      <tbody>
        ${r.length>0?r.map((t,n)=>`
              <tr>
                <td class="text-center">${n+1}</td>
                <td class="mono text-center">${Y(t.assetCode||`---`)}</td>
                <td class="font-bold">${Y(t.name||`---`)}</td>
                <td class="text-center">${Y(t.unit||`Cái`)}</td>
                <td class="text-right mono">${Y(t.quantity||1)}</td>
                <td class="text-center">${Y(t.commissionedDateText||`Không rõ`)}</td>
                <td>${J(t.disposalReason||`Hết giá trị sử dụng / Hư hỏng`)}</td>
                <td class="text-center">${J(e.liquidationMethod===`DESTROY`?`Xuất hủy`:`Bán phế liệu`)}</td>
              </tr>`).join(``):`<tr><td colspan="8" class="text-center italic">Chưa có CCDC / vật tư trong bảng kiểm kê</td></tr>`}
      </tbody>
    </table>

    <table class="sig-table">
      <tr>
        <td style="width:33.33%;">
          <div class="sig-role-title">NGƯỜI LẬP BẢNG</div>
          <div class="sig-role-sub">(Thủ kho / Quản lý TS)</div>
          ${Q(o.ASSET_MANAGER,i,`Người lập bảng`,{isSamplePreview:a,sampleTitle:s||`Thủ kho / Quản lý TS`,color:`#0f172a`,compact:!0})}
          <div class="sig-name">${Y(s||`....................`)}</div>
        </td>
        <td style="width:33.33%;">
          <div class="sig-role-title">ĐƠN VỊ ĐỀ NGHỊ</div>
          <div class="sig-role-sub">(Ký xác nhận)</div>
          ${Q(o.USING_DEPT,i,`Đơn vị đề nghị`,{isSamplePreview:a,sampleTitle:c||`Đơn vị đề nghị`,color:`#0f766e`,compact:!0})}
          <div class="sig-name">${Y(c||`....................`)}</div>
        </td>
        <td style="width:33.33%;">
          <div class="sig-role-title">HỘI ĐỒNG THANH LÝ</div>
          <div class="sig-role-sub">(Chấp thuận xử lý)</div>
          ${Q(o.DIRECTOR,i,`Hội đồng thanh lý`,{isSamplePreview:a,sampleTitle:l||`Hội đồng thanh lý`,color:`#0b3b8c`,compact:!0})}
          <div class="sig-name">${Y(l||`....................`)}</div>
        </td>
      </tr>
    </table>
  `;return $({title:`Bang_kiem_ke_CCDC_HTK_thanh_ly_${n}`,orientation:`landscape`,docNumberLineHtml:`Số: ${Y(n,`mono`)}`,headerDateHtml:`Hà Nội, ngày ${t.day} tháng ${t.month} năm ${t.year}`,bodyHtml:u,footerLeftHtml:`Bảng kiểm kê CCDC / HTK đề nghị thanh lý (${n})`})},ui=(e={})=>{let t=Z(e.docDate),n=e.docCode||`DGL-${t.year}${t.month}${t.day}`,r=Array.isArray(e.items)&&e.items.length>0?e.items:[],i=Number(e.salvageValue||0),a=e.mode===`paper`?`paper`:`digital`,o=!!e.isSamplePreview,s=e.signatures||{},c=e.directorName||(o?`Chủ tịch Hội đồng thanh lý`:``),l=e.chiefAccountantName||(o?`Trưởng phòng Tài chính kế toán`:``),u=e.assetManagerName||(o?`Chuyên viên Quản lý Tài sản`:``),d=`
    <div class="doc-title-block">
      <div class="doc-title-main">BIÊN BẢN ĐÁNH GIÁ LẠI TÀI SẢN THANH LÝ</div>
      <div class="doc-title-sub">Xác định giá trị thu hồi / Giá khởi điểm bán thanh lý</div>
      <div class="doc-title-rule"></div>
    </div>

    <div class="para para-indent">
      Căn cứ Bảng kiểm kê thanh lý và Biên bản họp Hội đồng thanh lý số ${Y(n,`mono`)}${e.boardDecisionNo?` · Nghị quyết HĐQT số: ${J(e.boardDecisionNo,`mono`)}`:``};
      Hội đồng tiến hành đánh giá lại giá trị thực tế tài sản thanh lý như sau:
    </div>

    <table class="data-table">
      <thead>
        <tr>
          <th style="width:34px;">STT</th>
          <th style="width:15%;">Mã TS / CCDC</th>
          <th style="width:26%;">Tên tài sản / vật tư</th>
          <th style="width:16%;">Nguyên giá sổ sách (VNĐ)</th>
          <th style="width:16%;">Giá trị thu hồi / Đề xuất bán (VNĐ)</th>
          <th>Cơ sở định giá &amp; Ghi chú</th>
        </tr>
      </thead>
      <tbody>
        ${r.length>0?r.map((e,t)=>`
              <tr>
                <td class="text-center">${t+1}</td>
                <td class="mono text-center">${Y(e.assetCode||`---`)}</td>
                <td class="font-bold">${Y(e.name||`---`)}</td>
                <td class="text-right mono">${Y(Ut(e.purchaseCost))}</td>
                <td class="text-right mono font-bold">${J(Ht(e.salvageValue??i))}</td>
                <td>${J(e.revalNote||`Khảo sát giá thị trường phế liệu / tài sản tương đương`)}</td>
              </tr>`).join(``):`<tr><td colspan="6" class="text-center italic">Chưa có dòng đánh giá lại</td></tr>`}
      </tbody>
    </table>

    <table class="sig-table">
      <tr>
        <td style="width:33.33%;">
          <div class="sig-role-title">CHỦ TỊCH HỘI ĐỒNG</div>
          <div class="sig-role-sub">(Phê duyệt giá trị)</div>
          ${Q(s.CHAIRMAN,a,`Chủ tịch Hội đồng`,{isSamplePreview:o,sampleTitle:c||`Chủ tịch Hội đồng`,color:`#0b3b8c`})}
          <div class="sig-name">${Y(c||`....................`)}</div>
        </td>
        <td style="width:33.33%;">
          <div class="sig-role-title">PHÒNG TÀI CHÍNH KẾ TOÁN</div>
          <div class="sig-role-sub">(Thẩm định giá trị)</div>
          ${Q(s.ACCOUNTANT,a,`Phòng TCKT`,{isSamplePreview:o,sampleTitle:l||`Trưởng phòng TCKT`,color:`#0f766e`})}
          <div class="sig-name">${Y(l||`....................`)}</div>
        </td>
        <td style="width:33.33%;">
          <div class="sig-role-title">BP QUẢN LÝ TÀI SẢN</div>
          <div class="sig-role-sub">(Thư ký HĐTL)</div>
          ${Q(s.ASSET_MANAGER,a,`Quản lý Tài sản`,{isSamplePreview:o,sampleTitle:u||`Quản lý Tài sản`,color:`#1d4ed8`})}
          <div class="sig-name">${Y(u||`....................`)}</div>
        </td>
      </tr>
    </table>
  `;return $({title:`Bien_ban_danh_gia_lai_tai_san_thanh_ly_${n}`,docNumberLineHtml:`Số: ${Y(n,`mono`)}`,headerDateHtml:`Hà Nội, ngày ${t.day} tháng ${t.month} năm ${t.year}`,bodyHtml:d,footerLeftHtml:`Biên bản đánh giá lại tài sản thanh lý (${n})`})},di=(e={})=>{let t=Z(e.docDate),n=e.docCode||`BGTL-${t.year}${t.month}${t.day}`,r=Array.isArray(e.items)&&e.items.length>0?e.items:[],i=e.mode===`paper`?`paper`:`digital`,a=!!e.isSamplePreview,o=e.signatures||{},s=e.assetManagerName||(a?`Thủ kho / Quản lý Tài sản`:``),c=e.chiefAccountantName||(a?`Kế toán viên Tài chính kế toán`:``),l=e.buyerName||(a?`Đại diện Đơn vị tiếp nhận thanh lý`:``),u=`
    <div class="doc-title-block">
      <div class="doc-title-main">BIÊN BẢN BÀN GIAO TÀI SẢN / VẬT TƯ THANH LÝ</div>
      <div class="doc-title-sub">Giao nhận tài sản bán thanh lý / phế liệu thu hồi</div>
      <div class="doc-title-rule"></div>
    </div>

    <div class="party-box">
      <table class="party-grid">
        <tr><td style="width:170px;font-weight:700;">Bên giao (Công ty):</td><td>${zt} — Đại diện: ${Y(s||`Quản lý Tài sản`)}</td></tr>
        <tr><td style="font-weight:700;">Bên nhận / Đơn vị mua:</td><td>${J(l||`Đơn vị thu mua / Tiếp nhận thanh lý`)}</td></tr>
        <tr><td style="font-weight:700;">Hợp đồng / Phiếu thu số:</td><td>${J(e.contractOrReceiptNo||e.docCode||`---`,`mono`)}</td></tr>
      </table>
    </div>

    <table class="data-table">
      <thead>
        <tr>
          <th style="width:34px;">STT</th>
          <th style="width:16%;">Mã TS / CCDC</th>
          <th style="width:30%;">Tên tài sản / vật tư thanh lý</th>
          <th style="width:70px;">SL / ĐVT</th>
          <th style="width:16%;">Giá trị giao nhận (VNĐ)</th>
          <th>Tình trạng bàn giao</th>
        </tr>
      </thead>
      <tbody>
        ${r.length>0?r.map((t,n)=>`
              <tr>
                <td class="text-center">${n+1}</td>
                <td class="mono text-center">${Y(t.assetCode||`---`)}</td>
                <td class="font-bold">${Y(t.name||`---`)}</td>
                <td class="text-center">${Y(t.quantity||1)} ${Y(t.unit||`Cái`)}</td>
                <td class="text-right mono">${J(Ht(t.salvageValue??e.salvageValue??0))}</td>
                <td>Nguyên trạng thanh lý theo kiểm kê</td>
              </tr>`).join(``):`<tr><td colspan="6" class="text-center italic">Chưa có danh mục giao nhận</td></tr>`}
      </tbody>
    </table>

    <table class="sig-table">
      <tr>
        <td style="width:33.33%;">
          <div class="sig-role-title">BÊN GIAO (QLTS / THỦ KHO)</div>
          <div class="sig-role-sub">(Ký, ghi rõ chức danh)</div>
          ${Q(o.DELIVERER||o.ASSET_MANAGER,i,`Bên giao`,{isSamplePreview:a,sampleTitle:s||`Quản lý Tài sản`,color:`#0f172a`})}
          <div class="sig-name">${Y(s||`....................`)}</div>
        </td>
        <td style="width:33.33%;">
          <div class="sig-role-title">CHỨNG KIẾN (TCKT / HĐTL)</div>
          <div class="sig-role-sub">(Kiểm tra &amp; xác nhận)</div>
          ${Q(o.ACCOUNTANT,i,`Chứng kiến`,{isSamplePreview:a,sampleTitle:c||`Kế toán viên TCKT`,color:`#0f766e`})}
          <div class="sig-name">${Y(c||`....................`)}</div>
        </td>
        <td style="width:33.33%;">
          <div class="sig-role-title">BÊN NHẬN / ĐƠN VỊ MUA</div>
          <div class="sig-role-sub">(Đã nhận đủ tài sản)</div>
          ${Q(o.BUYER||o.RECEIVER,i,`Bên nhận`,{isSamplePreview:a,sampleTitle:l||`Đơn vị tiếp nhận`,color:`#1d4ed8`})}
          <div class="sig-name">${J(l||`....................`)}</div>
        </td>
      </tr>
    </table>
  `;return $({title:`Bien_ban_ban_giao_tai_san_thanh_ly_${n}`,docNumberLineHtml:`Số: ${Y(n,`mono`)}`,headerDateHtml:`Hà Nội, ngày ${t.day} tháng ${t.month} năm ${t.year}`,bodyHtml:u,footerLeftHtml:`Biên bản bàn giao tài sản / vật tư thanh lý (${n})`})},fi=(e={})=>{let t=Z(e.docDate),n=e.docCode||`BBH-${t.year}${t.month}${t.day}`,r=Array.isArray(e.items)&&e.items.length>0?e.items:[],i=Array.isArray(e.destructionBeforePhotos)?e.destructionBeforePhotos:[],a=Array.isArray(e.destructionAfterPhotos)?e.destructionAfterPhotos:[],o=e.mode===`paper`?`paper`:`digital`,s=!!e.isSamplePreview,c=e.signatures||{},l=e.directorName||(s?`Chủ tịch Hội đồng thanh lý`:``),u=e.assetManagerName||(s?`Chuyên viên Quản lý Tài sản`:``),d=e.chiefAccountantName||(s?`Trưởng phòng Tài chính kế toán`:``),f=(e=[],t)=>e.length===0?`<div class="italic" style="font-size:11.5px;color:#64748b;">${q(t)}</div>`:`
      <div class="photo-grid">
        ${e.map((e,t)=>{let n=e.url||e.webViewLink||``,r=e.file_name||e.name||`Anh_${t+1}`;return`
              <div class="photo-card">
                ${(/\.(png|jpe?g|webp|gif)(\?|$)/i.test(n)||/\.(png|jpe?g|webp|gif)$/i.test(r))&&n?`<img src="${q(n)}" alt="${q(r)}" />`:`<div style="height:64px;display:flex;align-items:center;justify-content:center;background:#f8fafc;">[Tệp ảnh minh chứng]</div>`}
                <div class="mono">${q(r)}</div>
              </div>`}).join(``)}
      </div>`,p=`
    <div class="doc-title-block">
      <div class="doc-title-main">BIÊN BẢN HỦY TÀI SẢN / VẬT TƯ</div>
      <div class="doc-title-sub">Kèm hình ảnh hiện trạng TRƯỚC và SAU khi hủy</div>
      <div class="doc-title-rule"></div>
    </div>

    <div class="party-box">
      <table class="party-grid">
        <tr><td style="width:170px;font-weight:700;">Địa điểm tiêu hủy:</td><td>${J(e.locationText||`Tại khuôn viên Nhà máy / Đơn vị xử lý môi trường`)}</td></tr>
        <tr><td style="font-weight:700;">Phương thức hủy:</td><td>${J(e.destructionMethod||`Cắt phá, làm biến dạng không còn khả năng tái sử dụng / Xử lý theo quy định`)}</td></tr>
        <tr><td style="font-weight:700;">Thư mục hồ sơ:</td><td class="mono">${Y(e.driveFolderCode||n)}</td></tr>
      </table>
    </div>

    <table class="data-table">
      <thead>
        <tr>
          <th style="width:34px;">STT</th>
          <th style="width:16%;">Mã TS / CCDC</th>
          <th style="width:30%;">Tên tài sản / vật tư hủy</th>
          <th style="width:70px;">SL / ĐVT</th>
          <th>Lý do &amp; Kết quả tiêu hủy</th>
        </tr>
      </thead>
      <tbody>
        ${r.length>0?r.map((e,t)=>`
              <tr>
                <td class="text-center">${t+1}</td>
                <td class="mono text-center">${Y(e.assetCode||`---`)}</td>
                <td class="font-bold">${Y(e.name||`---`)}</td>
                <td class="text-center">${Y(e.quantity||1)} ${Y(e.unit||`Cái`)}</td>
                <td>${J(e.disposalReason||`Đã tiêu hủy hoàn toàn trước sự chứng kiến của Hội đồng`)}</td>
              </tr>`).join(``):`<tr><td colspan="5" class="text-center italic">Chưa có danh mục hủy</td></tr>`}
      </tbody>
    </table>

    <div class="section-heading">PHỤ LỤC HÌNH ẢNH MINH CHỨNG TIÊU HỦY</div>
    <div style="margin-bottom:8px;">
      <div class="font-bold" style="font-size:12px;">1. Ảnh hiện trạng TRƯỚC khi hủy (${i.length} ảnh):</div>
      ${f(i,`Chưa tải lên ảnh trước khi hủy`)}
    </div>
    <div style="margin-bottom:8px;">
      <div class="font-bold" style="font-size:12px;">2. Ảnh hiện trạng SAU khi hủy (${a.length} ảnh):</div>
      ${f(a,`Chưa tải lên ảnh sau khi hủy`)}
    </div>

    <table class="sig-table">
      <tr>
        <td style="width:33.33%;">
          <div class="sig-role-title">ĐẠI DIỆN HỘI ĐỒNG TL</div>
          <div class="sig-role-sub">(Chủ trì tiêu hủy)</div>
          ${Q(c.CHAIRMAN,o,`Đại diện Hội đồng TL`,{isSamplePreview:s,sampleTitle:l||`Chủ tịch Hội đồng TL`,color:`#0b3b8c`})}
          <div class="sig-name">${Y(l||`....................`)}</div>
        </td>
        <td style="width:33.33%;">
          <div class="sig-role-title">BP QUẢN LÝ TÀI SẢN</div>
          <div class="sig-role-sub">(Thực hiện &amp; Chụp ảnh)</div>
          ${Q(c.ASSET_MANAGER,o,`Quản lý Tài sản`,{isSamplePreview:s,sampleTitle:u||`Quản lý Tài sản`,color:`#1d4ed8`})}
          <div class="sig-name">${Y(u||`....................`)}</div>
        </td>
        <td style="width:33.33%;">
          <div class="sig-role-title">PHÒNG TCKT / CHỨNG KIẾN</div>
          <div class="sig-role-sub">(Xác nhận hoàn tất hủy)</div>
          ${Q(c.ACCOUNTANT,o,`Phòng TCKT / Chứng kiến`,{isSamplePreview:s,sampleTitle:d||`Trưởng phòng TCKT`,color:`#0f766e`})}
          <div class="sig-name">${Y(d||`....................`)}</div>
        </td>
      </tr>
    </table>
  `;return $({title:`Bien_ban_huy_tai_san_vat_tu_${n}`,docNumberLineHtml:`Số: ${Y(n,`mono`)}`,headerDateHtml:`Hà Nội, ngày ${t.day} tháng ${t.month} năm ${t.year}`,bodyHtml:p,footerLeftHtml:`Biên bản hủy tài sản / vật tư (${n})`})},pi=(e,t={})=>{if(!e)return{};let n=t.profiles||[],r=t.departments||[],i=t.assets||[],a=t.itemDefinitions||[],o=t.locations||[],s=t.categories||[],c=new Map(n.map(e=>[e.id,e])),l=new Map(r.map(e=>[e.id,e])),u=new Map(i.map(e=>[e.id,e])),d=new Map(a.map(e=>[e.id,e])),f=new Map(o.map(e=>[e.id,e])),p=new Map(s.map(e=>[e.id,e])),m=e.created_by&&c.get(e.created_by)||null,h=e.requesting_department_id&&l.get(e.requesting_department_id)||e.from_department_id&&l.get(e.from_department_id)||m?.department_id&&l.get(m.department_id)||null,g=sn(n),_=Array.isArray(e.asset_workflow_steps)?e.asset_workflow_steps:[],v=_.find(e=>[`DIRECTOR_LOSS_DECISION`,`DIRECTOR_APPROVAL`].includes(e.step_code)),y=_.find(e=>e.step_code===`INCIDENT_LOSS_MINUTES`),b=Array.isArray(t.maintenanceTickets)?t.maintenanceTickets:[],x=Array.isArray(t.stocktakes)?t.stocktakes:[],S=e.linked_ticket_id?b.find(t=>t.id===e.linked_ticket_id):null,C=e.linked_stocktake_id?x.find(t=>t.id===e.linked_stocktake_id):null,w=S?Kt(S.official_doc_number,S.code,S.reported_at||S.created_at):``,T=C?Kt(C.official_doc_number||C.code,C.name,C.ended_at||C.completed_at||C.created_at):``,E=Kt(e.official_doc_number,e.case_code,y?.acted_at||e.created_at),D=Array.isArray(e.asset_workflow_case_items)?e.asset_workflow_case_items:[],O=Array.from(new Set([...e.target_asset_id?[e.target_asset_id]:[],...D.map(e=>e.asset_id).filter(Boolean)])),k=O.length>0?O.map(e=>u.get(e)).filter(Boolean).map(t=>{let n=d.get(t.item_definition_id),r=Yn(t,c,f,p,d,l),i=r?l.get(r):h,a=t.current_holder_id?c.get(t.current_holder_id):null;return{assetCode:t.asset_code||`---`,name:t.name||n?.name||`---`,commissionedDateText:X(t.commissioned_date||t.purchased_date),purchaseCost:Number(t.original_cost||0),unitName:i?.name||h?.name||`---`,holderTitle:a?`${a.job_position||a.full_name}`:`Đơn vị quản lý trực tiếp`,lossCause:e.notes||`Thất lạc trong quá trình sử dụng / kiểm kê`}}):D.map(t=>{let n=t.item_definition_id?d.get(t.item_definition_id):null;return{assetCode:t.asset_code||n?.code||`---`,name:n?.name||e.title||`---`,commissionedDateText:`---`,purchaseCost:Number(t.unit_price||e.estimated_amount||0),unitName:h?.name||`---`,holderTitle:`Đơn vị sử dụng`,lossCause:t.notes||e.notes||`Thất lạc / Mất tài sản`}}),A=new Date(e.created_at||Date.now()).getFullYear();return{decisionNumber:`..../${A}/QĐ-XLMT/HEM EMM`,docCode:e.case_code||`XLMT-${A}`,docDate:e.completed_at||e.created_at||new Date().toISOString(),refReportCode:E||`BBM-${e.case_code||A}`,lossMinutesCode:E,linkedTicketCode:w,linkedStocktakeCode:T,lossSourceType:C?`STOCKTAKE`:S?`TICKET`:`DIRECT`,usingUnitName:h?.name||`Đơn vị sử dụng`,responsibilityConclusion:e.notes||`Xác định trách nhiệm quản lý trực tiếp và khấu trừ bồi thường theo giá trị còn lại trên sổ sách`,compensationAmount:Number(e.actual_amount||e.estimated_amount||0),directorName:g?.full_name||``,signatures:v?.signatures||{},items:k}},mi=(e={})=>{let t=Z(e.docDate),n=e.decisionNumber||`..../${t.year}/QĐ-XLMT/HEM EMM`,r=Array.isArray(e.items)&&e.items.length>0?e.items:[],i=e.mode===`paper`?`paper`:`digital`,a=!!e.isSamplePreview,o=e.signatures||{},s=e.directorName||(a?`Tổng Giám đốc`:``),c=r.reduce((e,t)=>e+Number(t.purchaseCost||0),0),l=Number(e.compensationAmount||0),u=`
    <div class="doc-title-block">
      <div class="doc-title-main">QUYẾT ĐỊNH</div>
      <div class="doc-title-sub">Về việc xử lý mất tài sản, quy trách nhiệm bồi thường &amp; ghi giảm sổ sách</div>
      <div class="doc-title-rule"></div>
    </div>

    <div class="text-center font-bold" style="margin:8px 0 10px;line-height:1.4;">
      TỔNG GIÁM ĐỐC<br/>${Rt}
    </div>

    <div class="para para-indent italic">Căn cứ Điều lệ tổ chức và hoạt động của ${zt};</div>
    <div class="para para-indent italic">Căn cứ Quy định quản lý, sử dụng Tài sản cố định và Công cụ dụng cụ hiện hành;</div>
    ${e.linkedTicketCode?`<div class="para para-indent italic">Căn cứ Phiếu báo mất / sự cố tài sản đột xuất số ${Y(e.linkedTicketCode,`mono`)};</div>`:``}
    ${e.linkedStocktakeCode?`<div class="para para-indent italic">Căn cứ Biên bản kiểm kê và xử lý chênh lệch thuộc đợt kiểm kê ${Y(e.linkedStocktakeCode,`mono`)};</div>`:``}
    <div class="para para-indent italic">Căn cứ Biên bản xác minh nguyên nhân mất tài sản &amp; trách nhiệm bồi thường số ${Y(e.lossMinutesCode||e.refReportCode||e.docCode||`---`,`mono`)} và ý kiến đề xuất của Bộ phận Kiểm soát nội bộ, Phòng Tài chính kế toán;</div>

    <div class="text-center font-bold" style="font-size:14px;margin:10px 0 8px;">QUYẾT ĐỊNH:</div>

    <div class="para para-indent">
      <span class="font-bold">Điều 1.</span> Phê duyệt phương án xử lý mất tài sản và ghi giảm khỏi sổ theo dõi tài sản của Công ty đối với danh mục sau:
    </div>

    <table class="data-table">
      <thead>
        <tr>
          <th style="width:34px;">STT</th>
          <th style="width:15%;">Mã TS / CCDC</th>
          <th style="width:24%;">Tên tài sản / CCDC</th>
          <th style="width:16%;">Đơn vị / Chức danh giữ</th>
          <th style="width:15%;">Nguyên giá / GTCL (VNĐ)</th>
          <th>Nguyên nhân &amp; Kết luận xác minh</th>
        </tr>
      </thead>
      <tbody>
        ${r.length>0?r.map((t,n)=>`
              <tr>
                <td class="text-center">${n+1}</td>
                <td class="mono text-center">${Y(t.assetCode||`---`)}</td>
                <td class="font-bold">${Y(t.name||`---`)}</td>
                <td>${Y(t.unitName||e.usingUnitName||`---`)}${t.holderTitle?`<br/><span class="italic" style="font-size:11px;">(${Y(t.holderTitle)})</span>`:``}</td>
                <td class="text-right mono">${Y(Ut(t.purchaseCost))}</td>
                <td>${J(t.lossCause||`Thất lạc không tìm thấy khi kiểm kê`)}</td>
              </tr>`).join(``):`<tr><td colspan="6" class="text-center italic">Theo danh mục tài sản mất đính kèm</td></tr>`}
        <tr class="total-row">
          <td colspan="4" class="text-right">Tổng giá trị tài sản ghi giảm (${r.length} hạng mục):</td>
          <td class="text-right mono">${Y(Ut(c))}</td>
          <td></td>
        </tr>
      </tbody>
    </table>

    <div class="para para-indent">
      <span class="font-bold">Điều 2. Trách nhiệm bồi thường &amp; Xử lý tài chính:</span>
      ${J(e.responsibilityConclusion||`Cá nhân/Đơn vị để xảy ra mất tài sản chịu trách nhiệm bồi thường theo giá trị còn lại trên sổ sách kế toán`)}.
      ${l>0?` Tổng số tiền bồi thường thu hồi: <span class="mono font-bold">${J(Ht(l))} VNĐ</span> (${J(vr(l))}).`:``}
    </div>

    <div class="para para-indent">
      <span class="font-bold">Điều 3.</span> Giao Phòng Tài chính kế toán thực hiện hạch toán ghi giảm tài sản và thu hồi / khấu trừ khoản bồi thường (nếu có); giao Bộ phận Quản lý tài sản (Phòng Hành chính nhân sự) cập nhật trạng thái ghi giảm trên hệ thống và lưu hồ sơ pháp lý.
    </div>
    <div class="para para-indent">
      <span class="font-bold">Điều 4.</span> Các Ông/Bà Trưởng phòng Tài chính kế toán, Trưởng phòng Hành chính nhân sự, Trưởng Bộ phận Kiểm soát nội bộ và Trưởng các đơn vị, cá nhân liên quan chịu trách nhiệm thi hành Quyết định này./.
    </div>

    <table style="width:100%;border-collapse:collapse;margin-top:14px;">
      <tr>
        <td style="width:48%;vertical-align:top;font-size:11.5px;">
          <div class="font-bold italic" style="text-decoration:underline;">Nơi nhận:</div>
          <div>- Như Điều 4;</div>
          <div>- Lưu: Văn thư, Phòng TCKT, Phòng HCNS.</div>
        </td>
        <td style="width:52%;text-align:center;">
          <div class="font-bold">TỔNG GIÁM ĐỐC</div>
          <div class="italic" style="font-size:11px;">(Ký, ghi rõ chức danh và đóng dấu)</div>
          ${Q(o.DIRECTOR,i,`Tổng Giám đốc`,{isSamplePreview:a,sampleTitle:s||`Tổng Giám đốc`,color:`#0b3b8c`})}
          <div class="font-bold">${Y(s||`........................`)}</div>
        </td>
      </tr>
    </table>
  `;return $({title:`QD_Xu_ly_mat_tai_san_${e.docCode||`XLMT`}`,docNumberLineHtml:`Số: ${J(n,`font-bold`)}`,headerDateHtml:`Hà Nội, ngày ${t.day} tháng ${t.month} năm ${t.year}`,bodyHtml:u,footerLeftHtml:`Quyết định xử lý mất tài sản, bồi thường & ghi giảm`})},hi={handover_inter_dept:{label:`BBBG Liên đơn vị (IT → TC, 4 chữ ký)`,data:{isSamplePreview:!0,sampleSignedAt:`12/12/2026 09:30`,docCode:`BBBG26121205-IT-TC`,handoverDate:`2026-12-12T09:30:00`,locationText:`Tại Công ty`,decisionCode:`05/2026/QĐ-TGĐ/HEM EMM`,decisionDate:`2026-12-11`,assetScopeTitle:`TÀI SẢN CỐ ĐỊNH / CÔNG CỤ DỤNG CỤ`,fromDeptCode:`IT`,fromDeptName:`Bộ phận Công nghệ thông tin`,toDeptCode:`TC`,toDeptName:`Phòng Tài chính kế toán`,fromHolderName:`Chuyên viên Công nghệ thông tin`,fromHolderTitle:`Chuyên viên Công nghệ thông tin`,fromManagerName:`Trưởng Bộ phận Công nghệ thông tin`,toHolderName:`Kế toán viên Tài chính kế toán`,toHolderTitle:`Kế toán viên`,toManagerName:`Trưởng phòng Tài chính kế toán`,isFromDirector:!1,isToDirector:!1,notes:`Thiết bị hoạt động ổn định, đã cài đặt phần mềm kế toán nội bộ.`,items:[{name:`Máy tính để bàn Dell OptiPlex 7010`,commissionedDateText:`15/03/2024`,inventoryCode:`TSCD-IT-0012`,specs:`CPU: Intel Core i5-13500; RAM: 16GB DDR4; SSD: 512GB NVMe; Màn hình: Dell 24 inch`,technicalDocs:`Phiếu bảo hành + Dây nguồn + Cáp DP`}],signatures:{DELIVERER:{signer_name:`Chuyên viên CNTT`,signed_at:`2026-12-12T09:32:00`,signature_base64:fn(`Chuyen vien CNTT`)},DELIVERER_MANAGER:{signer_name:`Trưởng BP CNTT`,signed_at:`2026-12-12T10:18:00`,signature_base64:fn(`Truong BP CNTT`,`#0f766e`)},RECEIVER_MANAGER:{signer_name:`Trưởng phòng TCKT`,signed_at:`2026-12-12T10:05:00`,signature_base64:fn(`Truong phong TCKT`,`#1d4ed8`)},RECEIVER:{signer_name:`Kế toán viên TCKT`,signed_at:`2026-12-12T10:40:00`,signature_base64:fn(`Ke toan vien TCKT`,`#7c2d12`)}}}},handover_internal:{label:`BBBG Nội bộ đơn vị (Gộp 1 chữ ký Quản lý)`,data:{isSamplePreview:!0,sampleSignedAt:`12/12/2026 14:00`,docCode:`BBBG26121206-SX-SX`,handoverDate:`2026-12-12T14:00:00`,locationText:`Xưởng Cơ khí - Nhà máy HEM EMM`,decisionCode:``,assetScopeTitle:`CÔNG CỤ DỤNG CỤ SẢN XUẤT`,fromDeptCode:`SX`,fromDeptName:`Xưởng Sản xuất`,toDeptCode:`SX`,toDeptName:`Xưởng Sản xuất`,fromHolderName:`Tổ trưởng Tổ Sản xuất 1`,fromHolderTitle:`Tổ trưởng Tổ Sản xuất`,fromManagerName:`Quản đốc Xưởng Sản xuất`,toHolderName:`Tổ trưởng Tổ Sản xuất 2`,toHolderTitle:`Tổ trưởng Tổ Sản xuất`,toManagerName:`Quản đốc Xưởng Sản xuất`,isFromDirector:!1,isToDirector:!1,items:[{name:`Thước cặp điện tử Mitutoyo 200mm`,commissionedDateText:`20/08/2025`,inventoryCode:`CCDC-SX-0148`,specs:`Dải đo: 0-200mm; Độ chia: 0.01mm; Đã hiệu chuẩn đạt chuẩn`,technicalDocs:`Hộp đựng + Giấy hiệu chuẩn`}],signatures:{DELIVERER:{signer_name:`Tổ trưởng Tổ SX 1`,signed_at:`2026-12-12T14:05:00`,signature_base64:fn(`To truong To SX 1`)},DELIVERER_MANAGER:{signer_name:`Quản đốc Xưởng Sản xuất`,signed_at:`2026-12-12T14:15:00`,signature_base64:fn(`Quan doc Xuong SX`,`#1d4ed8`)},RECEIVER:{signer_name:`Tổ trưởng Tổ SX 2`,signed_at:`2026-12-12T14:22:00`,signature_base64:fn(`To truong To SX 2`,`#0f766e`)}}}},handover_director:{label:`BBBG Ban Điều hành giao (Miễn QL đơn vị giao)`,data:{isSamplePreview:!0,sampleSignedAt:`12/12/2026 15:30`,docCode:`BBBG26121207-DH-HC`,handoverDate:`2026-12-12T15:30:00`,locationText:`Tại Công ty`,decisionCode:``,assetScopeTitle:`TÀI SẢN CỐ ĐỊNH`,fromDeptCode:`DH`,fromDeptName:`Ban Điều hành`,toDeptCode:`HC`,toDeptName:`Phòng Hành chính nhân sự`,fromHolderName:`Phó Tổng Giám đốc`,fromHolderTitle:`Phó Tổng Giám đốc`,fromManagerName:``,toHolderName:`Chuyên viên Hành chính nhân sự`,toHolderTitle:`Chuyên viên Hành chính nhân sự`,toManagerName:`Trưởng phòng Hành chính nhân sự`,isFromDirector:!0,isToDirector:!1,items:[{name:`Máy tính xách tay ThinkPad X1 Carbon Gen 11`,commissionedDateText:`02/01/2025`,inventoryCode:`TSCD-DH-0004`,specs:`CPU: Core i7-1365U; RAM: 16GB; SSD: 1TB; Kèm sạc USB-C zin`,technicalDocs:`Túi chống sốc + Bộ sạc`}],signatures:{DELIVERER:{signer_name:`Phó Tổng Giám đốc`,signed_at:`2026-12-12T15:32:00`,signature_base64:fn(`Pho Tong Giam doc`)},RECEIVER_MANAGER:{signer_name:`Trưởng phòng HCNS`,signed_at:`2026-12-12T15:40:00`,signature_base64:fn(`Truong phong HCNS`,`#1d4ed8`)},RECEIVER:{signer_name:`Chuyên viên HCNS`,signed_at:`2026-12-12T15:45:00`,signature_base64:fn(`Chuyen vien HCNS`,`#0f766e`)}}}},transfer_decision:{label:`Quyết định điều động Tài sản cố định`,data:{isSamplePreview:!0,sampleSignedAt:`11/12/2026 16:20`,decisionNumber:`05/2026/QĐ-TGĐ/HEM EMM`,decisionDate:`2026-12-11`,directorSignedAt:`2026-12-11T16:20:00`,directorName:`Tổng Giám đốc`,directorSignatureBase64:fn(`Tong Giam doc`,`#0b3b8c`),assetScopeLabel:`Tài sản cố định`,fromUnitName:`Bộ phận Công nghệ thông tin (IT)`,toUnitName:`Phòng Tài chính kế toán (TC)`,fromRepresentative:`Trưởng Bộ phận Công nghệ thông tin`,toRepresentative:`Trưởng phòng Tài chính kế toán`,proposerLabel:`Bộ phận Quản lý tài sản & Phòng Tài chính kế toán`,refDocCode:`BBBG26121205-IT-TC`,items:[{name:`Máy tính để bàn Dell OptiPlex 7010`,inventoryCode:`TSCD-IT-0012`,commissionedDateText:`15/03/2024`,specs:`CPU: Intel Core i5-13500; RAM: 16GB DDR4; SSD: 512GB NVMe`,equippedFor:`Phòng Tài chính kế toán (Kế toán viên sử dụng)`,attachments:`Phiếu bảo hành + Dây nguồn + Cáp DP`}]}},broken_report:{label:`Biên bản báo hỏng & Kiểm tra kỹ thuật TSCĐ/CCDC`,data:{isSamplePreview:!0,sampleSignedAt:`12/12/2026 10:30`,incidentType:`BROKEN`,repairTrack:`PRODUCTION_QT03`,incidentStage:`INSPECTING`,docCode:`BBBH26121201-CK`,driveFolderCode:`HS_SC-20261212-001`,reportedAt:`2026-12-12T08:15:00`,reporterName:`Tổ trưởng Tổ Cơ khí`,reporterTitle:`Tổ trưởng Tổ Cơ khí (CK)`,usingUnitName:`Xưởng Cơ khí`,locationText:`Xưởng Cơ khí - Nhà máy HEM EMM`,managerName:`Quản đốc Xưởng Cơ khí`,assetManagerName:`Chuyên viên Quản lý Tài sản`,inspectedByName:`Kỹ thuật viên Phòng Kiểm soát chất lượng (QC)`,inspectedAt:`2026-12-12T10:30:00`,inspectionSummary:`Kiểm tra bo nguồn biến tần chính cháy tụ C12, cần thay thế bo nguồn và hiệu chuẩn dòng hàn.`,inspectionConclusion:`REPAIRABLE`,estimatedRepairCost:85e5,hasInsurance:!1,symptomDescription:`Nguồn máy chính không lên điện khi đóng cầu dao, có mùi khét nhẹ tại bo nguồn điều khiển.`,technicalFinding:`Nghi cháy tụ nguồn do biến động điện áp đột ngột sau sự cố lưới điện khu vực.`,responsibilityType:`WEAR_AND_TEAR`,responsibilityNote:`Người vận hành đã tuân thủ quy trình tắt/mở và ngắt aptomat đúng quy định.`,disposition:`RETURN_FOR_MAINTENANCE`,items:[{inventoryCode:`TSCD-CK-0029`,name:`Máy hàn bán tự động Mig Panasonic YD-350KR2`,commissionedDateText:`10/06/2023`,usingUnit:`Xưởng Cơ khí`,specs:`Công suất 350A, nguồn 3 pha 380V; Kèm bộ cấp dây và súng hàn`}]}}},gi=e=>{let t={isSamplePreview:!0,sampleSignedAt:`12/12/2026 09:30`,docDate:`2026-12-12T09:30:00`};switch(e){case`decision`:return{...hi.transfer_decision.data};case`handover`:return{...hi.handover_inter_dept.data};case`broken`:return{...hi.broken_report.data};case`ledger_fixed_asset`:return{...t,fromDate:`2026-01-01`,toDate:`2026-12-12`,departmentLabel:`Toàn Công ty (20 đơn vị)`,usingDepartmentLabel:`Tất cả ĐVSD`,categoryLabel:`Tất cả danh mục`,preparedBy:`Chuyên viên Quản lý Tài sản`,exportedTime:`09:30`,assetManagerNames:`Bộ phận Quản lý tài sản (Phòng Hành chính nhân sự)`,groups:[{key:`sample-tscd-02`,title:`2. Máy móc thiết bị`,rows:[{assetCode:`TSCD-CK-0029`,name:`Máy hàn bán tự động Mig Panasonic YD-350KR2`,unitLabel:`Xưởng Cơ khí`,commissionedDateText:`10/06/2023`,purchaseCost:685e5,statusLabel:`Đang bảo trì`}]},{key:`sample-tscd-04`,title:`4. Thiết bị, dụng cụ quản lý`,rows:[{assetCode:`TSCD-IT-0012`,name:`Máy chủ Dell PowerEdge R750xs`,unitLabel:`Bộ phận Công nghệ thông tin`,commissionedDateText:`15/03/2024`,purchaseCost:145e6,statusLabel:`Đang sử dụng`},{assetCode:`TSCD-IT-0018`,name:`Hệ thống Switch lõi Cisco Catalyst 9300`,unitLabel:`Bộ phận Công nghệ thông tin`,commissionedDateText:`20/07/2025`,purchaseCost:82e6,statusLabel:`Đang sử dụng`}]}],summary:{openingCount:2,openingCost:2135e5,increaseCount:1,increaseCost:82e6,decreaseCount:0,decreaseCost:0,closingCount:3,closingCost:2955e5,totalRows:3,missingBaselineLogCount:0}};case`ledger_tool`:return{...t,fromDate:`2026-01-01`,toDate:`2026-12-12`,departmentLabel:`Toàn Công ty (20 đơn vị)`,usingDepartmentLabel:`Tất cả ĐVSD`,categoryLabel:`Tất cả danh mục`,preparedBy:`Chuyên viên Quản lý Tài sản`,exportedTime:`09:30`,assetManagerNames:`Bộ phận Quản lý tài sản (Phòng Hành chính nhân sự)`,groups:[{key:`sample-ccdc-n1`,title:`Nhóm 1 · Thiết bị văn phòng`,rows:[{code:`CCDC-IT-0092`,name:`Bộ lưu điện APC Smart-UPS 1500VA`,unit:`Bộ`,openingQty:8,increaseQty:2,decreaseQty:0,closingQty:10,notes:`Trang bị khối văn phòng & Phòng Kỹ thuật`}]},{key:`sample-ccdc-n2`,title:`Nhóm 2 · Dụng cụ đo các loại`,rows:[{code:`CCDC-SX-0148`,name:`Thước cặp điện tử Mitutoyo 200mm`,unit:`Chiếc`,openingQty:12,increaseQty:4,decreaseQty:1,closingQty:15,notes:`Cấp phát Xưởng Sản xuất & Xưởng Cơ khí`}]}],rows:[{code:`CCDC-IT-0092`,name:`Bộ lưu điện APC Smart-UPS 1500VA`,unit:`Bộ`,openingQty:8,increaseQty:2,decreaseQty:0,closingQty:10,notes:`Trang bị khối văn phòng & Phòng Kỹ thuật`},{code:`CCDC-SX-0148`,name:`Thước cặp điện tử Mitutoyo 200mm`,unit:`Chiếc`,openingQty:12,increaseQty:4,decreaseQty:1,closingQty:15,notes:`Cấp phát Xưởng Sản xuất & Xưởng Cơ khí`}],totals:{openingQty:20,increaseQty:6,decreaseQty:1,closingQty:25}};case`ledger_individual_by_unit`:return{...t,groupByMode:`UNIT`,fromDate:`2026-01-01`,toDate:`2026-12-12`,departmentLabel:`Toàn Công ty (20 đơn vị)`,usingDepartmentLabel:`Tất cả ĐVSD`,categoryLabel:`Tất cả danh mục`,preparedBy:`Chuyên viên Quản lý Tài sản`,exportedTime:`09:30`,assetManagerNames:`Bộ phận Quản lý tài sản (Phòng Hành chính nhân sự)`,groups:[{key:`FIXED_ASSET`,title:`Tài sản cố định`,alphaLabel:`A`,totalCount:2,subGroups:[{key:`sample-dept-ck`,title:`CK · Xưởng Cơ khí`,romanLabel:`I`,rows:[{assetCode:`TSCD-CK-0029`,name:`Máy hàn bán tự động Mig Panasonic YD-350KR2`,specs:`power: 350A, voltage: 3 pha 380V, wire: 0.8-1.2mm`,assetClass:`FIXED_ASSET`,assetClassLabel:`TSCĐ`,unitLabel:`CK · Xưởng Cơ khí`,locationLabel:`XCK · Khu hàn 01`,holderName:`Nguyễn Văn Hùng`,commissionedDateText:`10/06/2023`,purchaseCost:685e5,statusLabel:`Đang sử dụng`}]},{key:`sample-dept-it`,title:`IT · Bộ phận Công nghệ thông tin`,romanLabel:`II`,rows:[{assetCode:`TSCD-IT-0012`,name:`Máy tính văn phòng Dell OptiPlex`,specs:`cpu: i3-10100, ram: 2x DDR4 16GB, ssd: 250GB`,assetClass:`FIXED_ASSET`,assetClassLabel:`TSCĐ`,unitLabel:`IT · Bộ phận Công nghệ thông tin`,locationLabel:`PMT · Phòng Máy chủ`,holderName:`Trần Minh Tuấn`,commissionedDateText:`15/03/2024`,purchaseCost:145e6,statusLabel:`Đang sử dụng`}]}]},{key:`TOOL`,title:`Công cụ dụng cụ`,alphaLabel:`B`,totalCount:1,subGroups:[{key:`__UNASSIGNED_STOCK__`,title:`Chưa sử dụng / Tại kho`,romanLabel:`I`,isFallback:!0,rows:[{assetCode:`CCDC-CK-0112`,name:`Máy cắt cầm tay Bosch GWS 750`,specs:`power: 750W, disc: 100mm, rpm: 11000`,assetClass:`TOOL`,assetClassLabel:`CCDC`,unitLabel:`Chưa sử dụng / Tại kho`,locationLabel:`KHO-CK · Kho vật tư cơ khí`,holderName:`---`,commissionedDateText:`05/04/2025`,purchaseCost:23e5,statusLabel:`Chưa sử dụng / Trong kho`}]}]}],summary:{openingCount:2,openingCost:2135e5,increaseCount:1,increaseCost:23e5,decreaseCount:0,decreaseCost:0,closingCount:3,closingCost:2158e5,fixedCount:2,toolCount:1,totalRows:3,missingBaselineLogCount:0}};case`ledger_individual_by_location`:return{...t,groupByMode:`LOCATION`,fromDate:`2026-01-01`,toDate:`2026-12-12`,departmentLabel:`Toàn Công ty (20 đơn vị)`,usingDepartmentLabel:`Tất cả ĐVSD`,categoryLabel:`Tất cả danh mục`,preparedBy:`Chuyên viên Quản lý Tài sản`,exportedTime:`09:30`,assetManagerNames:`Bộ phận Quản lý tài sản (Phòng Hành chính nhân sự)`,groups:[{key:`sample-tscd-02`,title:`Máy móc thiết bị`,alphaLabel:`A`,totalCount:2,subGroups:[{key:`sample-loc-kho-ck`,title:`KHO-CK · Kho vật tư cơ khí`,romanLabel:`I`,rows:[{assetCode:`CCDC-CK-0112`,name:`Máy cắt cầm tay Bosch GWS 750`,specs:`power: 750W, disc: 100mm, rpm: 11000`,assetClass:`TOOL`,assetClassLabel:`CCDC`,unitLabel:`Chưa sử dụng / Tại kho`,locationLabel:`KHO-CK · Kho vật tư cơ khí`,commissionedDateText:`05/04/2025`,purchaseCost:23e5,statusLabel:`Chưa sử dụng / Trong kho`}]},{key:`sample-loc-xck`,title:`XCK · Khu hàn 01`,romanLabel:`II`,rows:[{assetCode:`TSCD-CK-0029`,name:`Máy hàn bán tự động Mig Panasonic YD-350KR2`,specs:`power: 350A, voltage: 3 pha 380V, wire: 0.8-1.2mm`,assetClass:`FIXED_ASSET`,assetClassLabel:`TSCĐ`,unitLabel:`CK · Xưởng Cơ khí`,locationLabel:`XCK · Khu hàn 01`,commissionedDateText:`10/06/2023`,purchaseCost:685e5,statusLabel:`Đang sử dụng`}]}]},{key:`sample-tscd-04`,title:`Thiết bị văn phòng`,alphaLabel:`B`,totalCount:1,subGroups:[{key:`sample-loc-pmt`,title:`PMT · Phòng Máy chủ`,romanLabel:`I`,rows:[{assetCode:`TSCD-IT-0012`,name:`Máy tính văn phòng Dell OptiPlex`,specs:`cpu: i3-10100, ram: 2x DDR4 16GB, ssd: 250GB`,assetClass:`FIXED_ASSET`,assetClassLabel:`TSCĐ`,unitLabel:`IT · Bộ phận Công nghệ thông tin`,locationLabel:`PMT · Phòng Máy chủ`,commissionedDateText:`15/03/2024`,purchaseCost:145e6,statusLabel:`Đang sử dụng`}]}]}],summary:{openingCount:2,openingCost:2135e5,increaseCount:1,increaseCost:23e5,decreaseCount:0,decreaseCost:0,closingCount:3,closingCost:2158e5,fixedCount:2,toolCount:1,totalRows:3,missingBaselineLogCount:0}};case`asset_card`:return{...t,assetCode:`TSCD-IT-0012`,serialNumber:`DL-R750XS-882910`,name:`Máy chủ Dell PowerEdge R750xs`,categoryName:`Thiết bị Công nghệ thông tin`,unitName:`IT · Bộ phận Công nghệ thông tin`,locationName:`Phòng Máy chủ (PMT)`,holderName:`Trưởng Bộ phận Công nghệ thông tin`,purchasedDateText:`10/03/2024`,commissionedDateText:`15/03/2024`,purchaseCost:145e6,specs:`CPU: 2x Intel Xeon Silver 4314; RAM: 128GB ECC; SSD: 4x 1.92TB NVMe RAID-10`,usagePurpose:`Vận hành hệ thống quản trị nội bộ và lưu trữ dữ liệu HEM EMM`,status:`IN_USE`,assetManagerName:`Chuyên viên Quản lý Tài sản`,chiefAccountantName:`Kế toán viên Tài chính kế toán`,histories:[{dateText:`15/03/2024`,action:`Cấp phát / Đưa vào sử dụng`,fromTo:`Kho Công ty → Bộ phận Công nghệ thông tin`,statusChange:`IN_STOCK → IN_USE`,notes:`Nghiệm thu hoàn chỉnh đưa vào vận hành chính thức`}],tickets:[{code:`SC-2026-004`,dateText:`18/09/2026`,summary:`Bảo dưỡng định kỳ vệ sinh bụi và cập nhật firmware iDRAC`,cost:12e5,status:`COMPLETED`}]};case`allocation_request`:return{...t,docCode:`DXCP-20261213-01`,proposingUnit:`SX · Xưởng Sản xuất`,proposerName:`Kỹ sư Điều độ Sản xuất`,proposerTitle:`Kỹ sư Điều độ Xưởng Sản xuất`,unitManagerName:`Quản đốc Xưởng Sản xuất`,managingUnit:`KT · Phòng Kỹ thuật`,managingManagerName:`Trưởng phòng Kỹ thuật`,groupLabel:`Máy móc thiết bị, Phương tiện VT & Dụng cụ đo (Phòng Kỹ thuật quản lý)`,reason:`Bổ sung dụng cụ đo kiểm phục vụ kiểm tra kích thước rotor động cơ điện dây chuyền lắp ráp 02.`,allocationDecision:`PARTIAL_ALLOCATE_AND_BUY`,items:[{name:`Thước cặp điện tử Mitutoyo 200mm`,specs:`Dải đo 0-200mm, độ chia 0.01mm, chuẩn IP67 chống bụi/nước`,unit:`Chiếc`,quantity:3,notes:`Cần dùng ngay cho tổ gia công cơ khí`},{name:`Đồng hồ so chân gập kiểm tra độ đảo`,specs:`Dải đo 0-0.8mm, độ chia 0.01mm, kèm đế từ`,unit:`Bộ`,quantity:2,notes:`Đo kiểm trục sau tiện tinh`}]};case`purchase_request`:return{...t,docCode:`ĐNMS-20261212-01`,proposingUnit:`IT · Bộ phận Công nghệ thông tin`,proposerName:`Chuyên viên Công nghệ thông tin`,unitManagerName:`Trưởng Bộ phận Công nghệ thông tin`,assetManagerName:`Trưởng phòng Tài chính kế toán`,directorName:`Tổng Giám đốc`,reason:`Nâng cấp hạ tầng máy trạm phục vụ thiết kế bản vẽ kỹ thuật tại Phòng Kỹ thuật và Bộ phận CNTT.`,items:[{name:`Máy trạm đồ họa Dell Precision 3680 Tower`,specs:`Core i7-14700, RAM 32GB, SSD 1TB NVMe, Card RTX A2000 12GB`,unit:`Bộ`,quantity:2,estimatedCost:92e6}]};case`advance_payment_request`:return{...t,docCode:`ĐNTU-20261212-01`,paymentMethod:`BANK_TRANSFER`,debitAccount:`141`,creditAccount:`1121`,requesterName:`Chuyên viên Mua hàng`,deptName:`Phòng Mua hàng`,deptCode:`MH`,deptManagerName:`Trưởng phòng Mua hàng`,chiefAccountantName:`Trưởng phòng Tài chính kế toán`,directorName:`Tổng Giám đốc`,advancePurpose:`Tạm ứng đặt cọc mua sắm máy trạm đồ họa phục vụ Phòng Kỹ thuật (theo ĐNMS-20261212-01)`,advanceAmount:46e6,repaymentDueDate:`Trong vòng 07 ngày làm việc sau khi nghiệm thu và bàn giao hóa đơn GTGT`,attachedDocsText:`Phiếu đề xuất mua sắm đã duyệt, Báo giá Nhà cung cấp`,items:[{description:`Tạm ứng 50% giá trị đơn hàng 02 Máy trạm Dell Precision 3680`,amount:46e6,note:`Chuyển khoản NCC theo báo giá`}]};case`payment_request`:return{...t,docCode:`ĐNTT-20261212-01`,paymentMethod:`BANK_TRANSFER`,budgetMode:`IN_BUDGET`,debitAccount:`211 / 331`,creditAccount:`1121`,requesterName:`Chuyên viên Mua hàng`,deptName:`Phòng Mua hàng`,deptCode:`MH`,payeeName:`Công ty TNHH Giải pháp Công nghệ Minh Quang`,bankAccount:`19036888999012`,bankName:`Ngân hàng Techcombank - CN Hà Nội`,advancedAmount:46e6,refundAmount:0,attachedDocsText:`Đề xuất mua sắm, Hợp đồng, Biên bản nghiệm thu ĐVSD, Hóa đơn GTGT số 0004512`,paymentDueDate:`18/12/2026`,projectName:`Kế hoạch nâng cấp thiết bị năm 2026`,directorName:`Tổng Giám đốc`,chiefAccountantName:`Trưởng phòng Tài chính kế toán`,deptManagerName:`Trưởng phòng Mua hàng`,items:[{invoiceNo:`0004512`,description:`Thanh toán mua 02 Bộ Máy trạm Dell Precision 3680 Tower (đã gồm VAT 10%)`,amount:92e6,note:`Đã tạm ứng 46.000.000đ`}]};case`acceptance_commissioning`:return{...t,handoverDate:`2026-12-12T10:00:00`,docCode:`MS-20261212-01`,locationText:`Phòng Kỹ thuật (KT) - Công ty CP Chế tạo Điện cơ HEM`,supplierName:`Đại diện Nhà cung cấp thiết bị`,fromManagerName:`Trưởng Bộ phận Công nghệ thông tin`,toDeptName:`Phòng Kỹ thuật`,toHolderName:`Trưởng phòng Kỹ thuật`,items:[{inventoryCode:`TSCD-KT-0041`,name:`Máy trạm đồ họa Dell Precision 3680 Tower`,commissionedDateText:`12/12/2026`,specs:`Kiểm tra cấu hình chuẩn, chạy thử phần mềm CAD/SolidWorks ổn định, đầy đủ tem bảo hành 36 tháng`}]};case`warehouse_receipt`:return{...t,handoverDate:`2026-12-12T09:15:00`,docCode:`PNK-20261212-01`,supplierName:`Nhà cung cấp thiết bị đo lường Mitutoyo VN`,fromHolderName:`Đại diện Giao hàng Nhà cung cấp`,toDeptName:`Kho Phòng Hành chính nhân sự (HC)`,toHolderName:`Thủ kho Công ty`,creatorName:`Chuyên viên Quản lý Tài sản`,chiefAccountantName:`Kế toán viên Tài chính kế toán`,notes:`Nhập kho CCDC đo lường bổ sung cho Xưởng Sản xuất và Phòng Kiểm soát chất lượng`,items:[{inventoryCode:`CCDC-QC-0210`,name:`Thước cặp điện tử Mitutoyo 200mm`,unit:`Chiếc`,quantity:4,unitCost:42e5},{inventoryCode:`CCDC-QC-0211`,name:`Panme đo ngoài cơ khí 0-25mm`,unit:`Chiếc`,quantity:2,unitCost:31e5}]};case`warehouse_issue`:return{...t,handoverDate:`2026-12-12T13:45:00`,docCode:`PXK-20261212-01`,fromDeptName:`Kho Phòng Hành chính nhân sự (HC)`,fromHolderName:`Thủ kho Công ty`,toDeptName:`Xưởng Cơ khí (CK)`,toHolderName:`Quản đốc Xưởng Cơ khí`,creatorName:`Chuyên viên Quản lý Tài sản`,chiefAccountantName:`Kế toán viên Tài chính kế toán`,notes:`Xuất kho cấp phát dụng cụ đo lường phục vụ sản xuất tháng 12/2026`,items:[{inventoryCode:`CCDC-QC-0210`,name:`Thước cặp điện tử Mitutoyo 200mm`,unit:`Chiếc`,quantity:2,unitCost:42e5}]};case`transfer_request`:return{...t,handoverDate:`2026-12-12T09:00:00`,docCode:`261212-IT-TC`,fromDeptName:`Bộ phận Công nghệ thông tin (IT)`,toDeptName:`Phòng Tài chính kế toán (TC)`,fromManagerName:`Trưởng Bộ phận Công nghệ thông tin`,toManagerName:`Trưởng phòng Tài chính kế toán`,directorName:`Tổng Giám đốc`,notes:`Điều chuyển máy trạm cấu hình cao phục vụ chạy báo cáo tài chính cuối năm`,items:[{inventoryCode:`TSCD-IT-0012`,name:`Máy tính để bàn Dell OptiPlex 7010`,commissionedDateText:`15/03/2024`,specs:`Intel Core i5-13500; RAM 16GB; SSD 512GB NVMe; Màn hình 24 inch`,equippedFor:`Phòng Tài chính kế toán (TC)`}]};case`service_request_bqt06`:return{...t,docCode:`YCDV-20261212-01`,usingUnitName:`Xưởng Dịch vụ (DV)`,requesterName:`Kỹ thuật viên Xưởng Dịch vụ`,managerName:`Quản đốc Xưởng Dịch vụ`,purchasingName:`Trưởng phòng Mua hàng`,directorName:`Tổng Giám đốc`,vendorName:`Công ty CP Kỹ thuật Cơ điện Toàn Cầu`,purpose:`Thuê dịch vụ quấn lại dây đồng và cân bằng động rotor động cơ thử tải`,totalAmount:245e5,items:[{inventoryCode:`TSCD-DV-0014`,name:`Động cơ thử tải công suất 45kW`,workDescription:`Thay bộ bi SKF, quấn lại cuộn stator cấp F và cân bằng động`,amount:245e5}]};case`input_service_check_bm04`:return{...t,docCode:`KTDV-20261212-01`,usingUnitName:`Xưởng Dịch vụ (DV)`,vendorName:`Công ty CP Kỹ thuật Cơ điện Toàn Cầu`,quoteRef:`BG-TC-2026-118`,invoiceNumber:`0001895`,inspectorName:`Trưởng phòng Kiểm soát chất lượng`,purchasingName:`Chuyên viên Mua hàng`,inspectionSummary:`Đo cách điện > 500MΩ, dòng không tải cân bằng 3 pha, độ rung đạt chuẩn ISO 10816`,items:[{name:`Dịch vụ sửa chữa & cân bằng động động cơ thử tải 45kW`,quantity:1,unit:`Gói`,specs:`Đạt các thông số điện áp, dòng điện, nhiệt độ ổ bi sau 2 giờ chạy rà không tải`}]};case`vehicle_repair_acceptance_bm07`:return{...t,docCode:`NTXE-20261212-01`,vehicleName:`Xe ô tô bán tải Ford Ranger 29C-885.42`,assetCode:`TSCD-HC-0009`,usingUnitName:`Phòng Hành chính nhân sự (HC)`,driverName:`Nhân viên Lái xe (Phòng HCNS)`,managerName:`Trưởng phòng Hành chính nhân sự`,vendorName:`Đại lý Gara Ford Hà Nội`,assetManagerName:`Chuyên viên Quản lý Tài sản`,totalAmount:965e4,items:[{workDescription:`Bảo dưỡng cấp 60.000 km: Thay dầu máy, lọc dầu, má phanh trước & căn chỉnh độ chụm`,quantity:1,unit:`Lần`,amount:965e4,resultNote:`Phanh an toàn, động cơ êm, đạt chuẩn đăng kiểm`}],reclaimedParts:[{name:`Bộ má phanh trước cũ`,qty:1,unit:`Bộ`,note:`Đã bàn giao lại Tổ xe / Thủ kho HCNS`}]};case`equipment_commissioning_bm08`:return{...t,docCode:`NTMM-20261212-01`,usingUnitName:`Xưởng Cơ khí (CK)`,vendorName:`Trưởng Bộ phận Thiết bị sản xuất`,inspectorName:`Trưởng phòng Kiểm soát chất lượng`,requesterName:`Quản đốc Xưởng Cơ khí`,recalibrationConfirmed:!0,recalibrationDocNo:`HC-2026-0891`,items:[{inventoryCode:`TSCD-CK-0029`,name:`Máy hàn bán tự động Mig Panasonic YD-350KR2`,specs:`Đã thay bo nguồn biến tần mới, hiệu chuẩn dòng hàn ổn định 50A–350A`}]};case`qt_tl_proposal_bm01`:case`disposal_council_decision`:case`qt_tl_council_minutes_bm02`:case`qt_tl_fixed_inventory_bm03a`:case`qt_tl_tool_inventory_bm03b`:case`qt_tl_revaluation_bm04`:case`disposal_minutes`:case`disposal_decision`:case`tool_disposal_request`:case`qt_tl_handover_bm06`:case`qt_tl_destruction_bm07`:return{...t,docCode:`TL-20261212-01`,councilDecisionNumber:`12/2026/QĐ-HĐTL/HEM EMM`,disposalMinutesCode:`BBTL-20261212-01`,disposalDecisionNumber:`15/2026/QĐ-TL/HEM EMM`,toolRequestCode:`ĐNTL-20261212-01`,driveFolderCode:`HS_TL-20261212-01`,proposingUnit:`Phòng Hành chính nhân sự & Xưởng Sản xuất`,proposerName:`Quản đốc Xưởng Sản xuất`,directorName:`Tổng Giám đốc`,assetManagerName:`Chuyên viên Quản lý Tài sản`,chiefAccountantName:`Trưởng phòng Tài chính kế toán`,liquidationMethod:`SELL`,salvageValue:185e5,disposalReason:`Thiết bị sản xuất cũ trên 12 năm, hư hỏng nặng không thể sửa chữa hoặc chi phí khắc phục vượt quá 70% giá trị mua mới`,locationText:`Xưởng Sản xuất - Công ty CP Chế tạo Điện cơ HEM`,councilMembers:[{name:`Phó Tổng Giám đốc`,dept:`DH · Ban Điều hành`,role:`Chủ tịch Hội đồng thanh lý`},{name:`Trưởng phòng Tài chính kế toán`,dept:`TC · Phòng Tài chính kế toán`,role:`Ủy viên thường trực`},{name:`Trưởng Bộ phận Kiểm soát nội bộ`,dept:`KS · Bộ phận Kiểm soát nội bộ`,role:`Ủy viên kiểm soát`},{name:`Chuyên viên Quản lý Tài sản`,dept:`HC · Phòng Hành chính nhân sự`,role:`Ủy viên / Thư ký`},{name:`Trưởng phòng Kỹ thuật`,dept:`KT · Phòng Kỹ thuật`,role:`Ủy viên kỹ thuật`}],items:[{assetCode:`TSCD-SX-0008`,name:`Máy quấn dây stator bán tự động đời 2013`,unit:`Máy`,quantity:1,commissionedDateText:`12/05/2013`,purchaseCost:125e6,specs:`Công suất 3kW, gãy trục chính & hỏng bộ điều khiển PLC cũ ngừng sản xuất linh kiện`,disposalReason:`Hết niên hạn sử dụng, không còn phụ tùng thay thế`,unitName:`Xưởng Sản xuất`,salvageValue:185e5}]};case`stocktake_decision`:case`stocktake_minutes`:case`stocktake_variance`:return{...t,code:`KK-2026-Q4`,decisionNumber:`22/2026/QĐ-BKK/HEM EMM`,title:`Kiểm kê định kỳ cuối năm 2026`,snapshotAt:`2026-12-12T08:00:00`,approvedAt:`2026-12-12T17:00:00`,scopeLabel:`Toàn Công ty (20 đơn vị)`,creatorName:`Trưởng Bộ phận Kiểm soát nội bộ`,auditedUnitRep:`Quản đốc Xưởng Sản xuất`,chiefAccountantName:`Trưởng phòng Tài chính kế toán`,approverName:`Tổng Giám đốc`,directorName:`Tổng Giám đốc`,committeeMembers:[{role:`Trưởng ban kiểm kê`,name:`Phó Tổng Giám đốc`,dept:`DH · Ban Điều hành`},{role:`Phó ban thường trực`,name:`Trưởng phòng Tài chính kế toán`,dept:`TC · Phòng Tài chính kế toán`},{role:`Ủy viên kiểm soát`,name:`Trưởng Bộ phận Kiểm soát nội bộ`,dept:`KS · Bộ phận Kiểm soát nội bộ`},{role:`Ủy viên / Thư ký`,name:`Trưởng phòng Hành chính nhân sự`,dept:`HC · Phòng Hành chính nhân sự`},{role:`Ủy viên chuyên môn`,name:`Trưởng Bộ phận Công nghệ thông tin`,dept:`IT · Bộ phận Công nghệ thông tin`},{role:`Ủy viên kỹ thuật`,name:`Trưởng phòng Kỹ thuật`,dept:`KT · Phòng Kỹ thuật`},{role:`Ủy viên sản xuất`,name:`Quản đốc Xưởng Sản xuất`,dept:`SX · Xưởng Sản xuất`}],rows:[{code:`TSCD-IT-0012`,name:`Máy chủ Dell PowerEdge R750xs`,unit:`Bộ`,holderOrLoc:`Bộ phận Công nghệ thông tin (PMT)`,systemQty:1,countedQty:1,variance:0,reason:`Đủ, hoạt động bình thường`,adjustments:[]},{code:`CCDC-SX-0148`,name:`Thước cặp điện tử Mitutoyo 200mm`,unit:`Chiếc`,holderOrLoc:`Xưởng Sản xuất (VSX)`,systemQty:5,countedQty:4,variance:-1,reason:`Thất lạc 01 chiếc trong ca sản xuất`,adjustments:[{type:`MARK_LOST`,delta:-1,notes:`Lập hồ sơ xác minh trách nhiệm & Quyết định xử lý mất tài sản`,isApplied:!1}]}]};case`stocktake_fixed_asset_bm08`:case`stocktake_fixed_asset_bm08_2`:return{...t,code:e===`stocktake_fixed_asset_bm08_2`?`BM-MS08.2`:`BM-MS08`,title:`Biên bản kiểm kê tài sản cố định`,categoryLabel:`Tài sản cố định`,managingDeptLabel:`Toàn Công ty`,snapshotAt:``,scopeLabel:``,rows:[{assetCodeCol:``,name:`Máy chủ Dell PowerEdge R750xs`,originCountry:``,manufactureYear:`2024`,commissionedYear:`2024`,unitName:`Bộ phận Công nghệ thông tin`,inventoryCode:`TSCD-IT-0012`,conditionNote:`Đang sử dụng`,usageCondition:b(`NORMAL`)},{assetCodeCol:``,name:`Máy tiện CNC Mazak QT-250`,originCountry:``,manufactureYear:`2022`,commissionedYear:`2022`,unitName:`Xưởng Sản xuất`,inventoryCode:`TSCD-SX-0005`,conditionNote:`Đang sử dụng`,usageCondition:b(`UNSTABLE`)}]};case`stocktake_tool_bm09`:case`stocktake_tool_bm09_2`:return{...t,code:e===`stocktake_tool_bm09_2`?`BM-MS09.2`:`BM-MS09`,title:`Biểu kiểm kê công cụ dụng cụ`,categoryLabel:`Công cụ dụng cụ`,managingDeptLabel:`Toàn Công ty`,snapshotAt:``,scopeLabel:``,rows:[{toolCodeCol:``,name:`Thước cặp điện tử Mitutoyo`,unit:`Chiếc`,quantity:2,commissionedYear:`2024`,unitName:`Xưởng Sản xuất`,inventoryCode:`CCDC-SX-0148, CCDC-SX-0149`,conditionNote:`Đang sử dụng`,usageCondition:b(`NORMAL`)},{toolCodeCol:``,name:`Ghế xoay văn phòng lưới đen`,unit:`Chiếc`,quantity:6,commissionedYear:``,unitName:`Phòng Hành chính nhân sự`,inventoryCode:``,conditionNote:`Tại kho / Chưa sử dụng`,usageCondition:b(`UNUSED`)}]};case`stocktake_tool_personal_bm09cn`:return{...t,code:`BM-MS09-CN`,title:`Biểu kiểm kê công cụ dụng cụ cá nhân`,employeeId:`sample-emp`,employeeLabel:`Phó Tổng Giám đốc: Nguyễn Văn An (NV-001)`,employeeDeptLabel:`Ban Điều hành`,categoryLabel:`Công cụ dụng cụ`,managingDeptLabel:`Toàn Công ty`,snapshotAt:``,scopeLabel:`Công ty`,rows:[{toolCodeCol:``,name:`Laptop Dell Latitude 5440`,unit:`Chiếc`,quantity:1,commissionedYear:`2025`,unitName:`Ban Điều hành`,inventoryCode:`CCDC-DH-0008`,conditionNote:`Đang sử dụng`},{toolCodeCol:``,name:`Bộ sạc dự phòng & túi chống sốc`,unit:`Bộ`,quantity:2,commissionedYear:`2024, 2025`,unitName:`Ban Điều hành`,inventoryCode:``,conditionNote:`Đang sử dụng`}]};case`loss_resolution_decision`:return{...t,decisionNumber:`28/2026/QĐ-XLMT/HEM EMM`,docCode:`XLMT-20261212-01`,refReportCode:`BBM-20261212-01`,usingUnitName:`Xưởng Sản xuất (SX)`,responsibilityConclusion:`Xác định trách nhiệm quản lý trực tiếp của Tổ Sản xuất và khấu trừ bồi thường theo giá trị còn lại trên sổ sách kế toán`,compensationAmount:28e5,directorName:`Tổng Giám đốc`,items:[{assetCode:`CCDC-SX-0148`,name:`Thước cặp điện tử Mitutoyo 200mm`,commissionedDateText:`20/08/2025`,purchaseCost:42e5,unitName:`Xưởng Sản xuất`,holderTitle:`Tổ trưởng Tổ Sản xuất`,lossCause:`Thất lạc khi thi công ngoài hiện trường, không thu hồi được sau kiểm kê`}]};default:return{...hi.handover_inter_dept.data}}},_i=(e,t={},n=null)=>{switch(e){case`decision`:return Cn(t,n);case`broken`:return Dn(t,n);case`loss_resolution_decision`:return mi(t);case`ledger_fixed_asset`:return Zn(t);case`ledger_tool`:return $n(t);case`ledger_individual_by_unit`:return rr(t,`UNIT`);case`ledger_individual_by_location`:return rr(t,`LOCATION`);case`asset_card`:return ar(t);case`disposal_council_decision`:return sr(t);case`disposal_minutes`:return cr(t);case`disposal_decision`:return lr(t);case`tool_disposal_request`:return ur(t);case`allocation_request`:return fr(t);case`purchase_request`:return mr(t);case`advance_payment_request`:return xr(t);case`payment_request`:return Cr(t);case`acceptance_commissioning`:return wr(t);case`warehouse_receipt`:return Tr(t,`receipt`);case`warehouse_issue`:return Tr(t,`issue`);case`transfer_request`:return Er(t);case`stocktake_decision`:return Wr(t);case`stocktake_minutes`:return Gr(t);case`stocktake_fixed_asset_bm08`:return Yr(t);case`stocktake_fixed_asset_bm08_2`:return Xr(t);case`stocktake_tool_bm09`:return Qr(t);case`stocktake_tool_bm09_2`:return $r(t);case`stocktake_tool_personal_bm09cn`:return ei(t);case`stocktake_variance`:return ti(t);case`service_request_bqt06`:return ni(t);case`input_service_check_bm04`:return ri(t);case`vehicle_repair_acceptance_bm07`:return ii(t);case`equipment_commissioning_bm08`:return ai(t);case`qt_tl_proposal_bm01`:return oi(t);case`qt_tl_council_minutes_bm02`:return si(t);case`qt_tl_fixed_inventory_bm03a`:return ci(t);case`qt_tl_tool_inventory_bm03b`:return li(t);case`qt_tl_revaluation_bm04`:return ui(t);case`qt_tl_handover_bm06`:return di(t);case`qt_tl_destruction_bm07`:return fi(t);default:return Tn(t,n)}},vi=(e,t={})=>{if(!e)return null;let n=t.profiles||[],r=t.departments||[],i=t.locations||[],a=t.assets||[],o=t.itemDefinitions||[],s=t.organizations||[],c=new Map(n.map(e=>[e.id,e])),l=new Map(r.map(e=>[e.id,e])),u=new Map(i.map(e=>[e.id,e])),d=new Map(a.map(e=>[e.id,e])),f=new Map(o.map(e=>[e.id,e])),p=new Map(s.map(e=>[e.id,e])),{txType:m,fromHolder:h,toHolder:g,fromLoc:_,toLoc:v,categoryManagingDept:y,categoryManagingDeptMgr:b,categoryAssetManager:x,deliverer:S,fromDept:C,fromManager:w,receiver:T,toDept:E,toManager:D}=ne(e,t),O=String(m||e.type||e.transaction_type||``).toUpperCase(),k=e.organization_id?p.get(e.organization_id):null,A=nn(C),j=nn(E),M=C?.name||O===`IMPORT`&&k?.company_name||_?.name||`Kho / Bộ phận Công ty (EMM)`,N=E?.name||v?.name||`Kho / Bộ phận tiếp nhận (EMM)`,P=w?.full_name||``,F=D?.full_name||``,I=!!(h&&tn(h,C)),L=!!(g&&tn(g,E)),R=(e.transaction_details||[]).map(t=>{let n=t.asset_id?d.get(t.asset_id):null,r=t.item_definition_id?f.get(t.item_definition_id):n?.item_definition_id?f.get(n.item_definition_id):null,i=$t(n,r),a=X(n?.commissioned_date),o=en(r,n,t),s=t.target_holder_id?c.get(t.target_holder_id):null,l=t.target_location_id?u.get(t.target_location_id):null,p=s?.full_name||l?.name||``;return{name:n?.name||r?.name||`Tài sản / Vật tư`,inventoryCode:i,unit:r?.unit||`Cái`,quantity:Number(t.quantity||1),unitCost:Number(t.unit_price||n?.original_cost||0),vatAmount:Number(t.vat_amount||0),commissionedDateText:a,targetDisposition:t.target_disposition||null,targetRecipientText:p,equippedFor:s?`${N} (${s.full_name})`:g?`${N} (${g.full_name})`:N,specs:o,technicalDocs:t.technical_docs||e.technical_docs||`Không có`,attachments:t.technical_docs||e.technical_docs||``}}),z=e.signatures&&typeof e.signatures==`object`?{...e.signatures}:{},ee=!!e.unilateral_recall,B=bt(z,{DELIVERER:S,DELIVERER_MANAGER:w,RECEIVER_MANAGER:D,RECEIVER:T},{skipRoles:ee?[`DELIVERER`]:[]}),te=Array.isArray(e.scanned_docs)?e.scanned_docs:[],re=sn(n),V=e.workflow_case_id&&(t.workflowCases||[]).find(t=>t.id===e.workflow_case_id)||null,ie=Array.isArray(V?.asset_workflow_steps)?V.asset_workflow_steps:[],H=``,ae=``;if(V){let e=V.requesting_department_id?l.get(V.requesting_department_id):null,t=Kt(V.official_doc_number,V.case_code,V.created_at);t&&(H=e?.name?`${t} của ${e.name}`:t);let n=ie.find(e=>e.step_code===`MANAGING_DEPT_REVIEW`&&[`APPROVED`,`COMPLETED`].includes(e.status));if(n){let e=V.managing_department_id?l.get(V.managing_department_id):y,t=Gt(n.acted_at);ae=`ý kiến xác nhận của ĐVQL danh mục${e?.name?` ${e.name}`:``}${t?` ngày ${t}`:``}`}}let oe=_?.manager_id?c.get(_.manager_id):null,se=v?.manager_id?c.get(v.manager_id):null,ce=x||b||null,le=!!(O===`INTERNAL_TRANSFER`&&(e.is_fast_track||V?.is_fast_track)),ue=ie.some(e=>e.step_code===`TRANSFER_DECISION`&&e.status!==`SKIPPED`),de=!!(e.requires_director_approval||z.DIRECTOR||ue),fe={docCode:e.official_doc_number||e.code||`BBBG-PREVIEW`,officialDocNumber:e.official_doc_number||null,rawCode:e.code||null,txType:O,hasFromHolder:!!e.from_holder_id,hasToHolder:!!e.to_holder_id,isFastTrack:le,requiresDirectorApproval:de,skipFromManager:!w&&!z.DELIVERER_MANAGER&&!z.FROM_MANAGER,skipToManager:!D&&!z.RECEIVER_MANAGER&&!z.TO_MANAGER,handoverDate:e.completed_at||e.created_at,createdAt:e.created_at,locationText:e.handover_location||e.location_text||`Tại Công ty`,decisionCode:e.decision_number||``,decisionDate:e.decision_date||``,sourceBasisLines:qt(e,t),assetScopeTitle:`TÀI SẢN CỐ ĐỊNH / CÔNG CỤ DỤNG CỤ`,fromDeptCode:A,fromDeptName:M,toDeptCode:j,toDeptName:N,fromHolderId:S?.id||null,toHolderId:T?.id||null,fromManagerId:w?.id||null,toManagerId:D?.id||null,directorId:re?.id||null,unilateralRecall:ee,unilateralRecallReason:e.unilateral_recall_reason||``,fromHolderName:ee&&!B.DELIVERER?``:S?.full_name||(O===`IMPORT`&&k?.company_name?k.company_name:`---`),fromHolderTitle:rn(S,!e.from_holder_id&&y?`Quản lý danh mục TS (${y.name})`:`Bên giao`),fromManagerName:P,toHolderName:T?.full_name||`---`,toHolderTitle:rn(T,!e.to_holder_id&&y?`Quản lý danh mục TS (${y.name})`:`Bên nhận`),toManagerName:F,storekeeperName:(O===`IMPORT`?se?.full_name:oe?.full_name)||``,categoryManagerName:ce?.full_name||``,categoryManagingDeptName:y?.name||``,supplierName:k?.company_name||``,isFromDirector:I,isToDirector:L,notes:e.notes||``,generalNote:e.general_note||e.notes||``,delivererNote:e.deliverer_note||``,receiverNote:e.receiver_note||``,items:R,signatures:B,scannedDocs:te,directorName:re?.full_name||``},pe=B.DIRECTOR||e.decision_signature||null;return{handoverData:fe,decisionData:{decisionNumber:e.decision_number||e.official_doc_number||`..../${new Date(e.created_at||Date.now()).getFullYear()}/QĐ-TGĐ/HEM EMM`,decisionDate:e.decision_date||e.created_at,directorSignedAt:pe?.signed_at||pe?.confirmed_at||e.decision_signed_at||null,directorSig:pe,directorSignatureBase64:pe?.signature_base64||``,directorName:pn(pe,re?.full_name||``),assetScopeLabel:`Tài sản cố định / Công cụ dụng cụ`,fromUnitName:M,toUnitName:N,fromRepresentative:P?`Ông/Bà ${P} (${M})`:fe.fromHolderName,toRepresentative:F?`Ông/Bà ${F} (${N})`:fe.toHolderName,proposerLabel:`Bộ phận Quản lý tài sản & Đơn vị đề xuất`,refDocCode:e.official_doc_number||e.code||``,transferRequestRef:H,managingDeptReviewNote:ae,items:R},transferRequestData:fe,warehouseReceiptData:fe,warehouseIssueData:fe,acceptanceData:fe}},yi=(e,t={})=>{if(!e)return null;let n=t.profiles||[],r=t.departments||[],i=t.locations||[],a=t.assets||[],o=t.itemDefinitions||[],s=t.categories||[],c=new Map(n.map(e=>[e.id,e])),l=new Map(r.map(e=>[e.id,e])),u=new Map(i.map(e=>[e.id,e])),d=new Map(a.map(e=>[e.id,e])),f=new Map(o.map(e=>[e.id,e])),p=new Map(s.map(e=>[e.id,e])),m=e.asset_id?d.get(e.asset_id):null,h=e.replacement_asset_id?d.get(e.replacement_asset_id):null,g=m?.item_definition_id?f.get(m.item_definition_id):null,_=m?.category_id||g?.default_category_id||null,v=e.reported_by?c.get(e.reported_by):null,y=m?.current_holder_id?c.get(m.current_holder_id):null,b=m?.location_id?u.get(m.location_id):null,x=e.inspected_by?c.get(e.inspected_by):null,S=F(_,p,r,m,c),C=S&&l.get(S)||null,w=T(S,n,l,c,b?.manager_id||null),E=V(m,c,l)||I(v?.id,c,l)||C?.id||null,D=E&&l.get(E)||null,O=on(D,n,c),k=w||cn(n),A=v||y||w,j=!!(A&&tn(A,D)),M=e.signatures&&typeof e.signatures==`object`?e.signatures:{},N=!!((!O||j)&&!M.UNIT_MANAGER);return{incidentType:e.incident_type||`BROKEN`,repairTrack:e.repair_track||`GENERAL_OUTSOURCE`,incidentStage:e.incident_stage||`REPORTED`,hasInsurance:!!e.has_insurance,insuranceClaimNote:e.insurance_claim_note||``,driveFolderCode:e.drive_folder_code||`HS_${e.code||`SC`}`,replacementAssetCode:h?.asset_code||``,inspectionSummary:e.inspection_summary||``,inspectionConclusion:e.inspection_conclusion||``,inspectedByName:x?.full_name||``,inspectedAt:e.inspected_at||null,estimatedRepairCost:Number(e.estimated_repair_cost||0)||Number(e.subtotal_amount||0)+Number(e.tax_amount||0),driverPhotoUrls:Array.isArray(e.driver_photo_urls)?e.driver_photo_urls:[],inspectionAttachments:Array.isArray(e.inspection_attachments)?e.inspection_attachments:[],recalibrationConfirmed:!!e.recalibration_confirmed,recalibrationDocNo:e.recalibration_doc_no||``,reclaimedParts:Array.isArray(e.reclaimed_parts)?e.reclaimed_parts:[],repairQuotes:Array.isArray(e.repair_quotes)?e.repair_quotes:[],docCode:e.official_doc_number||e.report_code||e.code||`BBBH-PREVIEW`,reportedAt:e.reported_at||e.created_at,reporterId:A?.id||null,reporterName:v?.full_name||y?.full_name||w?.full_name||`---`,reporterTitle:rn(A,y?`Nhân sự đơn vị sử dụng`:`Người quản lý tài sản`),usingUnitName:D?.name||b?.name||`Đơn vị sử dụng (HEM EMM)`,usingDeptCode:D?.dep_code||``,locationText:b?.name||`Tại Công ty`,managerId:O?.id||null,managerName:O?.full_name||``,skipUnitManagerSig:N,inspectedById:x?.id||null,assetManagerId:k?.id||null,assetManagerName:k?.full_name||``,symptomDescription:e.symptom_description||`---`,technicalFinding:e.technical_finding||(e.incident_type===`LOST`?`Đang xác minh nguyên nhân thất lạc`:`Đang kiểm tra / Chờ bộ phận kỹ thuật đánh giá`),rootCause:e.technical_finding||(e.incident_type===`LOST`?`Đang xác minh nguyên nhân thất lạc`:`Đang kiểm tra / Chờ bộ phận kỹ thuật đánh giá`),responsibilityType:e.responsibility_type||`PENDING`,responsibilityNote:e.responsibility_note||``,disposition:e.return_disposition||(e.incident_type===`LOST`?`COMPENSATION_OR_WRITEOFF`:`RETURN_FOR_MAINTENANCE`),signatures:bt(M,{REPORTER:A,UNIT_MANAGER:O,SPECIALIST:x,ASSET_MANAGER:k}),scannedDocs:Array.isArray(e.scanned_docs)?e.scanned_docs:[],items:m?[{inventoryCode:$t(m,g),name:m.name||g?.name||`Thiết bị`,commissionedDateText:X(m.commissioned_date),usingUnit:D?.name||b?.name||`---`,specs:en(g,m)}]:[]}},bi=(e,t={})=>{if(!e)return{};let n=yi(e,t),r=t.profiles||[],i=sn(r),a=r.find(e=>{let t=String(e.job_position||``).toLowerCase();return t.includes(`kế toán trưởng`)||t.includes(`ke toan truong`)}),o=Number(e.subtotal_amount||0),s=Number(e.tax_amount||0),c=o+s>0?o+s:Number(e.estimated_repair_cost||0),l=(Array.isArray(e.repair_quotes)?e.repair_quotes:[]).map(e=>e.vendor_name||e.file_name).filter(Boolean).join(`, `),u=e.payment_request_payload&&typeof e.payment_request_payload==`object`?e.payment_request_payload:{},d=e.workflow_case_id&&(t.workflowCases||[]).find(t=>t.id===e.workflow_case_id)||null,f=(Array.isArray(d?.asset_workflow_steps)?d.asset_workflow_steps:[]).find(e=>e.step_code===`ACCOUNTING_COST_REVIEW`&&[`APPROVED`,`COMPLETED`].includes(e.status)),p=Kt(e.official_doc_number,e.code,e.reported_at||e.created_at),m=Gt(e.inspected_at),h=Gt(f?.acted_at),g=e.invoice_number||u.invoiceNo||``,_=[];p&&_.push(`Phiếu báo hỏng số ${p}`),m&&_.push(`Biên bản kiểm tra kỹ thuật ngày ${m}`),d?.case_code&&_.push(`Hồ sơ sửa chữa số ${Kt(d.official_doc_number,d.case_code,d.created_at)}`),(h||g)&&_.push(`Đối soát chi phí Kế toán${h?` ngày ${h}`:``}${g?` (HĐ số ${g})`:``}`);let v=_.join(`; `),y={docCode:e.code||n.docCode,docDate:e.completed_at||e.inspected_at||e.reported_at||e.created_at,reportedAt:e.reported_at||e.created_at,completedAt:e.completed_at||null,usingUnitName:n.usingUnitName,requesterName:n.reporterName,driverName:n.reporterName,managerName:n.managerName,assetManagerName:n.assetManagerName,inspectorName:n.inspectedByName,directorName:i?.full_name||``,vendorName:e.vendor_name||u.payeeName||``,quoteRef:l,invoiceNumber:g,repairBasisText:v,workflowCaseCode:d?.case_code||``,inspectionDate:e.inspected_at||null,accountingReviewedAt:f?.acted_at||null,purpose:e.symptom_description||`Sửa chữa, khắc phục hư hỏng tài sản`,symptomDescription:e.symptom_description||``,inspectionSummary:e.inspection_summary||e.action_taken||``,totalAmount:c,estimatedCost:c,vehicleName:n.items[0]?.name||``,assetCode:n.items[0]?.inventoryCode||``,recalibrationConfirmed:!!e.recalibration_confirmed,recalibrationDocNo:e.recalibration_doc_no||``,reclaimedParts:Array.isArray(e.reclaimed_parts)?e.reclaimed_parts:[],items:(n.items||[]).map(t=>({...t,workDescription:e.action_taken||e.inspection_summary||e.symptom_description||t.name,amount:c,quantity:1,unit:`Lần`}))};return{brokenData:n,serviceRequestBqt06Data:y,inputServiceCheckBm04Data:y,vehicleRepairBm07Data:y,equipmentCommissioningBm08Data:y,paymentRequestData:{docCode:`TT-${e.code||`SC`}`,docDate:e.completed_at||new Date().toISOString(),paymentMethod:u.paymentMethod||`BANK_TRANSFER`,budgetMode:u.budgetMode||`NONE`,requesterName:n.reporterName,deptName:n.usingUnitName,deptCode:n.usingDeptCode||``,payeeName:e.vendor_name||u.payeeName||``,bankAccount:u.bankAccount||``,bankName:u.bankName||``,attachedDocsText:v?`${v} (Thư mục ${n.driveFolderCode})`:`Báo hỏng ${e.code}, Báo giá, Nghiệm thu & Hóa đơn (Thư mục ${n.driveFolderCode})`,projectName:`${n.driveFolderCode} — Sửa chữa ${n.items[0]?.inventoryCode||``}`,directorId:i?.id||null,directorName:i?.full_name||``,chiefAccountantId:a?.id||null,chiefAccountantName:a?.full_name||``,deptManagerId:n.managerId||null,deptManagerName:n.managerName||``,requesterId:n.reporterId||null,skipDeptManagerSig:!!n.skipUnitManagerSig,items:[{invoiceNo:e.invoice_number||u.invoiceNo||``,description:`Thanh toán chi phí sửa chữa ${n.items[0]?.name||`tài sản`} (${e.code})`,amount:c,note:e.vendor_name||``}]}}},xi=(e,t={})=>{if(!e)return{};let n=t.profiles||[],r=t.departments||[],i=t.assets||[],a=t.itemDefinitions||[],o=t.locations||[],s=t.categories||[],c=new Map(n.map(e=>[e.id,e])),l=new Map(r.map(e=>[e.id,e])),u=new Map(i.map(e=>[e.id,e])),d=new Map(a.map(e=>[e.id,e])),f=new Map(o.map(e=>[e.id,e])),p=new Map(s.map(e=>[e.id,e])),m=e.created_by&&c.get(e.created_by)||null,h=e.requesting_department_id&&l.get(e.requesting_department_id)||e.from_department_id&&l.get(e.from_department_id)||m?.department_id&&l.get(m.department_id)||null,g=sn(n),_=cn(n),v=n.find(e=>{let t=String(e.job_position||``).toLowerCase();return t.includes(`kế toán trưởng`)||t.includes(`trưởng phòng tài chính`)}),y=Array.isArray(e.asset_workflow_case_items)?e.asset_workflow_case_items:[],b=Array.from(new Set([...e.target_asset_id?[e.target_asset_id]:[],...y.map(e=>e.asset_id).filter(Boolean)])),x=[];b.length>0?x=b.map(e=>u.get(e)).filter(Boolean).map(t=>{let n=d.get(t.item_definition_id),r=Yn(t,c,f,p,d,l),i=r?l.get(r):h;return{assetCode:t.asset_code||`---`,name:t.name||n?.name||`---`,unit:n?.unit||`Cái`,quantity:1,commissionedDateText:X(t.commissioned_date||t.purchased_date),purchaseCost:Number(t.original_cost||0),specs:en(n,t),disposalReason:t.disposal_reason||e.notes||`Hư hỏng không còn khả năng sửa chữa / Đề nghị thanh lý`,unitName:i?.name||h?.name||`---`,salvageValue:Number(e.actual_amount||0)}}):y.length>0&&(x=y.map(t=>{let n=t.item_definition_id?d.get(t.item_definition_id):null;return{assetCode:t.asset_code||n?.code||`---`,name:n?.name||e.title||`---`,unit:n?.unit||`Cái`,quantity:Number(t.requested_quantity||1),commissionedDateText:`---`,purchaseCost:Number(t.unit_price||e.estimated_amount||0),specs:n?en(n,null):`---`,disposalReason:t.notes||e.notes||`Thanh lý theo quy trình Công ty`,unitName:h?.name||`---`,salvageValue:Number(e.actual_amount||0)}}));let S=(Array.isArray(e.council_members)?e.council_members:[]).map((e,t)=>{let n=e?.user_id?c.get(e.user_id):null;return{name:e?.full_name||n?.full_name||`Thành viên Hội đồng`,dept:n?.department_id&&l.get(n.department_id)?.name||n?.job_position||`---`,role:e?.role_label||(t===0?`Chủ tịch / Đại diện Hội đồng`:`Thành viên Hội đồng`)}}),C=Array.isArray(e.asset_workflow_steps)?e.asset_workflow_steps:[],w=C.find(e=>e.step_code===`COUNCIL_DECISION_M05`),T=C.find(e=>e.step_code===`COUNCIL_MINUTES_M06`),E=C.find(e=>[`LIQUIDATION_PROPOSAL`,`TOOL_DISPOSAL_PROPOSAL`].includes(e.step_code)),D=Array.isArray(t.maintenanceTickets)?t.maintenanceTickets:[],O=Array.isArray(t.stocktakes)?t.stocktakes:[],k=e.linked_ticket_id?D.find(t=>t.id===e.linked_ticket_id):null,A=e.linked_stocktake_id?O.find(t=>t.id===e.linked_stocktake_id):null,j=new Date(e.created_at||Date.now()).getFullYear(),M=w?.payload?.decision_number||`..../${j}/QĐ-HĐTL/HEM EMM`,N=w?.acted_at||null,P=N?Kt(M,``,N):M,F=T?.payload?.minutes_number||`BBTL-${e.case_code||j}`,I=T?.acted_at?Kt(F,``,T.acted_at):``,L=!!(S.length>0||w&&[`APPROVED`,`COMPLETED`].includes(w.status)),R=Kt(e.official_doc_number,e.case_code,E?.acted_at||e.created_at),z=k?Kt(k.official_doc_number,k.code,k.reported_at||k.created_at):``,ee=A?Kt(A.official_doc_number||A.code,A.name,A.ended_at||A.completed_at||A.created_at):``,B={docCode:e.case_code||`TL-${j}`,docDate:e.completed_at||e.created_at||new Date().toISOString(),councilDecisionNumber:M,councilDecisionRef:P,hasCouncilDecision:L,councilMinutesRef:I,proposalCode:R,linkedTicketCode:z,linkedStocktakeCode:ee,disposalMinutesCode:F,disposalDecisionNumber:`..../${j}/QĐ-TL/HEM EMM`,toolRequestCode:`ĐNTL-${e.case_code||j}`,driveFolderCode:e.drive_folder_code||`HS_${e.case_code||`TL`}`,proposingUnit:h?.name||`Bộ phận Quản lý tài sản`,proposerName:m?.full_name||_?.full_name||`---`,directorName:g?.full_name||``,assetManagerName:_?.full_name||``,chiefAccountantName:v?.full_name||``,liquidationMethod:e.liquidation_method||`SELL`,boardApprovalRequired:!!e.board_approval_required,boardDecisionNo:e.board_resolution_no||``,salvageValue:Number(e.actual_amount||0),destructionBeforePhotos:Array.isArray(e.destruction_before_photos)?e.destruction_before_photos:[],destructionAfterPhotos:Array.isArray(e.destruction_after_photos)?e.destruction_after_photos:[],councilMembers:S,items:x,disposalReason:e.notes||x[0]?.disposalReason||`Hư hỏng không sửa chữa được`,notes:e.notes||``};return{qtTlProposalBm01Data:B,qtTlCouncilMinutesBm02Data:B,qtTlFixedInventoryBm03aData:B,qtTlToolInventoryBm03bData:B,qtTlRevaluationBm04Data:B,qtTlHandoverBm06Data:B,qtTlDestructionBm07Data:B,disposalCouncilData:B,disposalMinutesData:B,disposalDecisionData:B,toolDisposalRequestData:B}},Si=async(e=null,t=null)=>{let n=t||await we(),r=n?.doc_code_prefix||`EMM`;return{docCode:String(e||``).trim().toUpperCase()||ie({prefix:r}),docCodePrefix:r,qrPosition:n?.pdf_qr_position===`BOTTOM_RIGHT`?`BOTTOM_RIGHT`:`TOP_RIGHT`,orgPdfFooter:String(n?.org_pdf_footer||``),verifyBaseUrl:n?.public_app_url||null}},Ci=async({docCode:e,sha256Hash:t,sourceType:n=`GENERIC_PDF`,caseId:r=null,stepId:i=null,transactionId:a=null,fileName:o=null,fileUrl:s=null,metadata:c={}})=>{if(!e||!t)return null;try{let{data:l,error:u}=await L.rpc(`rpc_register_document_hash`,{p_doc_code:String(e).trim().toUpperCase(),p_sha256_hash:String(t).trim().toLowerCase(),p_source_type:n||`GENERIC_PDF`,p_case_id:r||null,p_step_id:i||null,p_transaction_id:a||null,p_file_name:o||null,p_file_url:s||null,p_metadata:c||{}});return u?(console.warn(`registerDocumentHash warning:`,u.message),null):l}catch(e){return console.warn(`registerDocumentHash failed:`,e?.message||e),null}},wi=async({sha256Hash:e=null,docCode:t=null}={})=>{let{data:n,error:r}=await L.rpc(`rpc_verify_document_integrity`,{p_sha256_hash:e?String(e).trim().toLowerCase():null,p_doc_code:t?String(t).trim().toUpperCase():null});if(r)throw r;return n},Ti=async e=>{try{let t=await e;if(t?.error){let e=String(t.error.code||``),n=String(t.error.message||``).toLowerCase();if(e===`PGRST205`||e===`42P01`||n.includes(`does not exist`)||n.includes(`schema cache`))return[];throw t.error}return Array.isArray(t?.data)?t.data:[]}catch(e){let t=String(e?.message||``).toLowerCase();if(t.includes(`does not exist`)||t.includes(`schema cache`))return[];throw e}},Ei=e=>String(e||``).toLowerCase().includes(`drive.google.com`),Di=120*1e3,Oi={userId:null,loadedAt:0,value:null},ki=async(e,{force:t=!1}={})=>{let n=Date.now();if(!t&&Oi.value&&Oi.userId===(e||null)&&n-Oi.loadedAt<Di)return Oi.value;let r=(async()=>{try{let{data:e,error:t}=await L.rpc(`rpc_get_asset_signatory_directory`);return!t&&Array.isArray(e)?e:[]}catch{return[]}})(),i=(async()=>{let t=[],n=[];if(e){await $e(e).catch(()=>{});let r=await nt(e).catch(()=>({profiles:[],departments:[]}));r.profiles?.length>0&&r.departments?.length>0&&(t=r.profiles,n=r.departments)}if(t.length===0||n.length===0){let[e,r]=await Promise.all([L.from(`v_public_profiles`).select(`*`).order(`full_name`,{ascending:!0}),L.from(`departments`).select(`*`).order(`sort_order`,{ascending:!0}).order(`name`,{ascending:!0})]);t=e.data||[],n=r.data||[]}return{baseProfiles:t,baseDepts:n}})(),[{baseProfiles:a,baseDepts:o},s]=await Promise.all([i,r]),c=new Map((s||[]).map(e=>[e.id,e])),l=(a||[]).map(e=>{let t=c.get(e.id);return t?{...e,dep_code:e.dep_code||t.dep_code||null,department_name:e.department_name||t.department_name||null,emp_role:e.emp_role||t.emp_role||`staff`,asset_role:t.asset_role||e.asset_role||null,job_position:e.job_position||t.job_position||``}:e}),u=new Set(l.map(e=>e.id));(s||[]).forEach(e=>{u.has(e.id)||l.push({...e,status:`working`})});let d={profiles:l,departments:o,signatoryDirectory:s};return Oi={userId:e||null,loadedAt:Date.now(),value:d},d},Ai=(e,t)=>{let n=(e?.signatures&&typeof e.signatures==`object`?e.signatures:{})[t];return!n||typeof n!=`object`||!n.signed_at&&!n.confirmed_at?null:n},ji=(e,t={},n=null,r=null)=>{if(!e)return{directorRequired:!1,requiredRoles:[],roleMetaMap:{},missingRoles:[],signedCount:0,canUserSignRoles:[],isAssetManager:!1,isDocumentClerk:!1,isRequiredSigner:!1,canScanConfirm:!1,activeDelegation:null};let i=t.profiles||[],a=t.departments||[],o=t.itemDefinitions||[],s=t.categories||[],c=t.assets||[],l=new Map(i.map(e=>[e.id,e]));new Map(a.map(e=>[e.id,e]));let u=new Map(o.map(e=>[e.id,e])),d=new Map(s.map(e=>[e.id,e])),f=new Map(c.map(e=>[e.id,e])),{txType:p,categoryManagingDept:m,deliverer:h,fromDept:g,fromManager:v,receiver:y,toDept:b,toManager:x,isSameDept:S}=ne(e,t),C=e.workflow_case_id&&(t.workflowCases||[]).find(t=>t.id===e.workflow_case_id)||null,w=e.transaction_details||[],T=null,O=w.some(e=>{let t=e.asset_id?f.get(e.asset_id):null,n=e.item_definition_id?u.get(e.item_definition_id):null,r=e.category_id||t?.category_id||n?.default_category_id||n?.default_tool_category_id||n?.default_fixed_category_id||null;return!T&&r&&(T=r),t?.asset_class===`FIXED_ASSET`||(r?d.get(r):null)?.root_asset_type===`FIXED_ASSET`||!!(n?.default_fixed_category_id&&!n?.default_tool_category_id)}),k=M(T,d),A=g?.id||null,j=b?.id||null,N=v?.id||null,P=x?.id||null,F=h?.id||null,I=y?.id||null,L=m?.id||null,R=!!(h&&D(h,A,g)),z=!!(y&&D(y,j,b)),B=!!(p===`INTERNAL_TRANSFER`&&!O&&(e.is_fast_track||C?.is_fast_track||k.transferPolicy===`DIRECT_IN_DEPT`&&S)),te=!!(p===`RETURN`&&(e.unilateral_recall||C?.unilateral_recall)),re=!!(e.requires_director_approval||p===`INTERNAL_TRANSFER`&&O&&!S&&!B||p===`LIQUIDATION`&&O),V=[];re&&V.push(`DIRECTOR`),p===`IMPORT`?(e.from_holder_id&&V.push(`DELIVERER`),V.push(`RECEIVER`)):p===`LIQUIDATION`?(V.push(`DELIVERER`),N&&!R&&N!==F&&V.push(`DELIVERER_MANAGER`),e.to_holder_id&&(P&&!z&&P!==I&&P!==N&&V.push(`RECEIVER_MANAGER`),V.push(`RECEIVER`))):B?V.push(`DELIVERER`,`RECEIVER`):te?(N&&!R&&N!==F&&V.push(`DELIVERER_MANAGER`),P&&!z&&P!==I&&P!==N&&V.push(`RECEIVER_MANAGER`),V.push(`RECEIVER`)):(V.push(`DELIVERER`),N&&!R&&N!==F&&V.push(`DELIVERER_MANAGER`),P&&!z&&P!==I&&P!==N&&V.push(`RECEIVER_MANAGER`),V.push(`RECEIVER`));let ie=()=>i.find(e=>String(e.asset_role||e.app_permissions?.taisan||``).toLowerCase()===`general_director`)||null,H=E(r),ae=H===`admin`,oe=[`admin`,`asset_manager`].includes(H),se=ee(r),ce=H===`general_director`,le=!!(r?.department_id&&L&&r.department_id===L&&[`asset_manager`,`manager`,`clerk`].includes(H)),ue={},de=[],fe=[];(te&&oe&&!V.includes(`DELIVERER`)?[...V,`DELIVERER`]:V).forEach(t=>{let r=_[t]||{label:t,short:t},i=te&&t===`DELIVERER`&&!V.includes(`DELIVERER`),a=null,o=``,s=!1,c=!1;t===`DIRECTOR`?(a=ie()?.id||null,o=`Tổng Giám đốc`,s=ce,c=s||H===`admin`):t===`DELIVERER`?(a=F,o=e.from_holder_id?`Người đang giữ`:m?`Quản lý danh mục TS (${m.name})`:g?`Quản lý TS (${g.name})`:`Bên giao`,n&&(e.from_holder_id?(s=e.from_holder_id===n,c=!!(s||oe)):(s=!!(F&&F===n||N&&N===n||le),c=!!(s||oe)))):t===`DELIVERER_MANAGER`?(a=N,o=g?`Trưởng ${g.name}`:`Trưởng đơn vị giao`,s=!!(n&&N&&N===n),c=!!(n&&(s||oe))):t===`RECEIVER_MANAGER`?(a=P,o=b?`Trưởng ${b.name}`:`Trưởng đơn vị nhận`,s=!!(n&&P&&P===n),c=!!(n&&(s||oe))):t===`RECEIVER`&&(a=I,o=e.to_holder_id?`Người tiếp nhận`:m?`Quản lý danh mục TS (${m.name})`:b?`Quản lý TS (${b.name})`:`Bên nhận`,n&&(e.to_holder_id?(s=e.to_holder_id===n,c=!!(s||oe)):(s=!!(I&&I===n||P&&P===n||le),c=!!(s||oe))));let u=a?l.get(a):null,d=Ai(e,t),f=!!d;!f&&!i&&de.push(t);let p=e.status===`PENDING_DIRECTOR`&&t!==`DIRECTOR`,h=[`DRAFT`,`PENDING_DIRECTOR`,`PENDING_SIGN`].includes(e.status)&&!f&&!p&&c;h&&fe.push(t);let v=!!(h&&!s&&oe),y=u?.full_name||o||r.label;ue[t]={roleKey:t,...r,assigneeId:a,assigneeName:u?.full_name||o||`Chưa phân công`,assigneeCode:u?.employee_code||``,assigneeTitle:u?.job_position||``,signedEntry:d,isSigned:f,canSignNow:h,isPrimarySigner:s,isProxyForUser:v,proxyForName:y,isOptionalProxyOnly:i,blockedByDirectorGate:p,isDelegatedAvailable:!1}});let pe=!!(n&&(e.from_holder_id===n||e.to_holder_id===n||F&&F===n||I&&I===n||N&&N===n||P&&P===n||re&&ce||Object.values(ue).some(e=>e?.isPrimarySigner))),me=!!([`DRAFT`,`PENDING_DIRECTOR`,`PENDING_SIGN`].includes(e.status)&&de.length>0&&(re?se||oe||ae||ce:oe||ae||pe||n&&e.created_by===n||le));return{directorRequired:re,isSameDept:S,isFastTrack:B,isUnilateralRecall:te,transferPolicy:k.transferPolicy,requireMgmtOnCrossDept:k.requireMgmtOnCrossDept,delivererExempt:R,receiverExempt:z,requiredRoles:V,roleMetaMap:ue,missingRoles:de,signedCount:V.filter(t=>!!Ai(e,t)).length,canUserSignRoles:fe,isAssetManager:oe,isDocumentClerk:se,isRequiredSigner:pe,canScanConfirm:me,activeDelegation:null}},Mi=(e,t={},n=null,r=null)=>{if(!e)return{requiredRoles:[],roleMetaMap:{},missingRoles:[],signedCount:0,canUserSignRoles:[],isAssetManager:!1,isRequiredSigner:!1,canScanConfirm:!1};let i=t.profiles||[],a=t.departments||[],o=t.assets||[],s=t.itemDefinitions||[],c=t.categories||[],l=t.locations||[],u=new Map(i.map(e=>[e.id,e])),d=new Map(a.map(e=>[e.id,e])),p=new Map(s.map(e=>[e.id,e])),m=new Map(c.map(e=>[e.id,e])),h=new Map(l.map(e=>[e.id,e])),g=o.find(t=>t.id===e.asset_id)||null,_=g?.item_definition_id?p.get(g.item_definition_id):null,v=g?.category_id||_?.default_category_id||null,y=g?.location_id?h.get(g.location_id):null,b=F(v,m,a,g,u),x=b&&d.get(b)||null,C=T(b,i,d,u,y?.manager_id||null),w=g?.current_holder_id?u.get(g.current_holder_id):null,O=e.reported_by||g?.current_holder_id||C?.id||null,k=O?u.get(O):null,A=V(g,u,d)||I(k?.id,u,d)||x?.id||null,j=A&&d.get(A)||null,M=f(j,i,u)?.id||null,N=!!(k&&D(k,j?.id,j)),P=C||i.find(e=>[`asset_manager`,`admin`].includes(E(e))&&[`working`,`probation`].includes(String(e.status||``).toLowerCase()))||null,L=E(r),R=[`admin`,`asset_manager`].includes(L),z=N||!M?[`REPORTER`,`ASSET_MANAGER`]:[`REPORTER`,`UNIT_MANAGER`,`ASSET_MANAGER`],ee=e.signatures&&typeof e.signatures==`object`?e.signatures:{},B={},te=[],ne=[];z.forEach(t=>{let i=S[t]||{label:t,short:t},a=null,o=``,s=!1,c=!1;t===`REPORTER`?(a=O,o=w?`Người đang sử dụng`:`Người báo cáo / quản lý TS`,s=!!(n&&(e.reported_by===n||g?.current_holder_id===n||!w&&O===n)),c=!!(s||R)):t===`UNIT_MANAGER`?(a=M,o=j?`Trưởng ${j.name}`:`Trưởng đơn vị`,s=!!(n&&M&&M===n),c=!!(n&&(s||R))):t===`ASSET_MANAGER`&&(a=P?.id||null,o=x?`Đơn vị QL danh mục (${x.name})`:`Đơn vị Quản lý Tài sản`,s=!!(n&&P?.id===n||n&&b&&r?.department_id===b&&[`asset_manager`,`manager`,`clerk`].includes(L)),c=!!(s||R));let l=a?u.get(a):null,d=ee[t],f=d&&(d.signed_at||d.confirmed_at)?d:null,p=!!f;p||te.push(t);let m=!p&&c;m&&ne.push(t);let h=!!(m&&!s&&R),_=l?.full_name||o||i.label;B[t]={roleKey:t,...i,assigneeId:a,assigneeName:l?.full_name||o||`Chưa phân công`,assigneeCode:l?.employee_code||``,assigneeTitle:l?.job_position||``,signedEntry:f,isSigned:p,canSignNow:m,isPrimarySigner:s,isProxyForUser:h,proxyForName:_}});let re=!!(n&&Object.values(B).some(e=>e?.isPrimarySigner)),ie=[`admin`,`asset_manager`,`manager`,`clerk`].includes(L),H=!!(te.length>0&&(R||ie||re));return{unitMgrExempt:N,usingDeptName:j?.name||``,categoryManagingDeptName:x?.name||``,requiredRoles:z,roleMetaMap:B,missingRoles:te,signedCount:z.length-te.length,canUserSignRoles:ne,isAssetManager:R,isRequiredSigner:re,canScanConfirm:H}},Ni=e=>{let t=String(e?.message||``).toLowerCase();return t.includes(`phiên đăng nhập`)||t.includes(`unauthorized`)||t.includes(`forbidden`)||t.includes(`chỉ quản lý tài sản`)},Pi=(e,t=`application/octet-stream`)=>{let n=String(e||``).split(`,`),r=n[0]||``,i=n.length>1?n[1]:n[0],a=r.match(/data:([^;]+);/i),o=a?a[1]:t,s=atob(i),c=new Uint8Array(s.length);for(let e=0;e<s.length;e+=1)c[e]=s.charCodeAt(e);return new Blob([c],{type:o})},Fi=async(e,t=[])=>{let n=String(e||`ASSET_FILES`).replace(/[^A-Za-z0-9_-]/g,`_`),r=[];for(let e of t){let t=String(e.file_name||`scan.jpg`).replace(/[^A-Za-z0-9._-]/g,`_`),i=`${n}/${Date.now()}_${Math.random().toString(36).slice(2,8)}_${t}`,a=Pi(e.base64,e.mime_type||`application/octet-stream`),{error:o}=await L.storage.from(`asset-documents`).upload(i,a,{contentType:e.mime_type||a.type||`application/octet-stream`,upsert:!1});if(o)throw o;let s=``,{data:c}=await L.storage.from(`asset-documents`).createSignedUrl(i,3600*24*365*10);if(c?.signedUrl)s=c.signedUrl;else{let{data:e}=L.storage.from(`asset-documents`).getPublicUrl(i);s=e?.publicUrl||i}r.push({file_name:e.file_name,mime_type:e.mime_type,byte_size:e.byte_size,drive_url:s,storage_path:i,storage_backend:`supabase_storage`})}return{folder_url:r[0]?.drive_url||null,files:r,storage_fallback:!0}},Ii=async e=>{let{data:{session:t},error:n}=await L.auth.getSession();if(n||!t?.access_token)throw Error(`Phiên đăng nhập đã hết hạn. Vui lòng đăng nhập lại rồi thử lại.`);let r={request_id:crypto.randomUUID(),...e};try{if(new Blob([JSON.stringify(r)]).size>4.8*1024*1024)throw Error(`Tổng dung lượng tệp tải lên vượt quá giới hạn cho phép (~4.8MB). Vui lòng giảm kích thước ảnh/PDF hoặc tách thành nhiều lần.`)}catch(e){if(e?.message?.includes(`vượt quá giới hạn`))throw e}let{data:i,error:a}=await L.functions.invoke(`google-asset-service`,{headers:{Authorization:`Bearer ${t.access_token}`},body:r});if(a){let e=a.message||``,t=a?.context;if(t instanceof Response)try{let n=await t.clone().json();e=n?.error?.message||n?.error||n?.message||e}catch{try{let n=await t.clone().text();n&&(e=n.slice(0,220))}catch{}}let n=String(e||``).toLowerCase();throw a?.name===`FunctionsFetchError`||n.includes(`failed to send a request to the edge function`)?Error(`Không thể gửi yêu cầu tới Edge Function "google-asset-service". Vui lòng kiểm tra đã deploy hàm google-asset-service (--no-verify-jwt) trên Supabase, kích thước tệp không quá lớn, hoặc kiểm tra kết nối mạng.`):Error(e||`Lỗi kết nối dịch vụ chứng từ tài sản.`)}if(i&&i.success===!1)throw Error(i.error||`Dịch vụ GAS tài sản xử lý thất bại.`);return i?.data||{}},Li=e=>`HS_${String(e||`CASE`).trim().replace(/^(HS_|SCAN_|HOADON_|PDF_)/i,``).replace(/[^A-Za-z0-9._-]/g,`_`)||`CASE`}`,Ri=async(e=[],t=`02_Ho_so`)=>{let n=String(t||`02_Ho_so`).replace(/[^A-Za-z0-9_-]/g,`_`);return(await Promise.all(Array.from(e||[]).map(e=>e&&typeof e.base64==`string`&&e.file_name?Promise.resolve(e):R(e)))).map(e=>{let t=String(e.file_name||`file.pdf`).trim(),r=t.startsWith(`${n}_`)?t:`${n}_${t}`;return{...e,file_name:r}})},zi=async(e,t)=>{let n=await Promise.all(Array.from(t||[]).map(e=>e&&typeof e.base64==`string`&&e.file_name?Promise.resolve(e):R(e)));if(n.length===0)return{folder_url:null,files:[]};try{return{...await Ii({action:`uploadAssetFiles`,folder_code:e,files:n}),storage_backend:`google_drive`,drive_error:null}}catch(t){if(Ni(t))throw t;console.warn(`Google Drive upload failed, falling back to Supabase Storage:`,t.message);try{return{...await Fi(e,n),storage_backend:`supabase_storage`,drive_error:t.message}}catch(e){throw Error(`Lưu lên Google Drive thất bại (${t.message}) và dự phòng Supabase Storage cũng lỗi (${e?.message||`lỗi lưu trữ`}).`)}}},Bi=async(e,t={},n=[])=>{let r=await Promise.all(Array.from(n||[]).map(e=>e&&typeof e.base64==`string`&&e.file_name?Promise.resolve(e):R(e)));if(r.length===0)throw Error(`Vui lòng đính kèm ít nhất 1 tệp ảnh hoặc PDF bản scan.`);let i=await Si(t.integrityDocCode||null,t.systemSettings||null),a=await Se({docCode:t.docCode||e,docTitle:t.docTitle||`HỒ SƠ BẢN SCAN CHỮ KÝ GIẤY`,confirmedRoles:t.confirmedRoles||[],roleMetaMap:t.roleMetaMap||{},uploaderName:t.uploaderName||``,uploaderTitle:t.uploaderTitle||``,uploaderSignatureBase64:t.uploaderSignatureBase64||``,note:t.note||``,files:r,integrityDocCode:i.docCode,docCodePrefix:i.docCodePrefix,qrPosition:i.qrPosition,orgPdfFooter:i.orgPdfFooter,verifyBaseUrl:i.verifyBaseUrl});return t.filePrefix&&(a.file_name=`${String(t.filePrefix).replace(/[^A-Za-z0-9_-]/g,`_`)}_${a.file_name}`),{...await zi(e,[a]),integrity_doc_code:a.doc_code,sha256_hash:a.sha256_hash,merged_file_name:a.file_name}},Vi=async(e,t)=>{!e||!t||await L.from(`transactions`).update({document_url:t}).eq(`id`,e)},Hi=({transaction:e,updatedSignatures:t,signatureBase64:n,signerRoleLabel:r,dbData:i})=>{let a={...e,signatures:t||e.signatures||{},completed_at:e.completed_at||new Date().toISOString()};if(i){let e=vi(a,i);if(e){let t=a.type===`IMPORT`?`warehouse_receipt`:a.type===`LIQUIDATION`||a.type===`EXPORT`?`warehouse_issue`:`handover`;return _i(t,{...e[t===`warehouse_receipt`?`warehouseReceiptData`:t===`warehouse_issue`?`warehouseIssueData`:`handoverData`]||e.handoverData,mode:`digital`})}}let o=Object.entries(a.signatures||{}).filter(([,e])=>e&&typeof e==`object`&&(e.signed_at||e.confirmed_at||e.signature_base64)).map(([e,t])=>({role:_[e]?.label||e,name:t.full_name||t.signer_name||t.name||``,image_base64:t.signature_base64&&String(t.signature_base64).startsWith(`data:image`)?t.signature_base64:null,status_note:G(t)}));return o.length===0&&n&&o.push({role:r||`Người xác nhận`,name:``,image_base64:String(n).startsWith(`data:image`)?n:null,status_note:`Đã ký điện tử`}),Ce({title:`BIÊN BẢN NGHIỆP VỤ (${a.code||`TX`})`,docCode:a.code||`TX`,metadata:{"Mã chứng từ":a.code,"Loại nghiệp vụ":a.type,"Số quyết định":a.decision_number||``,"Địa điểm giao nhận":a.handover_location||``,"Ghi chú":a.notes||``},rows:(a.transaction_details||[]).map((e,t)=>({stt:t+1,code:e.asset_id||e.item_definition_id||``,name:e.notes||`Tài sản / Vật tư`,serial_or_lot:e.asset_id||``,unit:``,quantity:e.quantity||1,notes:e.target_disposition===`PUT_IN_STOCK`?`Nhập kho`:``})),signatures:o})},Ui=async({transaction:e,updatedSignatures:t=null,signatureBase64:n=null,signerRoleLabel:r=`Người xác nhận`,dbData:i=null})=>{let a=await Si(e?.integrity_doc_code||null,i?.systemSettings||null),o=await ye(Hi({transaction:e,updatedSignatures:t,signatureBase64:n,signerRoleLabel:r,dbData:i}),{fileName:`${e.code||`bien_ban`}.pdf`,orientation:`portrait`,stampIntegrity:!0,integrityDocCode:a.docCode,docCodePrefix:a.docCodePrefix,qrPosition:a.qrPosition,orgPdfFooter:a.orgPdfFooter,verifyBaseUrl:a.verifyBaseUrl}),s=Li(e.code||`TX`),c;try{c=await zi(s,[o])}catch(e){if(Ni(e))throw e;c=await Fi(s,[o]),c.storage_backend=`supabase_storage`,c.drive_error=e.message}let l=c?.files?.[0]?.drive_url||c?.folder_url;if(!l)throw Error(`Không lưu được tệp PDF biên bản giao dịch.`);return await Ci({docCode:o.doc_code,sha256Hash:o.sha256_hash,sourceType:`TRANSACTION_PDF`,transactionId:e.id,fileName:o.file_name,fileUrl:l,metadata:{tx_code:e.code,tx_type:e.type}}),{document_url:l,doc_code:o.doc_code,sha256_hash:o.sha256_hash,storage_backend:c?.storage_backend||`supabase_storage`,drive_error:c?.drive_error||null}},Wi=async({docCategory:e,docCode:t,docType:n,title:r,metadata:i,rows:a,signatures:o,htmlContent:s=null,orientation:c=`portrait`,integrityDocCode:l=null,systemSettings:u=null,caseId:d=null,stepId:f=null})=>{let p=await Si(l,u),m=await ye(s||Ce({title:r,docCode:t,metadata:i,rows:a,signatures:o}),{fileName:`${t||e||`document`}.pdf`,orientation:c,stampIntegrity:!0,integrityDocCode:p.docCode,docCodePrefix:p.docCodePrefix,qrPosition:p.qrPosition,orgPdfFooter:p.orgPdfFooter,verifyBaseUrl:p.verifyBaseUrl}),h=Li(t||e||`DOC`),g;try{g=await zi(h,[m])}catch(e){if(Ni(e))throw e;g=await Fi(h,[m]),g.storage_backend=`supabase_storage`,g.drive_error=e.message}let _=g?.files?.[0]?.drive_url||g?.folder_url;if(!_)throw Error(`Không lưu được tệp PDF lên hệ thống lưu trữ.`);return await Ci({docCode:m.doc_code,sha256Hash:m.sha256_hash,sourceType:n||e||`GENERIC_PDF`,caseId:d,stepId:f,fileName:m.file_name,fileUrl:_,metadata:{doc_category:e,doc_code:t,title:r}}),{document_url:_,doc_code:m.doc_code,sha256_hash:m.sha256_hash,storage_backend:g?.storage_backend||`supabase_storage`,drive_error:g?.drive_error||null}},Gi=(e={})=>`${e.title||``}|${e.body||e.message||``}|${String(e.created_at||``).slice(0,16)}`,Ki=(e=[],t=[])=>{let n=new Map;(t||[]).forEach(e=>{let t=Gi(e);n.has(t)||n.set(t,e)});let r=(e||[]).map(e=>{let t=n.get(Gi(e));return Ct({...e,workflow_case_id:e.workflow_case_id||t?.workflow_case_id||null,transaction_id:e.transaction_id||t?.transaction_id||null,maintenance_ticket_id:e.maintenance_ticket_id||t?.maintenance_ticket_id||null,notification_type:e.notification_type||t?.notification_type||`STEP_ASSIGNED`,source_table:`app_notifications`})}),i=new Set(r.map(e=>Gi(e))),a=(t||[]).filter(e=>!i.has(Gi(e))).map(e=>Ct({...e,source_table:`asset_notifications`}));return[...r,...a].sort((e,t)=>new Date(t.created_at||0).getTime()-new Date(e.created_at||0).getTime())},qi=async({kind:e,refId:t}={})=>{if(!e||!t)return null;if(e===`WORKFLOW_CASE`){let[{data:e},{data:n}]=await Promise.all([L.from(`asset_workflow_cases`).select(`*, asset_workflow_case_items(*), asset_workflow_steps(*)`).eq(`id`,t).maybeSingle(),L.from(`asset_workflow_audit_logs`).select(`*`).eq(`case_id`,t).order(`occurred_at`,{ascending:!0})]);return e?Ji([e],n||[])[0]||e:null}if(e===`TRANSACTION`){let{data:e}=await L.from(`transactions`).select(`*, transaction_details(*)`).eq(`id`,t).maybeSingle();return e||null}if(e===`MAINTENANCE_TICKET`){let{data:e}=await L.from(`maintenance_tickets`).select(`*`).eq(`id`,t).maybeSingle();return e||null}return null},Ji=(e=[],t=[])=>{let n=new Map;return(t||[]).forEach(e=>{e?.case_id&&(n.has(e.case_id)||n.set(e.case_id,[]),n.get(e.case_id).push(e))}),(e||[]).map(e=>({...e,asset_workflow_case_items:[...e.asset_workflow_case_items||[]].sort((e,t)=>Number(e.line_no||0)-Number(t.line_no||0)),asset_workflow_steps:[...e.asset_workflow_steps||[]].sort((e,t)=>Number(e.step_order||0)-Number(t.step_order||0)),audit_logs:[...n.get(e.id)||[]].sort((e,t)=>new Date(e.occurred_at||e.created_at||0).getTime()-new Date(t.occurred_at||t.created_at||0).getTime())}))},Yi=async e=>{if(!e)return null;let[t,n,r,i,a,o,s,c,l,u,d,f,p,m]=await Promise.all([ki(e),L.from(`assets`).select(`*`).eq(`current_holder_id`,e).order(`updated_at`,{ascending:!1}),L.from(`item_allocations`).select(`*`).eq(`employee_id`,e).gt(`quantity`,0).order(`updated_at`,{ascending:!1}),L.from(`transactions`).select(`*, transaction_details(*)`).order(`created_at`,{ascending:!1}).limit(80),L.from(`maintenance_tickets`).select(`*`).order(`reported_at`,{ascending:!1}).limit(60),L.from(`locations`).select(`*`).eq(`is_active`,!0).order(`name`,{ascending:!0}),L.from(`item_definitions`).select(`*`).eq(`is_active`,!0).order(`name`,{ascending:!0}),L.from(`categories`).select(`*`).eq(`is_active`,!0).order(`sort_order`,{ascending:!0}).order(`code`,{ascending:!0}),Ti(L.from(`asset_workflow_cases`).select(`*, asset_workflow_case_items(*), asset_workflow_steps(*)`).order(`created_at`,{ascending:!1}).limit(80)),Ti(L.from(`asset_workflow_audit_logs`).select(`*`).order(`occurred_at`,{ascending:!0}).limit(400)),Ti(L.from(`asset_notifications`).select(`*`).eq(`recipient_id`,e).order(`created_at`,{ascending:!1}).limit(40)),Ti(L.from(`app_notifications`).select(`*`).eq(`recipient_id`,e).order(`created_at`,{ascending:!1}).limit(40)),we(),Ti(L.from(`asset_supplemental_docs`).select(`*`).order(`created_at`,{ascending:!1}).limit(150))]),h=[n.error,r.error,i.error,a.error,o.error,s.error,c.error].filter(Boolean);if(h.length>0)throw h[0];let g=n.data||[],_=i.data||[],v=a.data||[],y=new Set(g.map(e=>e.id)),b=Array.from(new Set([..._.flatMap(e=>(e.transaction_details||[]).map(e=>e.asset_id).filter(Boolean)),...v.map(e=>e.asset_id).filter(Boolean),...v.map(e=>e.replacement_asset_id).filter(Boolean)])).filter(e=>!y.has(e)),x=[];if(b.length>0){let{data:e}=await L.from(`assets`).select(`*`).in(`id`,b);Array.isArray(e)&&(x=e)}return{profiles:t.profiles,departments:t.departments,signatoryDirectory:t.signatoryDirectory,locations:o.data||[],categories:c.data||[],itemDefinitions:s.data||[],itemLots:[],myAssets:g,assets:[...g,...x],myAllocations:r.data||[],transactions:_,myTickets:v,workflowCases:Ji(l,u),workflowAuditLogs:u,delegations:[],notifications:Ki(f,d),systemSettings:p,supplementalDocs:m}},Xi=async(e,t={})=>{let n=String(e||``).trim();if(!n)return null;let{parseAssetQrInput:r,buildGs1Gtin14ForBulk:i}=await u(async()=>{let{parseAssetQrInput:e,buildGs1Gtin14ForBulk:t}=await import(`./gs1QrUtils-D4SpPNo2.js`).then(e=>e.s);return{parseAssetQrInput:e,buildGs1Gtin14ForBulk:t}},__vite__mapDeps([0,1,2])),{getSharedSystemSettings:a}=await u(async()=>{let{getSharedSystemSettings:e}=await import(`./systemSettingsService-TKDPcfqG.js`).then(e=>e.c);return{getSharedSystemSettings:e}},__vite__mapDeps([3,1,4,5,2,0])),o=a(),s=r(n,{companyPrefix:t.companyPrefix||o?.gs1_company_prefix,legacyPrefixes:t.legacyPrefixes||o?.gs1_legacy_prefixes}),c=s.candidates||[];if(c.length===0)return null;let l=new Set(c),d=e=>String(e||``).trim().toUpperCase().replace(/[^A-Z0-9]/g,``),f=new Set(c.map(d).filter(Boolean)),{data:p,error:m}=await L.from(`assets`).select(`*`);if(m)throw m;let h=p||[],g=null;for(let e of c)if(g=h.find(t=>String(t.asset_code||``).trim().toUpperCase()===e)||h.find(t=>t.legacy_code&&String(t.legacy_code).trim().toUpperCase()===e)||h.find(t=>t.serial_number&&String(t.serial_number).trim().toUpperCase()===e)||null,g)break;if(!g&&f.size>0&&(g=h.find(e=>f.has(d(e.asset_code)))||h.find(e=>e.legacy_code&&f.has(d(e.legacy_code)))||null),g){let[e,t,n,r,i]=await Promise.all([g.item_definition_id?L.from(`item_definitions`).select(`*`).eq(`id`,g.item_definition_id).maybeSingle():Promise.resolve({data:null}),g.category_id?L.from(`categories`).select(`*`).eq(`id`,g.category_id).maybeSingle():Promise.resolve({data:null}),g.location_id?L.from(`locations`).select(`*`).eq(`id`,g.location_id).maybeSingle():Promise.resolve({data:null}),L.from(`asset_history`).select(`*`).eq(`asset_id`,g.id).order(`created_at`,{ascending:!1}).limit(8),g.current_holder_id?L.from(`v_public_profiles`).select(`*`).eq(`id`,g.current_holder_id).maybeSingle():Promise.resolve({data:null})]),a=n.data?.department_id?await L.from(`departments`).select(`id, dep_code, name`).eq(`id`,n.data.department_id).maybeSingle():{data:null};return{kind:`ITEM`,parsedQr:s,asset:g,category:t.data||null,itemDefinition:e.data||null,location:n.data||null,locationDepartment:a.data||null,holder:i.data||null,history:r.data||[]}}let{data:_,error:v}=await L.from(`item_definitions`).select(`*`);if(v)throw v;let y=_||[],b=y.find(e=>l.has(String(e.code||``).trim().toUpperCase()))||y.find(e=>f.has(d(e.code)))||null;if(!b&&s.gtin14){let e=[t.companyPrefix||o?.gs1_company_prefix,...t.legacyPrefixes||o?.gs1_legacy_prefixes||[],`040000000`].filter(Boolean);b=y.find(t=>e.some(e=>i({itemCode:t.code,itemId:t.id,companyPrefix:e})===s.gtin14))||null}if(b){let[e,t,n]=await Promise.all([L.from(`inventory_stocks`).select(`*`).eq(`item_definition_id`,b.id),L.from(`locations`).select(`*`),L.from(`departments`).select(`id, dep_code, name`)]);return{kind:`BULK_DEF`,parsedQr:s,itemDefinition:b,stocks:e.data||[],locations:t.data||[],departments:n.data||[]}}return null},Zi=async(e,{location_id:t,notes:n})=>{let{error:r}=await L.from(`assets`).update({location_id:t||null,notes:n||null}).eq(`id`,e);if(r)throw r},Qi=async({assetId:e,assetCode:t,reportedBy:n,symptomDescription:r,priority:i=`MEDIUM`,incidentType:a=`BROKEN`,maintenanceType:o=null,repairTrack:s=`GENERAL_OUTSOURCE`,hasInsurance:c=!1,insuranceClaimNote:l=null,responsibilityType:u=null,responsibilityNote:d=null,returnDisposition:f=null,files:p=[]})=>{let m=String(a||`BROKEN`).toUpperCase(),h=[`LOST`,`NONE`].includes(m)?m:`BROKEN`,_=String(o||``).toUpperCase(),v=[`REPAIR`,`PREVENTIVE`,`CALIBRATION`,`UPGRADE`].includes(_)?_:h===`NONE`?`PREVENTIVE`:`REPAIR`,y=[`GENERAL_OUTSOURCE`,`PRODUCTION_QT03`,`VEHICLE_QD201`].includes(s)?s:`GENERAL_OUTSOURCE`,b=g(h===`LOST`?`MT`:h===`NONE`?`BD`:`SC`,t),x=Li(b),S=null,C=null,w=[];if(p&&p.length>0){let e=await zi(x,await Ri(p,y===`VEHICLE_QD201`?`02_Anh_lai_xe`:`01_Hien_trang`));C=e?.folder_url||null,w=(e?.files||[]).map(e=>({file_name:e.file_name,drive_url:e.drive_url,mime_type:e.mime_type||null,uploaded_at:new Date().toISOString(),source:y===`VEHICLE_QD201`?`DRIVER`:`REPORTER`})),S=w[0]?.drive_url||C||null}let T=y===`VEHICLE_QD201`&&w.length>0,E=y===`VEHICLE_QD201`?w:[],{data:D,error:O}=await L.from(`maintenance_tickets`).insert({code:b,asset_id:e,maintenance_type:v,incident_type:h,repair_track:y,incident_stage:h===`NONE`?`INSPECTING`:`REPORTED`,has_insurance:h!==`NONE`&&!!c,insurance_claim_note:h===`NONE`?null:l||null,driver_photo_urls:E,inspection_conclusion:T&&h!==`NONE`?`REPAIRABLE`:null,priority:i,status:`REPORTED`,reported_by:n,symptom_description:r,responsibility_type:h===`NONE`?null:u||null,responsibility_note:h===`NONE`?null:d||null,return_disposition:h===`NONE`?null:f||null,document_url:S,drive_folder_code:x,drive_folder_url:C}).select().single();if(O)throw O;return D},$i=async({folderCode:e,stepPrefix:t=`02_Ho_so`,files:n=[]})=>{let r=Li(e),i=await Ri(n,t);if(i.length===0)throw Error(`Vui lòng chọn ít nhất 1 tệp để tải lên.`);let a=await zi(r,i);return{folder_code:r,folder_url:a?.folder_url||a?.files?.[0]?.drive_url||null,files:a?.files||[],storage_backend:a?.storage_backend||a?.files?.[0]?.storage_backend||null,drive_error:a?.drive_error||null}},ea=async(e,t={})=>{let{data:n,error:r}=await L.rpc(`rpc_update_maintenance_incident_flow`,{p_ticket_id:e,p_payload:t||{}});if(r)throw r;return n},ta=async({ticketId:e,replacementAssetId:t=null,itemDefinitionId:n=null,locationId:r=null,quantity:i=1,notes:a=null})=>{let{data:o,error:s}=await L.rpc(`rpc_issue_replacement_for_incident`,{p_ticket_id:e,p_replacement_asset_id:t||null,p_item_definition_id:n||null,p_location_id:r||null,p_quantity:Number(i||1),p_notes:a||null});if(s)throw s;return o},na=async(e,t=null)=>{let n,r;if(typeof e==`string`)n=e,r=t&&typeof t==`object`?t:{};else{let t=e||{};n=t.ticketId,r={status:t.status||t.outcomeStatus||`COMPLETED`,maintenance_type:t.maintenanceType||t.maintenance_type||void 0,inspection_conclusion:t.inspectionConclusion||t.inspection_conclusion||void 0,adjust_original_cost:!!(t.adjustOriginalCost??t.adjust_original_cost),convert_tool_to_fixed_asset:!!(t.convertToolToFixedAsset??t.convert_tool_to_fixed_asset),new_original_cost:t.newOriginalCost??t.new_original_cost??null,new_category_id:t.newCategoryId??t.new_category_id??null,subtotal_amount:t.subtotalAmount==null?t.subtotal_amount:Number(t.subtotalAmount),tax_amount:t.taxAmount==null?t.tax_amount:Number(t.taxAmount),resolution_summary:t.resolutionSummary||t.resolution_summary||null,document_url:t.documentUrl||t.document_url||null,...t.extra||{}}}let{data:i,error:a}=await L.rpc(`rpc_complete_maintenance_ticket`,{p_ticket_id:n,p_payload:r});if(a)throw a;return i},ra=async(e={})=>{let{type:t=`RETURN`,fromHolderId:n=null,toLocationId:r=null,toHolderId:i=null,assetId:a=null,itemDefinitionId:o=null,quantity:s=1,targetDisposition:c=null,notes:l=null,unilateralRecall:u=!1,unilateralRecallReason:d=null,requesterSignatureBase64:f=null,items:p=null}=e,m=t===`TRANSFER`?`INTERNAL_TRANSFER`:t,h=Array.isArray(p)&&p.length>0?p:[{asset_id:a||null,item_definition_id:o||null,quantity:Number(s||1),target_disposition:c||null,target_location_id:r||null,target_holder_id:i||null,notes:l||null}].filter(e=>e.asset_id||e.item_definition_id),{data:g,error:_}=await L.rpc(`rpc_create_holder_transaction_request`,{p_payload:{type:m,asset_id:a||h[0]?.asset_id||null,from_holder_id:n||null,to_location_id:r||null,to_holder_id:i||null,unilateral_recall:!!u,unilateral_recall_reason:d||null,requester_signature_base64:f||null,notes:l||null,items:h}});if(_)throw _;return g},ia=async({transaction:e,roleKey:t,signatureBase64:n,signerRoleLabel:r,skipGasPdf:i=!1,dbData:a=null,applyAllMyRoles:o=!0,proxyReason:s=null,isProxy:c=!1,proxyForName:l=null,delivererNote:u=null,receiverNote:d=null,generalNote:f=null})=>{let p={p_transaction_id:e.id,p_role_key:t,p_signature_base64:n,p_document_url:e.document_url||null,p_proxy_reason:s||null,p_deliverer_note:u||null,p_receiver_note:d||null,p_general_note:f||null},{data:m,error:h}=await L.rpc(`rpc_sign_transaction_step`,{...p,p_apply_all_my_roles:o!==!1});if(h&&(h.code===`PGRST202`||String(h.message||``).includes(`p_apply_all_my_roles`))&&({data:m,error:h}=await L.rpc(`rpc_sign_transaction_step`,p)),h)throw h;let g=e.document_url||null,v=null,y=null,b=null,x=!!(m?.all_signed||m?.completed||m?.status===`COMPLETED`);if(x&&!i){let i=!!(m?.is_proxy??c),o=Array.isArray(m?.signed_roles)&&m.signed_roles.length>0?m.signed_roles:[t],p=new Date().toISOString(),h={...e.signatures&&typeof e.signatures==`object`?e.signatures:{}};o.forEach(e=>{h[e]={method:`DIGITAL_DRAW`,signature_base64:n||null,signed_at:p,is_proxy:i,proxy_for_name:i&&l||null,proxy_reason:i&&s||null,auto_filled_same_user:o.length>1,auto_filled_reason:o.length>1?`Một người đảm nhiệm nhiều vai trò — tự động điền cùng chữ ký`:null}});let x=f||(i&&s?`${e.notes?`${e.notes}\n`:``}[KÝ THAY - ${t}] ${l?`Ký thay cho ${l} — `:``}Lý do: ${s}`:e.notes);try{let i=await Ui({transaction:{...e,status:`COMPLETED`,notes:x,deliverer_note:u||e.deliverer_note||null,receiver_note:d||e.receiver_note||null},updatedSignatures:h,signatureBase64:n,signerRoleLabel:r||_[t]?.docRole||`Người xác nhận`,dbData:a});i?.document_url&&(g=i.document_url,v=i.storage_backend||null,y=i.drive_error||null,await Vi(e.id,g))}catch(e){b=e.message||`Đã hoàn tất trên CSDL nhưng chưa lưu được tệp PDF.`}}return{...m,completed:x,document_url:g,storage_backend:v,driveError:y,pdfWarning:b}},aa=async({transaction:e,confirmedRoles:t=[],files:n=[],note:r=``,uploaderSignatureMeta:i=null,roleMetaMap:a={},replaceDigital:o=!1})=>{let s=Li(e.code),c=await Ri(n,`01_Bien_ban_scan`),l=i?.signature_base64?await Bi(s,{docCode:e.code,docTitle:`Phiếu giao dịch ${e.type} (${e.code})`,confirmedRoles:t,roleMetaMap:a,uploaderName:i.signer_name||``,uploaderTitle:i.signer_title||``,uploaderSignatureBase64:i.signature_base64,note:r,filePrefix:`01_Bien_ban_scan`,integrityDocCode:e.integrity_doc_code||null},c):await zi(s,c),u=l?.files||[];if(u.length===0)throw Error(`Không tải được tệp bản scan lên Google Drive hoặc Supabase Storage.`);let d=u.map(e=>({...e,url:e.drive_url,confirmed_roles:t,replace_digital:!!o,note:r||null,uploader:i||null})),f=d[0]?.drive_url||l?.folder_url||e.document_url||null,{data:p,error:m}=await L.rpc(`rpc_confirm_scanned_signatures`,{p_transaction_id:e.id,p_scanned_docs:d,p_document_url:f});if(m)throw m;return l?.integrity_doc_code&&l?.sha256_hash&&await Ci({docCode:l.integrity_doc_code,sha256Hash:l.sha256_hash,sourceType:`SCAN_MERGED`,transactionId:e.id,fileName:l.merged_file_name||u[0]?.file_name,fileUrl:f,metadata:{tx_code:e.code}}),{...p,uploaded_files:u,document_url:f,integrity_doc_code:l?.integrity_doc_code||null,sha256_hash:l?.sha256_hash||null,storage_backend:l?.storage_backend||u[0]?.storage_backend||null,drive_error:l?.drive_error||null}},oa=async({ticketId:e,roleKey:t,signatureBase64:n,documentUrl:r=null,responsibilityType:i=null,responsibilityNote:a=null,returnDisposition:o=null,proxyReason:s=null})=>{if(i||a||o){let t={};i&&(t.responsibility_type=i),a&&(t.responsibility_note=a),o&&(t.return_disposition=o),await ea(e,t)}let{data:c,error:l}=await L.rpc(`rpc_sign_maintenance_report`,{p_ticket_id:e,p_role_key:t,p_signature_base64:n,p_document_url:r||null,p_proxy_reason:s||null});if(l)throw l;return c},sa=async({ticket:e,confirmedRoles:t=[],files:n=[],responsibilityType:r=null,responsibilityNote:i=null,returnDisposition:a=null,note:o=``,uploaderSignatureMeta:s=null,roleMetaMap:c={},replaceDigital:l=!1})=>{let u=Li(e.drive_folder_code||e.code),d=await Ri(n,`01_Bien_ban_bao_hong`),f=s?.signature_base64?await Bi(u,{docCode:e.code,docTitle:`Biên bản báo hỏng & kiểm tra kỹ thuật (${e.code})`,confirmedRoles:t,roleMetaMap:c,uploaderName:s.signer_name||``,uploaderTitle:s.signer_title||``,uploaderSignatureBase64:s.signature_base64,note:o,filePrefix:`01_Bien_ban_bao_hong`,integrityDocCode:e.integrity_doc_code||null},d):await zi(u,d),p=f?.files||[];if(p.length===0)throw Error(`Không tải được tệp bản scan lên Google Drive hoặc Supabase Storage.`);if(r||i||a){let t={};r&&(t.responsibility_type=r),i&&(t.responsibility_note=i),a&&(t.return_disposition=a),await ea(e.id,t)}let m=p.map(e=>({...e,url:e.drive_url,confirmed_roles:t,replace_digital:!!l,note:o||null,uploader:s||null})),h=m[0]?.drive_url||f?.folder_url||e.document_url||null,{data:g,error:_}=await L.rpc(`rpc_confirm_maintenance_scan`,{p_ticket_id:e.id,p_scanned_docs:m,p_document_url:h});if(_)throw _;return f?.integrity_doc_code&&f?.sha256_hash&&await Ci({docCode:f.integrity_doc_code,sha256Hash:f.sha256_hash,sourceType:`MAINTENANCE_SCAN`,fileName:f.merged_file_name||p[0]?.file_name,fileUrl:h,metadata:{ticket_code:e.code}}),{...g,uploaded_files:p,document_url:h,integrity_doc_code:f?.integrity_doc_code||null,sha256_hash:f?.sha256_hash||null,storage_backend:f?.storage_backend||p[0]?.storage_backend||null,drive_error:f?.drive_error||null}},ca=async(e,t)=>{let{data:n,error:r}=await L.rpc(`rpc_reject_transaction`,{p_transaction_id:e,p_reason:t||null});if(r)throw r;return n},la=e=>{let t=String(e?.code||``),n=String(e?.message||``).toLowerCase();return t===`57014`||n.includes(`statement timeout`)},ua=async(e,t=1)=>{try{return await e()}catch(n){if(t>0&&la(n))return await new Promise(e=>setTimeout(e,400)),ua(e,t-1);throw n}},da=async(e,t=``)=>{try{return await ua(()=>Ti(e()),1)}catch(e){return console.warn(`[AssetWorkspace] Bỏ qua bảng phụ (${t}):`,e?.message||e),[]}},fa=async(e,t,n,{select:r=`*`,chunkSize:i=40,orderBy:a=null,ascending:o=!0,concurrency:s=4}={})=>{let c=Array.from(new Set((n||[]).filter(Boolean)));if(c.length===0)return[];let l=[];for(let e=0;e<c.length;e+=i)l.push(c.slice(e,e+i));let u=Array(l.length),d=0,f=Math.min(Math.max(1,s),l.length),p=async()=>{for(;d<l.length;){let n=d++,i=l[n];u[n]=await ua(async()=>{let n=L.from(e).select(r).in(t,i);a&&(n=n.order(a,{ascending:o}));let{data:s,error:c}=await n;if(c)throw c;return Array.isArray(s)?s:[]},1)}};return await Promise.all(Array.from({length:f},()=>p())),u.flat()},pa=async()=>{let e=await da(()=>L.from(`asset_workflow_cases`).select(`*`).order(`created_at`,{ascending:!1}).limit(120),`asset_workflow_cases`);if(e.length===0)return[];let t=e.map(e=>e.id).filter(Boolean),[n,r]=await Promise.all([fa(`asset_workflow_case_items`,`workflow_case_id`,t,{chunkSize:50}).catch(e=>(console.warn(`[AssetWorkspace] Bỏ qua asset_workflow_case_items:`,e?.message||e),[])),fa(`asset_workflow_steps`,`workflow_case_id`,t,{chunkSize:40,orderBy:`step_order`,ascending:!0}).catch(e=>(console.warn(`[AssetWorkspace] Bỏ qua asset_workflow_steps:`,e?.message||e),[]))]),i=new Map;n.forEach(e=>{let t=i.get(e.workflow_case_id)||[];t.push(e),i.set(e.workflow_case_id,t)});let a=new Map;return r.forEach(e=>{let t=a.get(e.workflow_case_id)||[];t.push(e),a.set(e.workflow_case_id,t)}),e.map(e=>({...e,asset_workflow_case_items:i.get(e.id)||[],asset_workflow_steps:a.get(e.id)||[]}))},ma=async()=>{let e=await ua(()=>L.from(`transactions`).select(`*`).order(`created_at`,{ascending:!1}).limit(150),1);if(e.error)throw e.error;let t=e.data||[];if(t.length===0)return[];let n=await fa(`transaction_details`,`transaction_id`,t.map(e=>e.id),{chunkSize:50}).catch(e=>(console.warn(`[AssetWorkspace] Bỏ qua transaction_details:`,e?.message||e),[])),r=new Map;return n.forEach(e=>{let t=r.get(e.transaction_id)||[];t.push(e),r.set(e.transaction_id,t)}),t.map(e=>({...e,transaction_details:r.get(e.id)||[]}))},ha=async()=>{let e=await ua(()=>L.from(`stocktakes`).select(`*`).order(`created_at`,{ascending:!1}).limit(40),1);if(e.error)throw e.error;let t=e.data||[];if(t.length===0)return[];let n=new Set,r=0;t.forEach(e=>{let t=String(e.status||``).toUpperCase();t!==`COMPLETED`&&t!==`CANCELLED`?n.add(e.id):r<10&&(n.add(e.id),r+=1)});let i=await fa(`stocktake_items`,`stocktake_id`,Array.from(n),{chunkSize:25}).catch(e=>(console.warn(`[AssetWorkspace] Bỏ qua stocktake_items:`,e?.message||e),[])),a=i.map(e=>e.id).filter(Boolean),o=a.length>0?await fa(`stocktake_adjustments`,`stocktake_item_id`,a,{chunkSize:200}).catch(e=>(console.warn(`[AssetWorkspace] Bỏ qua stocktake_adjustments:`,e?.message||e),[])):[],s=new Map;o.forEach(e=>{let t=s.get(e.stocktake_item_id)||[];t.push(e),s.set(e.stocktake_item_id,t)});let c=new Map;return i.forEach(e=>{let t=c.get(e.stocktake_id)||[];t.push({...e,stocktake_adjustments:s.get(e.id)||[]}),c.set(e.stocktake_id,t)}),t.map(e=>({...e,stocktake_items:c.get(e.id)||[]}))},ga=async e=>{if(!e)return{notifications:[]};let[t,n]=await Promise.all([da(()=>L.from(`asset_notifications`).select(`*`).eq(`recipient_id`,e).order(`created_at`,{ascending:!1}).limit(60),`asset_notifications`),da(()=>L.from(`app_notifications`).select(`*`).eq(`recipient_id`,e).order(`created_at`,{ascending:!1}).limit(60),`app_notifications`)]);return{notifications:Ki(n,t)}},_a=async(e,{forceRefs:t=!1}={})=>{let[n,r,i,a,o,s,c,l]=await Promise.all([ki(e,{force:t}),ua(()=>L.from(`locations`).select(`*`).order(`location_code`,{ascending:!0})),ua(()=>L.from(`categories`).select(`*`).order(`sort_order`,{ascending:!0}).order(`code`,{ascending:!0})),ua(()=>L.from(`organizations`).select(`*`).order(`short_name`,{ascending:!0})),ua(()=>L.from(`item_definitions`).select(`*`).order(`code`,{ascending:!0})),we(),L.from(`asset_accounting_settings`).select(`*`).eq(`id`,1).maybeSingle().then(e=>e?.error?null:e?.data||null).catch(()=>null),ga(e)]),u=[r.error,i.error,a.error,o.error].find(Boolean);if(u)throw u;return{profiles:n.profiles,departments:n.departments,signatoryDirectory:n.signatoryDirectory,locations:r.data||[],categories:i.data||[],organizations:a.data||[],itemDefinitions:o.data||[],systemSettings:s,accountingSettings:c,notifications:l.notifications}},va=async()=>{let[e,t,n]=await Promise.all([ua(()=>L.from(`assets`).select(`*`).order(`asset_code`,{ascending:!0})),ua(()=>L.from(`inventory_stocks`).select(`*`).order(`updated_at`,{ascending:!1})),ua(()=>L.from(`item_allocations`).select(`*`).order(`updated_at`,{ascending:!1}))]),r=[e.error,t.error,n.error].find(Boolean);if(r)throw r;return{assets:e.data||[],inventoryStocks:t.data||[],itemAllocations:n.data||[]}},ya=async()=>{let[e,t,n]=await Promise.all([pa(),da(()=>L.from(`asset_workflow_audit_logs`).select(`*`).order(`occurred_at`,{ascending:!1}).limit(500),`asset_workflow_audit_logs`),da(()=>L.from(`asset_supplemental_docs`).select(`*`).order(`created_at`,{ascending:!1}).limit(200),`asset_supplemental_docs`)]),r=[...t].sort((e,t)=>String(e.occurred_at||``).localeCompare(String(t.occurred_at||``)));return{workflowCases:Ji(e,r),workflowAuditLogs:r,supplementalDocs:n}},ba=async()=>({transactions:await ma()}),xa=async()=>{let e=await ua(()=>L.from(`maintenance_tickets`).select(`*`).order(`reported_at`,{ascending:!1}).limit(200));if(e.error)throw e.error;return{maintenanceTickets:e.data||[]}},Sa=async()=>{let[e,t]=await Promise.all([ha(),da(()=>L.from(`stocktake_assignments`).select(`*`).order(`created_at`,{ascending:!0}),`stocktake_assignments`)]);return{stocktakes:e,stocktakeAssignments:t}},Ca=async()=>{let[e,t]=await Promise.all([ua(()=>L.from(`asset_history`).select(`*`).order(`created_at`,{ascending:!1}).limit(200)),da(()=>L.from(`asset_register_entries`).select(`*`).order(`entry_date`,{ascending:!1}).order(`created_at`,{ascending:!1}).limit(400),`asset_register_entries`)]);if(e.error)throw e.error;return{assetHistory:e.data||[],registerEntries:t}},wa=async()=>{let[e,t,n,r]=await Promise.all([da(()=>L.from(`depreciation_policies`).select(`*`).order(`created_at`,{ascending:!1}),`depreciation_policies`),da(()=>L.from(`depreciation_periods`).select(`*`).order(`period_year`,{ascending:!1}).order(`period_month`,{ascending:!1}),`depreciation_periods`),da(()=>L.from(`asset_depreciation_entries`).select(`*`).order(`created_at`,{ascending:!1}).limit(1500),`asset_depreciation_entries`),da(()=>L.from(`depreciation_change_alerts`).select(`*`).order(`created_at`,{ascending:!1}),`depreciation_change_alerts`)]);return{depreciationPolicies:e,depreciationPeriods:t,depreciationEntries:n,depreciationChangeAlerts:r}},Ta=[`core`,`inventory`,`workflows`,`transactions`,`maintenance`,`stocktakes`,`history`,`depreciation`],Ea=async(e,t=Ta,{forceRefs:n=!1}={})=>{let r=Array.from(new Set((t||[]).filter(Boolean)));if(r.length===0)return{};let i={core:()=>_a(e,{forceRefs:n}),notifications:()=>ga(e),inventory:()=>va(),workflows:()=>ya(),transactions:()=>ba(),maintenance:()=>xa(),stocktakes:()=>Sa(),history:()=>Ca(),depreciation:()=>wa()},a=await Promise.all(r.filter(e=>typeof i[e]==`function`).map(e=>i[e]()));return Object.assign({},...a)},Da=async(e,t=1e3)=>{let n=[],r=0;for(;;){let i=r+t-1,{data:a,error:o}=await e().range(r,i);if(o)throw o;let s=a||[];if(n.push(...s),s.length<t)break;r+=t}return n},Oa=async()=>{let[e,t,n]=await Promise.all([Da(()=>L.from(`asset_history`).select(`*`).order(`created_at`,{ascending:!0})),Da(()=>L.from(`asset_register_entries`).select(`*`).order(`entry_date`,{ascending:!0}).order(`created_at`,{ascending:!0})),Da(()=>L.from(`transactions`).select(`*, transaction_details(*)`).order(`created_at`,{ascending:!0}))]);return{assetHistory:e,registerEntries:t,bulkLogs:[],transactions:n}},ka=async({fromDate:e=``,toDate:t=``,eventType:n=``,actionType:r=``,limit:i=500}={})=>{let a=L.from(`asset_history`).select(`*`).order(`created_at`,{ascending:!1}).limit(i);e&&(a=a.gte(`created_at`,`${e}T00:00:00`)),t&&(a=a.lte(`created_at`,`${t}T23:59:59.999`));let o=n||r;o&&(a=a.eq(`event_type`,o));let{data:s,error:c}=await a;if(c)throw c;return s||[]},Aa=(e,t,n)=>{let r=n?.id||null,i=n?.full_name||`Người lập đề xuất`,a=n?.department_id||null,o=e||`PURCHASE`,s=String(t||``).trim()||`Giấy đề xuất`;return{isNewProposal:!0,wfCase:{id:`draft-sign-${o}`,case_code:`MỚI`,workflow_type:o,title:s,created_by:r,requesting_department_id:a,intended_recipient_id:r,asset_workflow_case_items:[],asset_workflow_steps:[]},step:{id:`draft-step-${o}`,step_order:1,step_code:`NEW_PROPOSAL_SIGN`,step_name:`Ký điện tử gửi đề xuất`,status:`ACTIVE`,assignee_user_id:r,required_signers:[{role:`REQUESTER`,label:`Người lập đề xuất (${i})`,user_id:r}],signatures:{}}}},ja=async e=>{let{data:t,error:n}=await L.rpc(`rpc_create_workflow_case`,{p_payload:e||{}});if(n)throw n;return t},Ma=async({caseId:e,buyerType:t=null,assignedBuyerId:n=null,assignedPurchasingDeptId:r=null,buyerId:i=null,mode:a=null})=>{let o=t||(a===`PURCHASING_DEPT`?`PURCHASING_DEPT`:a===`REQUESTER`?`REQUESTER`:n||i?`ASSIGNED_USER`:`PURCHASING_DEPT`),{data:s,error:c}=await L.rpc(`rpc_assign_workflow_buyer`,{p_case_id:e,p_buyer_type:o,p_assigned_buyer_id:n||i||null,p_assigned_purchasing_dept_id:o===`PURCHASING_DEPT`&&r||null});if(c)throw c;return s},Na=async e=>{let{data:t,error:n}=await L.rpc(`rpc_claim_purchasing_workflow`,{p_case_id:e});if(n)throw n;return t},Pa=async({stepId:e,action:t=`APPROVE`,signatureBase64:n=null,payload:r={}})=>{let{data:i,error:a}=await L.rpc(`rpc_advance_or_sign_workflow_step`,{p_step_id:e,p_action:t,p_signature_base64:n||null,p_payload:r||{}});if(a)throw a;return i},Fa=async({step:e,wfCase:t=null,confirmedRoles:n=[`ALL_PAPER_SIGNERS`],confirmedSignerNames:r=[],files:i=[],note:a=``,uploaderSignatureMeta:o=null,roleMetaMap:s={},replaceDigital:c=!0,systemSettings:l=null,extraPayload:u={}})=>{let d=l||await we(),f=Number(d?.max_scan_file_mb||15),p=(Number.isFinite(f)&&f>0?f:15)*1024*1024;for(let e of i||[])if(e?.size&&e.size>p)throw Error(`Tệp "${e.name||`scan`}" vượt quá dung lượng tối đa ${f} MB theo cấu hình Quản trị hệ thống.`);let m=Array.from(new Set((r&&r.length>0?r:(n||[]).map(e=>s?.[e]?.assigneeName||s?.[e]?.label||e)).map(e=>String(e||``).trim()).filter(e=>e&&e!==`ALL_PAPER_SIGNERS`))),h=e?.doc_code||t?.case_code||`WF_${e?.id?.slice(0,8)||`STEP`}`,g=Li(t?.drive_folder_code||t?.case_code||h),_=`0${Math.min(Math.max(Number(e?.step_order||1),1),9)}_Ho_so_buoc`,v=await Ri(i,_),y=o?.signature_base64?await Bi(g,{docCode:h,docTitle:`${e?.step_name||e?.step_title||`Hồ sơ quy trình`} (${h})`,confirmedRoles:n,roleMetaMap:s,uploaderName:o.signer_name||``,uploaderTitle:o.signer_title||``,uploaderSignatureBase64:o.signature_base64,note:a,filePrefix:_,integrityDocCode:e?.integrity_doc_code||t?.integrity_doc_code||null,systemSettings:d},v):await zi(g,v),b=y?.files||[];if(b.length===0)throw Error(`Không tải được tệp bản scan lên Google Drive hoặc Supabase Storage.`);let x=b.map(e=>({...e,url:e.drive_url,confirmed_roles:n,confirmed_signer_names:m,note:a||null,uploader:o||null})),S=x[0]?.drive_url||y?.folder_url||e?.document_url||null,{data:C,error:w}=await L.rpc(`rpc_confirm_workflow_step_scan`,{p_step_id:e.id,p_scanned_docs:x,p_document_url:S,p_confirmed_signers:m,p_note:a||null,p_replace_digital:!!c,p_extra_payload:u&&typeof u==`object`?u:{}});if(w)throw w;return y?.integrity_doc_code&&y?.sha256_hash&&await Ci({docCode:y.integrity_doc_code,sha256Hash:y.sha256_hash,sourceType:`WORKFLOW_SCAN`,caseId:t?.id||e?.case_id||null,stepId:e.id,fileName:y.merged_file_name||b[0]?.file_name,fileUrl:S,metadata:{case_code:t?.case_code||null,step_code:e?.step_code||null,confirmed_signers:m}}),{...C,uploaded_files:b,document_url:S,integrity_doc_code:y?.integrity_doc_code||null,sha256_hash:y?.sha256_hash||null,storage_backend:y?.storage_backend||b[0]?.storage_backend||null,drive_error:y?.drive_error||null}},Ia=async({stepId:e,reason:t})=>{let n=String(t||``).trim();if(!n)throw Error(`Vui lòng nhập lý do từ chối bản scan.`);let{data:r,error:i}=await L.rpc(`rpc_return_workflow_step_scan`,{p_step_id:e,p_reason:n});if(i)throw i;return r},La=async({wfCase:e,step:t=null,invoiceFile:n,signerName:r=``,signerTitle:i=``,signatureBase64:a=``,placement:o={pageIndex:0,xRatio:.64,yRatio:.78,widthRatio:.24,heightRatio:.1},note:s=``})=>{if(!e?.id)throw Error(`Thiếu thông tin hồ sơ mua sắm để đính kèm hóa đơn.`);let c=t?.doc_code||e.case_code||`INV_${e.id.slice(0,8)}`,l=Li(e?.drive_folder_code||e.case_code||c),u=n&&typeof n.base64==`string`&&n.file_name?n:await R(n),d=await Si(t?.integrity_doc_code||e?.integrity_doc_code||null),f=await xe({docCode:c,docTitle:`${e.title||`Hồ sơ mua sắm`} (${e.case_code||c})`,signerName:r,signerTitle:i,signatureBase64:a,invoiceFile:u,placement:o,note:s,integrityDocCode:d.docCode,docCodePrefix:d.docCodePrefix,qrPosition:d.qrPosition,orgPdfFooter:d.orgPdfFooter,verifyBaseUrl:d.verifyBaseUrl});f.file_name=`05_Hoa_don_${f.file_name}`;let p=await zi(l,[f]),m=p?.files||[];if(m.length===0)throw Error(`Không tải được tệp hóa đơn đã ký lên Google Drive hoặc Supabase Storage.`);let h=m.map(e=>({...e,url:e.drive_url})),g=h[0]?.drive_url||p?.folder_url||null,{data:_,error:v}=await L.rpc(`rpc_attach_workflow_invoice_docs`,{p_case_id:e.id,p_step_id:t?.id||null,p_invoice_docs:h,p_signed_invoice_url:g,p_document_note:s||null});if(v)throw v;return f.doc_code&&f.sha256_hash&&await Ci({docCode:f.doc_code,sha256Hash:f.sha256_hash,sourceType:`WORKFLOW_INVOICE`,caseId:e.id,stepId:t?.id||null,fileName:f.file_name,fileUrl:g,metadata:{case_code:e.case_code}}),{..._,uploaded_files:m,signed_invoice_url:g,integrity_doc_code:f.doc_code||null,sha256_hash:f.sha256_hash||null,storage_backend:p?.storage_backend||m[0]?.storage_backend||null,drive_error:p?.drive_error||null}},Ra=async({stepId:e,reviewStatus:t=`VALID`,decisionNote:n=null})=>{let{data:r,error:i}=await L.rpc(`rpc_review_workflow_invoice`,{p_step_id:e,p_review_status:t,p_decision_note:n||null});if(i)throw i;return r},za=async({caseId:e,boardResolutionNo:t})=>{let{data:n,error:r}=await L.rpc(`rpc_enter_board_resolution`,{p_case_id:e,p_board_resolution_no:t});if(r)throw r;return n},Ba=async({targetType:e=`WORKFLOW_CASE`,targetId:t,docNumber:n,notes:r=null})=>{let{data:i,error:a}=await L.rpc(`rpc_assign_official_doc_number`,{p_target_type:e,p_target_id:t,p_doc_number:n,p_notes:r||null});if(a)throw a;return i},Va=async(e=null)=>{let{data:t,error:n}=await L.rpc(`rpc_mark_notifications_read`,{p_ids:e||null});try{await L.rpc(`rpc_mark_app_notifications_read`,{p_notification_ids:e||null})}catch{}if(n)throw n;return t},Ha=async e=>{let{data:t,error:n}=await L.rpc(`rpc_admin_delete_workflow_case`,{p_case_id:e});if(n)throw n;return t},Ua=async(e,t=!0)=>{let{data:n,error:r}=await L.rpc(`rpc_admin_delete_asset`,{p_asset_id:e,p_force:!!t});if(r)throw r;return n},Wa=async e=>{let{data:t,error:n}=await L.rpc(`rpc_admin_delete_transaction`,{p_transaction_id:e});if(n)throw n;return t},Ga=async e=>{let{data:t,error:n}=await L.rpc(`rpc_admin_delete_maintenance_ticket`,{p_ticket_id:e});if(n)throw n;return t},Ka=async e=>{let{data:t,error:n}=await L.rpc(`rpc_admin_delete_stocktake`,{p_stocktake_id:e});if(n)throw n;return t},qa=(e,t,n={},r=null,i=null,a=null)=>{if(!e||!t)return{canAct:!1,isDirectorStep:!1,activeDelegation:null,requiredRoleLabels:[],roleMetaMap:{},canScanConfirm:!1,scanBlockReason:null,hasPartialDigitalSignatures:!1};let o=n.departments||[],s=new Map(o.map(e=>[e.id,e])),c=n.profiles||[],l=new Map(c.map(e=>[e.id,e])),u=t.step_code||``,d=t.step_name||t.step_title||u||`Xác nhận bước`,f=e.requesting_department_id||e.requester_dept_id||null,p=e.target_asset_id&&(n.assets||[]).find(t=>t.id===e.target_asset_id)||null,m=e.category_id||p?.category_id||(Array.isArray(e.asset_workflow_case_items)?e.asset_workflow_case_items[0]?.category_id:null)||null,h=m&&(n.categories||[]).find(e=>e.id===m)||null,g=[`ALLOCATION_REQUEST`,`PURCHASE`].includes(String(e.workflow_type||``).toUpperCase()),_=e.managing_department_id||e.managing_dept_id||t.assignee_department_id||(g?null:(h&&!h.is_system_root?h.managing_dept_id:null)||p?.managing_department_id||null),y=e.created_by||e.requester_id||null,b=E(i),x=[`admin`,`asset_manager`].includes(b),S=ee(i),C=b===`general_director`,w=j.includes(b)||v(i),T=!!(i?.department_id&&_&&i.department_id===_&&[`asset_manager`,`manager`,`clerk`].includes(b)),D=_?s.get(_)?.manager_id:null,O=f?s.get(f)?.manager_id:null,k=e.from_department_id?s.get(e.from_department_id)?.manager_id:null,A=e.to_department_id?s.get(e.to_department_id)?.manager_id:null,M=[`DIRECTOR_APPROVAL`,`TRANSFER_DECISION`,`COUNCIL_DECISION_M05`,`LIQUIDATION_DECISION_M07`,`DIRECTOR_TOOL_DISPOSAL_APPROVAL`,`DIRECTOR_LOSS_DECISION`].includes(u),P=[`ACTIVE`,`IN_PROGRESS`].includes(t.status),F=!1,I=!1,L=null;if(P&&r)if(M)F=C||b===`admin`,F&&!C&&b===`admin`&&(I=!0,L=c.find(e=>E(e)===`general_director`)?.full_name||`Tổng Giám đốc`);else if(u===`DEPT_MANAGER_REVIEW`)F=O===r||x,F&&O!==r&&x&&(I=!0,L=O&&l.get(O)?.full_name||`Trưởng đơn vị đề xuất`);else if(u===`MANAGING_DEPT_REVIEW`||u===`ALLOCATION_DEPT_REVIEW`||u===`TECHNICAL_INSPECTION`){let n=u===`TECHNICAL_INSPECTION`?e.adjusting_unit_id||t.assignee_department_id||_:u===`ALLOCATION_DEPT_REVIEW`?t.assignee_department_id||_||f:t.assignee_department_id||_,i=n?s.get(n)?.manager_id:null;F=i===r||x,F&&i!==r&&!T&&x&&(I=!0,L=i&&l.get(i)?.full_name||`Trưởng ĐVQL danh mục`)}else if(u===`MAINT_ASSIGNMENT`)F=D===r||T||x;else if(u===`MAINT_EXECUTION`)F=x||T||D===r||t.assignee_user_id===r||e.responsible_user_id===r||y===r||p?.current_holder_id===r;else if(u===`MAINT_COMPLETION`)F=x||T||D===r||t.assignee_user_id===r||e.responsible_user_id===r;else if(u===`RECALL_HANDOVER`)F=x||T||D===r||y===r||p?.current_holder_id===r;else if(u===`ALLOCATION_HANDOVER`||u===`TRANSFER_HANDOVER`||u===`POST_REPAIR_HANDOVER`)F=x||y===r||e.from_holder_id===r||e.to_holder_id===r||e.intended_recipient_id===r||O===r||k===r||A===r||D===r;else if(u===`PURCHASE_EXECUTION`){let t=a||n?.systemSettings||null,o=e.assigned_purchasing_dept_id||t?.default_purchasing_dept_id||null,c=o&&s.get(o)||null,l=!!(c&&i?.department_id===c.id),u=!!(c&&c.manager_id===r);F=e.assigned_buyer_id===r||!e.assigned_buyer_id&&l||u||x}else if(u===`INVOICE_ACCOUNTING_REVIEW`||u===`ACCOUNTING_COST_REVIEW`)F=x||w;else if(u===`PURCHASE_ACCEPTANCE`)F=x||y===r||e.intended_recipient_id===r||e.assigned_buyer_id===r||O===r||D===r;else if(u===`COUNCIL_MINUTES_M06`){let n=t.signatures&&typeof t.signatures==`object`?t.signatures:{};F=(Array.isArray(e.council_members)?e.council_members:[]).some(e=>e.user_id===r)&&!n[r]||x}else F=u===`REGISTER_WRITE_DOWN`?x||w:x||y===r||[`manager`,`general_director`,`director`,`admin`].includes(b);let R=()=>{if(t.assignee_user_id&&l.get(t.assignee_user_id)?.full_name)return l.get(t.assignee_user_id).full_name;if(u===`DEPT_MANAGER_REVIEW`&&O&&l.get(O)?.full_name)return l.get(O).full_name;if((u===`MANAGING_DEPT_REVIEW`||u===`ALLOCATION_DEPT_REVIEW`||u===`MAINT_ASSIGNMENT`||u===`MAINT_COMPLETION`)&&D&&l.get(D)?.full_name)return l.get(D).full_name;if(M)return c.find(e=>E(e)===`general_director`)?.full_name||`Tổng Giám đốc`;if(u===`PURCHASE_EXECUTION`){if(e.assigned_buyer_id)return l.get(e.assigned_buyer_id)?.full_name||`Người mua hàng`;let t=a||n?.systemSettings||null,r=e.assigned_purchasing_dept_id||t?.default_purchasing_dept_id||null;return r&&s.get(r)?.name?s.get(r).name:`Phòng thực hiện mua hàng`}return i?.full_name||`Người phụ trách bước`},z={},B=[];u===`COUNCIL_MINUTES_M06`&&Array.isArray(e.council_members)?e.council_members.forEach(e=>{e?.user_id&&(B.push(e.user_id),z[e.user_id]={roleKey:e.user_id,label:e.role_label||`Thành viên Hội đồng`,short:e.role_label||`HĐTL`,assigneeName:e.full_name||`Thành viên`})}):Array.isArray(t.required_signers)&&t.required_signers.length>0?t.required_signers.forEach(e=>{let t=e.role||`ACTOR`;B.push(t),z[t]={roleKey:t,label:e.label||t,short:e.label||t,assigneeName:e.label||t}}):(B.push(M?`DIRECTOR`:`ACTOR`),z[B[0]]={roleKey:B[0],label:M?`Tổng Giám đốc phê duyệt`:d,short:M?`TGĐ`:`Xác nhận`,assigneeName:R(),isProxyForUser:I,proxyForName:L});let te=b===`admin`,ne=Array.isArray(t.required_signers)?t.required_signers.map(e=>e?.user_id).filter(Boolean):[],re=u===`COUNCIL_MINUTES_M06`&&Array.isArray(e.council_members)?e.council_members.map(e=>e?.user_id).filter(Boolean):[],V=[`ALLOCATION_HANDOVER`,`PURCHASE_ACCEPTANCE`,`TRANSFER_HANDOVER`,`POST_REPAIR_HANDOVER`,`RECALL_HANDOVER`].includes(u),ie=!!(r&&(F||t.assignee_user_id===r||ne.includes(r)||re.includes(r)||u===`DEPT_MANAGER_REVIEW`&&O===r||[`MANAGING_DEPT_REVIEW`,`ALLOCATION_DEPT_REVIEW`].includes(u)&&(D===r||T)||V&&(y===r||e.intended_recipient_id===r||e.from_holder_id===r||e.to_holder_id===r||e.assigned_buyer_id===r||O===r||k===r||A===r||D===r))),H=a||n?.systemSettings||null,ae=N({step:t,wfCase:e,plan:{canAct:F,isRequiredSigner:ie},systemSettings:H,isAssetManager:x,isDocumentClerk:S,isDirector:C,isAdmin:te,isRequiredSigner:ie});return{canAct:F,isDirectorStep:M,isDocumentClerk:S,isRequiredSigner:ie,isProxyStep:I,proxyForName:L,activeDelegation:null,requiredRoleLabels:B,roleMetaMap:z,canScanConfirm:ae.allowed,scanBlockReason:ae.reason,hasPartialDigitalSignatures:ae.hasPartialDigitalSignatures}},Ja=async({locationId:e,targetLocationId:t=null})=>{let{data:n,error:r}=await L.rpc(`rpc_deactivate_location`,{p_location_id:e,p_target_location_id:t||null});if(r)throw r;return n},Ya=async({caseId:e,items:t})=>{let{data:n,error:r}=await L.rpc(`rpc_update_workflow_case_item_definitions`,{p_case_id:e,p_items:t||[]});if(r)throw r;return n},Xa=async({organizationId:e,taxCode:t})=>{let{data:n,error:r}=await L.rpc(`rpc_update_organization_tax_code`,{p_organization_id:e,p_tax_code:t||null});if(r)throw r;return n},Za={getId:he,getCode:_e,getLabel:ue,getMeta:oe,getSearchText:pe,getIndentDepth:fe},Qa=({locations:e=[],departments:t=null,predicate:n=null,...r})=>(0,U.jsx)(me,{options:(0,Ee.useMemo)(()=>ve(e,n,t),[e,n,t]),...Za,...r}),$a=({departments:e=[],predicate:t=null,...n})=>(0,U.jsx)(me,{options:(0,Ee.useMemo)(()=>se(e,t),[e,t]),...Za,...n}),eo=({profiles:e=[],departments:t=[],predicate:n=null,...r})=>(0,U.jsx)(me,{options:(0,Ee.useMemo)(()=>le(e,t,n),[e,t,n]),...Za,...r}),to=({itemDefs:e=[],categories:t=[],predicate:n=null,...r})=>(0,U.jsx)(me,{options:(0,Ee.useMemo)(()=>de(e,t,n),[e,t,n]),...Za,...r}),no=({organizations:e=[],predicate:t=null,...n})=>(0,U.jsx)(me,{options:(0,Ee.useMemo)(()=>ce(e,t),[e,t]),...Za,...n}),ro=({assets:e=[],defMap:t=null,locMap:n=null,predicate:r=null,...i})=>(0,U.jsx)(me,{options:(0,Ee.useMemo)(()=>ge(e,t,n,r),[e,t,n,r]),...Za,...i});export{$i as $,Tt as $t,ka as A,or as At,Ci as B,xi as Bt,sa as C,xn as Ct,ja as D,gi as Dt,ra as E,Qt as Et,Ei as F,br as Ft,Wi as G,Ot as Gt,Qi as H,un as Ht,ta as I,dr as It,Zi as J,Ft as Jt,oa as K,K as Kt,Xi as L,pi as Lt,Oa as M,yi as Mt,Yi as N,bi as Nt,Ja as O,tn as Ot,qi as P,vi as Pt,zi as Q,Dt as Qt,Va as R,Sr as Rt,qa as S,_i as St,Fa as T,Xt as Tt,Ia as U,Vn as Ut,ca as V,vr as Vt,Ra as W,Hn as Wt,Xa as X,Nt as Xt,ea as Y,jt as Yt,Ya as Z,At as Zt,Li as _,We as _n,X as _t,no as a,ct as an,Rt as at,Mi as b,Ht as bt,Ua as c,rt as cn,Vt as ct,Wa as d,nt as dn,Xn as dt,Et as en,La as et,Ha as f,et as fn,nr as ft,Aa as g,Ue as gn,Qn as gt,Ma as h,Ve as hn,Hr as ht,Qa as i,lt as in,zt as it,Ea as j,Ur as jt,za as k,ir as kt,Ga as l,Ke as ln,qr as lt,Ba as m,Ge as mn,Vr as mt,$a as n,ft as nn,hi as nt,eo as o,st as on,Bt as ot,Pa as p,$e as pn,Br as pt,ia as q,Lt as qt,to as r,ut as rn,Ar as rt,Ta as s,it as sn,kr as st,ro as t,yt as tn,wi as tt,Ka as u,tt as un,Kr as ut,Na as v,Z as vt,aa as w,Zt as wt,ji as x,Ut as xt,na as y,Wt as yt,Ri as z,pr as zt};