(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var l={xmlns:`http://www.w3.org/2000/svg`,width:24,height:24,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,"stroke-width":2,"stroke-linecap":`round`,"stroke-linejoin":`round`},u=([e,t,n])=>{let r=document.createElementNS(`http://www.w3.org/2000/svg`,e);return Object.keys(t).forEach(e=>{t[e]!=null&&r.setAttribute(e,String(t[e]))}),n?.length&&n.forEach(e=>{let t=u(e);r.appendChild(t)}),r},d=(e,t={})=>u([`svg`,{...l,...t},e]),f=(...e)=>{let t=new Set;for(let n of e)if(typeof n==`string`)for(let e of n.split(/\s+/))e&&t.add(e);return[...t].join(` `)},i=e=>{if(typeof e!=`object`||!e)return!1;for(let t in e)if(Object.prototype.hasOwnProperty.call(e,t)&&(t.startsWith(`aria-`)||t===`role`||t===`title`)&&e[t]!=null)return!0;return!1},a=e=>{let t=``,n=!1;for(let r of e)r===`-`||r===`_`||r<=` `?n=t.length>0:(t.length===0?t+=r.toLowerCase():t+=n?r.toUpperCase():r,n=!1);return t},o=e=>{let t=a(e);return t.charAt(0).toUpperCase()+t.slice(1)},s=e=>typeof e==`string`?e.split(` `).filter(Boolean):!e||!e.class?[]:e.class&&typeof e.class==`string`?e.class.split(` `).filter(Boolean):e.class&&Array.isArray(e.class)?e.class.filter(Boolean):[],c=(e,{nameAttr:t,icons:n,attrs:r})=>{let a=e.getAttribute(t);if(a==null)return;let c=n[o(a)];if(!c)return console.warn(`${e.outerHTML} icon name was not found in the provided icons object.`);let u=(e=>Array.from(e.attributes).reduce((e,t)=>(e[t.name]=t.value,e),{}))(e),p=i(u)||i(r)?{}:{"aria-hidden":`true`},m={...l,"data-lucide":a,...p,...r,...u},h=s(u),g=s(r),_=f(`lucide`,`lucide-${a}`,...h,...g);_&&Object.assign(m,{class:_});let v=d(c,m);return e.parentNode?.replaceChild(v,e)},e=[[`path`,{d:`M12 5v14`}],[`path`,{d:`m19 12-7 7-7-7`}]],t=[[`path`,{d:`M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z`}],[`path`,{d:`m3.3 7 8.7 5 8.7-5`}],[`path`,{d:`M12 22V12`}]],n=[[`path`,{d:`m15 18-6-6 6-6`}]],r=[[`path`,{d:`m9 18 6-6-6-6`}]],p=[[`path`,{d:`M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z`}],[`path`,{d:`M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12`}],[`path`,{d:`M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17`}]],m=[[`path`,{d:`M8 3H5a2 2 0 0 0-2 2v3`}],[`path`,{d:`M21 8V5a2 2 0 0 0-2-2h-3`}],[`path`,{d:`M3 16v3a2 2 0 0 0 2 2h3`}],[`path`,{d:`M16 21h3a2 2 0 0 0 2-2v-3`}]],h=[[`path`,{d:`M8 3v3a2 2 0 0 1-2 2H3`}],[`path`,{d:`M21 8h-3a2 2 0 0 1-2-2V3`}],[`path`,{d:`M3 16h3a2 2 0 0 1 2 2v3`}],[`path`,{d:`M16 21v-3a2 2 0 0 1 2-2h3`}]],g=[[`path`,{d:`M5 12h14`}]],_=[[`rect`,{x:`14`,y:`3`,width:`5`,height:`18`,rx:`1`}],[`rect`,{x:`5`,y:`3`,width:`5`,height:`18`,rx:`1`}]],v=[[`path`,{d:`M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z`}]],y=[[`path`,{d:`M5 12h14`}],[`path`,{d:`M12 5v14`}]],b=[[`path`,{d:`m17 2 4 4-4 4`}],[`path`,{d:`M3 11v-1a4 4 0 0 1 4-4h14`}],[`path`,{d:`m7 22-4-4 4-4`}],[`path`,{d:`M21 13v1a4 4 0 0 1-4 4H3`}],[`path`,{d:`M11 10h1v4`}]],x=[[`path`,{d:`M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8`}],[`path`,{d:`M3 3v5h5`}]],S=[[`path`,{d:`M16 10a4 4 0 0 1-8 0`}],[`path`,{d:`M3.103 6.034h17.794`}],[`path`,{d:`M3.4 5.467a2 2 0 0 0-.4 1.2V20a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6.667a2 2 0 0 0-.4-1.2l-2-2.667A2 2 0 0 0 17 2H7a2 2 0 0 0-1.6.8z`}]],C=({icons:e={},nameAttr:t=`data-lucide`,attrs:n={},root:r=document,inTemplates:i}={})=>{if(!Object.values(e).length)throw Error(`Please provide an icons object.
If you want to use all the icons you can import it like:
 \`import { createIcons, icons } from 'lucide';
lucide.createIcons({icons});\``);if(r===void 0)throw Error("`createIcons()` only works in a browser environment.");if(Array.from(r.querySelectorAll(`[${t}]`)).forEach(r=>c(r,{nameAttr:t,icons:e,attrs:n})),i&&Array.from(r.querySelectorAll(`template`)).forEach(r=>C({icons:e,nameAttr:t,attrs:n,root:r.content,inTemplates:i})),t===`data-lucide`){let t=r.querySelectorAll(`[icon-name]`);t.length>0&&(console.warn(`[Lucide] Some icons were found with the now deprecated icon-name attribute. These will still be replaced for backwards compatibility, but will no longer be supported in v1.0 and you should switch to data-lucide`),Array.from(t).forEach(t=>c(t,{nameAttr:`icon-name`,icons:e,attrs:n})))}},w=1e3,T=1001,E=1002,D=1003,O=1004,k=1005,A=1006,j=1007,M=1008,N=1009,ee=1010,te=1011,ne=1012,re=1013,ie=1014,P=1015,F=1016,ae=1017,oe=1018,se=1020,ce=35902,le=35899,ue=1021,de=1022,fe=1023,pe=1026,me=1027,he=1028,ge=1029,_e=1030,et=1031,tt=1033,nt=33776,rt=33777,it=33778,at=33779,ot=35840,st=35841,ct=35842,lt=35843,ut=36196,dt=37492,ft=37496,pt=37488,mt=37489,ht=37490,gt=37491,_t=37808,en=37809,I=37810,tn=37811,nn=37812,rn=37813,L=37814,an=37815,R=37816,z=37817,on=37818,sn=37819,cn=37820,ln=37821,un=36492,dn=36494,fn=36495,pn=36283,mn=36284,hn=36285,gn=36286,_n=2300,er=2301,tr=2302,nr=2303,rr=2400,ir=2401,ar=2402,or=3200,sr=`srgb`,cr=`srgb-linear`,lr=`linear`,ur=`srgb`,dr=7680,fr=35044,pr=2e3;function mr(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}var hr={};function gr(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function _r(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function B(...e){e=_r(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function V(...e){e=_r(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function ei(...e){let t=e.join(` `);t in hr||(hr[t]=!0,B(...e))}var ti={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},ni=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},ri=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),ii=1234567,ai=Math.PI/180,oi=180/Math.PI;function si(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(ri[e&255]+ri[e>>8&255]+ri[e>>16&255]+ri[e>>24&255]+`-`+ri[t&255]+ri[t>>8&255]+`-`+ri[t>>16&15|64]+ri[t>>24&255]+`-`+ri[n&63|128]+ri[n>>8&255]+`-`+ri[n>>16&255]+ri[n>>24&255]+ri[r&255]+ri[r>>8&255]+ri[r>>16&255]+ri[r>>24&255]).toLowerCase()}function H(e,t,n){return Math.max(t,Math.min(n,e))}function ci(e,t){return(e%t+t)%t}function li(e,t,n){return(1-n)*e+n*t}function ui(e){return 2**Math.floor(Math.log2(e))}function di(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function fi(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=di(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function pi(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=di(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var mi={DEG2RAD:ai,RAD2DEG:oi,generateUUID:si,clamp:H,euclideanModulo:ci,mapLinear:function(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)},inverseLerp:function(e,t,n){return e===t?0:(n-e)/(t-e)},lerp:li,damp:function(e,t,n,r){return li(e,t,1-Math.exp(-n*r))},pingpong:function(e,t=1){return t-Math.abs(ci(e,t*2)-t)},smoothstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*(3-2*e)},smootherstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*e*(e*(e*6-15)+10)},randInt:function(e,t){return e+Math.floor(Math.random()*(t-e+1))},randFloat:function(e,t){return e+Math.random()*(t-e)},randFloatSpread:function(e){return e*(.5-Math.random())},seededRandom:function(e){e!==void 0&&(ii=e);let t=ii+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),(((t^=t+Math.imul(t^t>>>7,t|61))^t>>>14)>>>0)/4294967296},degToRad:function(e){return e*ai},radToDeg:function(e){return e*oi},isPowerOfTwo:function(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e},ceilPowerOfTwo:function(e){return 2**Math.ceil(Math.log2(e))},floorPowerOfTwo:ui,setQuaternionFromProperEuler:function(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:B(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}},normalize:pi,denormalize:fi},U=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=H(this.x,e.x,t.x),this.y=H(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=H(this.x,e,t),this.y=H(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(H(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(H(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},hi=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:B(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0):(this._x=0,this._y=-e.z,this._z=e.y)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x),this._w=n,this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(H(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},W=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(_i.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(_i.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=H(this.x,e.x,t.x),this.y=H(this.y,e.y,t.y),this.z=H(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=H(this.x,e,t),this.y=H(this.y,e,t),this.z=H(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(H(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return gi.copy(this).projectOnVector(e),this.sub(gi)}reflect(e){return this.sub(gi.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(H(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},gi=new W,_i=new hi,G=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return ei(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(ea.makeScale(e,t)),this}rotate(e){return ei(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(ea.makeRotation(-e)),this}translate(e,t){return ei(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(ea.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ea=new G,ta=new G().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),na=new G().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),K=function(){let e={enabled:!0,workingColorSpace:cr,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=ra(e.r),e.g=ra(e.g),e.b=ra(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=ia(e.r),e.g=ia(e.g),e.b=ia(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?lr:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[cr]:{primaries:t,whitePoint:r,transfer:lr,toXYZ:ta,fromXYZ:na,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:sr},outputColorSpaceConfig:{drawingBufferColorSpace:sr}},[sr]:{primaries:t,whitePoint:r,transfer:ur,toXYZ:ta,fromXYZ:na,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:sr}}}),e}();function ra(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function ia(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var aa,oa=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{aa===void 0&&(aa=mr(`canvas`)),aa.width=e.width,aa.height=e.height;let t=aa.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=aa}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=mr(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=ra(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(ra(t[e]/255)*255):t[e]=ra(t[e]);return{data:t,width:e.width,height:e.height}}return B(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},sa=0,ca=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:sa++}),this.uuid=si(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(la(r[t].image)):e.push(la(r[t]))}else e=la(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function la(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?oa.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(B(`Texture: Unable to serialize Texture.`),{})}var ua=0,da=new W,fa=class e extends ni{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=T,i=T,a=A,o=M,s=fe,c=N,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ua++}),this.uuid=si(),this.name=``,this.source=new ca(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new U(0,0),this.repeat=new U(1,1),this.center=new U(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new G,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(da).x}get height(){return this.source.getSize(da).y}get depth(){return this.source.getSize(da).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){B(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?B(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case w:e.x-=Math.floor(e.x);break;case T:e.x=e.x<0?0:1;break;case E:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case w:e.y-=Math.floor(e.y);break;case T:e.y=e.y<0?0:1;break;case E:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};fa.DEFAULT_IMAGE=null,fa.DEFAULT_MAPPING=300,fa.DEFAULT_ANISOTROPY=1;var pa=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=H(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=e.elements,o=a[0],s=a[4],c=a[8],l=a[1],u=a[5],d=a[9],f=a[2],p=a[6],m=a[10];if(Math.abs(s-l)<.01&&Math.abs(c-f)<.01&&Math.abs(d-p)<.01){if(Math.abs(s+l)<.1&&Math.abs(c+f)<.1&&Math.abs(d+p)<.1&&Math.abs(o+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let e=(o+1)/2,a=(u+1)/2,h=(m+1)/2,g=(s+l)/4,_=(c+f)/4,v=(d+p)/4;return e>a&&e>h?e<.01?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=g/n,i=_/n):a>h?a<.01?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(a),n=g/r,i=v/r):h<.01?(r=n=.707106781,i=0):(i=Math.sqrt(h),n=_/i,r=v/i),this.set(n,r,i,t),this}let h=Math.sqrt((p-d)*(p-d)+(c-f)*(c-f)+(l-s)*(l-s));return Math.abs(h)<.001&&(h=1),this.x=(p-d)/h,this.y=(c-f)/h,this.z=(l-s)/h,this.w=Math.acos((o+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=H(this.x,e.x,t.x),this.y=H(this.y,e.y,t.y),this.z=H(this.z,e.z,t.z),this.w=H(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=H(this.x,e,t),this.y=H(this.y,e,t),this.z=H(this.z,e,t),this.w=H(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(H(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ma=class extends ni{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:A,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new pa(0,0,e,t),this.scissorTest=!1,this.viewport=new pa(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new fa({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:A,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new ca(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},ha=class extends ma{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ga=class extends fa{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=D,this.minFilter=D,this.wrapR=T,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},_a=class extends fa{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=D,this.minFilter=D,this.wrapR=T,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},q=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1)):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2)),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/eo.setFromMatrixColumn(e,0).length(),i=1/eo.setFromMatrixColumn(e,1).length(),a=1/eo.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(no,e,ro)}lookAt(e,t,n){let r=this.elements;return oo.subVectors(e,t),oo.lengthSq()===0&&(oo.z=1),oo.normalize(),io.crossVectors(n,oo),io.lengthSq()===0&&(Math.abs(n.z)===1?oo.x+=1e-4:oo.z+=1e-4,oo.normalize(),io.crossVectors(n,oo)),io.normalize(),ao.crossVectors(oo,io),r[0]=io.x,r[4]=ao.x,r[8]=oo.x,r[1]=io.y,r[5]=ao.y,r[9]=oo.y,r[2]=io.z,r[6]=ao.z,r[10]=oo.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],M=r[14],N=r[3],ee=r[7],te=r[11],ne=r[15];return i[0]=a*x+o*T+s*k+c*N,i[4]=a*S+o*E+s*A+c*ee,i[8]=a*C+o*D+s*j+c*te,i[12]=a*w+o*O+s*M+c*ne,i[1]=l*x+u*T+d*k+f*N,i[5]=l*S+u*E+d*A+f*ee,i[9]=l*C+u*D+d*j+f*te,i[13]=l*w+u*O+d*M+f*ne,i[2]=p*x+m*T+h*k+g*N,i[6]=p*S+m*E+h*A+g*ee,i[10]=p*C+m*D+h*j+g*te,i[14]=p*w+m*O+h*M+g*ne,i[3]=_*x+v*T+y*k+b*N,i[7]=_*S+v*E+y*A+b*ee,i[11]=_*C+v*D+y*j+b*te,i[15]=_*w+v*O+y*M+b*ne,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=eo.set(r[0],r[1],r[2]).length(),o=eo.set(r[4],r[5],r[6]).length(),s=eo.set(r[8],r[9],r[10]).length();i<0&&(a=-a),to.copy(this);let c=1/a,l=1/o,u=1/s;return to.elements[0]*=c,to.elements[1]*=c,to.elements[2]*=c,to.elements[4]*=l,to.elements[5]*=l,to.elements[6]*=l,to.elements[8]*=u,to.elements[9]*=u,to.elements[10]*=u,t.setFromRotationMatrix(to),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=pr,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=pr,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},eo=new W,to=new q,no=new W(0,0,0),ro=new W(1,1,1),io=new W,ao=new W,oo=new W,so=new q,co=new hi,lo=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(H(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-H(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(H(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-H(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(H(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-H(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:B(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return so.makeRotationFromQuaternion(e),this.setFromRotationMatrix(so,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return co.setFromEuler(this),this.setFromQuaternion(co,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};lo.DEFAULT_ORDER=`XYZ`;var uo=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},fo=0,po=new W,mo=new hi,ho=new q,go=new W,_o=new W,es=new W,ts=new hi,ns=new W(1,0,0),rs=new W(0,1,0),is=new W(0,0,1),as={type:`added`},os={type:`removed`},ss={type:`childadded`,child:null},cs={type:`childremoved`,child:null},ls=!0,us=!0,ds=class e extends ni{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:fo++}),this.uuid=si(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new W,n=new lo,r=new hi,i=new W(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new q},normalMatrix:{value:new G}}),this.matrix=new q,this.matrixWorld=new q,this.matrixAutoUpdate=ls,this.matrixWorldAutoUpdate=us,this.matrixWorldNeedsUpdate=!1,this.layers=new uo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return mo.setFromAxisAngle(e,t),this.quaternion.multiply(mo),this}rotateOnWorldAxis(e,t){return mo.setFromAxisAngle(e,t),this.quaternion.premultiply(mo),this}rotateX(e){return this.rotateOnAxis(ns,e)}rotateY(e){return this.rotateOnAxis(rs,e)}rotateZ(e){return this.rotateOnAxis(is,e)}translateOnAxis(e,t){return po.copy(e).applyQuaternion(this.quaternion),this.position.add(po.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ns,e)}translateY(e){return this.translateOnAxis(rs,e)}translateZ(e){return this.translateOnAxis(is,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ho.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?go.copy(e):go.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),_o.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ho.lookAt(_o,go,this.up):ho.lookAt(go,_o,this.up),this.quaternion.setFromRotationMatrix(ho),r&&(ho.extractRotation(r.matrixWorld),mo.setFromRotationMatrix(ho),this.quaternion.premultiply(mo.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?V(`Object3D.add: object can't be added as a child of itself.`,e):e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(as),ss.child=e,this.dispatchEvent(ss),ss.child=null):V(`Object3D.add: object not an instance of THREE.Object3D.`,e),this}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(os),cs.child=e,this.dispatchEvent(cs),cs.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ho.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ho.multiply(e.parent.matrixWorld)),e.applyMatrix4(ho),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(as),ss.child=e,this.dispatchEvent(ss),ss.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_o,e,es),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_o,ts,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ei(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),ls}static set DEFAULT_MATRIX_AUTO_UPDATE(e){ei(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),ls=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ei(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),us}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){ei(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),us=e}};ds.DEFAULT_UP=new W(0,1,0);var fs=class extends ds{constructor(){super(),this.isGroup=!0,this.type=`Group`}},ps={type:`move`},ms=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new fs,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new fs,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new fs,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ps)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new fs;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},hs={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},gs={h:0,s:0,l:0},_s={h:0,s:0,l:0};function ec(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var J=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){return t===void 0&&n===void 0?e&&e.isColor?this.copy(e):typeof e==`number`?this.setHex(e):typeof e==`string`&&this.setStyle(e):this.setRGB(e,t,n),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=sr){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,K.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=K.workingColorSpace){return this.r=e,this.g=t,this.b=n,K.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=K.workingColorSpace){if(e=ci(e,1),t=H(t,0,1),n=H(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=ec(i,r,e+1/3),this.g=ec(i,r,e),this.b=ec(i,r,e-1/3)}return K.colorSpaceToWorking(this,r),this}setStyle(e,t=sr){function n(t){t!==void 0&&parseFloat(t)<1&&B(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:B(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);B(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=sr){let n=hs[e.toLowerCase()];return n===void 0?B(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ra(e.r),this.g=ra(e.g),this.b=ra(e.b),this}copyLinearToSRGB(e){return this.r=ia(e.r),this.g=ia(e.g),this.b=ia(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=sr){return K.workingToColorSpace(tc.copy(this),e),Math.round(H(tc.r*255,0,255))*65536+Math.round(H(tc.g*255,0,255))*256+Math.round(H(tc.b*255,0,255))}getHexString(e=sr){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=K.workingColorSpace){K.workingToColorSpace(tc.copy(this),t);let n=tc.r,r=tc.g,i=tc.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=K.workingColorSpace){return K.workingToColorSpace(tc.copy(this),t),e.r=tc.r,e.g=tc.g,e.b=tc.b,e}getStyle(e=sr){K.workingToColorSpace(tc.copy(this),e);let t=tc.r,n=tc.g,r=tc.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(gs),this.setHSL(gs.h+e,gs.s+t,gs.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(gs),e.getHSL(_s),gs.s===0&&(gs.h=_s.h),_s.s===0&&(_s.h=gs.h);let n=li(gs.h,_s.h,t),r=li(gs.s,_s.s,t),i=li(gs.l,_s.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},tc=new J;J.NAMES=hs;var nc=class extends ds{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new lo,this.environmentIntensity=1,this.environmentRotation=new lo,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},rc=new W,ic=new W,ac=new W,oc=new W,sc=new W,cc=new W,lc=new W,uc=new W,dc=new W,fc=new W,pc=new pa,mc=new pa,hc=new pa,gc=class e{constructor(e=new W,t=new W,n=new W){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),rc.subVectors(e,t),r.cross(rc);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){rc.subVectors(r,t),ic.subVectors(n,t),ac.subVectors(e,t);let a=rc.dot(rc),o=rc.dot(ic),s=rc.dot(ac),c=ic.dot(ic),l=ic.dot(ac),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,oc)!==null&&oc.x>=0&&oc.y>=0&&oc.x+oc.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,oc)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,oc.x),s.addScaledVector(a,oc.y),s.addScaledVector(o,oc.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return pc.setScalar(0),mc.setScalar(0),hc.setScalar(0),pc.fromBufferAttribute(e,t),mc.fromBufferAttribute(e,n),hc.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(pc,i.x),a.addScaledVector(mc,i.y),a.addScaledVector(hc,i.z),a}static isFrontFacing(e,t,n,r){return rc.subVectors(n,t),ic.subVectors(e,t),rc.cross(ic).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return rc.subVectors(this.c,this.b),ic.subVectors(this.a,this.b),rc.cross(ic).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;sc.subVectors(r,n),cc.subVectors(i,n),uc.subVectors(e,n);let s=sc.dot(uc),c=cc.dot(uc);if(s<=0&&c<=0)return t.copy(n);dc.subVectors(e,r);let l=sc.dot(dc),u=cc.dot(dc);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(sc,a);fc.subVectors(e,i);let f=sc.dot(fc),p=cc.dot(fc);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(cc,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return lc.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(lc,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(sc,a).addScaledVector(cc,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},_c=class{constructor(e=new W(1/0,1/0,1/0),t=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(tl.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(tl.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=tl.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,tl):tl.fromBufferAttribute(r,t),tl.applyMatrix4(e.matrixWorld),this.expandByPoint(tl);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),nl.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),nl.copy(e.boundingBox)),nl.applyMatrix4(e.matrixWorld),this.union(nl)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,tl),tl.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(ll),ul.subVectors(this.max,ll),rl.subVectors(e.a,ll),il.subVectors(e.b,ll),al.subVectors(e.c,ll),!ml(pl,rl,il,al,ul)))return!1;ol.subVectors(il,rl),sl.subVectors(al,il),cl.subVectors(rl,al);let t=[0,-ol.z,ol.y,0,-sl.z,sl.y,0,-cl.z,cl.y,ol.z,0,-ol.x,sl.z,0,-sl.x,cl.z,0,-cl.x,-ol.y,ol.x,0,-sl.y,sl.x,0,-cl.y,cl.x,0];return ml(t,rl,il,al,ul)?(dl.crossVectors(ol,sl),t=[dl.x,dl.y,dl.z],ml(t,rl,il,al,ul)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,tl).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(tl).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(el[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),el[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),el[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),el[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),el[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),el[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),el[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),el[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(el)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},el=[new W,new W,new W,new W,new W,new W,new W,new W],tl=new W,nl=new _c,rl=new W,il=new W,al=new W,ol=new W,sl=new W,cl=new W,ll=new W,ul=new W,dl=new W,fl=new W,pl=[1,0,0,0,1,0,0,0,1];function ml(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){fl.fromArray(e,a);let o=i.x*Math.abs(fl.x)+i.y*Math.abs(fl.y)+i.z*Math.abs(fl.z),s=t.dot(fl),c=n.dot(fl),l=r.dot(fl);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var hl=new W,gl=new U,_l=0,eu=class extends ni{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:_l++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=fr,this.updateRanges=[],this.gpuType=P,this.version=0,this._normalizationScale=e===void 0?void 0:di(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)gl.fromBufferAttribute(this,t),gl.applyMatrix3(e),this.setXY(t,gl.x,gl.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)hl.fromBufferAttribute(this,t),hl.applyMatrix3(e),this.setXYZ(t,hl.x,hl.y,hl.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)hl.fromBufferAttribute(this,t),hl.applyMatrix4(e),this.setXYZ(t,hl.x,hl.y,hl.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)hl.fromBufferAttribute(this,t),hl.applyNormalMatrix(e),this.setXYZ(t,hl.x,hl.y,hl.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)hl.fromBufferAttribute(this,t),hl.transformDirection(e),this.setXYZ(t,hl.x,hl.y,hl.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?fi(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?pi(e,this.array):Math.round(e*t)}},tu=class extends eu{constructor(e,t,n){super(new Uint16Array(e),t,n)}},nu=class extends eu{constructor(e,t,n){super(new Uint32Array(e),t,n)}},ru=class extends eu{constructor(e,t,n){super(new Float32Array(e),t,n)}},iu=new _c,au=new W,ou=new W,su=class{constructor(e=new W,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?iu.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?e.makeEmpty():(e.set(this.center,this.center),e.expandByScalar(this.radius)),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;au.subVectors(e,this.center);let t=au.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(au,n/e),this.radius+=n}return this}union(e){return e.isEmpty()||(this.isEmpty()?this.copy(e):this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ou.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(au.copy(e.center).add(ou)),this.expandByPoint(au.copy(e.center).sub(ou)))),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},cu=0,lu=new q,uu=new ds,du=new W,fu=new _c,pu=new _c,mu=new W,hu=new W,gu=new W,_u=class e extends ni{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:cu++}),this.uuid=si(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(function(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}(e)?nu:tu)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new G().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return lu.makeRotationFromQuaternion(e),this.applyMatrix4(lu),this}rotateX(e){return lu.makeRotationX(e),this.applyMatrix4(lu),this}rotateY(e){return lu.makeRotationY(e),this.applyMatrix4(lu),this}rotateZ(e){return lu.makeRotationZ(e),this.applyMatrix4(lu),this}translate(e,t,n){return lu.makeTranslation(e,t,n),this.applyMatrix4(lu),this}scale(e,t,n){return lu.makeScale(e,t,n),this.applyMatrix4(lu),this}lookAt(e){return uu.lookAt(e),uu.updateMatrix(),this.applyMatrix4(uu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(du).negate(),this.translate(du.x,du.y,du.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new ru(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&B(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new _c);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)V(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];fu.setFromBufferAttribute(n),this.morphTargetsRelative?(hu.addVectors(this.boundingBox.min,fu.min),gu.addVectors(this.boundingBox.max,fu.max),this.boundingBox.expandByPoint(hu),this.boundingBox.expandByPoint(gu)):(this.boundingBox.expandByPoint(fu.min),this.boundingBox.expandByPoint(fu.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&V(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new su);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)V(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new W,1/0);else if(e){let n=this.boundingSphere.center;if(fu.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];pu.setFromBufferAttribute(n),this.morphTargetsRelative?(hu.addVectors(fu.min,pu.min),gu.addVectors(fu.max,pu.max),fu.expandByPoint(hu),fu.expandByPoint(gu)):(fu.expandByPoint(pu.min),fu.expandByPoint(pu.max))}fu.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)mu.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(mu));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)mu.fromBufferAttribute(a,t),o&&(du.fromBufferAttribute(e,t),mu.add(du)),r=Math.max(r,n.distanceToSquared(mu))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&V(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){V(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new eu(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new W,s[e]=new W;let l=new W,u=new W,d=new W,f=new U,p=new U,m=new U,h=new W,g=new W;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new W,b=new W,x=new W,S=new W;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new eu(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new W,i=new W,a=new W,o=new W,s=new W,c=new W,l=new W,u=new W;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)mu.fromBufferAttribute(e,t),mu.normalize(),e.setXYZ(t,mu.x,mu.y,mu.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new eu(a,r,i)}if(this.index===null)return B(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},ed=new W,td=new W,nd=new G,rd=class{constructor(e=new W(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=ed.subVectors(n,t).cross(td.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(ed),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||nd.getNormalMatrix(e),r=this.coplanarPoint(ed).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},id=0,ad=class extends ni{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:id++}),this.uuid=si(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new J(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=dr,this.stencilZFail=dr,this.stencilZPass=dr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){B(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?B(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new J().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new rd().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new U().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new U().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},od=new W,sd=new W,cd=new W,ld=new W,ud=class{constructor(e=new W,t=new W(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,od)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=od.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(od.copy(this.origin).addScaledVector(this.direction,t),od.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){sd.copy(e).add(t).multiplyScalar(.5),cd.copy(t).sub(e).normalize(),ld.copy(this.origin).sub(sd);let i=e.distanceTo(t)*.5,a=-this.direction.dot(cd),o=ld.dot(this.direction),s=-ld.dot(cd),c=ld.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(sd).addScaledVector(cd,d),f}intersectSphere(e,t){if(e.radius<0)return null;od.subVectors(e.center,this.origin);let n=od.dot(this.direction),r=od.dot(od)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,od)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,M,N;if(y>=b&&y>=x?(w=s,D=u,A=p,N=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,M=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,M=_)):b>=x?(w=c,D=d,A=m,N=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,M=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,M=v)):(w=l,D=f,A=h,N=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,M=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,M=g)),w===0)return null;let ee=S/w,te=C/w,ne=1/w,re=T-ee*D,ie=E-te*D,P=O-ee*A,F=k-te*A,ae=j-ee*N,oe=M-te*N,se=ae*F-oe*P,ce=re*oe-ie*ae,le=P*ie-F*re;if(r){if(se<0||ce<0||le<0)return null}else if((se<0||ce<0||le<0)&&(se>0||ce>0||le>0))return null;let ue=se+ce+le;if(ue===0)return null;let de=ne*(se*D+ce*A+le*N);return(ue>0?de<0:de>0)?null:this.at(de/ue,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},dd=class extends ad{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new J(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new lo,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},fd=new q,pd=new ud,md=new su,hd=new W,gd=new W,_d=new W,ef=new W,tf=new W,nf=new W,rf=new W,af=new U,of=new U,sf=new U,cf=new pa,lf=new pa,uf=new W,df=new W,ff=class extends ds{constructor(e=new _u,t=new dd){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){lf.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(cf.fromBufferAttribute(a[e],t),o?lf.addScaledVector(cf,r):lf.addScaledVector(cf.sub(n),r))}n.add(lf)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),md.copy(n.boundingSphere),md.applyMatrix4(i),pd.copy(e.ray).recast(e.near),md.containsPoint(pd.origin)===!1&&(pd.intersectSphere(md,hd)===null||pd.origin.distanceToSquared(hd)>(e.far-e.near)**2)||(fd.copy(i).invert(),pd.copy(e.ray).applyMatrix4(fd),(n.boundingBox===null||pd.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,pd)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=pf(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=pf(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=pf(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=pf(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function pf(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,gd),e.getVertexAttribute(`position`,c,_d),e.getVertexAttribute(`position`,l,ef);let u=function(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;df.copy(s),df.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(df);return c<n.near||c>n.far?null:{distance:c,point:df.clone(),object:e}}(e,t,n,r,gd,_d,ef,uf);if(u){let t=new W;gc.getBarycoord(uf,gd,_d,ef,t),i&&(e.getVertexAttribute(`uv`,s,af),e.getVertexAttribute(`uv`,c,of),e.getVertexAttribute(`uv`,l,sf),u.uv=new U().addScaledVector(af,t.x).addScaledVector(of,t.y).addScaledVector(sf,t.z)),a&&(e.getVertexAttribute(`uv1`,s,af),e.getVertexAttribute(`uv1`,c,of),e.getVertexAttribute(`uv1`,l,sf),u.uv1=new U().addScaledVector(af,t.x).addScaledVector(of,t.y).addScaledVector(sf,t.z)),o&&(e.getVertexAttribute(`normal`,s,tf),e.getVertexAttribute(`normal`,c,nf),e.getVertexAttribute(`normal`,l,rf),u.normal=new W().addScaledVector(tf,t.x).addScaledVector(nf,t.y).addScaledVector(rf,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new W,materialIndex:0};gc.getNormal(gd,_d,ef,n.normal),u.face=n,u.barycoord=t}return u}var mf=class extends fa{constructor(e=null,t=1,n=1,r,i,a,o,s,c=D,l=D,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},hf=class extends eu{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},gf=new q,_f=new q,ep=[],tp=new _c,np=new q,rp=new ff,ip=new su,ap=class extends ff{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new hf(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,np)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new _c),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,gf),tp.copy(e.boundingBox).applyMatrix4(gf),this.boundingBox.union(tp)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new su),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,gf),ip.copy(e.boundingSphere).applyMatrix4(gf),this.boundingSphere.union(ip)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(rp.geometry=this.geometry,rp.material=this.material,rp.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ip.copy(this.boundingSphere),ip.applyMatrix4(n),e.ray.intersectsSphere(ip)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,gf),_f.multiplyMatrices(n,gf),rp.matrixWorld=_f,rp.raycast(e,ep);for(let e=0,n=ep.length;e<n;e++){let n=ep[e];n.instanceId=i,n.object=this,t.push(n)}ep.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new hf(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new mf(new Float32Array(r*this.count),r,this.count,he,P));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},op=new su,sp=new U(.5,.5),cp=new W,lp=class{constructor(e=new rd,t=new rd,n=new rd,r=new rd,i=new rd,a=new rd){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=pr,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),op.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),op.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(op)}intersectsSprite(e){return op.center.set(0,0,0),op.radius=.7071067811865476+sp.distanceTo(e.center),op.applyMatrix4(e.matrixWorld),this.intersectsSphere(op)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(cp.x=r.normal.x>0?e.max.x:e.min.x,cp.y=r.normal.y>0?e.max.y:e.min.y,cp.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(cp)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},up=new q,dp=class e{constructor(){this.coordinateSystem=pr,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];up.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new lp),n[e].setFromProjectionMatrix(up,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new lp),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},fp=class extends fa{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},pp=class extends fa{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},mp=class extends fa{constructor(e,t,n=ie,r,i,a,o=D,s=D,c,l=pe,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ca(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},hp=class extends mp{constructor(e,t=ie,n=301,r,i,a=D,o=D,s,c=pe){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},gp=class extends fa{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},_p=class e extends _u{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new ru(c,3)),this.setAttribute(`normal`,new ru(l,3)),this.setAttribute(`uv`,new ru(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new W;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},em=class e extends _u{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new ru(p,3)),this.setAttribute(`normal`,new ru(m,3)),this.setAttribute(`uv`,new ru(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}};function tm(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(rm(i))i.isRenderTargetTexture?(B(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(rm(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function nm(e){let t={};for(let n=0;n<e.length;n++){let r=tm(e[n]);for(let e in r)t[e]=r[e]}return t}function rm(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function im(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:K.workingColorSpace}var am={clone:tm,merge:nm},om=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,sm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,cm=class extends ad{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=om,this.fragmentShader=sm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=tm(e.uniforms),this.uniformsGroups=function(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new J().setHex(r.value);break;case`v2`:this.uniforms[n].value=new U().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new W().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new pa().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new G().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new q().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},lm=class extends cm{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},um=class extends ad{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new J(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new J(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new U(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new lo,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},dm=class extends ad{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=or,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},fm=class extends ad{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function pm(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function mm(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var hm=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},gm=class extends hm{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:rr,endingEnd:rr}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case ir:i=e,o=2*t-n;break;case ar:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case ir:a=e,s=2*n-t;break;case ar:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},_m=class extends hm{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},eh=class extends hm{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},th=class extends hm{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=ih(n,t,g,y,r);i[p]=nh(x,o,_,b,m)}return i}};function nh(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function rh(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function ih(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=nh(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=rh(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var ah=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=pm(t,this.TimeBufferType),this.values=pm(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:pm(e.times,Array),values:pm(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),mm(e.settings)&&(n.settings={inTangents:pm(e.settings.inTangents,Array),outTangents:pm(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new eh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new _m(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new gm(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new th(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case _n:t=this.InterpolantFactoryMethodDiscrete;break;case er:t=this.InterpolantFactoryMethodLinear;break;case tr:t=this.InterpolantFactoryMethodSmooth;break;case nr:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return B(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return _n;case this.InterpolantFactoryMethodLinear:return er;case this.InterpolantFactoryMethodSmooth:return tr;case this.InterpolantFactoryMethodBezier:return nr}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;mm(this.settings)&&(oh(this.settings.inTangents,e),oh(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;mm(this.settings)&&(sh(this.settings.inTangents,e),sh(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(V(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(V(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){V(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){V(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ArrayBuffer.isView(r)&&!(r instanceof DataView))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){V(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===tr,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,mm(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function oh(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function sh(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}ah.prototype.ValueTypeName=``,ah.prototype.TimeBufferType=Float32Array,ah.prototype.ValueBufferType=Float32Array,ah.prototype.DefaultInterpolation=er;var ch=class extends ah{constructor(e,t,n){super(e,t,n)}};ch.prototype.ValueTypeName=`bool`,ch.prototype.ValueBufferType=Array,ch.prototype.DefaultInterpolation=_n,ch.prototype.InterpolantFactoryMethodLinear=void 0,ch.prototype.InterpolantFactoryMethodSmooth=void 0;var lh=class extends ah{constructor(e,t,n,r){super(e,t,n,r)}};lh.prototype.ValueTypeName=`color`;var uh=class extends ah{constructor(e,t,n,r){super(e,t,n,r)}};uh.prototype.ValueTypeName=`number`;var dh=class extends hm{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)hi.slerpFlat(i,0,a,c-o,a,c,s);return i}},fh=class extends ah{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new dh(this.times,this.values,this.getValueSize(),e)}};fh.prototype.ValueTypeName=`quaternion`,fh.prototype.InterpolantFactoryMethodSmooth=void 0;var ph=class extends ah{constructor(e,t,n){super(e,t,n)}};ph.prototype.ValueTypeName=`string`,ph.prototype.ValueBufferType=Array,ph.prototype.DefaultInterpolation=_n,ph.prototype.InterpolantFactoryMethodLinear=void 0,ph.prototype.InterpolantFactoryMethodSmooth=void 0;var mh=class extends ah{constructor(e,t,n,r){super(e,t,n,r)}};mh.prototype.ValueTypeName=`vector`;var hh=class extends ds{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new J(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},gh=class extends hh{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(ds.DEFAULT_UP),this.updateMatrix(),this.groundColor=new J(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},_h=new q,eg=new W,tg=new W,ng=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new U(512,512),this.mapType=N,this.map=null,this.mapPass=null,this.matrix=new q,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new lp,this._frameExtents=new U(1,1),this._viewportCount=1,this._viewports=[new pa(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;eg.setFromMatrixPosition(e.matrixWorld),t.position.copy(eg),tg.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(tg),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){_h.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(_h,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(_h)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},rg=new W,ig=new hi,ag=new W,og=class extends ds{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new q,this.projectionMatrix=new q,this.projectionMatrixInverse=new q,this.coordinateSystem=pr,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(rg,ig,ag),ag.x===1&&ag.y===1&&ag.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(rg,ig,ag.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(rg,ig,ag),ag.x===1&&ag.y===1&&ag.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(rg,ig,ag.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},sg=new W,cg=new U,lg=new U,ug=class extends og{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=oi*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ai*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return oi*2*Math.atan(Math.tan(ai*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){sg.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(sg.x,sg.y).multiplyScalar(-e/sg.z),sg.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(sg.x,sg.y).multiplyScalar(-e/sg.z)}getViewSize(e,t){return this.getViewBounds(e,cg,lg),t.subVectors(lg,cg)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ai*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},dg=class extends og{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},fg=class extends ng{constructor(){super(new dg(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},pg=class extends hh{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(ds.DEFAULT_UP),this.updateMatrix(),this.target=new ds,this.shadow=new fg}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},mg=-90,hg=1,gg=class extends ds{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new ug(mg,hg,e,t);r.layers=this.layers,this.add(r);let i=new ug(mg,hg,e,t);i.layers=this.layers,this.add(i);let a=new ug(mg,hg,e,t);a.layers=this.layers,this.add(a);let o=new ug(mg,hg,e,t);o.layers=this.layers,this.add(o);let s=new ug(mg,hg,e,t);s.layers=this.layers,this.add(s);let c=new ug(mg,hg,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},_g=class extends ug{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},e_=RegExp(`[\\[\\]\\.:\\/]`,`g`),t_=`[^\\[\\]\\.:\\/]`,n_=`((?:WC+[\\/:])*)`.replace(`WC`,t_),r_=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,t_),i_=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,t_),a_=RegExp(`^`+n_+`([^\\[\\]:\\/]+)?`+r_+i_+`$`),o_=[`material`,`materials`,`bones`,`map`],s_=[`__proto__`,`constructor`,`prototype`],c_=class{constructor(e,t,n){let r=n||l_.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},l_=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(e_,``)}static parseTrackName(e){let t=a_.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);o_.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){B(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(s_.includes(r)||s_.includes(n.objectIndex)||s_.includes(i)||s_.includes(a)){V(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){V(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){V(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){V(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){V(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){V(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){V(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){V(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){V(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){V(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){V(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){V(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};function u_(e,t,n,r){let i=function(e){switch(e){case N:case ee:return{byteLength:1,components:1};case ne:case te:case F:return{byteLength:2,components:1};case ae:case oe:return{byteLength:2,components:4};case ie:case re:case P:return{byteLength:4,components:1};case ce:case le:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}(r);switch(n){case ue:return e*t;case he:case ge:return e*t/i.components*i.byteLength;case _e:case et:return e*t*2/i.components*i.byteLength;case de:return e*t*3/i.components*i.byteLength;case fe:case tt:return e*t*4/i.components*i.byteLength;case nt:case rt:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case it:case at:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case st:case lt:return Math.max(e,16)*Math.max(t,8)/4;case ot:case ct:return Math.max(e,8)*Math.max(t,8)/2;case ut:case dt:case pt:case mt:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ft:case ht:case gt:case _t:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case en:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case I:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case tn:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case nn:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case rn:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case L:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case an:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case R:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case z:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case on:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case sn:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case cn:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case ln:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case un:case dn:case fn:return Math.ceil(e/4)*Math.ceil(t/4)*16;case pn:case mn:return Math.ceil(e/4)*Math.ceil(t/4)*8;case hn:case gn:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}l_.Composite=c_,l_.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},l_.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},l_.prototype.GetterByBindingType=[l_.prototype._getValue_direct,l_.prototype._getValue_array,l_.prototype._getValue_arrayElement,l_.prototype._getValue_toArray],l_.prototype.SetterByBindingTypeAndVersioning=[[l_.prototype._setValue_direct,l_.prototype._setValue_direct_setNeedsUpdate,l_.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[l_.prototype._setValue_array,l_.prototype._setValue_array_setNeedsUpdate,l_.prototype._setValue_array_setMatrixWorldNeedsUpdate],[l_.prototype._setValue_arrayElement,l_.prototype._setValue_arrayElement_setNeedsUpdate,l_.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[l_.prototype._setValue_fromArray,l_.prototype._setValue_fromArray_setNeedsUpdate,l_.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?B(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function d_(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function f_(e){let t=new WeakMap;function n(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(r,i){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){let e=t.get(r);(!e||e.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}let a=t.get(r);if(a===void 0)t.set(r,function(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}(r,i));else if(a.version<r.version){if(a.size!==r.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);(function(t,r,i){let a=r.array,o=r.updateRanges;if(e.bindBuffer(i,t),o.length===0)e.bufferSubData(i,0,a);else{o.sort(n);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(i,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}r.clearUpdateRanges()}r.onUploadCallback()})(a.buffer,r,i),a.version=r.version}}}}var Y={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},p_=class extends ha{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new fp(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new _p(5,5,5),i=new cm({name:`CubemapFromEquirect`,uniforms:tm(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new ff(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=A),new gg(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},m_=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new gg(1,10,null),this._boxMesh=new ff(new _p(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=e1(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=__(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=e1(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=__(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function h_(e,t,n){return new p_(e,{minFilter:M,generateMipmaps:t,type:F,colorSpace:cr,depthBuffer:n})}function g_(e,t,n){return new cm({name:e,uniforms:t,vertexShader:Y.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function __(e){return g_(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function e1(e){return g_(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var t1=256,n1=256,r1=512,i1=class{constructor(e){this._cubeMapGenerator=new m_(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(ui(6/i),16),t1),o=Math.min(2*a,n1),s=2/o,c=2/a,l=Math.max(Math.sqrt(Math.max(i*i-c*c/3-s*s/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=h_(a,!1,!1),n.texture.minFilter=A);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=g_(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`));let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(l*l),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*l/s):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(ui(n),n1),r1);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=h_(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}},X={common:{diffuse:{value:new J(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new G},alphaMap:{value:null},alphaMapTransform:{value:new G},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new G}},envmap:{envMap:{value:null},envMapRotation:{value:new G},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new G}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new G}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new G},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new G},normalScale:{value:new U(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new G},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new G}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new G}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new G}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new J(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new J(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new G},alphaTest:{value:0},uvTransform:{value:new G}},sprite:{diffuse:{value:new J(0xffffff)},opacity:{value:1},center:{value:new U(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new G},alphaMap:{value:null},alphaMapTransform:{value:new G},alphaTest:{value:0}}},a1={basic:{uniforms:nm([X.common,X.specularmap,X.envmap,X.aomap,X.lightmap,X.fog]),vertexShader:Y.meshbasic_vert,fragmentShader:Y.meshbasic_frag},lambert:{uniforms:nm([X.common,X.specularmap,X.envmap,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.fog,X.lights,{emissive:{value:new J(0)},envMapIntensity:{value:1}}]),vertexShader:Y.meshlambert_vert,fragmentShader:Y.meshlambert_frag},phong:{uniforms:nm([X.common,X.specularmap,X.envmap,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.fog,X.lights,{emissive:{value:new J(0)},specular:{value:new J(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Y.meshphong_vert,fragmentShader:Y.meshphong_frag},standard:{uniforms:nm([X.common,X.envmap,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.roughnessmap,X.metalnessmap,X.fog,X.lights,{emissive:{value:new J(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Y.meshphysical_vert,fragmentShader:Y.meshphysical_frag},toon:{uniforms:nm([X.common,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.gradientmap,X.fog,X.lights,{emissive:{value:new J(0)}}]),vertexShader:Y.meshtoon_vert,fragmentShader:Y.meshtoon_frag},matcap:{uniforms:nm([X.common,X.bumpmap,X.normalmap,X.displacementmap,X.fog,{matcap:{value:null}}]),vertexShader:Y.meshmatcap_vert,fragmentShader:Y.meshmatcap_frag},points:{uniforms:nm([X.points,X.fog]),vertexShader:Y.points_vert,fragmentShader:Y.points_frag},dashed:{uniforms:nm([X.common,X.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Y.linedashed_vert,fragmentShader:Y.linedashed_frag},depth:{uniforms:nm([X.common,X.displacementmap]),vertexShader:Y.depth_vert,fragmentShader:Y.depth_frag},normal:{uniforms:nm([X.common,X.bumpmap,X.normalmap,X.displacementmap,{opacity:{value:1}}]),vertexShader:Y.meshnormal_vert,fragmentShader:Y.meshnormal_frag},sprite:{uniforms:nm([X.sprite,X.fog]),vertexShader:Y.sprite_vert,fragmentShader:Y.sprite_frag},background:{uniforms:{uvTransform:{value:new G},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Y.background_vert,fragmentShader:Y.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new G}},vertexShader:Y.backgroundCube_vert,fragmentShader:Y.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Y.cube_vert,fragmentShader:Y.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Y.equirect_vert,fragmentShader:Y.equirect_frag},distance:{uniforms:nm([X.common,X.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Y.distance_vert,fragmentShader:Y.distance_frag},shadow:{uniforms:nm([X.lights,X.fog,{color:{value:new J(0)},opacity:{value:1}}]),vertexShader:Y.shadow_vert,fragmentShader:Y.shadow_frag}};a1.physical={uniforms:nm([a1.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new G},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new G},clearcoatNormalScale:{value:new U(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new G},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new G},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new G},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new G},sheen:{value:0},sheenColor:{value:new J(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new G},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new G},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new G},transmissionSamplerSize:{value:new U},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new G},attenuationDistance:{value:0},attenuationColor:{value:new J(0)},specularColor:{value:new J(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new G},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new G},anisotropyVector:{value:new U},anisotropyMap:{value:null},anisotropyMapTransform:{value:new G}}]),vertexShader:Y.meshphysical_vert,fragmentShader:Y.meshphysical_frag};var o1={r:0,b:0,g:0},s1=new q,c1=new G;c1.set(-1,0,0,0,1,0,0,0,1);function l1(e,t,n,r,i,a){let o=new J(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(n){let r=n.isScene===!0?n.background:null;if(r&&r.isTexture){let i=r.mapping;r=(i===301||i===302||i===303||i===304)&&n.backgroundBlurriness>0&&r.isPMREMTexture===!1?function(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new i1(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}(n):t.get(r)}return r}function g(t,r){t.getRGB(o1,im(e)),n.buffers.color.setClear(o1.r,o1.g,o1.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:function(t){let r=!1,i=h(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new ff(new _p(1,1,1),new cm({name:`BackgroundCubeMaterial`,uniforms:tm(a1.backgroundCube.uniforms),vertexShader:a1.backgroundCube.vertexShader,fragmentShader:a1.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(s1.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(c1),l.material.toneMapped=K.getTransfer(i.colorSpace)!==ur,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new ff(new em(2,2),new cm({name:`BackgroundMaterial`,uniforms:tm(a1.background.uniforms),vertexShader:a1.background.vertexShader,fragmentShader:a1.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=K.getTransfer(i.colorSpace)!==ur,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function u1(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=l(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function u(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function d(e){f(e,0)}function f(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function p(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function m(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function h(){g(),o=!0,a!==i&&(a=i,s(a.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,i,c,h,g){let _=!1,v=function(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,u=s[c];u===void 0&&(u={},s[c]=u);let d=u[i.id];d===void 0&&(d={},u[i.id]=d);let f=d[o];return f===void 0&&(f=l(e.createVertexArray()),d[o]=f),f}(n,h,c,i);a!==v&&(a=v,s(a.object)),(_=function(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}(n,h,c,g))&&function(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}(n,h,c,g),g!==null&&t.update(g,e.ELEMENT_ARRAY_BUFFER),(_||o)&&(o=!1,function(n,r,i,a){u();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,p=c.bytesPerElement,h=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,g=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,c*p,(g+o/i.locationSize*e)*p,h)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,o*p,o/i.locationSize*e*p,h)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}p()}(n,i,c,h),g!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(g).buffer))},reset:h,resetDefaultState:g,dispose:function(){h();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:u,enableAttribute:d,disableUnusedAttributes:p}}function d1(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function f1(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(B(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&B(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&B(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function p1(e){let t=this,n=null,r=0,i=!1,a=!1,o=new rd,s=new G,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var m1=256,h1=3,g1=20,_1=256,e0=16,t0=3,n0=new W,r0=new J,i0=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new m_(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=n0}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(r0));let h=new gg(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(m1,ui(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?m1:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=h_(e,!1,!1),n=Math.log2(e)-h1;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=h_(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=g_(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${_1}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`),this._integrationMaterial=g_(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:e0}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`));let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/e0);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-t0)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(_1*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=g_(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${g1}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`));let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function a0(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(e){let t=e.target;t.removeEventListener(`dispose`,o);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(s,c=!1){return s==null?null:c?function(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,s=i===301||i===302;if(a||s){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new i0(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||s&&c&&function(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}(c)?(r===null&&(r=new i0(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,o),i.texture):null}}}return t}(s):function(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return i(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let o=new p_(r.height);return o.fromEquirectangularTexture(e,n),t.set(n,o),n.addEventListener(`dispose`,a),i(o.texture,n.mapping)}return null}}}return n}(s)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function o0(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&ei(`WebGLRenderer: `+e+` extension not supported.`),t}}}function s0(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?nu:tu)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function c0(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function l0(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:V(`WebGLInfo: Unknown draw mode:`,r)}}}}function u0(e,t,n){let r=new WeakMap,i=new pa;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new ga(h,p,m,u);g.type=P,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}d={count:u,texture:g,size:new U(p,m)},r.set(o,d),o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function d0(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var f0={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function p0(e,t,n,r,i,a){let o=new ha(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new _u;u.setAttribute(`position`,new ru([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new ru([0,2,0,0,2,0],2));let d=new lm({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new ff(u,d),p=new dg(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1,x=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new ha(t,n,{type:F,depthBuffer:!1,stencilBuffer:!1}),c=new ha(t,n,{type:F,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new mp(t,n),a===!0&&(l.format=me,l.type=se)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e){e.toneMapping=_,g=!0;let t=performance.now(),n=(t-x)/1e3;x=t;let r=o,i=s;for(let t=0;t<y.length;t++){let a=y[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},K.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=f0[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var m0=new fa,h0=new mp(1,1),g0=new hp(1),_0=new ga,ev=new _a,tv=new fp,nv=[],rv=[],iv=new Float32Array(16),av=new Float32Array(9),ov=new Float32Array(4);function sv(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=nv[i];if(a===void 0&&(a=new Float32Array(i),nv[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function cv(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function lv(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function uv(e,t){let n=rv[t];n===void 0&&(n=new Int32Array(t),rv[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function dv(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function fv(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(cv(n,t))return;e.uniform2fv(this.addr,t),lv(n,t)}}function pv(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(cv(n,t))return;e.uniform3fv(this.addr,t),lv(n,t)}}function mv(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(cv(n,t))return;e.uniform4fv(this.addr,t),lv(n,t)}}function hv(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(cv(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),lv(n,t)}else{if(cv(n,r))return;ov.set(r),e.uniformMatrix2fv(this.addr,!1,ov),lv(n,r)}}function gv(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(cv(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),lv(n,t)}else{if(cv(n,r))return;av.set(r),e.uniformMatrix3fv(this.addr,!1,av),lv(n,r)}}function _v(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(cv(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),lv(n,t)}else{if(cv(n,r))return;iv.set(r),e.uniformMatrix4fv(this.addr,!1,iv),lv(n,r)}}function ey(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function ty(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(cv(n,t))return;e.uniform2iv(this.addr,t),lv(n,t)}}function ny(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(cv(n,t))return;e.uniform3iv(this.addr,t),lv(n,t)}}function ry(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(cv(n,t))return;e.uniform4iv(this.addr,t),lv(n,t)}}function iy(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function ay(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(cv(n,t))return;e.uniform2uiv(this.addr,t),lv(n,t)}}function oy(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(cv(n,t))return;e.uniform3uiv(this.addr,t),lv(n,t)}}function sy(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(cv(n,t))return;e.uniform4uiv(this.addr,t),lv(n,t)}}function cy(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function ly(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?cy(h0):m0,n.setTexture2D(t||a,i)}function uy(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||ev,i)}function dy(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?cy(g0):tv,n.setTextureCube(t||a,i)}function fy(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||_0,i)}function py(e,t){e.uniform1fv(this.addr,t)}function my(e,t){let n=sv(t,this.size,2);e.uniform2fv(this.addr,n)}function hy(e,t){let n=sv(t,this.size,3);e.uniform3fv(this.addr,n)}function gy(e,t){let n=sv(t,this.size,4);e.uniform4fv(this.addr,n)}function _y(e,t){let n=sv(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function e2(e,t){let n=sv(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function t2(e,t){let n=sv(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function n2(e,t){e.uniform1iv(this.addr,t)}function r2(e,t){e.uniform2iv(this.addr,t)}function i2(e,t){e.uniform3iv(this.addr,t)}function a2(e,t){e.uniform4iv(this.addr,t)}function o2(e,t){e.uniform1uiv(this.addr,t)}function s2(e,t){e.uniform2uiv(this.addr,t)}function c2(e,t){e.uniform3uiv(this.addr,t)}function l2(e,t){e.uniform4uiv(this.addr,t)}function u2(e,t,n){let r=this.cache,i=t.length,a=uv(n,i),o;cv(r,a)||(e.uniform1iv(this.addr,a),lv(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?cy(h0):m0;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function d2(e,t,n){let r=this.cache,i=t.length,a=uv(n,i);cv(r,a)||(e.uniform1iv(this.addr,a),lv(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||ev,a[e])}function f2(e,t,n){let r=this.cache,i=t.length,a=uv(n,i),o;cv(r,a)||(e.uniform1iv(this.addr,a),lv(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?cy(g0):tv;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function p2(e,t,n){let r=this.cache,i=t.length,a=uv(n,i);cv(r,a)||(e.uniform1iv(this.addr,a),lv(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||_0,a[e])}var m2=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(e){switch(e){case 5126:return dv;case 35664:return fv;case 35665:return pv;case 35666:return mv;case 35674:return hv;case 35675:return gv;case 35676:return _v;case 5124:case 35670:return ey;case 35667:case 35671:return ty;case 35668:case 35672:return ny;case 35669:case 35673:return ry;case 5125:return iy;case 36294:return ay;case 36295:return oy;case 36296:return sy;case 35678:case 36198:case 36298:case 36306:case 35682:return ly;case 35679:case 36299:case 36307:return uy;case 35680:case 36300:case 36308:case 36293:return dy;case 36289:case 36303:case 36311:case 36292:return fy}}(t.type)}},h2=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(e){switch(e){case 5126:return py;case 35664:return my;case 35665:return hy;case 35666:return gy;case 35674:return _y;case 35675:return e2;case 35676:return t2;case 5124:case 35670:return n2;case 35667:case 35671:return r2;case 35668:case 35672:return i2;case 35669:case 35673:return a2;case 5125:return o2;case 36294:return s2;case 36295:return c2;case 36296:return l2;case 35678:case 36198:case 36298:case 36306:case 35682:return u2;case 35679:case 36299:case 36307:return d2;case 35680:case 36300:case 36308:case 36293:return f2;case 36289:case 36303:case 36311:case 36292:return p2}}(t.type)}},g2=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},_2=/(\w+)(\])?(\[|\.)?/g;function e4(e,t){e.seq.push(t),e.map[t.id]=t}function t4(e,t,n){let r=e.name,i=r.length;for(_2.lastIndex=0;;){let a=_2.exec(r),o=_2.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){e4(n,l===void 0?new m2(s,e,t):new h2(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new g2(s),e4(n,e)),n=e}}}var n4=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);t4(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function r4(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var i4=37297,a4=0,o4=new G;function s4(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+function(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}(e.getShaderSource(t),r)}return i}var c4={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},l4=new W;function u4(e){return e!==``}function d4(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function f4(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var p4=/^[ \t]*#include +<([\w\d./]+)>/gm;function m4(e){return e.replace(p4,h4)}function h4(e,t){let n=Y[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return m4(n)}var g4=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function _4(e){return e.replace(g4,e3)}function e3(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function t3(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var n3={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},r3={302:`ENVMAP_MODE_REFRACTION`},i3={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function a3(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return n3[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:r3[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:i3[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(u4).join(`
`),p=function(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(u4).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(u4).join(`
`)).length>0&&(g+=`
`)):(h=[t3(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(u4).join(`
`),g=[t3(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:Y.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=c4[t];return n===void 0?(B(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,Y.colorspace_pars_fragment,function(e,t){let n=function(e){K._getMatrix(o4,K.workingColorSpace,e);let t=`mat3( ${o4.elements.map(e=>e.toFixed(4))} )`;switch(K.getTransfer(e)){case lr:return[t,`LinearTransferOETF`];case ur:return[t,`sRGBTransferOETF`];default:return B(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(K.getLuminanceCoefficients(l4),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${l4.x.toFixed(4)}, ${l4.y.toFixed(4)}, ${l4.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(u4).join(`
`)),o=m4(o),o=d4(o,n),o=f4(o,n),s=m4(s),s=d4(s,n),s=f4(s,n),o=_4(o),s=_4(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=r4(i,i.VERTEX_SHADER,v),x=r4(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=s4(i,b,`vertex`),n=s4(i,x,`fragment`);V(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):B(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new n4(i,m),w=function(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,i4)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=a4++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var o3=0,s3=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new c3(e),t.set(e,n)),n}},c3=class{constructor(e){this.id=o3++,this.code=e,this.usedTimes=0}};function l3(e,t,n,r,i,a){let o=new uo,s=new s3,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&B(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=a1[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let j=e.getRenderTarget(),M=e.state.buffers.depth.getReversed(),N=m.isInstancedMesh===!0,ee=m.isBatchedMesh===!0,te=!!i.map,ne=!!i.matcap,re=!!x,ie=re&&x.isPMREMTexture===!0,P=!!i.aoMap,F=!!i.lightMap,ae=!!i.bumpMap&&i.wireframe===!1,oe=!!i.normalMap,se=!!i.displacementMap,ce=!!i.emissiveMap,le=!!i.metalnessMap,ue=!!i.roughnessMap,de=i.anisotropy>0,fe=i.clearcoat>0,pe=i.diffuseRoughness>0,me=i.dispersion>0,he=i.retroreflectivity>0,ge=i.iridescence>0,_e=i.sheen>0,et=i.transmission>0,tt=de&&!!i.anisotropyMap,nt=fe&&!!i.clearcoatMap,rt=fe&&!!i.clearcoatNormalMap,it=fe&&!!i.clearcoatRoughnessMap,at=pe&&!!i.diffuseRoughnessMap,ot=ge&&!!i.iridescenceMap,st=ge&&!!i.iridescenceThicknessMap,ct=_e&&!!i.sheenColorMap,lt=_e&&!!i.sheenRoughnessMap,ut=!!i.specularMap,dt=!!i.specularColorMap,ft=!!i.specularIntensityMap,pt=et&&!!i.transmissionMap,mt=et&&!!i.thicknessMap,ht=!!i.gradientMap,gt=!!i.alphaMap,_t=i.alphaTest>0,en=!!i.alphaHash,I=!!i.extensions,tn=0;i.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(tn=e.toneMapping);let nn=ie?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,rn={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:ee,batchingColor:ee&&m._colorsTexture!==null,instancing:N,instancingColor:N&&m.instanceColor!==null,instancingMorph:N&&m.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:K.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:te,matcap:ne,envMap:re,envMapMode:re&&x.mapping,envMapPMREM:ie,envMapMaxLod:ie?nn.length-1:null,envMapSize:ie?nn[0].width:null,aoMap:P,lightMap:F,bumpMap:ae,normalMap:oe,displacementMap:se,emissiveMap:ce,normalMapObjectSpace:oe&&i.normalMapType===1,normalMapTangentSpace:oe&&i.normalMapType===0,packedNormalMap:oe&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:le,roughnessMap:ue,anisotropy:de,anisotropyMap:tt,clearcoat:fe,clearcoatMap:nt,clearcoatNormalMap:rt,clearcoatRoughnessMap:it,diffuseRoughness:pe,diffuseRoughnessMap:at,dispersion:me,retroreflection:he,iridescence:ge,iridescenceMap:ot,iridescenceThicknessMap:st,sheen:_e,sheenColorMap:ct,sheenRoughnessMap:lt,specularMap:ut,specularColorMap:dt,specularIntensityMap:ft,transmission:et,transmissionMap:pt,thicknessMap:mt,gradientMap:ht,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:gt,alphaTest:_t,alphaHash:en,combine:i.combine,mapUv:te&&p(i.map.channel),aoMapUv:P&&p(i.aoMap.channel),lightMapUv:F&&p(i.lightMap.channel),bumpMapUv:ae&&p(i.bumpMap.channel),normalMapUv:oe&&p(i.normalMap.channel),displacementMapUv:se&&p(i.displacementMap.channel),emissiveMapUv:ce&&p(i.emissiveMap.channel),metalnessMapUv:le&&p(i.metalnessMap.channel),roughnessMapUv:ue&&p(i.roughnessMap.channel),anisotropyMapUv:tt&&p(i.anisotropyMap.channel),clearcoatMapUv:nt&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:rt&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:it&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:at&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:ot&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:st&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:ct&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:lt&&p(i.sheenRoughnessMap.channel),specularMapUv:ut&&p(i.specularMap.channel),specularColorMapUv:dt&&p(i.specularColorMap.channel),specularIntensityMapUv:ft&&p(i.specularIntensityMap.channel),transmissionMapUv:pt&&p(i.transmissionMap.channel),thicknessMapUv:mt&&p(i.thicknessMap.channel),alphaMapUv:gt&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(oe||de),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(te||gt),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&oe===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:M,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:tn,decodeVideoTexture:te&&i.map.isVideoTexture===!0&&K.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:ce&&i.emissiveMap.isVideoTexture===!0&&K.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:I&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(I&&i.extensions.multiDraw===!0||ee)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return rn.vertexUv1s=c.has(1),rn.vertexUv2s=c.has(2),rn.vertexUv3s=c.has(3),c.clear(),rn},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(t.push(e.precision),t.push(e.outputColorSpace),t.push(e.envMapMode),t.push(e.envMapPMREM),t.push(e.envMapMaxLod),t.push(e.envMapSize),t.push(e.mapUv),t.push(e.alphaMapUv),t.push(e.lightMapUv),t.push(e.aoMapUv),t.push(e.bumpMapUv),t.push(e.normalMapUv),t.push(e.displacementMapUv),t.push(e.emissiveMapUv),t.push(e.metalnessMapUv),t.push(e.roughnessMapUv),t.push(e.anisotropyMapUv),t.push(e.clearcoatMapUv),t.push(e.clearcoatNormalMapUv),t.push(e.clearcoatRoughnessMapUv),t.push(e.diffuseRoughnessMapUv),t.push(e.iridescenceMapUv),t.push(e.iridescenceThicknessMapUv),t.push(e.sheenColorMapUv),t.push(e.sheenRoughnessMapUv),t.push(e.specularMapUv),t.push(e.specularColorMapUv),t.push(e.specularIntensityMapUv),t.push(e.transmissionMapUv),t.push(e.thicknessMapUv),t.push(e.combine),t.push(e.fogExp2),t.push(e.sizeAttenuation),t.push(e.morphTargetsCount),t.push(e.numSunLights),t.push(e.numDirLights),t.push(e.numPointLights),t.push(e.numSpotLights),t.push(e.numSpotLightMaps),t.push(e.numHemiLights),t.push(e.numRectAreaLights),t.push(e.numSunLightShadows),t.push(e.numDirLightShadows),t.push(e.numPointLightShadows),t.push(e.numSpotLightShadows),t.push(e.numSpotLightShadowsWithMaps),t.push(e.numLightProbeGrids),t.push(e.shadowMapType),t.push(e.toneMapping),t.push(e.numClippingPlanes),t.push(e.numClipIntersection),t.push(e.depthPacking),o.disableAll(),e.instancing&&o.enable(0),e.instancingColor&&o.enable(1),e.instancingMorph&&o.enable(2),e.matcap&&o.enable(3),e.envMap&&o.enable(4),e.normalMapObjectSpace&&o.enable(5),e.normalMapTangentSpace&&o.enable(6),e.clearcoat&&o.enable(7),e.iridescence&&o.enable(8),e.alphaTest&&o.enable(9),e.vertexColors&&o.enable(10),e.vertexAlphas&&o.enable(11),e.vertexUv1s&&o.enable(12),e.vertexUv2s&&o.enable(13),e.vertexUv3s&&o.enable(14),e.vertexTangents&&o.enable(15),e.anisotropy&&o.enable(16),e.alphaHash&&o.enable(17),e.batching&&o.enable(18),e.dispersion&&o.enable(19),e.retroreflection&&o.enable(24),e.diffuseRoughness&&o.enable(25),e.batchingColor&&o.enable(20),e.gradientMap&&o.enable(21),e.packedNormalMap&&o.enable(22),e.vertexNormals&&o.enable(23),t.push(o.mask),o.disableAll(),e.fog&&o.enable(0),e.useFog&&o.enable(1),e.flatShading&&o.enable(2),e.logarithmicDepthBuffer&&o.enable(3),e.reversedDepthBuffer&&o.enable(4),e.skinning&&o.enable(5),e.morphTargets&&o.enable(6),e.morphNormals&&o.enable(7),e.morphColors&&o.enable(8),e.premultipliedAlpha&&o.enable(9),e.shadowMapEnabled&&o.enable(10),e.doubleSided&&o.enable(11),e.flipSided&&o.enable(12),e.useDepthPacking&&o.enable(13),e.dithering&&o.enable(14),e.transmission&&o.enable(15),e.sheen&&o.enable(16),e.opaque&&o.enable(17),e.pointsUvs&&o.enable(18),e.decodeVideoTexture&&o.enable(19),e.decodeVideoTextureEmissive&&o.enable(20),e.alphaToCoverage&&o.enable(21),e.numLightProbeGrids>0&&o.enable(22),e.hasPositionAttribute&&o.enable(23),t.push(o.mask)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=a1[t];n=am.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new a3(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function u3(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function d3(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function f3(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function p3(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||d3),r.length>1&&r.sort(t||f3),i.length>1&&i.sort(t||f3)}}}function m3(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new p3,e.set(t,[i])):n>=r.length?(i=new p3,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function h3(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new W,color:new J};break;case`SpotLight`:n={position:new W,direction:new W,color:new J,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new W,color:new J,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new W,skyColor:new J,groundColor:new J};break;case`RectAreaLight`:n={color:new J,position:new W,halfWidth:new W,halfHeight:new W}}return e[t.id]=n,n}}}var g3=0;function _3(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function e6(e){let t=new h3,n=function(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new U};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new U,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new W,a=new q,o=new q;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(_3);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=X.LTC_FLOAT_1,r.rectAreaLTC2=X.LTC_FLOAT_2):(r.rectAreaLTC1=X.LTC_HALF_1,r.rectAreaLTC2=X.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=g3++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function t6(e){let t=new e6(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function n6(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new t6(e),t.set(n,[a])):r>=i.length?(a=new t6(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var r6=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,i6=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,a6=[new W(1,0,0),new W(-1,0,0),new W(0,1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1)],o6=[new W(0,-1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1),new W(0,-1,0),new W(0,-1,0)],s6=new q,c6=new W,l6=new W;function u6(e,t,n){let r=new lp,i=new U,a=new U,o=new pa,s=new dm,c=new fm,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new cm({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new U},radius:{value:4}},vertexShader:r6,fragmentShader:i6}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new _u;m.setAttribute(`position`,new eu(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new ff(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;this.type===2&&(B(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){B(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){B(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new ha(i.x,i.y,{format:_e,type:F,minFilter:A,magFilter:A,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new mp(i.x,i.y,P),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=pe,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=D,d.map.depthTexture.magFilter=D}else l.isPointLight?(d.map=new p_(i.x),d.map.depthTexture=new hp(i.x,ie)):(d.map=new ha(i.x,i.y),d.map.depthTexture=new mp(i.x,i.y,ie)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=pe,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=A,d.map.depthTexture.magFilter=A):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=D,d.map.depthTexture.magFilter=D);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let g=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let _=d.camera.layers.mask&0xfffffffe?d.camera.layers:s.layers;for(let t=0;t<g;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),c6.setFromMatrixPosition(l.matrixWorld),e.position.copy(c6),l6.copy(e.position),l6.add(a6[t]),e.up.copy(o6[t]),e.lookAt(l6),e.updateMatrixWorld(),n.makeTranslation(-c6.x,-c6.y,-c6.z),s6.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(s6,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),b(n,s,i,l,_,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new ha(i.x,i.y,{format:_e,type:F}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,x)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function b(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=y(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)b(l[e],i,a,o,s,c)}function x(e){e.target.removeEventListener(`dispose`,x);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function d6(e,t){let n=new function(){let t=!1,n=new pa,r=null,i=new pa(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?ae(e.DEPTH_TEST):oe(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=ti[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?ae(e.STENCIL_TEST):oe(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new J(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,j=0,M=e.getParameter(e.VERSION);M.indexOf(`WebGL`)===-1?M.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(M)[1]),A=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(M)[1]),A=j>=1);let N=null,ee={},te=e.getParameter(e.SCISSOR_BOX),ne=e.getParameter(e.VIEWPORT),re=new pa().fromArray(te),ie=new pa().fromArray(ne);function P(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let F={};F[e.TEXTURE_2D]=P(e.TEXTURE_2D,e.TEXTURE_2D,1),F[e.TEXTURE_CUBE_MAP]=P(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),F[e.TEXTURE_2D_ARRAY]=P(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),F[e.TEXTURE_3D]=P(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),ae(e.DEPTH_TEST),r.setFunc(3),ue(!1),de(1),ae(e.CULL_FACE),le(0);function ae(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function oe(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let se={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};se[103]=e.MIN,se[104]=e.MAX;let ce={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function le(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(oe(e.BLEND),p=!1);else if(p===!1&&(ae(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:V(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:V(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:V(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:V(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(se[n],se[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(ce[r],ce[i],ce[o],ce[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function ue(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function de(t){t===0?oe(e.CULL_FACE):(ae(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function fe(t,n,i){t?(ae(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):oe(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:ae,disable:oe,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:le,setMaterial:function(t,a){t.side===2?oe(e.CULL_FACE):ae(e.CULL_FACE);let o=t.side===1;a&&(o=!o),ue(o),t.blending===1&&t.transparent===!1?le(0):le(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),fe(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?ae(e.SAMPLE_ALPHA_TO_COVERAGE):oe(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:ue,setCullFace:de,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:fe,setScissorTest:function(t){t?ae(e.SCISSOR_TEST):oe(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),N!==t&&(e.activeTexture(t),N=t)},bindTexture:function(t,n,r){r===void 0&&(r=N===null?e.TEXTURE0+k-1:N);let i=ee[r];i===void 0&&(i={type:void 0,texture:void 0},ee[r]=i),(i.type!==t||i.texture!==n)&&(N!==r&&(e.activeTexture(r),N=r),e.bindTexture(t,n||F[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=ee[N];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){V(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){V(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){V(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){V(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){V(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){V(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){V(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){V(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){V(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){V(`WebGLState:`,e)}},scissor:function(t){re.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),re.copy(t))},viewport:function(t){ie.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ie.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},N=null,ee={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new J(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,re.set(0,0,e.canvas.width,e.canvas.height),ie.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function f6(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new U,u=new WeakMap,d=new Set,f,p=new WeakMap,m=new Set,h=new FinalizationRegistry(e=>m.delete(e)),g=!1;try{g=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function _(e,t){return g?new OffscreenCanvas(e,t):mr(`canvas`)}function v(e,t,n){let r=1,i=ot(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=_(n,a));let o=t?_(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),B(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&B(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function y(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function b(t){e.generateMipmap(t)}function x(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function S(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];B(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||B(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?lr:K.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function C(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,B(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function N(e,t){return y(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function ee(e){let t=new WeakRef(e);r.get(e).__ref=t,m.add(t),h.register(e,t,t)}function te(e){let t=r.get(e).__ref;t!==void 0&&(m.delete(t),h.unregister(t))}function ne(e){ie(e.target)}function re(e){P(e.target)}function ie(e){e.removeEventListener(`dispose`,ne),te(e),function(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&F(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&d.delete(e)}function P(t){t.removeEventListener(`dispose`,re),te(t),function(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&ie(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}(t)}function F(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}let ae=0;function oe(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)B(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)B(`WebGLRenderer: Texture marked for update but image is incomplete`);else{he(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function se(t,o){let s=r.get(t);t.version>0&&s.__version!==t.version?function(t,o,s){if(o.image.length!==6)return;let c=fe(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=K.getPrimaries(K.workingColorSpace),r=o.colorSpace===``?null:K.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=v(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=at(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),x=S(o.internalFormat,g,_,o.normalized,o.colorSpace),w=o.isVideoTexture!==!0,T=u.__version===void 0||c===!0,E=l.dataReady,D=N(o,h),O;if(de(e.TEXTURE_CUBE_MAP,o),o.isDepthTexture){if(x=C(o.format===me,o.type),T){if(w)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,x,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,h.width,h.height,0,g,_,null)}}else if(f){w&&T&&n.texStorage2D(e.TEXTURE_CUBE_MAP,D,x,h.width,h.height);for(let t=0;t<6;t++){O=m[t].mipmaps;for(let r=0;r<O.length;r++){let i=O[r];o.format===1023?w?E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,g,_,i.data):g===null?B(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):w?E&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,i.data)}}}else{if(O=o.mipmaps,w&&T){O.length>0&&D++;let t=ot(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,D,x,t.width,t.height)}for(let t=0;t<6;t++)if(p){w?E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<O.length;r++){let i=O[r].image[t].image;w?E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,i.width,i.height,0,g,_,i.data)}}else{w?E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,g,_,m[t]);for(let r=0;r<O.length;r++){let i=O[r];w?E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,g,_,i.image[t])}}}y(o)&&o.mipmapsAutoUpdate===!0&&b(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}(s,t,o):n.bindTexture(e.TEXTURE_CUBE_MAP,s.__webglTexture,e.TEXTURE0+o)}let ce={[w]:e.REPEAT,[T]:e.CLAMP_TO_EDGE,[E]:e.MIRRORED_REPEAT},le={[D]:e.NEAREST,[O]:e.NEAREST_MIPMAP_NEAREST,[k]:e.NEAREST_MIPMAP_LINEAR,[A]:e.LINEAR,[j]:e.LINEAR_MIPMAP_NEAREST,[M]:e.LINEAR_MIPMAP_LINEAR},ue={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function de(n,a){let o=a.magFilter,s=a.minFilter;if(a.type===1015&&a.format!==1026&&a.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((o!==1003||s!==1003&&s!==1004)&&ei(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),o=D,s=s!==1003&&s!==1006&&a.mipmaps.length>0?O:D),e.texParameteri(n,e.TEXTURE_WRAP_S,ce[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,ce[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,ce[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,le[o]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,le[s]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,ue[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function fe(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,ne),ee(n));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=function(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&F(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function pe(e,t,n){return Math.floor(Math.floor(e/n)/t)}function he(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=fe(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=K.getPrimaries(K.workingColorSpace),r=o.colorSpace===``?null:K.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let r=v(o.image,!1,i.maxTextureSize);r=at(o,r);let p=a.convert(o.format,o.colorSpace),m=a.convert(o.type),h=S(o.internalFormat,p,m,o.normalized,o.colorSpace,o.isVideoTexture);de(c,o);let g,_=o.mipmaps,x=o.isVideoTexture!==!0,w=f.__version===void 0||l===!0,T=u.dataReady,E=N(o,r);if(o.isDepthTexture)h=C(o.format===me,o.type),w&&(x?n.texStorage2D(e.TEXTURE_2D,1,h,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,null));else if(o.isDataTexture){if(_.length>0){x&&w&&n.texStorage2D(e.TEXTURE_2D,E,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],x?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data);o.generateMipmaps=!1}else x?(w&&n.texStorage2D(e.TEXTURE_2D,E,h,r.width,r.height),T&&function(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=pe(n.start,r.width,4),c=pe(t.start,r.width,4);n.start<=i+1&&a===c&&pe(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width);n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,l,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}(o,r,p,m)):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,r.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){x&&w&&n.texStorage3D(e.TEXTURE_2D_ARRAY,E,h,_[0].width,_[0].height,r.depth);for(let t=0,i=_.length;t<i;t++)if(g=_[t],o.format!==1023){if(p!==null){if(x){if(T){if(o.layerUpdates.size>0){let r=u_(g.width,g.height,o.format,o.type);for(let i of o.layerUpdates){let a=g.data.subarray(i*r/g.data.BYTES_PER_ELEMENT,(i+1)*r/g.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,i,g.width,g.height,1,p,a)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,g.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,g.data,0,0)}else B(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else x?T&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,m,g.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,p,m,g.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{x&&w&&n.texStorage2D(e.TEXTURE_2D,E,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],o.format===1023?x?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data):p===null?B(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):x?T&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,g.data):n.compressedTexImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,g.data)}}else if(o.isDataArrayTexture){if(x){if(w&&n.texStorage3D(e.TEXTURE_2D_ARRAY,E,h,r.width,r.height,r.depth),T){if(o.layerUpdates.size>0){let t=u_(r.width,r.height,o.format,o.type);for(let i of o.layerUpdates){let a=r.data.subarray(i*t/r.data.BYTES_PER_ELEMENT,(i+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,i,r.width,r.height,1,p,m,a)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,h,r.width,r.height,r.depth,0,p,m,r.data)}else if(o.isData3DTexture)x?(w&&n.texStorage3D(e.TEXTURE_3D,E,h,r.width,r.height,r.depth),T&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)):n.texImage3D(e.TEXTURE_3D,0,h,r.width,r.height,r.depth,0,p,m,r.data);else if(o.isFramebufferTexture){if(w){if(x)n.texStorage2D(e.TEXTURE_2D,E,h,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<E;r++)n.texImage2D(e.TEXTURE_2D,r,h,t,i,0,p,m,null),t>>=1,i>>=1}}}else if(o.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let i=e.canvas,a;if(i.getAttribute(`content`)!==`drawable`&&i.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==i){i.appendChild(r),d.add(o),i.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},i.requestPaint();return}try{a=i.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;i.requestPaint();return}let s=Math.ceil(a.width),c=Math.ceil(a.height);if(s===0||c===0)return;(w||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(_.length>0){if(x&&w){let t=ot(_[0]);n.texStorage2D(e.TEXTURE_2D,E,h,t.width,t.height)}for(let t=0,r=_.length;t<r;t++)g=_[t],x?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,p,m,g):n.texImage2D(e.TEXTURE_2D,t,h,p,m,g);o.generateMipmaps=!1}else if(x){if(w){let t=ot(r);n.texStorage2D(e.TEXTURE_2D,E,h,t.width,t.height)}T&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,p,m,r)}else n.texImage2D(e.TEXTURE_2D,0,h,p,m,r);y(o)&&o.mipmapsAutoUpdate===!0&&b(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function ge(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=S(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),it(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,rt(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function _e(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=C(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;it(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,rt(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,rt(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=S(o.internalFormat,c,l,o.normalized,o.colorSpace);it(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,rt(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,rt(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function et(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?se(i.depthTexture,0):oe(i.depthTexture,0);let u=c.__webglTexture,d=rt(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)it(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)it(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function tt(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)et(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?et(i.__webglFramebuffer[0],t,0):et(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),_e(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),_e(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let nt=[];function rt(e){return Math.min(i.maxSamples,e.samples)}function it(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function at(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(K.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&B(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):V(`WebGLTextures: Unsupported texture color space:`,n)),t}function ot(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=ae;return e>=i.maxTextures&&B(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),ae+=1,e},this.resetTextureUnits=function(){ae=0},this.getTextureUnits=function(){return ae},this.setTextureUnits=function(e){ae=e},this.setTexture2D=oe,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?he(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?he(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=se,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&ge(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&tt(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,re),ee(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&it(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=S(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=rt(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),_e(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),de(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)ge(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else ge(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);y(i)?b(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),de(c,a),ge(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),y(a)&&b(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),de(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)ge(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else ge(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);y(i)?b(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&tt(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(y(a)&&a.mipmapsAutoUpdate===!0){let t=x(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),b(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(it(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(nt.length=0,nt.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&nt.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,nt))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=tt,this.setupFrameBufferTexture=ge,this.useMultisampledRTT=it,this.dispose=function(){for(let e of m){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?P(t):ie(t))}m.clear(),d.clear()}}function p6(e,t){return{convert:function(n,r=``){let i,a=K.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var m6=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,h6=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,g6=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new gp(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new cm({vertexShader:m6,fragmentShader:h6,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ff(new em(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},_6=class extends ni{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new g6,g={},_=t.getContextAttributes(),v=null,y=null,b=[],x=[],S=new U,C=null,w=null,T=new ug;T.viewport=new pa;let E=new ug;E.viewport=new pa;let D=[T,E],O=new _g,k=null,A=null;function j(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function M(){r.removeEventListener(`select`,j),r.removeEventListener(`selectstart`,j),r.removeEventListener(`selectend`,j),r.removeEventListener(`squeeze`,j),r.removeEventListener(`squeezestart`,j),r.removeEventListener(`squeezeend`,j),r.removeEventListener(`end`,M),r.removeEventListener(`inputsourceschange`,ee);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}k=null,A=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,re.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),w!==null){let e=w.camera;e.fov=w.fov,e.zoom=w.zoom,e.updateProjectionMatrix(),w=null}n.dispatchEvent({type:`sessionend`})}function ee(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}function te(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new ms,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new ms,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new ms,b[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&B(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&B(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,j),r.addEventListener(`selectstart`,j),r.addEventListener(`selectend`,j),r.addEventListener(`squeeze`,j),r.addEventListener(`squeezestart`,j),r.addEventListener(`squeezeend`,j),r.addEventListener(`end`,M),r.addEventListener(`inputsourceschange`,ee),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?me:pe,a=_.stencil?se:ie);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new ha(d.textureWidth,d.textureHeight,{format:fe,type:N,depthTexture:new mp(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new ha(f.framebufferWidth,f.framebufferHeight,{format:fe,type:N,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),re.setContext(r),re.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()},this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),O.near=E.near=T.near=t,O.far=E.far=T.far=n,(k!==O.near||A!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),k=O.near,A=O.far),O.layers.mask=e.layers.mask|6,T.layers.mask=O.layers.mask&-5,E.layers.mask=O.layers.mask&-3;let i=e.parent,a=O.cameras;te(O,i);for(let e=0;e<a.length;e++)te(a[e],i);O.projectionMatrix.copy(T.projectionMatrix),O.projectionMatrixInverse.copy(T.projectionMatrixInverse),w===null&&e.isPerspectiveCamera&&(w={camera:e,fov:e.fov,zoom:e.zoom}),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=oi*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,O,i)},this.getCamera=function(){return O},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(O)},this.getCameraTexture=function(e){return g[e]};let ne=null,re=new d_;re.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==O.cameras.length&&(O.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=D[n];o===void 0&&(o=new ug,o.layers.enable(n),o.viewport=new pa,D[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(O.matrix.copy(o.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),i===!0&&O.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new gp,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}ne&&ne(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}),this.setAnimationLoop=function(e){ne=e},this.dispose=function(){}}},eb=new q,tb=new G;tb.set(-1,0,0,0,1,0,0,0,1);function nb(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(eb.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(tb),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,im(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,i,a,o,s){i.isNodeMaterial?i.uniformsNeedUpdate=!1:i.isMeshBasicMaterial?r(e,i):i.isMeshLambertMaterial?(r(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshToonMaterial?(r(e,i),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,i)):i.isMeshPhongMaterial?(r(e,i),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshStandardMaterial?(r(e,i),function(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}(e,i),i.isMeshPhysicalMaterial&&function(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}(e,i,s)):i.isMeshMatcapMaterial?(r(e,i),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,i)):i.isMeshDepthMaterial?r(e,i):i.isMeshDistanceMaterial?(r(e,i),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,i)):i.isMeshNormalMaterial?r(e,i):i.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,i),i.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,i)):i.isPointsMaterial?function(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i,a,o):i.isSpriteMaterial?function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i):i.isShadowMaterial?(e.color.value.copy(i.color),e.opacity.value=i.opacity):i.isShaderMaterial&&(i.uniformsNeedUpdate=!1)}}}function rb(e,t,n,r){let i={},a={};function o(t,n,r,i){if(function(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)c(i[n],e,n)===!0&&(t=!0);return t}return c(i,r,a)}(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=l(i,!0);s(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else s(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function s(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function c(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function l(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?B(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):B(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function u(t){let n=t.target;n.removeEventListener(`dispose`,u),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(function(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=l(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,u));let d=s.program;r.updateUBOMapping(n,d);let f=t.render.frame;a[n.id]!==f&&(function(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)o(t[n],e,n,a);else o(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}(n),a[n.id]=f)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var ib=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ab=null,ob=class{constructor(e={}){let{canvas:t=function(){let e=mr(`canvas`);return e.style.display=`block`,e}(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=N}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([tt,et,ge]),g=new Set([N,ie,ne,se,ae,oe]),_=new Uint32Array(4),v=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},b=null,x=null,S=[],C=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,D=!1,O=null,k=null,j=null,ee=null;this._outputColorSpace=sr;let te=0,re=0,P=null,ce=-1,le=null,ue=new pa,de=new pa,fe=null,pe=new J(0),me=0,he=t.width,nt=t.height,rt=1,it=null,at=null,ot=new pa(0,0,he,nt),st=new pa(0,0,he,nt),ct=!1,lt=new lp,ut=new dp,dt=!1,ft=!1,pt=new q,mt=new W,ht=new pa,gt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},_t=!1;function en(){return P===null?rt:1}let I=n;function tn(e,n){return t.getContext(e,n)}let nn,rn,L,an,R,z,on,sn,cn,ln,un,dn,fn,pn,mn,hn,gn,_n,er,tr,nr,rr,ir;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,cr,!1),t.addEventListener(`webglcontextrestored`,lr,!1),t.addEventListener(`webglcontextcreationerror`,ur,!1),I===null){let t=`webgl2`;if((I=tn(t,e))===null)throw tn(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}ar()}catch(e){throw t.removeEventListener(`webglcontextlost`,cr,!1),t.removeEventListener(`webglcontextrestored`,lr,!1),t.removeEventListener(`webglcontextcreationerror`,ur,!1),V(`WebGLRenderer: `+e.message),e}function ar(){nn=new o0(I),nn.init(),nr=new p6(I,nn),rn=new f1(I,nn,e,nr),L=new d6(I,nn),rn.reversedDepthBuffer&&d&&L.buffers.depth.setReversed(!0),k=I.createFramebuffer(),j=I.createFramebuffer(),ee=I.createFramebuffer(),an=new l0(I),R=new u3,z=new f6(I,nn,L,R,rn,nr,an),on=new a0(E),sn=new f_(I),rr=new u1(I,sn),cn=new s0(I,sn,an,rr),ln=new d0(I,cn,sn,rr,an),_n=new u0(I,rn,z),mn=new p1(R),un=new l3(E,on,nn,rn,rr,mn),dn=new nb(E,R),fn=new m3,pn=new n6(nn),gn=new l1(E,on,L,ln,p,s),hn=new u6(E,ln,rn),ir=new rb(I,an,rn,L),er=new d1(I,nn,an),tr=new c0(I,nn,an),an.programs=un.programs,E.capabilities=rn,E.extensions=nn,E.properties=R,E.renderLists=fn,E.shadowMap=hn,E.state=L,E.info=an}m!==1009&&(w=new p0(m,t.width,t.height,o,r,i));let or=new _6(E,I);function cr(e){e.preventDefault(),gr(`WebGLRenderer: Context Lost.`),D=!0}function lr(){gr(`WebGLRenderer: Context Restored.`),D=!1;let e=an.autoReset,t=hn.enabled,n=hn.autoUpdate,r=hn.needsUpdate,i=hn.type;ar(),an.autoReset=e,hn.enabled=t,hn.autoUpdate=n,hn.needsUpdate=r,hn.type=i}function ur(e){V(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function dr(e){let t=e.target;t.removeEventListener(`dispose`,dr),function(e){(function(e){let t=R.get(e).programs;t!==void 0&&(t.forEach(function(e){un.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&un.releaseShaderCache(e)})(e),R.remove(e)}(t)}function fr(e,t,n,r){O!==null&&e.isNodeMaterial&&O.setObject(r,e),dt===!0&&mn.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,H(e,t,r),e.side=0,e.needsUpdate=!0,H(e,t,r),e.side=2):H(e,t,r)}this.xr=or,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let e=nn.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=nn.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return rt},this.setPixelRatio=function(e){e!==void 0&&e!==rt&&(rt=e,this.setSize(he,nt,!1))},this.getSize=function(e){return e.set(he,nt)},this.setSize=function(e,n,r=!0){or.isPresenting?B(`WebGLRenderer: Can't change size while VR device is presenting.`):(he=e,nt=n,t.width=Math.floor(e*rt),t.height=Math.floor(n*rt),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(he*rt,nt*rt).floor()},this.setDrawingBufferSize=function(e,n,r){he=e,nt=n,rt=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)V(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){B(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}w.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(ue)},this.getViewport=function(e){return e.copy(ot)},this.setViewport=function(e,t,n,r){e.isVector4?ot.set(e.x,e.y,e.z,e.w):ot.set(e,t,n,r),L.viewport(ue.copy(ot).multiplyScalar(en()).round())},this.getScissor=function(e){return e.copy(st)},this.setScissor=function(e,t,n,r){e.isVector4?st.set(e.x,e.y,e.z,e.w):st.set(e,t,n,r),L.scissor(de.copy(st).multiplyScalar(en()).round())},this.getScissorTest=function(){return ct},this.setScissorTest=function(e){L.setScissorTest(ct=e)},this.setOpaqueSort=function(e){it=e},this.setTransparentSort=function(e){at=e},this.getClearColor=function(e){return e.copy(gn.getClearColor())},this.setClearColor=function(){gn.setClearColor(...arguments)},this.getClearAlpha=function(){return gn.getClearAlpha()},this.setClearAlpha=function(){gn.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(P!==null){let t=P.texture.format;e=h.has(t)}if(e){let e=P.texture.type,t=g.has(e),n=gn.getClearColor(),r=gn.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,I.clearBufferuiv(I.COLOR,0,_)):(v[0]=i,v[1]=a,v[2]=o,v[3]=r,I.clearBufferiv(I.COLOR,0,v))}else r|=I.COLOR_BUFFER_BIT}t&&(r|=I.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&I.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),O=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,cr,!1),t.removeEventListener(`webglcontextrestored`,lr,!1),t.removeEventListener(`webglcontextcreationerror`,ur,!1),w!==null&&w.dispose(),gn.dispose(),fn.dispose(),pn.dispose(),z.dispose(),R.dispose(),on.dispose(),ln.dispose(),cn.dispose(),rr.dispose(),ir.dispose(),un.dispose(),or.dispose(),or.removeEventListener(`sessionstart`,_r),or.removeEventListener(`sessionend`,ei),ti.stop()},this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=gt);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=function(e,t,n,r,i){t.isScene!==!0&&(t=gt),z.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=P===null?E.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:K.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=on.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(h=E.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=R.get(r),b=x.state.lights;if(dt===!0&&(ft===!0||e!==le)){let t=e===le&&r.id===ce;mn.setState(r,e,t)}let S=!1,C=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==b.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?S=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==mn.numPlanes||v.numIntersection!==mn.numIntersection)?S=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===si(x.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(C=!0):S=!0:S=!0:(S=!0,v.__version=r.version);let w=v.currentProgram;(S===!0||C===!0)&&(w=C===!0?function(e,t,n,r,i){let a=R.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=H(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}(r,t,i,s,h):H(r,t,i),O&&r.isNodeMaterial&&O.onUpdateProgram(r,w,v));let D=!1,k=!1,j=!1,M=w.getUniforms(),N=v.uniforms;if(L.useProgram(w.program)&&(j=k=D=!0),r.id!==ce&&(ce=r.id,k=!0),D||le!==e){L.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),M.setValue(I,`projectionMatrix`,e.projectionMatrix),M.setValue(I,`viewMatrix`,e.matrixWorldInverse);let t=M.map.cameraPosition;t!==void 0&&t.setValue(I,mt.setFromMatrixPosition(e.matrixWorld)),rn.logarithmicDepthBuffer&&M.setValue(I,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&M.setValue(I,`isOrthographic`,e.isOrthographicCamera===!0),le!==e&&(le=e,j=k=!0)}if(v.needsLights&&(b.state.sunShadowMap.length>0&&M.setValue(I,`sunShadowMap`,b.state.sunShadowMap,z),b.state.directionalShadowMap.length>0&&M.setValue(I,`directionalShadowMap`,b.state.directionalShadowMap,z),b.state.spotShadowMap.length>0&&M.setValue(I,`spotShadowMap`,b.state.spotShadowMap,z),b.state.pointShadowMap.length>0&&M.setValue(I,`pointShadowMap`,b.state.pointShadowMap,z)),i.isSkinnedMesh){M.setOptional(I,i,`bindMatrix`),M.setOptional(I,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),M.setValue(I,`boneTexture`,e.boneTexture,z))}i.isBatchedMesh&&(M.setOptional(I,i,`batchingTexture`),M.setValue(I,`batchingTexture`,i._matricesTexture,z),M.setOptional(I,i,`batchingIdTexture`),M.setValue(I,`batchingIdTexture`,i._indirectTexture,z),M.setOptional(I,i,`batchingColorTexture`),i._colorsTexture!==null&&M.setValue(I,`batchingColorTexture`,i._colorsTexture,z));let ee=n.morphAttributes;if((ee.position!==void 0||ee.normal!==void 0||ee.color!==void 0)&&_n.update(i,n,w),(k||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,M.setValue(I,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(N.envMapIntensity.value=t.environmentIntensity),N.dfgLUT!==void 0&&(N.dfgLUT.value=(ab===null&&(ab=new mf(ib,16,16,_e,F),ab.name=`DFG_LUT`,ab.minFilter=A,ab.magFilter=A,ab.wrapS=T,ab.wrapT=T,ab.generateMipmaps=!1,ab.needsUpdate=!0),ab)),k){if(M.setValue(I,`toneMappingExposure`,E.toneMappingExposure),v.needsLights&&function(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}(N,j),a&&r.fog===!0&&dn.refreshFogUniforms(N,a),dn.refreshMaterialUniforms(N,r,rt,nt,x.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=y,t=0;for(let n of x.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;N.probesSH.value=e.textures,N.probesMin.value=e.min,N.probesMax.value=e.max,N.probesResolution.value=e.resolution,N.probesIntensity.value=e.intensity}n4.upload(I,ci(v),N,z)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(n4.upload(I,ci(v),N,z),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&M.setValue(I,`center`,i.center),M.setValue(I,`modelViewMatrix`,i.modelViewMatrix),M.setValue(I,`normalMatrix`,i.normalMatrix),M.setValue(I,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];ir.update(n,w),ir.bind(n,w)}}return w}(e,t,n,r,i);L.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=cn.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;rr.setup(i,r,s,n,c);let h,g=er;if(c!==null&&(h=sn.get(c),(g=tr).setIndex(h)),i.isMesh)r.wireframe===!0?(L.setLineWidth(r.wireframeLinewidth*en()),g.setMode(I.LINES)):g.setMode(I.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),L.setLineWidth(e*en()),i.isLineSegments?g.setMode(I.LINES):i.isLineLoop?g.setMode(I.LINE_LOOP):g.setMode(I.LINE_STRIP)}else i.isPoints?g.setMode(I.POINTS):i.isSprite&&g.setMode(I.TRIANGLES);if(i.isBatchedMesh){if(nn.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?sn.get(c).bytesPerElement:1,o=R.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(I,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)},this.compile=function(e,t,n=null){n===null&&(n=e),O!==null&&O.renderStart(e,t,n),x=pn.get(n),x.init(t),C.push(x),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),x.setupLights(),O!==null&&O.updateLights(x.state.lightsArray),ft=this.localClippingEnabled,(dt=mn.init(this.clippingPlanes,ft))===!0&&mn.setGlobalState(this.clippingPlanes,t),O!==null&&hn.render(x.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];fr(o,n,t,e),r.add(o)}else fr(i,n,t,e),r.add(i)}}),x=C.pop(),O!==null&&O.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=R.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}nn.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let hr=null;function _r(){ti.stop()}function ei(){ti.start()}let ti=new d_;function ni(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)x.pushLight(e),e.castShadow&&x.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?ut:lt;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&ht.setFromMatrixPosition(e.matrixWorld).applyMatrix4(pt);let i=ln.update(e),a=e.material;a.visible&&b.push(e,i,a,n,ht.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?ut:lt;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=ln.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),ht.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),ht.copy(e.boundingSphere.center)),ht.applyMatrix4(e.matrixWorld).applyMatrix4(pt)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&b.push(e,i,c,n,ht.z,s,t)}}else a.visible&&b.push(e,i,a,n,ht.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)ni(i[e],t,n,r)}function ri(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;x.setupLightsView(n),dt===!0&&mn.setGlobalState(E.clippingPlanes,n),r&&L.viewport(ue.copy(r)),i.length>0&&ai(i,t,n),a.length>0&&ai(a,t,n),o.length>0&&ai(o,t,n),L.buffers.depth.setTest(!0),L.buffers.depth.setMask(!0),L.buffers.color.setMask(!0),L.setPolygonOffset(!1)}function ii(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[r.id]===void 0){let e=nn.has(`EXT_color_buffer_half_float`)||nn.has(`EXT_color_buffer_float`);x.state.transmissionRenderTarget[r.id]=new ha(1,1,{generateMipmaps:!0,type:e?F:N,minFilter:M,samples:Math.max(4,rn.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:K.workingColorSpace})}let a=x.state.transmissionRenderTarget[r.id],o=r.viewport||ue;a.setSize(o.z*E.transmissionResolutionScale,o.w*E.transmissionResolutionScale);let s=E.getRenderTarget(),c=E.getActiveCubeFace(),l=E.getActiveMipmapLevel();E.setRenderTarget(a),E.getClearColor(pe),(me=E.getClearAlpha())<1&&E.setClearColor(0xffffff,.5),E.clear(),_t&&gn.render(n);let u=E.toneMapping;E.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),x.setupLightsView(r),dt===!0&&mn.setGlobalState(E.clippingPlanes,r),ai(e,n,r),z.updateMultisampleRenderTarget(a),z.updateRenderTargetMipmap(a),nn.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,oi(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(z.updateMultisampleRenderTarget(a),z.updateRenderTargetMipmap(a))}E.setRenderTarget(s,c,l),E.setClearColor(pe,me),d!==void 0&&(r.viewport=d),E.toneMapping=u}function ai(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&oi(o,t,n,s,l,c)}}function oi(e,t,n,r,i,a){O!==null&&i.isNodeMaterial&&O.setObject(e,i),e.onBeforeRender(E,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(E,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,E.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,E.renderBufferDirect(n,t,r,i,e,a),i.side=2):E.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(E,t,n,r,i,a)}function si(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function H(e,t,n){t.isScene!==!0&&(t=gt);let r=R.get(e),i=x.state.lights,a=x.state.shadowsArray,o=i.state.version,s=un.getParameters(e,i.state,a,t,n,x.state.lightProbeGridArray),c=un.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=on.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,dr),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return li(e,s),d}else s.uniforms=un.getUniforms(e),O!==null&&e.isNodeMaterial&&O.build(e,n,s),e.onBeforeCompile(s,E),d=un.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=mn.uniform),li(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=si(x.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function ci(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=n4.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function li(e,t){let n=R.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function ui(e){let t=R.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=rn.textureFormatReadable(e.format),t.__typeReadable=rn.textureTypeReadable(e.type)),t}ti.setAnimationLoop(function(e){hr&&hr(e)}),typeof self<`u`&&ti.setContext(self),this.setAnimationLoop=function(e){hr=e,or.setAnimationLoop(e),e===null?ti.stop():ti.start()},or.addEventListener(`sessionstart`,_r),or.addEventListener(`sessionend`,ei),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){V(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(D===!0)return;O!==null&&O.renderStart(e,t);let n=or.enabled===!0&&or.isPresenting===!0,r=w!==null&&(P===null||n)&&w.begin(E,P);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),or.enabled===!0&&or.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(or.cameraAutoUpdate===!0&&or.updateCamera(t),t=or.getCamera()),e.isScene===!0&&e.onBeforeRender(E,e,t,P),x=pn.get(e,C.length),x.init(t),x.state.textureUnits=z.getTextureUnits(),C.push(x),pt.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?ut.setFromArrayCamera(t):lt.setFromProjectionMatrix(pt,pr,t.reversedDepth),ft=this.localClippingEnabled,dt=mn.init(this.clippingPlanes,ft),b=fn.get(e,S.length),b.init(),S.push(b),this.info.render.frame++,or.enabled===!0&&or.isPresenting===!0){let e=E.xr.getDepthSensingMesh();e!==null&&ni(e,t,-1/0,E.sortObjects)}ni(e,t,0,E.sortObjects),b.finish(),O!==null&&O.updateLights(x.state.lightsArray),E.sortObjects===!0&&b.sort(it,at),(_t=or.enabled===!1||or.isPresenting===!1||or.hasDepthSensing()===!1)&&gn.addToRenderList(b,e),this.info.autoReset===!0&&this.info.reset(),dt===!0&&mn.beginShadows();let i=x.state.shadowsArray;if(hn.render(i,e,t),dt===!0&&mn.endShadows(),(r&&w.hasRenderPass())===!1){let n=b.opaque,r=b.transmissive;if(x.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)ii(n,r,e,i[t]);_t&&gn.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];ri(b,e,n,n.viewport)}}else r.length>0&&ii(n,r,e,t),_t&&gn.render(e),ri(b,e,t)}P!==null&&re===0&&(z.updateMultisampleRenderTarget(P),z.updateRenderTargetMipmap(P)),r&&w.end(E),e.isScene===!0&&e.onAfterRender(E,e,t),rr.resetDefaultState(),ce=-1,le=null,C.pop(),C.length>0?(x=C[C.length-1],z.setTextureUnits(x.state.textureUnits),dt===!0&&mn.setGlobalState(E.clippingPlanes,x.state.camera)):x=null,S.pop(),b=S.length>0?S[S.length-1]:null,O!==null&&O.renderEnd()},this.getActiveCubeFace=function(){return te},this.getActiveMipmapLevel=function(){return re},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(e,t,n){let r=R.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),R.get(e.texture).__webglTexture=t,R.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=R.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){P=e,te=t,re=n;let r=null,i=!1,a=!1;if(e){let o=R.get(e);if(o.__useDefaultFramebuffer!==void 0){L.bindFramebuffer(I.FRAMEBUFFER,o.__webglFramebuffer),ue.copy(e.viewport),de.copy(e.scissor),fe=e.scissorTest,L.viewport(ue),L.scissor(de),L.setScissorTest(fe),ce=-1;return}if(o.__webglFramebuffer===void 0)z.setupRenderTarget(e);else if(o.__hasExternalTextures)z.rebindTextures(e,R.get(e.texture).__webglTexture,R.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&R.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);z.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=R.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&z.useMultisampledRTT(e)===!1?R.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,ue.copy(e.viewport),de.copy(e.scissor),fe=e.scissorTest}else ue.copy(ot).multiplyScalar(rt).round(),de.copy(st).multiplyScalar(rt).round(),fe=ct;if(n!==0&&(r=k),L.bindFramebuffer(I.FRAMEBUFFER,r)&&L.drawBuffers(e,r),L.viewport(ue),L.scissor(de),L.setScissorTest(fe),i){let r=R.get(e.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a)for(let r=0;r<e.textures.length;r++){let i=R.get(e.textures[r]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+r,i.__webglTexture,n,t)}else if(e!==null&&n!==0){let t=R.get(e.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,t.__webglTexture,n)}ce=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){V(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=R.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=L.getBoundFramebuffer(I.READ_FRAMEBUFFER);L.bindFramebuffer(I.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+s);let u=ui(o);if(u.__formatReadable===!1){V(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){V(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&I.readPixels(t,n,r,i,nr.convert(c),nr.convert(l),a)}finally{L.bindFramebuffer(I.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=R.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=L.getBoundFramebuffer(I.READ_FRAMEBUFFER);L.bindFramebuffer(I.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+s);let f=ui(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,p),I.bufferData(I.PIXEL_PACK_BUFFER,a.byteLength,I.STREAM_READ),I.readPixels(t,n,r,i,nr.convert(u),nr.convert(d),0),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),L.bindFramebuffer(I.READ_FRAMEBUFFER,o);let m=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await function(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}(I,m,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,p),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,a),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),I.deleteBuffer(p),I.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;z.setTexture2D(e,0),L.activeTexture(I.TEXTURE0),I.copyTexSubImage2D(I.TEXTURE_2D,n,0,0,o,s,i,a),L.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=nr.convert(t.format),_=nr.convert(t.type),v;t.isData3DTexture?(z.setTexture3D(t,0),v=I.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(z.setTexture2DArray(t,0),v=I.TEXTURE_2D_ARRAY):(z.setTexture2D(t,0),v=I.TEXTURE_2D),L.activeTexture(I.TEXTURE0),L.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,t.flipY),L.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),L.pixelStorei(I.UNPACK_ALIGNMENT,t.unpackAlignment);let y=L.getParameter(I.UNPACK_ROW_LENGTH),b=L.getParameter(I.UNPACK_IMAGE_HEIGHT),x=L.getParameter(I.UNPACK_SKIP_PIXELS),S=L.getParameter(I.UNPACK_SKIP_ROWS),C=L.getParameter(I.UNPACK_SKIP_IMAGES);L.pixelStorei(I.UNPACK_ROW_LENGTH,h.width),L.pixelStorei(I.UNPACK_IMAGE_HEIGHT,h.height),L.pixelStorei(I.UNPACK_SKIP_PIXELS,l),L.pixelStorei(I.UNPACK_SKIP_ROWS,u),L.pixelStorei(I.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=R.get(e),r=R.get(t),h=R.get(n.__renderTarget),g=R.get(r.__renderTarget);L.bindFramebuffer(I.READ_FRAMEBUFFER,h.__webglFramebuffer),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,R.get(e).__webglTexture,i,d+n),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,R.get(t).__webglTexture,a,m+n)),I.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,I.DEPTH_BUFFER_BIT,I.NEAREST);L.bindFramebuffer(I.READ_FRAMEBUFFER,null),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||R.has(e)){let n=R.get(e),r=R.get(t);L.bindFramebuffer(I.READ_FRAMEBUFFER,j),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,ee);for(let e=0;e<c;e++)w?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,n.__webglTexture,i),T?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,r.__webglTexture,a),i===0?T?I.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):I.copyTexSubImage2D(v,a,f,p,l,u,o,s):I.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,I.COLOR_BUFFER_BIT,I.NEAREST);L.bindFramebuffer(I.READ_FRAMEBUFFER,null),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?I.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?I.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):I.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):I.texSubImage2D(I.TEXTURE_2D,a,f,p,o,s,g,_,h);L.pixelStorei(I.UNPACK_ROW_LENGTH,y),L.pixelStorei(I.UNPACK_IMAGE_HEIGHT,b),L.pixelStorei(I.UNPACK_SKIP_PIXELS,x),L.pixelStorei(I.UNPACK_SKIP_ROWS,S),L.pixelStorei(I.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&I.generateMipmap(v),L.unbindTexture()},this.initRenderTarget=function(e){R.get(e).__webglFramebuffer===void 0&&z.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?z.setTextureCube(e,0):e.isData3DTexture?z.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?z.setTexture2DArray(e,0):z.setTexture2D(e,0),L.unbindTexture()},this.resetState=function(){te=0,re=0,P=null,L.reset(),rr.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return pr}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=K._getDrawingBufferColorSpace(e),t.unpackColorSpace=K._getUnpackColorSpace()}},sb=`#ffda0a`,cb=`#dd0b14`,Z=`#ffffff`,lb=new W(0,-1,0);function ub(e,t,n,r,i,a,o=700){e.font=o+` `+i+`px Arial, sans-serif`,e.fillStyle=Z,e.textAlign=`center`,e.textBaseline=`middle`,e.fillText(t,n,r,a)}function db(e,t){e.save(),e.scale(t,t),e.beginPath(),e.arc(0,0,1,0,Math.PI*2),e.fillStyle=Z,e.fill(),e.beginPath(),e.arc(0,0,.94,0,Math.PI*2),e.fillStyle=`#0068b6`,e.fill(),e.clip(),e.transform(1,0,-.35,1,0,0),e.fillStyle=Z,e.fillRect(-.64,-1,.2,1.45),e.fillRect(-.44,-.44,.31,.1),e.fillRect(-.31,-.44,.2,.89),e.fillRect(.07,-.44,.2,1.44),e.fillRect(.27,-.44,.31,.1),e.fillRect(.27,.34,.31,.1),e.fillRect(.4,-.44,.2,.88),e.restore()}function fb(e,t){e.save(),e.scale(t,t),e.beginPath(),e.arc(0,.05,.94,Math.PI-.19,Math.PI*2+.19),e.lineTo(.62,.49),e.lineTo(.58,.84),e.lineTo(-.58,.84),e.lineTo(-.62,.49),e.closePath(),e.fillStyle=sb,e.fill(),e.strokeStyle=Z,e.lineWidth=.23,e.stroke(),e.strokeStyle=cb,e.lineWidth=.125,e.stroke(),e.fillStyle=cb;for(let t=-3;t<=3;t++){e.beginPath(),e.moveTo(t*.09,.47);for(let n of[t*.43+.05,t*.43-.05])e.lineTo(.94*Math.sin(n),.05-.94*Math.cos(n));e.fill()}e.restore()}function pb(e){e.beginPath(),e.moveTo(-12,-13),e.quadraticCurveTo(0,-17,12,-13),e.quadraticCurveTo(12,10,0,16),e.quadraticCurveTo(-12,10,-12,-13),e.fillStyle=sb,e.fill(),e.lineWidth=1,e.strokeStyle=`#121212`,e.stroke(),[`#00834d`,Z,cb].forEach((t,n)=>{e.fillStyle=t,e.fillRect(-10+6.66*n,-12,6.66,2)}),e.fillStyle=`#121212`,e.beginPath(),e.moveTo(-2,-9.5),e.lineTo(-2.1,-8),e.lineTo(-4,-6.5),e.lineTo(-4,-5.6),e.lineTo(-1.3,-6),e.lineTo(-2.7,-3.4),e.lineTo(-5.7,-4.1),e.lineTo(-8,-1),e.lineTo(-7.6,.6),e.lineTo(-5.4,-2.9),e.lineTo(-4,-2),e.lineTo(-5.7,-2),e.lineTo(-5.5,1.5),e.lineTo(-4.7,2.4),e.lineTo(-4.7,-.8),e.lineTo(-2.6,-.3),e.quadraticCurveTo(-1.8,3,1.5,3.5),e.lineTo(-2.9,4.4),e.lineTo(-4.7,6.4),e.lineTo(-2.9,5.6),e.lineTo(1.6,4.7),e.lineTo(.2,7.4),e.lineTo(-.2,9),e.lineTo(2.7,6.6),e.lineTo(3.6,4.2),e.bezierCurveTo(9.1,3.7,5.4,-3,7.6,-3.7),e.bezierCurveTo(4.1,-2.2,8.1,2.6,4.4,2.8),e.quadraticCurveTo(4.4,.7,1.2,-1.5),e.bezierCurveTo(-.8,-3.4,6.2,-6.6,-2,-9.5),e.fill(),e.font=`italic bold 4px serif`,e.textAlign=`center`,e.textBaseline=`middle`,e.fillText(`S`,-3.4,8.9),e.fillText(`F`,3.4,8.9)}function mb(e,t,n){e.beginPath();for(let[t,r]of n)e.lineTo(t,r);e.closePath(),e.fillStyle=t,e.fill()}function hb(e,t,n,r){e.save(),e.translate(t,n),e.scale(r,r),e.fillStyle=Z,e.beginPath(),e.ellipse(0,.42,1,.46,0,0,Math.PI*2),e.fill();for(let t=-1;t<=1;t++)e.save(),e.translate(.36*t,t?.21:-.14),e.beginPath(),e.moveTo(-.08,-.9),e.bezierCurveTo(-.15,-.45,.6,.06,.11,.56),e.bezierCurveTo(.14,.19,-.58,-.39,-.08,-.9),e.fill(),e.restore();e.restore()}function gb(e,t,n,r){e.save(),e.translate(t,n),e.scale(r,r),ub(e,`aws`,0,-.18,1.16,2,500),e.beginPath(),e.moveTo(-.96,.21),e.quadraticCurveTo(-.2,.84,.82,.41),e.lineWidth=.08,e.strokeStyle=Z,e.stroke(),mb(e,Z,[[.62,.28],[.99,.25],[.88,.55]]),e.restore()}function _b(e){e.translate(0,-4),e.beginPath(),e.arc(-10,0,5.9,0,Math.PI*2),e.strokeStyle=Z,e.lineWidth=2.1,e.stroke();for(let[t,n]of[[-10,-4.5],[-12.1,-.8],[-7.9,-.8]])mb(e,Z,[[t,n],[t+2,n+3.5],[t-2,n+3.5]]);for(let t of[-2.5,.8,4.1])mb(e,Z,[[t,6.7],[t,-4.6],[t+2.7,-6.7],[t+2.7,6.7]]);e.beginPath(),e.moveTo(7.5,-4),e.lineTo(10,-6.7),e.lineTo(13,-6.7),e.bezierCurveTo(19,-6.7,19,.9,13,1.2),e.lineTo(18,6.7),e.lineTo(14.2,6.7),e.lineTo(7.5,.6),e.lineTo(7.5,-1.3),e.lineTo(13,-1.3),e.bezierCurveTo(15,-1.3,15,-4,13,-4),e.closePath(),e.fillStyle=Z,e.fill()}function e8(e){gb(e,0,-63,14),e.beginPath(),e.arc(-18,-38,4.3,0,Math.PI*2),e.strokeStyle=Z,e.lineWidth=1,e.stroke(),ub(e,`Palantir`,5,-38,10.5,35,500),ub(e,`PIRELLI`,0,-11,11,41,900),e.fillRect(-20,-20,40,2.3),e.fillRect(-20,-18,2.5,9),hb(e,0,13,8),ub(e,`Santander`,0,27,10,46,500),e.translate(0,69),e.scale(.34,.38),pb(e)}function t8(e,t){e.rotate(t*Math.PI/2),ub(e,`Bitdefender`,t*12,0,7.8,36,600),e.beginPath(),e.arc(t*12-22,0,3.2,0,Math.PI*2),e.strokeStyle=Z,e.lineWidth=.75,e.stroke(),ub(e,`B`,t*12-22,0,5,4),e.translate(-t*37,0),e.rotate(-t*Math.PI/2),e.font=`italic 4px cursive`,e.fillText(`Ray-Ban`,0,0,12)}function n8(e,t){let n=t<0;e(n?1126:1122,391,[280,-52,50+t*148],0,184,82,e=>{e.rotate(-t*.29),ub(e,`HCLSoftware`,0,0,19,144)}),e(n?1163:1164,393,[251,-74,50+t*108],0,128,42,e=>{e.rotate(-t*.09),ub(e,`V-Power`,11,0,17,77),e.translate(-41,0),fb(e,10)}),e(n?1167:1168,395,[210,-80,50+t*143],0,218,63,e=>{mb(e,Z,[[-t*98,15],[-t*98,1],[t*54,-28],[t*98,15]]),e.translate(t*12,-2),db(e,14)}),e(n?1169:1170,n?397:398,[216,-81,50+t*276],t,83,96,e=>{mb(e,cb,[[t*30,-42],[t*30,36],[-t*30,36]]),hb(e,t*10,13,15)}),e(n?1231:1241,n?421:416,[-120,n?-117:-120,50+t*41],t,57,38,_b),e(n?1254:1250,424,[-91,-149,50+t*54],t,77,17,e=>{mb(e,sb,[[-6,-4],[-2,-8],[4,-8],[1,-4]]),mb(e,Z,[[-6,8],[-2,4],[4,4],[1,8]]),ub(e,`RICHARD MILLE`,0,0,7.8,67,700)}),e(n?1261:1256,n?426:425,[-20,-190,50+t*190],0,54,54,e=>db(e,21))}function r8(e,t){let n=t<0?1119:1120;e(n,t<0?377:378,[-1161,-157,50+t*110],-t,38,64,e=>{e.rotate(-t*Math.PI/2),ub(e,`B&O`,0,0,22,50,400)}),e(n,378,[-1142,-190,50+t*110],t,94,19,e=>{e.fillStyle=cb,e.fillRect(-44,-7.5,88,15),e.scale(1,.82),ub(e,`V-Power`,10,0,14,58),e.translate(-32,0),fb(e,7)}),e(t<0?1090:1093,378,[-1154,-230,50+t*70],0,140,46,e=>{mb(e,Z,[[-t*66,-14],[t*35,-14],[t*63,14],[-t*66,14]]),db(e,12)}),e(t<0?1097:1098,378,[-1107,-199,50+t*70],0,126,20,e=>{e.fillStyle=sb,e.fillRect(-57,-5,114,4),e.fillStyle=Z,e.fillRect(-57,1,114,3)}),e(n,378,[-1166,-147,50+t*110],t,42,42,e=>db(e,16))}function i8(e,t){let n=t<0,r=n?433:448,i=50+t*61;e(n?1273:1309,r,[-599,-175,i],0,60,136,e=>{e.save(),e.translate(-t*15,52),e.rotate(-t*Math.PI/2),gb(e,0,0,9),e.restore();for(let[n,r]of[[0,sb],[7,Z]])e.strokeStyle=r,e.lineWidth=5.6,e.beginPath(),e.moveTo(t*(15+n),-31),e.quadraticCurveTo(t*(15+n),-2,t*(23+n*.5),31),e.stroke()}),e(n?1269:1303,r,[-739,-175,i],0,60,136,e=>{e.fillStyle=sb,e.fillRect(15*t-2.8,-31,5.6,62),e.fillStyle=Z,e.fillRect(22*t-2.8,-31,5.6,62),e.transform(1,-.16*t,0,1,0,0);for(let n=-27;n<=20;n+=15){let r=e.createLinearGradient(-17,0,10,0);r.addColorStop(t>0?0:1,`#2c000600`),r.addColorStop(+(t>0),`#590108`),e.fillStyle=r,e.fillRect(t>0?-9:-10,n,19,7)}}),e(n?1270:1304,r,[-917,-170,50+t*68],0,54,216,e=>{e.fillStyle=sb,e.fillRect(9*t-2.5,-92,5,188),e.fillStyle=Z,e.fillRect(16*t-2.5,-92,5,188),e.translate(-t*1.2,28),e.rotate(-t*Math.PI/2),hb(e,-34,-1,5.2),ub(e,`Santander`,6,0,11.6,62,500)}),e(n?1330:1331,451,[-665,-204,50+t*40],t,56,54,e=>{e.scale(1,.94),db(e,22)})}function a8(e,t){let n=t<0;e(n?774:764,n?279:245,[-618,-119,50+t*120],0,59,202,e=>{mb(e,cb,[[-t*27,97],[t*27,97],[t*27,80],[-t*27,16]]),mb(e,Z,[[-t*27,30],[t*6,97],[t*14,97],[-t*27,41]]),mb(e,sb,[[-t*27,42],[t*4,97],[-t*3,97],[-t*27,54]])}),e(n?914:828,n?306:271,[-265,-45,50+t*190],t,46,44,e=>{e.scale(.9,1),db(e,16)}),e(n?1361:1362,337,[n?-281:-261,-139,50+t*97],t,31,37,pb),e(n?1011:945,n?322:345,[-501,-77,50+t*205],t,222,94,e=>{e.save(),e.translate(t*65,0),fb(e,34),e.restore(),e.transform(1,0,-.11*t,1,-64*t,-23),e.fillStyle=Z,e.fillRect(-5,-15,10,33),e.fillStyle=sb,e.fillRect(-5-14*t,-15,10,31)}),e(n?1013:946,n?323:346,[-735,-103,50+t*192],t,206,56,e=>{ub(e,`CEVA`,-t*79,3,11,33,500),ub(e,`LOGISTICS`,-t*79,10,3.4,24,600),e.translate(-t*13,3),e.rotate(-.24),e.font=`italic 700 22px "Snell Roundhand", "Brush Script MT", cursive`,e.fillText(`Ray-Ban`,0,0,77)}),e(n?1012:947,n?323:346,[-753,-46,50+t*177],t,174,52,e=>{e.rotate(-t*.17),e.fillStyle=`#212125`,e.fillRect(-74,-7,150,14),ub(e,`VISTAJET    SKF    NGK    MAHLE    brembo`,0,0,6.2,126)}),e(n?984:965,n?331:354,[-443,-155,50+t*180],0,56,75,e=>{for(let[n,r]of[[0,sb],[11,Z]])e.strokeStyle=r,e.lineWidth=7,e.beginPath(),e.moveTo(-t*24,-19+n),e.quadraticCurveTo(0,-17+n,t*22,8+n),e.stroke()})}var o8=`#ffe237`,s8=2*Math.PI;function c8(e,t,n,r,i=0,a=s8){e.beginPath(),e.arc(0,0,t,i,a),e.strokeStyle=r,e.lineWidth=n,e.stroke()}function l8(e){c8(e,49,26,`#e11516`),c8(e,43,4.4,o8),c8(e,36.7,2.5,`#ffffff`),e.fillStyle=`#101013`;for(let t=0;t<8;t++){let n=(t+.5)*s8/8;e.beginPath(),e.arc(Math.cos(n)*57,Math.sin(n)*57,3.8,0,s8),e.fill()}}function u8(e){function t(t,n,r,i,a,o){e.font=`900 100px Arial, sans-serif`;for(let s=0;s<t.length;s++){let c=t===`PIRELLI`&&s===0;e.save(),e.rotate(n+(s-(t.length-1)/2)*r),e.translate(0,-85.8),e.transform(i,0,o,c?.129:a,0,0),e.fillText(t[s],0,0),e.restore()}}c8(e,89.7,5.4,o8,-.98,.55),c8(e,89.7,5.4,o8,Math.PI-.55,Math.PI+.98),e.fillStyle=o8,e.textAlign=`center`,e.textBaseline=`alphabetic`,c8(e,94,1.8,o8,-Math.PI/2-.25,-Math.PI/2+.25),t(`PIRELLI`,0,.071,.09,.086,0),t(`P ZERO`,Math.PI,.19,.21,.12,-.048)}function d8(e,t,n,r){let i=document.createElement(`canvas`);i.width=i.height=n;let a=i.getContext(`2d`),o=2*e.at(-1)[0];a.translate(n/2,n/2),a.scale(n/o,n/o),t(a);let s=new pp(i);s.colorSpace=sr,s.anisotropy=4;let c=new um({map:s,roughness:r,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetUnits:-1}),l=[],u=[],d=[];for(let[t,[n,r]]of e.entries())for(let e=0;e<48;e++){let i=s8*e/48,a=n*Math.cos(i),s=n*Math.sin(i);if(l.push(a,s,-r-.05),u.push(.5+a/o,.5-s/o),t>0){let n=t*48+e,r=t*48+(e+1)%48;d.push(n,n-48,r,r,n-48,r-48)}}let f=new _u;return f.setAttribute(`position`,new ru(l,3)),f.setAttribute(`uv`,new ru(u,2)),f.setIndex(d),f.computeVertexNormals(),new ff(f,c)}var f8={0:2303015,1:1135035,2:32835,4:0xd80508,14:0xffcd00,15:0xf8f7f4,19:0xdab781,25:0xff7800,27:0xb2da19,28:9667688,36:0xba0716,70:7222309,71:0xb3b7bc,72:6449008,321:3782835,494:0xbfc1c5};function p8([e,t,n,r,i,a,o,s,c,l,u,d]){return new q().set(r,i,a,e,o,s,c,t,l,u,d,n,0,0,0,1)}async function m8(e){var t;let n=await fetch((t=`data/`+e,globalThis.sf24Assets?.[t]??`./`+t));if(!n.ok)throw Error(`Could not load `+e);return e.endsWith(`.bin`)?new Response(n.body.pipeThrough(new DecompressionStream(`gzip`))).arrayBuffer():n.json()}async function h8(){let[e,t,n]=await Promise.all([`parts.json`,`parts.bin`,`car.json`].map(m8));for(let n of Object.values(e)){let e=new _u,r=new Int16Array(t,n.p,n.vertices*3);e.setAttribute(`position`,new eu(Float32Array.from(r,e=>e/64),3)),e.setAttribute(`normal`,new eu(new Int8Array(t,n.n,n.vertices*3),3,!0)),e.setIndex(new eu(new Uint16Array(t,n.i,n.count),1)),n.groups.forEach(([t,n],r)=>e.addGroup(t,n,r)),e.computeBoundingBox(),n.geometry=e}return{catalog:e,car:n}}var g8=new Map;function _8(e,t,n,r){let i=e.groups.map(e=>function(e,t){let n=e===`4410`,r=n?`rubber`:t;return g8.has(r)||g8.set(r,new um({color:n?1513498:f8[t]??0xa3a3a3,roughness:n?.61:t===494?.21:t===0?.365:.29,metalness:t===494?.78:.015,envMapIntensity:n?.5:.96})),g8.get(r)}(t,e[2]===16?n:e[2])),a=i.length===1?i[0]:i,o=r?new ap(e.geometry,a,r):new ff(e.geometry,a);return o.name=t,o.castShadow=o.receiveShadow=!0,o}var ex=JSON.parse(`[{"step":1,"camera":[0.58,-0.55,0.74],"parts":[{"id":"5780","color":0,"element":"6509233","m":[80,0,-20,1,0,0,0,1,0,0,0,1],"from":[0,-34,0],"start":0,"end":0.42},{"id":"2780","color":0,"element":"6279875","m":[70,-20,-140,1,0,0,0,1,0,0,0,1],"from":[-58,0,0],"start":0.37,"end":1}]},{"step":2,"camera":[0.53,-0.49,0.77,1.11],"parts":[{"id":"18654","color":72,"element":"6100030","m":[60,-20,-140,0,1,0,-1,0,0,0,0,1],"from":[-42,0,0],"start":0,"end":1}]},{"step":3,"camera":[0.57,-0.56,0.72,1.33],"parts":[{"id":"14720","color":72,"element":"6396959","m":[0,-40,0,0,-1,0,0,0,-1,1,0,0],"from":[0,-37,0],"start":0.23,"end":0.49},{"id":"32184","color":0,"element":"6276951","m":[40,0,0,1,0,0,0,0,-1,0,1,0],"from":[0,-48,0],"start":0.3,"end":0.54},{"id":"15462","color":70,"element":"6159763","m":[40,0,-20,-1,0,0,0,1,0,0,0,-1],"from":[-116,0,0],"start":0.54,"end":1}]},{"step":4,"camera":[0.58,-0.61,0.72],"parts":[{"id":"5780","color":0,"element":"6509233","m":[80,0,20,-1,0,0,0,1,0,0,0,-1],"from":[0,-26,40],"start":0.26,"end":0.75,"via":[[0.38,0,0,40],[0.6,0,0,40]]},{"id":"2780","color":0,"element":"6279875","m":[70,-20,140,1,0,0,0,1,0,0,0,1],"from":[-48,0,40],"start":0.36,"end":0.75,"via":[[0.48,0,0,40],[0.6,0,0,40]]},{"id":"18654","color":72,"element":"6100030","m":[60,-20,140,0,1,0,-1,0,0,0,0,1],"from":[-42,0,40],"start":0.48,"end":0.75,"via":[[0.6,0,0,40]]},{"id":"15462","color":70,"element":"6159763","m":[40,0,20,-1,0,0,0,1,0,0,0,-1],"from":[-116,0,0],"start":0.75,"end":1}]},{"step":5,"camera":[0.61,-0.65,0.68],"parts":[{"id":"42003","color":72,"element":"6273715","m":[60,0,-40,1,0,0,0,0,1,0,-1,0],"from":[52,0,0],"start":0,"end":1},{"id":"42003","color":72,"element":"6273715","m":[60,0,40,1,0,0,0,0,-1,0,1,0],"from":[52,0,0],"start":0.12,"end":1}]},{"step":6,"camera":[0.6,-0.58,0.7],"parts":[{"id":"59443","color":25,"element":"6143028","m":[90,0,-20,0,0,-1,0,1,0,1,0,0],"from":[19.75,-36,0],"start":0,"end":1,"via":[[0.45,19.75,0,0],[0.55,19.75,0,0]]},{"id":"59443","color":25,"element":"6143028","m":[90,0,20,0,0,-1,0,1,0,1,0,0],"from":[19.75,-36,0],"start":0.12,"end":1,"via":[[0.45,19.75,0,0],[0.55,19.75,0,0]]}]},{"step":7,"camera":[0.61,-0.5,0.72,1.16],"parts":[{"id":"14720","color":72,"element":"6396959","m":[160,-40,0,0,-1,0,0,0,-1,1,0,0],"from":[0,-80,0],"start":0,"end":0.68,"via":[[0.15,0,-52,0],[0.48,0,-52,0]]},{"id":"2780","color":0,"element":"6279875","m":[150,0,0,1,0,0,0,1,0,0,0,1],"from":[-44,-52,0],"start":0.14,"end":0.68,"via":[[0.31,0,-52,0],[0.48,0,-52,0]]},{"id":"32316","color":14,"element":"4142133","m":[140,-40,0,0,1,0,0,0,-1,-1,0,0],"from":[-42,-52,0],"start":0.31,"end":0.68,"via":[[0.48,0,-52,0]]},{"id":"32184","color":0,"element":"6276951","m":[120,0,0,1,0,0,0,0,-1,0,1,0],"from":[0,-47,0],"start":0.49,"end":0.68},{"id":"87083","color":72,"element":"6083620","m":[130,0,-20,1,0,0,0,1,0,0,0,1],"from":[96,0,0],"start":0.66,"end":1},{"id":"87083","color":72,"element":"6083620","m":[130,0,20,1,0,0,0,1,0,0,0,1],"from":[96,0,0],"start":0.71,"end":1}]},{"step":8,"camera":[0.54,-0.65,0.72,1.18],"parts":[{"id":"32278","color":0,"element":"4542573","m":[140,-20,-20,0,0,-1,1,0,0,0,-1,0],"from":[0,-44,-95],"start":0,"end":1,"via":[[0.2,0,0,-95],[0.55,0,0,-95]]},{"id":"6558","color":1,"element":"6299413","m":[160,-20,0,0,0,-1,0,1,0,1,0,0],"from":[0,0,-55],"start":0.21,"end":1,"via":[[0.55,0,0,-95]]},{"id":"6558","color":1,"element":"6299413","m":[0,-20,0,0,0,-1,0,1,0,1,0,0],"from":[0,0,-55],"start":0.28,"end":1,"via":[[0.55,0,0,-95]]}]},{"step":9,"camera":[0.6,-0.53,0.74,1.18],"parts":[{"id":"63869","color":0,"element":"6362991","m":[280,-20,-60,0,0,-1,0,1,0,1,0,0],"from":[0,-76,-120],"start":0,"end":1,"via":[[0.12,0,-45,-120],[0.63,0,-45,-120],[0.76,0,0,-120]]},{"id":"44294","color":14,"element":"6130009","m":[280,-20,0,0,0,-1,0,1,0,1,0,0],"from":[0,-45,-76],"start":0.12,"end":1,"via":[[0.26,0,-45,-120],[0.63,0,-45,-120],[0.76,0,0,-120]]},{"id":"60483","color":0,"element":"6265091","m":[280,-20,-40,0,0,-1,1,0,0,0,-1,0],"from":[0,-45,20],"start":0.26,"end":1,"via":[[0.5,0,-45,-120],[0.63,0,-45,-120],[0.76,0,0,-120]]},{"id":"2780","color":0,"element":"6279875","m":[260,-20,-30,0,0,-1,0,1,0,1,0,0],"from":[0,-45,-81],"start":0.5,"end":1,"via":[[0.63,0,-45,-120],[0.76,0,0,-120]]}]},{"step":10,"camera":[0.52,-0.6,0.78],"parts":[{"id":"32034","color":0,"element":"6271869","m":[280,-20,0,0,0,-1,0,1,0,1,0,0],"from":[0,-42,95],"start":0,"end":1,"via":[[0.15,0,0,95],[0.64,0,0,95]]},{"id":"32062","color":4,"element":"4142865","m":[250,-20,0,1,0,0,0,1,0,0,0,1],"from":[-34,0,95],"start":0.15,"end":1,"via":[[0.31,0,0,95],[0.64,0,0,95]]},{"id":"32013","color":0,"element":"6284699","m":[220,-20,0,0,0,-1,0,1,0,1,0,0],"from":[-45,0,95],"start":0.31,"end":1,"via":[[0.47,0,0,95],[0.64,0,0,95]]},{"id":"6558","color":1,"element":"6299413","m":[220,-20,0,0,0,-1,0,1,0,1,0,0],"from":[0,0,42],"start":0.47,"end":1,"via":[[0.64,0,0,95]]}]},{"step":11,"camera":[0.53,-0.52,0.79],"parts":[{"id":"32278","color":0,"element":"4542573","m":[140,-20,20,0,0,-1,-1,0,0,0,1,0],"from":[0,0,74],"start":0,"end":1}]},{"step":12,"camera":[0.59,-0.52,0.76],"parts":[{"id":"60483","color":0,"element":"6265091","m":[280,-20,40,0,0,-1,-1,0,0,0,1,0],"from":[0,-40,62],"start":0,"end":1,"via":[[0.22,0,0,62],[0.5,0,0,62]]},{"id":"2780","color":0,"element":"6279875","m":[260,-20,30,0,0,-1,0,1,0,1,0,0],"from":[0,0,25],"start":0.22,"end":1,"via":[[0.5,0,0,62]]}]},{"step":13,"camera":[0.62,-0.5,0.75],"parts":[{"id":"63869","color":0,"element":"6362991","m":[280,-20,60,0,0,1,0,1,0,-1,0,0],"from":[0,0,48],"start":0,"end":1}]},{"step":14,"camera":[0.47,-0.67,0.77],"parts":[{"id":"32278","color":0,"element":"4542573","m":[20,-40,-20,0,0,1,1,0,0,0,1,0],"from":[0,-45,-92],"start":0,"end":1,"via":[[0.1,0,0,-92],[0.8,0,0,-92]]},{"id":"6558","color":1,"element":"6299413","m":[160,-40,0,0,0,-1,0,1,0,1,0,0],"from":[0,0,-56],"start":0.1,"end":1,"via":[[0.27,0,0,-92],[0.8,0,0,-92]]},{"id":"6558","color":1,"element":"6299413","m":[0,-40,0,0,0,-1,0,1,0,1,0,0],"from":[0,0,-56],"start":0.13,"end":1,"via":[[0.27,0,0,-92],[0.8,0,0,-92]]},{"id":"6558","color":1,"element":"6299413","m":[-60,-40,0,0,0,-1,0,1,0,1,0,0],"from":[0,0,-56],"start":0.16,"end":1,"via":[[0.27,0,0,-92],[0.8,0,0,-92]]},{"id":"69819","color":71,"element":"6349478","m":[-50,-60,0,1,0,0,0,0,-1,0,1,0],"from":[0,-80,-24],"start":0.23,"end":1,"via":[[0.3,0,-64,-24],[0.51,0,-64,-24],[0.575,0,0,-24],[0.68,0,0,-92],[0.8,0,0,-92]]},{"id":"18651","color":0,"element":"6089119","m":[-60,-60,0,1,0,0,0,1,0,0,0,1],"from":[-56,-64,-24],"start":0.3,"end":1,"via":[[0.38,-30,-64,-24],[0.45,-30,-64,-24],[0.51,0,-64,-24],[0.575,0,0,-24],[0.68,0,0,-92],[0.8,0,0,-92]]},{"id":"32184","color":0,"element":"6276951","m":[-50,-60,0,0,0,1,-1,0,0,0,-1,0],"from":[0,-96,-24],"start":0.38,"end":1,"via":[[0.45,0,-64,-24],[0.51,0,-64,-24],[0.575,0,0,-24],[0.68,0,0,-92],[0.8,0,0,-92]]},{"id":"11214","color":4,"element":"6209519","m":[-40,-40,0,0,0,-1,0,1,0,1,0,0],"from":[0,0,-30],"start":0.68,"end":1,"via":[[0.8,0,0,-92]]}]},{"step":15,"camera":[0.49,-0.57,0.8],"parts":[{"id":"14720","color":72,"element":"6396959","m":[40,-80,0,1,0,0,0,0,1,0,-1,0],"from":[0,-92,48],"start":0,"end":1,"via":[[0.2,0,-54,48],[0.49,0,-54,48],[0.71,0,0,48]]},{"id":"11214","color":4,"element":"6209519","m":[60,-40,0,0,0,-1,0,1,0,1,0,0],"from":[0,-54,102],"start":0.19,"end":1,"via":[[0.49,0,-54,48],[0.71,0,0,48]]},{"id":"11214","color":4,"element":"6209519","m":[20,-40,0,0,0,-1,0,1,0,1,0,0],"from":[0,-54,102],"start":0.26,"end":1,"via":[[0.49,0,-54,48],[0.71,0,0,48]]}]},{"step":16,"camera":[0.55,-0.48,0.76],"parts":[{"id":"32278","color":0,"element":"4542573","m":[20,-40,20,0,0,-1,-1,0,0,0,1,0],"from":[0,0,64],"start":0,"end":1}]},{"step":17,"camera":[0.59,-0.69,0.65],"parts":[{"id":"32013","color":4,"element":"6332580","m":[60,-20,60,0,1,0,-1,0,0,0,0,1],"from":[0,-36,61],"start":0,"end":0.82,"via":[[0.19,0,0,61],[0.45,0,0,61]]},{"id":"43093","color":1,"element":"4206482","m":[60,-20,30,0,1,0,0,0,1,1,0,0],"from":[0,0,24],"start":0.19,"end":0.82,"via":[[0.45,0,0,61]]},{"id":"32013","color":4,"element":"6332580","m":[60,-20,-60,0,-1,0,-1,0,0,0,0,-1],"from":[0,-36,-61],"start":0.18,"end":1,"via":[[0.37,0,0,-61],[0.63,0,0,-61]]},{"id":"43093","color":1,"element":"4206482","m":[60,-20,-30,0,-1,0,0,0,1,-1,0,0],"from":[0,0,-24],"start":0.37,"end":1,"via":[[0.63,0,0,-61]]}]},{"step":18,"camera":[0.45,-0.61,0.81],"parts":[{"id":"60485","color":71,"element":"4535768","m":[-20,-80,0,1,0,0,0,1,0,0,0,1],"from":[-96,0,0],"start":0,"end":0.62},{"id":"59443","color":25,"element":"6143028","m":[70,-80,0,0,0,1,0,1,0,-1,0,0],"from":[30,-49,0],"start":0.56,"end":1,"via":[[0.77,30,0,0]]}]},{"step":19,"camera":[0.62,-0.69,0.66],"parts":[{"id":"42003","color":72,"element":"6273715","m":[100,-60,0,0,0,-1,0,-1,0,-1,0,0],"from":[0,-58,0],"start":0,"end":0.39},{"id":"44294","color":14,"element":"6130009","m":[100,-40,0,0,0,1,0,1,0,-1,0,0],"from":[0,0,-122],"start":0.37,"end":1}]},{"step":20,"camera":[0.58,-0.6,0.72],"parts":[{"id":"32523","color":71,"element":"4211655","m":[100,-40,40,1,0,0,0,0,-1,0,1,0],"from":[0,-34,72],"start":0,"end":0.82,"via":[[0.2,0,0,72],[0.45,0,0,72]]},{"id":"2780","color":0,"element":"6279875","m":[100,-20,30,0,0,1,0,1,0,-1,0,0],"from":[0,0,38],"start":0.2,"end":0.82,"via":[[0.45,0,0,72]]},{"id":"32523","color":71,"element":"4211655","m":[100,-40,-40,-1,0,0,0,0,-1,0,-1,0],"from":[0,-34,-72],"start":0.18,"end":1,"via":[[0.38,0,0,-72],[0.63,0,0,-72]]},{"id":"2780","color":0,"element":"6279875","m":[100,-20,-30,0,0,-1,0,1,0,1,0,0],"from":[0,0,-38],"start":0.38,"end":1,"via":[[0.63,0,0,-72]]}]},{"step":21,"camera":[0.48,-0.75,0.71],"parts":[{"id":"60483","color":0,"element":"6265091","m":[-50,-80,20,0,0,1,0,1,0,-1,0,0],"from":[0,-90,0],"start":0,"end":0.74,"via":[[0.13,0,-61,0],[0.53,0,-61,0]]},{"id":"4519","color":14,"element":"6130007","m":[-50,-80,20,0,0,1,-1,0,0,0,-1,0],"from":[0,-114,0],"start":0.13,"end":0.74,"via":[[0.31,0,-61,0],[0.53,0,-61,0]]},{"id":"32054","color":25,"element":"6347790","m":[-30,-80,20,0,0,-1,1,0,0,0,-1,0],"from":[0,-114,0],"start":0.16,"end":0.74,"via":[[0.33,0,-61,0],[0.53,0,-61,0]]},{"id":"89954p01","color":4,"element":"6378481","m":[-30,-60,20,0,1,0,0,0,-1,-1,0,0],"from":[0,-26,0],"start":0.33,"end":1,"via":[[0.53,0,-61,0],[0.74,0,0,0]],"pivot":[[0.33,90],[0.74,90],[1,0]]}]},{"step":22,"camera":[0.53,-0.91,0.43],"parts":[{"id":"60483","color":0,"element":"6265091","m":[-50,-80,-20,0,0,1,0,1,0,-1,0,0],"from":[0,-90,0],"start":0,"end":0.74,"via":[[0.13,0,-61,0],[0.53,0,-61,0]]},{"id":"4519","color":14,"element":"6130007","m":[-50,-80,-20,0,1,0,-1,0,0,0,0,1],"from":[0,-114,0],"start":0.13,"end":0.74,"via":[[0.31,0,-61,0],[0.53,0,-61,0]]},{"id":"32054","color":25,"element":"6347790","m":[-30,-80,-20,0,0,1,1,0,0,0,1,0],"from":[0,-114,0],"start":0.16,"end":0.74,"via":[[0.33,0,-61,0],[0.53,0,-61,0]]},{"id":"89954p01","color":4,"element":"6378481","m":[-30,-60,-20,0,1,0,0,0,-1,-1,0,0],"from":[0,-26,0],"start":0.33,"end":1,"via":[[0.53,0,-61,0],[0.74,0,0,0]],"pivot":[[0.33,-90],[0.74,-90],[1,0]]}]},{"step":23,"camera":[0.54,-0.62,0.74],"parts":[{"id":"42003","color":72,"element":"6273715","m":[80,-40,60,0,-1,0,0,0,1,-1,0,0],"from":[0,-26,58],"start":0,"end":1,"via":[[0.14,0,0,58],[0.65,0,0,58]]},{"id":"2780","color":0,"element":"6279875","m":[80,-50,60,0,0,1,-1,0,0,0,-1,0],"from":[0,-37,58],"start":0.14,"end":1,"via":[[0.3,0,0,58],[0.65,0,0,58]]},{"id":"42003","color":72,"element":"6273715","m":[80,-60,60,0,-1,0,0,0,-1,1,0,0],"from":[0,-39,58],"start":0.3,"end":1,"via":[[0.48,0,0,58],[0.65,0,0,58]]},{"id":"43093","color":1,"element":"4206482","m":[100,-60,50,0,0,-1,0,1,0,1,0,0],"from":[0,0,23],"start":0.48,"end":1,"via":[[0.65,0,0,58]]}]},{"step":24,"camera":[0.6,-0.87,0.37],"parts":[{"id":"42003","color":72,"element":"6273715","m":[80,-40,-60,0,-1,0,0,0,-1,1,0,0],"from":[0,-26,-58],"start":0,"end":1,"via":[[0.14,0,0,-58],[0.65,0,0,-58]]},{"id":"2780","color":0,"element":"6279875","m":[80,-50,-60,0,0,1,-1,0,0,0,-1,0],"from":[0,-37,-58],"start":0.14,"end":1,"via":[[0.3,0,0,-58],[0.65,0,0,-58]]},{"id":"42003","color":72,"element":"6273715","m":[80,-60,-60,0,-1,0,0,0,-1,1,0,0],"from":[0,-39,-58],"start":0.3,"end":1,"via":[[0.48,0,0,-58],[0.65,0,0,-58]]},{"id":"43093","color":1,"element":"4206482","m":[100,-60,-50,0,0,1,0,1,0,-1,0,0],"from":[0,0,-23],"start":0.48,"end":1,"via":[[0.65,0,0,-58]]}]},{"step":25,"camera":[0.56,-0.57,0.76],"parts":[{"id":"87761","color":0,"element":"6327430","m":[120,-59,0,0,0,1,0,1,0,-1,0,0],"from":[0,-104,0],"start":0,"end":1,"via":[[0.23,0,-84,0],[0.56,0,-84,0]]},{"id":"6628","color":4,"element":"6360104","m":[120,-49,-60,0,-1,0,-1,0,0,0,0,-1],"from":[0,-47,0],"start":0.22,"end":1,"via":[[0.56,0,-84,0]]},{"id":"6628","color":4,"element":"6360104","m":[120,-49,60,0,-1,0,-1,0,0,0,0,-1],"from":[0,-47,0],"start":0.29,"end":1,"via":[[0.56,0,-84,0]]}]}]`),Q=(e,t=0,n=1)=>Math.min(n,Math.max(t,e)),tx=e=>e*e*(3-2*e);function nx(e,t){if(t<=e[0][0])return e[0].slice(1);for(let n=1;n<e.length;n++){let r=e[n-1],i=e[n];if(t<=i[0]){let e=tx((t-r[0])/(i[0]-r[0]));return r.slice(1).map((t,n)=>t+(i[n+1]-t)*e)}}return e.at(-1).slice(1)}function rx(e,t){let n=t.elements;return n[13]+Math.min(n[1]*e.min.x,n[1]*e.max.x)+Math.min(n[5]*e.min.y,n[5]*e.max.y)+Math.min(n[9]*e.min.z,n[9]*e.max.z)}var ix=(e,t,n)=>tx(Q((e-t)/(n-t))),ax=e=>-17*ix(e,0,.21)*(1-ix(e,.73,1));function ox(e,t,n){if(t===380&&e===1068)return[0,ax(n),0]}var sx=(...e)=>new W(...e),cx=new WeakMap;function lx(e,t){if(!t)return e;let n=e.map(e=>e.clone()),r=[],i=[0];for(let t=1;t<e.length;t++)i[t]=i[t-1]+e[t].distanceTo(e[t-1]);for(let a=0;a<e.length;a++){let e=Q((i[a]-9)/(i.at(-1)-18)),o=Math.sin(Math.PI*e)**2;n[a].x+=t*(tx(e)+.18*o),r[a]=o+.6*o*(1-o)}let a=Math.sign(e.at(-1).z-e[0].z),o=0,s=46,c=[0],l=e.map(e=>e.clone());for(let t=0;t<23;t++){let t=(o+s)/2;for(let i=1;i<e.length;i++)n[i].y=e[i].y-t*r[i],n[i].z=e[i].z+a*t*r[i],c[i]=c[i-1]+n[i].distanceTo(n[i-1]);let u=1,d=0;for(let t=1;t<e.length;t++){let e=i[t]*c.at(-1)/i.at(-1);for(;u<n.length-1&&c[u]<e;)u++;l[t].lerpVectors(n[u-1],n[u],(e-c[u-1])/(c[u]-c[u-1])),d+=l[t].distanceTo(l[t-1])}d>i.at(-1)?s=t:o=t}return l}function ux(e,t,n,r){cx.has(t)||cx.set(t,function(e,t){let n=e.attributes.position,r=e.index.array,i=t===1224?113:143,a=new Uint8Array(n.count),o=Array.from({length:i+1},()=>sx()),s=sx();for(let e=0;e<i;e++)for(let t=0;t<16;t++){let i=(16*e+t)*6;for(let t of[0,2,5])a[r[i+t]]=e+1;for(let t of[1,3,4])a[r[i+t]]=e;o[e+1].add(s.fromBufferAttribute(n,r[i])),e===0&&o[0].add(s.fromBufferAttribute(n,r[i+3]))}for(let e of o)e.multiplyScalar(1/16);let c=Math.floor(i/2);for(let e=i*96;e<r.length;e++)a[r[e]]=n.getZ(r[e])<o[c].z?1:i-1;for(let e=0;e<a.length;e++)a[e]=Q(a[e],1,i-1);return{ring:a,center:o,mid:c}}(t,n)),e.geometry===t&&(e.geometry=t.clone());let{ring:i,center:a,mid:o}=cx.get(t),s=n===1224,c=1-ix(r,s?0:.11,s?.31:.42),l=ix(r,.42,.8),u=23*(1-ix(r,.8,1)),d=s?sx(-30.295,-22.342,a[o].z):sx(-40.371,-24.085,a[o].z),f=[],p=[];f[o]=d.lerp(a[o],l),f[o].z+=(s?188:-218)*c;for(let e of[-1,1]){let t=sx(0,0,e),n=e<0?a.slice(1,o+1).reverse():a.slice(o,-1),r=lx(n,u);for(let i=1;i<n.length;i++){let n=o+i*e,a=r[i].clone().sub(r[i-1]),s=a.length();a.normalize().lerp(t,1-l).setLength(s),f[n]=f[n-e].clone().add(a)}}for(let e=1;e<a.length-1;e++){let t=e===1||e===a.length-2,n=t?sx(e===1?1:-1,0,0):a[e+1].clone().sub(a[e-1]).normalize(),r=t?n.clone().lerp(sx(0,0,1),1-l).normalize():f[e+1].clone().sub(f[e-1]).normalize();p[e]=new hi().setFromUnitVectors(n,r)}let{position:m,normal:h}=e.geometry.attributes,g=sx();for(let e=0;e<i.length;e++){let n=i[e];g.fromBufferAttribute(t.attributes.position,e).sub(a[n]).applyQuaternion(p[n]).add(f[n]),m.setXYZ(e,g.x,g.y,g.z),h&&(g.fromBufferAttribute(t.attributes.normal,e).applyQuaternion(p[n]),h.setXYZ(e,g.x,g.y,g.z))}m.needsUpdate=!0,h&&(h.needsUpdate=!0),e.geometry.computeBoundingSphere()}var dx=(e,t,n)=>1-tx(Q((e-t)/(n-t)));function fx(e){return-41*(1-dx(e,0,.14))*dx(e,.55,.78)}var px=(e,t,n)=>1-tx(Q((e-t)/(n-t))),mx=(e,t,n)=>1-tx(Q((e-t)/(n-t)));function hx(e,t,n){if(e===468&&t===147||e===462&&t===151){let t=(1-mx(n,.54,.62))*mx(n,.77,.83);return[e===468?-981.648:-981.649,-29,e===468?-15.474:116.475,0,e===468?-1:1,0,5.6*t]}}function gx(e,t,n){let r=Math.max(0,Math.min(1,(e-t)/(n-t)));return 1-r*r*(3-2*r)}function _x(e,t,n){return t!==128||e!==328?0:-10.2*Math.PI/180*gx(n,.355,.47)}var e5=e=>68*gx(e,.32,.45);function t5(e,t,n){e.geometry===t&&(e.geometry=t.clone());let r=t.attributes.position,i=e.geometry.attributes.position,a=e5(n),o=Math.max(0,Math.min(1,a/3,(10-a)/3));for(let e=0;e<r.count;e++){let t=r.getX(e),n=r.getY(e),a=r.getZ(e);if(Math.abs(a)>3.5||t*n<=0||Math.abs(t)<4||Math.abs(n)<3.5)continue;let s=Math.max(0,Math.min(1,(Math.abs(n)-Math.abs(t)+6)/4)),c=Math.sign(t)*.82*Math.SQRT1_2*o*s;i.setXYZ(e,t+c,n+c,a)}i.needsUpdate=!0}var n5=(e,t,n)=>tx(Q((e-t)/(n-t))),r5=e=>110*(1-n5(e,.16,.97));function i5(e,t,n){e.geometry===t&&(e.geometry=t.clone());let r=t.attributes.position,i=e.geometry.attributes.position,a=r5(n),o=n5(a,0,.45)*(1-n5(a,80,88)),s=n5(a,0,.45)*(1-n5(a,9,14));for(let e=0;e<r.count;e++){let t=r.getX(e),n=r.getY(e),a=r.getZ(e),c=Math.hypot(t,n),l=1+(a<0?o:s)*(1-n5(c,65,73))*5.45/c;i.setXYZ(e,t*l,n*l,a)}i.needsUpdate=!0}var a5={61:[[0,0,0,186],[0,-62,0,183]],62:[[0,-50,0,188],[50,0,0,181]],63:[[0,0,-82,185],[0,0,-50,180]],64:[[0,0,-50,187],[0,50,0,195],[0,-62,0,184],[50,0,0,182]],65:[[-82,0,0,189],[-50,0,0,191]],66:[[0,-50,0,194]],67:[[0,-50,0,193],[-62,0,0,190],[-82,0,0,192]],68:[[0,0,0,196],[124,0,0,198],[-106,0,0,197]],69:[[-142,0,0,199],[-106,0,0,200]],70:[[-86,0,0,201]],71:[[-130,0,0,202],[-102,0,0,203],[-112,0,0,204],[-64,0,0,206]],72:[[-102,0,0,205]],73:[[-74,0,0,207],[-74,0,0,208]],74:[[-90,0,0]],75:[[-64,0,0,209]],76:[[-50,0,0,213],[0,0,162,211],[0,0,-66,214],[0,0,50,212],[0,0,66,215],[-42,0,0,210],[-76,0,0,213,211,214,215,212,210]],77:[[-50,0,0,216]],78:[[-62,0,0,218],[-182,0,0,217]],79:[[0,0,-62,219],[0,0,62,220]],80:[[0,0,50,223],[0,0,62,221],[0,0,88,223,221],[0,0,-50,224],[0,0,-62,222],[0,0,-88,224,222]],81:[[0,82,0,177],[0,82,0,178]],82:[[-126,0,0],[0,0,82,179]],83:[[-50,0,0,229],[0,0,82,227],[0,0,82,228],[0,0,62,225],[0,0,-62,226],[0,0,78,229,227,228,225,226],[-50,0,0,234],[0,0,-82,232],[0,0,78,233],[0,0,62,230],[0,0,-62,231],[0,0,-78,234,232,233,230,231]],84:[[0,0,50,235],[0,0,-50,236]],85:[[0,-82,0,246],[0,-50,0,244],[0,-50,0,245],[0,82,0,242],[0,-50,0,243],[0,-82,0,246,244,245,242,243],[0,-82,0,241],[0,-50,0,240],[0,-50,0,239],[0,82,0,237],[0,-50,0,238],[0,-108,0,241,240,239,237,238]],86:[[0,-82,0,247],[0,-82,0,248]],87:[[0,0,-50,250],[-110,0,0,252],[0,0,-162,253],[0,0,50,249],[0,0,50,251]],88:[[0,0,-42,254],[0,0,42,255]],89:[[0,0,-62,259],[0,0,-62,260],[0,0,-50,256],[0,0,62,258],[0,0,62,261],[0,0,50,257]],90:[[0,0,-82,262],[0,0,-82,263],[0,0,-82,266],[0,0,-82,267],[0,0,82,264],[0,0,82,265],[0,0,82,268],[0,0,82,269]],91:[[0,0,0,273],[0,-82,0,270],[0,-82,0,271]],92:[[0,-64,0,275],[0,-64,0,276]],93:[[0,-50,0,272]],94:[[-62,0,0,277],[-62,0,0,278],[-50,0,0,274]],95:[[-82,0,0,279],[62,0,0,280],[-44,0,0,284]],97:[[-80,0,0]],98:[[-50,0,0,285],[0,0,82,288],[0,0,82,289],[0,0,50,290],[0,0,-50,291],[0,0,-62,286],[0,0,62,287],[0,-88,0,285,288,289,290,291,286,287]],99:[[0,0,0,345],[0,0,62,346],[0,0,62,347],[0,0,-62,348],[0,0,-62,349]],100:[[0,0,50,350],[0,0,-50,351]],101:[[0,-50,0,356],[0,0,62,352],[0,0,62,353],[0,0,-62,354],[0,0,-62,355],[0,0,-82,357],[0,0,-82,358],[0,0,82,359],[0,0,82,360]],102:[[-64,0,0,471],[0,122,0,474],[-7.46942,0,49.43893,472],[0,122,0,473]],103:[[0,-50,0,361],[0,50,0,363,364,1365],[0,-86,0,361,363,364,1365],[0,-50,0,362],[0,50,0,365,366,1366],[0,-86,0,362,365,366,1366]],104:[[0,-50,0,369],[0,76,0,367],[0,76,0,368],[0,-76,0,369,367,368]],105:[[184,.04348,-.02793,462],[183.99811,.70609,.4536,468]],106:[[0,-62,0,372],[0,-82,0,373],[0,-50,0,371],[0,-62,0,370],[0,-50,0,374]],107:[[0,-62,0,377],[0,-82,0,378],[0,-50,0,376],[0,-62,0,379],[0,-50,0,375]],108:[[0,-62,0,380],[0,-62,0,381],[0,-82,0,383],[0,-82,0,384],[0,-50,0,382]],126:[[0,-97.99999,0]],135:[[108,0,0]],136:[[0,0,-62,398],[0,0,-82,401],[0,0,-50,395],[0,0,62,400],[0,0,76,404],[0,0,-76,395,398,400,401,404],[0,0,62,399],[0,0,82,402],[0,0,50,396],[0,0,-62,397],[0,0,-76,403],[0,0,76,396,399,397,402,403]],137:[[-66,0,0,410],[-50,0,0,408],[0,0,164,406]],138:[[0,0,50,412],[0,0,-82,418],[0,0,-62,417],[0,0,-50,413],[0,0,62,414],[0,0,62,415],[-62,0,0,416],[0,0,50,411],[0,0,163.99998,412,418,417,413,414,415,416,411]],139:[[-66,0,0,409],[-50,0,0,407],[0,0,-164,405]],140:[[0,0,-50,421],[0,0,82,419],[0,0,62,426],[0,0,50,422],[0,0,-62,424],[0,0,-62,425],[-62,0,0,423],[0,0,-50,420],[0,0,-163.99998,421,419,426,422,424,425,423,420]],141:[[-122,0,0,427],[-122,0,0,428]],142:[[-62,0,0,430],[-62,0,0,431],[-50,0,0,429]],143:[[0,-68,0,432],[0,-68,0,433]],144:[[0,-62,0,438],[0,-50,0,434],[0,-82,0,436],[0,-62,0,439],[0,-50,0,435],[0,-82,0,437]],153:[[0,-50,0,478],[0,-82,0,477]],154:[[0,-64,0,480],[0,0,-62,479]],155:[[0,0,82,481],[0,0,-82,482]],156:[[0,0,50,483],[0,0,-50,484]],167:[[100,0,0]],168:[[0,0,0,532],[0,0,82,533],[0,0,82,534]],169:[[0,-50,0,537],[0,0,82,535],[0,0,82,536]],170:[[0,0,162,544],[-84,0,0,538],[-64,0,0,539],[-82,0,0,541],[0,0,88,540],[-42,0,0,543],[-82,0,0,542]],171:[[0,0,68,545]],172:[[0,0,-50,549],[0,-82,0,546],[0,-50,0,550],[0,82,0,547],[0,50,0,548]],173:[[0,0,122,552],[0,0,86,551],[0,0,76,553],[0,0,56,554],[0,0,42,555],[0,-62,0,557],[0,-62,0,556]],174:[[0,0,50,562],[0,82,0,558],[0,82,0,559],[0,50,0,561],[0,50,0,560],[0,0,76,562,558,559,561,560]],175:[[0,-120,0]],176:[[0,0,50,568],[0,0,62,565],[0,0,82,569],[0,0,50,563]],177:[[0,0,-50,567],[0,0,-62,566],[0,0,-82,570],[0,0,-50,564]],178:[[0,0,-62,571],[0,0,-62,572],[0,0,62,573],[0,0,62,574]],179:[[0,0,62,575],[0,0,-62,576]],180:[[-186,0,0],[0,0,50,292],[0,0,-50,293],[0,0,-50,294],[0,0,50,295]],181:[[0,0,-122,577],[0,0,-82,578],[0,0,82,579]],182:[[0,0,-82,580],[0,0,-82,581],[0,0,82,582],[0,0,82,583]],183:[[0,0,62,584],[0,0,-62,585],[0,0,62,586],[0,0,-62,587]],184:[[0,0,-50,592],[0,0,-82,588],[0,0,-82,589],[0,0,50,593],[0,0,82,590],[0,0,82,591]],185:[[0,0,-50,594],[0,0,-62,598],[0,0,-62,599],[0,0,62,596],[0,0,82,597],[0,0,50,605],[0,0,-206,595],[-82,0,0,600],[0,0,164,604],[-82,0,0,603],[0,0,-82,602],[-82,0,0,601],[0,0,-164,594,598,599,600,595,603,605,596,597,604,602,601]],187:[[0,0,66,606],[0,0,62,610],[0,50,0,607],[0,0,82,608],[0,0,50,609],[-86,0,0,612],[0,0,62,613],[0,0,62,614],[0,0,82,611]],188:[[0,0,50,616],[0,0,-50,617],[0,-60,0,615],[0,-60,0,762]],189:[[0,-82,0,618],[0,-82,0,619]],190:[[0,0,224,622],[0,-82,0,620],[0,-82,0,621]],191:[[-50,0,0,624],[0,0,82,625],[0,0,50,623]],192:[[0,0,-62,629],[0,0,-62,626],[0,0,122,630],[0,0,62,628],[0,0,62,627]],193:[[0,0,-50,632],[0,0,-82,633],[0,0,50,631],[0,0,82,634]],194:[[0,0,-50,636],[0,0,50,635]],195:[[0,-182,0,638],[0,-62,0,637]],196:[[0,0,0,641],[0,-50,0,639],[0,-82,0,640]],197:[[0,-50,0,642]],198:[[0,-50,0,644],[0,0,162,643]],199:[[0,0,64,648],[0,82,0,646],[0,50,0,645],[0,50,0,647]],200:[[-50,0,0,650],[-50,0,0,649]],201:[[0,0,50,652],[0,0,-50,651],[-122,0,0,653],[-122,0,0,654]],202:[[0,0,50,655],[0,0,-50,656]],203:[[0,-50,0,657],[0,0,-102,658]],204:[[0,0,50,659],[0,0,-50,660]],205:[[0,0,82,661]],206:[[0,-96,0]],207:[[0,-82,0,662],[0,-42,0,663]],208:[[0,-50,0,664],[-62,0,0,665],[-62,0,0,666],[-50,0,0,670],[-62,0,0,667],[-50,0,0,671],[62,0,0,672],[50,0,0,668],[62,0,0,673],[50,0,0,669],[86,0,0,664,665,666,667,671,670,668,672,669,673]],209:[[0,0,-82,675],[0,0,82,674]],210:[[0,0,0,679],[0,0,-82,682],[0,0,-82,685],[0,0,-50,681]],211:[[0,0,-82,683],[0,0,-82,684],[0,0,-50,680]],212:[[0,0,-50,678]],213:[[0,0,-62,686],[0,0,-62,689],[0,0,62,687],[0,0,62,688]],214:[[0,0,-50,691],[0,0,50,690]],216:[[0,0,-82,676],[0,0,82,677]],217:[[0,0,0,698],[0,0,82,693],[0,0,82,692]],218:[[0,0,50,697],[0,0,50,695]],223:[[0,0,-242,707]],224:[[0,0,0,710],[0,0,62,708],[0,0,62,709]],226:[[0,0,50,711]],227:[[50,0,0,712],[50,0,0,714],[0,0,76,715],[0,0,-50,713],[0,0,-76,712,714,715,713]],228:[[0,0,50,717],[0,0,86,716]],229:[[50,0,0,718],[0,0,-82,719],[0,0,-82,720]],230:[[0,0,86]],231:[[0,0,0,723],[0,0,-62,722],[0,0,-62,721]],233:[[0,0,-50,724]],234:[[50,0,0,725],[50,0,0,727],[0,0,-76,728],[0,0,50,726],[0,0,76,725,727,728,726]],235:[[0,0,-50,730],[0,0,-86,729]],236:[[0,0,82,733],[0,0,82,732],[0,0,50,731]],237:[[0,0,-86]],238:[[0,-50,0,736],[0,62,0,737],[0,62,0,738],[0,-62,0,739],[0,-62,0,740],[62,0,0,741],[50,0,0,735],[0,-62,0,742],[0,-50,0,734],[0,-100,0,736,737,738,739,740,735,741,742,734]],239:[[0,-50,0,745],[0,62,0,747],[0,62,0,746],[0,-62,0,749],[0,-62,0,748],[62,0,0,750],[50,0,0,744],[0,-62,0,751],[0,-50,0,743],[0,-100,0,745,747,746,749,748,744,750,751,743]],240:[[0,0,-62,753],[0,0,-62,756],[0,0,-62,757],[0,0,62,752],[0,0,62,754],[0,0,62,755]],241:[[0,0,50,758],[0,0,-50,759]],242:[[0,0,0,777],[0,0,-82,780],[0,0,-62,782]],243:[[0,0,-50,779],[0,0,-62,781]],244:[[0,0,-50,778],[0,0,-82,763]],245:[[0,0,-66,764],[0,0,-82,760]],246:[[0,0,-50,765],[0,0,-62,766]],247:[[0,0,102]],248:[[0,0,0,784],[0,0,-82,786],[0,0,82,783]],249:[[50,0,0,787]],250:[[-46.35918,-18.73036,0,785],[0,0,-82,879],[0,0,50,878],[0,0,-76,785,879,878]],251:[[0,0,-82,788],[0,0,-82,789]],252:[[0,0,-50,790]],253:[[62,0,0,792],[62,0,0,793],[50,0,0,791]],254:[[0,0,-82,794],[0,0,-50,795],[0,0,-62,884],[0,0,-62,885]],255:[[0,0,62,796],[0,0,62,798],[0,0,62,797]],256:[[0,0,0,799],[62,0,0,801]],257:[[50,0,0,803],[62,0,0,802]],258:[[50,0,0,800],[62,0,0,804]],259:[[50,0,0,806],[82,0,0,805]],260:[[50,0,0,807],[50,0,0,808]],261:[[0,0,-62,886]],262:[[0,0,76]],263:[[0,0,0,812],[-62,0,0,810],[-62,0,0,811]],264:[[82,0,0,815],[50,0,0,809],[-102,0,0,817]],265:[[50,0,0,816],[102,0,0,814],[-50,0,0,813]],266:[[50,0,0,818],[50,0,0,819]],267:[[50,0,0,820],[50,0,0,821]],268:[[76,0,0]],269:[[50,0,0,825],[50,0,0,822],[82,0,0,824],[62,0,0,823],[76,0,0,825,822,824,823]],270:[[0,0,0,828],[0,50,0,826],[0,62,0,832]],271:[[72.56898,0,-38.18042,831],[54.86923,0,-28.86812,834]],272:[[47.78933,0,-25.1432,829],[54.86923,0,-28.86812,833]],273:[[44.24938,0,-23.28074,830]],274:[[0,-76,0],[62,0,0,827]],275:[[0,0,148]],276:[[0,0,0,767],[0,0,82,771],[0,0,62,768]],277:[[0,0,50,770],[0,0,62,773]],278:[[0,0,50,769],[0,0,82,772]],279:[[0,0,66,774],[0,0,82,761]],280:[[0,0,50,775],[0,0,62,776]],281:[[0,0,-102]],282:[[0,0,0,836],[0,0,82,838],[0,0,-82,835]],283:[[50,0,0,839]],284:[[-46.39181,-18.64939,0,837],[0,0,82,881],[0,0,-50,880],[0,0,76,837,881,880]],285:[[0,0,82,840],[0,0,82,841]],286:[[0,0,50,842]],287:[[62,0,0,844],[62,0,0,843],[50,0,0,913]],288:[[0,0,82,889],[0,0,50,890],[0,0,62,882],[0,0,62,883]],289:[[0,0,-62,846],[0,0,-62,847],[0,0,-62,845]],290:[[0,0,0,849],[62,0,0,850]],291:[[50,0,0,852],[62,0,0,851]],292:[[50,0,0,848],[62,0,0,853]],293:[[50,0,0,855],[82,0,0,854]],294:[[50,0,0,856],[50,0,0,857]],295:[[0,0,62,858]],296:[[0,0,-76]],297:[[0,0,0,862],[-62,0,0,860],[-62,0,0,861]],298:[[82,0,0,865],[50,0,0,859]],299:[[-102,0,0,867]],300:[[50,0,0,866],[102,0,0,864],[-50,0,0,863]],301:[[50,0,0,868],[50,0,0,869]],302:[[50,0,0,871],[50,0,0,870]],303:[[76,0,0]],304:[[50,0,0,875],[50,0,0,872],[82,0,0,874],[62,0,0,873],[76,0,0,875,872,874,873]],305:[[0,0,0,914],[0,50,0,876],[0,62,0,915]],306:[[72.56891,0,38.18054,918],[54.86917,0,28.86821,919]],307:[[47.78928,0,25.14328,916],[54.86917,0,28.86821,920]],308:[[44.24934,0,23.28082,917]],309:[[0,-76,0],[62,0,0,877]],310:[[0,0,-148]],311:[[0,82,0,888],[0,82,0,887]],312:[[0,0,-62,894],[0,0,-50,891],[0,0,-76,894,891],[0,0,62,893],[0,0,50,892],[0,0,76,893,892]],313:[[0,0,-50,895],[0,0,62,900],[0,0,62,901],[0,0,50,896],[62,0,0,898],[62,0,0,897],[0,0,62,902],[0,0,62,903],[0,0,-46,899],[0,0,-106,895,900,901,896,898,897,902,903,899]],314:[[0,0,0,987],[0,82,0,988]],315:[[0,82,0,989],[0,62,0,992]],316:[[50,0,0,993],[-50,0,0,995],[-50,0,0,994],[0,82,0,990],[0,82,0,991],[0,76,0,993,995,994,990,991]],317:[[0,50,0,996],[0,82,0,997]],318:[[0,50,0,998],[0,82,0,1003]],319:[[0,50,0,1e3],[0,62,0,1001],[0,62,0,1002],[0,50,0,999],[0,76,0,1e3,1001,1002,999]],320:[[50,0,0,1004],[0,-82,0,1006],[0,62,0,1007],[0,-62,0,1005],[0,-76,0,1004,1006,1007,1005]],321:[[0,-50,0,1008]],322:[[0,-82,0,1010],[0,-126,0,1011],[0,106,0,1009],[0,-106,0,1011,1010,1009]],323:[[0,0,0,1012],[0,-62,0,1014],[0,-62,0,1015],[0,-50,0,1013]],324:[[-223.34448,0,62.77941,1016],[-223.34448,0,62.77941,1017],[78.94072,0,-22.18928,1018]],325:[[-209.86679,0,58.991,1020],[0,-84,0,1019],[0,-66,0,1021]],326:[[48.13459,0,-13.53005,1022]],327:[[48.13459,0,-13.53005,1023],[48.13459,0,-13.53005,1024]],328:[[-76,0,0],[0,-102,0,1025]],329:[[0,-62,0,1029],[0,-50,0,1027],[0,62,0,1028],[0,46,0,1026],[0,-76,0,1027,1028,1029,1026]],330:[[0,-62,0,1030]],331:[[0,-50,0,984],[-62,0,0,985],[-62,0,0,986],[-50,0,0,983],[0,-80,0,984,985,986,983]],332:[[0,0,62,1031],[0,0,62,1032]],333:[[50,0,0,1033],[0,0,62,1035],[-50,0,0,1034],[0,0,76,1033,1035,1034]],334:[[50,0,0,1044],[0,-62,0,1039],[0,-50,0,1040],[0,0,50,1041],[0,0,62,1043],[0,0,50,1042],[-62,0,0,1038],[-62,0,0,1036],[0,0,62,1037],[76,0,0,1044,1039,1040,1041,1043,1042,1038,1036,1037]],335:[[0,0,-140]],336:[[0,0,50,904],[0,0,-62,909],[0,0,-62,910],[60,0,0,905],[0,0,-50,906],[64,0,0,907],[0,0,-62,911],[0,0,-62,912],[0,0,46,908],[0,0,106,904,909,910,905,907,906,911,912,908]],337:[[0,0,-38,1361],[0,0,38,1362]],338:[[0,0,0,942],[0,82,0,940],[0,62,0,939]],339:[[0,50,0,938],[0,62,0,941]],340:[[0,50,0,927],[-50,0,0,929],[-50,0,0,928],[0,82,0,924],[0,82,0,925],[0,76,0,927,929,928,924,925]],341:[[0,50,0,932],[0,82,0,937]],342:[[0,-82,0,931],[0,-50,0,930],[0,-82,0,923]],343:[[0,-82,0,922],[0,-62,0,926],[0,-50,0,921]],344:[[0,50,0,934],[0,62,0,935],[0,62,0,936],[0,50,0,933],[0,76,0,934,935,936,933]],345:[[0,-82,0,944],[0,-126,0,945],[0,106,0,943],[0,-106,0,945,943,944]],346:[[0,0,0,947],[0,-62,0,948],[0,-62,0,949],[0,-50,0,946]],347:[[-222.86064,0,-71.33817,950],[-222.86064,0,-71.33817,951],[78.09647,0,24.99884,952]],348:[[47.6198,0,15.2432,956]],349:[[47.6198,0,15.2432,957],[47.6198,0,15.2432,958]],350:[[-209.5271,0,-67.07007,954],[0,-84,0,953],[0,-64,0,955]],351:[[-76,0,0],[0,-102,0,959]],352:[[0,-62,0,963],[0,-50,0,961],[0,62,0,962],[0,46,0,960],[0,-76,0,961,962,963,960]],353:[[0,-62,0,964]],354:[[0,-50,0,965],[-62,0,0,967],[-62,0,0,968],[-50,0,0,966],[0,-80,0,965,967,968,966]],355:[[0,0,-62,969],[0,0,-62,970],[0,0,-50,971],[0,0,-62,973],[-50,0,0,972],[0,0,-76,969,970,971,973,972]],356:[[50,0,0,982],[0,-62,0,974],[0,-50,0,978],[0,0,-50,979],[0,0,-62,981],[0,0,-50,980],[-62,0,0,975],[-62,0,0,976],[0,0,-62,977],[76,0,0,982,974,978,979,981,980,975,976,977]],357:[[0,0,140]],358:[[0,82,0,1359],[0,82,0,1360]],359:[[-50,0,0,1357],[0,62,0,1354],[0,62,0,1356],[0,-76,0,1357,1354,1356],[-50,0,0,1358],[0,62,0,1353],[0,62,0,1355],[0,-76,0,1358,1353,1355]],360:[[-50,0,0,1046],[0,-62,0,1047],[0,-62,0,1048],[0,-50,0,1051],[-62,0,0,1055],[-50,0,0,1053],[0,0,-124,1046,1047,1048,1051,1055,1053]],361:[[-50,0,0,1045],[0,-62,0,1049],[0,-62,0,1050],[0,-50,0,1052],[-62,0,0,1056],[-50,0,0,1054],[0,0,124,1045,1049,1050,1052,1056,1054]],362:[[-50,0,0,1057],[0,0,50,1059],[0,-82,0,1060],[0,-50,0,1058],[0,0,-185.99998,1057,1059,1060,1058]],363:[[-50,0,0,1061],[0,0,-50,1063],[0,-82,0,1064],[0,-50,0,1062],[0,0,185.99998,1061,1063,1064,1062]],365:[[-82,0,0,1075],[-82,0,0,1076]],366:[[0,0,0,1079],[-50,0,0,1080],[-86,0,0,1077],[-86,0,0,1078]],367:[[50,0,0,1084],[50,0,0,1081],[0,0,82,1085]],368:[[50,0,0,1082],[42,0,0,1083]],369:[[0,0,50,1086],[0,0,-50,1087]],370:[[-92,0,0],[-42,0,0,1088]],371:[[0,0,0,1093],[0,0,-62,1091],[0,0,-62,1092],[0,0,-50,1090]],372:[[0,0,-50,1089],[0,0,62,1096],[0,0,62,1094],[0,0,62,1095],[0,0,-76,1089,1096,1094,1095]],373:[[0,0,50,1098],[0,0,-62,1100],[0,0,-62,1101],[0,0,-50,1097],[0,0,84,1098,1100,1101,1097]],374:[[0,0,50,1104],[0,0,-62,1099],[0,0,-62,1102],[0,0,-62,1103],[0,0,76,1104,1099,1102,1103]],375:[[0,0,-50,1109],[0,0,62,1107],[82,0,0,1113],[50,0,0,1111],[50,0,0,1105],[0,0,-76,1109,1107,1113,1111,1105]],376:[[0,0,50,1110],[0,0,-62,1108],[82,0,0,1114],[50,0,0,1112],[50,0,0,1106],[0,0,76,1110,1108,1114,1112,1106]],377:[[0,0,-50,1119],[-124,0,0,1115],[64,0,0,1117],[-100,0,0,1119,1115,1117]],378:[[0,0,50,1120],[-124,-.00228,-.00228,1116],[64,.00113,.00113,1118],[-100,0,0,1120,1116,1118]],379:[[0,-120,0]],381:[[0,0,0,1122],[126,0,0,1123]],382:[[86,0,0,1124]],383:[[-82,0,0,1125],[-126,0,0,1126]],384:[[-50,0,0,1127],[62,0,0,1128],[62,0,0,1129],[-82,0,0,1130],[-82,0,0,1131],[-76,0,0,1127,1128,1129,1130,1131]],385:[[106,0,0,1132],[106,0,0,1133]],386:[[50,0,0,1134],[0,0,50,1135],[0,0,-50,1136],[-62,0,0,1137],[-50,0,0,1138],[-82,0,0,1141],[-82,0,0,1139],[-82,0,0,1142],[-82,0,0,1140],[148,0,0,1134,1135,1136,1137,1138,1141,1139,1142,1140]],387:[[0,0,-50,1145],[0,0,-64,1146],[82,0,0,1149],[82,0,0,1153],[50,0,0,1143],[-78,0,0,1145,1146,1149,1153,1143]],388:[[0,0,-50,1155],[146,0,0,1151]],389:[[0,0,50,1147],[0,0,64,1148],[82,0,0,1150],[82,0,0,1154],[50,0,0,1144],[-78,0,0,1147,1148,1150,1154,1144]],390:[[0,0,50,1156],[146,0,0,1152]],392:[[0,0,-50,1157],[146,0,0,1159],[0,0,50,1158],[148,0,0,1160]],394:[[104,0,0,1165],[106,0,0,1166]],396:[[126,0,0,1161],[126,0,0,1162]],397:[[0,0,-50,1169],[-62,0,0,1174],[-50,0,0,1179],[0,-87.2578,22.04716,1171],[-66,0,0,1184],[0,-60.11092,15.18805,1181],[0,62,0,1173],[0,62,0,1175],[0,-84,0,1169,1184,1174,1171,1179,1181,1173,1175]],398:[[0,0,50,1170],[-62,0,0,1178],[-50,0,0,1180],[0,-87.52794,-20.94898,1172],[-66,0,0,1183],[0,-60.29703,-14.43152,1182],[0,62,0,1176],[0,62,0,1177],[0,-84,0,1170,1183,1178,1172,1180,1182,1176,1177]],399:[[130,0,0]],400:[[50,0,0,1185],[-102,0,0,1187],[-68,0,0,1189],[97.99999,0,0,1185,1187,1189],[50,0,0,1186],[-102,0,0,1188],[-68,0,0,1190],[97.99999,0,0,1186,1188,1190]],401:[[0,0,122,1191]],402:[[0,0,0,1209],[0,0,82,1207]],403:[[.0011,0,50,1192],[-.0011,0,-50,1193]],404:[[47.55284,15.45081,-.00105,1194]],405:[[.0011,0,50,1199],[182.603,59.33083,-.00402,1195],[-.00298,0,-142,1197],[-.00224,0,-102,1198]],406:[[-.0011,0,-50,1196],[-.0011,0,-50,1200]],407:[[47.55284,15.45081,-.00105,1205],[-.0011,0,-50,1204],[-.0011,0,-50,1206],[-77.98666,-25.33933,.00172,1202],[-77.98666,-25.33933,.00172,1203],[-49.45495,-16.06885,.00109,1201],[76.08454,24.7213,-.00167,1205,1204,1206,1202,1203,1201]],409:[[0,-98,0],[122,0,0,1208]],410:[[0,0,42,1215],[0,-50,0,1211],[0,-50,0,1213],[0,0,102,1217],[46,0,0,1220],[46,0,0,1221],[0,-50,0,1210],[0,0,22,1214],[0,-50,0,1212],[0,0,-102,1216],[46,0,0,1218],[46,0,0,1219]],411:[[-62.81557,-52.70867,0,1222],[-38.30218,-32.13943,0,1223],[-62.81557,-52.70867,0,1222,1223]],413:[[0,0,0,1235],[-62,0,0,1237],[-50,0,0,1236]],414:[[50,0,0,1243],[0,0,-62,1242]],415:[[0,-50,0,1241],[62,0,0,1239],[50,0,0,1240],[0,82,0,1238],[0,-76,0,1241,1239,1240,1238]],418:[[0,0,0,1226],[-62,0,0,1228],[-50,0,0,1227]],419:[[50,0,0,1234],[0,0,62,1233]],420:[[0,-50,0,1231],[62,0,0,1230],[50,0,0,1232],[0,82,0,1229],[0,-76,0,1231,1230,1232,1229]],423:[[0,0,46,1244],[0,0,46,1245],[0,0,-46,1246],[0,0,-46,1247]],424:[[0,0,-42,1252],[0,0,-42,1253],[0,0,-46,1254],[0,0,-42,1255],[0,0,-96,1252,1253,1254,1255],[0,0,42,1248],[0,0,42,1249],[0,0,46,1250],[0,0,42,1251],[0,0,96,1248,1249,1250,1251]],425:[[50,0,0,1256],[102,.00622,0,1257],[-50,0,0,1258],[62,0,0,1260],[-50,0,0,1259],[-126,0,0,1256,1257,1258,1260,1259]],426:[[50,0,0,1261],[102,0,0,1262],[-50,0,0,1263],[62,0,0,1265],[-50,0,0,1264],[-126,0,0,1261,1262,1263,1265,1264]],427:[[0,0,0,1270],[62,0,0,1267],[62,0,0,1268],[50,0,0,1269]],428:[[62,0,0,1271],[62,0,0,1272],[50,0,0,1273]],429:[[0,62,0,1274],[0,62,0,1275]],430:[[0,50,0,1278],[0,62,0,1279],[0,62,0,1280],[0,50,0,1276],[0,50,0,1277],[0,76,0,1278,1279,1280,1276,1277]],431:[[0,82,0,1283],[0,62,0,1281],[0,62,0,1282]],432:[[0,50,0,1284]],434:[[0,0,82,1287],[0,0,-62,1285],[0,0,62,1286],[0,0,76,1287,1285,1286]],435:[[0,0,0,1288],[0,0,-62,1292],[0,0,50,1289]],436:[[0,0,82,1293],[0,0,46,1294]],437:[[0,0,50,1291],[0,0,50,1290],[0,0,62,1295]],438:[[0,0,62,1296]],439:[[-126,0,0,1266]],440:[[0,0,84]],441:[[0,0,50,1298],[0,0,122,1297],[0,0,-50,1299],[0,0,82,1300],[0,0,82,1301],[0,0,50,1302],[0,0,100,1298,1297,1299,1300,1301,1302]],442:[[0,0,0,1304],[62,0,0,1305],[62,0,0,1306],[50,0,0,1303]],443:[[62,0,0,1307],[62,0,0,1308],[50,0,0,1309]],444:[[0,62,0,1310],[0,62,0,1311]],445:[[0,50,0,1316],[0,62,0,1314],[0,62,0,1315],[0,50,0,1313],[0,50,0,1312],[0,76,0,1316,1314,1315,1313,1312]],446:[[0,82,0,1319],[0,62,0,1317],[0,62,0,1318]],447:[[0,50,0,1320]],449:[[0,0,100]],450:[[50,0,0,1324],[82,0,0,1322],[82,0,0,1323],[50,0,0,1321],[76,0,0,1324,1322,1323,1321]],451:[[50,0,0,1325],[62,0,0,1326],[62,0,0,1327],[82,0,0,1328],[82,0,0,1329],[222,0,0,1330],[222,0,0,1331],[202,0,0,1325,1326,1327,1328,1329,1330,1331]],452:[[0,0,84,1332]]},o5=(e,t,n)=>1-tx(Q((e-t)/(n-t))),s5=(e,t,n,r,i,a)=>{if(e<t)return null;let o=o5(e,t,n);return[r*o,i*o,a*o]};function c5(e,t,n){if(t===41||t===42||t===49||t===50){let r=t<49?1:-1,i=t===41||t===49;if(e===(r===1?105:108)){let e=i?1-o5(n,.01,.22):o5(n,0,.55);return[0,-109,50+20*r,1,0,0,30*r*e]}if(i&&e===(r===1?0:1)){let e=(1-o5(n,.01,.21))*o5(n,.57,.83);return[40,-68,50+60*r,1,0,0,-9*r*e]}if(i&&e===(r===1?140:123)){let e=(1-o5(n,.13,.33))*o5(n,.81,.99);return[r===1?.291:.841,-49,50+180*r,0,0,1,10*e]}}}var l5=[[486,497,491,485],[488,499,492,487],[489,498,493,490]];function u5(e,t,n){let r=Math.max(0,Math.min(1,(e-t)/(n-t)));return 1-r*r*(3-2*r)}function d5(e,t,n,r){return e<=t?null:[r*u5(e,t,n),0,0]}function f5(e,t){return e===163&&t===162?[.81,1]:[.02,.39]}var p5=(e,t,n)=>1-tx(Q((e-t)/(n-t))),m5=new Map,h5=new Set([97,98,187,206,409,439]);for(let[e,t]of Object.entries(a5)){let n=Number(e),r=0,i=[],a=new Map;for(let[e,n,o,...s]of t){let t=Math.hypot(e,n,o),c=t===0?.17:s.length===0?1.65:s.length>1?1.3:Q(.7+t/240,.8,1.4),l={delta:[e,n,o],a:r,b:r+c};r+=c,i.push(l);for(let e of s.length?s:[-1])a.has(e)||a.set(e,[]),a.get(e).push(l)}let o=h5.has(n)?.76:1;for(let e of i)e.a=e.a/r*o,e.b=e.b/r*o;m5.set(n,a)}function g5(e,t,n){let r=m5.get(t)?.get(e);if(!r)return;if(n<r[0].a)return null;let i=[0,0,0];for(let{delta:e,a:t,b:a}of r){let r=p5(n,t,a);for(let t=0;t<3;t++)i[t]+=r*e[t]}return i}function _5(e,t,n,r){if(t===380||t===412)return function(e,t,n){if(t===380){if(n<.21)return null;let e=-37*(1-ix(n,.21,.73));return[.92387684*e,.38268993*e+ax(n),0]}if(t===412)return e===1225&&n<.11?null:[0,0,0]}(e,t,n);if(t===393||t===395){let e=.02+r*.27;return n<=e?null:[52*p5(n,e,e+.71*.32),0,0]}if(t===454)return e===1339?[0,0,0]:n<.12?null:[0,0,r5(n)];if(t===455){let e=r%3,t=[0,.35,.7][e];return n<t?null:[0,0,[106,84,55][e]*p5(n,t,[.34,.69,1][e])]}if(t===364){let t=function(e,t){let n=-115*px(t,.81,.92),r=(e,r,i=0,a=0,o=0)=>{if(t<e)return null;let s=px(t,e,r);return[i*s,a*s+n,o*s]};if(e===1072)return r(0,.06,0,-20);if(e===1069)return r(.06,.13,-55);if(e===1065)return r(.13,.23,-75);if(e===1074)return r(.23,.31,-72);let i=-75*px(t,.52,.61);if(e===1068)return t<.25?null:[0,n+i,0];if(e===1067)return t<.31?null:[0,n+i+42*px(t,.31,.37),0];if(e===1071)return t<.37?null:[0,n+i+48*px(t,.37,.45),0];if(e===1073)return t<.45?null:[0,n+i,-50*px(t,.45,.52)-20*px(t,.61,.67)];if(e===1066)return r(.67,.75,0,0,-56);if(e===1070)return r(.75,.81,-51)}(e,n);return t&&(t[0]+=21*p5(n,.92,1)),t}return t===96?e===282?[-56*p5(n,0,.3),0,0]:e===283?n<.3?null:[0,100*p5(n,.3,.72),0]:n<.72?null:[0,-46*p5(n,.72,1),0]:t>=219&&t<=221?function(e,t,n){if(t===219){let t=69*dx(n,.51,1);return e===696?[0,-25*dx(n,0,.17),t]:n<.18?null:[-39*dx(n,.18,.49),0,t]}if(t===220)return[0,-50*dx(n,.02,.61),0];if(t===221){let t=99*dx(n,.63,.83);return e===702?[0,-20*dx(n,0,.09),t]:e===705||e===704?n<.1?null:[0,0,t-70*dx(n,.1,.24)]:e===701||e===700?n<.25?null:[0,0,t-56*dx(n,.25,.39)]:e===703?n<.4?null:[0,0,t-45*dx(n,.4,.51)]:n<.52?null:[-39*dx(n,.52,.62)-30*dx(n,.84,1),0,t]}}(e,t,n):t<=60?function(e,t,n){let r=(e,t,r)=>s5(n,e,t,r,0,0),i=(e,t,r)=>s5(n,e,t,0,r,0),a=(e,t,r)=>s5(n,e,t,0,0,r),o=(e,t)=>o5(n,e,t);switch(t){case 26:return e===90?i(.02,.41,-56):r(.42,1,120);case 27:return e===0?i(.02,.78,21):i(.23,1,21);case 28:case 29:{let t=-67*o(.52,.8);if(e===2||e===6)return n<.29?null:[-46*o(.3,.51),t,0];let r=20*o(.81,1);return e===3||e===7?[r,t-22*o(0,.11),0]:n<.1?null:[r-34*o(.1,.28),t,0]}case 30:case 31:{let t=-108*o(.63,1);return e===8||e===141?[0,t-20*o(0,.13),0]:e===10||e===144?n<.12?null:[0,t-47*o(.12,.27),0]:e===11||e===143?n<.35?null:[0,t+103*o(.35,.52),0]:e===9||e===145?n<.23?null:[0,t+37*o(.23,.35),0]:n<.52?null:[0,t+44*o(.52,.63),0]}case 32:return e===91?r(.02,.79,44):r(.21,1,44);case 33:return e===93?r(.02,.5,53):r(.51,1,46);case 34:{let t=85*o(.76,1),r=65*o(.57,.76);return e===99?[t,-29*o(0,.11),0]:e===100?n<.1?null:[t,0,50*o(.1,.24)]:e===101||e===102?n<.24?null:[t,0,(e===101?39:-39)*o(.24,.4)]:e===95||e===96?n<.4?null:[t-32*o(.4,.56),0,0]:e===103||e===104?n<.4?null:[t+r,-21*o(.4,.45),0]:n<.45?null:[t+r-35*o(.45,.57),0,0]}case 35:case 43:return e===105||e===108?r(.02,.74,e===105?-70:70):r(.24,1,-58);case 36:case 44:return e===110||e===111?i(0,.29,-32):a(.28,1,e===107?75:-75);case 37:case 46:return e===113||e===116?i(.03,.77,-48):i(.22,1,48);case 38:case 45:return i(.04,1,51);case 39:case 47:return e===119||e===121?i(.03,.81,-42):i(.2,1,42);case 40:case 48:{let t=-108*o(.58,.83);return e===133||e===132?[t,-26*o(0,.09),0]:e===124||e===126?n<.09?null:[t+30*o(.09,.2),0,0]:e===131||e===130?n<.2?null:[t+65*o(.2,.34),0,0]:e===125||e===127||e===134||e===135?n<.34?null:[t+51*o(.34,.46),0,0]:e===140||e===123?n<.46?null:[t+48*o(.46,.58),0,0]:r(.83,1,52)}case 51:{let t=-68*o(.69,1);return e===148?[0,t-24*o(0,.12),0]:e===146?n<.12?null:[-30*o(.12,.3)-30*o(.52,.69),t,0]:n<.31?null:[0,t+43*o(.31,.51),0]}case 52:{let t=-75*o(.43,.78);return e===149?[t,-40*o(0,.19),0]:e===150?r(.78,1,-49):n<.19?null:[t,0,(e===151||e===152?42:-42)*o(.19,.43)]}case 54:return e===157||e===162?a(.04,.55,-65):a(.45,1,65);case 55:case 57:{let r=t===55?-1:1,i=r*89*o(.53,1);return e===159||e===166?[0,-35*o(0,.22),i]:e===160||e===161?n<.23?null:[0,0,i+35*o(.23,.5)]:n<.23?null:[0,0,i+r*39*o(.23,.5)]}case 56:{if(e===165)return a(.58,1,62);let t=63*o(.34,.59);if(e===164)return[0,-20*o(0,.1),t];let r=-39*o(.11,.33);return n<.11?null:[.766044*r,.642788*r,t]}case 59:{let t=-62*o(.46,.75);return e===170||e===171?[0,t-27*o(0,.18),0]:n<.18?null:[25*o(.18,.45)+30.5*o(.76,1),t,0]}case 60:{let t=e===173||e===174,r=t?-60*o(.36,.57):108*o(.57,.87);return e===173||e===172?[0,-28*o(0,.13),r]:e===176?n<.14?null:[0,0,r-42*o(.14,.36)]:n<.14?null:[0,0,r+(t?-40:40)*o(.14,.36)]}}}(e,t,n):t>=109&&t<=116||t>=145&&t<=152?function(e,t,n){let r=(e,t)=>mx(n,e,t),i=(e,t,i)=>n<e?null:[i*r(e,t),0,0],a=(e,t,i)=>n<e?null:[0,i*r(e,t),0],o=(e,t,i)=>n<e?null:[0,0,i*r(e,t)],s=t<=116?t<113?-1:1:t<149?-1:1;switch(t){case 109:case 113:{let t=-83*r(.58,1);return e===465||e===463?[0,-29*r(0,.19),0]:e===467||e===470?n<.18?null:[t,-28*r(.18,.34),0]:n<.34?null:[t+37*r(.34,.57),0,0]}case 110:case 114:return e===385||e===389?o(.02,.39,-s*46):i(.4,1,59);case 111:case 115:return e===388||e===392?o(.02,.36,-s*49):a(.32,.66,-47);case 112:case 116:return a(.65,1,-47);case 145:case 149:return e===440||e===441?o(0,.59,s*64):i(.59,1,s*48);case 146:case 150:{let t=e===459||e===461,i=e===458||e===460,a=e===446||e===447,o=Math.sin(Math.PI/18),c=Math.cos(Math.PI/18),l=48*r(.7,.86),u=72*r(.5,.7),d=o*l,f=s*(u+c*l);if(i)d-=21*r(0,.1);else if(t){if(n<.1)return null;f+=s*59*r(.1,.23)}else if(a){if(n<.24)return null;f-=s*42*r(.24,.36)}else{if(n<.36)return null;let e=58*r(.36,.5);d-=o*e,f-=s*c*e}return[0,d,f]}case 147:case 151:{let t=-89*r(.33,.56);return e===456||e===457?[0,t-24*r(0,.1),0]:e===454||e===455?n<.1?null:[49*r(.1,.28),t,0]:e===442||e===451?n<.17?null:[-s*53*r(.17,.32),t,0]:e===452||e===453?a(.56,.72,-53):i(.72,1,100)}case 148:case 152:return i(.02,.69,-104)}}(e,t,n):t>=117&&t<=134&&t!==126?function(e,t,n){if(t>=127&&t<=134)return function(e,t,n){let r=(e,t)=>gx(n,e,t);if(t===127)return e===327?[0,0,0]:n<=.05?null:[-91*r(.05,1),0,0];if(t===128)return e===328?function(e){let t=_x(328,128,e),n=Math.cos(t),r=Math.sin(t),i=-46-13*(1-gx(e,.2,.36))-50.08*(1-gx(e,.43,.72)),a=44*gx(e,0,.2)+Math.tan(t)*Math.max(0,-50-i)*.5;return[-109.08-(i*n-a*r),-(i*r+a*n),0]}(n):n<=.72?null:[-48*r(.72,1),0,0];if(t===129)return[24*r(.48,1),-43*r(0,.46),0];if(t===130)return e===333?n<=.46?null:[82*r(.46,1),0,0]:[0,-42*r(0,.43),0];if(t===131||t===133){let t=e===337||e===338||e===343||e===344;return t&&n<=.06?null:[0,-(t?40*r(.06,.43):0)-56*r(.48,1),0]}return t===132?[0,42*r(0,1),0]:function(e,t){let n=(e,n)=>gx(t,e,n),r=-62*n(.8,1);return e===323?[0,r,0]:e===322?t<=.02?null:[-45*n(.02,.13),r,0]:e===324?t<=.14?null:[-39*n(.24,.33),r-49*n(.14,.23),0]:e===320||e===321?t<=.32?null:[(e===320?e5(t):0)-19.75*n(.56,.63),r-55*n(.46,.55),0]:e===325?t<=.61?null:[-1.25*n(.7,.74),r-44*n(.61,.7),0]:t<=.69?null:[-70*n(.69,.79),r,0]}(e,n)}(e,t,n);let r=(e,t)=>gx(n,e,t);if(t===117)return e===296?[0,0,0]:n<=.1?null:[0,0,57*r(.1,1)];if(t===118)return[0,0,(e===298?46:-46)*r(0,1)];if(t===119)return[-52*r(0,1),0,0];if(t===120)return[76*r(0,1),0,0];if(t===121){let t=e===302||e===305?-1:1,i=e===304||e===305;if(i&&n<=.06)return null;let a=i?34*r(.06,.46):0;return[0,0,t*(66*r(.5,1)-a)]}if(t===122){let t=e===306;if(t&&n<=.04)return null;let i=t?35*r(.04,.35):0;return[0,-41*r(.37,.69),i-25*r(.7,1)]}if(t===123){let t=-58*r(.53,.77);return e===312?[0,t,0]:e===309?n<=.02?null:[10*r(.18,.29),t-38*r(.02,.18),0]:e===308||e===310?n<=.3?null:[0,t-41*r(.3,.52),0]:n<=.78?null:[0,0,(e===313?-52:52)*r(.78,1)]}if(t===124){if(e===311)return[0,-61*r(0,.44),0];if(n<=.14)return null;let t=e===314?34*r(.14,.51):0;return[83*r(.53,1)-t,0,0]}return t===125?[0,51*r(0,1),0]:null}(e,t,n):t>=157&&t<=166?function(e,t,n){if(t>=157&&t<=159){let[r,i,a]=l5[t-157];return e===r?t===157?[0,0,0]:d5(n,0,.21,36):e===i?d5(n,t===157?.06:.22,.56,44):e===a?d5(n,t===157?.22:.34,.71,44):d5(n,.66,1,36)}if(t===160){let t=e<500?1:-1,r=(2-(e-(t===1?494:500)))*.21;return n<=r?null:[0,0,t*33*u5(n,r,r+.58)]}if(t===161||t===163)return function(e,t,n){let r=t===161?1:-1,i=e>=511&&e<=514||e>=518&&e<=521,a=e===515||e===517||e===509||e===510,o=e===515||e===509||e===518||e===519||e===513||e===514?1:-1,s=n/(t===161?1:.8);if(i&&s<=.055||a&&s<=.3)return null;let c=i?33*u5(s,.055,.29):a?36*u5(s,.3,.55):0,l=56*u5(s,.56,1);return[o*c,-.6*l,r*.8*l]}(e,t,n);if(t===162){let t=e===503?0:e<506?.06:.17;return n<=t?null:[(e===503?0:48*u5(n,t,t+.32))+42*u5(n,.52,1),0,0]}if(t===164)return d5(n,0,1,40);if(t===165){let t=e<528;if(t&&n<=.07)return null;let r=t?(e===526||e===524?1:-1)*35*u5(n,.07,.49):0;return[44*u5(n,.52,1),r,0]}return t===166?d5(n,0,1,-40):null}(e,t,n):g5(e,t,n)}function e7(e,t,n){if(t<=60)return function(e,t,n){if(e===106&&t===41||e===109&&t===49)return o5(n,.57,.8);if(e===105&&t===42||e===108&&t===50)return o5(n,.56,1);if(e===2&&t===41||e===6&&t===49)return 1-o5(n,.01,.22);if(e===2&&t===42||e===6&&t===50)return o5(n,0,.55);if(e===140&&t===41||e===123&&t===49)return o5(n,.04,.31);if(e===165&&t===56)return .23;if(e===165&&t===57)return 1-.77*o5(n,.02,.42);if(e===165&&t===60)return o5(n,.86,1)}(e,t,n);if(t>=105&&t<=152)return function(e,t,n){if(e===386&&t===111||e===390&&t===115)return mx(n,.67,1);if(e===450&&t===146||e===443&&t===150)return mx(n,.87,1);if(e===442&&t===148||e===451&&t===152)return mx(n,.69,1);if(e===468||e===462){let r=e===468?147:151;if(t<r)return-1.15;if(t===r)return-1.15*mx(n,.61,.82)}}(e,t,n);if(t===215||t===220||t===222)return function(e,t,n){if(t===215&&(e===674||e===675))return dx(n,.7,1);if(t===220&&e===694)return dx(n,.63,1);if(t===222&&(e===676||e===677))return dx(n,.79,1)}(e,t,n);if(t===417||t===422)return p5(n,.65,1);if(h5.has(t))return p5(n,.77,1)}var t7=[[26,34,33,520],[30,42,43,430],[34,38,37,480],[36,117,31],[41,42,36,440],[43,-144,32,440],[44,-63,31],[49,-144,36,440],[53,-145,47,460],[56,-145,31,530],[61,-151,32],[68,34,33],[74,-146,37],[80,-149,33],[82,-147,33,720],[84,-145,33,520],[89,-146,40,450],[91,-148,29],[97,-148,34,550],[98,-145,30,760],[99,35,33],[109,35,34],[112,35,35],[117,35,32],[136,33,36],[137,-34,32],[139,-145,32],[145,-143,37,480],[149,37,37,480],[153,33,38,620],[157,0,-85],[161,27,21],[162,35,35],[166,-32,37],[167,34,35,675],[168,31,35],[175,34,34,650],[180,32,33,1390],[181,35,33,560],[185,-143,35,620],[187,35,36,640],[191,34,34,530],[196,38,31],[206,34,34,570],[210,38,28],[215,36,37,460],[217,42,32],[222,35,38,560],[224,32,34],[230,36,36,680],[231,-145,32],[237,-143,34,680],[238,37,34,690],[239,-143,36,690],[240,32,39,800],[242,31,30],[247,38,33,705],[248,33,39],[256,30,28],[262,35,41],[263,39,30],[268,34,37],[270,35,31],[275,33,36,1150],[276,-145,33],[281,-143,32,705],[282,-145,37],[290,-145,31],[296,-145,39],[297,-142,32],[303,-146,37],[305,-145,31],[310,-146,35,1150],[311,36,-41,840],[312,35,38,610],[313,-143,36,680],[314,-35,-32],[320,-146,35],[323,-47,30],[328,-146,35],[335,-145,35,1e3],[336,34,33,720],[338,36,-33],[345,35,36],[346,143,32],[351,37,36],[357,36,35,1e3],[358,36,-42,930],[359,-146,35,800],[360,-140,28,540],[361,-37,30,540],[362,-143,35,540],[366,-35,32],[370,-144,31,560],[371,53,34],[377,123,36],[379,-142,33,650],[381,-61,-35],[391,119,33],[397,119,31],[399,39,36,790],[400,39,39,510],[402,37,-32],[408,34,40],[409,38,40,615],[410,31,42,540],[413,20,35],[416,0,12],[417,15,54,405],[418,-152,35],[421,-175,12],[422,-164,54,405],[423,34,36,510],[425,36,35,560],[426,-144,34,560],[427,34,-36],[433,34,39],[435,34,28],[440,36,39],[442,-144,-35],[448,34,35],[450,34,-31],[451,36,34],[453,33,32,1160],[454,24,31],[456,36,26,1600]],n7={41:[0,8,86],49:[0,8,-86],74:[0,-90,0],82:[-126,0,0],97:[-79,0,0],112:[0,-84,0],116:[0,-84,0],126:[0,-97,0],135:[108,0,0],167:[100,0,0],175:[0,-120,0],180:[-185,0,0],206:[0,-95,0],215:[0,-105,0],222:[0,-88,0],230:[0,-85,0],237:[0,-85,0],247:[0,0,102],262:[0,0,62],268:[72,0,0],274:[0,-60,0],275:[0,0,148],281:[0,0,-102],296:[0,0,-62],303:[72,0,0],309:[0,-60,0],310:[0,0,-148],328:[-65,0,0],335:[0,0,-139],351:[-65,0,0],357:[0,0,139],370:[-92,0,0],379:[0,-120,0],399:[130,0,0],409:[0,-98,0],417:[0,0,96],422:[0,0,-96],440:[0,0,80],449:[0,0,100],453:[0,-169,0],456:[0,0,166]},r7={steps:[{step:1,bag:1,parts:[{id:`5780`,color:0,element:`6509233`,indices:[13]},{id:`2780`,color:0,element:`6279875`,indices:[14]}],scope:1},{step:2,bag:1,parts:[{id:`18654`,color:72,element:`6100030`,indices:[15]}],scope:1},{step:3,bag:1,parts:[{id:`14720`,color:72,element:`6396959`,indices:[16]},{id:`32184`,color:0,element:`6276951`,indices:[17]},{id:`15462`,color:70,element:`6159763`,indices:[18]}],scope:1},{step:4,bag:1,parts:[{id:`5780`,color:0,element:`6509233`,indices:[19]},{id:`2780`,color:0,element:`6279875`,indices:[34]},{id:`18654`,color:72,element:`6100030`,indices:[33]},{id:`15462`,color:70,element:`6159763`,indices:[20]}],scope:1},{step:5,bag:1,parts:[{id:`42003`,color:72,element:`6273715`,indices:[22]},{id:`42003`,color:72,element:`6273715`,indices:[21]}],scope:1},{step:6,bag:1,parts:[{id:`59443`,color:25,element:`6143028`,indices:[23]},{id:`59443`,color:25,element:`6143028`,indices:[24]}],scope:1},{step:7,bag:1,parts:[{id:`14720`,color:72,element:`6396959`,indices:[25]},{id:`2780`,color:0,element:`6279875`,indices:[29]},{id:`32316`,color:14,element:`4142133`,indices:[30]},{id:`32184`,color:0,element:`6276951`,indices:[28]},{id:`87083`,color:72,element:`6083620`,indices:[27]},{id:`87083`,color:72,element:`6083620`,indices:[26]}],scope:1},{step:8,bag:1,parts:[{id:`32278`,color:0,element:`4542573`,indices:[35]},{id:`6558`,color:1,element:`6299413`,indices:[31]},{id:`6558`,color:1,element:`6299413`,indices:[32]}],scope:1},{step:9,bag:1,parts:[{id:`63869`,color:0,element:`6362991`,indices:[36]},{id:`44294`,color:14,element:`6130009`,indices:[39]},{id:`60483`,color:0,element:`6265091`,indices:[37]},{id:`2780`,color:0,element:`6279875`,indices:[38]}],scope:1},{step:10,bag:1,parts:[{id:`32034`,color:0,element:`6271869`,indices:[41]},{id:`32062`,color:4,element:`4142865`,indices:[42]},{id:`32013`,color:0,element:`6284699`,indices:[40]},{id:`6558`,color:1,element:`6299413`,indices:[43]}],scope:1},{step:11,bag:1,parts:[{id:`32278`,color:0,element:`4542573`,indices:[44]}],scope:1},{step:12,bag:1,parts:[{id:`60483`,color:0,element:`6265091`,indices:[45]},{id:`2780`,color:0,element:`6279875`,indices:[46]}],scope:1},{step:13,bag:1,parts:[{id:`63869`,color:0,element:`6362991`,indices:[47]}],scope:1},{step:14,bag:1,parts:[{id:`32278`,color:0,element:`4542573`,indices:[49]},{id:`6558`,color:1,element:`6299413`,indices:[53]},{id:`6558`,color:1,element:`6299413`,indices:[52]},{id:`6558`,color:1,element:`6299413`,indices:[51]},{id:`69819`,color:71,element:`6349478`,indices:[54]},{id:`18651`,color:0,element:`6089119`,indices:[55]},{id:`32184`,color:0,element:`6276951`,indices:[48]},{id:`11214`,color:4,element:`6209519`,indices:[50]}],scope:1},{step:15,bag:1,parts:[{id:`14720`,color:72,element:`6396959`,indices:[58]},{id:`11214`,color:4,element:`6209519`,indices:[56]},{id:`11214`,color:4,element:`6209519`,indices:[57]}],scope:1},{step:16,bag:1,parts:[{id:`32278`,color:0,element:`4542573`,indices:[59]}],scope:1},{step:17,bag:1,parts:[{id:`32013`,color:4,element:`6332580`,indices:[60]},{id:`43093`,color:1,element:`4206482`,indices:[62]},{id:`32013`,color:4,element:`6332580`,indices:[61]},{id:`43093`,color:1,element:`4206482`,indices:[63]}],scope:1},{step:18,bag:1,parts:[{id:`60485`,color:71,element:`4535768`,indices:[65]},{id:`59443`,color:25,element:`6143028`,indices:[64]}],scope:1},{step:19,bag:1,parts:[{id:`42003`,color:72,element:`6273715`,indices:[67]},{id:`44294`,color:14,element:`6130009`,indices:[66]}],scope:1},{step:20,bag:1,parts:[{id:`32523`,color:71,element:`4211655`,indices:[70]},{id:`2780`,color:0,element:`6279875`,indices:[71]},{id:`32523`,color:71,element:`4211655`,indices:[69]},{id:`2780`,color:0,element:`6279875`,indices:[72]}],scope:1},{step:21,bag:1,parts:[{id:`60483`,color:0,element:`6265091`,indices:[73]},{id:`4519`,color:14,element:`6130007`,indices:[74]},{id:`32054`,color:25,element:`6347790`,indices:[75]},{id:`89954p01`,color:4,element:`6378481`,indices:[138,139,1364]}],scope:1},{step:22,bag:1,parts:[{id:`60483`,color:0,element:`6265091`,indices:[77]},{id:`4519`,color:14,element:`6130007`,indices:[76]},{id:`32054`,color:25,element:`6347790`,indices:[78]},{id:`89954p01`,color:4,element:`6378481`,indices:[136,137,1363]}],scope:1},{step:23,bag:1,parts:[{id:`42003`,color:72,element:`6273715`,indices:[81]},{id:`2780`,color:0,element:`6279875`,indices:[79]},{id:`42003`,color:72,element:`6273715`,indices:[82]},{id:`43093`,color:1,element:`4206482`,indices:[80]}],scope:1},{step:24,bag:1,parts:[{id:`42003`,color:72,element:`6273715`,indices:[83]},{id:`2780`,color:0,element:`6279875`,indices:[86]},{id:`42003`,color:72,element:`6273715`,indices:[84]},{id:`43093`,color:1,element:`4206482`,indices:[85]}],scope:1},{step:25,bag:1,parts:[{id:`87761`,color:0,element:`6327430`,indices:[87]},{id:`6628`,color:4,element:`6360104`,indices:[89]},{id:`6628`,color:4,element:`6360104`,indices:[88]}],scope:1},{step:26,bag:1,parts:[{id:`69778`,color:1,element:`6396479`,indices:[90]},{id:`15462`,color:70,element:`6159763`,indices:[68]}],scope:1},{step:27,bag:1,parts:[{id:`5996`,color:0,element:`6506200`,indices:[0]},{id:`5996`,color:0,element:`6506200`,indices:[1]}],scope:1},{step:28,bag:1,parts:[{id:`60483`,color:0,element:`6265091`,indices:[3]},{id:`32556b`,color:19,element:`6321305`,indices:[4]},{id:`5780`,color:0,element:`6509233`,indices:[2]}],scope:1},{step:29,bag:1,parts:[{id:`60483`,color:0,element:`6265091`,indices:[7]},{id:`32556b`,color:19,element:`6321305`,indices:[5]},{id:`5780`,color:0,element:`6509233`,indices:[6]}],scope:1},{step:30,bag:1,parts:[{id:`44294`,color:14,element:`6130009`,indices:[8]},{id:`5995`,color:71,element:`6506199`,indices:[10]},{id:`71708`,color:72,element:`6353303`,indices:[11]},{id:`2780`,color:0,element:`6279875`,indices:[9]},{id:`3673`,color:14,element:`6331822`,indices:[12]}],scope:1},{step:31,bag:1,parts:[{id:`44294`,color:14,element:`6130009`,indices:[141]},{id:`5995`,color:71,element:`6506199`,indices:[144]},{id:`71708`,color:72,element:`6353303`,indices:[143]},{id:`2780`,color:0,element:`6279875`,indices:[145]},{id:`3673`,color:14,element:`6331822`,indices:[142]}],scope:1},{step:32,bag:1,parts:[{id:`43093`,color:1,element:`4206482`,indices:[91]},{id:`43093`,color:1,element:`4206482`,indices:[92]}],scope:1},{step:33,bag:1,parts:[{id:`32017`,color:14,element:`4503425`,indices:[93]},{id:`11478`,color:15,element:`6360069`,indices:[94]}],scope:1},{step:34,bag:1,parts:[{id:`6558`,color:1,element:`6299413`,indices:[100]},{id:`18654`,color:72,element:`6100030`,indices:[99]},{id:`32184`,color:0,element:`6276951`,indices:[101]},{id:`32184`,color:0,element:`6276951`,indices:[102]},{id:`11214`,color:4,element:`6209519`,indices:[95]},{id:`11214`,color:4,element:`6209519`,indices:[96]},{id:`32062`,color:4,element:`4142865`,indices:[97]},{id:`11947`,color:0,element:`6319983`,indices:[103]},{id:`32062`,color:4,element:`4142865`,indices:[98]},{id:`11946`,color:0,element:`6316923`,indices:[104]}],scope:1},{step:35,bag:1,parts:[{id:`3705`,color:0,element:`370526`,indices:[105]},{id:`4519`,color:14,element:`6130007`,indices:[106]}],scope:1},{step:36,bag:1,parts:[{id:`65766`,color:0,element:`6352693`,indices:[110]},{id:`92909`,color:72,element:`4610378`,indices:[107]}],scope:36},{step:37,bag:1,parts:[{id:`6628`,color:4,element:`6360104`,indices:[113]},{id:`6628`,color:4,element:`6360104`,indices:[114]}],scope:36},{step:38,bag:1,parts:[{id:`2736`,color:71,element:`6443149`,indices:[117]}],scope:36},{step:39,bag:1,parts:[{id:`5997`,color:0,element:`6506201`,indices:[119]},{id:`5997`,color:0,element:`6506201`,indices:[120]}],scope:36},{step:40,bag:1,parts:[{id:`6632`,color:71,element:`6360043`,indices:[133]},{id:`4519`,color:14,element:`6130007`,indices:[124]},{id:`99773`,color:72,element:`6331431`,indices:[131]},{id:`4519`,color:14,element:`6130007`,indices:[125]},{id:`6628`,color:4,element:`6360104`,indices:[134]},{id:`5996`,color:0,element:`6506200`,indices:[140]},{id:`11478`,color:72,element:`6370946`,indices:[129]}],scope:36},{step:41,bag:1,parts:[],scope:1,attach:36},{step:42,bag:1,parts:[],scope:1},{step:43,bag:1,parts:[{id:`3705`,color:0,element:`370526`,indices:[108]},{id:`4519`,color:14,element:`6130007`,indices:[109]}],scope:1},{step:44,bag:1,parts:[{id:`65766`,color:0,element:`6352693`,indices:[111]},{id:`92909`,color:72,element:`4610378`,indices:[112]}],scope:44},{step:45,bag:1,parts:[{id:`2736`,color:71,element:`6443149`,indices:[118]}],scope:44},{step:46,bag:1,parts:[{id:`6628`,color:4,element:`6360104`,indices:[115]},{id:`6628`,color:4,element:`6360104`,indices:[116]}],scope:44},{step:47,bag:1,parts:[{id:`5997`,color:0,element:`6506201`,indices:[121]},{id:`5997`,color:0,element:`6506201`,indices:[122]}],scope:44},{step:48,bag:1,parts:[{id:`6632`,color:71,element:`6360043`,indices:[132]},{id:`4519`,color:14,element:`6130007`,indices:[126]},{id:`99773`,color:72,element:`6331431`,indices:[130]},{id:`4519`,color:14,element:`6130007`,indices:[127]},{id:`6628`,color:4,element:`6360104`,indices:[135]},{id:`5996`,color:0,element:`6506200`,indices:[123]},{id:`11478`,color:72,element:`6370946`,indices:[128]}],scope:44},{step:49,bag:1,parts:[],scope:1,attach:44},{step:50,bag:1,parts:[],scope:1},{step:51,bag:1,parts:[{id:`69819`,color:71,element:`6349478`,indices:[148]},{id:`18651`,color:0,element:`6089119`,indices:[146]},{id:`32184`,color:0,element:`6276951`,indices:[147]}],scope:1},{step:52,bag:1,parts:[{id:`39793`,color:72,element:`6317653`,indices:[149]},{id:`2780`,color:0,element:`6279875`,indices:[151]},{id:`2780`,color:0,element:`6279875`,indices:[152]},{id:`2780`,color:0,element:`6279875`,indices:[153]},{id:`2780`,color:0,element:`6279875`,indices:[154]},{id:`59443`,color:25,element:`6143028`,indices:[150]}],scope:1},{step:53,bag:1,parts:[],scope:1},{step:54,bag:1,parts:[{id:`6558`,color:1,element:`6299413`,indices:[157]},{id:`6558`,color:1,element:`6299413`,indices:[162]},{id:`11214`,color:4,element:`6209519`,indices:[155]},{id:`11214`,color:4,element:`6209519`,indices:[156]}],scope:1},{step:55,bag:1,parts:[{id:`32278`,color:4,element:`4542575`,indices:[159]},{id:`6558`,color:1,element:`6299413`,indices:[160]},{id:`6558`,color:1,element:`6299413`,indices:[161]},{id:`15100`,color:4,element:`6334505`,indices:[158]}],scope:1},{step:56,bag:1,parts:[{id:`32013`,color:4,element:`6332580`,indices:[164]},{id:`32062`,color:4,element:`4142865`,indices:[163]},{id:`18944`,color:4,element:`6334499`,indices:[165]}],scope:1},{step:57,bag:1,parts:[{id:`32278`,color:4,element:`4542575`,indices:[166]},{id:`15100`,color:4,element:`6334505`,indices:[167]}],scope:1},{step:58,bag:1,parts:[],scope:1},{step:59,bag:1,parts:[{id:`92907`,color:0,element:`6279021`,indices:[170]},{id:`32062`,color:4,element:`4142865`,indices:[169]},{id:`92907`,color:0,element:`6279021`,indices:[171]},{id:`32062`,color:4,element:`4142865`,indices:[168]}],scope:1},{step:60,bag:1,parts:[{id:`32140`,color:0,element:`6271825`,indices:[173]},{id:`2780`,color:0,element:`6279875`,indices:[174]},{id:`32073`,color:71,element:`4211639`,indices:[176]},{id:`32140`,color:0,element:`6271825`,indices:[172]},{id:`2780`,color:0,element:`6279875`,indices:[175]}],scope:1},{step:61,bag:2,parts:[{id:`60483`,color:4,element:`6390264`,indices:[186]},{id:`2780`,color:0,element:`6279875`,indices:[183]}],scope:61},{step:62,bag:2,parts:[{id:`10197`,color:72,element:`6005331`,indices:[188]},{id:`71682`,color:0,element:`6331026`,indices:[181]}],scope:61},{step:63,bag:2,parts:[{id:`6558`,color:1,element:`6299413`,indices:[185]},{id:`32184`,color:0,element:`6276951`,indices:[180]}],scope:61},{step:64,bag:2,parts:[{id:`60483`,color:4,element:`6390264`,indices:[195]},{id:`2780`,color:0,element:`6279875`,indices:[184]},{id:`10197`,color:72,element:`6005331`,indices:[187]},{id:`71682`,color:0,element:`6331026`,indices:[182]}],scope:61},{step:65,bag:2,parts:[{id:`22961`,color:1,element:`6392886`,indices:[191]},{id:`11214`,color:4,element:`6209519`,indices:[189]}],scope:61},{step:66,bag:2,parts:[{id:`32316`,color:14,element:`4142133`,indices:[194]}],scope:61},{step:67,bag:2,parts:[{id:`32184`,color:0,element:`6276951`,indices:[193]},{id:`43093`,color:1,element:`4206482`,indices:[190]},{id:`18651`,color:0,element:`6089119`,indices:[192]}],scope:61},{step:68,bag:2,parts:[{id:`32524`,color:71,element:`4495930`,indices:[196]},{id:`15462`,color:70,element:`6159763`,indices:[198]},{id:`69778`,color:1,element:`6396479`,indices:[197]}],scope:68},{step:69,bag:2,parts:[{id:`3706`,color:4,element:`6130002`,indices:[199]},{id:`69779`,color:321,element:`6396480`,indices:[200]}],scope:68},{step:70,bag:2,parts:[{id:`32063`,color:14,element:`6170294`,indices:[201]}],scope:68},{step:71,bag:2,parts:[{id:`32063`,color:14,element:`6170294`,indices:[204]},{id:`32209`,color:72,element:`4508553`,indices:[202]},{id:`87083`,color:72,element:`6083620`,indices:[203]},{id:`94925`,color:71,element:`4640536`,indices:[206]}],scope:68},{step:72,bag:2,parts:[{id:`94925`,color:71,element:`4640536`,indices:[205]}],scope:68},{step:73,bag:2,parts:[{id:`10928`,color:72,element:`6012451`,indices:[207]},{id:`10928`,color:72,element:`6012451`,indices:[208]}],scope:68},{step:74,bag:2,parts:[],scope:61,attach:68},{step:75,bag:2,parts:[{id:`32523`,color:14,element:`4153707`,indices:[209]}],scope:61},{step:76,bag:2,parts:[{id:`42003`,color:72,element:`6273715`,indices:[213]},{id:`44294`,color:14,element:`6130009`,indices:[211]},{id:`32140`,color:0,element:`6271825`,indices:[214]},{id:`32140`,color:0,element:`6271825`,indices:[215]},{id:`87082`,color:27,element:`6526674`,indices:[212]},{id:`32123a`,color:14,element:`6271167`,indices:[210]}],scope:61},{step:77,bag:2,parts:[{id:`40001`,color:0,element:`6378464`,indices:[216]}],scope:61},{step:78,bag:2,parts:[{id:`59443`,color:25,element:`6143028`,indices:[218]},{id:`3707`,color:0,element:`370726`,indices:[217]}],scope:61},{step:79,bag:2,parts:[{id:`2780`,color:0,element:`6279875`,indices:[219]},{id:`2780`,color:0,element:`6279875`,indices:[220]}],scope:61},{step:80,bag:2,parts:[{id:`67491`,color:0,element:`6377025`,indices:[223]},{id:`2780`,color:0,element:`6279875`,indices:[221]},{id:`67491`,color:0,element:`6377025`,indices:[224]},{id:`2780`,color:0,element:`6279875`,indices:[222]}],scope:61},{step:81,bag:2,parts:[{id:`77765`,color:71,element:`6338962`,indices:[177]},{id:`77765`,color:71,element:`6338962`,indices:[178]}],scope:61},{step:82,bag:2,parts:[{id:`77765`,color:71,element:`6338962`,indices:[179]}],scope:1,attach:61},{step:83,bag:2,parts:[{id:`71710`,color:72,element:`6396963`,indices:[229]},{id:`11214`,color:4,element:`6209519`,indices:[227]},{id:`6558`,color:1,element:`6299413`,indices:[228]},{id:`2780`,color:0,element:`6279875`,indices:[225]},{id:`2780`,color:0,element:`6279875`,indices:[226]},{id:`71710`,color:72,element:`6396963`,indices:[234]},{id:`11214`,color:4,element:`6209519`,indices:[232]},{id:`6558`,color:1,element:`6299413`,indices:[233]},{id:`2780`,color:0,element:`6279875`,indices:[230]},{id:`2780`,color:0,element:`6279875`,indices:[231]}],scope:1},{step:84,bag:2,parts:[{id:`60484`,color:0,element:`4552347`,indices:[235]},{id:`60484`,color:0,element:`4552347`,indices:[236]}],scope:1},{step:85,bag:2,parts:[{id:`11214`,color:4,element:`6209519`,indices:[246]},{id:`6632`,color:0,element:`6331723`,indices:[244]},{id:`6632`,color:0,element:`6331723`,indices:[245]},{id:`18651`,color:0,element:`6089119`,indices:[242]},{id:`2387`,color:0,element:`6510991`,indices:[243]},{id:`11214`,color:4,element:`6209519`,indices:[241]},{id:`6632`,color:0,element:`6331723`,indices:[240]},{id:`6632`,color:0,element:`6331723`,indices:[239]},{id:`18651`,color:0,element:`6089119`,indices:[237]},{id:`2389`,color:0,element:`6513874`,indices:[238]}],scope:1},{step:86,bag:2,parts:[{id:`32054`,color:25,element:`6347790`,indices:[247]},{id:`32054`,color:25,element:`6347790`,indices:[248]}],scope:1},{step:87,bag:2,parts:[{id:`32449`,color:4,element:`6330205`,indices:[252]},{id:`44294`,color:14,element:`6130009`,indices:[253]},{id:`32063`,color:4,element:`6398773`,indices:[250]},{id:`32063`,color:4,element:`6398773`,indices:[249]},{id:`32449`,color:4,element:`6330205`,indices:[251]}],scope:1},{step:88,bag:2,parts:[{id:`32123a`,color:71,element:`6271165`,indices:[254]},{id:`32123a`,color:71,element:`6271165`,indices:[255]}],scope:1},{step:89,bag:2,parts:[{id:`32348`,color:0,element:`6278125`,indices:[256]},{id:`43093`,color:1,element:`4206482`,indices:[259]},{id:`43093`,color:1,element:`4206482`,indices:[260]},{id:`32348`,color:0,element:`6278125`,indices:[257]},{id:`43093`,color:1,element:`4206482`,indices:[258]},{id:`43093`,color:1,element:`4206482`,indices:[261]}],scope:1},{step:90,bag:2,parts:[{id:`32054`,color:25,element:`6347790`,indices:[262]},{id:`32054`,color:25,element:`6347790`,indices:[263]},{id:`32054`,color:25,element:`6347790`,indices:[266]},{id:`32054`,color:25,element:`6347790`,indices:[267]},{id:`32054`,color:25,element:`6347790`,indices:[264]},{id:`32054`,color:25,element:`6347790`,indices:[265]},{id:`32054`,color:25,element:`6347790`,indices:[268]},{id:`32054`,color:25,element:`6347790`,indices:[269]}],scope:1},{step:91,bag:2,parts:[{id:`32184`,color:0,element:`6276951`,indices:[273]},{id:`4519`,color:14,element:`6130007`,indices:[270]},{id:`4519`,color:14,element:`6130007`,indices:[271]}],scope:91},{step:92,bag:2,parts:[{id:`63869`,color:71,element:`6331441`,indices:[275]},{id:`63869`,color:71,element:`6331441`,indices:[276]}],scope:91},{step:93,bag:2,parts:[{id:`32184`,color:0,element:`6276951`,indices:[272]}],scope:91},{step:94,bag:2,parts:[{id:`87408`,color:0,element:`6278412`,indices:[274]},{id:`43093`,color:1,element:`4206482`,indices:[277]},{id:`43093`,color:1,element:`4206482`,indices:[278]}],scope:91},{step:95,bag:2,parts:[{id:`4519`,color:14,element:`6130007`,indices:[279]},{id:`59443`,color:25,element:`6143028`,indices:[280]},{id:`32270`,color:0,element:`4177431`,indices:[284]}],scope:91},{step:96,bag:2,parts:[{id:`6589`,color:19,element:`4565452`,indices:[282]},{id:`87083`,color:72,element:`6083620`,indices:[283]},{id:`59443`,color:25,element:`6143028`,indices:[281]}],scope:91},{step:97,bag:2,parts:[],scope:1,attach:91},{step:98,bag:2,parts:[{id:`2391`,color:0,element:`6435016`,indices:[285]},{id:`6558`,color:1,element:`6299413`,indices:[288]},{id:`6558`,color:1,element:`6299413`,indices:[289]},{id:`40490`,color:14,element:`6115616`,indices:[290]},{id:`40490`,color:14,element:`6115616`,indices:[291]},{id:`2780`,color:0,element:`6279875`,indices:[286]},{id:`2780`,color:0,element:`6279875`,indices:[287]}],scope:1},{step:99,bag:3,parts:[{id:`39793`,color:72,element:`6317653`,indices:[345]},{id:`2780`,color:0,element:`6279875`,indices:[346]},{id:`2780`,color:0,element:`6279875`,indices:[347]},{id:`2780`,color:0,element:`6279875`,indices:[348]},{id:`2780`,color:0,element:`6279875`,indices:[349]}],scope:99},{step:100,bag:3,parts:[{id:`32316`,color:71,element:`4211651`,indices:[350]},{id:`32316`,color:71,element:`4211651`,indices:[351]}],scope:99},{step:101,bag:3,parts:[{id:`39794`,color:0,element:`6265643`,indices:[356]},{id:`2780`,color:0,element:`6279875`,indices:[352]},{id:`2780`,color:0,element:`6279875`,indices:[353]},{id:`2780`,color:0,element:`6279875`,indices:[354]},{id:`2780`,color:0,element:`6279875`,indices:[355]},{id:`6558`,color:1,element:`6299413`,indices:[357]},{id:`6558`,color:1,element:`6299413`,indices:[358]},{id:`6558`,color:1,element:`6299413`,indices:[359]},{id:`6558`,color:1,element:`6299413`,indices:[360]}],scope:99},{step:102,bag:3,parts:[{id:`5995`,color:71,element:`6506199`,indices:[471]},{id:`15462`,color:70,element:`6159763`,indices:[474]},{id:`5995`,color:71,element:`6506199`,indices:[472]},{id:`15462`,color:70,element:`6159763`,indices:[473]}],scope:99},{step:103,bag:3,parts:[{id:`61408`,color:0,element:`6313520`,indices:[361]},{id:`89954p01`,color:4,element:`6378481`,indices:[363,364,1365]},{id:`61408`,color:0,element:`6313520`,indices:[362]},{id:`89954p01`,color:4,element:`6378481`,indices:[365,366,1366]}],scope:99},{step:104,bag:3,parts:[{id:`32184`,color:71,element:`6276969`,indices:[369]},{id:`11214`,color:4,element:`6209519`,indices:[367]},{id:`11214`,color:4,element:`6209519`,indices:[368]}],scope:99},{step:105,bag:3,parts:[{id:`5996`,color:0,element:`6506200`,indices:[462]},{id:`5996`,color:0,element:`6506200`,indices:[468]}],scope:99},{step:106,bag:3,parts:[{id:`32140`,color:1,element:`6271829`,indices:[371]},{id:`2780`,color:0,element:`6279875`,indices:[370]},{id:`43093`,color:1,element:`4206482`,indices:[372]},{id:`6558`,color:1,element:`6299413`,indices:[373]},{id:`42003`,color:72,element:`6273715`,indices:[374]}],scope:99},{step:107,bag:3,parts:[{id:`32140`,color:1,element:`6271829`,indices:[376]},{id:`2780`,color:0,element:`6279875`,indices:[379]},{id:`43093`,color:1,element:`4206482`,indices:[377]},{id:`6558`,color:1,element:`6299413`,indices:[378]},{id:`42003`,color:72,element:`6273715`,indices:[375]}],scope:99},{step:108,bag:3,parts:[{id:`32524`,color:0,element:`4495935`,indices:[382]},{id:`2780`,color:0,element:`6279875`,indices:[380]},{id:`2780`,color:0,element:`6279875`,indices:[381]},{id:`6558`,color:1,element:`6299413`,indices:[383]},{id:`6558`,color:1,element:`6299413`,indices:[384]}],scope:99},{step:109,bag:3,parts:[{id:`5780`,color:0,element:`6509233`,indices:[465]},{id:`2780`,color:0,element:`6279875`,indices:[466]},{id:`18654`,color:15,element:`6177114`,indices:[467]}],scope:109},{step:110,bag:3,parts:[{id:`63869`,color:4,element:`6362998`,indices:[385]},{id:`87083`,color:72,element:`6083620`,indices:[386]}],scope:109},{step:111,bag:3,parts:[{id:`32034`,color:0,element:`6271869`,indices:[388]},{id:`32184`,color:71,element:`6276969`,indices:[387]}],scope:109},{step:112,bag:3,parts:[{id:`3713`,color:4,element:`6271820`,indices:[393]}],scope:99,attach:109},{step:113,bag:3,parts:[{id:`5780`,color:0,element:`6509233`,indices:[463]},{id:`2780`,color:0,element:`6279875`,indices:[469]},{id:`18654`,color:15,element:`6177114`,indices:[470]}],scope:113},{step:114,bag:3,parts:[{id:`63869`,color:4,element:`6362998`,indices:[389]},{id:`87083`,color:72,element:`6083620`,indices:[390]}],scope:113},{step:115,bag:3,parts:[{id:`32034`,color:0,element:`6271869`,indices:[392]},{id:`32184`,color:71,element:`6276969`,indices:[391]}],scope:113},{step:116,bag:3,parts:[{id:`3713`,color:4,element:`6271820`,indices:[394]}],scope:99,attach:113},{step:117,bag:3,parts:[{id:`63869`,color:4,element:`6362998`,indices:[296]},{id:`6558`,color:1,element:`6299413`,indices:[297]}],scope:117},{step:118,bag:3,parts:[{id:`87082`,color:0,element:`6366229`,indices:[298]},{id:`87082`,color:0,element:`6366229`,indices:[299]}],scope:117},{step:119,bag:3,parts:[{id:`60484`,color:0,element:`4552347`,indices:[300]}],scope:117},{step:120,bag:3,parts:[{id:`64178`,color:71,element:`4540797`,indices:[301]}],scope:117},{step:121,bag:3,parts:[{id:`32184`,color:71,element:`6276969`,indices:[302]},{id:`2780`,color:0,element:`6279875`,indices:[305]},{id:`32184`,color:71,element:`6276969`,indices:[303]},{id:`2780`,color:0,element:`6279875`,indices:[304]}],scope:117},{step:122,bag:3,parts:[{id:`18654`,color:15,element:`6177114`,indices:[307]},{id:`2780`,color:0,element:`6279875`,indices:[306]}],scope:117},{step:123,bag:3,parts:[{id:`62821`,color:72,element:`4525184`,indices:[312]},{id:`6589`,color:19,element:`4565452`,indices:[308]},{id:`6589`,color:19,element:`4565452`,indices:[309]},{id:`6589`,color:19,element:`4565452`,indices:[310]},{id:`92906`,color:72,element:`4610374`,indices:[313]},{id:`92906`,color:72,element:`4610374`,indices:[464]}],scope:117},{step:124,bag:3,parts:[{id:`59443`,color:14,element:`4519010`,indices:[315]},{id:`4519`,color:14,element:`6130007`,indices:[314]},{id:`32269`,color:19,element:`6346517`,indices:[311]}],scope:117},{step:125,bag:3,parts:[{id:`6558`,color:1,element:`6299413`,indices:[316]},{id:`6558`,color:1,element:`6299413`,indices:[317]},{id:`6558`,color:1,element:`6299413`,indices:[318]},{id:`6558`,color:1,element:`6299413`,indices:[319]}],scope:117},{step:126,bag:3,parts:[],scope:99,attach:117},{step:127,bag:3,parts:[{id:`32209`,color:72,element:`4508553`,indices:[327]},{id:`94925`,color:71,element:`4640536`,indices:[329]}],scope:127},{step:128,bag:3,parts:[{id:`64179`,color:71,element:`4539880`,indices:[328]},{id:`3713`,color:4,element:`6271820`,indices:[330]}],scope:127},{step:129,bag:3,parts:[{id:`59443`,color:14,element:`4519010`,indices:[331]}],scope:127},{step:130,bag:3,parts:[{id:`3705`,color:0,element:`370526`,indices:[333]},{id:`69778`,color:1,element:`6396479`,indices:[332]},{id:`32123a`,color:71,element:`6271165`,indices:[334]}],scope:127},{step:131,bag:3,parts:[{id:`32054`,color:25,element:`6347790`,indices:[335]},{id:`43093`,color:1,element:`4206482`,indices:[338]},{id:`32054`,color:25,element:`6347790`,indices:[336]},{id:`43093`,color:1,element:`4206482`,indices:[337]}],scope:127},{step:132,bag:3,parts:[{id:`18654`,color:72,element:`6100030`,indices:[339]},{id:`18654`,color:72,element:`6100030`,indices:[340]}],scope:127},{step:133,bag:3,parts:[{id:`18654`,color:72,element:`6100030`,indices:[341]},{id:`6558`,color:1,element:`6299413`,indices:[344]},{id:`18654`,color:72,element:`6100030`,indices:[342]},{id:`6558`,color:1,element:`6299413`,indices:[343]}],scope:127},{step:134,bag:3,parts:[{id:`64179`,color:71,element:`4539880`,indices:[323]},{id:`65249`,color:15,element:`6289797`,indices:[322]},{id:`81346`,color:2,element:`6391159`,indices:[324]},{id:`18948`,color:15,element:`6276052`,indices:[320]},{id:`18947`,color:72,element:`6100931`,indices:[321]},{id:`18946`,color:4,element:`6100930`,indices:[325]},{id:`3705`,color:0,element:`370526`,indices:[326]}],scope:127},{step:135,bag:3,parts:[],scope:99,attach:127},{step:136,bag:3,parts:[{id:`40490`,color:71,element:`6102449`,indices:[395]},{id:`2780`,color:0,element:`6279875`,indices:[398]},{id:`2780`,color:0,element:`6279875`,indices:[400]},{id:`6558`,color:1,element:`6299413`,indices:[401]},{id:`6558`,color:1,element:`6299413`,indices:[404]},{id:`40490`,color:71,element:`6102449`,indices:[396]},{id:`2780`,color:0,element:`6279875`,indices:[399]},{id:`2780`,color:0,element:`6279875`,indices:[397]},{id:`6558`,color:1,element:`6299413`,indices:[402]},{id:`6558`,color:1,element:`6299413`,indices:[403]}],scope:99},{step:137,bag:3,parts:[{id:`32013`,color:71,element:`6296859`,indices:[408]},{id:`2780`,color:0,element:`6279875`,indices:[410]},{id:`4519`,color:14,element:`6130007`,indices:[406]}],scope:99},{step:138,bag:3,parts:[{id:`32184`,color:71,element:`6276969`,indices:[412]},{id:`11214`,color:4,element:`6209519`,indices:[418]},{id:`43093`,color:1,element:`4206482`,indices:[417]},{id:`2477`,color:0,element:`6408182`,indices:[413]},{id:`2780`,color:0,element:`6279875`,indices:[414]},{id:`2780`,color:0,element:`6279875`,indices:[415]},{id:`2780`,color:0,element:`6279875`,indices:[416]},{id:`32278`,color:72,element:`4542576`,indices:[411]}],scope:99},{step:139,bag:3,parts:[{id:`32013`,color:71,element:`6296859`,indices:[407]},{id:`2780`,color:0,element:`6279875`,indices:[409]},{id:`4519`,color:14,element:`6130007`,indices:[405]}],scope:99},{step:140,bag:3,parts:[{id:`32184`,color:71,element:`6276969`,indices:[421]},{id:`11214`,color:4,element:`6209519`,indices:[419]},{id:`43093`,color:1,element:`4206482`,indices:[426]},{id:`2477`,color:0,element:`6408182`,indices:[422]},{id:`2780`,color:0,element:`6279875`,indices:[424]},{id:`2780`,color:0,element:`6279875`,indices:[425]},{id:`2780`,color:0,element:`6279875`,indices:[423]},{id:`32278`,color:72,element:`4542576`,indices:[420]}],scope:99},{step:141,bag:3,parts:[{id:`32073`,color:71,element:`4211639`,indices:[427]},{id:`32073`,color:71,element:`4211639`,indices:[428]}],scope:99},{step:142,bag:3,parts:[{id:`32524`,color:0,element:`4495935`,indices:[429]},{id:`2780`,color:0,element:`6279875`,indices:[430]},{id:`2780`,color:0,element:`6279875`,indices:[431]}],scope:99},{step:143,bag:3,parts:[{id:`63869`,color:4,element:`6362998`,indices:[432]},{id:`63869`,color:4,element:`6362998`,indices:[433]}],scope:99},{step:144,bag:3,parts:[{id:`63869`,color:4,element:`6362998`,indices:[434]},{id:`6558`,color:1,element:`6299413`,indices:[436]},{id:`2780`,color:0,element:`6279875`,indices:[438]},{id:`63869`,color:4,element:`6362998`,indices:[435]},{id:`6558`,color:1,element:`6299413`,indices:[437]},{id:`2780`,color:0,element:`6279875`,indices:[439]}],scope:99},{step:145,bag:3,parts:[{id:`32494`,color:71,element:`6265690`,indices:[440]},{id:`4519`,color:14,element:`6130007`,indices:[450]}],scope:99},{step:146,bag:3,parts:[{id:`11950`,color:71,element:`6169984`,indices:[458]},{id:`92909`,color:72,element:`4610378`,indices:[459]},{id:`32494`,color:71,element:`6265690`,indices:[447]},{id:`32073`,color:71,element:`4211639`,indices:[444]}],scope:99},{step:147,bag:3,parts:[{id:`5780`,color:0,element:`6509233`,indices:[456]},{id:`6628`,color:4,element:`6360104`,indices:[454]},{id:`4519`,color:14,element:`6130007`,indices:[442]},{id:`87083`,color:72,element:`6083620`,indices:[449]},{id:`59443`,color:14,element:`4519010`,indices:[452]}],scope:99},{step:148,bag:3,parts:[{id:`3705`,color:0,element:`370526`,indices:[475]}],scope:99},{step:149,bag:3,parts:[{id:`32494`,color:71,element:`6265690`,indices:[441]},{id:`4519`,color:14,element:`6130007`,indices:[443]}],scope:99},{step:150,bag:3,parts:[{id:`11950`,color:71,element:`6169984`,indices:[460]},{id:`92909`,color:72,element:`4610378`,indices:[461]},{id:`32494`,color:71,element:`6265690`,indices:[446]},{id:`32073`,color:71,element:`4211639`,indices:[445]}],scope:99},{step:151,bag:3,parts:[{id:`5780`,color:0,element:`6509233`,indices:[457]},{id:`6628`,color:4,element:`6360104`,indices:[455]},{id:`4519`,color:14,element:`6130007`,indices:[451]},{id:`87083`,color:72,element:`6083620`,indices:[448]},{id:`59443`,color:14,element:`4519010`,indices:[453]}],scope:99},{step:152,bag:3,parts:[{id:`3705`,color:0,element:`370526`,indices:[476]}],scope:99},{step:153,bag:3,parts:[{id:`11214`,color:4,element:`6209519`,indices:[477]},{id:`2391`,color:72,element:`6432397`,indices:[478]}],scope:99},{step:154,bag:3,parts:[{id:`92907`,color:0,element:`6279021`,indices:[480]},{id:`32062`,color:4,element:`4142865`,indices:[479]}],scope:99},{step:155,bag:3,parts:[{id:`11214`,color:4,element:`6209519`,indices:[481]},{id:`11214`,color:4,element:`6209519`,indices:[482]}],scope:99},{step:156,bag:3,parts:[{id:`2477`,color:0,element:`6408182`,indices:[483]},{id:`2477`,color:0,element:`6408182`,indices:[484]}],scope:99},{step:157,bag:4,parts:[{id:`2853b`,color:14,element:`4119474`,indices:[486]},{id:`2852`,color:71,element:`6000018`,indices:[491]},{id:`2852`,color:71,element:`6000018`,indices:[497]},{id:`2854`,color:19,element:`6355727`,indices:[485]}],scope:157},{step:158,bag:4,parts:[{id:`32062`,color:4,element:`4142865`,indices:[488]},{id:`2852`,color:71,element:`6000018`,indices:[492]},{id:`2852`,color:71,element:`6000018`,indices:[499]},{id:`2854`,color:19,element:`6355727`,indices:[487]}],scope:157},{step:159,bag:4,parts:[{id:`32062`,color:4,element:`4142865`,indices:[489]},{id:`2852`,color:71,element:`6000018`,indices:[493]},{id:`2852`,color:71,element:`6000018`,indices:[498]},{id:`2853b`,color:14,element:`4119474`,indices:[490]}],scope:157},{step:160,bag:4,parts:[{id:`2851`,color:14,element:`4112203`,indices:[494]},{id:`2851`,color:14,element:`4112203`,indices:[495]},{id:`2851`,color:14,element:`4112203`,indices:[496]},{id:`2851`,color:14,element:`4112203`,indices:[500]},{id:`2851`,color:14,element:`4112203`,indices:[501]},{id:`2851`,color:14,element:`4112203`,indices:[502]}],scope:157},{step:161,bag:4,parts:[{id:`6608`,color:71,element:`6508516`,indices:[516]},{id:`2780`,color:0,element:`6279875`,indices:[518]},{id:`2780`,color:0,element:`6279875`,indices:[519]},{id:`2780`,color:0,element:`6279875`,indices:[520]},{id:`2780`,color:0,element:`6279875`,indices:[521]},{id:`6608`,color:71,element:`6508516`,indices:[515]},{id:`6608`,color:71,element:`6508516`,indices:[517]}],scope:157},{step:162,bag:4,parts:[{id:`6614`,color:71,element:`6508522`,indices:[503]},{id:`32062`,color:4,element:`4142865`,indices:[504]},{id:`32062`,color:4,element:`4142865`,indices:[505]},{id:`6558`,color:1,element:`6299413`,indices:[506]},{id:`6558`,color:1,element:`6299413`,indices:[507]}],scope:157},{step:163,bag:4,parts:[{id:`6608`,color:71,element:`6508516`,indices:[508]},{id:`2780`,color:0,element:`6279875`,indices:[511]},{id:`2780`,color:0,element:`6279875`,indices:[512]},{id:`2780`,color:0,element:`6279875`,indices:[513]},{id:`2780`,color:0,element:`6279875`,indices:[514]},{id:`6608`,color:71,element:`6508516`,indices:[509]},{id:`6608`,color:71,element:`6508516`,indices:[510]}],scope:157},{step:164,bag:4,parts:[{id:`2780`,color:0,element:`6279875`,indices:[522]},{id:`2780`,color:0,element:`6279875`,indices:[523]}],scope:157},{step:165,bag:4,parts:[{id:`27940`,color:72,element:`6167281`,indices:[528]},{id:`6536`,color:71,element:`6261375`,indices:[526]},{id:`6536`,color:71,element:`6261375`,indices:[527]},{id:`27940`,color:72,element:`6167281`,indices:[529]},{id:`6536`,color:71,element:`6261375`,indices:[524]},{id:`6536`,color:71,element:`6261375`,indices:[525]}],scope:157},{step:166,bag:4,parts:[{id:`2780`,color:0,element:`6279875`,indices:[530]},{id:`2780`,color:0,element:`6279875`,indices:[531]}],scope:157},{step:167,bag:4,parts:[],scope:99,attach:157},{step:168,bag:4,parts:[{id:`32525`,color:71,element:`4611705`,indices:[532]},{id:`32054`,color:25,element:`6347790`,indices:[533]},{id:`11214`,color:4,element:`6209519`,indices:[534]}],scope:168},{step:169,bag:4,parts:[{id:`32140`,color:71,element:`6271831`,indices:[537]},{id:`6558`,color:1,element:`6299413`,indices:[535]},{id:`6558`,color:1,element:`6299413`,indices:[536]}],scope:168},{step:170,bag:4,parts:[{id:`44294`,color:14,element:`6130009`,indices:[544]},{id:`6536`,color:71,element:`6261375`,indices:[540]},{id:`69778`,color:1,element:`6396479`,indices:[543]},{id:`24316`,color:70,element:`6135494`,indices:[542]},{id:`32054`,color:25,element:`6347790`,indices:[541]},{id:`42610`,color:71,element:`4211758`,indices:[538]},{id:`42610`,color:71,element:`4211758`,indices:[539]}],scope:168},{step:171,bag:4,parts:[{id:`32525`,color:71,element:`4611705`,indices:[545]}],scope:168},{step:172,bag:4,parts:[{id:`32184`,color:0,element:`6276951`,indices:[550]},{id:`11214`,color:4,element:`6209519`,indices:[546]},{id:`11214`,color:4,element:`6209519`,indices:[547]},{id:`42003`,color:72,element:`6273715`,indices:[549]},{id:`18654`,color:72,element:`6100030`,indices:[548]}],scope:168},{step:173,bag:4,parts:[{id:`32073`,color:71,element:`4211639`,indices:[552]},{id:`32123a`,color:14,element:`6271167`,indices:[551]},{id:`6641`,color:4,element:`6313493`,indices:[553]},{id:`6641`,color:4,element:`6313493`,indices:[554]},{id:`32123a`,color:14,element:`6271167`,indices:[555]},{id:`32062`,color:4,element:`4142865`,indices:[557]},{id:`32062`,color:4,element:`4142865`,indices:[556]}],scope:168},{step:174,bag:4,parts:[{id:`32184`,color:0,element:`6276951`,indices:[562]},{id:`11214`,color:4,element:`6209519`,indices:[558]},{id:`11214`,color:4,element:`6209519`,indices:[559]},{id:`42003`,color:72,element:`6273715`,indices:[561]},{id:`18654`,color:72,element:`6100030`,indices:[560]}],scope:168},{step:175,bag:4,parts:[],scope:99,attach:168},{step:176,bag:4,parts:[{id:`60484`,color:0,element:`4552347`,indices:[563]},{id:`2780`,color:0,element:`6279875`,indices:[565]},{id:`6558`,color:1,element:`6299413`,indices:[569]},{id:`32140`,color:71,element:`6271831`,indices:[568]}],scope:99},{step:177,bag:4,parts:[{id:`60484`,color:0,element:`4552347`,indices:[564]},{id:`2780`,color:0,element:`6279875`,indices:[566]},{id:`6558`,color:1,element:`6299413`,indices:[570]},{id:`32140`,color:71,element:`6271831`,indices:[567]}],scope:99},{step:178,bag:4,parts:[{id:`2780`,color:0,element:`6279875`,indices:[571]},{id:`2780`,color:0,element:`6279875`,indices:[572]},{id:`2780`,color:0,element:`6279875`,indices:[573]},{id:`2780`,color:0,element:`6279875`,indices:[574]}],scope:99},{step:179,bag:4,parts:[{id:`2780`,color:0,element:`6279875`,indices:[575]},{id:`2780`,color:0,element:`6279875`,indices:[576]}],scope:99},{step:180,bag:4,parts:[{id:`99773`,color:71,element:`6331428`,indices:[292]},{id:`99773`,color:71,element:`6331428`,indices:[293]},{id:`99773`,color:71,element:`6331428`,indices:[294]},{id:`99773`,color:71,element:`6331428`,indices:[295]}],scope:1,attach:99},{step:181,bag:4,parts:[{id:`32073`,color:71,element:`4211639`,indices:[577]},{id:`18651`,color:0,element:`6089119`,indices:[578]},{id:`18651`,color:0,element:`6089119`,indices:[579]}],scope:1},{step:182,bag:4,parts:[{id:`11214`,color:4,element:`6209519`,indices:[580]},{id:`11214`,color:4,element:`6209519`,indices:[581]},{id:`11214`,color:4,element:`6209519`,indices:[582]},{id:`11214`,color:4,element:`6209519`,indices:[583]}],scope:1},{step:183,bag:4,parts:[{id:`32062`,color:4,element:`4142865`,indices:[584]},{id:`32062`,color:4,element:`4142865`,indices:[585]},{id:`32062`,color:4,element:`4142865`,indices:[586]},{id:`32062`,color:4,element:`4142865`,indices:[587]}],scope:1},{step:184,bag:4,parts:[{id:`32140`,color:71,element:`6271831`,indices:[592]},{id:`6558`,color:1,element:`6299413`,indices:[588]},{id:`6558`,color:1,element:`6299413`,indices:[589]},{id:`32140`,color:71,element:`6271831`,indices:[593]},{id:`6558`,color:1,element:`6299413`,indices:[590]},{id:`6558`,color:1,element:`6299413`,indices:[591]}],scope:1},{step:185,bag:4,parts:[{id:`4526`,color:0,element:`6452876`,indices:[594]},{id:`43093`,color:1,element:`4206482`,indices:[598]},{id:`43093`,color:1,element:`4206482`,indices:[599]},{id:`32054`,color:25,element:`6347790`,indices:[600]},{id:`73507`,color:0,element:`6330585`,indices:[595]},{id:`32054`,color:25,element:`6347790`,indices:[603]},{id:`32140`,color:71,element:`6271831`,indices:[605]},{id:`2780`,color:0,element:`6279875`,indices:[596]},{id:`18651`,color:0,element:`6089119`,indices:[597]},{id:`6536`,color:71,element:`6261375`,indices:[604]},{id:`32054`,color:25,element:`6347790`,indices:[602]},{id:`32054`,color:25,element:`6347790`,indices:[601]}],scope:1},{step:186,bag:4,parts:[],scope:1},{step:187,bag:4,parts:[{id:`32140`,color:71,element:`6271831`,indices:[606]},{id:`2780`,color:0,element:`6279875`,indices:[610]},{id:`18651`,color:0,element:`6089119`,indices:[608]},{id:`6536`,color:71,element:`6261375`,indices:[607]},{id:`4526`,color:0,element:`6452876`,indices:[609]},{id:`43093`,color:1,element:`4206482`,indices:[613]},{id:`43093`,color:1,element:`4206482`,indices:[614]},{id:`32054`,color:25,element:`6347790`,indices:[611]},{id:`32054`,color:25,element:`6347790`,indices:[612]}],scope:1},{step:188,bag:4,parts:[{id:`67491`,color:0,element:`6377025`,indices:[616]},{id:`6628`,color:4,element:`6360104`,indices:[615]},{id:`67491`,color:0,element:`6377025`,indices:[617]},{id:`6628`,color:4,element:`6360104`,indices:[762]}],scope:1},{step:189,bag:4,parts:[{id:`77765`,color:71,element:`6338962`,indices:[618]},{id:`77765`,color:71,element:`6338962`,indices:[619]}],scope:1},{step:190,bag:4,parts:[{id:`32525`,color:1,element:`6390388`,indices:[622]},{id:`77765`,color:71,element:`6338962`,indices:[620]},{id:`77765`,color:71,element:`6338962`,indices:[621]}],scope:1},{step:191,bag:5,parts:[{id:`60483`,color:0,element:`6265091`,indices:[624]},{id:`60483`,color:0,element:`6265091`,indices:[623]},{id:`6558`,color:1,element:`6299413`,indices:[625]}],scope:1},{step:192,bag:5,parts:[{id:`59443`,color:25,element:`6143028`,indices:[629]},{id:`43093`,color:1,element:`4206482`,indices:[626]},{id:`32073`,color:71,element:`4211639`,indices:[630]},{id:`59443`,color:25,element:`6143028`,indices:[628]},{id:`43093`,color:1,element:`4206482`,indices:[627]}],scope:1},{step:193,bag:5,parts:[{id:`32140`,color:4,element:`6271827`,indices:[632]},{id:`6558`,color:1,element:`6299413`,indices:[633]},{id:`32140`,color:4,element:`6271827`,indices:[631]},{id:`6558`,color:1,element:`6299413`,indices:[634]}],scope:1},{step:194,bag:5,parts:[{id:`32316`,color:14,element:`4142133`,indices:[636]},{id:`32316`,color:14,element:`4142133`,indices:[635]}],scope:1},{step:195,bag:5,parts:[{id:`3707`,color:0,element:`370726`,indices:[638]},{id:`59443`,color:25,element:`6143028`,indices:[637]}],scope:1},{step:196,bag:5,parts:[{id:`42003`,color:4,element:`6273712`,indices:[641]},{id:`27940`,color:72,element:`6167281`,indices:[639]},{id:`11214`,color:4,element:`6209519`,indices:[640]}],scope:196},{step:197,bag:5,parts:[{id:`32039`,color:4,element:`6344178`,indices:[642]}],scope:196},{step:198,bag:5,parts:[{id:`32184`,color:0,element:`6276951`,indices:[644]},{id:`44294`,color:14,element:`6130009`,indices:[643]}],scope:196},{step:199,bag:5,parts:[{id:`42003`,color:4,element:`6273712`,indices:[647]},{id:`27940`,color:72,element:`6167281`,indices:[645]},{id:`11214`,color:4,element:`6209519`,indices:[646]},{id:`32039`,color:4,element:`6344178`,indices:[648]}],scope:196},{step:200,bag:5,parts:[{id:`71708`,color:4,element:`6381444`,indices:[650]},{id:`71708`,color:4,element:`6381444`,indices:[649]}],scope:196},{step:201,bag:5,parts:[{id:`42003`,color:4,element:`6273712`,indices:[652]},{id:`42003`,color:4,element:`6273712`,indices:[651]},{id:`15462`,color:70,element:`6159763`,indices:[653]},{id:`15462`,color:70,element:`6159763`,indices:[654]}],scope:196},{step:202,bag:5,parts:[{id:`89679`,color:0,element:`6396456`,indices:[655]},{id:`89679`,color:0,element:`6396456`,indices:[656]}],scope:196},{step:203,bag:5,parts:[{id:`92907`,color:0,element:`6279021`,indices:[657]},{id:`3705`,color:0,element:`370526`,indices:[658]}],scope:196},{step:204,bag:5,parts:[{id:`89679`,color:0,element:`6396456`,indices:[659]},{id:`89679`,color:0,element:`6396456`,indices:[660]}],scope:196},{step:205,bag:5,parts:[{id:`4519`,color:14,element:`6130007`,indices:[661]}],scope:196},{step:206,bag:5,parts:[],scope:1,attach:196},{step:207,bag:5,parts:[{id:`4519`,color:14,element:`6130007`,indices:[662]},{id:`32270`,color:0,element:`4177431`,indices:[663]}],scope:1},{step:208,bag:5,parts:[{id:`60484`,color:0,element:`4552347`,indices:[664]},{id:`2780`,color:0,element:`6279875`,indices:[665]},{id:`2780`,color:0,element:`6279875`,indices:[666]},{id:`2780`,color:0,element:`6279875`,indices:[667]},{id:`71708`,color:4,element:`6381444`,indices:[671]},{id:`71708`,color:4,element:`6381444`,indices:[670]},{id:`89679`,color:0,element:`6396456`,indices:[668]},{id:`43093`,color:1,element:`4206482`,indices:[672]},{id:`89679`,color:0,element:`6396456`,indices:[669]},{id:`43093`,color:1,element:`4206482`,indices:[673]}],scope:1},{step:209,bag:5,parts:[{id:`4519`,color:14,element:`6130007`,indices:[675]},{id:`4519`,color:14,element:`6130007`,indices:[674]}],scope:1},{step:210,bag:5,parts:[{id:`6629`,color:72,element:`6279883`,indices:[679]},{id:`6558`,color:1,element:`6299413`,indices:[682]},{id:`6558`,color:1,element:`6299413`,indices:[685]},{id:`32316`,color:0,element:`4142135`,indices:[681]}],scope:210},{step:211,bag:5,parts:[{id:`32523`,color:0,element:`4142822`,indices:[680]},{id:`6558`,color:1,element:`6299413`,indices:[683]},{id:`6558`,color:1,element:`6299413`,indices:[684]}],scope:210},{step:212,bag:5,parts:[{id:`6629`,color:72,element:`6279883`,indices:[678]}],scope:210},{step:213,bag:5,parts:[{id:`2780`,color:0,element:`6279875`,indices:[686]},{id:`2780`,color:0,element:`6279875`,indices:[689]},{id:`2780`,color:0,element:`6279875`,indices:[687]},{id:`2780`,color:0,element:`6279875`,indices:[688]}],scope:210},{step:214,bag:5,parts:[{id:`80286`,color:72,element:`6362564`,indices:[691]},{id:`80286`,color:72,element:`6362564`,indices:[690]}],scope:210},{step:215,bag:5,parts:[],scope:1,attach:210},{step:216,bag:5,parts:[{id:`6558`,color:1,element:`6299413`,indices:[676]},{id:`6558`,color:1,element:`6299413`,indices:[677]}],scope:1},{step:217,bag:5,parts:[{id:`42003`,color:4,element:`6273712`,indices:[698]},{id:`6558`,color:1,element:`6299413`,indices:[693]},{id:`6558`,color:1,element:`6299413`,indices:[692]}],scope:217},{step:218,bag:5,parts:[{id:`42003`,color:4,element:`6273712`,indices:[697]},{id:`42003`,color:4,element:`6273712`,indices:[695]}],scope:217},{step:219,bag:5,parts:[{id:`69819`,color:4,element:`6349275`,indices:[696]},{id:`32062`,color:4,element:`4142865`,indices:[694]}],scope:217},{step:220,bag:5,parts:[{id:`32184`,color:4,element:`6276963`,indices:[699]}],scope:217},{step:221,bag:5,parts:[{id:`42003`,color:4,element:`6273712`,indices:[702]},{id:`6558`,color:1,element:`6299413`,indices:[705]},{id:`6558`,color:1,element:`6299413`,indices:[704]},{id:`42003`,color:4,element:`6273712`,indices:[701]},{id:`42003`,color:4,element:`6273712`,indices:[700]},{id:`69819`,color:4,element:`6349275`,indices:[703]},{id:`32062`,color:4,element:`4142865`,indices:[706]}],scope:217},{step:222,bag:5,parts:[],scope:1,attach:217},{step:223,bag:5,parts:[{id:`23948`,color:14,element:`6130012`,indices:[707]}],scope:1},{step:224,bag:5,parts:[{id:`80286`,color:4,element:`6407068`,indices:[710]},{id:`2780`,color:0,element:`6279875`,indices:[708]},{id:`2780`,color:0,element:`6279875`,indices:[709]}],scope:224},{step:225,bag:5,parts:[],scope:224},{step:226,bag:5,parts:[{id:`32278`,color:4,element:`4542575`,indices:[711]}],scope:224},{step:227,bag:5,parts:[{id:`2387`,color:4,element:`6510988`,indices:[712]},{id:`22961`,color:4,element:`6167939`,indices:[714]},{id:`6558`,color:1,element:`6299413`,indices:[715]},{id:`18654`,color:4,element:`6093950`,indices:[713]}],scope:224},{step:228,bag:5,parts:[{id:`18654`,color:4,element:`6093950`,indices:[717]},{id:`6587`,color:28,element:`6031821`,indices:[716]}],scope:224},{step:229,bag:5,parts:[{id:`43857`,color:4,element:`4185664`,indices:[718]},{id:`6558`,color:1,element:`6299413`,indices:[719]},{id:`6558`,color:1,element:`6299413`,indices:[720]}],scope:224},{step:230,bag:5,parts:[],scope:1,attach:224},{step:231,bag:5,parts:[{id:`80286`,color:4,element:`6407068`,indices:[723]},{id:`2780`,color:0,element:`6279875`,indices:[722]},{id:`2780`,color:0,element:`6279875`,indices:[721]}],scope:231},{step:232,bag:5,parts:[],scope:231},{step:233,bag:5,parts:[{id:`32278`,color:4,element:`4542575`,indices:[724]}],scope:231},{step:234,bag:5,parts:[{id:`2389`,color:4,element:`6513871`,indices:[725]},{id:`22961`,color:4,element:`6167939`,indices:[727]},{id:`6558`,color:1,element:`6299413`,indices:[728]},{id:`18654`,color:4,element:`6093950`,indices:[726]}],scope:231},{step:235,bag:5,parts:[{id:`18654`,color:4,element:`6093950`,indices:[730]},{id:`6587`,color:28,element:`6031821`,indices:[729]}],scope:231},{step:236,bag:5,parts:[{id:`43857`,color:4,element:`4185664`,indices:[731]},{id:`6558`,color:1,element:`6299413`,indices:[733]},{id:`6558`,color:1,element:`6299413`,indices:[732]}],scope:231},{step:237,bag:5,parts:[],scope:1,attach:231},{step:238,bag:5,parts:[{id:`71709`,color:0,element:`6331935`,indices:[736]},{id:`2780`,color:0,element:`6279875`,indices:[737]},{id:`2780`,color:0,element:`6279875`,indices:[738]},{id:`2780`,color:0,element:`6279875`,indices:[739]},{id:`2780`,color:0,element:`6279875`,indices:[740]},{id:`71682`,color:0,element:`6331026`,indices:[735]},{id:`43093`,color:1,element:`4206482`,indices:[741]},{id:`43093`,color:1,element:`4206482`,indices:[742]},{id:`40490`,color:0,element:`4645732`,indices:[734]}],scope:1},{step:239,bag:5,parts:[{id:`71709`,color:0,element:`6331935`,indices:[745]},{id:`2780`,color:0,element:`6279875`,indices:[747]},{id:`2780`,color:0,element:`6279875`,indices:[746]},{id:`2780`,color:0,element:`6279875`,indices:[749]},{id:`2780`,color:0,element:`6279875`,indices:[748]},{id:`71682`,color:0,element:`6331026`,indices:[744]},{id:`43093`,color:1,element:`4206482`,indices:[750]},{id:`43093`,color:1,element:`4206482`,indices:[751]},{id:`40490`,color:0,element:`4645732`,indices:[743]}],scope:1},{step:240,bag:6,parts:[{id:`43093`,color:1,element:`4206482`,indices:[753]},{id:`2780`,color:0,element:`6279875`,indices:[756]},{id:`2780`,color:0,element:`6279875`,indices:[757]},{id:`43093`,color:1,element:`4206482`,indices:[752]},{id:`2780`,color:0,element:`6279875`,indices:[754]},{id:`2780`,color:0,element:`6279875`,indices:[755]}],scope:1},{step:241,bag:6,parts:[{id:`40490`,color:4,element:`4645733`,indices:[759]},{id:`40490`,color:4,element:`4645733`,indices:[758]}],scope:1},{step:242,bag:6,parts:[{id:`63869`,color:0,element:`6362991`,indices:[777]},{id:`6558`,color:1,element:`6299413`,indices:[780]},{id:`2780`,color:0,element:`6279875`,indices:[782]}],scope:242},{step:243,bag:6,parts:[{id:`40490`,color:0,element:`4645732`,indices:[779]},{id:`2780`,color:0,element:`6279875`,indices:[781]}],scope:242},{step:244,bag:6,parts:[{id:`32316`,color:0,element:`4142135`,indices:[778]},{id:`6558`,color:1,element:`6299413`,indices:[763]}],scope:242},{step:245,bag:6,parts:[{id:`18944`,color:0,element:`6208345`,indices:[764]},{id:`32054`,color:4,element:`6347789`,indices:[760]}],scope:242},{step:246,bag:6,parts:[{id:`43857`,color:4,element:`4185664`,indices:[765]},{id:`2780`,color:0,element:`6279875`,indices:[766]}],scope:242},{step:247,bag:6,parts:[],scope:1,attach:242},{step:248,bag:6,parts:[{id:`15100`,color:0,element:`6282140`,indices:[784]},{id:`32054`,color:4,element:`6347789`,indices:[786]},{id:`18651`,color:0,element:`6089119`,indices:[783]}],scope:248},{step:249,bag:6,parts:[{id:`15458`,color:0,element:`6080356`,indices:[787]}],scope:248},{step:250,bag:6,parts:[{id:`5427`,color:0,element:`6470746`,indices:[785]},{id:`6558`,color:1,element:`6299413`,indices:[879]},{id:`18654`,color:72,element:`6100030`,indices:[878]}],scope:248},{step:251,bag:6,parts:[{id:`6558`,color:1,element:`6299413`,indices:[788]},{id:`6558`,color:1,element:`6299413`,indices:[789]}],scope:248},{step:252,bag:6,parts:[{id:`32525`,color:72,element:`4603472`,indices:[790]}],scope:248},{step:253,bag:6,parts:[{id:`64782`,color:0,element:`4566243`,indices:[791]},{id:`2780`,color:0,element:`6279875`,indices:[792]},{id:`2780`,color:0,element:`6279875`,indices:[793]}],scope:248},{step:254,bag:6,parts:[{id:`6558`,color:1,element:`6299413`,indices:[794]},{id:`18654`,color:72,element:`6100030`,indices:[795]},{id:`2780`,color:0,element:`6279875`,indices:[884]},{id:`2780`,color:0,element:`6279875`,indices:[885]}],scope:248},{step:255,bag:6,parts:[{id:`2780`,color:0,element:`6279875`,indices:[796]},{id:`2780`,color:0,element:`6279875`,indices:[798]},{id:`2780`,color:0,element:`6279875`,indices:[797]}],scope:248},{step:256,bag:6,parts:[{id:`11946`,color:0,element:`6316923`,indices:[799]},{id:`32062`,color:4,element:`4142865`,indices:[801]}],scope:256},{step:257,bag:6,parts:[{id:`7101`,color:0,element:`6540723`,indices:[803]},{id:`32062`,color:4,element:`4142865`,indices:[802]}],scope:256},{step:258,bag:6,parts:[{id:`71682`,color:0,element:`6331026`,indices:[800]},{id:`32062`,color:4,element:`4142865`,indices:[804]}],scope:256},{step:259,bag:6,parts:[{id:`7101`,color:0,element:`6540723`,indices:[806]},{id:`4519`,color:14,element:`6130007`,indices:[805]}],scope:256},{step:260,bag:6,parts:[{id:`89679`,color:0,element:`6396456`,indices:[807]},{id:`7101`,color:0,element:`6540723`,indices:[808]}],scope:256},{step:261,bag:6,parts:[{id:`32062`,color:4,element:`4142865`,indices:[886]}],scope:256},{step:262,bag:6,parts:[],scope:248,attach:256},{step:263,bag:6,parts:[{id:`3167`,color:72,element:`6475314`,indices:[812]},{id:`2780`,color:0,element:`6279875`,indices:[810]},{id:`2780`,color:0,element:`6279875`,indices:[811]}],scope:263},{step:264,bag:6,parts:[{id:`32184`,color:0,element:`6276951`,indices:[809]},{id:`18651`,color:0,element:`6089119`,indices:[815]},{id:`87083`,color:72,element:`6083620`,indices:[817]}],scope:263},{step:265,bag:6,parts:[{id:`32184`,color:0,element:`6276951`,indices:[816]},{id:`99008`,color:19,element:`4666999`,indices:[814]},{id:`42003`,color:72,element:`6273715`,indices:[813]}],scope:263},{step:266,bag:6,parts:[{id:`18654`,color:72,element:`6100030`,indices:[818]},{id:`2387`,color:0,element:`6510991`,indices:[819]}],scope:263},{step:267,bag:6,parts:[{id:`2387`,color:0,element:`6510991`,indices:[820]},{id:`2387`,color:0,element:`6510991`,indices:[821]}],scope:263},{step:268,bag:6,parts:[],scope:248,attach:263},{step:269,bag:6,parts:[{id:`27940`,color:72,element:`6167281`,indices:[825]},{id:`60483`,color:0,element:`6265091`,indices:[822]},{id:`11214`,color:4,element:`6209519`,indices:[824]},{id:`59443`,color:0,element:`4512363`,indices:[823]}],scope:248},{step:270,bag:6,parts:[{id:`80274`,color:0,element:`6400129`,indices:[828]},{id:`15100`,color:0,element:`6282140`,indices:[826]},{id:`2780`,color:0,element:`6279875`,indices:[832]}],scope:270},{step:271,bag:6,parts:[{id:`6558`,color:1,element:`6299413`,indices:[831]},{id:`2780`,color:0,element:`6279875`,indices:[834]}],scope:270},{step:272,bag:6,parts:[{id:`32523`,color:0,element:`4142822`,indices:[829]},{id:`2780`,color:0,element:`6279875`,indices:[833]}],scope:270},{step:273,bag:6,parts:[{id:`11947`,color:0,element:`6319983`,indices:[830]}],scope:270},{step:274,bag:6,parts:[{id:`32062`,color:4,element:`4142865`,indices:[827]}],scope:248,attach:270},{step:275,bag:6,parts:[],scope:1,attach:248},{step:276,bag:6,parts:[{id:`63869`,color:0,element:`6362991`,indices:[767]},{id:`6558`,color:1,element:`6299413`,indices:[771]},{id:`2780`,color:0,element:`6279875`,indices:[768]}],scope:276},{step:277,bag:6,parts:[{id:`40490`,color:0,element:`4645732`,indices:[770]},{id:`2780`,color:0,element:`6279875`,indices:[773]}],scope:276},{step:278,bag:6,parts:[{id:`32316`,color:0,element:`4142135`,indices:[769]},{id:`6558`,color:1,element:`6299413`,indices:[772]}],scope:276},{step:279,bag:6,parts:[{id:`18944`,color:0,element:`6208345`,indices:[774]},{id:`32054`,color:4,element:`6347789`,indices:[761]}],scope:276},{step:280,bag:6,parts:[{id:`43857`,color:4,element:`4185664`,indices:[775]},{id:`2780`,color:0,element:`6279875`,indices:[776]}],scope:276},{step:281,bag:6,parts:[],scope:1,attach:276},{step:282,bag:6,parts:[{id:`15100`,color:0,element:`6282140`,indices:[836]},{id:`32054`,color:4,element:`6347789`,indices:[838]},{id:`18651`,color:0,element:`6089119`,indices:[835]}],scope:282},{step:283,bag:6,parts:[{id:`15458`,color:0,element:`6080356`,indices:[839]}],scope:282},{step:284,bag:6,parts:[{id:`5427`,color:0,element:`6470746`,indices:[837]},{id:`6558`,color:1,element:`6299413`,indices:[881]},{id:`18654`,color:72,element:`6100030`,indices:[880]}],scope:282},{step:285,bag:6,parts:[{id:`6558`,color:1,element:`6299413`,indices:[840]},{id:`6558`,color:1,element:`6299413`,indices:[841]}],scope:282},{step:286,bag:6,parts:[{id:`32525`,color:72,element:`4603472`,indices:[842]}],scope:282},{step:287,bag:6,parts:[{id:`64782`,color:0,element:`4566243`,indices:[913]},{id:`2780`,color:0,element:`6279875`,indices:[844]},{id:`2780`,color:0,element:`6279875`,indices:[843]}],scope:282},{step:288,bag:6,parts:[{id:`6558`,color:1,element:`6299413`,indices:[889]},{id:`18654`,color:72,element:`6100030`,indices:[890]},{id:`2780`,color:0,element:`6279875`,indices:[882]},{id:`2780`,color:0,element:`6279875`,indices:[883]}],scope:282},{step:289,bag:6,parts:[{id:`2780`,color:0,element:`6279875`,indices:[846]},{id:`2780`,color:0,element:`6279875`,indices:[847]},{id:`2780`,color:0,element:`6279875`,indices:[845]}],scope:282},{step:290,bag:6,parts:[{id:`11947`,color:0,element:`6319983`,indices:[849]},{id:`32062`,color:4,element:`4142865`,indices:[850]}],scope:290},{step:291,bag:6,parts:[{id:`7101`,color:0,element:`6540723`,indices:[852]},{id:`32062`,color:4,element:`4142865`,indices:[851]}],scope:290},{step:292,bag:6,parts:[{id:`71682`,color:0,element:`6331026`,indices:[848]},{id:`32062`,color:4,element:`4142865`,indices:[853]}],scope:290},{step:293,bag:6,parts:[{id:`7101`,color:0,element:`6540723`,indices:[855]},{id:`4519`,color:14,element:`6130007`,indices:[854]}],scope:290},{step:294,bag:6,parts:[{id:`89679`,color:0,element:`6396456`,indices:[856]},{id:`7101`,color:0,element:`6540723`,indices:[857]}],scope:290},{step:295,bag:6,parts:[{id:`32062`,color:4,element:`4142865`,indices:[858]}],scope:290},{step:296,bag:6,parts:[],scope:282,attach:290},{step:297,bag:6,parts:[{id:`3167`,color:72,element:`6475314`,indices:[862]},{id:`2780`,color:0,element:`6279875`,indices:[860]},{id:`2780`,color:0,element:`6279875`,indices:[861]}],scope:297},{step:298,bag:6,parts:[{id:`32184`,color:0,element:`6276951`,indices:[859]},{id:`18651`,color:0,element:`6089119`,indices:[865]}],scope:297},{step:299,bag:6,parts:[{id:`87083`,color:72,element:`6083620`,indices:[867]}],scope:297},{step:300,bag:6,parts:[{id:`32184`,color:0,element:`6276951`,indices:[866]},{id:`99008`,color:19,element:`4666999`,indices:[864]},{id:`42003`,color:72,element:`6273715`,indices:[863]}],scope:297},{step:301,bag:6,parts:[{id:`18654`,color:72,element:`6100030`,indices:[868]},{id:`2389`,color:0,element:`6513874`,indices:[869]}],scope:297},{step:302,bag:6,parts:[{id:`2389`,color:0,element:`6513874`,indices:[871]},{id:`2389`,color:0,element:`6513874`,indices:[870]}],scope:297},{step:303,bag:6,parts:[],scope:282,attach:297},{step:304,bag:6,parts:[{id:`27940`,color:72,element:`6167281`,indices:[875]},{id:`60483`,color:0,element:`6265091`,indices:[872]},{id:`11214`,color:4,element:`6209519`,indices:[874]},{id:`59443`,color:0,element:`4512363`,indices:[873]}],scope:282},{step:305,bag:6,parts:[{id:`80278`,color:0,element:`6400130`,indices:[914]},{id:`15100`,color:0,element:`6282140`,indices:[876]},{id:`2780`,color:0,element:`6279875`,indices:[915]}],scope:305},{step:306,bag:6,parts:[{id:`6558`,color:1,element:`6299413`,indices:[918]},{id:`2780`,color:0,element:`6279875`,indices:[919]}],scope:305},{step:307,bag:6,parts:[{id:`32523`,color:0,element:`4142822`,indices:[916]},{id:`2780`,color:0,element:`6279875`,indices:[920]}],scope:305},{step:308,bag:6,parts:[{id:`11946`,color:0,element:`6316923`,indices:[917]}],scope:305},{step:309,bag:6,parts:[{id:`32062`,color:4,element:`4142865`,indices:[877]}],scope:282,attach:305},{step:310,bag:6,parts:[],scope:1,attach:282},{step:311,bag:6,parts:[{id:`77765`,color:71,element:`6338962`,indices:[888]},{id:`77765`,color:71,element:`6338962`,indices:[887]}],scope:1},{step:312,bag:6,parts:[{id:`2780`,color:0,element:`6279875`,indices:[894]},{id:`18654`,color:72,element:`6100030`,indices:[891]},{id:`2780`,color:0,element:`6279875`,indices:[893]},{id:`18654`,color:72,element:`6100030`,indices:[892]}],scope:1},{step:313,bag:7,parts:[{id:`80267`,color:4,element:`6362552`,indices:[895]},{id:`2780`,color:0,element:`6279875`,indices:[900]},{id:`2780`,color:0,element:`6279875`,indices:[901]},{id:`63869`,color:4,element:`6362998`,indices:[896]},{id:`32062`,color:4,element:`4142865`,indices:[898]},{id:`63869`,color:4,element:`6362998`,indices:[897]},{id:`2780`,color:0,element:`6279875`,indices:[902]},{id:`2780`,color:0,element:`6279875`,indices:[903]},{id:`89678`,color:72,element:`6395635`,indices:[899]}],scope:1},{step:314,bag:7,parts:[{id:`32140`,color:4,element:`6271827`,indices:[987]},{id:`11214`,color:4,element:`6209519`,indices:[988]}],scope:314},{step:315,bag:7,parts:[{id:`6558`,color:1,element:`6299413`,indices:[989]},{id:`2780`,color:0,element:`6279875`,indices:[992]}],scope:314},{step:316,bag:7,parts:[{id:`32291`,color:71,element:`6280396`,indices:[993]},{id:`27940`,color:72,element:`6167281`,indices:[995]},{id:`32291`,color:71,element:`6280396`,indices:[994]},{id:`6558`,color:1,element:`6299413`,indices:[990]},{id:`6558`,color:1,element:`6299413`,indices:[991]}],scope:314},{step:317,bag:7,parts:[{id:`32140`,color:4,element:`6271827`,indices:[996]},{id:`11214`,color:4,element:`6209519`,indices:[997]}],scope:314},{step:318,bag:7,parts:[{id:`40490`,color:0,element:`4645732`,indices:[998]},{id:`6558`,color:1,element:`6299413`,indices:[1003]}],scope:314},{step:319,bag:7,parts:[{id:`32316`,color:0,element:`4142135`,indices:[1e3]},{id:`2780`,color:0,element:`6279875`,indices:[1001]},{id:`2780`,color:0,element:`6279875`,indices:[1002]},{id:`32523`,color:0,element:`4142822`,indices:[999]}],scope:314},{step:320,bag:7,parts:[{id:`32140`,color:0,element:`6271825`,indices:[1004]},{id:`6558`,color:1,element:`6299413`,indices:[1006]},{id:`43093`,color:1,element:`4206482`,indices:[1007]},{id:`2780`,color:0,element:`6279875`,indices:[1005]}],scope:314},{step:321,bag:7,parts:[{id:`32524`,color:71,element:`4495930`,indices:[1008]}],scope:314},{step:322,bag:7,parts:[{id:`68196`,color:4,element:`6472656`,indices:[1011]},{id:`6558`,color:1,element:`6299413`,indices:[1010]},{id:`2780`,color:0,element:`6279875`,indices:[1009]}],scope:314},{step:323,bag:7,parts:[{id:`64681`,color:4,element:`6115314`,indices:[1012]},{id:`2780`,color:0,element:`6279875`,indices:[1014]},{id:`2780`,color:0,element:`6279875`,indices:[1015]},{id:`64393`,color:4,element:`6115313`,indices:[1013]}],scope:323},{step:324,bag:7,parts:[{id:`2780`,color:0,element:`6279875`,indices:[1016]},{id:`2780`,color:0,element:`6279875`,indices:[1017]},{id:`6558`,color:1,element:`6299413`,indices:[1018]}],scope:323},{step:325,bag:7,parts:[{id:`63869`,color:4,element:`6362998`,indices:[1020]},{id:`32062`,color:4,element:`4142865`,indices:[1019]},{id:`60483`,color:4,element:`6390264`,indices:[1021]}],scope:323},{step:326,bag:7,parts:[{id:`32013`,color:4,element:`6332580`,indices:[1022]}],scope:323},{step:327,bag:7,parts:[{id:`15100`,color:71,element:`6282142`,indices:[1023]},{id:`15100`,color:71,element:`6282142`,indices:[1024]}],scope:323},{step:328,bag:7,parts:[{id:`87083`,color:72,element:`6083620`,indices:[1025]}],scope:314,attach:323},{step:329,bag:7,parts:[{id:`40490`,color:0,element:`4645732`,indices:[1027]},{id:`2780`,color:0,element:`6279875`,indices:[1028]},{id:`2780`,color:0,element:`6279875`,indices:[1029]},{id:`4274`,color:15,element:`6388018`,indices:[1026]}],scope:314},{step:330,bag:7,parts:[{id:`2780`,color:0,element:`6279875`,indices:[1030]}],scope:314},{step:331,bag:7,parts:[{id:`24119`,color:4,element:`6227232`,indices:[984]},{id:`2780`,color:0,element:`6279875`,indices:[985]},{id:`2780`,color:0,element:`6279875`,indices:[986]},{id:`24119`,color:4,element:`6227232`,indices:[983]}],scope:314},{step:332,bag:7,parts:[{id:`2780`,color:0,element:`6279875`,indices:[1031]},{id:`2780`,color:0,element:`6279875`,indices:[1032]}],scope:314},{step:333,bag:7,parts:[{id:`71709`,color:4,element:`6379345`,indices:[1033]},{id:`43093`,color:1,element:`4206482`,indices:[1035]},{id:`15100`,color:4,element:`6334505`,indices:[1034]}],scope:314},{step:334,bag:7,parts:[{id:`22961`,color:4,element:`6167939`,indices:[1044]},{id:`43093`,color:1,element:`4206482`,indices:[1039]},{id:`89679`,color:4,element:`6378122`,indices:[1040]},{id:`71682`,color:4,element:`6381442`,indices:[1041]},{id:`32062`,color:4,element:`4142865`,indices:[1043]},{id:`71682`,color:4,element:`6381442`,indices:[1042]},{id:`43093`,color:1,element:`4206482`,indices:[1038]},{id:`43093`,color:1,element:`4206482`,indices:[1036]},{id:`43093`,color:1,element:`4206482`,indices:[1037]}],scope:314},{step:335,bag:7,parts:[],scope:1,attach:314},{step:336,bag:7,parts:[{id:`80268`,color:4,element:`6362553`,indices:[904]},{id:`2780`,color:0,element:`6279875`,indices:[909]},{id:`2780`,color:0,element:`6279875`,indices:[910]},{id:`63869`,color:4,element:`6362998`,indices:[905]},{id:`32062`,color:4,element:`4142865`,indices:[907]},{id:`63869`,color:4,element:`6362998`,indices:[906]},{id:`2780`,color:0,element:`6279875`,indices:[911]},{id:`2780`,color:0,element:`6279875`,indices:[912]},{id:`89678`,color:72,element:`6395635`,indices:[908]}],scope:1},{step:337,bag:7,parts:[{id:`26603`,color:4,element:`6189130`,indices:[1361]},{id:`26603`,color:4,element:`6189130`,indices:[1362]}],scope:1},{step:338,bag:7,parts:[{id:`32524`,color:71,element:`4495930`,indices:[942]},{id:`6558`,color:1,element:`6299413`,indices:[940]},{id:`2780`,color:0,element:`6279875`,indices:[939]}],scope:338},{step:339,bag:7,parts:[{id:`32140`,color:0,element:`6271825`,indices:[938]},{id:`43093`,color:1,element:`4206482`,indices:[941]}],scope:338},{step:340,bag:7,parts:[{id:`32291`,color:71,element:`6280396`,indices:[927]},{id:`27940`,color:72,element:`6167281`,indices:[929]},{id:`32291`,color:71,element:`6280396`,indices:[928]},{id:`6558`,color:1,element:`6299413`,indices:[924]},{id:`6558`,color:1,element:`6299413`,indices:[925]}],scope:338},{step:341,bag:7,parts:[{id:`40490`,color:0,element:`4645732`,indices:[932]},{id:`6558`,color:1,element:`6299413`,indices:[937]}],scope:338},{step:342,bag:7,parts:[{id:`32140`,color:4,element:`6271827`,indices:[930]},{id:`6558`,color:1,element:`6299413`,indices:[923]},{id:`11214`,color:4,element:`6209519`,indices:[931]}],scope:338},{step:343,bag:7,parts:[{id:`32140`,color:4,element:`6271827`,indices:[921]},{id:`11214`,color:4,element:`6209519`,indices:[922]},{id:`2780`,color:0,element:`6279875`,indices:[926]}],scope:338},{step:344,bag:7,parts:[{id:`32316`,color:0,element:`4142135`,indices:[934]},{id:`2780`,color:0,element:`6279875`,indices:[935]},{id:`2780`,color:0,element:`6279875`,indices:[936]},{id:`32523`,color:0,element:`4142822`,indices:[933]}],scope:338},{step:345,bag:7,parts:[{id:`67142`,color:4,element:`6421548`,indices:[945]},{id:`2780`,color:0,element:`6279875`,indices:[943]},{id:`6558`,color:1,element:`6299413`,indices:[944]}],scope:338},{step:346,bag:7,parts:[{id:`64393`,color:4,element:`6115313`,indices:[947]},{id:`2780`,color:0,element:`6279875`,indices:[948]},{id:`2780`,color:0,element:`6279875`,indices:[949]},{id:`64681`,color:4,element:`6115314`,indices:[946]}],scope:346},{step:347,bag:7,parts:[{id:`2780`,color:0,element:`6279875`,indices:[950]},{id:`2780`,color:0,element:`6279875`,indices:[951]},{id:`6558`,color:1,element:`6299413`,indices:[952]}],scope:346},{step:348,bag:7,parts:[{id:`32013`,color:4,element:`6332580`,indices:[956]}],scope:346},{step:349,bag:7,parts:[{id:`15100`,color:71,element:`6282142`,indices:[957]},{id:`15100`,color:71,element:`6282142`,indices:[958]}],scope:346},{step:350,bag:7,parts:[{id:`63869`,color:4,element:`6362998`,indices:[954]},{id:`32062`,color:4,element:`4142865`,indices:[953]},{id:`60483`,color:4,element:`6390264`,indices:[955]}],scope:346},{step:351,bag:7,parts:[{id:`87083`,color:72,element:`6083620`,indices:[959]}],scope:338,attach:346},{step:352,bag:7,parts:[{id:`40490`,color:0,element:`4645732`,indices:[961]},{id:`2780`,color:0,element:`6279875`,indices:[962]},{id:`2780`,color:0,element:`6279875`,indices:[963]},{id:`4274`,color:15,element:`6388018`,indices:[960]}],scope:338},{step:353,bag:7,parts:[{id:`2780`,color:0,element:`6279875`,indices:[964]}],scope:338},{step:354,bag:7,parts:[{id:`24119`,color:4,element:`6227232`,indices:[965]},{id:`2780`,color:0,element:`6279875`,indices:[967]},{id:`2780`,color:0,element:`6279875`,indices:[968]},{id:`24119`,color:4,element:`6227232`,indices:[966]}],scope:338},{step:355,bag:7,parts:[{id:`2780`,color:0,element:`6279875`,indices:[969]},{id:`2780`,color:0,element:`6279875`,indices:[970]},{id:`71709`,color:4,element:`6379345`,indices:[971]},{id:`43093`,color:1,element:`4206482`,indices:[973]},{id:`15100`,color:4,element:`6334505`,indices:[972]}],scope:338},{step:356,bag:7,parts:[{id:`22961`,color:4,element:`6167939`,indices:[982]},{id:`43093`,color:1,element:`4206482`,indices:[974]},{id:`89679`,color:4,element:`6378122`,indices:[978]},{id:`71682`,color:4,element:`6381442`,indices:[979]},{id:`32062`,color:4,element:`4142865`,indices:[981]},{id:`71682`,color:4,element:`6381442`,indices:[980]},{id:`43093`,color:1,element:`4206482`,indices:[975]},{id:`43093`,color:1,element:`4206482`,indices:[976]},{id:`43093`,color:1,element:`4206482`,indices:[977]}],scope:338},{step:357,bag:7,parts:[],scope:1,attach:338},{step:358,bag:7,parts:[{id:`77765`,color:71,element:`6338962`,indices:[1359]},{id:`77765`,color:71,element:`6338962`,indices:[1360]}],scope:1},{step:359,bag:7,parts:[{id:`32524`,color:0,element:`4495935`,indices:[1357]},{id:`2780`,color:0,element:`6279875`,indices:[1354]},{id:`2780`,color:0,element:`6279875`,indices:[1356]},{id:`32524`,color:0,element:`4495935`,indices:[1358]},{id:`2780`,color:0,element:`6279875`,indices:[1353]},{id:`2780`,color:0,element:`6279875`,indices:[1355]}],scope:1},{step:360,bag:8,parts:[{id:`42003`,color:72,element:`6273715`,indices:[1046]},{id:`2780`,color:0,element:`6279875`,indices:[1047]},{id:`2780`,color:0,element:`6279875`,indices:[1048]},{id:`11947`,color:0,element:`6319983`,indices:[1051]},{id:`32062`,color:4,element:`4142865`,indices:[1055]},{id:`71682`,color:0,element:`6331026`,indices:[1053]}],scope:1},{step:361,bag:8,parts:[{id:`42003`,color:72,element:`6273715`,indices:[1045]},{id:`2780`,color:0,element:`6279875`,indices:[1049]},{id:`2780`,color:0,element:`6279875`,indices:[1050]},{id:`11946`,color:0,element:`6316923`,indices:[1052]},{id:`32062`,color:4,element:`4142865`,indices:[1056]},{id:`71682`,color:0,element:`6331026`,indices:[1054]}],scope:1},{step:362,bag:8,parts:[{id:`32291`,color:0,element:`6280394`,indices:[1057]},{id:`27940`,color:72,element:`6167281`,indices:[1059]},{id:`6558`,color:1,element:`6299413`,indices:[1060]},{id:`18654`,color:72,element:`6100030`,indices:[1058]}],scope:1},{step:363,bag:8,parts:[{id:`32291`,color:0,element:`6280394`,indices:[1061]},{id:`27940`,color:72,element:`6167281`,indices:[1063]},{id:`6558`,color:1,element:`6299413`,indices:[1064]},{id:`18654`,color:72,element:`6100030`,indices:[1062]}],scope:1},{step:364,bag:8,parts:[{id:`42003`,color:72,element:`6273715`,indices:[1072]},{id:`2780`,color:0,element:`6279875`,indices:[1069]},{id:`64683`,color:4,element:`4540801`,indices:[1065]},{id:`6558`,color:1,element:`6299413`,indices:[1074]},{id:`32015`,color:0,element:`6271346`,indices:[1068]},{id:`4519`,color:14,element:`6130007`,indices:[1067]},{id:`6536`,color:0,element:`6261371`,indices:[1071]},{id:`6558`,color:1,element:`6299413`,indices:[1073]},{id:`64391`,color:4,element:`4540798`,indices:[1066]},{id:`2780`,color:0,element:`6279875`,indices:[1070]}],scope:1},{step:365,bag:8,parts:[{id:`77765`,color:71,element:`6338962`,indices:[1075]},{id:`77765`,color:71,element:`6338962`,indices:[1076]}],scope:1},{step:366,bag:8,parts:[{id:`41677`,color:0,element:`6338428`,indices:[1079]},{id:`6587`,color:28,element:`6031821`,indices:[1077]},{id:`6587`,color:28,element:`6031821`,indices:[1078]},{id:`41677`,color:0,element:`6338428`,indices:[1080]}],scope:366},{step:367,bag:8,parts:[{id:`18654`,color:72,element:`6100030`,indices:[1084]},{id:`32013`,color:0,element:`6284699`,indices:[1081]},{id:`6558`,color:1,element:`6299413`,indices:[1085]}],scope:366},{step:368,bag:8,parts:[{id:`87082`,color:0,element:`6366229`,indices:[1082]},{id:`3713`,color:71,element:`6275844`,indices:[1083]}],scope:366},{step:369,bag:8,parts:[{id:`4500`,color:0,element:`6513898`,indices:[1086]},{id:`4500`,color:0,element:`6513898`,indices:[1087]}],scope:366},{step:370,bag:8,parts:[{id:`2412b`,color:36,element:`6250158`,indices:[1088]}],scope:1,attach:366},{step:371,bag:8,parts:[{id:`4500`,color:0,element:`6513898`,indices:[1093]},{id:`2780`,color:0,element:`6279875`,indices:[1091]},{id:`2780`,color:0,element:`6279875`,indices:[1092]},{id:`4500`,color:0,element:`6513898`,indices:[1090]}],scope:371},{step:372,bag:8,parts:[{id:`32348`,color:4,element:`6278130`,indices:[1089]},{id:`43093`,color:1,element:`4206482`,indices:[1096]},{id:`2780`,color:0,element:`6279875`,indices:[1094]},{id:`2780`,color:0,element:`6279875`,indices:[1095]}],scope:371},{step:373,bag:8,parts:[{id:`71709`,color:4,element:`6379345`,indices:[1098]},{id:`2780`,color:0,element:`6279875`,indices:[1100]},{id:`2780`,color:0,element:`6279875`,indices:[1101]},{id:`71709`,color:4,element:`6379345`,indices:[1097]}],scope:371},{step:374,bag:8,parts:[{id:`32348`,color:4,element:`6278130`,indices:[1104]},{id:`43093`,color:1,element:`4206482`,indices:[1099]},{id:`2780`,color:0,element:`6279875`,indices:[1102]},{id:`2780`,color:0,element:`6279875`,indices:[1103]}],scope:371},{step:375,bag:8,parts:[{id:`32013`,color:0,element:`6284699`,indices:[1109]},{id:`2780`,color:0,element:`6279875`,indices:[1107]},{id:`11214`,color:4,element:`6209519`,indices:[1113]},{id:`60483`,color:0,element:`6265091`,indices:[1111]},{id:`85940`,color:0,element:`6173124`,indices:[1105]}],scope:371},{step:376,bag:8,parts:[{id:`32013`,color:0,element:`6284699`,indices:[1110]},{id:`2780`,color:0,element:`6279875`,indices:[1108]},{id:`11214`,color:4,element:`6209519`,indices:[1114]},{id:`60483`,color:0,element:`6265091`,indices:[1112]},{id:`85940`,color:0,element:`6173124`,indices:[1106]}],scope:371},{step:377,bag:8,parts:[{id:`80271`,color:0,element:`6362554`,indices:[1119]},{id:`87083`,color:72,element:`6083620`,indices:[1115]},{id:`18654`,color:72,element:`6100030`,indices:[1117]}],scope:371},{step:378,bag:8,parts:[{id:`80272`,color:0,element:`6362555`,indices:[1120]},{id:`87083`,color:72,element:`6083620`,indices:[1116]},{id:`18654`,color:72,element:`6100030`,indices:[1118]}],scope:371},{step:379,bag:8,parts:[],scope:1,attach:371},{step:380,bag:8,parts:[{id:`64000`,color:0,element:`6473449`,indices:[1121]}],scope:1},{step:381,bag:9,parts:[{id:`68196`,color:0,element:`6472641`,indices:[1122]},{id:`6558`,color:1,element:`6299413`,indices:[1123]}],scope:381},{step:382,bag:9,parts:[{id:`3167`,color:72,element:`6475314`,indices:[1124]}],scope:381},{step:383,bag:9,parts:[{id:`67142`,color:0,element:`6472644`,indices:[1126]},{id:`6558`,color:1,element:`6299413`,indices:[1125]}],scope:381},{step:384,bag:9,parts:[{id:`41239`,color:0,element:`4522933`,indices:[1127]},{id:`2780`,color:0,element:`6279875`,indices:[1128]},{id:`2780`,color:0,element:`6279875`,indices:[1129]},{id:`6558`,color:1,element:`6299413`,indices:[1130]},{id:`6558`,color:1,element:`6299413`,indices:[1131]}],scope:381},{step:385,bag:9,parts:[{id:`40490`,color:0,element:`4645732`,indices:[1132]},{id:`40490`,color:0,element:`4645732`,indices:[1133]}],scope:381},{step:386,bag:9,parts:[{id:`71682`,color:0,element:`6331026`,indices:[1134]},{id:`10197`,color:0,element:`6099801`,indices:[1135]},{id:`10197`,color:0,element:`6099801`,indices:[1136]},{id:`32062`,color:4,element:`4142865`,indices:[1137]},{id:`60483`,color:4,element:`6390264`,indices:[1138]},{id:`26287`,color:4,element:`6273211`,indices:[1141]},{id:`11214`,color:4,element:`6209519`,indices:[1139]},{id:`26287`,color:4,element:`6273211`,indices:[1142]},{id:`11214`,color:4,element:`6209519`,indices:[1140]}],scope:381},{step:387,bag:9,parts:[{id:`32056`,color:0,element:`6271810`,indices:[1145]},{id:`32056`,color:0,element:`6271810`,indices:[1146]},{id:`6558`,color:1,element:`6299413`,indices:[1149]},{id:`11214`,color:4,element:`6209519`,indices:[1153]},{id:`43857`,color:71,element:`4211862`,indices:[1143]}],scope:381},{step:388,bag:9,parts:[{id:`32291`,color:0,element:`6280394`,indices:[1155]},{id:`24316`,color:70,element:`6135494`,indices:[1151]}],scope:381},{step:389,bag:9,parts:[{id:`32056`,color:0,element:`6271810`,indices:[1147]},{id:`32056`,color:0,element:`6271810`,indices:[1148]},{id:`6558`,color:1,element:`6299413`,indices:[1150]},{id:`11214`,color:4,element:`6209519`,indices:[1154]},{id:`43857`,color:71,element:`4211862`,indices:[1144]}],scope:381},{step:390,bag:9,parts:[{id:`32291`,color:0,element:`6280394`,indices:[1156]},{id:`24316`,color:70,element:`6135494`,indices:[1152]}],scope:381},{step:391,bag:9,parts:[],scope:381},{step:392,bag:9,parts:[{id:`18654`,color:72,element:`6100030`,indices:[1157]},{id:`6558`,color:1,element:`6299413`,indices:[1159]},{id:`18654`,color:72,element:`6100030`,indices:[1158]},{id:`6558`,color:1,element:`6299413`,indices:[1160]}],scope:381},{step:393,bag:9,parts:[{id:`4527`,color:4,element:`6528823`,indices:[1163]},{id:`5426`,color:4,element:`6528824`,indices:[1164]}],scope:381},{step:394,bag:9,parts:[{id:`3749`,color:19,element:`4666579`,indices:[1165]},{id:`3749`,color:19,element:`4666579`,indices:[1166]}],scope:381},{step:395,bag:9,parts:[{id:`4527`,color:0,element:`6452847`,indices:[1167]},{id:`5426`,color:0,element:`6550058`,indices:[1168]}],scope:381},{step:396,bag:9,parts:[{id:`77765`,color:71,element:`6338962`,indices:[1161]},{id:`77765`,color:71,element:`6338962`,indices:[1162]}],scope:381},{step:397,bag:9,parts:[{id:`80278`,color:0,element:`6400130`,indices:[1169]},{id:`15100`,color:4,element:`6334505`,indices:[1184]},{id:`2780`,color:0,element:`6279875`,indices:[1174]},{id:`71682`,color:0,element:`6331026`,indices:[1171]},{id:`22961`,color:0,element:`6253260`,indices:[1179]},{id:`32062`,color:4,element:`4142865`,indices:[1181]},{id:`2780`,color:0,element:`6279875`,indices:[1173]},{id:`2780`,color:0,element:`6279875`,indices:[1175]}],scope:381},{step:398,bag:9,parts:[{id:`80274`,color:0,element:`6400129`,indices:[1170]},{id:`15100`,color:4,element:`6334505`,indices:[1183]},{id:`2780`,color:0,element:`6279875`,indices:[1178]},{id:`71682`,color:0,element:`6331026`,indices:[1172]},{id:`22961`,color:0,element:`6253260`,indices:[1180]},{id:`32062`,color:4,element:`4142865`,indices:[1182]},{id:`2780`,color:0,element:`6279875`,indices:[1176]},{id:`2780`,color:0,element:`6279875`,indices:[1177]}],scope:381},{step:399,bag:9,parts:[],scope:1,attach:381},{step:400,bag:9,parts:[{id:`32039`,color:0,element:`6331716`,indices:[1185]},{id:`3705`,color:0,element:`370526`,indices:[1187]},{id:`32123a`,color:71,element:`6271165`,indices:[1189]},{id:`32039`,color:0,element:`6331716`,indices:[1186]},{id:`3705`,color:0,element:`370526`,indices:[1188]},{id:`32123a`,color:71,element:`6271165`,indices:[1190]}],scope:1},{step:401,bag:9,parts:[{id:`32073`,color:71,element:`4211639`,indices:[1191]}],scope:1},{step:402,bag:9,parts:[{id:`60483`,color:4,element:`6390264`,indices:[1209]},{id:`6558`,color:1,element:`6299413`,indices:[1207]}],scope:402},{step:403,bag:9,parts:[{id:`15100`,color:4,element:`6334505`,indices:[1192]},{id:`15100`,color:4,element:`6334505`,indices:[1193]}],scope:402},{step:404,bag:9,parts:[{id:`15458`,color:4,element:`6224922`,indices:[1194]}],scope:402},{step:405,bag:9,parts:[{id:`89679`,color:0,element:`6396456`,indices:[1199]},{id:`3706`,color:4,element:`6130002`,indices:[1197]},{id:`41677`,color:4,element:`6371442`,indices:[1195]},{id:`3705`,color:0,element:`370526`,indices:[1198]}],scope:402},{step:406,bag:9,parts:[{id:`41677`,color:4,element:`6371442`,indices:[1196]},{id:`89679`,color:0,element:`6396456`,indices:[1200]}],scope:402},{step:407,bag:9,parts:[{id:`6536`,color:4,element:`6261373`,indices:[1205]},{id:`87082`,color:4,element:`6323573`,indices:[1204]},{id:`6536`,color:4,element:`6261373`,indices:[1206]},{id:`11214`,color:4,element:`6209519`,indices:[1202]},{id:`11214`,color:4,element:`6209519`,indices:[1203]},{id:`32523`,color:4,element:`4153718`,indices:[1201]}],scope:402},{step:408,bag:9,parts:[],scope:402},{step:409,bag:9,parts:[{id:`15462`,color:70,element:`6159763`,indices:[1208]}],scope:1,attach:402},{step:410,bag:10,parts:[{id:`87083`,color:72,element:`6083620`,indices:[1217]},{id:`15100`,color:4,element:`6334505`,indices:[1211]},{id:`3713`,color:4,element:`6271820`,indices:[1215]},{id:`32291`,color:4,element:`6280393`,indices:[1213]},{id:`89678`,color:72,element:`6395635`,indices:[1220]},{id:`89678`,color:72,element:`6395635`,indices:[1221]},{id:`87083`,color:72,element:`6083620`,indices:[1216]},{id:`15100`,color:4,element:`6334505`,indices:[1210]},{id:`3713`,color:4,element:`6271820`,indices:[1214]},{id:`32291`,color:4,element:`6280393`,indices:[1212]},{id:`89678`,color:72,element:`6395635`,indices:[1218]},{id:`89678`,color:72,element:`6395635`,indices:[1219]}],scope:1},{step:411,bag:10,parts:[{id:`26287`,color:4,element:`6273211`,indices:[1222]},{id:`85940`,color:0,element:`6173124`,indices:[1223]}],scope:1},{step:412,bag:10,parts:[{id:`32235flex`,color:4,element:`4614802`,indices:[1225]},{id:`32202flex`,color:0,element:`6057525`,indices:[1224]}],scope:1},{step:413,bag:10,parts:[{id:`32523`,color:0,element:`4142822`,indices:[1235]},{id:`43093`,color:1,element:`4206482`,indices:[1237]},{id:`32039`,color:0,element:`6331716`,indices:[1236]}],scope:413},{step:414,bag:10,parts:[{id:`15100`,color:0,element:`6282140`,indices:[1243]},{id:`2780`,color:0,element:`6279875`,indices:[1242]}],scope:413},{step:415,bag:10,parts:[{id:`71682`,color:0,element:`6331026`,indices:[1241]},{id:`32062`,color:4,element:`4142865`,indices:[1239]},{id:`89679`,color:0,element:`6396456`,indices:[1240]},{id:`4519`,color:14,element:`6130007`,indices:[1238]}],scope:413},{step:416,bag:10,parts:[],scope:413},{step:417,bag:10,parts:[],scope:1,attach:413},{step:418,bag:10,parts:[{id:`32523`,color:0,element:`4142822`,indices:[1226]},{id:`43093`,color:1,element:`4206482`,indices:[1228]},{id:`32039`,color:0,element:`6331716`,indices:[1227]}],scope:418},{step:419,bag:10,parts:[{id:`15100`,color:0,element:`6282140`,indices:[1234]},{id:`2780`,color:0,element:`6279875`,indices:[1233]}],scope:418},{step:420,bag:10,parts:[{id:`71682`,color:0,element:`6331026`,indices:[1231]},{id:`32062`,color:4,element:`4142865`,indices:[1230]},{id:`89679`,color:0,element:`6396456`,indices:[1232]},{id:`4519`,color:14,element:`6130007`,indices:[1229]}],scope:418},{step:421,bag:10,parts:[],scope:418},{step:422,bag:10,parts:[],scope:1,attach:418},{step:423,bag:10,parts:[{id:`89678`,color:72,element:`6395635`,indices:[1244]},{id:`89678`,color:72,element:`6395635`,indices:[1245]},{id:`89678`,color:72,element:`6395635`,indices:[1246]},{id:`89678`,color:72,element:`6395635`,indices:[1247]}],scope:1},{step:424,bag:10,parts:[{id:`3623`,color:4,element:`362321`,indices:[1252]},{id:`3023b`,color:4,element:`302321`,indices:[1253]},{id:`61678`,color:4,element:`6045937`,indices:[1254]},{id:`3070b`,color:4,element:`307021`,indices:[1255]},{id:`3623`,color:4,element:`362321`,indices:[1248]},{id:`3023b`,color:4,element:`302321`,indices:[1249]},{id:`61678`,color:4,element:`6045937`,indices:[1250]},{id:`3070b`,color:4,element:`307021`,indices:[1251]}],scope:1},{step:425,bag:10,parts:[{id:`80272`,color:0,element:`6362555`,indices:[1256]},{id:`24316`,color:70,element:`6135494`,indices:[1257]},{id:`60483`,color:0,element:`6265091`,indices:[1258]},{id:`2780`,color:0,element:`6279875`,indices:[1260]},{id:`41677`,color:0,element:`6338428`,indices:[1259]}],scope:1},{step:426,bag:10,parts:[{id:`80271`,color:0,element:`6362554`,indices:[1261]},{id:`24316`,color:70,element:`6135494`,indices:[1262]},{id:`60483`,color:0,element:`6265091`,indices:[1263]},{id:`2780`,color:0,element:`6279875`,indices:[1265]},{id:`41677`,color:0,element:`6338428`,indices:[1264]}],scope:1},{step:427,bag:10,parts:[{id:`64393`,color:4,element:`6115313`,indices:[1270]},{id:`2780`,color:0,element:`6279875`,indices:[1267]},{id:`2780`,color:0,element:`6279875`,indices:[1268]},{id:`24119`,color:4,element:`6227232`,indices:[1269]}],scope:427},{step:428,bag:10,parts:[{id:`2780`,color:0,element:`6279875`,indices:[1271]},{id:`2780`,color:0,element:`6279875`,indices:[1272]},{id:`24119`,color:4,element:`6227232`,indices:[1273]}],scope:427},{step:429,bag:10,parts:[{id:`2780`,color:0,element:`6279875`,indices:[1274]},{id:`2780`,color:0,element:`6279875`,indices:[1275]}],scope:427},{step:430,bag:10,parts:[{id:`63869`,color:71,element:`6331441`,indices:[1278]},{id:`2780`,color:0,element:`6279875`,indices:[1279]},{id:`2780`,color:0,element:`6279875`,indices:[1280]},{id:`60484`,color:0,element:`4552347`,indices:[1276]},{id:`32526`,color:0,element:`4142823`,indices:[1277]}],scope:427},{step:431,bag:10,parts:[{id:`6558`,color:1,element:`6299413`,indices:[1283]},{id:`2780`,color:0,element:`6279875`,indices:[1281]},{id:`2780`,color:0,element:`6279875`,indices:[1282]}],scope:427},{step:432,bag:10,parts:[{id:`32316`,color:0,element:`4142135`,indices:[1284]}],scope:427},{step:433,bag:10,parts:[],scope:427},{step:434,bag:10,parts:[{id:`26287`,color:4,element:`6273211`,indices:[1287]},{id:`43093`,color:1,element:`4206482`,indices:[1285]},{id:`43093`,color:1,element:`4206482`,indices:[1286]}],scope:427},{step:435,bag:10,parts:[{id:`6632`,color:71,element:`6360043`,indices:[1288]},{id:`43093`,color:1,element:`4206482`,indices:[1292]},{id:`11478`,color:71,element:`6328063`,indices:[1289]}],scope:435},{step:436,bag:10,parts:[{id:`6558`,color:1,element:`6299413`,indices:[1293]},{id:`42610`,color:71,element:`4211758`,indices:[1294]}],scope:435},{step:437,bag:10,parts:[{id:`6632`,color:71,element:`6360043`,indices:[1290]},{id:`43093`,color:1,element:`4206482`,indices:[1295]},{id:`11478`,color:71,element:`6328063`,indices:[1291]}],scope:435},{step:438,bag:10,parts:[{id:`32062`,color:4,element:`4142865`,indices:[1296]}],scope:435},{step:439,bag:10,parts:[{id:`65422`,color:4,element:`6540726`,indices:[1266]}],scope:435},{step:440,bag:10,parts:[],scope:427,attach:435},{step:441,bag:10,parts:[{id:`63869`,color:71,element:`6331441`,indices:[1298]},{id:`32073`,color:71,element:`4211639`,indices:[1297]},{id:`60483`,color:0,element:`6265091`,indices:[1299]},{id:`32054`,color:25,element:`6347790`,indices:[1300]},{id:`11214`,color:4,element:`6209519`,indices:[1301]},{id:`60483`,color:0,element:`6265091`,indices:[1302]}],scope:427},{step:442,bag:10,parts:[{id:`64681`,color:4,element:`6115314`,indices:[1304]},{id:`2780`,color:0,element:`6279875`,indices:[1305]},{id:`2780`,color:0,element:`6279875`,indices:[1306]},{id:`24119`,color:4,element:`6227232`,indices:[1303]}],scope:442},{step:443,bag:10,parts:[{id:`2780`,color:0,element:`6279875`,indices:[1307]},{id:`2780`,color:0,element:`6279875`,indices:[1308]},{id:`24119`,color:4,element:`6227232`,indices:[1309]}],scope:442},{step:444,bag:10,parts:[{id:`2780`,color:0,element:`6279875`,indices:[1310]},{id:`2780`,color:0,element:`6279875`,indices:[1311]}],scope:442},{step:445,bag:10,parts:[{id:`63869`,color:71,element:`6331441`,indices:[1316]},{id:`2780`,color:0,element:`6279875`,indices:[1314]},{id:`2780`,color:0,element:`6279875`,indices:[1315]},{id:`60484`,color:0,element:`4552347`,indices:[1313]},{id:`32526`,color:0,element:`4142823`,indices:[1312]}],scope:442},{step:446,bag:10,parts:[{id:`6558`,color:1,element:`6299413`,indices:[1319]},{id:`2780`,color:0,element:`6279875`,indices:[1317]},{id:`2780`,color:0,element:`6279875`,indices:[1318]}],scope:442},{step:447,bag:10,parts:[{id:`32316`,color:0,element:`4142135`,indices:[1320]}],scope:442},{step:448,bag:10,parts:[],scope:442},{step:449,bag:10,parts:[],scope:427,attach:442},{step:450,bag:10,parts:[{id:`32184`,color:71,element:`6276969`,indices:[1324]},{id:`18651`,color:0,element:`6089119`,indices:[1322]},{id:`18651`,color:0,element:`6089119`,indices:[1323]},{id:`32523`,color:0,element:`4142822`,indices:[1321]}],scope:427},{step:451,bag:10,parts:[{id:`3167`,color:72,element:`6475314`,indices:[1325]},{id:`2780`,color:0,element:`6279875`,indices:[1326]},{id:`2780`,color:0,element:`6279875`,indices:[1327]},{id:`6558`,color:1,element:`6299413`,indices:[1328]},{id:`6558`,color:1,element:`6299413`,indices:[1329]},{id:`64393`,color:4,element:`6115313`,indices:[1330]},{id:`64681`,color:4,element:`6115314`,indices:[1331]}],scope:427},{step:452,bag:10,parts:[{id:`77765`,color:71,element:`6338962`,indices:[1332]}],scope:427},{step:453,bag:10,parts:[],scope:1,attach:427},{step:454,bag:10,parts:[{id:`4410`,color:0,element:`6522743`,indices:[1339]},{id:`15038`,color:0,element:`6284703`,indices:[1337]},{id:`4410`,color:0,element:`6522743`,indices:[1340]},{id:`15038`,color:0,element:`6284703`,indices:[1338]},{id:`4410`,color:0,element:`6522743`,indices:[1336]},{id:`15038`,color:0,element:`6284703`,indices:[1335]},{id:`4410`,color:0,element:`6522743`,indices:[1334]},{id:`15038`,color:0,element:`6284703`,indices:[1333]}],scope:454},{step:455,bag:10,parts:[{id:`4472`,color:0,element:`6541099`,indices:[1344]},{id:`6587`,color:28,element:`6031821`,indices:[1345]},{id:`98138`,color:71,element:`6284071`,indices:[1346]},{id:`4472`,color:0,element:`6541099`,indices:[1341]},{id:`6587`,color:28,element:`6031821`,indices:[1342]},{id:`98138`,color:71,element:`6284071`,indices:[1343]},{id:`4472`,color:0,element:`6541099`,indices:[1352]},{id:`6587`,color:28,element:`6031821`,indices:[1347]},{id:`98138`,color:71,element:`6284071`,indices:[1348]},{id:`4472`,color:0,element:`6541099`,indices:[1351]},{id:`6587`,color:28,element:`6031821`,indices:[1350]},{id:`98138`,color:71,element:`6284071`,indices:[1349]}],scope:454},{step:456,bag:10,parts:[],scope:1,attach:454}],motions:[[105,35,41,-52,0,0],[106,35,40,-40,0,0],[108,43,49,49.2,0,0],[109,43,48,-40,0,0],[2,41,41,0,-109,70,1,0,0,30],[6,49,49,0,-109,30,1,0,0,-30],[8,53,57,0,20,0],[141,53,57,0,20,0],[165,56,59,19.3,-149,50,0,0,1,90],[262,90,96,0,0,-20],[267,90,96,0,0,-20],[268,90,96,0,0,20],[269,90,96,0,0,20],[263,90,97,0,0,-20],[266,90,97,0,0,-20],[264,90,97,0,0,20],[265,90,97,0,0,20],[140,40,40,.291,-49,230,1,0,0,25],[123,48,48,.841,-49,-130,1,0,0,-25],[386,110,110,40,0,0],[390,114,114,40,0,0],[450,145,145,-40,0,0],[442,147,147,40,0,0],[443,149,149,40,0,0],[451,151,151,-40,0,0],[507,162,162,20,0,0],[505,162,162,20,0,0],[602,185,185,0,0,-20],[601,185,186,-20,0,0],[468,105,146,-981.648,-29,-15.474,1,0,0,20],[462,105,150,-981.649,-29,116.475,1,0,0,-20],[661,205,205,0,0,40],[674,209,214,0,0,20],[675,209,214,0,0,-20],[676,216,221,0,0,-20],[677,216,221,0,0,20],[694,219,219,-30,0,0],[1191,401,408,0,0,80],[1296,438,438,0,0,30],[1241,415,416,0,-23,0],[1239,415,416,0,-23,0],[1240,415,416,0,-23,0],[1238,415,416,0,-23,0],[1231,420,421,0,-24,0],[1230,420,421,0,-24,0],[1232,420,421,0,-24,0],[1229,420,421,0,-24,0]]},{steps:i7,motions:a7}=r7,o7=(...e)=>new W(...e),s7=(e,t,n)=>tx(Q((e-t)/(n-t))),c7=Math.PI/180,l7=e=>{let t=e.getSize(o7());return Math.max(t.x,t.y*1.15,t.z)},u7=e=>e.m[2]>50?1:-1,d7=new Map(a7.map(([e,t,n,...r])=>[e,{first:t,last:n,args:r}])),f7=e=>e===1337||e===1339||e>=1344&&e<=1346;function p7(e,t,n){let r=e.step,i=function(e){let[,t,n,r]=t7.findLast(([t])=>t<=e);return{yaw:t,pitch:Math.abs(n),limit:r,flip:+(n<0)}}(r),a=n.get(e.scope)??new _c,o=n.get(e.attach),s=new _c;o&&(a.union(o),s.union(o));for(let[n,i]of e.parts.entries())for(let e of i.indices){let o=t[e];o.step=r,o.key=r+`-`+i.element,o.order=n,r>=454&&!f7(e)||(a.union(o.box),s.union(o.box))}if(r===456)for(let e of t)a.union(e.box),s.union(e.box);n.set(e.scope,a);for(let[e,{first:n,last:i}]of d7)(n===r||i+1===r)&&s.union(t[e].box);let c=Math.max(86,l7(a)),l=a.getCenter(o7()),u=c;if(i.limit&&c>i.limit&&!s.isEmpty()){u=Math.min(c,Math.max(i.limit,l7(s)*1.13));let e=s.getCenter(o7());for(let t of[`x`,`y`,`z`]){let n=Math.min(u*.38,(a.max[t]-a.min[t])*.5);l[t]=Q(e[t],a.min[t]+n,a.max[t]-n)}}r>=56&&r<=59&&(l.y-=65),r>=157&&r<=160&&(l.y=t[486].m[1],l.z=t[486].m[2]);let d=function(e,t,n,r,i,a){let o=n.yaw*c7,s=n.pitch*c7,c=n.flip?-1:1,l=o7(-Math.cos(o),0,c*Math.sin(o)),u=o7(Math.sin(o)*Math.cos(s),-c*Math.sin(s),c*Math.cos(o)*Math.cos(s)),d=u.clone().cross(l),f=o7(),p=0,m=0;for(let n of e){if(!n.step||n.step<t.scope||n.step>t.step||t.scope===454&&!f7(n.index))continue;let e=n.box;if(n.motion&&t.step>=n.motion.first&&t.step<=n.motion.last){let r=n.base.clone();m7(r,n.motion,t.step,1,!0,new q),e=n.geometry.boundingBox.clone().applyMatrix4(r)}for(let t=0;t<8;t++){f.set(t&1?e.min.x:e.max.x,t&2?e.min.y:e.max.y,t&4?e.min.z:e.max.z).sub(r),a&&(f.x=Q(f.x,-i*.51,i*.51));let n=f.dot(u);p=Math.max(p,2*Math.abs(f.dot(l))+.21*n),m=Math.max(m,2*Math.abs(f.dot(d))+.14*n)}}return{width:p,height:m}}(t,e,i,l,u,u<c),f=(i.flip?-a.min.y:a.max.y)+(e.scope===1?10:6);return{...i,scope:e.scope,center:l,span:u,floor:f,...d}}function m7(e,t,n,r,i,a,o){let{first:s,last:c,args:l}=t;if(n<s||n>c+1)return;let u=1;if(n===s&&!i&&(u=s7(r,.08,.94)),n===c+1&&(u=1-s7(r,...n===161||n===163?f5(n,s):[i7[n-1].attach?.66:.18,1])),u=o??u,l.length===3)for(let t=0;t<3;t++)e.elements[12+t]+=l[t]*u;else{let[t,n,r,i,o,s,c]=l;e.elements[12]-=t,e.elements[13]-=n,e.elements[14]-=r,e.premultiply(a.makeRotationAxis(o7(i,o,s),c7*c*u)),e.elements[12]+=t,e.elements[13]+=n,e.elements[14]+=r}}function h7(e){let t=e.index===138||e.index===139||e.index===1364?30:31,n=p8([e.id===`4254`?0:e.id===`4255`?-110:-54,-89,t===30?70:30,0,1,0,0,0,-1,-1,0,0]),r=o7(),i=o7(),a=new hi;e.base.decompose(r,a,i);let o=o7().setFromMatrixPosition(n),s=new hi().setFromRotationMatrix(n);return(e,n,c)=>{if(n>t)return;let l=n<t?0:s7(c,.42,.64);e.compose(o.clone().lerp(r,l),s.clone().slerp(a,l),o7(1,1,1).lerp(i,l))}}function g7(e,t,n,r,i=!1){let a=function(e){let t=new fs;t.rotation.x=Math.PI,t.position.y=42;let n=[],r=new _c,i=[];for(let a of ex){for(let i of a.parts){let{id:o,color:s,m:c,start:l,end:u,from:d,via:f=[]}=i,p=_8(e[o],o,s);p.material=Array.isArray(p.material)?p.material.map(e=>e.clone()):p.material.clone(),p.matrixAutoUpdate=!1;let m=p8(c),h=[[l,...d],...f,[u,0,0,0]];r.union(p.geometry.boundingBox.clone().applyMatrix4(m)),t.add(p);let g=Math.min(.085,(h[1][0]-l)*.2);n.push({obj:p,base:m,path:h,part:i,fade:g,step:a.step,materials:[p.material].flat()})}let o=r.getCenter(new W).multiply(new W(1,-1,-1)).add(t.position),s=r.getSize(new W),[c,l,u]=a.camera;i.push({target:o,direction:new W(c,-l,-u).normalize(),span:Math.max(s.x,s.z,s.y*1.2)*(a.camera[3]??1)})}let a=new q,o=new q().makeRotationX(Math.PI),s=new q;return{root:t,update:function(e,r){let c=42;for(let{obj:t,base:i,path:l,part:u,fade:d,step:f,materials:p}of n){let n=e-f+1;if(t.visible=n>u.start,!t.visible)continue;if(t.matrix.copy(i),n<u.end){let e=nx(l,n);for(let n=0;n<3;n++)t.matrix.elements[12+n]+=e[n];u.pivot&&t.matrix.multiply(a.makeRotationZ(nx(u.pivot,n)[0]*Math.PI/180))}s.multiplyMatrices(o,t.matrix),c=Math.max(c,2-rx(t.geometry.boundingBox,s)),t.matrixWorldNeedsUpdate=!0;let m=r===f+`-`+u.element;for(let e of p){let t=Q((n-u.start)/d);e.transparent=t<1,e.opacity=t,e.emissive.setHex(m?0xd43a10:0)}}let l=Q(Math.ceil(e)-1,0,ex.length-1),u=i[Math.max(l-1,0)],d=i[l],f=tx(Q((e-l)*1.8));t.position.y=c;let p=u.target.clone().lerp(d.target,f);return p.y+=c-42,{target:p,direction:u.direction.clone().lerp(d.direction,f).normalize(),span:u.span+(d.span-u.span)*f}}}}(e),o=new fs,s=new fs;o.add(a.root,s);let c=new Map,l=t.map(({id:t,color:n,m:r},i)=>{let a=t+`-`+n,o=c.get(a)??{id:t,color:n,capacity:0};o.capacity++,c.set(a,o);let s=p8(r),{geometry:l}=e[t];return{id:t,color:n,m:r,index:i,base:s,box:l.boundingBox.clone().applyMatrix4(s),geometry:l,batch:o,prints:[],motion:d7.get(i)}});for(let t of c.values()){let n=_8(e[t.id],t.id,t.color,t.capacity);n.instanceMatrix.setUsage(35048),n.frustumCulled=!1,t.obj=n,s.add(n)}for(let[e,t]of[[497,496],[492,495],[493,494],[491,502],[499,501],[498,500]]){let n=l[e],r=l[t],i=u7(r),a=i>0?160:162,o=-i*Math.acos(Math.abs(n.m[10]))/c7;n.motion={first:157,last:a,args:[...n.m.slice(0,3),1,0,0,o]},r.motion={first:160,last:a,args:[...n.m.slice(0,3),1,0,0,o]},r.wrist={angle:-i*Math.acos(.8)/c7-o,last:a}}let u=new Map([[1,new _c]]);for(let e of i7.slice(0,25))for(let t of e.parts)for(let n of t.indices){let r=l[n];r.step=e.step,u.get(1).union(r.box),t.id===`89954p01`&&(r.shock=h7(r))}let d=[],f=a.update(25);d[25]={center:o7(f.target.x-80,13-f.target.y,50-f.target.z),floor:13,span:f.span,width:f.span*.84,height:f.span*.44,yaw:Math.atan2(f.direction.x,-f.direction.z)/c7,pitch:Math.asin(f.direction.y)/c7,flip:0,scope:1};for(let e of i7.slice(25))d[e.step]=p7(e,l,u);for(let e of n?.children??[]){let t=e.userData.index;if(t===void 0)continue;let n=e.clone();n.material=e.material.clone(),n.matrixAutoUpdate=!1,e.updateMatrix();let r=l[t].base.clone().invert().multiply(e.matrix);l[t].prints.push({copy:n,bind:r,step:e.userData.step??l[t].step}),s.add(n)}let p=new q,m=new q,h=new q,g=new q,_=new fs;s.add(_);let v=new Map,y=new Map;function b(t){let{id:n,color:r,index:i}=t;if(!v.has(i)){let t=_8(e[n],n,r);t.matrixAutoUpdate=!1,t.material=Array.isArray(t.material)?t.material.map(e=>e.clone()):t.material.clone(),v.set(i,t)}return v.get(i)}return{root:o,update:function(e,n){if(a.root.visible=e<=25,s.visible=!a.root.visible,!s.visible)return a.update(e,n);let o=Math.ceil(e),u=i7[o-1],f=e-o+1,v=d[o],x=d[o-1],S=function(e,t,n){let r=s7(n,0,.62),i=(e.yaw+((t.yaw-e.yaw+540)%360-180)*r)*c7,a=mi.lerp(e.pitch,t.pitch,r)*c7,o=o7(Math.sin(i)*Math.cos(a),Math.sin(a),-Math.cos(i)*Math.cos(a));return{center:e.center.clone().lerp(t.center,r),direction:o,flip:mi.lerp(e.flip,t.flip,r),floor:mi.lerp(e.floor,t.floor,r),span:mi.lerp(e.span,t.span,r),width:mi.lerp(e.width,t.width,r),height:mi.lerp(e.height,t.height,r)}}(u.scope===o?v:x,v,f),C=o7(...n7[o]??[0,0,0]).multiplyScalar(1-s7(f,.2,u.parts.length?.73:1)),w=o===417||o===422?[0,0,(o===417?74:-74)*p5(f,.11,.61)]:function(e,t){if(e===41||e===49)return[0,0,(e===41?83:-83)*o5(t,.22,.57)]}(o,f)??function(e,t){if(e===215)return[14*dx(t,.38,.68),-108*dx(t,.02,.53),0];if(e===222){let e=75*dx(t,.14,.49);return[e,-1.95*tx(Q((e-1)/11)),0]}}(o,f)??function(e,t){if(e===112||e===116)return[0,-80*mx(t,.09,.64),0]}(o,f)??g5(-1,o,f);w&&C.set(...w);let T=0;if(o===453){let[e,t,n]=function(e){return nx([[0,-71,-155,6.3],[.45,-71,-6,6.3],[.56,-55,-1.5,6],[.83,-4,2,4.8],[.89,-2.75,.45,3.15],[1,0,0,0]],e)}(f);C.set(e,t,0),T=n*c7}if(o===96){let e=s7(f,.04,.3)*(1-s7(f,.38,.78));S.center.y+=49*e,S.height+=100*e}if(o===393||o===395){let e=s7(f,0,.19)*(1-s7(f,.59,1));S.center.y-=89*e,S.height+=182*e}let E=S.flip*Math.PI;s.rotation.set(Math.PI+E,0,0),s.position.set(0,S.floor+Math.sin(E)*S.span*.42,0),o===456&&(s.rotation.z=.004305*s7(f,.05,.73),s.position.y=mi.lerp(x.floor,33.6,s7(f,0,.68)));let D=S.center.clone().applyEuler(s.rotation).add(s.position);u.attach&&D.addScaledVector(C.clone().applyEuler(s.rotation),1-s7(f,0,.56)),p.makeRotationFromEuler(s.rotation);let O=0;_.clear();for(let{obj:e}of c.values())e.count=0;for(let e of l){let a=u.attach&&e.step>=u.attach&&e.step<o,c=e.step===o,l=c?i?[0,0,0]:_5(e.index,o,f,e.order):void 0;if(!(e.step>=u.scope&&e.step<=o&&(!c||l!==null)&&(u.scope!==454||f7(e.index)))){for(let{copy:t}of e.prints)t.visible=!1;continue}if(h.copy(e.base),e.shock&&o<=31&&e.shock(h,o,f),e.motion&&m7(h,e.motion,o,f,c,g,e7(e.index,o,f)),o<=60||o>=105&&o<=152||o===380){let t=o===380?ox(e.index,o,f):o<=60?c5(e.index,o,f):hx(e.index,o,f);t&&m7(h,{first:o,last:o,args:t},o,f,!0,g)}let d=h.elements;if(o===222&&(e.index===653||e.index===654)&&(d[12]+=fx(f)),e.wrist&&o<=e.wrist.last+1){let t=o<=e.wrist.last?1:1-s7(f,...f5(o,160)),n=d[13],r=d[14];h.premultiply(g.makeRotationX(e.wrist.angle*t*c7)),d[13]=n,d[14]=r}if(o===128&&e.index===328){let t=[d[12],d[13],d[14]];h.premultiply(g.makeRotationZ(_x(e.index,o,f)));for(let e=0;e<3;e++)d[12+e]=t[e]}if(c){if(!l)throw Error(`Unplanned motion on step `+o+` for part `+e.index);if(o===393||o===395){let n=t[(o===393?1159:1165)+ +(u7(e)>0)].m,r=(1-s7(Q((f-.02-e.order*.27)/.71),.34,1))*(-u7(e)*Math.PI/2);d[13]-=n[1],d[14]-=n[2],h.premultiply(g.makeRotationX(r)),d[13]+=n[1],d[14]+=n[2]}for(let e=0;e<3;e++)d[12+e]+=l[e]}a&&(T&&(d[12]+=530,d[13]+=165,h.premultiply(g.makeRotationZ(T)),d[12]-=530,d[13]-=165),d[12]+=C.x,d[13]+=C.y,d[14]+=C.z*(o===456?u7(e):1)),m.multiplyMatrices(p,h),O=Math.max(O,2-rx(e.geometry.boundingBox,m)-s.position.y);let v=o===454&&e.index===1339&&f<1,x=o===412&&c&&f<1,S=o===134&&e.index===321&&f<.45&&e5(f)<10,w=v||x||S;w||r?.(e.index,h);let E=n&&e.key===n;if(w||E){let t=b(e);t.geometry=w&&y.has(e.index)?y.get(e.index):e.geometry,v?i5(t,e.geometry,f):S?t5(t,e.geometry,f):x&&ux(t,e.geometry,e.index,f),w&&(y.set(e.index,t.geometry),r?.(e.index,h,t.geometry)),t.matrix.copy(h),t.matrixWorldNeedsUpdate=!0;for(let e of[t.material].flat())e.emissive.setHex(E?0xd43a10:0);_.add(t)}else{let t=e.batch.obj;t.setMatrixAt(t.count++,h)}for(let{copy:t,bind:n,step:r}of e.prints)t.visible=o>=r,t.visible&&(t.matrix.multiplyMatrices(h,n),t.matrixWorldNeedsUpdate=!0,t.material.opacity=r===o?s7(f,.34,.91):1)}s.position.y+=O,D.y+=O;for(let{obj:e}of c.values())e.visible=e.count>0,e.visible&&(e.instanceMatrix.needsUpdate=!0);return{target:D,direction:S.direction,span:S.span,width:S.width,height:S.height}}}}var _7={target:new W(0,145,0),direction:new W(.765,.416,-.84).normalize(),span:1530};function e9(e,{car:t,catalog:n}){let r=new ob({canvas:e,alpha:!0,antialias:!0,powerPreference:`high-performance`});r.toneMapping=7,r.toneMappingExposure=1.1;let i=new nc,a=new ug(28,1,2,2e4),o=function(e,t){t.environment=function(e){let t=new nc;function n(e,n,r,i,a,o,s=[1,1,1]){let c=new ff(new em(i,a),new dd({color:new J(...s).multiplyScalar(o),side:2}));c.position.set(e,n,r),c.lookAt(0,0,0),t.add(c)}t.background=new J(5790301),n(0,5,0,6.5,3,3.8),n(1,3,5,9,.65,4.8,[.88,.93,1]),n(-4,1.8,0,2.2,4,3.5),n(4,2,-1,2.2,4.2,2.15),n(-1,1,-5,8,.7,1.48),n(4,-1.6,-3.9,2,2.5,1.4);let r=new i0(e),i=r.fromScene(t,.012,.1,40);r.dispose();for(let e of t.children)e.geometry.dispose(),e.material.dispose();return i.texture}(e),t.environmentIntensity=.72;let n=new pg(0xfffaf1,1.87);n.position.set(410,1150,-200),n.castShadow=!0,n.shadow.mapSize.set(2048,2048),n.shadow.radius=3,n.shadow.bias=-12e-5,n.shadow.normalBias=.45,t.add(n,n.target);let r=new pg(0xe7f0ff,1.45);r.position.set(-1.7,2.9,4.8),t.add(r);let i=new pg(0xf7f9ff,.86);i.position.set(2,1,-4),t.add(i),e.shadowMap.enabled=!0,e.shadowMap.type=1,e.shadowMap.autoUpdate=!1;let a=new dg(-1,1,1,-1,.01,2e3);a.up.set(0,0,1);let o=new ha(1024,1024),s=new cm({uniforms:{range:{value:1}},side:2,vertexShader:`
      varying float height;
      void main() {
        vec4 p=vec4(position,1.);
        #ifdef USE_INSTANCING
          p=instanceMatrix*p;
        #endif
        p=modelMatrix*p;
        height=p.y;
        gl_Position=projectionMatrix*viewMatrix*p;
      }`,fragmentShader:`
      varying float height;
      uniform float range;
      void main() {
        gl_FragColor=vec4(vec3(exp(-max(0.,height)*13./range)),1.);
      }`}),c=new ug,l=new ha(768,512,{generateMipmaps:!0,minFilter:M}),u={heightMap:{value:o.texture},mirrorMap:{value:l.texture},range:{value:1650},screen:{value:new U},reflect:{value:0},center:{value:new U},mode:{value:0}},d=new ff(new em(3e4,3e4),new cm({uniforms:u,transparent:!0,depthWrite:!1,vertexShader:`
      varying vec3 point;
      void main(){
        vec4 p=modelMatrix*vec4(position,1.);
        point=p.xyz;
        gl_Position=projectionMatrix*viewMatrix*p;
      }`,fragmentShader:`
      varying vec3 point;
      uniform sampler2D heightMap,mirrorMap;
      uniform float range,reflect,mode;
      uniform vec2 screen,center;
      float hash(vec2 p) {return fract(52.982*fract(dot(vec2(.06711056,.00583715),p)));}
      void main(){
        vec2 pos = (point.xz-center)/range;
        float r=length(pos);
        if(r>1.65) discard;
        float grain=hash(gl_FragCoord.xy);
        vec2 uv=pos+.5;
        float shade=0.;
        if(max(abs(pos.x),abs(pos.y))<.53){
          vec2 v=vec2(sin(grain*6.28),cos(grain*6.28));
          for(int i=0;i<24;++i){
            float t=(float(i)+.5)/24.;
            vec2 d=v*(.002+t*t*.052);
            shade+=texture2D(heightMap,uv+d).r;
            v=mat2(-.73737,.67549,-.67549,-.73737)*v;
          }
          shade/=24.;
        }
        float beam=exp(-4.5*r*r);
        float key=.082*beam+.004;
        key*=mix(.88,1.08,mode);
        key*=pow(max(.0,1.-shade),2.25);
        vec3 color=vec3(.93,.954,1.)*key;
        vec2 st=gl_FragCoord.xy/screen;
        st.y=1.-st.y;
        vec3 reflected=textureLod(mirrorMap,st+vec2(0.,(grain-.5)*.009),2.5).rgb;
        color+=reflected*reflect*.065*(1.-shade*.93)*(1.-smoothstep(.25,1.,r));
        color+=vec3((grain-.5)*(.02*key+.00055));
        gl_FragColor=vec4(max(vec3(0.),color),1.-smoothstep(.48,1.18,r));
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}));return d.rotation.x=-Math.PI/2,d.renderOrder=-5,t.add(d),{draw:function(n,r){d.visible=!1,r&&n.position.y>0&&(c.copy(n),c.position.y*=-1,c.quaternion.set(-n.quaternion.x,n.quaternion.y,-n.quaternion.z,n.quaternion.w),c.projectionMatrix.elements[9]*=-1,e.setRenderTarget(l),e.render(t,c),e.setRenderTarget(null)),u.reflect.value=+!!r,d.visible=n.position.y>0,e.getDrawingBufferSize(u.screen.value),e.render(t,n)},refresh:function(r,c,l){u.mode.value=+!!l,i.intensity=l?1.65:.86,t.environmentIntensity=l?.96:.67,u.range.value=s.uniforms.range.value=r,u.center.value.set(c.x,c.z),n.position.set(410,1150,-200).normalize().multiplyScalar(r).add(c),n.target.position.copy(c);let f=r*.56;Object.assign(n.shadow.camera,{left:-f,right:f,top:f,bottom:-f,near:.1,far:r*2}),n.shadow.camera.updateProjectionMatrix(),n.shadow.normalBias=r*42e-5,e.shadowMap.needsUpdate=!1,Object.assign(a,{left:-r/2,right:r/2,top:r/2,bottom:-r/2}),a.position.set(c.x,-5,c.z),a.lookAt(c.x,0,c.z),a.updateProjectionMatrix(),t.overrideMaterial=s,d.visible=!1,e.setRenderTarget(o),e.render(t,a),e.setRenderTarget(null),t.overrideMaterial=null,e.shadowMap.needsUpdate=!0}}}(r,i),s=function(e,t){let n=new fs,r=new Map;for(let e of t){let t=e.id+`-`+e.color;r.has(t)||r.set(t,[]),r.get(t).push(e)}for(let t of r.values()){let{id:r,color:i}=t[0],a=_8(e[r],r,i,t.length);t.forEach(({m:e},t)=>a.setMatrixAt(t,p8(e))),n.add(a)}return function(e,t){let n=d8([[81.66667,55],[89.48217,53.404],[96.10534,48.8512],[100.53167,42.0388]],u8,1024,.74),r=d8([[31.3225,34.7],[45.7143,34.7],[54.8571,33.8],[64,31]],l8,512,.39),i=t.filter(e=>e.id===`4410`),a=i.reduce((e,t)=>e+t.m[2],0)/i.length;for(let[i,{id:o,m:s}]of t.entries()){if(o!==`4410`&&o!==`4472`)continue;let t=(o===`4410`?n:r).clone();t.userData.index=i,t.name=o===`4410`?`Sidewall print`:`Wheel cover print`,t.position.set(s[0],s[1],s[2]),s[2]>a&&(t.rotation.y=Math.PI),e.add(t)}}(n,t),function(e,t,n){let r=(...r)=>function(e,t,n,r,i,a,o,s,c,l){let[u,d,f]=a,p=t[r],{id:m}=p,[h,g,_,v,y,b,x,S,C,w,T,E]=p.m,D=new q().set(v,y,b,h,x,S,C,g,w,T,E,_,0,0,0,1),O=o?new W(0,0,o):lb,k=n[m].geometry.clone().applyMatrix4(D),{position:A}=k.attributes,j=new ud(void 0,O),M=new W,N=[],ee=new _c().setFromCenterAndSize(new W(u,d,f),o?new W(s,c,400):new W(c,400,s)),te=new gc,ne=new W,re=k.index.array,ie=[];for(let e=0;e<re.length;e+=3){let t=re[e],n=re[e+1],r=re[e+2];te.setFromAttributeAndIndices(A,t,n,r),te.getNormal(ne).dot(O)<.48||ee.intersectsTriangle(te)&&N.push({triangle:te.clone(),p:t,q:n,r})}for(let{triangle:e,p:t,q:n,r}of N)e.getMidpoint(j.origin).addScaledVector(O,.05),N.some(({triangle:e})=>j.intersectTriangle(e.a,e.b,e.c,!1,M))||ie.push(t,n,r);s+=32,c+=32,k.clearGroups(),k.setIndex(ie);let P=[];for(let e=0;e<A.count;e++){let t=A.getX(e)-u,n=A.getY(e)-d,r=A.getZ(e)-f;P.push(.5+(o?-o*t:r)/s,.5-(o?n:t)/c)}k.setAttribute(`uv`,new ru(P,2));let F=document.createElement(`canvas`);F.width=Math.ceil(s*4),F.height=Math.ceil(c*4);let ae=F.getContext(`2d`);ae.translate(F.width/2,F.height/2),ae.scale(4,4),l(ae);let oe=new pp(F);oe.colorSpace=sr,oe.anisotropy=4;let se=new ff(k,new um({map:oe,transparent:!0,depthWrite:!1,roughness:.34,polygonOffset:!0,polygonOffsetUnits:-1}));se.receiveShadow=!0,se.position.copy(O).multiplyScalar(.06),se.name=`Livery · `+m,se.userData.index=r,se.userData.step=i,e.add(se)}(e,t,n,...r);r(165,56,[-100,-177,50],0,60,203,e=>{ub(e,`GENESYS`,4,-52,10,40,500),e.strokeStyle=Z,e.lineWidth=.85;for(let t of[-23,-19])e.beginPath(),e.arc(t,-53,1.45,0,2*Math.PI),e.stroke();e.fillRect(-23.4,-50,.8,2),e.fillRect(-19.4,-58,.8,2),e.fillStyle=Z,e.fillRect(-25,-41,50,5),e.fillStyle=sb,e.fillRect(-25,-33,50,6),e.translate(0,65),fb(e,22)}),r(1194,408,[173,-120,50],0,59,207,e8),r(1223,411,[-321,-220,50],0,18,19,e=>{e.fillStyle=Z,e.fillRect(-8,-8,16,16),db(e,6.2)});for(let e of[-1,1]){let t=e<0;r(t?103:104,34,[157,-79,50+e*20],e,92,37,t=>{mb(t,cb,[[-e*41,11],[-e*32,-3],[e*41,-15],[e*41,11]]),hb(t,-22,2,4),ub(t,`Santander`,7,3,8.5,47,500)}),r(t?671:670,208,[-540,-211,50+e*43],e,18,48,e=>{ub(e,`ZCG`,0,13,4.4,12),e.translate(0,-9),fb(e,6)}),r(t?723:710,t?232:225,[-421,-172,50+e*40],0,19,96,t=>t8(t,e)),r(t?724:711,t?233:226,[-356,-158,50+e*60],0,19,193,n=>{n.rotate(-e*Math.PI/2),ub(n,`HARMAN`,t?19:-57,0,9.6,39,500),ub(n,`| AUTOMOTIVE`,t?62:-14,0,6.1,42,600),ub(n,`DXC`,t?-65:26,0,10.2,23),ub(n,`TECHNOLOGY`,t?-31:60,0,6.4,41,600)}),r(t?725:712,t?234:227,[-285,-158,50+e*32],0,26,16,e=>{ub(e,`Ray-Ban`,0,0,4.4,15,`italic 600`)}),n8(r,e),r8(r,e),a8(r,e),i8(r,e)}}(n,t,e),n.rotation.set(Math.PI,0,.004305),n.position.set(435,33.6,51),n}(n,t),c=function(e,t,n){let r=[];n.updateMatrixWorld();for(let{id:i,m:a}of t){let{min:t,max:o}=e[i].geometry.boundingBox,s=p8(a).premultiply(n.matrixWorld);for(let e=0;e<8;e++)r.push(new W(e&1?t.x:o.x,e&2?t.y:o.y,e&4?t.z:o.z).applyMatrix4(s).sub(_7.target))}return r}(n,t,s),l=g7(n,t,s);i.add(s,l.root);let u={horizontal:0,vertical:0,zoom:1},d=_7,f=!1,p=0,m=null,h,g=0,_=0,v=()=>Q((.99-a.aspect)*2),y=()=>Math.asin(d.direction.y)+(f?0:.19*v()),b=()=>f?-1.46:.025;function x(t=!0){(e.clientWidth!==g||e.clientHeight!==_)&&(g=e.clientWidth,_=e.clientHeight,a.aspect=g/_,r.setPixelRatio(Math.min(Math.max(window.devicePixelRatio||1,1.4),2,Math.sqrt(48e5/(g*_)))),r.setSize(g,_,!1));let{target:n,direction:i,span:s}=d,l=v(),m=Q(y()+u.vertical,b(),1.48),S=Math.atan2(i.x,-i.z)+u.horizontal+(f?0:.31*l),C=new W(Math.sin(S)*Math.cos(m),Math.sin(m),-Math.cos(S)*Math.cos(m)),w=g<750&&(g<590||_>600),T=f?w?.9:.61:w?.9+.18*l:.79,E=f?w?.37:.52:.62,D=f?s*1.37:s*1.045,O=f?s*.99:s*.5,k=f?1+(w?.16:.24)*Q((p-4)/3):1,A=Math.tan(a.fov*Math.PI/360),j=f?w?.38:.41:w?.43:.445,M=f?0:.0325*Math.sin(S*2)*Math.min(1,a.aspect/1.4),N=Math.max(D/(a.aspect*T),O/E)/(2*A*k);if(f&&d.width){let e=w?.41:_<480?.44:.52,t=w?.84:.76,n=Math.max(d.width/(a.aspect*t),d.height/e)/(2*A);N=mi.lerp(N,Math.max(N*.77,n),Q(p-25))}f||(N=Math.max(N,function(e,t,n,r,i,a,o){let s=new W(t.z,0,-t.x).normalize(),c=new W().crossVectors(t,s),l=o?.29:.332,u=o?.469:.409,d=0;for(let o of e){let e=o.dot(t),f=o.dot(s),p=o.dot(c),m=2*n*(u-Math.sign(f)*i),h=2*(l+Math.sign(p)*(a-.45));d=Math.max(d,e+Math.max(Math.abs(f)/m,Math.abs(p)/h)/r)}return d}(c,C,a.aspect,A,M,j,w))),a.position.copy(C).multiplyScalar(N/u.zoom).add(n),a.lookAt(n),a.near=N/u.zoom*.095,a.far=N/u.zoom*5,a.updateProjectionMatrix(),a.projectionMatrix.elements[9]=j*2-1,a.projectionMatrix.elements[8]=-2*M,a.projectionMatrixInverse.copy(a.projectionMatrix).invert(),o.draw(a,t),clearTimeout(h),t||(h=setTimeout(()=>x(!0),140))}function S(e=!0){Object.assign(u,{horizontal:0,vertical:0,zoom:1}),e&&x()}let C=new Map,w=new nc,T=new dg(-1,1,1,-1,.1,1200);w.environment=i.environment;let E=new pg(0xffffff,2.35);E.position.set(-2,4,3),w.add(E,new gh(0xffffff,0xb9c3e0,.8));let D=new ha(192,160,{samples:4});D.texture.colorSpace=sr;let O=document.createElement(`canvas`);O.width=192,O.height=160;let k=O.getContext(`2d`),A=new Uint8Array(122880);return window.addEventListener(`resize`,()=>x()),{rotate:function(e,t){u.horizontal+=e*.006;let n=y(),r=Q(n+u.vertical,b(),1.48);u.vertical=Q(r+t*.006,b(),1.48)-n,x(!1)},zoom:function(e){u.zoom=Q(u.zoom*e,.64,f?3.2:2.12),x(!1)},reset:S,update:function(e,t,n=null,r=!1){e!==f&&S(!1),f=l.root.visible=e,s.visible=!f,p=t,m=n,d=f?l.update(p,m):_7,o.refresh(f?Math.max(410,d.span*1.75):1740,d.target,f),x(r||f)},thumbnail:function({id:e,color:t}){let i=e+`-`+t;if(C.has(i))return C.get(i);let a=n[e],o=_8(a,e,t),s=a.geometry.boundingBox,c=s.getSize(new W),l=Math.max(...c)*.545,u=s.getCenter(new W),d=new hi;c.z===Math.max(...c)?d.setFromAxisAngle(new W(0,1,0),Math.PI/2):c.y>c.x&&d.setFromAxisAngle(new W(0,0,1),Math.PI/2),[`32278`,`32316`,`32523`,`87761`].includes(e)&&d.premultiply(new hi().setFromAxisAngle(new W(1,0,0),-Math.PI*.44)),o.quaternion.copy(d),o.position.copy(u.applyQuaternion(d).negate()),T.position.set(165,185,345),T.lookAt(0,0,0),T.zoom=1/l,T.right=1.2,T.left=-1.2,T.updateProjectionMatrix(),w.environmentIntensity=t===0?1.7:.77,w.add(o),r.setRenderTarget(D),r.render(w,T),r.readRenderTargetPixels(D,0,0,192,160,A),r.setRenderTarget(null),w.remove(o);let f=k.createImageData(192,160);for(let e=0;e<160;e++)f.data.set(A.subarray(e*768,e*768+768),(159-e)*768);return k.putImageData(f,0,0),C.set(i,O.toDataURL()),C.get(i)}}}var{steps:t9}=r7,n9={Box:t,Layers:p,Maximize:m,Minimize:h,Plus:y,Minus:g,RotateCcw:x,ArrowDown:e,ShoppingBag:S,Repeat1:b,Play:v,Pause:_,ChevronLeft:n,ChevronRight:r},$=e=>document.getElementById(e),r9=$(`viewport`),i9=()=>C({icons:n9,nameAttr:`data-icon`});i9(),async function(){let e=await h8(),t=e9($(`model`),e);t.update(!1,0,null,!0),function(e,t){let n=$(`model`),r=$(`progress`),i=t9.length,a={15462:5,32316:5,87083:4,32278:15,44294:7,32062:2,60485:9,32523:3,4519:3,3705:4,3706:6,3707:8,32073:5,23948:11,24316:3,32209:5.5,32524:7,40490:9,32525:11,41239:13,2391:7,73507:11,71710:15,32063:6,32449:4},o=matchMedia(`(prefers-reduced-motion: reduce)`).matches,s=[];for(let{bag:e,step:t}of t9){if(s.at(-1)?.bag!==e){let n=$(`segments`).appendChild(document.createElement(`i`));s.push({bag:e,el:n,start:t-1,length:0})}let n=s.at(-1);n.el.style.flexGrow=++n.length}let c=e=>String(e).padStart(2,`0`),l=e=>Q(Math.ceil(e),1,i),u=!1,d=0,f=null,p=0,m=0,h=!1,g=0,_,v=0,y=0,b=0,x=!1;function S(e,t,n){let r=$(e);r.title=n,r.setAttribute(`aria-label`,n),r.innerHTML=`<i data-icon="`+t+`"></i>`,i9()}function C(n,o=!1){d=Q(n,0,i);let u=l(d);p!==u&&(f=null,function(n){let r=new Map;for(let e of n.parts){let t=e.id+`-`+e.color,n=r.get(t)||{...e,quantity:0};n.quantity++,r.set(t,n)}$(`bag`).textContent=`BAG `+c(n.bag),$(`tray`).replaceChildren(),$(`tray`).style.setProperty(`--types`,Math.max(1,r.size)),$(`piece-label`).textContent=``;for(let i of r.values()){let r=t.catalog[i.id].name.replace(/^Technic /,``)+` · `+i.element,o=document.createElement(`button`);o.onmouseenter=()=>{$(`piece-label`).textContent=r},o.onmouseleave=()=>{$(`piece-label`).textContent=$(`tray`).querySelector(`.highlight`)?.dataset.label||``},o.dataset.label=r,o.className=`piece`,o.setAttribute(`aria-label`,`Highlight `+i.quantity+` × `+r),o.setAttribute(`aria-pressed`,!1),o.innerHTML=`<img alt="" draggable="false" src="`+e.thumbnail(i)+`"><b>`+i.quantity+`×</b>`,a[i.id]&&o.insertAdjacentHTML(`beforeend`,`<span class="length">`+a[i.id]+`L</span>`),o.onclick=()=>{let t=n.step+`-`+i.element;f=f===t?null:t;for(let e of $(`tray`).children){let t=e===o&&!!f;e.classList.toggle(`highlight`,t),e.setAttribute(`aria-pressed`,t)}$(`piece-label`).textContent=f?r:``,e.update(!0,d,f,!0)},$(`tray`).appendChild(o)}}(t9[u-1]),p=u);let m=c(d===0?0:u);$(`step`).textContent!==m&&($(`step`).textContent=m),r.value=d,r.setAttribute(`aria-valuetext`,d?`Step `+u+` of `+i:`Empty workspace`),r.parentNode.style.setProperty(`--percent`,d/i*100+`%`),s.forEach(({el:e,start:t,length:n})=>e.style.setProperty(`--fill`,Q((d-t)/n)*100+`%`)),$(`prev`).disabled=d===0,$(`next`).disabled=d===i,e.update(!0,d,f,o)}function w(){clearTimeout(_),cancelAnimationFrame(g),h&&S(`play`,`play`,`Play (Space)`),g=0,h=!1,x=!1,m=d}function T(t){w(),u=t,r9.dataset.mode=u?`build`:`model`,$(`assembly`).setAttribute(`aria-pressed`,u),$(`overview`).setAttribute(`aria-pressed`,!u),u?C(d):e.update(!1,0,null,!0),o||n.animate([{opacity:.2},{opacity:1}],{duration:350,easing:`ease-out`})}function E(e,t=970){w(),u||T(!0);let n=d;if(m=Q(e,0,i),o||n===m||Math.abs(n-m)>8)return C(m,!0);let r;function a(e){r??=e;let i=Q((e-r)/t);C(i===1?m:n+tx(i)*(m-n),i===1),g=i===1?0:requestAnimationFrame(a)}g=requestAnimationFrame(a)}function D(e){let t=h?d:m;if(!u&&e<0)return;if(!u&&d>0)return T(!0);if(u&&t===0&&e<0)return T(!1);let n=Q(e>0?Math.floor(t)+1:Math.ceil(t)-1,0,i),r=t9[Math.max(0,(e<0?n+1:n)-1)],a=Math.max(r.attach?5:1,r.parts.length);E(n,Math.min(4800,680+a*310)*(e<0?.8:1))}function O(){if(h)return w();w(),u||T(!0),d>=i&&C(0),h=!0,S(`play`,`pause`,`Pause (Space)`);let e,t=0;function n(r){let a=Math.min(r-(e??r),72);if(e=r,r>=t){let e=t9[Math.floor(d)],n=Math.min(e.step,d+a/(860+Math.max(e.attach?4:1,e.parts.length)*405));if(n===e.step&&(t=r+550),C(n),d===i)return w()}g=requestAnimationFrame(n)}g=requestAnimationFrame(n)}function k(){T(!0),d||E(1,1680)}function A(){let e=location.hash.match(/^#step-(\d{1,3})$/);!e||Number(e[1])>i||(w(),d=Number(e[1]),T(!0))}function j(){let e=Math.round(b),t=b-y;Number.isInteger(y)&&e===y&&Math.abs(t)>.13&&(e+=Math.sign(t)),E(e,265+Math.abs(e-d)*690)}r.max=i,$(`total`).textContent=`/ `+i,window.addEventListener(`hashchange`,A),A(),$(`start`).onclick=()=>{d=0,k()},$(`overview`).onclick=()=>{u&&T(!1)},$(`assembly`).onclick=()=>{u||k()},$(`plus`).onclick=()=>e.zoom(1.15),$(`minus`).onclick=()=>e.zoom(1/1.15),$(`reset`).onclick=()=>e.reset(),$(`next`).onclick=()=>D(1),$(`prev`).onclick=()=>D(-1),$(`play`).onclick=O,$(`replay`).onclick=function(){w();let e=l(d);C(e-1);let t=t9[e-1];E(e,1050+Math.max(t.attach?4:1,t.parts.length)*420)},r.oninput=()=>{let e=+r.value;w(),C(e),m=d},r.onchange=()=>E(Math.round(+r.value),300),window.addEventListener(`wheel`,t=>{t.preventDefault(),t.ctrlKey||t.metaKey?e.zoom(Math.exp(-t.deltaY*.012)):Math.abs(t.deltaY)>.05&&function(e){let t=performance.now();if(!u){if(e<=0)return;T(!0)}else if(e<0&&d===0&&t-v>350){T(!1);return}if(x||(w(),x=!0,y=b=d),v=t,b=Q(b+e/375,0,i),m=b,clearTimeout(_),_=setTimeout(j,170),!g){let e=t;function n(t){let r=b-d,i=1-Math.exp(-Math.max(t-e,8)/42);e=t,Math.abs(r)<.001||o?(C(b),g=0):(C(d+r*i),g=requestAnimationFrame(n))}g=requestAnimationFrame(n)}}(t.deltaY*(t.deltaMode===1?21:t.deltaMode===2?375:1))},{passive:!1}),function(e,t){let n,r,i=0;function a(e){let t=e[0],n=e[1];return e.length===1?{x:t.clientX,y:t.clientY}:e.length===2?{span:Math.max(8,Math.hypot(t.clientX-n.clientX,t.clientY-n.clientY))}:null}function o(){i=0,r&&n&&(r.span&&n.span?r.span!==n.span&&t.zoom(r.span/n.span):!r.span&&!n.span&&t.rotate(r.x-n.x,r.y-n.y)),n=r}function s(e){i&&(cancelAnimationFrame(i),o()),n=r=a(e)}function c(e){r=a(e),i||=requestAnimationFrame(o)}let l=`ontouchstart`in e;if(l){let t=e=>{e.cancelable&&e.preventDefault()},n=e=>{t(e),e.type===`touchmove`?c(e.targetTouches):s(e.targetTouches)};for(let t of[`touchstart`,`touchmove`,`touchend`,`touchcancel`])e.addEventListener(t,n,{passive:!1});e.addEventListener(`gesturestart`,t,{passive:!1}),e.addEventListener(`gesturechange`,t,{passive:!1})}let u=new Map;e.onpointerdown=t=>{(t.pointerType===`touch`?l:t.button!==0)||(e.setPointerCapture(t.pointerId),u.set(t.pointerId,t),s([...u.values()]))},e.onpointermove=e=>{u.has(e.pointerId)&&(u.set(e.pointerId,e),c([...u.values()]))},e.onpointerup=e.onpointercancel=e.onlostpointercapture=function(e){u.delete(e.pointerId)&&s([...u.values()])},window.addEventListener(`blur`,()=>{u.clear(),cancelAnimationFrame(i),i=0,n=r=null}),e.oncontextmenu=e=>e.preventDefault()}(n,e),$(`fullscreen`).onclick=async()=>{document.fullscreenElement?await document.exitFullscreen():r9.requestFullscreen&&await r9.requestFullscreen()},document.fullscreenEnabled||($(`fullscreen`).hidden=!0),document.addEventListener(`fullscreenchange`,()=>S(`fullscreen`,document.fullscreenElement?`minimize`:`maximize`,document.fullscreenElement?`Exit fullscreen`:`Enter fullscreen`)),window.addEventListener(`keydown`,t=>{if(!(t.metaKey||t.ctrlKey||t.altKey)&&!(t.code===`Space`&&t.repeat)){switch(t.key){case`ArrowRight`:case`ArrowDown`:case`PageDown`:D(1);break;case`ArrowLeft`:case`ArrowUp`:case`PageUp`:D(-1);break;case`Home`:E(0,350);break;case`End`:E(i,350);break;case`r`:case`R`:e.reset();break;case`+`:case`=`:e.zoom(1.15);break;case`-`:e.zoom(1/1.15);break;case` `:O();break;case`Escape`:u&&T(!1);break;default:return}t.preventDefault()}})}(t,e),r9.classList.add(`ready`)}().catch(e=>{console.error(e),document.querySelector(`.loading p`).textContent=`Model unavailable. Reload in a browser with WebGL 2.`,document.querySelector(`.loading span`).remove()});