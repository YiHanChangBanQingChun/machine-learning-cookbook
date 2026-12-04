(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))r(a);new MutationObserver(a=>{for(const i of a)if(i.type==="childList")for(const l of i.addedNodes)l.tagName==="LINK"&&l.rel==="modulepreload"&&r(l)}).observe(document,{childList:!0,subtree:!0});function n(a){const i={};return a.integrity&&(i.integrity=a.integrity),a.referrerPolicy&&(i.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?i.credentials="include":a.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function r(a){if(a.ep)return;a.ep=!0;const i=n(a);fetch(a.href,i)}})();function Yo(e){const t=Object.create(null);for(const n of e.split(","))t[n]=1;return n=>n in t}const g0={},Kr=[],zn=()=>{},Dh=()=>!1,Xs=e=>e.charCodeAt(0)===111&&e.charCodeAt(1)===110&&(e.charCodeAt(2)>122||e.charCodeAt(2)<97),Ys=e=>e.startsWith("onUpdate:"),O0=Object.assign,Zo=(e,t)=>{const n=e.indexOf(t);n>-1&&e.splice(n,1)},od=Object.prototype.hasOwnProperty,a0=(e,t)=>od.call(e,t),Ie=Array.isArray,wr=e=>Aa(e)==="[object Map]",Ms=e=>Aa(e)==="[object Set]",f2=e=>Aa(e)==="[object Date]",We=e=>typeof e=="function",A0=e=>typeof e=="string",En=e=>typeof e=="symbol",m0=e=>e!==null&&typeof e=="object",Mh=e=>(m0(e)||We(e))&&We(e.then)&&We(e.catch),zh=Object.prototype.toString,Aa=e=>zh.call(e),ld=e=>Aa(e).slice(8,-1),Eh=e=>Aa(e)==="[object Object]",Jo=e=>A0(e)&&e!=="NaN"&&e[0]!=="-"&&""+parseInt(e,10)===e,Va=Yo(",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"),cd=1e4,Zs=e=>{let t=Object.create(null),n=0;return(r=>{const a=t[r];return a!==void 0?a:(++n>cd&&(t=Object.create(null),n=1),t[r]=e(r))})},hd=/-\w/g,Mt=Zs(e=>e.replace(hd,t=>t.slice(1).toUpperCase())),fd=/\B([A-Z])/g,Jr=Zs(e=>e.replace(fd,"-$1").toLowerCase()),Js=Zs(e=>e.charAt(0).toUpperCase()+e.slice(1)),_1=Zs(e=>e?`on${Js(e)}`:""),Tn=(e,t)=>!Object.is(e,t),ks=(e,...t)=>{for(let n=0;n<e.length;n++)e[n](...t)},Nh=(e,t,n,r=!1)=>{Object.defineProperty(e,t,{configurable:!0,enumerable:!1,writable:r,value:n})},Qo=e=>{const t=parseFloat(e);return isNaN(t)?e:t},md=e=>{const t=A0(e)?Number(e):NaN;return isNaN(t)?e:t};let m2;const Qs=()=>m2||(m2=typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:typeof global<"u"?global:{});function eu(e){if(Ie(e)){const t={};for(let n=0;n<e.length;n++){const r=e[n],a=A0(r)?gd(r):eu(r);if(a)for(const i in a)t[i]=a[i]}return t}else if(A0(e)||m0(e))return e}const dd=/;(?![^(]*\))/g,pd=/:([^]+)/,bd=/"(?:[^"\\]|\\[^])*"|'(?:[^'\\]|\\[^])*'|\\[^]|\/\*[^]*?\*\//g;function gd(e){const t={};return e.replace(bd,n=>n.startsWith("/*")?"":n).split(dd).forEach(n=>{if(n){const r=n.split(pd);r.length>1&&(t[r[0].trim()]=r[1].trim())}}),t}function ma(e){let t="";if(A0(e))t=e;else if(Ie(e))for(let n=0;n<e.length;n++){const r=ma(e[n]);r&&(t+=r+" ")}else if(m0(e))for(const n in e)e[n]&&(t+=n+" ");return t.trim()}const $d="itemscope,allowfullscreen,disablepictureinpicture,disableremoteplayback,formnovalidate,ismap,nomodule,novalidate,playsinline,readonly",xd=Yo($d);function Bh(e){return!!e||e===""}function yd(e,t,n){if(e.length!==t.length)return!1;let r=!0;for(let a=0;r&&a<e.length;a++)r=tu(e[a],t[a],n);return r}function d2(e,t,n){if(e.size!==t.size)return!1;const r=Array.from(t),a=new Uint8Array(r.length);for(const i of e){let l=-1;for(let c=0;c<r.length;c++)if(!a[c]&&tu(i,r[c],n)){l=c;break}if(l<0)return!1;a[l]=1}return!0}function vd(e,t,n){let r=wr(e),a=wr(t);if(r||a||(r=Ms(e),a=Ms(t),r||a))return r&&a?d2(e,t,n):!1;const i=Object.keys(e).length,l=Object.keys(t).length;if(i!==l)return!1;for(const c in e){const h=a0(e,c),m=a0(t,c);if(h&&!m||!h&&m||!tu(e[c],t[c],n))return!1}return b2(e)===b2(t)}function p2(e,t,n,r){n||(n=[new Map,new Map]);const[a,i]=n;if(a.has(e)||i.has(t))return a.get(e)===t&&i.get(t)===e;a.set(e,t),i.set(t,e);const l=r(e,t,n);return a.delete(e),i.delete(t),l}function tu(e,t,n){if(e===t)return!0;let r=f2(e),a=f2(t);return r||a?r&&a?e.getTime()===t.getTime():!1:(r=En(e),a=En(t),r||a?e===t:(r=Ie(e),a=Ie(t),r||a?r&&a?p2(e,t,n,yd):!1:(r=m0(e),a=m0(t),r||a?!r||!a?!1:p2(e,t,n,vd):String(e)===String(t))))}function b2(e){return Object.getPrototypeOf(e)===null&&e[Symbol.toPrimitive]==null&&typeof e.toString!="function"&&typeof e.valueOf!="function"?Aa(e):String(e)}const qh=e=>!!(e&&e.__v_isRef===!0),Pt=e=>A0(e)?e:e==null?"":Ie(e)||m0(e)&&(e.toString===zh||!We(e.toString))?qh(e)?Pt(e.value):JSON.stringify(e,Fh,2):String(e),Fh=(e,t)=>qh(t)?Fh(e,t.value):wr(t)?{[`Map(${t.size})`]:[...t.entries()].reduce((n,[r,a],i)=>(n[w1(r,i)+" =>"]=a,n),{})}:Ms(t)?{[`Set(${t.size})`]:[...t.values()].map(n=>w1(n))}:En(t)?w1(t):m0(t)&&!Ie(t)&&!Eh(t)?String(t):t,w1=(e,t="")=>{var n;return En(e)?`Symbol(${(n=e.description)!=null?n:t})`:e};let X0;class Rh{constructor(t=!1){this.detached=t,this._active=!0,this._on=0,this.effects=[],this.cleanups=[],this._isPaused=!1,this._warnOnRun=!0,this.__v_skip=!0,!t&&X0&&(X0.active?(this.parent=X0,this.index=(X0.scopes||(X0.scopes=[])).push(this)-1):(this._active=!1,this._warnOnRun=!1))}get active(){return this._active}pause(){if(this._active){this._isPaused=!0;let t,n;if(this.scopes){const r=this.scopes.slice();for(t=0,n=r.length;t<n;t++)r[t].pause()}for(t=0,n=this.effects.length;t<n;t++)this.effects[t].pause()}}resume(){if(this._active&&this._isPaused){this._isPaused=!1;let t,n;if(this.scopes){const a=this.scopes.slice();for(t=0,n=a.length;t<n;t++)a[t].resume()}const r=this.effects.slice();for(t=0,n=r.length;t<n;t++)r[t].resume()}}run(t){if(this._active){const n=X0;try{return X0=this,t()}finally{X0=n}}}on(){++this._on===1&&(this.prevScope=X0,X0=this)}off(){if(this._on>0&&--this._on===0){if(X0===this)X0=this.prevScope;else{let t=X0;for(;t;){if(t.prevScope===this){t.prevScope=this.prevScope;break}t=t.prevScope}}this.prevScope=void 0}}stop(t){if(this._active){this._active=!1;let n,r;for(n=0,r=this.effects.length;n<r;n++)this.effects[n].stop();for(this.effects.length=0,n=0,r=this.cleanups.length;n<r;n++)this.cleanups[n]();if(this.cleanups.length=0,this.scopes){const a=this.scopes.slice();for(n=0,r=a.length;n<r;n++)a[n].stop(!0);this.scopes.length=0}if(!this.detached&&this.parent&&!t){const a=this.parent.scopes.pop();a&&a!==this&&(this.parent.scopes[this.index]=a,a.index=this.index)}this.parent=void 0}}}function Lh(){return X0}function _d(e,t=!1){X0&&(X0.active?X0.cleanups.push(e):e())}let x0;const k1=new WeakSet;class Ih{constructor(t){this.fn=t,this.deps=void 0,this.depsTail=void 0,this.flags=5,this.next=void 0,this.cleanup=void 0,this.scheduler=void 0,X0&&(X0.active?X0.effects.push(this):this.flags&=-2)}pause(){this.flags|=64}resume(){this.flags&64&&(this.flags&=-65,k1.has(this)&&(k1.delete(this),this.trigger()))}notify(){this.flags&2&&!(this.flags&32)||this.flags&8||Oh(this)}run(){if(!(this.flags&1))return this.fn();this.flags|=2,g2(this),Hh(this);const t=x0,n=hn;x0=this,hn=!0;try{return this.fn()}finally{jh(this),x0=t,hn=n,this.flags&=-3}}stop(){if(this.flags&1){for(let t=this.deps;t;t=t.nextDep)nl(t);this.deps=this.depsTail=void 0,g2(this),this.onStop&&this.onStop(),this.flags&=-2}}trigger(){this.flags&64?k1.add(this):this.scheduler?this.scheduler():this.runIfDirty()}runIfDirty(){fo(this)&&this.run()}get dirty(){return fo(this)}}let Ph=0,Wa,Ua;function Oh(e,t=!1){if(e.flags|=8,t){e.next=Ua,Ua=e;return}e.next=Wa,Wa=e}function el(){Ph++}function tl(){if(--Ph>0)return;if(Ua){let t=Ua;for(Ua=void 0;t;){const n=t.next;t.next=void 0,t.flags&=-9,t=n}}let e;for(;Wa;){let t=Wa;for(Wa=void 0;t;){const n=t.next;if(t.next=void 0,t.flags&=-9,t.flags&1)try{t.trigger()}catch(r){e||(e=r)}t=n}}if(e)throw e}function Hh(e){for(let t=e.deps;t;t=t.nextDep)t.version=-1,t.prevActiveLink=t.dep.activeLink,t.dep.activeLink=t}function jh(e){let t,n=e.depsTail,r=n;for(;r;){const a=r.prevDep;r.version===-1?(r===n&&(n=a),nl(r),wd(r)):t=r,r.dep.activeLink=r.prevActiveLink,r.prevActiveLink=void 0,r=a}e.deps=t,e.depsTail=n}function fo(e){for(let t=e.deps;t;t=t.nextDep)if(t.dep.version!==t.version||t.dep.computed&&(Gh(t.dep.computed)||t.dep.version!==t.version))return!0;return!!e._dirty}function Gh(e){if(e.flags&4&&!(e.flags&16)||(e.flags&=-17,e.globalVersion===ri)||(e.globalVersion=ri,!e.isSSR&&e.flags&128&&(!e.deps&&!e._dirty||!fo(e))))return;e.flags|=2;const t=e.dep,n=x0,r=hn;x0=e,hn=!0;try{Hh(e);const a=e.fn(e._value);(t.version===0||Tn(a,e._value))&&(e.flags|=128,e._value=a,t.version++)}catch(a){throw t.version++,a}finally{x0=n,hn=r,jh(e),e.flags&=-3}}function nl(e,t=!1){const{dep:n,prevSub:r,nextSub:a}=e;if(r&&(r.nextSub=a,e.prevSub=void 0),a&&(a.prevSub=r,e.nextSub=void 0),n.subs===e&&(n.subs=r,!r&&n.computed)){n.computed.flags&=-5;for(let i=n.computed.deps;i;i=i.nextDep)nl(i,!0)}!t&&!--n.sc&&n.map&&n.map.delete(n.key)}function wd(e){const{prevDep:t,nextDep:n}=e;t&&(t.nextDep=n,e.prevDep=void 0),n&&(n.prevDep=t,e.nextDep=void 0)}let hn=!0;const Vh=[];function Nn(){Vh.push(hn),hn=!1}function Bn(){const e=Vh.pop();hn=e===void 0?!0:e}function g2(e){const{cleanup:t}=e;if(e.cleanup=void 0,t){const n=x0;x0=void 0;try{t()}finally{x0=n}}}let ri=0;class kd{constructor(t,n){this.sub=t,this.dep=n,this.version=n.version,this.nextDep=this.prevDep=this.nextSub=this.prevSub=this.prevActiveLink=void 0}}class rl{constructor(t){this.computed=t,this.version=0,this.activeLink=void 0,this.subs=void 0,this.map=void 0,this.key=void 0,this.sc=0,this.__v_skip=!0}track(t){if(!x0||!hn||x0===this.computed)return;let n=this.activeLink;if(n===void 0||n.sub!==x0)n=this.activeLink=new kd(x0,this),x0.deps?(n.prevDep=x0.depsTail,x0.depsTail.nextDep=n,x0.depsTail=n):x0.deps=x0.depsTail=n,Wh(n);else if(n.version===-1&&(n.version=this.version,n.nextDep)){const r=n.nextDep;r.prevDep=n.prevDep,n.prevDep&&(n.prevDep.nextDep=r),n.prevDep=x0.depsTail,n.nextDep=void 0,x0.depsTail.nextDep=n,x0.depsTail=n,x0.deps===n&&(x0.deps=r)}return n}trigger(t){this.version++,ri++,this.notify(t)}notify(t){el();try{for(let n=this.subs;n;n=n.prevSub)n.sub.notify()&&n.sub.dep.notify()}finally{tl()}}}function Wh(e){if(e.dep.sc++,e.sub.flags&4){const t=e.dep.computed;if(t&&!e.dep.subs){t.flags|=20;for(let r=t.deps;r;r=r.nextDep)Wh(r)}const n=e.dep.subs;n!==e&&(e.prevSub=n,n&&(n.nextSub=e)),e.dep.subs=e}}const mo=new WeakMap,Xr=Symbol(""),po=Symbol(""),ga=Symbol("");function ht(e,t,n){if(hn&&x0){let r=mo.get(e);r||mo.set(e,r=new Map);let a=r.get(n);a||(r.set(n,a=new rl),a.map=r,a.key=n),a.track()}}function Qn(e,t,n,r,a,i){const l=mo.get(e);if(!l){ri++;return}const c=h=>{h&&h.trigger()};if(el(),t==="clear")l.forEach(c);else{const h=Ie(e),m=h&&Jo(n);if(h&&n==="length"){const p=Number(r);l.forEach(($,_)=>{(_==="length"||_===ga||!En(_)&&_>=p)&&c($)})}else switch((n!==void 0||l.has(void 0))&&c(l.get(n)),m&&c(l.get(ga)),t){case"add":h?m&&c(l.get("length")):(c(l.get(Xr)),wr(e)&&c(l.get(po)));break;case"delete":h||(c(l.get(Xr)),wr(e)&&c(l.get(po)));break;case"set":wr(e)&&c(l.get(Xr));break}}tl()}function ua(e){const t=r0(e);return t===e||(ht(t,"iterate",ga),Gt(e))?t:dn(e)?nr(e)?t.map(n=>Ar(Wt(n))):t.map(Ar):t.map(Wt)}function nu(e){return ht(e=r0(e),"iterate",ga),e}const Sd=e=>Ar(Wt(e));function Yn(e){return dn(e)?nr(e)?Sd:Ar:Wt}const Ad={__proto__:null,[Symbol.iterator](){return S1(this,Symbol.iterator,Yn(this))},concat(...e){return ua(this).concat(...e.map(t=>Ie(t)?ua(t):t))},entries(){const e=Yn(this);return S1(this,"entries",t=>(t[1]=e(t[1]),t))},every(e,t){return Vn(this,"every",e,t,void 0,arguments)},filter(e,t){return Vn(this,"filter",e,t,n=>n.map(Yn(this)),arguments)},find(e,t){return Vn(this,"find",e,t,n=>Yn(this)(n),arguments)},findIndex(e,t){return Vn(this,"findIndex",e,t,void 0,arguments)},findLast(e,t){return Vn(this,"findLast",e,t,n=>Yn(this)(n),arguments)},findLastIndex(e,t){return Vn(this,"findLastIndex",e,t,void 0,arguments)},forEach(e,t){return Vn(this,"forEach",e,t,void 0,arguments)},includes(...e){return A1(this,"includes",e)},indexOf(...e){return A1(this,"indexOf",e)},join(e){return ua(this).join(e)},lastIndexOf(...e){return A1(this,"lastIndexOf",e)},map(e,t){return Vn(this,"map",e,t,void 0,arguments)},pop(){return Ra(this,"pop")},push(...e){return Ra(this,"push",e)},reduce(e,...t){return x2(this,"reduce",e,t)},reduceRight(e,...t){return x2(this,"reduceRight",e,t)},shift(){return Ra(this,"shift")},some(e,t){return Vn(this,"some",e,t,void 0,arguments)},splice(...e){return Ra(this,"splice",e)},toReversed(){return ua(this).toReversed()},toSorted(e){return ua(this).toSorted(e)},toSpliced(...e){return ua(this).toSpliced(...e)},unshift(...e){return Ra(this,"unshift",e)},values(){return S1(this,"values",Yn(this))}};function S1(e,t,n){const r=nu(e),a=r[t],i=a.call(r);if(r!==e&&!Gt(e)){if(i[Symbol.toStringTag]==="Array Iterator"){const l=Object.create(Object.getPrototypeOf(i));return l.next=()=>$2(i.next(),n),a!==Uh[t]&&Object.defineProperties(l,{return:{get(){const c=i.return;return typeof c=="function"?c.bind(i):c}},throw:{get(){const c=i.throw;return typeof c=="function"?c.bind(i):c}}}),l}i._next=i.next,i.next=()=>$2(i._next(),n)}return i}function $2(e,t){return e.done||(e.value=t(e.value)),e}const Uh=Array.prototype;function Vn(e,t,n,r,a,i){const l=nu(e),c=l!==e&&!Gt(e),h=l[t];if(h!==Uh[t]){const $=h.apply(e,i);return c?Wt($):$}let m=n;if(l!==e)if(c){const $=Yn(e);m=function(_,A){return n.call(this,$(_),A,e)}}else n.length>2&&(m=function($,_){return n.call(this,$,_,e)});const p=h.call(l,m,r);return c&&a?a(p):p}function x2(e,t,n,r){const a=nu(e),i=a!==e&&!Gt(e);let l=n,c=!1;if(a!==e)if(i){const m=Yn(e);c=r.length===0,l=function(p,$,_){return c&&(c=!1,p=m(p)),n.call(this,p,m($),_,e)}}else n.length>3&&(l=function(m,p,$){return n.call(this,m,p,$,e)});const h=a[t](l,...r);return c?Yn(e)(h):h}function A1(e,t,n){const r=r0(e);ht(r,"iterate",ga);const a=r[t](...n);return(a===-1||a===!1)&&sl(n[0])?(n[0]=r0(n[0]),r[t](...n)):a}function Ra(e,t,n=[]){Nn(),el();const r=r0(e)[t].apply(e,n);return tl(),Bn(),r}const Td=Yo("__proto__,__v_isRef,__isVue"),Kh=new Set(Object.getOwnPropertyNames(Symbol).filter(e=>e!=="arguments"&&e!=="caller").map(e=>Symbol[e]).filter(En));function Cd(e){En(e)||(e=String(e));const t=r0(this);return ht(t,"has",e),t.hasOwnProperty(e)}class Xh{constructor(t=!1,n=!1){this._isReadonly=t,this._isShallow=n}get(t,n,r){if(n==="__v_skip")return t.__v_skip;const a=this._isReadonly,i=this._isShallow;if(n==="__v_isReactive")return!a;if(n==="__v_isReadonly")return a;if(n==="__v_isShallow")return i;if(n==="__v_raw")return r===(a?i?Ld:Qh:i?Jh:Zh).get(t)||Object.getPrototypeOf(t)===Object.getPrototypeOf(r)?t:void 0;const l=Ie(t);if(!a){let h;if(l&&(h=Ad[n]))return h;if(n==="hasOwnProperty")return Cd}const c=Reflect.get(t,n,ft(t)?t:r);if((En(n)?Kh.has(n):Td(n))||(a||ht(t,"get",n),i))return c;if(ft(c)){const h=l&&Jo(n)?c:c.value;return a&&m0(h)?go(h):h}return m0(c)?a?go(c):_i(c):c}}class Yh extends Xh{constructor(t=!1){super(!1,t)}set(t,n,r,a){let i=t[n];const l=Ie(t)&&Jo(n);if(!this._isShallow){const m=dn(i);if(!Gt(r)&&!dn(r)&&(i=r0(i),r=r0(r)),!l&&ft(i)&&!ft(r))return m||(i.value=r),!0}const c=l?Number(n)<t.length:a0(t,n),h=Reflect.set(t,n,r,ft(t)?t:a);return t===r0(a)&&h&&(c?Tn(r,i)&&Qn(t,"set",n,r):Qn(t,"add",n,r)),h}deleteProperty(t,n){const r=a0(t,n);t[n];const a=Reflect.deleteProperty(t,n);return a&&r&&Qn(t,"delete",n,void 0),a}has(t,n){const r=Reflect.has(t,n);return(!En(n)||!Kh.has(n))&&ht(t,"has",n),r}ownKeys(t){return ht(t,"iterate",Ie(t)?"length":Xr),Reflect.ownKeys(t)}}class Dd extends Xh{constructor(t=!1){super(!0,t)}set(t,n){return!0}deleteProperty(t,n){return!0}}const Md=new Yh,zd=new Dd,Ed=new Yh(!0);const bo=e=>e,us=e=>Reflect.getPrototypeOf(e);function Nd(e,t,n){return function(...r){const a=this.__v_raw,i=r0(a),l=wr(i),c=e==="entries"||e===Symbol.iterator&&l,h=e==="keys"&&l,m=a[e](...r),p=n?bo:t?Ar:Wt;return!t&&ht(i,"iterate",h?po:Xr),O0(Object.create(m),{next(){const{value:$,done:_}=m.next();return _?{value:$,done:_}:{value:c?[p($[0]),p($[1])]:p($),done:_}}})}}function os(e){return function(...t){return e==="delete"?!1:e==="clear"?void 0:this}}function Bd(e,t){const n={get(a){const i=this.__v_raw,l=r0(i),c=r0(a);e||(Tn(a,c)&&ht(l,"get",a),ht(l,"get",c));const{has:h}=us(l),m=t?bo:e?Ar:Wt;if(h.call(l,a))return m(i.get(a));if(h.call(l,c))return m(i.get(c));i!==l&&i.get(a)},get size(){const a=this.__v_raw;return!e&&ht(r0(a),"iterate",Xr),a.size},has(a){const i=this.__v_raw,l=r0(i),c=r0(a);return e||(Tn(a,c)&&ht(l,"has",a),ht(l,"has",c)),a===c?i.has(a):i.has(a)||i.has(c)},forEach(a,i){const l=this,c=l.__v_raw,h=r0(c),m=t?bo:e?Ar:Wt;return!e&&ht(h,"iterate",Xr),c.forEach((p,$)=>a.call(i,m(p),m($),l))}};return O0(n,e?{add:os("add"),set:os("set"),delete:os("delete"),clear:os("clear")}:{add(a){const i=r0(this),l=us(i),c=r0(a),h=!t&&!Gt(a)&&!dn(a)?c:a;return l.has.call(i,h)||Tn(a,h)&&l.has.call(i,a)||Tn(c,h)&&l.has.call(i,c)||(i.add(h),Qn(i,"add",h,h)),this},set(a,i){!t&&!Gt(i)&&!dn(i)&&(i=r0(i));const l=r0(this),{has:c,get:h}=us(l);let m=c.call(l,a);m||(a=r0(a),m=c.call(l,a));const p=h.call(l,a);return l.set(a,i),m?Tn(i,p)&&Qn(l,"set",a,i):Qn(l,"add",a,i),this},delete(a){const i=r0(this),{has:l,get:c}=us(i);let h=l.call(i,a);h||(a=r0(a),h=l.call(i,a)),c&&c.call(i,a);const m=i.delete(a);return h&&Qn(i,"delete",a,void 0),m},clear(){const a=r0(this),i=a.size!==0,l=a.clear();return i&&Qn(a,"clear",void 0,void 0),l}}),["keys","values","entries",Symbol.iterator].forEach(a=>{n[a]=Nd(a,e,t)}),n}function al(e,t){const n=Bd(e,t);return(r,a,i)=>a==="__v_isReactive"?!e:a==="__v_isReadonly"?e:a==="__v_isShallow"?t:a==="__v_raw"?r:Reflect.get(a0(n,a)&&a in r?n:r,a,i)}const qd={get:al(!1,!1)},Fd={get:al(!1,!0)},Rd={get:al(!0,!1)};const Zh=new WeakMap,Jh=new WeakMap,Qh=new WeakMap,Ld=new WeakMap;function Id(e){switch(e){case"Object":case"Array":return 1;case"Map":case"Set":case"WeakMap":case"WeakSet":return 2;default:return 0}}function _i(e){return dn(e)?e:il(e,!1,Md,qd,Zh)}function ef(e){return il(e,!1,Ed,Fd,Jh)}function go(e){return il(e,!0,zd,Rd,Qh)}function il(e,t,n,r,a){if(!m0(e)||e.__v_raw&&!(t&&e.__v_isReactive)||e.__v_skip||!Object.isExtensible(e))return e;const i=a.get(e);if(i)return i;const l=Id(ld(e));if(l===0)return e;const c=new Proxy(e,l===2?r:n);return a.set(e,c),c}function nr(e){return dn(e)?nr(e.__v_raw):!!(e&&e.__v_isReactive)}function dn(e){return!!(e&&e.__v_isReadonly)}function Gt(e){return!!(e&&e.__v_isShallow)}function sl(e){return e?!!e.__v_raw:!1}function r0(e){const t=e&&e.__v_raw;return t?r0(t):e}function Pd(e){return!a0(e,"__v_skip")&&Object.isExtensible(e)&&Nh(e,"__v_skip",!0),e}const Wt=e=>m0(e)?_i(e):e,Ar=e=>m0(e)?go(e):e;function ft(e){return e?e.__v_isRef===!0:!1}function wi(e){return tf(e,!1)}function Od(e){return tf(e,!0)}function tf(e,t){return ft(e)?e:new Hd(e,t)}class Hd{constructor(t,n){this.dep=new rl,this.__v_isRef=!0,this.__v_isShallow=!1,this._rawValue=n?t:r0(t),this._value=n?t:Wt(t),this.__v_isShallow=n}get value(){return this.dep.track(),this._value}set value(t){const n=this._rawValue,r=this.__v_isShallow||Gt(t)||dn(t);t=r?t:r0(t),Tn(t,n)&&(this._rawValue=t,this._value=r?t:Wt(t),this.dep.trigger())}}function S0(e){return ft(e)?e.value:e}const jd={get:(e,t,n)=>t==="__v_raw"?e:S0(Reflect.get(e,t,n)),set:(e,t,n,r)=>{const a=e[t];return ft(a)&&!ft(n)?(a.value=n,!0):Reflect.set(e,t,n,r)}};function nf(e){return nr(e)?e:new Proxy(e,jd)}class Gd{constructor(t,n,r){this.fn=t,this.setter=n,this._value=void 0,this.dep=new rl(this),this.__v_isRef=!0,this.deps=void 0,this.depsTail=void 0,this.flags=16,this.globalVersion=ri-1,this.next=void 0,this.effect=this,this.__v_isReadonly=!n,this.isSSR=r}notify(){if(this.flags|=16,!(this.flags&8)&&x0!==this)return Oh(this,!0),!0}get value(){const t=this.dep.track();return Gh(this),t&&(t.version=this.dep.version),this._value}set value(t){this.setter&&this.setter(t)}}function Vd(e,t,n=!1){let r,a;return We(e)?r=e:(r=e.get,a=e.set),new Gd(r,a,n)}const ls={},zs=new WeakMap;let Gr;function Wd(e,t=!1,n=Gr){if(n){let r=zs.get(n);r||zs.set(n,r=[]),r.push(e)}}function Ud(e,t,n=g0){const{immediate:r,deep:a,once:i,scheduler:l,augmentJob:c,call:h,onStop:m}=n,p=ee=>a?ee:Gt(ee)||a===!1||a===0?wn(ee,1):wn(ee);let $,_,A,C,F=!1,H=!1;if(ft(e)?(_=()=>e.value,F=Gt(e)):nr(e)?(_=()=>p(e),F=!0):Ie(e)?(H=!0,F=e.some(ee=>nr(ee)||Gt(ee)),_=()=>e.map(ee=>{if(ft(ee))return ee.value;if(nr(ee))return p(ee);if(We(ee))return h?h(ee,2):ee()})):We(e)?t?_=h?()=>h(e,2):e:_=()=>{if(A){Nn();try{A()}finally{Bn()}}const ee=Gr;Gr=$;try{return h?h(e,3,[C]):e(C)}finally{Gr=ee}}:_=zn,t&&a){const ee=_,oe=a===!0?1/0:a;_=()=>wn(ee(),H?oe+1:oe)}const G=Lh(),U=()=>{$.stop(),G&&G.active&&Zo(G.effects,$)};let K=!1;if(i&&t){const ee=t;t=(...oe)=>{K=!0;try{return ee(...oe)}finally{U()}}}let W=H?new Array(e.length).fill(ls):ls;const te=ee=>{if(!(K||!($.flags&1)||!$.dirty&&!ee))if(t){const oe=$.run();if(ee||a||F||(H?oe.some((he,we)=>Tn(he,W[we])):Tn(oe,W))){const he=Gr;Nn();try{A&&A(),Gr=$;const we=[oe,W===ls?void 0:H&&W[0]===ls?[]:W,C];W=oe,h?h(t,3,we):t(...we)}finally{Gr=he,Bn()}}}else $.run()};return c&&c(te),$=new Ih(_),$.scheduler=l?()=>l(te,!1):te,C=ee=>Wd(ee,!1,$),A=$.onStop=()=>{const ee=zs.get($);if(ee){if(h)h(ee,4);else for(const oe of ee)oe();zs.delete($)}},m&&($.onStop=()=>{A(),m()}),t?r?te(!0):W=$.run():l?l(te.bind(null,!0),!0):$.run(),U.pause=$.pause.bind($),U.resume=$.resume.bind($),U.stop=U,U}function wn(e,t=1/0,n){if(t<=0||!m0(e)||e.__v_skip||(n=n||new Map,(n.get(e)||0)>=t))return e;if(n.set(e,t),t--,ft(e))wn(e.value,t,n);else if(Ie(e))if(nr(e)&&!dn(e)&&!Gt(e)){const r=r0(e);ht(r,"iterate",ga);for(let a=0;a<r.length;a++){const i=r[a];wn(ft(i)?i:Wt(i),t,n)}}else for(let r=0;r<e.length;r++)wn(e[r],t,n);else if(Ms(e)||wr(e))e.forEach(r=>{wn(r,t,n)});else if(Eh(e)){for(const a in e)wn(e[a],t,n);const r=r0(e);for(const a of Object.getOwnPropertySymbols(r))Object.prototype.propertyIsEnumerable.call(r,a)&&wn(e[a],t,n)}return e}function ki(e,t,n,r){try{return r?e(...r):e()}catch(a){ru(a,t,n)}}function an(e,t,n,r){if(We(e)){const a=ki(e,t,n,r);return a&&Mh(a)&&a.catch(i=>{ru(i,t,n,void 0,!0)}),a}if(Ie(e)){const a=[];for(let i=0;i<e.length;i++)a.push(an(e[i],t,n,r));return a}}function ru(e,t,n,r=!0,a=!1){const i=t?t.vnode:null,{errorHandler:l,throwUnhandledErrorInProduction:c}=t&&t.appContext.config||g0;if(t){let h=t.parent;const m=t.proxy,p=`https://vuejs.org/error-reference/#runtime-${n}`;for(;h;){const $=h.ec;if($&&!h.isUnmounted&&(!a||h.scope.active)){for(let _=0;_<$.length;_++)if($[_](e,m,p)===!1)return}h=h.parent}if(l){Nn(),ki(l,null,10,[e,m,p]),Bn();return}}Kd(e,n,i,r,c)}function Kd(e,t,n,r=!0,a=!1){if(a)throw e;console.error(e)}const Tt=[];let cn=-1;const kn=[];let gr=null,la=0;const rf=Promise.resolve();let Es=null;function ai(e){const t=Es||rf;return e?t.then(this?e.bind(this):e):t}function Xd(e){let t=cn+1,n=Tt.length;for(;t<n;){const r=t+n>>>1,a=Tt[r],i=ii(a);i<e||i===e&&a.flags&2?t=r+1:n=r}return t}function au(e){if(!(e.flags&1)){const t=ii(e),n=Tt[Tt.length-1];!n||!(e.flags&2)&&t>=ii(n)?Tt.push(e):Tt.splice(Xd(t),0,e),e.flags|=1,af()}}function af(){Es||(Es=rf.then(of))}function Yd(e){if(!Ie(e))gr&&e.id===-1?gr.splice(la+1,0,e):e.flags&1||(kn.push(e),e.flags|=1);else for(let t=0;t<e.length;t++)kn.push(e[t]);af()}function sf(e,t,n,r=cn+1){for(;r<Tt.length;r++){const a=Tt[r];if(a&&a.flags&2){if(e&&a.id!==e.uid||t!==void 0&&!(a.id>=t))continue;Tt.splice(r,1),r=e?r-1:cn,a.flags&4&&(a.flags&=-2),a(),a.flags&4||(a.flags&=-2)}}}function uf(e,t,n=0){if(kn.length){let r=kn,a=0;if(t){r=[];for(let l=0;l<kn.length;l++){const c=kn[l];(c.i!==void 0?!c.i||c.i.uid<n:t.has(c))?kn[a++]=c:r.push(c)}}const i=[...new Set(r)].sort((l,c)=>ii(l)-ii(c));if(kn.length=a,gr){for(let l=0;l<i.length;l++)gr.push(i[l]);return}for(gr=i,la=0;la<gr.length;la++){const l=gr[la];l.flags&4&&(l.flags&=-2),l.flags&8||l(),l.flags&=-2}gr=null,la=0}}let T1=!1;function Zd(e,t){if(T1){e();return}const n=t===void 0?void 0:new Set(kn);e(),T1=!0;try{sf(void 0,t),uf(void 0,n,t)}finally{T1=!1}}const ii=e=>e.id==null?e.flags&2?-1:1/0:e.id;function of(e){try{for(cn=0;cn<Tt.length;cn++){const t=Tt[cn];t&&!(t.flags&8)&&(t.flags&4&&(t.flags&=-2),ki(t,t.i,t.i?15:14),t.flags&4||(t.flags&=-2))}}finally{for(;cn<Tt.length;cn++){const t=Tt[cn];t&&(t.flags&=-2)}cn=-1,Tt.length=0,uf(),Es=null,(Tt.length||kn.length)&&of()}}let Ht=null,lf=null;function Ns(e){const t=Ht;return Ht=e,lf=e&&e.type.__scopeId||null,t}function yr(e,t=Ht,n){if(!t||e._n)return e;const r=(...a)=>{r._d&&Rs(-1);const i=Ns(t),l=Zr.length;let c;try{c=e(...a)}finally{for(let h=Zr.length;h>l;h--)Lf();Ns(i),r._d&&Rs(1)}return c};return r._n=!0,r._c=!0,r._d=!0,r}function Jd(e,t){if(Ht===null)return e;const n=cu(Ht),r=e.dirs||(e.dirs=[]);for(let a=0;a<t.length;a++){let[i,l,c,h=g0]=t[a];i&&(We(i)&&(i={mounted:i,updated:i}),i.deep&&wn(l),r.push({dir:i,instance:n,value:l,oldValue:void 0,arg:c,modifiers:h}))}return e}function Rr(e,t,n,r){let a=e;if(r==="beforeMount")e._mount=e;else if(r==="beforeUpdate"){const c=t&&t._mount;c&&(c._latest=e,e._mount=c)}else if(r==="mounted"){const c=e._latest;e._mount=e._latest=void 0,c&&(a=c,c._mount=void 0)}const i=a.dirs,l=t&&t.dirs;for(let c=0;c<i.length;c++){let h=i[c];l?h.oldValue=l[c].value:r==="mounted"&&h.oldValue!==void 0&&(h=O0({},h,{oldValue:void 0}));let m=h.dir[r];m&&(Nn(),an(m,n,8,[e.el,h,a,t]),Bn())}}function Ss(e,t){if(mt){let n=mt.provides;const r=mt.parent&&mt.parent.provides;r===n&&(n=mt.provides=Object.create(r)),n[e]=t}}function fn(e,t,n=!1){const r=jf();if(r||da){let a=da?da._context.provides:r?r.parent==null||r.ce?r.vnode.appContext&&r.vnode.appContext.provides:r.parent.provides:void 0;if(a&&e in a)return a[e];if(arguments.length>1)return n&&We(t)?t.call(r&&r.proxy):t}}const Qd=Symbol.for("v-scx"),e5=()=>fn(Qd);function t5(e,t){return ul(e,null,t)}function kr(e,t,n){return ul(e,t,n)}function ul(e,t,n=g0){const{immediate:r,deep:a,flush:i,once:l}=n,c=O0({},n),h=t&&r||!t&&i!=="post";let m;if(fi){if(i==="sync"){const C=e5();m=C.__watcherHandles||(C.__watcherHandles=[])}else if(!h){const C=()=>{};return C.stop=zn,C.resume=zn,C.pause=zn,C}}let p=mt,$;if(p&&Lh()!==p.scope)if(p.scope.active){const C=p.scope.run(()=>new Rh);C.run(()=>_d(()=>Promise.resolve().then(()=>{p=null,$&&($.i=null)}))),c.onStop=()=>C.stop()}else p=null;c.call=(C,F,H)=>an(C,p,F,H);let _=!1;i==="post"?c.scheduler=C=>{C.i=p,kt(C,p&&p.suspense)}:i!=="sync"&&(_=!0,c.scheduler=(C,F)=>{F?C():au(C)}),c.augmentJob=C=>{$=C,t&&(C.flags|=4),_&&(C.flags|=2,p&&(C.id=p.uid,C.i=p))};const A=Ud(e,t,c);return fi&&(m?m.push(A):h&&A()),A}function n5(e,t,n){const r=this.proxy,a=A0(e)?e.includes(".")?cf(r,e):()=>r[e]:e.bind(r,r);let i;We(t)?i=t:(i=t.handler,n=t);const l=Ai(this),c=ul(a,i.bind(r),n);return l(),c}function cf(e,t){const n=t.split(".");return()=>{let r=e;for(let a=0;a<n.length&&r;a++)r=r[n[a]];return r}}const r5=Symbol("_vte"),iu=e=>e.__isTeleport,Ot=Symbol("_leaveCb"),La=Symbol("_enterCb");function a5(){const e={isMounted:!1,isLeaving:!1,isUnmounting:!1,leavingVNodes:new Map};return Si(()=>{e.isMounted=!0}),uu(()=>{e.isUnmounting=!0}),e}const nn=[Function,Array],hf={mode:String,appear:Boolean,persisted:Boolean,onBeforeEnter:nn,onEnter:nn,onAfterEnter:nn,onEnterCancelled:nn,onBeforeLeave:nn,onLeave:nn,onAfterLeave:nn,onLeaveCancelled:nn,onBeforeAppear:nn,onAppear:nn,onAfterAppear:nn,onAppearCancelled:nn},i5={name:"BaseTransition",props:hf,setup(e,{slots:t}){const n=jf(),r=a5();return()=>{const a=t.default&&df(t.default(),!0),i=a&&a.length?ff(a):n.subTree?tr():void 0;if(!i)return;const l=r0(e),{mode:c}=l;if(r.isLeaving)return C1(i);const h=Bs(i);if(!h)return C1(i);const m=$o(h,l,r,n);h.type!==dt&&Yr(h,m);let p=n.subTree&&Bs(n.subTree);if(p&&p.type!==dt&&!Wr(p,h)&&si(n.subTree)){let $=$o(p,l,r,n);if(Yr(p,$),c==="out-in"&&h.type!==dt)return r.isLeaving=!0,$.afterLeave=()=>{if(r.isLeaving=!1,!(n.job.flags&8))if(n.effect.flags&2){const _=()=>{n.job.flags&8||n.update()};_.i=n,au(_)}else n.update();delete $.afterLeave,p=void 0},C1(i);c==="in-out"&&h.type!==dt?$.delayLeave=(_,A,C)=>{const F=mf(r,p);F[String(p.key)]=p,_[Ot]=()=>{A(),_[Ot]=void 0,delete m.delayedLeave,delete $.delayLeave,p=void 0},m.delayedLeave=()=>{C(),delete m.delayedLeave,delete $.delayLeave,p=void 0}}:p=void 0}else p&&(p=void 0);return i}}};function ff(e){let t=e[0];if(e.length>1){for(const n of e)if(n.type!==dt){t=n;break}}return t}const s5=i5;function mf(e,t){const{leavingVNodes:n}=e;let r=n.get(t.type);return r||(r=Object.create(null),n.set(t.type,r)),r}function $o(e,t,n,r){const{appear:a,mode:i,persisted:l=!1,onBeforeEnter:c,onEnter:h,onAfterEnter:m,onEnterCancelled:p,onBeforeLeave:$,onLeave:_,onAfterLeave:A,onLeaveCancelled:C,onBeforeAppear:F,onAppear:H,onAfterAppear:G,onAppearCancelled:U}=t,K=String(e.key),W=mf(n,e),te=(he,we)=>{he&&an(he,r,9,we)},ee=(he,we)=>{const Ne=we[1];te(he,we),Ie(he)?he.every(Pe=>Pe.length<=1)&&Ne():he.length<=1&&Ne()},oe={mode:i,persisted:l,beforeEnter(he){let we=c;if(!n.isMounted)if(a)we=F||c;else return;he[Ot]&&he[Ot](!0);const Ne=W[K];if(Ne&&Wr(e,Ne)){let Pe=Ne.el[Ot];if(!Pe){const ie=si(Ne);Pe=ie&&ie.el[Ot]}Pe&&Pe()}te(we,[he])},enter(he){if(he[Ot]){oe.delayedLeave&&oe.delayedLeave();return}let we=h,Ne=m,Pe=p;if(!n.isMounted)if(a)we=H||h,Ne=G||m,Pe=U||p;else return;let ie=!1;he[La]=e0=>{ie||(ie=!0,e0?te(Pe,[he]):te(Ne,[he]),oe.delayedLeave&&oe.delayedLeave(),he[La]=void 0)};const Le=he[La].bind(null,!1);we?ee(we,[he,Le]):Le()},leave(he,we){const Ne=String(e.key);if(he[La]&&he[La](!0),n.isUnmounting)return we();te($,[he]);let Pe=!1;he[Ot]=Le=>{Pe||(Pe=!0,we(),Le?te(C,[he]):te(A,[he]),he[Ot]=void 0,W[Ne]===e&&delete W[Ne])};const ie=he[Ot].bind(null,!1);W[Ne]=e,_?ee(_,[he,ie]):ie()},clone(he){const we=$o(he,t,n,r);return we.afterLeave=()=>{oe.afterLeave&&oe.afterLeave()},we.delayLeave=(Ne,Pe,ie)=>{oe.delayLeave?oe.delayLeave(Ne,Pe,ie):ie()},we.delayedLeave=()=>{oe.delayedLeave&&oe.delayedLeave()},we}};return oe}function C1(e){if(su(e))return e=Tr(e),e.children=null,e}function Bs(e){if(!su(e))return iu(e.type)&&e.children?ff(e.children):e;if(e.component)return e.component.subTree;const{shapeFlag:t,children:n}=e;if(n){if(t&16)return n[0];if(t&32&&We(n.default))return n.default()}}function Yr(e,t){if(e.shapeFlag&6&&e.component){e.transition=t;const n=e.component.subTree;Yr(iu(n.type)&&Bs(n)||n,t)}else if(e.shapeFlag&128){const n=e.suspense;if(n){const r=n.isHydrating?n.pendingBranch:n.activeBranch;r&&Yr(r,t.clone(r))}else e.ssContent.transition=t.clone(e.ssContent),e.ssFallback.transition=t.clone(e.ssFallback)}else if(e.transition=t,e.type===Ct&&Ie(e.children)){const n=Sf(e.children,!1);n&&Yr(n,t)}}function df(e,t=!1,n){let r=[],a=0;for(let i=0;i<e.length;i++){let l=e[i];const c=n==null?l.key:String(n)+String(l.key!=null?l.key:i);l.type===Ct?(l.patchFlag&128&&a++,r=r.concat(df(l.children,t,c))):(t||l.type!==dt)&&r.push(c!=null?Tr(l,{key:c}):l)}if(a>1)for(let i=0;i<r.length;i++)r[i].patchFlag=-2;return r}function si(e){if(e.component)return si(e.component.subTree);if(e.type===Ct){const t=Ie(e.children)&&Sf(e.children,!1);return t?si(t):void 0}if(e.type!==dt)return e}function pf(e,t){return We(e)?O0({name:e.name},t,{setup:e}):e}function bf(e){e.ids=[e.ids[0]+e.ids[2]+++"-",0,0]}function y2(e,t){let n;return!!((n=Object.getOwnPropertyDescriptor(e,t))&&!n.configurable)}const qs=new WeakMap;function Ka(e,t,n,r,a=!1){if(Ie(e)){e.forEach((F,H)=>Ka(F,t&&(Ie(t)?t[H]:t),n,r,a));return}if(Xa(r)&&!a){r.shapeFlag&512&&r.type.__asyncResolved&&r.component.subTree.component&&Ka(e,t,n,r.component.subTree);return}const i=r.shapeFlag&4?cu(r.component):r.el,l=a?null:i,{i:c,r:h}=e,m=t&&t.r,p=c.refs===g0?c.refs={}:c.refs,$=c.setupState,_=r0($),A=$===g0?Dh:F=>y2(p,F)?!1:a0(_,F),C=(F,H)=>!(H&&y2(p,H));if(m!=null&&m!==h){if(v2(t),A0(m))p[m]=null,A(m)&&($[m]=null);else if(ft(m)){const F=t;C(m,F.k)&&(m.value=null),F.k&&(p[F.k]=null)}}if(We(h))ki(h,c,12,[l,p]);else{const F=A0(h),H=ft(h);if(F||H){const G=()=>{if(e.f){const U=F?A(h)?$[h]:p[h]:C()||!e.k?h.value:p[e.k];if(a)Ie(U)&&Zo(U,i);else if(Ie(U))U.includes(i)||U.push(i);else if(F)p[h]=[i],A(h)&&($[h]=p[h]);else{const K=[i];C(h,e.k)&&(h.value=K),e.k&&(p[e.k]=K)}}else F?(p[h]=l,A(h)&&($[h]=l)):H&&(C(h,e.k)&&(h.value=l),e.k&&(p[e.k]=l))};if(l){const U=()=>{G(),qs.delete(e)};U.id=-1,qs.set(e,U),kt(U,n)}else v2(e),G()}}}function v2(e){const t=qs.get(e);t&&(t.flags|=8,qs.delete(e))}Qs().requestIdleCallback;Qs().cancelIdleCallback;const Xa=e=>!!e.type.__asyncLoader,su=e=>e.type.__isKeepAlive;function u5(e,t){gf(e,"a",t)}function o5(e,t){gf(e,"da",t)}function gf(e,t,n=mt){const r=e.__wdc||(e.__wdc=()=>{let a=n;for(;a;){if(a.isDeactivated)return;a=a.parent}return e()});if(ui(t,r,n),n){let a=n.parent;for(;a&&a.parent;)su(a.parent.vnode)&&l5(r,t,n,a),a=a.parent}}function l5(e,t,n,r){const a=ui(t,e,r,!0),i=ui("um",()=>Zo(r[t],a),n);i.flags=16}function ui(e,t,n=mt,r=!1){if(n){const a=n[e]||(n[e]=[]),i=t.__weh||(t.__weh=(...l)=>{Nn();const c=Ai(n),h=an(t,n,e,l);return c(),Bn(),h});return r?a.unshift(i):a.push(i),i}}const ir=e=>(t,n=mt)=>{(!fi||e==="sp")&&ui(e,(...r)=>t(...r),n)},c5=ir("bm"),Si=ir("m"),h5=ir("bu"),f5=ir("u"),uu=ir("bum"),m5=ir("um"),d5=ir("sp"),p5=ir("rtg"),b5=ir("rtc");function g5(e,t=mt){ui("ec",e,t)}const $f="components";function xo(e,t){return yf($f,e,!0,t)||e}const xf=Symbol.for("v-ndc");function $5(e){return A0(e)?yf($f,e,!1)||e:e||xf}function yf(e,t,n=!0,r=!1){const a=Ht||mt;if(a){const i=a.type;{const c=n7(i,!1);if(c&&(c===t||c===Mt(t)||c===Js(Mt(t))))return i}const l=_2(a[e]||i[e],t)||_2(a.appContext[e],t);return!l&&r?i:l}}function _2(e,t){return e&&(e[t]||e[Mt(t)]||e[Js(Mt(t))])}function D1(e,t,n,r){let a;const i=n,l=Ie(e);if(l||A0(e)){const c=l&&nr(e);let h=!1,m=!1;c&&(h=!Gt(e),m=dn(e),e=nu(e)),a=new Array(e.length);for(let p=0,$=e.length;p<$;p++)a[p]=t(h?m?Ar(Wt(e[p])):Wt(e[p]):e[p],p,void 0,i)}else if(typeof e=="number")if(!Number.isInteger(e)||e<0)a=[];else{a=new Array(e);for(let c=0;c<e;c++)a[c]=t(c+1,c,void 0,i)}else if(m0(e))if(e[Symbol.iterator])a=Array.from(e,(c,h)=>t(c,h,void 0,i));else{const c=Object.keys(e);a=new Array(c.length);for(let h=0,m=c.length;h<m;h++){const p=c[h];a[h]=t(e[p],p,h,i)}}else a=[];return a}const yo=e=>e?Gf(e)?cu(e):yo(e.parent):null,Ya=O0(Object.create(null),{$:e=>e,$el:e=>e.vnode.el,$data:e=>e.data,$props:e=>e.props,$attrs:e=>e.attrs,$slots:e=>e.slots,$refs:e=>e.refs,$parent:e=>yo(e.parent),$root:e=>yo(e.root),$host:e=>e.ce,$emit:e=>e.emit,$options:e=>_f(e),$forceUpdate:e=>e.f||(e.f=()=>{au(e.update)}),$nextTick:e=>e.n||(e.n=ai.bind(e.proxy)),$watch:e=>n5.bind(e)}),M1=(e,t)=>e!==g0&&!e.__isScriptSetup&&a0(e,t),x5={get({_:e},t){if(t==="__v_skip")return!0;const{ctx:n,setupState:r,data:a,props:i,accessCache:l,type:c,appContext:h}=e;if(t[0]!=="$"){const _=l[t];if(_!==void 0)switch(_){case 1:return r[t];case 2:return a[t];case 4:return n[t];case 3:return i[t]}else{if(M1(r,t))return l[t]=1,r[t];if(a!==g0&&a0(a,t))return l[t]=2,a[t];if(a0(i,t))return l[t]=3,i[t];if(n!==g0&&a0(n,t))return l[t]=4,n[t];vo&&(l[t]=0)}}const m=Ya[t];let p,$;if(m)return t==="$attrs"&&ht(e.attrs,"get",""),m(e);if((p=c.__cssModules)&&(p=p[t]))return p;if(n!==g0&&a0(n,t))return l[t]=4,n[t];if($=h.config.globalProperties,a0($,t))return $[t]},set({_:e},t,n){const{data:r,setupState:a,ctx:i}=e;return M1(a,t)?(a[t]=n,!0):r!==g0&&a0(r,t)?(r[t]=n,!0):a0(e.props,t)||t[0]==="$"&&t.slice(1)in e?!1:(i[t]=n,!0)},has({_:{data:e,setupState:t,accessCache:n,ctx:r,appContext:a,props:i,type:l}},c){let h;return!!(n[c]||e!==g0&&c[0]!=="$"&&a0(e,c)||M1(t,c)||a0(i,c)||a0(r,c)||a0(Ya,c)||a0(a.config.globalProperties,c)||(h=l.__cssModules)&&h[c])},defineProperty(e,t,n){return n.get!=null?e._.accessCache[t]=0:a0(n,"value")&&this.set(e,t,n.value,null),Reflect.defineProperty(e,t,n)}};function w2(e){return Ie(e)?e.reduce((t,n)=>(t[n]=null,t),{}):e}let vo=!0;function y5(e){const t=_f(e),n=e.proxy,r=e.ctx;vo=!1,t.beforeCreate&&k2(t.beforeCreate,e,"bc");const{data:a,computed:i,methods:l,watch:c,provide:h,inject:m,created:p,beforeMount:$,mounted:_,beforeUpdate:A,updated:C,activated:F,deactivated:H,beforeDestroy:G,beforeUnmount:U,destroyed:K,unmounted:W,render:te,renderTracked:ee,renderTriggered:oe,errorCaptured:he,serverPrefetch:we,expose:Ne,inheritAttrs:Pe,components:ie,directives:Le,filters:e0}=t;if(m&&v5(m,r,null),l)for(const Je in l){const Ye=l[Je];We(Ye)&&(r[Je]=Ye.bind(n))}if(a){const Je=a.call(n,n);m0(Je)&&(e.data=_i(Je))}if(vo=!0,i)for(const Je in i){const Ye=i[Je],bt=We(Ye)?Ye.bind(n,n):We(Ye.get)?Ye.get.bind(n,n):zn,ze=!We(Ye)&&We(Ye.set)?Ye.set.bind(n):zn,D0=nt({get:bt,set:ze});Object.defineProperty(r,Je,{enumerable:!0,configurable:!0,get:()=>D0.value,set:M0=>D0.value=M0})}if(c)for(const Je in c)vf(c[Je],r,n,Je);if(h){const Je=We(h)?h.call(n):h;Reflect.ownKeys(Je).forEach(Ye=>{Ss(Ye,Je[Ye])})}p&&k2(p,e,"c");function Ze(Je,Ye){Ie(Ye)?Ye.forEach(bt=>Je(bt.bind(n))):Ye&&Je(Ye.bind(n))}if(Ze(c5,$),Ze(Si,_),Ze(h5,A),Ze(f5,C),Ze(u5,F),Ze(o5,H),Ze(g5,he),Ze(b5,ee),Ze(p5,oe),Ze(uu,U),Ze(m5,W),Ze(d5,we),Ie(Ne))if(Ne.length){const Je=e.exposed||(e.exposed={});Ne.forEach(Ye=>{Object.defineProperty(Je,Ye,{get:()=>n[Ye],set:bt=>n[Ye]=bt,enumerable:!0})})}else e.exposed||(e.exposed={});te&&e.render===zn&&(e.render=te),Pe!=null&&(e.inheritAttrs=Pe),ie&&(e.components=ie),Le&&(e.directives=Le),we&&bf(e)}function v5(e,t,n=zn){Ie(e)&&(e=_o(e));for(const r in e){const a=e[r];let i;m0(a)?"default"in a?i=fn(a.from||r,a.default,!0):i=fn(a.from||r):i=fn(a),ft(i)?Object.defineProperty(t,r,{enumerable:!0,configurable:!0,get:()=>i.value,set:l=>i.value=l}):t[r]=i}}function k2(e,t,n){an(Ie(e)?e.map(r=>r.bind(t.proxy)):e.bind(t.proxy),t,n)}function vf(e,t,n,r){let a=r.includes(".")?cf(n,r):()=>n[r];if(A0(e)){const i=t[e];We(i)&&kr(a,i)}else if(We(e))kr(a,e.bind(n));else if(m0(e))if(Ie(e))e.forEach(i=>vf(i,t,n,r));else{const i=We(e.handler)?e.handler.bind(n):t[e.handler];We(i)&&kr(a,i,e)}}function _f(e){const t=e.type,{mixins:n,extends:r}=t,{mixins:a,optionsCache:i,config:{optionMergeStrategies:l}}=e.appContext,c=i.get(t);let h;return c?h=c:!a.length&&!n&&!r?h=t:(h={},a.length&&a.forEach(m=>Fs(h,m,l,!0)),Fs(h,t,l)),m0(t)&&i.set(t,h),h}function Fs(e,t,n,r=!1){const{mixins:a,extends:i}=t;i&&Fs(e,i,n,!0),a&&a.forEach(l=>Fs(e,l,n,!0));for(const l in t)if(!(r&&l==="expose")){const c=_5[l]||n&&n[l];e[l]=c?c(e[l],t[l]):t[l]}return e}const _5={data:S2,props:A2,emits:A2,methods:Ha,computed:Ha,beforeCreate:wt,created:wt,beforeMount:wt,mounted:wt,beforeUpdate:wt,updated:wt,beforeDestroy:wt,beforeUnmount:wt,destroyed:wt,unmounted:wt,activated:wt,deactivated:wt,errorCaptured:wt,serverPrefetch:wt,components:Ha,directives:Ha,watch:k5,provide:S2,inject:w5};function S2(e,t){return t?e?function(){return O0(We(e)?e.call(this,this):e,We(t)?t.call(this,this):t)}:t:e}function w5(e,t){return Ha(_o(e),_o(t))}function _o(e){if(Ie(e)){const t={};for(let n=0;n<e.length;n++)t[e[n]]=e[n];return t}return e}function wt(e,t){return e?[...new Set([].concat(e,t))]:t}function Ha(e,t){return e?O0(Object.create(null),e,t):t}function A2(e,t){return e?Ie(e)&&Ie(t)?[...new Set([...e,...t])]:O0(Object.create(null),w2(e),w2(t??{})):t}function k5(e,t){if(!e)return t;if(!t)return e;const n=O0(Object.create(null),e);for(const r in t)n[r]=wt(e[r],t[r]);return n}function wf(){return{app:null,config:{isNativeTag:Dh,performance:!1,globalProperties:{},optionMergeStrategies:{},errorHandler:void 0,warnHandler:void 0,compilerOptions:{}},mixins:[],components:{},directives:{},provides:Object.create(null),optionsCache:new WeakMap,propsCache:new WeakMap,emitsCache:new WeakMap}}let S5=0;function A5(e,t){return function(r,a=null){We(r)||(r=O0({},r)),a!=null&&!m0(a)&&(a=null);const i=wf(),l=new WeakSet,c=[];let h=!1;const m=i.app={_uid:S5++,_component:r,_props:a,_container:null,_context:i,_instance:null,version:a7,get config(){return i.config},set config(p){},use(p,...$){return l.has(p)||(p&&We(p.install)?(l.add(p),p.install(m,...$)):We(p)&&(l.add(p),p(m,...$))),m},mixin(p){return i.mixins.includes(p)||i.mixins.push(p),m},component(p,$){return $?(i.components[p]=$,m):i.components[p]},directive(p,$){return $?(i.directives[p]=$,m):i.directives[p]},mount(p,$,_){if(!h){const A=m._ceVNode||ut(r,a);return A.appContext=i,_===!0?_="svg":_===!1&&(_=void 0),e(A,p,_),h=!0,m._container=p,p.__vue_app__=m,cu(A.component)}},onUnmount(p){c.push(p)},unmount(){h&&(an(c,m._instance,16),e(null,m._container),delete m._container.__vue_app__)},provide(p,$){return i.provides[p]=$,m},runWithContext(p){const $=da;da=m;try{return p()}finally{da=$}}};return m}}let da=null;const T5=(e,t)=>t==="modelValue"||t==="model-value"?e.modelModifiers:e[`${t}Modifiers`]||e[`${Mt(t)}Modifiers`]||e[`${Jr(t)}Modifiers`];function C5(e,t,...n){if(e.isUnmounted)return;const r=e.vnode.props||g0;let a=n;const i=t.startsWith("update:"),l=i&&T5(r,t.slice(7));l&&(l.trim&&(a=n.map(p=>A0(p)?p.trim():p)),l.number&&(a=a.map(Qo)));let c,h=r[c=_1(t)]||r[c=_1(Mt(t))];!h&&i&&(h=r[c=_1(Jr(t))]),h&&an(h,e,6,a);const m=r[c+"Once"];if(m){if(!e.emitted)e.emitted={};else if(e.emitted[c])return;e.emitted[c]=!0,an(m,e,6,a)}}const D5=new WeakMap;function kf(e,t,n=!1){const r=n?D5:t.emitsCache,a=r.get(e);if(a!==void 0)return a;const i=e.emits;let l={},c=!1;if(!We(e)){const h=m=>{const p=kf(m,t,!0);p&&(c=!0,O0(l,p))};!n&&t.mixins.length&&t.mixins.forEach(h),e.extends&&h(e.extends),e.mixins&&e.mixins.forEach(h)}return!i&&!c?(m0(e)&&r.set(e,null),null):(Ie(i)?i.forEach(h=>l[h]=null):O0(l,i),m0(e)&&r.set(e,l),l)}function ou(e,t){return!e||!Xs(t)?!1:(t=t.slice(2),t=t==="Once"?t:t.replace(/Once$/,""),a0(e,t[0].toLowerCase()+t.slice(1))||a0(e,Jr(t))||a0(e,t))}function T2(e){const{type:t,vnode:n,proxy:r,withProxy:a,propsOptions:[i],slots:l,attrs:c,emit:h,render:m,renderCache:p,props:$,data:_,setupState:A,ctx:C,inheritAttrs:F}=e,H=Ns(e);let G,U;try{if(n.shapeFlag&4){const W=a||r,te=W;G=Sn(m.call(te,W,p,$,A,_,C)),U=c}else{const W=t;G=Sn(W.length>1?W($,{attrs:c,slots:l,emit:h}):W($,null)),U=t.props?c:M5(c)}}catch(W){Zr.length=0,ru(W,e,1),G=ut(dt)}let K=G;if(U&&F!==!1){const W=Object.keys(U),{shapeFlag:te}=K;W.length&&te&7&&(i&&W.some(Ys)&&(U=z5(U,i)),K=Tr(K,U,!1,!0))}if(n.dirs&&(K=Tr(K,null,!1,!0),K.dirs=K.dirs?K.dirs.concat(n.dirs):n.dirs),n.transition){const W=iu(K.type)&&Bs(K)||K;Yr(W,n.transition)}return G=K,Ns(H),G}function Sf(e,t=!0){let n;for(let r=0;r<e.length;r++){const a=e[r];if(ci(a)){if(a.type!==dt||a.children==="v-if"){if(n)return;n=a}}else return}return n}const M5=e=>{let t;for(const n in e)(n==="class"||n==="style"||Xs(n))&&((t||(t={}))[n]=e[n]);return t},z5=(e,t)=>{const n={};for(const r in e)(!Ys(r)||!(r.slice(9)in t))&&(n[r]=e[r]);return n};function E5(e,t,n){const{props:r,children:a,component:i}=e,{props:l,children:c,patchFlag:h}=t,m=i.emitsOptions;if(t.dirs||t.transition)return!0;if(n&&h>=0){if(h&1024)return!0;if(h&16)return r?C2(r,l,m):!!l;if(h&8){const p=t.dynamicProps;for(let $=0;$<p.length;$++){const _=p[$];if(Af(l,r,_)&&!ou(m,_))return!0}}}else return(a||c)&&(!c||!c.$stable)?!0:r===l?!1:r?l?C2(r,l,m):!0:!!l;return!1}function C2(e,t,n){const r=Object.keys(t);if(r.length!==Object.keys(e).length)return!0;for(let a=0;a<r.length;a++){const i=r[a];if(!a0(e,i)||Af(t,e,i)&&!ou(n,i))return!0}return!1}function Af(e,t,n){const r=e[n],a=t[n];return n==="style"&&m0(r)&&m0(a)?!tu(r,a):r!==a}function N5({vnode:e,parent:t,suspense:n},r){for(;t;){const a=t.subTree;if(a.suspense&&a.suspense.activeBranch===e&&(a.suspense.vnode.el=a.el=r,e=a),a===e)(e=t.vnode).el=r,t=t.parent;else break}n&&n.activeBranch===e&&(n.vnode.el=r)}const Tf={},Cf=()=>Object.create(Tf),Df=e=>Object.getPrototypeOf(e)===Tf;function B5(e,t,n,r=!1){const a={},i=Cf();e.propsDefaults=Object.create(null),Mf(e,t,a,i);for(const l in e.propsOptions[0])l in a||(a[l]=void 0);n?e.props=r?a:ef(a):e.type.props?e.props=a:e.props=i,e.attrs=i}function q5(e,t,n,r){const{props:a,attrs:i,vnode:{patchFlag:l}}=e,c=r0(a),[h]=e.propsOptions;let m=!1;if((r||l>0)&&!(l&16)){if(l&8){const p=e.vnode.dynamicProps;for(let $=0;$<p.length;$++){let _=p[$];if(ou(e.emitsOptions,_))continue;const A=t[_];if(h)if(a0(i,_))A!==i[_]&&(i[_]=A,m=!0);else{const C=Mt(_);a[C]=wo(h,c,C,A,e,!1)}else A!==i[_]&&(i[_]=A,m=!0)}}}else{Mf(e,t,a,i)&&(m=!0);let p;for(const $ in c)(!t||!a0(t,$)&&((p=Jr($))===$||!a0(t,p)))&&(h?n&&(n[$]!==void 0||n[p]!==void 0)&&(a[$]=wo(h,c,$,void 0,e,!0)):delete a[$]);if(i!==c)for(const $ in i)(!t||!a0(t,$))&&(delete i[$],m=!0)}m&&Qn(e.attrs,"set","")}function Mf(e,t,n,r){const[a,i]=e.propsOptions;let l=!1,c;if(t)for(let h in t){if(Va(h))continue;const m=t[h];let p;a&&a0(a,p=Mt(h))?!i||!i.includes(p)?n[p]=m:(c||(c={}))[p]=m:ou(e.emitsOptions,h)||(!(h in r)||m!==r[h])&&(r[h]=m,l=!0)}if(i){const h=r0(n),m=c||g0;for(let p=0;p<i.length;p++){const $=i[p];n[$]=wo(a,h,$,m[$],e,!a0(m,$))}}return l}function wo(e,t,n,r,a,i){const l=e[n];if(l!=null){const c=a0(l,"default");if(c&&r===void 0){const h=l.default;if(l.type!==Function&&!l.skipFactory&&We(h)){const{propsDefaults:m}=a;if(n in m)r=m[n];else{const p=Ai(a);r=m[n]=h.call(null,t),p()}}else r=h;a.ce&&a.ce._setProp(n,r)}l[0]&&(i&&!c?r=!1:l[1]&&(r===""||r===Jr(n))&&(r=!0))}return r}const F5=new WeakMap;function zf(e,t,n=!1){const r=n?F5:t.propsCache,a=r.get(e);if(a)return a;const i=e.props,l={},c=[];let h=!1;if(!We(e)){const p=$=>{h=!0;const[_,A]=zf($,t,!0);O0(l,_),A&&c.push(...A)};!n&&t.mixins.length&&t.mixins.forEach(p),e.extends&&p(e.extends),e.mixins&&e.mixins.forEach(p)}if(!i&&!h)return m0(e)&&r.set(e,Kr),Kr;if(Ie(i))for(let p=0;p<i.length;p++){const $=Mt(i[p]);D2($)&&(l[$]=g0)}else if(i)for(const p in i){const $=Mt(p);if(D2($)){const _=i[p],A=l[$]=Ie(_)||We(_)?{type:_}:O0({},_),C=A.type;let F=!1,H=!0;if(Ie(C))for(let G=0;G<C.length;++G){const U=C[G],K=We(U)&&U.name;if(K==="Boolean"){F=!0;break}else K==="String"&&(H=!1)}else F=We(C)&&C.name==="Boolean";A[0]=F,A[1]=H,(F||a0(A,"default"))&&c.push($)}}const m=[l,c];return m0(e)&&r.set(e,m),m}function D2(e){return e[0]!=="$"&&!Va(e)}const ol=e=>e==="_"||e==="_ctx"||e==="$stable",ll=e=>Ie(e)?e.map(Sn):[Sn(e)],R5=(e,t,n)=>{if(t._n)return t;const r=yr((...a)=>ll(t(...a)),n);return r._c=!1,r},Ef=(e,t,n)=>{const r=e._ctx;for(const a in e){if(ol(a))continue;const i=e[a];if(We(i))t[a]=R5(a,i,r);else if(i!=null){const l=ll(i);t[a]=()=>l}}},Nf=(e,t)=>{const n=ll(t);e.slots.default=()=>n},Bf=(e,t,n)=>{for(const r in t)(n||!ol(r))&&(e[r]=t[r])},L5=(e,t,n)=>{const r=e.slots=Cf();if(e.vnode.shapeFlag&32){const a=t._;a?(Bf(r,t,n),n&&Nh(r,"_",a,!0)):Ef(t,r)}else t&&Nf(e,t)},I5=(e,t,n)=>{const{vnode:r,slots:a}=e;let i=!0,l=g0;if(r.shapeFlag&32){const c=t._;c?n&&c===1?i=!1:Bf(a,t,n):(i=!t.$stable,Ef(t,a)),l=t}else t&&(Nf(e,t),l={default:1});if(i)for(const c in a)!ol(c)&&l[c]==null&&delete a[c]},kt=V5;function P5(e){return O5(e)}function O5(e,t){const n=Qs();n.__VUE__=!0;const{insert:r,remove:a,patchProp:i,createElement:l,createText:c,createComment:h,setText:m,setElementText:p,parentNode:$,nextSibling:_,setScopeId:A=zn,insertStaticContent:C}=e,F=(E,I,j,Y=null,Q=null,ae=null,fe=void 0,ye=null,be=!!I.dynamicChildren)=>{if(E===I)return;E&&!Wr(E,I)&&(Y=ne(E),M0(E,Q,ae,!0),E=null),I.patchFlag===-2&&(be=!1,I.dynamicChildren=null),I.dynamicChildren&&E&&E.dynamicChildren&&E.dynamicChildren.hasOnce&&(I.dynamicChildren===Kr&&(I.dynamicChildren=[]),I.dynamicChildren.hasOnce=!0);const{type:re,ref:Ee,shapeFlag:ke}=I;switch(re){case lu:H(E,I,j,Y);break;case dt:G(E,I,j,Y);break;case E1:E==null&&U(I,j,Y,fe);break;case Ct:ie(E,I,j,Y,Q,ae,fe,ye,be);break;default:ke&1?te(E,I,j,Y,Q,ae,fe,ye,be):ke&6?Le(E,I,j,Y,Q,ae,fe,ye,be):(ke&64||ke&128)&&re.process(E,I,j,Y,Q,ae,fe,ye,be,ve)}Ee!=null&&Q?Ka(Ee,E&&E.ref,ae,I||E,!I):Ee==null&&E&&E.ref!=null&&Ka(E.ref,null,ae,E,!0)},H=(E,I,j,Y)=>{if(E==null)r(I.el=c(I.children),j,Y);else{const Q=I.el=E.el;I.children!==E.children&&m(Q,I.children)}},G=(E,I,j,Y)=>{E==null?r(I.el=h(I.children||""),j,Y):I.el=E.el},U=(E,I,j,Y)=>{[E.el,E.anchor]=C(E.children,I,j,Y,E.el,E.anchor)},K=({el:E,anchor:I},j,Y)=>{let Q;for(;E&&E!==I;)Q=_(E),r(E,j,Y),E=Q;r(I,j,Y)},W=({el:E,anchor:I})=>{let j;for(;E&&E!==I;)j=_(E),a(E),E=j;a(I)},te=(E,I,j,Y,Q,ae,fe,ye,be)=>{if(I.type==="svg"?fe="svg":I.type==="math"&&(fe="mathml"),E==null)ee(I,j,Y,Q,ae,fe,ye,be);else{const re=E.el&&E.el._isVueCE?E.el:null;try{re&&re._beginPatch(),we(E,I,Q,ae,fe,ye,be)}finally{re&&re._endPatch()}}},ee=(E,I,j,Y,Q,ae,fe,ye)=>{let be,re;const{props:Ee,shapeFlag:ke,transition:_e,dirs:Z}=E;if(be=E.el=l(E.type,ae,Ee&&Ee.is,Ee),ke&8?p(be,E.children):ke&16&&he(E.children,be,null,Y,Q,z1(E,ae),fe,ye),Z&&Rr(E,null,Y,"created"),oe(be,E,E.scopeId,fe,Y),Ee){for(const t0 in Ee)t0!=="value"&&!Va(t0)&&i(be,t0,null,Ee[t0],ae,Y);"value"in Ee&&i(be,"value",null,Ee.value,ae),(re=Ee.onVnodeBeforeMount)&&vn(re,Y,E)}Z&&Rr(E,null,Y,"beforeMount");const Ge=H5(Q,_e);Ge?_e.beforeEnter(be):_e&&!_e.persisted&&(be[G5]=!0),r(be,I,j),((re=Ee&&Ee.onVnodeMounted)||Ge||Z)&&kt(()=>{re&&vn(re,Y,E),Ge&&_e.enter(be),Z&&Rr(E,null,Y,"mounted")},Q)},oe=(E,I,j,Y,Q)=>{if(j&&A(E,j),Y)for(let ae=0;ae<Y.length;ae++)A(E,Y[ae]);if(Q){let ae=Q.subTree;if(I===ae||Rf(ae.type)&&(ae.ssContent===I||ae.ssFallback===I)){const fe=Q.vnode;oe(E,fe,fe.scopeId,fe.slotScopeIds,Q.parent)}}},he=(E,I,j,Y,Q,ae,fe,ye,be=0)=>{for(let re=be;re<E.length;re++){const Ee=E[re]=ye?Zn(E[re]):Sn(E[re]);F(null,Ee,I,j,Y,Q,ae,fe,ye)}},we=(E,I,j,Y,Q,ae,fe)=>{const ye=I.el=E.el;let{patchFlag:be,dynamicChildren:re,dirs:Ee}=I;be|=E.patchFlag&16;const ke=E.props||g0,_e=I.props||g0;let Z;if(j&&Lr(j,!1),(Z=_e.onVnodeBeforeUpdate)&&vn(Z,j,I,E),Ee&&Rr(I,E,j,"beforeUpdate"),j&&Lr(j,!0),re&&(!E.dynamicChildren||E.dynamicChildren.length!==re.length)&&(be=0,fe=!1,re=null),(ke.innerHTML&&_e.innerHTML==null||ke.textContent&&_e.textContent==null)&&p(ye,""),re?Ne(E.dynamicChildren,re,ye,j,Y,z1(I,Q),ae):fe||Ye(E,I,ye,null,j,Y,z1(I,Q),ae,!1),be>0){if(be&16)Pe(ye,ke,_e,j,Q);else if(be&2&&ke.class!==_e.class&&i(ye,"class",null,_e.class,Q),be&4&&i(ye,"style",ke.style,_e.style,Q),be&8){const Ge=I.dynamicProps;for(let t0=0;t0<Ge.length;t0++){const n0=Ge[t0],p0=ke[n0],_0=_e[n0];(_0!==p0||n0==="value")&&i(ye,n0,p0,_0,Q,j)}}be&1&&E.children!==I.children&&p(ye,I.children)}else!fe&&re==null&&Pe(ye,ke,_e,j,Q);((Z=_e.onVnodeUpdated)||Ee)&&kt(()=>{Z&&vn(Z,j,I,E),Ee&&Rr(I,E,j,"updated")},Y)},Ne=(E,I,j,Y,Q,ae,fe)=>{for(let ye=0;ye<I.length;ye++){const be=E[ye],re=I[ye],Ee=be.el||Za(be),ke=Ee&&(be.type===Ct||!Wr(be,re)||be.shapeFlag&198)?$(Ee):j;F(be,re,ke,null,Y,Q,ae,fe,!0)}},Pe=(E,I,j,Y,Q)=>{if(I!==j){if(I!==g0)for(const ae in I)!Va(ae)&&!(ae in j)&&i(E,ae,I[ae],null,Q,Y);for(const ae in j){if(Va(ae))continue;const fe=j[ae],ye=I[ae];fe!==ye&&ae!=="value"&&i(E,ae,ye,fe,Q,Y)}"value"in j&&i(E,"value",I.value,j.value,Q)}},ie=(E,I,j,Y,Q,ae,fe,ye,be)=>{const re=I.el=E?E.el:c(""),Ee=I.anchor=E?E.anchor:c("");let{patchFlag:ke,dynamicChildren:_e,slotScopeIds:Z}=I;Z&&(ye=ye?ye.concat(Z):Z),E==null?(r(re,j,Y),r(Ee,j,Y),he(I.children||[],j,Ee,Q,ae,fe,ye,be)):ke>0&&ke&64&&_e&&E.dynamicChildren&&E.dynamicChildren.length===_e.length?(Ne(E.dynamicChildren,_e,j,Q,ae,fe,ye),(I.key!=null||Q&&I===Q.subTree)&&qf(E,I,!0)):Ye(E,I,j,Ee,Q,ae,fe,ye,be)},Le=(E,I,j,Y,Q,ae,fe,ye,be)=>{I.slotScopeIds=ye,E==null?I.shapeFlag&512?Q.ctx.activate(I,j,Y,fe,be):e0(I,j,Y,Q,ae,fe,be):i0(E,I,be)},e0=(E,I,j,Y,Q,ae,fe)=>{const ye=E.component=Z5(E,Y,Q);if(su(E)&&(ye.ctx.renderer=ve),J5(ye,!1,fe),ye.asyncDep){if(Q&&Q.registerDep(ye,Ze,fe,ae),!E.el){const be=ye.subTree=ut(dt);G(null,be,I,j),E.placeholder=be.el}}else Ze(ye,E,I,j,Q,ae,fe)},i0=(E,I,j)=>{const Y=I.component=E.component;if(E5(E,I,j))if(Y.asyncDep&&!Y.asyncResolved){I.el=E.el,I.placeholder=E.placeholder,Je(Y,I,j);return}else Y.next=I,Y.update();else I.el=E.el,I.placeholder=E.placeholder,Y.vnode=I},Ze=(E,I,j,Y,Q,ae,fe)=>{const ye=()=>{if(E.isMounted){let{next:ke,bu:_e,u:Z,parent:Ge,vnode:t0}=E;{const ot=Ff(E);if(ot){ke&&(ke.el=t0.el,Je(E,ke,fe)),ot.asyncDep.then(()=>{const Nt=()=>{E.job.flags&8||(Q&&Q.pendingBranch?kt(Nt,Q):re())};Nt.flags=48,kt(Nt,Q)});return}}let n0=ke,p0;Lr(E,!1),ke?(ke.el=t0.el,Je(E,ke,fe)):ke=t0,_e&&ks(_e),(p0=ke.props&&ke.props.onVnodeBeforeUpdate)&&vn(p0,Ge,ke,t0),Lr(E,!0);const _0=T2(E),Et=E.subTree;E.subTree=_0,F(Et,_0,$(Et.el||Za(Et)),ne(Et),E,Q,ae),ke.el=_0.el,n0===null&&N5(E,_0.el),Z&&kt(Z,Q),(p0=ke.props&&ke.props.onVnodeUpdated)&&kt(()=>vn(p0,Ge,ke,t0),Q)}else{let ke;const{el:_e,props:Z}=I,{bm:Ge,m:t0,parent:n0,root:p0,type:_0}=E,Et=Xa(I);Lr(E,!1),Ge&&ks(Ge),!Et&&(ke=Z&&Z.onVnodeBeforeMount)&&vn(ke,n0,I),Lr(E,!0);{p0.ce&&p0.ce._hasShadowRoot()&&p0.ce._injectChildStyle(_0,E.parent?E.parent.type:void 0);const ot=E.subTree=T2(E);F(null,ot,j,Y,E,Q,ae),I.el=ot.el}if(t0&&kt(t0,Q),!Et&&(ke=Z&&Z.onVnodeMounted)){const ot=I;kt(()=>vn(ke,n0,ot),Q)}(I.shapeFlag&256||n0&&Xa(n0.vnode)&&n0.vnode.shapeFlag&256)&&E.a&&kt(E.a,Q),E.isMounted=!0,I=j=Y=null}};E.scope.on();const be=E.effect=new Ih(ye);E.scope.off();const re=E.update=be.run.bind(be),Ee=E.job=be.runIfDirty.bind(be);Ee.i=E,Ee.id=E.uid,be.scheduler=()=>au(Ee),Lr(E,!0),re()},Je=(E,I,j)=>{I.component=E;const Y=E.vnode.props;E.vnode=I,E.next=null,q5(E,I.props,Y,j),I5(E,I.children,j),Nn(),sf(E),Bn()},Ye=(E,I,j,Y,Q,ae,fe,ye,be=!1)=>{const re=E&&E.children,Ee=E?E.shapeFlag:0,ke=I.children,{patchFlag:_e,shapeFlag:Z}=I;if(_e>0){if(_e&128){ze(re,ke,j,Y,Q,ae,fe,ye,be);return}else if(_e&256){bt(re,ke,j,Y,Q,ae,fe,ye,be);return}}Z&8?(Ee&16&&L0(re,Q,ae),ke!==re&&p(j,ke)):Ee&16?Z&16?ze(re,ke,j,Y,Q,ae,fe,ye,be):L0(re,Q,ae,!0):(Ee&8&&p(j,""),Z&16&&he(ke,j,Y,Q,ae,fe,ye,be))},bt=(E,I,j,Y,Q,ae,fe,ye,be)=>{E=E||Kr,I=I||Kr;const re=E.length,Ee=I.length,ke=Math.min(re,Ee);let _e;for(_e=0;_e<ke;_e++){const Z=I[_e]=be?Zn(I[_e]):Sn(I[_e]);F(E[_e],Z,j,null,Q,ae,fe,ye,be)}re>Ee?L0(E,Q,ae,!0,!1,ke):he(I,j,Y,Q,ae,fe,ye,be,ke)},ze=(E,I,j,Y,Q,ae,fe,ye,be)=>{let re=0;const Ee=I.length;let ke=E.length-1,_e=Ee-1;for(;re<=ke&&re<=_e;){const Z=E[re],Ge=I[re]=be?Zn(I[re]):Sn(I[re]);if(Wr(Z,Ge))F(Z,Ge,j,null,Q,ae,fe,ye,be);else break;re++}for(;re<=ke&&re<=_e;){const Z=E[ke],Ge=I[_e]=be?Zn(I[_e]):Sn(I[_e]);if(Wr(Z,Ge))F(Z,Ge,j,null,Q,ae,fe,ye,be);else break;ke--,_e--}if(re>ke){if(re<=_e){const Z=_e+1,Ge=Z<Ee?I[Z].el:Y;for(;re<=_e;)F(null,I[re]=be?Zn(I[re]):Sn(I[re]),j,Ge,Q,ae,fe,ye,be),re++}}else if(re>_e)for(;re<=ke;)M0(E[re],Q,ae,!0),re++;else{const Z=re,Ge=re,t0=new Map;for(re=Ge;re<=_e;re++){const $t=I[re]=be?Zn(I[re]):Sn(I[re]);$t.key!=null&&t0.set($t.key,re)}let n0,p0=0;const _0=_e-Ge+1;let Et=!1,ot=0;const Nt=new Array(_0);for(re=0;re<_0;re++)Nt[re]=0;for(re=Z;re<=ke;re++){const $t=E[re];if(p0>=_0){M0($t,Q,ae,!0);continue}let w0;if($t.key!=null)w0=t0.get($t.key);else for(n0=Ge;n0<=_e;n0++)if(Nt[n0-Ge]===0&&Wr($t,I[n0])){w0=n0;break}w0===void 0?M0($t,Q,ae,!0):(Nt[w0-Ge]=re+1,w0>=ot?ot=w0:Et=!0,F($t,I[w0],j,null,Q,ae,fe,ye,be),p0++)}const Ni=Et?j5(Nt):Kr;for(n0=Ni.length-1,re=_0-1;re>=0;re--){const $t=Ge+re,w0=I[$t],Zt=I[$t+1],on=$t+1<Ee?Zt.el||Za(Zt):Y;Nt[re]===0?F(null,w0,j,on,Q,ae,fe,ye,be):Et&&(n0<0||re!==Ni[n0]?D0(w0,j,on,2):n0--)}}},D0=(E,I,j,Y,Q=null)=>{const{el:ae,type:fe,transition:ye,children:be,shapeFlag:re}=E;if(re&6){D0(E.component.subTree,I,j,Y);return}if(re&128){E.suspense.move(I,j,Y);return}if(re&64){fe.move(E,I,j,ve);return}if(fe===Ct){r(ae,I,j);for(let ke=0;ke<be.length;ke++)D0(be[ke],I,j,Y);r(E.anchor,I,j);return}if(fe===E1){K(E,I,j);return}if(Y!==2&&re&1&&ye)if(Y===0)ye.persisted&&!ae[Ot]?r(ae,I,j):(ye.beforeEnter(ae),r(ae,I,j),kt(()=>ye.enter(ae),Q));else{const{leave:ke,delayLeave:_e,afterLeave:Z}=ye,Ge=()=>{E.ctx.isUnmounted?a(ae):r(ae,I,j)},t0=()=>{const n0=ae._isLeaving||!!ae[Ot];ae._isLeaving&&ae[Ot](!0),ye.persisted&&!n0?Ge():ke(ae,()=>{Ge(),Z&&Z()})};_e?_e(ae,Ge,t0):t0()}else r(ae,I,j)},M0=(E,I,j,Y=!1,Q=!1)=>{const{type:ae,props:fe,ref:ye,children:be,dynamicChildren:re,shapeFlag:Ee,patchFlag:ke,dirs:_e,cacheIndex:Z,memo:Ge}=E;if((ke===-2||re&&re.hasOnce)&&(Q=!1),ye!=null&&(Nn(),Ka(ye,null,j,E,!0),Bn()),Z!=null&&(!E.ctx||E.ctx===I)&&(I.renderCache[Z]=void 0),Ee&256&&I.ctx.deactivate(E))return;const t0=Ee&1&&_e,n0=!Xa(E);let p0;if(n0&&(p0=fe&&fe.onVnodeBeforeUnmount)&&vn(p0,I,E),Ee&6)h0(E.component,j,Y);else{if(Ee&128){E.suspense.unmount(j,Y);return}t0&&Rr(E,null,I,"beforeUnmount"),Ee&64?E.type.remove(E,I,j,ve,Y):re&&!re.hasOnce&&(ae!==Ct||ke>0&&ke&64)?L0(re,I,j,!1,!0):(ae===Ct&&ke&384||!Q&&Ee&16)&&L0(be,I,j),Y&&z0(E)}const _0=Ge!=null&&Z==null;(n0&&(p0=fe&&fe.onVnodeUnmounted)||t0||_0)&&kt(()=>{p0&&vn(p0,I,E),t0&&Rr(E,null,I,"unmounted"),_0&&(E.el=null)},j)},z0=E=>{const{type:I,el:j,anchor:Y,transition:Q}=E,ae=I===Ct;if(ae&&!Q){gt(j,Y);return}if(I===E1){W(E),Q&&!Q.persisted&&Q.afterLeave&&Q.afterLeave();return}const fe=ae?si(E):E,ye=()=>{ae?$(j)&&gt(j,Y):a(j),Q&&!Q.persisted&&Q.afterLeave&&Q.afterLeave()};if(fe&&fe.shapeFlag&1&&Q&&!Q.persisted){const{leave:be,delayLeave:re}=Q,Ee=fe.el,ke=()=>be(Ee,ye);re?re(Ee,ye,ke):ke()}else ye()},gt=(E,I)=>{let j;for(;E!==I;)j=_(E),a(E),E=j;a(I)},h0=(E,I,j)=>{const{bum:Y,scope:Q,job:ae,subTree:fe,um:ye,m:be,a:re}=E;M2(be),M2(re),Y&&ks(Y),Q.stop(),ae?(ae.flags|=8,M0(fe,E,I,j)):fe&&(fe.transition=E.vnode.transition,M0(fe,E,I,j)),ye&&kt(ye,I);const Ee=()=>{E.isUnmounted=!0};Ee.flags=16,kt(Ee,I)},L0=(E,I,j,Y=!1,Q=!1,ae=0)=>{for(let fe=ae;fe<E.length;fe++)M0(E[fe],I,j,Y,Q)},ne=E=>{if(E.shapeFlag&6)return ne(E.component.subTree);if(E.shapeFlag&128)return E.suspense.next();const I=_(E.anchor||E.el),j=I&&I[r5];return j?_(j):I},Me=(E,I,j)=>{const Y=E&&I._vnode?void 0:E&&E.component?E.component.uid:Y5();Zd(()=>{E==null?I._vnode&&M0(I._vnode,null,null,!0):F(I._vnode||null,E,I,null,null,null,j),I._vnode=E},Y)},ve={p:F,um:M0,m:D0,r:z0,mt:e0,mc:he,pc:Ye,pbc:Ne,n:ne,o:e};return{render:Me,hydrate:void 0,createApp:A5(Me)}}function z1({type:e,props:t},n){return n==="svg"&&e==="foreignObject"||n==="mathml"&&e==="annotation-xml"&&t&&t.encoding&&t.encoding.includes("html")?void 0:n}function Lr({effect:e,job:t},n){n?(e.flags|=32,t.flags|=4):(e.flags&=-33,t.flags&=-5)}function H5(e,t){return(!e||e&&!e.pendingBranch)&&t&&!t.persisted}function qf(e,t,n=!1){const r=e.children,a=t.children;if(Ie(r)&&Ie(a))for(let i=0;i<r.length;i++){const l=r[i];let c=a[i];c.shapeFlag&1&&!c.dynamicChildren&&((c.patchFlag<=0||c.patchFlag===32)&&(c=a[i]=Zn(a[i]),c.el=l.el),!n&&c.patchFlag!==-2&&qf(l,c)),c.type===lu&&(c.patchFlag===-1&&(c=a[i]=Zn(c)),c.el=l.el),c.type===dt&&!c.el&&(c.el=l.el)}}function j5(e){const t=e.slice(),n=[0];let r,a,i,l,c;const h=e.length;for(r=0;r<h;r++){const m=e[r];if(m!==0){if(a=n[n.length-1],e[a]<m){t[r]=a,n.push(r);continue}for(i=0,l=n.length-1;i<l;)c=i+l>>1,e[n[c]]<m?i=c+1:l=c;m<e[n[i]]&&(i>0&&(t[r]=n[i-1]),n[i]=r)}}for(i=n.length,l=n[i-1];i-- >0;)n[i]=l,l=t[l];return n}function Ff(e){const t=e.subTree.component;if(t)return t.asyncDep&&!t.asyncResolved?t:Ff(t)}function M2(e){if(e)for(let t=0;t<e.length;t++)e[t].flags|=8}function Za(e){if(e.placeholder)return e.placeholder;const t=e.component;if(t)return Za(t.subTree);const n=e.suspense;return n&&n.activeBranch?Za(n.activeBranch):null}const Rf=e=>e.__isSuspense,G5=Symbol("_deferredEnter");function V5(e,t){t&&t.pendingBranch?Ie(e)?t.effects.push(...e):t.effects.push(e):Yd(e)}const Ct=Symbol.for("v-fgt"),lu=Symbol.for("v-txt"),dt=Symbol.for("v-cmt"),E1=Symbol.for("v-stc"),Zr=[];let jt=null;function F0(e=!1){Zr.push(jt=e?null:[])}function Lf(){Zr.pop(),jt=Zr[Zr.length-1]||null}let oi=1;function Rs(e,t=!1){oi+=e,e<0&&jt&&t&&(jt.hasOnce=!0)}function If(e){return e.dynamicChildren=oi>0?jt||Kr:null,Lf(),oi>0&&jt&&jt.push(e),e}function ct(e,t,n,r,a,i){return If(qe(e,t,n,r,a,i,!0))}function li(e,t,n,r,a){return If(ut(e,t,n,r,a,!0))}function ci(e){return e?e.__v_isVNode===!0:!1}function Wr(e,t){return e.type===t.type&&e.key===t.key}const Pf=({key:e})=>e??null,As=({ref:e,ref_key:t,ref_for:n})=>(typeof e=="number"&&(e=""+e),e!=null?A0(e)||ft(e)||We(e)?{i:Ht,r:e,k:t,f:!!n}:e:null);function qe(e,t=null,n=null,r=0,a=null,i=e===Ct?0:1,l=!1,c=!1){const h={__v_isVNode:!0,__v_skip:!0,type:e,props:t,key:t&&Pf(t),ref:t&&As(t),scopeId:lf,slotScopeIds:null,children:n,component:null,suspense:null,ssContent:null,ssFallback:null,dirs:null,transition:null,el:null,anchor:null,target:null,targetStart:null,targetAnchor:null,staticCount:0,shapeFlag:i,patchFlag:r,dynamicProps:a,dynamicChildren:null,appContext:null,ctx:Ht};return c?(Ls(h,n),i&128&&e.normalize(h)):n&&(h.shapeFlag|=A0(n)?8:16),oi>0&&!l&&jt&&(h.patchFlag>0||i&6)&&h.patchFlag!==32&&jt.push(h),h}const ut=W5;function W5(e,t=null,n=null,r=0,a=null,i=!1){if((!e||e===xf)&&(e=dt),ci(e)){const c=Tr(e,t,!0);return n&&Ls(c,n),oi>0&&!i&&jt&&(c.shapeFlag&6?jt[jt.indexOf(e)]=c:jt.push(c)),c.patchFlag=-2,c}if(r7(e)&&(e=e.__vccOpts),t){t=U5(t);let{class:c,style:h}=t;c&&!A0(c)&&(t.class=ma(c)),m0(h)&&(sl(h)&&!Ie(h)&&(h=O0({},h)),t.style=eu(h))}const l=A0(e)?1:Rf(e)?128:iu(e)?64:m0(e)?4:We(e)?2:0;return qe(e,t,n,r,a,l,i,!0)}function U5(e){return e?sl(e)?O0({},e):Df(e)?O0({},e[Wf]||e):e:null}function Tr(e,t,n=!1,r=!1){const{props:a,ref:i,patchFlag:l,children:c,transition:h}=e,m=t?K5(a||{},t):a,p={__v_isVNode:!0,__v_skip:!0,type:e.type,props:m,key:m&&Pf(m),ref:t&&t.ref?n&&i?Ie(i)?i.concat(As(t)):[i,As(t)]:As(t):i,scopeId:e.scopeId,slotScopeIds:e.slotScopeIds,children:c,target:e.target,targetStart:e.targetStart,targetAnchor:e.targetAnchor,staticCount:e.staticCount,shapeFlag:e.shapeFlag,patchFlag:t&&e.type!==Ct?l===-1?16:l|16:l,dynamicProps:e.dynamicProps,dynamicChildren:e.dynamicChildren,appContext:e.appContext,dirs:e.dirs,transition:h,component:e.component,suspense:e.suspense,ssContent:e.ssContent&&Tr(e.ssContent),ssFallback:e.ssFallback&&Tr(e.ssFallback),placeholder:e.placeholder,el:e.el,anchor:e.anchor,ctx:e.ctx,ce:e.ce,cacheIndex:e.cacheIndex};return h&&r&&Yr(p,h.clone(p)),p}function Of(e=" ",t=0){return ut(lu,null,e,t)}function tr(e="",t=!1){return t?(F0(),li(dt,null,e)):ut(dt,null,e)}function Sn(e){return e==null||typeof e=="boolean"?ut(dt):Ie(e)?ut(Ct,null,e.slice()):ci(e)?Zn(e):ut(lu,null,String(e))}function Zn(e){return e.el===null&&e.patchFlag!==-1||e.memo?e:Tr(e)}function Ls(e,t){let n=0;const{shapeFlag:r}=e;if(t==null)t=null;else if(Ie(t))n=16;else if(typeof t=="object")if(r&65){const a=t.default;a&&(a._c&&(a._d=!1),Ls(e,a()),a._c&&(a._d=!0));return}else{n=32;const a=t._;!a&&!Df(t)?t._ctx=Ht:a===3&&Ht&&(Ht.slots._===1?t._=1:(t._=2,e.patchFlag|=1024))}else if(We(t)){if(r&65){Ls(e,{default:t});return}t={default:t,_ctx:Ht},n=32}else t=String(t),r&64?(n=16,t=[Of(t)]):n=8;e.children=t,e.shapeFlag|=n}function K5(...e){const t={};for(let n=0;n<e.length;n++){const r=e[n];for(const a in r)if(a==="class")t.class!==r.class&&(t.class=ma([t.class,r.class]));else if(a==="style")t.style=eu([t.style,r.style]);else if(Xs(a)){const i=t[a],l=r[a];l&&i!==l&&!(Ie(i)&&i.includes(l))?t[a]=i?[].concat(i,l):l:l==null&&i==null&&!Ys(a)&&(t[a]=l)}else a!==""&&(t[a]=r[a])}return t}function vn(e,t,n,r=null){an(e,t,7,[n,r])}const X5=wf();let Hf=0;function Y5(){return Hf}function Z5(e,t,n){const r=e.type,a=(t?t.appContext:e.appContext)||X5,i={uid:Hf++,vnode:e,type:r,parent:t,appContext:a,root:null,next:null,subTree:null,effect:null,update:null,job:null,scope:new Rh(!0),render:null,proxy:null,exposed:null,exposeProxy:null,withProxy:null,provides:t?t.provides:Object.create(a.provides),ids:t?t.ids:["",0,0],accessCache:null,renderCache:[],components:null,directives:null,propsOptions:zf(r,a),emitsOptions:kf(r,a),emit:null,emitted:null,propsDefaults:g0,inheritAttrs:r.inheritAttrs,ctx:g0,data:g0,props:g0,attrs:g0,slots:g0,refs:g0,setupState:g0,setupContext:null,suspense:n,suspenseId:n?n.pendingId:0,asyncDep:null,asyncResolved:!1,isMounted:!1,isUnmounted:!1,isDeactivated:!1,bc:null,c:null,bm:null,m:null,bu:null,u:null,um:null,bum:null,da:null,a:null,rtg:null,rtc:null,ec:null,sp:null};return i.ctx={_:i},i.root=t?t.root:i,i.emit=C5.bind(null,i),e.ce&&e.ce(i),i}let mt=null;const jf=()=>mt||Ht;let Is,hi;{const e=Qs(),t=(n,r)=>{let a;return(a=e[n])||(a=e[n]=[]),a.push(r),i=>{a.length>1?a.forEach(l=>l(i)):a[0](i)}};Is=t("__VUE_INSTANCE_SETTERS__",n=>mt=n),hi=t("__VUE_SSR_SETTERS__",n=>fi=n)}const Ai=e=>{const t=mt;return Is(e),e.scope.on(),()=>{e.scope.off(),Is(t)}},z2=()=>{mt&&mt.scope.off(),Is(null)};function Gf(e){return e.vnode.shapeFlag&4}let fi=!1;function J5(e,t=!1,n=!1){t&&hi(t);const{props:r,children:a}=e.vnode,i=Gf(e);B5(e,r,i,t),L5(e,a,n||t);const l=i?Q5(e,t):void 0;return t&&hi(!1),l}function Q5(e,t){const n=e.type;e.accessCache=Object.create(null),e.proxy=new Proxy(e.ctx,x5);const{setup:r}=n;if(r){Nn();const a=e.setupContext=r.length>1?t7(e):null,i=Ai(e),l=ki(r,e,0,[e.props,a]),c=Mh(l);if(Bn(),i(),(c||e.sp)&&!Xa(e)&&bf(e),c){if(l.then(z2,z2),t)return l.then(h=>{hi(!0);try{E2(e,h,t)}finally{hi(!1)}}).catch(h=>{ru(h,e,0,void 0,!0),e.ssrRender=(m,p)=>p("<!---->")});e.asyncDep=l}else E2(e,l)}else Vf(e)}function E2(e,t,n){We(t)?e.type.__ssrInlineRender?e.ssrRender=t:e.render=t:m0(t)&&(e.setupState=nf(t)),Vf(e)}function Vf(e,t,n){const r=e.type;e.render||(e.render=r.render||zn);{const a=Ai(e);Nn();try{y5(e)}finally{Bn(),a()}}}const Wf=Symbol(),e7={get(e,t){return ht(e,"get",""),t===Wf?e:e[t]}};function t7(e){const t=n=>{e.exposed=n||{}};return{attrs:new Proxy(e.attrs,e7),slots:e.slots,emit:e.emit,expose:t}}function cu(e){return e.exposed?e.exposeProxy||(e.exposeProxy=new Proxy(nf(Pd(e.exposed)),{get(t,n){if(n in t)return t[n];if(n in Ya)return Ya[n](e)},has(t,n){return n in t||n in Ya}})):e.proxy}function n7(e,t=!0){return We(e)?e.displayName||e.name:e.name||t&&e.__name}function r7(e){return We(e)&&"__vccOpts"in e}const nt=(e,t)=>Vd(e,t,fi);function cl(e,t,n){try{Rs(-1);const r=arguments.length;return r===2?m0(t)&&!Ie(t)?ci(t)?ut(e,null,[t]):ut(e,t):ut(e,null,t):(r>3?n=Array.prototype.slice.call(arguments,2):r===3&&ci(n)&&(n=[n]),ut(e,t,n))}finally{Rs(1)}}const a7="3.5.47";let ko;const N2=typeof window<"u"&&window.trustedTypes;if(N2)try{ko=N2.createPolicy("vue",{createHTML:e=>e})}catch{}const Uf=ko?e=>ko.createHTML(e):e=>e,i7="http://www.w3.org/2000/svg",s7="http://www.w3.org/1998/Math/MathML",Xn=typeof document<"u"?document:null,B2=Xn&&Xn.createElement("template"),u7={insert:(e,t,n)=>{t.insertBefore(e,n||null)},remove:e=>{const t=e.parentNode;t&&t.removeChild(e)},createElement:(e,t,n,r)=>{const a=t==="svg"?Xn.createElementNS(i7,e):t==="mathml"?Xn.createElementNS(s7,e):n?Xn.createElement(e,{is:n}):Xn.createElement(e);return e==="select"&&r&&r.multiple!=null&&a.setAttribute("multiple",r.multiple),a},createText:e=>Xn.createTextNode(e),createComment:e=>Xn.createComment(e),setText:(e,t)=>{e.nodeValue=t},setElementText:(e,t)=>{e.textContent=t},parentNode:e=>e.parentNode,nextSibling:e=>e.nextSibling,querySelector:e=>Xn.querySelector(e),setScopeId(e,t){e.setAttribute(t,"")},insertStaticContent(e,t,n,r,a,i){const l=n?n.previousSibling:t.lastChild;if(a&&(a===i||a.nextSibling))for(;t.insertBefore(a.cloneNode(!0),n),!(a===i||!(a=a.nextSibling)););else{B2.innerHTML=Uf(r==="svg"?`<svg>${e}</svg>`:r==="mathml"?`<math>${e}</math>`:e);const c=B2.content;if(r==="svg"||r==="mathml"){const h=c.firstChild;for(;h.firstChild;)c.appendChild(h.firstChild);c.removeChild(h)}t.insertBefore(c,n)}return[l?l.nextSibling:t.firstChild,n?n.previousSibling:t.lastChild]}},mr="transition",Ia="animation",mi=Symbol("_vtc"),Kf={name:String,type:String,css:{type:Boolean,default:!0},duration:[String,Number,Object],enterFromClass:String,enterActiveClass:String,enterToClass:String,appearFromClass:String,appearActiveClass:String,appearToClass:String,leaveFromClass:String,leaveActiveClass:String,leaveToClass:String},o7=O0({},hf,Kf),l7=e=>(e.displayName="Transition",e.props=o7,e),q2=l7((e,{slots:t})=>cl(s5,c7(e),t)),Ir=(e,t=[])=>{Ie(e)?e.forEach(n=>n(...t)):e&&e(...t)},F2=e=>e?Ie(e)?e.some(t=>t.length>1):e.length>1:!1;function c7(e){const t={};for(const ie in e)ie in Kf||(t[ie]=e[ie]);if(e.css===!1)return t;const{name:n="v",type:r,duration:a,enterFromClass:i=`${n}-enter-from`,enterActiveClass:l=`${n}-enter-active`,enterToClass:c=`${n}-enter-to`,appearFromClass:h=i,appearActiveClass:m=l,appearToClass:p=c,leaveFromClass:$=`${n}-leave-from`,leaveActiveClass:_=`${n}-leave-active`,leaveToClass:A=`${n}-leave-to`}=e,C=h7(a),F=C&&C[0],H=C&&C[1],{onBeforeEnter:G,onEnter:U,onEnterCancelled:K,onLeave:W,onLeaveCancelled:te,onBeforeAppear:ee=G,onAppear:oe=U,onAppearCancelled:he=K}=t,we=(ie,Le,e0,i0)=>{ie._enterResolve=void 0,ie._enterCancelled=i0,Pr(ie,Le?p:c),Pr(ie,Le?m:l),e0&&e0()},Ne=(ie,Le)=>{ie._leaveResolve=void 0,ie._isLeaving=!1,Pr(ie,$),Pr(ie,A),Pr(ie,_),Le&&Le()},Pe=ie=>(Le,e0)=>{const i0=ie?oe:U,Ze=()=>{Le._enterResolve===Ze&&we(Le,ie,e0)};Le._enterResolve=Ze,Ir(i0,[Le,Ze]),R2(()=>{Pr(Le,ie?h:i),Le._enterResolve===Ze&&(Wn(Le,ie?p:c),F2(i0)||L2(Le,r,F,Ze))})};return O0(t,{onBeforeEnter(ie){Ir(G,[ie]),Wn(ie,i),Wn(ie,l)},onBeforeAppear(ie){Ir(ee,[ie]),Wn(ie,h),Wn(ie,m)},onEnter:Pe(!1),onAppear:Pe(!0),onLeave(ie,Le){ie._isLeaving=!0;const e0=()=>{ie._leaveResolve===e0&&Ne(ie,Le)};ie._leaveResolve=e0,Wn(ie,$),ie._enterCancelled?(Wn(ie,_),O2(ie)):(O2(ie),Wn(ie,_)),R2(()=>{ie._leaveResolve===e0&&(Pr(ie,$),Wn(ie,A),F2(W)||L2(ie,r,H,e0))}),Ir(W,[ie,e0])},onEnterCancelled(ie){we(ie,!1,void 0,!0),Ir(K,[ie])},onAppearCancelled(ie){we(ie,!0,void 0,!0),Ir(he,[ie])},onLeaveCancelled(ie){Ne(ie),Ir(te,[ie])}})}function h7(e){if(e==null)return null;if(m0(e))return[N1(e.enter),N1(e.leave)];{const t=N1(e);return[t,t]}}function N1(e){return md(e)}function Wn(e,t){t.split(/\s+/).forEach(n=>n&&e.classList.add(n)),(e[mi]||(e[mi]=new Set)).add(t)}function Pr(e,t){t.split(/\s+/).forEach(r=>r&&e.classList.remove(r));const n=e[mi];n&&(n.delete(t),n.size||(e[mi]=void 0))}function R2(e){requestAnimationFrame(()=>{requestAnimationFrame(e)})}let f7=0;function L2(e,t,n,r){const a=e._endId=++f7,i=()=>{a===e._endId&&r()};if(n!=null)return setTimeout(i,n);const{type:l,timeout:c,propCount:h}=m7(e,t);if(!l)return r();const m=l+"end";let p=0;const $=()=>{e.removeEventListener(m,_),i()},_=A=>{A.target===e&&++p>=h&&$()};setTimeout(()=>{p<h&&$()},c+1),e.addEventListener(m,_)}function m7(e,t){const n=window.getComputedStyle(e),r=C=>(n[C]||"").split(", "),a=r(`${mr}Delay`),i=r(`${mr}Duration`),l=I2(a,i),c=r(`${Ia}Delay`),h=r(`${Ia}Duration`),m=I2(c,h);let p=null,$=0,_=0;t===mr?l>0&&(p=mr,$=l,_=i.length):t===Ia?m>0&&(p=Ia,$=m,_=h.length):($=Math.max(l,m),p=$>0?l>m?mr:Ia:null,_=p?p===mr?i.length:h.length:0);const A=p===mr&&/\b(?:transform|all)(?:,|$)/.test(r(`${mr}Property`).toString());return{type:p,timeout:$,propCount:_,hasTransform:A}}function I2(e,t){for(;e.length<t.length;)e=e.concat(e);return Math.max(...t.map((n,r)=>P2(n)+P2(e[r])))}function P2(e){return e==="auto"?0:Number(e.slice(0,-1).replace(",","."))*1e3}function O2(e){return(e?e.ownerDocument:document).body.offsetHeight}function d7(e,t,n){const r=e[mi];r&&(t=(t?[t,...r]:[...r]).join(" ")),t==null?e.removeAttribute("class"):n?e.setAttribute("class",t):e.className=t}const H2=Symbol("_vod"),p7=Symbol("_vsh"),b7=Symbol(""),g7=/(?:^|;)\s*display\s*:/;function $7(e,t,n){const r=e.style,a=A0(n);let i=!1;if(n&&!a){if(t)if(A0(t))for(const l of t.split(";")){const c=l.slice(0,l.indexOf(":")).trim();n[c]==null&&ja(r,c,"")}else for(const l in t)n[l]==null&&ja(r,l,"");for(const l in n){l==="display"&&(i=!0);const c=n[l];c!=null?y7(e,l,!A0(t)&&t?t[l]:void 0,c)||ja(r,l,c):ja(r,l,"")}}else if(a){if(t!==n){const l=r[b7];l&&(n+=";"+l),r.cssText=n,i=g7.test(n)}}else t&&e.removeAttribute("style");H2 in e&&((!a||t!==n)&&(e[H2]=i?r.display:""),e[p7]&&(r.display="none"))}const cs=/\s*!important$/;function ja(e,t,n){if(Ie(n))n.forEach(r=>ja(e,t,r));else if(n==null&&(n=""),t.startsWith("--"))cs.test(n)?e.setProperty(t,n.replace(cs,""),"important"):e.setProperty(t,n);else{const r=x7(e,t);cs.test(n)?e.setProperty(Jr(r),n.replace(cs,""),"important"):e[r]=n}}const j2=["Webkit","Moz","ms"],B1={};function x7(e,t){const n=B1[t];if(n)return n;let r=Mt(t);if(r!=="filter"&&r in e)return B1[t]=r;r=Js(r);for(let a=0;a<j2.length;a++){const i=j2[a]+r;if(i in e)return B1[t]=i}return t}function y7(e,t,n,r){return e.tagName==="TEXTAREA"&&(t==="width"||t==="height")&&A0(r)&&n===r}const G2="http://www.w3.org/1999/xlink";function V2(e,t,n,r,a,i=xd(t)){r&&t.startsWith("xlink:")?n==null?e.removeAttributeNS(G2,t.slice(6,t.length)):e.setAttributeNS(G2,t,n):n==null||i&&!Bh(n)?e.removeAttribute(t):e.setAttribute(t,i?"":En(n)?String(n):n)}function W2(e,t,n,r,a){if(t==="innerHTML"||t==="textContent"){n!=null&&(e[t]=t==="innerHTML"?Uf(n):n);return}const i=e.tagName;if(t==="value"&&i!=="PROGRESS"&&!i.includes("-")){const c=i==="OPTION"?e.getAttribute("value")||"":e.value,h=n==null?e.type==="checkbox"?"on":"":String(n);(c!==h||!("_value"in e))&&(e.value=h),n==null&&e.removeAttribute(t),e._value=n;return}let l=!1;if(n===""||n==null){const c=typeof e[t];c==="boolean"?n=Bh(n):n==null&&c==="string"?(n="",l=!0):c==="number"&&(n=0,l=!0)}try{e[t]=n}catch{}l&&e.removeAttribute(a||t)}function ca(e,t,n,r){e.addEventListener(t,n,r)}function v7(e,t,n,r){e.removeEventListener(t,n,r)}const U2=Symbol("_vei");function _7(e,t,n,r,a=null){const i=e[U2]||(e[U2]={}),l=i[t];if(r&&l)l.value=r;else{const[c,h]=S7(t);if(r){const m=i[t]=C7(r,a);ca(e,c,m,h)}else l&&(v7(e,c,l,h),i[t]=void 0)}}const w7=/(Once|Passive|Capture)$/,k7=/^on:?(?:Once|Passive|Capture)$/;function S7(e){let t,n;for(;(n=e.match(w7))&&!k7.test(e);)t||(t={}),e=e.slice(0,e.length-n[1].length),t[n[1].toLowerCase()]=!0;return[e[2]===":"?e.slice(3):Jr(e.slice(2)),t]}let q1=0;const A7=Promise.resolve(),T7=()=>q1||(A7.then(()=>q1=0),q1=Date.now());function C7(e,t){const n=r=>{if(!r._vts)r._vts=Date.now();else if(r._vts<=n.attached)return;const a=n.value;if(Ie(a)){const i=r.stopImmediatePropagation;r.stopImmediatePropagation=()=>{i.call(r),r._stopped=!0};const l=a.slice(),c=[r];for(let h=0;h<l.length&&!r._stopped;h++){const m=l[h];m&&an(m,t,5,c)}}else an(a,t,5,[r])};return n.value=e,n.attached=T7(),n}const K2=e=>e.charCodeAt(0)===111&&e.charCodeAt(1)===110&&e.charCodeAt(2)>96&&e.charCodeAt(2)<123,D7=(e,t,n,r,a,i)=>{const l=a==="svg";t==="class"?d7(e,r,l):t==="style"?$7(e,n,r):Xs(t)?Ys(t)||_7(e,t,n,r,i):(t[0]==="."?(t=t.slice(1),!0):t[0]==="^"?(t=t.slice(1),!1):M7(e,t,r,l))?(W2(e,t,r),!e.tagName.includes("-")&&(t==="value"||t==="checked"||t==="selected")&&V2(e,t,r,l,i,t!=="value")):e._isVueCE&&(z7(e,t)||e._def.__asyncLoader&&(/[A-Z]/.test(t)||!A0(r)))?W2(e,Mt(t),r,i,t):(t==="true-value"?e._trueValue=r:t==="false-value"&&(e._falseValue=r),V2(e,t,r,l))};function M7(e,t,n,r){if(r)return!!(t==="innerHTML"||t==="textContent"||t in e&&K2(t)&&We(n));if(t==="spellcheck"||t==="draggable"||t==="translate"||t==="autocorrect"||t==="sandbox"&&e.tagName==="IFRAME"||t==="form"||t==="list"&&e.tagName==="INPUT"||t==="type"&&e.tagName==="TEXTAREA")return!1;if(t==="width"||t==="height"){const a=e.tagName;if(a==="IMG"||a==="VIDEO"||a==="CANVAS"||a==="SOURCE")return!1}return K2(t)&&A0(n)?!1:t in e}function z7(e,t){const n=e._def.props;if(!n)return!1;const r=Mt(t);return Array.isArray(n)?n.some(a=>Mt(a)===r):Object.keys(n).some(a=>Mt(a)===r)}const X2=e=>{const t=e.props["onUpdate:modelValue"]||!1;return Ie(t)?n=>ks(t,n):t};function E7(e){e.target.composing=!0}function Y2(e){const t=e.target;t.composing&&(t.composing=!1,t.dispatchEvent(new Event("input")))}const hs=Symbol("_assign"),fs=Symbol("_initialValue");function F1(e,t,n){return t&&(e=e.trim()),n&&(e=Qo(e)),e}const N7={created(e,{modifiers:{lazy:t,trim:n,number:r}},a){e.parentNode&&(e.type==="text"?e[fs]=e.defaultValue.replace(/[\r\n]/g,""):e.type==="textarea"&&(e[fs]=e.defaultValue.replace(/\r\n?/g,`
`))),e[hs]=X2(a);const i=r||a.props&&a.props.type==="number";ca(e,t?"change":"input",l=>{l.target.composing||e[hs](F1(e.value,n,i))}),(n||i)&&ca(e,"change",()=>{e.value=F1(e.value,n,i)}),t||(ca(e,"compositionstart",E7),ca(e,"compositionend",Y2),ca(e,"change",Y2))},mounted(e,{value:t,modifiers:{trim:n,number:r}}){const a=t??"",i=e[fs];delete e[fs],i!==void 0&&(e.type==="text"||e.type==="textarea")&&e.value!==i?e[hs](F1(e.value,n,r)):e.value=a},beforeUpdate(e,{value:t,oldValue:n,modifiers:{lazy:r,trim:a,number:i}},l){if(e[hs]=X2(l),e.composing)return;const c=(i||e.type==="number")&&!/^0\d/.test(e.value)?Qo(e.value):e.value,h=t??"";if(c===h)return;const m=e.getRootNode();(m instanceof Document||m instanceof ShadowRoot)&&m.activeElement===e&&e.type!=="range"&&(r&&t===n||a&&e.value.trim()===h)||(e.value=h)}},B7=["ctrl","shift","alt","meta"],q7={stop:e=>e.stopPropagation(),prevent:e=>e.preventDefault(),self:e=>e.target!==e.currentTarget,ctrl:e=>!e.ctrlKey,shift:e=>!e.shiftKey,alt:e=>!e.altKey,meta:e=>!e.metaKey,left:e=>"button"in e&&e.button!==0,middle:e=>"button"in e&&e.button!==1,right:e=>"button"in e&&e.button!==2,exact:(e,t)=>B7.some(n=>e[`${n}Key`]&&!t.includes(n))},F7=(e,t)=>{if(!e)return e;const n=e._withMods||(e._withMods={}),r=t.join(".");return n[r]||(n[r]=((a,...i)=>{for(let l=0;l<t.length;l++){const c=q7[t[l]];if(c&&c(a,t))return}return e(a,...i)}))},R7=O0({patchProp:D7},u7);let Z2;function L7(){return Z2||(Z2=P5(R7))}const I7=((...e)=>{const t=L7().createApp(...e),{mount:n}=t;return t.mount=r=>{const a=O7(r);if(!a)return;const i=t._component;!We(i)&&!i.render&&!i.template&&(i.template=a.innerHTML),a.nodeType===1&&(a.textContent="");const l=n(a,!1,P7(a));return a instanceof Element&&(a.removeAttribute("v-cloak"),a.setAttribute("data-v-app","")),l},t});function P7(e){if(e instanceof SVGElement)return"svg";if(typeof MathMLElement=="function"&&e instanceof MathMLElement)return"mathml"}function O7(e){return A0(e)?document.querySelector(e):e}const ha=typeof document<"u";function Xf(e){return typeof e=="object"||"displayName"in e||"props"in e||"__vccOpts"in e}function H7(e){return e.__esModule||e[Symbol.toStringTag]==="Module"||e.default&&Xf(e.default)}const f0=Object.assign;function R1(e,t){const n={};for(const r in t){const a=t[r];n[r]=pn(a)?a.map(e):e(a)}return n}const Ja=()=>{},pn=Array.isArray;function J2(e,t){const n={};for(const r in e)n[r]=r in t?t[r]:e[r];return n}const Yf=/#/g,j7=/&/g,G7=/\//g,V7=/=/g,W7=/\?/g,Zf=/\+/g,U7=/%5B/g,K7=/%5D/g,Jf=/%5E/g,X7=/%60/g,Qf=/%7B/g,Y7=/%7C/g,e3=/%7D/g,Z7=/%20/g;function hl(e){return e==null?"":encodeURI(""+e).replace(Y7,"|").replace(U7,"[").replace(K7,"]")}function J7(e){return hl(e).replace(Qf,"{").replace(e3,"}").replace(Jf,"^")}function So(e){return hl(e).replace(Zf,"%2B").replace(Z7,"+").replace(Yf,"%23").replace(j7,"%26").replace(X7,"`").replace(Qf,"{").replace(e3,"}").replace(Jf,"^")}function Q7(e){return So(e).replace(V7,"%3D")}function e8(e){return hl(e).replace(Yf,"%23").replace(W7,"%3F")}function t8(e){return e8(e).replace(G7,"%2F")}function di(e){if(e==null)return null;try{return decodeURIComponent(""+e)}catch{}return""+e}const n8=/\/$/,r8=e=>e.replace(n8,"");function L1(e,t,n="/"){let r,a={},i="",l="";const c=t.indexOf("#");let h=t.indexOf("?");return h=c>=0&&h>c?-1:h,h>=0&&(r=t.slice(0,h),i=t.slice(h,c>0?c:t.length),a=e(i.slice(1))),c>=0&&(r=r||t.slice(0,c),l=t.slice(c,t.length)),r=u8(r??t,n),{fullPath:r+i+l,path:r,query:a,hash:di(l)}}function a8(e,t){const n=t.query?e(t.query):"";return t.path+(n&&"?")+n+(t.hash||"")}function Q2(e,t){return!t||!e.toLowerCase().startsWith(t.toLowerCase())?e:e.slice(t.length)||"/"}function i8(e,t,n){const r=t.matched.length-1,a=n.matched.length-1;return r>-1&&r===a&&$a(t.matched[r],n.matched[a])&&t3(t.params,n.params)&&e(t.query)===e(n.query)&&t.hash===n.hash}function $a(e,t){return(e.aliasOf||e)===(t.aliasOf||t)}function t3(e,t){if(Object.keys(e).length!==Object.keys(t).length)return!1;for(var n in e)if(!s8(e[n],t[n]))return!1;return!0}function s8(e,t){return pn(e)?e4(e,t):pn(t)?e4(t,e):e?.valueOf()===t?.valueOf()}function e4(e,t){return pn(t)?e.length===t.length&&e.every((n,r)=>n===t[r]):e.length===1&&e[0]===t}function u8(e,t){if(e.startsWith("/"))return e;if(!e)return t;const n=t.split("/"),r=e.split("/"),a=r[r.length-1];(a===".."||a===".")&&r.push("");let i=n.length-1,l,c;for(l=0;l<r.length;l++)if(c=r[l],c!==".")if(c==="..")i>1&&i--;else break;return n.slice(0,i).join("/")+"/"+r.slice(l).join("/")}const dr={path:"/",name:void 0,params:{},query:{},hash:"",fullPath:"/",matched:[],meta:{},redirectedFrom:void 0};let Ao=(function(e){return e.pop="pop",e.push="push",e})({}),I1=(function(e){return e.back="back",e.forward="forward",e.unknown="",e})({});function o8(e){if(!e)if(ha){const t=document.querySelector("base");e=t&&t.getAttribute("href")||"/",e=e.replace(/^\w+:\/\/[^\/]+/,"")}else e="/";return e[0]!=="/"&&e[0]!=="#"&&(e="/"+e),r8(e)}const l8=/^[^#]+#/;function c8(e,t){return e.replace(l8,"#")+t}function h8(e,t){const n=document.documentElement.getBoundingClientRect(),r=e.getBoundingClientRect();return{behavior:t.behavior,left:r.left-n.left-(t.left||0),top:r.top-n.top-(t.top||0)}}const hu=()=>({left:window.scrollX,top:window.scrollY});function f8(e){let t;if("el"in e){const n=e.el,r=typeof n=="string"&&n.startsWith("#"),a=typeof n=="string"?r?document.getElementById(n.slice(1)):document.querySelector(n):n;if(!a)return;t=h8(a,e)}else t=e;"scrollBehavior"in document.documentElement.style?window.scrollTo(t):window.scrollTo(t.left!=null?t.left:window.scrollX,t.top!=null?t.top:window.scrollY)}function t4(e,t){return(history.state?history.state.position-t:-1)+e}const To=new Map;function m8(e,t){To.set(e,t)}function d8(e){const t=To.get(e);return To.delete(e),t}function p8(e){return typeof e=="string"||e&&typeof e=="object"}function n3(e){return typeof e=="string"||typeof e=="symbol"}let R0=(function(e){return e[e.MATCHER_NOT_FOUND=1]="MATCHER_NOT_FOUND",e[e.NAVIGATION_GUARD_REDIRECT=2]="NAVIGATION_GUARD_REDIRECT",e[e.NAVIGATION_ABORTED=4]="NAVIGATION_ABORTED",e[e.NAVIGATION_CANCELLED=8]="NAVIGATION_CANCELLED",e[e.NAVIGATION_DUPLICATED=16]="NAVIGATION_DUPLICATED",e})({});const r3=Symbol("");R0.MATCHER_NOT_FOUND+"",R0.NAVIGATION_GUARD_REDIRECT+"",R0.NAVIGATION_ABORTED+"",R0.NAVIGATION_CANCELLED+"",R0.NAVIGATION_DUPLICATED+"";function xa(e,t){return f0(new Error,{type:e,[r3]:!0},t)}function Un(e,t){return e instanceof Error&&r3 in e&&(t==null||!!(e.type&t))}const b8=["params","query","hash"];function g8(e){if(typeof e=="string")return e;if(e.path!=null)return e.path;const t={};for(const n of b8)n in e&&(t[n]=e[n]);return JSON.stringify(t,null,2)}function $8(e){const t={};if(e===""||e==="?")return t;const n=(e[0]==="?"?e.slice(1):e).split("&");for(let r=0;r<n.length;++r){const a=n[r].replace(Zf," "),i=a.indexOf("="),l=di(i<0?a:a.slice(0,i)),c=i<0?null:di(a.slice(i+1));if(l in t){let h=t[l];pn(h)||(h=t[l]=[h]),h.push(c)}else t[l]=c}return t}function n4(e){let t="";for(let n in e){const r=e[n];if(n=Q7(n),r==null){r!==void 0&&(t+=(t.length?"&":"")+n);continue}(pn(r)?r.map(a=>a&&So(a)):[r&&So(r)]).forEach(a=>{a!==void 0&&(t+=(t.length?"&":"")+n,a!=null&&(t+="="+a))})}return t}function x8(e){const t={};for(const n in e){const r=e[n];r!==void 0&&(t[n]=pn(r)?r.map(a=>a==null?null:""+a):r==null?r:""+r)}return t}const y8=Symbol(""),r4=Symbol(""),fu=Symbol(""),fl=Symbol(""),Co=Symbol("");function Pa(){let e=[];function t(r){return e.push(r),()=>{const a=e.indexOf(r);a>-1&&e.splice(a,1)}}function n(){e=[]}return{add:t,list:()=>e.slice(),reset:n}}function $r(e,t,n,r,a,i=l=>l()){const l=r&&(r.enterCallbacks[a]=r.enterCallbacks[a]||[]);return()=>new Promise((c,h)=>{const m=_=>{_===!1?h(xa(R0.NAVIGATION_ABORTED,{from:n,to:t})):_ instanceof Error?h(_):p8(_)?h(xa(R0.NAVIGATION_GUARD_REDIRECT,{from:t,to:_})):(l&&r.enterCallbacks[a]===l&&typeof _=="function"&&l.push(_),c())},p=i(()=>e.call(r&&r.instances[a],t,n,m));let $=Promise.resolve(p);e.length<3&&($=$.then(m)),$.catch(_=>h(_))})}function P1(e,t,n,r,a=i=>i()){const i=[];for(const l of e)for(const c in l.components){let h=l.components[c];if(!(t!=="beforeRouteEnter"&&!l.instances[c]))if(Xf(h)){const m=(h.__vccOpts||h)[t];m&&i.push($r(m,n,r,l,c,a))}else{let m=h();i.push(()=>m.then(p=>{if(!p)throw new Error(`Couldn't resolve component "${c}" at "${l.path}"`);const $=H7(p)?p.default:p;l.mods[c]=p,l.components[c]=$;const _=($.__vccOpts||$)[t];return _&&$r(_,n,r,l,c,a)()}))}}return i}function v8(e,t){const n=[],r=[],a=[],i=Math.max(t.matched.length,e.matched.length);for(let l=0;l<i;l++){const c=t.matched[l];c&&(e.matched.find(m=>$a(m,c))?r.push(c):n.push(c));const h=e.matched[l];h&&(t.matched.find(m=>$a(m,h))||a.push(h))}return[n,r,a]}let _8=()=>location.protocol+"//"+location.host;function a3(e,t){const{pathname:n,search:r,hash:a}=t,i=e.indexOf("#");if(i>-1){let l=a.includes(e.slice(i))?e.slice(i).length:1,c=a.slice(l);return c[0]!=="/"&&(c="/"+c),Q2(c,"")}return Q2(n,e)+r+a}function w8(e,t,n,r){let a=[],i=[],l=null;const c=({state:_})=>{const A=a3(e,location),C=n.value,F=t.value;let H=0;if(_){if(n.value=A,t.value=_,l&&l===C){l=null;return}H=F?_.position-F.position:0}else r(A);a.forEach(G=>{G(n.value,C,{delta:H,type:Ao.pop,direction:H?H>0?I1.forward:I1.back:I1.unknown})})};function h(){l=n.value}function m(_){a.push(_);const A=()=>{const C=a.indexOf(_);C>-1&&a.splice(C,1)};return i.push(A),A}function p(){if(document.visibilityState==="hidden"){const{history:_}=window;if(!_.state)return;_.replaceState(f0({},_.state,{scroll:hu()}),"")}}function $(){for(const _ of i)_();i=[],window.removeEventListener("popstate",c),window.removeEventListener("pagehide",p),document.removeEventListener("visibilitychange",p)}return window.addEventListener("popstate",c),window.addEventListener("pagehide",p),document.addEventListener("visibilitychange",p),{pauseListeners:h,listen:m,destroy:$}}function a4(e,t,n,r=!1,a=!1){return{back:e,current:t,forward:n,replaced:r,position:window.history.length,scroll:a?hu():null}}function k8(e){const{history:t,location:n}=window,r={value:a3(e,n)},a={value:t.state};a.value||i(r.value,{back:null,current:r.value,forward:null,position:t.length-1,replaced:!0,scroll:null},!0);function i(h,m,p){const $=e.indexOf("#"),_=$>-1?(n.host&&document.querySelector("base")?e:e.slice($))+h:_8()+e+h;try{t[p?"replaceState":"pushState"](m,"",_),a.value=m}catch(A){console.error(A),n[p?"replace":"assign"](_)}}function l(h,m){i(h,f0({},t.state,a4(a.value.back,h,a.value.forward,!0),m,{position:a.value.position}),!0),r.value=h}function c(h,m){const p=f0({},a.value,t.state,{forward:h,scroll:hu()});i(p.current,p,!0),i(h,f0({},a4(r.value,h,null),{position:p.position+1},m),!1),r.value=h}return{location:r,state:a,push:c,replace:l}}function S8(e){e=o8(e);const t=k8(e),n=w8(e,t.state,t.location,t.replace);function r(i,l=!0){l||n.pauseListeners(),history.go(i)}const a=f0({location:"",base:e,go:r,createHref:c8.bind(null,e)},t,n);return Object.defineProperty(a,"location",{enumerable:!0,get:()=>t.location.value}),Object.defineProperty(a,"state",{enumerable:!0,get:()=>t.state.value}),a}function A8(e){return e=location.host?e||location.pathname+location.search:"",e.includes("#")||(e+="#"),S8(e)}let _n=(function(e){return e[e.Static=0]="Static",e[e.Param=1]="Param",e[e.Group=2]="Group",e})({});var et=(function(e){return e[e.Static=0]="Static",e[e.Param=1]="Param",e[e.ParamRegExp=2]="ParamRegExp",e[e.ParamRegExpEnd=3]="ParamRegExpEnd",e[e.EscapeNext=4]="EscapeNext",e})(et||{});const T8={type:_n.Static,value:""},C8=/[a-zA-Z0-9_]/;function D8(e){if(!e)return[[]];if(e==="/")return[[T8]];if(!e.startsWith("/"))throw new Error(`Invalid path "${e}"`);function t(A){throw new Error(`ERR (${n})/"${m}": ${A}`)}let n=et.Static,r=n;const a=[];let i;function l(){i&&a.push(i),i=[]}let c=0,h,m="",p="";function $(){m&&(n===et.Static?i.push({type:_n.Static,value:m}):n===et.Param||n===et.ParamRegExp||n===et.ParamRegExpEnd?(i.length>1&&(h==="*"||h==="+")&&t(`A repeatable param (${m}) must be alone in its segment. eg: '/:ids+.`),i.push({type:_n.Param,value:m,regexp:p,repeatable:h==="*"||h==="+",optional:h==="*"||h==="?"})):t("Invalid state to consume buffer"),m="")}function _(){m+=h}for(;c<e.length;){if(h=e[c++],h==="\\"&&n!==et.ParamRegExp){r=n,n=et.EscapeNext;continue}switch(n){case et.Static:h==="/"?(m&&$(),l()):h===":"?($(),n=et.Param):_();break;case et.EscapeNext:_(),n=r;break;case et.Param:h==="("?n=et.ParamRegExp:C8.test(h)?_():($(),n=et.Static,h!=="*"&&h!=="?"&&h!=="+"&&c--);break;case et.ParamRegExp:h===")"?p[p.length-1]=="\\"?p=p.slice(0,-1)+h:n=et.ParamRegExpEnd:p+=h;break;case et.ParamRegExpEnd:$(),n=et.Static,h!=="*"&&h!=="?"&&h!=="+"&&c--,p="";break;default:t("Unknown state");break}}return n===et.ParamRegExp&&t(`Unfinished custom RegExp for param "${m}"`),$(),l(),a}const i4="[^/]+?",M8={sensitive:!1,strict:!1,start:!0,end:!0};var St=(function(e){return e[e._multiplier=10]="_multiplier",e[e.Root=90]="Root",e[e.Segment=40]="Segment",e[e.SubSegment=30]="SubSegment",e[e.Static=40]="Static",e[e.Dynamic=20]="Dynamic",e[e.BonusCustomRegExp=10]="BonusCustomRegExp",e[e.BonusWildcard=-50]="BonusWildcard",e[e.BonusRepeatable=-20]="BonusRepeatable",e[e.BonusOptional=-8]="BonusOptional",e[e.BonusStrict=.7000000000000001]="BonusStrict",e[e.BonusCaseSensitive=.25]="BonusCaseSensitive",e})(St||{});const s4=/[.+*?^${}()[\]/\\|]/g;function z8(e,t){const n=f0({},M8,t),r=[];let a=n.start?"^":"";const i=[],l=e.some(p=>p.some($=>$.type===_n.Param&&/\\[1-9k]/.test($.regexp||"")));for(const p of e){const $=p.length?[]:[St.Root];n.strict&&!p.length&&(a+="/");for(let _=0;_<p.length;_++){const A=p[_];let C=St.Segment+(n.sensitive?St.BonusCaseSensitive:0);if(A.type===_n.Static)_||(a+="/"),a+=A.value.replace(s4,"\\$&"),C+=St.Static;else if(A.type===_n.Param){const{value:F,repeatable:H,optional:G,regexp:U}=A;i.push({name:F,repeatable:H,optional:G});const K=U||i4;if(K!==i4){C+=St.BonusCustomRegExp;try{`${K}`}catch(oe){throw new Error(`Invalid custom RegExp for param "${F}" (${K}): `+oe.message)}}let W=H?`((?:${K})(?:/(?:${K}))*)`:`(${K})`;const te=p[_+1],ee=p[_+2];!l&&!U&&!H&&ee&&ee.type===_n.Param&&!ee.regexp&&te.type===_n.Static&&(W=`([^/](?:(?!${te.value.replace(s4,"\\$&")})[^/])*)`),_||(W=G&&p.length<2?`(?:/${W})`:"/"+W),G&&(W+="?"),a+=W,C+=St.Dynamic,G&&(C+=St.BonusOptional),H&&(C+=St.BonusRepeatable),K===".*"&&(C+=St.BonusWildcard)}$.push(C)}r.push($)}if(n.strict&&n.end){const p=r.length-1;r[p][r[p].length-1]+=St.BonusStrict}n.strict||(a+="/?"),n.end?a+="$":n.strict&&!a.endsWith("/")&&(a+="(?:/|$)");const c=new RegExp(a,n.sensitive?"":"i");function h(p){const $=p.match(c),_={};if(!$)return null;for(let A=1;A<$.length;A++){const C=$[A]||"",F=i[A-1];_[F.name]=C&&F.repeatable?C.split("/"):C}return _}function m(p){let $="",_=!1;for(const A of e){(!_||!$.endsWith("/"))&&($+="/"),_=!1;for(const C of A)if(C.type===_n.Static)$+=C.value;else if(C.type===_n.Param){const{value:F,repeatable:H,optional:G}=C,U=F in p?p[F]:"";if(pn(U)&&!H)throw new Error(`Provided param "${F}" is an array but it is not repeatable (* or + modifiers)`);const K=pn(U)?U.join("/"):U;if(!K)if(G)A.length<2&&($.endsWith("/")?$=$.slice(0,-1):_=!0);else throw new Error(`Missing required param "${F}"`);$+=K}}return $||"/"}return{re:c,score:r,keys:i,parse:h,stringify:m}}function E8(e,t){let n=0;for(;n<e.length&&n<t.length;){const r=t[n]-e[n];if(r)return r;n++}return e.length<t.length?e.length===1&&e[0]===St.Static+St.Segment?-1:1:e.length>t.length?t.length===1&&t[0]===St.Static+St.Segment?1:-1:0}function i3(e,t){let n=0;const r=e.score,a=t.score;for(;n<r.length&&n<a.length;){const i=E8(r[n],a[n]);if(i)return i;n++}if(Math.abs(a.length-r.length)===1){if(u4(r))return 1;if(u4(a))return-1}return a.length-r.length}function u4(e){const t=e[e.length-1];return e.length>0&&t[t.length-1]<0}const N8={strict:!1,end:!0,sensitive:!1};function B8(e,t,n){const r=z8(D8(e.path),n),a=f0(r,{record:e,parent:t,children:[],alias:[]});return t&&!a.record.aliasOf==!t.record.aliasOf&&t.children.push(a),a}function q8(e,t){const n=[],r=new Map;t=J2(N8,t);function a($){return r.get($)}function i($,_,A){const C=!A,F=l4($);F.aliasOf=A&&A.record;const H=J2(t,$),G=[F];if("alias"in $){const W=typeof $.alias=="string"?[$.alias]:$.alias;for(const te of W)G.push(l4(f0({},F,{components:A?A.record.components:F.components,path:te,aliasOf:A?A.record:F})))}let U,K;for(const W of G){const{path:te}=W;if(_&&te[0]!=="/"){const ee=_.record.path,oe=ee[ee.length-1]==="/"?"":"/";W.path=_.record.path+(te&&oe+te)}if(U=B8(W,_,H),A?A.alias.push(U):(K=K||U,K!==U&&K.alias.push(U),C&&$.name&&!c4(U)&&l($.name)),s3(U)&&h(U),F.children){const ee=F.children;for(let oe=0;oe<ee.length;oe++)i(ee[oe],U,A&&A.children[oe])}A=A||U}return K?()=>{l(K)}:Ja}function l($){if(n3($)){const _=r.get($);_&&(r.delete($),n.splice(n.indexOf(_),1),_.children.forEach(l),_.alias.forEach(l))}else{const _=n.indexOf($);_>-1&&(n.splice(_,1),$.record.name&&r.delete($.record.name),$.children.forEach(l),$.alias.forEach(l))}}function c(){return n}function h($){const _=L8($,n);n.splice(_,0,$),$.record.name&&!c4($)&&r.set($.record.name,$)}function m($,_){let A,C={},F,H;if("name"in $&&$.name){if(A=r.get($.name),!A)throw xa(R0.MATCHER_NOT_FOUND,{location:$});H=A.record.name,C=f0(o4(_.params,A.keys.filter(K=>!K.optional).concat(A.parent?A.parent.keys.filter(K=>K.optional):[]).map(K=>K.name)),$.params&&o4($.params,A.keys.map(K=>K.name))),F=A.stringify(C)}else if($.path!=null)F=$.path,A=n.find(K=>K.re.test(F)),A&&(C=A.parse(F),H=A.record.name);else{if(A=_.name?r.get(_.name):n.find(K=>K.re.test(_.path)),!A)throw xa(R0.MATCHER_NOT_FOUND,{location:$,currentLocation:_});H=A.record.name,C=f0({},_.params,$.params),F=A.stringify(C)}const G=[];let U=A;for(;U;)G.unshift(U.record),U=U.parent;return{name:H,path:F,params:C,matched:G,meta:R8(G)}}e.forEach($=>i($));function p(){n.length=0,r.clear()}return{addRoute:i,resolve:m,removeRoute:l,clearRoutes:p,getRoutes:c,getRecordMatcher:a}}function o4(e,t){const n={};for(const r of t)r in e&&(n[r]=e[r]);return n}function l4(e){const t={path:e.path,redirect:e.redirect,name:e.name,meta:e.meta||{},aliasOf:e.aliasOf,beforeEnter:e.beforeEnter,props:F8(e),children:e.children||[],instances:{},leaveGuards:new Set,updateGuards:new Set,enterCallbacks:{},components:"components"in e?e.components||null:e.component&&{default:e.component}};return Object.defineProperty(t,"mods",{value:{}}),t}function F8(e){const t={},n=e.props||!1;if("component"in e)t.default=n;else for(const r in e.components)t[r]=typeof n=="object"?n[r]:n;return t}function c4(e){for(;e;){if(e.record.aliasOf)return!0;e=e.parent}return!1}function R8(e){return e.reduce((t,n)=>f0(t,n.meta),{})}function L8(e,t){let n=0,r=t.length;for(;n!==r;){const i=n+r>>1;i3(e,t[i])<0?r=i:n=i+1}const a=I8(e);return a&&(r=t.lastIndexOf(a,r-1)),r}function I8(e){let t=e;for(;t=t.parent;)if(s3(t)&&i3(e,t)===0)return t}function s3({record:e}){return!!(e.name||e.components&&Object.keys(e.components).length||e.redirect)}function h4(e){const t=fn(fu),n=fn(fl),r=nt(()=>{const h=S0(e.to);return t.resolve(h)}),a=nt(()=>{const{matched:h}=r.value,{length:m}=h,p=h[m-1],$=n.matched;if(!p||!$.length)return-1;const _=$.findIndex($a.bind(null,p));if(_>-1)return _;const A=f4(h[m-2]);return m>1&&f4(p)===A&&$[$.length-1].path!==A?$.findIndex($a.bind(null,h[m-2])):_}),i=nt(()=>a.value>-1&&G8(n.params,r.value.params)),l=nt(()=>a.value>-1&&a.value===n.matched.length-1&&t3(n.params,r.value.params));function c(h={}){if(j8(h)){const m=t[S0(e.replace)?"replace":"push"](S0(e.to)).catch(Ja);return e.viewTransition&&typeof document<"u"&&"startViewTransition"in document&&document.startViewTransition(()=>m),m}return Promise.resolve()}return{route:r,href:nt(()=>r.value.href),isActive:i,isExactActive:l,navigate:c}}function P8(e){return e.length===1?e[0]:e}const O8=pf({name:"RouterLink",compatConfig:{MODE:3},props:{to:{type:[String,Object],required:!0},replace:Boolean,activeClass:String,exactActiveClass:String,custom:Boolean,ariaCurrentValue:{type:String,default:"page"},viewTransition:Boolean},useLink:h4,setup(e,{slots:t}){const n=_i(h4(e)),{options:r}=fn(fu),a=nt(()=>({[m4(e.activeClass,r.linkActiveClass,"router-link-active")]:n.isActive,[m4(e.exactActiveClass,r.linkExactActiveClass,"router-link-exact-active")]:n.isExactActive}));return()=>{const i=t.default&&P8(t.default(n));return e.custom?i:cl("a",{"aria-current":n.isExactActive?e.ariaCurrentValue:null,href:n.href,onClick:n.navigate,class:a.value},i)}}}),H8=O8;function j8(e){if(!(e.metaKey||e.altKey||e.ctrlKey||e.shiftKey)&&!e.defaultPrevented&&!(e.button!==void 0&&e.button!==0)){if(e.currentTarget&&e.currentTarget.getAttribute){const t=e.currentTarget.getAttribute("target");if(/\b_blank\b/i.test(t))return}return e.preventDefault&&e.preventDefault(),!0}}function G8(e,t){for(const n in t){const r=t[n],a=e[n];if(typeof r=="string"){if(r!==a)return!1}else if(!pn(a)||a.length!==r.length||r.some((i,l)=>i.valueOf()!==a[l].valueOf()))return!1}return!0}function f4(e){return e?e.aliasOf?e.aliasOf.path:e.path:""}const m4=(e,t,n)=>e??t??n,V8=pf({name:"RouterView",inheritAttrs:!1,props:{name:{type:String,default:"default"},route:Object},compatConfig:{MODE:3},setup(e,{attrs:t,slots:n}){const r=fn(Co),a=nt(()=>e.route||r.value),i=fn(r4,0),l=nt(()=>{let m=S0(i);const{matched:p}=a.value;let $;for(;($=p[m])&&!$.components;)m++;return m}),c=nt(()=>a.value.matched[l.value]);Ss(r4,nt(()=>l.value+1)),Ss(y8,c),Ss(Co,a);const h=wi();return kr(()=>[h.value,c.value,e.name],([m,p,$],[_,A,C])=>{p&&(p.instances[$]=m,A&&A!==p&&m&&m===_&&(p.leaveGuards.size||(p.leaveGuards=A.leaveGuards),p.updateGuards.size||(p.updateGuards=A.updateGuards))),m&&p&&(!A||!$a(p,A)||!_)&&(p.enterCallbacks[$]||[]).forEach(F=>F(m))},{flush:"post"}),()=>{const m=a.value,p=e.name,$=c.value,_=$&&$.components[p];if(!_)return d4(n.default,{Component:_,route:m});const A=$.props[p],C=A?A===!0?m.params:typeof A=="function"?A(m):A:null,H=cl(_,f0({},C,t,{onVnodeUnmounted:G=>{G.component.isUnmounted&&($.instances[p]=null)},ref:h}));return d4(n.default,{Component:H,route:m})||H}}});function d4(e,t){if(!e)return null;const n=e(t);return n.length===1?n[0]:n}const W8=V8;function U8(e){const t=q8(e.routes,e),n=e.parseQuery||$8,r=e.stringifyQuery||n4,a=e.history,i=Pa(),l=Pa(),c=Pa(),h=Od(dr);let m=dr;ha&&e.scrollBehavior&&"scrollRestoration"in history&&(history.scrollRestoration="manual");const p=R1.bind(null,ne=>""+ne),$=R1.bind(null,t8),_=R1.bind(null,di);function A(ne,Me){let ve,Be;return n3(ne)?(ve=t.getRecordMatcher(ne),Be=Me):Be=ne,t.addRoute(Be,ve)}function C(ne){const Me=t.getRecordMatcher(ne);Me&&t.removeRoute(Me)}function F(){return t.getRoutes().map(ne=>ne.record)}function H(ne){return!!t.getRecordMatcher(ne)}function G(ne,Me){if(Me=f0({},Me||h.value),typeof ne=="string"){const Y=L1(n,ne,Me.path),Q=t.resolve({path:Y.path},Me),ae=a.createHref(Y.fullPath);return f0(Y,Q,{params:_(Q.params),hash:di(Y.hash),redirectedFrom:void 0,href:ae})}let ve;if(ne.path!=null)ve=f0({},ne,{path:L1(n,ne.path,Me.path).path});else{const Y=f0({},ne.params);for(const Q in Y)Y[Q]==null&&delete Y[Q];ve=f0({},ne,{params:$(Y)}),Me.params=$(Me.params)}const Be=t.resolve(ve,Me),E=ne.hash||"";Be.params=p(_(Be.params));const I=a8(r,f0({},ne,{hash:J7(E),path:Be.path})),j=a.createHref(I);return f0({fullPath:I,hash:E,query:r===n4?x8(ne.query):ne.query||{}},Be,{redirectedFrom:void 0,href:j})}function U(ne){return typeof ne=="string"?L1(n,ne,h.value.path):f0({},ne)}function K(ne,Me){if(m!==ne)return xa(R0.NAVIGATION_CANCELLED,{from:Me,to:ne})}function W(ne){return oe(ne)}function te(ne){return W(f0(U(ne),{replace:!0}))}function ee(ne,Me){const ve=ne.matched[ne.matched.length-1];if(ve&&ve.redirect){const{redirect:Be}=ve;let E=typeof Be=="function"?Be(ne,Me):Be;return typeof E=="string"&&(E=E.includes("?")||E.includes("#")?E=U(E):{path:E},E.params={}),f0({query:ne.query,hash:ne.hash,params:E.path!=null?{}:ne.params},E)}}function oe(ne,Me){const ve=m=G(ne),Be=h.value,E=ne.state,I=ne.force,j=ne.replace===!0,Y=ee(ve,Be);if(Y)return oe(f0(U(Y),{state:typeof Y=="object"?f0({},E,Y.state):E,force:I,replace:j}),Me||ve);const Q=ve;Q.redirectedFrom=Me;let ae;return!I&&i8(r,Be,ve)&&(ae=xa(R0.NAVIGATION_DUPLICATED,{to:Q,from:Be}),D0(Be,Be,!0,!1)),(ae?Promise.resolve(ae):Ne(Q,Be)).catch(fe=>Un(fe)?Un(fe,R0.NAVIGATION_GUARD_REDIRECT)?fe:ze(fe):Ye(fe,Q,Be)).then(fe=>{if(fe){if(Un(fe,R0.NAVIGATION_GUARD_REDIRECT))return oe(f0({replace:j},U(fe.to),{state:typeof fe.to=="object"?f0({},E,fe.to.state):E,force:I}),Me||Q)}else fe=ie(Q,Be,!0,j,E);return Pe(Q,Be,fe),fe})}function he(ne,Me){const ve=K(ne,Me);return ve?Promise.reject(ve):Promise.resolve()}function we(ne){const Me=gt.values().next().value;return Me&&typeof Me.runWithContext=="function"?Me.runWithContext(ne):ne()}function Ne(ne,Me){let ve;const[Be,E,I]=v8(ne,Me);ve=P1(Be.reverse(),"beforeRouteLeave",ne,Me);for(const Y of Be)Y.leaveGuards.forEach(Q=>{ve.push($r(Q,ne,Me))});const j=he.bind(null,ne,Me);return ve.push(j),L0(ve).then(()=>{ve=[];for(const Y of i.list())ve.push($r(Y,ne,Me));return ve.push(j),L0(ve)}).then(()=>{ve=P1(E,"beforeRouteUpdate",ne,Me);for(const Y of E)Y.updateGuards.forEach(Q=>{ve.push($r(Q,ne,Me))});return ve.push(j),L0(ve)}).then(()=>{ve=[];for(const Y of I)if(Y.beforeEnter)if(pn(Y.beforeEnter))for(const Q of Y.beforeEnter)ve.push($r(Q,ne,Me));else ve.push($r(Y.beforeEnter,ne,Me));return ve.push(j),L0(ve)}).then(()=>(ne.matched.forEach(Y=>Y.enterCallbacks={}),ve=P1(I,"beforeRouteEnter",ne,Me,we),ve.push(j),L0(ve))).then(()=>{ve=[];for(const Y of l.list())ve.push($r(Y,ne,Me));return ve.push(j),L0(ve)}).catch(Y=>Un(Y,R0.NAVIGATION_CANCELLED)?Y:Promise.reject(Y))}function Pe(ne,Me,ve){c.list().forEach(Be=>we(()=>Be(ne,Me,ve)))}function ie(ne,Me,ve,Be,E){const I=K(ne,Me);if(I)return I;const j=Me===dr,Y=ha?history.state:{};ve&&(Be||j?a.replace(ne.fullPath,f0({scroll:j&&Y&&Y.scroll},E)):a.push(ne.fullPath,E)),h.value=ne,D0(ne,Me,ve,j),ze()}let Le;function e0(){Le||(Le=a.listen((ne,Me,ve)=>{if(!h0.listening)return;const Be=G(ne),E=ee(Be,h0.currentRoute.value);if(E){oe(f0(E,{replace:!0,force:!0}),Be).catch(Ja);return}m=Be;const I=h.value;ha&&m8(t4(I.fullPath,ve.delta),hu()),Ne(Be,I).catch(j=>Un(j,R0.NAVIGATION_ABORTED|R0.NAVIGATION_CANCELLED)?j:Un(j,R0.NAVIGATION_GUARD_REDIRECT)?(oe(f0(U(j.to),{force:!0}),Be).then(Y=>{Un(Y,R0.NAVIGATION_ABORTED|R0.NAVIGATION_DUPLICATED)&&!ve.delta&&ve.type===Ao.pop&&a.go(-1,!1)}).catch(Ja),Promise.reject()):(ve.delta&&a.go(-ve.delta,!1),Ye(j,Be,I))).then(j=>{j=j||ie(Be,I,!1),j&&(ve.delta&&!Un(j,R0.NAVIGATION_CANCELLED)?a.go(-ve.delta,!1):ve.type===Ao.pop&&Un(j,R0.NAVIGATION_ABORTED|R0.NAVIGATION_DUPLICATED)&&a.go(-1,!1)),Pe(Be,I,j)}).catch(Ja)}))}let i0=Pa(),Ze=Pa(),Je;function Ye(ne,Me,ve){ze(ne);const Be=Ze.list();return Be.length?Be.forEach(E=>E(ne,Me,ve)):console.error(ne),Promise.reject(ne)}function bt(){return Je&&h.value!==dr?Promise.resolve():new Promise((ne,Me)=>{i0.add([ne,Me])})}function ze(ne){return Je||(Je=!ne,e0(),i0.list().forEach(([Me,ve])=>ne?ve(ne):Me()),i0.reset()),ne}function D0(ne,Me,ve,Be){const{scrollBehavior:E}=e;if(!ha||!E)return Promise.resolve();const I=!ve&&d8(t4(ne.fullPath,0))||(Be||!ve)&&history.state&&history.state.scroll||null;return ai().then(()=>E(ne,Me,I)).then(j=>j&&f8(j)).catch(j=>Ye(j,ne,Me))}const M0=ne=>a.go(ne);let z0;const gt=new Set,h0={currentRoute:h,listening:!0,addRoute:A,removeRoute:C,clearRoutes:t.clearRoutes,hasRoute:H,getRoutes:F,resolve:G,options:e,push:W,replace:te,go:M0,back:()=>M0(-1),forward:()=>M0(1),beforeEach:i.add,beforeResolve:l.add,afterEach:c.add,onError:Ze.add,isReady:bt,install(ne){ne.component("RouterLink",H8),ne.component("RouterView",W8),ne.config.globalProperties.$router=h0,Object.defineProperty(ne.config.globalProperties,"$route",{enumerable:!0,get:()=>S0(h)}),ha&&!z0&&h.value===dr&&(z0=!0,W(a.location).catch(Be=>{}));const Me={};for(const Be in dr)Object.defineProperty(Me,Be,{get:()=>h.value[Be],enumerable:!0});ne.provide(fu,h0),ne.provide(fl,ef(Me)),ne.provide(Co,h);const ve=ne.unmount;gt.add(ne),ne.unmount=function(){gt.delete(ne),gt.size<1&&(m=dr,Le&&Le(),Le=null,h.value=dr,z0=!1,Je=!1),ve()}}};function L0(ne){return ne.reduce((Me,ve)=>Me.then(()=>we(ve)),Promise.resolve())}return h0}function u3(){return fn(fu)}function o3(e){return fn(fl)}const l3="/machine-learning-cookbook/",mu=[{id:"01-机器学习基本概念与评估",num:1,h1:"机器学习基本概念与评估",title:"机器学习基本概念与评估",content:`# 机器学习基本概念与评估

> 在接触任何具体模型之前，先把“任务、数据、评估”三件事说清楚。很多看似矛盾的实验结论，其实来自把不同任务或不同数据划分混在一起比较。

## 1. 为什么先讲评估

遥感里常见这样的对话：“分类精度 90%，够好了吧？”这句话缺少四个关键信息：

- 任务是什么：每个像元属于哪一类，还是两幅影像是否同类？
- 类别有哪些：是 6 类 SAT-6 地物，还是 1,623 个 Omniglot 字符？
- 数据怎么划分：随机按图块划分，还是按区域/字母表/书写者严格留出？
- 数字来自哪个集合：训练集、验证集，还是独立测试集？

机器学习把“模型好不好”拆成可计算的指标，但指标只有在这些条件明确时才有意义。[19](19-遥感与小作业综合实践.md) 会说明为什么相邻图块随机划分会高估空间泛化能力。

## 2. 学习范式

### 2.1 监督学习

给定带标签样本
$$
\\mathcal D=\\{(\\mathbf x_1,y_1),\\dots,(\\mathbf x_n,y_n)\\},
$$
学习一个映射 $f:\\mathcal X\\to\\mathcal Y$。

- **分类**：$y$ 是离散类别。SAT-6 的六类地物标签、MNIST 的 0–9 数字都是分类。
- **回归**：$y$ 是连续值，例如由影像特征估计植被覆盖度。
- **关系学习**：输入是一对样本 $(\\mathbf x_i,\\mathbf x_j)$，输出“同类/异类”。孪生网络的训练就属于监督二分类，但测试时常用于从未见类别中做最近邻识别，见 [15](15-度量学习-孪生对比与三元组网络.md)。

### 2.2 无监督学习

只有 $\\mathbf x$，没有人工标签。目标是发现结构：聚类、降维、密度估计。K-means 和 PCA 是典型例子，见 [14](14-无监督与半监督学习专题.md) 与 [08](08-降维与线性判别分析.md)。

### 2.3 自监督与半监督

- **自监督**：从数据本身构造监督信号，例如把图像旋转一个角度后预测旋转角，或遮住一部分像素再预测。标签不是人工类别标注。
- **半监督**：少量有标签数据加大量无标签数据，常见做法是伪标签或一致性正则。

不要把这些范式与“是否使用神经网络”混为一谈：SVM 可以是监督模型，K-means 可以配深度特征，CNN 也可以做自监督。

## 3. 特征、模型与参数

一张 28×28 灰度图可以有两种表示：

1. **展平向量** $\\mathbf x\\in\\mathbb R^{784}$：适合全连接网络与线性模型，但丢失了显式二维邻接结构。
2. **张量** $\\mathbf X\\in\\mathbb R^{1\\times28\\times28}$：保留局部邻域，适合卷积网络，见 [11](11-卷积神经网络-从矩阵到特征学习.md)。

模型 $f(\\mathbf x;\\theta)$ 是由参数 $\\theta$ 决定的函数族。训练就是找一组 $\\theta$，使它在训练集上表现好，并在未见过的数据上也表现好。学习率、批大小、网络层数等不是由梯度求出的，称为**超参数**。

## 4. 训练、验证、测试

\`\`\`mermaid
flowchart TD
    D["全部有标签数据"] --> T["训练集：计算损失、反向传播、更新参数"]
    D --> V["验证集：选超参数、选检查点、不更新参数"]
    D --> S["测试集：最终报告，尽量只使用一次"]
    T --> M["候选模型"]
    V --> M
    M --> S
\`\`\`

- **训练集**用于拟合参数。训练损失下降只说明模型越来越适合见过的样本。
- **验证集**用于模型选择：比较学习率、间隔 $m$、网络结构、训练轮数等。验证集参与了“开发决策”，因此它的成绩通常偏乐观。
- **测试集**用于报告最终表现。反复拿测试集挑选配置会把它变成另一个验证集。

课程大作业中，任务 1–3 和任务 4 方式 1 用固定的 320 次验证查询选权重，再在固定的 400 次 20-way 查询上测试；任务 4 方式 2 和 ViT 用 6,492 张闭集验证图选权重，再在 6,492 张独立测试图上报告。两种口径不同，不能把 400 题和 6,492 图的准确率放在同一张表里直接比较。

### 4.1 划分方式很重要

- **按样本随机划分**：简单，但相邻影像块可能同时进入训练和测试，造成信息泄漏。
- **按空间区域/书写者/字母表划分**：更严格，测的是对新区域、新书写者或新类别的泛化。
- **分层划分**：保持各划分的类别比例，避免小类在某一集合中缺失。

Omniglot 的 20-way 1-shot 测试要求测试字符类别在训练时没有出现过，而查询图与候选图来自不同书写编号。这个设计正是为了避免“模型记住了某个字符长什么样”。

下面这张图把三种划分方式放在一起对比，注意第三行的留一法：它的折数等于样本数，代价是训练次数随样本量线性增长。

![图 01-1 训练/验证/测试的三种划分方式](images/fig01-01-splits.png)

> **图 01-1**　留出法把数据一次切成 60% / 20% / 20% 三份；k 折交叉验证（图中 k=5）轮流换验证折、共 5 轮，最后汇总 5 个指标；留一法是 k 等于样本数的极端情形，每次留 1 个样本验证、其余 n−1 个训练。**要点**：验证集用来选模型与超参数，测试集只在最后用一次——这是后面所有实验结论可信的前提。容易看错的地方是留一法那一行的橙色格只有一格宽：它每次只换掉一个样本，而不是像 k 折那样换掉一整折，所以 25 个样本要训练 25 次（课程 LDA 小作业“留一 17/25”就是这个口径）。

## 5. 经验风险与泛化

对训练集的平均损失称为经验风险：
$$
\\hat R(\\theta)=\\frac1n\\sum_{i=1}^n \\ell(f(\\mathbf x_i;\\theta),y_i).
$$
真正关心的是潜在分布上的期望风险
$$
R(\\theta)=\\mathbb E_{(\\mathbf x,y)\\sim P}\\bigl[\\ell(f(\\mathbf x;\\theta),y)\\bigr],
$$
但 $P$ 未知，只能用独立测试集估计。

**泛化差距** $R(\\theta)-\\hat R(\\theta)$ 取决于数据分布、样本量、模型容量和正则化。训练集与验证集表现的关系可作初步诊断：

| 训练表现 | 验证表现 | 可能原因 | 可尝试措施 |
| --- | --- | --- | --- |
| 差 | 差 | 欠拟合、模型容量不足、特征不合适、学习率或初始化有问题 | 增加容量、改进特征、检查训练流程 |
| 好 | 差 | 过拟合、数据泄漏方向相反、划分不具代表性 | 正则化、数据增强、早停、严格划分 |
| 好 | 好但提升停滞 | 数据或模型表达上限 | 增加数据、调整任务定义 |

## 6. 偏差—方差分解

对某个固定输入 $\\mathbf x$，若把训练集的随机性考虑进去，平方误差期望可分解为
$$
\\mathbb E\\bigl[(y-\\hat f(\\mathbf x))^2\\bigr]
=
\\underbrace{\\bigl(y-\\mathbb E[\\hat f(\\mathbf x)]\\bigr)^2}_{\\text{偏差}^2}
+
\\underbrace{\\mathbb E\\bigl[(\\hat f(\\mathbf x)-\\mathbb E[\\hat f(\\mathbf x)])^2\\bigr]}_{\\text{方差}}
+
\\underbrace{\\sigma^2}_{\\text{不可约噪声}}.
$$

- **偏差高**：模型系统性地偏离真实规律，例如用直线拟合明显弯曲的边界。
- **方差高**：换一批训练数据，学到的函数变化很大，例如很深的树不加剪枝。
- 集成方法常通过平均降低方差，见 [05](05-决策树与集成学习.md)；增加容量通常降低偏差但可能提高方差。

同一批数据上换不同复杂度的模型，欠拟合与过拟合的差别可以直接画出来。图中黑色虚线是真实规律，灰点是训练样本，彩色实线是学到的模型：

![图 01-2 同一批数据上，模型复杂度如何决定欠拟合与过拟合](images/fig01-02-bias-variance.png)

> **图 01-2**　三个子图用的是**同一批训练样本**、同一个真实规律（黑色虚线），只改变模型容量：1 次多项式（蓝）太简单，连训练集都拟合不好；3 次多项式（绿）恰如其分；12 次多项式（红）几乎穿过了每一个训练点。**要点**：偏差与方差不是模型固有的标签，而是“模型容量 + 数据”共同的结果，所以谈偏差—方差时必须说清是哪一批数据、哪种损失。容易看错的地方是右图的红色曲线：在训练点之间它剧烈震荡甚至冲到 y=1.2 之外——这正是高方差的表现，而它在**训练集**上的误差反而最小。

这个分解严格适用于平方损失与固定输入的回归场景；分类问题借用其直觉，但不能把每个结论原样搬过去。

## 7. 常用分类指标

先定义二分类混淆矩阵：

|  | 预测正类 | 预测负类 |
| --- | --- | --- |
| 真实正类 | TP（真正） | FN（漏检） |
| 真实负类 | FP（误报） | TN（真负） |

由它得到：
$$
\\mathrm{Accuracy}=\\frac{TP+TN}{TP+TN+FP+FN},
$$
$$
\\mathrm{Precision}=\\frac{TP}{TP+FP},\\qquad
\\mathrm{Recall}=\\frac{TP}{TP+FN},
$$
$$
F_1=\\frac{2\\,\\mathrm{Precision}\\cdot\\mathrm{Recall}}
{\\mathrm{Precision}+\\mathrm{Recall}}.
$$

- 类别均衡且代价对称时，准确率直观；类别极不均衡时，全部预测为多数类也可能有高准确率。
- 遥感目标检测（如建筑提取）更关注召回率时，可降低判定阈值；更关注误报时，提高阈值。
- 多类别时，可对各类分别计算 F1 再等权平均，得到 **macro-F1**；按样本数加权平均得到 **weighted-F1**。SAT-6 类别不均衡，课程实验采用 macro-F1 选模型，见 [19](19-遥感与小作业综合实践.md)。

下面这张图把混淆矩阵、阈值移动和 ROC 放在一条链上：先由矩阵算出三个指标，再看同一个模型在不同阈值下这些指标如何此消彼长，最后把“遍历所有阈值”的结果画成 ROC 曲线。

![图 01-3 从混淆矩阵到 ROC：分类指标是怎样互相牵制的](images/fig01-03-confusion-roc.png)

> **图 01-3**　左图是一个二分类混淆矩阵（TP=91、FP=14、FN=9、TN=86，共 200 个样本），据此得到准确率 (86+91)/200=88.5%、精确率 91/105=86.7%、召回率 91/100=91.0%；中图显示阈值 τ 右移时 FP 减少但 FN 增加；右图是遍历阈值得到的 ROC 曲线。**要点**：精确率与召回率是同一个阈值的两端，单独优化其中一个往往靠牺牲另一个换取，必须按业务代价选阈值。容易看错的地方有两个：一是混淆矩阵的行列方向（图中行是“真实”、列是“预测”），看反了 FP 与 FN 就对调；二是 AUC 只衡量**排序**好坏，好模型 0.93 与一般模型 0.74 的差距不能直接读成“准确率差这么多”，AUC=0.50 的随机猜曲线是对角线。

### 7.1 ROC 与 AUC

许多分类器输出连续分数 $s$，阈值 $t$ 决定正负。ROC 曲线以假正率 $\\mathrm{FPR}=FP/(FP+TN)$ 为横轴、真正率 $\\mathrm{TPR}=TP/(TP+FN)$ 为纵轴，遍历阈值得到；AUC 是其下方面积，可理解为随机抽一个正样本得分高于随机负样本的概率。AUC 对阈值不敏感，但不能替代最终业务阈值的选择。

### 7.2 交叉熵与 Top-1

对 $K$ 类，模型给出概率 $\\hat p_k$，真实独热标签为 $q_k$，交叉熵为
$$
L=-\\sum_{k=1}^{K}q_k\\log \\hat p_k=-\\log \\hat p_y.
$$
Top-1 准确率只看最大概率的类别是否正确。两者可以反向变化：某个模型把自己的错误类别排得更靠前，Top-1 可能下降；但正确类别的概率整体变高，交叉熵反而下降。课程任务 4 的权重衰减对照就出现过这种现象，见 [18](18-实验设计与统计推断.md)。

## 8. 交叉验证

$k$ 折交叉验证把数据分成 $k$ 份，轮流用一份验证、其余训练，最后汇总指标。常用 $k=5$ 或 $10$。它能更充分利用小样本，也提供指标波动的粗略信息。

**留一法（Leave-One-Out, LOO）**是 $k$ 折的极端情形：令 $k$ 等于样本数 $n$，每次留出 **1 个**样本作验证、其余 $n-1$ 个训练，一共训练 $n$ 次，最后把 $n$ 次的结果汇总。它几乎用上了全部样本作训练，偏差很小，且划分是**确定的**（不需要随机种子，结果可精确复现），因此特别适合极小样本场景——课程 LDA 小作业只有 25 个样本，用的就是这种口径，报告的“留一 17/25”就是 25 次验证里判对 17 次。图 01-1 的第三行正是这个过程。代价也很直接：训练次数随样本量线性增长，$n$ 很大时计算量完全不可接受（几万个样本就要训练几万次），所以 LOO 只在小样本时才划算。

注意：如果一个样本在预处理中用了全局统计量（例如整库标准化均值），作折内训练时必须只用该折训练部分估计统计量，否则会造成信息泄漏。严格做法见 [19](19-遥感与小作业综合实践.md)。

## 9. 一个小例子

假设有 100 张影像片，其中 10 张含机场。某模型把 100 张全部预测为“无机场”：

- Accuracy = 90/100 = 90%；
- 机场类 Recall = 0，Precision 无定义（分母为 0，通常记为 0）；
- 机场类 F1 = 0。

因此“90% 准确率”在这里几乎没有实用价值。这个例子说明：报告指标前先看类别分布与任务目标。

## 10. 常见误区

1. **把训练准确率当作泛化能力**。神经网络训练集准确率接近 100% 而验证仍很低，是常见的过拟合迹象。
2. **同一测试集反复调参**。测试集用多了就会泄露信息，应保留独立测试或报告多重比较的不确定性。
3. **认为准确率越高模型越好**。类别不平衡、误报/漏报代价不同、任务口径不同，都会改变结论。
4. **混淆“新样本”和“新类别”**。同一字符的新书写样本属于闭集识别；全新字符的 1-shot 属于少样本任务，见 [16](16-单样本学习与Omniglot实验体系.md)。
5. **把随机图块划分当作空间泛化评估**。相邻图块高度相关，按图块随机划分往往过于乐观。

## 11. 小结

机器学习评估的基本单位是“任务 + 数据划分 + 指标”。训练用于更新参数，验证用于选择与诊断，测试用于最终报告。偏差—方差、混淆矩阵和交叉熵提供了不同角度的诊断工具，但没有一个数字可以脱离协议独立解释。

下一步：如果需要矩阵和公式工具，读 [02](02-数学基础一-向量矩阵与微分.md) 与 [03](03-数学基础二-概率统计与最优化.md)；如果急于进入模型，可直接读 [04](04-贝叶斯分类器与朴素贝叶斯.md)。
`,excerpt:" 机器学习基本概念与评估 在接触任何具体模型之前，先把“任务、数据、评估”三件事说清楚。很多看似矛盾的实验结论，其实来自把不同任务或不同数据划分混在一起比较。 1. 为什么先讲评估 遥感里常见这样的对话：“分类精度 90%，够好了吧？”这句话缺少四个关键信息： - 任务是什么：每"},{id:"02-数学基础一-向量矩阵与微分",num:2,h1:"数学基础（一）：向量、矩阵与微分",title:"数学基础（一）：向量、矩阵与微分",content:`# 数学基础（一）：向量、矩阵与微分

> 机器学习里的“训练”绝大多数时候是在做矩阵乘法和求偏导。这一章不追求数学分析的完整体系，而是把教材第 2 章和手写笔记中反复用到的工具整理成可查、可算的语言。

## 1. 从栅格到张量

遥感影像的一个波段可以看成矩阵；多波段影像是三维数组；一个 batch 的多波段影像是四维数组。机器学习统一用**张量**称呼这些数组：

| 对象 | 形状 | 例子 |
| --- | --- | --- |
| 标量 | \`()\` | 损失值 $J$ |
| 向量 | $(d,)$ 或 $d\\times1$ | 展平特征 $\\mathbf x$ |
| 矩阵 | $(n,d)$ | $n$ 个样本、$d$ 个特征 |
| 单张图像 | $(C,H,W)$ | SAT-6 的 $(4,28,28)$ |
| 一批图像 | $(N,C,H,W)$ | 32 张 SAT-6 图为 $(32,4,28,28)$ |

这里采用 **NCHW** 顺序：通道在前，空间维度在后。另一种常见顺序是 NHWC；两者只是同一批数字的排列方式不同，但模型代码必须一致。MNIST 的灰度图写成 $(1,28,28)$，第一维的 1 是通道数，不是高度或宽度。

## 2. 向量与内积

列向量 $\\mathbf x=(x_1,\\dots,x_d)^{\\mathsf T}$ 的长度用范数衡量：
$$
\\|\\mathbf x\\|_1=\\sum_{i=1}^d |x_i|,\\qquad
\\|\\mathbf x\\|_2=\\sqrt{\\sum_{i=1}^d x_i^2}.
$$

两个向量的内积（点积）为
$$
\\mathbf x^{\\mathsf T}\\mathbf y=\\sum_{i=1}^d x_i y_i
=\\|\\mathbf x\\|_2\\|\\mathbf y\\|_2\\cos\\theta.
$$

它既是“方向相似度的加权度量”，也是很多模型的第一层计算：

- 线性模型的分数 $s=\\mathbf w^{\\mathsf T}\\mathbf x+b$；
- 感知机的判别函数 $f(\\mathbf x)=\\mathbf w^{\\mathsf T}\\mathbf x+b$；
- 卷积窗口与卷积核的点积产生一个输出像素。

若 $\\|\\mathbf h_1\\|_2=\\|\\mathbf h_2\\|_2=1$，则
$$
\\|\\mathbf h_1-\\mathbf h_2\\|_2^2=2-2\\mathbf h_1^{\\mathsf T}\\mathbf h_2
=2-2\\cos\\theta.
$$
所以单位嵌入上的欧氏距离与余弦相似度给出相同排序。这是任务 2/3 中比较距离度量时必须记住的前提，详见 [15](15-度量学习-孪生对比与三元组网络.md)。

## 3. 矩阵乘法到底在算什么

若 $\\mathbf A\\in\\mathbb R^{m\\times n}$，$\\mathbf B\\in\\mathbb R^{n\\times p}$，则
$$
\\mathbf C=\\mathbf AB\\in\\mathbb R^{m\\times p},\\qquad
C_{ij}=\\sum_{k=1}^{n}A_{ik}B_{kj}.
$$

**只有左矩阵的列数等于右矩阵的行数时才能相乘。** 这也是检查反向传播公式最快的方法：shape 对不上，公式一定有问题。

矩阵乘法有几种常用读法：

1. **行乘列**：$C_{ij}$ 是 $\\mathbf A$ 第 $i$ 行与 $\\mathbf B$ 第 $j$ 列的点积。
2. **线性变换**：$\\mathbf y=\\mathbf A\\mathbf x$ 把 $n$ 维向量映射到 $m$ 维空间。
3. **批量计算**：若 $\\mathbf X\\in\\mathbb R^{B\\times d}$，$\\mathbf W\\in\\mathbb R^{d\\times K}$，则 $\\mathbf X\\mathbf W\\in\\mathbb R^{B\\times K}$ 一次算出 $B$ 个样本在 $K$ 个类别上的分数。
4. **窗口批量点积**：把图像所有局部窗口拉平成矩阵后，一次矩阵乘法完成所有卷积位置的点积，见 [11](11-卷积神经网络-从矩阵到特征学习.md)。

### 3.1 一个小例子

$$
\\mathbf A=\\begin{bmatrix}1&2&3\\\\4&5&6\\end{bmatrix},\\quad
\\mathbf W=\\begin{bmatrix}1&0\\\\0&1\\\\1&1\\end{bmatrix}.
$$
则 $\\mathbf A\\mathbf W$ 的第一行第一列为 $1\\times1+2\\times0+3\\times1=4$，第一行第二列为 $1\\times0+2\\times1+3\\times1=5$。结果是
$$
\\mathbf A\\mathbf W=\\begin{bmatrix}4&5\\\\10&11\\end{bmatrix}\\in\\mathbb R^{2\\times2}.
$$

下面这张图把上面这个例子逐元素画了出来：左边是参与相乘的两个矩阵，右边把四个元素各自是“哪一行点哪一列”列成算式。

![图 02-1 矩阵乘法的「行 × 列」读法，以及它为什么是批量线性变换](images/fig02-01-matmul.png)

> **图 02-1**　图中 $\\mathbf A$ 是 2×3、$\\mathbf W$ 是 3×2，橙色高亮的 $C_{11}$ 就是 $\\mathbf A$ 第 1 行与 $\\mathbf W$ 第 1 列的点积 $1\\times1+2\\times0+3\\times1=4$，其余三个元素同理得 5、10、11。**要点**：形状匹配是能乘的前提（2×3 乘 3×2 得 2×2），图下方的三种等价读法说明同一个乘法既是行点列、也是线性变换、也是批量算分数。容易看错的地方是相乘的顺序：$\\mathbf A\\mathbf W$ 与 $\\mathbf W\\mathbf A$ 含义完全不同，图中的写法是 $\\mathbf A$ 在左、$\\mathbf W$ 在右；核对反向传播公式时先对形状，形状对不上公式一定有问题。

### 3.2 转置、逆与广播

- $(\\mathbf AB)^{\\mathsf T}=\\mathbf B^{\\mathsf T}\\mathbf A^{\\mathsf T}$。
- 方阵 $\\mathbf A$ 可逆时，$\\mathbf A^{-1}\\mathbf A=\\mathbf I$；不可逆时不能“除以矩阵”。LDA 与高斯贝叶斯遇到奇异协方差矩阵时，可用伪逆或正则化，见 [04](04-贝叶斯分类器与朴素贝叶斯.md)、[08](08-降维与线性判别分析.md)。
- 秩 $\\operatorname{rank}(\\mathbf A)$ 是线性无关行/列的最大数目，反映矩阵真正包含多少独立信息。
- NumPy/PyTorch 的**广播**允许形状不同的数组相加，例如 $(B,K)+(K,)$ 会把偏置重复加到每一行；这不是数学上的新运算，只是省去显式复制。

## 4. 特征值与特征向量

若 $\\mathbf A\\mathbf v=\\lambda\\mathbf v$，则 $\\mathbf v$ 是特征向量，$\\lambda$ 是特征值。直观上，$\\mathbf A$ 作用在 $\\mathbf v$ 上只改变长度，不改变方向。

- PCA 求协方差矩阵的最大特征值对应的方向，即数据方差最大的投影方向，见 [08](08-降维与线性判别分析.md)。
- Fisher LDA 求广义特征问题 $\\mathbf S_B\\mathbf w=\\lambda\\mathbf S_W\\mathbf w$，使类间散布与类内散布之比最大。
- Hessian 矩阵的特征值符号用于判断驻点是极小、极大还是鞍点。

对称半正定矩阵的特征值非负。协方差矩阵与核 Gram 矩阵都属于这一类。

## 5. 偏导、梯度与 Jacobian

对多元函数 $f:\\mathbb R^d\\to\\mathbb R$，梯度是把所有偏导排成的向量：
$$
\\nabla f(\\mathbf x)=
\\left(\\frac{\\partial f}{\\partial x_1},\\dots,\\frac{\\partial f}{\\partial x_d}\\right)^{\\mathsf T}.
$$

它指向 $f$ 局部增长最快的方向；沿负梯度移动可以使损失函数局部下降，见 [03](03-数学基础二-概率统计与最优化.md)。

若 $\\mathbf f:\\mathbb R^n\\to\\mathbb R^m$，其 Jacobian 是 $m\\times n$ 矩阵：
$$
J_{ij}=\\frac{\\partial f_i}{\\partial x_j}.
$$

**形状约定**：机器学习中通常采用“梯度与参数同形”的约定。若 $\\mathbf W\\in\\mathbb R^{d\\times K}$，标量损失 $J$ 对它的梯度也是 $d\\times K$，其中第 $(i,j)$ 个元素是 $\\partial J/\\partial W_{ij}$。某些数学教材采用分母布局/分子布局的不同约定，阅读时要先确认。

## 6. 常用矩阵微分结果

设 $\\mathbf a,\\mathbf x\\in\\mathbb R^d$，$\\mathbf W\\in\\mathbb R^{m\\times d}$，$\\mathbf b\\in\\mathbb R^m$，$\\mathbf y=\\mathbf W\\mathbf x+\\mathbf b$，标量函数 $L$ 的上游梯度记为 $\\boldsymbol\\delta=\\partial L/\\partial\\mathbf y\\in\\mathbb R^m$。

1. $\\dfrac{\\partial(\\mathbf a^{\\mathsf T}\\mathbf x)}{\\partial\\mathbf x}=\\mathbf a$。
2. $\\dfrac{\\partial(\\mathbf x^{\\mathsf T}\\mathbf A\\mathbf x)}{\\partial\\mathbf x}=(\\mathbf A+\\mathbf A^{\\mathsf T})\\mathbf x$；若 $\\mathbf A$ 对称，则为 $2\\mathbf A\\mathbf x$。
3. 对单个样本：
   $$
   \\frac{\\partial L}{\\partial\\mathbf W}=\\boldsymbol\\delta\\,\\mathbf x^{\\mathsf T}
   \\quad(m\\times d),
   \\qquad
   \\frac{\\partial L}{\\partial\\mathbf b}=\\boldsymbol\\delta,
   \\qquad
   \\frac{\\partial L}{\\partial\\mathbf x}=\\mathbf W^{\\mathsf T}\\boldsymbol\\delta.
   $$
4. 对 $B$ 个样本组成的 $\\mathbf X\\in\\mathbb R^{d\\times B}$、$\\mathbf Y=\\mathbf W\\mathbf X+\\mathbf b$（偏置广播），若上游为 $\\boldsymbol\\Delta\\in\\mathbb R^{m\\times B}$：
   $$
   \\frac{\\partial L}{\\partial\\mathbf W}=\\boldsymbol\\Delta\\mathbf X^{\\mathsf T},\\qquad
   \\frac{\\partial L}{\\partial\\mathbf b}=\\sum_{i=1}^B\\boldsymbol\\Delta_i.
   $$

第 3、4 条就是全连接层反向传播的全部矩阵公式，见 [10](10-神经网络-前向传播与反向传播.md)。

## 7. 链式法则

单变量情形：$\\dfrac{d}{dx}f(g(x))=f'(g(x))g'(x)$。

多变量情形：若 $L$ 依赖 $\\mathbf u$，$\\mathbf u$ 依赖 $\\theta$，则
$$
\\frac{\\partial L}{\\partial\\theta_i}
=
\\sum_j \\frac{\\partial L}{\\partial u_j}\\frac{\\partial u_j}{\\partial\\theta_i}.
$$
矩阵形式可理解为“上游梯度 × 本地雅可比”。反向传播不是新算法，而是把这条规则沿计算图从输出往输入重复应用。

一个最小例子：$z=\\mathbf w^{\\mathsf T}\\mathbf x+b$，$a=\\sigma(z)$，$L=(a-y)^2$。则
$$
\\frac{\\partial L}{\\partial w_i}
=
\\underbrace{2(a-y)}_{\\partial L/\\partial a}
\\underbrace{\\sigma'(z)}_{\\partial a/\\partial z}
\\underbrace{x_i}_{\\partial z/\\partial w_i}.
$$

## 8. Hessian 与凸性

Hessian 是二阶偏导矩阵：
$$
\\mathbf H_f(\\mathbf x)=
\\begin{bmatrix}
\\partial^2 f/\\partial x_1^2 & \\cdots & \\partial^2 f/\\partial x_1\\partial x_d\\\\
\\vdots & \\ddots & \\vdots\\\\
\\partial^2 f/\\partial x_d\\partial x_1 & \\cdots & \\partial^2 f/\\partial x_d^2
\\end{bmatrix}.
$$

- 若 $\\mathbf H$ 半正定（所有特征值 $\\ge0$），$f$ 是凸函数；若正定，则严格凸。
- 凸函数满足 Jensen 不等式：
  $$
  f\\!\\left(\\sum_i \\lambda_i\\mathbf x_i\\right)\\le \\sum_i\\lambda_i f(\\mathbf x_i),
  \\quad \\lambda_i\\ge0,\\ \\sum_i\\lambda_i=1.
  $$
  直观上是“函数值不大于弦上的值”。
- 凸函数在凸集上的局部极小值就是全局极小值。线性回归的平方损失、Logistic/Softmax 的交叉熵损失都是凸的，见 [07](07-线性模型-回归-logistic与softmax.md)。
- 神经网络损失通常**不是**凸函数，梯度下降一般只能寻找一个满意的局部解，见 [10](10-神经网络-前向传播与反向传播.md)。

手写笔记中对 Hessian 的标注强调“二阶导组成、对称矩阵、用于判定凹凸性”，这正是最优化部分的工具。

下面这张图把三件事并排放在一起：梯度指向哪里、凸性为什么让“局部最优”变成“全局最优”、以及鞍点为什么梯度为 0 却什么都不是。注意左图的红箭头是沿负梯度走的一步步下降。

![图 02-2 梯度、凸性与鞍点：优化器面对的三种地形](images/fig02-02-gradient-convex.png)

> **图 02-2**　左图在 $f(x)=x^2$ 上标出梯度方向，红箭头沿负梯度一步步把损失降下来；中图对比只有一个谷底的凸函数（绿）与有多个谷底的非凸函数（红虚线），灰线表示从同一出发点出发的下降路径；右图是等高线图，星标处梯度为 0，但沿 $x_1$ 方向是极小、沿 $x_2$ 方向是极大。**要点**：凸性决定“局部最优是否等于全局最优”，所以 Logistic/线性回归可以放心训练，而深度网络只能找一个“满意”的局部解。容易看错的地方是右图：鞍点处 $\\nabla f=0$，梯度下降会停住，但它既不是极小也不是极大；判断它要看 Hessian 特征值是否一正一负，而不是只看梯度是否为 0。

### 8.1 常见函数的凸性

| 函数 | 凸性 | 在机器学习中的角色 |
| --- | --- | --- |
| $\\|\\mathbf w\\|_2^2$ | 严格凸 | L2 正则 |
| $-\\log x$（$x>0$） | 严格凸 | 交叉熵 |
| $e^x$ | 严格凸 | Softmax 指数 |
| $\\max(0,x)$ | 凸但不可微于 0 | ReLU |
| $x^2$ | 严格凸 | 平方误差 |

## 9. 与卷积有关的矩阵形状追踪

设输入为 $(N,C_{\\rm in},H,W)$，卷积核尺寸 $K\\times K$，输出通道 $C_{\\rm out}$，填充 $P$，步长 $S$。

- 输出高宽：
  $$
  H_{\\rm out}=\\left\\lfloor\\frac{H+2P-K}{S}\\right\\rfloor+1,
  \\qquad
  W_{\\rm out}=\\left\\lfloor\\frac{W+2P-K}{S}\\right\\rfloor+1.
  $$
- 一个卷积核的形状是 $(C_{\\rm in},K,K)$；所有卷积核组成 $(C_{\\rm out},C_{\\rm in},K,K)$。
- im2col 后，窗口矩阵形状为 $(N H_{\\rm out}W_{\\rm out},\\,C_{\\rm in}K^2)$，核矩阵为 $(C_{\\rm in}K^2,\\,C_{\\rm out})$，一次矩阵乘法得到 $(N H_{\\rm out}W_{\\rm out},\\,C_{\\rm out})$。

这些内容将在 [11](11-卷积神经网络-从矩阵到特征学习.md) 中逐项展开。

## 10. 常见误区

1. **把通道维当空间维**。$(N,8,28,28)$ 表示 8 张 28×28 的特征图，不是 8 像素高。
2. **随意写 $\\partial\\mathbf y/\\partial\\mathbf W$ 而不检查形状**。梯度必须与参数同形，这是手写反向传播最有效的自检。
3. **认为所有矩阵都可逆**。协方差矩阵在特征数大于样本数时经常奇异。
4. **把凸性结论套到神经网络**。Softmax 回归的损失是凸的；多层网络的损失通常不是。
5. **忽略广播的方向**。$(B,K)+(K,)$ 与 $(B,K)+(B,)$ 含义不同，前者加类别偏置，后者加样本偏置。

## 11. 小结

向量内积给出相似度，矩阵乘法批量完成线性变换，梯度与链式法则把损失的变化分摊到每个参数，Hessian 与凸性告诉我们哪些优化问题容易求解。下一章把这些工具接到概率与最优化上：[数学基础（二）](03-数学基础二-概率统计与最优化.md)。
`,excerpt:" 数学基础（一）：向量、矩阵与微分 机器学习里的“训练”绝大多数时候是在做矩阵乘法和求偏导。这一章不追求数学分析的完整体系，而是把教材第 2 章和手写笔记中反复用到的工具整理成可查、可算的语言。 1. 从栅格到张量 遥感影像的一个波段可以看成矩阵；多波段影像是三维数组；一个 ba"},{id:"03-数学基础二-概率统计与最优化",num:3,h1:"数学基础（二）：概率、统计与最优化",title:"数学基础（二）：概率、统计与最优化",content:`# 数学基础（二）：概率、统计与最优化

> 如果说上一章提供了“怎么算”的工具，这一章回答“为什么这样算”：为什么分类用交叉熵，为什么要最大化似然，为什么梯度下降能工作，以及为什么它有时不工作。

## 1. 随机变量与分布

随机变量把不确定事件映射为数值。离散变量用概率质量函数 $P(X=x)$，连续变量用概率密度 $p(x)$：

$$
P(a\\le X\\le b)=\\int_a^b p(x)\\,dx,\\qquad \\int_{-\\infty}^{\\infty}p(x)\\,dx=1.
$$

常用分布：

- 伯努利分布：$P(Y=1)=p$，$P(Y=0)=1-p$。二元交叉熵由此而来。
- 类别分布：$K$ 个互斥类别的概率向量 $(p_1,\\dots,p_K)$，$\\sum_k p_k=1$。Softmax 输出的就是这种分布的参数。
- 高斯分布：$\\mathcal N(\\mu,\\sigma^2)$，密度
  $$
  p(x)=\\frac1{\\sqrt{2\\pi\\sigma^2}}\\exp\\!\\left(-\\frac{(x-\\mu)^2}{2\\sigma^2}\\right).
  $$
  高斯贝叶斯分类器与 LDA 都建立在类条件高斯假设上，见 [04](04-贝叶斯分类器与朴素贝叶斯.md)、[08](08-降维与线性判别分析.md)。

### 1.1 期望、方差与协方差

$$
\\mathbb E[X]=\\sum_x xP(X=x)\\quad\\text{或}\\quad \\int x p(x)\\,dx,
$$
$$
\\operatorname{Var}(X)=\\mathbb E[(X-\\mathbb E X)^2],
$$
$$
\\operatorname{Cov}(X,Y)=\\mathbb E[(X-\\mathbb E X)(Y-\\mathbb E Y)].
$$

协方差矩阵 $\\boldsymbol\\Sigma$ 的第 $(i,j)$ 项是第 $i$、$j$ 个特征的协方差。遥感中不同波段往往高度相关，这在协方差矩阵里体现为较大的非对角元素。高斯判别函数出现线性还是二次边界，取决于各类的协方差矩阵是否被假设为相同，见 [04](04-贝叶斯分类器与朴素贝叶斯.md)。

## 2. 条件概率与贝叶斯公式

条件概率定义为
$$
P(A\\mid B)=\\frac{P(A\\cap B)}{P(B)},\\qquad P(B)>0.
$$

由此得到贝叶斯公式：
$$
P(Y=k\\mid \\mathbf x)
=
\\frac{p(\\mathbf x\\mid Y=k)P(Y=k)}
{\\sum_{j=1}^K p(\\mathbf x\\mid Y=j)P(Y=j)}.
$$

四个角色的名字：

- $P(Y=k)$：**先验**，看到特征前的类别信念；
- $p(\\mathbf x\\mid Y=k)$：**类条件密度/似然**，该类生成这种特征的可能性；
- 分母：**证据**，与类别 $k$ 无关，只起归一化作用；
- $P(Y=k\\mid\\mathbf x)$：**后验**，看到特征后的判断。

分类时选择后验最大的类别，即最小错误率决策。具体内容见 [04](04-贝叶斯分类器与朴素贝叶斯.md)。

课堂笔记中特别标注“有必要算分母吗？”：如果只比较哪个类别后验最大，而分母对所有类别相同，可以只比较分子；但如果需要输出真正的概率值，就必须算分母。

## 3. 信息量与熵

事件概率越小，观察到它带来的信息越多。定义自信息
$$
I(x)=-\\log p(x),
$$
随机变量的熵是平均信息量：
$$
H(P)=-\\sum_x p(x)\\log p(x).
$$

若 $P$ 是真实分布，$Q$ 是模型分布，交叉熵为
$$
H(P,Q)=-\\sum_x p(x)\\log q(x).
$$

二者之差为 KL 散度：
$$
D_{\\mathrm{KL}}(P\\|Q)
=
\\sum_x p(x)\\log\\frac{p(x)}{q(x)}
=
H(P,Q)-H(P)\\ge0.
$$

因此，固定真实分布 $P$ 时，最小化交叉熵等价于最小化模型分布与真实分布的 KL 散度。分类标签的 $P$ 通常是独热分布，于是
$$
H(P,Q)=-\\log q_y.
$$
这就是交叉熵损失的来源，而不是人为规定的公式。

### 3.1 为什么 Softmax 配交叉熵

Softmax 把 logits $\\mathbf v$ 转成概率：
$$
p_k=\\frac{e^{v_k}}{\\sum_j e^{v_j}}.
$$

先减最大值 $c=\\max_j v_j$ 不改变结果：
$$
\\frac{e^{v_k-c}}{\\sum_j e^{v_j-c}}
=\\frac{e^{-c}e^{v_k}}{e^{-c}\\sum_j e^{v_j}}
=\\frac{e^{v_k}}{\\sum_j e^{v_j}}.
$$

这样最大指数为 0，避免 $e^{10000}$ 溢出。结合交叉熵后，梯度化简为
$$
\\frac{\\partial L}{\\partial v_k}=p_k-q_k.
$$

这个漂亮的结论使输出层反向传播非常简洁，见 [10](10-神经网络-前向传播与反向传播.md)。PyTorch 的 \`CrossEntropyLoss\` 直接接收**未归一化的 logits**，内部完成数值稳定的 log-softmax，不应先手动 Softmax 再传入，见 [12](12-深度学习训练-优化正则与归一化.md)。

下面这张图把熵、交叉熵与 Softmax 的数值稳定放在一张图里：前两个子图说明“熵度量什么”与“交叉熵惩罚什么”，第三个子图是笔记 P22 那个问题的答案。

![图 03-2 熵、交叉熵与 Softmax 的数值稳定](images/fig03-02-entropy-softmax.png)

> **图 03-2**　左图是二元熵 $H(p)$，在 $p=0.5$ 时取到最大值 1 bit，两端趋近 0；中图画的是损失随“模型给出的正类概率 $q$”的变化，实线是真实标签 $y=1$、虚线是 $y=0$，可见预测越自信且正确损失越小，预测错了越自信损失越陡增；右图给出减最大值前后的 Softmax 概率完全相同（$z_1=2.0,z_2=1.0,z_3=0.1$ 时分别约为 0.66、0.24、0.10）。**要点**：$p\\to0$ 或 1 时几乎确定、熵趋于 0；而交叉熵对“错误且自信”的预测是对数爆炸式惩罚，这正是它比准确率更敏感的原因。容易看错的地方是右图——两种算法结果相同，只有先减去最大值的写法不会溢出，笔记 P22 的疑问“$e^{10000}$ 怎么办”答案就是这一行 $\\max$。

## 4. 最大似然估计

给定样本 $\\mathbf x_1,\\dots,\\mathbf x_n$，假设它们独立同分布，参数 $\\theta$ 的似然是
$$
\\mathcal L(\\theta)=\\prod_{i=1}^n p(\\mathbf x_i\\mid\\theta).
$$

最大化似然常转化为最小化负对数似然：
$$
\\theta_{\\mathrm{MLE}}
=
\\arg\\max_\\theta \\mathcal L(\\theta)
=
\\arg\\min_\\theta -\\sum_{i=1}^n\\log p(\\mathbf x_i\\mid\\theta).
$$

例子：若 $x_i\\sim\\mathcal N(\\mu,\\sigma^2)$，则
$$
\\hat\\mu=\\frac1n\\sum_i x_i,\\qquad
\\hat\\sigma^2=\\frac1n\\sum_i (x_i-\\hat\\mu)^2.
$$

课堂笔记问“如何由样本估计一元正态分布的两个参数？”答案就是最大似然估计；这也构成正态贝叶斯分类器训练阶段的核心。

分类中若 $p(y\\mid\\mathbf x;\\theta)$ 由模型给出，最大化正确标签的似然就是最小化交叉熵。于是“交叉熵损失”与“最大似然”是同一件事的两种说法。

## 5. 最优化基本问题

机器学习训练一般写成
$$
\\min_\\theta J(\\theta),
$$
其中 $J$ 是训练集上的平均损失加上正则项。

### 5.1 梯度下降

一阶泰勒展开：
$$
J(\\theta+\\Delta\\theta)\\approx J(\\theta)+\\nabla J(\\theta)^{\\mathsf T}\\Delta\\theta.
$$

若取 $\\Delta\\theta=-\\eta\\nabla J(\\theta)$ 且 $\\eta$ 足够小，则
$$
J(\\theta-\\eta\\nabla J)\\approx J(\\theta)-\\eta\\|\\nabla J\\|^2\\le J(\\theta).
$$

这就是沿负梯度更新的依据：
$$
\\theta_{t+1}=\\theta_t-\\eta\\nabla J(\\theta_t).
$$

- $\\eta$ 太大：可能越过极小点、震荡甚至发散；
- $\\eta$ 太小：进展缓慢，可能卡在平坦区；
- 每次更新不一定让整个训练集损失下降，特别是只用小批量估计梯度时。

下面这张图把梯度下降的三件事拆开看：学习率决定步长、负梯度决定方向、动量把历史方向累积起来（动量的公式见 5.3）。

![图 03-1 梯度下降的三件事：步长、方向、惯性](images/fig03-01-gradient-descent.png)

> **图 03-1**　左图在 $J=x^2$ 上对比三种学习率：$\\eta=0.08$ 太慢、$\\eta=0.4$ 合适、$\\eta=0.95$ 越过谷底来回震荡；中图是椭圆等高线，从右上角起点沿负梯度走，因为陡的方向步子大、缓的方向步子小，轨迹呈“之”字形慢慢逼近极小点；右图对比普通 SGD（橙）与 $\\mu=0.9$ 的动量 SGD（绿）。**要点**：学习率与方向是两个独立的失败来源——步长错了会发散，方向只沿梯度则会在狭长山谷里反复横跳，动量正是用来压制横向震荡、累积纵向速度的。容易看错的地方是右图的绿色曲线：它虽然轨迹更乱，但到达极小点附近更快更稳，不能把“轨迹乱”等同于“收敛差”。

### 5.2 三种批量规模

| 方式 | 每次更新使用的样本 | 特点 |
| --- | --- | --- |
| 批量梯度下降 | 全部训练集 | 梯度准确，单次计算昂贵 |
| 随机梯度下降 SGD | 1 个样本 | 更新快，梯度噪声大 |
| 小批量 SGD | $B$ 个样本 | 折中，实践中最常用 |

实践中“SGD”常指小批量 SGD。课程任务 2–4 常用 batch 128；每轮 90,000 对图像对应约 $90{,}000/128\\approx704$ 次更新，见 [18](18-实验设计与统计推断.md)。

### 5.3 动量

普通 SGD 在山谷形状的目标函数上容易来回震荡。动量把过去的更新方向累积下来：
$$
\\mathbf v_t=\\mu\\mathbf v_{t-1}+\\nabla J(\\theta_t),\\qquad
\\theta_{t+1}=\\theta_t-\\eta\\mathbf v_t.
$$

在稳定方向上速度累加，在震荡方向上相互抵消。课程任务 1 使用动量从 0.5 线性升到 0.9；MNIST NumPy 作业也用动量。Adam/AdamW 进一步对每个参数自适应调整步长，见 [12](12-深度学习训练-优化正则与归一化.md)。

### 5.4 牛顿法

利用二阶信息：
$$
\\theta_{t+1}=\\theta_t-\\mathbf H^{-1}\\nabla J(\\theta_t).
$$

收敛快，但需计算并求逆 $d\\times d$ 的 Hessian，深度网络参数量巨大时不可行。手写笔记把 Hessian 与凸性放在一起，正是为了说明“为什么凸函数局部极小即全局最优”以及“为什么二阶法昂贵”。

## 6. 约束优化与拉格朗日乘子

带等式约束的问题
$$
\\min_\\theta f(\\theta)\\quad \\text{s.t.}\\quad g(\\theta)=0
$$
可写成拉格朗日函数
$$
\\mathcal L(\\theta,\\lambda)=f(\\theta)+\\lambda g(\\theta),
$$
并令 $\\partial\\mathcal L/\\partial\\theta=0$、$\\partial\\mathcal L/\\partial\\lambda=0$。

SVM 的最大间隔问题带不等式约束
$$
y_i(\\mathbf w^{\\mathsf T}\\mathbf x_i+b)\\ge1,
$$
需要引入非负乘子 $\\alpha_i$ 和 KKT 条件。我们只抓住结论：最优时只有支持向量对应的 $\\alpha_i>0$，因此对偶形式只依赖支持向量。完整推导见 [09](09-支持向量机-从感知机到核技巧.md)。

## 7. 局部极小、全局极小与鞍点

- 凸函数：局部极小就是全局极小。线性回归、Logistic 回归满足。
- 非凸函数：可能存在多个局部极小和鞍点。深度网络通常非凸。
- 鞍点：某些方向是极小，另一些方向是极大。高维空间中鞍点比局部极小更常见；动量与自适应学习率有助于逃离平坦鞍区。

实践中不能保证找到全局最优，但许多局部解都能给出相似且可用的预测性能。

## 8. 正则化的概率视角

在损失上加 L2 惩罚：
$$
J(\\theta)=\\frac1n\\sum_i \\ell_i(\\theta)+\\lambda\\|\\theta\\|_2^2
$$
等价于给参数加一个以 0 为中心的高斯先验并做最大后验估计（MAP）。$\\lambda$ 越大，越倾向于小参数，模型越平滑。

注意 PyTorch 的 \`weight_decay\` 与 L2 系数可能因实现而相差常数 2，比较不同框架配置时要核对定义，见 [12](12-深度学习训练-优化正则与归一化.md)。

## 9. 一个小型数值例子

设 $J(w)=(w-3)^2$，$\\nabla J=2(w-3)$，取 $w_0=0$、$\\eta=0.1$：

| 步数 | $w_t$ | $J(w_t)$ |
| ---: | ---: | ---: |
| 0 | 0.0 | 9.00 |
| 1 | 0.6 | 5.76 |
| 2 | 1.08 | 3.69 |
| 3 | 1.46 | 2.37 |

每步都向 $w=3$ 靠近。若 $\\eta=1.1$，第一步到 $w=6.6$，损失反而增大，说明步长过大。这个一元例子完整展示了学习率的作用。

## 10. 常见误区

1. **把似然当成参数的概率**。$p(\\mathbf x\\mid\\theta)$ 是 $\\theta$ 的函数，不是关于 $\\theta$ 的分布。
2. **把交叉熵与准确率混为一谈**。交叉熵随正确类概率连续变化，准确率只看第一名的归属。
3. **认为梯度下降一定收敛到全局最优**。只有凸问题才有这个保证。
4. **忽略数值稳定性**。先算 $\\log\\sum e^{v_j}$ 时用 log-sum-exp 技巧，避免指数溢出。
5. **认为正则项系数在不同框架中含义相同**。要检查损失里是 $\\lambda\\|W\\|^2$ 还是 $\\frac{\\lambda}{2}\\|W\\|^2$。

## 11. 小结

概率论给出“模型为什么这样定义损失”：最大似然导出交叉熵，贝叶斯公式导出后验分类。最优化给出“参数怎样被更新”：梯度下降、动量与牛顿法分别利用一阶、历史一阶与二阶信息。下一站是把这些工具用于第一个具体模型：[贝叶斯分类器与朴素贝叶斯](04-贝叶斯分类器与朴素贝叶斯.md)。
`,excerpt:" 数学基础（二）：概率、统计与最优化 如果说上一章提供了“怎么算”的工具，这一章回答“为什么这样算”：为什么分类用交叉熵，为什么要最大化似然，为什么梯度下降能工作，以及为什么它有时不工作。 1. 随机变量与分布 随机变量把不确定事件映射为数值。离散变量用概率质量函数 P X=x "},{id:"04-贝叶斯分类器与朴素贝叶斯",num:4,h1:"第 4 章　贝叶斯分类器与朴素贝叶斯",title:"贝叶斯分类器与朴素贝叶斯",content:`# 第 4 章　贝叶斯分类器与朴素贝叶斯

> 一句话定位：贝叶斯分类器把"分类"变成"比较后验概率"，是后续 LDA、逻辑回归、朴素贝叶斯乃至许多概率模型的共同起点。先修 [数学基础二：概率统计与最优化](03-数学基础二-概率统计与最优化.md)（条件概率、贝叶斯公式、最大似然、高斯分布）与 [机器学习基本概念与评估](01-机器学习基本概念与评估.md)。读完你应能独立推导高斯判别函数、判断它何时是直线、并解释朴素贝叶斯"大胆假设"的得与失。

## 1. 为什么需要这一章

遥感图像分类里一个很自然的想法是：看到一块像元的光谱向量 $\\mathbf x$，它属于"水体""植被""建筑"哪一类？如果我们能知道**各类在特征空间中的分布形状**，再结合"这一带植被本来就多"的**先验经验**，就可以算出"给定观测 $\\mathbf x$，它属于每一类的概率"，再挑概率最大的那一类。这就是贝叶斯分类器的思路。

课堂 PPT 用两个引子说明这件事：

- **离散型例子（推销减肥药丸）**：结果只有"成功/失败"两种，事件是离散随机变量；要判断某次推销是否成功，需要比较"成功"与"失败"的后验概率。
- **连续型例子（细胞识别）**：正常细胞 $\\omega_1$ 与异常细胞 $\\omega_2$ 的先验概率分别是 $P(\\omega_1),P(\\omega_2)$，观测特征是"细胞核总光密度" $x$（连续随机变量）。从类条件密度曲线上查得 $p(x\\mid\\omega_1)$ 与 $p(x\\mid\\omega_2)$，代入贝叶斯公式即可比较后验。

PPT 问"有必要算出分母吗？"——这个问题的答案贯穿全章：**对纯分类决策，分母与类别无关，可以省略；但如果你想报告置信度，分母就必须算出来。** 下面会逐步说明。

## 2. 从贝叶斯公式到最小错误率决策

### 2.1 四个概率：先验、类条件密度、证据、后验

设类别集合为 $\\omega_1,\\dots,\\omega_K$，特征向量 $\\mathbf x\\in\\mathbb R^d$。四个量分别是：

| 名称 | 记号 | 含义 |
| --- | --- | --- |
| 先验概率 | $P(\\omega_i)$ | 在看到 $\\mathbf x$ 之前，第 $i$ 类出现的概率 |
| 类条件概率密度 | $p(\\mathbf x\\mid\\omega_i)$ | 已知属于第 $i$ 类时，观测到 $\\mathbf x$ 的密度 |
| 证据（evidence） | $p(\\mathbf x)=\\sum_{j=1}^K p(\\mathbf x\\mid\\omega_j)P(\\omega_j)$ | 观测 $\\mathbf x$ 的边际密度，与类别无关 |
| 后验概率 | $P(\\omega_i\\mid\\mathbf x)$ | 看到 $\\mathbf x$ 之后，它属于第 $i$ 类的概率 |

贝叶斯公式把它们联系起来：

$$
P(\\omega_i\\mid\\mathbf x)=\\frac{p(\\mathbf x\\mid\\omega_i)\\,P(\\omega_i)}{p(\\mathbf x)}
=\\frac{p(\\mathbf x\\mid\\omega_i)\\,P(\\omega_i)}{\\sum_{j=1}^K p(\\mathbf x\\mid\\omega_j)P(\\omega_j)}.
$$

直觉上：后验 ∝ 类条件密度 × 先验。分母 $p(\\mathbf x)$ 只是一个让所有后验加起来等于 1 的归一化常数。同一个符号 $p(\\mathbf x\\mid\\omega_i)$ 有两种读法：固定类别参数、让 $\\mathbf x$ 变化时，它是**类条件密度**；固定观测 $\\mathbf x$、让分布参数变化时，它被称为**似然函数**，用于最大似然估计（见 [数学基础二](03-数学基础二-概率统计与最优化.md)）。

下面这张图用一维特征把四个角色画在同一条横轴上：两条虚线是两类各自的类条件密度，绿色实线是归一化之后的后验，黑色竖线是决策点。注意右图里只改了先验，决策点就整体移动了。

![图 04-2 贝叶斯公式在做什么：先验 × 似然，再归一化成后验](images/fig04-02-posterior.png)

> **图 04-2**　左图先验相等 $P(c_1)=P(c_2)=0.5$，两条类条件密度（蓝、红虚线）形状相同只是位置不同，后验在决策点 $x\\approx1.30$ 处由 1 降到 0；右图只把先验改成 $P(c_1)=0.15$、$P(c_2)=0.85$，决策点左移到 $x\\approx0.77$。**要点**：后验曲线是被归一化过的，所以它的值可以直接当置信度读，而两条虚线（类条件密度）的峰值远低于 1，不能直接比较；决策点就是后验等于 0.5 的位置。容易看错的地方是右图——两类的密度曲线**完全没变**，变的只有先验，边界移动全部来自先验项，这说明“这一带植被本来就多”这类经验确实会改变判别结果。

### 2.2 最小错误率决策

对给定的 $\\mathbf x$，若我们把它判为第 $i$ 类，那么**条件错误率**就是"它其实不属于第 $i$ 类"的概率：

$$
P(\\text{error}\\mid\\mathbf x)=1-P(\\omega_i\\mid\\mathbf x).
$$

要使这个条件错误率最小，等价于使 $P(\\omega_i\\mid\\mathbf x)$ 最大。于是得到**最小错误率贝叶斯决策规则**：

$$
\\text{判别为 } \\omega_k,\\quad k=\\arg\\max_{i=1,\\dots,K} P(\\omega_i\\mid\\mathbf x).
$$

这个结论可以推广：若把"把 $\\omega_j$ 判成 $\\omega_i$"的损失记为 $\\lambda_{ij}$，则**最小风险决策**选择期望损失最小的类别：

$$
R(\\omega_i\\mid\\mathbf x)=\\sum_{j=1}^K \\lambda_{ij}P(\\omega_j\\mid\\mathbf x),\\quad
k=\\arg\\min_i R(\\omega_i\\mid\\mathbf x).
$$

当采用 0-1 损失（判对损失 0、判错损失 1）时，最小风险规则退化为最小错误率规则。这一点在遥感里很重要：若"把水体误判为建筑"比"把建筑误判为水体"代价更大，就应该用损失矩阵，而不是单纯比后验。

### 2.3 判别函数与"不必算出证据"

由于 $p(\\mathbf x)$ 对所有类别相同，比较后验时可以直接去掉分母，定义**判别函数**

$$
g_i(\\mathbf x)=p(\\mathbf x\\mid\\omega_i)P(\\omega_i),
\\qquad k=\\arg\\max_i g_i(\\mathbf x).
$$

等价地取对数（单调变换不改变最大值的类别，且把连乘变成连加、数值更稳定）：

$$
g_i(\\mathbf x)=\\ln p(\\mathbf x\\mid\\omega_i)+\\ln P(\\omega_i).
$$

这就回答了 PPT 的问题：**做纯分类决策时不必算分母 $p(\\mathbf x)$**；但若要输出"属于该类概率为 0.93"这样可用于阈值筛选、置信度评估或后续决策的概率，就必须把分母算出来。遥感变化检测中常用"后验概率变化量"作阈值，这时分母不可省略。

### 2.4 PPT 中的引子怎么解

细胞识别那道题的数值步骤是：先验 $P(\\omega_1),P(\\omega_2)$ 已知，类条件密度 $p(x\\mid\\omega_1),p(x\\mid\\omega_2)$ 从分布曲线上查表得到，代入

$$
P(\\omega_1\\mid x)=\\frac{p(x\\mid\\omega_1)P(\\omega_1)}{p(x\\mid\\omega_1)P(\\omega_1)+p(x\\mid\\omega_2)P(\\omega_2)}
$$

再与 $P(\\omega_2\\mid x)$ 比较即可。PPT 追问"红色部分如何得出？答：通过训练得出"——意思是 $p(x\\mid\\omega_i)$ 的函数形式与参数（如正态分布的均值、方差）要从**训练样本**中估计，而不是凭空给定。这正是下一节的主题。

## 3. 连续特征：正态贝叶斯分类器

### 3.1 多元高斯类条件密度

当特征是连续向量时，最常用的假设是每一类的类条件密度服从多元正态分布：

$$
p(\\mathbf x\\mid\\omega_i)=\\frac{1}{(2\\pi)^{d/2}\\,|\\boldsymbol\\Sigma_i|^{1/2}}
\\exp\\!\\left[-\\frac12(\\mathbf x-\\boldsymbol\\mu_i)^{\\mathsf T}\\boldsymbol\\Sigma_i^{-1}(\\mathbf x-\\boldsymbol\\mu_i)\\right],
$$

其中 $\\boldsymbol\\mu_i\\in\\mathbb R^d$ 是第 $i$ 类的均值向量，$\\boldsymbol\\Sigma_i\\in\\mathbb R^{d\\times d}$ 是第 $i$ 类的协方差矩阵，$|\\boldsymbol\\Sigma_i|$ 是行列式。代入对数判别函数并丢掉与类别无关的常数 $-\\frac d2\\ln(2\\pi)$：

$$
g_i(\\mathbf x)= -\\tfrac12\\ln|\\boldsymbol\\Sigma_i|
-\\tfrac12(\\mathbf x-\\boldsymbol\\mu_i)^{\\mathsf T}\\boldsymbol\\Sigma_i^{-1}(\\mathbf x-\\boldsymbol\\mu_i)
+\\ln P(\\omega_i).
$$

参数怎么来？PPT 的答案是用**最大似然估计**（教材第 3 章、[数学基础二](03-数学基础二-概率统计与最优化.md)）：给定第 $i$ 类的 $n_i$ 个训练样本，

$$
\\hat{\\boldsymbol\\mu}_i=\\frac1{n_i}\\sum_{k=1}^{n_i}\\mathbf x_k,\\qquad
\\hat{\\boldsymbol\\Sigma}_i=\\frac1{n_i}\\sum_{k=1}^{n_i}(\\mathbf x_k-\\hat{\\boldsymbol\\mu}_i)(\\mathbf x_k-\\hat{\\boldsymbol\\mu}_i)^{\\mathsf T}.
$$

先验也可用频率估计 $\\hat P(\\omega_i)=n_i/n$（或引入平滑，避免零先验）。

### 3.2 判别函数是二次还是线性

把 $g_i(\\mathbf x)$ 中的二次型展开：

$$
(\\mathbf x-\\boldsymbol\\mu_i)^{\\mathsf T}\\boldsymbol\\Sigma_i^{-1}(\\mathbf x-\\boldsymbol\\mu_i)
=\\mathbf x^{\\mathsf T}\\boldsymbol\\Sigma_i^{-1}\\mathbf x
-2\\boldsymbol\\mu_i^{\\mathsf T}\\boldsymbol\\Sigma_i^{-1}\\mathbf x
+\\boldsymbol\\mu_i^{\\mathsf T}\\boldsymbol\\Sigma_i^{-1}\\boldsymbol\\mu_i.
$$

于是

$$
g_i(\\mathbf x)=\\underbrace{-\\tfrac12\\mathbf x^{\\mathsf T}\\boldsymbol\\Sigma_i^{-1}\\mathbf x}_{\\text{二次项}}
+\\underbrace{\\boldsymbol\\mu_i^{\\mathsf T}\\boldsymbol\\Sigma_i^{-1}\\mathbf x}_{\\text{一次项}}
+\\underbrace{\\ln P(\\omega_i)-\\tfrac12\\ln|\\boldsymbol\\Sigma_i|-\\tfrac12\\boldsymbol\\mu_i^{\\mathsf T}\\boldsymbol\\Sigma_i^{-1}\\boldsymbol\\mu_i}_{\\text{常数项}}.
$$

- **一般情形（$\\boldsymbol\\Sigma_i$ 各不相同）**：二次项 $-\\frac12\\mathbf x^{\\mathsf T}\\boldsymbol\\Sigma_i^{-1}\\mathbf x$ 依赖于类别，$g_i$ 是 $\\mathbf x$ 的**二次函数**，称为二次判别分析（QDA）。分类边界 $g_i=g_j$ 是**二次曲线/二次曲面**（二维下可能是椭圆、双曲线、抛物线或其退化情形）。
- **特殊情形（所有类共享同一协方差 $\\boldsymbol\\Sigma_i=\\boldsymbol\\Sigma$）**：二次项对所有类别相同，比较时可整体丢弃，$g_i$ 退化为 $\\mathbf x$ 的**线性函数**，分类边界是**超平面**（二维下是直线）。这正是线性判别分析（LDA）的判别函数形式。

下面这张图用同一批二维散点演示三种情形的差别：左图是两类各自的类条件密度椭圆，中图是 $\\boldsymbol\\Sigma_1\\ne\\boldsymbol\\Sigma_2$ 时的二次边界，右图是朴素贝叶斯把协方差非对角元素置零之后的结果。

![图 04-1 从类条件密度到决策边界：正态贝叶斯与朴素贝叶斯的差别](images/fig04-01-bayes-boundary.png)

> **图 04-1**　左图的椭圆是协方差矩阵决定的形状（胖瘦、朝向、旋转角），星号是均值向量；中图中两类协方差不同，判别函数是 $\\mathbf x$ 的二次型，绿色边界是一条弯曲的二次曲线；右图把协方差矩阵对角线以外全置 0（等价于假设各维独立），紫色边界随之改变。**要点**：边界是直线还是二次曲线，完全取决于各类协方差是否相同，而不是取决于“用没用贝叶斯”；朴素贝叶斯省掉的是相关性参数，所以边界形状会被这个假设带着走。容易看错的地方是把中图或右图的曲线说成“椭圆”——二次曲线也可能是双曲线、抛物线或退化成两条直线，必须看 $\\boldsymbol\\Sigma_1^{-1}-\\boldsymbol\\Sigma_2^{-1}$ 的符号特征才能判断（见 3.5）。

### 3.3 证明：二分类且 $\\boldsymbol\\Sigma_1=\\boldsymbol\\Sigma_2=\\boldsymbol\\Sigma$ 时边界为直线

PPT 第 10 页要求证明这个命题。令 $g_1(\\mathbf x)=g_2(\\mathbf x)$，代入公共协方差并消去公共项 $-\\frac12\\ln|\\boldsymbol\\Sigma|$ 与 $-\\frac12\\mathbf x^{\\mathsf T}\\boldsymbol\\Sigma^{-1}\\mathbf x$：

$$
\\boldsymbol\\mu_1^{\\mathsf T}\\boldsymbol\\Sigma^{-1}\\mathbf x
-\\tfrac12\\boldsymbol\\mu_1^{\\mathsf T}\\boldsymbol\\Sigma^{-1}\\boldsymbol\\mu_1
+\\ln P(\\omega_1)
=
\\boldsymbol\\mu_2^{\\mathsf T}\\boldsymbol\\Sigma^{-1}\\mathbf x
-\\tfrac12\\boldsymbol\\mu_2^{\\mathsf T}\\boldsymbol\\Sigma^{-1}\\boldsymbol\\mu_2
+\\ln P(\\omega_2).
$$

移项整理得

$$
(\\boldsymbol\\mu_1-\\boldsymbol\\mu_2)^{\\mathsf T}\\boldsymbol\\Sigma^{-1}\\mathbf x
-\\tfrac12\\bigl(\\boldsymbol\\mu_1^{\\mathsf T}\\boldsymbol\\Sigma^{-1}\\boldsymbol\\mu_1-\\boldsymbol\\mu_2^{\\mathsf T}\\boldsymbol\\Sigma^{-1}\\boldsymbol\\mu_2\\bigr)
+\\ln\\frac{P(\\omega_1)}{P(\\omega_2)}=0.
$$

这是 $\\mathbf w^{\\mathsf T}\\mathbf x+b=0$ 的形式，其中

$$
\\mathbf w=\\boldsymbol\\Sigma^{-1}(\\boldsymbol\\mu_1-\\boldsymbol\\mu_2),\\qquad
b=-\\tfrac12\\boldsymbol\\mu_1^{\\mathsf T}\\boldsymbol\\Sigma^{-1}\\boldsymbol\\mu_1+\\tfrac12\\boldsymbol\\mu_2^{\\mathsf T}\\boldsymbol\\Sigma^{-1}\\boldsymbol\\mu_2+\\ln\\frac{P(\\omega_1)}{P(\\omega_2)}.
$$

因此边界是超平面（二维为直线）。证毕。顺带说明：当 $P(\\omega_1)=P(\\omega_2)$ 时，$\\mathbf w^{\\mathsf T}\\mathbf x=0$ 通过两类均值的中点（经过 Whitening 后），这与 LDA 的结论一致，参见 [降维与线性判别分析](08-降维与线性判别分析.md)。

### 3.4 参数估计与 SVD 求（伪）逆

PPT 第 8–9 页说"如何计算 $\\boldsymbol\\Sigma^{-1}$？使用 SVD 方法"。其做法是：对协方差矩阵作奇异值分解

$$
\\boldsymbol\\Sigma=\\mathbf U\\boldsymbol\\Lambda\\mathbf U^{\\mathsf T},
\\qquad
\\mathbf U^{\\mathsf T}\\mathbf U=\\mathbf I,\\quad
\\boldsymbol\\Lambda=\\operatorname{diag}(\\lambda_1,\\dots,\\lambda_d),\\ \\lambda_i\\ge 0,
$$

则（满秩时）

$$
\\boldsymbol\\Sigma^{-1}=\\mathbf U\\boldsymbol\\Lambda^{-1}\\mathbf U^{\\mathsf T},
\\qquad \\boldsymbol\\Lambda^{-1}=\\operatorname{diag}(1/\\lambda_1,\\dots,1/\\lambda_d).
$$

若 $\\boldsymbol\\Sigma$ 奇异或接近奇异（遥感中波段数 $d$ 大于训练样本数 $n$ 时非常常见，此时 $\\operatorname{rank}(\\boldsymbol\\Sigma)\\le n-1<d$），就用 **Moore–Penrose 伪逆**：

$$
\\boldsymbol\\Sigma^{+}=\\mathbf U\\boldsymbol\\Lambda^{+}\\mathbf U^{\\mathsf T},\\qquad
(\\boldsymbol\\Lambda^{+})_{ii}=
\\begin{cases}
1/\\lambda_i, & \\lambda_i>\\tau,\\\\
0, & \\lambda_i\\le\\tau,
\\end{cases}
$$

其中 $\\tau$ 是数值阈值。这样即使矩阵不可逆，判别函数仍有定义；在几何上等价于忽略零方差方向上的差异。另一种常用做法是**收缩正则化** $\\boldsymbol\\Sigma\\leftarrow(1-\\alpha)\\boldsymbol\\Sigma+\\alpha\\mathbf I$，思路与岭回归一致（见 [线性模型：回归、logistic 与 softmax](07-线性模型-回归-logistic与softmax.md)）。

> 严谨性注记：$\\boldsymbol\\Sigma$ 是对称半正定矩阵，它的"奇异值分解"在数学上与其**谱分解（特征分解）**重合（$\\mathbf V=\\mathbf U$）。PPT 称其为 SVD 并不算错，但初学者应知道这里 $\\lambda_i$ 是特征值而非一般矩阵的奇异值；真正的数值实现也常用 Cholesky 分解而非显式求逆。

### 3.5 图 4.2 提问的严谨回答

PPT 作业问："在图 4.2 的三个分类边界中，有一个是直线。这说明什么？另外两个边界应该是什么类型的曲线？为什么？"

**回答**：根据 3.2–3.3 的推导，高斯贝叶斯判别函数中是否保留二次项，完全取决于各类的协方差矩阵是否相等。

1. **出现直线**说明：产生该边界的两个类别在训练数据中具有（或非常接近）**相同的协方差矩阵** $\\boldsymbol\\Sigma_1=\\boldsymbol\\Sigma_2$，于是判别函数关于 $\\mathbf x$ 是线性的，边界是超平面（二维即直线）。这相当于假设两类形状的"胖瘦、朝向、旋转角"一致，只是中心位置不同，因此边界必然"公平地"落在两个均值之间（先验相等时过中点）。
2. **另外两个边界**应当为**二次曲线**（二维情形）或二次曲面（更高维）。它们来自 $\\boldsymbol\\Sigma_1\\ne\\boldsymbol\\Sigma_2$ 的情形：此时 $\\mathbf x^{\\mathsf T}\\boldsymbol\\Sigma_i^{-1}\\mathbf x$ 不能消去，边界 $g_1=g_2$ 是一个一般的二次型方程，具体可能是椭圆、双曲线、抛物线，或退化成两条直线。**仅凭"是二次"不能唯一确定是哪一种圆锥曲线**，必须看两个矩阵的差 $\\boldsymbol\\Sigma_1^{-1}-\\boldsymbol\\Sigma_2^{-1}$ 的符号特征才能判断。如果教材配图显示为闭合的椭圆形状，那只是该组参数下的一个特例，不能反推"协方差不等就一定得到椭圆"——这是需要避免的过度概括。

## 4. 朴素贝叶斯

### 4.1 条件独立假设

高斯贝叶斯要估计每个类的完整协方差矩阵，参数量约 $d(d+1)/2$，且必须假设密度形式。**朴素贝叶斯（Naive Bayes）**做了一个大胆的简化：假设给定类别后，各特征分量**相互条件独立**：

$$
p(\\mathbf x\\mid\\omega_i)=p(x_1,\\dots,x_d\\mid\\omega_i)=\\prod_{j=1}^d p(x_j\\mid\\omega_i).
$$

于是判别函数变成

$$
g_i(\\mathbf x)=\\ln P(\\omega_i)+\\sum_{j=1}^d \\ln p(x_j\\mid\\omega_i).
$$

注意关键词是"**条件**独立"：是"给定类别之后"独立，而不是特征之间无条件独立。在遥感里，同一类别的"植被指数"和"近红外波段"往往正相关， unconditional 上并不独立；但朴素贝叶斯只要求在固定类别内把相关性忽略掉，这仍然是一个很强的简化。

### 4.2 为什么要用它，以及优缺点

**为什么用**：

- **参数量骤减**：每个特征只需一维分布的参数。离散特征每个取值一个概率，连续高斯特征每类只需 $\\mu_{ij},\\sigma_{ij}^2$ 共 $2d$ 个参数，避免了协方差矩阵估计中的"维数灾难"和小样本奇异性。
- **训练极快**：所有统计量都是"数数+求均值方差"的闭式解，没有迭代优化（PPT 第 7 页"不是所有训练过程都需要迭代算法"正是这个意思）。
- **对无关特征鲁棒**：一个与类别无关的特征在各后验中贡献相近，近似相互抵消。
- **实践中常意外地好**：尤其在文本分类、小样本高维场景。其分类决策有时对独立性假设的违背并不敏感（因为需要的是正确的 argmax，而非精确的后验值）。

**缺点**：

- 后验概率通常**校准很差**（常过于接近 0 或 1），不适合直接当置信度用；PPT 引子里那种"查密度算后验"的用法在朴素贝叶斯下要谨慎。
- 若特征强相关，会**重复计入**同一信息，导致判别边界倾斜、性能下降。
- 某个特征取了训练集没见过的值时，若不做平滑，似然为 0，会把整个后验"一票否决"。

### 4.3 离散特征与拉普拉斯平滑

对离散特征 $x_j\\in\\{v_1,\\dots,v_{V_j}\\}$，频率估计为

$$
\\hat p(x_j=v\\mid\\omega_i)=\\frac{N_{ijv}}{N_i},
$$

其中 $N_i$ 是第 $i$ 类样本数，$N_{ijv}$ 是第 $i$ 类中第 $j$ 个特征取值为 $v$ 的样本数。若 $N_{ijv}=0$，概率为 0，连乘后整类后验归零。解决方法是**拉普拉斯平滑（加一平滑）**：

$$
\\hat p(x_j=v\\mid\\omega_i)=\\frac{N_{ijv}+1}{N_i+V_j},
$$

更一般地用 $\\alpha>0$：$\\dfrac{N_{ijv}+\\alpha}{N_i+\\alpha V_j}$。它等价于在 Dirichlet$(\\alpha,\\dots,\\alpha)$ 先验下做 MAP 估计——先验起了"没见过也别判零"的保底作用。平滑强度 $\\alpha$ 越大，估计越向均匀分布收缩。

### 4.4 连续特征与三种常见变体

- **GaussianNB**：每个特征在每类下用一维正态分布 $p(x_j\\mid\\omega_i)=\\mathcal N(x_j;\\mu_{ij},\\sigma_{ij}^2)$；sklearn 的 \`GaussianNB\` 默认 \`var_smoothing=1e-9\`，在方差上加一个小量，本质上也是一种正则化。
- **MultinomialNB**：特征取值是计数（词频、像元中某类别的像素数），常用于文本与直方图特征。
- **BernoulliNB**：特征是 0/1 出现与否。

## 5. 一个小例子（手算 + 鸢尾花）

**手算：离散特征的拉普拉斯平滑**。设两类 $\\omega_1,\\omega_2$ 的训练集中，某二值特征 $x_1\\in\\{0,1\\}$ 在 $\\omega_1$ 的 4 个样本里取 0 有 3 次、取 1 有 1 次，则

$$
\\hat p(x_1=0\\mid\\omega_1)=\\frac{3+1}{4+2}=\\frac23,\\qquad
\\hat p(x_1=1\\mid\\omega_1)=\\frac{1+1}{4+2}=\\frac13.
$$

若不加平滑，某个测试样本在未出现过的取值上就会得到 0 似然——这就是平滑要修的洞。

**鸢尾花例子（对应小作业 bayesianAlgorithms）**：数据集有 3 类（setosa / versicolor / virginica）、4 个特征（萼片长宽、花瓣长宽）。作业配置用 70% 训练、随机种子 \`[50, 50, 50]\`，PPT 第 12 页要求**只用前 2 个特征**并做结果可视化。这样每个类在二维平面上呈一个"云团"，可以直观看到：

- 全协方差高斯贝叶斯：每个云团用各自的椭圆等高线刻画，边界可能是二次曲线；
- 朴素贝叶斯：每个云团被近似为坐标轴对齐的高斯（忽略长宽相关性），边界形状受此约束；
- 两者与真实散点的吻合程度，能直接印证 3.2 与 4.1 的理论差异。

## 6. 与课程作业 / 遥感实践的联系

小作业 \`bayesianAlgorithms\` 的四条要求构成一条很好的对照链：① 独立编程实现贝叶斯算法；② 调用 sklearn 的 \`GaussianNB\`；③④ 分别"与 AI 合作"重复前两项。对照时应抓住三件事：

1. **训练阶段**：手写版要自己算 $\\hat{\\boldsymbol\\mu}_i,\\hat{\\boldsymbol\\Sigma}_i$（或用 SVD 伪逆），sklearn 版直接 \`gnb.fit(X_train, y_train)\`，内部做的是同一件事。
2. **预测阶段**：手写版按 $g_i=\\ln p(\\mathbf x\\mid\\omega_i)+\\ln P(\\omega_i)$ 比较；sklearn 版 \`gnb.predict_proba()\` 返回的就是**归一化后的后验**（分母在这里被算出来了），\`predict()\` 取最大者。
3. **复现性**：固定随机种子、固定训练/测试划分，再比较准确率；否则单次划分的波动容易误导结论（见 [实验设计与统计推断](18-实验设计与统计推断.md)）。

遥感场景里，多波段影像维数高、标注样本少，$\\boldsymbol\\Sigma$ 奇异是常态，SVD 伪逆/收缩正则化不是"炫技"而是必需；而朴素贝叶斯因训练快、对小样本稳健，常作为快速基线。进一步的综合实验见 [遥感与小作业综合实践](19-遥感与小作业综合实践.md)。

## 7. 常见误区

1. **"分类一定要算后验分母"**——错。argmax 比较时 $p(\\mathbf x)$ 对所有类相同，可以省略；只有需要校准概率时才算。
2. **"协方差不等 ⇒ 边界一定是椭圆"**——错。只能是"二次曲线"，具体是椭圆、双曲线、抛物线还是退化情形，取决于 $\\boldsymbol\\Sigma_1^{-1}-\\boldsymbol\\Sigma_2^{-1}$，不能一概而论。
3. **"PPT 说 SVD 求逆，所以 $\\boldsymbol\\Sigma$ 求不了逆就完了"**——错。SVD 的价值正在于给出伪逆，奇异矩阵照样能定义判别函数；更稳的做法还有收缩正则化。
4. **"朴素贝叶斯假设特征互相独立，所以特征相关时一定不能用"**——过度断言。独立性假设常被违背，但决策可能仍然可用；代价主要是后验校准差，而非必然分类失败。
5. **"加了拉普拉斯平滑就是把 0 变成 1"**——不准确。平滑是在分子加 $\\alpha$、分母加 $\\alpha V_j$，并带 Dirichlet 先验的解释；$\\alpha$ 的选择影响收缩程度。
6. **对 PPT/笔记的客观评价**：PPT 的引子用"查密度曲线"帮助建立直觉，适合零基础；但它把 $p(\\mathbf x\\mid\\omega_i)$ 当成已知曲线、把 SVD 与求逆的关系讲得偏简略，且没有说明"高斯类条件密度"本身是一个**模型假设**（真实遥感分布未必高斯）。笔记强调"为什么"，方向正确；学习时应自己补上"假设—估计—验证"的闭环，而不是把公式当结论背下来。

## 8. 小结

- 贝叶斯分类的核心是后验 $P(\\omega_i\\mid\\mathbf x)\\propto p(\\mathbf x\\mid\\omega_i)P(\\omega_i)$；最小错误率规则取后验最大的类别，0-1 损失下的最小风险规则与它等价。
- 判别函数 $g_i=\\ln p(\\mathbf x\\mid\\omega_i)+\\ln P(\\omega_i)$ 省去与类别无关的证据项。
- 高斯类条件密度下：$g_i$ 一般是二次函数（QDA，边界为二次曲线）；当所有类共享协方差时退化为线性函数（LDA，边界为直线/超平面），"直线边界"正说明协方差相等。SVD 给出逆或伪逆，解决高维小样本的奇异性。
- 朴素贝叶斯用条件独立假设把 $d$ 维联合密度拆成 $d$ 个一维密度，训练快、参数少、小样本稳健，但后验校准差、对特征相关敏感；离散特征必须做拉普拉斯平滑。
- 鸢尾花与遥感作业应在固定划分下对比"手写 vs sklearn""全协方差 vs 朴素"，并注意结论只在本数据集与划分口径下成立。

## 9. 延伸阅读 / 下一章

- 把"共享协方差的线性边界"继续推到投影视角，见 [降维与线性判别分析](08-降维与线性判别分析.md)。
- 换一种不假设密度形式、直接学判别边界的思路，见 [支持向量机：从感知机到核技巧](09-支持向量机-从感知机到核技巧.md)。
- 下一章 [决策树与集成学习](05-决策树与集成学习.md) 用"树形划分"代替概率密度假设。
`,excerpt:' 第 4 章 贝叶斯分类器与朴素贝叶斯 一句话定位：贝叶斯分类器把"分类"变成"比较后验概率"，是后续 LDA、逻辑回归、朴素贝叶斯乃至许多概率模型的共同起点。先修 数学基础二：概率统计与最优化 03-数学基础二-概率统计与最优化.md （条件概率、贝叶斯公式、最大似然、高斯分布'},{id:"05-决策树与集成学习",num:5,h1:"第 5 章　决策树与集成学习",title:"决策树与集成学习",content:`# 第 5 章　决策树与集成学习

> 一句话定位：决策树用"一串 if-else 划分"把特征空间切成矩形区域，集成学习则把多棵树"攒"起来以互补短板。先修 [机器学习基本概念与评估](01-机器学习基本概念与评估.md)（过拟合、偏差方差）与 [数学基础二：概率统计与最优化](03-数学基础二-概率统计与最优化.md)（熵、对数）。读完你应能手算信息增益与基尼系数、说清 ID3/C4.5/CART 的分歧，并推导 AdaBoost 的权重更新公式。

## 1. 为什么需要这一章

第 4 章的贝叶斯分类器要先假设密度的形式。能不能**不假设分布**，直接从数据里学出一套"如果……就……"的规则？决策树就是答案：它把特征空间递归地切成轴对齐的矩形，每个叶子给出一个类别（分类树）或数值（回归树）。

课堂上"同类投影近、异类远"那句话是 **LDA/投影视角** 的直觉（见 [降维与线性判别分析](08-降维与线性判别分析.md)），不是决策树的划分准则。决策树追求的是另一种"纯"：**同一个叶子里尽量全是同一类**。两者的目标不同，但都围绕"让类别更好分开"这个母题。

集成学习则回答另一个问题：一棵树容易过拟合、对训练数据的小扰动敏感，那**训练很多棵树并让它们投票/平均**会怎样？Bagging、随机森林、AdaBoost 给出三种不同的"攒树"哲学，它们在偏差/方差上的取舍截然不同。

## 2. 决策树的核心概念

### 2.1 树的结构与递归构建

一棵决策树由**根结点、内部结点（划分条件）、叶结点（预测值）**组成。构建过程是递归的：

\`\`\`
BuildTree(D):
  若 D 中样本全属于同一类，或达到停止条件 → 返回叶结点（该类的多数类 / 均值）
  对每个候选特征 a（及候选阈值）：
      计算按 a 划分后子集的"不纯度下降"
  选下降最大的 (a*, 阈值*)，按它把 D 拆成若干子集 D_v
  对每个 D_v 递归调用 BuildTree
\`\`\`

停止条件包括：样本数少于阈值、树深达到上限、不纯度下降小于阈值、结点已纯。递归终止条件与**剪枝**参数直接相关（见 2.5）。

### 2.2 信息熵与信息增益（ID3）

设数据集 $D$ 中第 $k$ 类所占比例为 $p_k$，则**信息熵**（以 2 为底，单位为 bit）为

$$
\\operatorname{Ent}(D)=-\\sum_{k=1}^{K}p_k\\log_2 p_k.
$$

熵衡量"不确定性"：所有样本同类时 $\\operatorname{Ent}=0$；两类各占一半时 $\\operatorname{Ent}=1$，达到最大。

若用离散特征 $a$ 把 $D$ 分成 $V$ 个子集 $D_v$，则**信息增益**为

$$
\\operatorname{Gain}(D,a)=\\operatorname{Ent}(D)-\\sum_{v=1}^{V}\\frac{|D_v|}{|D|}\\operatorname{Ent}(D_v).
$$

它表示"知道 $a$ 之后，不确定性减少了多少"。ID3 算法就是每一步选信息增益最大的特征。

### 2.3 增益率（C4.5）与基尼系数（CART）

**信息增益的偏好问题**：取值数目多的特征（如"日期"有 365 个取值）会把数据切得很碎，每个子集几乎纯，增益虚高，但泛化很差。C4.5 改用**增益率**：

$$
\\operatorname{GainRatio}(D,a)=\\frac{\\operatorname{Gain}(D,a)}{\\operatorname{SplitInfo}(D,a)},\\qquad
\\operatorname{SplitInfo}(D,a)=-\\sum_{v=1}^{V}\\frac{|D_v|}{|D|}\\log_2\\frac{|D_v|}{|D|}.
$$

$\\operatorname{SplitInfo}$ 是"划分自身的信息量"，取值越多它越大，从而压低增益率。但增益率又偏向取值少的特征，所以 C4.5 实际先筛出增益不低于平均水平的候选，再在其中选增益率最高的。

**基尼系数**（CART 分类树使用）：

$$
\\operatorname{Gini}(D)=1-\\sum_{k=1}^{K}p_k^2,
\\qquad
\\operatorname{GiniIndex}(D,a)=\\sum_{v=1}^{V}\\frac{|D_v|}{|D|}\\operatorname{Gini}(D_v).
$$

$\\operatorname{Gini}$ 也衡量不纯度：同类全纯时为 0，两类均分为 0.5。CART 选使 $\\operatorname{GiniIndex}$ 最小的划分。它避免了对数运算，计算更快；其动机与基于概率对数损失的划分准则不同，不宜混为同一目标。

**三种算法的对照**：

| 算法 | 任务 | 特征类型 | 划分准则 | 树形状 | 其它 |
| --- | --- | --- | --- | --- | --- |
| ID3 | 分类 | 仅离散 | 信息增益 | 多叉 | 无剪枝、无连续值 |
| C4.5 | 分类 | 离散+连续 | 增益率 | 多叉 | 可处理缺失值、后剪枝 |
| CART | 分类+回归 | 离散+连续 | 基尼（分类）/ 平方误差（回归） | **二叉** | 代价复杂度剪枝、代理划分 |

下面这张图把 2.1–2.3 的构建过程画成三步：候选切分、遍历阈值选增益最大的那一刀、然后递归下去直到满足停止条件。注意第二幅图里两条曲线的高低——它就是在比较“按 $x_1$ 切”与“按 $x_2$ 切”谁让不纯度下降更多。

![图 05-1 决策树怎样生长：候选切分 → 选最优 → 递归](images/fig05-01-tree-split.png)

> **图 05-1**　左图是二维散点，虚线是候选阈值，实线是第一次划分选中的两刀 $x_1>2.0$ 与 $x_2>2.6$；中图遍历阈值 $t$ 画出不纯度下降量（蓝线按 $x_1$ 切、橙线按 $x_2$ 切），峰值给出最优阈值 $t\\approx1.80$；右图是最终长出的树：根结点问 $x_1>2.0$，是则再问 $x_2>2.6$，否则直接给叶结点类 1。**要点**：建树就是“枚举候选切分 → 按准则打分 → 选最优 → 递归”，三个准则（信息增益、增益率、基尼）只在打分这一步不同。容易看错的地方是右图的叶结点：$x_1>2.0$ 且 $x_2>2.6$ 的那一支才是类 0，$x_1\\le2.0$ 的整片区域被一次判成类 1——轴对齐的矩形划分意味着一个叶结点覆盖的是一个矩形区域，而不是一条细线。

### 2.4 连续值与回归树

连续特征的处理：把该特征在 $D$ 上的取值排序，取相邻值的中点作为候选阈值 $t$，按 $\\le t$ 与 $>t$ 二分，分别算增益/基尼，选最优者。这一步只需排序一次，可增量更新。

**回归树**（如小作业中的销量预测）的叶结点输出是训练集在该叶子上的均值，划分准则是最小化平方误差：

$$
\\min_{a,t}\\ \\Bigl[\\min_{c_1}\\sum_{\\mathbf x_i\\in D_1}(y_i-c_1)^2+\\min_{c_2}\\sum_{\\mathbf x_i\\in D_2}(y_i-c_2)^2\\Bigr],
$$

其中最优 $c_1,c_2$ 就是各自子集的 $y$ 均值。注意回归树产生的是**阶梯函数**，边界是轴对齐的矩形，和线性回归的斜直线很不一样。

下面这张图把上面这句话画出来：左图是回归树的阶梯拟合（橙色虚线是候选阈值），中图把它和线性回归的斜线叠在一起，右图预告第 4 节的两条集成路线。

![图 05-2 回归树与集成学习：阶梯拟合、两种攒树方式](images/fig05-02-regtree-ensemble.png)

> **图 05-2**　左图用 15 个训练样本、深度 2 的回归树拟合，红色阶梯在阈值 $x\\approx4$ 与 $x\\approx7.90$ 处跳变，每一段的输出是该叶内样本 $y$ 的均值；中图把同一批数据的线性回归（蓝斜线）叠上来；右图对比 Bagging/随机森林与 Boosting/AdaBoost 两条路线。**要点**：阈值取相邻取值的中点、叶子输出取均值，这两条就决定了回归树只能给出轴对齐的阶梯，而线性模型给出全局斜率；集成部分的分水岭是“并行平均降方差”还是“串行纠错降偏差”。容易看错的地方是中图——阶梯在 $x\\approx7.90$ 之后不再上升而蓝线继续爬升，这不代表树错了，而是树在该叶内样本不足、只能给常数输出；两种模型的假设不同，不宜只凭一次划分的误差大小下结论。

### 2.5 过拟合与剪枝

树可以一直长到把每个训练样本都单独分开，此时训练误差为 0 但泛化很差。**预剪枝**在构建时提前停止：限制 \`max_depth\`、\`min_samples_split\`、\`min_samples_leaf\`、\`max_leaf_nodes\`、\`min_impurity_decrease\`。**后剪枝**先长成大树，再自底向上合并结点，常用代价复杂度准则：

$$
\\text{Cost}_\\alpha(T)=\\operatorname{Impurity}(T)+\\alpha\\,|\\widetilde T|,
$$

其中 $|\\widetilde T|$ 是叶结点数，$\\alpha\\ge 0$ 由验证集或交叉验证选取。sklearn 的 \`DecisionTreeClassifier\` 主要通过预剪枝参数控制，也提供 \`ccp_alpha\` 做代价复杂度剪枝。

## 3. 一个小例子：手算信息增益与基尼

设 6 个样本，两类（$+$ / $-$），两个二值特征 $A,B$：

| 样本 | $A$ | $B$ | 标签 |
| --- | --- | --- | --- |
| 1 | 0 | 0 | $+$ |
| 2 | 0 | 0 | $+$ |
| 3 | 0 | 1 | $+$ |
| 4 | 0 | 1 | $+$ |
| 5 | 1 | 0 | $-$ |
| 6 | 1 | 0 | $-$ |

**根结点熵**：4 个 $+$、2 个 $-$，$p_+=2/3,p_-=1/3$，

$$
\\operatorname{Ent}(D)=-\\frac46\\log_2\\frac46-\\frac26\\log_2\\frac26\\approx 0.9183.
$$

**按 $A$ 划分**：$A=0$ 的 4 个全是 $+$，$A=1$ 的 2 个全是 $-$，两个子集熵都是 0，故

$$
\\operatorname{Gain}(D,A)=0.9183-0=0.9183.
$$

**按 $B$ 划分**：$B=0$ 含 4 个样本（$+,+,-,-$），熵为 1；$B=1$ 含 2 个样本（$+,+$），熵为 0，故

$$
\\operatorname{Gain}(D,B)=0.9183-\\Bigl(\\frac46\\cdot 1+\\frac26\\cdot 0\\Bigr)\\approx 0.2516.
$$

因此 ID3 会选 $A$，而且一次划分就把数据完全分开，树只有一个内部结点。

**基尼对照**：$\\operatorname{Gini}(D)=1-(2/3)^2-(1/3)^2=4/9\\approx0.4444$；$\\operatorname{GiniIndex}(D,A)=0$；$\\operatorname{GiniIndex}(D,B)=\\frac46(1-0.5^2-0.5^2)=\\frac13\\approx0.3333$。同样选 $A$。

**增益率对照**：$\\operatorname{SplitInfo}(D,A)=\\operatorname{SplitInfo}(D,B)=0.9183$（都是 4:2 划分），故 $\\operatorname{GainRatio}(A)=1$，$\\operatorname{GainRatio}(B)\\approx0.274$，仍选 $A$。这里三个准则一致，是因为 $A$ 本身就是一个完美划分；在更一般的数据上它们可能给出不同结果。

## 4. 集成学习：三路攒树

### 4.1 Bagging 与随机森林

**Bagging**（bootstrap aggregating）：对训练集做 $B$ 次**有放回抽样**，每次抽与原集同样大小的样本，训练一个基学习器 $h_b$，最后

$$
H(\\mathbf x)=\\frac1B\\sum_{b=1}^B h_b(\\mathbf x)\\quad(\\text{回归}),\\qquad
H(\\mathbf x)=\\arg\\max_k\\sum_{b=1}^B\\mathbf 1[h_b(\\mathbf x)=k]\\quad(\\text{分类}).
$$

基学习器通常选**深树/不强剪枝**的模型：它们本身偏差低、方差高，Bagging 正好削方差。设单个模型方差为 $\\sigma^2$、两两相关系数为 $\\rho$，平均后方差约为 $\\rho\\sigma^2+\\frac{1-\\rho}{B}\\sigma^2$，$B$ 增大时趋近 $\\rho\\sigma^2$——**相关性 $\\rho$ 决定方差下降的下限**。

**随机森林**在 Bagging 之上加了一层"随机特征"：每个结点分裂时只从随机选出的 $m$ 个特征里挑最优（分类常取 $m\\approx\\sqrt d$，回归取 $m\\approx d/3$）。这进一步**降低树间相关性 $\\rho$**，所以方差比普通 Bagging 更低。未被抽中的样本可作**袋外（OOB）样本**估计泛化误差，省去单独验证集。

### 4.2 AdaBoost：聚焦错分样本

AdaBoost（Adaptive Boosting）的思路与 Bagging 完全不同：**串行**训练，每一轮**加大上一轮分错样本的权重**，迫使下一个弱学习器盯着硬样本学。最终把弱学习器加权投票：

$$
H(\\mathbf x)=\\operatorname{sign}\\Bigl(\\sum_{t=1}^{T}\\alpha_t h_t(\\mathbf x)\\Bigr),\\qquad h_t(\\mathbf x)\\in\\{-1,+1\\}.
$$

#### 权重更新公式的推导

采用指数损失 $L=\\sum_i\\exp(-y_i F(\\mathbf x_i))$，其中 $F$ 是加性模型，$y_i\\in\\{-1,+1\\}$。第 $t$ 轮令 $F_t=F_{t-1}+\\alpha_t h_t$，则

$$
L_t=\\sum_i \\underbrace{e^{-y_iF_{t-1}(\\mathbf x_i)}}_{w_i^{(t)}}\\cdot e^{-\\alpha_t y_i h_t(\\mathbf x_i)}.
$$

把 $w_i^{(t)}$ 归一化到 $\\sum_i w_i^{(t)}=1$，定义第 $t$ 轮的**加权错误率**

$$
\\epsilon_t=\\sum_i w_i^{(t)}\\,\\mathbf 1[\\,y_i\\ne h_t(\\mathbf x_i)\\,].
$$

对固定的 $h_t$，按 $h_t$ 分对/分错把损失写开：

$$
L_t=(1-\\epsilon_t)e^{-\\alpha_t}+\\epsilon_t e^{\\alpha_t}.
$$

对 $\\alpha_t$ 求导并令其为零：

$$
-(1-\\epsilon_t)e^{-\\alpha_t}+\\epsilon_t e^{\\alpha_t}=0
\\;\\Longrightarrow\\;
e^{2\\alpha_t}=\\frac{1-\\epsilon_t}{\\epsilon_t}
\\;\\Longrightarrow\\;
\\boxed{\\alpha_t=\\frac12\\ln\\frac{1-\\epsilon_t}{\\epsilon_t}}.
$$

因此 $\\epsilon_t<\\tfrac12$（弱学习器必须略好于随机猜）时 $\\alpha_t>0$；若 $\\epsilon_t\\ge\\tfrac12$ 应停止。样本权重随即更新：

$$
w_i^{(t+1)}=\\frac{w_i^{(t)}\\exp\\!\\bigl(-\\alpha_t y_i h_t(\\mathbf x_i)\\bigr)}{Z_t},
\\qquad
Z_t=(1-\\epsilon_t)e^{-\\alpha_t}+\\epsilon_t e^{\\alpha_t}=2\\sqrt{\\epsilon_t(1-\\epsilon_t)}.
$$

分对的样本权重乘以 $e^{-\\alpha_t}$（变小），分错的乘以 $e^{+\\alpha_t}$（变大），再除以 $Z_t$ 归一化。可以验证下一轮器重时被"重新聚焦"到上一轮的困难样本上。

### 4.3 偏差 / 方差视角的区别

| 方法 | 组织方式 | 基学习器 | 主要作用 | 对噪声 |
| --- | --- | --- | --- | --- |
| Bagging | 并行、自助采样 | 深树（低偏差高方差） | **降方差** | 较稳健 |
| 随机森林 | 并行 + 随机特征 | 深树 | **降方差**（相关性更低） | 较稳健 |
| AdaBoost | 串行、重加权 | 弱学习器（如树桩，高偏差） | **降偏差** | 对错标/离群点敏感，可能过拟合 |

一句话记忆：**Bagging/RF 用"多个低偏差模型平均"压方差；AdaBoost 用"多个高偏差模型逐轮纠错"压偏差**。AdaBoost 的轮数 $T$ 过大时也会过拟合，需靠验证集早停。

## 5. 与课程小作业 / 遥感实践的联系

- **销量预测（DecisionTree 小作业）**：数据是连续目标"销量（打）"，两个特征"目标人口（千人）""人均可支配收入（美元）"，配置 90% 训练、随机种子 10、\`max_depth=5\`、\`min_samples_split=2\`、\`min_samples_leaf=1\`。这是**回归树**：用 \`DecisionTreeRegressor\` 训练，叶结点输出销量均值，划分按平方误差下降，\`export_text\` 可打印树结构，用 MAE/MSE 评估。对比时可观察：树产生的是"人口 ≤ 阈值"这样的轴对齐阶梯，而线性回归给出一条斜线——两者假设不同，不宜只用一次划分的误差绝对值下结论。
- **鸢尾花分类**：可用 \`DecisionTreeClassifier(criterion='gini'/'entropy', max_depth=...)\`，同时打印特征重要性，并与第 4 章的贝叶斯、第 9 章的 SVM 在同一划分下比较。
- **遥感场景**：决策树/随机森林对多波段特征不需要密度假设、能处理非线性，是遥感分类的常用基线；随机森林还能给出特征重要性（哪个波段最关键）。但轴对齐划分对"斜向"边界效率不高，且树对训练样本扰动敏感——这正是集成的价值。综合实践见 [遥感与小作业综合实践](19-遥感与小作业综合实践.md)。

## 6. 常见误区

1. **"信息增益大就一定该选"**——错。信息增益偏向取值数目多的特征；C4.5 用增益率修正，但增益率又偏向取值少的特征，需要"先筛增益再比增益率"的折中。
2. **"同类投影近、异类远是决策树的准则"**——混淆了 LDA 与决策树。前者是投影空间的散度比，后者是划分后的不纯度下降；本章的"纯"指叶结点类别单一。
3. **"基尼系数和信息熵是同一个东西"**——不是。两者都是不纯度度量，数值不同、无对数运算，通常给出相近但不必相同的划分。
4. **"AdaBoost 的 $\\alpha_t$ 是学习率"**——不是。$\\alpha_t$ 是**第 $t$ 个弱学习器的投票权重**，由加权错误率解析给出；学习率是另一个超参数。
5. **"$\\epsilon_t\\ge 0.5$ 时把 $\\alpha_t$ 取负继续训练"**——不建议。此时弱学习器差于随机猜，理论上应停止或重新初始化；简单反转标签只是把问题推给下一轮。
6. **"随机森林一定是 Bagging + 决策树，且一定更好"**——随机性体现在**特征和样本**两处；在小样本、特征高度相关或噪声很大时，它未必优于单棵树或线性模型，需实测。
7. **对笔记的客观看待**：课堂笔记强调"为什么"、把信息增益/基尼/AdaBoost 权重更新列为重点，方向正确；但手写推导中若未说明 $\\epsilon_t<0.5$ 的前提、未解释 $\\alpha_t$ 与归一化常数 $Z_t$ 的角色，初学者容易只记住公式。学习时要自己补上"损失 → 求导 → 权重更新"这条因果链。

## 7. 小结

- 决策树递归地按"不纯度下降最大"划分空间：ID3 用信息增益、C4.5 用增益率、CART 用基尼（分类）或平方误差（回归），CART 强制二叉树。连续值靠排序后取中点阈值处理。
- 过拟合由预剪枝（深度、叶样本数等）和后剪枝（代价复杂度）控制；sklearn 主要暴露预剪枝参数与 \`ccp_alpha\`。
- Bagging/随机森林通过平均降低方差，随机森林用随机特征进一步降低树间相关性；AdaBoost 串行重加权、以指数损失推导出 $\\alpha_t=\\frac12\\ln\\frac{1-\\epsilon_t}{\\epsilon_t}$ 与归一化权重更新，主要降低偏差。
- 小作业中销量数据是回归树，鸢尾花是分类树；与贝叶斯、SVM 比较须在相同划分口径下进行。

## 8. 延伸阅读 / 下一章

- [线性模型：回归、logistic 与 softmax](07-线性模型-回归-logistic与softmax.md)：另一种"直接学一条边界"的路线。
- [支持向量机：从感知机到核技巧](09-支持向量机-从感知机到核技巧.md)：最大间隔视角下的非线性分类。
- [无监督与半监督学习专题](14-无监督与半监督学习专题.md)：没有标签时如何"先分组再赋值"。
`,excerpt:' 第 5 章 决策树与集成学习 一句话定位：决策树用"一串 if-else 划分"把特征空间切成矩形区域，集成学习则把多棵树"攒"起来以互补短板。先修 机器学习基本概念与评估 01-机器学习基本概念与评估.md （过拟合、偏差方差）与 数学基础二：概率统计与最优化 03-数学基础'},{id:"06-k近邻算法与距离度量",num:6,h1:"第 6 章　k 近邻算法与距离度量",title:"k 近邻算法与距离度量",content:`# 第 6 章　k 近邻算法与距离度量

> 一句话定位：kNN 是唯一"不训练模型"的监督方法——它把整个训练集原样存下来，预测时才算距离、查邻居、投票。因此它是理解**"距离/相似性"这一核心概念**最短的入口，也是大作业 1-最近邻推理与小作业 classical 分类器的直接基础。先修 [机器学习基本概念与评估](01-机器学习基本概念与评估.md)（监督学习、过拟合、偏差方差）与 [数学基础一：向量、矩阵与微分](02-数学基础一-向量矩阵与微分.md)（范数、内积）。读完你应能手算三种距离、说清单位球的几何含义、解释维度灾难，并判断什么时候该用 kNN、什么时候它会失效。

## 1. 为什么需要这一章

前面五章的模型都在做同一件事：**从训练数据拟合出一组参数**（密度、划分阈值、树结构、权重），之后预测只需保存参数。kNN 打破了这个惯例，它一行参数都不拟合。专门为它留一章，有三个理由：

1. **它把"距离"推到了台前**。前面各章里"相似"是隐含的（贝叶斯里是密度、决策树里是不纯度、SVM 里是间隔），只有 kNN 把"两个样本有多像"直接写成一条公式。后面 [度量学习](15-度量学习-孪生对比与三元组网络.md) 整章都在讨论"如何学一个更好的距离"，起点就在这里。
2. **课程作业直接用它做推理**。大作业任务 2/3/4 的推理阶段是在 embedding 空间上做 **1-最近邻**；小作业 SAT-6 把孪生网络的 64 维 embedding 交给 KNN 作 classical 分类器之一（与 SVM、随机森林并列）。
3. **它是最容易被低估的基线**。实现只有十几行、无需调学习率、非线性边界天然支持，小样本上常不输复杂模型；同时它的失效方式（量纲、维度灾难、类别不平衡）也最有教学价值。

![图 06-1 kNN 的"无训练"流程](images/fig06-01-knn-lazy-flow.png)

> **图 06-1**　kNN 的"无训练"流程：训练阶段只把训练集原样存进内存，预测阶段才依次做"算 $N$ 个距离 → 取最近 $k$ 个 → 投票 / 平均"。**读图要点**：上半灰色框是**一次性**的，下半蓝色框是**每个查询点都要完整重做一遍**的，红色虚线表示每次查询都要把全部 $N$ 个样本重新读一遍。**容易看错的地方**：训练代价 $\\approx 0$ 不等于整体便宜——$M$ 个查询点的总代价是 $O(MNd)$，而逻辑回归那样的急切学习只需 $O(Nd)$ 训练 + $O(Md)$ 预测，$M$ 很大时 kNN 反而更慢。

## 2. 算法本身

### 2.1 预测流程

给定训练集 $D=\\{(\\mathbf x_i,y_i)\\}_{i=1}^{N}$，$\\mathbf x_i\\in\\mathbb R^d$，以及一个待预测的**查询点** $\\mathbf x_q$（标签未知，且**不在** $D$ 里）：

\`\`\`
① 对 i = 1…N 计算 d_i = dist(x_q, x_i)
② 取 d_i 最小的 k 个下标，构成邻居集合 N_k(x_q)
③ 决策：分类 → 出现次数最多的类别（多数投票）
        回归 → (1/k) Σ_{i∈N_k} y_i（邻居均值）
\`\`\`

多数投票写成公式是

$$
\\hat y=\\operatorname*{arg\\,max}_{c}\\ \\sum_{i\\in N_k(\\mathbf x_q)}\\mathbb I(y_i=c),
$$

其中 $\\mathbb I(\\cdot)$ 是**指示函数**（条件成立取 1，否则取 0），它数的是"k 个邻居里有几个属于类别 $c$"。

**必须区分两个集合**：$D$ 是训练集，预测时它的全部特征与标签都可见；查询点 $\\mathbf x_q$ 只出现在预测阶段，**不参与**任何"训练"。kNN 没有"模型"可保存，保存的就是 $D$ 本身。

### 2.2 惰性学习（instance-based learning）

kNN 被称为**惰性学习**：训练阶段只是把数据存进内存，**没有任何参数被更新**，全部计算推迟到预测时。

这带来一个反直觉的后果：**训练"零成本"不代表整体低成本**。在线服务若要对 $M$ 个查询点预测，kNN 总代价是 $O(MNd)$，而逻辑回归那样的"急切学习"只需 $O(Nd)$ 训练 + $O(Md)$ 预测。$M$ 很大时 kNN 反而更慢。

### 2.3 kNN 的三要素

课堂笔记把 kNN 归纳为"**距离度量、k 选择、决策规则**"，这个归纳很干净，本章按它展开：

| 要素 | 对应小节 | 一句话 |
| --- | --- | --- |
| 距离度量 | §3 | 用什么尺子量"像不像" |
| $k$ 的选择 | §4 | 看几个邻居 |
| 决策规则 | §2.1、§5.5、§6 | 邻居怎么合成一个预测 |

三要素互相独立，换任何一个都会改变结果——§5 的手算例会直接看到这一点。

## 3. 距离度量（本章重点）

### 3.1 距离的四条公理

函数 $d(\\cdot,\\cdot)$ 要能当"距离"用，需满足四条性质（笔记在这一页把它们全部圈了出来）：

| 名称 | 公式 | 直观含义 |
| --- | --- | --- |
| 非负性 | $d(\\mathbf x,\\mathbf y)\\ge 0$ | 距离不会是负数 |
| 区分性 | $d(\\mathbf x,\\mathbf y)=0\\iff \\mathbf x=\\mathbf y$ | 距离为 0 就是同一个点 |
| 对称性 | $d(\\mathbf x,\\mathbf y)=d(\\mathbf y,\\mathbf x)$ | 谁量谁都一样 |
| 三角不等式 | $d(\\mathbf x,\\mathbf z)\\le d(\\mathbf x,\\mathbf y)+d(\\mathbf y,\\mathbf z)$ | 绕路不会更近 |

满足全部四条才叫**度量（metric）**。注意 **kNN 并不要求非度量**——只要能给出"谁更近"的排序即可，所以余弦相似度这类非度量也被广泛使用（§10.2）。但满足公理时结论更有保证。

### 3.2 欧氏、曼哈顿、切比雪夫

记差值 $\\Delta_i=|x_i-y_i|$。

**欧氏距离（L2）**——初中几何"两点间直线距离"的 $d$ 维版本：

$$
d_2(\\mathbf x,\\mathbf y)=\\sqrt{\\sum_{i=1}^{d}(x_i-y_i)^2}.
$$

**曼哈顿距离（L1）**——只能沿坐标轴走（像在曼哈顿街区走路）时的最短路程：

$$
d_1(\\mathbf x,\\mathbf y)=\\sum_{i=1}^{d}|x_i-y_i|.
$$

**切比雪夫距离（L∞）**——只走"最长的那一段"，取各维差值的最大值（国际象棋里"王"的走法）：

$$
d_\\infty(\\mathbf x,\\mathbf y)=\\max_{1\\le i\\le d}|x_i-y_i|.
$$

三者对任意两点恒满足

$$
d_\\infty\\ \\le\\ d_2\\ \\le\\ d_1.
$$

证明很直观：$d_2=\\sqrt{\\sum\\Delta_i^2}\\ge\\sqrt{(\\max\\Delta_i)^2}=d_\\infty$；而 $\\sum\\Delta_i^2\\le(\\sum\\Delta_i)^2$（展开后多出非负的交叉项），故 $d_2\\le d_1$。**这条不等式是手算距离时最好的自检工具**（§3.5）。

### 3.3 单位球：三种距离的几何形状

笔记在这一页手绘了三个坐标系：一个圆、一个菱形、一个正方形。这是全章最直观的一处，务必理解透。

**什么是单位球**：把所有"到原点距离为 1 的点"画出来，得到的图形就是该距离下的**单位球**（$d=2$ 时也叫单位圆）。写成集合是 $B_p=\\{\\mathbf x:\\|\\mathbf x\\|_p\\le 1\\}$（取 $\\le$ 得实心球，取 $=$ 得球面）。

| 距离 | 二维单位球形状 | 顶点 | 直观记忆 |
| --- | --- | --- | --- |
| L1 曼哈顿 | **菱形**（正方形旋转 45°） | $(\\pm1,0),(0,\\pm1)$ | 四个尖朝坐标轴 |
| L2 欧氏 | **圆** | 半径 1，处处光滑 | 初中几何 |
| L∞ 切比雪夫 | **正方形**（轴对齐） | $(\\pm1,\\pm1)$ | 四个角朝斜向 |

![图 06-2 三种距离的单位球与 k 对决策边界的影响](images/fig06-01-knn-distance-k.png)

> **图 06-2**　左：L2 / L∞ / L1 的单位球分别是圆 / 轴对齐正方形 / 菱形；中、右：同一份数据上 $k=1$ 与 $k=15$ 的决策边界。**读图要点**：三个单位球都经过 $(\\pm1,0)$、$(0,\\pm1)$，但只有 L∞ 的正方形经过 $(\\pm1,\\pm1)$——它的"角"朝斜向，所以沿斜对角方向伸得更远；$k$ 从 1 变到 15，边界从锯齿状变成一条平滑曲线。**容易看错的地方**：这三种形状是**同一族**（闵可夫斯基）在不同 $p$ 下的特例，不是三种互不相干的距离；$k=15$ 的边界平滑是**偏差变大**换来的，不代表"更准"。

**为什么形状不同会改变"谁最近"**：以查询点为球心、$r$ 为半径画邻域，它的形状就是对应单位球放大 $r$ 倍——L∞ 的邻域是**轴对齐正方形**、L1 是**菱形**、L2 是**圆**。同一个 $r$ 下三者圈进来的点集不同，于是"最近的 $k$ 个"可能不同。

具体例子。查询点 $\\mathbf x_q=(0,0)$，两个候选点：

| 点 | $d_2$ | $d_1$ | $d_\\infty$ |
| --- | --- | --- | --- |
| $A=(2,0)$ | $2$ | $2$ | $2$ |
| $B=(1.5,1.5)$ | $\\sqrt{4.5}\\approx2.121$ | $3$ | $1.5$ |

**用 L2 或 L1 时 $A$ 最近；用 L∞ 时 $B$ 最近**。原因就是 L∞ 的邻域是轴对齐正方形，沿"斜对角"方向伸得更远（正方形的角在 $(1.5,1.5)$ 方向上够得着），而 L2 的圆在这个方向上够不着。

再看 L1 与 L2 的分歧：

| 点 | $d_2$ | $d_1$ |
| --- | --- | --- |
| $C=(1.4,1.4)$ | $\\sqrt{3.92}\\approx1.980$ | $2.8$ |
| $D=(2.0,0.1)$ | $\\sqrt{4.01}\\approx2.002$ | $2.1$ |

**L2 判 $C$ 最近，L1 判 $D$ 最近**。规律是：L1 偏好"各维差值均匀"的点，L2 更能容忍"某一方向差很多、其余差不多"。所以 L1 在特征方向重要性相近、且存在离群值时更稳健；L∞ 极端依赖单维最大差值，对噪声最敏感。

![图 06-3 三种距离给出不同的最近邻](images/fig06-03-knn-three-distances.png)

> **图 06-3**　同一个查询点 $\\mathbf x_q=(0,0)$、同一组候选点，分别画出 L2 / L1 / L∞ 的邻域轮廓（圆 / 菱形 / 正方形）与各自选出的最近邻。**读图要点**：左图 L2 与 L1 都判 $A=(2,0)$ 最近（$2.000<2.121$、$2.000<3.000$），L∞ 却判 $B=(1.5,1.5)$ 最近（$1.500<2.000$）；右图 L2 判 $C=(1.4,1.4)$ 最近（$1.980<2.002$），L1 判 $D=(2.0,0.1)$ 最近（$2.100<2.800$）。**容易看错的地方**：右图 $D$ 到查询点的距离是 $2.002$，只比 $C$ 的 $1.980$ 大 $0.022$，图上几乎贴在圆上——差这么一点就是"另一个最近邻"；另外每条轮廓的半径取的是**该度量下最近邻的距离**，三条轮廓半径并不相同，不能拿同一个 $r$ 去比较。

### 3.4 闵可夫斯基距离：统一框架

三种距离是同一家族在不同参数下的特例。**闵可夫斯基（Minkowski）距离**为

$$
d_p(\\mathbf x,\\mathbf y)=\\Bigl(\\sum_{i=1}^{d}|x_i-y_i|^p\\Bigr)^{1/p},\\qquad p\\ge 1.
$$

| $p$ | 退化为 | 名称 |
| --- | --- | --- |
| $p=1$ | $\\sum\\vert x_i-y_i\\vert$ | 曼哈顿 |
| $p=2$ | $\\sqrt{\\sum(x_i-y_i)^2}$ | 欧氏 |
| $p\\to\\infty$ | $\\max_i\\vert x_i-y_i\\vert$ | 切比雪夫 |

$p\\to\\infty$ 看似"跳跃"，其实有干净的证明。记 $M=\\max_i|x_i-y_i|$，则 $M^p\\le\\sum_i|x_i-y_i|^p\\le d\\,M^p$，开 $p$ 次方得 $M\\le d_p\\le M\\,d^{1/p}$；而 $d^{1/p}\\to1$（$p\\to\\infty$），夹逼得 $d_p\\to M$。这个证明值得自己写一遍。

**$p$ 的直观含义**：$p$ 越大，**最大的那一维差值被放大得越厉害**，距离越由"最差的那一维"决定；$p$ 越小，各维差值越"平均地"贡献。

**一个记号提醒**：教材里 $n$ 常表示**维数**、$p$ 表示 Minkowski 指数。笔记同一页既写"$n=2$ 为欧氏"又写"$p=\\infty$ 切比雪夫"，等于让 $n$ 承担了两种含义。建议统一用 $p$ 表示指数、$d$ 表示维数。

![图 06-4 闵可夫斯基单位球随 p 的连续过渡](images/fig06-04-minkowski-balls.png)

> **图 06-4**　二维平面上 $p=1,1.5,2,4,10,\\infty$ 六种闵可夫斯基单位球，颜色由浅到深对应 $p$ 由小到大。**读图要点**：左图把六个球叠在一起，可以直接读出 $B_1\\subset B_2\\subset B_\\infty$ 的嵌套关系；右侧六个小图展示"菱形 → 圆 → 正方形"的连续过渡，$p=1.5$ 已经明显鼓起来，$p=10$ 肉眼上与正方形几乎无法区分。**容易看错的地方**：$p\\to\\infty$ 不是"跳变"，而是由夹逼定理连续逼近 $\\max_i|x_i-y_i|$；颜色深浅只表示 $p$ 的大小，**不表示**哪种距离"更好"。

### 3.5 手算算例（附自检方法）

笔记在这一页画了坐标系里的三个点 $(1,1)$、$(5,1)$、$(4,4)$，旁边写"欧 / 曼 / 切"与"√10, 4, 4"。**用同一个例子同时算三种距离，这个思路很好**——横向对照正是理解它们的最好方式。但那组数值需要核对。

先给出点对 $(1,1)$ 与 $(4,4)$ 的正确结果，差值向量为 $(3,3)$：

| 距离 | 逐项计算 | 结果 |
| --- | --- | --- |
| 欧氏 $d_2$ | $\\sqrt{3^2+3^2}=\\sqrt{9+9}$ | $\\sqrt{18}\\approx4.243$ |
| 曼哈顿 $d_1$ | $3+3$ | $6$ |
| 切比雪夫 $d_\\infty$ | $\\max(3,3)$ | $3$ |

即**正确答案是 $\\sqrt{18}/6/3$，不是 $\\sqrt{10}/4/4$**。用不等式粗检：$3\\le4.243\\le6$ ✓。

笔记里的 $\\sqrt{10}$ 和 $4$ 从哪来？$\\sqrt{10}$ 出现在差值为 $(3,1)$ 的点对上（如 $(1,1)$ 与 $(4,2)$：$d_2=\\sqrt{9+1}$、$d_1=4$、$d_\\infty=3$）；三个距离全为 $4$ 出现在差值为 $(4,0)$ 的点对上（正是 $(1,1)$ 与 $(5,1)$：三者都是 $4$）。**合理推测是笔记把两组点对的结果混记了**——方法没错，数值记串了。

**这类手算错误怎么自检**（这一条比答案本身更重要）：

1. **先写差值向量** $\\boldsymbol\\Delta=(\\Delta_1,\\dots,\\Delta_d)$，逐分量列出，不要跳步直接写平方和。
2. **欧氏距离分三行写**：逐分量平方 → 求和 → 开方。绝大多数错误出在"平方和"这一步，所以**平方和要单独核对一遍**（$3^2+3^2=9+9=18$，不是 $10$）。
3. **曼哈顿**：逐分量取绝对值后相加。**切比雪夫**：取 $|\\Delta_i|$ 的最大值，注意**只取最大那一项**，不要与别的相加。
4. **用 $d_\\infty\\le d_2\\le d_1$ 做粗检**。但要注意它**发现不了本例的错误**：$\\sqrt{10}\\approx3.16\\le4\\le4$ 同样成立。所以它只能排除"数量级明显不对"，不能代替逐项核对。

### 3.6 特征量纲与标准化

上面所有公式都隐含一个前提：**各维数值可以相加**。一旦量纲不同，前提就不成立。

举个遥感里很真实的例子：两个特征为归一化植被指数 NDVI（无量纲，$[-1,1]$）与高程（米）。查询点 $\\mathbf x_q=(0.10,\\ 150)$，候选点：

- $B=(0.10,\\ 1500)$：NDVI 与查询点**完全相同**，只有高程差 $1350$ m；
- $A=(0.80,\\ 160)$：NDVI 差 $0.70$（几乎跨越取值范围的一半），高程只差 $10$ m。

$$
d_2(\\mathbf x_q,B)=\\sqrt{0^2+1350^2}=1350,
\\qquad
d_2(\\mathbf x_q,A)=\\sqrt{0.70^2+10^2}=\\sqrt{100.49}\\approx10.02.
$$

NDVI 差 $0.70$ 的 $A$ 距离只有 $10.02$，NDVI 完全相同的 $B$ 距离却是 $1350$。**"NDVI 是否相同"这个信息在距离里几乎不占权重**：看 $A$ 那一项，NDVI 维的贡献是 $0.49/100.49=0.49\\%$，高程维占 $99.51\\%$。这就是"数值大的特征主导距离"。

**解决办法：先标准化**。z-score 标准化为

$$
\\tilde x_{ij}=\\frac{x_{ij}-\\mu_j}{\\sigma_j},
\\qquad
\\mu_j=\\frac1N\\sum_{i=1}^{N}x_{ij},\\quad
\\sigma_j=\\sqrt{\\frac1N\\sum_{i=1}^{N}(x_{ij}-\\mu_j)^2}.
$$

标准化后每维都是"以标准差为单位"的偏离量，量纲被抹平，各维贡献可比。

**两个必须记住的规范**：① **统计量只能来自训练集**，验证集、测试集要**复用**训练集的 $\\mu_j,\\sigma_j$，不能把三者合并后统一标准化——那等于让测试集信息提前泄漏进预处理（见 [19](19-遥感与小作业综合实践.md) §8）；② 标准化不是万能的，若某维方差极小（几乎恒定），标准化会把它放大成纯噪声，是否标准化、标准化哪些维要在验证集上确认。

补充：遥感的 R/G/B/NIR 四通道本就同量纲（反射率，归一化到 $[0,1]$），通道间差异不极端；但一旦混入高程、坡度、纹理统计量、面积这类特征，标准化就是必需的。

![图 06-5 为什么 kNN 必须先标准化](images/fig06-02-knn-scaling.png)

> **图 06-5**　同一组点在原始尺度与 z-score 标准化后的分布，以及两种尺度下 5 个最近邻的类别构成。**读图要点**：原始尺度下特征 2 的取值范围（450–620）比特征 1（0–7）大两个数量级，欧氏距离几乎只由特征 2 决定；标准化后两维都变成 z 分数，贡献相当。**容易看错的地方**：标准化用的 $\\mu_j,\\sigma_j$ **只能来自训练集**，验证集与测试集要复用同一组统计量；右图两种尺度下最近邻的类别构成可能完全不同，所以"是否标准化"会直接改变结论，而不只是"精度问题"。

### 3.7 马氏距离与巴氏距离（点到为止）

笔记还记了两种距离，各针对 L2 的一个缺陷：

- **马氏（Mahalanobis）距离** $d(\\mathbf x,\\mathbf y)=\\sqrt{(\\mathbf x-\\mathbf y)^{\\mathsf T}\\mathbf S^{-1}(\\mathbf x-\\mathbf y)}$，$\\mathbf S$ 是**协方差矩阵**。它把"方差大、相关性强的方向"压缩，等价于先白化再算欧氏距离，**对量纲天然免疫**，是"L2 + 标准化"的升级版；代价是要估计 $\\mathbf S$，小样本时估计不稳。笔记写的 $\\mathbf S$ 通常也记作 $\\boldsymbol\\Sigma$，只要明确它是协方差矩阵即可。
- **巴氏（Bhattacharyya）距离** $d(\\mathbf x,\\mathbf y)=-\\ln\\sum_i\\sqrt{x_iy_i}$，用于比较两个**概率分布**（要求 $x_i,y_i\\ge0$ 且和为 1），不是特征向量的通用距离。

如何**学**一个更好的距离属于度量学习，见 [15](15-度量学习-孪生对比与三元组网络.md)。

## 4. $k$ 的选择

### 4.1 偏差-方差视角

笔记里那句"**$K$ 越大越简单**"是全笔记最有价值的直觉之一，比"$k$ 需要实验确定"直白得多。它的准确展开是：

| | $k$ 小（甚至 $k=1$） | $k$ 大 |
| --- | --- | --- |
| 决策边界 | 曲折、贴紧训练点 | 平滑、接近直线 |
| 训练误差 | 极低（$k=1$ 时恒为 0） | 升高 |
| 方差 | **大**：训练集稍一扰动，边界就变 | **小**：多数投票平滑掉了扰动 |
| 偏差 | 小（能拟合复杂结构） | **大**：可能把别的类也圈进来 |
| 对噪声 | 敏感：一个错标点就造出一块错误区域 | 稳健：单个噪声点被多数邻居淹没 |

口诀：**$k$ 小 → 记住数据（过拟合）；$k$ 大 → 抹平细节（欠拟合）**。

**极端情形 $k=N$**：所有训练样本都是邻居，分类结果恒为**训练集多数类**，回归结果恒为**训练集全局均值**——模型完全不管局部结构，退化成常数预测器。

### 4.2 $k=1$ 的极端与 Voronoi 剖分

$k=1$ 时决策区域构成 **Voronoi 剖分**：每个训练点"占领"离它最近的那块区域。因此 $k=1$ 有两个特点：训练误差恒为 0（每个训练点最近的就是它自己）；任何**错标点或噪声点**都会在自己周围造出一块属于错误类别的小岛。

$k=1$ 并不"错"，它是无偏估计的极端，在标签干净、样本充足时经常是不错的基线。但它给出"硬"的区域边界，且没有概率输出（除非用邻居距离做软化）。

![图 06-6 同一份数据上 k=1/5/15 的决策边界](images/fig06-06-knn-k-compare.png)

> **图 06-6**　同一份二维两类数据（外加一个故意放错的噪声点）上 $k=1$、$k=5$、$k=15$ 的决策边界。**读图要点**：$k=1$ 的边界呈锯齿状并贴合每个训练点，空心圈标出的噪声点周围被单独划出一块蓝色孤岛；$k=5$ 时边界明显平滑、孤岛消失；$k=15$ 时边界接近一条直线。**容易看错的地方**：$k=1$ 的训练误差恒为 0，但这只说明它"记住了数据"；$k$ 变大让边界平滑是**用偏差换方差**的结果，极端情形 $k=N$ 会退化成恒为训练集多数类的常数预测器。

### 4.3 怎么选 $k$

**不要凭感觉定，用验证集或交叉验证选**。笔记手绘的 K 折示意图正是这个意思。实操要点：

- **$k$ 通常取奇数**：两类问题时奇数避免平票，但这不是硬性规定（平票时 sklearn 按类别编号取小者，属实现细节，不应依赖）。
- **$k$ 不宜超过训练集大小的一个小比例**：$k$ 接近 $N$ 就退化成常数预测器。
- **候选网格要小**：$k\\in\\{1,3,5,7,11,15\\}$ 这类就够，用**验证集 macro-F1**（类别不平衡时）选出最好的，**选定后不再回看测试集**。
- **一个重要的协议细节**：选好超参后**不要把训练集与验证集合并重新拟合再报测试结果**。小作业 SAT-6 的 \`fit-classical\` 明确规定"验证集 macro-F1 最大，并列取第一个候选，**不做 train+val refit**"——协议一致，不同分类器之间才可比。

## 5. 一个可手算的完整例子

### 5.1 数据与查询点

10 个二维点，两类（$A$ = 植被，$B$ = 水体），两个特征**量纲相同**（都在 $[0,8]$ 内）。$A$ 类聚集在左下、$B$ 类聚集在右上，编号 5 是 $A$ 类的一个**离群点**（故意放的噪声）。查询点 $\\mathbf x_q=(4,4)$，落在两类之间。

| 编号 | $(x_1,x_2)$ | 类 | | 编号 | $(x_1,x_2)$ | 类 |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | $(1,1)$ | $A$ | | 6 | $(6,5)$ | $B$ |
| 2 | $(1,3)$ | $A$ | | 7 | $(7,6)$ | $B$ |
| 3 | $(2,2)$ | $A$ | | 8 | $(8,6)$ | $B$ |
| 4 | $(3,1)$ | $A$ | | 9 | $(7,8)$ | $B$ |
| 5 | $(8,1)$ | $A$ | | 10 | $(5,5)$ | $B$ |

![图 06-7 手算算例的散点图](images/fig06-07-knn-handcalc.png)

> **图 06-7**　左：§5.1 的 10 个训练点（绿圆 = $A$ 类植被、蓝三角 = $B$ 类水体、空心圈 = 5 号离群点）与查询点 $(4,4)$，红、紫两个虚线圆分别是 $k=3$（$r=\\sqrt{8}\\approx2.828$）与 $k=5$（$r=\\sqrt{10}\\approx3.162$）的邻域；右：按距离平方升序的条形图与两条截止线。**读图要点**：$k=3$ 圈进 10、6、3 三个点（$B$ 两票 $A$ 一票 → 预测 $B$），$k=5$ 再圈进 2、4（$B$ 两票 $A$ 三票 → 预测 $A$），预测翻转。**容易看错的地方**：2 号与 4 号的 $d^2$ 并列都是 10，图上两根条一样长——并列时必须说明如何打破平局；这里两者同属 $A$ 类所以不影响 $k=5$ 的投票。

### 5.2 等权投票：$k=3$ 与 $k=5$

逐项列出**距离平方**（平方与距离同序，比开方省事）：

| 编号 | 点 | 类 | $\\Delta_1$ | $\\Delta_2$ | $d^2=\\Delta_1^2+\\Delta_2^2$ | $d$ |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | $(1,1)$ | $A$ | $3$ | $3$ | $9+9=18$ | $4.243$ |
| 2 | $(1,3)$ | $A$ | $3$ | $1$ | $9+1=10$ | $3.162$ |
| 3 | $(2,2)$ | $A$ | $2$ | $2$ | $4+4=8$ | $2.828$ |
| 4 | $(3,1)$ | $A$ | $1$ | $3$ | $1+9=10$ | $3.162$ |
| 5 | $(8,1)$ | $A$ | $4$ | $3$ | $16+9=25$ | $5.000$ |
| 6 | $(6,5)$ | $B$ | $2$ | $1$ | $4+1=5$ | $2.236$ |
| 7 | $(7,6)$ | $B$ | $3$ | $2$ | $9+4=13$ | $3.606$ |
| 8 | $(8,6)$ | $B$ | $4$ | $2$ | $16+4=20$ | $4.472$ |
| 9 | $(7,8)$ | $B$ | $3$ | $4$ | $9+16=25$ | $5.000$ |
| 10 | $(5,5)$ | $B$ | $1$ | $1$ | $1+1=2$ | $1.414$ |

排序：$2(10B)<5(6B)<8(3A)<10(2A)=10(4A)<13(7B)<18(1A)<20(8B)<25(5A)=25(9B)$。

- **$k=3$**：邻居 10($B$)、6($B$)、3($A$) → $B$ 两票、$A$ 一票 → **预测 $B$**。
- **$k=5$**：邻居 10($B$)、6($B$)、3($A$)、2($A$)、4($A$) → $B$ 两票、$A$ 三票 → **预测 $A$**。

同一个查询点，$k$ 从 3 变成 5，预测翻转。这正是 §4.1 说的"$k$ 越大边界越平滑"的最小可见版本。（编号 2 与 4 的 $d^2$ 都是 10，出现并列；但两者同属 $A$ 类，不影响 $k=5$ 的投票。若并列跨越不同类别，就必须明确说明"如何打破平局"，否则结果不可复现。）

### 5.3 换成不同量纲、不做标准化

假设 $x_2$ 的单位从"米"换成"厘米"，即 $x_2$ 整体放大 100 倍，其余一切不变。查询点变为 $(4,400)$，距离平方为：

$$
\\begin{aligned}
&90009(1A),\\ 10009(2A),\\ 40004(3A),\\ 90001(4A),\\ 90016(5A),\\\\
&10004(6B),\\ 40009(7B),\\ 40016(8B),\\ 160009(9B),\\ 10001(10B).
\\end{aligned}
$$

排序：$10001(10B)<10004(6B)<10009(2A)<40004(3A)<40009(7B)<\\cdots$

- **$k=3$**：10($B$)、6($B$)、2($A$) → **预测 $B$**（与 5.2 相同）。
- **$k=5$**：10($B$)、6($B$)、2($A$)、3($A$)、**7($B$)** → $B$ 三票、$A$ 两票 → **预测 $B$**（**与 5.2 相反**）。

第 5 名从 $A$ 类的 4 号换成了 $B$ 类的 7 号：7 号与 6 号在 $x_2$ 上只差 $1$（放大后 $100$），在这个尺度下它们"几乎一样近"。**$x_2$ 维以压倒性权重接管了排序，$x_1$ 维基本失效。**

### 5.4 做 z-score 标准化之后

用训练集统计量标准化（只用这 10 个训练点算，查询点不参与）：

$$
\\mu_1=4.8,\\ \\sigma_1=\\sqrt{7.16}\\approx2.6758;\\qquad \\mu_2=3.8,\\ \\sigma_2=\\sqrt{5.76}=2.4.
$$

（核对：$\\sum x_{i1}=48,\\sum x_{i1}^2=302,\\sum x_{i2}=38,\\sum x_{i2}^2=202$；$\\sigma_1^2=30.2-23.04=7.16$，$\\sigma_2^2=20.2-14.44=5.76$。）

标准化后 $\\tilde x_1=(x_1-4.8)/2.6758$、$\\tilde x_2=(x_2-3.8)/2.4$，查询点 $\\tilde{\\mathbf x}_q=(-0.2990,\\ 0.0833)$。距离平方排序为

$$
0.3133(10B)<0.7323(6B)<1.2531(3A)<1.4306(2A)<1.7022(4A)<1.9514(7B)<2.8195(1A)<2.9291(8B)<3.7971(5A)<4.0348(9B).
$$

- **$k=3$**：10($B$)、6($B$)、3($A$) → **预测 $B$**。
- **$k=5$**：10($B$)、6($B$)、3($A$)、2($A$)、4($A$) → $B$ 两票、$A$ 三票 → **预测 $A$**。

标准化把 5.3 中被 $x_2$ 扭曲的排序拉回了与 5.2 一致的结果。**结论：量纲不是"精度问题"，它能直接翻转预测结果。**

### 5.5 距离加权投票

"多数投票"把 $k$ 个邻居**一视同仁**，这并不合理——距离 $0.56$ 的邻居显然比距离 $1.30$ 的更有发言权。**距离加权**给每个邻居一个随距离递减的权重，最常用的是倒数：

$$
w_i=\\frac{1}{d_i+\\varepsilon},\\qquad
\\hat y=\\operatorname*{arg\\,max}_{c}\\ \\sum_{i\\in N_k}w_i\\,\\mathbb I(y_i=c),
$$

$\\varepsilon$ 是极小正数（如 $10^{-8}$），防止查询点恰好等于某个训练点时 $1/0$ 爆炸（sklearn 的 \`weights='distance'\` 就是这个实现）。

用 5.2 的 $k=5$ 邻居算一遍（原始尺度，距离为 $\\sqrt2,\\sqrt5,\\sqrt8,\\sqrt{10},\\sqrt{10}$）：

| 编号 | 类 | $d$ | $w=1/d$ |
| --- | --- | --- | --- |
| 10 | $B$ | $1.4142$ | $0.7071$ |
| 6 | $B$ | $2.2361$ | $0.4472$ |
| 3 | $A$ | $2.8284$ | $0.3536$ |
| 2 | $A$ | $3.1623$ | $0.3162$ |
| 4 | $A$ | $3.1623$ | $0.3162$ |

$$
W_B=0.7071+0.4472=1.1543,\\qquad W_A=0.3536+0.3162+0.3162=0.9860.
$$

**$W_B>W_A$，加权投票预测 $B$**——而等权投票（5.2）预测 $A$。最近的 10 号是 $B$ 类且权重最大，把结果拉了过去。

这说明**"多数投票"与"加权投票"是两种不同的决策规则，会给出不同答案**，不要混为一谈。加权投票在邻居距离差异大时更合理，差异很小时则与等权投票差别不大。

## 6. kNN 回归

回归只需把"投票"换成"平均"：**等权均值** $\\hat y=\\frac1k\\sum_{i\\in N_k}y_i$；**距离加权均值** $\\hat y=\\dfrac{\\sum_{i\\in N_k}w_i y_i}{\\sum_{i\\in N_k}w_i}$（分母是权重和，用于归一化，**不能省**）。

最小例子：$k=3$，三个邻居标签为 $2,4,6$，距离为 $1,2,4$（权重 $1,0.5,0.25$）：

$$
\\hat y_{\\text{等权}}=\\frac{2+4+6}{3}=4,
\\qquad
\\hat y_{\\text{加权}}=\\frac{1\\cdot2+0.5\\cdot4+0.25\\cdot6}{1+0.5+0.25}=\\frac{5.5}{1.75}\\approx3.143.
$$

加权结果偏向最近的邻居（标签 $2$），小于等权均值，符合直觉。

**注意**：kNN 回归的输出永远是**训练标签的（加权）平均**，所以它**无法外推**——预测值永远落在训练标签的取值范围之内。若数据有明确趋势（如随时间增长的序列），kNN 回归会在两端系统性偏低/偏高。

## 7. 优缺点

**优点**：① 无需任何分布或函数形式假设，非线性决策边界天然支持；② 训练零开销，新增数据只需追加、无需重训（流式/增量场景有用）；③ 决策过程可解释，可以指着"最近的 5 个样本"说明预测依据；④ 实现极简、容易做正确，是很好的**基线**；⑤ 对**多分类**天然支持，不需要像 SVM 那样做 one-vs-rest。

**缺点**：① **预测慢**，每次查询要算 $N$ 个 $d$ 维距离，$O(Nd)$，十万级样本 + 大量查询时是硬瓶颈（§8 有缓解方案）；② **高维失效**（见 7.1）；③ **对量纲和无关特征敏感**——无关特征会给距离注入纯噪声，稀释掉真正有判别力的维度（§3.6 讨论的是量纲；无关特征的问题连标准化也解决不了）；④ **类别不平衡时偏向大类**：多数投票按邻居个数计票，若 $B$ 类占 $80\\%$，落在 $A$ 类区域的查询点的 $k$ 个邻居很可能多数是 $B$。缓解手段是距离加权、调整各类在邻居集合中的采样比例、或做类先验校正；⑤ **不输出概率**（只能用"邻居中该类占比"作粗略估计，不是校准过的概率）；⑥ 无法处理缺失值（需先插补），回归**不能外推**。

### 7.1 维度灾难：准确的说法

"高维失效"常被说得过玄，准确的机制是**空间体积随维数指数增长，样本变得极其稀疏**。定量地看：$d$ 维单位立方体体积为 1，若要圈出**体积占比 $10\\%$** 的邻域，每维边长 $r$ 需满足 $r^d=0.1$，即 $r=0.1^{1/d}$。

| 维数 $d$ | $r=0.1^{1/d}$ | 含义 |
| --- | --- | --- |
| $1$ | $0.100$ | 邻域只占坐标轴的 $10\\%$ |
| $2$ | $0.316$ | 每维跨过约 $1/3$ |
| $10$ | $0.794$ | 每维跨过约 $80\\%$ |
| $100$ | $0.977$ | 每维跨过 $97.7\\%$，邻域 ≈ 整个空间 |

也就是说，**维数一高，"最近的 $k$ 个邻居"其实离得一点都不近**——要覆盖同样比例的样本，邻域必须几乎铺满每一维的整个取值范围。后果是"局部"这个概念失效：邻居集不再反映查询点的局部结构，$k$ 大时预测退化向全局常数，$k$ 小时结果由噪声主导。

两个必要的限定，避免夸大：① **这是"维度灾难"而非"维度诅咒一切"**——高维**并不意味着 kNN 必然失败**。若数据实际落在低维流形上（相关性极强），有效维数远低于名义维数，kNN 仍可工作；降维（[08](08-降维与线性判别分析.md)）与度量学习（[15](15-度量学习-孪生对比与三元组网络.md)）正是针对这一点。② **维数高但 $N$ 也极大时**，稀疏性可被样本量部分补偿——只是所需的 $N$ 随维数增长得很快。

![图 06-8 维度灾难](images/fig06-08-curse-of-dim.png)

> **图 06-8**　左：固定体积占比 $10\\%$ 时所需邻域边长 $r=0.1^{1/d}$ 随维数 $d$ 的曲线；中、右：同样 200 个样本在 $d=2$ 与 $d=10$（投影到前两维）时的稀疏程度。**读图要点**：$r$ 从 $d=1$ 的 $0.100$ 涨到 $d=2$ 的 $0.316$、$d=10$ 的 $0.794$、$d=100$ 的 $0.977$；同样 200 个样本，1-最近邻平均距离从 $d=2$ 的 $0.038$ 涨到 $d=10$ 的 $0.617$。**容易看错的地方**：右图的方形只是 10 维超立方体在第 1、2 维上的**投影**——它在图上盖住 115 个点的投影，但真实 10 维邻域里只有 24 个点；别把投影面积当成体积占比。

## 8. 高效实现：kd 树与球树（点到为止）

**暴力搜索**（sklearn 的 \`algorithm='brute'\`）对每个查询点遍历全部 $N$ 个训练样本，代价 $O(Nd)$。$N$ 到十万量级、查询点也很多时不可接受。

**kd 树**的思路是**空间划分**：递归地选一个维度、按该维度的**中位数**切一刀，把空间分成两个半空间，递归下去得到一棵二叉树，叶结点存少量样本（sklearn 的 \`leaf_size\` 默认 30）。查询时沿树往下走到叶结点收集样本，再**回溯**检查兄弟子树是否可能含更近的点（用"查询点到切分超平面的距离"与"当前第 $k$ 近的距离"比较来剪枝）。因为大部分子树被剪掉，**平均**查询代价约 $O(\\log N)$（还乘上与 $d$ 相关的因子），比暴力搜索快很多。建树本身是 $O(N\\log N)$，一次性付出。

**球树**（ball tree）用超球而非轴对齐超矩形划分，对**簇状分布**的数据和 L2 以外的度量更友好。

**一个必须记住的限定**：kd 树的 $O(\\log N)$ 是**平均情形**，最坏情况仍可能退化到接近暴力搜索——高维空间中切分超平面几乎无法有效剪枝（回到 §7.1 的稀疏性：查询点到几乎每个子树的边界都"差不多近"），于是要访问大量结点。sklearn 文档明确指出：$d$ 较高（大致超过 20）时 kd 树/球树往往不比暴力搜索快，\`algorithm='auto'\` 会据此自动选择。

![图 06-9 kd 树空间划分与查询剪枝](images/fig06-09-kdtree.png)

> **图 06-9**　左：12 个点上按 $x_1$、$x_2$ 中位数交替切分得到的 8 个不重叠矩形区域；右：对应的二叉树，以及查询点 $q=(9,2)$ 的一次查询。**读图要点**：红线是下行路径（第 1 维 $9>5.5$ 走右、第 2 维 $2\\leq5.5$ 走下、第 1 维 $9>7$ 走右）到达叶 $\\{8,9\\}$，其中 9 号 $(10,3)$ 距离 $1.414$ 成为当前最优；回溯时三棵兄弟子树到切分面的距离分别是 $2.0$、$3.5$、$3.5$，都大于 $1.414$，因此全部剪掉。**容易看错的地方**：剪枝比较的是"查询点到切分面的距离"与"当前第 $k$ 近的距离"，不是"兄弟子树里最近点的距离"；另外 $O(\\log N)$ 只是**平均**情形，高维时最坏会退化到接近暴力搜索。

## 9. kNN 与 K-means 的区别

这两个名字都带 K，是最常被混淆的一对。[14](14-无监督与半监督学习专题.md) §2.2 已给过一张对照表，这里从"学习范式"的角度再展开一层：

| 维度 | K-means | kNN（k 近邻） |
| --- | --- | --- |
| 学习范式 | **无监督**聚类 | **监督**分类/回归 |
| 输入 | 只有特征 $\\mathbf x_i$ | 特征 + 标签 $(\\mathbf x_i,y_i)$ |
| 目标 | 把样本分成 $K$ 个簇 | 给查询点预测类别/数值 |
| 训练阶段 | **有**：交替"分配—更新中心"迭代到收敛 | **没有**：原样存训练集（惰性学习） |
| $K$ 的含义 | **簇的个数**（决定分成几组） | **邻居的个数**（决定投票看几个） |
| 预测时计算 | 只需比较到 $K$ 个中心的距离，$O(Kd)$ | 要比较到全部 $N$ 个训练样本，$O(Nd)$ |
| 主要距离 | 欧氏（由平方误差目标自然导出） | 任意度量（欧氏/曼哈顿/切比雪夫/马氏/余弦） |
| 遥感例子 | 无标注影像按光谱自动分组 | 用已标注样本对未知像元分类 |

一句话记忆：**K-means 的 $K$ 是"我要分几组"，kNN 的 $K$ 是"我看几个邻居"**。

顺带一提，两者的联系比名字更深：K-means 的"分配步"本质上是**一次最近邻查询**（查询点是样本，候选集是 $K$ 个中心）。可以把 K-means 理解为"反复做最近邻查询 + 更新中心"的迭代过程，而 kNN 是"只做一次最近邻查询、不更新任何东西"。

## 10. 与课程作业和遥感的联系

### 10.1 SAT-6 小作业：冻结特征 + KNN

小作业的流程是：共享 CNN backbone 把每张 $28\\times28\\times4$（R/G/B/NIR）影像编码成 **64 维 embedding**，再交给三个传统分类器（SVM / KNN / Random Forest）做六分类。KNN 的候选是 \`n_neighbors ∈ {3,5,11}\`。

关键不在 KNN 本身，而在**协议**——它是一份"冻结特征 + 传统分类器 + 严格选参"的范本：

1. **\`extract\` 只提取训练集与验证集的 embedding，不提前读测试集**。特征提取阶段碰了测试集，后面的"独立评估"就不独立了。
2. **\`fit-classical\` 只用训练 embedding 拟合**，用**验证集 macro-F1** 从候选网格选 $k$；**并列取第一个候选**，**不做 train+val refit**。
3. **\`evaluate\` 才在官方测试集上评估一次**，全流程只跑这一次。
4. **标准化统计量只用训练集**（per-channel mean/std），验证/测试复用。

为什么选参用 macro-F1 而非 accuracy：SAT-6 测试集**高度不平衡**（water 30,068 张、road 仅 2,070 张），"全预测 water"的模型准确率也不低，但 road 召回率为 0。macro-F1 对每类等权，能暴露"大类准、小类崩"（见 [19](19-遥感与小作业综合实践.md) §9）。**这正好对应 §7 说的"kNN 多数投票偏向大类"**：用 accuracy 选 $k$，很容易选到一个对大类友好、对小类糟糕的 $k$。

已知局限：本地数据没有 tile ID，验证集只是**按图像分层划分**，**不能声称具有空间独立性**（§10.3）。另外 KNN 在全量特征上距离计算量很大，\`prediction_batch_size=512\` 分批预测**只控制内存，不消除总计算量**。

### 10.2 大作业：1-最近邻推理与距离度量对照

大作业任务 2/3/4 的推理阶段是在 embedding 空间上做 **1-最近邻**：给定一张查询图和一组候选图（20-way 1-shot 时是 20 类各一张），选距离最小的候选类别。注意这不是 20 类 Softmax——**候选集合每次都不同，测试类别训练时未见过**。

课程明确要求**欧氏 vs 曼哈顿**作为推理对照（见 [15](15-度量学习-孪生对比与三元组网络.md) §3.1、§7）。这里有一条必须记住的等价关系：**当嵌入做了 L2 归一化（$\\|\\mathbf h_1\\|_2=\\|\\mathbf h_2\\|_2=1$）时，欧氏距离与余弦相似度给出完全相同的排序**。推导只用一行：

$$
\\|\\mathbf h_1-\\mathbf h_2\\|_2^2
=\\|\\mathbf h_1\\|^2+\\|\\mathbf h_2\\|^2-2\\mathbf h_1^{\\mathsf T}\\mathbf h_2
=2-2\\,\\mathbf h_1^{\\mathsf T}\\mathbf h_2
=2-2\\cos\\theta .
$$

平方欧氏距离是余弦相似度的**单调递减**函数，所以按欧氏距离升序与按余弦相似度降序**完全一致**——换度量不改变结果，也就不构成有效对照。而曼哈顿距离在单位球面上与二者排序**不同**，因此是真正有信息量的对照。这条等价关系的前提（L2 归一化）也见 [02](02-数学基础一-向量矩阵与微分.md) §2。顺带一提，单位嵌入上欧氏距离取值范围是 $[0,2]$（与 [15](15-度量学习-孪生对比与三元组网络.md) 讨论的对比损失间隔 $m\\in(0,2)$ 呼应）。

### 10.3 遥感场景

- **影像块检索 / 相似地物查找**：给一块待查询的影像块，在已标注库中找最相似的若干块——这是 kNN 最自然的遥感形态（$k$ 控制返回数量）。数据库侧的"近似最近邻（ANN）"检索与 §8 的 kd 树属于同一脉络。
- **空间相关性必须警惕**：相邻像元、相邻图块共享地物、传感器与光照条件，**不是独立样本**。随机划分会把相邻图块分到训练与测试两侧造成泄漏——测试指标会明显乐观。严肃的跨区域评估应**按地理区块/场景整体划分**（见 [19](19-遥感与小作业综合实践.md) §8）。这一点对 kNN 尤其危险：kNN 直接依赖"距离最近的样本"，而空间上相邻的样本恰好就是距离最近的，泄漏会让它的指标虚高得最厉害。
- **特征工程**：多波段光谱、纹理（GLCM 统计量）、高程、坡度往往**量纲差异极大**，kNN 上线前必须标准化（§3.6）。遥感里还常先做 PCA 降维再喂 kNN，以缓解 §7.1 的高维问题。
- **波段数消融**：SAT-6 四通道（含 NIR）与仅 RGB 的对照，本质是"输入特征维数变化"对 kNN 的影响——与 §7.1 呼应。

## 11. 常见误区

1. **"kNN 有训练阶段"**——没有。它是惰性学习，训练阶段只是存数据，全部计算在预测时发生。把它当成"训练很快所以很划算"是错的，代价转移到了预测端。
2. **"KNN 和 K-means 是一回事"**——完全不同：前者监督、无训练、$K$ 是邻居数；后者无监督、有迭代训练、$K$ 是簇数（§9）。
3. **"距离公式可以随便挑，反正都是'远近'"**——不同度量会给出**不同的最近邻**（§3.3）。欧氏与余弦只在 L2 归一化嵌入上排序等价，曼哈顿则不同（§10.2）——"换度量"是否有信息量，取决于度量之间的实际差异。
4. **"不用标准化，直接算距离就行"**——量纲会让数值大的特征完全接管距离，甚至**翻转预测结果**（§5.3 的 $k=5$ 例子）。且标准化统计量必须只来自训练集。
5. **"$k$ 越大越准"**——$k$ 过大导致欠拟合，极端 $k=N$ 时退化成常数预测器（恒为训练集多数类/全局均值）。$k$ 要用验证集或交叉验证选。
6. **"高维一定不能用 kNN"与"kd 树总比暴力快"**——两条高维误区都过头了。维度灾难是**统计意义上的稀疏性**，不是绝对禁令（数据落在低维流形上、或 $N$ 极大时仍可工作）；而 kd 树的 $O(\\log N)$ 只是**平均情形**，高维时最坏退化到接近暴力搜索。
7. **"多数投票和距离加权是一回事"**——不是，两者会给出**相反结果**（§5.5 中 $k=5$ 等权判 $A$、加权判 $B$），要显式声明用的是哪种。同时，多数投票按邻居个数计票，**类别不平衡时天然偏向大类**，选参用 accuracy 会掩盖这一点，应看 macro-F1 或逐类指标。
8. **"选好 $k$ 后把 train+val 合并重训再报测试更好"**——这会让结果与"严格协议"下的其他模型不可比。课程小作业明确规定**不做 train+val refit**；协议一致比"多用一点数据"重要。

**对笔记的客观看待**：本课程笔记在 kNN 一章最有价值的贡献是**手绘的三个单位球**（把 L1/L2/L∞ 的几何差异一次讲清）、**"距离度量 / $k$ 选择 / 决策规则"三要素**的归纳、以及"**$K$ 越大越简单**"这句对偏差-方差权衡的直白概括。需要修正的是三处：① 距离算例的数值（应为 $\\sqrt{18}/6/3$ 而非 $\\sqrt{10}/4/4$，详见 §3.5）；② Minkowski 指数应统一记作 $p$，避免与维数 $n$ 冲突；③ 指示函数应写作 $\\mathbb I(\\cdot)$，且不要用 $k^*$ 表示类别标签（$k$ 已是邻居个数）。另外笔记把"无标签数据"分支列进了数据集划分方案，但 kNN 是监督算法，该分支不适用——它实际对应的是"是否需要验证集来选 $k$"。**手算数值出错本身不是问题，学会用"逐项平方和核对 + 不等式粗检"自检才是这一页真正的收获。**

## 12. 小结

- kNN 是**惰性学习**：无训练阶段，训练集原样保存，预测时算 $N$ 个距离、取最近 $k$ 个、投票（分类）或取均值（回归）。三要素是**距离度量、$k$ 的选择、决策规则**。
- 距离四公理：非负性、区分性、对称性、三角不等式；满足全部四条才叫度量，但 kNN 实际只要求排序可用。
- **欧氏 L2 / 曼哈顿 L1 / 切比雪夫 L∞** 的单位球分别是圆 / 菱形 / 轴对齐正方形，满足 $B_1\\subset B_2\\subset B_\\infty$，且恒有 $d_\\infty\\le d_2\\le d_1$。邻域形状不同 → 最近邻可能不同（§3.3）。三者统一在**闵可夫斯基距离** $d_p$ 下，$p\\to\\infty$ 由夹逼得到 L∞。
- **量纲必须处理**：不同量纲会让数值大的维度主导距离，z-score 标准化可解决，统计量只来自训练集。
- $k$ 小 → 记数据（方差大、对噪声敏感）；$k$ 大 → 抹平（偏差大、可能圈进别的类）；$k=N$ 退化为常数预测器。$k$ 用**验证集/交叉验证**选，类别不平衡时看 macro-F1，**不做 train+val refit**。
- 决策规则要区分**多数投票**与**距离加权投票**（$w_i=1/(d_i+\\varepsilon)$），二者可能给出相反结果。
- 优点：无分布假设、天然非线性、训练零开销、可解释、实现简单、多分类友好；缺点：预测 $O(Nd)$ 慢、维度灾难、对量纲与无关特征敏感、类别不平衡时偏向大类、不输出概率、不能外推。
- kd 树/球树把平均查询降到约 $O(\\log N)$，但高维时最坏仍退化到接近暴力搜索。
- 与 K-means 的根本区别：监督 vs 无监督、无训练 vs 迭代训练、$K$ 是邻居数 vs 簇数。
- 作业联系：SAT-6 用孪生网络 64 维 embedding + KNN 做 classical 分类器（冻结特征、验证集选 $k$、测试集只评一次）；大作业任务 2/3/4 用 1-最近邻推理，欧氏与曼哈顿对照；**L2 归一化嵌入上欧氏与余弦排序等价**（$\\|\\mathbf h_1-\\mathbf h_2\\|^2=2-2\\mathbf h_1^{\\mathsf T}\\mathbf h_2$）。遥感中要警惕**空间相关性导致的泄漏**，应按地理区块划分。

## 13. 延伸阅读 / 下一章

- [线性模型：回归、logistic 与 softmax](07-线性模型-回归-logistic与softmax.md)：与 kNN 相反的路线——把训练集压缩成几个参数，预测只需一次内积。
- [无监督与半监督学习专题](14-无监督与半监督学习专题.md)：K-means 的完整推导，以及 §2.2 那张 K-means vs KNN 对照表的原始出处。
- [度量学习：孪生、对比与三元组网络](15-度量学习-孪生对比与三元组网络.md)：把本章"固定距离"换成"学出来的距离"，是 kNN 在深度学习时代的主要形态。
- [遥感与小作业综合实践](19-遥感与小作业综合实践.md)：SAT-6 完整实验顺序、空间划分与 macro-F1 选模的工程规范。
- [降维与线性判别分析](08-降维与线性判别分析.md)：应对维度灾难的常用手段。
`,excerpt:' 第 6 章 k 近邻算法与距离度量 一句话定位：kNN 是唯一"不训练模型"的监督方法——它把整个训练集原样存下来，预测时才算距离、查邻居、投票。因此它是理解 "距离/相似性"这一核心概念 最短的入口，也是大作业 1-最近邻推理与小作业 classical 分类器的直接基础。先'},{id:"07-线性模型-回归-logistic与softmax",num:7,h1:"线性模型：线性回归、Logistic 回归与 Softmax 回归",title:"线性模型：线性回归、Logistic 回归与 Softmax 回归",content:`# 线性模型：线性回归、Logistic 回归与 Softmax 回归

> 线性模型是理解“损失如何定义、梯度如何求出、参数如何更新”的最短路径。教材第 11 章与对应 PPT 都强调：线性函数虽然表达有限，但在特征维数高、样本量大时速度优势明显，也是许多复杂模型的基本构件。

## 1. 基本形式

给定特征向量 $\\mathbf x=(x_1,\\dots,x_d)^{\\mathsf T}$，线性模型为
$$
f(\\mathbf x)=\\mathbf w^{\\mathsf T}\\mathbf x+b
=\\sum_{j=1}^d w_j x_j+b.
$$

- 回归任务：直接把 $f(\\mathbf x)$ 当作预测值。
- 分类任务：把 $f(\\mathbf x)$ 当作分数（logit），再经 sigmoid 或 softmax 转成概率。
- 若把偏置吸收进向量，令 $\\tilde{\\mathbf x}=(1,\\mathbf x)^{\\mathsf T}$、$\\tilde{\\mathbf w}=(b,\\mathbf w)^{\\mathsf T}$，可写成 $\\tilde{\\mathbf w}^{\\mathsf T}\\tilde{\\mathbf x}$。

“线性”指的是**对参数线性**，不一定对原始输入线性。例如 $f(x)=w_1x+w_2x^2$ 对 $w_1,w_2$ 仍是线性模型，但能拟合曲线。遥感里把光谱指数、纹理、形状特征作为输入时，这个技巧非常常见。

本章的三种模型其实共用同一个线性打分 $\\mathbf w^{\\mathsf T}\\mathbf x+b$，差别只在后面接什么：回归直接把它当预测值，二分类过 sigmoid，多分类过 softmax。下面这张图把三者并排画在一起。

![图 07-1 线性模型家族：回归 → Logistic → Softmax](images/fig07-01-linear-models.png)

> **图 07-1**　左：线性回归——蓝线是最小二乘直线，红虚线是每个样本的残差，目标是最小化残差平方和。中：Logistic——sigmoid 把任意实数 $z$ 压到 $(0,1)$，红点标出 $z=0$、概率恰为 $0.5$ 的位置，对应决策边界 $\\mathbf w^{\\mathsf T}\\mathbf x+b=0$。右：Softmax——三个分数 $z=+2.1,+0.8,-0.5$ 被压成 $0.742/0.202/0.055$，三者相加为 1。**读图要点**：三联图共用同一个“线性打分”，区别只在输出端接什么函数；Logistic 正是 $K=2$ 的 Softmax 特例（图中写作 $\\sigma(z)=e^z/(e^z+e^0)$）。**容易看错的地方**：左图的红虚线是“点到直线的竖直残差”，既不是数据点也不是另一条拟合线；中图里 $z=0$ 的竖虚线才是决策边界，不要把曲线的渐近线当成阈值；右图 bar 的长度是**概率**而非分数，$z=-0.5$ 的分数为负，概率却仍是正的 0.055。

## 2. 线性回归

### 2.1 最小二乘目标

给定 $n$ 个样本，设计矩阵 $\\mathbf X\\in\\mathbb R^{n\\times d}$，标签 $\\mathbf y\\in\\mathbb R^n$，平方损失为
$$
J(\\mathbf w)=\\|\\mathbf X\\mathbf w-\\mathbf y\\|_2^2
=\\sum_{i=1}^n(\\mathbf w^{\\mathsf T}\\mathbf x_i-y_i)^2.
$$

求梯度并令其为零：
$$
\\nabla_{\\mathbf w}J=2\\mathbf X^{\\mathsf T}(\\mathbf X\\mathbf w-\\mathbf y)=0
\\quad\\Longrightarrow\\quad
\\mathbf X^{\\mathsf T}\\mathbf X\\mathbf w=\\mathbf X^{\\mathsf T}\\mathbf y.
$$

这组方程称为**正规方程**。若 $\\mathbf X^{\\mathsf T}\\mathbf X$ 可逆：
$$
\\mathbf w^*=(\\mathbf X^{\\mathsf T}\\mathbf X)^{-1}\\mathbf X^{\\mathsf T}\\mathbf y.
$$

### 2.2 几何意义

$\\mathbf X\\mathbf w$ 是 $\\mathbf X$ 的列向量张成的子空间中的向量。最小二乘就是在这个子空间里找离 $\\mathbf y$ 最近的点；残差 $\\mathbf y-\\mathbf X\\mathbf w$ 与该子空间正交，所以有 $\\mathbf X^{\\mathsf T}(\\mathbf y-\\mathbf X\\mathbf w)=0$。

### 2.3 什么时候不能直接用解析解

- $\\mathbf X^{\\mathsf T}\\mathbf X$ 奇异：特征共线或 $d>n$，例如遥感影像波段高度相关。
- $d$ 很大时求逆代价高。
- 需要在线更新时更适合梯度下降。

加入 L2 正则（岭回归）：
$$
J(\\mathbf w)=\\|\\mathbf X\\mathbf w-\\mathbf y\\|^2+\\lambda\\|\\mathbf w\\|^2,
$$
解析解变为
$$
\\mathbf w^*=(\\mathbf X^{\\mathsf T}\\mathbf X+\\lambda\\mathbf I)^{-1}\\mathbf X^{\\mathsf T}\\mathbf y.
$$
加上 $\\lambda\\mathbf I$ 后通常可逆，且参数幅度受约束。

## 3. Logistic 回归

### 3.1 从分数到概率

二分类中，标签 $y\\in\\{0,1\\}$。直接用线性函数预测概率会超出 $[0,1]$，因此用 sigmoid 函数：
$$
\\sigma(z)=\\frac1{1+e^{-z}},\\qquad z=\\mathbf w^{\\mathsf T}\\mathbf x+b.
$$

性质：

- $\\sigma(z)\\in(0,1)$，严格单调递增；
- $\\sigma(0)=0.5$；
- $\\sigma(-z)=1-\\sigma(z)$；
- $\\sigma'(z)=\\sigma(z)\\bigl(1-\\sigma(z)\\bigr)$。

令 $\\hat y=\\sigma(z)$ 表示 $P(Y=1\\mid\\mathbf x)$。决策规则为 $\\hat y\\ge 0.5$ 判为 1，否则判为 0；等价于 $z\\ge0$。

### 3.2 交叉熵损失

对单个样本：
$$
L=-y\\log\\hat y-(1-y)\\log(1-\\hat y).
$$

真值 $y=1$ 时 $L=-\\log\\hat y$，真值 $y=0$ 时 $L=-\\log(1-\\hat y)$。正确类别的概率越接近 0，损失越大并趋于无穷，从而强烈惩罚“自信地答错”。

为什么不用平方误差？平方误差配 sigmoid 后对 $z$ 的梯度含因子 $\\sigma'(z)$，当输出接近 0 或 1 时梯度很小，训练慢；交叉熵配 sigmoid 时梯度为 $\\hat y-y$，没有这个饱和因子。这不是审美选择，而是由最大似然导出的自然损失，见 [03](03-数学基础二-概率统计与最优化.md)。

### 3.3 梯度推导

设 $z=\\mathbf w^{\\mathsf T}\\mathbf x+b$，$\\hat y=\\sigma(z)$。利用链式法则：
$$
\\frac{\\partial L}{\\partial z}
=
-\\frac{y}{\\hat y}\\hat y(1-\\hat y)
-\\frac{1-y}{1-\\hat y}\\bigl(-\\hat y(1-\\hat y)\\bigr)
=\\hat y-y.
$$

于是
$$
\\frac{\\partial L}{\\partial\\mathbf w}=(\\hat y-y)\\mathbf x,\\qquad
\\frac{\\partial L}{\\partial b}=\\hat y-y.
$$

对 $B$ 个样本取平均即得 batch 梯度。整个推导只用到了 sigmoid 的导数与链式法则。

### 3.4 凸性

Logistic 回归的交叉熵损失关于 $\\mathbf w$ 是凸函数；加 L2 正则后严格凸。因此梯度下降在适当步长下可以收敛到全局最优。这里说的是**线性 logit + 交叉熵**这个组合；把 sigmoid 堆成多层网络后，损失不再凸，见 [10](10-神经网络-前向传播与反向传播.md)。

### 3.5 优点与局限

优点：

- 不需假设类条件特征服从高斯分布，避免分布假设错误的代价；
- 输出概率，便于阈值调整与风险评估；
- 函数光滑可导，优化算法成熟；
- 高维特征下速度快。

局限：

- 只能表示线性决策边界（除非手工构造非线性特征）；
- 特征高度相关时系数不稳定，需要正则化；
- 概率校准依赖模型假设，不能无条件当作真实概率使用。

## 4. Softmax 回归

### 4.1 多分类模型

对 $K$ 类，为每个类别设一个线性分数：
$$
v_k=\\mathbf w_k^{\\mathsf T}\\mathbf x+b_k,\\qquad k=1,\\dots,K.
$$

用 Softmax 转成概率：
$$
p_k=\\frac{e^{v_k}}{\\sum_{j=1}^K e^{v_j}},\\qquad \\sum_{k=1}^K p_k=1.
$$

真实标签用独热向量 $\\mathbf q$ 表示，则
$$
L=-\\sum_{k=1}^K q_k\\log p_k=-\\log p_y.
$$

Logistic 回归是 $K=2$ 的特例：两类分数只差一个常数自由度，可用单个 sigmoid 表示。

### 4.2 参数个数

若输入维数为 $d$、类别数为 $K$，每类一套 $(\\mathbf w_k,b_k)$，共 $K(d+1)$ 个参数。由于 Softmax 对全体分数同时加常数不变，参数其实存在冗余；实际实现通常固定其中一套为零或直接优化 $K$ 套并依赖正则打破冗余。

### 4.3 梯度推导

先求 $\\partial p_k/\\partial v_i$：

- 当 $k=i$：$\\partial p_i/\\partial v_i=p_i(1-p_i)$；
- 当 $k\\ne i$：$\\partial p_k/\\partial v_i=-p_ip_k$。

于是
$$
\\frac{\\partial L}{\\partial v_i}
=
-\\sum_k q_k\\frac{\\partial\\log p_k}{\\partial v_i}
=
-\\sum_k \\frac{q_k}{p_k}\\frac{\\partial p_k}{\\partial v_i}
=p_i-q_i.
$$

写得很展开一些：
$$
-\\frac{q_i}{p_i}p_i(1-p_i)-\\sum_{k\\ne i}\\frac{q_k}{p_k}(-p_ip_k)
=-q_i+q_i\\sum_k p_k+p_i\\sum_{k\\ne i}q_k
=p_i-q_i.
$$

因此
$$
\\frac{\\partial L}{\\partial\\mathbf w_i}=(p_i-q_i)\\mathbf x,\\qquad
\\frac{\\partial L}{\\partial b_i}=p_i-q_i.
$$

这与 [10](10-神经网络-前向传播与反向传播.md) 中神经网络输出层的公式完全相同：输出层本质上就是 Softmax 回归。

### 4.4 数值稳定

若某个 $v_k=10000$，$e^{v_k}$ 会溢出。实现时令 $c=\\max_j v_j$，用
$$
p_k=\\frac{e^{v_k-c}}{\\sum_j e^{v_j-c}}.
$$

更稳妥的做法是直接计算 log-softmax：
$$
\\log p_k=v_k-c-\\log\\sum_j e^{v_j-c}.
$$

PyTorch 的 \`torch.nn.CrossEntropyLoss\` 接收 logits 并内部完成这一步；不要先把 logits 经 Softmax 变成概率再传入，否则会重复 Softmax 并损失数值精度。

## 5. 一个小例子

单个样本 $\\mathbf x=(2,1)^{\\mathsf T}$，两类分数为 $v_1=1.0$、$v_2=3.0$。

$$
e^{v_1}=2.718,\\quad e^{v_2}=20.086,\\quad
p_1=\\frac{2.718}{22.804}\\approx0.119,\\quad
p_2\\approx0.881.
$$

若真实类别为 1（$q=(1,0)$），则
$$
L=-\\log 0.119\\approx2.13.
$$
梯度为
$$
\\frac{\\partial L}{\\partial v_1}=0.119-1=-0.881,\\qquad
\\frac{\\partial L}{\\partial v_2}=0.881-0=0.881.
$$

梯度说明：应**增大** $v_1$、**减小** $v_2$，与直觉一致。注意梯度符号与“参数更新”中的减号配合：更新时 $\\mathbf w\\leftarrow\\mathbf w-\\eta\\nabla J$。

## 6. 与课程作业的联系

- 小作业的贝叶斯/决策树用传统特征；线性模型可作为同一数据的基线。
- MNIST 全连接网络的输出层是 Softmax 十分类，推导见 [10](10-神经网络-前向传播与反向传播.md)。
- 任务 4 方式 2 的 CNN 在 128 维特征后接 1,623 类线性分类头，训练目标就是这里的多类交叉熵；其 top-1 与交叉熵可能反向变化，见 [18](18-实验设计与统计推断.md)。
- Softmax 回归与 Logistic 回归都是广义线性模型；这一点在 PPT 的提问中被明确点出。

## 7. 常见误区

1. **用 sigmoid 代替 Softmax 做多分类**。若各类互斥，sigmoid 输出不保证和为 1；Softmax 才是合适选择。PPT 中问“能否用 sigmoid 代替？”答案是否定的，除非把问题改造成多个独立的二分类。
2. **把 logit 当成概率**。logit 可为任意实数，必须经 Softmax/sigmoid 转换。
3. **认为交叉熵是凸的就等于神经网络也是凸的**。只有线性模型部分成立。
4. **先 Softmax 再调用 PyTorch CrossEntropyLoss**。框架期望 logits。
5. **忽略特征尺度**。线性回归/Logistic 回归对特征尺度敏感，遥感中不同波段的量纲差异大，应标准化，见 [19](19-遥感与小作业综合实践.md)。

## 8. 小结

线性回归用平方误差得到可解析求解的正规方程；Logistic 回归用 sigmoid 与交叉熵把线性分数变成二分类概率；Softmax 回归把它们推广到多分类，梯度统一为 $p-q$。这组模型既是教材第 11 章的核心，也是理解神经网络输出层的钥匙。下一章转向另一种思路：[降维与线性判别分析](08-降维与线性判别分析.md)。
`,excerpt:" 线性模型：线性回归、Logistic 回归与 Softmax 回归 线性模型是理解“损失如何定义、梯度如何求出、参数如何更新”的最短路径。教材第 11 章与对应 PPT 都强调：线性函数虽然表达有限，但在特征维数高、样本量大时速度优势明显，也是许多复杂模型的基本构件。 1. 基"},{id:"08-降维与线性判别分析",num:8,h1:"降维与线性判别分析：PCA 与 LDA",title:"降维与线性判别分析：PCA 与 LDA",content:`# 降维与线性判别分析：PCA 与 LDA

> 课堂笔记在教材第 2 章附近写下“同类投影尽量近、异类投影尽量远”，这正是线性判别分析（LDA）的核心。它和 PCA 都做投影，但一个用标签、一个不用标签；一个追求方差最大、一个追求可分性最好。这个区别是考试和实验中最常被混淆的地方。

## 1. 为什么需要降维

一幅 28×28 灰度图有 784 维；SAT-6 单图 $28\\times28\\times4=3136$ 维。高维带来三件事：

1. 计算与存储成本上升；
2. 样本相对稀疏，距离度量可能失效；
3. 特征之间高度相关，例如多光谱相邻波段。

降维把 $\\mathbf x\\in\\mathbb R^d$ 映射到 $\\mathbf z\\in\\mathbb R^m$（$m<d$）。若映射是 $\\mathbf z=\\mathbf W^{\\mathsf T}\\mathbf x$，则称为**线性降维**。PCA 和 LDA 都属于这一类。

## 2. 先建立一个二维直觉

假设遥感样本只有两个波段。把所有样本投影到一条直线上：

- 如果投影后点铺得很开，说明这条线保留了大量变化信息——PCA 喜欢。
- 如果投影后不同地物的簇中心相距很远、每个簇内部又很紧，说明这条线有利于分类——LDA 喜欢。

这两条标准可能给出**不同的方向**。例如两个类别沿横轴分开很远，但整体数据沿纵轴方差更大：PCA 选纵轴，LDA 选横轴。

## 3. PCA：最大方差方向

### 3.1 推导

先把数据中心化：$\\tilde{\\mathbf x}_i=\\mathbf x_i-\\bar{\\mathbf x}$。协方差矩阵（差一个常数因子）
$$
\\mathbf S=\\sum_{i=1}^n\\tilde{\\mathbf x}_i\\tilde{\\mathbf x}_i^{\\mathsf T}.
$$

取单位方向 $\\mathbf w$（$\\mathbf w^{\\mathsf T}\\mathbf w=1$），投影后的方差为
$$
\\frac1n\\sum_i(\\mathbf w^{\\mathsf T}\\tilde{\\mathbf x}_i)^2
=\\mathbf w^{\\mathsf T}\\left(\\frac1n\\mathbf S\\right)\\mathbf w.
$$

最大化这个二次型，用拉格朗日乘子：
$$
\\max_{\\mathbf w}\\ \\mathbf w^{\\mathsf T}\\mathbf S\\mathbf w
-\\lambda(\\mathbf w^{\\mathsf T}\\mathbf w-1).
$$

对 $\\mathbf w$ 求导并令零：
$$
2\\mathbf S\\mathbf w-2\\lambda\\mathbf w=0
\\quad\\Longrightarrow\\quad
\\mathbf S\\mathbf w=\\lambda\\mathbf w.
$$

因此最优方向是 $\\mathbf S$ 的特征向量，最大方差等于对应特征值。按特征值从大到小取前 $m$ 个特征向量组成 $\\mathbf W$，即得到 PCA 投影。

### 3.2 另一种等价解释

PCA 也等价于最小化投影重构误差：
$$
\\min_{\\mathbf W}\\sum_i\\|\\tilde{\\mathbf x}_i-\\mathbf W\\mathbf W^{\\mathsf T}\\tilde{\\mathbf x}_i\\|^2.
$$

两种解释给出同一解。这一等价性可帮助理解：PCA 保留的是“变化最大的结构”，并不保证这种结构对分类有用。

### 3.3 PCA 的步骤

1. 中心化每个特征（必要时标准化）；
2. 计算协方差矩阵；
3. 特征值分解或 SVD；
4. 按顺序选前 $m$ 个特征向量；
5. 计算 $\\mathbf z_i=\\mathbf W^{\\mathsf T}\\tilde{\\mathbf x}_i$。

PCA 是**无监督**的：整个过程不使用类别标签。

## 4. LDA：最大可分性方向

### 4.1 两类一维情形

设两类均值向量为 $\\boldsymbol\\mu_1,\\boldsymbol\\mu_2$，投影后均值差为
$$
\\mathbf w^{\\mathsf T}(\\boldsymbol\\mu_1-\\boldsymbol\\mu_2).
$$

同类样本投影后的散布（类内方差）记为 $s_w^2$。Fisher 准则最大化比值：
$$
J(\\mathbf w)
=
\\frac{\\bigl[\\mathbf w^{\\mathsf T}(\\boldsymbol\\mu_1-\\boldsymbol\\mu_2)\\bigr]^2}
{\\mathbf w^{\\mathsf T}\\mathbf S_W\\mathbf w},
$$
其中类内散布矩阵
$$
\\mathbf S_W=\\sum_{k=1}^K\\sum_{\\mathbf x_i\\in C_k}
(\\mathbf x_i-\\boldsymbol\\mu_k)(\\mathbf x_i-\\boldsymbol\\mu_k)^{\\mathsf T}.
$$

分子鼓励类中心远离，分母鼓励类内紧凑。注意：LDA 不是单纯“最大化类间距离”，而是最大化**类间与类内的比值**。课堂笔记里的“尽量近、尽量远”是对这个比值的直观说法。

### 4.2 广义特征问题

定义类间散布
$$
\\mathbf S_B=\\sum_{k=1}^K n_k(\\boldsymbol\\mu_k-\\boldsymbol\\mu)(\\boldsymbol\\mu_k-\\boldsymbol\\mu)^{\\mathsf T},
$$
其中 $\\boldsymbol\\mu$ 是全体样本均值。最大化
$$
J(\\mathbf w)=\\frac{\\mathbf w^{\\mathsf T}\\mathbf S_B\\mathbf w}
{\\mathbf w^{\\mathsf T}\\mathbf S_W\\mathbf w}
$$
的解满足
$$
\\mathbf S_B\\mathbf w=\\lambda\\mathbf S_W\\mathbf w.
$$

这是广义特征值问题。若 $\\mathbf S_W$ 可逆，可转化为 $\\mathbf S_W^{-1}\\mathbf S_B\\mathbf w=\\lambda\\mathbf w$；实际中 $\\mathbf S_W$ 常奇异，需要正则化或伪逆。

对 $K$ 类，最多能取 $K-1$ 个非零判别方向。因此 LDA 的目标维度受类别数限制，而 PCA 可取到 $\\min(d,n-1)$。

### 4.3 从判别函数到分类

线性判别分析之所以叫“判别”，是因为得到投影方向后可以在投影空间里做分类。若各类协方差相同且为 $\\boldsymbol\\Sigma$，高斯贝叶斯分类器的判别函数是对数后验：
$$
\\log P(C_k\\mid\\mathbf x)
=
\\mathbf x^{\\mathsf T}\\boldsymbol\\Sigma^{-1}\\boldsymbol\\mu_k
-\\frac12\\boldsymbol\\mu_k^{\\mathsf T}\\boldsymbol\\Sigma^{-1}\\boldsymbol\\mu_k
+\\log P(C_k)+\\text{常数}.
$$

它关于 $\\mathbf x$ 是线性的，边界为超平面。这与 [04](04-贝叶斯分类器与朴素贝叶斯.md) 中“协方差相等时判别函数为线性”的结论一致，也解释了 LDA 与高斯贝叶斯分类器的紧密关系。

## 5. PCA 与 LDA 的对照

| 维度 | PCA | LDA |
| --- | --- | --- |
| 是否使用标签 | 否（无监督） | 是（有监督） |
| 优化目标 | 最大化投影方差 / 最小重构误差 | 最大化类间/类内散布比 |
| 数学对象 | 协方差矩阵的特征向量 | $\\mathbf S_W^{-1}\\mathbf S_B$ 的特征向量 |
| 最多维数 | $\\min(d,n-1)$ | $K-1$ |
| 关注点 | 保留信息 | 区分类别 |
| 风险 | 主分量可能与类别无关 | 依赖标签与类内散布估计，易受小样本影响 |

一句话记忆：**PCA 找“点最散”的方向，LDA 找“类分得最开”的方向。**

下面这张图把第 2 节的二维直觉画了出来：同一份两类数据，PCA 的方向与 LDA 的方向并不一致。

![图 08-1 PCA 与 LDA 的根本区别：无监督最大方差 vs 有监督最大可分性](images/fig08-01-pca-lda.png)

> **图 08-1**　左：原始两类数据（蓝圆与红三角），星号标出两类均值，可以看出类内沿斜对角方向拉得很长。中：PCA 方向——绿色箭头是第 1 主成分、紫色箭头是第 2 主成分，它们只依据“点散得最开”选出，完全不看标签。右：LDA 方向——橙色箭头指向“投影后两类分得最开”的方向，等价于最大化 $\\mathbf S_B/\\mathbf S_W$。**读图要点**：PCA 的第 1 主成分沿类内散布最长的方向，投影后两类反而混在一起；LDA 牺牲了总方差，换来类间距离大、类内紧凑。**容易看错的地方**：不要以为“方差最大的方向就是最有判别力的方向”——这张图正是反例；也不要认为 LDA 的方向是“垂直于 PCA 方向”，两者夹角由数据决定，没有固定关系。

## 6. 课堂笔记中的 SPSS 结果怎么读

笔记提到鸢尾花案例、SPSS 判别分析输出和若干术语。下面把它们放回正确含义：

- **显著性（Sig.）与 p 值**。原假设通常是“各组均值相等（判别函数不能区分组别）”。若 $p<0.05$，拒绝原假设，说明至少在所用的判别函数上组间差异显著。笔记中“0.000–0.001 极显著、0.001–0.01 显著、0.01–0.05 有一定显著性”是常用的定性读法，但“极显著”不是严格的统计术语，正式写作建议直接给 p 值。
- **组质心处的函数**：各类样本在判别函数上的平均得分，反映类中心在投影轴上的位置。两类质心分得越开，判别越容易。
- **标准化典则判别函数系数**：各原始变量对判别函数的标准化贡献，尺度不同也可比较。系数绝对值大表示该变量对区分组别贡献大。
- **结构矩阵**：原始变量与判别函数的相关程度。它比函数系数更适合解释“哪个变量代表这个判别方向”。
- **“第二个函数只贡献 1%，但均值检验仍显著”怎么办？** 这并不矛盾。统计显著性说明均值差异不太可能仅由随机波动造成；贡献率 1% 说明该方向解释的组间差异很小。样本量大时，很小的差异也能显著。分类上是否保留第二个函数，应看验证集表现和累计判别能力，而不是只看 p 值。

**Wilks' Lambda 与 Box's M**：这两个统计量在 SPSS 判别分析输出里紧挨着“特征值/典则相关”表，但含义完全不同，作业里最容易答错。

- **Wilks' Lambda（威尔克斯 $\\Lambda$）**衡量的是“判别函数**未能解释**的组间变异比例”，取值在 $0\\sim1$ 之间，越小说明判别函数越有区分力；$\\Lambda=1$ 表示判别函数完全没有区分组别的能力。它与典则相关系数的关系是 $\\Lambda=\\prod_k(1-\\rho_k^2)$，所以典则相关越强，$\\Lambda$ 越小。
- 它的**显著性检验**用卡方近似（原假设：该判别函数及其后续函数对区分组别没有贡献）。检验显著（$p<0.05$）说明这个判别函数值得保留；一旦某个函数的检验不再显著，其后的函数通常也不再显著，就不必继续解释。这条规则与上面“第二个函数只贡献 1% 但仍显著”的讨论是配套的：**显著说明值得保留，贡献率说明它解释了多少**，两个问题分开回答。
- **Box's M** 检验的是另一个问题：**各类协方差矩阵是否相等**。这是 LDA 的前提假设（§4.3 的线性判别函数正是从“各类协方差相同”推出来的）。若检验显著（$p<0.05$），说明假设被违反，判别函数严格来说不再是线性判别的最优形式，**判别结果要谨慎解读**。
- 关键区别：**Wilks' Lambda 回答“判别函数有没有用”，Box's M 回答“用 LDA 这个模型形式合不合适”**。前者显著是我们想看到的，后者显著是我们不想看到的。
- 落到课程 LDA 小作业（长江中游 6 月降水等级判别，25 个样本）：这是典型的小样本情形。SPSS 输出的 Wilks' Lambda 显著，说明判别函数确实能区分降水等级；但 Box's M 在如此小的样本量下**极易显著**（协方差估计本身很不稳定），此时不能据此直接否定 LDA，而应如实报告“样本量仅 25，Box's M 检验对样本量敏感且可能违反同协方差假设”，并用**留一交叉验证**（17/25 正确）作为更可靠的判别能力证据。留一法在这里比 Box's M 更有说服力，因为它直接估计的是泛化表现。
- 报告时的规范写法：先给 Wilks' Lambda 及其卡方与自由度、p 值，再给 Box's M 及其 p 值与结论，最后给留一验证准确率；**不要把 Box's M 显著解读为“判别函数无效”**——它检验的是前提假设，不是判别能力。

## 7. 一个小例子（两类一维数据）

设两类一维样本：

- $C_1$: 1, 2, 3，均值 $\\mu_1=2$；
- $C_2$: 7, 8, 9，均值 $\\mu_2=8$。

一维数据无法再降维，但可直接看 Fisher 比值：
$$
(\\mu_1-\\mu_2)^2=36,\\qquad
s_w^2=1+1=2\\ (\\text{两类方差和}),
\\qquad J=18.
$$

若把第二类改为 7, 20, 9（均值变为 12，类内方差大幅增加），分子变大但分母增加更多，$J$ 可能下降。这说明 LDA 同时关心“中心远”和“类内紧”。

## 8. 与课程作业的联系

- PPT 第 8 章用三种鸢尾花的花萼/花瓣长宽做判别案例，并强调“用前两个特征”可视化；课堂笔记进一步记录 SPSS 输出。
- PCA 可作为遥感多波段影像预处理：去相关、压缩、去噪。但若后续任务是地物分类，直接按方差选主成分不一定最优，LDA 或监督特征学习可能更合适。
- 大作业的 128 维嵌入空间可以看作学到的低维表示；最近邻分类依赖这个空间里的距离结构，见 [15](15-度量学习-孪生对比与三元组网络.md)。

## 9. 常见误区

1. **说“LDA 是最大化类间距离”**。准确说法是最大化类间散布与类内散布之比。
2. **认为 PCA 一定能提升分类**。PCA 不使用标签，可能丢掉对分类关键但方差小的方向。
3. **认为 LDA 一定优于 PCA**。LDA 需要标签和可靠的类内散布估计；样本少、类别多时容易过拟合或奇异。
4. **忘记中心化/标准化**。PCA 对尺度敏感，遥感不同波段量纲不同，必须先标准化。
5. **把 p 值当作效果大小**。显著不等于贡献大，报告时应同时给出统计显著性和实际贡献/验证准确率。

## 10. 小结

PCA 用无监督的方差准则寻找主要变化方向；LDA 用有监督的 Fisher 准则寻找最能区分类别的投影。二者都可写成矩阵特征问题，但使用的矩阵和目标不同。下一章进入另一种经典判别方法：[支持向量机：从感知机到核技巧](09-支持向量机-从感知机到核技巧.md)。
`,excerpt:" 降维与线性判别分析：PCA 与 LDA 课堂笔记在教材第 2 章附近写下“同类投影尽量近、异类投影尽量远”，这正是线性判别分析（LDA）的核心。它和 PCA 都做投影，但一个用标签、一个不用标签；一个追求方差最大、一个追求可分性最好。这个区别是考试和实验中最常被混淆的地方。 1"},{id:"09-支持向量机-从感知机到核技巧",num:9,h1:"支持向量机：从感知机到核技巧",title:"支持向量机：从感知机到核技巧",content:`# 支持向量机：从感知机到核技巧

> 教材第 10 章和两次课堂记录把这条线走得很清楚：先学感知机——找到一个能分开两类数据的超平面；再问“解有很多个，选哪一个？”—— SVM 选择间隔最大的那个；最后用核技巧处理非线性边界。中文笔记还留了一道作业：同一组数据的感知机原始形式和对偶形式都要手算。

## 1. 感知机：最早的线性分类器

### 1.1 模型与线性可分

输入 $\\mathbf x\\in\\mathbb R^d$，标签 $y\\in\\{-1,+1\\}$，感知机模型为
$$
f(\\mathbf x)=\\operatorname{sgn}(\\mathbf w^{\\mathsf T}\\mathbf x+b).
$$

超平面 $\\mathbf w^{\\mathsf T}\\mathbf x+b=0$ 把空间分成两侧。若存在某个超平面把所有正样本和负样本完全分到两侧，则称数据集**线性可分**。

注意两类标签约定不同：

- 感知机/SVM 用 $\\{-1,+1\\}$，便于写 $y(\\mathbf w^{\\mathsf T}\\mathbf x+b)>0$；
- Logistic/Softmax 用 $\\{0,1\\}$ 或类别编号，便于写概率。

### 1.2 原始形式的学习算法

初始化 $\\mathbf w=0,\\ b=0$，学习率 $\\eta>0$。重复扫描样本，若 $y_i(\\mathbf w^{\\mathsf T}\\mathbf x_i+b)\\le0$（在边界上也算错），则更新
$$
\\mathbf w\\leftarrow\\mathbf w+\\eta y_i\\mathbf x_i,\\qquad
b\\leftarrow b+\\eta y_i.
$$

为什么方向对？

- 若 $y_i=+1$，更新使 $\\mathbf w^{\\mathsf T}\\mathbf x_i+b$ 增加 $\\eta(\\|\\mathbf x_i\\|^2+1)$；
- 若 $y_i=-1$，更新使该分数减少同样的量。

两种情况下带符号分数 $y_i(\\mathbf w^{\\mathsf T}\\mathbf x_i+b)$ 都增加。但其他样本可能被推错，所以要继续扫描，直到完整一轮没有任何更新。

**收敛性**：若数据线性可分，感知机在有限次更新后一定找到一个正确分类的超平面；若不可分，算法不会收敛，必须设最大轮数。样本顺序会改变中间路径和最终解。

### 1.3 逐样本手算

课堂给出的三样本例子：

$$
\\mathbf x_1=(3,3),\\ y_1=+1;\\quad
\\mathbf x_2=(4,3),\\ y_2=+1;\\quad
\\mathbf x_3=(1,1),\\ y_3=-1.
$$

取 $\\eta=1$，初始 $\\mathbf w=(0,0),\\ b=0$，按顺序循环。表中“更新前 $f$”指 $\\mathbf w^{\\mathsf T}\\mathbf x+b$。

| 轮次／样本 | 更新前 $f$ | 操作 | 更新后 $(w_1,w_2,b)$ |
| --- | ---: | --- | --- |
| 1／$(3,3),+$ | 0 | 更新 | $(3,3,1)$ |
| 1／$(4,3),+$ | 22 | 不更新 | $(3,3,1)$ |
| 1／$(1,1),-$ | 7 | 更新 | $(2,2,0)$ |
| 2／$(3,3),+$ | 12 | 不更新 | $(2,2,0)$ |
| 2／$(4,3),+$ | 14 | 不更新 | $(2,2,0)$ |
| 2／$(1,1),-$ | 4 | 更新 | $(1,1,-1)$ |
| 3／$(3,3),+$ | 5 | 不更新 | $(1,1,-1)$ |
| 3／$(4,3),+$ | 6 | 不更新 | $(1,1,-1)$ |
| 3／$(1,1),-$ | 0 | 更新（边界算错） | $(0,0,-2)$ |
| 4／$(3,3),+$ | $-2$ | 更新 | $(3,3,-1)$ |
| 4／$(4,3),+$ | 20 | 不更新 | $(3,3,-1)$ |
| 4／$(1,1),-$ | 5 | 更新 | $(2,2,-2)$ |
| 5／$(3,3),+$ | 10 | 不更新 | $(2,2,-2)$ |
| 5／$(4,3),+$ | 12 | 不更新 | $(2,2,-2)$ |
| 5／$(1,1),-$ | 2 | 更新 | $(1,1,-3)$ |
| 6／$(3,3),+$ | 3 | 不更新 | $(1,1,-3)$ |
| 6／$(4,3),+$ | 4 | 不更新 | $(1,1,-3)$ |
| 6／$(1,1),-$ | $-1$ | 不更新 | $(1,1,-3)$ |

第 6 轮整轮无更新，停止。最终
$$
\\mathbf w^*=(1,1),\\quad b^*=-3,\\quad x_1+x_2-3=0.
$$

注意第 3 轮末两个正样本一度被推错：每一步只保证当前样本朝正确方向移动，不保证全局错分数单调下降。

下面这张图把上表压缩成四个关键状态，可以对照表格逐行核对。

![图 09-1 感知机原始形式在课堂例题上的逐步更新](images/fig09-01-perceptron.png)

> **图 09-1**　四个面板分别对应 $\\eta=1$、按 $(3,3)\\to(4,3)\\to(1,1)$ 扫描时的四个状态：初始 $\\mathbf w=(0,0),b=0$；第 1 次更新后 $\\mathbf w=(3,3),b=1$；第 2 次更新后 $\\mathbf w=(2,2),b=0$；第 7 次更新后 $\\mathbf w=(1,1),b=-3$，黑线即最终决策边界 $x_1+x_2-3=0$。**读图要点**：只有第 4 个面板画出了分界线，因为前三个状态的 $(\\mathbf w,b)$ 还不能完全分开三个点；整轮无更新才算收敛，这里共发生 7 次更新。**容易看错的地方**：面板标题里的“第 $k$ 次更新”数的是**更新次数**而不是轮次（第 1 轮就发生了 2 次更新）；另外第 3 轮末 $(1,1)$ 处更新前 $f=0$，边界上算错所以必须更新，表中容易被漏掉。

### 1.4 对偶形式

设第 $i$ 个样本在训练中被更新的累计次数（乘以 $\\eta$）为 $\\alpha_i\\ge0$，初始 $\\alpha_i=0$。因为每次更新都是加上 $\\eta y_i\\mathbf x_i$，所以
$$
\\mathbf w=\\sum_{i=1}^n\\alpha_i y_i\\mathbf x_i,\\qquad
b=\\sum_{i=1}^n\\alpha_i y_i.
$$

判别函数写成
$$
f(\\mathbf x)=\\operatorname{sgn}\\left(
\\sum_{i=1}^n\\alpha_i y_i\\,\\mathbf x_i^{\\mathsf T}\\mathbf x+b
\\right).
$$

预先计算 Gram 矩阵 $\\mathbf G$，$G_{ij}=\\mathbf x_i^{\\mathsf T}\\mathbf x_j$，则训练时的内积查询变成查表与 $\\alpha_i y_i G_{ij}$ 的累加，减少重复计算。

每次误分 $\\mathbf x_j$ 时，对偶算法只需更新
$$
\\alpha_j\\leftarrow\\alpha_j+\\eta,\\qquad
b\\leftarrow b+\\eta y_j.
$$

原始形式更新 $\\mathbf w$，对偶形式更新 $\\alpha$；两者在相同样本顺序下逐步对应，最终给出同样的判别函数。对偶形式的价值在于：预测与训练只出现样本间的内积 $\\mathbf x_i^{\\mathsf T}\\mathbf x_j$，这为核技巧埋下伏笔。

## 2. 为什么要最大间隔

感知机的解不唯一。上例中，任何能分开三组点的超平面都可以。不同解对噪声和未知样本的稳健性不同。

点 $\\mathbf x$ 到超平面 $\\mathbf w^{\\mathsf T}\\mathbf x+b=0$ 的距离是
$$
\\frac{|\\mathbf w^{\\mathsf T}\\mathbf x+b|}{\\|\\mathbf w\\|_2}.
$$

若正确分类样本满足 $y_i(\\mathbf w^{\\mathsf T}\\mathbf x_i+b)\\ge1$，则两侧间隔边界之间的总宽度为
$$
\\frac{2}{\\|\\mathbf w\\|_2}.
$$

因此最大化间隔等价于最小化 $\\|\\mathbf w\\|_2$，通常写成
$$
\\min_{\\mathbf w,b}\\frac12\\|\\mathbf w\\|^2
\\quad\\text{s.t.}\\quad
y_i(\\mathbf w^{\\mathsf T}\\mathbf x_i+b)\\ge1,\\quad i=1,\\dots,n.
$$

这里 $\\frac12$ 只是为了让求导结果干净。缩放 $(\\mathbf w,b)$ 不改变超平面，但会改变函数间隔 $y_i(\\mathbf w^{\\mathsf T}\\mathbf x_i+b)$；固定最小函数间隔为 1 是规范化选择。

**支持向量**：训练后落在间隔边界上、满足 $y_i(\\mathbf w^{\\mathsf T}\\mathbf x_i+b)=1$ 的样本。它们“撑住”间隔边界，决定最终超平面。

从硬间隔到软间隔再到核技巧，正好是 SVM 的三步递进，下图把这条线索一次画完。

![图 09-2 从硬间隔到核技巧：SVM 的三步递进](images/fig09-02-svm-margin-kernel.png)

> **图 09-2**　左：硬间隔——在所有能分对的超平面里选最宽的，橙色双箭头标出间隔宽度 $2/\\|\\mathbf w\\|$，绿色圈出的两个样本是支持向量。中：软间隔——允许少量违例以换取更宽的间隔，被圈出的红样本落在间隔内但仍分类正确（$0<\\zeta_i<1$），只付出代价 $\\zeta_i$。右：核技巧——内圈（类 1）与外圈（类 2）在原空间需要曲线才能分开，映射到高维后只需一个平面；整个过程只算 $k(\\mathbf x,\\mathbf z)=\\phi(\\mathbf x)^{\\mathsf T}\\phi(\\mathbf z)$。**读图要点**：三联图的顺序就是“约束放宽”的顺序：硬间隔（无违例）→ 软间隔（有代价的违例）→ 核技巧（换特征空间）。**容易看错的地方**：左图的间隔宽度是**两条绿虚线之间**的距离，不是样本点到决策线的距离；中图被圈出的样本并没有被误分，它只是进入了间隔带；右图里的虚线圆只是示意“原空间的非线性边界”，并不表示核函数就是圆。

## 3. 对偶问题

用拉格朗日乘子 $\\alpha_i\\ge0$ 写出
$$
\\mathcal L(\\mathbf w,b,\\boldsymbol\\alpha)
=
\\frac12\\|\\mathbf w\\|^2-\\sum_i\\alpha_i\\bigl[y_i(\\mathbf w^{\\mathsf T}\\mathbf x_i+b)-1\\bigr].
$$

对 $\\mathbf w$、$b$ 求偏导并令零：
$$
\\mathbf w=\\sum_i\\alpha_i y_i\\mathbf x_i,\\qquad
\\sum_i\\alpha_i y_i=0.
$$

代回得到对偶问题：
$$
\\max_{\\boldsymbol\\alpha\\ge0}\\quad
\\sum_i\\alpha_i-\\frac12\\sum_{i,j}\\alpha_i\\alpha_j y_i y_j\\mathbf x_i^{\\mathsf T}\\mathbf x_j
$$
$$
\\text{s.t.}\\quad
\\sum_i\\alpha_i y_i=0,\\quad \\alpha_i\\ge0.
$$

由 KKT 互补条件 $\\alpha_i[y_i(\\mathbf w^{\\mathsf T}\\mathbf x_i+b)-1]=0$ 可知：只有支持向量的 $\\alpha_i$ 非零。因此判别函数为
$$
f(\\mathbf x)=\\operatorname{sgn}\\left(
\\sum_{i\\in SV}\\alpha_i^*y_i\\mathbf x_i^{\\mathsf T}\\mathbf x+b^*
\\right),
$$
$$
\\mathbf w^*=\\sum_i\\alpha_i^*y_i\\mathbf x_i,\\qquad
b^*=y_k-\\mathbf w^{*\\mathsf T}\\mathbf x_k\\quad(k\\text{ 为任一支持向量}).
$$

对线性可分数据，$\\mathbf w^*$ 唯一；若两类都有支持向量，$b^*$ 也随之确定。感知机与 SVM 都用 $\\alpha$，但感知机的 $\\alpha$ 记录误分更新次数，SVM 的 $\\alpha$ 是约束优化的对偶变量，不要混为一谈。

对偶形式的两点好处：

1. 只涉及内积，方便引入核函数；
2. 可用 SMO 等算法每次只优化两个乘子，适合较大规模问题。

## 4. 软间隔：允许少量违例

现实数据常有噪声或标签错误，硬间隔可能无解或对个别点过度敏感。引入松弛变量 $\\zeta_i\\ge0$：
$$
\\min_{\\mathbf w,b,\\boldsymbol\\zeta}
\\frac12\\|\\mathbf w\\|^2+C\\sum_i\\zeta_i
$$
$$
\\text{s.t.}\\quad
y_i(\\mathbf w^{\\mathsf T}\\mathbf x_i+b)\\ge1-\\zeta_i,\\quad \\zeta_i\\ge0.
$$

- $\\zeta_i=0$：样本满足硬间隔；
- $0<\\zeta_i<1$：样本在间隔内但仍分类正确；
- $\\zeta_i\\ge1$：样本被误分。

$C$ 控制对违例的惩罚强度，是正则化强度的倒数：

- $C$ 大：尽量分类正确所有训练样本，间隔窄，可能过拟合；
- $C$ 小：允许更多违例，间隔宽，边界更平滑。

scikit-learn 文档明确写成 $\\frac12 w^{\\mathsf T}w+C\\sum\\zeta_i$，并指出 $C$ 相当于 inverse regularization parameter。该文档还说明 \`SVC/NuSVC\` 内部使用一对一多分类，\`LinearSVC\` 使用一对多。这些是实现细节，不是 SVM 的数学定义。

## 5. 核技巧：把 inner product 换成核函数

若数据在原空间不可线性分开，可映射到高维特征空间 $\\phi(\\mathbf x)$，在那里找线性超平面。对偶问题中只出现 $\\phi(\\mathbf x_i)^{\\mathsf T}\\phi(\\mathbf x_j)$，于是定义
$$
k(\\mathbf x_i,\\mathbf x_j)=\\phi(\\mathbf x_i)^{\\mathsf T}\\phi(\\mathbf x_j),
$$
直接计算高维内积，而不显式写出 $\\phi$。

判别函数变为
$$
f(\\mathbf x)=\\operatorname{sgn}\\left(
\\sum_{i\\in SV}\\alpha_i^*y_i k(\\mathbf x_i,\\mathbf x)+b^*
\\right).
$$

课堂笔记给出的二次映射示例：
$$
\\phi(\\mathbf x)=(x_1,x_2,\\sqrt2x_1x_2,\\sqrt2x_1,\\sqrt2x_2,1),
$$
则
$$
\\phi(\\mathbf x)^{\\mathsf T}\\phi(\\mathbf z)
=x_1z_1+x_2z_2+2x_1x_2z_1z_2+x_1+z_1+x_2+z_2+1
=(x_1z_1+x_2z_2+1)^2.
$$

这说明一个二次多项式核对应某个高维特征空间的内积。通常我们不需要知道 $\\phi$ 长什么样。

常见核函数：

| 核 | 公式 | 特点 |
| --- | --- | --- |
| 线性 | $k(\\mathbf x,\\mathbf z)=\\mathbf x^{\\mathsf T}\\mathbf z$ | 等价于原空间线性 SVM，速度快 |
| 多项式 | $k=(\\mathbf x^{\\mathsf T}\\mathbf z+c)^d$ | 显式控制阶数，参数较多 |
| RBF/高斯 | $k=\\exp\\!\\left(-\\dfrac{\\|\\mathbf x-\\mathbf z\\|^2}{2\\sigma^2}\\right)$ 或 $\\exp(-\\gamma\\|\\mathbf x-\\mathbf z\\|^2)$ | 最常用，局部性强 |
| Laplace | $k=\\exp(-\\|\\mathbf x-\\mathbf z\\|/\\sigma)$ | 尖峰型相似度 |
| Sigmoid | $k=\\tanh(\\alpha\\mathbf x^{\\mathsf T}\\mathbf z+c)$ | 与神经网络激活形式相似，但不一定满足 Mercer 条件 |

**Mercer 条件**：有效的核函数必须对称，且对任意样本集合构成的 Gram 矩阵半正定，即
$$
\\sum_{i,j}c_ic_j k(\\mathbf x_i,\\mathbf x_j)\\ge0
\\quad\\text{对任意 } \\mathbf c\\ne0.
$$

这保证它确实对应某个特征空间的内积。选择核函数时：文本常用线性核，图像常用 RBF 或多项式；不确定时可先用 RBF 作基线，再用验证集比较。

这一节的内容正是 §2 中图 09-2 右联所画的“内圈/外圈”场景：核技巧并没有把数据真的搬进高维再画边界，而只是把内积换成了 $k(\\mathbf x,\\mathbf z)$。读图时不要误以为虚线圆是一个可以直接写出来的核函数。

## 6. 多分类 SVM

SVM 本质是二分类器，扩展到 $K$ 类主要有：

- **一对多（OvR）**：训练 $K$ 个分类器，第 $k$ 个把类别 $k$ 与其他所有类别分开；预测取分数最高者。
- **一对一（OvO）**：训练 $K(K-1)/2$ 个分类器，每对类别一个；预测时投票。
- **直接多类 SVM**：在一个优化问题中同时考虑所有类别的约束。

类别数很大时，OvO 的分类器数量增长很快；OvR 更省训练次数，但每个分类器都面对不平衡数据。

## 7. 与课程作业的联系

- 小作业 SAT-6 提取孪生 CNN 的 embedding 后训练 SVM 分类器，这里讲的是其理论背景，见 [19](19-遥感与小作业综合实践.md)。
- 大作业任务 1 的同类分数用 sigmoid 与二元交叉熵训练，不是 SVM；但两者都依赖“间隔/边界”的思想。
- 对比损失和三元组损失中的 $m$ 与 SVM 间隔概念相近，但损失的尺度与优化对象不同，见 [15](15-度量学习-孪生对比与三元组网络.md)。
- sklearn 练习：鸢尾花数据上比较线性核与 RBF 核的决策边界，注意标准化特征。

## 8. 常见误区

1. **把函数间隔与几何间隔混为一谈**。$y_i(\\mathbf w^{\\mathsf T}\\mathbf x_i+b)$ 会随参数缩放变化；几何间隔除以 $\\|\\mathbf w\\|$ 后才对应实际距离。
2. **说线性可分数据下 SVM 的解一定唯一**。严格说 $\\mathbf w^*$ 唯一；$b^*$ 的唯一性需要两类都有支持向量。
3. **认为 $C$ 越大越好**。$C$ 大意味着更重视训练正确率，间隔变窄，泛化可能变差。
4. **把核函数理解为“把数据真的搬到高维”**。核技巧只算高维内积，不显式构造坐标。
5. **把 sigmoid 核等同于神经网络的一层**。形式相似但理论性质不同，且不一定满足 Mercer 条件。

## 9. 小结

感知机用误分驱动更新，找到一个分离超平面；SVM 在此基础上加入最大间隔约束，得到由支持向量决定的唯一稳定解；软间隔用 $C$ 平衡间隔与误分；核技巧通过对偶形式把线性 SVM 扩展到非线性问题。下一章转向另一条建模路线：[神经网络：前向传播与反向传播](10-神经网络-前向传播与反向传播.md)。
`,excerpt:" 支持向量机：从感知机到核技巧 教材第 10 章和两次课堂记录把这条线走得很清楚：先学感知机——找到一个能分开两类数据的超平面；再问“解有很多个，选哪一个？”—— SVM 选择间隔最大的那个；最后用核技巧处理非线性边界。中文笔记还留了一道作业：同一组数据的感知机原始形式和对偶形式"},{id:"10-神经网络-前向传播与反向传播",num:10,h1:"神经网络：前向传播与反向传播",title:"神经网络：前向传播与反向传播",content:`# 神经网络：前向传播与反向传播

> 这份讲义沿着课堂与小作业 MNIST 全连接网络的思路，把一次训练拆成可追踪的五步：初始化参数 → 前向传播 → 计算损失 → 反向传播 → 梯度下降更新。所有公式都针对明确定义过的张量形状，避免“看懂公式却对不上代码”的困境。

## 1. 从线性模型到多层网络

线性模型的表示能力有限：多层线性变换叠加仍然是线性变换，因为
$$
\\mathbf W_2(\\mathbf W_1\\mathbf x)=\\bigl(\\mathbf W_2\\mathbf W_1\\bigr)\\mathbf x.
$$

要表示复杂边界，必须在层与层之间插入**非线性激活函数**。于是多层感知机（MLP）的一层变成
$$
\\mathbf z_\\ell=\\mathbf W_\\ell\\mathbf a_{\\ell-1}+\\mathbf b_\\ell,\\qquad
\\mathbf a_\\ell=\\sigma_\\ell(\\mathbf z_\\ell).
$$

- $\\mathbf z_\\ell$：激活前的值（pre-activation）；
- $\\mathbf a_\\ell$：激活后的输出，也是下一层的输入；
- $\\sigma_\\ell$：逐元素作用的非线性函数；
- 最后一层通常不加非线性激活，直接输出 logits，再交给 Softmax。

## 2. 一张 MNIST 图片的网络

MNIST 图片为 $28\\times28$ 灰度图，像素除以 255 后展平为 $\\mathbf x\\in\\mathbb R^{784}$。设两个隐藏层分别有 128、64 个神经元，输出 10 类：

\`\`\`text
输入 784 ──→ W₁,b₁ ──→ z₁ (128) ──→ ReLU ──→ a₁
          ──→ W₂,b₂ ──→ z₂ (64)  ──→ ReLU ──→ a₂
          ──→ W₃,b₃ ──→ v  (10)  ──→ Softmax ──→ p (10)
                                              ↓
                                    交叉熵 L = -log p_y
\`\`\`

单个样本的形状表：

| 符号 | 含义 | 形状 |
| --- | --- | --- |
| $\\mathbf x$ | 展平图像 | $784\\times1$ |
| $\\mathbf W_1,\\mathbf b_1$ | 第一层参数 | $128\\times784$，$128\\times1$ |
| $\\mathbf z_1,\\mathbf a_1$ | 第一层激活前/后 | $128\\times1$ |
| $\\mathbf W_2,\\mathbf b_2$ | 第二层参数 | $64\\times128$，$64\\times1$ |
| $\\mathbf z_2,\\mathbf a_2$ | 第二层激活前/后 | $64\\times1$ |
| $\\mathbf W_3,\\mathbf b_3$ | 输出层参数 | $10\\times64$，$10\\times1$ |
| $\\mathbf v$ | logits | $10\\times1$ |
| $\\mathbf p$ | 类别概率 | $10\\times1$ |

一个速记法：$\\mathbf W_\\ell$ 的行数等于本层神经元数，列数等于上一层神经元数。

把上面这张形状表画成网络，就是下面这张前向传播示意图——每个箭头都代表一次矩阵乘法。

![图 10-1 全连接网络：前向传播就是「一层接一层的矩阵乘法 + 激活」](images/fig10-01-mlp-forward.png)

> **图 10-1**　从左到右：输入层 784 个像素（$\\mathbf x$ 形状 $(784,)$）→ 隐藏层 1 有 128 个单元（$\\mathbf a_1$ 形状 $(128,)$）→ 隐藏层 2 有 64 个单元（$\\mathbf a_2$ 形状 $(64,)$）→ 输出层 10 个数字（$\\mathbf p$ 形状 $(10,)$）。下方三个色块写出各层运算：第 1 层 $\\mathbf z_1=\\mathbf W_1\\mathbf x+\\mathbf b_1$、$\\mathbf a_1=\\operatorname{ReLU}(\\mathbf z_1)$；第 2 层 $\\mathbf z_2=\\mathbf W_2\\mathbf a_1+\\mathbf b_2$、$\\mathbf a_2=\\operatorname{ReLU}(\\mathbf z_2)$；输出层 $\\mathbf v=\\mathbf W_3\\mathbf a_2+\\mathbf b_3$、$\\mathbf p=\\operatorname{softmax}(\\mathbf v)$，损失 $L=-\\log p_y$。图中的宽度与本节正文的形状表完全一致。**读图要点**：前向传播本身不“学习”，它只是把输入一层层算到损失；每层的颜色与底部标注的形状一一对应，形状检查是排查代码错误最快的方法。**容易看错的地方**：图中画的是**单个样本**的列向量形状（$(784,)$），而代码里通常按 batch 组织成 $(N,784)$ 的行矩阵——两者只是转置关系，$\\mathbf W_\\ell$ 的形状也相应从 $(n_\\ell,n_{\\ell-1})$ 变成 $(n_{\\ell-1},n_\\ell)$；另外输出层 10 个单元给出的是 logits $\\mathbf v$ 经 Softmax 后的概率 $\\mathbf p$，不是 10 个类别的原始分数。

## 3. 常用激活函数

### 3.1 Sigmoid

$$
\\sigma(z)=\\frac1{1+e^{-z}},\\qquad
\\sigma'(z)=\\sigma(z)(1-\\sigma(z)).
$$

输出在 $(0,1)$，可解释为概率。但网络较深时，当 $|z|$ 很大，导数趋近 0，容易让梯度变小。

### 3.2 ReLU

$$
\\operatorname{ReLU}(z)=\\max(0,z),\\qquad
\\operatorname{ReLU}'(z)=
\\begin{cases}1,&z>0\\\\0,&z\\le0.\\end{cases}
$$

计算简单，正区间梯度不衰减，是当前隐藏层常用选择。缺点是可能让部分神经元“死亡”：若长期输出 0，对应梯度也为 0。Leaky ReLU、ELU 等变体试图缓解。

### 3.3 Tanh

$$
\\tanh(z)=\\frac{e^z-e^{-z}}{e^z+e^{-z}},\\qquad
\\tanh'(z)=1-\\tanh^2(z),
$$
输出在 $(-1,1)$，零中心化，但在两端也会饱和。

选择激活函数时要匹配初始化尺度：Sigmoid/Tanh 常用 Xavier 初始化，ReLU 常用 He 初始化，见第 8 节。

三个函数与它们的导数上下对齐放在一起，才能看清“梯度为什么会消失”。

![图 10-2 三种激活函数及其导数：梯度为什么会在 Sigmoid/Tanh 上消失](images/fig10-02-activations.png)

> **图 10-2**　上排是三种激活函数本身，下排是各自的导数（横轴都是 $z\\in[-6,6]$）。Sigmoid 输出 $(0,1)$、在 $z=0$ 处取 $0.5$；Tanh 输出 $(-1,1)$、零中心；ReLU 在 $z\\le0$ 时恒为 0、$z>0$ 时线性增长。**读图要点**：真正决定训练是否顺畅的是**下排**——Sigmoid 导数的峰值只有约 $0.25$、Tanh 导数峰值约 $1$，两者在两端都迅速趋于 0；ReLU 的导数在正半轴恒为 1、不饱和，所以深层网络默认选它。**容易看错的地方**：不要把上排曲线“很平”直接等同于“导数为 0”，Sigmoid 在 $z=\\pm4$ 时输出已经接近 $0/1$、看起来饱和，但它的导数是**连续**衰减而不是突变为 0；ReLU 才是真正在 $z=0$ 处有一个导数从 0 跳到 1 的硬折点。

## 4. 前向传播

对单个样本：
$$
\\begin{aligned}
\\mathbf z_1&=\\mathbf W_1\\mathbf x+\\mathbf b_1,&
\\mathbf a_1&=\\sigma(\\mathbf z_1),\\\\
\\mathbf z_2&=\\mathbf W_2\\mathbf a_1+\\mathbf b_2,&
\\mathbf a_2&=\\sigma(\\mathbf z_2),\\\\
\\mathbf v&=\\mathbf W_3\\mathbf a_2+\\mathbf b_3,&
\\mathbf p&=\\operatorname{softmax}(\\mathbf v).
\\end{aligned}
$$

Softmax 定义：
$$
p_k=\\frac{e^{v_k}}{\\sum_{j=1}^{10}e^{v_j}},\\qquad \\sum_k p_k=1.
$$

数值稳定实现先减最大值 $c=\\max_j v_j$：
$$
p_k=\\frac{e^{v_k-c}}{\\sum_j e^{v_j-c}}.
$$

前向传播时应保存 $\\mathbf z_1,\\mathbf a_1,\\mathbf z_2,\\mathbf a_2,\\mathbf v,\\mathbf p$：反向传播需要它们，尤其是激活前的 $\\mathbf z$ 决定激活导数。

## 5. 交叉熵损失

设真实标签为 $y$，独热向量 $\\mathbf q$ 满足 $q_y=1$、其余为 0。单样本损失
$$
L=-\\log p_y=-\\sum_{k=1}^{10}q_k\\log p_k.
$$

例如真实数字是 3：

- 若 $p_3=0.8$，$L=-\\log0.8\\approx0.223$；
- 若 $p_3=0.1$，$L\\approx2.303$。

正确类别概率越低，损失越大。对 $B$ 个样本，batch 平均损失
$$
J=\\frac1B\\sum_{i=1}^B L^{(i)}.
$$

预测类别取 $\\hat y=\\arg\\max_k p_k$。注意：训练要用连续可导的概率或 logits，不能把 argmax 放进损失里——argmax 不可导。

## 6. 反向传播：从损失回到参数

反向传播沿计算图反向应用链式法则。记
$$
\\boldsymbol\\delta_\\ell=\\frac{\\partial L}{\\partial\\mathbf z_\\ell}
$$
为损失对第 $\\ell$ 层激活前变量的梯度。

\`\`\`text
前向：x → z₁ → a₁ → z₂ → a₂ → v → p → L
反向：∂L/∂W₁,∂L/∂b₁ ← δ₁ ← a₁ ← δ₂ ← a₂ ← δ₃ ← L
\`\`\`

上面这段文字链条画成图就是下面这样：上排从左往右算损失，下排从右往左把梯度传回去。

![图 10-3 反向传播：把「损失对每个参数的敏感度」沿计算图从右往左传](images/fig10-03-backprop.png)

> **图 10-3**　上排是前向链，与本节正文记号完全一致：$\\mathbf x \\to \\mathbf z_1 \\to \\mathbf a_1 \\to \\mathbf z_2 \\to \\mathbf a_2 \\to \\mathbf v \\to \\mathbf p \\to L$。下排是反向链，从右端 $\\partial L/\\partial L=1$ 出发：Softmax + 交叉熵给出 $\\boldsymbol\\delta_3=\\mathbf p-\\mathbf q$；再逐层回传，$\\boldsymbol\\delta_2=(\\mathbf W_3^{\\mathsf T}\\boldsymbol\\delta_3)\\odot\\mathrm{mask}(\\mathbf z_2)$、$\\boldsymbol\\delta_1=(\\mathbf W_2^{\\mathsf T}\\boldsymbol\\delta_2)\\odot\\mathrm{mask}(\\mathbf z_1)$；最后每层参数梯度为 $\\partial L/\\partial\\mathbf W_\\ell=\\boldsymbol\\delta_\\ell\\mathbf a_{\\ell-1}^{\\mathsf T}$、$\\partial L/\\partial\\mathbf b_\\ell=\\boldsymbol\\delta_\\ell$。**读图要点**：每一格都是“**上游梯度 × 本地雅可比**”，反向传播没有任何新算法，只是把链式法则沿计算图复用一遍；参数更新是另一个独立步骤 $\\mathbf W\\leftarrow\\mathbf W-\\eta\\,\\partial L/\\partial\\mathbf W$。**容易看错的地方**：$\\boldsymbol\\delta_3=\\mathbf p-\\mathbf q$ 这一步成立的前提是“Softmax 与交叉熵配对使用”，换成别的损失或激活就不能直接套用；$\\mathrm{mask}(\\mathbf z_\\ell)$ 就是 ReLU 前向时保存的 $\\mathbb 1[\\mathbf z_\\ell>0]$，它只服务反向传播，不参与前向计算。

### 6.1 输出层：Softmax + 交叉熵

这是最漂亮的一步：
$$
\\boldsymbol\\delta_3=\\frac{\\partial L}{\\partial\\mathbf v}=\\mathbf p-\\mathbf q.
$$

推导见 [07](07-线性模型-回归-logistic与softmax.md) 与 [03](03-数学基础二-概率统计与最优化.md)。直觉：真实类别的 $q_k=1$，若 $p_k<1$，梯度为负，更新时会提高它的分数；其他类别 $q_k=0$，梯度为正，更新时压低分数。

于是
$$
\\frac{\\partial L}{\\partial\\mathbf W_3}=\\boldsymbol\\delta_3\\mathbf a_2^{\\mathsf T}
\\quad(10\\times64),
$$
$$
\\frac{\\partial L}{\\partial\\mathbf b_3}=\\boldsymbol\\delta_3
\\quad(10\\times1),
$$
$$
\\frac{\\partial L}{\\partial\\mathbf a_2}=\\mathbf W_3^{\\mathsf T}\\boldsymbol\\delta_3
\\quad(64\\times1).
$$

最后一项要传给前一层，称为 upstream gradient。

### 6.2 第二隐藏层

梯度先经过线性变换 $\\mathbf W_3^{\\mathsf T}$，再乘以 ReLU 的局部导数：
$$
\\boldsymbol\\delta_2=
\\underbrace{\\mathbf W_3^{\\mathsf T}\\boldsymbol\\delta_3}_{\\partial L/\\partial\\mathbf a_2}
\\odot
\\underbrace{\\sigma'(\\mathbf z_2)}_{\\partial\\mathbf a_2/\\partial\\mathbf z_2},
$$
其中 $\\odot$ 表示逐元素相乘。然后
$$
\\frac{\\partial L}{\\partial\\mathbf W_2}=\\boldsymbol\\delta_2\\mathbf a_1^{\\mathsf T},
\\qquad
\\frac{\\partial L}{\\partial\\mathbf b_2}=\\boldsymbol\\delta_2.
$$

如果用 Sigmoid，则 $\\sigma'(\\mathbf z_2)=\\mathbf a_2\\odot(1-\\mathbf a_2)$；如果用 ReLU，则是第 3 节的分段导数。

### 6.3 第一隐藏层

同理：
$$
\\boldsymbol\\delta_1=
\\mathbf W_2^{\\mathsf T}\\boldsymbol\\delta_2\\odot\\sigma'(\\mathbf z_1),
$$
$$
\\frac{\\partial L}{\\partial\\mathbf W_1}=\\boldsymbol\\delta_1\\mathbf x^{\\mathsf T},
\\qquad
\\frac{\\partial L}{\\partial\\mathbf b_1}=\\boldsymbol\\delta_1.
$$

对 batch 平均损失 $J$，所有梯度取各样本梯度的平均。

### 6.4 一个二维手算例子

设某层 $\\mathbf Z=\\mathbf A\\mathbf W+\\mathbf b$，其中
$$
\\mathbf A=[a_1\\ a_2],\\quad
\\mathbf W=\\begin{bmatrix}w_{11}&w_{12}\\\\w_{21}&w_{22}\\end{bmatrix}.
$$

则
$$
z_1=a_1w_{11}+a_2w_{21}+b_1,\\qquad
z_2=a_1w_{12}+a_2w_{22}+b_2.
$$

若上游梯度为 $[d_1,d_2]$，则
$$
\\frac{\\partial J}{\\partial w_{11}}=a_1d_1,\\qquad
\\frac{\\partial J}{\\partial w_{21}}=a_2d_1,\\qquad
\\frac{\\partial J}{\\partial w_{12}}=a_1d_2.
$$

汇总成矩阵就是
$$
\\nabla_{\\mathbf W}J=\\mathbf A^{\\mathsf T}\\mathbf D,\\qquad
\\nabla_{\\mathbf b}J=\\sum_i d_i,\\qquad
\\nabla_{\\mathbf A}J=\\mathbf D\\mathbf W^{\\mathsf T}.
$$

这正是代码里 \`dw = x.T @ dout\`、\`db = dout.sum(axis=0)\`、\`dx = dout @ W.T\` 的来源。矩阵乘法一次完成所有样本、输入维度和输出维度的求和。

## 7. 参数更新

梯度表示“参数增加一点，损失大约变化多少”。沿负梯度走一小步：
$$
\\mathbf W_\\ell\\leftarrow\\mathbf W_\\ell-\\eta\\nabla_{\\mathbf W_\\ell}J,
\\qquad
\\mathbf b_\\ell\\leftarrow\\mathbf b_\\ell-\\eta\\nabla_{\\mathbf b_\\ell}J.
$$

例如某权重 $w=0.5$、梯度为 $0.2$、$\\eta=0.1$，则新值 $0.5-0.1\\times0.2=0.48$。

**关键区别**：

- \`backward\` 只计算梯度，不改变参数；
- 优化器步骤才用梯度更新参数；
- 应先根据同一次前向传播算完所有参数的梯度，再统一更新。

带动量的版本见 [12](12-深度学习训练-优化正则与归一化.md)。

## 8. 初始化、epoch、batch 与训练流程

### 8.1 初始化

- 权重不能全为 0。若同一层所有神经元权重相同，它们会收到相同梯度并始终保持相同——这叫对称性无法打破。
- 偏置常初始化为 0，这不会造成对称性问题，因为随机权重已经区分了神经元。
- Xavier 初始化：方差约 $1/d_{\\rm in}$ 或 $2/(d_{\\rm in}+d_{\\rm out})$，适合 Sigmoid/Tanh。
- He 初始化：方差约 $2/d_{\\rm in}$，适合 ReLU。
- 尺度太大会使激活/梯度爆炸，太小会使信号逐层衰减。

### 8.2 概念定义

- **Epoch**：训练集完整参与一遍。
- **Batch**：一次前向/反向/更新共同处理的样本集合；大小 $B$。
- **Step/Iteration**：一次参数更新，通常对应一个 batch。

60,000 个样本、batch 128 时，每 epoch 有 $\\lceil60000/128\\rceil=469$ 步，最后一个 batch 有 96 个样本。

\`\`\`text
初始化所有 W、b
└─ 每个 epoch：
   ├─ 打乱训练样本
   ├─ 每个 batch：
   │  ├─ 前向传播并记录缓存
   │  ├─ 计算 batch 平均损失
   │  ├─ 反向传播求所有梯度
   │  └─ 优化器更新参数
   └─ 验证集前向评估（不更新参数）
\`\`\`

### 8.3 训练、验证、预测的区别

| 阶段 | 数据 | 计算损失 | 更新参数 |
| --- | --- | --- | --- |
| 训练 | 训练集 | 是 | 是 |
| 验证 | 验证集 | 通常计算 | 否 |
| 测试 | 独立测试集 | 可计算 | 否 |
| 预测新图 | 无标签图片 | 无法计算 | 否 |

预测新图片时必须沿用训练时的尺寸、展平与归一化方式。

## 9. 数值梯度检查

对小网络和小 batch，可用中心差分检查某个参数的梯度：
$$
\\frac{\\partial J}{\\partial\\theta}
\\approx
\\frac{J(\\theta+\\epsilon)-J(\\theta-\\epsilon)}{2\\epsilon},
\\qquad \\epsilon\\sim10^{-5}.
$$

若数值梯度与反向传播结果的相对误差很小，说明链式法则实现基本正确。这个方法很慢，不适合每次训练，但适合调试手写反向传播。

## 10. 与课程作业的联系

- 小作业 \`mnistTest\` 用 NumPy 实现 784→隐藏层→10 的全连接网络，本文章节 2–7 就是它的数学说明。
- 大作业任务 4 的 CNN 在卷积特征后接全连接分类头；其输出层梯度同样是 $\\mathbf p-\\mathbf q$，见 [11](11-卷积神经网络-从矩阵到特征学习.md)。
- 训练中出现的验证准确率回落、训练交叉熵继续下降，属于过拟合迹象，见 [12](12-深度学习训练-优化正则与归一化.md) 与 [18](18-实验设计与统计推断.md)。

## 11. 常见误区

1. **认为反向传播本身在“学习”**。反向传播只算梯度；学习发生在优化器更新参数时。
2. **先求全局最小损失再求导**。每次迭代只用当前参数算损失和梯度，神经网络通常不能保证全局最优。
3. **认为权重和偏置都必须正态分布**。偏置常为 0；权重需按激活函数选择合适尺度。
4. **把 logits 当概率**。logits 可为任意实数，Softmax 后才满足概率约束。
5. **忘记保存前向缓存**。没有 $\\mathbf z$ 就无法算激活导数，没有 $\\mathbf a_{\\ell-1}$ 就无法算 $\\nabla\\mathbf W_\\ell$。

## 12. 小结

神经网络的训练闭环是：**前向传播得到预测 → 交叉熵衡量误差 → 链式法则计算梯度 → 梯度下降更新参数 → 重复多个 batch 和 epoch**。Softmax 与交叉熵组合后输出层梯度为 $\\mathbf p-\\mathbf q$，隐藏层梯度为上游梯度乘激活导数。下一章把这些规则扩展到卷积层：[卷积神经网络：从矩阵到特征学习](11-卷积神经网络-从矩阵到特征学习.md)。
`,excerpt:" 神经网络：前向传播与反向传播 这份讲义沿着课堂与小作业 MNIST 全连接网络的思路，把一次训练拆成可追踪的五步：初始化参数 → 前向传播 → 计算损失 → 反向传播 → 梯度下降更新。所有公式都针对明确定义过的张量形状，避免“看懂公式却对不上代码”的困境。 1. 从线性模型到"},{id:"11-卷积神经网络-从矩阵到特征学习",num:11,h1:"卷积神经网络：从矩阵到特征学习",title:"卷积神经网络：从矩阵到特征学习",content:`# 卷积神经网络：从矩阵到特征学习

> 卷积神经网络（CNN）把“局部邻域加权求和”变成可学习的算子。对遥感学习者，最自然的类比是：卷积核像一个在栅格上滑动的邻域算子，特征图像一个响应栅格；不同的是，传统邻域算子的权重由人指定，CNN 的权重由标签和梯度自动学习。

## 1. 一条贯穿全章的主线

\`\`\`text
图片 → 卷积 → ReLU → 最大池化 → 卷积 → ReLU → 最大池化
     → 展平 → 全连接 → logits → Softmax 概率 → 损失
     → 梯度 → 更新权重
\`\`\`

MNIST 小作业用纯 NumPy 实现了这条链路，没有 PyTorch/TensorFlow。理解它的关键是始终追踪张量形状：

\`\`\`text
输入                         (N,  1, 28, 28)
卷积1 + ReLU，8 核            (N,  8, 28, 28)
池化1，2×2                   (N,  8, 14, 14)
卷积2 + ReLU，16 核           (N, 16, 14, 14)
池化2，2×2                   (N, 16,  7,  7)
展平                          (N, 784)
全连接 784→64 + ReLU         (N,  64)
全连接 64→10                 (N,  10) logits
\`\`\`

## 2. 张量形状与 NCHW

- $N$：batch 中图片数；
- $C$：通道数，灰度图为 1，RGB 为 3，SAT-6 为 4（RGB + 近红外）；
- $H,W$：高和宽。

一张 MNIST 图不是 $(28,28)$，而是 $(1,28,28)$。一个 batch 是 $(N,1,28,28)$。代码里 \`x.reshape(-1,1,28,28)\` 中的 \`-1\` 让 NumPy 自动推断 $N$。

## 3. 卷积到底在算什么

### 3.1 单通道二维卷积

设输入是一张灰度图 $\\mathbf X$，一个 $3\\times3$ 卷积核 $\\mathbf K$ 与偏置 $b$。在位置 $(i,j)$ 的输出为
$$
z_{i,j}=b+\\sum_{u=0}^{2}\\sum_{v=0}^{2}K_{u,v}X_{i+u,j+v}.
$$

例如窗口与核分别是
$$
\\begin{bmatrix}1&2&0\\\\0&1&3\\\\2&0&1\\end{bmatrix},
\\qquad
\\begin{bmatrix}1&0&1\\\\0&1&0\\\\1&0&1\\end{bmatrix},
$$
则点积为 $1\\times1+2\\times0+0\\times1+0\\times0+1\\times1+3\\times0+2\\times1+0\\times0+1\\times1=5$，再加偏置。

这个算例的完整过程（输入、核、逐元素乘积、输出）画在下面这张图里。

![图 11-1 单通道二维卷积：窗口点积如何变成输出像素](images/fig11-01-conv-step.png)

> **图 11-1**　左：输入 4×4 为 [[1,2,0,1],[0,1,3,2],[2,0,1,0],[1,3,2,1]]，3×3 核为 [[1,0,1],[0,1,0],[1,0,1]]，红框标出第一个窗口。中：窗口与核逐元素相乘，乘积矩阵只有 5 个位置是 1，加起来得到 $z_{0,0}=1+0+0+0+1+0+2+0+1=5$——这就是“点积”。右：窗口滑动后得到 2×2 输出 [[5,6],[6,8]]，尺寸由 $4-3+1=2$ 决定（有效卷积，不补零）。**读图要点**：卷积核的 9 个权重由学习得到，图中的 1/0 只是示例；不要以为“第 1 个核一定检测横线”。**容易看错的地方**：中图的乘积矩阵容易被误读成“核”，它其实是“窗口 × 核”的结果，值为 1 的位置正好对应窗口与核都是 1 的地方；右图输出只有 4 个数，是因为 4×4 输入上 3×3 核只放得下 2×2 个位置。

如果窗口上方亮、下方暗，而核的上方权重为正、下方为负，点积就大。这说明卷积核会对某种局部结构产生强响应。但**不能保证“第 1 个核一定检测水平线”**：最终含义由数据、初始化和优化共同决定。

把同一个核在四个位置上的计算并排摆开，“权重共享”的含义就一目了然。

![图 11-2 同一个卷积核在 4 个位置重复使用——这就是「权重共享」](images/fig11-02-conv-slide.png)

> **图 11-2**　四个面板分别是窗口左上角位于 $(0,0)$、$(0,1)$、$(1,0)$、$(1,1)$ 时的情形，红框标出当前窗口，底部给出该位置的结果：$z_{0,0}=5$、$z_{0,1}=6$、$z_{1,0}=6$、$z_{1,1}=8$，正好拼成图 11-1 的 2×2 输出。**读图要点**：四个面板用的**完全是同一个核**，区别只在窗口位置——这正是权重共享：核只有 9 个参数，却作用在整张图的所有位置上。**容易看错的地方**：不要以为四个面板是四个不同的核或四张不同的输入图；注意红框在每个面板里都只移动了一格（步长 1），$(0,0)$ 与 $(1,1)$ 位置的红框有明显重叠，这解释了为什么反向传播时核的梯度要把所有位置的贡献累加起来（见 §9）。

### 3.2 数学卷积与深度学习“卷积”

严格的数学卷积要把核翻转后再滑动：
$$
(f*g)[i,j]=\\sum_{u,v}f[u,v]g[i-u,j-v].
$$

深度学习中通常不翻转核，实际计算的是互相关（cross-correlation）。由于核本身是学出来的，翻转与否可以被参数吸收，所以文献和框架仍习惯称其为 convolution。阅读教材公式时要留意这一点。

### 3.3 多通道卷积

若输入有 $C_{\\rm in}$ 个通道，一个卷积核必须有相同通道数，形状为 $(C_{\\rm in},K_h,K_w)$。它把各通道对应位置的乘积全部相加，得到一个输出通道：
$$
z_{i,j}^{(o)}=b^{(o)}+
\\sum_{c=1}^{C_{\\rm in}}\\sum_{u,v}K^{(o)}_{c,u,v}X^{(c)}_{i+u,j+v}.
$$

$C_{\\rm out}$ 个卷积核得到 $C_{\\rm out}$ 个输出通道。因此权重张量形状为
$$
(C_{\\rm out},C_{\\rm in},K_h,K_w).
$$

第二层输入为 8 通道时，一个 3×3 核形状为 $(8,3,3)$，含 $8\\times9=72$ 个权重；16 个核共 $(16,8,3,3)$。通道是并行的特征图，不是图像的高或宽。

下面这张图用三通道输入演示“一个核如何变成一张输出特征图”。

![图 11-4 多通道卷积：一个核的通道数必须等于输入通道数](images/fig11-04-multi-channel.png)

> **图 11-4**　左：输入 $(C_{\\rm in}=3,H,W)$，三个通道分别是 R/G/B；一个核 $\\mathbf K^{(1)}$ 必须是 3 个通道的 3×3 小核（形状 $(3,3,3)$）。中：各通道对应位置的乘积**全部相加**后才得到输出通道 1 的一个数，即 $z^{(1)}=b^{(1)}+\\sum_{c,u,v}K^{(1)}_{c,u,v}X^{(c)}$；输出通道 2 来自“换一个核”。右：$C_{\\rm out}$ 个核得到 $C_{\\rm out}$ 张图，权重张量形状 $(C_{\\rm out},C_{\\rm in},K_h,K_w)$，参数量 $=C_{\\rm out}\\times C_{\\rm in}\\times K^2$，与图像尺寸 $H,W$ 无关。**读图要点**：多通道卷积**不是**对每个通道单独卷积后把结果拼起来，而是先求和再输出一个通道；一个核只产出一张图。**容易看错的地方**：图里“输出通道 1”方框中 $5,3,4$ 那几个数只是示意，**不是**上一步 2×2 输出的真实数值，不要与图 11-1 的 [[5,6],[6,8]] 对号入座；底部算例“第 2 层输入 8 通道、输出 16 通道 → $16\\times8\\times9+16=1168$ 个参数”与 §10 的计算一致。

## 4. 输出尺寸、padding 与 stride

设输入高 $H$、宽 $W$，核尺寸 $K$，填充 $P$，步长 $S$：
$$
H_{\\rm out}=\\left\\lfloor\\frac{H+2P-K}{S}\\right\\rfloor+1,\\qquad
W_{\\rm out}=\\left\\lfloor\\frac{W+2P-K}{S}\\right\\rfloor+1.
$$

MNIST 第一层：$H=28$、$K=3$、$P=1$、$S=1$，所以
$$
H_{\\rm out}=28+2\\times1-3+1=28.
$$

四周补 0 让空间尺寸不变，但边缘位置的邻域包含补入的 0，与内部位置并不完全等价。

步长 $S>1$ 会跳过部分位置，降低分辨率。Koch 论文图 4 的有效卷积（valid convolution，不补零）也通过尺寸递减实现压缩，见 [16](16-单样本学习与Omniglot实验体系.md)。

同一个 5×5 输入在三种设置下的结果画在下面，可以直接对照上面的尺寸公式。

![图 11-3 填充（padding）与步长（stride）怎样决定输出尺寸](images/fig11-03-pad-stride.png)

> **图 11-3**　左：valid，$P=0,S=1$，输入 5×5 不补零，输出 **3×3**、共 9 个窗口（$H_{\\rm out}=\\lfloor(5+0-3)/1\\rfloor+1=3$）。中：same，$P=1,S=1$，四周补 1 圈 0，输出 **5×5**、共 25 个窗口（$H_{\\rm out}=\\lfloor(5+2-3)/1\\rfloor+1=5$）。右：stride 2，$P=1,S=2$，同样补 1 圈 0 但窗口每次跳 2 格，输出 **3×3**、共 9 个窗口（$H_{\\rm out}=\\lfloor(5+2-3)/2\\rfloor+1=3$）。**读图要点**：补零（灰色虚线格）不携带真实信息，只用于让窗口能覆盖到边缘；步长才是真正“丢弃位置”的机制——right 与 left 的输出同为 3×3，但一个是靠缩小窗口范围、一个是靠跳过位置。**容易看错的地方**：不要以为 same 卷积“输出与输入完全等价”，边缘位置的窗口里含有补入的 0，与内部位置的感受内容并不相同；也不要混淆 $S=2$ 与 $K=2$，前者改变的是采样密度而不是核大小。

### 4.1 感受野

某个输出位置看到的输入区域称为感受野。单层 $3\\times3$ 的感受野是 $3\\times3$；两层 $3\\times3$ 堆叠后，理论上第二层一个位置覆盖原图 $5\\times5$。层数增加，神经元能看到更全局的结构。这正是 CNN 浅层偏边缘/纹理、深层偏形状/部件的常见观察，但不是数学保证。

## 5. 为什么 CNN 适合图像与遥感

1. **局部连接**：每个输出只看局部邻域，符合地物纹理、边缘、道路等结构的局部性。
2. **权重共享**：同一个核在所有位置复用。平移一只猫或一条道路，检测算子仍然有效；参数量远小于全连接。
3. **层次化表示**：浅层响应简单模式，中层组合成形状，深层组合成语义结构。
4. **对栅格数据自然**：影像、特征图、卷积核都可以按邻域算子理解。

全连接层把图像展平后，空间邻接关系只隐含在输入排列里；卷积层显式利用二维结构。对表格型数据使用 CNN 通常没有这种依据。

## 6. im2col：把卷积变成矩阵乘法

逐个窗口写循环很慢。im2col 把每个 $C_{\\rm in}\\times K\\times K$ 窗口拉平成一行：

- 一张图所有窗口：$(H_{\\rm out}W_{\\rm out},\\,C_{\\rm in}K^2)$；
- $N$ 张图合并：$(N H_{\\rm out}W_{\\rm out},\\,C_{\\rm in}K^2)$；
- 所有卷积核拉平：$(C_{\\rm in}K^2,\\,C_{\\rm out})$。

于是
$$
\\mathbf Y=
\\mathbf X_{\\rm cols}\\mathbf W_{\\rm flat}^{\\mathsf T}+\\mathbf b,
$$
形状为
$$
(N H_{\\rm out}W_{\\rm out},\\,C_{\\rm in}K^2)
@
(C_{\\rm in}K^2,\\,C_{\\rm out})
\\to
(N H_{\\rm out}W_{\\rm out},\\,C_{\\rm out}).
$$

最后 reshape/transpose 回 $(N,C_{\\rm out},H_{\\rm out},W_{\\rm out})$。这一个矩阵乘法同时完成所有图片、所有位置、所有卷积核的点积。

下面用 4×4 输入、3×3 核、2 个核的最小例子把三个矩阵的形状与数值都摆出来。

![图 11-5 im2col：把「滑动窗口点积」改写成一次矩阵乘法](images/fig11-05-im2col.png)

> **图 11-5**　左：4×4 输入上有 4 个 3×3 窗口（彩色框标出）。中：每个窗口拉平成一行，得到 $\\mathbf X_{\\rm cols}$，形状 $(H_{\\rm out}W_{\\rm out},C_{\\rm in}K^2)=(4,9)$，每一行是一个窗口拉平后的 9 个数。右：所有核拉平成 $\\mathbf W_{\\rm flat}^{\\mathsf T}$，形状 $(C_{\\rm in}K^2,C_{\\rm out})=(9,2)$，每一列是一个核拉平；两者相乘得到输出 $\\mathbf Y$，形状 $(4,2)$，数值为 $30/60$、$35/70$、$50/100$、$55/110$，即 4 个位置 × 2 个核。**读图要点**：im2col 的代价是**空间换时间**——窗口重叠部分被重复存储，$\\mathbf X_{\\rm cols}$ 的体积可能是原图的数倍；换来的是把卷积交给高度优化的矩阵乘法库。**容易看错的地方**：$\\mathbf X_{\\rm cols}$ 的行是“窗口”，列是“窗口内的位置”，与原图的行列没有任何对应关系；输出 $\\mathbf Y$ 的 $(4,2)$ 也不是 $(H,W)$，必须再 reshape/transpose 才能还原成 $(N,C_{\\rm out},H_{\\rm out},W_{\\rm out})$。图中数值 30/60 等是**示意**，与图 11-1 的 [[5,6],[6,8]] 不是同一个算例，不要相互对照。

## 7. ReLU 与最大池化

### 7.1 ReLU

$$
\\operatorname{ReLU}(z)=\\max(0,z),\\qquad
\\frac{\\partial\\operatorname{ReLU}(z)}{\\partial z}=
\\begin{cases}1,&z>0\\\\0,&z\\le0.\\end{cases}
$$

前向时保存 mask \`z > 0\`；反向时用 \`delta * mask\`，让负响应的梯度不通过。

### 7.2 最大池化

$2\\times2$ 最大池化把每个不重叠窗口压成一个数：
\`\`\`text
[1 3] → 3
[2 0]
\`\`\`
高宽减半，$(N,8,28,28)\\to(N,8,14,14)$。池化没有可学习参数，但前向时要记录每个窗口最大值的位置；反向时把上游梯度只放回该位置，其余为 0。

平均池化则把梯度平均分给窗口内各位置。

最大池化的取值与反向传播的“只放回最大值位置”，加上 §4.1 的感受野，正好合成下面这张图。

![图 11-6 最大池化与感受野：尺寸减半与视野扩大](images/fig11-06-pool-receptive.png)

> **图 11-6**　左：2×2 最大池化——4×4 输入按彩色框分成四个不重叠窗口，各取最大值得到 2×2 输出 [[3,5],[6,3]]；前向时必须记录每个窗口最大值的位置（indices），反向时上游梯度**只放回该位置、其余填 0**，池化本身没有可学习参数。右：感受野——在 7×7 原图上，第 1 层 3×3 卷积的一个位置只看到 3×3；堆叠第 2 层 3×3 后，一个位置能看到 5×5。**读图要点**：池化只改变分辨率、通道数不变；感受野随层数线性增长（两层 3×3 → 5×5），这正是“浅层看边缘/纹理、深层看形状/语义”的来源。**容易看错的地方**：左图输出中的 3、5、6、3 与输入的对应关系要按**彩色框**找，不要按行列位置直接对齐；右图 5×5 是**理论**感受野，实际有效感受野通常更小，且“层数越深看得越全局”是常见观察而非数学保证。

## 8. 展平与全连接

第二次池化后，每张图有 $16\\times7\\times7=784$ 个数。\`reshape\` 将其变为 $(N,784)$，没有丢数据，只是改变组织方式。

全连接层：
$$
\\mathbf Z=\\mathbf A\\mathbf W+\\mathbf b,
$$
其中 $\\mathbf A:(N,784)$、$\\mathbf W:(784,64)$、$\\mathbf b:(64,)$，输出 $(N,64)$。偏置通过广播加到每一行。再接 $(64,10)$ 的输出层得到 logits。

## 9. 反向传播：卷积层梯度为什么特殊

全连接层中，一个权重只连接一个输入维度和一个输出维度。卷积核却在**所有空间位置重复使用**，所以它的梯度必须累加所有位置的影响：
$$
\\frac{\\partial J}{\\partial K^{(o)}_{c,u,v}}
=
\\sum_{n,i,j}
\\delta^{(o)}_{n,i,j}\\,
X^{(c)}_{n,i+u,j+v}.
$$

im2col 形式下就是
$$
\\nabla_{\\mathbf W_{\\rm flat}}J
=
\\mathbf X_{\\rm cols}^{\\mathsf T}\\,\\boldsymbol\\Delta.
$$

输入像素也可能参与多个重叠窗口，因此输入梯度要把每个窗口的贡献加回去。手写实现中通常用循环遍历窗口并累加到填充后的输入梯度，再去掉 padding 边缘。这与 [10](10-神经网络-前向传播与反向传播.md) 的全连接梯度公式是同一条链式法则，只是多了“权重共享带来的求和”。

反向链路示例：
\`\`\`text
delta = p - q                      # Softmax + 交叉熵
delta = fc2.backward(delta) * mask3
delta = fc1.backward(delta).reshape(pool_shape)
delta = pool2.backward(delta) * mask2
delta = conv2.backward(delta)
delta = pool1.backward(delta) * mask1
conv1.backward(delta)
\`\`\`
\`backward\` 只计算 \`dw/db\` 并把梯度传向前一层；参数更新在优化器步骤中完成。

## 10. 参数数量与初始化

第一层 8 个 $(1,3,3)$ 核，加 8 个偏置：$8\\times9+8=80$ 个参数。
第二层 16 个 $(8,3,3)$ 核，加 16 个偏置：$16\\times72+16=1168$ 个参数。

多通道卷积的参数量随 $C_{\\rm in}C_{\\rm out}K^2$ 增长，与图像尺寸无关，这正是权重共享的收益。

针对 ReLU 的 He 初始化：
$$
K_{u,v}\\sim\\mathcal N\\!\\left(0,\\sqrt{\\frac{2}{C_{\\rm in}K^2}}\\right),\\qquad b=0.
$$

不同核必须随机初始化：若 8 个核完全相同，它们会看到相同输入、产生相同输出并拿到相同梯度，最终仍相同。随机性打破对称，使不同核有机会学到不同模式。

## 11. 典型网络与迁移学习

- **LeNet-5**：早期手写数字网络，卷积+池化的雏形。
- **AlexNet**：更深更宽，ReLU、Dropout、数据增强。
- **VGG**：用堆叠的小卷积核替代大核。
- **GoogLeNet**：多尺度并行模块，Inception。
- **ResNet**：残差连接 $y=\\mathcal F(x)+x$，缓解深层退化。
- **CNN vs Transformer**：CNN 内置局部性先验，ViT 更依赖数据规模或增强，见 [17](17-注意力机制与视觉Transformer.md)。

**迁移学习**：在 ImageNet 等大数据上预训练，再替换/微调最后分类头。遥感任务数据往往较小，微调预训练网络是常用基线；但自然图像与遥感影像在视角、波段和尺度上差异大，应通过验证集判断是否微调全部层。

## 12. 与课程作业的联系

- MNIST CNN 小作业直接对应本章第 1、3–9 节，见 [19](19-遥感与小作业综合实践.md)。
- SAT-6 的共享 CNN 分支处理 $28\\times28\\times4$ 的四通道影像，融合两个分支的 embedding 做同类判别。
- Koch 论文用 105×105 输入和有效卷积，课程版缩放到 28×28 或 32×32；尺寸变化会同时改变卷积布局、参数量和耗时，不能视为单因素对照。
- 大作业任务 4 的普通分类 CNN 用四层卷积+分类头；ViT 扩展用卷积入口改善小图上的优化，见 [17](17-注意力机制与视觉Transformer.md)。

## 13. 常见误区

1. **把通道数当作图像尺寸**。$(N,8,28,28)$ 是 8 张 28×28 特征图。
2. **认为卷积核一定检测横线**。滤波器含义依赖训练结果，不能预先指定。
3. **认为池化会学习参数**。最大池化只记录最大值位置，没有 $w,b$。
4. **认为补零与内部位置等价**。边缘窗口的补零位置不携带真实信息。
5. **认为准确率高意味着损失为 0**。准确率只看第一名，交叉熵还关心正确类的概率大小。
6. **认为训练损失每个 batch 都下降**。batch 噪声与学习率会让它波动。

## 14. 小结

CNN 用局部连接、权重共享和层次化特征学习替代人工设计邻域算子。卷积可通过 im2col 化为矩阵乘法，反向传播则把共享权重的梯度在所有位置累加。下一章讨论如何让这些网络稳定训练：[深度学习训练：优化、正则与归一化](12-深度学习训练-优化正则与归一化.md)。
`,excerpt:" 卷积神经网络：从矩阵到特征学习 卷积神经网络（CNN）把“局部邻域加权求和”变成可学习的算子。对遥感学习者，最自然的类比是：卷积核像一个在栅格上滑动的邻域算子，特征图像一个响应栅格；不同的是，传统邻域算子的权重由人指定，CNN 的权重由标签和梯度自动学习。 1. 一条贯穿全章的"},{id:"12-深度学习训练-优化正则与归一化",num:12,h1:"深度学习训练：优化、正则与归一化",title:"深度学习训练：优化、正则与归一化",content:`# 深度学习训练：优化、正则与归一化

> 有了网络结构和损失函数，还不一定能训练出好模型。深度学习的大量经验知识集中在“怎样让优化稳定、怎样抑制过拟合、怎样判断该停了”。这一章把这些技巧放到同一条时间线上：数据进去之前、每个 batch 之中、训练过程之中、训练结束之后。

## 1. 优化器：从 SGD 到 AdamW

### 1.1 SGD 与动量

小批量 SGD 的更新为
$$
\\theta_{t+1}=\\theta_t-\\eta\\nabla_\\theta J_B(\\theta_t),
$$
其中 $J_B$ 是当前 batch 的平均损失。梯度是真实梯度的带噪声估计；batch 越大，估计越平滑，但单步计算更贵。

动量版本：
$$
\\mathbf v_t=\\mu\\mathbf v_{t-1}+\\nabla J_B(\\theta_t),\\qquad
\\theta_{t+1}=\\theta_t-\\eta\\mathbf v_t.
$$

$\\mu$ 常取 0.9。它在稳定方向上累积速度，在来回震荡方向上抵消。课程任务 1–4 使用动量从 0.5 线性升到 0.9；MNIST NumPy 小作业也使用动量。

### 1.2 Adam 与 AdamW

Adam 为每个参数维护一阶矩与二阶矩的滑动平均：
$$
\\mathbf m_t=\\beta_1\\mathbf m_{t-1}+(1-\\beta_1)\\mathbf g_t,
\\qquad
\\mathbf v_t=\\beta_2\\mathbf v_{t-1}+(1-\\beta_2)\\mathbf g_t^2,
$$
偏差校正后
$$
\\theta_{t+1}=\\theta_t-\\eta\\frac{\\hat{\\mathbf m}_t}{\\sqrt{\\hat{\\mathbf v}_t}+\\epsilon}.
$$

直观上，梯度方向一致时大步走，梯度噪声大时小步走。常用于快速得到基线，但在某些任务上泛化不如调好的 SGD。

AdamW 把权重衰减与自适应梯度更新解耦：
$$
\\theta_{t+1}=(1-\\eta\\lambda)\\theta_t-\\eta\\frac{\\hat{\\mathbf m}_t}{\\sqrt{\\hat{\\mathbf v}_t}+\\epsilon}.
$$

普通 Adam 中把 L2 项加进梯度后，会被自适应缩放“扭曲”，衰减效果依赖梯度历史；AdamW 更接近真正的 L2 正则。课程 ViT 扩展中的 AdamW 组合同时改变了优化器、学习率、预热和余弦调度及其权重衰减，因此只能解释为**一整套训练方案**的对照，不能单独归因于优化器。

三种优化器在同一个“狭长山谷”损失面上的轨迹画在下面，差别只在步长怎么定。

![图 12-1 三种优化器在同一个「狭长山谷」上的轨迹](images/fig12-01-optimizers.png)

> **图 12-1**　三个面板是同一张等高线图（横轴 $w_1$、纵轴 $w_2$），方形是起点、星号是极小点。左：SGD 只看当前梯度，前段在山谷底缓慢横移、遇到陡坡后一步跨出很远的距离。中：动量累积历史方向，轨迹在两个方向之间来回穿越山谷，呈明显的锯齿振荡。右：Adam 为每个参数自适应步长，轨迹几乎沿直线直达极小点。**读图要点**：对比的核心是“**步长由什么决定**”——SGD 用全局固定学习率，动量用历史梯度之和，Adam 用逐参数的二阶矩估计。**容易看错的地方**：不要把中图的“振荡”读成“动量更差”，它正是动量在抵消横向分量、累积纵向分量的表现；右图的“直线”也不代表 Adam 一定泛化更好，本章 §12 的误区 1 已说明调好的 SGD 常有更好泛化。三幅图的起点与终点相同，仅为便于对照，不构成收敛速度的定量比较。

## 2. 学习率与调度

学习率 $\\eta$ 是最重要的超参数之一：

- 过大：损失震荡或发散；
- 过小：收敛慢，可能停在平坦区；
- 合适值依赖网络、batch、损失尺度与初始化。

常见调度：

1. **阶梯衰减**：每隔若干轮乘以 $\\gamma$，如课程中每轮乘 0.99。
2. **余弦衰减**：从峰值平滑降到接近 0，常配预热。
3. **预热（warmup）**：前几轮从小学习率升到峰值，避免训练初期梯度不稳定，ViT 常用。
4. **基于验证的衰减**：验证指标停滞时降低学习率。

课程任务 1–4 的 SGD 初始学习率多为 0.01 或 0.05，每轮乘 0.99；ViT 的 AdamW 方案峰值 $3\\times10^{-4}$、5 轮预热、余弦衰减。跨模型比较时，这些设置必须一起记录。

## 3. 权重衰减与 L2 正则

在损失中加参数范数惩罚：
$$
J(\\theta)=\\frac1B\\sum_{i=1}^B\\ell_i(\\theta)+\\lambda\\|\\theta\\|_2^2.
$$

它偏好更小的权重，降低了模型对输入微小扰动的敏感性。任务 4 比较了 \`weight_decay=1e-4\` 与 \`5e-4\`：验证和测试交叉熵一致下降，但 Top-1 准确率的变化随种子而变。这说明**交叉熵**和**准确率**回答的是不同问题，见 [18](18-实验设计与统计推断.md)。

注意：某些框架把正则写成 $\\frac{\\lambda}{2}\\|W\\|^2$，因此同一数字在不同框架中的实际惩罚可能差一倍。比较配置前要核对定义。

权重衰减与后面两节的 Dropout、BN 属于同一类手段——都是“让模型别太依赖个别参数”，下图把三者并排对照。

![图 12-3 三种正则化手段：Dropout、批量归一化、权重衰减](images/fig12-03-regularization.png)

> **图 12-3**　左：Dropout（$p=0.5$）——训练时随机把一部分单元置空（虚线圈），被丢的单元本轮不参与前向、也不接收梯度；推理时全部启用。作用是阻止单元之间过度“共适应”，相当于训练无数个子网络再平均。中：批量归一化——把每层输入拉回标准分布，BN 前激活值均值约 3.0、标准差约 2.2（红），BN 后均值 0、标准差 1（蓝），再乘可学习的 $\\gamma$ 并加 $\\beta$。右：权重衰减——L2 的惩罚项 $\\lambda\\|\\mathbf w\\|_2^2$ 是抛物线（处处可导），L1 的 $\\lambda\\|\\mathbf w\\|_1$ 是带尖角的折线，在 $w=0$ 处不可导，因此 L1 优化时更容易把权重压到恰好 0。**读图要点**：三者作用层面不同——Dropout 改的是**网络结构**（随机），BN 改的是**激活分布**（可学习 $\\gamma,\\beta$），权重衰减改的是**目标函数**（无额外参数）。**容易看错的地方**：左图“训练时被丢的单元”在推理时**并不缺席**，只是不再随机丢弃；中图的 BN 统计量在推理时用的是训练期累积的移动平均，而不是当前 batch 的均值；右图底部提醒的实现口径差异（$\\lambda/2\\cdot\\|\\mathbf W\\|^2$ 与 $\\lambda\\cdot\\|\\mathbf W\\|^2$ 可能相差 2 倍）在跨框架对比时必须核对。

## 4. Dropout

训练时以概率 $p$ 随机把某些神经元输出置 0，并按 $1/(1-p)$ 缩放保留的激活（inverted dropout）：
$$
\\tilde a_j=\\frac{\\xi_j}{1-p}a_j,\\qquad \\xi_j\\sim\\mathrm{Bernoulli}(1-p).
$$

推理时不丢弃，直接前向。直觉：网络不能依赖某几个特定神经元，从而学到更冗余、更稳健的表示。Dropout 在卷积层上效果通常不如在全连接层明显，因为卷积通道本身已有共享与冗余。

## 5. 批量归一化 BN

一个 batch 内，对每个通道的激活做标准化：
$$
\\hat x^{(c)}=\\frac{x^{(c)}-\\mu_B^{(c)}}{\\sqrt{\\sigma_B^{2(c)}+\\epsilon}},
\\qquad
y^{(c)}=\\gamma^{(c)}\\hat x^{(c)}+\\beta^{(c)}.
$$

- $\\mu_B,\\sigma_B^2$ 是当前 batch 的统计量；
- $\\gamma,\\beta$ 是可学习的缩放和平移参数；
- 训练时用 batch 统计，推理时用训练过程累积的移动平均；
- 通常插在线性/卷积层之后、激活函数之前。

BN 的作用 include：缓解内部协变量偏移、允许更大学习率、轻微正则化。它在 batch 很小时统计不稳定；有些任务改用 LayerNorm 或 GroupNorm。小作业 SAT-6 的 CNN 使用 BN+ReLU+MaxPool，见 [19](19-遥感与小作业综合实践.md)。

## 6. 数据增强

数据增强在不增加人工标签的前提下扩充训练多样性。遥感与字符识别常用：

- **几何变换**：平移、旋转、翻转、缩放、仿射；
- **Photometric 变换**：亮度/对比度扰动、噪声、波段扰动；
- **裁剪与遮挡**：随机裁剪、Cutout；
- **课程特定**：Koch 论文对 Omniglot 图像做仿射副本；课程 ViT 扩展对 28×28 训练图做每轴至多 1 像素平移；任务 3 的困难样本挖掘属于**采样策略**，不是图像增强。

增强要注意：

1. 只在训练集使用，验证/测试保持原始分布；
2. 变换必须保持标签语义，例如数字 6 上下翻转后不再是 6；
3. 增强会改变每轮有效样本数与耗时，比较时要同时报告预算；
4. 增强带来的收益可能来自“更多样本”而非“多样性”，需要设置等预算对照。

课程任务 2 的 30k 基础对 + 两份仿射副本与 90k 无增强每轮都是 90k 对，但测试表现与耗时不同，说明样本组合与预处理成本都需考虑。

### 6.1 测试时增强（TTA）

上面说的增强都是**训练时**用的：它改变的是模型看到的训练分布，从而改变学到的参数。**测试时增强（Test-Time Augmentation，TTA）**做的是另一件事——模型已经训练完、参数完全冻结，推理时对**同一张待预测图**做若干次轻微增强（如 $\\pm1$ 像素平移、轻微旋转、水平翻转），分别前向得到预测，再把这些预测**平均（概率取均值）或投票**得到最终结果。

它与训练增强的区别必须说清：TTA 只发生在**推理阶段**，不产生任何梯度、**不改变模型参数**；它也不会让模型"学到"新东西，收益来自"平均掉单次预测的偶然误差"，属于一种集成。训练增强扩充的是**样本多样性**，TTA 扩充的是**单次推理的视图数量**。

代价是明确的：**推理时间成倍增加**。做 $T$ 次增强就要做 $T$ 次前向，推理成本约为原来的 $T$ 倍（$T=4$ 或 $8$ 是常见取值）。在有实时性要求的场景（在线服务、批量处理海量影像）这笔开销必须计入预算，不能只看准确率提升。

还有一个规范要求：**报告时必须与主口径分开标注**。TTA 改变了推理协议，因此"不加 TTA 的单次推理结果"与"加 TTA 的结果"是两个不同口径，不能混在一张表里比较，也不能只在正文中含糊地说"我们做了增强"。正确做法是主结果按**无 TTA 的标准协议**报告，把 TTA 作为单独一行或单独一列，并注明增强方式与次数 $T$；与他人结果对照时，也要确认对方的口径是否包含 TTA——否则对比不公平。

顺带一提，TTA 用到的变换必须与训练增强**保持标签语义一致**（例如数字 6 上下翻转后不再是 6），这条约束与 §6 的第 2 条完全相同。

## 7. 梯度消失与爆炸

链式法则把多层导数相乘：

- 若每层导数平均小于 1，梯度指数衰减，浅层几乎学不到；
- 若大于 1，梯度指数增长，参数更新失控。

缓解手段：

- 合适的激活函数（ReLU 族）与初始化（He/Xavier）；
- BN/LayerNorm 稳定激活分布；
- 残差连接 $\\mathbf y=\\mathcal F(\\mathbf x)+\\mathbf x$ 提供梯度直通路径；
- 梯度裁剪：若 $\\|\\mathbf g\\|>\\tau$，令 $\\mathbf g\\leftarrow \\tau\\mathbf g/\\|\\mathbf g\\|$；
- 混合精度训练时监控溢出。

## 8. 早停与选模

训练过程中记录验证指标。若最佳验证正确数连续 $P$ 轮没有刷新，就停止训练并保留最佳检查点：
$$
\\text{若}\\quad \\max_{t-P\\le s<t} \\mathrm{Val}(s)=\\mathrm{Val}(t-P),\\quad\\text{停止}.
$$

课程任务 1–4 常用耐心 20 轮。 early stopping 同时限制过拟合与算力消耗。注意：

- 选模使用验证集，测试集只用于最终报告；
- 记录“最佳轮”和“实际停止轮”，两者不同；
- 不同配置的最佳轮可能差异很大，比较耗时时要同时给出到达最佳轮的累计时间和训练总时间。

课程任务 2 中，训练损失继续下降而验证准确率回落，是典型过拟合迹象；使用验证最优权重可保留峰值判定能力。

过拟合长什么样、看到曲线后该怎么处理，下图把“曲线 + 诊断对照表”放在一起。

![图 12-2 过拟合长什么样，以及怎么读训练曲线](images/fig12-02-overfit-earlystop.png)

> **图 12-2**　左：训练损失（蓝）一路下降，验证损失（红）先降后升，绿虚线标出验证最低点 epoch 18，其右侧阴影即过拟合区（训练还在降、验证已回升）。右：四种曲线形态的诊断对照——验证损失上升而训练损失下降 → 过拟合（早停/权重衰减/Dropout/数据增强）；训练与验证都高且几乎贴在一起 → 欠拟合（增容量/训练更久/降正则）；训练损失剧烈震荡 → 学习率过大或 batch 太小；损失变成 NaN 或突然爆炸 → 梯度爆炸/数值溢出（裁剪梯度、检查 softmax）。**读图要点**：早停保留的是**验证指标最好那一轮的权重**，而不是最后一轮的权重，这是最便宜也最有效的正则手段之一。**容易看错的地方**：左图绿点 epoch 18 是“最佳轮”，而实际停止轮往往更晚（耐心值未耗尽），报告时两者必须分开写；右图“训练与验证都高且贴合”容易被误判成过拟合，它其实是欠拟合——判断依据是**两者的差距**而不是绝对高度。

## 9. 训练中的记录与诊断

一个 batch 的理想流程：

\`\`\`text
读取 batch → 前向 → 损失 → 反向求梯度 → 优化器更新 → 记录日志
\`\`\`

建议记录：

| 类别 | 内容 |
| --- | --- |
| 配置 | 学习率、调度、batch、种子、设备、精度、权重衰减 |
| 损失 | 训练损失、验证损失（注意不同损失的尺度） |
| 指标 | 验证/测试准确率、F1、AUC，按任务选择 |
| 成本 | 每轮耗时、累计耗时、显存峰值、吞吐量 |
| 诊断 | BN 统计、梯度范数、活跃样本比例、挖掘命中率 |

课程任务 3 的 \`train_probe_active_triplet_fraction\` 与挖掘命中率就是诊断字段：前者衡量训练三元组仍有多少违反间隔，后者衡量候选负例被找到的比例。它们与 one-shot 准确率回答不同问题，见 [16](16-单样本学习与Omniglot实验体系.md)。

### 9.1 数值精度与损失函数

课程部分 CUDA 实验用 FP16 混合精度训练，但归一化、距离、损失与评估用 FP32。PyTorch 的 \`CrossEntropyLoss\` 期望**未归一化的 logits**，内部用 log-sum-exp 保证数值稳定；不要先做 Softmax 再传入，见 [07](07-线性模型-回归-logistic与softmax.md)。

## 10. 超参数搜索

常用策略：

1. **网格搜索**：逐项组合，适合少量参数和小网格；
2. **随机搜索**：对高维空间通常比网格更高效；
3. **贝叶斯优化**：用已有结果决定下次尝试，成本更高；
4. **手工受控对照**：固定其它条件，一次只改一项，适合科研分析。

课程实验采用第四种：固定种子、划分、batch 与训练预算，比较间隔 $m$、配对规模、采样策略、权重衰减等。报告时要写清“固定了什么、改了什么、用什么指标选、在哪个测试集报告”，见 [18](18-实验设计与统计推断.md)。

## 11. 与作业相关的完整时间线

\`\`\`text
数据划分与统计（只用训练集拟合预处理）
  → 数据增强策略确定（训练专用）
  → 初始化与优化器/调度确定
  → 每轮：训练 batch 循环 + 验证评估
  → 记录最佳轮、早停
  → 独立测试评估
  → 训练曲线、逐题统计、消融对照
  → 形成结论（限定在所用种子/协议内）
\`\`\`

## 12. 常见误区

1. **认为 Adam 一定优于 SGD**。在图像任务上，调好的 SGD+动量常有更好泛化；课程 ViT 的 AdamW 组合反而低于 SGD 方案。
2. **把权重衰减和 L2 正则系数视为跨框架相同**。要核对是否含 $\\frac12$。
3. **在验证/测试集上做数据增强**。增强只能用于训练。
4. **只看最终轮结果**。应使用验证选中的最佳检查点，并报告最佳轮与停止轮。
5. **把 BN 推理时的均值当成当前 batch 均值**。这会造成训练/推理不一致。
6. **认为交叉熵下降必然带来 Top-1 上升**。两者衡量的事件不同。

## 13. 小结

优化器决定参数怎么走，学习率调度决定步长怎么变，正则化与增强限制过拟合，BN 稳定激活分布，早停与检查点选择把训练停在验证峰值。下一章简要扩展到序列与生成模型：[循环神经网络与生成对抗网络](13-循环神经网络与生成对抗网络.md)。
`,excerpt:" 深度学习训练：优化、正则与归一化 有了网络结构和损失函数，还不一定能训练出好模型。深度学习的大量经验知识集中在“怎样让优化稳定、怎样抑制过拟合、怎样判断该停了”。这一章把这些技巧放到同一条时间线上：数据进去之前、每个 batch 之中、训练过程之中、训练结束之后。 1. 优化器"},{id:"13-循环神经网络与生成对抗网络",num:13,h1:"第 13 章　循环神经网络与生成对抗网络",title:"循环神经网络与生成对抗网络",content:`# 第 13 章　循环神经网络与生成对抗网络

> 本章把"参数沿时间共享"的循环神经网络（RNN）和"两个网络相互博弈"的生成对抗网络（GAN）放在一起讲：前者处理**前后有关联的序列**，后者学习**生成服从某种分布的数据**。先修：[第 10 章](10-神经网络-前向传播与反向传播.md)（反向传播）、[第 11 章](11-卷积神经网络-从矩阵到特征学习.md)（卷积特征）、[第 12 章](12-深度学习训练-优化正则与归一化.md)（训练与正则）。读完应能说清 RNN 为什么要沿时间展开、BPTT 的梯度为何容易出事、LSTM/GRU 的门在"管"什么、GAN 的极小极大目标与训练难点，以及 GAN 与扩散模型在概念上的差别。

## 1. 为什么需要这一章

前面处理的图像默认"一张图一个样本，样本之间无关"。但课堂 PPT 第 16 章开场给了一个反例：一句话要逐字理解——

> "又塞车了，好堵啊！估计 15 分钟后我才能到。如果你到了，我还没到，你就等着吧。"

同一句话里"你""我""到"的含义依赖前文，语序一变意思就变。把这句话翻成英文时，PPT 给出的是逐段对应的翻译（"then please wait for me" / "then I'll breakup with you, just you wait"），说明**序列模型必须保留顺序信息**，而不能像处理图像那样打乱样本顺序。

遥感里也有天然序列：同一块地一年中多期的植被指数（NDVI/EVI）、作物物候观测、连续帧视频。把每一期当独立样本会丢掉"上一期影响下一期"的关键信息。这就是 RNN 的动机：让模型带一个**隐状态** $\\mathbf h_t$ 传递过去的信息。GAN 则回应另一个问题：前面模型都是"给输入、判标签或回归"，而有时我们希望**生成**新样本——超分辨率图像、地物纹理、补齐缺失影像；GAN 通过对抗训练让生成器产出越来越像真的数据。

## 2. 序列建模与 RNN 的计算图

### 2.1 从独立样本到条件依赖

第 10 章的多层感知机对每个样本独立计算：$\\mathbf a = \\sigma(\\mathbf W\\mathbf x+\\mathbf b)$。序列任务的第 $t$ 步输入 $\\mathbf x_t$ 时，模型还应"记得"此前 $1,\\dots,t-1$ 步的信息。做法是把这部分记忆压缩成一个固定长度的向量 $\\mathbf h_t\\in\\mathbb R^{d_h}$，称为**隐状态**（hidden state）。

### 2.2 RNN 的前向：同一组参数沿时间复用

$$
\\mathbf h_t=\\phi\\big(\\mathbf W_{xh}\\mathbf x_t+\\mathbf W_{hh}\\mathbf h_{t-1}+\\mathbf b_h\\big),
\\qquad
\\mathbf y_t=\\mathbf W_{hy}\\mathbf h_t+\\mathbf b_y ,
$$

其中 $\\mathbf W_{xh}\\in\\mathbb R^{d_h\\times d_x}$、$\\mathbf W_{hh}\\in\\mathbb R^{d_h\\times d_h}$、$\\mathbf W_{hy}\\in\\mathbb R^{d_o\\times d_h}$，$\\phi$ 通常为 $\\tanh$ 或 ReLU。**所有时间步共用同一组 $(\\mathbf W_{xh},\\mathbf W_{hh},\\mathbf W_{hy},\\mathbf b_h,\\mathbf b_y)$**——这是 RNN 与"把 $T$ 个全连接层串起来"的根本区别：参数数量不随序列长度增长。

第一步需要初值，常取 $\\mathbf h_0=\\mathbf 0$。整条序列的损失是各步损失之和（或平均）：

$$
L=\\sum_{t=1}^{T} L_t(\\mathbf y_t,\\, y_t) .
$$

### 2.3 展开的计算图与 BPTT

把上式对 $t=1,\\dots,T$ 画出来，就得到 RNN 的**展开计算图**：一条链，节点是 $\\mathbf h_t$，横向箭头是 $\\mathbf W_{hh}$，每个节点向下连到输出 $\\mathbf y_t$。图上出现了 $T$ 份参数副本，但它们在数值上完全相同。

反向传播沿这条链从 $t=T$ 倒着走，称为 **BPTT（Backpropagation Through Time，随时间反向传播）**。对某一步参数的梯度包含所有后续时刻的贡献：

$$
\\frac{\\partial L}{\\partial \\theta}
=
\\sum_{t=1}^{T}\\sum_{s\\ge t}\\frac{\\partial L_s}{\\partial \\theta}.
$$

关键的困难藏在跨时间因子里。按列向量、分母布局的约定，

$$
\\frac{\\partial \\mathbf h_t}{\\partial \\mathbf h_{t-1}}
=
\\mathbf W_{hh}^{\\mathsf T}\\,\\mathrm{diag}\\big(\\phi'(\\mathbf z_t)\\big),
\\qquad
\\mathbf z_t=\\mathbf W_{xh}\\mathbf x_t+\\mathbf W_{hh}\\mathbf h_{t-1}+\\mathbf b_h .
$$

于是 $L_s$ 对 $\\mathbf h_t$ 的影响要乘上一长串雅可比矩阵的乘积：

$$
\\frac{\\partial \\mathbf h_s}{\\partial \\mathbf h_t}
=
\\prod_{k=t+1}^{s}
\\mathbf W_{hh}^{\\mathsf T}\\,\\mathrm{diag}\\big(\\phi'(\\mathbf z_k)\\big).
$$

这正是第 10 章"深层网络梯度消失/爆炸"在时间维度上的重演，而且乘积长度等于时间跨度。

把展开计算图与 LSTM 的门控结构并排画出来，就能看出 LSTM 到底"改"了什么。

![图 13-1 循环神经网络：时间展开与门控机制](images/fig13-01-rnn-lstm.png)

> **图 13-1**　左：RNN 沿时间展开——4 个时刻各有一个隐状态 $\\mathbf h_t$，底部是各时刻输入 $\\mathbf x_t$，红色横箭头表示隐状态沿时间传递；公式 $\\mathbf h_t=\\tanh(\\mathbf W\\mathbf h_{t-1}+\\mathbf U\\mathbf x_t+\\mathbf b)$，且 4 个时刻用的是**同一套** $\\mathbf W,\\mathbf U,\\mathbf b$。右：LSTM——遗忘门 $\\mathbf f_t$ 决定细胞状态丢弃多少旧信息、输入门 $\\mathbf i_t$ 决定写入多少新信息、输出门 $\\mathbf o_t$ 决定暴露多少给隐状态，三个门都输出 $0\\sim1$ 的权重（sigmoid），与状态逐元素相乘即"按比例放行"；细胞状态像一条"传送带"，信息可以几乎无损地沿时间传下去，更新式为 $\\mathbf c_t=\\mathbf f_t\\odot\\mathbf c_{t-1}+\\mathbf i_t\\odot\\tilde{\\mathbf c}_t$、$\\mathbf h_t=\\mathbf o_t\\odot\\tanh(\\mathbf c_t)$。**读图要点**：BPTT 就是把左图这条链**反过来**求导；LSTM 缓解梯度消失靠的是 $\\mathbf c_t$ 的**加法**更新，而不是门"凭空制造信息"。**容易看错的地方**：左图 4 个时刻的参数是**同一份**（图上刻意重复标注以示复用），不是 4 套；右图三个门的作用对象各不相同——遗忘门作用于 $\\mathbf c_{t-1}$、输入门作用于候选 $\\tilde{\\mathbf c}_t$、输出门作用于 $\\tanh(\\mathbf c_t)$，不要把"门"理解成三个串联的开关。

### 2.4 一个小例子：形状追踪

设词表大小 $d_x=50$，隐状态 $d_h=64$，输出类别 $d_o=10$，序列长度 $T=20$。则

- $\\mathbf W_{xh}$：$64\\times 50$，$\\mathbf W_{hh}$：$64\\times 64$，$\\mathbf W_{hy}$：$10\\times 64$；
- 参数总数约 $64\\!\\times\\!50+64\\!\\times\\!64+10\\!\\times\\!64+64+10=8962$，**与 $T=20$ 无关**；
- 前向依次产生 $\\mathbf h_1,\\dots,\\mathbf h_{20}$，每个 $64$ 维；BPTT 要穿过 $19$ 次 $\\partial\\mathbf h_t/\\partial\\mathbf h_{t-1}$。

这个追踪说明：序列长了，参数没变多，但反向路径变长了。

## 3. 梯度消失/爆炸与门控机制

### 3.1 为什么梯度会失控

上面连乘的每一项都含同一个矩阵 $\\mathbf W_{hh}^{\\mathsf T}$ 和一个对角激活导数。粗略地看，若这些因子的谱半径长期小于 1，远距离梯度指数衰减（**梯度消失**），模型学不到"很久以前的那件事"；若长期大于 1，梯度指数放大（**梯度爆炸**），训练数值溢出。第 12 章讲的梯度裁剪是应对爆炸的常用工程手段；消失问题则催生了门控结构。

> 严谨说法：上面的谱半径分析是直观解释，不是对所有非线性、所有数据都成立的定理；实际梯度还依赖输入和激活导数在每个时刻的取值。

### 3.2 LSTM：三门与细胞状态

长短期记忆网络（LSTM，Hochreiter & Schmidhuber, 1997）在隐状态之外增加一条**细胞状态** $\\mathbf c_t$，用三个门控制信息的写入、遗忘和读出。把 $\\mathbf h_{t-1}$ 与 $\\mathbf x_t$ 拼接记为 $[\\mathbf h_{t-1};\\mathbf x_t]$：

$$
\\mathbf f_t=\\sigma\\big(\\mathbf W_f[\\mathbf h_{t-1};\\mathbf x_t]+\\mathbf b_f\\big)
\\quad\\text{（遗忘门）},
$$

$$
\\mathbf i_t=\\sigma\\big(\\mathbf W_i[\\mathbf h_{t-1};\\mathbf x_t]+\\mathbf b_i\\big),
\\qquad
\\tilde{\\mathbf c}_t=\\tanh\\big(\\mathbf W_c[\\mathbf h_{t-1};\\mathbf x_t]+\\mathbf b_c\\big)
\\quad\\text{（候选写入）},
$$

$$
\\mathbf c_t=\\mathbf f_t\\odot\\mathbf c_{t-1}+\\mathbf i_t\\odot\\tilde{\\mathbf c}_t,
$$

$$
\\mathbf o_t=\\sigma\\big(\\mathbf W_o[\\mathbf h_{t-1};\\mathbf x_t]+\\mathbf b_o\\big)
\\quad\\text{（输出门）},
\\qquad
\\mathbf h_t=\\mathbf o_t\\odot\\tanh(\\mathbf c_t).
$$

直觉：遗忘门决定旧记忆 $\\mathbf c_{t-1}$ 保留多少，输入门决定新候选 $\\tilde{\\mathbf c}_t$ 写入多少，输出门决定细胞状态中哪部分暴露给外部作为 $\\mathbf h_t$。关键在于 $\\mathbf c_t$ 的更新是**加法**而非覆盖：当 $\\mathbf f_t\\approx 1,\\mathbf i_t\\approx 0$ 时，$\\mathbf c_t\\approx\\mathbf c_{t-1}$，梯度可以沿这条"近乎直通"的路径跨越很多时间步。这就是 LSTM 缓解梯度消失的机制，而不是"门能凭空制造信息"。

### 3.3 GRU：两门与更紧凑的结构

门控循环单元（GRU，Cho 等, 2014）把细胞状态与隐状态合并，用两个门：

$$
\\mathbf z_t=\\sigma\\big(\\mathbf W_z[\\mathbf h_{t-1};\\mathbf x_t]+\\mathbf b_z\\big)
\\quad\\text{（更新门）},
\\qquad
\\mathbf r_t=\\sigma\\big(\\mathbf W_r[\\mathbf h_{t-1};\\mathbf x_t]+\\mathbf b_r\\big)
\\quad\\text{（重置门）},
$$

$$
\\tilde{\\mathbf h}_t=\\tanh\\big(\\mathbf W_h[\\mathbf r_t\\odot\\mathbf h_{t-1};\\mathbf x_t]+\\mathbf b_h\\big),
$$

$$
\\mathbf h_t=(1-\\mathbf z_t)\\odot\\mathbf h_{t-1}+\\mathbf z_t\\odot\\tilde{\\mathbf h}_t .
$$

更新门 $\\mathbf z_t$ 决定"保留旧状态"与"写入新候选"的比例，重置门 $\\mathbf r_t$ 决定计算候选时旧状态参与多少。GRU 通常参数更少、计算更快；在很多任务上表现与 LSTM 接近，但"哪个更好"依赖具体数据与调参，没有普适结论。

### 3.4 双向与深层（点到为止）

**双向 RNN** 同时跑正、反两条链并拼接两个方向的 $\\mathbf h_t$，适合整段已知的离线任务，不适合逐个预测的在线场景；**深层 RNN** 则是多层堆叠。教材第 16 章还含序列标注、CTC、序列到序列，可从 [第 20 章](20-学习方法与资源索引.md) 按需选读。

## 4. 生成对抗网络

### 4.1 生成模型在做什么

判别模型学 $p(y\\mid\\mathbf x)$ 或直接学决策边界；**生成模型**希望学出数据的分布 $p_{\\rm data}$，从而采样出"像真的"新样本。传统做法要先设定分布形式再估计参数；GAN 用一个神经网络 $G$ 把简单噪声 $\\mathbf z\\sim p_{\\mathbf z}$（如标准正态）映射成样本 $G(\\mathbf z)$，让这个映射隐式地定义生成分布 $p_g$。

### 4.2 极小极大目标

GAN 同时训练两个网络：生成器 $G$ 和判别器 $D$。$D(\\mathbf x)$ 输出"$\\mathbf x$ 来自真实数据而非 $G$ 的概率"。原始目标是

$$
\\min_{G}\\max_{D}\\,V(D,G)
=
\\mathbb E_{\\mathbf x\\sim p_{\\rm data}}\\big[\\log D(\\mathbf x)\\big]
+
\\mathbb E_{\\mathbf z\\sim p_{\\mathbf z}}\\big[\\log\\big(1-D(G(\\mathbf z))\\big)\\big].
$$

读法：固定 $G$ 时，$D$ 希望把真实样本判 1、把生成样本判 0，即最大化 $V$；固定 $D$ 时，$G$ 希望 $D(G(\\mathbf z))$ 尽量接近 1，即使 $V$ 的第二项变大，即最小化 $V$。这是**极小极大博弈**，不是普通的单一损失最小化。

实现中，生成器常用等价的**非饱和损失** $-\\mathbb E_{\\mathbf z}[\\log D(G(\\mathbf z))]$：它在 $D(G(\\mathbf z))$ 很小时梯度更大，缓解早期梯度过小。

### 4.3 最优判别器与全局均衡

对固定的 $G$（及对应 $p_g$），最优判别器有闭式解：

$$
D^*(\\mathbf x)=\\frac{p_{\\rm data}(\\mathbf x)}{p_{\\rm data}(\\mathbf x)+p_g(\\mathbf x)} .
$$

代入后目标变为

$$
V(G,D^*)=2\\,D_{\\rm JS}(p_{\\rm data}\\,\\|\\,p_g)-2\\log 2 ,
$$

其中 $D_{\\rm JS}$ 是 Jensen–Shannon 散度。于是理论上全局最优在 $p_g=p_{\\rm data}$ 处取得，此时 $D^*(\\mathbf x)\\equiv \\tfrac12$，目标值 $-\\log 4$。这给出重要直觉：**练得好的判别器应当"分不出真假"**。

### 4.4 训练交替

一次迭代大致是：

1. 采样一批真实 $\\mathbf x$ 和一批噪声 $\\mathbf z$；
2. 更新 $D$ 若干步：最大化 $\\log D(\\mathbf x)+\\log(1-D(G(\\mathbf z)))$；
3. 更新 $G$ 一步：最小化 $-\\log D(G(\\mathbf z))$；
4. 重复，直到 $D$ 的输出稳定在约 $0.5$。

之所以要交替而不是同时朝一个方向走，是因为两个网络的目标相反；同时更新容易出现"你追我赶"的振荡。教材第 17 章把训练拆成目标函数、训练算法、理论分析三节，可按这个顺序回看。

### 4.5 模式坍塌与训练不稳定

- **模式坍塌（mode collapse）**：生成器只覆盖真实分布的少数几个模式。经典例子是 MNIST 上只产出数字"0"，却能让判别器难以分辨，因为判别器只被训练"分真假"，不会直接惩罚"覆盖不全"。
- **训练不稳定**：理论上双方策略集无限时才有唯一均衡；实际用神经网络参数化后，均衡不一定存在，标准梯度下降未必收敛到它。
- **判别器过强**：$D$ 太快学会区分，$G$ 的梯度接近 0（梯度消失）；**判别器过弱**：欠拟合的 $D$ 只盯着真实分布的一小块，$G$ 得不到全面信号。
- 常见缓解手段包括标签平滑、经验回放、TTUR（两时间尺度更新）、WGAN 等；它们改善稳定性，但并不"保证"消除模式坍塌——这仍是开放问题。

## 5. GAN 与扩散模型：概念对照

PPT 第 17 章专门列了"GAN vs. 扩散模型"。这里只做概念对照，不下绝对优劣的结论。

### 5.1 扩散模型的前向与反向

扩散模型（DDPM，Ho 等, 2020）定义一条**固定的加噪链**：

$$
q(\\mathbf x_t\\mid\\mathbf x_{t-1})
=
\\mathcal N\\big(\\sqrt{1-\\beta_t}\\,\\mathbf x_{t-1},\\ \\beta_t\\mathbf I\\big).
$$

记 $\\alpha_t=1-\\beta_t$，$\\bar\\alpha_t=\\prod_{s=1}^{t}\\alpha_s$，利用高斯的可加性可直接跳到任意 $t$：

$$
\\mathbf x_t=\\sqrt{\\bar\\alpha_t}\\,\\mathbf x_0+\\sqrt{1-\\bar\\alpha_t}\\,\\boldsymbol\\epsilon,
\\qquad \\boldsymbol\\epsilon\\sim\\mathcal N(\\mathbf 0,\\mathbf I).
$$

当 $T$ 足够大、$\\bar\\alpha_T\\approx0$ 时 $\\mathbf x_T$ 近似标准正态。生成时反过来：从 $\\mathbf x_T\\sim\\mathcal N(\\mathbf 0,\\mathbf I)$ 出发，学习每一步的反向去噪分布 $p_\\theta(\\mathbf x_{t-1}\\mid\\mathbf x_t)$。

### 5.2 训练目标

若让网络预测注入的噪声 $\\boldsymbol\\epsilon_\\theta(\\mathbf x_t,t)$，简化训练目标是均方误差：

$$
\\mathcal L_{\\rm simple}(\\theta)
=
\\mathbb E_{\\mathbf x_0,\\boldsymbol\\epsilon,t}
\\big\\|\\boldsymbol\\epsilon-\\boldsymbol\\epsilon_\\theta(\\mathbf x_t,t)\\big\\|_2^2 .
$$

这是一个**监督式的回归目标**，没有生成器—判别器的对抗极小极大结构。

### 5.3 对照表

| 方面 | GAN | 扩散模型（DDPM） |
| --- | --- | --- |
| 训练目标 | 极小极大对抗博弈 | 预测噪声的均方误差（非对抗） |
| 采样 | 一次前向即可出完整样本 | 反向链通常不能跳步，需 $T$ 次网络调用（DDPM 常用约 1000 步；DDIM 可减少） |
| 不稳定来源 | 双方博弈失衡、模式坍塌 | 主要来自调度、采样步数、网络容量等，而非对抗失衡 |
| 输出特点 | 样本可很锐利，但可能覆盖不全 | 训练目标更"稳"，采样速度是其代价 |

严谨边界：有论文（"Diffusion Models Beat GANs on Image Synthesis"）报告扩散模型在图像合成上超过 GAN，但这不是说"扩散在任何任务、任何数据上都更好"；采样速度、数据规模、评测协议都影响结论。

## 6. 与遥感实践的联系（谨慎）

### 6.1 时间序列：作物物候

同一地块在生长季的多期观测构成序列，RNN/LSTM 可以用前面的长势信息辅助后面的作物分类或物候阶段识别。使用时应注意：云遮挡会造成缺测，需要显式掩码或插值；很多最新工作改用Transformer（[第 17 章](17-注意力机制与视觉Transformer.md)）或时序卷积，RNN 不是默认最优；小样本下门控单元照样会过拟合，必须按地块或区域划分训练/测试，不能把同一地块的不同日期随机拆到两边（参见 [第 18 章](18-实验设计与统计推断.md) 的数据泄漏讨论）。

### 6.2 超分辨率与地物合成

GAN 的超分辨率思路（如 SRGAN）用对抗损失加感知损失，让细节纹理更"像真的"。但请记住：

- 生成出的高频纹理是**统计上合理**的推测，不是传感器真实测量的细节，不能当作定量反演真值；
- 用它做数据增强须报告增强方式，合成样本不得进入验证/测试集；
- 评估要同时看参考指标、人工判读和下游任务，单看"看起来清楚"不够。

这与 SAT-6 四通道遥感小作业（[第 19 章](19-遥感与小作业综合实践.md)）里的真实地物分类是两种不同的问题：前者是生成，后者是判别。

## 7. 常见误区

1. **"RNN 每个时间步一套参数"**：错。同一组参数沿时间复用，所以参数量不随序列长度增长。
2. **"BPTT 只是把网络按时间加深，和普通 BP 没区别"**：结构像，但存在参数共享与跨时间连乘，梯度消失/爆炸更突出。
3. **"LSTM/GRU 解决了所有长程依赖"**：它们只是缓解梯度消失；爆炸仍需裁剪，超长序列依然困难。
4. **"GRU 一定优于 LSTM"**：没有普适结论，取决于数据和调参。
5. **"GAN 训练就是 $D$ 和 $G$ 一起最小化同一个损失"**：是 $\\min_G\\max_D$ 的博弈，不是共同最小化。
6. **"判别器准确率越高，GAN 越好"**：理想均衡处判别器约为 $0.5$；判别器过强反而让 $G$ 梯度消失。
7. **"模式坍塌只是评测指标没选好"**：它是生成器真实的分布覆盖失败，换指标不会消除它。
8. **"扩散模型采样只要一步"**：普通 DDPM 反向链通常要很多步；一步生成是 GAN 的特点。
9. **"GAN 生成的遥感影像可以当真值"**：不能。合成纹理不是观测值，不能用于定量验证。
10. **"序列样本可随机打乱划分"**：时间序列必须按时间或空间实体划分，否则泄漏。

## 8. 小结

- RNN 用**共享参数的隐状态**建模顺序依赖；展开计算图后，BPTT 的梯度含跨时间的雅可比连乘，容易消失或爆炸。
- LSTM 以细胞状态加遗忘/输入/输出三门，把"记忆"变成可加性通路；GRU 用更新/重置两门做更紧凑的近似。
- GAN 用 $\\min_G\\max_D V(D,G)$ 让生成器逼近 $p_{\\rm data}$；最优 $D^*=p_{\\rm data}/(p_{\\rm data}+p_g)$，均衡时 $D\\approx 1/2$；模式坍塌和训练不稳定是主要难点。
- 扩散模型用固定加噪 + 学习去噪，训练目标是预测噪声的均方误差，采样多步，与 GAN 的"对抗 + 一步采样"形成对照；优劣结论须限定条件。
- 遥感中的时间序列和超分辨率是谨慎的联系：形态可用，但不能把合成内容等同观测真值。

## 9. 延伸阅读 / 下一章

教材第 16 章（循环神经网络：网络结构、训练、梯度消失、LSTM/GRU、序列预测）与第 17 章（生成对抗网络：结构、目标函数、训练算法、应用与改进）是本章的直接依据。下一章 [第 14 章](14-无监督与半监督学习专题.md) 讲自编码器与自监督，与本章生成模型形成另一条线索；[第 17 章](17-注意力机制与视觉Transformer.md) 给出序列建模的另一条主流路径。
`,excerpt:' 第 13 章 循环神经网络与生成对抗网络 本章把"参数沿时间共享"的循环神经网络（RNN）和"两个网络相互博弈"的生成对抗网络（GAN）放在一起讲：前者处理 前后有关联的序列 ，后者学习 生成服从某种分布的数据 。先修： 第 10 章 10-神经网络-前向传播与反向传播.md '},{id:"14-无监督与半监督学习专题",num:14,h1:"第 14 章　无监督与半监督学习专题",title:"无监督与半监督学习专题",content:`# 第 14 章　无监督与半监督学习专题

> 一句话定位：当标签稀缺而影像海量时，先用"聚类 / 概率混合 / 自监督表示"从数据本身找结构，再用少量标签把结构对齐到语义。先修 [机器学习基本概念与评估](01-机器学习基本概念与评估.md)（监督 vs 无监督）、[降维与线性判别分析](08-降维与线性判别分析.md)（PCA 的无监督视角）。读完你应能区分 K-means 与 KNN、说清 EM 为什么单调上升，并理解伪标签的收益与风险。

## 1. 为什么需要这一章

遥感数据的常态是"**影像多、标注少**"：一景高分影像有上千万像元，但请专家逐块判读土地利用类型既慢又贵。前面各章的分类器都需要成对的 $(\\mathbf x_i,y_i)$，这里却只有 $\\mathbf x_i$。两个思路自然浮现：

1. **无监督**：不要标签，直接按光谱/纹理相似度把像元"分组"（聚类），事后由人给每组命名。
2. **半监督 / 自监督**：先用大量无标签影像学一个"好表示"或给高置信度样本造伪标签，再用少量真标签微调。

这对应教材中关于聚类、无监督/生成模型、半监督与强化学习的章节（第 18、19、21、22 章附近）。本章以概念框架为主，公式适量；很多方法的细节会在 [度量学习：孪生、对比与三元组网络](15-度量学习-孪生对比与三元组网络.md) 和 [遥感与小作业综合实践](19-遥感与小作业综合实践.md) 中展开。

## 2. 聚类：没有标签怎么分组

### 2.1 K-means

给定 $n$ 个样本 $\\mathbf x_i\\in\\mathbb R^d$，预先指定簇数 $K$，希望把样本划分为 $C_1,\\dots,C_K$，使簇内平方和最小：

$$
J=\\sum_{k=1}^{K}\\sum_{\\mathbf x_i\\in C_k}\\|\\mathbf x_i-\\boldsymbol\\mu_k\\|_2^2,
\\qquad
\\boldsymbol\\mu_k=\\frac1{|C_k|}\\sum_{\\mathbf x_i\\in C_k}\\mathbf x_i.
$$

$J$ 的两个变量（归属 $C_k$ 与中心 $\\boldsymbol\\mu_k$）可以交替优化，于是得到标准算法：

\`\`\`
初始化 K 个中心（推荐 k-means++：让初始中心彼此远离）
repeat:
   分配步：c_i = argmin_k ||x_i - μ_k||²        （此时 μ 固定）
   更新步：μ_k = mean{ x_i : c_i = k }          （此时归属固定）
until 中心不再变化（或 J 下降小于阈值）
\`\`\`

每一步都在固定另一变量时精确最小化 $J$，所以 $J$ **单调不增**；又因 $J\\ge 0$，算法必然收敛，但只保证收敛到**局部极小**——初始中心不同，结果可能不同。两个实操要点：**必须标准化特征**（否则量纲大的波段主导距离）；**$K$ 要事先给定**，可用肘部法或轮廓系数辅助选择，但不能指望算法自己告诉你"地物到底有几类"。

### 2.2 K-means 与 KNN 的根本区别

这是最常被混淆的一对名词，务必分清：

| 维度 | K-means | KNN（K 近邻） |
| --- | --- | --- |
| 学习范式 | **无监督**聚类 | **监督**分类/回归 |
| 输入 | 只有特征 $\\mathbf x_i$ | 特征 + 标签 $(\\mathbf x_i,y_i)$ |
| 目标 | 把样本分成 $K$ 个簇 | 给新样本预测类别/数值 |
| 训练阶段 | 有：迭代更新中心 | **没有**（惰性学习，直接存训练集） |
| $K$ 的含义 | 簇的个数 | 投票时看几个邻居 |
| 遥感例子 | 无标注影像自动分组 | 用已标注样本对像元分类 |

一句话：**K-means 的 $K$ 是"我要分几组"，KNN 的 $K$ 是"我看几个邻居"**。KNN 详见 [k 近邻算法与距离度量](06-k近邻算法与距离度量.md)（距离度量、$k$ 的选择、惰性学习与维度灾难），与 [遥感与小作业综合实践](19-遥感与小作业综合实践.md)（embedding 后接 KNN 的严格协议）。

### 2.3 层次聚类

层次聚类不需要预先指定 $K$。凝聚式（自底向上）做法：一开始每个样本自成一簇，每一步合并距离最近的两簇，直到只剩一簇；整个过程画成**树状图（dendrogram）**，在合适高度切开即得所需数量的簇。"两簇距离"的定义叫**连接（linkage）**：

- 单连接（single）：两簇中最近两点的距离，容易形成长链状簇；
- 全连接（complete）：两簇中最远两点的距离，倾向于得到紧凑球状簇；
- 平均连接（average）：所有跨簇点对距离的均值，折中；
- Ward：合并后簇内平方和增加最少者，与 K-means 的目标一致。

优点是结果可解释、无需预设 $K$；缺点是 $O(n^2)$ 以上存储/计算，大影像上要采样或用近似。

### 2.4 DBSCAN

DBSCAN 基于**密度**而非中心距离，参数只有邻域半径 $\\varepsilon$ 与最小点数 $\\text{MinPts}$：

- **核心点**：$\\varepsilon$ 邻域内（含自身）至少有 $\\text{MinPts}$ 个样本；
- **边界点**：在核心点的 $\\varepsilon$ 邻域内，但自身邻域点数不足 $\\text{MinPts}$；
- **噪声点**：既非核心也非边界。

簇是"密度相连"的最大集合。它的好处是：**不需要预设簇数**、能发现任意形状（如弯钩状河流、条带状道路）、自动识别噪声点。坏处是对 $\\varepsilon$、$\\text{MinPts}$ 敏感，且当不同区域密度差异大（城区 vs 郊区）时很难用一组全局参数兼顾；高维空间中距离度量也会失效（维度灾难）。

本节的聚类与 §4 的表示学习，是无监督学习的三条主要路径，下图把它们并排放在一起。

![图 14-1 无监督学习的三条路径：聚类、密度、自表示](images/fig14-01-unsupervised.png)

> **图 14-1**　左：K-means——空心红圈是初始中心，黑色 X 是收敛后的中心，红虚线标出交替"分配 → 更新中心"的过程，$J$ 单调不增但只保证局部极小。中：DBSCAN——按密度连通性成簇，蓝色虚线圈出邻域半径 $\\varepsilon$；它不需要预先指定簇数、能找出任意形状的簇，并把稀疏点标为噪声。右：自编码器——输入 $\\mathbf x$（784 维）经编码压成瓶颈 $\\mathbf z$（32 维）再解码重建 $\\hat{\\mathbf x}$（784 维），损失 $\\|\\mathbf x-\\hat{\\mathbf x}\\|_2^2$；瓶颈维数小于输入维数时被迫保留主要变化方向，线性情形下学到的子空间与 PCA 等价。**读图要点**：三者的"无标签"来源不同——前两者靠**样本间的距离/密度**，后者靠**重建任务**；只有自编码器会学出一个可复用的表示。**容易看错的地方**：左图空心圈与黑色 X 是**同一组中心的前后两个状态**，不是两类点；中图的蓝色虚线圈只是某一个点的 $\\varepsilon$ 邻域，不是簇边界；右图的 784→32→784 说明"先压缩再还原"，不要误以为输出是标签。

## 3. 概率视角：GMM 与 EM

### 3.1 高斯混合模型

K-means 给每个样本一个**硬归属**。若想表达"这个像元有 70% 可能是水体、30% 可能是阴影"，就需要**软归属**。高斯混合模型（GMM）假设数据由 $K$ 个高斯分量混合生成：

$$
p(\\mathbf x)=\\sum_{k=1}^{K}\\pi_k\\,\\mathcal N(\\mathbf x\\mid\\boldsymbol\\mu_k,\\boldsymbol\\Sigma_k),
\\qquad \\sum_{k=1}^K\\pi_k=1,\\ \\pi_k\\ge 0.
$$

引入隐变量 $z_{ik}\\in\\{0,1\\}$ 表示第 $i$ 个样本来自第 $k$ 个分量（one-hot）。若 $z_{ik}$ 已知，参数估计就是"按归属分组算均值方差"，和 K-means 一样简单；若不知道，就要用 EM。

### 3.2 EM 算法推导

目标是最大化观测数据的对数似然 $\\mathcal L=\\sum_{i=1}^n\\ln\\sum_k\\pi_k\\mathcal N(\\mathbf x_i\\mid\\boldsymbol\\mu_k,\\boldsymbol\\Sigma_k)$。由于对数里有求和，直接求导很困难。EM 交替两步：

**E 步（期望）**：用当前参数计算样本 $i$ 属于分量 $k$ 的**责任（responsibility）**

$$
\\gamma_{ik}=P(z_{ik}=1\\mid\\mathbf x_i)
=\\frac{\\pi_k\\,\\mathcal N(\\mathbf x_i\\mid\\boldsymbol\\mu_k,\\boldsymbol\\Sigma_k)}
{\\sum_{j=1}^{K}\\pi_j\\,\\mathcal N(\\mathbf x_i\\mid\\boldsymbol\\mu_j,\\boldsymbol\\Sigma_j)}.
$$

**M 步（最大化）**：把 $\\gamma_{ik}$ 当作"软归属计数"，$N_k=\\sum_i\\gamma_{ik}$，更新

$$
\\pi_k=\\frac{N_k}{n},\\qquad
\\boldsymbol\\mu_k=\\frac1{N_k}\\sum_i\\gamma_{ik}\\mathbf x_i,\\qquad
\\boldsymbol\\Sigma_k=\\frac1{N_k}\\sum_i\\gamma_{ik}(\\mathbf x_i-\\boldsymbol\\mu_k)(\\mathbf x_i-\\boldsymbol\\mu_k)^{\\mathsf T}.
$$

可以证明每一步都不降低 $\\mathcal L$（利用 Jensen 不等式构造下界并最大化它，见 [数学基础二：概率统计与最优化](03-数学基础二-概率统计与最优化.md)），因此 EM **单调收敛到似然的一个局部极大值**——不是全局最优，多随机初始化几次是常规做法。

### 3.3 与 K-means 的关系

若把 GMM 的分量限制为**各向同性、方差相同的球状高斯**，并让 $\\gamma_{ik}$ 趋于 0/1 的硬分配，EM 的 E 步就退化为 K-means 的"分配到最近中心"，M 步退化为"更新均值"。因此可以说 **K-means 是 GMM/EM 的硬分配特例**；反过来 GMM 比 K-means 多出椭圆形状、不同大小、软归属与概率解释，代价是参数更多、对初始化更敏感。

## 4. 表示学习：自编码器与自监督

### 4.1 自编码器

自编码器（autoencoder）是一个"先压缩再还原"的网络：编码器 $\\mathbf z=f_\\theta(\\mathbf x)$ 把输入压成低维码，解码器 $\\hat{\\mathbf x}=g_\\phi(\\mathbf z)$ 尽量重建输入，损失为 $\\|\\mathbf x-\\hat{\\mathbf x}\\|^2$。

关键是**瓶颈**：若 $\\mathbf z$ 的维数小于 $\\mathbf x$，网络被迫丢弃冗余、保留主要变化方向。线性编码器+线性解码器、平方损失时，自编码器学到的子空间与 PCA 等价（见 [降维与线性判别分析](08-降维与线性判别分析.md)）；加入非线性激活后就是非线性降维。训练细节参考 [神经网络：前向传播与反向传播](10-神经网络-前向传播与反向传播.md) 与 [深度学习训练：优化、正则与归一化](12-深度学习训练-优化正则与归一化.md)。

用途：预训练初始化、去噪（输入加噪、要求还原干净信号）、异常检测（正常样本重建误差小，异常样本重建误差大——遥感里可用于找疑似变化/异常地物）。变体包括稀疏自编码器、去噪自编码器和变分自编码器（VAE，学习潜在分布而非单点）。

**对比：受限玻尔兹曼机（RBM）**。教材第 14 章把 RBM 与自编码器并列，两者都是无监督表示学习的经典模型，但实现路线完全不同。

RBM 是**无向图模型**：一层可见单元、一层隐藏单元，层内无连接、层间全连接。它不用"损失函数"定义目标，而是用一个**能量函数**定义概率分布
$$
E(\\mathbf v,\\mathbf h)=-\\mathbf a^{\\mathsf T}\\mathbf v-\\mathbf b^{\\mathsf T}\\mathbf h-\\mathbf v^{\\mathsf T}\\mathbf W\\mathbf h,
\\qquad
p(\\mathbf v,\\mathbf h)=\\frac{e^{-E(\\mathbf v,\\mathbf h)}}{Z},
$$
其中 $Z$ 是配分函数（对所有 $(\\mathbf v,\\mathbf h)$ 求和），**无法精确计算**，因此不能直接做最大似然。训练靠**对比散度（contrastive divergence，CD）**：从数据出发做几步 Gibbs 采样得到"负样本"，用"正相统计量 − 负相统计量"近似梯度。它本质上是一种近似推断方法。

自编码器则是**前馈网络**：有明确的重建损失 $\\|\\mathbf x-\\hat{\\mathbf x}\\|^2$，用**反向传播**（第 10 章）端到端求梯度，没有配分函数、也不需要采样。

共同点很清楚：两者都**不用人工标签**、都从数据自身学一个低维表示、都能把隐藏层当作后续分类器的特征；也都能理解成"先学表示再微调"的预训练思路。

差别决定了现代实践的选择：RBM 的训练依赖 Gibbs 采样与近似梯度，超参数（步数、初始化尺度）敏感、难以扩展到深层与大数据；自编码器可以直接堆叠成深层网络，用成熟的优化器与硬件加速训练，损失函数还能自由替换（重建损失、对比损失、掩码损失）。因此**现代实践更多使用自编码器与自监督方法**，RBM 更多作为深度学习早期"逐层贪婪预训练"的历史背景与概率图模型的教学例子保留。

### 4.2 自监督

自监督不需要人工标签，而是**从数据自身构造监督信号**：

- **预文本任务**：预测图像旋转角度、拼图复原、给灰度图上色；
- **对比学习**：把同一图像的两个增强视图当正样本、其他图像当负样本，拉近正样本、推远负样本（详见 [度量学习：孪生、对比与三元组网络](15-度量学习-孪生对比与三元组网络.md)）；
- **掩码重建**：遮住部分图块让模型补全（类似 BERT 的思路，视觉中的 MAE）。

这些任务迫使网络学到边缘、纹理、形状等可迁移特征；之后只需少量标注做微调，就能得到不错的分类器。这正是"无监督预训练 + 少量有监督微调"的范式。

## 5. 半监督与伪标签

半监督学习同时用少量有标签集 $L$ 和大量无标签集 $U$。最直观的方法是**自训练 / 伪标签（pseudo-label）**：

\`\`\`
1. 用 L 训练初始模型 f
2. 对 U 中每个样本预测，取置信度最高的一类作为伪标签
3. 只把置信度超过阈值 τ 的样本（及其伪标签）加入训练集
4. 重新训练 f，重复 2–4 直到收敛
\`\`\`

与之配套的是**一致性正则**：同一无标签样本经过不同随机增强/扰动后，模型应给出相同预测。两者结合（如 FixMatch 类方法）能显著提升小标签场景的性能。

**风险**：伪标签一旦错了，会被当成"真标签"继续训练，形成**确认偏误（confirmation bias）**，错误自我强化。缓解手段包括：提高置信度阈值、对每个类设配额避免伪标签被大类垄断、只用弱增强预测伪标签而用强增强训练、以及独立留出真实验证集监测（不要把验证集当测试集，见 [实验设计与统计推断](18-实验设计与统计推断.md)）。

## 6. 强化学习基本概念（框架）

强化学习（RL）与前几类的根本区别是：**没有固定标注，只有环境给出的延迟奖励**。框架如下：

- **智能体（agent）** 在时刻 $t$ 观察**状态** $s_t$，按**策略** $\\pi(a\\mid s)$ 选择**动作** $a_t$；
- 环境转移到 $s_{t+1}$，给出**奖励** $r_t$；
- 目标是最大化折扣累计回报 $R_t=\\sum_{k\\ge 0}\\gamma^k r_{t+k}$，$\\gamma\\in[0,1)$ 是折扣因子。

两个核心函数：状态价值 $V^\\pi(s)=\\mathbb E[R_t\\mid s_t=s]$ 与动作价值 $Q^\\pi(s,a)=\\mathbb E[R_t\\mid s_t=s,a_t=a]$。著名的 Q-learning 更新式为

$$
Q(s,a)\\leftarrow Q(s,a)+\\alpha\\Bigl[\\,r+\\gamma\\max_{a'}Q(s',a')-Q(s,a)\\,\\Bigr],
$$

它用"下一状态最优动作的估计"作为目标，属于 off-policy 方法。策略梯度方法则直接对 $\\pi$ 的参数做梯度上升。RL 的核心张力是**探索与利用**（试新动作 vs 用已知最优动作）。本章只需建立框架，遥感中的可能联系是把"选择下一块待标注影像"建模为最大化信息增益的决策问题（主动学习）。教材第 22 章附近给出系统介绍。

## 7. 与遥感实践的联系

- **无标签影像分组**：对一景影像的像元光谱向量做 K-means / GMM，可快速得到"光谱簇"，再请专家给每簇命名——比逐像元标注省力得多。需注意先做大气校正/标准化，否则波段量纲主导聚类。
- **变化检测初探**：对两个时相的影像分别聚类，比较簇中心漂移或同一位置簇归属变化，可作为变化的**粗略线索**；或用自编码器重建误差图定位异常区域。严谨的变化检测仍需配准、辐射一致性与验证样本，聚类的"看起来变了"不等于统计显著的变化。
- **标注成本高**：正是半监督/自监督的用武之地——先用海量无标签影像预训练或造伪标签，再用少量专家标注微调。
- **空间划分**：遥感像元有空间自相关，随机打散划分会造成数据泄漏；应按空间块划分，详见 [遥感与小作业综合实践](19-遥感与小作业综合实践.md)。
- **与度量学习的关系**：对比学习/孪生网络学的是"好距离"，K-means、DBSCAN 等聚类用的正是距离——两者的结合点见 [度量学习：孪生、对比与三元组网络](15-度量学习-孪生对比与三元组网络.md)。

## 8. 常见误区

1. **"K-means 就是 KNN"**——完全不同：前者无监督、有训练迭代、$K$ 是簇数；后者监督、无训练阶段、$K$ 是邻居数。
2. **"K-means 一定收敛到全局最优"**——只保证收敛到局部极小且 $J$ 单调不增，多次随机初始化/用 k-means++ 是为了缓解这一问题。
3. **"DBSCAN 不需要任何参数"**——不需要 $K$，但仍需 $\\varepsilon$ 与 $\\text{MinPts}$，且对它们敏感。
4. **"GMM/EM 一定找到最好的聚类"**——EM 单调上升但只到局部极大；分量数 $K$ 仍需指定，且对初始化敏感。
5. **"自编码器是 PCA 的'高级版'，所以一定更好"**——线性情形等价，非线性情形更强但更难训练、更易过拟合；是否有益要看数据与验证指标。
6. **"伪标签等同于真标签，加入越多越好"**——错误伪标签会自我强化；必须设置信度阈值并留出独立验证集。
7. **"强化学习就是'看着标签学'"**——不是。RL 的反馈是延迟、标量且依赖当前策略的奖励，没有固定标注，涉及探索/利用权衡。
8. **对教材章节的客观看待**：教材相关章节按"概念—算法—应用"铺陈，便于建立全景，但聚类结果的"好坏"高度依赖评价目的与数据尺度；遥感落地时不能把"簇形状好看"当"分类正确"，需用外部指标或专家解译验证。

## 9. 小结

- 无监督学习从无标签数据中发现结构：K-means 最小化簇内平方和（交替分配/更新，局部收敛）、层次聚类生成树状图、DBSCAN 基于密度发现任意形状簇并识别噪声。
- K-means 是无监督聚类、KNN 是监督分类，二者仅名字相似；$K$ 的含义完全不同。
- GMM 用软归属和 EM 最大化似然：E 步算责任、M 步更新 $\\pi,\\mu,\\Sigma$，单调收敛到局部极大；K-means 是其硬分配特例。
- 自编码器与自监督学习用数据自身构造监督信号，学到可迁移表示；半监督的伪标签/一致性正则能利用海量无标签影像，但须防确认偏误。
- 强化学习以"状态—动作—奖励"循环与延迟回报为框架，核心是价值函数与探索/利用；本章只需掌握框架。
- 遥感中标注成本高，无/半监督是刚需；但聚类结果需验证，且空间划分要防数据泄漏。

## 10. 延伸阅读 / 下一章

- [度量学习：孪生、对比与三元组网络](15-度量学习-孪生对比与三元组网络.md)：把"距离学得好"这件事做深，与对比学习直接衔接。
- [遥感与小作业综合实践](19-遥感与小作业综合实践.md)：无标签影像分组、变化检测初探与空间划分的完整场景。
- [实验设计与统计推断](18-实验设计与统计推断.md)：如何给"聚类看起来不错"一个可复核的评价。
`,excerpt:' 第 14 章 无监督与半监督学习专题 一句话定位：当标签稀缺而影像海量时，先用"聚类 / 概率混合 / 自监督表示"从数据本身找结构，再用少量标签把结构对齐到语义。先修 机器学习基本概念与评估 01-机器学习基本概念与评估.md （监督 vs 无监督）、 降维与线性判别分析 0'},{id:"15-度量学习-孪生对比与三元组网络",num:15,h1:"度量学习：孪生、对比与三元组网络",title:"度量学习：孪生、对比与三元组网络",content:`# 度量学习：孪生、对比与三元组网络

> 普通分类网络学习“输入 → 类别标签”的映射；度量学习学习“输入 → 嵌入向量”的映射，使相似样本在嵌入空间中靠近，不相似样本远离。大作业的四个训练任务都落在这条主线上：Koch 孪生网络、对比损失、三元组损失，以及作为对照的常规分类器。

## 1. 为什么需要度量学习

少样本识别中，新类别只有一张或几张参考图，无法为新类别重新训练一个分类头。一种可行策略是：

1. 在已知类别上训练一个编码器 $f_\\theta$，把图像映射为嵌入 $\\mathbf h=f_\\theta(\\mathbf x)$；
2. 对一张查询图与每类的一张支持图分别编码；
3. 比较嵌入距离，把查询判给最近的支持图所属类别。

这种“训练时学距离，测试时做最近邻”的框架称为度量学习。Omniglot 的 20-way 1-shot 任务正是这种设置，见 [16](16-单样本学习与Omniglot实验体系.md)。

## 2. 孪生网络：共享权值的双分支

孪生网络（Siamese Network）有两个输入分支，但两个分支调用**同一个**编码器 $f_\\theta$，共享同一组参数：

$$
\\mathbf h_1=f_\\theta(\\mathbf x_1),\\qquad
\\mathbf h_2=f_\\theta(\\mathbf x_2).
$$

如果两分支各有独立参数，它们可能学到不一致的表示，距离就失去意义。共享权重还把参数量减半，并强迫同类图像经同一变换比较。

### 2.1 Koch 2015 的做法

Koch 等人的网络结构要点：

- 共享 CNN 提取特征，论文版最后得到 4096 维 sigmoid 特征；
- 对两个特征逐维计算绝对差 $|\\mathbf h_1-\\mathbf h_2|$；
- 用可学习权重逐维加权后求和，再经 sigmoid 得到“同类概率”；
- 训练用同类/异类图像对的二元交叉熵（BCE）；
- 测试时对 20 个候选分别算同类分数，取最大者。

绝对差与交换输入顺序无关：$|\\mathbf h_1-\\mathbf h_2|=|\\mathbf h_2-\\mathbf h_1|$，因此比较结果是对称的。SAT-6 小作业使用 \`concat(abs(z_a-z_b), z_a*z_b)\` 融合，同样具有交换不变性，见 [19](19-遥感与小作业综合实践.md)。

### 2.2 二元交叉熵

设标签 $y=1$ 表示同类，$y=0$ 表示异类，模型输出同类概率 $\\hat y\\in(0,1)$：
$$
L_{\\rm BCE}=-y\\log\\hat y-(1-y)\\log(1-\\hat y).
$$

目标不是“把图像分成固定类别”，而是“判断两张图是否同类”。训练完成后，这个同类评分器可复用到训练时未见的新字符上。

把这一节的双分支结构与第 3 节的对比损失画在同一张图上，就是下面这张图：左半是数据流，右半是两类图像对的损失随嵌入距离的变化曲线。

![图 15-1 孪生网络结构与对比损失的几何含义](images/fig15-01-siamese-contrastive.png)

> **图 15-1**　左：两条分支共享同一个编码器 $f_\\theta$，输出 $\\mathbf z_A,\\mathbf z_B$ 后计算距离 $d$。右：同类对损失是 $d^2$（一直推近），异类对损失是 $\\max(0,m-d)^2$（推到间隔 $m$ 为止）。**读图要点**：单位嵌入上 $d\\le2$，所以 $m\\in(0,2)$。**容易看错的地方**：训练时用「图像对 + 是否同类」监督，测试时不是再喂图像对，而是用学到的距离做最近邻——两阶段口径不同。

## 3. 对比损失：直接约束距离

Hadsell、Chopra 和 LeCun（2006）的对比损失不输出同类概率，而是直接约束嵌入距离。设
$$
d=\\|\\mathbf h_1-\\mathbf h_2\\|_2,
$$
则单个图像对的损失为
$$
L=y\\,d^2+(1-y)\\max(0,m-d)^2.
$$

- 正对（$y=1$）：损失为 $d^2$，鼓励距离趋近 0；
- 负对（$y=0$）：只有当 $d<m$ 时才受到惩罚，推动其距离至少达到 $m$；
- $m$ 是间隔超参数，控制异类必须分离到多远。

对嵌入做 L2 归一化后，$\\|\\mathbf h\\|_2=1$，欧氏距离范围为 $[0,2]$，因此 $0<m<2$。课程任务 2 比较 $m=0.5,1.0,1.5$，最终在当前网格上以 1.5 为验证优选。

### 3.1 对比损失的几何图像

\`\`\`text
正对：  h1 ●────● h2        d 越小越好
负对：  h1 ●──────────● h3   d ≥ m 后不再产生梯度
\`\`\`

与 BCE 相比，对比损失直接优化距离结构，且对负对有“足够远即可”的松弛。但测试时仍需选定距离度量：课程用验证查询比较欧氏 $\\|\\cdot\\|_2$ 与曼哈顿 $\\|\\cdot\\|_1$。单位嵌入时 $\\|\\mathbf h_1-\\mathbf h_2\\|_2^2=2-2\\cos\\theta$，所以欧氏与余弦给出相同排序，曼哈顿可作为另一种排序对照。

## 4. 三元组损失：相对关系约束

三元组由锚点 $\\mathbf x_a$、正样本 $\\mathbf x_p$（与锚点同类）和负样本 $\\mathbf x_n$（异类）组成。设嵌入为 $\\mathbf h_a,\\mathbf h_p,\\mathbf h_n$，平方距离
$$
d_{ap}=\\|\\mathbf h_a-\\mathbf h_p\\|_2^2,\\qquad
d_{an}=\\|\\mathbf h_a-\\mathbf h_n\\|_2^2.
$$

FaceNet 风格的三元组损失为
$$
L=\\max(0,d_{ap}-d_{an}+m).
$$

目标是让负样本比正样本至少远 $m$（以平方距离计）。当 $d_{an}\\ge d_{ap}+m$ 时损失为 0，该三元组不再提供梯度。

### 4.1 两种间隔不要混淆

| 损失 | 约束对象 | 课程中的典型范围 |
| --- | --- | --- |
| 对比损失 | 异类绝对欧氏距离 $d\\ge m$ | $0<m<2$，嵌入已归一化 |
| 三元组损失 | 平方距离之差 $d_{an}-d_{ap}\\ge m$ | 课程比较 0.1、0.2、0.5、0.75 |

任务 2 的 $m=1.5$ 与任务 3 的 $m=0.5$ 不在同一尺度，不能直接说“任务 3 的间隔更小所以约束更松”。

### 4.2 违反间隔比例

训练日志中的“活跃三元组比例”是 $L>0$ 的样本占比。它受间隔本身影响：$m$ 越大，更多三元组处于损失范围内。因此跨间隔比较时，活跃比例只能作诊断，不能单独作为训练效果好坏的证据；应结合验证 one-shot 准确率。

下图把这一节的三样东西放在一起：左是三元组的几何约束，中是"违反间隔比例"的来源，右是下一节要展开的负例难度谱。

![图 15-2 三元组损失与困难样本挖掘](images/fig15-02-triplet-mining.png)

> **图 15-2**　左：锚点 a、正例 p、负例 n 的三元组几何，橙色虚线圆半径为 $d_{ap}+m$，负例必须落在圆外才算满足要求。中：横轴取 $d_{an}-d_{ap}$，$m=0.6$ 时只有差值小于 $0.6$ 的三元组损失非零，这就是日志里的"违反间隔比例"。右：负例难度谱分三档——简单负例 $d_{an}>d_{ap}+m$（损失为 0）、半困难负例 $d_{ap}<d_{an}<d_{ap}+m$（违反间隔但梯度有效）、极难负例（正文称"过难负例"）$d_{an}<d_{ap}$（可能是标注错误）。**读图要点**：任务 2 的 $m$ 是**绝对距离**阈值，任务 3 的 $m$ 是**距离之差**的下限，两者语义不同。**容易看错的地方**：左图虚线圆以正例 p 为圆心、恰好经过锚点 a，不是以锚点为圆心；负例要被推到圆外，不是"推到圆上即可"。

## 5. 困难样本挖掘

### 5.1 难度谱

对一个三元组 $(a,p,n)$：

- **简单负例**：$d_{an}$ 已远大于 $d_{ap}+m$，损失为 0；
- **半困难负例**：$d_{ap}<d_{an}<d_{ap}+m$，仍有损失且相对关系正确；
- **过难负例**：$d_{an}<d_{ap}$，负例比正例还近，可能来自标注错误或极端相似字形。

FaceNet 指出，训练早期总是挑最难负例可能导致嵌入退化；半困难负例常更稳妥。

### 5.2 课程的 A/B/C 设计

| 组 | 采样策略 | 回答的问题 |
| --- | --- | --- |
| A \`fixed_random\` | 训练前固定一批三元组，每轮重排 | 基线 |
| B \`epoch_random\` | 每轮重新随机生成三元组 | 扩大组合覆盖是否有收益 |
| C \`semi_hard\` | 与 B 同样的锚点与正例，第 6 轮起对一部分三元组替换负例 | 在重组之外，按难度挑负例是否有额外收益 |

C 组在轮初用当前网络编码训练图，从同字母表、异类、与正例同书写编号的候选中寻找满足
$$
d_{ap}<d_{an}<d_{ap}+m
$$
的负例；候选为空时回退到原随机负例。命中率与回退率需要单独记录，因为“尝试挖掘 50%”不等于“实际挖到 50%”。

课程结果显示：B 相对 A 在验证与测试上都有提升；C 在早期更快达到同一验证门槛，但完整预算下的最终峰值未超过 B。这是特定种子、数据和预算下的结论，见 [18](18-实验设计与统计推断.md)。

## 6. 样本构造：图像对与三元组怎么生成

### 6.1 正负图像对

- 正对：同一字符的两张不同书写图（跨书写编号）；
- 负对：同字母表内两个不同字符的图；
- 正负比例通常各一半；
- 课程任务 1 按 Koch 附录构造共享锚图的正负对；任务 2 按当前划分生成配对。

一个容易忽略的问题：如果训练负对中两张图来自同一书写者（同编号），而测试候选跨编号，模型可能学到“书写风格差异”而非“字符类别差异”。课程任务 2 做过跨编号负对对照，三个种子的测试方向不一致，因此保留为可选采样而非默认。

### 6.2 三元组

- 锚点与正例：同一字符的两张不同图；
- 负例：同字母表另一个字符，并与正例使用相同书写编号；
- 这样测试时“查询 + 同编号候选”的比较结构与训练一致。

### 6.3 数据增强

仿射变换（旋转、平移、缩放、剪切）可扩充字符样本。Koch 原文使用八份仿射副本；课程发现不同尺寸下平移的有效性不同：28×28 输入中仿射平移几乎不改变图像，因此增强效果与论文尺寸版不能直接比较。增强必须限定在训练集，并报告每轮有效对数与耗时。

## 7. 距离度量与最近邻预测

嵌入经 L2 归一化后，常用距离：

- 欧氏：$\\|\\mathbf h_q-\\mathbf h_s\\|_2$；
- 曼哈顿：$\\|\\mathbf h_q-\\mathbf h_s\\|_1=\\sum_j|h_{qj}-h_{sj}|$；
- 余弦相似度：$\\cos\\theta=\\mathbf h_q^{\\mathsf T}\\mathbf h_s$；
- 平方欧氏与余弦在单位向量上排序等价。

20-way 1-shot 测试中，每次给一张查询图和 20 张候选图（每类一张），选择距离最小的候选类别。注意这不是 20 类 Softmax：候选集合每次不同，测试类别训练时未见过。详见 [16](16-单样本学习与Omniglot实验体系.md)。

## 8. 四种训练目标的对照

| 方法 | 训练输入 | 损失 | 测试方式 |
| --- | --- | --- | --- |
| Koch 孪生网络 | 图像对 | 加权绝对差 + sigmoid + BCE | 同类分数最大者 |
| 对比损失孪生网络 | 图像对 | $y d^2+(1-y)\\max(0,m-d)^2$ | 嵌入最近邻 |
| 三元组网络 | 三元组 | $\\max(0,d_{ap}-d_{an}+m)$ | 嵌入最近邻 |
| 常规分类网络 | 单图 + 类别标签 | 多类交叉熵 | 方式 1 最近邻；方式 2 直接分类 |

训练目标不同，即使共享同一 CNN 骨干，学到的嵌入空间也不同。比较实验结果时，采样规则、训练预算、输入尺寸与距离度量都会共同变化。

## 9. 与遥感场景的联系

- 孪生网络可用于两期影像变化检测：同类（无变化）与异类（变化）图像对；
- SAT-6 小作业训练同类/异类关系，再把 CNN 特征交给 SVM/KNN/RF；
- 遥感图像的“同类”受视角、季节、分辨率影响，度量学习比固定纹理模板更灵活；
- 但相邻图块可能共享地物与传感器噪声，必须按空间区域划分，避免泄漏，见 [19](19-遥感与小作业综合实践.md)。

## 10. 常见误区

1. **认为孪生网络有两个独立 CNN**。共享参数才叫孪生；两个独立分支是另一类双流模型。
2. **把 BCE 同类概率当作 20 类 Softmax 概率**。20 个分数不对 20 类归一化。
3. **说对比损失和三元组的 $m$ 是同一个尺度**。前者约束绝对距离，后者约束平方距离差。
4. **认为困难负例越多越好**。过难负例可能损害训练；半困难区间与随机热身更稳妥。
5. **忽略负对书写编号**。字符识别中风格差异可能被误当成类别差异。
6. **把训练对准确率与 20-way 测试准确率混为一谈**。前者是同类/异类二分类，后者是候选集上的排序任务。

## 11. 小结

度量学习把分类问题转化为嵌入空间中的距离比较：孪生网络用 BCE 学同类分数，对比损失用绝对距离阈值，三元组损失用相对距离间隔。采样规则、间隔、增强和距离度量共同决定最终表现。下一章进入完整的大作业协议：[单样本学习与 Omniglot 实验体系](16-单样本学习与Omniglot实验体系.md)。
`,excerpt:" 度量学习：孪生、对比与三元组网络 普通分类网络学习“输入 → 类别标签”的映射；度量学习学习“输入 → 嵌入向量”的映射，使相似样本在嵌入空间中靠近，不相似样本远离。大作业的四个训练任务都落在这条主线上：Koch 孪生网络、对比损失、三元组损失，以及作为对照的常规分类器。 1."},{id:"16-单样本学习与Omniglot实验体系",num:16,h1:"单样本学习与 Omniglot 实验体系",title:"单样本学习与 Omniglot 实验体系",content:`# 单样本学习与 Omniglot 实验体系

> 这份讲义把 Koch 等（2015）的论文、课程大作业任务 1–5 和本地实验协议放在一条线上。目标不是记住某个准确率，而是能回答：**这道题在考什么、模型在训练什么、那个百分比来自哪套题**。

## 1. 少样本学习的基本术语

- **N-way K-shot**：每次任务有 $N$ 个类别，每类 $K$ 张支持样本；给一张查询图，判断它属于哪一类。
- **20-way 1-shot**：20 个候选字符，每类只有 1 张参考图，查询图需匹配其中之一。
- **支撑集（support set）**：每类少量已标注样本；**查询集（query set）**：待分类样本。
- **元学习（meta-learning）**：在“多个小任务”上训练，使模型学会快速适应新任务。Koch 的孪生网络并不显式做任务内更新，通常看作度量学习式的少样本方法。

为什么普通分类头不适合？固定分类头的输出维度等于训练类别数；测试类别在训练时未出现，分类头没有对应权重。度量学习绕开了这一点：把图像编码为向量，用距离对新类别的支持图做最近邻。

## 2. Omniglot 数据集

Lake 等人发布的数据包含：

- 50 个字母表；
- 1,623 个字符类别（每个字母表 14–55 类）；
- 每类 20 张手写图，由不同书写者绘制；
- 原始图像 105×105，课程版常缩放到 28×28 或 32×32。

### 2.1 课程使用的划分

任务 1–3 与任务 4 方式 1 按字母表隔离：

| 用途 | 字母表数 | 图像数（按课程编号规则） |
| --- | ---: | ---: |
| 训练 | 30 个背景字母表 | 11,568 |
| 验证 | 10 个字母表 | 1,108 |
| 测试 | 10 个字母表 | 1,528 |

讲义把训练集与验证集合称为 40 个“背景字母表”：公开背景集的 30 个加评估集中的 10 个。每个字符按书写编号分组：01–12 用于训练，13–16 用于验证，另 4 个编号用于测试。全库 32,460 张图中，只有 14,204 张进入这三个划分（43.76%），其余 18,256 张未使用。

任务 4 方式 2 则在**每个字符类内部**按 12∶4∶4 划分：训练 19,476 张、验证 6,492 张、测试 6,492 张，三个集合共享 1,623 类标签。

这两种协议回答的问题不同：

- 前者：面对**全新字符**的 20-way 1-shot 泛化；
- 后者：面对**已知字符**的新书写样本做闭集分类。

不能把两种测试的百分比直接比较。

## 3. 20-way 1-shot 的评测流程

Lake 官方提供 20 组公开轮次，每组 20 道查询，共 400 道题。每道题包含：

- 1 张查询图；
- 同一字母表内 20 个字符的候选图，每类 1 张；
- 查询与候选来自不同书写编号。

模型对每张候选计算相似度/距离，选最高分/最近者所属类别。评分分母是 400 道题的 Top-1 正确数。

训练过程中另有固定 320 次验证查询，用于选择检查点、间隔和距离度量。任务 1 的成对验证还用 10,000 对同类/异类图，选择同类概率阈值。

整个流程可以串成一张图：查询图与 20 张候选图都过同一个共享 CNN，取距离最小的那张候选作为预测类别。

![图 16-1 20-way 1-shot 评测协议：每个查询只有 1 个同类候选](images/fig16-01-oneshot-protocol.png)

> **图 16-1**　上半是编码路径：查询图（来自从未见过的字符类别）与候选图都过同一个共享 CNN，得到 L2 归一化后的嵌入 $\\mathbf z_q$。下半是判别路径：20 张候选图每类各 1 张、均为新类别，其中只有 1 张与查询同类，计算 20 个距离 $d_k=\\lVert\\mathbf z_q-\\mathbf z_k\\rVert$ 后取最小者作为预测类别。**读图要点**：随机猜的期望准确率是 $1/20=5\\%$，所以 62.5% 已明显高于随机但离 95% 仍很远，差距主要在排序尾部；400 题在 73% 附近的标准误约 2.2 个百分点，而 320 题用于选模型、400 题用于报结果。**容易看错的地方**：「1-shot」指每类只给 1 张支持图，不是只做 1 次预测；验证的 320 次查询与测试的 400 道题是两个不同集合，不能混用。

**三种评估口径务必区分**：

| 口径 | 输入与输出 | 用途 |
| --- | --- | --- |
| 成对验证 | 两张图 → 同类/异类 | 任务 1 阈值与训练诊断 |
| 20-way 1-shot | 1 查询 + 20 候选 → 类别 | 任务 1–3、任务 4 方式 1 |
| 闭集分类 | 1 张图 → 1,623 类之一 | 任务 4 方式 2、ViT |

## 4. Koch 2015 论文结构

### 4.1 网络

- 共享 CNN 对两张输入图分别编码；
- 论文图 4 用有效卷积与池化逐步缩小空间尺寸，最后得到 4096 维 sigmoid 特征；
- 逐维绝对差 $|\\mathbf h_1-\\mathbf h_2|$；
- 可学习加权求和 + sigmoid，输出同类概率；
- BCE 训练，SGD 与逐层参数组，动量按参数更新量递推。

课程版把图像缩放到 28×28 或 32×32，并相应调整卷积布局；论文精度版保留 105×105。输入尺寸、卷积布局、设备与优化设置常常同时变化，因此尺寸对照不是单因素实验。

### 4.2 论文表 1 与表 2

- 表 1：同类/异类图像对的二分类准确率。30k、90k、150k 基础对，无增强分别为 90.61%、91.54%、91.63%；加八份仿射副本后为 91.90%、93.15%、93.42%。
- 表 2 的 **92.0%**：最佳卷积孪生网络在 400 次 20-way 1-shot 测试上的结果。论文没有披露这一结果对应的完整配对组合。

引用时必须写清是哪张表、哪种指标。把表 1 的 93% 当成 one-shot 准确率是常见错误。

### 4.3 本地复现的边界

本地论文尺寸 90k 无增强复现的成对验证为 85.17%，one-shot 为 61.00%；课程版 28×28 90k 无增强 one-shot 为 62.50%。原始论文的逐层超参数由作者用 one-shot 验证搜索得到，最优值未公开；本地使用重建设置。因此差距可能来自超参数、采样实例、增强随机序列以及实现细节，不能简单归因于“数据不够”。

## 5. 大作业五项任务的知识地图

\`\`\`mermaid
flowchart TD
    T1["任务1：Koch 孪生网络复现<br/>BCE + 同类分数"] --> T5["任务5：分析讨论"]
    T2["任务2：对比损失孪生网络<br/>绝对距离 + 间隔"] --> T5
    T3["任务3：三元组网络<br/>相对距离 + 采样"] --> T5
    T4["任务4：常规分类网络<br/>两种划分"] --> T5
    T3 --> EXT["困难样本挖掘 / ViT 扩展"]
    T4 --> EXT
\`\`\`

### 5.1 任务 1 · 复现 Koch

重点：共享编码器、绝对差、可学习加权、BCE、正负对生成、one-shot 验证选模、400 题正式测试。

课程还比较了配对预算（30k/90k/150k）和仿射副本。一个重要的实验教训是：当每轮有效对数固定时，扩大基础配对池与增加增强副本并不等价；训练耗时也随有效对数变化。

### 5.2 任务 2 · 对比损失

训练目标是
$$
L=y d^2+(1-y)\\max(0,m-d)^2,\\qquad d=\\|\\mathbf h_1-\\mathbf h_2\\|_2.
$$

课程用验证查询同时比较欧氏和曼哈顿距离，比较间隔 0.5/1.0/1.5，并做配对规模与仿射增强网格。三种子验证结果显示，1.5 在当前三档网格中占优；扩大基础配对从 30k 到 90k 在三个种子上方向一致地提高测试，但耗时约增至 3.2–3.3 倍。逐题检验未达到 5% 阈值，不能声称统计显著。

### 5.3 任务 3 · 三元组网络

训练目标：
$$
L=\\max(0,d_{ap}-d_{an}+m).
$$

课程比较固定随机采样、逐轮重采样、半困难负例，以及不同间隔。逐轮重采样提高了锚点–正例组合覆盖率：固定池覆盖约 36% 的合法组合，逐轮采样到第 10 轮约 98%。这是“组合覆盖”收益，与“每轮看到更多图像”不同。

半困难负例在早期更快达到验证门槛，但完整预算下最终结果未必优于逐轮随机。解释时要同时给出验证峰值、达到门槛的累计时间和正式测试。

### 5.4 任务 4 · 常规分类网络

- 方式 1：沿用字母表划分，分类头覆盖训练类；测试时取分类头前的特征做归一化最近邻。这类比 Matching Networks 的 Baseline Classifier。
- 方式 2：每类 12∶4∶4 划分，1,623 类共享标签空间，直接取 logits 最大类。

权重衰减 1e-4 与 5e-4 的对照显示：三个种子的验证均值支持 5e-4，但测试均值几乎不变；交叉熵一致下降而 Top-1 方向不一。这提醒我们：选择模型的指标与最终报告的指标可能不同，必须预先写清规则。

### 5.5 任务 5 · 分析讨论

分析需要把四类方法放在同一套 400 题上比较：

- 用验证集选每个模型的检查点；
- 用同一套测试题报告正确数；
- 逐题比较改对/改错数量；
- 用 Wilson 区间描述单个模型比例的不确定性；
- 用 McNemar 与分组置换检验评估两个模型差异；
- 把训练时间与准确率一起呈现，而不是只报最好成绩。

详见 [18](18-实验设计与统计推断.md)。

## 6. 阅读实验表格的顺序

课程实验记录中包含大量运行。建议按以下顺序读：

1. **先看协议**：输入尺寸、划分、每轮样本数、增强、种子、设备与精度；
2. **再看选模**：验证集是什么、选了哪个检查点和距离；
3. **然后看测试**：400 题还是 6,492 图，是否与其它行同题；
4. **最后看成本**：每轮中位耗时、累计耗时、是否含验证；
5. **检查改动数量**：一次只改一项的才是干净消融。

例如某行写“32×32、150k、正式测试 274/400”，另一行写“28×28、150k、271/400”。两者同时改变了输入尺寸与全连接输入宽度，因此只能说“这一组配置合计效果”，不能断言“32×32 单独带来 3 题提升”。

## 7. 同字母表 20-way 1-shot 扩展

在任务 1 的字母表划分上，用带局部匹配的共享编码器、40×40 输入、在线仿射与直角旋转增强、AdamW 训练，选定四直角视图后，Lake 400 题正式测试达到 393/400（98.25%）。这是**另一个训练协议和配置**，不是 Koch 原始网络的直接结果。引用时应注明：训练类别与测试类别按字母表不交叠，但测试字母表在本课程划分内；与国外文献不同协议的数字不可直接排名。

## 8. 从 todos.md 看后续对照该怎样读

大作业仓库的 \`todos.md\` 不是知识清单，而是**尚未完成的受控实验清单**。它列出的待办正好示范了怎样把一个笼统问题拆成可验证的对照：

- **81×81 尺寸对照**：改用 Koch 图 4 的有效卷积和池化，固定种子、配对预算、验证题与优化设置，只改输入尺寸与卷积布局；需要同时报告正式测试和逐轮耗时。
- **特征层 L2 与配对预算**：以已归档的 32×32/28×28 组为对照，一次只改特征层 L2 系数，或只把基础配对从 30k 增至 150k；按同一验证题选模，再报告 400 题测试。
- **ViT 结构、容量与训练方案**：固定闭集划分和种子，分别比较卷积入口/图块入口、CLS/等权平均/SeqPool、平移增强/AdamW、4 层/6 层、7×7/14×14 token、200/300 轮。

读这类待办时要抓住三件事：**固定条件是什么、唯一改动是什么、验证指标与成本是否同时报告**。未完成项不能写成结论；已完成项也要注明种子、设备和精度。详见 [18](18-实验设计与统计推断.md)。

## 9. 常见误区

1. **把 20-way 1-shot 当成 20 类 Softmax**。候选每次变化，类别训练时未见过。
2. **混淆表 1 成对准确率与表 2 one-shot 准确率**。分母和任务都不同。
3. **把 320 次验证当作正式测试**。验证用于选模，会偏乐观。
4. **跨协议比较百分比**。闭集 6,492 图与 400 道 20-way 题不可直接比较。
5. **把单次种子结果当普遍规律**。课程实验显示多个对照的方向随种子变化。
6. **忽略书写编号**。编号在字母表内标识书写者，跨字母表无法据此比较真实身份。

## 10. 小结

Omniglot 大作业的核心不是“调到最高分”，而是建立一套可核对的协议：严格划分、验证选模、独立测试、受控对照与统计解释。度量学习提供三种损失，常规分类提供两种协议，ViT 提供骨干扩展；它们必须在同一评测口径下比较。下一章解释 Transformer 的结构与课程中的消融结果：[注意力机制与视觉 Transformer](17-注意力机制与视觉Transformer.md)。
`,excerpt:" 单样本学习与 Omniglot 实验体系 这份讲义把 Koch 等（2015）的论文、课程大作业任务 1–5 和本地实验协议放在一条线上。目标不是记住某个准确率，而是能回答： 这道题在考什么、模型在训练什么、那个百分比来自哪套题 。 1. 少样本学习的基本术语 - N-way "},{id:"17-注意力机制与视觉Transformer",num:17,h1:"注意力机制与视觉 Transformer",title:"注意力机制与视觉 Transformer",content:`# 注意力机制与视觉 Transformer

> 大作业的扩展部分把任务 4 方式 2 的 CNN 骨干换成轻量 Transformer， Volcano 式地做了一组结构、读出与训练方案对照。这一章先讲清楚自注意力在算什么，再解释为什么“裸 ViT”在小图上表现不佳，以及卷积入口、平均读出和平移增强分别解决了什么问题。

## 1. 从 CNN 的归纳偏置说起

CNN 内置两条强先验：

1. **局部性**：相邻像素关系更可能有用；
2. **权重共享**：同一个模式可在不同位置出现。

这使 CNN 在小数据集上样本效率高。Transformer 的自注意力不预设局部性：任意两个位置可以直接交互。这带来更强的表达自由度，但也意味着需要更多数据或更强的正则/增强才能学好。

## 2. 自注意力：每个位置看所有位置

给定输入序列 $\\mathbf X\\in\\mathbb R^{L\\times d_{\\rm model}}$，$L$ 是 token 数。每个 token 通过三个线性映射得到
$$
\\mathbf Q=\\mathbf X\\mathbf W_Q,\\qquad
\\mathbf K=\\mathbf X\\mathbf W_K,\\qquad
\\mathbf V=\\mathbf X\\mathbf W_V.
$$

缩放点积注意力：
$$
\\operatorname{Attention}(\\mathbf Q,\\mathbf K,\\mathbf V)
=
\\operatorname{softmax}\\!\\left(\\frac{\\mathbf Q\\mathbf K^{\\mathsf T}}{\\sqrt{d_k}}\\right)\\mathbf V.
$$

逐步解释：

1. $\\mathbf Q\\mathbf K^{\\mathsf T}$ 的第 $(i,j)$ 项是位置 $i$ 与位置 $j$ 的匹配分数；
2. 除以 $\\sqrt{d_k}$ 防止点积随维度变大导致 softmax 饱和；
3. softmax 对第 $i$ 行的所有 $j$ 归一化，得到注意力权重；
4. 用权重对 $\\mathbf V$ 加权求和，得到位置 $i$ 的新表示。

一句话：**每个位置根据内容相关性，从所有位置重新聚合信息**。

### 2.1 多头注意力

单头注意力只能学一种关系。多头注意力把通道分成 $h$ 组，各自做注意力后拼接：
$$
\\operatorname{MultiHead}(\\mathbf X)
=
\\operatorname{Concat}(\\mathbf H_1,\\dots,\\mathbf H_h)\\mathbf W_O.
$$

课程 ViT 用 4 个注意力头。不同头可能关注不同局部/全局关系，但不保证每个头都有清晰语义。

### 2.2 位置编码

自注意力本身对 token 顺序不敏感（置换等变）。若不提供位置信息，模型不知道哪个块在左上、哪个在右下。常见做法是在 token 上加位置向量：
$$
\\mathbf X'=\\mathbf X+\\mathbf E_{\\rm pos}.
$$

可用固定正弦编码或可学习位置嵌入。课程的小图 ViT 使用可学习位置参数。

### 2.3 编码器块

一个标准 Transformer 编码器块包含：

\`\`\`text
LayerNorm → 多头自注意力 → 残差连接
LayerNorm → 前馈网络 MLP → 残差连接
\`\`\`

残差连接给梯度提供直通路径；LayerNorm 稳定各 token 的特征尺度。前馈网络通常先升维再降维，课程配置中使用 512 维隐藏层。

下面这张图把这一节的注意力权重与第 3 节的 ViT 流程并排放在一起：左半看单个 token 把权重分给了谁，右半看图像怎样被切成 patch 并当作序列处理。

![图 17-1 注意力机制与视觉 Transformer](images/fig17-01-attention-vit.png)

> **图 17-1**　左：以「建筑」这一行为例，自注意力把权重主要分给了它自己（0.55），其余分给道路 0.20、天空 0.15、树木 0.10；公式即 $\\operatorname{Attention}(Q,K,V)=\\operatorname{softmax}(QK^{\\mathsf T}/\\sqrt{d_k})V$。右：ViT 把图像切成 4×4 的 patch，拉平后线性投影成 token 向量，加上位置嵌入与 CLS token，送入 $L$ 层 Transformer 编码器，最后接分类头。**读图要点**：Q、K、V 都由同一个输入经线性变换得到；复杂度是 $O(n^2)$，token 数翻倍则计算量翻四倍。**容易看错的地方**：小图上裸 ViT 往往不如 CNN——它缺少局部性先验，需要更多数据或更强的增强；做对比时必须对齐容量、token 网格与训练预算，否则不是单因素对照。

## 3. ViT：把图像变成 token 序列

Dosovitskiy 等（2021）的 Vision Transformer 做法：

1. 把 $H\\times W$ 图像切成不重叠的 $P\\times P$ 图块；
2. 每个图块展平后线性投影为 $d$ 维向量；
3. 加上位置嵌入；
4. 额外加入一个可学习的 CLS token；
5. 送入多层 Transformer 编码器；
6. 用 CLS 位置的输出接分类头。

课程输入 28×28，图块 4×4，得到 $7\\times7=49$ 个图像 token，加 CLS 共 50 个 token，4 层编码器，4 个注意力头，512 维前馈层，128 维特征。

### 3.1 为什么裸 ViT 在小图上弱

- 4×4 线性投影把每个块单独映射，缺少卷积的局部平滑与重叠感受野；
- 小数据下位置与内容关系难以稳定学习；
- CLS 需要从 50 个 token 中汇总信息，训练早期信号弱。

课程实验中，原始 ViT 验证 65.62%、测试 64.19%；同样数据下的 CNN 基线为 71.95%／71.03%。解析器会把 ViT 早期低 Top-1 与交叉熵一起解释：模型可能在提高正确类概率的同时尚未把它排到第一。

## 4. 三种结构改动

### 4.1 卷积入口

Xiao 等（2021）指出早期卷积有助于视觉 Transformer 优化。课程用两层 3×3、步长 2 的卷积（中间 GELU）替代单次图块线性投影，生成 7×7 图像 token。

卷积入口保留了：

- 重叠感受野；
- 局部平移等变倾向；
- 参数共享。

这使模型在小图上更容易学到稳定的早期特征。课程中卷积入口保留 CLS 后，验证从 65.62% 升到 74.20%，测试从 64.19% 升到 73.07%。在水平平移 1 像素的诊断中，卷积入口改判数也少于原始 ViT。这些是同一划分、同一预算下的本地结果，不等同于 ImageNet 论文的普遍结论。

### 4.2 读出方式：CLS、等权平均、SeqPool

原始 ViT 用 CLS 位置输出作分类特征。替代方案是对图像 token 做汇总：

- **等权平均**：
  $$
  \\mathbf h=\\frac1L\\sum_{i=1}^{L}\\mathbf z_i,
  $$
  只对图像 token 求平均，CLS 仍参与注意力编码。

- **SeqPool（CCT）**：用共享线性层给每个 token 打分，再在 token 维做 softmax 并加权求和：
  $$
  a_i=\\frac{e^{\\mathbf w^{\\mathsf T}\\mathbf z_i}}{\\sum_j e^{\\mathbf w^{\\mathsf T}\\mathbf z_j}},
  \\qquad
  \\mathbf h=\\sum_i a_i\\mathbf z_i.
  $$
  分数层从零初始化，初始等价于等权平均。

课程结果：固定卷积入口时，等权平均验证 75.08%，CLS 74.20%，SeqPool 73.07%。前 151 轮内等权平均与 CLS 的最高验证只差 3 张图，优势主要出现在更长的训练阶段。参数量方面，SeqPool 只多 128 个打分参数，因此差异主要来自读出机制与训练动态，而非容量。

### 4.3 训练方案与增强

固定卷积入口＋等权平均后，课程比较：

- 无增强 SGD；
- 训练图每轴随机平移 −1/0/1 像素，SGD；
- AdamW + 预热 + 余弦衰减 + 权重衰减 0.01。

平移增强组验证 81.85%、测试 80.96%，比无增强测试多 475 张；AdamW 组为 45.44%／43.27%。这说明在小图字符识别中，轻微的平移不变性非常有效；而 AdamW 这一整套配方在该设置下明显落后。由于优化器、学习率、调度和权重衰减同时变化，不能把落差单独归因于 AdamW。

### 4.4 容量、token 网格与训练预算

以卷积入口＋等权平均＋平移的 200 轮模型为基线（验证 81.85%，测试 80.96%）：

- 6 层编码器：测试 80.99%，每轮时间约 1.62 倍；
- 14×14 token 网格：图像 token 从 49 增至 196，加 CLS 后 197 个，测试 79.85%，每轮时间约 5.82 倍；
- 从 200 轮续训到 300 轮：验证 82.98%、测试 82.27%，在验证第 276 轮达峰。

自注意力复杂度随 token 数的平方增长，位置对数从 $50^2/2$ 量级增至 $197^2/2$ 量级，约 15.5 倍，这解释了密网格的巨大成本。

## 5. CNN 与 Transformer 的成本对照

| 模型 | 参数量级 | 课程测试准确率 | 主要优势 | 主要代价 |
| --- | ---: | ---: | --- | --- |
| CNN 基线 | ~1.02M | 71.03% | 训练快、小数据效率高 | 全局关系建模较弱 |
| 裸 ViT | ~1.01M | 64.19% | 全局交互灵活 | 小图优化困难 |
| 卷积入口 + 平均读出 + 平移 + 续训 | ~1.03M | 82.27% | 局部先验 + 全局建模 + 增强 | 训练时间更长 |

课程中最终 ViT 方案的累计耗时约 36.5 分钟，CNN 约 7.2 分钟；报告成本时应说明是否包含验证与续训历史。

## 6. 与遥感任务的联系

- 高分辨率遥感影像中，地物关系常跨越较大范围（道路—建筑—绿地），自注意力的全局交互有潜力；
- 但遥感数据标注成本高、场景与传感器差异大，裸 ViT 往往需要预训练或强增强；
- 卷积入口 ViT、Swin 的窗口注意力等设计都在尝试把局部性与全局建模结合；
- 小图字符实验的结论不能直接外推到大尺度遥感影像，需按数据规模与任务重新验证。

## 7. 常见误区

1. **认为注意力权重等于解释性**。注意力权重高只说明信息聚合强，不必然等价于因果重要性。
2. **把 CLS 当作必须由数据学出的特殊向量**。等权平均读出在很多小图任务上同样有效。
3. **认为 token 越多越好**。注意力成本随 token 数平方增长，课程 14×14 网格成本激增但测试下降。
4. **把 AdamW 组结果归因于单一优化器**。该组同时改变了学习率、调度与权重衰减。
5. **跨协议比较 ViT 与 CNN 数字**。课程 ViT 扩充只在 1,623 类闭集划分上评测，不能与 20-way 1-shot 成绩混比。

## 8. 小结

Transformer 用自注意力替代卷积的局部先验，换取更灵活的全局交互；ViT 把图像切块成序列，用 CLS 或 token 汇总做分类。课程实验说明：在小图、小数据条件下，卷积入口、等权平均与轻微平移增强比单纯加深或加密 token 更有效。下一章学习怎样把这些对照讲成严谨结论：[实验设计与统计推断](18-实验设计与统计推断.md)。
`,excerpt:" 注意力机制与视觉 Transformer 大作业的扩展部分把任务 4 方式 2 的 CNN 骨干换成轻量 Transformer， Volcano 式地做了一组结构、读出与训练方案对照。这一章先讲清楚自注意力在算什么，再解释为什么“裸 ViT”在小图上表现不佳，以及卷积入口、平"},{id:"18-实验设计与统计推断",num:18,h1:"第 18 章　实验设计与统计推断",title:"实验设计与统计推断",content:`# 第 18 章　实验设计与统计推断

> 本章回答一个让很多初学者困惑的问题：准确率从 76% 涨到 78%，到底算"有提升"还是"看运气"？先修：[第 1 章](01-机器学习基本概念与评估.md)（评估指标与划分）、[第 3 章](03-数学基础二-概率统计与最优化.md)（概率与分布）、[第 12 章](12-深度学习训练-优化正则与归一化.md)（训练诊断）。读完应会做受控对照、记录可复现信息、用 Wilson 区间描述单次比例的不确定性、用精确 McNemar 与分组置换检验比较同一套测试题、用 Holm 校正控制多重比较，并识别"单次提升不等于显著"这类常见误用。
>
> 口径声明：本章引用的 400 题、320 题、6492 图等课程数字，都是**特定随机种子、特定配置、特定评测口径下的实测记录**，用来演示方法，不是普适结论。文献中的 92.0% 是 Koch 等（2015）表 2 的论文结果，不是本课程实测值。

## 1. 为什么需要这一章

第 9～16 章讲的是"怎么训练一个模型"，但科研和工程里更常问的是"新模型是否真的比旧模型好"。如果只跑一次、看一个准确率就下结论，至少有三个漏洞：

1. 提升可能来自随机初始化、采样顺序等**随机波动**；
2. 提升可能来自同时改了多个因素，**归因不清**；
3. 即便方向一致，样本量有限时，几个百分点的差异可能落在**抽样噪声**范围内。

课程大作业（[第 16 章](16-单样本学习与Omniglot实验体系.md)）提供了很好的练兵场：同一个 20-way 1-shot 测试集固定为 400 题，同一个闭集测试固定为 6492 张图，同一批字母表可重复比较。本章就以这些口径为例，讲怎么把"看起来更好"变成"有据可查地更好"。

## 2. 受控变量与消融

**受控变量**原则：一次只改变一个因素，其余条件保持一致。课程中把"改成什么"和"和谁比"写得很细——例如比较任务 2 的配对规模 30k→90k 时，固定间隔 1.5、batch 128、优化器、验证查询、数据划分、设备与精度，只改每轮的图像对数量。

**消融（ablation）**是从完整方案中逐个去掉组件，看每个组件的贡献。课程 Transformer 扩展就是分层消融：先比较图块入口与卷积入口，再固定卷积入口比较 CLS / 等权平均 / SeqPool 三种读出，再固定读出比较平移增强与训练方案（[第 17 章](17-注意力机制与视觉Transformer.md)）。这种"逐层固定"的设计让你能说清收益来自哪一步，而不是笼统地说"新方案更好"。

注意两个陷阱：

- 有些对照**同时改了多个量**。例如 28×28 与 105×105 的对照里，输入尺寸、卷积核、特征图大小、全连接规模、设备与数值精度一起变化；此时只能说"这套配置整体更好"，不能说"分辨率单独带来多少提升"。
- 有些"消融"实际是**换任务**。成对验证（same/different 二分类）与 20-way 1-shot（在 20 个候选里选一个）分母不同、难度不同，不能直接当作同一指标的两种设置。

课程里几个对照的"固定 / 改变"可以列成表：

| 想回答的问题 | 固定的量 | 唯一改变的量 |
| --- | --- | --- |
| 配对规模是否有用 | 间隔、batch、优化器、设备、精度、验证题 | 每轮 30k 对 / 90k 对 |
| 间隔取多少 | 配对方案、种子、其余训练设置 | $\\alpha=0.5/1.0/1.5$ |
| 输入分辨率的影响 | 结构、batch、精度、训练预算尽量对齐 | 28×28 / 105×105 |
| 半困难挖掘是否更快 | 锚点、正例、模型、验证题 | 随机负例 / 部分挖掘 |

第三行尤其要警惕：两组的卷积核、特征图大小、全连接规模和设备精度都没能完全一致，所以只能解读为"整套配置"的对比。

## 3. 可复现记录：种子、设备、精度

一次实验至少应保存以下信息，缺一项就可能无法复现或归因：

| 类别 | 应记录内容 |
| --- | --- |
| 随机性 | 随机种子（初始化、采样、划分、增强各用哪个流） |
| 硬件 | CPU / GPU / MPS 型号，运行环境 |
| 数值 | FP32 / FP16 AMP / channels-last 等精度与布局设置 |
| 数据 | 划分文件、配对清单、测试题清单、预处理与标准化统计量来源 |
| 训练 | batch size、优化器、学习率调度、轮数、早停耐心 |
| 选择 | 用哪个验证指标选检查点、并列时怎么打破 |
| 软件 | 框架与依赖版本、配置快照 |

课程的做法是把这些写进每次运行的 \`config.json\` / \`environment.json\` / \`training.csv\`。例如任务 1 的 28×28 Mac MPS FP32 组与 105×105 Win11 CUDA AMP 组，设备在 \`training.device\` 与精度设置里同时变化；如果不记录，事后就无法解释 40 秒/轮与 184 秒/轮的差距来自哪里。

**多种子不是装饰**：更换 \`seed\` 往往同时改变初始化、采样与验证查询。因此"同种子内配对"和"跨种子汇总"是两种不同的比较，前者控制更多变量，后者描述波动范围，两者都要报告。

## 4. 验证选参与独立测试

最容易被违反的一条规矩：**验证集用来选超参数和检查点，测试集只在最终评估时用一次**。

课程流程把这条规矩落到了代码顺序里：

1. \`prepare\` 划分 train / val / test，并用**训练集**计算标准化均值和方差；
2. 每个检查点在固定的 320 题验证查询上评估，按验证正确数（或 macro-F1）选最佳权重；
3. 任务 2 还在验证题上比较欧氏与曼哈顿距离，按验证结果选定距离；
4. 只有 \`evaluate\` 阶段才读取官方 400 题测试清单，且**不参与选模、不选阈值、不选距离**。

若反复在测试集上试配置、挑最好的那一次报告，测试集就被"用坏了"：你报告的是多次尝试中的最优值，而不是模型的泛化能力。这叫**测试集过拟合**，是比过拟合训练数据更隐蔽的泄漏。

另一个细节：课程里 320 题是固定种子生成的验证查询，400 题是 Lake 公开的固定测试清单；闭集方式则是 6492 张验证图与 6492 张测试图（两类共享 1623 个类别）。分母不同时，必须分别报告，不能混算。

## 5. 多种子：均值与离散度

单次运行的数字只是一个样本。课程在 seed 42、43、44 上做同条件复测，用**均值 + 样本标准差**描述波动：

- 任务 2 配对数 30k→90k，三个种子测试分别 +3.25、+1.75、+3.25 个百分点；均值 +2.75，样本标准差约 0.87 个百分点。
- 任务 3 间隔 0.2→0.5，三个种子分别 +4.00、0.00、+1.25；均值 +1.75，标准差约 2.05。

样本标准差用 $\\displaystyle s=\\sqrt{\\frac{1}{m-1}\\sum_{j=1}^{m}(x_j-\\bar x)^2}$，$m=3$。它衡量的是"换种子后结果会散到什么程度"，不是置信区间——三个种子不足以可靠估计总体分布。

更重要的是看**方向是否一致**：任务 2 三个种子验证与测试都同向；任务 4 方式 1 的权重衰减在 seed 43 验证反向，三种子测试只多答对 7、4、4 题，因此课程结论是"现有证据不足以统一改用该配置"。这就比"seed 42 提升了 1.75 个百分点，所以采用"稳健得多。

### 5.1 换划分与换种子是两类不同的问题

- **换种子**：改变初始化、采样顺序与验证查询，但测试题单不变 → 用同题配对检验与多种子差值衡量。
- **换划分/换题单**：改变测试内容本身 → Wilson 区间仍只针对新题单的比例，不能回答"换一批题会不会变"。

课程任务 4 方式 2 按书写编号做 12:4:4 划分，三份划分共享全部 1623 类；若更换划分，应重新选模再测试，而不是只重算区间。20-way 1-shot 的 400 题是固定题单、被多个模型反复使用，闭集的 6492 张也是固定的，因此同题配对检验才有意义。

## 6. Wilson 置信区间

对固定模型在 $n$ 题上答对 $k$ 题，最朴素的估计是 $\\hat p=k/n$，但点估计没告诉我们对它有多大把握。正态近似区间在小样本或 $p$ 接近 0/1 时表现差；**Wilson 区间**在课程使用的 $n=400$、$n=6492$ 口径下更可靠。

对置信水平 $1-\\alpha$，$z=z_{1-\\alpha/2}$（95% 时 $z\\approx1.96$），令

$$
\\tilde p=\\frac{k+z^{2}/2}{n+z^{2}},
$$

Wilson 区间为

$$
\\left[
\\tilde p-\\frac{z}{n+z^{2}}\\sqrt{\\frac{k(n-k)}{n}+\\frac{z^{2}}{4}},\\quad
\\tilde p+\\frac{z}{n+z^{2}}\\sqrt{\\frac{k(n-k)}{n}+\\frac{z^{2}}{4}}
\\right].
$$

课程示例（seed 42、特定配置下的实测值）：

- 任务 3 逐轮重采样 346/400 = 86.50%，95% Wilson 区间约 [82.80%, 89.50%]；
- 任务 2 的 304/400 = 76.00%，区间约 [71.58%, 79.93%]。

两条区间有重叠，提示"86.50% 比 76.00% 高 10 个百分点"这个差本身需要进一步检验；区间重叠不等于差异不显著，区间不重叠也不等于一定显著，正式判断看第 7、8 节。

Wilson 区间的边界要讲清：它只描述**固定检查点在二项抽样假设下**的不确定性；没有计入同字母表共用候选集造成的题目相关性，也没有涵盖重新训练带来的波动。因此它不等于"模型真实准确率的全部不确定性"。

把 346/400 逐步代入公式（$\\hat p=0.865,\\ z=1.96,\\ z^2=3.8416,\\ n=400$）：

- 中心 $\\tilde p=(346+1.9208)/(400+3.8416)\\approx0.8615$；
- 根号内 $346\\times54/400+3.8416/4=46.71+0.9604=47.6704$，开方约 $6.904$；
- 半宽 $1.96/403.8416\\times6.904\\approx0.0335$；
- 区间 $[0.8615-0.0335,\\ 0.8615+0.0335]\\approx[82.80\\%,89.50\\%]$。

可见中心 $0.8615$ 与点估计 $0.865$ 并不相等：Wilson 区间不是"点估计 ± 对称宽度"，它的中心被轻微拉向 $0.5$，这正是它在边界附近更可靠的原因。

区间宽度、逐题配对与分组置换这三件事可以放在一张图里对照：区间只回答"单个准确率有多不确定"，后两者回答"两个模型的差是否可信"。

![图 18-1 统计推断三件套：区间、配对检验、分组置换](images/fig18-01-statistics.png)

> **图 18-1**　左：$n=100/400/2000$ 三条 Wilson 95% 区间的宽度随观测准确率变化，$p$ 越靠近 0 或 1 区间越窄，400 题在 73% 处区间约 ±4.4 个百分点，所以 2–3 点的差异不能当作真实提升。中：同一批 400 题的 McNemar 2×2 表，只有 b（A 对 B 错）与 c（A 错 B 对）两格携带信息，a（两模型都对）与 d（两模型都错）不参与，原假设是 b=c。右：按字母表分组的置换分布，观测差值 5.4 个百分点落在尾部，双侧 $p\\approx0.0107$。**读图要点**：区间重叠不等于差异不显著，判断差值要回到配对检验与分组检验。**容易看错的地方**：本图的 b/c 记法与第 7 节表格相反（图 b=A 对 B 错，第 7 节 b=A 错 B 对），但检验只看不一致两格的不对称，交换记号不改变结论；右图是把字母表归属打乱后重算差值，题目不独立时它比逐题检验更稳妥。

## 7. 精确 McNemar 检验

要比较两个模型在**同一套测试题**上的表现，配对检验比分别看两个区间更有力。把每道题的判定结果列成 $2\\times2$：

|  | 模型 B 对 | 模型 B 错 |
| --- | --- | --- |
| **模型 A 对** | 共同对 $a$ | A 对 B 错 $c$ |
| **模型 A 错** | A 错 B 对 $b$ | 共同错 $d$ |

只有 $b$（改对）与 $c$（改错）提供比较信息。精确 McNemar 的原假设是"改对与改错的概率相同"，即 $b\\mid(b+c)\\sim\\mathrm{Binomial}(b+c,\\,0.5)$；双侧 $p$ 值为

$$
p= \\min\\!\\Big(1,\\;2\\min\\big[\\Pr(X\\le b),\\ \\Pr(X\\ge b)\\big]\\Big),\\qquad X\\sim\\mathrm{Binomial}(b+c,0.5).
$$

课程示例（同一套 400 题，特定种子与配置）：

- 任务 1 增加评分层 L2：改对 66、改错 58，净多 8 题，精确 McNemar $p=0.530$——净增 2 个百分点，但证据很弱。
- 任务 3 由固定三元组改为逐轮重采样（seed 42）：改对 49、改错 18，$p=0.000194$——这次改对明显多于改错。
- 任务 2 的 30k→90k（seed 42）：改对 32、改错 19，$p=0.0919$——没到 5% 阈值。

把 66/58 那组代入：$b+c=124$，$X\\sim\\mathrm{Binomial}(124,0.5)$，较小尾概率约为 $0.265$，双侧 $p\\approx2\\times0.265=0.530$。改对 66、改错 58 的净差只有 8 题，相对于 124 次改判几乎对称，所以 $p$ 很大。

再看 49/18 那组：$b+c=67$，$\\Pr(X\\le18)$ 已经很小，双侧 $p\\approx1.94\\times10^{-4}$。两组净差分别是 8 题和 31 题，但更关键的是**改判中的不对称程度**：后者明显偏向改对，证据强得多。

注意：$b$ 与 $c$ 的**净差**才决定方向，绝对数量大不代表显著；如果两个模型在不同题目上测试（不是配对），就不能用 McNemar。

## 8. 按字母表分组置换检验

McNemar 假设各题独立，但同一字母表的 20 道题共享候选集，可能存在相关性。课程做了一个敏感性检查：把**同一个字母表内所有题目的差值一起翻转符号**，看总差值是否还那么极端。

做法是：对字母表 $g=1,\\dots,G$（测试口径下 $G=10$，每个字母表 40 题）计算净差 $d_g$，统计量 $S=\\left|\\sum_g d_g\\right|$；在原假设下组内两模型判定可交换，随机给每个 $d_g$ 乘 $\\varepsilon_g\\in\\{+1,-1\\}$，共 $2^{10}=1024$ 种翻转（可枚举或蒙特卡洛近似），双侧 $p=\\#\\{S_{\\rm perm}\\ge S_{\\rm obs}\\}/1024$。

课程示例中，任务 2→任务 3 逐轮重采样（seed 42）逐题 McNemar $p=1.97\\times10^{-6}$，按字母表置换 $p=0.0156$；seed 43 对应为 $2.97\\times10^{-5}$ 与 $0.0547$。两个种子在分组检验下的证据强度不同，说明结论要连同分组结构一起读。

这个检验的前提是**组内可交换**：如果字母表本身与处理效应相关，翻转就不合理。它是一个敏感性分析，不是"更权威的检验"。

## 9. Holm 校正与多重比较

当你同时做很多次检验（例如 27 组间隔比较），即使每组都按 5% 判定，整体出现至少一次假阳性的概率也远高于 5%。**Holm 校正**控制族系错误率（FWER），做法简单：

1. 把 $m$ 个 $p$ 值从小到大排序 $p_{(1)}\\le\\cdots\\le p_{(m)}$；
2. 计算调整后 $p_{(i)}^{\\rm adj}=\\max_{j\\le i}\\big[(m-j+1)p_{(j)}\\big]$，并截断在 1 以内；
3. 从 $i=1$ 开始按顺序判断，遇到第一个 $p_{(i)}^{\\rm adj}\\ge\\alpha$ 就停止，其后全部不拒绝。

课程在任务 2 的间隔网格上做了 27 项逐题比较和 27 项字母表分组比较，分别做 Holm 调整后，**各自的调整后 $p$ 都未低于 0.05**。因此课程明确说：这些结果不足以断言"某一档间隔在测试集上显著优于另一档"，尽管从单点看某些组合的名义 $p$ 很小。

两点提醒：Holm 控制的是"至少一个假阳性"的概率，与 FDR 类方法目标不同；表中多数 $p$ 是**名义值、未做校正**，不能把"名义 $p<0.05$"直接写成"校正后显著"。

## 10. 训练曲线与过拟合诊断

单看最终准确率会错过很多信息。课程把训练损失、验证损失和验证准确率一起记录：

- 任务 2（seed 42，90k 无增强）从最佳轮到末轮，训练损失约 0.207→0.067，验证损失约 0.291→0.343，验证准确率回落——典型的过拟合迹象：训练一直在变好，验证反而变差。
- 任务 4 方式 2 的最佳轮训练准确率已接近 100%、训练交叉熵约 0.00056，验证交叉熵仍有 2.11——训练集被记住，泛化差距明显。
- 还可交叉验证交叉熵与 Top-1 的不同走向：课程中权重衰减增大后，三种子交叉熵都下降（正确类概率整体提高），但 Top-1 正确数有增有减。两个指标回答的是不同问题。

诊断时建议同时看：训练/验证损失是否分岔、是否在固定轮次预算内到达同一门槛、检查点是否取自验证峰值而非末轮、学习曲线是否对种子敏感。课程对"半困难挖掘"的结论就是典型：它的验证峰值未必更高，但**更早达到 250/320 的门槛**，这在有限训练预算下是有价值的信息——前提是把"到达门槛的时间"和"最终上限"分开报告。

## 11. 报告规范清单

一份可复核的实验报告，至少应包含：

1. **任务与口径**：这是成对验证、20-way 1-shot，还是闭集分类？分母是多少（400 / 320 / 6492）？
2. **配置**：种子、设备、精度、划分、训练预算、选择规则，以及配置快照路径。
3. **主结果**：验证选参过程 + 独立测试最终结果，分别报告，不混用。
4. **不确定性**：固定模型的 Wilson 区间；同题比较用精确 McNemar + 按组置换；多种子用均值与离散度。
5. **多重比较**：说明检验总数与是否做 Holm（或别的）校正。
6. **消融**：每次只改一个因素；多因素同改时明确说"整套配置"的对比。
7. **局限**：单种子、单设备、固定测试题、缺少某类对照等，都要写明。

## 12. 常见误区

1. **"测试准确率提升了，所以显著"**：单次提升只说明差值方向，显著性要看配对检验与不确定性。
2. **"测试集可以反复用，反正只是评估"**：反复用测试集挑配置会造成测试集过拟合；测试集不参与选模、选阈值、选距离。
3. **"Wilson 区间包含了训练随机性"**：它只描述固定模型的二项比例，不含重新训练的波动，也不含题目相关。
4. **"两组准确率各算一个区间，区间不重叠才显著"**：这是错误判据；同题比较应用配对检验。
5. **"McNemar 用两组的总正确数相减即可"**：必须用逐题改对 $b$ 与改错 $c$，且要求同一套题、逐题配对。
6. **"按字母表置换检验比 McNemar 高级，结果一定更可信"**：它只是相关性敏感性检查，依赖组内可交换假设。
7. **"名义 $p<0.05$ 就是校正后显著"**：多比较时必须说明是否做 Holm 等校正。
8. **"三个种子的均值就是真实性能"**：三点是描述性汇总，样本太小，不能当总体期望。
9. **"把 92.0% 当成本课程成绩"**：那是 Koch 等（2015）文献值；课程实测值须注明种子与口径。
10. **"400 题和 6492 图的准确率可以直接比"**：任务不同、分母不同、难度不同，指标不可混比（详见 [第 19 章](19-遥感与小作业综合实践.md)）。

## 13. 小结

- 受控变量与消融让归因清晰；同时改多因素时只能说"整套配置"的对比。
- 种子、设备、精度、划分、选择规则必须记录；验证负责选参，测试只在最终用一次。
- 多种子报告均值与离散度，并看方向一致性；单种子结论要注明范围。
- Wilson 区间描述固定模型的比例不确定性；同题比较用精确 McNemar，按字母表分组置换作相关性敏感性检查，多比较用 Holm 校正。
- 训练曲线要与指标一起看：训练损失下降而验证回升是过拟合信号；到达门槛的时间与最终上限是两个问题。
- 最重要的一句话：**单次提升不等于统计显著，测试集不能用多次**。

## 14. 延伸阅读 / 下一章

统计方法的形式定义见 [第 3 章](03-数学基础二-概率统计与最优化.md)，评估指标和划分原则见 [第 1 章](01-机器学习基本概念与评估.md)。本章例子全部来自课程大作业（[第 16 章](16-单样本学习与Omniglot实验体系.md)）与 Transformer 扩展（[第 17 章](17-注意力机制与视觉Transformer.md)）；下一章 [第 19 章](19-遥感与小作业综合实践.md) 把这些规范落到四个小作业与 SAT-6 遥感实践上。文献入口见 [第 20 章](20-学习方法与资源索引.md)。
`,excerpt:' 第 18 章 实验设计与统计推断 本章回答一个让很多初学者困惑的问题：准确率从 76% 涨到 78%，到底算"有提升"还是"看运气"？先修： 第 1 章 01-机器学习基本概念与评估.md （评估指标与划分）、 第 3 章 03-数学基础二-概率统计与最优化.md （概率与分布'},{id:"19-遥感与小作业综合实践",num:19,h1:"第 19 章　遥感与小作业综合实践",title:"遥感与小作业综合实践",content:`# 第 19 章　遥感与小作业综合实践

> 本章把课程四个小作业串成一条知识主线：贝叶斯鸢尾花 → 决策树 → MNIST 全连接/CNN → SAT-6 四通道遥感与孪生网络。先修：[第 4 章](04-贝叶斯分类器与朴素贝叶斯.md)、[第 5 章](05-决策树与集成学习.md)、[第 10 章](10-神经网络-前向传播与反向传播.md)、[第 11 章](11-卷积神经网络-从矩阵到特征学习.md)、[第 15 章](15-度量学习-孪生对比与三元组网络.md)。读完应能把"模型怎么做"和"实验怎么判"接到一起：知道 SAT-6 的 28×28×4 数据怎么进网络、孪生关系任务和六分类任务差在哪、为什么先划分再配对、为什么 macro-F1 比准确率更适合不平衡类别，以及为什么不同任务的指标不能混比。

## 1. 四个小作业的知识主线

四个小作业不是四道孤立的编程题，而是同一套问题的四个切面：

| 小作业 | 核心问题 | 对应章节 |
| --- | --- | --- |
| 贝叶斯鸢尾花 | 已知先验与类条件密度，如何做最小错误率决策 | [第 4 章](04-贝叶斯分类器与朴素贝叶斯.md) |
| 决策树（销售数据） | 如何用熵/基尼自动找分裂，如何剪枝与集成 | [第 5 章](05-决策树与集成学习.md) |
| MNIST 全连接与 CNN | 从矩阵乘法到局部连接、权值共享，数据流怎么走 | [第 10 章](10-神经网络-前向传播与反向传播.md)、[第 11 章](11-卷积神经网络-从矩阵到特征学习.md) |
| SAT-6 四通道遥感 | 多波段图像、孪生关系学习、特征复用与不平衡评估 | [第 15 章](15-度量学习-孪生对比与三元组网络.md)、本章 |

共同的主线是：**同一批数据，换表示、换模型、换任务定义，结论会变**。因此每一步都要说清"输入是什么、标签是什么、指标的分母是什么"。课程主 README 也明确提醒：不同实验用不同数据与评价任务，指标不宜直接横向比较。

从难度上看，这四个作业也是递进的：前两个在**手工设计的特征**上做决策，适合建立概率与树结构的直觉；MNIST 开始让模型**自己学特征**，但仍用规整的灰度图；SAT-6 则叠加了多波段、空间相关、类别不平衡和关系学习四重现实约束。越往后，"模型结构"越不是唯一难点——数据怎么划分、任务怎么定义、指标怎么选，同样决定结论。

## 2. 贝叶斯鸢尾花：从先验到后验

鸢尾花小作业用手写实现估计每类的先验概率 $P(c)$ 与每个特征在类内的分布（常假设高斯），再用贝叶斯公式算后验：

$$
P(c\\mid\\mathbf x)=\\frac{p(\\mathbf x\\mid c)\\,P(c)}{\\sum_{c'}p(\\mathbf x\\mid c')P(c')},
$$

按后验最大分类即最小错误率决策。项目同时对照 scikit-learn 的 \`GaussianNB\`，目的是验证"手算的每一步对应库里的哪个量"，而不是比谁的代码短。

要记住的严谨点：朴素贝叶斯假设**类内特征条件独立**，鸢尾花四个特征并不真的独立，但分类仍可能可用；离散特征需要拉普拉斯平滑防止零概率；连续特征的方差估计在小样本下不稳。这些细节在 [第 4 章](04-贝叶斯分类器与朴素贝叶斯.md) 展开。

小例子：若三类先验相同，某个样本的第三类似然 $p(\\mathbf x\\mid c_3)$ 是另两类的三倍，则后验中第三类也约为另类的三倍，归一化为 $3/5$。注意这里比较的是**似然 × 先验**，不是单独看某个特征的取值；若把先验改成高度倾斜，结论可能翻转——这正是贝叶斯框架提醒我们别忽略类别分布的地方。

## 3. 决策树：从销售数据到集成

决策树小作业基于销售数据，手写实现递归分裂与预测，并与 scikit-learn 版本对照。核心是三件事：

- **分裂准则**：ID3 用信息增益，C4.5 用增益率（抑制偏向取值多的属性），CART 用基尼指数；
- **递归与剪枝**：不断选最佳属性分裂，直到纯节点或达到停止条件；剪枝用验证集控制复杂度，防止把噪声也记住；
- **连续值与重要性**：连续属性要找最佳切分阈值；变量重要性可由分裂带来的不纯度下降累计得到。

单棵树方差大，Bagging 与随机森林通过重采样 + 随机选特征降低方差，AdaBoost 通过逐步调整样本权重关注错分样本。偏差方差的角度见 [第 5 章](05-决策树与集成学习.md) 与 [第 12 章](12-深度学习训练-优化正则与归一化.md)。

## 4. MNIST：全连接与 CNN 的对照

两个 MNIST 小作业都用 NumPy 从零实现，不依赖深度学习框架，正好把 [第 10 章](10-神经网络-前向传播与反向传播.md) 与 [第 11 章](11-卷积神经网络-从矩阵到特征学习.md) 的公式跑一遍。

**全连接网络（mnistTest）** 默认结构是 $784\\to128\\to64\\to10$：隐藏层 Sigmoid，输出层 Softmax + 交叉熵，Xavier 正态初始化，15 个 epoch，batch 128，学习率 0.5，随机种子 42。原始 60000 训练样本随机划出 10000 作验证，10000 测试集只在训练结束后评估一次。其反向传播按样本为行组织矩阵：$\\mathbf Z=\\mathbf A\\mathbf W+\\mathbf b$，输出层梯度 $(\\mathbf P-\\mathbf Y)/B$，再逐层回传 $\\nabla_{\\mathbf W}=\\mathbf A^{\\mathsf T}\\boldsymbol\\Delta$。

**卷积网络（mnist-cnn）** 保留空间结构，用 NCHW 张量：

\`\`\`text
输入 (N,1,28,28)
  → 3×3 卷积 8 核 + ReLU + 2×2 最大池化   (N,8,14,14)
  → 3×3 卷积 16 核 + ReLU + 2×2 最大池化  (N,16,7,7)
  → 展平 → 全连接 784→64 → ReLU → 全连接 64→10 logits
  → Softmax + 交叉熵
\`\`\`

默认配置 \`channels=[8,16]\`、\`hidden_size=64\`、8 个 epoch、batch 128、学习率 0.05、动量 0.9、从训练集划 10000 作验证、种子 42。训练用带动量的 SGD：$v_t=\\mu v_{t-1}+\\nabla_\\theta J_t$，$\\theta\\leftarrow\\theta-\\eta v_t$。

两者的差别正是第 11 章的重点：全连接先把 $28\\times28$ 展平成 784 维，丢了邻接结构；卷积用**局部连接 + 权值共享**保留空间结构，参数更少。项目的网页演示还提醒：MNIST 测试集准确率不能代表真实手写输入的识别率——输入分布不同，指标不可直接搬用。

读训练日志时有个容易误读的字段：\`train_loss_during_updates\` 是各 batch **在各自参数更新前**的损失按样本数加权平均，并不是用 epoch 结束的最终参数重新计算的训练集损失；验证损失与准确率才是用该轮末参数算的。因此"训练损失低于验证损失"在此口径下不能直接解读为过拟合，应结合曲线整体走势判断。

## 5. SAT-6：四通道遥感数据

SAT-6 是 DeepSat 使用的卫星场景分类数据集。本地 MAT 常见形状为：

| 变量 | 形状 | 含义 |
| --- | --- | --- |
| \`train_x\` | $(28,28,4,324000)$ | 官方训练图像，HWCN |
| \`test_x\` | $(28,28,4,81000)$ | 官方测试图像 |
| \`train_y\` / \`test_y\` | $(6,324000)$ / $(6,81000)$ | one-hot 标签 |

四个通道是**红、绿、蓝、近红外（RGB + NIR）**，即每块 $28\\times28$ 的 4 波段小图。PyTorch 卷积需要 NCHW，故要转成 $(N,4,28,28)$；第二维是通道，不是高或宽。类别顺序必须读 MAT 里的 \`annotations\`，不能在代码里硬编码文本顺序。本地官方标注的六类计数大致为训练集 \`[14923, 73397, 56809, 50347, 8192, 120332]\`、测试集 \`[3714, 18367, 14185, 12596, 2070, 30068]\`——**分布明显不均衡**，这是后面用 macro-F1 的原因。

遥感直觉：同为"trees"的两块图，树种、季节、光照、云影、地物比例都可能不同；"road"与"bare land"又可能都呈低纹理。因此"同类不等于像素逐点相同，不同类也不一定纹理不同"。孪生网络要学的正是一个特征空间，让同类更易判同、异类更易判异。用 RGB 做消融（去掉 NIR）可以检验近红外波段的贡献，但结论要限定在本数据划分与配置下。

**形状追踪一小例**：取 batch $B=64$，原始 MAT 切片是 $(28,28,4,B)$；转成 NCHW 为 $(64,4,28,28)$。经 32 通道卷积 + 池化得 $(64,32,14,14)$，再经 64 通道得 $(64,64,7,7)$，最后 128 通道 + 自适应平均池化得 $(64,128,1,1)$，展平后线性层输出 $(64,64)$ 的 embedding。孪生网络把两张图各走一遍，得到每样本 64 维的 $\\mathbf z_a,\\mathbf z_b\\in\\mathbb R^{64}$（batch 维为 64）；默认融合拼接成 $128$ 维，MLP 头输出 $(64,2)$ 的 logits。整条链路里**共享的是同一组 backbone 参数**，两个分支只是被调用两次。这个追踪也解释了为什么输入必须是 NCHW：卷积核按 $(C_{\\rm out},C_{\\rm in},K_h,K_w)$ 组织，通道维必须在第二位。

这一节的三条要点——四通道输入、类别不均衡、空间泄漏——可以放在同一张图上对照，后两条会在第 8、9 节展开。

![图 19-1 遥感小作业的三个关键点：四通道、不平衡、空间泄漏](images/fig19-01-sat6-remote-sensing.png)

> **图 19-1**　左：SAT-6 的每个样本是 28×28×4，四个通道依次为 R、G、B 与近红外 NIR，所以第一层卷积核形状是 $(4,K,K)$；消融时用 \`channels=[0,1,2]\` 去掉 NIR，看性能是否下降。中：测试集六类样本数极不均衡，water 30,068 对 road 2,070，约 14.5:1，只看 accuracy 会被大类主导，必须同时报 balanced accuracy 与 macro-F1。右：整幅影像切成图块后相邻图块高度相关，随机划分会让训练块与验证块"共享地物"，验证结果偏乐观。**读图要点**：通道维必须放在第二位（NCHW），类别顺序要读 MAT 里的 \`annotations\`，不能在代码里硬编码。**容易看错的地方**：右图不是"图块看起来有点像"这种无害的相似，而是同一片地物被切进了两个集合，属于数据泄漏；没有 tile ID 时应在报告里说明这一限制。

## 6. 孪生关系任务与六分类任务

SAT-6 小作业同时做两件不同的事，必须分清：

**关系任务（孪生网络）**：输入是两张图 $(\\mathbf x_a,\\mathbf x_b)$，输出 \`different / same\`，标签约定 $0=$ 异类、$1=$ 同类。两张图经过**同一个** backbone 实例（共享参数）得到 $\\mathbf z_a,\\mathbf z_b\\in\\mathbb R^{64}$，融合后送 MLP 分类头，用二分类交叉熵训练。默认 backbone 为：

\`\`\`text
Conv 3×3: 32 → BN + ReLU + MaxPool
Conv 3×3: 64 → BN + ReLU + MaxPool
Conv 3×3: 128 → BN + ReLU
AdaptiveAvgPool → Linear → 64 维 embedding
\`\`\`

默认融合为 \`concat(abs(z_a - z_b), z_a * z_b)\`：绝对差 $\\in\\mathbb R^{64}$、逐元素乘积 $\\in\\mathbb R^{64}$，拼接得 $\\mathbb R^{128}$，再经 \`Linear(128,64)→ReLU→Dropout→Linear(64,2)\`。两种融合都对交换 $a,b$ 不敏感，因此推理时交换输入顺序结果应近似不变——这是项目测试覆盖的"交换不变性"。

**六分类任务**：输入是**单张图**，输出属于六类中的哪一类。普通 CNN 用同样的 backbone 但从随机初始化开始，直接以类别标签做多类交叉熵训练，不加载孪生网络权重。

两者的区别是根本性的：

|  | 孪生关系任务 | 六分类任务 |
| --- | --- | --- |
| 输入 | 两张图 | 一张图 |
| 标签空间 | $\\{0,1\\}$（same/different） | 6 类 |
| 指标 | pair accuracy | six-class accuracy |
| 分母 | 测试图像对数 | 测试图像张数 |

所以 **pair accuracy 与 six-class accuracy 不能直接比大小**，更不能据此说"孪生网络比 CNN 好"。它们回答的是不同问题，是互补实验。

## 7. 提取 embedding 后的传统分类器

训练完成后，共享 CNN 分支可以单独当特征提取器：单图 → CNN → 64 维 embedding → SVM / KNN / 随机森林。流程是：

1. \`extract\` 只提取训练集与验证集的 embedding，**不提前读测试集**；
2. \`fit-classical\` 只用训练 embedding 拟合三个传统分类器，用验证集选择候选参数；
3. \`evaluate\` 在独立测试集上统一评估 same/different、SVM、KNN、RF 与普通 CNN。

这样做回答的是"学到的特征是否也能支撑传统分类器"，而不是"哪个分类器万能"。SVM 用间隔最大化，KNN 直接利用特征空间局部邻域，随机森林做集成；三者对错取决于特征空间中同类是否聚集。要保证公平，普通 CNN 与孪生分支的结构、划分、预处理与训练预算应尽量对齐，并固定随机种子。

一个常见误解是"孪生网络学到了特征，所以 SVM 一定最好"。并不：若 embedding 对六分类并非线性可分，或类别高度重叠，普通 CNN 的端到端分类头可能更合适。课程把两类结果并列报告，正是为了让读者自己判断。

要让比较有意义，下面这些量必须对齐：

| 项目 | 要求 |
| --- | --- |
| 数据划分 | 同一套 train / val / test 原始图像 |
| 预处理 | 同一组训练统计量、同一波段配置（四通道或 RGB 消融） |
| 网络结构 | 普通 CNN 用同样的 backbone 结构，但随机初始化 |
| 选择规则 | 均按验证集 macro-F1 选检查点与候选参数 |
| 随机性 | 固定种子；正式结论建议多种子报告均值与离散度 |
| 预算 | 训练轮数、batch、设备与精度尽量一致 |

若这些条件同时变化，就只能说"整套方案"的对比，不能把差异归因到"分类器选择"这一个因素。

### 7.1 一次完整实验的顺序

SAT-6 项目把流程固化成按顺序执行的阶段，这个顺序本身就在防泄漏：

1. \`inspect\` 检查真实 MAT 的元数据、标签和类别，不读完整影像、不训练；
2. \`prepare\` 建缓存、划分 train/val/test、算训练统计量——测试集不参与；
3. \`train siamese\` 训练共享 CNN 孪生网络；
4. \`train cnn\` 从随机初始化训练普通六分类 CNN；
5. \`extract\` 提取 train/val 的单图 embedding，不提前读测试集；
6. \`fit-classical\` 只用训练 embedding 拟合 SVM/KNN/RF，用验证选参数；
7. \`evaluate\` 才在独立测试集上统一评估所有模型；
8. \`report\` 生成报告与对比表。

顺序错了，第 7 步的"独立测试"就不独立。

## 8. 划分、空间相关性与数据泄漏

这一节是全章最该记住的工程规范。

**先划分，再配对**：必须按原始图像先切 train / val / test，再在各 split 内部生成 same/different 图像对。若先用全部图像生成对、再随机拆 pair，同一张原始图会同时出现在训练 pair 与测试 pair 中，造成泄漏。

**统计量只从训练来**：标准化均值与方差只用训练集计算，验证集和测试集复用；不能把 train 与 test 特征合并后标准化，也不能训完分类器再回头选特征。

**测试集留到最后**：官方测试集只在 \`evaluate\` 阶段使用，不用于训练、特征选择或阈值选择（参见 [第 18 章](18-实验设计与统计推断.md)）。

**空间相关性**：本地 MAT 没有 tile ID，因此验证集是按图像做分层划分，**不能声称验证集具有空间独立性**。相邻图块往往来自同一片区域、共享传感器与光照条件，存在空间相关；验证指标可能比真正跨区域的泛化结果乐观。若要严肃评估跨区域能力，应按地理区块/场景整体划分，而不是按单图随机划分。这说明遥感任务里的"随机划分"必须结合地学语义重新审视。

另外，smoke 测试用的是 72 张合成训练图、24 张合成测试图和极小网络，只验证工程连通性，会写入 \`SMOKE_ONLY.json\`；其准确率不是 SAT-6 基准结果。pair 任务的均衡抽样也不会改变六分类测试集的原始类别分布。

## 9. 类别不平衡与 macro-F1

类别不均衡时，总体准确率会被大类主导。上面的计数里，water 训练图约 12 万，road 只有 8192；一个"全预测为 water"的朴素模型也能拿到不低的准确率，但对 road 的召回率为零。

因此 SAT-6 六分类**用验证集 macro-F1 选模**，并同时报告 balanced accuracy、总体准确率与逐类指标。对第 $c$ 类，

$$
F1_c=\\frac{2\\,{\\rm precision}_c\\,{\\rm recall}_c}{{\\rm precision}_c+{\\rm recall}_c},
\\qquad
{\\rm macro\\text{-}F1}=\\frac{1}{K}\\sum_{c=1}^{K}F1_c .
$$

macro-F1 对每类等权，稀有类与常见类权重相同，因此能暴露"大类准、小类崩"的问题。对应的代价是：当类别极度不平衡且你真正关心总体表现时，macro-F1 会显得"保守"——所以要同时看多个指标，而不是只报一个。

简化例子：六类中五类 $F1\\approx0.9$，唯一的小类 road 的 $F1=0$。总体准确率仍可能被大类撑到很高，但 \${\\rm macro\\text{-}F1}=(5\\times0.9+0)/6=0.75$，直接暴露小类失败；若把 road 提到 $F1=0.6$，macro-F1 变为 $(5\\times0.9+0.6)/6=0.85$，而总体准确率只动一点。这正是选模看 macro-F1 的理由。

## 10. 指标不可跨任务混比

把本章出现的指标放在一起看：

- 鸢尾花分类准确率、MNIST 测试集准确率、MNIST 网页手写识别率；
- SAT-6 的 pair accuracy、six-class accuracy、macro-F1；
- 大作业的 400 题 one-shot、320 题验证、6492 图闭集。

它们的**输入、标签空间、分母和难度都不同**。具体地说：

- MNIST 测试集是规整印刷体，网页上手写的笔画、粗细、背景都不同，测试集准确率不能替代网页识别率；
- pair accuracy 的分母是测试图像对，six-class accuracy 的分母是测试图像张数；
- 400 题、320 题、6492 图是三种评测口径，不能混算；文献中的 92.0% 是 Koch 等（2015）特定配置下的结果，不是本课程实测值（详见 [第 18 章](18-实验设计与统计推断.md)）。

写报告时，每个数字都要带上"什么任务、什么划分、什么分母、什么种子与配置"。一个可用的记录句式是："在 [任务] 上，按 [划分口径] 切分，测试分母为 $[n]$，种子 $[s]$、配置 $[c]$ 下得到 $[指标]=[数值]$，按 [验证指标] 选模。" 把这串信息补全，表格里的数字才会自己说话。

## 11. 常见误区

1. **"SAT-6 是三通道 RGB 图"**：错。默认四通道 RGB + NIR，转成 NCHW 后是 $(N,4,28,28)$。
2. **"两个分支各建一个 CNN"**：错。必须调用同一个 backbone 实例共享参数，否则不是孪生网络。
3. **"先生成所有 pair，再随机拆训练/测试"**：错。会泄漏，必须先划分原始图像再在各 split 内配对。
4. **"pair accuracy 高说明六分类能力强"**：两个任务不同、分母不同，不能直接推断。
5. **"交换输入顺序结果要一样"**：默认 abs diff + 乘积融合是对称的；若用直接拼接则不对称，不能混为一谈。
6. **"把测试集特征一起标准化"**：错。标准化统计量只能来自训练集。
7. **"类别不平衡时准确率够用"**：不够。要看 macro-F1、balanced accuracy 与逐类指标。
8. **"验证集随机划分就能代表跨区域泛化"**：本地无 tile ID，相邻图块空间相关，验证指标可能偏乐观。
9. **"smoke 跑通了就是 SAT-6 基准成绩"**：smoke 用合成数据，明确标记 \`SMOKE_ONLY.json\`。
10. **"不同实验的准确率可以放一张表直接排序"**：任务、数据、分母不同，排序没有意义。

## 12. 小结

- 四个小作业共有一条主线：数据表示、模型结构和任务定义决定你能回答什么问题。
- 贝叶斯鸢尾花与决策树建立了"先验—似然—后验"和"分裂—剪枝—集成"两套基本语言；MNIST 全连接与 CNN 展示了从展平到局部连接、权值共享的跨越。
- SAT-6 用 $28\\times28\\times4$（RGB+NIR）图像；孪生网络共享 CNN，默认融合 \`concat(abs(z_a−z_b), z_a*z_b)\`，输出 same/different；提取 embedding 后可接 SVM/KNN/RF，与普通六分类 CNN 互补而非可比高低。
- 先划分再配对、统计量只从训练来、测试留到最后；本地数据无 tile ID，空间相关性使验证指标偏乐观。
- 类别不平衡用 macro-F1 选模；任何指标都要注明任务、分母、种子与配置，不能跨任务混比。
- 一句话贯穿四份作业：先说清任务和口径，再谈模型好坏。

## 13. 延伸阅读 / 下一章

四个小作业的源码与配置见课程实践仓库各子项目 README；SAT-6 的融合方式、消融设计与常见错误另见 [第 15 章](15-度量学习-孪生对比与三元组网络.md) 与已有 cookbook《SAT-6 孪生网络与传统分类器对比实验指南》。生成模型与遥感时间序列的谨慎联系见 [第 13 章](13-循环神经网络与生成对抗网络.md)，统计检验方法见 [第 18 章](18-实验设计与统计推断.md)，学习资源索引见 [第 20 章](20-学习方法与资源索引.md)。
`,excerpt:" 第 19 章 遥感与小作业综合实践 本章把课程四个小作业串成一条知识主线：贝叶斯鸢尾花 → 决策树 → MNIST 全连接/CNN → SAT-6 四通道遥感与孪生网络。先修： 第 4 章 04-贝叶斯分类器与朴素贝叶斯.md 、 第 5 章 05-决策树与集成学习.md 、 "},{id:"20-学习方法与资源索引",num:20,h1:"20 学习方法与资源索引：把问题问好，把证据找对",title:"学习方法与资源索引：把问题问好，把证据找对",content:`# 20 学习方法与资源索引：把问题问好，把证据找对

> 这是一章工具章：前半讲"怎样用 AI 把自己问懂"（苏格拉底诘问法、费曼/费小白技巧），后半讲"去哪里查、怎样写"（教材 22 章对照、论文与官方文档、术语表、公式速查、实验报告清单）。先修：[01 基本概念与评估](01-机器学习基本概念与评估.md)、[03 数学基础二](03-数学基础二-概率统计与最优化.md)。读完应能独立完成课堂要求的"人机互动截图"，并写出可复现的实验报告。

## 1. 为什么需要这一章

前面 18 章把"模型在算什么"拆开了讲。但两种能力没被专门训练：**提问**与**核查**。

课程作业已经把这两项写进提交要求：既要交主文档，也要交"人机互动截图"，其核心目的是"证明你独立思考了"（见 \`docs/mission-2.md\`）。PPT \`chap04_Bayesian model.pptx\` 第 14–19 页要求掌握"苏格拉底 AI"学习法并交问答截屏；\`chap11_linear models.pptx\` 第 14–21 页要求用"费小白"弄清 Softmax 回归并交互动截屏。两处都强调：AI 是陪练，不是答案来源。

遥感背景的学生还有个具体优势：直方图匹配、地物分类、波段运算都能当类比素材。把机器学习概念"翻译"成这些熟悉的现象，正是费曼技巧的用武之地。

## 2. 苏格拉底诘问法：让 AI 只问不答

### 2.1 核心机制

苏格拉底诘问法（Socratic questioning）不是"让 AI 讲解"，而是把 AI 的角色反转成**提问者**：不给结论，每轮只问一个问题，根据你的回答追问逻辑漏洞或未阐明的前提，直到你自己推出答案。PPT 第 15 页给出的模板 1 原文要点如下：

> 请扮演苏格拉底式导师，不要直接告诉我答案，而是通过连续追问引导我思考。每轮只提 1 个问题，等我回答后再继续追问。目标是帮助我自己找到答案。我的问题是：……

### 2.2 可直接使用的模板要点

PPT 第 16–18 页给出三个加强版。要点归纳如下（可按需组合，写成自己的提示词）：

| 模板 | 关键约束 | 适用场景 |
| --- | --- | --- |
| 模板 2（PPT 第 16 页） | 设定"211 大学 GIS 大二学生"身份；**严禁直接给公式**；慢动作分解；每次只问 1 个问题并反馈；答错用类比启发，答对则推向下一层 | 推导"直方图匹配"这类算法逻辑 |
| 模板 3（PPT 第 17 页） | 先从生活现象或视觉直觉提问；再一步步引导推出解决步骤；每轮只讨论一个点；困惑时用类比 | 概念完全陌生时起步 |
| 模板 4（PPT 第 18 页） | 每轮 1–2 个问题；回答后追问逻辑漏洞或隐含前提；偏题时用问题拉回 | 已有初步理解、想查漏时 |

把这些要点拼成一条完整提示词，例如：

> 你是一位苏格拉底式的数字图像处理导师，我是 GIS 专业大二学生。目标：引导我自己推导出直方图匹配的逻辑。规则：不直接给定义和公式；先从一个视觉现象提问；每轮只问 1 个问题，等我回答后再追问；我答错时用类比启发，答对后把逻辑推向下一层；我偏题时用问题把我拉回。

### 2.3 实操流程与核验

1. **先写自己的问题**，再套模板。含糊的"帮我讲讲贝叶斯"会让追问失焦；改成"为什么分母 $p(\\mathbf x)$ 在分类时可以不算"。
2. **一次只答一个问题**，不要为了省事让 AI 一次讲完。追问链断了，截图也失去意义。
3. **每轮结束反问自己**：这一轮我新增了哪一句能自己写出来的结论？写不出来就说明 AI 越界给了答案。
4. **AI 答案需要核验**。模型可能给出错误推导、编造出处或把"经验规律"说成定理。核验动作：用自己的话复述一遍、与教材/PPT 对照、用手算小例子验证。教材第 4 章、[04 贝叶斯分类器](04-贝叶斯分类器与朴素贝叶斯.md) 可作对照。

课堂作业把这套方法绑在直方图匹配上：问答过程截屏 + 对"苏格拉底 AI"学习法的总结反思，另需独立编程实现算法（PPT 第 19 页）。大作业同类的"人机互动截图"要求见第 4 节。

## 3. 费曼技巧与"费小白"：反过来讲给 AI 听

### 3.1 核心机制

费曼学习法（Feynman technique）的判据是那句名言："如果你不能向一个六岁小孩解释清楚，那你自己也没弄懂。"与苏格拉底法相反，这里**你是讲授者，AI 扮演听众**。PPT \`chap11_linear models.pptx\` 第 14 页把这个听众叫"费小白"——大一学弟，学过高数、线代、概率，对 GIS/遥感感兴趣，但完全没接触过机器学习。

### 3.2 费小白提示词模板要点

PPT 第 15–19 页的模板 1、模板 2 要点如下：

- **角色**：AI 扮演大一学弟"费小白"；你扮演讲授者，讲"Softmax 回归"。
- **严禁剧透**：AI 不主动解释模型、不给公式或定义，所有知识点由你讲出。
- **揪"鸟语"**：你每讲一段，AI 必须指出其中听不懂的专业术语，要求你改用"人话"。
- **主动找茬（最重要）**：AI 对照"考纲"挑你讲错、讲漏、没讲透的地方，用好奇、疑惑的口吻追问，而不是等你问。
- **类比审查**：你用遥感地物分类做类比时，AI 要判断类比是否恰当、有无逻辑漏洞。
- **打分机制**：AI 每次回复末尾按"准确程度 + 通俗易懂程度"打 1–10 分。
- **开场白**：若 AI 已理解角色，用大一学弟口吻打招呼并请你开讲。

模板 2 的补充约束：不主动补充或替你总结；解释清楚时用"明白了，请继续"鼓励；追问要覆盖小白最易误解的关键点，且逐步引出，绝不直接给标准答案。

### 3.3 实操流程与核验

1. 先自己写一页草稿（定义 → 直觉 → 一个小例子 → 与遥感类比），再开讲。
2. AI 每次追问后，**回到草稿补写**被问倒的地方；被"揪鸟语"的术语必须换成可观察的说法。
3. 数学符号按 LaTeX 规则输入：\`x^2\`、\`x_i\`、\`x_{ij}^{(k)}\`（PPT 第 20 页），这样公式在笔记和报告里能直接复用。
4. **AI 答案需要核验**：费小白的"打分"只是听众感受，不等于正确性。它没挑错不代表你讲对了。务必用教材 [07 线性模型](07-线性模型-回归-logistic与softmax.md) 与 PPT ch11 逐条核对 Softmax、交叉熵和梯度 $p-q$。
5. 身份可替换：六岁孩子、高中生、博士哥哥、严苛的机器学习教授（PPT 第 20 页）。换身份＝换"听懂"的判据。
6. PPT 第 21 页留了一个开放问题："苏格拉底和费小白能联袂出演吗？"可尝试让一个 AI 追问、另一个 AI 扮演小白，你居中讲授——但两种角色都要写进提示词，避免它们互相给答案。

## 4. 人机互动截图：作业要求与正确姿势

\`docs/mission-2.md\` 的"提交内容"写明：

- **主文档（PDF）**：任务 1–4 写原理、实验配置、网络结构、超参数选择、程序代码、实验结果；任务 5 写分析、讨论、结论。
- **人机互动截图（PDF）**：核心目的是"证明你独立思考了"；最好体现对**苏格拉底 AI、费小白、苏白 AI、苏格曼机**的娴熟使用；用注释、划线强调重点以节省批阅时间。

四个工具名称中，前两个的用法见第 2、3 节；后两个是课程提到的同类变体，本教程不臆造其提示词——若使用，按同样原则写清"角色 + 禁止事项 + 每轮规则 + 反馈方式"。

截图要"证明思考"，建议包含：① 完整提示词（能看到角色与禁令）；② 至少一次你答错后 AI 用类比启发、以及你自行修正的过程；③ 你写下的总结反思；④ 在关键追问处划线批注"我原本漏掉了……"。只截一句 AI 给出的最终答案，恰好证明了相反的事。

## 5. 教材 22 章目录与课程对照

教材为《机器学习：原理、算法与应用》（雷明），扫描版共 22 章。下表章号与起始页据原书目录抄录；"课程对应"列中的 ch 指课堂 PPT/笔记编号，多数与教材章号一致，但**不是同一套编号体系**。

| 章 | 标题 | 页 | 课程对应（PPT / 笔记 / 作业） |
| --- | --- | ---: | --- |
| 1 | 机器学习简介 | 3 | 笔记 ch1 决策边界属于入门概念，正式讲解在教材第 3 章 |
| 2 | 数学知识 | 15 | 笔记 ch2；[02](02-数学基础一-向量矩阵与微分.md)、[03](03-数学基础二-概率统计与最优化.md) |
| 3 | 基本概念 | 42 | 指标、交叉验证、偏差方差；[01](01-机器学习基本概念与评估.md) |
| 4 | 贝叶斯分类器 | 55 | PPT \`chap04_Bayesian model.pptx\`；[04](04-贝叶斯分类器与朴素贝叶斯.md)；鸢尾花小作业 |
| 5 | 决策树 | 62 | 笔记 ch5；[05](05-决策树与集成学习.md)；决策树小作业 |
| 6 | $k$ 近邻算法 | 72 | 笔记 ch6（kNN，6 页）；[06](06-k近邻算法与距离度量.md) |
| 7 | 数据降维 | 78 | PCA 部分；[08](08-降维与线性判别分析.md) |
| 8 | 线性判别分析 | 92 | PPT \`chap08_LDA.pptx\`；[08](08-降维与线性判别分析.md)；SPSS 判别函数 |
| 9 | 人工神经网络 | 98 | [10](10-神经网络-前向传播与反向传播.md)；MNIST 全连接 |
| 10 | 支持向量机 | 118 | PPT \`chap10_SVM_第1讲.pptx\`；[09](09-支持向量机-从感知机到核技巧.md) |
| 11 | 线性模型 | 145 | PPT \`chap11_linear models.pptx\`；[07](07-线性模型-回归-logistic与softmax.md) |
| 12 | 随机森林 | 166 | 笔记 ch12（集成）；[05](05-决策树与集成学习.md) |
| 13 | Boosting 算法 | 171 | AdaBoost；[05](05-决策树与集成学习.md) |
| 14 | 深度学习概论 | 195 | 笔记 ch14（自编码器、受限玻尔兹曼机）；[14](14-无监督与半监督学习专题.md) |
| 15 | 卷积神经网络 | 218 | PPT \`chap15_CNN.pptx\`；笔记 ch15；[11](11-卷积神经网络-从矩阵到特征学习.md) |
| 16 | 循环神经网络 | 270 | PPT ch15 后半/ch16；[13](13-循环神经网络与生成对抗网络.md) |
| 17 | 生成对抗网络 | 302 | PPT ch17；[13](13-循环神经网络与生成对抗网络.md) |
| 18 | 聚类算法 | 314 | [14](14-无监督与半监督学习专题.md) |
| 19 | 半监督学习 | 334 | [14](14-无监督与半监督学习专题.md) |
| 20 | 隐马尔可夫模型 | 340 | 拓展阅读；[13](13-循环神经网络与生成对抗网络.md) |
| 21 | 条件随机场 | 353 | 拓展阅读 |
| 22 | 强化学习 | 361 | 概念框架；[14](14-无监督与半监督学习专题.md) |

教材 ch6 的 $k$ 近邻算法是手写笔记花篇幅最多的一章之一：笔记 P14–P19 共 6 页，含一整页手写小结，把距离度量、$k$ 的选取与优缺点串成了一条线。正因如此，本教程把它单列为第 06 章 [k 近邻算法与距离度量](06-k近邻算法与距离度量.md)，而不是并进决策树或降维章节。该章以距离度量（欧氏、曼哈顿、切比雪夫、闵可夫斯基）为重点，并交代 kd 树、球树与维度灾难，术语与公式已分别补进第 7、8 节。教材 ch14 的自编码器与受限玻尔兹曼机（RBM）归入第 14 章 [无监督与半监督学习专题](14-无监督与半监督学习专题.md) 的「表示学习」一节：两者都是无监督表示学习的经典模型，但一个用重建损失、一个用能量函数与 Gibbs 采样，实现路线完全不同。读表时请注意，表中"课程对应"列的 ch 编号是课堂 PPT/笔记编号，与教材章号只是多数情况下巧合一致。

课堂讲过的 PPT 集中在 ch4、8、10、11、15，并在 ch15 后半延伸到 ch16、ch17；手写笔记另涉及 ch1–2、5、6、12、14。小作业覆盖贝叶斯鸢尾花、决策树、MNIST、SAT-6；大作业任务 1–5 的教材对应关系如下。

| 大作业任务 | 内容 | 主要对应章节 |
| --- | --- | --- |
| 任务 1 | 复现 Koch 2015 孪生网络，20-way 1-shot | [15](15-度量学习-孪生对比与三元组网络.md)、[16](16-单样本学习与Omniglot实验体系.md)、教材 ch15 |
| 任务 2 | 带对比损失的孪生网络 | [15](15-度量学习-孪生对比与三元组网络.md) |
| 任务 3 | 三元组网络 + 困难样本挖掘 | [15](15-度量学习-孪生对比与三元组网络.md)、[18](18-实验设计与统计推断.md) |
| 任务 4 | 常规分类网络：闭集分类 / 最近邻两种划分 | [16](16-单样本学习与Omniglot实验体系.md)、教材 ch11 |
| 任务 5 | 分析、讨论、结论；Transformer 扩展 | [17](17-注意力机制与视觉Transformer.md)、[18](18-实验设计与统计推断.md)、[19](19-遥感与小作业综合实践.md) |

## 6. 权威资源索引

以下链接均取自项目 \`reference.md\`（核对日期 2026-11-22）或课堂材料，未作推测性补全。

### 6.1 教材与课程材料

- 教材扫描版：\`机器学习 原理、算法与应用 (雷明) (z-library.sk, 1lib.sk, z-lib.sk).pdf\`（22 章，目录见第 5 节）。
- 课堂 PPT：\`chap04_Bayesian model.pptx\`、\`chap08_LDA.pptx\`、\`chap10_SVM_第1讲.pptx\`、\`chap11_linear models.pptx\`、\`chap15_CNN.pptx\`。
- 课堂记录：\`20261126机器学习课记录.md\`、\`20261203机器学习课记录.md\`；作业要求 \`docs/mission-2.md\`、核对清单 \`course-audit.md\`、实验记录 \`AGENTS.md\`、待办 \`todos.md\`。

### 6.2 数据集、评测协议与论文

| 主题 | 资源（链接见 \`reference.md\`） | 用途 |
| --- | --- | --- |
| Omniglot 与人类单样本学习 | [Lake 等 2015, Science](https://doi.org/10.1126/science.aab3050)；[作者公开稿](https://www.cs.princeton.edu/~bl8144/papers/LakeEtAl2015Science.pdf) | 数据集背景与概率程序归纳模型 |
| Omniglot 数据/评测 | [作者仓库](https://github.com/brendenlake/omniglot)；[官方评测包](https://github.com/brendenlake/omniglot/blob/master/python/one-shot-classification/all_runs.zip) | 50 字母表、1623 类、每类 20 张；30 背景 / 20 评估字母表 |
| 协议变更 | [Lake 等 2019 进展报告](https://arxiv.org/abs/1902.03477) | 解释外部成绩为何需按划分与抽样解读 |
| Koch 孪生网络 | [ICML workshop 论文](https://www.cs.toronto.edu/~zemel/documents/oneshot1.pdf)；[学位论文镜像](https://paperzz.com/doc/6990775/siamese-neural-networks-for-one) | 图 4、§3–4、表 1–2；正负配对与阈值选取 |
| 对比损失 DrLIM | [Hadsell 等 2006](https://www.cs.toronto.edu/~hinton/csc2535/readings/hadsell-chopra-lecun-06-1.pdf) | 带间隔的对比损失、近邻思想 |
| 三元组 FaceNet | [Schroff 等 2015 §3](https://arxiv.org/pdf/1503.03832#page=3)；[§3.2 半困难负例](https://arxiv.org/pdf/1503.03832#page=4) | 平方欧氏三元组损失与在线挖掘 |
| 闭集/最近邻基线 | [Matching Networks 2016](https://proceedings.neurips.cc/paper/2016/file/90e1357833654983612fb05e3ec9148c-Paper.pdf#page=5)；[Boutin 等 2022 补充材料](https://proceedings.neurips.cc/paper_files/paper/2022/file/8402cf3031d649066ada24514739f0dd-Supplemental-Conference.pdf#page=24) | 任务 4 两种划分的先例 |
| ViT | [Dosovitskiy 等 2021](https://arxiv.org/pdf/2010.11929#page=3)；[附录 D.2–D.3](https://arxiv.org/pdf/2010.11929#page=16) | 图块投影、位置嵌入、CLS 与平均读出对照 |
| 卷积入口 / CCT | [Xiao 等 2021](https://papers.neurips.cc/paper_files/paper/2021/hash/ff1418e8cc993fe8abcfe3ce2003e5c5-Abstract.html)；[Hassani 等 CCT](https://arxiv.org/pdf/2104.05704#page=5) | 早期卷积、SeqPool 加权读出 |
| 训练配方 | [Steiner 等 2022](https://arxiv.org/abs/2106.10270)；[Beyer 等 2022](https://arxiv.org/pdf/2205.01580#page=2) | 增强、正则与读出方式的消融 |

### 6.3 官方文档与实现

- PyTorch：[CrossEntropyLoss](https://docs.pytorch.org/docs/stable/generated/torch.nn.CrossEntropyLoss.html)（输入是 logits）、[SGD](https://docs.pytorch.org/docs/stable/generated/torch.optim.SGD.html)、[AdamW](https://docs.pytorch.org/docs/stable/generated/torch.optim.AdamW.html)。
- scikit-learn 官方文档入口：\`scikit-learn.org/stable/\`（\`reference.md\` 未收录深链，按官方文档站点核对）；教材第 4、10、11 章的"实验程序"小节给出对应 API 用法。
- 本地实现入口：\`src/omniglot_learning/common/runtime.py\`（SGD 调度）、\`src/omniglot_learning/task_t/model.py\`（ViT 结构）。

**引用口径提醒。** Koch 原文表 2 的 92.0% 是论文最佳卷积孪生网络的 20-way 1-shot 测试准确率，训练组合未完整公开；课程任务 3 的 86.50%（346/400，seed 42，30k 三元组、间隔 0.5）与 ViT 续训组的 82.27%（5341/6492，闭集 1623 类）是本地结果。三者任务、划分与评测口径均不同，不可放在同一列比较高低（详见 [18](18-实验设计与统计推断.md)）。

## 7. 全书术语表（中英对照）

| 中文 | English | 中文 | English |
| --- | --- | --- | --- |
| 监督学习 | supervised learning | 无监督学习 | unsupervised learning |
| 训练集 / 验证集 / 测试集 | training / validation / test set | 经验风险 | empirical risk |
| 泛化 | generalization | 过拟合 / 欠拟合 | overfitting / underfitting |
| 偏差–方差分解 | bias–variance decomposition | 交叉验证 | cross-validation |
| 准确率 / 精确率 / 召回率 | accuracy / precision / recall | F1 分数 | F1 score |
| ROC 曲线 / AUC | ROC curve / AUC | 宏平均 F1 | macro-F1 |
| 先验 / 后验 | prior / posterior | 类条件密度 | class-conditional density |
| 信息熵 / 交叉熵 | entropy / cross-entropy | KL 散度 | KL divergence |
| 梯度下降 | gradient descent | 随机梯度下降 | stochastic gradient descent (SGD) |
| 学习率 / 批大小 | learning rate / batch size | 动量 / 权重衰减 | momentum / weight decay |
| 损失函数 / 目标函数 | loss function / objective | 反向传播 | backpropagation |
| 激活函数 | activation function | 感知机 | perceptron |
| 主成分分析 | principal component analysis (PCA) | 线性判别分析 | linear discriminant analysis (LDA) |
| 支持向量机 | support vector machine (SVM) | 核技巧 | kernel trick |
| 拉格朗日对偶 | Lagrangian duality | KKT 条件 | KKT conditions |
| 卷积 / 互相关 | convolution / cross-correlation | 池化 | pooling |
| 度量学习 | metric learning | 孪生网络 | siamese network |
| 对比损失 | contrastive loss | 三元组损失 | triplet loss |
| 单样本 / 小样本学习 | one-shot / few-shot learning | N-way K-shot | N-way K-shot |
| 注意力 / 自注意力 | attention / self-attention | 视觉 Transformer | vision transformer (ViT) |
| 归纳偏置 | inductive bias | 位置编码 | positional encoding |
| 消融实验 | ablation study | 随机种子 | random seed |
| 置信区间 | confidence interval | Wilson 区间 | Wilson interval |
| McNemar 检验 | McNemar's test | 数据增强 | data augmentation |
| $k$ 近邻 | k-nearest neighbors (kNN) | 惰性学习 | lazy learning |
| 基于实例的学习 | instance-based learning | 闵可夫斯基距离 | Minkowski distance |
| 曼哈顿距离 | Manhattan distance | 切比雪夫距离 | Chebyshev distance |
| 单位球 | unit ball | 维度灾难 | curse of dimensionality |
| kd 树 | kd-tree | 球树 | ball tree |
| 距离加权投票 | distance-weighted voting |  |  |

## 8. 全书公式速查

记号：$\\mathbf x\\in\\mathbb R^d$ 为列向量，标签 $y_i\\in\\{-1,+1\\}$（SVM）或 $y_i\\in\\{0,\\dots,K-1\\}$（交叉熵），批大小 $B$，学习率 $\\eta$。

**梯度下降与变体**

$$\\theta\\leftarrow\\theta-\\eta\\nabla_\\theta J(\\theta),\\qquad \\mathbf w\\leftarrow\\mathbf w-\\eta\\frac1B\\sum_{i=1}^B\\nabla_{\\mathbf w}L_i.$$

**贝叶斯决策**

$$P(Y=c\\mid\\mathbf x)=\\frac{P(Y=c)\\,p(\\mathbf x\\mid Y=c)}{\\sum_{c'}P(Y=c')\\,p(\\mathbf x\\mid Y=c')}\\propto P(Y=c)\\,p(\\mathbf x\\mid Y=c),$$

分母对同一 $\\mathbf x$ 的所有类别相同，分类时可省略（PPT ch4 的问题答案）。

**Softmax 与交叉熵**（数值稳定实现先减最大值）

$$p_k=\\frac{e^{z_k}}{\\sum_{j=1}^{K}e^{z_j}},\\qquad J=-\\frac1B\\sum_{i=1}^{B}\\sum_{k=1}^{K}q_{ik}\\log p_{ik},\\qquad \\frac{\\partial J}{\\partial z_k}=p_k-q_k.$$

最后一条即"Softmax + 交叉熵梯度为 $p-q$"；PyTorch \`CrossEntropyLoss\` 接收 **logits** $\\mathbf z$，内部完成 Softmax。

**二元交叉熵（BCE）**

$$L=-\\bigl[y\\log\\hat y+(1-y)\\log(1-\\hat y)\\bigr],\\qquad \\hat y=\\sigma(z)=\\frac{1}{1+e^{-z}}.$$

**对比损失与三元组损失**

$$L_{\\rm contra}=y\\,d^2+(1-y)\\max(0,m-d)^2,\\qquad d=\\lVert\\mathbf h_1-\\mathbf h_2\\rVert_2,$$

$$L_{\\rm tri}=\\max\\bigl(0,\\ d_{ap}-d_{an}+m\\bigr),\\quad d_{ap}=\\lVert\\mathbf h_a-\\mathbf h_p\\rVert_2^2,\\ d_{an}=\\lVert\\mathbf h_a-\\mathbf h_n\\rVert_2^2.$$

注意尺度：对比损失的 $m$ 约束**绝对欧氏距离**，三元组（FaceNet 写法）的 $m$ 约束**平方距离之差**。单位嵌入下 $\\lVert\\mathbf h_1-\\mathbf h_2\\rVert_2^2=2-2\\cos\\theta$，故欧氏距离与余弦相似度排序等价。

**LDA / PCA 目标**

$$J(\\mathbf w)=\\frac{\\mathbf w^{\\mathsf T}\\mathbf S_B\\mathbf w}{\\mathbf w^{\\mathsf T}\\mathbf S_W\\mathbf w}\\ \\ (\\text{LDA，有监督}),\\qquad \\max_{\\lVert\\mathbf w\\rVert=1}\\mathbf w^{\\mathsf T}\\mathbf C\\mathbf w\\ \\ (\\text{PCA，无监督}).$$

LDA 最大化**类间/类内散布比**，不是单纯最大化类间距离。

**SVM 原始与对偶**

$$\\min_{\\mathbf w,b}\\tfrac12\\lVert\\mathbf w\\rVert^2\\ \\ \\text{s.t.}\\ \\ y_i(\\mathbf w^{\\mathsf T}\\mathbf x_i+b)\\ge 1,$$

$$\\max_{\\alpha_i\\ge0}\\sum_i\\alpha_i-\\frac12\\sum_{i,j}\\alpha_i\\alpha_jy_iy_j\\,\\mathbf x_i^{\\mathsf T}\\mathbf x_j,\\quad \\text{s.t.}\\ \\sum_i\\alpha_iy_i=0.$$

**卷积输出尺寸**（NCHW：$H_{\\rm out}=\\lfloor (H+2p-k_h)/s\\rfloor+1$，宽同理）。

**kNN 的距离度量**（$p=1,2,\\infty$ 分别是曼哈顿、欧氏、切比雪夫）

$$d_p(\\mathbf x,\\mathbf y)=\\left(\\sum_{i=1}^{d}|x_i-y_i|^p\\right)^{1/p}\\ (p\\ge1),\\qquad d_1=\\sum_{i=1}^{d}|x_i-y_i|,\\qquad d_2=\\sqrt{\\sum_{i=1}^{d}(x_i-y_i)^2},\\qquad d_\\infty=\\max_{1\\le i\\le d}|x_i-y_i|.$$

三者对任意两点恒满足 $d_\\infty\\le d_2\\le d_1$，这是手算距离时最方便的自检不等式；单位球形状依次是正方形、圆、菱形。

**z-score 标准化**（$\\mu_j,\\sigma_j$ 只能来自训练集）

$$\\tilde x_{ij}=\\frac{x_{ij}-\\mu_j}{\\sigma_j},\\qquad \\mu_j=\\frac1N\\sum_{i=1}^{N}x_{ij},\\quad \\sigma_j=\\sqrt{\\frac1N\\sum_{i=1}^{N}(x_{ij}-\\mu_j)^2}.$$

**距离加权投票**（多数投票即令 $w_i\\equiv1$）

$$w_i=\\frac{1}{d_i},\\qquad \\hat y=\\operatorname*{arg\\,max}_{c}\\ \\sum_{i\\in N_k}w_i\\,\\mathbb I(y_i=c).$$

实现中常写作 $w_i=1/(d_i+\\varepsilon)$，$\\varepsilon$ 为极小正数，避免查询点与某个训练点重合时 $1/0$。

**维度灾难的邻域边长**：$d$ 维单位立方体中要圈出体积占比 $10\\%$ 的邻域，每维边长为

$$r=0.1^{1/d}.$$

$d$ 增大时 $r\\to1$，邻域几乎覆盖整个空间，"最近的 $k$ 个"不再真的近。

## 9. 撰写实验报告的检查清单

写完后逐项打勾；任何一项打不出来，就把对应证据补进报告。

- [ ] **配置**：数据集名称与版本、输入尺寸、网络逐层参数、损失函数、优化器与初始学习率、调度规则、权重衰减、增强方式，全部可查。
- [ ] **划分**：训练/验证/测试的划分依据与样本数；同一字母表约束是否成立；验证集与测试集严格分开。
- [ ] **种子**：随机种子逐个列出（如 42、43）；单种子结果不得写成"稳定结论"；每项对照的固定条件写清楚。
- [ ] **指标**：指标与任务匹配（成对分类报准确率，20-way 1-shot 报正确数/400，闭集报 top-1 与交叉熵）；写清分母。
- [ ] **统计**：多次运行给均值与离散度；逐题比较用 McNemar 配对检验；比例区间用 Wilson 区间；多重比较做校正。
- [ ] **可复现**：配置文件、代码版本、运行目录、检查点、日志、出图脚本齐备；按 README 能重跑出同一量级结果。
- [ ] **引用口径**：外部数字注明论文、表格与评测协议；课程数字注明种子、划分和指标；不跨任务混比。

## 10. 常见误区

1. **把 AI 当答案机**。让苏格拉底 AI"直接讲完"，就没有追问链，截图也证明不了独立思考。
2. **把费曼技巧变成 AI 讲授**。你必须是讲授者；AI 一旦给公式，就失去"讲给小白听"的训练价值。
3. **信任 AI 的推导和出处**。它可能编造论文标题、页码或数值。所有外部结论回到 \`reference.md\` 与原文链接核对。
4. **混淆教材章号与 PPT 编号**。多数一致，但笔记里的"ch1 决策边界"落在教材第 3 章"基本概念"附近，不能据此说教材 ch1 讲了决策边界。
5. **把 92.0%、86.50%、82.27% 并列比较**。前者是 Koch 论文表 2 的 20-way 1-shot，后两者是本地任务 3（400 题）和 ViT 闭集（6492 张）的结果，口径不同。
6. **验证集当测试集**。报告里的"最佳"必须在验证集上选出，测试集只报一次。
7. **只写"准确率提高"**。百分点差异是否有意义，要看配对检验与区间，不能由测试准确率单次数值断言"显著"。

## 11. 小结

这一章给两套工具：**提问工具**（苏格拉底只问不答、费小白专挑漏洞）帮你把知识讲圆；**核查工具**（目录对照、论文索引、术语表、公式速查、报告清单）帮你把证据落准。两者共同服务一个目标——让报告中的每句话都能回溯到"谁算的、在哪算的、怎么算的"。

继续阅读：[README](README.md) 回到全书地图；准备写作时直接翻到第 7、8、9 节速查。
`,excerpt:' 20 学习方法与资源索引：把问题问好，把证据找对 这是一章工具章：前半讲"怎样用 AI 把自己问懂"（苏格拉底诘问法、费曼/费小白技巧），后半讲"去哪里查、怎样写"（教材 22 章对照、论文与官方文档、术语表、公式速查、实验报告清单）。先修： 01 基本概念与评估 01-机器学'}],K8=`# 📚 机器学习教程总览：从遥感栅格到单样本识别

🌐 **网页版**：<https://yihanchangbanqingchun.github.io/machine-learning-cookbook/>（支持公式、Mermaid 图表、明暗主题与移动端阅读）

> 这套教程面向本科遥感、硕士测绘工程背景的学习者。你熟悉栅格、波段、坐标和基本的数学工具，但可能第一次系统学习机器学习。目标不是把公式背下来，而是能回答三件事：**模型在算什么、参数为什么会变、实验结果该怎样解释**。

## 1. 🧭 三条主线

课程材料表面上分散：教材有 22 章，课堂 PPT 讲了贝叶斯、LDA、SVM、线性模型和 CNN，手写笔记沿教材做了数学推导与标注，小作业做 MNIST 与 SAT-6，大作业在 Omniglot 上复现 Koch 的孪生网络并做度量学习。它们其实汇成三条主线：

\`\`\`mermaid
flowchart LR
    A["数学与统计基础<br/>02 / 03"] --> B["经典机器学习<br/>04-09 / 14 / 18"]
    A --> C["神经网络与深度学习<br/>10-13 / 17"]
    B --> D["度量学习与少样本<br/>15 / 16"]
    C --> D
    B --> E["遥感与小作业实践<br/>19"]
    C --> E
    D --> F["大作业与实验分析<br/>16 / 18"]
\`\`\`

1. **经典机器学习主线**：从“用已知标签做判别”出发，依次是贝叶斯决策、决策树与集成、k 近邻、线性模型、降维与 LDA、SVM。它们共同回答：如何用一个函数把特征映射到类别，怎样定义“好”，怎样从数据里求出参数。其中 [06 k 近邻](06-k近邻算法与距离度量.md) 是唯一“不训练模型”的方法，也是理解“距离 / 相似性”这一核心概念的入口——后面 [15 度量学习](15-度量学习-孪生对比与三元组网络.md) 学的正是“把距离学出来”。
2. **神经网络主线**：从矩阵乘法和链式法则出发，先全连接网络，再 CNN，最后到 Transformer。核心始终是“前向传播算预测 → 损失衡量差距 → 反向传播分责任 → 优化器改参数”。
3. **度量学习主线**：不再直接学“这张图属于哪一类”，而是学“两张图有多像”。孪生网络、对比损失、三元组损失、难例挖掘和 20-way 1-shot 评测都属于这条线。

💡 **建议先读**：[数学基础（一）](02-数学基础一-向量矩阵与微分.md) 与 [数学基础（二）](03-数学基础二-概率统计与最优化.md)。如果已经熟悉矩阵和概率，可以跳过细读，但遇到符号不清时回查。

## 2. 🗂️ 文件索引与阅读顺序

| 序号 | 文件 | 解决什么问题 | 优先级 |
| --- | --- | --- | --- |
| 00 | [README](README.md) | 全书地图 | 必读 |
| 01 | [机器学习基本概念与评估](01-机器学习基本概念与评估.md) | 什么叫训练、验证、测试；指标怎么看 | 必读 |
| 02 | [数学基础一：向量、矩阵与微分](02-数学基础一-向量矩阵与微分.md) | 张量形状、矩阵乘法、梯度、凸性 | 基础 |
| 03 | [数学基础二：概率、统计与最优化](03-数学基础二-概率统计与最优化.md) | 概率、似然、交叉熵、梯度下降 | 基础 |
| 04 | [贝叶斯分类器与朴素贝叶斯](04-贝叶斯分类器与朴素贝叶斯.md) | 用概率做判别；鸢尾花小作业 | 课程 |
| 05 | [决策树与集成学习](05-决策树与集成学习.md) | 树模型、随机森林、AdaBoost | 课程 |
| 06 | [k 近邻算法与距离度量](06-k近邻算法与距离度量.md) | 距离度量、$k$ 的选择、惰性学习、维度灾难 | 课程 |
| 07 | [线性模型：回归、Logistic 与 Softmax](07-线性模型-回归-logistic与softmax.md) | 从直线拟合到多分类 | 课程 |
| 08 | [降维与线性判别分析](08-降维与线性判别分析.md) | PCA 与 LDA 的区别；手写笔记重点 | 课程 |
| 09 | [支持向量机：从感知机到核技巧](09-支持向量机-从感知机到核技巧.md) | 感知机原始/对偶手算、间隔、核函数 | 课程 |
| 10 | [神经网络：前向传播与反向传播](10-神经网络-前向传播与反向传播.md) | MNIST 全连接网络的完整推导 | 核心 |
| 11 | [卷积神经网络：从矩阵到特征学习](11-卷积神经网络-从矩阵到特征学习.md) | 卷积、池化、形状追踪、CNN 反向 | 核心 |
| 12 | [深度学习训练：优化、正则与归一化](12-深度学习训练-优化正则与归一化.md) | 优化器、归一化、增强、早停 | 核心 |
| 13 | [循环神经网络与生成对抗网络](13-循环神经网络与生成对抗网络.md) | 序列建模与生成模型的概念框架 | 拓展 |
| 14 | [无监督与半监督学习专题](14-无监督与半监督学习专题.md) | 聚类、EM、自编码器与 RBM、自监督、强化学习入门 | 拓展 |
| 15 | [度量学习：孪生、对比与三元组网络](15-度量学习-孪生对比与三元组网络.md) | 相似性学习的损失与采样 | 大作业核心 |
| 16 | [单样本学习与 Omniglot 实验体系](16-单样本学习与Omniglot实验体系.md) | Koch 论文复现与任务 1–5 | 大作业核心 |
| 17 | [注意力机制与视觉 Transformer](17-注意力机制与视觉Transformer.md) | 自注意力、ViT、卷积入口与读出 | 大作业拓展 |
| 18 | [实验设计与统计推断](18-实验设计与统计推断.md) | 消融、置信区间、配对检验 | 大作业核心 |
| 19 | [遥感与小作业综合实践](19-遥感与小作业综合实践.md) | SAT-6、MNIST、传统分类器 | 小作业 |
| 20 | [学习方法与资源索引](20-学习方法与资源索引.md) | 苏格拉底/费曼学习法、术语表、公式速查、文献 | 工具 |

## 3. 🎯 按学习目标选读

### 3.1 📝 只想完成小作业

按顺序读 [01](01-机器学习基本概念与评估.md) → [04](04-贝叶斯分类器与朴素贝叶斯.md) → [05](05-决策树与集成学习.md) → [10](10-神经网络-前向传播与反向传播.md) → [11](11-卷积神经网络-从矩阵到特征学习.md) → [19](19-遥感与小作业综合实践.md)。

其中 [10](10-神经网络-前向传播与反向传播.md) 和 [11](11-卷积神经网络-从矩阵到特征学习.md) 解释了 MNIST 作业里张量形状为什么那样变化；[19](19-遥感与小作业综合实践.md) 把 SAT-6 的“关系学习”和“六分类”分开讲清楚。SAT-6 作业最后要把 embedding 交给 KNN / SVM / 随机森林，所以 [06](06-k近邻算法与距离度量.md) 的距离度量与“冻结特征 + 传统分类器”协议也要读。

### 3.2 🔬 主攻大作业（Omniglot / Koch 复现）

先读 [01](01-机器学习基本概念与评估.md)、[10](10-神经网络-前向传播与反向传播.md)、[11](11-卷积神经网络-从矩阵到特征学习.md)，再读 [06](06-k近邻算法与距离度量.md)（推理阶段就是 1-最近邻）→ [15](15-度量学习-孪生对比与三元组网络.md) → [16](16-单样本学习与Omniglot实验体系.md) → [18](18-实验设计与统计推断.md)。需要解释 Transformer 扩展时，再读 [17](17-注意力机制与视觉Transformer.md)。

### 3.3 📖 准备考试或系统复习

按文件序号通读。[02](02-数学基础一-向量矩阵与微分.md)、[03](03-数学基础二-概率统计与最优化.md) 负责推导工具；[04](04-贝叶斯分类器与朴素贝叶斯.md)–[09](09-支持向量机-从感知机到核技巧.md) 对应教材与 PPT 的经典模型（其中 [06](06-k近邻算法与距离度量.md) 对应教材 ch6，也是手写笔记花篇幅最多的一章）；[10](10-神经网络-前向传播与反向传播.md)–[13](13-循环神经网络与生成对抗网络.md) 对应深度学习；[14](14-无监督与半监督学习专题.md) 覆盖教材剩余主题（含自编码器与受限玻尔兹曼机）；[20](20-学习方法与资源索引.md) 提供术语表和公式速查。

## 4. ✅ 贯穿全书的四个习惯

1. **先问任务，再看模型**。是二分类、多分类、回归、关系判断，还是 20-way 1-shot？任务不同，指标和训练数据都不同。
2. **永远写下张量形状**。$(N,1,28,28)\\to(N,8,28,28)$ 这样的记录比抽象描述更能发现错误。
3. **区分参数、梯度、缓存、超参数**。权重 $W$ 会被优化器更新；梯度 $\\nabla W$ 只说明变化方向；ReLU mask 只服务反向传播；学习率和批大小是人为设定的。
4. **用验证集选模型，用测试集报告结果**。同一批测试题重复比较时，要看配对统计而不是只看百分点差。详见 [18](18-实验设计与统计推断.md)。

## 5. 🧾 材料来源与态度

- 教材：《机器学习：原理、算法与应用》（雷明），22 章扫描版，提供章节框架。
- 课堂 PPT：贝叶斯、LDA、SVM、线性模型、CNN；手写笔记是教材页上的橙色标注，重点在推导动机与“为什么”。笔记覆盖教材 ch1–2、ch5、ch6、ch11、ch12、ch14–15，其中 **ch6 k 近邻占 6 页（含一整页手写小结）**，是笔记投入最多的章节之一。
- 作业仓库：大作业 \`machine-learning-course-design/\`（\`AGENTS.md\` 记录结果，\`todos.md\` 列出尚未完成的受控对照，任务 1–5、多种子复测与 ViT 扩展见 \`README.md\`、\`docs/analysis.md\`）；小作业 \`machine-learning-course-practice/\`（贝叶斯鸢尾花、回归树、MNIST 全连接、MNIST CNN、SAT-6 孪生与六分类、长江中游降水等级 LDA 判别）。
- 论文与官方文档：Koch 2015、Lake Omniglot、DrLIM、FaceNet、ViT、CCT、scikit-learn、PyTorch。链接集中在 [20](20-学习方法与资源索引.md)。

对课堂笔记和实验结论采取客观态度：它们指出方向并提供可核对的数字，但不等于普遍定理。凡涉及具体数值，本教程都会注明“哪个种子、哪套划分、哪个指标”。笔记里被发现的数值或记号错误（如 ch6 距离算例的 $\\sqrt{10}/4/4$ 应为 $\\sqrt{18}/6/3$），在对应章节里会指出并给出正确版本，同时说明这类错误该怎么自检。

## 6. 🚀 小结

这套教程不是“公式清单”，而是一条可反复走通的路径：**数据 → 特征 → 模型 → 损失 → 梯度 → 更新 → 验证 → 测试 → 解释**。建议在阅读每一章时，都用手边的作业数据走一遍这条路径；遇到不清楚的符号，回查 [20](20-学习方法与资源索引.md) 的术语表。下一章：[机器学习基本概念与评估](01-机器学习基本概念与评估.md)。
`,ml=Object.fromEntries(mu.map(e=>[e.id,e])),du={id:"README",num:0,title:"总览与学习路线",h1:"机器学习教程总览",excerpt:"三条主线、阅读顺序与材料来源：先建立地图，再逐章深入。",content:K8},X8=[{label:"开始之前",ids:["README"]},{label:"基础与评估",range:[1,3]},{label:"经典机器学习",range:[4,9]},{label:"神经网络与深度学习",range:[10,13]},{label:"表示学习与专题",range:[14,17]},{label:"实验、遥感与实践",range:[18,20]}],Qa=[du,...mu];function c3(e){return!e||e==="README"?"README":ml[e]?e:mu.find(t=>t.num===Number(e))?.id||e}function Y8(e=""){const t=e.trim().toLowerCase(),n=r=>!t||r.title.toLowerCase().includes(t)||String(r.num).padStart(2,"0").includes(t)||r.excerpt.toLowerCase().includes(t);return X8.map(r=>({label:r.label,docs:r.range?mu.filter(a=>a.num>=r.range[0]&&a.num<=r.range[1]&&n(a)):[du].filter(n)})).filter(r=>r.docs.length)}function Z8(e){const t=Qa.findIndex(n=>n.id===e);return t<0?du:Qa[Math.min(t+1,Qa.length-1)]}function J8(e){const t=Qa.findIndex(n=>n.id===e);return t<=0?null:Qa[t-1]}const h3="mlc-theme",f3=window.matchMedia("(prefers-color-scheme: dark)"),ei=localStorage.getItem(h3),ti=new URLSearchParams(location.search).get("theme"),Sr=wi(ti==="dark"||ti==="light"?ti:ei==="dark"||ei==="light"?ei:f3.matches?"dark":"light"),m3=wi(ti==="dark"||ti==="light"||ei==="dark"||ei==="light");f3.addEventListener("change",e=>{m3.value||(Sr.value=e.matches?"dark":"light")});t5(()=>{document.documentElement.dataset.theme=Sr.value});function p4(){m3.value=!0,Sr.value=Sr.value==="dark"?"light":"dark",localStorage.setItem(h3,Sr.value)}const it=_i({toc:[],activeHeading:"",progress:0,sidebarOpen:!1});function Q8(e){it.toc=e,it.activeHeading=e[0]?.id||""}const ep={class:"app-shell"},tp={class:"topbar"},np={class:"search"},rp=["aria-label"],ap={key:0,viewBox:"0 0 24 24",width:"19",height:"19","aria-hidden":"true"},ip={key:1,viewBox:"0 0 24 24",width:"19",height:"19","aria-hidden":"true"},sp={class:"sidebar__inner"},up={class:"nav-group__label"},op={class:"nav-item__num"},lp={class:"nav-item__title"},cp={key:0,class:"sidebar__empty"},hp={class:"main__inner"},fp={key:1,class:"toc"},mp=["href","onClick"],dp={__name:"App",setup(e){const t=o3(),n=u3(),r=wi(""),a=nt(()=>Y8(r.value)),i=nt(()=>c3(t.meta.id||t.params.id)),l=$=>String($).padStart(2,"0");function c(){const $=document.documentElement,_=$.scrollHeight-$.clientHeight;it.progress=_>0?Math.min(100,Math.round($.scrollTop/_*100)):0}function h($){n.replace({path:t.path,hash:`#${$}`}),document.getElementById($)?.scrollIntoView({behavior:"smooth",block:"start"})}function m(){window.scrollTo({top:0,behavior:"smooth"})}function p($){$.key==="/"&&document.activeElement?.tagName!=="INPUT"&&($.preventDefault(),document.querySelector(".search input")?.focus()),$.key==="Escape"&&(it.sidebarOpen=!1)}return kr(()=>t.fullPath,()=>{it.sidebarOpen=!1,c()}),Si(()=>{window.addEventListener("scroll",c,{passive:!0}),window.addEventListener("keydown",p),c()}),uu(()=>{window.removeEventListener("scroll",c),window.removeEventListener("keydown",p)}),($,_)=>{const A=xo("RouterLink"),C=xo("RouterView");return F0(),ct("div",ep,[qe("div",{class:"progress-bar",style:eu({width:`${S0(it).progress}%`})},null,4),qe("header",tp,[qe("button",{class:"icon-btn menu-btn",type:"button","aria-label":"打开章节目录",onClick:_[0]||(_[0]=F=>S0(it).sidebarOpen=!S0(it).sidebarOpen)},[..._[6]||(_[6]=[qe("svg",{viewBox:"0 0 24 24",width:"20",height:"20","aria-hidden":"true"},[qe("path",{d:"M4 7h16M4 12h16M4 17h16",fill:"none",stroke:"currentColor","stroke-width":"1.8","stroke-linecap":"round"})],-1)])]),ut(A,{to:"/",class:"brand",onClick:_[1]||(_[1]=F=>S0(it).sidebarOpen=!1)},{default:yr(()=>[..._[7]||(_[7]=[qe("span",{class:"brand__mark"},[qe("svg",{viewBox:"0 0 32 32",width:"20",height:"20","aria-hidden":"true"},[qe("path",{d:"M7 9h18M7 16h18M7 23h12",fill:"none",stroke:"currentColor","stroke-width":"2.6","stroke-linecap":"round"})])],-1),qe("span",{class:"brand__text"},[Of("机器学习教程"),qe("small",null,"ML Cookbook")],-1)])]),_:1}),_[12]||(_[12]=qe("div",{class:"topbar__spacer"},null,-1)),qe("label",np,[_[8]||(_[8]=qe("svg",{viewBox:"0 0 24 24",width:"16",height:"16","aria-hidden":"true"},[qe("circle",{cx:"11",cy:"11",r:"6.5",fill:"none",stroke:"currentColor","stroke-width":"1.8"}),qe("path",{d:"m16 16 4.5 4.5",fill:"none",stroke:"currentColor","stroke-width":"1.8","stroke-linecap":"round"})],-1)),Jd(qe("input",{"onUpdate:modelValue":_[2]||(_[2]=F=>r.value=F),type:"search",placeholder:"搜索章节…","aria-label":"搜索章节"},null,512),[[N7,r.value]]),_[9]||(_[9]=qe("kbd",null,"/",-1))]),qe("button",{class:"icon-btn",type:"button","aria-label":S0(Sr)==="dark"?"切换到浅色模式":"切换到深色模式",onClick:_[3]||(_[3]=(...F)=>S0(p4)&&S0(p4)(...F))},[S0(Sr)==="dark"?(F0(),ct("svg",ap,[..._[10]||(_[10]=[qe("circle",{cx:"12",cy:"12",r:"4.2",fill:"none",stroke:"currentColor","stroke-width":"1.8"},null,-1),qe("path",{d:"M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.2 5.2l1.4 1.4M17.4 17.4l1.4 1.4M18.8 5.2l-1.4 1.4M6.6 17.4l-1.4 1.4",fill:"none",stroke:"currentColor","stroke-width":"1.7","stroke-linecap":"round"},null,-1)])])):(F0(),ct("svg",ip,[..._[11]||(_[11]=[qe("path",{d:"M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5Z",fill:"none",stroke:"currentColor","stroke-width":"1.8","stroke-linejoin":"round"},null,-1)])]))],8,rp),_[13]||(_[13]=qe("a",{class:"icon-btn github-link",href:"https://github.com/YiHanChangBanQingChun/machine-learning-cookbook",target:"_blank",rel:"noopener noreferrer","aria-label":"在 GitHub 上查看源码"},[qe("svg",{viewBox:"0 0 24 24",width:"19",height:"19","aria-hidden":"true"},[qe("path",{d:"M12 2.5a9.5 9.5 0 0 0-3 18.5c.5.1.7-.2.7-.5v-1.8c-2.7.6-3.3-1.3-3.3-1.3-.4-1.1-1.1-1.4-1.1-1.4-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.5 2.3 1.1 2.9.8.1-.6.4-1.1.6-1.4-2.2-.2-4.5-1.1-4.5-4.9 0-1.1.4-2 1-2.7-.1-.2-.4-1.2.1-2.6 0 0 .8-.3 2.7 1a9.3 9.3 0 0 1 4.9 0c1.9-1.3 2.7-1 2.7-1 .5 1.4.2 2.4.1 2.6.6.7 1 1.6 1 2.7 0 3.8-2.3 4.7-4.5 4.9.4.3.7.9.7 1.9v2.7c0 .3.2.6.7.5a9.5 9.5 0 0 0-3-18.5Z",fill:"currentColor"})])],-1))]),S0(it).sidebarOpen?(F0(),ct("div",{key:0,class:"drawer-mask",onClick:_[4]||(_[4]=F=>S0(it).sidebarOpen=!1)})):tr("",!0),qe("aside",{class:ma(["sidebar",{"sidebar--open":S0(it).sidebarOpen}])},[qe("div",sp,[_[14]||(_[14]=qe("div",{class:"sidebar__heading"},"章节目录",-1)),(F0(!0),ct(Ct,null,D1(a.value,F=>(F0(),ct("nav",{key:F.label,class:"nav-group"},[qe("div",up,Pt(F.label),1),(F0(!0),ct(Ct,null,D1(F.docs,H=>(F0(),li(A,{key:H.id,to:H.id==="README"?"/":`/ch/${H.id}`,class:ma(["nav-item",{"nav-item--active":i.value===H.id}]),onClick:_[5]||(_[5]=G=>S0(it).sidebarOpen=!1)},{default:yr(()=>[qe("span",op,Pt(H.id==="README"?"◎":l(H.num)),1),qe("span",lp,Pt(H.title),1)]),_:2},1032,["to","class"]))),128))]))),128)),a.value.length?tr("",!0):(F0(),ct("p",cp,"没有匹配的章节")),_[15]||(_[15]=qe("div",{class:"sidebar__foot"},"21 章正文 · 44 张原创配图",-1))])],2),qe("main",{class:"main",onScrollPassive:c},[qe("div",hp,[ut(C,null,{default:yr(({Component:F})=>[ut(q2,{name:"page",mode:"out-in"},{default:yr(()=>[(F0(),li($5(F),{key:S0(t).fullPath}))]),_:2},1024)]),_:1}),_[16]||(_[16]=qe("footer",{class:"site-foot"}," 面向遥感与测绘背景的机器学习教程 · 内容按课程 PPT、手写笔记与作业体系整理 ",-1))])],32),S0(it).toc.length?(F0(),ct("aside",fp,[_[17]||(_[17]=qe("div",{class:"toc__title"},"本页目录",-1)),qe("ul",null,[(F0(!0),ct(Ct,null,D1(S0(it).toc,F=>(F0(),ct("li",{key:F.id,class:ma(["toc__item",`toc__item--h${F.level}`,{"toc__item--active":S0(it).activeHeading===F.id}])},[qe("a",{href:`#${S0(t).path}#${F.id}`,onClick:F7(H=>h(F.id),["prevent"])},Pt(F.text),9,mp)],2))),128))])])):tr("",!0),ut(q2,{name:"fade"},{default:yr(()=>[S0(it).progress>18?(F0(),ct("button",{key:0,class:"back-top",type:"button","aria-label":"回到顶部",onClick:m},[..._[18]||(_[18]=[qe("svg",{viewBox:"0 0 24 24",width:"18",height:"18","aria-hidden":"true"},[qe("path",{d:"M12 19V5m-6 6 6-6 6 6",fill:"none",stroke:"currentColor","stroke-width":"1.9","stroke-linecap":"round","stroke-linejoin":"round"})],-1)])])):tr("",!0)]),_:1})])}}},pp="modulepreload",bp=function(e){return"/machine-learning-cookbook/"+e},b4={},gp=function(t,n,r){let a=Promise.resolve();if(n&&n.length>0){let h=function(m){return Promise.all(m.map(p=>Promise.resolve(p).then($=>({status:"fulfilled",value:$}),$=>({status:"rejected",reason:$}))))};document.getElementsByTagName("link");const l=document.querySelector("meta[property=csp-nonce]"),c=l?.nonce||l?.getAttribute("nonce");a=h(n.map(m=>{if(m=bp(m),m in b4)return;b4[m]=!0;const p=m.endsWith(".css"),$=p?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${m}"]${$}`))return;const _=document.createElement("link");if(_.rel=p?"stylesheet":pp,p||(_.as="script"),_.crossOrigin="",_.href=m,c&&_.setAttribute("nonce",c),document.head.appendChild(_),p)return new Promise((A,C)=>{_.addEventListener("load",A),_.addEventListener("error",()=>C(new Error(`Unable to preload CSS for ${m}`)))})}))}function i(l){const c=new Event("vite:preloadError",{cancelable:!0});if(c.payload=l,window.dispatchEvent(c),!c.defaultPrevented)throw l}return a.then(l=>{for(const c of l||[])c.status==="rejected"&&i(c.reason);return t().catch(i)})},$p=["innerHTML"],xp={__name:"MarkdownView",props:{html:{type:String,default:""},dark:{type:Boolean,default:!1}},setup(e){const t=e,n=wi(null);let r=0,a=null;async function i(){return a||(a=(await gp(async()=>{const{default:c}=await import("./mermaid.core-Dz-f7J_3.js").then(h=>h.bO);return{default:c}},[])).default),a}async function l(){if(!n.value)return;const c=await i();if(!n.value)return;c.initialize({startOnLoad:!1,securityLevel:"loose",theme:t.dark?"dark":"default",themeVariables:{fontFamily:"PingFang SC, Hiragino Sans GB, Microsoft YaHei, sans-serif",fontSize:"15px",primaryColor:t.dark?"#243730":"#e6f0ea",primaryBorderColor:t.dark?"#4e6d61":"#8fb5a3",primaryTextColor:t.dark?"#e6ebe8":"#26312d",lineColor:t.dark?"#8aa096":"#6d887c"}});const h=Array.from(n.value.querySelectorAll(".mermaid-block"));for(const m of h){const p=decodeURIComponent(m.dataset.src||"");m.innerHTML='<div class="mermaid-loading">正在绘制图表…</div>';try{const{svg:$}=await c.render(`mlc-mermaid-${++r}`,p);m.isConnected&&(m.innerHTML=$)}catch($){m.isConnected&&(m.innerHTML='<pre class="mermaid-error">图表渲染失败：'+String($?.message||$).replace(/[<>&]/g,"")+"</pre>")}}}return Si(l),kr(()=>[t.html,t.dark],()=>ai(l)),(c,h)=>(F0(),ct("div",{ref_key:"root",ref:n,class:"markdown-body",innerHTML:e.html},null,8,$p))}},g4={};function yp(e){let t=g4[e];if(t)return t;t=g4[e]=[];for(let n=0;n<128;n++){const r=String.fromCharCode(n);t.push(r)}for(let n=0;n<e.length;n++){const r=e.charCodeAt(n);t[r]="%"+("0"+r.toString(16).toUpperCase()).slice(-2)}return t}function ya(e,t){typeof t!="string"&&(t=ya.defaultChars);const n=yp(t);return e.replace(/(%[a-f0-9]{2})+/gi,function(r){let a="";for(let i=0,l=r.length;i<l;i+=3){const c=parseInt(r.slice(i+1,i+3),16);if(c<128){a+=n[c];continue}if((c&224)===192&&i+3<l){const h=parseInt(r.slice(i+4,i+6),16);if((h&192)===128){const m=c<<6&1984|h&63;m<128?a+="��":a+=String.fromCharCode(m),i+=3;continue}}if((c&240)===224&&i+6<l){const h=parseInt(r.slice(i+4,i+6),16),m=parseInt(r.slice(i+7,i+9),16);if((h&192)===128&&(m&192)===128){const p=c<<12&61440|h<<6&4032|m&63;p<2048||p>=55296&&p<=57343?a+="���":a+=String.fromCharCode(p),i+=6;continue}}if((c&248)===240&&i+9<l){const h=parseInt(r.slice(i+4,i+6),16),m=parseInt(r.slice(i+7,i+9),16),p=parseInt(r.slice(i+10,i+12),16);if((h&192)===128&&(m&192)===128&&(p&192)===128){let $=c<<18&1835008|h<<12&258048|m<<6&4032|p&63;$<65536||$>1114111?a+="����":($-=65536,a+=String.fromCharCode(55296+($>>10),56320+($&1023))),i+=9;continue}}a+="�"}return a})}ya.defaultChars=";/?:@&=+$,#";ya.componentChars="";const $4={};function vp(e){let t=$4[e];if(t)return t;t=$4[e]=[];for(let n=0;n<128;n++){const r=String.fromCharCode(n);/^[0-9a-z]$/i.test(r)?t.push(r):t.push("%"+("0"+n.toString(16).toUpperCase()).slice(-2))}for(let n=0;n<e.length;n++)t[e.charCodeAt(n)]=e[n];return t}function Ti(e,t,n){typeof t!="string"&&(n=t,t=Ti.defaultChars),typeof n>"u"&&(n=!0);const r=vp(t);let a="";for(let i=0,l=e.length;i<l;i++){const c=e.charCodeAt(i);if(n&&c===37&&i+2<l&&/^[0-9a-f]{2}$/i.test(e.slice(i+1,i+3))){a+=e.slice(i,i+3),i+=2;continue}if(c<128){a+=r[c];continue}if(c>=55296&&c<=57343){if(c>=55296&&c<=56319&&i+1<l){const h=e.charCodeAt(i+1);if(h>=56320&&h<=57343){a+=encodeURIComponent(e[i]+e[i+1]),i++;continue}}a+="%EF%BF%BD";continue}a+=encodeURIComponent(e[i])}return a}Ti.defaultChars=";/?:@&=+$,-_.!~*'()#";Ti.componentChars="-_.!~*'()";function dl(e){let t="";return t+=e.protocol||"",t+=e.slashes?"//":"",t+=e.auth?e.auth+"@":"",e.hostname&&e.hostname.indexOf(":")!==-1?t+="["+e.hostname+"]":t+=e.hostname||"",t+=e.port?":"+e.port:"",t+=e.pathname||"",t+=e.search||"",t+=e.hash||"",t}function Ps(){this.protocol=null,this.slashes=null,this.auth=null,this.port=null,this.hostname=null,this.hash=null,this.search=null,this.pathname=null}const _p=/^([a-z0-9.+-]+:)/i,wp=/:[0-9]*$/,kp=/^(\/\/?(?!\/)[^\?\s]*)(\?[^\s]*)?$/,Sp=["<",">",'"',"`"," ","\r",`
`,"	"],Ap=["{","}","|","\\","^","`"].concat(Sp),Tp=["'"].concat(Ap),x4=["%","/","?",";","#"].concat(Tp),y4=["/","?","#"],Cp=255,v4=/^[+a-z0-9A-Z_-]{0,63}$/,Dp=/^([+a-z0-9A-Z_-]{0,63})(.*)$/,_4={javascript:!0,"javascript:":!0},w4={http:!0,https:!0,ftp:!0,gopher:!0,file:!0,"http:":!0,"https:":!0,"ftp:":!0,"gopher:":!0,"file:":!0};function pl(e,t){if(e&&e instanceof Ps)return e;const n=new Ps;return n.parse(e,t),n}Ps.prototype.parse=function(e,t){let n,r,a,i=e;if(i=i.trim(),!t&&e.split("#").length===1){const m=kp.exec(i);if(m)return this.pathname=m[1],m[2]&&(this.search=m[2]),this}let l=_p.exec(i);if(l&&(l=l[0],n=l.toLowerCase(),this.protocol=l,i=i.substr(l.length)),(t||l||i.match(/^\/\/[^@\/]+@[^@\/]+/))&&(a=i.substr(0,2)==="//",a&&!(l&&_4[l])&&(i=i.substr(2),this.slashes=!0)),!_4[l]&&(a||l&&!w4[l])){let m=-1;for(let C=0;C<y4.length;C++)r=i.indexOf(y4[C]),r!==-1&&(m===-1||r<m)&&(m=r);let p,$;m===-1?$=i.lastIndexOf("@"):$=i.lastIndexOf("@",m),$!==-1&&(p=i.slice(0,$),i=i.slice($+1),this.auth=p),m=-1;for(let C=0;C<x4.length;C++)r=i.indexOf(x4[C]),r!==-1&&(m===-1||r<m)&&(m=r);m===-1&&(m=i.length),i[m-1]===":"&&m--;const _=i.slice(0,m);i=i.slice(m),this.parseHost(_),this.hostname=this.hostname||"";const A=this.hostname[0]==="["&&this.hostname[this.hostname.length-1]==="]";if(!A){const C=this.hostname.split(/\./);for(let F=0,H=C.length;F<H;F++){const G=C[F];if(G&&!G.match(v4)){let U="";for(let K=0,W=G.length;K<W;K++)G.charCodeAt(K)>127?U+="x":U+=G[K];if(!U.match(v4)){const K=C.slice(0,F),W=C.slice(F+1),te=G.match(Dp);te&&(K.push(te[1]),W.unshift(te[2])),W.length&&(i=W.join(".")+i),this.hostname=K.join(".");break}}}}this.hostname.length>Cp&&(this.hostname=""),A&&(this.hostname=this.hostname.substr(1,this.hostname.length-2))}const c=i.indexOf("#");c!==-1&&(this.hash=i.substr(c),i=i.slice(0,c));const h=i.indexOf("?");return h!==-1&&(this.search=i.substr(h),i=i.slice(0,h)),i&&(this.pathname=i),w4[n]&&this.hostname&&!this.pathname&&(this.pathname=""),this};Ps.prototype.parseHost=function(e){let t=wp.exec(e);t&&(t=t[0],t!==":"&&(this.port=t.substr(1)),e=e.substr(0,e.length-t.length)),e&&(this.hostname=e)};const Mp=Object.freeze(Object.defineProperty({__proto__:null,decode:ya,encode:Ti,format:dl,parse:pl},Symbol.toStringTag,{value:"Module"})),d3=/[\0-\uD7FF\uE000-\uFFFF]|[\uD800-\uDBFF][\uDC00-\uDFFF]|[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF]/,p3=/[\0-\x1F\x7F-\x9F]/,zp=/[\xAD\u0600-\u0605\u061C\u06DD\u070F\u0890\u0891\u08E2\u180E\u200B-\u200F\u202A-\u202E\u2060-\u2064\u2066-\u206F\uFEFF\uFFF9-\uFFFB]|\uD804[\uDCBD\uDCCD]|\uD80D[\uDC30-\uDC3F]|\uD82F[\uDCA0-\uDCA3]|\uD834[\uDD73-\uDD7A]|\uDB40[\uDC01\uDC20-\uDC7F]/,bl=/[!-#%-\*,-\/:;\?@\[-\]_\{\}\xA1\xA7\xAB\xB6\xB7\xBB\xBF\u037E\u0387\u055A-\u055F\u0589\u058A\u05BE\u05C0\u05C3\u05C6\u05F3\u05F4\u0609\u060A\u060C\u060D\u061B\u061D-\u061F\u066A-\u066D\u06D4\u0700-\u070D\u07F7-\u07F9\u0830-\u083E\u085E\u0964\u0965\u0970\u09FD\u0A76\u0AF0\u0C77\u0C84\u0DF4\u0E4F\u0E5A\u0E5B\u0F04-\u0F12\u0F14\u0F3A-\u0F3D\u0F85\u0FD0-\u0FD4\u0FD9\u0FDA\u104A-\u104F\u10FB\u1360-\u1368\u1400\u166E\u169B\u169C\u16EB-\u16ED\u1735\u1736\u17D4-\u17D6\u17D8-\u17DA\u1800-\u180A\u1944\u1945\u1A1E\u1A1F\u1AA0-\u1AA6\u1AA8-\u1AAD\u1B5A-\u1B60\u1B7D\u1B7E\u1BFC-\u1BFF\u1C3B-\u1C3F\u1C7E\u1C7F\u1CC0-\u1CC7\u1CD3\u2010-\u2027\u2030-\u2043\u2045-\u2051\u2053-\u205E\u207D\u207E\u208D\u208E\u2308-\u230B\u2329\u232A\u2768-\u2775\u27C5\u27C6\u27E6-\u27EF\u2983-\u2998\u29D8-\u29DB\u29FC\u29FD\u2CF9-\u2CFC\u2CFE\u2CFF\u2D70\u2E00-\u2E2E\u2E30-\u2E4F\u2E52-\u2E5D\u3001-\u3003\u3008-\u3011\u3014-\u301F\u3030\u303D\u30A0\u30FB\uA4FE\uA4FF\uA60D-\uA60F\uA673\uA67E\uA6F2-\uA6F7\uA874-\uA877\uA8CE\uA8CF\uA8F8-\uA8FA\uA8FC\uA92E\uA92F\uA95F\uA9C1-\uA9CD\uA9DE\uA9DF\uAA5C-\uAA5F\uAADE\uAADF\uAAF0\uAAF1\uABEB\uFD3E\uFD3F\uFE10-\uFE19\uFE30-\uFE52\uFE54-\uFE61\uFE63\uFE68\uFE6A\uFE6B\uFF01-\uFF03\uFF05-\uFF0A\uFF0C-\uFF0F\uFF1A\uFF1B\uFF1F\uFF20\uFF3B-\uFF3D\uFF3F\uFF5B\uFF5D\uFF5F-\uFF65]|\uD800[\uDD00-\uDD02\uDF9F\uDFD0]|\uD801\uDD6F|\uD802[\uDC57\uDD1F\uDD3F\uDE50-\uDE58\uDE7F\uDEF0-\uDEF6\uDF39-\uDF3F\uDF99-\uDF9C]|\uD803[\uDEAD\uDF55-\uDF59\uDF86-\uDF89]|\uD804[\uDC47-\uDC4D\uDCBB\uDCBC\uDCBE-\uDCC1\uDD40-\uDD43\uDD74\uDD75\uDDC5-\uDDC8\uDDCD\uDDDB\uDDDD-\uDDDF\uDE38-\uDE3D\uDEA9]|\uD805[\uDC4B-\uDC4F\uDC5A\uDC5B\uDC5D\uDCC6\uDDC1-\uDDD7\uDE41-\uDE43\uDE60-\uDE6C\uDEB9\uDF3C-\uDF3E]|\uD806[\uDC3B\uDD44-\uDD46\uDDE2\uDE3F-\uDE46\uDE9A-\uDE9C\uDE9E-\uDEA2\uDF00-\uDF09]|\uD807[\uDC41-\uDC45\uDC70\uDC71\uDEF7\uDEF8\uDF43-\uDF4F\uDFFF]|\uD809[\uDC70-\uDC74]|\uD80B[\uDFF1\uDFF2]|\uD81A[\uDE6E\uDE6F\uDEF5\uDF37-\uDF3B\uDF44]|\uD81B[\uDE97-\uDE9A\uDFE2]|\uD82F\uDC9F|\uD836[\uDE87-\uDE8B]|\uD83A[\uDD5E\uDD5F]/,b3=/[\$\+<->\^`\|~\xA2-\xA6\xA8\xA9\xAC\xAE-\xB1\xB4\xB8\xD7\xF7\u02C2-\u02C5\u02D2-\u02DF\u02E5-\u02EB\u02ED\u02EF-\u02FF\u0375\u0384\u0385\u03F6\u0482\u058D-\u058F\u0606-\u0608\u060B\u060E\u060F\u06DE\u06E9\u06FD\u06FE\u07F6\u07FE\u07FF\u0888\u09F2\u09F3\u09FA\u09FB\u0AF1\u0B70\u0BF3-\u0BFA\u0C7F\u0D4F\u0D79\u0E3F\u0F01-\u0F03\u0F13\u0F15-\u0F17\u0F1A-\u0F1F\u0F34\u0F36\u0F38\u0FBE-\u0FC5\u0FC7-\u0FCC\u0FCE\u0FCF\u0FD5-\u0FD8\u109E\u109F\u1390-\u1399\u166D\u17DB\u1940\u19DE-\u19FF\u1B61-\u1B6A\u1B74-\u1B7C\u1FBD\u1FBF-\u1FC1\u1FCD-\u1FCF\u1FDD-\u1FDF\u1FED-\u1FEF\u1FFD\u1FFE\u2044\u2052\u207A-\u207C\u208A-\u208C\u20A0-\u20C0\u2100\u2101\u2103-\u2106\u2108\u2109\u2114\u2116-\u2118\u211E-\u2123\u2125\u2127\u2129\u212E\u213A\u213B\u2140-\u2144\u214A-\u214D\u214F\u218A\u218B\u2190-\u2307\u230C-\u2328\u232B-\u2426\u2440-\u244A\u249C-\u24E9\u2500-\u2767\u2794-\u27C4\u27C7-\u27E5\u27F0-\u2982\u2999-\u29D7\u29DC-\u29FB\u29FE-\u2B73\u2B76-\u2B95\u2B97-\u2BFF\u2CE5-\u2CEA\u2E50\u2E51\u2E80-\u2E99\u2E9B-\u2EF3\u2F00-\u2FD5\u2FF0-\u2FFF\u3004\u3012\u3013\u3020\u3036\u3037\u303E\u303F\u309B\u309C\u3190\u3191\u3196-\u319F\u31C0-\u31E3\u31EF\u3200-\u321E\u322A-\u3247\u3250\u3260-\u327F\u328A-\u32B0\u32C0-\u33FF\u4DC0-\u4DFF\uA490-\uA4C6\uA700-\uA716\uA720\uA721\uA789\uA78A\uA828-\uA82B\uA836-\uA839\uAA77-\uAA79\uAB5B\uAB6A\uAB6B\uFB29\uFBB2-\uFBC2\uFD40-\uFD4F\uFDCF\uFDFC-\uFDFF\uFE62\uFE64-\uFE66\uFE69\uFF04\uFF0B\uFF1C-\uFF1E\uFF3E\uFF40\uFF5C\uFF5E\uFFE0-\uFFE6\uFFE8-\uFFEE\uFFFC\uFFFD]|\uD800[\uDD37-\uDD3F\uDD79-\uDD89\uDD8C-\uDD8E\uDD90-\uDD9C\uDDA0\uDDD0-\uDDFC]|\uD802[\uDC77\uDC78\uDEC8]|\uD805\uDF3F|\uD807[\uDFD5-\uDFF1]|\uD81A[\uDF3C-\uDF3F\uDF45]|\uD82F\uDC9C|\uD833[\uDF50-\uDFC3]|\uD834[\uDC00-\uDCF5\uDD00-\uDD26\uDD29-\uDD64\uDD6A-\uDD6C\uDD83\uDD84\uDD8C-\uDDA9\uDDAE-\uDDEA\uDE00-\uDE41\uDE45\uDF00-\uDF56]|\uD835[\uDEC1\uDEDB\uDEFB\uDF15\uDF35\uDF4F\uDF6F\uDF89\uDFA9\uDFC3]|\uD836[\uDC00-\uDDFF\uDE37-\uDE3A\uDE6D-\uDE74\uDE76-\uDE83\uDE85\uDE86]|\uD838[\uDD4F\uDEFF]|\uD83B[\uDCAC\uDCB0\uDD2E\uDEF0\uDEF1]|\uD83C[\uDC00-\uDC2B\uDC30-\uDC93\uDCA0-\uDCAE\uDCB1-\uDCBF\uDCC1-\uDCCF\uDCD1-\uDCF5\uDD0D-\uDDAD\uDDE6-\uDE02\uDE10-\uDE3B\uDE40-\uDE48\uDE50\uDE51\uDE60-\uDE65\uDF00-\uDFFF]|\uD83D[\uDC00-\uDED7\uDEDC-\uDEEC\uDEF0-\uDEFC\uDF00-\uDF76\uDF7B-\uDFD9\uDFE0-\uDFEB\uDFF0]|\uD83E[\uDC00-\uDC0B\uDC10-\uDC47\uDC50-\uDC59\uDC60-\uDC87\uDC90-\uDCAD\uDCB0\uDCB1\uDD00-\uDE53\uDE60-\uDE6D\uDE70-\uDE7C\uDE80-\uDE88\uDE90-\uDEBD\uDEBF-\uDEC5\uDECE-\uDEDB\uDEE0-\uDEE8\uDEF0-\uDEF8\uDF00-\uDF92\uDF94-\uDFCA]/,g3=/[ \xA0\u1680\u2000-\u200A\u2028\u2029\u202F\u205F\u3000]/,Ep=Object.freeze(Object.defineProperty({__proto__:null,Any:d3,Cc:p3,Cf:zp,P:bl,S:b3,Z:g3},Symbol.toStringTag,{value:"Module"})),Np=new Uint16Array('ᵁ<Õıʊҝջאٵ۞ޢߖࠏ੊ઑඡ๭༉༦჊ረዡᐕᒝᓃᓟᔥ\0\0\0\0\0\0ᕫᛍᦍᰒᷝ὾⁠↰⊍⏀⏻⑂⠤⤒ⴈ⹈⿎〖㊺㘹㞬㣾㨨㩱㫠㬮ࠀEMabcfglmnoprstu\\bfms¦³¹ÈÏlig耻Æ䃆P耻&䀦cute耻Á䃁reve;䄂Āiyx}rc耻Â䃂;䐐r;쀀𝔄rave耻À䃀pha;䎑acr;䄀d;橓Āgp¡on;䄄f;쀀𝔸plyFunction;恡ing耻Å䃅Ācs¾Ãr;쀀𝒜ign;扔ilde耻Ã䃃ml耻Ä䃄ЀaceforsuåûþėĜĢħĪĀcrêòkslash;或Ŷöø;櫧ed;挆y;䐑ƀcrtąċĔause;戵noullis;愬a;䎒r;쀀𝔅pf;쀀𝔹eve;䋘còēmpeq;扎܀HOacdefhilorsuōőŖƀƞƢƵƷƺǜȕɳɸɾcy;䐧PY耻©䂩ƀcpyŝŢźute;䄆Ā;iŧŨ拒talDifferentialD;慅leys;愭ȀaeioƉƎƔƘron;䄌dil耻Ç䃇rc;䄈nint;戰ot;䄊ĀdnƧƭilla;䂸terDot;䂷òſi;䎧rcleȀDMPTǇǋǑǖot;抙inus;抖lus;投imes;抗oĀcsǢǸkwiseContourIntegral;戲eCurlyĀDQȃȏoubleQuote;思uote;怙ȀlnpuȞȨɇɕonĀ;eȥȦ户;橴ƀgitȯȶȺruent;扡nt;戯ourIntegral;戮ĀfrɌɎ;愂oduct;成nterClockwiseContourIntegral;戳oss;樯cr;쀀𝒞pĀ;Cʄʅ拓ap;才րDJSZacefiosʠʬʰʴʸˋ˗ˡ˦̳ҍĀ;oŹʥtrahd;椑cy;䐂cy;䐅cy;䐏ƀgrsʿ˄ˇger;怡r;憡hv;櫤Āayː˕ron;䄎;䐔lĀ;t˝˞戇a;䎔r;쀀𝔇Āaf˫̧Ācm˰̢riticalȀADGT̖̜̀̆cute;䂴oŴ̋̍;䋙bleAcute;䋝rave;䁠ilde;䋜ond;拄ferentialD;慆Ѱ̽\0\0\0͔͂\0Ѕf;쀀𝔻ƀ;DE͈͉͍䂨ot;惜qual;扐blèCDLRUVͣͲ΂ϏϢϸontourIntegraìȹoɴ͹\0\0ͻ»͉nArrow;懓Āeo·ΤftƀARTΐΖΡrrow;懐ightArrow;懔eåˊngĀLRΫτeftĀARγιrrow;柸ightArrow;柺ightArrow;柹ightĀATϘϞrrow;懒ee;抨pɁϩ\0\0ϯrrow;懑ownArrow;懕erticalBar;戥ǹABLRTaВЪаўѿͼrrowƀ;BUНОТ憓ar;椓pArrow;懵reve;䌑eft˒к\0ц\0ѐightVector;楐eeVector;楞ectorĀ;Bљњ憽ar;楖ightǔѧ\0ѱeeVector;楟ectorĀ;BѺѻ懁ar;楗eeĀ;A҆҇护rrow;憧ĀctҒҗr;쀀𝒟rok;䄐ࠀNTacdfglmopqstuxҽӀӄӋӞӢӧӮӵԡԯԶՒ՝ՠեG;䅊H耻Ð䃐cute耻É䃉ƀaiyӒӗӜron;䄚rc耻Ê䃊;䐭ot;䄖r;쀀𝔈rave耻È䃈ement;戈ĀapӺӾcr;䄒tyɓԆ\0\0ԒmallSquare;旻erySmallSquare;斫ĀgpԦԪon;䄘f;쀀𝔼silon;䎕uĀaiԼՉlĀ;TՂՃ橵ilde;扂librium;懌Āci՗՚r;愰m;橳a;䎗ml耻Ë䃋Āipժկsts;戃onentialE;慇ʀcfiosօֈ֍ֲ׌y;䐤r;쀀𝔉lledɓ֗\0\0֣mallSquare;旼erySmallSquare;斪Ͱֺ\0ֿ\0\0ׄf;쀀𝔽All;戀riertrf;愱cò׋؀JTabcdfgorstר׬ׯ׺؀ؒؖ؛؝أ٬ٲcy;䐃耻>䀾mmaĀ;d׷׸䎓;䏜reve;䄞ƀeiy؇،ؐdil;䄢rc;䄜;䐓ot;䄠r;쀀𝔊;拙pf;쀀𝔾eater̀EFGLSTصلَٖٛ٦qualĀ;Lؾؿ扥ess;招ullEqual;执reater;檢ess;扷lantEqual;橾ilde;扳cr;쀀𝒢;扫ЀAacfiosuڅڋږڛڞڪھۊRDcy;䐪Āctڐڔek;䋇;䁞irc;䄤r;愌lbertSpace;愋ǰگ\0ڲf;愍izontalLine;攀Āctۃۅòکrok;䄦mpńېۘownHumðįqual;扏܀EJOacdfgmnostuۺ۾܃܇܎ܚܞܡܨ݄ݸދޏޕcy;䐕lig;䄲cy;䐁cute耻Í䃍Āiyܓܘrc耻Î䃎;䐘ot;䄰r;愑rave耻Ì䃌ƀ;apܠܯܿĀcgܴܷr;䄪inaryI;慈lieóϝǴ݉\0ݢĀ;eݍݎ戬Āgrݓݘral;戫section;拂isibleĀCTݬݲomma;恣imes;恢ƀgptݿރވon;䄮f;쀀𝕀a;䎙cr;愐ilde;䄨ǫޚ\0ޞcy;䐆l耻Ï䃏ʀcfosuެ޷޼߂ߐĀiyޱ޵rc;䄴;䐙r;쀀𝔍pf;쀀𝕁ǣ߇\0ߌr;쀀𝒥rcy;䐈kcy;䐄΀HJacfosߤߨ߽߬߱ࠂࠈcy;䐥cy;䐌ppa;䎚Āey߶߻dil;䄶;䐚r;쀀𝔎pf;쀀𝕂cr;쀀𝒦րJTaceflmostࠥࠩࠬࡐࡣ঳সে্਷ੇcy;䐉耻<䀼ʀcmnpr࠷࠼ࡁࡄࡍute;䄹bda;䎛g;柪lacetrf;愒r;憞ƀaeyࡗ࡜ࡡron;䄽dil;䄻;䐛Āfsࡨ॰tԀACDFRTUVarࡾࢩࢱࣦ࣠ࣼयज़ΐ४Ānrࢃ࢏gleBracket;柨rowƀ;BR࢙࢚࢞憐ar;懤ightArrow;懆eiling;挈oǵࢷ\0ࣃbleBracket;柦nǔࣈ\0࣒eeVector;楡ectorĀ;Bࣛࣜ懃ar;楙loor;挊ightĀAV࣯ࣵrrow;憔ector;楎Āerँगeƀ;AVउऊऐ抣rrow;憤ector;楚iangleƀ;BEतथऩ抲ar;槏qual;抴pƀDTVषूौownVector;楑eeVector;楠ectorĀ;Bॖॗ憿ar;楘ectorĀ;B॥०憼ar;楒ightáΜs̀EFGLSTॾঋকঝঢভqualGreater;拚ullEqual;扦reater;扶ess;檡lantEqual;橽ilde;扲r;쀀𝔏Ā;eঽা拘ftarrow;懚idot;䄿ƀnpw৔ਖਛgȀLRlr৞৷ਂਐeftĀAR০৬rrow;柵ightArrow;柷ightArrow;柶eftĀarγਊightáοightáϊf;쀀𝕃erĀLRਢਬeftArrow;憙ightArrow;憘ƀchtਾੀੂòࡌ;憰rok;䅁;扪Ѐacefiosuਗ਼੝੠੷੼અઋ઎p;椅y;䐜Ādl੥੯iumSpace;恟lintrf;愳r;쀀𝔐nusPlus;戓pf;쀀𝕄cò੶;䎜ҀJacefostuણધભીଔଙඑ඗ඞcy;䐊cute;䅃ƀaey઴હાron;䅇dil;䅅;䐝ƀgswે૰଎ativeƀMTV૓૟૨ediumSpace;怋hiĀcn૦૘ë૙eryThiî૙tedĀGL૸ଆreaterGreateòٳessLesóੈLine;䀊r;쀀𝔑ȀBnptଢନଷ଺reak;恠BreakingSpace;䂠f;愕ڀ;CDEGHLNPRSTV୕ୖ୪୼஡௫ఄ౞಄ದ೘ൡඅ櫬Āou୛୤ngruent;扢pCap;扭oubleVerticalBar;戦ƀlqxஃஊ஛ement;戉ualĀ;Tஒஓ扠ilde;쀀≂̸ists;戄reater΀;EFGLSTஶஷ஽௉௓௘௥扯qual;扱ullEqual;쀀≧̸reater;쀀≫̸ess;批lantEqual;쀀⩾̸ilde;扵umpń௲௽ownHump;쀀≎̸qual;쀀≏̸eĀfsఊధtTriangleƀ;BEచఛడ拪ar;쀀⧏̸qual;括s̀;EGLSTవశ఼ౄోౘ扮qual;扰reater;扸ess;쀀≪̸lantEqual;쀀⩽̸ilde;扴estedĀGL౨౹reaterGreater;쀀⪢̸essLess;쀀⪡̸recedesƀ;ESಒಓಛ技qual;쀀⪯̸lantEqual;拠ĀeiಫಹverseElement;戌ghtTriangleƀ;BEೋೌ೒拫ar;쀀⧐̸qual;拭ĀquೝഌuareSuĀbp೨೹setĀ;E೰ೳ쀀⊏̸qual;拢ersetĀ;Eഃആ쀀⊐̸qual;拣ƀbcpഓതൎsetĀ;Eഛഞ쀀⊂⃒qual;抈ceedsȀ;ESTലള഻െ抁qual;쀀⪰̸lantEqual;拡ilde;쀀≿̸ersetĀ;E൘൛쀀⊃⃒qual;抉ildeȀ;EFT൮൯൵ൿ扁qual;扄ullEqual;扇ilde;扉erticalBar;戤cr;쀀𝒩ilde耻Ñ䃑;䎝܀Eacdfgmoprstuvලෂ෉෕ෛ෠෧෼ขภยา฿ไlig;䅒cute耻Ó䃓Āiy෎ීrc耻Ô䃔;䐞blac;䅐r;쀀𝔒rave耻Ò䃒ƀaei෮ෲ෶cr;䅌ga;䎩cron;䎟pf;쀀𝕆enCurlyĀDQฎบoubleQuote;怜uote;怘;橔Āclวฬr;쀀𝒪ash耻Ø䃘iŬื฼de耻Õ䃕es;樷ml耻Ö䃖erĀBP๋๠Āar๐๓r;怾acĀek๚๜;揞et;掴arenthesis;揜Ҁacfhilors๿ງຊຏຒດຝະ໼rtialD;戂y;䐟r;쀀𝔓i;䎦;䎠usMinus;䂱Āipຢອncareplanåڝf;愙Ȁ;eio຺ູ໠໤檻cedesȀ;EST່້໏໚扺qual;檯lantEqual;扼ilde;找me;怳Ādp໩໮uct;戏ortionĀ;aȥ໹l;戝Āci༁༆r;쀀𝒫;䎨ȀUfos༑༖༛༟OT耻"䀢r;쀀𝔔pf;愚cr;쀀𝒬؀BEacefhiorsu༾གྷཇའཱིྦྷྪྭ႖ႩႴႾarr;椐G耻®䂮ƀcnrཎནབute;䅔g;柫rĀ;tཛྷཝ憠l;椖ƀaeyཧཬཱron;䅘dil;䅖;䐠Ā;vླྀཹ愜erseĀEUྂྙĀlq྇ྎement;戋uilibrium;懋pEquilibrium;楯r»ཹo;䎡ghtЀACDFTUVa࿁࿫࿳ဢဨၛႇϘĀnr࿆࿒gleBracket;柩rowƀ;BL࿜࿝࿡憒ar;懥eftArrow;懄eiling;按oǵ࿹\0စbleBracket;柧nǔည\0နeeVector;楝ectorĀ;Bဝသ懂ar;楕loor;挋Āerိ၃eƀ;AVဵံြ抢rrow;憦ector;楛iangleƀ;BEၐၑၕ抳ar;槐qual;抵pƀDTVၣၮၸownVector;楏eeVector;楜ectorĀ;Bႂႃ憾ar;楔ectorĀ;B႑႒懀ar;楓Āpuႛ႞f;愝ndImplies;楰ightarrow;懛ĀchႹႼr;愛;憱leDelayed;槴ڀHOacfhimoqstuფჱჷჽᄙᄞᅑᅖᅡᅧᆵᆻᆿĀCcჩხHcy;䐩y;䐨FTcy;䐬cute;䅚ʀ;aeiyᄈᄉᄎᄓᄗ檼ron;䅠dil;䅞rc;䅜;䐡r;쀀𝔖ortȀDLRUᄪᄴᄾᅉownArrow»ОeftArrow»࢚ightArrow»࿝pArrow;憑gma;䎣allCircle;战pf;쀀𝕊ɲᅭ\0\0ᅰt;戚areȀ;ISUᅻᅼᆉᆯ斡ntersection;抓uĀbpᆏᆞsetĀ;Eᆗᆘ抏qual;抑ersetĀ;Eᆨᆩ抐qual;抒nion;抔cr;쀀𝒮ar;拆ȀbcmpᇈᇛሉላĀ;sᇍᇎ拐etĀ;Eᇍᇕqual;抆ĀchᇠህeedsȀ;ESTᇭᇮᇴᇿ扻qual;檰lantEqual;扽ilde;承Tháྌ;我ƀ;esሒሓሣ拑rsetĀ;Eሜም抃qual;抇et»ሓրHRSacfhiorsሾቄ቉ቕ቞ቱቶኟዂወዑORN耻Þ䃞ADE;愢ĀHc቎ቒcy;䐋y;䐦Ābuቚቜ;䀉;䎤ƀaeyብቪቯron;䅤dil;䅢;䐢r;쀀𝔗Āeiቻ኉ǲኀ\0ኇefore;戴a;䎘Ācn኎ኘkSpace;쀀  Space;怉ldeȀ;EFTካኬኲኼ戼qual;扃ullEqual;扅ilde;扈pf;쀀𝕋ipleDot;惛Āctዖዛr;쀀𝒯rok;䅦ૡዷጎጚጦ\0ጬጱ\0\0\0\0\0ጸጽ፷ᎅ\0᏿ᐄᐊᐐĀcrዻጁute耻Ú䃚rĀ;oጇገ憟cir;楉rǣጓ\0጖y;䐎ve;䅬Āiyጞጣrc耻Û䃛;䐣blac;䅰r;쀀𝔘rave耻Ù䃙acr;䅪Ādiፁ፩erĀBPፈ፝Āarፍፐr;䁟acĀekፗፙ;揟et;掵arenthesis;揝onĀ;P፰፱拃lus;抎Āgp፻፿on;䅲f;쀀𝕌ЀADETadps᎕ᎮᎸᏄϨᏒᏗᏳrrowƀ;BDᅐᎠᎤar;椒ownArrow;懅ownArrow;憕quilibrium;楮eeĀ;AᏋᏌ报rrow;憥ownáϳerĀLRᏞᏨeftArrow;憖ightArrow;憗iĀ;lᏹᏺ䏒on;䎥ing;䅮cr;쀀𝒰ilde;䅨ml耻Ü䃜ҀDbcdefosvᐧᐬᐰᐳᐾᒅᒊᒐᒖash;披ar;櫫y;䐒ashĀ;lᐻᐼ抩;櫦Āerᑃᑅ;拁ƀbtyᑌᑐᑺar;怖Ā;iᑏᑕcalȀBLSTᑡᑥᑪᑴar;戣ine;䁼eparator;杘ilde;所ThinSpace;怊r;쀀𝔙pf;쀀𝕍cr;쀀𝒱dash;抪ʀcefosᒧᒬᒱᒶᒼirc;䅴dge;拀r;쀀𝔚pf;쀀𝕎cr;쀀𝒲Ȁfiosᓋᓐᓒᓘr;쀀𝔛;䎞pf;쀀𝕏cr;쀀𝒳ҀAIUacfosuᓱᓵᓹᓽᔄᔏᔔᔚᔠcy;䐯cy;䐇cy;䐮cute耻Ý䃝Āiyᔉᔍrc;䅶;䐫r;쀀𝔜pf;쀀𝕐cr;쀀𝒴ml;䅸ЀHacdefosᔵᔹᔿᕋᕏᕝᕠᕤcy;䐖cute;䅹Āayᕄᕉron;䅽;䐗ot;䅻ǲᕔ\0ᕛoWidtè૙a;䎖r;愨pf;愤cr;쀀𝒵௡ᖃᖊᖐ\0ᖰᖶᖿ\0\0\0\0ᗆᗛᗫᙟ᙭\0ᚕ᚛ᚲᚹ\0ᚾcute耻á䃡reve;䄃̀;Ediuyᖜᖝᖡᖣᖨᖭ戾;쀀∾̳;房rc耻â䃢te肻´̆;䐰lig耻æ䃦Ā;r²ᖺ;쀀𝔞rave耻à䃠ĀepᗊᗖĀfpᗏᗔsym;愵èᗓha;䎱ĀapᗟcĀclᗤᗧr;䄁g;樿ɤᗰ\0\0ᘊʀ;adsvᗺᗻᗿᘁᘇ戧nd;橕;橜lope;橘;橚΀;elmrszᘘᘙᘛᘞᘿᙏᙙ戠;榤e»ᘙsdĀ;aᘥᘦ戡ѡᘰᘲᘴᘶᘸᘺᘼᘾ;榨;榩;榪;榫;榬;榭;榮;榯tĀ;vᙅᙆ戟bĀ;dᙌᙍ抾;榝Āptᙔᙗh;戢»¹arr;捼Āgpᙣᙧon;䄅f;쀀𝕒΀;Eaeiop዁ᙻᙽᚂᚄᚇᚊ;橰cir;橯;扊d;手s;䀧roxĀ;e዁ᚒñᚃing耻å䃥ƀctyᚡᚦᚨr;쀀𝒶;䀪mpĀ;e዁ᚯñʈilde耻ã䃣ml耻ä䃤Āciᛂᛈoninôɲnt;樑ࠀNabcdefiklnoprsu᛭ᛱᜰ᜼ᝃᝈ᝸᝽០៦ᠹᡐᜍ᤽᥈ᥰot;櫭Ācrᛶ᜞kȀcepsᜀᜅᜍᜓong;扌psilon;䏶rime;怵imĀ;e᜚᜛戽q;拍Ŷᜢᜦee;抽edĀ;gᜬᜭ挅e»ᜭrkĀ;t፜᜷brk;掶Āoyᜁᝁ;䐱quo;怞ʀcmprtᝓ᝛ᝡᝤᝨausĀ;eĊĉptyv;榰séᜌnoõēƀahwᝯ᝱ᝳ;䎲;愶een;扬r;쀀𝔟g΀costuvwឍឝឳេ៕៛៞ƀaiuបពរðݠrc;旯p»፱ƀdptឤឨឭot;樀lus;樁imes;樂ɱឹ\0\0ើcup;樆ar;昅riangleĀdu៍្own;施p;斳plus;樄eåᑄåᒭarow;植ƀako៭ᠦᠵĀcn៲ᠣkƀlst៺֫᠂ozenge;槫riangleȀ;dlr᠒᠓᠘᠝斴own;斾eft;旂ight;斸k;搣Ʊᠫ\0ᠳƲᠯ\0ᠱ;斒;斑4;斓ck;斈ĀeoᠾᡍĀ;qᡃᡆ쀀=⃥uiv;쀀≡⃥t;挐Ȁptwxᡙᡞᡧᡬf;쀀𝕓Ā;tᏋᡣom»Ꮜtie;拈؀DHUVbdhmptuvᢅᢖᢪᢻᣗᣛᣬ᣿ᤅᤊᤐᤡȀLRlrᢎᢐᢒᢔ;敗;敔;敖;敓ʀ;DUduᢡᢢᢤᢦᢨ敐;敦;敩;敤;敧ȀLRlrᢳᢵᢷᢹ;敝;敚;敜;教΀;HLRhlrᣊᣋᣍᣏᣑᣓᣕ救;敬;散;敠;敫;敢;敟ox;槉ȀLRlrᣤᣦᣨᣪ;敕;敒;攐;攌ʀ;DUduڽ᣷᣹᣻᣽;敥;敨;攬;攴inus;抟lus;択imes;抠ȀLRlrᤙᤛᤝ᤟;敛;敘;攘;攔΀;HLRhlrᤰᤱᤳᤵᤷ᤻᤹攂;敪;敡;敞;攼;攤;攜Āevģ᥂bar耻¦䂦Ȁceioᥑᥖᥚᥠr;쀀𝒷mi;恏mĀ;e᜚᜜lƀ;bhᥨᥩᥫ䁜;槅sub;柈Ŭᥴ᥾lĀ;e᥹᥺怢t»᥺pƀ;Eeįᦅᦇ;檮Ā;qۜۛೡᦧ\0᧨ᨑᨕᨲ\0ᨷᩐ\0\0᪴\0\0᫁\0\0ᬡᬮ᭍᭒\0᯽\0ᰌƀcpr᦭ᦲ᧝ute;䄇̀;abcdsᦿᧀᧄ᧊᧕᧙戩nd;橄rcup;橉Āau᧏᧒p;橋p;橇ot;橀;쀀∩︀Āeo᧢᧥t;恁îړȀaeiu᧰᧻ᨁᨅǰ᧵\0᧸s;橍on;䄍dil耻ç䃧rc;䄉psĀ;sᨌᨍ橌m;橐ot;䄋ƀdmnᨛᨠᨦil肻¸ƭptyv;榲t脀¢;eᨭᨮ䂢räƲr;쀀𝔠ƀceiᨽᩀᩍy;䑇ckĀ;mᩇᩈ朓ark»ᩈ;䏇r΀;Ecefms᩟᩠ᩢᩫ᪤᪪᪮旋;槃ƀ;elᩩᩪᩭ䋆q;扗eɡᩴ\0\0᪈rrowĀlr᩼᪁eft;憺ight;憻ʀRSacd᪒᪔᪖᪚᪟»ཇ;擈st;抛irc;抚ash;抝nint;樐id;櫯cir;槂ubsĀ;u᪻᪼晣it»᪼ˬ᫇᫔᫺\0ᬊonĀ;eᫍᫎ䀺Ā;qÇÆɭ᫙\0\0᫢aĀ;t᫞᫟䀬;䁀ƀ;fl᫨᫩᫫戁îᅠeĀmx᫱᫶ent»᫩eóɍǧ᫾\0ᬇĀ;dኻᬂot;橭nôɆƀfryᬐᬔᬗ;쀀𝕔oäɔ脀©;sŕᬝr;愗Āaoᬥᬩrr;憵ss;朗Ācuᬲᬷr;쀀𝒸Ābpᬼ᭄Ā;eᭁᭂ櫏;櫑Ā;eᭉᭊ櫐;櫒dot;拯΀delprvw᭠᭬᭷ᮂᮬᯔ᯹arrĀlr᭨᭪;椸;椵ɰ᭲\0\0᭵r;拞c;拟arrĀ;p᭿ᮀ憶;椽̀;bcdosᮏᮐᮖᮡᮥᮨ截rcap;橈Āauᮛᮞp;橆p;橊ot;抍r;橅;쀀∪︀Ȁalrv᮵ᮿᯞᯣrrĀ;mᮼᮽ憷;椼yƀevwᯇᯔᯘqɰᯎ\0\0ᯒreã᭳uã᭵ee;拎edge;拏en耻¤䂤earrowĀlrᯮ᯳eft»ᮀight»ᮽeäᯝĀciᰁᰇoninôǷnt;戱lcty;挭ঀAHabcdefhijlorstuwz᰸᰻᰿ᱝᱩᱵᲊᲞᲬᲷ᳻᳿ᴍᵻᶑᶫᶻ᷆᷍rò΁ar;楥Ȁglrs᱈ᱍ᱒᱔ger;怠eth;愸òᄳhĀ;vᱚᱛ怐»ऊūᱡᱧarow;椏aã̕Āayᱮᱳron;䄏;䐴ƀ;ao̲ᱼᲄĀgrʿᲁr;懊tseq;橷ƀglmᲑᲔᲘ耻°䂰ta;䎴ptyv;榱ĀirᲣᲨsht;楿;쀀𝔡arĀlrᲳᲵ»ࣜ»သʀaegsv᳂͸᳖᳜᳠mƀ;oș᳊᳔ndĀ;ș᳑uit;晦amma;䏝in;拲ƀ;io᳧᳨᳸䃷de脀÷;o᳧ᳰntimes;拇nø᳷cy;䑒cɯᴆ\0\0ᴊrn;挞op;挍ʀlptuwᴘᴝᴢᵉᵕlar;䀤f;쀀𝕕ʀ;emps̋ᴭᴷᴽᵂqĀ;d͒ᴳot;扑inus;戸lus;戔quare;抡blebarwedgåúnƀadhᄮᵝᵧownarrowóᲃarpoonĀlrᵲᵶefôᲴighôᲶŢᵿᶅkaro÷གɯᶊ\0\0ᶎrn;挟op;挌ƀcotᶘᶣᶦĀryᶝᶡ;쀀𝒹;䑕l;槶rok;䄑Ādrᶰᶴot;拱iĀ;fᶺ᠖斿Āah᷀᷃ròЩaòྦangle;榦Āci᷒ᷕy;䑟grarr;柿ऀDacdefglmnopqrstuxḁḉḙḸոḼṉṡṾấắẽỡἪἷὄ὎὚ĀDoḆᴴoôᲉĀcsḎḔute耻é䃩ter;橮ȀaioyḢḧḱḶron;䄛rĀ;cḭḮ扖耻ê䃪lon;払;䑍ot;䄗ĀDrṁṅot;扒;쀀𝔢ƀ;rsṐṑṗ檚ave耻è䃨Ā;dṜṝ檖ot;檘Ȁ;ilsṪṫṲṴ檙nters;揧;愓Ā;dṹṺ檕ot;檗ƀapsẅẉẗcr;䄓tyƀ;svẒẓẕ戅et»ẓpĀ1;ẝẤĳạả;怄;怅怃ĀgsẪẬ;䅋p;怂ĀgpẴẸon;䄙f;쀀𝕖ƀalsỄỎỒrĀ;sỊị拕l;槣us;橱iƀ;lvỚớở䎵on»ớ;䏵ȀcsuvỪỳἋἣĀioữḱrc»Ḯɩỹ\0\0ỻíՈantĀglἂἆtr»ṝess»Ṻƀaeiἒ἖Ἒls;䀽st;扟vĀ;DȵἠD;橸parsl;槥ĀDaἯἳot;打rr;楱ƀcdiἾὁỸr;愯oô͒ĀahὉὋ;䎷耻ð䃰Āmrὓὗl耻ë䃫o;悬ƀcipὡὤὧl;䀡sôծĀeoὬὴctatioîՙnentialåչৡᾒ\0ᾞ\0ᾡᾧ\0\0ῆῌ\0ΐ\0ῦῪ \0 ⁚llingdotseñṄy;䑄male;晀ƀilrᾭᾳ῁lig;耀ﬃɩᾹ\0\0᾽g;耀ﬀig;耀ﬄ;쀀𝔣lig;耀ﬁlig;쀀fjƀaltῙ῜ῡt;晭ig;耀ﬂns;斱of;䆒ǰ΅\0ῳf;쀀𝕗ĀakֿῷĀ;vῼ´拔;櫙artint;樍Āao‌⁕Ācs‑⁒α‚‰‸⁅⁈\0⁐β•‥‧‪‬\0‮耻½䂽;慓耻¼䂼;慕;慙;慛Ƴ‴\0‶;慔;慖ʴ‾⁁\0\0⁃耻¾䂾;慗;慜5;慘ƶ⁌\0⁎;慚;慝8;慞l;恄wn;挢cr;쀀𝒻ࢀEabcdefgijlnorstv₂₉₟₥₰₴⃰⃵⃺⃿℃ℒℸ̗ℾ⅒↞Ā;lٍ₇;檌ƀcmpₐₕ₝ute;䇵maĀ;dₜ᳚䎳;檆reve;䄟Āiy₪₮rc;䄝;䐳ot;䄡Ȁ;lqsؾق₽⃉ƀ;qsؾٌ⃄lanô٥Ȁ;cdl٥⃒⃥⃕c;檩otĀ;o⃜⃝檀Ā;l⃢⃣檂;檄Ā;e⃪⃭쀀⋛︀s;檔r;쀀𝔤Ā;gٳ؛mel;愷cy;䑓Ȁ;Eajٚℌℎℐ;檒;檥;檤ȀEaesℛℝ℩ℴ;扩pĀ;p℣ℤ檊rox»ℤĀ;q℮ℯ檈Ā;q℮ℛim;拧pf;쀀𝕘Āci⅃ⅆr;愊mƀ;el٫ⅎ⅐;檎;檐茀>;cdlqr׮ⅠⅪⅮⅳⅹĀciⅥⅧ;檧r;橺ot;拗Par;榕uest;橼ʀadelsↄⅪ←ٖ↛ǰ↉\0↎proø₞r;楸qĀlqؿ↖lesó₈ií٫Āen↣↭rtneqq;쀀≩︀Å↪ԀAabcefkosy⇄⇇⇱⇵⇺∘∝∯≨≽ròΠȀilmr⇐⇔⇗⇛rsðᒄf»․ilôکĀdr⇠⇤cy;䑊ƀ;cwࣴ⇫⇯ir;楈;憭ar;意irc;䄥ƀalr∁∎∓rtsĀ;u∉∊晥it»∊lip;怦con;抹r;쀀𝔥sĀew∣∩arow;椥arow;椦ʀamopr∺∾≃≞≣rr;懿tht;戻kĀlr≉≓eftarrow;憩ightarrow;憪f;쀀𝕙bar;怕ƀclt≯≴≸r;쀀𝒽asè⇴rok;䄧Ābp⊂⊇ull;恃hen»ᱛૡ⊣\0⊪\0⊸⋅⋎\0⋕⋳\0\0⋸⌢⍧⍢⍿\0⎆⎪⎴cute耻í䃭ƀ;iyݱ⊰⊵rc耻î䃮;䐸Ācx⊼⊿y;䐵cl耻¡䂡ĀfrΟ⋉;쀀𝔦rave耻ì䃬Ȁ;inoܾ⋝⋩⋮Āin⋢⋦nt;樌t;戭fin;槜ta;愩lig;䄳ƀaop⋾⌚⌝ƀcgt⌅⌈⌗r;䄫ƀelpܟ⌏⌓inåގarôܠh;䄱f;抷ed;䆵ʀ;cfotӴ⌬⌱⌽⍁are;愅inĀ;t⌸⌹戞ie;槝doô⌙ʀ;celpݗ⍌⍐⍛⍡al;抺Āgr⍕⍙eróᕣã⍍arhk;樗rod;樼Ȁcgpt⍯⍲⍶⍻y;䑑on;䄯f;쀀𝕚a;䎹uest耻¿䂿Āci⎊⎏r;쀀𝒾nʀ;EdsvӴ⎛⎝⎡ӳ;拹ot;拵Ā;v⎦⎧拴;拳Ā;iݷ⎮lde;䄩ǫ⎸\0⎼cy;䑖l耻ï䃯̀cfmosu⏌⏗⏜⏡⏧⏵Āiy⏑⏕rc;䄵;䐹r;쀀𝔧ath;䈷pf;쀀𝕛ǣ⏬\0⏱r;쀀𝒿rcy;䑘kcy;䑔Ѐacfghjos␋␖␢␧␭␱␵␻ppaĀ;v␓␔䎺;䏰Āey␛␠dil;䄷;䐺r;쀀𝔨reen;䄸cy;䑅cy;䑜pf;쀀𝕜cr;쀀𝓀஀ABEHabcdefghjlmnoprstuv⑰⒁⒆⒍⒑┎┽╚▀♎♞♥♹♽⚚⚲⛘❝❨➋⟀⠁⠒ƀart⑷⑺⑼rò৆òΕail;椛arr;椎Ā;gঔ⒋;檋ar;楢ॣ⒥\0⒪\0⒱\0\0\0\0\0⒵Ⓔ\0ⓆⓈⓍ\0⓹ute;䄺mptyv;榴raîࡌbda;䎻gƀ;dlࢎⓁⓃ;榑åࢎ;檅uo耻«䂫rЀ;bfhlpst࢙ⓞⓦⓩ⓫⓮⓱⓵Ā;f࢝ⓣs;椟s;椝ë≒p;憫l;椹im;楳l;憢ƀ;ae⓿─┄檫il;椙Ā;s┉┊檭;쀀⪭︀ƀabr┕┙┝rr;椌rk;杲Āak┢┬cĀek┨┪;䁻;䁛Āes┱┳;榋lĀdu┹┻;榏;榍Ȁaeuy╆╋╖╘ron;䄾Ādi═╔il;䄼ìࢰâ┩;䐻Ȁcqrs╣╦╭╽a;椶uoĀ;rนᝆĀdu╲╷har;楧shar;楋h;憲ʀ;fgqs▋▌উ◳◿扤tʀahlrt▘▤▷◂◨rrowĀ;t࢙□aé⓶arpoonĀdu▯▴own»њp»०eftarrows;懇ightƀahs◍◖◞rrowĀ;sࣴࢧarpoonó྘quigarro÷⇰hreetimes;拋ƀ;qs▋ও◺lanôবʀ;cdgsব☊☍☝☨c;檨otĀ;o☔☕橿Ā;r☚☛檁;檃Ā;e☢☥쀀⋚︀s;檓ʀadegs☳☹☽♉♋pproøⓆot;拖qĀgq♃♅ôউgtò⒌ôছiíলƀilr♕࣡♚sht;楼;쀀𝔩Ā;Eজ♣;檑š♩♶rĀdu▲♮Ā;l॥♳;楪lk;斄cy;䑙ʀ;achtੈ⚈⚋⚑⚖rò◁orneòᴈard;楫ri;旺Āio⚟⚤dot;䅀ustĀ;a⚬⚭掰che»⚭ȀEaes⚻⚽⛉⛔;扨pĀ;p⛃⛄檉rox»⛄Ā;q⛎⛏檇Ā;q⛎⚻im;拦Ѐabnoptwz⛩⛴⛷✚✯❁❇❐Ānr⛮⛱g;柬r;懽rëࣁgƀlmr⛿✍✔eftĀar০✇ightá৲apsto;柼ightá৽parrowĀlr✥✩efô⓭ight;憬ƀafl✶✹✽r;榅;쀀𝕝us;樭imes;樴š❋❏st;戗áፎƀ;ef❗❘᠀旊nge»❘arĀ;l❤❥䀨t;榓ʀachmt❳❶❼➅➇ròࢨorneòᶌarĀ;d྘➃;業;怎ri;抿̀achiqt➘➝ੀ➢➮➻quo;怹r;쀀𝓁mƀ;egল➪➬;檍;檏Ābu┪➳oĀ;rฟ➹;怚rok;䅂萀<;cdhilqrࠫ⟒☹⟜⟠⟥⟪⟰Āci⟗⟙;檦r;橹reå◲mes;拉arr;楶uest;橻ĀPi⟵⟹ar;榖ƀ;ef⠀भ᠛旃rĀdu⠇⠍shar;楊har;楦Āen⠗⠡rtneqq;쀀≨︀Å⠞܀Dacdefhilnopsu⡀⡅⢂⢎⢓⢠⢥⢨⣚⣢⣤ઃ⣳⤂Dot;戺Ȁclpr⡎⡒⡣⡽r耻¯䂯Āet⡗⡙;時Ā;e⡞⡟朠se»⡟Ā;sျ⡨toȀ;dluျ⡳⡷⡻owîҌefôएðᏑker;斮Āoy⢇⢌mma;権;䐼ash;怔asuredangle»ᘦr;쀀𝔪o;愧ƀcdn⢯⢴⣉ro耻µ䂵Ȁ;acdᑤ⢽⣀⣄sôᚧir;櫰ot肻·Ƶusƀ;bd⣒ᤃ⣓戒Ā;uᴼ⣘;横ţ⣞⣡p;櫛ò−ðઁĀdp⣩⣮els;抧f;쀀𝕞Āct⣸⣽r;쀀𝓂pos»ᖝƀ;lm⤉⤊⤍䎼timap;抸ఀGLRVabcdefghijlmoprstuvw⥂⥓⥾⦉⦘⧚⧩⨕⨚⩘⩝⪃⪕⪤⪨⬄⬇⭄⭿⮮ⰴⱧⱼ⳩Āgt⥇⥋;쀀⋙̸Ā;v⥐௏쀀≫⃒ƀelt⥚⥲⥶ftĀar⥡⥧rrow;懍ightarrow;懎;쀀⋘̸Ā;v⥻ే쀀≪⃒ightarrow;懏ĀDd⦎⦓ash;抯ash;抮ʀbcnpt⦣⦧⦬⦱⧌la»˞ute;䅄g;쀀∠⃒ʀ;Eiop඄⦼⧀⧅⧈;쀀⩰̸d;쀀≋̸s;䅉roø඄urĀ;a⧓⧔普lĀ;s⧓ସǳ⧟\0⧣p肻 ଷmpĀ;e௹ఀʀaeouy⧴⧾⨃⨐⨓ǰ⧹\0⧻;橃on;䅈dil;䅆ngĀ;dൾ⨊ot;쀀⩭̸p;橂;䐽ash;怓΀;Aadqsxஒ⨩⨭⨻⩁⩅⩐rr;懗rĀhr⨳⨶k;椤Ā;oᏲᏰot;쀀≐̸uiöୣĀei⩊⩎ar;椨í஘istĀ;s஠டr;쀀𝔫ȀEest௅⩦⩹⩼ƀ;qs஼⩭௡ƀ;qs஼௅⩴lanô௢ií௪Ā;rஶ⪁»ஷƀAap⪊⪍⪑rò⥱rr;憮ar;櫲ƀ;svྍ⪜ྌĀ;d⪡⪢拼;拺cy;䑚΀AEadest⪷⪺⪾⫂⫅⫶⫹rò⥦;쀀≦̸rr;憚r;急Ȁ;fqs఻⫎⫣⫯tĀar⫔⫙rro÷⫁ightarro÷⪐ƀ;qs఻⪺⫪lanôౕĀ;sౕ⫴»శiíౝĀ;rవ⫾iĀ;eచథiäඐĀpt⬌⬑f;쀀𝕟膀¬;in⬙⬚⬶䂬nȀ;Edvஉ⬤⬨⬮;쀀⋹̸ot;쀀⋵̸ǡஉ⬳⬵;拷;拶iĀ;vಸ⬼ǡಸ⭁⭃;拾;拽ƀaor⭋⭣⭩rȀ;ast୻⭕⭚⭟lleì୻l;쀀⫽⃥;쀀∂̸lint;樔ƀ;ceಒ⭰⭳uåಥĀ;cಘ⭸Ā;eಒ⭽ñಘȀAait⮈⮋⮝⮧rò⦈rrƀ;cw⮔⮕⮙憛;쀀⤳̸;쀀↝̸ghtarrow»⮕riĀ;eೋೖ΀chimpqu⮽⯍⯙⬄୸⯤⯯Ȁ;cerല⯆ഷ⯉uå൅;쀀𝓃ortɭ⬅\0\0⯖ará⭖mĀ;e൮⯟Ā;q൴൳suĀbp⯫⯭å೸åഋƀbcp⯶ⰑⰙȀ;Ees⯿ⰀഢⰄ抄;쀀⫅̸etĀ;eഛⰋqĀ;qണⰀcĀ;eലⰗñസȀ;EesⰢⰣൟⰧ抅;쀀⫆̸etĀ;e൘ⰮqĀ;qൠⰣȀgilrⰽⰿⱅⱇìௗlde耻ñ䃱çృiangleĀlrⱒⱜeftĀ;eచⱚñదightĀ;eೋⱥñ೗Ā;mⱬⱭ䎽ƀ;esⱴⱵⱹ䀣ro;愖p;怇ҀDHadgilrsⲏⲔⲙⲞⲣⲰⲶⳓⳣash;抭arr;椄p;쀀≍⃒ash;抬ĀetⲨⲬ;쀀≥⃒;쀀>⃒nfin;槞ƀAetⲽⳁⳅrr;椂;쀀≤⃒Ā;rⳊⳍ쀀<⃒ie;쀀⊴⃒ĀAtⳘⳜrr;椃rie;쀀⊵⃒im;쀀∼⃒ƀAan⳰⳴ⴂrr;懖rĀhr⳺⳽k;椣Ā;oᏧᏥear;椧ቓ᪕\0\0\0\0\0\0\0\0\0\0\0\0\0ⴭ\0ⴸⵈⵠⵥ⵲ⶄᬇ\0\0ⶍⶫ\0ⷈⷎ\0ⷜ⸙⸫⸾⹃Ācsⴱ᪗ute耻ó䃳ĀiyⴼⵅrĀ;c᪞ⵂ耻ô䃴;䐾ʀabios᪠ⵒⵗǈⵚlac;䅑v;樸old;榼lig;䅓Ācr⵩⵭ir;榿;쀀𝔬ͯ⵹\0\0⵼\0ⶂn;䋛ave耻ò䃲;槁Ābmⶈ෴ar;榵Ȁacitⶕ⶘ⶥⶨrò᪀Āir⶝ⶠr;榾oss;榻nå๒;槀ƀaeiⶱⶵⶹcr;䅍ga;䏉ƀcdnⷀⷅǍron;䎿;榶pf;쀀𝕠ƀaelⷔ⷗ǒr;榷rp;榹΀;adiosvⷪⷫⷮ⸈⸍⸐⸖戨rò᪆Ȁ;efmⷷⷸ⸂⸅橝rĀ;oⷾⷿ愴f»ⷿ耻ª䂪耻º䂺gof;抶r;橖lope;橗;橛ƀclo⸟⸡⸧ò⸁ash耻ø䃸l;折iŬⸯ⸴de耻õ䃵esĀ;aǛ⸺s;樶ml耻ö䃶bar;挽ૡ⹞\0⹽\0⺀⺝\0⺢⺹\0\0⻋ຜ\0⼓\0\0⼫⾼\0⿈rȀ;astЃ⹧⹲຅脀¶;l⹭⹮䂶leìЃɩ⹸\0\0⹻m;櫳;櫽y;䐿rʀcimpt⺋⺏⺓ᡥ⺗nt;䀥od;䀮il;怰enk;怱r;쀀𝔭ƀimo⺨⺰⺴Ā;v⺭⺮䏆;䏕maô੶ne;明ƀ;tv⺿⻀⻈䏀chfork»´;䏖Āau⻏⻟nĀck⻕⻝kĀ;h⇴⻛;愎ö⇴sҀ;abcdemst⻳⻴ᤈ⻹⻽⼄⼆⼊⼎䀫cir;樣ir;樢Āouᵀ⼂;樥;橲n肻±ຝim;樦wo;樧ƀipu⼙⼠⼥ntint;樕f;쀀𝕡nd耻£䂣Ԁ;Eaceinosu່⼿⽁⽄⽇⾁⾉⾒⽾⾶;檳p;檷uå໙Ā;c໎⽌̀;acens່⽙⽟⽦⽨⽾pproø⽃urlyeñ໙ñ໎ƀaes⽯⽶⽺pprox;檹qq;檵im;拨iíໟmeĀ;s⾈ຮ怲ƀEas⽸⾐⽺ð⽵ƀdfp໬⾙⾯ƀals⾠⾥⾪lar;挮ine;挒urf;挓Ā;t໻⾴ï໻rel;抰Āci⿀⿅r;쀀𝓅;䏈ncsp;怈̀fiopsu⿚⋢⿟⿥⿫⿱r;쀀𝔮pf;쀀𝕢rime;恗cr;쀀𝓆ƀaeo⿸〉〓tĀei⿾々rnionóڰnt;樖stĀ;e【】䀿ñἙô༔઀ABHabcdefhilmnoprstux぀けさすムㄎㄫㅇㅢㅲㆎ㈆㈕㈤㈩㉘㉮㉲㊐㊰㊷ƀartぇおがròႳòϝail;検aròᱥar;楤΀cdenqrtとふへみわゔヌĀeuねぱ;쀀∽̱te;䅕iãᅮmptyv;榳gȀ;del࿑らるろ;榒;榥å࿑uo耻»䂻rր;abcfhlpstw࿜ガクシスゼゾダッデナp;極Ā;f࿠ゴs;椠;椳s;椞ë≝ð✮l;楅im;楴l;憣;憝Āaiパフil;椚oĀ;nホボ戶aló༞ƀabrョリヮrò៥rk;杳ĀakンヽcĀekヹ・;䁽;䁝Āes㄂㄄;榌lĀduㄊㄌ;榎;榐Ȁaeuyㄗㄜㄧㄩron;䅙Ādiㄡㄥil;䅗ì࿲âヺ;䑀Ȁclqsㄴㄷㄽㅄa;椷dhar;楩uoĀ;rȎȍh;憳ƀacgㅎㅟངlȀ;ipsླྀㅘㅛႜnåႻarôྩt;断ƀilrㅩဣㅮsht;楽;쀀𝔯ĀaoㅷㆆrĀduㅽㅿ»ѻĀ;l႑ㆄ;楬Ā;vㆋㆌ䏁;䏱ƀgns㆕ㇹㇼht̀ahlrstㆤㆰ㇂㇘㇤㇮rrowĀ;t࿜ㆭaéトarpoonĀduㆻㆿowîㅾp»႒eftĀah㇊㇐rrowó࿪arpoonóՑightarrows;應quigarro÷ニhreetimes;拌g;䋚ingdotseñἲƀahm㈍㈐㈓rò࿪aòՑ;怏oustĀ;a㈞㈟掱che»㈟mid;櫮Ȁabpt㈲㈽㉀㉒Ānr㈷㈺g;柭r;懾rëဃƀafl㉇㉊㉎r;榆;쀀𝕣us;樮imes;樵Āap㉝㉧rĀ;g㉣㉤䀩t;榔olint;樒arò㇣Ȁachq㉻㊀Ⴜ㊅quo;怺r;쀀𝓇Ābu・㊊oĀ;rȔȓƀhir㊗㊛㊠reåㇸmes;拊iȀ;efl㊪ၙᠡ㊫方tri;槎luhar;楨;愞ൡ㋕㋛㋟㌬㌸㍱\0㍺㎤\0\0㏬㏰\0㐨㑈㑚㒭㒱㓊㓱\0㘖\0\0㘳cute;䅛quï➺Ԁ;Eaceinpsyᇭ㋳㋵㋿㌂㌋㌏㌟㌦㌩;檴ǰ㋺\0㋼;檸on;䅡uåᇾĀ;dᇳ㌇il;䅟rc;䅝ƀEas㌖㌘㌛;檶p;檺im;择olint;樓iíሄ;䑁otƀ;be㌴ᵇ㌵担;橦΀Aacmstx㍆㍊㍗㍛㍞㍣㍭rr;懘rĀhr㍐㍒ë∨Ā;oਸ਼਴t耻§䂧i;䀻war;椩mĀin㍩ðnuóñt;朶rĀ;o㍶⁕쀀𝔰Ȁacoy㎂㎆㎑㎠rp;景Āhy㎋㎏cy;䑉;䑈rtɭ㎙\0\0㎜iäᑤaraì⹯耻­䂭Āgm㎨㎴maƀ;fv㎱㎲㎲䏃;䏂Ѐ;deglnprካ㏅㏉㏎㏖㏞㏡㏦ot;橪Ā;q኱ኰĀ;E㏓㏔檞;檠Ā;E㏛㏜檝;檟e;扆lus;樤arr;楲aròᄽȀaeit㏸㐈㐏㐗Āls㏽㐄lsetmé㍪hp;樳parsl;槤Ādlᑣ㐔e;挣Ā;e㐜㐝檪Ā;s㐢㐣檬;쀀⪬︀ƀflp㐮㐳㑂tcy;䑌Ā;b㐸㐹䀯Ā;a㐾㐿槄r;挿f;쀀𝕤aĀdr㑍ЂesĀ;u㑔㑕晠it»㑕ƀcsu㑠㑹㒟Āau㑥㑯pĀ;sᆈ㑫;쀀⊓︀pĀ;sᆴ㑵;쀀⊔︀uĀbp㑿㒏ƀ;esᆗᆜ㒆etĀ;eᆗ㒍ñᆝƀ;esᆨᆭ㒖etĀ;eᆨ㒝ñᆮƀ;afᅻ㒦ְrť㒫ֱ»ᅼaròᅈȀcemt㒹㒾㓂㓅r;쀀𝓈tmîñiì㐕aræᆾĀar㓎㓕rĀ;f㓔ឿ昆Āan㓚㓭ightĀep㓣㓪psiloîỠhé⺯s»⡒ʀbcmnp㓻㕞ሉ㖋㖎Ҁ;Edemnprs㔎㔏㔑㔕㔞㔣㔬㔱㔶抂;櫅ot;檽Ā;dᇚ㔚ot;櫃ult;櫁ĀEe㔨㔪;櫋;把lus;檿arr;楹ƀeiu㔽㕒㕕tƀ;en㔎㕅㕋qĀ;qᇚ㔏eqĀ;q㔫㔨m;櫇Ābp㕚㕜;櫕;櫓c̀;acensᇭ㕬㕲㕹㕻㌦pproø㋺urlyeñᇾñᇳƀaes㖂㖈㌛pproø㌚qñ㌗g;晪ڀ123;Edehlmnps㖩㖬㖯ሜ㖲㖴㗀㗉㗕㗚㗟㗨㗭耻¹䂹耻²䂲耻³䂳;櫆Āos㖹㖼t;檾ub;櫘Ā;dሢ㗅ot;櫄sĀou㗏㗒l;柉b;櫗arr;楻ult;櫂ĀEe㗤㗦;櫌;抋lus;櫀ƀeiu㗴㘉㘌tƀ;enሜ㗼㘂qĀ;qሢ㖲eqĀ;q㗧㗤m;櫈Ābp㘑㘓;櫔;櫖ƀAan㘜㘠㘭rr;懙rĀhr㘦㘨ë∮Ā;oਫ਩war;椪lig耻ß䃟௡㙑㙝㙠ዎ㙳㙹\0㙾㛂\0\0\0\0\0㛛㜃\0㜉㝬\0\0\0㞇ɲ㙖\0\0㙛get;挖;䏄rë๟ƀaey㙦㙫㙰ron;䅥dil;䅣;䑂lrec;挕r;쀀𝔱Ȁeiko㚆㚝㚵㚼ǲ㚋\0㚑eĀ4fኄኁaƀ;sv㚘㚙㚛䎸ym;䏑Ācn㚢㚲kĀas㚨㚮pproø዁im»ኬsðኞĀas㚺㚮ð዁rn耻þ䃾Ǭ̟㛆⋧es膀×;bd㛏㛐㛘䃗Ā;aᤏ㛕r;樱;樰ƀeps㛡㛣㜀á⩍Ȁ;bcf҆㛬㛰㛴ot;挶ir;櫱Ā;o㛹㛼쀀𝕥rk;櫚á㍢rime;怴ƀaip㜏㜒㝤dåቈ΀adempst㜡㝍㝀㝑㝗㝜㝟ngleʀ;dlqr㜰㜱㜶㝀㝂斵own»ᶻeftĀ;e⠀㜾ñम;扜ightĀ;e㊪㝋ñၚot;旬inus;樺lus;樹b;槍ime;樻ezium;揢ƀcht㝲㝽㞁Āry㝷㝻;쀀𝓉;䑆cy;䑛rok;䅧Āio㞋㞎xô᝷headĀlr㞗㞠eftarro÷ࡏightarrow»ཝऀAHabcdfghlmoprstuw㟐㟓㟗㟤㟰㟼㠎㠜㠣㠴㡑㡝㡫㢩㣌㣒㣪㣶ròϭar;楣Ācr㟜㟢ute耻ú䃺òᅐrǣ㟪\0㟭y;䑞ve;䅭Āiy㟵㟺rc耻û䃻;䑃ƀabh㠃㠆㠋ròᎭlac;䅱aòᏃĀir㠓㠘sht;楾;쀀𝔲rave耻ù䃹š㠧㠱rĀlr㠬㠮»ॗ»ႃlk;斀Āct㠹㡍ɯ㠿\0\0㡊rnĀ;e㡅㡆挜r»㡆op;挏ri;旸Āal㡖㡚cr;䅫肻¨͉Āgp㡢㡦on;䅳f;쀀𝕦̀adhlsuᅋ㡸㡽፲㢑㢠ownáᎳarpoonĀlr㢈㢌efô㠭ighô㠯iƀ;hl㢙㢚㢜䏅»ᏺon»㢚parrows;懈ƀcit㢰㣄㣈ɯ㢶\0\0㣁rnĀ;e㢼㢽挝r»㢽op;挎ng;䅯ri;旹cr;쀀𝓊ƀdir㣙㣝㣢ot;拰lde;䅩iĀ;f㜰㣨»᠓Āam㣯㣲rò㢨l耻ü䃼angle;榧ހABDacdeflnoprsz㤜㤟㤩㤭㦵㦸㦽㧟㧤㧨㧳㧹㧽㨁㨠ròϷarĀ;v㤦㤧櫨;櫩asèϡĀnr㤲㤷grt;榜΀eknprst㓣㥆㥋㥒㥝㥤㦖appá␕othinçẖƀhir㓫⻈㥙opô⾵Ā;hᎷ㥢ïㆍĀiu㥩㥭gmá㎳Ābp㥲㦄setneqĀ;q㥽㦀쀀⊊︀;쀀⫋︀setneqĀ;q㦏㦒쀀⊋︀;쀀⫌︀Āhr㦛㦟etá㚜iangleĀlr㦪㦯eft»थight»ၑy;䐲ash»ံƀelr㧄㧒㧗ƀ;beⷪ㧋㧏ar;抻q;扚lip;拮Ābt㧜ᑨaòᑩr;쀀𝔳tré㦮suĀbp㧯㧱»ജ»൙pf;쀀𝕧roð໻tré㦴Ācu㨆㨋r;쀀𝓋Ābp㨐㨘nĀEe㦀㨖»㥾nĀEe㦒㨞»㦐igzag;榚΀cefoprs㨶㨻㩖㩛㩔㩡㩪irc;䅵Ādi㩀㩑Ābg㩅㩉ar;機eĀ;qᗺ㩏;扙erp;愘r;쀀𝔴pf;쀀𝕨Ā;eᑹ㩦atèᑹcr;쀀𝓌ૣណ㪇\0㪋\0㪐㪛\0\0㪝㪨㪫㪯\0\0㫃㫎\0㫘ៜ៟tré៑r;쀀𝔵ĀAa㪔㪗ròσrò৶;䎾ĀAa㪡㪤ròθrò৫að✓is;拻ƀdptឤ㪵㪾Āfl㪺ឩ;쀀𝕩imåឲĀAa㫇㫊ròώròਁĀcq㫒ីr;쀀𝓍Āpt៖㫜ré។Ѐacefiosu㫰㫽㬈㬌㬑㬕㬛㬡cĀuy㫶㫻te耻ý䃽;䑏Āiy㬂㬆rc;䅷;䑋n耻¥䂥r;쀀𝔶cy;䑗pf;쀀𝕪cr;쀀𝓎Ācm㬦㬩y;䑎l耻ÿ䃿Ԁacdefhiosw㭂㭈㭔㭘㭤㭩㭭㭴㭺㮀cute;䅺Āay㭍㭒ron;䅾;䐷ot;䅼Āet㭝㭡træᕟa;䎶r;쀀𝔷cy;䐶grarr;懝pf;쀀𝕫cr;쀀𝓏Ājn㮅㮇;怍j;怌'.split("").map(e=>e.charCodeAt(0))),Bp=new Uint16Array("Ȁaglq	\x1Bɭ\0\0p;䀦os;䀧t;䀾t;䀼uot;䀢".split("").map(e=>e.charCodeAt(0)));var O1;const qp=new Map([[0,65533],[128,8364],[130,8218],[131,402],[132,8222],[133,8230],[134,8224],[135,8225],[136,710],[137,8240],[138,352],[139,8249],[140,338],[142,381],[145,8216],[146,8217],[147,8220],[148,8221],[149,8226],[150,8211],[151,8212],[152,732],[153,8482],[154,353],[155,8250],[156,339],[158,382],[159,376]]),Fp=(O1=String.fromCodePoint)!==null&&O1!==void 0?O1:function(e){let t="";return e>65535&&(e-=65536,t+=String.fromCharCode(e>>>10&1023|55296),e=56320|e&1023),t+=String.fromCharCode(e),t};function Rp(e){var t;return e>=55296&&e<=57343||e>1114111?65533:(t=qp.get(e))!==null&&t!==void 0?t:e}var st;(function(e){e[e.NUM=35]="NUM",e[e.SEMI=59]="SEMI",e[e.EQUALS=61]="EQUALS",e[e.ZERO=48]="ZERO",e[e.NINE=57]="NINE",e[e.LOWER_A=97]="LOWER_A",e[e.LOWER_F=102]="LOWER_F",e[e.LOWER_X=120]="LOWER_X",e[e.LOWER_Z=122]="LOWER_Z",e[e.UPPER_A=65]="UPPER_A",e[e.UPPER_F=70]="UPPER_F",e[e.UPPER_Z=90]="UPPER_Z"})(st||(st={}));const Lp=32;var vr;(function(e){e[e.VALUE_LENGTH=49152]="VALUE_LENGTH",e[e.BRANCH_LENGTH=16256]="BRANCH_LENGTH",e[e.JUMP_TABLE=127]="JUMP_TABLE"})(vr||(vr={}));function Do(e){return e>=st.ZERO&&e<=st.NINE}function Ip(e){return e>=st.UPPER_A&&e<=st.UPPER_F||e>=st.LOWER_A&&e<=st.LOWER_F}function Pp(e){return e>=st.UPPER_A&&e<=st.UPPER_Z||e>=st.LOWER_A&&e<=st.LOWER_Z||Do(e)}function Op(e){return e===st.EQUALS||Pp(e)}var at;(function(e){e[e.EntityStart=0]="EntityStart",e[e.NumericStart=1]="NumericStart",e[e.NumericDecimal=2]="NumericDecimal",e[e.NumericHex=3]="NumericHex",e[e.NamedEntity=4]="NamedEntity"})(at||(at={}));var er;(function(e){e[e.Legacy=0]="Legacy",e[e.Strict=1]="Strict",e[e.Attribute=2]="Attribute"})(er||(er={}));class Hp{constructor(t,n,r){this.decodeTree=t,this.emitCodePoint=n,this.errors=r,this.state=at.EntityStart,this.consumed=1,this.result=0,this.treeIndex=0,this.excess=1,this.decodeMode=er.Strict}startEntity(t){this.decodeMode=t,this.state=at.EntityStart,this.result=0,this.treeIndex=0,this.excess=1,this.consumed=1}write(t,n){switch(this.state){case at.EntityStart:return t.charCodeAt(n)===st.NUM?(this.state=at.NumericStart,this.consumed+=1,this.stateNumericStart(t,n+1)):(this.state=at.NamedEntity,this.stateNamedEntity(t,n));case at.NumericStart:return this.stateNumericStart(t,n);case at.NumericDecimal:return this.stateNumericDecimal(t,n);case at.NumericHex:return this.stateNumericHex(t,n);case at.NamedEntity:return this.stateNamedEntity(t,n)}}stateNumericStart(t,n){return n>=t.length?-1:(t.charCodeAt(n)|Lp)===st.LOWER_X?(this.state=at.NumericHex,this.consumed+=1,this.stateNumericHex(t,n+1)):(this.state=at.NumericDecimal,this.stateNumericDecimal(t,n))}addToNumericResult(t,n,r,a){if(n!==r){const i=r-n;this.result=this.result*Math.pow(a,i)+parseInt(t.substr(n,i),a),this.consumed+=i}}stateNumericHex(t,n){const r=n;for(;n<t.length;){const a=t.charCodeAt(n);if(Do(a)||Ip(a))n+=1;else return this.addToNumericResult(t,r,n,16),this.emitNumericEntity(a,3)}return this.addToNumericResult(t,r,n,16),-1}stateNumericDecimal(t,n){const r=n;for(;n<t.length;){const a=t.charCodeAt(n);if(Do(a))n+=1;else return this.addToNumericResult(t,r,n,10),this.emitNumericEntity(a,2)}return this.addToNumericResult(t,r,n,10),-1}emitNumericEntity(t,n){var r;if(this.consumed<=n)return(r=this.errors)===null||r===void 0||r.absenceOfDigitsInNumericCharacterReference(this.consumed),0;if(t===st.SEMI)this.consumed+=1;else if(this.decodeMode===er.Strict)return 0;return this.emitCodePoint(Rp(this.result),this.consumed),this.errors&&(t!==st.SEMI&&this.errors.missingSemicolonAfterCharacterReference(),this.errors.validateNumericCharacterReference(this.result)),this.consumed}stateNamedEntity(t,n){const{decodeTree:r}=this;let a=r[this.treeIndex],i=(a&vr.VALUE_LENGTH)>>14;for(;n<t.length;n++,this.excess++){const l=t.charCodeAt(n);if(this.treeIndex=jp(r,a,this.treeIndex+Math.max(1,i),l),this.treeIndex<0)return this.result===0||this.decodeMode===er.Attribute&&(i===0||Op(l))?0:this.emitNotTerminatedNamedEntity();if(a=r[this.treeIndex],i=(a&vr.VALUE_LENGTH)>>14,i!==0){if(l===st.SEMI)return this.emitNamedEntityData(this.treeIndex,i,this.consumed+this.excess);this.decodeMode!==er.Strict&&(this.result=this.treeIndex,this.consumed+=this.excess,this.excess=0)}}return-1}emitNotTerminatedNamedEntity(){var t;const{result:n,decodeTree:r}=this,a=(r[n]&vr.VALUE_LENGTH)>>14;return this.emitNamedEntityData(n,a,this.consumed),(t=this.errors)===null||t===void 0||t.missingSemicolonAfterCharacterReference(),this.consumed}emitNamedEntityData(t,n,r){const{decodeTree:a}=this;return this.emitCodePoint(n===1?a[t]&~vr.VALUE_LENGTH:a[t+1],r),n===3&&this.emitCodePoint(a[t+2],r),r}end(){var t;switch(this.state){case at.NamedEntity:return this.result!==0&&(this.decodeMode!==er.Attribute||this.result===this.treeIndex)?this.emitNotTerminatedNamedEntity():0;case at.NumericDecimal:return this.emitNumericEntity(0,2);case at.NumericHex:return this.emitNumericEntity(0,3);case at.NumericStart:return(t=this.errors)===null||t===void 0||t.absenceOfDigitsInNumericCharacterReference(this.consumed),0;case at.EntityStart:return 0}}}function $3(e){let t="";const n=new Hp(e,r=>t+=Fp(r));return function(a,i){let l=0,c=0;for(;(c=a.indexOf("&",c))>=0;){t+=a.slice(l,c),n.startEntity(i);const m=n.write(a,c+1);if(m<0){l=c+n.end();break}l=c+m,c=m===0?l+1:l}const h=t+a.slice(l);return t="",h}}function jp(e,t,n,r){const a=(t&vr.BRANCH_LENGTH)>>7,i=t&vr.JUMP_TABLE;if(a===0)return i!==0&&r===i?n:-1;if(i){const h=r-i;return h<0||h>=a?-1:e[n+h]-1}let l=n,c=l+a-1;for(;l<=c;){const h=l+c>>>1,m=e[h];if(m<r)l=h+1;else if(m>r)c=h-1;else return e[h+a]}return-1}const x3=$3(Np);$3(Bp);function Gp(e,t=er.Legacy){return x3(e,t)}function Vp(e){return x3(e,er.Strict)}function Wp(e){return Object.prototype.toString.call(e)}function gl(e){return Wp(e)==="[object String]"}const Up=Object.prototype.hasOwnProperty;function Kp(e,t){return Up.call(e,t)}function pu(e){return Array.prototype.slice.call(arguments,1).forEach(function(n){if(n){if(typeof n!="object")throw new TypeError(n+"must be object");Object.keys(n).forEach(function(r){e[r]=n[r]})}}),e}function Xp(e,t,n){return[].concat(e.slice(0,t),n,e.slice(t+1))}function $l(e){return!(e>=55296&&e<=57343||e>=64976&&e<=65007||(e&65535)===65535||(e&65535)===65534||e>=0&&e<=8||e===11||e>=14&&e<=31||e>=127&&e<=159||e>1114111)}function pi(e){if(e>65535){e-=65536;const t=55296+(e>>10),n=56320+(e&1023);return String.fromCharCode(t,n)}return String.fromCharCode(e)}const y3=/\\([!"#$%&'()*+,\-./:;<=>?@[\\\]^_`{|}~])/g,Yp=/&([a-z#][a-z0-9]{1,31});/gi,Zp=new RegExp(y3.source+"|"+Yp.source,"gi"),Jp=/^#((?:x[a-f0-9]{1,8}|[0-9]{1,8}))$/i;function Qp(e,t){if(t.charCodeAt(0)===35&&Jp.test(t)){const r=t[1].toLowerCase()==="x"?parseInt(t.slice(2),16):parseInt(t.slice(1),10);return $l(r)?pi(r):e}const n=Gp(e);return n!==e?n:e}function e9(e){return e.indexOf("\\")<0?e:e.replace(y3,"$1")}function va(e){return e.indexOf("\\")<0&&e.indexOf("&")<0?e:e.replace(Zp,function(t,n,r){return n||Qp(t,r)})}const t9=/[&<>"]/,n9=/[&<>"]/g,r9={"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"};function a9(e){return r9[e]}function Cr(e){return t9.test(e)?e.replace(n9,a9):e}const i9=/[.?*+^$[\]\\(){}|-]/g;function s9(e){return e.replace(i9,"\\$&")}function y0(e){switch(e){case 9:case 32:return!0}return!1}function bi(e){if(e>=8192&&e<=8202)return!0;switch(e){case 9:case 10:case 11:case 12:case 13:case 32:case 160:case 5760:case 8239:case 8287:case 12288:return!0}return!1}function v3(e){return bl.test(e)||b3.test(e)}function gi(e){return v3(pi(e))}function $i(e){switch(e){case 33:case 34:case 35:case 36:case 37:case 38:case 39:case 40:case 41:case 42:case 43:case 44:case 45:case 46:case 47:case 58:case 59:case 60:case 61:case 62:case 63:case 64:case 91:case 92:case 93:case 94:case 95:case 96:case 123:case 124:case 125:case 126:return!0;default:return!1}}function bu(e){return e=e.trim().replace(/\s+/g," "),"ẞ".toLowerCase()==="Ṿ"&&(e=e.replace(/ẞ/g,"ß")),e.toLowerCase().toUpperCase()}function k4(e){return e===32||e===9||e===10||e===13}function gu(e){let t=0;for(;t<e.length&&k4(e.charCodeAt(t));t++);let n=e.length-1;for(;n>=t&&k4(e.charCodeAt(n));n--);return e.slice(t,n+1)}const u9={mdurl:Mp,ucmicro:Ep},o9=Object.freeze(Object.defineProperty({__proto__:null,arrayReplaceAt:Xp,asciiTrim:gu,assign:pu,escapeHtml:Cr,escapeRE:s9,fromCodePoint:pi,has:Kp,isMdAsciiPunct:$i,isPunctChar:v3,isPunctCharCode:gi,isSpace:y0,isString:gl,isValidEntityCode:$l,isWhiteSpace:bi,lib:u9,normalizeReference:bu,unescapeAll:va,unescapeMd:e9},Symbol.toStringTag,{value:"Module"}));function l9(e,t,n){let r,a,i,l;const c=e.posMax,h=e.pos;for(e.pos=t+1,r=1;e.pos<c;){if(i=e.src.charCodeAt(e.pos),i===93&&(r--,r===0)){a=!0;break}if(l=e.pos,e.md.inline.skipToken(e),i===91){if(l===e.pos-1)r++;else if(n)return e.pos=h,-1}}let m=-1;return a&&(m=e.pos),e.pos=h,m}function c9(e,t,n){let r,a=t;const i={ok:!1,pos:0,str:""};if(e.charCodeAt(a)===60){for(a++;a<n;){if(r=e.charCodeAt(a),r===10||r===60)return i;if(r===62)return i.pos=a+1,i.str=va(e.slice(t+1,a)),i.ok=!0,i;if(r===92&&a+1<n){a+=2;continue}a++}return i}let l=0;for(;a<n&&(r=e.charCodeAt(a),!(r===32||r<32||r===127));){if(r===92&&a+1<n){if(e.charCodeAt(a+1)===32){a++;continue}a+=2;continue}if(r===40&&(l++,l>32))return i;if(r===41){if(l===0)break;l--}a++}return t===a||l!==0||(i.str=va(e.slice(t,a)),i.pos=a,i.ok=!0),i}function h9(e,t,n,r){let a,i=t;const l={ok:!1,can_continue:!1,pos:0,str:"",marker:0};if(r)l.str=r.str,l.marker=r.marker;else{if(i>=n)return l;let c=e.charCodeAt(i);if(c!==34&&c!==39&&c!==40)return l;t++,i++,c===40&&(c=41),l.marker=c}for(;i<n;){if(a=e.charCodeAt(i),a===l.marker)return l.pos=i+1,l.str+=va(e.slice(t,i)),l.ok=!0,l;if(a===40&&l.marker===41)return l;a===92&&i+1<n&&i++,i++}return l.can_continue=!0,l.str+=va(e.slice(t,i)),l}const f9=Object.freeze(Object.defineProperty({__proto__:null,parseLinkDestination:c9,parseLinkLabel:l9,parseLinkTitle:h9},Symbol.toStringTag,{value:"Module"})),qn={};qn.code_inline=function(e,t,n,r,a){const i=e[t];return"<code"+a.renderAttrs(i)+">"+Cr(i.content)+"</code>"};qn.code_block=function(e,t,n,r,a){const i=e[t];return"<pre"+a.renderAttrs(i)+"><code>"+Cr(e[t].content)+`</code></pre>
`};qn.fence=function(e,t,n,r,a){const i=e[t],l=i.info?va(i.info).trim():"";let c="",h="";if(l){const p=l.split(/(\s+)/g);c=p[0],h=p.slice(2).join("")}let m;if(n.highlight?m=n.highlight(i.content,c,h)||Cr(i.content):m=Cr(i.content),m.indexOf("<pre")===0)return m+`
`;if(l){const p=i.attrIndex("class"),$=i.attrs?i.attrs.slice():[];p<0?$.push(["class",n.langPrefix+c]):($[p]=$[p].slice(),$[p][1]+=" "+n.langPrefix+c);const _={attrs:$};return`<pre><code${a.renderAttrs(_)}>${m}</code></pre>
`}return`<pre><code${a.renderAttrs(i)}>${m}</code></pre>
`};qn.image=function(e,t,n,r,a){const i=e[t];return i.attrs[i.attrIndex("alt")][1]=a.renderInlineAsText(i.children,n,r),a.renderToken(e,t,n)};qn.hardbreak=function(e,t,n){return n.xhtmlOut?`<br />
`:`<br>
`};qn.softbreak=function(e,t,n){return n.breaks?n.xhtmlOut?`<br />
`:`<br>
`:`
`};qn.text=function(e,t){return Cr(e[t].content)};qn.html_block=function(e,t){return e[t].content};qn.html_inline=function(e,t){return e[t].content};function Ta(){this.rules=pu({},qn)}Ta.prototype.renderAttrs=function(t){let n,r,a;if(!t.attrs)return"";for(a="",n=0,r=t.attrs.length;n<r;n++)a+=" "+Cr(t.attrs[n][0])+'="'+Cr(t.attrs[n][1])+'"';return a};Ta.prototype.renderToken=function(t,n,r){const a=t[n];let i="";if(a.hidden)return"";a.block&&a.nesting!==-1&&n&&t[n-1].hidden&&(i+=`
`),i+=(a.nesting===-1?"</":"<")+a.tag,i+=this.renderAttrs(a),a.nesting===0&&r.xhtmlOut&&(i+=" /");let l=!1;if(a.block&&(l=!0,a.nesting===1&&n+1<t.length)){const c=t[n+1];(c.type==="inline"||c.hidden||c.nesting===-1&&c.tag===a.tag)&&(l=!1)}return i+=l?`>
`:">",i};Ta.prototype.renderInline=function(e,t,n){let r="";const a=this.rules;for(let i=0,l=e.length;i<l;i++){const c=e[i].type;typeof a[c]<"u"?r+=a[c](e,i,t,n,this):r+=this.renderToken(e,i,t)}return r};Ta.prototype.renderInlineAsText=function(e,t,n){let r="";for(let a=0,i=e.length;a<i;a++)switch(e[a].type){case"text":r+=e[a].content;break;case"image":r+=this.renderInlineAsText(e[a].children,t,n);break;case"html_inline":case"html_block":r+=e[a].content;break;case"softbreak":case"hardbreak":r+=`
`;break}return r};Ta.prototype.render=function(e,t,n){let r="";const a=this.rules;for(let i=0,l=e.length;i<l;i++){const c=e[i].type;c==="inline"?r+=this.renderInline(e[i].children,t,n):typeof a[c]<"u"?r+=a[c](e,i,t,n,this):r+=this.renderToken(e,i,t,n)}return r};function Ft(){this.__rules__=[],this.__cache__=null}Ft.prototype.__find__=function(e){for(let t=0;t<this.__rules__.length;t++)if(this.__rules__[t].name===e)return t;return-1};Ft.prototype.__compile__=function(){const e=this,t=[""];e.__rules__.forEach(function(n){n.enabled&&n.alt.forEach(function(r){t.indexOf(r)<0&&t.push(r)})}),e.__cache__={},t.forEach(function(n){e.__cache__[n]=[],e.__rules__.forEach(function(r){r.enabled&&(n&&r.alt.indexOf(n)<0||e.__cache__[n].push(r.fn))})})};Ft.prototype.at=function(e,t,n){const r=this.__find__(e),a=n||{};if(r===-1)throw new Error("Parser rule not found: "+e);this.__rules__[r].fn=t,this.__rules__[r].alt=a.alt||[],this.__cache__=null};Ft.prototype.before=function(e,t,n,r){const a=this.__find__(e),i=r||{};if(a===-1)throw new Error("Parser rule not found: "+e);this.__rules__.splice(a,0,{name:t,enabled:!0,fn:n,alt:i.alt||[]}),this.__cache__=null};Ft.prototype.after=function(e,t,n,r){const a=this.__find__(e),i=r||{};if(a===-1)throw new Error("Parser rule not found: "+e);this.__rules__.splice(a+1,0,{name:t,enabled:!0,fn:n,alt:i.alt||[]}),this.__cache__=null};Ft.prototype.push=function(e,t,n){const r=n||{};this.__rules__.push({name:e,enabled:!0,fn:t,alt:r.alt||[]}),this.__cache__=null};Ft.prototype.enable=function(e,t){Array.isArray(e)||(e=[e]);const n=[];return e.forEach(function(r){const a=this.__find__(r);if(a<0){if(t)return;throw new Error("Rules manager: invalid rule name "+r)}this.__rules__[a].enabled=!0,n.push(r)},this),this.__cache__=null,n};Ft.prototype.enableOnly=function(e,t){Array.isArray(e)||(e=[e]),this.__rules__.forEach(function(n){n.enabled=!1}),this.enable(e,t)};Ft.prototype.disable=function(e,t){Array.isArray(e)||(e=[e]);const n=[];return e.forEach(function(r){const a=this.__find__(r);if(a<0){if(t)return;throw new Error("Rules manager: invalid rule name "+r)}this.__rules__[a].enabled=!1,n.push(r)},this),this.__cache__=null,n};Ft.prototype.getRules=function(e){return this.__cache__===null&&this.__compile__(),this.__cache__[e]||[]};function bn(e,t,n){this.type=e,this.tag=t,this.attrs=null,this.map=null,this.nesting=n,this.level=0,this.children=null,this.content="",this.markup="",this.info="",this.meta=null,this.block=!1,this.hidden=!1}bn.prototype.attrIndex=function(t){if(!this.attrs)return-1;const n=this.attrs;for(let r=0,a=n.length;r<a;r++)if(n[r][0]===t)return r;return-1};bn.prototype.attrPush=function(t){this.attrs?this.attrs.push(t):this.attrs=[t]};bn.prototype.attrSet=function(t,n){const r=this.attrIndex(t),a=[t,n];r<0?this.attrPush(a):this.attrs[r]=a};bn.prototype.attrGet=function(t){const n=this.attrIndex(t);let r=null;return n>=0&&(r=this.attrs[n][1]),r};bn.prototype.attrJoin=function(t,n){const r=this.attrIndex(t);r<0?this.attrPush([t,n]):this.attrs[r][1]=this.attrs[r][1]+" "+n};function _3(e,t,n){this.src=e,this.env=n,this.tokens=[],this.inlineMode=!1,this.md=t}_3.prototype.Token=bn;const m9=/\r\n?|\n/g,d9=/\0/g;function p9(e){let t;t=e.src.replace(m9,`
`),t=t.replace(d9,"�"),e.src=t}function b9(e){let t;e.inlineMode?(t=new e.Token("inline","",0),t.content=e.src,t.map=[0,1],t.children=[],e.tokens.push(t)):e.md.block.parse(e.src,e.md,e.env,e.tokens)}function g9(e){const t=e.tokens;for(let n=0,r=t.length;n<r;n++){const a=t[n];a.type==="inline"&&e.md.inline.parse(a.content,e.md,e.env,a.children)}}function $9(e){return/^<a[>\s]/i.test(e)}function x9(e){return/^<\/a\s*>/i.test(e)}function y9(e){const t=e.tokens;if(e.md.options.linkify)for(let n=0,r=t.length;n<r;n++){if(t[n].type!=="inline"||!e.md.linkify.pretest(t[n].content))continue;const a=t[n].children,i=[];let l=0;for(let c=a.length-1;c>=0;c--){const h=a[c];if(h.type==="link_close"){for(c--;a[c].level!==h.level&&a[c].type!=="link_open";)c--;continue}if(h.type==="html_inline"&&($9(h.content)&&l>0&&l--,x9(h.content)&&l++),!(l>0)&&h.type==="text"&&e.md.linkify.test(h.content)){const m=h.content;let p=e.md.linkify.match(m);const $=[];let _=h.level,A=0;p.length>0&&p[0].index===0&&c>0&&a[c-1].type==="text_special"&&(p=p.slice(1));for(let C=0;C<p.length;C++){const F=p[C].url,H=e.md.normalizeLink(F);if(!e.md.validateLink(H))continue;let G=p[C].text;p[C].schema?p[C].schema==="mailto:"&&!/^mailto:/i.test(G)?G=e.md.normalizeLinkText("mailto:"+G).replace(/^mailto:/,""):G=e.md.normalizeLinkText(G):G=e.md.normalizeLinkText("http://"+G).replace(/^http:\/\//,"");const U=p[C].index;if(U>A){const ee=new e.Token("text","",0);ee.content=m.slice(A,U),ee.level=_,$.push(ee)}const K=new e.Token("link_open","a",1);K.attrs=[["href",H]],K.level=_++,K.markup="linkify",K.info="auto",$.push(K);const W=new e.Token("text","",0);W.content=G,W.level=_,$.push(W);const te=new e.Token("link_close","a",-1);te.level=--_,te.markup="linkify",te.info="auto",$.push(te),A=p[C].lastIndex}if(A<m.length){const C=new e.Token("text","",0);C.content=m.slice(A),C.level=_,$.push(C)}i.push({index:c,nodes:$})}}if(i.length>0){let c=a.length;for(const $ of i)c+=$.nodes.length-1;const h=new Array(c);let m=0,p=0;i.reverse();for(let $=0;$<a.length;$++){const _=i[m];if(_?.index===$){for(const A of _.nodes)h[p++]=A;m++}else h[p++]=a[$]}t[n].children=h}}}const w3=/\+-|\.\.|\?\?\?\?|!!!!|,,|--/,v9=/\((c|tm|r)\)/i,_9=/\((c|tm|r)\)/ig,w9={c:"©",r:"®",tm:"™"};function k9(e,t){return w9[t.toLowerCase()]}function S9(e){let t=0;for(let n=e.length-1;n>=0;n--){const r=e[n];r.type==="text"&&!t&&(r.content=r.content.replace(_9,k9)),r.type==="link_open"&&r.info==="auto"&&t--,r.type==="link_close"&&r.info==="auto"&&t++}}function A9(e){let t=0;for(let n=e.length-1;n>=0;n--){const r=e[n];r.type==="text"&&!t&&w3.test(r.content)&&(r.content=r.content.replace(/\+-/g,"±").replace(/\.{2,}/g,"…").replace(/([?!])…/g,"$1..").replace(/([?!]){4,}/g,"$1$1$1").replace(/,{2,}/g,",").replace(/(^|[^-])---(?=[^-]|$)/mg,"$1—").replace(/(^|\s)--(?=\s|$)/mg,"$1–").replace(/(^|[^-\s])--(?=[^-\s]|$)/mg,"$1–")),r.type==="link_open"&&r.info==="auto"&&t--,r.type==="link_close"&&r.info==="auto"&&t++}}function T9(e){let t;if(e.md.options.typographer)for(t=e.tokens.length-1;t>=0;t--)e.tokens[t].type==="inline"&&(v9.test(e.tokens[t].content)&&S9(e.tokens[t].children),w3.test(e.tokens[t].content)&&A9(e.tokens[t].children))}const C9=/['"]/,S4=/['"]/g,A4="’",D9=1e3;function T4(e,t,n){for(;e.length>n;){const r=e.pop();r.isSingleQuote?t.single=r.prevSameQuoteIdx:t.double=r.prevSameQuoteIdx}}function ms(e,t,n,r){e[t]||(e[t]=[]),e[t].push({pos:n,ch:r})}function M9(e,t){let n="",r=0;t.sort((a,i)=>a.pos-i.pos);for(let a=0;a<t.length;a++){const i=t[a];n+=e.slice(r,i.pos)+i.ch,r=i.pos+1}return n+e.slice(r)}function z9(e,t){let n;const r=[],a={single:-1,double:-1},i={};for(let l=0;l<e.length;l++){const c=e[l],h=e[l].level;for(n=r.length-1;n>=0&&!(r[n].level<=h);n--);if(T4(r,a,n+1),c.type!=="text")continue;const m=c.content;let p=0;const $=m.length;e:for(;p<$;){S4.lastIndex=p;const _=S4.exec(m);if(!_)break;let A=!0,C=!0;p=_.index+1;const F=_[0]==="'";let H=32;if(_.index-1>=0)H=m.charCodeAt(_.index-1);else for(n=l-1;n>=0&&!(e[n].type==="softbreak"||e[n].type==="hardbreak");n--)if(e[n].content){H=e[n].content.charCodeAt(e[n].content.length-1);break}let G=32;if(p<$)G=m.charCodeAt(p);else for(n=l+1;n<e.length&&!(e[n].type==="softbreak"||e[n].type==="hardbreak");n++)if(e[n].content){G=e[n].content.charCodeAt(0);break}const U=$i(H)||gi(H),K=$i(G)||gi(G),W=bi(H),te=bi(G);if(te?A=!1:K&&(W||U||(A=!1)),W?C=!1:U&&(te||K||(C=!1)),G===34&&_[0]==='"'&&H>=48&&H<=57&&(C=A=!1),A&&C&&(A=U,C=K),!A&&!C){F&&ms(i,l,_.index,A4);continue}if(C&&(n=F?a.single:a.double,n>=0&&r[n].level===h)){const ee=r[n];let oe,he;F?(oe=t.md.options.quotes[2],he=t.md.options.quotes[3]):(oe=t.md.options.quotes[0],he=t.md.options.quotes[1]),ms(i,l,_.index,he),ms(i,ee.tokenIdx,ee.contentPos,oe),T4(r,a,n);continue e}if(A){if(r.length>=D9)return;r.push({tokenIdx:l,contentPos:_.index,isSingleQuote:F,level:h,prevSameQuoteIdx:F?a.single:a.double}),F?a.single=r.length-1:a.double=r.length-1}else C&&F&&ms(i,l,_.index,A4)}}Object.keys(i).forEach(function(l){e[l].content=M9(e[l].content,i[l])})}function E9(e){if(e.md.options.typographer)for(let t=e.tokens.length-1;t>=0;t--)e.tokens[t].type!=="inline"||!C9.test(e.tokens[t].content)||z9(e.tokens[t].children,e)}function N9(e){let t,n;const r=e.tokens,a=r.length;for(let i=0;i<a;i++){if(r[i].type!=="inline")continue;const l=r[i].children,c=l.length;for(t=0;t<c;t++)l[t].type==="text_special"&&(l[t].type="text");for(t=n=0;t<c;t++)l[t].type==="text"&&t+1<c&&l[t+1].type==="text"?l[t+1].content=l[t].content+l[t+1].content:(t!==n&&(l[n]=l[t]),n++);t!==n&&(l.length=n)}}const H1=[["normalize",p9],["block",b9],["inline",g9],["linkify",y9],["replacements",T9],["smartquotes",E9],["text_join",N9]];function xl(){this.ruler=new Ft;for(let e=0;e<H1.length;e++)this.ruler.push(H1[e][0],H1[e][1])}xl.prototype.process=function(e){const t=this.ruler.getRules("");for(let n=0,r=t.length;n<r;n++)t[n](e)};xl.prototype.State=_3;function Fn(e,t,n,r){this.src=e,this.md=t,this.env=n,this.tokens=r,this.bMarks=[],this.eMarks=[],this.tShift=[],this.sCount=[],this.bsCount=[],this.blkIndent=0,this.line=0,this.lineMax=0,this.tight=!1,this.ddIndent=-1,this.listIndent=-1,this.parentType="root",this.level=0;const a=this.src;for(let i=0,l=0,c=0,h=0,m=a.length,p=!1;l<m;l++){const $=a.charCodeAt(l);if(!p)if(y0($)){c++,$===9?h+=4-h%4:h++;continue}else p=!0;($===10||l===m-1)&&($!==10&&l++,this.bMarks.push(i),this.eMarks.push(l),this.tShift.push(c),this.sCount.push(h),this.bsCount.push(0),p=!1,c=0,h=0,i=l+1)}this.bMarks.push(a.length),this.eMarks.push(a.length),this.tShift.push(0),this.sCount.push(0),this.bsCount.push(0),this.lineMax=this.bMarks.length-1}Fn.prototype.push=function(e,t,n){const r=new bn(e,t,n);return r.block=!0,n<0&&this.level--,r.level=this.level,n>0&&this.level++,this.tokens.push(r),r};Fn.prototype.isEmpty=function(t){return this.bMarks[t]+this.tShift[t]>=this.eMarks[t]};Fn.prototype.skipEmptyLines=function(t){for(let n=this.lineMax;t<n&&!(this.bMarks[t]+this.tShift[t]<this.eMarks[t]);t++);return t};Fn.prototype.skipSpaces=function(t){for(let n=this.src.length;t<n;t++){const r=this.src.charCodeAt(t);if(!y0(r))break}return t};Fn.prototype.skipSpacesBack=function(t,n){if(t<=n)return t;for(;t>n;)if(!y0(this.src.charCodeAt(--t)))return t+1;return t};Fn.prototype.skipChars=function(t,n){for(let r=this.src.length;t<r&&this.src.charCodeAt(t)===n;t++);return t};Fn.prototype.skipCharsBack=function(t,n,r){if(t<=r)return t;for(;t>r;)if(n!==this.src.charCodeAt(--t))return t+1;return t};Fn.prototype.getLines=function(t,n,r,a){if(t>=n)return"";const i=new Array(n-t);for(let l=0,c=t;c<n;c++,l++){let h=0;const m=this.bMarks[c];let p=m,$;for(c+1<n||a?$=this.eMarks[c]+1:$=this.eMarks[c];p<$&&h<r;){const _=this.src.charCodeAt(p);if(y0(_))_===9?h+=4-(h+this.bsCount[c])%4:h++;else if(p-m<this.tShift[c])h++;else break;p++}h>r?i[l]=new Array(h-r+1).join(" ")+this.src.slice(p,$):i[l]=this.src.slice(p,$)}return i.join("")};Fn.prototype.Token=bn;const B9=65536;function j1(e,t){const n=e.bMarks[t]+e.tShift[t],r=e.eMarks[t];return e.src.slice(n,r)}function C4(e){const t=[],n=e.length;let r=0,a=e.charCodeAt(r),i=!1,l=0,c="";for(;r<n;)a===124&&(i?(c+=e.substring(l,r-1),l=r):(t.push(c+e.substring(l,r)),c="",l=r+1)),i=a===92,r++,a=e.charCodeAt(r);return t.push(c+e.substring(l)),t}function q9(e,t,n,r){if(t+2>n)return!1;let a=t+1;if(e.sCount[a]<e.blkIndent||e.sCount[a]-e.blkIndent>=4)return!1;let i=e.bMarks[a]+e.tShift[a];if(i>=e.eMarks[a])return!1;const l=e.src.charCodeAt(i++);if(l!==124&&l!==45&&l!==58||i>=e.eMarks[a])return!1;const c=e.src.charCodeAt(i++);if(c!==124&&c!==45&&c!==58&&!y0(c)||l===45&&y0(c))return!1;for(;i<e.eMarks[a];){const W=e.src.charCodeAt(i);if(W!==124&&W!==45&&W!==58&&!y0(W))return!1;i++}let h=j1(e,t+1),m=h.split("|");const p=[];for(let W=0;W<m.length;W++){const te=m[W].trim();if(!te){if(W===0||W===m.length-1)continue;return!1}if(!/^:?-+:?$/.test(te))return!1;te.charCodeAt(te.length-1)===58?p.push(te.charCodeAt(0)===58?"center":"right"):te.charCodeAt(0)===58?p.push("left"):p.push("")}if(h=j1(e,t).trim(),h.indexOf("|")===-1||e.sCount[t]-e.blkIndent>=4)return!1;m=C4(h),m.length&&m[0]===""&&m.shift(),m.length&&m[m.length-1]===""&&m.pop();const $=m.length;if($===0||$!==p.length)return!1;if(r)return!0;const _=e.parentType;e.parentType="table";const A=e.md.block.ruler.getRules("blockquote"),C=e.push("table_open","table",1),F=[t,0];C.map=F;const H=e.push("thead_open","thead",1);H.map=[t,t+1];const G=e.push("tr_open","tr",1);G.map=[t,t+1];for(let W=0;W<m.length;W++){const te=e.push("th_open","th",1);p[W]&&(te.attrs=[["style","text-align:"+p[W]]]);const ee=e.push("inline","",0);ee.content=m[W].trim(),ee.children=[],e.push("th_close","th",-1)}e.push("tr_close","tr",-1),e.push("thead_close","thead",-1);let U,K=0;for(a=t+2;a<n&&!(e.sCount[a]<e.blkIndent);a++){let W=!1;for(let ee=0,oe=A.length;ee<oe;ee++)if(A[ee](e,a,n,!0)){W=!0;break}if(W||(h=j1(e,a).trim(),!h)||e.sCount[a]-e.blkIndent>=4||(m=C4(h),m.length&&m[0]===""&&m.shift(),m.length&&m[m.length-1]===""&&m.pop(),K+=$-m.length,K>B9))break;if(a===t+2){const ee=e.push("tbody_open","tbody",1);ee.map=U=[t+2,0]}const te=e.push("tr_open","tr",1);te.map=[a,a+1];for(let ee=0;ee<$;ee++){const oe=e.push("td_open","td",1);p[ee]&&(oe.attrs=[["style","text-align:"+p[ee]]]);const he=e.push("inline","",0);he.content=m[ee]?m[ee].trim():"",he.children=[],e.push("td_close","td",-1)}e.push("tr_close","tr",-1)}return U&&(e.push("tbody_close","tbody",-1),U[1]=a),e.push("table_close","table",-1),F[1]=a,e.parentType=_,e.line=a,!0}function F9(e,t,n){if(e.sCount[t]-e.blkIndent<4)return!1;let r=t+1,a=r;for(;r<n;){if(e.isEmpty(r)){r++;continue}if(e.sCount[r]-e.blkIndent>=4){r++,a=r;continue}break}e.line=a;const i=e.push("code_block","code",0);return i.content=e.getLines(t,a,4+e.blkIndent,!1)+`
`,i.map=[t,e.line],!0}function R9(e,t,n,r){let a=e.bMarks[t]+e.tShift[t],i=e.eMarks[t];if(e.sCount[t]-e.blkIndent>=4||a+3>i)return!1;const l=e.src.charCodeAt(a);if(l!==126&&l!==96)return!1;let c=a;a=e.skipChars(a,l);let h=a-c;if(h<3)return!1;const m=e.src.slice(c,a),p=e.src.slice(a,i);if(l===96&&p.indexOf(String.fromCharCode(l))>=0)return!1;if(r)return!0;let $=t,_=!1;for(;$++,!($>=n||(a=c=e.bMarks[$]+e.tShift[$],i=e.eMarks[$],a<i&&e.sCount[$]<e.blkIndent));)if(e.src.charCodeAt(a)===l&&!(e.sCount[$]-e.blkIndent>=4)&&(a=e.skipChars(a,l),!(a-c<h)&&(a=e.skipSpaces(a),!(a<i)))){_=!0;break}h=e.sCount[t],e.line=$+(_?1:0);const A=e.push("fence","code",0);return A.info=p,A.content=e.getLines(t+1,$,h,!0),A.markup=m,A.map=[t,e.line],!0}function L9(e,t,n,r){let a=e.bMarks[t]+e.tShift[t],i=e.eMarks[t];const l=e.lineMax;if(e.sCount[t]-e.blkIndent>=4||e.src.charCodeAt(a)!==62)return!1;if(r)return!0;const c=[],h=[],m=[],p=[],$=e.md.block.ruler.getRules("blockquote"),_=e.parentType;e.parentType="blockquote";let A=!1,C;for(C=t;C<n;C++){const K=e.sCount[C]<e.blkIndent;if(a=e.bMarks[C]+e.tShift[C],i=e.eMarks[C],a>=i)break;if(e.src.charCodeAt(a++)===62&&!K){let te=e.sCount[C]+1,ee,oe;e.src.charCodeAt(a)===32?(a++,te++,oe=!1,ee=!0):e.src.charCodeAt(a)===9?(ee=!0,(e.bsCount[C]+te)%4===3?(a++,te++,oe=!1):oe=!0):ee=!1;let he=te;for(c.push(e.bMarks[C]),e.bMarks[C]=a;a<i;){const we=e.src.charCodeAt(a);if(y0(we))we===9?he+=4-(he+e.bsCount[C]+(oe?1:0))%4:he++;else break;a++}A=a>=i,h.push(e.bsCount[C]),e.bsCount[C]=e.sCount[C]+1+(ee?1:0),m.push(e.sCount[C]),e.sCount[C]=he-te,p.push(e.tShift[C]),e.tShift[C]=a-e.bMarks[C];continue}if(A)break;let W=!1;for(let te=0,ee=$.length;te<ee;te++)if($[te](e,C,n,!0)){W=!0;break}if(W){e.lineMax=C,e.blkIndent!==0&&(c.push(e.bMarks[C]),h.push(e.bsCount[C]),p.push(e.tShift[C]),m.push(e.sCount[C]),e.sCount[C]-=e.blkIndent);break}c.push(e.bMarks[C]),h.push(e.bsCount[C]),p.push(e.tShift[C]),m.push(e.sCount[C]),e.sCount[C]=-1}const F=e.blkIndent;e.blkIndent=0;const H=e.push("blockquote_open","blockquote",1);H.markup=">";const G=[t,0];H.map=G,e.md.block.tokenize(e,t,C);const U=e.push("blockquote_close","blockquote",-1);U.markup=">",e.lineMax=l,e.parentType=_,G[1]=e.line;for(let K=0;K<p.length;K++)e.bMarks[K+t]=c[K],e.tShift[K+t]=p[K],e.sCount[K+t]=m[K],e.bsCount[K+t]=h[K];return e.blkIndent=F,!0}function I9(e,t,n,r){const a=e.eMarks[t];if(e.sCount[t]-e.blkIndent>=4)return!1;let i=e.bMarks[t]+e.tShift[t];const l=e.src.charCodeAt(i++);if(l!==42&&l!==45&&l!==95)return!1;let c=1;for(;i<a;){const m=e.src.charCodeAt(i++);if(m!==l&&!y0(m))return!1;m===l&&c++}if(c<3)return!1;if(r)return!0;e.line=t+1;const h=e.push("hr","hr",0);return h.map=[t,e.line],h.markup=Array(c+1).join(String.fromCharCode(l)),!0}function D4(e,t){const n=e.eMarks[t];let r=e.bMarks[t]+e.tShift[t];const a=e.src.charCodeAt(r++);if(a!==42&&a!==45&&a!==43)return-1;if(r<n){const i=e.src.charCodeAt(r);if(!y0(i))return-1}return r}function M4(e,t){const n=e.bMarks[t]+e.tShift[t],r=e.eMarks[t];let a=n;if(a+1>=r)return-1;let i=e.src.charCodeAt(a++);if(i<48||i>57)return-1;for(;;){if(a>=r)return-1;if(i=e.src.charCodeAt(a++),i>=48&&i<=57){if(a-n>=10)return-1;continue}if(i===41||i===46)break;return-1}return a<r&&(i=e.src.charCodeAt(a),!y0(i))?-1:a}function P9(e,t){const n=e.level+2;for(let r=t+2,a=e.tokens.length-2;r<a;r++)e.tokens[r].level===n&&e.tokens[r].type==="paragraph_open"&&(e.tokens[r+2].hidden=!0,e.tokens[r].hidden=!0,r+=2)}function O9(e,t,n,r){let a,i,l,c,h=t,m=!0;if(e.sCount[h]-e.blkIndent>=4||e.listIndent>=0&&e.sCount[h]-e.listIndent>=4&&e.sCount[h]<e.blkIndent)return!1;let p=!1;r&&e.parentType==="paragraph"&&e.sCount[h]>=e.blkIndent&&(p=!0);let $,_,A;if((A=M4(e,h))>=0){if($=!0,l=e.bMarks[h]+e.tShift[h],_=Number(e.src.slice(l,A-1)),p&&_!==1)return!1}else if((A=D4(e,h))>=0)$=!1;else return!1;if(p&&e.skipSpaces(A)>=e.eMarks[h])return!1;if(r)return!0;const C=e.src.charCodeAt(A-1),F=e.tokens.length;$?(c=e.push("ordered_list_open","ol",1),_!==1&&(c.attrs=[["start",_]])):c=e.push("bullet_list_open","ul",1);const H=[h,0];c.map=H,c.markup=String.fromCharCode(C);let G=!1;const U=e.md.block.ruler.getRules("list"),K=e.parentType;for(e.parentType="list";h<n;){i=A,a=e.eMarks[h];const W=e.sCount[h]+A-(e.bMarks[h]+e.tShift[h]);let te=W;for(;i<a;){const i0=e.src.charCodeAt(i);if(i0===9)te+=4-(te+e.bsCount[h])%4;else if(i0===32)te++;else break;i++}const ee=i;let oe;ee>=a?oe=1:oe=te-W,oe>4&&(oe=1);const he=W+oe;c=e.push("list_item_open","li",1),c.markup=String.fromCharCode(C);const we=[h,0];c.map=we,$&&(c.info=e.src.slice(l,A-1));const Ne=e.tight,Pe=e.tShift[h],ie=e.sCount[h],Le=e.listIndent;if(e.listIndent=e.blkIndent,e.blkIndent=he,e.tight=!0,e.tShift[h]=ee-e.bMarks[h],e.sCount[h]=te,ee>=a&&e.isEmpty(h+1)?e.line=Math.min(e.line+2,n):e.md.block.tokenize(e,h,n,!0),(!e.tight||G)&&(m=!1),G=e.line-h>1&&e.isEmpty(e.line-1),e.blkIndent=e.listIndent,e.listIndent=Le,e.tShift[h]=Pe,e.sCount[h]=ie,e.tight=Ne,c=e.push("list_item_close","li",-1),c.markup=String.fromCharCode(C),h=e.line,we[1]=h,h>=n||e.sCount[h]<e.blkIndent||e.sCount[h]-e.blkIndent>=4)break;let e0=!1;for(let i0=0,Ze=U.length;i0<Ze;i0++)if(U[i0](e,h,n,!0)){e0=!0;break}if(e0)break;if($){if(A=M4(e,h),A<0)break;l=e.bMarks[h]+e.tShift[h]}else if(A=D4(e,h),A<0)break;if(C!==e.src.charCodeAt(A-1))break}return $?c=e.push("ordered_list_close","ol",-1):c=e.push("bullet_list_close","ul",-1),c.markup=String.fromCharCode(C),H[1]=h,e.line=h,e.parentType=K,m&&P9(e,F),!0}const G1=999;function H9(e){let t=e.length;for(let n=0;n<e.length-1;n++){const r=e.charCodeAt(n);if(r<55296||r>56319)continue;const a=e.charCodeAt(n+1);a>=56320&&a<=57343&&(t--,n++)}return t}function Oa(e,t){return Math.min(e.eMarks[t]+1,e.src.length)}function ds(e,t){const n=e.lineMax;if(t>=n||e.isEmpty(t))return-1;let r=!1;if(e.sCount[t]-e.blkIndent>3&&(r=!0),e.sCount[t]<0&&(r=!0),!r){const a=e.md.block.ruler.getRules("reference"),i=e.parentType;e.parentType="reference";let l=!1;for(let c=0,h=a.length;c<h;c++)if(a[c](e,t,n,!0)){l=!0;break}if(e.parentType=i,l)return-1}return e.bMarks[t]+e.tShift[t]}function j9(e,t,n,r){const a=e.src;let i=e.bMarks[t]+e.tShift[t],l=t+1;if(e.sCount[t]-e.blkIndent>=4||a.charCodeAt(i)!==91)return!1;let c=Oa(e,t),h="",m=-1,p=++i;for(;i<c;){if(h.length+i-p>G1*2)return!1;let W=a.charCodeAt(i);if(W===91)return!1;if(W===93){m=i;break}if(W===92&&(W=a.charCodeAt(++i)),W===10&&i<c){const te=ds(e,l);if(te<0)return!1;h+=a.slice(p,c),i=p=te,c=Oa(e,l++);continue}i++}if(m<0||a.charCodeAt(m+1)!==58||(h+=a.slice(p,m),h.length>G1&&H9(h)>G1))return!1;for(i=m+2;i<c;){const W=a.charCodeAt(i);if(W===10){const te=ds(e,l);if(te<0)break;i=te,c=Oa(e,l++)}else if(y0(W))i++;else break}const $=e.md.helpers.parseLinkDestination(a,i,c);if(!$.ok)return!1;const _=e.md.normalizeLink($.str);if(!e.md.validateLink(_))return!1;i=$.pos;const A=i,C=c,F=l;for(;i<c;){const W=a.charCodeAt(i);if(W===10){const te=ds(e,l);if(te<0)break;i=te,c=Oa(e,l++)}else if(y0(W))i++;else break}const H=i;let G=e.md.helpers.parseLinkTitle(a,i,c);for(;G.can_continue;){const W=ds(e,l);if(W<0)break;i=W,c=Oa(e,l++),G=e.md.helpers.parseLinkTitle(a,i,c,G)}let U;for(H!==A&&G.ok?(U=G.str,i=G.pos):(U="",i=A,c=C,l=F);i<c;){const W=a.charCodeAt(i);if(!y0(W))break;i++}if(i<c&&a.charCodeAt(i)!==10&&U)for(U="",i=A,c=C,l=F;i<c;){const W=a.charCodeAt(i);if(!y0(W))break;i++}if(i<c&&a.charCodeAt(i)!==10)return!1;const K=bu(h);return K?(r||(typeof e.env.references>"u"&&(e.env.references={}),typeof e.env.references[K]>"u"&&(e.env.references[K]={title:U,href:_}),e.line=l),!0):!1}const G9=["address","article","aside","base","basefont","blockquote","body","caption","center","col","colgroup","dd","details","dialog","dir","div","dl","dt","fieldset","figcaption","figure","footer","form","frame","frameset","h1","h2","h3","h4","h5","h6","head","header","hr","html","iframe","legend","li","link","main","menu","menuitem","nav","noframes","ol","optgroup","option","p","param","search","section","summary","table","tbody","td","tfoot","th","thead","title","tr","track","ul"],V9="[a-zA-Z_:][a-zA-Z0-9:._-]*",W9="[^\"'=<>`\\x00-\\x20]+",U9="'[^']*'",K9='"[^"]*"',X9="(?:"+W9+"|"+U9+"|"+K9+")",Y9="(?:\\s+"+V9+"(?:\\s*=\\s*"+X9+")?)",Z9="<[A-Za-z][A-Za-z0-9\\-]*"+Y9+"*\\s*\\/?>",J9="<\\/[A-Za-z][A-Za-z0-9\\-]*\\s*>",k3=new RegExp("^(?:"+Z9+"|"+J9+")"),Or=[[/^<(script|pre|style|textarea)(?=(\s|>|$))/i,/<\/(script|pre|style|textarea)>/i,!0],[/^<!--/,/-->/,!0],[/^<\?/,/\?>/,!0],[/^<![A-Za-z]/,/>/,!0],[/^<!\[CDATA\[/,/\]\]>/,!0],[new RegExp("^</?("+G9.join("|")+")(?=(\\s|/?>|$))","i"),/^$/,!0],[new RegExp(k3.source+"\\s*$"),/^$/,!1]];function Q9(e,t,n,r){let a=e.bMarks[t]+e.tShift[t],i=e.eMarks[t];if(e.sCount[t]-e.blkIndent>=4||!e.md.options.html||e.src.charCodeAt(a)!==60)return!1;let l=e.src.slice(a,i),c=0;for(;c<Or.length&&!Or[c][0].test(l);c++);if(c===Or.length)return!1;if(r)return Or[c][2];let h=t+1;const m=Or[c][1].test("");if(!Or[c][1].test(l)){for(;h<n&&!(e.sCount[h]<e.blkIndent&&(m||!e.isEmpty(h)));h++)if(a=e.bMarks[h]+e.tShift[h],i=e.eMarks[h],l=e.src.slice(a,i),Or[c][1].test(l)){l.length!==0&&h++;break}}e.line=h;const p=e.push("html_block","",0);return p.map=[t,h],p.content=e.getLines(t,h,e.blkIndent,!0),!0}function eb(e,t,n,r){let a=e.bMarks[t]+e.tShift[t],i=e.eMarks[t];if(e.sCount[t]-e.blkIndent>=4)return!1;let l=e.src.charCodeAt(a);if(l!==35||a>=i)return!1;let c=1;for(l=e.src.charCodeAt(++a);l===35&&a<i&&c<=6;)c++,l=e.src.charCodeAt(++a);if(c>6||a<i&&!y0(l))return!1;if(r)return!0;i=e.skipSpacesBack(i,a);const h=e.skipCharsBack(i,35,a);h>a&&y0(e.src.charCodeAt(h-1))&&(i=h),e.line=t+1;const m=e.push("heading_open","h"+String(c),1);m.markup="########".slice(0,c),m.map=[t,e.line];const p=e.push("inline","",0);p.content=gu(e.src.slice(a,i)),p.map=[t,e.line],p.children=[];const $=e.push("heading_close","h"+String(c),-1);return $.markup="########".slice(0,c),!0}function tb(e,t,n){const r=e.md.block.ruler.getRules("paragraph");if(e.sCount[t]-e.blkIndent>=4)return!1;const a=e.parentType;e.parentType="paragraph";let i=0,l,c=t+1;for(;c<n&&!e.isEmpty(c);c++){if(e.sCount[c]-e.blkIndent>3)continue;if(e.sCount[c]>=e.blkIndent){let A=e.bMarks[c]+e.tShift[c];const C=e.eMarks[c];if(A<C&&(l=e.src.charCodeAt(A),(l===45||l===61)&&(A=e.skipChars(A,l),A=e.skipSpaces(A),A>=C))){i=l===61?1:2;break}}if(e.sCount[c]<0)continue;let _=!1;for(let A=0,C=r.length;A<C;A++)if(r[A](e,c,n,!0)){_=!0;break}if(_)break}if(!i)return e.parentType=a,!1;const h=gu(e.getLines(t,c,e.blkIndent,!1));e.line=c+1;const m=e.push("heading_open","h"+String(i),1);m.markup=String.fromCharCode(l),m.map=[t,e.line];const p=e.push("inline","",0);p.content=h,p.map=[t,e.line-1],p.children=[];const $=e.push("heading_close","h"+String(i),-1);return $.markup=String.fromCharCode(l),e.parentType=a,!0}function nb(e,t,n){const r=e.md.block.ruler.getRules("paragraph"),a=e.parentType;let i=t+1;for(e.parentType="paragraph";i<n&&!e.isEmpty(i);i++){if(e.sCount[i]-e.blkIndent>3||e.sCount[i]<0)continue;let m=!1;for(let p=0,$=r.length;p<$;p++)if(r[p](e,i,n,!0)){m=!0;break}if(m)break}const l=gu(e.getLines(t,i,e.blkIndent,!1));e.line=i;const c=e.push("paragraph_open","p",1);c.map=[t,e.line];const h=e.push("inline","",0);return h.content=l,h.map=[t,e.line],h.children=[],e.push("paragraph_close","p",-1),e.parentType=a,!0}const ps=[["table",q9,["paragraph","reference"]],["code",F9],["fence",R9,["paragraph","reference","blockquote","list"]],["blockquote",L9,["paragraph","reference","blockquote","list"]],["hr",I9,["paragraph","reference","blockquote","list"]],["list",O9,["paragraph","reference","blockquote"]],["reference",j9],["html_block",Q9,["paragraph","reference","blockquote"]],["heading",eb,["paragraph","reference","blockquote"]],["lheading",tb],["paragraph",nb]];function $u(){this.ruler=new Ft;for(let e=0;e<ps.length;e++)this.ruler.push(ps[e][0],ps[e][1],{alt:(ps[e][2]||[]).slice()})}$u.prototype.tokenize=function(e,t,n){const r=this.ruler.getRules(""),a=r.length,i=e.md.options.maxNesting;let l=t,c=!1;for(;l<n&&(e.line=l=e.skipEmptyLines(l),!(l>=n||e.sCount[l]<e.blkIndent));){if(e.level>=i){e.line=n;break}const h=e.line;let m=!1;for(let p=0;p<a;p++)if(m=r[p](e,l,n,!1),m){if(h>=e.line)throw new Error("block rule didn't increment state.line");break}if(!m)throw new Error("none of the block rules matched");e.tight=!c,e.isEmpty(e.line-1)&&(c=!0),l=e.line,l<n&&e.isEmpty(l)&&(c=!0,l++,e.line=l)}};$u.prototype.parse=function(e,t,n,r){if(!e)return;const a=new this.State(e,t,n,r);this.tokenize(a,a.line,a.lineMax)};$u.prototype.State=Fn;function Ci(e,t,n,r){this.src=e,this.env=n,this.md=t,this.tokens=r,this.tokens_meta=Array(r.length),this.pos=0,this.posMax=this.src.length,this.level=0,this.pending="",this.pendingLevel=0,this.cache={},this.delimiters=[],this._prev_delimiters=[],this.backticks={},this.backticksScanned=!1,this.skipHtmlSpecial=!1,this.linkLevel=0}Ci.prototype.pushPending=function(){const e=new bn("text","",0);return e.content=this.pending,e.level=this.pendingLevel,this.tokens.push(e),this.pending="",e};Ci.prototype.push=function(e,t,n){this.pending&&this.pushPending();const r=new bn(e,t,n);let a=null;return n<0&&(this.level--,this.delimiters=this._prev_delimiters.pop()),r.level=this.level,n>0&&(this.level++,this._prev_delimiters.push(this.delimiters),this.delimiters=[],a={delimiters:this.delimiters}),this.pendingLevel=this.level,this.tokens.push(r),this.tokens_meta.push(a),r};Ci.prototype.scanDelims=function(e,t){const n=this.posMax,r=this.src.charCodeAt(e);let a;if(e===0)a=32;else if(e===1)a=this.src.charCodeAt(0),(a&63488)===55296&&(a=65533);else if(a=this.src.charCodeAt(e-1),(a&64512)===56320){const H=this.src.charCodeAt(e-2);a=(H&64512)===55296?65536+(H-55296<<10)+(a-56320):65533}else(a&64512)===55296&&(a=65533);let i=e;for(;i<n&&this.src.charCodeAt(i)===r;)i++;const l=i-e;let c=i<n?this.src.charCodeAt(i):32;if((c&64512)===55296){const H=this.src.charCodeAt(i+1);c=(H&64512)===56320?65536+(c-55296<<10)+(H-56320):65533}else(c&64512)===56320&&(c=65533);const h=$i(a)||gi(a),m=$i(c)||gi(c),p=bi(a),$=bi(c),_=!$&&(!m||p||h),A=!p&&(!h||$||m);return{can_open:_&&(t||!A||h),can_close:A&&(t||!_||m),length:l}};Ci.prototype.Token=bn;function rb(e){switch(e){case 10:case 33:case 35:case 36:case 37:case 38:case 42:case 43:case 45:case 58:case 60:case 61:case 62:case 64:case 91:case 92:case 93:case 94:case 95:case 96:case 123:case 125:case 126:return!0;default:return!1}}function ab(e,t){let n=e.pos;for(;n<e.posMax&&!rb(e.src.charCodeAt(n));)n++;return n===e.pos?!1:(t||(e.pending+=e.src.slice(e.pos,n)),e.pos=n,!0)}function ib(e){return e>=65&&e<=90||e>=97&&e<=122}function sb(e){return e>=65&&e<=90||e>=97&&e<=122||e>=48&&e<=57||e===43||e===45||e===46}function ub(e,t){if(!e.md.options.linkify||e.linkLevel>0)return!1;const n=e.pos,r=e.posMax;if(n+3>r||e.src.charCodeAt(n)!==58||e.src.charCodeAt(n+1)!==47||e.src.charCodeAt(n+2)!==47)return!1;const a=n-Math.min(10,e.pending.length,n);let i=n;for(;i>a&&sb(e.src.charCodeAt(i-1));)i--;if(i===n||!ib(e.src.charCodeAt(i)))return!1;const l=n-i,c=e.md.linkify.matchAtStart(e.src.slice(i));if(!c)return!1;let h=c.url;if(h.length<=l)return!1;let m=h.length;for(;m>0&&h.charCodeAt(m-1)===42;)m--;m!==h.length&&(h=h.slice(0,m));const p=e.md.normalizeLink(h);if(!e.md.validateLink(p))return!1;if(!t){e.pending=e.pending.slice(0,-l);const $=e.push("link_open","a",1);$.attrs=[["href",p]],$.markup="linkify",$.info="auto";const _=e.push("text","",0);_.content=e.md.normalizeLinkText(h);const A=e.push("link_close","a",-1);A.markup="linkify",A.info="auto"}return e.pos+=h.length-l,!0}function ob(e,t){let n=e.pos;if(e.src.charCodeAt(n)!==10)return!1;const r=e.pending.length-1,a=e.posMax;if(!t)if(r>=0&&e.pending.charCodeAt(r)===32)if(r>=1&&e.pending.charCodeAt(r-1)===32){let i=r-1;for(;i>=1&&e.pending.charCodeAt(i-1)===32;)i--;e.pending=e.pending.slice(0,i),e.push("hardbreak","br",0)}else e.pending=e.pending.slice(0,-1),e.push("softbreak","br",0);else e.push("softbreak","br",0);for(n++;n<a&&y0(e.src.charCodeAt(n));)n++;return e.pos=n,!0}const yl=[];for(let e=0;e<256;e++)yl.push(0);"\\!\"#$%&'()*+,./:;<=>?@[]^_`{|}~-".split("").forEach(function(e){yl[e.charCodeAt(0)]=1});function lb(e,t){let n=e.pos;const r=e.posMax;if(e.src.charCodeAt(n)!==92||(n++,n>=r))return!1;let a=e.src.charCodeAt(n);if(a===10){for(t||e.push("hardbreak","br",0),n++;n<r&&(a=e.src.charCodeAt(n),!!y0(a));)n++;return e.pos=n,!0}if(a===32){if(!t){const c=e.push("text_special","",0);c.content="\\",c.markup="\\",c.info="escape"}return e.pos=n,!0}let i=e.src[n];if(a>=55296&&a<=56319&&n+1<r){const c=e.src.charCodeAt(n+1);c>=56320&&c<=57343&&(i+=e.src[n+1],n++)}const l="\\"+i;if(!t){const c=e.push("text_special","",0);a<256&&yl[a]!==0?c.content=i:c.content=l,c.markup=l,c.info="escape"}return e.pos=n+1,!0}function cb(e,t){let n=e.pos;if(e.src.charCodeAt(n)!==96)return!1;const a=n;n++;const i=e.posMax;for(;n<i&&e.src.charCodeAt(n)===96;)n++;const l=e.src.slice(a,n),c=l.length;if(e.backticksScanned&&(e.backticks[c]||0)<=a)return t||(e.pending+=l),e.pos+=c,!0;let h=n,m;for(;(m=e.src.indexOf("`",h))!==-1;){for(h=m+1;h<i&&e.src.charCodeAt(h)===96;)h++;const p=h-m;if(p===c){if(!t){const $=e.push("code_inline","code",0);$.markup=l,$.content=e.src.slice(n,m).replace(/\n/g," ").replace(/^ (.+) $/,"$1")}return e.pos=h,!0}e.backticks[p]=m}return e.backticksScanned=!0,t||(e.pending+=l),e.pos+=c,!0}function hb(e,t){const n=e.pos,r=e.src.charCodeAt(n);if(t||r!==126)return!1;const a=e.scanDelims(e.pos,!0);let i=a.length;const l=String.fromCharCode(r);if(i<2)return!1;let c;i%2&&(c=e.push("text","",0),c.content=l,i--);for(let h=0;h<i;h+=2)c=e.push("text","",0),c.content=l+l,e.delimiters.push({marker:r,length:0,token:e.tokens.length-1,end:-1,open:a.can_open,close:a.can_close});return e.pos+=a.length,!0}function z4(e,t){let n;const r=[],a=t.length;for(let i=0;i<a;i++){const l=t[i];if(l.marker!==126||l.end===-1)continue;const c=t[l.end];n=e.tokens[l.token],n.type="s_open",n.tag="s",n.nesting=1,n.markup="~~",n.content="",n=e.tokens[c.token],n.type="s_close",n.tag="s",n.nesting=-1,n.markup="~~",n.content="",e.tokens[c.token-1].type==="text"&&e.tokens[c.token-1].content==="~"&&r.push(c.token-1)}for(;r.length;){const i=r.pop();let l=i+1;for(;l<e.tokens.length&&e.tokens[l].type==="s_close";)l++;l--,i!==l&&(n=e.tokens[l],e.tokens[l]=e.tokens[i],e.tokens[i]=n)}}function fb(e){const t=e.tokens_meta,n=e.tokens_meta.length;z4(e,e.delimiters);for(let r=0;r<n;r++)t[r]&&t[r].delimiters&&z4(e,t[r].delimiters)}const S3={tokenize:hb,postProcess:fb};function mb(e,t){const n=e.pos,r=e.src.charCodeAt(n);if(t||r!==95&&r!==42)return!1;const a=e.scanDelims(e.pos,r===42);for(let i=0;i<a.length;i++){const l=e.push("text","",0);l.content=String.fromCharCode(r),e.delimiters.push({marker:r,length:a.length,token:e.tokens.length-1,end:-1,open:a.can_open,close:a.can_close})}return e.pos+=a.length,!0}function E4(e,t){const n=t.length;for(let r=n-1;r>=0;r--){const a=t[r];if(a.marker!==95&&a.marker!==42||a.end===-1)continue;const i=t[a.end],l=r>0&&t[r-1].end===a.end+1&&t[r-1].marker===a.marker&&t[r-1].token===a.token-1&&t[a.end+1].token===i.token+1,c=String.fromCharCode(a.marker),h=e.tokens[a.token];h.type=l?"strong_open":"em_open",h.tag=l?"strong":"em",h.nesting=1,h.markup=l?c+c:c,h.content="";const m=e.tokens[i.token];m.type=l?"strong_close":"em_close",m.tag=l?"strong":"em",m.nesting=-1,m.markup=l?c+c:c,m.content="",l&&(e.tokens[t[r-1].token].content="",e.tokens[t[a.end+1].token].content="",r--)}}function db(e){const t=e.tokens_meta,n=e.tokens_meta.length;E4(e,e.delimiters);for(let r=0;r<n;r++)t[r]&&t[r].delimiters&&E4(e,t[r].delimiters)}const A3={tokenize:mb,postProcess:db};function pb(e,t){let n,r,a,i,l="",c="",h=e.pos,m=!0;if(e.src.charCodeAt(e.pos)!==91)return!1;const p=e.pos,$=e.posMax,_=e.pos+1,A=e.md.helpers.parseLinkLabel(e,e.pos,!0);if(A<0)return!1;let C=A+1;if(C<$&&e.src.charCodeAt(C)===40){for(m=!1,C++;C<$&&(n=e.src.charCodeAt(C),!(!y0(n)&&n!==10));C++);if(C>=$)return!1;if(h=C,a=e.md.helpers.parseLinkDestination(e.src,C,e.posMax),a.ok){for(l=e.md.normalizeLink(a.str),e.md.validateLink(l)?C=a.pos:l="",h=C;C<$&&(n=e.src.charCodeAt(C),!(!y0(n)&&n!==10));C++);if(a=e.md.helpers.parseLinkTitle(e.src,C,e.posMax),C<$&&h!==C&&a.ok)for(c=a.str,C=a.pos;C<$&&(n=e.src.charCodeAt(C),!(!y0(n)&&n!==10));C++);}(C>=$||e.src.charCodeAt(C)!==41)&&(m=!0),C++}if(m){if(typeof e.env.references>"u")return!1;if(C<$&&e.src.charCodeAt(C)===91?(h=C+1,C=e.md.helpers.parseLinkLabel(e,C),C>=0?r=e.src.slice(h,C++):C=A+1):C=A+1,r||(r=e.src.slice(_,A)),i=e.env.references[bu(r)],!i)return e.pos=p,!1;l=i.href,c=i.title}if(!t){e.pos=_,e.posMax=A;const F=e.push("link_open","a",1),H=[["href",l]];F.attrs=H,c&&H.push(["title",c]),e.linkLevel++,e.md.inline.tokenize(e),e.linkLevel--,e.push("link_close","a",-1)}return e.pos=C,e.posMax=$,!0}function bb(e,t){let n,r,a,i,l,c,h,m,p="";const $=e.pos,_=e.posMax;if(e.src.charCodeAt(e.pos)!==33||e.src.charCodeAt(e.pos+1)!==91)return!1;const A=e.pos+2,C=e.md.helpers.parseLinkLabel(e,e.pos+1,!1);if(C<0)return!1;if(i=C+1,i<_&&e.src.charCodeAt(i)===40){for(i++;i<_&&(n=e.src.charCodeAt(i),!(!y0(n)&&n!==10));i++);if(i>=_)return!1;for(m=i,c=e.md.helpers.parseLinkDestination(e.src,i,e.posMax),c.ok&&(p=e.md.normalizeLink(c.str),e.md.validateLink(p)?i=c.pos:p=""),m=i;i<_&&(n=e.src.charCodeAt(i),!(!y0(n)&&n!==10));i++);if(c=e.md.helpers.parseLinkTitle(e.src,i,e.posMax),i<_&&m!==i&&c.ok)for(h=c.str,i=c.pos;i<_&&(n=e.src.charCodeAt(i),!(!y0(n)&&n!==10));i++);else h="";if(i>=_||e.src.charCodeAt(i)!==41)return e.pos=$,!1;i++}else{if(typeof e.env.references>"u")return!1;if(i<_&&e.src.charCodeAt(i)===91?(m=i+1,i=e.md.helpers.parseLinkLabel(e,i),i>=0?a=e.src.slice(m,i++):i=C+1):i=C+1,a||(a=e.src.slice(A,C)),l=e.env.references[bu(a)],!l)return e.pos=$,!1;p=l.href,h=l.title}if(!t){r=e.src.slice(A,C);const F=[];e.md.inline.parse(r,e.md,e.env,F);const H=e.push("image","img",0),G=[["src",p],["alt",""]];H.attrs=G,H.children=F,H.content=r,h&&G.push(["title",h])}return e.pos=i,e.posMax=_,!0}const gb=/^([a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*)$/,$b=/^([a-zA-Z][a-zA-Z0-9+.-]{1,31}):([^<>\x00-\x20]*)$/;function xb(e,t){let n=e.pos;if(e.src.charCodeAt(n)!==60)return!1;const r=e.pos,a=e.posMax;for(;;){if(++n>=a)return!1;const l=e.src.charCodeAt(n);if(l===60)return!1;if(l===62)break}const i=e.src.slice(r+1,n);if($b.test(i)){const l=e.md.normalizeLink(i);if(!e.md.validateLink(l))return!1;if(!t){const c=e.push("link_open","a",1);c.attrs=[["href",l]],c.markup="autolink",c.info="auto";const h=e.push("text","",0);h.content=e.md.normalizeLinkText(i);const m=e.push("link_close","a",-1);m.markup="autolink",m.info="auto"}return e.pos+=i.length+2,!0}if(gb.test(i)){const l=e.md.normalizeLink("mailto:"+i);if(!e.md.validateLink(l))return!1;if(!t){const c=e.push("link_open","a",1);c.attrs=[["href",l]],c.markup="autolink",c.info="auto";const h=e.push("text","",0);h.content=e.md.normalizeLinkText(i);const m=e.push("link_close","a",-1);m.markup="autolink",m.info="auto"}return e.pos+=i.length+2,!0}return!1}function yb(e){return/^<a[>\s]/i.test(e)}function vb(e){return/^<\/a\s*>/i.test(e)}function T3(e){const t=e|32;return t>=97&&t<=122}function _b(e,t){const n=e.src;let r,a;if(n.startsWith("<!--",t)){if(n.startsWith(">",t+4))return t+5;if(n.startsWith("->",t+4))return t+6;r=t+4,a="-->"}else if(n.startsWith("<![CDATA[",t))r=t+9,a="]]>";else if(n.charCodeAt(t+1)===63)r=t+2,a="?>";else if(T3(n.charCodeAt(t+2)))r=t+3,a=">";else return-1;if(e.skipHtmlSpecial)return-1;const i=n.indexOf(a,r);return i<0?(e.skipHtmlSpecial=!0,-1):i+a.length}function wb(e,t){if(!e.md.options.html)return!1;const n=e.posMax,r=e.pos;if(e.src.charCodeAt(r)!==60||r+2>=n)return!1;let a;const i=e.src.charCodeAt(r+1);if(i===33||i===63)a=_b(e,r);else if(i===47||T3(i)){const l=e.src.slice(r).match(k3);a=l?r+l[0].length:-1}else return!1;if(a<0)return!1;if(!t){const l=e.push("html_inline","",0);l.content=e.src.slice(r,a),yb(l.content)&&e.linkLevel++,vb(l.content)&&e.linkLevel--}return e.pos=a,!0}const kb=/^&#((?:x[a-f0-9]{1,6}|[0-9]{1,7}));/i,Sb=/^&([a-z][a-z0-9]{1,31});/i;function Ab(e,t){const n=e.pos,r=e.posMax;if(e.src.charCodeAt(n)!==38||n+1>=r)return!1;if(e.src.charCodeAt(n+1)===35){const i=e.src.slice(n).match(kb);if(i){if(!t){const l=i[1][0].toLowerCase()==="x"?parseInt(i[1].slice(1),16):parseInt(i[1],10),c=e.push("text_special","",0);c.content=$l(l)?pi(l):pi(65533),c.markup=i[0],c.info="entity"}return e.pos+=i[0].length,!0}}else{const i=e.src.slice(n).match(Sb);if(i){const l=Vp(i[0]);if(l!==i[0]){if(!t){const c=e.push("text_special","",0);c.content=l,c.markup=i[0],c.info="entity"}return e.pos+=i[0].length,!0}}}return!1}function N4(e){const t={},n=e.length;if(!n)return;let r=0,a=-2;const i=[];for(let l=0;l<n;l++){const c=e[l];if(i.push(0),(e[r].marker!==c.marker||a!==c.token-1)&&(r=l),a=c.token,c.length=c.length||0,!c.close)continue;t.hasOwnProperty(c.marker)||(t[c.marker]=[-1,-1,-1,-1,-1,-1]);const h=t[c.marker][(c.open?3:0)+c.length%3];let m=r-i[r]-1,p=m;for(;m>h;m-=i[m]+1){const $=e[m];if($.marker===c.marker&&$.open&&$.end<0){let _=!1;if(($.close||c.open)&&($.length+c.length)%3===0&&($.length%3!==0||c.length%3!==0)&&(_=!0),!_){const A=m>0&&!e[m-1].open?i[m-1]+1:0;i[l]=l-m+A,i[m]=A,c.open=!1,$.end=l,$.close=!1,p=-1,a=-2;break}}}p!==-1&&(t[c.marker][(c.open?3:0)+(c.length||0)%3]=p)}}function Tb(e){const t=e.tokens_meta,n=e.tokens_meta.length;N4(e.delimiters);for(let r=0;r<n;r++)t[r]&&t[r].delimiters&&N4(t[r].delimiters)}function Cb(e){let t,n,r=0;const a=e.tokens,i=e.tokens.length;for(t=n=0;t<i;t++)a[t].nesting<0&&r--,a[t].level=r,a[t].nesting>0&&r++,a[t].type==="text"&&t+1<i&&a[t+1].type==="text"?a[t+1].content=a[t].content+a[t+1].content:(t!==n&&(a[n]=a[t]),n++);t!==n&&(a.length=n)}const V1=[["text",ab],["linkify",ub],["newline",ob],["escape",lb],["backticks",cb],["strikethrough",S3.tokenize],["emphasis",A3.tokenize],["link",pb],["image",bb],["autolink",xb],["html_inline",wb],["entity",Ab]],W1=[["balance_pairs",Tb],["strikethrough",S3.postProcess],["emphasis",A3.postProcess],["fragments_join",Cb]];function Di(){this.ruler=new Ft;for(let e=0;e<V1.length;e++)this.ruler.push(V1[e][0],V1[e][1]);this.ruler2=new Ft;for(let e=0;e<W1.length;e++)this.ruler2.push(W1[e][0],W1[e][1])}Di.prototype.skipToken=function(e){const t=e.pos,n=this.ruler.getRules(""),r=n.length,a=e.md.options.maxNesting,i=e.cache;if(typeof i[t]<"u"){e.pos=i[t];return}let l=!1;if(e.level<a){for(let c=0;c<r;c++)if(e.level++,l=n[c](e,!0),e.level--,l){if(t>=e.pos)throw new Error("inline rule didn't increment state.pos");break}}else e.pos=e.posMax;l||e.pos++,i[t]=e.pos};Di.prototype.tokenize=function(e){const t=this.ruler.getRules(""),n=t.length,r=e.posMax,a=e.md.options.maxNesting;for(;e.pos<r;){const i=e.pos;let l=!1;if(e.level<a){for(let c=0;c<n;c++)if(l=t[c](e,!1),l){if(i>=e.pos)throw new Error("inline rule didn't increment state.pos");break}}if(l){if(e.pos>=r)break;continue}e.pending+=e.src[e.pos++]}e.pending&&e.pushPending()};Di.prototype.parse=function(e,t,n,r){const a=new this.State(e,t,n,r);this.tokenize(a);const i=this.ruler2.getRules(""),l=i.length;for(let c=0;c<l;c++)i[c](a)};Di.prototype.State=Ci;function Db(e){const t={};e=e||{},t.src_Any=d3.source,t.src_Cc=p3.source,t.src_Z=g3.source,t.src_P=bl.source,t.src_ZPCc=[t.src_Z,t.src_P,t.src_Cc].join("|"),t.src_ZCc=[t.src_Z,t.src_Cc].join("|");const n="[><｜]";return t.src_pseudo_letter=`(?:(?!${n}|${t.src_ZPCc})${t.src_Any})`,t.src_ip4="(?:(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\\.){3}(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)",t.src_auth=`(?:(?:(?!${t.src_ZCc}|[@/\\[\\]()]).){1,50}@)?`,t.src_port="(?::(?:6(?:[0-4]\\d{3}|5(?:[0-4]\\d{2}|5(?:[0-2]\\d|3[0-5])))|[1-5]?\\d{1,4}))?",t.src_host_terminator=`(?=$|${n}|${t.src_ZPCc})(?!${e["---"]?"-(?!--)|":"-|"}_|:\\d|\\.-|\\.(?!$|${t.src_ZPCc}))`,t.src_path=`(?:[/?#](?:(?!${t.src_ZCc}|${n}|[()[\\]{}.,"'?!\\-;]).|\\[(?:(?!${t.src_ZCc}|\\]).)*\\]|\\((?:(?!${t.src_ZCc}|[)]).)*\\)|\\{(?:(?!${t.src_ZCc}|[}]).)*\\}|\\"(?:(?!${t.src_ZCc}|["]).)+\\"|\\'(?:(?!${t.src_ZCc}|[']).)+\\'|\\'(?=${t.src_pseudo_letter}|[-])|\\.{2,}[a-zA-Z0-9%/&]|\\.(?!${t.src_ZCc}|[.]|$)|`+(e["---"]?"\\-(?!--(?:[^-]|$))(?:-*)|":"\\-+|")+`,(?!${t.src_ZCc}|$)|;(?!${t.src_ZCc}|$)|\\!+(?!${t.src_ZCc}|[!]|$)|\\?(?!${t.src_ZCc}|[?]|$))+|\\/)?`,t.src_email_name='[\\-;:&=\\+\\$,\\.a-zA-Z0-9_][\\-;:&=\\+\\$,\\"\\.a-zA-Z0-9_]{0,63}',t.src_xn="xn--[a-z0-9\\-]{1,59}",t.src_domain_root="(?:"+t.src_xn+`|${t.src_pseudo_letter}{1,63})`,t.src_domain="(?:"+t.src_xn+`|(?:${t.src_pseudo_letter})|(?:${t.src_pseudo_letter}(?:-|${t.src_pseudo_letter}){0,61}${t.src_pseudo_letter}))`,t.src_host=`(?:(?:(?:(?:${t.src_domain})\\.)*${t.src_domain}))`,t.tpl_host_fuzzy="(?:"+t.src_ip4+`|(?:(?:(?:${t.src_domain})\\.)+(?:%TLDS%)))`,t.tpl_host_no_ip_fuzzy=`(?:(?:(?:${t.src_domain})\\.)+(?:%TLDS%))`,t.src_host_strict=t.src_host+t.src_host_terminator,t.tpl_host_fuzzy_strict=t.tpl_host_fuzzy+t.src_host_terminator,t.src_host_port_strict=t.src_host+t.src_port+t.src_host_terminator,t.tpl_host_port_fuzzy_strict=t.tpl_host_fuzzy+t.src_port+t.src_host_terminator,t.tpl_host_port_no_ip_fuzzy_strict=t.tpl_host_no_ip_fuzzy+t.src_port+t.src_host_terminator,t.tpl_host_fuzzy_test=`localhost|www\\.|\\.\\d{1,3}\\.|(?:\\.(?:%TLDS%)(?:${t.src_ZPCc}|>|$))`,t.tpl_email_fuzzy=`(^|${n}|"|\\(|${t.src_ZCc})(${t.src_email_name}@${t.tpl_host_fuzzy_strict})`,t.tpl_link_fuzzy=`(^|(?![.:/\\-_@])(?:[$+<=>^\`|｜]|${t.src_ZPCc}))((?![$+<=>^\`|｜])${t.tpl_host_port_fuzzy_strict}${t.src_path})`,t.tpl_link_no_ip_fuzzy=`(^|(?![.:/\\-_@])(?:[$+<=>^\`|｜]|${t.src_ZPCc}))((?![$+<=>^\`|｜])${t.tpl_host_port_no_ip_fuzzy_strict}${t.src_path})`,t}function Mo(e){return Array.prototype.slice.call(arguments,1).forEach(function(n){n&&Object.keys(n).forEach(function(r){e[r]=n[r]})}),e}function xu(e){return Object.prototype.toString.call(e)}function Mb(e){return xu(e)==="[object String]"}function zb(e){return xu(e)==="[object Object]"}function Eb(e){return xu(e)==="[object RegExp]"}function B4(e){return xu(e)==="[object Function]"}function Nb(e){return e.replace(/[.?*+^$[\]\\(){}|-]/g,"\\$&")}const C3={fuzzyLink:!0,fuzzyEmail:!0,fuzzyIP:!1};function Bb(e){return Object.keys(e||{}).reduce(function(t,n){return t||C3.hasOwnProperty(n)},!1)}const qb={"http:":{validate:function(e,t,n){const r=e.slice(t);return n.re.http||(n.re.http=new RegExp(`^\\/\\/${n.re.src_auth}${n.re.src_host_port_strict}${n.re.src_path}`,"i")),n.re.http.test(r)?r.match(n.re.http)[0].length:0}},"https:":"http:","ftp:":"http:","//":{validate:function(e,t,n){const r=e.slice(t);return n.re.no_http||(n.re.no_http=new RegExp("^"+n.re.src_auth+`(?:localhost|(?:(?:${n.re.src_domain})\\.)+${n.re.src_domain_root})`+n.re.src_port+n.re.src_host_terminator+n.re.src_path,"i")),n.re.no_http.test(r)?t>=3&&e[t-3]===":"||t>=3&&e[t-3]==="/"?0:r.match(n.re.no_http)[0].length:0}},"mailto:":{validate:function(e,t,n){const r=e.slice(t);return n.re.mailto||(n.re.mailto=new RegExp(`^${n.re.src_email_name}@${n.re.src_host_strict}`,"i")),n.re.mailto.test(r)?r.match(n.re.mailto)[0].length:0}}},Fb="a[cdefgilmnoqrstuwxz]|b[abdefghijmnorstvwyz]|c[acdfghiklmnoruvwxyz]|d[ejkmoz]|e[cegrstu]|f[ijkmor]|g[abdefghilmnpqrstuwy]|h[kmnrtu]|i[delmnoqrst]|j[emop]|k[eghimnprwyz]|l[abcikrstuvy]|m[acdeghklmnopqrstuvwxyz]|n[acefgilopruz]|om|p[aefghklmnrstwy]|qa|r[eosuw]|s[abcdeghijklmnortuvxyz]|t[cdfghjklmnortvwz]|u[agksyz]|v[aceginu]|w[fs]|y[et]|z[amw]",Rb="biz|com|edu|gov|net|org|pro|web|xxx|aero|asia|coop|info|museum|name|shop|рф".split("|");function Lb(e){return function(t,n){const r=t.slice(n);return e.test(r)?r.match(e)[0].length:0}}function q4(){return function(e,t){t.normalize(e)}}function Os(e){const t=e.re=Db(e.__opts__),n=e.__tlds__.slice();e.onCompile(),e.__tlds_replaced__||n.push(Fb),n.push(t.src_xn),t.src_tlds=n.join("|");function r(c){return c.replace("%TLDS%",t.src_tlds)}t.email_fuzzy=RegExp(r(t.tpl_email_fuzzy),"i"),t.email_fuzzy_global=RegExp(r(t.tpl_email_fuzzy),"ig"),t.link_fuzzy=RegExp(r(t.tpl_link_fuzzy),"i"),t.link_fuzzy_global=RegExp(r(t.tpl_link_fuzzy),"ig"),t.link_no_ip_fuzzy=RegExp(r(t.tpl_link_no_ip_fuzzy),"i"),t.link_no_ip_fuzzy_global=RegExp(r(t.tpl_link_no_ip_fuzzy),"ig"),t.host_fuzzy_test=RegExp(r(t.tpl_host_fuzzy_test),"i");const a=[];e.__compiled__={};function i(c,h){throw new Error(`(LinkifyIt) Invalid schema "${c}": ${h}`)}Object.keys(e.__schemas__).forEach(function(c){const h=e.__schemas__[c];if(h===null)return;const m={validate:null,link:null};if(e.__compiled__[c]=m,zb(h)){Eb(h.validate)?m.validate=Lb(h.validate):B4(h.validate)?m.validate=h.validate:i(c,h),B4(h.normalize)?m.normalize=h.normalize:h.normalize?i(c,h):m.normalize=q4();return}if(Mb(h)){a.push(c);return}i(c,h)}),a.forEach(function(c){e.__compiled__[e.__schemas__[c]]&&(e.__compiled__[c].validate=e.__compiled__[e.__schemas__[c]].validate,e.__compiled__[c].normalize=e.__compiled__[e.__schemas__[c]].normalize)}),e.__compiled__[""]={validate:null,normalize:q4()};const l=Object.keys(e.__compiled__).filter(function(c){return c.length>0&&e.__compiled__[c]}).map(Nb).join("|");e.re.schema_test=RegExp(`(^|(?!_)(?:[><｜]|${t.src_ZPCc}))(${l})`,"i"),e.re.schema_search=RegExp(`(^|(?!_)(?:[><｜]|${t.src_ZPCc}))(${l})`,"ig"),e.re.schema_at_start=RegExp(`^${e.re.schema_search.source}`,"i"),e.re.pretest=RegExp(`(${e.re.schema_test.source})|(${e.re.host_fuzzy_test.source})|@`,"i")}function D3(e,t,n,r){const a=e.slice(n,r);this.schema=t.toLowerCase(),this.index=n,this.lastIndex=r,this.raw=a,this.text=a,this.url=a}function Ut(e,t){if(!(this instanceof Ut))return new Ut(e,t);t||Bb(e)&&(t=e,e={}),this.__opts__=Mo({},C3,t),this.__schemas__=Mo({},qb,e),this.__compiled__={},this.__tlds__=Rb,this.__tlds_replaced__=!1,this.re={},Os(this)}Ut.prototype.add=function(t,n){return this.__schemas__[t]=n,Os(this),this};Ut.prototype.set=function(t){return this.__opts__=Mo(this.__opts__,t),this};Ut.prototype.test=function(t){if(!t.length)return!1;let n,r;if(this.re.schema_test.test(t)){for(r=this.re.schema_search,r.lastIndex=0;(n=r.exec(t))!==null;)if(this.testSchemaAt(t,n[2],r.lastIndex))return!0}return!!(this.__opts__.fuzzyLink&&this.__compiled__["http:"]&&t.search(this.re.host_fuzzy_test)>=0&&t.match(this.__opts__.fuzzyIP?this.re.link_fuzzy:this.re.link_no_ip_fuzzy)!==null||this.__opts__.fuzzyEmail&&this.__compiled__["mailto:"]&&t.indexOf("@")>=0&&t.match(this.re.email_fuzzy)!==null)};Ut.prototype.pretest=function(t){return this.re.pretest.test(t)};Ut.prototype.testSchemaAt=function(t,n,r){return this.__compiled__[n.toLowerCase()]?this.__compiled__[n.toLowerCase()].validate(t,r,this):0};Ut.prototype.match=function(t){const n=[],r=[],a=[],i=[];let l,c,h;function m(_,A){return _?A?_.index!==A.index?_.index<A.index?_:A:_.lastIndex>=A.lastIndex?_:A:_:A}if(!t.length)return null;if(this.re.schema_test.test(t))for(h=this.re.schema_search,h.lastIndex=0;(l=h.exec(t))!==null;)c=this.testSchemaAt(t,l[2],h.lastIndex),c&&r.push({schema:l[2],index:l.index+l[1].length,lastIndex:l.index+l[0].length+c});if(this.__opts__.fuzzyLink&&this.__compiled__["http:"])for(h=this.__opts__.fuzzyIP?this.re.link_fuzzy_global:this.re.link_no_ip_fuzzy_global,h.lastIndex=0;(l=h.exec(t))!==null;)a.push({schema:"",index:l.index+l[1].length,lastIndex:l.index+l[0].length});if(this.__opts__.fuzzyEmail&&this.__compiled__["mailto:"])for(h=this.re.email_fuzzy_global,h.lastIndex=0;(l=h.exec(t))!==null;)i.push({schema:"mailto:",index:l.index+l[1].length,lastIndex:l.index+l[0].length});const p=[0,0,0];let $=0;for(;;){const _=[r[p[0]],i[p[1]],a[p[2]]],A=m(m(_[0],_[1]),_[2]);if(!A)break;if(A===_[0]?p[0]++:A===_[1]?p[1]++:p[2]++,A.index<$)continue;const C=new D3(t,A.schema,A.index,A.lastIndex);this.__compiled__[C.schema].normalize(C,this),n.push(C),$=A.lastIndex}return n.length?n:null};Ut.prototype.matchAtStart=function(t){if(!t.length)return null;const n=this.re.schema_at_start.exec(t);if(!n)return null;const r=this.testSchemaAt(t,n[2],n[0].length);if(!r)return null;const a=new D3(t,n[2],n.index+n[1].length,n.index+n[0].length+r);return this.__compiled__[a.schema].normalize(a,this),a};Ut.prototype.tlds=function(t,n){return t=Array.isArray(t)?t:[t],n?(this.__tlds__=this.__tlds__.concat(t).sort().filter(function(r,a,i){return r!==i[a-1]}).reverse(),Os(this),this):(this.__tlds__=t.slice(),this.__tlds_replaced__=!0,Os(this),this)};Ut.prototype.normalize=function(t){t.schema||(t.url=`http://${t.url}`),t.schema==="mailto:"&&!/^mailto:/i.test(t.url)&&(t.url=`mailto:${t.url}`)};Ut.prototype.onCompile=function(){};const pa=2147483647,Cn=36,vl=1,xi=26,Ib=38,Pb=700,M3=72,z3=128,E3="-",Ob=/^xn--/,Hb=/[^\0-\x7F]/,jb=/[\x2E\u3002\uFF0E\uFF61]/g,Gb={overflow:"Overflow: input needs wider integers to process","not-basic":"Illegal input >= 0x80 (not a basic code point)","invalid-input":"Invalid input"},U1=Cn-vl,Dn=Math.floor,K1=String.fromCharCode;function xr(e){throw new RangeError(Gb[e])}function Vb(e,t){const n=[];let r=e.length;for(;r--;)n[r]=t(e[r]);return n}function N3(e,t){const n=e.split("@");let r="";n.length>1&&(r=n[0]+"@",e=n[1]),e=e.replace(jb,".");const a=e.split("."),i=Vb(a,t).join(".");return r+i}function B3(e){const t=[];let n=0;const r=e.length;for(;n<r;){const a=e.charCodeAt(n++);if(a>=55296&&a<=56319&&n<r){const i=e.charCodeAt(n++);(i&64512)==56320?t.push(((a&1023)<<10)+(i&1023)+65536):(t.push(a),n--)}else t.push(a)}return t}const Wb=e=>String.fromCodePoint(...e),Ub=function(e){return e>=48&&e<58?26+(e-48):e>=65&&e<91?e-65:e>=97&&e<123?e-97:Cn},F4=function(e,t){return e+22+75*(e<26)-((t!=0)<<5)},q3=function(e,t,n){let r=0;for(e=n?Dn(e/Pb):e>>1,e+=Dn(e/t);e>U1*xi>>1;r+=Cn)e=Dn(e/U1);return Dn(r+(U1+1)*e/(e+Ib))},F3=function(e){const t=[],n=e.length;let r=0,a=z3,i=M3,l=e.lastIndexOf(E3);l<0&&(l=0);for(let c=0;c<l;++c)e.charCodeAt(c)>=128&&xr("not-basic"),t.push(e.charCodeAt(c));for(let c=l>0?l+1:0;c<n;){const h=r;for(let p=1,$=Cn;;$+=Cn){c>=n&&xr("invalid-input");const _=Ub(e.charCodeAt(c++));_>=Cn&&xr("invalid-input"),_>Dn((pa-r)/p)&&xr("overflow"),r+=_*p;const A=$<=i?vl:$>=i+xi?xi:$-i;if(_<A)break;const C=Cn-A;p>Dn(pa/C)&&xr("overflow"),p*=C}const m=t.length+1;i=q3(r-h,m,h==0),Dn(r/m)>pa-a&&xr("overflow"),a+=Dn(r/m),r%=m,t.splice(r++,0,a)}return String.fromCodePoint(...t)},R3=function(e){const t=[];e=B3(e);const n=e.length;let r=z3,a=0,i=M3;for(const h of e)h<128&&t.push(K1(h));const l=t.length;let c=l;for(l&&t.push(E3);c<n;){let h=pa;for(const p of e)p>=r&&p<h&&(h=p);const m=c+1;h-r>Dn((pa-a)/m)&&xr("overflow"),a+=(h-r)*m,r=h;for(const p of e)if(p<r&&++a>pa&&xr("overflow"),p===r){let $=a;for(let _=Cn;;_+=Cn){const A=_<=i?vl:_>=i+xi?xi:_-i;if($<A)break;const C=$-A,F=Cn-A;t.push(K1(F4(A+C%F,0))),$=Dn(C/F)}t.push(K1(F4($,0))),i=q3(a,m,c===l),a=0,++c}++a,++r}return t.join("")},Kb=function(e){return N3(e,function(t){return Ob.test(t)?F3(t.slice(4).toLowerCase()):t})},Xb=function(e){return N3(e,function(t){return Hb.test(t)?"xn--"+R3(t):t})},L3={version:"2.3.1",ucs2:{decode:B3,encode:Wb},decode:F3,encode:R3,toASCII:Xb,toUnicode:Kb},Yb={options:{html:!1,xhtmlOut:!1,breaks:!1,langPrefix:"language-",linkify:!1,typographer:!1,quotes:"“”‘’",highlight:null,maxNesting:100},components:{core:{},block:{},inline:{}}},Zb={options:{html:!1,xhtmlOut:!1,breaks:!1,langPrefix:"language-",linkify:!1,typographer:!1,quotes:"“”‘’",highlight:null,maxNesting:20},components:{core:{rules:["normalize","block","inline","text_join"]},block:{rules:["paragraph"]},inline:{rules:["text"],rules2:["balance_pairs","fragments_join"]}}},Jb={options:{html:!0,xhtmlOut:!0,breaks:!1,langPrefix:"language-",linkify:!1,typographer:!1,quotes:"“”‘’",highlight:null,maxNesting:20},components:{core:{rules:["normalize","block","inline","text_join"]},block:{rules:["blockquote","code","fence","heading","hr","html_block","lheading","list","reference","paragraph"]},inline:{rules:["autolink","backticks","emphasis","entity","escape","html_inline","image","link","newline","text"],rules2:["balance_pairs","emphasis","fragments_join"]}}},Qb={default:Yb,zero:Zb,commonmark:Jb},eg=/^(vbscript|javascript|file|data):/,tg=/^data:image\/(gif|png|jpeg|webp);/;function ng(e){const t=e.trim().toLowerCase();return eg.test(t)?tg.test(t):!0}const I3=["http:","https:","mailto:"];function rg(e){const t=pl(e,!0);if(t.hostname&&(!t.protocol||I3.indexOf(t.protocol)>=0))try{t.hostname=L3.toASCII(t.hostname)}catch{}return Ti(dl(t))}function ag(e){const t=pl(e,!0);if(t.hostname&&(!t.protocol||I3.indexOf(t.protocol)>=0))try{t.hostname=L3.toUnicode(t.hostname)}catch{}return ya(dl(t),ya.defaultChars+"%")}function sn(e,t){if(!(this instanceof sn))return new sn(e,t);t||gl(e)||(t=e||{},e="default"),this.inline=new Di,this.block=new $u,this.core=new xl,this.renderer=new Ta,this.linkify=new Ut,this.validateLink=ng,this.normalizeLink=rg,this.normalizeLinkText=ag,this.utils=o9,this.helpers=pu({},f9),this.options={},this.configure(e),t&&this.set(t)}sn.prototype.set=function(e){return pu(this.options,e),this};sn.prototype.configure=function(e){const t=this;if(gl(e)){const n=e;if(e=Qb[n],!e)throw new Error('Wrong `markdown-it` preset "'+n+'", check name')}if(!e)throw new Error("Wrong `markdown-it` preset, can't be empty");return e.options&&t.set(e.options),e.components&&Object.keys(e.components).forEach(function(n){e.components[n].rules&&t[n].ruler.enableOnly(e.components[n].rules),e.components[n].rules2&&t[n].ruler2.enableOnly(e.components[n].rules2)}),this};sn.prototype.enable=function(e,t){let n=[];Array.isArray(e)||(e=[e]),["core","block","inline"].forEach(function(a){n=n.concat(this[a].ruler.enable(e,!0))},this),n=n.concat(this.inline.ruler2.enable(e,!0));const r=e.filter(function(a){return n.indexOf(a)<0});if(r.length&&!t)throw new Error("MarkdownIt. Failed to enable unknown rule(s): "+r);return this};sn.prototype.disable=function(e,t){let n=[];Array.isArray(e)||(e=[e]),["core","block","inline"].forEach(function(a){n=n.concat(this[a].ruler.disable(e,!0))},this),n=n.concat(this.inline.ruler2.disable(e,!0));const r=e.filter(function(a){return n.indexOf(a)<0});if(r.length&&!t)throw new Error("MarkdownIt. Failed to disable unknown rule(s): "+r);return this};sn.prototype.use=function(e){const t=[this].concat(Array.prototype.slice.call(arguments,1));return e.apply(e,t),this};sn.prototype.parse=function(e,t){if(typeof e!="string")throw new Error("Input data should be a String");const n=new this.core.State(e,this,t);return this.core.process(n),n.tokens};sn.prototype.render=function(e,t){return t=t||{},this.renderer.render(this.parse(e,t),this.options,t)};sn.prototype.parseInline=function(e,t){const n=new this.core.State(e,this,t);return n.inlineMode=!0,this.core.process(n),n.tokens};sn.prototype.renderInline=function(e,t){return t=t||{},this.renderer.render(this.parseInline(e,t),this.options,t)};function ig(e){return e&&e.__esModule&&Object.prototype.hasOwnProperty.call(e,"default")?e.default:e}var X1={exports:{}},Ts={exports:{}},sg=Ts.exports,R4;function ug(){return R4||(R4=1,(function(e,t){(function(r,a){e.exports=a()})(typeof self<"u"?self:sg,function(){return(function(){var n={};(function(){n.d=function(u,s){for(var o in s)n.o(s,o)&&!n.o(u,o)&&Object.defineProperty(u,o,{enumerable:!0,get:s[o]})}})(),(function(){n.o=function(u,s){return Object.prototype.hasOwnProperty.call(u,s)}})();var r={};n.d(r,{default:function(){return ud}});class a extends Error{constructor(s,o){let f="KaTeX parse error: "+s,d,v;const w=o&&o.loc;if(w&&w.start<=w.end){const T=w.lexer.input;d=w.start,v=w.end,d===T.length?f+=" at end of input: ":f+=" at position "+(d+1)+": ";const z=T.slice(d,v).replace(/[^]/g,"$&̲");let q;d>15?q="…"+T.slice(d-15,d):q=T.slice(0,d);let V;v+15<T.length?V=T.slice(v,v+15)+"…":V=T.slice(v),f+=q+z+V}super(f),this.name="ParseError",this.position=void 0,this.length=void 0,this.rawMessage=void 0,Object.setPrototypeOf(this,a.prototype),this.position=d,d!=null&&v!=null&&(this.length=v-d),this.rawMessage=s}}var i=a;const l=/([A-Z])/g,c=u=>u.replace(l,"-$1").toLowerCase(),h={"&":"&amp;",">":"&gt;","<":"&lt;",'"':"&quot;","'":"&#x27;"},m=/[&><"']/g,p=u=>String(u).replace(m,s=>h[s]),$=u=>u.type==="ordgroup"||u.type==="color"?u.body.length===1?$(u.body[0]):u:u.type==="font"?$(u.body):u,_=new Set(["mathord","textord","atom"]),A=u=>_.has($(u).type),C=u=>{const s=/^[\x00-\x20]*([^\\/#?]*?)(:|&#0*58|&#x0*3a|&colon)/i.exec(u);return s?s[2]!==":"||!/^[a-zA-Z][a-zA-Z0-9+\-.]*$/.test(s[1])?null:s[1].toLowerCase():"_relative"},F={displayMode:{type:"boolean",description:"Render math in display mode, which puts the math in display style (so \\int and \\sum are large, for example), and centers the math on the page on its own line.",cli:"-d, --display-mode"},output:{type:{enum:["htmlAndMathml","html","mathml"]},description:"Determines the markup language of the output.",cli:"-F, --format <type>"},leqno:{type:"boolean",description:"Render display math in leqno style (left-justified tags)."},fleqn:{type:"boolean",description:"Render display math flush left."},throwOnError:{type:"boolean",default:!0,cli:"-t, --no-throw-on-error",cliDescription:"Render errors (in the color given by --error-color) instead of throwing a ParseError exception when encountering an error."},errorColor:{type:"string",default:"#cc0000",cli:"-c, --error-color <color>",cliDescription:"A color string given in the format 'rgb' or 'rrggbb' (no #). This option determines the color of errors rendered by the -t option.",cliProcessor:u=>"#"+u},macros:{type:"object",cli:"-m, --macro <def>",cliDescription:"Define custom macro of the form '\\foo:expansion' (use multiple -m arguments for multiple macros).",cliDefault:[],cliProcessor:(u,s)=>(s.push(u),s)},minRuleThickness:{type:"number",description:"Specifies a minimum thickness, in ems, for fraction lines, `\\sqrt` top lines, `{array}` vertical lines, `\\hline`, `\\hdashline`, `\\underline`, `\\overline`, and the borders of `\\fbox`, `\\boxed`, and `\\fcolorbox`.",processor:u=>Math.max(0,u),cli:"--min-rule-thickness <size>",cliProcessor:parseFloat},colorIsTextColor:{type:"boolean",description:"Makes \\color behave like LaTeX's 2-argument \\textcolor, instead of LaTeX's one-argument \\color mode change.",cli:"-b, --color-is-text-color"},strict:{type:[{enum:["warn","ignore","error"]},"boolean","function"],description:"Turn on strict / LaTeX faithfulness mode, which throws an error if the input uses features that are not supported by LaTeX.",cli:"-S, --strict",cliDefault:!1},trust:{type:["boolean","function"],description:"Trust the input, enabling all HTML features such as \\url.",cli:"-T, --trust"},maxSize:{type:"number",default:1/0,description:"If non-zero, all user-specified sizes, e.g. in \\rule{500em}{500em}, will be capped to maxSize ems. Otherwise, elements and spaces can be arbitrarily large",processor:u=>Math.max(0,u),cli:"-s, --max-size <n>",cliProcessor:parseInt},maxExpand:{type:"number",default:1e3,description:"Limit the number of macro expansions to the specified number, to prevent e.g. infinite macro loops. If set to Infinity, the macro expander will try to fully expand as in LaTeX.",processor:u=>Math.max(0,u),cli:"-e, --max-expand <n>",cliProcessor:u=>u==="Infinity"?1/0:parseInt(u)},globalGroup:{type:"boolean",cli:!1}};function H(u){if(typeof u!="string")return u.enum[0];switch(u){case"boolean":return!1;case"string":return"";case"number":return 0;case"object":return{};default:throw new Error("Unexpected schema type; settings must declare an explicit default.")}}function G(u){if(u.default!==void 0)return u.default;const s=Array.isArray(u.type)?u.type[0]:u.type;return H(s)}function U(u,s,o,f){const d=o[s];u[s]=d!==void 0?f.processor?f.processor(d):d:G(f)}class K{constructor(s){s===void 0&&(s={}),this.displayMode=void 0,this.output=void 0,this.leqno=void 0,this.fleqn=void 0,this.throwOnError=void 0,this.errorColor=void 0,this.macros=void 0,this.minRuleThickness=void 0,this.colorIsTextColor=void 0,this.strict=void 0,this.trust=void 0,this.maxSize=void 0,this.maxExpand=void 0,this.globalGroup=void 0,s=s||{};for(const o of Object.keys(F)){const f=F[o];f&&U(this,o,s,f)}}reportNonstrict(s,o,f){let d=this.strict;if(typeof d=="function"&&(d=d(s,o,f)),!(!d||d==="ignore")){if(d===!0||d==="error")throw new i("LaTeX-incompatible input and strict mode is set to 'error': "+(o+" ["+s+"]"),f);d==="warn"?typeof console<"u"&&console.warn("LaTeX-incompatible input and strict mode is set to 'warn': "+(o+" ["+s+"]")):typeof console<"u"&&console.warn("LaTeX-incompatible input and strict mode is set to "+("unrecognized '"+d+"': "+o+" ["+s+"]"))}}useStrictBehavior(s,o,f){let d=this.strict;if(typeof d=="function")try{d=d(s,o,f)}catch{d="error"}return!d||d==="ignore"?!1:d===!0||d==="error"?!0:d==="warn"?(typeof console<"u"&&console.warn("LaTeX-incompatible input and strict mode is set to 'warn': "+(o+" ["+s+"]")),!1):(typeof console<"u"&&console.warn("LaTeX-incompatible input and strict mode is set to "+("unrecognized '"+d+"': "+o+" ["+s+"]")),!1)}isTrusted(s){if("url"in s&&s.url&&!s.protocol){const f=C(s.url);if(f==null)return!1;s.protocol=f}return!!(typeof this.trust=="function"?this.trust(s):this.trust)}}class W{constructor(s,o,f){this.id=void 0,this.size=void 0,this.cramped=void 0,this.id=s,this.size=o,this.cramped=f}sup(){return Le[e0[this.id]]}sub(){return Le[i0[this.id]]}fracNum(){return Le[Ze[this.id]]}fracDen(){return Le[Je[this.id]]}cramp(){return Le[Ye[this.id]]}text(){return Le[bt[this.id]]}isTight(){return this.size>=2}}const te=0,ee=1,oe=2,he=3,we=4,Ne=5,Pe=6,ie=7,Le=[new W(te,0,!1),new W(ee,0,!0),new W(oe,1,!1),new W(he,1,!0),new W(we,2,!1),new W(Ne,2,!0),new W(Pe,3,!1),new W(ie,3,!0)],e0=[we,Ne,we,Ne,Pe,ie,Pe,ie],i0=[Ne,Ne,Ne,Ne,ie,ie,ie,ie],Ze=[oe,he,we,Ne,Pe,ie,Pe,ie],Je=[he,he,Ne,Ne,ie,ie,ie,ie],Ye=[ee,ee,he,he,Ne,Ne,ie,ie],bt=[te,ee,oe,he,oe,he,oe,he];var ze={DISPLAY:Le[te],TEXT:Le[oe],SCRIPT:Le[we],SCRIPTSCRIPT:Le[Pe]};const D0=[{name:"latin",blocks:[[256,591],[768,879]]},{name:"cyrillic",blocks:[[1024,1279]]},{name:"armenian",blocks:[[1328,1423]]},{name:"brahmic",blocks:[[2304,4255]]},{name:"georgian",blocks:[[4256,4351]]},{name:"cjk",blocks:[[12288,12543],[19968,40879],[65280,65376]]},{name:"hangul",blocks:[[44032,55215]]}];function M0(u){for(let s=0;s<D0.length;s++){const o=D0[s];for(let f=0;f<o.blocks.length;f++){const d=o.blocks[f];if(u>=d[0]&&u<=d[1])return o.name}}return null}const z0=[];D0.forEach(u=>u.blocks.forEach(s=>z0.push(...s)));function gt(u){for(let s=0;s<z0.length;s+=2)if(u>=z0[s]&&u<=z0[s+1])return!0;return!1}const h0=u=>u+" "+u,L0=80,ne=function(u,s){return"M95,"+(622+u+s)+`
c-2.7,0,-7.17,-2.7,-13.5,-8c-5.8,-5.3,-9.5,-10,-9.5,-14
c0,-2,0.3,-3.3,1,-4c1.3,-2.7,23.83,-20.7,67.5,-54
c44.2,-33.3,65.8,-50.3,66.5,-51c1.3,-1.3,3,-2,5,-2c4.7,0,8.7,3.3,12,10
s173,378,173,378c0.7,0,35.3,-71,104,-213c68.7,-142,137.5,-285,206.5,-429
c69,-144,104.5,-217.7,106.5,-221
l`+u/2.075+" -"+u+`
c5.3,-9.3,12,-14,20,-14
H400000v`+(40+u)+`H845.2724
s-225.272,467,-225.272,467s-235,486,-235,486c-2.7,4.7,-9,7,-19,7
c-6,0,-10,-1,-12,-3s-194,-422,-194,-422s-65,47,-65,47z
M`+(834+u)+" "+s+"h400000v"+(40+u)+"h-400000z"},Me=function(u,s){return"M263,"+(601+u+s)+`c0.7,0,18,39.7,52,119
c34,79.3,68.167,158.7,102.5,238c34.3,79.3,51.8,119.3,52.5,120
c340,-704.7,510.7,-1060.3,512,-1067
l`+u/2.084+" -"+u+`
c4.7,-7.3,11,-11,19,-11
H40000v`+(40+u)+`H1012.3
s-271.3,567,-271.3,567c-38.7,80.7,-84,175,-136,283c-52,108,-89.167,185.3,-111.5,232
c-22.3,46.7,-33.8,70.3,-34.5,71c-4.7,4.7,-12.3,7,-23,7s-12,-1,-12,-1
s-109,-253,-109,-253c-72.7,-168,-109.3,-252,-110,-252c-10.7,8,-22,16.7,-34,26
c-22,17.3,-33.3,26,-34,26s-26,-26,-26,-26s76,-59,76,-59s76,-60,76,-60z
M`+(1001+u)+" "+s+"h400000v"+(40+u)+"h-400000z"},ve=function(u,s){return"M983 "+(10+u+s)+`
l`+u/3.13+" -"+u+`
c4,-6.7,10,-10,18,-10 H400000v`+(40+u)+`
H1013.1s-83.4,268,-264.1,840c-180.7,572,-277,876.3,-289,913c-4.7,4.7,-12.7,7,-24,7
s-12,0,-12,0c-1.3,-3.3,-3.7,-11.7,-7,-25c-35.3,-125.3,-106.7,-373.3,-214,-744
c-10,12,-21,25,-33,39s-32,39,-32,39c-6,-5.3,-15,-14,-27,-26s25,-30,25,-30
c26.7,-32.7,52,-63,76,-91s52,-60,52,-60s208,722,208,722
c56,-175.3,126.3,-397.3,211,-666c84.7,-268.7,153.8,-488.2,207.5,-658.5
c53.7,-170.3,84.5,-266.8,92.5,-289.5z
M`+(1001+u)+" "+s+"h400000v"+(40+u)+"h-400000z"},Be=function(u,s){return"M424,"+(2398+u+s)+`
c-1.3,-0.7,-38.5,-172,-111.5,-514c-73,-342,-109.8,-513.3,-110.5,-514
c0,-2,-10.7,14.3,-32,49c-4.7,7.3,-9.8,15.7,-15.5,25c-5.7,9.3,-9.8,16,-12.5,20
s-5,7,-5,7c-4,-3.3,-8.3,-7.7,-13,-13s-13,-13,-13,-13s76,-122,76,-122s77,-121,77,-121
s209,968,209,968c0,-2,84.7,-361.7,254,-1079c169.3,-717.3,254.7,-1077.7,256,-1081
l`+u/4.223+" -"+u+`c4,-6.7,10,-10,18,-10 H400000
v`+(40+u)+`H1014.6
s-87.3,378.7,-272.6,1166c-185.3,787.3,-279.3,1182.3,-282,1185
c-2,6,-10,9,-24,9
c-8,0,-12,-0.7,-12,-2z M`+(1001+u)+" "+s+`
h400000v`+(40+u)+"h-400000z"},E=function(u,s){return"M473,"+(2713+u+s)+`
c339.3,-1799.3,509.3,-2700,510,-2702 l`+u/5.298+" -"+u+`
c3.3,-7.3,9.3,-11,18,-11 H400000v`+(40+u)+`H1017.7
s-90.5,478,-276.2,1466c-185.7,988,-279.5,1483,-281.5,1485c-2,6,-10,9,-24,9
c-8,0,-12,-0.7,-12,-2c0,-1.3,-5.3,-32,-16,-92c-50.7,-293.3,-119.7,-693.3,-207,-1200
c0,-1.3,-5.3,8.7,-16,30c-10.7,21.3,-21.3,42.7,-32,64s-16,33,-16,33s-26,-26,-26,-26
s76,-153,76,-153s77,-151,77,-151c0.7,0.7,35.7,202,105,604c67.3,400.7,102,602.7,104,
606zM`+(1001+u)+" "+s+"h400000v"+(40+u)+"H1017.7z"},I=function(u){const s=u/2;return"M400000 "+u+" H0 L"+s+" 0 l65 45 L145 "+(u-80)+" H400000z"},j=function(u,s,o){const f=o-54-s-u;return"M702 "+(u+s)+"H400000"+(40+u)+`
H742v`+f+`l-4 4-4 4c-.667.7 -2 1.5-4 2.5s-4.167 1.833-6.5 2.5-5.5 1-9.5 1
h-12l-28-84c-16.667-52-96.667 -294.333-240-727l-212 -643 -85 170
c-4-3.333-8.333-7.667-13 -13l-13-13l77-155 77-156c66 199.333 139 419.667
219 661 l218 661zM702 `+s+"H400000v"+(40+u)+"H742z"},Y=function(u,s,o){s=1e3*s;let f="";switch(u){case"sqrtMain":f=ne(s,L0);break;case"sqrtSize1":f=Me(s,L0);break;case"sqrtSize2":f=ve(s,L0);break;case"sqrtSize3":f=Be(s,L0);break;case"sqrtSize4":f=E(s,L0);break;case"sqrtTall":f=j(s,L0,o)}return f},Q=function(u,s){switch(u){case"⎜":return h0("M291 0 H417 V"+s+" H291z");case"∣":return h0("M145 0 H188 V"+s+" H145z");case"∥":return h0("M145 0 H188 V"+s+" H145z")+h0("M367 0 H410 V"+s+" H367z");case"⎟":return h0("M457 0 H583 V"+s+" H457z");case"⎢":return h0("M319 0 H403 V"+s+" H319z");case"⎥":return h0("M263 0 H347 V"+s+" H263z");case"⎪":return h0("M384 0 H504 V"+s+" H384z");case"⏐":return h0("M312 0 H355 V"+s+" H312z");case"‖":return h0("M257 0 H300 V"+s+" H257z")+h0("M478 0 H521 V"+s+" H478z");default:return""}},ae={doubleleftarrow:`M262 157
l10-10c34-36 62.7-77 86-123 3.3-8 5-13.3 5-16 0-5.3-6.7-8-20-8-7.3
 0-12.2.5-14.5 1.5-2.3 1-4.8 4.5-7.5 10.5-49.3 97.3-121.7 169.3-217 216-28
 14-57.3 25-88 33-6.7 2-11 3.8-13 5.5-2 1.7-3 4.2-3 7.5s1 5.8 3 7.5
c2 1.7 6.3 3.5 13 5.5 68 17.3 128.2 47.8 180.5 91.5 52.3 43.7 93.8 96.2 124.5
 157.5 9.3 8 15.3 12.3 18 13h6c12-.7 18-4 18-10 0-2-1.7-7-5-15-23.3-46-52-87
-86-123l-10-10h399738v-40H218c328 0 0 0 0 0l-10-8c-26.7-20-65.7-43-117-69 2.7
-2 6-3.7 10-5 36.7-16 72.3-37.3 107-64l10-8h399782v-40z
m8 0v40h399730v-40zm0 194v40h399730v-40z`,doublerightarrow:`M399738 392l
-10 10c-34 36-62.7 77-86 123-3.3 8-5 13.3-5 16 0 5.3 6.7 8 20 8 7.3 0 12.2-.5
 14.5-1.5 2.3-1 4.8-4.5 7.5-10.5 49.3-97.3 121.7-169.3 217-216 28-14 57.3-25 88
-33 6.7-2 11-3.8 13-5.5 2-1.7 3-4.2 3-7.5s-1-5.8-3-7.5c-2-1.7-6.3-3.5-13-5.5-68
-17.3-128.2-47.8-180.5-91.5-52.3-43.7-93.8-96.2-124.5-157.5-9.3-8-15.3-12.3-18
-13h-6c-12 .7-18 4-18 10 0 2 1.7 7 5 15 23.3 46 52 87 86 123l10 10H0v40h399782
c-328 0 0 0 0 0l10 8c26.7 20 65.7 43 117 69-2.7 2-6 3.7-10 5-36.7 16-72.3 37.3
-107 64l-10 8H0v40zM0 157v40h399730v-40zm0 194v40h399730v-40z`,leftarrow:`M400000 241H110l3-3c68.7-52.7 113.7-120
 135-202 4-14.7 6-23 6-25 0-7.3-7-11-21-11-8 0-13.2.8-15.5 2.5-2.3 1.7-4.2 5.8
-5.5 12.5-1.3 4.7-2.7 10.3-4 17-12 48.7-34.8 92-68.5 130S65.3 228.3 18 247
c-10 4-16 7.7-18 11 0 8.7 6 14.3 18 17 47.3 18.7 87.8 47 121.5 85S196 441.3 208
 490c.7 2 1.3 5 2 9s1.2 6.7 1.5 8c.3 1.3 1 3.3 2 6s2.2 4.5 3.5 5.5c1.3 1 3.3
 1.8 6 2.5s6 1 10 1c14 0 21-3.7 21-11 0-2-2-10.3-6-25-20-79.3-65-146.7-135-202
 l-3-3h399890zM100 241v40h399900v-40z`,leftbrace:`M6 548l-6-6v-35l6-11c56-104 135.3-181.3 238-232 57.3-28.7 117
-45 179-50h399577v120H403c-43.3 7-81 15-113 26-100.7 33-179.7 91-237 174-2.7
 5-6 9-10 13-.7 1-7.3 1-20 1H6z`,leftbraceunder:`M0 6l6-6h17c12.688 0 19.313.3 20 1 4 4 7.313 8.3 10 13
 35.313 51.3 80.813 93.8 136.5 127.5 55.688 33.7 117.188 55.8 184.5 66.5.688
 0 2 .3 4 1 18.688 2.7 76 4.3 172 5h399450v120H429l-6-1c-124.688-8-235-61.7
-331-161C60.687 138.7 32.312 99.3 7 54L0 41V6z`,leftgroup:`M400000 80
H435C64 80 168.3 229.4 21 260c-5.9 1.2-18 0-18 0-2 0-3-1-3-3v-38C76 61 257 0
 435 0h399565z`,leftgroupunder:`M400000 262
H435C64 262 168.3 112.6 21 82c-5.9-1.2-18 0-18 0-2 0-3 1-3 3v38c76 158 257 219
 435 219h399565z`,leftharpoon:`M0 267c.7 5.3 3 10 7 14h399993v-40H93c3.3
-3.3 10.2-9.5 20.5-18.5s17.8-15.8 22.5-20.5c50.7-52 88-110.3 112-175 4-11.3 5
-18.3 3-21-1.3-4-7.3-6-18-6-8 0-13 .7-15 2s-4.7 6.7-8 16c-42 98.7-107.3 174.7
-196 228-6.7 4.7-10.7 8-12 10-1.3 2-2 5.7-2 11zm100-26v40h399900v-40z`,leftharpoonplus:`M0 267c.7 5.3 3 10 7 14h399993v-40H93c3.3-3.3 10.2-9.5
 20.5-18.5s17.8-15.8 22.5-20.5c50.7-52 88-110.3 112-175 4-11.3 5-18.3 3-21-1.3
-4-7.3-6-18-6-8 0-13 .7-15 2s-4.7 6.7-8 16c-42 98.7-107.3 174.7-196 228-6.7 4.7
-10.7 8-12 10-1.3 2-2 5.7-2 11zm100-26v40h399900v-40zM0 435v40h400000v-40z
m0 0v40h400000v-40z`,leftharpoondown:`M7 241c-4 4-6.333 8.667-7 14 0 5.333.667 9 2 11s5.333
 5.333 12 10c90.667 54 156 130 196 228 3.333 10.667 6.333 16.333 9 17 2 .667 5
 1 9 1h5c10.667 0 16.667-2 18-6 2-2.667 1-9.667-3-21-32-87.333-82.667-157.667
-152-211l-3-3h399907v-40zM93 281 H400000 v-40L7 241z`,leftharpoondownplus:`M7 435c-4 4-6.3 8.7-7 14 0 5.3.7 9 2 11s5.3 5.3 12
 10c90.7 54 156 130 196 228 3.3 10.7 6.3 16.3 9 17 2 .7 5 1 9 1h5c10.7 0 16.7
-2 18-6 2-2.7 1-9.7-3-21-32-87.3-82.7-157.7-152-211l-3-3h399907v-40H7zm93 0
v40h399900v-40zM0 241v40h399900v-40zm0 0v40h399900v-40z`,lefthook:`M400000 281 H103s-33-11.2-61-33.5S0 197.3 0 164s14.2-61.2 42.5
-83.5C70.8 58.2 104 47 142 47 c16.7 0 25 6.7 25 20 0 12-8.7 18.7-26 20-40 3.3
-68.7 15.7-86 37-10 12-15 25.3-15 40 0 22.7 9.8 40.7 29.5 54 19.7 13.3 43.5 21
 71.5 23h399859zM103 281v-40h399897v40z`,leftlinesegment:h0("M40 281 V428 H0 V94 H40 V241 H400000 v40z"),leftbracketunder:h0("M0 0 h120 V290 H399995 v120 H0z"),leftbracketover:h0("M0 440 h120 V150 H399995 v-120 H0z"),leftmapsto:h0("M40 281 V448H0V74H40V241H400000v40z"),leftToFrom:`M0 147h400000v40H0zm0 214c68 40 115.7 95.7 143 167h22c15.3 0 23
-.3 23-1 0-1.3-5.3-13.7-16-37-18-35.3-41.3-69-70-101l-7-8h399905v-40H95l7-8
c28.7-32 52-65.7 70-101 10.7-23.3 16-35.7 16-37 0-.7-7.7-1-23-1h-22C115.7 265.3
 68 321 0 361zm0-174v-40h399900v40zm100 154v40h399900v-40z`,longequal:h0("M0 50 h400000 v40H0z m0 194h40000v40H0z"),midbrace:`M200428 334
c-100.7-8.3-195.3-44-280-108-55.3-42-101.7-93-139-153l-9-14c-2.7 4-5.7 8.7-9 14
-53.3 86.7-123.7 153-211 199-66.7 36-137.3 56.3-212 62H0V214h199568c178.3-11.7
 311.7-78.3 403-201 6-8 9.7-12 11-12 .7-.7 6.7-1 18-1s17.3.3 18 1c1.3 0 5 4 11
 12 44.7 59.3 101.3 106.3 170 141s145.3 54.3 229 60h199572v120z`,midbraceunder:`M199572 214
c100.7 8.3 195.3 44 280 108 55.3 42 101.7 93 139 153l9 14c2.7-4 5.7-8.7 9-14
 53.3-86.7 123.7-153 211-199 66.7-36 137.3-56.3 212-62h199568v120H200432c-178.3
 11.7-311.7 78.3-403 201-6 8-9.7 12-11 12-.7.7-6.7 1-18 1s-17.3-.3-18-1c-1.3 0
-5-4-11-12-44.7-59.3-101.3-106.3-170-141s-145.3-54.3-229-60H0V214z`,oiintSize1:`M512.6 71.6c272.6 0 320.3 106.8 320.3 178.2 0 70.8-47.7 177.6
-320.3 177.6S193.1 320.6 193.1 249.8c0-71.4 46.9-178.2 319.5-178.2z
m368.1 178.2c0-86.4-60.9-215.4-368.1-215.4-306.4 0-367.3 129-367.3 215.4 0 85.8
60.9 214.8 367.3 214.8 307.2 0 368.1-129 368.1-214.8z`,oiintSize2:`M757.8 100.1c384.7 0 451.1 137.6 451.1 230 0 91.3-66.4 228.8
-451.1 228.8-386.3 0-452.7-137.5-452.7-228.8 0-92.4 66.4-230 452.7-230z
m502.4 230c0-111.2-82.4-277.2-502.4-277.2s-504 166-504 277.2
c0 110 84 276 504 276s502.4-166 502.4-276z`,oiiintSize1:`M681.4 71.6c408.9 0 480.5 106.8 480.5 178.2 0 70.8-71.6 177.6
-480.5 177.6S202.1 320.6 202.1 249.8c0-71.4 70.5-178.2 479.3-178.2z
m525.8 178.2c0-86.4-86.8-215.4-525.7-215.4-437.9 0-524.7 129-524.7 215.4 0
85.8 86.8 214.8 524.7 214.8 438.9 0 525.7-129 525.7-214.8z`,oiiintSize2:`M1021.2 53c603.6 0 707.8 165.8 707.8 277.2 0 110-104.2 275.8
-707.8 275.8-606 0-710.2-165.8-710.2-275.8C311 218.8 415.2 53 1021.2 53z
m770.4 277.1c0-131.2-126.4-327.6-770.5-327.6S248.4 198.9 248.4 330.1
c0 130 128.8 326.4 772.7 326.4s770.5-196.4 770.5-326.4z`,rightarrow:`M0 241v40h399891c-47.3 35.3-84 78-110 128
-16.7 32-27.7 63.7-33 95 0 1.3-.2 2.7-.5 4-.3 1.3-.5 2.3-.5 3 0 7.3 6.7 11 20
 11 8 0 13.2-.8 15.5-2.5 2.3-1.7 4.2-5.5 5.5-11.5 2-13.3 5.7-27 11-41 14.7-44.7
 39-84.5 73-119.5s73.7-60.2 119-75.5c6-2 9-5.7 9-11s-3-9-9-11c-45.3-15.3-85
-40.5-119-75.5s-58.3-74.8-73-119.5c-4.7-14-8.3-27.3-11-40-1.3-6.7-3.2-10.8-5.5
-12.5-2.3-1.7-7.5-2.5-15.5-2.5-14 0-21 3.7-21 11 0 2 2 10.3 6 25 20.7 83.3 67
 151.7 139 205zm0 0v40h399900v-40z`,rightbrace:`M400000 542l
-6 6h-17c-12.7 0-19.3-.3-20-1-4-4-7.3-8.3-10-13-35.3-51.3-80.8-93.8-136.5-127.5
s-117.2-55.8-184.5-66.5c-.7 0-2-.3-4-1-18.7-2.7-76-4.3-172-5H0V214h399571l6 1
c124.7 8 235 61.7 331 161 31.3 33.3 59.7 72.7 85 118l7 13v35z`,rightbraceunder:`M399994 0l6 6v35l-6 11c-56 104-135.3 181.3-238 232-57.3
 28.7-117 45-179 50H-300V214h399897c43.3-7 81-15 113-26 100.7-33 179.7-91 237
-174 2.7-5 6-9 10-13 .7-1 7.3-1 20-1h17z`,rightgroup:`M0 80h399565c371 0 266.7 149.4 414 180 5.9 1.2 18 0 18 0 2 0
 3-1 3-3v-38c-76-158-257-219-435-219H0z`,rightgroupunder:`M0 262h399565c371 0 266.7-149.4 414-180 5.9-1.2 18 0 18
 0 2 0 3 1 3 3v38c-76 158-257 219-435 219H0z`,rightharpoon:`M0 241v40h399993c4.7-4.7 7-9.3 7-14 0-9.3
-3.7-15.3-11-18-92.7-56.7-159-133.7-199-231-3.3-9.3-6-14.7-8-16-2-1.3-7-2-15-2
-10.7 0-16.7 2-18 6-2 2.7-1 9.7 3 21 15.3 42 36.7 81.8 64 119.5 27.3 37.7 58
 69.2 92 94.5zm0 0v40h399900v-40z`,rightharpoonplus:`M0 241v40h399993c4.7-4.7 7-9.3 7-14 0-9.3-3.7-15.3-11
-18-92.7-56.7-159-133.7-199-231-3.3-9.3-6-14.7-8-16-2-1.3-7-2-15-2-10.7 0-16.7
 2-18 6-2 2.7-1 9.7 3 21 15.3 42 36.7 81.8 64 119.5 27.3 37.7 58 69.2 92 94.5z
m0 0v40h399900v-40z m100 194v40h399900v-40zm0 0v40h399900v-40z`,rightharpoondown:`M399747 511c0 7.3 6.7 11 20 11 8 0 13-.8 15-2.5s4.7-6.8
 8-15.5c40-94 99.3-166.3 178-217 13.3-8 20.3-12.3 21-13 5.3-3.3 8.5-5.8 9.5
-7.5 1-1.7 1.5-5.2 1.5-10.5s-2.3-10.3-7-15H0v40h399908c-34 25.3-64.7 57-92 95
-27.3 38-48.7 77.7-64 119-3.3 8.7-5 14-5 16zM0 241v40h399900v-40z`,rightharpoondownplus:`M399747 705c0 7.3 6.7 11 20 11 8 0 13-.8
 15-2.5s4.7-6.8 8-15.5c40-94 99.3-166.3 178-217 13.3-8 20.3-12.3 21-13 5.3-3.3
 8.5-5.8 9.5-7.5 1-1.7 1.5-5.2 1.5-10.5s-2.3-10.3-7-15H0v40h399908c-34 25.3
-64.7 57-92 95-27.3 38-48.7 77.7-64 119-3.3 8.7-5 14-5 16zM0 435v40h399900v-40z
m0-194v40h400000v-40zm0 0v40h400000v-40z`,righthook:`M399859 241c-764 0 0 0 0 0 40-3.3 68.7-15.7 86-37 10-12 15-25.3
 15-40 0-22.7-9.8-40.7-29.5-54-19.7-13.3-43.5-21-71.5-23-17.3-1.3-26-8-26-20 0
-13.3 8.7-20 26-20 38 0 71 11.2 99 33.5 0 0 7 5.6 21 16.7 14 11.2 21 33.5 21
 66.8s-14 61.2-42 83.5c-28 22.3-61 33.5-99 33.5L0 241z M0 281v-40h399859v40z`,rightlinesegment:h0("M399960 241 V94 h40 V428 h-40 V281 H0 v-40z"),rightbracketunder:h0("M399995 0 h-120 V290 H0 v120 H400000z"),rightbracketover:h0("M399995 440 h-120 V150 H0 v-120 H399995z"),rightToFrom:`M400000 167c-70.7-42-118-97.7-142-167h-23c-15.3 0-23 .3-23
 1 0 1.3 5.3 13.7 16 37 18 35.3 41.3 69 70 101l7 8H0v40h399905l-7 8c-28.7 32
-52 65.7-70 101-10.7 23.3-16 35.7-16 37 0 .7 7.7 1 23 1h23c24-69.3 71.3-125 142
-167z M100 147v40h399900v-40zM0 341v40h399900v-40z`,twoheadleftarrow:`M0 167c68 40
 115.7 95.7 143 167h22c15.3 0 23-.3 23-1 0-1.3-5.3-13.7-16-37-18-35.3-41.3-69
-70-101l-7-8h125l9 7c50.7 39.3 85 86 103 140h46c0-4.7-6.3-18.7-19-42-18-35.3
-40-67.3-66-96l-9-9h399716v-40H284l9-9c26-28.7 48-60.7 66-96 12.7-23.333 19
-37.333 19-42h-46c-18 54-52.3 100.7-103 140l-9 7H95l7-8c28.7-32 52-65.7 70-101
 10.7-23.333 16-35.7 16-37 0-.7-7.7-1-23-1h-22C115.7 71.3 68 127 0 167z`,twoheadrightarrow:`M400000 167
c-68-40-115.7-95.7-143-167h-22c-15.3 0-23 .3-23 1 0 1.3 5.3 13.7 16 37 18 35.3
 41.3 69 70 101l7 8h-125l-9-7c-50.7-39.3-85-86-103-140h-46c0 4.7 6.3 18.7 19 42
 18 35.3 40 67.3 66 96l9 9H0v40h399716l-9 9c-26 28.7-48 60.7-66 96-12.7 23.333
-19 37.333-19 42h46c18-54 52.3-100.7 103-140l9-7h125l-7 8c-28.7 32-52 65.7-70
 101-10.7 23.333-16 35.7-16 37 0 .7 7.7 1 23 1h22c27.3-71.3 75-127 143-167z`,tilde1:`M200 55.538c-77 0-168 73.953-177 73.953-3 0-7
-2.175-9-5.437L2 97c-1-2-2-4-2-6 0-4 2-7 5-9l20-12C116 12 171 0 207 0c86 0
 114 68 191 68 78 0 168-68 177-68 4 0 7 2 9 5l12 19c1 2.175 2 4.35 2 6.525 0
 4.35-2 7.613-5 9.788l-19 13.05c-92 63.077-116.937 75.308-183 76.128
-68.267.847-113-73.952-191-73.952z`,tilde2:`M344 55.266c-142 0-300.638 81.316-311.5 86.418
-8.01 3.762-22.5 10.91-23.5 5.562L1 120c-1-2-1-3-1-4 0-5 3-9 8-10l18.4-9C160.9
 31.9 283 0 358 0c148 0 188 122 331 122s314-97 326-97c4 0 8 2 10 7l7 21.114
c1 2.14 1 3.21 1 4.28 0 5.347-3 9.626-7 10.696l-22.3 12.622C852.6 158.372 751
 181.476 676 181.476c-149 0-189-126.21-332-126.21z`,tilde3:`M786 59C457 59 32 175.242 13 175.242c-6 0-10-3.457
-11-10.37L.15 138c-1-7 3-12 10-13l19.2-6.4C378.4 40.7 634.3 0 804.3 0c337 0
 411.8 157 746.8 157 328 0 754-112 773-112 5 0 10 3 11 9l1 14.075c1 8.066-.697
 16.595-6.697 17.492l-21.052 7.31c-367.9 98.146-609.15 122.696-778.15 122.696
 -338 0-409-156.573-744-156.573z`,tilde4:`M786 58C457 58 32 177.487 13 177.487c-6 0-10-3.345
-11-10.035L.15 143c-1-7 3-12 10-13l22-6.7C381.2 35 637.15 0 807.15 0c337 0 409
 177 744 177 328 0 754-127 773-127 5 0 10 3 11 9l1 14.794c1 7.805-3 13.38-9
 14.495l-20.7 5.574c-366.85 99.79-607.3 139.372-776.3 139.372-338 0-409
 -175.236-744-175.236z`,vec:`M377 20c0-5.333 1.833-10 5.5-14S391 0 397 0c4.667 0 8.667 1.667 12 5
3.333 2.667 6.667 9 10 19 6.667 24.667 20.333 43.667 41 57 7.333 4.667 11
10.667 11 18 0 6-1 10-3 12s-6.667 5-14 9c-28.667 14.667-53.667 35.667-75 63
-1.333 1.333-3.167 3.5-5.5 6.5s-4 4.833-5 5.5c-1 .667-2.5 1.333-4.5 2s-4.333 1
-7 1c-4.667 0-9.167-1.833-13.5-5.5S337 184 337 178c0-12.667 15.667-32.333 47-59
H213l-171-1c-8.667-6-13-12.333-13-19 0-4.667 4.333-11.333 13-20h359
c-16-25.333-24-45-24-59z`,widehat1:`M529 0h5l519 115c5 1 9 5 9 10 0 1-1 2-1 3l-4 22
c-1 5-5 9-11 9h-2L532 67 19 159h-2c-5 0-9-4-11-9l-5-22c-1-6 2-12 8-13z`,widehat2:`M1181 0h2l1171 176c6 0 10 5 10 11l-2 23c-1 6-5 10
-11 10h-1L1182 67 15 220h-1c-6 0-10-4-11-10l-2-23c-1-6 4-11 10-11z`,widehat3:`M1181 0h2l1171 236c6 0 10 5 10 11l-2 23c-1 6-5 10
-11 10h-1L1182 67 15 280h-1c-6 0-10-4-11-10l-2-23c-1-6 4-11 10-11z`,widehat4:`M1181 0h2l1171 296c6 0 10 5 10 11l-2 23c-1 6-5 10
-11 10h-1L1182 67 15 340h-1c-6 0-10-4-11-10l-2-23c-1-6 4-11 10-11z`,widecheck1:`M529,159h5l519,-115c5,-1,9,-5,9,-10c0,-1,-1,-2,-1,-3l-4,-22c-1,
-5,-5,-9,-11,-9h-2l-512,92l-513,-92h-2c-5,0,-9,4,-11,9l-5,22c-1,6,2,12,8,13z`,widecheck2:`M1181,220h2l1171,-176c6,0,10,-5,10,-11l-2,-23c-1,-6,-5,-10,
-11,-10h-1l-1168,153l-1167,-153h-1c-6,0,-10,4,-11,10l-2,23c-1,6,4,11,10,11z`,widecheck3:`M1181,280h2l1171,-236c6,0,10,-5,10,-11l-2,-23c-1,-6,-5,-10,
-11,-10h-1l-1168,213l-1167,-213h-1c-6,0,-10,4,-11,10l-2,23c-1,6,4,11,10,11z`,widecheck4:`M1181,340h2l1171,-296c6,0,10,-5,10,-11l-2,-23c-1,-6,-5,-10,
-11,-10h-1l-1168,273l-1167,-273h-1c-6,0,-10,4,-11,10l-2,23c-1,6,4,11,10,11z`,baraboveleftarrow:`M400000 620h-399890l3 -3c68.7 -52.7 113.7 -120 135 -202
c4 -14.7 6 -23 6 -25c0 -7.3 -7 -11 -21 -11c-8 0 -13.2 0.8 -15.5 2.5
c-2.3 1.7 -4.2 5.8 -5.5 12.5c-1.3 4.7 -2.7 10.3 -4 17c-12 48.7 -34.8 92 -68.5 130
s-74.2 66.3 -121.5 85c-10 4 -16 7.7 -18 11c0 8.7 6 14.3 18 17c47.3 18.7 87.8 47
121.5 85s56.5 81.3 68.5 130c0.7 2 1.3 5 2 9s1.2 6.7 1.5 8c0.3 1.3 1 3.3 2 6
s2.2 4.5 3.5 5.5c1.3 1 3.3 1.8 6 2.5s6 1 10 1c14 0 21 -3.7 21 -11
c0 -2 -2 -10.3 -6 -25c-20 -79.3 -65 -146.7 -135 -202l-3 -3h399890z
M100 620v40h399900v-40z M0 241v40h399900v-40zM0 241v40h399900v-40z`,rightarrowabovebar:`M0 241v40h399891c-47.3 35.3-84 78-110 128-16.7 32
-27.7 63.7-33 95 0 1.3-.2 2.7-.5 4-.3 1.3-.5 2.3-.5 3 0 7.3 6.7 11 20 11 8 0
13.2-.8 15.5-2.5 2.3-1.7 4.2-5.5 5.5-11.5 2-13.3 5.7-27 11-41 14.7-44.7 39
-84.5 73-119.5s73.7-60.2 119-75.5c6-2 9-5.7 9-11s-3-9-9-11c-45.3-15.3-85-40.5
-119-75.5s-58.3-74.8-73-119.5c-4.7-14-8.3-27.3-11-40-1.3-6.7-3.2-10.8-5.5
-12.5-2.3-1.7-7.5-2.5-15.5-2.5-14 0-21 3.7-21 11 0 2 2 10.3 6 25 20.7 83.3 67
151.7 139 205zm96 379h399894v40H0zm0 0h399904v40H0z`,baraboveshortleftharpoon:`M507,435c-4,4,-6.3,8.7,-7,14c0,5.3,0.7,9,2,11
c1.3,2,5.3,5.3,12,10c90.7,54,156,130,196,228c3.3,10.7,6.3,16.3,9,17
c2,0.7,5,1,9,1c0,0,5,0,5,0c10.7,0,16.7,-2,18,-6c2,-2.7,1,-9.7,-3,-21
c-32,-87.3,-82.7,-157.7,-152,-211c0,0,-3,-3,-3,-3l399351,0l0,-40
c-398570,0,-399437,0,-399437,0z M593 435 v40 H399500 v-40z
M0 281 v-40 H399908 v40z M0 281 v-40 H399908 v40z`,rightharpoonaboveshortbar:`M0,241 l0,40c399126,0,399993,0,399993,0
c4.7,-4.7,7,-9.3,7,-14c0,-9.3,-3.7,-15.3,-11,-18c-92.7,-56.7,-159,-133.7,-199,
-231c-3.3,-9.3,-6,-14.7,-8,-16c-2,-1.3,-7,-2,-15,-2c-10.7,0,-16.7,2,-18,6
c-2,2.7,-1,9.7,3,21c15.3,42,36.7,81.8,64,119.5c27.3,37.7,58,69.2,92,94.5z
M0 241 v40 H399908 v-40z M0 475 v-40 H399500 v40z M0 475 v-40 H399500 v40z`,shortbaraboveleftharpoon:`M7,435c-4,4,-6.3,8.7,-7,14c0,5.3,0.7,9,2,11
c1.3,2,5.3,5.3,12,10c90.7,54,156,130,196,228c3.3,10.7,6.3,16.3,9,17c2,0.7,5,1,9,
1c0,0,5,0,5,0c10.7,0,16.7,-2,18,-6c2,-2.7,1,-9.7,-3,-21c-32,-87.3,-82.7,-157.7,
-152,-211c0,0,-3,-3,-3,-3l399907,0l0,-40c-399126,0,-399993,0,-399993,0z
M93 435 v40 H400000 v-40z M500 241 v40 H400000 v-40z M500 241 v40 H400000 v-40z`,shortrightharpoonabovebar:`M53,241l0,40c398570,0,399437,0,399437,0
c4.7,-4.7,7,-9.3,7,-14c0,-9.3,-3.7,-15.3,-11,-18c-92.7,-56.7,-159,-133.7,-199,
-231c-3.3,-9.3,-6,-14.7,-8,-16c-2,-1.3,-7,-2,-15,-2c-10.7,0,-16.7,2,-18,6
c-2,2.7,-1,9.7,3,21c15.3,42,36.7,81.8,64,119.5c27.3,37.7,58,69.2,92,94.5z
M500 241 v40 H399408 v-40z M500 435 v40 H400000 v-40z`},fe=function(u,s){switch(u){case"lbrack":return"M403 1759 V84 H666 V0 H319 V1759 v"+s+` v1759 v84 h347 v-84
H403z M403 1759 V0 H319 V1759 v`+s+" v1759 v84 h84z";case"rbrack":return"M347 1759 V0 H0 V84 H263 V1759 v"+s+` v1759 H0 v84 H347z
M347 1759 V0 H263 V1759 v`+s+" v1759 h84z";case"vert":return"M145 15 v585 v"+s+` v585 c2.667,10,9.667,15,21,15
c10,0,16.667,-5,20,-15 v-585 v`+-s+` v-585 c-2.667,-10,-9.667,-15,-21,-15
c-10,0,-16.667,5,-20,15z M188 15 H145 v585 v`+s+" v585 h43z";case"doublevert":return"M145 15 v585 v"+s+` v585 c2.667,10,9.667,15,21,15
c10,0,16.667,-5,20,-15 v-585 v`+-s+` v-585 c-2.667,-10,-9.667,-15,-21,-15
c-10,0,-16.667,5,-20,15z M188 15 H145 v585 v`+s+` v585 h43z
M367 15 v585 v`+s+` v585 c2.667,10,9.667,15,21,15
c10,0,16.667,-5,20,-15 v-585 v`+-s+` v-585 c-2.667,-10,-9.667,-15,-21,-15
c-10,0,-16.667,5,-20,15z M410 15 H367 v585 v`+s+" v585 h43z";case"lfloor":return"M319 602 V0 H403 V602 v"+s+` v1715 h263 v84 H319z
MM319 602 V0 H403 V602 v`+s+" v1715 H319z";case"rfloor":return"M319 602 V0 H403 V602 v"+s+` v1799 H0 v-84 H319z
MM319 602 V0 H403 V602 v`+s+" v1715 H319z";case"lceil":return"M403 1759 V84 H666 V0 H319 V1759 v"+s+` v602 h84z
M403 1759 V0 H319 V1759 v`+s+" v602 h84z";case"rceil":return"M347 1759 V0 H0 V84 H263 V1759 v"+s+` v602 h84z
M347 1759 V0 h-84 V1759 v`+s+" v602 h84z";case"lparen":return`M863,9c0,-2,-2,-5,-6,-9c0,0,-17,0,-17,0c-12.7,0,-19.3,0.3,-20,1
c-5.3,5.3,-10.3,11,-15,17c-242.7,294.7,-395.3,682,-458,1162c-21.3,163.3,-33.3,349,
-36,557 l0,`+(s+84)+`c0.2,6,0,26,0,60c2,159.3,10,310.7,24,454c53.3,528,210,
949.7,470,1265c4.7,6,9.7,11.7,15,17c0.7,0.7,7,1,19,1c0,0,18,0,18,0c4,-4,6,-7,6,-9
c0,-2.7,-3.3,-8.7,-10,-18c-135.3,-192.7,-235.5,-414.3,-300.5,-665c-65,-250.7,-102.5,
-544.7,-112.5,-882c-2,-104,-3,-167,-3,-189
l0,-`+(s+92)+`c0,-162.7,5.7,-314,17,-454c20.7,-272,63.7,-513,129,-723c65.3,
-210,155.3,-396.3,270,-559c6.7,-9.3,10,-15.3,10,-18z`;case"rparen":return`M76,0c-16.7,0,-25,3,-25,9c0,2,2,6.3,6,13c21.3,28.7,42.3,60.3,
63,95c96.7,156.7,172.8,332.5,228.5,527.5c55.7,195,92.8,416.5,111.5,664.5
c11.3,139.3,17,290.7,17,454c0,28,1.7,43,3.3,45l0,`+(s+9)+`
c-3,4,-3.3,16.7,-3.3,38c0,162,-5.7,313.7,-17,455c-18.7,248,-55.8,469.3,-111.5,664
c-55.7,194.7,-131.8,370.3,-228.5,527c-20.7,34.7,-41.7,66.3,-63,95c-2,3.3,-4,7,-6,11
c0,7.3,5.7,11,17,11c0,0,11,0,11,0c9.3,0,14.3,-0.3,15,-1c5.3,-5.3,10.3,-11,15,-17
c242.7,-294.7,395.3,-681.7,458,-1161c21.3,-164.7,33.3,-350.7,36,-558
l0,-`+(s+144)+`c-2,-159.3,-10,-310.7,-24,-454c-53.3,-528,-210,-949.7,
-470,-1265c-4.7,-6,-9.7,-11.7,-15,-17c-0.7,-0.7,-6.7,-1,-18,-1z`;default:throw new Error("Unknown stretchy delimiter.")}};function ye(u){return"toText"in u}class be{constructor(s){this.children=void 0,this.classes=void 0,this.height=void 0,this.depth=void 0,this.maxFontSize=void 0,this.style=void 0,this.children=s,this.classes=[],this.height=0,this.depth=0,this.maxFontSize=0,this.style={}}hasClass(s){return this.classes.includes(s)}toNode(){const s=document.createDocumentFragment();for(let o=0;o<this.children.length;o++)s.appendChild(this.children[o].toNode());return s}toMarkup(){let s="";for(let o=0;o<this.children.length;o++)s+=this.children[o].toMarkup();return s}toText(){return this.children.map(s=>{if(ye(s))return s.toText();throw new Error("Expected MathDomNode with toText, got "+s.constructor.name)}).join("")}}const re={pt:1,mm:7227/2540,cm:7227/254,in:72.27,bp:803/800,pc:12,dd:1238/1157,cc:14856/1157,nd:685/642,nc:1370/107,sp:1/65536,px:803/800},Ee={ex:!0,em:!0,mu:!0},ke=function(u){return typeof u!="string"&&(u=u.unit),u in re||u in Ee||u==="ex"},_e=function(u,s){let o;if(u.unit in re)o=re[u.unit]/s.fontMetrics().ptPerEm/s.sizeMultiplier;else if(u.unit==="mu")o=s.fontMetrics().cssEmPerMu;else{let f;if(s.style.isTight()?f=s.havingStyle(s.style.text()):f=s,u.unit==="ex")o=f.fontMetrics().xHeight;else if(u.unit==="em")o=f.fontMetrics().quad;else throw new i("Invalid unit: '"+u.unit+"'");f!==s&&(o*=f.sizeMultiplier/s.sizeMultiplier)}return Math.min(u.number*o,s.maxSize)},Z=function(u){return+u.toFixed(4)+"em"},Ge=function(u){return u.filter(s=>s).join(" ")},t0=function(u){let s="";for(const o of Object.keys(u)){const f=u[o];f!==void 0&&(s+=c(o)+":"+f+";")}return s},n0=function(u,s,o){if(this.classes=u||[],this.attributes={},this.height=0,this.depth=0,this.maxFontSize=0,this.style=o||{},s){s.style.isTight()&&this.classes.push("mtight");const f=s.getColor();f&&(this.style.color=f)}},p0=function(u){const s=document.createElement(u);s.className=Ge(this.classes),Object.assign(s.style,this.style);for(const o of Object.keys(this.attributes))s.setAttribute(o,this.attributes[o]);for(let o=0;o<this.children.length;o++)s.appendChild(this.children[o].toNode());return s},_0=/[\s"'>/=\x00-\x1f]/,Et=function(u){let s="<"+u;this.classes.length&&(s+=' class="'+p(Ge(this.classes))+'"');const o=t0(this.style);o&&(s+=' style="'+p(o)+'"');for(const f of Object.keys(this.attributes)){if(_0.test(f))throw new i("Invalid attribute name '"+f+"'");s+=" "+f+'="'+p(this.attributes[f])+'"'}s+=">";for(let f=0;f<this.children.length;f++)s+=this.children[f].toMarkup();return s+="</"+u+">",s};class ot{constructor(s,o,f,d){this.children=void 0,this.attributes=void 0,this.classes=void 0,this.height=void 0,this.depth=void 0,this.width=void 0,this.maxFontSize=void 0,this.style=void 0,this.italic=void 0,n0.call(this,s,f,d),this.children=o||[]}setAttribute(s,o){this.attributes[s]=o}hasClass(s){return this.classes.includes(s)}toNode(){return p0.call(this,"span")}toMarkup(){return Et.call(this,"span")}}class Nt{constructor(s,o,f,d){this.children=void 0,this.attributes=void 0,this.classes=void 0,this.height=void 0,this.depth=void 0,this.maxFontSize=void 0,this.style=void 0,n0.call(this,o,d),this.children=f||[],this.setAttribute("href",s)}setAttribute(s,o){this.attributes[s]=o}hasClass(s){return this.classes.includes(s)}toNode(){return p0.call(this,"a")}toMarkup(){return Et.call(this,"a")}}class Ni{constructor(s,o,f){this.src=void 0,this.alt=void 0,this.classes=void 0,this.height=void 0,this.depth=void 0,this.maxFontSize=void 0,this.style=void 0,this.alt=o,this.src=s,this.classes=["mord"],this.height=0,this.depth=0,this.maxFontSize=0,this.style=f}hasClass(s){return this.classes.includes(s)}toNode(){const s=document.createElement("img");return s.src=this.src,s.alt=this.alt,s.className="mord",Object.assign(s.style,this.style),s}toMarkup(){let s='<img src="'+p(this.src)+'"'+(' alt="'+p(this.alt)+'"');const o=t0(this.style);return o&&(s+=' style="'+p(o)+'"'),s+="'/>",s}}const $t={î:"ı̂",ï:"ı̈",í:"ı́",ì:"ı̀"};class w0{constructor(s,o,f,d,v,w,T,z){this.text=void 0,this.height=void 0,this.depth=void 0,this.italic=void 0,this.skew=void 0,this.width=void 0,this.maxFontSize=void 0,this.classes=void 0,this.style=void 0,this.text=s,this.height=o||0,this.depth=f||0,this.italic=d||0,this.skew=v||0,this.width=w||0,this.classes=T||[],this.style=z||{},this.maxFontSize=0;const q=M0(this.text.charCodeAt(0));q&&this.classes.push(q+"_fallback"),/[îïíì]/.test(this.text)&&(this.text=$t[this.text])}hasClass(s){return this.classes.includes(s)}toNode(){const s=document.createTextNode(this.text);let o=null;return this.italic>0&&(o=document.createElement("span"),o.style.marginRight=Z(this.italic)),this.classes.length>0&&(o=o||document.createElement("span"),o.className=Ge(this.classes)),Object.keys(this.style).length>0&&(o=o||document.createElement("span"),Object.assign(o.style,this.style)),o?(o.appendChild(s),o):s}toMarkup(){let s=!1,o="<span";this.classes.length&&(s=!0,o+=' class="',o+=p(Ge(this.classes)),o+='"');let f="";this.italic>0&&(f+="margin-right:"+Z(this.italic)+";"),f+=t0(this.style),f&&(s=!0,o+=' style="'+p(f)+'"');const d=p(this.text);return s?(o+=">",o+=d,o+="</span>",o):d}}class Zt{constructor(s,o){this.children=void 0,this.attributes=void 0,this.children=s||[],this.attributes=o||{}}toNode(){const o=document.createElementNS("http://www.w3.org/2000/svg","svg");for(const f of Object.keys(this.attributes))o.setAttribute(f,this.attributes[f]);for(let f=0;f<this.children.length;f++)o.appendChild(this.children[f].toNode());return o}toMarkup(){let s='<svg xmlns="http://www.w3.org/2000/svg"';for(const o of Object.keys(this.attributes))s+=" "+o+'="'+p(this.attributes[o])+'"';s+=">";for(let o=0;o<this.children.length;o++)s+=this.children[o].toMarkup();return s+="</svg>",s}}class on{constructor(s,o){this.pathName=void 0,this.alternate=void 0,this.pathName=s,this.alternate=o}toNode(){const o=document.createElementNS("http://www.w3.org/2000/svg","path");return this.alternate?o.setAttribute("d",this.alternate):o.setAttribute("d",ae[this.pathName]),o}toMarkup(){return this.alternate?'<path d="'+p(this.alternate)+'"/>':'<path d="'+p(ae[this.pathName])+'"/>'}}class qu{constructor(s){this.attributes=void 0,this.attributes=s||{}}toNode(){const o=document.createElementNS("http://www.w3.org/2000/svg","line");for(const f of Object.keys(this.attributes))o.setAttribute(f,this.attributes[f]);return o}toMarkup(){let s="<line";for(const o of Object.keys(this.attributes))s+=" "+o+'="'+p(this.attributes[o])+'"';return s+="/>",s}}function Vm(u){if(u instanceof w0)return u;throw new Error("Expected symbolNode but got "+String(u)+".")}function Wm(u){if(u instanceof ot)return u;throw new Error("Expected span<HtmlDomNode> but got "+String(u)+".")}const Um=u=>u instanceof ot||u instanceof Nt||u instanceof be;var gn={"AMS-Regular":{32:[0,0,0,0,.25],65:[0,.68889,0,0,.72222],66:[0,.68889,0,0,.66667],67:[0,.68889,0,0,.72222],68:[0,.68889,0,0,.72222],69:[0,.68889,0,0,.66667],70:[0,.68889,0,0,.61111],71:[0,.68889,0,0,.77778],72:[0,.68889,0,0,.77778],73:[0,.68889,0,0,.38889],74:[.16667,.68889,0,0,.5],75:[0,.68889,0,0,.77778],76:[0,.68889,0,0,.66667],77:[0,.68889,0,0,.94445],78:[0,.68889,0,0,.72222],79:[.16667,.68889,0,0,.77778],80:[0,.68889,0,0,.61111],81:[.16667,.68889,0,0,.77778],82:[0,.68889,0,0,.72222],83:[0,.68889,0,0,.55556],84:[0,.68889,0,0,.66667],85:[0,.68889,0,0,.72222],86:[0,.68889,0,0,.72222],87:[0,.68889,0,0,1],88:[0,.68889,0,0,.72222],89:[0,.68889,0,0,.72222],90:[0,.68889,0,0,.66667],107:[0,.68889,0,0,.55556],160:[0,0,0,0,.25],165:[0,.675,.025,0,.75],174:[.15559,.69224,0,0,.94666],240:[0,.68889,0,0,.55556],295:[0,.68889,0,0,.54028],710:[0,.825,0,0,2.33334],732:[0,.9,0,0,2.33334],770:[0,.825,0,0,2.33334],771:[0,.9,0,0,2.33334],989:[.08167,.58167,0,0,.77778],1008:[0,.43056,.04028,0,.66667],8245:[0,.54986,0,0,.275],8463:[0,.68889,0,0,.54028],8487:[0,.68889,0,0,.72222],8498:[0,.68889,0,0,.55556],8502:[0,.68889,0,0,.66667],8503:[0,.68889,0,0,.44445],8504:[0,.68889,0,0,.66667],8513:[0,.68889,0,0,.63889],8592:[-.03598,.46402,0,0,.5],8594:[-.03598,.46402,0,0,.5],8602:[-.13313,.36687,0,0,1],8603:[-.13313,.36687,0,0,1],8606:[.01354,.52239,0,0,1],8608:[.01354,.52239,0,0,1],8610:[.01354,.52239,0,0,1.11111],8611:[.01354,.52239,0,0,1.11111],8619:[0,.54986,0,0,1],8620:[0,.54986,0,0,1],8621:[-.13313,.37788,0,0,1.38889],8622:[-.13313,.36687,0,0,1],8624:[0,.69224,0,0,.5],8625:[0,.69224,0,0,.5],8630:[0,.43056,0,0,1],8631:[0,.43056,0,0,1],8634:[.08198,.58198,0,0,.77778],8635:[.08198,.58198,0,0,.77778],8638:[.19444,.69224,0,0,.41667],8639:[.19444,.69224,0,0,.41667],8642:[.19444,.69224,0,0,.41667],8643:[.19444,.69224,0,0,.41667],8644:[.1808,.675,0,0,1],8646:[.1808,.675,0,0,1],8647:[.1808,.675,0,0,1],8648:[.19444,.69224,0,0,.83334],8649:[.1808,.675,0,0,1],8650:[.19444,.69224,0,0,.83334],8651:[.01354,.52239,0,0,1],8652:[.01354,.52239,0,0,1],8653:[-.13313,.36687,0,0,1],8654:[-.13313,.36687,0,0,1],8655:[-.13313,.36687,0,0,1],8666:[.13667,.63667,0,0,1],8667:[.13667,.63667,0,0,1],8669:[-.13313,.37788,0,0,1],8672:[-.064,.437,0,0,1.334],8674:[-.064,.437,0,0,1.334],8705:[0,.825,0,0,.5],8708:[0,.68889,0,0,.55556],8709:[.08167,.58167,0,0,.77778],8717:[0,.43056,0,0,.42917],8722:[-.03598,.46402,0,0,.5],8724:[.08198,.69224,0,0,.77778],8726:[.08167,.58167,0,0,.77778],8733:[0,.69224,0,0,.77778],8736:[0,.69224,0,0,.72222],8737:[0,.69224,0,0,.72222],8738:[.03517,.52239,0,0,.72222],8739:[.08167,.58167,0,0,.22222],8740:[.25142,.74111,0,0,.27778],8741:[.08167,.58167,0,0,.38889],8742:[.25142,.74111,0,0,.5],8756:[0,.69224,0,0,.66667],8757:[0,.69224,0,0,.66667],8764:[-.13313,.36687,0,0,.77778],8765:[-.13313,.37788,0,0,.77778],8769:[-.13313,.36687,0,0,.77778],8770:[-.03625,.46375,0,0,.77778],8774:[.30274,.79383,0,0,.77778],8776:[-.01688,.48312,0,0,.77778],8778:[.08167,.58167,0,0,.77778],8782:[.06062,.54986,0,0,.77778],8783:[.06062,.54986,0,0,.77778],8785:[.08198,.58198,0,0,.77778],8786:[.08198,.58198,0,0,.77778],8787:[.08198,.58198,0,0,.77778],8790:[0,.69224,0,0,.77778],8791:[.22958,.72958,0,0,.77778],8796:[.08198,.91667,0,0,.77778],8806:[.25583,.75583,0,0,.77778],8807:[.25583,.75583,0,0,.77778],8808:[.25142,.75726,0,0,.77778],8809:[.25142,.75726,0,0,.77778],8812:[.25583,.75583,0,0,.5],8814:[.20576,.70576,0,0,.77778],8815:[.20576,.70576,0,0,.77778],8816:[.30274,.79383,0,0,.77778],8817:[.30274,.79383,0,0,.77778],8818:[.22958,.72958,0,0,.77778],8819:[.22958,.72958,0,0,.77778],8822:[.1808,.675,0,0,.77778],8823:[.1808,.675,0,0,.77778],8828:[.13667,.63667,0,0,.77778],8829:[.13667,.63667,0,0,.77778],8830:[.22958,.72958,0,0,.77778],8831:[.22958,.72958,0,0,.77778],8832:[.20576,.70576,0,0,.77778],8833:[.20576,.70576,0,0,.77778],8840:[.30274,.79383,0,0,.77778],8841:[.30274,.79383,0,0,.77778],8842:[.13597,.63597,0,0,.77778],8843:[.13597,.63597,0,0,.77778],8847:[.03517,.54986,0,0,.77778],8848:[.03517,.54986,0,0,.77778],8858:[.08198,.58198,0,0,.77778],8859:[.08198,.58198,0,0,.77778],8861:[.08198,.58198,0,0,.77778],8862:[0,.675,0,0,.77778],8863:[0,.675,0,0,.77778],8864:[0,.675,0,0,.77778],8865:[0,.675,0,0,.77778],8872:[0,.69224,0,0,.61111],8873:[0,.69224,0,0,.72222],8874:[0,.69224,0,0,.88889],8876:[0,.68889,0,0,.61111],8877:[0,.68889,0,0,.61111],8878:[0,.68889,0,0,.72222],8879:[0,.68889,0,0,.72222],8882:[.03517,.54986,0,0,.77778],8883:[.03517,.54986,0,0,.77778],8884:[.13667,.63667,0,0,.77778],8885:[.13667,.63667,0,0,.77778],8888:[0,.54986,0,0,1.11111],8890:[.19444,.43056,0,0,.55556],8891:[.19444,.69224,0,0,.61111],8892:[.19444,.69224,0,0,.61111],8901:[0,.54986,0,0,.27778],8903:[.08167,.58167,0,0,.77778],8905:[.08167,.58167,0,0,.77778],8906:[.08167,.58167,0,0,.77778],8907:[0,.69224,0,0,.77778],8908:[0,.69224,0,0,.77778],8909:[-.03598,.46402,0,0,.77778],8910:[0,.54986,0,0,.76042],8911:[0,.54986,0,0,.76042],8912:[.03517,.54986,0,0,.77778],8913:[.03517,.54986,0,0,.77778],8914:[0,.54986,0,0,.66667],8915:[0,.54986,0,0,.66667],8916:[0,.69224,0,0,.66667],8918:[.0391,.5391,0,0,.77778],8919:[.0391,.5391,0,0,.77778],8920:[.03517,.54986,0,0,1.33334],8921:[.03517,.54986,0,0,1.33334],8922:[.38569,.88569,0,0,.77778],8923:[.38569,.88569,0,0,.77778],8926:[.13667,.63667,0,0,.77778],8927:[.13667,.63667,0,0,.77778],8928:[.30274,.79383,0,0,.77778],8929:[.30274,.79383,0,0,.77778],8934:[.23222,.74111,0,0,.77778],8935:[.23222,.74111,0,0,.77778],8936:[.23222,.74111,0,0,.77778],8937:[.23222,.74111,0,0,.77778],8938:[.20576,.70576,0,0,.77778],8939:[.20576,.70576,0,0,.77778],8940:[.30274,.79383,0,0,.77778],8941:[.30274,.79383,0,0,.77778],8994:[.19444,.69224,0,0,.77778],8995:[.19444,.69224,0,0,.77778],9416:[.15559,.69224,0,0,.90222],9484:[0,.69224,0,0,.5],9488:[0,.69224,0,0,.5],9492:[0,.37788,0,0,.5],9496:[0,.37788,0,0,.5],9585:[.19444,.68889,0,0,.88889],9586:[.19444,.74111,0,0,.88889],9632:[0,.675,0,0,.77778],9633:[0,.675,0,0,.77778],9650:[0,.54986,0,0,.72222],9651:[0,.54986,0,0,.72222],9654:[.03517,.54986,0,0,.77778],9660:[0,.54986,0,0,.72222],9661:[0,.54986,0,0,.72222],9664:[.03517,.54986,0,0,.77778],9674:[.11111,.69224,0,0,.66667],9733:[.19444,.69224,0,0,.94445],10003:[0,.69224,0,0,.83334],10016:[0,.69224,0,0,.83334],10731:[.11111,.69224,0,0,.66667],10846:[.19444,.75583,0,0,.61111],10877:[.13667,.63667,0,0,.77778],10878:[.13667,.63667,0,0,.77778],10885:[.25583,.75583,0,0,.77778],10886:[.25583,.75583,0,0,.77778],10887:[.13597,.63597,0,0,.77778],10888:[.13597,.63597,0,0,.77778],10889:[.26167,.75726,0,0,.77778],10890:[.26167,.75726,0,0,.77778],10891:[.48256,.98256,0,0,.77778],10892:[.48256,.98256,0,0,.77778],10901:[.13667,.63667,0,0,.77778],10902:[.13667,.63667,0,0,.77778],10933:[.25142,.75726,0,0,.77778],10934:[.25142,.75726,0,0,.77778],10935:[.26167,.75726,0,0,.77778],10936:[.26167,.75726,0,0,.77778],10937:[.26167,.75726,0,0,.77778],10938:[.26167,.75726,0,0,.77778],10949:[.25583,.75583,0,0,.77778],10950:[.25583,.75583,0,0,.77778],10955:[.28481,.79383,0,0,.77778],10956:[.28481,.79383,0,0,.77778],57350:[.08167,.58167,0,0,.22222],57351:[.08167,.58167,0,0,.38889],57352:[.08167,.58167,0,0,.77778],57353:[0,.43056,.04028,0,.66667],57356:[.25142,.75726,0,0,.77778],57357:[.25142,.75726,0,0,.77778],57358:[.41951,.91951,0,0,.77778],57359:[.30274,.79383,0,0,.77778],57360:[.30274,.79383,0,0,.77778],57361:[.41951,.91951,0,0,.77778],57366:[.25142,.75726,0,0,.77778],57367:[.25142,.75726,0,0,.77778],57368:[.25142,.75726,0,0,.77778],57369:[.25142,.75726,0,0,.77778],57370:[.13597,.63597,0,0,.77778],57371:[.13597,.63597,0,0,.77778]},"Caligraphic-Regular":{32:[0,0,0,0,.25],65:[0,.68333,0,.19445,.79847],66:[0,.68333,.03041,.13889,.65681],67:[0,.68333,.05834,.13889,.52653],68:[0,.68333,.02778,.08334,.77139],69:[0,.68333,.08944,.11111,.52778],70:[0,.68333,.09931,.11111,.71875],71:[.09722,.68333,.0593,.11111,.59487],72:[0,.68333,.00965,.11111,.84452],73:[0,.68333,.07382,0,.54452],74:[.09722,.68333,.18472,.16667,.67778],75:[0,.68333,.01445,.05556,.76195],76:[0,.68333,0,.13889,.68972],77:[0,.68333,0,.13889,1.2009],78:[0,.68333,.14736,.08334,.82049],79:[0,.68333,.02778,.11111,.79611],80:[0,.68333,.08222,.08334,.69556],81:[.09722,.68333,0,.11111,.81667],82:[0,.68333,0,.08334,.8475],83:[0,.68333,.075,.13889,.60556],84:[0,.68333,.25417,0,.54464],85:[0,.68333,.09931,.08334,.62583],86:[0,.68333,.08222,0,.61278],87:[0,.68333,.08222,.08334,.98778],88:[0,.68333,.14643,.13889,.7133],89:[.09722,.68333,.08222,.08334,.66834],90:[0,.68333,.07944,.13889,.72473],160:[0,0,0,0,.25]},"Fraktur-Regular":{32:[0,0,0,0,.25],33:[0,.69141,0,0,.29574],34:[0,.69141,0,0,.21471],38:[0,.69141,0,0,.73786],39:[0,.69141,0,0,.21201],40:[.24982,.74947,0,0,.38865],41:[.24982,.74947,0,0,.38865],42:[0,.62119,0,0,.27764],43:[.08319,.58283,0,0,.75623],44:[0,.10803,0,0,.27764],45:[.08319,.58283,0,0,.75623],46:[0,.10803,0,0,.27764],47:[.24982,.74947,0,0,.50181],48:[0,.47534,0,0,.50181],49:[0,.47534,0,0,.50181],50:[0,.47534,0,0,.50181],51:[.18906,.47534,0,0,.50181],52:[.18906,.47534,0,0,.50181],53:[.18906,.47534,0,0,.50181],54:[0,.69141,0,0,.50181],55:[.18906,.47534,0,0,.50181],56:[0,.69141,0,0,.50181],57:[.18906,.47534,0,0,.50181],58:[0,.47534,0,0,.21606],59:[.12604,.47534,0,0,.21606],61:[-.13099,.36866,0,0,.75623],63:[0,.69141,0,0,.36245],65:[0,.69141,0,0,.7176],66:[0,.69141,0,0,.88397],67:[0,.69141,0,0,.61254],68:[0,.69141,0,0,.83158],69:[0,.69141,0,0,.66278],70:[.12604,.69141,0,0,.61119],71:[0,.69141,0,0,.78539],72:[.06302,.69141,0,0,.7203],73:[0,.69141,0,0,.55448],74:[.12604,.69141,0,0,.55231],75:[0,.69141,0,0,.66845],76:[0,.69141,0,0,.66602],77:[0,.69141,0,0,1.04953],78:[0,.69141,0,0,.83212],79:[0,.69141,0,0,.82699],80:[.18906,.69141,0,0,.82753],81:[.03781,.69141,0,0,.82699],82:[0,.69141,0,0,.82807],83:[0,.69141,0,0,.82861],84:[0,.69141,0,0,.66899],85:[0,.69141,0,0,.64576],86:[0,.69141,0,0,.83131],87:[0,.69141,0,0,1.04602],88:[0,.69141,0,0,.71922],89:[.18906,.69141,0,0,.83293],90:[.12604,.69141,0,0,.60201],91:[.24982,.74947,0,0,.27764],93:[.24982,.74947,0,0,.27764],94:[0,.69141,0,0,.49965],97:[0,.47534,0,0,.50046],98:[0,.69141,0,0,.51315],99:[0,.47534,0,0,.38946],100:[0,.62119,0,0,.49857],101:[0,.47534,0,0,.40053],102:[.18906,.69141,0,0,.32626],103:[.18906,.47534,0,0,.5037],104:[.18906,.69141,0,0,.52126],105:[0,.69141,0,0,.27899],106:[0,.69141,0,0,.28088],107:[0,.69141,0,0,.38946],108:[0,.69141,0,0,.27953],109:[0,.47534,0,0,.76676],110:[0,.47534,0,0,.52666],111:[0,.47534,0,0,.48885],112:[.18906,.52396,0,0,.50046],113:[.18906,.47534,0,0,.48912],114:[0,.47534,0,0,.38919],115:[0,.47534,0,0,.44266],116:[0,.62119,0,0,.33301],117:[0,.47534,0,0,.5172],118:[0,.52396,0,0,.5118],119:[0,.52396,0,0,.77351],120:[.18906,.47534,0,0,.38865],121:[.18906,.47534,0,0,.49884],122:[.18906,.47534,0,0,.39054],160:[0,0,0,0,.25],8216:[0,.69141,0,0,.21471],8217:[0,.69141,0,0,.21471],58112:[0,.62119,0,0,.49749],58113:[0,.62119,0,0,.4983],58114:[.18906,.69141,0,0,.33328],58115:[.18906,.69141,0,0,.32923],58116:[.18906,.47534,0,0,.50343],58117:[0,.69141,0,0,.33301],58118:[0,.62119,0,0,.33409],58119:[0,.47534,0,0,.50073]},"Main-Bold":{32:[0,0,0,0,.25],33:[0,.69444,0,0,.35],34:[0,.69444,0,0,.60278],35:[.19444,.69444,0,0,.95833],36:[.05556,.75,0,0,.575],37:[.05556,.75,0,0,.95833],38:[0,.69444,0,0,.89444],39:[0,.69444,0,0,.31944],40:[.25,.75,0,0,.44722],41:[.25,.75,0,0,.44722],42:[0,.75,0,0,.575],43:[.13333,.63333,0,0,.89444],44:[.19444,.15556,0,0,.31944],45:[0,.44444,0,0,.38333],46:[0,.15556,0,0,.31944],47:[.25,.75,0,0,.575],48:[0,.64444,0,0,.575],49:[0,.64444,0,0,.575],50:[0,.64444,0,0,.575],51:[0,.64444,0,0,.575],52:[0,.64444,0,0,.575],53:[0,.64444,0,0,.575],54:[0,.64444,0,0,.575],55:[0,.64444,0,0,.575],56:[0,.64444,0,0,.575],57:[0,.64444,0,0,.575],58:[0,.44444,0,0,.31944],59:[.19444,.44444,0,0,.31944],60:[.08556,.58556,0,0,.89444],61:[-.10889,.39111,0,0,.89444],62:[.08556,.58556,0,0,.89444],63:[0,.69444,0,0,.54305],64:[0,.69444,0,0,.89444],65:[0,.68611,0,0,.86944],66:[0,.68611,0,0,.81805],67:[0,.68611,0,0,.83055],68:[0,.68611,0,0,.88194],69:[0,.68611,0,0,.75555],70:[0,.68611,0,0,.72361],71:[0,.68611,0,0,.90416],72:[0,.68611,0,0,.9],73:[0,.68611,0,0,.43611],74:[0,.68611,0,0,.59444],75:[0,.68611,0,0,.90138],76:[0,.68611,0,0,.69166],77:[0,.68611,0,0,1.09166],78:[0,.68611,0,0,.9],79:[0,.68611,0,0,.86388],80:[0,.68611,0,0,.78611],81:[.19444,.68611,0,0,.86388],82:[0,.68611,0,0,.8625],83:[0,.68611,0,0,.63889],84:[0,.68611,0,0,.8],85:[0,.68611,0,0,.88472],86:[0,.68611,.01597,0,.86944],87:[0,.68611,.01597,0,1.18888],88:[0,.68611,0,0,.86944],89:[0,.68611,.02875,0,.86944],90:[0,.68611,0,0,.70277],91:[.25,.75,0,0,.31944],92:[.25,.75,0,0,.575],93:[.25,.75,0,0,.31944],94:[0,.69444,0,0,.575],95:[.31,.13444,.03194,0,.575],97:[0,.44444,0,0,.55902],98:[0,.69444,0,0,.63889],99:[0,.44444,0,0,.51111],100:[0,.69444,0,0,.63889],101:[0,.44444,0,0,.52708],102:[0,.69444,.10903,0,.35139],103:[.19444,.44444,.01597,0,.575],104:[0,.69444,0,0,.63889],105:[0,.69444,0,0,.31944],106:[.19444,.69444,0,0,.35139],107:[0,.69444,0,0,.60694],108:[0,.69444,0,0,.31944],109:[0,.44444,0,0,.95833],110:[0,.44444,0,0,.63889],111:[0,.44444,0,0,.575],112:[.19444,.44444,0,0,.63889],113:[.19444,.44444,0,0,.60694],114:[0,.44444,0,0,.47361],115:[0,.44444,0,0,.45361],116:[0,.63492,0,0,.44722],117:[0,.44444,0,0,.63889],118:[0,.44444,.01597,0,.60694],119:[0,.44444,.01597,0,.83055],120:[0,.44444,0,0,.60694],121:[.19444,.44444,.01597,0,.60694],122:[0,.44444,0,0,.51111],123:[.25,.75,0,0,.575],124:[.25,.75,0,0,.31944],125:[.25,.75,0,0,.575],126:[.35,.34444,0,0,.575],160:[0,0,0,0,.25],163:[0,.69444,0,0,.86853],168:[0,.69444,0,0,.575],172:[0,.44444,0,0,.76666],176:[0,.69444,0,0,.86944],177:[.13333,.63333,0,0,.89444],184:[.17014,0,0,0,.51111],198:[0,.68611,0,0,1.04166],215:[.13333,.63333,0,0,.89444],216:[.04861,.73472,0,0,.89444],223:[0,.69444,0,0,.59722],230:[0,.44444,0,0,.83055],247:[.13333,.63333,0,0,.89444],248:[.09722,.54167,0,0,.575],305:[0,.44444,0,0,.31944],338:[0,.68611,0,0,1.16944],339:[0,.44444,0,0,.89444],567:[.19444,.44444,0,0,.35139],710:[0,.69444,0,0,.575],711:[0,.63194,0,0,.575],713:[0,.59611,0,0,.575],714:[0,.69444,0,0,.575],715:[0,.69444,0,0,.575],728:[0,.69444,0,0,.575],729:[0,.69444,0,0,.31944],730:[0,.69444,0,0,.86944],732:[0,.69444,0,0,.575],733:[0,.69444,0,0,.575],915:[0,.68611,0,0,.69166],916:[0,.68611,0,0,.95833],920:[0,.68611,0,0,.89444],923:[0,.68611,0,0,.80555],926:[0,.68611,0,0,.76666],928:[0,.68611,0,0,.9],931:[0,.68611,0,0,.83055],933:[0,.68611,0,0,.89444],934:[0,.68611,0,0,.83055],936:[0,.68611,0,0,.89444],937:[0,.68611,0,0,.83055],8211:[0,.44444,.03194,0,.575],8212:[0,.44444,.03194,0,1.14999],8216:[0,.69444,0,0,.31944],8217:[0,.69444,0,0,.31944],8220:[0,.69444,0,0,.60278],8221:[0,.69444,0,0,.60278],8224:[.19444,.69444,0,0,.51111],8225:[.19444,.69444,0,0,.51111],8242:[0,.55556,0,0,.34444],8407:[0,.72444,.15486,0,.575],8463:[0,.69444,0,0,.66759],8465:[0,.69444,0,0,.83055],8467:[0,.69444,0,0,.47361],8472:[.19444,.44444,0,0,.74027],8476:[0,.69444,0,0,.83055],8501:[0,.69444,0,0,.70277],8592:[-.10889,.39111,0,0,1.14999],8593:[.19444,.69444,0,0,.575],8594:[-.10889,.39111,0,0,1.14999],8595:[.19444,.69444,0,0,.575],8596:[-.10889,.39111,0,0,1.14999],8597:[.25,.75,0,0,.575],8598:[.19444,.69444,0,0,1.14999],8599:[.19444,.69444,0,0,1.14999],8600:[.19444,.69444,0,0,1.14999],8601:[.19444,.69444,0,0,1.14999],8636:[-.10889,.39111,0,0,1.14999],8637:[-.10889,.39111,0,0,1.14999],8640:[-.10889,.39111,0,0,1.14999],8641:[-.10889,.39111,0,0,1.14999],8656:[-.10889,.39111,0,0,1.14999],8657:[.19444,.69444,0,0,.70277],8658:[-.10889,.39111,0,0,1.14999],8659:[.19444,.69444,0,0,.70277],8660:[-.10889,.39111,0,0,1.14999],8661:[.25,.75,0,0,.70277],8704:[0,.69444,0,0,.63889],8706:[0,.69444,.06389,0,.62847],8707:[0,.69444,0,0,.63889],8709:[.05556,.75,0,0,.575],8711:[0,.68611,0,0,.95833],8712:[.08556,.58556,0,0,.76666],8715:[.08556,.58556,0,0,.76666],8722:[.13333,.63333,0,0,.89444],8723:[.13333,.63333,0,0,.89444],8725:[.25,.75,0,0,.575],8726:[.25,.75,0,0,.575],8727:[-.02778,.47222,0,0,.575],8728:[-.02639,.47361,0,0,.575],8729:[-.02639,.47361,0,0,.575],8730:[.18,.82,0,0,.95833],8733:[0,.44444,0,0,.89444],8734:[0,.44444,0,0,1.14999],8736:[0,.69224,0,0,.72222],8739:[.25,.75,0,0,.31944],8741:[.25,.75,0,0,.575],8743:[0,.55556,0,0,.76666],8744:[0,.55556,0,0,.76666],8745:[0,.55556,0,0,.76666],8746:[0,.55556,0,0,.76666],8747:[.19444,.69444,.12778,0,.56875],8764:[-.10889,.39111,0,0,.89444],8768:[.19444,.69444,0,0,.31944],8771:[.00222,.50222,0,0,.89444],8773:[.027,.638,0,0,.894],8776:[.02444,.52444,0,0,.89444],8781:[.00222,.50222,0,0,.89444],8801:[.00222,.50222,0,0,.89444],8804:[.19667,.69667,0,0,.89444],8805:[.19667,.69667,0,0,.89444],8810:[.08556,.58556,0,0,1.14999],8811:[.08556,.58556,0,0,1.14999],8826:[.08556,.58556,0,0,.89444],8827:[.08556,.58556,0,0,.89444],8834:[.08556,.58556,0,0,.89444],8835:[.08556,.58556,0,0,.89444],8838:[.19667,.69667,0,0,.89444],8839:[.19667,.69667,0,0,.89444],8846:[0,.55556,0,0,.76666],8849:[.19667,.69667,0,0,.89444],8850:[.19667,.69667,0,0,.89444],8851:[0,.55556,0,0,.76666],8852:[0,.55556,0,0,.76666],8853:[.13333,.63333,0,0,.89444],8854:[.13333,.63333,0,0,.89444],8855:[.13333,.63333,0,0,.89444],8856:[.13333,.63333,0,0,.89444],8857:[.13333,.63333,0,0,.89444],8866:[0,.69444,0,0,.70277],8867:[0,.69444,0,0,.70277],8868:[0,.69444,0,0,.89444],8869:[0,.69444,0,0,.89444],8900:[-.02639,.47361,0,0,.575],8901:[-.02639,.47361,0,0,.31944],8902:[-.02778,.47222,0,0,.575],8968:[.25,.75,0,0,.51111],8969:[.25,.75,0,0,.51111],8970:[.25,.75,0,0,.51111],8971:[.25,.75,0,0,.51111],8994:[-.13889,.36111,0,0,1.14999],8995:[-.13889,.36111,0,0,1.14999],9651:[.19444,.69444,0,0,1.02222],9657:[-.02778,.47222,0,0,.575],9661:[.19444,.69444,0,0,1.02222],9667:[-.02778,.47222,0,0,.575],9711:[.19444,.69444,0,0,1.14999],9824:[.12963,.69444,0,0,.89444],9825:[.12963,.69444,0,0,.89444],9826:[.12963,.69444,0,0,.89444],9827:[.12963,.69444,0,0,.89444],9837:[0,.75,0,0,.44722],9838:[.19444,.69444,0,0,.44722],9839:[.19444,.69444,0,0,.44722],10216:[.25,.75,0,0,.44722],10217:[.25,.75,0,0,.44722],10815:[0,.68611,0,0,.9],10927:[.19667,.69667,0,0,.89444],10928:[.19667,.69667,0,0,.89444],57376:[.19444,.69444,0,0,0]},"Main-BoldItalic":{32:[0,0,0,0,.25],33:[0,.69444,.11417,0,.38611],34:[0,.69444,.07939,0,.62055],35:[.19444,.69444,.06833,0,.94444],37:[.05556,.75,.12861,0,.94444],38:[0,.69444,.08528,0,.88555],39:[0,.69444,.12945,0,.35555],40:[.25,.75,.15806,0,.47333],41:[.25,.75,.03306,0,.47333],42:[0,.75,.14333,0,.59111],43:[.10333,.60333,.03306,0,.88555],44:[.19444,.14722,0,0,.35555],45:[0,.44444,.02611,0,.41444],46:[0,.14722,0,0,.35555],47:[.25,.75,.15806,0,.59111],48:[0,.64444,.13167,0,.59111],49:[0,.64444,.13167,0,.59111],50:[0,.64444,.13167,0,.59111],51:[0,.64444,.13167,0,.59111],52:[.19444,.64444,.13167,0,.59111],53:[0,.64444,.13167,0,.59111],54:[0,.64444,.13167,0,.59111],55:[.19444,.64444,.13167,0,.59111],56:[0,.64444,.13167,0,.59111],57:[0,.64444,.13167,0,.59111],58:[0,.44444,.06695,0,.35555],59:[.19444,.44444,.06695,0,.35555],61:[-.10889,.39111,.06833,0,.88555],63:[0,.69444,.11472,0,.59111],64:[0,.69444,.09208,0,.88555],65:[0,.68611,0,0,.86555],66:[0,.68611,.0992,0,.81666],67:[0,.68611,.14208,0,.82666],68:[0,.68611,.09062,0,.87555],69:[0,.68611,.11431,0,.75666],70:[0,.68611,.12903,0,.72722],71:[0,.68611,.07347,0,.89527],72:[0,.68611,.17208,0,.8961],73:[0,.68611,.15681,0,.47166],74:[0,.68611,.145,0,.61055],75:[0,.68611,.14208,0,.89499],76:[0,.68611,0,0,.69777],77:[0,.68611,.17208,0,1.07277],78:[0,.68611,.17208,0,.8961],79:[0,.68611,.09062,0,.85499],80:[0,.68611,.0992,0,.78721],81:[.19444,.68611,.09062,0,.85499],82:[0,.68611,.02559,0,.85944],83:[0,.68611,.11264,0,.64999],84:[0,.68611,.12903,0,.7961],85:[0,.68611,.17208,0,.88083],86:[0,.68611,.18625,0,.86555],87:[0,.68611,.18625,0,1.15999],88:[0,.68611,.15681,0,.86555],89:[0,.68611,.19803,0,.86555],90:[0,.68611,.14208,0,.70888],91:[.25,.75,.1875,0,.35611],93:[.25,.75,.09972,0,.35611],94:[0,.69444,.06709,0,.59111],95:[.31,.13444,.09811,0,.59111],97:[0,.44444,.09426,0,.59111],98:[0,.69444,.07861,0,.53222],99:[0,.44444,.05222,0,.53222],100:[0,.69444,.10861,0,.59111],101:[0,.44444,.085,0,.53222],102:[.19444,.69444,.21778,0,.4],103:[.19444,.44444,.105,0,.53222],104:[0,.69444,.09426,0,.59111],105:[0,.69326,.11387,0,.35555],106:[.19444,.69326,.1672,0,.35555],107:[0,.69444,.11111,0,.53222],108:[0,.69444,.10861,0,.29666],109:[0,.44444,.09426,0,.94444],110:[0,.44444,.09426,0,.64999],111:[0,.44444,.07861,0,.59111],112:[.19444,.44444,.07861,0,.59111],113:[.19444,.44444,.105,0,.53222],114:[0,.44444,.11111,0,.50167],115:[0,.44444,.08167,0,.48694],116:[0,.63492,.09639,0,.385],117:[0,.44444,.09426,0,.62055],118:[0,.44444,.11111,0,.53222],119:[0,.44444,.11111,0,.76777],120:[0,.44444,.12583,0,.56055],121:[.19444,.44444,.105,0,.56166],122:[0,.44444,.13889,0,.49055],126:[.35,.34444,.11472,0,.59111],160:[0,0,0,0,.25],168:[0,.69444,.11473,0,.59111],176:[0,.69444,0,0,.94888],184:[.17014,0,0,0,.53222],198:[0,.68611,.11431,0,1.02277],216:[.04861,.73472,.09062,0,.88555],223:[.19444,.69444,.09736,0,.665],230:[0,.44444,.085,0,.82666],248:[.09722,.54167,.09458,0,.59111],305:[0,.44444,.09426,0,.35555],338:[0,.68611,.11431,0,1.14054],339:[0,.44444,.085,0,.82666],567:[.19444,.44444,.04611,0,.385],710:[0,.69444,.06709,0,.59111],711:[0,.63194,.08271,0,.59111],713:[0,.59444,.10444,0,.59111],714:[0,.69444,.08528,0,.59111],715:[0,.69444,0,0,.59111],728:[0,.69444,.10333,0,.59111],729:[0,.69444,.12945,0,.35555],730:[0,.69444,0,0,.94888],732:[0,.69444,.11472,0,.59111],733:[0,.69444,.11472,0,.59111],915:[0,.68611,.12903,0,.69777],916:[0,.68611,0,0,.94444],920:[0,.68611,.09062,0,.88555],923:[0,.68611,0,0,.80666],926:[0,.68611,.15092,0,.76777],928:[0,.68611,.17208,0,.8961],931:[0,.68611,.11431,0,.82666],933:[0,.68611,.10778,0,.88555],934:[0,.68611,.05632,0,.82666],936:[0,.68611,.10778,0,.88555],937:[0,.68611,.0992,0,.82666],8211:[0,.44444,.09811,0,.59111],8212:[0,.44444,.09811,0,1.18221],8216:[0,.69444,.12945,0,.35555],8217:[0,.69444,.12945,0,.35555],8220:[0,.69444,.16772,0,.62055],8221:[0,.69444,.07939,0,.62055]},"Main-Italic":{32:[0,0,0,0,.25],33:[0,.69444,.12417,0,.30667],34:[0,.69444,.06961,0,.51444],35:[.19444,.69444,.06616,0,.81777],37:[.05556,.75,.13639,0,.81777],38:[0,.69444,.09694,0,.76666],39:[0,.69444,.12417,0,.30667],40:[.25,.75,.16194,0,.40889],41:[.25,.75,.03694,0,.40889],42:[0,.75,.14917,0,.51111],43:[.05667,.56167,.03694,0,.76666],44:[.19444,.10556,0,0,.30667],45:[0,.43056,.02826,0,.35778],46:[0,.10556,0,0,.30667],47:[.25,.75,.16194,0,.51111],48:[0,.64444,.13556,0,.51111],49:[0,.64444,.13556,0,.51111],50:[0,.64444,.13556,0,.51111],51:[0,.64444,.13556,0,.51111],52:[.19444,.64444,.13556,0,.51111],53:[0,.64444,.13556,0,.51111],54:[0,.64444,.13556,0,.51111],55:[.19444,.64444,.13556,0,.51111],56:[0,.64444,.13556,0,.51111],57:[0,.64444,.13556,0,.51111],58:[0,.43056,.0582,0,.30667],59:[.19444,.43056,.0582,0,.30667],61:[-.13313,.36687,.06616,0,.76666],63:[0,.69444,.1225,0,.51111],64:[0,.69444,.09597,0,.76666],65:[0,.68333,0,0,.74333],66:[0,.68333,.10257,0,.70389],67:[0,.68333,.14528,0,.71555],68:[0,.68333,.09403,0,.755],69:[0,.68333,.12028,0,.67833],70:[0,.68333,.13305,0,.65277],71:[0,.68333,.08722,0,.77361],72:[0,.68333,.16389,0,.74333],73:[0,.68333,.15806,0,.38555],74:[0,.68333,.14028,0,.525],75:[0,.68333,.14528,0,.76888],76:[0,.68333,0,0,.62722],77:[0,.68333,.16389,0,.89666],78:[0,.68333,.16389,0,.74333],79:[0,.68333,.09403,0,.76666],80:[0,.68333,.10257,0,.67833],81:[.19444,.68333,.09403,0,.76666],82:[0,.68333,.03868,0,.72944],83:[0,.68333,.11972,0,.56222],84:[0,.68333,.13305,0,.71555],85:[0,.68333,.16389,0,.74333],86:[0,.68333,.18361,0,.74333],87:[0,.68333,.18361,0,.99888],88:[0,.68333,.15806,0,.74333],89:[0,.68333,.19383,0,.74333],90:[0,.68333,.14528,0,.61333],91:[.25,.75,.1875,0,.30667],93:[.25,.75,.10528,0,.30667],94:[0,.69444,.06646,0,.51111],95:[.31,.12056,.09208,0,.51111],97:[0,.43056,.07671,0,.51111],98:[0,.69444,.06312,0,.46],99:[0,.43056,.05653,0,.46],100:[0,.69444,.10333,0,.51111],101:[0,.43056,.07514,0,.46],102:[.19444,.69444,.21194,0,.30667],103:[.19444,.43056,.08847,0,.46],104:[0,.69444,.07671,0,.51111],105:[0,.65536,.1019,0,.30667],106:[.19444,.65536,.14467,0,.30667],107:[0,.69444,.10764,0,.46],108:[0,.69444,.10333,0,.25555],109:[0,.43056,.07671,0,.81777],110:[0,.43056,.07671,0,.56222],111:[0,.43056,.06312,0,.51111],112:[.19444,.43056,.06312,0,.51111],113:[.19444,.43056,.08847,0,.46],114:[0,.43056,.10764,0,.42166],115:[0,.43056,.08208,0,.40889],116:[0,.61508,.09486,0,.33222],117:[0,.43056,.07671,0,.53666],118:[0,.43056,.10764,0,.46],119:[0,.43056,.10764,0,.66444],120:[0,.43056,.12042,0,.46389],121:[.19444,.43056,.08847,0,.48555],122:[0,.43056,.12292,0,.40889],126:[.35,.31786,.11585,0,.51111],160:[0,0,0,0,.25],168:[0,.66786,.10474,0,.51111],176:[0,.69444,0,0,.83129],184:[.17014,0,0,0,.46],198:[0,.68333,.12028,0,.88277],216:[.04861,.73194,.09403,0,.76666],223:[.19444,.69444,.10514,0,.53666],230:[0,.43056,.07514,0,.71555],248:[.09722,.52778,.09194,0,.51111],338:[0,.68333,.12028,0,.98499],339:[0,.43056,.07514,0,.71555],710:[0,.69444,.06646,0,.51111],711:[0,.62847,.08295,0,.51111],713:[0,.56167,.10333,0,.51111],714:[0,.69444,.09694,0,.51111],715:[0,.69444,0,0,.51111],728:[0,.69444,.10806,0,.51111],729:[0,.66786,.11752,0,.30667],730:[0,.69444,0,0,.83129],732:[0,.66786,.11585,0,.51111],733:[0,.69444,.1225,0,.51111],915:[0,.68333,.13305,0,.62722],916:[0,.68333,0,0,.81777],920:[0,.68333,.09403,0,.76666],923:[0,.68333,0,0,.69222],926:[0,.68333,.15294,0,.66444],928:[0,.68333,.16389,0,.74333],931:[0,.68333,.12028,0,.71555],933:[0,.68333,.11111,0,.76666],934:[0,.68333,.05986,0,.71555],936:[0,.68333,.11111,0,.76666],937:[0,.68333,.10257,0,.71555],8211:[0,.43056,.09208,0,.51111],8212:[0,.43056,.09208,0,1.02222],8216:[0,.69444,.12417,0,.30667],8217:[0,.69444,.12417,0,.30667],8220:[0,.69444,.1685,0,.51444],8221:[0,.69444,.06961,0,.51444],8463:[0,.68889,0,0,.54028]},"Main-Regular":{32:[0,0,0,0,.25],33:[0,.69444,0,0,.27778],34:[0,.69444,0,0,.5],35:[.19444,.69444,0,0,.83334],36:[.05556,.75,0,0,.5],37:[.05556,.75,0,0,.83334],38:[0,.69444,0,0,.77778],39:[0,.69444,0,0,.27778],40:[.25,.75,0,0,.38889],41:[.25,.75,0,0,.38889],42:[0,.75,0,0,.5],43:[.08333,.58333,0,0,.77778],44:[.19444,.10556,0,0,.27778],45:[0,.43056,0,0,.33333],46:[0,.10556,0,0,.27778],47:[.25,.75,0,0,.5],48:[0,.64444,0,0,.5],49:[0,.64444,0,0,.5],50:[0,.64444,0,0,.5],51:[0,.64444,0,0,.5],52:[0,.64444,0,0,.5],53:[0,.64444,0,0,.5],54:[0,.64444,0,0,.5],55:[0,.64444,0,0,.5],56:[0,.64444,0,0,.5],57:[0,.64444,0,0,.5],58:[0,.43056,0,0,.27778],59:[.19444,.43056,0,0,.27778],60:[.0391,.5391,0,0,.77778],61:[-.13313,.36687,0,0,.77778],62:[.0391,.5391,0,0,.77778],63:[0,.69444,0,0,.47222],64:[0,.69444,0,0,.77778],65:[0,.68333,0,0,.75],66:[0,.68333,0,0,.70834],67:[0,.68333,0,0,.72222],68:[0,.68333,0,0,.76389],69:[0,.68333,0,0,.68056],70:[0,.68333,0,0,.65278],71:[0,.68333,0,0,.78472],72:[0,.68333,0,0,.75],73:[0,.68333,0,0,.36111],74:[0,.68333,0,0,.51389],75:[0,.68333,0,0,.77778],76:[0,.68333,0,0,.625],77:[0,.68333,0,0,.91667],78:[0,.68333,0,0,.75],79:[0,.68333,0,0,.77778],80:[0,.68333,0,0,.68056],81:[.19444,.68333,0,0,.77778],82:[0,.68333,0,0,.73611],83:[0,.68333,0,0,.55556],84:[0,.68333,0,0,.72222],85:[0,.68333,0,0,.75],86:[0,.68333,.01389,0,.75],87:[0,.68333,.01389,0,1.02778],88:[0,.68333,0,0,.75],89:[0,.68333,.025,0,.75],90:[0,.68333,0,0,.61111],91:[.25,.75,0,0,.27778],92:[.25,.75,0,0,.5],93:[.25,.75,0,0,.27778],94:[0,.69444,0,0,.5],95:[.31,.12056,.02778,0,.5],97:[0,.43056,0,0,.5],98:[0,.69444,0,0,.55556],99:[0,.43056,0,0,.44445],100:[0,.69444,0,0,.55556],101:[0,.43056,0,0,.44445],102:[0,.69444,.07778,0,.30556],103:[.19444,.43056,.01389,0,.5],104:[0,.69444,0,0,.55556],105:[0,.66786,0,0,.27778],106:[.19444,.66786,0,0,.30556],107:[0,.69444,0,0,.52778],108:[0,.69444,0,0,.27778],109:[0,.43056,0,0,.83334],110:[0,.43056,0,0,.55556],111:[0,.43056,0,0,.5],112:[.19444,.43056,0,0,.55556],113:[.19444,.43056,0,0,.52778],114:[0,.43056,0,0,.39167],115:[0,.43056,0,0,.39445],116:[0,.61508,0,0,.38889],117:[0,.43056,0,0,.55556],118:[0,.43056,.01389,0,.52778],119:[0,.43056,.01389,0,.72222],120:[0,.43056,0,0,.52778],121:[.19444,.43056,.01389,0,.52778],122:[0,.43056,0,0,.44445],123:[.25,.75,0,0,.5],124:[.25,.75,0,0,.27778],125:[.25,.75,0,0,.5],126:[.35,.31786,0,0,.5],160:[0,0,0,0,.25],163:[0,.69444,0,0,.76909],167:[.19444,.69444,0,0,.44445],168:[0,.66786,0,0,.5],172:[0,.43056,0,0,.66667],176:[0,.69444,0,0,.75],177:[.08333,.58333,0,0,.77778],182:[.19444,.69444,0,0,.61111],184:[.17014,0,0,0,.44445],198:[0,.68333,0,0,.90278],215:[.08333,.58333,0,0,.77778],216:[.04861,.73194,0,0,.77778],223:[0,.69444,0,0,.5],230:[0,.43056,0,0,.72222],247:[.08333,.58333,0,0,.77778],248:[.09722,.52778,0,0,.5],305:[0,.43056,0,0,.27778],338:[0,.68333,0,0,1.01389],339:[0,.43056,0,0,.77778],567:[.19444,.43056,0,0,.30556],710:[0,.69444,0,0,.5],711:[0,.62847,0,0,.5],713:[0,.56778,0,0,.5],714:[0,.69444,0,0,.5],715:[0,.69444,0,0,.5],728:[0,.69444,0,0,.5],729:[0,.66786,0,0,.27778],730:[0,.69444,0,0,.75],732:[0,.66786,0,0,.5],733:[0,.69444,0,0,.5],915:[0,.68333,0,0,.625],916:[0,.68333,0,0,.83334],920:[0,.68333,0,0,.77778],923:[0,.68333,0,0,.69445],926:[0,.68333,0,0,.66667],928:[0,.68333,0,0,.75],931:[0,.68333,0,0,.72222],933:[0,.68333,0,0,.77778],934:[0,.68333,0,0,.72222],936:[0,.68333,0,0,.77778],937:[0,.68333,0,0,.72222],8211:[0,.43056,.02778,0,.5],8212:[0,.43056,.02778,0,1],8216:[0,.69444,0,0,.27778],8217:[0,.69444,0,0,.27778],8220:[0,.69444,0,0,.5],8221:[0,.69444,0,0,.5],8224:[.19444,.69444,0,0,.44445],8225:[.19444,.69444,0,0,.44445],8230:[0,.123,0,0,1.172],8242:[0,.55556,0,0,.275],8407:[0,.71444,.15382,0,.5],8463:[0,.68889,0,0,.54028],8465:[0,.69444,0,0,.72222],8467:[0,.69444,0,.11111,.41667],8472:[.19444,.43056,0,.11111,.63646],8476:[0,.69444,0,0,.72222],8501:[0,.69444,0,0,.61111],8592:[-.13313,.36687,0,0,1],8593:[.19444,.69444,0,0,.5],8594:[-.13313,.36687,0,0,1],8595:[.19444,.69444,0,0,.5],8596:[-.13313,.36687,0,0,1],8597:[.25,.75,0,0,.5],8598:[.19444,.69444,0,0,1],8599:[.19444,.69444,0,0,1],8600:[.19444,.69444,0,0,1],8601:[.19444,.69444,0,0,1],8614:[.011,.511,0,0,1],8617:[.011,.511,0,0,1.126],8618:[.011,.511,0,0,1.126],8636:[-.13313,.36687,0,0,1],8637:[-.13313,.36687,0,0,1],8640:[-.13313,.36687,0,0,1],8641:[-.13313,.36687,0,0,1],8652:[.011,.671,0,0,1],8656:[-.13313,.36687,0,0,1],8657:[.19444,.69444,0,0,.61111],8658:[-.13313,.36687,0,0,1],8659:[.19444,.69444,0,0,.61111],8660:[-.13313,.36687,0,0,1],8661:[.25,.75,0,0,.61111],8704:[0,.69444,0,0,.55556],8706:[0,.69444,.05556,.08334,.5309],8707:[0,.69444,0,0,.55556],8709:[.05556,.75,0,0,.5],8711:[0,.68333,0,0,.83334],8712:[.0391,.5391,0,0,.66667],8715:[.0391,.5391,0,0,.66667],8722:[.08333,.58333,0,0,.77778],8723:[.08333,.58333,0,0,.77778],8725:[.25,.75,0,0,.5],8726:[.25,.75,0,0,.5],8727:[-.03472,.46528,0,0,.5],8728:[-.05555,.44445,0,0,.5],8729:[-.05555,.44445,0,0,.5],8730:[.2,.8,0,0,.83334],8733:[0,.43056,0,0,.77778],8734:[0,.43056,0,0,1],8736:[0,.69224,0,0,.72222],8739:[.25,.75,0,0,.27778],8741:[.25,.75,0,0,.5],8743:[0,.55556,0,0,.66667],8744:[0,.55556,0,0,.66667],8745:[0,.55556,0,0,.66667],8746:[0,.55556,0,0,.66667],8747:[.19444,.69444,.11111,0,.41667],8764:[-.13313,.36687,0,0,.77778],8768:[.19444,.69444,0,0,.27778],8771:[-.03625,.46375,0,0,.77778],8773:[-.022,.589,0,0,.778],8776:[-.01688,.48312,0,0,.77778],8781:[-.03625,.46375,0,0,.77778],8784:[-.133,.673,0,0,.778],8801:[-.03625,.46375,0,0,.77778],8804:[.13597,.63597,0,0,.77778],8805:[.13597,.63597,0,0,.77778],8810:[.0391,.5391,0,0,1],8811:[.0391,.5391,0,0,1],8826:[.0391,.5391,0,0,.77778],8827:[.0391,.5391,0,0,.77778],8834:[.0391,.5391,0,0,.77778],8835:[.0391,.5391,0,0,.77778],8838:[.13597,.63597,0,0,.77778],8839:[.13597,.63597,0,0,.77778],8846:[0,.55556,0,0,.66667],8849:[.13597,.63597,0,0,.77778],8850:[.13597,.63597,0,0,.77778],8851:[0,.55556,0,0,.66667],8852:[0,.55556,0,0,.66667],8853:[.08333,.58333,0,0,.77778],8854:[.08333,.58333,0,0,.77778],8855:[.08333,.58333,0,0,.77778],8856:[.08333,.58333,0,0,.77778],8857:[.08333,.58333,0,0,.77778],8866:[0,.69444,0,0,.61111],8867:[0,.69444,0,0,.61111],8868:[0,.69444,0,0,.77778],8869:[0,.69444,0,0,.77778],8872:[.249,.75,0,0,.867],8900:[-.05555,.44445,0,0,.5],8901:[-.05555,.44445,0,0,.27778],8902:[-.03472,.46528,0,0,.5],8904:[.005,.505,0,0,.9],8942:[.03,.903,0,0,.278],8943:[-.19,.313,0,0,1.172],8945:[-.1,.823,0,0,1.282],8968:[.25,.75,0,0,.44445],8969:[.25,.75,0,0,.44445],8970:[.25,.75,0,0,.44445],8971:[.25,.75,0,0,.44445],8994:[-.14236,.35764,0,0,1],8995:[-.14236,.35764,0,0,1],9136:[.244,.744,0,0,.412],9137:[.244,.745,0,0,.412],9651:[.19444,.69444,0,0,.88889],9657:[-.03472,.46528,0,0,.5],9661:[.19444,.69444,0,0,.88889],9667:[-.03472,.46528,0,0,.5],9711:[.19444,.69444,0,0,1],9824:[.12963,.69444,0,0,.77778],9825:[.12963,.69444,0,0,.77778],9826:[.12963,.69444,0,0,.77778],9827:[.12963,.69444,0,0,.77778],9837:[0,.75,0,0,.38889],9838:[.19444,.69444,0,0,.38889],9839:[.19444,.69444,0,0,.38889],10216:[.25,.75,0,0,.38889],10217:[.25,.75,0,0,.38889],10222:[.244,.744,0,0,.412],10223:[.244,.745,0,0,.412],10229:[.011,.511,0,0,1.609],10230:[.011,.511,0,0,1.638],10231:[.011,.511,0,0,1.859],10232:[.024,.525,0,0,1.609],10233:[.024,.525,0,0,1.638],10234:[.024,.525,0,0,1.858],10236:[.011,.511,0,0,1.638],10815:[0,.68333,0,0,.75],10927:[.13597,.63597,0,0,.77778],10928:[.13597,.63597,0,0,.77778],57376:[.19444,.69444,0,0,0]},"Math-BoldItalic":{32:[0,0,0,0,.25],48:[0,.44444,0,0,.575],49:[0,.44444,0,0,.575],50:[0,.44444,0,0,.575],51:[.19444,.44444,0,0,.575],52:[.19444,.44444,0,0,.575],53:[.19444,.44444,0,0,.575],54:[0,.64444,0,0,.575],55:[.19444,.44444,0,0,.575],56:[0,.64444,0,0,.575],57:[.19444,.44444,0,0,.575],65:[0,.68611,0,0,.86944],66:[0,.68611,.04835,0,.8664],67:[0,.68611,.06979,0,.81694],68:[0,.68611,.03194,0,.93812],69:[0,.68611,.05451,0,.81007],70:[0,.68611,.15972,0,.68889],71:[0,.68611,0,0,.88673],72:[0,.68611,.08229,0,.98229],73:[0,.68611,.07778,0,.51111],74:[0,.68611,.10069,0,.63125],75:[0,.68611,.06979,0,.97118],76:[0,.68611,0,0,.75555],77:[0,.68611,.11424,0,1.14201],78:[0,.68611,.11424,0,.95034],79:[0,.68611,.03194,0,.83666],80:[0,.68611,.15972,0,.72309],81:[.19444,.68611,0,0,.86861],82:[0,.68611,.00421,0,.87235],83:[0,.68611,.05382,0,.69271],84:[0,.68611,.15972,0,.63663],85:[0,.68611,.11424,0,.80027],86:[0,.68611,.25555,0,.67778],87:[0,.68611,.15972,0,1.09305],88:[0,.68611,.07778,0,.94722],89:[0,.68611,.25555,0,.67458],90:[0,.68611,.06979,0,.77257],97:[0,.44444,0,0,.63287],98:[0,.69444,0,0,.52083],99:[0,.44444,0,0,.51342],100:[0,.69444,0,0,.60972],101:[0,.44444,0,0,.55361],102:[.19444,.69444,.11042,0,.56806],103:[.19444,.44444,.03704,0,.5449],104:[0,.69444,0,0,.66759],105:[0,.69326,0,0,.4048],106:[.19444,.69326,.0622,0,.47083],107:[0,.69444,.01852,0,.6037],108:[0,.69444,.0088,0,.34815],109:[0,.44444,0,0,1.0324],110:[0,.44444,0,0,.71296],111:[0,.44444,0,0,.58472],112:[.19444,.44444,0,0,.60092],113:[.19444,.44444,.03704,0,.54213],114:[0,.44444,.03194,0,.5287],115:[0,.44444,0,0,.53125],116:[0,.63492,0,0,.41528],117:[0,.44444,0,0,.68102],118:[0,.44444,.03704,0,.56666],119:[0,.44444,.02778,0,.83148],120:[0,.44444,0,0,.65903],121:[.19444,.44444,.03704,0,.59028],122:[0,.44444,.04213,0,.55509],160:[0,0,0,0,.25],915:[0,.68611,.15972,0,.65694],916:[0,.68611,0,0,.95833],920:[0,.68611,.03194,0,.86722],923:[0,.68611,0,0,.80555],926:[0,.68611,.07458,0,.84125],928:[0,.68611,.08229,0,.98229],931:[0,.68611,.05451,0,.88507],933:[0,.68611,.15972,0,.67083],934:[0,.68611,0,0,.76666],936:[0,.68611,.11653,0,.71402],937:[0,.68611,.04835,0,.8789],945:[0,.44444,0,0,.76064],946:[.19444,.69444,.03403,0,.65972],947:[.19444,.44444,.06389,0,.59003],948:[0,.69444,.03819,0,.52222],949:[0,.44444,0,0,.52882],950:[.19444,.69444,.06215,0,.50833],951:[.19444,.44444,.03704,0,.6],952:[0,.69444,.03194,0,.5618],953:[0,.44444,0,0,.41204],954:[0,.44444,0,0,.66759],955:[0,.69444,0,0,.67083],956:[.19444,.44444,0,0,.70787],957:[0,.44444,.06898,0,.57685],958:[.19444,.69444,.03021,0,.50833],959:[0,.44444,0,0,.58472],960:[0,.44444,.03704,0,.68241],961:[.19444,.44444,0,0,.6118],962:[.09722,.44444,.07917,0,.42361],963:[0,.44444,.03704,0,.68588],964:[0,.44444,.13472,0,.52083],965:[0,.44444,.03704,0,.63055],966:[.19444,.44444,0,0,.74722],967:[.19444,.44444,0,0,.71805],968:[.19444,.69444,.03704,0,.75833],969:[0,.44444,.03704,0,.71782],977:[0,.69444,0,0,.69155],981:[.19444,.69444,0,0,.7125],982:[0,.44444,.03194,0,.975],1009:[.19444,.44444,0,0,.6118],1013:[0,.44444,0,0,.48333],57649:[0,.44444,0,0,.39352],57911:[.19444,.44444,0,0,.43889]},"Math-Italic":{32:[0,0,0,0,.25],48:[0,.43056,0,0,.5],49:[0,.43056,0,0,.5],50:[0,.43056,0,0,.5],51:[.19444,.43056,0,0,.5],52:[.19444,.43056,0,0,.5],53:[.19444,.43056,0,0,.5],54:[0,.64444,0,0,.5],55:[.19444,.43056,0,0,.5],56:[0,.64444,0,0,.5],57:[.19444,.43056,0,0,.5],65:[0,.68333,0,.13889,.75],66:[0,.68333,.05017,.08334,.75851],67:[0,.68333,.07153,.08334,.71472],68:[0,.68333,.02778,.05556,.82792],69:[0,.68333,.05764,.08334,.7382],70:[0,.68333,.13889,.08334,.64306],71:[0,.68333,0,.08334,.78625],72:[0,.68333,.08125,.05556,.83125],73:[0,.68333,.07847,.11111,.43958],74:[0,.68333,.09618,.16667,.55451],75:[0,.68333,.07153,.05556,.84931],76:[0,.68333,0,.02778,.68056],77:[0,.68333,.10903,.08334,.97014],78:[0,.68333,.10903,.08334,.80347],79:[0,.68333,.02778,.08334,.76278],80:[0,.68333,.13889,.08334,.64201],81:[.19444,.68333,0,.08334,.79056],82:[0,.68333,.00773,.08334,.75929],83:[0,.68333,.05764,.08334,.6132],84:[0,.68333,.13889,.08334,.58438],85:[0,.68333,.10903,.02778,.68278],86:[0,.68333,.22222,0,.58333],87:[0,.68333,.13889,0,.94445],88:[0,.68333,.07847,.08334,.82847],89:[0,.68333,.22222,0,.58056],90:[0,.68333,.07153,.08334,.68264],97:[0,.43056,0,0,.52859],98:[0,.69444,0,0,.42917],99:[0,.43056,0,.05556,.43276],100:[0,.69444,0,.16667,.52049],101:[0,.43056,0,.05556,.46563],102:[.19444,.69444,.10764,.16667,.48959],103:[.19444,.43056,.03588,.02778,.47697],104:[0,.69444,0,0,.57616],105:[0,.65952,0,0,.34451],106:[.19444,.65952,.05724,0,.41181],107:[0,.69444,.03148,0,.5206],108:[0,.69444,.01968,.08334,.29838],109:[0,.43056,0,0,.87801],110:[0,.43056,0,0,.60023],111:[0,.43056,0,.05556,.48472],112:[.19444,.43056,0,.08334,.50313],113:[.19444,.43056,.03588,.08334,.44641],114:[0,.43056,.02778,.05556,.45116],115:[0,.43056,0,.05556,.46875],116:[0,.61508,0,.08334,.36111],117:[0,.43056,0,.02778,.57246],118:[0,.43056,.03588,.02778,.48472],119:[0,.43056,.02691,.08334,.71592],120:[0,.43056,0,.02778,.57153],121:[.19444,.43056,.03588,.05556,.49028],122:[0,.43056,.04398,.05556,.46505],160:[0,0,0,0,.25],915:[0,.68333,.13889,.08334,.61528],916:[0,.68333,0,.16667,.83334],920:[0,.68333,.02778,.08334,.76278],923:[0,.68333,0,.16667,.69445],926:[0,.68333,.07569,.08334,.74236],928:[0,.68333,.08125,.05556,.83125],931:[0,.68333,.05764,.08334,.77986],933:[0,.68333,.13889,.05556,.58333],934:[0,.68333,0,.08334,.66667],936:[0,.68333,.11,.05556,.61222],937:[0,.68333,.05017,.08334,.7724],945:[0,.43056,.0037,.02778,.6397],946:[.19444,.69444,.05278,.08334,.56563],947:[.19444,.43056,.05556,0,.51773],948:[0,.69444,.03785,.05556,.44444],949:[0,.43056,0,.08334,.46632],950:[.19444,.69444,.07378,.08334,.4375],951:[.19444,.43056,.03588,.05556,.49653],952:[0,.69444,.02778,.08334,.46944],953:[0,.43056,0,.05556,.35394],954:[0,.43056,0,0,.57616],955:[0,.69444,0,0,.58334],956:[.19444,.43056,0,.02778,.60255],957:[0,.43056,.06366,.02778,.49398],958:[.19444,.69444,.04601,.11111,.4375],959:[0,.43056,0,.05556,.48472],960:[0,.43056,.03588,0,.57003],961:[.19444,.43056,0,.08334,.51702],962:[.09722,.43056,.07986,.08334,.36285],963:[0,.43056,.03588,0,.57141],964:[0,.43056,.1132,.02778,.43715],965:[0,.43056,.03588,.02778,.54028],966:[.19444,.43056,0,.08334,.65417],967:[.19444,.43056,0,.05556,.62569],968:[.19444,.69444,.03588,.11111,.65139],969:[0,.43056,.03588,0,.62245],977:[0,.69444,0,.08334,.59144],981:[.19444,.69444,0,.08334,.59583],982:[0,.43056,.02778,0,.82813],1009:[.19444,.43056,0,.08334,.51702],1013:[0,.43056,0,.05556,.4059],57649:[0,.43056,0,.02778,.32246],57911:[.19444,.43056,0,.08334,.38403]},"SansSerif-Bold":{32:[0,0,0,0,.25],33:[0,.69444,0,0,.36667],34:[0,.69444,0,0,.55834],35:[.19444,.69444,0,0,.91667],36:[.05556,.75,0,0,.55],37:[.05556,.75,0,0,1.02912],38:[0,.69444,0,0,.83056],39:[0,.69444,0,0,.30556],40:[.25,.75,0,0,.42778],41:[.25,.75,0,0,.42778],42:[0,.75,0,0,.55],43:[.11667,.61667,0,0,.85556],44:[.10556,.13056,0,0,.30556],45:[0,.45833,0,0,.36667],46:[0,.13056,0,0,.30556],47:[.25,.75,0,0,.55],48:[0,.69444,0,0,.55],49:[0,.69444,0,0,.55],50:[0,.69444,0,0,.55],51:[0,.69444,0,0,.55],52:[0,.69444,0,0,.55],53:[0,.69444,0,0,.55],54:[0,.69444,0,0,.55],55:[0,.69444,0,0,.55],56:[0,.69444,0,0,.55],57:[0,.69444,0,0,.55],58:[0,.45833,0,0,.30556],59:[.10556,.45833,0,0,.30556],61:[-.09375,.40625,0,0,.85556],63:[0,.69444,0,0,.51945],64:[0,.69444,0,0,.73334],65:[0,.69444,0,0,.73334],66:[0,.69444,0,0,.73334],67:[0,.69444,0,0,.70278],68:[0,.69444,0,0,.79445],69:[0,.69444,0,0,.64167],70:[0,.69444,0,0,.61111],71:[0,.69444,0,0,.73334],72:[0,.69444,0,0,.79445],73:[0,.69444,0,0,.33056],74:[0,.69444,0,0,.51945],75:[0,.69444,0,0,.76389],76:[0,.69444,0,0,.58056],77:[0,.69444,0,0,.97778],78:[0,.69444,0,0,.79445],79:[0,.69444,0,0,.79445],80:[0,.69444,0,0,.70278],81:[.10556,.69444,0,0,.79445],82:[0,.69444,0,0,.70278],83:[0,.69444,0,0,.61111],84:[0,.69444,0,0,.73334],85:[0,.69444,0,0,.76389],86:[0,.69444,.01528,0,.73334],87:[0,.69444,.01528,0,1.03889],88:[0,.69444,0,0,.73334],89:[0,.69444,.0275,0,.73334],90:[0,.69444,0,0,.67223],91:[.25,.75,0,0,.34306],93:[.25,.75,0,0,.34306],94:[0,.69444,0,0,.55],95:[.35,.10833,.03056,0,.55],97:[0,.45833,0,0,.525],98:[0,.69444,0,0,.56111],99:[0,.45833,0,0,.48889],100:[0,.69444,0,0,.56111],101:[0,.45833,0,0,.51111],102:[0,.69444,.07639,0,.33611],103:[.19444,.45833,.01528,0,.55],104:[0,.69444,0,0,.56111],105:[0,.69444,0,0,.25556],106:[.19444,.69444,0,0,.28611],107:[0,.69444,0,0,.53056],108:[0,.69444,0,0,.25556],109:[0,.45833,0,0,.86667],110:[0,.45833,0,0,.56111],111:[0,.45833,0,0,.55],112:[.19444,.45833,0,0,.56111],113:[.19444,.45833,0,0,.56111],114:[0,.45833,.01528,0,.37222],115:[0,.45833,0,0,.42167],116:[0,.58929,0,0,.40417],117:[0,.45833,0,0,.56111],118:[0,.45833,.01528,0,.5],119:[0,.45833,.01528,0,.74445],120:[0,.45833,0,0,.5],121:[.19444,.45833,.01528,0,.5],122:[0,.45833,0,0,.47639],126:[.35,.34444,0,0,.55],160:[0,0,0,0,.25],168:[0,.69444,0,0,.55],176:[0,.69444,0,0,.73334],180:[0,.69444,0,0,.55],184:[.17014,0,0,0,.48889],305:[0,.45833,0,0,.25556],567:[.19444,.45833,0,0,.28611],710:[0,.69444,0,0,.55],711:[0,.63542,0,0,.55],713:[0,.63778,0,0,.55],728:[0,.69444,0,0,.55],729:[0,.69444,0,0,.30556],730:[0,.69444,0,0,.73334],732:[0,.69444,0,0,.55],733:[0,.69444,0,0,.55],915:[0,.69444,0,0,.58056],916:[0,.69444,0,0,.91667],920:[0,.69444,0,0,.85556],923:[0,.69444,0,0,.67223],926:[0,.69444,0,0,.73334],928:[0,.69444,0,0,.79445],931:[0,.69444,0,0,.79445],933:[0,.69444,0,0,.85556],934:[0,.69444,0,0,.79445],936:[0,.69444,0,0,.85556],937:[0,.69444,0,0,.79445],8211:[0,.45833,.03056,0,.55],8212:[0,.45833,.03056,0,1.10001],8216:[0,.69444,0,0,.30556],8217:[0,.69444,0,0,.30556],8220:[0,.69444,0,0,.55834],8221:[0,.69444,0,0,.55834]},"SansSerif-Italic":{32:[0,0,0,0,.25],33:[0,.69444,.05733,0,.31945],34:[0,.69444,.00316,0,.5],35:[.19444,.69444,.05087,0,.83334],36:[.05556,.75,.11156,0,.5],37:[.05556,.75,.03126,0,.83334],38:[0,.69444,.03058,0,.75834],39:[0,.69444,.07816,0,.27778],40:[.25,.75,.13164,0,.38889],41:[.25,.75,.02536,0,.38889],42:[0,.75,.11775,0,.5],43:[.08333,.58333,.02536,0,.77778],44:[.125,.08333,0,0,.27778],45:[0,.44444,.01946,0,.33333],46:[0,.08333,0,0,.27778],47:[.25,.75,.13164,0,.5],48:[0,.65556,.11156,0,.5],49:[0,.65556,.11156,0,.5],50:[0,.65556,.11156,0,.5],51:[0,.65556,.11156,0,.5],52:[0,.65556,.11156,0,.5],53:[0,.65556,.11156,0,.5],54:[0,.65556,.11156,0,.5],55:[0,.65556,.11156,0,.5],56:[0,.65556,.11156,0,.5],57:[0,.65556,.11156,0,.5],58:[0,.44444,.02502,0,.27778],59:[.125,.44444,.02502,0,.27778],61:[-.13,.37,.05087,0,.77778],63:[0,.69444,.11809,0,.47222],64:[0,.69444,.07555,0,.66667],65:[0,.69444,0,0,.66667],66:[0,.69444,.08293,0,.66667],67:[0,.69444,.11983,0,.63889],68:[0,.69444,.07555,0,.72223],69:[0,.69444,.11983,0,.59722],70:[0,.69444,.13372,0,.56945],71:[0,.69444,.11983,0,.66667],72:[0,.69444,.08094,0,.70834],73:[0,.69444,.13372,0,.27778],74:[0,.69444,.08094,0,.47222],75:[0,.69444,.11983,0,.69445],76:[0,.69444,0,0,.54167],77:[0,.69444,.08094,0,.875],78:[0,.69444,.08094,0,.70834],79:[0,.69444,.07555,0,.73611],80:[0,.69444,.08293,0,.63889],81:[.125,.69444,.07555,0,.73611],82:[0,.69444,.08293,0,.64584],83:[0,.69444,.09205,0,.55556],84:[0,.69444,.13372,0,.68056],85:[0,.69444,.08094,0,.6875],86:[0,.69444,.1615,0,.66667],87:[0,.69444,.1615,0,.94445],88:[0,.69444,.13372,0,.66667],89:[0,.69444,.17261,0,.66667],90:[0,.69444,.11983,0,.61111],91:[.25,.75,.15942,0,.28889],93:[.25,.75,.08719,0,.28889],94:[0,.69444,.0799,0,.5],95:[.35,.09444,.08616,0,.5],97:[0,.44444,.00981,0,.48056],98:[0,.69444,.03057,0,.51667],99:[0,.44444,.08336,0,.44445],100:[0,.69444,.09483,0,.51667],101:[0,.44444,.06778,0,.44445],102:[0,.69444,.21705,0,.30556],103:[.19444,.44444,.10836,0,.5],104:[0,.69444,.01778,0,.51667],105:[0,.67937,.09718,0,.23889],106:[.19444,.67937,.09162,0,.26667],107:[0,.69444,.08336,0,.48889],108:[0,.69444,.09483,0,.23889],109:[0,.44444,.01778,0,.79445],110:[0,.44444,.01778,0,.51667],111:[0,.44444,.06613,0,.5],112:[.19444,.44444,.0389,0,.51667],113:[.19444,.44444,.04169,0,.51667],114:[0,.44444,.10836,0,.34167],115:[0,.44444,.0778,0,.38333],116:[0,.57143,.07225,0,.36111],117:[0,.44444,.04169,0,.51667],118:[0,.44444,.10836,0,.46111],119:[0,.44444,.10836,0,.68334],120:[0,.44444,.09169,0,.46111],121:[.19444,.44444,.10836,0,.46111],122:[0,.44444,.08752,0,.43472],126:[.35,.32659,.08826,0,.5],160:[0,0,0,0,.25],168:[0,.67937,.06385,0,.5],176:[0,.69444,0,0,.73752],184:[.17014,0,0,0,.44445],305:[0,.44444,.04169,0,.23889],567:[.19444,.44444,.04169,0,.26667],710:[0,.69444,.0799,0,.5],711:[0,.63194,.08432,0,.5],713:[0,.60889,.08776,0,.5],714:[0,.69444,.09205,0,.5],715:[0,.69444,0,0,.5],728:[0,.69444,.09483,0,.5],729:[0,.67937,.07774,0,.27778],730:[0,.69444,0,0,.73752],732:[0,.67659,.08826,0,.5],733:[0,.69444,.09205,0,.5],915:[0,.69444,.13372,0,.54167],916:[0,.69444,0,0,.83334],920:[0,.69444,.07555,0,.77778],923:[0,.69444,0,0,.61111],926:[0,.69444,.12816,0,.66667],928:[0,.69444,.08094,0,.70834],931:[0,.69444,.11983,0,.72222],933:[0,.69444,.09031,0,.77778],934:[0,.69444,.04603,0,.72222],936:[0,.69444,.09031,0,.77778],937:[0,.69444,.08293,0,.72222],8211:[0,.44444,.08616,0,.5],8212:[0,.44444,.08616,0,1],8216:[0,.69444,.07816,0,.27778],8217:[0,.69444,.07816,0,.27778],8220:[0,.69444,.14205,0,.5],8221:[0,.69444,.00316,0,.5]},"SansSerif-Regular":{32:[0,0,0,0,.25],33:[0,.69444,0,0,.31945],34:[0,.69444,0,0,.5],35:[.19444,.69444,0,0,.83334],36:[.05556,.75,0,0,.5],37:[.05556,.75,0,0,.83334],38:[0,.69444,0,0,.75834],39:[0,.69444,0,0,.27778],40:[.25,.75,0,0,.38889],41:[.25,.75,0,0,.38889],42:[0,.75,0,0,.5],43:[.08333,.58333,0,0,.77778],44:[.125,.08333,0,0,.27778],45:[0,.44444,0,0,.33333],46:[0,.08333,0,0,.27778],47:[.25,.75,0,0,.5],48:[0,.65556,0,0,.5],49:[0,.65556,0,0,.5],50:[0,.65556,0,0,.5],51:[0,.65556,0,0,.5],52:[0,.65556,0,0,.5],53:[0,.65556,0,0,.5],54:[0,.65556,0,0,.5],55:[0,.65556,0,0,.5],56:[0,.65556,0,0,.5],57:[0,.65556,0,0,.5],58:[0,.44444,0,0,.27778],59:[.125,.44444,0,0,.27778],61:[-.13,.37,0,0,.77778],63:[0,.69444,0,0,.47222],64:[0,.69444,0,0,.66667],65:[0,.69444,0,0,.66667],66:[0,.69444,0,0,.66667],67:[0,.69444,0,0,.63889],68:[0,.69444,0,0,.72223],69:[0,.69444,0,0,.59722],70:[0,.69444,0,0,.56945],71:[0,.69444,0,0,.66667],72:[0,.69444,0,0,.70834],73:[0,.69444,0,0,.27778],74:[0,.69444,0,0,.47222],75:[0,.69444,0,0,.69445],76:[0,.69444,0,0,.54167],77:[0,.69444,0,0,.875],78:[0,.69444,0,0,.70834],79:[0,.69444,0,0,.73611],80:[0,.69444,0,0,.63889],81:[.125,.69444,0,0,.73611],82:[0,.69444,0,0,.64584],83:[0,.69444,0,0,.55556],84:[0,.69444,0,0,.68056],85:[0,.69444,0,0,.6875],86:[0,.69444,.01389,0,.66667],87:[0,.69444,.01389,0,.94445],88:[0,.69444,0,0,.66667],89:[0,.69444,.025,0,.66667],90:[0,.69444,0,0,.61111],91:[.25,.75,0,0,.28889],93:[.25,.75,0,0,.28889],94:[0,.69444,0,0,.5],95:[.35,.09444,.02778,0,.5],97:[0,.44444,0,0,.48056],98:[0,.69444,0,0,.51667],99:[0,.44444,0,0,.44445],100:[0,.69444,0,0,.51667],101:[0,.44444,0,0,.44445],102:[0,.69444,.06944,0,.30556],103:[.19444,.44444,.01389,0,.5],104:[0,.69444,0,0,.51667],105:[0,.67937,0,0,.23889],106:[.19444,.67937,0,0,.26667],107:[0,.69444,0,0,.48889],108:[0,.69444,0,0,.23889],109:[0,.44444,0,0,.79445],110:[0,.44444,0,0,.51667],111:[0,.44444,0,0,.5],112:[.19444,.44444,0,0,.51667],113:[.19444,.44444,0,0,.51667],114:[0,.44444,.01389,0,.34167],115:[0,.44444,0,0,.38333],116:[0,.57143,0,0,.36111],117:[0,.44444,0,0,.51667],118:[0,.44444,.01389,0,.46111],119:[0,.44444,.01389,0,.68334],120:[0,.44444,0,0,.46111],121:[.19444,.44444,.01389,0,.46111],122:[0,.44444,0,0,.43472],126:[.35,.32659,0,0,.5],160:[0,0,0,0,.25],168:[0,.67937,0,0,.5],176:[0,.69444,0,0,.66667],184:[.17014,0,0,0,.44445],305:[0,.44444,0,0,.23889],567:[.19444,.44444,0,0,.26667],710:[0,.69444,0,0,.5],711:[0,.63194,0,0,.5],713:[0,.60889,0,0,.5],714:[0,.69444,0,0,.5],715:[0,.69444,0,0,.5],728:[0,.69444,0,0,.5],729:[0,.67937,0,0,.27778],730:[0,.69444,0,0,.66667],732:[0,.67659,0,0,.5],733:[0,.69444,0,0,.5],915:[0,.69444,0,0,.54167],916:[0,.69444,0,0,.83334],920:[0,.69444,0,0,.77778],923:[0,.69444,0,0,.61111],926:[0,.69444,0,0,.66667],928:[0,.69444,0,0,.70834],931:[0,.69444,0,0,.72222],933:[0,.69444,0,0,.77778],934:[0,.69444,0,0,.72222],936:[0,.69444,0,0,.77778],937:[0,.69444,0,0,.72222],8211:[0,.44444,.02778,0,.5],8212:[0,.44444,.02778,0,1],8216:[0,.69444,0,0,.27778],8217:[0,.69444,0,0,.27778],8220:[0,.69444,0,0,.5],8221:[0,.69444,0,0,.5]},"Script-Regular":{32:[0,0,0,0,.25],65:[0,.7,.22925,0,.80253],66:[0,.7,.04087,0,.90757],67:[0,.7,.1689,0,.66619],68:[0,.7,.09371,0,.77443],69:[0,.7,.18583,0,.56162],70:[0,.7,.13634,0,.89544],71:[0,.7,.17322,0,.60961],72:[0,.7,.29694,0,.96919],73:[0,.7,.19189,0,.80907],74:[.27778,.7,.19189,0,1.05159],75:[0,.7,.31259,0,.91364],76:[0,.7,.19189,0,.87373],77:[0,.7,.15981,0,1.08031],78:[0,.7,.3525,0,.9015],79:[0,.7,.08078,0,.73787],80:[0,.7,.08078,0,1.01262],81:[0,.7,.03305,0,.88282],82:[0,.7,.06259,0,.85],83:[0,.7,.19189,0,.86767],84:[0,.7,.29087,0,.74697],85:[0,.7,.25815,0,.79996],86:[0,.7,.27523,0,.62204],87:[0,.7,.27523,0,.80532],88:[0,.7,.26006,0,.94445],89:[0,.7,.2939,0,.70961],90:[0,.7,.24037,0,.8212],160:[0,0,0,0,.25]},"Size1-Regular":{32:[0,0,0,0,.25],40:[.35001,.85,0,0,.45834],41:[.35001,.85,0,0,.45834],47:[.35001,.85,0,0,.57778],91:[.35001,.85,0,0,.41667],92:[.35001,.85,0,0,.57778],93:[.35001,.85,0,0,.41667],123:[.35001,.85,0,0,.58334],125:[.35001,.85,0,0,.58334],160:[0,0,0,0,.25],710:[0,.72222,0,0,.55556],732:[0,.72222,0,0,.55556],770:[0,.72222,0,0,.55556],771:[0,.72222,0,0,.55556],8214:[-99e-5,.601,0,0,.77778],8593:[1e-5,.6,0,0,.66667],8595:[1e-5,.6,0,0,.66667],8657:[1e-5,.6,0,0,.77778],8659:[1e-5,.6,0,0,.77778],8719:[.25001,.75,0,0,.94445],8720:[.25001,.75,0,0,.94445],8721:[.25001,.75,0,0,1.05556],8730:[.35001,.85,0,0,1],8739:[-.00599,.606,0,0,.33333],8741:[-.00599,.606,0,0,.55556],8747:[.30612,.805,.19445,0,.47222],8748:[.306,.805,.19445,0,.47222],8749:[.306,.805,.19445,0,.47222],8750:[.30612,.805,.19445,0,.47222],8896:[.25001,.75,0,0,.83334],8897:[.25001,.75,0,0,.83334],8898:[.25001,.75,0,0,.83334],8899:[.25001,.75,0,0,.83334],8968:[.35001,.85,0,0,.47222],8969:[.35001,.85,0,0,.47222],8970:[.35001,.85,0,0,.47222],8971:[.35001,.85,0,0,.47222],9168:[-99e-5,.601,0,0,.66667],10216:[.35001,.85,0,0,.47222],10217:[.35001,.85,0,0,.47222],10752:[.25001,.75,0,0,1.11111],10753:[.25001,.75,0,0,1.11111],10754:[.25001,.75,0,0,1.11111],10756:[.25001,.75,0,0,.83334],10758:[.25001,.75,0,0,.83334]},"Size2-Regular":{32:[0,0,0,0,.25],40:[.65002,1.15,0,0,.59722],41:[.65002,1.15,0,0,.59722],47:[.65002,1.15,0,0,.81111],91:[.65002,1.15,0,0,.47222],92:[.65002,1.15,0,0,.81111],93:[.65002,1.15,0,0,.47222],123:[.65002,1.15,0,0,.66667],125:[.65002,1.15,0,0,.66667],160:[0,0,0,0,.25],710:[0,.75,0,0,1],732:[0,.75,0,0,1],770:[0,.75,0,0,1],771:[0,.75,0,0,1],8719:[.55001,1.05,0,0,1.27778],8720:[.55001,1.05,0,0,1.27778],8721:[.55001,1.05,0,0,1.44445],8730:[.65002,1.15,0,0,1],8747:[.86225,1.36,.44445,0,.55556],8748:[.862,1.36,.44445,0,.55556],8749:[.862,1.36,.44445,0,.55556],8750:[.86225,1.36,.44445,0,.55556],8896:[.55001,1.05,0,0,1.11111],8897:[.55001,1.05,0,0,1.11111],8898:[.55001,1.05,0,0,1.11111],8899:[.55001,1.05,0,0,1.11111],8968:[.65002,1.15,0,0,.52778],8969:[.65002,1.15,0,0,.52778],8970:[.65002,1.15,0,0,.52778],8971:[.65002,1.15,0,0,.52778],10216:[.65002,1.15,0,0,.61111],10217:[.65002,1.15,0,0,.61111],10752:[.55001,1.05,0,0,1.51112],10753:[.55001,1.05,0,0,1.51112],10754:[.55001,1.05,0,0,1.51112],10756:[.55001,1.05,0,0,1.11111],10758:[.55001,1.05,0,0,1.11111]},"Size3-Regular":{32:[0,0,0,0,.25],40:[.95003,1.45,0,0,.73611],41:[.95003,1.45,0,0,.73611],47:[.95003,1.45,0,0,1.04445],91:[.95003,1.45,0,0,.52778],92:[.95003,1.45,0,0,1.04445],93:[.95003,1.45,0,0,.52778],123:[.95003,1.45,0,0,.75],125:[.95003,1.45,0,0,.75],160:[0,0,0,0,.25],710:[0,.75,0,0,1.44445],732:[0,.75,0,0,1.44445],770:[0,.75,0,0,1.44445],771:[0,.75,0,0,1.44445],8730:[.95003,1.45,0,0,1],8968:[.95003,1.45,0,0,.58334],8969:[.95003,1.45,0,0,.58334],8970:[.95003,1.45,0,0,.58334],8971:[.95003,1.45,0,0,.58334],10216:[.95003,1.45,0,0,.75],10217:[.95003,1.45,0,0,.75]},"Size4-Regular":{32:[0,0,0,0,.25],40:[1.25003,1.75,0,0,.79167],41:[1.25003,1.75,0,0,.79167],47:[1.25003,1.75,0,0,1.27778],91:[1.25003,1.75,0,0,.58334],92:[1.25003,1.75,0,0,1.27778],93:[1.25003,1.75,0,0,.58334],123:[1.25003,1.75,0,0,.80556],125:[1.25003,1.75,0,0,.80556],160:[0,0,0,0,.25],710:[0,.825,0,0,1.8889],732:[0,.825,0,0,1.8889],770:[0,.825,0,0,1.8889],771:[0,.825,0,0,1.8889],8730:[1.25003,1.75,0,0,1],8968:[1.25003,1.75,0,0,.63889],8969:[1.25003,1.75,0,0,.63889],8970:[1.25003,1.75,0,0,.63889],8971:[1.25003,1.75,0,0,.63889],9115:[.64502,1.155,0,0,.875],9116:[1e-5,.6,0,0,.875],9117:[.64502,1.155,0,0,.875],9118:[.64502,1.155,0,0,.875],9119:[1e-5,.6,0,0,.875],9120:[.64502,1.155,0,0,.875],9121:[.64502,1.155,0,0,.66667],9122:[-99e-5,.601,0,0,.66667],9123:[.64502,1.155,0,0,.66667],9124:[.64502,1.155,0,0,.66667],9125:[-99e-5,.601,0,0,.66667],9126:[.64502,1.155,0,0,.66667],9127:[1e-5,.9,0,0,.88889],9128:[.65002,1.15,0,0,.88889],9129:[.90001,0,0,0,.88889],9130:[0,.3,0,0,.88889],9131:[1e-5,.9,0,0,.88889],9132:[.65002,1.15,0,0,.88889],9133:[.90001,0,0,0,.88889],9143:[.88502,.915,0,0,1.05556],10216:[1.25003,1.75,0,0,.80556],10217:[1.25003,1.75,0,0,.80556],57344:[-.00499,.605,0,0,1.05556],57345:[-.00499,.605,0,0,1.05556],57680:[0,.12,0,0,.45],57681:[0,.12,0,0,.45],57682:[0,.12,0,0,.45],57683:[0,.12,0,0,.45]},"Typewriter-Regular":{32:[0,0,0,0,.525],33:[0,.61111,0,0,.525],34:[0,.61111,0,0,.525],35:[0,.61111,0,0,.525],36:[.08333,.69444,0,0,.525],37:[.08333,.69444,0,0,.525],38:[0,.61111,0,0,.525],39:[0,.61111,0,0,.525],40:[.08333,.69444,0,0,.525],41:[.08333,.69444,0,0,.525],42:[0,.52083,0,0,.525],43:[-.08056,.53055,0,0,.525],44:[.13889,.125,0,0,.525],45:[-.08056,.53055,0,0,.525],46:[0,.125,0,0,.525],47:[.08333,.69444,0,0,.525],48:[0,.61111,0,0,.525],49:[0,.61111,0,0,.525],50:[0,.61111,0,0,.525],51:[0,.61111,0,0,.525],52:[0,.61111,0,0,.525],53:[0,.61111,0,0,.525],54:[0,.61111,0,0,.525],55:[0,.61111,0,0,.525],56:[0,.61111,0,0,.525],57:[0,.61111,0,0,.525],58:[0,.43056,0,0,.525],59:[.13889,.43056,0,0,.525],60:[-.05556,.55556,0,0,.525],61:[-.19549,.41562,0,0,.525],62:[-.05556,.55556,0,0,.525],63:[0,.61111,0,0,.525],64:[0,.61111,0,0,.525],65:[0,.61111,0,0,.525],66:[0,.61111,0,0,.525],67:[0,.61111,0,0,.525],68:[0,.61111,0,0,.525],69:[0,.61111,0,0,.525],70:[0,.61111,0,0,.525],71:[0,.61111,0,0,.525],72:[0,.61111,0,0,.525],73:[0,.61111,0,0,.525],74:[0,.61111,0,0,.525],75:[0,.61111,0,0,.525],76:[0,.61111,0,0,.525],77:[0,.61111,0,0,.525],78:[0,.61111,0,0,.525],79:[0,.61111,0,0,.525],80:[0,.61111,0,0,.525],81:[.13889,.61111,0,0,.525],82:[0,.61111,0,0,.525],83:[0,.61111,0,0,.525],84:[0,.61111,0,0,.525],85:[0,.61111,0,0,.525],86:[0,.61111,0,0,.525],87:[0,.61111,0,0,.525],88:[0,.61111,0,0,.525],89:[0,.61111,0,0,.525],90:[0,.61111,0,0,.525],91:[.08333,.69444,0,0,.525],92:[.08333,.69444,0,0,.525],93:[.08333,.69444,0,0,.525],94:[0,.61111,0,0,.525],95:[.09514,0,0,0,.525],96:[0,.61111,0,0,.525],97:[0,.43056,0,0,.525],98:[0,.61111,0,0,.525],99:[0,.43056,0,0,.525],100:[0,.61111,0,0,.525],101:[0,.43056,0,0,.525],102:[0,.61111,0,0,.525],103:[.22222,.43056,0,0,.525],104:[0,.61111,0,0,.525],105:[0,.61111,0,0,.525],106:[.22222,.61111,0,0,.525],107:[0,.61111,0,0,.525],108:[0,.61111,0,0,.525],109:[0,.43056,0,0,.525],110:[0,.43056,0,0,.525],111:[0,.43056,0,0,.525],112:[.22222,.43056,0,0,.525],113:[.22222,.43056,0,0,.525],114:[0,.43056,0,0,.525],115:[0,.43056,0,0,.525],116:[0,.55358,0,0,.525],117:[0,.43056,0,0,.525],118:[0,.43056,0,0,.525],119:[0,.43056,0,0,.525],120:[0,.43056,0,0,.525],121:[.22222,.43056,0,0,.525],122:[0,.43056,0,0,.525],123:[.08333,.69444,0,0,.525],124:[.08333,.69444,0,0,.525],125:[.08333,.69444,0,0,.525],126:[0,.61111,0,0,.525],127:[0,.61111,0,0,.525],160:[0,0,0,0,.525],176:[0,.61111,0,0,.525],184:[.19445,0,0,0,.525],305:[0,.43056,0,0,.525],567:[.22222,.43056,0,0,.525],711:[0,.56597,0,0,.525],713:[0,.56555,0,0,.525],714:[0,.61111,0,0,.525],715:[0,.61111,0,0,.525],728:[0,.61111,0,0,.525],730:[0,.61111,0,0,.525],770:[0,.61111,0,0,.525],771:[0,.61111,0,0,.525],776:[0,.61111,0,0,.525],915:[0,.61111,0,0,.525],916:[0,.61111,0,0,.525],920:[0,.61111,0,0,.525],923:[0,.61111,0,0,.525],926:[0,.61111,0,0,.525],928:[0,.61111,0,0,.525],931:[0,.61111,0,0,.525],933:[0,.61111,0,0,.525],934:[0,.61111,0,0,.525],936:[0,.61111,0,0,.525],937:[0,.61111,0,0,.525],8216:[0,.61111,0,0,.525],8217:[0,.61111,0,0,.525],8242:[0,.61111,0,0,.525],9251:[.11111,.21944,0,0,.525]}};const Bi={slant:[.25,.25,.25],space:[0,0,0],stretch:[0,0,0],shrink:[0,0,0],xHeight:[.431,.431,.431],quad:[1,1.171,1.472],extraSpace:[0,0,0],num1:[.677,.732,.925],num2:[.394,.384,.387],num3:[.444,.471,.504],denom1:[.686,.752,1.025],denom2:[.345,.344,.532],sup1:[.413,.503,.504],sup2:[.363,.431,.404],sup3:[.289,.286,.294],sub1:[.15,.143,.2],sub2:[.247,.286,.4],supDrop:[.386,.353,.494],subDrop:[.05,.071,.1],delim1:[2.39,1.7,1.98],delim2:[1.01,1.157,1.42],axisHeight:[.25,.25,.25],defaultRuleThickness:[.04,.049,.049],bigOpSpacing1:[.111,.111,.111],bigOpSpacing2:[.166,.166,.166],bigOpSpacing3:[.2,.2,.2],bigOpSpacing4:[.6,.611,.611],bigOpSpacing5:[.1,.143,.143],sqrtRuleThickness:[.04,.04,.04],ptPerEm:[10,10,10],doubleRuleSep:[.2,.2,.2],arrayRuleWidth:[.04,.04,.04],fboxsep:[.3,.3,.3],fboxrule:[.04,.04,.04]},Pl={Å:"A",Ð:"D",Þ:"o",å:"a",ð:"d",þ:"o",А:"A",Б:"B",В:"B",Г:"F",Д:"A",Е:"E",Ж:"K",З:"3",И:"N",Й:"N",К:"K",Л:"N",М:"M",Н:"H",О:"O",П:"N",Р:"P",С:"C",Т:"T",У:"y",Ф:"O",Х:"X",Ц:"U",Ч:"h",Ш:"W",Щ:"W",Ъ:"B",Ы:"X",Ь:"B",Э:"3",Ю:"X",Я:"R",а:"a",б:"b",в:"a",г:"r",д:"y",е:"e",ж:"m",з:"e",и:"n",й:"n",к:"n",л:"n",м:"m",н:"n",о:"o",п:"n",р:"p",с:"c",т:"o",у:"y",ф:"b",х:"x",ц:"n",ч:"n",ш:"w",щ:"w",ъ:"a",ы:"m",ь:"a",э:"e",ю:"m",я:"r"};function Km(u,s){gn[u]=s}function Fu(u,s,o){if(!gn[s])throw new Error("Font metrics not found for font: "+s+".");let f=u.charCodeAt(0),d=gn[s][f];if(!d&&u[0]in Pl&&(f=Pl[u[0]].charCodeAt(0),d=gn[s][f]),!d&&o==="text"&&gt(f)&&(d=gn[s][77]),d)return{depth:d[0],height:d[1],italic:d[2],skew:d[3],width:d[4]}}const Ru={};function Xm(u){let s;if(u>=5?s=0:u>=3?s=1:s=2,!Ru[s]){const o=Ru[s]={cssEmPerMu:Bi.quad[s]/18};for(const f in Bi)Bi.hasOwnProperty(f)&&(o[f]=Bi[f][s])}return Ru[s]}const qi={math:{},text:{}};var I0=qi;function g(u,s,o,f,d,v){qi[u][d]={font:s,group:o,replace:f},v&&f&&(qi[u][f]=qi[u][d])}const x="math",le="text",k="main",N="ams",k0="accent-token",Ce="bin",xt="close",ea="inner",Fe="mathord",H0="op-token",Rt="open",Ea="punct",R="rel",Pn="spacing",P="textord";g(x,k,R,"≡","\\equiv",!0),g(x,k,R,"≺","\\prec",!0),g(x,k,R,"≻","\\succ",!0),g(x,k,R,"∼","\\sim",!0),g(x,k,R,"⊥","\\perp"),g(x,k,R,"⪯","\\preceq",!0),g(x,k,R,"⪰","\\succeq",!0),g(x,k,R,"≃","\\simeq",!0),g(x,k,R,"∣","\\mid",!0),g(x,k,R,"≪","\\ll",!0),g(x,k,R,"≫","\\gg",!0),g(x,k,R,"≍","\\asymp",!0),g(x,k,R,"∥","\\parallel"),g(x,k,R,"⋈","\\bowtie",!0),g(x,k,R,"⌣","\\smile",!0),g(x,k,R,"⊑","\\sqsubseteq",!0),g(x,k,R,"⊒","\\sqsupseteq",!0),g(x,k,R,"≐","\\doteq",!0),g(x,k,R,"⌢","\\frown",!0),g(x,k,R,"∋","\\ni",!0),g(x,k,R,"∝","\\propto",!0),g(x,k,R,"⊢","\\vdash",!0),g(x,k,R,"⊣","\\dashv",!0),g(x,k,R,"∋","\\owns"),g(x,k,Ea,".","\\ldotp"),g(x,k,Ea,"⋅","\\cdotp"),g(x,k,Ea,"⋅","·"),g(le,k,P,"⋅","·"),g(x,k,P,"#","\\#"),g(le,k,P,"#","\\#"),g(x,k,P,"&","\\&"),g(le,k,P,"&","\\&"),g(x,k,P,"ℵ","\\aleph",!0),g(x,k,P,"∀","\\forall",!0),g(x,k,P,"ℏ","\\hbar",!0),g(x,k,P,"∃","\\exists",!0),g(x,k,P,"∇","\\nabla",!0),g(x,k,P,"♭","\\flat",!0),g(x,k,P,"ℓ","\\ell",!0),g(x,k,P,"♮","\\natural",!0),g(x,k,P,"♣","\\clubsuit",!0),g(x,k,P,"℘","\\wp",!0),g(x,k,P,"♯","\\sharp",!0),g(x,k,P,"♢","\\diamondsuit",!0),g(x,k,P,"ℜ","\\Re",!0),g(x,k,P,"♡","\\heartsuit",!0),g(x,k,P,"ℑ","\\Im",!0),g(x,k,P,"♠","\\spadesuit",!0),g(x,k,P,"§","\\S",!0),g(le,k,P,"§","\\S"),g(x,k,P,"¶","\\P",!0),g(le,k,P,"¶","\\P"),g(x,k,P,"†","\\dag"),g(le,k,P,"†","\\dag"),g(le,k,P,"†","\\textdagger"),g(x,k,P,"‡","\\ddag"),g(le,k,P,"‡","\\ddag"),g(le,k,P,"‡","\\textdaggerdbl"),g(x,k,xt,"⎱","\\rmoustache",!0),g(x,k,Rt,"⎰","\\lmoustache",!0),g(x,k,xt,"⟯","\\rgroup",!0),g(x,k,Rt,"⟮","\\lgroup",!0),g(x,k,Ce,"∓","\\mp",!0),g(x,k,Ce,"⊖","\\ominus",!0),g(x,k,Ce,"⊎","\\uplus",!0),g(x,k,Ce,"⊓","\\sqcap",!0),g(x,k,Ce,"∗","\\ast"),g(x,k,Ce,"⊔","\\sqcup",!0),g(x,k,Ce,"◯","\\bigcirc",!0),g(x,k,Ce,"∙","\\bullet",!0),g(x,k,Ce,"‡","\\ddagger"),g(x,k,Ce,"≀","\\wr",!0),g(x,k,Ce,"⨿","\\amalg"),g(x,k,Ce,"&","\\And"),g(x,k,R,"⟵","\\longleftarrow",!0),g(x,k,R,"⇐","\\Leftarrow",!0),g(x,k,R,"⟸","\\Longleftarrow",!0),g(x,k,R,"⟶","\\longrightarrow",!0),g(x,k,R,"⇒","\\Rightarrow",!0),g(x,k,R,"⟹","\\Longrightarrow",!0),g(x,k,R,"↔","\\leftrightarrow",!0),g(x,k,R,"⟷","\\longleftrightarrow",!0),g(x,k,R,"⇔","\\Leftrightarrow",!0),g(x,k,R,"⟺","\\Longleftrightarrow",!0),g(x,k,R,"↦","\\mapsto",!0),g(x,k,R,"⟼","\\longmapsto",!0),g(x,k,R,"↗","\\nearrow",!0),g(x,k,R,"↩","\\hookleftarrow",!0),g(x,k,R,"↪","\\hookrightarrow",!0),g(x,k,R,"↘","\\searrow",!0),g(x,k,R,"↼","\\leftharpoonup",!0),g(x,k,R,"⇀","\\rightharpoonup",!0),g(x,k,R,"↙","\\swarrow",!0),g(x,k,R,"↽","\\leftharpoondown",!0),g(x,k,R,"⇁","\\rightharpoondown",!0),g(x,k,R,"↖","\\nwarrow",!0),g(x,k,R,"⇌","\\rightleftharpoons",!0),g(x,N,R,"≮","\\nless",!0),g(x,N,R,"","\\@nleqslant"),g(x,N,R,"","\\@nleqq"),g(x,N,R,"⪇","\\lneq",!0),g(x,N,R,"≨","\\lneqq",!0),g(x,N,R,"","\\@lvertneqq"),g(x,N,R,"⋦","\\lnsim",!0),g(x,N,R,"⪉","\\lnapprox",!0),g(x,N,R,"⊀","\\nprec",!0),g(x,N,R,"⋠","\\npreceq",!0),g(x,N,R,"⋨","\\precnsim",!0),g(x,N,R,"⪹","\\precnapprox",!0),g(x,N,R,"≁","\\nsim",!0),g(x,N,R,"","\\@nshortmid"),g(x,N,R,"∤","\\nmid",!0),g(x,N,R,"⊬","\\nvdash",!0),g(x,N,R,"⊭","\\nvDash",!0),g(x,N,R,"⋪","\\ntriangleleft"),g(x,N,R,"⋬","\\ntrianglelefteq",!0),g(x,N,R,"⊊","\\subsetneq",!0),g(x,N,R,"","\\@varsubsetneq"),g(x,N,R,"⫋","\\subsetneqq",!0),g(x,N,R,"","\\@varsubsetneqq"),g(x,N,R,"≯","\\ngtr",!0),g(x,N,R,"","\\@ngeqslant"),g(x,N,R,"","\\@ngeqq"),g(x,N,R,"⪈","\\gneq",!0),g(x,N,R,"≩","\\gneqq",!0),g(x,N,R,"","\\@gvertneqq"),g(x,N,R,"⋧","\\gnsim",!0),g(x,N,R,"⪊","\\gnapprox",!0),g(x,N,R,"⊁","\\nsucc",!0),g(x,N,R,"⋡","\\nsucceq",!0),g(x,N,R,"⋩","\\succnsim",!0),g(x,N,R,"⪺","\\succnapprox",!0),g(x,N,R,"≆","\\ncong",!0),g(x,N,R,"","\\@nshortparallel"),g(x,N,R,"∦","\\nparallel",!0),g(x,N,R,"⊯","\\nVDash",!0),g(x,N,R,"⋫","\\ntriangleright"),g(x,N,R,"⋭","\\ntrianglerighteq",!0),g(x,N,R,"","\\@nsupseteqq"),g(x,N,R,"⊋","\\supsetneq",!0),g(x,N,R,"","\\@varsupsetneq"),g(x,N,R,"⫌","\\supsetneqq",!0),g(x,N,R,"","\\@varsupsetneqq"),g(x,N,R,"⊮","\\nVdash",!0),g(x,N,R,"⪵","\\precneqq",!0),g(x,N,R,"⪶","\\succneqq",!0),g(x,N,R,"","\\@nsubseteqq"),g(x,N,Ce,"⊴","\\unlhd"),g(x,N,Ce,"⊵","\\unrhd"),g(x,N,R,"↚","\\nleftarrow",!0),g(x,N,R,"↛","\\nrightarrow",!0),g(x,N,R,"⇍","\\nLeftarrow",!0),g(x,N,R,"⇏","\\nRightarrow",!0),g(x,N,R,"↮","\\nleftrightarrow",!0),g(x,N,R,"⇎","\\nLeftrightarrow",!0),g(x,N,R,"△","\\vartriangle"),g(x,N,P,"ℏ","\\hslash"),g(x,N,P,"▽","\\triangledown"),g(x,N,P,"◊","\\lozenge"),g(x,N,P,"Ⓢ","\\circledS"),g(x,N,P,"®","\\circledR"),g(le,N,P,"®","\\circledR"),g(x,N,P,"∡","\\measuredangle",!0),g(x,N,P,"∄","\\nexists"),g(x,N,P,"℧","\\mho"),g(x,N,P,"Ⅎ","\\Finv",!0),g(x,N,P,"⅁","\\Game",!0),g(x,N,P,"‵","\\backprime"),g(x,N,P,"▲","\\blacktriangle"),g(x,N,P,"▼","\\blacktriangledown"),g(x,N,P,"■","\\blacksquare"),g(x,N,P,"⧫","\\blacklozenge"),g(x,N,P,"★","\\bigstar"),g(x,N,P,"∢","\\sphericalangle",!0),g(x,N,P,"∁","\\complement",!0),g(x,N,P,"ð","\\eth",!0),g(le,k,P,"ð","ð"),g(x,N,P,"╱","\\diagup"),g(x,N,P,"╲","\\diagdown"),g(x,N,P,"□","\\square"),g(x,N,P,"□","\\Box"),g(x,N,P,"◊","\\Diamond"),g(x,N,P,"¥","\\yen",!0),g(le,N,P,"¥","\\yen",!0),g(x,N,P,"✓","\\checkmark",!0),g(le,N,P,"✓","\\checkmark"),g(x,N,P,"ℶ","\\beth",!0),g(x,N,P,"ℸ","\\daleth",!0),g(x,N,P,"ℷ","\\gimel",!0),g(x,N,P,"ϝ","\\digamma",!0),g(x,N,P,"ϰ","\\varkappa"),g(x,N,Rt,"┌","\\@ulcorner",!0),g(x,N,xt,"┐","\\@urcorner",!0),g(x,N,Rt,"└","\\@llcorner",!0),g(x,N,xt,"┘","\\@lrcorner",!0),g(x,N,R,"≦","\\leqq",!0),g(x,N,R,"⩽","\\leqslant",!0),g(x,N,R,"⪕","\\eqslantless",!0),g(x,N,R,"≲","\\lesssim",!0),g(x,N,R,"⪅","\\lessapprox",!0),g(x,N,R,"≊","\\approxeq",!0),g(x,N,Ce,"⋖","\\lessdot"),g(x,N,R,"⋘","\\lll",!0),g(x,N,R,"≶","\\lessgtr",!0),g(x,N,R,"⋚","\\lesseqgtr",!0),g(x,N,R,"⪋","\\lesseqqgtr",!0),g(x,N,R,"≑","\\doteqdot"),g(x,N,R,"≓","\\risingdotseq",!0),g(x,N,R,"≒","\\fallingdotseq",!0),g(x,N,R,"∽","\\backsim",!0),g(x,N,R,"⋍","\\backsimeq",!0),g(x,N,R,"⫅","\\subseteqq",!0),g(x,N,R,"⋐","\\Subset",!0),g(x,N,R,"⊏","\\sqsubset",!0),g(x,N,R,"≼","\\preccurlyeq",!0),g(x,N,R,"⋞","\\curlyeqprec",!0),g(x,N,R,"≾","\\precsim",!0),g(x,N,R,"⪷","\\precapprox",!0),g(x,N,R,"⊲","\\vartriangleleft"),g(x,N,R,"⊴","\\trianglelefteq"),g(x,N,R,"⊨","\\vDash",!0),g(x,N,R,"⊪","\\Vvdash",!0),g(x,N,R,"⌣","\\smallsmile"),g(x,N,R,"⌢","\\smallfrown"),g(x,N,R,"≏","\\bumpeq",!0),g(x,N,R,"≎","\\Bumpeq",!0),g(x,N,R,"≧","\\geqq",!0),g(x,N,R,"⩾","\\geqslant",!0),g(x,N,R,"⪖","\\eqslantgtr",!0),g(x,N,R,"≳","\\gtrsim",!0),g(x,N,R,"⪆","\\gtrapprox",!0),g(x,N,Ce,"⋗","\\gtrdot"),g(x,N,R,"⋙","\\ggg",!0),g(x,N,R,"≷","\\gtrless",!0),g(x,N,R,"⋛","\\gtreqless",!0),g(x,N,R,"⪌","\\gtreqqless",!0),g(x,N,R,"≖","\\eqcirc",!0),g(x,N,R,"≗","\\circeq",!0),g(x,N,R,"≜","\\triangleq",!0),g(x,N,R,"∼","\\thicksim"),g(x,N,R,"≈","\\thickapprox"),g(x,N,R,"⫆","\\supseteqq",!0),g(x,N,R,"⋑","\\Supset",!0),g(x,N,R,"⊐","\\sqsupset",!0),g(x,N,R,"≽","\\succcurlyeq",!0),g(x,N,R,"⋟","\\curlyeqsucc",!0),g(x,N,R,"≿","\\succsim",!0),g(x,N,R,"⪸","\\succapprox",!0),g(x,N,R,"⊳","\\vartriangleright"),g(x,N,R,"⊵","\\trianglerighteq"),g(x,N,R,"⊩","\\Vdash",!0),g(x,N,R,"∣","\\shortmid"),g(x,N,R,"∥","\\shortparallel"),g(x,N,R,"≬","\\between",!0),g(x,N,R,"⋔","\\pitchfork",!0),g(x,N,R,"∝","\\varpropto"),g(x,N,R,"◀","\\blacktriangleleft"),g(x,N,R,"∴","\\therefore",!0),g(x,N,R,"∍","\\backepsilon"),g(x,N,R,"▶","\\blacktriangleright"),g(x,N,R,"∵","\\because",!0),g(x,N,R,"⋘","\\llless"),g(x,N,R,"⋙","\\gggtr"),g(x,N,Ce,"⊲","\\lhd"),g(x,N,Ce,"⊳","\\rhd"),g(x,N,R,"≂","\\eqsim",!0),g(x,k,R,"⋈","\\Join"),g(x,N,R,"≑","\\Doteq",!0),g(x,N,Ce,"∔","\\dotplus",!0),g(x,N,Ce,"∖","\\smallsetminus"),g(x,N,Ce,"⋒","\\Cap",!0),g(x,N,Ce,"⋓","\\Cup",!0),g(x,N,Ce,"⩞","\\doublebarwedge",!0),g(x,N,Ce,"⊟","\\boxminus",!0),g(x,N,Ce,"⊞","\\boxplus",!0),g(x,N,Ce,"⋇","\\divideontimes",!0),g(x,N,Ce,"⋉","\\ltimes",!0),g(x,N,Ce,"⋊","\\rtimes",!0),g(x,N,Ce,"⋋","\\leftthreetimes",!0),g(x,N,Ce,"⋌","\\rightthreetimes",!0),g(x,N,Ce,"⋏","\\curlywedge",!0),g(x,N,Ce,"⋎","\\curlyvee",!0),g(x,N,Ce,"⊝","\\circleddash",!0),g(x,N,Ce,"⊛","\\circledast",!0),g(x,N,Ce,"⋅","\\centerdot"),g(x,N,Ce,"⊺","\\intercal",!0),g(x,N,Ce,"⋒","\\doublecap"),g(x,N,Ce,"⋓","\\doublecup"),g(x,N,Ce,"⊠","\\boxtimes",!0),g(x,N,R,"⇢","\\dashrightarrow",!0),g(x,N,R,"⇠","\\dashleftarrow",!0),g(x,N,R,"⇇","\\leftleftarrows",!0),g(x,N,R,"⇆","\\leftrightarrows",!0),g(x,N,R,"⇚","\\Lleftarrow",!0),g(x,N,R,"↞","\\twoheadleftarrow",!0),g(x,N,R,"↢","\\leftarrowtail",!0),g(x,N,R,"↫","\\looparrowleft",!0),g(x,N,R,"⇋","\\leftrightharpoons",!0),g(x,N,R,"↶","\\curvearrowleft",!0),g(x,N,R,"↺","\\circlearrowleft",!0),g(x,N,R,"↰","\\Lsh",!0),g(x,N,R,"⇈","\\upuparrows",!0),g(x,N,R,"↿","\\upharpoonleft",!0),g(x,N,R,"⇃","\\downharpoonleft",!0),g(x,k,R,"⊶","\\origof",!0),g(x,k,R,"⊷","\\imageof",!0),g(x,N,R,"⊸","\\multimap",!0),g(x,N,R,"↭","\\leftrightsquigarrow",!0),g(x,N,R,"⇉","\\rightrightarrows",!0),g(x,N,R,"⇄","\\rightleftarrows",!0),g(x,N,R,"↠","\\twoheadrightarrow",!0),g(x,N,R,"↣","\\rightarrowtail",!0),g(x,N,R,"↬","\\looparrowright",!0),g(x,N,R,"↷","\\curvearrowright",!0),g(x,N,R,"↻","\\circlearrowright",!0),g(x,N,R,"↱","\\Rsh",!0),g(x,N,R,"⇊","\\downdownarrows",!0),g(x,N,R,"↾","\\upharpoonright",!0),g(x,N,R,"⇂","\\downharpoonright",!0),g(x,N,R,"⇝","\\rightsquigarrow",!0),g(x,N,R,"⇝","\\leadsto"),g(x,N,R,"⇛","\\Rrightarrow",!0),g(x,N,R,"↾","\\restriction"),g(x,k,P,"‘","`"),g(x,k,P,"$","\\$"),g(le,k,P,"$","\\$"),g(le,k,P,"$","\\textdollar"),g(x,k,P,"%","\\%"),g(le,k,P,"%","\\%"),g(x,k,P,"_","\\_"),g(le,k,P,"_","\\_"),g(le,k,P,"_","\\textunderscore"),g(x,k,P,"∠","\\angle",!0),g(x,k,P,"∞","\\infty",!0),g(x,k,P,"′","\\prime"),g(x,k,P,"△","\\triangle"),g(x,k,P,"Γ","\\Gamma",!0),g(x,k,P,"Δ","\\Delta",!0),g(x,k,P,"Θ","\\Theta",!0),g(x,k,P,"Λ","\\Lambda",!0),g(x,k,P,"Ξ","\\Xi",!0),g(x,k,P,"Π","\\Pi",!0),g(x,k,P,"Σ","\\Sigma",!0),g(x,k,P,"Υ","\\Upsilon",!0),g(x,k,P,"Φ","\\Phi",!0),g(x,k,P,"Ψ","\\Psi",!0),g(x,k,P,"Ω","\\Omega",!0),g(x,k,P,"A","Α"),g(x,k,P,"B","Β"),g(x,k,P,"E","Ε"),g(x,k,P,"Z","Ζ"),g(x,k,P,"H","Η"),g(x,k,P,"I","Ι"),g(x,k,P,"K","Κ"),g(x,k,P,"M","Μ"),g(x,k,P,"N","Ν"),g(x,k,P,"O","Ο"),g(x,k,P,"P","Ρ"),g(x,k,P,"T","Τ"),g(x,k,P,"X","Χ"),g(x,k,P,"¬","\\neg",!0),g(x,k,P,"¬","\\lnot"),g(x,k,P,"⊤","\\top"),g(x,k,P,"⊥","\\bot"),g(x,k,P,"∅","\\emptyset"),g(x,N,P,"∅","\\varnothing"),g(x,k,Fe,"α","\\alpha",!0),g(x,k,Fe,"β","\\beta",!0),g(x,k,Fe,"γ","\\gamma",!0),g(x,k,Fe,"δ","\\delta",!0),g(x,k,Fe,"ϵ","\\epsilon",!0),g(x,k,Fe,"ζ","\\zeta",!0),g(x,k,Fe,"η","\\eta",!0),g(x,k,Fe,"θ","\\theta",!0),g(x,k,Fe,"ι","\\iota",!0),g(x,k,Fe,"κ","\\kappa",!0),g(x,k,Fe,"λ","\\lambda",!0),g(x,k,Fe,"μ","\\mu",!0),g(x,k,Fe,"ν","\\nu",!0),g(x,k,Fe,"ξ","\\xi",!0),g(x,k,Fe,"ο","\\omicron",!0),g(x,k,Fe,"π","\\pi",!0),g(x,k,Fe,"ρ","\\rho",!0),g(x,k,Fe,"σ","\\sigma",!0),g(x,k,Fe,"τ","\\tau",!0),g(x,k,Fe,"υ","\\upsilon",!0),g(x,k,Fe,"ϕ","\\phi",!0),g(x,k,Fe,"χ","\\chi",!0),g(x,k,Fe,"ψ","\\psi",!0),g(x,k,Fe,"ω","\\omega",!0),g(x,k,Fe,"ε","\\varepsilon",!0),g(x,k,Fe,"ϑ","\\vartheta",!0),g(x,k,Fe,"ϖ","\\varpi",!0),g(x,k,Fe,"ϱ","\\varrho",!0),g(x,k,Fe,"ς","\\varsigma",!0),g(x,k,Fe,"φ","\\varphi",!0),g(x,k,Ce,"∗","*",!0),g(x,k,Ce,"+","+"),g(x,k,Ce,"−","-",!0),g(x,k,Ce,"⋅","\\cdot",!0),g(x,k,Ce,"∘","\\circ",!0),g(x,k,Ce,"÷","\\div",!0),g(x,k,Ce,"±","\\pm",!0),g(x,k,Ce,"×","\\times",!0),g(x,k,Ce,"∩","\\cap",!0),g(x,k,Ce,"∪","\\cup",!0),g(x,k,Ce,"∖","\\setminus",!0),g(x,k,Ce,"∧","\\land"),g(x,k,Ce,"∨","\\lor"),g(x,k,Ce,"∧","\\wedge",!0),g(x,k,Ce,"∨","\\vee",!0),g(x,k,P,"√","\\surd"),g(x,k,Rt,"⟨","\\langle",!0),g(x,k,Rt,"∣","\\lvert"),g(x,k,Rt,"∥","\\lVert"),g(x,k,xt,"?","?"),g(x,k,xt,"!","!"),g(x,k,xt,"⟩","\\rangle",!0),g(x,k,xt,"∣","\\rvert"),g(x,k,xt,"∥","\\rVert"),g(x,k,R,"=","="),g(x,k,R,":",":"),g(x,k,R,"≈","\\approx",!0),g(x,k,R,"≅","\\cong",!0),g(x,k,R,"≥","\\ge"),g(x,k,R,"≥","\\geq",!0),g(x,k,R,"←","\\gets"),g(x,k,R,">","\\gt",!0),g(x,k,R,"∈","\\in",!0),g(x,k,R,"","\\@not"),g(x,k,R,"⊂","\\subset",!0),g(x,k,R,"⊃","\\supset",!0),g(x,k,R,"⊆","\\subseteq",!0),g(x,k,R,"⊇","\\supseteq",!0),g(x,N,R,"⊈","\\nsubseteq",!0),g(x,N,R,"⊉","\\nsupseteq",!0),g(x,k,R,"⊨","\\models"),g(x,k,R,"←","\\leftarrow",!0),g(x,k,R,"≤","\\le"),g(x,k,R,"≤","\\leq",!0),g(x,k,R,"<","\\lt",!0),g(x,k,R,"→","\\rightarrow",!0),g(x,k,R,"→","\\to"),g(x,N,R,"≱","\\ngeq",!0),g(x,N,R,"≰","\\nleq",!0),g(x,k,Pn," ","\\ "),g(x,k,Pn," ","\\space"),g(x,k,Pn," ","\\nobreakspace"),g(le,k,Pn," ","\\ "),g(le,k,Pn," "," "),g(le,k,Pn," ","\\space"),g(le,k,Pn," ","\\nobreakspace"),g(x,k,Pn,"","\\nobreak"),g(x,k,Pn,"","\\allowbreak"),g(x,k,Ea,",",","),g(x,k,Ea,";",";"),g(x,N,Ce,"⊼","\\barwedge",!0),g(x,N,Ce,"⊻","\\veebar",!0),g(x,k,Ce,"⊙","\\odot",!0),g(x,k,Ce,"⊕","\\oplus",!0),g(x,k,Ce,"⊗","\\otimes",!0),g(x,k,P,"∂","\\partial",!0),g(x,k,Ce,"⊘","\\oslash",!0),g(x,N,Ce,"⊚","\\circledcirc",!0),g(x,N,Ce,"⊡","\\boxdot",!0),g(x,k,Ce,"△","\\bigtriangleup"),g(x,k,Ce,"▽","\\bigtriangledown"),g(x,k,Ce,"†","\\dagger"),g(x,k,Ce,"⋄","\\diamond"),g(x,k,Ce,"⋆","\\star"),g(x,k,Ce,"◃","\\triangleleft"),g(x,k,Ce,"▹","\\triangleright"),g(x,k,Rt,"{","\\{"),g(le,k,P,"{","\\{"),g(le,k,P,"{","\\textbraceleft"),g(x,k,xt,"}","\\}"),g(le,k,P,"}","\\}"),g(le,k,P,"}","\\textbraceright"),g(x,k,Rt,"{","\\lbrace"),g(x,k,xt,"}","\\rbrace"),g(x,k,Rt,"[","\\lbrack",!0),g(le,k,P,"[","\\lbrack",!0),g(x,k,xt,"]","\\rbrack",!0),g(le,k,P,"]","\\rbrack",!0),g(x,k,Rt,"(","\\lparen",!0),g(x,k,xt,")","\\rparen",!0),g(le,k,P,"<","\\textless",!0),g(le,k,P,">","\\textgreater",!0),g(x,k,Rt,"⌊","\\lfloor",!0),g(x,k,xt,"⌋","\\rfloor",!0),g(x,k,Rt,"⌈","\\lceil",!0),g(x,k,xt,"⌉","\\rceil",!0),g(x,k,P,"\\","\\backslash"),g(x,k,P,"∣","|"),g(x,k,P,"∣","\\vert"),g(le,k,P,"|","\\textbar",!0),g(x,k,P,"∥","\\|"),g(x,k,P,"∥","\\Vert"),g(le,k,P,"∥","\\textbardbl"),g(le,k,P,"~","\\textasciitilde"),g(le,k,P,"\\","\\textbackslash"),g(le,k,P,"^","\\textasciicircum"),g(x,k,R,"↑","\\uparrow",!0),g(x,k,R,"⇑","\\Uparrow",!0),g(x,k,R,"↓","\\downarrow",!0),g(x,k,R,"⇓","\\Downarrow",!0),g(x,k,R,"↕","\\updownarrow",!0),g(x,k,R,"⇕","\\Updownarrow",!0),g(x,k,H0,"∐","\\coprod"),g(x,k,H0,"⋁","\\bigvee"),g(x,k,H0,"⋀","\\bigwedge"),g(x,k,H0,"⨄","\\biguplus"),g(x,k,H0,"⋂","\\bigcap"),g(x,k,H0,"⋃","\\bigcup"),g(x,k,H0,"∫","\\int"),g(x,k,H0,"∫","\\intop"),g(x,k,H0,"∬","\\iint"),g(x,k,H0,"∭","\\iiint"),g(x,k,H0,"∏","\\prod"),g(x,k,H0,"∑","\\sum"),g(x,k,H0,"⨂","\\bigotimes"),g(x,k,H0,"⨁","\\bigoplus"),g(x,k,H0,"⨀","\\bigodot"),g(x,k,H0,"∮","\\oint"),g(x,k,H0,"∯","\\oiint"),g(x,k,H0,"∰","\\oiiint"),g(x,k,H0,"⨆","\\bigsqcup"),g(x,k,H0,"∫","\\smallint"),g(le,k,ea,"…","\\textellipsis"),g(x,k,ea,"…","\\mathellipsis"),g(le,k,ea,"…","\\ldots",!0),g(x,k,ea,"…","\\ldots",!0),g(x,k,ea,"⋯","\\@cdots",!0),g(x,k,ea,"⋱","\\ddots",!0),g(x,k,P,"⋮","\\varvdots"),g(le,k,P,"⋮","\\varvdots"),g(x,k,k0,"ˊ","\\acute"),g(x,k,k0,"ˋ","\\grave"),g(x,k,k0,"¨","\\ddot"),g(x,k,k0,"~","\\tilde"),g(x,k,k0,"ˉ","\\bar"),g(x,k,k0,"˘","\\breve"),g(x,k,k0,"ˇ","\\check"),g(x,k,k0,"^","\\hat"),g(x,k,k0,"⃗","\\vec"),g(x,k,k0,"˙","\\dot"),g(x,k,k0,"˚","\\mathring"),g(x,k,Fe,"","\\@imath"),g(x,k,Fe,"","\\@jmath"),g(x,k,P,"ı","ı"),g(x,k,P,"ȷ","ȷ"),g(le,k,P,"ı","\\i",!0),g(le,k,P,"ȷ","\\j",!0),g(le,k,P,"ß","\\ss",!0),g(le,k,P,"æ","\\ae",!0),g(le,k,P,"œ","\\oe",!0),g(le,k,P,"ø","\\o",!0),g(le,k,P,"Æ","\\AE",!0),g(le,k,P,"Œ","\\OE",!0),g(le,k,P,"Ø","\\O",!0),g(le,k,k0,"ˊ","\\'"),g(le,k,k0,"ˋ","\\`"),g(le,k,k0,"ˆ","\\^"),g(le,k,k0,"˜","\\~"),g(le,k,k0,"ˉ","\\="),g(le,k,k0,"˘","\\u"),g(le,k,k0,"˙","\\."),g(le,k,k0,"¸","\\c"),g(le,k,k0,"˚","\\r"),g(le,k,k0,"ˇ","\\v"),g(le,k,k0,"¨",'\\"'),g(le,k,k0,"˝","\\H"),g(le,k,k0,"◯","\\textcircled");const Ol={"--":!0,"---":!0,"``":!0,"''":!0};g(le,k,P,"–","--",!0),g(le,k,P,"–","\\textendash"),g(le,k,P,"—","---",!0),g(le,k,P,"—","\\textemdash"),g(le,k,P,"‘","`",!0),g(le,k,P,"‘","\\textquoteleft"),g(le,k,P,"’","'",!0),g(le,k,P,"’","\\textquoteright"),g(le,k,P,"“","``",!0),g(le,k,P,"“","\\textquotedblleft"),g(le,k,P,"”","''",!0),g(le,k,P,"”","\\textquotedblright"),g(x,k,P,"°","\\degree",!0),g(le,k,P,"°","\\degree"),g(le,k,P,"°","\\textdegree",!0),g(x,k,P,"£","\\pounds"),g(x,k,P,"£","\\mathsterling",!0),g(le,k,P,"£","\\pounds"),g(le,k,P,"£","\\textsterling",!0),g(x,N,P,"✠","\\maltese"),g(le,N,P,"✠","\\maltese");const Hl='0123456789/@."';for(let u=0;u<Hl.length;u++){const s=Hl.charAt(u);g(x,k,P,s,s)}const jl='0123456789!@*()-=+";:?/.,';for(let u=0;u<jl.length;u++){const s=jl.charAt(u);g(le,k,P,s,s)}const Fi="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";for(let u=0;u<Fi.length;u++){const s=Fi.charAt(u);g(x,k,Fe,s,s),g(le,k,P,s,s)}g(x,N,P,"C","ℂ"),g(le,N,P,"C","ℂ"),g(x,N,P,"H","ℍ"),g(le,N,P,"H","ℍ"),g(x,N,P,"N","ℕ"),g(le,N,P,"N","ℕ"),g(x,N,P,"P","ℙ"),g(le,N,P,"P","ℙ"),g(x,N,P,"Q","ℚ"),g(le,N,P,"Q","ℚ"),g(x,N,P,"R","ℝ"),g(le,N,P,"R","ℝ"),g(x,N,P,"Z","ℤ"),g(le,N,P,"Z","ℤ"),g(x,k,Fe,"h","ℎ"),g(le,k,Fe,"h","ℎ");let Oe;for(let u=0;u<Fi.length;u++){const s=Fi.charAt(u);Oe=String.fromCharCode(55349,56320+u),g(x,k,Fe,s,Oe),g(le,k,P,s,Oe),Oe=String.fromCharCode(55349,56372+u),g(x,k,Fe,s,Oe),g(le,k,P,s,Oe),Oe=String.fromCharCode(55349,56424+u),g(x,k,Fe,s,Oe),g(le,k,P,s,Oe),Oe=String.fromCharCode(55349,56580+u),g(x,k,Fe,s,Oe),g(le,k,P,s,Oe),Oe=String.fromCharCode(55349,56684+u),g(x,k,Fe,s,Oe),g(le,k,P,s,Oe),Oe=String.fromCharCode(55349,56736+u),g(x,k,Fe,s,Oe),g(le,k,P,s,Oe),Oe=String.fromCharCode(55349,56788+u),g(x,k,Fe,s,Oe),g(le,k,P,s,Oe),Oe=String.fromCharCode(55349,56840+u),g(x,k,Fe,s,Oe),g(le,k,P,s,Oe),Oe=String.fromCharCode(55349,56944+u),g(x,k,Fe,s,Oe),g(le,k,P,s,Oe),u<26&&(Oe=String.fromCharCode(55349,56632+u),g(x,k,Fe,s,Oe),g(le,k,P,s,Oe),Oe=String.fromCharCode(55349,56476+u),g(x,k,Fe,s,Oe),g(le,k,P,s,Oe))}Oe="𝕜",g(x,k,Fe,"k",Oe),g(le,k,P,"k",Oe);for(let u=0;u<10;u++){const s=u.toString();Oe=String.fromCharCode(55349,57294+u),g(x,k,Fe,s,Oe),g(le,k,P,s,Oe),Oe=String.fromCharCode(55349,57314+u),g(x,k,Fe,s,Oe),g(le,k,P,s,Oe),Oe=String.fromCharCode(55349,57324+u),g(x,k,Fe,s,Oe),g(le,k,P,s,Oe),Oe=String.fromCharCode(55349,57334+u),g(x,k,Fe,s,Oe),g(le,k,P,s,Oe)}const Lu="ÐÞþ";for(let u=0;u<Lu.length;u++){const s=Lu.charAt(u);g(x,k,Fe,s,s),g(le,k,P,s,s)}const Iu={mathClass:"mathbf",textClass:"textbf",font:"Main-Bold"},Gl={mathClass:"mathnormal",textClass:"textit",font:"Math-Italic"},Vl={mathClass:"boldsymbol",textClass:"boldsymbol",font:"Main-BoldItalic"},Ym={mathClass:"mathscr",textClass:"textscr",font:"Script-Regular"},Br={mathClass:"",textClass:"",font:""},Wl={mathClass:"mathfrak",textClass:"textfrak",font:"Fraktur-Regular"},Ul={mathClass:"mathbb",textClass:"textbb",font:"AMS-Regular"},Kl={mathClass:"mathboldfrak",textClass:"textboldfrak",font:"Fraktur-Regular"},Pu={mathClass:"mathsf",textClass:"textsf",font:"SansSerif-Regular"},Ou={mathClass:"mathboldsf",textClass:"textboldsf",font:"SansSerif-Bold"},Xl={mathClass:"mathitsf",textClass:"textitsf",font:"SansSerif-Italic"},Hu={mathClass:"mathtt",textClass:"texttt",font:"Typewriter-Regular"},Yl=[Iu,Iu,Gl,Gl,Vl,Vl,Ym,Br,Br,Br,Wl,Wl,Ul,Ul,Kl,Kl,Pu,Pu,Ou,Ou,Xl,Xl,Br,Br,Hu,Hu],Zm=[Iu,Br,Pu,Ou,Hu],Jm=u=>{const s=u.charCodeAt(0),o=u.charCodeAt(1),f=(s-55296)*1024+(o-56320)+65536;if(119808<=f&&f<120484){const d=Math.floor((f-119808)/26);return Yl[d]}else if(120782<=f&&f<=120831){const d=Math.floor((f-120782)/10);return Zm[d]}else{if(f===120485||f===120486)return Yl[0];if(120486<f&&f<120782)return Br;throw new i("Unsupported character: "+u)}},Ri=function(u,s,o){if(I0[o][u]){const f=I0[o][u].replace;f&&(u=f)}return{value:u,metrics:Fu(u,s,o)}},yt=function(u,s,o,f,d){const v=Ri(u,s,o),w=v.metrics;u=v.value;let T;if(w){let z=w.italic;(o==="text"||f&&f.font==="mathit")&&(z=0),T=new w0(u,w.height,w.depth,z,w.skew,w.width,d)}else typeof console<"u"&&console.warn("No character metrics "+("for '"+u+"' in style '"+s+"' and mode '"+o+"'")),T=new w0(u,0,0,0,0,0,d);if(f){T.maxFontSize=f.sizeMultiplier,f.style.isTight()&&T.classes.push("mtight");const z=f.getColor();z&&(T.style.color=z)}return T},ju=function(u,s,o,f){return f===void 0&&(f=[]),o.font==="boldsymbol"&&Ri(u,"Main-Bold",s).metrics?yt(u,"Main-Bold",s,o,f.concat(["mathbf"])):u==="\\"||I0[s][u].font==="main"?yt(u,"Main-Regular",s,o,f):yt(u,"AMS-Regular",s,o,f.concat(["amsrm"]))},Qm=function(u,s,o){return o!=="textord"&&Ri(u,"Math-BoldItalic",s).metrics?{fontName:"Math-BoldItalic",fontClass:"boldsymbol"}:{fontName:"Main-Bold",fontClass:"mathbf"}},Li=function(u,s,o){const f=u.mode,d=u.text,v=["mord"],{font:w,fontFamily:T,fontWeight:z,fontShape:q}=s,V=f==="math"||f==="text"&&!!w,X=V?w:T;let J="",se="";if(d.charCodeAt(0)===55349){const ue=Jm(d);J=ue.font,se=ue[f+"Class"]}if(J)return yt(d,J,f,s,v.concat(se));if(X){let ue,Te;if(X==="boldsymbol"){const Ke=Qm(d,f,o);ue=Ke.fontName,Te=[Ke.fontClass]}else V?(ue=Vu[w].fontName,Te=[w]):(ue=Ii(T,z,q),Te=[T,z,q]);if(Ri(d,ue,f).metrics)return yt(d,ue,f,s,v.concat(Te));if(Ol.hasOwnProperty(d)&&ue.slice(0,10)==="Typewriter"){const Ke=[];for(let je=0;je<d.length;je++)Ke.push(yt(d[je],ue,f,s,v.concat(Te)));return On(Ke)}}if(o==="mathord")return yt(d,"Math-Italic",f,s,v.concat(["mathnormal"]));if(o==="textord"){const ue=I0[f][d]&&I0[f][d].font;if(ue==="ams"){const Te=Ii("amsrm",z,q);return yt(d,Te,f,s,v.concat("amsrm",z,q))}else if(ue==="main"||!ue){const Te=Ii("textrm",z,q);return yt(d,Te,f,s,v.concat(z,q))}else{const Te=Ii(ue,z,q);return yt(d,Te,f,s,v.concat(Te,z,q))}}else throw new Error("unexpected type: "+o+" in makeOrd")},e6=(u,s)=>{if(Ge(u.classes)!==Ge(s.classes)||u.skew!==s.skew||u.maxFontSize!==s.maxFontSize||u.italic!==0&&u.hasClass("mathnormal"))return!1;if(u.classes.length===1){const o=u.classes[0];if(o==="mbin"||o==="mord")return!1}for(const o of Object.keys(u.style))if(u.style[o]!==s.style[o])return!1;for(const o of Object.keys(s.style))if(u.style[o]!==s.style[o])return!1;return!0},Zl=u=>{for(let s=0;s<u.length-1;s++){const o=u[s],f=u[s+1];o instanceof w0&&f instanceof w0&&e6(o,f)&&(o.text+=f.text,o.height=Math.max(o.height,f.height),o.depth=Math.max(o.depth,f.depth),o.italic=f.italic,u.splice(s+1,1),s--)}return u},Gu=function(u){let s=0,o=0,f=0;for(let d=0;d<u.children.length;d++){const v=u.children[d];v.height>s&&(s=v.height),v.depth>o&&(o=v.depth),v.maxFontSize>f&&(f=v.maxFontSize)}u.height=s,u.depth=o,u.maxFontSize=f},me=function(u,s,o,f){const d=new ot(u,s,o,f);return Gu(d),d},lr=(u,s,o,f)=>new ot(u,s,o,f),ta=function(u,s,o){const f=me([u],[],s);return f.height=Math.max(o||s.fontMetrics().defaultRuleThickness,s.minRuleThickness),f.style.borderBottomWidth=Z(f.height),f.maxFontSize=1,f},t6=function(u,s,o,f){const d=new Nt(u,s,o,f);return Gu(d),d},On=function(u){const s=new be(u);return Gu(s),s},na=function(u,s){return u instanceof be?me([],[u],s):u},n6=function(u){if(u.positionType==="individualShift"){const o=u.children,f=[o[0]],d=-o[0].shift-o[0].elem.depth;let v=d;for(let w=1;w<o.length;w++){const T=-o[w].shift-v-o[w].elem.depth,z=T-(o[w-1].elem.height+o[w-1].elem.depth);v=v+T,f.push({type:"kern",size:z}),f.push(o[w])}return{children:f,depth:d}}let s;if(u.positionType==="top"){let o=u.positionData;for(let f=0;f<u.children.length;f++){const d=u.children[f];o-=d.type==="kern"?d.size:d.elem.height+d.elem.depth}s=o}else if(u.positionType==="bottom")s=-u.positionData;else{const o=u.children[0];if(o.type!=="elem")throw new Error('First child must have type "elem".');if(u.positionType==="shift")s=-o.elem.depth-u.positionData;else if(u.positionType==="firstBaseline")s=-o.elem.depth;else throw new Error("Invalid positionType "+u.positionType+".")}return{children:u.children,depth:s}},s0=function(u,s){const{children:o,depth:f}=n6(u);let d=0;for(let se=0;se<o.length;se++){const ue=o[se];if(ue.type==="elem"){const Te=ue.elem;d=Math.max(d,Te.maxFontSize,Te.height)}}d+=2;const v=me(["pstrut"],[]);v.style.height=Z(d);const w=[];let T=f,z=f,q=f;for(let se=0;se<o.length;se++){const ue=o[se];if(ue.type==="kern")q+=ue.size;else{const Te=ue.elem,Ke=ue.wrapperClasses||[],je=ue.wrapperStyle||{},Qe=me(Ke,[v,Te],void 0,je);Qe.style.top=Z(-d-q-Te.depth),ue.marginLeft&&(Qe.style.marginLeft=ue.marginLeft),ue.marginRight&&(Qe.style.marginRight=ue.marginRight),w.push(Qe),q+=Te.height+Te.depth}T=Math.min(T,q),z=Math.max(z,q)}const V=me(["vlist"],w);V.style.height=Z(z);let X;if(T<0){const se=me([],[]),ue=me(["vlist"],[se]);ue.style.height=Z(-T);const Te=me(["vlist-s"],[new w0("​")]);X=[me(["vlist-r"],[V,Te]),me(["vlist-r"],[ue])]}else X=[me(["vlist-r"],[V])];const J=me(["vlist-t"],X);return X.length===2&&J.classes.push("vlist-t2"),J.height=z,J.depth=-T,J},Jl=(u,s)=>{const o=me(["mspace"],[],s),f=_e(u,s);return o.style.marginRight=Z(f),o},Ii=(u,s,o)=>{let f,d;switch(u){case"amsrm":f="AMS";break;case"textrm":f="Main";break;case"textsf":f="SansSerif";break;case"texttt":f="Typewriter";break;default:f=u}return s==="textbf"&&o==="textit"?d="BoldItalic":s==="textbf"?d="Bold":o==="textit"?d="Italic":d="Regular",f+"-"+d},Vu={mathbf:{variant:"bold",fontName:"Main-Bold"},mathrm:{variant:"normal",fontName:"Main-Regular"},textit:{variant:"italic",fontName:"Main-Italic"},mathit:{variant:"italic",fontName:"Main-Italic"},mathnormal:{variant:"italic",fontName:"Math-Italic"},mathsfit:{variant:"sans-serif-italic",fontName:"SansSerif-Italic"},mathbb:{variant:"double-struck",fontName:"AMS-Regular"},mathcal:{variant:"script",fontName:"Caligraphic-Regular"},mathfrak:{variant:"fraktur",fontName:"Fraktur-Regular"},mathscr:{variant:"script",fontName:"Script-Regular"},mathsf:{variant:"sans-serif",fontName:"SansSerif-Regular"},mathtt:{variant:"monospace",fontName:"Typewriter-Regular"}},Ql={vec:["vec",.471,.714],oiintSize1:["oiintSize1",.957,.499],oiintSize2:["oiintSize2",1.472,.659],oiiintSize1:["oiiintSize1",1.304,.499],oiiintSize2:["oiiintSize2",1.98,.659]},ec=function(u,s){const[o,f,d]=Ql[u],v=new on(o),w=new Zt([v],{width:Z(f),height:Z(d),style:"width:"+Z(f),viewBox:"0 0 "+1e3*f+" "+1e3*d,preserveAspectRatio:"xMinYMin"}),T=lr(["overlay"],[w],s);return T.height=d,T.style.height=Z(d),T.style.width=Z(f),T},E0={number:3,unit:"mu"},qr={number:4,unit:"mu"},Hn={number:5,unit:"mu"},r6={mord:{mop:E0,mbin:qr,mrel:Hn,minner:E0},mop:{mord:E0,mop:E0,mrel:Hn,minner:E0},mbin:{mord:qr,mop:qr,mopen:qr,minner:qr},mrel:{mord:Hn,mop:Hn,mopen:Hn,minner:Hn},mopen:{},mclose:{mop:E0,mbin:qr,mrel:Hn,minner:E0},mpunct:{mord:E0,mop:E0,mrel:Hn,mopen:E0,mclose:E0,mpunct:E0,minner:E0},minner:{mord:E0,mop:E0,mbin:qr,mrel:Hn,mopen:E0,mpunct:E0,minner:E0}},a6={mord:{mop:E0},mop:{mord:E0,mop:E0},mbin:{},mrel:{},mopen:{},mclose:{mop:E0},mpunct:{},minner:{mop:E0}},tc={},Pi={},Oi={};function Ae(u){let{type:s,names:o,props:f,handler:d,htmlBuilder:v,mathmlBuilder:w}=u;const T={type:s,numArgs:f.numArgs,argTypes:f.argTypes,allowedInArgument:!!f.allowedInArgument,allowedInText:!!f.allowedInText,allowedInMath:f.allowedInMath===void 0?!0:f.allowedInMath,numOptionalArgs:f.numOptionalArgs||0,infix:!!f.infix,primitive:!!f.primitive,handler:d};for(let z=0;z<o.length;++z)tc[o[z]]=T;s&&(v&&(Pi[s]=v),w&&(Oi[s]=w))}function Fr(u){let{type:s,htmlBuilder:o,mathmlBuilder:f}=u;Ae({type:s,names:[],props:{numArgs:0},handler(){throw new Error("Should never be called.")},htmlBuilder:o,mathmlBuilder:f})}const Hi=function(u){return u.type==="ordgroup"&&u.body.length===1?u.body[0]:u},j0=function(u){return u.type==="ordgroup"?u.body:[u]},i6=new Set(["leftmost","mbin","mopen","mrel","mop","mpunct"]),s6=new Set(["rightmost","mrel","mclose","mpunct"]),u6={display:ze.DISPLAY,text:ze.TEXT,script:ze.SCRIPT,scriptscript:ze.SCRIPTSCRIPT},o6={mord:"mord",mop:"mop",mbin:"mbin",mrel:"mrel",mopen:"mopen",mclose:"mclose",mpunct:"mpunct",minner:"minner"},Q0=function(u,s,o,f){f===void 0&&(f=[null,null]);const d=[];for(let q=0;q<u.length;q++){const V=u0(u[q],s);if(V instanceof be){const X=V.children;d.push(...X)}else d.push(V)}if(Zl(d),!o)return d;let v=s;if(u.length===1){const q=u[0];q.type==="sizing"?v=s.havingSize(q.size):q.type==="styling"&&(v=s.havingStyle(u6[q.style]))}const w=me([f[0]||"leftmost"],[],s),T=me([f[1]||"rightmost"],[],s),z=o==="root";return Wu(d,(q,V)=>{const X=V.classes[0],J=q.classes[0];X==="mbin"&&s6.has(J)?V.classes[0]="mord":J==="mbin"&&i6.has(X)&&(q.classes[0]="mord")},{node:w},T,z),Wu(d,(q,V)=>{var X,J;const se=Ku(V),ue=Ku(q),Te=se&&ue?q.hasClass("mtight")?(X=a6[se])==null?void 0:X[ue]:(J=r6[se])==null?void 0:J[ue]:null;if(Te)return Jl(Te,v)},{node:w},T,z),d},Wu=function(u,s,o,f,d){f&&u.push(f);let v=0;for(;v<u.length;v++){const w=u[v],T=nc(w);if(T){Wu(T.children,s,o,null,d);continue}const z=!w.hasClass("mspace");if(z){const q=s(w,o.node);q&&(o.insertAfter?o.insertAfter(q):(u.unshift(q),v++))}z?o.node=w:d&&w.hasClass("newline")&&(o.node=me(["leftmost"])),o.insertAfter=(q=>V=>{u.splice(q+1,0,V),v++})(v)}f&&u.pop()},nc=function(u){return u instanceof be||u instanceof Nt||u instanceof ot&&u.hasClass("enclosing")?u:null},Uu=function(u,s){const o=nc(u);if(o){const f=o.children;if(f.length){if(s==="right")return Uu(f[f.length-1],"right");if(s==="left")return Uu(f[0],"left")}}return u},Ku=function(u,s){if(!u)return null;s&&(u=Uu(u,s));const o=u.classes[0];return o6[o]||null},Na=function(u,s){const o=["nulldelimiter"].concat(u.baseSizingClasses());return me(s.concat(o))},u0=function(u,s,o){if(!u)return me();if(Pi[u.type]){let f=Pi[u.type](u,s);if(o&&s.size!==o.size){f=me(s.sizingClasses(o),[f],s);const d=s.sizeMultiplier/o.sizeMultiplier;f.height*=d,f.depth*=d}return f}else throw new i("Got group of unknown type: '"+u.type+"'")};function ji(u,s){const o=me(["base"],u,s),f=me(["strut"]);return f.style.height=Z(o.height+o.depth),o.depth&&(f.style.verticalAlign=Z(-o.depth)),o.children.unshift(f),o}function Xu(u,s){let o=null;u.length===1&&u[0].type==="tag"&&(o=u[0].tag,u=u[0].body);const f=Q0(u,s,"root");let d;f.length===2&&f[1].hasClass("tag")&&(d=f.pop());const v=[];let w=[];for(let q=0;q<f.length;q++)if(w.push(f[q]),f[q].hasClass("mbin")||f[q].hasClass("mrel")||f[q].hasClass("allowbreak")){let V=!1;for(;q<f.length-1&&f[q+1].hasClass("mspace")&&!f[q+1].hasClass("newline");)q++,w.push(f[q]),f[q].hasClass("nobreak")&&(V=!0);V||(v.push(ji(w,s)),w=[])}else f[q].hasClass("newline")&&(w.pop(),w.length>0&&(v.push(ji(w,s)),w=[]),v.push(f[q]));w.length>0&&v.push(ji(w,s));let T;o?(T=ji(Q0(o,s,!0),s),T.classes=["tag"],v.push(T)):d&&v.push(d);const z=me(["katex-html"],v);if(z.setAttribute("aria-hidden","true"),T){const q=T.children[0];q.style.height=Z(z.height+z.depth),z.depth&&(q.style.verticalAlign=Z(-z.depth))}return z}function rc(u){return new be(u)}class ge{constructor(s,o,f){this.type=void 0,this.attributes=void 0,this.children=void 0,this.classes=void 0,this.type=s,this.attributes={},this.children=o||[],this.classes=f||[]}setAttribute(s,o){this.attributes[s]=o}getAttribute(s){return this.attributes[s]}toNode(){const s=document.createElementNS("http://www.w3.org/1998/Math/MathML",this.type);for(const o in this.attributes)Object.prototype.hasOwnProperty.call(this.attributes,o)&&s.setAttribute(o,this.attributes[o]);this.classes.length>0&&(s.className=Ge(this.classes));for(let o=0;o<this.children.length;o++)if(this.children[o]instanceof G0&&this.children[o+1]instanceof G0){let f=this.children[o].toText()+this.children[++o].toText();for(;this.children[o+1]instanceof G0;)f+=this.children[++o].toText();s.appendChild(new G0(f).toNode())}else s.appendChild(this.children[o].toNode());return s}toMarkup(){let s="<"+this.type;for(const o in this.attributes)Object.prototype.hasOwnProperty.call(this.attributes,o)&&(s+=" "+o+'="',s+=p(this.attributes[o]),s+='"');this.classes.length>0&&(s+=' class ="'+p(Ge(this.classes))+'"'),s+=">";for(let o=0;o<this.children.length;o++)s+=this.children[o].toMarkup();return s+="</"+this.type+">",s}toText(){return this.children.map(s=>s.toText()).join("")}}class G0{constructor(s){this.text=void 0,this.text=s}toNode(){return document.createTextNode(this.text)}toMarkup(){return p(this.toText())}toText(){return this.text}}class ac{constructor(s){this.width=void 0,this.character=void 0,this.width=s,s>=.05555&&s<=.05556?this.character=" ":s>=.1666&&s<=.1667?this.character=" ":s>=.2222&&s<=.2223?this.character=" ":s>=.2777&&s<=.2778?this.character="  ":s>=-.05556&&s<=-.05555?this.character=" ⁣":s>=-.1667&&s<=-.1666?this.character=" ⁣":s>=-.2223&&s<=-.2222?this.character=" ⁣":s>=-.2778&&s<=-.2777?this.character=" ⁣":this.character=null}toNode(){if(this.character)return document.createTextNode(this.character);{const s=document.createElementNS("http://www.w3.org/1998/Math/MathML","mspace");return s.setAttribute("width",Z(this.width)),s}}toMarkup(){return this.character?"<mtext>"+this.character+"</mtext>":'<mspace width="'+Z(this.width)+'"/>'}toText(){return this.character?this.character:" "}}const l6=new Set(["\\imath","\\jmath"]),c6=new Set(["mrow","mtable"]),Jt=function(u,s,o){return I0[s][u]&&I0[s][u].replace&&u.charCodeAt(0)!==55349&&!(Ol.hasOwnProperty(u)&&o&&(o.fontFamily&&o.fontFamily.slice(4,6)==="tt"||o.font&&o.font.slice(4,6)==="tt"))&&(u=I0[s][u].replace),new G0(u)},Yu=function(u){return u.length===1?u[0]:new ge("mrow",u)},h6={mathit:"italic",boldsymbol:u=>u.type==="textord"?"bold":"bold-italic",mathbf:"bold",mathbb:"double-struck",mathsfit:"sans-serif-italic",mathfrak:"fraktur",mathscr:"script",mathcal:"script",mathsf:"sans-serif",mathtt:"monospace"},Zu=(u,s)=>{if(u.mode==="text"){if(s.fontFamily==="texttt")return"monospace";if(s.fontFamily==="textsf")return s.fontShape==="textit"&&s.fontWeight==="textbf"?"sans-serif-bold-italic":s.fontShape==="textit"?"sans-serif-italic":s.fontWeight==="textbf"?"bold-sans-serif":"sans-serif";if(s.fontShape==="textit"&&s.fontWeight==="textbf")return"bold-italic";if(s.fontShape==="textit")return"italic";if(s.fontWeight==="textbf")return"bold"}const o=s.font;if(!o||o==="mathnormal")return null;const f=u.mode,d=h6[o];if(d)return typeof d=="function"?d(u):d;let v=u.text;if(l6.has(v))return null;if(I0[f][v]){const T=I0[f][v].replace;T&&(v=T)}const w=Vu[o].fontName;return Fu(v,w,f)?Vu[o].variant:null};function Ju(u){if(!u)return!1;if(u.type==="mi"&&u.children.length===1){const s=u.children[0];return s instanceof G0&&s.text==="."}else if(u.type==="mo"&&u.children.length===1&&u.getAttribute("separator")==="true"&&u.getAttribute("lspace")==="0em"&&u.getAttribute("rspace")==="0em"){const s=u.children[0];return s instanceof G0&&s.text===","}else return!1}const Lt=function(u,s,o){if(u.length===1){const v=b0(u[0],s);return o&&v instanceof ge&&v.type==="mo"&&(v.setAttribute("lspace","0em"),v.setAttribute("rspace","0em")),[v]}const f=[];let d;for(let v=0;v<u.length;v++){const w=b0(u[v],s);if(w instanceof ge&&d instanceof ge){if(w.type==="mtext"&&d.type==="mtext"&&w.getAttribute("mathvariant")===d.getAttribute("mathvariant")){d.children.push(...w.children);continue}else if(w.type==="mn"&&d.type==="mn"){d.children.push(...w.children);continue}else if(Ju(w)&&d.type==="mn"){d.children.push(...w.children);continue}else if(w.type==="mn"&&Ju(d))w.children=[...d.children,...w.children],f.pop();else if((w.type==="msup"||w.type==="msub")&&w.children.length>=1&&(d.type==="mn"||Ju(d))){const T=w.children[0];T instanceof ge&&T.type==="mn"&&(T.children=[...d.children,...T.children],f.pop())}else if(d.type==="mi"&&d.children.length===1){const T=d.children[0];if(T instanceof G0&&T.text==="̸"&&(w.type==="mo"||w.type==="mi"||w.type==="mn")){const z=w.children[0];z instanceof G0&&z.text.length>0&&(z.text=z.text.slice(0,1)+"̸"+z.text.slice(1),f.pop())}}}f.push(w),d=w}return f},cr=function(u,s,o){return Yu(Lt(u,s,o))},b0=function(u,s){if(!u)return new ge("mrow");if(Oi[u.type])return Oi[u.type](u,s);throw new i("Got group of unknown type: '"+u.type+"'")};function ic(u,s,o,f,d){const v=Lt(u,o);let w;v.length===1&&v[0]instanceof ge&&c6.has(v[0].type)?w=v[0]:w=new ge("mrow",v);const T=new ge("annotation",[new G0(s)]);T.setAttribute("encoding","application/x-tex");const z=new ge("semantics",[w,T]),q=new ge("math",[z]);return q.setAttribute("xmlns","http://www.w3.org/1998/Math/MathML"),f&&q.setAttribute("display","block"),me([d?"katex":"katex-mathml"],[q])}const f6=[[1,1,1],[2,1,1],[3,1,1],[4,2,1],[5,2,1],[6,3,1],[7,4,2],[8,6,3],[9,7,6],[10,8,7],[11,10,9]],sc=[.5,.6,.7,.8,.9,1,1.2,1.44,1.728,2.074,2.488],uc=function(u,s){return s.size<2?u:f6[u-1][s.size-1]};class jn{constructor(s){this.style=void 0,this.color=void 0,this.size=void 0,this.textSize=void 0,this.phantom=void 0,this.font=void 0,this.fontFamily=void 0,this.fontWeight=void 0,this.fontShape=void 0,this.sizeMultiplier=void 0,this.maxSize=void 0,this.minRuleThickness=void 0,this._fontMetrics=void 0,this.style=s.style,this.color=s.color,this.size=s.size||jn.BASESIZE,this.textSize=s.textSize||this.size,this.phantom=!!s.phantom,this.font=s.font||"",this.fontFamily=s.fontFamily||"",this.fontWeight=s.fontWeight||"",this.fontShape=s.fontShape||"",this.sizeMultiplier=sc[this.size-1],this.maxSize=s.maxSize,this.minRuleThickness=s.minRuleThickness,this._fontMetrics=void 0}extend(s){const o={style:this.style,size:this.size,textSize:this.textSize,color:this.color,phantom:this.phantom,font:this.font,fontFamily:this.fontFamily,fontWeight:this.fontWeight,fontShape:this.fontShape,maxSize:this.maxSize,minRuleThickness:this.minRuleThickness};return Object.assign(o,s),new jn(o)}havingStyle(s){return this.style===s?this:this.extend({style:s,size:uc(this.textSize,s)})}havingCrampedStyle(){return this.havingStyle(this.style.cramp())}havingSize(s){return this.size===s&&this.textSize===s?this:this.extend({style:this.style.text(),size:s,textSize:s,sizeMultiplier:sc[s-1]})}havingBaseStyle(s){s=s||this.style.text();const o=uc(jn.BASESIZE,s);return this.size===o&&this.textSize===jn.BASESIZE&&this.style===s?this:this.extend({style:s,size:o})}havingBaseSizing(){let s;switch(this.style.id){case 4:case 5:s=3;break;case 6:case 7:s=1;break;default:s=6}return this.extend({style:this.style.text(),size:s})}withColor(s){return this.extend({color:s})}withPhantom(){return this.extend({phantom:!0})}withFont(s){return this.extend({font:s})}withTextFontFamily(s){return this.extend({fontFamily:s,font:""})}withTextFontWeight(s){return this.extend({fontWeight:s,font:""})}withTextFontShape(s){return this.extend({fontShape:s,font:""})}sizingClasses(s){return s.size!==this.size?["sizing","reset-size"+s.size,"size"+this.size]:[]}baseSizingClasses(){return this.size!==jn.BASESIZE?["sizing","reset-size"+this.size,"size"+jn.BASESIZE]:[]}fontMetrics(){return this._fontMetrics||(this._fontMetrics=Xm(this.size)),this._fontMetrics}getColor(){return this.phantom?"transparent":this.color}}jn.BASESIZE=6;var m6=jn;const oc=function(u){return new m6({style:u.displayMode?ze.DISPLAY:ze.TEXT,maxSize:u.maxSize,minRuleThickness:u.minRuleThickness})},lc=function(u,s){if(s.displayMode){const o=["katex-display"];s.leqno&&o.push("leqno"),s.fleqn&&o.push("fleqn"),u=me(o,[u])}return u},d6=function(u,s,o){const f=oc(o);let d;if(o.output==="mathml")return ic(u,s,f,o.displayMode,!0);if(o.output==="html"){const v=Xu(u,f);d=me(["katex"],[v])}else{const v=ic(u,s,f,o.displayMode,!1),w=Xu(u,f);d=me(["katex"],[v,w])}return lc(d,o)},p6=function(u,s,o){const f=oc(o),d=Xu(u,f),v=me(["katex"],[d]);return lc(v,o)},b6={widehat:"^",widecheck:"ˇ",widetilde:"~",utilde:"~",overleftarrow:"←",underleftarrow:"←",xleftarrow:"←",overrightarrow:"→",underrightarrow:"→",xrightarrow:"→",underbrace:"⏟",overbrace:"⏞",underbracket:"⎵",overbracket:"⎴",overgroup:"⏠",undergroup:"⏡",overleftrightarrow:"↔",underleftrightarrow:"↔",xleftrightarrow:"↔",Overrightarrow:"⇒",xRightarrow:"⇒",overleftharpoon:"↼",xleftharpoonup:"↼",overrightharpoon:"⇀",xrightharpoonup:"⇀",xLeftarrow:"⇐",xLeftrightarrow:"⇔",xhookleftarrow:"↩",xhookrightarrow:"↪",xmapsto:"↦",xrightharpoondown:"⇁",xleftharpoondown:"↽",xrightleftharpoons:"⇌",xleftrightharpoons:"⇋",xtwoheadleftarrow:"↞",xtwoheadrightarrow:"↠",xlongequal:"=",xtofrom:"⇄",xrightleftarrows:"⇄",xrightequilibrium:"⇌",xleftequilibrium:"⇋","\\cdrightarrow":"→","\\cdleftarrow":"←","\\cdlongequal":"="},Gi=function(u){const s=new ge("mo",[new G0(b6[u.replace(/^\\/,"")])]);return s.setAttribute("stretchy","true"),s},g6={overrightarrow:[["rightarrow"],.888,522,"xMaxYMin"],overleftarrow:[["leftarrow"],.888,522,"xMinYMin"],underrightarrow:[["rightarrow"],.888,522,"xMaxYMin"],underleftarrow:[["leftarrow"],.888,522,"xMinYMin"],xrightarrow:[["rightarrow"],1.469,522,"xMaxYMin"],"\\cdrightarrow":[["rightarrow"],3,522,"xMaxYMin"],xleftarrow:[["leftarrow"],1.469,522,"xMinYMin"],"\\cdleftarrow":[["leftarrow"],3,522,"xMinYMin"],Overrightarrow:[["doublerightarrow"],.888,560,"xMaxYMin"],xRightarrow:[["doublerightarrow"],1.526,560,"xMaxYMin"],xLeftarrow:[["doubleleftarrow"],1.526,560,"xMinYMin"],overleftharpoon:[["leftharpoon"],.888,522,"xMinYMin"],xleftharpoonup:[["leftharpoon"],.888,522,"xMinYMin"],xleftharpoondown:[["leftharpoondown"],.888,522,"xMinYMin"],overrightharpoon:[["rightharpoon"],.888,522,"xMaxYMin"],xrightharpoonup:[["rightharpoon"],.888,522,"xMaxYMin"],xrightharpoondown:[["rightharpoondown"],.888,522,"xMaxYMin"],xlongequal:[["longequal"],.888,334,"xMinYMin"],"\\cdlongequal":[["longequal"],3,334,"xMinYMin"],xtwoheadleftarrow:[["twoheadleftarrow"],.888,334,"xMinYMin"],xtwoheadrightarrow:[["twoheadrightarrow"],.888,334,"xMaxYMin"],overleftrightarrow:[["leftarrow","rightarrow"],.888,522],overbrace:[["leftbrace","midbrace","rightbrace"],1.6,548],underbrace:[["leftbraceunder","midbraceunder","rightbraceunder"],1.6,548],underleftrightarrow:[["leftarrow","rightarrow"],.888,522],xleftrightarrow:[["leftarrow","rightarrow"],1.75,522],xLeftrightarrow:[["doubleleftarrow","doublerightarrow"],1.75,560],xrightleftharpoons:[["leftharpoondownplus","rightharpoonplus"],1.75,716],xleftrightharpoons:[["leftharpoonplus","rightharpoondownplus"],1.75,716],xhookleftarrow:[["leftarrow","righthook"],1.08,522],xhookrightarrow:[["lefthook","rightarrow"],1.08,522],overlinesegment:[["leftlinesegment","rightlinesegment"],.888,522],underlinesegment:[["leftlinesegment","rightlinesegment"],.888,522],overbracket:[["leftbracketover","rightbracketover"],1.6,440],underbracket:[["leftbracketunder","rightbracketunder"],1.6,410],overgroup:[["leftgroup","rightgroup"],.888,342],undergroup:[["leftgroupunder","rightgroupunder"],.888,342],xmapsto:[["leftmapsto","rightarrow"],1.5,522],xtofrom:[["leftToFrom","rightToFrom"],1.75,528],xrightleftarrows:[["baraboveleftarrow","rightarrowabovebar"],1.75,901],xrightequilibrium:[["baraboveshortleftharpoon","rightharpoonaboveshortbar"],1.75,716],xleftequilibrium:[["shortbaraboveleftharpoon","shortrightharpoonabovebar"],1.75,716]},$6=new Set(["widehat","widecheck","widetilde","utilde"]),Vi=function(u,s){function o(){let w=4e5;const T=u.label.slice(1);if($6.has(T)&&"base"in u){const z=u.base.type==="ordgroup"?u.base.body.length:1;let q,V,X;if(z>5)T==="widehat"||T==="widecheck"?(q=420,w=2364,X=.42,V=T+"4"):(q=312,w=2340,X=.34,V="tilde4");else{const ue=[1,1,2,2,3,3][z];T==="widehat"||T==="widecheck"?(w=[0,1062,2364,2364,2364][ue],q=[0,239,300,360,420][ue],X=[0,.24,.3,.3,.36,.42][ue],V=T+ue):(w=[0,600,1033,2339,2340][ue],q=[0,260,286,306,312][ue],X=[0,.26,.286,.3,.306,.34][ue],V="tilde"+ue)}const J=new on(V),se=new Zt([J],{width:"100%",height:Z(X),viewBox:"0 0 "+w+" "+q,preserveAspectRatio:"none"});return{span:lr([],[se],s),minWidth:0,height:X}}else{const z=[],q=g6[T];if(!q)throw new Error('No SVG data for "'+T+'".');const[V,X,J]=q,se=J/1e3,ue=V.length;let Te,Ke;if(ue===1){if(q.length!==4)throw new Error('Expected 4-tuple for single-path SVG data "'+T+'".');Te=["hide-tail"],Ke=[q[3]]}else if(ue===2)Te=["halfarrow-left","halfarrow-right"],Ke=["xMinYMin","xMaxYMin"];else if(ue===3)Te=["brace-left","brace-center","brace-right"],Ke=["xMinYMin","xMidYMin","xMaxYMin"];else throw new Error(`Correct katexImagesData or update code here to support
                    `+ue+" children.");for(let je=0;je<ue;je++){const Qe=new on(V[je]),V0=new Zt([Qe],{width:"400em",height:Z(se),viewBox:"0 0 "+w+" "+J,preserveAspectRatio:Ke[je]+" slice"}),d0=lr([Te[je]],[V0],s);if(ue===1)return{span:d0,minWidth:X,height:se};d0.style.height=Z(se),z.push(d0)}return{span:me(["stretchy"],z,s),minWidth:X,height:se}}}const{span:f,minWidth:d,height:v}=o();return f.height=v,f.style.height=Z(v),d>0&&(f.style.minWidth=Z(d)),f},x6=function(u,s,o,f,d){let v;const w=u.height+u.depth+o+f;if(/fbox|color|angl/.test(s)){if(v=me(["stretchy",s],[],d),s==="fbox"){const T=d.color&&d.getColor();T&&(v.style.borderColor=T)}}else{const T=[];/^[bx]cancel$/.test(s)&&T.push(new qu({x1:"0",y1:"0",x2:"100%",y2:"100%","stroke-width":"0.046em"})),/^x?cancel$/.test(s)&&T.push(new qu({x1:"0",y1:"100%",x2:"100%",y2:"0","stroke-width":"0.046em"}));const z=new Zt(T,{width:"100%",height:Z(w)});v=lr([],[z],d)}return v.height=w,v.style.height=Z(w),v},y6={bin:1,close:1,inner:1,open:1,punct:1,rel:1},v6={"accent-token":1,mathord:1,"op-token":1,spacing:1,textord:1};function _6(u){return u in y6}function Ue(u,s){if(!u||u.type!==s)throw new Error("Expected node of type "+s+", but got "+(u?"node of type "+u.type:String(u)));return u}function Wi(u){const s=Ui(u);if(!s)throw new Error("Expected node of symbol group type, but got "+(u?"node of type "+u.type:String(u)));return s}function Ui(u){return u&&(u.type==="atom"||v6.hasOwnProperty(u.type))?u:null}const cc=u=>{if(u instanceof w0)return u;if(Um(u)&&u.children.length===1)return cc(u.children[0])},Qu=(u,s)=>{let o,f,d;u&&u.type==="supsub"?(f=Ue(u.base,"accent"),o=f.base,u.base=o,d=Wm(u0(u,s)),u.base=f):(f=Ue(u,"accent"),o=f.base);const v=u0(o,s.havingCrampedStyle()),w=f.isShifty&&A(o);let T=0;if(w){var z,q;T=(z=(q=cc(v))==null?void 0:q.skew)!=null?z:0}const V=f.label==="\\c";let X=V?v.height+v.depth:Math.min(v.height,s.fontMetrics().xHeight),J;if(f.isStretchy)J=Vi(f,s),J=s0({positionType:"firstBaseline",children:[{type:"elem",elem:v},{type:"elem",elem:J,wrapperClasses:["svg-align"],wrapperStyle:T>0?{width:"calc(100% - "+Z(2*T)+")",marginLeft:Z(2*T)}:void 0}]});else{let ue,Te;f.label==="\\vec"?(ue=ec("vec",s),Te=Ql.vec[1]):(ue=Li({mode:f.mode,text:f.label},s,"textord"),ue=Vm(ue),ue.italic=0,Te=ue.width,V&&(X+=ue.depth)),J=me(["accent-body"],[ue]);const Ke=f.label==="\\textcircled";Ke&&(J.classes.push("accent-full"),X=v.height);let je=T;Ke||(je-=Te/2),J.style.left=Z(je),f.label==="\\textcircled"&&(J.style.top=".2em"),J=s0({positionType:"firstBaseline",children:[{type:"elem",elem:v},{type:"kern",size:-X},{type:"elem",elem:J}]})}const se=me(["mord","accent"],[J],s);return d?(d.children[0]=se,d.height=Math.max(se.height,d.height),d.classes[0]="mord",d):se},hc=(u,s)=>{const o=u.isStretchy?Gi(u.label):new ge("mo",[Jt(u.label,u.mode)]),f=new ge("mover",[b0(u.base,s),o]);return f.setAttribute("accent","true"),f},w6=new RegExp(["\\acute","\\grave","\\ddot","\\tilde","\\bar","\\breve","\\check","\\hat","\\vec","\\dot","\\mathring"].map(u=>"\\"+u).join("|"));Ae({type:"accent",names:["\\acute","\\grave","\\ddot","\\tilde","\\bar","\\breve","\\check","\\hat","\\vec","\\dot","\\mathring","\\widecheck","\\widehat","\\widetilde","\\overrightarrow","\\overleftarrow","\\Overrightarrow","\\overleftrightarrow","\\overgroup","\\overlinesegment","\\overleftharpoon","\\overrightharpoon"],props:{numArgs:1},handler:(u,s)=>{const o=Hi(s[0]),f=!w6.test(u.funcName),d=!f||u.funcName==="\\widehat"||u.funcName==="\\widetilde"||u.funcName==="\\widecheck";return{type:"accent",mode:u.parser.mode,label:u.funcName,isStretchy:f,isShifty:d,base:o}},htmlBuilder:Qu,mathmlBuilder:hc}),Ae({type:"accent",names:["\\'","\\`","\\^","\\~","\\=","\\u","\\.",'\\"',"\\c","\\r","\\H","\\v","\\textcircled"],props:{numArgs:1,allowedInText:!0,allowedInMath:!0,argTypes:["primitive"]},handler:(u,s)=>{const o=s[0];let f=u.parser.mode;return f==="math"&&(u.parser.settings.reportNonstrict("mathVsTextAccents","LaTeX's accent "+u.funcName+" works only in text mode"),f="text"),{type:"accent",mode:f,label:u.funcName,isStretchy:!1,isShifty:!0,base:o}},htmlBuilder:Qu,mathmlBuilder:hc}),Ae({type:"accentUnder",names:["\\underleftarrow","\\underrightarrow","\\underleftrightarrow","\\undergroup","\\underlinesegment","\\utilde"],props:{numArgs:1},handler:(u,s)=>{let{parser:o,funcName:f}=u;const d=s[0];return{type:"accentUnder",mode:o.mode,label:f,base:d}},htmlBuilder:(u,s)=>{const o=u0(u.base,s),f=Vi(u,s),d=u.label==="\\utilde"?.12:0,v=s0({positionType:"top",positionData:o.height,children:[{type:"elem",elem:f,wrapperClasses:["svg-align"]},{type:"kern",size:d},{type:"elem",elem:o}]});return me(["mord","accentunder"],[v],s)},mathmlBuilder:(u,s)=>{const o=Gi(u.label),f=new ge("munder",[b0(u.base,s),o]);return f.setAttribute("accentunder","true"),f}});const Ki=u=>{const s=new ge("mpadded",u?[u]:[]);return s.setAttribute("width","+0.6em"),s.setAttribute("lspace","0.3em"),s};Ae({type:"xArrow",names:["\\xleftarrow","\\xrightarrow","\\xLeftarrow","\\xRightarrow","\\xleftrightarrow","\\xLeftrightarrow","\\xhookleftarrow","\\xhookrightarrow","\\xmapsto","\\xrightharpoondown","\\xrightharpoonup","\\xleftharpoondown","\\xleftharpoonup","\\xrightleftharpoons","\\xleftrightharpoons","\\xlongequal","\\xtwoheadrightarrow","\\xtwoheadleftarrow","\\xtofrom","\\xrightleftarrows","\\xrightequilibrium","\\xleftequilibrium","\\\\cdrightarrow","\\\\cdleftarrow","\\\\cdlongequal"],props:{numArgs:1,numOptionalArgs:1},handler(u,s,o){let{parser:f,funcName:d}=u;return{type:"xArrow",mode:f.mode,label:d,body:s[0],below:o[0]}},htmlBuilder(u,s){const o=s.style;let f=s.havingStyle(o.sup());const d=na(u0(u.body,f,s),s),v=u.label.slice(0,2)==="\\x"?"x":"cd";d.classes.push(v+"-arrow-pad");let w;u.below&&(f=s.havingStyle(o.sub()),w=na(u0(u.below,f,s),s),w.classes.push(v+"-arrow-pad"));const T=Vi(u,s),z=-s.fontMetrics().axisHeight+.5*T.height;let q=-s.fontMetrics().axisHeight-.5*T.height-.111;(d.depth>.25||u.label==="\\xleftequilibrium")&&(q-=d.depth);let V;if(w){const X=-s.fontMetrics().axisHeight+w.height+.5*T.height+.111;V=s0({positionType:"individualShift",children:[{type:"elem",elem:d,shift:q},{type:"elem",elem:T,shift:z,wrapperClasses:["svg-align"]},{type:"elem",elem:w,shift:X}]})}else V=s0({positionType:"individualShift",children:[{type:"elem",elem:d,shift:q},{type:"elem",elem:T,shift:z,wrapperClasses:["svg-align"]}]});return me(["mrel","x-arrow"],[V],s)},mathmlBuilder(u,s){const o=Gi(u.label);o.setAttribute("minsize",u.label.charAt(0)==="x"?"1.75em":"3.0em");let f;if(u.body){const d=Ki(b0(u.body,s));if(u.below){const v=Ki(b0(u.below,s));f=new ge("munderover",[o,v,d])}else f=new ge("mover",[o,d])}else if(u.below){const d=Ki(b0(u.below,s));f=new ge("munder",[o,d])}else f=Ki(),f=new ge("mover",[o,f]);return f}});function fc(u,s){const o=Q0(u.body,s,!0);return me([u.mclass],o,s)}function mc(u,s){let o;const f=Lt(u.body,s);return u.mclass==="minner"?o=new ge("mpadded",f):u.mclass==="mord"?u.isCharacterBox?(o=f[0],o.type="mi"):o=new ge("mi",f):(u.isCharacterBox?(o=f[0],o.type="mo"):o=new ge("mo",f),u.mclass==="mbin"?(o.attributes.lspace="0.22em",o.attributes.rspace="0.22em"):u.mclass==="mpunct"?(o.attributes.lspace="0em",o.attributes.rspace="0.17em"):u.mclass==="mopen"||u.mclass==="mclose"?(o.attributes.lspace="0em",o.attributes.rspace="0em"):u.mclass==="minner"&&(o.attributes.lspace="0.0556em",o.attributes.width="+0.1111em")),o}Ae({type:"mclass",names:["\\mathord","\\mathbin","\\mathrel","\\mathopen","\\mathclose","\\mathpunct","\\mathinner"],props:{numArgs:1,primitive:!0},handler(u,s){let{parser:o,funcName:f}=u;const d=s[0];return{type:"mclass",mode:o.mode,mclass:"m"+f.slice(5),body:j0(d),isCharacterBox:A(d)}},htmlBuilder:fc,mathmlBuilder:mc});const Xi=u=>{const s=u.type==="ordgroup"&&u.body.length?u.body[0]:u;return s.type==="atom"&&(s.family==="bin"||s.family==="rel")?"m"+s.family:"mord"};Ae({type:"mclass",names:["\\@binrel"],props:{numArgs:2},handler(u,s){let{parser:o}=u;return{type:"mclass",mode:o.mode,mclass:Xi(s[0]),body:j0(s[1]),isCharacterBox:A(s[1])}}}),Ae({type:"mclass",names:["\\stackrel","\\overset","\\underset"],props:{numArgs:2},handler(u,s){let{parser:o,funcName:f}=u;const d=s[1],v=s[0];let w;f!=="\\stackrel"?w=Xi(d):w="mrel";const T={type:"op",mode:d.mode,limits:!0,alwaysHandleSupSub:!0,parentIsSupSub:!1,symbol:!1,suppressBaseShift:f!=="\\stackrel",body:j0(d)},z={type:"supsub",mode:v.mode,base:T,sup:f==="\\underset"?null:v,sub:f==="\\underset"?v:null};return{type:"mclass",mode:o.mode,mclass:w,body:[z],isCharacterBox:A(z)}},htmlBuilder:fc,mathmlBuilder:mc}),Ae({type:"pmb",names:["\\pmb"],props:{numArgs:1,allowedInText:!0},handler(u,s){let{parser:o}=u;return{type:"pmb",mode:o.mode,mclass:Xi(s[0]),body:j0(s[0])}},htmlBuilder(u,s){const o=Q0(u.body,s,!0),f=me([u.mclass],o,s);return f.style.textShadow="0.02em 0.01em 0.04px",f},mathmlBuilder(u,s){const o=Lt(u.body,s),f=new ge("mstyle",o);return f.setAttribute("style","text-shadow: 0.02em 0.01em 0.04px"),f}});const k6={">":"\\\\cdrightarrow","<":"\\\\cdleftarrow","=":"\\\\cdlongequal",A:"\\uparrow",V:"\\downarrow","|":"\\Vert",".":"no arrow"},dc=()=>({type:"styling",body:[],mode:"math",style:"display",resetFont:!0}),pc=u=>u.type==="textord"&&u.text==="@",S6=(u,s)=>(u.type==="mathord"||u.type==="atom")&&u.text===s;function A6(u,s,o){const f=k6[u];switch(f){case"\\\\cdrightarrow":case"\\\\cdleftarrow":return o.callFunction(f,[s[0]],[s[1]]);case"\\uparrow":case"\\downarrow":{const d=o.callFunction("\\\\cdleft",[s[0]],[]),v={type:"atom",text:f,mode:"math",family:"rel"},w=o.callFunction("\\Big",[v],[]),T=o.callFunction("\\\\cdright",[s[1]],[]),z={type:"ordgroup",mode:"math",body:[d,w,T]};return o.callFunction("\\\\cdparent",[z],[])}case"\\\\cdlongequal":return o.callFunction("\\\\cdlongequal",[],[]);case"\\Vert":{const d={type:"textord",text:"\\Vert",mode:"math"};return o.callFunction("\\Big",[d],[])}default:return{type:"textord",text:" ",mode:"math"}}}function T6(u){const s=[];for(u.gullet.beginGroup(),u.gullet.macros.set("\\cr","\\\\\\relax"),u.gullet.beginGroup();;){s.push(u.parseExpression(!1,"\\\\")),u.gullet.endGroup(),u.gullet.beginGroup();const v=u.fetch().text;if(v==="&"||v==="\\\\")u.consume();else if(v==="\\end"){s[s.length-1].length===0&&s.pop();break}else throw new i("Expected \\\\ or \\cr or \\end",u.nextToken)}let o=[];const f=[o];for(let v=0;v<s.length;v++){const w=s[v];let T=dc();for(let z=0;z<w.length;z++)if(!pc(w[z]))T.body.push(w[z]);else{o.push(T),z+=1;const q=Wi(w[z]).text,V=new Array(2);if(V[0]={type:"ordgroup",mode:"math",body:[]},V[1]={type:"ordgroup",mode:"math",body:[]},!"=|.".includes(q))if("<>AV".includes(q))for(let se=0;se<2;se++){let ue=!0;for(let Te=z+1;Te<w.length;Te++){if(S6(w[Te],q)){ue=!1,z=Te;break}if(pc(w[Te]))throw new i("Missing a "+q+" character to complete a CD arrow.",w[Te]);V[se].body.push(w[Te])}if(ue)throw new i("Missing a "+q+" character to complete a CD arrow.",w[z])}else throw new i('Expected one of "<>AV=|." after @',w[z]);const J={type:"styling",body:[A6(q,V,u)],mode:"math",style:"display",resetFont:!0};o.push(J),T=dc()}v%2===0?o.push(T):o.shift(),o=[],f.push(o)}u.gullet.endGroup(),u.gullet.endGroup();const d=new Array(f[0].length).fill({type:"align",align:"c",pregap:.25,postgap:.25});return{type:"array",mode:"math",body:f,arraystretch:1,addJot:!0,rowGaps:[null],cols:d,colSeparationType:"CD",hLinesBeforeRow:new Array(f.length+1).fill([])}}Ae({type:"cdlabel",names:["\\\\cdleft","\\\\cdright"],props:{numArgs:1},handler(u,s){let{parser:o,funcName:f}=u;return{type:"cdlabel",mode:o.mode,side:f.slice(4),label:s[0]}},htmlBuilder(u,s){const o=s.havingStyle(s.style.sup()),f=na(u0(u.label,o,s),s);return f.classes.push("cd-label-"+u.side),f.style.bottom=Z(.8-f.depth),f.height=0,f.depth=0,f},mathmlBuilder(u,s){let o=new ge("mrow",[b0(u.label,s)]);return o=new ge("mpadded",[o]),o.setAttribute("width","0"),u.side==="left"&&o.setAttribute("lspace","-1width"),o.setAttribute("voffset","0.7em"),o=new ge("mstyle",[o]),o.setAttribute("displaystyle","false"),o.setAttribute("scriptlevel","1"),o}}),Ae({type:"cdlabelparent",names:["\\\\cdparent"],props:{numArgs:1},handler(u,s){let{parser:o}=u;return{type:"cdlabelparent",mode:o.mode,fragment:s[0]}},htmlBuilder(u,s){const o=na(u0(u.fragment,s),s);return o.classes.push("cd-vert-arrow"),o},mathmlBuilder(u,s){return new ge("mrow",[b0(u.fragment,s)])}}),Ae({type:"textord",names:["\\@char"],props:{numArgs:1,allowedInText:!0},handler(u,s){let{parser:o}=u;const d=Ue(s[0],"ordgroup").body;let v="";for(let z=0;z<d.length;z++){const q=Ue(d[z],"textord");v+=q.text}let w=parseInt(v),T;if(isNaN(w))throw new i("\\@char has non-numeric argument "+v);if(w<0||w>=1114111)throw new i("\\@char with invalid code point "+v);return w<=65535?T=String.fromCharCode(w):(w-=65536,T=String.fromCharCode((w>>10)+55296,(w&1023)+56320)),{type:"textord",mode:o.mode,text:T}}});const bc=(u,s)=>{const o=Q0(u.body,s.withColor(u.color),!1);return On(o)},gc=(u,s)=>{const o=Lt(u.body,s.withColor(u.color)),f=new ge("mstyle",o);return f.setAttribute("mathcolor",u.color),f};Ae({type:"color",names:["\\textcolor"],props:{numArgs:2,allowedInText:!0,argTypes:["color","original"]},handler(u,s){let{parser:o}=u;const f=Ue(s[0],"color-token").color,d=s[1];return{type:"color",mode:o.mode,color:f,body:j0(d)}},htmlBuilder:bc,mathmlBuilder:gc}),Ae({type:"color",names:["\\color"],props:{numArgs:1,allowedInText:!0,argTypes:["color"]},handler(u,s){let{parser:o,breakOnTokenText:f}=u;const d=Ue(s[0],"color-token").color;o.gullet.macros.set("\\current@color",d);const v=o.parseExpression(!0,f);return{type:"color",mode:o.mode,color:d,body:v}},htmlBuilder:bc,mathmlBuilder:gc}),Ae({type:"cr",names:["\\\\"],props:{numArgs:0,numOptionalArgs:0,allowedInText:!0},handler(u,s,o){let{parser:f}=u;const d=f.gullet.future().text==="["?f.parseSizeGroup(!0):null,v=!f.settings.displayMode||!f.settings.useStrictBehavior("newLineInDisplayMode","In LaTeX, \\\\ or \\newline does nothing in display mode");return{type:"cr",mode:f.mode,newLine:v,size:d&&Ue(d,"size").value}},htmlBuilder(u,s){const o=me(["mspace"],[],s);return u.newLine&&(o.classes.push("newline"),u.size&&(o.style.marginTop=Z(_e(u.size,s)))),o},mathmlBuilder(u,s){const o=new ge("mspace");return u.newLine&&(o.setAttribute("linebreak","newline"),u.size&&o.setAttribute("height",Z(_e(u.size,s)))),o}});const e1={"\\global":"\\global","\\long":"\\\\globallong","\\\\globallong":"\\\\globallong","\\def":"\\gdef","\\gdef":"\\gdef","\\edef":"\\xdef","\\xdef":"\\xdef","\\let":"\\\\globallet","\\futurelet":"\\\\globalfuture"},$c=u=>{const s=u.text;if(/^(?:[\\{}$&#^_]|EOF)$/.test(s))throw new i("Expected a control sequence",u);return s},C6=u=>{let s=u.gullet.popToken();return s.text==="="&&(s=u.gullet.popToken(),s.text===" "&&(s=u.gullet.popToken())),s},xc=(u,s,o,f)=>{let d=u.gullet.macros.get(o.text);d==null&&(o.noexpand=!0,d={tokens:[o],numArgs:0,unexpandable:!u.gullet.isExpandable(o.text)}),u.gullet.macros.set(s,d,f)};Ae({type:"internal",names:["\\global","\\long","\\\\globallong"],props:{numArgs:0,allowedInText:!0},handler(u){let{parser:s,funcName:o}=u;s.consumeSpaces();const f=s.fetch();if(e1[f.text])return(o==="\\global"||o==="\\\\globallong")&&(f.text=e1[f.text]),Ue(s.parseFunction(),"internal");throw new i("Invalid token after macro prefix",f)}}),Ae({type:"internal",names:["\\def","\\gdef","\\edef","\\xdef"],props:{numArgs:0,allowedInText:!0,primitive:!0},handler(u){let{parser:s,funcName:o}=u,f=s.gullet.popToken();const d=f.text;if(/^(?:[\\{}$&#^_]|EOF)$/.test(d))throw new i("Expected a control sequence",f);let v=0,w;const T=[[]];for(;s.gullet.future().text!=="{";)if(f=s.gullet.popToken(),f.text==="#"){if(s.gullet.future().text==="{"){w=s.gullet.future(),T[v].push("{");break}if(f=s.gullet.popToken(),!/^[1-9]$/.test(f.text))throw new i('Invalid argument number "'+f.text+'"');if(parseInt(f.text)!==v+1)throw new i('Argument number "'+f.text+'" out of order');v++,T.push([])}else{if(f.text==="EOF")throw new i("Expected a macro definition");T[v].push(f.text)}let{tokens:z}=s.gullet.consumeArg();return w&&z.unshift(w),(o==="\\edef"||o==="\\xdef")&&(z=s.gullet.expandTokens(z),z.reverse()),s.gullet.macros.set(d,{tokens:z,numArgs:v,delimiters:T},o===e1[o]),{type:"internal",mode:s.mode}}}),Ae({type:"internal",names:["\\let","\\\\globallet"],props:{numArgs:0,allowedInText:!0,primitive:!0},handler(u){let{parser:s,funcName:o}=u;const f=$c(s.gullet.popToken());s.gullet.consumeSpaces();const d=C6(s);return xc(s,f,d,o==="\\\\globallet"),{type:"internal",mode:s.mode}}}),Ae({type:"internal",names:["\\futurelet","\\\\globalfuture"],props:{numArgs:0,allowedInText:!0,primitive:!0},handler(u){let{parser:s,funcName:o}=u;const f=$c(s.gullet.popToken()),d=s.gullet.popToken(),v=s.gullet.popToken();return xc(s,f,v,o==="\\\\globalfuture"),s.gullet.pushToken(v),s.gullet.pushToken(d),{type:"internal",mode:s.mode}}});const Ba=function(u,s,o){const f=I0.math[u]&&I0.math[u].replace,d=Fu(f||u,s,o);if(!d)throw new Error("Unsupported symbol "+u+" and font size "+s+".");return d},t1=function(u,s,o,f){const d=o.havingBaseStyle(s),v=me(f.concat(d.sizingClasses(o)),[u],o),w=d.sizeMultiplier/o.sizeMultiplier;return v.height*=w,v.depth*=w,v.maxFontSize=d.sizeMultiplier,v},yc=function(u,s,o){const f=s.havingBaseStyle(o),d=(1-s.sizeMultiplier/f.sizeMultiplier)*s.fontMetrics().axisHeight;u.classes.push("delimcenter"),u.style.top=Z(d),u.height-=d,u.depth+=d},D6=function(u,s,o,f,d,v){const w=yt(u,"Main-Regular",d,f),T=t1(w,s,f,v);return yc(T,f,s),T},M6=function(u,s,o,f){return yt(u,"Size"+s+"-Regular",o,f)},vc=function(u,s,o,f,d,v){const w=M6(u,s,d,f),T=t1(me(["delimsizing","size"+s],[w],f),ze.TEXT,f,v);return o&&yc(T,f,ze.TEXT),T},n1=function(u,s,o){let f;return s==="Size1-Regular"?f="delim-size1":f="delim-size4",{type:"elem",elem:me(["delimsizinginner",f],[me([],[yt(u,s,o)])])}},r1=function(u,s,o){const f=gn["Size4-Regular"][u.charCodeAt(0)]?gn["Size4-Regular"][u.charCodeAt(0)][4]:gn["Size1-Regular"][u.charCodeAt(0)][4],d=new on("inner",Q(u,Math.round(1e3*s))),v=new Zt([d],{width:Z(f),height:Z(s),style:"width:"+Z(f),viewBox:"0 0 "+1e3*f+" "+Math.round(1e3*s),preserveAspectRatio:"xMinYMin"}),w=lr([],[v],o);return w.height=s,w.style.height=Z(s),w.style.width=Z(f),{type:"elem",elem:w}},a1=.008,Yi={type:"kern",size:-1*a1},z6=new Set(["|","\\lvert","\\rvert","\\vert"]),E6=new Set(["\\|","\\lVert","\\rVert","\\Vert"]),_c=function(u,s,o,f,d,v){let w,T,z,q,V="",X=0;w=z=q=u,T=null;let J="Size1-Regular";u==="\\uparrow"?z=q="⏐":u==="\\Uparrow"?z=q="‖":u==="\\downarrow"?w=z="⏐":u==="\\Downarrow"?w=z="‖":u==="\\updownarrow"?(w="\\uparrow",z="⏐",q="\\downarrow"):u==="\\Updownarrow"?(w="\\Uparrow",z="‖",q="\\Downarrow"):z6.has(u)?(z="∣",V="vert",X=333):E6.has(u)?(z="∥",V="doublevert",X=556):u==="["||u==="\\lbrack"?(w="⎡",z="⎢",q="⎣",J="Size4-Regular",V="lbrack",X=667):u==="]"||u==="\\rbrack"?(w="⎤",z="⎥",q="⎦",J="Size4-Regular",V="rbrack",X=667):u==="\\lfloor"||u==="⌊"?(z=w="⎢",q="⎣",J="Size4-Regular",V="lfloor",X=667):u==="\\lceil"||u==="⌈"?(w="⎡",z=q="⎢",J="Size4-Regular",V="lceil",X=667):u==="\\rfloor"||u==="⌋"?(z=w="⎥",q="⎦",J="Size4-Regular",V="rfloor",X=667):u==="\\rceil"||u==="⌉"?(w="⎤",z=q="⎥",J="Size4-Regular",V="rceil",X=667):u==="("||u==="\\lparen"?(w="⎛",z="⎜",q="⎝",J="Size4-Regular",V="lparen",X=875):u===")"||u==="\\rparen"?(w="⎞",z="⎟",q="⎠",J="Size4-Regular",V="rparen",X=875):u==="\\{"||u==="\\lbrace"?(w="⎧",T="⎨",q="⎩",z="⎪",J="Size4-Regular"):u==="\\}"||u==="\\rbrace"?(w="⎫",T="⎬",q="⎭",z="⎪",J="Size4-Regular"):u==="\\lgroup"||u==="⟮"?(w="⎧",q="⎩",z="⎪",J="Size4-Regular"):u==="\\rgroup"||u==="⟯"?(w="⎫",q="⎭",z="⎪",J="Size4-Regular"):u==="\\lmoustache"||u==="⎰"?(w="⎧",q="⎭",z="⎪",J="Size4-Regular"):(u==="\\rmoustache"||u==="⎱")&&(w="⎫",q="⎩",z="⎪",J="Size4-Regular");const se=Ba(w,J,d),ue=se.height+se.depth,Te=Ba(z,J,d),Ke=Te.height+Te.depth,je=Ba(q,J,d),Qe=je.height+je.depth;let V0=0,d0=1;if(T!==null){const Qt=Ba(T,J,d);V0=Qt.height+Qt.depth,d0=2}const W0=ue+Qe+V0,lt=Math.max(0,Math.ceil((s-W0)/(d0*Ke))),U0=W0+lt*d0*Ke;let aa=f.fontMetrics().axisHeight;o&&(aa*=f.sizeMultiplier);const rs=U0/2-aa,vt=[];if(V.length>0){const Qt=U0-ue-Qe,ia=Math.round(U0*1e3),sa=fe(V,Math.round(Qt*1e3)),o0=new on(V,sa),P0=Z(X/1e3),v0=Z(ia/1e3),K0=new Zt([o0],{width:P0,height:v0,viewBox:"0 0 "+X+" "+ia}),en=lr([],[K0],f);en.height=ia/1e3,en.style.width=P0,en.style.height=v0,vt.push({type:"elem",elem:en})}else{if(vt.push(n1(q,J,d)),vt.push(Yi),T===null){const Qt=U0-ue-Qe+2*a1;vt.push(r1(z,Qt,f))}else{const Qt=(U0-ue-Qe-V0)/2+2*a1;vt.push(r1(z,Qt,f)),vt.push(Yi),vt.push(n1(T,J,d)),vt.push(Yi),vt.push(r1(z,Qt,f))}vt.push(Yi),vt.push(n1(w,J,d))}const as=f.havingBaseStyle(ze.TEXT),is=s0({positionType:"bottom",positionData:rs,children:vt});return t1(me(["delimsizing","mult"],[is],as),ze.TEXT,f,v)},i1=80,s1=.08,u1=function(u,s,o,f,d){const v=Y(u,f,o),w=new on(u,v),T=new Zt([w],{width:"400em",height:Z(s),viewBox:"0 0 400000 "+o,preserveAspectRatio:"xMinYMin slice"});return lr(["hide-tail"],[T],d)},N6=function(u,s){const o=s.havingBaseSizing(),f=Tc("\\surd",u*o.sizeMultiplier,Ac,o);let d=o.sizeMultiplier;const v=Math.max(0,s.minRuleThickness-s.fontMetrics().sqrtRuleThickness);let w,T,z,q,V;return f.type==="small"?(q=1e3+1e3*v+i1,u<1?d=1:u<1.4&&(d=.7),T=(1+v+s1)/d,z=(1+v)/d,w=u1("sqrtMain",T,q,v,s),w.style.minWidth="0.853em",V=.833/d):f.type==="large"?(q=(1e3+i1)*qa[f.size],z=(qa[f.size]+v)/d,T=(qa[f.size]+v+s1)/d,w=u1("sqrtSize"+f.size,T,q,v,s),w.style.minWidth="1.02em",V=1/d):(T=u+v+s1,z=u+v,q=Math.floor(1e3*u+v)+i1,w=u1("sqrtTall",T,q,v,s),w.style.minWidth="0.742em",V=1.056),w.height=z,w.style.height=Z(T),{span:w,advanceWidth:V,ruleWidth:(s.fontMetrics().sqrtRuleThickness+v)*d}},wc=new Set(["(","\\lparen",")","\\rparen","[","\\lbrack","]","\\rbrack","\\{","\\lbrace","\\}","\\rbrace","\\lfloor","\\rfloor","⌊","⌋","\\lceil","\\rceil","⌈","⌉","\\surd"]),B6=new Set(["\\uparrow","\\downarrow","\\updownarrow","\\Uparrow","\\Downarrow","\\Updownarrow","|","\\|","\\vert","\\Vert","\\lvert","\\rvert","\\lVert","\\rVert","\\lgroup","\\rgroup","⟮","⟯","\\lmoustache","\\rmoustache","⎰","⎱"]),kc=new Set(["<",">","\\langle","\\rangle","/","\\backslash","\\lt","\\gt"]),qa=[0,1.2,1.8,2.4,3],Sc=function(u,s,o,f,d){if(u==="<"||u==="\\lt"||u==="⟨"?u="\\langle":(u===">"||u==="\\gt"||u==="⟩")&&(u="\\rangle"),wc.has(u)||kc.has(u))return vc(u,s,!1,o,f,d);if(B6.has(u))return _c(u,qa[s],!1,o,f,d);throw new i("Illegal delimiter: '"+u+"'")},q6=[{type:"small",style:ze.SCRIPTSCRIPT},{type:"small",style:ze.SCRIPT},{type:"small",style:ze.TEXT},{type:"large",size:1},{type:"large",size:2},{type:"large",size:3},{type:"large",size:4}],F6=[{type:"small",style:ze.SCRIPTSCRIPT},{type:"small",style:ze.SCRIPT},{type:"small",style:ze.TEXT},{type:"stack"}],Ac=[{type:"small",style:ze.SCRIPTSCRIPT},{type:"small",style:ze.SCRIPT},{type:"small",style:ze.TEXT},{type:"large",size:1},{type:"large",size:2},{type:"large",size:3},{type:"large",size:4},{type:"stack"}],R6=function(u){if(u.type==="small")return"Main-Regular";if(u.type==="large")return"Size"+u.size+"-Regular";if(u.type==="stack")return"Size4-Regular";{const s=u.type;throw new Error("Add support for delim type '"+s+"' here.")}},Tc=function(u,s,o,f){const d=Math.min(2,3-f.style.size);for(let v=d;v<o.length;v++){const w=o[v];if(w.type==="stack")break;const T=Ba(u,R6(w),"math");let z=T.height+T.depth;if(w.type==="small"){const q=f.havingBaseStyle(w.style);z*=q.sizeMultiplier}if(z>s)return w}return o[o.length-1]},o1=function(u,s,o,f,d,v){u==="<"||u==="\\lt"||u==="⟨"?u="\\langle":(u===">"||u==="\\gt"||u==="⟩")&&(u="\\rangle");let w;kc.has(u)?w=q6:wc.has(u)?w=Ac:w=F6;const T=Tc(u,s,w,f);return T.type==="small"?D6(u,T.style,o,f,d,v):T.type==="large"?vc(u,T.size,o,f,d,v):_c(u,s,o,f,d,v)},l1=function(u,s,o,f,d,v){const w=f.fontMetrics().axisHeight*f.sizeMultiplier,T=901,z=5/f.fontMetrics().ptPerEm,q=Math.max(s-w,o+w),V=Math.max(q/500*T,2*q-z);return o1(u,V,!0,f,d,v)},Cc={"\\bigl":{mclass:"mopen",size:1},"\\Bigl":{mclass:"mopen",size:2},"\\biggl":{mclass:"mopen",size:3},"\\Biggl":{mclass:"mopen",size:4},"\\bigr":{mclass:"mclose",size:1},"\\Bigr":{mclass:"mclose",size:2},"\\biggr":{mclass:"mclose",size:3},"\\Biggr":{mclass:"mclose",size:4},"\\bigm":{mclass:"mrel",size:1},"\\Bigm":{mclass:"mrel",size:2},"\\biggm":{mclass:"mrel",size:3},"\\Biggm":{mclass:"mrel",size:4},"\\big":{mclass:"mord",size:1},"\\Big":{mclass:"mord",size:2},"\\bigg":{mclass:"mord",size:3},"\\Bigg":{mclass:"mord",size:4}},L6=new Set(["(","\\lparen",")","\\rparen","[","\\lbrack","]","\\rbrack","\\{","\\lbrace","\\}","\\rbrace","\\lfloor","\\rfloor","⌊","⌋","\\lceil","\\rceil","⌈","⌉","<",">","\\langle","⟨","\\rangle","⟩","\\lt","\\gt","\\lvert","\\rvert","\\lVert","\\rVert","\\lgroup","\\rgroup","⟮","⟯","\\lmoustache","\\rmoustache","⎰","⎱","/","\\backslash","|","\\vert","\\|","\\Vert","\\uparrow","\\Uparrow","\\downarrow","\\Downarrow","\\updownarrow","\\Updownarrow","."]);function Dc(u){return"isMiddle"in u}function Zi(u,s){const o=Ui(u);if(o&&L6.has(o.text))return o;throw o?new i("Invalid delimiter '"+o.text+"' after '"+s.funcName+"'",u):new i("Invalid delimiter type '"+u.type+"'",u)}Ae({type:"delimsizing",names:["\\bigl","\\Bigl","\\biggl","\\Biggl","\\bigr","\\Bigr","\\biggr","\\Biggr","\\bigm","\\Bigm","\\biggm","\\Biggm","\\big","\\Big","\\bigg","\\Bigg"],props:{numArgs:1,argTypes:["primitive"]},handler:(u,s)=>{const o=Zi(s[0],u);return{type:"delimsizing",mode:u.parser.mode,size:Cc[u.funcName].size,mclass:Cc[u.funcName].mclass,delim:o.text}},htmlBuilder:(u,s)=>u.delim==="."?me([u.mclass]):Sc(u.delim,u.size,s,u.mode,[u.mclass]),mathmlBuilder:u=>{const s=[];u.delim!=="."&&s.push(Jt(u.delim,u.mode));const o=new ge("mo",s);u.mclass==="mopen"||u.mclass==="mclose"?o.setAttribute("fence","true"):o.setAttribute("fence","false"),o.setAttribute("stretchy","true");const f=Z(qa[u.size]);return o.setAttribute("minsize",f),o.setAttribute("maxsize",f),o}});function Mc(u){if(!u.body)throw new Error("Bug: The leftright ParseNode wasn't fully parsed.")}Ae({type:"leftright-right",names:["\\right"],props:{numArgs:1,primitive:!0},handler:(u,s)=>{const o=u.parser.gullet.macros.get("\\current@color");if(o&&typeof o!="string")throw new i("\\current@color set to non-string in \\right");return{type:"leftright-right",mode:u.parser.mode,delim:Zi(s[0],u).text,color:o}}}),Ae({type:"leftright",names:["\\left"],props:{numArgs:1,primitive:!0},handler:(u,s)=>{const o=Zi(s[0],u),f=u.parser;++f.leftrightDepth;const d=f.parseExpression(!1);--f.leftrightDepth,f.expect("\\right",!1);const v=Ue(f.parseFunction(),"leftright-right");return{type:"leftright",mode:f.mode,body:d,left:o.text,right:v.delim,rightColor:v.color}},htmlBuilder:(u,s)=>{Mc(u);const o=Q0(u.body,s,!0,["mopen","mclose"]);let f=0,d=0,v=!1;for(let z=0;z<o.length;z++){const q=o[z];Dc(q)?v=!0:(f=Math.max(o[z].height,f),d=Math.max(o[z].depth,d))}f*=s.sizeMultiplier,d*=s.sizeMultiplier;let w;if(u.left==="."?w=Na(s,["mopen"]):w=l1(u.left,f,d,s,u.mode,["mopen"]),o.unshift(w),v)for(let z=1;z<o.length;z++){const q=o[z];if(Dc(q)){const V=q.isMiddle;o[z]=l1(V.delim,f,d,V.options,u.mode,[])}}let T;if(u.right===".")T=Na(s,["mclose"]);else{const z=u.rightColor?s.withColor(u.rightColor):s;T=l1(u.right,f,d,z,u.mode,["mclose"])}return o.push(T),me(["minner"],o,s)},mathmlBuilder:(u,s)=>{Mc(u);const o=Lt(u.body,s);if(u.left!=="."){const f=new ge("mo",[Jt(u.left,u.mode)]);f.setAttribute("fence","true"),o.unshift(f)}if(u.right!=="."){const f=new ge("mo",[Jt(u.right,u.mode)]);f.setAttribute("fence","true"),u.rightColor&&f.setAttribute("mathcolor",u.rightColor),o.push(f)}return Yu(o)}}),Ae({type:"middle",names:["\\middle"],props:{numArgs:1,primitive:!0},handler:(u,s)=>{const o=Zi(s[0],u);if(!u.parser.leftrightDepth)throw new i("\\middle without preceding \\left",o);return{type:"middle",mode:u.parser.mode,delim:o.text}},htmlBuilder:(u,s)=>{let o;return u.delim==="."?o=Na(s,[]):(o=Sc(u.delim,1,s,u.mode,[]),o.isMiddle={delim:u.delim,options:s}),o},mathmlBuilder:(u,s)=>{const o=u.delim==="\\vert"||u.delim==="|"?Jt("|","text"):Jt(u.delim,u.mode),f=new ge("mo",[o]);return f.setAttribute("fence","true"),f.setAttribute("lspace","0.05em"),f.setAttribute("rspace","0.05em"),f}});const Ji=(u,s)=>{const o=na(u0(u.body,s),s),f=u.label.slice(1);let d=s.sizeMultiplier,v,w;const T=A(u.body);if(f==="sout")v=me(["stretchy","sout"]),v.height=s.fontMetrics().defaultRuleThickness/d,w=-.5*s.fontMetrics().xHeight;else if(f==="phase"){const q=_e({number:.6,unit:"pt"},s),V=_e({number:.35,unit:"ex"},s),X=s.havingBaseSizing();d=d/X.sizeMultiplier;const J=o.height+o.depth+q+V;o.style.paddingLeft=Z(J/2+q);const se=Math.floor(1e3*J*d),ue=I(se),Te=new Zt([new on("phase",ue)],{width:"400em",height:Z(se/1e3),viewBox:"0 0 400000 "+se,preserveAspectRatio:"xMinYMin slice"});v=lr(["hide-tail"],[Te],s),v.style.height=Z(J),w=o.depth+q+V}else{/cancel/.test(f)?T||o.classes.push("cancel-pad"):f==="angl"?o.classes.push("anglpad"):o.classes.push("boxpad");let q,V,X=0;/box/.test(f)?(X=Math.max(s.fontMetrics().fboxrule,s.minRuleThickness),q=s.fontMetrics().fboxsep+(f==="colorbox"?0:X),V=q):f==="angl"?(X=Math.max(s.fontMetrics().defaultRuleThickness,s.minRuleThickness),q=4*X,V=Math.max(0,.25-o.depth)):(q=T?.2:0,V=q),v=x6(o,f,q,V,s),/fbox|boxed|fcolorbox/.test(f)?(v.style.borderStyle="solid",v.style.borderWidth=Z(X)):f==="angl"&&X!==.049&&(v.style.borderTopWidth=Z(X),v.style.borderRightWidth=Z(X)),w=o.depth+V,u.backgroundColor&&(v.style.backgroundColor=u.backgroundColor,u.borderColor&&(v.style.borderColor=u.borderColor))}let z;if(u.backgroundColor)z=s0({positionType:"individualShift",children:[{type:"elem",elem:v,shift:w},{type:"elem",elem:o,shift:0}]});else{const q=/cancel|phase/.test(f)?["svg-align"]:[];z=s0({positionType:"individualShift",children:[{type:"elem",elem:o,shift:0},{type:"elem",elem:v,shift:w,wrapperClasses:q}]})}return/cancel/.test(f)&&(z.height=o.height,z.depth=o.depth),/cancel/.test(f)&&!T?me(["mord","cancel-lap"],[z],s):me(["mord"],[z],s)},Qi=(u,s)=>{let o;const f=new ge(u.label.includes("colorbox")?"mpadded":"menclose",[b0(u.body,s)]);switch(u.label){case"\\cancel":f.setAttribute("notation","updiagonalstrike");break;case"\\bcancel":f.setAttribute("notation","downdiagonalstrike");break;case"\\phase":f.setAttribute("notation","phasorangle");break;case"\\sout":f.setAttribute("notation","horizontalstrike");break;case"\\fbox":f.setAttribute("notation","box");break;case"\\angl":f.setAttribute("notation","actuarial");break;case"\\fcolorbox":case"\\colorbox":if(o=s.fontMetrics().fboxsep*s.fontMetrics().ptPerEm,f.setAttribute("width","+"+2*o+"pt"),f.setAttribute("height","+"+2*o+"pt"),f.setAttribute("lspace",o+"pt"),f.setAttribute("voffset",o+"pt"),u.label==="\\fcolorbox"){const d=Math.max(s.fontMetrics().fboxrule,s.minRuleThickness);f.setAttribute("style","border: "+Z(d)+" solid "+u.borderColor)}break;case"\\xcancel":f.setAttribute("notation","updiagonalstrike downdiagonalstrike");break}return u.backgroundColor&&f.setAttribute("mathbackground",u.backgroundColor),f};Ae({type:"enclose",names:["\\colorbox"],props:{numArgs:2,allowedInText:!0,argTypes:["color","hbox"]},handler(u,s,o){let{parser:f,funcName:d}=u;const v=Ue(s[0],"color-token").color,w=s[1];return{type:"enclose",mode:f.mode,label:d,backgroundColor:v,body:w}},htmlBuilder:Ji,mathmlBuilder:Qi}),Ae({type:"enclose",names:["\\fcolorbox"],props:{numArgs:3,allowedInText:!0,argTypes:["color","color","hbox"]},handler(u,s,o){let{parser:f,funcName:d}=u;const v=Ue(s[0],"color-token").color,w=Ue(s[1],"color-token").color,T=s[2];return{type:"enclose",mode:f.mode,label:d,backgroundColor:w,borderColor:v,body:T}},htmlBuilder:Ji,mathmlBuilder:Qi}),Ae({type:"enclose",names:["\\fbox"],props:{numArgs:1,argTypes:["hbox"],allowedInText:!0},handler(u,s){let{parser:o}=u;return{type:"enclose",mode:o.mode,label:"\\fbox",body:s[0]}}}),Ae({type:"enclose",names:["\\cancel","\\bcancel","\\xcancel","\\phase"],props:{numArgs:1},handler(u,s){let{parser:o,funcName:f}=u;const d=s[0];return{type:"enclose",mode:o.mode,label:f,body:d}},htmlBuilder:Ji,mathmlBuilder:Qi}),Ae({type:"enclose",names:["\\sout"],props:{numArgs:1,allowedInText:!0},handler(u,s){let{parser:o,funcName:f}=u;o.mode==="math"&&o.settings.reportNonstrict("mathVsSout","LaTeX's \\sout works only in text mode");const d=s[0];return{type:"enclose",mode:o.mode,label:f,body:d}},htmlBuilder:Ji,mathmlBuilder:Qi}),Ae({type:"enclose",names:["\\angl"],props:{numArgs:1,argTypes:["hbox"],allowedInText:!1},handler(u,s){let{parser:o}=u;return{type:"enclose",mode:o.mode,label:"\\angl",body:s[0]}}});const zc={};function $n(u){let{type:s,names:o,props:f,handler:d,htmlBuilder:v,mathmlBuilder:w}=u;const T={type:s,numArgs:f.numArgs||0,allowedInText:!1,numOptionalArgs:0,handler:d};for(let z=0;z<o.length;++z)zc[o[z]]=T;v&&(Pi[s]=v),w&&(Oi[s]=w)}const Ec={};function M(u,s){Ec[u]=s}class Bt{constructor(s,o,f){this.lexer=void 0,this.start=void 0,this.end=void 0,this.lexer=s,this.start=o,this.end=f}static range(s,o){return o?!s||!s.loc||!o.loc||s.loc.lexer!==o.loc.lexer?null:new Bt(s.loc.lexer,s.loc.start,o.loc.end):s&&s.loc}}class It{constructor(s,o){this.text=void 0,this.loc=void 0,this.noexpand=void 0,this.treatAsRelax=void 0,this.text=s,this.loc=o}range(s,o){return new It(o,Bt.range(this,s))}}function Nc(u){const s=[];u.consumeSpaces();let o=u.fetch().text;for(o==="\\relax"&&(u.consume(),u.consumeSpaces(),o=u.fetch().text);o==="\\hline"||o==="\\hdashline";)u.consume(),s.push(o==="\\hdashline"),u.consumeSpaces(),o=u.fetch().text;return s}const es=u=>{if(!u.parser.settings.displayMode)throw new i("{"+u.envName+"} can be used only in display mode.")},I6=new Set(["gather","gather*"]);function c1(u){if(!u.includes("ed"))return!u.includes("*")}function hr(u,s,o){let{hskipBeforeAndAfter:f,addJot:d,cols:v,arraystretch:w,colSeparationType:T,autoTag:z,singleRow:q,emptySingleRow:V,maxNumCols:X,leqno:J}=s;if(u.gullet.beginGroup(),q||u.gullet.macros.set("\\cr","\\\\\\relax"),!w){const d0=u.gullet.expandMacroAsText("\\arraystretch");if(d0==null)w=1;else if(w=parseFloat(d0),!w||w<0)throw new i("Invalid \\arraystretch: "+d0)}u.gullet.beginGroup();let se=[];const ue=[se],Te=[],Ke=[],je=z!=null?[]:void 0;function Qe(){z&&u.gullet.macros.set("\\@eqnsw","1",!0)}function V0(){je&&(u.gullet.macros.get("\\df@tag")?(je.push(u.subparse([new It("\\df@tag")])),u.gullet.macros.set("\\df@tag",void 0,!0)):je.push(!!z&&u.gullet.macros.get("\\@eqnsw")==="1"))}for(Qe(),Ke.push(Nc(u));;){const d0=u.parseExpression(!1,q?"\\end":"\\\\");u.gullet.endGroup(),u.gullet.beginGroup();let W0={type:"ordgroup",mode:u.mode,body:d0};o&&(W0={type:"styling",mode:u.mode,style:o,resetFont:!0,body:[W0]}),se.push(W0);const lt=u.fetch().text;if(lt==="&"){if(X&&se.length===X){if(q||T)throw new i("Too many tab characters: &",u.nextToken);u.settings.reportNonstrict("textEnv","Too few columns specified in the {array} column argument.")}u.consume()}else if(lt==="\\end"){V0(),se.length===1&&W0.type==="styling"&&W0.body.length===1&&W0.body[0].type==="ordgroup"&&W0.body[0].body.length===0&&(ue.length>1||!V)&&ue.pop(),Ke.length<ue.length+1&&Ke.push([]);break}else if(lt==="\\\\"){u.consume();let U0;u.gullet.future().text!==" "&&(U0=u.parseSizeGroup(!0)),Te.push(U0?U0.value:null),V0(),Ke.push(Nc(u)),se=[],ue.push(se),Qe()}else throw new i("Expected & or \\\\ or \\cr or \\end",u.nextToken)}return u.gullet.endGroup(),u.gullet.endGroup(),{type:"array",mode:u.mode,addJot:d,arraystretch:w,body:ue,cols:v,rowGaps:Te,hskipBeforeAndAfter:f,hLinesBeforeRow:Ke,colSeparationType:T,tags:je,leqno:J}}function h1(u){return u.slice(0,1)==="d"?"display":"text"}const xn=function(u,s){let o,f;const d=u.body.length,v=u.hLinesBeforeRow;let w=0;const T=new Array(d),z=[],q=Math.max(s.fontMetrics().arrayRuleWidth,s.minRuleThickness),V=1/s.fontMetrics().ptPerEm;let X=5*V;u.colSeparationType&&u.colSeparationType==="small"&&(X=.2778*(s.havingStyle(ze.SCRIPT).sizeMultiplier/s.sizeMultiplier));const J=u.colSeparationType==="CD"?_e({number:3,unit:"ex"},s):12*V,se=3*V,ue=u.arraystretch*J,Te=.7*ue,Ke=.3*ue;let je=0;function Qe(o0){for(let P0=0;P0<o0.length;++P0)P0>0&&(je+=.25),z.push({pos:je,isDashed:o0[P0]})}for(Qe(v[0]),o=0;o<u.body.length;++o){const o0=u.body[o];let P0=Te,v0=Ke;w<o0.length&&(w=o0.length);const K0={cells:new Array(o0.length),height:0,depth:0,pos:0};for(f=0;f<o0.length;++f){const tn=u0(o0[f],s);v0<tn.depth&&(v0=tn.depth),P0<tn.height&&(P0=tn.height),K0.cells[f]=tn}const en=u.rowGaps[o];let Gn=0;en&&(Gn=_e(en,s),Gn>0&&(Gn+=Ke,v0<Gn&&(v0=Gn),Gn=0)),u.addJot&&o<u.body.length-1&&(v0+=se),K0.height=P0,K0.depth=v0,je+=P0,K0.pos=je,je+=v0+Gn,T[o]=K0,Qe(v[o+1])}const V0=je/2+s.fontMetrics().axisHeight,d0=u.cols||[],W0=[];let lt,U0;const aa=[];if(u.tags&&u.tags.some(o0=>o0))for(o=0;o<d;++o){const o0=T[o],P0=o0.pos-V0,v0=u.tags[o];let K0;v0===!0?K0=me(["eqn-num"],[],s):v0===!1?K0=me([],[],s):K0=me([],Q0(v0,s,!0),s),K0.depth=o0.depth,K0.height=o0.height,aa.push({type:"elem",elem:K0,shift:P0})}for(f=0,U0=0;f<w||U0<d0.length;++f,++U0){var rs;let o0=d0[U0],P0=!0;for(;((vt=o0)==null?void 0:vt.type)==="separator";){var vt;if(P0||(lt=me(["arraycolsep"],[]),lt.style.width=Z(s.fontMetrics().doubleRuleSep),W0.push(lt)),o0.separator==="|"||o0.separator===":"){const tn=o0.separator==="|"?"solid":"dashed",ln=me(["vertical-separator"],[],s);ln.style.height=Z(je),ln.style.borderRightWidth=Z(q),ln.style.borderRightStyle=tn,ln.style.margin="0 "+Z(-q/2);const ss=je-V0;ss&&(ln.style.verticalAlign=Z(-ss)),W0.push(ln)}else throw new i("Invalid separator type: "+o0.separator);U0++,o0=d0[U0],P0=!1}if(f>=w)continue;let v0;if(f>0||u.hskipBeforeAndAfter){var as,is;v0=(as=(is=o0)==null?void 0:is.pregap)!=null?as:X,v0!==0&&(lt=me(["arraycolsep"],[]),lt.style.width=Z(v0),W0.push(lt))}const K0=[];for(o=0;o<d;++o){const tn=T[o],ln=tn.cells[f];if(!ln)continue;const ss=tn.pos-V0;ln.depth=tn.depth,ln.height=tn.height,K0.push({type:"elem",elem:ln,shift:ss})}const en=s0({positionType:"individualShift",children:K0}),Gn=me(["col-align-"+(((rs=o0)==null?void 0:rs.align)||"c")],[en]);if(W0.push(Gn),f<w-1||u.hskipBeforeAndAfter){var Qt,ia;v0=(Qt=(ia=o0)==null?void 0:ia.postgap)!=null?Qt:X,v0!==0&&(lt=me(["arraycolsep"],[]),lt.style.width=Z(v0),W0.push(lt))}}let sa=me(["mtable"],W0);if(z.length>0){const o0=ta("hline",s,q),P0=ta("hdashline",s,q),v0=[{type:"elem",elem:sa,shift:0}];for(;z.length>0;){const K0=z.pop(),en=K0.pos-V0;K0.isDashed?v0.push({type:"elem",elem:P0,shift:en}):v0.push({type:"elem",elem:o0,shift:en})}sa=s0({positionType:"individualShift",children:v0})}if(aa.length===0)return me(["mord"],[sa],s);{const o0=s0({positionType:"individualShift",children:aa}),P0=me(["tag"],[o0],s);return On([sa,P0])}},P6={c:"center ",l:"left ",r:"right "},yn=function(u,s){const o=[],f=new ge("mtd",[],["mtr-glue"]),d=new ge("mtd",[],["mml-eqn-num"]);for(let X=0;X<u.body.length;X++){const J=u.body[X],se=[];for(let ue=0;ue<J.length;ue++)se.push(new ge("mtd",[b0(J[ue],s)]));u.tags&&u.tags[X]&&(se.unshift(f),se.push(f),u.leqno?se.unshift(d):se.push(d)),o.push(new ge("mtr",se))}let v=new ge("mtable",o);const w=u.arraystretch===.5?.1:.16+u.arraystretch-1+(u.addJot?.09:0);v.setAttribute("rowspacing",Z(w));let T="",z="";if(u.cols&&u.cols.length>0){const X=u.cols;let J="",se=!1,ue=0,Te=X.length;X[0].type==="separator"&&(T+="top ",ue=1),X[X.length-1].type==="separator"&&(T+="bottom ",Te-=1);for(let Ke=ue;Ke<Te;Ke++){const je=X[Ke];je.type==="align"?(z+=P6[je.align],se&&(J+="none "),se=!0):je.type==="separator"&&se&&(J+=je.separator==="|"?"solid ":"dashed ",se=!1)}v.setAttribute("columnalign",z.trim()),/[sd]/.test(J)&&v.setAttribute("columnlines",J.trim())}if(u.colSeparationType==="align"){const X=u.cols||[];let J="";for(let se=1;se<X.length;se++)J+=se%2?"0em ":"1em ";v.setAttribute("columnspacing",J.trim())}else u.colSeparationType==="alignat"||u.colSeparationType==="gather"?v.setAttribute("columnspacing","0em"):u.colSeparationType==="small"?v.setAttribute("columnspacing","0.2778em"):u.colSeparationType==="CD"?v.setAttribute("columnspacing","0.5em"):v.setAttribute("columnspacing","1em");let q="";const V=u.hLinesBeforeRow;T+=V[0].length>0?"left ":"",T+=V[V.length-1].length>0?"right ":"";for(let X=1;X<V.length-1;X++)q+=V[X].length===0?"none ":V[X][0]?"dashed ":"solid ";return/[sd]/.test(q)&&v.setAttribute("rowlines",q.trim()),T!==""&&(v=new ge("menclose",[v]),v.setAttribute("notation",T.trim())),u.arraystretch&&u.arraystretch<1&&(v=new ge("mstyle",[v]),v.setAttribute("scriptlevel","1")),v},Bc=function(u,s){u.envName.includes("ed")||es(u);const o=[],f=u.envName.includes("at")?"alignat":"align",d=u.envName==="split",v=hr(u.parser,{cols:o,addJot:!0,autoTag:d?void 0:c1(u.envName),emptySingleRow:!0,colSeparationType:f,maxNumCols:d?2:void 0,leqno:u.parser.settings.leqno},"display");let w=0,T=0;const z={type:"ordgroup",mode:u.mode,body:[]};if(s[0]&&s[0].type==="ordgroup"){let V="";for(let X=0;X<s[0].body.length;X++){const J=Ue(s[0].body[X],"textord");V+=J.text}w=Number(V),T=w*2}const q=!T;v.body.forEach(function(V){for(let X=1;X<V.length;X+=2){const J=Ue(V[X],"styling");Ue(J.body[0],"ordgroup").body.unshift(z)}if(q)T<V.length&&(T=V.length);else{const X=V.length/2;if(w<X)throw new i("Too many math in a row: "+("expected "+w+", but got "+X),V[0])}});for(let V=0;V<T;++V){let X="r",J=0;V%2===1?X="l":V>0&&q&&(J=1),o[V]={type:"align",align:X,pregap:J,postgap:0}}return v.colSeparationType=q?"align":"alignat",v};$n({type:"array",names:["array","darray"],props:{numArgs:1},handler(u,s){const d=(Ui(s[0])?[s[0]]:Ue(s[0],"ordgroup").body).map(function(w){const z=Wi(w).text;if("lcr".includes(z))return{type:"align",align:z};if(z==="|")return{type:"separator",separator:"|"};if(z===":")return{type:"separator",separator:":"};throw new i("Unknown column alignment: "+z,w)}),v={cols:d,hskipBeforeAndAfter:!0,maxNumCols:d.length};return hr(u.parser,v,h1(u.envName))},htmlBuilder:xn,mathmlBuilder:yn}),$n({type:"array",names:["matrix","pmatrix","bmatrix","Bmatrix","vmatrix","Vmatrix","matrix*","pmatrix*","bmatrix*","Bmatrix*","vmatrix*","Vmatrix*"],props:{numArgs:0},handler(u){const s={matrix:null,pmatrix:["(",")"],bmatrix:["[","]"],Bmatrix:["\\{","\\}"],vmatrix:["|","|"],Vmatrix:["\\Vert","\\Vert"]}[u.envName.replace("*","")];let o="c";const f={hskipBeforeAndAfter:!1,cols:[{type:"align",align:o}]};if(u.envName.charAt(u.envName.length-1)==="*"){const w=u.parser;if(w.consumeSpaces(),w.fetch().text==="["){if(w.consume(),w.consumeSpaces(),o=w.fetch().text,!"lcr".includes(o))throw new i("Expected l or c or r",w.nextToken);w.consume(),w.consumeSpaces(),w.expect("]"),w.consume(),f.cols=[{type:"align",align:o}]}}const d=hr(u.parser,f,h1(u.envName)),v=Math.max(0,...d.body.map(w=>w.length));return d.cols=new Array(v).fill({type:"align",align:o}),s?{type:"leftright",mode:u.mode,body:[d],left:s[0],right:s[1],rightColor:void 0}:d},htmlBuilder:xn,mathmlBuilder:yn}),$n({type:"array",names:["smallmatrix"],props:{numArgs:0},handler(u){const s={arraystretch:.5},o=hr(u.parser,s,"script");return o.colSeparationType="small",o},htmlBuilder:xn,mathmlBuilder:yn}),$n({type:"array",names:["subarray"],props:{numArgs:1},handler(u,s){const d=(Ui(s[0])?[s[0]]:Ue(s[0],"ordgroup").body).map(function(T){const q=Wi(T).text;if("lc".includes(q))return{type:"align",align:q};throw new i("Unknown column alignment: "+q,T)});if(d.length>1)throw new i("{subarray} can contain only one column");const v={cols:d,hskipBeforeAndAfter:!1,arraystretch:.5},w=hr(u.parser,v,"script");if(w.body.length>0&&w.body[0].length>1)throw new i("{subarray} can contain only one column");return w},htmlBuilder:xn,mathmlBuilder:yn}),$n({type:"array",names:["cases","dcases","rcases","drcases"],props:{numArgs:0},handler(u){const s={arraystretch:1.2,cols:[{type:"align",align:"l",pregap:0,postgap:1},{type:"align",align:"l",pregap:0,postgap:0}]},o=hr(u.parser,s,h1(u.envName));return{type:"leftright",mode:u.mode,body:[o],left:u.envName.includes("r")?".":"\\{",right:u.envName.includes("r")?"\\}":".",rightColor:void 0}},htmlBuilder:xn,mathmlBuilder:yn}),$n({type:"array",names:["align","align*","aligned","split"],props:{numArgs:0},handler:Bc,htmlBuilder:xn,mathmlBuilder:yn}),$n({type:"array",names:["gathered","gather","gather*"],props:{numArgs:0},handler(u){I6.has(u.envName)&&es(u);const s={cols:[{type:"align",align:"c"}],addJot:!0,colSeparationType:"gather",autoTag:c1(u.envName),emptySingleRow:!0,leqno:u.parser.settings.leqno};return hr(u.parser,s,"display")},htmlBuilder:xn,mathmlBuilder:yn}),$n({type:"array",names:["alignat","alignat*","alignedat"],props:{numArgs:1},handler:Bc,htmlBuilder:xn,mathmlBuilder:yn}),$n({type:"array",names:["equation","equation*"],props:{numArgs:0},handler(u){es(u);const s={autoTag:c1(u.envName),emptySingleRow:!0,singleRow:!0,maxNumCols:1,leqno:u.parser.settings.leqno};return hr(u.parser,s,"display")},htmlBuilder:xn,mathmlBuilder:yn}),$n({type:"array",names:["CD"],props:{numArgs:0},handler(u){return es(u),T6(u.parser)},htmlBuilder:xn,mathmlBuilder:yn}),M("\\nonumber","\\gdef\\@eqnsw{0}"),M("\\notag","\\nonumber"),Ae({type:"text",names:["\\hline","\\hdashline"],props:{numArgs:0,allowedInText:!0,allowedInMath:!0},handler(u,s){throw new i(u.funcName+" valid only within array environment")}});var qc=zc;Ae({type:"environment",names:["\\begin","\\end"],props:{numArgs:1,argTypes:["text"]},handler(u,s){let{parser:o,funcName:f}=u;const d=s[0];if(d.type!=="ordgroup")throw new i("Invalid environment name",d);let v="";for(let w=0;w<d.body.length;++w)v+=Ue(d.body[w],"textord").text;if(f==="\\begin"){if(!qc.hasOwnProperty(v))throw new i("No such environment: "+v,d);const w=qc[v],{args:T,optArgs:z}=o.parseArguments("\\begin{"+v+"}",w),q={mode:o.mode,envName:v,parser:o},V=w.handler(q,T,z);o.expect("\\end",!1);const X=o.nextToken,J=Ue(o.parseFunction(),"environment");if(J.name!==v)throw new i("Mismatch: \\begin{"+v+"} matched by \\end{"+J.name+"}",X);return V}return{type:"environment",mode:o.mode,name:v,nameGroup:d}}});const Fc=(u,s)=>{const o=u.font,f=s.withFont(o);return u0(u.body,f)},Rc=(u,s)=>{const o=u.font,f=s.withFont(o);return b0(u.body,f)},Lc={"\\Bbb":"\\mathbb","\\bold":"\\mathbf","\\frak":"\\mathfrak"};Ae({type:"font",names:["\\mathrm","\\mathit","\\mathbf","\\mathnormal","\\mathsfit","\\mathbb","\\mathcal","\\mathfrak","\\mathscr","\\mathsf","\\mathtt","\\Bbb","\\bold","\\frak"],props:{numArgs:1,allowedInArgument:!0},handler:(u,s)=>{let{parser:o,funcName:f}=u;const d=Hi(s[0]);let v=f;return v in Lc&&(v=Lc[v]),{type:"font",mode:o.mode,font:v.slice(1),body:d}},htmlBuilder:Fc,mathmlBuilder:Rc}),Ae({type:"mclass",names:["\\boldsymbol","\\bm"],props:{numArgs:1},handler:(u,s)=>{let{parser:o}=u;const f=s[0];return{type:"mclass",mode:o.mode,mclass:Xi(f),body:[{type:"font",mode:o.mode,font:"boldsymbol",body:f}],isCharacterBox:A(f)}}}),Ae({type:"font",names:["\\rm","\\sf","\\tt","\\bf","\\it","\\cal"],props:{numArgs:0,allowedInText:!0},handler:(u,s)=>{let{parser:o,funcName:f,breakOnTokenText:d}=u;const{mode:v}=o,w=o.parseExpression(!0,d);return{type:"font",mode:v,font:"math"+f.slice(1),body:{type:"ordgroup",mode:o.mode,body:w}}},htmlBuilder:Fc,mathmlBuilder:Rc});const O6=(u,s)=>{const o=s.style,f=o.fracNum(),d=o.fracDen();let v;v=s.havingStyle(f);const w=u0(u.numer,v,s);if(u.continued){const Qe=8.5/s.fontMetrics().ptPerEm,V0=3.5/s.fontMetrics().ptPerEm;w.height=w.height<Qe?Qe:w.height,w.depth=w.depth<V0?V0:w.depth}v=s.havingStyle(d);const T=u0(u.denom,v,s);let z,q,V;u.hasBarLine?(u.barSize?(q=_e(u.barSize,s),z=ta("frac-line",s,q)):z=ta("frac-line",s),q=z.height,V=z.height):(z=null,q=0,V=s.fontMetrics().defaultRuleThickness);let X,J,se;o.size===ze.DISPLAY.size?(X=s.fontMetrics().num1,q>0?J=3*V:J=7*V,se=s.fontMetrics().denom1):(q>0?(X=s.fontMetrics().num2,J=V):(X=s.fontMetrics().num3,J=3*V),se=s.fontMetrics().denom2);let ue;if(z){const Qe=s.fontMetrics().axisHeight;X-w.depth-(Qe+.5*q)<J&&(X+=J-(X-w.depth-(Qe+.5*q))),Qe-.5*q-(T.height-se)<J&&(se+=J-(Qe-.5*q-(T.height-se)));const V0=-(Qe-.5*q);ue=s0({positionType:"individualShift",children:[{type:"elem",elem:T,shift:se},{type:"elem",elem:z,shift:V0},{type:"elem",elem:w,shift:-X}]})}else{const Qe=X-w.depth-(T.height-se);Qe<J&&(X+=.5*(J-Qe),se+=.5*(J-Qe)),ue=s0({positionType:"individualShift",children:[{type:"elem",elem:T,shift:se},{type:"elem",elem:w,shift:-X}]})}v=s.havingStyle(o),ue.height*=v.sizeMultiplier/s.sizeMultiplier,ue.depth*=v.sizeMultiplier/s.sizeMultiplier;let Te;o.size===ze.DISPLAY.size?Te=s.fontMetrics().delim1:o.size===ze.SCRIPTSCRIPT.size?Te=s.havingStyle(ze.SCRIPT).fontMetrics().delim2:Te=s.fontMetrics().delim2;let Ke,je;return u.leftDelim==null?Ke=Na(s,["mopen"]):Ke=o1(u.leftDelim,Te,!0,s.havingStyle(o),u.mode,["mopen"]),u.continued?je=me([]):u.rightDelim==null?je=Na(s,["mclose"]):je=o1(u.rightDelim,Te,!0,s.havingStyle(o),u.mode,["mclose"]),me(["mord"].concat(v.sizingClasses(s)),[Ke,me(["mfrac"],[ue]),je],s)},H6=(u,s)=>{const o=new ge("mfrac",[b0(u.numer,s),b0(u.denom,s)]);if(!u.hasBarLine)o.setAttribute("linethickness","0px");else if(u.barSize){const f=_e(u.barSize,s);o.setAttribute("linethickness",Z(f))}if(u.leftDelim!=null||u.rightDelim!=null){const f=[];if(u.leftDelim!=null){const d=new ge("mo",[new G0(u.leftDelim.replace("\\",""))]);d.setAttribute("fence","true"),f.push(d)}if(f.push(o),u.rightDelim!=null){const d=new ge("mo",[new G0(u.rightDelim.replace("\\",""))]);d.setAttribute("fence","true"),f.push(d)}return Yu(f)}return o},Ic=(u,s)=>s?{type:"styling",mode:u.mode,style:s,body:[u]}:u;Ae({type:"genfrac",names:["\\cfrac","\\dfrac","\\frac","\\tfrac","\\dbinom","\\binom","\\tbinom","\\\\atopfrac","\\\\bracefrac","\\\\brackfrac"],props:{numArgs:2,allowedInArgument:!0},handler:(u,s)=>{let{parser:o,funcName:f}=u;const d=s[0],v=s[1];let w,T=null,z=null;switch(f){case"\\cfrac":case"\\dfrac":case"\\frac":case"\\tfrac":w=!0;break;case"\\\\atopfrac":w=!1;break;case"\\dbinom":case"\\binom":case"\\tbinom":w=!1,T="(",z=")";break;case"\\\\bracefrac":w=!1,T="\\{",z="\\}";break;case"\\\\brackfrac":w=!1,T="[",z="]";break;default:throw new Error("Unrecognized genfrac command")}const q=f==="\\cfrac";let V=null;return q||f.startsWith("\\d")?V="display":f.startsWith("\\t")&&(V="text"),Ic({type:"genfrac",mode:o.mode,numer:d,denom:v,continued:q,hasBarLine:w,leftDelim:T,rightDelim:z,barSize:null},V)},htmlBuilder:O6,mathmlBuilder:H6}),Ae({type:"infix",names:["\\over","\\choose","\\atop","\\brace","\\brack"],props:{numArgs:0,infix:!0},handler(u){let{parser:s,funcName:o,token:f}=u,d;switch(o){case"\\over":d="\\frac";break;case"\\choose":d="\\binom";break;case"\\atop":d="\\\\atopfrac";break;case"\\brace":d="\\\\bracefrac";break;case"\\brack":d="\\\\brackfrac";break;default:throw new Error("Unrecognized infix genfrac command")}return{type:"infix",mode:s.mode,replaceWith:d,token:f}}});const Pc=["display","text","script","scriptscript"],Oc=function(u){let s=null;return u.length>0&&(s=u,s=s==="."?null:s),s};Ae({type:"genfrac",names:["\\genfrac"],props:{numArgs:6,allowedInArgument:!0,argTypes:["math","math","size","text","math","math"]},handler(u,s){let{parser:o}=u;const f=s[4],d=s[5],v=Hi(s[0]),w=v.type==="atom"&&v.family==="open"?Oc(v.text):null,T=Hi(s[1]),z=T.type==="atom"&&T.family==="close"?Oc(T.text):null,q=Ue(s[2],"size");let V,X=null;q.isBlank?V=!0:(X=q.value,V=X.number>0);let J=null,se=s[3];if(se.type==="ordgroup"){if(se.body.length>0){const ue=Ue(se.body[0],"textord");J=Pc[Number(ue.text)]}}else se=Ue(se,"textord"),J=Pc[Number(se.text)];return Ic({type:"genfrac",mode:o.mode,numer:f,denom:d,continued:!1,hasBarLine:V,barSize:X,leftDelim:w,rightDelim:z},J)}}),Ae({type:"infix",names:["\\above"],props:{numArgs:1,argTypes:["size"],infix:!0},handler(u,s){let{parser:o,funcName:f,token:d}=u;return{type:"infix",mode:o.mode,replaceWith:"\\\\abovefrac",size:Ue(s[0],"size").value,token:d}}}),Ae({type:"genfrac",names:["\\\\abovefrac"],props:{numArgs:3,argTypes:["math","size","math"]},handler:(u,s)=>{let{parser:o,funcName:f}=u;const d=s[0],v=Ue(s[1],"infix").size;if(!v)throw new Error("\\\\abovefrac expected size, but got "+String(v));const w=s[2],T=v.number>0;return{type:"genfrac",mode:o.mode,numer:d,denom:w,continued:!1,hasBarLine:T,barSize:v,leftDelim:null,rightDelim:null}}});const Hc=(u,s)=>{const o=s.style;let f,d;u.type==="supsub"?(f=u.sup?u0(u.sup,s.havingStyle(o.sup()),s):u0(u.sub,s.havingStyle(o.sub()),s),d=Ue(u.base,"horizBrace")):d=Ue(u,"horizBrace");const v=u0(d.base,s.havingBaseStyle(ze.DISPLAY)),w=Vi(d,s);let T;if(d.isOver?T=s0({positionType:"firstBaseline",children:[{type:"elem",elem:v},{type:"kern",size:.1},{type:"elem",elem:w,wrapperClasses:["svg-align"]}]}):T=s0({positionType:"bottom",positionData:v.depth+.1+w.height,children:[{type:"elem",elem:w,wrapperClasses:["svg-align"]},{type:"kern",size:.1},{type:"elem",elem:v}]}),f){const z=me(["minner",d.isOver?"mover":"munder"],[T],s);d.isOver?T=s0({positionType:"firstBaseline",children:[{type:"elem",elem:z},{type:"kern",size:.2},{type:"elem",elem:f}]}):T=s0({positionType:"bottom",positionData:z.depth+.2+f.height+f.depth,children:[{type:"elem",elem:f},{type:"kern",size:.2},{type:"elem",elem:z}]})}return me(["minner",d.isOver?"mover":"munder"],[T],s)};Ae({type:"horizBrace",names:["\\overbrace","\\underbrace","\\overbracket","\\underbracket"],props:{numArgs:1},handler(u,s){let{parser:o,funcName:f}=u;return{type:"horizBrace",mode:o.mode,label:f,isOver:f.includes("\\over"),base:s[0]}},htmlBuilder:Hc,mathmlBuilder:(u,s)=>{const o=Gi(u.label);return new ge(u.isOver?"mover":"munder",[b0(u.base,s),o])}}),Ae({type:"href",names:["\\href"],props:{numArgs:2,argTypes:["url","original"],allowedInText:!0},handler:(u,s)=>{let{parser:o}=u;const f=s[1],d=Ue(s[0],"url").url;return o.settings.isTrusted({command:"\\href",url:d})?{type:"href",mode:o.mode,href:d,body:j0(f)}:o.formatUnsupportedCmd("\\href")},htmlBuilder:(u,s)=>{const o=Q0(u.body,s,!1);return t6(u.href,[],o,s)},mathmlBuilder:(u,s)=>{let o=cr(u.body,s);return o instanceof ge||(o=new ge("mrow",[o])),o.setAttribute("href",u.href),o}}),Ae({type:"href",names:["\\url"],props:{numArgs:1,argTypes:["url"],allowedInText:!0},handler:(u,s)=>{let{parser:o}=u;const f=Ue(s[0],"url").url;if(!o.settings.isTrusted({command:"\\url",url:f}))return o.formatUnsupportedCmd("\\url");const d=[];for(let w=0;w<f.length;w++){let T=f[w];T==="~"&&(T="\\textasciitilde"),d.push({type:"textord",mode:"text",text:T})}const v={type:"text",mode:o.mode,font:"\\texttt",body:d};return{type:"href",mode:o.mode,href:f,body:j0(v)}}}),Ae({type:"hbox",names:["\\hbox"],props:{numArgs:1,argTypes:["text"],allowedInText:!0,primitive:!0},handler(u,s){let{parser:o}=u;return{type:"hbox",mode:o.mode,body:j0(s[0])}},htmlBuilder(u,s){const o=Q0(u.body,s.withFont(""),!1);return On(o)},mathmlBuilder(u,s){return new ge("mrow",Lt(u.body,s.withFont("")))}}),Ae({type:"html",names:["\\htmlClass","\\htmlId","\\htmlStyle","\\htmlData"],props:{numArgs:2,argTypes:["raw","original"],allowedInText:!0},handler:(u,s)=>{let{parser:o,funcName:f,token:d}=u;const v=Ue(s[0],"raw").string,w=s[1];o.settings.strict&&o.settings.reportNonstrict("htmlExtension","HTML extension is disabled on strict mode");let T;const z={};switch(f){case"\\htmlClass":z.class=v,T={command:"\\htmlClass",class:v};break;case"\\htmlId":z.id=v,T={command:"\\htmlId",id:v};break;case"\\htmlStyle":z.style=v,T={command:"\\htmlStyle",style:v};break;case"\\htmlData":{const q=v.split(",");for(let V=0;V<q.length;V++){const X=q[V],J=X.indexOf("=");if(J<0)throw new i("\\htmlData key/value '"+X+"' missing equals sign");const se=X.slice(0,J),ue=X.slice(J+1);z["data-"+se.trim()]=ue}T={command:"\\htmlData",attributes:z};break}default:throw new Error("Unrecognized html command")}return o.settings.isTrusted(T)?{type:"html",mode:o.mode,attributes:z,body:j0(w)}:o.formatUnsupportedCmd(f)},htmlBuilder:(u,s)=>{const o=Q0(u.body,s,!1),f=["enclosing"];u.attributes.class&&f.push(...u.attributes.class.trim().split(/\s+/));const d=me(f,o,s);for(const v in u.attributes)v!=="class"&&u.attributes.hasOwnProperty(v)&&d.setAttribute(v,u.attributes[v]);return d},mathmlBuilder:(u,s)=>cr(u.body,s)}),Ae({type:"htmlmathml",names:["\\html@mathml"],props:{numArgs:2,allowedInArgument:!0,allowedInText:!0},handler:(u,s)=>{let{parser:o}=u;return{type:"htmlmathml",mode:o.mode,html:j0(s[0]),mathml:j0(s[1])}},htmlBuilder:(u,s)=>{const o=Q0(u.html,s,!1);return On(o)},mathmlBuilder:(u,s)=>cr(u.mathml,s)});const f1=function(u){if(/^[-+]? *(\d+(\.\d*)?|\.\d+)$/.test(u))return{number:+u,unit:"bp"};{const s=/([-+]?) *(\d+(?:\.\d*)?|\.\d+) *([a-z]{2})/.exec(u);if(!s)throw new i("Invalid size: '"+u+"' in \\includegraphics");const o={number:+(s[1]+s[2]),unit:s[3]};if(!ke(o))throw new i("Invalid unit: '"+o.unit+"' in \\includegraphics.");return o}};Ae({type:"includegraphics",names:["\\includegraphics"],props:{numArgs:1,numOptionalArgs:1,argTypes:["raw","url"],allowedInText:!1},handler:(u,s,o)=>{let{parser:f}=u,d={number:0,unit:"em"},v={number:.9,unit:"em"},w={number:0,unit:"em"},T="";if(o[0]){const V=Ue(o[0],"raw").string.split(",");for(let X=0;X<V.length;X++){const J=V[X].split("=");if(J.length===2){const se=J[1].trim();switch(J[0].trim()){case"alt":T=se;break;case"width":d=f1(se);break;case"height":v=f1(se);break;case"totalheight":w=f1(se);break;default:throw new i("Invalid key: '"+J[0]+"' in \\includegraphics.")}}}}const z=Ue(s[0],"url").url;return T===""&&(T=z,T=T.replace(/^.*[\\/]/,""),T=T.substring(0,T.lastIndexOf("."))),f.settings.isTrusted({command:"\\includegraphics",url:z})?{type:"includegraphics",mode:f.mode,alt:T,width:d,height:v,totalheight:w,src:z}:f.formatUnsupportedCmd("\\includegraphics")},htmlBuilder:(u,s)=>{const o=_e(u.height,s);let f=0;u.totalheight.number>0&&(f=_e(u.totalheight,s)-o);let d=0;u.width.number>0&&(d=_e(u.width,s));const v={height:Z(o+f)};d>0&&(v.width=Z(d)),f>0&&(v.verticalAlign=Z(-f));const w=new Ni(u.src,u.alt,v);return w.height=o,w.depth=f,w},mathmlBuilder:(u,s)=>{const o=new ge("mglyph",[]);o.setAttribute("alt",u.alt);const f=_e(u.height,s);let d=0;if(u.totalheight.number>0&&(d=_e(u.totalheight,s)-f,o.setAttribute("valign",Z(-d))),o.setAttribute("height",Z(f+d)),u.width.number>0){const v=_e(u.width,s);o.setAttribute("width",Z(v))}return o.setAttribute("src",u.src),o}}),Ae({type:"kern",names:["\\kern","\\mkern","\\hskip","\\mskip"],props:{numArgs:1,argTypes:["size"],primitive:!0,allowedInText:!0},handler(u,s){let{parser:o,funcName:f}=u;const d=Ue(s[0],"size");if(o.settings.strict){const v=f[1]==="m",w=d.value.unit==="mu";v?(w||o.settings.reportNonstrict("mathVsTextUnits","LaTeX's "+f+" supports only mu units, "+("not "+d.value.unit+" units")),o.mode!=="math"&&o.settings.reportNonstrict("mathVsTextUnits","LaTeX's "+f+" works only in math mode")):w&&o.settings.reportNonstrict("mathVsTextUnits","LaTeX's "+f+" doesn't support mu units")}return{type:"kern",mode:o.mode,dimension:d.value}},htmlBuilder(u,s){return Jl(u.dimension,s)},mathmlBuilder(u,s){const o=_e(u.dimension,s);return new ac(o)}}),Ae({type:"lap",names:["\\mathllap","\\mathrlap","\\mathclap"],props:{numArgs:1,allowedInText:!0},handler:(u,s)=>{let{parser:o,funcName:f}=u;const d=s[0];return{type:"lap",mode:o.mode,alignment:f.slice(5),body:d}},htmlBuilder:(u,s)=>{let o;u.alignment==="clap"?(o=me([],[u0(u.body,s)]),o=me(["inner"],[o],s)):o=me(["inner"],[u0(u.body,s)]);const f=me(["fix"],[]);let d=me([u.alignment],[o,f],s);const v=me(["strut"]);return v.style.height=Z(d.height+d.depth),d.depth&&(v.style.verticalAlign=Z(-d.depth)),d.children.unshift(v),d=me(["thinbox"],[d],s),me(["mord","vbox"],[d],s)},mathmlBuilder:(u,s)=>{const o=new ge("mpadded",[b0(u.body,s)]);if(u.alignment!=="rlap"){const f=u.alignment==="llap"?"-1":"-0.5";o.setAttribute("lspace",f+"width")}return o.setAttribute("width","0px"),o}}),Ae({type:"styling",names:["\\(","$"],props:{numArgs:0,allowedInText:!0,allowedInMath:!1},handler(u,s){let{funcName:o,parser:f}=u;const d=f.mode;f.switchMode("math");const v=o==="\\("?"\\)":"$",w=f.parseExpression(!1,v);return f.expect(v),f.switchMode(d),{type:"styling",mode:f.mode,style:"text",resetFont:!0,body:w}}}),Ae({type:"text",names:["\\)","\\]"],props:{numArgs:0,allowedInText:!0,allowedInMath:!1},handler(u,s){throw new i("Mismatched "+u.funcName)}});const jc=(u,s)=>{switch(s.style.size){case ze.DISPLAY.size:return u.display;case ze.TEXT.size:return u.text;case ze.SCRIPT.size:return u.script;case ze.SCRIPTSCRIPT.size:return u.scriptscript;default:return u.text}};Ae({type:"mathchoice",names:["\\mathchoice"],props:{numArgs:4,primitive:!0},handler:(u,s)=>{let{parser:o}=u;return{type:"mathchoice",mode:o.mode,display:j0(s[0]),text:j0(s[1]),script:j0(s[2]),scriptscript:j0(s[3])}},htmlBuilder:(u,s)=>{const o=jc(u,s),f=Q0(o,s,!1);return On(f)},mathmlBuilder:(u,s)=>{const o=jc(u,s);return cr(o,s)}});const Gc=(u,s,o,f,d,v,w)=>{u=me([],[u]);const T=o&&A(o);let z,q;if(s){const J=u0(s,f.havingStyle(d.sup()),f);q={elem:J,kern:Math.max(f.fontMetrics().bigOpSpacing1,f.fontMetrics().bigOpSpacing3-J.depth)}}if(o){const J=u0(o,f.havingStyle(d.sub()),f);z={elem:J,kern:Math.max(f.fontMetrics().bigOpSpacing2,f.fontMetrics().bigOpSpacing4-J.height)}}let V;if(q&&z){const J=f.fontMetrics().bigOpSpacing5+z.elem.height+z.elem.depth+z.kern+u.depth+w;V=s0({positionType:"bottom",positionData:J,children:[{type:"kern",size:f.fontMetrics().bigOpSpacing5},{type:"elem",elem:z.elem,marginLeft:Z(-v)},{type:"kern",size:z.kern},{type:"elem",elem:u},{type:"kern",size:q.kern},{type:"elem",elem:q.elem,marginLeft:Z(v)},{type:"kern",size:f.fontMetrics().bigOpSpacing5}]})}else if(z){const J=u.height-w;V=s0({positionType:"top",positionData:J,children:[{type:"kern",size:f.fontMetrics().bigOpSpacing5},{type:"elem",elem:z.elem,marginLeft:Z(-v)},{type:"kern",size:z.kern},{type:"elem",elem:u}]})}else if(q){const J=u.depth+w;V=s0({positionType:"bottom",positionData:J,children:[{type:"elem",elem:u},{type:"kern",size:q.kern},{type:"elem",elem:q.elem,marginLeft:Z(v)},{type:"kern",size:f.fontMetrics().bigOpSpacing5}]})}else return u;const X=[V];if(z&&v!==0&&!T){const J=me(["mspace"],[],f);J.style.marginRight=Z(v),X.unshift(J)}return me(["mop","op-limits"],X,f)},Vc=new Set(["\\smallint"]),ra=(u,s)=>{let o,f,d=!1,v;u.type==="supsub"?(o=u.sup,f=u.sub,v=Ue(u.base,"op"),d=!0):v=Ue(u,"op");const w=s.style;let T=!1;w.size===ze.DISPLAY.size&&v.symbol&&!Vc.has(v.name)&&(T=!0);let z,q;if(v.symbol){const se=T?"Size2-Regular":"Size1-Regular";let ue="";if((v.name==="\\oiint"||v.name==="\\oiiint")&&(ue=v.name.slice(1),v.name=ue==="oiint"?"\\iint":"\\iiint"),z=yt(v.name,se,"math",s,["mop","op-symbol",T?"large-op":"small-op"]),q=z.italic,ue.length>0){const Te=ec(ue+"Size"+(T?"2":"1"),s);z=s0({positionType:"individualShift",children:[{type:"elem",elem:z,shift:0},{type:"elem",elem:Te,shift:T?.08:0}]}),v.name="\\"+ue,z.classes.unshift("mop"),z.italic=q}}else if(v.body){const se=Q0(v.body,s,!0);se.length===1&&se[0]instanceof w0?(z=se[0],z.classes[0]="mop"):z=me(["mop"],se,s)}else{const se=[];for(let ue=1;ue<v.name.length;ue++)se.push(ju(v.name[ue],v.mode,s));z=me(["mop"],se,s)}let V=0,X=0;if((z instanceof w0||v.name==="\\oiint"||v.name==="\\oiiint")&&!v.suppressBaseShift){var J;V=(z.height-z.depth)/2-s.fontMetrics().axisHeight,X=(J=z.italic)!=null?J:0}return d?Gc(z,o,f,s,w,X,V):(V&&(z.style.position="relative",z.style.top=Z(V)),z)},Fa=(u,s)=>{let o;if(u.symbol)o=new ge("mo",[Jt(u.name,u.mode)]),Vc.has(u.name)&&o.setAttribute("largeop","false");else if(u.body)o=new ge("mo",Lt(u.body,s));else{o=new ge("mi",[new G0(u.name.slice(1))]);const f=new ge("mo",[Jt("⁡","text")]);u.parentIsSupSub?o=new ge("mrow",[o,f]):o=rc([o,f])}return o},j6={"∏":"\\prod","∐":"\\coprod","∑":"\\sum","⋀":"\\bigwedge","⋁":"\\bigvee","⋂":"\\bigcap","⋃":"\\bigcup","⨀":"\\bigodot","⨁":"\\bigoplus","⨂":"\\bigotimes","⨄":"\\biguplus","⨆":"\\bigsqcup"};Ae({type:"op",names:["\\coprod","\\bigvee","\\bigwedge","\\biguplus","\\bigcap","\\bigcup","\\intop","\\prod","\\sum","\\bigotimes","\\bigoplus","\\bigodot","\\bigsqcup","\\smallint","∏","∐","∑","⋀","⋁","⋂","⋃","⨀","⨁","⨂","⨄","⨆"],props:{numArgs:0},handler:(u,s)=>{let{parser:o,funcName:f}=u,d=f;return d.length===1&&(d=j6[d]),{type:"op",mode:o.mode,limits:!0,parentIsSupSub:!1,symbol:!0,name:d}},htmlBuilder:ra,mathmlBuilder:Fa}),Ae({type:"op",names:["\\mathop"],props:{numArgs:1,primitive:!0},handler:(u,s)=>{let{parser:o}=u;const f=s[0];return{type:"op",mode:o.mode,limits:!1,parentIsSupSub:!1,symbol:!1,body:j0(f)}},htmlBuilder:ra,mathmlBuilder:Fa});const G6={"∫":"\\int","∬":"\\iint","∭":"\\iiint","∮":"\\oint","∯":"\\oiint","∰":"\\oiiint"};Ae({type:"op",names:["\\arcsin","\\arccos","\\arctan","\\arctg","\\arcctg","\\arg","\\ch","\\cos","\\cosec","\\cosh","\\cot","\\cotg","\\coth","\\csc","\\ctg","\\cth","\\deg","\\dim","\\exp","\\hom","\\ker","\\lg","\\ln","\\log","\\sec","\\sin","\\sinh","\\sh","\\tan","\\tanh","\\tg","\\th"],props:{numArgs:0},handler(u){let{parser:s,funcName:o}=u;return{type:"op",mode:s.mode,limits:!1,parentIsSupSub:!1,symbol:!1,name:o}},htmlBuilder:ra,mathmlBuilder:Fa}),Ae({type:"op",names:["\\det","\\gcd","\\inf","\\lim","\\max","\\min","\\Pr","\\sup"],props:{numArgs:0},handler(u){let{parser:s,funcName:o}=u;return{type:"op",mode:s.mode,limits:!0,parentIsSupSub:!1,symbol:!1,name:o}},htmlBuilder:ra,mathmlBuilder:Fa}),Ae({type:"op",names:["\\int","\\iint","\\iiint","\\oint","\\oiint","\\oiiint","∫","∬","∭","∮","∯","∰"],props:{numArgs:0,allowedInArgument:!0},handler(u){let{parser:s,funcName:o}=u,f=o;return f.length===1&&(f=G6[f]),{type:"op",mode:s.mode,limits:!1,parentIsSupSub:!1,symbol:!0,name:f}},htmlBuilder:ra,mathmlBuilder:Fa});const Wc=(u,s)=>{let o,f,d=!1,v;u.type==="supsub"?(o=u.sup,f=u.sub,v=Ue(u.base,"operatorname"),d=!0):v=Ue(u,"operatorname");let w;if(v.body.length>0){const T=v.body.map(q=>{const V="text"in q?q.text:void 0;return typeof V=="string"?{type:"textord",mode:q.mode,text:V}:q}),z=Q0(T,s.withFont("mathrm"),!0);for(let q=0;q<z.length;q++){const V=z[q];V instanceof w0&&(V.text=V.text.replace(/\u2212/,"-").replace(/\u2217/,"*"))}w=me(["mop"],z,s)}else w=me(["mop"],[],s);return d?Gc(w,o,f,s,s.style,0,0):w};Ae({type:"operatorname",names:["\\operatorname@","\\operatornamewithlimits"],props:{numArgs:1},handler:(u,s)=>{let{parser:o,funcName:f}=u;const d=s[0];return{type:"operatorname",mode:o.mode,body:j0(d),alwaysHandleSupSub:f==="\\operatornamewithlimits",limits:!1,parentIsSupSub:!1}},htmlBuilder:Wc,mathmlBuilder:(u,s)=>{let o=Lt(u.body,s.withFont("mathrm")),f=!0;for(let w=0;w<o.length;w++){const T=o[w];if(!(T instanceof ac))if(T instanceof ge)switch(T.type){case"mi":case"mn":case"mspace":case"mtext":break;case"mo":{const z=T.children[0];T.children.length===1&&z instanceof G0?z.text=z.text.replace(/\u2212/,"-").replace(/\u2217/,"*"):f=!1;break}default:f=!1}else f=!1}if(f){const w=o.map(T=>T.toText()).join("");o=[new G0(w)]}const d=new ge("mi",o);d.setAttribute("mathvariant","normal");const v=new ge("mo",[Jt("⁡","text")]);return u.parentIsSupSub?new ge("mrow",[d,v]):rc([d,v])}}),M("\\operatorname","\\@ifstar\\operatornamewithlimits\\operatorname@"),Fr({type:"ordgroup",htmlBuilder(u,s){return u.semisimple?On(Q0(u.body,s,!1)):me(["mord"],Q0(u.body,s,!0),s)},mathmlBuilder(u,s){return cr(u.body,s,!0)}}),Ae({type:"overline",names:["\\overline"],props:{numArgs:1},handler(u,s){let{parser:o}=u;const f=s[0];return{type:"overline",mode:o.mode,body:f}},htmlBuilder(u,s){const o=u0(u.body,s.havingCrampedStyle()),f=ta("overline-line",s),d=s.fontMetrics().defaultRuleThickness,v=s0({positionType:"firstBaseline",children:[{type:"elem",elem:o},{type:"kern",size:3*d},{type:"elem",elem:f},{type:"kern",size:d}]});return me(["mord","overline"],[v],s)},mathmlBuilder(u,s){const o=new ge("mo",[new G0("‾")]);o.setAttribute("stretchy","true");const f=new ge("mover",[b0(u.body,s),o]);return f.setAttribute("accent","true"),f}}),Ae({type:"phantom",names:["\\phantom"],props:{numArgs:1,allowedInText:!0},handler:(u,s)=>{let{parser:o}=u;const f=s[0];return{type:"phantom",mode:o.mode,body:j0(f)}},htmlBuilder:(u,s)=>{const o=Q0(u.body,s.withPhantom(),!1);return On(o)},mathmlBuilder:(u,s)=>{const o=Lt(u.body,s);return new ge("mphantom",o)}}),M("\\hphantom","\\smash{\\phantom{#1}}"),Ae({type:"vphantom",names:["\\vphantom"],props:{numArgs:1,allowedInText:!0},handler:(u,s)=>{let{parser:o}=u;const f=s[0];return{type:"vphantom",mode:o.mode,body:f}},htmlBuilder:(u,s)=>{const o=me(["inner"],[u0(u.body,s.withPhantom())]),f=me(["fix"],[]);return me(["mord","rlap"],[o,f],s)},mathmlBuilder:(u,s)=>{const o=Lt(j0(u.body),s),f=new ge("mphantom",o),d=new ge("mpadded",[f]);return d.setAttribute("width","0px"),d}}),Ae({type:"raisebox",names:["\\raisebox"],props:{numArgs:2,argTypes:["size","hbox"],allowedInText:!0},handler(u,s){let{parser:o}=u;const f=Ue(s[0],"size").value,d=s[1];return{type:"raisebox",mode:o.mode,dy:f,body:d}},htmlBuilder(u,s){const o=u0(u.body,s),f=_e(u.dy,s);return s0({positionType:"shift",positionData:-f,children:[{type:"elem",elem:o}]})},mathmlBuilder(u,s){const o=new ge("mpadded",[b0(u.body,s)]),f=u.dy.number+u.dy.unit;return o.setAttribute("voffset",f),o}}),Ae({type:"internal",names:["\\relax"],props:{numArgs:0,allowedInText:!0,allowedInArgument:!0},handler(u){let{parser:s}=u;return{type:"internal",mode:s.mode}}}),Ae({type:"rule",names:["\\rule"],props:{numArgs:2,numOptionalArgs:1,allowedInText:!0,allowedInMath:!0,argTypes:["size","size","size"]},handler(u,s,o){let{parser:f}=u;const d=o[0],v=Ue(s[0],"size"),w=Ue(s[1],"size");return{type:"rule",mode:f.mode,shift:d&&Ue(d,"size").value,width:v.value,height:w.value}},htmlBuilder(u,s){const o=me(["mord","rule"],[],s),f=_e(u.width,s),d=_e(u.height,s),v=u.shift?_e(u.shift,s):0;return o.style.borderRightWidth=Z(f),o.style.borderTopWidth=Z(d),o.style.bottom=Z(v),o.width=f,o.height=d+v,o.depth=-v,o.maxFontSize=d*1.125*s.sizeMultiplier,o},mathmlBuilder(u,s){const o=_e(u.width,s),f=_e(u.height,s),d=u.shift?_e(u.shift,s):0,v=s.color&&s.getColor()||"black",w=new ge("mspace");w.setAttribute("mathbackground",v),w.setAttribute("width",Z(o)),w.setAttribute("height",Z(f));const T=new ge("mpadded",[w]);return d>=0?T.setAttribute("height",Z(d)):(T.setAttribute("height",Z(d)),T.setAttribute("depth",Z(-d))),T.setAttribute("voffset",Z(d)),T}});function Uc(u,s,o){const f=Q0(u,s,!1),d=s.sizeMultiplier/o.sizeMultiplier;for(let v=0;v<f.length;v++){const w=f[v].classes.indexOf("sizing");w<0?Array.prototype.push.apply(f[v].classes,s.sizingClasses(o)):f[v].classes[w+1]==="reset-size"+s.size&&(f[v].classes[w+1]="reset-size"+o.size),f[v].height*=d,f[v].depth*=d}return On(f)}const Kc=["\\tiny","\\sixptsize","\\scriptsize","\\footnotesize","\\small","\\normalsize","\\large","\\Large","\\LARGE","\\huge","\\Huge"];Ae({type:"sizing",names:Kc,props:{numArgs:0,allowedInText:!0},handler:(u,s)=>{let{breakOnTokenText:o,funcName:f,parser:d}=u;const v=d.parseExpression(!1,o);return{type:"sizing",mode:d.mode,size:Kc.indexOf(f)+1,body:v}},htmlBuilder:(u,s)=>{const o=s.havingSize(u.size);return Uc(u.body,o,s)},mathmlBuilder:(u,s)=>{const o=s.havingSize(u.size),f=Lt(u.body,o),d=new ge("mstyle",f);return d.setAttribute("mathsize",Z(o.sizeMultiplier)),d}}),Ae({type:"smash",names:["\\smash"],props:{numArgs:1,numOptionalArgs:1,allowedInText:!0},handler:(u,s,o)=>{let{parser:f}=u,d=!1,v=!1;const w=o[0]&&Ue(o[0],"ordgroup");if(w){let z;for(let q=0;q<w.body.length;++q){const V=w.body[q];if(z=Wi(V).text,z==="t")d=!0;else if(z==="b")v=!0;else{d=!1,v=!1;break}}}else d=!0,v=!0;const T=s[0];return{type:"smash",mode:f.mode,body:T,smashHeight:d,smashDepth:v}},htmlBuilder:(u,s)=>{const o=me([],[u0(u.body,s)]);if(!u.smashHeight&&!u.smashDepth)return o;if(u.smashHeight&&(o.height=0),u.smashDepth&&(o.depth=0),u.smashHeight&&u.smashDepth)return me(["mord","smash"],[o],s);if(o.children)for(let d=0;d<o.children.length;d++)u.smashHeight&&(o.children[d].height=0),u.smashDepth&&(o.children[d].depth=0);const f=s0({positionType:"firstBaseline",children:[{type:"elem",elem:o}]});return me(["mord"],[f],s)},mathmlBuilder:(u,s)=>{const o=new ge("mpadded",[b0(u.body,s)]);return u.smashHeight&&o.setAttribute("height","0px"),u.smashDepth&&o.setAttribute("depth","0px"),o}}),Ae({type:"sqrt",names:["\\sqrt"],props:{numArgs:1,numOptionalArgs:1},handler(u,s,o){let{parser:f}=u;const d=o[0],v=s[0];return{type:"sqrt",mode:f.mode,body:v,index:d}},htmlBuilder(u,s){let o=u0(u.body,s.havingCrampedStyle());o.height===0&&(o.height=s.fontMetrics().xHeight),o=na(o,s);const d=s.fontMetrics().defaultRuleThickness;let v=d;s.style.id<ze.TEXT.id&&(v=s.fontMetrics().xHeight);let w=d+v/4;const T=o.height+o.depth+w+d,{span:z,ruleWidth:q,advanceWidth:V}=N6(T,s),X=z.height-q;X>o.height+o.depth+w&&(w=(w+X-o.height-o.depth)/2);const J=z.height-o.height-w-q;o.style.paddingLeft=Z(V);const se=s0({positionType:"firstBaseline",children:[{type:"elem",elem:o,wrapperClasses:["svg-align"]},{type:"kern",size:-(o.height+J)},{type:"elem",elem:z},{type:"kern",size:q}]});if(u.index){const ue=s.havingStyle(ze.SCRIPTSCRIPT),Te=u0(u.index,ue,s),Ke=.6*(se.height-se.depth),je=s0({positionType:"shift",positionData:-Ke,children:[{type:"elem",elem:Te}]}),Qe=me(["root"],[je]);return me(["mord","sqrt"],[Qe,se],s)}else return me(["mord","sqrt"],[se],s)},mathmlBuilder(u,s){const{body:o,index:f}=u;return f?new ge("mroot",[b0(o,s),b0(f,s)]):new ge("msqrt",[b0(o,s)])}});const m1={display:ze.DISPLAY,text:ze.TEXT,script:ze.SCRIPT,scriptscript:ze.SCRIPTSCRIPT};function V6(u){return u in m1}Ae({type:"styling",names:["\\displaystyle","\\textstyle","\\scriptstyle","\\scriptscriptstyle"],props:{numArgs:0,allowedInText:!0,primitive:!0},handler(u,s){let{breakOnTokenText:o,funcName:f,parser:d}=u;const v=d.parseExpression(!0,o),w=f.slice(1,f.length-5);if(!V6(w))throw new Error("Unknown style: "+w);return{type:"styling",mode:d.mode,style:w,body:v}},htmlBuilder(u,s){const o=m1[u.style];let f=s.havingStyle(o);return u.resetFont&&(f=f.withFont("")),Uc(u.body,f,s)},mathmlBuilder(u,s){const o=m1[u.style];let f=s.havingStyle(o);u.resetFont&&(f=f.withFont(""));const d=Lt(u.body,f),v=new ge("mstyle",d),T={display:["0","true"],text:["0","false"],script:["1","false"],scriptscript:["2","false"]}[u.style];return v.setAttribute("scriptlevel",T[0]),v.setAttribute("displaystyle",T[1]),v}});const W6=function(u,s){const o=u.base;return o?o.type==="op"?o.limits&&(s.style.size===ze.DISPLAY.size||o.alwaysHandleSupSub)?ra:null:o.type==="operatorname"?o.alwaysHandleSupSub&&(s.style.size===ze.DISPLAY.size||o.limits)?Wc:null:o.type==="accent"?A(o.base)?Qu:null:o.type==="horizBrace"&&!u.sub===o.isOver?Hc:null:null};Fr({type:"supsub",htmlBuilder(u,s){const o=W6(u,s);if(o)return o(u,s);const{base:f,sup:d,sub:v}=u,w=u0(f,s);let T,z;const q=s.fontMetrics();let V=0,X=0;const J=f&&A(f);if(d){const d0=s.havingStyle(s.style.sup());T=u0(d,d0,s),J||(V=w.height-d0.fontMetrics().supDrop*d0.sizeMultiplier/s.sizeMultiplier)}if(v){const d0=s.havingStyle(s.style.sub());z=u0(v,d0,s),J||(X=w.depth+d0.fontMetrics().subDrop*d0.sizeMultiplier/s.sizeMultiplier)}let se;s.style===ze.DISPLAY?se=q.sup1:s.style.cramped?se=q.sup3:se=q.sup2;const ue=s.sizeMultiplier,Te=Z(.5/q.ptPerEm/ue);let Ke=null;if(z){const d0=u.base&&u.base.type==="op"&&u.base.name&&(u.base.name==="\\oiint"||u.base.name==="\\oiiint");if(w instanceof w0||d0){var je;Ke=Z(-((je=w.italic)!=null?je:0))}}let Qe;if(T&&z){V=Math.max(V,se,T.depth+.25*q.xHeight),X=Math.max(X,q.sub2);const W0=4*q.defaultRuleThickness;if(V-T.depth-(z.height-X)<W0){X=W0-(V-T.depth)+z.height;const U0=.8*q.xHeight-(V-T.depth);U0>0&&(V+=U0,X-=U0)}const lt=[{type:"elem",elem:z,shift:X,marginRight:Te,marginLeft:Ke},{type:"elem",elem:T,shift:-V,marginRight:Te}];Qe=s0({positionType:"individualShift",children:lt})}else if(z)X=Math.max(X,q.sub1,z.height-.8*q.xHeight),Qe=s0({positionType:"shift",positionData:X,children:[{type:"elem",elem:z,marginLeft:Ke,marginRight:Te}]});else if(T)V=Math.max(V,se,T.depth+.25*q.xHeight),Qe=s0({positionType:"shift",positionData:-V,children:[{type:"elem",elem:T,marginRight:Te}]});else throw new Error("supsub must have either sup or sub.");const V0=Ku(w,"right")||"mord";return me([V0],[w,me(["msupsub"],[Qe])],s)},mathmlBuilder(u,s){let o=!1,f,d;u.base&&u.base.type==="horizBrace"&&(d=!!u.sup,d===u.base.isOver&&(o=!0,f=u.base.isOver)),u.base&&(u.base.type==="op"||u.base.type==="operatorname")&&(u.base.parentIsSupSub=!0);const v=[b0(u.base,s)];u.sub&&v.push(b0(u.sub,s)),u.sup&&v.push(b0(u.sup,s));let w;if(o)w=f?"mover":"munder";else if(u.sub)if(u.sup){const T=u.base;T&&T.type==="op"&&T.limits&&s.style===ze.DISPLAY||T&&T.type==="operatorname"&&T.alwaysHandleSupSub&&(s.style===ze.DISPLAY||T.limits)?w="munderover":w="msubsup"}else{const T=u.base;T&&T.type==="op"&&T.limits&&(s.style===ze.DISPLAY||T.alwaysHandleSupSub)||T&&T.type==="operatorname"&&T.alwaysHandleSupSub&&(T.limits||s.style===ze.DISPLAY)?w="munder":w="msub"}else{const T=u.base;T&&T.type==="op"&&T.limits&&(s.style===ze.DISPLAY||T.alwaysHandleSupSub)||T&&T.type==="operatorname"&&T.alwaysHandleSupSub&&(T.limits||s.style===ze.DISPLAY)?w="mover":w="msup"}return new ge(w,v)}}),Fr({type:"atom",htmlBuilder(u,s){return ju(u.text,u.mode,s,["m"+u.family])},mathmlBuilder(u,s){const o=new ge("mo",[Jt(u.text,u.mode)]);if(u.family==="bin"){const f=Zu(u,s);f==="bold-italic"&&o.setAttribute("mathvariant",f)}else u.family==="punct"?o.setAttribute("separator","true"):(u.family==="open"||u.family==="close")&&o.setAttribute("stretchy","false");return o}});const Xc={mi:"italic",mn:"normal",mtext:"normal"};Fr({type:"mathord",htmlBuilder(u,s){return Li(u,s,"mathord")},mathmlBuilder(u,s){const o=new ge("mi",[Jt(u.text,u.mode,s)]),f=Zu(u,s)||"italic";return f!==Xc[o.type]&&o.setAttribute("mathvariant",f),o}}),Fr({type:"textord",htmlBuilder(u,s){return Li(u,s,"textord")},mathmlBuilder(u,s){const o=Jt(u.text,u.mode,s),f=Zu(u,s)||"normal";let d;return u.mode==="text"?d=new ge("mtext",[o]):/[0-9]/.test(u.text)?d=new ge("mn",[o]):u.text==="\\prime"?d=new ge("mo",[o]):d=new ge("mi",[o]),f!==Xc[d.type]&&d.setAttribute("mathvariant",f),d}});const d1={"\\nobreak":"nobreak","\\allowbreak":"allowbreak"},p1={" ":{},"\\ ":{},"~":{className:"nobreak"},"\\space":{},"\\nobreakspace":{className:"nobreak"}};Fr({type:"spacing",htmlBuilder(u,s){if(p1.hasOwnProperty(u.text)){const o=p1[u.text].className||"";if(u.mode==="text"){const f=Li(u,s,"textord");return f.classes.push(o),f}else return me(["mspace",o],[ju(u.text,u.mode,s)],s)}else{if(d1.hasOwnProperty(u.text))return me(["mspace",d1[u.text]],[],s);throw new i('Unknown type of space "'+u.text+'"')}},mathmlBuilder(u,s){let o;if(p1.hasOwnProperty(u.text))o=new ge("mtext",[new G0(" ")]);else{if(d1.hasOwnProperty(u.text))return new ge("mspace");throw new i('Unknown type of space "'+u.text+'"')}return o}});const Yc=()=>{const u=new ge("mtd",[]);return u.setAttribute("width","50%"),u};Fr({type:"tag",mathmlBuilder(u,s){const o=new ge("mtable",[new ge("mtr",[Yc(),new ge("mtd",[cr(u.body,s)]),Yc(),new ge("mtd",[cr(u.tag,s)])])]);return o.setAttribute("width","100%"),o}});const Zc={"\\text":void 0,"\\textrm":"textrm","\\textsf":"textsf","\\texttt":"texttt","\\textnormal":"textrm"},Jc={"\\textbf":"textbf","\\textmd":"textmd"},U6={"\\textit":"textit","\\textup":"textup"},Qc=(u,s)=>{const o=u.font;if(o){if(Zc[o])return s.withTextFontFamily(Zc[o]);if(Jc[o])return s.withTextFontWeight(Jc[o]);if(o==="\\emph")return s.fontShape==="textit"?s.withTextFontShape("textup"):s.withTextFontShape("textit")}else return s;return s.withTextFontShape(U6[o])};Ae({type:"text",names:["\\text","\\textrm","\\textsf","\\texttt","\\textnormal","\\textbf","\\textmd","\\textit","\\textup","\\emph"],props:{numArgs:1,argTypes:["text"],allowedInArgument:!0,allowedInText:!0},handler(u,s){let{parser:o,funcName:f}=u;const d=s[0];return{type:"text",mode:o.mode,body:j0(d),font:f}},htmlBuilder(u,s){const o=Qc(u,s),f=Q0(u.body,o,!0);return me(["mord","text"],f,o)},mathmlBuilder(u,s){const o=Qc(u,s);return cr(u.body,o)}}),Ae({type:"underline",names:["\\underline"],props:{numArgs:1,allowedInText:!0},handler(u,s){let{parser:o}=u;return{type:"underline",mode:o.mode,body:s[0]}},htmlBuilder(u,s){const o=u0(u.body,s),f=ta("underline-line",s),d=s.fontMetrics().defaultRuleThickness,v=s0({positionType:"top",positionData:o.height,children:[{type:"kern",size:d},{type:"elem",elem:f},{type:"kern",size:3*d},{type:"elem",elem:o}]});return me(["mord","underline"],[v],s)},mathmlBuilder(u,s){const o=new ge("mo",[new G0("‾")]);o.setAttribute("stretchy","true");const f=new ge("munder",[b0(u.body,s),o]);return f.setAttribute("accentunder","true"),f}}),Ae({type:"vcenter",names:["\\vcenter"],props:{numArgs:1,argTypes:["original"],allowedInText:!1},handler(u,s){let{parser:o}=u;return{type:"vcenter",mode:o.mode,body:s[0]}},htmlBuilder(u,s){const o=u0(u.body,s),f=s.fontMetrics().axisHeight,d=.5*(o.height-f-(o.depth+f));return s0({positionType:"shift",positionData:d,children:[{type:"elem",elem:o}]})},mathmlBuilder(u,s){const o=new ge("mpadded",[b0(u.body,s)],["vcenter"]);return new ge("mrow",[o])}}),Ae({type:"verb",names:["\\verb"],props:{numArgs:0,allowedInText:!0},handler(u,s,o){throw new i("\\verb ended by end of line instead of matching delimiter")},htmlBuilder(u,s){const o=e2(u),f=[],d=s.havingStyle(s.style.text());for(let v=0;v<o.length;v++){let w=o[v];w==="~"&&(w="\\textasciitilde"),f.push(yt(w,"Typewriter-Regular",u.mode,d,["mord","texttt"]))}return me(["mord","text"].concat(d.sizingClasses(s)),Zl(f),d)},mathmlBuilder(u,s){const o=new G0(e2(u)),f=new ge("mtext",[o]);return f.setAttribute("mathvariant","monospace"),f}});const e2=u=>u.body.replace(/ /g,u.star?"␣":" ");var fr=tc;const t2=`[ \r
	]`,K6="\\\\[a-zA-Z@]+",X6="\\\\[^\uD800-\uDFFF]",Y6="("+K6+")"+t2+"*",Z6=`\\\\(
|[ \r	]+
?)[ \r	]*`,b1="[̀-ͯ]",J6=new RegExp(b1+"+$"),Q6="("+t2+"+)|"+(Z6+"|")+"([!-\\[\\]-‧‪-퟿豈-￿]"+(b1+"*")+"|[\uD800-\uDBFF][\uDC00-\uDFFF]"+(b1+"*")+"|\\\\verb\\*([^]).*?\\4|\\\\verb([^*a-zA-Z]).*?\\5"+("|"+Y6)+("|"+X6+")");class n2{constructor(s,o){this.input=void 0,this.settings=void 0,this.tokenRegex=void 0,this.catcodes=void 0,this.input=s,this.settings=o,this.tokenRegex=new RegExp(Q6,"g"),this.catcodes={"%":14,"~":13}}setCatcode(s,o){this.catcodes[s]=o}lex(){const s=this.input,o=this.tokenRegex.lastIndex;if(o===s.length)return new It("EOF",new Bt(this,o,o));const f=this.tokenRegex.exec(s);if(f===null||f.index!==o)throw new i("Unexpected character: '"+s[o]+"'",new It(s[o],new Bt(this,o,o+1)));const d=f[6]||f[3]||(f[2]?"\\ ":" ");if(this.catcodes[d]===14){const v=s.indexOf(`
`,this.tokenRegex.lastIndex);return v===-1?(this.tokenRegex.lastIndex=s.length,this.settings.reportNonstrict("commentAtEnd","% comment has no terminating newline; LaTeX would fail because of commenting the end of math mode (e.g. $)")):this.tokenRegex.lastIndex=v+1,this.lex()}return new It(d,new Bt(this,o,this.tokenRegex.lastIndex))}}class ed{constructor(s,o){s===void 0&&(s={}),o===void 0&&(o={}),this.current=void 0,this.builtins=void 0,this.undefStack=void 0,this.current=o,this.builtins=s,this.undefStack=[]}beginGroup(){this.undefStack.push({})}endGroup(){if(this.undefStack.length===0)throw new i("Unbalanced namespace destruction: attempt to pop global namespace; please report this as a bug");const s=this.undefStack.pop();for(const o in s)s.hasOwnProperty(o)&&(s[o]==null?delete this.current[o]:this.current[o]=s[o])}endGroups(){for(;this.undefStack.length>0;)this.endGroup()}has(s){return this.current.hasOwnProperty(s)||this.builtins.hasOwnProperty(s)}get(s){return this.current.hasOwnProperty(s)?this.current[s]:this.builtins[s]}set(s,o,f){if(f===void 0&&(f=!1),f){for(let d=0;d<this.undefStack.length;d++)delete this.undefStack[d][s];this.undefStack.length>0&&(this.undefStack[this.undefStack.length-1][s]=o)}else{const d=this.undefStack[this.undefStack.length-1];d&&!d.hasOwnProperty(s)&&(d[s]=this.current[s])}o==null?delete this.current[s]:this.current[s]=o}}var td=Ec;M("\\noexpand",function(u){const s=u.popToken();return u.isExpandable(s.text)&&(s.noexpand=!0,s.treatAsRelax=!0),{tokens:[s],numArgs:0}}),M("\\expandafter",function(u){const s=u.popToken();return u.expandOnce(!0),{tokens:[s],numArgs:0}}),M("\\@firstoftwo",function(u){return{tokens:u.consumeArgs(2)[0],numArgs:0}}),M("\\@secondoftwo",function(u){return{tokens:u.consumeArgs(2)[1],numArgs:0}}),M("\\@ifnextchar",function(u){const s=u.consumeArgs(3);u.consumeSpaces();const o=u.future();return s[0].length===1&&s[0][0].text===o.text?{tokens:s[1],numArgs:0}:{tokens:s[2],numArgs:0}}),M("\\@ifstar","\\@ifnextchar *{\\@firstoftwo{#1}}"),M("\\TextOrMath",function(u){const s=u.consumeArgs(2);return u.mode==="text"?{tokens:s[0],numArgs:0}:{tokens:s[1],numArgs:0}});const r2={0:0,1:1,2:2,3:3,4:4,5:5,6:6,7:7,8:8,9:9,a:10,A:10,b:11,B:11,c:12,C:12,d:13,D:13,e:14,E:14,f:15,F:15};M("\\char",function(u){let s=u.popToken(),o,f=0;if(s.text==="'")o=8,s=u.popToken();else if(s.text==='"')o=16,s=u.popToken();else if(s.text==="`")if(s=u.popToken(),s.text[0]==="\\")f=s.text.charCodeAt(1);else{if(s.text==="EOF")throw new i("\\char` missing argument");f=s.text.charCodeAt(0)}else o=10;if(o){if(f=r2[s.text],f==null||f>=o)throw new i("Invalid base-"+o+" digit "+s.text);let d;for(;(d=r2[u.future().text])!=null&&d<o;)f*=o,f+=d,u.popToken()}return"\\@char{"+f+"}"});const g1=(u,s,o,f)=>{let d=u.consumeArg().tokens;if(d.length!==1)throw new i("\\newcommand's first argument must be a macro name");const v=d[0].text,w=u.isDefined(v);if(w&&!s)throw new i("\\newcommand{"+v+"} attempting to redefine "+(v+"; use \\renewcommand"));if(!w&&!o)throw new i("\\renewcommand{"+v+"} when command "+v+" does not yet exist; use \\newcommand");let T=0;if(d=u.consumeArg().tokens,d.length===1&&d[0].text==="["){let z="",q=u.expandNextToken();for(;q.text!=="]"&&q.text!=="EOF";)z+=q.text,q=u.expandNextToken();if(!z.match(/^\s*[0-9]+\s*$/))throw new i("Invalid number of arguments: "+z);T=parseInt(z),d=u.consumeArg().tokens}return w&&f||u.macros.set(v,{tokens:d,numArgs:T}),""};M("\\newcommand",u=>g1(u,!1,!0,!1)),M("\\renewcommand",u=>g1(u,!0,!1,!1)),M("\\providecommand",u=>g1(u,!0,!0,!0)),M("\\message",u=>{const s=u.consumeArgs(1)[0];return console.log(s.reverse().map(o=>o.text).join("")),""}),M("\\errmessage",u=>{const s=u.consumeArgs(1)[0];return console.error(s.reverse().map(o=>o.text).join("")),""}),M("\\show",u=>{const s=u.popToken(),o=s.text;return console.log(s,u.macros.get(o),fr[o],I0.math[o],I0.text[o]),""}),M("\\bgroup","{"),M("\\egroup","}"),M("~","\\nobreakspace"),M("\\lq","`"),M("\\rq","'"),M("\\aa","\\r a"),M("\\AA","\\r A"),M("\\textcopyright","\\html@mathml{\\textcircled{c}}{\\char`©}"),M("\\copyright","\\TextOrMath{\\textcopyright}{\\text{\\textcopyright}}"),M("\\textregistered","\\html@mathml{\\textcircled{\\scriptsize R}}{\\char`®}"),M("ℬ","\\mathscr{B}"),M("ℰ","\\mathscr{E}"),M("ℱ","\\mathscr{F}"),M("ℋ","\\mathscr{H}"),M("ℐ","\\mathscr{I}"),M("ℒ","\\mathscr{L}"),M("ℳ","\\mathscr{M}"),M("ℛ","\\mathscr{R}"),M("ℭ","\\mathfrak{C}"),M("ℌ","\\mathfrak{H}"),M("ℨ","\\mathfrak{Z}"),M("\\Bbbk","\\Bbb{k}"),M("\\llap","\\mathllap{\\textrm{#1}}"),M("\\rlap","\\mathrlap{\\textrm{#1}}"),M("\\clap","\\mathclap{\\textrm{#1}}"),M("\\mathstrut","\\vphantom{(}"),M("\\underbar","\\underline{\\text{#1}}"),M("\\not",'\\html@mathml{\\mathrel{\\mathrlap\\@not}\\nobreak}{\\char"338}'),M("\\neq","\\html@mathml{\\mathrel{\\not=}}{\\mathrel{\\char`≠}}"),M("\\ne","\\neq"),M("≠","\\neq"),M("\\notin","\\html@mathml{\\mathrel{{\\in}\\mathllap{/\\mskip1mu}}}{\\mathrel{\\char`∉}}"),M("∉","\\notin"),M("≘","\\html@mathml{\\mathrel{=\\kern{-1em}\\raisebox{0.4em}{$\\scriptsize\\frown$}}}{\\mathrel{\\char`≘}}"),M("≙","\\html@mathml{\\stackrel{\\tiny\\wedge}{=}}{\\mathrel{\\char`≘}}"),M("≚","\\html@mathml{\\stackrel{\\tiny\\vee}{=}}{\\mathrel{\\char`≚}}"),M("≛","\\html@mathml{\\stackrel{\\scriptsize\\star}{=}}{\\mathrel{\\char`≛}}"),M("≝","\\html@mathml{\\stackrel{\\tiny\\mathrm{def}}{=}}{\\mathrel{\\char`≝}}"),M("≞","\\html@mathml{\\stackrel{\\tiny\\mathrm{m}}{=}}{\\mathrel{\\char`≞}}"),M("≟","\\html@mathml{\\stackrel{\\tiny?}{=}}{\\mathrel{\\char`≟}}"),M("⟂","\\perp"),M("‼","\\mathclose{!\\mkern-0.8mu!}"),M("∌","\\notni"),M("⌜","\\ulcorner"),M("⌝","\\urcorner"),M("⌞","\\llcorner"),M("⌟","\\lrcorner"),M("©","\\copyright"),M("®","\\textregistered"),M("\\ulcorner",'\\html@mathml{\\@ulcorner}{\\mathop{\\char"231c}}'),M("\\urcorner",'\\html@mathml{\\@urcorner}{\\mathop{\\char"231d}}'),M("\\llcorner",'\\html@mathml{\\@llcorner}{\\mathop{\\char"231e}}'),M("\\lrcorner",'\\html@mathml{\\@lrcorner}{\\mathop{\\char"231f}}'),M("\\vdots","{\\varvdots\\rule{0pt}{15pt}}"),M("⋮","\\vdots"),M("\\varGamma","\\mathit{\\Gamma}"),M("\\varDelta","\\mathit{\\Delta}"),M("\\varTheta","\\mathit{\\Theta}"),M("\\varLambda","\\mathit{\\Lambda}"),M("\\varXi","\\mathit{\\Xi}"),M("\\varPi","\\mathit{\\Pi}"),M("\\varSigma","\\mathit{\\Sigma}"),M("\\varUpsilon","\\mathit{\\Upsilon}"),M("\\varPhi","\\mathit{\\Phi}"),M("\\varPsi","\\mathit{\\Psi}"),M("\\varOmega","\\mathit{\\Omega}"),M("\\substack","\\begin{subarray}{c}#1\\end{subarray}"),M("\\colon","\\nobreak\\mskip2mu\\mathpunct{}\\mathchoice{\\mkern-3mu}{\\mkern-3mu}{}{}{:}\\mskip6mu\\relax"),M("\\boxed","\\fbox{$\\displaystyle{#1}$}"),M("\\iff","\\DOTSB\\;\\Longleftrightarrow\\;"),M("\\implies","\\DOTSB\\;\\Longrightarrow\\;"),M("\\impliedby","\\DOTSB\\;\\Longleftarrow\\;"),M("\\dddot","{\\overset{\\raisebox{-0.1ex}{\\normalsize ...}}{#1}}"),M("\\ddddot","{\\overset{\\raisebox{-0.1ex}{\\normalsize ....}}{#1}}");const a2={",":"\\dotsc","\\not":"\\dotsb","+":"\\dotsb","=":"\\dotsb","<":"\\dotsb",">":"\\dotsb","-":"\\dotsb","*":"\\dotsb",":":"\\dotsb","\\DOTSB":"\\dotsb","\\coprod":"\\dotsb","\\bigvee":"\\dotsb","\\bigwedge":"\\dotsb","\\biguplus":"\\dotsb","\\bigcap":"\\dotsb","\\bigcup":"\\dotsb","\\prod":"\\dotsb","\\sum":"\\dotsb","\\bigotimes":"\\dotsb","\\bigoplus":"\\dotsb","\\bigodot":"\\dotsb","\\bigsqcup":"\\dotsb","\\And":"\\dotsb","\\longrightarrow":"\\dotsb","\\Longrightarrow":"\\dotsb","\\longleftarrow":"\\dotsb","\\Longleftarrow":"\\dotsb","\\longleftrightarrow":"\\dotsb","\\Longleftrightarrow":"\\dotsb","\\mapsto":"\\dotsb","\\longmapsto":"\\dotsb","\\hookrightarrow":"\\dotsb","\\doteq":"\\dotsb","\\mathbin":"\\dotsb","\\mathrel":"\\dotsb","\\relbar":"\\dotsb","\\Relbar":"\\dotsb","\\xrightarrow":"\\dotsb","\\xleftarrow":"\\dotsb","\\DOTSI":"\\dotsi","\\int":"\\dotsi","\\oint":"\\dotsi","\\iint":"\\dotsi","\\iiint":"\\dotsi","\\iiiint":"\\dotsi","\\idotsint":"\\dotsi","\\DOTSX":"\\dotsx"},nd=new Set(["bin","rel"]);M("\\dots",function(u){let s="\\dotso";const o=u.expandAfterFuture().text;return o in a2?s=a2[o]:(o.slice(0,4)==="\\not"||o in I0.math&&nd.has(I0.math[o].group))&&(s="\\dotsb"),s});const $1={")":!0,"]":!0,"\\rbrack":!0,"\\}":!0,"\\rbrace":!0,"\\rangle":!0,"\\rceil":!0,"\\rfloor":!0,"\\rgroup":!0,"\\rmoustache":!0,"\\right":!0,"\\bigr":!0,"\\biggr":!0,"\\Bigr":!0,"\\Biggr":!0,$:!0,";":!0,".":!0,",":!0};M("\\dotso",function(u){return u.future().text in $1?"\\ldots\\,":"\\ldots"}),M("\\dotsc",function(u){const s=u.future().text;return s in $1&&s!==","?"\\ldots\\,":"\\ldots"}),M("\\cdots",function(u){return u.future().text in $1?"\\@cdots\\,":"\\@cdots"}),M("\\dotsb","\\cdots"),M("\\dotsm","\\cdots"),M("\\dotsi","\\!\\cdots"),M("\\dotsx","\\ldots\\,"),M("\\DOTSI","\\relax"),M("\\DOTSB","\\relax"),M("\\DOTSX","\\relax"),M("\\tmspace","\\TextOrMath{\\kern#1#3}{\\mskip#1#2}\\relax"),M("\\,","\\tmspace+{3mu}{.1667em}"),M("\\thinspace","\\,"),M("\\>","\\mskip{4mu}"),M("\\:","\\tmspace+{4mu}{.2222em}"),M("\\medspace","\\:"),M("\\;","\\tmspace+{5mu}{.2777em}"),M("\\thickspace","\\;"),M("\\!","\\tmspace-{3mu}{.1667em}"),M("\\negthinspace","\\!"),M("\\negmedspace","\\tmspace-{4mu}{.2222em}"),M("\\negthickspace","\\tmspace-{5mu}{.277em}"),M("\\enspace","\\kern.5em "),M("\\enskip","\\hskip.5em\\relax"),M("\\quad","\\hskip1em\\relax"),M("\\qquad","\\hskip2em\\relax"),M("\\tag","\\@ifstar\\tag@literal\\tag@paren"),M("\\tag@paren","\\tag@literal{({#1})}"),M("\\tag@literal",u=>{if(u.macros.get("\\df@tag"))throw new i("Multiple \\tag");return"\\gdef\\df@tag{\\text{#1}}"}),M("\\bmod","\\mathchoice{\\mskip1mu}{\\mskip1mu}{\\mskip5mu}{\\mskip5mu}\\mathbin{\\rm mod}\\mathchoice{\\mskip1mu}{\\mskip1mu}{\\mskip5mu}{\\mskip5mu}"),M("\\pod","\\allowbreak\\mathchoice{\\mkern18mu}{\\mkern8mu}{\\mkern8mu}{\\mkern8mu}(#1)"),M("\\pmod","\\pod{{\\rm mod}\\mkern6mu#1}"),M("\\mod","\\allowbreak\\mathchoice{\\mkern18mu}{\\mkern12mu}{\\mkern12mu}{\\mkern12mu}{\\rm mod}\\,\\,#1"),M("\\newline","\\\\\\relax"),M("\\TeX","\\textrm{\\html@mathml{T\\kern-.1667em\\raisebox{-.5ex}{E}\\kern-.125emX}{TeX}}");const i2=Z(gn["Main-Regular"][84][1]-.7*gn["Main-Regular"][65][1]);M("\\LaTeX","\\textrm{\\html@mathml{"+("L\\kern-.36em\\raisebox{"+i2+"}{\\scriptstyle A}")+"\\kern-.15em\\TeX}{LaTeX}}"),M("\\KaTeX","\\textrm{\\html@mathml{"+("K\\kern-.17em\\raisebox{"+i2+"}{\\scriptstyle A}")+"\\kern-.15em\\TeX}{KaTeX}}"),M("\\hspace","\\@ifstar\\@hspacer\\@hspace"),M("\\@hspace","\\hskip #1\\relax"),M("\\@hspacer","\\rule{0pt}{0pt}\\hskip #1\\relax"),M("\\ordinarycolon",":"),M("\\vcentcolon","\\mathrel{\\mathop\\ordinarycolon}"),M("\\dblcolon",'\\html@mathml{\\mathrel{\\vcentcolon\\mathrel{\\mkern-.9mu}\\vcentcolon}}{\\mathop{\\char"2237}}'),M("\\coloneqq",'\\html@mathml{\\mathrel{\\vcentcolon\\mathrel{\\mkern-1.2mu}=}}{\\mathop{\\char"2254}}'),M("\\Coloneqq",'\\html@mathml{\\mathrel{\\dblcolon\\mathrel{\\mkern-1.2mu}=}}{\\mathop{\\char"2237\\char"3d}}'),M("\\coloneq",'\\html@mathml{\\mathrel{\\vcentcolon\\mathrel{\\mkern-1.2mu}\\mathrel{-}}}{\\mathop{\\char"3a\\char"2212}}'),M("\\Coloneq",'\\html@mathml{\\mathrel{\\dblcolon\\mathrel{\\mkern-1.2mu}\\mathrel{-}}}{\\mathop{\\char"2237\\char"2212}}'),M("\\eqqcolon",'\\html@mathml{\\mathrel{=\\mathrel{\\mkern-1.2mu}\\vcentcolon}}{\\mathop{\\char"2255}}'),M("\\Eqqcolon",'\\html@mathml{\\mathrel{=\\mathrel{\\mkern-1.2mu}\\dblcolon}}{\\mathop{\\char"3d\\char"2237}}'),M("\\eqcolon",'\\html@mathml{\\mathrel{\\mathrel{-}\\mathrel{\\mkern-1.2mu}\\vcentcolon}}{\\mathop{\\char"2239}}'),M("\\Eqcolon",'\\html@mathml{\\mathrel{\\mathrel{-}\\mathrel{\\mkern-1.2mu}\\dblcolon}}{\\mathop{\\char"2212\\char"2237}}'),M("\\colonapprox",'\\html@mathml{\\mathrel{\\vcentcolon\\mathrel{\\mkern-1.2mu}\\approx}}{\\mathop{\\char"3a\\char"2248}}'),M("\\Colonapprox",'\\html@mathml{\\mathrel{\\dblcolon\\mathrel{\\mkern-1.2mu}\\approx}}{\\mathop{\\char"2237\\char"2248}}'),M("\\colonsim",'\\html@mathml{\\mathrel{\\vcentcolon\\mathrel{\\mkern-1.2mu}\\sim}}{\\mathop{\\char"3a\\char"223c}}'),M("\\Colonsim",'\\html@mathml{\\mathrel{\\dblcolon\\mathrel{\\mkern-1.2mu}\\sim}}{\\mathop{\\char"2237\\char"223c}}'),M("∷","\\dblcolon"),M("∹","\\eqcolon"),M("≔","\\coloneqq"),M("≕","\\eqqcolon"),M("⩴","\\Coloneqq"),M("\\ratio","\\vcentcolon"),M("\\coloncolon","\\dblcolon"),M("\\colonequals","\\coloneqq"),M("\\coloncolonequals","\\Coloneqq"),M("\\equalscolon","\\eqqcolon"),M("\\equalscoloncolon","\\Eqqcolon"),M("\\colonminus","\\coloneq"),M("\\coloncolonminus","\\Coloneq"),M("\\minuscolon","\\eqcolon"),M("\\minuscoloncolon","\\Eqcolon"),M("\\coloncolonapprox","\\Colonapprox"),M("\\coloncolonsim","\\Colonsim"),M("\\simcolon","\\mathrel{\\sim\\mathrel{\\mkern-1.2mu}\\vcentcolon}"),M("\\simcoloncolon","\\mathrel{\\sim\\mathrel{\\mkern-1.2mu}\\dblcolon}"),M("\\approxcolon","\\mathrel{\\approx\\mathrel{\\mkern-1.2mu}\\vcentcolon}"),M("\\approxcoloncolon","\\mathrel{\\approx\\mathrel{\\mkern-1.2mu}\\dblcolon}"),M("\\notni","\\html@mathml{\\not\\ni}{\\mathrel{\\char`∌}}"),M("\\limsup","\\DOTSB\\operatorname*{lim\\,sup}"),M("\\liminf","\\DOTSB\\operatorname*{lim\\,inf}"),M("\\injlim","\\DOTSB\\operatorname*{inj\\,lim}"),M("\\projlim","\\DOTSB\\operatorname*{proj\\,lim}"),M("\\varlimsup","\\DOTSB\\operatorname*{\\overline{lim}}"),M("\\varliminf","\\DOTSB\\operatorname*{\\underline{lim}}"),M("\\varinjlim","\\DOTSB\\operatorname*{\\underrightarrow{lim}}"),M("\\varprojlim","\\DOTSB\\operatorname*{\\underleftarrow{lim}}"),M("\\gvertneqq","\\html@mathml{\\@gvertneqq}{≩}"),M("\\lvertneqq","\\html@mathml{\\@lvertneqq}{≨}"),M("\\ngeqq","\\html@mathml{\\@ngeqq}{≱}"),M("\\ngeqslant","\\html@mathml{\\@ngeqslant}{≱}"),M("\\nleqq","\\html@mathml{\\@nleqq}{≰}"),M("\\nleqslant","\\html@mathml{\\@nleqslant}{≰}"),M("\\nshortmid","\\html@mathml{\\@nshortmid}{∤}"),M("\\nshortparallel","\\html@mathml{\\@nshortparallel}{∦}"),M("\\nsubseteqq","\\html@mathml{\\@nsubseteqq}{⊈}"),M("\\nsupseteqq","\\html@mathml{\\@nsupseteqq}{⊉}"),M("\\varsubsetneq","\\html@mathml{\\@varsubsetneq}{⊊}"),M("\\varsubsetneqq","\\html@mathml{\\@varsubsetneqq}{⫋}"),M("\\varsupsetneq","\\html@mathml{\\@varsupsetneq}{⊋}"),M("\\varsupsetneqq","\\html@mathml{\\@varsupsetneqq}{⫌}"),M("\\imath","\\html@mathml{\\@imath}{ı}"),M("\\jmath","\\html@mathml{\\@jmath}{ȷ}"),M("\\llbracket","\\html@mathml{\\mathopen{[\\mkern-3.2mu[}}{\\mathopen{\\char`⟦}}"),M("\\rrbracket","\\html@mathml{\\mathclose{]\\mkern-3.2mu]}}{\\mathclose{\\char`⟧}}"),M("⟦","\\llbracket"),M("⟧","\\rrbracket"),M("\\lBrace","\\html@mathml{\\mathopen{\\{\\mkern-3.2mu[}}{\\mathopen{\\char`⦃}}"),M("\\rBrace","\\html@mathml{\\mathclose{]\\mkern-3.2mu\\}}}{\\mathclose{\\char`⦄}}"),M("⦃","\\lBrace"),M("⦄","\\rBrace"),M("\\minuso","\\mathbin{\\html@mathml{{\\mathrlap{\\mathchoice{\\kern{0.145em}}{\\kern{0.145em}}{\\kern{0.1015em}}{\\kern{0.0725em}}\\circ}{-}}}{\\char`⦵}}"),M("⦵","\\minuso"),M("\\darr","\\downarrow"),M("\\dArr","\\Downarrow"),M("\\Darr","\\Downarrow"),M("\\lang","\\langle"),M("\\rang","\\rangle"),M("\\uarr","\\uparrow"),M("\\uArr","\\Uparrow"),M("\\Uarr","\\Uparrow"),M("\\N","\\mathbb{N}"),M("\\R","\\mathbb{R}"),M("\\Z","\\mathbb{Z}"),M("\\alef","\\aleph"),M("\\alefsym","\\aleph"),M("\\Alpha","\\mathrm{A}"),M("\\Beta","\\mathrm{B}"),M("\\bull","\\bullet"),M("\\Chi","\\mathrm{X}"),M("\\clubs","\\clubsuit"),M("\\cnums","\\mathbb{C}"),M("\\Complex","\\mathbb{C}"),M("\\Dagger","\\ddagger"),M("\\diamonds","\\diamondsuit"),M("\\empty","\\emptyset"),M("\\Epsilon","\\mathrm{E}"),M("\\Eta","\\mathrm{H}"),M("\\exist","\\exists"),M("\\harr","\\leftrightarrow"),M("\\hArr","\\Leftrightarrow"),M("\\Harr","\\Leftrightarrow"),M("\\hearts","\\heartsuit"),M("\\image","\\Im"),M("\\infin","\\infty"),M("\\Iota","\\mathrm{I}"),M("\\isin","\\in"),M("\\Kappa","\\mathrm{K}"),M("\\larr","\\leftarrow"),M("\\lArr","\\Leftarrow"),M("\\Larr","\\Leftarrow"),M("\\lrarr","\\leftrightarrow"),M("\\lrArr","\\Leftrightarrow"),M("\\Lrarr","\\Leftrightarrow"),M("\\Mu","\\mathrm{M}"),M("\\natnums","\\mathbb{N}"),M("\\Nu","\\mathrm{N}"),M("\\Omicron","\\mathrm{O}"),M("\\plusmn","\\pm"),M("\\rarr","\\rightarrow"),M("\\rArr","\\Rightarrow"),M("\\Rarr","\\Rightarrow"),M("\\real","\\Re"),M("\\reals","\\mathbb{R}"),M("\\Reals","\\mathbb{R}"),M("\\Rho","\\mathrm{P}"),M("\\sdot","\\cdot"),M("\\sect","\\S"),M("\\spades","\\spadesuit"),M("\\sub","\\subset"),M("\\sube","\\subseteq"),M("\\supe","\\supseteq"),M("\\Tau","\\mathrm{T}"),M("\\thetasym","\\vartheta"),M("\\weierp","\\wp"),M("\\Zeta","\\mathrm{Z}"),M("\\argmin","\\DOTSB\\operatorname*{arg\\,min}"),M("\\argmax","\\DOTSB\\operatorname*{arg\\,max}"),M("\\plim","\\DOTSB\\mathop{\\operatorname{plim}}\\limits"),M("\\bra","\\mathinner{\\langle{#1}|}"),M("\\ket","\\mathinner{|{#1}\\rangle}"),M("\\braket","\\mathinner{\\langle{#1}\\rangle}"),M("\\Bra","\\left\\langle#1\\right|"),M("\\Ket","\\left|#1\\right\\rangle");const s2=u=>s=>{const o=s.consumeArg().tokens,f=s.consumeArg().tokens,d=s.consumeArg().tokens,v=s.consumeArg().tokens,w=s.macros.get("|"),T=s.macros.get("\\|");s.macros.beginGroup();const z=X=>J=>{u&&(J.macros.set("|",w),d.length&&J.macros.set("\\|",T));let se=X;return!X&&d.length&&J.future().text==="|"&&(J.popToken(),se=!0),{tokens:se?d:f,numArgs:0}};s.macros.set("|",z(!1)),d.length&&s.macros.set("\\|",z(!0));const q=s.consumeArg().tokens,V=s.expandTokens([...v,...q,...o]);return s.macros.endGroup(),{tokens:V.reverse(),numArgs:0}};M("\\bra@ket",s2(!1)),M("\\bra@set",s2(!0)),M("\\Braket","\\bra@ket{\\left\\langle}{\\,\\middle\\vert\\,}{\\,\\middle\\vert\\,}{\\right\\rangle}"),M("\\Set","\\bra@set{\\left\\{\\:}{\\;\\middle\\vert\\;}{\\;\\middle\\Vert\\;}{\\:\\right\\}}"),M("\\set","\\bra@set{\\{\\,}{\\mid}{}{\\,\\}}"),M("\\angln","{\\angl n}"),M("\\blue","\\textcolor{##6495ed}{#1}"),M("\\orange","\\textcolor{##ffa500}{#1}"),M("\\pink","\\textcolor{##ff00af}{#1}"),M("\\red","\\textcolor{##df0030}{#1}"),M("\\green","\\textcolor{##28ae7b}{#1}"),M("\\gray","\\textcolor{gray}{#1}"),M("\\purple","\\textcolor{##9d38bd}{#1}"),M("\\blueA","\\textcolor{##ccfaff}{#1}"),M("\\blueB","\\textcolor{##80f6ff}{#1}"),M("\\blueC","\\textcolor{##63d9ea}{#1}"),M("\\blueD","\\textcolor{##11accd}{#1}"),M("\\blueE","\\textcolor{##0c7f99}{#1}"),M("\\tealA","\\textcolor{##94fff5}{#1}"),M("\\tealB","\\textcolor{##26edd5}{#1}"),M("\\tealC","\\textcolor{##01d1c1}{#1}"),M("\\tealD","\\textcolor{##01a995}{#1}"),M("\\tealE","\\textcolor{##208170}{#1}"),M("\\greenA","\\textcolor{##b6ffb0}{#1}"),M("\\greenB","\\textcolor{##8af281}{#1}"),M("\\greenC","\\textcolor{##74cf70}{#1}"),M("\\greenD","\\textcolor{##1fab54}{#1}"),M("\\greenE","\\textcolor{##0d923f}{#1}"),M("\\goldA","\\textcolor{##ffd0a9}{#1}"),M("\\goldB","\\textcolor{##ffbb71}{#1}"),M("\\goldC","\\textcolor{##ff9c39}{#1}"),M("\\goldD","\\textcolor{##e07d10}{#1}"),M("\\goldE","\\textcolor{##a75a05}{#1}"),M("\\redA","\\textcolor{##fca9a9}{#1}"),M("\\redB","\\textcolor{##ff8482}{#1}"),M("\\redC","\\textcolor{##f9685d}{#1}"),M("\\redD","\\textcolor{##e84d39}{#1}"),M("\\redE","\\textcolor{##bc2612}{#1}"),M("\\maroonA","\\textcolor{##ffbde0}{#1}"),M("\\maroonB","\\textcolor{##ff92c6}{#1}"),M("\\maroonC","\\textcolor{##ed5fa6}{#1}"),M("\\maroonD","\\textcolor{##ca337c}{#1}"),M("\\maroonE","\\textcolor{##9e034e}{#1}"),M("\\purpleA","\\textcolor{##ddd7ff}{#1}"),M("\\purpleB","\\textcolor{##c6b9fc}{#1}"),M("\\purpleC","\\textcolor{##aa87ff}{#1}"),M("\\purpleD","\\textcolor{##7854ab}{#1}"),M("\\purpleE","\\textcolor{##543b78}{#1}"),M("\\mintA","\\textcolor{##f5f9e8}{#1}"),M("\\mintB","\\textcolor{##edf2df}{#1}"),M("\\mintC","\\textcolor{##e0e5cc}{#1}"),M("\\grayA","\\textcolor{##f6f7f7}{#1}"),M("\\grayB","\\textcolor{##f0f1f2}{#1}"),M("\\grayC","\\textcolor{##e3e5e6}{#1}"),M("\\grayD","\\textcolor{##d6d8da}{#1}"),M("\\grayE","\\textcolor{##babec2}{#1}"),M("\\grayF","\\textcolor{##888d93}{#1}"),M("\\grayG","\\textcolor{##626569}{#1}"),M("\\grayH","\\textcolor{##3b3e40}{#1}"),M("\\grayI","\\textcolor{##21242c}{#1}"),M("\\kaBlue","\\textcolor{##314453}{#1}"),M("\\kaGreen","\\textcolor{##71B307}{#1}");const u2={"^":!0,_:!0,"\\limits":!0,"\\nolimits":!0};class rd{constructor(s,o,f){this.settings=void 0,this.expansionCount=void 0,this.lexer=void 0,this.macros=void 0,this.stack=void 0,this.mode=void 0,this.settings=o,this.expansionCount=0,this.feed(s),this.macros=new ed(td,o.macros),this.mode=f,this.stack=[]}feed(s){this.lexer=new n2(s,this.settings)}switchMode(s){this.mode=s}beginGroup(){this.macros.beginGroup()}endGroup(){this.macros.endGroup()}endGroups(){this.macros.endGroups()}future(){return this.stack.length===0&&this.pushToken(this.lexer.lex()),this.stack[this.stack.length-1]}popToken(){return this.future(),this.stack.pop()}pushToken(s){this.stack.push(s)}pushTokens(s){this.stack.push(...s)}scanArgument(s){let o,f,d;if(s){if(this.consumeSpaces(),this.future().text!=="[")return null;o=this.popToken(),{tokens:d,end:f}=this.consumeArg(["]"])}else({tokens:d,start:o,end:f}=this.consumeArg());return this.pushToken(new It("EOF",f.loc)),this.pushTokens(d),new It("",Bt.range(o,f))}consumeSpaces(){for(;this.future().text===" ";)this.stack.pop()}consumeArg(s){const o=[],f=s&&s.length>0;f||this.consumeSpaces();const d=this.future();let v,w=0,T=0;do{if(v=this.popToken(),o.push(v),v.text==="{")++w;else if(v.text==="}"){if(--w,w===-1)throw new i("Extra }",v)}else if(v.text==="EOF")throw new i("Unexpected end of input in a macro argument, expected '"+(s&&f?s[T]:"}")+"'",v);if(s&&f)if((w===0||w===1&&s[T]==="{")&&v.text===s[T]){if(++T,T===s.length){o.splice(-T,T);break}}else T=0}while(w!==0||f);return d.text==="{"&&o[o.length-1].text==="}"&&(o.pop(),o.shift()),o.reverse(),{tokens:o,start:d,end:v}}consumeArgs(s,o){if(o){if(o.length!==s+1)throw new i("The length of delimiters doesn't match the number of args!");const d=o[0];for(let v=0;v<d.length;v++){const w=this.popToken();if(d[v]!==w.text)throw new i("Use of the macro doesn't match its definition",w)}}const f=[];for(let d=0;d<s;d++)f.push(this.consumeArg(o&&o[d+1]).tokens);return f}countExpansion(s){if(this.expansionCount+=s,this.expansionCount>this.settings.maxExpand)throw new i("Too many expansions: infinite loop or need to increase maxExpand setting")}expandOnce(s){const o=this.popToken(),f=o.text,d=o.noexpand?null:this._getExpansion(f);if(d==null||s&&d.unexpandable){if(s&&d==null&&f[0]==="\\"&&!this.isDefined(f))throw new i("Undefined control sequence: "+f);return this.pushToken(o),!1}this.countExpansion(1);let v=d.tokens;const w=this.consumeArgs(d.numArgs,d.delimiters);if(d.numArgs){v=v.slice();for(let T=v.length-1;T>=0;--T){let z=v[T];if(z.text==="#"){if(T===0)throw new i("Incomplete placeholder at end of macro body",z);if(z=v[--T],z.text==="#")v.splice(T+1,1);else if(/^[1-9]$/.test(z.text))v.splice(T,2,...w[+z.text-1]);else throw new i("Not a valid argument number",z)}}}return this.pushTokens(v),v.length}expandAfterFuture(){return this.expandOnce(),this.future()}expandNextToken(){for(;;)if(this.expandOnce()===!1){const s=this.stack.pop();return s.treatAsRelax&&(s.text="\\relax"),s}}expandMacro(s){return this.macros.has(s)?this.expandTokens([new It(s)]):void 0}expandTokens(s){const o=[],f=this.stack.length;for(this.pushTokens(s);this.stack.length>f;)if(this.expandOnce(!0)===!1){const d=this.stack.pop();d.treatAsRelax&&(d.noexpand=!1,d.treatAsRelax=!1),o.push(d)}return this.countExpansion(o.length),o}expandMacroAsText(s){const o=this.expandMacro(s);return o&&o.map(f=>f.text).join("")}_getExpansion(s){const o=this.macros.get(s);if(o==null)return o;if(s.length===1){const d=this.lexer.catcodes[s];if(d!=null&&d!==13)return}const f=typeof o=="function"?o(this):o;if(typeof f=="string"){let d=0;if(f.includes("#")){const q=f.replace(/##/g,"");for(;q.includes("#"+(d+1));)++d}const v=new n2(f,this.settings),w=[];let T=v.lex();for(;T.text!=="EOF";)w.push(T),T=v.lex();return w.reverse(),{tokens:w,numArgs:d}}return f}isDefined(s){return this.macros.has(s)||fr.hasOwnProperty(s)||I0.math.hasOwnProperty(s)||I0.text.hasOwnProperty(s)||u2.hasOwnProperty(s)}isExpandable(s){const o=this.macros.get(s);return o!=null?typeof o=="string"||typeof o=="function"||!o.unexpandable:fr.hasOwnProperty(s)&&!fr[s].primitive}}const o2=/^[₊₋₌₍₎₀₁₂₃₄₅₆₇₈₉ₐₑₕᵢⱼₖₗₘₙₒₚᵣₛₜᵤᵥₓᵦᵧᵨᵩᵪ]/,ts=Object.freeze({"₊":"+","₋":"-","₌":"=","₍":"(","₎":")","₀":"0","₁":"1","₂":"2","₃":"3","₄":"4","₅":"5","₆":"6","₇":"7","₈":"8","₉":"9","ₐ":"a","ₑ":"e","ₕ":"h","ᵢ":"i","ⱼ":"j","ₖ":"k","ₗ":"l","ₘ":"m","ₙ":"n","ₒ":"o","ₚ":"p","ᵣ":"r","ₛ":"s","ₜ":"t","ᵤ":"u","ᵥ":"v","ₓ":"x","ᵦ":"β","ᵧ":"γ","ᵨ":"ρ","ᵩ":"ϕ","ᵪ":"χ","⁺":"+","⁻":"-","⁼":"=","⁽":"(","⁾":")","⁰":"0","¹":"1","²":"2","³":"3","⁴":"4","⁵":"5","⁶":"6","⁷":"7","⁸":"8","⁹":"9","ᴬ":"A","ᴮ":"B","ᴰ":"D","ᴱ":"E","ᴳ":"G","ᴴ":"H","ᴵ":"I","ᴶ":"J","ᴷ":"K","ᴸ":"L","ᴹ":"M","ᴺ":"N","ᴼ":"O","ᴾ":"P","ᴿ":"R","ᵀ":"T","ᵁ":"U","ⱽ":"V","ᵂ":"W","ᵃ":"a","ᵇ":"b","ᶜ":"c","ᵈ":"d","ᵉ":"e","ᶠ":"f","ᵍ":"g",ʰ:"h","ⁱ":"i",ʲ:"j","ᵏ":"k",ˡ:"l","ᵐ":"m",ⁿ:"n","ᵒ":"o","ᵖ":"p",ʳ:"r",ˢ:"s","ᵗ":"t","ᵘ":"u","ᵛ":"v",ʷ:"w",ˣ:"x",ʸ:"y","ᶻ":"z","ᵝ":"β","ᵞ":"γ","ᵟ":"δ","ᵠ":"ϕ","ᵡ":"χ","ᶿ":"θ"}),x1={"́":{text:"\\'",math:"\\acute"},"̀":{text:"\\`",math:"\\grave"},"̈":{text:'\\"',math:"\\ddot"},"̃":{text:"\\~",math:"\\tilde"},"̄":{text:"\\=",math:"\\bar"},"̆":{text:"\\u",math:"\\breve"},"̌":{text:"\\v",math:"\\check"},"̂":{text:"\\^",math:"\\hat"},"̇":{text:"\\.",math:"\\dot"},"̊":{text:"\\r",math:"\\mathring"},"̋":{text:"\\H"},"̧":{text:"\\c"}},l2={á:"á",à:"à",ä:"ä",ǟ:"ǟ",ã:"ã",ā:"ā",ă:"ă",ắ:"ắ",ằ:"ằ",ẵ:"ẵ",ǎ:"ǎ",â:"â",ấ:"ấ",ầ:"ầ",ẫ:"ẫ",ȧ:"ȧ",ǡ:"ǡ",å:"å",ǻ:"ǻ",ḃ:"ḃ",ć:"ć",ḉ:"ḉ",č:"č",ĉ:"ĉ",ċ:"ċ",ç:"ç",ď:"ď",ḋ:"ḋ",ḑ:"ḑ",é:"é",è:"è",ë:"ë",ẽ:"ẽ",ē:"ē",ḗ:"ḗ",ḕ:"ḕ",ĕ:"ĕ",ḝ:"ḝ",ě:"ě",ê:"ê",ế:"ế",ề:"ề",ễ:"ễ",ė:"ė",ȩ:"ȩ",ḟ:"ḟ",ǵ:"ǵ",ḡ:"ḡ",ğ:"ğ",ǧ:"ǧ",ĝ:"ĝ",ġ:"ġ",ģ:"ģ",ḧ:"ḧ",ȟ:"ȟ",ĥ:"ĥ",ḣ:"ḣ",ḩ:"ḩ",í:"í",ì:"ì",ï:"ï",ḯ:"ḯ",ĩ:"ĩ",ī:"ī",ĭ:"ĭ",ǐ:"ǐ",î:"î",ǰ:"ǰ",ĵ:"ĵ",ḱ:"ḱ",ǩ:"ǩ",ķ:"ķ",ĺ:"ĺ",ľ:"ľ",ļ:"ļ",ḿ:"ḿ",ṁ:"ṁ",ń:"ń",ǹ:"ǹ",ñ:"ñ",ň:"ň",ṅ:"ṅ",ņ:"ņ",ó:"ó",ò:"ò",ö:"ö",ȫ:"ȫ",õ:"õ",ṍ:"ṍ",ṏ:"ṏ",ȭ:"ȭ",ō:"ō",ṓ:"ṓ",ṑ:"ṑ",ŏ:"ŏ",ǒ:"ǒ",ô:"ô",ố:"ố",ồ:"ồ",ỗ:"ỗ",ȯ:"ȯ",ȱ:"ȱ",ő:"ő",ṕ:"ṕ",ṗ:"ṗ",ŕ:"ŕ",ř:"ř",ṙ:"ṙ",ŗ:"ŗ",ś:"ś",ṥ:"ṥ",š:"š",ṧ:"ṧ",ŝ:"ŝ",ṡ:"ṡ",ş:"ş",ẗ:"ẗ",ť:"ť",ṫ:"ṫ",ţ:"ţ",ú:"ú",ù:"ù",ü:"ü",ǘ:"ǘ",ǜ:"ǜ",ǖ:"ǖ",ǚ:"ǚ",ũ:"ũ",ṹ:"ṹ",ū:"ū",ṻ:"ṻ",ŭ:"ŭ",ǔ:"ǔ",û:"û",ů:"ů",ű:"ű",ṽ:"ṽ",ẃ:"ẃ",ẁ:"ẁ",ẅ:"ẅ",ŵ:"ŵ",ẇ:"ẇ",ẘ:"ẘ",ẍ:"ẍ",ẋ:"ẋ",ý:"ý",ỳ:"ỳ",ÿ:"ÿ",ỹ:"ỹ",ȳ:"ȳ",ŷ:"ŷ",ẏ:"ẏ",ẙ:"ẙ",ź:"ź",ž:"ž",ẑ:"ẑ",ż:"ż",Á:"Á",À:"À",Ä:"Ä",Ǟ:"Ǟ",Ã:"Ã",Ā:"Ā",Ă:"Ă",Ắ:"Ắ",Ằ:"Ằ",Ẵ:"Ẵ",Ǎ:"Ǎ",Â:"Â",Ấ:"Ấ",Ầ:"Ầ",Ẫ:"Ẫ",Ȧ:"Ȧ",Ǡ:"Ǡ",Å:"Å",Ǻ:"Ǻ",Ḃ:"Ḃ",Ć:"Ć",Ḉ:"Ḉ",Č:"Č",Ĉ:"Ĉ",Ċ:"Ċ",Ç:"Ç",Ď:"Ď",Ḋ:"Ḋ",Ḑ:"Ḑ",É:"É",È:"È",Ë:"Ë",Ẽ:"Ẽ",Ē:"Ē",Ḗ:"Ḗ",Ḕ:"Ḕ",Ĕ:"Ĕ",Ḝ:"Ḝ",Ě:"Ě",Ê:"Ê",Ế:"Ế",Ề:"Ề",Ễ:"Ễ",Ė:"Ė",Ȩ:"Ȩ",Ḟ:"Ḟ",Ǵ:"Ǵ",Ḡ:"Ḡ",Ğ:"Ğ",Ǧ:"Ǧ",Ĝ:"Ĝ",Ġ:"Ġ",Ģ:"Ģ",Ḧ:"Ḧ",Ȟ:"Ȟ",Ĥ:"Ĥ",Ḣ:"Ḣ",Ḩ:"Ḩ",Í:"Í",Ì:"Ì",Ï:"Ï",Ḯ:"Ḯ",Ĩ:"Ĩ",Ī:"Ī",Ĭ:"Ĭ",Ǐ:"Ǐ",Î:"Î",İ:"İ",Ĵ:"Ĵ",Ḱ:"Ḱ",Ǩ:"Ǩ",Ķ:"Ķ",Ĺ:"Ĺ",Ľ:"Ľ",Ļ:"Ļ",Ḿ:"Ḿ",Ṁ:"Ṁ",Ń:"Ń",Ǹ:"Ǹ",Ñ:"Ñ",Ň:"Ň",Ṅ:"Ṅ",Ņ:"Ņ",Ó:"Ó",Ò:"Ò",Ö:"Ö",Ȫ:"Ȫ",Õ:"Õ",Ṍ:"Ṍ",Ṏ:"Ṏ",Ȭ:"Ȭ",Ō:"Ō",Ṓ:"Ṓ",Ṑ:"Ṑ",Ŏ:"Ŏ",Ǒ:"Ǒ",Ô:"Ô",Ố:"Ố",Ồ:"Ồ",Ỗ:"Ỗ",Ȯ:"Ȯ",Ȱ:"Ȱ",Ő:"Ő",Ṕ:"Ṕ",Ṗ:"Ṗ",Ŕ:"Ŕ",Ř:"Ř",Ṙ:"Ṙ",Ŗ:"Ŗ",Ś:"Ś",Ṥ:"Ṥ",Š:"Š",Ṧ:"Ṧ",Ŝ:"Ŝ",Ṡ:"Ṡ",Ş:"Ş",Ť:"Ť",Ṫ:"Ṫ",Ţ:"Ţ",Ú:"Ú",Ù:"Ù",Ü:"Ü",Ǘ:"Ǘ",Ǜ:"Ǜ",Ǖ:"Ǖ",Ǚ:"Ǚ",Ũ:"Ũ",Ṹ:"Ṹ",Ū:"Ū",Ṻ:"Ṻ",Ŭ:"Ŭ",Ǔ:"Ǔ",Û:"Û",Ů:"Ů",Ű:"Ű",Ṽ:"Ṽ",Ẃ:"Ẃ",Ẁ:"Ẁ",Ẅ:"Ẅ",Ŵ:"Ŵ",Ẇ:"Ẇ",Ẍ:"Ẍ",Ẋ:"Ẋ",Ý:"Ý",Ỳ:"Ỳ",Ÿ:"Ÿ",Ỹ:"Ỹ",Ȳ:"Ȳ",Ŷ:"Ŷ",Ẏ:"Ẏ",Ź:"Ź",Ž:"Ž",Ẑ:"Ẑ",Ż:"Ż",ά:"ά",ὰ:"ὰ",ᾱ:"ᾱ",ᾰ:"ᾰ",έ:"έ",ὲ:"ὲ",ή:"ή",ὴ:"ὴ",ί:"ί",ὶ:"ὶ",ϊ:"ϊ",ΐ:"ΐ",ῒ:"ῒ",ῑ:"ῑ",ῐ:"ῐ",ό:"ό",ὸ:"ὸ",ύ:"ύ",ὺ:"ὺ",ϋ:"ϋ",ΰ:"ΰ",ῢ:"ῢ",ῡ:"ῡ",ῠ:"ῠ",ώ:"ώ",ὼ:"ὼ",Ύ:"Ύ",Ὺ:"Ὺ",Ϋ:"Ϋ",Ῡ:"Ῡ",Ῠ:"Ῠ",Ώ:"Ώ",Ὼ:"Ὼ"};class ns{constructor(s,o){this.mode=void 0,this.gullet=void 0,this.settings=void 0,this.leftrightDepth=void 0,this.nextToken=void 0,this.mode="math",this.gullet=new rd(s,o,this.mode),this.settings=o,this.leftrightDepth=0,this.nextToken=null}expect(s,o){if(o===void 0&&(o=!0),this.fetch().text!==s)throw new i("Expected '"+s+"', got '"+this.fetch().text+"'",this.fetch());o&&this.consume()}consume(){this.nextToken=null}fetch(){return this.nextToken==null&&(this.nextToken=this.gullet.expandNextToken()),this.nextToken}switchMode(s){this.mode=s,this.gullet.switchMode(s)}parse(){this.settings.globalGroup||this.gullet.beginGroup(),this.settings.colorIsTextColor&&this.gullet.macros.set("\\color","\\textcolor");try{const s=this.parseExpression(!1);return this.expect("EOF"),this.settings.globalGroup||this.gullet.endGroup(),s}finally{this.gullet.endGroups()}}subparse(s){const o=this.nextToken;this.consume(),this.gullet.pushToken(new It("}")),this.gullet.pushTokens(s);const f=this.parseExpression(!1);return this.expect("}"),this.nextToken=o,f}parseExpression(s,o){const f=[];for(;;){this.mode==="math"&&this.consumeSpaces();const d=this.fetch();if(ns.endOfExpression.has(d.text)||o&&d.text===o||s&&fr[d.text]&&fr[d.text].infix)break;const v=this.parseAtom(o);if(v){if(v.type==="internal")continue}else break;f.push(v)}return this.mode==="text"&&this.formLigatures(f),this.handleInfixNodes(f)}handleInfixNodes(s){let o=-1,f;for(let d=0;d<s.length;d++){const v=s[d];if(v.type==="infix"){if(o!==-1)throw new i("only one infix operator per group",v.token);o=d,f=v.replaceWith}}if(o!==-1&&f){let d,v;const w=s.slice(0,o),T=s.slice(o+1);w.length===1&&w[0].type==="ordgroup"?d=w[0]:d={type:"ordgroup",mode:this.mode,body:w},T.length===1&&T[0].type==="ordgroup"?v=T[0]:v={type:"ordgroup",mode:this.mode,body:T};let z;return f==="\\\\abovefrac"?z=this.callFunction(f,[d,s[o],v],[]):z=this.callFunction(f,[d,v],[]),[z]}else return s}handleSupSubscript(s){const o=this.fetch(),f=o.text;this.consume(),this.consumeSpaces();let d;do{var v;d=this.parseGroup(s)}while(((v=d)==null?void 0:v.type)==="internal");if(!d)throw new i("Expected group after '"+f+"'",o);return d}formatUnsupportedCmd(s){const o=[];for(let v=0;v<s.length;v++)o.push({type:"textord",mode:"text",text:s[v]});const f={type:"text",mode:this.mode,body:o};return{type:"color",mode:this.mode,color:this.settings.errorColor,body:[f]}}parseAtom(s){const o=this.parseGroup("atom",s);if(o?.type==="internal"||this.mode==="text")return o;let f,d;for(;;){this.consumeSpaces();const v=this.fetch();if(v.text==="\\limits"||v.text==="\\nolimits"){if(o&&o.type==="op"){const w=v.text==="\\limits";o.limits=w,o.alwaysHandleSupSub=!0}else if(o&&o.type==="operatorname")o.alwaysHandleSupSub&&(o.limits=v.text==="\\limits");else throw new i("Limit controls must follow a math operator",v);this.consume()}else if(v.text==="^"){if(f)throw new i("Double superscript",v);f=this.handleSupSubscript("superscript")}else if(v.text==="_"){if(d)throw new i("Double subscript",v);d=this.handleSupSubscript("subscript")}else if(v.text==="'"){if(f)throw new i("Double superscript",v);const w={type:"textord",mode:this.mode,text:"\\prime"},T=[w];for(this.consume();this.fetch().text==="'";)T.push(w),this.consume();this.fetch().text==="^"&&T.push(this.handleSupSubscript("superscript")),f={type:"ordgroup",mode:this.mode,body:T}}else if(ts[v.text]){const w=o2.test(v.text),T=[];for(T.push(new It(ts[v.text])),this.consume();;){const q=this.fetch().text;if(!ts[q]||o2.test(q)!==w)break;T.unshift(new It(ts[q])),this.consume()}const z=this.subparse(T);w?d={type:"ordgroup",mode:"math",body:z}:f={type:"ordgroup",mode:"math",body:z}}else break}return f||d?{type:"supsub",mode:this.mode,base:o,sup:f,sub:d}:o}parseFunction(s,o){const f=this.fetch(),d=f.text,v=fr[d];if(!v)return null;if(this.consume(),o&&o!=="atom"&&!v.allowedInArgument)throw new i("Got function '"+d+"' with no arguments"+(o?" as "+o:""),f);if(this.mode==="text"&&!v.allowedInText)throw new i("Can't use function '"+d+"' in text mode",f);if(this.mode==="math"&&v.allowedInMath===!1)throw new i("Can't use function '"+d+"' in math mode",f);const{args:w,optArgs:T}=this.parseArguments(d,v);return this.callFunction(d,w,T,f,s)}callFunction(s,o,f,d,v){const w={funcName:s,parser:this,token:d,breakOnTokenText:v},T=fr[s];if(T&&T.handler)return T.handler(w,o,f);throw new i("No function handler for "+s)}parseArguments(s,o){const f=o.numArgs+o.numOptionalArgs;if(f===0)return{args:[],optArgs:[]};const d=[],v=[];for(let w=0;w<f;w++){let T=o.argTypes&&o.argTypes[w];const z=w<o.numOptionalArgs;("primitive"in o&&o.primitive&&T==null||o.type==="sqrt"&&w===1&&v[0]==null)&&(T="primitive");const q=this.parseGroupOfType("argument to '"+s+"'",T,z);if(z)v.push(q);else if(q!=null)d.push(q);else throw new i("Null argument, please report this as a bug")}return{args:d,optArgs:v}}parseGroupOfType(s,o,f){switch(o){case"color":return this.parseColorGroup(f);case"size":return this.parseSizeGroup(f);case"url":return this.parseUrlGroup(f);case"math":case"text":return this.parseArgumentGroup(f,o);case"hbox":{const d=this.parseArgumentGroup(f,"text");return d!=null?{type:"styling",mode:d.mode,body:[d],style:"text",resetFont:!0}:null}case"raw":{const d=this.parseStringGroup("raw",f);return d!=null?{type:"raw",mode:"text",string:d.text}:null}case"primitive":{if(f)throw new i("A primitive argument cannot be optional");const d=this.parseGroup(s);if(d==null)throw new i("Expected group as "+s,this.fetch());return d}case"original":case null:case void 0:return this.parseArgumentGroup(f);default:throw new i("Unknown group type as "+s,this.fetch())}}consumeSpaces(){for(;this.fetch().text===" ";)this.consume()}parseStringGroup(s,o){const f=this.gullet.scanArgument(o);if(f==null)return null;let d="",v;for(;(v=this.fetch()).text!=="EOF";)d+=v.text,this.consume();return this.consume(),f.text=d,f}parseRegexGroup(s,o){const f=this.fetch();let d=f,v="",w;for(;(w=this.fetch()).text!=="EOF"&&s.test(v+w.text);)d=w,v+=d.text,this.consume();if(v==="")throw new i("Invalid "+o+": '"+f.text+"'",f);return f.range(d,v)}parseColorGroup(s){const o=this.parseStringGroup("color",s);if(o==null)return null;const f=/^(#[a-f0-9]{3,4}|#[a-f0-9]{6}|#[a-f0-9]{8}|[a-f0-9]{6}|[a-z]+)$/i.exec(o.text);if(!f)throw new i("Invalid color: '"+o.text+"'",o);let d=f[0];return/^[0-9a-f]{6}$/i.test(d)&&(d="#"+d),{type:"color-token",mode:this.mode,color:d}}parseSizeGroup(s){let o,f=!1;if(this.gullet.consumeSpaces(),!s&&this.gullet.future().text!=="{"?o=this.parseRegexGroup(/^[-+]? *(?:$|\d+|\d+\.\d*|\.\d*) *[a-z]{0,2} *$/,"size"):o=this.parseStringGroup("size",s),!o)return null;!s&&o.text.length===0&&(o.text="0pt",f=!0);const d=/([-+]?) *(\d+(?:\.\d*)?|\.\d+) *([a-z]{2})/.exec(o.text);if(!d)throw new i("Invalid size: '"+o.text+"'",o);const v={number:+(d[1]+d[2]),unit:d[3]};if(!ke(v))throw new i("Invalid unit: '"+v.unit+"'",o);return{type:"size",mode:this.mode,value:v,isBlank:f}}parseUrlGroup(s){this.gullet.lexer.setCatcode("%",13),this.gullet.lexer.setCatcode("~",12);const o=this.parseStringGroup("url",s);if(this.gullet.lexer.setCatcode("%",14),this.gullet.lexer.setCatcode("~",13),o==null)return null;const f=o.text.replace(/\\([#$%&~_^{}])/g,"$1");return{type:"url",mode:this.mode,url:f}}parseArgumentGroup(s,o){const f=this.gullet.scanArgument(s);if(f==null)return null;const d=this.mode;o&&this.switchMode(o),this.gullet.beginGroup();const v=this.parseExpression(!1,"EOF");this.expect("EOF"),this.gullet.endGroup();const w={type:"ordgroup",mode:this.mode,loc:f.loc,body:v};return o&&this.switchMode(d),w}parseGroup(s,o){const f=this.fetch(),d=f.text;let v;if(d==="{"||d==="\\begingroup"){this.consume();const w=d==="{"?"}":"\\endgroup";this.gullet.beginGroup();const T=this.parseExpression(!1,w),z=this.fetch();this.expect(w),this.gullet.endGroup(),v={type:"ordgroup",mode:this.mode,loc:Bt.range(f,z),body:T,semisimple:d==="\\begingroup"||void 0}}else if(v=this.parseFunction(o,s)||this.parseSymbol(),v==null&&d[0]==="\\"&&!u2.hasOwnProperty(d)){if(this.settings.throwOnError)throw new i("Undefined control sequence: "+d,f);v=this.formatUnsupportedCmd(d),this.consume()}return v}formLigatures(s){let o=s.length-1;for(let f=0;f<o;++f){const d=s[f];if(d.type!=="textord")continue;const v=d.text,w=s[f+1];if(!(!w||w.type!=="textord")){if(v==="-"&&w.text==="-"){const T=s[f+2];f+1<o&&T&&T.type==="textord"&&T.text==="-"?(s.splice(f,3,{type:"textord",mode:"text",loc:Bt.range(d,T),text:"---"}),o-=2):(s.splice(f,2,{type:"textord",mode:"text",loc:Bt.range(d,w),text:"--"}),o-=1)}(v==="'"||v==="`")&&w.text===v&&(s.splice(f,2,{type:"textord",mode:"text",loc:Bt.range(d,w),text:v+v}),o-=1)}}}parseSymbol(){const s=this.fetch();let o=s.text;if(/^\\verb[^a-zA-Z]/.test(o)){this.consume();let v=o.slice(5);const w=v.charAt(0)==="*";if(w&&(v=v.slice(1)),v.length<2||v.charAt(0)!==v.slice(-1))throw new i(`\\verb assertion failed --
                    please report what input caused this bug`);return v=v.slice(1,-1),{type:"verb",mode:"text",body:v,star:w}}l2.hasOwnProperty(o[0])&&!I0[this.mode][o[0]]&&(this.settings.strict&&this.mode==="math"&&this.settings.reportNonstrict("unicodeTextInMathMode",'Accented Unicode text character "'+o[0]+'" used in math mode',s),o=l2[o[0]]+o.slice(1));const f=J6.exec(o);f&&(o=o.substring(0,f.index),o==="i"?o="ı":o==="j"&&(o="ȷ"));let d;if(I0[this.mode][o]){this.settings.strict&&this.mode==="math"&&Lu.includes(o)&&this.settings.reportNonstrict("unicodeTextInMathMode",'Latin-1/Unicode text character "'+o[0]+'" used in math mode',s);const v=I0[this.mode][o].group,w=Bt.range(s);let T;_6(v)?T={type:"atom",mode:this.mode,family:v,loc:w,text:o}:T={type:v,mode:this.mode,loc:w,text:o},d=T}else if(o.charCodeAt(0)>=128)this.settings.strict&&(gt(o.charCodeAt(0))?this.mode==="math"&&this.settings.reportNonstrict("unicodeTextInMathMode",'Unicode text character "'+o[0]+'" used in math mode',s):this.settings.reportNonstrict("unknownSymbol",'Unrecognized Unicode character "'+o[0]+'"'+(" ("+o.charCodeAt(0)+")"),s)),d={type:"textord",mode:"text",loc:Bt.range(s),text:o};else return null;if(this.consume(),f)for(let v=0;v<f[0].length;v++){const w=f[0][v];if(!x1[w])throw new i("Unknown accent ' "+w+"'",s);const T=x1[w][this.mode]||x1[w].text;if(!T)throw new i("Accent "+w+" unsupported in "+this.mode+" mode",s);d={type:"accent",mode:this.mode,loc:Bt.range(s),label:T,isStretchy:!1,isShifty:!0,base:d}}return d}}ns.endOfExpression=new Set(["}","\\endgroup","\\end","\\right","&"]);var y1=function(u,s){if(!(typeof u=="string"||u instanceof String))throw new TypeError("KaTeX can only parse string typed expression");const o=new ns(u,s);delete o.gullet.macros.current["\\df@tag"];let f=o.parse();if(delete o.gullet.macros.current["\\current@color"],delete o.gullet.macros.current["\\color"],o.gullet.macros.get("\\df@tag")){if(!s.displayMode)throw new i("\\tag works only in display equations");f=[{type:"tag",mode:"text",body:f,tag:o.subparse([new It("\\df@tag")])}]}return f};let c2=function(u,s,o){s.textContent="";const f=v1(u,o).toNode();s.appendChild(f)};typeof document<"u"&&document.compatMode!=="CSS1Compat"&&(typeof console<"u"&&console.warn("Warning: KaTeX doesn't work in quirks mode. Make sure your website has a suitable doctype."),c2=function(){throw new i("KaTeX doesn't work in quirks mode.")});const ad=function(u,s){return v1(u,s).toMarkup()},id=function(u,s){const o=new K(s);return y1(u,o)},h2=function(u,s,o){if(o.throwOnError||!(u instanceof i))throw u;const f=me(["katex-error"],[new w0(s)]);return f.setAttribute("title",u.toString()),f.setAttribute("style","color:"+o.errorColor),f},v1=function(u,s){const o=new K(s);try{const f=y1(u,o);return d6(f,u,o)}catch(f){return h2(f,u,o)}};var sd={version:"0.16.47",render:c2,renderToString:ad,ParseError:i,SETTINGS_SCHEMA:F,__parse:id,__renderToDomTree:v1,__renderToHTMLTree:function(u,s){const o=new K(s);try{const f=y1(u,o);return p6(f,u,o)}catch(f){return h2(f,u,o)}},__setFontMetrics:Km,__defineSymbol:g,__defineFunction:Ae,__defineMacro:M,__domTree:{Span:ot,Anchor:Nt,SymbolNode:w0,SvgNode:Zt,PathNode:on,LineNode:qu}},ud=sd;return r=r.default,r})()})})(Ts)),Ts.exports}var L4;function og(){return L4||(L4=1,(function(e){function t(r){return r.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#039;")}function n(r,a){const i=n.mergeDelimiters(a&&a.delimiters),l=a&&a.outerSpace||!1,c=a&&a.katexOptions||{};c.throwOnError=c.throwOnError||!1,c.macros=c.macros||a&&a.macros,n.katex||(a&&typeof a.engine=="object"?n.katex=a.engine:n.katex=ug());for(const h of i.inline)l&&"outerSpace"in h&&(h.outerSpace=!0),r.inline.ruler.before("escape",h.name,n.inline(h)),r.renderer.rules[h.name]=(m,p)=>h.tmpl.replace(/\$1/,n.render(m[p].content,!!h.displayMode,c));for(const h of i.block)r.block.ruler.before("fence",h.name,n.block(h)),r.renderer.rules[h.name]=(m,p)=>h.tmpl.replace(/\$2/,t(m[p].info)).replace(/\$1/,n.render(m[p].content,!0,c))}n.mergeDelimiters=function(r){const a=Array.isArray(r)?r:typeof r=="string"?[r]:["dollars"],i={inline:[],block:[]};for(const l of a)l in n.rules&&(i.inline.push(...n.rules[l].inline),i.block.push(...n.rules[l].block));return i},n.inline=r=>function(a,i){const l=a.pos,c=a.src,m=c.startsWith(r.tag,r.rex.lastIndex=l)&&(!r.pre||r.pre(c,r.outerSpace,l))&&r.rex.exec(c),p=!!m&&l<r.rex.lastIndex&&(!r.post||r.post(c,r.outerSpace,r.rex.lastIndex-1));if(p){if(!i){const $=a.push(r.name,"math",0);$.content=m[1],$.markup=r.tag}a.pos=r.rex.lastIndex}return p},n.block=r=>function(i,l,c,h){const m=i.bMarks[l]+i.tShift[l],p=i.src,_=p.startsWith(r.tag,r.rex.lastIndex=m)&&(!r.pre||r.pre(p,!1,m))&&r.rex.exec(p),A=!!_&&m<r.rex.lastIndex&&(!r.post||r.post(p,!1,r.rex.lastIndex-1));if(A&&!h){const C=r.rex.lastIndex-1;let F;for(F=l;F<c&&!(C>=i.bMarks[F]+i.tShift[F]&&C<=i.eMarks[F]);F++);const H=i.lineMax,G=i.parentType;i.lineMax=F,i.parentType="math",G==="blockquote"&&(_[1]=_[1].replace(/(\n*?^(?:\s*>)+)/gm,""));let U=i.push(r.name,"math",0);U.block=!0,U.tag=r.tag,U.markup="",U.content=_[1],U.info=_[_.length-1],U.map=[l,F+1],i.parentType=G,i.lineMax=H,i.line=F+1}return A},n.render=function(r,a,i){i.displayMode=a;let l;try{l=n.katex.renderToString(r,i)}catch(c){l=t(`${r}:${c.message}`)}return l},n.use=function(r){return n.katex=r,n},n.inlineRuleNames=["math_inline","math_inline_double"],n.blockRuleNames=["math_block","math_block_eqno"],n.$_pre=(r,a,i)=>{const l=i>0?r[i-1].charCodeAt(0):!1;return a?!l||l===32:!l||l!==92&&(l<48||l>57)},n.$_post=(r,a,i)=>{const l=r[i+1]&&r[i+1].charCodeAt(0);return a?!l||l===32||l===46||l===44||l===59:!l||l<48||l>57},n.rules={brackets:{inline:[{name:"math_inline",rex:/\\\((.+?)\\\)/gy,tmpl:"<eq>$1</eq>",tag:"\\("}],block:[{name:"math_block_eqno",rex:/\\\[(((?!\\\]|\\\[)[\s\S])+?)\\\]\s*?\(([^)$\r\n]+?)\)/gmy,tmpl:'<section class="eqno"><eqn>$1</eqn><span>($2)</span></section>',tag:"\\["},{name:"math_block",rex:/\\\[([\s\S]+?)\\\]/gmy,tmpl:"<section><eqn>$1</eqn></section>",tag:"\\["}]},doxygen:{inline:[{name:"math_inline",rex:/\\f\$(.+?)\\f\$/gy,tmpl:"<eq>$1</eq>",tag:"\\f$"}],block:[{name:"math_block_eqno",rex:/\\f\[([^]+?)\\f\]\s*?\(([^)\s]+?)\)/gmy,tmpl:'<section class="eqno"><eqn>$1</eqn><span>($2)</span></section>',tag:"\\f["},{name:"math_block",rex:/\\f\[([^]+?)\\f\]/gmy,tmpl:"<section><eqn>$1</eqn></section>",tag:"\\f["}]},gitlab:{inline:[{name:"math_inline",rex:/\$`(.+?)`\$/gy,tmpl:"<eq>$1</eq>",tag:"$`"}],block:[{name:"math_block_eqno",rex:/`{3}math\s*([^`]+?)\s*?`{3}\s*\(([^)\r\n]+?)\)/gm,tmpl:'<section class="eqno"><eqn>$1</eqn><span>($2)</span></section>',tag:"```math"},{name:"math_block",rex:/`{3}math\s*([^`]*?)\s*`{3}/gm,tmpl:"<section><eqn>$1</eqn></section>",tag:"```math"}]},julia:{inline:[{name:"math_inline",rex:/`{2}([^`]+?)`{2}/gy,tmpl:"<eq>$1</eq>",tag:"``"},{name:"math_inline",rex:/\$((?:\S?)|(?:\S.*?\S))\$/gy,tmpl:"<eq>$1</eq>",tag:"$",spaceEnclosed:!1,pre:n.$_pre,post:n.$_post}],block:[{name:"math_block_eqno",rex:/`{3}math\s+?([^`]+?)\s+?`{3}\s*?\(([^)$\r\n]+?)\)/gmy,tmpl:'<section class="eqno"><eqn>$1</eqn><span>($2)</span></section>',tag:"```math"},{name:"math_block",rex:/`{3}math\s+?([^`]+?)\s+?`{3}/gmy,tmpl:"<section><eqn>$1</eqn></section>",tag:"```math"}]},kramdown:{inline:[{name:"math_inline",rex:/\${2}(.+?)\${2}/gy,tmpl:"<eq>$1</eq>",tag:"$$"}],block:[{name:"math_block_eqno",rex:/\${2}([^$]+?)\${2}\s*?\(([^)\s]+?)\)/gmy,tmpl:'<section class="eqno"><eqn>$1</eqn><span>($2)</span></section>',tag:"$$"},{name:"math_block",rex:/\${2}([^$]+?)\${2}/gmy,tmpl:"<section><eqn>$1</eqn></section>",tag:"$$"}]},beg_end:{inline:[],block:[{name:"math_block",rex:/(\\(?:begin)\{([a-z]+)\}[\s\S]+?\\(?:end)\{\2\})/gmy,tmpl:"<section><eqn>$1</eqn></section>",tag:"\\"}]},dollars:{inline:[{name:"math_inline_double",rex:/\${2}([^$]*?[^\\])\${2}/gy,tmpl:"<section><eqn>$1</eqn></section>",tag:"$$",displayMode:!0,pre:n.$_pre,post:n.$_post},{name:"math_inline",rex:/\$((?:[^\s\\])|(?:\S.*?[^\s\\]))\$/gy,tmpl:"<eq>$1</eq>",tag:"$",outerSpace:!1,pre:n.$_pre,post:n.$_post}],block:[{name:"math_block_eqno",rex:/\${2}([^$]*?[^\\])\${2}\s*?\(([^)\s]+?)\)/gmy,tmpl:'<section class="eqno"><eqn>$1</eqn><span>($2)</span></section>',tag:"$$"},{name:"math_block",rex:/\${2}([^$]*?[^\\])\${2}/gmy,tmpl:"<section><eqn>$1</eqn></section>",tag:"$$"}]}},e.exports&&(e.exports=n)})(X1)),X1.exports}var lg=og();const cg=ig(lg);class pe extends Error{constructor(t,n){var r="KaTeX parse error: "+t,a,i,l=n&&n.loc;if(l&&l.start<=l.end){var c=l.lexer.input;a=l.start,i=l.end,a===c.length?r+=" at end of input: ":r+=" at position "+(a+1)+": ";var h=c.slice(a,i).replace(/[^]/g,"$&̲"),m;a>15?m="…"+c.slice(a-15,a):m=c.slice(0,a);var p;i+15<c.length?p=c.slice(i,i+15)+"…":p=c.slice(i),r+=m+h+p}super(r),this.name="ParseError",this.position=void 0,this.length=void 0,this.rawMessage=void 0,Object.setPrototypeOf(this,pe.prototype),this.position=a,a!=null&&i!=null&&(this.length=i-a),this.rawMessage=t}}var hg=/([A-Z])/g,fg=e=>e.replace(hg,"-$1").toLowerCase(),mg={"&":"&amp;",">":"&gt;","<":"&lt;",'"':"&quot;","'":"&#x27;"},dg=/[&><"']/g,pt=e=>String(e).replace(dg,t=>mg[t]),Cs=e=>e.type==="ordgroup"||e.type==="color"?e.body.length===1?Cs(e.body[0]):e:e.type==="font"?Cs(e.body):e,pg=new Set(["mathord","textord","atom"]),sr=e=>pg.has(Cs(e).type),bg=e=>{var t=/^[\x00-\x20]*([^\\/#?]*?)(:|&#0*58|&#x0*3a|&colon)/i.exec(e);return t?t[2]!==":"||!/^[a-zA-Z][a-zA-Z0-9+\-.]*$/.test(t[1])?null:t[1].toLowerCase():"_relative"},Hs={displayMode:{type:"boolean",description:"Render math in display mode, which puts the math in display style (so \\int and \\sum are large, for example), and centers the math on the page on its own line.",cli:"-d, --display-mode"},output:{type:{enum:["htmlAndMathml","html","mathml"]},description:"Determines the markup language of the output.",cli:"-F, --format <type>"},leqno:{type:"boolean",description:"Render display math in leqno style (left-justified tags)."},fleqn:{type:"boolean",description:"Render display math flush left."},throwOnError:{type:"boolean",default:!0,cli:"-t, --no-throw-on-error",cliDescription:"Render errors (in the color given by --error-color) instead of throwing a ParseError exception when encountering an error."},errorColor:{type:"string",default:"#cc0000",cli:"-c, --error-color <color>",cliDescription:"A color string given in the format 'rgb' or 'rrggbb' (no #). This option determines the color of errors rendered by the -t option.",cliProcessor:e=>"#"+e},macros:{type:"object",cli:"-m, --macro <def>",cliDescription:"Define custom macro of the form '\\foo:expansion' (use multiple -m arguments for multiple macros).",cliDefault:[],cliProcessor:(e,t)=>(t.push(e),t)},minRuleThickness:{type:"number",description:"Specifies a minimum thickness, in ems, for fraction lines, `\\sqrt` top lines, `{array}` vertical lines, `\\hline`, `\\hdashline`, `\\underline`, `\\overline`, and the borders of `\\fbox`, `\\boxed`, and `\\fcolorbox`.",processor:e=>Math.max(0,e),cli:"--min-rule-thickness <size>",cliProcessor:parseFloat},colorIsTextColor:{type:"boolean",description:"Makes \\color behave like LaTeX's 2-argument \\textcolor, instead of LaTeX's one-argument \\color mode change.",cli:"-b, --color-is-text-color"},strict:{type:[{enum:["warn","ignore","error"]},"boolean","function"],description:"Turn on strict / LaTeX faithfulness mode, which throws an error if the input uses features that are not supported by LaTeX.",cli:"-S, --strict",cliDefault:!1},trust:{type:["boolean","function"],description:"Trust the input, enabling all HTML features such as \\url.",cli:"-T, --trust"},maxSize:{type:"number",default:1/0,description:"If non-zero, all user-specified sizes, e.g. in \\rule{500em}{500em}, will be capped to maxSize ems. Otherwise, elements and spaces can be arbitrarily large",processor:e=>Math.max(0,e),cli:"-s, --max-size <n>",cliProcessor:parseInt},maxExpand:{type:"number",default:1e3,description:"Limit the number of macro expansions to the specified number, to prevent e.g. infinite macro loops. If set to Infinity, the macro expander will try to fully expand as in LaTeX.",processor:e=>Math.max(0,e),cli:"-e, --max-expand <n>",cliProcessor:e=>e==="Infinity"?1/0:parseInt(e)},globalGroup:{type:"boolean",cli:!1}};function gg(e){if(typeof e!="string")return e.enum[0];switch(e){case"boolean":return!1;case"string":return"";case"number":return 0;case"object":return{};default:throw new Error("Unexpected schema type; settings must declare an explicit default.")}}function $g(e){if(e.default!==void 0)return e.default;var t=Array.isArray(e.type)?e.type[0]:e.type;return gg(t)}function xg(e,t,n,r){var a=n[t];e[t]=a!==void 0?r.processor?r.processor(a):a:$g(r)}class _l{constructor(t){t===void 0&&(t={}),this.displayMode=void 0,this.output=void 0,this.leqno=void 0,this.fleqn=void 0,this.throwOnError=void 0,this.errorColor=void 0,this.macros=void 0,this.minRuleThickness=void 0,this.colorIsTextColor=void 0,this.strict=void 0,this.trust=void 0,this.maxSize=void 0,this.maxExpand=void 0,this.globalGroup=void 0,t=t||{};for(var n of Object.keys(Hs)){var r=Hs[n];r&&xg(this,n,t,r)}}reportNonstrict(t,n,r){var a=this.strict;if(typeof a=="function"&&(a=a(t,n,r)),!(!a||a==="ignore")){if(a===!0||a==="error")throw new pe("LaTeX-incompatible input and strict mode is set to 'error': "+(n+" ["+t+"]"),r);a==="warn"?typeof console<"u"&&console.warn("LaTeX-incompatible input and strict mode is set to 'warn': "+(n+" ["+t+"]")):typeof console<"u"&&console.warn("LaTeX-incompatible input and strict mode is set to "+("unrecognized '"+a+"': "+n+" ["+t+"]"))}}useStrictBehavior(t,n,r){var a=this.strict;if(typeof a=="function")try{a=a(t,n,r)}catch{a="error"}return!a||a==="ignore"?!1:a===!0||a==="error"?!0:a==="warn"?(typeof console<"u"&&console.warn("LaTeX-incompatible input and strict mode is set to 'warn': "+(n+" ["+t+"]")),!1):(typeof console<"u"&&console.warn("LaTeX-incompatible input and strict mode is set to "+("unrecognized '"+a+"': "+n+" ["+t+"]")),!1)}isTrusted(t){if("url"in t&&t.url&&!t.protocol){var n=bg(t.url);if(n==null)return!1;t.protocol=n}var r=typeof this.trust=="function"?this.trust(t):this.trust;return!!r}}class pr{constructor(t,n,r){this.id=void 0,this.size=void 0,this.cramped=void 0,this.id=t,this.size=n,this.cramped=r}sup(){return An[yg[this.id]]}sub(){return An[vg[this.id]]}fracNum(){return An[_g[this.id]]}fracDen(){return An[wg[this.id]]}cramp(){return An[kg[this.id]]}text(){return An[Sg[this.id]]}isTight(){return this.size>=2}}var wl=0,js=1,ba=2,rr=3,yi=4,rn=5,_a=6,Dt=7,An=[new pr(wl,0,!1),new pr(js,0,!0),new pr(ba,1,!1),new pr(rr,1,!0),new pr(yi,2,!1),new pr(rn,2,!0),new pr(_a,3,!1),new pr(Dt,3,!0)],yg=[yi,rn,yi,rn,_a,Dt,_a,Dt],vg=[rn,rn,rn,rn,Dt,Dt,Dt,Dt],_g=[ba,rr,yi,rn,_a,Dt,_a,Dt],wg=[rr,rr,rn,rn,Dt,Dt,Dt,Dt],kg=[js,js,rr,rr,rn,rn,Dt,Dt],Sg=[wl,js,ba,rr,ba,rr,ba,rr],Ve={DISPLAY:An[wl],TEXT:An[ba],SCRIPT:An[yi],SCRIPTSCRIPT:An[_a]},zo=[{name:"latin",blocks:[[256,591],[768,879]]},{name:"cyrillic",blocks:[[1024,1279]]},{name:"armenian",blocks:[[1328,1423]]},{name:"brahmic",blocks:[[2304,4255]]},{name:"georgian",blocks:[[4256,4351]]},{name:"cjk",blocks:[[12288,12543],[19968,40879],[65280,65376]]},{name:"hangul",blocks:[[44032,55215]]}];function Ag(e){for(var t=0;t<zo.length;t++)for(var n=zo[t],r=0;r<n.blocks.length;r++){var a=n.blocks[r];if(e>=a[0]&&e<=a[1])return n.name}return null}var Ds=[];zo.forEach(e=>e.blocks.forEach(t=>Ds.push(...t)));function P3(e){for(var t=0;t<Ds.length;t+=2)if(e>=Ds[t]&&e<=Ds[t+1])return!0;return!1}var tt=e=>e+" "+e,oa=80,Tg=function(t,n){return"M95,"+(622+t+n)+`
c-2.7,0,-7.17,-2.7,-13.5,-8c-5.8,-5.3,-9.5,-10,-9.5,-14
c0,-2,0.3,-3.3,1,-4c1.3,-2.7,23.83,-20.7,67.5,-54
c44.2,-33.3,65.8,-50.3,66.5,-51c1.3,-1.3,3,-2,5,-2c4.7,0,8.7,3.3,12,10
s173,378,173,378c0.7,0,35.3,-71,104,-213c68.7,-142,137.5,-285,206.5,-429
c69,-144,104.5,-217.7,106.5,-221
l`+t/2.075+" -"+t+`
c5.3,-9.3,12,-14,20,-14
H400000v`+(40+t)+`H845.2724
s-225.272,467,-225.272,467s-235,486,-235,486c-2.7,4.7,-9,7,-19,7
c-6,0,-10,-1,-12,-3s-194,-422,-194,-422s-65,47,-65,47z
M`+(834+t)+" "+n+"h400000v"+(40+t)+"h-400000z"},Cg=function(t,n){return"M263,"+(601+t+n)+`c0.7,0,18,39.7,52,119
c34,79.3,68.167,158.7,102.5,238c34.3,79.3,51.8,119.3,52.5,120
c340,-704.7,510.7,-1060.3,512,-1067
l`+t/2.084+" -"+t+`
c4.7,-7.3,11,-11,19,-11
H40000v`+(40+t)+`H1012.3
s-271.3,567,-271.3,567c-38.7,80.7,-84,175,-136,283c-52,108,-89.167,185.3,-111.5,232
c-22.3,46.7,-33.8,70.3,-34.5,71c-4.7,4.7,-12.3,7,-23,7s-12,-1,-12,-1
s-109,-253,-109,-253c-72.7,-168,-109.3,-252,-110,-252c-10.7,8,-22,16.7,-34,26
c-22,17.3,-33.3,26,-34,26s-26,-26,-26,-26s76,-59,76,-59s76,-60,76,-60z
M`+(1001+t)+" "+n+"h400000v"+(40+t)+"h-400000z"},Dg=function(t,n){return"M983 "+(10+t+n)+`
l`+t/3.13+" -"+t+`
c4,-6.7,10,-10,18,-10 H400000v`+(40+t)+`
H1013.1s-83.4,268,-264.1,840c-180.7,572,-277,876.3,-289,913c-4.7,4.7,-12.7,7,-24,7
s-12,0,-12,0c-1.3,-3.3,-3.7,-11.7,-7,-25c-35.3,-125.3,-106.7,-373.3,-214,-744
c-10,12,-21,25,-33,39s-32,39,-32,39c-6,-5.3,-15,-14,-27,-26s25,-30,25,-30
c26.7,-32.7,52,-63,76,-91s52,-60,52,-60s208,722,208,722
c56,-175.3,126.3,-397.3,211,-666c84.7,-268.7,153.8,-488.2,207.5,-658.5
c53.7,-170.3,84.5,-266.8,92.5,-289.5z
M`+(1001+t)+" "+n+"h400000v"+(40+t)+"h-400000z"},Mg=function(t,n){return"M424,"+(2398+t+n)+`
c-1.3,-0.7,-38.5,-172,-111.5,-514c-73,-342,-109.8,-513.3,-110.5,-514
c0,-2,-10.7,14.3,-32,49c-4.7,7.3,-9.8,15.7,-15.5,25c-5.7,9.3,-9.8,16,-12.5,20
s-5,7,-5,7c-4,-3.3,-8.3,-7.7,-13,-13s-13,-13,-13,-13s76,-122,76,-122s77,-121,77,-121
s209,968,209,968c0,-2,84.7,-361.7,254,-1079c169.3,-717.3,254.7,-1077.7,256,-1081
l`+t/4.223+" -"+t+`c4,-6.7,10,-10,18,-10 H400000
v`+(40+t)+`H1014.6
s-87.3,378.7,-272.6,1166c-185.3,787.3,-279.3,1182.3,-282,1185
c-2,6,-10,9,-24,9
c-8,0,-12,-0.7,-12,-2z M`+(1001+t)+" "+n+`
h400000v`+(40+t)+"h-400000z"},zg=function(t,n){return"M473,"+(2713+t+n)+`
c339.3,-1799.3,509.3,-2700,510,-2702 l`+t/5.298+" -"+t+`
c3.3,-7.3,9.3,-11,18,-11 H400000v`+(40+t)+`H1017.7
s-90.5,478,-276.2,1466c-185.7,988,-279.5,1483,-281.5,1485c-2,6,-10,9,-24,9
c-8,0,-12,-0.7,-12,-2c0,-1.3,-5.3,-32,-16,-92c-50.7,-293.3,-119.7,-693.3,-207,-1200
c0,-1.3,-5.3,8.7,-16,30c-10.7,21.3,-21.3,42.7,-32,64s-16,33,-16,33s-26,-26,-26,-26
s76,-153,76,-153s77,-151,77,-151c0.7,0.7,35.7,202,105,604c67.3,400.7,102,602.7,104,
606zM`+(1001+t)+" "+n+"h400000v"+(40+t)+"H1017.7z"},Eg=function(t){var n=t/2;return"M400000 "+t+" H0 L"+n+" 0 l65 45 L145 "+(t-80)+" H400000z"},Ng=function(t,n,r){var a=r-54-n-t;return"M702 "+(t+n)+"H400000"+(40+t)+`
H742v`+a+`l-4 4-4 4c-.667.7 -2 1.5-4 2.5s-4.167 1.833-6.5 2.5-5.5 1-9.5 1
h-12l-28-84c-16.667-52-96.667 -294.333-240-727l-212 -643 -85 170
c-4-3.333-8.333-7.667-13 -13l-13-13l77-155 77-156c66 199.333 139 419.667
219 661 l218 661zM702 `+n+"H400000v"+(40+t)+"H742z"},Bg=function(t,n,r){n=1e3*n;var a="";switch(t){case"sqrtMain":a=Tg(n,oa);break;case"sqrtSize1":a=Cg(n,oa);break;case"sqrtSize2":a=Dg(n,oa);break;case"sqrtSize3":a=Mg(n,oa);break;case"sqrtSize4":a=zg(n,oa);break;case"sqrtTall":a=Ng(n,oa,r)}return a},qg=function(t,n){switch(t){case"⎜":return tt("M291 0 H417 V"+n+" H291z");case"∣":return tt("M145 0 H188 V"+n+" H145z");case"∥":return tt("M145 0 H188 V"+n+" H145z")+tt("M367 0 H410 V"+n+" H367z");case"⎟":return tt("M457 0 H583 V"+n+" H457z");case"⎢":return tt("M319 0 H403 V"+n+" H319z");case"⎥":return tt("M263 0 H347 V"+n+" H263z");case"⎪":return tt("M384 0 H504 V"+n+" H384z");case"⏐":return tt("M312 0 H355 V"+n+" H312z");case"‖":return tt("M257 0 H300 V"+n+" H257z")+tt("M478 0 H521 V"+n+" H478z");default:return""}},I4={doubleleftarrow:`M262 157
l10-10c34-36 62.7-77 86-123 3.3-8 5-13.3 5-16 0-5.3-6.7-8-20-8-7.3
 0-12.2.5-14.5 1.5-2.3 1-4.8 4.5-7.5 10.5-49.3 97.3-121.7 169.3-217 216-28
 14-57.3 25-88 33-6.7 2-11 3.8-13 5.5-2 1.7-3 4.2-3 7.5s1 5.8 3 7.5
c2 1.7 6.3 3.5 13 5.5 68 17.3 128.2 47.8 180.5 91.5 52.3 43.7 93.8 96.2 124.5
 157.5 9.3 8 15.3 12.3 18 13h6c12-.7 18-4 18-10 0-2-1.7-7-5-15-23.3-46-52-87
-86-123l-10-10h399738v-40H218c328 0 0 0 0 0l-10-8c-26.7-20-65.7-43-117-69 2.7
-2 6-3.7 10-5 36.7-16 72.3-37.3 107-64l10-8h399782v-40z
m8 0v40h399730v-40zm0 194v40h399730v-40z`,doublerightarrow:`M399738 392l
-10 10c-34 36-62.7 77-86 123-3.3 8-5 13.3-5 16 0 5.3 6.7 8 20 8 7.3 0 12.2-.5
 14.5-1.5 2.3-1 4.8-4.5 7.5-10.5 49.3-97.3 121.7-169.3 217-216 28-14 57.3-25 88
-33 6.7-2 11-3.8 13-5.5 2-1.7 3-4.2 3-7.5s-1-5.8-3-7.5c-2-1.7-6.3-3.5-13-5.5-68
-17.3-128.2-47.8-180.5-91.5-52.3-43.7-93.8-96.2-124.5-157.5-9.3-8-15.3-12.3-18
-13h-6c-12 .7-18 4-18 10 0 2 1.7 7 5 15 23.3 46 52 87 86 123l10 10H0v40h399782
c-328 0 0 0 0 0l10 8c26.7 20 65.7 43 117 69-2.7 2-6 3.7-10 5-36.7 16-72.3 37.3
-107 64l-10 8H0v40zM0 157v40h399730v-40zm0 194v40h399730v-40z`,leftarrow:`M400000 241H110l3-3c68.7-52.7 113.7-120
 135-202 4-14.7 6-23 6-25 0-7.3-7-11-21-11-8 0-13.2.8-15.5 2.5-2.3 1.7-4.2 5.8
-5.5 12.5-1.3 4.7-2.7 10.3-4 17-12 48.7-34.8 92-68.5 130S65.3 228.3 18 247
c-10 4-16 7.7-18 11 0 8.7 6 14.3 18 17 47.3 18.7 87.8 47 121.5 85S196 441.3 208
 490c.7 2 1.3 5 2 9s1.2 6.7 1.5 8c.3 1.3 1 3.3 2 6s2.2 4.5 3.5 5.5c1.3 1 3.3
 1.8 6 2.5s6 1 10 1c14 0 21-3.7 21-11 0-2-2-10.3-6-25-20-79.3-65-146.7-135-202
 l-3-3h399890zM100 241v40h399900v-40z`,leftbrace:`M6 548l-6-6v-35l6-11c56-104 135.3-181.3 238-232 57.3-28.7 117
-45 179-50h399577v120H403c-43.3 7-81 15-113 26-100.7 33-179.7 91-237 174-2.7
 5-6 9-10 13-.7 1-7.3 1-20 1H6z`,leftbraceunder:`M0 6l6-6h17c12.688 0 19.313.3 20 1 4 4 7.313 8.3 10 13
 35.313 51.3 80.813 93.8 136.5 127.5 55.688 33.7 117.188 55.8 184.5 66.5.688
 0 2 .3 4 1 18.688 2.7 76 4.3 172 5h399450v120H429l-6-1c-124.688-8-235-61.7
-331-161C60.687 138.7 32.312 99.3 7 54L0 41V6z`,leftgroup:`M400000 80
H435C64 80 168.3 229.4 21 260c-5.9 1.2-18 0-18 0-2 0-3-1-3-3v-38C76 61 257 0
 435 0h399565z`,leftgroupunder:`M400000 262
H435C64 262 168.3 112.6 21 82c-5.9-1.2-18 0-18 0-2 0-3 1-3 3v38c76 158 257 219
 435 219h399565z`,leftharpoon:`M0 267c.7 5.3 3 10 7 14h399993v-40H93c3.3
-3.3 10.2-9.5 20.5-18.5s17.8-15.8 22.5-20.5c50.7-52 88-110.3 112-175 4-11.3 5
-18.3 3-21-1.3-4-7.3-6-18-6-8 0-13 .7-15 2s-4.7 6.7-8 16c-42 98.7-107.3 174.7
-196 228-6.7 4.7-10.7 8-12 10-1.3 2-2 5.7-2 11zm100-26v40h399900v-40z`,leftharpoonplus:`M0 267c.7 5.3 3 10 7 14h399993v-40H93c3.3-3.3 10.2-9.5
 20.5-18.5s17.8-15.8 22.5-20.5c50.7-52 88-110.3 112-175 4-11.3 5-18.3 3-21-1.3
-4-7.3-6-18-6-8 0-13 .7-15 2s-4.7 6.7-8 16c-42 98.7-107.3 174.7-196 228-6.7 4.7
-10.7 8-12 10-1.3 2-2 5.7-2 11zm100-26v40h399900v-40zM0 435v40h400000v-40z
m0 0v40h400000v-40z`,leftharpoondown:`M7 241c-4 4-6.333 8.667-7 14 0 5.333.667 9 2 11s5.333
 5.333 12 10c90.667 54 156 130 196 228 3.333 10.667 6.333 16.333 9 17 2 .667 5
 1 9 1h5c10.667 0 16.667-2 18-6 2-2.667 1-9.667-3-21-32-87.333-82.667-157.667
-152-211l-3-3h399907v-40zM93 281 H400000 v-40L7 241z`,leftharpoondownplus:`M7 435c-4 4-6.3 8.7-7 14 0 5.3.7 9 2 11s5.3 5.3 12
 10c90.7 54 156 130 196 228 3.3 10.7 6.3 16.3 9 17 2 .7 5 1 9 1h5c10.7 0 16.7
-2 18-6 2-2.7 1-9.7-3-21-32-87.3-82.7-157.7-152-211l-3-3h399907v-40H7zm93 0
v40h399900v-40zM0 241v40h399900v-40zm0 0v40h399900v-40z`,lefthook:`M400000 281 H103s-33-11.2-61-33.5S0 197.3 0 164s14.2-61.2 42.5
-83.5C70.8 58.2 104 47 142 47 c16.7 0 25 6.7 25 20 0 12-8.7 18.7-26 20-40 3.3
-68.7 15.7-86 37-10 12-15 25.3-15 40 0 22.7 9.8 40.7 29.5 54 19.7 13.3 43.5 21
 71.5 23h399859zM103 281v-40h399897v40z`,leftlinesegment:tt("M40 281 V428 H0 V94 H40 V241 H400000 v40z"),leftbracketunder:tt("M0 0 h120 V290 H399995 v120 H0z"),leftbracketover:tt("M0 440 h120 V150 H399995 v-120 H0z"),leftmapsto:tt("M40 281 V448H0V74H40V241H400000v40z"),leftToFrom:`M0 147h400000v40H0zm0 214c68 40 115.7 95.7 143 167h22c15.3 0 23
-.3 23-1 0-1.3-5.3-13.7-16-37-18-35.3-41.3-69-70-101l-7-8h399905v-40H95l7-8
c28.7-32 52-65.7 70-101 10.7-23.3 16-35.7 16-37 0-.7-7.7-1-23-1h-22C115.7 265.3
 68 321 0 361zm0-174v-40h399900v40zm100 154v40h399900v-40z`,longequal:tt("M0 50 h400000 v40H0z m0 194h40000v40H0z"),midbrace:`M200428 334
c-100.7-8.3-195.3-44-280-108-55.3-42-101.7-93-139-153l-9-14c-2.7 4-5.7 8.7-9 14
-53.3 86.7-123.7 153-211 199-66.7 36-137.3 56.3-212 62H0V214h199568c178.3-11.7
 311.7-78.3 403-201 6-8 9.7-12 11-12 .7-.7 6.7-1 18-1s17.3.3 18 1c1.3 0 5 4 11
 12 44.7 59.3 101.3 106.3 170 141s145.3 54.3 229 60h199572v120z`,midbraceunder:`M199572 214
c100.7 8.3 195.3 44 280 108 55.3 42 101.7 93 139 153l9 14c2.7-4 5.7-8.7 9-14
 53.3-86.7 123.7-153 211-199 66.7-36 137.3-56.3 212-62h199568v120H200432c-178.3
 11.7-311.7 78.3-403 201-6 8-9.7 12-11 12-.7.7-6.7 1-18 1s-17.3-.3-18-1c-1.3 0
-5-4-11-12-44.7-59.3-101.3-106.3-170-141s-145.3-54.3-229-60H0V214z`,oiintSize1:`M512.6 71.6c272.6 0 320.3 106.8 320.3 178.2 0 70.8-47.7 177.6
-320.3 177.6S193.1 320.6 193.1 249.8c0-71.4 46.9-178.2 319.5-178.2z
m368.1 178.2c0-86.4-60.9-215.4-368.1-215.4-306.4 0-367.3 129-367.3 215.4 0 85.8
60.9 214.8 367.3 214.8 307.2 0 368.1-129 368.1-214.8z`,oiintSize2:`M757.8 100.1c384.7 0 451.1 137.6 451.1 230 0 91.3-66.4 228.8
-451.1 228.8-386.3 0-452.7-137.5-452.7-228.8 0-92.4 66.4-230 452.7-230z
m502.4 230c0-111.2-82.4-277.2-502.4-277.2s-504 166-504 277.2
c0 110 84 276 504 276s502.4-166 502.4-276z`,oiiintSize1:`M681.4 71.6c408.9 0 480.5 106.8 480.5 178.2 0 70.8-71.6 177.6
-480.5 177.6S202.1 320.6 202.1 249.8c0-71.4 70.5-178.2 479.3-178.2z
m525.8 178.2c0-86.4-86.8-215.4-525.7-215.4-437.9 0-524.7 129-524.7 215.4 0
85.8 86.8 214.8 524.7 214.8 438.9 0 525.7-129 525.7-214.8z`,oiiintSize2:`M1021.2 53c603.6 0 707.8 165.8 707.8 277.2 0 110-104.2 275.8
-707.8 275.8-606 0-710.2-165.8-710.2-275.8C311 218.8 415.2 53 1021.2 53z
m770.4 277.1c0-131.2-126.4-327.6-770.5-327.6S248.4 198.9 248.4 330.1
c0 130 128.8 326.4 772.7 326.4s770.5-196.4 770.5-326.4z`,rightarrow:`M0 241v40h399891c-47.3 35.3-84 78-110 128
-16.7 32-27.7 63.7-33 95 0 1.3-.2 2.7-.5 4-.3 1.3-.5 2.3-.5 3 0 7.3 6.7 11 20
 11 8 0 13.2-.8 15.5-2.5 2.3-1.7 4.2-5.5 5.5-11.5 2-13.3 5.7-27 11-41 14.7-44.7
 39-84.5 73-119.5s73.7-60.2 119-75.5c6-2 9-5.7 9-11s-3-9-9-11c-45.3-15.3-85
-40.5-119-75.5s-58.3-74.8-73-119.5c-4.7-14-8.3-27.3-11-40-1.3-6.7-3.2-10.8-5.5
-12.5-2.3-1.7-7.5-2.5-15.5-2.5-14 0-21 3.7-21 11 0 2 2 10.3 6 25 20.7 83.3 67
 151.7 139 205zm0 0v40h399900v-40z`,rightbrace:`M400000 542l
-6 6h-17c-12.7 0-19.3-.3-20-1-4-4-7.3-8.3-10-13-35.3-51.3-80.8-93.8-136.5-127.5
s-117.2-55.8-184.5-66.5c-.7 0-2-.3-4-1-18.7-2.7-76-4.3-172-5H0V214h399571l6 1
c124.7 8 235 61.7 331 161 31.3 33.3 59.7 72.7 85 118l7 13v35z`,rightbraceunder:`M399994 0l6 6v35l-6 11c-56 104-135.3 181.3-238 232-57.3
 28.7-117 45-179 50H-300V214h399897c43.3-7 81-15 113-26 100.7-33 179.7-91 237
-174 2.7-5 6-9 10-13 .7-1 7.3-1 20-1h17z`,rightgroup:`M0 80h399565c371 0 266.7 149.4 414 180 5.9 1.2 18 0 18 0 2 0
 3-1 3-3v-38c-76-158-257-219-435-219H0z`,rightgroupunder:`M0 262h399565c371 0 266.7-149.4 414-180 5.9-1.2 18 0 18
 0 2 0 3 1 3 3v38c-76 158-257 219-435 219H0z`,rightharpoon:`M0 241v40h399993c4.7-4.7 7-9.3 7-14 0-9.3
-3.7-15.3-11-18-92.7-56.7-159-133.7-199-231-3.3-9.3-6-14.7-8-16-2-1.3-7-2-15-2
-10.7 0-16.7 2-18 6-2 2.7-1 9.7 3 21 15.3 42 36.7 81.8 64 119.5 27.3 37.7 58
 69.2 92 94.5zm0 0v40h399900v-40z`,rightharpoonplus:`M0 241v40h399993c4.7-4.7 7-9.3 7-14 0-9.3-3.7-15.3-11
-18-92.7-56.7-159-133.7-199-231-3.3-9.3-6-14.7-8-16-2-1.3-7-2-15-2-10.7 0-16.7
 2-18 6-2 2.7-1 9.7 3 21 15.3 42 36.7 81.8 64 119.5 27.3 37.7 58 69.2 92 94.5z
m0 0v40h399900v-40z m100 194v40h399900v-40zm0 0v40h399900v-40z`,rightharpoondown:`M399747 511c0 7.3 6.7 11 20 11 8 0 13-.8 15-2.5s4.7-6.8
 8-15.5c40-94 99.3-166.3 178-217 13.3-8 20.3-12.3 21-13 5.3-3.3 8.5-5.8 9.5
-7.5 1-1.7 1.5-5.2 1.5-10.5s-2.3-10.3-7-15H0v40h399908c-34 25.3-64.7 57-92 95
-27.3 38-48.7 77.7-64 119-3.3 8.7-5 14-5 16zM0 241v40h399900v-40z`,rightharpoondownplus:`M399747 705c0 7.3 6.7 11 20 11 8 0 13-.8
 15-2.5s4.7-6.8 8-15.5c40-94 99.3-166.3 178-217 13.3-8 20.3-12.3 21-13 5.3-3.3
 8.5-5.8 9.5-7.5 1-1.7 1.5-5.2 1.5-10.5s-2.3-10.3-7-15H0v40h399908c-34 25.3
-64.7 57-92 95-27.3 38-48.7 77.7-64 119-3.3 8.7-5 14-5 16zM0 435v40h399900v-40z
m0-194v40h400000v-40zm0 0v40h400000v-40z`,righthook:`M399859 241c-764 0 0 0 0 0 40-3.3 68.7-15.7 86-37 10-12 15-25.3
 15-40 0-22.7-9.8-40.7-29.5-54-19.7-13.3-43.5-21-71.5-23-17.3-1.3-26-8-26-20 0
-13.3 8.7-20 26-20 38 0 71 11.2 99 33.5 0 0 7 5.6 21 16.7 14 11.2 21 33.5 21
 66.8s-14 61.2-42 83.5c-28 22.3-61 33.5-99 33.5L0 241z M0 281v-40h399859v40z`,rightlinesegment:tt("M399960 241 V94 h40 V428 h-40 V281 H0 v-40z"),rightbracketunder:tt("M399995 0 h-120 V290 H0 v120 H400000z"),rightbracketover:tt("M399995 440 h-120 V150 H0 v-120 H399995z"),rightToFrom:`M400000 167c-70.7-42-118-97.7-142-167h-23c-15.3 0-23 .3-23
 1 0 1.3 5.3 13.7 16 37 18 35.3 41.3 69 70 101l7 8H0v40h399905l-7 8c-28.7 32
-52 65.7-70 101-10.7 23.3-16 35.7-16 37 0 .7 7.7 1 23 1h23c24-69.3 71.3-125 142
-167z M100 147v40h399900v-40zM0 341v40h399900v-40z`,twoheadleftarrow:`M0 167c68 40
 115.7 95.7 143 167h22c15.3 0 23-.3 23-1 0-1.3-5.3-13.7-16-37-18-35.3-41.3-69
-70-101l-7-8h125l9 7c50.7 39.3 85 86 103 140h46c0-4.7-6.3-18.7-19-42-18-35.3
-40-67.3-66-96l-9-9h399716v-40H284l9-9c26-28.7 48-60.7 66-96 12.7-23.333 19
-37.333 19-42h-46c-18 54-52.3 100.7-103 140l-9 7H95l7-8c28.7-32 52-65.7 70-101
 10.7-23.333 16-35.7 16-37 0-.7-7.7-1-23-1h-22C115.7 71.3 68 127 0 167z`,twoheadrightarrow:`M400000 167
c-68-40-115.7-95.7-143-167h-22c-15.3 0-23 .3-23 1 0 1.3 5.3 13.7 16 37 18 35.3
 41.3 69 70 101l7 8h-125l-9-7c-50.7-39.3-85-86-103-140h-46c0 4.7 6.3 18.7 19 42
 18 35.3 40 67.3 66 96l9 9H0v40h399716l-9 9c-26 28.7-48 60.7-66 96-12.7 23.333
-19 37.333-19 42h46c18-54 52.3-100.7 103-140l9-7h125l-7 8c-28.7 32-52 65.7-70
 101-10.7 23.333-16 35.7-16 37 0 .7 7.7 1 23 1h22c27.3-71.3 75-127 143-167z`,tilde1:`M200 55.538c-77 0-168 73.953-177 73.953-3 0-7
-2.175-9-5.437L2 97c-1-2-2-4-2-6 0-4 2-7 5-9l20-12C116 12 171 0 207 0c86 0
 114 68 191 68 78 0 168-68 177-68 4 0 7 2 9 5l12 19c1 2.175 2 4.35 2 6.525 0
 4.35-2 7.613-5 9.788l-19 13.05c-92 63.077-116.937 75.308-183 76.128
-68.267.847-113-73.952-191-73.952z`,tilde2:`M344 55.266c-142 0-300.638 81.316-311.5 86.418
-8.01 3.762-22.5 10.91-23.5 5.562L1 120c-1-2-1-3-1-4 0-5 3-9 8-10l18.4-9C160.9
 31.9 283 0 358 0c148 0 188 122 331 122s314-97 326-97c4 0 8 2 10 7l7 21.114
c1 2.14 1 3.21 1 4.28 0 5.347-3 9.626-7 10.696l-22.3 12.622C852.6 158.372 751
 181.476 676 181.476c-149 0-189-126.21-332-126.21z`,tilde3:`M786 59C457 59 32 175.242 13 175.242c-6 0-10-3.457
-11-10.37L.15 138c-1-7 3-12 10-13l19.2-6.4C378.4 40.7 634.3 0 804.3 0c337 0
 411.8 157 746.8 157 328 0 754-112 773-112 5 0 10 3 11 9l1 14.075c1 8.066-.697
 16.595-6.697 17.492l-21.052 7.31c-367.9 98.146-609.15 122.696-778.15 122.696
 -338 0-409-156.573-744-156.573z`,tilde4:`M786 58C457 58 32 177.487 13 177.487c-6 0-10-3.345
-11-10.035L.15 143c-1-7 3-12 10-13l22-6.7C381.2 35 637.15 0 807.15 0c337 0 409
 177 744 177 328 0 754-127 773-127 5 0 10 3 11 9l1 14.794c1 7.805-3 13.38-9
 14.495l-20.7 5.574c-366.85 99.79-607.3 139.372-776.3 139.372-338 0-409
 -175.236-744-175.236z`,vec:`M377 20c0-5.333 1.833-10 5.5-14S391 0 397 0c4.667 0 8.667 1.667 12 5
3.333 2.667 6.667 9 10 19 6.667 24.667 20.333 43.667 41 57 7.333 4.667 11
10.667 11 18 0 6-1 10-3 12s-6.667 5-14 9c-28.667 14.667-53.667 35.667-75 63
-1.333 1.333-3.167 3.5-5.5 6.5s-4 4.833-5 5.5c-1 .667-2.5 1.333-4.5 2s-4.333 1
-7 1c-4.667 0-9.167-1.833-13.5-5.5S337 184 337 178c0-12.667 15.667-32.333 47-59
H213l-171-1c-8.667-6-13-12.333-13-19 0-4.667 4.333-11.333 13-20h359
c-16-25.333-24-45-24-59z`,widehat1:`M529 0h5l519 115c5 1 9 5 9 10 0 1-1 2-1 3l-4 22
c-1 5-5 9-11 9h-2L532 67 19 159h-2c-5 0-9-4-11-9l-5-22c-1-6 2-12 8-13z`,widehat2:`M1181 0h2l1171 176c6 0 10 5 10 11l-2 23c-1 6-5 10
-11 10h-1L1182 67 15 220h-1c-6 0-10-4-11-10l-2-23c-1-6 4-11 10-11z`,widehat3:`M1181 0h2l1171 236c6 0 10 5 10 11l-2 23c-1 6-5 10
-11 10h-1L1182 67 15 280h-1c-6 0-10-4-11-10l-2-23c-1-6 4-11 10-11z`,widehat4:`M1181 0h2l1171 296c6 0 10 5 10 11l-2 23c-1 6-5 10
-11 10h-1L1182 67 15 340h-1c-6 0-10-4-11-10l-2-23c-1-6 4-11 10-11z`,widecheck1:`M529,159h5l519,-115c5,-1,9,-5,9,-10c0,-1,-1,-2,-1,-3l-4,-22c-1,
-5,-5,-9,-11,-9h-2l-512,92l-513,-92h-2c-5,0,-9,4,-11,9l-5,22c-1,6,2,12,8,13z`,widecheck2:`M1181,220h2l1171,-176c6,0,10,-5,10,-11l-2,-23c-1,-6,-5,-10,
-11,-10h-1l-1168,153l-1167,-153h-1c-6,0,-10,4,-11,10l-2,23c-1,6,4,11,10,11z`,widecheck3:`M1181,280h2l1171,-236c6,0,10,-5,10,-11l-2,-23c-1,-6,-5,-10,
-11,-10h-1l-1168,213l-1167,-213h-1c-6,0,-10,4,-11,10l-2,23c-1,6,4,11,10,11z`,widecheck4:`M1181,340h2l1171,-296c6,0,10,-5,10,-11l-2,-23c-1,-6,-5,-10,
-11,-10h-1l-1168,273l-1167,-273h-1c-6,0,-10,4,-11,10l-2,23c-1,6,4,11,10,11z`,baraboveleftarrow:`M400000 620h-399890l3 -3c68.7 -52.7 113.7 -120 135 -202
c4 -14.7 6 -23 6 -25c0 -7.3 -7 -11 -21 -11c-8 0 -13.2 0.8 -15.5 2.5
c-2.3 1.7 -4.2 5.8 -5.5 12.5c-1.3 4.7 -2.7 10.3 -4 17c-12 48.7 -34.8 92 -68.5 130
s-74.2 66.3 -121.5 85c-10 4 -16 7.7 -18 11c0 8.7 6 14.3 18 17c47.3 18.7 87.8 47
121.5 85s56.5 81.3 68.5 130c0.7 2 1.3 5 2 9s1.2 6.7 1.5 8c0.3 1.3 1 3.3 2 6
s2.2 4.5 3.5 5.5c1.3 1 3.3 1.8 6 2.5s6 1 10 1c14 0 21 -3.7 21 -11
c0 -2 -2 -10.3 -6 -25c-20 -79.3 -65 -146.7 -135 -202l-3 -3h399890z
M100 620v40h399900v-40z M0 241v40h399900v-40zM0 241v40h399900v-40z`,rightarrowabovebar:`M0 241v40h399891c-47.3 35.3-84 78-110 128-16.7 32
-27.7 63.7-33 95 0 1.3-.2 2.7-.5 4-.3 1.3-.5 2.3-.5 3 0 7.3 6.7 11 20 11 8 0
13.2-.8 15.5-2.5 2.3-1.7 4.2-5.5 5.5-11.5 2-13.3 5.7-27 11-41 14.7-44.7 39
-84.5 73-119.5s73.7-60.2 119-75.5c6-2 9-5.7 9-11s-3-9-9-11c-45.3-15.3-85-40.5
-119-75.5s-58.3-74.8-73-119.5c-4.7-14-8.3-27.3-11-40-1.3-6.7-3.2-10.8-5.5
-12.5-2.3-1.7-7.5-2.5-15.5-2.5-14 0-21 3.7-21 11 0 2 2 10.3 6 25 20.7 83.3 67
151.7 139 205zm96 379h399894v40H0zm0 0h399904v40H0z`,baraboveshortleftharpoon:`M507,435c-4,4,-6.3,8.7,-7,14c0,5.3,0.7,9,2,11
c1.3,2,5.3,5.3,12,10c90.7,54,156,130,196,228c3.3,10.7,6.3,16.3,9,17
c2,0.7,5,1,9,1c0,0,5,0,5,0c10.7,0,16.7,-2,18,-6c2,-2.7,1,-9.7,-3,-21
c-32,-87.3,-82.7,-157.7,-152,-211c0,0,-3,-3,-3,-3l399351,0l0,-40
c-398570,0,-399437,0,-399437,0z M593 435 v40 H399500 v-40z
M0 281 v-40 H399908 v40z M0 281 v-40 H399908 v40z`,rightharpoonaboveshortbar:`M0,241 l0,40c399126,0,399993,0,399993,0
c4.7,-4.7,7,-9.3,7,-14c0,-9.3,-3.7,-15.3,-11,-18c-92.7,-56.7,-159,-133.7,-199,
-231c-3.3,-9.3,-6,-14.7,-8,-16c-2,-1.3,-7,-2,-15,-2c-10.7,0,-16.7,2,-18,6
c-2,2.7,-1,9.7,3,21c15.3,42,36.7,81.8,64,119.5c27.3,37.7,58,69.2,92,94.5z
M0 241 v40 H399908 v-40z M0 475 v-40 H399500 v40z M0 475 v-40 H399500 v40z`,shortbaraboveleftharpoon:`M7,435c-4,4,-6.3,8.7,-7,14c0,5.3,0.7,9,2,11
c1.3,2,5.3,5.3,12,10c90.7,54,156,130,196,228c3.3,10.7,6.3,16.3,9,17c2,0.7,5,1,9,
1c0,0,5,0,5,0c10.7,0,16.7,-2,18,-6c2,-2.7,1,-9.7,-3,-21c-32,-87.3,-82.7,-157.7,
-152,-211c0,0,-3,-3,-3,-3l399907,0l0,-40c-399126,0,-399993,0,-399993,0z
M93 435 v40 H400000 v-40z M500 241 v40 H400000 v-40z M500 241 v40 H400000 v-40z`,shortrightharpoonabovebar:`M53,241l0,40c398570,0,399437,0,399437,0
c4.7,-4.7,7,-9.3,7,-14c0,-9.3,-3.7,-15.3,-11,-18c-92.7,-56.7,-159,-133.7,-199,
-231c-3.3,-9.3,-6,-14.7,-8,-16c-2,-1.3,-7,-2,-15,-2c-10.7,0,-16.7,2,-18,6
c-2,2.7,-1,9.7,3,21c15.3,42,36.7,81.8,64,119.5c27.3,37.7,58,69.2,92,94.5z
M500 241 v40 H399408 v-40z M500 435 v40 H400000 v-40z`},Fg=function(t,n){switch(t){case"lbrack":return"M403 1759 V84 H666 V0 H319 V1759 v"+n+` v1759 v84 h347 v-84
H403z M403 1759 V0 H319 V1759 v`+n+" v1759 v84 h84z";case"rbrack":return"M347 1759 V0 H0 V84 H263 V1759 v"+n+` v1759 H0 v84 H347z
M347 1759 V0 H263 V1759 v`+n+" v1759 h84z";case"vert":return"M145 15 v585 v"+n+` v585 c2.667,10,9.667,15,21,15
c10,0,16.667,-5,20,-15 v-585 v`+-n+` v-585 c-2.667,-10,-9.667,-15,-21,-15
c-10,0,-16.667,5,-20,15z M188 15 H145 v585 v`+n+" v585 h43z";case"doublevert":return"M145 15 v585 v"+n+` v585 c2.667,10,9.667,15,21,15
c10,0,16.667,-5,20,-15 v-585 v`+-n+` v-585 c-2.667,-10,-9.667,-15,-21,-15
c-10,0,-16.667,5,-20,15z M188 15 H145 v585 v`+n+` v585 h43z
M367 15 v585 v`+n+` v585 c2.667,10,9.667,15,21,15
c10,0,16.667,-5,20,-15 v-585 v`+-n+` v-585 c-2.667,-10,-9.667,-15,-21,-15
c-10,0,-16.667,5,-20,15z M410 15 H367 v585 v`+n+" v585 h43z";case"lfloor":return"M319 602 V0 H403 V602 v"+n+` v1715 h263 v84 H319z
MM319 602 V0 H403 V602 v`+n+" v1715 H319z";case"rfloor":return"M319 602 V0 H403 V602 v"+n+` v1799 H0 v-84 H319z
MM319 602 V0 H403 V602 v`+n+" v1715 H319z";case"lceil":return"M403 1759 V84 H666 V0 H319 V1759 v"+n+` v602 h84z
M403 1759 V0 H319 V1759 v`+n+" v602 h84z";case"rceil":return"M347 1759 V0 H0 V84 H263 V1759 v"+n+` v602 h84z
M347 1759 V0 h-84 V1759 v`+n+" v602 h84z";case"lparen":return`M863,9c0,-2,-2,-5,-6,-9c0,0,-17,0,-17,0c-12.7,0,-19.3,0.3,-20,1
c-5.3,5.3,-10.3,11,-15,17c-242.7,294.7,-395.3,682,-458,1162c-21.3,163.3,-33.3,349,
-36,557 l0,`+(n+84)+`c0.2,6,0,26,0,60c2,159.3,10,310.7,24,454c53.3,528,210,
949.7,470,1265c4.7,6,9.7,11.7,15,17c0.7,0.7,7,1,19,1c0,0,18,0,18,0c4,-4,6,-7,6,-9
c0,-2.7,-3.3,-8.7,-10,-18c-135.3,-192.7,-235.5,-414.3,-300.5,-665c-65,-250.7,-102.5,
-544.7,-112.5,-882c-2,-104,-3,-167,-3,-189
l0,-`+(n+92)+`c0,-162.7,5.7,-314,17,-454c20.7,-272,63.7,-513,129,-723c65.3,
-210,155.3,-396.3,270,-559c6.7,-9.3,10,-15.3,10,-18z`;case"rparen":return`M76,0c-16.7,0,-25,3,-25,9c0,2,2,6.3,6,13c21.3,28.7,42.3,60.3,
63,95c96.7,156.7,172.8,332.5,228.5,527.5c55.7,195,92.8,416.5,111.5,664.5
c11.3,139.3,17,290.7,17,454c0,28,1.7,43,3.3,45l0,`+(n+9)+`
c-3,4,-3.3,16.7,-3.3,38c0,162,-5.7,313.7,-17,455c-18.7,248,-55.8,469.3,-111.5,664
c-55.7,194.7,-131.8,370.3,-228.5,527c-20.7,34.7,-41.7,66.3,-63,95c-2,3.3,-4,7,-6,11
c0,7.3,5.7,11,17,11c0,0,11,0,11,0c9.3,0,14.3,-0.3,15,-1c5.3,-5.3,10.3,-11,15,-17
c242.7,-294.7,395.3,-681.7,458,-1161c21.3,-164.7,33.3,-350.7,36,-558
l0,-`+(n+144)+`c-2,-159.3,-10,-310.7,-24,-454c-53.3,-528,-210,-949.7,
-470,-1265c-4.7,-6,-9.7,-11.7,-15,-17c-0.7,-0.7,-6.7,-1,-18,-1z`;default:throw new Error("Unknown stretchy delimiter.")}};function Rg(e){return"toText"in e}class Ca{constructor(t){this.children=void 0,this.classes=void 0,this.height=void 0,this.depth=void 0,this.maxFontSize=void 0,this.style=void 0,this.children=t,this.classes=[],this.height=0,this.depth=0,this.maxFontSize=0,this.style={}}hasClass(t){return this.classes.includes(t)}toNode(){for(var t=document.createDocumentFragment(),n=0;n<this.children.length;n++)t.appendChild(this.children[n].toNode());return t}toMarkup(){for(var t="",n=0;n<this.children.length;n++)t+=this.children[n].toMarkup();return t}toText(){return this.children.map(t=>{if(Rg(t))return t.toText();throw new Error("Expected MathDomNode with toText, got "+t.constructor.name)}).join("")}}var Eo={pt:1,mm:7227/2540,cm:7227/254,in:72.27,bp:803/800,pc:12,dd:1238/1157,cc:14856/1157,nd:685/642,nc:1370/107,sp:1/65536,px:803/800},Lg={ex:!0,em:!0,mu:!0},O3=function(t){return typeof t!="string"&&(t=t.unit),t in Eo||t in Lg||t==="ex"},B0=function(t,n){var r;if(t.unit in Eo)r=Eo[t.unit]/n.fontMetrics().ptPerEm/n.sizeMultiplier;else if(t.unit==="mu")r=n.fontMetrics().cssEmPerMu;else{var a;if(n.style.isTight()?a=n.havingStyle(n.style.text()):a=n,t.unit==="ex")r=a.fontMetrics().xHeight;else if(t.unit==="em")r=a.fontMetrics().quad;else throw new pe("Invalid unit: '"+t.unit+"'");a!==n&&(r*=a.sizeMultiplier/n.sizeMultiplier)}return Math.min(t.number*r,n.maxSize)},xe=function(t){return+t.toFixed(4)+"em"},Dr=function(t){return t.filter(n=>n).join(" ")},kl=function(t){var n="";for(var r of Object.keys(t)){var a=t[r];a!==void 0&&(n+=fg(r)+":"+a+";")}return n},H3=function(t,n,r){if(this.classes=t||[],this.attributes={},this.height=0,this.depth=0,this.maxFontSize=0,this.style=r||{},n){n.style.isTight()&&this.classes.push("mtight");var a=n.getColor();a&&(this.style.color=a)}},j3=function(t){var n=document.createElement(t);n.className=Dr(this.classes),Object.assign(n.style,this.style);for(var r of Object.keys(this.attributes))n.setAttribute(r,this.attributes[r]);for(var a=0;a<this.children.length;a++)n.appendChild(this.children[a].toNode());return n},Ig=/[\s"'>/=\x00-\x1f]/,G3=function(t){var n="<"+t;this.classes.length&&(n+=' class="'+pt(Dr(this.classes))+'"');var r=kl(this.style);r&&(n+=' style="'+pt(r)+'"');for(var a of Object.keys(this.attributes)){if(Ig.test(a))throw new pe("Invalid attribute name '"+a+"'");n+=" "+a+'="'+pt(this.attributes[a])+'"'}n+=">";for(var i=0;i<this.children.length;i++)n+=this.children[i].toMarkup();return n+="</"+t+">",n};class Da{constructor(t,n,r,a){this.children=void 0,this.attributes=void 0,this.classes=void 0,this.height=void 0,this.depth=void 0,this.width=void 0,this.maxFontSize=void 0,this.style=void 0,this.italic=void 0,H3.call(this,t,r,a),this.children=n||[]}setAttribute(t,n){this.attributes[t]=n}hasClass(t){return this.classes.includes(t)}toNode(){return j3.call(this,"span")}toMarkup(){return G3.call(this,"span")}}class yu{constructor(t,n,r,a){this.children=void 0,this.attributes=void 0,this.classes=void 0,this.height=void 0,this.depth=void 0,this.maxFontSize=void 0,this.style=void 0,H3.call(this,n,a),this.children=r||[],this.setAttribute("href",t)}setAttribute(t,n){this.attributes[t]=n}hasClass(t){return this.classes.includes(t)}toNode(){return j3.call(this,"a")}toMarkup(){return G3.call(this,"a")}}class Pg{constructor(t,n,r){this.src=void 0,this.alt=void 0,this.classes=void 0,this.height=void 0,this.depth=void 0,this.maxFontSize=void 0,this.style=void 0,this.alt=n,this.src=t,this.classes=["mord"],this.height=0,this.depth=0,this.maxFontSize=0,this.style=r}hasClass(t){return this.classes.includes(t)}toNode(){var t=document.createElement("img");return t.src=this.src,t.alt=this.alt,t.className="mord",Object.assign(t.style,this.style),t}toMarkup(){var t='<img src="'+pt(this.src)+'"'+(' alt="'+pt(this.alt)+'"'),n=kl(this.style);return n&&(t+=' style="'+pt(n)+'"'),t+="'/>",t}}var Og={î:"ı̂",ï:"ı̈",í:"ı́",ì:"ı̀"};class Kt{constructor(t,n,r,a,i,l,c,h){this.text=void 0,this.height=void 0,this.depth=void 0,this.italic=void 0,this.skew=void 0,this.width=void 0,this.maxFontSize=void 0,this.classes=void 0,this.style=void 0,this.text=t,this.height=n||0,this.depth=r||0,this.italic=a||0,this.skew=i||0,this.width=l||0,this.classes=c||[],this.style=h||{},this.maxFontSize=0;var m=Ag(this.text.charCodeAt(0));m&&this.classes.push(m+"_fallback"),/[îïíì]/.test(this.text)&&(this.text=Og[this.text])}hasClass(t){return this.classes.includes(t)}toNode(){var t=document.createTextNode(this.text),n=null;return this.italic>0&&(n=document.createElement("span"),n.style.marginRight=xe(this.italic)),this.classes.length>0&&(n=n||document.createElement("span"),n.className=Dr(this.classes)),Object.keys(this.style).length>0&&(n=n||document.createElement("span"),Object.assign(n.style,this.style)),n?(n.appendChild(t),n):t}toMarkup(){var t=!1,n="<span";this.classes.length&&(t=!0,n+=' class="',n+=pt(Dr(this.classes)),n+='"');var r="";this.italic>0&&(r+="margin-right:"+xe(this.italic)+";"),r+=kl(this.style),r&&(t=!0,n+=' style="'+pt(r)+'"');var a=pt(this.text);return t?(n+=">",n+=a,n+="</span>",n):a}}class ar{constructor(t,n){this.children=void 0,this.attributes=void 0,this.children=t||[],this.attributes=n||{}}toNode(){var t="http://www.w3.org/2000/svg",n=document.createElementNS(t,"svg");for(var r of Object.keys(this.attributes))n.setAttribute(r,this.attributes[r]);for(var a=0;a<this.children.length;a++)n.appendChild(this.children[a].toNode());return n}toMarkup(){var t='<svg xmlns="http://www.w3.org/2000/svg"';for(var n of Object.keys(this.attributes))t+=" "+n+'="'+pt(this.attributes[n])+'"';t+=">";for(var r=0;r<this.children.length;r++)t+=this.children[r].toMarkup();return t+="</svg>",t}}class Mr{constructor(t,n){this.pathName=void 0,this.alternate=void 0,this.pathName=t,this.alternate=n}toNode(){var t="http://www.w3.org/2000/svg",n=document.createElementNS(t,"path");return this.alternate?n.setAttribute("d",this.alternate):n.setAttribute("d",I4[this.pathName]),n}toMarkup(){return this.alternate?'<path d="'+pt(this.alternate)+'"/>':'<path d="'+pt(I4[this.pathName])+'"/>'}}class No{constructor(t){this.attributes=void 0,this.attributes=t||{}}toNode(){var t="http://www.w3.org/2000/svg",n=document.createElementNS(t,"line");for(var r of Object.keys(this.attributes))n.setAttribute(r,this.attributes[r]);return n}toMarkup(){var t="<line";for(var n of Object.keys(this.attributes))t+=" "+n+'="'+pt(this.attributes[n])+'"';return t+="/>",t}}function Hg(e){if(e instanceof Kt)return e;throw new Error("Expected symbolNode but got "+String(e)+".")}function jg(e){if(e instanceof Da)return e;throw new Error("Expected span<HtmlDomNode> but got "+String(e)+".")}var Gg=e=>e instanceof Da||e instanceof yu||e instanceof Ca,Mn={"AMS-Regular":{32:[0,0,0,0,.25],65:[0,.68889,0,0,.72222],66:[0,.68889,0,0,.66667],67:[0,.68889,0,0,.72222],68:[0,.68889,0,0,.72222],69:[0,.68889,0,0,.66667],70:[0,.68889,0,0,.61111],71:[0,.68889,0,0,.77778],72:[0,.68889,0,0,.77778],73:[0,.68889,0,0,.38889],74:[.16667,.68889,0,0,.5],75:[0,.68889,0,0,.77778],76:[0,.68889,0,0,.66667],77:[0,.68889,0,0,.94445],78:[0,.68889,0,0,.72222],79:[.16667,.68889,0,0,.77778],80:[0,.68889,0,0,.61111],81:[.16667,.68889,0,0,.77778],82:[0,.68889,0,0,.72222],83:[0,.68889,0,0,.55556],84:[0,.68889,0,0,.66667],85:[0,.68889,0,0,.72222],86:[0,.68889,0,0,.72222],87:[0,.68889,0,0,1],88:[0,.68889,0,0,.72222],89:[0,.68889,0,0,.72222],90:[0,.68889,0,0,.66667],107:[0,.68889,0,0,.55556],160:[0,0,0,0,.25],165:[0,.675,.025,0,.75],174:[.15559,.69224,0,0,.94666],240:[0,.68889,0,0,.55556],295:[0,.68889,0,0,.54028],710:[0,.825,0,0,2.33334],732:[0,.9,0,0,2.33334],770:[0,.825,0,0,2.33334],771:[0,.9,0,0,2.33334],989:[.08167,.58167,0,0,.77778],1008:[0,.43056,.04028,0,.66667],8245:[0,.54986,0,0,.275],8463:[0,.68889,0,0,.54028],8487:[0,.68889,0,0,.72222],8498:[0,.68889,0,0,.55556],8502:[0,.68889,0,0,.66667],8503:[0,.68889,0,0,.44445],8504:[0,.68889,0,0,.66667],8513:[0,.68889,0,0,.63889],8592:[-.03598,.46402,0,0,.5],8594:[-.03598,.46402,0,0,.5],8602:[-.13313,.36687,0,0,1],8603:[-.13313,.36687,0,0,1],8606:[.01354,.52239,0,0,1],8608:[.01354,.52239,0,0,1],8610:[.01354,.52239,0,0,1.11111],8611:[.01354,.52239,0,0,1.11111],8619:[0,.54986,0,0,1],8620:[0,.54986,0,0,1],8621:[-.13313,.37788,0,0,1.38889],8622:[-.13313,.36687,0,0,1],8624:[0,.69224,0,0,.5],8625:[0,.69224,0,0,.5],8630:[0,.43056,0,0,1],8631:[0,.43056,0,0,1],8634:[.08198,.58198,0,0,.77778],8635:[.08198,.58198,0,0,.77778],8638:[.19444,.69224,0,0,.41667],8639:[.19444,.69224,0,0,.41667],8642:[.19444,.69224,0,0,.41667],8643:[.19444,.69224,0,0,.41667],8644:[.1808,.675,0,0,1],8646:[.1808,.675,0,0,1],8647:[.1808,.675,0,0,1],8648:[.19444,.69224,0,0,.83334],8649:[.1808,.675,0,0,1],8650:[.19444,.69224,0,0,.83334],8651:[.01354,.52239,0,0,1],8652:[.01354,.52239,0,0,1],8653:[-.13313,.36687,0,0,1],8654:[-.13313,.36687,0,0,1],8655:[-.13313,.36687,0,0,1],8666:[.13667,.63667,0,0,1],8667:[.13667,.63667,0,0,1],8669:[-.13313,.37788,0,0,1],8672:[-.064,.437,0,0,1.334],8674:[-.064,.437,0,0,1.334],8705:[0,.825,0,0,.5],8708:[0,.68889,0,0,.55556],8709:[.08167,.58167,0,0,.77778],8717:[0,.43056,0,0,.42917],8722:[-.03598,.46402,0,0,.5],8724:[.08198,.69224,0,0,.77778],8726:[.08167,.58167,0,0,.77778],8733:[0,.69224,0,0,.77778],8736:[0,.69224,0,0,.72222],8737:[0,.69224,0,0,.72222],8738:[.03517,.52239,0,0,.72222],8739:[.08167,.58167,0,0,.22222],8740:[.25142,.74111,0,0,.27778],8741:[.08167,.58167,0,0,.38889],8742:[.25142,.74111,0,0,.5],8756:[0,.69224,0,0,.66667],8757:[0,.69224,0,0,.66667],8764:[-.13313,.36687,0,0,.77778],8765:[-.13313,.37788,0,0,.77778],8769:[-.13313,.36687,0,0,.77778],8770:[-.03625,.46375,0,0,.77778],8774:[.30274,.79383,0,0,.77778],8776:[-.01688,.48312,0,0,.77778],8778:[.08167,.58167,0,0,.77778],8782:[.06062,.54986,0,0,.77778],8783:[.06062,.54986,0,0,.77778],8785:[.08198,.58198,0,0,.77778],8786:[.08198,.58198,0,0,.77778],8787:[.08198,.58198,0,0,.77778],8790:[0,.69224,0,0,.77778],8791:[.22958,.72958,0,0,.77778],8796:[.08198,.91667,0,0,.77778],8806:[.25583,.75583,0,0,.77778],8807:[.25583,.75583,0,0,.77778],8808:[.25142,.75726,0,0,.77778],8809:[.25142,.75726,0,0,.77778],8812:[.25583,.75583,0,0,.5],8814:[.20576,.70576,0,0,.77778],8815:[.20576,.70576,0,0,.77778],8816:[.30274,.79383,0,0,.77778],8817:[.30274,.79383,0,0,.77778],8818:[.22958,.72958,0,0,.77778],8819:[.22958,.72958,0,0,.77778],8822:[.1808,.675,0,0,.77778],8823:[.1808,.675,0,0,.77778],8828:[.13667,.63667,0,0,.77778],8829:[.13667,.63667,0,0,.77778],8830:[.22958,.72958,0,0,.77778],8831:[.22958,.72958,0,0,.77778],8832:[.20576,.70576,0,0,.77778],8833:[.20576,.70576,0,0,.77778],8840:[.30274,.79383,0,0,.77778],8841:[.30274,.79383,0,0,.77778],8842:[.13597,.63597,0,0,.77778],8843:[.13597,.63597,0,0,.77778],8847:[.03517,.54986,0,0,.77778],8848:[.03517,.54986,0,0,.77778],8858:[.08198,.58198,0,0,.77778],8859:[.08198,.58198,0,0,.77778],8861:[.08198,.58198,0,0,.77778],8862:[0,.675,0,0,.77778],8863:[0,.675,0,0,.77778],8864:[0,.675,0,0,.77778],8865:[0,.675,0,0,.77778],8872:[0,.69224,0,0,.61111],8873:[0,.69224,0,0,.72222],8874:[0,.69224,0,0,.88889],8876:[0,.68889,0,0,.61111],8877:[0,.68889,0,0,.61111],8878:[0,.68889,0,0,.72222],8879:[0,.68889,0,0,.72222],8882:[.03517,.54986,0,0,.77778],8883:[.03517,.54986,0,0,.77778],8884:[.13667,.63667,0,0,.77778],8885:[.13667,.63667,0,0,.77778],8888:[0,.54986,0,0,1.11111],8890:[.19444,.43056,0,0,.55556],8891:[.19444,.69224,0,0,.61111],8892:[.19444,.69224,0,0,.61111],8901:[0,.54986,0,0,.27778],8903:[.08167,.58167,0,0,.77778],8905:[.08167,.58167,0,0,.77778],8906:[.08167,.58167,0,0,.77778],8907:[0,.69224,0,0,.77778],8908:[0,.69224,0,0,.77778],8909:[-.03598,.46402,0,0,.77778],8910:[0,.54986,0,0,.76042],8911:[0,.54986,0,0,.76042],8912:[.03517,.54986,0,0,.77778],8913:[.03517,.54986,0,0,.77778],8914:[0,.54986,0,0,.66667],8915:[0,.54986,0,0,.66667],8916:[0,.69224,0,0,.66667],8918:[.0391,.5391,0,0,.77778],8919:[.0391,.5391,0,0,.77778],8920:[.03517,.54986,0,0,1.33334],8921:[.03517,.54986,0,0,1.33334],8922:[.38569,.88569,0,0,.77778],8923:[.38569,.88569,0,0,.77778],8926:[.13667,.63667,0,0,.77778],8927:[.13667,.63667,0,0,.77778],8928:[.30274,.79383,0,0,.77778],8929:[.30274,.79383,0,0,.77778],8934:[.23222,.74111,0,0,.77778],8935:[.23222,.74111,0,0,.77778],8936:[.23222,.74111,0,0,.77778],8937:[.23222,.74111,0,0,.77778],8938:[.20576,.70576,0,0,.77778],8939:[.20576,.70576,0,0,.77778],8940:[.30274,.79383,0,0,.77778],8941:[.30274,.79383,0,0,.77778],8994:[.19444,.69224,0,0,.77778],8995:[.19444,.69224,0,0,.77778],9416:[.15559,.69224,0,0,.90222],9484:[0,.69224,0,0,.5],9488:[0,.69224,0,0,.5],9492:[0,.37788,0,0,.5],9496:[0,.37788,0,0,.5],9585:[.19444,.68889,0,0,.88889],9586:[.19444,.74111,0,0,.88889],9632:[0,.675,0,0,.77778],9633:[0,.675,0,0,.77778],9650:[0,.54986,0,0,.72222],9651:[0,.54986,0,0,.72222],9654:[.03517,.54986,0,0,.77778],9660:[0,.54986,0,0,.72222],9661:[0,.54986,0,0,.72222],9664:[.03517,.54986,0,0,.77778],9674:[.11111,.69224,0,0,.66667],9733:[.19444,.69224,0,0,.94445],10003:[0,.69224,0,0,.83334],10016:[0,.69224,0,0,.83334],10731:[.11111,.69224,0,0,.66667],10846:[.19444,.75583,0,0,.61111],10877:[.13667,.63667,0,0,.77778],10878:[.13667,.63667,0,0,.77778],10885:[.25583,.75583,0,0,.77778],10886:[.25583,.75583,0,0,.77778],10887:[.13597,.63597,0,0,.77778],10888:[.13597,.63597,0,0,.77778],10889:[.26167,.75726,0,0,.77778],10890:[.26167,.75726,0,0,.77778],10891:[.48256,.98256,0,0,.77778],10892:[.48256,.98256,0,0,.77778],10901:[.13667,.63667,0,0,.77778],10902:[.13667,.63667,0,0,.77778],10933:[.25142,.75726,0,0,.77778],10934:[.25142,.75726,0,0,.77778],10935:[.26167,.75726,0,0,.77778],10936:[.26167,.75726,0,0,.77778],10937:[.26167,.75726,0,0,.77778],10938:[.26167,.75726,0,0,.77778],10949:[.25583,.75583,0,0,.77778],10950:[.25583,.75583,0,0,.77778],10955:[.28481,.79383,0,0,.77778],10956:[.28481,.79383,0,0,.77778],57350:[.08167,.58167,0,0,.22222],57351:[.08167,.58167,0,0,.38889],57352:[.08167,.58167,0,0,.77778],57353:[0,.43056,.04028,0,.66667],57356:[.25142,.75726,0,0,.77778],57357:[.25142,.75726,0,0,.77778],57358:[.41951,.91951,0,0,.77778],57359:[.30274,.79383,0,0,.77778],57360:[.30274,.79383,0,0,.77778],57361:[.41951,.91951,0,0,.77778],57366:[.25142,.75726,0,0,.77778],57367:[.25142,.75726,0,0,.77778],57368:[.25142,.75726,0,0,.77778],57369:[.25142,.75726,0,0,.77778],57370:[.13597,.63597,0,0,.77778],57371:[.13597,.63597,0,0,.77778]},"Caligraphic-Regular":{32:[0,0,0,0,.25],65:[0,.68333,0,.19445,.79847],66:[0,.68333,.03041,.13889,.65681],67:[0,.68333,.05834,.13889,.52653],68:[0,.68333,.02778,.08334,.77139],69:[0,.68333,.08944,.11111,.52778],70:[0,.68333,.09931,.11111,.71875],71:[.09722,.68333,.0593,.11111,.59487],72:[0,.68333,.00965,.11111,.84452],73:[0,.68333,.07382,0,.54452],74:[.09722,.68333,.18472,.16667,.67778],75:[0,.68333,.01445,.05556,.76195],76:[0,.68333,0,.13889,.68972],77:[0,.68333,0,.13889,1.2009],78:[0,.68333,.14736,.08334,.82049],79:[0,.68333,.02778,.11111,.79611],80:[0,.68333,.08222,.08334,.69556],81:[.09722,.68333,0,.11111,.81667],82:[0,.68333,0,.08334,.8475],83:[0,.68333,.075,.13889,.60556],84:[0,.68333,.25417,0,.54464],85:[0,.68333,.09931,.08334,.62583],86:[0,.68333,.08222,0,.61278],87:[0,.68333,.08222,.08334,.98778],88:[0,.68333,.14643,.13889,.7133],89:[.09722,.68333,.08222,.08334,.66834],90:[0,.68333,.07944,.13889,.72473],160:[0,0,0,0,.25]},"Fraktur-Regular":{32:[0,0,0,0,.25],33:[0,.69141,0,0,.29574],34:[0,.69141,0,0,.21471],38:[0,.69141,0,0,.73786],39:[0,.69141,0,0,.21201],40:[.24982,.74947,0,0,.38865],41:[.24982,.74947,0,0,.38865],42:[0,.62119,0,0,.27764],43:[.08319,.58283,0,0,.75623],44:[0,.10803,0,0,.27764],45:[.08319,.58283,0,0,.75623],46:[0,.10803,0,0,.27764],47:[.24982,.74947,0,0,.50181],48:[0,.47534,0,0,.50181],49:[0,.47534,0,0,.50181],50:[0,.47534,0,0,.50181],51:[.18906,.47534,0,0,.50181],52:[.18906,.47534,0,0,.50181],53:[.18906,.47534,0,0,.50181],54:[0,.69141,0,0,.50181],55:[.18906,.47534,0,0,.50181],56:[0,.69141,0,0,.50181],57:[.18906,.47534,0,0,.50181],58:[0,.47534,0,0,.21606],59:[.12604,.47534,0,0,.21606],61:[-.13099,.36866,0,0,.75623],63:[0,.69141,0,0,.36245],65:[0,.69141,0,0,.7176],66:[0,.69141,0,0,.88397],67:[0,.69141,0,0,.61254],68:[0,.69141,0,0,.83158],69:[0,.69141,0,0,.66278],70:[.12604,.69141,0,0,.61119],71:[0,.69141,0,0,.78539],72:[.06302,.69141,0,0,.7203],73:[0,.69141,0,0,.55448],74:[.12604,.69141,0,0,.55231],75:[0,.69141,0,0,.66845],76:[0,.69141,0,0,.66602],77:[0,.69141,0,0,1.04953],78:[0,.69141,0,0,.83212],79:[0,.69141,0,0,.82699],80:[.18906,.69141,0,0,.82753],81:[.03781,.69141,0,0,.82699],82:[0,.69141,0,0,.82807],83:[0,.69141,0,0,.82861],84:[0,.69141,0,0,.66899],85:[0,.69141,0,0,.64576],86:[0,.69141,0,0,.83131],87:[0,.69141,0,0,1.04602],88:[0,.69141,0,0,.71922],89:[.18906,.69141,0,0,.83293],90:[.12604,.69141,0,0,.60201],91:[.24982,.74947,0,0,.27764],93:[.24982,.74947,0,0,.27764],94:[0,.69141,0,0,.49965],97:[0,.47534,0,0,.50046],98:[0,.69141,0,0,.51315],99:[0,.47534,0,0,.38946],100:[0,.62119,0,0,.49857],101:[0,.47534,0,0,.40053],102:[.18906,.69141,0,0,.32626],103:[.18906,.47534,0,0,.5037],104:[.18906,.69141,0,0,.52126],105:[0,.69141,0,0,.27899],106:[0,.69141,0,0,.28088],107:[0,.69141,0,0,.38946],108:[0,.69141,0,0,.27953],109:[0,.47534,0,0,.76676],110:[0,.47534,0,0,.52666],111:[0,.47534,0,0,.48885],112:[.18906,.52396,0,0,.50046],113:[.18906,.47534,0,0,.48912],114:[0,.47534,0,0,.38919],115:[0,.47534,0,0,.44266],116:[0,.62119,0,0,.33301],117:[0,.47534,0,0,.5172],118:[0,.52396,0,0,.5118],119:[0,.52396,0,0,.77351],120:[.18906,.47534,0,0,.38865],121:[.18906,.47534,0,0,.49884],122:[.18906,.47534,0,0,.39054],160:[0,0,0,0,.25],8216:[0,.69141,0,0,.21471],8217:[0,.69141,0,0,.21471],58112:[0,.62119,0,0,.49749],58113:[0,.62119,0,0,.4983],58114:[.18906,.69141,0,0,.33328],58115:[.18906,.69141,0,0,.32923],58116:[.18906,.47534,0,0,.50343],58117:[0,.69141,0,0,.33301],58118:[0,.62119,0,0,.33409],58119:[0,.47534,0,0,.50073]},"Main-Bold":{32:[0,0,0,0,.25],33:[0,.69444,0,0,.35],34:[0,.69444,0,0,.60278],35:[.19444,.69444,0,0,.95833],36:[.05556,.75,0,0,.575],37:[.05556,.75,0,0,.95833],38:[0,.69444,0,0,.89444],39:[0,.69444,0,0,.31944],40:[.25,.75,0,0,.44722],41:[.25,.75,0,0,.44722],42:[0,.75,0,0,.575],43:[.13333,.63333,0,0,.89444],44:[.19444,.15556,0,0,.31944],45:[0,.44444,0,0,.38333],46:[0,.15556,0,0,.31944],47:[.25,.75,0,0,.575],48:[0,.64444,0,0,.575],49:[0,.64444,0,0,.575],50:[0,.64444,0,0,.575],51:[0,.64444,0,0,.575],52:[0,.64444,0,0,.575],53:[0,.64444,0,0,.575],54:[0,.64444,0,0,.575],55:[0,.64444,0,0,.575],56:[0,.64444,0,0,.575],57:[0,.64444,0,0,.575],58:[0,.44444,0,0,.31944],59:[.19444,.44444,0,0,.31944],60:[.08556,.58556,0,0,.89444],61:[-.10889,.39111,0,0,.89444],62:[.08556,.58556,0,0,.89444],63:[0,.69444,0,0,.54305],64:[0,.69444,0,0,.89444],65:[0,.68611,0,0,.86944],66:[0,.68611,0,0,.81805],67:[0,.68611,0,0,.83055],68:[0,.68611,0,0,.88194],69:[0,.68611,0,0,.75555],70:[0,.68611,0,0,.72361],71:[0,.68611,0,0,.90416],72:[0,.68611,0,0,.9],73:[0,.68611,0,0,.43611],74:[0,.68611,0,0,.59444],75:[0,.68611,0,0,.90138],76:[0,.68611,0,0,.69166],77:[0,.68611,0,0,1.09166],78:[0,.68611,0,0,.9],79:[0,.68611,0,0,.86388],80:[0,.68611,0,0,.78611],81:[.19444,.68611,0,0,.86388],82:[0,.68611,0,0,.8625],83:[0,.68611,0,0,.63889],84:[0,.68611,0,0,.8],85:[0,.68611,0,0,.88472],86:[0,.68611,.01597,0,.86944],87:[0,.68611,.01597,0,1.18888],88:[0,.68611,0,0,.86944],89:[0,.68611,.02875,0,.86944],90:[0,.68611,0,0,.70277],91:[.25,.75,0,0,.31944],92:[.25,.75,0,0,.575],93:[.25,.75,0,0,.31944],94:[0,.69444,0,0,.575],95:[.31,.13444,.03194,0,.575],97:[0,.44444,0,0,.55902],98:[0,.69444,0,0,.63889],99:[0,.44444,0,0,.51111],100:[0,.69444,0,0,.63889],101:[0,.44444,0,0,.52708],102:[0,.69444,.10903,0,.35139],103:[.19444,.44444,.01597,0,.575],104:[0,.69444,0,0,.63889],105:[0,.69444,0,0,.31944],106:[.19444,.69444,0,0,.35139],107:[0,.69444,0,0,.60694],108:[0,.69444,0,0,.31944],109:[0,.44444,0,0,.95833],110:[0,.44444,0,0,.63889],111:[0,.44444,0,0,.575],112:[.19444,.44444,0,0,.63889],113:[.19444,.44444,0,0,.60694],114:[0,.44444,0,0,.47361],115:[0,.44444,0,0,.45361],116:[0,.63492,0,0,.44722],117:[0,.44444,0,0,.63889],118:[0,.44444,.01597,0,.60694],119:[0,.44444,.01597,0,.83055],120:[0,.44444,0,0,.60694],121:[.19444,.44444,.01597,0,.60694],122:[0,.44444,0,0,.51111],123:[.25,.75,0,0,.575],124:[.25,.75,0,0,.31944],125:[.25,.75,0,0,.575],126:[.35,.34444,0,0,.575],160:[0,0,0,0,.25],163:[0,.69444,0,0,.86853],168:[0,.69444,0,0,.575],172:[0,.44444,0,0,.76666],176:[0,.69444,0,0,.86944],177:[.13333,.63333,0,0,.89444],184:[.17014,0,0,0,.51111],198:[0,.68611,0,0,1.04166],215:[.13333,.63333,0,0,.89444],216:[.04861,.73472,0,0,.89444],223:[0,.69444,0,0,.59722],230:[0,.44444,0,0,.83055],247:[.13333,.63333,0,0,.89444],248:[.09722,.54167,0,0,.575],305:[0,.44444,0,0,.31944],338:[0,.68611,0,0,1.16944],339:[0,.44444,0,0,.89444],567:[.19444,.44444,0,0,.35139],710:[0,.69444,0,0,.575],711:[0,.63194,0,0,.575],713:[0,.59611,0,0,.575],714:[0,.69444,0,0,.575],715:[0,.69444,0,0,.575],728:[0,.69444,0,0,.575],729:[0,.69444,0,0,.31944],730:[0,.69444,0,0,.86944],732:[0,.69444,0,0,.575],733:[0,.69444,0,0,.575],915:[0,.68611,0,0,.69166],916:[0,.68611,0,0,.95833],920:[0,.68611,0,0,.89444],923:[0,.68611,0,0,.80555],926:[0,.68611,0,0,.76666],928:[0,.68611,0,0,.9],931:[0,.68611,0,0,.83055],933:[0,.68611,0,0,.89444],934:[0,.68611,0,0,.83055],936:[0,.68611,0,0,.89444],937:[0,.68611,0,0,.83055],8211:[0,.44444,.03194,0,.575],8212:[0,.44444,.03194,0,1.14999],8216:[0,.69444,0,0,.31944],8217:[0,.69444,0,0,.31944],8220:[0,.69444,0,0,.60278],8221:[0,.69444,0,0,.60278],8224:[.19444,.69444,0,0,.51111],8225:[.19444,.69444,0,0,.51111],8242:[0,.55556,0,0,.34444],8407:[0,.72444,.15486,0,.575],8463:[0,.69444,0,0,.66759],8465:[0,.69444,0,0,.83055],8467:[0,.69444,0,0,.47361],8472:[.19444,.44444,0,0,.74027],8476:[0,.69444,0,0,.83055],8501:[0,.69444,0,0,.70277],8592:[-.10889,.39111,0,0,1.14999],8593:[.19444,.69444,0,0,.575],8594:[-.10889,.39111,0,0,1.14999],8595:[.19444,.69444,0,0,.575],8596:[-.10889,.39111,0,0,1.14999],8597:[.25,.75,0,0,.575],8598:[.19444,.69444,0,0,1.14999],8599:[.19444,.69444,0,0,1.14999],8600:[.19444,.69444,0,0,1.14999],8601:[.19444,.69444,0,0,1.14999],8636:[-.10889,.39111,0,0,1.14999],8637:[-.10889,.39111,0,0,1.14999],8640:[-.10889,.39111,0,0,1.14999],8641:[-.10889,.39111,0,0,1.14999],8656:[-.10889,.39111,0,0,1.14999],8657:[.19444,.69444,0,0,.70277],8658:[-.10889,.39111,0,0,1.14999],8659:[.19444,.69444,0,0,.70277],8660:[-.10889,.39111,0,0,1.14999],8661:[.25,.75,0,0,.70277],8704:[0,.69444,0,0,.63889],8706:[0,.69444,.06389,0,.62847],8707:[0,.69444,0,0,.63889],8709:[.05556,.75,0,0,.575],8711:[0,.68611,0,0,.95833],8712:[.08556,.58556,0,0,.76666],8715:[.08556,.58556,0,0,.76666],8722:[.13333,.63333,0,0,.89444],8723:[.13333,.63333,0,0,.89444],8725:[.25,.75,0,0,.575],8726:[.25,.75,0,0,.575],8727:[-.02778,.47222,0,0,.575],8728:[-.02639,.47361,0,0,.575],8729:[-.02639,.47361,0,0,.575],8730:[.18,.82,0,0,.95833],8733:[0,.44444,0,0,.89444],8734:[0,.44444,0,0,1.14999],8736:[0,.69224,0,0,.72222],8739:[.25,.75,0,0,.31944],8741:[.25,.75,0,0,.575],8743:[0,.55556,0,0,.76666],8744:[0,.55556,0,0,.76666],8745:[0,.55556,0,0,.76666],8746:[0,.55556,0,0,.76666],8747:[.19444,.69444,.12778,0,.56875],8764:[-.10889,.39111,0,0,.89444],8768:[.19444,.69444,0,0,.31944],8771:[.00222,.50222,0,0,.89444],8773:[.027,.638,0,0,.894],8776:[.02444,.52444,0,0,.89444],8781:[.00222,.50222,0,0,.89444],8801:[.00222,.50222,0,0,.89444],8804:[.19667,.69667,0,0,.89444],8805:[.19667,.69667,0,0,.89444],8810:[.08556,.58556,0,0,1.14999],8811:[.08556,.58556,0,0,1.14999],8826:[.08556,.58556,0,0,.89444],8827:[.08556,.58556,0,0,.89444],8834:[.08556,.58556,0,0,.89444],8835:[.08556,.58556,0,0,.89444],8838:[.19667,.69667,0,0,.89444],8839:[.19667,.69667,0,0,.89444],8846:[0,.55556,0,0,.76666],8849:[.19667,.69667,0,0,.89444],8850:[.19667,.69667,0,0,.89444],8851:[0,.55556,0,0,.76666],8852:[0,.55556,0,0,.76666],8853:[.13333,.63333,0,0,.89444],8854:[.13333,.63333,0,0,.89444],8855:[.13333,.63333,0,0,.89444],8856:[.13333,.63333,0,0,.89444],8857:[.13333,.63333,0,0,.89444],8866:[0,.69444,0,0,.70277],8867:[0,.69444,0,0,.70277],8868:[0,.69444,0,0,.89444],8869:[0,.69444,0,0,.89444],8900:[-.02639,.47361,0,0,.575],8901:[-.02639,.47361,0,0,.31944],8902:[-.02778,.47222,0,0,.575],8968:[.25,.75,0,0,.51111],8969:[.25,.75,0,0,.51111],8970:[.25,.75,0,0,.51111],8971:[.25,.75,0,0,.51111],8994:[-.13889,.36111,0,0,1.14999],8995:[-.13889,.36111,0,0,1.14999],9651:[.19444,.69444,0,0,1.02222],9657:[-.02778,.47222,0,0,.575],9661:[.19444,.69444,0,0,1.02222],9667:[-.02778,.47222,0,0,.575],9711:[.19444,.69444,0,0,1.14999],9824:[.12963,.69444,0,0,.89444],9825:[.12963,.69444,0,0,.89444],9826:[.12963,.69444,0,0,.89444],9827:[.12963,.69444,0,0,.89444],9837:[0,.75,0,0,.44722],9838:[.19444,.69444,0,0,.44722],9839:[.19444,.69444,0,0,.44722],10216:[.25,.75,0,0,.44722],10217:[.25,.75,0,0,.44722],10815:[0,.68611,0,0,.9],10927:[.19667,.69667,0,0,.89444],10928:[.19667,.69667,0,0,.89444],57376:[.19444,.69444,0,0,0]},"Main-BoldItalic":{32:[0,0,0,0,.25],33:[0,.69444,.11417,0,.38611],34:[0,.69444,.07939,0,.62055],35:[.19444,.69444,.06833,0,.94444],37:[.05556,.75,.12861,0,.94444],38:[0,.69444,.08528,0,.88555],39:[0,.69444,.12945,0,.35555],40:[.25,.75,.15806,0,.47333],41:[.25,.75,.03306,0,.47333],42:[0,.75,.14333,0,.59111],43:[.10333,.60333,.03306,0,.88555],44:[.19444,.14722,0,0,.35555],45:[0,.44444,.02611,0,.41444],46:[0,.14722,0,0,.35555],47:[.25,.75,.15806,0,.59111],48:[0,.64444,.13167,0,.59111],49:[0,.64444,.13167,0,.59111],50:[0,.64444,.13167,0,.59111],51:[0,.64444,.13167,0,.59111],52:[.19444,.64444,.13167,0,.59111],53:[0,.64444,.13167,0,.59111],54:[0,.64444,.13167,0,.59111],55:[.19444,.64444,.13167,0,.59111],56:[0,.64444,.13167,0,.59111],57:[0,.64444,.13167,0,.59111],58:[0,.44444,.06695,0,.35555],59:[.19444,.44444,.06695,0,.35555],61:[-.10889,.39111,.06833,0,.88555],63:[0,.69444,.11472,0,.59111],64:[0,.69444,.09208,0,.88555],65:[0,.68611,0,0,.86555],66:[0,.68611,.0992,0,.81666],67:[0,.68611,.14208,0,.82666],68:[0,.68611,.09062,0,.87555],69:[0,.68611,.11431,0,.75666],70:[0,.68611,.12903,0,.72722],71:[0,.68611,.07347,0,.89527],72:[0,.68611,.17208,0,.8961],73:[0,.68611,.15681,0,.47166],74:[0,.68611,.145,0,.61055],75:[0,.68611,.14208,0,.89499],76:[0,.68611,0,0,.69777],77:[0,.68611,.17208,0,1.07277],78:[0,.68611,.17208,0,.8961],79:[0,.68611,.09062,0,.85499],80:[0,.68611,.0992,0,.78721],81:[.19444,.68611,.09062,0,.85499],82:[0,.68611,.02559,0,.85944],83:[0,.68611,.11264,0,.64999],84:[0,.68611,.12903,0,.7961],85:[0,.68611,.17208,0,.88083],86:[0,.68611,.18625,0,.86555],87:[0,.68611,.18625,0,1.15999],88:[0,.68611,.15681,0,.86555],89:[0,.68611,.19803,0,.86555],90:[0,.68611,.14208,0,.70888],91:[.25,.75,.1875,0,.35611],93:[.25,.75,.09972,0,.35611],94:[0,.69444,.06709,0,.59111],95:[.31,.13444,.09811,0,.59111],97:[0,.44444,.09426,0,.59111],98:[0,.69444,.07861,0,.53222],99:[0,.44444,.05222,0,.53222],100:[0,.69444,.10861,0,.59111],101:[0,.44444,.085,0,.53222],102:[.19444,.69444,.21778,0,.4],103:[.19444,.44444,.105,0,.53222],104:[0,.69444,.09426,0,.59111],105:[0,.69326,.11387,0,.35555],106:[.19444,.69326,.1672,0,.35555],107:[0,.69444,.11111,0,.53222],108:[0,.69444,.10861,0,.29666],109:[0,.44444,.09426,0,.94444],110:[0,.44444,.09426,0,.64999],111:[0,.44444,.07861,0,.59111],112:[.19444,.44444,.07861,0,.59111],113:[.19444,.44444,.105,0,.53222],114:[0,.44444,.11111,0,.50167],115:[0,.44444,.08167,0,.48694],116:[0,.63492,.09639,0,.385],117:[0,.44444,.09426,0,.62055],118:[0,.44444,.11111,0,.53222],119:[0,.44444,.11111,0,.76777],120:[0,.44444,.12583,0,.56055],121:[.19444,.44444,.105,0,.56166],122:[0,.44444,.13889,0,.49055],126:[.35,.34444,.11472,0,.59111],160:[0,0,0,0,.25],168:[0,.69444,.11473,0,.59111],176:[0,.69444,0,0,.94888],184:[.17014,0,0,0,.53222],198:[0,.68611,.11431,0,1.02277],216:[.04861,.73472,.09062,0,.88555],223:[.19444,.69444,.09736,0,.665],230:[0,.44444,.085,0,.82666],248:[.09722,.54167,.09458,0,.59111],305:[0,.44444,.09426,0,.35555],338:[0,.68611,.11431,0,1.14054],339:[0,.44444,.085,0,.82666],567:[.19444,.44444,.04611,0,.385],710:[0,.69444,.06709,0,.59111],711:[0,.63194,.08271,0,.59111],713:[0,.59444,.10444,0,.59111],714:[0,.69444,.08528,0,.59111],715:[0,.69444,0,0,.59111],728:[0,.69444,.10333,0,.59111],729:[0,.69444,.12945,0,.35555],730:[0,.69444,0,0,.94888],732:[0,.69444,.11472,0,.59111],733:[0,.69444,.11472,0,.59111],915:[0,.68611,.12903,0,.69777],916:[0,.68611,0,0,.94444],920:[0,.68611,.09062,0,.88555],923:[0,.68611,0,0,.80666],926:[0,.68611,.15092,0,.76777],928:[0,.68611,.17208,0,.8961],931:[0,.68611,.11431,0,.82666],933:[0,.68611,.10778,0,.88555],934:[0,.68611,.05632,0,.82666],936:[0,.68611,.10778,0,.88555],937:[0,.68611,.0992,0,.82666],8211:[0,.44444,.09811,0,.59111],8212:[0,.44444,.09811,0,1.18221],8216:[0,.69444,.12945,0,.35555],8217:[0,.69444,.12945,0,.35555],8220:[0,.69444,.16772,0,.62055],8221:[0,.69444,.07939,0,.62055]},"Main-Italic":{32:[0,0,0,0,.25],33:[0,.69444,.12417,0,.30667],34:[0,.69444,.06961,0,.51444],35:[.19444,.69444,.06616,0,.81777],37:[.05556,.75,.13639,0,.81777],38:[0,.69444,.09694,0,.76666],39:[0,.69444,.12417,0,.30667],40:[.25,.75,.16194,0,.40889],41:[.25,.75,.03694,0,.40889],42:[0,.75,.14917,0,.51111],43:[.05667,.56167,.03694,0,.76666],44:[.19444,.10556,0,0,.30667],45:[0,.43056,.02826,0,.35778],46:[0,.10556,0,0,.30667],47:[.25,.75,.16194,0,.51111],48:[0,.64444,.13556,0,.51111],49:[0,.64444,.13556,0,.51111],50:[0,.64444,.13556,0,.51111],51:[0,.64444,.13556,0,.51111],52:[.19444,.64444,.13556,0,.51111],53:[0,.64444,.13556,0,.51111],54:[0,.64444,.13556,0,.51111],55:[.19444,.64444,.13556,0,.51111],56:[0,.64444,.13556,0,.51111],57:[0,.64444,.13556,0,.51111],58:[0,.43056,.0582,0,.30667],59:[.19444,.43056,.0582,0,.30667],61:[-.13313,.36687,.06616,0,.76666],63:[0,.69444,.1225,0,.51111],64:[0,.69444,.09597,0,.76666],65:[0,.68333,0,0,.74333],66:[0,.68333,.10257,0,.70389],67:[0,.68333,.14528,0,.71555],68:[0,.68333,.09403,0,.755],69:[0,.68333,.12028,0,.67833],70:[0,.68333,.13305,0,.65277],71:[0,.68333,.08722,0,.77361],72:[0,.68333,.16389,0,.74333],73:[0,.68333,.15806,0,.38555],74:[0,.68333,.14028,0,.525],75:[0,.68333,.14528,0,.76888],76:[0,.68333,0,0,.62722],77:[0,.68333,.16389,0,.89666],78:[0,.68333,.16389,0,.74333],79:[0,.68333,.09403,0,.76666],80:[0,.68333,.10257,0,.67833],81:[.19444,.68333,.09403,0,.76666],82:[0,.68333,.03868,0,.72944],83:[0,.68333,.11972,0,.56222],84:[0,.68333,.13305,0,.71555],85:[0,.68333,.16389,0,.74333],86:[0,.68333,.18361,0,.74333],87:[0,.68333,.18361,0,.99888],88:[0,.68333,.15806,0,.74333],89:[0,.68333,.19383,0,.74333],90:[0,.68333,.14528,0,.61333],91:[.25,.75,.1875,0,.30667],93:[.25,.75,.10528,0,.30667],94:[0,.69444,.06646,0,.51111],95:[.31,.12056,.09208,0,.51111],97:[0,.43056,.07671,0,.51111],98:[0,.69444,.06312,0,.46],99:[0,.43056,.05653,0,.46],100:[0,.69444,.10333,0,.51111],101:[0,.43056,.07514,0,.46],102:[.19444,.69444,.21194,0,.30667],103:[.19444,.43056,.08847,0,.46],104:[0,.69444,.07671,0,.51111],105:[0,.65536,.1019,0,.30667],106:[.19444,.65536,.14467,0,.30667],107:[0,.69444,.10764,0,.46],108:[0,.69444,.10333,0,.25555],109:[0,.43056,.07671,0,.81777],110:[0,.43056,.07671,0,.56222],111:[0,.43056,.06312,0,.51111],112:[.19444,.43056,.06312,0,.51111],113:[.19444,.43056,.08847,0,.46],114:[0,.43056,.10764,0,.42166],115:[0,.43056,.08208,0,.40889],116:[0,.61508,.09486,0,.33222],117:[0,.43056,.07671,0,.53666],118:[0,.43056,.10764,0,.46],119:[0,.43056,.10764,0,.66444],120:[0,.43056,.12042,0,.46389],121:[.19444,.43056,.08847,0,.48555],122:[0,.43056,.12292,0,.40889],126:[.35,.31786,.11585,0,.51111],160:[0,0,0,0,.25],168:[0,.66786,.10474,0,.51111],176:[0,.69444,0,0,.83129],184:[.17014,0,0,0,.46],198:[0,.68333,.12028,0,.88277],216:[.04861,.73194,.09403,0,.76666],223:[.19444,.69444,.10514,0,.53666],230:[0,.43056,.07514,0,.71555],248:[.09722,.52778,.09194,0,.51111],338:[0,.68333,.12028,0,.98499],339:[0,.43056,.07514,0,.71555],710:[0,.69444,.06646,0,.51111],711:[0,.62847,.08295,0,.51111],713:[0,.56167,.10333,0,.51111],714:[0,.69444,.09694,0,.51111],715:[0,.69444,0,0,.51111],728:[0,.69444,.10806,0,.51111],729:[0,.66786,.11752,0,.30667],730:[0,.69444,0,0,.83129],732:[0,.66786,.11585,0,.51111],733:[0,.69444,.1225,0,.51111],915:[0,.68333,.13305,0,.62722],916:[0,.68333,0,0,.81777],920:[0,.68333,.09403,0,.76666],923:[0,.68333,0,0,.69222],926:[0,.68333,.15294,0,.66444],928:[0,.68333,.16389,0,.74333],931:[0,.68333,.12028,0,.71555],933:[0,.68333,.11111,0,.76666],934:[0,.68333,.05986,0,.71555],936:[0,.68333,.11111,0,.76666],937:[0,.68333,.10257,0,.71555],8211:[0,.43056,.09208,0,.51111],8212:[0,.43056,.09208,0,1.02222],8216:[0,.69444,.12417,0,.30667],8217:[0,.69444,.12417,0,.30667],8220:[0,.69444,.1685,0,.51444],8221:[0,.69444,.06961,0,.51444],8463:[0,.68889,0,0,.54028]},"Main-Regular":{32:[0,0,0,0,.25],33:[0,.69444,0,0,.27778],34:[0,.69444,0,0,.5],35:[.19444,.69444,0,0,.83334],36:[.05556,.75,0,0,.5],37:[.05556,.75,0,0,.83334],38:[0,.69444,0,0,.77778],39:[0,.69444,0,0,.27778],40:[.25,.75,0,0,.38889],41:[.25,.75,0,0,.38889],42:[0,.75,0,0,.5],43:[.08333,.58333,0,0,.77778],44:[.19444,.10556,0,0,.27778],45:[0,.43056,0,0,.33333],46:[0,.10556,0,0,.27778],47:[.25,.75,0,0,.5],48:[0,.64444,0,0,.5],49:[0,.64444,0,0,.5],50:[0,.64444,0,0,.5],51:[0,.64444,0,0,.5],52:[0,.64444,0,0,.5],53:[0,.64444,0,0,.5],54:[0,.64444,0,0,.5],55:[0,.64444,0,0,.5],56:[0,.64444,0,0,.5],57:[0,.64444,0,0,.5],58:[0,.43056,0,0,.27778],59:[.19444,.43056,0,0,.27778],60:[.0391,.5391,0,0,.77778],61:[-.13313,.36687,0,0,.77778],62:[.0391,.5391,0,0,.77778],63:[0,.69444,0,0,.47222],64:[0,.69444,0,0,.77778],65:[0,.68333,0,0,.75],66:[0,.68333,0,0,.70834],67:[0,.68333,0,0,.72222],68:[0,.68333,0,0,.76389],69:[0,.68333,0,0,.68056],70:[0,.68333,0,0,.65278],71:[0,.68333,0,0,.78472],72:[0,.68333,0,0,.75],73:[0,.68333,0,0,.36111],74:[0,.68333,0,0,.51389],75:[0,.68333,0,0,.77778],76:[0,.68333,0,0,.625],77:[0,.68333,0,0,.91667],78:[0,.68333,0,0,.75],79:[0,.68333,0,0,.77778],80:[0,.68333,0,0,.68056],81:[.19444,.68333,0,0,.77778],82:[0,.68333,0,0,.73611],83:[0,.68333,0,0,.55556],84:[0,.68333,0,0,.72222],85:[0,.68333,0,0,.75],86:[0,.68333,.01389,0,.75],87:[0,.68333,.01389,0,1.02778],88:[0,.68333,0,0,.75],89:[0,.68333,.025,0,.75],90:[0,.68333,0,0,.61111],91:[.25,.75,0,0,.27778],92:[.25,.75,0,0,.5],93:[.25,.75,0,0,.27778],94:[0,.69444,0,0,.5],95:[.31,.12056,.02778,0,.5],97:[0,.43056,0,0,.5],98:[0,.69444,0,0,.55556],99:[0,.43056,0,0,.44445],100:[0,.69444,0,0,.55556],101:[0,.43056,0,0,.44445],102:[0,.69444,.07778,0,.30556],103:[.19444,.43056,.01389,0,.5],104:[0,.69444,0,0,.55556],105:[0,.66786,0,0,.27778],106:[.19444,.66786,0,0,.30556],107:[0,.69444,0,0,.52778],108:[0,.69444,0,0,.27778],109:[0,.43056,0,0,.83334],110:[0,.43056,0,0,.55556],111:[0,.43056,0,0,.5],112:[.19444,.43056,0,0,.55556],113:[.19444,.43056,0,0,.52778],114:[0,.43056,0,0,.39167],115:[0,.43056,0,0,.39445],116:[0,.61508,0,0,.38889],117:[0,.43056,0,0,.55556],118:[0,.43056,.01389,0,.52778],119:[0,.43056,.01389,0,.72222],120:[0,.43056,0,0,.52778],121:[.19444,.43056,.01389,0,.52778],122:[0,.43056,0,0,.44445],123:[.25,.75,0,0,.5],124:[.25,.75,0,0,.27778],125:[.25,.75,0,0,.5],126:[.35,.31786,0,0,.5],160:[0,0,0,0,.25],163:[0,.69444,0,0,.76909],167:[.19444,.69444,0,0,.44445],168:[0,.66786,0,0,.5],172:[0,.43056,0,0,.66667],176:[0,.69444,0,0,.75],177:[.08333,.58333,0,0,.77778],182:[.19444,.69444,0,0,.61111],184:[.17014,0,0,0,.44445],198:[0,.68333,0,0,.90278],215:[.08333,.58333,0,0,.77778],216:[.04861,.73194,0,0,.77778],223:[0,.69444,0,0,.5],230:[0,.43056,0,0,.72222],247:[.08333,.58333,0,0,.77778],248:[.09722,.52778,0,0,.5],305:[0,.43056,0,0,.27778],338:[0,.68333,0,0,1.01389],339:[0,.43056,0,0,.77778],567:[.19444,.43056,0,0,.30556],710:[0,.69444,0,0,.5],711:[0,.62847,0,0,.5],713:[0,.56778,0,0,.5],714:[0,.69444,0,0,.5],715:[0,.69444,0,0,.5],728:[0,.69444,0,0,.5],729:[0,.66786,0,0,.27778],730:[0,.69444,0,0,.75],732:[0,.66786,0,0,.5],733:[0,.69444,0,0,.5],915:[0,.68333,0,0,.625],916:[0,.68333,0,0,.83334],920:[0,.68333,0,0,.77778],923:[0,.68333,0,0,.69445],926:[0,.68333,0,0,.66667],928:[0,.68333,0,0,.75],931:[0,.68333,0,0,.72222],933:[0,.68333,0,0,.77778],934:[0,.68333,0,0,.72222],936:[0,.68333,0,0,.77778],937:[0,.68333,0,0,.72222],8211:[0,.43056,.02778,0,.5],8212:[0,.43056,.02778,0,1],8216:[0,.69444,0,0,.27778],8217:[0,.69444,0,0,.27778],8220:[0,.69444,0,0,.5],8221:[0,.69444,0,0,.5],8224:[.19444,.69444,0,0,.44445],8225:[.19444,.69444,0,0,.44445],8230:[0,.123,0,0,1.172],8242:[0,.55556,0,0,.275],8407:[0,.71444,.15382,0,.5],8463:[0,.68889,0,0,.54028],8465:[0,.69444,0,0,.72222],8467:[0,.69444,0,.11111,.41667],8472:[.19444,.43056,0,.11111,.63646],8476:[0,.69444,0,0,.72222],8501:[0,.69444,0,0,.61111],8592:[-.13313,.36687,0,0,1],8593:[.19444,.69444,0,0,.5],8594:[-.13313,.36687,0,0,1],8595:[.19444,.69444,0,0,.5],8596:[-.13313,.36687,0,0,1],8597:[.25,.75,0,0,.5],8598:[.19444,.69444,0,0,1],8599:[.19444,.69444,0,0,1],8600:[.19444,.69444,0,0,1],8601:[.19444,.69444,0,0,1],8614:[.011,.511,0,0,1],8617:[.011,.511,0,0,1.126],8618:[.011,.511,0,0,1.126],8636:[-.13313,.36687,0,0,1],8637:[-.13313,.36687,0,0,1],8640:[-.13313,.36687,0,0,1],8641:[-.13313,.36687,0,0,1],8652:[.011,.671,0,0,1],8656:[-.13313,.36687,0,0,1],8657:[.19444,.69444,0,0,.61111],8658:[-.13313,.36687,0,0,1],8659:[.19444,.69444,0,0,.61111],8660:[-.13313,.36687,0,0,1],8661:[.25,.75,0,0,.61111],8704:[0,.69444,0,0,.55556],8706:[0,.69444,.05556,.08334,.5309],8707:[0,.69444,0,0,.55556],8709:[.05556,.75,0,0,.5],8711:[0,.68333,0,0,.83334],8712:[.0391,.5391,0,0,.66667],8715:[.0391,.5391,0,0,.66667],8722:[.08333,.58333,0,0,.77778],8723:[.08333,.58333,0,0,.77778],8725:[.25,.75,0,0,.5],8726:[.25,.75,0,0,.5],8727:[-.03472,.46528,0,0,.5],8728:[-.05555,.44445,0,0,.5],8729:[-.05555,.44445,0,0,.5],8730:[.2,.8,0,0,.83334],8733:[0,.43056,0,0,.77778],8734:[0,.43056,0,0,1],8736:[0,.69224,0,0,.72222],8739:[.25,.75,0,0,.27778],8741:[.25,.75,0,0,.5],8743:[0,.55556,0,0,.66667],8744:[0,.55556,0,0,.66667],8745:[0,.55556,0,0,.66667],8746:[0,.55556,0,0,.66667],8747:[.19444,.69444,.11111,0,.41667],8764:[-.13313,.36687,0,0,.77778],8768:[.19444,.69444,0,0,.27778],8771:[-.03625,.46375,0,0,.77778],8773:[-.022,.589,0,0,.778],8776:[-.01688,.48312,0,0,.77778],8781:[-.03625,.46375,0,0,.77778],8784:[-.133,.673,0,0,.778],8801:[-.03625,.46375,0,0,.77778],8804:[.13597,.63597,0,0,.77778],8805:[.13597,.63597,0,0,.77778],8810:[.0391,.5391,0,0,1],8811:[.0391,.5391,0,0,1],8826:[.0391,.5391,0,0,.77778],8827:[.0391,.5391,0,0,.77778],8834:[.0391,.5391,0,0,.77778],8835:[.0391,.5391,0,0,.77778],8838:[.13597,.63597,0,0,.77778],8839:[.13597,.63597,0,0,.77778],8846:[0,.55556,0,0,.66667],8849:[.13597,.63597,0,0,.77778],8850:[.13597,.63597,0,0,.77778],8851:[0,.55556,0,0,.66667],8852:[0,.55556,0,0,.66667],8853:[.08333,.58333,0,0,.77778],8854:[.08333,.58333,0,0,.77778],8855:[.08333,.58333,0,0,.77778],8856:[.08333,.58333,0,0,.77778],8857:[.08333,.58333,0,0,.77778],8866:[0,.69444,0,0,.61111],8867:[0,.69444,0,0,.61111],8868:[0,.69444,0,0,.77778],8869:[0,.69444,0,0,.77778],8872:[.249,.75,0,0,.867],8900:[-.05555,.44445,0,0,.5],8901:[-.05555,.44445,0,0,.27778],8902:[-.03472,.46528,0,0,.5],8904:[.005,.505,0,0,.9],8942:[.03,.903,0,0,.278],8943:[-.19,.313,0,0,1.172],8945:[-.1,.823,0,0,1.282],8968:[.25,.75,0,0,.44445],8969:[.25,.75,0,0,.44445],8970:[.25,.75,0,0,.44445],8971:[.25,.75,0,0,.44445],8994:[-.14236,.35764,0,0,1],8995:[-.14236,.35764,0,0,1],9136:[.244,.744,0,0,.412],9137:[.244,.745,0,0,.412],9651:[.19444,.69444,0,0,.88889],9657:[-.03472,.46528,0,0,.5],9661:[.19444,.69444,0,0,.88889],9667:[-.03472,.46528,0,0,.5],9711:[.19444,.69444,0,0,1],9824:[.12963,.69444,0,0,.77778],9825:[.12963,.69444,0,0,.77778],9826:[.12963,.69444,0,0,.77778],9827:[.12963,.69444,0,0,.77778],9837:[0,.75,0,0,.38889],9838:[.19444,.69444,0,0,.38889],9839:[.19444,.69444,0,0,.38889],10216:[.25,.75,0,0,.38889],10217:[.25,.75,0,0,.38889],10222:[.244,.744,0,0,.412],10223:[.244,.745,0,0,.412],10229:[.011,.511,0,0,1.609],10230:[.011,.511,0,0,1.638],10231:[.011,.511,0,0,1.859],10232:[.024,.525,0,0,1.609],10233:[.024,.525,0,0,1.638],10234:[.024,.525,0,0,1.858],10236:[.011,.511,0,0,1.638],10815:[0,.68333,0,0,.75],10927:[.13597,.63597,0,0,.77778],10928:[.13597,.63597,0,0,.77778],57376:[.19444,.69444,0,0,0]},"Math-BoldItalic":{32:[0,0,0,0,.25],48:[0,.44444,0,0,.575],49:[0,.44444,0,0,.575],50:[0,.44444,0,0,.575],51:[.19444,.44444,0,0,.575],52:[.19444,.44444,0,0,.575],53:[.19444,.44444,0,0,.575],54:[0,.64444,0,0,.575],55:[.19444,.44444,0,0,.575],56:[0,.64444,0,0,.575],57:[.19444,.44444,0,0,.575],65:[0,.68611,0,0,.86944],66:[0,.68611,.04835,0,.8664],67:[0,.68611,.06979,0,.81694],68:[0,.68611,.03194,0,.93812],69:[0,.68611,.05451,0,.81007],70:[0,.68611,.15972,0,.68889],71:[0,.68611,0,0,.88673],72:[0,.68611,.08229,0,.98229],73:[0,.68611,.07778,0,.51111],74:[0,.68611,.10069,0,.63125],75:[0,.68611,.06979,0,.97118],76:[0,.68611,0,0,.75555],77:[0,.68611,.11424,0,1.14201],78:[0,.68611,.11424,0,.95034],79:[0,.68611,.03194,0,.83666],80:[0,.68611,.15972,0,.72309],81:[.19444,.68611,0,0,.86861],82:[0,.68611,.00421,0,.87235],83:[0,.68611,.05382,0,.69271],84:[0,.68611,.15972,0,.63663],85:[0,.68611,.11424,0,.80027],86:[0,.68611,.25555,0,.67778],87:[0,.68611,.15972,0,1.09305],88:[0,.68611,.07778,0,.94722],89:[0,.68611,.25555,0,.67458],90:[0,.68611,.06979,0,.77257],97:[0,.44444,0,0,.63287],98:[0,.69444,0,0,.52083],99:[0,.44444,0,0,.51342],100:[0,.69444,0,0,.60972],101:[0,.44444,0,0,.55361],102:[.19444,.69444,.11042,0,.56806],103:[.19444,.44444,.03704,0,.5449],104:[0,.69444,0,0,.66759],105:[0,.69326,0,0,.4048],106:[.19444,.69326,.0622,0,.47083],107:[0,.69444,.01852,0,.6037],108:[0,.69444,.0088,0,.34815],109:[0,.44444,0,0,1.0324],110:[0,.44444,0,0,.71296],111:[0,.44444,0,0,.58472],112:[.19444,.44444,0,0,.60092],113:[.19444,.44444,.03704,0,.54213],114:[0,.44444,.03194,0,.5287],115:[0,.44444,0,0,.53125],116:[0,.63492,0,0,.41528],117:[0,.44444,0,0,.68102],118:[0,.44444,.03704,0,.56666],119:[0,.44444,.02778,0,.83148],120:[0,.44444,0,0,.65903],121:[.19444,.44444,.03704,0,.59028],122:[0,.44444,.04213,0,.55509],160:[0,0,0,0,.25],915:[0,.68611,.15972,0,.65694],916:[0,.68611,0,0,.95833],920:[0,.68611,.03194,0,.86722],923:[0,.68611,0,0,.80555],926:[0,.68611,.07458,0,.84125],928:[0,.68611,.08229,0,.98229],931:[0,.68611,.05451,0,.88507],933:[0,.68611,.15972,0,.67083],934:[0,.68611,0,0,.76666],936:[0,.68611,.11653,0,.71402],937:[0,.68611,.04835,0,.8789],945:[0,.44444,0,0,.76064],946:[.19444,.69444,.03403,0,.65972],947:[.19444,.44444,.06389,0,.59003],948:[0,.69444,.03819,0,.52222],949:[0,.44444,0,0,.52882],950:[.19444,.69444,.06215,0,.50833],951:[.19444,.44444,.03704,0,.6],952:[0,.69444,.03194,0,.5618],953:[0,.44444,0,0,.41204],954:[0,.44444,0,0,.66759],955:[0,.69444,0,0,.67083],956:[.19444,.44444,0,0,.70787],957:[0,.44444,.06898,0,.57685],958:[.19444,.69444,.03021,0,.50833],959:[0,.44444,0,0,.58472],960:[0,.44444,.03704,0,.68241],961:[.19444,.44444,0,0,.6118],962:[.09722,.44444,.07917,0,.42361],963:[0,.44444,.03704,0,.68588],964:[0,.44444,.13472,0,.52083],965:[0,.44444,.03704,0,.63055],966:[.19444,.44444,0,0,.74722],967:[.19444,.44444,0,0,.71805],968:[.19444,.69444,.03704,0,.75833],969:[0,.44444,.03704,0,.71782],977:[0,.69444,0,0,.69155],981:[.19444,.69444,0,0,.7125],982:[0,.44444,.03194,0,.975],1009:[.19444,.44444,0,0,.6118],1013:[0,.44444,0,0,.48333],57649:[0,.44444,0,0,.39352],57911:[.19444,.44444,0,0,.43889]},"Math-Italic":{32:[0,0,0,0,.25],48:[0,.43056,0,0,.5],49:[0,.43056,0,0,.5],50:[0,.43056,0,0,.5],51:[.19444,.43056,0,0,.5],52:[.19444,.43056,0,0,.5],53:[.19444,.43056,0,0,.5],54:[0,.64444,0,0,.5],55:[.19444,.43056,0,0,.5],56:[0,.64444,0,0,.5],57:[.19444,.43056,0,0,.5],65:[0,.68333,0,.13889,.75],66:[0,.68333,.05017,.08334,.75851],67:[0,.68333,.07153,.08334,.71472],68:[0,.68333,.02778,.05556,.82792],69:[0,.68333,.05764,.08334,.7382],70:[0,.68333,.13889,.08334,.64306],71:[0,.68333,0,.08334,.78625],72:[0,.68333,.08125,.05556,.83125],73:[0,.68333,.07847,.11111,.43958],74:[0,.68333,.09618,.16667,.55451],75:[0,.68333,.07153,.05556,.84931],76:[0,.68333,0,.02778,.68056],77:[0,.68333,.10903,.08334,.97014],78:[0,.68333,.10903,.08334,.80347],79:[0,.68333,.02778,.08334,.76278],80:[0,.68333,.13889,.08334,.64201],81:[.19444,.68333,0,.08334,.79056],82:[0,.68333,.00773,.08334,.75929],83:[0,.68333,.05764,.08334,.6132],84:[0,.68333,.13889,.08334,.58438],85:[0,.68333,.10903,.02778,.68278],86:[0,.68333,.22222,0,.58333],87:[0,.68333,.13889,0,.94445],88:[0,.68333,.07847,.08334,.82847],89:[0,.68333,.22222,0,.58056],90:[0,.68333,.07153,.08334,.68264],97:[0,.43056,0,0,.52859],98:[0,.69444,0,0,.42917],99:[0,.43056,0,.05556,.43276],100:[0,.69444,0,.16667,.52049],101:[0,.43056,0,.05556,.46563],102:[.19444,.69444,.10764,.16667,.48959],103:[.19444,.43056,.03588,.02778,.47697],104:[0,.69444,0,0,.57616],105:[0,.65952,0,0,.34451],106:[.19444,.65952,.05724,0,.41181],107:[0,.69444,.03148,0,.5206],108:[0,.69444,.01968,.08334,.29838],109:[0,.43056,0,0,.87801],110:[0,.43056,0,0,.60023],111:[0,.43056,0,.05556,.48472],112:[.19444,.43056,0,.08334,.50313],113:[.19444,.43056,.03588,.08334,.44641],114:[0,.43056,.02778,.05556,.45116],115:[0,.43056,0,.05556,.46875],116:[0,.61508,0,.08334,.36111],117:[0,.43056,0,.02778,.57246],118:[0,.43056,.03588,.02778,.48472],119:[0,.43056,.02691,.08334,.71592],120:[0,.43056,0,.02778,.57153],121:[.19444,.43056,.03588,.05556,.49028],122:[0,.43056,.04398,.05556,.46505],160:[0,0,0,0,.25],915:[0,.68333,.13889,.08334,.61528],916:[0,.68333,0,.16667,.83334],920:[0,.68333,.02778,.08334,.76278],923:[0,.68333,0,.16667,.69445],926:[0,.68333,.07569,.08334,.74236],928:[0,.68333,.08125,.05556,.83125],931:[0,.68333,.05764,.08334,.77986],933:[0,.68333,.13889,.05556,.58333],934:[0,.68333,0,.08334,.66667],936:[0,.68333,.11,.05556,.61222],937:[0,.68333,.05017,.08334,.7724],945:[0,.43056,.0037,.02778,.6397],946:[.19444,.69444,.05278,.08334,.56563],947:[.19444,.43056,.05556,0,.51773],948:[0,.69444,.03785,.05556,.44444],949:[0,.43056,0,.08334,.46632],950:[.19444,.69444,.07378,.08334,.4375],951:[.19444,.43056,.03588,.05556,.49653],952:[0,.69444,.02778,.08334,.46944],953:[0,.43056,0,.05556,.35394],954:[0,.43056,0,0,.57616],955:[0,.69444,0,0,.58334],956:[.19444,.43056,0,.02778,.60255],957:[0,.43056,.06366,.02778,.49398],958:[.19444,.69444,.04601,.11111,.4375],959:[0,.43056,0,.05556,.48472],960:[0,.43056,.03588,0,.57003],961:[.19444,.43056,0,.08334,.51702],962:[.09722,.43056,.07986,.08334,.36285],963:[0,.43056,.03588,0,.57141],964:[0,.43056,.1132,.02778,.43715],965:[0,.43056,.03588,.02778,.54028],966:[.19444,.43056,0,.08334,.65417],967:[.19444,.43056,0,.05556,.62569],968:[.19444,.69444,.03588,.11111,.65139],969:[0,.43056,.03588,0,.62245],977:[0,.69444,0,.08334,.59144],981:[.19444,.69444,0,.08334,.59583],982:[0,.43056,.02778,0,.82813],1009:[.19444,.43056,0,.08334,.51702],1013:[0,.43056,0,.05556,.4059],57649:[0,.43056,0,.02778,.32246],57911:[.19444,.43056,0,.08334,.38403]},"SansSerif-Bold":{32:[0,0,0,0,.25],33:[0,.69444,0,0,.36667],34:[0,.69444,0,0,.55834],35:[.19444,.69444,0,0,.91667],36:[.05556,.75,0,0,.55],37:[.05556,.75,0,0,1.02912],38:[0,.69444,0,0,.83056],39:[0,.69444,0,0,.30556],40:[.25,.75,0,0,.42778],41:[.25,.75,0,0,.42778],42:[0,.75,0,0,.55],43:[.11667,.61667,0,0,.85556],44:[.10556,.13056,0,0,.30556],45:[0,.45833,0,0,.36667],46:[0,.13056,0,0,.30556],47:[.25,.75,0,0,.55],48:[0,.69444,0,0,.55],49:[0,.69444,0,0,.55],50:[0,.69444,0,0,.55],51:[0,.69444,0,0,.55],52:[0,.69444,0,0,.55],53:[0,.69444,0,0,.55],54:[0,.69444,0,0,.55],55:[0,.69444,0,0,.55],56:[0,.69444,0,0,.55],57:[0,.69444,0,0,.55],58:[0,.45833,0,0,.30556],59:[.10556,.45833,0,0,.30556],61:[-.09375,.40625,0,0,.85556],63:[0,.69444,0,0,.51945],64:[0,.69444,0,0,.73334],65:[0,.69444,0,0,.73334],66:[0,.69444,0,0,.73334],67:[0,.69444,0,0,.70278],68:[0,.69444,0,0,.79445],69:[0,.69444,0,0,.64167],70:[0,.69444,0,0,.61111],71:[0,.69444,0,0,.73334],72:[0,.69444,0,0,.79445],73:[0,.69444,0,0,.33056],74:[0,.69444,0,0,.51945],75:[0,.69444,0,0,.76389],76:[0,.69444,0,0,.58056],77:[0,.69444,0,0,.97778],78:[0,.69444,0,0,.79445],79:[0,.69444,0,0,.79445],80:[0,.69444,0,0,.70278],81:[.10556,.69444,0,0,.79445],82:[0,.69444,0,0,.70278],83:[0,.69444,0,0,.61111],84:[0,.69444,0,0,.73334],85:[0,.69444,0,0,.76389],86:[0,.69444,.01528,0,.73334],87:[0,.69444,.01528,0,1.03889],88:[0,.69444,0,0,.73334],89:[0,.69444,.0275,0,.73334],90:[0,.69444,0,0,.67223],91:[.25,.75,0,0,.34306],93:[.25,.75,0,0,.34306],94:[0,.69444,0,0,.55],95:[.35,.10833,.03056,0,.55],97:[0,.45833,0,0,.525],98:[0,.69444,0,0,.56111],99:[0,.45833,0,0,.48889],100:[0,.69444,0,0,.56111],101:[0,.45833,0,0,.51111],102:[0,.69444,.07639,0,.33611],103:[.19444,.45833,.01528,0,.55],104:[0,.69444,0,0,.56111],105:[0,.69444,0,0,.25556],106:[.19444,.69444,0,0,.28611],107:[0,.69444,0,0,.53056],108:[0,.69444,0,0,.25556],109:[0,.45833,0,0,.86667],110:[0,.45833,0,0,.56111],111:[0,.45833,0,0,.55],112:[.19444,.45833,0,0,.56111],113:[.19444,.45833,0,0,.56111],114:[0,.45833,.01528,0,.37222],115:[0,.45833,0,0,.42167],116:[0,.58929,0,0,.40417],117:[0,.45833,0,0,.56111],118:[0,.45833,.01528,0,.5],119:[0,.45833,.01528,0,.74445],120:[0,.45833,0,0,.5],121:[.19444,.45833,.01528,0,.5],122:[0,.45833,0,0,.47639],126:[.35,.34444,0,0,.55],160:[0,0,0,0,.25],168:[0,.69444,0,0,.55],176:[0,.69444,0,0,.73334],180:[0,.69444,0,0,.55],184:[.17014,0,0,0,.48889],305:[0,.45833,0,0,.25556],567:[.19444,.45833,0,0,.28611],710:[0,.69444,0,0,.55],711:[0,.63542,0,0,.55],713:[0,.63778,0,0,.55],728:[0,.69444,0,0,.55],729:[0,.69444,0,0,.30556],730:[0,.69444,0,0,.73334],732:[0,.69444,0,0,.55],733:[0,.69444,0,0,.55],915:[0,.69444,0,0,.58056],916:[0,.69444,0,0,.91667],920:[0,.69444,0,0,.85556],923:[0,.69444,0,0,.67223],926:[0,.69444,0,0,.73334],928:[0,.69444,0,0,.79445],931:[0,.69444,0,0,.79445],933:[0,.69444,0,0,.85556],934:[0,.69444,0,0,.79445],936:[0,.69444,0,0,.85556],937:[0,.69444,0,0,.79445],8211:[0,.45833,.03056,0,.55],8212:[0,.45833,.03056,0,1.10001],8216:[0,.69444,0,0,.30556],8217:[0,.69444,0,0,.30556],8220:[0,.69444,0,0,.55834],8221:[0,.69444,0,0,.55834]},"SansSerif-Italic":{32:[0,0,0,0,.25],33:[0,.69444,.05733,0,.31945],34:[0,.69444,.00316,0,.5],35:[.19444,.69444,.05087,0,.83334],36:[.05556,.75,.11156,0,.5],37:[.05556,.75,.03126,0,.83334],38:[0,.69444,.03058,0,.75834],39:[0,.69444,.07816,0,.27778],40:[.25,.75,.13164,0,.38889],41:[.25,.75,.02536,0,.38889],42:[0,.75,.11775,0,.5],43:[.08333,.58333,.02536,0,.77778],44:[.125,.08333,0,0,.27778],45:[0,.44444,.01946,0,.33333],46:[0,.08333,0,0,.27778],47:[.25,.75,.13164,0,.5],48:[0,.65556,.11156,0,.5],49:[0,.65556,.11156,0,.5],50:[0,.65556,.11156,0,.5],51:[0,.65556,.11156,0,.5],52:[0,.65556,.11156,0,.5],53:[0,.65556,.11156,0,.5],54:[0,.65556,.11156,0,.5],55:[0,.65556,.11156,0,.5],56:[0,.65556,.11156,0,.5],57:[0,.65556,.11156,0,.5],58:[0,.44444,.02502,0,.27778],59:[.125,.44444,.02502,0,.27778],61:[-.13,.37,.05087,0,.77778],63:[0,.69444,.11809,0,.47222],64:[0,.69444,.07555,0,.66667],65:[0,.69444,0,0,.66667],66:[0,.69444,.08293,0,.66667],67:[0,.69444,.11983,0,.63889],68:[0,.69444,.07555,0,.72223],69:[0,.69444,.11983,0,.59722],70:[0,.69444,.13372,0,.56945],71:[0,.69444,.11983,0,.66667],72:[0,.69444,.08094,0,.70834],73:[0,.69444,.13372,0,.27778],74:[0,.69444,.08094,0,.47222],75:[0,.69444,.11983,0,.69445],76:[0,.69444,0,0,.54167],77:[0,.69444,.08094,0,.875],78:[0,.69444,.08094,0,.70834],79:[0,.69444,.07555,0,.73611],80:[0,.69444,.08293,0,.63889],81:[.125,.69444,.07555,0,.73611],82:[0,.69444,.08293,0,.64584],83:[0,.69444,.09205,0,.55556],84:[0,.69444,.13372,0,.68056],85:[0,.69444,.08094,0,.6875],86:[0,.69444,.1615,0,.66667],87:[0,.69444,.1615,0,.94445],88:[0,.69444,.13372,0,.66667],89:[0,.69444,.17261,0,.66667],90:[0,.69444,.11983,0,.61111],91:[.25,.75,.15942,0,.28889],93:[.25,.75,.08719,0,.28889],94:[0,.69444,.0799,0,.5],95:[.35,.09444,.08616,0,.5],97:[0,.44444,.00981,0,.48056],98:[0,.69444,.03057,0,.51667],99:[0,.44444,.08336,0,.44445],100:[0,.69444,.09483,0,.51667],101:[0,.44444,.06778,0,.44445],102:[0,.69444,.21705,0,.30556],103:[.19444,.44444,.10836,0,.5],104:[0,.69444,.01778,0,.51667],105:[0,.67937,.09718,0,.23889],106:[.19444,.67937,.09162,0,.26667],107:[0,.69444,.08336,0,.48889],108:[0,.69444,.09483,0,.23889],109:[0,.44444,.01778,0,.79445],110:[0,.44444,.01778,0,.51667],111:[0,.44444,.06613,0,.5],112:[.19444,.44444,.0389,0,.51667],113:[.19444,.44444,.04169,0,.51667],114:[0,.44444,.10836,0,.34167],115:[0,.44444,.0778,0,.38333],116:[0,.57143,.07225,0,.36111],117:[0,.44444,.04169,0,.51667],118:[0,.44444,.10836,0,.46111],119:[0,.44444,.10836,0,.68334],120:[0,.44444,.09169,0,.46111],121:[.19444,.44444,.10836,0,.46111],122:[0,.44444,.08752,0,.43472],126:[.35,.32659,.08826,0,.5],160:[0,0,0,0,.25],168:[0,.67937,.06385,0,.5],176:[0,.69444,0,0,.73752],184:[.17014,0,0,0,.44445],305:[0,.44444,.04169,0,.23889],567:[.19444,.44444,.04169,0,.26667],710:[0,.69444,.0799,0,.5],711:[0,.63194,.08432,0,.5],713:[0,.60889,.08776,0,.5],714:[0,.69444,.09205,0,.5],715:[0,.69444,0,0,.5],728:[0,.69444,.09483,0,.5],729:[0,.67937,.07774,0,.27778],730:[0,.69444,0,0,.73752],732:[0,.67659,.08826,0,.5],733:[0,.69444,.09205,0,.5],915:[0,.69444,.13372,0,.54167],916:[0,.69444,0,0,.83334],920:[0,.69444,.07555,0,.77778],923:[0,.69444,0,0,.61111],926:[0,.69444,.12816,0,.66667],928:[0,.69444,.08094,0,.70834],931:[0,.69444,.11983,0,.72222],933:[0,.69444,.09031,0,.77778],934:[0,.69444,.04603,0,.72222],936:[0,.69444,.09031,0,.77778],937:[0,.69444,.08293,0,.72222],8211:[0,.44444,.08616,0,.5],8212:[0,.44444,.08616,0,1],8216:[0,.69444,.07816,0,.27778],8217:[0,.69444,.07816,0,.27778],8220:[0,.69444,.14205,0,.5],8221:[0,.69444,.00316,0,.5]},"SansSerif-Regular":{32:[0,0,0,0,.25],33:[0,.69444,0,0,.31945],34:[0,.69444,0,0,.5],35:[.19444,.69444,0,0,.83334],36:[.05556,.75,0,0,.5],37:[.05556,.75,0,0,.83334],38:[0,.69444,0,0,.75834],39:[0,.69444,0,0,.27778],40:[.25,.75,0,0,.38889],41:[.25,.75,0,0,.38889],42:[0,.75,0,0,.5],43:[.08333,.58333,0,0,.77778],44:[.125,.08333,0,0,.27778],45:[0,.44444,0,0,.33333],46:[0,.08333,0,0,.27778],47:[.25,.75,0,0,.5],48:[0,.65556,0,0,.5],49:[0,.65556,0,0,.5],50:[0,.65556,0,0,.5],51:[0,.65556,0,0,.5],52:[0,.65556,0,0,.5],53:[0,.65556,0,0,.5],54:[0,.65556,0,0,.5],55:[0,.65556,0,0,.5],56:[0,.65556,0,0,.5],57:[0,.65556,0,0,.5],58:[0,.44444,0,0,.27778],59:[.125,.44444,0,0,.27778],61:[-.13,.37,0,0,.77778],63:[0,.69444,0,0,.47222],64:[0,.69444,0,0,.66667],65:[0,.69444,0,0,.66667],66:[0,.69444,0,0,.66667],67:[0,.69444,0,0,.63889],68:[0,.69444,0,0,.72223],69:[0,.69444,0,0,.59722],70:[0,.69444,0,0,.56945],71:[0,.69444,0,0,.66667],72:[0,.69444,0,0,.70834],73:[0,.69444,0,0,.27778],74:[0,.69444,0,0,.47222],75:[0,.69444,0,0,.69445],76:[0,.69444,0,0,.54167],77:[0,.69444,0,0,.875],78:[0,.69444,0,0,.70834],79:[0,.69444,0,0,.73611],80:[0,.69444,0,0,.63889],81:[.125,.69444,0,0,.73611],82:[0,.69444,0,0,.64584],83:[0,.69444,0,0,.55556],84:[0,.69444,0,0,.68056],85:[0,.69444,0,0,.6875],86:[0,.69444,.01389,0,.66667],87:[0,.69444,.01389,0,.94445],88:[0,.69444,0,0,.66667],89:[0,.69444,.025,0,.66667],90:[0,.69444,0,0,.61111],91:[.25,.75,0,0,.28889],93:[.25,.75,0,0,.28889],94:[0,.69444,0,0,.5],95:[.35,.09444,.02778,0,.5],97:[0,.44444,0,0,.48056],98:[0,.69444,0,0,.51667],99:[0,.44444,0,0,.44445],100:[0,.69444,0,0,.51667],101:[0,.44444,0,0,.44445],102:[0,.69444,.06944,0,.30556],103:[.19444,.44444,.01389,0,.5],104:[0,.69444,0,0,.51667],105:[0,.67937,0,0,.23889],106:[.19444,.67937,0,0,.26667],107:[0,.69444,0,0,.48889],108:[0,.69444,0,0,.23889],109:[0,.44444,0,0,.79445],110:[0,.44444,0,0,.51667],111:[0,.44444,0,0,.5],112:[.19444,.44444,0,0,.51667],113:[.19444,.44444,0,0,.51667],114:[0,.44444,.01389,0,.34167],115:[0,.44444,0,0,.38333],116:[0,.57143,0,0,.36111],117:[0,.44444,0,0,.51667],118:[0,.44444,.01389,0,.46111],119:[0,.44444,.01389,0,.68334],120:[0,.44444,0,0,.46111],121:[.19444,.44444,.01389,0,.46111],122:[0,.44444,0,0,.43472],126:[.35,.32659,0,0,.5],160:[0,0,0,0,.25],168:[0,.67937,0,0,.5],176:[0,.69444,0,0,.66667],184:[.17014,0,0,0,.44445],305:[0,.44444,0,0,.23889],567:[.19444,.44444,0,0,.26667],710:[0,.69444,0,0,.5],711:[0,.63194,0,0,.5],713:[0,.60889,0,0,.5],714:[0,.69444,0,0,.5],715:[0,.69444,0,0,.5],728:[0,.69444,0,0,.5],729:[0,.67937,0,0,.27778],730:[0,.69444,0,0,.66667],732:[0,.67659,0,0,.5],733:[0,.69444,0,0,.5],915:[0,.69444,0,0,.54167],916:[0,.69444,0,0,.83334],920:[0,.69444,0,0,.77778],923:[0,.69444,0,0,.61111],926:[0,.69444,0,0,.66667],928:[0,.69444,0,0,.70834],931:[0,.69444,0,0,.72222],933:[0,.69444,0,0,.77778],934:[0,.69444,0,0,.72222],936:[0,.69444,0,0,.77778],937:[0,.69444,0,0,.72222],8211:[0,.44444,.02778,0,.5],8212:[0,.44444,.02778,0,1],8216:[0,.69444,0,0,.27778],8217:[0,.69444,0,0,.27778],8220:[0,.69444,0,0,.5],8221:[0,.69444,0,0,.5]},"Script-Regular":{32:[0,0,0,0,.25],65:[0,.7,.22925,0,.80253],66:[0,.7,.04087,0,.90757],67:[0,.7,.1689,0,.66619],68:[0,.7,.09371,0,.77443],69:[0,.7,.18583,0,.56162],70:[0,.7,.13634,0,.89544],71:[0,.7,.17322,0,.60961],72:[0,.7,.29694,0,.96919],73:[0,.7,.19189,0,.80907],74:[.27778,.7,.19189,0,1.05159],75:[0,.7,.31259,0,.91364],76:[0,.7,.19189,0,.87373],77:[0,.7,.15981,0,1.08031],78:[0,.7,.3525,0,.9015],79:[0,.7,.08078,0,.73787],80:[0,.7,.08078,0,1.01262],81:[0,.7,.03305,0,.88282],82:[0,.7,.06259,0,.85],83:[0,.7,.19189,0,.86767],84:[0,.7,.29087,0,.74697],85:[0,.7,.25815,0,.79996],86:[0,.7,.27523,0,.62204],87:[0,.7,.27523,0,.80532],88:[0,.7,.26006,0,.94445],89:[0,.7,.2939,0,.70961],90:[0,.7,.24037,0,.8212],160:[0,0,0,0,.25]},"Size1-Regular":{32:[0,0,0,0,.25],40:[.35001,.85,0,0,.45834],41:[.35001,.85,0,0,.45834],47:[.35001,.85,0,0,.57778],91:[.35001,.85,0,0,.41667],92:[.35001,.85,0,0,.57778],93:[.35001,.85,0,0,.41667],123:[.35001,.85,0,0,.58334],125:[.35001,.85,0,0,.58334],160:[0,0,0,0,.25],710:[0,.72222,0,0,.55556],732:[0,.72222,0,0,.55556],770:[0,.72222,0,0,.55556],771:[0,.72222,0,0,.55556],8214:[-99e-5,.601,0,0,.77778],8593:[1e-5,.6,0,0,.66667],8595:[1e-5,.6,0,0,.66667],8657:[1e-5,.6,0,0,.77778],8659:[1e-5,.6,0,0,.77778],8719:[.25001,.75,0,0,.94445],8720:[.25001,.75,0,0,.94445],8721:[.25001,.75,0,0,1.05556],8730:[.35001,.85,0,0,1],8739:[-.00599,.606,0,0,.33333],8741:[-.00599,.606,0,0,.55556],8747:[.30612,.805,.19445,0,.47222],8748:[.306,.805,.19445,0,.47222],8749:[.306,.805,.19445,0,.47222],8750:[.30612,.805,.19445,0,.47222],8896:[.25001,.75,0,0,.83334],8897:[.25001,.75,0,0,.83334],8898:[.25001,.75,0,0,.83334],8899:[.25001,.75,0,0,.83334],8968:[.35001,.85,0,0,.47222],8969:[.35001,.85,0,0,.47222],8970:[.35001,.85,0,0,.47222],8971:[.35001,.85,0,0,.47222],9168:[-99e-5,.601,0,0,.66667],10216:[.35001,.85,0,0,.47222],10217:[.35001,.85,0,0,.47222],10752:[.25001,.75,0,0,1.11111],10753:[.25001,.75,0,0,1.11111],10754:[.25001,.75,0,0,1.11111],10756:[.25001,.75,0,0,.83334],10758:[.25001,.75,0,0,.83334]},"Size2-Regular":{32:[0,0,0,0,.25],40:[.65002,1.15,0,0,.59722],41:[.65002,1.15,0,0,.59722],47:[.65002,1.15,0,0,.81111],91:[.65002,1.15,0,0,.47222],92:[.65002,1.15,0,0,.81111],93:[.65002,1.15,0,0,.47222],123:[.65002,1.15,0,0,.66667],125:[.65002,1.15,0,0,.66667],160:[0,0,0,0,.25],710:[0,.75,0,0,1],732:[0,.75,0,0,1],770:[0,.75,0,0,1],771:[0,.75,0,0,1],8719:[.55001,1.05,0,0,1.27778],8720:[.55001,1.05,0,0,1.27778],8721:[.55001,1.05,0,0,1.44445],8730:[.65002,1.15,0,0,1],8747:[.86225,1.36,.44445,0,.55556],8748:[.862,1.36,.44445,0,.55556],8749:[.862,1.36,.44445,0,.55556],8750:[.86225,1.36,.44445,0,.55556],8896:[.55001,1.05,0,0,1.11111],8897:[.55001,1.05,0,0,1.11111],8898:[.55001,1.05,0,0,1.11111],8899:[.55001,1.05,0,0,1.11111],8968:[.65002,1.15,0,0,.52778],8969:[.65002,1.15,0,0,.52778],8970:[.65002,1.15,0,0,.52778],8971:[.65002,1.15,0,0,.52778],10216:[.65002,1.15,0,0,.61111],10217:[.65002,1.15,0,0,.61111],10752:[.55001,1.05,0,0,1.51112],10753:[.55001,1.05,0,0,1.51112],10754:[.55001,1.05,0,0,1.51112],10756:[.55001,1.05,0,0,1.11111],10758:[.55001,1.05,0,0,1.11111]},"Size3-Regular":{32:[0,0,0,0,.25],40:[.95003,1.45,0,0,.73611],41:[.95003,1.45,0,0,.73611],47:[.95003,1.45,0,0,1.04445],91:[.95003,1.45,0,0,.52778],92:[.95003,1.45,0,0,1.04445],93:[.95003,1.45,0,0,.52778],123:[.95003,1.45,0,0,.75],125:[.95003,1.45,0,0,.75],160:[0,0,0,0,.25],710:[0,.75,0,0,1.44445],732:[0,.75,0,0,1.44445],770:[0,.75,0,0,1.44445],771:[0,.75,0,0,1.44445],8730:[.95003,1.45,0,0,1],8968:[.95003,1.45,0,0,.58334],8969:[.95003,1.45,0,0,.58334],8970:[.95003,1.45,0,0,.58334],8971:[.95003,1.45,0,0,.58334],10216:[.95003,1.45,0,0,.75],10217:[.95003,1.45,0,0,.75]},"Size4-Regular":{32:[0,0,0,0,.25],40:[1.25003,1.75,0,0,.79167],41:[1.25003,1.75,0,0,.79167],47:[1.25003,1.75,0,0,1.27778],91:[1.25003,1.75,0,0,.58334],92:[1.25003,1.75,0,0,1.27778],93:[1.25003,1.75,0,0,.58334],123:[1.25003,1.75,0,0,.80556],125:[1.25003,1.75,0,0,.80556],160:[0,0,0,0,.25],710:[0,.825,0,0,1.8889],732:[0,.825,0,0,1.8889],770:[0,.825,0,0,1.8889],771:[0,.825,0,0,1.8889],8730:[1.25003,1.75,0,0,1],8968:[1.25003,1.75,0,0,.63889],8969:[1.25003,1.75,0,0,.63889],8970:[1.25003,1.75,0,0,.63889],8971:[1.25003,1.75,0,0,.63889],9115:[.64502,1.155,0,0,.875],9116:[1e-5,.6,0,0,.875],9117:[.64502,1.155,0,0,.875],9118:[.64502,1.155,0,0,.875],9119:[1e-5,.6,0,0,.875],9120:[.64502,1.155,0,0,.875],9121:[.64502,1.155,0,0,.66667],9122:[-99e-5,.601,0,0,.66667],9123:[.64502,1.155,0,0,.66667],9124:[.64502,1.155,0,0,.66667],9125:[-99e-5,.601,0,0,.66667],9126:[.64502,1.155,0,0,.66667],9127:[1e-5,.9,0,0,.88889],9128:[.65002,1.15,0,0,.88889],9129:[.90001,0,0,0,.88889],9130:[0,.3,0,0,.88889],9131:[1e-5,.9,0,0,.88889],9132:[.65002,1.15,0,0,.88889],9133:[.90001,0,0,0,.88889],9143:[.88502,.915,0,0,1.05556],10216:[1.25003,1.75,0,0,.80556],10217:[1.25003,1.75,0,0,.80556],57344:[-.00499,.605,0,0,1.05556],57345:[-.00499,.605,0,0,1.05556],57680:[0,.12,0,0,.45],57681:[0,.12,0,0,.45],57682:[0,.12,0,0,.45],57683:[0,.12,0,0,.45]},"Typewriter-Regular":{32:[0,0,0,0,.525],33:[0,.61111,0,0,.525],34:[0,.61111,0,0,.525],35:[0,.61111,0,0,.525],36:[.08333,.69444,0,0,.525],37:[.08333,.69444,0,0,.525],38:[0,.61111,0,0,.525],39:[0,.61111,0,0,.525],40:[.08333,.69444,0,0,.525],41:[.08333,.69444,0,0,.525],42:[0,.52083,0,0,.525],43:[-.08056,.53055,0,0,.525],44:[.13889,.125,0,0,.525],45:[-.08056,.53055,0,0,.525],46:[0,.125,0,0,.525],47:[.08333,.69444,0,0,.525],48:[0,.61111,0,0,.525],49:[0,.61111,0,0,.525],50:[0,.61111,0,0,.525],51:[0,.61111,0,0,.525],52:[0,.61111,0,0,.525],53:[0,.61111,0,0,.525],54:[0,.61111,0,0,.525],55:[0,.61111,0,0,.525],56:[0,.61111,0,0,.525],57:[0,.61111,0,0,.525],58:[0,.43056,0,0,.525],59:[.13889,.43056,0,0,.525],60:[-.05556,.55556,0,0,.525],61:[-.19549,.41562,0,0,.525],62:[-.05556,.55556,0,0,.525],63:[0,.61111,0,0,.525],64:[0,.61111,0,0,.525],65:[0,.61111,0,0,.525],66:[0,.61111,0,0,.525],67:[0,.61111,0,0,.525],68:[0,.61111,0,0,.525],69:[0,.61111,0,0,.525],70:[0,.61111,0,0,.525],71:[0,.61111,0,0,.525],72:[0,.61111,0,0,.525],73:[0,.61111,0,0,.525],74:[0,.61111,0,0,.525],75:[0,.61111,0,0,.525],76:[0,.61111,0,0,.525],77:[0,.61111,0,0,.525],78:[0,.61111,0,0,.525],79:[0,.61111,0,0,.525],80:[0,.61111,0,0,.525],81:[.13889,.61111,0,0,.525],82:[0,.61111,0,0,.525],83:[0,.61111,0,0,.525],84:[0,.61111,0,0,.525],85:[0,.61111,0,0,.525],86:[0,.61111,0,0,.525],87:[0,.61111,0,0,.525],88:[0,.61111,0,0,.525],89:[0,.61111,0,0,.525],90:[0,.61111,0,0,.525],91:[.08333,.69444,0,0,.525],92:[.08333,.69444,0,0,.525],93:[.08333,.69444,0,0,.525],94:[0,.61111,0,0,.525],95:[.09514,0,0,0,.525],96:[0,.61111,0,0,.525],97:[0,.43056,0,0,.525],98:[0,.61111,0,0,.525],99:[0,.43056,0,0,.525],100:[0,.61111,0,0,.525],101:[0,.43056,0,0,.525],102:[0,.61111,0,0,.525],103:[.22222,.43056,0,0,.525],104:[0,.61111,0,0,.525],105:[0,.61111,0,0,.525],106:[.22222,.61111,0,0,.525],107:[0,.61111,0,0,.525],108:[0,.61111,0,0,.525],109:[0,.43056,0,0,.525],110:[0,.43056,0,0,.525],111:[0,.43056,0,0,.525],112:[.22222,.43056,0,0,.525],113:[.22222,.43056,0,0,.525],114:[0,.43056,0,0,.525],115:[0,.43056,0,0,.525],116:[0,.55358,0,0,.525],117:[0,.43056,0,0,.525],118:[0,.43056,0,0,.525],119:[0,.43056,0,0,.525],120:[0,.43056,0,0,.525],121:[.22222,.43056,0,0,.525],122:[0,.43056,0,0,.525],123:[.08333,.69444,0,0,.525],124:[.08333,.69444,0,0,.525],125:[.08333,.69444,0,0,.525],126:[0,.61111,0,0,.525],127:[0,.61111,0,0,.525],160:[0,0,0,0,.525],176:[0,.61111,0,0,.525],184:[.19445,0,0,0,.525],305:[0,.43056,0,0,.525],567:[.22222,.43056,0,0,.525],711:[0,.56597,0,0,.525],713:[0,.56555,0,0,.525],714:[0,.61111,0,0,.525],715:[0,.61111,0,0,.525],728:[0,.61111,0,0,.525],730:[0,.61111,0,0,.525],770:[0,.61111,0,0,.525],771:[0,.61111,0,0,.525],776:[0,.61111,0,0,.525],915:[0,.61111,0,0,.525],916:[0,.61111,0,0,.525],920:[0,.61111,0,0,.525],923:[0,.61111,0,0,.525],926:[0,.61111,0,0,.525],928:[0,.61111,0,0,.525],931:[0,.61111,0,0,.525],933:[0,.61111,0,0,.525],934:[0,.61111,0,0,.525],936:[0,.61111,0,0,.525],937:[0,.61111,0,0,.525],8216:[0,.61111,0,0,.525],8217:[0,.61111,0,0,.525],8242:[0,.61111,0,0,.525],9251:[.11111,.21944,0,0,.525]}},bs={slant:[.25,.25,.25],space:[0,0,0],stretch:[0,0,0],shrink:[0,0,0],xHeight:[.431,.431,.431],quad:[1,1.171,1.472],extraSpace:[0,0,0],num1:[.677,.732,.925],num2:[.394,.384,.387],num3:[.444,.471,.504],denom1:[.686,.752,1.025],denom2:[.345,.344,.532],sup1:[.413,.503,.504],sup2:[.363,.431,.404],sup3:[.289,.286,.294],sub1:[.15,.143,.2],sub2:[.247,.286,.4],supDrop:[.386,.353,.494],subDrop:[.05,.071,.1],delim1:[2.39,1.7,1.98],delim2:[1.01,1.157,1.42],axisHeight:[.25,.25,.25],defaultRuleThickness:[.04,.049,.049],bigOpSpacing1:[.111,.111,.111],bigOpSpacing2:[.166,.166,.166],bigOpSpacing3:[.2,.2,.2],bigOpSpacing4:[.6,.611,.611],bigOpSpacing5:[.1,.143,.143],sqrtRuleThickness:[.04,.04,.04],ptPerEm:[10,10,10],doubleRuleSep:[.2,.2,.2],arrayRuleWidth:[.04,.04,.04],fboxsep:[.3,.3,.3],fboxrule:[.04,.04,.04]},P4={Å:"A",Ð:"D",Þ:"o",å:"a",ð:"d",þ:"o",А:"A",Б:"B",В:"B",Г:"F",Д:"A",Е:"E",Ж:"K",З:"3",И:"N",Й:"N",К:"K",Л:"N",М:"M",Н:"H",О:"O",П:"N",Р:"P",С:"C",Т:"T",У:"y",Ф:"O",Х:"X",Ц:"U",Ч:"h",Ш:"W",Щ:"W",Ъ:"B",Ы:"X",Ь:"B",Э:"3",Ю:"X",Я:"R",а:"a",б:"b",в:"a",г:"r",д:"y",е:"e",ж:"m",з:"e",и:"n",й:"n",к:"n",л:"n",м:"m",н:"n",о:"o",п:"n",р:"p",с:"c",т:"o",у:"y",ф:"b",х:"x",ц:"n",ч:"n",ш:"w",щ:"w",ъ:"a",ы:"m",ь:"a",э:"e",ю:"m",я:"r"};function V3(e,t){Mn[e]=t}function Sl(e,t,n){if(!Mn[t])throw new Error("Font metrics not found for font: "+t+".");var r=e.charCodeAt(0),a=Mn[t][r];if(!a&&e[0]in P4&&(r=P4[e[0]].charCodeAt(0),a=Mn[t][r]),!a&&n==="text"&&P3(r)&&(a=Mn[t][77]),a)return{depth:a[0],height:a[1],italic:a[2],skew:a[3],width:a[4]}}var Y1={};function Vg(e){var t;if(e>=5?t=0:e>=3?t=1:t=2,!Y1[t]){var n=Y1[t]={cssEmPerMu:bs.quad[t]/18};for(var r in bs)bs.hasOwnProperty(r)&&(n[r]=bs[r][t])}return Y1[t]}var T0={math:{},text:{}};function b(e,t,n,r,a,i){T0[e][a]={font:t,group:n,replace:r},i&&r&&(T0[e][r]=T0[e][a])}var y="math",ce="text",S="main",B="ams",C0="accent-token",De="bin",zt="close",Ma="inner",Re="mathord",J0="op-token",Xt="open",Mi="punct",L="rel",ur="spacing",O="textord";b(y,S,L,"≡","\\equiv",!0);b(y,S,L,"≺","\\prec",!0);b(y,S,L,"≻","\\succ",!0);b(y,S,L,"∼","\\sim",!0);b(y,S,L,"⊥","\\perp");b(y,S,L,"⪯","\\preceq",!0);b(y,S,L,"⪰","\\succeq",!0);b(y,S,L,"≃","\\simeq",!0);b(y,S,L,"∣","\\mid",!0);b(y,S,L,"≪","\\ll",!0);b(y,S,L,"≫","\\gg",!0);b(y,S,L,"≍","\\asymp",!0);b(y,S,L,"∥","\\parallel");b(y,S,L,"⋈","\\bowtie",!0);b(y,S,L,"⌣","\\smile",!0);b(y,S,L,"⊑","\\sqsubseteq",!0);b(y,S,L,"⊒","\\sqsupseteq",!0);b(y,S,L,"≐","\\doteq",!0);b(y,S,L,"⌢","\\frown",!0);b(y,S,L,"∋","\\ni",!0);b(y,S,L,"∝","\\propto",!0);b(y,S,L,"⊢","\\vdash",!0);b(y,S,L,"⊣","\\dashv",!0);b(y,S,L,"∋","\\owns");b(y,S,Mi,".","\\ldotp");b(y,S,Mi,"⋅","\\cdotp");b(y,S,Mi,"⋅","·");b(ce,S,O,"⋅","·");b(y,S,O,"#","\\#");b(ce,S,O,"#","\\#");b(y,S,O,"&","\\&");b(ce,S,O,"&","\\&");b(y,S,O,"ℵ","\\aleph",!0);b(y,S,O,"∀","\\forall",!0);b(y,S,O,"ℏ","\\hbar",!0);b(y,S,O,"∃","\\exists",!0);b(y,S,O,"∇","\\nabla",!0);b(y,S,O,"♭","\\flat",!0);b(y,S,O,"ℓ","\\ell",!0);b(y,S,O,"♮","\\natural",!0);b(y,S,O,"♣","\\clubsuit",!0);b(y,S,O,"℘","\\wp",!0);b(y,S,O,"♯","\\sharp",!0);b(y,S,O,"♢","\\diamondsuit",!0);b(y,S,O,"ℜ","\\Re",!0);b(y,S,O,"♡","\\heartsuit",!0);b(y,S,O,"ℑ","\\Im",!0);b(y,S,O,"♠","\\spadesuit",!0);b(y,S,O,"§","\\S",!0);b(ce,S,O,"§","\\S");b(y,S,O,"¶","\\P",!0);b(ce,S,O,"¶","\\P");b(y,S,O,"†","\\dag");b(ce,S,O,"†","\\dag");b(ce,S,O,"†","\\textdagger");b(y,S,O,"‡","\\ddag");b(ce,S,O,"‡","\\ddag");b(ce,S,O,"‡","\\textdaggerdbl");b(y,S,zt,"⎱","\\rmoustache",!0);b(y,S,Xt,"⎰","\\lmoustache",!0);b(y,S,zt,"⟯","\\rgroup",!0);b(y,S,Xt,"⟮","\\lgroup",!0);b(y,S,De,"∓","\\mp",!0);b(y,S,De,"⊖","\\ominus",!0);b(y,S,De,"⊎","\\uplus",!0);b(y,S,De,"⊓","\\sqcap",!0);b(y,S,De,"∗","\\ast");b(y,S,De,"⊔","\\sqcup",!0);b(y,S,De,"◯","\\bigcirc",!0);b(y,S,De,"∙","\\bullet",!0);b(y,S,De,"‡","\\ddagger");b(y,S,De,"≀","\\wr",!0);b(y,S,De,"⨿","\\amalg");b(y,S,De,"&","\\And");b(y,S,L,"⟵","\\longleftarrow",!0);b(y,S,L,"⇐","\\Leftarrow",!0);b(y,S,L,"⟸","\\Longleftarrow",!0);b(y,S,L,"⟶","\\longrightarrow",!0);b(y,S,L,"⇒","\\Rightarrow",!0);b(y,S,L,"⟹","\\Longrightarrow",!0);b(y,S,L,"↔","\\leftrightarrow",!0);b(y,S,L,"⟷","\\longleftrightarrow",!0);b(y,S,L,"⇔","\\Leftrightarrow",!0);b(y,S,L,"⟺","\\Longleftrightarrow",!0);b(y,S,L,"↦","\\mapsto",!0);b(y,S,L,"⟼","\\longmapsto",!0);b(y,S,L,"↗","\\nearrow",!0);b(y,S,L,"↩","\\hookleftarrow",!0);b(y,S,L,"↪","\\hookrightarrow",!0);b(y,S,L,"↘","\\searrow",!0);b(y,S,L,"↼","\\leftharpoonup",!0);b(y,S,L,"⇀","\\rightharpoonup",!0);b(y,S,L,"↙","\\swarrow",!0);b(y,S,L,"↽","\\leftharpoondown",!0);b(y,S,L,"⇁","\\rightharpoondown",!0);b(y,S,L,"↖","\\nwarrow",!0);b(y,S,L,"⇌","\\rightleftharpoons",!0);b(y,B,L,"≮","\\nless",!0);b(y,B,L,"","\\@nleqslant");b(y,B,L,"","\\@nleqq");b(y,B,L,"⪇","\\lneq",!0);b(y,B,L,"≨","\\lneqq",!0);b(y,B,L,"","\\@lvertneqq");b(y,B,L,"⋦","\\lnsim",!0);b(y,B,L,"⪉","\\lnapprox",!0);b(y,B,L,"⊀","\\nprec",!0);b(y,B,L,"⋠","\\npreceq",!0);b(y,B,L,"⋨","\\precnsim",!0);b(y,B,L,"⪹","\\precnapprox",!0);b(y,B,L,"≁","\\nsim",!0);b(y,B,L,"","\\@nshortmid");b(y,B,L,"∤","\\nmid",!0);b(y,B,L,"⊬","\\nvdash",!0);b(y,B,L,"⊭","\\nvDash",!0);b(y,B,L,"⋪","\\ntriangleleft");b(y,B,L,"⋬","\\ntrianglelefteq",!0);b(y,B,L,"⊊","\\subsetneq",!0);b(y,B,L,"","\\@varsubsetneq");b(y,B,L,"⫋","\\subsetneqq",!0);b(y,B,L,"","\\@varsubsetneqq");b(y,B,L,"≯","\\ngtr",!0);b(y,B,L,"","\\@ngeqslant");b(y,B,L,"","\\@ngeqq");b(y,B,L,"⪈","\\gneq",!0);b(y,B,L,"≩","\\gneqq",!0);b(y,B,L,"","\\@gvertneqq");b(y,B,L,"⋧","\\gnsim",!0);b(y,B,L,"⪊","\\gnapprox",!0);b(y,B,L,"⊁","\\nsucc",!0);b(y,B,L,"⋡","\\nsucceq",!0);b(y,B,L,"⋩","\\succnsim",!0);b(y,B,L,"⪺","\\succnapprox",!0);b(y,B,L,"≆","\\ncong",!0);b(y,B,L,"","\\@nshortparallel");b(y,B,L,"∦","\\nparallel",!0);b(y,B,L,"⊯","\\nVDash",!0);b(y,B,L,"⋫","\\ntriangleright");b(y,B,L,"⋭","\\ntrianglerighteq",!0);b(y,B,L,"","\\@nsupseteqq");b(y,B,L,"⊋","\\supsetneq",!0);b(y,B,L,"","\\@varsupsetneq");b(y,B,L,"⫌","\\supsetneqq",!0);b(y,B,L,"","\\@varsupsetneqq");b(y,B,L,"⊮","\\nVdash",!0);b(y,B,L,"⪵","\\precneqq",!0);b(y,B,L,"⪶","\\succneqq",!0);b(y,B,L,"","\\@nsubseteqq");b(y,B,De,"⊴","\\unlhd");b(y,B,De,"⊵","\\unrhd");b(y,B,L,"↚","\\nleftarrow",!0);b(y,B,L,"↛","\\nrightarrow",!0);b(y,B,L,"⇍","\\nLeftarrow",!0);b(y,B,L,"⇏","\\nRightarrow",!0);b(y,B,L,"↮","\\nleftrightarrow",!0);b(y,B,L,"⇎","\\nLeftrightarrow",!0);b(y,B,L,"△","\\vartriangle");b(y,B,O,"ℏ","\\hslash");b(y,B,O,"▽","\\triangledown");b(y,B,O,"◊","\\lozenge");b(y,B,O,"Ⓢ","\\circledS");b(y,B,O,"®","\\circledR");b(ce,B,O,"®","\\circledR");b(y,B,O,"∡","\\measuredangle",!0);b(y,B,O,"∄","\\nexists");b(y,B,O,"℧","\\mho");b(y,B,O,"Ⅎ","\\Finv",!0);b(y,B,O,"⅁","\\Game",!0);b(y,B,O,"‵","\\backprime");b(y,B,O,"▲","\\blacktriangle");b(y,B,O,"▼","\\blacktriangledown");b(y,B,O,"■","\\blacksquare");b(y,B,O,"⧫","\\blacklozenge");b(y,B,O,"★","\\bigstar");b(y,B,O,"∢","\\sphericalangle",!0);b(y,B,O,"∁","\\complement",!0);b(y,B,O,"ð","\\eth",!0);b(ce,S,O,"ð","ð");b(y,B,O,"╱","\\diagup");b(y,B,O,"╲","\\diagdown");b(y,B,O,"□","\\square");b(y,B,O,"□","\\Box");b(y,B,O,"◊","\\Diamond");b(y,B,O,"¥","\\yen",!0);b(ce,B,O,"¥","\\yen",!0);b(y,B,O,"✓","\\checkmark",!0);b(ce,B,O,"✓","\\checkmark");b(y,B,O,"ℶ","\\beth",!0);b(y,B,O,"ℸ","\\daleth",!0);b(y,B,O,"ℷ","\\gimel",!0);b(y,B,O,"ϝ","\\digamma",!0);b(y,B,O,"ϰ","\\varkappa");b(y,B,Xt,"┌","\\@ulcorner",!0);b(y,B,zt,"┐","\\@urcorner",!0);b(y,B,Xt,"└","\\@llcorner",!0);b(y,B,zt,"┘","\\@lrcorner",!0);b(y,B,L,"≦","\\leqq",!0);b(y,B,L,"⩽","\\leqslant",!0);b(y,B,L,"⪕","\\eqslantless",!0);b(y,B,L,"≲","\\lesssim",!0);b(y,B,L,"⪅","\\lessapprox",!0);b(y,B,L,"≊","\\approxeq",!0);b(y,B,De,"⋖","\\lessdot");b(y,B,L,"⋘","\\lll",!0);b(y,B,L,"≶","\\lessgtr",!0);b(y,B,L,"⋚","\\lesseqgtr",!0);b(y,B,L,"⪋","\\lesseqqgtr",!0);b(y,B,L,"≑","\\doteqdot");b(y,B,L,"≓","\\risingdotseq",!0);b(y,B,L,"≒","\\fallingdotseq",!0);b(y,B,L,"∽","\\backsim",!0);b(y,B,L,"⋍","\\backsimeq",!0);b(y,B,L,"⫅","\\subseteqq",!0);b(y,B,L,"⋐","\\Subset",!0);b(y,B,L,"⊏","\\sqsubset",!0);b(y,B,L,"≼","\\preccurlyeq",!0);b(y,B,L,"⋞","\\curlyeqprec",!0);b(y,B,L,"≾","\\precsim",!0);b(y,B,L,"⪷","\\precapprox",!0);b(y,B,L,"⊲","\\vartriangleleft");b(y,B,L,"⊴","\\trianglelefteq");b(y,B,L,"⊨","\\vDash",!0);b(y,B,L,"⊪","\\Vvdash",!0);b(y,B,L,"⌣","\\smallsmile");b(y,B,L,"⌢","\\smallfrown");b(y,B,L,"≏","\\bumpeq",!0);b(y,B,L,"≎","\\Bumpeq",!0);b(y,B,L,"≧","\\geqq",!0);b(y,B,L,"⩾","\\geqslant",!0);b(y,B,L,"⪖","\\eqslantgtr",!0);b(y,B,L,"≳","\\gtrsim",!0);b(y,B,L,"⪆","\\gtrapprox",!0);b(y,B,De,"⋗","\\gtrdot");b(y,B,L,"⋙","\\ggg",!0);b(y,B,L,"≷","\\gtrless",!0);b(y,B,L,"⋛","\\gtreqless",!0);b(y,B,L,"⪌","\\gtreqqless",!0);b(y,B,L,"≖","\\eqcirc",!0);b(y,B,L,"≗","\\circeq",!0);b(y,B,L,"≜","\\triangleq",!0);b(y,B,L,"∼","\\thicksim");b(y,B,L,"≈","\\thickapprox");b(y,B,L,"⫆","\\supseteqq",!0);b(y,B,L,"⋑","\\Supset",!0);b(y,B,L,"⊐","\\sqsupset",!0);b(y,B,L,"≽","\\succcurlyeq",!0);b(y,B,L,"⋟","\\curlyeqsucc",!0);b(y,B,L,"≿","\\succsim",!0);b(y,B,L,"⪸","\\succapprox",!0);b(y,B,L,"⊳","\\vartriangleright");b(y,B,L,"⊵","\\trianglerighteq");b(y,B,L,"⊩","\\Vdash",!0);b(y,B,L,"∣","\\shortmid");b(y,B,L,"∥","\\shortparallel");b(y,B,L,"≬","\\between",!0);b(y,B,L,"⋔","\\pitchfork",!0);b(y,B,L,"∝","\\varpropto");b(y,B,L,"◀","\\blacktriangleleft");b(y,B,L,"∴","\\therefore",!0);b(y,B,L,"∍","\\backepsilon");b(y,B,L,"▶","\\blacktriangleright");b(y,B,L,"∵","\\because",!0);b(y,B,L,"⋘","\\llless");b(y,B,L,"⋙","\\gggtr");b(y,B,De,"⊲","\\lhd");b(y,B,De,"⊳","\\rhd");b(y,B,L,"≂","\\eqsim",!0);b(y,S,L,"⋈","\\Join");b(y,B,L,"≑","\\Doteq",!0);b(y,B,De,"∔","\\dotplus",!0);b(y,B,De,"∖","\\smallsetminus");b(y,B,De,"⋒","\\Cap",!0);b(y,B,De,"⋓","\\Cup",!0);b(y,B,De,"⩞","\\doublebarwedge",!0);b(y,B,De,"⊟","\\boxminus",!0);b(y,B,De,"⊞","\\boxplus",!0);b(y,B,De,"⋇","\\divideontimes",!0);b(y,B,De,"⋉","\\ltimes",!0);b(y,B,De,"⋊","\\rtimes",!0);b(y,B,De,"⋋","\\leftthreetimes",!0);b(y,B,De,"⋌","\\rightthreetimes",!0);b(y,B,De,"⋏","\\curlywedge",!0);b(y,B,De,"⋎","\\curlyvee",!0);b(y,B,De,"⊝","\\circleddash",!0);b(y,B,De,"⊛","\\circledast",!0);b(y,B,De,"⋅","\\centerdot");b(y,B,De,"⊺","\\intercal",!0);b(y,B,De,"⋒","\\doublecap");b(y,B,De,"⋓","\\doublecup");b(y,B,De,"⊠","\\boxtimes",!0);b(y,B,L,"⇢","\\dashrightarrow",!0);b(y,B,L,"⇠","\\dashleftarrow",!0);b(y,B,L,"⇇","\\leftleftarrows",!0);b(y,B,L,"⇆","\\leftrightarrows",!0);b(y,B,L,"⇚","\\Lleftarrow",!0);b(y,B,L,"↞","\\twoheadleftarrow",!0);b(y,B,L,"↢","\\leftarrowtail",!0);b(y,B,L,"↫","\\looparrowleft",!0);b(y,B,L,"⇋","\\leftrightharpoons",!0);b(y,B,L,"↶","\\curvearrowleft",!0);b(y,B,L,"↺","\\circlearrowleft",!0);b(y,B,L,"↰","\\Lsh",!0);b(y,B,L,"⇈","\\upuparrows",!0);b(y,B,L,"↿","\\upharpoonleft",!0);b(y,B,L,"⇃","\\downharpoonleft",!0);b(y,S,L,"⊶","\\origof",!0);b(y,S,L,"⊷","\\imageof",!0);b(y,B,L,"⊸","\\multimap",!0);b(y,B,L,"↭","\\leftrightsquigarrow",!0);b(y,B,L,"⇉","\\rightrightarrows",!0);b(y,B,L,"⇄","\\rightleftarrows",!0);b(y,B,L,"↠","\\twoheadrightarrow",!0);b(y,B,L,"↣","\\rightarrowtail",!0);b(y,B,L,"↬","\\looparrowright",!0);b(y,B,L,"↷","\\curvearrowright",!0);b(y,B,L,"↻","\\circlearrowright",!0);b(y,B,L,"↱","\\Rsh",!0);b(y,B,L,"⇊","\\downdownarrows",!0);b(y,B,L,"↾","\\upharpoonright",!0);b(y,B,L,"⇂","\\downharpoonright",!0);b(y,B,L,"⇝","\\rightsquigarrow",!0);b(y,B,L,"⇝","\\leadsto");b(y,B,L,"⇛","\\Rrightarrow",!0);b(y,B,L,"↾","\\restriction");b(y,S,O,"‘","`");b(y,S,O,"$","\\$");b(ce,S,O,"$","\\$");b(ce,S,O,"$","\\textdollar");b(y,S,O,"%","\\%");b(ce,S,O,"%","\\%");b(y,S,O,"_","\\_");b(ce,S,O,"_","\\_");b(ce,S,O,"_","\\textunderscore");b(y,S,O,"∠","\\angle",!0);b(y,S,O,"∞","\\infty",!0);b(y,S,O,"′","\\prime");b(y,S,O,"△","\\triangle");b(y,S,O,"Γ","\\Gamma",!0);b(y,S,O,"Δ","\\Delta",!0);b(y,S,O,"Θ","\\Theta",!0);b(y,S,O,"Λ","\\Lambda",!0);b(y,S,O,"Ξ","\\Xi",!0);b(y,S,O,"Π","\\Pi",!0);b(y,S,O,"Σ","\\Sigma",!0);b(y,S,O,"Υ","\\Upsilon",!0);b(y,S,O,"Φ","\\Phi",!0);b(y,S,O,"Ψ","\\Psi",!0);b(y,S,O,"Ω","\\Omega",!0);b(y,S,O,"A","Α");b(y,S,O,"B","Β");b(y,S,O,"E","Ε");b(y,S,O,"Z","Ζ");b(y,S,O,"H","Η");b(y,S,O,"I","Ι");b(y,S,O,"K","Κ");b(y,S,O,"M","Μ");b(y,S,O,"N","Ν");b(y,S,O,"O","Ο");b(y,S,O,"P","Ρ");b(y,S,O,"T","Τ");b(y,S,O,"X","Χ");b(y,S,O,"¬","\\neg",!0);b(y,S,O,"¬","\\lnot");b(y,S,O,"⊤","\\top");b(y,S,O,"⊥","\\bot");b(y,S,O,"∅","\\emptyset");b(y,B,O,"∅","\\varnothing");b(y,S,Re,"α","\\alpha",!0);b(y,S,Re,"β","\\beta",!0);b(y,S,Re,"γ","\\gamma",!0);b(y,S,Re,"δ","\\delta",!0);b(y,S,Re,"ϵ","\\epsilon",!0);b(y,S,Re,"ζ","\\zeta",!0);b(y,S,Re,"η","\\eta",!0);b(y,S,Re,"θ","\\theta",!0);b(y,S,Re,"ι","\\iota",!0);b(y,S,Re,"κ","\\kappa",!0);b(y,S,Re,"λ","\\lambda",!0);b(y,S,Re,"μ","\\mu",!0);b(y,S,Re,"ν","\\nu",!0);b(y,S,Re,"ξ","\\xi",!0);b(y,S,Re,"ο","\\omicron",!0);b(y,S,Re,"π","\\pi",!0);b(y,S,Re,"ρ","\\rho",!0);b(y,S,Re,"σ","\\sigma",!0);b(y,S,Re,"τ","\\tau",!0);b(y,S,Re,"υ","\\upsilon",!0);b(y,S,Re,"ϕ","\\phi",!0);b(y,S,Re,"χ","\\chi",!0);b(y,S,Re,"ψ","\\psi",!0);b(y,S,Re,"ω","\\omega",!0);b(y,S,Re,"ε","\\varepsilon",!0);b(y,S,Re,"ϑ","\\vartheta",!0);b(y,S,Re,"ϖ","\\varpi",!0);b(y,S,Re,"ϱ","\\varrho",!0);b(y,S,Re,"ς","\\varsigma",!0);b(y,S,Re,"φ","\\varphi",!0);b(y,S,De,"∗","*",!0);b(y,S,De,"+","+");b(y,S,De,"−","-",!0);b(y,S,De,"⋅","\\cdot",!0);b(y,S,De,"∘","\\circ",!0);b(y,S,De,"÷","\\div",!0);b(y,S,De,"±","\\pm",!0);b(y,S,De,"×","\\times",!0);b(y,S,De,"∩","\\cap",!0);b(y,S,De,"∪","\\cup",!0);b(y,S,De,"∖","\\setminus",!0);b(y,S,De,"∧","\\land");b(y,S,De,"∨","\\lor");b(y,S,De,"∧","\\wedge",!0);b(y,S,De,"∨","\\vee",!0);b(y,S,O,"√","\\surd");b(y,S,Xt,"⟨","\\langle",!0);b(y,S,Xt,"∣","\\lvert");b(y,S,Xt,"∥","\\lVert");b(y,S,zt,"?","?");b(y,S,zt,"!","!");b(y,S,zt,"⟩","\\rangle",!0);b(y,S,zt,"∣","\\rvert");b(y,S,zt,"∥","\\rVert");b(y,S,L,"=","=");b(y,S,L,":",":");b(y,S,L,"≈","\\approx",!0);b(y,S,L,"≅","\\cong",!0);b(y,S,L,"≥","\\ge");b(y,S,L,"≥","\\geq",!0);b(y,S,L,"←","\\gets");b(y,S,L,">","\\gt",!0);b(y,S,L,"∈","\\in",!0);b(y,S,L,"","\\@not");b(y,S,L,"⊂","\\subset",!0);b(y,S,L,"⊃","\\supset",!0);b(y,S,L,"⊆","\\subseteq",!0);b(y,S,L,"⊇","\\supseteq",!0);b(y,B,L,"⊈","\\nsubseteq",!0);b(y,B,L,"⊉","\\nsupseteq",!0);b(y,S,L,"⊨","\\models");b(y,S,L,"←","\\leftarrow",!0);b(y,S,L,"≤","\\le");b(y,S,L,"≤","\\leq",!0);b(y,S,L,"<","\\lt",!0);b(y,S,L,"→","\\rightarrow",!0);b(y,S,L,"→","\\to");b(y,B,L,"≱","\\ngeq",!0);b(y,B,L,"≰","\\nleq",!0);b(y,S,ur," ","\\ ");b(y,S,ur," ","\\space");b(y,S,ur," ","\\nobreakspace");b(ce,S,ur," ","\\ ");b(ce,S,ur," "," ");b(ce,S,ur," ","\\space");b(ce,S,ur," ","\\nobreakspace");b(y,S,ur,"","\\nobreak");b(y,S,ur,"","\\allowbreak");b(y,S,Mi,",",",");b(y,S,Mi,";",";");b(y,B,De,"⊼","\\barwedge",!0);b(y,B,De,"⊻","\\veebar",!0);b(y,S,De,"⊙","\\odot",!0);b(y,S,De,"⊕","\\oplus",!0);b(y,S,De,"⊗","\\otimes",!0);b(y,S,O,"∂","\\partial",!0);b(y,S,De,"⊘","\\oslash",!0);b(y,B,De,"⊚","\\circledcirc",!0);b(y,B,De,"⊡","\\boxdot",!0);b(y,S,De,"△","\\bigtriangleup");b(y,S,De,"▽","\\bigtriangledown");b(y,S,De,"†","\\dagger");b(y,S,De,"⋄","\\diamond");b(y,S,De,"⋆","\\star");b(y,S,De,"◃","\\triangleleft");b(y,S,De,"▹","\\triangleright");b(y,S,Xt,"{","\\{");b(ce,S,O,"{","\\{");b(ce,S,O,"{","\\textbraceleft");b(y,S,zt,"}","\\}");b(ce,S,O,"}","\\}");b(ce,S,O,"}","\\textbraceright");b(y,S,Xt,"{","\\lbrace");b(y,S,zt,"}","\\rbrace");b(y,S,Xt,"[","\\lbrack",!0);b(ce,S,O,"[","\\lbrack",!0);b(y,S,zt,"]","\\rbrack",!0);b(ce,S,O,"]","\\rbrack",!0);b(y,S,Xt,"(","\\lparen",!0);b(y,S,zt,")","\\rparen",!0);b(ce,S,O,"<","\\textless",!0);b(ce,S,O,">","\\textgreater",!0);b(y,S,Xt,"⌊","\\lfloor",!0);b(y,S,zt,"⌋","\\rfloor",!0);b(y,S,Xt,"⌈","\\lceil",!0);b(y,S,zt,"⌉","\\rceil",!0);b(y,S,O,"\\","\\backslash");b(y,S,O,"∣","|");b(y,S,O,"∣","\\vert");b(ce,S,O,"|","\\textbar",!0);b(y,S,O,"∥","\\|");b(y,S,O,"∥","\\Vert");b(ce,S,O,"∥","\\textbardbl");b(ce,S,O,"~","\\textasciitilde");b(ce,S,O,"\\","\\textbackslash");b(ce,S,O,"^","\\textasciicircum");b(y,S,L,"↑","\\uparrow",!0);b(y,S,L,"⇑","\\Uparrow",!0);b(y,S,L,"↓","\\downarrow",!0);b(y,S,L,"⇓","\\Downarrow",!0);b(y,S,L,"↕","\\updownarrow",!0);b(y,S,L,"⇕","\\Updownarrow",!0);b(y,S,J0,"∐","\\coprod");b(y,S,J0,"⋁","\\bigvee");b(y,S,J0,"⋀","\\bigwedge");b(y,S,J0,"⨄","\\biguplus");b(y,S,J0,"⋂","\\bigcap");b(y,S,J0,"⋃","\\bigcup");b(y,S,J0,"∫","\\int");b(y,S,J0,"∫","\\intop");b(y,S,J0,"∬","\\iint");b(y,S,J0,"∭","\\iiint");b(y,S,J0,"∏","\\prod");b(y,S,J0,"∑","\\sum");b(y,S,J0,"⨂","\\bigotimes");b(y,S,J0,"⨁","\\bigoplus");b(y,S,J0,"⨀","\\bigodot");b(y,S,J0,"∮","\\oint");b(y,S,J0,"∯","\\oiint");b(y,S,J0,"∰","\\oiiint");b(y,S,J0,"⨆","\\bigsqcup");b(y,S,J0,"∫","\\smallint");b(ce,S,Ma,"…","\\textellipsis");b(y,S,Ma,"…","\\mathellipsis");b(ce,S,Ma,"…","\\ldots",!0);b(y,S,Ma,"…","\\ldots",!0);b(y,S,Ma,"⋯","\\@cdots",!0);b(y,S,Ma,"⋱","\\ddots",!0);b(y,S,O,"⋮","\\varvdots");b(ce,S,O,"⋮","\\varvdots");b(y,S,C0,"ˊ","\\acute");b(y,S,C0,"ˋ","\\grave");b(y,S,C0,"¨","\\ddot");b(y,S,C0,"~","\\tilde");b(y,S,C0,"ˉ","\\bar");b(y,S,C0,"˘","\\breve");b(y,S,C0,"ˇ","\\check");b(y,S,C0,"^","\\hat");b(y,S,C0,"⃗","\\vec");b(y,S,C0,"˙","\\dot");b(y,S,C0,"˚","\\mathring");b(y,S,Re,"","\\@imath");b(y,S,Re,"","\\@jmath");b(y,S,O,"ı","ı");b(y,S,O,"ȷ","ȷ");b(ce,S,O,"ı","\\i",!0);b(ce,S,O,"ȷ","\\j",!0);b(ce,S,O,"ß","\\ss",!0);b(ce,S,O,"æ","\\ae",!0);b(ce,S,O,"œ","\\oe",!0);b(ce,S,O,"ø","\\o",!0);b(ce,S,O,"Æ","\\AE",!0);b(ce,S,O,"Œ","\\OE",!0);b(ce,S,O,"Ø","\\O",!0);b(ce,S,C0,"ˊ","\\'");b(ce,S,C0,"ˋ","\\`");b(ce,S,C0,"ˆ","\\^");b(ce,S,C0,"˜","\\~");b(ce,S,C0,"ˉ","\\=");b(ce,S,C0,"˘","\\u");b(ce,S,C0,"˙","\\.");b(ce,S,C0,"¸","\\c");b(ce,S,C0,"˚","\\r");b(ce,S,C0,"ˇ","\\v");b(ce,S,C0,"¨",'\\"');b(ce,S,C0,"˝","\\H");b(ce,S,C0,"◯","\\textcircled");var W3={"--":!0,"---":!0,"``":!0,"''":!0};b(ce,S,O,"–","--",!0);b(ce,S,O,"–","\\textendash");b(ce,S,O,"—","---",!0);b(ce,S,O,"—","\\textemdash");b(ce,S,O,"‘","`",!0);b(ce,S,O,"‘","\\textquoteleft");b(ce,S,O,"’","'",!0);b(ce,S,O,"’","\\textquoteright");b(ce,S,O,"“","``",!0);b(ce,S,O,"“","\\textquotedblleft");b(ce,S,O,"”","''",!0);b(ce,S,O,"”","\\textquotedblright");b(y,S,O,"°","\\degree",!0);b(ce,S,O,"°","\\degree");b(ce,S,O,"°","\\textdegree",!0);b(y,S,O,"£","\\pounds");b(y,S,O,"£","\\mathsterling",!0);b(ce,S,O,"£","\\pounds");b(ce,S,O,"£","\\textsterling",!0);b(y,B,O,"✠","\\maltese");b(ce,B,O,"✠","\\maltese");var O4='0123456789/@."';for(var Z1=0;Z1<O4.length;Z1++){var H4=O4.charAt(Z1);b(y,S,O,H4,H4)}var j4='0123456789!@*()-=+";:?/.,';for(var J1=0;J1<j4.length;J1++){var G4=j4.charAt(J1);b(ce,S,O,G4,G4)}var Gs="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";for(var Q1=0;Q1<Gs.length;Q1++){var gs=Gs.charAt(Q1);b(y,S,Re,gs,gs),b(ce,S,O,gs,gs)}b(y,B,O,"C","ℂ");b(ce,B,O,"C","ℂ");b(y,B,O,"H","ℍ");b(ce,B,O,"H","ℍ");b(y,B,O,"N","ℕ");b(ce,B,O,"N","ℕ");b(y,B,O,"P","ℙ");b(ce,B,O,"P","ℙ");b(y,B,O,"Q","ℚ");b(ce,B,O,"Q","ℚ");b(y,B,O,"R","ℝ");b(ce,B,O,"R","ℝ");b(y,B,O,"Z","ℤ");b(ce,B,O,"Z","ℤ");b(y,S,Re,"h","ℎ");b(ce,S,Re,"h","ℎ");var He;for(var _t=0;_t<Gs.length;_t++){var q0=Gs.charAt(_t);He=String.fromCharCode(55349,56320+_t),b(y,S,Re,q0,He),b(ce,S,O,q0,He),He=String.fromCharCode(55349,56372+_t),b(y,S,Re,q0,He),b(ce,S,O,q0,He),He=String.fromCharCode(55349,56424+_t),b(y,S,Re,q0,He),b(ce,S,O,q0,He),He=String.fromCharCode(55349,56580+_t),b(y,S,Re,q0,He),b(ce,S,O,q0,He),He=String.fromCharCode(55349,56684+_t),b(y,S,Re,q0,He),b(ce,S,O,q0,He),He=String.fromCharCode(55349,56736+_t),b(y,S,Re,q0,He),b(ce,S,O,q0,He),He=String.fromCharCode(55349,56788+_t),b(y,S,Re,q0,He),b(ce,S,O,q0,He),He=String.fromCharCode(55349,56840+_t),b(y,S,Re,q0,He),b(ce,S,O,q0,He),He=String.fromCharCode(55349,56944+_t),b(y,S,Re,q0,He),b(ce,S,O,q0,He),_t<26&&(He=String.fromCharCode(55349,56632+_t),b(y,S,Re,q0,He),b(ce,S,O,q0,He),He=String.fromCharCode(55349,56476+_t),b(y,S,Re,q0,He),b(ce,S,O,q0,He))}He="𝕜";b(y,S,Re,"k",He);b(ce,S,O,"k",He);for(var Hr=0;Hr<10;Hr++){var br=Hr.toString();He=String.fromCharCode(55349,57294+Hr),b(y,S,Re,br,He),b(ce,S,O,br,He),He=String.fromCharCode(55349,57314+Hr),b(y,S,Re,br,He),b(ce,S,O,br,He),He=String.fromCharCode(55349,57324+Hr),b(y,S,Re,br,He),b(ce,S,O,br,He),He=String.fromCharCode(55349,57334+Hr),b(y,S,Re,br,He),b(ce,S,O,br,He)}var Bo="ÐÞþ";for(var eo=0;eo<Bo.length;eo++){var $s=Bo.charAt(eo);b(y,S,Re,$s,$s),b(ce,S,O,$s,$s)}var qo={mathClass:"mathbf",textClass:"textbf",font:"Main-Bold"},V4={mathClass:"mathnormal",textClass:"textit",font:"Math-Italic"},W4={mathClass:"boldsymbol",textClass:"boldsymbol",font:"Main-BoldItalic"},Wg={mathClass:"mathscr",textClass:"textscr",font:"Script-Regular"},Ur={mathClass:"",textClass:"",font:""},U4={mathClass:"mathfrak",textClass:"textfrak",font:"Fraktur-Regular"},K4={mathClass:"mathbb",textClass:"textbb",font:"AMS-Regular"},X4={mathClass:"mathboldfrak",textClass:"textboldfrak",font:"Fraktur-Regular"},Fo={mathClass:"mathsf",textClass:"textsf",font:"SansSerif-Regular"},Ro={mathClass:"mathboldsf",textClass:"textboldsf",font:"SansSerif-Bold"},Y4={mathClass:"mathitsf",textClass:"textitsf",font:"SansSerif-Italic"},Lo={mathClass:"mathtt",textClass:"texttt",font:"Typewriter-Regular"},Z4=[qo,qo,V4,V4,W4,W4,Wg,Ur,Ur,Ur,U4,U4,K4,K4,X4,X4,Fo,Fo,Ro,Ro,Y4,Y4,Ur,Ur,Lo,Lo],Ug=[qo,Ur,Fo,Ro,Lo],Kg=e=>{var t=e.charCodeAt(0),n=e.charCodeAt(1),r=(t-55296)*1024+(n-56320)+65536;if(119808<=r&&r<120484){var a=Math.floor((r-119808)/26);return Z4[a]}else if(120782<=r&&r<=120831){var i=Math.floor((r-120782)/10);return Ug[i]}else{if(r===120485||r===120486)return Z4[0];if(120486<r&&r<120782)return Ur;throw new pe("Unsupported character: "+e)}},vu=function(t,n,r){if(T0[r][t]){var a=T0[r][t].replace;a&&(t=a)}return{value:t,metrics:Sl(t,n,r)}},At=function(t,n,r,a,i){var l=vu(t,n,r),c=l.metrics;t=l.value;var h;if(c){var m=c.italic;(r==="text"||a&&a.font==="mathit")&&(m=0),h=new Kt(t,c.height,c.depth,m,c.skew,c.width,i)}else typeof console<"u"&&console.warn("No character metrics "+("for '"+t+"' in style '"+n+"' and mode '"+r+"'")),h=new Kt(t,0,0,0,0,0,i);if(a){h.maxFontSize=a.sizeMultiplier,a.style.isTight()&&h.classes.push("mtight");var p=a.getColor();p&&(h.style.color=p)}return h},Al=function(t,n,r,a){return a===void 0&&(a=[]),r.font==="boldsymbol"&&vu(t,"Main-Bold",n).metrics?At(t,"Main-Bold",n,r,a.concat(["mathbf"])):t==="\\"||T0[n][t].font==="main"?At(t,"Main-Regular",n,r,a):At(t,"AMS-Regular",n,r,a.concat(["amsrm"]))},Xg=function(t,n,r){return r!=="textord"&&vu(t,"Math-BoldItalic",n).metrics?{fontName:"Math-BoldItalic",fontClass:"boldsymbol"}:{fontName:"Main-Bold",fontClass:"mathbf"}},_u=function(t,n,r){var a=t.mode,i=t.text,l=["mord"],{font:c,fontFamily:h,fontWeight:m,fontShape:p}=n,$=a==="math"||a==="text"&&!!c,_=$?c:h,A="",C="";if(i.charCodeAt(0)===55349){var F=Kg(i);A=F.font,C=F[a+"Class"]}if(A)return At(i,A,a,n,l.concat(C));if(_){var H,G;if(_==="boldsymbol"){var U=Xg(i,a,r);H=U.fontName,G=[U.fontClass]}else $?(H=Io[c].fontName,G=[c]):(H=xs(h,m,p),G=[h,m,p]);if(vu(i,H,a).metrics)return At(i,H,a,n,l.concat(G));if(W3.hasOwnProperty(i)&&H.slice(0,10)==="Typewriter"){for(var K=[],W=0;W<i.length;W++)K.push(At(i[W],H,a,n,l.concat(G)));return or(K)}}if(r==="mathord")return At(i,"Math-Italic",a,n,l.concat(["mathnormal"]));if(r==="textord"){var te=T0[a][i]&&T0[a][i].font;if(te==="ams"){var ee=xs("amsrm",m,p);return At(i,ee,a,n,l.concat("amsrm",m,p))}else if(te==="main"||!te){var oe=xs("textrm",m,p);return At(i,oe,a,n,l.concat(m,p))}else{var he=xs(te,m,p);return At(i,he,a,n,l.concat(he,m,p))}}else throw new Error("unexpected type: "+r+" in makeOrd")},Yg=(e,t)=>{if(Dr(e.classes)!==Dr(t.classes)||e.skew!==t.skew||e.maxFontSize!==t.maxFontSize||e.italic!==0&&e.hasClass("mathnormal"))return!1;if(e.classes.length===1){var n=e.classes[0];if(n==="mbin"||n==="mord")return!1}for(var r of Object.keys(e.style))if(e.style[r]!==t.style[r])return!1;for(var a of Object.keys(t.style))if(e.style[a]!==t.style[a])return!1;return!0},U3=e=>{for(var t=0;t<e.length-1;t++){var n=e[t],r=e[t+1];n instanceof Kt&&r instanceof Kt&&Yg(n,r)&&(n.text+=r.text,n.height=Math.max(n.height,r.height),n.depth=Math.max(n.depth,r.depth),n.italic=r.italic,e.splice(t+1,1),t--)}return e},Tl=function(t){for(var n=0,r=0,a=0,i=0;i<t.children.length;i++){var l=t.children[i];l.height>n&&(n=l.height),l.depth>r&&(r=l.depth),l.maxFontSize>a&&(a=l.maxFontSize)}t.height=n,t.depth=r,t.maxFontSize=a},de=function(t,n,r,a){var i=new Da(t,n,r,a);return Tl(i),i},zr=(e,t,n,r)=>new Da(e,t,n,r),wa=function(t,n,r){var a=de([t],[],n);return a.height=Math.max(r||n.fontMetrics().defaultRuleThickness,n.minRuleThickness),a.style.borderBottomWidth=xe(a.height),a.maxFontSize=1,a},Zg=function(t,n,r,a){var i=new yu(t,n,r,a);return Tl(i),i},or=function(t){var n=new Ca(t);return Tl(n),n},ka=function(t,n){return t instanceof Ca?de([],[t],n):t},Jg=function(t){if(t.positionType==="individualShift"){for(var n=t.children,r=[n[0]],a=-n[0].shift-n[0].elem.depth,i=a,l=1;l<n.length;l++){var c=-n[l].shift-i-n[l].elem.depth,h=c-(n[l-1].elem.height+n[l-1].elem.depth);i=i+c,r.push({type:"kern",size:h}),r.push(n[l])}return{children:r,depth:a}}var m;if(t.positionType==="top"){for(var p=t.positionData,$=0;$<t.children.length;$++){var _=t.children[$];p-=_.type==="kern"?_.size:_.elem.height+_.elem.depth}m=p}else if(t.positionType==="bottom")m=-t.positionData;else{var A=t.children[0];if(A.type!=="elem")throw new Error('First child must have type "elem".');if(t.positionType==="shift")m=-A.elem.depth-t.positionData;else if(t.positionType==="firstBaseline")m=-A.elem.depth;else throw new Error("Invalid positionType "+t.positionType+".")}return{children:t.children,depth:m}},l0=function(t,n){for(var{children:r,depth:a}=Jg(t),i=0,l=0;l<r.length;l++){var c=r[l];if(c.type==="elem"){var h=c.elem;i=Math.max(i,h.maxFontSize,h.height)}}i+=2;var m=de(["pstrut"],[]);m.style.height=xe(i);for(var p=[],$=a,_=a,A=a,C=0;C<r.length;C++){var F=r[C];if(F.type==="kern")A+=F.size;else{var H=F.elem,G=F.wrapperClasses||[],U=F.wrapperStyle||{},K=de(G,[m,H],void 0,U);K.style.top=xe(-i-A-H.depth),F.marginLeft&&(K.style.marginLeft=F.marginLeft),F.marginRight&&(K.style.marginRight=F.marginRight),p.push(K),A+=H.height+H.depth}$=Math.min($,A),_=Math.max(_,A)}var W=de(["vlist"],p);W.style.height=xe(_);var te;if($<0){var ee=de([],[]),oe=de(["vlist"],[ee]);oe.style.height=xe(-$);var he=de(["vlist-s"],[new Kt("​")]);te=[de(["vlist-r"],[W,he]),de(["vlist-r"],[oe])]}else te=[de(["vlist-r"],[W])];var we=de(["vlist-t"],te);return te.length===2&&we.classes.push("vlist-t2"),we.height=_,we.depth=-$,we},K3=(e,t)=>{var n=de(["mspace"],[],t),r=B0(e,t);return n.style.marginRight=xe(r),n},xs=(e,t,n)=>{var r,a;switch(e){case"amsrm":r="AMS";break;case"textrm":r="Main";break;case"textsf":r="SansSerif";break;case"texttt":r="Typewriter";break;default:r=e}return t==="textbf"&&n==="textit"?a="BoldItalic":t==="textbf"?a="Bold":n==="textit"?a="Italic":a="Regular",r+"-"+a},Io={mathbf:{variant:"bold",fontName:"Main-Bold"},mathrm:{variant:"normal",fontName:"Main-Regular"},textit:{variant:"italic",fontName:"Main-Italic"},mathit:{variant:"italic",fontName:"Main-Italic"},mathnormal:{variant:"italic",fontName:"Math-Italic"},mathsfit:{variant:"sans-serif-italic",fontName:"SansSerif-Italic"},mathbb:{variant:"double-struck",fontName:"AMS-Regular"},mathcal:{variant:"script",fontName:"Caligraphic-Regular"},mathfrak:{variant:"fraktur",fontName:"Fraktur-Regular"},mathscr:{variant:"script",fontName:"Script-Regular"},mathsf:{variant:"sans-serif",fontName:"SansSerif-Regular"},mathtt:{variant:"monospace",fontName:"Typewriter-Regular"}},X3={vec:["vec",.471,.714],oiintSize1:["oiintSize1",.957,.499],oiintSize2:["oiintSize2",1.472,.659],oiiintSize1:["oiiintSize1",1.304,.499],oiiintSize2:["oiiintSize2",1.98,.659]},Y3=function(t,n){var[r,a,i]=X3[t],l=new Mr(r),c=new ar([l],{width:xe(a),height:xe(i),style:"width:"+xe(a),viewBox:"0 0 "+1e3*a+" "+1e3*i,preserveAspectRatio:"xMinYMin"}),h=zr(["overlay"],[c],n);return h.height=i,h.style.height=xe(i),h.style.width=xe(a),h},N0={number:3,unit:"mu"},jr={number:4,unit:"mu"},Kn={number:5,unit:"mu"},Qg={mord:{mop:N0,mbin:jr,mrel:Kn,minner:N0},mop:{mord:N0,mop:N0,mrel:Kn,minner:N0},mbin:{mord:jr,mop:jr,mopen:jr,minner:jr},mrel:{mord:Kn,mop:Kn,mopen:Kn,minner:Kn},mopen:{},mclose:{mop:N0,mbin:jr,mrel:Kn,minner:N0},mpunct:{mord:N0,mop:N0,mrel:Kn,mopen:N0,mclose:N0,mpunct:N0,minner:N0},minner:{mord:N0,mop:N0,mbin:jr,mrel:Kn,mopen:N0,mpunct:N0,minner:N0}},e$={mord:{mop:N0},mop:{mord:N0,mop:N0},mbin:{},mrel:{},mopen:{},mclose:{mop:N0},mpunct:{},minner:{mop:N0}},Z3={},Vs={},Ws={};function Se(e){for(var{type:t,names:n,props:r,handler:a,htmlBuilder:i,mathmlBuilder:l}=e,c={type:t,numArgs:r.numArgs,argTypes:r.argTypes,allowedInArgument:!!r.allowedInArgument,allowedInText:!!r.allowedInText,allowedInMath:r.allowedInMath===void 0?!0:r.allowedInMath,numOptionalArgs:r.numOptionalArgs||0,infix:!!r.infix,primitive:!!r.primitive,handler:a},h=0;h<n.length;++h)Z3[n[h]]=c;t&&(i&&(Vs[t]=i),l&&(Ws[t]=l))}function Qr(e){var{type:t,htmlBuilder:n,mathmlBuilder:r}=e;Se({type:t,names:[],props:{numArgs:0},handler(){throw new Error("Should never be called.")},htmlBuilder:n,mathmlBuilder:r})}var Us=function(t){return t.type==="ordgroup"&&t.body.length===1?t.body[0]:t},Y0=function(t){return t.type==="ordgroup"?t.body:[t]},t$=new Set(["leftmost","mbin","mopen","mrel","mop","mpunct"]),n$=new Set(["rightmost","mrel","mclose","mpunct"]),r$={display:Ve.DISPLAY,text:Ve.TEXT,script:Ve.SCRIPT,scriptscript:Ve.SCRIPTSCRIPT},a$={mord:"mord",mop:"mop",mbin:"mbin",mrel:"mrel",mopen:"mopen",mclose:"mclose",mpunct:"mpunct",minner:"minner"},rt=function(t,n,r,a){a===void 0&&(a=[null,null]);for(var i=[],l=0;l<t.length;l++){var c=c0(t[l],n);if(c instanceof Ca){var h=c.children;i.push(...h)}else i.push(c)}if(U3(i),!r)return i;var m=n;if(t.length===1){var p=t[0];p.type==="sizing"?m=n.havingSize(p.size):p.type==="styling"&&(m=n.havingStyle(r$[p.style]))}var $=de([a[0]||"leftmost"],[],n),_=de([a[1]||"rightmost"],[],n),A=r==="root";return Po(i,(C,F)=>{var H=F.classes[0],G=C.classes[0];H==="mbin"&&n$.has(G)?F.classes[0]="mord":G==="mbin"&&t$.has(H)&&(C.classes[0]="mord")},{node:$},_,A),Po(i,(C,F)=>{var H,G,U=Ho(F),K=Ho(C),W=U&&K?C.hasClass("mtight")?(H=e$[U])==null?void 0:H[K]:(G=Qg[U])==null?void 0:G[K]:null;if(W)return K3(W,m)},{node:$},_,A),i},Po=function(t,n,r,a,i){a&&t.push(a);for(var l=0;l<t.length;l++){var c=t[l],h=J3(c);if(h){Po(h.children,n,r,null,i);continue}var m=!c.hasClass("mspace");if(m){var p=n(c,r.node);p&&(r.insertAfter?r.insertAfter(p):(t.unshift(p),l++))}m?r.node=c:i&&c.hasClass("newline")&&(r.node=de(["leftmost"])),r.insertAfter=($=>_=>{t.splice($+1,0,_),l++})(l)}a&&t.pop()},J3=function(t){return t instanceof Ca||t instanceof yu||t instanceof Da&&t.hasClass("enclosing")?t:null},Oo=function(t,n){var r=J3(t);if(r){var a=r.children;if(a.length){if(n==="right")return Oo(a[a.length-1],"right");if(n==="left")return Oo(a[0],"left")}}return t},Ho=function(t,n){if(!t)return null;n&&(t=Oo(t,n));var r=t.classes[0];return a$[r]||null},vi=function(t,n){var r=["nulldelimiter"].concat(t.baseSizingClasses());return de(n.concat(r))},c0=function(t,n,r){if(!t)return de();if(Vs[t.type]){var a=Vs[t.type](t,n);if(r&&n.size!==r.size){a=de(n.sizingClasses(r),[a],n);var i=n.sizeMultiplier/r.sizeMultiplier;a.height*=i,a.depth*=i}return a}else throw new pe("Got group of unknown type: '"+t.type+"'")};function ys(e,t){var n=de(["base"],e,t),r=de(["strut"]);return r.style.height=xe(n.height+n.depth),n.depth&&(r.style.verticalAlign=xe(-n.depth)),n.children.unshift(r),n}function jo(e,t){var n=null;e.length===1&&e[0].type==="tag"&&(n=e[0].tag,e=e[0].body);var r=rt(e,t,"root"),a;r.length===2&&r[1].hasClass("tag")&&(a=r.pop());for(var i=[],l=[],c=0;c<r.length;c++)if(l.push(r[c]),r[c].hasClass("mbin")||r[c].hasClass("mrel")||r[c].hasClass("allowbreak")){for(var h=!1;c<r.length-1&&r[c+1].hasClass("mspace")&&!r[c+1].hasClass("newline");)c++,l.push(r[c]),r[c].hasClass("nobreak")&&(h=!0);h||(i.push(ys(l,t)),l=[])}else r[c].hasClass("newline")&&(l.pop(),l.length>0&&(i.push(ys(l,t)),l=[]),i.push(r[c]));l.length>0&&i.push(ys(l,t));var m;n?(m=ys(rt(n,t,!0),t),m.classes=["tag"],i.push(m)):a&&i.push(a);var p=de(["katex-html"],i);if(p.setAttribute("aria-hidden","true"),m){var $=m.children[0];$.style.height=xe(p.height+p.depth),p.depth&&($.style.verticalAlign=xe(-p.depth))}return p}function Q3(e){return new Ca(e)}class $e{constructor(t,n,r){this.type=void 0,this.attributes=void 0,this.children=void 0,this.classes=void 0,this.type=t,this.attributes={},this.children=n||[],this.classes=r||[]}setAttribute(t,n){this.attributes[t]=n}getAttribute(t){return this.attributes[t]}toNode(){var t=document.createElementNS("http://www.w3.org/1998/Math/MathML",this.type);for(var n in this.attributes)Object.prototype.hasOwnProperty.call(this.attributes,n)&&t.setAttribute(n,this.attributes[n]);this.classes.length>0&&(t.className=Dr(this.classes));for(var r=0;r<this.children.length;r++)if(this.children[r]instanceof Z0&&this.children[r+1]instanceof Z0){for(var a=this.children[r].toText()+this.children[++r].toText();this.children[r+1]instanceof Z0;)a+=this.children[++r].toText();t.appendChild(new Z0(a).toNode())}else t.appendChild(this.children[r].toNode());return t}toMarkup(){var t="<"+this.type;for(var n in this.attributes)Object.prototype.hasOwnProperty.call(this.attributes,n)&&(t+=" "+n+'="',t+=pt(this.attributes[n]),t+='"');this.classes.length>0&&(t+=' class ="'+pt(Dr(this.classes))+'"'),t+=">";for(var r=0;r<this.children.length;r++)t+=this.children[r].toMarkup();return t+="</"+this.type+">",t}toText(){return this.children.map(t=>t.toText()).join("")}}class Z0{constructor(t){this.text=void 0,this.text=t}toNode(){return document.createTextNode(this.text)}toMarkup(){return pt(this.toText())}toText(){return this.text}}class em{constructor(t){this.width=void 0,this.character=void 0,this.width=t,t>=.05555&&t<=.05556?this.character=" ":t>=.1666&&t<=.1667?this.character=" ":t>=.2222&&t<=.2223?this.character=" ":t>=.2777&&t<=.2778?this.character="  ":t>=-.05556&&t<=-.05555?this.character=" ⁣":t>=-.1667&&t<=-.1666?this.character=" ⁣":t>=-.2223&&t<=-.2222?this.character=" ⁣":t>=-.2778&&t<=-.2777?this.character=" ⁣":this.character=null}toNode(){if(this.character)return document.createTextNode(this.character);var t=document.createElementNS("http://www.w3.org/1998/Math/MathML","mspace");return t.setAttribute("width",xe(this.width)),t}toMarkup(){return this.character?"<mtext>"+this.character+"</mtext>":'<mspace width="'+xe(this.width)+'"/>'}toText(){return this.character?this.character:" "}}var i$=new Set(["\\imath","\\jmath"]),s$=new Set(["mrow","mtable"]),un=function(t,n,r){return T0[n][t]&&T0[n][t].replace&&t.charCodeAt(0)!==55349&&!(W3.hasOwnProperty(t)&&r&&(r.fontFamily&&r.fontFamily.slice(4,6)==="tt"||r.font&&r.font.slice(4,6)==="tt"))&&(t=T0[n][t].replace),new Z0(t)},Cl=function(t){return t.length===1?t[0]:new $e("mrow",t)},u$={mathit:"italic",boldsymbol:e=>e.type==="textord"?"bold":"bold-italic",mathbf:"bold",mathbb:"double-struck",mathsfit:"sans-serif-italic",mathfrak:"fraktur",mathscr:"script",mathcal:"script",mathsf:"sans-serif",mathtt:"monospace"},Dl=(e,t)=>{if(e.mode==="text"){if(t.fontFamily==="texttt")return"monospace";if(t.fontFamily==="textsf")return t.fontShape==="textit"&&t.fontWeight==="textbf"?"sans-serif-bold-italic":t.fontShape==="textit"?"sans-serif-italic":t.fontWeight==="textbf"?"bold-sans-serif":"sans-serif";if(t.fontShape==="textit"&&t.fontWeight==="textbf")return"bold-italic";if(t.fontShape==="textit")return"italic";if(t.fontWeight==="textbf")return"bold"}var n=t.font;if(!n||n==="mathnormal")return null;var r=e.mode,a=u$[n];if(a)return typeof a=="function"?a(e):a;var i=e.text;if(i$.has(i))return null;if(T0[r][i]){var l=T0[r][i].replace;l&&(i=l)}var c=Io[n].fontName;return Sl(i,c,r)?Io[n].variant:null};function to(e){if(!e)return!1;if(e.type==="mi"&&e.children.length===1){var t=e.children[0];return t instanceof Z0&&t.text==="."}else if(e.type==="mo"&&e.children.length===1&&e.getAttribute("separator")==="true"&&e.getAttribute("lspace")==="0em"&&e.getAttribute("rspace")==="0em"){var n=e.children[0];return n instanceof Z0&&n.text===","}else return!1}var Yt=function(t,n,r){if(t.length===1){var a=$0(t[0],n);return r&&a instanceof $e&&a.type==="mo"&&(a.setAttribute("lspace","0em"),a.setAttribute("rspace","0em")),[a]}for(var i=[],l,c=0;c<t.length;c++){var h=$0(t[c],n);if(h instanceof $e&&l instanceof $e){if(h.type==="mtext"&&l.type==="mtext"&&h.getAttribute("mathvariant")===l.getAttribute("mathvariant")){l.children.push(...h.children);continue}else if(h.type==="mn"&&l.type==="mn"){l.children.push(...h.children);continue}else if(to(h)&&l.type==="mn"){l.children.push(...h.children);continue}else if(h.type==="mn"&&to(l))h.children=[...l.children,...h.children],i.pop();else if((h.type==="msup"||h.type==="msub")&&h.children.length>=1&&(l.type==="mn"||to(l))){var m=h.children[0];m instanceof $e&&m.type==="mn"&&(m.children=[...l.children,...m.children],i.pop())}else if(l.type==="mi"&&l.children.length===1){var p=l.children[0];if(p instanceof Z0&&p.text==="̸"&&(h.type==="mo"||h.type==="mi"||h.type==="mn")){var $=h.children[0];$ instanceof Z0&&$.text.length>0&&($.text=$.text.slice(0,1)+"̸"+$.text.slice(1),i.pop())}}}i.push(h),l=h}return i},Er=function(t,n,r){return Cl(Yt(t,n,r))},$0=function(t,n){if(!t)return new $e("mrow");if(Ws[t.type])return Ws[t.type](t,n);throw new pe("Got group of unknown type: '"+t.type+"'")};function J4(e,t,n,r,a){var i=Yt(e,n),l;i.length===1&&i[0]instanceof $e&&s$.has(i[0].type)?l=i[0]:l=new $e("mrow",i);var c=new $e("annotation",[new Z0(t)]);c.setAttribute("encoding","application/x-tex");var h=new $e("semantics",[l,c]),m=new $e("math",[h]);m.setAttribute("xmlns","http://www.w3.org/1998/Math/MathML"),r&&m.setAttribute("display","block");var p=a?"katex":"katex-mathml";return de([p],[m])}var o$=[[1,1,1],[2,1,1],[3,1,1],[4,2,1],[5,2,1],[6,3,1],[7,4,2],[8,6,3],[9,7,6],[10,8,7],[11,10,9]],Q4=[.5,.6,.7,.8,.9,1,1.2,1.44,1.728,2.074,2.488],eh=function(t,n){return n.size<2?t:o$[t-1][n.size-1]};class Jn{constructor(t){this.style=void 0,this.color=void 0,this.size=void 0,this.textSize=void 0,this.phantom=void 0,this.font=void 0,this.fontFamily=void 0,this.fontWeight=void 0,this.fontShape=void 0,this.sizeMultiplier=void 0,this.maxSize=void 0,this.minRuleThickness=void 0,this._fontMetrics=void 0,this.style=t.style,this.color=t.color,this.size=t.size||Jn.BASESIZE,this.textSize=t.textSize||this.size,this.phantom=!!t.phantom,this.font=t.font||"",this.fontFamily=t.fontFamily||"",this.fontWeight=t.fontWeight||"",this.fontShape=t.fontShape||"",this.sizeMultiplier=Q4[this.size-1],this.maxSize=t.maxSize,this.minRuleThickness=t.minRuleThickness,this._fontMetrics=void 0}extend(t){var n={style:this.style,size:this.size,textSize:this.textSize,color:this.color,phantom:this.phantom,font:this.font,fontFamily:this.fontFamily,fontWeight:this.fontWeight,fontShape:this.fontShape,maxSize:this.maxSize,minRuleThickness:this.minRuleThickness};return Object.assign(n,t),new Jn(n)}havingStyle(t){return this.style===t?this:this.extend({style:t,size:eh(this.textSize,t)})}havingCrampedStyle(){return this.havingStyle(this.style.cramp())}havingSize(t){return this.size===t&&this.textSize===t?this:this.extend({style:this.style.text(),size:t,textSize:t,sizeMultiplier:Q4[t-1]})}havingBaseStyle(t){t=t||this.style.text();var n=eh(Jn.BASESIZE,t);return this.size===n&&this.textSize===Jn.BASESIZE&&this.style===t?this:this.extend({style:t,size:n})}havingBaseSizing(){var t;switch(this.style.id){case 4:case 5:t=3;break;case 6:case 7:t=1;break;default:t=6}return this.extend({style:this.style.text(),size:t})}withColor(t){return this.extend({color:t})}withPhantom(){return this.extend({phantom:!0})}withFont(t){return this.extend({font:t})}withTextFontFamily(t){return this.extend({fontFamily:t,font:""})}withTextFontWeight(t){return this.extend({fontWeight:t,font:""})}withTextFontShape(t){return this.extend({fontShape:t,font:""})}sizingClasses(t){return t.size!==this.size?["sizing","reset-size"+t.size,"size"+this.size]:[]}baseSizingClasses(){return this.size!==Jn.BASESIZE?["sizing","reset-size"+this.size,"size"+Jn.BASESIZE]:[]}fontMetrics(){return this._fontMetrics||(this._fontMetrics=Vg(this.size)),this._fontMetrics}getColor(){return this.phantom?"transparent":this.color}}Jn.BASESIZE=6;var tm=function(t){return new Jn({style:t.displayMode?Ve.DISPLAY:Ve.TEXT,maxSize:t.maxSize,minRuleThickness:t.minRuleThickness})},nm=function(t,n){if(n.displayMode){var r=["katex-display"];n.leqno&&r.push("leqno"),n.fleqn&&r.push("fleqn"),t=de(r,[t])}return t},l$=function(t,n,r){var a=tm(r),i;if(r.output==="mathml")return J4(t,n,a,r.displayMode,!0);if(r.output==="html"){var l=jo(t,a);i=de(["katex"],[l])}else{var c=J4(t,n,a,r.displayMode,!1),h=jo(t,a);i=de(["katex"],[c,h])}return nm(i,r)},c$=function(t,n,r){var a=tm(r),i=jo(t,a),l=de(["katex"],[i]);return nm(l,r)},h$={widehat:"^",widecheck:"ˇ",widetilde:"~",utilde:"~",overleftarrow:"←",underleftarrow:"←",xleftarrow:"←",overrightarrow:"→",underrightarrow:"→",xrightarrow:"→",underbrace:"⏟",overbrace:"⏞",underbracket:"⎵",overbracket:"⎴",overgroup:"⏠",undergroup:"⏡",overleftrightarrow:"↔",underleftrightarrow:"↔",xleftrightarrow:"↔",Overrightarrow:"⇒",xRightarrow:"⇒",overleftharpoon:"↼",xleftharpoonup:"↼",overrightharpoon:"⇀",xrightharpoonup:"⇀",xLeftarrow:"⇐",xLeftrightarrow:"⇔",xhookleftarrow:"↩",xhookrightarrow:"↪",xmapsto:"↦",xrightharpoondown:"⇁",xleftharpoondown:"↽",xrightleftharpoons:"⇌",xleftrightharpoons:"⇋",xtwoheadleftarrow:"↞",xtwoheadrightarrow:"↠",xlongequal:"=",xtofrom:"⇄",xrightleftarrows:"⇄",xrightequilibrium:"⇌",xleftequilibrium:"⇋","\\cdrightarrow":"→","\\cdleftarrow":"←","\\cdlongequal":"="},wu=function(t){var n=new $e("mo",[new Z0(h$[t.replace(/^\\/,"")])]);return n.setAttribute("stretchy","true"),n},f$={overrightarrow:[["rightarrow"],.888,522,"xMaxYMin"],overleftarrow:[["leftarrow"],.888,522,"xMinYMin"],underrightarrow:[["rightarrow"],.888,522,"xMaxYMin"],underleftarrow:[["leftarrow"],.888,522,"xMinYMin"],xrightarrow:[["rightarrow"],1.469,522,"xMaxYMin"],"\\cdrightarrow":[["rightarrow"],3,522,"xMaxYMin"],xleftarrow:[["leftarrow"],1.469,522,"xMinYMin"],"\\cdleftarrow":[["leftarrow"],3,522,"xMinYMin"],Overrightarrow:[["doublerightarrow"],.888,560,"xMaxYMin"],xRightarrow:[["doublerightarrow"],1.526,560,"xMaxYMin"],xLeftarrow:[["doubleleftarrow"],1.526,560,"xMinYMin"],overleftharpoon:[["leftharpoon"],.888,522,"xMinYMin"],xleftharpoonup:[["leftharpoon"],.888,522,"xMinYMin"],xleftharpoondown:[["leftharpoondown"],.888,522,"xMinYMin"],overrightharpoon:[["rightharpoon"],.888,522,"xMaxYMin"],xrightharpoonup:[["rightharpoon"],.888,522,"xMaxYMin"],xrightharpoondown:[["rightharpoondown"],.888,522,"xMaxYMin"],xlongequal:[["longequal"],.888,334,"xMinYMin"],"\\cdlongequal":[["longequal"],3,334,"xMinYMin"],xtwoheadleftarrow:[["twoheadleftarrow"],.888,334,"xMinYMin"],xtwoheadrightarrow:[["twoheadrightarrow"],.888,334,"xMaxYMin"],overleftrightarrow:[["leftarrow","rightarrow"],.888,522],overbrace:[["leftbrace","midbrace","rightbrace"],1.6,548],underbrace:[["leftbraceunder","midbraceunder","rightbraceunder"],1.6,548],underleftrightarrow:[["leftarrow","rightarrow"],.888,522],xleftrightarrow:[["leftarrow","rightarrow"],1.75,522],xLeftrightarrow:[["doubleleftarrow","doublerightarrow"],1.75,560],xrightleftharpoons:[["leftharpoondownplus","rightharpoonplus"],1.75,716],xleftrightharpoons:[["leftharpoonplus","rightharpoondownplus"],1.75,716],xhookleftarrow:[["leftarrow","righthook"],1.08,522],xhookrightarrow:[["lefthook","rightarrow"],1.08,522],overlinesegment:[["leftlinesegment","rightlinesegment"],.888,522],underlinesegment:[["leftlinesegment","rightlinesegment"],.888,522],overbracket:[["leftbracketover","rightbracketover"],1.6,440],underbracket:[["leftbracketunder","rightbracketunder"],1.6,410],overgroup:[["leftgroup","rightgroup"],.888,342],undergroup:[["leftgroupunder","rightgroupunder"],.888,342],xmapsto:[["leftmapsto","rightarrow"],1.5,522],xtofrom:[["leftToFrom","rightToFrom"],1.75,528],xrightleftarrows:[["baraboveleftarrow","rightarrowabovebar"],1.75,901],xrightequilibrium:[["baraboveshortleftharpoon","rightharpoonaboveshortbar"],1.75,716],xleftequilibrium:[["shortbaraboveleftharpoon","shortrightharpoonabovebar"],1.75,716]},m$=new Set(["widehat","widecheck","widetilde","utilde"]),ku=function(t,n){function r(){var c=4e5,h=t.label.slice(1);if(m$.has(h)&&"base"in t){var m=t.base.type==="ordgroup"?t.base.body.length:1,p,$,_;if(m>5)h==="widehat"||h==="widecheck"?(p=420,c=2364,_=.42,$=h+"4"):(p=312,c=2340,_=.34,$="tilde4");else{var A=[1,1,2,2,3,3][m];h==="widehat"||h==="widecheck"?(c=[0,1062,2364,2364,2364][A],p=[0,239,300,360,420][A],_=[0,.24,.3,.3,.36,.42][A],$=h+A):(c=[0,600,1033,2339,2340][A],p=[0,260,286,306,312][A],_=[0,.26,.286,.3,.306,.34][A],$="tilde"+A)}var C=new Mr($),F=new ar([C],{width:"100%",height:xe(_),viewBox:"0 0 "+c+" "+p,preserveAspectRatio:"none"});return{span:zr([],[F],n),minWidth:0,height:_}}else{var H=[],G=f$[h];if(!G)throw new Error('No SVG data for "'+h+'".');var[U,K,W]=G,te=W/1e3,ee=U.length,oe,he;if(ee===1){if(G.length!==4)throw new Error('Expected 4-tuple for single-path SVG data "'+h+'".');oe=["hide-tail"],he=[G[3]]}else if(ee===2)oe=["halfarrow-left","halfarrow-right"],he=["xMinYMin","xMaxYMin"];else if(ee===3)oe=["brace-left","brace-center","brace-right"],he=["xMinYMin","xMidYMin","xMaxYMin"];else throw new Error(`Correct katexImagesData or update code here to support
                    `+ee+" children.");for(var we=0;we<ee;we++){var Ne=new Mr(U[we]),Pe=new ar([Ne],{width:"400em",height:xe(te),viewBox:"0 0 "+c+" "+W,preserveAspectRatio:he[we]+" slice"}),ie=zr([oe[we]],[Pe],n);if(ee===1)return{span:ie,minWidth:K,height:te};ie.style.height=xe(te),H.push(ie)}return{span:de(["stretchy"],H,n),minWidth:K,height:te}}}var{span:a,minWidth:i,height:l}=r();return a.height=l,a.style.height=xe(l),i>0&&(a.style.minWidth=xe(i)),a},d$=function(t,n,r,a,i){var l,c=t.height+t.depth+r+a;if(/fbox|color|angl/.test(n)){if(l=de(["stretchy",n],[],i),n==="fbox"){var h=i.color&&i.getColor();h&&(l.style.borderColor=h)}}else{var m=[];/^[bx]cancel$/.test(n)&&m.push(new No({x1:"0",y1:"0",x2:"100%",y2:"100%","stroke-width":"0.046em"})),/^x?cancel$/.test(n)&&m.push(new No({x1:"0",y1:"100%",x2:"100%",y2:"0","stroke-width":"0.046em"}));var p=new ar(m,{width:"100%",height:xe(c)});l=zr([],[p],i)}return l.height=c,l.style.height=xe(c),l},p$={bin:1,close:1,inner:1,open:1,punct:1,rel:1},b$={"accent-token":1,mathord:1,"op-token":1,spacing:1,textord:1};function g$(e){return e in p$}function Xe(e,t){if(!e||e.type!==t)throw new Error("Expected node of type "+t+", but got "+(e?"node of type "+e.type:String(e)));return e}function Su(e){var t=Au(e);if(!t)throw new Error("Expected node of symbol group type, but got "+(e?"node of type "+e.type:String(e)));return t}function Au(e){return e&&(e.type==="atom"||b$.hasOwnProperty(e.type))?e:null}var rm=e=>{if(e instanceof Kt)return e;if(Gg(e)&&e.children.length===1)return rm(e.children[0])},Ml=(e,t)=>{var n,r,a;e&&e.type==="supsub"?(r=Xe(e.base,"accent"),n=r.base,e.base=n,a=jg(c0(e,t)),e.base=r):(r=Xe(e,"accent"),n=r.base);var i=c0(n,t.havingCrampedStyle()),l=r.isShifty&&sr(n),c=0;if(l){var h,m;c=(h=(m=rm(i))==null?void 0:m.skew)!=null?h:0}var p=r.label==="\\c",$=p?i.height+i.depth:Math.min(i.height,t.fontMetrics().xHeight),_;if(r.isStretchy)_=ku(r,t),_=l0({positionType:"firstBaseline",children:[{type:"elem",elem:i},{type:"elem",elem:_,wrapperClasses:["svg-align"],wrapperStyle:c>0?{width:"calc(100% - "+xe(2*c)+")",marginLeft:xe(2*c)}:void 0}]});else{var A,C;r.label==="\\vec"?(A=Y3("vec",t),C=X3.vec[1]):(A=_u({mode:r.mode,text:r.label},t,"textord"),A=Hg(A),A.italic=0,C=A.width,p&&($+=A.depth)),_=de(["accent-body"],[A]);var F=r.label==="\\textcircled";F&&(_.classes.push("accent-full"),$=i.height);var H=c;F||(H-=C/2),_.style.left=xe(H),r.label==="\\textcircled"&&(_.style.top=".2em"),_=l0({positionType:"firstBaseline",children:[{type:"elem",elem:i},{type:"kern",size:-$},{type:"elem",elem:_}]})}var G=de(["mord","accent"],[_],t);return a?(a.children[0]=G,a.height=Math.max(G.height,a.height),a.classes[0]="mord",a):G},am=(e,t)=>{var n=e.isStretchy?wu(e.label):new $e("mo",[un(e.label,e.mode)]),r=new $e("mover",[$0(e.base,t),n]);return r.setAttribute("accent","true"),r},$$=new RegExp(["\\acute","\\grave","\\ddot","\\tilde","\\bar","\\breve","\\check","\\hat","\\vec","\\dot","\\mathring"].map(e=>"\\"+e).join("|"));Se({type:"accent",names:["\\acute","\\grave","\\ddot","\\tilde","\\bar","\\breve","\\check","\\hat","\\vec","\\dot","\\mathring","\\widecheck","\\widehat","\\widetilde","\\overrightarrow","\\overleftarrow","\\Overrightarrow","\\overleftrightarrow","\\overgroup","\\overlinesegment","\\overleftharpoon","\\overrightharpoon"],props:{numArgs:1},handler:(e,t)=>{var n=Us(t[0]),r=!$$.test(e.funcName),a=!r||e.funcName==="\\widehat"||e.funcName==="\\widetilde"||e.funcName==="\\widecheck";return{type:"accent",mode:e.parser.mode,label:e.funcName,isStretchy:r,isShifty:a,base:n}},htmlBuilder:Ml,mathmlBuilder:am});Se({type:"accent",names:["\\'","\\`","\\^","\\~","\\=","\\u","\\.",'\\"',"\\c","\\r","\\H","\\v","\\textcircled"],props:{numArgs:1,allowedInText:!0,allowedInMath:!0,argTypes:["primitive"]},handler:(e,t)=>{var n=t[0],r=e.parser.mode;return r==="math"&&(e.parser.settings.reportNonstrict("mathVsTextAccents","LaTeX's accent "+e.funcName+" works only in text mode"),r="text"),{type:"accent",mode:r,label:e.funcName,isStretchy:!1,isShifty:!0,base:n}},htmlBuilder:Ml,mathmlBuilder:am});Se({type:"accentUnder",names:["\\underleftarrow","\\underrightarrow","\\underleftrightarrow","\\undergroup","\\underlinesegment","\\utilde"],props:{numArgs:1},handler:(e,t)=>{var{parser:n,funcName:r}=e,a=t[0];return{type:"accentUnder",mode:n.mode,label:r,base:a}},htmlBuilder:(e,t)=>{var n=c0(e.base,t),r=ku(e,t),a=e.label==="\\utilde"?.12:0,i=l0({positionType:"top",positionData:n.height,children:[{type:"elem",elem:r,wrapperClasses:["svg-align"]},{type:"kern",size:a},{type:"elem",elem:n}]});return de(["mord","accentunder"],[i],t)},mathmlBuilder:(e,t)=>{var n=wu(e.label),r=new $e("munder",[$0(e.base,t),n]);return r.setAttribute("accentunder","true"),r}});var vs=e=>{var t=new $e("mpadded",e?[e]:[]);return t.setAttribute("width","+0.6em"),t.setAttribute("lspace","0.3em"),t};Se({type:"xArrow",names:["\\xleftarrow","\\xrightarrow","\\xLeftarrow","\\xRightarrow","\\xleftrightarrow","\\xLeftrightarrow","\\xhookleftarrow","\\xhookrightarrow","\\xmapsto","\\xrightharpoondown","\\xrightharpoonup","\\xleftharpoondown","\\xleftharpoonup","\\xrightleftharpoons","\\xleftrightharpoons","\\xlongequal","\\xtwoheadrightarrow","\\xtwoheadleftarrow","\\xtofrom","\\xrightleftarrows","\\xrightequilibrium","\\xleftequilibrium","\\\\cdrightarrow","\\\\cdleftarrow","\\\\cdlongequal"],props:{numArgs:1,numOptionalArgs:1},handler(e,t,n){var{parser:r,funcName:a}=e;return{type:"xArrow",mode:r.mode,label:a,body:t[0],below:n[0]}},htmlBuilder(e,t){var n=t.style,r=t.havingStyle(n.sup()),a=ka(c0(e.body,r,t),t),i=e.label.slice(0,2)==="\\x"?"x":"cd";a.classes.push(i+"-arrow-pad");var l;e.below&&(r=t.havingStyle(n.sub()),l=ka(c0(e.below,r,t),t),l.classes.push(i+"-arrow-pad"));var c=ku(e,t),h=-t.fontMetrics().axisHeight+.5*c.height,m=-t.fontMetrics().axisHeight-.5*c.height-.111;(a.depth>.25||e.label==="\\xleftequilibrium")&&(m-=a.depth);var p;if(l){var $=-t.fontMetrics().axisHeight+l.height+.5*c.height+.111;p=l0({positionType:"individualShift",children:[{type:"elem",elem:a,shift:m},{type:"elem",elem:c,shift:h,wrapperClasses:["svg-align"]},{type:"elem",elem:l,shift:$}]})}else p=l0({positionType:"individualShift",children:[{type:"elem",elem:a,shift:m},{type:"elem",elem:c,shift:h,wrapperClasses:["svg-align"]}]});return de(["mrel","x-arrow"],[p],t)},mathmlBuilder(e,t){var n=wu(e.label);n.setAttribute("minsize",e.label.charAt(0)==="x"?"1.75em":"3.0em");var r;if(e.body){var a=vs($0(e.body,t));if(e.below){var i=vs($0(e.below,t));r=new $e("munderover",[n,i,a])}else r=new $e("mover",[n,a])}else if(e.below){var l=vs($0(e.below,t));r=new $e("munder",[n,l])}else r=vs(),r=new $e("mover",[n,r]);return r}});function im(e,t){var n=rt(e.body,t,!0);return de([e.mclass],n,t)}function sm(e,t){var n,r=Yt(e.body,t);return e.mclass==="minner"?n=new $e("mpadded",r):e.mclass==="mord"?e.isCharacterBox?(n=r[0],n.type="mi"):n=new $e("mi",r):(e.isCharacterBox?(n=r[0],n.type="mo"):n=new $e("mo",r),e.mclass==="mbin"?(n.attributes.lspace="0.22em",n.attributes.rspace="0.22em"):e.mclass==="mpunct"?(n.attributes.lspace="0em",n.attributes.rspace="0.17em"):e.mclass==="mopen"||e.mclass==="mclose"?(n.attributes.lspace="0em",n.attributes.rspace="0em"):e.mclass==="minner"&&(n.attributes.lspace="0.0556em",n.attributes.width="+0.1111em")),n}Se({type:"mclass",names:["\\mathord","\\mathbin","\\mathrel","\\mathopen","\\mathclose","\\mathpunct","\\mathinner"],props:{numArgs:1,primitive:!0},handler(e,t){var{parser:n,funcName:r}=e,a=t[0];return{type:"mclass",mode:n.mode,mclass:"m"+r.slice(5),body:Y0(a),isCharacterBox:sr(a)}},htmlBuilder:im,mathmlBuilder:sm});var Tu=e=>{var t=e.type==="ordgroup"&&e.body.length?e.body[0]:e;return t.type==="atom"&&(t.family==="bin"||t.family==="rel")?"m"+t.family:"mord"};Se({type:"mclass",names:["\\@binrel"],props:{numArgs:2},handler(e,t){var{parser:n}=e;return{type:"mclass",mode:n.mode,mclass:Tu(t[0]),body:Y0(t[1]),isCharacterBox:sr(t[1])}}});Se({type:"mclass",names:["\\stackrel","\\overset","\\underset"],props:{numArgs:2},handler(e,t){var{parser:n,funcName:r}=e,a=t[1],i=t[0],l;r!=="\\stackrel"?l=Tu(a):l="mrel";var c={type:"op",mode:a.mode,limits:!0,alwaysHandleSupSub:!0,parentIsSupSub:!1,symbol:!1,suppressBaseShift:r!=="\\stackrel",body:Y0(a)},h={type:"supsub",mode:i.mode,base:c,sup:r==="\\underset"?null:i,sub:r==="\\underset"?i:null};return{type:"mclass",mode:n.mode,mclass:l,body:[h],isCharacterBox:sr(h)}},htmlBuilder:im,mathmlBuilder:sm});Se({type:"pmb",names:["\\pmb"],props:{numArgs:1,allowedInText:!0},handler(e,t){var{parser:n}=e;return{type:"pmb",mode:n.mode,mclass:Tu(t[0]),body:Y0(t[0])}},htmlBuilder(e,t){var n=rt(e.body,t,!0),r=de([e.mclass],n,t);return r.style.textShadow="0.02em 0.01em 0.04px",r},mathmlBuilder(e,t){var n=Yt(e.body,t),r=new $e("mstyle",n);return r.setAttribute("style","text-shadow: 0.02em 0.01em 0.04px"),r}});var x$={">":"\\\\cdrightarrow","<":"\\\\cdleftarrow","=":"\\\\cdlongequal",A:"\\uparrow",V:"\\downarrow","|":"\\Vert",".":"no arrow"},th=()=>({type:"styling",body:[],mode:"math",style:"display",resetFont:!0}),nh=e=>e.type==="textord"&&e.text==="@",y$=(e,t)=>(e.type==="mathord"||e.type==="atom")&&e.text===t;function v$(e,t,n){var r=x$[e];switch(r){case"\\\\cdrightarrow":case"\\\\cdleftarrow":return n.callFunction(r,[t[0]],[t[1]]);case"\\uparrow":case"\\downarrow":{var a=n.callFunction("\\\\cdleft",[t[0]],[]),i={type:"atom",text:r,mode:"math",family:"rel"},l=n.callFunction("\\Big",[i],[]),c=n.callFunction("\\\\cdright",[t[1]],[]),h={type:"ordgroup",mode:"math",body:[a,l,c]};return n.callFunction("\\\\cdparent",[h],[])}case"\\\\cdlongequal":return n.callFunction("\\\\cdlongequal",[],[]);case"\\Vert":{var m={type:"textord",text:"\\Vert",mode:"math"};return n.callFunction("\\Big",[m],[])}default:return{type:"textord",text:" ",mode:"math"}}}function _$(e){var t=[];for(e.gullet.beginGroup(),e.gullet.macros.set("\\cr","\\\\\\relax"),e.gullet.beginGroup();;){t.push(e.parseExpression(!1,"\\\\")),e.gullet.endGroup(),e.gullet.beginGroup();var n=e.fetch().text;if(n==="&"||n==="\\\\")e.consume();else if(n==="\\end"){t[t.length-1].length===0&&t.pop();break}else throw new pe("Expected \\\\ or \\cr or \\end",e.nextToken)}for(var r=[],a=[r],i=0;i<t.length;i++){for(var l=t[i],c=th(),h=0;h<l.length;h++)if(!nh(l[h]))c.body.push(l[h]);else{r.push(c),h+=1;var m=Su(l[h]).text,p=new Array(2);if(p[0]={type:"ordgroup",mode:"math",body:[]},p[1]={type:"ordgroup",mode:"math",body:[]},!"=|.".includes(m))if("<>AV".includes(m))for(var $=0;$<2;$++){for(var _=!0,A=h+1;A<l.length;A++){if(y$(l[A],m)){_=!1,h=A;break}if(nh(l[A]))throw new pe("Missing a "+m+" character to complete a CD arrow.",l[A]);p[$].body.push(l[A])}if(_)throw new pe("Missing a "+m+" character to complete a CD arrow.",l[h])}else throw new pe('Expected one of "<>AV=|." after @',l[h]);var C=v$(m,p,e),F={type:"styling",body:[C],mode:"math",style:"display",resetFont:!0};r.push(F),c=th()}i%2===0?r.push(c):r.shift(),r=[],a.push(r)}e.gullet.endGroup(),e.gullet.endGroup();var H=new Array(a[0].length).fill({type:"align",align:"c",pregap:.25,postgap:.25});return{type:"array",mode:"math",body:a,arraystretch:1,addJot:!0,rowGaps:[null],cols:H,colSeparationType:"CD",hLinesBeforeRow:new Array(a.length+1).fill([])}}Se({type:"cdlabel",names:["\\\\cdleft","\\\\cdright"],props:{numArgs:1},handler(e,t){var{parser:n,funcName:r}=e;return{type:"cdlabel",mode:n.mode,side:r.slice(4),label:t[0]}},htmlBuilder(e,t){var n=t.havingStyle(t.style.sup()),r=ka(c0(e.label,n,t),t);return r.classes.push("cd-label-"+e.side),r.style.bottom=xe(.8-r.depth),r.height=0,r.depth=0,r},mathmlBuilder(e,t){var n=new $e("mrow",[$0(e.label,t)]);return n=new $e("mpadded",[n]),n.setAttribute("width","0"),e.side==="left"&&n.setAttribute("lspace","-1width"),n.setAttribute("voffset","0.7em"),n=new $e("mstyle",[n]),n.setAttribute("displaystyle","false"),n.setAttribute("scriptlevel","1"),n}});Se({type:"cdlabelparent",names:["\\\\cdparent"],props:{numArgs:1},handler(e,t){var{parser:n}=e;return{type:"cdlabelparent",mode:n.mode,fragment:t[0]}},htmlBuilder(e,t){var n=ka(c0(e.fragment,t),t);return n.classes.push("cd-vert-arrow"),n},mathmlBuilder(e,t){return new $e("mrow",[$0(e.fragment,t)])}});Se({type:"textord",names:["\\@char"],props:{numArgs:1,allowedInText:!0},handler(e,t){for(var{parser:n}=e,r=Xe(t[0],"ordgroup"),a=r.body,i="",l=0;l<a.length;l++){var c=Xe(a[l],"textord");i+=c.text}var h=parseInt(i),m;if(isNaN(h))throw new pe("\\@char has non-numeric argument "+i);if(h<0||h>=1114111)throw new pe("\\@char with invalid code point "+i);return h<=65535?m=String.fromCharCode(h):(h-=65536,m=String.fromCharCode((h>>10)+55296,(h&1023)+56320)),{type:"textord",mode:n.mode,text:m}}});var um=(e,t)=>{var n=rt(e.body,t.withColor(e.color),!1);return or(n)},om=(e,t)=>{var n=Yt(e.body,t.withColor(e.color)),r=new $e("mstyle",n);return r.setAttribute("mathcolor",e.color),r};Se({type:"color",names:["\\textcolor"],props:{numArgs:2,allowedInText:!0,argTypes:["color","original"]},handler(e,t){var{parser:n}=e,r=Xe(t[0],"color-token").color,a=t[1];return{type:"color",mode:n.mode,color:r,body:Y0(a)}},htmlBuilder:um,mathmlBuilder:om});Se({type:"color",names:["\\color"],props:{numArgs:1,allowedInText:!0,argTypes:["color"]},handler(e,t){var{parser:n,breakOnTokenText:r}=e,a=Xe(t[0],"color-token").color;n.gullet.macros.set("\\current@color",a);var i=n.parseExpression(!0,r);return{type:"color",mode:n.mode,color:a,body:i}},htmlBuilder:um,mathmlBuilder:om});Se({type:"cr",names:["\\\\"],props:{numArgs:0,numOptionalArgs:0,allowedInText:!0},handler(e,t,n){var{parser:r}=e,a=r.gullet.future().text==="["?r.parseSizeGroup(!0):null,i=!r.settings.displayMode||!r.settings.useStrictBehavior("newLineInDisplayMode","In LaTeX, \\\\ or \\newline does nothing in display mode");return{type:"cr",mode:r.mode,newLine:i,size:a&&Xe(a,"size").value}},htmlBuilder(e,t){var n=de(["mspace"],[],t);return e.newLine&&(n.classes.push("newline"),e.size&&(n.style.marginTop=xe(B0(e.size,t)))),n},mathmlBuilder(e,t){var n=new $e("mspace");return e.newLine&&(n.setAttribute("linebreak","newline"),e.size&&n.setAttribute("height",xe(B0(e.size,t)))),n}});var Go={"\\global":"\\global","\\long":"\\\\globallong","\\\\globallong":"\\\\globallong","\\def":"\\gdef","\\gdef":"\\gdef","\\edef":"\\xdef","\\xdef":"\\xdef","\\let":"\\\\globallet","\\futurelet":"\\\\globalfuture"},lm=e=>{var t=e.text;if(/^(?:[\\{}$&#^_]|EOF)$/.test(t))throw new pe("Expected a control sequence",e);return t},w$=e=>{var t=e.gullet.popToken();return t.text==="="&&(t=e.gullet.popToken(),t.text===" "&&(t=e.gullet.popToken())),t},cm=(e,t,n,r)=>{var a=e.gullet.macros.get(n.text);a==null&&(n.noexpand=!0,a={tokens:[n],numArgs:0,unexpandable:!e.gullet.isExpandable(n.text)}),e.gullet.macros.set(t,a,r)};Se({type:"internal",names:["\\global","\\long","\\\\globallong"],props:{numArgs:0,allowedInText:!0},handler(e){var{parser:t,funcName:n}=e;t.consumeSpaces();var r=t.fetch();if(Go[r.text])return(n==="\\global"||n==="\\\\globallong")&&(r.text=Go[r.text]),Xe(t.parseFunction(),"internal");throw new pe("Invalid token after macro prefix",r)}});Se({type:"internal",names:["\\def","\\gdef","\\edef","\\xdef"],props:{numArgs:0,allowedInText:!0,primitive:!0},handler(e){var{parser:t,funcName:n}=e,r=t.gullet.popToken(),a=r.text;if(/^(?:[\\{}$&#^_]|EOF)$/.test(a))throw new pe("Expected a control sequence",r);for(var i=0,l,c=[[]];t.gullet.future().text!=="{";)if(r=t.gullet.popToken(),r.text==="#"){if(t.gullet.future().text==="{"){l=t.gullet.future(),c[i].push("{");break}if(r=t.gullet.popToken(),!/^[1-9]$/.test(r.text))throw new pe('Invalid argument number "'+r.text+'"');if(parseInt(r.text)!==i+1)throw new pe('Argument number "'+r.text+'" out of order');i++,c.push([])}else{if(r.text==="EOF")throw new pe("Expected a macro definition");c[i].push(r.text)}var{tokens:h}=t.gullet.consumeArg();return l&&h.unshift(l),(n==="\\edef"||n==="\\xdef")&&(h=t.gullet.expandTokens(h),h.reverse()),t.gullet.macros.set(a,{tokens:h,numArgs:i,delimiters:c},n===Go[n]),{type:"internal",mode:t.mode}}});Se({type:"internal",names:["\\let","\\\\globallet"],props:{numArgs:0,allowedInText:!0,primitive:!0},handler(e){var{parser:t,funcName:n}=e,r=lm(t.gullet.popToken());t.gullet.consumeSpaces();var a=w$(t);return cm(t,r,a,n==="\\\\globallet"),{type:"internal",mode:t.mode}}});Se({type:"internal",names:["\\futurelet","\\\\globalfuture"],props:{numArgs:0,allowedInText:!0,primitive:!0},handler(e){var{parser:t,funcName:n}=e,r=lm(t.gullet.popToken()),a=t.gullet.popToken(),i=t.gullet.popToken();return cm(t,r,i,n==="\\\\globalfuture"),t.gullet.pushToken(i),t.gullet.pushToken(a),{type:"internal",mode:t.mode}}});var Ga=function(t,n,r){var a=T0.math[t]&&T0.math[t].replace,i=Sl(a||t,n,r);if(!i)throw new Error("Unsupported symbol "+t+" and font size "+n+".");return i},zl=function(t,n,r,a){var i=r.havingBaseStyle(n),l=de(a.concat(i.sizingClasses(r)),[t],r),c=i.sizeMultiplier/r.sizeMultiplier;return l.height*=c,l.depth*=c,l.maxFontSize=i.sizeMultiplier,l},hm=function(t,n,r){var a=n.havingBaseStyle(r),i=(1-n.sizeMultiplier/a.sizeMultiplier)*n.fontMetrics().axisHeight;t.classes.push("delimcenter"),t.style.top=xe(i),t.height-=i,t.depth+=i},k$=function(t,n,r,a,i,l){var c=At(t,"Main-Regular",i,a),h=zl(c,n,a,l);return hm(h,a,n),h},S$=function(t,n,r,a){return At(t,"Size"+n+"-Regular",r,a)},fm=function(t,n,r,a,i,l){var c=S$(t,n,i,a),h=zl(de(["delimsizing","size"+n],[c],a),Ve.TEXT,a,l);return r&&hm(h,a,Ve.TEXT),h},no=function(t,n,r){var a;n==="Size1-Regular"?a="delim-size1":a="delim-size4";var i=de(["delimsizinginner",a],[de([],[At(t,n,r)])]);return{type:"elem",elem:i}},ro=function(t,n,r){var a=Mn["Size4-Regular"][t.charCodeAt(0)]?Mn["Size4-Regular"][t.charCodeAt(0)][4]:Mn["Size1-Regular"][t.charCodeAt(0)][4],i=new Mr("inner",qg(t,Math.round(1e3*n))),l=new ar([i],{width:xe(a),height:xe(n),style:"width:"+xe(a),viewBox:"0 0 "+1e3*a+" "+Math.round(1e3*n),preserveAspectRatio:"xMinYMin"}),c=zr([],[l],r);return c.height=n,c.style.height=xe(n),c.style.width=xe(a),{type:"elem",elem:c}},Vo=.008,_s={type:"kern",size:-1*Vo},A$=new Set(["|","\\lvert","\\rvert","\\vert"]),T$=new Set(["\\|","\\lVert","\\rVert","\\Vert"]),mm=function(t,n,r,a,i,l){var c,h,m,p,$="",_=0;c=m=p=t,h=null;var A="Size1-Regular";t==="\\uparrow"?m=p="⏐":t==="\\Uparrow"?m=p="‖":t==="\\downarrow"?c=m="⏐":t==="\\Downarrow"?c=m="‖":t==="\\updownarrow"?(c="\\uparrow",m="⏐",p="\\downarrow"):t==="\\Updownarrow"?(c="\\Uparrow",m="‖",p="\\Downarrow"):A$.has(t)?(m="∣",$="vert",_=333):T$.has(t)?(m="∥",$="doublevert",_=556):t==="["||t==="\\lbrack"?(c="⎡",m="⎢",p="⎣",A="Size4-Regular",$="lbrack",_=667):t==="]"||t==="\\rbrack"?(c="⎤",m="⎥",p="⎦",A="Size4-Regular",$="rbrack",_=667):t==="\\lfloor"||t==="⌊"?(m=c="⎢",p="⎣",A="Size4-Regular",$="lfloor",_=667):t==="\\lceil"||t==="⌈"?(c="⎡",m=p="⎢",A="Size4-Regular",$="lceil",_=667):t==="\\rfloor"||t==="⌋"?(m=c="⎥",p="⎦",A="Size4-Regular",$="rfloor",_=667):t==="\\rceil"||t==="⌉"?(c="⎤",m=p="⎥",A="Size4-Regular",$="rceil",_=667):t==="("||t==="\\lparen"?(c="⎛",m="⎜",p="⎝",A="Size4-Regular",$="lparen",_=875):t===")"||t==="\\rparen"?(c="⎞",m="⎟",p="⎠",A="Size4-Regular",$="rparen",_=875):t==="\\{"||t==="\\lbrace"?(c="⎧",h="⎨",p="⎩",m="⎪",A="Size4-Regular"):t==="\\}"||t==="\\rbrace"?(c="⎫",h="⎬",p="⎭",m="⎪",A="Size4-Regular"):t==="\\lgroup"||t==="⟮"?(c="⎧",p="⎩",m="⎪",A="Size4-Regular"):t==="\\rgroup"||t==="⟯"?(c="⎫",p="⎭",m="⎪",A="Size4-Regular"):t==="\\lmoustache"||t==="⎰"?(c="⎧",p="⎭",m="⎪",A="Size4-Regular"):(t==="\\rmoustache"||t==="⎱")&&(c="⎫",p="⎩",m="⎪",A="Size4-Regular");var C=Ga(c,A,i),F=C.height+C.depth,H=Ga(m,A,i),G=H.height+H.depth,U=Ga(p,A,i),K=U.height+U.depth,W=0,te=1;if(h!==null){var ee=Ga(h,A,i);W=ee.height+ee.depth,te=2}var oe=F+K+W,he=Math.max(0,Math.ceil((n-oe)/(te*G))),we=oe+he*te*G,Ne=a.fontMetrics().axisHeight;r&&(Ne*=a.sizeMultiplier);var Pe=we/2-Ne,ie=[];if($.length>0){var Le=we-F-K,e0=Math.round(we*1e3),i0=Fg($,Math.round(Le*1e3)),Ze=new Mr($,i0),Je=xe(_/1e3),Ye=xe(e0/1e3),bt=new ar([Ze],{width:Je,height:Ye,viewBox:"0 0 "+_+" "+e0}),ze=zr([],[bt],a);ze.height=e0/1e3,ze.style.width=Je,ze.style.height=Ye,ie.push({type:"elem",elem:ze})}else{if(ie.push(no(p,A,i)),ie.push(_s),h===null){var D0=we-F-K+2*Vo;ie.push(ro(m,D0,a))}else{var M0=(we-F-K-W)/2+2*Vo;ie.push(ro(m,M0,a)),ie.push(_s),ie.push(no(h,A,i)),ie.push(_s),ie.push(ro(m,M0,a))}ie.push(_s),ie.push(no(c,A,i))}var z0=a.havingBaseStyle(Ve.TEXT),gt=l0({positionType:"bottom",positionData:Pe,children:ie});return zl(de(["delimsizing","mult"],[gt],z0),Ve.TEXT,a,l)},ao=80,io=.08,so=function(t,n,r,a,i){var l=Bg(t,a,r),c=new Mr(t,l),h=new ar([c],{width:"400em",height:xe(n),viewBox:"0 0 400000 "+r,preserveAspectRatio:"xMinYMin slice"});return zr(["hide-tail"],[h],i)},C$=function(t,n){var r=n.havingBaseSizing(),a=$m("\\surd",t*r.sizeMultiplier,gm,r),i=r.sizeMultiplier,l=Math.max(0,n.minRuleThickness-n.fontMetrics().sqrtRuleThickness),c,h,m,p,$;return a.type==="small"?(p=1e3+1e3*l+ao,t<1?i=1:t<1.4&&(i=.7),h=(1+l+io)/i,m=(1+l)/i,c=so("sqrtMain",h,p,l,n),c.style.minWidth="0.853em",$=.833/i):a.type==="large"?(p=(1e3+ao)*ni[a.size],m=(ni[a.size]+l)/i,h=(ni[a.size]+l+io)/i,c=so("sqrtSize"+a.size,h,p,l,n),c.style.minWidth="1.02em",$=1/i):(h=t+l+io,m=t+l,p=Math.floor(1e3*t+l)+ao,c=so("sqrtTall",h,p,l,n),c.style.minWidth="0.742em",$=1.056),c.height=m,c.style.height=xe(h),{span:c,advanceWidth:$,ruleWidth:(n.fontMetrics().sqrtRuleThickness+l)*i}},dm=new Set(["(","\\lparen",")","\\rparen","[","\\lbrack","]","\\rbrack","\\{","\\lbrace","\\}","\\rbrace","\\lfloor","\\rfloor","⌊","⌋","\\lceil","\\rceil","⌈","⌉","\\surd"]),D$=new Set(["\\uparrow","\\downarrow","\\updownarrow","\\Uparrow","\\Downarrow","\\Updownarrow","|","\\|","\\vert","\\Vert","\\lvert","\\rvert","\\lVert","\\rVert","\\lgroup","\\rgroup","⟮","⟯","\\lmoustache","\\rmoustache","⎰","⎱"]),pm=new Set(["<",">","\\langle","\\rangle","/","\\backslash","\\lt","\\gt"]),ni=[0,1.2,1.8,2.4,3],bm=function(t,n,r,a,i){if(t==="<"||t==="\\lt"||t==="⟨"?t="\\langle":(t===">"||t==="\\gt"||t==="⟩")&&(t="\\rangle"),dm.has(t)||pm.has(t))return fm(t,n,!1,r,a,i);if(D$.has(t))return mm(t,ni[n],!1,r,a,i);throw new pe("Illegal delimiter: '"+t+"'")},M$=[{type:"small",style:Ve.SCRIPTSCRIPT},{type:"small",style:Ve.SCRIPT},{type:"small",style:Ve.TEXT},{type:"large",size:1},{type:"large",size:2},{type:"large",size:3},{type:"large",size:4}],z$=[{type:"small",style:Ve.SCRIPTSCRIPT},{type:"small",style:Ve.SCRIPT},{type:"small",style:Ve.TEXT},{type:"stack"}],gm=[{type:"small",style:Ve.SCRIPTSCRIPT},{type:"small",style:Ve.SCRIPT},{type:"small",style:Ve.TEXT},{type:"large",size:1},{type:"large",size:2},{type:"large",size:3},{type:"large",size:4},{type:"stack"}],E$=function(t){if(t.type==="small")return"Main-Regular";if(t.type==="large")return"Size"+t.size+"-Regular";if(t.type==="stack")return"Size4-Regular";var n=t.type;throw new Error("Add support for delim type '"+n+"' here.")},$m=function(t,n,r,a){for(var i=Math.min(2,3-a.style.size),l=i;l<r.length;l++){var c=r[l];if(c.type==="stack")break;var h=Ga(t,E$(c),"math"),m=h.height+h.depth;if(c.type==="small"){var p=a.havingBaseStyle(c.style);m*=p.sizeMultiplier}if(m>n)return c}return r[r.length-1]},Wo=function(t,n,r,a,i,l){t==="<"||t==="\\lt"||t==="⟨"?t="\\langle":(t===">"||t==="\\gt"||t==="⟩")&&(t="\\rangle");var c;pm.has(t)?c=M$:dm.has(t)?c=gm:c=z$;var h=$m(t,n,c,a);return h.type==="small"?k$(t,h.style,r,a,i,l):h.type==="large"?fm(t,h.size,r,a,i,l):mm(t,n,r,a,i,l)},uo=function(t,n,r,a,i,l){var c=a.fontMetrics().axisHeight*a.sizeMultiplier,h=901,m=5/a.fontMetrics().ptPerEm,p=Math.max(n-c,r+c),$=Math.max(p/500*h,2*p-m);return Wo(t,$,!0,a,i,l)},rh={"\\bigl":{mclass:"mopen",size:1},"\\Bigl":{mclass:"mopen",size:2},"\\biggl":{mclass:"mopen",size:3},"\\Biggl":{mclass:"mopen",size:4},"\\bigr":{mclass:"mclose",size:1},"\\Bigr":{mclass:"mclose",size:2},"\\biggr":{mclass:"mclose",size:3},"\\Biggr":{mclass:"mclose",size:4},"\\bigm":{mclass:"mrel",size:1},"\\Bigm":{mclass:"mrel",size:2},"\\biggm":{mclass:"mrel",size:3},"\\Biggm":{mclass:"mrel",size:4},"\\big":{mclass:"mord",size:1},"\\Big":{mclass:"mord",size:2},"\\bigg":{mclass:"mord",size:3},"\\Bigg":{mclass:"mord",size:4}},N$=new Set(["(","\\lparen",")","\\rparen","[","\\lbrack","]","\\rbrack","\\{","\\lbrace","\\}","\\rbrace","\\lfloor","\\rfloor","⌊","⌋","\\lceil","\\rceil","⌈","⌉","<",">","\\langle","⟨","\\rangle","⟩","\\lt","\\gt","\\lvert","\\rvert","\\lVert","\\rVert","\\lgroup","\\rgroup","⟮","⟯","\\lmoustache","\\rmoustache","⎰","⎱","/","\\backslash","|","\\vert","\\|","\\Vert","\\uparrow","\\Uparrow","\\downarrow","\\Downarrow","\\updownarrow","\\Updownarrow","."]);function ah(e){return"isMiddle"in e}function Cu(e,t){var n=Au(e);if(n&&N$.has(n.text))return n;throw n?new pe("Invalid delimiter '"+n.text+"' after '"+t.funcName+"'",e):new pe("Invalid delimiter type '"+e.type+"'",e)}Se({type:"delimsizing",names:["\\bigl","\\Bigl","\\biggl","\\Biggl","\\bigr","\\Bigr","\\biggr","\\Biggr","\\bigm","\\Bigm","\\biggm","\\Biggm","\\big","\\Big","\\bigg","\\Bigg"],props:{numArgs:1,argTypes:["primitive"]},handler:(e,t)=>{var n=Cu(t[0],e);return{type:"delimsizing",mode:e.parser.mode,size:rh[e.funcName].size,mclass:rh[e.funcName].mclass,delim:n.text}},htmlBuilder:(e,t)=>e.delim==="."?de([e.mclass]):bm(e.delim,e.size,t,e.mode,[e.mclass]),mathmlBuilder:e=>{var t=[];e.delim!=="."&&t.push(un(e.delim,e.mode));var n=new $e("mo",t);e.mclass==="mopen"||e.mclass==="mclose"?n.setAttribute("fence","true"):n.setAttribute("fence","false"),n.setAttribute("stretchy","true");var r=xe(ni[e.size]);return n.setAttribute("minsize",r),n.setAttribute("maxsize",r),n}});function ih(e){if(!e.body)throw new Error("Bug: The leftright ParseNode wasn't fully parsed.")}Se({type:"leftright-right",names:["\\right"],props:{numArgs:1,primitive:!0},handler:(e,t)=>{var n=e.parser.gullet.macros.get("\\current@color");if(n&&typeof n!="string")throw new pe("\\current@color set to non-string in \\right");return{type:"leftright-right",mode:e.parser.mode,delim:Cu(t[0],e).text,color:n}}});Se({type:"leftright",names:["\\left"],props:{numArgs:1,primitive:!0},handler:(e,t)=>{var n=Cu(t[0],e),r=e.parser;++r.leftrightDepth;var a=r.parseExpression(!1);--r.leftrightDepth,r.expect("\\right",!1);var i=Xe(r.parseFunction(),"leftright-right");return{type:"leftright",mode:r.mode,body:a,left:n.text,right:i.delim,rightColor:i.color}},htmlBuilder:(e,t)=>{ih(e);for(var n=rt(e.body,t,!0,["mopen","mclose"]),r=0,a=0,i=!1,l=0;l<n.length;l++){var c=n[l];ah(c)?i=!0:(r=Math.max(n[l].height,r),a=Math.max(n[l].depth,a))}r*=t.sizeMultiplier,a*=t.sizeMultiplier;var h;if(e.left==="."?h=vi(t,["mopen"]):h=uo(e.left,r,a,t,e.mode,["mopen"]),n.unshift(h),i)for(var m=1;m<n.length;m++){var p=n[m];if(ah(p)){var $=p.isMiddle;n[m]=uo($.delim,r,a,$.options,e.mode,[])}}var _;if(e.right===".")_=vi(t,["mclose"]);else{var A=e.rightColor?t.withColor(e.rightColor):t;_=uo(e.right,r,a,A,e.mode,["mclose"])}return n.push(_),de(["minner"],n,t)},mathmlBuilder:(e,t)=>{ih(e);var n=Yt(e.body,t);if(e.left!=="."){var r=new $e("mo",[un(e.left,e.mode)]);r.setAttribute("fence","true"),n.unshift(r)}if(e.right!=="."){var a=new $e("mo",[un(e.right,e.mode)]);a.setAttribute("fence","true"),e.rightColor&&a.setAttribute("mathcolor",e.rightColor),n.push(a)}return Cl(n)}});Se({type:"middle",names:["\\middle"],props:{numArgs:1,primitive:!0},handler:(e,t)=>{var n=Cu(t[0],e);if(!e.parser.leftrightDepth)throw new pe("\\middle without preceding \\left",n);return{type:"middle",mode:e.parser.mode,delim:n.text}},htmlBuilder:(e,t)=>{var n;return e.delim==="."?n=vi(t,[]):(n=bm(e.delim,1,t,e.mode,[]),n.isMiddle={delim:e.delim,options:t}),n},mathmlBuilder:(e,t)=>{var n=e.delim==="\\vert"||e.delim==="|"?un("|","text"):un(e.delim,e.mode),r=new $e("mo",[n]);return r.setAttribute("fence","true"),r.setAttribute("lspace","0.05em"),r.setAttribute("rspace","0.05em"),r}});var Du=(e,t)=>{var n=ka(c0(e.body,t),t),r=e.label.slice(1),a=t.sizeMultiplier,i,l,c=sr(e.body);if(r==="sout")i=de(["stretchy","sout"]),i.height=t.fontMetrics().defaultRuleThickness/a,l=-.5*t.fontMetrics().xHeight;else if(r==="phase"){var h=B0({number:.6,unit:"pt"},t),m=B0({number:.35,unit:"ex"},t),p=t.havingBaseSizing();a=a/p.sizeMultiplier;var $=n.height+n.depth+h+m;n.style.paddingLeft=xe($/2+h);var _=Math.floor(1e3*$*a),A=Eg(_),C=new ar([new Mr("phase",A)],{width:"400em",height:xe(_/1e3),viewBox:"0 0 400000 "+_,preserveAspectRatio:"xMinYMin slice"});i=zr(["hide-tail"],[C],t),i.style.height=xe($),l=n.depth+h+m}else{/cancel/.test(r)?c||n.classes.push("cancel-pad"):r==="angl"?n.classes.push("anglpad"):n.classes.push("boxpad");var F,H,G=0;/box/.test(r)?(G=Math.max(t.fontMetrics().fboxrule,t.minRuleThickness),F=t.fontMetrics().fboxsep+(r==="colorbox"?0:G),H=F):r==="angl"?(G=Math.max(t.fontMetrics().defaultRuleThickness,t.minRuleThickness),F=4*G,H=Math.max(0,.25-n.depth)):(F=c?.2:0,H=F),i=d$(n,r,F,H,t),/fbox|boxed|fcolorbox/.test(r)?(i.style.borderStyle="solid",i.style.borderWidth=xe(G)):r==="angl"&&G!==.049&&(i.style.borderTopWidth=xe(G),i.style.borderRightWidth=xe(G)),l=n.depth+H,e.backgroundColor&&(i.style.backgroundColor=e.backgroundColor,e.borderColor&&(i.style.borderColor=e.borderColor))}var U;if(e.backgroundColor)U=l0({positionType:"individualShift",children:[{type:"elem",elem:i,shift:l},{type:"elem",elem:n,shift:0}]});else{var K=/cancel|phase/.test(r)?["svg-align"]:[];U=l0({positionType:"individualShift",children:[{type:"elem",elem:n,shift:0},{type:"elem",elem:i,shift:l,wrapperClasses:K}]})}return/cancel/.test(r)&&(U.height=n.height,U.depth=n.depth),/cancel/.test(r)&&!c?de(["mord","cancel-lap"],[U],t):de(["mord"],[U],t)},Mu=(e,t)=>{var n,r=new $e(e.label.includes("colorbox")?"mpadded":"menclose",[$0(e.body,t)]);switch(e.label){case"\\cancel":r.setAttribute("notation","updiagonalstrike");break;case"\\bcancel":r.setAttribute("notation","downdiagonalstrike");break;case"\\phase":r.setAttribute("notation","phasorangle");break;case"\\sout":r.setAttribute("notation","horizontalstrike");break;case"\\fbox":r.setAttribute("notation","box");break;case"\\angl":r.setAttribute("notation","actuarial");break;case"\\fcolorbox":case"\\colorbox":if(n=t.fontMetrics().fboxsep*t.fontMetrics().ptPerEm,r.setAttribute("width","+"+2*n+"pt"),r.setAttribute("height","+"+2*n+"pt"),r.setAttribute("lspace",n+"pt"),r.setAttribute("voffset",n+"pt"),e.label==="\\fcolorbox"){var a=Math.max(t.fontMetrics().fboxrule,t.minRuleThickness);r.setAttribute("style","border: "+xe(a)+" solid "+e.borderColor)}break;case"\\xcancel":r.setAttribute("notation","updiagonalstrike downdiagonalstrike");break}return e.backgroundColor&&r.setAttribute("mathbackground",e.backgroundColor),r};Se({type:"enclose",names:["\\colorbox"],props:{numArgs:2,allowedInText:!0,argTypes:["color","hbox"]},handler(e,t,n){var{parser:r,funcName:a}=e,i=Xe(t[0],"color-token").color,l=t[1];return{type:"enclose",mode:r.mode,label:a,backgroundColor:i,body:l}},htmlBuilder:Du,mathmlBuilder:Mu});Se({type:"enclose",names:["\\fcolorbox"],props:{numArgs:3,allowedInText:!0,argTypes:["color","color","hbox"]},handler(e,t,n){var{parser:r,funcName:a}=e,i=Xe(t[0],"color-token").color,l=Xe(t[1],"color-token").color,c=t[2];return{type:"enclose",mode:r.mode,label:a,backgroundColor:l,borderColor:i,body:c}},htmlBuilder:Du,mathmlBuilder:Mu});Se({type:"enclose",names:["\\fbox"],props:{numArgs:1,argTypes:["hbox"],allowedInText:!0},handler(e,t){var{parser:n}=e;return{type:"enclose",mode:n.mode,label:"\\fbox",body:t[0]}}});Se({type:"enclose",names:["\\cancel","\\bcancel","\\xcancel","\\phase"],props:{numArgs:1},handler(e,t){var{parser:n,funcName:r}=e,a=t[0];return{type:"enclose",mode:n.mode,label:r,body:a}},htmlBuilder:Du,mathmlBuilder:Mu});Se({type:"enclose",names:["\\sout"],props:{numArgs:1,allowedInText:!0},handler(e,t){var{parser:n,funcName:r}=e;n.mode==="math"&&n.settings.reportNonstrict("mathVsSout","LaTeX's \\sout works only in text mode");var a=t[0];return{type:"enclose",mode:n.mode,label:r,body:a}},htmlBuilder:Du,mathmlBuilder:Mu});Se({type:"enclose",names:["\\angl"],props:{numArgs:1,argTypes:["hbox"],allowedInText:!1},handler(e,t){var{parser:n}=e;return{type:"enclose",mode:n.mode,label:"\\angl",body:t[0]}}});var xm={};function Rn(e){for(var{type:t,names:n,props:r,handler:a,htmlBuilder:i,mathmlBuilder:l}=e,c={type:t,numArgs:r.numArgs||0,allowedInText:!1,numOptionalArgs:0,handler:a},h=0;h<n.length;++h)xm[n[h]]=c;i&&(Vs[t]=i),l&&(Ws[t]=l)}var ym={};function D(e,t){ym[e]=t}class qt{constructor(t,n,r){this.lexer=void 0,this.start=void 0,this.end=void 0,this.lexer=t,this.start=n,this.end=r}static range(t,n){return n?!t||!t.loc||!n.loc||t.loc.lexer!==n.loc.lexer?null:new qt(t.loc.lexer,t.loc.start,n.loc.end):t&&t.loc}}class Vt{constructor(t,n){this.text=void 0,this.loc=void 0,this.noexpand=void 0,this.treatAsRelax=void 0,this.text=t,this.loc=n}range(t,n){return new Vt(n,qt.range(this,t))}}function sh(e){var t=[];e.consumeSpaces();var n=e.fetch().text;for(n==="\\relax"&&(e.consume(),e.consumeSpaces(),n=e.fetch().text);n==="\\hline"||n==="\\hdashline";)e.consume(),t.push(n==="\\hdashline"),e.consumeSpaces(),n=e.fetch().text;return t}var zu=e=>{var t=e.parser.settings;if(!t.displayMode)throw new pe("{"+e.envName+"} can be used only in display mode.")},B$=new Set(["gather","gather*"]);function El(e){if(!e.includes("ed"))return!e.includes("*")}function Nr(e,t,n){var{hskipBeforeAndAfter:r,addJot:a,cols:i,arraystretch:l,colSeparationType:c,autoTag:h,singleRow:m,emptySingleRow:p,maxNumCols:$,leqno:_}=t;if(e.gullet.beginGroup(),m||e.gullet.macros.set("\\cr","\\\\\\relax"),!l){var A=e.gullet.expandMacroAsText("\\arraystretch");if(A==null)l=1;else if(l=parseFloat(A),!l||l<0)throw new pe("Invalid \\arraystretch: "+A)}e.gullet.beginGroup();var C=[],F=[C],H=[],G=[],U=h!=null?[]:void 0;function K(){h&&e.gullet.macros.set("\\@eqnsw","1",!0)}function W(){U&&(e.gullet.macros.get("\\df@tag")?(U.push(e.subparse([new Vt("\\df@tag")])),e.gullet.macros.set("\\df@tag",void 0,!0)):U.push(!!h&&e.gullet.macros.get("\\@eqnsw")==="1"))}for(K(),G.push(sh(e));;){var te=e.parseExpression(!1,m?"\\end":"\\\\");e.gullet.endGroup(),e.gullet.beginGroup();var ee={type:"ordgroup",mode:e.mode,body:te};n&&(ee={type:"styling",mode:e.mode,style:n,resetFont:!0,body:[ee]}),C.push(ee);var oe=e.fetch().text;if(oe==="&"){if($&&C.length===$){if(m||c)throw new pe("Too many tab characters: &",e.nextToken);e.settings.reportNonstrict("textEnv","Too few columns specified in the {array} column argument.")}e.consume()}else if(oe==="\\end"){W(),C.length===1&&ee.type==="styling"&&ee.body.length===1&&ee.body[0].type==="ordgroup"&&ee.body[0].body.length===0&&(F.length>1||!p)&&F.pop(),G.length<F.length+1&&G.push([]);break}else if(oe==="\\\\"){e.consume();var he=void 0;e.gullet.future().text!==" "&&(he=e.parseSizeGroup(!0)),H.push(he?he.value:null),W(),G.push(sh(e)),C=[],F.push(C),K()}else throw new pe("Expected & or \\\\ or \\cr or \\end",e.nextToken)}return e.gullet.endGroup(),e.gullet.endGroup(),{type:"array",mode:e.mode,addJot:a,arraystretch:l,body:F,cols:i,rowGaps:H,hskipBeforeAndAfter:r,hLinesBeforeRow:G,colSeparationType:c,tags:U,leqno:_}}function Nl(e){return e.slice(0,1)==="d"?"display":"text"}var Ln=function(t,n){var r,a,i=t.body.length,l=t.hLinesBeforeRow,c=0,h=new Array(i),m=[],p=Math.max(n.fontMetrics().arrayRuleWidth,n.minRuleThickness),$=1/n.fontMetrics().ptPerEm,_=5*$;if(t.colSeparationType&&t.colSeparationType==="small"){var A=n.havingStyle(Ve.SCRIPT).sizeMultiplier;_=.2778*(A/n.sizeMultiplier)}var C=t.colSeparationType==="CD"?B0({number:3,unit:"ex"},n):12*$,F=3*$,H=t.arraystretch*C,G=.7*H,U=.3*H,K=0;function W(p0){for(var _0=0;_0<p0.length;++_0)_0>0&&(K+=.25),m.push({pos:K,isDashed:p0[_0]})}for(W(l[0]),r=0;r<t.body.length;++r){var te=t.body[r],ee=G,oe=U;c<te.length&&(c=te.length);var he={cells:new Array(te.length),height:0,depth:0,pos:0};for(a=0;a<te.length;++a){var we=c0(te[a],n);oe<we.depth&&(oe=we.depth),ee<we.height&&(ee=we.height),he.cells[a]=we}var Ne=t.rowGaps[r],Pe=0;Ne&&(Pe=B0(Ne,n),Pe>0&&(Pe+=U,oe<Pe&&(oe=Pe),Pe=0)),t.addJot&&r<t.body.length-1&&(oe+=F),he.height=ee,he.depth=oe,K+=ee,he.pos=K,K+=oe+Pe,h[r]=he,W(l[r+1])}var ie=K/2+n.fontMetrics().axisHeight,Le=t.cols||[],e0=[],i0,Ze,Je=[];if(t.tags&&t.tags.some(p0=>p0))for(r=0;r<i;++r){var Ye=h[r],bt=Ye.pos-ie,ze=t.tags[r],D0=void 0;ze===!0?D0=de(["eqn-num"],[],n):ze===!1?D0=de([],[],n):D0=de([],rt(ze,n,!0),n),D0.depth=Ye.depth,D0.height=Ye.height,Je.push({type:"elem",elem:D0,shift:bt})}for(a=0,Ze=0;a<c||Ze<Le.length;++a,++Ze){for(var M0,z0=Le[Ze],gt=!0;((h0=z0)==null?void 0:h0.type)==="separator";){var h0;if(gt||(i0=de(["arraycolsep"],[]),i0.style.width=xe(n.fontMetrics().doubleRuleSep),e0.push(i0)),z0.separator==="|"||z0.separator===":"){var L0=z0.separator==="|"?"solid":"dashed",ne=de(["vertical-separator"],[],n);ne.style.height=xe(K),ne.style.borderRightWidth=xe(p),ne.style.borderRightStyle=L0,ne.style.margin="0 "+xe(-p/2);var Me=K-ie;Me&&(ne.style.verticalAlign=xe(-Me)),e0.push(ne)}else throw new pe("Invalid separator type: "+z0.separator);Ze++,z0=Le[Ze],gt=!1}if(!(a>=c)){var ve=void 0;if(a>0||t.hskipBeforeAndAfter){var Be,E;ve=(Be=(E=z0)==null?void 0:E.pregap)!=null?Be:_,ve!==0&&(i0=de(["arraycolsep"],[]),i0.style.width=xe(ve),e0.push(i0))}var I=[];for(r=0;r<i;++r){var j=h[r],Y=j.cells[a];if(Y){var Q=j.pos-ie;Y.depth=j.depth,Y.height=j.height,I.push({type:"elem",elem:Y,shift:Q})}}var ae=l0({positionType:"individualShift",children:I}),fe=de(["col-align-"+(((M0=z0)==null?void 0:M0.align)||"c")],[ae]);if(e0.push(fe),a<c-1||t.hskipBeforeAndAfter){var ye,be;ve=(ye=(be=z0)==null?void 0:be.postgap)!=null?ye:_,ve!==0&&(i0=de(["arraycolsep"],[]),i0.style.width=xe(ve),e0.push(i0))}}}var re=de(["mtable"],e0);if(m.length>0){for(var Ee=wa("hline",n,p),ke=wa("hdashline",n,p),_e=[{type:"elem",elem:re,shift:0}];m.length>0;){var Z=m.pop(),Ge=Z.pos-ie;Z.isDashed?_e.push({type:"elem",elem:ke,shift:Ge}):_e.push({type:"elem",elem:Ee,shift:Ge})}re=l0({positionType:"individualShift",children:_e})}if(Je.length===0)return de(["mord"],[re],n);var t0=l0({positionType:"individualShift",children:Je}),n0=de(["tag"],[t0],n);return or([re,n0])},q$={c:"center ",l:"left ",r:"right "},In=function(t,n){for(var r=[],a=new $e("mtd",[],["mtr-glue"]),i=new $e("mtd",[],["mml-eqn-num"]),l=0;l<t.body.length;l++){for(var c=t.body[l],h=[],m=0;m<c.length;m++)h.push(new $e("mtd",[$0(c[m],n)]));t.tags&&t.tags[l]&&(h.unshift(a),h.push(a),t.leqno?h.unshift(i):h.push(i)),r.push(new $e("mtr",h))}var p=new $e("mtable",r),$=t.arraystretch===.5?.1:.16+t.arraystretch-1+(t.addJot?.09:0);p.setAttribute("rowspacing",xe($));var _="",A="";if(t.cols&&t.cols.length>0){var C=t.cols,F="",H=!1,G=0,U=C.length;C[0].type==="separator"&&(_+="top ",G=1),C[C.length-1].type==="separator"&&(_+="bottom ",U-=1);for(var K=G;K<U;K++){var W=C[K];W.type==="align"?(A+=q$[W.align],H&&(F+="none "),H=!0):W.type==="separator"&&H&&(F+=W.separator==="|"?"solid ":"dashed ",H=!1)}p.setAttribute("columnalign",A.trim()),/[sd]/.test(F)&&p.setAttribute("columnlines",F.trim())}if(t.colSeparationType==="align"){for(var te=t.cols||[],ee="",oe=1;oe<te.length;oe++)ee+=oe%2?"0em ":"1em ";p.setAttribute("columnspacing",ee.trim())}else t.colSeparationType==="alignat"||t.colSeparationType==="gather"?p.setAttribute("columnspacing","0em"):t.colSeparationType==="small"?p.setAttribute("columnspacing","0.2778em"):t.colSeparationType==="CD"?p.setAttribute("columnspacing","0.5em"):p.setAttribute("columnspacing","1em");var he="",we=t.hLinesBeforeRow;_+=we[0].length>0?"left ":"",_+=we[we.length-1].length>0?"right ":"";for(var Ne=1;Ne<we.length-1;Ne++)he+=we[Ne].length===0?"none ":we[Ne][0]?"dashed ":"solid ";return/[sd]/.test(he)&&p.setAttribute("rowlines",he.trim()),_!==""&&(p=new $e("menclose",[p]),p.setAttribute("notation",_.trim())),t.arraystretch&&t.arraystretch<1&&(p=new $e("mstyle",[p]),p.setAttribute("scriptlevel","1")),p},vm=function(t,n){t.envName.includes("ed")||zu(t);var r=[],a=t.envName.includes("at")?"alignat":"align",i=t.envName==="split",l=Nr(t.parser,{cols:r,addJot:!0,autoTag:i?void 0:El(t.envName),emptySingleRow:!0,colSeparationType:a,maxNumCols:i?2:void 0,leqno:t.parser.settings.leqno},"display"),c=0,h=0,m={type:"ordgroup",mode:t.mode,body:[]};if(n[0]&&n[0].type==="ordgroup"){for(var p="",$=0;$<n[0].body.length;$++){var _=Xe(n[0].body[$],"textord");p+=_.text}c=Number(p),h=c*2}var A=!h;l.body.forEach(function(G){for(var U=1;U<G.length;U+=2){var K=Xe(G[U],"styling"),W=Xe(K.body[0],"ordgroup");W.body.unshift(m)}if(A)h<G.length&&(h=G.length);else{var te=G.length/2;if(c<te)throw new pe("Too many math in a row: "+("expected "+c+", but got "+te),G[0])}});for(var C=0;C<h;++C){var F="r",H=0;C%2===1?F="l":C>0&&A&&(H=1),r[C]={type:"align",align:F,pregap:H,postgap:0}}return l.colSeparationType=A?"align":"alignat",l};Rn({type:"array",names:["array","darray"],props:{numArgs:1},handler(e,t){var n=Au(t[0]),r=n?[t[0]]:Xe(t[0],"ordgroup").body,a=r.map(function(l){var c=Su(l),h=c.text;if("lcr".includes(h))return{type:"align",align:h};if(h==="|")return{type:"separator",separator:"|"};if(h===":")return{type:"separator",separator:":"};throw new pe("Unknown column alignment: "+h,l)}),i={cols:a,hskipBeforeAndAfter:!0,maxNumCols:a.length};return Nr(e.parser,i,Nl(e.envName))},htmlBuilder:Ln,mathmlBuilder:In});Rn({type:"array",names:["matrix","pmatrix","bmatrix","Bmatrix","vmatrix","Vmatrix","matrix*","pmatrix*","bmatrix*","Bmatrix*","vmatrix*","Vmatrix*"],props:{numArgs:0},handler(e){var t={matrix:null,pmatrix:["(",")"],bmatrix:["[","]"],Bmatrix:["\\{","\\}"],vmatrix:["|","|"],Vmatrix:["\\Vert","\\Vert"]}[e.envName.replace("*","")],n="c",r={hskipBeforeAndAfter:!1,cols:[{type:"align",align:n}]};if(e.envName.charAt(e.envName.length-1)==="*"){var a=e.parser;if(a.consumeSpaces(),a.fetch().text==="["){if(a.consume(),a.consumeSpaces(),n=a.fetch().text,!"lcr".includes(n))throw new pe("Expected l or c or r",a.nextToken);a.consume(),a.consumeSpaces(),a.expect("]"),a.consume(),r.cols=[{type:"align",align:n}]}}var i=Nr(e.parser,r,Nl(e.envName)),l=Math.max(0,...i.body.map(c=>c.length));return i.cols=new Array(l).fill({type:"align",align:n}),t?{type:"leftright",mode:e.mode,body:[i],left:t[0],right:t[1],rightColor:void 0}:i},htmlBuilder:Ln,mathmlBuilder:In});Rn({type:"array",names:["smallmatrix"],props:{numArgs:0},handler(e){var t={arraystretch:.5},n=Nr(e.parser,t,"script");return n.colSeparationType="small",n},htmlBuilder:Ln,mathmlBuilder:In});Rn({type:"array",names:["subarray"],props:{numArgs:1},handler(e,t){var n=Au(t[0]),r=n?[t[0]]:Xe(t[0],"ordgroup").body,a=r.map(function(c){var h=Su(c),m=h.text;if("lc".includes(m))return{type:"align",align:m};throw new pe("Unknown column alignment: "+m,c)});if(a.length>1)throw new pe("{subarray} can contain only one column");var i={cols:a,hskipBeforeAndAfter:!1,arraystretch:.5},l=Nr(e.parser,i,"script");if(l.body.length>0&&l.body[0].length>1)throw new pe("{subarray} can contain only one column");return l},htmlBuilder:Ln,mathmlBuilder:In});Rn({type:"array",names:["cases","dcases","rcases","drcases"],props:{numArgs:0},handler(e){var t={arraystretch:1.2,cols:[{type:"align",align:"l",pregap:0,postgap:1},{type:"align",align:"l",pregap:0,postgap:0}]},n=Nr(e.parser,t,Nl(e.envName));return{type:"leftright",mode:e.mode,body:[n],left:e.envName.includes("r")?".":"\\{",right:e.envName.includes("r")?"\\}":".",rightColor:void 0}},htmlBuilder:Ln,mathmlBuilder:In});Rn({type:"array",names:["align","align*","aligned","split"],props:{numArgs:0},handler:vm,htmlBuilder:Ln,mathmlBuilder:In});Rn({type:"array",names:["gathered","gather","gather*"],props:{numArgs:0},handler(e){B$.has(e.envName)&&zu(e);var t={cols:[{type:"align",align:"c"}],addJot:!0,colSeparationType:"gather",autoTag:El(e.envName),emptySingleRow:!0,leqno:e.parser.settings.leqno};return Nr(e.parser,t,"display")},htmlBuilder:Ln,mathmlBuilder:In});Rn({type:"array",names:["alignat","alignat*","alignedat"],props:{numArgs:1},handler:vm,htmlBuilder:Ln,mathmlBuilder:In});Rn({type:"array",names:["equation","equation*"],props:{numArgs:0},handler(e){zu(e);var t={autoTag:El(e.envName),emptySingleRow:!0,singleRow:!0,maxNumCols:1,leqno:e.parser.settings.leqno};return Nr(e.parser,t,"display")},htmlBuilder:Ln,mathmlBuilder:In});Rn({type:"array",names:["CD"],props:{numArgs:0},handler(e){return zu(e),_$(e.parser)},htmlBuilder:Ln,mathmlBuilder:In});D("\\nonumber","\\gdef\\@eqnsw{0}");D("\\notag","\\nonumber");Se({type:"text",names:["\\hline","\\hdashline"],props:{numArgs:0,allowedInText:!0,allowedInMath:!0},handler(e,t){throw new pe(e.funcName+" valid only within array environment")}});var uh=xm;Se({type:"environment",names:["\\begin","\\end"],props:{numArgs:1,argTypes:["text"]},handler(e,t){var{parser:n,funcName:r}=e,a=t[0];if(a.type!=="ordgroup")throw new pe("Invalid environment name",a);for(var i="",l=0;l<a.body.length;++l)i+=Xe(a.body[l],"textord").text;if(r==="\\begin"){if(!uh.hasOwnProperty(i))throw new pe("No such environment: "+i,a);var c=uh[i],{args:h,optArgs:m}=n.parseArguments("\\begin{"+i+"}",c),p={mode:n.mode,envName:i,parser:n},$=c.handler(p,h,m);n.expect("\\end",!1);var _=n.nextToken,A=Xe(n.parseFunction(),"environment");if(A.name!==i)throw new pe("Mismatch: \\begin{"+i+"} matched by \\end{"+A.name+"}",_);return $}return{type:"environment",mode:n.mode,name:i,nameGroup:a}}});var _m=(e,t)=>{var n=e.font,r=t.withFont(n);return c0(e.body,r)},wm=(e,t)=>{var n=e.font,r=t.withFont(n);return $0(e.body,r)},oh={"\\Bbb":"\\mathbb","\\bold":"\\mathbf","\\frak":"\\mathfrak"};Se({type:"font",names:["\\mathrm","\\mathit","\\mathbf","\\mathnormal","\\mathsfit","\\mathbb","\\mathcal","\\mathfrak","\\mathscr","\\mathsf","\\mathtt","\\Bbb","\\bold","\\frak"],props:{numArgs:1,allowedInArgument:!0},handler:(e,t)=>{var{parser:n,funcName:r}=e,a=Us(t[0]),i=r;return i in oh&&(i=oh[i]),{type:"font",mode:n.mode,font:i.slice(1),body:a}},htmlBuilder:_m,mathmlBuilder:wm});Se({type:"mclass",names:["\\boldsymbol","\\bm"],props:{numArgs:1},handler:(e,t)=>{var{parser:n}=e,r=t[0];return{type:"mclass",mode:n.mode,mclass:Tu(r),body:[{type:"font",mode:n.mode,font:"boldsymbol",body:r}],isCharacterBox:sr(r)}}});Se({type:"font",names:["\\rm","\\sf","\\tt","\\bf","\\it","\\cal"],props:{numArgs:0,allowedInText:!0},handler:(e,t)=>{var{parser:n,funcName:r,breakOnTokenText:a}=e,{mode:i}=n,l=n.parseExpression(!0,a);return{type:"font",mode:i,font:"math"+r.slice(1),body:{type:"ordgroup",mode:n.mode,body:l}}},htmlBuilder:_m,mathmlBuilder:wm});var F$=(e,t)=>{var n=t.style,r=n.fracNum(),a=n.fracDen(),i;i=t.havingStyle(r);var l=c0(e.numer,i,t);if(e.continued){var c=8.5/t.fontMetrics().ptPerEm,h=3.5/t.fontMetrics().ptPerEm;l.height=l.height<c?c:l.height,l.depth=l.depth<h?h:l.depth}i=t.havingStyle(a);var m=c0(e.denom,i,t),p,$,_;e.hasBarLine?(e.barSize?($=B0(e.barSize,t),p=wa("frac-line",t,$)):p=wa("frac-line",t),$=p.height,_=p.height):(p=null,$=0,_=t.fontMetrics().defaultRuleThickness);var A,C,F;n.size===Ve.DISPLAY.size?(A=t.fontMetrics().num1,$>0?C=3*_:C=7*_,F=t.fontMetrics().denom1):($>0?(A=t.fontMetrics().num2,C=_):(A=t.fontMetrics().num3,C=3*_),F=t.fontMetrics().denom2);var H;if(p){var U=t.fontMetrics().axisHeight;A-l.depth-(U+.5*$)<C&&(A+=C-(A-l.depth-(U+.5*$))),U-.5*$-(m.height-F)<C&&(F+=C-(U-.5*$-(m.height-F)));var K=-(U-.5*$);H=l0({positionType:"individualShift",children:[{type:"elem",elem:m,shift:F},{type:"elem",elem:p,shift:K},{type:"elem",elem:l,shift:-A}]})}else{var G=A-l.depth-(m.height-F);G<C&&(A+=.5*(C-G),F+=.5*(C-G)),H=l0({positionType:"individualShift",children:[{type:"elem",elem:m,shift:F},{type:"elem",elem:l,shift:-A}]})}i=t.havingStyle(n),H.height*=i.sizeMultiplier/t.sizeMultiplier,H.depth*=i.sizeMultiplier/t.sizeMultiplier;var W;n.size===Ve.DISPLAY.size?W=t.fontMetrics().delim1:n.size===Ve.SCRIPTSCRIPT.size?W=t.havingStyle(Ve.SCRIPT).fontMetrics().delim2:W=t.fontMetrics().delim2;var te,ee;return e.leftDelim==null?te=vi(t,["mopen"]):te=Wo(e.leftDelim,W,!0,t.havingStyle(n),e.mode,["mopen"]),e.continued?ee=de([]):e.rightDelim==null?ee=vi(t,["mclose"]):ee=Wo(e.rightDelim,W,!0,t.havingStyle(n),e.mode,["mclose"]),de(["mord"].concat(i.sizingClasses(t)),[te,de(["mfrac"],[H]),ee],t)},R$=(e,t)=>{var n=new $e("mfrac",[$0(e.numer,t),$0(e.denom,t)]);if(!e.hasBarLine)n.setAttribute("linethickness","0px");else if(e.barSize){var r=B0(e.barSize,t);n.setAttribute("linethickness",xe(r))}if(e.leftDelim!=null||e.rightDelim!=null){var a=[];if(e.leftDelim!=null){var i=new $e("mo",[new Z0(e.leftDelim.replace("\\",""))]);i.setAttribute("fence","true"),a.push(i)}if(a.push(n),e.rightDelim!=null){var l=new $e("mo",[new Z0(e.rightDelim.replace("\\",""))]);l.setAttribute("fence","true"),a.push(l)}return Cl(a)}return n},km=(e,t)=>{if(!t)return e;var n={type:"styling",mode:e.mode,style:t,body:[e]};return n};Se({type:"genfrac",names:["\\cfrac","\\dfrac","\\frac","\\tfrac","\\dbinom","\\binom","\\tbinom","\\\\atopfrac","\\\\bracefrac","\\\\brackfrac"],props:{numArgs:2,allowedInArgument:!0},handler:(e,t)=>{var{parser:n,funcName:r}=e,a=t[0],i=t[1],l,c=null,h=null;switch(r){case"\\cfrac":case"\\dfrac":case"\\frac":case"\\tfrac":l=!0;break;case"\\\\atopfrac":l=!1;break;case"\\dbinom":case"\\binom":case"\\tbinom":l=!1,c="(",h=")";break;case"\\\\bracefrac":l=!1,c="\\{",h="\\}";break;case"\\\\brackfrac":l=!1,c="[",h="]";break;default:throw new Error("Unrecognized genfrac command")}var m=r==="\\cfrac",p=null;return m||r.startsWith("\\d")?p="display":r.startsWith("\\t")&&(p="text"),km({type:"genfrac",mode:n.mode,numer:a,denom:i,continued:m,hasBarLine:l,leftDelim:c,rightDelim:h,barSize:null},p)},htmlBuilder:F$,mathmlBuilder:R$});Se({type:"infix",names:["\\over","\\choose","\\atop","\\brace","\\brack"],props:{numArgs:0,infix:!0},handler(e){var{parser:t,funcName:n,token:r}=e,a;switch(n){case"\\over":a="\\frac";break;case"\\choose":a="\\binom";break;case"\\atop":a="\\\\atopfrac";break;case"\\brace":a="\\\\bracefrac";break;case"\\brack":a="\\\\brackfrac";break;default:throw new Error("Unrecognized infix genfrac command")}return{type:"infix",mode:t.mode,replaceWith:a,token:r}}});var lh=["display","text","script","scriptscript"],ch=function(t){var n=null;return t.length>0&&(n=t,n=n==="."?null:n),n};Se({type:"genfrac",names:["\\genfrac"],props:{numArgs:6,allowedInArgument:!0,argTypes:["math","math","size","text","math","math"]},handler(e,t){var{parser:n}=e,r=t[4],a=t[5],i=Us(t[0]),l=i.type==="atom"&&i.family==="open"?ch(i.text):null,c=Us(t[1]),h=c.type==="atom"&&c.family==="close"?ch(c.text):null,m=Xe(t[2],"size"),p,$=null;m.isBlank?p=!0:($=m.value,p=$.number>0);var _=null,A=t[3];if(A.type==="ordgroup"){if(A.body.length>0){var C=Xe(A.body[0],"textord");_=lh[Number(C.text)]}}else A=Xe(A,"textord"),_=lh[Number(A.text)];return km({type:"genfrac",mode:n.mode,numer:r,denom:a,continued:!1,hasBarLine:p,barSize:$,leftDelim:l,rightDelim:h},_)}});Se({type:"infix",names:["\\above"],props:{numArgs:1,argTypes:["size"],infix:!0},handler(e,t){var{parser:n,funcName:r,token:a}=e;return{type:"infix",mode:n.mode,replaceWith:"\\\\abovefrac",size:Xe(t[0],"size").value,token:a}}});Se({type:"genfrac",names:["\\\\abovefrac"],props:{numArgs:3,argTypes:["math","size","math"]},handler:(e,t)=>{var{parser:n,funcName:r}=e,a=t[0],i=Xe(t[1],"infix").size;if(!i)throw new Error("\\\\abovefrac expected size, but got "+String(i));var l=t[2],c=i.number>0;return{type:"genfrac",mode:n.mode,numer:a,denom:l,continued:!1,hasBarLine:c,barSize:i,leftDelim:null,rightDelim:null}}});var Sm=(e,t)=>{var n=t.style,r,a;e.type==="supsub"?(r=e.sup?c0(e.sup,t.havingStyle(n.sup()),t):c0(e.sub,t.havingStyle(n.sub()),t),a=Xe(e.base,"horizBrace")):a=Xe(e,"horizBrace");var i=c0(a.base,t.havingBaseStyle(Ve.DISPLAY)),l=ku(a,t),c;if(a.isOver?c=l0({positionType:"firstBaseline",children:[{type:"elem",elem:i},{type:"kern",size:.1},{type:"elem",elem:l,wrapperClasses:["svg-align"]}]}):c=l0({positionType:"bottom",positionData:i.depth+.1+l.height,children:[{type:"elem",elem:l,wrapperClasses:["svg-align"]},{type:"kern",size:.1},{type:"elem",elem:i}]}),r){var h=de(["minner",a.isOver?"mover":"munder"],[c],t);a.isOver?c=l0({positionType:"firstBaseline",children:[{type:"elem",elem:h},{type:"kern",size:.2},{type:"elem",elem:r}]}):c=l0({positionType:"bottom",positionData:h.depth+.2+r.height+r.depth,children:[{type:"elem",elem:r},{type:"kern",size:.2},{type:"elem",elem:h}]})}return de(["minner",a.isOver?"mover":"munder"],[c],t)},L$=(e,t)=>{var n=wu(e.label);return new $e(e.isOver?"mover":"munder",[$0(e.base,t),n])};Se({type:"horizBrace",names:["\\overbrace","\\underbrace","\\overbracket","\\underbracket"],props:{numArgs:1},handler(e,t){var{parser:n,funcName:r}=e;return{type:"horizBrace",mode:n.mode,label:r,isOver:r.includes("\\over"),base:t[0]}},htmlBuilder:Sm,mathmlBuilder:L$});Se({type:"href",names:["\\href"],props:{numArgs:2,argTypes:["url","original"],allowedInText:!0},handler:(e,t)=>{var{parser:n}=e,r=t[1],a=Xe(t[0],"url").url;return n.settings.isTrusted({command:"\\href",url:a})?{type:"href",mode:n.mode,href:a,body:Y0(r)}:n.formatUnsupportedCmd("\\href")},htmlBuilder:(e,t)=>{var n=rt(e.body,t,!1);return Zg(e.href,[],n,t)},mathmlBuilder:(e,t)=>{var n=Er(e.body,t);return n instanceof $e||(n=new $e("mrow",[n])),n.setAttribute("href",e.href),n}});Se({type:"href",names:["\\url"],props:{numArgs:1,argTypes:["url"],allowedInText:!0},handler:(e,t)=>{var{parser:n}=e,r=Xe(t[0],"url").url;if(!n.settings.isTrusted({command:"\\url",url:r}))return n.formatUnsupportedCmd("\\url");for(var a=[],i=0;i<r.length;i++){var l=r[i];l==="~"&&(l="\\textasciitilde"),a.push({type:"textord",mode:"text",text:l})}var c={type:"text",mode:n.mode,font:"\\texttt",body:a};return{type:"href",mode:n.mode,href:r,body:Y0(c)}}});Se({type:"hbox",names:["\\hbox"],props:{numArgs:1,argTypes:["text"],allowedInText:!0,primitive:!0},handler(e,t){var{parser:n}=e;return{type:"hbox",mode:n.mode,body:Y0(t[0])}},htmlBuilder(e,t){var n=rt(e.body,t.withFont(""),!1);return or(n)},mathmlBuilder(e,t){return new $e("mrow",Yt(e.body,t.withFont("")))}});Se({type:"html",names:["\\htmlClass","\\htmlId","\\htmlStyle","\\htmlData"],props:{numArgs:2,argTypes:["raw","original"],allowedInText:!0},handler:(e,t)=>{var{parser:n,funcName:r,token:a}=e,i=Xe(t[0],"raw").string,l=t[1];n.settings.strict&&n.settings.reportNonstrict("htmlExtension","HTML extension is disabled on strict mode");var c,h={};switch(r){case"\\htmlClass":h.class=i,c={command:"\\htmlClass",class:i};break;case"\\htmlId":h.id=i,c={command:"\\htmlId",id:i};break;case"\\htmlStyle":h.style=i,c={command:"\\htmlStyle",style:i};break;case"\\htmlData":{for(var m=i.split(","),p=0;p<m.length;p++){var $=m[p],_=$.indexOf("=");if(_<0)throw new pe("\\htmlData key/value '"+$+"' missing equals sign");var A=$.slice(0,_),C=$.slice(_+1);h["data-"+A.trim()]=C}c={command:"\\htmlData",attributes:h};break}default:throw new Error("Unrecognized html command")}return n.settings.isTrusted(c)?{type:"html",mode:n.mode,attributes:h,body:Y0(l)}:n.formatUnsupportedCmd(r)},htmlBuilder:(e,t)=>{var n=rt(e.body,t,!1),r=["enclosing"];e.attributes.class&&r.push(...e.attributes.class.trim().split(/\s+/));var a=de(r,n,t);for(var i in e.attributes)i!=="class"&&e.attributes.hasOwnProperty(i)&&a.setAttribute(i,e.attributes[i]);return a},mathmlBuilder:(e,t)=>Er(e.body,t)});Se({type:"htmlmathml",names:["\\html@mathml"],props:{numArgs:2,allowedInArgument:!0,allowedInText:!0},handler:(e,t)=>{var{parser:n}=e;return{type:"htmlmathml",mode:n.mode,html:Y0(t[0]),mathml:Y0(t[1])}},htmlBuilder:(e,t)=>{var n=rt(e.html,t,!1);return or(n)},mathmlBuilder:(e,t)=>Er(e.mathml,t)});var oo=function(t){if(/^[-+]? *(\d+(\.\d*)?|\.\d+)$/.test(t))return{number:+t,unit:"bp"};var n=/([-+]?) *(\d+(?:\.\d*)?|\.\d+) *([a-z]{2})/.exec(t);if(!n)throw new pe("Invalid size: '"+t+"' in \\includegraphics");var r={number:+(n[1]+n[2]),unit:n[3]};if(!O3(r))throw new pe("Invalid unit: '"+r.unit+"' in \\includegraphics.");return r};Se({type:"includegraphics",names:["\\includegraphics"],props:{numArgs:1,numOptionalArgs:1,argTypes:["raw","url"],allowedInText:!1},handler:(e,t,n)=>{var{parser:r}=e,a={number:0,unit:"em"},i={number:.9,unit:"em"},l={number:0,unit:"em"},c="";if(n[0])for(var h=Xe(n[0],"raw").string,m=h.split(","),p=0;p<m.length;p++){var $=m[p].split("=");if($.length===2){var _=$[1].trim();switch($[0].trim()){case"alt":c=_;break;case"width":a=oo(_);break;case"height":i=oo(_);break;case"totalheight":l=oo(_);break;default:throw new pe("Invalid key: '"+$[0]+"' in \\includegraphics.")}}}var A=Xe(t[0],"url").url;return c===""&&(c=A,c=c.replace(/^.*[\\/]/,""),c=c.substring(0,c.lastIndexOf("."))),r.settings.isTrusted({command:"\\includegraphics",url:A})?{type:"includegraphics",mode:r.mode,alt:c,width:a,height:i,totalheight:l,src:A}:r.formatUnsupportedCmd("\\includegraphics")},htmlBuilder:(e,t)=>{var n=B0(e.height,t),r=0;e.totalheight.number>0&&(r=B0(e.totalheight,t)-n);var a=0;e.width.number>0&&(a=B0(e.width,t));var i={height:xe(n+r)};a>0&&(i.width=xe(a)),r>0&&(i.verticalAlign=xe(-r));var l=new Pg(e.src,e.alt,i);return l.height=n,l.depth=r,l},mathmlBuilder:(e,t)=>{var n=new $e("mglyph",[]);n.setAttribute("alt",e.alt);var r=B0(e.height,t),a=0;if(e.totalheight.number>0&&(a=B0(e.totalheight,t)-r,n.setAttribute("valign",xe(-a))),n.setAttribute("height",xe(r+a)),e.width.number>0){var i=B0(e.width,t);n.setAttribute("width",xe(i))}return n.setAttribute("src",e.src),n}});Se({type:"kern",names:["\\kern","\\mkern","\\hskip","\\mskip"],props:{numArgs:1,argTypes:["size"],primitive:!0,allowedInText:!0},handler(e,t){var{parser:n,funcName:r}=e,a=Xe(t[0],"size");if(n.settings.strict){var i=r[1]==="m",l=a.value.unit==="mu";i?(l||n.settings.reportNonstrict("mathVsTextUnits","LaTeX's "+r+" supports only mu units, "+("not "+a.value.unit+" units")),n.mode!=="math"&&n.settings.reportNonstrict("mathVsTextUnits","LaTeX's "+r+" works only in math mode")):l&&n.settings.reportNonstrict("mathVsTextUnits","LaTeX's "+r+" doesn't support mu units")}return{type:"kern",mode:n.mode,dimension:a.value}},htmlBuilder(e,t){return K3(e.dimension,t)},mathmlBuilder(e,t){var n=B0(e.dimension,t);return new em(n)}});Se({type:"lap",names:["\\mathllap","\\mathrlap","\\mathclap"],props:{numArgs:1,allowedInText:!0},handler:(e,t)=>{var{parser:n,funcName:r}=e,a=t[0];return{type:"lap",mode:n.mode,alignment:r.slice(5),body:a}},htmlBuilder:(e,t)=>{var n;e.alignment==="clap"?(n=de([],[c0(e.body,t)]),n=de(["inner"],[n],t)):n=de(["inner"],[c0(e.body,t)]);var r=de(["fix"],[]),a=de([e.alignment],[n,r],t),i=de(["strut"]);return i.style.height=xe(a.height+a.depth),a.depth&&(i.style.verticalAlign=xe(-a.depth)),a.children.unshift(i),a=de(["thinbox"],[a],t),de(["mord","vbox"],[a],t)},mathmlBuilder:(e,t)=>{var n=new $e("mpadded",[$0(e.body,t)]);if(e.alignment!=="rlap"){var r=e.alignment==="llap"?"-1":"-0.5";n.setAttribute("lspace",r+"width")}return n.setAttribute("width","0px"),n}});Se({type:"styling",names:["\\(","$"],props:{numArgs:0,allowedInText:!0,allowedInMath:!1},handler(e,t){var{funcName:n,parser:r}=e,a=r.mode;r.switchMode("math");var i=n==="\\("?"\\)":"$",l=r.parseExpression(!1,i);return r.expect(i),r.switchMode(a),{type:"styling",mode:r.mode,style:"text",resetFont:!0,body:l}}});Se({type:"text",names:["\\)","\\]"],props:{numArgs:0,allowedInText:!0,allowedInMath:!1},handler(e,t){throw new pe("Mismatched "+e.funcName)}});var hh=(e,t)=>{switch(t.style.size){case Ve.DISPLAY.size:return e.display;case Ve.TEXT.size:return e.text;case Ve.SCRIPT.size:return e.script;case Ve.SCRIPTSCRIPT.size:return e.scriptscript;default:return e.text}};Se({type:"mathchoice",names:["\\mathchoice"],props:{numArgs:4,primitive:!0},handler:(e,t)=>{var{parser:n}=e;return{type:"mathchoice",mode:n.mode,display:Y0(t[0]),text:Y0(t[1]),script:Y0(t[2]),scriptscript:Y0(t[3])}},htmlBuilder:(e,t)=>{var n=hh(e,t),r=rt(n,t,!1);return or(r)},mathmlBuilder:(e,t)=>{var n=hh(e,t);return Er(n,t)}});var Am=(e,t,n,r,a,i,l)=>{e=de([],[e]);var c=n&&sr(n),h,m;if(t){var p=c0(t,r.havingStyle(a.sup()),r);m={elem:p,kern:Math.max(r.fontMetrics().bigOpSpacing1,r.fontMetrics().bigOpSpacing3-p.depth)}}if(n){var $=c0(n,r.havingStyle(a.sub()),r);h={elem:$,kern:Math.max(r.fontMetrics().bigOpSpacing2,r.fontMetrics().bigOpSpacing4-$.height)}}var _;if(m&&h){var A=r.fontMetrics().bigOpSpacing5+h.elem.height+h.elem.depth+h.kern+e.depth+l;_=l0({positionType:"bottom",positionData:A,children:[{type:"kern",size:r.fontMetrics().bigOpSpacing5},{type:"elem",elem:h.elem,marginLeft:xe(-i)},{type:"kern",size:h.kern},{type:"elem",elem:e},{type:"kern",size:m.kern},{type:"elem",elem:m.elem,marginLeft:xe(i)},{type:"kern",size:r.fontMetrics().bigOpSpacing5}]})}else if(h){var C=e.height-l;_=l0({positionType:"top",positionData:C,children:[{type:"kern",size:r.fontMetrics().bigOpSpacing5},{type:"elem",elem:h.elem,marginLeft:xe(-i)},{type:"kern",size:h.kern},{type:"elem",elem:e}]})}else if(m){var F=e.depth+l;_=l0({positionType:"bottom",positionData:F,children:[{type:"elem",elem:e},{type:"kern",size:m.kern},{type:"elem",elem:m.elem,marginLeft:xe(i)},{type:"kern",size:r.fontMetrics().bigOpSpacing5}]})}else return e;var H=[_];if(h&&i!==0&&!c){var G=de(["mspace"],[],r);G.style.marginRight=xe(i),H.unshift(G)}return de(["mop","op-limits"],H,r)},Tm=new Set(["\\smallint"]),za=(e,t)=>{var n,r,a=!1,i;e.type==="supsub"?(n=e.sup,r=e.sub,i=Xe(e.base,"op"),a=!0):i=Xe(e,"op");var l=t.style,c=!1;l.size===Ve.DISPLAY.size&&i.symbol&&!Tm.has(i.name)&&(c=!0);var h,m;if(i.symbol){var p=c?"Size2-Regular":"Size1-Regular",$="";if((i.name==="\\oiint"||i.name==="\\oiiint")&&($=i.name.slice(1),i.name=$==="oiint"?"\\iint":"\\iiint"),h=At(i.name,p,"math",t,["mop","op-symbol",c?"large-op":"small-op"]),m=h.italic,$.length>0){var _=Y3($+"Size"+(c?"2":"1"),t);h=l0({positionType:"individualShift",children:[{type:"elem",elem:h,shift:0},{type:"elem",elem:_,shift:c?.08:0}]}),i.name="\\"+$,h.classes.unshift("mop"),h.italic=m}}else if(i.body){var A=rt(i.body,t,!0);A.length===1&&A[0]instanceof Kt?(h=A[0],h.classes[0]="mop"):h=de(["mop"],A,t)}else{for(var C=[],F=1;F<i.name.length;F++)C.push(Al(i.name[F],i.mode,t));h=de(["mop"],C,t)}var H=0,G=0;if((h instanceof Kt||i.name==="\\oiint"||i.name==="\\oiiint")&&!i.suppressBaseShift){var U;H=(h.height-h.depth)/2-t.fontMetrics().axisHeight,G=(U=h.italic)!=null?U:0}return a?Am(h,n,r,t,l,G,H):(H&&(h.style.position="relative",h.style.top=xe(H)),h)},zi=(e,t)=>{var n;if(e.symbol)n=new $e("mo",[un(e.name,e.mode)]),Tm.has(e.name)&&n.setAttribute("largeop","false");else if(e.body)n=new $e("mo",Yt(e.body,t));else{n=new $e("mi",[new Z0(e.name.slice(1))]);var r=new $e("mo",[un("⁡","text")]);e.parentIsSupSub?n=new $e("mrow",[n,r]):n=Q3([n,r])}return n},I$={"∏":"\\prod","∐":"\\coprod","∑":"\\sum","⋀":"\\bigwedge","⋁":"\\bigvee","⋂":"\\bigcap","⋃":"\\bigcup","⨀":"\\bigodot","⨁":"\\bigoplus","⨂":"\\bigotimes","⨄":"\\biguplus","⨆":"\\bigsqcup"};Se({type:"op",names:["\\coprod","\\bigvee","\\bigwedge","\\biguplus","\\bigcap","\\bigcup","\\intop","\\prod","\\sum","\\bigotimes","\\bigoplus","\\bigodot","\\bigsqcup","\\smallint","∏","∐","∑","⋀","⋁","⋂","⋃","⨀","⨁","⨂","⨄","⨆"],props:{numArgs:0},handler:(e,t)=>{var{parser:n,funcName:r}=e,a=r;return a.length===1&&(a=I$[a]),{type:"op",mode:n.mode,limits:!0,parentIsSupSub:!1,symbol:!0,name:a}},htmlBuilder:za,mathmlBuilder:zi});Se({type:"op",names:["\\mathop"],props:{numArgs:1,primitive:!0},handler:(e,t)=>{var{parser:n}=e,r=t[0];return{type:"op",mode:n.mode,limits:!1,parentIsSupSub:!1,symbol:!1,body:Y0(r)}},htmlBuilder:za,mathmlBuilder:zi});var P$={"∫":"\\int","∬":"\\iint","∭":"\\iiint","∮":"\\oint","∯":"\\oiint","∰":"\\oiiint"};Se({type:"op",names:["\\arcsin","\\arccos","\\arctan","\\arctg","\\arcctg","\\arg","\\ch","\\cos","\\cosec","\\cosh","\\cot","\\cotg","\\coth","\\csc","\\ctg","\\cth","\\deg","\\dim","\\exp","\\hom","\\ker","\\lg","\\ln","\\log","\\sec","\\sin","\\sinh","\\sh","\\tan","\\tanh","\\tg","\\th"],props:{numArgs:0},handler(e){var{parser:t,funcName:n}=e;return{type:"op",mode:t.mode,limits:!1,parentIsSupSub:!1,symbol:!1,name:n}},htmlBuilder:za,mathmlBuilder:zi});Se({type:"op",names:["\\det","\\gcd","\\inf","\\lim","\\max","\\min","\\Pr","\\sup"],props:{numArgs:0},handler(e){var{parser:t,funcName:n}=e;return{type:"op",mode:t.mode,limits:!0,parentIsSupSub:!1,symbol:!1,name:n}},htmlBuilder:za,mathmlBuilder:zi});Se({type:"op",names:["\\int","\\iint","\\iiint","\\oint","\\oiint","\\oiiint","∫","∬","∭","∮","∯","∰"],props:{numArgs:0,allowedInArgument:!0},handler(e){var{parser:t,funcName:n}=e,r=n;return r.length===1&&(r=P$[r]),{type:"op",mode:t.mode,limits:!1,parentIsSupSub:!1,symbol:!0,name:r}},htmlBuilder:za,mathmlBuilder:zi});var Cm=(e,t)=>{var n,r,a=!1,i;e.type==="supsub"?(n=e.sup,r=e.sub,i=Xe(e.base,"operatorname"),a=!0):i=Xe(e,"operatorname");var l;if(i.body.length>0){for(var c=i.body.map($=>{var _="text"in $?$.text:void 0;return typeof _=="string"?{type:"textord",mode:$.mode,text:_}:$}),h=rt(c,t.withFont("mathrm"),!0),m=0;m<h.length;m++){var p=h[m];p instanceof Kt&&(p.text=p.text.replace(/\u2212/,"-").replace(/\u2217/,"*"))}l=de(["mop"],h,t)}else l=de(["mop"],[],t);return a?Am(l,n,r,t,t.style,0,0):l},O$=(e,t)=>{for(var n=Yt(e.body,t.withFont("mathrm")),r=!0,a=0;a<n.length;a++){var i=n[a];if(!(i instanceof em))if(i instanceof $e)switch(i.type){case"mi":case"mn":case"mspace":case"mtext":break;case"mo":{var l=i.children[0];i.children.length===1&&l instanceof Z0?l.text=l.text.replace(/\u2212/,"-").replace(/\u2217/,"*"):r=!1;break}default:r=!1}else r=!1}if(r){var c=n.map(p=>p.toText()).join("");n=[new Z0(c)]}var h=new $e("mi",n);h.setAttribute("mathvariant","normal");var m=new $e("mo",[un("⁡","text")]);return e.parentIsSupSub?new $e("mrow",[h,m]):Q3([h,m])};Se({type:"operatorname",names:["\\operatorname@","\\operatornamewithlimits"],props:{numArgs:1},handler:(e,t)=>{var{parser:n,funcName:r}=e,a=t[0];return{type:"operatorname",mode:n.mode,body:Y0(a),alwaysHandleSupSub:r==="\\operatornamewithlimits",limits:!1,parentIsSupSub:!1}},htmlBuilder:Cm,mathmlBuilder:O$});D("\\operatorname","\\@ifstar\\operatornamewithlimits\\operatorname@");Qr({type:"ordgroup",htmlBuilder(e,t){return e.semisimple?or(rt(e.body,t,!1)):de(["mord"],rt(e.body,t,!0),t)},mathmlBuilder(e,t){return Er(e.body,t,!0)}});Se({type:"overline",names:["\\overline"],props:{numArgs:1},handler(e,t){var{parser:n}=e,r=t[0];return{type:"overline",mode:n.mode,body:r}},htmlBuilder(e,t){var n=c0(e.body,t.havingCrampedStyle()),r=wa("overline-line",t),a=t.fontMetrics().defaultRuleThickness,i=l0({positionType:"firstBaseline",children:[{type:"elem",elem:n},{type:"kern",size:3*a},{type:"elem",elem:r},{type:"kern",size:a}]});return de(["mord","overline"],[i],t)},mathmlBuilder(e,t){var n=new $e("mo",[new Z0("‾")]);n.setAttribute("stretchy","true");var r=new $e("mover",[$0(e.body,t),n]);return r.setAttribute("accent","true"),r}});Se({type:"phantom",names:["\\phantom"],props:{numArgs:1,allowedInText:!0},handler:(e,t)=>{var{parser:n}=e,r=t[0];return{type:"phantom",mode:n.mode,body:Y0(r)}},htmlBuilder:(e,t)=>{var n=rt(e.body,t.withPhantom(),!1);return or(n)},mathmlBuilder:(e,t)=>{var n=Yt(e.body,t);return new $e("mphantom",n)}});D("\\hphantom","\\smash{\\phantom{#1}}");Se({type:"vphantom",names:["\\vphantom"],props:{numArgs:1,allowedInText:!0},handler:(e,t)=>{var{parser:n}=e,r=t[0];return{type:"vphantom",mode:n.mode,body:r}},htmlBuilder:(e,t)=>{var n=de(["inner"],[c0(e.body,t.withPhantom())]),r=de(["fix"],[]);return de(["mord","rlap"],[n,r],t)},mathmlBuilder:(e,t)=>{var n=Yt(Y0(e.body),t),r=new $e("mphantom",n),a=new $e("mpadded",[r]);return a.setAttribute("width","0px"),a}});Se({type:"raisebox",names:["\\raisebox"],props:{numArgs:2,argTypes:["size","hbox"],allowedInText:!0},handler(e,t){var{parser:n}=e,r=Xe(t[0],"size").value,a=t[1];return{type:"raisebox",mode:n.mode,dy:r,body:a}},htmlBuilder(e,t){var n=c0(e.body,t),r=B0(e.dy,t);return l0({positionType:"shift",positionData:-r,children:[{type:"elem",elem:n}]})},mathmlBuilder(e,t){var n=new $e("mpadded",[$0(e.body,t)]),r=e.dy.number+e.dy.unit;return n.setAttribute("voffset",r),n}});Se({type:"internal",names:["\\relax"],props:{numArgs:0,allowedInText:!0,allowedInArgument:!0},handler(e){var{parser:t}=e;return{type:"internal",mode:t.mode}}});Se({type:"rule",names:["\\rule"],props:{numArgs:2,numOptionalArgs:1,allowedInText:!0,allowedInMath:!0,argTypes:["size","size","size"]},handler(e,t,n){var{parser:r}=e,a=n[0],i=Xe(t[0],"size"),l=Xe(t[1],"size");return{type:"rule",mode:r.mode,shift:a&&Xe(a,"size").value,width:i.value,height:l.value}},htmlBuilder(e,t){var n=de(["mord","rule"],[],t),r=B0(e.width,t),a=B0(e.height,t),i=e.shift?B0(e.shift,t):0;return n.style.borderRightWidth=xe(r),n.style.borderTopWidth=xe(a),n.style.bottom=xe(i),n.width=r,n.height=a+i,n.depth=-i,n.maxFontSize=a*1.125*t.sizeMultiplier,n},mathmlBuilder(e,t){var n=B0(e.width,t),r=B0(e.height,t),a=e.shift?B0(e.shift,t):0,i=t.color&&t.getColor()||"black",l=new $e("mspace");l.setAttribute("mathbackground",i),l.setAttribute("width",xe(n)),l.setAttribute("height",xe(r));var c=new $e("mpadded",[l]);return a>=0?c.setAttribute("height",xe(a)):(c.setAttribute("height",xe(a)),c.setAttribute("depth",xe(-a))),c.setAttribute("voffset",xe(a)),c}});function Dm(e,t,n){for(var r=rt(e,t,!1),a=t.sizeMultiplier/n.sizeMultiplier,i=0;i<r.length;i++){var l=r[i].classes.indexOf("sizing");l<0?Array.prototype.push.apply(r[i].classes,t.sizingClasses(n)):r[i].classes[l+1]==="reset-size"+t.size&&(r[i].classes[l+1]="reset-size"+n.size),r[i].height*=a,r[i].depth*=a}return or(r)}var fh=["\\tiny","\\sixptsize","\\scriptsize","\\footnotesize","\\small","\\normalsize","\\large","\\Large","\\LARGE","\\huge","\\Huge"],H$=(e,t)=>{var n=t.havingSize(e.size);return Dm(e.body,n,t)};Se({type:"sizing",names:fh,props:{numArgs:0,allowedInText:!0},handler:(e,t)=>{var{breakOnTokenText:n,funcName:r,parser:a}=e,i=a.parseExpression(!1,n);return{type:"sizing",mode:a.mode,size:fh.indexOf(r)+1,body:i}},htmlBuilder:H$,mathmlBuilder:(e,t)=>{var n=t.havingSize(e.size),r=Yt(e.body,n),a=new $e("mstyle",r);return a.setAttribute("mathsize",xe(n.sizeMultiplier)),a}});Se({type:"smash",names:["\\smash"],props:{numArgs:1,numOptionalArgs:1,allowedInText:!0},handler:(e,t,n)=>{var{parser:r}=e,a=!1,i=!1,l=n[0]&&Xe(n[0],"ordgroup");if(l)for(var c,h=0;h<l.body.length;++h){var m=l.body[h];if(c=Su(m).text,c==="t")a=!0;else if(c==="b")i=!0;else{a=!1,i=!1;break}}else a=!0,i=!0;var p=t[0];return{type:"smash",mode:r.mode,body:p,smashHeight:a,smashDepth:i}},htmlBuilder:(e,t)=>{var n=de([],[c0(e.body,t)]);if(!e.smashHeight&&!e.smashDepth)return n;if(e.smashHeight&&(n.height=0),e.smashDepth&&(n.depth=0),e.smashHeight&&e.smashDepth)return de(["mord","smash"],[n],t);if(n.children)for(var r=0;r<n.children.length;r++)e.smashHeight&&(n.children[r].height=0),e.smashDepth&&(n.children[r].depth=0);var a=l0({positionType:"firstBaseline",children:[{type:"elem",elem:n}]});return de(["mord"],[a],t)},mathmlBuilder:(e,t)=>{var n=new $e("mpadded",[$0(e.body,t)]);return e.smashHeight&&n.setAttribute("height","0px"),e.smashDepth&&n.setAttribute("depth","0px"),n}});Se({type:"sqrt",names:["\\sqrt"],props:{numArgs:1,numOptionalArgs:1},handler(e,t,n){var{parser:r}=e,a=n[0],i=t[0];return{type:"sqrt",mode:r.mode,body:i,index:a}},htmlBuilder(e,t){var n=c0(e.body,t.havingCrampedStyle());n.height===0&&(n.height=t.fontMetrics().xHeight),n=ka(n,t);var r=t.fontMetrics(),a=r.defaultRuleThickness,i=a;t.style.id<Ve.TEXT.id&&(i=t.fontMetrics().xHeight);var l=a+i/4,c=n.height+n.depth+l+a,{span:h,ruleWidth:m,advanceWidth:p}=C$(c,t),$=h.height-m;$>n.height+n.depth+l&&(l=(l+$-n.height-n.depth)/2);var _=h.height-n.height-l-m;n.style.paddingLeft=xe(p);var A=l0({positionType:"firstBaseline",children:[{type:"elem",elem:n,wrapperClasses:["svg-align"]},{type:"kern",size:-(n.height+_)},{type:"elem",elem:h},{type:"kern",size:m}]});if(e.index){var C=t.havingStyle(Ve.SCRIPTSCRIPT),F=c0(e.index,C,t),H=.6*(A.height-A.depth),G=l0({positionType:"shift",positionData:-H,children:[{type:"elem",elem:F}]}),U=de(["root"],[G]);return de(["mord","sqrt"],[U,A],t)}else return de(["mord","sqrt"],[A],t)},mathmlBuilder(e,t){var{body:n,index:r}=e;return r?new $e("mroot",[$0(n,t),$0(r,t)]):new $e("msqrt",[$0(n,t)])}});var Uo={display:Ve.DISPLAY,text:Ve.TEXT,script:Ve.SCRIPT,scriptscript:Ve.SCRIPTSCRIPT};function j$(e){return e in Uo}Se({type:"styling",names:["\\displaystyle","\\textstyle","\\scriptstyle","\\scriptscriptstyle"],props:{numArgs:0,allowedInText:!0,primitive:!0},handler(e,t){var{breakOnTokenText:n,funcName:r,parser:a}=e,i=a.parseExpression(!0,n),l=r.slice(1,r.length-5);if(!j$(l))throw new Error("Unknown style: "+l);return{type:"styling",mode:a.mode,style:l,body:i}},htmlBuilder(e,t){var n=Uo[e.style],r=t.havingStyle(n);return e.resetFont&&(r=r.withFont("")),Dm(e.body,r,t)},mathmlBuilder(e,t){var n=Uo[e.style],r=t.havingStyle(n);e.resetFont&&(r=r.withFont(""));var a=Yt(e.body,r),i=new $e("mstyle",a),l={display:["0","true"],text:["0","false"],script:["1","false"],scriptscript:["2","false"]},c=l[e.style];return i.setAttribute("scriptlevel",c[0]),i.setAttribute("displaystyle",c[1]),i}});var G$=function(t,n){var r=t.base;if(r)if(r.type==="op"){var a=r.limits&&(n.style.size===Ve.DISPLAY.size||r.alwaysHandleSupSub);return a?za:null}else if(r.type==="operatorname"){var i=r.alwaysHandleSupSub&&(n.style.size===Ve.DISPLAY.size||r.limits);return i?Cm:null}else{if(r.type==="accent")return sr(r.base)?Ml:null;if(r.type==="horizBrace"){var l=!t.sub;return l===r.isOver?Sm:null}else return null}else return null};Qr({type:"supsub",htmlBuilder(e,t){var n=G$(e,t);if(n)return n(e,t);var{base:r,sup:a,sub:i}=e,l=c0(r,t),c,h,m=t.fontMetrics(),p=0,$=0,_=r&&sr(r);if(a){var A=t.havingStyle(t.style.sup());c=c0(a,A,t),_||(p=l.height-A.fontMetrics().supDrop*A.sizeMultiplier/t.sizeMultiplier)}if(i){var C=t.havingStyle(t.style.sub());h=c0(i,C,t),_||($=l.depth+C.fontMetrics().subDrop*C.sizeMultiplier/t.sizeMultiplier)}var F;t.style===Ve.DISPLAY?F=m.sup1:t.style.cramped?F=m.sup3:F=m.sup2;var H=t.sizeMultiplier,G=xe(.5/m.ptPerEm/H),U=null;if(h){var K=e.base&&e.base.type==="op"&&e.base.name&&(e.base.name==="\\oiint"||e.base.name==="\\oiiint");if(l instanceof Kt||K){var W;U=xe(-((W=l.italic)!=null?W:0))}}var te;if(c&&h){p=Math.max(p,F,c.depth+.25*m.xHeight),$=Math.max($,m.sub2);var ee=m.defaultRuleThickness,oe=4*ee;if(p-c.depth-(h.height-$)<oe){$=oe-(p-c.depth)+h.height;var he=.8*m.xHeight-(p-c.depth);he>0&&(p+=he,$-=he)}var we=[{type:"elem",elem:h,shift:$,marginRight:G,marginLeft:U},{type:"elem",elem:c,shift:-p,marginRight:G}];te=l0({positionType:"individualShift",children:we})}else if(h){$=Math.max($,m.sub1,h.height-.8*m.xHeight);var Ne=[{type:"elem",elem:h,marginLeft:U,marginRight:G}];te=l0({positionType:"shift",positionData:$,children:Ne})}else if(c)p=Math.max(p,F,c.depth+.25*m.xHeight),te=l0({positionType:"shift",positionData:-p,children:[{type:"elem",elem:c,marginRight:G}]});else throw new Error("supsub must have either sup or sub.");var Pe=Ho(l,"right")||"mord";return de([Pe],[l,de(["msupsub"],[te])],t)},mathmlBuilder(e,t){var n=!1,r,a;e.base&&e.base.type==="horizBrace"&&(a=!!e.sup,a===e.base.isOver&&(n=!0,r=e.base.isOver)),e.base&&(e.base.type==="op"||e.base.type==="operatorname")&&(e.base.parentIsSupSub=!0);var i=[$0(e.base,t)];e.sub&&i.push($0(e.sub,t)),e.sup&&i.push($0(e.sup,t));var l;if(n)l=r?"mover":"munder";else if(e.sub)if(e.sup){var m=e.base;m&&m.type==="op"&&m.limits&&t.style===Ve.DISPLAY||m&&m.type==="operatorname"&&m.alwaysHandleSupSub&&(t.style===Ve.DISPLAY||m.limits)?l="munderover":l="msubsup"}else{var h=e.base;h&&h.type==="op"&&h.limits&&(t.style===Ve.DISPLAY||h.alwaysHandleSupSub)||h&&h.type==="operatorname"&&h.alwaysHandleSupSub&&(h.limits||t.style===Ve.DISPLAY)?l="munder":l="msub"}else{var c=e.base;c&&c.type==="op"&&c.limits&&(t.style===Ve.DISPLAY||c.alwaysHandleSupSub)||c&&c.type==="operatorname"&&c.alwaysHandleSupSub&&(c.limits||t.style===Ve.DISPLAY)?l="mover":l="msup"}return new $e(l,i)}});Qr({type:"atom",htmlBuilder(e,t){return Al(e.text,e.mode,t,["m"+e.family])},mathmlBuilder(e,t){var n=new $e("mo",[un(e.text,e.mode)]);if(e.family==="bin"){var r=Dl(e,t);r==="bold-italic"&&n.setAttribute("mathvariant",r)}else e.family==="punct"?n.setAttribute("separator","true"):(e.family==="open"||e.family==="close")&&n.setAttribute("stretchy","false");return n}});var Mm={mi:"italic",mn:"normal",mtext:"normal"};Qr({type:"mathord",htmlBuilder(e,t){return _u(e,t,"mathord")},mathmlBuilder(e,t){var n=new $e("mi",[un(e.text,e.mode,t)]),r=Dl(e,t)||"italic";return r!==Mm[n.type]&&n.setAttribute("mathvariant",r),n}});Qr({type:"textord",htmlBuilder(e,t){return _u(e,t,"textord")},mathmlBuilder(e,t){var n=un(e.text,e.mode,t),r=Dl(e,t)||"normal",a;return e.mode==="text"?a=new $e("mtext",[n]):/[0-9]/.test(e.text)?a=new $e("mn",[n]):e.text==="\\prime"?a=new $e("mo",[n]):a=new $e("mi",[n]),r!==Mm[a.type]&&a.setAttribute("mathvariant",r),a}});var lo={"\\nobreak":"nobreak","\\allowbreak":"allowbreak"},co={" ":{},"\\ ":{},"~":{className:"nobreak"},"\\space":{},"\\nobreakspace":{className:"nobreak"}};Qr({type:"spacing",htmlBuilder(e,t){if(co.hasOwnProperty(e.text)){var n=co[e.text].className||"";if(e.mode==="text"){var r=_u(e,t,"textord");return r.classes.push(n),r}else return de(["mspace",n],[Al(e.text,e.mode,t)],t)}else{if(lo.hasOwnProperty(e.text))return de(["mspace",lo[e.text]],[],t);throw new pe('Unknown type of space "'+e.text+'"')}},mathmlBuilder(e,t){var n;if(co.hasOwnProperty(e.text))n=new $e("mtext",[new Z0(" ")]);else{if(lo.hasOwnProperty(e.text))return new $e("mspace");throw new pe('Unknown type of space "'+e.text+'"')}return n}});var mh=()=>{var e=new $e("mtd",[]);return e.setAttribute("width","50%"),e};Qr({type:"tag",mathmlBuilder(e,t){var n=new $e("mtable",[new $e("mtr",[mh(),new $e("mtd",[Er(e.body,t)]),mh(),new $e("mtd",[Er(e.tag,t)])])]);return n.setAttribute("width","100%"),n}});var dh={"\\text":void 0,"\\textrm":"textrm","\\textsf":"textsf","\\texttt":"texttt","\\textnormal":"textrm"},ph={"\\textbf":"textbf","\\textmd":"textmd"},V$={"\\textit":"textit","\\textup":"textup"},bh=(e,t)=>{var n=e.font;if(n){if(dh[n])return t.withTextFontFamily(dh[n]);if(ph[n])return t.withTextFontWeight(ph[n]);if(n==="\\emph")return t.fontShape==="textit"?t.withTextFontShape("textup"):t.withTextFontShape("textit")}else return t;return t.withTextFontShape(V$[n])};Se({type:"text",names:["\\text","\\textrm","\\textsf","\\texttt","\\textnormal","\\textbf","\\textmd","\\textit","\\textup","\\emph"],props:{numArgs:1,argTypes:["text"],allowedInArgument:!0,allowedInText:!0},handler(e,t){var{parser:n,funcName:r}=e,a=t[0];return{type:"text",mode:n.mode,body:Y0(a),font:r}},htmlBuilder(e,t){var n=bh(e,t),r=rt(e.body,n,!0);return de(["mord","text"],r,n)},mathmlBuilder(e,t){var n=bh(e,t);return Er(e.body,n)}});Se({type:"underline",names:["\\underline"],props:{numArgs:1,allowedInText:!0},handler(e,t){var{parser:n}=e;return{type:"underline",mode:n.mode,body:t[0]}},htmlBuilder(e,t){var n=c0(e.body,t),r=wa("underline-line",t),a=t.fontMetrics().defaultRuleThickness,i=l0({positionType:"top",positionData:n.height,children:[{type:"kern",size:a},{type:"elem",elem:r},{type:"kern",size:3*a},{type:"elem",elem:n}]});return de(["mord","underline"],[i],t)},mathmlBuilder(e,t){var n=new $e("mo",[new Z0("‾")]);n.setAttribute("stretchy","true");var r=new $e("munder",[$0(e.body,t),n]);return r.setAttribute("accentunder","true"),r}});Se({type:"vcenter",names:["\\vcenter"],props:{numArgs:1,argTypes:["original"],allowedInText:!1},handler(e,t){var{parser:n}=e;return{type:"vcenter",mode:n.mode,body:t[0]}},htmlBuilder(e,t){var n=c0(e.body,t),r=t.fontMetrics().axisHeight,a=.5*(n.height-r-(n.depth+r));return l0({positionType:"shift",positionData:a,children:[{type:"elem",elem:n}]})},mathmlBuilder(e,t){var n=new $e("mpadded",[$0(e.body,t)],["vcenter"]);return new $e("mrow",[n])}});Se({type:"verb",names:["\\verb"],props:{numArgs:0,allowedInText:!0},handler(e,t,n){throw new pe("\\verb ended by end of line instead of matching delimiter")},htmlBuilder(e,t){for(var n=gh(e),r=[],a=t.havingStyle(t.style.text()),i=0;i<n.length;i++){var l=n[i];l==="~"&&(l="\\textasciitilde"),r.push(At(l,"Typewriter-Regular",e.mode,a,["mord","texttt"]))}return de(["mord","text"].concat(a.sizingClasses(t)),U3(r),a)},mathmlBuilder(e,t){var n=new Z0(gh(e)),r=new $e("mtext",[n]);return r.setAttribute("mathvariant","monospace"),r}});var gh=e=>e.body.replace(/ /g,e.star?"␣":" "),_r=Z3,zm=`[ \r
	]`,W$="\\\\[a-zA-Z@]+",U$="\\\\[^\uD800-\uDFFF]",K$="("+W$+")"+zm+"*",X$=`\\\\(
|[ \r	]+
?)[ \r	]*`,Ko="[̀-ͯ]",Y$=new RegExp(Ko+"+$"),Z$="("+zm+"+)|"+(X$+"|")+"([!-\\[\\]-‧‪-퟿豈-￿]"+(Ko+"*")+"|[\uD800-\uDBFF][\uDC00-\uDFFF]"+(Ko+"*")+"|\\\\verb\\*([^]).*?\\4|\\\\verb([^*a-zA-Z]).*?\\5"+("|"+K$)+("|"+U$+")");class $h{constructor(t,n){this.input=void 0,this.settings=void 0,this.tokenRegex=void 0,this.catcodes=void 0,this.input=t,this.settings=n,this.tokenRegex=new RegExp(Z$,"g"),this.catcodes={"%":14,"~":13}}setCatcode(t,n){this.catcodes[t]=n}lex(){var t=this.input,n=this.tokenRegex.lastIndex;if(n===t.length)return new Vt("EOF",new qt(this,n,n));var r=this.tokenRegex.exec(t);if(r===null||r.index!==n)throw new pe("Unexpected character: '"+t[n]+"'",new Vt(t[n],new qt(this,n,n+1)));var a=r[6]||r[3]||(r[2]?"\\ ":" ");if(this.catcodes[a]===14){var i=t.indexOf(`
`,this.tokenRegex.lastIndex);return i===-1?(this.tokenRegex.lastIndex=t.length,this.settings.reportNonstrict("commentAtEnd","% comment has no terminating newline; LaTeX would fail because of commenting the end of math mode (e.g. $)")):this.tokenRegex.lastIndex=i+1,this.lex()}return new Vt(a,new qt(this,n,this.tokenRegex.lastIndex))}}class J${constructor(t,n){t===void 0&&(t={}),n===void 0&&(n={}),this.current=void 0,this.builtins=void 0,this.undefStack=void 0,this.current=n,this.builtins=t,this.undefStack=[]}beginGroup(){this.undefStack.push({})}endGroup(){if(this.undefStack.length===0)throw new pe("Unbalanced namespace destruction: attempt to pop global namespace; please report this as a bug");var t=this.undefStack.pop();for(var n in t)t.hasOwnProperty(n)&&(t[n]==null?delete this.current[n]:this.current[n]=t[n])}endGroups(){for(;this.undefStack.length>0;)this.endGroup()}has(t){return this.current.hasOwnProperty(t)||this.builtins.hasOwnProperty(t)}get(t){return this.current.hasOwnProperty(t)?this.current[t]:this.builtins[t]}set(t,n,r){if(r===void 0&&(r=!1),r){for(var a=0;a<this.undefStack.length;a++)delete this.undefStack[a][t];this.undefStack.length>0&&(this.undefStack[this.undefStack.length-1][t]=n)}else{var i=this.undefStack[this.undefStack.length-1];i&&!i.hasOwnProperty(t)&&(i[t]=this.current[t])}n==null?delete this.current[t]:this.current[t]=n}}var Q$=ym;D("\\noexpand",function(e){var t=e.popToken();return e.isExpandable(t.text)&&(t.noexpand=!0,t.treatAsRelax=!0),{tokens:[t],numArgs:0}});D("\\expandafter",function(e){var t=e.popToken();return e.expandOnce(!0),{tokens:[t],numArgs:0}});D("\\@firstoftwo",function(e){var t=e.consumeArgs(2);return{tokens:t[0],numArgs:0}});D("\\@secondoftwo",function(e){var t=e.consumeArgs(2);return{tokens:t[1],numArgs:0}});D("\\@ifnextchar",function(e){var t=e.consumeArgs(3);e.consumeSpaces();var n=e.future();return t[0].length===1&&t[0][0].text===n.text?{tokens:t[1],numArgs:0}:{tokens:t[2],numArgs:0}});D("\\@ifstar","\\@ifnextchar *{\\@firstoftwo{#1}}");D("\\TextOrMath",function(e){var t=e.consumeArgs(2);return e.mode==="text"?{tokens:t[0],numArgs:0}:{tokens:t[1],numArgs:0}});var xh={0:0,1:1,2:2,3:3,4:4,5:5,6:6,7:7,8:8,9:9,a:10,A:10,b:11,B:11,c:12,C:12,d:13,D:13,e:14,E:14,f:15,F:15};D("\\char",function(e){var t=e.popToken(),n,r=0;if(t.text==="'")n=8,t=e.popToken();else if(t.text==='"')n=16,t=e.popToken();else if(t.text==="`")if(t=e.popToken(),t.text[0]==="\\")r=t.text.charCodeAt(1);else{if(t.text==="EOF")throw new pe("\\char` missing argument");r=t.text.charCodeAt(0)}else n=10;if(n){if(r=xh[t.text],r==null||r>=n)throw new pe("Invalid base-"+n+" digit "+t.text);for(var a;(a=xh[e.future().text])!=null&&a<n;)r*=n,r+=a,e.popToken()}return"\\@char{"+r+"}"});var Bl=(e,t,n,r)=>{var a=e.consumeArg().tokens;if(a.length!==1)throw new pe("\\newcommand's first argument must be a macro name");var i=a[0].text,l=e.isDefined(i);if(l&&!t)throw new pe("\\newcommand{"+i+"} attempting to redefine "+(i+"; use \\renewcommand"));if(!l&&!n)throw new pe("\\renewcommand{"+i+"} when command "+i+" does not yet exist; use \\newcommand");var c=0;if(a=e.consumeArg().tokens,a.length===1&&a[0].text==="["){for(var h="",m=e.expandNextToken();m.text!=="]"&&m.text!=="EOF";)h+=m.text,m=e.expandNextToken();if(!h.match(/^\s*[0-9]+\s*$/))throw new pe("Invalid number of arguments: "+h);c=parseInt(h),a=e.consumeArg().tokens}return l&&r||e.macros.set(i,{tokens:a,numArgs:c}),""};D("\\newcommand",e=>Bl(e,!1,!0,!1));D("\\renewcommand",e=>Bl(e,!0,!1,!1));D("\\providecommand",e=>Bl(e,!0,!0,!0));D("\\message",e=>{var t=e.consumeArgs(1)[0];return console.log(t.reverse().map(n=>n.text).join("")),""});D("\\errmessage",e=>{var t=e.consumeArgs(1)[0];return console.error(t.reverse().map(n=>n.text).join("")),""});D("\\show",e=>{var t=e.popToken(),n=t.text;return console.log(t,e.macros.get(n),_r[n],T0.math[n],T0.text[n]),""});D("\\bgroup","{");D("\\egroup","}");D("~","\\nobreakspace");D("\\lq","`");D("\\rq","'");D("\\aa","\\r a");D("\\AA","\\r A");D("\\textcopyright","\\html@mathml{\\textcircled{c}}{\\char`©}");D("\\copyright","\\TextOrMath{\\textcopyright}{\\text{\\textcopyright}}");D("\\textregistered","\\html@mathml{\\textcircled{\\scriptsize R}}{\\char`®}");D("ℬ","\\mathscr{B}");D("ℰ","\\mathscr{E}");D("ℱ","\\mathscr{F}");D("ℋ","\\mathscr{H}");D("ℐ","\\mathscr{I}");D("ℒ","\\mathscr{L}");D("ℳ","\\mathscr{M}");D("ℛ","\\mathscr{R}");D("ℭ","\\mathfrak{C}");D("ℌ","\\mathfrak{H}");D("ℨ","\\mathfrak{Z}");D("\\Bbbk","\\Bbb{k}");D("\\llap","\\mathllap{\\textrm{#1}}");D("\\rlap","\\mathrlap{\\textrm{#1}}");D("\\clap","\\mathclap{\\textrm{#1}}");D("\\mathstrut","\\vphantom{(}");D("\\underbar","\\underline{\\text{#1}}");D("\\not",'\\html@mathml{\\mathrel{\\mathrlap\\@not}\\nobreak}{\\char"338}');D("\\neq","\\html@mathml{\\mathrel{\\not=}}{\\mathrel{\\char`≠}}");D("\\ne","\\neq");D("≠","\\neq");D("\\notin","\\html@mathml{\\mathrel{{\\in}\\mathllap{/\\mskip1mu}}}{\\mathrel{\\char`∉}}");D("∉","\\notin");D("≘","\\html@mathml{\\mathrel{=\\kern{-1em}\\raisebox{0.4em}{$\\scriptsize\\frown$}}}{\\mathrel{\\char`≘}}");D("≙","\\html@mathml{\\stackrel{\\tiny\\wedge}{=}}{\\mathrel{\\char`≘}}");D("≚","\\html@mathml{\\stackrel{\\tiny\\vee}{=}}{\\mathrel{\\char`≚}}");D("≛","\\html@mathml{\\stackrel{\\scriptsize\\star}{=}}{\\mathrel{\\char`≛}}");D("≝","\\html@mathml{\\stackrel{\\tiny\\mathrm{def}}{=}}{\\mathrel{\\char`≝}}");D("≞","\\html@mathml{\\stackrel{\\tiny\\mathrm{m}}{=}}{\\mathrel{\\char`≞}}");D("≟","\\html@mathml{\\stackrel{\\tiny?}{=}}{\\mathrel{\\char`≟}}");D("⟂","\\perp");D("‼","\\mathclose{!\\mkern-0.8mu!}");D("∌","\\notni");D("⌜","\\ulcorner");D("⌝","\\urcorner");D("⌞","\\llcorner");D("⌟","\\lrcorner");D("©","\\copyright");D("®","\\textregistered");D("\\ulcorner",'\\html@mathml{\\@ulcorner}{\\mathop{\\char"231c}}');D("\\urcorner",'\\html@mathml{\\@urcorner}{\\mathop{\\char"231d}}');D("\\llcorner",'\\html@mathml{\\@llcorner}{\\mathop{\\char"231e}}');D("\\lrcorner",'\\html@mathml{\\@lrcorner}{\\mathop{\\char"231f}}');D("\\vdots","{\\varvdots\\rule{0pt}{15pt}}");D("⋮","\\vdots");D("\\varGamma","\\mathit{\\Gamma}");D("\\varDelta","\\mathit{\\Delta}");D("\\varTheta","\\mathit{\\Theta}");D("\\varLambda","\\mathit{\\Lambda}");D("\\varXi","\\mathit{\\Xi}");D("\\varPi","\\mathit{\\Pi}");D("\\varSigma","\\mathit{\\Sigma}");D("\\varUpsilon","\\mathit{\\Upsilon}");D("\\varPhi","\\mathit{\\Phi}");D("\\varPsi","\\mathit{\\Psi}");D("\\varOmega","\\mathit{\\Omega}");D("\\substack","\\begin{subarray}{c}#1\\end{subarray}");D("\\colon","\\nobreak\\mskip2mu\\mathpunct{}\\mathchoice{\\mkern-3mu}{\\mkern-3mu}{}{}{:}\\mskip6mu\\relax");D("\\boxed","\\fbox{$\\displaystyle{#1}$}");D("\\iff","\\DOTSB\\;\\Longleftrightarrow\\;");D("\\implies","\\DOTSB\\;\\Longrightarrow\\;");D("\\impliedby","\\DOTSB\\;\\Longleftarrow\\;");D("\\dddot","{\\overset{\\raisebox{-0.1ex}{\\normalsize ...}}{#1}}");D("\\ddddot","{\\overset{\\raisebox{-0.1ex}{\\normalsize ....}}{#1}}");var yh={",":"\\dotsc","\\not":"\\dotsb","+":"\\dotsb","=":"\\dotsb","<":"\\dotsb",">":"\\dotsb","-":"\\dotsb","*":"\\dotsb",":":"\\dotsb","\\DOTSB":"\\dotsb","\\coprod":"\\dotsb","\\bigvee":"\\dotsb","\\bigwedge":"\\dotsb","\\biguplus":"\\dotsb","\\bigcap":"\\dotsb","\\bigcup":"\\dotsb","\\prod":"\\dotsb","\\sum":"\\dotsb","\\bigotimes":"\\dotsb","\\bigoplus":"\\dotsb","\\bigodot":"\\dotsb","\\bigsqcup":"\\dotsb","\\And":"\\dotsb","\\longrightarrow":"\\dotsb","\\Longrightarrow":"\\dotsb","\\longleftarrow":"\\dotsb","\\Longleftarrow":"\\dotsb","\\longleftrightarrow":"\\dotsb","\\Longleftrightarrow":"\\dotsb","\\mapsto":"\\dotsb","\\longmapsto":"\\dotsb","\\hookrightarrow":"\\dotsb","\\doteq":"\\dotsb","\\mathbin":"\\dotsb","\\mathrel":"\\dotsb","\\relbar":"\\dotsb","\\Relbar":"\\dotsb","\\xrightarrow":"\\dotsb","\\xleftarrow":"\\dotsb","\\DOTSI":"\\dotsi","\\int":"\\dotsi","\\oint":"\\dotsi","\\iint":"\\dotsi","\\iiint":"\\dotsi","\\iiiint":"\\dotsi","\\idotsint":"\\dotsi","\\DOTSX":"\\dotsx"},ex=new Set(["bin","rel"]);D("\\dots",function(e){var t="\\dotso",n=e.expandAfterFuture().text;return n in yh?t=yh[n]:(n.slice(0,4)==="\\not"||n in T0.math&&ex.has(T0.math[n].group))&&(t="\\dotsb"),t});var ql={")":!0,"]":!0,"\\rbrack":!0,"\\}":!0,"\\rbrace":!0,"\\rangle":!0,"\\rceil":!0,"\\rfloor":!0,"\\rgroup":!0,"\\rmoustache":!0,"\\right":!0,"\\bigr":!0,"\\biggr":!0,"\\Bigr":!0,"\\Biggr":!0,$:!0,";":!0,".":!0,",":!0};D("\\dotso",function(e){var t=e.future().text;return t in ql?"\\ldots\\,":"\\ldots"});D("\\dotsc",function(e){var t=e.future().text;return t in ql&&t!==","?"\\ldots\\,":"\\ldots"});D("\\cdots",function(e){var t=e.future().text;return t in ql?"\\@cdots\\,":"\\@cdots"});D("\\dotsb","\\cdots");D("\\dotsm","\\cdots");D("\\dotsi","\\!\\cdots");D("\\dotsx","\\ldots\\,");D("\\DOTSI","\\relax");D("\\DOTSB","\\relax");D("\\DOTSX","\\relax");D("\\tmspace","\\TextOrMath{\\kern#1#3}{\\mskip#1#2}\\relax");D("\\,","\\tmspace+{3mu}{.1667em}");D("\\thinspace","\\,");D("\\>","\\mskip{4mu}");D("\\:","\\tmspace+{4mu}{.2222em}");D("\\medspace","\\:");D("\\;","\\tmspace+{5mu}{.2777em}");D("\\thickspace","\\;");D("\\!","\\tmspace-{3mu}{.1667em}");D("\\negthinspace","\\!");D("\\negmedspace","\\tmspace-{4mu}{.2222em}");D("\\negthickspace","\\tmspace-{5mu}{.277em}");D("\\enspace","\\kern.5em ");D("\\enskip","\\hskip.5em\\relax");D("\\quad","\\hskip1em\\relax");D("\\qquad","\\hskip2em\\relax");D("\\tag","\\@ifstar\\tag@literal\\tag@paren");D("\\tag@paren","\\tag@literal{({#1})}");D("\\tag@literal",e=>{if(e.macros.get("\\df@tag"))throw new pe("Multiple \\tag");return"\\gdef\\df@tag{\\text{#1}}"});D("\\bmod","\\mathchoice{\\mskip1mu}{\\mskip1mu}{\\mskip5mu}{\\mskip5mu}\\mathbin{\\rm mod}\\mathchoice{\\mskip1mu}{\\mskip1mu}{\\mskip5mu}{\\mskip5mu}");D("\\pod","\\allowbreak\\mathchoice{\\mkern18mu}{\\mkern8mu}{\\mkern8mu}{\\mkern8mu}(#1)");D("\\pmod","\\pod{{\\rm mod}\\mkern6mu#1}");D("\\mod","\\allowbreak\\mathchoice{\\mkern18mu}{\\mkern12mu}{\\mkern12mu}{\\mkern12mu}{\\rm mod}\\,\\,#1");D("\\newline","\\\\\\relax");D("\\TeX","\\textrm{\\html@mathml{T\\kern-.1667em\\raisebox{-.5ex}{E}\\kern-.125emX}{TeX}}");var Em=xe(Mn["Main-Regular"][84][1]-.7*Mn["Main-Regular"][65][1]);D("\\LaTeX","\\textrm{\\html@mathml{"+("L\\kern-.36em\\raisebox{"+Em+"}{\\scriptstyle A}")+"\\kern-.15em\\TeX}{LaTeX}}");D("\\KaTeX","\\textrm{\\html@mathml{"+("K\\kern-.17em\\raisebox{"+Em+"}{\\scriptstyle A}")+"\\kern-.15em\\TeX}{KaTeX}}");D("\\hspace","\\@ifstar\\@hspacer\\@hspace");D("\\@hspace","\\hskip #1\\relax");D("\\@hspacer","\\rule{0pt}{0pt}\\hskip #1\\relax");D("\\ordinarycolon",":");D("\\vcentcolon","\\mathrel{\\mathop\\ordinarycolon}");D("\\dblcolon",'\\html@mathml{\\mathrel{\\vcentcolon\\mathrel{\\mkern-.9mu}\\vcentcolon}}{\\mathop{\\char"2237}}');D("\\coloneqq",'\\html@mathml{\\mathrel{\\vcentcolon\\mathrel{\\mkern-1.2mu}=}}{\\mathop{\\char"2254}}');D("\\Coloneqq",'\\html@mathml{\\mathrel{\\dblcolon\\mathrel{\\mkern-1.2mu}=}}{\\mathop{\\char"2237\\char"3d}}');D("\\coloneq",'\\html@mathml{\\mathrel{\\vcentcolon\\mathrel{\\mkern-1.2mu}\\mathrel{-}}}{\\mathop{\\char"3a\\char"2212}}');D("\\Coloneq",'\\html@mathml{\\mathrel{\\dblcolon\\mathrel{\\mkern-1.2mu}\\mathrel{-}}}{\\mathop{\\char"2237\\char"2212}}');D("\\eqqcolon",'\\html@mathml{\\mathrel{=\\mathrel{\\mkern-1.2mu}\\vcentcolon}}{\\mathop{\\char"2255}}');D("\\Eqqcolon",'\\html@mathml{\\mathrel{=\\mathrel{\\mkern-1.2mu}\\dblcolon}}{\\mathop{\\char"3d\\char"2237}}');D("\\eqcolon",'\\html@mathml{\\mathrel{\\mathrel{-}\\mathrel{\\mkern-1.2mu}\\vcentcolon}}{\\mathop{\\char"2239}}');D("\\Eqcolon",'\\html@mathml{\\mathrel{\\mathrel{-}\\mathrel{\\mkern-1.2mu}\\dblcolon}}{\\mathop{\\char"2212\\char"2237}}');D("\\colonapprox",'\\html@mathml{\\mathrel{\\vcentcolon\\mathrel{\\mkern-1.2mu}\\approx}}{\\mathop{\\char"3a\\char"2248}}');D("\\Colonapprox",'\\html@mathml{\\mathrel{\\dblcolon\\mathrel{\\mkern-1.2mu}\\approx}}{\\mathop{\\char"2237\\char"2248}}');D("\\colonsim",'\\html@mathml{\\mathrel{\\vcentcolon\\mathrel{\\mkern-1.2mu}\\sim}}{\\mathop{\\char"3a\\char"223c}}');D("\\Colonsim",'\\html@mathml{\\mathrel{\\dblcolon\\mathrel{\\mkern-1.2mu}\\sim}}{\\mathop{\\char"2237\\char"223c}}');D("∷","\\dblcolon");D("∹","\\eqcolon");D("≔","\\coloneqq");D("≕","\\eqqcolon");D("⩴","\\Coloneqq");D("\\ratio","\\vcentcolon");D("\\coloncolon","\\dblcolon");D("\\colonequals","\\coloneqq");D("\\coloncolonequals","\\Coloneqq");D("\\equalscolon","\\eqqcolon");D("\\equalscoloncolon","\\Eqqcolon");D("\\colonminus","\\coloneq");D("\\coloncolonminus","\\Coloneq");D("\\minuscolon","\\eqcolon");D("\\minuscoloncolon","\\Eqcolon");D("\\coloncolonapprox","\\Colonapprox");D("\\coloncolonsim","\\Colonsim");D("\\simcolon","\\mathrel{\\sim\\mathrel{\\mkern-1.2mu}\\vcentcolon}");D("\\simcoloncolon","\\mathrel{\\sim\\mathrel{\\mkern-1.2mu}\\dblcolon}");D("\\approxcolon","\\mathrel{\\approx\\mathrel{\\mkern-1.2mu}\\vcentcolon}");D("\\approxcoloncolon","\\mathrel{\\approx\\mathrel{\\mkern-1.2mu}\\dblcolon}");D("\\notni","\\html@mathml{\\not\\ni}{\\mathrel{\\char`∌}}");D("\\limsup","\\DOTSB\\operatorname*{lim\\,sup}");D("\\liminf","\\DOTSB\\operatorname*{lim\\,inf}");D("\\injlim","\\DOTSB\\operatorname*{inj\\,lim}");D("\\projlim","\\DOTSB\\operatorname*{proj\\,lim}");D("\\varlimsup","\\DOTSB\\operatorname*{\\overline{lim}}");D("\\varliminf","\\DOTSB\\operatorname*{\\underline{lim}}");D("\\varinjlim","\\DOTSB\\operatorname*{\\underrightarrow{lim}}");D("\\varprojlim","\\DOTSB\\operatorname*{\\underleftarrow{lim}}");D("\\gvertneqq","\\html@mathml{\\@gvertneqq}{≩}");D("\\lvertneqq","\\html@mathml{\\@lvertneqq}{≨}");D("\\ngeqq","\\html@mathml{\\@ngeqq}{≱}");D("\\ngeqslant","\\html@mathml{\\@ngeqslant}{≱}");D("\\nleqq","\\html@mathml{\\@nleqq}{≰}");D("\\nleqslant","\\html@mathml{\\@nleqslant}{≰}");D("\\nshortmid","\\html@mathml{\\@nshortmid}{∤}");D("\\nshortparallel","\\html@mathml{\\@nshortparallel}{∦}");D("\\nsubseteqq","\\html@mathml{\\@nsubseteqq}{⊈}");D("\\nsupseteqq","\\html@mathml{\\@nsupseteqq}{⊉}");D("\\varsubsetneq","\\html@mathml{\\@varsubsetneq}{⊊}");D("\\varsubsetneqq","\\html@mathml{\\@varsubsetneqq}{⫋}");D("\\varsupsetneq","\\html@mathml{\\@varsupsetneq}{⊋}");D("\\varsupsetneqq","\\html@mathml{\\@varsupsetneqq}{⫌}");D("\\imath","\\html@mathml{\\@imath}{ı}");D("\\jmath","\\html@mathml{\\@jmath}{ȷ}");D("\\llbracket","\\html@mathml{\\mathopen{[\\mkern-3.2mu[}}{\\mathopen{\\char`⟦}}");D("\\rrbracket","\\html@mathml{\\mathclose{]\\mkern-3.2mu]}}{\\mathclose{\\char`⟧}}");D("⟦","\\llbracket");D("⟧","\\rrbracket");D("\\lBrace","\\html@mathml{\\mathopen{\\{\\mkern-3.2mu[}}{\\mathopen{\\char`⦃}}");D("\\rBrace","\\html@mathml{\\mathclose{]\\mkern-3.2mu\\}}}{\\mathclose{\\char`⦄}}");D("⦃","\\lBrace");D("⦄","\\rBrace");D("\\minuso","\\mathbin{\\html@mathml{{\\mathrlap{\\mathchoice{\\kern{0.145em}}{\\kern{0.145em}}{\\kern{0.1015em}}{\\kern{0.0725em}}\\circ}{-}}}{\\char`⦵}}");D("⦵","\\minuso");D("\\darr","\\downarrow");D("\\dArr","\\Downarrow");D("\\Darr","\\Downarrow");D("\\lang","\\langle");D("\\rang","\\rangle");D("\\uarr","\\uparrow");D("\\uArr","\\Uparrow");D("\\Uarr","\\Uparrow");D("\\N","\\mathbb{N}");D("\\R","\\mathbb{R}");D("\\Z","\\mathbb{Z}");D("\\alef","\\aleph");D("\\alefsym","\\aleph");D("\\Alpha","\\mathrm{A}");D("\\Beta","\\mathrm{B}");D("\\bull","\\bullet");D("\\Chi","\\mathrm{X}");D("\\clubs","\\clubsuit");D("\\cnums","\\mathbb{C}");D("\\Complex","\\mathbb{C}");D("\\Dagger","\\ddagger");D("\\diamonds","\\diamondsuit");D("\\empty","\\emptyset");D("\\Epsilon","\\mathrm{E}");D("\\Eta","\\mathrm{H}");D("\\exist","\\exists");D("\\harr","\\leftrightarrow");D("\\hArr","\\Leftrightarrow");D("\\Harr","\\Leftrightarrow");D("\\hearts","\\heartsuit");D("\\image","\\Im");D("\\infin","\\infty");D("\\Iota","\\mathrm{I}");D("\\isin","\\in");D("\\Kappa","\\mathrm{K}");D("\\larr","\\leftarrow");D("\\lArr","\\Leftarrow");D("\\Larr","\\Leftarrow");D("\\lrarr","\\leftrightarrow");D("\\lrArr","\\Leftrightarrow");D("\\Lrarr","\\Leftrightarrow");D("\\Mu","\\mathrm{M}");D("\\natnums","\\mathbb{N}");D("\\Nu","\\mathrm{N}");D("\\Omicron","\\mathrm{O}");D("\\plusmn","\\pm");D("\\rarr","\\rightarrow");D("\\rArr","\\Rightarrow");D("\\Rarr","\\Rightarrow");D("\\real","\\Re");D("\\reals","\\mathbb{R}");D("\\Reals","\\mathbb{R}");D("\\Rho","\\mathrm{P}");D("\\sdot","\\cdot");D("\\sect","\\S");D("\\spades","\\spadesuit");D("\\sub","\\subset");D("\\sube","\\subseteq");D("\\supe","\\supseteq");D("\\Tau","\\mathrm{T}");D("\\thetasym","\\vartheta");D("\\weierp","\\wp");D("\\Zeta","\\mathrm{Z}");D("\\argmin","\\DOTSB\\operatorname*{arg\\,min}");D("\\argmax","\\DOTSB\\operatorname*{arg\\,max}");D("\\plim","\\DOTSB\\mathop{\\operatorname{plim}}\\limits");D("\\bra","\\mathinner{\\langle{#1}|}");D("\\ket","\\mathinner{|{#1}\\rangle}");D("\\braket","\\mathinner{\\langle{#1}\\rangle}");D("\\Bra","\\left\\langle#1\\right|");D("\\Ket","\\left|#1\\right\\rangle");var Nm=e=>t=>{var n=t.consumeArg().tokens,r=t.consumeArg().tokens,a=t.consumeArg().tokens,i=t.consumeArg().tokens,l=t.macros.get("|"),c=t.macros.get("\\|");t.macros.beginGroup();var h=$=>_=>{e&&(_.macros.set("|",l),a.length&&_.macros.set("\\|",c));var A=$;if(!$&&a.length){var C=_.future();C.text==="|"&&(_.popToken(),A=!0)}return{tokens:A?a:r,numArgs:0}};t.macros.set("|",h(!1)),a.length&&t.macros.set("\\|",h(!0));var m=t.consumeArg().tokens,p=t.expandTokens([...i,...m,...n]);return t.macros.endGroup(),{tokens:p.reverse(),numArgs:0}};D("\\bra@ket",Nm(!1));D("\\bra@set",Nm(!0));D("\\Braket","\\bra@ket{\\left\\langle}{\\,\\middle\\vert\\,}{\\,\\middle\\vert\\,}{\\right\\rangle}");D("\\Set","\\bra@set{\\left\\{\\:}{\\;\\middle\\vert\\;}{\\;\\middle\\Vert\\;}{\\:\\right\\}}");D("\\set","\\bra@set{\\{\\,}{\\mid}{}{\\,\\}}");D("\\angln","{\\angl n}");D("\\blue","\\textcolor{##6495ed}{#1}");D("\\orange","\\textcolor{##ffa500}{#1}");D("\\pink","\\textcolor{##ff00af}{#1}");D("\\red","\\textcolor{##df0030}{#1}");D("\\green","\\textcolor{##28ae7b}{#1}");D("\\gray","\\textcolor{gray}{#1}");D("\\purple","\\textcolor{##9d38bd}{#1}");D("\\blueA","\\textcolor{##ccfaff}{#1}");D("\\blueB","\\textcolor{##80f6ff}{#1}");D("\\blueC","\\textcolor{##63d9ea}{#1}");D("\\blueD","\\textcolor{##11accd}{#1}");D("\\blueE","\\textcolor{##0c7f99}{#1}");D("\\tealA","\\textcolor{##94fff5}{#1}");D("\\tealB","\\textcolor{##26edd5}{#1}");D("\\tealC","\\textcolor{##01d1c1}{#1}");D("\\tealD","\\textcolor{##01a995}{#1}");D("\\tealE","\\textcolor{##208170}{#1}");D("\\greenA","\\textcolor{##b6ffb0}{#1}");D("\\greenB","\\textcolor{##8af281}{#1}");D("\\greenC","\\textcolor{##74cf70}{#1}");D("\\greenD","\\textcolor{##1fab54}{#1}");D("\\greenE","\\textcolor{##0d923f}{#1}");D("\\goldA","\\textcolor{##ffd0a9}{#1}");D("\\goldB","\\textcolor{##ffbb71}{#1}");D("\\goldC","\\textcolor{##ff9c39}{#1}");D("\\goldD","\\textcolor{##e07d10}{#1}");D("\\goldE","\\textcolor{##a75a05}{#1}");D("\\redA","\\textcolor{##fca9a9}{#1}");D("\\redB","\\textcolor{##ff8482}{#1}");D("\\redC","\\textcolor{##f9685d}{#1}");D("\\redD","\\textcolor{##e84d39}{#1}");D("\\redE","\\textcolor{##bc2612}{#1}");D("\\maroonA","\\textcolor{##ffbde0}{#1}");D("\\maroonB","\\textcolor{##ff92c6}{#1}");D("\\maroonC","\\textcolor{##ed5fa6}{#1}");D("\\maroonD","\\textcolor{##ca337c}{#1}");D("\\maroonE","\\textcolor{##9e034e}{#1}");D("\\purpleA","\\textcolor{##ddd7ff}{#1}");D("\\purpleB","\\textcolor{##c6b9fc}{#1}");D("\\purpleC","\\textcolor{##aa87ff}{#1}");D("\\purpleD","\\textcolor{##7854ab}{#1}");D("\\purpleE","\\textcolor{##543b78}{#1}");D("\\mintA","\\textcolor{##f5f9e8}{#1}");D("\\mintB","\\textcolor{##edf2df}{#1}");D("\\mintC","\\textcolor{##e0e5cc}{#1}");D("\\grayA","\\textcolor{##f6f7f7}{#1}");D("\\grayB","\\textcolor{##f0f1f2}{#1}");D("\\grayC","\\textcolor{##e3e5e6}{#1}");D("\\grayD","\\textcolor{##d6d8da}{#1}");D("\\grayE","\\textcolor{##babec2}{#1}");D("\\grayF","\\textcolor{##888d93}{#1}");D("\\grayG","\\textcolor{##626569}{#1}");D("\\grayH","\\textcolor{##3b3e40}{#1}");D("\\grayI","\\textcolor{##21242c}{#1}");D("\\kaBlue","\\textcolor{##314453}{#1}");D("\\kaGreen","\\textcolor{##71B307}{#1}");var Bm={"^":!0,_:!0,"\\limits":!0,"\\nolimits":!0};class tx{constructor(t,n,r){this.settings=void 0,this.expansionCount=void 0,this.lexer=void 0,this.macros=void 0,this.stack=void 0,this.mode=void 0,this.settings=n,this.expansionCount=0,this.feed(t),this.macros=new J$(Q$,n.macros),this.mode=r,this.stack=[]}feed(t){this.lexer=new $h(t,this.settings)}switchMode(t){this.mode=t}beginGroup(){this.macros.beginGroup()}endGroup(){this.macros.endGroup()}endGroups(){this.macros.endGroups()}future(){return this.stack.length===0&&this.pushToken(this.lexer.lex()),this.stack[this.stack.length-1]}popToken(){return this.future(),this.stack.pop()}pushToken(t){this.stack.push(t)}pushTokens(t){this.stack.push(...t)}scanArgument(t){var n,r,a;if(t){if(this.consumeSpaces(),this.future().text!=="[")return null;n=this.popToken(),{tokens:a,end:r}=this.consumeArg(["]"])}else({tokens:a,start:n,end:r}=this.consumeArg());return this.pushToken(new Vt("EOF",r.loc)),this.pushTokens(a),new Vt("",qt.range(n,r))}consumeSpaces(){for(;;){var t=this.future();if(t.text===" ")this.stack.pop();else break}}consumeArg(t){var n=[],r=t&&t.length>0;r||this.consumeSpaces();var a=this.future(),i,l=0,c=0;do{if(i=this.popToken(),n.push(i),i.text==="{")++l;else if(i.text==="}"){if(--l,l===-1)throw new pe("Extra }",i)}else if(i.text==="EOF")throw new pe("Unexpected end of input in a macro argument, expected '"+(t&&r?t[c]:"}")+"'",i);if(t&&r)if((l===0||l===1&&t[c]==="{")&&i.text===t[c]){if(++c,c===t.length){n.splice(-c,c);break}}else c=0}while(l!==0||r);return a.text==="{"&&n[n.length-1].text==="}"&&(n.pop(),n.shift()),n.reverse(),{tokens:n,start:a,end:i}}consumeArgs(t,n){if(n){if(n.length!==t+1)throw new pe("The length of delimiters doesn't match the number of args!");for(var r=n[0],a=0;a<r.length;a++){var i=this.popToken();if(r[a]!==i.text)throw new pe("Use of the macro doesn't match its definition",i)}}for(var l=[],c=0;c<t;c++)l.push(this.consumeArg(n&&n[c+1]).tokens);return l}countExpansion(t){if(this.expansionCount+=t,this.expansionCount>this.settings.maxExpand)throw new pe("Too many expansions: infinite loop or need to increase maxExpand setting")}expandOnce(t){var n=this.popToken(),r=n.text,a=n.noexpand?null:this._getExpansion(r);if(a==null||t&&a.unexpandable){if(t&&a==null&&r[0]==="\\"&&!this.isDefined(r))throw new pe("Undefined control sequence: "+r);return this.pushToken(n),!1}this.countExpansion(1);var i=a.tokens,l=this.consumeArgs(a.numArgs,a.delimiters);if(a.numArgs){i=i.slice();for(var c=i.length-1;c>=0;--c){var h=i[c];if(h.text==="#"){if(c===0)throw new pe("Incomplete placeholder at end of macro body",h);if(h=i[--c],h.text==="#")i.splice(c+1,1);else if(/^[1-9]$/.test(h.text))i.splice(c,2,...l[+h.text-1]);else throw new pe("Not a valid argument number",h)}}}return this.pushTokens(i),i.length}expandAfterFuture(){return this.expandOnce(),this.future()}expandNextToken(){for(;;)if(this.expandOnce()===!1){var t=this.stack.pop();return t.treatAsRelax&&(t.text="\\relax"),t}}expandMacro(t){return this.macros.has(t)?this.expandTokens([new Vt(t)]):void 0}expandTokens(t){var n=[],r=this.stack.length;for(this.pushTokens(t);this.stack.length>r;)if(this.expandOnce(!0)===!1){var a=this.stack.pop();a.treatAsRelax&&(a.noexpand=!1,a.treatAsRelax=!1),n.push(a)}return this.countExpansion(n.length),n}expandMacroAsText(t){var n=this.expandMacro(t);return n&&n.map(r=>r.text).join("")}_getExpansion(t){var n=this.macros.get(t);if(n==null)return n;if(t.length===1){var r=this.lexer.catcodes[t];if(r!=null&&r!==13)return}var a=typeof n=="function"?n(this):n;if(typeof a=="string"){var i=0;if(a.includes("#"))for(var l=a.replace(/##/g,"");l.includes("#"+(i+1));)++i;for(var c=new $h(a,this.settings),h=[],m=c.lex();m.text!=="EOF";)h.push(m),m=c.lex();h.reverse();var p={tokens:h,numArgs:i};return p}return a}isDefined(t){return this.macros.has(t)||_r.hasOwnProperty(t)||T0.math.hasOwnProperty(t)||T0.text.hasOwnProperty(t)||Bm.hasOwnProperty(t)}isExpandable(t){var n=this.macros.get(t);return n!=null?typeof n=="string"||typeof n=="function"||!n.unexpandable:_r.hasOwnProperty(t)&&!_r[t].primitive}}var vh=/^[₊₋₌₍₎₀₁₂₃₄₅₆₇₈₉ₐₑₕᵢⱼₖₗₘₙₒₚᵣₛₜᵤᵥₓᵦᵧᵨᵩᵪ]/,ws=Object.freeze({"₊":"+","₋":"-","₌":"=","₍":"(","₎":")","₀":"0","₁":"1","₂":"2","₃":"3","₄":"4","₅":"5","₆":"6","₇":"7","₈":"8","₉":"9","ₐ":"a","ₑ":"e","ₕ":"h","ᵢ":"i","ⱼ":"j","ₖ":"k","ₗ":"l","ₘ":"m","ₙ":"n","ₒ":"o","ₚ":"p","ᵣ":"r","ₛ":"s","ₜ":"t","ᵤ":"u","ᵥ":"v","ₓ":"x","ᵦ":"β","ᵧ":"γ","ᵨ":"ρ","ᵩ":"ϕ","ᵪ":"χ","⁺":"+","⁻":"-","⁼":"=","⁽":"(","⁾":")","⁰":"0","¹":"1","²":"2","³":"3","⁴":"4","⁵":"5","⁶":"6","⁷":"7","⁸":"8","⁹":"9","ᴬ":"A","ᴮ":"B","ᴰ":"D","ᴱ":"E","ᴳ":"G","ᴴ":"H","ᴵ":"I","ᴶ":"J","ᴷ":"K","ᴸ":"L","ᴹ":"M","ᴺ":"N","ᴼ":"O","ᴾ":"P","ᴿ":"R","ᵀ":"T","ᵁ":"U","ⱽ":"V","ᵂ":"W","ᵃ":"a","ᵇ":"b","ᶜ":"c","ᵈ":"d","ᵉ":"e","ᶠ":"f","ᵍ":"g",ʰ:"h","ⁱ":"i",ʲ:"j","ᵏ":"k",ˡ:"l","ᵐ":"m",ⁿ:"n","ᵒ":"o","ᵖ":"p",ʳ:"r",ˢ:"s","ᵗ":"t","ᵘ":"u","ᵛ":"v",ʷ:"w",ˣ:"x",ʸ:"y","ᶻ":"z","ᵝ":"β","ᵞ":"γ","ᵟ":"δ","ᵠ":"ϕ","ᵡ":"χ","ᶿ":"θ"}),ho={"́":{text:"\\'",math:"\\acute"},"̀":{text:"\\`",math:"\\grave"},"̈":{text:'\\"',math:"\\ddot"},"̃":{text:"\\~",math:"\\tilde"},"̄":{text:"\\=",math:"\\bar"},"̆":{text:"\\u",math:"\\breve"},"̌":{text:"\\v",math:"\\check"},"̂":{text:"\\^",math:"\\hat"},"̇":{text:"\\.",math:"\\dot"},"̊":{text:"\\r",math:"\\mathring"},"̋":{text:"\\H"},"̧":{text:"\\c"}},_h={á:"á",à:"à",ä:"ä",ǟ:"ǟ",ã:"ã",ā:"ā",ă:"ă",ắ:"ắ",ằ:"ằ",ẵ:"ẵ",ǎ:"ǎ",â:"â",ấ:"ấ",ầ:"ầ",ẫ:"ẫ",ȧ:"ȧ",ǡ:"ǡ",å:"å",ǻ:"ǻ",ḃ:"ḃ",ć:"ć",ḉ:"ḉ",č:"č",ĉ:"ĉ",ċ:"ċ",ç:"ç",ď:"ď",ḋ:"ḋ",ḑ:"ḑ",é:"é",è:"è",ë:"ë",ẽ:"ẽ",ē:"ē",ḗ:"ḗ",ḕ:"ḕ",ĕ:"ĕ",ḝ:"ḝ",ě:"ě",ê:"ê",ế:"ế",ề:"ề",ễ:"ễ",ė:"ė",ȩ:"ȩ",ḟ:"ḟ",ǵ:"ǵ",ḡ:"ḡ",ğ:"ğ",ǧ:"ǧ",ĝ:"ĝ",ġ:"ġ",ģ:"ģ",ḧ:"ḧ",ȟ:"ȟ",ĥ:"ĥ",ḣ:"ḣ",ḩ:"ḩ",í:"í",ì:"ì",ï:"ï",ḯ:"ḯ",ĩ:"ĩ",ī:"ī",ĭ:"ĭ",ǐ:"ǐ",î:"î",ǰ:"ǰ",ĵ:"ĵ",ḱ:"ḱ",ǩ:"ǩ",ķ:"ķ",ĺ:"ĺ",ľ:"ľ",ļ:"ļ",ḿ:"ḿ",ṁ:"ṁ",ń:"ń",ǹ:"ǹ",ñ:"ñ",ň:"ň",ṅ:"ṅ",ņ:"ņ",ó:"ó",ò:"ò",ö:"ö",ȫ:"ȫ",õ:"õ",ṍ:"ṍ",ṏ:"ṏ",ȭ:"ȭ",ō:"ō",ṓ:"ṓ",ṑ:"ṑ",ŏ:"ŏ",ǒ:"ǒ",ô:"ô",ố:"ố",ồ:"ồ",ỗ:"ỗ",ȯ:"ȯ",ȱ:"ȱ",ő:"ő",ṕ:"ṕ",ṗ:"ṗ",ŕ:"ŕ",ř:"ř",ṙ:"ṙ",ŗ:"ŗ",ś:"ś",ṥ:"ṥ",š:"š",ṧ:"ṧ",ŝ:"ŝ",ṡ:"ṡ",ş:"ş",ẗ:"ẗ",ť:"ť",ṫ:"ṫ",ţ:"ţ",ú:"ú",ù:"ù",ü:"ü",ǘ:"ǘ",ǜ:"ǜ",ǖ:"ǖ",ǚ:"ǚ",ũ:"ũ",ṹ:"ṹ",ū:"ū",ṻ:"ṻ",ŭ:"ŭ",ǔ:"ǔ",û:"û",ů:"ů",ű:"ű",ṽ:"ṽ",ẃ:"ẃ",ẁ:"ẁ",ẅ:"ẅ",ŵ:"ŵ",ẇ:"ẇ",ẘ:"ẘ",ẍ:"ẍ",ẋ:"ẋ",ý:"ý",ỳ:"ỳ",ÿ:"ÿ",ỹ:"ỹ",ȳ:"ȳ",ŷ:"ŷ",ẏ:"ẏ",ẙ:"ẙ",ź:"ź",ž:"ž",ẑ:"ẑ",ż:"ż",Á:"Á",À:"À",Ä:"Ä",Ǟ:"Ǟ",Ã:"Ã",Ā:"Ā",Ă:"Ă",Ắ:"Ắ",Ằ:"Ằ",Ẵ:"Ẵ",Ǎ:"Ǎ",Â:"Â",Ấ:"Ấ",Ầ:"Ầ",Ẫ:"Ẫ",Ȧ:"Ȧ",Ǡ:"Ǡ",Å:"Å",Ǻ:"Ǻ",Ḃ:"Ḃ",Ć:"Ć",Ḉ:"Ḉ",Č:"Č",Ĉ:"Ĉ",Ċ:"Ċ",Ç:"Ç",Ď:"Ď",Ḋ:"Ḋ",Ḑ:"Ḑ",É:"É",È:"È",Ë:"Ë",Ẽ:"Ẽ",Ē:"Ē",Ḗ:"Ḗ",Ḕ:"Ḕ",Ĕ:"Ĕ",Ḝ:"Ḝ",Ě:"Ě",Ê:"Ê",Ế:"Ế",Ề:"Ề",Ễ:"Ễ",Ė:"Ė",Ȩ:"Ȩ",Ḟ:"Ḟ",Ǵ:"Ǵ",Ḡ:"Ḡ",Ğ:"Ğ",Ǧ:"Ǧ",Ĝ:"Ĝ",Ġ:"Ġ",Ģ:"Ģ",Ḧ:"Ḧ",Ȟ:"Ȟ",Ĥ:"Ĥ",Ḣ:"Ḣ",Ḩ:"Ḩ",Í:"Í",Ì:"Ì",Ï:"Ï",Ḯ:"Ḯ",Ĩ:"Ĩ",Ī:"Ī",Ĭ:"Ĭ",Ǐ:"Ǐ",Î:"Î",İ:"İ",Ĵ:"Ĵ",Ḱ:"Ḱ",Ǩ:"Ǩ",Ķ:"Ķ",Ĺ:"Ĺ",Ľ:"Ľ",Ļ:"Ļ",Ḿ:"Ḿ",Ṁ:"Ṁ",Ń:"Ń",Ǹ:"Ǹ",Ñ:"Ñ",Ň:"Ň",Ṅ:"Ṅ",Ņ:"Ņ",Ó:"Ó",Ò:"Ò",Ö:"Ö",Ȫ:"Ȫ",Õ:"Õ",Ṍ:"Ṍ",Ṏ:"Ṏ",Ȭ:"Ȭ",Ō:"Ō",Ṓ:"Ṓ",Ṑ:"Ṑ",Ŏ:"Ŏ",Ǒ:"Ǒ",Ô:"Ô",Ố:"Ố",Ồ:"Ồ",Ỗ:"Ỗ",Ȯ:"Ȯ",Ȱ:"Ȱ",Ő:"Ő",Ṕ:"Ṕ",Ṗ:"Ṗ",Ŕ:"Ŕ",Ř:"Ř",Ṙ:"Ṙ",Ŗ:"Ŗ",Ś:"Ś",Ṥ:"Ṥ",Š:"Š",Ṧ:"Ṧ",Ŝ:"Ŝ",Ṡ:"Ṡ",Ş:"Ş",Ť:"Ť",Ṫ:"Ṫ",Ţ:"Ţ",Ú:"Ú",Ù:"Ù",Ü:"Ü",Ǘ:"Ǘ",Ǜ:"Ǜ",Ǖ:"Ǖ",Ǚ:"Ǚ",Ũ:"Ũ",Ṹ:"Ṹ",Ū:"Ū",Ṻ:"Ṻ",Ŭ:"Ŭ",Ǔ:"Ǔ",Û:"Û",Ů:"Ů",Ű:"Ű",Ṽ:"Ṽ",Ẃ:"Ẃ",Ẁ:"Ẁ",Ẅ:"Ẅ",Ŵ:"Ŵ",Ẇ:"Ẇ",Ẍ:"Ẍ",Ẋ:"Ẋ",Ý:"Ý",Ỳ:"Ỳ",Ÿ:"Ÿ",Ỹ:"Ỹ",Ȳ:"Ȳ",Ŷ:"Ŷ",Ẏ:"Ẏ",Ź:"Ź",Ž:"Ž",Ẑ:"Ẑ",Ż:"Ż",ά:"ά",ὰ:"ὰ",ᾱ:"ᾱ",ᾰ:"ᾰ",έ:"έ",ὲ:"ὲ",ή:"ή",ὴ:"ὴ",ί:"ί",ὶ:"ὶ",ϊ:"ϊ",ΐ:"ΐ",ῒ:"ῒ",ῑ:"ῑ",ῐ:"ῐ",ό:"ό",ὸ:"ὸ",ύ:"ύ",ὺ:"ὺ",ϋ:"ϋ",ΰ:"ΰ",ῢ:"ῢ",ῡ:"ῡ",ῠ:"ῠ",ώ:"ώ",ὼ:"ὼ",Ύ:"Ύ",Ὺ:"Ὺ",Ϋ:"Ϋ",Ῡ:"Ῡ",Ῠ:"Ῠ",Ώ:"Ώ",Ὼ:"Ὼ"};class Eu{constructor(t,n){this.mode=void 0,this.gullet=void 0,this.settings=void 0,this.leftrightDepth=void 0,this.nextToken=void 0,this.mode="math",this.gullet=new tx(t,n,this.mode),this.settings=n,this.leftrightDepth=0,this.nextToken=null}expect(t,n){if(n===void 0&&(n=!0),this.fetch().text!==t)throw new pe("Expected '"+t+"', got '"+this.fetch().text+"'",this.fetch());n&&this.consume()}consume(){this.nextToken=null}fetch(){return this.nextToken==null&&(this.nextToken=this.gullet.expandNextToken()),this.nextToken}switchMode(t){this.mode=t,this.gullet.switchMode(t)}parse(){this.settings.globalGroup||this.gullet.beginGroup(),this.settings.colorIsTextColor&&this.gullet.macros.set("\\color","\\textcolor");try{var t=this.parseExpression(!1);return this.expect("EOF"),this.settings.globalGroup||this.gullet.endGroup(),t}finally{this.gullet.endGroups()}}subparse(t){var n=this.nextToken;this.consume(),this.gullet.pushToken(new Vt("}")),this.gullet.pushTokens(t);var r=this.parseExpression(!1);return this.expect("}"),this.nextToken=n,r}parseExpression(t,n){for(var r=[];;){this.mode==="math"&&this.consumeSpaces();var a=this.fetch();if(Eu.endOfExpression.has(a.text)||n&&a.text===n||t&&_r[a.text]&&_r[a.text].infix)break;var i=this.parseAtom(n);if(i){if(i.type==="internal")continue}else break;r.push(i)}return this.mode==="text"&&this.formLigatures(r),this.handleInfixNodes(r)}handleInfixNodes(t){for(var n=-1,r,a=0;a<t.length;a++){var i=t[a];if(i.type==="infix"){if(n!==-1)throw new pe("only one infix operator per group",i.token);n=a,r=i.replaceWith}}if(n!==-1&&r){var l,c,h=t.slice(0,n),m=t.slice(n+1);h.length===1&&h[0].type==="ordgroup"?l=h[0]:l={type:"ordgroup",mode:this.mode,body:h},m.length===1&&m[0].type==="ordgroup"?c=m[0]:c={type:"ordgroup",mode:this.mode,body:m};var p;return r==="\\\\abovefrac"?p=this.callFunction(r,[l,t[n],c],[]):p=this.callFunction(r,[l,c],[]),[p]}else return t}handleSupSubscript(t){var n=this.fetch(),r=n.text;this.consume(),this.consumeSpaces();var a;do{var i;a=this.parseGroup(t)}while(((i=a)==null?void 0:i.type)==="internal");if(!a)throw new pe("Expected group after '"+r+"'",n);return a}formatUnsupportedCmd(t){for(var n=[],r=0;r<t.length;r++)n.push({type:"textord",mode:"text",text:t[r]});var a={type:"text",mode:this.mode,body:n},i={type:"color",mode:this.mode,color:this.settings.errorColor,body:[a]};return i}parseAtom(t){var n=this.parseGroup("atom",t);if(n?.type==="internal"||this.mode==="text")return n;for(var r,a;;){this.consumeSpaces();var i=this.fetch();if(i.text==="\\limits"||i.text==="\\nolimits"){if(n&&n.type==="op"){var l=i.text==="\\limits";n.limits=l,n.alwaysHandleSupSub=!0}else if(n&&n.type==="operatorname")n.alwaysHandleSupSub&&(n.limits=i.text==="\\limits");else throw new pe("Limit controls must follow a math operator",i);this.consume()}else if(i.text==="^"){if(r)throw new pe("Double superscript",i);r=this.handleSupSubscript("superscript")}else if(i.text==="_"){if(a)throw new pe("Double subscript",i);a=this.handleSupSubscript("subscript")}else if(i.text==="'"){if(r)throw new pe("Double superscript",i);var c={type:"textord",mode:this.mode,text:"\\prime"},h=[c];for(this.consume();this.fetch().text==="'";)h.push(c),this.consume();this.fetch().text==="^"&&h.push(this.handleSupSubscript("superscript")),r={type:"ordgroup",mode:this.mode,body:h}}else if(ws[i.text]){var m=vh.test(i.text),p=[];for(p.push(new Vt(ws[i.text])),this.consume();;){var $=this.fetch().text;if(!ws[$]||vh.test($)!==m)break;p.unshift(new Vt(ws[$])),this.consume()}var _=this.subparse(p);m?a={type:"ordgroup",mode:"math",body:_}:r={type:"ordgroup",mode:"math",body:_}}else break}return r||a?{type:"supsub",mode:this.mode,base:n,sup:r,sub:a}:n}parseFunction(t,n){var r=this.fetch(),a=r.text,i=_r[a];if(!i)return null;if(this.consume(),n&&n!=="atom"&&!i.allowedInArgument)throw new pe("Got function '"+a+"' with no arguments"+(n?" as "+n:""),r);if(this.mode==="text"&&!i.allowedInText)throw new pe("Can't use function '"+a+"' in text mode",r);if(this.mode==="math"&&i.allowedInMath===!1)throw new pe("Can't use function '"+a+"' in math mode",r);var{args:l,optArgs:c}=this.parseArguments(a,i);return this.callFunction(a,l,c,r,t)}callFunction(t,n,r,a,i){var l={funcName:t,parser:this,token:a,breakOnTokenText:i},c=_r[t];if(c&&c.handler)return c.handler(l,n,r);throw new pe("No function handler for "+t)}parseArguments(t,n){var r=n.numArgs+n.numOptionalArgs;if(r===0)return{args:[],optArgs:[]};for(var a=[],i=[],l=0;l<r;l++){var c=n.argTypes&&n.argTypes[l],h=l<n.numOptionalArgs;("primitive"in n&&n.primitive&&c==null||n.type==="sqrt"&&l===1&&i[0]==null)&&(c="primitive");var m=this.parseGroupOfType("argument to '"+t+"'",c,h);if(h)i.push(m);else if(m!=null)a.push(m);else throw new pe("Null argument, please report this as a bug")}return{args:a,optArgs:i}}parseGroupOfType(t,n,r){switch(n){case"color":return this.parseColorGroup(r);case"size":return this.parseSizeGroup(r);case"url":return this.parseUrlGroup(r);case"math":case"text":return this.parseArgumentGroup(r,n);case"hbox":{var a=this.parseArgumentGroup(r,"text");return a!=null?{type:"styling",mode:a.mode,body:[a],style:"text",resetFont:!0}:null}case"raw":{var i=this.parseStringGroup("raw",r);return i!=null?{type:"raw",mode:"text",string:i.text}:null}case"primitive":{if(r)throw new pe("A primitive argument cannot be optional");var l=this.parseGroup(t);if(l==null)throw new pe("Expected group as "+t,this.fetch());return l}case"original":case null:case void 0:return this.parseArgumentGroup(r);default:throw new pe("Unknown group type as "+t,this.fetch())}}consumeSpaces(){for(;this.fetch().text===" ";)this.consume()}parseStringGroup(t,n){var r=this.gullet.scanArgument(n);if(r==null)return null;for(var a="",i;(i=this.fetch()).text!=="EOF";)a+=i.text,this.consume();return this.consume(),r.text=a,r}parseRegexGroup(t,n){for(var r=this.fetch(),a=r,i="",l;(l=this.fetch()).text!=="EOF"&&t.test(i+l.text);)a=l,i+=a.text,this.consume();if(i==="")throw new pe("Invalid "+n+": '"+r.text+"'",r);return r.range(a,i)}parseColorGroup(t){var n=this.parseStringGroup("color",t);if(n==null)return null;var r=/^(#[a-f0-9]{3,4}|#[a-f0-9]{6}|#[a-f0-9]{8}|[a-f0-9]{6}|[a-z]+)$/i.exec(n.text);if(!r)throw new pe("Invalid color: '"+n.text+"'",n);var a=r[0];return/^[0-9a-f]{6}$/i.test(a)&&(a="#"+a),{type:"color-token",mode:this.mode,color:a}}parseSizeGroup(t){var n,r=!1;if(this.gullet.consumeSpaces(),!t&&this.gullet.future().text!=="{"?n=this.parseRegexGroup(/^[-+]? *(?:$|\d+|\d+\.\d*|\.\d*) *[a-z]{0,2} *$/,"size"):n=this.parseStringGroup("size",t),!n)return null;!t&&n.text.length===0&&(n.text="0pt",r=!0);var a=/([-+]?) *(\d+(?:\.\d*)?|\.\d+) *([a-z]{2})/.exec(n.text);if(!a)throw new pe("Invalid size: '"+n.text+"'",n);var i={number:+(a[1]+a[2]),unit:a[3]};if(!O3(i))throw new pe("Invalid unit: '"+i.unit+"'",n);return{type:"size",mode:this.mode,value:i,isBlank:r}}parseUrlGroup(t){this.gullet.lexer.setCatcode("%",13),this.gullet.lexer.setCatcode("~",12);var n=this.parseStringGroup("url",t);if(this.gullet.lexer.setCatcode("%",14),this.gullet.lexer.setCatcode("~",13),n==null)return null;var r=n.text.replace(/\\([#$%&~_^{}])/g,"$1");return{type:"url",mode:this.mode,url:r}}parseArgumentGroup(t,n){var r=this.gullet.scanArgument(t);if(r==null)return null;var a=this.mode;n&&this.switchMode(n),this.gullet.beginGroup();var i=this.parseExpression(!1,"EOF");this.expect("EOF"),this.gullet.endGroup();var l={type:"ordgroup",mode:this.mode,loc:r.loc,body:i};return n&&this.switchMode(a),l}parseGroup(t,n){var r=this.fetch(),a=r.text,i;if(a==="{"||a==="\\begingroup"){this.consume();var l=a==="{"?"}":"\\endgroup";this.gullet.beginGroup();var c=this.parseExpression(!1,l),h=this.fetch();this.expect(l),this.gullet.endGroup(),i={type:"ordgroup",mode:this.mode,loc:qt.range(r,h),body:c,semisimple:a==="\\begingroup"||void 0}}else if(i=this.parseFunction(n,t)||this.parseSymbol(),i==null&&a[0]==="\\"&&!Bm.hasOwnProperty(a)){if(this.settings.throwOnError)throw new pe("Undefined control sequence: "+a,r);i=this.formatUnsupportedCmd(a),this.consume()}return i}formLigatures(t){for(var n=t.length-1,r=0;r<n;++r){var a=t[r];if(a.type==="textord"){var i=a.text,l=t[r+1];if(!(!l||l.type!=="textord")){if(i==="-"&&l.text==="-"){var c=t[r+2];r+1<n&&c&&c.type==="textord"&&c.text==="-"?(t.splice(r,3,{type:"textord",mode:"text",loc:qt.range(a,c),text:"---"}),n-=2):(t.splice(r,2,{type:"textord",mode:"text",loc:qt.range(a,l),text:"--"}),n-=1)}(i==="'"||i==="`")&&l.text===i&&(t.splice(r,2,{type:"textord",mode:"text",loc:qt.range(a,l),text:i+i}),n-=1)}}}}parseSymbol(){var t=this.fetch(),n=t.text;if(/^\\verb[^a-zA-Z]/.test(n)){this.consume();var r=n.slice(5),a=r.charAt(0)==="*";if(a&&(r=r.slice(1)),r.length<2||r.charAt(0)!==r.slice(-1))throw new pe(`\\verb assertion failed --
                    please report what input caused this bug`);return r=r.slice(1,-1),{type:"verb",mode:"text",body:r,star:a}}_h.hasOwnProperty(n[0])&&!T0[this.mode][n[0]]&&(this.settings.strict&&this.mode==="math"&&this.settings.reportNonstrict("unicodeTextInMathMode",'Accented Unicode text character "'+n[0]+'" used in math mode',t),n=_h[n[0]]+n.slice(1));var i=Y$.exec(n);i&&(n=n.substring(0,i.index),n==="i"?n="ı":n==="j"&&(n="ȷ"));var l;if(T0[this.mode][n]){this.settings.strict&&this.mode==="math"&&Bo.includes(n)&&this.settings.reportNonstrict("unicodeTextInMathMode",'Latin-1/Unicode text character "'+n[0]+'" used in math mode',t);var c=T0[this.mode][n].group,h=qt.range(t),m;g$(c)?m={type:"atom",mode:this.mode,family:c,loc:h,text:n}:m={type:c,mode:this.mode,loc:h,text:n},l=m}else if(n.charCodeAt(0)>=128)this.settings.strict&&(P3(n.charCodeAt(0))?this.mode==="math"&&this.settings.reportNonstrict("unicodeTextInMathMode",'Unicode text character "'+n[0]+'" used in math mode',t):this.settings.reportNonstrict("unknownSymbol",'Unrecognized Unicode character "'+n[0]+'"'+(" ("+n.charCodeAt(0)+")"),t)),l={type:"textord",mode:"text",loc:qt.range(t),text:n};else return null;if(this.consume(),i)for(var p=0;p<i[0].length;p++){var $=i[0][p];if(!ho[$])throw new pe("Unknown accent ' "+$+"'",t);var _=ho[$][this.mode]||ho[$].text;if(!_)throw new pe("Accent "+$+" unsupported in "+this.mode+" mode",t);l={type:"accent",mode:this.mode,loc:qt.range(t),label:_,isStretchy:!1,isShifty:!0,base:l}}return l}}Eu.endOfExpression=new Set(["}","\\endgroup","\\end","\\right","&"]);var Fl=function(t,n){if(!(typeof t=="string"||t instanceof String))throw new TypeError("KaTeX can only parse string typed expression");var r=new Eu(t,n);delete r.gullet.macros.current["\\df@tag"];var a=r.parse();if(delete r.gullet.macros.current["\\current@color"],delete r.gullet.macros.current["\\color"],r.gullet.macros.get("\\df@tag")){if(!n.displayMode)throw new pe("\\tag works only in display equations");a=[{type:"tag",mode:"text",body:a,tag:r.subparse([new Vt("\\df@tag")])}]}return a},Rl=function(t,n,r){n.textContent="";var a=Nu(t,r).toNode();n.appendChild(a)};typeof document<"u"&&document.compatMode!=="CSS1Compat"&&(typeof console<"u"&&console.warn("Warning: KaTeX doesn't work in quirks mode. Make sure your website has a suitable doctype."),Rl=function(){throw new pe("KaTeX doesn't work in quirks mode.")});var qm=function(t,n){var r=Nu(t,n).toMarkup();return r},Fm=function(t,n){var r=new _l(n);return Fl(t,r)},Rm=function(t,n,r){if(r.throwOnError||!(t instanceof pe))throw t;var a=de(["katex-error"],[new Kt(n)]);return a.setAttribute("title",t.toString()),a.setAttribute("style","color:"+r.errorColor),a},Nu=function(t,n){var r=new _l(n);try{var a=Fl(t,r);return l$(a,t,r)}catch(i){return Rm(i,t,r)}},Lm=function(t,n){var r=new _l(n);try{var a=Fl(t,r);return c$(a,t,r)}catch(i){return Rm(i,t,r)}},Im="0.16.47",Pm={Span:Da,Anchor:yu,SymbolNode:Kt,SvgNode:ar,PathNode:Mr,LineNode:No},Ll={version:Im,render:Rl,renderToString:qm,ParseError:pe,SETTINGS_SCHEMA:Hs,__parse:Fm,__renderToDomTree:Nu,__renderToHTMLTree:Lm,__setFontMetrics:V3,__defineSymbol:b,__defineFunction:Se,__defineMacro:D,__domTree:Pm};const Mx=Object.freeze(Object.defineProperty({__proto__:null,ParseError:pe,SETTINGS_SCHEMA:Hs,__defineFunction:Se,__defineMacro:D,__defineSymbol:b,__domTree:Pm,__parse:Fm,__renderToDomTree:Nu,__renderToHTMLTree:Lm,__setFontMetrics:V3,default:Ll,get render(){return Rl},renderToString:qm,version:Im},Symbol.toStringTag,{value:"Module"}));var wh=!1,Sa={false:"push",true:"unshift",after:"push",before:"unshift"},Ks={isPermalinkSymbol:!0};function Xo(e,t,n,r){var a;if(!wh){var i="Using deprecated markdown-it-anchor permalink option, see https://github.com/valeriangalliat/markdown-it-anchor#permalinks";typeof process=="object"&&process&&process.emitWarning?process.emitWarning(i):console.warn(i),wh=!0}var l=[Object.assign(new n.Token("link_open","a",1),{attrs:[].concat(t.permalinkClass?[["class",t.permalinkClass]]:[],[["href",t.permalinkHref(e,n)]],Object.entries(t.permalinkAttrs(e,n)))}),Object.assign(new n.Token("html_block","",0),{content:t.permalinkSymbol,meta:Ks}),new n.Token("link_close","a",-1)];t.permalinkSpace&&n.tokens[r+1].children[Sa[t.permalinkBefore]](Object.assign(new n.Token("text","",0),{content:" "})),(a=n.tokens[r+1].children)[Sa[t.permalinkBefore]].apply(a,l)}function Om(e){return"#"+e}function Hm(e){return{}}var nx={class:"header-anchor",symbol:"#",renderHref:Om,renderAttrs:Hm};function Ei(e){function t(n){return n=Object.assign({},t.defaults,n),function(r,a,i,l){return e(r,n,a,i,l)}}return t.defaults=Object.assign({},nx),t.renderPermalinkImpl=e,t}function Il(e){var t=[],n=e.filter(function(r){if(r[0]!=="class")return!0;t.push(r[1])});return t.length>0&&n.unshift(["class",t.join(" ")]),n}var Bu=Ei(function(e,t,n,r,a){var i,l=[Object.assign(new r.Token("link_open","a",1),{attrs:Il([].concat(t.class?[["class",t.class]]:[],[["href",t.renderHref(e,r)]],t.ariaHidden?[["aria-hidden","true"]]:[],Object.entries(t.renderAttrs(e,r))))}),Object.assign(new r.Token("html_inline","",0),{content:t.symbol,meta:Ks}),new r.Token("link_close","a",-1)];if(t.space){var c=typeof t.space=="string"?t.space:" ";r.tokens[a+1].children[Sa[t.placement]](Object.assign(new r.Token(typeof t.space=="string"?"html_inline":"text","",0),{content:c}))}(i=r.tokens[a+1].children)[Sa[t.placement]].apply(i,l)});Object.assign(Bu.defaults,{space:!0,placement:"after",ariaHidden:!1});var Vr=Ei(Bu.renderPermalinkImpl);Vr.defaults=Object.assign({},Bu.defaults,{ariaHidden:!0});var jm=Ei(function(e,t,n,r,a){var i=[Object.assign(new r.Token("link_open","a",1),{attrs:Il([].concat(t.class?[["class",t.class]]:[],[["href",t.renderHref(e,r)]],Object.entries(t.renderAttrs(e,r))))})].concat(t.safariReaderFix?[new r.Token("span_open","span",1)]:[],r.tokens[a+1].children,t.safariReaderFix?[new r.Token("span_close","span",-1)]:[],[new r.Token("link_close","a",-1)]);r.tokens[a+1].children=i});Object.assign(jm.defaults,{safariReaderFix:!1});var kh=Ei(function(e,t,n,r,a){var i;if(!["visually-hidden","aria-label","aria-describedby","aria-labelledby"].includes(t.style))throw new Error("`permalink.linkAfterHeader` called with unknown style option `"+t.style+"`");if(!["aria-describedby","aria-labelledby"].includes(t.style)&&!t.assistiveText)throw new Error("`permalink.linkAfterHeader` called without the `assistiveText` option in `"+t.style+"` style");if(t.style==="visually-hidden"&&!t.visuallyHiddenClass)throw new Error("`permalink.linkAfterHeader` called without the `visuallyHiddenClass` option in `visually-hidden` style");var l=r.tokens[a+1].children.filter(function($){return $.type==="text"||$.type==="code_inline"}).reduce(function($,_){return $+_.content},""),c=[],h=[];if(t.class&&h.push(["class",t.class]),h.push(["href",t.renderHref(e,r)]),h.push.apply(h,Object.entries(t.renderAttrs(e,r))),t.style==="visually-hidden"){if(c.push(Object.assign(new r.Token("span_open","span",1),{attrs:[["class",t.visuallyHiddenClass]]}),Object.assign(new r.Token("text","",0),{content:t.assistiveText(l)}),new r.Token("span_close","span",-1)),t.space){var m=typeof t.space=="string"?t.space:" ";c[Sa[t.placement]](Object.assign(new r.Token(typeof t.space=="string"?"html_inline":"text","",0),{content:m}))}c[Sa[t.placement]](Object.assign(new r.Token("span_open","span",1),{attrs:[["aria-hidden","true"]]}),Object.assign(new r.Token("html_inline","",0),{content:t.symbol,meta:Ks}),new r.Token("span_close","span",-1))}else c.push(Object.assign(new r.Token("html_inline","",0),{content:t.symbol,meta:Ks}));t.style==="aria-label"?h.push(["aria-label",t.assistiveText(l)]):["aria-describedby","aria-labelledby"].includes(t.style)&&h.push([t.style,e]);var p=[Object.assign(new r.Token("link_open","a",1),{attrs:Il(h)})].concat(c,[new r.Token("link_close","a",-1)]);(i=r.tokens).splice.apply(i,[a+3,0].concat(p)),t.wrapper&&(r.tokens.splice(a,0,Object.assign(new r.Token("html_block","",0),{content:t.wrapper[0]+`
`})),r.tokens.splice(a+3+p.length+1,0,Object.assign(new r.Token("html_block","",0),{content:t.wrapper[1]+`
`})))});function Sh(e,t,n,r){var a=e,i=r;if(n&&Object.prototype.hasOwnProperty.call(t,a))throw new Error("User defined `id` attribute `"+e+"` is not unique. Please fix it in your Markdown to continue.");for(;Object.prototype.hasOwnProperty.call(t,a);)a=e+"-"+i,i+=1;return t[a]=!0,a}function fa(e,t){t=Object.assign({},fa.defaults,t),e.core.ruler.push("anchor",function(n){for(var r,a={},i=n.tokens,l=Array.isArray(t.level)?(r=t.level,function($){return r.includes($)}):(function($){return function(_){return _>=$}})(t.level),c=0;c<i.length;c++){var h=i[c];if(h.type==="heading_open"&&l(Number(h.tag.substr(1)))){var m=t.getTokensText(i[c+1].children),p=h.attrGet("id");p=p==null?Sh(p=t.slugifyWithState?t.slugifyWithState(m,n):t.slugify(m),a,!1,t.uniqueSlugStartIndex):Sh(p,a,!0,t.uniqueSlugStartIndex),h.attrSet("id",p),t.tabIndex!==!1&&h.attrSet("tabindex",""+t.tabIndex),typeof t.permalink=="function"?t.permalink(p,t,n,c):(t.permalink||t.renderPermalink&&t.renderPermalink!==Xo)&&t.renderPermalink(p,t,n,c),c=i.indexOf(h),t.callback&&t.callback(h,{slug:p,title:m})}}})}Object.assign(kh.defaults,{style:"visually-hidden",space:!0,placement:"after",wrapper:null}),fa.permalink={__proto__:null,legacy:Xo,renderHref:Om,renderAttrs:Hm,makePermalink:Ei,linkInsideHeader:Bu,ariaHidden:Vr,headerLink:jm,linkAfterHeader:kh},fa.defaults={level:1,slugify:function(e){return encodeURIComponent(String(e).trim().toLowerCase().replace(/\s+/g,"-"))},uniqueSlugStartIndex:1,tabIndex:"-1",getTokensText:function(e){return e.filter(function(t){return["text","code_inline"].includes(t.type)}).map(function(t){return t.content}).join("")},permalink:!1,renderPermalink:Xo,permalinkClass:Vr.defaults.class,permalinkSpace:Vr.defaults.space,permalinkSymbol:"¶",permalinkBefore:Vr.defaults.placement==="before",permalinkHref:Vr.defaults.renderHref,permalinkAttrs:Vr.defaults.renderAttrs},fa.default=fa;function Gm(e){return String(e).trim().toLowerCase().replace(/<[^>]+>/g,"").replace(/[^\w\u4e00-\u9fff]+/g,"-").replace(/^-+|-+$/g,"")||"section"}const mn=new sn({html:!0,linkify:!0,typographer:!1,breaks:!1});mn.use(cg,{engine:Ll,delimiters:"dollars",katexOptions:{throwOnError:!1,strict:"ignore",output:"html",macros:{"\\R":"\\mathbb{R}","\\argmax":"\\operatorname*{arg\\,max}","\\argmin":"\\operatorname*{arg\\,min}"}}});mn.use(fa,{slugify:Gm});mn.block.ruler.before("fence","katex_block",(e,t,n,r)=>{const a=e.bMarks[t]+e.tShift[t],i=e.eMarks[t];if(!/^\$\$\s*$/.test(e.src.slice(a,i)))return!1;if(r)return!0;let l=t+1;const c=[];for(;l<n;){const p=e.bMarks[l]+e.tShift[l],$=e.eMarks[l],_=e.src.slice(p,$);if(/^\$\$\s*$/.test(_))break;c.push(_),l++}if(l>=n)return!1;const h=Ll.renderToString(c.join(`
`),{displayMode:!0,throwOnError:!1,strict:"ignore",output:"html"}),m=e.push("html_block","",0);return m.content=`<div class="math-block">${h}</div>
`,m.map=[t,l+1],e.line=l+1,!0},{alt:["paragraph","reference","blockquote","list"]});const Ah=mn.renderer.rules.fence;mn.renderer.rules.fence=(e,t,n,r,a)=>{const i=e[t];return i.info.trim().toLowerCase()==="mermaid"?'<div class="mermaid-block" data-src="'+encodeURIComponent(i.content)+'"><div class="mermaid-loading">正在绘制图表…</div></div>':Ah?Ah(e,t,n,r,a):a.renderToken(e,t,n)};const Th=mn.renderer.rules.link_open;mn.renderer.rules.link_open=(e,t,n,r,a)=>{const i=e[t];let c=i.attrIndex("href")>=0?i.attrGet("href"):"";if(/^images\//.test(c))c=l3+c;else if(/^https?:\/\//i.test(c))i.attrSet("target","_blank"),i.attrSet("rel","noopener noreferrer");else{const h=decodeURIComponent(c);if(/\.md(?:#|$)/.test(h)){const[m,p]=h.replace(/^\.\//,"").split("#"),$=m.replace(/\.md$/,"");($==="README"||ml[$])&&(c=($==="README"?"#/":`#/ch/${$}`)+(p?`#${Gm(p)}`:""),i.attrSet("class","internal-link"))}}return i.attrSet("href",c),Th?Th(e,t,n,r,a):a.renderToken(e,t,n)};mn.renderer.rules.image=(e,t,n,r,a)=>{const i=e[t],l=i.attrGet("src")||"";return/^images\//.test(l)&&i.attrSet("src",l3+l),i.attrSet("loading","lazy"),a.renderToken(e,t,n)};const rx=/^["“"'‘「『（(《〈{\[]/;function ax(e){return String(e||"").split(/(```[\s\S]*?```)/g).map((t,n)=>n%2?t:t.replace(/\*\*([^*\n]{1,120}?)\*\*/g,(r,a)=>rx.test(a)?`<strong>${a}</strong>`:r)).join("")}function ix(e){const t=mn.parse(ax(e),{}),n=[];for(let r=0;r<t.length-1;r++){const a=t[r];a.type==="heading_open"&&(a.tag==="h2"||a.tag==="h3")&&n.push({level:Number(a.tag[1]),id:a.attrGet("id")||"",text:(t[r+1]?.content||"").replace(/[*_`$]/g,"").replace(/\s+/g," ").trim()})}return{html:mn.renderer.render(t,mn.options,{}),toc:n}}const sx={key:0,class:"chapter"},ux={class:"chapter-hero"},ox={class:"chapter-hero__tag"},lx={class:"chip chip--accent"},cx={class:"chip"},hx={key:0,class:"chip"},fx={key:1,class:"chip"},mx={class:"chapter-hero__title"},dx={class:"chapter-hero__sub"},px={class:"chapter-pager","aria-label":"上一章 / 下一章"},bx={class:"pager-card__title"},gx={key:1,class:"pager-card pager-card--empty"},$x={class:"pager-card__title"},Ch={__name:"ChapterView",setup(e){const t=o3(),n=u3(),r=nt(()=>Sr.value==="dark"),a=nt(()=>{const C=c3(t.meta.id||t.params.id);return C==="README"?du:ml[C]});kr(a,C=>{C||n.replace("/")});const i=nt(()=>{const C=(a.value?.content||"").replace(/^#\s+.*\r?\n/,"");return ix(C)}),l=nt(()=>{const C=a.value?.content||"";return{chars:C.replace(/\s/g,"").length,figures:(C.match(/!\[/g)||[]).length,formulas:(C.match(/\$\$/g)||[]).length/2}}),c=nt(()=>a.value?J8(a.value.id):null),h=nt(()=>a.value?Z8(a.value.id):null),m=C=>String(C).padStart(2,"0"),p=C=>C==="README"?"/":`/ch/${C}`;let $=null;function _(){$?.disconnect(),$=new IntersectionObserver(C=>{const F=C.filter(H=>H.isIntersecting).sort((H,G)=>H.boundingClientRect.top-G.boundingClientRect.top);F[0]&&(it.activeHeading=F[0].target.id)},{rootMargin:"-80px 0px -70% 0px",threshold:0}),document.querySelectorAll(".markdown-body h2[id], .markdown-body h3[id]").forEach(C=>$.observe(C))}function A(){a.value&&(document.title=`${a.value.title} · 机器学习教程`)}return kr(()=>[a.value?.id,i.value.html],()=>{Q8(i.value.toc),A(),ai(_)},{immediate:!0}),Si(()=>{A(),ai(_)}),uu(()=>$?.disconnect()),(C,F)=>{const H=xo("RouterLink");return a.value?(F0(),ct("article",sx,[qe("header",ux,[qe("div",ox,[qe("span",lx,Pt(a.value.id==="README"?"导览":`第 ${m(a.value.num)} 章`),1),qe("span",cx,Pt(l.value.chars)+" 字",1),l.value.figures?(F0(),ct("span",hx,Pt(l.value.figures)+" 张配图",1)):tr("",!0),l.value.formulas?(F0(),ct("span",fx,Pt(l.value.formulas)+" 组公式",1)):tr("",!0)]),qe("h1",mx,Pt(a.value.title),1),qe("p",dx,Pt(a.value.id==="README"?"先看清地图，再决定从哪一章开始。":a.value.excerpt),1),F[0]||(F[0]=qe("div",{class:"chapter-hero__rule"},null,-1))]),ut(xp,{html:i.value.html,dark:r.value},null,8,["html","dark"]),qe("nav",px,[c.value?(F0(),li(H,{key:0,to:p(c.value.id),class:"pager-card pager-card--prev"},{default:yr(()=>[F[1]||(F[1]=qe("span",{class:"pager-card__label"},"← 上一章",-1)),qe("span",bx,Pt(c.value.title),1)]),_:1},8,["to"])):(F0(),ct("div",gx)),h.value?(F0(),li(H,{key:2,to:p(h.value.id),class:"pager-card pager-card--next"},{default:yr(()=>[F[2]||(F[2]=qe("span",{class:"pager-card__label"},"下一章 →",-1)),qe("span",$x,Pt(h.value.title),1)]),_:1},8,["to"])):tr("",!0)])])):tr("",!0)}}},xx=U8({history:A8(),routes:[{path:"/",name:"overview",component:Ch,meta:{id:"README"}},{path:"/ch/:id",name:"chapter",component:Ch},{path:"/:pathMatch(.*)*",redirect:"/"}],scrollBehavior(e,t,n){return e.hash?{el:e.hash,top:76,behavior:"smooth"}:n||{top:0}}});I7(dp).use(xx).mount("#app");export{gp as _,ig as g,Mx as k};
