(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const i of s)if(i.type==="childList")for(const a of i.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function e(s){const i={};return s.integrity&&(i.integrity=s.integrity),s.referrerPolicy&&(i.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?i.credentials="include":s.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function n(s){if(s.ep)return;s.ep=!0;const i=e(s);fetch(s.href,i)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const cl="170",ku=0,Hl=1,Fu=2,kh=1,Fh=2,as=3,ms=0,cn=1,Fe=2,us=0,Ys=1,Ri=2,Vl=3,Wl=4,Uu=5,Xs=100,Ou=101,Bu=102,Gu=103,Hu=104,Vu=200,Wu=201,Xu=202,Ku=203,pa=204,ma=205,qu=206,Yu=207,Zu=208,$u=209,ju=210,Ju=211,Qu=212,td=213,ed=214,ga=0,_a=1,va=2,Di=3,xa=4,ya=5,Ma=6,ba=7,Uh=0,nd=1,sd=2,Is=0,Oh=1,Bh=2,Gh=3,hl=4,id=5,Hh=6,Vh=7,Wh=300,Ii=301,zi=302,wa=303,Sa=304,vo=306,Ve=1e3,Ps=1001,Ta=1002,An=1003,rd=1004,Er=1005,Un=1006,To=1007,Rs=1008,gs=1009,Xh=1010,Kh=1011,_r=1012,ul=1013,$s=1014,Zn=1015,ds=1016,dl=1017,fl=1018,Li=1020,qh=35902,Yh=1021,Zh=1022,On=1023,$h=1024,jh=1025,Si=1026,Ni=1027,pl=1028,ml=1029,Jh=1030,gl=1031,_l=1033,oo=33776,ao=33777,lo=33778,co=33779,Ea=35840,Aa=35841,Ca=35842,Pa=35843,Ra=36196,Da=37492,Ia=37496,za=37808,La=37809,Na=37810,ka=37811,Fa=37812,Ua=37813,Oa=37814,Ba=37815,Ga=37816,Ha=37817,Va=37818,Wa=37819,Xa=37820,Ka=37821,ho=36492,qa=36494,Ya=36495,Qh=36283,Za=36284,$a=36285,ja=36286,od=3200,ad=3201,tu=0,ld=1,cs="",an="srgb",Bi="srgb-linear",xo="linear",Ee="srgb",si=7680,Xl=519,cd=512,hd=513,ud=514,eu=515,dd=516,fd=517,pd=518,md=519,Kl=35044,_n=35048,ql="300 es",hs=2e3,mo=2001;class Gi{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const i=s.indexOf(e);i!==-1&&s.splice(i,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let i=0,a=s.length;i<a;i++)s[i].call(this,t);t.target=null}}}const nn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Eo=Math.PI/180,Ja=180/Math.PI;function Hi(){const r=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(nn[r&255]+nn[r>>8&255]+nn[r>>16&255]+nn[r>>24&255]+"-"+nn[t&255]+nn[t>>8&255]+"-"+nn[t>>16&15|64]+nn[t>>24&255]+"-"+nn[e&63|128]+nn[e>>8&255]+"-"+nn[e>>16&255]+nn[e>>24&255]+nn[n&255]+nn[n>>8&255]+nn[n>>16&255]+nn[n>>24&255]).toLowerCase()}function Qe(r,t,e){return Math.max(t,Math.min(e,r))}function gd(r,t){return(r%t+t)%t}function Ao(r,t,e){return(1-e)*r+e*t}function qi(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function vn(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}class xt{constructor(t=0,e=0){xt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Qe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),i=this.x-t.x,a=this.y-t.y;return this.x=i*n-a*s+t.x,this.y=i*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class he{constructor(t,e,n,s,i,a,o,l,c){he.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,i,a,o,l,c)}set(t,e,n,s,i,a,o,l,c){const h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=i,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,i=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],f=n[5],m=n[8],_=s[0],p=s[3],g=s[6],x=s[1],y=s[4],v=s[7],T=s[2],b=s[5],E=s[8];return i[0]=a*_+o*x+l*T,i[3]=a*p+o*y+l*b,i[6]=a*g+o*v+l*E,i[1]=c*_+h*x+d*T,i[4]=c*p+h*y+d*b,i[7]=c*g+h*v+d*E,i[2]=u*_+f*x+m*T,i[5]=u*p+f*y+m*b,i[8]=u*g+f*v+m*E,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],i=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*i*h+n*o*l+s*i*c-s*a*l}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],i=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=h*a-o*c,u=o*l-h*i,f=c*i-a*l,m=e*d+n*u+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/m;return t[0]=d*_,t[1]=(s*c-h*n)*_,t[2]=(o*n-s*a)*_,t[3]=u*_,t[4]=(h*e-s*l)*_,t[5]=(s*i-o*e)*_,t[6]=f*_,t[7]=(n*l-c*e)*_,t[8]=(a*e-n*i)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,i,a,o){const l=Math.cos(i),c=Math.sin(i);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Co.makeScale(t,e)),this}rotate(t){return this.premultiply(Co.makeRotation(-t)),this}translate(t,e){return this.premultiply(Co.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Co=new he;function nu(r){for(let t=r.length-1;t>=0;--t)if(r[t]>=65535)return!0;return!1}function vr(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function _d(){const r=vr("canvas");return r.style.display="block",r}const Yl={};function hr(r){r in Yl||(Yl[r]=!0,console.warn(r))}function vd(r,t,e){return new Promise(function(n,s){function i(){switch(r.clientWaitSync(t,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:s();break;case r.TIMEOUT_EXPIRED:setTimeout(i,e);break;default:n()}}setTimeout(i,e)})}function xd(r){const t=r.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function yd(r){const t=r.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const ge={enabled:!0,workingColorSpace:Bi,spaces:{},convert:function(r,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===Ee&&(r.r=fs(r.r),r.g=fs(r.g),r.b=fs(r.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(r.applyMatrix3(this.spaces[t].toXYZ),r.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===Ee&&(r.r=Ti(r.r),r.g=Ti(r.g),r.b=Ti(r.b))),r},fromWorkingColorSpace:function(r,t){return this.convert(r,this.workingColorSpace,t)},toWorkingColorSpace:function(r,t){return this.convert(r,t,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===cs?xo:this.spaces[r].transfer},getLuminanceCoefficients:function(r,t=this.workingColorSpace){return r.fromArray(this.spaces[t].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,t,e){return r.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}};function fs(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function Ti(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}const Zl=[.64,.33,.3,.6,.15,.06],$l=[.2126,.7152,.0722],jl=[.3127,.329],Jl=new he().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ql=new he().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ge.define({[Bi]:{primaries:Zl,whitePoint:jl,transfer:xo,toXYZ:Jl,fromXYZ:Ql,luminanceCoefficients:$l,workingColorSpaceConfig:{unpackColorSpace:an},outputColorSpaceConfig:{drawingBufferColorSpace:an}},[an]:{primaries:Zl,whitePoint:jl,transfer:Ee,toXYZ:Jl,fromXYZ:Ql,luminanceCoefficients:$l,outputColorSpaceConfig:{drawingBufferColorSpace:an}}});let ii;class Md{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{ii===void 0&&(ii=vr("canvas")),ii.width=t.width,ii.height=t.height;const n=ii.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=ii}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=vr("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),i=s.data;for(let a=0;a<i.length;a++)i[a]=fs(i[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(fs(e[n]/255)*255):e[n]=fs(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let bd=0;class su{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:bd++}),this.uuid=Hi(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let i;if(Array.isArray(s)){i=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?i.push(Po(s[a].image)):i.push(Po(s[a]))}else i=Po(s);n.url=i}return e||(t.images[this.uuid]=n),n}}function Po(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?Md.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let wd=0;class en extends Gi{constructor(t=en.DEFAULT_IMAGE,e=en.DEFAULT_MAPPING,n=Ps,s=Ps,i=Un,a=Rs,o=On,l=gs,c=en.DEFAULT_ANISOTROPY,h=cs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:wd++}),this.uuid=Hi(),this.name="",this.source=new su(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=i,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new xt(0,0),this.repeat=new xt(1,1),this.center=new xt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new he,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Wh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ve:t.x=t.x-Math.floor(t.x);break;case Ps:t.x=t.x<0?0:1;break;case Ta:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ve:t.y=t.y-Math.floor(t.y);break;case Ps:t.y=t.y<0?0:1;break;case Ta:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}en.DEFAULT_IMAGE=null;en.DEFAULT_MAPPING=Wh;en.DEFAULT_ANISOTROPY=1;class Ce{constructor(t=0,e=0,n=0,s=1){Ce.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,i=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*i,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*i,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*i,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*i,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,i;const l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],m=l[9],_=l[2],p=l[6],g=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-_)<.01&&Math.abs(m-p)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+_)<.1&&Math.abs(m+p)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const y=(c+1)/2,v=(f+1)/2,T=(g+1)/2,b=(h+u)/4,E=(d+_)/4,A=(m+p)/4;return y>v&&y>T?y<.01?(n=0,s=.707106781,i=.707106781):(n=Math.sqrt(y),s=b/n,i=E/n):v>T?v<.01?(n=.707106781,s=0,i=.707106781):(s=Math.sqrt(v),n=b/s,i=A/s):T<.01?(n=.707106781,s=.707106781,i=0):(i=Math.sqrt(T),n=E/i,s=A/i),this.set(n,s,i,e),this}let x=Math.sqrt((p-m)*(p-m)+(d-_)*(d-_)+(u-h)*(u-h));return Math.abs(x)<.001&&(x=1),this.x=(p-m)/x,this.y=(d-_)/x,this.z=(u-h)/x,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Sd extends Gi{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Ce(0,0,t,e),this.scissorTest=!1,this.viewport=new Ce(0,0,t,e);const s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Un,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const i=new en(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);i.flipY=!1,i.generateMipmaps=n.generateMipmaps,i.internalFormat=n.internalFormat,this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=i.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,i=this.textures.length;s<i;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new su(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Bn extends Sd{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class iu extends en{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=An,this.minFilter=An,this.wrapR=Ps,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Td extends en{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=An,this.minFilter=An,this.wrapR=Ps,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class _s{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,i,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3];const u=i[a+0],f=i[a+1],m=i[a+2],_=i[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d;return}if(o===1){t[e+0]=u,t[e+1]=f,t[e+2]=m,t[e+3]=_;return}if(d!==_||l!==u||c!==f||h!==m){let p=1-o;const g=l*u+c*f+h*m+d*_,x=g>=0?1:-1,y=1-g*g;if(y>Number.EPSILON){const T=Math.sqrt(y),b=Math.atan2(T,g*x);p=Math.sin(p*b)/T,o=Math.sin(o*b)/T}const v=o*x;if(l=l*p+u*v,c=c*p+f*v,h=h*p+m*v,d=d*p+_*v,p===1-o){const T=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=T,c*=T,h*=T,d*=T}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,i,a){const o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=i[a],u=i[a+1],f=i[a+2],m=i[a+3];return t[e]=o*m+h*d+l*f-c*u,t[e+1]=l*m+h*u+c*d-o*f,t[e+2]=c*m+h*f+o*u-l*d,t[e+3]=h*m-o*d-l*u-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,i=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),d=o(i/2),u=l(n/2),f=l(s/2),m=l(i/2);switch(a){case"XYZ":this._x=u*h*d+c*f*m,this._y=c*f*d-u*h*m,this._z=c*h*m+u*f*d,this._w=c*h*d-u*f*m;break;case"YXZ":this._x=u*h*d+c*f*m,this._y=c*f*d-u*h*m,this._z=c*h*m-u*f*d,this._w=c*h*d+u*f*m;break;case"ZXY":this._x=u*h*d-c*f*m,this._y=c*f*d+u*h*m,this._z=c*h*m+u*f*d,this._w=c*h*d-u*f*m;break;case"ZYX":this._x=u*h*d-c*f*m,this._y=c*f*d+u*h*m,this._z=c*h*m-u*f*d,this._w=c*h*d+u*f*m;break;case"YZX":this._x=u*h*d+c*f*m,this._y=c*f*d+u*h*m,this._z=c*h*m-u*f*d,this._w=c*h*d-u*f*m;break;case"XZY":this._x=u*h*d-c*f*m,this._y=c*f*d-u*h*m,this._z=c*h*m+u*f*d,this._w=c*h*d+u*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],i=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=n+o+d;if(u>0){const f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(i-c)*f,this._z=(a-s)*f}else if(n>o&&n>d){const f=2*Math.sqrt(1+n-o-d);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(i+c)/f}else if(o>d){const f=2*Math.sqrt(1+o-n-d);this._w=(i-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+d-n-o);this._w=(a-s)/f,this._x=(i+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Qe(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,i=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-i*l,this._y=s*h+a*l+i*o-n*c,this._z=i*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-i*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,i=this._z,a=this._w;let o=a*t._w+n*t._x+s*t._y+i*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=i,this;const l=1-o*o;if(l<=Number.EPSILON){const f=1-e;return this._w=f*a+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*i+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,o),d=Math.sin((1-e)*h)/c,u=Math.sin(e*h)/c;return this._w=a*d+this._w*u,this._x=n*d+this._x*u,this._y=s*d+this._y*u,this._z=i*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),i*Math.sin(e),i*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class G{constructor(t=0,e=0,n=0){G.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(tc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(tc.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6]*s,this.y=i[1]*e+i[4]*n+i[7]*s,this.z=i[2]*e+i[5]*n+i[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,i=t.elements,a=1/(i[3]*e+i[7]*n+i[11]*s+i[15]);return this.x=(i[0]*e+i[4]*n+i[8]*s+i[12])*a,this.y=(i[1]*e+i[5]*n+i[9]*s+i[13])*a,this.z=(i[2]*e+i[6]*n+i[10]*s+i[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,i=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-i*s),d=2*(i*n-a*e);return this.x=e+l*c+a*d-o*h,this.y=n+l*h+o*c-i*d,this.z=s+l*d+i*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,i=t.elements;return this.x=i[0]*e+i[4]*n+i[8]*s,this.y=i[1]*e+i[5]*n+i[9]*s,this.z=i[2]*e+i[6]*n+i[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,i=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-i*o,this.y=i*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ro.copy(this).projectOnVector(t),this.sub(Ro)}reflect(t){return this.sub(Ro.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Qe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ro=new G,tc=new _s;class vs{constructor(t=new G(1/0,1/0,1/0),e=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Ln.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Ln.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Ln.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const i=n.getAttribute("position");if(e===!0&&i!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=i.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Ln):Ln.fromBufferAttribute(i,a),Ln.applyMatrix4(t.matrixWorld),this.expandByPoint(Ln);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ar.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ar.copy(n.boundingBox)),Ar.applyMatrix4(t.matrixWorld),this.union(Ar)}const s=t.children;for(let i=0,a=s.length;i<a;i++)this.expandByObject(s[i],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ln),Ln.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Yi),Cr.subVectors(this.max,Yi),ri.subVectors(t.a,Yi),oi.subVectors(t.b,Yi),ai.subVectors(t.c,Yi),Ms.subVectors(oi,ri),bs.subVectors(ai,oi),zs.subVectors(ri,ai);let e=[0,-Ms.z,Ms.y,0,-bs.z,bs.y,0,-zs.z,zs.y,Ms.z,0,-Ms.x,bs.z,0,-bs.x,zs.z,0,-zs.x,-Ms.y,Ms.x,0,-bs.y,bs.x,0,-zs.y,zs.x,0];return!Do(e,ri,oi,ai,Cr)||(e=[1,0,0,0,1,0,0,0,1],!Do(e,ri,oi,ai,Cr))?!1:(Pr.crossVectors(Ms,bs),e=[Pr.x,Pr.y,Pr.z],Do(e,ri,oi,ai,Cr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ln).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ln).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ts[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ts[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ts[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ts[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ts[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ts[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ts[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ts[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ts),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const ts=[new G,new G,new G,new G,new G,new G,new G,new G],Ln=new G,Ar=new vs,ri=new G,oi=new G,ai=new G,Ms=new G,bs=new G,zs=new G,Yi=new G,Cr=new G,Pr=new G,Ls=new G;function Do(r,t,e,n,s){for(let i=0,a=r.length-3;i<=a;i+=3){Ls.fromArray(r,i);const o=s.x*Math.abs(Ls.x)+s.y*Math.abs(Ls.y)+s.z*Math.abs(Ls.z),l=t.dot(Ls),c=e.dot(Ls),h=n.dot(Ls);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const Ed=new vs,Zi=new G,Io=new G;class ti{constructor(t=new G,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Ed.setFromPoints(t).getCenter(n);let s=0;for(let i=0,a=t.length;i<a;i++)s=Math.max(s,n.distanceToSquared(t[i]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Zi.subVectors(t,this.center);const e=Zi.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Zi,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Io.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Zi.copy(t.center).add(Io)),this.expandByPoint(Zi.copy(t.center).sub(Io))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const es=new G,zo=new G,Rr=new G,ws=new G,Lo=new G,Dr=new G,No=new G;class yo{constructor(t=new G,e=new G(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,es)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=es.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(es.copy(this.origin).addScaledVector(this.direction,e),es.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){zo.copy(t).add(e).multiplyScalar(.5),Rr.copy(e).sub(t).normalize(),ws.copy(this.origin).sub(zo);const i=t.distanceTo(e)*.5,a=-this.direction.dot(Rr),o=ws.dot(this.direction),l=-ws.dot(Rr),c=ws.lengthSq(),h=Math.abs(1-a*a);let d,u,f,m;if(h>0)if(d=a*l-o,u=a*o-l,m=i*h,d>=0)if(u>=-m)if(u<=m){const _=1/h;d*=_,u*=_,f=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=i,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u=-i,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u<=-m?(d=Math.max(0,-(-a*i+o)),u=d>0?-i:Math.min(Math.max(-i,-l),i),f=-d*d+u*(u+2*l)+c):u<=m?(d=0,u=Math.min(Math.max(-i,-l),i),f=u*(u+2*l)+c):(d=Math.max(0,-(a*i+o)),u=d>0?i:Math.min(Math.max(-i,-l),i),f=-d*d+u*(u+2*l)+c);else u=a>0?-i:i,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(zo).addScaledVector(Rr,u),f}intersectSphere(t,e){es.subVectors(t.center,this.origin);const n=es.dot(this.direction),s=es.dot(es)-n*n,i=t.radius*t.radius;if(s>i)return null;const a=Math.sqrt(i-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,i,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(i=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(i=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||i>s||((i>n||isNaN(n))&&(n=i),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(o=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,es)!==null}intersectTriangle(t,e,n,s,i){Lo.subVectors(e,t),Dr.subVectors(n,t),No.crossVectors(Lo,Dr);let a=this.direction.dot(No),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;ws.subVectors(this.origin,t);const l=o*this.direction.dot(Dr.crossVectors(ws,Dr));if(l<0)return null;const c=o*this.direction.dot(Lo.cross(ws));if(c<0||l+c>a)return null;const h=-o*ws.dot(No);return h<0?null:this.at(h/a,i)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class _e{constructor(t,e,n,s,i,a,o,l,c,h,d,u,f,m,_,p){_e.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,i,a,o,l,c,h,d,u,f,m,_,p)}set(t,e,n,s,i,a,o,l,c,h,d,u,f,m,_,p){const g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=i,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=d,g[14]=u,g[3]=f,g[7]=m,g[11]=_,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new _e().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/li.setFromMatrixColumn(t,0).length(),i=1/li.setFromMatrixColumn(t,1).length(),a=1/li.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*i,e[5]=n[5]*i,e[6]=n[6]*i,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,i=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(i),d=Math.sin(i);if(t.order==="XYZ"){const u=a*h,f=a*d,m=o*h,_=o*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=f+m*c,e[5]=u-_*c,e[9]=-o*l,e[2]=_-u*c,e[6]=m+f*c,e[10]=a*l}else if(t.order==="YXZ"){const u=l*h,f=l*d,m=c*h,_=c*d;e[0]=u+_*o,e[4]=m*o-f,e[8]=a*c,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=f*o-m,e[6]=_+u*o,e[10]=a*l}else if(t.order==="ZXY"){const u=l*h,f=l*d,m=c*h,_=c*d;e[0]=u-_*o,e[4]=-a*d,e[8]=m+f*o,e[1]=f+m*o,e[5]=a*h,e[9]=_-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){const u=a*h,f=a*d,m=o*h,_=o*d;e[0]=l*h,e[4]=m*c-f,e[8]=u*c+_,e[1]=l*d,e[5]=_*c+u,e[9]=f*c-m,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){const u=a*l,f=a*c,m=o*l,_=o*c;e[0]=l*h,e[4]=_-u*d,e[8]=m*d+f,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*d+m,e[10]=u-_*d}else if(t.order==="XZY"){const u=a*l,f=a*c,m=o*l,_=o*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+_,e[5]=a*h,e[9]=f*d-m,e[2]=m*d-f,e[6]=o*h,e[10]=_*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Ad,t,Cd)}lookAt(t,e,n){const s=this.elements;return wn.subVectors(t,e),wn.lengthSq()===0&&(wn.z=1),wn.normalize(),Ss.crossVectors(n,wn),Ss.lengthSq()===0&&(Math.abs(n.z)===1?wn.x+=1e-4:wn.z+=1e-4,wn.normalize(),Ss.crossVectors(n,wn)),Ss.normalize(),Ir.crossVectors(wn,Ss),s[0]=Ss.x,s[4]=Ir.x,s[8]=wn.x,s[1]=Ss.y,s[5]=Ir.y,s[9]=wn.y,s[2]=Ss.z,s[6]=Ir.z,s[10]=wn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,i=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],f=n[13],m=n[2],_=n[6],p=n[10],g=n[14],x=n[3],y=n[7],v=n[11],T=n[15],b=s[0],E=s[4],A=s[8],S=s[12],w=s[1],C=s[5],U=s[9],N=s[13],L=s[2],X=s[6],O=s[10],q=s[14],k=s[3],H=s[7],K=s[11],W=s[15];return i[0]=a*b+o*w+l*L+c*k,i[4]=a*E+o*C+l*X+c*H,i[8]=a*A+o*U+l*O+c*K,i[12]=a*S+o*N+l*q+c*W,i[1]=h*b+d*w+u*L+f*k,i[5]=h*E+d*C+u*X+f*H,i[9]=h*A+d*U+u*O+f*K,i[13]=h*S+d*N+u*q+f*W,i[2]=m*b+_*w+p*L+g*k,i[6]=m*E+_*C+p*X+g*H,i[10]=m*A+_*U+p*O+g*K,i[14]=m*S+_*N+p*q+g*W,i[3]=x*b+y*w+v*L+T*k,i[7]=x*E+y*C+v*X+T*H,i[11]=x*A+y*U+v*O+T*K,i[15]=x*S+y*N+v*q+T*W,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],i=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],f=t[14],m=t[3],_=t[7],p=t[11],g=t[15];return m*(+i*l*d-s*c*d-i*o*u+n*c*u+s*o*f-n*l*f)+_*(+e*l*f-e*c*u+i*a*u-s*a*f+s*c*h-i*l*h)+p*(+e*c*d-e*o*f-i*a*d+n*a*f+i*o*h-n*c*h)+g*(-s*o*h-e*l*d+e*o*u+s*a*d-n*a*u+n*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],i=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],f=t[11],m=t[12],_=t[13],p=t[14],g=t[15],x=d*p*c-_*u*c+_*l*f-o*p*f-d*l*g+o*u*g,y=m*u*c-h*p*c-m*l*f+a*p*f+h*l*g-a*u*g,v=h*_*c-m*d*c+m*o*f-a*_*f-h*o*g+a*d*g,T=m*d*l-h*_*l-m*o*u+a*_*u+h*o*p-a*d*p,b=e*x+n*y+s*v+i*T;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const E=1/b;return t[0]=x*E,t[1]=(_*u*i-d*p*i-_*s*f+n*p*f+d*s*g-n*u*g)*E,t[2]=(o*p*i-_*l*i+_*s*c-n*p*c-o*s*g+n*l*g)*E,t[3]=(d*l*i-o*u*i-d*s*c+n*u*c+o*s*f-n*l*f)*E,t[4]=y*E,t[5]=(h*p*i-m*u*i+m*s*f-e*p*f-h*s*g+e*u*g)*E,t[6]=(m*l*i-a*p*i-m*s*c+e*p*c+a*s*g-e*l*g)*E,t[7]=(a*u*i-h*l*i+h*s*c-e*u*c-a*s*f+e*l*f)*E,t[8]=v*E,t[9]=(m*d*i-h*_*i-m*n*f+e*_*f+h*n*g-e*d*g)*E,t[10]=(a*_*i-m*o*i+m*n*c-e*_*c-a*n*g+e*o*g)*E,t[11]=(h*o*i-a*d*i-h*n*c+e*d*c+a*n*f-e*o*f)*E,t[12]=T*E,t[13]=(h*_*s-m*d*s+m*n*u-e*_*u-h*n*p+e*d*p)*E,t[14]=(m*o*s-a*_*s-m*n*l+e*_*l+a*n*p-e*o*p)*E,t[15]=(a*d*s-h*o*s+h*n*l-e*d*l-a*n*u+e*o*u)*E,this}scale(t){const e=this.elements,n=t.x,s=t.y,i=t.z;return e[0]*=n,e[4]*=s,e[8]*=i,e[1]*=n,e[5]*=s,e[9]*=i,e[2]*=n,e[6]*=s,e[10]*=i,e[3]*=n,e[7]*=s,e[11]*=i,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),i=1-n,a=t.x,o=t.y,l=t.z,c=i*a,h=i*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,i*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,i,a){return this.set(1,n,i,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,i=e._x,a=e._y,o=e._z,l=e._w,c=i+i,h=a+a,d=o+o,u=i*c,f=i*h,m=i*d,_=a*h,p=a*d,g=o*d,x=l*c,y=l*h,v=l*d,T=n.x,b=n.y,E=n.z;return s[0]=(1-(_+g))*T,s[1]=(f+v)*T,s[2]=(m-y)*T,s[3]=0,s[4]=(f-v)*b,s[5]=(1-(u+g))*b,s[6]=(p+x)*b,s[7]=0,s[8]=(m+y)*E,s[9]=(p-x)*E,s[10]=(1-(u+_))*E,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let i=li.set(s[0],s[1],s[2]).length();const a=li.set(s[4],s[5],s[6]).length(),o=li.set(s[8],s[9],s[10]).length();this.determinant()<0&&(i=-i),t.x=s[12],t.y=s[13],t.z=s[14],Nn.copy(this);const c=1/i,h=1/a,d=1/o;return Nn.elements[0]*=c,Nn.elements[1]*=c,Nn.elements[2]*=c,Nn.elements[4]*=h,Nn.elements[5]*=h,Nn.elements[6]*=h,Nn.elements[8]*=d,Nn.elements[9]*=d,Nn.elements[10]*=d,e.setFromRotationMatrix(Nn),n.x=i,n.y=a,n.z=o,this}makePerspective(t,e,n,s,i,a,o=hs){const l=this.elements,c=2*i/(e-t),h=2*i/(n-s),d=(e+t)/(e-t),u=(n+s)/(n-s);let f,m;if(o===hs)f=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===mo)f=-a/(a-i),m=-a*i/(a-i);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,i,a,o=hs){const l=this.elements,c=1/(e-t),h=1/(n-s),d=1/(a-i),u=(e+t)*c,f=(n+s)*h;let m,_;if(o===hs)m=(a+i)*d,_=-2*d;else if(o===mo)m=i*d,_=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=_,l[14]=-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const li=new G,Nn=new _e,Ad=new G(0,0,0),Cd=new G(1,1,1),Ss=new G,Ir=new G,wn=new G,ec=new _e,nc=new _s;class Gn{constructor(t=0,e=0,n=0,s=Gn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,i=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Qe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Qe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,i),this._z=0);break;case"ZXY":this._x=Math.asin(Qe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,i));break;case"ZYX":this._y=Math.asin(-Qe(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Qe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,i)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Qe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return ec.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ec,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return nc.setFromEuler(this),this.setFromQuaternion(nc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Gn.DEFAULT_ORDER="XYZ";class vl{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Pd=0;const sc=new G,ci=new _s,ns=new _e,zr=new G,$i=new G,Rd=new G,Dd=new _s,ic=new G(1,0,0),rc=new G(0,1,0),oc=new G(0,0,1),ac={type:"added"},Id={type:"removed"},hi={type:"childadded",child:null},ko={type:"childremoved",child:null};class Pe extends Gi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Pd++}),this.uuid=Hi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Pe.DEFAULT_UP.clone();const t=new G,e=new Gn,n=new _s,s=new G(1,1,1);function i(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(i),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new _e},normalMatrix:{value:new he}}),this.matrix=new _e,this.matrixWorld=new _e,this.matrixAutoUpdate=Pe.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Pe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new vl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ci.setFromAxisAngle(t,e),this.quaternion.multiply(ci),this}rotateOnWorldAxis(t,e){return ci.setFromAxisAngle(t,e),this.quaternion.premultiply(ci),this}rotateX(t){return this.rotateOnAxis(ic,t)}rotateY(t){return this.rotateOnAxis(rc,t)}rotateZ(t){return this.rotateOnAxis(oc,t)}translateOnAxis(t,e){return sc.copy(t).applyQuaternion(this.quaternion),this.position.add(sc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ic,t)}translateY(t){return this.translateOnAxis(rc,t)}translateZ(t){return this.translateOnAxis(oc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ns.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?zr.copy(t):zr.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),$i.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ns.lookAt($i,zr,this.up):ns.lookAt(zr,$i,this.up),this.quaternion.setFromRotationMatrix(ns),s&&(ns.extractRotation(s.matrixWorld),ci.setFromRotationMatrix(ns),this.quaternion.premultiply(ci.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ac),hi.child=t,this.dispatchEvent(hi),hi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Id),ko.child=t,this.dispatchEvent(ko),ko.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ns.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ns.multiply(t.parent.matrixWorld)),t.applyMatrix4(ns),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ac),hi.child=t,this.dispatchEvent(hi),hi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let i=0,a=s.length;i<a;i++)s[i].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($i,t,Rd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($i,Dd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let i=0,a=s.length;i<a;i++)s[i].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function i(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=i(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const d=l[c];i(t.shapes,d)}else i(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(i(t.materials,this.material[l]));s.material=o}else s.material=i(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(i(t.animations,l))}}if(e){const o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),d=a(t.shapes),u=a(t.skeletons),f=a(t.animations),m=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}Pe.DEFAULT_UP=new G(0,1,0);Pe.DEFAULT_MATRIX_AUTO_UPDATE=!0;Pe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const kn=new G,ss=new G,Fo=new G,is=new G,ui=new G,di=new G,lc=new G,Uo=new G,Oo=new G,Bo=new G,Go=new Ce,Ho=new Ce,Vo=new Ce;class Fn{constructor(t=new G,e=new G,n=new G){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),kn.subVectors(t,e),s.cross(kn);const i=s.lengthSq();return i>0?s.multiplyScalar(1/Math.sqrt(i)):s.set(0,0,0)}static getBarycoord(t,e,n,s,i){kn.subVectors(s,e),ss.subVectors(n,e),Fo.subVectors(t,e);const a=kn.dot(kn),o=kn.dot(ss),l=kn.dot(Fo),c=ss.dot(ss),h=ss.dot(Fo),d=a*c-o*o;if(d===0)return i.set(0,0,0),null;const u=1/d,f=(c*l-o*h)*u,m=(a*h-o*l)*u;return i.set(1-f-m,m,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,is)===null?!1:is.x>=0&&is.y>=0&&is.x+is.y<=1}static getInterpolation(t,e,n,s,i,a,o,l){return this.getBarycoord(t,e,n,s,is)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(i,is.x),l.addScaledVector(a,is.y),l.addScaledVector(o,is.z),l)}static getInterpolatedAttribute(t,e,n,s,i,a){return Go.setScalar(0),Ho.setScalar(0),Vo.setScalar(0),Go.fromBufferAttribute(t,e),Ho.fromBufferAttribute(t,n),Vo.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Go,i.x),a.addScaledVector(Ho,i.y),a.addScaledVector(Vo,i.z),a}static isFrontFacing(t,e,n,s){return kn.subVectors(n,e),ss.subVectors(t,e),kn.cross(ss).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return kn.subVectors(this.c,this.b),ss.subVectors(this.a,this.b),kn.cross(ss).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Fn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Fn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,i){return Fn.getInterpolation(t,this.a,this.b,this.c,e,n,s,i)}containsPoint(t){return Fn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Fn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,i=this.c;let a,o;ui.subVectors(s,n),di.subVectors(i,n),Uo.subVectors(t,n);const l=ui.dot(Uo),c=di.dot(Uo);if(l<=0&&c<=0)return e.copy(n);Oo.subVectors(t,s);const h=ui.dot(Oo),d=di.dot(Oo);if(h>=0&&d<=h)return e.copy(s);const u=l*d-h*c;if(u<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(n).addScaledVector(ui,a);Bo.subVectors(t,i);const f=ui.dot(Bo),m=di.dot(Bo);if(m>=0&&f<=m)return e.copy(i);const _=f*c-l*m;if(_<=0&&c>=0&&m<=0)return o=c/(c-m),e.copy(n).addScaledVector(di,o);const p=h*m-f*d;if(p<=0&&d-h>=0&&f-m>=0)return lc.subVectors(i,s),o=(d-h)/(d-h+(f-m)),e.copy(s).addScaledVector(lc,o);const g=1/(p+_+u);return a=_*g,o=u*g,e.copy(n).addScaledVector(ui,a).addScaledVector(di,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const ru={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ts={h:0,s:0,l:0},Lr={h:0,s:0,l:0};function Wo(r,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?r+(t-r)*6*e:e<1/2?t:e<2/3?r+(t-r)*6*(2/3-e):r}class ne{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=an){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ge.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=ge.workingColorSpace){return this.r=t,this.g=e,this.b=n,ge.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=ge.workingColorSpace){if(t=gd(t,1),e=Qe(e,0,1),n=Qe(n,0,1),e===0)this.r=this.g=this.b=n;else{const i=n<=.5?n*(1+e):n+e-n*e,a=2*n-i;this.r=Wo(a,i,t+1/3),this.g=Wo(a,i,t),this.b=Wo(a,i,t-1/3)}return ge.toWorkingColorSpace(this,s),this}setStyle(t,e=an){function n(i){i!==void 0&&parseFloat(i)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let i;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,e);if(i=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseInt(i[1],10))/100,Math.min(100,parseInt(i[2],10))/100,Math.min(100,parseInt(i[3],10))/100,e);break;case"hsl":case"hsla":if(i=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const i=s[1],a=i.length;if(a===3)return this.setRGB(parseInt(i.charAt(0),16)/15,parseInt(i.charAt(1),16)/15,parseInt(i.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(i,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=an){const n=ru[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=fs(t.r),this.g=fs(t.g),this.b=fs(t.b),this}copyLinearToSRGB(t){return this.r=Ti(t.r),this.g=Ti(t.g),this.b=Ti(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=an){return ge.fromWorkingColorSpace(sn.copy(this),t),Math.round(Qe(sn.r*255,0,255))*65536+Math.round(Qe(sn.g*255,0,255))*256+Math.round(Qe(sn.b*255,0,255))}getHexString(t=an){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ge.workingColorSpace){ge.fromWorkingColorSpace(sn.copy(this),e);const n=sn.r,s=sn.g,i=sn.b,a=Math.max(n,s,i),o=Math.min(n,s,i);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case n:l=(s-i)/d+(s<i?6:0);break;case s:l=(i-n)/d+2;break;case i:l=(n-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ge.workingColorSpace){return ge.fromWorkingColorSpace(sn.copy(this),e),t.r=sn.r,t.g=sn.g,t.b=sn.b,t}getStyle(t=an){ge.fromWorkingColorSpace(sn.copy(this),t);const e=sn.r,n=sn.g,s=sn.b;return t!==an?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Ts),this.setHSL(Ts.h+t,Ts.s+e,Ts.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ts),t.getHSL(Lr);const n=Ao(Ts.h,Lr.h,e),s=Ao(Ts.s,Lr.s,e),i=Ao(Ts.l,Lr.l,e);return this.setHSL(n,s,i),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,i=t.elements;return this.r=i[0]*e+i[3]*n+i[6]*s,this.g=i[1]*e+i[4]*n+i[7]*s,this.b=i[2]*e+i[5]*n+i[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const sn=new ne;ne.NAMES=ru;let zd=0;class ei extends Gi{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:zd++}),this.uuid=Hi(),this.name="",this.blending=Ys,this.side=ms,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=pa,this.blendDst=ma,this.blendEquation=Xs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ne(0,0,0),this.blendAlpha=0,this.depthFunc=Di,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Xl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=si,this.stencilZFail=si,this.stencilZPass=si,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ys&&(n.blending=this.blending),this.side!==ms&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==pa&&(n.blendSrc=this.blendSrc),this.blendDst!==ma&&(n.blendDst=this.blendDst),this.blendEquation!==Xs&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Di&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Xl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==si&&(n.stencilFail=this.stencilFail),this.stencilZFail!==si&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==si&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(i){const a=[];for(const o in i){const l=i[o];delete l.metadata,a.push(l)}return a}if(e){const i=s(t.textures),a=s(t.images);i.length>0&&(n.textures=i),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let i=0;i!==s;++i)n[i]=e[i].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Ds extends ei{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new ne(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gn,this.combine=Uh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const He=new G,Nr=new xt;class Ae{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Kl,this.updateRanges=[],this.gpuType=Zn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,i=this.itemSize;s<i;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Nr.fromBufferAttribute(this,e),Nr.applyMatrix3(t),this.setXY(e,Nr.x,Nr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.applyMatrix3(t),this.setXYZ(e,He.x,He.y,He.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.applyMatrix4(t),this.setXYZ(e,He.x,He.y,He.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.applyNormalMatrix(t),this.setXYZ(e,He.x,He.y,He.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.transformDirection(t),this.setXYZ(e,He.x,He.y,He.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=qi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=vn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=qi(e,this.array)),e}setX(t,e){return this.normalized&&(e=vn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=qi(e,this.array)),e}setY(t,e){return this.normalized&&(e=vn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=qi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=vn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=qi(e,this.array)),e}setW(t,e){return this.normalized&&(e=vn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=vn(e,this.array),n=vn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=vn(e,this.array),n=vn(n,this.array),s=vn(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,i){return t*=this.itemSize,this.normalized&&(e=vn(e,this.array),n=vn(n,this.array),s=vn(s,this.array),i=vn(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=i,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Kl&&(t.usage=this.usage),t}}class ou extends Ae{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class au extends Ae{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class oe extends Ae{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Ld=0;const Pn=new _e,Xo=new Pe,fi=new G,Sn=new vs,ji=new vs,Ze=new G;class Re extends Gi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ld++}),this.uuid=Hi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(nu(t)?au:ou)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const i=new he().getNormalMatrix(t);n.applyNormalMatrix(i),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Pn.makeRotationFromQuaternion(t),this.applyMatrix4(Pn),this}rotateX(t){return Pn.makeRotationX(t),this.applyMatrix4(Pn),this}rotateY(t){return Pn.makeRotationY(t),this.applyMatrix4(Pn),this}rotateZ(t){return Pn.makeRotationZ(t),this.applyMatrix4(Pn),this}translate(t,e,n){return Pn.makeTranslation(t,e,n),this.applyMatrix4(Pn),this}scale(t,e,n){return Pn.makeScale(t,e,n),this.applyMatrix4(Pn),this}lookAt(t){return Xo.lookAt(t),Xo.updateMatrix(),this.applyMatrix4(Xo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(fi).negate(),this.translate(fi.x,fi.y,fi.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,i=t.length;s<i;s++){const a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new oe(n,3))}else{for(let n=0,s=e.count;n<s;n++){const i=t[n];e.setXYZ(n,i.x,i.y,i.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new vs);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const i=e[n];Sn.setFromBufferAttribute(i),this.morphTargetsRelative?(Ze.addVectors(this.boundingBox.min,Sn.min),this.boundingBox.expandByPoint(Ze),Ze.addVectors(this.boundingBox.max,Sn.max),this.boundingBox.expandByPoint(Ze)):(this.boundingBox.expandByPoint(Sn.min),this.boundingBox.expandByPoint(Sn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ti);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(t){const n=this.boundingSphere.center;if(Sn.setFromBufferAttribute(t),e)for(let i=0,a=e.length;i<a;i++){const o=e[i];ji.setFromBufferAttribute(o),this.morphTargetsRelative?(Ze.addVectors(Sn.min,ji.min),Sn.expandByPoint(Ze),Ze.addVectors(Sn.max,ji.max),Sn.expandByPoint(Ze)):(Sn.expandByPoint(ji.min),Sn.expandByPoint(ji.max))}Sn.getCenter(n);let s=0;for(let i=0,a=t.count;i<a;i++)Ze.fromBufferAttribute(t,i),s=Math.max(s,n.distanceToSquared(Ze));if(e)for(let i=0,a=e.length;i<a;i++){const o=e[i],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Ze.fromBufferAttribute(o,c),l&&(fi.fromBufferAttribute(t,c),Ze.add(fi)),s=Math.max(s,n.distanceToSquared(Ze))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,i=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ae(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let A=0;A<n.count;A++)o[A]=new G,l[A]=new G;const c=new G,h=new G,d=new G,u=new xt,f=new xt,m=new xt,_=new G,p=new G;function g(A,S,w){c.fromBufferAttribute(n,A),h.fromBufferAttribute(n,S),d.fromBufferAttribute(n,w),u.fromBufferAttribute(i,A),f.fromBufferAttribute(i,S),m.fromBufferAttribute(i,w),h.sub(c),d.sub(c),f.sub(u),m.sub(u);const C=1/(f.x*m.y-m.x*f.y);isFinite(C)&&(_.copy(h).multiplyScalar(m.y).addScaledVector(d,-f.y).multiplyScalar(C),p.copy(d).multiplyScalar(f.x).addScaledVector(h,-m.x).multiplyScalar(C),o[A].add(_),o[S].add(_),o[w].add(_),l[A].add(p),l[S].add(p),l[w].add(p))}let x=this.groups;x.length===0&&(x=[{start:0,count:t.count}]);for(let A=0,S=x.length;A<S;++A){const w=x[A],C=w.start,U=w.count;for(let N=C,L=C+U;N<L;N+=3)g(t.getX(N+0),t.getX(N+1),t.getX(N+2))}const y=new G,v=new G,T=new G,b=new G;function E(A){T.fromBufferAttribute(s,A),b.copy(T);const S=o[A];y.copy(S),y.sub(T.multiplyScalar(T.dot(S))).normalize(),v.crossVectors(b,S);const C=v.dot(l[A])<0?-1:1;a.setXYZW(A,y.x,y.y,y.z,C)}for(let A=0,S=x.length;A<S;++A){const w=x[A],C=w.start,U=w.count;for(let N=C,L=C+U;N<L;N+=3)E(t.getX(N+0)),E(t.getX(N+1)),E(t.getX(N+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ae(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);const s=new G,i=new G,a=new G,o=new G,l=new G,c=new G,h=new G,d=new G;if(t)for(let u=0,f=t.count;u<f;u+=3){const m=t.getX(u+0),_=t.getX(u+1),p=t.getX(u+2);s.fromBufferAttribute(e,m),i.fromBufferAttribute(e,_),a.fromBufferAttribute(e,p),h.subVectors(a,i),d.subVectors(s,i),h.cross(d),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,p),o.add(h),l.add(h),c.add(h),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let u=0,f=e.count;u<f;u+=3)s.fromBufferAttribute(e,u+0),i.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,i),d.subVectors(s,i),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ze.fromBufferAttribute(t,e),Ze.normalize(),t.setXYZ(e,Ze.x,Ze.y,Ze.z)}toNonIndexed(){function t(o,l){const c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h);let f=0,m=0;for(let _=0,p=l.length;_<p;_++){o.isInterleavedBufferAttribute?f=l[_]*o.data.stride+o.offset:f=l[_]*h;for(let g=0;g<h;g++)u[m++]=c[f++]}return new Ae(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Re,n=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=t(l,n);e.setAttribute(o,c)}const i=this.morphAttributes;for(const o in i){const l=[],c=i[o];for(let h=0,d=c.length;h<d;h++){const u=c[h],f=t(u,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let i=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){const f=c[d];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,i=!0)}i&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const s=t.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(e))}const i=t.morphAttributes;for(const c in i){const h=[],d=i[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let c=0,h=a.length;c<h;c++){const d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const cc=new _e,Ns=new yo,kr=new ti,hc=new G,Fr=new G,Ur=new G,Or=new G,Ko=new G,Br=new G,uc=new G,Gr=new G;class pt extends Pe{constructor(t=new Re,e=new Ds){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,a=s.length;i<a;i++){const o=s[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=i}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const o=this.morphTargetInfluences;if(i&&o){Br.set(0,0,0);for(let l=0,c=i.length;l<c;l++){const h=o[l],d=i[l];h!==0&&(Ko.fromBufferAttribute(d,t),a?Br.addScaledVector(Ko,h):Br.addScaledVector(Ko.sub(e),h))}e.add(Br)}return e}raycast(t,e){const n=this.geometry,s=this.material,i=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),kr.copy(n.boundingSphere),kr.applyMatrix4(i),Ns.copy(t.ray).recast(t.near),!(kr.containsPoint(Ns.origin)===!1&&(Ns.intersectSphere(kr,hc)===null||Ns.origin.distanceToSquared(hc)>(t.far-t.near)**2))&&(cc.copy(i).invert(),Ns.copy(t.ray).applyMatrix4(cc),!(n.boundingBox!==null&&Ns.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ns)))}_computeIntersections(t,e,n){let s;const i=this.geometry,a=this.material,o=i.index,l=i.attributes.position,c=i.attributes.uv,h=i.attributes.uv1,d=i.attributes.normal,u=i.groups,f=i.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,_=u.length;m<_;m++){const p=u[m],g=a[p.materialIndex],x=Math.max(p.start,f.start),y=Math.min(o.count,Math.min(p.start+p.count,f.start+f.count));for(let v=x,T=y;v<T;v+=3){const b=o.getX(v),E=o.getX(v+1),A=o.getX(v+2);s=Hr(this,g,t,n,c,h,d,b,E,A),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{const m=Math.max(0,f.start),_=Math.min(o.count,f.start+f.count);for(let p=m,g=_;p<g;p+=3){const x=o.getX(p),y=o.getX(p+1),v=o.getX(p+2);s=Hr(this,a,t,n,c,h,d,x,y,v),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,_=u.length;m<_;m++){const p=u[m],g=a[p.materialIndex],x=Math.max(p.start,f.start),y=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let v=x,T=y;v<T;v+=3){const b=v,E=v+1,A=v+2;s=Hr(this,g,t,n,c,h,d,b,E,A),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{const m=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let p=m,g=_;p<g;p+=3){const x=p,y=p+1,v=p+2;s=Hr(this,a,t,n,c,h,d,x,y,v),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}}function Nd(r,t,e,n,s,i,a,o){let l;if(t.side===cn?l=n.intersectTriangle(a,i,s,!0,o):l=n.intersectTriangle(s,i,a,t.side===ms,o),l===null)return null;Gr.copy(o),Gr.applyMatrix4(r.matrixWorld);const c=e.ray.origin.distanceTo(Gr);return c<e.near||c>e.far?null:{distance:c,point:Gr.clone(),object:r}}function Hr(r,t,e,n,s,i,a,o,l,c){r.getVertexPosition(o,Fr),r.getVertexPosition(l,Ur),r.getVertexPosition(c,Or);const h=Nd(r,t,e,n,Fr,Ur,Or,uc);if(h){const d=new G;Fn.getBarycoord(uc,Fr,Ur,Or,d),s&&(h.uv=Fn.getInterpolatedAttribute(s,o,l,c,d,new xt)),i&&(h.uv1=Fn.getInterpolatedAttribute(i,o,l,c,d,new xt)),a&&(h.normal=Fn.getInterpolatedAttribute(a,o,l,c,d,new G),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const u={a:o,b:l,c,normal:new G,materialIndex:0};Fn.getNormal(Fr,Ur,Or,u.normal),h.face=u,h.barycoord=d}return h}class nt extends Re{constructor(t=1,e=1,n=1,s=1,i=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:i,depthSegments:a};const o=this;s=Math.floor(s),i=Math.floor(i),a=Math.floor(a);const l=[],c=[],h=[],d=[];let u=0,f=0;m("z","y","x",-1,-1,n,e,t,a,i,0),m("z","y","x",1,-1,n,e,-t,a,i,1),m("x","z","y",1,1,t,n,e,s,a,2),m("x","z","y",1,-1,t,n,-e,s,a,3),m("x","y","z",1,-1,t,e,n,s,i,4),m("x","y","z",-1,-1,t,e,-n,s,i,5),this.setIndex(l),this.setAttribute("position",new oe(c,3)),this.setAttribute("normal",new oe(h,3)),this.setAttribute("uv",new oe(d,2));function m(_,p,g,x,y,v,T,b,E,A,S){const w=v/E,C=T/A,U=v/2,N=T/2,L=b/2,X=E+1,O=A+1;let q=0,k=0;const H=new G;for(let K=0;K<O;K++){const W=K*C-N;for(let j=0;j<X;j++){const tt=j*w-U;H[_]=tt*x,H[p]=W*y,H[g]=L,c.push(H.x,H.y,H.z),H[_]=0,H[p]=0,H[g]=b>0?1:-1,h.push(H.x,H.y,H.z),d.push(j/E),d.push(1-K/A),q+=1}}for(let K=0;K<A;K++)for(let W=0;W<E;W++){const j=u+W+X*K,tt=u+W+X*(K+1),Y=u+(W+1)+X*(K+1),ot=u+(W+1)+X*K;l.push(j,tt,ot),l.push(tt,Y,ot),k+=6}o.addGroup(f,k,S),f+=k,u+=q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new nt(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function ki(r){const t={};for(const e in r){t[e]={};for(const n in r[e]){const s=r[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function fn(r){const t={};for(let e=0;e<r.length;e++){const n=ki(r[e]);for(const s in n)t[s]=n[s]}return t}function kd(r){const t=[];for(let e=0;e<r.length;e++)t.push(r[e].clone());return t}function lu(r){const t=r.getRenderTarget();return t===null?r.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ge.workingColorSpace}const xr={clone:ki,merge:fn};var Fd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ud=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Se extends ei{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Fd,this.fragmentShader=Ud,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ki(t.uniforms),this.uniformsGroups=kd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class cu extends Pe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new _e,this.projectionMatrix=new _e,this.projectionMatrixInverse=new _e,this.coordinateSystem=hs}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Es=new G,dc=new xt,fc=new xt;class En extends cu{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Ja*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Eo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ja*2*Math.atan(Math.tan(Eo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Es.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Es.x,Es.y).multiplyScalar(-t/Es.z),Es.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Es.x,Es.y).multiplyScalar(-t/Es.z)}getViewSize(t,e){return this.getViewBounds(t,dc,fc),e.subVectors(fc,dc)}setViewOffset(t,e,n,s,i,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Eo*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,i=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;i+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(i+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const pi=-90,mi=1;class Od extends Pe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new En(pi,mi,t,e);s.layers=this.layers,this.add(s);const i=new En(pi,mi,t,e);i.layers=this.layers,this.add(i);const a=new En(pi,mi,t,e);a.layers=this.layers,this.add(a);const o=new En(pi,mi,t,e);o.layers=this.layers,this.add(o);const l=new En(pi,mi,t,e);l.layers=this.layers,this.add(l);const c=new En(pi,mi,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,i,a,o,l]=e;for(const c of e)this.remove(c);if(t===hs)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===mo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[i,a,o,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,i),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class hu extends en{constructor(t,e,n,s,i,a,o,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Ii,super(t,e,n,s,i,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Bd extends Bn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new hu(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Un}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new nt(5,5,5),i=new Se({name:"CubemapFromEquirect",uniforms:ki(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:cn,blending:us});i.uniforms.tEquirect.value=e;const a=new pt(s,i),o=e.minFilter;return e.minFilter===Rs&&(e.minFilter=Un),new Od(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,s){const i=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(i)}}const qo=new G,Gd=new G,Hd=new he;class Gs{constructor(t=new G(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=qo.subVectors(n,e).cross(Gd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(qo),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const i=-(t.start.dot(this.normal)+this.constant)/s;return i<0||i>1?null:e.copy(t.start).addScaledVector(n,i)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Hd.getNormalMatrix(t),s=this.coplanarPoint(qo).applyMatrix4(t),i=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(i),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ks=new ti,Vr=new G;class xl{constructor(t=new Gs,e=new Gs,n=new Gs,s=new Gs,i=new Gs,a=new Gs){this.planes=[t,e,n,s,i,a]}set(t,e,n,s,i,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(i),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=hs){const n=this.planes,s=t.elements,i=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],d=s[6],u=s[7],f=s[8],m=s[9],_=s[10],p=s[11],g=s[12],x=s[13],y=s[14],v=s[15];if(n[0].setComponents(l-i,u-c,p-f,v-g).normalize(),n[1].setComponents(l+i,u+c,p+f,v+g).normalize(),n[2].setComponents(l+a,u+h,p+m,v+x).normalize(),n[3].setComponents(l-a,u-h,p-m,v-x).normalize(),n[4].setComponents(l-o,u-d,p-_,v-y).normalize(),e===hs)n[5].setComponents(l+o,u+d,p+_,v+y).normalize();else if(e===mo)n[5].setComponents(o,d,_,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ks.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ks.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ks)}intersectsSprite(t){return ks.center.set(0,0,0),ks.radius=.7071067811865476,ks.applyMatrix4(t.matrixWorld),this.intersectsSphere(ks)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let i=0;i<6;i++)if(e[i].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(Vr.x=s.normal.x>0?t.max.x:t.min.x,Vr.y=s.normal.y>0?t.max.y:t.min.y,Vr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Vr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function uu(){let r=null,t=!1,e=null,n=null;function s(i,a){e(i,a),n=r.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=r.requestAnimationFrame(s),t=!0)},stop:function(){r.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(i){e=i},setContext:function(i){r=i}}}function Vd(r){const t=new WeakMap;function e(o,l){const c=o.array,h=o.usage,d=c.byteLength,u=r.createBuffer();r.bindBuffer(l,u),r.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=r.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=r.HALF_FLOAT:f=r.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=r.SHORT;else if(c instanceof Uint32Array)f=r.UNSIGNED_INT;else if(c instanceof Int32Array)f=r.INT;else if(c instanceof Int8Array)f=r.BYTE;else if(c instanceof Uint8Array)f=r.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,l,c){const h=l.array,d=l.updateRanges;if(r.bindBuffer(c,o),d.length===0)r.bufferSubData(c,0,h);else{d.sort((f,m)=>f.start-m.start);let u=0;for(let f=1;f<d.length;f++){const m=d[u],_=d[f];_.start<=m.start+m.count+1?m.count=Math.max(m.count,_.start+_.count-m.start):(++u,d[u]=_)}d.length=u+1;for(let f=0,m=d.length;f<m;f++){const _=d[f];r.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function i(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(r.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:i,update:a}}class jn extends Re{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const i=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,d=t/o,u=e/l,f=[],m=[],_=[],p=[];for(let g=0;g<h;g++){const x=g*u-a;for(let y=0;y<c;y++){const v=y*d-i;m.push(v,-x,0),_.push(0,0,1),p.push(y/o),p.push(1-g/l)}}for(let g=0;g<l;g++)for(let x=0;x<o;x++){const y=x+c*g,v=x+c*(g+1),T=x+1+c*(g+1),b=x+1+c*g;f.push(y,v,b),f.push(v,T,b)}this.setIndex(f),this.setAttribute("position",new oe(m,3)),this.setAttribute("normal",new oe(_,3)),this.setAttribute("uv",new oe(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new jn(t.width,t.height,t.widthSegments,t.heightSegments)}}var Wd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Xd=`#ifdef USE_ALPHAHASH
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
#endif`,Kd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,qd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Yd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Zd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,$d=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,jd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Jd=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Qd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,tf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ef=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,nf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,sf=`#ifdef USE_IRIDESCENCE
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
#endif`,rf=`#ifdef USE_BUMPMAP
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
#endif`,of=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,af=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,lf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,cf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,hf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,uf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,df=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,ff=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,pf=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,mf=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,gf=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,_f=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,vf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,xf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,yf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Mf="gl_FragColor = linearToOutputTexel( gl_FragColor );",bf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,wf=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Sf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Tf=`#ifdef USE_ENVMAP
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
#endif`,Ef=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Af=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Cf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Pf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Rf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Df=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,If=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,zf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Lf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Nf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,kf=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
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
#endif`,Ff=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Uf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Of=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Bf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Gf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Hf=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,Vf=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Wf=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Xf=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Kf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,qf=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Yf=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Zf=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$f=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,jf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Jf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Qf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,t0=`#if defined( USE_POINTS_UV )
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
#endif`,e0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,n0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,s0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,i0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,r0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,o0=`#ifdef USE_MORPHTARGETS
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
#endif`,a0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,l0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,c0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,h0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,u0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,d0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,f0=`#ifdef USE_NORMALMAP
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
#endif`,p0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,m0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,g0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,_0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,v0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,x0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,y0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,M0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,b0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,w0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,S0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,T0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,E0=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,A0=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,C0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,P0=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,R0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,D0=`#ifdef USE_SKINNING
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
#endif`,I0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,z0=`#ifdef USE_SKINNING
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
#endif`,L0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,N0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,k0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,F0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,U0=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,O0=`#ifdef USE_TRANSMISSION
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
#endif`,B0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,G0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,H0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,V0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const W0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,X0=`uniform sampler2D t2D;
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
}`,K0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,q0=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Y0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Z0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$0=`#include <common>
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
}`,j0=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,J0=`#define DISTANCE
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
}`,Q0=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,tp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ep=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,np=`uniform float scale;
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
}`,sp=`uniform vec3 diffuse;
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
}`,ip=`#include <common>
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
}`,rp=`uniform vec3 diffuse;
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
}`,op=`#define LAMBERT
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
}`,ap=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,lp=`#define MATCAP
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
}`,cp=`#define MATCAP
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
}`,hp=`#define NORMAL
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
}`,up=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,dp=`#define PHONG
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
}`,fp=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,pp=`#define STANDARD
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
}`,mp=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,gp=`#define TOON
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
}`,_p=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,vp=`uniform float size;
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
}`,xp=`uniform vec3 diffuse;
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
}`,yp=`#include <common>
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
}`,Mp=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,bp=`uniform float rotation;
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
}`,wp=`uniform vec3 diffuse;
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
}`,de={alphahash_fragment:Wd,alphahash_pars_fragment:Xd,alphamap_fragment:Kd,alphamap_pars_fragment:qd,alphatest_fragment:Yd,alphatest_pars_fragment:Zd,aomap_fragment:$d,aomap_pars_fragment:jd,batching_pars_vertex:Jd,batching_vertex:Qd,begin_vertex:tf,beginnormal_vertex:ef,bsdfs:nf,iridescence_fragment:sf,bumpmap_pars_fragment:rf,clipping_planes_fragment:of,clipping_planes_pars_fragment:af,clipping_planes_pars_vertex:lf,clipping_planes_vertex:cf,color_fragment:hf,color_pars_fragment:uf,color_pars_vertex:df,color_vertex:ff,common:pf,cube_uv_reflection_fragment:mf,defaultnormal_vertex:gf,displacementmap_pars_vertex:_f,displacementmap_vertex:vf,emissivemap_fragment:xf,emissivemap_pars_fragment:yf,colorspace_fragment:Mf,colorspace_pars_fragment:bf,envmap_fragment:wf,envmap_common_pars_fragment:Sf,envmap_pars_fragment:Tf,envmap_pars_vertex:Ef,envmap_physical_pars_fragment:Ff,envmap_vertex:Af,fog_vertex:Cf,fog_pars_vertex:Pf,fog_fragment:Rf,fog_pars_fragment:Df,gradientmap_pars_fragment:If,lightmap_pars_fragment:zf,lights_lambert_fragment:Lf,lights_lambert_pars_fragment:Nf,lights_pars_begin:kf,lights_toon_fragment:Uf,lights_toon_pars_fragment:Of,lights_phong_fragment:Bf,lights_phong_pars_fragment:Gf,lights_physical_fragment:Hf,lights_physical_pars_fragment:Vf,lights_fragment_begin:Wf,lights_fragment_maps:Xf,lights_fragment_end:Kf,logdepthbuf_fragment:qf,logdepthbuf_pars_fragment:Yf,logdepthbuf_pars_vertex:Zf,logdepthbuf_vertex:$f,map_fragment:jf,map_pars_fragment:Jf,map_particle_fragment:Qf,map_particle_pars_fragment:t0,metalnessmap_fragment:e0,metalnessmap_pars_fragment:n0,morphinstance_vertex:s0,morphcolor_vertex:i0,morphnormal_vertex:r0,morphtarget_pars_vertex:o0,morphtarget_vertex:a0,normal_fragment_begin:l0,normal_fragment_maps:c0,normal_pars_fragment:h0,normal_pars_vertex:u0,normal_vertex:d0,normalmap_pars_fragment:f0,clearcoat_normal_fragment_begin:p0,clearcoat_normal_fragment_maps:m0,clearcoat_pars_fragment:g0,iridescence_pars_fragment:_0,opaque_fragment:v0,packing:x0,premultiplied_alpha_fragment:y0,project_vertex:M0,dithering_fragment:b0,dithering_pars_fragment:w0,roughnessmap_fragment:S0,roughnessmap_pars_fragment:T0,shadowmap_pars_fragment:E0,shadowmap_pars_vertex:A0,shadowmap_vertex:C0,shadowmask_pars_fragment:P0,skinbase_vertex:R0,skinning_pars_vertex:D0,skinning_vertex:I0,skinnormal_vertex:z0,specularmap_fragment:L0,specularmap_pars_fragment:N0,tonemapping_fragment:k0,tonemapping_pars_fragment:F0,transmission_fragment:U0,transmission_pars_fragment:O0,uv_pars_fragment:B0,uv_pars_vertex:G0,uv_vertex:H0,worldpos_vertex:V0,background_vert:W0,background_frag:X0,backgroundCube_vert:K0,backgroundCube_frag:q0,cube_vert:Y0,cube_frag:Z0,depth_vert:$0,depth_frag:j0,distanceRGBA_vert:J0,distanceRGBA_frag:Q0,equirect_vert:tp,equirect_frag:ep,linedashed_vert:np,linedashed_frag:sp,meshbasic_vert:ip,meshbasic_frag:rp,meshlambert_vert:op,meshlambert_frag:ap,meshmatcap_vert:lp,meshmatcap_frag:cp,meshnormal_vert:hp,meshnormal_frag:up,meshphong_vert:dp,meshphong_frag:fp,meshphysical_vert:pp,meshphysical_frag:mp,meshtoon_vert:gp,meshtoon_frag:_p,points_vert:vp,points_frag:xp,shadow_vert:yp,shadow_frag:Mp,sprite_vert:bp,sprite_frag:wp},Yt={common:{diffuse:{value:new ne(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new he},alphaMap:{value:null},alphaMapTransform:{value:new he},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new he}},envmap:{envMap:{value:null},envMapRotation:{value:new he},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new he}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new he}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new he},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new he},normalScale:{value:new xt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new he},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new he}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new he}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new he}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ne(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ne(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new he},alphaTest:{value:0},uvTransform:{value:new he}},sprite:{diffuse:{value:new ne(16777215)},opacity:{value:1},center:{value:new xt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new he},alphaMap:{value:null},alphaMapTransform:{value:new he},alphaTest:{value:0}}},Yn={basic:{uniforms:fn([Yt.common,Yt.specularmap,Yt.envmap,Yt.aomap,Yt.lightmap,Yt.fog]),vertexShader:de.meshbasic_vert,fragmentShader:de.meshbasic_frag},lambert:{uniforms:fn([Yt.common,Yt.specularmap,Yt.envmap,Yt.aomap,Yt.lightmap,Yt.emissivemap,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,Yt.fog,Yt.lights,{emissive:{value:new ne(0)}}]),vertexShader:de.meshlambert_vert,fragmentShader:de.meshlambert_frag},phong:{uniforms:fn([Yt.common,Yt.specularmap,Yt.envmap,Yt.aomap,Yt.lightmap,Yt.emissivemap,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,Yt.fog,Yt.lights,{emissive:{value:new ne(0)},specular:{value:new ne(1118481)},shininess:{value:30}}]),vertexShader:de.meshphong_vert,fragmentShader:de.meshphong_frag},standard:{uniforms:fn([Yt.common,Yt.envmap,Yt.aomap,Yt.lightmap,Yt.emissivemap,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,Yt.roughnessmap,Yt.metalnessmap,Yt.fog,Yt.lights,{emissive:{value:new ne(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:de.meshphysical_vert,fragmentShader:de.meshphysical_frag},toon:{uniforms:fn([Yt.common,Yt.aomap,Yt.lightmap,Yt.emissivemap,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,Yt.gradientmap,Yt.fog,Yt.lights,{emissive:{value:new ne(0)}}]),vertexShader:de.meshtoon_vert,fragmentShader:de.meshtoon_frag},matcap:{uniforms:fn([Yt.common,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,Yt.fog,{matcap:{value:null}}]),vertexShader:de.meshmatcap_vert,fragmentShader:de.meshmatcap_frag},points:{uniforms:fn([Yt.points,Yt.fog]),vertexShader:de.points_vert,fragmentShader:de.points_frag},dashed:{uniforms:fn([Yt.common,Yt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:de.linedashed_vert,fragmentShader:de.linedashed_frag},depth:{uniforms:fn([Yt.common,Yt.displacementmap]),vertexShader:de.depth_vert,fragmentShader:de.depth_frag},normal:{uniforms:fn([Yt.common,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,{opacity:{value:1}}]),vertexShader:de.meshnormal_vert,fragmentShader:de.meshnormal_frag},sprite:{uniforms:fn([Yt.sprite,Yt.fog]),vertexShader:de.sprite_vert,fragmentShader:de.sprite_frag},background:{uniforms:{uvTransform:{value:new he},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:de.background_vert,fragmentShader:de.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new he}},vertexShader:de.backgroundCube_vert,fragmentShader:de.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:de.cube_vert,fragmentShader:de.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:de.equirect_vert,fragmentShader:de.equirect_frag},distanceRGBA:{uniforms:fn([Yt.common,Yt.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:de.distanceRGBA_vert,fragmentShader:de.distanceRGBA_frag},shadow:{uniforms:fn([Yt.lights,Yt.fog,{color:{value:new ne(0)},opacity:{value:1}}]),vertexShader:de.shadow_vert,fragmentShader:de.shadow_frag}};Yn.physical={uniforms:fn([Yn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new he},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new he},clearcoatNormalScale:{value:new xt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new he},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new he},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new he},sheen:{value:0},sheenColor:{value:new ne(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new he},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new he},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new he},transmissionSamplerSize:{value:new xt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new he},attenuationDistance:{value:0},attenuationColor:{value:new ne(0)},specularColor:{value:new ne(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new he},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new he},anisotropyVector:{value:new xt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new he}}]),vertexShader:de.meshphysical_vert,fragmentShader:de.meshphysical_frag};const Wr={r:0,b:0,g:0},Fs=new Gn,Sp=new _e;function Tp(r,t,e,n,s,i,a){const o=new ne(0);let l=i===!0?0:1,c,h,d=null,u=0,f=null;function m(x){let y=x.isScene===!0?x.background:null;return y&&y.isTexture&&(y=(x.backgroundBlurriness>0?e:t).get(y)),y}function _(x){let y=!1;const v=m(x);v===null?g(o,l):v&&v.isColor&&(g(v,1),y=!0);const T=r.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,a):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(r.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function p(x,y){const v=m(y);v&&(v.isCubeTexture||v.mapping===vo)?(h===void 0&&(h=new pt(new nt(1,1,1),new Se({name:"BackgroundCubeMaterial",uniforms:ki(Yn.backgroundCube.uniforms),vertexShader:Yn.backgroundCube.vertexShader,fragmentShader:Yn.backgroundCube.fragmentShader,side:cn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(T,b,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Fs.copy(y.backgroundRotation),Fs.x*=-1,Fs.y*=-1,Fs.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Fs.y*=-1,Fs.z*=-1),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Sp.makeRotationFromEuler(Fs)),h.material.toneMapped=ge.getTransfer(v.colorSpace)!==Ee,(d!==v||u!==v.version||f!==r.toneMapping)&&(h.material.needsUpdate=!0,d=v,u=v.version,f=r.toneMapping),h.layers.enableAll(),x.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new pt(new jn(2,2),new Se({name:"BackgroundMaterial",uniforms:ki(Yn.background.uniforms),vertexShader:Yn.background.vertexShader,fragmentShader:Yn.background.fragmentShader,side:ms,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=ge.getTransfer(v.colorSpace)!==Ee,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(d!==v||u!==v.version||f!==r.toneMapping)&&(c.material.needsUpdate=!0,d=v,u=v.version,f=r.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function g(x,y){x.getRGB(Wr,lu(r)),n.buffers.color.setClear(Wr.r,Wr.g,Wr.b,y,a)}return{getClearColor:function(){return o},setClearColor:function(x,y=1){o.set(x),l=y,g(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(x){l=x,g(o,l)},render:_,addToRenderList:p}}function Ep(r,t){const e=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},s=u(null);let i=s,a=!1;function o(w,C,U,N,L){let X=!1;const O=d(N,U,C);i!==O&&(i=O,c(i.object)),X=f(w,N,U,L),X&&m(w,N,U,L),L!==null&&t.update(L,r.ELEMENT_ARRAY_BUFFER),(X||a)&&(a=!1,v(w,C,U,N),L!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(L).buffer))}function l(){return r.createVertexArray()}function c(w){return r.bindVertexArray(w)}function h(w){return r.deleteVertexArray(w)}function d(w,C,U){const N=U.wireframe===!0;let L=n[w.id];L===void 0&&(L={},n[w.id]=L);let X=L[C.id];X===void 0&&(X={},L[C.id]=X);let O=X[N];return O===void 0&&(O=u(l()),X[N]=O),O}function u(w){const C=[],U=[],N=[];for(let L=0;L<e;L++)C[L]=0,U[L]=0,N[L]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:U,attributeDivisors:N,object:w,attributes:{},index:null}}function f(w,C,U,N){const L=i.attributes,X=C.attributes;let O=0;const q=U.getAttributes();for(const k in q)if(q[k].location>=0){const K=L[k];let W=X[k];if(W===void 0&&(k==="instanceMatrix"&&w.instanceMatrix&&(W=w.instanceMatrix),k==="instanceColor"&&w.instanceColor&&(W=w.instanceColor)),K===void 0||K.attribute!==W||W&&K.data!==W.data)return!0;O++}return i.attributesNum!==O||i.index!==N}function m(w,C,U,N){const L={},X=C.attributes;let O=0;const q=U.getAttributes();for(const k in q)if(q[k].location>=0){let K=X[k];K===void 0&&(k==="instanceMatrix"&&w.instanceMatrix&&(K=w.instanceMatrix),k==="instanceColor"&&w.instanceColor&&(K=w.instanceColor));const W={};W.attribute=K,K&&K.data&&(W.data=K.data),L[k]=W,O++}i.attributes=L,i.attributesNum=O,i.index=N}function _(){const w=i.newAttributes;for(let C=0,U=w.length;C<U;C++)w[C]=0}function p(w){g(w,0)}function g(w,C){const U=i.newAttributes,N=i.enabledAttributes,L=i.attributeDivisors;U[w]=1,N[w]===0&&(r.enableVertexAttribArray(w),N[w]=1),L[w]!==C&&(r.vertexAttribDivisor(w,C),L[w]=C)}function x(){const w=i.newAttributes,C=i.enabledAttributes;for(let U=0,N=C.length;U<N;U++)C[U]!==w[U]&&(r.disableVertexAttribArray(U),C[U]=0)}function y(w,C,U,N,L,X,O){O===!0?r.vertexAttribIPointer(w,C,U,L,X):r.vertexAttribPointer(w,C,U,N,L,X)}function v(w,C,U,N){_();const L=N.attributes,X=U.getAttributes(),O=C.defaultAttributeValues;for(const q in X){const k=X[q];if(k.location>=0){let H=L[q];if(H===void 0&&(q==="instanceMatrix"&&w.instanceMatrix&&(H=w.instanceMatrix),q==="instanceColor"&&w.instanceColor&&(H=w.instanceColor)),H!==void 0){const K=H.normalized,W=H.itemSize,j=t.get(H);if(j===void 0)continue;const tt=j.buffer,Y=j.type,ot=j.bytesPerElement,Z=Y===r.INT||Y===r.UNSIGNED_INT||H.gpuType===ul;if(H.isInterleavedBufferAttribute){const D=H.data,rt=D.stride,dt=H.offset;if(D.isInstancedInterleavedBuffer){for(let ft=0;ft<k.locationSize;ft++)g(k.location+ft,D.meshPerAttribute);w.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=D.meshPerAttribute*D.count)}else for(let ft=0;ft<k.locationSize;ft++)p(k.location+ft);r.bindBuffer(r.ARRAY_BUFFER,tt);for(let ft=0;ft<k.locationSize;ft++)y(k.location+ft,W/k.locationSize,Y,K,rt*ot,(dt+W/k.locationSize*ft)*ot,Z)}else{if(H.isInstancedBufferAttribute){for(let D=0;D<k.locationSize;D++)g(k.location+D,H.meshPerAttribute);w.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=H.meshPerAttribute*H.count)}else for(let D=0;D<k.locationSize;D++)p(k.location+D);r.bindBuffer(r.ARRAY_BUFFER,tt);for(let D=0;D<k.locationSize;D++)y(k.location+D,W/k.locationSize,Y,K,W*ot,W/k.locationSize*D*ot,Z)}}else if(O!==void 0){const K=O[q];if(K!==void 0)switch(K.length){case 2:r.vertexAttrib2fv(k.location,K);break;case 3:r.vertexAttrib3fv(k.location,K);break;case 4:r.vertexAttrib4fv(k.location,K);break;default:r.vertexAttrib1fv(k.location,K)}}}}x()}function T(){A();for(const w in n){const C=n[w];for(const U in C){const N=C[U];for(const L in N)h(N[L].object),delete N[L];delete C[U]}delete n[w]}}function b(w){if(n[w.id]===void 0)return;const C=n[w.id];for(const U in C){const N=C[U];for(const L in N)h(N[L].object),delete N[L];delete C[U]}delete n[w.id]}function E(w){for(const C in n){const U=n[C];if(U[w.id]===void 0)continue;const N=U[w.id];for(const L in N)h(N[L].object),delete N[L];delete U[w.id]}}function A(){S(),a=!0,i!==s&&(i=s,c(i.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:A,resetDefaultState:S,dispose:T,releaseStatesOfGeometry:b,releaseStatesOfProgram:E,initAttributes:_,enableAttribute:p,disableUnusedAttributes:x}}function Ap(r,t,e){let n;function s(c){n=c}function i(c,h){r.drawArrays(n,c,h),e.update(h,n,1)}function a(c,h,d){d!==0&&(r.drawArraysInstanced(n,c,h,d),e.update(h,n,d))}function o(c,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,d);let f=0;for(let m=0;m<d;m++)f+=h[m];e.update(f,n,1)}function l(c,h,d,u){if(d===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<c.length;m++)a(c[m],h[m],u[m]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,u,0,d);let m=0;for(let _=0;_<d;_++)m+=h[_]*u[_];e.update(m,n,1)}}this.setMode=s,this.render=i,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Cp(r,t,e,n){let s;function i(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const E=t.get("EXT_texture_filter_anisotropic");s=r.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(E){return!(E!==On&&n.convert(E)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(E){const A=E===ds&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(E!==gs&&n.convert(E)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==Zn&&!A)}function l(E){if(E==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const d=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),m=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=r.getParameter(r.MAX_TEXTURE_SIZE),p=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),g=r.getParameter(r.MAX_VERTEX_ATTRIBS),x=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),y=r.getParameter(r.MAX_VARYING_VECTORS),v=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),T=m>0,b=r.getParameter(r.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:i,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reverseDepthBuffer:u,maxTextures:f,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:x,maxVaryings:y,maxFragmentUniforms:v,vertexTextures:T,maxSamples:b}}function Pp(r){const t=this;let e=null,n=0,s=!1,i=!1;const a=new Gs,o=new he,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){const f=d.length!==0||u||n!==0||s;return s=u,n=d.length,f},this.beginShadows=function(){i=!0,h(null)},this.endShadows=function(){i=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){const m=d.clippingPlanes,_=d.clipIntersection,p=d.clipShadows,g=r.get(d);if(!s||m===null||m.length===0||i&&!p)i?h(null):c();else{const x=i?0:n,y=x*4;let v=g.clippingState||null;l.value=v,v=h(m,u,y,f);for(let T=0;T!==y;++T)v[T]=e[T];g.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,u,f,m){const _=d!==null?d.length:0;let p=null;if(_!==0){if(p=l.value,m!==!0||p===null){const g=f+_*4,x=u.matrixWorldInverse;o.getNormalMatrix(x),(p===null||p.length<g)&&(p=new Float32Array(g));for(let y=0,v=f;y!==_;++y,v+=4)a.copy(d[y]).applyMatrix4(x,o),a.normal.toArray(p,v),p[v+3]=a.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,p}}function Rp(r){let t=new WeakMap;function e(a,o){return o===wa?a.mapping=Ii:o===Sa&&(a.mapping=zi),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===wa||o===Sa)if(t.has(a)){const l=t.get(a).texture;return e(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new Bd(l.height);return c.fromEquirectangularTexture(r,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){const o=a.target;o.removeEventListener("dispose",s);const l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function i(){t=new WeakMap}return{get:n,dispose:i}}class yl extends cu{constructor(t=-1,e=1,n=1,s=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let i=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=c*this.view.offsetX,a=i+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const Mi=4,pc=[.125,.215,.35,.446,.526,.582],Ks=20,Yo=new yl,mc=new ne;let Zo=null,$o=0,jo=0,Jo=!1;const Hs=(1+Math.sqrt(5))/2,gi=1/Hs,gc=[new G(-Hs,gi,0),new G(Hs,gi,0),new G(-gi,0,Hs),new G(gi,0,Hs),new G(0,Hs,-gi),new G(0,Hs,gi),new G(-1,1,-1),new G(1,1,-1),new G(-1,1,1),new G(1,1,1)];class Qa{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Zo=this._renderer.getRenderTarget(),$o=this._renderer.getActiveCubeFace(),jo=this._renderer.getActiveMipmapLevel(),Jo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const i=this._allocateTargets();return i.depthBuffer=!0,this._sceneToCubeUV(t,n,s,i),e>0&&this._blur(i,0,0,e),this._applyPMREM(i),this._cleanup(i),i}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=xc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=vc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Zo,$o,jo),this._renderer.xr.enabled=Jo,t.scissorTest=!1,Xr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ii||t.mapping===zi?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Zo=this._renderer.getRenderTarget(),$o=this._renderer.getActiveCubeFace(),jo=this._renderer.getActiveMipmapLevel(),Jo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Un,minFilter:Un,generateMipmaps:!1,type:ds,format:On,colorSpace:Bi,depthBuffer:!1},s=_c(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=_c(t,e,n);const{_lodMax:i}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Dp(i)),this._blurMaterial=Ip(i,t,e)}return s}_compileMaterial(t){const e=new pt(this._lodPlanes[0],t);this._renderer.compile(e,Yo)}_sceneToCubeUV(t,e,n,s){const o=new En(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,u=h.toneMapping;h.getClearColor(mc),h.toneMapping=Is,h.autoClear=!1;const f=new Ds({name:"PMREM.Background",side:cn,depthWrite:!1,depthTest:!1}),m=new pt(new nt,f);let _=!1;const p=t.background;p?p.isColor&&(f.color.copy(p),t.background=null,_=!0):(f.color.copy(mc),_=!0);for(let g=0;g<6;g++){const x=g%3;x===0?(o.up.set(0,l[g],0),o.lookAt(c[g],0,0)):x===1?(o.up.set(0,0,l[g]),o.lookAt(0,c[g],0)):(o.up.set(0,l[g],0),o.lookAt(0,0,c[g]));const y=this._cubeSize;Xr(s,x*y,g>2?y:0,y,y),h.setRenderTarget(s),_&&h.render(m,o),h.render(t,o)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=u,h.autoClear=d,t.background=p}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===Ii||t.mapping===zi;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=xc()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=vc());const i=s?this._cubemapMaterial:this._equirectMaterial,a=new pt(this._lodPlanes[0],i),o=i.uniforms;o.envMap.value=t;const l=this._cubeSize;Xr(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,Yo)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let i=1;i<s;i++){const a=Math.sqrt(this._sigmas[i]*this._sigmas[i]-this._sigmas[i-1]*this._sigmas[i-1]),o=gc[(s-i-1)%gc.length];this._blur(t,i-1,i,a,o)}e.autoClear=n}_blur(t,e,n,s,i){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",i),this._halfBlur(a,t,n,n,s,"longitudinal",i)}_halfBlur(t,e,n,s,i,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,d=new pt(this._lodPlanes[s],c),u=c.uniforms,f=this._sizeLods[n]-1,m=isFinite(i)?Math.PI/(2*f):2*Math.PI/(2*Ks-1),_=i/m,p=isFinite(i)?1+Math.floor(h*_):Ks;p>Ks&&console.warn(`sigmaRadians, ${i}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Ks}`);const g=[];let x=0;for(let E=0;E<Ks;++E){const A=E/_,S=Math.exp(-A*A/2);g.push(S),E===0?x+=S:E<p&&(x+=2*S)}for(let E=0;E<g.length;E++)g[E]=g[E]/x;u.envMap.value=t.texture,u.samples.value=p,u.weights.value=g,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);const{_lodMax:y}=this;u.dTheta.value=m,u.mipInt.value=y-n;const v=this._sizeLods[s],T=3*v*(s>y-Mi?s-y+Mi:0),b=4*(this._cubeSize-v);Xr(e,T,b,3*v,2*v),l.setRenderTarget(e),l.render(d,Yo)}}function Dp(r){const t=[],e=[],n=[];let s=r;const i=r-Mi+1+pc.length;for(let a=0;a<i;a++){const o=Math.pow(2,s);e.push(o);let l=1/o;a>r-Mi?l=pc[a-r+Mi-1]:a===0&&(l=0),n.push(l);const c=1/(o-2),h=-c,d=1+c,u=[h,h,d,h,d,d,h,h,d,d,h,d],f=6,m=6,_=3,p=2,g=1,x=new Float32Array(_*m*f),y=new Float32Array(p*m*f),v=new Float32Array(g*m*f);for(let b=0;b<f;b++){const E=b%3*2/3-1,A=b>2?0:-1,S=[E,A,0,E+2/3,A,0,E+2/3,A+1,0,E,A,0,E+2/3,A+1,0,E,A+1,0];x.set(S,_*m*b),y.set(u,p*m*b);const w=[b,b,b,b,b,b];v.set(w,g*m*b)}const T=new Re;T.setAttribute("position",new Ae(x,_)),T.setAttribute("uv",new Ae(y,p)),T.setAttribute("faceIndex",new Ae(v,g)),t.push(T),s>Mi&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function _c(r,t,e){const n=new Bn(r,t,e);return n.texture.mapping=vo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Xr(r,t,e,n,s){r.viewport.set(t,e,n,s),r.scissor.set(t,e,n,s)}function Ip(r,t,e){const n=new Float32Array(Ks),s=new G(0,1,0);return new Se({name:"SphericalGaussianBlur",defines:{n:Ks,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Ml(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:us,depthTest:!1,depthWrite:!1})}function vc(){return new Se({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ml(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:us,depthTest:!1,depthWrite:!1})}function xc(){return new Se({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ml(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:us,depthTest:!1,depthWrite:!1})}function Ml(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function zp(r){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){const l=o.mapping,c=l===wa||l===Sa,h=l===Ii||l===zi;if(c||h){let d=t.get(o);const u=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==u)return e===null&&(e=new Qa(r)),d=c?e.fromEquirectangular(o,d):e.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),d.texture;if(d!==void 0)return d.texture;{const f=o.image;return c&&f&&f.height>0||h&&f&&s(f)?(e===null&&(e=new Qa(r)),d=c?e.fromEquirectangular(o):e.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),o.addEventListener("dispose",i),d.texture):null}}}return o}function s(o){let l=0;const c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function i(o){const l=o.target;l.removeEventListener("dispose",i);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function Lp(r){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=r.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&hr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Np(r,t,e,n){const s={},i=new WeakMap;function a(d){const u=d.target;u.index!==null&&t.remove(u.index);for(const m in u.attributes)t.remove(u.attributes[m]);for(const m in u.morphAttributes){const _=u.morphAttributes[m];for(let p=0,g=_.length;p<g;p++)t.remove(_[p])}u.removeEventListener("dispose",a),delete s[u.id];const f=i.get(u);f&&(t.remove(f),i.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function o(d,u){return s[u.id]===!0||(u.addEventListener("dispose",a),s[u.id]=!0,e.memory.geometries++),u}function l(d){const u=d.attributes;for(const m in u)t.update(u[m],r.ARRAY_BUFFER);const f=d.morphAttributes;for(const m in f){const _=f[m];for(let p=0,g=_.length;p<g;p++)t.update(_[p],r.ARRAY_BUFFER)}}function c(d){const u=[],f=d.index,m=d.attributes.position;let _=0;if(f!==null){const x=f.array;_=f.version;for(let y=0,v=x.length;y<v;y+=3){const T=x[y+0],b=x[y+1],E=x[y+2];u.push(T,b,b,E,E,T)}}else if(m!==void 0){const x=m.array;_=m.version;for(let y=0,v=x.length/3-1;y<v;y+=3){const T=y+0,b=y+1,E=y+2;u.push(T,b,b,E,E,T)}}else return;const p=new(nu(u)?au:ou)(u,1);p.version=_;const g=i.get(d);g&&t.remove(g),i.set(d,p)}function h(d){const u=i.get(d);if(u){const f=d.index;f!==null&&u.version<f.version&&c(d)}else c(d);return i.get(d)}return{get:o,update:l,getWireframeAttribute:h}}function kp(r,t,e){let n;function s(u){n=u}let i,a;function o(u){i=u.type,a=u.bytesPerElement}function l(u,f){r.drawElements(n,f,i,u*a),e.update(f,n,1)}function c(u,f,m){m!==0&&(r.drawElementsInstanced(n,f,i,u*a,m),e.update(f,n,m))}function h(u,f,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,i,u,0,m);let p=0;for(let g=0;g<m;g++)p+=f[g];e.update(p,n,1)}function d(u,f,m,_){if(m===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<u.length;g++)c(u[g]/a,f[g],_[g]);else{p.multiDrawElementsInstancedWEBGL(n,f,0,i,u,0,_,0,m);let g=0;for(let x=0;x<m;x++)g+=f[x]*_[x];e.update(g,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function Fp(r){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(i,a,o){switch(e.calls++,a){case r.TRIANGLES:e.triangles+=o*(i/3);break;case r.LINES:e.lines+=o*(i/2);break;case r.LINE_STRIP:e.lines+=o*(i-1);break;case r.LINE_LOOP:e.lines+=o*i;break;case r.POINTS:e.points+=o*i;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Up(r,t,e){const n=new WeakMap,s=new Ce;function i(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0;let u=n.get(o);if(u===void 0||u.count!==d){let w=function(){A.dispose(),n.delete(o),o.removeEventListener("dispose",w)};var f=w;u!==void 0&&u.texture.dispose();const m=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,p=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],x=o.morphAttributes.normal||[],y=o.morphAttributes.color||[];let v=0;m===!0&&(v=1),_===!0&&(v=2),p===!0&&(v=3);let T=o.attributes.position.count*v,b=1;T>t.maxTextureSize&&(b=Math.ceil(T/t.maxTextureSize),T=t.maxTextureSize);const E=new Float32Array(T*b*4*d),A=new iu(E,T,b,d);A.type=Zn,A.needsUpdate=!0;const S=v*4;for(let C=0;C<d;C++){const U=g[C],N=x[C],L=y[C],X=T*b*4*C;for(let O=0;O<U.count;O++){const q=O*S;m===!0&&(s.fromBufferAttribute(U,O),E[X+q+0]=s.x,E[X+q+1]=s.y,E[X+q+2]=s.z,E[X+q+3]=0),_===!0&&(s.fromBufferAttribute(N,O),E[X+q+4]=s.x,E[X+q+5]=s.y,E[X+q+6]=s.z,E[X+q+7]=0),p===!0&&(s.fromBufferAttribute(L,O),E[X+q+8]=s.x,E[X+q+9]=s.y,E[X+q+10]=s.z,E[X+q+11]=L.itemSize===4?s.w:1)}}u={count:d,texture:A,size:new xt(T,b)},n.set(o,u),o.addEventListener("dispose",w)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(r,"morphTexture",a.morphTexture,e);else{let m=0;for(let p=0;p<c.length;p++)m+=c[p];const _=o.morphTargetsRelative?1:1-m;l.getUniforms().setValue(r,"morphTargetBaseInfluence",_),l.getUniforms().setValue(r,"morphTargetInfluences",c)}l.getUniforms().setValue(r,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(r,"morphTargetsTextureSize",u.size)}return{update:i}}function Op(r,t,e,n){let s=new WeakMap;function i(l){const c=n.render.frame,h=l.geometry,d=t.get(l,h);if(s.get(d)!==c&&(t.update(d),s.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,r.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,r.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const u=l.skeleton;s.get(u)!==c&&(u.update(),s.set(u,c))}return d}function a(){s=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:i,dispose:a}}class du extends en{constructor(t,e,n,s,i,a,o,l,c,h=Si){if(h!==Si&&h!==Ni)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Si&&(n=$s),n===void 0&&h===Ni&&(n=Li),super(null,s,i,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:An,this.minFilter=l!==void 0?l:An,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const fu=new en,yc=new du(1,1),pu=new iu,mu=new Td,gu=new hu,Mc=[],bc=[],wc=new Float32Array(16),Sc=new Float32Array(9),Tc=new Float32Array(4);function Vi(r,t,e){const n=r[0];if(n<=0||n>0)return r;const s=t*e;let i=Mc[s];if(i===void 0&&(i=new Float32Array(s),Mc[s]=i),t!==0){n.toArray(i,0);for(let a=1,o=0;a!==t;++a)o+=e,r[a].toArray(i,o)}return i}function qe(r,t){if(r.length!==t.length)return!1;for(let e=0,n=r.length;e<n;e++)if(r[e]!==t[e])return!1;return!0}function Ye(r,t){for(let e=0,n=t.length;e<n;e++)r[e]=t[e]}function Mo(r,t){let e=bc[t];e===void 0&&(e=new Int32Array(t),bc[t]=e);for(let n=0;n!==t;++n)e[n]=r.allocateTextureUnit();return e}function Bp(r,t){const e=this.cache;e[0]!==t&&(r.uniform1f(this.addr,t),e[0]=t)}function Gp(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(qe(e,t))return;r.uniform2fv(this.addr,t),Ye(e,t)}}function Hp(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(r.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(qe(e,t))return;r.uniform3fv(this.addr,t),Ye(e,t)}}function Vp(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(qe(e,t))return;r.uniform4fv(this.addr,t),Ye(e,t)}}function Wp(r,t){const e=this.cache,n=t.elements;if(n===void 0){if(qe(e,t))return;r.uniformMatrix2fv(this.addr,!1,t),Ye(e,t)}else{if(qe(e,n))return;Tc.set(n),r.uniformMatrix2fv(this.addr,!1,Tc),Ye(e,n)}}function Xp(r,t){const e=this.cache,n=t.elements;if(n===void 0){if(qe(e,t))return;r.uniformMatrix3fv(this.addr,!1,t),Ye(e,t)}else{if(qe(e,n))return;Sc.set(n),r.uniformMatrix3fv(this.addr,!1,Sc),Ye(e,n)}}function Kp(r,t){const e=this.cache,n=t.elements;if(n===void 0){if(qe(e,t))return;r.uniformMatrix4fv(this.addr,!1,t),Ye(e,t)}else{if(qe(e,n))return;wc.set(n),r.uniformMatrix4fv(this.addr,!1,wc),Ye(e,n)}}function qp(r,t){const e=this.cache;e[0]!==t&&(r.uniform1i(this.addr,t),e[0]=t)}function Yp(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(qe(e,t))return;r.uniform2iv(this.addr,t),Ye(e,t)}}function Zp(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(qe(e,t))return;r.uniform3iv(this.addr,t),Ye(e,t)}}function $p(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(qe(e,t))return;r.uniform4iv(this.addr,t),Ye(e,t)}}function jp(r,t){const e=this.cache;e[0]!==t&&(r.uniform1ui(this.addr,t),e[0]=t)}function Jp(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(qe(e,t))return;r.uniform2uiv(this.addr,t),Ye(e,t)}}function Qp(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(qe(e,t))return;r.uniform3uiv(this.addr,t),Ye(e,t)}}function tm(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(qe(e,t))return;r.uniform4uiv(this.addr,t),Ye(e,t)}}function em(r,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(r.uniform1i(this.addr,s),n[0]=s);let i;this.type===r.SAMPLER_2D_SHADOW?(yc.compareFunction=eu,i=yc):i=fu,e.setTexture2D(t||i,s)}function nm(r,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(r.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||mu,s)}function sm(r,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(r.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||gu,s)}function im(r,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(r.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||pu,s)}function rm(r){switch(r){case 5126:return Bp;case 35664:return Gp;case 35665:return Hp;case 35666:return Vp;case 35674:return Wp;case 35675:return Xp;case 35676:return Kp;case 5124:case 35670:return qp;case 35667:case 35671:return Yp;case 35668:case 35672:return Zp;case 35669:case 35673:return $p;case 5125:return jp;case 36294:return Jp;case 36295:return Qp;case 36296:return tm;case 35678:case 36198:case 36298:case 36306:case 35682:return em;case 35679:case 36299:case 36307:return nm;case 35680:case 36300:case 36308:case 36293:return sm;case 36289:case 36303:case 36311:case 36292:return im}}function om(r,t){r.uniform1fv(this.addr,t)}function am(r,t){const e=Vi(t,this.size,2);r.uniform2fv(this.addr,e)}function lm(r,t){const e=Vi(t,this.size,3);r.uniform3fv(this.addr,e)}function cm(r,t){const e=Vi(t,this.size,4);r.uniform4fv(this.addr,e)}function hm(r,t){const e=Vi(t,this.size,4);r.uniformMatrix2fv(this.addr,!1,e)}function um(r,t){const e=Vi(t,this.size,9);r.uniformMatrix3fv(this.addr,!1,e)}function dm(r,t){const e=Vi(t,this.size,16);r.uniformMatrix4fv(this.addr,!1,e)}function fm(r,t){r.uniform1iv(this.addr,t)}function pm(r,t){r.uniform2iv(this.addr,t)}function mm(r,t){r.uniform3iv(this.addr,t)}function gm(r,t){r.uniform4iv(this.addr,t)}function _m(r,t){r.uniform1uiv(this.addr,t)}function vm(r,t){r.uniform2uiv(this.addr,t)}function xm(r,t){r.uniform3uiv(this.addr,t)}function ym(r,t){r.uniform4uiv(this.addr,t)}function Mm(r,t,e){const n=this.cache,s=t.length,i=Mo(e,s);qe(n,i)||(r.uniform1iv(this.addr,i),Ye(n,i));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||fu,i[a])}function bm(r,t,e){const n=this.cache,s=t.length,i=Mo(e,s);qe(n,i)||(r.uniform1iv(this.addr,i),Ye(n,i));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||mu,i[a])}function wm(r,t,e){const n=this.cache,s=t.length,i=Mo(e,s);qe(n,i)||(r.uniform1iv(this.addr,i),Ye(n,i));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||gu,i[a])}function Sm(r,t,e){const n=this.cache,s=t.length,i=Mo(e,s);qe(n,i)||(r.uniform1iv(this.addr,i),Ye(n,i));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||pu,i[a])}function Tm(r){switch(r){case 5126:return om;case 35664:return am;case 35665:return lm;case 35666:return cm;case 35674:return hm;case 35675:return um;case 35676:return dm;case 5124:case 35670:return fm;case 35667:case 35671:return pm;case 35668:case 35672:return mm;case 35669:case 35673:return gm;case 5125:return _m;case 36294:return vm;case 36295:return xm;case 36296:return ym;case 35678:case 36198:case 36298:case 36306:case 35682:return Mm;case 35679:case 36299:case 36307:return bm;case 35680:case 36300:case 36308:case 36293:return wm;case 36289:case 36303:case 36311:case 36292:return Sm}}class Em{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=rm(e.type)}}class Am{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Tm(e.type)}}class Cm{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let i=0,a=s.length;i!==a;++i){const o=s[i];o.setValue(t,e[o.id],n)}}}const Qo=/(\w+)(\])?(\[|\.)?/g;function Ec(r,t){r.seq.push(t),r.map[t.id]=t}function Pm(r,t,e){const n=r.name,s=n.length;for(Qo.lastIndex=0;;){const i=Qo.exec(n),a=Qo.lastIndex;let o=i[1];const l=i[2]==="]",c=i[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Ec(e,c===void 0?new Em(o,r,t):new Am(o,r,t));break}else{let d=e.map[o];d===void 0&&(d=new Cm(o),Ec(e,d)),e=d}}}class uo{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const i=t.getActiveUniform(e,s),a=t.getUniformLocation(e,i.name);Pm(i,a,this)}}setValue(t,e,n,s){const i=this.map[e];i!==void 0&&i.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let i=0,a=e.length;i!==a;++i){const o=e[i],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,i=t.length;s!==i;++s){const a=t[s];a.id in e&&n.push(a)}return n}}function Ac(r,t,e){const n=r.createShader(t);return r.shaderSource(n,e),r.compileShader(n),n}const Rm=37297;let Dm=0;function Im(r,t){const e=r.split(`
`),n=[],s=Math.max(t-6,0),i=Math.min(t+6,e.length);for(let a=s;a<i;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}const Cc=new he;function zm(r){ge._getMatrix(Cc,ge.workingColorSpace,r);const t=`mat3( ${Cc.elements.map(e=>e.toFixed(4))} )`;switch(ge.getTransfer(r)){case xo:return[t,"LinearTransferOETF"];case Ee:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",r),[t,"LinearTransferOETF"]}}function Pc(r,t,e){const n=r.getShaderParameter(t,r.COMPILE_STATUS),s=r.getShaderInfoLog(t).trim();if(n&&s==="")return"";const i=/ERROR: 0:(\d+)/.exec(s);if(i){const a=parseInt(i[1]);return e.toUpperCase()+`

`+s+`

`+Im(r.getShaderSource(t),a)}else return s}function Lm(r,t){const e=zm(t);return[`vec4 ${r}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Nm(r,t){let e;switch(t){case Oh:e="Linear";break;case Bh:e="Reinhard";break;case Gh:e="Cineon";break;case hl:e="ACESFilmic";break;case Hh:e="AgX";break;case Vh:e="Neutral";break;case id:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+r+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Kr=new G;function km(){ge.getLuminanceCoefficients(Kr);const r=Kr.x.toFixed(4),t=Kr.y.toFixed(4),e=Kr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Fm(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ur).join(`
`)}function Um(r){const t=[];for(const e in r){const n=r[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Om(r,t){const e={},n=r.getProgramParameter(t,r.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const i=r.getActiveAttrib(t,s),a=i.name;let o=1;i.type===r.FLOAT_MAT2&&(o=2),i.type===r.FLOAT_MAT3&&(o=3),i.type===r.FLOAT_MAT4&&(o=4),e[a]={type:i.type,location:r.getAttribLocation(t,a),locationSize:o}}return e}function ur(r){return r!==""}function Rc(r,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Dc(r,t){return r.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Bm=/^[ \t]*#include +<([\w\d./]+)>/gm;function tl(r){return r.replace(Bm,Hm)}const Gm=new Map;function Hm(r,t){let e=de[t];if(e===void 0){const n=Gm.get(t);if(n!==void 0)e=de[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return tl(e)}const Vm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ic(r){return r.replace(Vm,Wm)}function Wm(r,t,e,n){let s="";for(let i=parseInt(t);i<parseInt(e);i++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+i+" ]").replace(/UNROLLED_LOOP_INDEX/g,i);return s}function zc(r){let t=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?t+=`
#define HIGH_PRECISION`:r.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Xm(r){let t="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===kh?t="SHADOWMAP_TYPE_PCF":r.shadowMapType===Fh?t="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===as&&(t="SHADOWMAP_TYPE_VSM"),t}function Km(r){let t="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case Ii:case zi:t="ENVMAP_TYPE_CUBE";break;case vo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function qm(r){let t="ENVMAP_MODE_REFLECTION";if(r.envMap)switch(r.envMapMode){case zi:t="ENVMAP_MODE_REFRACTION";break}return t}function Ym(r){let t="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case Uh:t="ENVMAP_BLENDING_MULTIPLY";break;case nd:t="ENVMAP_BLENDING_MIX";break;case sd:t="ENVMAP_BLENDING_ADD";break}return t}function Zm(r){const t=r.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function $m(r,t,e,n){const s=r.getContext(),i=e.defines;let a=e.vertexShader,o=e.fragmentShader;const l=Xm(e),c=Km(e),h=qm(e),d=Ym(e),u=Zm(e),f=Fm(e),m=Um(i),_=s.createProgram();let p,g,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(ur).join(`
`),p.length>0&&(p+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(ur).join(`
`),g.length>0&&(g+=`
`)):(p=[zc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ur).join(`
`),g=[zc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Is?"#define TONE_MAPPING":"",e.toneMapping!==Is?de.tonemapping_pars_fragment:"",e.toneMapping!==Is?Nm("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",de.colorspace_pars_fragment,Lm("linearToOutputTexel",e.outputColorSpace),km(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ur).join(`
`)),a=tl(a),a=Rc(a,e),a=Dc(a,e),o=tl(o),o=Rc(o,e),o=Dc(o,e),a=Ic(a),o=Ic(o),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,p=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,g=["#define varying in",e.glslVersion===ql?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ql?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const y=x+p+a,v=x+g+o,T=Ac(s,s.VERTEX_SHADER,y),b=Ac(s,s.FRAGMENT_SHADER,v);s.attachShader(_,T),s.attachShader(_,b),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function E(C){if(r.debug.checkShaderErrors){const U=s.getProgramInfoLog(_).trim(),N=s.getShaderInfoLog(T).trim(),L=s.getShaderInfoLog(b).trim();let X=!0,O=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(X=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(s,_,T,b);else{const q=Pc(s,T,"vertex"),k=Pc(s,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+U+`
`+q+`
`+k)}else U!==""?console.warn("THREE.WebGLProgram: Program Info Log:",U):(N===""||L==="")&&(O=!1);O&&(C.diagnostics={runnable:X,programLog:U,vertexShader:{log:N,prefix:p},fragmentShader:{log:L,prefix:g}})}s.deleteShader(T),s.deleteShader(b),A=new uo(s,_),S=Om(s,_)}let A;this.getUniforms=function(){return A===void 0&&E(this),A};let S;this.getAttributes=function(){return S===void 0&&E(this),S};let w=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=s.getProgramParameter(_,Rm)),w},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Dm++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=T,this.fragmentShader=b,this}let jm=0;class Jm{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),i=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(i)===!1&&(a.add(i),i.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Qm(t),e.set(t,n)),n}}class Qm{constructor(t){this.id=jm++,this.code=t,this.usedTimes=0}}function tg(r,t,e,n,s,i,a){const o=new vl,l=new Jm,c=new Set,h=[],d=s.logarithmicDepthBuffer,u=s.vertexTextures;let f=s.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(S){return c.add(S),S===0?"uv":`uv${S}`}function p(S,w,C,U,N){const L=U.fog,X=N.geometry,O=S.isMeshStandardMaterial?U.environment:null,q=(S.isMeshStandardMaterial?e:t).get(S.envMap||O),k=q&&q.mapping===vo?q.image.height:null,H=m[S.type];S.precision!==null&&(f=s.getMaxPrecision(S.precision),f!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",f,"instead."));const K=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,W=K!==void 0?K.length:0;let j=0;X.morphAttributes.position!==void 0&&(j=1),X.morphAttributes.normal!==void 0&&(j=2),X.morphAttributes.color!==void 0&&(j=3);let tt,Y,ot,Z;if(H){const Nt=Yn[H];tt=Nt.vertexShader,Y=Nt.fragmentShader}else tt=S.vertexShader,Y=S.fragmentShader,l.update(S),ot=l.getVertexShaderID(S),Z=l.getFragmentShaderID(S);const D=r.getRenderTarget(),rt=r.state.buffers.depth.getReversed(),dt=N.isInstancedMesh===!0,ft=N.isBatchedMesh===!0,Lt=!!S.map,st=!!S.matcap,Mt=!!q,I=!!S.aoMap,Rt=!!S.lightMap,gt=!!S.bumpMap,Ft=!!S.normalMap,at=!!S.displacementMap,mt=!!S.emissiveMap,bt=!!S.metalnessMap,R=!!S.roughnessMap,M=S.anisotropy>0,z=S.clearcoat>0,$=S.dispersion>0,ut=S.iridescence>0,B=S.sheen>0,_t=S.transmission>0,wt=M&&!!S.anisotropyMap,Pt=z&&!!S.clearcoatMap,$t=z&&!!S.clearcoatNormalMap,Tt=z&&!!S.clearcoatRoughnessMap,Ut=ut&&!!S.iridescenceMap,Ht=ut&&!!S.iridescenceThicknessMap,St=B&&!!S.sheenColorMap,J=B&&!!S.sheenRoughnessMap,Dt=!!S.specularMap,Bt=!!S.specularColorMap,Zt=!!S.specularIntensityMap,V=_t&&!!S.transmissionMap,Et=_t&&!!S.thicknessMap,lt=!!S.gradientMap,yt=!!S.alphaMap,zt=S.alphaTest>0,kt=!!S.alphaHash,te=!!S.extensions;let fe=Is;S.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(fe=r.toneMapping);const ve={shaderID:H,shaderType:S.type,shaderName:S.name,vertexShader:tt,fragmentShader:Y,defines:S.defines,customVertexShaderID:ot,customFragmentShaderID:Z,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:f,batching:ft,batchingColor:ft&&N._colorsTexture!==null,instancing:dt,instancingColor:dt&&N.instanceColor!==null,instancingMorph:dt&&N.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:D===null?r.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:Bi,alphaToCoverage:!!S.alphaToCoverage,map:Lt,matcap:st,envMap:Mt,envMapMode:Mt&&q.mapping,envMapCubeUVHeight:k,aoMap:I,lightMap:Rt,bumpMap:gt,normalMap:Ft,displacementMap:u&&at,emissiveMap:mt,normalMapObjectSpace:Ft&&S.normalMapType===ld,normalMapTangentSpace:Ft&&S.normalMapType===tu,metalnessMap:bt,roughnessMap:R,anisotropy:M,anisotropyMap:wt,clearcoat:z,clearcoatMap:Pt,clearcoatNormalMap:$t,clearcoatRoughnessMap:Tt,dispersion:$,iridescence:ut,iridescenceMap:Ut,iridescenceThicknessMap:Ht,sheen:B,sheenColorMap:St,sheenRoughnessMap:J,specularMap:Dt,specularColorMap:Bt,specularIntensityMap:Zt,transmission:_t,transmissionMap:V,thicknessMap:Et,gradientMap:lt,opaque:S.transparent===!1&&S.blending===Ys&&S.alphaToCoverage===!1,alphaMap:yt,alphaTest:zt,alphaHash:kt,combine:S.combine,mapUv:Lt&&_(S.map.channel),aoMapUv:I&&_(S.aoMap.channel),lightMapUv:Rt&&_(S.lightMap.channel),bumpMapUv:gt&&_(S.bumpMap.channel),normalMapUv:Ft&&_(S.normalMap.channel),displacementMapUv:at&&_(S.displacementMap.channel),emissiveMapUv:mt&&_(S.emissiveMap.channel),metalnessMapUv:bt&&_(S.metalnessMap.channel),roughnessMapUv:R&&_(S.roughnessMap.channel),anisotropyMapUv:wt&&_(S.anisotropyMap.channel),clearcoatMapUv:Pt&&_(S.clearcoatMap.channel),clearcoatNormalMapUv:$t&&_(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Tt&&_(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Ut&&_(S.iridescenceMap.channel),iridescenceThicknessMapUv:Ht&&_(S.iridescenceThicknessMap.channel),sheenColorMapUv:St&&_(S.sheenColorMap.channel),sheenRoughnessMapUv:J&&_(S.sheenRoughnessMap.channel),specularMapUv:Dt&&_(S.specularMap.channel),specularColorMapUv:Bt&&_(S.specularColorMap.channel),specularIntensityMapUv:Zt&&_(S.specularIntensityMap.channel),transmissionMapUv:V&&_(S.transmissionMap.channel),thicknessMapUv:Et&&_(S.thicknessMap.channel),alphaMapUv:yt&&_(S.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(Ft||M),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!X.attributes.uv&&(Lt||yt),fog:!!L,useFog:S.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:rt,skinning:N.isSkinnedMesh===!0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:W,morphTextureStride:j,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:S.dithering,shadowMapEnabled:r.shadowMap.enabled&&C.length>0,shadowMapType:r.shadowMap.type,toneMapping:fe,decodeVideoTexture:Lt&&S.map.isVideoTexture===!0&&ge.getTransfer(S.map.colorSpace)===Ee,decodeVideoTextureEmissive:mt&&S.emissiveMap.isVideoTexture===!0&&ge.getTransfer(S.emissiveMap.colorSpace)===Ee,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Fe,flipSided:S.side===cn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:te&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(te&&S.extensions.multiDraw===!0||ft)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return ve.vertexUv1s=c.has(1),ve.vertexUv2s=c.has(2),ve.vertexUv3s=c.has(3),c.clear(),ve}function g(S){const w=[];if(S.shaderID?w.push(S.shaderID):(w.push(S.customVertexShaderID),w.push(S.customFragmentShaderID)),S.defines!==void 0)for(const C in S.defines)w.push(C),w.push(S.defines[C]);return S.isRawShaderMaterial===!1&&(x(w,S),y(w,S),w.push(r.outputColorSpace)),w.push(S.customProgramCacheKey),w.join()}function x(S,w){S.push(w.precision),S.push(w.outputColorSpace),S.push(w.envMapMode),S.push(w.envMapCubeUVHeight),S.push(w.mapUv),S.push(w.alphaMapUv),S.push(w.lightMapUv),S.push(w.aoMapUv),S.push(w.bumpMapUv),S.push(w.normalMapUv),S.push(w.displacementMapUv),S.push(w.emissiveMapUv),S.push(w.metalnessMapUv),S.push(w.roughnessMapUv),S.push(w.anisotropyMapUv),S.push(w.clearcoatMapUv),S.push(w.clearcoatNormalMapUv),S.push(w.clearcoatRoughnessMapUv),S.push(w.iridescenceMapUv),S.push(w.iridescenceThicknessMapUv),S.push(w.sheenColorMapUv),S.push(w.sheenRoughnessMapUv),S.push(w.specularMapUv),S.push(w.specularColorMapUv),S.push(w.specularIntensityMapUv),S.push(w.transmissionMapUv),S.push(w.thicknessMapUv),S.push(w.combine),S.push(w.fogExp2),S.push(w.sizeAttenuation),S.push(w.morphTargetsCount),S.push(w.morphAttributeCount),S.push(w.numDirLights),S.push(w.numPointLights),S.push(w.numSpotLights),S.push(w.numSpotLightMaps),S.push(w.numHemiLights),S.push(w.numRectAreaLights),S.push(w.numDirLightShadows),S.push(w.numPointLightShadows),S.push(w.numSpotLightShadows),S.push(w.numSpotLightShadowsWithMaps),S.push(w.numLightProbes),S.push(w.shadowMapType),S.push(w.toneMapping),S.push(w.numClippingPlanes),S.push(w.numClipIntersection),S.push(w.depthPacking)}function y(S,w){o.disableAll(),w.supportsVertexTextures&&o.enable(0),w.instancing&&o.enable(1),w.instancingColor&&o.enable(2),w.instancingMorph&&o.enable(3),w.matcap&&o.enable(4),w.envMap&&o.enable(5),w.normalMapObjectSpace&&o.enable(6),w.normalMapTangentSpace&&o.enable(7),w.clearcoat&&o.enable(8),w.iridescence&&o.enable(9),w.alphaTest&&o.enable(10),w.vertexColors&&o.enable(11),w.vertexAlphas&&o.enable(12),w.vertexUv1s&&o.enable(13),w.vertexUv2s&&o.enable(14),w.vertexUv3s&&o.enable(15),w.vertexTangents&&o.enable(16),w.anisotropy&&o.enable(17),w.alphaHash&&o.enable(18),w.batching&&o.enable(19),w.dispersion&&o.enable(20),w.batchingColor&&o.enable(21),S.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.reverseDepthBuffer&&o.enable(4),w.skinning&&o.enable(5),w.morphTargets&&o.enable(6),w.morphNormals&&o.enable(7),w.morphColors&&o.enable(8),w.premultipliedAlpha&&o.enable(9),w.shadowMapEnabled&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),w.decodeVideoTextureEmissive&&o.enable(20),w.alphaToCoverage&&o.enable(21),S.push(o.mask)}function v(S){const w=m[S.type];let C;if(w){const U=Yn[w];C=xr.clone(U.uniforms)}else C=S.uniforms;return C}function T(S,w){let C;for(let U=0,N=h.length;U<N;U++){const L=h[U];if(L.cacheKey===w){C=L,++C.usedTimes;break}}return C===void 0&&(C=new $m(r,w,S,i),h.push(C)),C}function b(S){if(--S.usedTimes===0){const w=h.indexOf(S);h[w]=h[h.length-1],h.pop(),S.destroy()}}function E(S){l.remove(S)}function A(){l.dispose()}return{getParameters:p,getProgramCacheKey:g,getUniforms:v,acquireProgram:T,releaseProgram:b,releaseShaderCache:E,programs:h,dispose:A}}function eg(){let r=new WeakMap;function t(a){return r.has(a)}function e(a){let o=r.get(a);return o===void 0&&(o={},r.set(a,o)),o}function n(a){r.delete(a)}function s(a,o,l){r.get(a)[o]=l}function i(){r=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:i}}function ng(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.material.id!==t.material.id?r.material.id-t.material.id:r.z!==t.z?r.z-t.z:r.id-t.id}function Lc(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.z!==t.z?t.z-r.z:r.id-t.id}function Nc(){const r=[];let t=0;const e=[],n=[],s=[];function i(){t=0,e.length=0,n.length=0,s.length=0}function a(d,u,f,m,_,p){let g=r[t];return g===void 0?(g={id:d.id,object:d,geometry:u,material:f,groupOrder:m,renderOrder:d.renderOrder,z:_,group:p},r[t]=g):(g.id=d.id,g.object=d,g.geometry=u,g.material=f,g.groupOrder=m,g.renderOrder=d.renderOrder,g.z=_,g.group=p),t++,g}function o(d,u,f,m,_,p){const g=a(d,u,f,m,_,p);f.transmission>0?n.push(g):f.transparent===!0?s.push(g):e.push(g)}function l(d,u,f,m,_,p){const g=a(d,u,f,m,_,p);f.transmission>0?n.unshift(g):f.transparent===!0?s.unshift(g):e.unshift(g)}function c(d,u){e.length>1&&e.sort(d||ng),n.length>1&&n.sort(u||Lc),s.length>1&&s.sort(u||Lc)}function h(){for(let d=t,u=r.length;d<u;d++){const f=r[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:i,push:o,unshift:l,finish:h,sort:c}}function sg(){let r=new WeakMap;function t(n,s){const i=r.get(n);let a;return i===void 0?(a=new Nc,r.set(n,[a])):s>=i.length?(a=new Nc,i.push(a)):a=i[s],a}function e(){r=new WeakMap}return{get:t,dispose:e}}function ig(){const r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new G,color:new ne};break;case"SpotLight":e={position:new G,direction:new G,color:new ne,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new G,color:new ne,distance:0,decay:0};break;case"HemisphereLight":e={direction:new G,skyColor:new ne,groundColor:new ne};break;case"RectAreaLight":e={color:new ne,position:new G,halfWidth:new G,halfHeight:new G};break}return r[t.id]=e,e}}}function rg(){const r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[t.id]=e,e}}}let og=0;function ag(r,t){return(t.castShadow?2:0)-(r.castShadow?2:0)+(t.map?1:0)-(r.map?1:0)}function lg(r){const t=new ig,e=rg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new G);const s=new G,i=new _e,a=new _e;function o(c){let h=0,d=0,u=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let f=0,m=0,_=0,p=0,g=0,x=0,y=0,v=0,T=0,b=0,E=0;c.sort(ag);for(let S=0,w=c.length;S<w;S++){const C=c[S],U=C.color,N=C.intensity,L=C.distance,X=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=U.r*N,d+=U.g*N,u+=U.b*N;else if(C.isLightProbe){for(let O=0;O<9;O++)n.probe[O].addScaledVector(C.sh.coefficients[O],N);E++}else if(C.isDirectionalLight){const O=t.get(C);if(O.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const q=C.shadow,k=e.get(C);k.shadowIntensity=q.intensity,k.shadowBias=q.bias,k.shadowNormalBias=q.normalBias,k.shadowRadius=q.radius,k.shadowMapSize=q.mapSize,n.directionalShadow[f]=k,n.directionalShadowMap[f]=X,n.directionalShadowMatrix[f]=C.shadow.matrix,x++}n.directional[f]=O,f++}else if(C.isSpotLight){const O=t.get(C);O.position.setFromMatrixPosition(C.matrixWorld),O.color.copy(U).multiplyScalar(N),O.distance=L,O.coneCos=Math.cos(C.angle),O.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),O.decay=C.decay,n.spot[_]=O;const q=C.shadow;if(C.map&&(n.spotLightMap[T]=C.map,T++,q.updateMatrices(C),C.castShadow&&b++),n.spotLightMatrix[_]=q.matrix,C.castShadow){const k=e.get(C);k.shadowIntensity=q.intensity,k.shadowBias=q.bias,k.shadowNormalBias=q.normalBias,k.shadowRadius=q.radius,k.shadowMapSize=q.mapSize,n.spotShadow[_]=k,n.spotShadowMap[_]=X,v++}_++}else if(C.isRectAreaLight){const O=t.get(C);O.color.copy(U).multiplyScalar(N),O.halfWidth.set(C.width*.5,0,0),O.halfHeight.set(0,C.height*.5,0),n.rectArea[p]=O,p++}else if(C.isPointLight){const O=t.get(C);if(O.color.copy(C.color).multiplyScalar(C.intensity),O.distance=C.distance,O.decay=C.decay,C.castShadow){const q=C.shadow,k=e.get(C);k.shadowIntensity=q.intensity,k.shadowBias=q.bias,k.shadowNormalBias=q.normalBias,k.shadowRadius=q.radius,k.shadowMapSize=q.mapSize,k.shadowCameraNear=q.camera.near,k.shadowCameraFar=q.camera.far,n.pointShadow[m]=k,n.pointShadowMap[m]=X,n.pointShadowMatrix[m]=C.shadow.matrix,y++}n.point[m]=O,m++}else if(C.isHemisphereLight){const O=t.get(C);O.skyColor.copy(C.color).multiplyScalar(N),O.groundColor.copy(C.groundColor).multiplyScalar(N),n.hemi[g]=O,g++}}p>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Yt.LTC_FLOAT_1,n.rectAreaLTC2=Yt.LTC_FLOAT_2):(n.rectAreaLTC1=Yt.LTC_HALF_1,n.rectAreaLTC2=Yt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;const A=n.hash;(A.directionalLength!==f||A.pointLength!==m||A.spotLength!==_||A.rectAreaLength!==p||A.hemiLength!==g||A.numDirectionalShadows!==x||A.numPointShadows!==y||A.numSpotShadows!==v||A.numSpotMaps!==T||A.numLightProbes!==E)&&(n.directional.length=f,n.spot.length=_,n.rectArea.length=p,n.point.length=m,n.hemi.length=g,n.directionalShadow.length=x,n.directionalShadowMap.length=x,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=x,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=v+T-b,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=b,n.numLightProbes=E,A.directionalLength=f,A.pointLength=m,A.spotLength=_,A.rectAreaLength=p,A.hemiLength=g,A.numDirectionalShadows=x,A.numPointShadows=y,A.numSpotShadows=v,A.numSpotMaps=T,A.numLightProbes=E,n.version=og++)}function l(c,h){let d=0,u=0,f=0,m=0,_=0;const p=h.matrixWorldInverse;for(let g=0,x=c.length;g<x;g++){const y=c[g];if(y.isDirectionalLight){const v=n.directional[d];v.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(p),d++}else if(y.isSpotLight){const v=n.spot[f];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(p),v.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(p),f++}else if(y.isRectAreaLight){const v=n.rectArea[m];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(p),a.identity(),i.copy(y.matrixWorld),i.premultiply(p),a.extractRotation(i),v.halfWidth.set(y.width*.5,0,0),v.halfHeight.set(0,y.height*.5,0),v.halfWidth.applyMatrix4(a),v.halfHeight.applyMatrix4(a),m++}else if(y.isPointLight){const v=n.point[u];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(p),u++}else if(y.isHemisphereLight){const v=n.hemi[_];v.direction.setFromMatrixPosition(y.matrixWorld),v.direction.transformDirection(p),_++}}}return{setup:o,setupView:l,state:n}}function kc(r){const t=new lg(r),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function i(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:i,pushShadow:a}}function cg(r){let t=new WeakMap;function e(s,i=0){const a=t.get(s);let o;return a===void 0?(o=new kc(r),t.set(s,[o])):i>=a.length?(o=new kc(r),a.push(o)):o=a[i],o}function n(){t=new WeakMap}return{get:e,dispose:n}}class hg extends ei{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=od,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class ug extends ei{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const dg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,fg=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function pg(r,t,e){let n=new xl;const s=new xt,i=new xt,a=new Ce,o=new hg({depthPacking:ad}),l=new ug,c={},h=e.maxTextureSize,d={[ms]:cn,[cn]:ms,[Fe]:Fe},u=new Se({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new xt},radius:{value:4}},vertexShader:dg,fragmentShader:fg}),f=u.clone();f.defines.HORIZONTAL_PASS=1;const m=new Re;m.setAttribute("position",new Ae(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new pt(m,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=kh;let g=this.type;this.render=function(b,E,A){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||b.length===0)return;const S=r.getRenderTarget(),w=r.getActiveCubeFace(),C=r.getActiveMipmapLevel(),U=r.state;U.setBlending(us),U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);const N=g!==as&&this.type===as,L=g===as&&this.type!==as;for(let X=0,O=b.length;X<O;X++){const q=b[X],k=q.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",q,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);const H=k.getFrameExtents();if(s.multiply(H),i.copy(k.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(i.x=Math.floor(h/H.x),s.x=i.x*H.x,k.mapSize.x=i.x),s.y>h&&(i.y=Math.floor(h/H.y),s.y=i.y*H.y,k.mapSize.y=i.y)),k.map===null||N===!0||L===!0){const W=this.type!==as?{minFilter:An,magFilter:An}:{};k.map!==null&&k.map.dispose(),k.map=new Bn(s.x,s.y,W),k.map.texture.name=q.name+".shadowMap",k.camera.updateProjectionMatrix()}r.setRenderTarget(k.map),r.clear();const K=k.getViewportCount();for(let W=0;W<K;W++){const j=k.getViewport(W);a.set(i.x*j.x,i.y*j.y,i.x*j.z,i.y*j.w),U.viewport(a),k.updateMatrices(q,W),n=k.getFrustum(),v(E,A,k.camera,q,this.type)}k.isPointLightShadow!==!0&&this.type===as&&x(k,A),k.needsUpdate=!1}g=this.type,p.needsUpdate=!1,r.setRenderTarget(S,w,C)};function x(b,E){const A=t.update(_);u.defines.VSM_SAMPLES!==b.blurSamples&&(u.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new Bn(s.x,s.y)),u.uniforms.shadow_pass.value=b.map.texture,u.uniforms.resolution.value=b.mapSize,u.uniforms.radius.value=b.radius,r.setRenderTarget(b.mapPass),r.clear(),r.renderBufferDirect(E,null,A,u,_,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value=b.mapSize,f.uniforms.radius.value=b.radius,r.setRenderTarget(b.map),r.clear(),r.renderBufferDirect(E,null,A,f,_,null)}function y(b,E,A,S){let w=null;const C=A.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(C!==void 0)w=C;else if(w=A.isPointLight===!0?l:o,r.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0){const U=w.uuid,N=E.uuid;let L=c[U];L===void 0&&(L={},c[U]=L);let X=L[N];X===void 0&&(X=w.clone(),L[N]=X,E.addEventListener("dispose",T)),w=X}if(w.visible=E.visible,w.wireframe=E.wireframe,S===as?w.side=E.shadowSide!==null?E.shadowSide:E.side:w.side=E.shadowSide!==null?E.shadowSide:d[E.side],w.alphaMap=E.alphaMap,w.alphaTest=E.alphaTest,w.map=E.map,w.clipShadows=E.clipShadows,w.clippingPlanes=E.clippingPlanes,w.clipIntersection=E.clipIntersection,w.displacementMap=E.displacementMap,w.displacementScale=E.displacementScale,w.displacementBias=E.displacementBias,w.wireframeLinewidth=E.wireframeLinewidth,w.linewidth=E.linewidth,A.isPointLight===!0&&w.isMeshDistanceMaterial===!0){const U=r.properties.get(w);U.light=A}return w}function v(b,E,A,S,w){if(b.visible===!1)return;if(b.layers.test(E.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&w===as)&&(!b.frustumCulled||n.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,b.matrixWorld);const N=t.update(b),L=b.material;if(Array.isArray(L)){const X=N.groups;for(let O=0,q=X.length;O<q;O++){const k=X[O],H=L[k.materialIndex];if(H&&H.visible){const K=y(b,H,S,w);b.onBeforeShadow(r,b,E,A,N,K,k),r.renderBufferDirect(A,null,N,K,b,k),b.onAfterShadow(r,b,E,A,N,K,k)}}}else if(L.visible){const X=y(b,L,S,w);b.onBeforeShadow(r,b,E,A,N,X,null),r.renderBufferDirect(A,null,N,X,b,null),b.onAfterShadow(r,b,E,A,N,X,null)}}const U=b.children;for(let N=0,L=U.length;N<L;N++)v(U[N],E,A,S,w)}function T(b){b.target.removeEventListener("dispose",T);for(const A in c){const S=c[A],w=b.target.uuid;w in S&&(S[w].dispose(),delete S[w])}}}const mg={[ga]:_a,[va]:Ma,[xa]:ba,[Di]:ya,[_a]:ga,[Ma]:va,[ba]:xa,[ya]:Di};function gg(r,t){function e(){let V=!1;const Et=new Ce;let lt=null;const yt=new Ce(0,0,0,0);return{setMask:function(zt){lt!==zt&&!V&&(r.colorMask(zt,zt,zt,zt),lt=zt)},setLocked:function(zt){V=zt},setClear:function(zt,kt,te,fe,ve){ve===!0&&(zt*=fe,kt*=fe,te*=fe),Et.set(zt,kt,te,fe),yt.equals(Et)===!1&&(r.clearColor(zt,kt,te,fe),yt.copy(Et))},reset:function(){V=!1,lt=null,yt.set(-1,0,0,0)}}}function n(){let V=!1,Et=!1,lt=null,yt=null,zt=null;return{setReversed:function(kt){if(Et!==kt){const te=t.get("EXT_clip_control");Et?te.clipControlEXT(te.LOWER_LEFT_EXT,te.ZERO_TO_ONE_EXT):te.clipControlEXT(te.LOWER_LEFT_EXT,te.NEGATIVE_ONE_TO_ONE_EXT);const fe=zt;zt=null,this.setClear(fe)}Et=kt},getReversed:function(){return Et},setTest:function(kt){kt?D(r.DEPTH_TEST):rt(r.DEPTH_TEST)},setMask:function(kt){lt!==kt&&!V&&(r.depthMask(kt),lt=kt)},setFunc:function(kt){if(Et&&(kt=mg[kt]),yt!==kt){switch(kt){case ga:r.depthFunc(r.NEVER);break;case _a:r.depthFunc(r.ALWAYS);break;case va:r.depthFunc(r.LESS);break;case Di:r.depthFunc(r.LEQUAL);break;case xa:r.depthFunc(r.EQUAL);break;case ya:r.depthFunc(r.GEQUAL);break;case Ma:r.depthFunc(r.GREATER);break;case ba:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}yt=kt}},setLocked:function(kt){V=kt},setClear:function(kt){zt!==kt&&(Et&&(kt=1-kt),r.clearDepth(kt),zt=kt)},reset:function(){V=!1,lt=null,yt=null,zt=null,Et=!1}}}function s(){let V=!1,Et=null,lt=null,yt=null,zt=null,kt=null,te=null,fe=null,ve=null;return{setTest:function(Nt){V||(Nt?D(r.STENCIL_TEST):rt(r.STENCIL_TEST))},setMask:function(Nt){Et!==Nt&&!V&&(r.stencilMask(Nt),Et=Nt)},setFunc:function(Nt,Kt,ae){(lt!==Nt||yt!==Kt||zt!==ae)&&(r.stencilFunc(Nt,Kt,ae),lt=Nt,yt=Kt,zt=ae)},setOp:function(Nt,Kt,ae){(kt!==Nt||te!==Kt||fe!==ae)&&(r.stencilOp(Nt,Kt,ae),kt=Nt,te=Kt,fe=ae)},setLocked:function(Nt){V=Nt},setClear:function(Nt){ve!==Nt&&(r.clearStencil(Nt),ve=Nt)},reset:function(){V=!1,Et=null,lt=null,yt=null,zt=null,kt=null,te=null,fe=null,ve=null}}}const i=new e,a=new n,o=new s,l=new WeakMap,c=new WeakMap;let h={},d={},u=new WeakMap,f=[],m=null,_=!1,p=null,g=null,x=null,y=null,v=null,T=null,b=null,E=new ne(0,0,0),A=0,S=!1,w=null,C=null,U=null,N=null,L=null;const X=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let O=!1,q=0;const k=r.getParameter(r.VERSION);k.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(k)[1]),O=q>=1):k.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),O=q>=2);let H=null,K={};const W=r.getParameter(r.SCISSOR_BOX),j=r.getParameter(r.VIEWPORT),tt=new Ce().fromArray(W),Y=new Ce().fromArray(j);function ot(V,Et,lt,yt){const zt=new Uint8Array(4),kt=r.createTexture();r.bindTexture(V,kt),r.texParameteri(V,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(V,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let te=0;te<lt;te++)V===r.TEXTURE_3D||V===r.TEXTURE_2D_ARRAY?r.texImage3D(Et,0,r.RGBA,1,1,yt,0,r.RGBA,r.UNSIGNED_BYTE,zt):r.texImage2D(Et+te,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,zt);return kt}const Z={};Z[r.TEXTURE_2D]=ot(r.TEXTURE_2D,r.TEXTURE_2D,1),Z[r.TEXTURE_CUBE_MAP]=ot(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),Z[r.TEXTURE_2D_ARRAY]=ot(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),Z[r.TEXTURE_3D]=ot(r.TEXTURE_3D,r.TEXTURE_3D,1,1),i.setClear(0,0,0,1),a.setClear(1),o.setClear(0),D(r.DEPTH_TEST),a.setFunc(Di),gt(!1),Ft(Hl),D(r.CULL_FACE),I(us);function D(V){h[V]!==!0&&(r.enable(V),h[V]=!0)}function rt(V){h[V]!==!1&&(r.disable(V),h[V]=!1)}function dt(V,Et){return d[V]!==Et?(r.bindFramebuffer(V,Et),d[V]=Et,V===r.DRAW_FRAMEBUFFER&&(d[r.FRAMEBUFFER]=Et),V===r.FRAMEBUFFER&&(d[r.DRAW_FRAMEBUFFER]=Et),!0):!1}function ft(V,Et){let lt=f,yt=!1;if(V){lt=u.get(Et),lt===void 0&&(lt=[],u.set(Et,lt));const zt=V.textures;if(lt.length!==zt.length||lt[0]!==r.COLOR_ATTACHMENT0){for(let kt=0,te=zt.length;kt<te;kt++)lt[kt]=r.COLOR_ATTACHMENT0+kt;lt.length=zt.length,yt=!0}}else lt[0]!==r.BACK&&(lt[0]=r.BACK,yt=!0);yt&&r.drawBuffers(lt)}function Lt(V){return m!==V?(r.useProgram(V),m=V,!0):!1}const st={[Xs]:r.FUNC_ADD,[Ou]:r.FUNC_SUBTRACT,[Bu]:r.FUNC_REVERSE_SUBTRACT};st[Gu]=r.MIN,st[Hu]=r.MAX;const Mt={[Vu]:r.ZERO,[Wu]:r.ONE,[Xu]:r.SRC_COLOR,[pa]:r.SRC_ALPHA,[ju]:r.SRC_ALPHA_SATURATE,[Zu]:r.DST_COLOR,[qu]:r.DST_ALPHA,[Ku]:r.ONE_MINUS_SRC_COLOR,[ma]:r.ONE_MINUS_SRC_ALPHA,[$u]:r.ONE_MINUS_DST_COLOR,[Yu]:r.ONE_MINUS_DST_ALPHA,[Ju]:r.CONSTANT_COLOR,[Qu]:r.ONE_MINUS_CONSTANT_COLOR,[td]:r.CONSTANT_ALPHA,[ed]:r.ONE_MINUS_CONSTANT_ALPHA};function I(V,Et,lt,yt,zt,kt,te,fe,ve,Nt){if(V===us){_===!0&&(rt(r.BLEND),_=!1);return}if(_===!1&&(D(r.BLEND),_=!0),V!==Uu){if(V!==p||Nt!==S){if((g!==Xs||v!==Xs)&&(r.blendEquation(r.FUNC_ADD),g=Xs,v=Xs),Nt)switch(V){case Ys:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Ri:r.blendFunc(r.ONE,r.ONE);break;case Vl:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Wl:r.blendFuncSeparate(r.ZERO,r.SRC_COLOR,r.ZERO,r.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}else switch(V){case Ys:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Ri:r.blendFunc(r.SRC_ALPHA,r.ONE);break;case Vl:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Wl:r.blendFunc(r.ZERO,r.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}x=null,y=null,T=null,b=null,E.set(0,0,0),A=0,p=V,S=Nt}return}zt=zt||Et,kt=kt||lt,te=te||yt,(Et!==g||zt!==v)&&(r.blendEquationSeparate(st[Et],st[zt]),g=Et,v=zt),(lt!==x||yt!==y||kt!==T||te!==b)&&(r.blendFuncSeparate(Mt[lt],Mt[yt],Mt[kt],Mt[te]),x=lt,y=yt,T=kt,b=te),(fe.equals(E)===!1||ve!==A)&&(r.blendColor(fe.r,fe.g,fe.b,ve),E.copy(fe),A=ve),p=V,S=!1}function Rt(V,Et){V.side===Fe?rt(r.CULL_FACE):D(r.CULL_FACE);let lt=V.side===cn;Et&&(lt=!lt),gt(lt),V.blending===Ys&&V.transparent===!1?I(us):I(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),a.setFunc(V.depthFunc),a.setTest(V.depthTest),a.setMask(V.depthWrite),i.setMask(V.colorWrite);const yt=V.stencilWrite;o.setTest(yt),yt&&(o.setMask(V.stencilWriteMask),o.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),o.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),mt(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?D(r.SAMPLE_ALPHA_TO_COVERAGE):rt(r.SAMPLE_ALPHA_TO_COVERAGE)}function gt(V){w!==V&&(V?r.frontFace(r.CW):r.frontFace(r.CCW),w=V)}function Ft(V){V!==ku?(D(r.CULL_FACE),V!==C&&(V===Hl?r.cullFace(r.BACK):V===Fu?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):rt(r.CULL_FACE),C=V}function at(V){V!==U&&(O&&r.lineWidth(V),U=V)}function mt(V,Et,lt){V?(D(r.POLYGON_OFFSET_FILL),(N!==Et||L!==lt)&&(r.polygonOffset(Et,lt),N=Et,L=lt)):rt(r.POLYGON_OFFSET_FILL)}function bt(V){V?D(r.SCISSOR_TEST):rt(r.SCISSOR_TEST)}function R(V){V===void 0&&(V=r.TEXTURE0+X-1),H!==V&&(r.activeTexture(V),H=V)}function M(V,Et,lt){lt===void 0&&(H===null?lt=r.TEXTURE0+X-1:lt=H);let yt=K[lt];yt===void 0&&(yt={type:void 0,texture:void 0},K[lt]=yt),(yt.type!==V||yt.texture!==Et)&&(H!==lt&&(r.activeTexture(lt),H=lt),r.bindTexture(V,Et||Z[V]),yt.type=V,yt.texture=Et)}function z(){const V=K[H];V!==void 0&&V.type!==void 0&&(r.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function $(){try{r.compressedTexImage2D.apply(r,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ut(){try{r.compressedTexImage3D.apply(r,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function B(){try{r.texSubImage2D.apply(r,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function _t(){try{r.texSubImage3D.apply(r,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function wt(){try{r.compressedTexSubImage2D.apply(r,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Pt(){try{r.compressedTexSubImage3D.apply(r,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function $t(){try{r.texStorage2D.apply(r,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Tt(){try{r.texStorage3D.apply(r,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Ut(){try{r.texImage2D.apply(r,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Ht(){try{r.texImage3D.apply(r,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function St(V){tt.equals(V)===!1&&(r.scissor(V.x,V.y,V.z,V.w),tt.copy(V))}function J(V){Y.equals(V)===!1&&(r.viewport(V.x,V.y,V.z,V.w),Y.copy(V))}function Dt(V,Et){let lt=c.get(Et);lt===void 0&&(lt=new WeakMap,c.set(Et,lt));let yt=lt.get(V);yt===void 0&&(yt=r.getUniformBlockIndex(Et,V.name),lt.set(V,yt))}function Bt(V,Et){const yt=c.get(Et).get(V);l.get(Et)!==yt&&(r.uniformBlockBinding(Et,yt,V.__bindingPointIndex),l.set(Et,yt))}function Zt(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),a.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),h={},H=null,K={},d={},u=new WeakMap,f=[],m=null,_=!1,p=null,g=null,x=null,y=null,v=null,T=null,b=null,E=new ne(0,0,0),A=0,S=!1,w=null,C=null,U=null,N=null,L=null,tt.set(0,0,r.canvas.width,r.canvas.height),Y.set(0,0,r.canvas.width,r.canvas.height),i.reset(),a.reset(),o.reset()}return{buffers:{color:i,depth:a,stencil:o},enable:D,disable:rt,bindFramebuffer:dt,drawBuffers:ft,useProgram:Lt,setBlending:I,setMaterial:Rt,setFlipSided:gt,setCullFace:Ft,setLineWidth:at,setPolygonOffset:mt,setScissorTest:bt,activeTexture:R,bindTexture:M,unbindTexture:z,compressedTexImage2D:$,compressedTexImage3D:ut,texImage2D:Ut,texImage3D:Ht,updateUBOMapping:Dt,uniformBlockBinding:Bt,texStorage2D:$t,texStorage3D:Tt,texSubImage2D:B,texSubImage3D:_t,compressedTexSubImage2D:wt,compressedTexSubImage3D:Pt,scissor:St,viewport:J,reset:Zt}}function Fc(r,t,e,n){const s=_g(n);switch(e){case Yh:return r*t;case $h:return r*t;case jh:return r*t*2;case pl:return r*t/s.components*s.byteLength;case ml:return r*t/s.components*s.byteLength;case Jh:return r*t*2/s.components*s.byteLength;case gl:return r*t*2/s.components*s.byteLength;case Zh:return r*t*3/s.components*s.byteLength;case On:return r*t*4/s.components*s.byteLength;case _l:return r*t*4/s.components*s.byteLength;case oo:case ao:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case lo:case co:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Aa:case Pa:return Math.max(r,16)*Math.max(t,8)/4;case Ea:case Ca:return Math.max(r,8)*Math.max(t,8)/2;case Ra:case Da:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case Ia:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case za:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case La:return Math.floor((r+4)/5)*Math.floor((t+3)/4)*16;case Na:return Math.floor((r+4)/5)*Math.floor((t+4)/5)*16;case ka:return Math.floor((r+5)/6)*Math.floor((t+4)/5)*16;case Fa:return Math.floor((r+5)/6)*Math.floor((t+5)/6)*16;case Ua:return Math.floor((r+7)/8)*Math.floor((t+4)/5)*16;case Oa:return Math.floor((r+7)/8)*Math.floor((t+5)/6)*16;case Ba:return Math.floor((r+7)/8)*Math.floor((t+7)/8)*16;case Ga:return Math.floor((r+9)/10)*Math.floor((t+4)/5)*16;case Ha:return Math.floor((r+9)/10)*Math.floor((t+5)/6)*16;case Va:return Math.floor((r+9)/10)*Math.floor((t+7)/8)*16;case Wa:return Math.floor((r+9)/10)*Math.floor((t+9)/10)*16;case Xa:return Math.floor((r+11)/12)*Math.floor((t+9)/10)*16;case Ka:return Math.floor((r+11)/12)*Math.floor((t+11)/12)*16;case ho:case qa:case Ya:return Math.ceil(r/4)*Math.ceil(t/4)*16;case Qh:case Za:return Math.ceil(r/4)*Math.ceil(t/4)*8;case $a:case ja:return Math.ceil(r/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function _g(r){switch(r){case gs:case Xh:return{byteLength:1,components:1};case _r:case Kh:case ds:return{byteLength:2,components:1};case dl:case fl:return{byteLength:2,components:4};case $s:case ul:case Zn:return{byteLength:4,components:1};case qh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)}function vg(r,t,e,n,s,i,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new xt,h=new WeakMap;let d;const u=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(R,M){return f?new OffscreenCanvas(R,M):vr("canvas")}function _(R,M,z){let $=1;const ut=bt(R);if((ut.width>z||ut.height>z)&&($=z/Math.max(ut.width,ut.height)),$<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const B=Math.floor($*ut.width),_t=Math.floor($*ut.height);d===void 0&&(d=m(B,_t));const wt=M?m(B,_t):d;return wt.width=B,wt.height=_t,wt.getContext("2d").drawImage(R,0,0,B,_t),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ut.width+"x"+ut.height+") to ("+B+"x"+_t+")."),wt}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ut.width+"x"+ut.height+")."),R;return R}function p(R){return R.generateMipmaps}function g(R){r.generateMipmap(R)}function x(R){return R.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?r.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function y(R,M,z,$,ut=!1){if(R!==null){if(r[R]!==void 0)return r[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let B=M;if(M===r.RED&&(z===r.FLOAT&&(B=r.R32F),z===r.HALF_FLOAT&&(B=r.R16F),z===r.UNSIGNED_BYTE&&(B=r.R8)),M===r.RED_INTEGER&&(z===r.UNSIGNED_BYTE&&(B=r.R8UI),z===r.UNSIGNED_SHORT&&(B=r.R16UI),z===r.UNSIGNED_INT&&(B=r.R32UI),z===r.BYTE&&(B=r.R8I),z===r.SHORT&&(B=r.R16I),z===r.INT&&(B=r.R32I)),M===r.RG&&(z===r.FLOAT&&(B=r.RG32F),z===r.HALF_FLOAT&&(B=r.RG16F),z===r.UNSIGNED_BYTE&&(B=r.RG8)),M===r.RG_INTEGER&&(z===r.UNSIGNED_BYTE&&(B=r.RG8UI),z===r.UNSIGNED_SHORT&&(B=r.RG16UI),z===r.UNSIGNED_INT&&(B=r.RG32UI),z===r.BYTE&&(B=r.RG8I),z===r.SHORT&&(B=r.RG16I),z===r.INT&&(B=r.RG32I)),M===r.RGB_INTEGER&&(z===r.UNSIGNED_BYTE&&(B=r.RGB8UI),z===r.UNSIGNED_SHORT&&(B=r.RGB16UI),z===r.UNSIGNED_INT&&(B=r.RGB32UI),z===r.BYTE&&(B=r.RGB8I),z===r.SHORT&&(B=r.RGB16I),z===r.INT&&(B=r.RGB32I)),M===r.RGBA_INTEGER&&(z===r.UNSIGNED_BYTE&&(B=r.RGBA8UI),z===r.UNSIGNED_SHORT&&(B=r.RGBA16UI),z===r.UNSIGNED_INT&&(B=r.RGBA32UI),z===r.BYTE&&(B=r.RGBA8I),z===r.SHORT&&(B=r.RGBA16I),z===r.INT&&(B=r.RGBA32I)),M===r.RGB&&z===r.UNSIGNED_INT_5_9_9_9_REV&&(B=r.RGB9_E5),M===r.RGBA){const _t=ut?xo:ge.getTransfer($);z===r.FLOAT&&(B=r.RGBA32F),z===r.HALF_FLOAT&&(B=r.RGBA16F),z===r.UNSIGNED_BYTE&&(B=_t===Ee?r.SRGB8_ALPHA8:r.RGBA8),z===r.UNSIGNED_SHORT_4_4_4_4&&(B=r.RGBA4),z===r.UNSIGNED_SHORT_5_5_5_1&&(B=r.RGB5_A1)}return(B===r.R16F||B===r.R32F||B===r.RG16F||B===r.RG32F||B===r.RGBA16F||B===r.RGBA32F)&&t.get("EXT_color_buffer_float"),B}function v(R,M){let z;return R?M===null||M===$s||M===Li?z=r.DEPTH24_STENCIL8:M===Zn?z=r.DEPTH32F_STENCIL8:M===_r&&(z=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===$s||M===Li?z=r.DEPTH_COMPONENT24:M===Zn?z=r.DEPTH_COMPONENT32F:M===_r&&(z=r.DEPTH_COMPONENT16),z}function T(R,M){return p(R)===!0||R.isFramebufferTexture&&R.minFilter!==An&&R.minFilter!==Un?Math.log2(Math.max(M.width,M.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?M.mipmaps.length:1}function b(R){const M=R.target;M.removeEventListener("dispose",b),A(M),M.isVideoTexture&&h.delete(M)}function E(R){const M=R.target;M.removeEventListener("dispose",E),w(M)}function A(R){const M=n.get(R);if(M.__webglInit===void 0)return;const z=R.source,$=u.get(z);if($){const ut=$[M.__cacheKey];ut.usedTimes--,ut.usedTimes===0&&S(R),Object.keys($).length===0&&u.delete(z)}n.remove(R)}function S(R){const M=n.get(R);r.deleteTexture(M.__webglTexture);const z=R.source,$=u.get(z);delete $[M.__cacheKey],a.memory.textures--}function w(R){const M=n.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),n.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(M.__webglFramebuffer[$]))for(let ut=0;ut<M.__webglFramebuffer[$].length;ut++)r.deleteFramebuffer(M.__webglFramebuffer[$][ut]);else r.deleteFramebuffer(M.__webglFramebuffer[$]);M.__webglDepthbuffer&&r.deleteRenderbuffer(M.__webglDepthbuffer[$])}else{if(Array.isArray(M.__webglFramebuffer))for(let $=0;$<M.__webglFramebuffer.length;$++)r.deleteFramebuffer(M.__webglFramebuffer[$]);else r.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&r.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&r.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let $=0;$<M.__webglColorRenderbuffer.length;$++)M.__webglColorRenderbuffer[$]&&r.deleteRenderbuffer(M.__webglColorRenderbuffer[$]);M.__webglDepthRenderbuffer&&r.deleteRenderbuffer(M.__webglDepthRenderbuffer)}const z=R.textures;for(let $=0,ut=z.length;$<ut;$++){const B=n.get(z[$]);B.__webglTexture&&(r.deleteTexture(B.__webglTexture),a.memory.textures--),n.remove(z[$])}n.remove(R)}let C=0;function U(){C=0}function N(){const R=C;return R>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+s.maxTextures),C+=1,R}function L(R){const M=[];return M.push(R.wrapS),M.push(R.wrapT),M.push(R.wrapR||0),M.push(R.magFilter),M.push(R.minFilter),M.push(R.anisotropy),M.push(R.internalFormat),M.push(R.format),M.push(R.type),M.push(R.generateMipmaps),M.push(R.premultiplyAlpha),M.push(R.flipY),M.push(R.unpackAlignment),M.push(R.colorSpace),M.join()}function X(R,M){const z=n.get(R);if(R.isVideoTexture&&at(R),R.isRenderTargetTexture===!1&&R.version>0&&z.__version!==R.version){const $=R.image;if($===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(z,R,M);return}}e.bindTexture(r.TEXTURE_2D,z.__webglTexture,r.TEXTURE0+M)}function O(R,M){const z=n.get(R);if(R.version>0&&z.__version!==R.version){Y(z,R,M);return}e.bindTexture(r.TEXTURE_2D_ARRAY,z.__webglTexture,r.TEXTURE0+M)}function q(R,M){const z=n.get(R);if(R.version>0&&z.__version!==R.version){Y(z,R,M);return}e.bindTexture(r.TEXTURE_3D,z.__webglTexture,r.TEXTURE0+M)}function k(R,M){const z=n.get(R);if(R.version>0&&z.__version!==R.version){ot(z,R,M);return}e.bindTexture(r.TEXTURE_CUBE_MAP,z.__webglTexture,r.TEXTURE0+M)}const H={[Ve]:r.REPEAT,[Ps]:r.CLAMP_TO_EDGE,[Ta]:r.MIRRORED_REPEAT},K={[An]:r.NEAREST,[rd]:r.NEAREST_MIPMAP_NEAREST,[Er]:r.NEAREST_MIPMAP_LINEAR,[Un]:r.LINEAR,[To]:r.LINEAR_MIPMAP_NEAREST,[Rs]:r.LINEAR_MIPMAP_LINEAR},W={[cd]:r.NEVER,[md]:r.ALWAYS,[hd]:r.LESS,[eu]:r.LEQUAL,[ud]:r.EQUAL,[pd]:r.GEQUAL,[dd]:r.GREATER,[fd]:r.NOTEQUAL};function j(R,M){if(M.type===Zn&&t.has("OES_texture_float_linear")===!1&&(M.magFilter===Un||M.magFilter===To||M.magFilter===Er||M.magFilter===Rs||M.minFilter===Un||M.minFilter===To||M.minFilter===Er||M.minFilter===Rs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(R,r.TEXTURE_WRAP_S,H[M.wrapS]),r.texParameteri(R,r.TEXTURE_WRAP_T,H[M.wrapT]),(R===r.TEXTURE_3D||R===r.TEXTURE_2D_ARRAY)&&r.texParameteri(R,r.TEXTURE_WRAP_R,H[M.wrapR]),r.texParameteri(R,r.TEXTURE_MAG_FILTER,K[M.magFilter]),r.texParameteri(R,r.TEXTURE_MIN_FILTER,K[M.minFilter]),M.compareFunction&&(r.texParameteri(R,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(R,r.TEXTURE_COMPARE_FUNC,W[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===An||M.minFilter!==Er&&M.minFilter!==Rs||M.type===Zn&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){const z=t.get("EXT_texture_filter_anisotropic");r.texParameterf(R,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function tt(R,M){let z=!1;R.__webglInit===void 0&&(R.__webglInit=!0,M.addEventListener("dispose",b));const $=M.source;let ut=u.get($);ut===void 0&&(ut={},u.set($,ut));const B=L(M);if(B!==R.__cacheKey){ut[B]===void 0&&(ut[B]={texture:r.createTexture(),usedTimes:0},a.memory.textures++,z=!0),ut[B].usedTimes++;const _t=ut[R.__cacheKey];_t!==void 0&&(ut[R.__cacheKey].usedTimes--,_t.usedTimes===0&&S(M)),R.__cacheKey=B,R.__webglTexture=ut[B].texture}return z}function Y(R,M,z){let $=r.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&($=r.TEXTURE_2D_ARRAY),M.isData3DTexture&&($=r.TEXTURE_3D);const ut=tt(R,M),B=M.source;e.bindTexture($,R.__webglTexture,r.TEXTURE0+z);const _t=n.get(B);if(B.version!==_t.__version||ut===!0){e.activeTexture(r.TEXTURE0+z);const wt=ge.getPrimaries(ge.workingColorSpace),Pt=M.colorSpace===cs?null:ge.getPrimaries(M.colorSpace),$t=M.colorSpace===cs||wt===Pt?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,M.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,M.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,$t);let Tt=_(M.image,!1,s.maxTextureSize);Tt=mt(M,Tt);const Ut=i.convert(M.format,M.colorSpace),Ht=i.convert(M.type);let St=y(M.internalFormat,Ut,Ht,M.colorSpace,M.isVideoTexture);j($,M);let J;const Dt=M.mipmaps,Bt=M.isVideoTexture!==!0,Zt=_t.__version===void 0||ut===!0,V=B.dataReady,Et=T(M,Tt);if(M.isDepthTexture)St=v(M.format===Ni,M.type),Zt&&(Bt?e.texStorage2D(r.TEXTURE_2D,1,St,Tt.width,Tt.height):e.texImage2D(r.TEXTURE_2D,0,St,Tt.width,Tt.height,0,Ut,Ht,null));else if(M.isDataTexture)if(Dt.length>0){Bt&&Zt&&e.texStorage2D(r.TEXTURE_2D,Et,St,Dt[0].width,Dt[0].height);for(let lt=0,yt=Dt.length;lt<yt;lt++)J=Dt[lt],Bt?V&&e.texSubImage2D(r.TEXTURE_2D,lt,0,0,J.width,J.height,Ut,Ht,J.data):e.texImage2D(r.TEXTURE_2D,lt,St,J.width,J.height,0,Ut,Ht,J.data);M.generateMipmaps=!1}else Bt?(Zt&&e.texStorage2D(r.TEXTURE_2D,Et,St,Tt.width,Tt.height),V&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,Tt.width,Tt.height,Ut,Ht,Tt.data)):e.texImage2D(r.TEXTURE_2D,0,St,Tt.width,Tt.height,0,Ut,Ht,Tt.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){Bt&&Zt&&e.texStorage3D(r.TEXTURE_2D_ARRAY,Et,St,Dt[0].width,Dt[0].height,Tt.depth);for(let lt=0,yt=Dt.length;lt<yt;lt++)if(J=Dt[lt],M.format!==On)if(Ut!==null)if(Bt){if(V)if(M.layerUpdates.size>0){const zt=Fc(J.width,J.height,M.format,M.type);for(const kt of M.layerUpdates){const te=J.data.subarray(kt*zt/J.data.BYTES_PER_ELEMENT,(kt+1)*zt/J.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,lt,0,0,kt,J.width,J.height,1,Ut,te)}M.clearLayerUpdates()}else e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,lt,0,0,0,J.width,J.height,Tt.depth,Ut,J.data)}else e.compressedTexImage3D(r.TEXTURE_2D_ARRAY,lt,St,J.width,J.height,Tt.depth,0,J.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Bt?V&&e.texSubImage3D(r.TEXTURE_2D_ARRAY,lt,0,0,0,J.width,J.height,Tt.depth,Ut,Ht,J.data):e.texImage3D(r.TEXTURE_2D_ARRAY,lt,St,J.width,J.height,Tt.depth,0,Ut,Ht,J.data)}else{Bt&&Zt&&e.texStorage2D(r.TEXTURE_2D,Et,St,Dt[0].width,Dt[0].height);for(let lt=0,yt=Dt.length;lt<yt;lt++)J=Dt[lt],M.format!==On?Ut!==null?Bt?V&&e.compressedTexSubImage2D(r.TEXTURE_2D,lt,0,0,J.width,J.height,Ut,J.data):e.compressedTexImage2D(r.TEXTURE_2D,lt,St,J.width,J.height,0,J.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Bt?V&&e.texSubImage2D(r.TEXTURE_2D,lt,0,0,J.width,J.height,Ut,Ht,J.data):e.texImage2D(r.TEXTURE_2D,lt,St,J.width,J.height,0,Ut,Ht,J.data)}else if(M.isDataArrayTexture)if(Bt){if(Zt&&e.texStorage3D(r.TEXTURE_2D_ARRAY,Et,St,Tt.width,Tt.height,Tt.depth),V)if(M.layerUpdates.size>0){const lt=Fc(Tt.width,Tt.height,M.format,M.type);for(const yt of M.layerUpdates){const zt=Tt.data.subarray(yt*lt/Tt.data.BYTES_PER_ELEMENT,(yt+1)*lt/Tt.data.BYTES_PER_ELEMENT);e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,yt,Tt.width,Tt.height,1,Ut,Ht,zt)}M.clearLayerUpdates()}else e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,Tt.width,Tt.height,Tt.depth,Ut,Ht,Tt.data)}else e.texImage3D(r.TEXTURE_2D_ARRAY,0,St,Tt.width,Tt.height,Tt.depth,0,Ut,Ht,Tt.data);else if(M.isData3DTexture)Bt?(Zt&&e.texStorage3D(r.TEXTURE_3D,Et,St,Tt.width,Tt.height,Tt.depth),V&&e.texSubImage3D(r.TEXTURE_3D,0,0,0,0,Tt.width,Tt.height,Tt.depth,Ut,Ht,Tt.data)):e.texImage3D(r.TEXTURE_3D,0,St,Tt.width,Tt.height,Tt.depth,0,Ut,Ht,Tt.data);else if(M.isFramebufferTexture){if(Zt)if(Bt)e.texStorage2D(r.TEXTURE_2D,Et,St,Tt.width,Tt.height);else{let lt=Tt.width,yt=Tt.height;for(let zt=0;zt<Et;zt++)e.texImage2D(r.TEXTURE_2D,zt,St,lt,yt,0,Ut,Ht,null),lt>>=1,yt>>=1}}else if(Dt.length>0){if(Bt&&Zt){const lt=bt(Dt[0]);e.texStorage2D(r.TEXTURE_2D,Et,St,lt.width,lt.height)}for(let lt=0,yt=Dt.length;lt<yt;lt++)J=Dt[lt],Bt?V&&e.texSubImage2D(r.TEXTURE_2D,lt,0,0,Ut,Ht,J):e.texImage2D(r.TEXTURE_2D,lt,St,Ut,Ht,J);M.generateMipmaps=!1}else if(Bt){if(Zt){const lt=bt(Tt);e.texStorage2D(r.TEXTURE_2D,Et,St,lt.width,lt.height)}V&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,Ut,Ht,Tt)}else e.texImage2D(r.TEXTURE_2D,0,St,Ut,Ht,Tt);p(M)&&g($),_t.__version=B.version,M.onUpdate&&M.onUpdate(M)}R.__version=M.version}function ot(R,M,z){if(M.image.length!==6)return;const $=tt(R,M),ut=M.source;e.bindTexture(r.TEXTURE_CUBE_MAP,R.__webglTexture,r.TEXTURE0+z);const B=n.get(ut);if(ut.version!==B.__version||$===!0){e.activeTexture(r.TEXTURE0+z);const _t=ge.getPrimaries(ge.workingColorSpace),wt=M.colorSpace===cs?null:ge.getPrimaries(M.colorSpace),Pt=M.colorSpace===cs||_t===wt?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,M.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,M.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pt);const $t=M.isCompressedTexture||M.image[0].isCompressedTexture,Tt=M.image[0]&&M.image[0].isDataTexture,Ut=[];for(let yt=0;yt<6;yt++)!$t&&!Tt?Ut[yt]=_(M.image[yt],!0,s.maxCubemapSize):Ut[yt]=Tt?M.image[yt].image:M.image[yt],Ut[yt]=mt(M,Ut[yt]);const Ht=Ut[0],St=i.convert(M.format,M.colorSpace),J=i.convert(M.type),Dt=y(M.internalFormat,St,J,M.colorSpace),Bt=M.isVideoTexture!==!0,Zt=B.__version===void 0||$===!0,V=ut.dataReady;let Et=T(M,Ht);j(r.TEXTURE_CUBE_MAP,M);let lt;if($t){Bt&&Zt&&e.texStorage2D(r.TEXTURE_CUBE_MAP,Et,Dt,Ht.width,Ht.height);for(let yt=0;yt<6;yt++){lt=Ut[yt].mipmaps;for(let zt=0;zt<lt.length;zt++){const kt=lt[zt];M.format!==On?St!==null?Bt?V&&e.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+yt,zt,0,0,kt.width,kt.height,St,kt.data):e.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+yt,zt,Dt,kt.width,kt.height,0,kt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Bt?V&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+yt,zt,0,0,kt.width,kt.height,St,J,kt.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+yt,zt,Dt,kt.width,kt.height,0,St,J,kt.data)}}}else{if(lt=M.mipmaps,Bt&&Zt){lt.length>0&&Et++;const yt=bt(Ut[0]);e.texStorage2D(r.TEXTURE_CUBE_MAP,Et,Dt,yt.width,yt.height)}for(let yt=0;yt<6;yt++)if(Tt){Bt?V&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,0,0,Ut[yt].width,Ut[yt].height,St,J,Ut[yt].data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,Dt,Ut[yt].width,Ut[yt].height,0,St,J,Ut[yt].data);for(let zt=0;zt<lt.length;zt++){const te=lt[zt].image[yt].image;Bt?V&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+yt,zt+1,0,0,te.width,te.height,St,J,te.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+yt,zt+1,Dt,te.width,te.height,0,St,J,te.data)}}else{Bt?V&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,0,0,St,J,Ut[yt]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,Dt,St,J,Ut[yt]);for(let zt=0;zt<lt.length;zt++){const kt=lt[zt];Bt?V&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+yt,zt+1,0,0,St,J,kt.image[yt]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+yt,zt+1,Dt,St,J,kt.image[yt])}}}p(M)&&g(r.TEXTURE_CUBE_MAP),B.__version=ut.version,M.onUpdate&&M.onUpdate(M)}R.__version=M.version}function Z(R,M,z,$,ut,B){const _t=i.convert(z.format,z.colorSpace),wt=i.convert(z.type),Pt=y(z.internalFormat,_t,wt,z.colorSpace),$t=n.get(M),Tt=n.get(z);if(Tt.__renderTarget=M,!$t.__hasExternalTextures){const Ut=Math.max(1,M.width>>B),Ht=Math.max(1,M.height>>B);ut===r.TEXTURE_3D||ut===r.TEXTURE_2D_ARRAY?e.texImage3D(ut,B,Pt,Ut,Ht,M.depth,0,_t,wt,null):e.texImage2D(ut,B,Pt,Ut,Ht,0,_t,wt,null)}e.bindFramebuffer(r.FRAMEBUFFER,R),Ft(M)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,$,ut,Tt.__webglTexture,0,gt(M)):(ut===r.TEXTURE_2D||ut>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&ut<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,$,ut,Tt.__webglTexture,B),e.bindFramebuffer(r.FRAMEBUFFER,null)}function D(R,M,z){if(r.bindRenderbuffer(r.RENDERBUFFER,R),M.depthBuffer){const $=M.depthTexture,ut=$&&$.isDepthTexture?$.type:null,B=v(M.stencilBuffer,ut),_t=M.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,wt=gt(M);Ft(M)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,wt,B,M.width,M.height):z?r.renderbufferStorageMultisample(r.RENDERBUFFER,wt,B,M.width,M.height):r.renderbufferStorage(r.RENDERBUFFER,B,M.width,M.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,_t,r.RENDERBUFFER,R)}else{const $=M.textures;for(let ut=0;ut<$.length;ut++){const B=$[ut],_t=i.convert(B.format,B.colorSpace),wt=i.convert(B.type),Pt=y(B.internalFormat,_t,wt,B.colorSpace),$t=gt(M);z&&Ft(M)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,$t,Pt,M.width,M.height):Ft(M)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,$t,Pt,M.width,M.height):r.renderbufferStorage(r.RENDERBUFFER,Pt,M.width,M.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function rt(R,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(r.FRAMEBUFFER,R),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const $=n.get(M.depthTexture);$.__renderTarget=M,(!$.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),X(M.depthTexture,0);const ut=$.__webglTexture,B=gt(M);if(M.depthTexture.format===Si)Ft(M)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,ut,0,B):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,ut,0);else if(M.depthTexture.format===Ni)Ft(M)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,ut,0,B):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,ut,0);else throw new Error("Unknown depthTexture format")}function dt(R){const M=n.get(R),z=R.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==R.depthTexture){const $=R.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),$){const ut=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,$.removeEventListener("dispose",ut)};$.addEventListener("dispose",ut),M.__depthDisposeCallback=ut}M.__boundDepthTexture=$}if(R.depthTexture&&!M.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");rt(M.__webglFramebuffer,R)}else if(z){M.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(e.bindFramebuffer(r.FRAMEBUFFER,M.__webglFramebuffer[$]),M.__webglDepthbuffer[$]===void 0)M.__webglDepthbuffer[$]=r.createRenderbuffer(),D(M.__webglDepthbuffer[$],R,!1);else{const ut=R.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,B=M.__webglDepthbuffer[$];r.bindRenderbuffer(r.RENDERBUFFER,B),r.framebufferRenderbuffer(r.FRAMEBUFFER,ut,r.RENDERBUFFER,B)}}else if(e.bindFramebuffer(r.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=r.createRenderbuffer(),D(M.__webglDepthbuffer,R,!1);else{const $=R.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ut=M.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,ut),r.framebufferRenderbuffer(r.FRAMEBUFFER,$,r.RENDERBUFFER,ut)}e.bindFramebuffer(r.FRAMEBUFFER,null)}function ft(R,M,z){const $=n.get(R);M!==void 0&&Z($.__webglFramebuffer,R,R.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),z!==void 0&&dt(R)}function Lt(R){const M=R.texture,z=n.get(R),$=n.get(M);R.addEventListener("dispose",E);const ut=R.textures,B=R.isWebGLCubeRenderTarget===!0,_t=ut.length>1;if(_t||($.__webglTexture===void 0&&($.__webglTexture=r.createTexture()),$.__version=M.version,a.memory.textures++),B){z.__webglFramebuffer=[];for(let wt=0;wt<6;wt++)if(M.mipmaps&&M.mipmaps.length>0){z.__webglFramebuffer[wt]=[];for(let Pt=0;Pt<M.mipmaps.length;Pt++)z.__webglFramebuffer[wt][Pt]=r.createFramebuffer()}else z.__webglFramebuffer[wt]=r.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){z.__webglFramebuffer=[];for(let wt=0;wt<M.mipmaps.length;wt++)z.__webglFramebuffer[wt]=r.createFramebuffer()}else z.__webglFramebuffer=r.createFramebuffer();if(_t)for(let wt=0,Pt=ut.length;wt<Pt;wt++){const $t=n.get(ut[wt]);$t.__webglTexture===void 0&&($t.__webglTexture=r.createTexture(),a.memory.textures++)}if(R.samples>0&&Ft(R)===!1){z.__webglMultisampledFramebuffer=r.createFramebuffer(),z.__webglColorRenderbuffer=[],e.bindFramebuffer(r.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let wt=0;wt<ut.length;wt++){const Pt=ut[wt];z.__webglColorRenderbuffer[wt]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,z.__webglColorRenderbuffer[wt]);const $t=i.convert(Pt.format,Pt.colorSpace),Tt=i.convert(Pt.type),Ut=y(Pt.internalFormat,$t,Tt,Pt.colorSpace,R.isXRRenderTarget===!0),Ht=gt(R);r.renderbufferStorageMultisample(r.RENDERBUFFER,Ht,Ut,R.width,R.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+wt,r.RENDERBUFFER,z.__webglColorRenderbuffer[wt])}r.bindRenderbuffer(r.RENDERBUFFER,null),R.depthBuffer&&(z.__webglDepthRenderbuffer=r.createRenderbuffer(),D(z.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(r.FRAMEBUFFER,null)}}if(B){e.bindTexture(r.TEXTURE_CUBE_MAP,$.__webglTexture),j(r.TEXTURE_CUBE_MAP,M);for(let wt=0;wt<6;wt++)if(M.mipmaps&&M.mipmaps.length>0)for(let Pt=0;Pt<M.mipmaps.length;Pt++)Z(z.__webglFramebuffer[wt][Pt],R,M,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Pt);else Z(z.__webglFramebuffer[wt],R,M,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0);p(M)&&g(r.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(_t){for(let wt=0,Pt=ut.length;wt<Pt;wt++){const $t=ut[wt],Tt=n.get($t);e.bindTexture(r.TEXTURE_2D,Tt.__webglTexture),j(r.TEXTURE_2D,$t),Z(z.__webglFramebuffer,R,$t,r.COLOR_ATTACHMENT0+wt,r.TEXTURE_2D,0),p($t)&&g(r.TEXTURE_2D)}e.unbindTexture()}else{let wt=r.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(wt=R.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(wt,$.__webglTexture),j(wt,M),M.mipmaps&&M.mipmaps.length>0)for(let Pt=0;Pt<M.mipmaps.length;Pt++)Z(z.__webglFramebuffer[Pt],R,M,r.COLOR_ATTACHMENT0,wt,Pt);else Z(z.__webglFramebuffer,R,M,r.COLOR_ATTACHMENT0,wt,0);p(M)&&g(wt),e.unbindTexture()}R.depthBuffer&&dt(R)}function st(R){const M=R.textures;for(let z=0,$=M.length;z<$;z++){const ut=M[z];if(p(ut)){const B=x(R),_t=n.get(ut).__webglTexture;e.bindTexture(B,_t),g(B),e.unbindTexture()}}}const Mt=[],I=[];function Rt(R){if(R.samples>0){if(Ft(R)===!1){const M=R.textures,z=R.width,$=R.height;let ut=r.COLOR_BUFFER_BIT;const B=R.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,_t=n.get(R),wt=M.length>1;if(wt)for(let Pt=0;Pt<M.length;Pt++)e.bindFramebuffer(r.FRAMEBUFFER,_t.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Pt,r.RENDERBUFFER,null),e.bindFramebuffer(r.FRAMEBUFFER,_t.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Pt,r.TEXTURE_2D,null,0);e.bindFramebuffer(r.READ_FRAMEBUFFER,_t.__webglMultisampledFramebuffer),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,_t.__webglFramebuffer);for(let Pt=0;Pt<M.length;Pt++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(ut|=r.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(ut|=r.STENCIL_BUFFER_BIT)),wt){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,_t.__webglColorRenderbuffer[Pt]);const $t=n.get(M[Pt]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,$t,0)}r.blitFramebuffer(0,0,z,$,0,0,z,$,ut,r.NEAREST),l===!0&&(Mt.length=0,I.length=0,Mt.push(r.COLOR_ATTACHMENT0+Pt),R.depthBuffer&&R.resolveDepthBuffer===!1&&(Mt.push(B),I.push(B),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,I)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,Mt))}if(e.bindFramebuffer(r.READ_FRAMEBUFFER,null),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),wt)for(let Pt=0;Pt<M.length;Pt++){e.bindFramebuffer(r.FRAMEBUFFER,_t.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Pt,r.RENDERBUFFER,_t.__webglColorRenderbuffer[Pt]);const $t=n.get(M[Pt]).__webglTexture;e.bindFramebuffer(r.FRAMEBUFFER,_t.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Pt,r.TEXTURE_2D,$t,0)}e.bindFramebuffer(r.DRAW_FRAMEBUFFER,_t.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&l){const M=R.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[M])}}}function gt(R){return Math.min(s.maxSamples,R.samples)}function Ft(R){const M=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function at(R){const M=a.render.frame;h.get(R)!==M&&(h.set(R,M),R.update())}function mt(R,M){const z=R.colorSpace,$=R.format,ut=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||z!==Bi&&z!==cs&&(ge.getTransfer(z)===Ee?($!==On||ut!==gs)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),M}function bt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=N,this.resetTextureUnits=U,this.setTexture2D=X,this.setTexture2DArray=O,this.setTexture3D=q,this.setTextureCube=k,this.rebindTextures=ft,this.setupRenderTarget=Lt,this.updateRenderTargetMipmap=st,this.updateMultisampleRenderTarget=Rt,this.setupDepthRenderbuffer=dt,this.setupFrameBufferTexture=Z,this.useMultisampledRTT=Ft}function xg(r,t){function e(n,s=cs){let i;const a=ge.getTransfer(s);if(n===gs)return r.UNSIGNED_BYTE;if(n===dl)return r.UNSIGNED_SHORT_4_4_4_4;if(n===fl)return r.UNSIGNED_SHORT_5_5_5_1;if(n===qh)return r.UNSIGNED_INT_5_9_9_9_REV;if(n===Xh)return r.BYTE;if(n===Kh)return r.SHORT;if(n===_r)return r.UNSIGNED_SHORT;if(n===ul)return r.INT;if(n===$s)return r.UNSIGNED_INT;if(n===Zn)return r.FLOAT;if(n===ds)return r.HALF_FLOAT;if(n===Yh)return r.ALPHA;if(n===Zh)return r.RGB;if(n===On)return r.RGBA;if(n===$h)return r.LUMINANCE;if(n===jh)return r.LUMINANCE_ALPHA;if(n===Si)return r.DEPTH_COMPONENT;if(n===Ni)return r.DEPTH_STENCIL;if(n===pl)return r.RED;if(n===ml)return r.RED_INTEGER;if(n===Jh)return r.RG;if(n===gl)return r.RG_INTEGER;if(n===_l)return r.RGBA_INTEGER;if(n===oo||n===ao||n===lo||n===co)if(a===Ee)if(i=t.get("WEBGL_compressed_texture_s3tc_srgb"),i!==null){if(n===oo)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ao)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===lo)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===co)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(i=t.get("WEBGL_compressed_texture_s3tc"),i!==null){if(n===oo)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ao)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===lo)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===co)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ea||n===Aa||n===Ca||n===Pa)if(i=t.get("WEBGL_compressed_texture_pvrtc"),i!==null){if(n===Ea)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Aa)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ca)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Pa)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ra||n===Da||n===Ia)if(i=t.get("WEBGL_compressed_texture_etc"),i!==null){if(n===Ra||n===Da)return a===Ee?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===Ia)return a===Ee?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===za||n===La||n===Na||n===ka||n===Fa||n===Ua||n===Oa||n===Ba||n===Ga||n===Ha||n===Va||n===Wa||n===Xa||n===Ka)if(i=t.get("WEBGL_compressed_texture_astc"),i!==null){if(n===za)return a===Ee?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===La)return a===Ee?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Na)return a===Ee?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ka)return a===Ee?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Fa)return a===Ee?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ua)return a===Ee?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Oa)return a===Ee?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ba)return a===Ee?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ga)return a===Ee?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ha)return a===Ee?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Va)return a===Ee?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Wa)return a===Ee?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Xa)return a===Ee?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ka)return a===Ee?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ho||n===qa||n===Ya)if(i=t.get("EXT_texture_compression_bptc"),i!==null){if(n===ho)return a===Ee?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===qa)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ya)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Qh||n===Za||n===$a||n===ja)if(i=t.get("EXT_texture_compression_rgtc"),i!==null){if(n===ho)return i.COMPRESSED_RED_RGTC1_EXT;if(n===Za)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===$a)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ja)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Li?r.UNSIGNED_INT_24_8:r[n]!==void 0?r[n]:null}return{convert:e}}class yg extends En{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class ce extends Pe{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Mg={type:"move"};class ta{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ce,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ce,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ce,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,i=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(const _ of t.hand.values()){const p=e.getJointPose(_,n),g=this._getHandJoint(c,_);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}const h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,m=.005;c.inputState.pinching&&u>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(i=e.getPose(t.gripSpace,n),i!==null&&(l.matrix.fromArray(i.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,i.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(i.linearVelocity)):l.hasLinearVelocity=!1,i.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(i.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&i!==null&&(s=i),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Mg)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new ce;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const bg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,wg=`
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

}`;class Sg{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const s=new en,i=t.properties.get(s);i.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Se({vertexShader:bg,fragmentShader:wg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new pt(new jn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Tg extends Gi{constructor(t,e){super();const n=this;let s=null,i=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,m=null;const _=new Sg,p=e.getContextAttributes();let g=null,x=null;const y=[],v=[],T=new xt;let b=null;const E=new En;E.viewport=new Ce;const A=new En;A.viewport=new Ce;const S=[E,A],w=new yg;let C=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let ot=y[Y];return ot===void 0&&(ot=new ta,y[Y]=ot),ot.getTargetRaySpace()},this.getControllerGrip=function(Y){let ot=y[Y];return ot===void 0&&(ot=new ta,y[Y]=ot),ot.getGripSpace()},this.getHand=function(Y){let ot=y[Y];return ot===void 0&&(ot=new ta,y[Y]=ot),ot.getHandSpace()};function N(Y){const ot=v.indexOf(Y.inputSource);if(ot===-1)return;const Z=y[ot];Z!==void 0&&(Z.update(Y.inputSource,Y.frame,c||a),Z.dispatchEvent({type:Y.type,data:Y.inputSource}))}function L(){s.removeEventListener("select",N),s.removeEventListener("selectstart",N),s.removeEventListener("selectend",N),s.removeEventListener("squeeze",N),s.removeEventListener("squeezestart",N),s.removeEventListener("squeezeend",N),s.removeEventListener("end",L),s.removeEventListener("inputsourceschange",X);for(let Y=0;Y<y.length;Y++){const ot=v[Y];ot!==null&&(v[Y]=null,y[Y].disconnect(ot))}C=null,U=null,_.reset(),t.setRenderTarget(g),f=null,u=null,d=null,s=null,x=null,tt.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(T.width,T.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){i=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(g=t.getRenderTarget(),s.addEventListener("select",N),s.addEventListener("selectstart",N),s.addEventListener("selectend",N),s.addEventListener("squeeze",N),s.addEventListener("squeezestart",N),s.addEventListener("squeezeend",N),s.addEventListener("end",L),s.addEventListener("inputsourceschange",X),p.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(T),s.renderState.layers===void 0){const ot={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(s,e,ot),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),x=new Bn(f.framebufferWidth,f.framebufferHeight,{format:On,type:gs,colorSpace:t.outputColorSpace,stencilBuffer:p.stencil})}else{let ot=null,Z=null,D=null;p.depth&&(D=p.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ot=p.stencil?Ni:Si,Z=p.stencil?Li:$s);const rt={colorFormat:e.RGBA8,depthFormat:D,scaleFactor:i};d=new XRWebGLBinding(s,e),u=d.createProjectionLayer(rt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),x=new Bn(u.textureWidth,u.textureHeight,{format:On,type:gs,depthTexture:new du(u.textureWidth,u.textureHeight,Z,void 0,void 0,void 0,void 0,void 0,void 0,ot),stencilBuffer:p.stencil,colorSpace:t.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),tt.setContext(s),tt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function X(Y){for(let ot=0;ot<Y.removed.length;ot++){const Z=Y.removed[ot],D=v.indexOf(Z);D>=0&&(v[D]=null,y[D].disconnect(Z))}for(let ot=0;ot<Y.added.length;ot++){const Z=Y.added[ot];let D=v.indexOf(Z);if(D===-1){for(let dt=0;dt<y.length;dt++)if(dt>=v.length){v.push(Z),D=dt;break}else if(v[dt]===null){v[dt]=Z,D=dt;break}if(D===-1)break}const rt=y[D];rt&&rt.connect(Z)}}const O=new G,q=new G;function k(Y,ot,Z){O.setFromMatrixPosition(ot.matrixWorld),q.setFromMatrixPosition(Z.matrixWorld);const D=O.distanceTo(q),rt=ot.projectionMatrix.elements,dt=Z.projectionMatrix.elements,ft=rt[14]/(rt[10]-1),Lt=rt[14]/(rt[10]+1),st=(rt[9]+1)/rt[5],Mt=(rt[9]-1)/rt[5],I=(rt[8]-1)/rt[0],Rt=(dt[8]+1)/dt[0],gt=ft*I,Ft=ft*Rt,at=D/(-I+Rt),mt=at*-I;if(ot.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(mt),Y.translateZ(at),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),rt[10]===-1)Y.projectionMatrix.copy(ot.projectionMatrix),Y.projectionMatrixInverse.copy(ot.projectionMatrixInverse);else{const bt=ft+at,R=Lt+at,M=gt-mt,z=Ft+(D-mt),$=st*Lt/R*bt,ut=Mt*Lt/R*bt;Y.projectionMatrix.makePerspective(M,z,$,ut,bt,R),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function H(Y,ot){ot===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(ot.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let ot=Y.near,Z=Y.far;_.texture!==null&&(_.depthNear>0&&(ot=_.depthNear),_.depthFar>0&&(Z=_.depthFar)),w.near=A.near=E.near=ot,w.far=A.far=E.far=Z,(C!==w.near||U!==w.far)&&(s.updateRenderState({depthNear:w.near,depthFar:w.far}),C=w.near,U=w.far),E.layers.mask=Y.layers.mask|2,A.layers.mask=Y.layers.mask|4,w.layers.mask=E.layers.mask|A.layers.mask;const D=Y.parent,rt=w.cameras;H(w,D);for(let dt=0;dt<rt.length;dt++)H(rt[dt],D);rt.length===2?k(w,E,A):w.projectionMatrix.copy(E.projectionMatrix),K(Y,w,D)};function K(Y,ot,Z){Z===null?Y.matrix.copy(ot.matrixWorld):(Y.matrix.copy(Z.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(ot.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(ot.projectionMatrix),Y.projectionMatrixInverse.copy(ot.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Ja*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return w},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(Y){l=Y,u!==null&&(u.fixedFoveation=Y),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Y)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(w)};let W=null;function j(Y,ot){if(h=ot.getViewerPose(c||a),m=ot,h!==null){const Z=h.views;f!==null&&(t.setRenderTargetFramebuffer(x,f.framebuffer),t.setRenderTarget(x));let D=!1;Z.length!==w.cameras.length&&(w.cameras.length=0,D=!0);for(let dt=0;dt<Z.length;dt++){const ft=Z[dt];let Lt=null;if(f!==null)Lt=f.getViewport(ft);else{const Mt=d.getViewSubImage(u,ft);Lt=Mt.viewport,dt===0&&(t.setRenderTargetTextures(x,Mt.colorTexture,u.ignoreDepthValues?void 0:Mt.depthStencilTexture),t.setRenderTarget(x))}let st=S[dt];st===void 0&&(st=new En,st.layers.enable(dt),st.viewport=new Ce,S[dt]=st),st.matrix.fromArray(ft.transform.matrix),st.matrix.decompose(st.position,st.quaternion,st.scale),st.projectionMatrix.fromArray(ft.projectionMatrix),st.projectionMatrixInverse.copy(st.projectionMatrix).invert(),st.viewport.set(Lt.x,Lt.y,Lt.width,Lt.height),dt===0&&(w.matrix.copy(st.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale)),D===!0&&w.cameras.push(st)}const rt=s.enabledFeatures;if(rt&&rt.includes("depth-sensing")){const dt=d.getDepthInformation(Z[0]);dt&&dt.isValid&&dt.texture&&_.init(t,dt,s.renderState)}}for(let Z=0;Z<y.length;Z++){const D=v[Z],rt=y[Z];D!==null&&rt!==void 0&&rt.update(D,ot,c||a)}W&&W(Y,ot),ot.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ot}),m=null}const tt=new uu;tt.setAnimationLoop(j),this.setAnimationLoop=function(Y){W=Y},this.dispose=function(){}}}const Us=new Gn,Eg=new _e;function Ag(r,t){function e(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function n(p,g){g.color.getRGB(p.fogColor.value,lu(r)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function s(p,g,x,y,v){g.isMeshBasicMaterial||g.isMeshLambertMaterial?i(p,g):g.isMeshToonMaterial?(i(p,g),d(p,g)):g.isMeshPhongMaterial?(i(p,g),h(p,g)):g.isMeshStandardMaterial?(i(p,g),u(p,g),g.isMeshPhysicalMaterial&&f(p,g,v)):g.isMeshMatcapMaterial?(i(p,g),m(p,g)):g.isMeshDepthMaterial?i(p,g):g.isMeshDistanceMaterial?(i(p,g),_(p,g)):g.isMeshNormalMaterial?i(p,g):g.isLineBasicMaterial?(a(p,g),g.isLineDashedMaterial&&o(p,g)):g.isPointsMaterial?l(p,g,x,y):g.isSpriteMaterial?c(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function i(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,e(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===cn&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,e(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===cn&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,e(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,e(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);const x=t.get(g),y=x.envMap,v=x.envMapRotation;y&&(p.envMap.value=y,Us.copy(v),Us.x*=-1,Us.y*=-1,Us.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Us.y*=-1,Us.z*=-1),p.envMapRotation.value.setFromMatrix4(Eg.makeRotationFromEuler(Us)),p.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,p.aoMapTransform))}function a(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform))}function o(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function l(p,g,x,y){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*x,p.scale.value=y*.5,g.map&&(p.map.value=g.map,e(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function c(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function h(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function d(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function u(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function f(p,g,x){p.ior.value=g.ior,g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===cn&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=x.texture,p.transmissionSamplerSize.value.set(x.width,x.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,g){g.matcap&&(p.matcap.value=g.matcap)}function _(p,g){const x=t.get(g).light;p.referencePosition.value.setFromMatrixPosition(x.matrixWorld),p.nearDistance.value=x.shadow.camera.near,p.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Cg(r,t,e,n){let s={},i={},a=[];const o=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function l(x,y){const v=y.program;n.uniformBlockBinding(x,v)}function c(x,y){let v=s[x.id];v===void 0&&(m(x),v=h(x),s[x.id]=v,x.addEventListener("dispose",p));const T=y.program;n.updateUBOMapping(x,T);const b=t.render.frame;i[x.id]!==b&&(u(x),i[x.id]=b)}function h(x){const y=d();x.__bindingPointIndex=y;const v=r.createBuffer(),T=x.__size,b=x.usage;return r.bindBuffer(r.UNIFORM_BUFFER,v),r.bufferData(r.UNIFORM_BUFFER,T,b),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,y,v),v}function d(){for(let x=0;x<o;x++)if(a.indexOf(x)===-1)return a.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(x){const y=s[x.id],v=x.uniforms,T=x.__cache;r.bindBuffer(r.UNIFORM_BUFFER,y);for(let b=0,E=v.length;b<E;b++){const A=Array.isArray(v[b])?v[b]:[v[b]];for(let S=0,w=A.length;S<w;S++){const C=A[S];if(f(C,b,S,T)===!0){const U=C.__offset,N=Array.isArray(C.value)?C.value:[C.value];let L=0;for(let X=0;X<N.length;X++){const O=N[X],q=_(O);typeof O=="number"||typeof O=="boolean"?(C.__data[0]=O,r.bufferSubData(r.UNIFORM_BUFFER,U+L,C.__data)):O.isMatrix3?(C.__data[0]=O.elements[0],C.__data[1]=O.elements[1],C.__data[2]=O.elements[2],C.__data[3]=0,C.__data[4]=O.elements[3],C.__data[5]=O.elements[4],C.__data[6]=O.elements[5],C.__data[7]=0,C.__data[8]=O.elements[6],C.__data[9]=O.elements[7],C.__data[10]=O.elements[8],C.__data[11]=0):(O.toArray(C.__data,L),L+=q.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,U,C.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function f(x,y,v,T){const b=x.value,E=y+"_"+v;if(T[E]===void 0)return typeof b=="number"||typeof b=="boolean"?T[E]=b:T[E]=b.clone(),!0;{const A=T[E];if(typeof b=="number"||typeof b=="boolean"){if(A!==b)return T[E]=b,!0}else if(A.equals(b)===!1)return A.copy(b),!0}return!1}function m(x){const y=x.uniforms;let v=0;const T=16;for(let E=0,A=y.length;E<A;E++){const S=Array.isArray(y[E])?y[E]:[y[E]];for(let w=0,C=S.length;w<C;w++){const U=S[w],N=Array.isArray(U.value)?U.value:[U.value];for(let L=0,X=N.length;L<X;L++){const O=N[L],q=_(O),k=v%T,H=k%q.boundary,K=k+H;v+=H,K!==0&&T-K<q.storage&&(v+=T-K),U.__data=new Float32Array(q.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=v,v+=q.storage}}}const b=v%T;return b>0&&(v+=T-b),x.__size=v,x.__cache={},this}function _(x){const y={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(y.boundary=4,y.storage=4):x.isVector2?(y.boundary=8,y.storage=8):x.isVector3||x.isColor?(y.boundary=16,y.storage=12):x.isVector4?(y.boundary=16,y.storage=16):x.isMatrix3?(y.boundary=48,y.storage=48):x.isMatrix4?(y.boundary=64,y.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),y}function p(x){const y=x.target;y.removeEventListener("dispose",p);const v=a.indexOf(y.__bindingPointIndex);a.splice(v,1),r.deleteBuffer(s[y.id]),delete s[y.id],delete i[y.id]}function g(){for(const x in s)r.deleteBuffer(s[x]);a=[],s={},i={}}return{bind:l,update:c,dispose:g}}class Pg{constructor(t={}){const{canvas:e=_d(),context:n=null,depth:s=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;const m=new Uint32Array(4),_=new Int32Array(4);let p=null,g=null;const x=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=an,this.toneMapping=Is,this.toneMappingExposure=1;const v=this;let T=!1,b=0,E=0,A=null,S=-1,w=null;const C=new Ce,U=new Ce;let N=null;const L=new ne(0);let X=0,O=e.width,q=e.height,k=1,H=null,K=null;const W=new Ce(0,0,O,q),j=new Ce(0,0,O,q);let tt=!1;const Y=new xl;let ot=!1,Z=!1;const D=new _e,rt=new _e,dt=new G,ft=new Ce,Lt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let st=!1;function Mt(){return A===null?k:1}let I=n;function Rt(P,et){return e.getContext(P,et)}try{const P={alpha:!0,depth:s,stencil:i,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${cl}`),e.addEventListener("webglcontextlost",yt,!1),e.addEventListener("webglcontextrestored",zt,!1),e.addEventListener("webglcontextcreationerror",kt,!1),I===null){const et="webgl2";if(I=Rt(et,P),I===null)throw Rt(et)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(P){throw console.error("THREE.WebGLRenderer: "+P.message),P}let gt,Ft,at,mt,bt,R,M,z,$,ut,B,_t,wt,Pt,$t,Tt,Ut,Ht,St,J,Dt,Bt,Zt,V;function Et(){gt=new Lp(I),gt.init(),Bt=new xg(I,gt),Ft=new Cp(I,gt,t,Bt),at=new gg(I,gt),Ft.reverseDepthBuffer&&u&&at.buffers.depth.setReversed(!0),mt=new Fp(I),bt=new eg,R=new vg(I,gt,at,bt,Ft,Bt,mt),M=new Rp(v),z=new zp(v),$=new Vd(I),Zt=new Ep(I,$),ut=new Np(I,$,mt,Zt),B=new Op(I,ut,$,mt),St=new Up(I,Ft,R),Tt=new Pp(bt),_t=new tg(v,M,z,gt,Ft,Zt,Tt),wt=new Ag(v,bt),Pt=new sg,$t=new cg(gt),Ht=new Tp(v,M,z,at,B,f,l),Ut=new pg(v,B,Ft),V=new Cg(I,mt,Ft,at),J=new Ap(I,gt,mt),Dt=new kp(I,gt,mt),mt.programs=_t.programs,v.capabilities=Ft,v.extensions=gt,v.properties=bt,v.renderLists=Pt,v.shadowMap=Ut,v.state=at,v.info=mt}Et();const lt=new Tg(v,I);this.xr=lt,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){const P=gt.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){const P=gt.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(P){P!==void 0&&(k=P,this.setSize(O,q,!1))},this.getSize=function(P){return P.set(O,q)},this.setSize=function(P,et,ct=!0){if(lt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}O=P,q=et,e.width=Math.floor(P*k),e.height=Math.floor(et*k),ct===!0&&(e.style.width=P+"px",e.style.height=et+"px"),this.setViewport(0,0,P,et)},this.getDrawingBufferSize=function(P){return P.set(O*k,q*k).floor()},this.setDrawingBufferSize=function(P,et,ct){O=P,q=et,k=ct,e.width=Math.floor(P*ct),e.height=Math.floor(et*ct),this.setViewport(0,0,P,et)},this.getCurrentViewport=function(P){return P.copy(C)},this.getViewport=function(P){return P.copy(W)},this.setViewport=function(P,et,ct,ht){P.isVector4?W.set(P.x,P.y,P.z,P.w):W.set(P,et,ct,ht),at.viewport(C.copy(W).multiplyScalar(k).round())},this.getScissor=function(P){return P.copy(j)},this.setScissor=function(P,et,ct,ht){P.isVector4?j.set(P.x,P.y,P.z,P.w):j.set(P,et,ct,ht),at.scissor(U.copy(j).multiplyScalar(k).round())},this.getScissorTest=function(){return tt},this.setScissorTest=function(P){at.setScissorTest(tt=P)},this.setOpaqueSort=function(P){H=P},this.setTransparentSort=function(P){K=P},this.getClearColor=function(P){return P.copy(Ht.getClearColor())},this.setClearColor=function(){Ht.setClearColor.apply(Ht,arguments)},this.getClearAlpha=function(){return Ht.getClearAlpha()},this.setClearAlpha=function(){Ht.setClearAlpha.apply(Ht,arguments)},this.clear=function(P=!0,et=!0,ct=!0){let ht=0;if(P){let Q=!1;if(A!==null){const It=A.texture.format;Q=It===_l||It===gl||It===ml}if(Q){const It=A.texture.type,Xt=It===gs||It===$s||It===_r||It===Li||It===dl||It===fl,Qt=Ht.getClearColor(),jt=Ht.getClearAlpha(),re=Qt.r,le=Qt.g,ee=Qt.b;Xt?(m[0]=re,m[1]=le,m[2]=ee,m[3]=jt,I.clearBufferuiv(I.COLOR,0,m)):(_[0]=re,_[1]=le,_[2]=ee,_[3]=jt,I.clearBufferiv(I.COLOR,0,_))}else ht|=I.COLOR_BUFFER_BIT}et&&(ht|=I.DEPTH_BUFFER_BIT),ct&&(ht|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(ht)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",yt,!1),e.removeEventListener("webglcontextrestored",zt,!1),e.removeEventListener("webglcontextcreationerror",kt,!1),Pt.dispose(),$t.dispose(),bt.dispose(),M.dispose(),z.dispose(),B.dispose(),Zt.dispose(),V.dispose(),_t.dispose(),lt.dispose(),lt.removeEventListener("sessionstart",Me),lt.removeEventListener("sessionend",ue),ye.stop()};function yt(P){P.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function zt(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;const P=mt.autoReset,et=Ut.enabled,ct=Ut.autoUpdate,ht=Ut.needsUpdate,Q=Ut.type;Et(),mt.autoReset=P,Ut.enabled=et,Ut.autoUpdate=ct,Ut.needsUpdate=ht,Ut.type=Q}function kt(P){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function te(P){const et=P.target;et.removeEventListener("dispose",te),fe(et)}function fe(P){ve(P),bt.remove(P)}function ve(P){const et=bt.get(P).programs;et!==void 0&&(et.forEach(function(ct){_t.releaseProgram(ct)}),P.isShaderMaterial&&_t.releaseShaderCache(P))}this.renderBufferDirect=function(P,et,ct,ht,Q,It){et===null&&(et=Lt);const Xt=Q.isMesh&&Q.matrixWorld.determinant()<0,Qt=ie(P,et,ct,ht,Q);at.setMaterial(ht,Xt);let jt=ct.index,re=1;if(ht.wireframe===!0){if(jt=ut.getWireframeAttribute(ct),jt===void 0)return;re=2}const le=ct.drawRange,ee=ct.attributes.position;let pe=le.start*re,De=(le.start+le.count)*re;It!==null&&(pe=Math.max(pe,It.start*re),De=Math.min(De,(It.start+It.count)*re)),jt!==null?(pe=Math.max(pe,0),De=Math.min(De,jt.count)):ee!=null&&(pe=Math.max(pe,0),De=Math.min(De,ee.count));const ze=De-pe;if(ze<0||ze===1/0)return;Zt.setup(Q,ht,Qt,ct,jt);let gn,be=J;if(jt!==null&&(gn=$.get(jt),be=Dt,be.setIndex(gn)),Q.isMesh)ht.wireframe===!0?(at.setLineWidth(ht.wireframeLinewidth*Mt()),be.setMode(I.LINES)):be.setMode(I.TRIANGLES);else if(Q.isLine){let se=ht.linewidth;se===void 0&&(se=1),at.setLineWidth(se*Mt()),Q.isLineSegments?be.setMode(I.LINES):Q.isLineLoop?be.setMode(I.LINE_LOOP):be.setMode(I.LINE_STRIP)}else Q.isPoints?be.setMode(I.POINTS):Q.isSprite&&be.setMode(I.TRIANGLES);if(Q.isBatchedMesh)if(Q._multiDrawInstances!==null)be.renderMultiDrawInstances(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount,Q._multiDrawInstances);else if(gt.get("WEBGL_multi_draw"))be.renderMultiDraw(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount);else{const se=Q._multiDrawStarts,Qn=Q._multiDrawCounts,we=Q._multiDrawCount,zn=jt?$.get(jt).bytesPerElement:1,ni=bt.get(ht).currentProgram.getUniforms();for(let bn=0;bn<we;bn++)ni.setValue(I,"_gl_DrawID",bn),be.render(se[bn]/zn,Qn[bn])}else if(Q.isInstancedMesh)be.renderInstances(pe,ze,Q.count);else if(ct.isInstancedBufferGeometry){const se=ct._maxInstanceCount!==void 0?ct._maxInstanceCount:1/0,Qn=Math.min(ct.instanceCount,se);be.renderInstances(pe,ze,Qn)}else be.render(pe,ze)};function Nt(P,et,ct){P.transparent===!0&&P.side===Fe&&P.forceSinglePass===!1?(P.side=cn,P.needsUpdate=!0,In(P,et,ct),P.side=ms,P.needsUpdate=!0,In(P,et,ct),P.side=Fe):In(P,et,ct)}this.compile=function(P,et,ct=null){ct===null&&(ct=P),g=$t.get(ct),g.init(et),y.push(g),ct.traverseVisible(function(Q){Q.isLight&&Q.layers.test(et.layers)&&(g.pushLight(Q),Q.castShadow&&g.pushShadow(Q))}),P!==ct&&P.traverseVisible(function(Q){Q.isLight&&Q.layers.test(et.layers)&&(g.pushLight(Q),Q.castShadow&&g.pushShadow(Q))}),g.setupLights();const ht=new Set;return P.traverse(function(Q){if(!(Q.isMesh||Q.isPoints||Q.isLine||Q.isSprite))return;const It=Q.material;if(It)if(Array.isArray(It))for(let Xt=0;Xt<It.length;Xt++){const Qt=It[Xt];Nt(Qt,ct,Q),ht.add(Qt)}else Nt(It,ct,Q),ht.add(It)}),y.pop(),g=null,ht},this.compileAsync=function(P,et,ct=null){const ht=this.compile(P,et,ct);return new Promise(Q=>{function It(){if(ht.forEach(function(Xt){bt.get(Xt).currentProgram.isReady()&&ht.delete(Xt)}),ht.size===0){Q(P);return}setTimeout(It,10)}gt.get("KHR_parallel_shader_compile")!==null?It():setTimeout(It,10)})};let Kt=null;function ae(P){Kt&&Kt(P)}function Me(){ye.stop()}function ue(){ye.start()}const ye=new uu;ye.setAnimationLoop(ae),typeof self<"u"&&ye.setContext(self),this.setAnimationLoop=function(P){Kt=P,lt.setAnimationLoop(P),P===null?ye.stop():ye.start()},lt.addEventListener("sessionstart",Me),lt.addEventListener("sessionend",ue),this.render=function(P,et){if(et!==void 0&&et.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),et.parent===null&&et.matrixWorldAutoUpdate===!0&&et.updateMatrixWorld(),lt.enabled===!0&&lt.isPresenting===!0&&(lt.cameraAutoUpdate===!0&&lt.updateCamera(et),et=lt.getCamera()),P.isScene===!0&&P.onBeforeRender(v,P,et,A),g=$t.get(P,y.length),g.init(et),y.push(g),rt.multiplyMatrices(et.projectionMatrix,et.matrixWorldInverse),Y.setFromProjectionMatrix(rt),Z=this.localClippingEnabled,ot=Tt.init(this.clippingPlanes,Z),p=Pt.get(P,x.length),p.init(),x.push(p),lt.enabled===!0&&lt.isPresenting===!0){const It=v.xr.getDepthSensingMesh();It!==null&&Ue(It,et,-1/0,v.sortObjects)}Ue(P,et,0,v.sortObjects),p.finish(),v.sortObjects===!0&&p.sort(H,K),st=lt.enabled===!1||lt.isPresenting===!1||lt.hasDepthSensing()===!1,st&&Ht.addToRenderList(p,P),this.info.render.frame++,ot===!0&&Tt.beginShadows();const ct=g.state.shadowsArray;Ut.render(ct,P,et),ot===!0&&Tt.endShadows(),this.info.autoReset===!0&&this.info.reset();const ht=p.opaque,Q=p.transmissive;if(g.setupLights(),et.isArrayCamera){const It=et.cameras;if(Q.length>0)for(let Xt=0,Qt=It.length;Xt<Qt;Xt++){const jt=It[Xt];Xe(ht,Q,P,jt)}st&&Ht.render(P);for(let Xt=0,Qt=It.length;Xt<Qt;Xt++){const jt=It[Xt];We(p,P,jt,jt.viewport)}}else Q.length>0&&Xe(ht,Q,P,et),st&&Ht.render(P),We(p,P,et);A!==null&&(R.updateMultisampleRenderTarget(A),R.updateRenderTargetMipmap(A)),P.isScene===!0&&P.onAfterRender(v,P,et),Zt.resetDefaultState(),S=-1,w=null,y.pop(),y.length>0?(g=y[y.length-1],ot===!0&&Tt.setGlobalState(v.clippingPlanes,g.state.camera)):g=null,x.pop(),x.length>0?p=x[x.length-1]:p=null};function Ue(P,et,ct,ht){if(P.visible===!1)return;if(P.layers.test(et.layers)){if(P.isGroup)ct=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(et);else if(P.isLight)g.pushLight(P),P.castShadow&&g.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||Y.intersectsSprite(P)){ht&&ft.setFromMatrixPosition(P.matrixWorld).applyMatrix4(rt);const Xt=B.update(P),Qt=P.material;Qt.visible&&p.push(P,Xt,Qt,ct,ft.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||Y.intersectsObject(P))){const Xt=B.update(P),Qt=P.material;if(ht&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),ft.copy(P.boundingSphere.center)):(Xt.boundingSphere===null&&Xt.computeBoundingSphere(),ft.copy(Xt.boundingSphere.center)),ft.applyMatrix4(P.matrixWorld).applyMatrix4(rt)),Array.isArray(Qt)){const jt=Xt.groups;for(let re=0,le=jt.length;re<le;re++){const ee=jt[re],pe=Qt[ee.materialIndex];pe&&pe.visible&&p.push(P,Xt,pe,ct,ft.z,ee)}}else Qt.visible&&p.push(P,Xt,Qt,ct,ft.z,null)}}const It=P.children;for(let Xt=0,Qt=It.length;Xt<Qt;Xt++)Ue(It[Xt],et,ct,ht)}function We(P,et,ct,ht){const Q=P.opaque,It=P.transmissive,Xt=P.transparent;g.setupLightsView(ct),ot===!0&&Tt.setGlobalState(v.clippingPlanes,ct),ht&&at.viewport(C.copy(ht)),Q.length>0&&yn(Q,et,ct),It.length>0&&yn(It,et,ct),Xt.length>0&&yn(Xt,et,ct),at.buffers.depth.setTest(!0),at.buffers.depth.setMask(!0),at.buffers.color.setMask(!0),at.setPolygonOffset(!1)}function Xe(P,et,ct,ht){if((ct.isScene===!0?ct.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[ht.id]===void 0&&(g.state.transmissionRenderTarget[ht.id]=new Bn(1,1,{generateMipmaps:!0,type:gt.has("EXT_color_buffer_half_float")||gt.has("EXT_color_buffer_float")?ds:gs,minFilter:Rs,samples:4,stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ge.workingColorSpace}));const It=g.state.transmissionRenderTarget[ht.id],Xt=ht.viewport||C;It.setSize(Xt.z,Xt.w);const Qt=v.getRenderTarget();v.setRenderTarget(It),v.getClearColor(L),X=v.getClearAlpha(),X<1&&v.setClearColor(16777215,.5),v.clear(),st&&Ht.render(ct);const jt=v.toneMapping;v.toneMapping=Is;const re=ht.viewport;if(ht.viewport!==void 0&&(ht.viewport=void 0),g.setupLightsView(ht),ot===!0&&Tt.setGlobalState(v.clippingPlanes,ht),yn(P,ct,ht),R.updateMultisampleRenderTarget(It),R.updateRenderTargetMipmap(It),gt.has("WEBGL_multisampled_render_to_texture")===!1){let le=!1;for(let ee=0,pe=et.length;ee<pe;ee++){const De=et[ee],ze=De.object,gn=De.geometry,be=De.material,se=De.group;if(be.side===Fe&&ze.layers.test(ht.layers)){const Qn=be.side;be.side=cn,be.needsUpdate=!0,Mn(ze,ct,ht,gn,be,se),be.side=Qn,be.needsUpdate=!0,le=!0}}le===!0&&(R.updateMultisampleRenderTarget(It),R.updateRenderTargetMipmap(It))}v.setRenderTarget(Qt),v.setClearColor(L,X),re!==void 0&&(ht.viewport=re),v.toneMapping=jt}function yn(P,et,ct){const ht=et.isScene===!0?et.overrideMaterial:null;for(let Q=0,It=P.length;Q<It;Q++){const Xt=P[Q],Qt=Xt.object,jt=Xt.geometry,re=ht===null?Xt.material:ht,le=Xt.group;Qt.layers.test(ct.layers)&&Mn(Qt,et,ct,jt,re,le)}}function Mn(P,et,ct,ht,Q,It){P.onBeforeRender(v,et,ct,ht,Q,It),P.modelViewMatrix.multiplyMatrices(ct.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),Q.onBeforeRender(v,et,ct,ht,P,It),Q.transparent===!0&&Q.side===Fe&&Q.forceSinglePass===!1?(Q.side=cn,Q.needsUpdate=!0,v.renderBufferDirect(ct,et,ht,Q,P,It),Q.side=ms,Q.needsUpdate=!0,v.renderBufferDirect(ct,et,ht,Q,P,It),Q.side=Fe):v.renderBufferDirect(ct,et,ht,Q,P,It),P.onAfterRender(v,et,ct,ht,Q,It)}function In(P,et,ct){et.isScene!==!0&&(et=Lt);const ht=bt.get(P),Q=g.state.lights,It=g.state.shadowsArray,Xt=Q.state.version,Qt=_t.getParameters(P,Q.state,It,et,ct),jt=_t.getProgramCacheKey(Qt);let re=ht.programs;ht.environment=P.isMeshStandardMaterial?et.environment:null,ht.fog=et.fog,ht.envMap=(P.isMeshStandardMaterial?z:M).get(P.envMap||ht.environment),ht.envMapRotation=ht.environment!==null&&P.envMap===null?et.environmentRotation:P.envMapRotation,re===void 0&&(P.addEventListener("dispose",te),re=new Map,ht.programs=re);let le=re.get(jt);if(le!==void 0){if(ht.currentProgram===le&&ht.lightsStateVersion===Xt)return At(P,Qt),le}else Qt.uniforms=_t.getUniforms(P),P.onBeforeCompile(Qt,v),le=_t.acquireProgram(Qt,jt),re.set(jt,le),ht.uniforms=Qt.uniforms;const ee=ht.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(ee.clippingPlanes=Tt.uniform),At(P,Qt),ht.needsLights=Je(P),ht.lightsStateVersion=Xt,ht.needsLights&&(ee.ambientLightColor.value=Q.state.ambient,ee.lightProbe.value=Q.state.probe,ee.directionalLights.value=Q.state.directional,ee.directionalLightShadows.value=Q.state.directionalShadow,ee.spotLights.value=Q.state.spot,ee.spotLightShadows.value=Q.state.spotShadow,ee.rectAreaLights.value=Q.state.rectArea,ee.ltc_1.value=Q.state.rectAreaLTC1,ee.ltc_2.value=Q.state.rectAreaLTC2,ee.pointLights.value=Q.state.point,ee.pointLightShadows.value=Q.state.pointShadow,ee.hemisphereLights.value=Q.state.hemi,ee.directionalShadowMap.value=Q.state.directionalShadowMap,ee.directionalShadowMatrix.value=Q.state.directionalShadowMatrix,ee.spotShadowMap.value=Q.state.spotShadowMap,ee.spotLightMatrix.value=Q.state.spotLightMatrix,ee.spotLightMap.value=Q.state.spotLightMap,ee.pointShadowMap.value=Q.state.pointShadowMap,ee.pointShadowMatrix.value=Q.state.pointShadowMatrix),ht.currentProgram=le,ht.uniformsList=null,le}function Wt(P){if(P.uniformsList===null){const et=P.currentProgram.getUniforms();P.uniformsList=uo.seqWithValue(et.seq,P.uniforms)}return P.uniformsList}function At(P,et){const ct=bt.get(P);ct.outputColorSpace=et.outputColorSpace,ct.batching=et.batching,ct.batchingColor=et.batchingColor,ct.instancing=et.instancing,ct.instancingColor=et.instancingColor,ct.instancingMorph=et.instancingMorph,ct.skinning=et.skinning,ct.morphTargets=et.morphTargets,ct.morphNormals=et.morphNormals,ct.morphColors=et.morphColors,ct.morphTargetsCount=et.morphTargetsCount,ct.numClippingPlanes=et.numClippingPlanes,ct.numIntersection=et.numClipIntersection,ct.vertexAlphas=et.vertexAlphas,ct.vertexTangents=et.vertexTangents,ct.toneMapping=et.toneMapping}function ie(P,et,ct,ht,Q){et.isScene!==!0&&(et=Lt),R.resetTextureUnits();const It=et.fog,Xt=ht.isMeshStandardMaterial?et.environment:null,Qt=A===null?v.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Bi,jt=(ht.isMeshStandardMaterial?z:M).get(ht.envMap||Xt),re=ht.vertexColors===!0&&!!ct.attributes.color&&ct.attributes.color.itemSize===4,le=!!ct.attributes.tangent&&(!!ht.normalMap||ht.anisotropy>0),ee=!!ct.morphAttributes.position,pe=!!ct.morphAttributes.normal,De=!!ct.morphAttributes.color;let ze=Is;ht.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(ze=v.toneMapping);const gn=ct.morphAttributes.position||ct.morphAttributes.normal||ct.morphAttributes.color,be=gn!==void 0?gn.length:0,se=bt.get(ht),Qn=g.state.lights;if(ot===!0&&(Z===!0||P!==w)){const Cn=P===w&&ht.id===S;Tt.setState(ht,P,Cn)}let we=!1;ht.version===se.__version?(se.needsLights&&se.lightsStateVersion!==Qn.state.version||se.outputColorSpace!==Qt||Q.isBatchedMesh&&se.batching===!1||!Q.isBatchedMesh&&se.batching===!0||Q.isBatchedMesh&&se.batchingColor===!0&&Q.colorTexture===null||Q.isBatchedMesh&&se.batchingColor===!1&&Q.colorTexture!==null||Q.isInstancedMesh&&se.instancing===!1||!Q.isInstancedMesh&&se.instancing===!0||Q.isSkinnedMesh&&se.skinning===!1||!Q.isSkinnedMesh&&se.skinning===!0||Q.isInstancedMesh&&se.instancingColor===!0&&Q.instanceColor===null||Q.isInstancedMesh&&se.instancingColor===!1&&Q.instanceColor!==null||Q.isInstancedMesh&&se.instancingMorph===!0&&Q.morphTexture===null||Q.isInstancedMesh&&se.instancingMorph===!1&&Q.morphTexture!==null||se.envMap!==jt||ht.fog===!0&&se.fog!==It||se.numClippingPlanes!==void 0&&(se.numClippingPlanes!==Tt.numPlanes||se.numIntersection!==Tt.numIntersection)||se.vertexAlphas!==re||se.vertexTangents!==le||se.morphTargets!==ee||se.morphNormals!==pe||se.morphColors!==De||se.toneMapping!==ze||se.morphTargetsCount!==be)&&(we=!0):(we=!0,se.__version=ht.version);let zn=se.currentProgram;we===!0&&(zn=In(ht,et,Q));let ni=!1,bn=!1,Xi=!1;const Le=zn.getUniforms(),Vn=se.uniforms;if(at.useProgram(zn.program)&&(ni=!0,bn=!0,Xi=!0),ht.id!==S&&(S=ht.id,bn=!0),ni||w!==P){at.buffers.depth.getReversed()?(D.copy(P.projectionMatrix),xd(D),yd(D),Le.setValue(I,"projectionMatrix",D)):Le.setValue(I,"projectionMatrix",P.projectionMatrix),Le.setValue(I,"viewMatrix",P.matrixWorldInverse);const xs=Le.map.cameraPosition;xs!==void 0&&xs.setValue(I,dt.setFromMatrixPosition(P.matrixWorld)),Ft.logarithmicDepthBuffer&&Le.setValue(I,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(ht.isMeshPhongMaterial||ht.isMeshToonMaterial||ht.isMeshLambertMaterial||ht.isMeshBasicMaterial||ht.isMeshStandardMaterial||ht.isShaderMaterial)&&Le.setValue(I,"isOrthographic",P.isOrthographicCamera===!0),w!==P&&(w=P,bn=!0,Xi=!0)}if(Q.isSkinnedMesh){Le.setOptional(I,Q,"bindMatrix"),Le.setOptional(I,Q,"bindMatrixInverse");const Cn=Q.skeleton;Cn&&(Cn.boneTexture===null&&Cn.computeBoneTexture(),Le.setValue(I,"boneTexture",Cn.boneTexture,R))}Q.isBatchedMesh&&(Le.setOptional(I,Q,"batchingTexture"),Le.setValue(I,"batchingTexture",Q._matricesTexture,R),Le.setOptional(I,Q,"batchingIdTexture"),Le.setValue(I,"batchingIdTexture",Q._indirectTexture,R),Le.setOptional(I,Q,"batchingColorTexture"),Q._colorsTexture!==null&&Le.setValue(I,"batchingColorTexture",Q._colorsTexture,R));const Ki=ct.morphAttributes;if((Ki.position!==void 0||Ki.normal!==void 0||Ki.color!==void 0)&&St.update(Q,ct,zn),(bn||se.receiveShadow!==Q.receiveShadow)&&(se.receiveShadow=Q.receiveShadow,Le.setValue(I,"receiveShadow",Q.receiveShadow)),ht.isMeshGouraudMaterial&&ht.envMap!==null&&(Vn.envMap.value=jt,Vn.flipEnvMap.value=jt.isCubeTexture&&jt.isRenderTargetTexture===!1?-1:1),ht.isMeshStandardMaterial&&ht.envMap===null&&et.environment!==null&&(Vn.envMapIntensity.value=et.environmentIntensity),bn&&(Le.setValue(I,"toneMappingExposure",v.toneMappingExposure),se.needsLights&&Oe(Vn,Xi),It&&ht.fog===!0&&wt.refreshFogUniforms(Vn,It),wt.refreshMaterialUniforms(Vn,ht,k,q,g.state.transmissionRenderTarget[P.id]),uo.upload(I,Wt(se),Vn,R)),ht.isShaderMaterial&&ht.uniformsNeedUpdate===!0&&(uo.upload(I,Wt(se),Vn,R),ht.uniformsNeedUpdate=!1),ht.isSpriteMaterial&&Le.setValue(I,"center",Q.center),Le.setValue(I,"modelViewMatrix",Q.modelViewMatrix),Le.setValue(I,"normalMatrix",Q.normalMatrix),Le.setValue(I,"modelMatrix",Q.matrixWorld),ht.isShaderMaterial||ht.isRawShaderMaterial){const Cn=ht.uniformsGroups;for(let xs=0,ys=Cn.length;xs<ys;xs++){const Gl=Cn[xs];V.update(Gl,zn),V.bind(Gl,zn)}}return zn}function Oe(P,et){P.ambientLightColor.needsUpdate=et,P.lightProbe.needsUpdate=et,P.directionalLights.needsUpdate=et,P.directionalLightShadows.needsUpdate=et,P.pointLights.needsUpdate=et,P.pointLightShadows.needsUpdate=et,P.spotLights.needsUpdate=et,P.spotLightShadows.needsUpdate=et,P.rectAreaLights.needsUpdate=et,P.hemisphereLights.needsUpdate=et}function Je(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(P,et,ct){bt.get(P.texture).__webglTexture=et,bt.get(P.depthTexture).__webglTexture=ct;const ht=bt.get(P);ht.__hasExternalTextures=!0,ht.__autoAllocateDepthBuffer=ct===void 0,ht.__autoAllocateDepthBuffer||gt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ht.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(P,et){const ct=bt.get(P);ct.__webglFramebuffer=et,ct.__useDefaultFramebuffer=et===void 0},this.setRenderTarget=function(P,et=0,ct=0){A=P,b=et,E=ct;let ht=!0,Q=null,It=!1,Xt=!1;if(P){const jt=bt.get(P);if(jt.__useDefaultFramebuffer!==void 0)at.bindFramebuffer(I.FRAMEBUFFER,null),ht=!1;else if(jt.__webglFramebuffer===void 0)R.setupRenderTarget(P);else if(jt.__hasExternalTextures)R.rebindTextures(P,bt.get(P.texture).__webglTexture,bt.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){const ee=P.depthTexture;if(jt.__boundDepthTexture!==ee){if(ee!==null&&bt.has(ee)&&(P.width!==ee.image.width||P.height!==ee.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");R.setupDepthRenderbuffer(P)}}const re=P.texture;(re.isData3DTexture||re.isDataArrayTexture||re.isCompressedArrayTexture)&&(Xt=!0);const le=bt.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(le[et])?Q=le[et][ct]:Q=le[et],It=!0):P.samples>0&&R.useMultisampledRTT(P)===!1?Q=bt.get(P).__webglMultisampledFramebuffer:Array.isArray(le)?Q=le[ct]:Q=le,C.copy(P.viewport),U.copy(P.scissor),N=P.scissorTest}else C.copy(W).multiplyScalar(k).floor(),U.copy(j).multiplyScalar(k).floor(),N=tt;if(at.bindFramebuffer(I.FRAMEBUFFER,Q)&&ht&&at.drawBuffers(P,Q),at.viewport(C),at.scissor(U),at.setScissorTest(N),It){const jt=bt.get(P.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+et,jt.__webglTexture,ct)}else if(Xt){const jt=bt.get(P.texture),re=et||0;I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,jt.__webglTexture,ct||0,re)}S=-1},this.readRenderTargetPixels=function(P,et,ct,ht,Q,It,Xt){if(!(P&&P.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Qt=bt.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Xt!==void 0&&(Qt=Qt[Xt]),Qt){at.bindFramebuffer(I.FRAMEBUFFER,Qt);try{const jt=P.texture,re=jt.format,le=jt.type;if(!Ft.textureFormatReadable(re)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ft.textureTypeReadable(le)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}et>=0&&et<=P.width-ht&&ct>=0&&ct<=P.height-Q&&I.readPixels(et,ct,ht,Q,Bt.convert(re),Bt.convert(le),It)}finally{const jt=A!==null?bt.get(A).__webglFramebuffer:null;at.bindFramebuffer(I.FRAMEBUFFER,jt)}}},this.readRenderTargetPixelsAsync=async function(P,et,ct,ht,Q,It,Xt){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Qt=bt.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Xt!==void 0&&(Qt=Qt[Xt]),Qt){const jt=P.texture,re=jt.format,le=jt.type;if(!Ft.textureFormatReadable(re))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ft.textureTypeReadable(le))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(et>=0&&et<=P.width-ht&&ct>=0&&ct<=P.height-Q){at.bindFramebuffer(I.FRAMEBUFFER,Qt);const ee=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,ee),I.bufferData(I.PIXEL_PACK_BUFFER,It.byteLength,I.STREAM_READ),I.readPixels(et,ct,ht,Q,Bt.convert(re),Bt.convert(le),0);const pe=A!==null?bt.get(A).__webglFramebuffer:null;at.bindFramebuffer(I.FRAMEBUFFER,pe);const De=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await vd(I,De,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,ee),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,It),I.deleteBuffer(ee),I.deleteSync(De),It}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(P,et=null,ct=0){P.isTexture!==!0&&(hr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),et=arguments[0]||null,P=arguments[1]);const ht=Math.pow(2,-ct),Q=Math.floor(P.image.width*ht),It=Math.floor(P.image.height*ht),Xt=et!==null?et.x:0,Qt=et!==null?et.y:0;R.setTexture2D(P,0),I.copyTexSubImage2D(I.TEXTURE_2D,ct,0,0,Xt,Qt,Q,It),at.unbindTexture()},this.copyTextureToTexture=function(P,et,ct=null,ht=null,Q=0){P.isTexture!==!0&&(hr("WebGLRenderer: copyTextureToTexture function signature has changed."),ht=arguments[0]||null,P=arguments[1],et=arguments[2],Q=arguments[3]||0,ct=null);let It,Xt,Qt,jt,re,le,ee,pe,De;const ze=P.isCompressedTexture?P.mipmaps[Q]:P.image;ct!==null?(It=ct.max.x-ct.min.x,Xt=ct.max.y-ct.min.y,Qt=ct.isBox3?ct.max.z-ct.min.z:1,jt=ct.min.x,re=ct.min.y,le=ct.isBox3?ct.min.z:0):(It=ze.width,Xt=ze.height,Qt=ze.depth||1,jt=0,re=0,le=0),ht!==null?(ee=ht.x,pe=ht.y,De=ht.z):(ee=0,pe=0,De=0);const gn=Bt.convert(et.format),be=Bt.convert(et.type);let se;et.isData3DTexture?(R.setTexture3D(et,0),se=I.TEXTURE_3D):et.isDataArrayTexture||et.isCompressedArrayTexture?(R.setTexture2DArray(et,0),se=I.TEXTURE_2D_ARRAY):(R.setTexture2D(et,0),se=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,et.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,et.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,et.unpackAlignment);const Qn=I.getParameter(I.UNPACK_ROW_LENGTH),we=I.getParameter(I.UNPACK_IMAGE_HEIGHT),zn=I.getParameter(I.UNPACK_SKIP_PIXELS),ni=I.getParameter(I.UNPACK_SKIP_ROWS),bn=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,ze.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,ze.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,jt),I.pixelStorei(I.UNPACK_SKIP_ROWS,re),I.pixelStorei(I.UNPACK_SKIP_IMAGES,le);const Xi=P.isDataArrayTexture||P.isData3DTexture,Le=et.isDataArrayTexture||et.isData3DTexture;if(P.isRenderTargetTexture||P.isDepthTexture){const Vn=bt.get(P),Ki=bt.get(et),Cn=bt.get(Vn.__renderTarget),xs=bt.get(Ki.__renderTarget);at.bindFramebuffer(I.READ_FRAMEBUFFER,Cn.__webglFramebuffer),at.bindFramebuffer(I.DRAW_FRAMEBUFFER,xs.__webglFramebuffer);for(let ys=0;ys<Qt;ys++)Xi&&I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,bt.get(P).__webglTexture,Q,le+ys),P.isDepthTexture?(Le&&I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,bt.get(et).__webglTexture,Q,De+ys),I.blitFramebuffer(jt,re,It,Xt,ee,pe,It,Xt,I.DEPTH_BUFFER_BIT,I.NEAREST)):Le?I.copyTexSubImage3D(se,Q,ee,pe,De+ys,jt,re,It,Xt):I.copyTexSubImage2D(se,Q,ee,pe,De+ys,jt,re,It,Xt);at.bindFramebuffer(I.READ_FRAMEBUFFER,null),at.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else Le?P.isDataTexture||P.isData3DTexture?I.texSubImage3D(se,Q,ee,pe,De,It,Xt,Qt,gn,be,ze.data):et.isCompressedArrayTexture?I.compressedTexSubImage3D(se,Q,ee,pe,De,It,Xt,Qt,gn,ze.data):I.texSubImage3D(se,Q,ee,pe,De,It,Xt,Qt,gn,be,ze):P.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,Q,ee,pe,It,Xt,gn,be,ze.data):P.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,Q,ee,pe,ze.width,ze.height,gn,ze.data):I.texSubImage2D(I.TEXTURE_2D,Q,ee,pe,It,Xt,gn,be,ze);I.pixelStorei(I.UNPACK_ROW_LENGTH,Qn),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,we),I.pixelStorei(I.UNPACK_SKIP_PIXELS,zn),I.pixelStorei(I.UNPACK_SKIP_ROWS,ni),I.pixelStorei(I.UNPACK_SKIP_IMAGES,bn),Q===0&&et.generateMipmaps&&I.generateMipmap(se),at.unbindTexture()},this.copyTextureToTexture3D=function(P,et,ct=null,ht=null,Q=0){return P.isTexture!==!0&&(hr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),ct=arguments[0]||null,ht=arguments[1]||null,P=arguments[2],et=arguments[3],Q=arguments[4]||0),hr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(P,et,ct,ht,Q)},this.initRenderTarget=function(P){bt.get(P).__webglFramebuffer===void 0&&R.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?R.setTextureCube(P,0):P.isData3DTexture?R.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?R.setTexture2DArray(P,0):R.setTexture2D(P,0),at.unbindTexture()},this.resetState=function(){b=0,E=0,A=null,at.reset(),Zt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return hs}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=ge._getDrawingBufferColorSpace(t),e.unpackColorSpace=ge._getUnpackColorSpace()}}class bl{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new ne(t),this.density=e}clone(){return new bl(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class _u extends Pe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Gn,this.environmentIntensity=1,this.environmentRotation=new Gn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Rg extends en{constructor(t=null,e=1,n=1,s,i,a,o,l,c=An,h=An,d,u){super(null,a,o,l,c,h,s,i,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class qn extends Ae{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const _i=new _e,Uc=new _e,qr=[],Oc=new vs,Dg=new _e,Ji=new pt,Qi=new ti;class on extends pt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new qn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Dg)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new vs),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,_i),Oc.copy(t.boundingBox).applyMatrix4(_i),this.boundingBox.union(Oc)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ti),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,_i),Qi.copy(t.boundingSphere).applyMatrix4(_i),this.boundingSphere.union(Qi)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,i=n.length+1,a=t*i+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(Ji.geometry=this.geometry,Ji.material=this.material,Ji.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Qi.copy(this.boundingSphere),Qi.applyMatrix4(n),t.ray.intersectsSphere(Qi)!==!1))for(let i=0;i<s;i++){this.getMatrixAt(i,_i),Uc.multiplyMatrices(n,_i),Ji.matrixWorld=Uc,Ji.raycast(t,qr);for(let a=0,o=qr.length;a<o;a++){const l=qr[a];l.instanceId=i,l.object=this,e.push(l)}qr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new qn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Rg(new Float32Array(s*this.count),s,this.count,pl,Zn));const i=this.morphTexture.source.data.data;let a=0;for(let c=0;c<n.length;c++)a+=n[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;i[l]=o,i.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class vu extends ei{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new ne(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const go=new G,_o=new G,Bc=new _e,tr=new yo,Yr=new ti,ea=new G,Gc=new G;class Ig extends Pe{constructor(t=new Re,e=new vu){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let s=1,i=e.count;s<i;s++)go.fromBufferAttribute(e,s-1),_o.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=go.distanceTo(_o);t.setAttribute("lineDistance",new oe(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,i=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Yr.copy(n.boundingSphere),Yr.applyMatrix4(s),Yr.radius+=i,t.ray.intersectsSphere(Yr)===!1)return;Bc.copy(s).invert(),tr.copy(t.ray).applyMatrix4(Bc);const o=i/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){const f=Math.max(0,a.start),m=Math.min(h.count,a.start+a.count);for(let _=f,p=m-1;_<p;_+=c){const g=h.getX(_),x=h.getX(_+1),y=Zr(this,t,tr,l,g,x);y&&e.push(y)}if(this.isLineLoop){const _=h.getX(m-1),p=h.getX(f),g=Zr(this,t,tr,l,_,p);g&&e.push(g)}}else{const f=Math.max(0,a.start),m=Math.min(u.count,a.start+a.count);for(let _=f,p=m-1;_<p;_+=c){const g=Zr(this,t,tr,l,_,_+1);g&&e.push(g)}if(this.isLineLoop){const _=Zr(this,t,tr,l,m-1,f);_&&e.push(_)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,a=s.length;i<a;i++){const o=s[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=i}}}}}function Zr(r,t,e,n,s,i){const a=r.geometry.attributes.position;if(go.fromBufferAttribute(a,s),_o.fromBufferAttribute(a,i),e.distanceSqToSegment(go,_o,ea,Gc)>n)return;ea.applyMatrix4(r.matrixWorld);const l=t.ray.origin.distanceTo(ea);if(!(l<t.near||l>t.far))return{distance:l,point:Gc.clone().applyMatrix4(r.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:r}}class zg extends ei{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new ne(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Hc=new _e,el=new yo,$r=new ti,jr=new G;class Lg extends Pe{constructor(t=new Re,e=new zg){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,i=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),$r.copy(n.boundingSphere),$r.applyMatrix4(s),$r.radius+=i,t.ray.intersectsSphere($r)===!1)return;Hc.copy(s).invert(),el.copy(t.ray).applyMatrix4(Hc);const o=i/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,d=n.attributes.position;if(c!==null){const u=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let m=u,_=f;m<_;m++){const p=c.getX(m);jr.fromBufferAttribute(d,p),Vc(jr,p,l,s,t,e,this)}}else{const u=Math.max(0,a.start),f=Math.min(d.count,a.start+a.count);for(let m=u,_=f;m<_;m++)jr.fromBufferAttribute(d,m),Vc(jr,m,l,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,a=s.length;i<a;i++){const o=s[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=i}}}}}function Vc(r,t,e,n,s,i,a){const o=el.distanceSqToPoint(r);if(o<e){const l=new G;el.closestPointToPoint(r,l),l.applyMatrix4(n);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;i.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class wl extends en{constructor(t,e,n,s,i,a,o,l,c){super(t,e,n,s,i,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Jn{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),i=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),i+=n.distanceTo(s),e.push(i),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let s=0;const i=n.length;let a;e?a=e:a=t*n[i-1];let o=0,l=i-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(i-1);const h=n[s],u=n[s+1]-h,f=(a-h)/u;return(s+f)/(i-1)}getTangent(t,e){let s=t-1e-4,i=t+1e-4;s<0&&(s=0),i>1&&(i=1);const a=this.getPoint(s),o=this.getPoint(i),l=e||(a.isVector2?new xt:new G);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new G,s=[],i=[],a=[],o=new G,l=new _e;for(let f=0;f<=t;f++){const m=f/t;s[f]=this.getTangentAt(m,new G)}i[0]=new G,a[0]=new G;let c=Number.MAX_VALUE;const h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),i[0].crossVectors(s[0],o),a[0].crossVectors(s[0],i[0]);for(let f=1;f<=t;f++){if(i[f]=i[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();const m=Math.acos(Qe(s[f-1].dot(s[f]),-1,1));i[f].applyMatrix4(l.makeRotationAxis(o,m))}a[f].crossVectors(s[f],i[f])}if(e===!0){let f=Math.acos(Qe(i[0].dot(i[t]),-1,1));f/=t,s[0].dot(o.crossVectors(i[0],i[t]))>0&&(f=-f);for(let m=1;m<=t;m++)i[m].applyMatrix4(l.makeRotationAxis(s[m],f*m)),a[m].crossVectors(s[m],i[m])}return{tangents:s,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Sl extends Jn{constructor(t=0,e=0,n=1,s=1,i=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new xt){const n=e,s=Math.PI*2;let i=this.aEndAngle-this.aStartAngle;const a=Math.abs(i)<Number.EPSILON;for(;i<0;)i+=s;for(;i>s;)i-=s;i<Number.EPSILON&&(a?i=0:i=s),this.aClockwise===!0&&!a&&(i===s?i=-s:i=i-s);const o=this.aStartAngle+t*i;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*h-f*d+this.aX,c=u*d+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Ng extends Sl{constructor(t,e,n,s,i,a){super(t,e,n,n,s,i,a),this.isArcCurve=!0,this.type="ArcCurve"}}function Tl(){let r=0,t=0,e=0,n=0;function s(i,a,o,l){r=i,t=o,e=-3*i+3*a-2*o-l,n=2*i-2*a+o+l}return{initCatmullRom:function(i,a,o,l,c){s(a,o,c*(o-i),c*(l-a))},initNonuniformCatmullRom:function(i,a,o,l,c,h,d){let u=(a-i)/c-(o-i)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+d)+(l-o)/d;u*=h,f*=h,s(a,o,u,f)},calc:function(i){const a=i*i,o=a*i;return r+t*i+e*a+n*o}}}const Jr=new G,na=new Tl,sa=new Tl,ia=new Tl;class kg extends Jn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new G){const n=e,s=this.points,i=s.length,a=(i-(this.closed?0:1))*t;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/i)+1)*i:l===0&&o===i-1&&(o=i-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%i]:(Jr.subVectors(s[0],s[1]).add(s[0]),c=Jr);const d=s[o%i],u=s[(o+1)%i];if(this.closed||o+2<i?h=s[(o+2)%i]:(Jr.subVectors(s[i-1],s[i-2]).add(s[i-1]),h=Jr),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let m=Math.pow(c.distanceToSquared(d),f),_=Math.pow(d.distanceToSquared(u),f),p=Math.pow(u.distanceToSquared(h),f);_<1e-4&&(_=1),m<1e-4&&(m=_),p<1e-4&&(p=_),na.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,m,_,p),sa.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,m,_,p),ia.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,m,_,p)}else this.curveType==="catmullrom"&&(na.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),sa.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),ia.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return n.set(na.calc(l),sa.calc(l),ia.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new G().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Wc(r,t,e,n,s){const i=(n-t)*.5,a=(s-e)*.5,o=r*r,l=r*o;return(2*e-2*n+i+a)*l+(-3*e+3*n-2*i-a)*o+i*r+e}function Fg(r,t){const e=1-r;return e*e*t}function Ug(r,t){return 2*(1-r)*r*t}function Og(r,t){return r*r*t}function fr(r,t,e,n){return Fg(r,t)+Ug(r,e)+Og(r,n)}function Bg(r,t){const e=1-r;return e*e*e*t}function Gg(r,t){const e=1-r;return 3*e*e*r*t}function Hg(r,t){return 3*(1-r)*r*r*t}function Vg(r,t){return r*r*r*t}function pr(r,t,e,n,s){return Bg(r,t)+Gg(r,e)+Hg(r,n)+Vg(r,s)}class xu extends Jn{constructor(t=new xt,e=new xt,n=new xt,s=new xt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new xt){const n=e,s=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(pr(t,s.x,i.x,a.x,o.x),pr(t,s.y,i.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Wg extends Jn{constructor(t=new G,e=new G,n=new G,s=new G){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new G){const n=e,s=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(pr(t,s.x,i.x,a.x,o.x),pr(t,s.y,i.y,a.y,o.y),pr(t,s.z,i.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class yu extends Jn{constructor(t=new xt,e=new xt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new xt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new xt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Xg extends Jn{constructor(t=new G,e=new G){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new G){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new G){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Mu extends Jn{constructor(t=new xt,e=new xt,n=new xt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new xt){const n=e,s=this.v0,i=this.v1,a=this.v2;return n.set(fr(t,s.x,i.x,a.x),fr(t,s.y,i.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Kg extends Jn{constructor(t=new G,e=new G,n=new G){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new G){const n=e,s=this.v0,i=this.v1,a=this.v2;return n.set(fr(t,s.x,i.x,a.x),fr(t,s.y,i.y,a.y),fr(t,s.z,i.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class bu extends Jn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new xt){const n=e,s=this.points,i=(s.length-1)*t,a=Math.floor(i),o=i-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return n.set(Wc(o,l.x,c.x,h.x,d.x),Wc(o,l.y,c.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new xt().fromArray(s))}return this}}var nl=Object.freeze({__proto__:null,ArcCurve:Ng,CatmullRomCurve3:kg,CubicBezierCurve:xu,CubicBezierCurve3:Wg,EllipseCurve:Sl,LineCurve:yu,LineCurve3:Xg,QuadraticBezierCurve:Mu,QuadraticBezierCurve3:Kg,SplineCurve:bu});class qg extends Jn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new nl[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let i=0;for(;i<s.length;){if(s[i]>=n){const a=s[i]-n,o=this.curves[i],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}i++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,i=this.curves;s<i.length;s++){const a=i[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new nl[s.type]().fromJSON(s))}return this}}class Xc extends qg{constructor(t){super(),this.type="Path",this.currentPoint=new xt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new yu(this.currentPoint.clone(),new xt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const i=new Mu(this.currentPoint.clone(),new xt(t,e),new xt(n,s));return this.curves.push(i),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,i,a){const o=new xu(this.currentPoint.clone(),new xt(t,e),new xt(n,s),new xt(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new bu(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,i,a){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,i,a),this}absarc(t,e,n,s,i,a){return this.absellipse(t,e,n,n,s,i,a),this}ellipse(t,e,n,s,i,a,o,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,i,a,o,l),this}absellipse(t,e,n,s,i,a,o,l){const c=new Sl(t,e,n,s,i,a,o,l);if(this.curves.length>0){const d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class bo extends Re{constructor(t=[new xt(0,-.5),new xt(.5,0),new xt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Qe(s,0,Math.PI*2);const i=[],a=[],o=[],l=[],c=[],h=1/e,d=new G,u=new xt,f=new G,m=new G,_=new G;let p=0,g=0;for(let x=0;x<=t.length-1;x++)switch(x){case 0:p=t[x+1].x-t[x].x,g=t[x+1].y-t[x].y,f.x=g*1,f.y=-p,f.z=g*0,_.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:l.push(_.x,_.y,_.z);break;default:p=t[x+1].x-t[x].x,g=t[x+1].y-t[x].y,f.x=g*1,f.y=-p,f.z=g*0,m.copy(f),f.x+=_.x,f.y+=_.y,f.z+=_.z,f.normalize(),l.push(f.x,f.y,f.z),_.copy(m)}for(let x=0;x<=e;x++){const y=n+x*h*s,v=Math.sin(y),T=Math.cos(y);for(let b=0;b<=t.length-1;b++){d.x=t[b].x*v,d.y=t[b].y,d.z=t[b].x*T,a.push(d.x,d.y,d.z),u.x=x/e,u.y=b/(t.length-1),o.push(u.x,u.y);const E=l[3*b+0]*v,A=l[3*b+1],S=l[3*b+0]*T;c.push(E,A,S)}}for(let x=0;x<e;x++)for(let y=0;y<t.length-1;y++){const v=y+x*t.length,T=v,b=v+t.length,E=v+t.length+1,A=v+1;i.push(T,b,A),i.push(E,A,b)}this.setIndex(i),this.setAttribute("position",new oe(a,3)),this.setAttribute("uv",new oe(o,2)),this.setAttribute("normal",new oe(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new bo(t.points,t.segments,t.phiStart,t.phiLength)}}class js extends Re{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const i=[],a=[],o=[],l=[],c=new G,h=new xt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=e;d++,u+=3){const f=n+d/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[u]/t+1)/2,h.y=(a[u+1]/t+1)/2,l.push(h.x,h.y)}for(let d=1;d<=e;d++)i.push(d,d+1,0);this.setIndex(i),this.setAttribute("position",new oe(a,3)),this.setAttribute("normal",new oe(o,3)),this.setAttribute("uv",new oe(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new js(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class vt extends Re{constructor(t=1,e=1,n=1,s=32,i=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),i=Math.floor(i);const h=[],d=[],u=[],f=[];let m=0;const _=[],p=n/2;let g=0;x(),a===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new oe(d,3)),this.setAttribute("normal",new oe(u,3)),this.setAttribute("uv",new oe(f,2));function x(){const v=new G,T=new G;let b=0;const E=(e-t)/n;for(let A=0;A<=i;A++){const S=[],w=A/i,C=w*(e-t)+t;for(let U=0;U<=s;U++){const N=U/s,L=N*l+o,X=Math.sin(L),O=Math.cos(L);T.x=C*X,T.y=-w*n+p,T.z=C*O,d.push(T.x,T.y,T.z),v.set(X,E,O).normalize(),u.push(v.x,v.y,v.z),f.push(N,1-w),S.push(m++)}_.push(S)}for(let A=0;A<s;A++)for(let S=0;S<i;S++){const w=_[S][A],C=_[S+1][A],U=_[S+1][A+1],N=_[S][A+1];(t>0||S!==0)&&(h.push(w,C,N),b+=3),(e>0||S!==i-1)&&(h.push(C,U,N),b+=3)}c.addGroup(g,b,0),g+=b}function y(v){const T=m,b=new xt,E=new G;let A=0;const S=v===!0?t:e,w=v===!0?1:-1;for(let U=1;U<=s;U++)d.push(0,p*w,0),u.push(0,w,0),f.push(.5,.5),m++;const C=m;for(let U=0;U<=s;U++){const L=U/s*l+o,X=Math.cos(L),O=Math.sin(L);E.x=S*O,E.y=p*w,E.z=S*X,d.push(E.x,E.y,E.z),u.push(0,w,0),b.x=X*.5+.5,b.y=O*.5*w+.5,f.push(b.x,b.y),m++}for(let U=0;U<s;U++){const N=T+U,L=C+U;v===!0?h.push(L,L+1,N):h.push(L+1,L,N),A+=3}c.addGroup(g,A,v===!0?1:2),g+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new vt(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Js extends vt{constructor(t=1,e=1,n=32,s=1,i=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,i,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new Js(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class wr extends Re{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const i=[],a=[];o(s),c(n),h(),this.setAttribute("position",new oe(i,3)),this.setAttribute("normal",new oe(i.slice(),3)),this.setAttribute("uv",new oe(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(x){const y=new G,v=new G,T=new G;for(let b=0;b<e.length;b+=3)f(e[b+0],y),f(e[b+1],v),f(e[b+2],T),l(y,v,T,x)}function l(x,y,v,T){const b=T+1,E=[];for(let A=0;A<=b;A++){E[A]=[];const S=x.clone().lerp(v,A/b),w=y.clone().lerp(v,A/b),C=b-A;for(let U=0;U<=C;U++)U===0&&A===b?E[A][U]=S:E[A][U]=S.clone().lerp(w,U/C)}for(let A=0;A<b;A++)for(let S=0;S<2*(b-A)-1;S++){const w=Math.floor(S/2);S%2===0?(u(E[A][w+1]),u(E[A+1][w]),u(E[A][w])):(u(E[A][w+1]),u(E[A+1][w+1]),u(E[A+1][w]))}}function c(x){const y=new G;for(let v=0;v<i.length;v+=3)y.x=i[v+0],y.y=i[v+1],y.z=i[v+2],y.normalize().multiplyScalar(x),i[v+0]=y.x,i[v+1]=y.y,i[v+2]=y.z}function h(){const x=new G;for(let y=0;y<i.length;y+=3){x.x=i[y+0],x.y=i[y+1],x.z=i[y+2];const v=p(x)/2/Math.PI+.5,T=g(x)/Math.PI+.5;a.push(v,1-T)}m(),d()}function d(){for(let x=0;x<a.length;x+=6){const y=a[x+0],v=a[x+2],T=a[x+4],b=Math.max(y,v,T),E=Math.min(y,v,T);b>.9&&E<.1&&(y<.2&&(a[x+0]+=1),v<.2&&(a[x+2]+=1),T<.2&&(a[x+4]+=1))}}function u(x){i.push(x.x,x.y,x.z)}function f(x,y){const v=x*3;y.x=t[v+0],y.y=t[v+1],y.z=t[v+2]}function m(){const x=new G,y=new G,v=new G,T=new G,b=new xt,E=new xt,A=new xt;for(let S=0,w=0;S<i.length;S+=9,w+=6){x.set(i[S+0],i[S+1],i[S+2]),y.set(i[S+3],i[S+4],i[S+5]),v.set(i[S+6],i[S+7],i[S+8]),b.set(a[w+0],a[w+1]),E.set(a[w+2],a[w+3]),A.set(a[w+4],a[w+5]),T.copy(x).add(y).add(v).divideScalar(3);const C=p(T);_(b,w+0,x,C),_(E,w+2,y,C),_(A,w+4,v,C)}}function _(x,y,v,T){T<0&&x.x===1&&(a[y]=x.x-1),v.x===0&&v.z===0&&(a[y]=T/2/Math.PI+.5)}function p(x){return Math.atan2(x.z,-x.x)}function g(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new wr(t.vertices,t.indices,t.radius,t.details)}}class tn extends Xc{constructor(t){super(t),this.uuid=Hi(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(new Xc().fromJSON(s))}return this}}const Yg={triangulate:function(r,t,e=2){const n=t&&t.length,s=n?t[0]*e:r.length;let i=wu(r,0,s,e,!0);const a=[];if(!i||i.next===i.prev)return a;let o,l,c,h,d,u,f;if(n&&(i=Qg(r,t,i,e)),r.length>80*e){o=c=r[0],l=h=r[1];for(let m=e;m<s;m+=e)d=r[m],u=r[m+1],d<o&&(o=d),u<l&&(l=u),d>c&&(c=d),u>h&&(h=u);f=Math.max(c-o,h-l),f=f!==0?32767/f:0}return yr(i,a,e,o,l,f,0),a}};function wu(r,t,e,n,s){let i,a;if(s===h_(r,t,e,n)>0)for(i=t;i<e;i+=n)a=Kc(i,r[i],r[i+1],a);else for(i=e-n;i>=t;i-=n)a=Kc(i,r[i],r[i+1],a);return a&&wo(a,a.next)&&(br(a),a=a.next),a}function Qs(r,t){if(!r)return r;t||(t=r);let e=r,n;do if(n=!1,!e.steiner&&(wo(e,e.next)||Be(e.prev,e,e.next)===0)){if(br(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function yr(r,t,e,n,s,i,a){if(!r)return;!a&&i&&i_(r,n,s,i);let o=r,l,c;for(;r.prev!==r.next;){if(l=r.prev,c=r.next,i?$g(r,n,s,i):Zg(r)){t.push(l.i/e|0),t.push(r.i/e|0),t.push(c.i/e|0),br(r),r=c.next,o=c.next;continue}if(r=c,r===o){a?a===1?(r=jg(Qs(r),t,e),yr(r,t,e,n,s,i,2)):a===2&&Jg(r,t,e,n,s,i):yr(Qs(r),t,e,n,s,i,1);break}}}function Zg(r){const t=r.prev,e=r,n=r.next;if(Be(t,e,n)>=0)return!1;const s=t.x,i=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=s<i?s<a?s:a:i<a?i:a,d=o<l?o<c?o:c:l<c?l:c,u=s>i?s>a?s:a:i>a?i:a,f=o>l?o>c?o:c:l>c?l:c;let m=n.next;for(;m!==t;){if(m.x>=h&&m.x<=u&&m.y>=d&&m.y<=f&&bi(s,o,i,l,a,c,m.x,m.y)&&Be(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function $g(r,t,e,n){const s=r.prev,i=r,a=r.next;if(Be(s,i,a)>=0)return!1;const o=s.x,l=i.x,c=a.x,h=s.y,d=i.y,u=a.y,f=o<l?o<c?o:c:l<c?l:c,m=h<d?h<u?h:u:d<u?d:u,_=o>l?o>c?o:c:l>c?l:c,p=h>d?h>u?h:u:d>u?d:u,g=sl(f,m,t,e,n),x=sl(_,p,t,e,n);let y=r.prevZ,v=r.nextZ;for(;y&&y.z>=g&&v&&v.z<=x;){if(y.x>=f&&y.x<=_&&y.y>=m&&y.y<=p&&y!==s&&y!==a&&bi(o,h,l,d,c,u,y.x,y.y)&&Be(y.prev,y,y.next)>=0||(y=y.prevZ,v.x>=f&&v.x<=_&&v.y>=m&&v.y<=p&&v!==s&&v!==a&&bi(o,h,l,d,c,u,v.x,v.y)&&Be(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;y&&y.z>=g;){if(y.x>=f&&y.x<=_&&y.y>=m&&y.y<=p&&y!==s&&y!==a&&bi(o,h,l,d,c,u,y.x,y.y)&&Be(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;v&&v.z<=x;){if(v.x>=f&&v.x<=_&&v.y>=m&&v.y<=p&&v!==s&&v!==a&&bi(o,h,l,d,c,u,v.x,v.y)&&Be(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function jg(r,t,e){let n=r;do{const s=n.prev,i=n.next.next;!wo(s,i)&&Su(s,n,n.next,i)&&Mr(s,i)&&Mr(i,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(i.i/e|0),br(n),br(n.next),n=r=i),n=n.next}while(n!==r);return Qs(n)}function Jg(r,t,e,n,s,i){let a=r;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&a_(a,o)){let l=Tu(a,o);a=Qs(a,a.next),l=Qs(l,l.next),yr(a,t,e,n,s,i,0),yr(l,t,e,n,s,i,0);return}o=o.next}a=a.next}while(a!==r)}function Qg(r,t,e,n){const s=[];let i,a,o,l,c;for(i=0,a=t.length;i<a;i++)o=t[i]*n,l=i<a-1?t[i+1]*n:r.length,c=wu(r,o,l,n,!1),c===c.next&&(c.steiner=!0),s.push(o_(c));for(s.sort(t_),i=0;i<s.length;i++)e=e_(s[i],e);return e}function t_(r,t){return r.x-t.x}function e_(r,t){const e=n_(r,t);if(!e)return t;const n=Tu(e,r);return Qs(n,n.next),Qs(e,e.next)}function n_(r,t){let e=t,n=-1/0,s;const i=r.x,a=r.y;do{if(a<=e.y&&a>=e.next.y&&e.next.y!==e.y){const u=e.x+(a-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=i&&u>n&&(n=u,s=e.x<e.next.x?e:e.next,u===i))return s}e=e.next}while(e!==t);if(!s)return null;const o=s,l=s.x,c=s.y;let h=1/0,d;e=s;do i>=e.x&&e.x>=l&&i!==e.x&&bi(a<c?i:n,a,l,c,a<c?n:i,a,e.x,e.y)&&(d=Math.abs(a-e.y)/(i-e.x),Mr(e,r)&&(d<h||d===h&&(e.x>s.x||e.x===s.x&&s_(s,e)))&&(s=e,h=d)),e=e.next;while(e!==o);return s}function s_(r,t){return Be(r.prev,r,t.prev)<0&&Be(t.next,r,r.next)<0}function i_(r,t,e,n){let s=r;do s.z===0&&(s.z=sl(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==r);s.prevZ.nextZ=null,s.prevZ=null,r_(s)}function r_(r){let t,e,n,s,i,a,o,l,c=1;do{for(e=r,r=null,i=null,a=0;e;){for(a++,n=e,o=0,t=0;t<c&&(o++,n=n.nextZ,!!n);t++);for(l=c;o>0||l>0&&n;)o!==0&&(l===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,o--):(s=n,n=n.nextZ,l--),i?i.nextZ=s:r=s,s.prevZ=i,i=s;e=n}i.nextZ=null,c*=2}while(a>1);return r}function sl(r,t,e,n,s){return r=(r-e)*s|0,t=(t-n)*s|0,r=(r|r<<8)&16711935,r=(r|r<<4)&252645135,r=(r|r<<2)&858993459,r=(r|r<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,r|t<<1}function o_(r){let t=r,e=r;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==r);return e}function bi(r,t,e,n,s,i,a,o){return(s-a)*(t-o)>=(r-a)*(i-o)&&(r-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(i-o)>=(s-a)*(n-o)}function a_(r,t){return r.next.i!==t.i&&r.prev.i!==t.i&&!l_(r,t)&&(Mr(r,t)&&Mr(t,r)&&c_(r,t)&&(Be(r.prev,r,t.prev)||Be(r,t.prev,t))||wo(r,t)&&Be(r.prev,r,r.next)>0&&Be(t.prev,t,t.next)>0)}function Be(r,t,e){return(t.y-r.y)*(e.x-t.x)-(t.x-r.x)*(e.y-t.y)}function wo(r,t){return r.x===t.x&&r.y===t.y}function Su(r,t,e,n){const s=to(Be(r,t,e)),i=to(Be(r,t,n)),a=to(Be(e,n,r)),o=to(Be(e,n,t));return!!(s!==i&&a!==o||s===0&&Qr(r,e,t)||i===0&&Qr(r,n,t)||a===0&&Qr(e,r,n)||o===0&&Qr(e,t,n))}function Qr(r,t,e){return t.x<=Math.max(r.x,e.x)&&t.x>=Math.min(r.x,e.x)&&t.y<=Math.max(r.y,e.y)&&t.y>=Math.min(r.y,e.y)}function to(r){return r>0?1:r<0?-1:0}function l_(r,t){let e=r;do{if(e.i!==r.i&&e.next.i!==r.i&&e.i!==t.i&&e.next.i!==t.i&&Su(e,e.next,r,t))return!0;e=e.next}while(e!==r);return!1}function Mr(r,t){return Be(r.prev,r,r.next)<0?Be(r,t,r.next)>=0&&Be(r,r.prev,t)>=0:Be(r,t,r.prev)<0||Be(r,r.next,t)<0}function c_(r,t){let e=r,n=!1;const s=(r.x+t.x)/2,i=(r.y+t.y)/2;do e.y>i!=e.next.y>i&&e.next.y!==e.y&&s<(e.next.x-e.x)*(i-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==r);return n}function Tu(r,t){const e=new il(r.i,r.x,r.y),n=new il(t.i,t.x,t.y),s=r.next,i=t.prev;return r.next=t,t.prev=r,e.next=s,s.prev=e,n.next=e,e.prev=n,i.next=n,n.prev=i,n}function Kc(r,t,e,n){const s=new il(r,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function br(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function il(r,t,e){this.i=r,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function h_(r,t,e,n){let s=0;for(let i=t,a=e-n;i<e;i+=n)s+=(r[a]-r[i])*(r[i+1]+r[a+1]),a=i;return s}class mr{static area(t){const e=t.length;let n=0;for(let s=e-1,i=0;i<e;s=i++)n+=t[s].x*t[i].y-t[i].x*t[s].y;return n*.5}static isClockWise(t){return mr.area(t)<0}static triangulateShape(t,e){const n=[],s=[],i=[];qc(t),Yc(n,t);let a=t.length;e.forEach(qc);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,Yc(n,e[l]);const o=Yg.triangulate(n,s);for(let l=0;l<o.length;l+=3)i.push(o.slice(l,l+3));return i}}function qc(r){const t=r.length;t>2&&r[t-1].equals(r[0])&&r.pop()}function Yc(r,t){for(let e=0;e<t.length;e++)r.push(t[e].x),r.push(t[e].y)}class je extends Re{constructor(t=new tn([new xt(.5,.5),new xt(-.5,.5),new xt(-.5,-.5),new xt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,s=[],i=[];for(let o=0,l=t.length;o<l;o++){const c=t[o];a(c)}this.setAttribute("position",new oe(s,3)),this.setAttribute("uv",new oe(i,2)),this.computeVertexNormals();function a(o){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1;let u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:f-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3;const g=e.extrudePath,x=e.UVGenerator!==void 0?e.UVGenerator:u_;let y,v=!1,T,b,E,A;g&&(y=g.getSpacedPoints(h),v=!0,u=!1,T=g.computeFrenetFrames(h,!1),b=new G,E=new G,A=new G),u||(p=0,f=0,m=0,_=0);const S=o.extractPoints(c);let w=S.shape;const C=S.holes;if(!mr.isClockWise(w)){w=w.reverse();for(let st=0,Mt=C.length;st<Mt;st++){const I=C[st];mr.isClockWise(I)&&(C[st]=I.reverse())}}const N=mr.triangulateShape(w,C),L=w;for(let st=0,Mt=C.length;st<Mt;st++){const I=C[st];w=w.concat(I)}function X(st,Mt,I){return Mt||console.error("THREE.ExtrudeGeometry: vec does not exist"),st.clone().addScaledVector(Mt,I)}const O=w.length,q=N.length;function k(st,Mt,I){let Rt,gt,Ft;const at=st.x-Mt.x,mt=st.y-Mt.y,bt=I.x-st.x,R=I.y-st.y,M=at*at+mt*mt,z=at*R-mt*bt;if(Math.abs(z)>Number.EPSILON){const $=Math.sqrt(M),ut=Math.sqrt(bt*bt+R*R),B=Mt.x-mt/$,_t=Mt.y+at/$,wt=I.x-R/ut,Pt=I.y+bt/ut,$t=((wt-B)*R-(Pt-_t)*bt)/(at*R-mt*bt);Rt=B+at*$t-st.x,gt=_t+mt*$t-st.y;const Tt=Rt*Rt+gt*gt;if(Tt<=2)return new xt(Rt,gt);Ft=Math.sqrt(Tt/2)}else{let $=!1;at>Number.EPSILON?bt>Number.EPSILON&&($=!0):at<-Number.EPSILON?bt<-Number.EPSILON&&($=!0):Math.sign(mt)===Math.sign(R)&&($=!0),$?(Rt=-mt,gt=at,Ft=Math.sqrt(M)):(Rt=at,gt=mt,Ft=Math.sqrt(M/2))}return new xt(Rt/Ft,gt/Ft)}const H=[];for(let st=0,Mt=L.length,I=Mt-1,Rt=st+1;st<Mt;st++,I++,Rt++)I===Mt&&(I=0),Rt===Mt&&(Rt=0),H[st]=k(L[st],L[I],L[Rt]);const K=[];let W,j=H.concat();for(let st=0,Mt=C.length;st<Mt;st++){const I=C[st];W=[];for(let Rt=0,gt=I.length,Ft=gt-1,at=Rt+1;Rt<gt;Rt++,Ft++,at++)Ft===gt&&(Ft=0),at===gt&&(at=0),W[Rt]=k(I[Rt],I[Ft],I[at]);K.push(W),j=j.concat(W)}for(let st=0;st<p;st++){const Mt=st/p,I=f*Math.cos(Mt*Math.PI/2),Rt=m*Math.sin(Mt*Math.PI/2)+_;for(let gt=0,Ft=L.length;gt<Ft;gt++){const at=X(L[gt],H[gt],Rt);D(at.x,at.y,-I)}for(let gt=0,Ft=C.length;gt<Ft;gt++){const at=C[gt];W=K[gt];for(let mt=0,bt=at.length;mt<bt;mt++){const R=X(at[mt],W[mt],Rt);D(R.x,R.y,-I)}}}const tt=m+_;for(let st=0;st<O;st++){const Mt=u?X(w[st],j[st],tt):w[st];v?(E.copy(T.normals[0]).multiplyScalar(Mt.x),b.copy(T.binormals[0]).multiplyScalar(Mt.y),A.copy(y[0]).add(E).add(b),D(A.x,A.y,A.z)):D(Mt.x,Mt.y,0)}for(let st=1;st<=h;st++)for(let Mt=0;Mt<O;Mt++){const I=u?X(w[Mt],j[Mt],tt):w[Mt];v?(E.copy(T.normals[st]).multiplyScalar(I.x),b.copy(T.binormals[st]).multiplyScalar(I.y),A.copy(y[st]).add(E).add(b),D(A.x,A.y,A.z)):D(I.x,I.y,d/h*st)}for(let st=p-1;st>=0;st--){const Mt=st/p,I=f*Math.cos(Mt*Math.PI/2),Rt=m*Math.sin(Mt*Math.PI/2)+_;for(let gt=0,Ft=L.length;gt<Ft;gt++){const at=X(L[gt],H[gt],Rt);D(at.x,at.y,d+I)}for(let gt=0,Ft=C.length;gt<Ft;gt++){const at=C[gt];W=K[gt];for(let mt=0,bt=at.length;mt<bt;mt++){const R=X(at[mt],W[mt],Rt);v?D(R.x,R.y+y[h-1].y,y[h-1].x+I):D(R.x,R.y,d+I)}}}Y(),ot();function Y(){const st=s.length/3;if(u){let Mt=0,I=O*Mt;for(let Rt=0;Rt<q;Rt++){const gt=N[Rt];rt(gt[2]+I,gt[1]+I,gt[0]+I)}Mt=h+p*2,I=O*Mt;for(let Rt=0;Rt<q;Rt++){const gt=N[Rt];rt(gt[0]+I,gt[1]+I,gt[2]+I)}}else{for(let Mt=0;Mt<q;Mt++){const I=N[Mt];rt(I[2],I[1],I[0])}for(let Mt=0;Mt<q;Mt++){const I=N[Mt];rt(I[0]+O*h,I[1]+O*h,I[2]+O*h)}}n.addGroup(st,s.length/3-st,0)}function ot(){const st=s.length/3;let Mt=0;Z(L,Mt),Mt+=L.length;for(let I=0,Rt=C.length;I<Rt;I++){const gt=C[I];Z(gt,Mt),Mt+=gt.length}n.addGroup(st,s.length/3-st,1)}function Z(st,Mt){let I=st.length;for(;--I>=0;){const Rt=I;let gt=I-1;gt<0&&(gt=st.length-1);for(let Ft=0,at=h+p*2;Ft<at;Ft++){const mt=O*Ft,bt=O*(Ft+1),R=Mt+Rt+mt,M=Mt+gt+mt,z=Mt+gt+bt,$=Mt+Rt+bt;dt(R,M,z,$)}}}function D(st,Mt,I){l.push(st),l.push(Mt),l.push(I)}function rt(st,Mt,I){ft(st),ft(Mt),ft(I);const Rt=s.length/3,gt=x.generateTopUV(n,s,Rt-3,Rt-2,Rt-1);Lt(gt[0]),Lt(gt[1]),Lt(gt[2])}function dt(st,Mt,I,Rt){ft(st),ft(Mt),ft(Rt),ft(Mt),ft(I),ft(Rt);const gt=s.length/3,Ft=x.generateSideWallUV(n,s,gt-6,gt-3,gt-2,gt-1);Lt(Ft[0]),Lt(Ft[1]),Lt(Ft[3]),Lt(Ft[1]),Lt(Ft[2]),Lt(Ft[3])}function ft(st){s.push(l[st*3+0]),s.push(l[st*3+1]),s.push(l[st*3+2])}function Lt(st){i.push(st.x),i.push(st.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return d_(e,n,t)}static fromJSON(t,e){const n=[];for(let i=0,a=t.shapes.length;i<a;i++){const o=e[t.shapes[i]];n.push(o)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new nl[s.type]().fromJSON(s)),new je(n,t.options)}}const u_={generateTopUV:function(r,t,e,n,s){const i=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new xt(i,a),new xt(o,l),new xt(c,h)]},generateSideWallUV:function(r,t,e,n,s,i){const a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],d=t[n*3+2],u=t[s*3],f=t[s*3+1],m=t[s*3+2],_=t[i*3],p=t[i*3+1],g=t[i*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new xt(a,1-l),new xt(c,1-d),new xt(u,1-m),new xt(_,1-g)]:[new xt(o,1-l),new xt(h,1-d),new xt(f,1-m),new xt(p,1-g)]}};function d_(r,t,e){if(e.shapes=[],Array.isArray(r))for(let n=0,s=r.length;n<s;n++){const i=r[n];e.shapes.push(i.uuid)}else e.shapes.push(r.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class El extends wr{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],i=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,i,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new El(t.radius,t.detail)}}class Al extends wr{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Al(t.radius,t.detail)}}class Cl extends Re{constructor(t=.5,e=1,n=32,s=1,i=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:i,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);const o=[],l=[],c=[],h=[];let d=t;const u=(e-t)/s,f=new G,m=new xt;for(let _=0;_<=s;_++){for(let p=0;p<=n;p++){const g=i+p/n*a;f.x=d*Math.cos(g),f.y=d*Math.sin(g),l.push(f.x,f.y,f.z),c.push(0,0,1),m.x=(f.x/e+1)/2,m.y=(f.y/e+1)/2,h.push(m.x,m.y)}d+=u}for(let _=0;_<s;_++){const p=_*(n+1);for(let g=0;g<n;g++){const x=g+p,y=x,v=x+n+1,T=x+n+2,b=x+1;o.push(y,v,b),o.push(v,T,b)}}this.setIndex(o),this.setAttribute("position",new oe(l,3)),this.setAttribute("normal",new oe(c,3)),this.setAttribute("uv",new oe(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Cl(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class $n extends Re{constructor(t=1,e=32,n=16,s=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:i,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let c=0;const h=[],d=new G,u=new G,f=[],m=[],_=[],p=[];for(let g=0;g<=n;g++){const x=[],y=g/n;let v=0;g===0&&a===0?v=.5/e:g===n&&l===Math.PI&&(v=-.5/e);for(let T=0;T<=e;T++){const b=T/e;d.x=-t*Math.cos(s+b*i)*Math.sin(a+y*o),d.y=t*Math.cos(a+y*o),d.z=t*Math.sin(s+b*i)*Math.sin(a+y*o),m.push(d.x,d.y,d.z),u.copy(d).normalize(),_.push(u.x,u.y,u.z),p.push(b+v,1-y),x.push(c++)}h.push(x)}for(let g=0;g<n;g++)for(let x=0;x<e;x++){const y=h[g][x+1],v=h[g][x],T=h[g+1][x],b=h[g+1][x+1];(g!==0||a>0)&&f.push(y,v,b),(g!==n-1||l<Math.PI)&&f.push(v,T,b)}this.setIndex(f),this.setAttribute("position",new oe(m,3)),this.setAttribute("normal",new oe(_,3)),this.setAttribute("uv",new oe(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new $n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Pl extends wr{constructor(t=1,e=0){const n=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],s=[2,1,0,0,3,2,1,3,0,2,3,1];super(n,s,t,e),this.type="TetrahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Pl(t.radius,t.detail)}}class Hn extends Re{constructor(t=1,e=.4,n=12,s=48,i=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:i},n=Math.floor(n),s=Math.floor(s);const a=[],o=[],l=[],c=[],h=new G,d=new G,u=new G;for(let f=0;f<=n;f++)for(let m=0;m<=s;m++){const _=m/s*i,p=f/n*Math.PI*2;d.x=(t+e*Math.cos(p))*Math.cos(_),d.y=(t+e*Math.cos(p))*Math.sin(_),d.z=e*Math.sin(p),o.push(d.x,d.y,d.z),h.x=t*Math.cos(_),h.y=t*Math.sin(_),u.subVectors(d,h).normalize(),l.push(u.x,u.y,u.z),c.push(m/s),c.push(f/n)}for(let f=1;f<=n;f++)for(let m=1;m<=s;m++){const _=(s+1)*f+m-1,p=(s+1)*(f-1)+m-1,g=(s+1)*(f-1)+m,x=(s+1)*f+m;a.push(_,p,x),a.push(p,g,x)}this.setIndex(a),this.setAttribute("position",new oe(o,3)),this.setAttribute("normal",new oe(l,3)),this.setAttribute("uv",new oe(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Hn(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class f_ extends Se{static get type(){return"RawShaderMaterial"}constructor(t){super(t),this.isRawShaderMaterial=!0}}class qt extends ei{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new ne(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ne(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=tu,this.normalScale=new xt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}const Zc={enabled:!1,files:{},add:function(r,t){this.enabled!==!1&&(this.files[r]=t)},get:function(r){if(this.enabled!==!1)return this.files[r]},remove:function(r){delete this.files[r]},clear:function(){this.files={}}};class p_{constructor(t,e,n){const s=this;let i=!1,a=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){o++,i===!1&&s.onStart!==void 0&&s.onStart(h,a,o),i=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(i=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){const d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){const f=c[d],m=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null}}}const m_=new p_;class Rl{constructor(t){this.manager=t!==void 0?t:m_,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(s,i){n.load(t,s,e,i)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}Rl.DEFAULT_MATERIAL_NAME="__DEFAULT";class g_ extends Rl{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const i=this,a=Zc.get(t);if(a!==void 0)return i.manager.itemStart(t),setTimeout(function(){e&&e(a),i.manager.itemEnd(t)},0),a;const o=vr("img");function l(){h(),Zc.add(t,this),e&&e(this),i.manager.itemEnd(t)}function c(d){h(),s&&s(d),i.manager.itemError(t),i.manager.itemEnd(t)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),i.manager.itemStart(t),o.src=t,o}}class __ extends Rl{constructor(t){super(t)}load(t,e,n,s){const i=new en,a=new g_(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){i.image=o,i.needsUpdate=!0,e!==void 0&&e(i)},n,s),i}}class Dl extends Pe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ne(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class v_ extends Dl{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Pe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ne(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const ra=new _e,$c=new G,jc=new G;class Eu{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new xt(512,512),this.map=null,this.mapPass=null,this.matrix=new _e,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new xl,this._frameExtents=new xt(1,1),this._viewportCount=1,this._viewports=[new Ce(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;$c.setFromMatrixPosition(t.matrixWorld),e.position.copy($c),jc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(jc),e.updateMatrixWorld(),ra.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ra),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ra)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Jc=new _e,er=new G,oa=new G;class x_ extends Eu{constructor(){super(new En(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new xt(4,2),this._viewportCount=6,this._viewports=[new Ce(2,1,1,1),new Ce(0,1,1,1),new Ce(3,1,1,1),new Ce(1,1,1,1),new Ce(3,0,1,1),new Ce(1,0,1,1)],this._cubeDirections=[new G(1,0,0),new G(-1,0,0),new G(0,0,1),new G(0,0,-1),new G(0,1,0),new G(0,-1,0)],this._cubeUps=[new G(0,1,0),new G(0,1,0),new G(0,1,0),new G(0,1,0),new G(0,0,1),new G(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,i=t.distance||n.far;i!==n.far&&(n.far=i,n.updateProjectionMatrix()),er.setFromMatrixPosition(t.matrixWorld),n.position.copy(er),oa.copy(n.position),oa.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(oa),n.updateMatrixWorld(),s.makeTranslation(-er.x,-er.y,-er.z),Jc.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Jc)}}class y_ extends Dl{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new x_}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class M_ extends Eu{constructor(){super(new yl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Qc extends Dl{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Pe.DEFAULT_UP),this.updateMatrix(),this.target=new Pe,this.shadow=new M_}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class b_ extends Re{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){const t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}}class w_{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=th(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=th();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function th(){return performance.now()}const eh=new _e;class Au{constructor(t,e,n=0,s=1/0){this.ray=new yo(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new vl,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return eh.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(eh),this}intersectObject(t,e=!0,n=[]){return rl(t,this,n,e),n.sort(nh),n}intersectObjects(t,e=!0,n=[]){for(let s=0,i=t.length;s<i;s++)rl(t[s],this,n,e);return n.sort(nh),n}}function nh(r,t){return r.distance-t.distance}function rl(r,t,e,n){let s=!0;if(r.layers.test(t.layers)&&r.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){const i=r.children;for(let a=0,o=i.length;a<o;a++)rl(i[a],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:cl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=cl);function Ge(r,t,e,n,s,i,a,o,l){const c=l||{},h=!!c.isNuclear;return{id:r,name:t,shortName:e,category:n,explosiveMassKg:s,explosiveType:i,tntKg:a,yieldKt:c.yieldKt||0,isNuclear:h,delivery:o,defaultHob:c.hob||0,allowAirburst:!!c.air,allowFuze:!!c.fuze,maxHob:c.maxHob!==void 0?c.maxHob:h?350:80,defaultEdgePoint:c.edge||null,durationMult:c.dur||1,suctionMult:c.suc||1,occlusionWeight:c.occ!==void 0?c.occ:1,craterMult:c.cr!==void 0?c.cr:1,penMm:c.pen||0,penMode:c.penMode||null,penDepthRcM:c.penRc||0,penDepthSoilM:c.penSoil||0,color:c.col!==void 0?c.col:4937794,isApprox:!!c.approx,sourceNote:c.src||"IATG 01.80",desc:c.desc||""}}const Ei=[Ge("m67_grenade","M67 Frag Grenade","M67","small",.184,"comp_b",.245,"grenade",{fuze:1,cr:.6,col:5137988,src:"IATG 01.80 (Comp B 1.33)",desc:"Fragmentation hand grenade lobbed on a short arc with bounce and fuze delay."}),Ge("m112_c4","M112 C-4 Block","C-4","small",.567,"c4",.777,"placed",{cr:.85,col:9143911,src:"IATG 01.80 (C-4 1.37)",desc:"Placeable demolition charge. Plant multiple blocks and trigger Detonate All."}),Ge("satchel_10kg","10 kg C-4 Satchel","Satchel","small",10,"c4",13.7,"placed",{cr:1.15,col:7301198,src:"IATG 01.80 (C-4 1.37)",desc:"Heavy breacher satchel charge for severing columns, piers, and walls."}),Ge("m821_mortar_81","81 mm M821A2 HE","81mm","arty",.95,"comp_b",1.26,"mortar",{air:1,fuze:1,cr:1,col:6056018,src:"IATG 01.80 (Comp B 1.33)",desc:"High-arc 81 mm mortar bomb plunging steeply onto roofs and trenches."}),Ge("m795_155mm","155 mm M795 HE","155mm","arty",10.8,"tnt",10.8,"shell",{air:1,fuze:1,cr:1.05,col:7173203,src:"IATG 01.80 (TNT 1.00)",desc:"Standard 155 mm high-explosive artillery projectile."}),Ge("m825_wp","155 mm M825A1 WP","WP 155","arty",5.78,"wp",1.45,"airburst",{hob:25,air:1,cr:.25,col:14410470,approx:1,src:"Approx (WP 0.25 eq)",desc:"White phosphorus airburst ejecting 16 burning wedges that ignite forest, timber, and cars."}),Ge("mk82_500lb","Mk 82 500 lb","Mk 82","bombs",87.09,"tritonal",93.19,"bomb",{air:1,fuze:1,cr:1.05,col:4937794,src:"IATG 01.80 (Tritonal 1.07)",desc:"Low-drag general-purpose 500 lb aerial bomb."}),Ge("mk84_2000lb","Mk 84 2000 lb","Mk 84","bombs",428.6,"tritonal",458.6,"bomb",{air:1,fuze:1,dur:1.08,suc:1.05,cr:1.2,col:4082488,src:"IATG 01.80 (Tritonal 1.07)",desc:"Heavy 2000 lb bomb producing wide craters and structural collapse."}),Ge("gbu39_sdb","GBU-39 SDB","SDB","bombs",16,"afx757",21.6,"glide",{air:1,fuze:1,cr:1.1,pen:350,penMode:"bunker",penRc:1.2,penSoil:4,col:7370877,approx:1,src:"Approx (AFX-757 1.35 eq, 1.2 m RC pen)",desc:"Diamond-wing glide bomb with precision concrete penetration."}),Ge("gbu57_mop","GBU-57 MOP","MOP","bombs",2400,"afx757",3240,"penetrator",{hob:-12,fuze:1,dur:1.12,cr:2.2,pen:1800,penMode:"bunker",penRc:8,penSoil:60,col:3093819,approx:1,src:"Approx (8 m RC / 60 m soil pen)",desc:"Massive Ordnance Penetrator burrowing 12 m to defeat buried command tunnels."}),Ge("gau8_strafe","GAU-8/A 30 mm Run","GAU-8","bombs",.058,"api_hei",.058,"strafe",{cr:.35,pen:75,penMode:"ke",col:14262587,approx:1,src:"Approx (30-rd API/HEI, 75 mm RHA)",desc:"30-round A-10 sweep with alternating 75 mm KE armor-piercing and HEI shells."}),Ge("gbu43_moab","GBU-43/B MOAB","MOAB","bombs",8500,"h6",11475,"airburst",{hob:15,air:1,dur:1.25,suc:1.15,occ:.9,cr:1,col:10134427,src:"IATG 01.80 (H-6 1.35)",desc:"Parachute-deployed massive airburst bomb forming a crisp Mach stem."}),Ge("foab","FOAB (ATBIP)","FOAB","bombs",7100,"foab",44e3,"airburst",{hob:18,air:1,dur:1.8,suc:1.8,occ:.25,cr:.85,col:10904120,approx:1,src:"Approx (~44 t TNTe, 1.8x td/suction, 0.25 occ)",desc:"Fuel-air aerosol cloud with secondary ignition, extended suction, and diffraction."}),Ge("m270_mlrs","MLRS M26 (6x)","MLRS","missiles",23,"comp_b",30.6,"salvo",{air:1,col:5200455,approx:1,src:"Approx (23 kg Comp B eq x 6)",desc:"Ripple-fired 6-rocket saturation salvo across a wide dispersion footprint."}),Ge("atacms_m57","ATACMS M57","ATACMS","missiles",227,"pbxn109",265.6,"dive",{air:1,fuze:1,dur:1.05,cr:1.25,col:6054488,approx:1,src:"Approx (PBXN-109 1.17 eq)",desc:"Mach 3 steep-dive tactical ballistic missile with deep cratering warhead."}),Ge("m829a4_apfsds","M829A4 APFSDS","APFSDS","armor",0,"du_ke",0,"tank_ap",{cr:.2,pen:780,penMode:"ke",col:12759680,approx:1,src:"Approx (780 mm RHA KE)",desc:"120 mm fin-stabilized kinetic dart with high penetration and exit spall."}),Ge("m830a1_heat","M830A1 HEAT-MP","HEAT","armor",2.1,"comp_b",2.79,"tank_heat",{cr:.75,pen:550,penMode:"ce",col:3882554,approx:1,src:"IATG/Approx (550 mm RHA CE)",desc:"120 mm shaped-charge round combining armor jet penetration and blast."}),Ge("hesh_120","120 mm HESH","HESH","armor",4.2,"c4",5.75,"tank_hesh",{cr:.9,pen:180,penMode:"hesh",col:12098354,approx:1,src:"IATG/Approx (180 mm RHA / RC scab)",desc:"High-explosive squash head inducing rear-face armor and concrete scabbing."}),Ge("he_frag_120","120 mm HE-Frag","HE-Frag","armor",3.5,"comp_b",4.66,"tank_he",{air:1,cr:.95,pen:45,penMode:"he",col:6123086,src:"IATG 01.80 (Comp B 1.33)",desc:"Direct-fire 120 mm high-explosive fragmentation shell from the M1A2 turret."}),Ge("m388_davy_crockett","M388 Davy Crockett","M388","nukes",0,"fission",2e4,"nuke_airburst",{yieldKt:.02,isNuclear:1,hob:12,air:1,maxHob:350,occ:.7,cr:1,col:8029552,approx:1,src:"G&D 1977 analytical fit (0.02 kt)",desc:"20 t tactical fission warhead showing a full blast/thermal gradient across 1 km."}),Ge("b61_mod12","B61 Mod 12 (0.3 kt)","B61-12","nukes",0,"fission",3e5,"nuke_airburst",{yieldKt:.3,isNuclear:1,hob:0,air:1,maxHob:350,occ:.6,cr:1,col:13159632,approx:1,src:"G&D 1977 analytical fit (0.3 kt)",desc:"Dialable-HOB 0.3 kt fission bomb; glassed crater at HOB 0 m."}),Ge("w80_tactical","W80 Tactical (5 kt)","W80 5kt","nukes",0,"fission",5e6,"nuke_airburst",{yieldKt:5,isNuclear:1,hob:160,air:1,maxHob:350,edge:[400,0,-400],occ:.5,cr:1,col:11581631,approx:1,src:"G&D 1977 analytical fit (5 kt)",desc:"5 kt tactical nuclear warhead; edge preset (400,0,-400) reveals full zone gradient."})],ol=Object.create(null);for(let r=0;r<Ei.length;r++)ol[Ei[r].id]=Ei[r];const S_={m934_mortar:"m821_mortar_81",m107_155mm:"m795_155mm"},sh=[{id:"small",label:"Small"},{id:"arty",label:"Arty"},{id:"bombs",label:"Bombs"},{id:"missiles",label:"Missiles"},{id:"armor",label:"Armor"},{id:"nukes",label:"Nukes"}];function As(r){return r&&(ol[r]||ol[S_[r]])||null}function aa(r){if(!r)return"KE";const t=r.isApprox?"~":"",e=Number(r.yieldKt);if(r.isNuclear||Number.isFinite(e)&&e>0)return t+(e>=1?(e%1?e.toFixed(2):e.toFixed(0))+" kt":Math.round(e*1e3)+" t");const n=Number(r.tntKg);return!Number.isFinite(n)||n<=0?"KE":n>=1e3?t+(n/1e3).toFixed(n>=1e4?1:2)+" t":n>=100?t+Math.round(n)+" kg":t+n.toFixed(n>=10?1:2)+" kg"}const T_=r=>Math.pow(Math.max(0,Math.min(1,r)),2.2),Fi=101.325,Ai=343,E_=Math.cbrt(1.8),Wn=(r,t,e,n,s,i)=>({psoKpa:r,impulseKpaMs:t,density:e,solid:n,flammable:s,source:i}),ps={glass:Wn(1.28,25,2500,!1,!1,"FEMA 426"),timber:Wn(10.3,220,600,!1,!0,"G&D 1977 T5.145"),brick:Wn(11,350,1900,!0,!1,"UFC/Empirical"),cmu:Wn(16.2,350,1400,!0,!1,"UFC/Empirical"),concrete:Wn(26.6,1668,2400,!0,!1,"UFC 3-340-02"),rc_heavy:Wn(65,3200,2450,!0,!1,"UFC/Approx"),steel:Wn(140,5e3,7850,!0,!1,"Approx"),rha:Wn(450,12e3,7850,!0,!1,"Approx"),fuel:Wn(12,180,850,!1,!0,"Approx"),ammo:Wn(18,200,1100,!1,!0,"Approx")},qs={scorchCalCm2:4,igniteCalCm2:8,bendKpa:14,stripKpa:20,snapKpa:28},Xn=(r,t,e,n,s,i,a)=>({front:r,side:t,rear:e,top:n,opKillKpa:s,turretTossOnHullPen:!!i,flammableFuel:!!a}),Cs={mbt_m1a2:Xn([720,1200],[200,320],[70,90],[55,70],220,0,0),mbt_t72:Xn([520,780],[120,220],[60,80],[40,55],180,1,0),ifv_bmp:Xn([38,55],[20,28],[16,20],[12,16],75,0,1),truck_mil:Xn([6,6],[4,4],[4,4],[3,3],28,0,1),sam_tel:Xn([12,15],[8,10],[6,8],[5,6],35,0,1),civ_vehicle:Xn([4,4],[3,3],[3,3],[2,2],22,0,1),plate_100:Xn([200,200],[200,200],[200,200],[100,100],450,0,0),plate_250:Xn([500,500],[500,500],[500,500],[250,250],450,0,0),plate_400:Xn([800,800],[800,800],[800,800],[400,400],450,0,0),pillbox_rc:Xn([420,500],[420,500],[320,380],[420,500],140,0,0)},ih=["glass","timber","brick","cmu","concrete","steel"],Sr=(r,t,e)=>r<t?t:r>e?e:r,Cu=(r,t)=>Object.prototype.hasOwnProperty.call(r,t),ln=(r,t)=>{let e=0,n=1;for(let s=0;s<r.length;s++)e+=r[s]*n,n*=t;return Math.exp(e)},Il=r=>2*r*(7*Fi+4*r)/(7*Fi+r),A_=r=>{const t=Math.log(r);return r<2.9?ln([7.2106,-2.1069,-.3229,.1117,.0685],t):r<23.8?ln([7.5938,-3.0523,.40977,.0261,-.01267],t):ln([6.0536,-1.4066],t)},C_=(r,t)=>{if(r>=40)return Il(t);const e=Math.log(r),n=r<2?ln([9.006,-2.6893,-.6295,.1011,.29255],e):ln([8.8396,-1.733,-2.64,2.293,-.8232,.14247,-.0099],e);return Math.min(14*t,n)},P_=r=>{const t=Math.log(r);return r<.96?ln([5.522,1.117,.6,-.292,-.087],t):r<2.38?ln([5.465,-.308,-1.464,1.362,-.432],t):r<33.7?ln([5.2749,-.4677,-.2499,.0588,-.00554],t):ln([5.9825,-1.062],t)},Pu=[-.7137,1.5732,.5561,-.4213,.1054,-.00929],Ru=[-2.4608,7.1639,-5.6215,2.2711,-.44994,.03486],Du=Math.log(40),R_=ln(Pu,Du),D_=ln(Ru,Du),I_=r=>r<1.32?ln([-.7604,1.8058,.1257,-.0437,-.031,-.00669],Math.log(r)):r<40?ln(Pu,Math.log(r)):R_+(r-40)/.343,z_=r=>r<1.02?ln([.5426,3.2299,-1.5931,-5.9667,-4.0815,-.9149],Math.log(r)):r<2.8?ln([.544,2.7082,-9.7354,14.3425,-9.7791,2.8535],Math.log(r)):r<40?ln(Ru,Math.log(r)):D_*Math.pow(r/40,.18),L_=(r,t)=>{if(t<=1)return 1;const e=Math.sqrt(Math.max(0,r*r-t*t))/Math.max(.1,t);return Sr(1.3+.55*(e/(.65+e))*(.55+.45*Math.exp(-Math.pow((e-1.8)/3,2))),1,2)},rh=r=>Fi*(26e5/(r*r*r)+6800/Math.pow(r,1.82)+84/Math.pow(r,1.08));function zl(r,t,e=0,n={}){const s=Math.max(.01,Number(r)||0),i=Number(e)||0,a=n||{},o=a.durationMult!==void 0?a.durationMult:1,l=a.suctionMult!==void 0?a.suctionMult:1,c=a.occlusionFactor!==void 0?Sr(a.occlusionFactor,0,1):1,h=i>1,d=Math.max(.01,h?s/1.8:s),u=Math.cbrt(d),f=Math.max(.01,Number(t)||0),m=Math.max(.2,f/u),_=h?L_(f,i):1,p=A_(m),g=C_(m,p),x=p*_*c,y=_===1&&c===1?g:Math.min(14*x,Math.max(Il(x),g*_*c)),v=P_(m)*u*_*o*c,T=I_(m)*u/1e3,b=z_(m)*u/1e3*o,E=-Math.min(35*l,x*.28/(1+.015*x)*l),A=b*2.4;return{model:"swisdak_1994",tntKg:s,effectiveW:d,range:f,hob:i,Z:m,psoKpa:x,prKpa:y,isKpaMs:v,taSec:T,tdSec:b,shockVelocityMs:Ai*Math.sqrt(1+6/7*(x/Fi)),pNegKpa:E,tNegSec:A,iNegKpaMs:.45*Math.abs(E)*A*1e3,machFactor:_,isAirburst:h,audioDelaySec:f/Ai,thermalFluenceCalCm2:0}}function dr(r,t,e=!0){const n=Math.max(0,Number(r)||0);if(n<=0)return{fluenceCalCm2:0,transmittance:1,scorch:!1,ignite:!1};const s=Math.max(1,Number(t)||1),i=e===!1?.25:.35,a=Math.exp(-s/6e3),o=i*n*1e8/(4*Math.PI*s*s)*a;return{fluenceCalCm2:o,transmittance:a,scorch:o>=qs.scorchCalCm2,ignite:o>=qs.igniteCalCm2}}function Ll(r,t,e=0,n={}){const s=Math.max(.001,Number(r)||.001),i=Math.cbrt(s),a=Math.max(0,Number(e)||0),o=Math.max(0,Number(t)||0),l=n||{},c=l.durationMult!==void 0?l.durationMult:1,h=l.suctionMult!==void 0?l.suctionMult:1,d=l.occlusionFactor!==void 0?Sr(l.occlusionFactor,0,1):1,u=Math.max(1,Math.hypot(o,a)),f=Math.max(10,u/i),m=a>1;let _=1,p;if(m){const O=o/Math.max(1,a);_=Math.min(1.9,1.15+.72*(O/(.85+O))),p=rh(f)*_}else p=rh(f/E_);const g=p*d,x=Il(g),y=u/(Ai*Math.sqrt(1+.55*(p/Fi))),v=i*(.14+.16*Math.log(1+f/80))*c,T=.36*g*v*1e3,b=-Math.min(35*h,g*.28/(1+.015*g)*h),E=v*2.4,A=dr(s,u,m),S=(m?44.2:54.9)*Math.pow(s,.4),w=Math.pow(s,.44),C=a<=0?1:Math.max(0,1-a/(1.2*S)),U=Math.pow(s,.3),N=19*U*C,L=4.6*U*C,X=s*1e6;return{model:"glasstone_dolan_fit",isApprox:!0,yieldKt:s,tntKg:X,range:o,slantRange:u,hob:a,Z:u/Math.cbrt(X),psoKpa:g,prKpa:x,isKpaMs:T,taSec:y,tdSec:v,shockVelocityMs:Ai*Math.sqrt(1+6/7*(g/Fi)),pNegKpa:b,tNegSec:E,iNegKpaMs:.45*Math.abs(b)*E*1e3,machFactor:_,isAirburst:m,audioDelaySec:u/Ai,thermalFluenceCalCm2:A.fluenceCalCm2*d,transmittance:A.transmittance,fireballRadiusM:S,t1MaxSec:.0025*w,tMinSec:.006*w,t2MaxSec:.0417*w,craterRadius:N,craterDepth:L,glassed:s>=.01&&L>=.8}}function N_(r,t,e){if(r<=0||t<=0||e<=0)return 1.5;const n=Sr(e/1e3/(r*t),.05,.495);let s=.01,i=20;for(let a=0;a<24;a++){const o=.5*(s+i);(o-1+Math.exp(-o))/(o*o)>n?s=o:i=o}return .5*(s+i)}const la=(r,t,e,n)=>r<0||e<=0||t<=0?0:t*(1-r/e)*Math.exp(-n*(r/e));function oh(r,t=64){const e=r||{},n=Math.max(8,Math.floor(Number(t)||64)),s=Math.max(0,Number(e.taSec)||0),i=Math.max(0,Number(e.psoKpa)||0),a=Math.max(0,Number(e.tdSec)||0),o=Math.max(0,Number(e.isKpaMs)||0),l=Math.max(0,Number(e.tNegSec)||a*2.4),c=a+l,h=new Float32Array(n),d=new Float32Array(n);if(i<=0||c<=0)return{taSec:s,psoKpa:i,tdSec:a,isKpaMs:o,peakSuctionKpa:0,tNegSec:l,b:1.5,totalDurSec:c,timesSec:h,pressuresKpa:d,minKpa:0,maxKpa:0};const u=N_(i,a,o),f=la(a*(1+1/Math.max(.05,u)),i,a,u),m=Math.min(Number(e.pNegKpa)||0,f),_=f<-1e-6&&Math.abs(f)>Math.abs(m)*.05,p=_?m/f:0;let g=0,x=i;for(let y=0;y<n;y++){const v=y/(n-1)*c;h[y]=v;const T=y===0?i:v<=a?la(v,i,a,u):_?la(v,i,a,u)*p:m*Math.sin(Math.PI*Math.pow(Sr((v-a)/Math.max(1e-6,l),0,1),.72));d[y]=T,T<g&&(g=T),T>x&&(x=T)}return{taSec:s,psoKpa:i,tdSec:a,isKpaMs:o,peakSuctionKpa:m,tNegSec:l,b:u,totalDurSec:c,timesSec:h,pressuresKpa:d,minKpa:g,maxKpa:x}}function fo(r,t,e=0,n=0){const s=Number(t)||0,i=Math.max(0,Number(e)||0),a=Number(n)||0,o=Number(r)||0;if(s<=0||a<=0&&o<=0)return 0;const l=a>0?d=>Ll(a,d,i).psoKpa:d=>zl(o,Math.hypot(d,i),i).psoKpa;if(l(.1)<s)return 0;if(l(1200)>=s)return 1200;let c=.1,h=1200;for(let d=0;d<34;d++){const u=.5*(c+h);l(u)>=s?c=u:h=u}return c}const k_=(r,t=0,e=0)=>({glass:fo(r,ps.glass.psoKpa,t||0,e||0),brick:fo(r,ps.brick.psoKpa,t||0,e||0),concrete:fo(r,ps.concrete.psoKpa,t||0,e||0)});function F_(r,t=0,e=0,n=0){const s=Number(n)||0,i=Number(t)||0;if(s>0){const m=Math.max(.001,s),_=(i>1?44.2:54.9)*Math.pow(m,.4),p=i<=0?1:Math.max(0,1-i/(1.2*_)),g=Math.pow(m,.3),x=19*g*p,y=4.6*g*p;return{radius:x,depth:y,rimHeight:Math.min(4,y*.24),ejectaRadius:x*1.9,glassed:m>=.01&&y>=.8}}const a=Number(r)||0;if(a<.05)return{radius:0,depth:0,rimHeight:0,ejectaRadius:0,glassed:!1};const o=Math.cbrt(a),l=Math.max(Number(e)||0,i<0?-i:0),c=Math.max(0,i);let h=1,d=1;if(l>0){const m=l/Math.max(.5,o);if(m<=.4){const _=m/.4;d=1+1.2*_,h=1+.35*_}else if(m<=1.2)d=2.2,h=1.35;else{const _=Math.max(.75,1-.12*(m-1.2));d=2.2*_,h=1.35*_}}else if(c>0){const m=c/Math.max(.25,o);if(m>=1.6)return{radius:0,depth:0,rimHeight:0,ejectaRadius:0,glassed:!1};d=Math.pow(1-m/1.6,1.35),h=Math.pow(d,.7)}const u=Math.min(32,.72*o*h),f=Math.min(12,.28*o*d);return{radius:u,depth:f,rimHeight:Math.min(2.8,f*.22),ejectaRadius:u*1.85,glassed:!1}}function Iu(r,t,e){if(r<=0||t<=0)return 0;const n=Cu(ps,e)?ps[e]:ps.concrete,s=r/n.psoKpa,i=t/n.impulseKpaMs;return 1/(.88/s+.12/(i+.05*s))}function ah(r,t){const e={};for(let n=0;n<ih.length;n++){const s=ih[n],i=Iu(r,t,s);e[s]=i>=1?"FAIL":i>=.45?"DAMAGED":"SURVIVE"}return e}function U_(r,t){const e=Math.max(0,Number(t)||0)/Math.max(1,Number(r)||1),n=e>=1,s=n?Math.min(1,.55+.45*Math.min(1,e-1)):e>=.65?.25*((e-.65)/.35):0;return{penetrated:n,ratio:e,spallSeverity:s}}function lh(r,t,e,n,s,i){const a=Cu(Cs,r)?Cs[r]:Cs.civ_vehicle,o=t==="side"||t==="rear"||t==="top"?t:"front",l=s==="ce"?"ce":s||"ke",c=a[o][l==="ce"?1:0]/Math.max(.25,Math.abs(Math.cos(Number(e)||0))),h=Math.max(0,Number(n)||0),d=h/Math.max(1,c);let u="no_pen",f=0;return d>=1?(u=a.turretTossOnHullPen&&i!==!1?"turret_toss":"pen",f=Math.min(1,.55+.45*Math.min(1,d-1))):d>=.85?(u="partial_pen",f=l==="hesh"?.65:.35):l==="hesh"&&d>=.45&&(u="partial_pen",f=.55),{facing:o,losMm:c,penMm:h,ratio:d,outcome:u,spallSeverity:f}}function O_(r,t,e,n){const s=Math.max(0,Number(r)||0),i=Math.max(0,Number(t)||0),a=Math.max(.1,Number(e)||.1),o=Math.max(0,Number(n)||0),l=i>0?Math.min(1,o/i):o>0?1:0,c=s*Math.max(0,1-l),h=i>0?Math.min(o,i)+Math.min(a,c):Math.min(a,s);return{defeated:c>=a,depthAchievedM:h,effectiveSlabMm:a*1e3,ratio:c/a}}const nr=9.81;function Os(r,t,e){return r<t?t:r>e?e:r}function B_(r=16,t=6){const e=(r+1)*(t+1),n=new Float32Array(e*3),s=new Float32Array(e*3);let i=0;for(let h=0;h<=t;h++){const d=h/t*Math.PI*.45,u=Math.sin(d),f=Math.cos(d);for(let m=0;m<=r;m++){const _=m/r*Math.PI*2,p=u*Math.cos(_),g=f,x=u*Math.sin(_);n[i]=p,n[i+1]=g,n[i+2]=x,s[i]=p,s[i+1]=g,s[i+2]=x,i+=3}}const a=new Uint16Array(r*t*6);let o=0;const l=r+1;for(let h=0;h<t;h++)for(let d=0;d<r;d++){const u=h*l+d,f=u+1,m=u+l,_=m+1;a[o]=u,a[o+1]=f,a[o+2]=m,a[o+3]=f,a[o+4]=_,a[o+5]=m,o+=6}const c=new Re;return c.setAttribute("position",new Ae(n,3)),c.setAttribute("normal",new Ae(s,3)),c.setIndex(new Ae(a,1)),c}class G_{constructor(t,e,n,s,i){this.scene=t,this.world=e,this.destruction=n,this.vfx=s,this.audio=i,this.WEAPONS=Ei,this.selectedWeapon=As("mk84_2000lb"),this.airburstMeters=Math.max(0,this.selectedWeapon?.defaultHob||0),this.fuzeSeconds=0,this.group=new ce,this.group.name="bz_munitions_group",this.scene.add(this.group),this.projectiles=[],this.placedCharges=[],this.pendingSalvos=[],this.pendingStrafes=[],this.pendingDetonations=[],this.pendingAerosols=[],this.wpProjectiles=[],this._nextProjId=1,this._raycaster=new Au,this._tmpA=new G,this._tmpB=new G,this._zAxis=new G(0,0,1),this._tmpQ=new _s,this._initAssets()}_initAssets(){const t={cyl:new vt(.18,.22,1.8,10),cone:new Js(.18,.55,10),fin:new nt(.04,.36,.45),wing:new nt(1.75,.04,.38),c4:new nt(.45,.2,.32),satchel:new nt(.75,.38,.55),led:new nt(.08,.08,.08),sphere:new $n(.22,12,10),dart:new vt(.035,.035,.9,6),exhaust:new Js(.24,1.2,8),chute:B_(16,6),cord:new vt(.02,.02,1,4)};t.cyl.rotateX(Math.PI*.5),t.cone.rotateX(Math.PI*.5),t.dart.rotateX(Math.PI*.5),t.exhaust.rotateX(-Math.PI*.5),this._geo=t,this._mat={steel:new qt({color:3883592,roughness:.44,metalness:.72}),olive:new qt({color:4937794,roughness:.6,metalness:.3}),tan:new qt({color:9143911,roughness:.78,metalness:.1}),wp:new qt({color:14410470,roughness:.5,metalness:.18}),chrome:new qt({color:13160148,roughness:.22,metalness:.88}),gold:new qt({color:12759680,roughness:.35,metalness:.75}),copper:new qt({color:10904120,roughness:.42,metalness:.55}),nukeBand:new qt({color:16096779,roughness:.35,metalness:.45}),chute:new qt({color:15855593,roughness:.88,side:Fe}),exhaust:new Ds({color:16758861}),ledOn:new Ds({color:16722474}),ledOff:new Ds({color:3803144}),cord:new Ds({color:13223096})}}_addFins(t,e,n){for(let s=0;s<4;s++){const i=new pt(this._geo.fin,this._mat.steel);i.scale.setScalar(e);const a=s*Math.PI*.5;i.rotation.z=a,i.position.set(Math.sin(a)*.22*e,Math.cos(a)*.22*e,n*e),t.add(i)}}_buildMesh(t){const e=new ce,n=t.delivery;if(n==="placed"){const c=t.id==="satchel_10kg";e.add(new pt(c?this._geo.satchel:this._geo.c4,this._mat.tan));const h=new pt(this._geo.led,this._mat.ledOn);return h.position.set(0,c?.21:.12,0),h.name="blink_led",e.add(h),e}if(n==="grenade"){const c=new pt(this._geo.sphere,this._mat.olive);c.scale.setScalar(.64),e.add(c);const h=new pt(this._geo.fin,this._mat.steel);return h.scale.set(.5,.25,.22),h.position.set(0,.12,0),e.add(h),e}if(n==="tank_ap"){e.add(new pt(this._geo.dart,this._mat.gold));for(let c=0;c<2;c++){const h=new pt(this._geo.fin,this._mat.steel);h.scale.set(.5,.4,.45),h.position.set(0,0,-.35),h.rotation.z=c*Math.PI*.5,e.add(h)}return e}if(n==="tank_heat"||n==="tank_hesh"||n==="tank_he"){const c=n==="tank_hesh"?this._mat.gold:this._mat.steel,h=new pt(this._geo.cyl,c);h.scale.set(.42,.42,.48);const d=new pt(this._geo.cone,c);return d.scale.set(.42,.42,.5),d.position.set(0,0,.55),e.add(h,d),e}if(t.id==="m388_davy_crockett"){const c=new pt(this._geo.sphere,this._mat.olive);c.scale.set(2.2,2.2,2.8),c.position.set(0,0,.55);const h=new pt(this._geo.cyl,this._mat.nukeBand);h.scale.set(1.4,1.4,.25),h.position.set(0,0,.15);const d=new pt(this._geo.cyl,this._mat.steel);d.scale.set(.55,.55,.75),d.position.set(0,0,-.65);const u=new pt(this._geo.exhaust,this._mat.exhaust);return u.scale.set(.85,.85,1.25),u.position.set(0,0,-1.65),e.add(c,h,d,u),this._addFins(e,1.15,-.95),e}if(t.id==="b61_mod12"||t.id==="w80_tactical"){const c=t.id==="w80_tactical",h=c?2.4:2.1,d=new pt(this._geo.cyl,this._mat.chrome);d.scale.set(h*.92,h*.92,h*1.15);const u=new pt(this._geo.cone,c?this._mat.steel:this._mat.nukeBand);u.scale.set(h*.92,h*.92,h*1.25),u.position.set(0,0,1.32*h);const f=new pt(this._geo.cyl,this._mat.nukeBand);if(f.scale.set(h*1,h*1,h*.18),f.position.set(0,0,.32*h),e.add(d,u,f),this._addFins(e,h*1.05,-.95),c){const m=new pt(this._geo.wing,this._mat.chrome);m.scale.set(h,h,h),m.position.set(0,.08*h,0);const _=new pt(this._geo.exhaust,this._mat.exhaust);_.scale.set(h*.8,h*.8,h*1.55),_.position.set(0,0,-1.85*h),e.add(m,_)}return e}const i={m821_mortar_81:.58,m795_155mm:.72,m825_wp:.72,m270_mlrs:1.15,atacms_m57:2,mk82_500lb:1.25,mk84_2000lb:1.85,gbu39_sdb:1.15,gbu57_mop:2.85,gbu43_moab:3.2,foab:3.1}[t.id]||1,a=t.id==="m825_wp"||t.id==="gbu43_moab"?this._mat.wp:t.id==="foab"?this._mat.copper:t.delivery==="salvo"||t.delivery==="dive"||t.delivery==="glide"||t.delivery==="penetrator"?this._mat.steel:this._mat.olive,o=new pt(this._geo.cyl,a);o.scale.setScalar(i);const l=new pt(this._geo.cone,a);if(l.scale.setScalar(i),l.position.set(0,0,1.15*i),e.add(o,l),this._addFins(e,i,-.78),t.delivery==="glide"){const c=new pt(this._geo.wing,this._mat.steel);c.scale.setScalar(i),c.position.set(0,.14*i,.12*i),e.add(c)}if(t.delivery==="salvo"||t.delivery==="dive"){const c=new pt(this._geo.exhaust,this._mat.exhaust);c.scale.set(i*.9,i*.9,i*1.4),c.position.set(0,0,-1.65*i),e.add(c)}if(t.id==="gbu43_moab"||t.id==="foab"){const c=new ce;c.name="chute_group";const h=new pt(this._geo.chute,this._mat.chute);h.scale.set(2.8,1.8,2.8),h.position.set(0,5.2,0),c.add(h);for(let d=0;d<4;d++){const u=new pt(this._geo.cord,this._mat.cord);u.scale.set(1,5,1);const f=d*Math.PI*.5;u.position.set(Math.cos(f)*.95,2.9,Math.sin(f)*.95),u.rotation.z=Math.cos(f)*.34,u.rotation.x=-Math.sin(f)*.34,c.add(u)}e.add(c)}return e}_groundY(t,e){return this.world&&typeof this.world.getTerrainHeight=="function"?this.world.getTerrainHeight(t,e):0}_distToCam(t,e,n){const s=this.vfx?.camera?.position||this.audio?.lastCamPos;return s?Math.hypot(t-s.x,e-s.y,n-s.z):Math.hypot(t,e,n)}getById(t){return As(t)}getSelectedWeapon(){return this.selectedWeapon}selectWeapon(t){const e=As(t);return e?(this.selectedWeapon=e,this.airburstMeters=Math.max(0,e.defaultHob||0),!0):!1}setAirburst(t){const e=Number(t);return Number.isFinite(e)?(this.airburstMeters=Os(e,0,350),this.airburstMeters):this.airburstMeters}setFuze(t){const e=Number(t);return Number.isFinite(e)?(this.fuzeSeconds=Os(e,0,5),this.fuzeSeconds):this.fuzeSeconds}getPlacedCount(){return this.placedCharges.length}_resolveHob(t,e){if(!t.allowAirburst)return 0;const n=t.maxHob!==void 0?t.maxHob:t.isNuclear?350:80;return e&&e.hobMeters!==void 0?Os(Number(e.hobMeters)||0,0,n):this.selectedWeapon&&t.id===this.selectedWeapon.id?Os(this.airburstMeters,0,n):Os(Math.max(0,t.defaultHob||0),0,n)}_orientMesh(t,e,n,s,i){if(i){t.rotation.set(0,0,0);return}const a=Math.hypot(e,n,s);a<.01||(this._tmpA.set(e/a,n/a,s/a),this._tmpQ.setFromUnitVectors(this._zAxis,this._tmpA),t.quaternion.copy(this._tmpQ))}_triggerDetonation(t,e,n,s,i){const a=i||{},o=a.hobMeters!==void 0?a.hobMeters:0,l=a.buriedDepth!==void 0?a.buriedDepth:0,c=!!(a.isAirburst||o>1),h=!!t.isNuclear,d={weaponId:t.id,x:e,y:n,z:s,tntKg:a.tntKg!==void 0?a.tntKg:t.tntKg,yieldKt:a.yieldKt!==void 0?a.yieldKt:t.yieldKt||0,isNuclear:h,hobMeters:o,buriedDepth:l,isAirburst:c,durationMult:t.durationMult||1,suctionMult:t.suctionMult||1,occlusionWeight:t.occlusionWeight!==void 0?t.occlusionWeight:1,craterMult:t.craterMult!==void 0?t.craterMult:1,penMm:a.penMm!==void 0?a.penMm:t.penMm||0,penMode:a.penMode!==void 0?a.penMode:t.penMode||null,penDepthRcM:t.penDepthRcM||0,penDepthSoilM:t.penDepthSoilM||0,isShapedCharge:!!(a.isShapedCharge||t.delivery==="tank_heat"),isHesh:!!(a.isHesh||t.delivery==="tank_hesh"),isIncendiary:!!(a.isIncendiary||t.id==="m825_wp"||h),directHitVehicleId:a.directHitVehicleId||null};return t.id==="m825_wp"&&!a.skipWedges&&this._spawnWPWedges(e,Math.max(n,this._groundY(e,s)+2),s,16),this.destruction&&typeof this.destruction.applyDetonation=="function"?this.destruction.applyDetonation(d):(this.vfx&&(h&&typeof this.vfx.spawnNuclearDetonation=="function"?this.vfx.spawnNuclearDetonation(d):typeof this.vfx.spawnDetonation=="function"&&this.vfx.spawnDetonation(d)),null)}_spawnWPWedges(t,e,n,s){for(let i=0;i<s;i++){const a=i/s*Math.PI*2+(Math.random()-.5)*.35,o=7+Math.random()*14;this.wpProjectiles.push({x:t,y:e,z:n,vx:Math.cos(a)*o,vy:1.5+Math.random()*5,vz:Math.sin(a)*o,age:0})}}_readTurretMuzzle(t,e,n,s,i){const a={x:-54,y:2.35,z:160},o=this.world?.turret;if(!o){const f=t-a.x,m=e-a.y,_=n-a.z,p=Math.hypot(f,m,_)||1;return{pos:a,dir:{x:f/p,y:m/p,z:_/p}}}const l=o.basePosition||o.group?.position||a;if(!s&&typeof o.setAim=="function"){const f=t-l.x,m=n-l.z,_=Math.hypot(f,m)||1,p=e+.08-(l.y+2.35),g=Math.atan2(f,m),x=_/(i||135),y=Os(Math.atan2(p+.5*nr*x*x,_),-10*(Math.PI/180),35*(Math.PI/180));o.setAim(g,y)}if(typeof o.getMuzzleWorld=="function"){const f=o.getMuzzleWorld();if(f?.pos&&f?.dir)return{pos:{x:f.pos.x,y:f.pos.y,z:f.pos.z},dir:{x:f.dir.x,y:f.dir.y,z:f.dir.z}}}const c=t-l.x,h=e-(l.y+2.35),d=n-l.z,u=Math.hypot(c,h,d)||1;return{pos:{x:l.x,y:l.y+2.35,z:l.z},dir:{x:c/u,y:h/u,z:d/u}}}fireAt(t,e,n,s={}){const i=(s.weaponId?As(s.weaponId):null)||this.selectedWeapon||As("mk84_2000lb");t===void 0&&i.defaultEdgePoint&&([t,e,n]=i.defaultEdgePoint);const a=this._groundY(t,n),o=e!==void 0?e:a,l=this._resolveHob(i,s),c=i.allowFuze?s.fuzeSeconds!==void 0?Os(s.fuzeSeconds,0,5):this.fuzeSeconds:0,h=this._nextProjId++;if(i.delivery==="placed"||i.delivery==="grenade"&&s.placed){const d=this._buildMesh(i),u=Math.max(o,a)+.14;return d.position.set(t,u,n),this.group.add(d),this.placedCharges.push({id:h,weapon:i,x:t,y:u,z:n,mesh:d,blinkPhase:Math.random()*6.28}),{spawned:1,type:"placed",target:[t,u,n],projId:h}}if(i.delivery==="grenade"){const d=t+12,u=n+12,f=this._groundY(d,u)+2.2,m=1.05,_=this._buildMesh(i);return _.position.set(d,f,u),this.group.add(_),this.projectiles.push({id:h,weapon:i,kind:"grenade",x:d,y:f,z:u,vx:(t-d)/m,vy:(o-f+.5*nr*m*m)/m,vz:(n-u)/m,hob:0,fuze:Math.max(.4,c),bounced:!1,fuzeActive:!1,fuzeTimer:0,age:0,maxAge:8,mesh:_,trailTimer:0}),{spawned:1,type:"grenade",target:[t,o,n],projId:h}}if(i.delivery==="salvo"){for(let d=0;d<6;d++){const u=d/6*Math.PI*2+Math.random()*.4,f=2+Math.random()*14;this.pendingSalvos.push({id:d===0?h:this._nextProjId++,weapon:i,delay:d*.18,tx:t+Math.cos(u)*f,ty:o,tz:n+Math.sin(u)*f,hob:l})}return{spawned:6,type:"salvo",target:[t,o,n],projId:h}}if(i.delivery==="strafe"){const u=Math.cos(-.35),f=Math.sin(-.35),m=17.5;return this.pendingStrafes.push({id:h,weapon:i,total:30,fired:0,interval:.5/30,timer:0,sx:t-u*m,sy:o,sz:n-f*m,dx:u,dz:f,len:m*2}),this.audio?.playGau8Burst?.(this._distToCam(t,o,n)),{spawned:30,type:"strafe",target:[t,o,n],projId:h}}if(i.delivery==="tank_ap"||i.delivery==="tank_heat"||i.delivery==="tank_hesh"||i.delivery==="tank_he"){const d=i.delivery==="tank_ap"?165:i.delivery==="tank_heat"?135:120,u=this._readTurretMuzzle(t,o,n,!!s.useCurrentTurretAim,d),f=this._buildMesh(i);return f.position.set(u.pos.x,u.pos.y,u.pos.z),this.group.add(f),this.vfx?.spawnTracer?.(u.pos.x,u.pos.y,u.pos.z,u.pos.x+u.dir.x*6,u.pos.y+u.dir.y*6,u.pos.z+u.dir.z*6,16769690,.14),this.audio?.playTankCannon?.(this._distToCam(u.pos.x,u.pos.y,u.pos.z)),this.projectiles.push({id:h,weapon:i,kind:i.delivery,x:u.pos.x,y:u.pos.y,z:u.pos.z,vx:u.dir.x*d,vy:u.dir.y*d,vz:u.dir.z*d,hob:0,fuze:0,remPenMm:i.penMm||0,hitIds:Object.create(null),age:0,maxAge:4.5,mesh:f,trailTimer:0}),{spawned:1,type:i.delivery,target:[t,o,n],projId:h}}return this._spawnAerial(i,h,t,o,n,l,c),{spawned:1,type:i.delivery,target:[t,o,n],projId:h}}_spawnAerial(t,e,n,s,i,a,o){const l=this._groundY(n,i),c=Math.max(s,l)+a;let h=n,d=c+120,u=i,f=1.6,m=!1,_=!1,p=!1,g=!1;t.delivery==="mortar"?(h=n-38,u=i-26,d=c+115,f=1.75):t.delivery==="shell"||t.id==="m825_wp"?(h=n-125,u=i-45,d=c+95,f=1.55):t.delivery==="salvo"?(h=n-165,u=i-110,d=c+105,f=1.5,g=!0,this.audio?.playRocketWhoosh?.(this._distToCam(h,d,u))):t.delivery==="dive"?(h=n-42,u=i-28,d=c+185,f=1.35,g=!0,this.audio?.playRocketWhoosh?.(this._distToCam(h,d,u))):t.delivery==="bomb"?(h=n-70,u=i-24,d=t.id==="mk84_2000lb"?c+170:c+145,f=1.65):t.delivery==="glide"?(h=n-175,u=i-52,d=c+74,f=1.95,_=!0):t.delivery==="penetrator"?(h=n-16,u=i-10,d=c+210,f=1.45,p=!0):t.id==="gbu43_moab"||t.id==="foab"?(h=n-26,u=i-10,d=c+115,f=2.85,m=!0):t.delivery==="nuke_airburst"&&(t.id==="m388_davy_crockett"?(h=n-140,u=i-90,d=c+78,f=1.55,g=!0):t.id==="b61_mod12"?(h=n-120,u=i-45,d=Math.max(c+210,260),f=1.95):(h=n-180,u=i-140,d=Math.max(c+170,320),f=1.6,g=!0),g&&this.audio?.playRocketWhoosh?.(this._distToCam(h,d,u)));const x=(n-h)/f,y=(i-u)/f,v=m||_?(c-d)/f:(c-d+.5*nr*f*f)/f,T=this._buildMesh(t);T.position.set(h,d,u),this._orientMesh(T,x,v,y,m),this.group.add(T),this.projectiles.push({id:e,weapon:t,kind:p?"penetrator":m?"chute":_?"glide":t.isNuclear?"nuke":"ballistic",x:h,y:d,z:u,vx:x,vy:v,vz:y,targetX:n,targetY:c,targetZ:i,groundY:l,hob:a,fuze:o,useGravity:!(m||_),isRocket:g,isChute:m,burrowing:!1,burrowTimer:0,burrowDepth:p?12:0,burrowDur:Math.max(.45,o),fuzeActive:!1,fuzeTimer:0,age:0,maxAge:10,mesh:T,trailTimer:0})}detonateImmediate(t,e,n,s,i={}){const a=(s?As(s):null)||this.selectedWeapon||As("mk84_2000lb");t===void 0&&a.defaultEdgePoint&&([t,e,n]=a.defaultEdgePoint);const o=this._groundY(t,n),l=this._resolveHob(a,i),c=a.delivery==="penetrator"?12:i.buriedDepth||0,h=e!==void 0?e:o+l-c;return a.delivery==="tank_ap"&&this.destruction?.applyDirectImpact?this.destruction.applyDirectImpact({weaponId:a.id,x:t,y:h,z:n,dirX:i.dirX!==void 0?i.dirX:-1,dirY:i.dirY!==void 0?i.dirY:0,dirZ:i.dirZ!==void 0?i.dirZ:0,penMm:a.penMm,penMode:a.penMode||"ke",isShapedCharge:!1,isHesh:!1}):this._triggerDetonation(a,t,h,n,{hobMeters:l,buriedDepth:c,isAirburst:l>1})}detonateAllPlaced(){const t=this.placedCharges.length;for(let e=0;e<t;e++){const n=this.placedCharges[e];this.pendingDetonations.push({delay:e*.08,weapon:n.weapon,x:n.x,y:n.y,z:n.z,mesh:n.mesh})}return this.placedCharges.length=0,t}getFollowTarget(){if(!this.projectiles.length)return null;const t=this.projectiles[this.projectiles.length-1];return{x:t.x,y:t.y,z:t.z,vx:t.vx,vy:t.vy,vz:t.vz}}_spawnTrail(t){this.vfx?.spawnTracer&&(t.isRocket?this.vfx.spawnTracer(t.x,t.y,t.z,t.x-t.vx*.08,t.y-t.vy*.08,t.z-t.vz*.08,16758861,.16):t.kind.startsWith("tank_")?this.vfx.spawnTracer(t.x,t.y,t.z,t.x-t.vx*.07,t.y-t.vy*.07,t.z-t.vz*.07,t.kind==="tank_ap"?16773296:16755268,.12):this.vfx.spawnTracer(t.x,t.y,t.z,t.x-t.vx*.04,t.y-t.vy*.04,t.z-t.vz*.04,t.kind==="nuke"?16770736:14210508,.18))}_fireStrafeRound(t,e){const n=t.fired/Math.max(1,t.total-1),s=t.sx+t.dx*t.len*n+(Math.random()-.5)*1.4,i=t.sz+t.dz*t.len*n+(Math.random()-.5)*1.4,a=this._groundY(s,i),o=s-t.dx*85-24,l=a+62,c=i-t.dz*85,h=t.fired%2===0;let d=s,u=a+.15,f=i,m,_,p;const g=s-o,x=a-l,y=i-c,v=Math.hypot(g,x,y)||1,T=g/v,b=x/v,E=y/v;if(e?.length){this._tmpA.set(o,l,c),this._tmpB.set(T,b,E),this._raycaster.set(this._tmpA,this._tmpB),this._raycaster.near=0,this._raycaster.far=v+4;const A=this._raycaster.intersectObjects(e,!1);if(A.length){const S=A[0];d=S.point.x,u=S.point.y,f=S.point.z;const w=S.object.userData||{};m=w.elementId,_=w.vehicleId,p=w.structureId}}this.vfx?.spawnTracer?.(o,l,c,d,u,f,h?16765552:16739886,.16),h&&this.destruction?.applyDirectImpact?this.destruction.applyDirectImpact({weaponId:t.weapon.id,elementId:m,vehicleId:_,structureId:p,x:d,y:u,z:f,dirX:T,dirY:b,dirZ:E,penMm:75,penMode:"ke",isShapedCharge:!1,isHesh:!1}):this.vfx?.spawnSpallCone&&this.vfx.spawnSpallCone(d,u,f,-T,Math.abs(b),-E,.4),h||this._triggerDetonation(t.weapon,d,u,f,{tntKg:.058,hobMeters:0}),t.fired++}update(t){if(!t||t<=0)return;const e=Math.min(t,.08),n=this.world?.getRaycastMeshes?.()||null;for(let s=0;s<this.placedCharges.length;s++){const i=this.placedCharges[s];i.blinkPhase+=e*8;const a=i.mesh.getObjectByName("blink_led");a&&(a.material=Math.sin(i.blinkPhase)>0?this._mat.ledOn:this._mat.ledOff)}for(let s=this.pendingDetonations.length-1;s>=0;s--){const i=this.pendingDetonations[s];(i.delay-=e)<=0&&(i.mesh&&this.group.remove(i.mesh),this._triggerDetonation(i.weapon,i.x,i.y,i.z,{hobMeters:0}),this.pendingDetonations.splice(s,1))}for(let s=this.pendingAerosols.length-1;s>=0;s--){const i=this.pendingAerosols[s];(i.delay-=e)<=0&&(this._triggerDetonation(i.weapon,i.x,i.y,i.z,{hobMeters:i.hob,isAirburst:i.hob>1}),this.pendingAerosols.splice(s,1))}for(let s=this.pendingSalvos.length-1;s>=0;s--){const i=this.pendingSalvos[s];(i.delay-=e)<=0&&(this._spawnAerial(i.weapon,i.id,i.tx,i.ty,i.tz,i.hob,0),this.pendingSalvos.splice(s,1))}for(let s=this.pendingStrafes.length-1;s>=0;s--){const i=this.pendingStrafes[s];for(i.timer+=e;i.timer>=i.interval&&i.fired<i.total;)i.timer-=i.interval,this._fireStrafeRound(i,n);i.fired>=i.total&&this.pendingStrafes.splice(s,1)}for(let s=this.wpProjectiles.length-1;s>=0;s--){const i=this.wpProjectiles[s];i.age+=e,i.vy-=nr*e,i.x+=i.vx*e,i.y+=i.vy*e,i.z+=i.vz*e;const a=this._groundY(i.x,i.z);(i.y<=a+.12||i.age>5)&&(this.vfx?.spawnWPWedge?.(i.x,a+.15,i.z),this.destruction?.igniteFireAt?.(i.x,i.z,1,5.5),this.wpProjectiles.splice(s,1))}for(let s=this.projectiles.length-1;s>=0;s--){const i=this.projectiles[s];if(i.age+=e,i.burrowing){i.burrowTimer+=e,i.y-=i.burrowDepth/i.burrowDur*e,i.mesh.position.set(i.x,i.y,i.z),i.burrowTimer>=i.burrowDur&&(this.group.remove(i.mesh),this._triggerDetonation(i.weapon,i.x,i.groundY-i.burrowDepth,i.z,{hobMeters:0,buriedDepth:i.burrowDepth}),this.projectiles.splice(s,1));continue}if(i.fuzeActive){(i.fuzeTimer+=e)>=i.fuze&&(this.group.remove(i.mesh),this._triggerDetonation(i.weapon,i.x,i.y,i.z,{hobMeters:0}),this.projectiles.splice(s,1));continue}const a=i.x,o=i.y,l=i.z,c=i.kind.startsWith("tank_");if((i.kind==="grenade"||c||i.useGravity)&&(i.vy-=nr*e),i.x+=i.vx*e,i.y+=i.vy*e,i.z+=i.vz*e,i.mesh.position.set(i.x,i.y,i.z),this._orientMesh(i.mesh,i.vx,i.vy,i.vz,i.isChute),(i.trailTimer+=e)>=.03&&(i.trailTimer=0,this._spawnTrail(i)),i.kind==="grenade"){const u=this._groundY(i.x,i.z);i.y<=u+.14&&(i.y=u+.14,i.mesh.position.set(i.x,i.y,i.z),i.bounced?(i.fuzeActive=!0,i.fuzeTimer=i.fuze):(i.bounced=!0,i.vy=Math.abs(i.vy)*.35,i.vx*=.45,i.vz*=.45,i.fuzeActive=!0,i.fuzeTimer=0));continue}if(c){const u=i.x-a,f=i.y-o,m=i.z-l,_=Math.hypot(u,f,m);let p=!1;if(n?.length&&_>.001){const x=u/_,y=f/_,v=m/_;this._tmpA.set(a,o,l),this._tmpB.set(x,y,v),this._raycaster.set(this._tmpA,this._tmpB),this._raycaster.near=0,this._raycaster.far=_;const T=this._raycaster.intersectObjects(n,!1);if(T.length){const b=T[0],E=b.object.userData||{},A=E.elementId,S=A!==void 0&&this.world?.elements?this.world.elements[A]:null,w=A!==void 0?String(A):b.object.uuid;if(i.kind==="tank_ap"){if(!i.hitIds[w]){i.hitIds[w]=!0,this.destruction?.applyDirectImpact?.({weaponId:i.weapon.id,elementId:A,vehicleId:E.vehicleId,structureId:E.structureId,mesh:b.object,x:b.point.x,y:b.point.y,z:b.point.z,dirX:x,dirY:y,dirZ:v,penMm:i.remPenMm,penMode:"ke",isShapedCharge:!1,isHesh:!1});const C=S?.losThicknessMm||0;C>0&&i.remPenMm>C?i.remPenMm-=C:(C>0||E.vehicleId!==void 0)&&(p=!0)}}else this.destruction?.applyDirectImpact?.({weaponId:i.weapon.id,elementId:A,vehicleId:E.vehicleId,structureId:E.structureId,mesh:b.object,x:b.point.x,y:b.point.y,z:b.point.z,dirX:x,dirY:y,dirZ:v,penMm:i.weapon.penMm,penMode:i.weapon.penMode||"ce",isShapedCharge:i.kind==="tank_heat",isHesh:i.kind==="tank_hesh"}),this._triggerDetonation(i.weapon,b.point.x,b.point.y,b.point.z,{hobMeters:0,isShapedCharge:i.kind==="tank_heat",isHesh:i.kind==="tank_hesh",directHitVehicleId:E.vehicleId||null}),p=!0}}if(p){this.group.remove(i.mesh),this.projectiles.splice(s,1);continue}const g=this._groundY(i.x,i.z);(i.y<=g||i.age>i.maxAge||Math.abs(i.x)>520||Math.abs(i.z)>520)&&(this.group.remove(i.mesh),i.kind==="tank_ap"?this.vfx?.spawnSpallCone?.(i.x,Math.max(i.y,g+.15),i.z,0,1,0,.5):this._triggerDetonation(i.weapon,i.x,Math.max(i.y,g),i.z,{hobMeters:0}),this.projectiles.splice(s,1));continue}const h=this._groundY(i.x,i.z),d=h+i.hob;if(i.y<=d||i.age>i.maxAge){if(i.y=d,i.groundY=h,i.mesh.position.set(i.x,i.y,i.z),i.weapon.id==="foab"){this.group.remove(i.mesh),this.vfx?.spawnAerosolCloud?.(i.x,i.y,i.z,34),this.audio?.playCookoffPop?.(this._distToCam(i.x,i.y,i.z)),this.pendingAerosols.push({delay:.42,weapon:i.weapon,x:i.x,y:i.y,z:i.z,hob:i.hob}),this.projectiles.splice(s,1);continue}if(i.kind==="penetrator"){i.burrowing=!0,i.burrowTimer=0,this.vfx?.spawnSpallCone?.(i.x,h+.3,i.z,0,1,0,1.5),this.destruction?.applyDirectImpact?.({weaponId:i.weapon.id,x:i.x,y:h+.2,z:i.z,dirX:0,dirY:-1,dirZ:0,penMm:i.weapon.penMm,penMode:"bunker",isShapedCharge:!1,isHesh:!1});continue}if(i.kind==="glide"&&this.destruction?.applyDirectImpact&&this.destruction.applyDirectImpact({weaponId:i.weapon.id,x:i.x,y:Math.max(i.y,h+.2),z:i.z,dirX:.9,dirY:-.4,dirZ:.2,penMm:i.weapon.penMm,penMode:"bunker",isShapedCharge:!1,isHesh:!1}),i.fuze>.05&&i.hob<=.5&&!i.weapon.isNuclear){i.fuzeActive=!0,i.fuzeTimer=0;continue}this.group.remove(i.mesh),this._triggerDetonation(i.weapon,i.x,i.y,i.z,{hobMeters:i.hob,isAirburst:i.hob>1}),this.projectiles.splice(s,1)}}}reset(){for(let t=0;t<this.projectiles.length;t++)this.group.remove(this.projectiles[t].mesh);for(let t=0;t<this.placedCharges.length;t++)this.group.remove(this.placedCharges[t].mesh);for(let t=0;t<this.pendingDetonations.length;t++)this.pendingDetonations[t].mesh&&this.group.remove(this.pendingDetonations[t].mesh);this.projectiles.length=0,this.placedCharges.length=0,this.pendingSalvos.length=0,this.pendingStrafes.length=0,this.pendingDetonations.length=0,this.pendingAerosols.length=0,this.wpProjectiles.length=0}dispose(){if(this.reset(),this.group&&this.scene&&this.scene.remove(this.group),this._geo){for(const t of Object.keys(this._geo))this._geo[t]?.dispose?.();this._geo=null}if(this._mat){for(const t of Object.keys(this._mat))this._mat[t]?.dispose?.();this._mat=null}this.group=null}}const zu="bz4_quality",Zs={low:{key:"low",label:"Low",pixelRatioCap:1,shadowsEnabled:!1,shadowMapSize:0,bloomEnabled:!1,bloomStrength:0,anisotropy:1,maxDebris:80,maxParticles:140,maxSparks:80,maxDecals:12,maxFireEmitters:20,maxFlashLights:1,treeDensity:.6},medium:{key:"medium",label:"Medium",pixelRatioCap:1.25,shadowsEnabled:!0,shadowMapSize:1024,bloomEnabled:!1,bloomStrength:0,anisotropy:4,maxDebris:140,maxParticles:240,maxSparks:160,maxDecals:24,maxFireEmitters:32,maxFlashLights:1,treeDensity:.8},high:{key:"high",label:"High",pixelRatioCap:1.75,shadowsEnabled:!0,shadowMapSize:2048,bloomEnabled:!0,bloomStrength:.22,anisotropy:8,maxDebris:220,maxParticles:400,maxSparks:300,maxDecals:36,maxFireEmitters:48,maxFlashLights:2,treeDensity:1},ultra:{key:"ultra",label:"Ultra",pixelRatioCap:2,shadowsEnabled:!0,shadowMapSize:2048,bloomEnabled:!0,bloomStrength:.28,anisotropy:16,maxDebris:320,maxParticles:600,maxSparks:500,maxDecals:48,maxFireEmitters:64,maxFlashLights:2,treeDensity:1}},ca=["low","medium","high","ultra"];function H_(){if(typeof window>"u")return!1;const r=window.innerWidth||1280;let t=!1;try{t=!!(window.matchMedia&&window.matchMedia("(pointer: coarse)").matches)}catch{t=!1}const e="ontouchstart"in window||(navigator?.maxTouchPoints||0)>0;return r<=768||t&&r<=1024||e&&r<=900}function Nl(){return H_()?"medium":"ultra"}function V_(){try{const r=window.localStorage.getItem(zu);if(r&&Object.prototype.hasOwnProperty.call(Zs,r))return r}catch{}return Nl()}function W_(r){const t=Object.prototype.hasOwnProperty.call(Zs,r)?r:Nl();try{window.localStorage.setItem(zu,t)}catch{}return t}function ch(r){return r&&Object.prototype.hasOwnProperty.call(Zs,r)?Zs[r]:Zs[Nl()]}const wi=new G(-.82,.22,-.53).normalize(),hh=`
varying vec3 vWorldDir;
void main() {
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWorldDir = normalize(position);
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`,uh=`
uniform vec3 uSunDir;
uniform float uTime;
uniform float uFlash;
varying vec3 vWorldDir;

float hash21(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  float a = hash21(i);
  float b = hash21(i + vec2(1.0, 0.0));
  float c = hash21(i + vec2(0.0, 1.0));
  float d = hash21(i + vec2(1.0, 1.0));
  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}

float fbm(vec2 p) {
  float v = 0.0;
  float a = 0.52;
  mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
  for (int i = 0; i < 5; i++) {
    v += a * noise(p);
    p = rot * p * 2.03 + vec2(13.1, 7.7);
    a *= 0.48;
  }
  return v;
}

void main() {
  vec3 dir = normalize(vWorldDir);
  vec3 sun = normalize(uSunDir);
  float elev = clamp(dir.y, 0.0, 1.0);

  // Clear late-afternoon Rayleigh sky gradient
  vec3 zenithCol = vec3(0.05, 0.18, 0.55);
  vec3 midSkyCol = vec3(0.18, 0.44, 0.82);
  vec3 horizonCol = vec3(0.56, 0.74, 0.90);
  vec3 sky = mix(horizonCol, midSkyCol, smoothstep(0.0, 0.28, elev));
  sky = mix(sky, zenithCol, smoothstep(0.24, 0.88, elev));

  // Subtle warm late-afternoon golden scatter near the sun azimuth
  float sunCos = max(dot(dir, sun), 0.0);
  float horizonBand = pow(1.0 - elev, 5.0);
  sky += vec3(0.32, 0.19, 0.07) * horizonBand * pow(sunCos, 3.0);

  // Warm golden Mie halo & crisp visible sun disk (controlled halo to prevent bloom white-out)
  float mieHalo = pow(sunCos, 10.0) * 0.22 + pow(sunCos, 64.0) * 0.38;
  float sunDisk = smoothstep(0.9986, 0.99945, dot(dir, sun));
  sky += vec3(1.0, 0.76, 0.42) * mieHalo;
  sky += vec3(2.4, 1.85, 1.15) * sunDisk;

  // Drifting cumulus/cirrus clouds extending down near the horizon
  if (dir.y > 0.025) {
    vec2 cloudUV = dir.xz / (dir.y + 0.16) * 0.95;
    vec2 drift = vec2(uTime * 0.012, uTime * 0.005);
    float n1 = fbm(cloudUV + drift);
    float n2 = fbm(cloudUV * 2.2 - drift * 0.6 + vec2(4.2, -2.7));
    float cirrus = fbm(cloudUV * vec2(0.7, 1.8) + drift * 0.4 + vec2(-3.1, 5.4));
    float cumulusShape = n1 * 0.68 + n2 * 0.38;
    float cumulus = smoothstep(0.47, 0.66, cumulusShape);
    float wisps = smoothstep(0.54, 0.78, cirrus) * 0.32;
    float horizonFade = smoothstep(0.025, 0.12, dir.y);
    float density = clamp((cumulus * 0.90 + wisps) * horizonFade, 0.0, 0.92);

    float litSample = fbm(cloudUV + drift + sun.xz * 0.14);
    float cloudLit = clamp(0.58 - (litSample - n1) * 3.0 + (n2 - 0.45) * 0.50, 0.15, 1.0);
    vec3 cloudDark = vec3(0.42, 0.55, 0.74);
    vec3 cloudBright = vec3(0.98, 0.94, 0.86) + vec3(0.18, 0.12, 0.05) * pow(sunCos, 6.0);
    vec3 cloudCol = mix(cloudDark, cloudBright, cloudLit);
    sky = mix(sky, cloudCol, density);
  }

  // Ground hemisphere reflection base
  if (dir.y < 0.0) {
    vec3 groundCol = mix(horizonCol * 0.78, vec3(0.24, 0.22, 0.18), smoothstep(0.0, -0.35, dir.y));
    sky = groundCol;
  }

  // Brief sky illumination flash during nuclear detonations
  sky += vec3(1.0, 0.92, 0.76) * uFlash;

  gl_FragColor = vec4(sky, 1.0);
}
`;class X_{constructor(t){this.scene=t,this.uniforms={uSunDir:{value:wi.clone()},uTime:{value:0},uFlash:{value:0}},this.geometry=new $n(1200,40,24),this.material=new Se({vertexShader:hh,fragmentShader:uh,uniforms:this.uniforms,side:cn,depthWrite:!1,fog:!1}),this.mesh=new pt(this.geometry,this.material),this.mesh.name="bz_sky_dome",this.mesh.frustumCulled=!1,this.mesh.renderOrder=-100,this.scene.add(this.mesh),this._envRT=null,this._flashDecay=0}triggerFlash(t=.35){this.uniforms.uFlash.value=Math.min(.35,Math.max(this.uniforms.uFlash.value,Math.min(.35,t)))}createEnvMap(t){const e=new Qa(t);e.compileEquirectangularShader();const n=new _u,s=new $n(50,32,16),i=new Se({vertexShader:hh,fragmentShader:uh,uniforms:{uSunDir:{value:wi.clone()},uTime:{value:4},uFlash:{value:0}},side:cn,depthWrite:!1}),a=new pt(s,i);return n.add(a),this._envRT&&this._envRT.dispose(),this._envRT=e.fromScene(n,.02),this.scene.environment=this._envRT.texture,this.scene.environmentIntensity=1.15,s.dispose(),i.dispose(),e.dispose(),this._envRT.texture}update(t,e){this.uniforms.uTime.value+=Math.max(0,t||0),this.uniforms.uFlash.value>.001?this.uniforms.uFlash.value*=Math.exp(-5*(t||.016)):this.uniforms.uFlash.value=0,e&&this.mesh.position.copy(e)}dispose(){this.scene.remove(this.mesh),this.geometry.dispose(),this.material.dispose(),this._envRT&&(this._envRT.dispose(),this._envRT=null)}}const sr=185,eo=260;function K_(r,t){const e=Math.max(1,r?.clientWidth||window.innerWidth||1280),n=Math.max(1,r?.clientHeight||window.innerHeight||720),s=new Pg({antialias:!0,powerPreference:"high-performance",preserveDrawingBuffer:!1}),i=Math.min(window.devicePixelRatio||1,t.pixelRatioCap||2);s.setPixelRatio(i),s.setSize(e,n),s.outputColorSpace=an,s.toneMapping=hl,s.toneMappingExposure=.96,s.shadowMap.enabled=!!t.shadowsEnabled,s.shadowMap.type=Fh,r&&r.replaceChildren(s.domElement);const a=new _u;a.background=new ne(7316180),a.fog=new bl(9156316,4e-4);const o=new En(54,e/n,.6,1800),l=new v_(9094399,5064508,.68);a.add(l);const c=new Qc(16771266,2.15);c.position.copy(wi).multiplyScalar(eo),c.castShadow=!!t.shadowsEnabled;const h=t.shadowMapSize||2048;c.shadow.mapSize.set(h,h),c.shadow.camera.left=-sr,c.shadow.camera.right=sr,c.shadow.camera.top=sr,c.shadow.camera.bottom=-sr,c.shadow.camera.near=25,c.shadow.camera.far=720,c.shadow.bias=-45e-5,c.shadow.normalBias=.04,a.add(c),a.add(c.target);const d=new Qc(8040160,.38);d.position.set(-150,90,-140),a.add(d);let u=h,f=!!t.shadowsEnabled;function m(x){if(!f||!x)return;const y=sr*2/u,v=Math.round(x.x/y)*y,T=Math.round(x.z/y)*y,b=0;c.target.position.set(v,b,T),c.position.set(v+wi.x*eo,b+wi.y*eo,T+wi.z*eo),c.target.updateMatrixWorld()}function _(x){const y=Math.min(window.devicePixelRatio||1,x.pixelRatioCap||2);s.setPixelRatio(y);const v=Math.max(1,r?.clientWidth||window.innerWidth||1280),T=Math.max(1,r?.clientHeight||window.innerHeight||720);s.setSize(v,T),f=!!x.shadowsEnabled,s.shadowMap.enabled=f,c.castShadow=f;const b=x.shadowMapSize||1024;return f&&b!==u&&(u=b,c.shadow.mapSize.set(b,b),c.shadow.map&&(c.shadow.map.dispose(),c.shadow.map=null)),s.shadowMap.needsUpdate=!0,{width:v,height:T,dpr:y}}function p(x,y,v){const T=Math.max(1,x),b=Math.max(1,y),E=Math.min(window.devicePixelRatio||1,v||2);return s.setPixelRatio(E),s.setSize(T,b),o.aspect=T/b,o.updateProjectionMatrix(),{width:T,height:b,dpr:E}}function g(){c.shadow.map&&c.shadow.map.dispose(),s.dispose()}return{renderer:s,scene:a,camera:o,sunLight:c,hemiLight:l,fillLight:d,updateShadowFollow:m,applyQuality:_,resize:p,dispose:g}}const Lu={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class Wi{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const q_=new yl(-1,1,1,-1,0,1);class Y_ extends Re{constructor(){super(),this.setAttribute("position",new oe([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new oe([0,2,0,0,2,0],2))}}const Z_=new Y_;class kl{constructor(t){this._mesh=new pt(Z_,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,q_)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class $_ extends Wi{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof Se?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=xr.clone(t.uniforms),this.material=new Se({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new kl(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class dh extends Wi{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){const s=t.getContext(),i=t.state;i.buffers.color.setMask(!1),i.buffers.depth.setMask(!1),i.buffers.color.setLocked(!0),i.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),i.buffers.stencil.setTest(!0),i.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),i.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),i.buffers.stencil.setClear(o),i.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),i.buffers.color.setLocked(!1),i.buffers.depth.setLocked(!1),i.buffers.color.setMask(!0),i.buffers.depth.setMask(!0),i.buffers.stencil.setLocked(!1),i.buffers.stencil.setFunc(s.EQUAL,1,4294967295),i.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),i.buffers.stencil.setLocked(!0)}}class j_ extends Wi{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class J_{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const n=t.getSize(new xt);this._width=n.width,this._height=n.height,e=new Bn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:ds}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new $_(Lu),this.copyPass.material.blending=us,this.clock=new w_}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const e=this.renderer.getRenderTarget();let n=!1;for(let s=0,i=this.passes.length;s<i;s++){const a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),a.needsSwap){if(n){const o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}dh!==void 0&&(a instanceof dh?n=!0:a instanceof j_&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new xt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let i=0;i<this.passes.length;i++)this.passes[i].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class Q_ extends Wi{constructor(t,e,n=null,s=null,i=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=i,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new ne}render(t,e,n){const s=t.autoClear;t.autoClear=!1;let i,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(i=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(i),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),t.autoClear=s}}const t1={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new ne(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class Ui extends Wi{constructor(t,e,n,s){super(),this.strength=e!==void 0?e:1,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new xt(t.x,t.y):new xt(256,256),this.clearColor=new ne(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Bn(i,a,{type:ds}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let d=0;d<this.nMips;d++){const u=new Bn(i,a,{type:ds});u.texture.name="UnrealBloomPass.h"+d,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);const f=new Bn(i,a,{type:ds});f.texture.name="UnrealBloomPass.v"+d,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),i=Math.round(i/2),a=Math.round(a/2)}const o=t1;this.highPassUniforms=xr.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Se({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let d=0;d<this.nMips;d++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[d])),this.separableBlurMaterials[d].uniforms.invSize.value=new xt(1/i,1/a),i=Math.round(i/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new G(1,1,1),new G(1,1,1),new G(1,1,1),new G(1,1,1),new G(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const h=Lu;this.copyUniforms=xr.clone(h.uniforms),this.blendMaterial=new Se({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:Ri,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new ne,this.oldClearAlpha=1,this.basic=new Ds,this.fsQuad=new kl(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let i=0;i<this.nMips;i++)this.renderTargetsHorizontal[i].setSize(n,s),this.renderTargetsVertical[i].setSize(n,s),this.separableBlurMaterials[i].uniforms.invSize.value=new xt(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,i){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();const a=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),i&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=Ui.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=Ui.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this.fsQuad.render(t),o=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,i&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(n),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=a}getSeperableBlurMaterial(t){const e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new Se({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new xt(.5,.5)},direction:{value:new xt(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(t){return new Se({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}}Ui.BlurDirectionX=new xt(1,0);Ui.BlurDirectionY=new xt(0,1);const e1={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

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

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class n1 extends Wi{constructor(){super();const t=e1;this.uniforms=xr.clone(t.uniforms),this.material=new f_({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new kl(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},ge.getTransfer(this._outputColorSpace)===Ee&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Oh?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Bh?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Gh?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===hl?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Hh?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Vh&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class s1{constructor(t,e,n,s){this.renderer=t,this.scene=e,this.camera=n;const i=new xt;t.getSize(i),this.composer=new J_(t),this.composer.setPixelRatio(t.getPixelRatio()),this.composer.setSize(Math.max(1,i.x),Math.max(1,i.y)),this.renderPass=new Q_(e,n),this.composer.addPass(this.renderPass);const a=s.bloomStrength??.22;this.bloomPass=new Ui(new xt(Math.max(1,i.x>>1),Math.max(1,i.y>>1)),a,.4,1.12),this.bloomPass.enabled=!!s.bloomEnabled,this.composer.addPass(this.bloomPass),this.outputPass=new n1,this.composer.addPass(this.outputPass),this._baseBloom=a,this._spikeExtra=0,this._spikeDecay=4}triggerBloomSpike(t=.35,e=.5){this.bloomPass.enabled&&(this._spikeExtra=Math.min(.45,Math.max(this._spikeExtra,Math.min(.45,t))),this._spikeDecay=4/Math.max(.15,e))}applyQuality(t){this._baseBloom=t.bloomStrength??.22,this.bloomPass.enabled=!!t.bloomEnabled,this.bloomPass.strength=Math.min(.75,Math.max(0,this._baseBloom)),this.composer.setPixelRatio(this.renderer.getPixelRatio());const e=new xt;this.renderer.getSize(e),this.composer.setSize(Math.max(1,e.x),Math.max(1,e.y)),this.bloomPass.resolution.set(Math.max(1,e.x>>1),Math.max(1,e.y>>1))}resize(t,e,n){const s=Math.max(1,t),i=Math.max(1,e);n&&this.composer.setPixelRatio(n),this.composer.setSize(s,i),this.bloomPass.resolution.set(Math.max(1,s>>1),Math.max(1,i>>1))}update(t){this._spikeExtra>.002?(this._spikeExtra=Math.min(.45,this._spikeExtra*Math.exp(-this._spikeDecay*Math.max(0,t||.016))),this.bloomPass.strength=Math.min(.75,Math.max(0,this._baseBloom+this._spikeExtra))):this._spikeExtra!==0&&(this._spikeExtra=0,this.bloomPass.strength=Math.min(.75,Math.max(0,this._baseBloom)))}render(){if(!this.bloomPass.enabled){this.renderer.render(this.scene,this.camera);return}this.composer.render()}dispose(){this.bloomPass.dispose?.(),this.composer.dispose?.()}}const i1=343,rn=485,no=.08,so=1.48,ir=14,rr=720,gr={urban:{label:"Urban",target:[-152,22,-158],theta:.72,phi:1.22,radius:175},armor:{label:"Armor Bay",target:[-140,1.8,157],theta:.58,phi:1.29,radius:28},bunker:{label:"Bunker",target:[180,6,180],theta:-2.35,phi:1.2,radius:145},forest:{label:"Forest",target:[180,7,-180],theta:-.78,phi:1.22,radius:140},overview:{label:"Overview",target:[0,12,0],theta:.65,phi:1.02,radius:440}};function Ne(r,t,e,n){return Number.isFinite(r)?r<t?t:r>e?e:r:n}function r1(r){if(!r||typeof r!="string")return"overview";const t=r.toLowerCase().replace(/[\s_-]+/g,"");return t==="urban"||t==="city"||t==="urbandistrict"?"urban":t==="armor"||t==="armorbay"||t==="vehiclebay"||t==="vehicles"?"armor":t==="bunker"||t==="bunkercompound"||t==="compound"?"bunker":t==="forest"||t==="trees"||t==="woods"?"forest":"overview"}class o1{constructor(t,e,n,s={}){this.camera=t,this.dom=e,this.world=n,this.onTap=typeof s.onTap=="function"?s.onTap:null,this.onPointerMoveWorld=typeof s.onPointerMoveWorld=="function"?s.onPointerMoveWorld:null,this.theta=.65,this.phi=.88,this.radius=470,this.target=new G(0,8,0),this._goalTheta=this.theta,this._goalPhi=this.phi,this._goalRadius=this.radius,this._goalTarget=this.target.clone(),this._shakeEnergy=0,this._shakePhase=0,this._delayedShakes=[],this._isDown=!1,this._btn=0,this._dragged=!1,this._downX=0,this._downY=0,this._lastX=0,this._lastY=0,this._downTime=0,this._touches=new Map,this._pinchDist=0,this._pinchMidX=0,this._pinchMidY=0,this._touchMovedMax=0,this._touchStartTime=0,this._touchWasMulti=!1,this._touchStartX=0,this._touchStartY=0,this._keys=new Set,this._bindEvents(),this.setCamera("urban",!0),typeof window<"u"&&(window.innerWidth<=768||window.innerHeight>window.innerWidth)&&(this._goalTarget.set(-152,20,-158),this._goalTheta=.72,this._goalPhi=1.2,this._goalRadius=165,this.target.copy(this._goalTarget),this.theta=this._goalTheta,this.phi=this._goalPhi,this.radius=this._goalRadius,this._applyTransform())}_terrainY(t,e){if(this.world&&typeof this.world.getTerrainHeight=="function"){const n=this.world.getTerrainHeight(t,e);if(Number.isFinite(n))return n}return 0}_sanitizeState(){this._goalTheta=Number.isFinite(this._goalTheta)?this._goalTheta:.65,this._goalPhi=Ne(this._goalPhi,no,so,1),this._goalRadius=Ne(this._goalRadius,ir,rr,160),this._goalTarget.x=Ne(this._goalTarget.x,-rn,rn,0),this._goalTarget.z=Ne(this._goalTarget.z,-rn,rn,0),this._goalTarget.y=Ne(this._goalTarget.y,-2,160,6),this.theta=Number.isFinite(this.theta)?this.theta:this._goalTheta,this.phi=Ne(this.phi,no,so,this._goalPhi),this.radius=Ne(this.radius,ir,rr,this._goalRadius),this.target.x=Ne(this.target.x,-rn,rn,this._goalTarget.x),this.target.z=Ne(this.target.z,-rn,rn,this._goalTarget.z),this.target.y=Ne(this.target.y,-2,160,this._goalTarget.y)}_applyTransform(t=0,e=0,n=0){this._sanitizeState();const s=Math.sin(this.phi),i=Math.cos(this.phi),a=Math.sin(this.theta),o=Math.cos(this.theta);let l=this.target.x+this.radius*s*a,c=this.target.y+this.radius*i,h=this.target.z+this.radius*s*o;const d=this._terrainY(l,h)+2;Number.isFinite(d)&&c<d&&(c=d),!(!Number.isFinite(l)||!Number.isFinite(c)||!Number.isFinite(h))&&(this.camera.position.set(l+t,c+e,h+n),this.camera.lookAt(this.target.x+t*.35,this.target.y+e*.35,this.target.z+n*.35))}setCamera(t,e=!1){const n=r1(t),s=gr[n]||gr.overview;return this._goalTarget.set(s.target[0],s.target[1],s.target[2]),this._goalTheta=s.theta,this._goalPhi=Ne(s.phi,no,so,1),this._goalRadius=Ne(s.radius,ir,rr,160),e&&(this.target.copy(this._goalTarget),this.theta=this._goalTheta,this.phi=this._goalPhi,this.radius=this._goalRadius,this._applyTransform()),n}getCameraState(){return this._sanitizeState(),{theta:this.theta,phi:this.phi,radius:this.radius,target:{x:this.target.x,y:this.target.y,z:this.target.z}}}addShake(t,e=0){const n=Ne(Number(t),0,4.5,0);if(n<=.001)return;const s=Ne(Number(e)/i1,0,8,0);s<.02?this._shakeEnergy=Math.min(4,this._shakeEnergy+n):this._delayedShakes.push({delay:s,intensity:n})}_orbitBy(t,e){if(!Number.isFinite(t)||!Number.isFinite(e))return;const n=this._goalTheta-t*.0062,s=this._goalPhi-e*.0052;Number.isFinite(n)&&(this._goalTheta=n),Number.isFinite(s)&&(this._goalPhi=Ne(s,no,so,this._goalPhi))}_panBy(t,e){if(!Number.isFinite(t)||!Number.isFinite(e))return;const n=this.radius*.00145;if(!Number.isFinite(n))return;const s=Math.sin(this.theta),i=Math.cos(this.theta),a=this._goalTarget.x-(t*i-e*s)*n,o=this._goalTarget.z+(t*s+e*i)*n;if(Number.isFinite(a)&&Number.isFinite(o)){this._goalTarget.x=Ne(a,-rn,rn,this._goalTarget.x),this._goalTarget.z=Ne(o,-rn,rn,this._goalTarget.z);const l=this._terrainY(this._goalTarget.x,this._goalTarget.z);this._goalTarget.y=Ne(l+5,-2,120,this._goalTarget.y)}}_bindEvents(){const t=this.dom;t&&(this._onMouseDown=e=>{!Number.isFinite(e.clientX)||!Number.isFinite(e.clientY)||(this._isDown=!0,this._btn=e.button||0,this._dragged=!1,this._downX=this._lastX=e.clientX,this._downY=this._lastY=e.clientY,this._downTime=performance.now())},this._onMouseMove=e=>{if(!Number.isFinite(e.clientX)||!Number.isFinite(e.clientY))return;if(!this._isDown){this.onPointerMoveWorld&&e.target===t&&this.onPointerMoveWorld(e.clientX,e.clientY);return}const n=e.clientX-this._lastX,s=e.clientY-this._lastY;if(this._lastX=e.clientX,this._lastY=e.clientY,!this._dragged){if(Math.hypot(e.clientX-this._downX,e.clientY-this._downY)<7)return;this._dragged=!0}this._btn===2||this._btn===1||e.shiftKey?this._panBy(n,s):this._orbitBy(n,s)},this._onMouseUp=e=>{if(!this._isDown)return;this._isDown=!1;const n=Math.hypot((e.clientX||0)-this._downX,(e.clientY||0)-this._downY),s=performance.now()-this._downTime;!this._dragged&&this._btn===0&&n<8&&s<450&&e.target===t&&this.onTap?.(e.clientX,e.clientY)},this._onWheel=e=>{e.preventDefault();const n=Ne(Number(e.deltaY),-300,300,0),s=this._goalRadius*Math.pow(1.00145,n);Number.isFinite(s)&&(this._goalRadius=Ne(s,ir,rr,this._goalRadius))},this._onContextMenu=e=>e.preventDefault(),this._onTouchStart=e=>{if(e.touches){for(let n=0;n<e.touches.length;n++){const s=e.touches[n];!Number.isFinite(s.clientX)||!Number.isFinite(s.clientY)||this._touches.set(s.identifier,{clientX:s.clientX,clientY:s.clientY})}if(this._touches.size===1){const n=e.touches[0];n&&Number.isFinite(n.clientX)&&Number.isFinite(n.clientY)&&(this._touchStartX=this._lastX=n.clientX,this._touchStartY=this._lastY=n.clientY,this._touchMovedMax=0,this._touchStartTime=performance.now(),this._touchWasMulti=!1)}else if(this._touches.size>=2){this._touchWasMulti=!0;const n=Array.from(this._touches.values()),s=n[0],i=n[1],a=Math.hypot(i.clientX-s.clientX,i.clientY-s.clientY);this._pinchDist=Number.isFinite(a)?a:0,this._pinchMidX=(s.clientX+i.clientX)*.5,this._pinchMidY=(s.clientY+i.clientY)*.5}}},this._onTouchMove=e=>{if(e.touches){e.preventDefault();for(let n=0;n<e.touches.length;n++){const s=e.touches[n];!Number.isFinite(s.clientX)||!Number.isFinite(s.clientY)||this._touches.set(s.identifier,{clientX:s.clientX,clientY:s.clientY})}if(this._touches.size===1&&!this._touchWasMulti){const s=Array.from(this._touches.values())[0],i=s.clientX-this._lastX,a=s.clientY-this._lastY;this._lastX=s.clientX,this._lastY=s.clientY;const o=Math.hypot(s.clientX-this._touchStartX,s.clientY-this._touchStartY);Number.isFinite(o)&&(this._touchMovedMax=Math.max(this._touchMovedMax,o)),this._touchMovedMax>=4&&this._orbitBy(i,a)}else if(this._touches.size>=2){const n=Array.from(this._touches.values()),s=n[0],i=n[1],a=Math.hypot(i.clientX-s.clientX,i.clientY-s.clientY),o=(s.clientX+i.clientX)*.5,l=(s.clientY+i.clientY)*.5;if(this._pinchDist>6&&a>6&&Number.isFinite(a)){const c=this._pinchDist/a;Number.isFinite(c)&&c>.1&&c<10&&(this._goalRadius=Ne(this._goalRadius*c,ir,rr,this._goalRadius))}Number.isFinite(o-this._pinchMidX)&&Number.isFinite(l-this._pinchMidY)&&this._panBy(o-this._pinchMidX,l-this._pinchMidY),this._pinchDist=Number.isFinite(a)?a:0,this._pinchMidX=Number.isFinite(o)?o:this._pinchMidX,this._pinchMidY=Number.isFinite(l)?l:this._pinchMidY}}},this._onTouchEnd=e=>{const n=e.changedTouches||[];let s=this._lastX,i=this._lastY;for(let a=0;a<n.length;a++){const o=n[a];Number.isFinite(o.clientX)&&Number.isFinite(o.clientY)&&(s=o.clientX,i=o.clientY),this._touches.delete(o.identifier)}if(this._touches.size===0){const a=performance.now()-this._touchStartTime;!this._touchWasMulti&&this._touchMovedMax<10&&a<300&&Number.isFinite(s)&&Number.isFinite(i)&&this.onTap?.(s,i),this._pinchDist=0,this._touchWasMulti=!1}else if(this._touches.size===1){const a=Array.from(this._touches.values())[0];this._lastX=a.clientX,this._lastY=a.clientY,this._pinchDist=0}},this._onKeyDown=e=>{const n=e.target?.tagName?.toUpperCase()||"";n==="INPUT"||n==="TEXTAREA"||n==="SELECT"||this._keys.add(e.code)},this._onKeyUp=e=>this._keys.delete(e.code),t.addEventListener("mousedown",this._onMouseDown),t.addEventListener("wheel",this._onWheel,{passive:!1}),t.addEventListener("contextmenu",this._onContextMenu),t.addEventListener("touchstart",this._onTouchStart,{passive:!0}),t.addEventListener("touchmove",this._onTouchMove,{passive:!1}),t.addEventListener("touchend",this._onTouchEnd,{passive:!0}),t.addEventListener("touchcancel",this._onTouchEnd,{passive:!0}),window.addEventListener("mousemove",this._onMouseMove),window.addEventListener("mouseup",this._onMouseUp),window.addEventListener("keydown",this._onKeyDown),window.addEventListener("keyup",this._onKeyUp))}update(t){const e=Ne(Number(t),.001,.1,.016),n=(this._keys.has("KeyW")||this._keys.has("ArrowUp")?1:0)-(this._keys.has("KeyS")||this._keys.has("ArrowDown")?1:0),s=(this._keys.has("KeyD")||this._keys.has("ArrowRight")?1:0)-(this._keys.has("KeyA")||this._keys.has("ArrowLeft")?1:0);if(n!==0||s!==0){const c=(this._keys.has("ShiftLeft")||this._keys.has("ShiftRight")?160:85)*e,h=Math.sin(this.theta),d=Math.cos(this.theta);this._goalTarget.x=Ne(this._goalTarget.x+(-h*n+d*s)*c,-rn,rn,this._goalTarget.x),this._goalTarget.z=Ne(this._goalTarget.z+(-d*n-h*s)*c,-rn,rn,this._goalTarget.z);const u=this._terrainY(this._goalTarget.x,this._goalTarget.z);this._goalTarget.y=Ne(u+6,-2,120,this._goalTarget.y)}const i=1-Math.exp(-11*e);this.theta+=(this._goalTheta-this.theta)*i,this.phi+=(this._goalPhi-this.phi)*i,this.radius+=(this._goalRadius-this.radius)*i,this.target.lerp(this._goalTarget,i);for(let c=this._delayedShakes.length-1;c>=0;c--)this._delayedShakes[c].delay-=e,this._delayedShakes[c].delay<=0&&(this._shakeEnergy=Math.min(4,this._shakeEnergy+this._delayedShakes[c].intensity),this._delayedShakes.splice(c,1));this._shakeEnergy*=Math.exp(-3.4*e),this._shakeEnergy<.002&&(this._shakeEnergy=0),this._shakePhase+=e*44;const a=this._shakeEnergy>0?Math.sin(this._shakePhase*1.13)*this._shakeEnergy*.65:0,o=this._shakeEnergy>0?Math.cos(this._shakePhase*1.47)*this._shakeEnergy*.52:0,l=this._shakeEnergy>0?Math.sin(this._shakePhase*.89+1.2)*this._shakeEnergy*.42:0;this._applyTransform(a,o,l)}dispose(){this.dom&&(this.dom.removeEventListener("mousedown",this._onMouseDown),this.dom.removeEventListener("wheel",this._onWheel),this.dom.removeEventListener("contextmenu",this._onContextMenu),this.dom.removeEventListener("touchstart",this._onTouchStart),this.dom.removeEventListener("touchmove",this._onTouchMove),this.dom.removeEventListener("touchend",this._onTouchEnd),this.dom.removeEventListener("touchcancel",this._onTouchEnd)),window.removeEventListener("mousemove",this._onMouseMove),window.removeEventListener("mouseup",this._onMouseUp),window.removeEventListener("keydown",this._onKeyDown),window.removeEventListener("keyup",this._onKeyUp)}}const fh=["brick","concrete_facade","glass","asphalt","concrete_slab","armor_od","armor_tan","rust_burnt","soil_grass","crater_scorch","tree_bark","foliage","corrugated","rc_bunker"],a1=["albedo","normal","roughness"],l1=new Set(["crater_scorch"]);function c1(r,t,{isColor:e,wrapMode:n,anisotropy:s}){return new Promise((i,a)=>{r.load(t,o=>{o.colorSpace=e?an:cs,o.wrapS=n,o.wrapT=n,o.anisotropy=s,o.generateMipmaps=!0,o.minFilter=Rs,o.magFilter=Un,o.needsUpdate=!0,i(o)},void 0,o=>{a(new Error(`Failed to load texture "${t}": ${o?.message||o}`))})})}function h1(r,t){const e=r[t],n={map:e.albedo,normalMap:e.normal,roughnessMap:e.roughness,metalness:0,roughness:1,normalScale:new xt(1,1)};switch(t){case"brick":return new qt({...n,normalScale:new xt(1.15,1.15),roughness:.92,envMapIntensity:.75});case"concrete_facade":return new qt({...n,normalScale:new xt(1.1,1.1),roughness:.95,metalness:.08,envMapIntensity:.95});case"glass":return new qt({...n,metalness:.25,roughness:.12,envMapIntensity:1.65,transparent:!0,opacity:.82,normalScale:new xt(.45,.45)});case"asphalt":return new qt({...n,normalScale:new xt(1,1),roughness:.96,envMapIntensity:.65});case"concrete_slab":return new qt({...n,normalScale:new xt(.95,.95),roughness:.94,envMapIntensity:.75});case"armor_od":return new qt({...n,metalness:.42,roughness:.82,normalScale:new xt(1.05,1.05),envMapIntensity:1.05});case"armor_tan":return new qt({...n,metalness:.34,roughness:.85,normalScale:new xt(1.05,1.05),envMapIntensity:.95});case"rust_burnt":return new qt({...n,metalness:.38,roughness:.96,normalScale:new xt(1.2,1.2),envMapIntensity:.7});case"soil_grass":return new qt({...n,normalScale:new xt(.9,.9),roughness:.98,envMapIntensity:.55});case"crater_scorch":return new qt({...n,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,roughness:.95,metalness:.05,normalScale:new xt(.85,.85),envMapIntensity:.5});case"tree_bark":return new qt({...n,normalScale:new xt(1.3,1.3),roughness:.96,envMapIntensity:.55});case"foliage":return new qt({...n,alphaTest:.45,side:Fe,transparent:!1,roughness:.82,metalness:0,normalScale:new xt(.75,.75),envMapIntensity:.65});case"corrugated":return new qt({...n,metalness:.72,roughness:.68,normalScale:new xt(1.2,1.2),envMapIntensity:1.2});case"rc_bunker":return new qt({...n,normalScale:new xt(1.15,1.15),roughness:.95,envMapIntensity:.7});default:return new qt(n)}}function u1(r){return{rubber:new qt({color:new ne(2500650),normalMap:r.asphalt.normal,roughnessMap:r.asphalt.roughness,normalScale:new xt(.35,.35),metalness:.06,roughness:.88,envMapIntensity:.6}),steel_dark:new qt({color:new ne(4870230),normalMap:r.armor_od.normal,roughnessMap:r.armor_od.roughness,normalScale:new xt(.55,.55),metalness:.85,roughness:.35,envMapIntensity:1.3}),canvas_tarp:new qt({color:new ne(6581068),normalMap:r.concrete_slab.normal,normalScale:new xt(.28,.28),metalness:0,roughness:.92,envMapIntensity:.55})}}function d1(r,t){for(const[e,n]of Object.entries(t))n!==void 0&&(e==="color"||e==="emissive"?n instanceof ne?r[e].copy(n):r[e].set(n):e==="normalScale"?n instanceof xt?r.normalScale.copy(n):Array.isArray(n)?r.normalScale.set(n[0],n[1]):r.normalScale.set(n,n):r[e]=n);return r.needsUpdate=!0,r}async function f1(r,t){const e=r?.capabilities?.getMaxAnisotropy?r.capabilities.getMaxAnisotropy():4,n=t?.anisotropy||4,s=Math.max(1,Math.min(n,e)),i=new __,a={},o=[];await Promise.all(fh.map(async f=>{const m=l1.has(f)?Ps:Ve,[_,p,g]=await Promise.all(a1.map(x=>c1(i,`./textures/${f}_${x}.png`,{isColor:x==="albedo",wrapMode:m,anisotropy:s})));a[f]={albedo:_,normal:p,roughness:g},o.push(_,p,g)}));const l={};for(const f of fh)l[f]=h1(a,f);Object.assign(l,u1(a));const c=new Set;function h(f){const m=Math.max(1,Math.min(f||1,e));for(const _ of o)_.anisotropy=m,_.needsUpdate=!0}function d(f,m){const _=l[f];if(!_)throw new Error(`Unknown material key: "${f}"`);if(!m||Object.keys(m).length===0)return _;const p=_.clone();return d1(p,m),c.add(p),p}function u(){for(const f of Object.values(l))f.dispose();for(const f of c)f.dispose();c.clear();for(const f of o)f.dispose();o.length=0}return{maps:a,materials:l,setAnisotropy:h,getMaterial:d,dispose:u}}const ph={urban:{name:"Urban District",center:[-164,4,-164],camOffset:[115,78,125],aerialOffset:[20,220,140]},armor:{name:"Armor & Vehicle Bay",center:[-150,2,160],camOffset:[125,42,60],aerialOffset:[30,210,130]},bunker:{name:"Bunker Compound",center:[180,3,180],camOffset:[-130,68,-95],aerialOffset:[-15,220,135]},forest:{name:"Small Forest",center:[180,3,-180],camOffset:[-115,62,120],aerialOffset:[-15,220,135]}},mh=[["road_main_ns",-7,7,-420,420,.045,"z"],["road_main_ew",-420,420,-7,7,.052,"x"],["road_urb_ns_a",-112,-100,-340,-7,.045,"z"],["road_urb_ns_b",-228,-216,-340,-7,.045,"z"],["road_urb_ew_a",-340,-7,-112,-100,.052,"x"],["road_urb_ew_b",-340,-7,-228,-216,.052,"x"],["road_armor_spur",-46,-7,110,122,.048,"x"],["road_bunker_spur",7,74,140,152,.048,"x"],["road_forest_spur",7,350,-186,-174,.048,"x"]];function p1(r){let t=r>>>0;return function(){t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function gh(r,t){let e=Math.imul(r,374761393)+Math.imul(t,668265263);return e=e^e>>>13|0,e=Math.imul(e,1274126177),((e^e>>>16)>>>0)/4294967296}function po(r,t,e){const n=Math.max(0,Math.min(1,(e-r)/(t-r)));return n*n*(3-2*n)}function or(r,t,e,n,s,i,a,o){return r<e||r>n||t<s||t>i?0:a*po(0,o,Math.min(r-e,n-r,t-s,i-t))}function pn(r){return T_(r)}function m1(){const r=document.createElement("canvas");r.width=256,r.height=256;const t=r.getContext("2d"),e=p1(777);t.fillStyle="#33363a",t.fillRect(0,0,256,256);for(let s=0;s<6e3;s++){const i=28+Math.floor(e()*52);t.fillStyle=`rgba(${i},${i},${i+2},0.35)`,t.fillRect(e()*256,e()*256,2,2)}t.fillStyle="rgba(16,18,20,0.22)",t.fillRect(46,0,38,256),t.fillRect(172,0,38,256),t.fillStyle="#dbd7ca",t.fillRect(10,0,6,256),t.fillRect(240,0,6,256),t.fillStyle="#e0ae22",t.fillRect(125,22,6,104),t.fillRect(125,178,6,76);const n=new wl(r);return n.wrapS=Ve,n.wrapT=Ve,n.colorSpace=an,n.anisotropy=4,n.needsUpdate=!0,n}function g1(){const t=document.createElement("canvas");t.width=128,t.height=128;const e=t.getContext("2d"),n=e.createImageData(128,128),s=n.data;for(let a=0;a<128;a++)for(let o=0;o<128;o++){const l=o/128*Math.PI*2,c=a/128*Math.PI*2,h=Math.cos(l*3+Math.sin(c*2)*.5)*.25+Math.cos(l*7-c*5)*.12,d=Math.sin(c*4+Math.cos(l*3)*.4)*.25+Math.sin(c*6+l*5)*.12,u=(a*128+o)*4;s[u]=Math.round((h*.5+.5)*255),s[u+1]=Math.round((d*.5+.5)*255),s[u+2]=240,s[u+3]=255}e.putImageData(n,0,0);const i=new wl(t);return i.wrapS=Ve,i.wrapT=Ve,i.repeat.set(16,16),i.needsUpdate=!0,i}function _1(r,t,e,n=32,s=null,i=0){const a=new Re,o=[],l=[],c=[],h=[],d=[],u=[[r,-.02,.16,.13,.1],[r+(t-r)*.22,e,.24,.19,.14],[r+(t-r)*.44,e*.88,.3,.25,.19],[t,-.04,.36,.31,.25]];for(let m=0;m<u.length;m++){const[_,p,g,x,y]=u[m],v=m===1||m===2,T=pn(g),b=pn(x),E=pn(y);for(let A=0;A<=n;A++){const S=A/n*Math.PI*2,w=v?1+.08*Math.sin(S*5+.7)+.05*Math.cos(S*9):1,C=Math.cos(S)*_*w,U=Math.sin(S)*_*w,N=s?s(C,U):i,X=(v?Math.max(i,N):N)+(v?p*(.85+.22*Math.sin(S*7+.4)):p);o.push(C,X,U),l.push(0,1,0),c.push(.5+C/(t*2.1),.5+U/(t*2.1)),h.push(T,b,E)}}const f=n+1;for(let m=0;m<u.length-1;m++)for(let _=0;_<n;_++){const p=m*f+_,g=p+1,x=(m+1)*f+_,y=x+1;d.push(p,g,y,p,y,x)}return a.setAttribute("position",new oe(o,3)),a.setAttribute("normal",new oe(l,3)),a.setAttribute("uv",new oe(c,2)),a.setAttribute("color",new oe(h,3)),a.setIndex(d),a.computeVertexNormals(),a}function v1(r,t,e=32,n=null,s=!1,i=0){const a=new Re,o=[],l=[],c=[],h=[],d=5,u=s?[.11,.14,.1]:[.05,.04,.035],f=s?[.19,.24,.16]:[.11,.09,.075],m=s?[.27,.32,.23]:[.2,.16,.125];for(let p=0;p<=d;p++){const g=p/d,x=r*g;let y,v,T;if(g<.5){const S=g*2;y=u[0]+(f[0]-u[0])*S,v=u[1]+(f[1]-u[1])*S,T=u[2]+(f[2]-u[2])*S}else{const S=(g-.5)*2;y=f[0]+(m[0]-f[0])*S,v=f[1]+(m[1]-f[1])*S,T=f[2]+(m[2]-f[2])*S}const b=pn(y),E=pn(v),A=pn(T);for(let S=0;S<=e;S++){const w=S/e*Math.PI*2,C=g>.7?1+.03*Math.sin(w*5+.7)*g:1,U=Math.cos(w)*x*C,N=Math.sin(w)*x*C,L=n?n(U,N):i,X=g>.85?(g-.85)/.15*Math.min(.18,t*.25):0,O=L+.045+X;o.push(U,O,N),l.push(.5+U/(r*2.4),.5+N/(r*2.4)),c.push(b,E,A)}}const _=e+1;for(let p=0;p<d;p++)for(let g=0;g<e;g++){const x=p*_+g,y=x+1,v=(p+1)*_+g,T=v+1;h.push(x,y,T,x,T,v)}return a.setAttribute("position",new oe(o,3)),a.setAttribute("uv",new oe(l,2)),a.setAttribute("color",new oe(c,3)),a.setIndex(h),a.computeVertexNormals(),a}function x1(r,t,e,n,s=32,i=null,a=0){const o=new Re,l=[],c=[],h=[],d=6;for(let f=0;f<=d;f++){const m=f/d,_=r*m;for(let p=0;p<=s;p++){const g=p/s*Math.PI*2,x=Math.cos(g)*_,y=Math.sin(g)*_,v=i?i(x,y):a;let T=0;if(_>=t&&_<=e){const E=(_-t)/Math.max(.1,e-t);T=Math.sin(E*Math.PI)*n*.92}const b=T>.05?Math.max(a,v):v;l.push(x,b+T+.075,y),c.push(.5+x/(r*2),.5+y/(r*2))}}const u=s+1;for(let f=0;f<d;f++)for(let m=0;m<s;m++){const _=f*u+m,p=_+1,g=(f+1)*u+m,x=g+1;h.push(_,p,x,_,x,g)}return o.setAttribute("position",new oe(l,3)),o.setAttribute("uv",new oe(c,2)),o.setIndex(h),o.computeVertexNormals(),o}class y1{constructor(t,e,n){this.scene=t,this.textureLib=e,this.qualityConfig=n||{},this.size=1e3,this.segments=200,this.cellSize=this.size/this.segments,this.halfSize=this.size*.5,this.gridSize=this.segments+1,this.groundwaterY=-2.2,this.waterExposed=!1,this.craterCount=0,this.roadFractureCount=0,this.elapsed=0;const s=this.gridSize*this.gridSize;this.baseHeights=new Float32Array(s),this.heights=new Float32Array(s),this.baseColors=new Float32Array(s*3),this.colors=new Float32Array(s*3),this.group=new ce,this.group.name="terrain_system",this.scene.add(this.group),this.roadsGroup=new ce,this.roadsGroup.name="road_network",this.group.add(this.roadsGroup),this.rimGroup=new ce,this.rimGroup.name="crater_rims",this.group.add(this.rimGroup),this.roads=[],this.craterRims=[],this._ownedGeoms=[],this._ownedMats=[],this._ownedTex=[],this.mesh=null,this.waterMesh=null,this._tmpNormal=new G(0,1,0),this._initBaseTerrain(),this._buildTerrainMesh(),this._buildGroundwater(),this._buildRoads()}_initBaseTerrain(){const t=this.gridSize,e=this.halfSize,n=this.cellSize;for(let s=0;s<t;s++){const i=-e+s*n;for(let a=0;a<t;a++){const o=-e+a*n,l=s*t+a;let c=0,h=!1,d=!1;const u=Math.max(or(o,i,-330,-24,22,34,5.5,4.8),or(o,i,-34,-22,35,108,5.5,4.8),or(o,i,-34,-22,124,330,5.5,4.8),or(o,i,-344,-326,35,330,10.5,7.2));u>.01&&(c=Math.max(c,u),h=!0);const f=or(o,i,134,226,132,188,4.5,16);if(f>.01&&(c=Math.max(c,f),h=!0),o>20&&i<-20){const v=Math.hypot(o-180,i+180);if(v>32){const T=po(32,80,v)*(1-po(350,420,Math.max(Math.abs(o),Math.abs(i)))),b=(Math.sin(o*.032+.4)*Math.cos(i*.028-.3)+.5*Math.sin((o+i)*.018))*.9;c+=Math.max(0,b)*T}}const m=Math.max(Math.abs(o),Math.abs(i));if(m>430){const v=po(430,500,m),T=.55+.25*Math.sin(o*.022+i*.017)+.2*Math.cos(o*.041-i*.031),b=v*v*(16+22*Math.max(0,T))+gh(a,s)*1.4*v;c=Math.max(c,b),d=!0}this.baseHeights[l]=c,this.heights[l]=c;const _=(gh(a+11,s+29)-.5)*.05;let p=.72+_,g=.74+_,x=.65+_;d?(p=.62+_,g=.58+_,x=.5+_):h?(p=.68+_,g=.63+_,x=.52+_):o<-12&&i<-12?(p=.68+_,g=.69+_,x=.67+_):o<-12&&i>12?(p=.78+_,g=.71+_,x=.57+_):o>12&&i>12?(p=.71+_,g=.68+_,x=.6+_):o>12&&i<-12&&(p=.5+_,g=.64+_,x=.42+_);const y=l*3;this.baseColors[y]=pn(p),this.baseColors[y+1]=pn(g),this.baseColors[y+2]=pn(x),this.colors[y]=this.baseColors[y],this.colors[y+1]=this.baseColors[y+1],this.colors[y+2]=this.baseColors[y+2]}}}_buildTerrainMesh(){const t=new jn(this.size,this.size,this.segments,this.segments);t.rotateX(-Math.PI/2);const e=t.attributes.position;for(let s=0;s<this.heights.length;s++)e.setY(s,this.heights[s]);t.setAttribute("color",new Ae(this.colors,3)),t.computeVertexNormals();let n;if(this.textureLib&&typeof this.textureLib.getMaterial=="function"){if(n=this.textureLib.getMaterial("soil_grass",{vertexColors:!0,roughness:.94,metalness:.02}),n&&n.map){n=n.clone();const s=n.map.clone();if(s.wrapS=Ve,s.wrapT=Ve,s.repeat.set(42,42),s.needsUpdate=!0,n.map=s,this._ownedTex.push(s),n.normalMap){const i=n.normalMap.clone();i.wrapS=Ve,i.wrapT=Ve,i.repeat.set(42,42),i.needsUpdate=!0,n.normalMap=i,this._ownedTex.push(i)}if(n.roughnessMap){const i=n.roughnessMap.clone();i.wrapS=Ve,i.wrapT=Ve,i.repeat.set(42,42),i.needsUpdate=!0,n.roughnessMap=i,this._ownedTex.push(i)}n.vertexColors=!0,n.needsUpdate=!0}}else n=new qt({vertexColors:!0,roughness:.95,metalness:.02});this.mesh=new pt(t,n),this.mesh.name="terrain_heightfield",this.mesh.receiveShadow=!0,this.mesh.castShadow=!1,this.group.add(this.mesh),this._ownedGeoms.push(t),this._ownedMats.push(n)}_buildGroundwater(){const t=new jn(this.size,this.size,1,1);t.rotateX(-Math.PI/2);const e=g1();this._ownedTex.push(e);const n=new qt({color:1985119,roughness:.14,metalness:.35,transparent:!0,opacity:.86,normalMap:e,normalScale:new xt(.45,.45)});this._waterNormal=e,this.waterMesh=new pt(t,n),this.waterMesh.name="groundwater_plane",this.waterMesh.position.y=this.groundwaterY,this.waterMesh.receiveShadow=!0,this.group.add(this.waterMesh),this._ownedGeoms.push(t),this._ownedMats.push(n)}_buildRoads(){const t=m1();this._ownedTex.push(t);let e;this.textureLib&&typeof this.textureLib.getMaterial=="function"?(e=this.textureLib.getMaterial("asphalt",{vertexColors:!0,roughness:.88,metalness:.05}),e=e.clone(),e.vertexColors=!0,e.map=t,e.roughness=.86,e.metalness=.06):e=new qt({map:t,vertexColors:!0,roughness:.86,metalness:.06}),this._ownedMats.push(e);for(let n=0;n<mh.length;n++){const[s,i,a,o,l,c,h]=mh[n],d=a-i,u=l-o,f=Math.max(2,Math.round(d/3)),m=Math.max(2,Math.round(u/3)),_=new jn(d,u,f,m);_.rotateX(-Math.PI/2);const p=(i+a)*.5,g=(o+l)*.5,x=_.attributes.position,y=_.attributes.uv,v=new Float32Array(x.count*3),T=new Float32Array(x.count*3),b=new Uint8Array(x.count),A=Math.max(1,(h==="x"?d:u)/18);for(let w=0;w<x.count;w++){const C=x.getX(w),U=x.getZ(w),N=C+p,L=U+g;x.setX(w,N),x.setZ(w,L),x.setY(w,this.getHeight(N,L)+c);const X=(N-i)/Math.max(.1,d),O=(L-o)/Math.max(.1,u);h==="x"?y.setXY(w,O,X*A):y.setXY(w,X,O*A);const q=w*3;v[q]=T[q]=1,v[q+1]=T[q+1]=1,v[q+2]=T[q+2]=1}_.setAttribute("color",new Ae(v,3)),_.computeVertexNormals();const S=new pt(_,e);S.name=s,S.receiveShadow=!0,S.castShadow=!1,this.roadsGroup.add(S),this._ownedGeoms.push(_),this.roads.push({id:s,x0:i,x1:a,z0:o,z1:l,yOff:c,mesh:S,geo:_,colors:v,baseColors:T,fractured:b})}}getHeight(t,e){const n=this.gridSize,s=this.cellSize,i=this.halfSize,a=Math.max(0,Math.min(this.segments-1e-4,(t+i)/s)),o=Math.max(0,Math.min(this.segments-1e-4,(e+i)/s)),l=Math.floor(a),c=Math.floor(o),h=a-l,d=o-c,u=c*n+l,f=this.heights[u],m=this.heights[u+1],_=this.heights[u+n],p=this.heights[u+n+1],g=f+(m-f)*h,x=_+(p-_)*h;return g+(x-g)*d}getNormal(t,e){const s=this.getHeight(t-1.25,e),i=this.getHeight(t+1.25,e),a=this.getHeight(t,e-1.25),o=this.getHeight(t,e+1.25);return this._tmpNormal.set(s-i,2*1.25,a-o).normalize(),this._tmpNormal.clone()}applyCrater(t,e,n,s,i=.5,a=null,o=null){let l=n*1.85,c={};a&&typeof a=="object"?c=a:typeof a=="number"&&(l=a,o&&typeof o=="object"&&(c=o));const h=Math.max(.35,Number(n)||1),d=Math.max(.05,Number(s)||.2),u=Math.max(0,Number(i)||0),f=Math.max(h*1.2,l),m=Math.max(h*1.65,f),_=!!c.glassed,p=this.gridSize,g=this.halfSize,x=this.cellSize,y=Math.max(0,Math.floor((t-m+g)/x)),v=Math.min(p-1,Math.ceil((t+m+g)/x)),T=Math.max(0,Math.floor((e-m+g)/x)),b=Math.min(p-1,Math.ceil((e+m+g)/x)),E=this.mesh.geometry.attributes.position,A=this.mesh.geometry.attributes.color;let S=0,w=!1;const C=pn(_?.26:.14),U=pn(_?.29:.12),N=pn(_?.24:.1);for(let X=T;X<=b;X++){const O=-g+X*x;for(let q=y;q<=v;q++){const k=-g+q*x,H=Math.hypot(k-t,O-e);if(H>m)continue;const K=X*p+q,W=this.baseHeights[K];let j=this.heights[K];if(H<h){const Z=H/h,D=(1-Z*Z)*d,rt=W-D;rt<j&&(j=rt);const dt=W-j;dt>S&&(S=dt)}else if(H<h*1.55){const Z=(H-h)/(h*.55),D=Math.sin(Z*Math.PI)*u;j=Math.max(j,W+D)}j=Math.max(-12,j),this.heights[K]=j,E.setY(K,j),j<this.groundwaterY+.08&&(w=!0);const tt=Math.max(0,1-H/f),Y=Math.min(1,tt*tt*(_?.92:.85)),ot=K*3;this.colors[ot]=this.colors[ot]*(1-Y)+C*Y,this.colors[ot+1]=this.colors[ot+1]*(1-Y)+U*Y,this.colors[ot+2]=this.colors[ot+2]*(1-Y)+N*Y}}E.needsUpdate=!0,A.needsUpdate=!0,this.mesh.geometry.computeVertexNormals(),w&&(this.waterExposed=!0),this.craterCount++;const L=this.deformRoads(t,e,h*1.55,d);if(h>=1.2){const X=h>8?36:28,O=(Lt,st)=>this.getHeight(t+Lt,e+st);let q=0;for(let Lt=0;Lt<8;Lt++){const st=Lt/8*Math.PI*2;q+=O(Math.cos(st)*h*1.5,Math.sin(st)*h*1.5)}q/=8;const k=h*.9,H=h*1.48,K=Math.max(.28,u*1.05),W=new ce;W.position.set(t,0,e);const j=this.textureLib&&typeof this.textureLib.getMaterial=="function"?this.textureLib.getMaterial("soil_grass",{vertexColors:!0,roughness:_?.28:.96,metalness:_?.3:.03,color:_?9347202:16777215}):new qt({vertexColors:!0,color:_?7307112:16777215,roughness:_?.28:.96,metalness:_?.3:.03}),tt=_1(k,H,K,X,O,q),Y=new pt(tt,j);Y.receiveShadow=!0,Y.castShadow=!1,W.add(Y);const ot=this.textureLib&&typeof this.textureLib.getMaterial=="function"?this.textureLib.getMaterial("soil_grass",{vertexColors:!0,roughness:_?.24:.98,metalness:_?.34:.02,color:_?10070927:16777215,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}):new qt({vertexColors:!0,color:16777215,roughness:_?.24:.98,metalness:_?.34:.02,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),Z=v1(h,K,X,O,_,q),D=new pt(Z,ot);D.receiveShadow=!0,D.castShadow=!1,W.add(D);const rt=this.textureLib&&typeof this.textureLib.getMaterial=="function"?this.textureLib.getMaterial("crater_scorch",{roughness:_?.25:.96,metalness:_?.35:.04,color:_?7308392:7102032,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}):new qt({color:_?7308392:3879207,roughness:.96,metalness:.04,transparent:!0,opacity:.82,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),dt=x1(h*1.48,k,H,K,X,O,q),ft=new pt(dt,rt);if(ft.receiveShadow=!0,ft.castShadow=!1,W.add(ft),this.rimGroup.add(W),this.craterRims.push({group:W,geoms:[tt,Z,dt],mats:[j,ot,rt]}),this.craterRims.length>48){const Lt=this.craterRims.shift();this.rimGroup.remove(Lt.group),Lt.geoms.forEach(st=>st.dispose()),Lt.mats.forEach(st=>st.dispose())}}return{actualDepth:S,maxRadius:h,waterExposed:w,roadFractured:L,glassed:_}}deformRoads(t,e,n,s){const i=n*n,a=pn(.45),o=pn(.4),l=pn(.35);let c=0;for(let h=0;h<this.roads.length;h++){const d=this.roads[h];if(t+n<d.x0||t-n>d.x1||e+n<d.z0||e-n>d.z1)continue;const u=d.geo.attributes.position,f=d.geo.attributes.color;let m=!1;for(let _=0;_<u.count;_++){const p=u.getX(_),g=u.getZ(_),x=p-t,y=g-e,v=x*x+y*y;if(v>i)continue;const T=Math.sqrt(v),b=1-T/n,E=this.getHeight(p,g)+d.yOff-(b>.45?Math.min(.25,s*.08*b):0);u.setY(_,E);const A=_*3,S=Math.min(1,b*1.45);d.colors[A]=d.colors[A]*(1-S)+a*S,d.colors[A+1]=d.colors[A+1]*(1-S)+o*S,d.colors[A+2]=d.colors[A+2]*(1-S)+l*S,!d.fractured[_]&&T<n*.78&&(d.fractured[_]=1,c++),m=!0}m&&(u.needsUpdate=!0,f.needsUpdate=!0,d.geo.computeVertexNormals())}return this.roadFractureCount+=c,c}raycast(t){if(!this.mesh||!t)return null;const e=t.intersectObject(this.mesh,!1);return e.length>0?e[0].point:null}isBlockedByTerrain(t,e,n,s,i,a){const o=s-t,l=i-e,c=a-n,h=Math.hypot(o,l,c);if(h<4)return 1;const d=Math.min(48,Math.max(6,Math.floor(h/6)));let u=0;for(let f=1;f<d;f++){const m=f/d,_=t+o*m,p=e+l*m,g=n+c*m,x=this.getHeight(_,g);if(x>p+.35){const y=x-p;if(u=Math.max(u,Math.min(.85,y*.18)),u>=.85)break}}return 1-u}getMesh(){return this.mesh}update(t){this.elapsed+=t,this._waterNormal&&(this._waterNormal.offset.x=this.elapsed*.02%1,this._waterNormal.offset.y=this.elapsed*.015%1)}reset(){this.waterExposed=!1,this.craterCount=0,this.roadFractureCount=0,this.heights.set(this.baseHeights),this.colors.set(this.baseColors);const t=this.mesh.geometry.attributes.position;for(let e=0;e<this.heights.length;e++)t.setY(e,this.heights[e]);t.needsUpdate=!0,this.mesh.geometry.attributes.color.needsUpdate=!0,this.mesh.geometry.computeVertexNormals();for(let e=0;e<this.roads.length;e++){const n=this.roads[e],s=n.geo.attributes.position;for(let i=0;i<s.count;i++)s.setY(i,this.getHeight(s.getX(i),s.getZ(i))+n.yOff);n.colors.set(n.baseColors),n.fractured.fill(0),s.needsUpdate=!0,n.geo.attributes.color.needsUpdate=!0,n.geo.computeVertexNormals()}for(let e=0;e<this.craterRims.length;e++){const n=this.craterRims[e];this.rimGroup.remove(n.group),n.geoms.forEach(s=>s.dispose()),n.mats.forEach(s=>s.dispose())}this.craterRims.length=0}dispose(){for(let t=0;t<this.craterRims.length;t++){const e=this.craterRims[t];e.geoms.forEach(n=>n.dispose()),e.mats.forEach(n=>n.dispose())}this.craterRims.length=0;for(let t=0;t<this._ownedGeoms.length;t++)this._ownedGeoms[t].dispose();for(let t=0;t<this._ownedMats.length;t++)this._ownedMats[t].dispose();for(let t=0;t<this._ownedTex.length;t++)this._ownedTex[t].dispose();this._ownedGeoms.length=0,this._ownedMats.length=0,this._ownedTex.length=0,this.group.parent&&this.group.parent.remove(this.group)}}function M1(r,t=!1){const e=r[0].index!==null,n=new Set(Object.keys(r[0].attributes)),s=new Set(Object.keys(r[0].morphAttributes)),i={},a={},o=r[0].morphTargetsRelative,l=new Re;let c=0;for(let h=0;h<r.length;++h){const d=r[h];let u=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const f in d.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;i[f]===void 0&&(i[f]=[]),i[f].push(d.attributes[f]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const f in d.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[f]===void 0&&(a[f]=[]),a[f].push(d.morphAttributes[f])}if(t){let f;if(e)f=d.index.count;else if(d.attributes.position!==void 0)f=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(e){let h=0;const d=[];for(let u=0;u<r.length;++u){const f=r[u].index;for(let m=0;m<f.count;++m)d.push(f.getX(m)+h);h+=r[u].attributes.position.count}l.setIndex(d)}for(const h in i){const d=_h(i[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,d)}for(const h in a){const d=a[h][0].length;if(d===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<d;++u){const f=[];for(let _=0;_<a[h].length;++_)f.push(a[h][_][u]);const m=_h(f);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(m)}}return l}function _h(r){let t,e,n,s=-1,i=0;for(let c=0;c<r.length;++c){const h=r[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;i+=h.count*e}const a=new t(i),o=new Ae(a,e,n);let l=0;for(let c=0;c<r.length;++c){const h=r[c];if(h.isInterleavedBufferAttribute){const d=l/e;for(let u=0,f=h.count;u<f;u++)for(let m=0;m<e;m++){const _=h.getComponent(u,m);o.setComponent(u+d,m,_)}}else a.set(h.array,l);l+=h.count*e}return s!==void 0&&(o.gpuType=s),o}function F(r,t=1){if(!r||!r.attributes.position)return r;const e=t===0?1:t;r.attributes.normal||r.computeVertexNormals();const n=r.attributes.position,s=r.attributes.normal,i=n.count,a=new Float32Array(i*2);for(let o=0;o<i;o++){const l=n.getX(o),c=n.getY(o),h=n.getZ(o),d=Math.abs(s.getX(o)),u=Math.abs(s.getY(o)),f=Math.abs(s.getZ(o));let m,_;u>=d&&u>=f?(m=l*e,_=h*e):d>=u&&d>=f?(m=h*e,_=c*e):(m=l*e,_=c*e),a[o*2]=m,a[o*2+1]=_}return r.setAttribute("uv",new Ae(a,2)),r}function Gt(r){if(!Array.isArray(r)||r.length===0)throw new Error("mergeParts requires a non-empty array of BufferGeometry instances.");const t=[];for(let n=0;n<r.length;n++){const s=r[n];if(!s)continue;let i=s.index?s.toNonIndexed():s.clone();if(!i.attributes.position||i.attributes.position.count===0){i.dispose();continue}const a=Object.keys(i.attributes);for(let o=0;o<a.length;o++){const l=a[o];l!=="position"&&l!=="normal"&&l!=="uv"&&i.deleteAttribute(l)}i.attributes.normal||i.computeVertexNormals(),i.attributes.uv||F(i,.5),t.push(i)}for(let n=0;n<r.length;n++){const s=r[n];s&&typeof s.dispose=="function"&&s.dispose()}if(t.length===0)throw new Error("mergeParts: no valid non-empty geometries remained after normalization.");const e=M1(t,!1);for(let n=0;n<t.length;n++)t[n].dispose();if(!e)throw new Error("mergeParts: BufferGeometryUtils.mergeGeometries returned null.");return e.computeBoundingBox(),e.computeBoundingSphere(),e}function b1(r,t,e){const n=[],s=new nt(r,e*.55,t*.86);s.translate(0,0,0),F(s,1.5),n.push(s);const i=r*.36,a=e*.48,o=t*.62,l=r*.24,c=new nt(i,a,o);c.translate(-l,-e*.28,0),F(c,1.5),n.push(c);const h=new nt(i,a,o);h.translate(l,-e*.28,0),F(h,1.5),n.push(h);const d=e*.34,u=[-r*.48,0,r*.48],f=r*.08;for(let x=0;x<u.length;x++){const y=new vt(d,d,f,6);y.rotateZ(Math.PI/2),y.translate(u[x],0,t*.44),F(y,2),n.push(y)}const m=new tn,_=t*.24,p=e*1.45;m.moveTo(-_,0),m.lineTo(_,0),m.lineTo(_*.32,p),m.lineTo(-_*.32,p),m.closePath();const g=new je(m,{depth:r*.1,bevelEnabled:!1,steps:1});return g.translate(0,0,-r*.05),g.rotateY(Math.PI/2),g.translate(0,e*.24,0),F(g,2),n.push(g),Gt(n)}function w1(r,t,e,n){const s=n*.52,i=Math.max(.24,t-s*2),o=Math.max(i+.2,r-s*2)*.5,l=s,c=l+i,h=i*.5,d=Math.min(Math.max(e,i*.26),h),u=d>=h*.88,f=[],m=(x,y)=>{const v=f[f.length-1];(!v||Math.hypot(x-v.z,y-v.y)>1e-4)&&f.push({z:x,y})};if(u){const x=h,y=l+x,v=Math.max(.05,o-x),T=28;for(let b=0;b<=T;b++){const E=-Math.PI/2+Math.PI*b/T;m(v+Math.cos(E)*x,y+Math.sin(E)*x)}for(let b=0;b<=T;b++){const E=Math.PI/2+Math.PI*b/T;m(-v+Math.cos(E)*x,y+Math.sin(E)*x)}}else{const x=d,y=c-x,v=Math.max(.15,o-x),T=Math.min(v*.36,(y-l)*1.15+x*.3),b=Math.max(.1,v-T),E=b-v,A=l-y,S=Math.hypot(E,A),w=x<S?Math.acos(x/S):Math.PI*.5;let N=Math.atan2(A,E)+w;for(;N>Math.PI*.5;)N-=Math.PI*2;for(;N<-Math.PI;)N+=Math.PI*2;const L=22;m(-b,l),m(b,l);for(let O=0;O<=L;O++){const q=N+(Math.PI*.5-N)*O/L;m(v+Math.cos(q)*x,y+Math.sin(q)*x)}const X=Math.PI-N;for(let O=0;O<=L;O++){const q=Math.PI*.5+(X-Math.PI*.5)*O/L;m(-v+Math.cos(q)*x,y+Math.sin(q)*x)}}const _=f.length,p=new Float32Array(_+1);p[0]=0;for(let x=0;x<_;x++){const y=f[x],v=f[(x+1)%_];p[x+1]=p[x]+Math.hypot(v.z-y.z,v.y-y.y)}const g=p[_];return{samples:f,cumLen:p,totalLen:g}}function Fl(r,t,e,n,s,i=.58){const a=Math.max(16,Math.floor(n||72)),o=.068,{samples:l,cumLen:c,totalLen:h}=w1(r,t,e,o),d=h/a,u=b1(i,d,o),f=new on(u,s,a);f.castShadow=!0,f.receiveShadow=!0;const m=l.length,_=new Pe,p=g=>{let x=g%h;x<0&&(x+=h);let y=0;for(;y<m-1&&c[y+1]<x;)y++;const v=c[y],T=c[y+1],b=T>v?(x-v)/(T-v):0,E=l[y],A=l[(y+1)%m];return{z:E.z+(A.z-E.z)*b,y:E.y+(A.y-E.y)*b}};for(let g=0;g<a;g++){const x=(g+.5)*d,y=p(x),v=p(x-d*.25),T=p(x+d*.25),b=T.z-v.z,E=T.y-v.y,A=Math.hypot(b,E)||1,S=b/A,w=E/A,C=Math.atan2(-w,S);_.position.set(0,y.y,y.z),_.rotation.set(C,0,0),_.scale.set(1,1,1),_.updateMatrix(),f.setMatrixAt(g,_.matrix)}return f.instanceMatrix.needsUpdate=!0,f.computeBoundingBox(),f.computeBoundingSphere(),f.userData.damageRole="track",f}function S1(r,t){const e=[],n=[],s=new vt(r,r,t,16);s.rotateZ(Math.PI/2),F(s,2.2),e.push(s);const i=new vt(r*.62,r*.62,t*1.03,12);i.rotateZ(Math.PI/2),F(i,2.4),n.push(i);for(let a=0;a<5;a++){const o=a/5*Math.PI*2,l=new nt(t*1.07,r*.14,r*.56);l.rotateX(-o),l.translate(0,Math.sin(o)*r*.24,Math.cos(o)*r*.24),F(l,3),n.push(l)}return{tireGeo:Gt(e),rimGeo:Gt(n)}}function Ul(r,t,e,n,s,i,a){const o=S1(e,n),l=[[-s,e,i],[s,e,i],[-s,e,a],[s,e,a]];for(const[c,h,d]of l){const u=o.tireGeo.clone();u.translate(c,h,d),r.push(u);const f=o.rimGeo.clone();f.translate(c,h,d),t.push(f)}o.tireGeo.dispose(),o.rimGeo.dispose()}function T1(){const r=[],t=[],e=[],n=[],s=[],i=[],a=[],c=new tn;c.moveTo(-2.18,.32),c.lineTo(2.18,.32),c.lineTo(2.26,.54),c.lineTo(2.16,.88),c.lineTo(.86,.96),c.lineTo(-1.32,.96),c.lineTo(-2.22,.9),c.lineTo(-2.26,.52),c.closePath();const h=new je(c,{depth:1.72,bevelEnabled:!0,bevelThickness:.06,bevelSize:.04,bevelSegments:2});h.translate(0,0,-.86),h.rotateY(-Math.PI/2),F(h,.55),r.push(h);const d=new tn;d.moveTo(-1.38,.94),d.lineTo(.92,.94),d.lineTo(.32,1.48),d.lineTo(-.88,1.48),d.closePath();const u=new je(d,{depth:1.38,bevelEnabled:!0,bevelThickness:.05,bevelSize:.03,bevelSegments:2});u.translate(0,0,-.69),u.rotateY(-Math.PI/2),F(u,.6),r.push(u);const f=new nt(1.36,.56,.05);f.rotateX(-.74),f.translate(0,1.21,.66),e.push(f);const m=new nt(1.34,.52,.05);m.rotateX(.76),m.translate(0,1.21,-1.16),e.push(m);for(const y of[-1,1]){const v=new nt(.04,.42,1.54);v.translate(y*.745,1.2,-.24),e.push(v);const T=new nt(.16,.1,.1);T.translate(y*.92,1,.58),F(T,2.5),r.push(T);for(const b of[-.62,.12]){const E=new nt(.05,.04,.16);E.translate(y*.92,.84,b),F(E,2.5),t.push(E)}}const _=new nt(1.86,.22,.16);_.translate(0,.36,2.26),F(_,.8),t.push(_);const p=new nt(1.86,.22,.16);p.translate(0,.36,-2.26),F(p,.8),t.push(p);const g=new nt(.96,.22,.06);g.translate(0,.62,2.27),F(g,1.8),t.push(g);const x=new nt(1.66,.14,3.85);x.translate(0,.28,0),F(x,.6),t.push(x);for(const y of[-1,1]){const v=new nt(.32,.14,.06);v.translate(y*.68,.72,2.24),i.push(v);const T=new nt(.36,.15,.06);T.translate(y*.66,.76,-2.24),a.push(T)}return Ul(n,s,.34,.22,.82,1.4,-1.36),{bodyGeo:Gt(r),trimGeo:Gt(t),glassGeo:Gt(e),tireGeo:Gt(n),rimGeo:Gt(s),hlGeo:Gt(i),tlGeo:Gt(a)}}function E1(){const r=[],t=[],e=[],n=[],s=[],i=[],a=[],c=new tn;c.moveTo(-2.34,.4),c.lineTo(2.26,.4),c.lineTo(2.36,.66),c.lineTo(2.26,1.08),c.lineTo(.92,1.14),c.lineTo(-2.3,1.14),c.lineTo(-2.38,.64),c.closePath();const h=new je(c,{depth:1.88,bevelEnabled:!0,bevelThickness:.06,bevelSize:.04,bevelSegments:2});h.translate(0,0,-.94),h.rotateY(-Math.PI/2),F(h,.5),r.push(h);const d=new tn;d.moveTo(-2.22,1.12),d.lineTo(.98,1.12),d.lineTo(.46,1.8),d.lineTo(-2.06,1.8),d.closePath();const u=new je(d,{depth:1.62,bevelEnabled:!0,bevelThickness:.05,bevelSize:.03,bevelSegments:2});u.translate(0,0,-.81),u.rotateY(-Math.PI/2),F(u,.55),r.push(u);for(const y of[-1,1]){const v=new nt(.06,.06,2.08);v.translate(y*.68,1.88,-.82),F(v,1.5),t.push(v)}for(const y of[-1.62,-.12]){const v=new nt(1.42,.04,.07);v.translate(0,1.9,y),F(v,1.5),t.push(v)}const f=new nt(1.56,.68,.05);f.rotateX(-.62),f.translate(0,1.47,.78),e.push(f);const m=new nt(1.52,.58,.05);m.rotateX(.24),m.translate(0,1.47,-2.18),e.push(m);for(const y of[-1,1]){const v=new nt(.04,.52,2.38);v.translate(y*.865,1.46,-.78),e.push(v);const T=new nt(.18,.14,.1);T.translate(y*1.04,1.22,.62),F(T,2.5),r.push(T);const b=new nt(.16,.06,2.06);b.translate(y*.98,.38,-.02),F(b,1),t.push(b)}const _=new nt(2.02,.28,.2);_.translate(0,.46,2.34),F(_,.8),t.push(_);const p=new nt(2.02,.26,.18);p.translate(0,.46,-2.36),F(p,.8),t.push(p);const g=new nt(1.12,.32,.06);g.translate(0,.82,2.34),F(g,1.6),t.push(g);const x=new nt(1.8,.16,4.18);x.translate(0,.36,-.02),F(x,.6),t.push(x);for(const y of[-1,1]){const v=new nt(.34,.18,.06);v.translate(y*.76,.88,2.32),i.push(v);const T=new nt(.22,.38,.06);T.translate(y*.84,.96,-2.36),a.push(T)}return Ul(n,s,.4,.26,.9,1.48,-1.46),{bodyGeo:Gt(r),trimGeo:Gt(t),glassGeo:Gt(e),tireGeo:Gt(n),rimGeo:Gt(s),hlGeo:Gt(i),tlGeo:Gt(a)}}function A1(){const r=[],t=[],e=[],n=[],s=[],i=[],a=[],c=new nt(1.94,.74,2.68);c.translate(0,.82,1.24),F(c,.5),r.push(c);const h=new tn;h.moveTo(-.12,1.18),h.lineTo(1.22,1.18),h.lineTo(.84,1.84),h.lineTo(-.08,1.84),h.closePath();const d=new je(h,{depth:1.7,bevelEnabled:!0,bevelThickness:.04,bevelSize:.03,bevelSegments:2});d.translate(0,0,-.85),d.rotateY(-Math.PI/2),F(d,.55),r.push(d);const u=new nt(1.92,.28,2.38);u.translate(0,.58,-1.36),F(u,.5),t.push(u);for(const T of[-1,1]){const b=new nt(.16,.58,2.4);b.translate(T*.89,.96,-1.36),F(b,.55),r.push(b);const E=new nt(.2,.16,.1);E.translate(T*1.08,1.28,.82),F(E,2.5),r.push(E);const A=new nt(.04,.52,.92);A.translate(T*.9,1.5,.44),e.push(A)}const f=new nt(1.94,.58,.14);f.translate(0,.96,-2.5),F(f,.55),r.push(f);const m=new nt(1.92,.58,.12);m.translate(0,.96,-.18),F(m,.6),r.push(m);const _=new nt(1.64,.68,.05);_.rotateX(-.52),_.translate(0,1.5,1.06),e.push(_);const p=new nt(1.56,.48,.05);p.translate(0,1.52,-.13),e.push(p);const g=new nt(1.52,.22,4.92);g.translate(0,.4,.02),F(g,.55),t.push(g);const x=new nt(2.04,.28,.22);x.translate(0,.52,2.64),F(x,.8),t.push(x);const y=new nt(2.04,.22,.18);y.translate(0,.52,-2.62),F(y,.8),t.push(y);const v=new nt(1.18,.36,.06);v.translate(0,.9,2.6),F(v,1.6),t.push(v);for(const T of[-1,1]){const b=new nt(.32,.2,.06);b.translate(T*.76,.94,2.58),i.push(b);const E=new nt(.18,.34,.06);E.translate(T*.88,.96,-2.57),a.push(E)}return Ul(n,s,.42,.28,.92,1.72,-1.56),{bodyGeo:Gt(r),trimGeo:Gt(t),glassGeo:Gt(e),tireGeo:Gt(n),rimGeo:Gt(s),hlGeo:Gt(i),tlGeo:Gt(a)}}const vh=[13120040,2907279,14211284,5923434,3107655,13933610,9060900,1909547];function C1(r,t,e=[]){const n=new ce;n.name="CivVehiclePool",r&&typeof r.add=="function"&&r.add(n);const s={sedan:T1(),suv:E1(),truck:A1()},i=t.getMaterial("steel_dark",{roughness:.5,metalness:.72}),a=t.getMaterial("rubber",{roughness:.94,metalness:.04}),o=t.getMaterial("steel_dark",{roughness:.28,metalness:.88,color:11186358}),l=t.getMaterial("glass",{roughness:.12,metalness:.88,color:1978424}),c=t.getMaterial("rust_burnt",{roughness:.94,metalness:.25}),h=c.clone();h.color&&h.color.setHex(3877924),h.roughness=.95,h.metalness=.22;const d=c.clone();d.color&&d.color.setHex(5387818),d.roughness=.9,d.metalness=.28,d.emissive&&(d.emissive.setHex(3674368),d.emissiveIntensity=.42);const u=l.clone();u.color&&u.color.setHex(1446932),u.roughness=.92,u.metalness=.06,u.transparent=!0,u.opacity=.42;const f=i.clone();f.color&&f.color.setHex(2235418),f.roughness=.95;const m=new qt({color:16774620,emissive:16769704,emissiveIntensity:1.2,roughness:.2,metalness:.1}),_=new qt({color:8392720,emissive:14489624,emissiveIntensity:1.1,roughness:.3,metalness:.1}),p=new qt({color:1447448,roughness:.85,metalness:.2}),g=[],x=[],y=[];for(let A=0;A<e.length;A++){const S=e[A]||{},w=S.kind==="suv"||S.kind==="truck"?S.kind:"sedan",C=s[w],U=S.color!==void 0?S.color:vh[A%vh.length],N=new qt({color:U,roughness:.34,metalness:.46,normalMap:i.normalMap||null,roughnessMap:i.roughnessMap||null});N.normalScale&&i.normalMap&&N.normalScale.set(.18,.18),g.push(N);const L=new ce;L.name=`Civ_${w}_${S.id!==void 0?S.id:A}`,L.rotation.order="YXZ";const X=new pt(C.bodyGeo,N);X.castShadow=!0,X.receiveShadow=!0,X.userData.origMaterial=N,L.add(X);const O=new pt(C.trimGeo,i);O.castShadow=!0,O.receiveShadow=!0,O.userData.origMaterial=i,L.add(O);const q=new pt(C.glassGeo,l);q.castShadow=!1,q.receiveShadow=!0,q.userData.origMaterial=l,L.add(q);const k=new pt(C.tireGeo,a);k.castShadow=!0,k.receiveShadow=!0,k.userData.origMaterial=a,L.add(k);const H=new pt(C.rimGeo,o);H.castShadow=!1,H.receiveShadow=!0,H.userData.origMaterial=o,L.add(H);const K=new pt(C.hlGeo,m);K.userData.origMaterial=m,L.add(K);const W=new pt(C.tlGeo,_);W.userData.origMaterial=_,L.add(W);const j=S.x||0,tt=S.y||0,Y=S.z||0,ot=S.yaw||0,Z={id:S.id!==void 0?S.id:A,kind:w,x:j,y:tt,z:Y,vx:0,vy:0,vz:0,rx:0,ry:ot,rz:0,avx:0,avy:0,avz:0,sx:1,sy:1,sz:1,yaw:ot,hp:100,crushed:!1,charred:!1,glassBroken:!1,burning:!1,cookedOff:!1,settled:!0,active:!0,group:L,bodyMesh:X,glassMesh:q,_trimMesh:O,_hlMesh:K,_tlMesh:W};y.push({x:j,y:tt,z:Y,yaw:ot}),x.push(Z),n.add(L),v(Z)}function v(A){if(!A||!A.group)return;A.group.visible=A.active!==!1,A.group.position.set(A.x||0,A.y||0,A.z||0);const S=A.ry!==void 0?A.ry:A.yaw||0;A.group.rotation.set(A.rx||0,S,A.rz||0);const w=Math.max(.25,A.sx!==void 0?A.sx:1),C=Math.max(.25,A.sy!==void 0?A.sy:1),U=Math.max(.25,A.sz!==void 0?A.sz:1);A.group.scale.set(w,C,U),A.bodyMesh&&(A.burning?A.bodyMesh.material!==d&&(A.bodyMesh.material=d):A.charred||A.cookedOff?A.bodyMesh.material!==h&&(A.bodyMesh.material=h):A.bodyMesh.material!==A.bodyMesh.userData.origMaterial&&(A.bodyMesh.material=A.bodyMesh.userData.origMaterial));const N=A.charred||A.burning||A.cookedOff;if(A._trimMesh){const L=N?f:A._trimMesh.userData.origMaterial;A._trimMesh.material!==L&&(A._trimMesh.material=L)}if(A._hlMesh){const L=N?p:A._hlMesh.userData.origMaterial;A._hlMesh.material!==L&&(A._hlMesh.material=L)}if(A._tlMesh){const L=N?p:A._tlMesh.userData.origMaterial;A._tlMesh.material!==L&&(A._tlMesh.material=L)}if(A.glassMesh){const L=A.glassBroken||N?u:A.glassMesh.userData.origMaterial;A.glassMesh.material!==L&&(A.glassMesh.material=L)}}function T(A){if(Array.isArray(A))for(let S=0;S<A.length;S++){const w=A[S];w&&(w.group?v(w):x[S]&&(Object.assign(x[S],w),v(x[S])))}}function b(){for(let A=0;A<x.length;A++){const S=x[A],w=y[A];S.x=w.x,S.y=w.y,S.z=w.z,S.vx=0,S.vy=0,S.vz=0,S.rx=0,S.ry=w.yaw,S.rz=0,S.avx=0,S.avy=0,S.avz=0,S.sx=1,S.sy=1,S.sz=1,S.yaw=w.yaw,S.hp=100,S.crushed=!1,S.charred=!1,S.glassBroken=!1,S.burning=!1,S.cookedOff=!1,S.settled=!0,S.active=!0,v(S)}}function E(){n.parent&&n.parent.remove(n);for(const A of Object.keys(s)){const S=s[A];for(const w of Object.keys(S))S[w]&&typeof S[w].dispose=="function"&&S[w].dispose()}for(const A of g)A.dispose();h.dispose(),d.dispose(),u.dispose(),f.dispose(),m.dispose(),_.dispose(),p.dispose()}return{vehicles:x,group:n,updateVisual:v,setAllFromRecords:T,reset:b,dispose:E}}const ls=.22,Ci=[[-98,-9],[-214,-114],[-338,-230]],Pi=[[-98,-9],[-214,-114],[-338,-230]],P1=[{kind:"sedan",x:-94,z:-36,yaw:1.57,color:3497085},{kind:"suv",x:-94,z:-78,yaw:1.57,color:6056783},{kind:"sedan",x:-118,z:-32,yaw:-1.57,color:12603964},{kind:"truck",x:-118,z:-74,yaw:-1.57,color:13947077},{kind:"sedan",x:-94,z:-138,yaw:1.57,color:2902886},{kind:"suv",x:-118,z:-124,yaw:-1.57,color:9127222},{kind:"sedan",x:-94,z:-192,yaw:1.57,color:13933098},{kind:"truck",x:-118,z:-206,yaw:-1.57,color:4546680},{kind:"sedan",x:-210,z:-40,yaw:1.57,color:8160912},{kind:"suv",x:-234,z:-46,yaw:-1.57,color:3894860},{kind:"sedan",x:-210,z:-130,yaw:1.57,color:11025969},{kind:"truck",x:-234,z:-134,yaw:-1.57,color:14868438},{kind:"sedan",x:-210,z:-252,yaw:1.57,color:5135724},{kind:"truck",x:-234,z:-264,yaw:-1.57,color:12877356},{kind:"sedan",x:-42,z:-94,yaw:0,color:3960460},{kind:"suv",x:-74,z:-94,yaw:3.14,color:5195328},{kind:"sedan",x:-138,z:-94,yaw:0,color:12104872},{kind:"truck",x:-190,z:-118,yaw:3.14,color:3033656},{kind:"sedan",x:-172,z:-74,yaw:0,color:6451324},{kind:"suv",x:-156,z:-74,yaw:0,color:10042670},{kind:"truck",x:-142,z:-74,yaw:3.14,color:14207138},{kind:"sedan",x:-164,z:-175,yaw:0,color:3433608},{kind:"truck",x:-181,z:-188,yaw:1.57,color:12537136},{kind:"suv",x:-150,z:-202,yaw:0,color:7044180}],R1=[["uf_se_off1","SE Corner Office (5F)",-27,-30,18,20,5,"concrete_facade",11973288],["uf_se_shop1","Plaza Row Shops (2F)",-56,-27,22,14,2,"brick",12751741],["uf_se_apt1","Southside Flats (5F)",-80,-34,15,22,5,"brick",12225398],["uf_sc_off1","Civic Office (4F)",-134,-30,16,20,4,"concrete_facade",11580600],["uf_sc_apt1","West Corner Apts (5F)",-194,-32,16,22,5,"brick",12093812],["uf_sw_wh1","South Depot Warehouse",-252,-34,18,24,1,"corrugated",10131084],["uf_sw_apt1","Westside Brick Apts (4F)",-322,-66,26,16,4,"brick",12159606],["uf_me_off1","Midtown Tower (7F)",-27,-136,18,20,7,"concrete_facade",11054772],["uf_me_apt1","East Avenue Apts (5F)",-27,-166,18,22,5,"brick",12751485],["uf_mc_off1","Central Plaza Tower (6F)",-132,-138,16,20,6,"concrete_facade",10923701],["uf_mw_school","District Brick School (2F)",-272,-136,30,16,2,"brick",12618612],["uf_mw_wh1","West Logistics Hall",-322,-164,28,26,1,"corrugated",10262672],["uf_ne_row1","North Blvd Rows (4F)",-58,-246,34,14,4,"brick",12620414],["uf_ne_off1","Northpoint Limestone (8F)",-68,-292,24,22,8,"concrete_facade",12170150],["uf_nc_strip1","Northside Strip (3F)",-144,-246,28,14,3,"concrete_facade",12433323],["uf_nw_row1","NW Corner Rows (3F)",-266,-246,30,14,3,"brick",12488827],["uf_nw_wh1","NW Mill Shed",-322,-254,26,22,1,"corrugated",10130570]],D1=[{sid:"urban_sky_glass_28f",name:"Apex Glass Skyscraper (28F)",cx:-170,cz:-290,style:"glass_steel",baseColor:2506838,podiumColor:6055536,spandrelColor:7309209,mullionColor:2765885,glassPalette:[5013408,3892869,6591669,3034728],litProb:.25,masts:[{ox:-3.2,oz:-2,r:.14,h:12,color:9279134},{ox:2.8,oz:2.2,r:.11,h:8.5,color:8029068}],tiers:[{w:28,d:26,h:6.5,role:"podium",mat:"concrete",texKey:"concrete_facade",color:6845052,floors:1},{w:24,d:22,h:40,role:"wall",mat:"steel",texKey:"steel_dark",floors:12},{w:19,d:17,h:33,role:"wall",mat:"steel",texKey:"steel_dark",floors:10},{w:13,d:12,h:17,role:"wall",mat:"steel",texKey:"steel_dark",floors:5},{w:10,d:9,h:4,role:"roof",mat:"concrete",texKey:"concrete_slab",color:5003364,floors:0}]},{sid:"urban_sky_corp_22f",name:"Metro Corporate Tower (22F)",cx:-260,cz:-296,style:"silver_corp",baseColor:3559266,podiumColor:9081497,spandrelColor:10135216,mullionColor:3489866,glassPalette:[6786470,5207180,8233656,3757161],litProb:.23,spire:{r:.42,h:14.5,color:10134701},masts:[{ox:3.4,oz:-3.2,r:.14,h:7.5,color:8884377}],tiers:[{w:24,d:24,h:5.5,role:"podium",mat:"concrete",texKey:"concrete_facade",color:9081240,floors:1},{w:20,d:20,h:39,role:"wall",mat:"steel",texKey:"steel_dark",floors:12},{w:15,d:15,h:32,role:"wall",mat:"steel",texKey:"steel_dark",floors:10},{w:11,d:11,h:4.2,role:"roof",mat:"concrete",texKey:"concrete_slab",color:7766410,floors:0}]},{sid:"urban_sky_bronze_19f",name:"Mercantile Bronze Tower (19F)",cx:-132,cz:-288,style:"bronze",baseColor:4930351,podiumColor:8746343,spandrelColor:9270880,mullionColor:3418401,glassPalette:[8153172,6443072,9600099,4799280],litProb:.24,masts:[{ox:-2.4,oz:1.8,r:.13,h:7,color:7896709}],tiers:[{w:22,d:22,h:5.2,role:"podium",mat:"concrete",texKey:"concrete_facade",color:8680550,floors:1},{w:19,d:19,h:33,role:"wall",mat:"steel",texKey:"steel_dark",floors:10},{w:16,d:16,h:28,role:"wall",mat:"steel",texKey:"steel_dark",floors:9},{w:10,d:10,h:4,role:"roof",mat:"concrete",texKey:"concrete_slab",color:6444104,floors:0}]},{sid:"urban_sky_concrete_17f",name:"Civic Concrete-Glass Tower (17F)",cx:-272,cz:-196,style:"concrete_modern",baseColor:10331048,podiumColor:9672860,spandrelColor:12239044,mullionColor:3686215,glassPalette:[5011604,4022906,6064550,2966356],litProb:.21,coolingTower:!0,tiers:[{w:24,d:20,h:4.8,role:"podium",mat:"concrete",texKey:"concrete_facade",color:9409946,floors:1},{w:21,d:17,h:30,role:"wall",mat:"concrete",texKey:"concrete_facade",floors:9},{w:18,d:15,h:25,role:"wall",mat:"concrete",texKey:"concrete_facade",floors:8},{w:9,d:8,h:3.4,role:"roof",mat:"concrete",texKey:"concrete_slab",color:8093829,floors:0}]},{sid:"urban_sky_res_15f",name:"Harborview Residential Tower (15F)",cx:-298,cz:-298,style:"limestone_res",baseColor:12235170,podiumColor:10195588,spandrelColor:13156530,mullionColor:4539199,glassPalette:[5799830,4351096,7114659,3295577],litProb:.24,tiers:[{w:22,d:18,h:4.2,role:"podium",mat:"concrete",texKey:"concrete_facade",color:10261381,floors:1},{w:19,d:15,h:26,role:"wall",mat:"concrete",texKey:"concrete_facade",floors:8},{w:17,d:13.5,h:23,role:"wall",mat:"concrete",texKey:"concrete_facade",floors:7},{w:8,d:7,h:3.2,role:"roof",mat:"concrete",texKey:"concrete_slab",color:8814194,floors:0}]}];function I1(r){let t=r>>>0;return function(){t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function Bs(r,t){let e=!1;for(let n=0;n<Ci.length;n++)if(r>=Ci[n][0]&&r<=Ci[n][1]){e=!0;break}if(!e)return!1;for(let n=0;n<Pi.length;n++)if(t>=Pi[n][0]&&t<=Pi[n][1])return!0;return!1}function z1(){const r={winDark:[],winLitWarm:[],winLitCool:[],spandrel:[],mullion:[],hvac:[],mast:[]},t=new _s,e=new G,n=new G,s=new Gn;function i(a,o,l,c,h,d,u,f,m,_=0){const p=new _e;s.set(0,_,0),t.setFromEuler(s),n.set(l,c,h),e.set(d,u,f),p.compose(n,t,e),r[a].push({sid:o,matrix:p,color:new ne(m)})}return{buckets:r,push:i}}function al(r,t,e){const{sid:n,cx:s,cz:i,y0:a,w:o,d:l,h:c,floors:h,winW:d,winH:u,bayX:f,bayZ:m,glassPalette:_,litProb:p,spandrelColor:g,mullionColor:x,curtainWall:y,addSpandrels:v=!0,addMullions:T=!0}=e;if(h<=0||c<2.2)return;const b=c/h,E=Math.min(u,b*(y?.68:.56)),A=Math.max(2,Math.floor((o-1.2)/f)),S=Math.max(2,Math.floor((l-1.2)/m)),w=(o-1.4)/A,C=(l-1.4)/S,U=y?w*.86:Math.min(d,w*.62),N=y?C*.86:Math.min(d,C*.62);if(v){const X=(h>8,1),O=y?Math.max(.36,b*.24):.3;for(let q=1;q<=h;q+=X){const k=a+q*b-O*.5,H=q===h,K=H?.68:.36,W=H?Math.max(O,.52):O;r.push("spandrel",n,s,k,i,o+K,W,l+K,g)}}if(T){const X=y?.22:.18,O=.16,q=l*.5+.11,k=o*.5+.11,H=A>8?2:1,K=S>8?2:1;for(let W=0;W<=A;W+=H){const j=s-(o-1.4)*.5+W*w;r.push("mullion",n,j,a+c*.5,i+q,X,c-.1,O,x),r.push("mullion",n,j,a+c*.5,i-q,X,c-.1,O,x)}for(let W=0;W<=S;W+=K){const j=i-(l-1.4)*.5+W*C;r.push("mullion",n,s+k,a+c*.5,j,O,c-.1,X,x),r.push("mullion",n,s-k,a+c*.5,j,O,c-.1,X,x)}}const L=(X,O,q,k,H,K)=>{if(t()<p){const j=t()<.64,tt=.72+t()*.34,Y=j?new ne(16768926):new ne(14216959);Y.multiplyScalar(tt),r.push(j?"winLitWarm":"winLitCool",n,X,O,q,k,H,K,Y.getHex())}else{const j=_[Math.floor(t()*_.length)];r.push("winDark",n,X,O,q,k,H,K,j)}};for(let X=0;X<h;X++){const O=a+(X+.5)*b,q=l*.5+.06,k=o*.5+.06;for(let H=0;H<A;H++){const K=s-(o-1.4)*.5+(H+.5)*w;L(K,O,i+q,U,E,.08),L(K,O,i-q,U,E,.08)}for(let H=0;H<S;H++){const K=i-(l-1.4)*.5+(H+.5)*C;L(s+k,O,K,.08,E,N),L(s-k,O,K,.08,E,N)}}}function ll(r,t,e,n,s,i,a,o,l,c={}){const h=c.parapetH??(l>=8?1.15:.72),d=.55,u=c.parapetColor??9407620;r.push("hvac",e,n,i+h*.5,s-o*.5+d*.5,a+.4,h,d,u),r.push("hvac",e,n,i+h*.5,s+o*.5-d*.5,a+.4,h,d,u),r.push("hvac",e,n-a*.5+d*.5,i+h*.5,s,d,h,o-d*2+.2,u),r.push("hvac",e,n+a*.5-d*.5,i+h*.5,s,d,h,o-d*2+.2,u);const f=l>=10?3:l>=4?2:1;for(let m=0;m<f;m++){const _=2+t()*2.2,p=1.1+t()*.85,g=1.6+t()*1.8,x=(t()-.5)*Math.max(1.5,a*.45),y=(t()-.5)*Math.max(1.5,o*.45);r.push("hvac",e,n+x,i+p*.5,s+y,_,p,g,m%2===0?7305087:6055020)}if(c.coolingTower&&(r.push("mast",e,n-a*.22,i+1.5,s-o*.18,2.6,3,2.6,9278876),r.push("mast",e,n+a*.2,i+1.25,s+o*.2,2.1,2.5,2.1,8094860)),c.addPenthouse){const m=Math.min(6.2,a*.34),_=Math.min(5.2,o*.32),p=2.6+t()*1.1,g=n+(t()-.5)*Math.max(1,a*.18),x=s+(t()-.5)*Math.max(1,o*.18);r.push("hvac",e,g,i+p*.5,x,m,p,_,8224900)}if(c.waterTower){const m=n+(t()<.5?-1:1)*Math.min(4.2,a*.22),_=s-Math.min(3.5,o*.2),p=2.6,g=3.1;r.push("hvac",e,m-1,i+p*.5,_-1,.22,p,.22,4146765),r.push("hvac",e,m+1,i+p*.5,_-1,.22,p,.22,4146765),r.push("hvac",e,m-1,i+p*.5,_+1,.22,p,.22,4146765),r.push("hvac",e,m+1,i+p*.5,_+1,.22,p,.22,4146765),r.push("mast",e,m,i+p+g*.5,_,3.4,g,3.4,8872509)}Array.isArray(c.masts)&&c.masts.forEach(m=>{r.push("mast",e,n+m.ox,i+m.h*.5,s+m.oz,m.r*2,m.h,m.r*2,m.color)})}function L1(r,t,e){const n="urban_office_tower",s=r.getHeight(t,e),i=20,a=20,o=3.8,l=7;r.registerStructure(n,{id:n,name:"Office Tower (7F)",zone:"urban",center:{x:t,y:s+l*o*.5,z:e},pancakeCollapse:!1}),r.addElement({structureId:n,zone:"urban",mat:"concrete",texKey:"concrete_slab",role:"slab",x:t,y:s+.25,z:e,sx:i+1.4,sy:.5,sz:a+1.4,gy:0,anchored:!0,color:10065807});for(let h=0;h<l;h++){const d=s+.5+h*o;[[-i*.45,-a*.45],[i*.45,-a*.45],[-i*.45,a*.45],[i*.45,a*.45]].forEach(([f,m])=>{r.addElement({structureId:n,zone:"urban",mat:"concrete",texKey:"concrete_facade",role:"column",x:t+f,y:d+o*.5,z:e+m,sx:1.6,sy:o,sz:1.6,gy:h,anchored:h===0,color:11973804})}),r.addElement({structureId:n,zone:"urban",mat:"rc_heavy",texKey:"rc_bunker",role:"column",x:t,y:d+o*.5,z:e,sx:6.2,sy:o,sz:6.2,gy:h,anchored:h===0,color:9408651});const u=h===0?7053496:8171719;r.addElement({structureId:n,zone:"urban",mat:"glass",texKey:"glass",role:"window",x:t,y:d+o*.52,z:e-a*.47,sx:i-3,sy:o-1.15,sz:.25,gy:h,color:u,isWindow:!0}),r.addElement({structureId:n,zone:"urban",mat:"glass",texKey:"glass",role:"window",x:t,y:d+o*.52,z:e+a*.47,sx:i-3,sy:o-1.15,sz:.25,gy:h,color:u,isWindow:!0}),r.addElement({structureId:n,zone:"urban",mat:"glass",texKey:"glass",role:"window",x:t-i*.47,y:d+o*.52,z:e,sx:.25,sy:o-1.15,sz:a-3,gy:h,color:u,isWindow:!0}),r.addElement({structureId:n,zone:"urban",mat:"glass",texKey:"glass",role:"window",x:t+i*.47,y:d+o*.52,z:e,sx:.25,sy:o-1.15,sz:a-3,gy:h,color:u,isWindow:!0}),[-5.5,0,5.5].forEach(f=>{r.addElement({structureId:n,zone:"urban",mat:"steel",texKey:"steel_dark",role:"trim",x:t+f,y:d+o*.52,z:e+a*.49,sx:.28,sy:o-.9,sz:.35,gy:h,color:4936540}),r.addElement({structureId:n,zone:"urban",mat:"steel",texKey:"steel_dark",role:"trim",x:t+f,y:d+o*.52,z:e-a*.49,sx:.28,sy:o-.9,sz:.35,gy:h,color:4936540})}),r.addElement({structureId:n,zone:"urban",mat:"concrete",texKey:"concrete_facade",role:"slab",x:t,y:d+o-.4,z:e,sx:i+.5,sy:.85,sz:a+.5,gy:h+1,color:12368304})}const c=s+.5+l*o;r.addElement({structureId:n,zone:"urban",mat:"concrete",texKey:"concrete_slab",role:"trim",x:t,y:c+.45,z:e-a*.5,sx:i+1.2,sy:.9,sz:.65,gy:l,color:10197392}),r.addElement({structureId:n,zone:"urban",mat:"concrete",texKey:"concrete_slab",role:"trim",x:t,y:c+.45,z:e+a*.5,sx:i+1.2,sy:.9,sz:.65,gy:l,color:10197392}),r.addElement({structureId:n,zone:"urban",mat:"concrete",texKey:"concrete_slab",role:"trim",x:t-i*.5,y:c+.45,z:e,sx:.65,sy:.9,sz:a+.4,gy:l,color:10197392}),r.addElement({structureId:n,zone:"urban",mat:"concrete",texKey:"concrete_slab",role:"trim",x:t+i*.5,y:c+.45,z:e,sx:.65,sy:.9,sz:a+.4,gy:l,color:10197392}),r.addElement({structureId:n,zone:"urban",mat:"steel",texKey:"corrugated",role:"roof",x:t-3.5,y:c+1.4,z:e-2.5,sx:5.5,sy:2.2,sz:4.5,gy:l,color:7305085}),r.addElement({structureId:n,zone:"urban",mat:"steel",texKey:"steel_dark",role:"roof",x:t+4.8,y:c+.9,z:e+3.2,sx:3.4,sy:1.4,sz:2.4,gy:l,color:6055019}),r.addElement({structureId:n,zone:"urban",mat:"steel",texKey:"steel_dark",role:"roof",x:t+4.8,y:c+.9,z:e-3.8,sx:2.8,sy:1.4,sz:2.2,gy:l,color:6055019})}function N1(r,t,e){const n="urban_parking_garage",s=r.getHeight(t,e),i=32,a=22,o=3.2,l=4;r.registerStructure(n,{id:n,name:"Parking Garage (4F Pancake)",zone:"urban",center:{x:t,y:s+l*o*.5,z:e},pancakeCollapse:!0}),r.addElement({structureId:n,zone:"urban",mat:"concrete",texKey:"concrete_slab",role:"slab",x:t,y:s+.25,z:e,sx:i+1,sy:.5,sz:a+1,gy:0,anchored:!0,color:9473670});for(let c=0;c<l;c++){const h=s+.5+c*o;[-14,-4.6,4.6,14].forEach(d=>{[-9.2,0,9.2].forEach(u=>{r.addElement({structureId:n,zone:"urban",mat:"concrete",texKey:"concrete_slab",role:"column",x:t+d,y:h+o*.5,z:e+u,sx:.85,sy:o,sz:.85,gy:c,anchored:c===0,color:10131600})})}),r.addElement({structureId:n,zone:"urban",mat:"concrete",texKey:"concrete_slab",role:"slab",x:t,y:h+o-.25,z:e,sx:i,sy:.55,sz:a,gy:c+1,color:10263186}),r.addElement({structureId:n,zone:"urban",mat:"concrete",texKey:"concrete_facade",role:"trim",x:t,y:h+o+.45,z:e+a*.49,sx:i,sy:.95,sz:.35,gy:c+1,color:10921116}),r.addElement({structureId:n,zone:"urban",mat:"concrete",texKey:"concrete_facade",role:"trim",x:t,y:h+o+.45,z:e-a*.49,sx:i,sy:.95,sz:.35,gy:c+1,color:10921116})}}function k1(r,t,e,n,s){const i="urban_apartment_brick",a=r.getHeight(t,e),o=26,l=22,c=3.3,h=5;r.registerStructure(i,{id:i,name:"Brick Apartment Block (5F)",zone:"urban",center:{x:t,y:a+h*c*.5,z:e},pancakeCollapse:!1}),r.addElement({structureId:i,zone:"urban",mat:"concrete",texKey:"concrete_slab",role:"slab",x:t,y:a+.25,z:e,sx:o+.8,sy:.5,sz:l+.8,gy:0,anchored:!0,color:9342084});for(let y=0;y<h;y++){const v=a+.5+y*c;r.addElement({structureId:i,zone:"urban",mat:"brick",texKey:"brick",role:"wall",x:t,y:v+c*.5,z:e-l*.47,sx:o,sy:c,sz:.75,gy:y,anchored:y===0,color:10836034}),r.addElement({structureId:i,zone:"urban",mat:"brick",texKey:"brick",role:"wall",x:t,y:v+c*.5,z:e+l*.47,sx:o,sy:c,sz:.75,gy:y,anchored:y===0,color:10836034}),r.addElement({structureId:i,zone:"urban",mat:"brick",texKey:"brick",role:"wall",x:t-o*.48,y:v+c*.5,z:e,sx:.75,sy:c,sz:l-1.2,gy:y,anchored:y===0,color:10244670}),r.addElement({structureId:i,zone:"urban",mat:"brick",texKey:"brick",role:"wall",x:t+o*.48,y:v+c*.5,z:e,sx:.75,sy:c,sz:l-1.2,gy:y,anchored:y===0,color:10244670}),[-9,-3,3,9].forEach(T=>{r.addElement({structureId:i,zone:"urban",mat:"glass",texKey:"glass",role:"window",x:t+T,y:v+c*.52,z:e+l*.505,sx:2.1,sy:1.65,sz:.14,gy:y,color:8171719,isWindow:!0}),r.addElement({structureId:i,zone:"urban",mat:"glass",texKey:"glass",role:"window",x:t+T,y:v+c*.52,z:e-l*.505,sx:2.1,sy:1.65,sz:.14,gy:y,color:8171719,isWindow:!0})}),r.addElement({structureId:i,zone:"urban",mat:"concrete",texKey:"concrete_slab",role:"slab",x:t,y:v+c-.15,z:e,sx:o+.3,sy:.35,sz:l+.3,gy:y+1,color:10262672})}const d=a+.5+h*c;r.addElement({structureId:i,zone:"urban",mat:"concrete",texKey:"concrete_slab",role:"trim",x:t,y:d+.35,z:e,sx:o+1.4,sy:.65,sz:l+1.4,gy:h,color:12367530});const u=t-6,f=e-4;[[-1.3,-1.3],[1.3,-1.3],[-1.3,1.3],[1.3,1.3]].forEach(([y,v])=>{r.addElement({structureId:i,zone:"urban",mat:"steel",texKey:"steel_dark",role:"column",x:u+y,y:d+2.2,z:f+v,sx:.24,sy:3.6,sz:.24,gy:h,color:4541781})});const m=new vt(2.1,2.2,3.6,14),_=new Js(2.45,1.5,14),p=new qt({color:4936538,roughness:.7,metalness:.35});n.push(m,_),s.push(p);const g=r.addElement({structureId:i,zone:"urban",mat:"timber",texKey:"tree_bark",role:"roof",x:u,y:d+5.7,z:f,sx:4.4,sy:3.6,sz:4.4,gy:h,flammable:!0,geometry:m,color:8872509}),x=new pt(_,p);x.position.y=2.55,g.mesh.add(x)}function F1(r,t,e){const n="urban_commercial_strip",s=r.getHeight(t,e),i=36,a=14;r.registerStructure(n,{id:n,name:"Commercial Strip (2F)",zone:"urban",center:{x:t,y:s+3.8,z:e},pancakeCollapse:!1}),r.addElement({structureId:n,zone:"urban",mat:"concrete",texKey:"concrete_facade",role:"wall",x:t,y:s+3.4,z:e-a*.45,sx:i,sy:6.8,sz:.8,gy:0,anchored:!0,color:12367789}),[-17.6,-6,6,17.6].forEach(o=>{r.addElement({structureId:n,zone:"urban",mat:"concrete",texKey:"concrete_facade",role:"column",x:t+o,y:s+3.4,z:e,sx:.85,sy:6.8,sz:a-1.2,gy:0,anchored:!0,color:11841444})}),[-11.8,0,11.8].forEach(o=>{r.addElement({structureId:n,zone:"urban",mat:"glass",texKey:"glass",role:"window",x:t+o,y:s+2,z:e+a*.46,sx:10.2,sy:3,sz:.2,gy:0,color:9027542,isWindow:!0}),r.addElement({structureId:n,zone:"urban",mat:"steel",texKey:"canvas_tarp",role:"trim",x:t+o,y:s+3.85,z:e+a*.56,sx:10.8,sy:.22,sz:2.2,gy:1,rotX:.35,color:9321262}),r.addElement({structureId:n,zone:"urban",mat:"glass",texKey:"glass",role:"window",x:t+o,y:s+5.4,z:e+a*.46,sx:9,sy:1.6,sz:.2,gy:1,color:8171719,isWindow:!0})}),r.addElement({structureId:n,zone:"urban",mat:"concrete",texKey:"concrete_slab",role:"roof",x:t,y:s+7,z:e,sx:i+.8,sy:.6,sz:a+.8,gy:1,color:10065292})}function U1(r,t,e){const n="urban_gas_station",s=r.getHeight(t,e);r.registerStructure(n,{id:n,name:"Gas Station & Underground Tank",zone:"urban",center:{x:t,y:s+3,z:e},pancakeCollapse:!1}),r.addElement({structureId:n,zone:"urban",mat:"concrete",texKey:"concrete_slab",role:"slab",x:t,y:s+.12,z:e,sx:24,sy:.25,sz:18,gy:0,anchored:!0,color:10131342}),[[-8,-5],[8,-5],[-8,5],[8,5]].forEach(([i,a])=>{r.addElement({structureId:n,zone:"urban",mat:"steel",texKey:"steel_dark",role:"column",x:t+i,y:s+2.9,z:e+a,sx:.55,sy:5.5,sz:.55,gy:0,anchored:!0,color:14211284})}),r.addElement({structureId:n,zone:"urban",mat:"steel",texKey:"corrugated",role:"roof",x:t,y:s+5.8,z:e,sx:22,sy:.85,sz:14,gy:1,color:12728360}),[-4.5,0,4.5].forEach((i,a)=>{r.addElement({structureId:n,zone:"urban",mat:"fuel",texKey:"steel_dark",role:"pump",x:t+i,y:s+1.15,z:e,sx:.9,sy:2,sz:.7,gy:0,anchored:!0,flammable:!0,cookoffGroup:"gas_station",cookoffOrder:a+1,color:14261798})}),r.addElement({structureId:n,zone:"urban",mat:"fuel",texKey:"rust_burnt",role:"tank",x:t+7.5,y:s+.55,z:e-6.5,sx:4.5,sy:1,sz:2.5,gy:0,anchored:!0,flammable:!0,cookoffGroup:"gas_station",cookoffOrder:4,color:12079659})}function O1(r,t,e){const n="urban_substation",s=r.getHeight(t,e);r.registerStructure(n,{id:n,name:"Electrical Substation (Blackout Grid)",zone:"urban",center:{x:t,y:s+2.8,z:e},pancakeCollapse:!1}),r.addElement({structureId:n,zone:"urban",mat:"concrete",texKey:"concrete_slab",role:"slab",x:t,y:s+.2,z:e,sx:22,sy:.4,sz:18,gy:0,anchored:!0,color:9276292}),[-6.5,0,6.5].forEach(i=>{r.addElement({structureId:n,zone:"urban",mat:"steel",texKey:"steel_dark",role:"transformer",x:t+i,y:s+2.1,z:e-2,sx:3.4,sy:3.4,sz:2.6,gy:0,anchored:!0,flammable:!0,color:5398894}),r.addElement({structureId:n,zone:"urban",mat:"cmu",texKey:"concrete_facade",role:"insulator",x:t+i-.8,y:s+4.4,z:e-2,sx:.42,sy:1.4,sz:.42,gy:1,color:12104358}),r.addElement({structureId:n,zone:"urban",mat:"cmu",texKey:"concrete_facade",role:"insulator",x:t+i+.8,y:s+4.4,z:e-2,sx:.42,sy:1.4,sz:.42,gy:1,color:12104358})}),[-9,9].forEach(i=>{r.addElement({structureId:n,zone:"urban",mat:"steel",texKey:"steel_dark",role:"column",x:t+i,y:s+5,z:e+4.5,sx:.55,sy:9.2,sz:.55,gy:0,anchored:!0,color:4936539})}),r.addElement({structureId:n,zone:"urban",mat:"steel",texKey:"steel_dark",role:"truss",x:t,y:s+8.6,z:e+4.5,sx:19,sy:.55,sz:.55,gy:1,color:4936539})}function B1(r,t,e){const n="urban_truss_bridge",s=r.getHeight(t,e),i=38,a=13;r.registerStructure(n,{id:n,name:"Steel Truss Bridge",zone:"urban",center:{x:t,y:s+4.5,z:e},pancakeCollapse:!1}),[-17.5,17.5].forEach(o=>{r.addElement({structureId:n,zone:"urban",mat:"concrete",texKey:"rc_bunker",role:"pier",x:t+o,y:s+1.8,z:e,sx:3,sy:3.6,sz:a+1.4,gy:0,anchored:!0,color:8553598})}),r.addElement({structureId:n,zone:"urban",mat:"steel",texKey:"steel_dark",role:"slab",x:t,y:s+3.4,z:e,sx:i,sy:.65,sz:a,gy:1,color:4936540}),[-a*.48,a*.48].forEach(o=>{r.addElement({structureId:n,zone:"urban",mat:"steel",texKey:"steel_dark",role:"truss",x:t,y:s+8.8,z:e+o,sx:i-2,sy:.6,sz:.6,gy:2,color:6055021});for(let l=-15;l<=15;l+=7.5)r.addElement({structureId:n,zone:"urban",mat:"steel",texKey:"steel_dark",role:"truss",x:t+l,y:s+6.1,z:e+o,sx:.52,sy:5.2,sz:.52,gy:1,color:5397091})}),[-15,0,15].forEach(o=>{r.addElement({structureId:n,zone:"urban",mat:"steel",texKey:"steel_dark",role:"truss",x:t+o,y:s+8.8,z:e,sx:.48,sy:.48,sz:a,gy:2,color:5397091})})}function G1(r,t,e,n){const{sid:s,name:i,cx:a,cz:o,tiers:l}=n,c=r.getHeight(a,o)+ls,h=l.reduce((f,m)=>f+m.h,0);r.registerStructure(s,{id:s,name:i,zone:"urban",center:{x:a,y:c+h*.5,z:o},pancakeCollapse:!1});let d=c;for(let f=0;f<l.length;f++){const m=l[f],_=m.color!==void 0?m.color:n.baseColor;if(r.addElement({structureId:s,zone:"urban",mat:m.mat,texKey:m.texKey,role:m.role,x:a,y:d+m.h*.5,z:o,sx:m.w,sy:m.h,sz:m.d,gy:f,anchored:f===0,color:_}),m.floors>=2){const p=n.style!=="concrete_modern"&&n.style!=="limestone_res";al(t,e,{sid:s,cx:a,cz:o,y0:d,w:m.w,d:m.d,h:m.h,floors:m.floors,winW:p?2.4:2.1,winH:p?2.3:1.9,bayX:p?3.2:3.4,bayZ:p?3.2:3.4,glassPalette:n.glassPalette,litProb:n.litProb,spandrelColor:n.spandrelColor,mullionColor:n.mullionColor,curtainWall:p,addSpandrels:!0,addMullions:!0})}else m.role==="podium"&&al(t,e,{sid:s,cx:a,cz:o,y0:d+.6,w:m.w,d:m.d,h:m.h-1.1,floors:1,winW:2.8,winH:m.h-1.8,bayX:4,bayZ:4,glassPalette:n.glassPalette,litProb:.35,spandrelColor:n.spandrelColor,mullionColor:n.mullionColor,curtainWall:!0,addSpandrels:!0,addMullions:!0});if(f>0&&m.role==="wall"){const p=l[f-1];(p.w>m.w+1.5||p.d>m.d+1.5)&&t.push("spandrel",s,a,d+.3,o,p.w+.6,.6,p.d+.6,n.spandrelColor)}d+=m.h}n.spire&&r.addElement({structureId:s,zone:"urban",mat:"steel",texKey:"steel_dark",role:"truss",x:a,y:d+n.spire.h*.5,z:o,sx:n.spire.r*2,sy:n.spire.h,sz:n.spire.r*2,gy:l.length,color:n.spire.color});const u=l[l.length-1];ll(t,e,s,a,o,d,u.w,u.d,16,{parapetH:.9,parapetColor:n.spandrelColor,coolingTower:!!n.coolingTower,masts:n.masts})}function H1(r,t,e,[n,s,i,a,o,l,c,h,d]){const u=r.getHeight(i,a)+ls,f=3.25,m=c*f,_=h==="brick"?"brick":h==="corrugated"?"steel":"concrete",p=h==="brick",g=h==="corrugated";if(r.registerStructure(n,{id:n,name:s,zone:"urban",center:{x:i,y:u+m*.5,z:a},pancakeCollapse:!1}),c>=4){const v=Math.ceil(c*.5),T=c-v,b=v*f,E=T*f;r.addElement({structureId:n,zone:"urban",mat:_,texKey:h,role:"wall",x:i,y:u+b*.5,z:a,sx:o,sy:b,sz:l,gy:0,anchored:!0,color:d}),r.addElement({structureId:n,zone:"urban",mat:_,texKey:h,role:"wall",x:i,y:u+b+E*.5,z:a,sx:o,sy:E,sz:l,gy:1,anchored:!1,color:d})}else r.addElement({structureId:n,zone:"urban",mat:_,texKey:h,role:"wall",x:i,y:u+m*.5,z:a,sx:o,sy:m,sz:l,gy:0,anchored:!0,color:d});const x=u+m,y=p?12498342:g?8093052:10394515;r.addElement({structureId:n,zone:"urban",mat:"concrete",texKey:"concrete_slab",role:"roof",x:i,y:x+.25,z:a,sx:o+.85,sy:.5,sz:l+.85,gy:Math.max(1,c>=4?2:1),color:y}),c>=2?(al(t,e,{sid:n,cx:i,cz:a,y0:u,w:o,d:l,h:m,floors:c,winW:p?1.65:2.1,winH:1.75,bayX:p?3.5:3.2,bayZ:p?3.5:3.2,glassPalette:p?[4021360,5207180,2900562,6128281]:[5275033,3957370,6788272,3164249],litProb:.2,spandrelColor:p?12103328:10132638,mullionColor:p?3880240:3686215,curtainWall:!p,addSpandrels:!0,addMullions:!0}),ll(t,e,n,i,a,x+.5,o,l,c,{parapetH:c>=5?.85:.6,parapetColor:y,addPenthouse:c>=4,waterTower:p&&c>=4&&e()<.72,coolingTower:!p&&c>=6})):ll(t,e,n,i,a,x+.5,o,l,1,{parapetH:.45,parapetColor:7566968})}function V1(r,t,e){const n=new ce;n.name="urban_district",r.add(n);const s=[],i=[],a=[],o=I1(42079),l=z1(),c=(M,z)=>e&&typeof e.getMaterial=="function"?e.getMaterial(M,z||{}):new qt({color:z?.color??4541781,roughness:.6,metalness:.6}),h=c("concrete_slab",{color:8157812,roughness:.92,metalness:.04,envMapIntensity:.7});["map","normalMap","roughnessMap"].forEach(M=>{const z=h[M];if(z&&typeof z.clone=="function"){const $=z.clone();$.wrapS=Ve,$.wrapT=Ve,$.repeat.set(16,16),$.needsUpdate=!0,h[M]=$,a.push($)}}),i.push(h);const d=new qt({color:6052696,roughness:.86,metalness:.06,envMapIntensity:.7});i.push(d);const u=new nt(1,1,1);s.push(u);const f=Ci.length*Pi.length,m=new on(u,h,f),_=new on(u,d,f*4);m.name="urban_sidewalks",_.name="urban_curbs",m.castShadow=!1,m.receiveShadow=!0,_.castShadow=!1,_.receiveShadow=!0;const p=new Pe;let g=0,x=0;for(let M=0;M<Ci.length;M++){const[z,$]=Ci[M],ut=$-z,B=(z+$)*.5;for(let _t=0;_t<Pi.length;_t++){const[wt,Pt]=Pi[_t],$t=Pt-wt,Tt=(wt+Pt)*.5,Ut=t.getHeight(B,Tt);p.position.set(B,Ut+.06,Tt),p.rotation.set(0,0,0),p.scale.set(ut,.32,$t),p.updateMatrix(),m.setMatrixAt(g++,p.matrix);const Ht=.45,St=.34,J=Ut+.07;p.position.set(B,J,wt-Ht*.5),p.scale.set(ut+Ht*2,St,Ht),p.updateMatrix(),_.setMatrixAt(x++,p.matrix),p.position.set(B,J,Pt+Ht*.5),p.scale.set(ut+Ht*2,St,Ht),p.updateMatrix(),_.setMatrixAt(x++,p.matrix),p.position.set(z-Ht*.5,J,Tt),p.scale.set(Ht,St,$t),p.updateMatrix(),_.setMatrixAt(x++,p.matrix),p.position.set($+Ht*.5,J,Tt),p.scale.set(Ht,St,$t),p.updateMatrix(),_.setMatrixAt(x++,p.matrix)}}m.instanceMatrix.needsUpdate=!0,_.instanceMatrix.needsUpdate=!0,n.add(m,_),L1(t,-56,-56),N1(t,-164,-56),k1(t,-56,-164,s,i),F1(t,-164,-148),U1(t,-164,-188),O1(t,-276,-60),B1(t,-222,-164),D1.forEach(M=>G1(t,l,o,M)),R1.forEach(M=>H1(t,l,o,M));const y=new vt(.5,.5,1,10);s.push(y);const v=new qt({color:16777215,metalness:.5,roughness:.08,envMapIntensity:2.2}),T=new qt({color:16777215,emissive:16768926,emissiveIntensity:.82,roughness:.14,metalness:.25,envMapIntensity:1.4}),b=new qt({color:16777215,emissive:14216959,emissiveIntensity:.72,roughness:.14,metalness:.25,envMapIntensity:1.4}),E=new qt({color:16777215,roughness:.82,metalness:.14,envMapIntensity:.85}),A=new qt({color:16777215,roughness:.42,metalness:.62,envMapIntensity:1.1}),S=new qt({color:16777215,roughness:.76,metalness:.26,envMapIntensity:.85}),w=new qt({color:16777215,roughness:.68,metalness:.35,envMapIntensity:.9});i.push(v,T,b,E,A,S,w);const C=[["winDark",u,v,"urban_detail_win_dark"],["winLitWarm",u,T,"urban_detail_win_lit_warm"],["winLitCool",u,b,"urban_detail_win_lit_cool"],["spandrel",u,E,"urban_detail_spandrels"],["mullion",u,A,"urban_detail_mullions"],["hvac",u,S,"urban_detail_hvac"],["mast",y,w,"urban_detail_masts"]],U=new Map,N=new Map,L=new _e().makeScale(0,0,0);C.forEach(([M,z,$,ut])=>{const B=l.buckets[M];if(!B||B.length===0)return;const _t=new on(z,$,B.length);_t.name=ut,_t.castShadow=!1,_t.receiveShadow=M==="spandrel"||M==="hvac",_t.frustumCulled=!1;for(let wt=0;wt<B.length;wt++){const Pt=B[wt];_t.setMatrixAt(wt,Pt.matrix),_t.setColorAt(wt,Pt.color);let $t=U.get(Pt.sid);$t||($t=[],U.set(Pt.sid,$t)),$t.push({mesh:_t,index:wt,matrix:Pt.matrix})}_t.instanceMatrix.needsUpdate=!0,_t.instanceColor&&(_t.instanceColor.needsUpdate=!0),n.add(_t)});function X(M=!1){const z=new Set;U.forEach(($,ut)=>{const B=t.structures.get(ut),_t=M?!1:!B||B.collapsed||B.aliveCount===0,wt=N.get(ut)===!0;if(!(!M&&_t===wt)){N.set(ut,_t);for(let Pt=0;Pt<$.length;Pt++){const $t=$[Pt];$t.mesh.setMatrixAt($t.index,_t?L:$t.matrix),z.add($t.mesh)}}}),z.forEach($=>{$.instanceMatrix.needsUpdate=!0})}const O=[],q=[-320,-280,-240,-196,-152,-120,-84,-44,-12,24,68,120,168,224,280];for(let M=0;M<60;M++){const z=Math.floor(M/15),$=M%15;let ut=q[$],B=z===0?-9:z===1?9:z===2?-98:-214;z>=2&&ut>-12&&(ut=-335+$*21),O.push({id:M,kind:"lamp",slot:M,x:ut,y:t.getHeight(ut,B)+(Bs(ut,B)?ls:0),z:B,yaw:z%2===0?0:Math.PI,tiltX:0,tiltZ:0,snapped:!1,lit:!0})}[[-106,-106],[-222,-106],[-106,-222],[-222,-222]].forEach(([M,z],$)=>{[[-8,-8],[8,-8],[-8,8],[8,8]].forEach(([ut,B],_t)=>{const wt=$*4+_t,Pt=M+ut,$t=z+B;O.push({id:60+wt,kind:"signal",slot:wt,x:Pt,y:t.getHeight(Pt,$t)+(Bs(Pt,$t)?ls:0),z:$t,yaw:_t*(Math.PI*.5),tiltX:0,tiltZ:0,snapped:!1,lit:!0})})});for(let M=0;M<24;M++){const z=M<12?-338+M*28:-276+(M-12)*23,$=M<12?-10:-58;O.push({id:76+M,kind:"pole",slot:M,x:z,y:t.getHeight(z,$)+(Bs(z,$)?ls:0),z:$,yaw:0,tiltX:0,tiltZ:0,snapped:!1,lit:!1})}const H=c("steel_dark",{roughness:.48,metalness:.72}),K=c("tree_bark",{roughness:.92,metalness:.04}),W=new qt({color:16772024,emissive:16764006,emissiveIntensity:1.4,roughness:.3}),j=new qt({color:3399014,emissive:2280533,emissiveIntensity:1.2,roughness:.3});i.push(W,j);const tt=new vt(.11,.16,6.2,6);tt.translate(0,3.1,0);const Y=new nt(.95,.24,.45);Y.translate(0,6.25,.45);const ot=new vt(.1,.13,4.8,6);ot.translate(0,2.4,0);const Z=new nt(.45,1.05,.35);Z.translate(0,4.65,.2);const D=new vt(.16,.22,8.2,7);D.translate(0,4.1,0),s.push(tt,Y,ot,Z,D);const rt=new on(tt,H,60),dt=new on(Y,W,60),ft=new on(ot,H,16),Lt=new on(Z,j,16),st=new on(D,K,24);[rt,dt,ft,Lt,st].forEach(M=>{M.castShadow=!1,M.receiveShadow=!0,M.frustumCulled=!1,n.add(M)});function Mt(){for(let M=0;M<O.length;M++){const z=O[M];z.y=t.getHeight(z.x,z.z)+(Bs(z.x,z.z)?ls:0),p.position.set(z.x,z.y,z.z),p.rotation.set(z.tiltX,z.yaw,z.tiltZ),p.scale.set(1,1,1),p.updateMatrix(),z.kind==="lamp"?(rt.setMatrixAt(z.slot,p.matrix),dt.setMatrixAt(z.slot,p.matrix)):z.kind==="signal"?(ft.setMatrixAt(z.slot,p.matrix),Lt.setMatrixAt(z.slot,p.matrix)):z.kind==="pole"&&st.setMatrixAt(z.slot,p.matrix)}rt.instanceMatrix.needsUpdate=!0,dt.instanceMatrix.needsUpdate=!0,ft.instanceMatrix.needsUpdate=!0,Lt.instanceMatrix.needsUpdate=!0,st.instanceMatrix.needsUpdate=!0}function I(M){W.emissiveIntensity=M?0:1.4,j.emissiveIntensity=M?0:1.2,W.color.setHex(M?3882304:16772024),j.color.setHex(M?2237736:3399014),T.emissiveIntensity=M?0:.82,b.emissiveIntensity=M?0:.72,T.color.setHex(M?2106926:16777215),b.color.setHex(M?1909547:16777215);for(let z=0;z<O.length;z++)O[z].lit=!M&&!O[z].snapped}Mt();const Rt=P1.map((M,z)=>({id:`civ_${z}`,...M,y:t.getHeight(M.x,M.z)+(Bs(M.x,M.z)?ls+.02:.05)})),gt=C1(r,e,Rt),Ft=Array.isArray(gt?.vehicles)?gt.vehicles:Array.isArray(gt?.civVehicles)?gt.civVehicles:Rt.map(M=>({...M,vx:0,vy:0,vz:0,rx:0,ry:M.yaw,rz:0,avx:0,avy:0,avz:0,sx:1,sy:1,sz:1,hp:1,crushed:!1,charred:!1,glassBroken:!1,burning:!1,cookedOff:!1,settled:!0,active:!1}));function at(){gt&&typeof gt.setAllFromRecords=="function"?gt.setAllFromRecords(Ft):gt&&typeof gt.updateInstances=="function"?gt.updateInstances():gt&&typeof gt.update=="function"&&gt.update(0)}function mt(){for(let M=0;M<O.length;M++){const z=O[M];z.tiltX=0,z.tiltZ=0,z.snapped=!1,z.lit=z.kind!=="pole",z.y=t.getHeight(z.x,z.z)+(Bs(z.x,z.z)?ls:0)}I(!1),Mt(),X(!0),gt&&typeof gt.reset=="function"?gt.reset():Ft.forEach((M,z)=>{const $=Rt[z];$&&(M.x=$.x,M.y=t.getHeight($.x,$.z)+(Bs($.x,$.z)?ls+.02:.05),M.z=$.z,M.vx=M.vy=M.vz=M.rx=M.rz=M.avx=M.avy=M.avz=0,M.ry=$.yaw,M.sx=M.sy=M.sz=1,M.hp=1,M.crushed=M.charred=M.glassBroken=M.burning=M.cookedOff=M.active=!1,M.settled=!0)}),at()}function bt(){X(!1)}function R(){s.forEach(M=>M.dispose()),i.forEach(M=>M.dispose()),a.forEach(M=>M.dispose()),gt&&typeof gt.dispose=="function"&&gt.dispose(),n.parent&&n.parent.remove(n)}return{group:n,streetProps:O,updateStreetPropInstances:Mt,setBlackout:I,civPool:gt,civVehicles:Ft,updateCivVehicleInstances:at,update:bt,reset:mt,dispose:R}}const W1=new Set(["intact","damaged","burning","turret_toss","destroyed"]),xh=new WeakMap;function X1(r){const t=r&&typeof r=="object"?r:K1;let e=xh.get(t);return e||(e=new Map,xh.set(t,e)),e}const K1={};function So(r,t,e){let n=r.get(t);return n||(n=e(),r.set(t,n)),n}function ar(r,t,e,n,s,i=0,a=0){const o=`${e}:${r.uuid}`;return So(t,o,()=>{const l=r.clone();return l.color&&l.color.multiplyScalar(n),typeof l.roughness=="number"&&(l.roughness=Math.max(l.roughness,s)),typeof l.metalness=="number"&&(l.metalness=Math.min(l.metalness,.45)),i!==0&&l.emissive?(l.emissive.setHex(i),l.emissiveIntensity=a):l.emissive&&l.emissiveIntensity>0&&n<.5&&(l.emissiveIntensity*=.2),l.needsUpdate=!0,l})}function io(r,t,e){const n=`burnt:${e}`;return So(t,n,()=>{const i=(r&&typeof r.getMaterial=="function"?r.getMaterial("rust_burnt",{}):new qt({color:3810329,roughness:.92,metalness:.3})).clone();return e==="burning"?(i.color&&i.color.setHex(7228220),i.roughness=.88,i.metalness=.32,i.emissive&&(i.emissive.setHex(3346688),i.emissiveIntensity=.38)):e==="turret_toss"?(i.color&&i.color.setHex(4863276),i.roughness=.95,i.metalness=.22,i.emissive&&(i.emissive.setHex(1705984),i.emissiveIntensity=.14)):e==="destroyed"?(i.color&&i.color.setHex(4534825),i.roughness=.94,i.metalness=.26,i.emissive&&(i.emissive.setHex(0),i.emissiveIntensity=0)):(i.color&&i.color.setHex(2629918),i.roughness=.98,i.metalness=.08),i.needsUpdate=!0,i})}function q1(r){return So(r,"light:dead",()=>new qt({color:1447448,roughness:.85,metalness:.2,emissive:0,emissiveIntensity:0}))}function Y1(r,t,e){const n=`glass:${e}`;return So(t,n,()=>{const i=(r&&typeof r.getMaterial=="function"?r.getMaterial("glass",{}):new qt({color:2237992,transparent:!0,opacity:.65})).clone();return e==="damaged"?(i.color&&i.color.setHex(4475986),i.roughness=.65,i.metalness=.25,i.transparent=!0,i.opacity=.72):(i.color&&i.color.setHex(1446932),i.roughness=.92,i.metalness=.08,i.transparent=!0,i.opacity=.45,i.emissive&&(i.emissive.setHex(e==="burning"?2493696:0),i.emissiveIntensity=e==="burning"?.25:0)),i.needsUpdate=!0,i})}function Oi(r,t,e){if(!r)return;const n=W1.has(t)?t:"intact",s=r.isObject3D?r:r.group;if(!s||!s.traverse)return;const i=X1(e);s.traverse(a=>{if(!a.isMesh||!a.material||a.userData.ignoreDamageState)return;a.userData.origMaterial||(a.userData.origMaterial=a.material);const o=a.userData.origMaterial;if(n==="intact"){a.material=o;return}const l=a.userData.damageRole||"armor";if(l==="light"){n==="damaged"?a.material=ar(o,i,"light:damaged",.55,.5):a.material=q1(i);return}if(l==="glass"){a.material=Y1(e,i,n);return}if(l==="rubber"||l==="track"){if(n==="damaged")a.material=ar(o,i,`${l}:damaged`,.72,.9);else{const c=n==="burning"?1705984:0;a.material=ar(o,i,`${l}:${n}`,.36,.96,c,.25)}return}if(l==="canvas"){n==="damaged"?a.material=ar(o,i,"canvas:damaged",.65,.95):a.material=io(e,i,"soot");return}n==="damaged"?a.material=ar(o,i,"armor:damaged",.62,.78):n==="burning"?a.material=io(e,i,"burning"):n==="turret_toss"?a.material=io(e,i,"turret_toss"):a.material=io(e,i,"destroyed")}),r.damageState=n}function hn(r,t,e){return r.castShadow=e,r.receiveShadow=!0,r.userData.damageRole=t,r}function yh(r,t){const e=[],n=t*.34,s=t*.32;for(const a of[-1,1]){const o=a*(s*.5+n*.5),l=new vt(r*.84,r*.84,n,14);l.rotateZ(Math.PI/2),l.translate(o,0,0),F(l,1.8),e.push(l);const c=new vt(r*.58,r*.72,n*.25,12);c.rotateZ(Math.PI/2),c.translate(o+a*(n*.48),0,0),F(c,2),e.push(c)}const i=new vt(r*.24,r*.28,t*1.04,10);return i.rotateZ(Math.PI/2),F(i,2.4),e.push(i),Gt(e)}function Mh(r,t){const e=[],n=t*.35,s=t*.3;for(const i of[-1,1]){const a=i*(s*.5+n*.5),o=new vt(r,r,n,16);o.rotateZ(Math.PI/2),o.translate(a,0,0),F(o,2),e.push(o)}return Gt(e)}function Z1(r,t){const e=[],n=new vt(r*.82,r*.82,t*.85,14);n.rotateZ(Math.PI/2),F(n,2),e.push(n);const s=11;for(const a of[-1,1]){const o=new vt(r*.92,r*.92,t*.14,14);o.rotateZ(Math.PI/2),o.translate(a*t*.42,0,0),F(o,2),e.push(o);for(let l=0;l<s;l++){const c=l/s*Math.PI*2,h=new nt(t*.12,r*.16,r*.28);h.rotateX(-c),h.translate(a*t*.42,Math.sin(c)*r*.94,Math.cos(c)*r*.94),F(h,2.5),e.push(h)}}const i=new vt(r*.36,r*.4,t*1.15,10);return i.rotateZ(Math.PI/2),F(i,2.2),e.push(i),Gt(e)}function bh(r,t={}){const e=t.colorVariant==="od"?"od":"tan",n=t.castShadow!==!1,s=e==="od"?"armor_od":"armor_tan",i=r.getMaterial(s,{roughness:.72,metalness:.24}),a=r.getMaterial(s,{roughness:.78,metalness:.28,color:e==="od"?4542268:10718829}),o=r.getMaterial("steel_dark",{roughness:.46,metalness:.78}),l=r.getMaterial("rubber",{roughness:.92,metalness:.05}),c=r.getMaterial("glass",{roughness:.14,metalness:.85,color:1714222}),h=r.getMaterial("canvas_tarp",{roughness:.9,metalness:.04}),d=new qt({color:16774614,emissive:16768926,emissiveIntensity:1.5,roughness:.2,metalness:.1}),u=new qt({color:7802382,emissive:14489624,emissiveIntensity:1.3,roughness:.3,metalness:.1}),f=new qt({color:328965,roughness:1,metalness:0}),m=new ce;m.name="Abrams_M1A2";const _=new ce;_.name="Abrams_Hull",m.add(_);const p=1.41,g=.62,x=6.55,y=.96,v=.33,T=[],b=new tn;b.moveTo(-3.82,.56),b.lineTo(-3.55,.46),b.lineTo(2.92,.46),b.lineTo(3.86,1.08),b.lineTo(3.96,1.18),b.lineTo(1.75,1.54),b.lineTo(-1.35,1.56),b.lineTo(-1.72,1.66),b.lineTo(-3.76,1.64),b.lineTo(-3.92,1.24),b.closePath();const E=new je(b,{depth:2.24,bevelEnabled:!0,bevelThickness:.04,bevelSize:.03,bevelSegments:2});E.translate(0,0,-1.12),E.rotateY(-Math.PI/2),F(E,.45),T.push(E);for(const Wt of[-1,1]){const At=new tn;At.moveTo(-3.88,1.04),At.lineTo(3.72,1.04),At.lineTo(3.96,1.18),At.lineTo(1.75,1.54),At.lineTo(-1.35,1.56),At.lineTo(-1.72,1.66),At.lineTo(-3.86,1.64),At.lineTo(-3.94,1.24),At.closePath();const ie=new je(At,{depth:.72,bevelEnabled:!0,bevelThickness:.025,bevelSize:.02,bevelSegments:1});ie.translate(0,0,-.36),ie.rotateY(-Math.PI/2),ie.translate(Wt*1.44,0,0),F(ie,.45),T.push(ie);const Oe=7,Je=-3.38,et=(3.55-Je)/Oe;for(let Xt=0;Xt<Oe;Xt++){const Qt=Je+(Xt+.5)*et,jt=Xt===Oe-1,re=jt?.62:.72,le=jt?.9:.85,ee=Xt>=4?.11:.085,pe=new nt(ee,re,et-.035);pe.translate(Wt*1.8,le,Qt),F(pe,.65),T.push(pe)}const ct=new tn;ct.moveTo(0,0),ct.lineTo(.46,.02),ct.lineTo(.56,-.38),ct.lineTo(.44,-.44),ct.lineTo(0,-.1),ct.closePath();const ht=new je(ct,{depth:.68,bevelEnabled:!1});ht.translate(0,0,-.34),ht.rotateY(-Math.PI/2),ht.translate(Wt*1.46,1.18,3.52),F(ht,.8),T.push(ht);const Q=new nt(.32,.18,.28);Q.translate(Wt*1.44,1.38,3.38),F(Q,1.2),T.push(Q);const It=new nt(.28,.16,.14);It.translate(Wt*1.48,1.4,-3.92),F(It,1.2),T.push(It)}const A=new vt(.36,.4,.09,14);A.rotateX(-.14),A.translate(0,1.54,2.22),F(A,1),T.push(A);for(const Wt of[-.62,.62]){const At=new nt(.86,.04,1.12);At.translate(Wt,1.67,-2.5),F(At,.7),T.push(At)}for(const Wt of[-1,1]){const At=new nt(.22,.14,.24);At.translate(Wt*.72,1.02,3.84),F(At,1.2),T.push(At);const ie=new nt(.22,.14,.22);ie.translate(Wt*.78,1.18,-3.92),F(ie,1.2),T.push(ie)}const S=hn(new pt(Gt(T),i),"armor",n);_.add(S);const w=[];for(let Wt=0;Wt<6;Wt++){const At=new nt(1.74,.04,.09);At.rotateX(.38),At.translate(0,1.24+Wt*.068,-3.93+Wt*.015),F(At,1.4),w.push(At)}for(let Wt=0;Wt<10;Wt++){const At=new nt(2.14,.03,.06);At.translate(0,1.68,-3.65+Wt*.1),F(At,1.5),w.push(At)}for(const Wt of[-1,1]){const At=new Hn(.1,.032,6,12);At.rotateY(Math.PI/2),At.translate(Wt*.72,1,3.97),F(At,2),w.push(At);const ie=new Hn(.09,.028,6,12);ie.rotateY(Math.PI/2),ie.translate(Wt*.78,1.15,-4.04),F(ie,2),w.push(ie);for(let Oe=0;Oe<7;Oe++){const Je=new nt(.05,.06,.18);Je.translate(Wt*1.84,1.18,-2.9+Oe*.99),F(Je,2),w.push(Je)}}for(const Wt of[-1,1]){const At=new vt(.026,.026,2.6,6);At.rotateX(Math.PI/2),At.translate(Wt*1.24,1.67,-2.15),F(At,2),w.push(At)}for(const Wt of[-.22,0,.22]){const At=new nt(.12,.07,.1);At.translate(Wt,1.59,2.4),F(At,2.2),w.push(At)}const C=[],U=[],N=.32,L=.068+N,X=[-2.26,-1.5,-.74,.02,.78,1.54,2.3];for(const Wt of[-1,1]){const At=Wt*p;for(let Q=0;Q<X.length;Q++){const It=X[Q],Xt=yh(N,g*.92);Xt.translate(At,L,It),C.push(Xt);const Qt=Mh(N,g*.92);Qt.translate(At,L,It),U.push(Qt);const jt=new nt(.16,.12,.36);jt.rotateX(.32),jt.translate(Wt*(p-.32),L+.08,It+.12),F(jt,1.8),w.push(jt)}const ie=y-v-.04,Oe=x*.5-v-.03,Je=yh(v*.92,g*.88);Je.translate(At,ie,Oe),C.push(Je);const P=Mh(v*.94,g*.88);P.translate(At,ie,Oe),U.push(P);const et=-2.915,ct=Z1(v*.98,g*.96);ct.translate(At,ie,et),w.push(ct);for(const Q of[-1.25,.55]){const It=new vt(.11,.11,g*.65,10);It.rotateZ(Math.PI/2),It.translate(At,.78,Q),F(It,2),U.push(It)}const ht=Fl(x,y,v,82,o,g);ht.position.x=At,ht.castShadow=n,_.add(ht)}_.add(hn(new pt(Gt(w),o),"metal",n)),_.add(hn(new pt(Gt(C),a),"armor",n)),_.add(hn(new pt(Gt(U),l),"rubber",n));const O=[];for(const Wt of[-1,1]){const At=new nt(.18,.09,.04);At.translate(Wt*1.44,1.38,3.53),O.push(At)}_.add(hn(new pt(Gt(O),d),"light",!1));const q=[];for(const Wt of[-1,1]){const At=new nt(.18,.08,.04);At.translate(Wt*1.48,1.4,-4),q.push(At)}_.add(hn(new pt(Gt(q),u),"light",!1));const k=[];for(const Wt of[-.22,0,.22]){const At=new nt(.09,.04,.02);At.translate(Wt,1.59,2.455),k.push(At)}_.add(hn(new pt(Gt(k),c),"glass",!1));const H=new ce;H.name="Abrams_Turret",H.position.set(0,1.56,.18),m.add(H);const K=[],W=[],j=[],tt=[],Y=new tn;Y.moveTo(-1.05,1.52),Y.lineTo(1.05,1.52),Y.lineTo(1.66,.48),Y.lineTo(1.62,-1.05),Y.lineTo(1.48,-2.52),Y.lineTo(-1.48,-2.52),Y.lineTo(-1.62,-1.05),Y.lineTo(-1.66,.48),Y.closePath();const ot=new je(Y,{depth:.62,bevelEnabled:!0,bevelThickness:.08,bevelSize:.06,bevelSegments:2});ot.rotateX(Math.PI/2),ot.translate(0,.68,0),F(ot,.45),K.push(ot);const Z=new tn;Z.moveTo(-.92,1.26),Z.lineTo(.92,1.26),Z.lineTo(1.4,.36),Z.lineTo(1.38,-1),Z.lineTo(1.3,-2.38),Z.lineTo(-1.3,-2.38),Z.lineTo(-1.38,-1),Z.lineTo(-1.4,.36),Z.closePath();const D=new je(Z,{depth:.14,bevelEnabled:!0,bevelThickness:.04,bevelSize:.05,bevelSegments:1});D.rotateX(Math.PI/2),D.translate(0,.84,0),F(D,.45),K.push(D);for(const Wt of[-1,1]){const At=new nt(1.18,.68,.72);At.rotateX(-.34),At.rotateY(Wt*-.58),At.translate(Wt*1.06,.42,.96),F(At,.55),K.push(At);const ie=new nt(.18,.62,2.02);ie.rotateZ(Wt*-.14),ie.translate(Wt*1.66,.38,-.82),F(ie,.55),K.push(ie)}for(const Wt of[-.76,0,.76]){const At=new nt(.66,.06,.94);At.translate(Wt,.87,-1.86),F(At,.8),W.push(At)}const rt=new vt(1.18,1.24,.14,18);rt.translate(0,.06,0),F(rt,.8),W.push(rt);const dt=-2.52,ft=-3.14,Lt=2.66,st=.28,Mt=.74;for(const Wt of[st,Mt]){const At=new vt(.025,.025,Lt,6);At.rotateZ(Math.PI/2),At.translate(0,Wt,ft),F(At,2),j.push(At);for(const ie of[-1,1]){const Oe=new vt(.025,.025,dt-ft,6);Oe.rotateX(Math.PI/2),Oe.translate(ie*(Lt*.5),Wt,(dt+ft)*.5),F(Oe,2),j.push(Oe)}}for(const Wt of[-1.33,-.66,0,.66,1.33]){const At=new vt(.022,.022,Mt-st,6);At.translate(Wt,(st+Mt)*.5,ft),F(At,2),j.push(At);const ie=new vt(.02,.02,dt-ft,6);ie.rotateX(Math.PI/2),ie.translate(Wt,st,(dt+ft)*.5),F(ie,2),j.push(ie)}const I=[],Rt=new nt(.72,.34,.44);Rt.translate(-.78,.47,-2.84),F(Rt,1.1),I.push(Rt);const gt=new vt(.18,.19,.68,10);gt.rotateZ(Math.PI/2),gt.translate(.06,.47,-2.82),F(gt,1.1),I.push(gt);const Ft=new nt(.62,.32,.42);Ft.translate(.84,.46,-2.84),F(Ft,1.1),I.push(Ft);for(const Wt of[-1,1]){const At=new nt(.24,.44,1.64);At.translate(Wt*1.72,.48,-1.62),F(At,.8),W.push(At)}for(const Wt of[-1,1]){const At=new nt(.26,.26,.16);At.rotateY(Wt*-.42),At.translate(Wt*1.48,.64,.72),F(At,1.6),j.push(At);for(let ie=0;ie<2;ie++)for(let Oe=0;Oe<4;Oe++){const Je=new vt(.036,.036,.28,8);Je.rotateX(Math.PI/2-.38-ie*.18),Je.rotateY(Wt*(-.32-Oe*.1)),Je.translate(Wt*(1.4+Oe*.07),.66+ie*.095,.84+Oe*.015),F(Je,2.2),j.push(Je)}}const at=new nt(.54,.34,.56);at.translate(-.74,1,.62),F(at,1),K.push(at);const mt=new nt(.38,.18,.04);mt.translate(-.74,1.02,.9),tt.push(mt);const bt=new vt(.24,.28,.24,12);bt.translate(.76,.96,.42),F(bt,1.2),K.push(bt);const R=new vt(.21,.21,.22,12);R.translate(.76,1.18,.42),F(R,1.2),W.push(R);const M=new nt(.22,.13,.05);M.translate(.76,1.18,.62),tt.push(M);const z=new vt(.34,.36,.1,12);z.translate(.68,.89,-.44),F(z,1),W.push(z);const $=new vt(.38,.42,.18,12);$.translate(-.66,.93,-.52),F($,1),K.push($);const ut=new vt(.32,.34,.06,12);ut.translate(-.66,1.04,-.52),F(ut,1),W.push(ut);for(let Wt=0;Wt<6;Wt++){const At=Wt/6*Math.PI*2,ie=new nt(.11,.06,.06);ie.rotateY(-At),ie.translate(-.66+Math.sin(At)*.34,.98,-.52+Math.cos(At)*.34),tt.push(ie)}const B=-.66,_t=1.06,wt=-.22,Pt=new vt(.035,.045,.28,8);Pt.translate(B,_t+.14,wt),F(Pt,2.5),j.push(Pt);const $t=new nt(.11,.13,.56);$t.translate(B,_t+.31,wt+.06),F($t,2.4),j.push($t);const Tt=new nt(.14,.16,.24);Tt.translate(B-.13,_t+.28,wt+.12),F(Tt,2),W.push(Tt);const Ut=new vt(.036,.038,.38,8);Ut.rotateX(Math.PI/2),Ut.translate(B,_t+.32,wt+.5),F(Ut,2.6),j.push(Ut);const Ht=new vt(.017,.02,.68,8);Ht.rotateX(Math.PI/2),Ht.translate(B,_t+.32,wt+.94),F(Ht,2.8),j.push(Ht);const St=[];for(const Wt of[-1,1]){const At=new vt(.04,.05,.18,8);At.translate(Wt*1.18,.92,-2.02),F(At,2.4),St.push(At);const ie=new vt(.008,.018,2.15,6);ie.rotateX(-.18),ie.translate(Wt*1.18,2.02,-2.21),F(ie,2),St.push(ie)}H.add(hn(new pt(Gt(K),i),"armor",n)),H.add(hn(new pt(Gt(W),a),"armor",n)),H.add(hn(new pt(Gt(j),o),"metal",n)),H.add(hn(new pt(Gt(tt),c),"glass",!1)),H.add(hn(new pt(Gt(I),h),"canvas",n));const J=hn(new pt(Gt(St),o),"metal",!1);J.name="Abrams_WhipAntennas",J.userData.isAntenna=!0,H.add(J);const Dt=new ce;Dt.name="Abrams_Gun120mm",Dt.position.set(0,.44,1.38),H.add(Dt);const Bt=[],Zt=[],V=new nt(.92,.56,.44);V.translate(0,0,.06),F(V,.9),Bt.push(V);const Et=new vt(.19,.22,.36,12);Et.rotateX(Math.PI/2),Et.translate(0,0,.32),F(Et,1.5),Bt.push(Et);const lt=new vt(.025,.025,.24,6);lt.rotateX(Math.PI/2),lt.translate(-.28,-.02,.3),F(lt,2.5),Zt.push(lt);const yt=new vt(.105,.118,1.65,14);yt.rotateX(Math.PI/2),yt.translate(0,0,1.25),F(yt,1.2),Zt.push(yt);const zt=new vt(.155,.155,1.06,16);zt.rotateX(Math.PI/2),zt.translate(0,-.022,2.38),F(zt,1.2),Zt.push(zt);const kt=new vt(.1,.155,.16,16);kt.rotateX(Math.PI/2),kt.translate(0,-.012,2.98),F(kt,1.2),Zt.push(kt);const te=new vt(.155,.105,.16,16);te.rotateX(Math.PI/2),te.translate(0,-.012,1.78),F(te,1.2),Zt.push(te);const fe=new vt(.088,.098,1.24,14);fe.rotateX(Math.PI/2),fe.translate(0,0,3.64),F(fe,1.2),Zt.push(fe);for(const Wt of[.85,1.62,3.16,3.7,4.18]){const At=new vt(Wt<1.8?.12:.102,Wt<1.8?.12:.102,.05,14);At.rotateX(Math.PI/2),At.translate(0,0,Wt),F(At,2),Zt.push(At)}const ve=4.34,Nt=new vt(.098,.094,.18,14);Nt.rotateX(Math.PI/2),Nt.translate(0,0,ve-.09),F(Nt,2),Zt.push(Nt);const Kt=new nt(.032,.14,.042);Kt.translate(0,.13,ve-.12),F(Kt,3),Zt.push(Kt);const ae=new vt(.025,.025,.05,8);ae.rotateX(Math.PI/2),ae.translate(0,.21,ve-.12),F(ae,3),Zt.push(ae),Dt.add(hn(new pt(Gt(Bt),i),"armor",n)),Dt.add(hn(new pt(Gt(Zt),a),"armor",n));const Me=new pt(new js(.062,12),f);Me.position.set(0,0,ve+.004),Me.userData.ignoreDamageState=!0,Dt.add(Me);const ue=new Pe;ue.name="Abrams_MuzzleAnchor",ue.position.set(0,0,ve+.04),Dt.add(ue);const ye=m.position.clone(),Ue=H.position.clone(),We=H.rotation.clone(),Xe=Dt.rotation.clone(),yn=new G,Mn=new G,In={group:m,hullGroup:_,turretGroup:H,gunGroup:Dt,muzzleAnchor:ue,basePosition:ye,damageState:"intact",isPlayerTurret:!!t.isPlayerTurret,setAim(Wt,At){H.rotation.y=Wt;const ie=Math.max(-.18,Math.min(.4,At));Dt.rotation.x=-ie},getMuzzleWorld(){return m.updateMatrixWorld(!0),ue.getWorldPosition(yn),ue.getWorldDirection(Mn),{pos:yn.clone(),dir:Mn.normalize().clone()}},setDamageState(Wt){Oi(In,Wt,r)},getRaycastTargets(){const Wt=[];return m.traverse(At=>{At.isMesh&&!At.userData.ignoreDamageState&&Wt.push(At)}),Wt},reset(){m.position.copy(ye),m.rotation.set(0,0,0),H.position.copy(Ue),H.rotation.copy(We),H.visible=!0,Dt.rotation.copy(Xe),In.setDamageState("intact")}};return In}function xn(r,t,e){return r.castShadow=e,r.receiveShadow=!0,r.userData.damageRole=t,r}function wh(r,t){const e=[],n=new vt(r*.87,r*.87,t*.82,16);n.rotateZ(Math.PI/2),F(n,1.8),e.push(n);for(const i of[-1,1])for(let a=0;a<6;a++){const o=a/6*Math.PI*2,l=new nt(t*.14,.045,r*.62);l.rotateX(-o),l.translate(i*t*.41,Math.sin(o)*r*.42,Math.cos(o)*r*.42),F(l,2.5),e.push(l)}const s=new vt(r*.25,r*.3,t*1.12,10);return s.rotateZ(Math.PI/2),F(s,2.2),e.push(s),Gt(e)}function Sh(r,t){const e=new vt(r,r,t*.86,18);return e.rotateZ(Math.PI/2),F(e,2),e}function $1(r,t){const e=[],n=new vt(r*.8,r*.8,t*.85,14);n.rotateZ(Math.PI/2),F(n,2),e.push(n);const s=12;for(const a of[-1,1]){const o=new vt(r*.9,r*.9,t*.12,14);o.rotateZ(Math.PI/2),o.translate(a*t*.42,0,0),F(o,2),e.push(o);for(let l=0;l<s;l++){const c=l/s*Math.PI*2,h=new nt(t*.11,r*.14,r*.24);h.rotateX(-c),h.translate(a*t*.42,Math.sin(c)*r*.92,Math.cos(c)*r*.92),F(h,2.5),e.push(h)}}const i=new vt(r*.34,r*.38,t*1.15,10);return i.rotateZ(Math.PI/2),F(i,2.2),e.push(i),Gt(e)}function Th(r,t={}){const e=t.colorVariant==="tan"?"tan":"od",n=t.castShadow!==!1,s=e==="tan"?"armor_tan":"armor_od",i=r.getMaterial(s,{roughness:.72,metalness:.26}),a=r.getMaterial(s,{roughness:.76,metalness:.3,color:e==="tan"?10060900:3884340}),o=r.getMaterial(s,{roughness:.68,metalness:.32,color:e==="tan"?11574137:4937536}),l=r.getMaterial("steel_dark",{roughness:.48,metalness:.78}),c=r.getMaterial("rubber",{roughness:.94,metalness:.04}),h=r.getMaterial("glass",{roughness:.14,metalness:.85,color:1451050}),d=r.getMaterial("tree_bark",{roughness:.92,metalness:.02}),u=new qt({color:16774096,emissive:16766860,emissiveIntensity:1.4,roughness:.2,metalness:.1}),f=new qt({color:2231312,emissive:3802638,emissiveIntensity:.5,roughness:.15,metalness:.75}),m=new qt({color:328965,roughness:1,metalness:0}),_=new ce;_.name="T72B3";const p=new ce;p.name="T72_Hull",_.add(p);const g=1.38,x=.58,y=5.95,v=.92,T=.31,b=[],E=[],A=[],S=new tn;S.moveTo(-3.4,.56),S.lineTo(-3.16,.44),S.lineTo(2.42,.44),S.lineTo(3.46,.98),S.lineTo(1.52,1.38),S.lineTo(-1.38,1.38),S.lineTo(-1.6,1.46),S.lineTo(-3.36,1.44),S.lineTo(-3.48,.98),S.closePath();const w=new je(S,{depth:2.18,bevelEnabled:!0,bevelThickness:.035,bevelSize:.025,bevelSegments:2});w.translate(0,0,-1.09),w.rotateY(-Math.PI/2),F(w,.48),b.push(w);for(const Nt of[-1,1]){const Kt=new nt(.68,.07,6.72);Kt.translate(Nt*1.38,1.02,-.02),F(Kt,.5),b.push(Kt);const ae=new nt(.68,.34,.06);ae.rotateX(-.55),ae.translate(Nt*1.38,.89,3.38),F(ae,.8);for(let Ue=0;Ue<5;Ue++){const We=-2.55+Ue*1.25,Xe=new nt(.04,.52,1.18);Xe.translate(Nt*1.72,.74,We),F(Xe,.8)}for(let Ue=0;Ue<3;Ue++){const We=.25+Ue*1.04,Xe=new nt(.11,.46,.94);Xe.translate(Nt*1.78,.8,We),F(Xe,1.2),E.push(Xe)}const Me=new nt(.42,.24,1.48);if(Me.translate(Nt*1.36,1.18,-.45),F(Me,.9),b.push(Me),Nt===1){const Ue=new nt(.24,.22,.86);Ue.translate(1.52,1.18,-1.96),F(Ue,1.2),A.push(Ue);for(let We=0;We<5;We++){const Xe=new nt(.06,.16,.04);Xe.translate(1.66,1.18,-2.28+We*.16),F(Xe,2),A.push(Xe)}}const ue=new Hn(.09,.028,6,10);ue.rotateY(Math.PI/2),ue.translate(Nt*.72,.96,3.52),F(ue,2),A.push(ue);const ye=new nt(.22,.16,.2);ye.translate(Nt*1.18,1.16,2.86),F(ye,1.6),A.push(ye)}const C=Math.atan2(1.38-.98,3.46-1.52);for(let Nt=0;Nt<3;Nt++){const Kt=.18+Nt*.3,ae=3.46-Kt*(3.46-1.52),Me=.98+Kt*(1.38-.98)+.06;for(let ue=-2;ue<=2;ue++){if(Nt===2&&ue===0)continue;const ye=new nt(.38,.095,.42);ye.rotateX(-C),ye.translate(ue*.41,Me,ae),F(ye,1.4),E.push(ye)}}for(const Nt of[-1,1]){const Kt=new nt(1.12,.09,.05);Kt.rotateY(Nt*.28),Kt.translate(Nt*.5,1.14,2.98),F(Kt,1.6),A.push(Kt)}const U=new vt(.28,.3,.07,12);U.translate(0,1.4,1.62),F(U,1.2),b.push(U);for(let Nt=0;Nt<8;Nt++){const Kt=new nt(1.88,.035,.07);Kt.translate(0,1.47,-2.18-Nt*.12),F(Kt,1.5),A.push(Kt)}for(const Nt of[-1,1]){const Kt=Nt*.58,ae=new vt(.28,.28,.88,16);ae.rotateZ(Math.PI/2),ae.translate(Kt,1.38,-3.56),F(ae,1.1),b.push(ae);for(const Me of[-.26,0,.26]){const ue=new Hn(.285,.016,6,16);ue.rotateY(Math.PI/2),ue.translate(Kt+Me,1.38,-3.56),F(ue,2),A.push(ue)}for(const Me of[-.3,.3]){const ue=new nt(.05,.44,.52);ue.translate(Kt+Me,1.28,-3.44),F(ue,2),A.push(ue)}}const N=new vt(.11,.11,2.15,12);N.rotateZ(Math.PI/2),N.translate(0,1.56,-3.14),F(N,1.2),A.push(N);const L=new vt(.13,.14,2.86,10);L.rotateZ(Math.PI/2),L.translate(0,.94,-3.52),F(L,1),p.add(xn(new pt(L,d),"canvas",n));const X=[],O=[],q=.35,k=.068+q,H=[-2.02,-1.21,-.4,.41,1.22,2.03];for(const Nt of[-1,1]){const Kt=Nt*g;for(let yn=0;yn<H.length;yn++){const Mn=H[yn],In=wh(q,x*.92);In.translate(Kt,k,Mn),X.push(In);const Wt=Sh(q,x*.92);Wt.translate(Kt,k,Mn),O.push(Wt)}const ae=v-T-.04,Me=y*.5-T-.03,ue=wh(T*.88,x*.85);ue.translate(Kt,ae,Me),X.push(ue);const ye=Sh(T*.92,x*.85);ye.translate(Kt,ae,Me),O.push(ye);const Ue=-2.6350000000000002,We=$1(T*.96,x*.94);We.translate(Kt,ae,Ue),A.push(We);for(const yn of[-1.25,0,1.25]){const Mn=new vt(.1,.1,x*.65,10);Mn.rotateZ(Math.PI/2),Mn.translate(Kt,.77,yn),F(Mn,2),O.push(Mn)}const Xe=Fl(y,v,T,76,l,x);Xe.position.x=Kt,Xe.castShadow=n,p.add(Xe)}p.add(xn(new pt(Gt(b),i),"armor",n)),p.add(xn(new pt(Gt(E),o),"armor",n)),p.add(xn(new pt(Gt(A),l),"metal",n)),p.add(xn(new pt(Gt(X),a),"armor",n)),p.add(xn(new pt(Gt(O),c),"rubber",n));const K=[];for(const Nt of[-1,1]){const Kt=new vt(.065,.065,.04,10);Kt.rotateX(Math.PI/2),Kt.translate(Nt*1.18,1.16,2.97),K.push(Kt)}p.add(xn(new pt(Gt(K),u),"light",!1));const W=new ce;W.name="T72_Turret",W.position.set(0,1.4,.24),_.add(W);const j=[],tt=[],Y=[],ot=[],Z=[new xt(0,.78),new xt(.86,.78),new xt(1.16,.7),new xt(1.38,.48),new xt(1.48,.2),new xt(1.42,.02),new xt(0,0)],D=new bo(Z,22);D.scale(1.06,1,1.14),F(D,.48),j.push(D);for(const Nt of[-1,1]){const Kt=new nt(.82,.56,.74);Kt.rotateX(-.26),Kt.rotateY(Nt*-.52),Kt.translate(Nt*.78,.36,1.12),F(Kt,.65),j.push(Kt)}const rt=[-1.1,-.78,-.46,.46,.78,1.1];for(const Nt of rt){const ae=Math.sin(Nt)*1.56,Me=Math.cos(Nt)*1.56*1.06,ue=new nt(.46,.38,.24);ue.rotateX(-.34),ue.rotateY(Nt),ue.translate(ae,.42,Me),F(ue,1.2),tt.push(ue);const ye=new nt(.44,.22,.16);ye.rotateX(.32),ye.rotateY(Nt),ye.translate(ae*.99,.19,Me*.99),F(ye,1.2),tt.push(ye)}const dt=new nt(1.52,.42,.52);dt.translate(0,.42,-1.62),F(dt,.8),j.push(dt);for(const Nt of[-1,1]){const Kt=new nt(.28,.32,.98);Kt.rotateY(Nt*.22),Kt.translate(Nt*1.56,.38,-.58),F(Kt,.9),j.push(Kt)}const ft=new nt(.14,.12,.36);ft.translate(-.72,.44,1.52),F(ft,1.8),Y.push(ft);const Lt=new vt(.19,.18,.26,14);Lt.rotateX(Math.PI/2),Lt.translate(-.76,.54,1.68),F(Lt,1.5),j.push(Lt);const st=new vt(.2,.2,.12,14,1,!0);st.rotateX(Math.PI/2),st.translate(-.76,.54,1.84),F(st,1.8),Y.push(st);const Mt=new js(.16,14);Mt.translate(-.76,.54,1.815),W.add(xn(new pt(Mt,f),"glass",!1));const I=new nt(.36,.26,.4);I.translate(.58,.88,.56),F(I,1.2),j.push(I);const Rt=new nt(.24,.14,.04);Rt.translate(.58,.89,.77),ot.push(Rt);for(const Nt of[-1,1]){const Kt=new nt(.26,.16,.16);Kt.translate(Nt*1.46,.54,.58),F(Kt,1.6),Y.push(Kt);for(let ae=0;ae<4;ae++){const Me=new vt(.036,.036,.3,8);Me.rotateX(Math.PI/2-.36-ae%2*.16),Me.rotateY(Nt*(-.28-ae*.08)),Me.translate(Nt*(1.42+ae*.055),.58+ae%2*.075,.74),F(Me,2.2),Y.push(Me)}}const gt=new vt(.38,.42,.18,12);gt.translate(-.56,.85,-.34),F(gt,1.1),j.push(gt);const Ft=new vt(.31,.33,.06,12);Ft.translate(-.56,.96,-.34),F(Ft,1.1),tt.push(Ft);const at=-.56,mt=.98,bt=-.02,R=new vt(.03,.04,.24,8);R.translate(at,mt+.12,bt),F(R,2.5),Y.push(R);const M=new nt(.11,.13,.62);M.translate(at,mt+.28,bt+.1),F(M,2.4),Y.push(M);const z=new nt(.14,.16,.26);z.translate(at+.13,mt+.25,bt+.12),F(z,2),tt.push(z);const $=new vt(.018,.024,.96,8);$.rotateX(Math.PI/2),$.translate(at,mt+.29,bt+.82),F($,2.6),Y.push($);const ut=new vt(.3,.33,.09,12);ut.translate(.56,.81,-.36),F(ut,1.1),tt.push(ut);const B=new vt(.008,.016,2,6);B.rotateX(-.16),B.translate(.92,1.72,-1.24),F(B,2),Y.push(B),W.add(xn(new pt(Gt(j),i),"armor",n)),W.add(xn(new pt(Gt(tt),o),"armor",n)),W.add(xn(new pt(Gt(Y),l),"metal",n)),W.add(xn(new pt(Gt(ot),h),"glass",!1));const _t=new ce;_t.name="T72_Gun125mm",_t.position.set(0,.38,1.44),W.add(_t);const wt=[],Pt=[],$t=new nt(.68,.44,.36);$t.translate(0,0,.02),F($t,1),wt.push($t);const Tt=new vt(.17,.21,.3,12);Tt.rotateX(Math.PI/2),Tt.translate(0,0,.26),F(Tt,1.5),wt.push(Tt);const Ut=new vt(.1,.112,1.95,14);Ut.rotateX(Math.PI/2),Ut.translate(0,0,1.32),F(Ut,1.2),Pt.push(Ut);const Ht=new vt(.148,.148,.92,16);Ht.rotateX(Math.PI/2),Ht.translate(0,0,2.72),F(Ht,1.2),Pt.push(Ht);const St=new vt(.148,.1,.16,16);St.rotateX(Math.PI/2),St.translate(0,0,2.18),F(St,1.2),Pt.push(St);const J=new vt(.095,.148,.16,16);J.rotateX(Math.PI/2),J.translate(0,0,3.26),F(J,1.2),Pt.push(J);const Dt=new vt(.082,.092,1.68,14);Dt.rotateX(Math.PI/2),Dt.translate(0,0,4.16),F(Dt,1.2),Pt.push(Dt);for(const Nt of[.85,1.65,3.65,4.55]){const Kt=new vt(.112,.112,.045,14);Kt.rotateX(Math.PI/2),Kt.translate(0,0,Nt),F(Kt,2),Pt.push(Kt)}const Bt=5.05,Zt=new vt(.092,.088,.16,14);Zt.rotateX(Math.PI/2),Zt.translate(0,0,Bt-.08),F(Zt,2),Pt.push(Zt),_t.add(xn(new pt(Gt(wt),a),"armor",n)),_t.add(xn(new pt(Gt(Pt),a),"armor",n));const V=new pt(new js(.06,12),m);V.position.set(0,0,Bt+.004),V.userData.ignoreDamageState=!0,_t.add(V);const Et=new Pe;Et.name="T72_MuzzleAnchor",Et.position.set(0,0,Bt+.04),_t.add(Et);const lt=_.position.clone(),yt=W.position.clone(),zt=W.rotation.clone(),kt=_t.rotation.clone(),te=new G,fe=new G,ve={group:_,hullGroup:p,turretGroup:W,gunGroup:_t,muzzleAnchor:Et,basePosition:lt,damageState:"intact",turretDetached:!1,setAim(Nt,Kt){W.rotation.y=Nt;const ae=Math.max(-.12,Math.min(.3,Kt));_t.rotation.x=-ae},getMuzzleWorld(){return _.updateMatrixWorld(!0),Et.getWorldPosition(te),Et.getWorldDirection(fe),{pos:te.clone(),dir:fe.normalize().clone()}},detachTurret(Nt=null){return ve.turretDetached||(Nt&&Nt!==W.parent&&(W.updateMatrixWorld(!0),Nt.attach(W)),ve.turretDetached=!0),W},reattachTurret(){W.parent!==_&&_.add(W),W.position.copy(yt),W.rotation.copy(zt),W.visible=!0,ve.turretDetached=!1},setDamageState(Nt){Oi(ve,Nt,r)},getRaycastTargets(){const Nt=[];return _.traverse(Kt=>{Kt.isMesh&&!Kt.userData.ignoreDamageState&&Nt.push(Kt)}),Nt},reset(){_.position.copy(lt),_.rotation.set(0,0,0),ve.reattachTurret(),_t.rotation.copy(kt),ve.setDamageState("intact")}};return ve}function Tn(r,t,e){return r.castShadow=e,r.receiveShadow=!0,r.userData.damageRole=t,r}function Eh(r,t){const e=[],n=new vt(r*.84,r*.84,t*.84,14);n.rotateZ(Math.PI/2),F(n,2),e.push(n);const s=new vt(r*.3,r*.34,t*1.15,10);return s.rotateZ(Math.PI/2),F(s,2.4),e.push(s),Gt(e)}function Ah(r,t){const e=new vt(r,r,t*.86,16);return e.rotateZ(Math.PI/2),F(e,2),e}function j1(r,t){const e=[],n=new vt(r*.78,r*.78,t*.88,12);n.rotateZ(Math.PI/2),F(n,2),e.push(n);const s=10;for(const i of[-1,1]){const a=new vt(r*.88,r*.88,t*.14,12);a.rotateZ(Math.PI/2),a.translate(i*t*.42,0,0),F(a,2),e.push(a);for(let o=0;o<s;o++){const l=o/s*Math.PI*2,c=new nt(t*.12,r*.15,r*.25);c.rotateX(-l),c.translate(i*t*.42,Math.sin(l)*r*.92,Math.cos(l)*r*.92),F(c,2.5),e.push(c)}}return Gt(e)}function Ch(r,t={}){const e=t.colorVariant==="tan"?"tan":"od",n=t.castShadow!==!1,s=e==="tan"?"armor_tan":"armor_od",i=r.getMaterial(s,{roughness:.72,metalness:.25}),a=r.getMaterial(s,{roughness:.76,metalness:.28,color:e==="tan"?10060900:3884340}),o=r.getMaterial("steel_dark",{roughness:.46,metalness:.8}),l=r.getMaterial("rubber",{roughness:.94,metalness:.04}),c=r.getMaterial("glass",{roughness:.14,metalness:.85,color:1451050}),h=new qt({color:16774096,emissive:16766860,emissiveIntensity:1.4,roughness:.2,metalness:.1}),d=new qt({color:328965,roughness:1,metalness:0}),u=new ce;u.name="BMP2";const f=new ce;f.name="BMP2_Hull",u.add(f);const m=1.28,_=.34,p=5.65,g=.74,x=.25,y=[],v=[],T=[],b=[],E=new tn;E.moveTo(-3.26,.56),E.lineTo(-2.98,.4),E.lineTo(2.42,.4),E.lineTo(3.38,1.04),E.lineTo(1.12,1.42),E.lineTo(-3.04,1.44),E.lineTo(-3.36,1.32),E.lineTo(-3.36,.66),E.closePath();const A=new je(E,{depth:2.08,bevelEnabled:!0,bevelThickness:.03,bevelSize:.025,bevelSegments:2});A.translate(0,0,-1.04),A.rotateY(-Math.PI/2),F(A,.48),y.push(A);for(const St of[-1,1]){const J=new nt(.56,.24,6.24);J.translate(St*1.26,.96,-.02),F(J,.55),y.push(J);const Dt=new nt(.055,.34,5.56);Dt.translate(St*1.54,.72,-.04),F(Dt,.7),v.push(Dt);const Bt=new nt(.22,.46,5.05);Bt.rotateZ(St*.42),Bt.translate(St*1.16,1.22,-.62),F(Bt,.55),y.push(Bt);const Zt=new nt(.54,.14,.62);Zt.rotateX(.32),Zt.translate(St*1.26,.92,3.06),F(Zt,.8),v.push(Zt);const V=new nt(.18,.14,.22);V.translate(St*1.06,1.2,2.38),F(V,1.6),T.push(V);for(let lt=0;lt<3;lt++){const yt=-.88-lt*.82,zt=new vt(.06,.065,.08,8);zt.rotateZ(Math.PI/2),zt.translate(St*1.25,1.2,yt),F(zt,2.5),T.push(zt);const kt=new nt(.04,.05,.14);kt.translate(St*1.16,1.38,yt),b.push(kt)}const Et=new Hn(.075,.024,6,10);Et.rotateY(Math.PI/2),Et.translate(St*.68,.94,3.38),F(Et,2.2),T.push(Et)}const S=Math.atan2(1.42-1.04,3.38-1.12),w=new nt(2.38,.05,.56);w.rotateX(S+.06),w.translate(0,1.12,3.04),F(w,.7),v.push(w);for(let St=0;St<6;St++){const J=new nt(1.12,.035,.06);J.rotateX(S),J.translate(-.12,1.23+St*.025,2.48-St*.16),F(J,1.5),v.push(J)}const C=new nt(.68,.09,1.12);C.rotateX(S),C.translate(-.74,1.33,1.88),F(C,1.2),T.push(C);for(let St=0;St<6;St++){const J=new nt(.58,.04,.06);J.translate(-.74,1.38+St*.008,2.26-St*.16),F(J,1.8),T.push(J)}const U=new vt(.28,.3,.07,12);U.translate(.56,1.46,.92),F(U,1.2),v.push(U);for(const St of[.42,.56,.7]){const J=new nt(.09,.055,.08);J.translate(St,1.5,1.12),F(J,2.2),T.push(J);const Dt=new nt(.07,.03,.02);Dt.translate(St,1.5,1.165),b.push(Dt)}for(const St of[-1,1]){const J=St*.5,Dt=new nt(.88,.68,.11);Dt.translate(J,1,-3.38),F(Dt,.9),y.push(Dt);const Bt=new nt(.76,.56,.05);Bt.translate(J,1,-3.44),F(Bt,1.1),v.push(Bt);for(const Et of[-.22,.22]){const lt=new nt(.04,.52,.07);lt.translate(J+Et,1,-3.45),F(lt,1.8),T.push(lt)}for(const Et of[.8,1.2]){const lt=new vt(.025,.025,.1,6);lt.translate(St*.94,Et,-3.43),F(lt,2.5),T.push(lt)}const Zt=new nt(.14,.035,.06);Zt.translate(St*.18,.98,-3.48),F(Zt,2.5),T.push(Zt);const V=new nt(.14,.06,.03);V.translate(J,1.18,-3.465),b.push(V)}for(const St of[-1,1]){const J=new nt(.58,.06,.88);J.translate(St*.44,1.47,-2.42),F(J,1),v.push(J)}const N=[],L=[],X=.275,O=.068+X,q=[-1.96,-1.18,-.4,.38,1.16,1.94];for(const St of[-1,1]){const J=St*m;for(let yt=0;yt<q.length;yt++){const zt=q[yt],kt=Eh(X,_*.92);kt.translate(J,O,zt),N.push(kt);const te=Ah(X,_*.92);te.translate(J,O,zt),L.push(te)}const Dt=g-x-.035,Bt=p*.5-x-.025,Zt=j1(x*.96,_*.96);Zt.translate(J,Dt,Bt),T.push(Zt);const V=Eh(x*.88,_*.86);V.translate(J,Dt,-Bt),N.push(V);const Et=Ah(x*.92,_*.86);Et.translate(J,Dt,-Bt),L.push(Et);for(const yt of[-1.18,0,1.18]){const zt=new vt(.08,.08,_*.65,8);zt.rotateZ(Math.PI/2),zt.translate(J,.63,yt),F(zt,2),L.push(zt)}const lt=Fl(p,g,x,74,o,_);lt.position.x=J,lt.castShadow=n,f.add(lt)}f.add(Tn(new pt(Gt(y),i),"armor",n)),f.add(Tn(new pt(Gt(v),a),"armor",n)),f.add(Tn(new pt(Gt(T),o),"metal",n)),f.add(Tn(new pt(Gt(b),c),"glass",!1)),f.add(Tn(new pt(Gt(N),a),"armor",n)),f.add(Tn(new pt(Gt(L),l),"rubber",n));const k=[];for(const St of[-1,1]){const J=new vt(.055,.055,.04,10);J.rotateX(Math.PI/2),J.translate(St*1.06,1.2,2.5),k.push(J)}f.add(Tn(new pt(Gt(k),h),"light",!1));const H=new ce;H.name="BMP2_Turret",H.position.set(0,1.44,-.36),u.add(H);const K=[],W=[],j=[],tt=[],Y=[new xt(0,.56),new xt(.86,.56),new xt(1.06,.34),new xt(1.16,.04),new xt(0,0)],ot=new bo(Y,16);ot.scale(1.12,1,1.18),F(ot,.58),K.push(ot);const Z=new nt(1.52,.28,.44);Z.translate(0,.36,-1.16),F(Z,.9),W.push(Z);for(const St of[-1,1]){const J=new vt(.29,.31,.08,12);J.translate(St*.44,.58,-.18),F(J,1.2),W.push(J)}const D=new nt(.26,.22,.34);D.translate(.56,.64,.46),F(D,1.4),K.push(D);const rt=new nt(.18,.11,.03);rt.translate(.56,.64,.64),tt.push(rt);const dt=new vt(.09,.09,.16,10);dt.rotateX(Math.PI/2),dt.translate(-.56,.66,.44),F(dt,1.8),j.push(dt);const ft=new js(.075,10);ft.translate(-.56,.66,.525),tt.push(ft);const Lt=new vt(.04,.055,.32,8);Lt.translate(-.18,.72,-.05),F(Lt,2.2),j.push(Lt);const st=new nt(.22,.16,.24);st.translate(-.18,.9,-.05),F(st,1.8),j.push(st);const Mt=new vt(.082,.086,1.18,12);Mt.rotateX(Math.PI/2-.05),Mt.translate(-.18,.95,.18),F(Mt,1.4),W.push(Mt);for(const St of[-.36,.72]){const J=new vt(.096,.096,.06,12);J.rotateX(Math.PI/2-.05),J.translate(-.18,.95+(St>0?.025:-.025),.18+St),F(J,2),j.push(J)}for(const St of[-1,1]){const J=new nt(.18,.14,.14);J.translate(St*1.12,.38,-.46),F(J,1.8),j.push(J);for(let Dt=0;Dt<3;Dt++){const Bt=new vt(.032,.032,.24,8);Bt.rotateX(Math.PI/2-.38),Bt.rotateY(St*(-.3-Dt*.14)),Bt.translate(St*(1.16+Dt*.05),.44,-.32+Dt*.03),F(Bt,2.4),j.push(Bt)}}const I=new vt(.008,.015,1.85,6);I.rotateX(-.14),I.translate(.68,1.46,-1.1),F(I,2),j.push(I),H.add(Tn(new pt(Gt(K),i),"armor",n)),H.add(Tn(new pt(Gt(W),a),"armor",n)),H.add(Tn(new pt(Gt(j),o),"metal",n)),H.add(Tn(new pt(Gt(tt),c),"glass",!1));const Rt=new ce;Rt.name="BMP2_Gun30mm",Rt.position.set(0,.3,1.12),H.add(Rt);const gt=[],Ft=[],at=new nt(.56,.34,.32);at.translate(0,0,.04),F(at,1.2),gt.push(at);const mt=new nt(.16,.15,.62);mt.translate(0,0,.36),F(mt,1.8),Ft.push(mt);const bt=new vt(.018,.02,.42,6);bt.rotateX(Math.PI/2),bt.translate(-.19,0,.34),F(bt,2.8),Ft.push(bt);const R=new vt(.042,.056,.72,10);R.rotateX(Math.PI/2),R.translate(0,0,.96),F(R,1.8),Ft.push(R);const M=new vt(.026,.038,1.56,10);M.rotateX(Math.PI/2),M.translate(0,0,2.08),F(M,1.8),Ft.push(M);const z=2.98,$=new nt(.072,.092,.22);$.translate(0,0,z-.1),F($,2.8),Ft.push($);for(const St of[-.14,-.05]){const J=new nt(.088,.102,.026);J.translate(0,0,z+St),F(J,3),Ft.push(J)}Rt.add(Tn(new pt(Gt(gt),a),"armor",n)),Rt.add(Tn(new pt(Gt(Ft),o),"metal",n));const ut=new pt(new js(.02,10),d);ut.position.set(0,0,z+.012),ut.userData.ignoreDamageState=!0,Rt.add(ut);const B=new Pe;B.name="BMP2_MuzzleAnchor",B.position.set(0,0,z+.04),Rt.add(B);const _t=u.position.clone(),wt=H.position.clone(),Pt=H.rotation.clone(),$t=Rt.rotation.clone(),Tt=new G,Ut=new G,Ht={group:u,hullGroup:f,turretGroup:H,gunGroup:Rt,muzzleAnchor:B,basePosition:_t,damageState:"intact",setAim(St,J){H.rotation.y=St;const Dt=Math.max(-.1,Math.min(1.05,J));Rt.rotation.x=-Dt},getMuzzleWorld(){return u.updateMatrixWorld(!0),B.getWorldPosition(Tt),B.getWorldDirection(Ut),{pos:Tt.clone(),dir:Ut.normalize().clone()}},setDamageState(St){Oi(Ht,St,r)},getRaycastTargets(){const St=[];return u.traverse(J=>{J.isMesh&&!J.userData.ignoreDamageState&&St.push(J)}),St},reset(){u.position.copy(_t),u.rotation.set(0,0,0),H.position.copy(wt),H.rotation.copy(Pt),H.visible=!0,Rt.rotation.copy($t),Ht.setDamageState("intact")}};return Ht}function Kn(r,t,e){return r.castShadow=e,r.receiveShadow=!0,r.userData.damageRole=t,r}function J1(r,t){const e=[],n=new vt(r*.96,r*.96,t,20);n.rotateZ(Math.PI/2),F(n,1.8),e.push(n);const s=16;for(let i=0;i<s;i++){const a=i/s*Math.PI*2,o=new nt(t*.96,r*.15,r*.072);o.rotateX(-a),o.translate(0,Math.sin(a)*r*.96,Math.cos(a)*r*.96),F(o,2.2),e.push(o)}return Gt(e)}function Q1(r,t){const e=[],n=new vt(r*.56,r*.56,t*.94,14);n.rotateZ(Math.PI/2),F(n,2),e.push(n);const s=new vt(r*.24,r*.28,t*1.12,10);s.rotateZ(Math.PI/2),F(s,2.4),e.push(s);for(const i of[-1,1])for(let a=0;a<8;a++){const o=a/8*Math.PI*2,l=new vt(.024,.024,.06,6);l.rotateZ(Math.PI/2),l.translate(i*t*.46,Math.sin(o)*r*.36,Math.cos(o)*r*.36),F(l,3),e.push(l)}return Gt(e)}function tv(r,t={}){const e=t.colorVariant==="tan"?"tan":"od",n=t.castShadow!==!1,s=e==="tan"?"armor_tan":"armor_od",i=r.getMaterial(s,{roughness:.72,metalness:.22}),a=r.getMaterial(s,{roughness:.78,metalness:.26,color:e==="tan"?10258535:3884340}),o=r.getMaterial("steel_dark",{roughness:.48,metalness:.78}),l=r.getMaterial("rubber",{roughness:.94,metalness:.04}),c=r.getMaterial("glass",{roughness:.12,metalness:.85,color:1912630}),h=r.getMaterial("canvas_tarp",{roughness:.92,metalness:.02,color:e==="tan"?12365452:5594692}),d=new qt({color:16774096,emissive:16766860,emissiveIntensity:1.5,roughness:.2,metalness:.1}),u=new qt({color:7802382,emissive:14489624,emissiveIntensity:1.3,roughness:.3,metalness:.1}),f=new qt({color:16754208,emissive:16746496,emissiveIntensity:1.6,roughness:.2,metalness:.1}),m=new ce;m.name="MilTruck_6x6";const _=new ce;_.name="MilTruck_Hull",m.add(_);const p=[],g=[],x=[],y=[],v=[],T=[],b=[];for(const at of[-1,1]){const mt=new nt(.14,.26,6.72);mt.translate(at*.48,.78,-.02),F(mt,.6),x.push(mt)}for(const at of[-3.18,-1.78,-.25,1.35,3.16]){const mt=new nt(.98,.18,.14);mt.translate(0,.78,at),F(mt,.8),x.push(mt)}const E=new nt(2.44,.34,.26);E.translate(0,.84,3.48),F(E,.7),x.push(E);for(const at of[-.55,.55]){const mt=new nt(.06,.74,.06);mt.translate(at,1.36,3.42),F(mt,2),x.push(mt)}for(const at of[1.24,1.56]){const mt=new nt(1.18,.05,.05);mt.translate(0,at,3.42),F(mt,2),x.push(mt)}for(const at of[-1,1]){const mt=new Hn(.085,.026,6,10);mt.rotateY(Math.PI/2),mt.translate(at*.56,.84,3.63),F(mt,2.2),x.push(mt)}const A=new nt(.22,.2,.26);A.translate(0,.74,-3.48),F(A,1.6),x.push(A);const S=.52,w=.36,C=1.06,U=[2.36,-1.18,-2.38];for(const at of U){const mt=new vt(.075,.075,2.04,10);mt.rotateZ(Math.PI/2),mt.translate(0,S,at),F(mt,1.2),x.push(mt);const bt=new $n(.16,10,8);bt.translate(0,S,at),F(bt,1.8),x.push(bt);for(const R of[-1,1]){const M=new nt(.1,.14,.88);M.translate(R*.56,S+.14,at),F(M,1.4),x.push(M);const z=J1(S,w);z.translate(R*C,S,at),v.push(z);const $=Q1(S,w);$.translate(R*C,S,at),T.push($)}}for(const at of[-1,1]){const mt=new vt(.24,.24,1.18,14);mt.rotateX(Math.PI/2),mt.translate(at*.9,.8,.26),F(mt,1),x.push(mt);for(const bt of[-.15,.65]){const R=new Hn(.248,.018,6,14);R.translate(at*.9,.8,bt),F(R,2),x.push(R)}}const N=new vt(.055,.06,2.15,10);N.translate(-1.02,2.02,.44),F(N,1.6),x.push(N);const L=new vt(.052,.055,.28,10);L.rotateZ(.45),L.translate(-1.08,3.16,.44),F(L,1.6),x.push(L);const X=new tn;X.moveTo(1.78,.98),X.lineTo(3.38,.98),X.lineTo(3.32,1.72),X.lineTo(1.78,1.88),X.closePath();const O=new je(X,{depth:1.48,bevelEnabled:!0,bevelThickness:.03,bevelSize:.025,bevelSegments:2});O.translate(0,0,-.74),O.rotateY(-Math.PI/2),F(O,.55),p.push(O);for(let at=0;at<6;at++){const mt=new nt(1.18,.045,.06);mt.translate(0,1.16+at*.1,3.36),F(mt,1.6),x.push(mt)}for(const at of[-1,1])for(let mt=0;mt<5;mt++){const bt=new nt(.05,.04,.48);bt.translate(at*.77,1.38+mt*.075,2.45),F(bt,1.8),g.push(bt)}for(const at of[-1,1]){const mt=new nt(.56,.12,1.48);mt.translate(at*1,1.18,2.38),F(mt,.8),p.push(mt);const bt=new nt(.56,.28,.08);bt.rotateX(.32),bt.translate(at*1,1.06,3.12),F(bt,.9),p.push(bt);const R=new nt(.28,.06,.86);R.translate(at*1.12,.68,1.24),F(R,1.5),x.push(R);const M=new nt(.08,.34,.78);M.translate(at*1.02,.84,1.24),F(M,1.5),x.push(M)}const q=new nt(2.26,.96,1.38);q.translate(0,1.48,1.2),F(q,.55),p.push(q);const k=new nt(2.04,.72,1.16);k.translate(0,2.26,1.14),F(k,.8),g.push(k);const H=new nt(2.22,.14,1.34);H.translate(0,2.66,1.16),F(H,.55),p.push(H);for(const at of[-1,1]){const mt=new nt(.11,.78,.12);mt.rotateX(-.18),mt.translate(at*1.06,2.28,1.78),F(mt,1.2),p.push(mt);const bt=new nt(.14,.76,.16);bt.translate(at*1.06,2.28,.56),F(bt,1.2),p.push(bt);const R=new nt(.14,.1,1.22);R.translate(at*1.08,1.96,1.18),F(R,1),p.push(R);const M=new vt(.015,.015,.36,6);M.rotateZ(Math.PI/2),M.translate(at*1.28,2.34,1.64),F(M,2.5),x.push(M);const z=new nt(.06,.34,.18);z.translate(at*1.44,2.26,1.64),F(z,2),x.push(z)}const K=new nt(.08,.76,.09);K.rotateX(-.18),K.translate(0,2.28,1.79),F(K,1.5),p.push(K);for(const at of[-1,1]){const mt=new nt(.96,.64,.04);mt.rotateX(-.18),mt.translate(at*.53,2.28,1.78),y.push(mt);const bt=new nt(.04,.58,1.02);bt.translate(at*1.08,2.29,1.18),y.push(bt)}const W=new vt(.32,.34,.09,12);W.translate(.48,2.75,1.1),F(W,1.2),g.push(W);const j=new vt(.08,.09,.08,10);j.translate(-.62,2.75,1.38),F(j,2),x.push(j);const tt=new nt(2.44,.14,3.88);tt.translate(0,1.12,-1.56),F(tt,.45),g.push(tt);for(const at of[-1,1]){const mt=new nt(.1,.72,3.84);mt.translate(at*1.18,1.54,-1.56),F(mt,.55),p.push(mt);for(let bt=0;bt<6;bt++){const R=-3.3+bt*.7,M=new nt(.13,.76,.08);M.translate(at*1.2,1.54,R),F(M,1.2),x.push(M)}}const Y=new nt(2.44,.96,.1);Y.translate(0,1.66,.34),F(Y,.55),p.push(Y);const ot=new nt(2.38,.7,.09);ot.translate(0,1.54,-3.46),F(ot,.55),p.push(ot);for(const at of[-.88,-.3,.3,.88]){const mt=new nt(.08,.68,.12);mt.translate(at,1.54,-3.48),F(mt,1.5),x.push(mt)}const Z=1.2,D=1.9,rt=2.66,dt=3.04,ft=new tn;ft.moveTo(-Z,D-.06),ft.lineTo(-Z,rt),ft.quadraticCurveTo(-Z*.92,dt,0,dt+.06),ft.quadraticCurveTo(Z*.92,dt,Z,rt),ft.lineTo(Z,D-.06),ft.closePath();const Lt=new je(ft,{depth:3.74,bevelEnabled:!0,bevelThickness:.03,bevelSize:.02,bevelSegments:2});Lt.translate(0,0,-3.42),F(Lt,.48),b.push(Lt);for(let at=0;at<5;at++){const mt=-3.18+at*.8,bt=new tn;bt.moveTo(-1.228,D),bt.lineTo(-1.228,rt),bt.quadraticCurveTo(-1.228*.92,dt+.03,0,dt+.09),bt.quadraticCurveTo((Z+.028)*.92,dt+.03,Z+.028,rt),bt.lineTo(Z+.028,D),bt.lineTo(Z-.02,D),bt.lineTo(Z-.02,rt),bt.quadraticCurveTo(Z*.9,dt-.01,0,dt+.04),bt.quadraticCurveTo(-Z*.9,dt-.01,-1.18,rt),bt.lineTo(-1.18,D),bt.closePath();const R=new je(bt,{depth:.07,bevelEnabled:!1});R.translate(0,0,mt),F(R,.9),b.push(R)}const st=new nt(2.04,.88,.06);st.translate(0,2.38,-3.44),F(st,.9),g.push(st),_.add(Kn(new pt(Gt(p),i),"armor",n)),_.add(Kn(new pt(Gt(g),a),"armor",n)),_.add(Kn(new pt(Gt(x),o),"metal",n)),_.add(Kn(new pt(Gt(v),l),"rubber",n)),_.add(Kn(new pt(Gt(T),a),"armor",n)),_.add(Kn(new pt(Gt(y),c),"glass",!1)),_.add(Kn(new pt(Gt(b),h),"canvas",n));const Mt=[];for(const at of[-1,1]){const mt=new vt(.085,.085,.04,10);mt.rotateX(Math.PI/2),mt.translate(at*.98,1.24,3.38),Mt.push(mt)}_.add(Kn(new pt(Gt(Mt),d),"light",!1));const I=[];for(const at of[-1,1]){const mt=new nt(.2,.09,.04);mt.translate(at*.96,1,-3.51),I.push(mt)}_.add(Kn(new pt(Gt(I),u),"light",!1));const Rt=new vt(.065,.075,.14,10);Rt.translate(-.62,2.86,1.38),_.add(Kn(new pt(Rt,f),"light",!1));const gt=m.position.clone(),Ft={group:m,hullGroup:_,turretGroup:null,basePosition:gt,damageState:"intact",setDamageState(at){Oi(Ft,at,r)},getRaycastTargets(){const at=[];return m.traverse(mt=>{mt.isMesh&&!mt.userData.ignoreDamageState&&at.push(mt)}),at},reset(){m.position.copy(gt),m.rotation.set(0,0,0),Ft.setDamageState("intact")}};return Ft}function vi(r,t,e,n,s,i,a,o){const l=r?.group||r?.root||r?.mesh||r,c=r?.hullGroup||r?.hull||l,h=r?.turretGroup||r?.turret||null,d=r?.yawGroup||h||null,u=r?.pitchGroup||r?.barrelGroup||r?.gun||null,f=r?.muzzlePoint||r?.muzzle||null;return l&&l.position&&(l.position.set(n,s,i),l.rotation.y=a),{id:t,structureId:t,vehicleClass:e,x:n,y:s,z:i,yawRad:a,baseY:s,baseYaw:a,hp:1,alive:!0,destroyed:!1,turretTossed:!1,burning:!1,rootGroup:l,hullGroup:c,turretGroup:h,yawGroup:d,pitchGroup:u,muzzlePoint:f,raw:r,elemIds:[]}}function ha(r,t,e,n,s,i,a,o=0){const l=r.getHeight(n,s),c=Math.max(.18,i/1e3);r.registerStructure(t,{id:t,name:e,zone:"armor",center:{x:n,y:l+1.8,z:s},pancakeCollapse:!1}),r.addElement({structureId:t,zone:"armor",mat:"concrete",texKey:a,role:"slab",x:n,y:l+.35,z:s,sx:4.8,sy:.7,sz:3.4,gy:0,anchored:!0,color:9407620}),[-1.6,1.6].forEach(h=>{r.addElement({structureId:t,zone:"armor",mat:"steel",texKey:"steel_dark",role:"column",x:n+h,y:l+1.45,z:s-.9,sx:.28,sy:2.1,sz:.38,gy:0,rotX:-.35,anchored:!0,color:4541524})}),r.addElement({structureId:t,zone:"armor",mat:"rha",texKey:"steel_dark",role:"armor",x:n,y:l+1.95,z:s,sx:3.6,sy:2.5,sz:c,gy:1,rotY:o,anchored:!0,losThicknessMm:i,color:3884097}),r.addElement({structureId:t,zone:"armor",mat:"steel",texKey:"steel_dark",role:"trim",x:n,y:l+3.28,z:s,sx:3.6,sy:.16,sz:c+.08,gy:1,color:12753710})}function ev(r,t,e){const n="armor_pillbox",s=r.getHeight(t,e);r.registerStructure(n,{id:n,name:"RC Fighting Pillbox",zone:"armor",center:{x:t,y:s+1.6,z:e},pancakeCollapse:!1}),r.addElement({structureId:n,zone:"armor",mat:"rc_heavy",texKey:"rc_bunker",role:"slab",x:t,y:s+.25,z:e,sx:10.6,sy:.5,sz:8.6,gy:0,anchored:!0,color:8290429}),r.addElement({structureId:n,zone:"armor",mat:"rc_heavy",texKey:"rc_bunker",role:"wall",x:t-3.3,y:s+1.75,z:e+3.1,sx:3.2,sy:2.5,sz:1.2,gy:0,anchored:!0,losThicknessMm:420,color:8356477}),r.addElement({structureId:n,zone:"armor",mat:"rc_heavy",texKey:"rc_bunker",role:"wall",x:t+3.3,y:s+1.75,z:e+3.1,sx:3.2,sy:2.5,sz:1.2,gy:0,anchored:!0,losThicknessMm:420,color:8356477}),r.addElement({structureId:n,zone:"armor",mat:"rc_heavy",texKey:"rc_bunker",role:"wall",x:t,y:s+1.05,z:e+3.1,sx:3.4,sy:1.1,sz:1.2,gy:0,anchored:!0,losThicknessMm:420,color:8027512}),r.addElement({structureId:n,zone:"armor",mat:"rc_heavy",texKey:"rc_bunker",role:"wall",x:t,y:s+2.6,z:e+3.1,sx:3.4,sy:.8,sz:1.2,gy:0,anchored:!0,losThicknessMm:420,color:8027512}),r.addElement({structureId:n,zone:"armor",mat:"rc_heavy",texKey:"rc_bunker",role:"wall",x:t-4.3,y:s+1.75,z:e,sx:1.2,sy:2.5,sz:5,gy:0,anchored:!0,losThicknessMm:420,color:8356477}),r.addElement({structureId:n,zone:"armor",mat:"rc_heavy",texKey:"rc_bunker",role:"wall",x:t+4.3,y:s+1.75,z:e,sx:1.2,sy:2.5,sz:5,gy:0,anchored:!0,losThicknessMm:420,color:8356477}),r.addElement({structureId:n,zone:"armor",mat:"rc_heavy",texKey:"rc_bunker",role:"wall",x:t-1.7,y:s+1.75,z:e-3.1,sx:5.8,sy:2.5,sz:1.2,gy:0,anchored:!0,losThicknessMm:320,color:8159098}),r.addElement({structureId:n,zone:"armor",mat:"rc_heavy",texKey:"rc_bunker",role:"roof",x:t,y:s+3.35,z:e,sx:11.4,sy:.9,sz:9.2,gy:1,losThicknessMm:460,color:7895926}),r.addElement({structureId:n,zone:"armor",mat:"rc_heavy",texKey:"rc_bunker",role:"wall",x:t+2.6,y:s+1.5,z:e-5.2,sx:4.8,sy:2.5,sz:.85,gy:0,anchored:!0,color:8422270}),r.addElement({structureId:n,zone:"armor",mat:"ammo",texKey:"armor_od",role:"ammo",x:t-1.2,y:s+1,z:e+.2,sx:1.8,sy:1,sz:1.2,gy:0,flammable:!0,color:5727035})}function nv(r,t,e){const n=new ce;n.name="armor_bay_district",r.add(n);const s=[],i=[],a=[],o=[],l=(M,z)=>e&&typeof e.getMaterial=="function"?e.getMaterial(M,z||{}):new qt({color:z?.color??9210496,roughness:z?.roughness??.86,metalness:z?.metalness??.08}),c=(M,z)=>{const $=e?.materials?.concrete_slab;if($&&$.map){const B=$.clone();return["map","normalMap","roughnessMap"].forEach(_t=>{if(B[_t]){const wt=B[_t].clone();wt.wrapS=Ve,wt.wrapT=Ve,wt.repeat.set(M,z),wt.needsUpdate=!0,B[_t]=wt,a.push(wt)}}),B.color.setHex(7105124),B.roughness=.94,B.metalness=.03,B.envMapIntensity=.45,B.needsUpdate=!0,i.push(B),B}const ut=new qt({color:7105124,roughness:.94,metalness:.03,envMapIntensity:.45});return i.push(ut),ut},h=M=>{let z=M>>>0;return()=>{z|=0,z=z+1831565813|0;let $=Math.imul(z^z>>>15,1|z);return $=$+Math.imul($^$>>>7,61|$)^$,(($^$>>>14)>>>0)/4294967296}},d=-165,u=160,f=108,m=130,_=M=>{const ut=document.createElement("canvas");ut.width=1024,ut.height=1024;const B=ut.getContext("2d"),_t=h(41029),wt=(J,Dt)=>[(J-(d-f*.5))/f*1024,(Dt-(u-m*.5))/m*1024];B.clearRect(0,0,1024,1024);const Pt=14,$t=16,Tt=1024/Pt,Ut=1024/$t;for(let J=0;J<$t;J++)for(let Dt=0;Dt<Pt;Dt++){const Bt=_t();Bt<.4?(B.fillStyle=`rgba(38,34,29,${(.03+_t()*.06).toFixed(3)})`,B.fillRect(Dt*Tt,J*Ut,Tt,Ut)):Bt>.72&&(B.fillStyle=`rgba(116,106,86,${(.03+_t()*.05).toFixed(3)})`,B.fillRect(Dt*Tt,J*Ut,Tt,Ut))}B.strokeStyle="rgba(28,25,21,0.34)",B.lineWidth=1.6;for(let J=1;J<Pt;J++)B.beginPath(),B.moveTo(J*Tt,0),B.lineTo(J*Tt,1024),B.stroke();for(let J=1;J<$t;J++)B.beginPath(),B.moveTo(0,J*Ut),B.lineTo(1024,J*Ut),B.stroke();for(let J=0;J<65;J++){const Dt=_t()*1024,Bt=_t()*1024,Zt=28+_t()*96,V=_t()>.42,Et=B.createRadialGradient(Dt,Bt,Zt*.08,Dt,Bt,Zt);V?(Et.addColorStop(0,`rgba(138,118,86,${(.08+_t()*.08).toFixed(3)})`),Et.addColorStop(1,"rgba(138,118,86,0)")):(Et.addColorStop(0,`rgba(22,20,18,${(.09+_t()*.11).toFixed(3)})`),Et.addColorStop(1,"rgba(22,20,18,0)")),B.fillStyle=Et,B.beginPath(),B.arc(Dt,Bt,Zt,0,Math.PI*2),B.fill()}B.save(),B.strokeStyle="rgba(198,176,102,0.30)",B.lineWidth=3.2,B.setLineDash([14,10]);for(const J of[-125,-145,-165,-185,-205]){const[Dt,Bt]=wt(J,105),[Zt,V]=wt(J,218);B.beginPath(),B.moveTo(Dt,Bt),B.lineTo(Zt,V),B.stroke()}B.setLineDash([]),B.strokeStyle="rgba(212,206,190,0.28)",B.lineWidth=2.4;for(let J=-120;J>=-210;J-=15){const[Dt,Bt]=wt(J,102),[,Zt]=wt(J,108);B.beginPath(),B.moveTo(Dt,Bt),B.lineTo(Dt,Zt),B.stroke();const[,V]=wt(J,215),[,Et]=wt(J,221);B.beginPath(),B.moveTo(Dt,V),B.lineTo(Dt,Et),B.stroke()}B.restore(),M.forEach(J=>{const[Dt,Bt]=wt(J.x,J.z),Zt=J.w/f*1024*1.28,V=J.l/m*1024*1.28;B.save(),B.translate(Dt,Bt),B.rotate(-J.yaw),B.strokeStyle="rgba(205,186,118,0.25)",B.lineWidth=2.4,B.strokeRect(-Zt*.5,-V*.5,Zt,V),B.restore()});const Ht=(J,Dt,Bt,Zt,V,Et,lt,yt)=>{const[zt,kt]=wt(J,Dt),[te,fe]=wt(Bt,Zt),ve=te-zt,Nt=fe-kt,Kt=Math.hypot(ve,Nt)||1,ae=-Nt/Kt,Me=ve/Kt,ue=V*.5/f*1024;for(const ye of[-1,1]){const Ue=ae*ue*ye,We=Me*ue*ye;B.save(),B.strokeStyle=`rgba(22,20,18,${lt.toFixed(3)})`,B.lineWidth=Et,B.lineCap="round",yt&&B.setLineDash([7,5]),B.beginPath(),B.moveTo(zt+Ue,kt+We),B.quadraticCurveTo((zt+te)*.5+Ue+(_t()-.5)*18,(kt+fe)*.5+We+(_t()-.5)*18,te+Ue,fe+We),B.stroke(),B.restore()}};Ht(-112,146,-146,154,2.8,7.5,.34,!0),Ht(-112,152,-134,160,2.7,7.2,.32,!0),Ht(-112,120,-178,128,2.5,6,.26,!0),Ht(-122,168,-192,162,2.5,6,.25,!0),Ht(-140,182,-210,192,2.7,7,.28,!0),Ht(-112,212,-175,218,2,4.2,.24,!1),Ht(-112,200,-185,206,2,3.8,.18,!1),M.forEach(J=>{const[Dt,Bt]=wt(J.x,J.z),Zt=J.w*.38/f*1024,V=J.l*.72/m*1024,Et=J.isTracked?7.2:4.2;B.save(),B.translate(Dt,Bt),B.rotate(-J.yaw),B.fillStyle=J.isTracked?"rgba(18,16,14,0.34)":"rgba(20,18,16,0.26)",B.fillRect(-Zt-Et*.5,-V*.55,Et,V*1.1),B.fillRect(Zt-Et*.5,-V*.55,Et,V*1.1);const lt=J.isTracked?3:2;for(let yt=0;yt<lt;yt++){const zt=(_t()-.5)*Zt*.9,kt=(_t()-.5)*V*.5,te=10+_t()*14,fe=B.createRadialGradient(zt,kt,te*.12,zt,kt,te);fe.addColorStop(0,`rgba(14,12,10,${(.42+_t()*.2).toFixed(3)})`),fe.addColorStop(.55,`rgba(26,22,18,${(.24+_t()*.12).toFixed(3)})`),fe.addColorStop(1,"rgba(26,22,18,0)"),B.fillStyle=fe,B.beginPath(),B.ellipse(zt,kt,te,te*(.75+_t()*.5),_t()*Math.PI,0,Math.PI*2),B.fill()}B.restore()});const St=new wl(ut);return St.colorSpace=an,St.anisotropy=4,St.needsUpdate=!0,a.push(St),St},p=c(4,6),g=new nt(28,.22,46),x=new pt(g,p),y=t.getHeight(-54,160);x.position.set(-54,y+.08,160),x.receiveShadow=!0,n.add(x),s.push(g);const v=c(14,16),T=new nt(f,.16,m),b=new pt(T,v),E=t.getHeight(d,u);b.position.set(d,E+.05,u),b.receiveShadow=!0,n.add(b),s.push(T);const S=_([{x:-146,z:154,yaw:.32,w:3.7,l:8.2,isTracked:!0},{x:-134,z:160,yaw:-.22,w:3.5,l:7,isTracked:!0},{x:-210,z:192,yaw:-.35,w:3.5,l:7,isTracked:!0},{x:-178,z:128,yaw:.15,w:3.15,l:6.7,isTracked:!0},{x:-192,z:162,yaw:-.18,w:3.15,l:6.7,isTracked:!0},{x:-118,z:212,yaw:.08,w:2.5,l:7.6,isTracked:!1},{x:-140,z:216,yaw:-.05,w:2.5,l:7.6,isTracked:!1},{x:-162,z:218,yaw:.12,w:2.5,l:7.6,isTracked:!1}]),w=new jn(f,m);w.rotateX(-Math.PI/2);const C=new qt({map:S,transparent:!0,depthWrite:!1,roughness:.96,metalness:.02,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),U=new pt(w,C);U.name="armor_pad_decal",U.position.set(d,E+.145,u),U.receiveShadow=!0,n.add(U),s.push(w),i.push(C);const N=new Js(1.15,1.85,4);N.rotateY(Math.PI/4);const L=l("concrete_slab",{roughness:.92,metalness:.04}),X=14,O=new on(N,L,X);O.name="dragons_teeth",O.castShadow=!0,O.receiveShadow=!0;const q=new Pe;for(let M=0;M<X;M++){const z=-112-M*8.5,$=96+M%2*3.2;q.position.set(z,t.getHeight(z,$)+.88,$),q.rotation.set(0,M%2*.2,0),q.scale.set(1,1,1),q.updateMatrix(),O.setMatrixAt(M,q.matrix)}O.instanceMatrix.needsUpdate=!0,n.add(O),s.push(N);const k="armor_revetments";t.registerStructure(k,{id:k,name:"Concrete Revetment Walls",zone:"armor",center:{x:-165,y:2,z:165},pancakeCollapse:!1}),[[-128,152,1.2,2.8,14],[-128,184,1.2,2.8,14],[-232,172,1.4,3.2,24],[-186,206,16,2.6,1.2]].forEach(([M,z,$,ut,B])=>{const _t=t.getHeight(M,z);t.addElement({structureId:k,zone:"armor",mat:"concrete",texKey:"rc_bunker",role:"wall",x:M,y:_t+ut*.5,z,sx:$,sy:ut,sz:B,gy:0,anchored:!0,color:9342340})}),ha(t,"armor_plate_100","100 mm RHA Plate",-120,118,100,"concrete_slab",.08),ha(t,"armor_plate_250","250 mm RHA Plate",-150,108,250,"concrete_slab",0),ha(t,"armor_plate_400","400 mm RHA Plate",-180,118,400,"concrete_slab",-.08),ev(t,-150,82);function H(M,z,$){M.rootGroup&&n.add(M.rootGroup),t.registerStructure(M.id,{id:M.id,name:z,zone:"armor",vehicleClass:M.vehicleClass,facingYawRad:M.yawRad,center:{x:M.x,y:M.y+1.4,z:M.z},pancakeCollapse:!1});const ut=t.addElement({structureId:M.id,zone:"armor",mat:M.vehicleClass==="truck_mil"?"timber":"rha",texKey:"armor_od",role:"vehicle_proxy",x:M.x,y:M.y+$[1]*.5,z:M.z,sx:$[0],sy:$[1],sz:$[2],gy:0,anchored:!0,losThicknessMm:M.vehicleClass.startsWith("mbt")?450:M.vehicleClass==="ifv_bmp"?38:6,visible:!1});return M.elemIds.push(ut.id),o.push(M),M}const K=t.getHeight(-54,160)+.19,W=bh(e,{isPlayerTurret:!0,colorVariant:"tan"}),j=W?.group||W?.root||W?.mesh||W;j&&j.position&&(j.position.set(-54,K,160),j.rotation.y=-Math.PI*.5,n.add(j));const tt=W?.turretGroup||W?.turret||W?.yawGroup||null,Y=W?.gunGroup||W?.pitchGroup||W?.barrelGroup||null,ot=W?.muzzleAnchor||W?.muzzlePoint||W?.muzzle||null,Z={baseMesh:j,yawGroup:tt||j,pitchGroup:Y||tt||j,muzzlePoint:ot,yawRad:0,pitchRad:0,raw:W,setAim(M,z){this.yawRad=Number(M)||0,this.pitchRad=Math.max(-.18,Math.min(.4,Number(z)||0)),W&&typeof W.setAim=="function"?W.setAim(this.yawRad,this.pitchRad):(tt&&tt!==j&&tt.rotation&&(tt.rotation.y=this.yawRad),Y&&Y!==tt&&Y.rotation&&(Y.rotation.x=-this.pitchRad))},getMuzzleWorld(){if(W&&typeof W.getMuzzleWorld=="function")return W.getMuzzleWorld();const M=new G;if(this.muzzlePoint&&typeof this.muzzlePoint.getWorldPosition=="function"){this.muzzlePoint.updateWorldMatrix(!0,!1),this.muzzlePoint.getWorldPosition(M);const $=new G;return this.muzzlePoint.getWorldDirection($),{pos:M,dir:$.normalize()}}const z=-Math.PI*.5+this.yawRad;return M.set(-54+Math.sin(z)*5.9,K+2.35+Math.sin(this.pitchRad)*4.5,160+Math.cos(z)*5.9),{pos:M,dir:new G(Math.sin(z),Math.sin(this.pitchRad),Math.cos(z)).normalize()}}},D=t.getHeight(-146,154)+.13,rt=vi(bh(e,{isPlayerTurret:!1,colorVariant:"tan"}),"armor_mbt_m1a2","mbt_m1a2",-146,D,154,.32);H(rt,"Target M1A2 Abrams",[7.8,2.5,3.7]);const dt=t.getHeight(-134,160)+.13,ft=vi(Th(e,{colorVariant:"od"}),"armor_mbt_t72_1","mbt_t72",-134,dt,160,-.22);H(ft,"T-72B3 MBT #1",[6.9,2.3,3.5]);const Lt=t.getHeight(-210,192)+.13,st=vi(Th(e,{colorVariant:"od"}),"armor_mbt_t72_2","mbt_t72",-210,Lt,192,-.35);H(st,"T-72B3 MBT #2",[6.9,2.3,3.5]);const Mt=t.getHeight(-178,128)+.13,I=vi(Ch(e,{colorVariant:"od"}),"armor_ifv_bmp_1","ifv_bmp",-178,Mt,128,.15);H(I,"BMP-2 IFV #1",[6.7,2.4,3.15]);const Rt=t.getHeight(-192,162)+.13,gt=vi(Ch(e,{colorVariant:"od"}),"armor_ifv_bmp_2","ifv_bmp",-192,Rt,162,-.18);H(gt,"BMP-2 IFV #2",[6.7,2.4,3.15]),[["armor_truck_1","Military Cargo Truck #1",-118,212,.08],["armor_truck_2","Military Cargo Truck #2",-140,216,-.05],["armor_truck_3","Military Cargo Truck #3",-162,218,.12]].forEach(([M,z,$,ut,B])=>{const _t=t.getHeight($,ut)+.13,wt=vi(tv(e,{colorVariant:"od"}),M,"truck_mil",$,_t,ut,B);H(wt,z,[7.6,3.1,2.5])});function at(){o.forEach(M=>{M.hp=1,M.alive=!0,M.destroyed=!1,M.turretTossed=!1,M.burning=!1,M.y=t.getHeight(M.x,M.z)+.13,M.raw&&typeof M.raw.reset=="function"&&M.raw.reset(),M.rootGroup&&(M.rootGroup.position.set(M.x,M.y,M.z),M.rootGroup.rotation.set(0,M.baseYaw,0)),M.turretGroup&&M.turretGroup.parent!==M.rootGroup&&M.rootGroup&&M.rootGroup.add(M.turretGroup)}),Z.setAim(0,0)}function mt(){}function bt(){at()}function R(){s.forEach(M=>M.dispose()),i.forEach(M=>M.dispose()),a.forEach(M=>M.dispose()),n.parent&&n.parent.remove(n)}return{group:n,turret:Z,targetVehicles:o,resetVehicles:at,update:mt,reset:bt,dispose:R}}function sv(r,t,e,n,s,i=6){const a=Math.max(2,i),o=r*.5,l=[],c=[],h=[],d=[],u=(x,y,v,T,b,E,A,S,w,C,U,N)=>{const L=l.length/3;l.push(x[0],x[1],x[2],y[0],y[1],y[2],v[0],v[1],v[2],T[0],T[1],T[2]),c.push(b[0],b[1],b[2],E[0],E[1],E[2],A[0],A[1],A[2],S[0],S[1],S[2]),h.push(w,C,U,C,U,N,w,N),d.push(L,L+1,L+2,L,L+2,L+3)};for(let x=0;x<a;x++){const y=n+(s-n)*(x/a),v=n+(s-n)*((x+1)/a),T=Math.sin(y),b=Math.cos(y),E=Math.sin(v),A=Math.cos(v),S=x/a,w=(x+1)/a,C=[-o,e*T,e*b],U=[o,e*T,e*b],N=[o,e*E,e*A],L=[-o,e*E,e*A],X=[-o,t*T,t*b],O=[o,t*T,t*b],q=[o,t*E,t*A],k=[-o,t*E,t*A];u(C,U,N,L,[0,T,b],[0,T,b],[0,E,A],[0,E,A],S,0,w,1),u(X,k,q,O,[0,-T,-b],[0,-E,-A],[0,-E,-A],[0,-T,-b],S,0,w,1),u(U,O,q,N,[1,0,0],[1,0,0],[1,0,0],[1,0,0],S,0,w,1),u(C,L,k,X,[-1,0,0],[-1,0,0],[-1,0,0],[-1,0,0],S,0,w,1)}const f=Math.sin(n),m=Math.cos(n),_=Math.sin(s),p=Math.cos(s);u([-o,t*f,t*m],[o,t*f,t*m],[o,e*f,e*m],[-o,e*f,e*m],[0,-m,f],[0,-m,f],[0,-m,f],[0,-m,f],0,0,1,1),u([-o,e*_,e*p],[o,e*_,e*p],[o,t*_,t*p],[-o,t*_,t*p],[0,p,-_],[0,p,-_],[0,p,-_],[0,p,-_],0,0,1,1);const g=new Re;return g.setAttribute("position",new oe(l,3)),g.setAttribute("normal",new oe(c,3)),g.setAttribute("uv",new oe(h,2)),g.setIndex(d),g.computeBoundingBox(),g.computeBoundingSphere(),g}function iv(r,t,e,n,s){const i=(T,b)=>r&&typeof r.getMaterial=="function"?r.getMaterial(T,b||{}):new qt({color:b?.color??5200452,roughness:.72,metalness:.3}),a=new ce;a.name="bunker_sam_tel",a.position.set(t,e,n),a.rotation.y=s;const o=new ce;a.add(o);const l=i("armor_od",{roughness:.72,metalness:.25}),c=i("steel_dark",{roughness:.48,metalness:.75}),h=i("rubber",{roughness:.92,metalness:.05}),d=i("glass",{roughness:.12,metalness:.4,color:7250101}),u=[],f=(T,b,E,A,S,w,C,U,N=0,L=0,X=0)=>{const O=new nt(b,E,A);u.push(O);const q=new pt(O,U);return q.position.set(S,w,C),q.rotation.set(N,L,X),q.castShadow=!0,q.receiveShadow=!0,T.add(q),q};f(o,11.4,.85,2.9,0,1.15,0,l),f(o,2.8,1.9,2.7,4.1,2.45,0,l),f(o,.12,.85,2.35,5.52,2.75,0,d),[-1.95,1.95].forEach(T=>{f(o,.6,.35,1.4,-4.2,.8,T,c),f(o,.45,.95,.45,-4.2,.48,T+Math.sign(T)*.4,c)});const m=new vt(.62,.62,.48,16);m.rotateX(Math.PI/2),u.push(m),[-4.4,-1.9,1.4,3.8].forEach(T=>{[-1.48,1.48].forEach(b=>{const E=new pt(m,h);E.position.set(T,.62,b),E.castShadow=!0,E.receiveShadow=!0,o.add(E)})});const _=new ce;_.position.set(-2,1.75,0),_.rotation.z=.68,o.add(_),f(_,5.8,.45,2.4,1.5,0,0,c);const p=new vt(.38,.42,6.2,14);p.rotateZ(Math.PI/2),u.push(p);const g=new vt(.41,.41,.2,14);g.rotateZ(Math.PI/2),u.push(g),[[-.55,.65],[.55,.65],[-.55,1.52],[.55,1.52]].forEach(([T,b])=>{const E=new pt(p,l);E.position.set(1.6,b,T),E.castShadow=!0,_.add(E);const A=new pt(g,c);A.position.set(4.7,b,T),_.add(A);const S=new pt(g,c);S.position.set(-1.5,b,T),_.add(S)}),f(o,.22,4.2,.22,1.9,3.6,.9,c);const y=new nt(.24,1.15,1.85);u.push(y);const v=new pt(y,l);return v.position.set(1.9,5.75,.9),o.add(v),{root:a,hullGroup:o,turretGroup:_,geoms:u}}function rv(r,t,e){const n=new ce;n.name="bunker_compound_district",r.add(n);const s=[],i=[],a=[],o=[],l=(Z,D)=>e&&typeof e.getMaterial=="function"?e.getMaterial(Z,D||{}):new qt({color:D?.color??8422270,roughness:D?.roughness??.86,metalness:D?.metalness??.12}),c=(Z,D)=>{const rt=e?.materials?.concrete_slab;if(rt&&rt.map){const ft=rt.clone();return["map","normalMap","roughnessMap"].forEach(Lt=>{if(ft[Lt]){const st=ft[Lt].clone();st.wrapS=Ve,st.wrapT=Ve,st.repeat.set(Z,D),st.needsUpdate=!0,ft[Lt]=st,a.push(st)}}),ft.color.setHex(7368296),ft.roughness=.93,ft.metalness=.03,ft.envMapIntensity=.45,ft.needsUpdate=!0,i.push(ft),ft}const dt=new qt({color:7368296,roughness:.93,metalness:.03,envMapIntensity:.45});return i.push(dt),dt},h=l("rc_bunker",{roughness:.9,metalness:.06}),d=l("corrugated",{roughness:.58,metalness:.52}),u=l("steel_dark",{roughness:.45,metalness:.78}),f=c(22,22),m=new nt(195,.18,195),_=new pt(m,f);_.position.set(185,.04,195),_.receiveShadow=!0,n.add(_),s.push(m);const p="bunker_command_tunnel";t.registerStructure(p,{id:p,name:"Buried Command Bunker",zone:"bunker",center:{x:180,y:1.5,z:160},undergroundDepthM:10,bursterSlabM:3,overburdenM:4.5,pancakeCollapse:!1}),t.addElement({structureId:p,zone:"bunker",mat:"rc_heavy",texKey:"rc_bunker",role:"wall",x:136,y:2.2,z:148,sx:8.5,sy:4.8,sz:2.6,gy:0,anchored:!0,losThicknessMm:600,color:8159099}),t.addElement({structureId:p,zone:"bunker",mat:"rc_heavy",texKey:"rc_bunker",role:"wall",x:136,y:2.2,z:172,sx:8.5,sy:4.8,sz:2.6,gy:0,anchored:!0,losThicknessMm:600,color:8159099}),t.addElement({structureId:p,zone:"bunker",mat:"rc_heavy",texKey:"rc_bunker",role:"slab",x:135,y:4.4,z:160,sx:9,sy:1.8,sz:26.5,gy:1,anchored:!0,losThicknessMm:600,color:7830134}),t.addElement({structureId:p,zone:"bunker",mat:"steel",texKey:"steel_dark",role:"door",x:133.5,y:2.1,z:155.5,sx:.7,sy:3.8,sz:8.2,gy:0,anchored:!0,color:3883593}),t.addElement({structureId:p,zone:"bunker",mat:"steel",texKey:"steel_dark",role:"door",x:133.5,y:2.1,z:164.5,sx:.7,sy:3.8,sz:8.2,gy:0,anchored:!0,color:3883593}),t.addElement({structureId:p,zone:"bunker",mat:"rc_heavy",texKey:"rc_bunker",role:"slab",x:180,y:-1.5,z:160,sx:68,sy:3,sz:32,gy:0,anchored:!0,underground:!0,bursterSlabM:3,overburdenM:4.5,visible:!1}),t.addElement({structureId:p,zone:"bunker",mat:"rc_heavy",texKey:"rc_bunker",role:"wall",x:180,y:-5.8,z:160,sx:58,sy:5,sz:24,gy:0,anchored:!0,underground:!0,bursterSlabM:3,overburdenM:4.5,visible:!1}),[160,180,200].forEach(Z=>{const D=t.getHeight(Z,160),rt=new vt(1.45,1.65,3.2,16),dt=new vt(1.9,1.9,.45,16);s.push(rt,dt);const ft=new pt(rt,h);ft.position.set(Z,D+1.2,160),ft.castShadow=!0,ft.receiveShadow=!0,n.add(ft);const Lt=new pt(dt,u);Lt.position.set(Z,D+2.85,160),Lt.castShadow=!0,n.add(Lt),t.addElement({structureId:p,zone:"bunker",mat:"rc_heavy",texKey:"rc_bunker",role:"vent",x:Z,y:D+2.2,z:160,sx:3.2,sy:2.2,sz:3.2,gy:1,anchored:!0,color:8290941,visible:!1})});const g="bunker_has",x=t.getHeight(180,240);t.registerStructure(g,{id:g,name:"Hardened Aircraft Shelter",zone:"bunker",center:{x:180,y:x+5.5,z:240},pancakeCollapse:!1});const y=sv(5.6,10.2,11.4,0,Math.PI,12);s.push(y);for(let Z=-3;Z<=3;Z++){const D=180+Z*5.8,rt=new pt(y,Z%2===0?h:d);rt.position.set(D,x+.1,240),rt.castShadow=!0,rt.receiveShadow=!0,n.add(rt),t.addElement({structureId:g,zone:"bunker",mat:"rc_heavy",texKey:"rc_bunker",role:"wall",x:D,y:x+6.5,z:240,sx:5.5,sy:10,sz:21,gy:1,anchored:!0,losThicknessMm:500,visible:!1})}t.addElement({structureId:g,zone:"bunker",mat:"rc_heavy",texKey:"rc_bunker",role:"wall",x:201,y:x+5.2,z:240,sx:2.2,sy:10.4,sz:22,gy:0,anchored:!0,losThicknessMm:600,color:8093304}),t.addElement({structureId:g,zone:"bunker",mat:"steel",texKey:"steel_dark",role:"door",x:159.5,y:x+4.4,z:235.5,sx:1,sy:8.6,sz:9,gy:0,anchored:!0,color:4541781}),t.addElement({structureId:g,zone:"bunker",mat:"steel",texKey:"steel_dark",role:"door",x:159.5,y:x+4.4,z:244.5,sx:1,sy:8.6,sz:9,gy:0,anchored:!0,color:4541781});const v=t.getHeight(118,236)+.13,T=iv(e,118,v,236,-.45);n.add(T.root),s.push(...T.geoms);const b="bunker_sam_pad";t.registerStructure(b,{id:b,name:"SAM TEL Launcher",zone:"bunker",vehicleClass:"sam_tel",facingYawRad:-.45,center:{x:118,y:v+2,z:236},pancakeCollapse:!1});const E=t.addElement({structureId:b,zone:"bunker",mat:"ammo",texKey:"armor_od",role:"ammo",x:118,y:v+2.2,z:236,sx:11.4,sy:3.4,sz:3.2,gy:0,anchored:!0,flammable:!0,visible:!1,cookoffGroup:"bunker_sam_tel"});o.push({id:b,structureId:b,vehicleClass:"sam_tel",x:118,y:v,z:236,yawRad:-.45,baseYaw:-.45,hp:1,alive:!0,destroyed:!1,turretTossed:!1,burning:!1,rootGroup:T.root,hullGroup:T.hullGroup,turretGroup:T.turretGroup,elemIds:[E.id]});const A="bunker_radar_tower",S=t.getHeight(262,112);t.registerStructure(A,{id:A,name:"Air Surveillance Radar Tower",zone:"bunker",center:{x:262,y:S+12,z:112},pancakeCollapse:!1}),t.addElement({structureId:A,zone:"bunker",mat:"rc_heavy",texKey:"rc_bunker",role:"wall",x:262,y:S+1.8,z:112,sx:8.6,sy:3.6,sz:8.6,gy:0,anchored:!0,color:8553598}),[[-2.2,-2.2],[2.2,-2.2],[-2.2,2.2],[2.2,2.2]].forEach(([Z,D])=>{t.addElement({structureId:A,zone:"bunker",mat:"steel",texKey:"steel_dark",role:"column",x:262+Z,y:S+12.5,z:112+D,sx:.48,sy:18,sz:.48,gy:1,anchored:!0,color:4936539})}),[7.5,13,18.5,21.6].forEach((Z,D)=>{t.addElement({structureId:A,zone:"bunker",mat:"steel",texKey:"steel_dark",role:"slab",x:262,y:S+Z,z:112,sx:5.2-D*.15,sy:.32,sz:5.2-D*.15,gy:1+D,color:5397090})});const w=new ce;w.name="radar_dish_pivot",w.position.set(262,S+23,112),n.add(w);const C=new vt(.65,.9,1.4,12),U=new nt(10.8,2.6,.45),N=new nt(.45,.45,2.4);s.push(C,U,N);const L=new pt(C,u);L.position.y=-.3,w.add(L);const X=new pt(U,d);X.position.set(0,1.35,0),X.castShadow=!0,w.add(X);const O=new pt(N,u);O.position.set(0,1.35,1.35),w.add(O),[["bunker_guard_tower_1","Guard Tower West",96,120],["bunker_guard_tower_2","Guard Tower East",268,260]].forEach(([Z,D,rt,dt])=>{const ft=t.getHeight(rt,dt);t.registerStructure(Z,{id:Z,name:D,zone:"bunker",center:{x:rt,y:ft+5.5,z:dt},pancakeCollapse:!1}),[[-1.8,-1.8],[1.8,-1.8],[-1.8,1.8],[1.8,1.8]].forEach(([Lt,st])=>{t.addElement({structureId:Z,zone:"bunker",mat:"steel",texKey:"steel_dark",role:"column",x:rt+Lt,y:ft+4,z:dt+st,sx:.36,sy:8,sz:.36,gy:0,anchored:!0,color:4936539})}),t.addElement({structureId:Z,zone:"bunker",mat:"concrete",texKey:"rc_bunker",role:"slab",x:rt,y:ft+8.2,z:dt,sx:5,sy:.4,sz:5,gy:1,color:8553598}),t.addElement({structureId:Z,zone:"bunker",mat:"rc_heavy",texKey:"rc_bunker",role:"wall",x:rt,y:ft+9.2,z:dt-2.1,sx:4.4,sy:1.5,sz:.35,gy:1,color:8224891}),t.addElement({structureId:Z,zone:"bunker",mat:"rc_heavy",texKey:"rc_bunker",role:"wall",x:rt,y:ft+9.2,z:dt+2.1,sx:4.4,sy:1.5,sz:.35,gy:1,color:8224891}),t.addElement({structureId:Z,zone:"bunker",mat:"glass",texKey:"glass",role:"window",x:rt,y:ft+10.45,z:dt,sx:4.1,sy:1,sz:4.1,gy:1,color:9290454}),t.addElement({structureId:Z,zone:"bunker",mat:"steel",texKey:"corrugated",role:"roof",x:rt,y:ft+11.1,z:dt,sx:5.6,sy:.3,sz:5.6,gy:2,color:6055014})}),[["bunker_ammo_1","Ammo Magazine #1",120,190],["bunker_ammo_2","Ammo Magazine #2",238,232]].forEach(([Z,D,rt,dt])=>{const ft=t.getHeight(rt,dt);t.registerStructure(Z,{id:Z,name:D,zone:"bunker",center:{x:rt,y:ft+2.2,z:dt},pancakeCollapse:!1}),t.addElement({structureId:Z,zone:"bunker",mat:"rc_heavy",texKey:"rc_bunker",role:"wall",x:rt,y:ft+2,z:dt-5.2,sx:14,sy:4,sz:1.1,gy:0,anchored:!0,color:8159098}),t.addElement({structureId:Z,zone:"bunker",mat:"rc_heavy",texKey:"rc_bunker",role:"wall",x:rt,y:ft+2,z:dt+5.2,sx:14,sy:4,sz:1.1,gy:0,anchored:!0,color:8159098}),t.addElement({structureId:Z,zone:"bunker",mat:"rc_heavy",texKey:"rc_bunker",role:"wall",x:rt+6.4,y:ft+2,z:dt,sx:1.1,sy:4,sz:9.4,gy:0,anchored:!0,color:8159098}),t.addElement({structureId:Z,zone:"bunker",mat:"steel",texKey:"steel_dark",role:"door",x:rt-6.6,y:ft+1.8,z:dt,sx:.6,sy:3.4,sz:4.2,gy:0,anchored:!0,color:4541781}),t.addElement({structureId:Z,zone:"bunker",mat:"rc_heavy",texKey:"rc_bunker",role:"roof",x:rt,y:ft+4.35,z:dt,sx:14.6,sy:.85,sz:11.8,gy:1,color:7895926}),t.addElement({structureId:Z,zone:"bunker",mat:"ammo",texKey:"armor_od",role:"ammo",x:rt+1.2,y:ft+1.3,z:dt,sx:4.2,sy:2,sz:4.2,gy:0,flammable:!0,cookoffGroup:Z,cookoffOrder:1,color:5727035})});const q="bunker_fuel_farm",k=t.getHeight(259,180);t.registerStructure(q,{id:q,name:"Fuel Storage Tank Farm",zone:"bunker",center:{x:259,y:k+3.8,z:180},pancakeCollapse:!1}),[[259,159,28,1.5,.9],[259,201,28,1.5,.9],[245,180,.9,1.5,42],[273,180,.9,1.5,42]].forEach(([Z,D,rt,dt,ft])=>{t.addElement({structureId:q,zone:"bunker",mat:"concrete",texKey:"concrete_slab",role:"wall",x:Z,y:k+.75,z:D,sx:rt,sy:dt,sz:ft,gy:0,anchored:!0,color:9276290})});const H=new vt(4.4,4.4,7.6,20),K=new vt(4.48,4.48,.95,20),W=new qt({color:14256668,roughness:.45,metalness:.3});s.push(H,K),i.push(W),[168,180,192].forEach((Z,D)=>{const rt=t.addElement({structureId:q,zone:"bunker",mat:"fuel",texKey:"corrugated",role:"tank",x:259,y:k+3.85,z:Z,sx:8.8,sy:7.6,sz:8.8,gy:0,anchored:!0,flammable:!0,cookoffGroup:q,cookoffOrder:D+1,geometry:H,color:13946820}),dt=new pt(K,W);dt.position.y=1.6,rt.mesh.add(dt),D<2&&t.addElement({structureId:q,zone:"bunker",mat:"fuel",texKey:"steel_dark",role:"pipe",x:255.2,y:k+1.1,z:Z+6,sx:.65,sy:.65,sz:4.5,gy:0,anchored:!0,flammable:!0,cookoffGroup:q,cookoffOrder:D+1.5,color:12079659})});function j(){o.forEach(Z=>{Z.hp=1,Z.alive=!0,Z.destroyed=!1,Z.turretTossed=!1,Z.burning=!1,Z.rootGroup&&(Z.rootGroup.position.set(Z.x,Z.y,Z.z),Z.rootGroup.rotation.set(0,Z.baseYaw,0))})}function tt(Z){w.rotation.y+=Z*.85}function Y(){j(),w.rotation.y=0}function ot(){s.forEach(Z=>Z.dispose()),i.forEach(Z=>Z.dispose()),a.forEach(Z=>Z.dispose()),n.parent&&n.parent.remove(n)}return{group:n,radarDish:{mesh:w},targetVehicles:o,resetVehicles:j,update:tt,reset:Y,dispose:ot}}const lr=260,ua=160,ov=180,av=-180,lv=28;function cv(r){let t=r>>>0;return function(){t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function Ol(r){let t=0,e=0;const n=[];for(let c=0;c<r.length;c++){const h=r[c].index?r[c].toNonIndexed():r[c].clone();if(h.attributes.normal||h.computeVertexNormals(),!h.attributes.uv){const d=new Float32Array(h.attributes.position.count*2);h.setAttribute("uv",new Ae(d,2))}t+=h.attributes.position.count,e+=h.attributes.position.count,n.push(h)}const s=new Float32Array(t*3),i=new Float32Array(t*3),a=new Float32Array(t*2);let o=0;for(let c=0;c<n.length;c++){const h=n[c],d=h.attributes.position.array,u=h.attributes.normal.array,f=h.attributes.uv.array;s.set(d,o*3),i.set(u,o*3),a.set(f,o*2),o+=h.attributes.position.count,h.dispose()}const l=new Re;return l.setAttribute("position",new Ae(s,3)),l.setAttribute("normal",new Ae(i,3)),l.setAttribute("uv",new Ae(a,2)),l.computeBoundingSphere(),l.computeBoundingBox(),l}function hv(){const r=new vt(.11,.28,4.4,7);return r.translate(0,2.2,0),r}function uv(){const r=[],t=[{r:2.35,h:3.1,y:3.55,rot:0},{r:1.92,h:2.8,y:5.2,rot:.45},{r:1.45,h:2.5,y:6.75,rot:.9},{r:.92,h:2.2,y:8.1,rot:1.3}];for(let n=0;n<t.length;n++){const s=t[n],i=new Js(s.r,s.h,8);i.rotateY(s.rot),i.translate(0,s.y,0),r.push(i)}const e=Ol(r);return r.forEach(n=>n.dispose()),e}function dv(){const r=new vt(.15,.34,4.2,7);r.translate(0,2.1,0);const t=new vt(.06,.14,2.2,5);t.rotateZ(.55),t.rotateY(.4),t.translate(.55,3.8,.2);const e=new vt(.06,.13,2,5);e.rotateZ(-.52),e.rotateY(2.2),e.translate(-.5,3.7,-.25);const n=Ol([r,t,e]);return r.dispose(),t.dispose(),e.dispose(),n}function fv(){const r=[],t=[{x:0,y:5.6,z:0,r:2.25,sy:.86},{x:1.25,y:4.95,z:.65,r:1.55,sy:.8},{x:-1.15,y:5.1,z:-.6,r:1.62,sy:.82},{x:.35,y:4.9,z:-1.25,r:1.45,sy:.78},{x:-.4,y:6.75,z:.3,r:1.45,sy:.8}];for(let n=0;n<t.length;n++){const s=t[n],i=new El(s.r,1);i.scale(1,s.sy,1),i.translate(s.x,s.y,s.z),r.push(i)}const e=Ol(r);return r.forEach(n=>n.dispose()),e}function Ph(r,t,e,n){r.customProgramCacheKey=()=>e,r.onBeforeCompile=s=>{s.uniforms.uWindTime=t,s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
        uniform float uWindTime;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        float bzHeightFactor = clamp((position.y - 1.5) / 6.5, 0.0, 1.0);
        float bzInstSeed = 0.0;
        #ifdef USE_INSTANCING
          bzInstSeed = instanceMatrix[3][0] * 0.13 + instanceMatrix[3][2] * 0.17;
        #endif
        float bzGust = sin(uWindTime * 1.45 + bzInstSeed + position.y * 0.35)
                     + 0.45 * sin(uWindTime * 2.9 + bzInstSeed * 1.7 + position.x * 0.5);
        transformed.x += bzGust * ${n.toFixed(3)} * bzHeightFactor * bzHeightFactor;
        transformed.z += cos(uWindTime * 1.15 + bzInstSeed * 1.2 + position.z * 0.4) * ${(n*.65).toFixed(3)} * bzHeightFactor * bzHeightFactor;`)},r.needsUpdate=!0}function pv(r,t,e){const n=new ce;n.name="forest_district",r.add(n);const s=[],i=[],a={value:0},o=(j,tt)=>e&&typeof e.getMaterial=="function"?e.getMaterial(j,tt||{}):new qt({color:tt?.color??5205306,roughness:tt?.roughness??.88,metalness:tt?.metalness??.02}),l=o("tree_bark",{roughness:.94,metalness:.02}),c=o("tree_bark",{roughness:.92,metalness:.02});c.clone;const h=o("foliage",{roughness:.85,metalness:.01,alphaTest:.38,side:Fe}),d=h.clone?h.clone():h;d.alphaTest=.38,d.side=Fe,d.color.setHex(16777215),Ph(d,a,"bz4_wind_pine_v1",.22),i.push(d);const u=h.clone?h.clone():h;u.alphaTest=.38,u.side=Fe,u.color.setHex(16777215),Ph(u,a,"bz4_wind_decid_v1",.3),i.push(u);const f=hv(),m=uv(),_=dv(),p=fv();s.push(f,m,_,p);const g=new on(f,l,lr),x=new on(m,d,lr),y=new on(_,c,ua),v=new on(p,u,ua);[g,x,y,v].forEach((j,tt)=>{j.name=["pine_trunks","pine_canopies","decid_trunks","decid_canopies"][tt],j.castShadow=!0,j.receiveShadow=!0,j.frustumCulled=!1,n.add(j)});const b=cv(420420),E=[],A=lr+ua;function S(j,tt){return!(Math.hypot(j-ov,tt-av)<lv||tt>-192&&tt<-168&&j<358||j<24||tt>-24||Math.hypot(j-156,tt+156)<12||Math.hypot(j-204,tt+156)<14||j>356||tt<-356)}for(let j=0;j<A;j++){const tt=j<lr?"pine":"decid";let Y=200,ot=-200;for(let ft=0;ft<60;ft++){const Lt=28+b()*324,st=-352+b()*324;if(!S(Lt,st))continue;let Mt=!1;for(let I=Math.max(0,E.length-60);I<E.length;I++){const Rt=Lt-E[I].x,gt=st-E[I].z;if(Rt*Rt+gt*gt<42){Mt=!0;break}}if(!Mt||ft>45){Y=Lt,ot=st;break}}const Z=t.getHeight(Y,ot),D=tt==="pine"?.85+b()*.55:.82+b()*.5,rt=b()*Math.PI*2,dt=tt==="pine"?.82+b()*.3:.85+b()*.32;E.push({id:j,kind:tt,slot:tt==="pine"?j:j-lr,x:Y,y:Z,z:ot,baseY:Z,scale:D,yaw:rt,tiltX:(b()-.5)*.04,tiltZ:(b()-.5)*.04,bendAngle:0,bendDirX:1,bendDirZ:0,snapped:!1,stripped:!1,scorched:!1,burning:!1,burnTimer:0,hp:1,tint:dt})}const w=new Pe,C=new ne,U=new _s,N=new _s,L=new G,X=new G(0,1,0);function O(){for(let j=0;j<E.length;j++){const tt=E[j],Y=tt.kind==="pine",ot=Y?g:y,Z=Y?x:v,D=tt.slot,rt=t.getHeight(tt.x,tt.z);tt.y=rt,w.position.set(tt.x,rt,tt.z),U.setFromAxisAngle(X,tt.yaw),tt.bendAngle>.005?(L.set(-tt.bendDirZ,0,tt.bendDirX).normalize(),N.setFromAxisAngle(L,tt.bendAngle),w.quaternion.multiplyQuaternions(N,U)):(L.set(tt.tiltX,0,tt.tiltZ),L.lengthSq()>1e-6?(N.setFromAxisAngle(L.normalize(),.04),w.quaternion.multiplyQuaternions(N,U)):w.quaternion.copy(U)),tt.snapped?(w.position.y=rt+.3,w.scale.set(tt.scale,tt.scale*.72,tt.scale)):w.scale.set(tt.scale,tt.scale,tt.scale),w.updateMatrix(),ot.setMatrixAt(D,w.matrix),tt.stripped?(w.scale.set(.001,.001,.001),w.position.y=-500):w.scale.set(tt.scale,tt.scale,tt.scale),w.updateMatrix(),Z.setMatrixAt(D,w.matrix),tt.burning?C.setRGB(.85,.32,.08):tt.scorched?C.setRGB(.28,.22,.17):Y?C.setRGB(.56*tt.tint,.78*tt.tint,.5*tt.tint):C.setRGB(.68*tt.tint,.84*tt.tint,.44*tt.tint),Z.setColorAt(D,C),tt.scorched||tt.burning?C.setHex(2958366):C.setRGB(tt.tint,tt.tint*.96,tt.tint*.9),ot.setColorAt(D,C)}g.instanceMatrix.needsUpdate=!0,x.instanceMatrix.needsUpdate=!0,y.instanceMatrix.needsUpdate=!0,v.instanceMatrix.needsUpdate=!0,x.instanceColor&&(x.instanceColor.needsUpdate=!0),v.instanceColor&&(v.instanceColor.needsUpdate=!0),g.instanceColor&&(g.instanceColor.needsUpdate=!0),y.instanceColor&&(y.instanceColor.needsUpdate=!0)}mv(t,e,156,-156),gv(t,e,204,-156),O();function q(){return{trees:E,getStats(){let j=0,tt=0,Y=0,ot=0,Z=0,D=0;for(let rt=0;rt<E.length;rt++){const dt=E[rt];dt.snapped&&Z++,dt.burning&&D++,dt.stripped&&Y++,dt.scorched&&tt++,!dt.snapped&&dt.bendAngle>.05&&ot++,!dt.snapped&&!dt.stripped&&!dt.scorched&&!dt.burning&&dt.bendAngle<=.05&&j++}return{total:E.length,intact:j,scorched:tt,stripped:Y,bent:ot,snapped:Z,burning:D}}}}function k(j){const tt=j?.shadowsEnabled!==!1;g.castShadow=tt,x.castShadow=tt,y.castShadow=tt,v.castShadow=tt}function H(j){a.value+=j}function K(){for(let j=0;j<E.length;j++){const tt=E[j];tt.y=t.getHeight(tt.x,tt.z),tt.bendAngle=0,tt.bendDirX=1,tt.bendDirZ=0,tt.snapped=!1,tt.stripped=!1,tt.scorched=!1,tt.burning=!1,tt.burnTimer=0,tt.hp=1}O()}function W(){s.forEach(j=>j.dispose()),i.forEach(j=>j.dispose()),n.parent&&n.parent.remove(n)}return{group:n,trees:E,getForestData:q,updateTreeInstances:O,setQuality:k,update:H,reset:K,dispose:W}}function mv(r,t,e,n){const s="forest_watchtower",i=r.getHeight(e,n);r.registerStructure(s,{id:s,name:"Timber Watchtower",zone:"forest",center:{x:e,y:i+5.5,z:n},pancakeCollapse:!1}),[[-2,-2],[2,-2],[-2,2],[2,2]].forEach(([l,c],h)=>{r.addElement({structureId:s,zone:"forest",mat:"concrete",texKey:"concrete_slab",role:"pier",x:e+l,y:i+.3,z:n+c,sx:.9,sy:.6,sz:.9,gy:0,anchored:!0,color:9341826}),r.addElement({structureId:s,zone:"forest",mat:"timber",texKey:"tree_bark",role:"column",x:e+l,y:i+4.3,z:n+c,sx:.38,sy:7.4,sz:.38,gy:1,anchored:!0,flammable:!0,color:7295283})}),r.addElement({structureId:s,zone:"forest",mat:"timber",texKey:"tree_bark",role:"slab",x:e,y:i+8.1,z:n,sx:5.4,sy:.35,sz:5.4,gy:2,flammable:!0,color:8084282}),[[0,-2.2,4.8,1.3,.25],[0,2.2,4.8,1.3,.25],[-2.2,0,.25,1.3,4.2],[2.2,0,.25,1.3,4.2]].forEach(([l,c,h,d,u])=>{r.addElement({structureId:s,zone:"forest",mat:"timber",texKey:"tree_bark",role:"wall",x:e+l,y:i+8.9,z:n+c,sx:h,sy:d,sz:u,gy:2,flammable:!0,color:8150073})}),[[0,-2.15,3.6,1,.12],[0,2.15,3.6,1,.12],[-2.15,0,.12,1,3.6],[2.15,0,.12,1,3.6]].forEach(([l,c,h,d,u])=>{r.addElement({structureId:s,zone:"forest",mat:"glass",texKey:"glass",role:"window",x:e+l,y:i+10.05,z:n+c,sx:h,sy:d,sz:u,gy:2,color:9224920})}),r.addElement({structureId:s,zone:"forest",mat:"steel",texKey:"corrugated",role:"roof",x:e,y:i+10.85,z:n,sx:6,sy:.35,sz:6,gy:3,color:6055522})}function gv(r,t,e,n){const s="forest_timber_cabin",i=r.getHeight(e,n);r.registerStructure(s,{id:s,name:"Forest Timber Cabin",zone:"forest",center:{x:e,y:i+2.5,z:n},pancakeCollapse:!1}),r.addElement({structureId:s,zone:"forest",mat:"concrete",texKey:"concrete_slab",role:"slab",x:e,y:i+.25,z:n,sx:10.4,sy:.5,sz:7.4,gy:0,anchored:!0,color:9078654}),r.addElement({structureId:s,zone:"forest",mat:"timber",texKey:"tree_bark",role:"wall",x:e,y:i+2,z:n-3.3,sx:9.8,sy:3,sz:.42,gy:0,anchored:!0,flammable:!0,color:7754802}),r.addElement({structureId:s,zone:"forest",mat:"timber",texKey:"tree_bark",role:"wall",x:e,y:i+2,z:n+3.3,sx:9.8,sy:3,sz:.42,gy:0,anchored:!0,flammable:!0,color:7754802}),r.addElement({structureId:s,zone:"forest",mat:"timber",texKey:"tree_bark",role:"wall",x:e-4.7,y:i+2,z:n,sx:.42,sy:3,sz:6.4,gy:0,anchored:!0,flammable:!0,color:7754802}),r.addElement({structureId:s,zone:"forest",mat:"timber",texKey:"tree_bark",role:"wall",x:e+4.7,y:i+2,z:n,sx:.42,sy:3,sz:6.4,gy:0,anchored:!0,flammable:!0,color:7754802}),r.addElement({structureId:s,zone:"forest",mat:"glass",texKey:"glass",role:"window",x:e-2.3,y:i+2.2,z:n+3.52,sx:1.6,sy:1.2,sz:.12,gy:1,color:10079456}),r.addElement({structureId:s,zone:"forest",mat:"glass",texKey:"glass",role:"window",x:e+2.3,y:i+2.2,z:n+3.52,sx:1.6,sy:1.2,sz:.12,gy:1,color:10079456}),r.addElement({structureId:s,zone:"forest",mat:"steel",texKey:"corrugated",role:"roof",x:e,y:i+4.25,z:n-1.9,sx:10.8,sy:.28,sz:4.5,gy:1,rotX:.42,color:6049604}),r.addElement({structureId:s,zone:"forest",mat:"steel",texKey:"corrugated",role:"roof",x:e,y:i+4.25,z:n+1.9,sx:10.8,sy:.28,sz:4.5,gy:1,rotX:-.42,color:6049604}),r.addElement({structureId:s,zone:"forest",mat:"brick",texKey:"brick",role:"wall",x:e-3.2,y:i+4.4,z:n-1.5,sx:.8,sy:2.2,sz:.8,gy:1,color:9259578})}const _v=new ne(3066993),vv=new ne(15965202),xv=new ne(15158332);class yv{constructor(t,e,n){this.scene=t,this.textureLib=e,this.qualityConfig=n||{},this.elements=[],this.structures=new Map,this.targetVehicles=[],this.civVehicles=[],this.civPool=null,this.turret=null,this.radarDish=null,this.heatmapEnabled=!1,this.blackout=!1,this.structuresGroup=new ce,this.structuresGroup.name="proving_ground_structures",this.scene.add(this.structuresGroup),this._unitBox=new nt(1,1,1),this._ownedGeoms=[this._unitBox],this._ownedMats=[],this._raycastMeshes=[],this._matCache=new Map,this._litWindowElements=[],this.terrain=new y1(t,e,this.qualityConfig);const s={getHeight:(i,a)=>this.getTerrainHeight(i,a),registerStructure:(i,a)=>this._registerStructure(i,a),addElement:i=>this._addElement(i),elements:this.elements,structures:this.structures};this.urban=V1(t,s,e),this.armorBay=nv(t,s,e),this.bunker=rv(t,s,e),this.forest=pv(t,s,e),this.turret=this.armorBay.turret,this.radarDish=this.bunker.radarDish,this.civPool=this.urban.civPool,this.civVehicles=this.urban.civVehicles,this.targetVehicles=[...this.armorBay.targetVehicles,...this.bunker.targetVehicles],this._computeAllNeighbors(),this._refreshRaycastMeshes(),this.setQuality(this.qualityConfig)}_getElementMaterial(t,e,n,s=!1){const i=`${t||e}_${n||0}_${s?"w":"s"}`;if(this._matCache.has(i))return this._matCache.get(i);let a;const o=e==="glass"||t==="glass",l=e==="steel"||t==="steel_dark"||e==="rha",c={color:n!==void 0?n:16777215,roughness:o?.12:l?.45:.86,metalness:o?.35:l?.68:.06};if(o&&(c.transparent=!0,c.opacity=.62),this.textureLib&&typeof this.textureLib.getMaterial=="function"){const h=this.textureLib.getMaterial(t||"concrete_facade",c);a=h.clone?h.clone():h,n!==void 0&&a.color&&a.color.setHex(n),o&&(a.transparent=!0,a.opacity=.62,a.roughness=.12,a.metalness=.35),s&&a.emissive&&(a.emissive.setHex(16769192),a.emissiveIntensity=.18)}else a=new qt({...c,emissive:s?16769192:0,emissiveIntensity:s?.18:0});return this._ownedMats.push(a),this._matCache.set(i,a),a}_registerStructure(t,e){this.structures.set(t,{id:t,name:e.name||t,zone:e.zone||"urban",center:e.center||{x:0,y:0,z:0},elements:[],initialCount:0,aliveCount:0,collapsed:!1,pancakeCollapse:!!e.pancakeCollapse,undergroundDepthM:e.undergroundDepthM||0,bursterSlabM:e.bursterSlabM||0,overburdenM:e.overburdenM||0,vehicleClass:e.vehicleClass||null,facingYawRad:e.facingYawRad||0})}_addElement(t){const e=this.elements.length,n=!!t.isWindow,s=this._getElementMaterial(t.texKey,t.mat,t.color,n),i=!!t.geometry,a=i?t.geometry:this._unitBox,o=new pt(a,s);o.position.set(t.x,t.y,t.z),i||o.scale.set(t.sx,t.sy,t.sz),t.rotX&&(o.rotation.x=t.rotX),t.rotY&&(o.rotation.y=t.rotY),t.rotZ&&(o.rotation.z=t.rotZ);const l=t.visible!==!1;o.visible=l,o.castShadow=l&&t.mat!=="glass",o.receiveShadow=l,o.userData.elementId=e,o.userData.structureId=t.structureId,this.structuresGroup.add(o);const c=s.color?s.color.clone():new ne(t.color??10066329),h={id:e,structureId:t.structureId,zone:t.zone||"urban",mat:t.mat||"concrete",role:t.role||"wall",mesh:o,pos:{x:t.x,y:t.y,z:t.z},basePos:{x:t.x,y:t.y,z:t.z},baseRot:{x:t.rotX||0,y:t.rotY||0,z:t.rotZ||0},size:{x:t.sx,y:t.sy,z:t.sz},grid:{gx:0,gy:t.gy||0,gz:0},hp:1,alive:!0,baseVisible:l,anchored:!!t.anchored,baseColor:c,losThicknessMm:t.losThicknessMm||0,slopeDeg:t.slopeDeg||0,cookoffGroup:t.cookoffGroup||null,cookoffOrder:t.cookoffOrder||0,neighbors:[],underground:!!t.underground,bursterSlabM:t.bursterSlabM||0,overburdenM:t.overburdenM||0,flammable:!!t.flammable||t.mat==="timber"||t.mat==="fuel"||t.mat==="ammo",burning:!1,burnTimer:0};this.elements.push(h),n&&this._litWindowElements.push(h);const d=this.structures.get(t.structureId);return d&&(d.elements.push(e),d.initialCount++,d.aliveCount++),h}_computeAllNeighbors(){this.structures.forEach(t=>{const e=t.elements;if(!(e.length<=1))for(let n=0;n<e.length;n++){const s=this.elements[e[n]];if(s)for(let i=n+1;i<e.length;i++){const a=this.elements[e[i]];if(!a)continue;const o=Math.abs(s.pos.x-a.pos.x)<=(s.size.x+a.size.x)*.5+.55,l=Math.abs(s.pos.y-a.pos.y)<=(s.size.y+a.size.y)*.5+.55,c=Math.abs(s.pos.z-a.pos.z)<=(s.size.z+a.size.z)*.5+.55;o&&l&&c&&(s.neighbors.push(a.id),a.neighbors.push(s.id))}}})}_refreshRaycastMeshes(){this._raycastMeshes.length=0,this.terrain&&this.terrain.mesh&&this._raycastMeshes.push(this.terrain.mesh);for(let t=0;t<this.elements.length;t++){const e=this.elements[t];e&&e.mesh&&e.baseVisible&&!e.underground&&this._raycastMeshes.push(e.mesh)}for(let t=0;t<this.targetVehicles.length;t++){const e=this.targetVehicles[t];e&&e.rootGroup&&this._raycastMeshes.push(e.rootGroup)}}getTerrainHeight(t,e){return this.terrain.getHeight(t,e)}getTerrainNormal(t,e){return this.terrain.getNormal(t,e)}applyCrater(t,e,n,s,i=.5,a=null,o=null){return this.terrain.applyCrater(t,e,n,s,i,a,o)}deformRoads(t,e,n,s){return this.terrain.deformRoads(t,e,n,s)}raycastGround(t){return this.terrain.raycast(t)}raycastTerrain(t){return this.terrain.raycast(t)}getRaycastMeshes(){return this._raycastMeshes}getMesh(){return this.terrain.getMesh()}isBlockedByTerrain(t,e,n,s,i,a){return this.terrain.isBlockedByTerrain(t,e,n,s,i,a)}setBlackout(t){this.blackout=!!t,this.urban.setBlackout(this.blackout);for(let e=0;e<this._litWindowElements.length;e++){const n=this._litWindowElements[e];n&&n.mesh&&n.mesh.material&&n.mesh.material.emissiveIntensity!==void 0&&(n.mesh.material.emissiveIntensity=this.blackout?0:.18)}}getForestData(){return this.forest.getForestData()}updateTreeInstances(){this.forest.updateTreeInstances()}getStreetProps(){return this.urban.streetProps}updateStreetPropInstances(){this.urban.updateStreetPropInstances()}getTargetVehicles(){return this.targetVehicles}getCivVehicles(){return this.civVehicles}updateCivVehicleInstances(){this.urban.updateCivVehicleInstances()}updateElementVisual(t,e){if(!t||!t.mesh||!t.baseVisible)return;const n=t.mesh.material;if(!n||!n.color)return;if(e!==void 0?!!e:this.heatmapEnabled)t.hp>.7?n.color.copy(_v):t.hp>.35?n.color.copy(vv):n.color.copy(xv);else if(t.baseColor&&(n.color.copy(t.baseColor),t.hp<.75)){const i=.45+.55*t.hp;n.color.multiplyScalar(i)}}setHeatmap(t){this.heatmapEnabled=!!t;for(let e=0;e<this.elements.length;e++){const n=this.elements[e];n&&n.alive&&n.baseVisible&&this.updateElementVisual(n,this.heatmapEnabled)}}getStructureStates(){const t=[];return this.structures.forEach(e=>{t.push({id:e.id,name:e.name,zone:e.zone,aliveCount:e.aliveCount,initialCount:e.initialCount,pctIntact:e.initialCount?Math.round(e.aliveCount/e.initialCount*100):100,collapsed:e.collapsed,vehicleClass:e.vehicleClass})}),t}getZonePreset(t){return ph[t]||ph.urban}setQuality(t){this.qualityConfig=t||{},this.forest.setQuality(this.qualityConfig);const e=this.qualityConfig.shadowsEnabled!==!1;for(let n=0;n<this.elements.length;n++){const s=this.elements[n];s&&s.mesh&&s.baseVisible&&s.mat!=="glass"&&(s.mesh.castShadow=e)}}update(t){this.terrain.update(t),this.urban.update(t),this.armorBay.update(t),this.bunker.update(t),this.forest.update(t)}reset(){this.terrain.reset();for(let t=0;t<this.elements.length;t++){const e=this.elements[t];e&&(e.alive=!0,e.hp=1,e.burning=!1,e.burnTimer=0,e.pos.x=e.basePos.x,e.pos.y=e.basePos.y,e.pos.z=e.basePos.z,e.mesh&&(e.mesh.visible=e.baseVisible,e.mesh.position.set(e.basePos.x,e.basePos.y,e.basePos.z),e.mesh.rotation.set(e.baseRot.x,e.baseRot.y,e.baseRot.z),this.updateElementVisual(e,this.heatmapEnabled)))}this.structures.forEach(t=>{t.aliveCount=t.initialCount,t.collapsed=!1}),this.setBlackout(!1),this.urban.reset(),this.armorBay.reset(),this.bunker.reset(),this.forest.reset()}dispose(){this.terrain.dispose(),this.urban.dispose(),this.armorBay.dispose(),this.bunker.dispose(),this.forest.dispose(),this._ownedGeoms.forEach(t=>t.dispose()),this._ownedMats.forEach(t=>t.dispose()),this._ownedGeoms.length=0,this._ownedMats.length=0,this._matCache.clear(),this.structuresGroup.parent&&this.structuresGroup.parent.remove(this.structuresGroup)}}const Vs=320,Mv=12,Rh=9.81,xi=-380,rs=5,Rn=152,ro=10,Dn=-500,un=12.5,Ke=80,bv=.4,wv=18,yi={x0:146,x1:214,z0:144,z1:176,slab:3,over:4.5},Sv=[[160,160],[180,160],[200,160]],Tv={glass:10080224,timber:9134649,brick:10110517,cmu:9343374,concrete:10657946,rc_heavy:8553602,steel:5397091,rha:4541767,fuel:12735531,ammo:6121792},Dh={column:1,wall:1,pier:1,truss:1},Ev={forest_watchtower:1,bunker_guard_tower_1:1,bunker_guard_tower_2:1},Av={armor_plate_100:"plate_100",armor_plate_250:"plate_250",armor_plate_400:"plate_400"},Te=(r,t,e)=>r<t?t:r>e?e:r,$e=r=>(Math.random()-.5)*r;function Ih(r){return r&&typeof r=="object"?{maxDebris:Te(Number(r.maxDebris)||220,40,Vs),maxFireEmitters:Te(Number(r.maxFireEmitters)||48,12,80),shadowsEnabled:r.shadowsEnabled!==!1}:r==="low"||r==="perf"?{maxDebris:100,maxFireEmitters:24,shadowsEnabled:!1}:r==="medium"?{maxDebris:140,maxFireEmitters:32,shadowsEnabled:!0}:r==="ultra"?{maxDebris:320,maxFireEmitters:64,shadowsEnabled:!0}:{maxDebris:220,maxFireEmitters:48,shadowsEnabled:!0}}class Cv{constructor(t,e,n,s,i){this.scene=t,this.world=e,this.vfx=n,this.audio=s;const a=Ih(i);this.maxDebris=a.maxDebris,this.maxFireEmitters=a.maxFireEmitters,this.shadowsEnabled=a.shadowsEnabled,this.heatmapEnabled=!1,this.occGrid=new Uint8Array(Rn*Rn*ro),this.occDirty=!0;const o=Ke*Ke;this.fireFuel=new Float32Array(o),this.fireHeat=new Float32Array(o),this.fireBurning=new Uint8Array(o),this.fireBurnTime=new Float32Array(o),this.fireBurned=new Uint8Array(o),this.fireTimer=0,this.fireCrackleTimer=0,this.floorInitialSupports=new Map,this._turretOrigins=new Map,this._blackout=!1,this._tunnelHit=!1,this._toppled=new Set,this._pancaked=new Set,this._cookSet=new Set,this._cookedTV=new Set,this._cookedCiv=new Set,this.cookoffQueue=[],this.toppleAnimations=[],this.pancakeAnimations=[],this.tossedTurrets=[],this.probes=[],this.probeGroup=null,this.lastDetEvent=null,this.craterCount=0,this.roadsFractured=0,this.treesSnapped=0,this.carsDestroyed=0,this.turretsTossed=0,this._dm=new Pe,this._col=new ne,this._v=new G,this._pGeos=[],this._pMats=[],this.debrisPool=[],this.debrisCursor=0,this.activeDebrisCount=0,this.debrisMesh=null,this._initDebris(),this._initProbes(),this._cacheSupports(),this._cacheTurretOrigins(),this._seedFuel(),this.rebuildOcclusion()}_els(){return this.world&&this.world.elements||[]}_st(t){const e=this.world&&this.world.structures;return e?typeof e.get=="function"?e.get(t)||null:e[t]||null:null}_el(t){const e=this._els();if(t>=0&&t<e.length&&e[t]&&e[t].id===t)return e[t];for(let n=0;n<e.length;n++)if(e[n]&&e[n].id===t)return e[n];return null}_gy(t,e){return this.world?.getTerrainHeight?this.world.getTerrainHeight(t,e):0}_trees(){const t=this.world?.getForestData?this.world.getForestData():null;return t&&Array.isArray(t.trees)?t.trees:[]}_tvs(){return Array.isArray(this.world?.targetVehicles)?this.world.targetVehicles:[]}_civs(){return Array.isArray(this.world?.civVehicles)?this.world.civVehicles:[]}_props(){const t=this.world?.getStreetProps?this.world.getStreetProps():[];return Array.isArray(t)?t:[]}_camDist(t,e,n){const s=this.vfx?.camera?.position||this.audio?.lastCamPos||{x:0,y:0,z:0};return Math.hypot(t-s.x,e-s.y,n-s.z)}_evalBlast(t,e,n,s,i,a,o){return t?Ll(e,i,a,o):zl(n,Math.max(.4,s),a,o)}_hideDebris(t){this.debrisMesh&&(this._dm.position.set(0,-1e3,0),this._dm.rotation.set(0,0,0),this._dm.scale.set(.001,.001,.001),this._dm.updateMatrix(),this.debrisMesh.setMatrixAt(t,this._dm.matrix))}_initDebris(){for(let s=0;s<Vs;s++)this.debrisPool.push({active:!1,x:0,y:-100,z:0,vx:0,vy:0,vz:0,rx:0,ry:0,rz:0,avx:0,avy:0,avz:0,sx:1,sy:1,sz:1,life:0,maxLife:10,settled:!1});const t=new nt(1,1,1),e=new qt({color:16777215,roughness:.88,metalness:.1}),n=new on(t,e,Vs);n.name="destruction_debris_pool",n.castShadow=this.shadowsEnabled,n.receiveShadow=!0,n.frustumCulled=!1,this.debrisMesh=n;for(let s=0;s<Vs;s++)this._hideDebris(s),this._col.setHex(8947848),n.setColorAt(s,this._col);n.instanceMatrix.needsUpdate=!0,n.instanceColor&&(n.instanceColor.needsUpdate=!0),n.count=this.maxDebris,this.scene.add(n)}_initProbes(){this.probeGroup=new ce,this.probeGroup.name="blast_probes",this.scene.add(this.probeGroup),this._pGeos=[new vt(.36,.44,.16,10),new vt(.08,.09,2.4,8),new Al(.28,0),new Cl(.55,.72,24)],this._pMats=[new qt({color:2500909,roughness:.5,metalness:.7}),new qt({color:16041008,emissive:5585664,emissiveIntensity:.35,roughness:.35,metalness:.25}),new Ds({color:16765517,side:Fe})]}_cacheTurretOrigins(){this._turretOrigins.clear(),this._tvs().forEach(t=>{const e=t?.turretGroup;e&&this._turretOrigins.set(t.id,{parent:e.parent||null,vis:e.visible!==!1,px:e.position?.x||0,py:e.position?.y||0,pz:e.position?.z||0,rx:e.rotation?.x||0,ry:e.rotation?.y||0,rz:e.rotation?.z||0})})}_cacheSupports(){this.floorInitialSupports.clear(),this._els().forEach(t=>{if(!t||!t.structureId||!Dh[t.role])return;const e=t.grid?t.grid.gy:0;let n=this.floorInitialSupports.get(t.structureId);n||(n=new Map,this.floorInitialSupports.set(t.structureId,n)),n.set(e,(n.get(e)||0)+1)})}_fIdx(t,e){const n=Math.floor((t-Dn)/un),s=Math.floor((e-Dn)/un);return n<0||n>=Ke||s<0||s>=Ke?-1:s*Ke+n}_seedFuel(){this.fireFuel.fill(0),this.fireHeat.fill(0),this.fireBurning.fill(0),this.fireBurnTime.fill(0),this.fireBurned.fill(0);const t=(e,n,s)=>{const i=this._fIdx(e,n);i>=0&&(this.fireFuel[i]=Math.min(6,this.fireFuel[i]+s))};this._trees().forEach(e=>e&&t(e.x,e.z,.65)),this._els().forEach(e=>{e&&(e.flammable||e.mat==="timber"||e.mat==="fuel"||e.mat==="ammo")&&t(e.pos.x,e.pos.z,e.mat==="fuel"?3.5:e.mat==="ammo"?2.5:1)}),this._civs().forEach(e=>e&&t(e.x,e.z,1.1))}igniteFireAt(t,e,n=1,s=un){const i=Math.max(.2,Number(n)||1),a=Math.max(un*.5,Number(s)||un),o=a*a,l=Te(Math.floor((t-a-Dn)/un),0,Ke-1),c=Te(Math.floor((t+a-Dn)/un),0,Ke-1),h=Te(Math.floor((e-a-Dn)/un),0,Ke-1),d=Te(Math.floor((e+a-Dn)/un),0,Ke-1),u=Te(Math.floor((t-Dn)/un),0,Ke-1),f=Te(Math.floor((e-Dn)/un),0,Ke-1);for(let _=h;_<=d;_++)for(let p=l;p<=c;p++){const g=Dn+(p+.5)*un,x=Dn+(_+.5)*un;if((g-t)**2+(x-e)**2>o&&!(p===u&&_===f))continue;const y=_*Ke+p;this.fireFuel[y]<.25&&(this.fireFuel[y]=.8*i),this.fireHeat[y]=Math.min(5,this.fireHeat[y]+i),this.fireBurned[y]||(this.fireBurning[y]=1)}let m=!1;this._trees().forEach(_=>{_&&!_.burning&&(_.x-t)**2+(_.z-e)**2<=o&&(_.scorched=_.burning=!0,_.burnTimer=0,m=!0)}),m&&this.world?.updateTreeInstances?.()}setQuality(t){const e=Ih(t);this.maxDebris=e.maxDebris,this.maxFireEmitters=e.maxFireEmitters,this.shadowsEnabled=e.shadowsEnabled;let n=0;for(let s=0;s<Vs;s++)s>=this.maxDebris?this.debrisPool[s].active=!1:this.debrisPool[s].active&&n++;if(this.activeDebrisCount=n,this.debrisMesh){this.debrisMesh.castShadow=this.shadowsEnabled,this.debrisMesh.count=this.maxDebris;for(let s=this.maxDebris;s<Vs;s++)this._hideDebris(s);this.debrisMesh.instanceMatrix.needsUpdate=!0}}setHeatmap(t){this.heatmapEnabled=!!t,this.world?.setHeatmap?.(this.heatmapEnabled)}rebuildOcclusion(){const t=this.occGrid;t.fill(0),this.occDirty=!1;const e=ps;this._els().forEach(n=>{if(!n||!n.alive||n.underground||!e[n.mat]||!e[n.mat].solid)return;const s=n.mat==="steel"||n.mat==="rha"?3:n.mat==="concrete"||n.mat==="rc_heavy"?2:1,i=Te(Math.floor((n.pos.x-n.size.x*.5-xi)/rs),0,Rn-1),a=Te(Math.floor((n.pos.x+n.size.x*.5-xi)/rs),0,Rn-1),o=Te(Math.floor((n.pos.y-n.size.y*.5)/rs),0,ro-1),l=Te(Math.floor((n.pos.y+n.size.y*.5)/rs),0,ro-1),c=Te(Math.floor((n.pos.z-n.size.z*.5-xi)/rs),0,Rn-1),h=Te(Math.floor((n.pos.z+n.size.z*.5-xi)/rs),0,Rn-1);for(let d=o;d<=l;d++)for(let u=c;u<=h;u++){const f=(d*Rn+u)*Rn;for(let m=i;m<=a;m++)s>t[f+m]&&(t[f+m]=s)}})}getOcclusionTransmittance(t,e,n,s,i,a,o=1){const l=Te(o,0,1);this.occDirty&&this.rebuildOcclusion();const c=this.world?.isBlockedByTerrain?this.world.isBlockedByTerrain(t,e,n,s,i,a):1,h=1-(1-Te(c,0,1))*l,d=s-t,u=i-e,f=a-n,m=Math.hypot(d,u,f);if(m<=5||l<=.001)return Te(h,.05,1);let _=-1,p=0;for(let g=2.5;g<m-2.5;g+=3){const x=Math.floor((t+d/m*g-xi)/rs),y=Math.floor((e+u/m*g)/rs),v=Math.floor((n+f/m*g-xi)/rs);if(x<0||x>=Rn||y<0||y>=ro||v<0||v>=Rn)continue;const T=(y*Rn+v)*Rn+x;if(T===_)continue;_=T;const b=this.occGrid[T];if(b>0&&(p+=.65*(b===3?1.8:b===2?1.35:1)*l,p>=3.2))break}return Te(h*Math.exp(-p),.05,1)}_spawnDebris(t,e,n,s,i,a,o,l,c,h,d){const u=this.maxDebris;if(u<=0)return;let f=this.debrisCursor%u;for(let _=0;_<u;_++){const p=(this.debrisCursor+_)%u;if(!this.debrisPool[p].active){f=p;break}}this.debrisCursor=(f+1)%u;const m=this.debrisPool[f];m.active||this.activeDebrisCount++,Object.assign(m,{active:!0,x:t,y:e,z:n,vx:s,vy:i,vz:a,rx:Math.random()*6.28,ry:Math.random()*6.28,rz:Math.random()*6.28,avx:$e(8),avy:$e(8),avz:$e(8),sx:Te(o,.2,4.2),sy:Te(l,.15,3.2),sz:Te(c,.2,4.2),life:0,maxLife:d||7.5+Math.random()*5,settled:!1}),this.debrisMesh&&(this._col.setHex(h!==void 0?h:9407622),this.debrisMesh.setColorAt(f,this._col),this.debrisMesh.instanceColor&&(this.debrisMesh.instanceColor.needsUpdate=!0))}_destroyEl(t,e,n,s,i,a,o){if(!t||!t.alive)return!1;t.alive=!1,t.hp=0,t.mesh&&(t.mesh.visible=!1);const l=this._st(t.structureId);l&&(l.aliveCount=Math.max(0,(l.aliveCount||0)-1)),o&&o.add(t.structureId);const c=t.pos.x-e,h=t.pos.y-n+.6,d=t.pos.z-s,u=Math.hypot(c,h,d)||1;if(t.mat==="glass")this.vfx?.spawnGlassShards?.(t.pos.x,t.pos.y,t.pos.z,c/u,h/u,d/u,Math.min(18,6+a*3));else if(t.role!=="vehicle_proxy"){const f=t.baseColor?.getHex?t.baseColor.getHex():Tv[t.mat]||9407622;for(let m=0;m<Math.max(1,a||1);m++){const _=Math.max(2,i*(.45+Math.random()*.7)),p=.4+Math.random()*.55;this._spawnDebris(t.pos.x+$e(Math.min(2,t.size.x*.7)),t.pos.y+$e(Math.min(2,t.size.y*.7)),t.pos.z+$e(Math.min(2,t.size.z*.7)),c/u*_+$e(6),Math.max(1.5,h/u*_+2.5+Math.random()*5),d/u*_+$e(6),Math.min(2.4,Math.max(.35,t.size.x*p*.5)),Math.min(1.6,Math.max(.28,t.size.y*p*.5)),Math.min(2.4,Math.max(.35,t.size.z*p*.5)),f)}}return this._scheduleCookoff(t,e,n,s),!0}_scheduleCookoff(t,e,n,s){if(!t||this._cookSet.has(t.id)||t.mat!=="fuel"&&t.mat!=="ammo"&&!t.cookoffGroup)return;this._cookSet.add(t.id);const i=t.role==="tank"||t.role==="pipe"||t.mat==="fuel",a=t.role==="tank"?45:t.structureId==="urban_gas_station"?30:t.structureId==="bunker_sam_pad"?28:t.role==="pipe"?8:20;if(this.cookoffQueue.push({timer:.14+Math.random()*.2,x:t.pos.x,y:t.pos.y,z:t.pos.z,fx:e,fy:n,fz:s,tnt:a,fuel:i,eid:t.id}),!t.cookoffGroup)return;const o=this._els().filter(h=>h&&h.alive&&h.id!==t.id&&h.cookoffGroup===t.cookoffGroup&&!this._cookSet.has(h.id));o.sort((h,d)=>(h.cookoffOrder||0)-(d.cookoffOrder||0));let l=t,c=.42;o.forEach(h=>{this._cookSet.add(h.id);const d=h.role==="pipe";this.cookoffQueue.push({timer:c,x:h.pos.x,y:h.pos.y,z:h.pos.z,fx:l.pos.x,fy:l.pos.y,fz:l.pos.z,tnt:h.role==="tank"?45:d?8:22,fuel:!0,eid:h.id,pulse:!0}),c+=d?.24:.48,l=h})}_charVehicle(t,e){try{const i=t.raw||t.rootGroup||t.hullGroup;if(i&&typeof i.setDamageState=="function"){i.setDamageState(e||"destroyed");return}if(typeof Oi=="function"&&i){Oi(i,e||"destroyed",this.world?.textureLib);return}}catch{}const n=t.hullGroup||t.rootGroup,s=2498845;n?.traverse&&n.traverse(i=>{i.isMesh&&i.material?.color?.setHex&&i.material.color.setHex(s)})}_tossTurret(t,e,n){if(!t||t.turretTossed)return;t.turretTossed=t.destroyed=t.burning=!0,t.alive=!1,t.hp=0,this.turretsTossed++,this.vfx?.spawnSpallCone?.(t.x,t.y+1.8,t.z,0,1,0,1);const s=t.x-(e!==void 0?e:t.x),i=t.z-(n!==void 0?n:t.z),a=Math.hypot(s,i)||1,o=s/a*(2.5+Math.random()*3)+$e(2),l=i/a*(2.5+Math.random()*3)+$e(2),c=16+Math.random()*12;if(this._charVehicle(t,"turret_toss"),t.turretGroup){const h=t.turretGroup;typeof h.getWorldPosition=="function"?(h.updateWorldMatrix(!0,!1),h.getWorldPosition(this._v)):this._v.set(t.x,t.y+1.8,t.z),h.parent&&h.parent!==this.scene&&(h.parent.remove(h),this.scene.add(h)),h.position.copy(this._v),this.tossedTurrets.push({obj:h,x:this._v.x,y:this._v.y,z:this._v.z,vx:o,vy:c,vz:l,rx:h.rotation?.x||0,ry:h.rotation?.y||0,rz:h.rotation?.z||0,avx:$e(6),avy:$e(5),avz:$e(6),settled:!1,ft:0})}else this._spawnDebris(t.x,t.y+2,t.z,o,c,l,2.4,1,2.8,3683376,14);t.elemIds&&t.elemIds.forEach(h=>{const d=this._el(h);d&&d.alive&&(d.hp=0,d.alive=!1,d.mesh&&(d.mesh.visible=!1))}),this.igniteFireAt(t.x,t.z,1.4,10)}_killVehicle(t,e,n,s){if(!t||t.destroyed)return;t.alive=!1,t.destroyed=t.burning=!0,t.hp=0,this._charVehicle(t,"destroyed"),t.elemIds&&t.elemIds.forEach(a=>{const o=this._el(a);o&&o.alive&&this._destroyEl(o,e,n,s,8,1,null)});const i=Cs[t.vehicleClass];(t.vehicleClass==="sam_tel"||i?.flammableFuel)&&!this._cookedTV.has(t.id)&&(this._cookedTV.add(t.id),this.cookoffQueue.push({timer:.35+Math.random()*.4,x:t.x,y:t.y+1,z:t.z,fx:e,fy:n,fz:s,tnt:t.vehicleClass==="sam_tel"?32:16,fuel:!0})),this.igniteFireAt(t.x,t.z,1.2,8)}_applyThermalFlash(t,e,n,s,i,a,o){const l=this._trees(),c=this._civs();let h=!1,d=!1;s>0?(l.forEach(u=>{if(!u)return;const f=dr(s,Math.hypot(u.x-t,u.y+4-e,u.z-n),i);if(f.fluenceCalCm2<qs.scorchCalCm2)return;const m=f.fluenceCalCm2*this.getOcclusionTransmittance(t,e+1,n,u.x,u.y+4,u.z,o);m>=qs.scorchCalCm2&&!u.scorched&&(u.scorched=!0,h=!0),m>=qs.igniteCalCm2&&(u.stripped=!0,u.burning||(u.burning=!0,u.burnTimer=0),this.igniteFireAt(u.x,u.z,1,12.5),h=!0)}),this._els().forEach(u=>{if(!u||!u.alive||u.underground||!(u.flammable||u.mat==="timber"||u.mat==="fuel"||u.mat==="ammo"))return;const f=dr(s,Math.hypot(u.pos.x-t,u.pos.y-e,u.pos.z-n),i);if(f.fluenceCalCm2<8)return;const m=f.fluenceCalCm2*this.getOcclusionTransmittance(t,e+1,n,u.pos.x,u.pos.y,u.pos.z,o);m>=8&&!u.burning&&(u.burning=!0,u.burnTimer=0,this.igniteFireAt(u.pos.x,u.pos.z,1.1,12.5)),m>=15&&(u.mat==="fuel"||u.mat==="ammo")&&this._scheduleCookoff(u,t,e,n)}),c.forEach(u=>{if(!u)return;const f=dr(s,Math.hypot(u.x-t,u.y+1-e,u.z-n),i);if(f.fluenceCalCm2<12)return;const m=f.fluenceCalCm2*this.getOcclusionTransmittance(t,e+1,n,u.x,u.y+1,u.z,o);m>=12&&(u.charred=u.burning=!0,d=!0,this.igniteFireAt(u.x,u.z,.9,10)),m>=22&&!u.cookedOff&&!this._cookedCiv.has(u.id)&&(this._cookedCiv.add(u.id),u.cookedOff=!0,this.cookoffQueue.push({timer:.4+Math.random()*.5,x:u.x,y:u.y+.8,z:u.z,fx:t,fy:e,fz:n,tnt:10,fuel:!0}))})):a&&(this.igniteFireAt(t,n,1.6,26),l.forEach(u=>{u&&Math.hypot(u.x-t,u.z-n)<=28&&(u.scorched=u.burning=!0,u.burnTimer=0,h=!0)}),c.forEach(u=>{u&&Math.hypot(u.x-t,u.z-n)<=24&&(u.burning=u.charred=!0,d=!0)})),h&&this.world?.updateTreeInstances?.(),d&&this.world?.updateCivVehicleInstances?.()}_checkTunnelDefeat(t,e,n,s,i,a){if(this._tunnelHit||t<yi.x0-10||t>yi.x1+10||n<yi.z0-10||n>yi.z1+10)return;const o=Number(s.penDepthRcM)||0,l=Number(s.penDepthSoilM)||0;if(!(o>0||l>0||(Number(s.buriedDepth)||0)>=4?O_(o,l,yi.slab,yi.over).defeated:i>=3))return;this._tunnelHit=!0,this._els().forEach(d=>{d&&d.alive&&(d.structureId==="bunker_command_tunnel"||d.underground)&&this._destroyEl(d,t,e,n,11,2,a)});const h=this._st("bunker_command_tunnel");h&&(h.collapsed=!0),Sv.forEach(([d,u])=>{const f=this._gy(d,u)+2;this.vfx?.spawnSpallCone?.(d,f,u,0,1,0,1),this.vfx?.spawnFirePlume?.(d,f,u,1.4)})}_processCollapse(t,e,n,s){const i=[];let a=0;return t.forEach(o=>{const l=this._st(o);if(!l)return;const c=Math.max(1,l.initialCount||1),h=(c-(l.aliveCount||0))/c;if(o==="urban_substation"&&!this._blackout&&h>.5&&(this._blackout=!0,this.world?.setBlackout?.(!0),this._props().forEach(T=>{T&&(T.lit=!1)}),this.world?.updateStreetPropInstances?.(),this.vfx?.spawnArcFlash?.(l.center.x,l.center.y+2.5,l.center.z)),Ev[o]&&!this._toppled.has(o)&&h>=.28){this._toppled.add(o);let T=l.center.x-e,b=l.center.z-s;const E=Math.hypot(T,b);E<.1?(T=1,b=0):(T/=E,b/=E);const A=l.center.x,S=l.center.z,w=this._gy(A,S),C=[];l.elements.forEach(U=>{const N=this._el(U);N&&N.alive&&N.mesh&&C.push({elem:N,ox:N.pos.x-A,oy:N.pos.y-w,oz:N.pos.z-S,rx:N.mesh.rotation.x,ry:N.mesh.rotation.y,rz:N.mesh.rotation.z})}),C.length&&this.toppleAnimations.push({px:A,py:w,pz:S,dx:T,dz:b,angle:0,omega:.2,max:1.44,items:C}),l.collapsed||(l.collapsed=!0,i.push(o));return}if(this._toppled.has(o)||this._pancaked.has(o))return;const d=[],u=new Map,f=new Map,m=new Set;if(l.elements.forEach(T=>{const b=this._el(T);if(!b||!b.alive)return;d.push(b),u.set(b.id,b);const E=b.grid?b.grid.gy:0;m.add(E),Dh[b.role]&&f.set(E,(f.get(E)||0)+1)}),!d.length){l.collapsed||(l.collapsed=!0,i.push(o));return}let _=1/0;const p=this.floorInitialSupports.get(o);if(m.size>=2&&p&&p.forEach((T,b)=>{T>=2&&(f.get(b)||0)<Math.ceil(T*.42)&&b<_&&(_=b)}),_<1/0&&(l.pancakeCollapse||o==="urban_parking_garage")){this._pancaked.add(o);const T=this._gy(l.center.x,l.center.z),b=[];d.forEach(E=>{const A=E.grid?E.grid.gy:0;A>=_&&b.push({elem:E,y:E.pos.y,vy:0,delay:(A-_)*.18,ty:T+Math.max(.35,A*.55)})}),b.length&&this.pancakeAnimations.push({timer:0,items:b}),l.collapsed||(l.collapsed=!0,i.push(o));return}const g=new Set,x=new Set,y=[];_<1/0&&d.forEach(T=>(T.grid?T.grid.gy:0)>=_&&g.add(T.id)),d.forEach(T=>{!g.has(T.id)&&(T.anchored||T.underground||T.pos.y-T.size.y*.5<=this._gy(T.pos.x,T.pos.z)+.6)&&(x.add(T.id),y.push(T))});for(let T=0;T<y.length;T++)(y[T].neighbors||[]).forEach(b=>{!x.has(b)&&!g.has(b)&&u.has(b)&&(x.add(b),y.push(u.get(b)))});let v=0;(d.length>1||g.size>0)&&d.forEach(T=>{!x.has(T.id)&&this._destroyEl(T,e,n,s,3.2,1,null)&&(v++,a++)}),(l.aliveCount===0||h>.72&&v>0||_<1/0)&&(l.collapsed||(l.collapsed=!0,i.push(o)))}),a>0&&(this.occDirty=!0,this.audio?.playCollapse?.(this._camDist(e,n,s),Te(a/18,.3,1.5))),{collapsed:i,detached:a}}applyDetonation(t){const e=t||{},n=Number(e.x)||0,s=Number(e.z)||0,i=e.y!==void 0?Number(e.y):this._gy(n,s),a=Math.max(0,Number(e.yieldKt)||0),o=!!e.isNuclear||a>0,l=o?Math.max(1,a*1e6):Math.max(.01,Number(e.tntKg)||1),c=Number(e.hobMeters)||0,h=Number(e.buriedDepth)||0,d=e.isAirburst!==void 0?!!e.isAirburst:c>1,u=e.durationMult!==void 0?Number(e.durationMult):1,f=e.suctionMult!==void 0?Number(e.suctionMult):1,m=e.occlusionWeight!==void 0?Number(e.occlusionWeight):1,_=e.craterMult!==void 0?Number(e.craterMult):1,p=!!e.isIncendiary||e.weaponId==="m825_wp",g=e.weaponId==="m112_c4"||e.weaponId==="satchel_10kg";(!e.isSecondary||!this.lastDetEvent)&&(this.lastDetEvent={weaponId:e.weaponId||"unknown",x:n,y:i,z:s,tntKg:l,yieldKt:a,isNuclear:o,hobMeters:c,buriedDepth:h,isAirburst:d,durationMult:u,suctionMult:f,occlusionWeight:m,craterMult:_}),(o||p)&&this._applyThermalFlash(n,i,s,a,d,p,m);const x=F_(l,c,h,a),y=x.radius*_,v=x.depth*_,T=x.rimHeight*_,b=Math.min(y*1.45,x.ejectaRadius*Math.max(.9,_)),E=!!x.glassed;let A=0,S=0,w=!1;if(y>=.35&&v>=.04&&this.world?.applyCrater){const D=this.world.applyCrater(n,s,y,v,T,b,{glassed:E})||{};if(this.craterCount++,A=D.actualDepth!==void 0?D.actualDepth:v,S=(D.maxRadius!==void 0?D.maxRadius:y)*2,w=!!D.waterExposed,D.roadFractured){const rt=typeof D.roadFractured=="number"?D.roadFractured:1;this.roadsFractured+=rt,this.vfx?.spawnAsphaltChunks?.(n,i+.3,s,Math.min(28,8+rt))}w&&this.vfx?.spawnWaterBurst?.(n,i+.5,s)}const C=o?1200:Math.min(600,Math.max(10,fo(l,.9,c,0)*1.15)),U=C*C,N=this._evalBlast(o,a,l,Math.max(.5,c||.5),0,c,{durationMult:u,suctionMult:f});let L=N.psoKpa,X=N.isKpaMs,O=0,q=0;const k=new Set;this._els().forEach(D=>{if(!D||!D.alive||D.underground||D.role==="vehicle_proxy")return;const rt=D.pos.x-n,dt=D.pos.y-i,ft=D.pos.z-s,Lt=rt*rt+dt*dt+ft*ft;if(Lt>U)return;const st=Math.sqrt(Lt),Mt=this.getOcclusionTransmittance(n,i+.5,s,D.pos.x,D.pos.y,D.pos.z,m),I=this._evalBlast(o,a,l,st,Math.hypot(rt,ft),c,{durationMult:u,suctionMult:f,occlusionFactor:Mt});I.psoKpa>L&&(L=I.psoKpa),I.isKpaMs>X&&(X=I.isKpaMs);let Rt=Iu(I.psoKpa,I.isKpaMs,D.mat);p&&ps[D.mat]?.flammable&&st<30&&(Rt=Math.max(Rt,.85)),!(Rt<.08)&&(D.hp=Math.max(0,D.hp-Rt*.92),(e.isHesh||g&&st<4.5)&&(D.mat==="concrete"||D.mat==="rc_heavy"||D.mat==="rha")&&st>.05&&this.vfx?.spawnSpallCone?.(D.pos.x+rt/st*D.size.x*.5,D.pos.y,D.pos.z+ft/st*D.size.z*.5,rt/st,dt/st,ft/st,e.isHesh?.9:.65),D.hp<=.02||Rt>=1?this._destroyEl(D,n,i,s,Te(Math.sqrt(I.psoKpa)*1.45,3,28),D.mat==="glass"?0:O<50?2:1,k)&&(O++,D.mat==="glass"&&q++):(this.world?.updateElementVisual?.(D,this.heatmapEnabled),(D.mat==="fuel"||D.mat==="ammo"||D.cookoffGroup)&&D.hp<.55&&this._scheduleCookoff(D,n,i,s)))}),this._tvs().forEach(D=>{if(!D||D.destroyed||e.isShapedCharge&&e.directHitVehicleId&&D.id===e.directHitVehicleId)return;const rt=D.x-n,dt=D.y+1-i,ft=D.z-s,Lt=rt*rt+dt*dt+ft*ft;if(Lt>U)return;const st=this.getOcclusionTransmittance(n,i+.5,s,D.x,D.y+1.2,D.z,m),Mt=this._evalBlast(o,a,l,Math.sqrt(Lt),Math.hypot(rt,ft),c,{durationMult:u,suctionMult:f,occlusionFactor:st}),I=Cs[D.vehicleClass]||Cs.truck_mil;Mt.psoKpa>=I.opKillKpa?I.turretTossOnHullPen?this._tossTurret(D,n,s):this._killVehicle(D,n,i,s):Mt.psoKpa>=I.opKillKpa*.45&&(D.hp=Math.max(.1,D.hp-.35*(Mt.psoKpa/I.opKillKpa)))});let H=!1;this._civs().forEach(D=>{if(!D)return;const rt=D.x-n,dt=D.y+.8-i,ft=D.z-s,Lt=rt*rt+dt*dt+ft*ft;if(Lt>U)return;const st=this.getOcclusionTransmittance(n,i+.5,s,D.x,D.y+.9,D.z,m),Mt=this._evalBlast(o,a,l,Math.sqrt(Lt)||1,Math.hypot(rt,ft),c,{durationMult:u,suctionMult:f,occlusionFactor:st});if(!(Mt.psoKpa<ps.glass.psoKpa)){if(D.glassBroken||(D.glassBroken=!0,q++,H=!0),Mt.psoKpa>=8){const I=1/Math.max(1,Math.hypot(rt,ft)),Rt=Te(Math.sqrt(Mt.psoKpa)*1.4,3,26);D.vx=(D.vx||0)+rt*I*Rt,D.vz=(D.vz||0)+ft*I*Rt,D.vy=Math.max(D.vy||0,Te(Rt*.55,2.5,16)),D.avx=(D.avx||0)+$e(6),D.avy=(D.avy||0)+$e(5),D.avz=(D.avz||0)+$e(6),D.active=!0,D.settled=!1,H=!0}Mt.psoKpa>=22&&!D.crushed&&(D.crushed=D.charred=!0,D.hp=0,D.sy=Math.min(D.sy||1,.72),this.carsDestroyed++,H=!0),Mt.psoKpa>=40&&!D.cookedOff&&!this._cookedCiv.has(D.id)&&(this._cookedCiv.add(D.id),D.cookedOff=D.burning=!0,this.cookoffQueue.push({timer:.35+Math.random()*.5,x:D.x,y:D.y+.8,z:D.z,fx:n,fy:i,fz:s,tnt:10,fuel:!0}),this.igniteFireAt(D.x,D.z,1,10))}}),H&&this.world?.updateCivVehicleInstances?.();let K=!1;const W=qs;let j=0;this._trees().forEach(D=>{if(!D||D.snapped)return;const rt=D.x-n,dt=D.y+3-i,ft=D.z-s,Lt=rt*rt+dt*dt+ft*ft;if(Lt>U)return;const st=Math.hypot(rt,ft)||1,Mt=this.getOcclusionTransmittance(n,i+.5,s,D.x,D.y+3,D.z,m),I=this._evalBlast(o,a,l,Math.sqrt(Lt),st,c,{durationMult:u,suctionMult:f,occlusionFactor:Mt});I.psoKpa<W.bendKpa||(D.bendDirX=rt/st,D.bendDirZ=ft/st,I.psoKpa>=W.stripKpa&&(D.stripped=!0),I.psoKpa>=W.snapKpa?(D.snapped=D.stripped=!0,D.bendAngle=1.48,D.hp=0,this.treesSnapped++,j<24&&(this._spawnDebris(D.x,D.y+2.8,D.z,rt/st*(8+Math.random()*8)+$e(4),4+Math.random()*6,ft/st*(8+Math.random()*8)+$e(4),.25,1.3,.25,7032113,6.5),j++)):D.bendAngle=Math.max(D.bendAngle||0,.25+.7*((I.psoKpa-W.bendKpa)/(W.snapKpa-W.bendKpa))),K=!0)}),K&&this.world?.updateTreeInstances?.();let tt=!1;this._props().forEach(D=>{if(!D||D.snapped)return;const rt=D.x-n,dt=D.z-s,ft=Math.hypot(rt,dt)||1,Lt=Math.hypot(ft,D.y+2.5-i);if(Lt>C)return;const st=this.getOcclusionTransmittance(n,i+.5,s,D.x,D.y+2.5,D.z,m);this._evalBlast(o,a,l,Lt,ft,c,{durationMult:u,suctionMult:f,occlusionFactor:st}).psoKpa>=18&&(D.snapped=!0,D.lit=!1,D.tiltX=dt/ft*1.42,D.tiltZ=-(rt/ft)*1.42,tt=!0)}),tt&&this.world?.updateStreetPropInstances?.(),this._checkTunnelDefeat(n,i,s,e,A,k),(O>0||this._tunnelHit)&&(this.occDirty=!0);const Y=this._processCollapse(k,n,i,s);O+=Y.detached,this.occDirty&&this.rebuildOcclusion(),this.probes.forEach(D=>{D.reading=this._probeReading(D,this.lastDetEvent)});const ot=this._camDist(n,i,s);o?this.audio?.playNuclearDetonation?.(a,ot):this.audio?.playDetonation?.(l,ot,{isAirburst:d,isThermobaric:e.weaponId==="foab",isSubterranean:h>.5}),q>0&&this.audio?.playGlassShatter?.(ot);const Z={weaponId:e.weaponId,x:n,y:i,z:s,tntKg:l,yieldKt:a,isNuclear:o,hobMeters:c,buriedDepth:h,isAirburst:d,isThermobaric:e.weaponId==="foab",isSecondary:!!e.isSecondary,craterRadius:y,waterExposed:w,glassed:E,durationMult:u,suctionMult:f,fireballRadiusM:N.fireballRadiusM||0};return o?this.vfx?.spawnNuclearDetonation?.(Z):this.vfx?.spawnDetonation?.(Z),(b>=1.5||o)&&this.vfx?.spawnScorchDecal?.(n,s,o?Math.max(18,(N.fireballRadiusM||18)*1.1):b,E),{peakPsoKpa:L,peakImpulseKpaMs:X,craterDiameter:S,craterDepth:A,destroyedCount:O,collapsedStructures:Y.collapsed,audioDelayAtCam:ot/Ai,thermalFluenceAtCam:o?dr(a,Math.max(1,ot),d).fluenceCalCm2:0,glassed:E}}applyDirectImpact(t){const e=t||{},n=Number(e.x)||0,s=Number(e.y)||0,i=Number(e.z)||0,a=Math.hypot(e.dirX||0,e.dirY||0,e.dirZ||0)||1,o=(e.dirX||0)/a,l=(e.dirY||0)/a,c=(e.dirZ||1)/a,h=Number(e.penMm)||0,d=!!e.isHesh,u=e.penMode||(d?"hesh":e.isShapedCharge?"ce":"ke"),f=Number(e.tntKg)||0,m=this._camDist(n,s,i),_=()=>f>.02?this.applyDetonation({weaponId:e.weaponId||"direct_hit",x:n,y:s,z:i,tntKg:f,hobMeters:0,isShapedCharge:!!e.isShapedCharge,isHesh:d,penMm:h}):null;for(const v of this._tvs()){if(!v)continue;const T=e.mesh&&(e.mesh===v.turretGroup||e.mesh.parent===v.turretGroup);if(!(e.vehicleId&&v.id===e.vehicleId||T||e.mesh&&(e.mesh===v.hullGroup||e.mesh.parent===v.hullGroup)||Math.hypot(v.x-n,v.z-i)<=4.4&&Math.abs(v.y+1.4-s)<=2.9))continue;let E="front",A=0;if(l<-.62)E="top",A=Math.acos(Te(-l,0,1));else{const C=Number(v.yawRad)||0,U=-(Math.cos(C)*o-Math.sin(C)*c)/Math.max(1e-4,Math.hypot(o,c));E=U>.65?"front":U<-.65?"rear":"side",A=Math.acos(Te(E==="side"?Math.sqrt(Math.max(0,1-U*U)):Math.abs(U),0,1))}const S=lh(v.vehicleClass,e.facing||E,e.angleRad!==void 0?e.angleRad:A,h,u,e.isHull!==void 0?e.isHull:!T&&s-v.y<1.9);let w=S.outcome;return w==="no_pen"?(this.vfx?.spawnSpallCone?.(n,s,i,-o*.6,.7,-c*.6,.3),this.audio?.playArmorRicochet?.(m)):(this.vfx?.spawnSpallCone?.(n+o*2.2,s+l*.4,i+c*2.2,o,l,c,S.spallSeverity),this.audio?.playArmorPenetration?.(m),v.hp=Math.max(0,v.hp-(w==="partial_pen"?.35:.85)),w==="turret_toss"||v.hp<=0&&Cs[v.vehicleClass]?.turretTossOnHullPen?(this._tossTurret(v,n-o*5,i-c*5),w="turret_toss"):v.hp<=0&&(this._killVehicle(v,n,s,i),w="catastrophic_kill")),{hitVehicleId:v.id,hitElementId:null,penetrated:S.ratio>=1,ratio:S.ratio,spallSeverity:S.spallSeverity,outcome:w,detonation:_()}}for(const v of this._civs())if(!(!v||Math.hypot(v.x-n,v.z-i)>3.2||Math.abs(v.y+.9-s)>2.3))return v.crushed||this.carsDestroyed++,v.crushed=v.charred=v.glassBroken=v.burning=!0,v.hp=0,v.active=!0,v.settled=!1,v.vx=(v.vx||0)+o*8,v.vy=(v.vy||0)+4,v.vz=(v.vz||0)+c*8,this.world?.updateCivVehicleInstances?.(),this.audio?.playArmorPenetration?.(m),this.igniteFireAt(v.x,v.z,1,8),{hitCivId:v.id,hitElementId:null,penetrated:!0,ratio:10,spallSeverity:.7,outcome:"catastrophic_kill",detonation:_()};const p=this._els();let g=e.element||(e.elementId!==void 0&&e.elementId!==null?this._el(e.elementId):null);if(!g&&e.mesh&&(g=p.find(v=>v&&v.alive&&v.mesh===e.mesh)||null),!g){let v=2.5;p.forEach(T=>{if(!T||!T.alive||T.role==="vehicle_proxy")return;const b=Math.hypot(T.pos.x-n,T.pos.y-s,T.pos.z-i)-Math.max(T.size.x,T.size.y,T.size.z)*.45;b<v&&(v=b,g=T)})}const x=new Set;let y={penetrated:!1,ratio:0,spallSeverity:0,outcome:"no_pen"};if(g&&g.alive){const v=Av[g.structureId]||(g.structureId==="armor_pillbox"?"pillbox_rc":null);if(v||g.losThicknessMm>0||g.mat==="rha"||g.role==="armor"){if(v){const T=lh(v,"front",0,h,u,!0);y={penetrated:T.ratio>=1,ratio:T.ratio,spallSeverity:T.spallSeverity,outcome:T.outcome}}else{const T=U_(g.losThicknessMm||200,h);y={...T,outcome:T.penetrated?"pen":T.ratio>=.85?"partial_pen":"no_pen"}}if(y.penetrated||d||y.outcome==="partial_pen"){const T=Math.max(g.size.x,g.size.z)*.6+.3;this.vfx?.spawnSpallCone?.(n+o*T,s+l*.3,i+c*T,o,l,c,d?.95:y.spallSeverity),this.audio?.playArmorPenetration?.(m),g.hp=Math.max(0,g.hp-(y.penetrated?.65:.35)),g.hp<=.05?(this._destroyEl(g,n-o*2,s-l*2,i-c*2,12,3,x),y.outcome="catastrophic_kill"):this.world?.updateElementVisual?.(g,this.heatmapEnabled)}else this.vfx?.spawnSpallCone?.(n,s,i,-o*.6,.7,-c*.6,.3),this.audio?.playArmorRicochet?.(m),g.hp=Math.max(.05,g.hp-.1*y.ratio)}else g.hp=Math.max(0,g.hp-(h>50?1:Math.max(.45,h/100))),g.hp<=.05?this._destroyEl(g,n-o*1.5,s-l*1.5,i-c*1.5,9,2,x):this.world?.updateElementVisual?.(g,this.heatmapEnabled)}return x.size&&(this.occDirty=!0,this._processCollapse(x,n,s,i),this.rebuildOcclusion()),{hitElementId:g?g.id:null,penetrated:y.penetrated,ratio:y.ratio,spallSeverity:y.spallSeverity,outcome:y.outcome,detonation:_()}}_probeReading(t,e){const n=qs,s=(h,d)=>{const u=Cs[h];return d>=u.opKillKpa?u.turretTossOnHullPen?"TURRET_TOSS":"KILL":d>=u.opKillKpa*.5?"DAMAGED":"INTACT"};if(!e)return{id:t.id,x:t.x,y:t.y,z:t.z,range:0,slantRange:0,Z:0,occlusionFactor:1,psoKpa:0,prKpa:0,isKpaMs:0,taSec:0,tdSec:0,pNegKpa:0,tNegSec:0,thermalFluenceCalCm2:0,model:"swisdak_1994",outcomes:ah(0,0),treeOutcome:"INTACT",vehicleOutcomes:{mbt_m1a2:"INTACT",mbt_t72:"INTACT",ifv_bmp:"INTACT",civ_vehicle:"INTACT"},waveform:oh({},64)};const i=Math.hypot(t.x-e.x,t.z-e.z),a=Math.hypot(i,t.y+1.1-e.y),o=this.getOcclusionTransmittance(e.x,e.y+.5,e.z,t.x,t.y+1.1,t.z,e.occlusionWeight!==void 0?e.occlusionWeight:1),l=this._evalBlast(e.isNuclear||e.yieldKt>0,e.yieldKt,e.tntKg,Math.max(.2,a),i,e.hobMeters||0,{durationMult:e.durationMult||1,suctionMult:e.suctionMult||1,occlusionFactor:o}),c=l.thermalFluenceCalCm2||0;return{id:t.id,x:t.x,y:t.y,z:t.z,range:a,slantRange:a,horizRange:i,Z:l.Z,occlusionFactor:o,psoKpa:l.psoKpa,prKpa:l.prKpa,isKpaMs:l.isKpaMs,taSec:l.taSec,tdSec:l.tdSec,pNegKpa:l.pNegKpa,tNegSec:l.tNegSec,thermalFluenceCalCm2:c,model:l.model,outcomes:ah(l.psoKpa,l.isKpaMs),treeOutcome:l.psoKpa>=n.snapKpa?"SNAP":c>=n.igniteCalCm2?"IGNITE":l.psoKpa>=n.stripKpa?"STRIP":l.psoKpa>=n.bendKpa?"BEND":c>=n.scorchCalCm2?"SCORCH":"INTACT",vehicleOutcomes:{mbt_m1a2:s("mbt_m1a2",l.psoKpa),mbt_t72:s("mbt_t72",l.psoKpa),ifv_bmp:s("ifv_bmp",l.psoKpa),civ_vehicle:s("civ_vehicle",l.psoKpa)},waveform:oh(l,64)}}placeProbe(t,e,n){n&&(this.lastDetEvent=n);const s=Number(t)||0,i=Number(e)||0,a=this._gy(s,i);if(this.probes.length>=Mv){const c=this.probes.shift();c?.mesh&&this.probeGroup&&this.probeGroup.remove(c.mesh)}const o=new ce;[[0,0,.08,0],[1,1,1.28,0],[2,1,2.55,0],[3,2,.09,-Math.PI/2]].forEach(([c,h,d,u])=>{const f=new pt(this._pGeos[c],this._pMats[h]);f.position.y=d,u&&(f.rotation.x=u),o.add(f)}),o.position.set(s,a,i),this.probeGroup.add(o);const l={id:Date.now()+Math.floor(Math.random()*1e3),x:s,y:a,z:i,mesh:o,reading:null};return l.reading=this._probeReading(l,this.lastDetEvent),this.probes.push(l),this.audio?.playProbeClick?.(),l.reading}clearProbes(){this.probes.forEach(t=>t.mesh&&this.probeGroup.remove(t.mesh)),this.probes.length=0}getProbes(){return this.probes.map(t=>t.reading)}_stepBody(t,e,n,s){t.vy-=Rh*e,t.x+=t.vx*e,t.y+=t.vy*e,t.z+=t.vz*e,t.rx=(t.rx||0)+(t.avx||0)*e,t.ry=(t.ry||0)+(t.avy||0)*e,t.rz=(t.rz||0)+(t.avz||0)*e;const i=this._gy(t.x,t.z);t.y-n<i&&(t.y=i+n,Math.abs(t.vy)>1.8?(t.vy=-t.vy*s,t.vx*=.58,t.vz*=.58,t.avx*=.55,t.avy*=.55,t.avz*=.55):(t.vy=0,t.vx*=.35,t.vz*=.35,t.avx*=.3,t.avy*=.3,t.avz*=.3,Math.hypot(t.vx,t.vz)<.3&&(t.settled=!0)))}update(t){const e=Te(Number(t)||0,0,.1);if(e<=0)return;let n=0,s=!1;const i=this.maxDebris;for(let o=0;o<i;o++){const l=this.debrisPool[o];if(!l.active)continue;if((l.life+=e)>=l.maxLife){l.active=!1,this._hideDebris(o),s=!0;continue}if(n++,!l.settled){const h=Math.exp(-.22*e);l.vx*=h,l.vz*=h,this._stepBody(l,e,l.sy*.5,.34)}const c=l.life>l.maxLife-1.5?Math.max(.01,(l.maxLife-l.life)/1.5):1;this._dm.position.set(l.x,l.y,l.z),this._dm.rotation.set(l.rx,l.ry,l.rz),this._dm.scale.set(l.sx*c,l.sy*c,l.sz*c),this._dm.updateMatrix(),this.debrisMesh.setMatrixAt(o,this._dm.matrix),s=!0}this.activeDebrisCount=n,s&&this.debrisMesh&&(this.debrisMesh.count=i,this.debrisMesh.instanceMatrix.needsUpdate=!0),this.tossedTurrets.forEach(o=>{o.settled||(this._stepBody(o,e,.5,.28),o.obj?.position&&o.obj.position.set(o.x,o.y,o.z),o.obj?.rotation&&o.obj.rotation.set(o.rx,o.ry,o.rz),(o.ft-=e)<=0&&(o.ft=.08,this.vfx?.spawnTurretTossFire?.(o.x,o.y,o.z)))});let a=!1;this._civs().forEach(o=>{o&&o.active&&!o.settled&&(this._stepBody(o,e,0,.28),o.settled&&(o.active=!1),a=!0)}),a&&this.world?.updateCivVehicleInstances?.();for(let o=this.cookoffQueue.length-1;o>=0;o--){const l=this.cookoffQueue[o];if((l.timer-=e)>0)continue;this.cookoffQueue.splice(o,1),this.audio?.playCookoffPop?.(this._camDist(l.x,l.y,l.z));const c=l.eid!==void 0?this._el(l.eid):null;c&&c.alive&&(this._destroyEl(c,l.x,l.y,l.z,10,2,null),this.occDirty=!0),this.igniteFireAt(l.x,l.z,1.2,12),this.applyDetonation({weaponId:l.fuel?"cookoff_fuel":"cookoff_ammo",isSecondary:!0,x:l.x,y:l.y,z:l.z,tntKg:l.tnt,hobMeters:0,durationMult:l.fuel?1.4:1,suctionMult:l.fuel?1.3:1,occlusionWeight:1,craterMult:.45})}for(let o=this.toppleAnimations.length-1;o>=0;o--){const l=this.toppleAnimations[o];l.omega+=1.45*e,l.angle+=l.omega*e;const c=Math.cos(l.angle),h=Math.sin(l.angle),d=-l.dz,u=l.dx;if(l.items.forEach(f=>{const m=f.elem;if(!m||!m.alive||!m.mesh)return;const _=f.ox*l.dx+f.oz*l.dz,p=f.ox*d+f.oz*u;m.pos.x=l.px+(_*c+f.oy*h)*l.dx+p*d,m.pos.y=l.py+(-_*h+f.oy*c),m.pos.z=l.pz+(_*c+f.oy*h)*l.dz+p*u,m.mesh.position.set(m.pos.x,m.pos.y,m.pos.z),m.mesh.rotation.set(f.rx+l.dz*l.angle,f.ry,f.rz-l.dx*l.angle)}),l.angle>=l.max){this.toppleAnimations.splice(o,1);const f=l.px+l.dx*12,m=l.pz+l.dz*12,_=this._gy(f,m);l.items.forEach(p=>this._destroyEl(p.elem,f,_,m,6.5,2,null)),this.occDirty=!0,this.audio?.playCollapse?.(this._camDist(f,_,m),1.1)}}for(let o=this.pancakeAnimations.length-1;o>=0;o--){const l=this.pancakeAnimations[o];l.timer+=e;let c=!0;if(l.items.forEach((h,d)=>{const u=h.elem;if(!(!u||!u.alive)){if(l.timer<h.delay){c=!1;return}h.y>h.ty&&(h.vy-=Rh*1.15*e,h.y=Math.max(h.ty,h.y+h.vy*e),u.pos.y=h.y,u.mesh?.position&&(u.mesh.position.y=h.y),h.y>h.ty?c=!1:d%6===0&&this.vfx?.spawnFirePlume?.(u.pos.x,u.pos.y,u.pos.z,.5))}}),c){this.pancakeAnimations.splice(o,1),l.items.forEach(d=>d.elem?.alive&&d.elem.role!=="slab"&&this._destroyEl(d.elem,d.elem.pos.x,d.elem.pos.y,d.elem.pos.z,3,0,null)),this.occDirty=!0;const h=l.items[0]?.elem;h&&this.audio?.playCollapse?.(this._camDist(h.pos.x,4,h.pos.z),1.4)}}if((this.fireTimer+=e)>=bv){const o=this.fireTimer;this.fireTimer=0;const l=[];let c=0,h=0;const d=this.fireBurning,u=this.fireBurned,f=this.fireBurnTime,m=this.fireHeat,_=this.fireFuel;for(let p=0;p<Ke;p++)for(let g=0;g<Ke;g++){const x=p*Ke+g;if(!d[x])continue;if(c++,(f[x]+=o)>=wv){d[x]=0,u[x]=1,m[x]=0;continue}if(h<this.maxFireEmitters&&(x+Math.floor(f[x]*2)&1)===0){const v=Dn+(g+.5)*un,T=Dn+(p+.5)*un;this.vfx?.spawnFirePlume?.(v,this._gy(v,T)+.6,T,Math.min(1.5,.6+_[x]*.25)),h++}const y=o*(.45+.18*m[x]);g>0&&l.push(x-1,y),g<Ke-1&&l.push(x+1,y),p>0&&l.push(x-Ke,y),p<Ke-1&&l.push(x+Ke,y)}for(let p=0;p<l.length;p+=2){const g=l[p];!d[g]&&!u[g]&&_[g]>=.35&&(m[g]+=l[p+1])>=1&&(d[g]=1)}if(c>0){(this.fireCrackleTimer+=o)>=1.1&&(this.fireCrackleTimer=0,this.audio?.playFireCrackle?.(Te(c/20,.2,1)));let p=!1;this._trees().forEach(g=>{if(g&&!g.burning&&!g.snapped){const x=this._fIdx(g.x,g.z);x>=0&&d[x]&&(g.scorched=g.burning=!0,g.burnTimer=0,p=!0)}}),p&&this.world?.updateTreeInstances?.()}}}getFireStats(){let t=0,e=0;for(let n=0;n<this.fireBurning.length;n++)this.fireBurning[n]?t++:this.fireBurned[n]&&e++;return{burningCells:t,burnedCells:e}}getForestStats(){return this.world?.getForestData?this.world.getForestData().getStats():{total:0,intact:0,scorched:0,stripped:0,bent:0,snapped:0,burning:0}}getVehicleStates(){const t=[];return this._tvs().forEach(e=>e&&t.push({id:e.id,kind:"military",vehicleClass:e.vehicleClass,x:e.x,y:e.y,z:e.z,hp:e.hp,alive:e.alive,destroyed:e.destroyed,turretTossed:!!e.turretTossed,burning:!!e.burning,turretPos:e.turretGroup?[e.turretGroup.position.x,e.turretGroup.position.y,e.turretGroup.position.z]:null})),this._civs().forEach(e=>e&&t.push({id:e.id,kind:e.kind||"civ",vehicleClass:"civ_vehicle",x:e.x,y:e.y,z:e.z,hp:e.hp,alive:!e.crushed&&e.hp>0,crushed:!!e.crushed,charred:!!e.charred,glassBroken:!!e.glassBroken,burning:!!e.burning,cookedOff:!!e.cookedOff})),t}getActiveDebrisCount(){return this.activeDebrisCount}getStats(){const t=this._els();let e=0,n=0;for(let o=0;o<t.length;o++){const l=t[o];!l||l.role==="vehicle_proxy"||(e++,l.alive||n++)}let s=0,i=0;const a=this.world?.structures;if(a){const o=l=>{l&&(s++,l.collapsed&&i++)};typeof a.forEach=="function"?a.forEach(o):Object.keys(a).forEach(l=>o(a[l]))}return{destroyedElements:n,totalElements:e,pctDestroyed:e?n/e*100:0,collapsedCount:i,totalStructures:s,activeDebris:this.activeDebrisCount,activeCookoffs:this.cookoffQueue.length,craterCount:this.craterCount,burningCells:this.getFireStats().burningCells,treesSnapped:this.treesSnapped,carsDestroyed:this.carsDestroyed,turretsTossed:this.turretsTossed,roadsFractured:this.roadsFractured}}reset(){for(let t=0;t<Vs;t++)this.debrisPool[t].active=!1,this.debrisPool[t].settled=!1,this._hideDebris(t);this.debrisMesh&&(this.debrisMesh.instanceMatrix.needsUpdate=!0),this.activeDebrisCount=0,this.debrisCursor=0,this.tossedTurrets.forEach(t=>{if(t.obj)for(const[e,n]of this._turretOrigins.entries()){const s=this._tvs().find(i=>i.id===e);s&&s.turretGroup===t.obj&&(n.parent&&t.obj.parent!==n.parent&&n.parent.add(t.obj),t.obj.position.set(n.px,n.py,n.pz),t.obj.rotation.set(n.rx,n.ry,n.rz),t.obj.visible=n.vis)}}),this.tossedTurrets.length=0,this.cookoffQueue.length=0,this.toppleAnimations.length=0,this.pancakeAnimations.length=0,this._toppled.clear(),this._pancaked.clear(),this._cookSet.clear(),this._cookedTV.clear(),this._cookedCiv.clear(),this._blackout=!1,this._tunnelHit=!1,this.lastDetEvent=null,this.craterCount=0,this.roadsFractured=0,this.treesSnapped=0,this.carsDestroyed=0,this.turretsTossed=0,this.clearProbes(),this._seedFuel(),this.occDirty=!0,this.rebuildOcclusion()}dispose(){this.clearProbes(),this.debrisMesh&&(this.debrisMesh.parent&&this.debrisMesh.parent.remove(this.debrisMesh),this.debrisMesh.geometry.dispose(),this.debrisMesh.material.dispose()),this._pGeos.forEach(t=>t.dispose()),this._pMats.forEach(t=>t.dispose()),this._pGeos.length=0,this._pMats.length=0,this.probeGroup?.parent&&this.probeGroup.parent.remove(this.probeGroup)}}const Bl=new G(-.82,.22,-.53).normalize(),mn=`
float bzHash13(vec3 p3) {
  p3 = fract(p3 * 0.1031);
  p3 += dot(p3, p3.zyx + 31.32);
  return fract((p3.x + p3.y) * p3.z);
}

float bzNoise3(vec3 p) {
  vec3 i = floor(p);
  vec3 f = fract(p);
  vec3 u = f * f * (3.0 - 2.0 * f);

  float n000 = bzHash13(i + vec3(0.0, 0.0, 0.0));
  float n100 = bzHash13(i + vec3(1.0, 0.0, 0.0));
  float n010 = bzHash13(i + vec3(0.0, 1.0, 0.0));
  float n110 = bzHash13(i + vec3(1.0, 1.0, 0.0));
  float n001 = bzHash13(i + vec3(0.0, 0.0, 1.0));
  float n101 = bzHash13(i + vec3(1.0, 0.0, 1.0));
  float n011 = bzHash13(i + vec3(0.0, 1.0, 1.0));
  float n111 = bzHash13(i + vec3(1.0, 1.0, 1.0));

  float nx00 = mix(n000, n100, u.x);
  float nx10 = mix(n010, n110, u.x);
  float nx01 = mix(n001, n101, u.x);
  float nx11 = mix(n011, n111, u.x);

  float nxy0 = mix(nx00, nx10, u.y);
  float nxy1 = mix(nx01, nx11, u.y);
  return mix(nxy0, nxy1, u.z);
}

float bzFbm3(vec3 p) {
  float v = 0.0;
  float a = 0.52;
  for (int i = 0; i < 4; i++) {
    v += a * bzNoise3(p);
    p = p * 2.04 + vec3(13.7, 7.3, 19.1);
    a *= 0.49;
  }
  return v;
}

float bzFbm3Fast(vec3 p) {
  float v = 0.0;
  float a = 0.55;
  for (int i = 0; i < 3; i++) {
    v += a * bzNoise3(p);
    p = p * 2.07 + vec3(11.3, 5.9, 17.7);
    a *= 0.48;
  }
  return v;
}

float bzHash12(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

float bzNoise2(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  float a = bzHash12(i);
  float b = bzHash12(i + vec2(1.0, 0.0));
  float c = bzHash12(i + vec2(0.0, 1.0));
  float d = bzHash12(i + vec2(1.0, 1.0));
  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}

float bzFbm2(vec2 p) {
  float v = 0.0;
  float a = 0.53;
  mat2 r = mat2(0.8, 0.6, -0.6, 0.8);
  for (int i = 0; i < 4; i++) {
    v += a * bzNoise2(p);
    p = r * p * 2.05 + vec2(4.7, 9.2);
    a *= 0.48;
  }
  return v;
}

vec3 bzSafeNormalize(vec3 v, vec3 fallback) {
  float lenSq = dot(v, v);
  if (lenSq < 1e-8) return fallback;
  return v * inversesqrt(lenSq);
}

// Physically inspired blackbody temperature ramp (clamped HDR peaks to prevent whiteout):
// 0.0 soot -> 0.25 deep crimson -> 0.55 vivid orange -> 0.82 gold -> 1.0+ brief hot core
vec3 bzBlackbody(float t) {
  t = clamp(t, 0.0, 1.15);
  vec3 soot = vec3(0.035, 0.03, 0.028);
  vec3 crimson = vec3(0.48, 0.05, 0.01);
  vec3 orange = vec3(1.55, 0.38, 0.04);
  vec3 yellow = vec3(2.2, 1.25, 0.28);
  vec3 whiteHot = vec3(2.6, 2.0, 1.1);

  vec3 col = mix(soot, crimson, smoothstep(0.02, 0.28, t));
  col = mix(col, orange, smoothstep(0.24, 0.56, t));
  col = mix(col, yellow, smoothstep(0.52, 0.82, t));
  col = mix(col, whiteHot, smoothstep(0.76, 1.12, t));
  return col;
}
`,Pv=`
uniform float uTime;
uniform float uProgress;
uniform float uTemp;
uniform float uSeed;

varying vec3 vObjNormal;
varying vec3 vWorldNormal;
varying vec3 vWorldPos;
varying vec3 vObjPos;
varying float vDisp;

${mn}

void main() {
  vec3 nrm = bzSafeNormalize(normal, vec3(0.0, 1.0, 0.0));
  vec3 p = position;

  float pLen = max(length(p), 1e-4);
  vec3 dir = p / pLen;

  // Rolling buoyant convection rising upward in object space
  float rise = uTime * 1.15 + uProgress * 2.4;
  vec3 seedOff = vec3(uSeed * 17.3, uSeed * 9.1, uSeed * 23.7);
  vec3 sampleP = dir * 2.15 + vec3(0.0, -rise * 0.55, 0.0) + seedOff;

  float n1 = bzFbm3Fast(sampleP);
  float n2 = bzFbm3Fast(sampleP * 2.1 + vec3(3.2, -rise * 0.85, 5.1));
  float billowing = (n1 * 0.72 + n2 * 0.38) - 0.45;

  // More dramatic lobes as fireball expands and cools
  float amp = mix(0.14, 0.34, clamp(uProgress * 1.15, 0.0, 1.0));
  float disp = billowing * amp;

  vec3 displaced = p + dir * (disp * pLen);
  vDisp = clamp(billowing + 0.45, 0.0, 1.0);
  vObjPos = dir;
  vObjNormal = nrm;

  vec4 worldPos = modelMatrix * vec4(displaced, 1.0);
  vWorldPos = worldPos.xyz;
  vWorldNormal = bzSafeNormalize(mat3(modelMatrix) * nrm, vec3(0.0, 1.0, 0.0));

  gl_Position = projectionMatrix * viewMatrix * worldPos;
}
`,Rv=`
uniform float uTime;
uniform float uProgress;
uniform float uTemp;
uniform float uSeed;

varying vec3 vObjNormal;
varying vec3 vWorldNormal;
varying vec3 vWorldPos;
varying vec3 vObjPos;
varying float vDisp;

${mn}

void main() {
  float prog = clamp(uProgress, 0.0, 1.0);
  float temp = clamp(uTemp, 0.0, 1.6);

  vec3 V = bzSafeNormalize(cameraPosition - vWorldPos, vec3(0.0, 0.0, 1.0));
  vec3 N = bzSafeNormalize(vWorldNormal, vec3(0.0, 1.0, 0.0));
  float ndotv = clamp(abs(dot(N, V)), 0.0, 1.0);
  float fresnel = pow(max(1.0 - ndotv, 0.0), 2.15);

  // Dual-layer turbulent convection
  float rise = uTime * 1.45 + prog * 3.1;
  vec3 seedOff = vec3(uSeed * 19.7, uSeed * 11.3, uSeed * 7.9);
  vec3 q = vObjPos * 2.85 + vec3(0.0, -rise * 0.68, 0.0) + seedOff;
  float warp = bzFbm3Fast(q);
  float turb = bzFbm3(q * 1.65 + vec3(warp * 1.35, -rise * 0.45, warp * 0.85));
  float fine = bzNoise3(q * 5.2 + vec3(0.0, -rise * 1.4, 2.3));

  float cell = clamp(turb * 0.66 + fine * 0.24 + vDisp * 0.32 - 0.10, 0.0, 1.0);

  // High-contrast cellular dark-soot outer lobes occluding blazing orange inner crevices
  float sootCrust = smoothstep(0.36, 0.64, cell) * smoothstep(0.08, 0.30, prog);
  float creviceMask = 1.0 - smoothstep(0.22, 0.68, cell);
  float coreBoost = pow(ndotv, 0.9) * 0.22;

  float heatBase = temp * (1.02 - prog * 0.88);
  float temperature = heatBase * (0.28 + 0.82 * creviceMask + coreBoost) + (1.0 - prog) * 0.10;

  // Brief early flash without blowing out the whole fireball
  float earlyFlash = pow(max(1.0 - prog * 9.0, 0.0), 2.0) * 0.42;
  temperature += earlyFlash;

  vec3 col = bzBlackbody(temperature);

  // Subtle fiery orange Fresnel rim only while hot and un-occluded by soot crust
  float rimGlow = fresnel * smoothstep(0.05, 0.55, heatBase) * (1.0 - sootCrust * 0.82);
  col += mix(vec3(0.85, 0.22, 0.02), vec3(1.55, 0.65, 0.12), clamp(temperature * 0.6, 0.0, 1.0)) * rimGlow * 0.45;

  // High-contrast dark-soot outer lobes occluding blazing orange crevices (stronger after prog > 0.14)
  vec3 sootCol = vec3(0.055, 0.048, 0.044);
  float sootMix = clamp(
    sootCrust * (0.58 + 0.40 * smoothstep(0.14, 0.58, prog))
    + smoothstep(0.42, 0.92, prog) * smoothstep(0.28, 0.65, cell) * 0.55,
    0.0, 0.94
  );
  col = mix(col, sootCol, sootMix);

  // Eroding alpha near end of life
  float erodeThreshold = smoothstep(0.52, 1.0, prog) * 0.92;
  float alpha = smoothstep(erodeThreshold - 0.14, erodeThreshold + 0.16, 1.0 - cell * 0.78);
  alpha *= (1.0 - smoothstep(0.84, 1.0, prog));
  // Soften silhouette slightly with view grazing
  alpha *= mix(0.65, 1.0, smoothstep(0.0, 0.38, ndotv));

  if (alpha < 0.01) discard;
  gl_FragColor = vec4(col, clamp(alpha, 0.0, 1.0));
}
`;function Dv(){return new Se({vertexShader:Pv,fragmentShader:Rv,uniforms:{uTime:{value:0},uProgress:{value:0},uTemp:{value:1},uSeed:{value:Math.random()*100}},transparent:!0,depthWrite:!1,side:Fe})}const Nu=`
varying vec3 vWorldPos;
varying vec3 vWorldNormal;
varying vec3 vLocalDir;

${mn}

void main() {
  vec3 nrm = bzSafeNormalize(normal, vec3(0.0, 1.0, 0.0));
  vLocalDir = bzSafeNormalize(position, vec3(0.0, 1.0, 0.0));
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWorldPos = wp.xyz;
  vWorldNormal = bzSafeNormalize(mat3(modelMatrix) * nrm, vec3(0.0, 1.0, 0.0));
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`,Iv=`
uniform float uProgress;
uniform float uOpacity;
uniform float uTime;

varying vec3 vWorldPos;
varying vec3 vWorldNormal;
varying vec3 vLocalDir;

${mn}

void main() {
  float prog = clamp(uProgress, 0.0, 1.0);
  float op = clamp(uOpacity, 0.0, 0.22);

  vec3 V = bzSafeNormalize(cameraPosition - vWorldPos, vec3(0.0, 0.0, 1.0));
  vec3 N = bzSafeNormalize(vWorldNormal, vec3(0.0, 1.0, 0.0));
  float ndotv = clamp(abs(dot(N, V)), 0.0, 1.0);

  // Thin refractive-looking Fresnel rim only (no milky interior fill or baseBand)
  float rim = pow(max(1.0 - ndotv, 0.0), 4.5);

  // Subtle radial air compression shimmer along the shell edge
  float elev = clamp(vLocalDir.y, 0.0, 1.0);
  float rippleFreq = mix(26.0, 14.0, prog);
  float ripple = sin(elev * rippleFreq - uTime * 20.0 + prog * 16.0) * 0.5 + 0.5;
  float turb = bzNoise3(vLocalDir * 8.5 + vec3(uTime * 1.4, -uTime * 2.0, prog * 4.5));
  float shimmer = mix(0.72, 1.12, ripple * 0.55 + turb * 0.45);

  // Strictly sub-HDR cool cyan / pale warm refractive edge shimmer (never triggers bloom)
  vec3 coolEdge = vec3(0.58, 0.72, 0.80);
  vec3 warmEdge = vec3(0.80, 0.72, 0.60);
  vec3 col = mix(coolEdge, warmEdge, pow(max(1.0 - prog, 0.0), 2.4) * 0.45);
  col += vec3(0.04, 0.05, 0.06) * sin(ndotv * 18.0);
  col = clamp(col, vec3(0.0), vec3(0.85));

  float fade = (1.0 - smoothstep(0.45, 1.0, prog)) * smoothstep(0.0, 0.04, prog);
  float alpha = clamp(rim * shimmer * fade * op, 0.0, 0.24);

  // Soft ground clipping
  alpha *= smoothstep(0.0, 0.06, vLocalDir.y + 0.02);

  if (alpha < 0.004) discard;
  gl_FragColor = vec4(col, alpha);
}
`;function zv(){return new Se({vertexShader:Nu,fragmentShader:Iv,uniforms:{uProgress:{value:0},uOpacity:{value:.22},uTime:{value:0}},transparent:!0,depthWrite:!1,blending:Ys,side:Fe})}const Tr=`
varying vec2 vUv;
varying vec3 vLocalPos;

void main() {
  vUv = uv;
  vLocalPos = position;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,Lv=`
uniform float uProgress;
uniform float uOpacity;
uniform float uTime;

varying vec2 vUv;
varying vec3 vLocalPos;

${mn}

void main() {
  float prog = clamp(uProgress, 0.0, 1.0);
  float op = clamp(uOpacity, 0.0, 0.42);

  // Works on RingGeometry, CircleGeometry, and PlaneGeometry centered at origin
  vec2 c = vUv * 2.0 - 1.0;
  float r = length(c);
  if (r > 1.02) discard;

  float angle = atan(c.y, c.x);
  vec2 polarP = vec2(cos(angle), sin(angle)) * 3.5;

  // Turbulent trailing dust haze
  float swirl = bzFbm2(polarP * 1.8 + vec2(r * 6.0 - uTime * 2.2, uTime * 0.4));
  float fine = bzNoise2(polarP * 5.5 + vec2(-uTime * 3.4, r * 12.0));

  // Dusty brown/tan Mach-stem leading front
  float lead = smoothstep(0.84, 0.95, r) * (1.0 - smoothstep(0.95, 1.0, r));
  float secondWave = smoothstep(0.70, 0.80, r) * (1.0 - smoothstep(0.80, 0.86, r)) * 0.30;

  // Dusty wake behind the Mach stem
  float wake = smoothstep(0.32, 0.88, r) * (1.0 - smoothstep(0.92, 0.99, r));
  wake *= clamp(swirl * 0.85 + fine * 0.35 - 0.16, 0.0, 1.0);

  float density = clamp(lead * 0.92 + secondWave + wake * 0.72, 0.0, 1.0);
  float fade = smoothstep(0.0, 0.04, prog) * (1.0 - smoothstep(0.45, 1.0, prog));

  // Strictly sub-HDR dusty brown/tan palette (RGB <= 0.82)
  vec3 shockDust = vec3(0.76, 0.68, 0.56);
  vec3 dustCol = mix(vec3(0.36, 0.30, 0.24), vec3(0.64, 0.56, 0.46), fine);
  // Subtle warm sand bounce on very early ring
  dustCol += vec3(0.18, 0.09, 0.03) * pow(max(1.0 - prog, 0.0), 3.0) * lead;

  vec3 col = clamp(mix(dustCol, shockDust, clamp(lead * 0.65 + secondWave * 0.25, 0.0, 1.0)), vec3(0.0), vec3(0.82));
  float alpha = clamp(density * fade * op, 0.0, 0.42);

  if (alpha < 0.004) discard;
  gl_FragColor = vec4(col, alpha);
}
`;function Nv(){return new Se({vertexShader:Tr,fragmentShader:Lv,uniforms:{uProgress:{value:0},uOpacity:{value:.38},uTime:{value:0}},transparent:!0,depthWrite:!1,side:Fe})}const kv=`
uniform float uProgress;
uniform float uTime;

varying vec3 vWorldPos;
varying vec3 vWorldNormal;
varying vec3 vLocalDir;
varying float vNoise;

${mn}

void main() {
  vec3 nrm = bzSafeNormalize(normal, vec3(0.0, 1.0, 0.0));
  vec3 dir = bzSafeNormalize(position, vec3(0.0, 1.0, 0.0));

  float n = bzFbm3Fast(dir * 3.2 + vec3(uTime * 0.25, -uProgress * 1.4, uTime * 0.18));
  float disp = (n - 0.45) * mix(0.04, 0.14, clamp(uProgress, 0.0, 1.0));
  vec3 p = position + nrm * disp * max(length(position), 1.0);

  vNoise = n;
  vLocalDir = dir;
  vec4 wp = modelMatrix * vec4(p, 1.0);
  vWorldPos = wp.xyz;
  vWorldNormal = bzSafeNormalize(mat3(modelMatrix) * nrm, vec3(0.0, 1.0, 0.0));
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`,Fv=`
uniform float uProgress;
uniform float uOpacity;
uniform float uTime;

varying vec3 vWorldPos;
varying vec3 vWorldNormal;
varying vec3 vLocalDir;
varying float vNoise;

${mn}

void main() {
  float prog = clamp(uProgress, 0.0, 1.0);
  float op = clamp(uOpacity, 0.0, 0.38);

  vec3 V = bzSafeNormalize(cameraPosition - vWorldPos, vec3(0.0, 0.0, 1.0));
  vec3 N = bzSafeNormalize(vWorldNormal, vec3(0.0, 1.0, 0.0));
  vec3 sun = bzSafeNormalize(vec3(-0.82, 0.22, -0.53), vec3(0.0, 1.0, 0.0));

  float ndotv = clamp(abs(dot(N, V)), 0.0, 1.0);
  float thickness = mix(0.32, 0.92, pow(max(1.0 - ndotv, 0.0), 1.35));

  // Wispy cloud-like vapor billows
  vec3 q = vLocalDir * 4.4 + vec3(0.0, -prog * 1.2 + uTime * 0.12, uTime * 0.09);
  float f = bzFbm3Fast(q);
  float wisp = clamp(f * 0.72 + vNoise * 0.38, 0.0, 1.0);
  float wispEdge = smoothstep(0.28, 0.76, wisp);

  // Clean bloom in -> hold -> evaporate out
  float bloomIn = smoothstep(0.0, 0.18, prog);
  float evapThreshold = smoothstep(0.38, 1.0, prog) * 0.95;
  float evap = smoothstep(evapThreshold - 0.18, evapThreshold + 0.14, wisp);
  float fadeOut = 1.0 - smoothstep(0.58, 1.0, prog);

  // Strictly sub-HDR late-afternoon sun top-light with cool shadow underside (RGB <= 0.82)
  float sunLit = clamp(dot(N, sun) * 0.55 + 0.45, 0.0, 1.0);
  vec3 shadowCol = vec3(0.46, 0.50, 0.56);
  vec3 litCol = vec3(0.80, 0.78, 0.75);
  vec3 col = clamp(mix(shadowCol, litCol, sunLit * 0.75 + wisp * 0.25), vec3(0.0), vec3(0.82));

  // Gentle ground fade so the dome doesn't look hard-clipped
  float baseFade = smoothstep(0.0, 0.16, vLocalDir.y + 0.02);
  // Extra density band around the crown equator where condensation peaks
  float band = smoothstep(0.08, 0.45, vLocalDir.y) * (1.0 - smoothstep(0.55, 0.96, vLocalDir.y));

  float alpha = bloomIn * evap * fadeOut * thickness * wispEdge * (0.42 + band * 0.52) * baseFade * op;
  alpha = clamp(alpha, 0.0, 0.38);

  if (alpha < 0.004) discard;
  gl_FragColor = vec4(col, alpha);
}
`;function da(){return new Se({vertexShader:kv,fragmentShader:Fv,uniforms:{uProgress:{value:0},uOpacity:{value:.34},uTime:{value:0}},transparent:!0,depthWrite:!1,side:Fe})}const Uv=`
uniform float uTime;
uniform float uAge;
uniform float uCooling;

varying vec3 vWorldPos;
varying vec3 vWorldNormal;
varying vec2 vUv;
varying float vPoloidal;
varying float vBillow;

${mn}

void main() {
  vUv = uv;
  float age = max(uAge, 0.0);

  // Seamless periodic toroidal coordinates (no UV seam!)
  float tau = 6.28318530718;
  float uAng = uv.x * tau;
  float vAng = uv.y * tau;

  // Poloidal roll: scrolls continuously around the torus cross-section!
  // On Three.js TorusGeometry, rolling vAng backward pushes smoke up the inner throat,
  // over the top crown, and down the outer rim.
  float rollSpeed = mix(0.68, 0.16, clamp(uCooling, 0.0, 1.0));
  float vRolled = vAng - (uTime * rollSpeed + age * 0.22);

  // 4D-like seamless projection into 3D noise space
  vec3 toroidalP = vec3(
    cos(uAng) * (1.8 + 0.65 * cos(vRolled)),
    sin(vRolled) * 1.45,
    sin(uAng) * (1.8 + 0.65 * cos(vRolled))
  );

  float n1 = bzFbm3Fast(toroidalP * 1.25 + vec3(0.0, -uTime * 0.08, 0.0));
  float n2 = bzFbm3Fast(toroidalP * 2.75 + vec3(5.3, uTime * 0.12, 2.7));
  float billow = clamp(n1 * 0.68 + n2 * 0.42, 0.0, 1.0);

  vec3 nrm = bzSafeNormalize(normal, vec3(0.0, 1.0, 0.0));
  float dispAmp = mix(0.14, 0.36, smoothstep(0.0, 10.0, age)) * (billow - 0.34);
  // Subtle billowing cauliflower lobes proportional to object size
  float localScale = max(length(position) * 0.42, 0.5);
  vec3 displaced = position + nrm * (dispAmp * localScale);

  vBillow = billow;
  vPoloidal = sin(vAng) * 0.5 + 0.5; // 0 bottom/underside, 1 top crown

  vec4 wp = modelMatrix * vec4(displaced, 1.0);
  vWorldPos = wp.xyz;
  vWorldNormal = bzSafeNormalize(mat3(modelMatrix) * nrm, vec3(0.0, 1.0, 0.0));
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`,Ov=`
uniform float uTime;
uniform float uAge;
uniform float uCooling;
uniform float uLifeFade;
uniform vec3 uSunDir;

varying vec3 vWorldPos;
varying vec3 vWorldNormal;
varying vec2 vUv;
varying float vPoloidal;
varying float vBillow;

${mn}

void main() {
  float age = max(uAge, 0.0);
  float cool = clamp(uCooling, 0.0, 1.0);
  vec3 sun = bzSafeNormalize(uSunDir, vec3(-0.82, 0.22, -0.53));
  vec3 N = bzSafeNormalize(vWorldNormal, vec3(0.0, 1.0, 0.0));
  vec3 V = bzSafeNormalize(cameraPosition - vWorldPos, vec3(0.0, 0.0, 1.0));

  float tau = 6.28318530718;
  float uAng = vUv.x * tau;
  float vAng = vUv.y * tau;
  float rollSpeed = mix(0.68, 0.16, cool);
  float vRolled = vAng - (uTime * rollSpeed + age * 0.22);

  vec3 tp = vec3(
    cos(uAng) * (2.2 + 0.8 * cos(vRolled)),
    sin(vRolled) * 1.75,
    sin(uAng) * (2.2 + 0.8 * cos(vRolled))
  );

  float f1 = bzFbm3(tp * 1.55 + vec3(2.1, -uTime * 0.14, 1.3));
  float f2 = bzFbm3Fast(tp * 3.8 + vec3(f1 * 1.2, uTime * 0.18, 4.7));
  float detail = clamp(f1 * 0.62 + f2 * 0.38, 0.0, 1.0);

  // Strong directional late-afternoon sun shading on cauliflower billows
  float shade = clamp(dot(N, sun) * 0.66 + 0.34, 0.0, 1.0);
  float lobeShade = clamp(shade * (0.58 + 0.68 * vBillow) + (detail - 0.5) * 0.38, 0.0, 1.0);

  // Dark brownish-grey / charcoal-ash smoke palette (sub-HDR)
  vec3 smokeDark = vec3(0.09, 0.08, 0.075);
  vec3 smokeMid = vec3(0.30, 0.25, 0.21);
  vec3 smokeBright = vec3(0.62, 0.55, 0.48);
  vec3 smokeCol = mix(smokeDark, smokeMid, smoothstep(0.14, 0.56, lobeShade));
  smokeCol = mix(smokeCol, smokeBright, smoothstep(0.54, 0.94, lobeShade));

  // Subtle warm sun rim forward scattering (sub-HDR)
  float rim = pow(max(1.0 - abs(dot(N, V)), 0.0), 2.4);
  float sunBack = pow(max(dot(-V, sun), 0.0), 3.0);
  smokeCol += vec3(0.24, 0.19, 0.14) * rim * (0.20 + 0.55 * sunBack);

  // Outer cauliflower shell cools over 6-10s while deep crevices & underside throat glow fiery orange
  float underside = 1.0 - smoothstep(-0.42, 0.36, N.y);
  float deepCrevice = 1.0 - smoothstep(0.14, 0.52, detail);
  float innerHot = deepCrevice * (0.35 + 0.65 * underside);
  float earlyCore = pow(max(1.0 - smoothstep(0.0, 4.5, age), 0.0), 1.3);
  float emberFade = 1.0 - smoothstep(6.5, 14.0, age);
  float hotWindow = 1.0 - smoothstep(0.0, 10.0, age);

  vec3 emberCol = mix(vec3(0.38, 0.07, 0.015), vec3(1.6, 0.42, 0.05), clamp(hotWindow * 1.15, 0.0, 1.0));
  vec3 fireCol = mix(emberCol, bzBlackbody(clamp(0.45 + (earlyCore * 0.5 + innerHot * 0.45), 0.0, 1.02)), clamp(earlyCore * 0.65, 0.0, 0.85));

  float fireMask = clamp(
    innerHot * emberFade * (0.55 + 0.45 * hotWindow)
    + earlyCore * (0.48 + 0.52 * deepCrevice) * (1.0 - cool * 0.55),
    0.0, 0.94
  );

  vec3 col = mix(smokeCol, fireCol, fireMask);

  // Warm orange bounce light from glowing underside early, fading to embers by 14s
  col += vec3(0.72, 0.22, 0.03) * underside * deepCrevice * emberFade * 0.42;

  // Separate end-of-life fade (outer shell cooling is driven independently by uCooling)
  float fadeOut = clamp(uLifeFade, 0.0, 1.0);
  float alpha = clamp(mix(0.78, 1.0, smoothstep(0.05, 0.42, abs(dot(N, V)))) * fadeOut, 0.0, 1.0);

  if (alpha < 0.01) discard;
  gl_FragColor = vec4(col, alpha);
}
`;function Bv(){return new Se({vertexShader:Uv,fragmentShader:Ov,uniforms:{uTime:{value:0},uAge:{value:0},uCooling:{value:0},uLifeFade:{value:1},uSunDir:{value:Bl.clone()}},transparent:!0,depthWrite:!0,side:ms})}const Gv=`
uniform float uTime;
uniform float uAge;
uniform float uCooling;

varying vec3 vWorldPos;
varying vec3 vWorldNormal;
varying vec2 vUv;
varying float vDisp;

${mn}

void main() {
  vUv = uv;
  float h = clamp(uv.y, 0.0, 1.0);
  float tau = 6.28318530718;
  float ang = uv.x * tau;

  // Upward-scrolling seamless cylindrical coordinates
  float rise = uTime * mix(1.15, 0.32, clamp(uCooling, 0.0, 1.0));
  vec3 sp = vec3(cos(ang) * 1.9, h * 3.8 - rise * 0.85, sin(ang) * 1.9);
  float n = bzFbm3Fast(sp);

  vec3 nrm = bzSafeNormalize(normal, vec3(1.0, 0.0, 0.0));
  // Subtle flare at base skirt and slight billowing outward along the shaft
  float skirt = pow(max(1.0 - h, 0.0), 3.0) * 0.55;
  float crownFlare = pow(max(h, 0.0), 4.0) * 0.32;
  float radialDisp = (n - 0.38) * 0.32 + skirt * 0.45 + crownFlare * 0.25;

  vec3 p = position;
  p.xz += normalize(vec2(p.x, p.z) + vec2(1e-5, 0.0)) * radialDisp * max(length(p.xz), 0.8);

  vDisp = n;
  vec4 wp = modelMatrix * vec4(p, 1.0);
  vWorldPos = wp.xyz;
  vWorldNormal = bzSafeNormalize(mat3(modelMatrix) * nrm, vec3(1.0, 0.0, 0.0));
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`,Hv=`
uniform float uTime;
uniform float uAge;
uniform float uCooling;
uniform float uLifeFade;
uniform vec3 uSunDir;

varying vec3 vWorldPos;
varying vec3 vWorldNormal;
varying vec2 vUv;
varying float vDisp;

${mn}

void main() {
  float age = max(uAge, 0.0);
  float cool = clamp(uCooling, 0.0, 1.0);
  float h = clamp(vUv.y, 0.0, 1.0);
  vec3 sun = bzSafeNormalize(uSunDir, vec3(-0.82, 0.22, -0.53));
  vec3 N = bzSafeNormalize(vWorldNormal, vec3(1.0, 0.0, 0.0));
  vec3 V = bzSafeNormalize(cameraPosition - vWorldPos, vec3(0.0, 0.0, 1.0));

  float tau = 6.28318530718;
  float ang = vUv.x * tau;
  float rise = uTime * mix(1.35, 0.38, cool);

  vec3 sp = vec3(cos(ang) * 2.4, h * 5.2 - rise * 1.15, sin(ang) * 2.4);
  float f1 = bzFbm3(sp);
  float f2 = bzFbm3Fast(sp * 2.6 + vec3(3.1, -rise * 0.7, 5.9));
  float streaks = clamp(f1 * 0.65 + f2 * 0.35, 0.0, 1.0);

  // Directional late-afternoon sun lighting on dusty brown-grey rising column
  float sunLit = clamp(dot(N, sun) * 0.65 + 0.36, 0.0, 1.0);
  vec3 dustDark = vec3(0.13, 0.105, 0.09);
  vec3 dustLit = vec3(0.46, 0.39, 0.33);
  vec3 col = mix(dustDark, dustLit, clamp(sunLit * (0.62 + 0.52 * vDisp) + (streaks - 0.5) * 0.32, 0.0, 1.0));

  // Base skirt incandescent dust glow + upper throat heating under the cap (fades by ~14s)
  float emberFade = 1.0 - smoothstep(5.5, 13.5, age);
  float baseGlow = pow(max(1.0 - h, 0.0), 2.4);
  float topGlow = pow(max(h, 0.0), 2.8);
  float thermalMask = (baseGlow * 0.75 + topGlow * 1.05 + (1.0 - smoothstep(0.18, 0.52, streaks)) * 0.42);
  float glowAmt = emberFade * (1.0 - cool * 0.35) * thermalMask;
  vec3 hotCol = bzBlackbody(clamp(glowAmt * 0.82, 0.0, 1.0));
  col = mix(col, hotCol, clamp(glowAmt * 0.62, 0.0, 0.82));

  // Soft edge transparency so column looks volumetric, not a hard cylinder
  float ndotv = clamp(abs(dot(N, V)), 0.0, 1.0);
  float edgeSoft = smoothstep(0.02, 0.42, ndotv);
  float topBottomFade = smoothstep(0.0, 0.06, h) * (1.0 - smoothstep(0.88, 1.0, h));
  float fadeOut = clamp(uLifeFade, 0.0, 1.0);
  float alpha = clamp(edgeSoft * (0.66 + 0.34 * streaks) * mix(0.68, 1.0, topBottomFade) * fadeOut, 0.0, 0.94);

  if (alpha < 0.01) discard;
  gl_FragColor = vec4(col, alpha);
}
`;function Vv(){return new Se({vertexShader:Gv,fragmentShader:Hv,uniforms:{uTime:{value:0},uAge:{value:0},uCooling:{value:0},uLifeFade:{value:1},uSunDir:{value:Bl.clone()}},transparent:!0,depthWrite:!1,side:Fe})}const Wv=`
attribute vec3 aVelocity;
attribute float aBirth;
attribute float aLife;
attribute float aSize;
attribute vec3 aColor;

uniform float uTime;
uniform float uPixelRatio;

varying float vFrac;
varying float vAlive;
varying vec3 vColor;

void main() {
  float age = uTime - aBirth;
  float life = max(aLife, 0.001);
  if (age < 0.0 || age >= life) {
    vAlive = 0.0;
    vFrac = 1.0;
    vColor = vec3(0.0);
    gl_PointSize = 0.0;
    gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
    return;
  }

  vAlive = 1.0;
  float frac = clamp(age / life, 0.0, 1.0);
  vFrac = frac;
  vColor = aColor;

  // Closed-form ballistic integration with gravity (-14 m/s^2) and linear air drag
  const float GRAVITY = -14.0;
  const float DRAG = 0.58;
  float e = exp(-DRAG * age);
  float dragInt = (1.0 - e) / DRAG;
  float gravTerm = GRAVITY / DRAG;

  vec3 pos = position;
  pos.x += aVelocity.x * dragInt;
  pos.z += aVelocity.z * dragInt;
  pos.y += (aVelocity.y - gravTerm) * dragInt + gravTerm * age;

  // Clamp at approximate ground plane offset so sparks don't clip underground weirdly
  float groundY = 0.08;
  if (pos.y < groundY) {
    pos.y = groundY;
    vAlive *= 0.65;
  }

  vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
  float dist = max(-mvPosition.z, 1.0);
  float sizeScale = mix(1.25, 0.35, frac);
  gl_PointSize = clamp(uPixelRatio * aSize * sizeScale * (210.0 / dist), 1.5, 42.0);
  gl_Position = projectionMatrix * mvPosition;
}
`,Xv=`
varying float vFrac;
varying float vAlive;
varying vec3 vColor;

void main() {
  if (vAlive <= 0.001) discard;

  vec2 d = gl_PointCoord - 0.5;
  float dist = length(d) * 2.0;
  if (dist > 1.0) discard;

  float core = exp(-dist * dist * 5.2);
  float halo = pow(max(1.0 - dist, 0.0), 2.2) * 0.55;
  float shape = core + halo;

  // Hot white -> custom/amber -> deep crimson ember cooling
  vec3 hotWhite = vec3(4.8, 4.3, 3.0);
  vec3 amber = mix(vec3(2.4, 0.92, 0.16), vColor * 2.2, 0.55);
  vec3 ember = vec3(0.75, 0.12, 0.02);

  vec3 col = mix(hotWhite, amber, smoothstep(0.0, 0.38, vFrac));
  col = mix(col, ember, smoothstep(0.38, 0.95, vFrac));

  float fade = (1.0 - smoothstep(0.55, 1.0, vFrac)) * smoothstep(0.0, 0.04, vFrac);
  float alpha = clamp(shape * fade * vAlive, 0.0, 1.0);

  if (alpha < 0.01) discard;
  gl_FragColor = vec4(col * shape, alpha);
}
`;function Kv(){return new Se({vertexShader:Wv,fragmentShader:Xv,uniforms:{uTime:{value:0},uPixelRatio:{value:1}},transparent:!0,depthWrite:!1,blending:Ri})}const qv=`
attribute vec3 aOffset;
attribute float aScale;
attribute float aRot;
attribute float aProgress;
attribute float aOpacity;
attribute float aHeat;
attribute float aSeed;
attribute vec3 aColor;

varying vec2 vUv;
varying float vProgress;
varying float vOpacity;
varying float vHeat;
varying float vSeed;
varying vec3 vColor;

void main() {
  vUv = uv;
  vProgress = aProgress;
  vOpacity = aOpacity;
  vHeat = aHeat;
  vSeed = aSeed;
  vColor = aColor;

  if (aOpacity <= 0.002 || aScale <= 0.001) {
    gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
    return;
  }

  float c = cos(aRot);
  float s = sin(aRot);
  vec2 local = vec2(
    position.x * c - position.y * s,
    position.x * s + position.y * c
  ) * aScale;

  // Camera-facing billboard right/up vectors from viewMatrix
  vec3 camRight = vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]);
  vec3 camUp = vec3(viewMatrix[0][1], viewMatrix[1][1], viewMatrix[2][1]);
  vec3 worldPos = aOffset + camRight * local.x + camUp * local.y;

  gl_Position = projectionMatrix * viewMatrix * vec4(worldPos, 1.0);
}
`,Yv=`
uniform float uTime;
uniform vec3 uSunDir;

varying vec2 vUv;
varying float vProgress;
varying float vOpacity;
varying float vHeat;
varying float vSeed;
varying vec3 vColor;

${mn}

void main() {
  float prog = clamp(vProgress, 0.0, 1.0);
  if (vOpacity <= 0.002) discard;

  vec2 centered = vUv * 2.0 - 1.0;
  float r = length(centered);
  if (r > 1.0) discard;

  vec2 nCoord = centered * 2.05 + vec2(vSeed * 13.1, vSeed * 5.7 - uTime * 0.11);
  float n = bzFbm2(nCoord);
  float edge = 1.0 - smoothstep(0.24, 0.96, r + (n - 0.5) * 0.62);
  if (edge < 0.01) discard;

  vec3 sun = bzSafeNormalize(uSunDir, vec3(-0.82, 0.22, -0.53));
  float topLight = clamp(centered.y * 0.58 + centered.x * sun.x * 0.3 + 0.54, 0.0, 1.0);
  float underLight = pow(max(1.0 - (centered.y * 0.5 + 0.5), 0.0), 1.6);

  vec3 dark = vColor * 0.38;
  vec3 lit = vColor * 1.16 + vec3(0.045, 0.04, 0.032);
  vec3 col = mix(dark, lit, clamp(topLight * 0.72 + n * 0.36, 0.0, 1.0));

  if (vHeat > 0.01) {
    vec3 heatCol = bzBlackbody(clamp(vHeat * (0.72 + 0.48 * (1.0 - r)), 0.0, 1.12));
    col = mix(col, heatCol, clamp(vHeat * (0.45 + 0.55 * (1.0 - r) * (0.55 + 0.45 * underLight)), 0.0, 0.90));
  }

  float fadeIn = smoothstep(0.0, 0.12, prog);
  float fadeOut = 1.0 - smoothstep(0.45, 1.0, prog);
  float alpha = clamp(edge * fadeIn * fadeOut * vOpacity, 0.0, 0.94);

  if (alpha < 0.008) discard;
  gl_FragColor = vec4(col, alpha);
}
`;function Zv(){return new Se({vertexShader:qv,fragmentShader:Yv,uniforms:{uTime:{value:0},uSunDir:{value:Bl.clone()}},transparent:!0,depthWrite:!1,side:Fe})}const $v=`
uniform float uProgress;
uniform float uOpacity;
varying vec2 vUv;

void main() {
  float prog = clamp(uProgress, 0.0, 1.0);
  float r = length(vUv * 2.0 - 1.0);
  if (r > 1.0) discard;

  float edge = smoothstep(0.76, 0.94, r) * (1.0 - smoothstep(0.94, 1.0, r));
  float glow = smoothstep(0.48, 0.95, r) * (1.0 - smoothstep(0.95, 1.0, r)) * 0.35;
  float fade = (1.0 - smoothstep(0.25, 1.0, prog)) * smoothstep(0.0, 0.03, prog);
  float alpha = clamp((edge + glow) * fade * uOpacity, 0.0, 1.0);
  if (alpha < 0.005) discard;

  vec3 col = mix(vec3(1.15, 0.68, 0.22), vec3(1.48, 1.28, 0.88), edge);
  gl_FragColor = vec4(col, alpha);
}
`;function jv(){return new Se({vertexShader:Tr,fragmentShader:$v,uniforms:{uProgress:{value:0},uOpacity:{value:.9}},transparent:!0,depthWrite:!1,blending:Ri,side:Fe})}const Jv=`
uniform float uTime;
uniform float uHeat;
varying vec2 vUv;

${mn}

void main() {
  vec2 c = vUv * 2.0 - 1.0;
  float r = length(c);
  if (r > 1.0) discard;

  float heat = clamp(uHeat, 0.0, 1.5);
  float n = bzFbm2(c * 4.5 + vec2(uTime * 0.04, -uTime * 0.03));
  float cracks = smoothstep(0.32, 0.68, n);
  float radial = pow(max(1.0 - r, 0.0), 1.45);

  float localT = heat * radial * (0.45 + 0.85 * cracks);
  vec3 molten = bzBlackbody(localT * 1.15);
  vec3 vitrified = vec3(0.09, 0.095, 0.105) * (0.5 + 0.5 * n);
  vec3 col = mix(vitrified, molten, clamp(localT * 1.25, 0.0, 1.0));

  float alpha = clamp(radial * smoothstep(0.0, 0.25, heat + 0.12) * 0.88, 0.0, 0.92);
  if (alpha < 0.008) discard;
  gl_FragColor = vec4(col, alpha);
}
`;function Qv(){return new Se({vertexShader:Tr,fragmentShader:Jv,uniforms:{uTime:{value:0},uHeat:{value:1}},transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3})}const tx=`
uniform float uProgress;
uniform float uOpacity;
uniform float uTime;

varying vec3 vWorldPos;
varying vec3 vWorldNormal;
varying vec3 vLocalDir;

${mn}

void main() {
  float prog = clamp(uProgress, 0.0, 1.0);
  vec3 V = bzSafeNormalize(cameraPosition - vWorldPos, vec3(0.0, 0.0, 1.0));
  vec3 N = bzSafeNormalize(vWorldNormal, vec3(0.0, 1.0, 0.0));
  float ndotv = clamp(abs(dot(N, V)), 0.0, 1.0);

  float n = bzFbm3Fast(vLocalDir * 3.8 + vec3(uTime * 0.4, -prog * 1.6, uTime * 0.25));
  vec3 mistCol = mix(vec3(0.76, 0.68, 0.56), vec3(1.15, 0.64, 0.24), smoothstep(0.6, 0.95, prog));
  float rim = pow(max(1.0 - ndotv, 0.0), 1.35);

  float fadeIn = smoothstep(0.0, 0.18, prog);
  float fadeOut = 1.0 - smoothstep(0.75, 1.0, prog);
  float alpha = clamp((0.28 + 0.55 * n + 0.35 * rim) * fadeIn * fadeOut * uOpacity, 0.0, 0.78);
  alpha *= smoothstep(0.0, 0.12, vLocalDir.y + 0.02);

  if (alpha < 0.006) discard;
  gl_FragColor = vec4(mistCol, alpha);
}
`;function ex(){return new Se({vertexShader:Nu,fragmentShader:tx,uniforms:{uProgress:{value:0},uOpacity:{value:.72},uTime:{value:0}},transparent:!0,depthWrite:!1,side:Fe})}const nx=`
uniform float uGlassed;
varying vec2 vUv;

${mn}

void main() {
  vec2 c = vUv * 2.0 - 1.0;
  float r = length(c);
  if (r > 1.0) discard;

  float n = bzFbm2(c * 5.2 + vec2(3.4, 7.1));
  float edge = 1.0 - smoothstep(0.45, 0.98, r + (n - 0.5) * 0.32);
  if (edge < 0.01) discard;

  vec3 charCol = vec3(0.045, 0.04, 0.036);
  vec3 ashCol = vec3(0.18, 0.16, 0.14);
  vec3 col = mix(charCol, ashCol, smoothstep(0.3, 0.9, r) * (0.5 + 0.5 * n));

  if (uGlassed > 0.5) {
    vec3 glassTint = vec3(0.16, 0.21, 0.19) + vec3(0.12, 0.18, 0.16) * (1.0 - r);
    col = mix(col, glassTint, (1.0 - smoothstep(0.1, 0.72, r)) * 0.85);
  }

  gl_FragColor = vec4(col, clamp(edge * 0.84, 0.0, 0.88));
}
`;function sx(r=!1){return new Se({vertexShader:Tr,fragmentShader:nx,uniforms:{uGlassed:{value:r?1:0}},transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2})}const ix=`
uniform vec3 uColor;
uniform float uOpacity;
uniform float uTime;
varying vec2 vUv;

void main() {
  vec2 c = vUv * 2.0 - 1.0;
  float r = length(c);
  if (r > 1.02) discard;

  float ring = smoothstep(0.955, 0.978, r) * (1.0 - smoothstep(0.985, 1.0, r));
  float innerGlow = smoothstep(0.90, 0.975, r) * (1.0 - smoothstep(0.975, 1.0, r)) * 0.24;

  float ang = atan(c.y, c.x);
  float dash = smoothstep(-0.2, 0.2, sin(ang * 48.0 - uTime * 1.4));
  float alpha = (ring * (0.65 + 0.35 * dash) + innerGlow) * uOpacity;

  if (alpha < 0.01) discard;
  gl_FragColor = vec4(uColor * (1.1 + ring * 0.55), clamp(alpha, 0.0, 0.95));
}
`;function rx(r=16777215,t=.78){return new Se({vertexShader:Tr,fragmentShader:ix,uniforms:{uColor:{value:new ne(r)},uOpacity:{value:t},uTime:{value:0}},transparent:!0,depthWrite:!1,side:Fe})}const ox=new G(-.82,.22,-.53).normalize(),ax=700,lx=650,cx=120,Vt=(r,t,e)=>r<t?t:r>e?e:r,Ct=(r,t=0)=>Number.isFinite(r)?r:t,dn=(r,t,e)=>r+(t-r)*e,it=(r,t)=>r+Math.random()*(t-r),hx=(r,t,e)=>{const n=Vt((e-r)/Math.max(1e-6,t-r),0,1);return n*n*(3-2*n)};class ux{constructor(t,e,n,s,i){this.scene=t,this.world=e||null,this.textureLib=n||null,this.postPipeline=i||null,this.camera=null,this.time=0,this._sunDir=ox.clone(),this.maxParticles=400,this.maxSparks=300,this.maxDecals=36,this.maxFlashLights=2,this.root=new ce,this.root.name="bz_vfx_root",this.scene.add(this.root),this._geoSphereHi=new $n(1,36,24),this._geoSphereMid=new $n(1,24,16),this._geoHemi=new $n(1,40,20,0,Math.PI*2,0,Math.PI*.52),this._geoPlane=new jn(2,2),this._geoPlaneFlat=new jn(2,2),this._geoPlaneFlat.rotateX(-Math.PI/2),this._geoTorusCap=new Hn(1,.56,32,64),this._geoTorusCap.rotateX(Math.PI/2),this._geoTorusCollar=new Hn(1,.14,16,48),this._geoTorusCollar.rotateX(Math.PI/2),this._geoStem=new vt(.38,.68,1,32,18,!0),this._geoStem.translate(0,.5,0),this._geoSkirt=new vt(.62,1.65,.36,32,4,!0),this._geoSkirt.translate(0,.18,0),this._geoCapPlug=new $n(.76,28,18),this._geoShard=new Pl(.18,0),this._fireballs=[],this._shockwaves=[],this._wilsons=[],this._aerosols=[],this._nukes=[],this._craterGlows=[],this._decals=[],this._tracers=[],this._flashLights=[],this._initSmokePool(),this._initSparksPool(),this._initShardsPool(),this._initFlashLights(),this._initContourRings(),this.setQuality(s)}_initSmokePool(){this._smokeCap=ax,this._smokeCursor=0,this._smokeData=new Array(this._smokeCap);for(let e=0;e<this._smokeCap;e++)this._smokeData[e]={active:!1,x:0,y:-9999,z:0,vx:0,vy:0,vz:0,drag:1.4,buoyancy:0,age:0,life:1,scale0:1,scale1:4,rot:0,rotVel:0,opacity:0,heat0:0,heatDecay:1.5,seed:Math.random()*100,r:.5,g:.48,b:.45};const t=new b_;t.index=this._geoPlane.index,t.attributes.position=this._geoPlane.attributes.position,t.attributes.uv=this._geoPlane.attributes.uv,t.instanceCount=this._smokeCap,this._smOffsets=new Float32Array(this._smokeCap*3),this._smScales=new Float32Array(this._smokeCap),this._smRots=new Float32Array(this._smokeCap),this._smProg=new Float32Array(this._smokeCap),this._smOpacity=new Float32Array(this._smokeCap),this._smHeat=new Float32Array(this._smokeCap),this._smSeed=new Float32Array(this._smokeCap),this._smColor=new Float32Array(this._smokeCap*3),this._smOffsetAttr=new qn(this._smOffsets,3),this._smScaleAttr=new qn(this._smScales,1),this._smRotAttr=new qn(this._smRots,1),this._smProgAttr=new qn(this._smProg,1),this._smOpacityAttr=new qn(this._smOpacity,1),this._smHeatAttr=new qn(this._smHeat,1),this._smSeedAttr=new qn(this._smSeed,1),this._smColorAttr=new qn(this._smColor,3),this._smOffsetAttr.setUsage(_n),this._smScaleAttr.setUsage(_n),this._smRotAttr.setUsage(_n),this._smProgAttr.setUsage(_n),this._smOpacityAttr.setUsage(_n),this._smHeatAttr.setUsage(_n),this._smColorAttr.setUsage(_n);for(let e=0;e<this._smokeCap;e++)this._smSeed[e]=this._smokeData[e].seed,this._smOffsets[e*3+1]=-9999;t.setAttribute("aOffset",this._smOffsetAttr),t.setAttribute("aScale",this._smScaleAttr),t.setAttribute("aRot",this._smRotAttr),t.setAttribute("aProgress",this._smProgAttr),t.setAttribute("aOpacity",this._smOpacityAttr),t.setAttribute("aHeat",this._smHeatAttr),t.setAttribute("aSeed",this._smSeedAttr),t.setAttribute("aColor",this._smColorAttr),this._smokeGeo=t,this._smokeMat=Zv(),this._smokeMat.uniforms.uSunDir.value.copy(this._sunDir),this._smokeMesh=new pt(t,this._smokeMat),this._smokeMesh.name="bz_vfx_smoke_batch",this._smokeMesh.frustumCulled=!1,this._smokeMesh.renderOrder=14,this.root.add(this._smokeMesh)}_initSparksPool(){this._sparkCap=lx,this._sparkCursor=0,this._sparkExpiry=new Float32Array(this._sparkCap);const t=new Float32Array(this._sparkCap*3),e=new Float32Array(this._sparkCap*3),n=new Float32Array(this._sparkCap),s=new Float32Array(this._sparkCap),i=new Float32Array(this._sparkCap),a=new Float32Array(this._sparkCap*3);for(let l=0;l<this._sparkCap;l++)n[l]=-999,s[l]=.01,t[l*3+1]=-9999,this._sparkExpiry[l]=-1;const o=new Re;this._spPosAttr=new Ae(t,3),this._spVelAttr=new Ae(e,3),this._spBirthAttr=new Ae(n,1),this._spLifeAttr=new Ae(s,1),this._spSizeAttr=new Ae(i,1),this._spColAttr=new Ae(a,3),this._spPosAttr.setUsage(_n),this._spVelAttr.setUsage(_n),this._spBirthAttr.setUsage(_n),this._spLifeAttr.setUsage(_n),this._spSizeAttr.setUsage(_n),this._spColAttr.setUsage(_n),o.setAttribute("position",this._spPosAttr),o.setAttribute("aVelocity",this._spVelAttr),o.setAttribute("aBirth",this._spBirthAttr),o.setAttribute("aLife",this._spLifeAttr),o.setAttribute("aSize",this._spSizeAttr),o.setAttribute("aColor",this._spColAttr),this._sparksGeo=o,this._sparksMat=Kv(),this._sparksMat.uniforms.uPixelRatio.value=Math.min(typeof window<"u"&&window.devicePixelRatio||1,2),this._sparksPoints=new Lg(o,this._sparksMat),this._sparksPoints.name="bz_vfx_sparks",this._sparksPoints.frustumCulled=!1,this._sparksPoints.renderOrder=18,this.root.add(this._sparksPoints)}_initShardsPool(){this._shardCap=cx,this._shardCursor=0,this._shards=new Array(this._shardCap),this._shardDummy=new Pe;for(let t=0;t<this._shardCap;t++)this._shards[t]={active:!1,x:0,y:-9999,z:0,vx:0,vy:0,vz:0,rx:0,ry:0,rz:0,vrx:0,vry:0,vrz:0,scale:1,age:0,life:1};this._shardMat=new qt({color:15136511,metalness:.92,roughness:.08,emissive:1716288,emissiveIntensity:.35,transparent:!0,opacity:.9}),this._shardMesh=new on(this._geoShard,this._shardMat,this._shardCap),this._shardMesh.name="bz_vfx_glass_shards",this._shardMesh.frustumCulled=!1,this._shardMesh.instanceMatrix.setUsage(_n),this._shardDummy.scale.set(0,0,0),this._shardDummy.updateMatrix();for(let t=0;t<this._shardCap;t++)this._shardMesh.setMatrixAt(t,this._shardDummy.matrix);this._shardMesh.instanceMatrix.needsUpdate=!0,this.root.add(this._shardMesh)}_initFlashLights(){for(let t=0;t<2;t++){const e=new y_(16769194,0,420,1.5);e.castShadow=!1,e.position.set(0,-100,0),this.root.add(e),this._flashLights.push({light:e,active:!1,age:0,duration:.5,peakIntensity:0,baseColor:new ne(16768936),isDouble:!1,t1:.05,tMin:.14,t2:.42})}}_initContourRings(){this._contourGroup=new ce,this._contourGroup.name="bz_vfx_contours",this._contourGroup.visible=!1,this.root.add(this._contourGroup);const t=[{key:"glass",color:5032447,opacity:.72},{key:"brick",color:16757560,opacity:.8},{key:"concrete",color:16729400,opacity:.88}];this._contours={};for(let e=0;e<t.length;e++){const n=t[e],s=rx(n.color,n.opacity),i=new pt(this._geoPlaneFlat,s);i.renderOrder=4,i.visible=!1,this._contourGroup.add(i),this._contours[n.key]={mesh:i,mat:s}}}setQuality(t){if(t){if(Number.isFinite(t.maxParticles)&&(this.maxParticles=Vt(Math.round(t.maxParticles),40,this._smokeCap)),Number.isFinite(t.maxSparks)&&(this.maxSparks=Vt(Math.round(t.maxSparks),30,this._sparkCap)),Number.isFinite(t.maxDecals)&&(this.maxDecals=Vt(Math.round(t.maxDecals),4,96),this._trimDecals()),Number.isFinite(t.maxFlashLights)){this.maxFlashLights=Vt(Math.round(t.maxFlashLights),0,this._flashLights.length);for(let e=this.maxFlashLights;e<this._flashLights.length;e++)this._flashLights[e].active=!1,this._flashLights[e].light.intensity=0}if(Number.isFinite(t.pixelRatioCap)){const e=Math.min(typeof window<"u"&&window.devicePixelRatio||1,t.pixelRatioCap);this._sparksMat.uniforms.uPixelRatio.value=Math.max(1,e)}}}_groundY(t,e){if(this.world){if(typeof this.world.getGroundHeight=="function"){const n=this.world.getGroundHeight(t,e);if(Number.isFinite(n))return n}if(typeof this.world.getHeightAt=="function"){const n=this.world.getHeightAt(t,e);if(Number.isFinite(n))return n}}return 0}_triggerFlash(t,e,n,s,i,a,o=16770229,l=null){if(this.maxFlashLights<=0)return;let c=this._flashLights[0];for(let h=0;h<this.maxFlashLights;h++){const d=this._flashLights[h];if(!d.active){c=d;break}d.age/Math.max(d.duration,.01)>c.age/Math.max(c.duration,.01)&&(c=d)}c.active=!0,c.age=0,c.duration=Math.max(.08,Ct(a,.55)),c.peakIntensity=Ct(s,1200),c.baseColor.setHex(o),c.light.color.copy(c.baseColor),c.light.position.set(t,e,n),c.light.distance=Math.max(25,Ct(i,260)),c.light.intensity=c.peakIntensity,l?(c.isDouble=!0,c.t1=Math.max(.015,Ct(l.t1MaxSec,.04)),c.tMin=Math.max(c.t1+.02,Ct(l.tMinSec,.12)),c.t2=Math.max(c.tMin+.04,Ct(l.t2MaxSec,.42)),c.secondBloomDone=!1,c.bloomPower=Ct(l.bloomPower,1.55)):c.isDouble=!1}_emitSmoke(t){const e=this.maxParticles,n=this._smokeCursor%e;this._smokeCursor=(this._smokeCursor+1)%e;const s=this._smokeData[n];s.active=!0,s.x=Ct(t.x),s.y=Ct(t.y),s.z=Ct(t.z),s.vx=Ct(t.vx),s.vy=Ct(t.vy),s.vz=Ct(t.vz),s.drag=Ct(t.drag,1.2),s.buoyancy=Ct(t.buoyancy,0),s.age=0,s.life=Math.max(.12,Ct(t.life,2.5)),s.scale0=Math.max(.2,Ct(t.scale0,1.5)),s.scale1=Math.max(.2,Ct(t.scale1,6)),s.rot=Ct(t.rot,it(0,Math.PI*2)),s.rotVel=Ct(t.rotVel,it(-.45,.45)),s.opacity=Vt(Ct(t.opacity,.65),.02,.96),s.heat0=Vt(Ct(t.heat,0),0,1.5),s.heatDecay=Math.max(.2,Ct(t.heatDecay,1.6)),s.seed=it(0,100);const i=t.color;if(i!==void 0){const a=i instanceof ne?i:new ne(i);s.r=a.r,s.g=a.g,s.b=a.b}else s.r=.52,s.g=.48,s.b=.44;this._smSeed[n]=s.seed,this._smSeedAttr.needsUpdate=!0}_emitSpark(t,e,n,s,i,a,o,l,c=1,h=.68,d=.22){const u=this.maxSparks,f=this._sparkCursor%u;this._sparkCursor=(this._sparkCursor+1)%u;const m=f*3;this._spPosAttr.array[m]=Ct(t),this._spPosAttr.array[m+1]=Ct(e),this._spPosAttr.array[m+2]=Ct(n),this._spVelAttr.array[m]=Ct(s),this._spVelAttr.array[m+1]=Ct(i),this._spVelAttr.array[m+2]=Ct(a),this._spBirthAttr.array[f]=this.time;const _=Vt(Ct(o,1),.12,6);this._spLifeAttr.array[f]=_,this._spSizeAttr.array[f]=Vt(Ct(l,2.5),.8,16),this._spColAttr.array[m]=c,this._spColAttr.array[m+1]=h,this._spColAttr.array[m+2]=d,this._sparkExpiry[f]=this.time+_,this._spPosAttr.needsUpdate=!0,this._spVelAttr.needsUpdate=!0,this._spBirthAttr.needsUpdate=!0,this._spLifeAttr.needsUpdate=!0,this._spSizeAttr.needsUpdate=!0,this._spColAttr.needsUpdate=!0}_spawnFireball(t,e,n,s,i,a,o=1.15,l=2){const c=Dv();c.uniforms.uTime.value=this.time,c.uniforms.uTemp.value=o,c.uniforms.uSeed.value=Math.random()*100;const h=new pt(this._geoSphereHi,c);h.position.set(t,e,n),h.scale.setScalar(Math.max(.2,s)),h.renderOrder=16,this.root.add(h),this._fireballs.push({mesh:h,mat:c,age:0,duration:Math.max(.3,a),r0:Math.max(.2,s),r1:Math.max(.5,i),temp0:o,riseSpeed:l})}_spawnShockwaveDome(t,e,n,s,i,a,o=.2){const l=Vt(o,0,.22),c=zv();c.uniforms.uTime.value=this.time,c.uniforms.uOpacity.value=l;const h=new pt(this._geoHemi,c);h.position.set(t,e,n),h.scale.setScalar(Math.max(.5,s)),h.renderOrder=15,this.root.add(h),this._shockwaves.push({mesh:h,mat:c,age:0,duration:Math.max(.2,a),r0:Math.max(.5,s),r1:Math.max(2,i),isDome:!0,baseOpacity:l})}_spawnShockwaveRing(t,e,n,s,i,a,o=.38){const l=Vt(o,0,.42),c=Nv();c.uniforms.uTime.value=this.time,c.uniforms.uOpacity.value=l;const h=new pt(this._geoPlaneFlat,c);h.position.set(t,e+.25,n),h.scale.set(Math.max(.5,s),1,Math.max(.5,s)),h.renderOrder=7,this.root.add(h),this._shockwaves.push({mesh:h,mat:c,age:0,duration:Math.max(.2,a),r0:Math.max(.5,s),r1:Math.max(2,i),isDome:!1,baseOpacity:l})}_spawnThermalPulse(t,e,n,s,i,a,o=.95){const l=jv();l.uniforms.uOpacity.value=o;const c=new pt(this._geoPlaneFlat,l);c.position.set(t,e+.45,n),c.scale.set(s,1,s),c.renderOrder=8,this.root.add(c),this._shockwaves.push({mesh:c,mat:l,age:0,duration:Math.max(.15,a),r0:s,r1:i,isDome:!1,baseOpacity:o})}_spawnWilsonDome(t,e,n,s,i,a,o=.34){const l=Vt(o,0,.38),c=da();c.uniforms.uTime.value=this.time,c.uniforms.uOpacity.value=l;const h=new pt(this._geoHemi,c);h.position.set(t,e,n),h.scale.set(s,s*.86,s),h.renderOrder=17,this.root.add(h),this._wilsons.push({mesh:h,mat:c,age:0,duration:Math.max(.5,a),r0:s,r1:i,baseOpacity:l})}spawnDetonation(t){const e=t||{},n=Ct(e.x),s=Ct(e.z),i=this._groundY(n,s),a=Number.isFinite(e.y)?e.y:i+Ct(e.hobMeters,0),o=Math.max(.05,Ct(e.tntKg,10)),l=!!e.isAirburst||a-i>2.5,c=Math.cbrt(o);if(e.isSecondary){const b=Vt(1.2+c*.75,1.6,8.5),E=Vt(.5+Math.min(c*.03,.3),.5,.8),A=Vt(180+c*28,180,350),S=Vt(.14+Math.min(c*.01,.08),.12,.22);this._triggerFlash(n,Math.max(a,i+.8),s,A,Vt(35+c*8,35,95),S,16754773),this._spawnFireball(n,Math.max(a,i+b*.35),s,b*.25,b,E,1.05,it(1.6,3.2));const w=Math.round(Vt(8+c*2.5,8,Math.min(34,this.maxSparks*.2)));for(let U=0;U<w;U++){const N=it(0,Math.PI*2),L=it(.2,1.25),X=it(8,24);this._emitSpark(n+it(-.4,.4),Math.max(a,i+.4),s+it(-.4,.4),Math.cos(N)*Math.cos(L)*X,Math.sin(L)*X,Math.sin(N)*Math.cos(L)*X,it(.5,1.4),it(1.8,3.6),1,it(.42,.72),it(.08,.2))}const C=Math.round(Vt(5+c*.9,5,14));for(let U=0;U<C;U++)this._emitSmoke({x:n+it(-b*.3,b*.3),y:Math.max(a,i+.6)+it(0,b*.4),z:s+it(-b*.3,b*.3),vx:it(-2.2,2.2),vy:it(3.5,8.5),vz:it(-2.2,2.2),drag:.72,buoyancy:it(1.8,3.2),life:it(2.8,5.6),scale0:Vt(b*.35,1,4.5),scale1:Vt(b*1.45,3.8,16),opacity:it(.55,.78),heat:U<2?it(.35,.65):it(.02,.14),heatDecay:it(1.2,2.2),color:U%2===0?1973274:3090982});return}const h=Vt(1.6+c*1.95,2,56),d=Vt(.65+c*.075,.65,1.35),u=Vt(18+c*19,24,420),f=Vt(.45+c*.08,.45,1.45),m=Vt(f*1.08,.48,1.55),_=Vt(420+c*48,420,900),p=Vt(70+c*36,80,520),g=Vt(.12+c*.01,.12,.22);this._triggerFlash(n,Math.max(a,i+1.5),s,_,p,g,16765584),this.postPipeline?.triggerBloomSpike?.(Vt(.14+Math.log10(o+1)*.06,.14,.32),.25);const x=l?a:i+h*.36;if(this._spawnFireball(n,x,s,h*.22,h,d,1.12,Vt(1.8+c*.6,1.8,9.5)),this._spawnShockwaveDome(n,i+.1,s,h*.3,u,f,Vt(.15+Math.log10(o+1)*.02,.15,.22)),this._spawnShockwaveRing(n,i,s,h*.25,u*1.12,m,Vt(.28+Math.log10(o+1)*.03,.28,.42)),o>=5e3){const b=Vt(u*.58,85,220);this._spawnWilsonDome(n,i,s,h*.45,b,Vt(1.2+(c-17)*.05,1.2,2.2),Vt(.28+Math.log10(o/5e3+1)*.08,.28,.38))}const y=Math.round(Vt(16+c*10,14,Math.min(130,this.maxSparks*.45)));for(let b=0;b<y;b++){const E=it(0,Math.PI*2),A=it(.22,1.28),S=it(14,42+c*3.8);this._emitSpark(n+it(-.6,.6),Math.max(a,i+.5),s+it(-.6,.6),Math.cos(E)*Math.cos(A)*S,Math.sin(A)*S,Math.sin(E)*Math.cos(A)*S,it(3,6),it(2,4.6+Math.min(c*.15,3)),1,it(.45,.85),it(.08,.22))}const v=Math.round(Vt(10+c*2.4,10,30));for(let b=0;b<v;b++){const E=b/v*Math.PI*2+it(-.14,.14),A=it(7,18+c*2);this._emitSmoke({x:n+Math.cos(E)*h*.35,y:i+it(.8,2.4),z:s+Math.sin(E)*h*.35,vx:Math.cos(E)*A,vy:it(1.2,4.2+c*.35),vz:Math.sin(E)*A,drag:1.5,buoyancy:.55,life:it(2.6,5.2+c*.18),scale0:Vt(1.3+c*.45,1.3,12),scale1:Vt(4.8+c*1.7,4.8,38),opacity:it(.48,.72),heat:it(.04,.18),heatDecay:1.9,color:b%2===0?5918274:4603188})}const T=Math.round(Vt(8+c*2,8,26));for(let b=0;b<T;b++)this._emitSmoke({x:n+it(-h*.28,h*.28),y:Math.max(a,i+1)+it(-.5,h*.35),z:s+it(-h*.28,h*.28),vx:it(-2.8,2.8),vy:it(5.5,12.5+c*1.25),vz:it(-2.8,2.8),drag:.65,buoyancy:it(2,3.8+c*.28),life:it(3.8,7.6+c*.24),scale0:Vt(1.8+c*.62,1.8,16),scale1:Vt(6.4+c*2.3,6.4,48),opacity:it(.58,.82),heat:b<3?it(.45,.85):it(.08,.32),heatDecay:it(1.1,1.9),color:b%2===0?2630689:5918274})}spawnNuclearDetonation(t){const e=t||{},n=Ct(e.x),s=Ct(e.z),i=this._groundY(n,s),a=Math.max(.005,Ct(e.yieldKt,.3)),o=Ct(e.hobMeters,0),l=!!e.isAirburst||o>20;Number.isFinite(e.y)?e.y:i+o;const c=Math.pow(a,.28),h=Vt(Number.isFinite(e.fireballRadiusM)&&e.fireballRadiusM>5?e.fireballRadiusM*.72:42*c,20,118),d=Vt(Number.isFinite(e.craterRadius)&&e.craterRadius>1?e.craterRadius:16*c,8,95),u=Vt(h*1.48,34,150),f=Vt(h*2.65+(l?o*.45:0),95,340),m=Vt(.45+c*.25,.45,.85),_=Vt(Ct(e.t1MaxSec,.03+.02*c),.02,.12),p=Vt(Ct(e.tMinSec,_+.04+.03*c),_+.02,.24),g=Vt(Ct(e.t2MaxSec,p+.12+.08*c),p+.05,Math.min(m*.72,.58));this._triggerFlash(n,i+Math.max(o,h*.55),s,Vt(1800+c*900,1800,3200),980,m,16770232,{t1MaxSec:_,tMinSec:p,t2MaxSec:g,bloomPower:Vt(.32+c*.08,.32,.45)}),this.postPipeline?.triggerBloomSpike?.(Vt(.3+c*.1,.3,.45),.45),this._spawnThermalPulse(n,i,s,h*.35,Vt(340+c*260,380,780),Vt(.45+c*.18,.45,.75),.85);const x=Vt(320+c*240,360,720),y=Vt(1.5+c*.65,1.5,2.5),v=Vt(y*1.12,1.6,2.8);this._spawnShockwaveDome(n,i,s,h*.35,x,y,.22),this._spawnShockwaveRing(n,i,s,h*.3,x*1.14,v,.4),a>=.01&&this._spawnWilsonDome(n,i,s,h*.55,Vt(h*2.8,110,380),Vt(2.2+c*.75,2.2,3.4),.36),this._spawnFireball(n,i+Math.max(o*.65,h*.48),s,h*.32,h*1.18,Vt(2.4+c*.5,2.4,3.2),1.18,Vt(10+c*6.5,10,24));const T=new ce;T.name="bz_nuke_mushroom",T.position.set(n,i,s),this.root.add(T);const b=Bv();b.uniforms.uSunDir.value.copy(this._sunDir);const E=Vv();E.uniforms.uSunDir.value.copy(this._sunDir);const A=new ce,S=new pt(this._geoTorusCap,b),w=new pt(this._geoCapPlug,b);w.position.y=.28,w.scale.set(1.36,.92,1.36),A.add(S),A.add(w),A.renderOrder=15,T.add(A);const C=new pt(this._geoStem,E);C.renderOrder=14,T.add(C);const U=new pt(this._geoSkirt,E);U.renderOrder=14,T.add(U);const N=da();N.uniforms.uOpacity.value=.28;const L=new pt(this._geoTorusCollar,N);L.renderOrder=17,T.add(L);const X=da();X.uniforms.uOpacity.value=.24;const O=new pt(this._geoTorusCollar,X);if(O.renderOrder=17,T.add(O),this._nukes.push({group:T,capPivot:A,capMat:b,stemMesh:C,stemMat:E,skirtMesh:U,collar1:L,collarMat1:N,collar2:O,collarMat2:X,age:0,duration:Vt(32+c*14,34,58),fbR:h,capTargetR:u,capTargetH:f,startY:Math.max(o*.55,h*.4),yieldKt:a}),o<=h*1.6){const H=Qv(),K=new pt(this._geoPlaneFlat,H);K.position.set(n,i+.14,s);const W=d*1.38;K.scale.set(W,1,W),K.renderOrder=3,this.root.add(K),this._craterGlows.push({mesh:K,mat:H,age:0,duration:Vt(22+c*12,24,48)})}const q=Math.round(Vt(70+c*45,50,Math.min(200,this.maxSparks*.6)));for(let H=0;H<q;H++){const K=it(0,Math.PI*2),W=it(.08,1.32),j=it(28,85+c*30);this._emitSpark(n+it(-h*.25,h*.25),i+it(1,Math.max(o,h*.3)),s+it(-h*.25,h*.25),Math.cos(K)*Math.cos(W)*j,Math.sin(W)*j,Math.sin(K)*Math.cos(W)*j,it(1.1,3.2),it(3,7.2),1,it(.5,.92),it(.15,.35))}const k=Math.round(Vt(28+c*14,24,48));for(let H=0;H<k;H++){const K=H/k*Math.PI*2+it(-.1,.1),W=it(18,46+c*20);this._emitSmoke({x:n+Math.cos(K)*h*.45,y:i+it(2,8),z:s+Math.sin(K)*h*.45,vx:Math.cos(K)*W,vy:it(2,8),vz:Math.sin(K)*W,drag:1.25,buoyancy:it(.8,2.2),life:it(6,13),scale0:Vt(h*.18,5,22),scale1:Vt(h*.65,18,72),opacity:it(.45,.72),heat:it(.08,.3),heatDecay:.75,color:H%2===0?5918274:4602932})}}spawnScorchDecal(t,e,n,s=!1){const i=Ct(t),a=Ct(e),o=this._groundY(i,a),l=Vt(Ct(n,4),.5,140);let c=null,h=!0;const d=this.textureLib?.getMaterial?.("crater_scorch");d&&typeof d.clone=="function"?(c=d.clone(),c.transparent=!0,c.depthWrite=!1,c.polygonOffset=!0,c.polygonOffsetFactor=-2,c.polygonOffsetUnits=-2,s&&c.color&&(c.color.setHex(7176312),"roughness"in c&&(c.roughness=.25),"metalness"in c&&(c.metalness=.45)),c.needsUpdate=!0):c=sx(!!s);const u=new pt(this._geoPlaneFlat,c);u.position.set(i,o+.08+this._decals.length%5*.012,a),u.rotation.y=it(0,Math.PI*2),u.scale.set(l,1,l),u.renderOrder=2,this.root.add(u),this._decals.push({mesh:u,mat:c,isOwnedMat:h}),this._trimDecals()}_trimDecals(){for(;this._decals.length>this.maxDecals;){const t=this._decals.shift();this.root.remove(t.mesh),t.isOwnedMat&&t.mat?.dispose&&t.mat.dispose()}}spawnFirePlume(t,e,n,s=1){const i=Vt(Ct(s,1),.2,4);this._emitSmoke({x:Ct(t)+it(-.4,.4)*i,y:Ct(e)+it(.1,.5),z:Ct(n)+it(-.4,.4)*i,vx:it(-.9,.9),vy:it(2.5,5.2)*(.75+.25*i),vz:it(-.9,.9),drag:.75,buoyancy:2.8,life:it(.75,1.45),scale0:.7*i,scale1:2.8*i,opacity:Vt(.65*i,.35,.9),heat:Vt(1.05*i,.65,1.4),heatDecay:1.4,color:3879725}),Math.random()<.85&&this._emitSmoke({x:Ct(t)+it(-.6,.6)*i,y:Ct(e)+it(.8,1.8)*i,z:Ct(n)+it(-.6,.6)*i,vx:it(-1.2,1.8),vy:it(3.2,6.2)*(.75+.25*i),vz:it(-1.2,1.2),drag:.65,buoyancy:2.4,life:it(2.6,4.8),scale0:1.1*i,scale1:4.8*i,opacity:it(.45,.68),heat:.15,heatDecay:2.2,color:2499618})}spawnAsphaltChunks(t,e,n,s=8){const i=Vt(Math.round(Ct(s,8)),1,28);for(let a=0;a<i;a++){const o=it(0,Math.PI*2),l=it(4,15);this._emitSmoke({x:Ct(t)+it(-1,1),y:Ct(e)+it(.2,1.2),z:Ct(n)+it(-1,1),vx:Math.cos(o)*l,vy:it(4,13),vz:Math.sin(o)*l,drag:1.35,buoyancy:-4.5,life:it(.9,2),scale0:it(.45,1.1),scale1:it(1.4,3),opacity:it(.58,.85),heat:0,color:a%2===0?3026219:5393476})}}spawnTurretTossFire(t,e,n){this._emitSmoke({x:Ct(t)+it(-.35,.35),y:Ct(e)+it(-.25,.35),z:Ct(n)+it(-.35,.35),vx:it(-1.4,1.4),vy:it(1.2,4),vz:it(-1.4,1.4),drag:.9,buoyancy:2.2,life:it(1,2.2),scale0:1.05,scale1:4.2,opacity:.82,heat:1.15,heatDecay:1.15,color:2236447}),Math.random()<.7&&this._emitSpark(Ct(t),Ct(e),Ct(n),it(-8,8),it(2,14),it(-8,8),it(.45,1),it(2.2,4),1,.55,.12)}spawnGlassShards(t,e,n,s=0,i=.4,a=1,o=16){const l=Vt(Math.round(Ct(o,16)),1,36),c=new G(Ct(s),Ct(i,.3),Ct(a));c.lengthSq()<1e-6&&c.set(0,.5,1),c.normalize();for(let h=0;h<l;h++){const d=this._shardCursor%this._shardCap;this._shardCursor=(this._shardCursor+1)%this._shardCap;const u=this._shards[d];u.active=!0,u.x=Ct(t)+it(-.6,.6),u.y=Ct(e)+it(-.6,.6),u.z=Ct(n)+it(-.6,.6);const f=it(5,22);u.vx=(c.x+it(-.55,.55))*f,u.vy=(c.y+it(.05,.65))*f,u.vz=(c.z+it(-.55,.55))*f,u.rx=it(0,Math.PI*2),u.ry=it(0,Math.PI*2),u.rz=it(0,Math.PI*2),u.vrx=it(-14,14),u.vry=it(-14,14),u.vrz=it(-14,14),u.scale=it(.7,2.1),u.age=0,u.life=it(1.1,2.6)}}spawnSpallCone(t,e,n,s=0,i=.5,a=1,o=1){const l=Vt(Ct(o,1),.2,3),c=new G(Ct(s),Ct(i,.4),Ct(a));c.lengthSq()<1e-6&&c.set(0,1,0),c.normalize();const h=Math.round(Vt(16*l,8,52));for(let d=0;d<h;d++){const u=it(12,38*(.7+.3*l));this._emitSpark(Ct(t),Ct(e),Ct(n),(c.x+it(-.48,.48))*u,(c.y+it(-.25,.55))*u,(c.z+it(-.48,.48))*u,it(.45,1.3),it(2,4.4),1,it(.55,.9),it(.18,.35))}this._triggerFlash(Ct(t),Ct(e),Ct(n),480*l,45,.16,16765576)}spawnWaterBurst(t,e,n){const s=Ct(t),i=Ct(e),a=Ct(n);for(let o=0;o<16;o++){const l=it(0,Math.PI*2),c=it(.5,4.5);this._emitSmoke({x:s+Math.cos(l)*it(0,1.2),y:i+it(.2,1.8),z:a+Math.sin(l)*it(0,1.2),vx:Math.cos(l)*c,vy:it(12,26),vz:Math.sin(l)*c,drag:1.05,buoyancy:-6,life:it(1.4,2.8),scale0:it(1.2,2.6),scale1:it(4.5,9.5),opacity:it(.58,.82),heat:0,color:15135482})}}spawnArcFlash(t,e,n){const s=Ct(t),i=Ct(e),a=Ct(n);this._triggerFlash(s,i,a,2600,95,.24,9167615),this.postPipeline?.triggerBloomSpike?.(.75,.25);for(let o=0;o<28;o++){const l=it(0,Math.PI*2),c=it(-.2,1.1),h=it(10,32);this._emitSpark(s,i,a,Math.cos(l)*Math.cos(c)*h,Math.sin(c)*h,Math.sin(l)*Math.cos(c)*h,it(.25,.75),it(2.4,5.2),.55,.9,1)}for(let o=0;o<4;o++)this._emitSmoke({x:s+it(-.4,.4),y:i+it(-.2,.4),z:a+it(-.4,.4),vx:it(-2,2),vy:it(2,5),vz:it(-2,2),drag:1.4,buoyancy:1.2,life:it(.6,1.3),scale0:1.2,scale1:4,opacity:.72,heat:.3,color:14677759})}spawnAerosolCloud(t,e,n,s=38){const i=Vt(Ct(s,38),8,160),a=ex();a.uniforms.uTime.value=this.time;const o=new pt(this._geoHemi,a);o.position.set(Ct(t),this._groundY(Ct(t),Ct(n))+Math.max(0,Ct(e)-this._groundY(Ct(t),Ct(n)))*.25,Ct(n)),o.scale.set(i*.25,i*.16,i*.25),o.renderOrder=13,this.root.add(o),this._aerosols.push({mesh:o,mat:a,age:0,duration:2.2,r0:i*.25,r1:i})}spawnTracer(t,e,n,s,i,a,o=16762967,l=.18){const c=new Float32Array([Ct(t),Ct(e),Ct(n),Ct(s),Ct(i),Ct(a)]),h=new Re;h.setAttribute("position",new Ae(c,3));const d=new vu({color:new ne(o),transparent:!0,opacity:.92,blending:Ri,depthWrite:!1}),u=new Ig(h,d);u.renderOrder=19,this.root.add(u),this._tracers.push({line:u,geo:h,mat:d,age:0,life:Math.max(.04,Ct(l,.18))})}spawnWPWedge(t,e,n){const s=Ct(t),i=Ct(e),a=Ct(n);this._emitSmoke({x:s+it(-.2,.2),y:i+it(-.2,.2),z:a+it(-.2,.2),vx:it(-.8,.8),vy:it(1.4,3.6),vz:it(-.8,.8),drag:.8,buoyancy:1.5,life:it(2.2,4.4),scale0:.9,scale1:4.5,opacity:.86,heat:.65,heatDecay:2,color:16054266}),this._emitSpark(s,i,a,it(-2.5,2.5),it(-1,2.5),it(-2.5,2.5),it(.45,.95),it(3.2,5.4),1,.98,.88)}updateContourRings(t,e,n,s){if(!s||!n){this._contourGroup.visible=!1;return}const i=Ct(t),a=Ct(e),o=this._groundY(i,a);this._contourGroup.visible=!0;const l=Array.isArray(n)?n[0]:n.glass,c=Array.isArray(n)?n[1]:n.brick,h=Array.isArray(n)?n[2]:n.concrete,d=[["glass",l,.22],["brick",c,.28],["concrete",h,.34]];for(let u=0;u<d.length;u++){const[f,m,_]=d[u],p=this._contours[f],g=Ct(m,0);g>.5?(p.mesh.visible=!0,p.mesh.position.set(i,o+_,a),p.mesh.scale.set(g,1,g),p.mat.uniforms.uTime.value=this.time):p.mesh.visible=!1}}getActiveVfxCounts(){let t=0;for(let u=0;u<this.maxParticles;u++)this._smokeData[u].active&&t++;let e=0;for(let u=0;u<this.maxSparks;u++)this._sparkExpiry[u]>this.time&&e++;const n=this._fireballs.length,s=this._shockwaves.length,i=this._wilsons.length,a=this._aerosols.length,o=this._nukes.length,l=this._craterGlows.length,c=this._tracers.length,h=this._decals.length,d=n+s+i+a+l+c;return{fireballs:n,shockwaves:s,wilsons:i,aerosols:a,nukes:o,craterGlows:l,tracers:c,particles:t,sparks:e,decals:h,transientMeshes:d}}getActiveCounts(){return this.getActiveVfxCounts()}update(t){const e=Number(t);if(!Number.isFinite(e)||e<=0)return;const n=Math.min(e,.05);this.time+=n,this._smokeMat.uniforms.uTime.value=this.time,this._sparksMat.uniforms.uTime.value=this.time;for(let a=0;a<this._flashLights.length;a++){const o=this._flashLights[a];if(o.active){if(o.age+=n,o.age>=o.duration){o.active=!1,o.light.intensity=0;continue}if(o.isDouble){let l=0;if(o.age<o.t1)l=o.age/o.t1;else if(o.age<o.tMin){const c=(o.age-o.t1)/(o.tMin-o.t1);l=dn(.95,.24,c)}else if(o.age<o.t2){const c=(o.age-o.tMin)/(o.t2-o.tMin);l=dn(.24,1.18,Math.sin(c*Math.PI*.5)),!o.secondBloomDone&&c>.65&&(o.secondBloomDone=!0,this.postPipeline?.triggerBloomSpike?.(Math.min(.45,o.bloomPower*.85),.45))}else{const c=(o.age-o.t2)/Math.max(.1,o.duration-o.t2);l=1.18*Math.exp(-3.6*c)}o.light.intensity=Math.max(0,o.peakIntensity*l)}else{const l=o.age/o.duration;o.light.intensity=Math.max(0,o.peakIntensity*Math.pow(1-l,2.2))}}}this._contourGroup.visible&&(this._contours.glass.mat.uniforms.uTime.value=this.time,this._contours.brick.mat.uniforms.uTime.value=this.time,this._contours.concrete.mat.uniforms.uTime.value=this.time);for(let a=this._fireballs.length-1;a>=0;a--){const o=this._fireballs[a];o.age+=n;const l=o.age/o.duration;if(l>=1){this.root.remove(o.mesh),o.mat.dispose(),this._fireballs.splice(a,1);continue}const c=1-Math.pow(1-l,2.6),h=dn(o.r0,o.r1,c);o.mesh.scale.set(h,h*(1+l*.14),h),o.mesh.position.y+=o.riseSpeed*n*(.35+l*.85),o.mat.uniforms.uTime.value=this.time,o.mat.uniforms.uProgress.value=l,o.mat.uniforms.uTemp.value=o.temp0*(1-l*.72)}for(let a=this._shockwaves.length-1;a>=0;a--){const o=this._shockwaves[a];o.age+=n;const l=o.age/o.duration;if(l>=1){this.root.remove(o.mesh),o.mat.dispose(),this._shockwaves.splice(a,1);continue}const c=1-Math.pow(1-l,2.15),h=dn(o.r0,o.r1,c);o.isDome?o.mesh.scale.setScalar(h):o.mesh.scale.set(h,1,h),o.mat.uniforms.uProgress.value=l,o.mat.uniforms.uTime&&(o.mat.uniforms.uTime.value=this.time),o.mat.uniforms.uOpacity.value=o.baseOpacity}for(let a=this._wilsons.length-1;a>=0;a--){const o=this._wilsons[a];o.age+=n;const l=o.age/o.duration;if(l>=1){this.root.remove(o.mesh),o.mat.dispose(),this._wilsons.splice(a,1);continue}const c=1-Math.pow(1-l,2),h=dn(o.r0,o.r1,c);o.mesh.scale.set(h,h*(.86-l*.14),h),o.mat.uniforms.uProgress.value=l,o.mat.uniforms.uTime.value=this.time,o.mat.uniforms.uOpacity.value=o.baseOpacity}for(let a=this._aerosols.length-1;a>=0;a--){const o=this._aerosols[a];o.age+=n;const l=o.age/o.duration;if(l>=1){this.root.remove(o.mesh),o.mat.dispose(),this._aerosols.splice(a,1);continue}const c=1-Math.pow(1-l,2.4),h=dn(o.r0,o.r1,c);o.mesh.scale.set(h,h*.62,h),o.mat.uniforms.uProgress.value=l,o.mat.uniforms.uTime.value=this.time}for(let a=this._nukes.length-1;a>=0;a--){const o=this._nukes[a];o.age+=n;const l=o.age/o.duration;if(l>=1){this.root.remove(o.group),o.capMat.dispose(),o.stemMat.dispose(),o.collarMat1.dispose(),o.collarMat2.dispose(),this._nukes.splice(a,1);continue}const c=1-Math.exp(-o.age*.24),h=1-Math.exp(-o.age*.34),d=Vt(o.age/9,0,1),u=1-hx(.86,1,l),f=dn(o.startY,o.capTargetH,c),m=dn(o.fbR*.42,o.capTargetR,h),_=dn(.96,.88,h);o.capPivot.position.y=f,o.capPivot.scale.set(m,m*_,m),o.capPivot.rotation.y+=n*.04;const p=dn(o.fbR*.46,o.capTargetR*.48,h);o.stemMesh.scale.set(p,Math.max(8,f+m*.05),p),o.skirtMesh.scale.set(p*1.15,Math.max(6,o.fbR*.62),p*1.15);const g=Vt(o.age/5,0,1),x=o.age<5.5&&g<.99;if(o.collar1.visible=x,x){o.collar1.position.y=dn(f*.42,f*.78,g);const T=dn(p*.9,m*.92,g);o.collar1.scale.set(T,T*.42,T),o.collarMat1.uniforms.uProgress.value=g,o.collarMat1.uniforms.uTime.value=this.time,o.collarMat1.uniforms.uOpacity.value=.28}const y=Vt((o.age-.8)/4.7,0,1),v=o.age>.8&&o.age<5.5&&y<.99;if(o.collar2.visible=v,v){o.collar2.position.y=dn(f*.25,f*.58,y);const T=dn(p*1.15,m*1.08,y);o.collar2.scale.set(T,T*.34,T),o.collarMat2.uniforms.uProgress.value=y,o.collarMat2.uniforms.uTime.value=this.time,o.collarMat2.uniforms.uOpacity.value=.24}o.capMat.uniforms.uTime.value=this.time,o.capMat.uniforms.uAge.value=o.age,o.capMat.uniforms.uCooling.value=d,o.capMat.uniforms.uLifeFade.value=u,o.stemMat.uniforms.uTime.value=this.time,o.stemMat.uniforms.uAge.value=o.age,o.stemMat.uniforms.uCooling.value=d,o.stemMat.uniforms.uLifeFade.value=u}for(let a=this._craterGlows.length-1;a>=0;a--){const o=this._craterGlows[a];o.age+=n;const l=o.age/o.duration;if(l>=1){this.root.remove(o.mesh),o.mat.dispose(),this._craterGlows.splice(a,1);continue}o.mat.uniforms.uTime.value=this.time,o.mat.uniforms.uHeat.value=Math.pow(1-l,1.45)*1.15}for(let a=this._tracers.length-1;a>=0;a--){const o=this._tracers[a];o.age+=n;const l=o.age/o.life;if(l>=1){this.root.remove(o.line),o.geo.dispose(),o.mat.dispose(),this._tracers.splice(a,1);continue}o.mat.opacity=(1-l)*.92}let s=!1;for(let a=0;a<this._smokeCap;a++){const o=this._smokeData[a];if(!o.active)continue;if(s=!0,o.age+=n,o.age>=o.life){o.active=!1,this._smOpacity[a]=0,this._smScales[a]=0,this._smOffsets[a*3+1]=-9999;continue}const l=o.age/o.life,c=Math.exp(-o.drag*n);o.vx*=c,o.vz*=c,o.vy=(o.vy+o.buoyancy*n)*c,o.x+=o.vx*n,o.y+=o.vy*n,o.z+=o.vz*n,o.y<.25&&o.vy<0&&(o.y=.25,o.vy=0),o.rot+=o.rotVel*n;const h=a*3;this._smOffsets[h]=o.x,this._smOffsets[h+1]=o.y,this._smOffsets[h+2]=o.z,this._smScales[a]=dn(o.scale0,o.scale1,Math.pow(l,.72)),this._smRots[a]=o.rot,this._smProg[a]=l,this._smOpacity[a]=o.opacity,this._smHeat[a]=o.heat0*Math.exp(-o.heatDecay*o.age),this._smColor[h]=o.r,this._smColor[h+1]=o.g,this._smColor[h+2]=o.b}s&&(this._smOffsetAttr.needsUpdate=!0,this._smScaleAttr.needsUpdate=!0,this._smRotAttr.needsUpdate=!0,this._smProgAttr.needsUpdate=!0,this._smOpacityAttr.needsUpdate=!0,this._smHeatAttr.needsUpdate=!0,this._smColorAttr.needsUpdate=!0);let i=!1;for(let a=0;a<this._shardCap;a++){const o=this._shards[a];if(!o.active)continue;if(i=!0,o.age+=n,o.age>=o.life){o.active=!1,this._shardDummy.scale.set(0,0,0),this._shardDummy.updateMatrix(),this._shardMesh.setMatrixAt(a,this._shardDummy.matrix);continue}o.vy-=14*n,o.x+=o.vx*n,o.y+=o.vy*n,o.z+=o.vz*n,o.y<.08&&(o.y=.08,o.vy*=-.35,o.vx*=.65,o.vz*=.65),o.rx+=o.vrx*n,o.ry+=o.vry*n,o.rz+=o.vrz*n;const l=o.scale*(1-Math.pow(o.age/o.life,3));this._shardDummy.position.set(o.x,o.y,o.z),this._shardDummy.rotation.set(o.rx,o.ry,o.rz),this._shardDummy.scale.set(l*1.4,l*.25,l),this._shardDummy.updateMatrix(),this._shardMesh.setMatrixAt(a,this._shardDummy.matrix)}i&&(this._shardMesh.instanceMatrix.needsUpdate=!0)}reset(){for(let t=0;t<this._fireballs.length;t++)this.root.remove(this._fireballs[t].mesh),this._fireballs[t].mat.dispose();this._fireballs.length=0;for(let t=0;t<this._shockwaves.length;t++)this.root.remove(this._shockwaves[t].mesh),this._shockwaves[t].mat.dispose();this._shockwaves.length=0;for(let t=0;t<this._wilsons.length;t++)this.root.remove(this._wilsons[t].mesh),this._wilsons[t].mat.dispose();this._wilsons.length=0;for(let t=0;t<this._aerosols.length;t++)this.root.remove(this._aerosols[t].mesh),this._aerosols[t].mat.dispose();this._aerosols.length=0;for(let t=0;t<this._nukes.length;t++){const e=this._nukes[t];this.root.remove(e.group),e.capMat.dispose(),e.stemMat.dispose(),e.collarMat1.dispose(),e.collarMat2.dispose()}this._nukes.length=0;for(let t=0;t<this._craterGlows.length;t++)this.root.remove(this._craterGlows[t].mesh),this._craterGlows[t].mat.dispose();this._craterGlows.length=0;for(let t=0;t<this._decals.length;t++){const e=this._decals[t];this.root.remove(e.mesh),e.isOwnedMat&&e.mat?.dispose&&e.mat.dispose()}this._decals.length=0;for(let t=0;t<this._tracers.length;t++){const e=this._tracers[t];this.root.remove(e.line),e.geo.dispose(),e.mat.dispose()}this._tracers.length=0;for(let t=0;t<this._flashLights.length;t++)this._flashLights[t].active=!1,this._flashLights[t].light.intensity=0;for(let t=0;t<this._smokeCap;t++)this._smokeData[t].active=!1,this._smOpacity[t]=0,this._smScales[t]=0,this._smOffsets[t*3+1]=-9999;this._smOffsetAttr.needsUpdate=!0,this._smScaleAttr.needsUpdate=!0,this._smOpacityAttr.needsUpdate=!0;for(let t=0;t<this._sparkCap;t++)this._spBirthAttr.array[t]=-999,this._sparkExpiry[t]=-1;this._spBirthAttr.needsUpdate=!0,this._shardDummy.scale.set(0,0,0),this._shardDummy.updateMatrix();for(let t=0;t<this._shardCap;t++)this._shards[t].active=!1,this._shardMesh.setMatrixAt(t,this._shardDummy.matrix);this._shardMesh.instanceMatrix.needsUpdate=!0,this._contourGroup.visible=!1}dispose(){this.reset(),Object.values(this._contours).forEach(t=>{t?.mat?.dispose&&t.mat.dispose()}),this._smokeGeo.dispose(),this._smokeMat.dispose(),this._sparksGeo.dispose(),this._sparksMat.dispose(),this._shardMat.dispose(),this._geoSphereHi.dispose(),this._geoSphereMid.dispose(),this._geoHemi.dispose(),this._geoPlane.dispose(),this._geoPlaneFlat.dispose(),this._geoTorusCap.dispose(),this._geoTorusCollar.dispose(),this._geoStem.dispose(),this._geoSkirt.dispose(),this._geoCapPlug.dispose(),this._geoShard.dispose(),this.scene.remove(this.root)}}const dx=343,fx=8,px=.15,zh=14e3,mx=420,gx=800,Lh=48,_x=36,Jt=1e-4;function xe(r,t,e){return r<t?t:r>e?e:r}function ke(r,t=0){return Number.isFinite(r)?r:t}function me(r,t){return r+Math.random()*(t-r)}class vx{constructor(){this.ctx=null,this.muted=!1,this.timeScale=1,this.unlocked=!1,this.disposed=!1,this._masterGain=null,this._dcFilter=null,this._compressor=null,this._dryBus=null,this._reverbSend=null,this._convolver=null,this._reverbLPF=null,this._reverbReturn=null,this._worldBus=null,this._worldReverbSend=null,this._buffers=null,this._impulseBuffer=null,this._curves=null,this._activeSources=new Set,this._activeVoices=0,this._lastFireCrackleAt=0,this._voiceTimer=0,this._unlockPromise=null,this._gestureEvents=["pointerdown","touchstart","keydown"],this._onGesture=this._handleGesture.bind(this),this._listenersAttached=!1,this._attachGestureListeners()}_attachGestureListeners(){if(!(this._listenersAttached||this.disposed||typeof window>"u")){for(let t=0;t<this._gestureEvents.length;t++)window.addEventListener(this._gestureEvents[t],this._onGesture,{passive:!0,capture:!0});this._listenersAttached=!0}}_removeGestureListeners(){if(!(!this._listenersAttached||typeof window>"u")){for(let t=0;t<this._gestureEvents.length;t++)window.removeEventListener(this._gestureEvents[t],this._onGesture,{capture:!0});this._listenersAttached=!1}}_handleGesture(){this.unlock()}_initGraph(){if(this.ctx||this.disposed||typeof window>"u")return!1;const t=window.AudioContext||window.webkitAudioContext;if(!t)return!1;let e;try{e=new t}catch{return!1}this.ctx=e;const n=e.createBiquadFilter();n.type="highpass",n.frequency.value=18,n.Q.value=.707;const s=e.createDynamicsCompressor();s.threshold.value=-14,s.knee.value=18,s.ratio.value=8,s.attack.value=.003,s.release.value=.22;const i=e.createGain();i.gain.value=this.muted?0:.88;const a=e.createGain();a.gain.value=.92;const o=e.createGain();o.gain.value=.78;const l=e.createBiquadFilter();l.type="lowpass",l.frequency.value=4400,l.Q.value=.55;const c=e.createGain();return c.gain.value=.72,this._dcFilter=n,this._compressor=s,this._masterGain=i,this._dryBus=a,this._reverbSend=o,this._reverbLPF=l,this._reverbReturn=c,a.connect(i),i.connect(n),n.connect(s),s.connect(e.destination),l.connect(c),c.connect(i),this._curves=this._createCurves(),this._buffers=this._createNoiseBuffers(e),this._impulseBuffer=this._createUrbanImpulseResponse(e,2.6),this._rebuildWorldBuses(),!0}_rebuildWorldBuses(){const t=this.ctx;if(!t)return;const e=t.createConvolver();e.normalize=!1,e.buffer=this._impulseBuffer;const n=t.createGain();n.gain.value=1;const s=t.createGain();s.gain.value=1,n.connect(this._dryBus),s.connect(this._reverbSend),this._reverbSend.connect(e),e.connect(this._reverbLPF),this._convolver=e,this._worldBus=n,this._worldReverbSend=s}_createCurves(){const e=a=>{const o=new Float32Array(2048),l=Math.tanh(a);for(let c=0;c<2048;c++){const h=c*2/2047-1;o[c]=Math.tanh(a*h)/l}return o},n=new Float32Array(2048),s=Math.tanh(0),i=Math.max(Math.abs(Math.tanh(4.2+.28)),Math.abs(Math.tanh(-4.2+.28)));for(let a=0;a<2048;a++){const o=a*2/2047-1;n[a]=(Math.tanh(4.2*o+.28*o*o)-s)/i}return{softSat:e(2.6),subDrive:n,crack:e(6.2)}}_createNoiseBuffers(t){const e=t.sampleRate,n=Math.floor(e*2),s=t.createBuffer(2,n,e);for(let m=0;m<2;m++){const _=s.getChannelData(m);for(let p=0;p<n;p++)_[p]=Math.random()*2-1}const i=Math.floor(e*3),a=t.createBuffer(2,i,e);for(let m=0;m<2;m++){const _=a.getChannelData(m);let p=0,g=0,x=0,y=0,v=0,T=0,b=0,E=0;for(let S=0;S<i;S++){const w=Math.random()*2-1;p=.99886*p+w*.0555179,g=.99332*g+w*.0750759,x=.969*x+w*.153852,y=.8665*y+w*.3104856,v=.55*v+w*.5329522,T=-.7616*T-w*.016898;const C=p+g+x+y+v+T+b+w*.5362;b=w*.115926,_[S]=C;const U=Math.abs(C);U>E&&(E=U)}const A=E>0?.92/E:1;for(let S=0;S<i;S++)_[S]*=A}const o=Math.floor(e*4),l=t.createBuffer(2,o,e),c=Math.exp(-2*Math.PI*14/e);for(let m=0;m<2;m++){const _=l.getChannelData(m);let p=0,g=0,x=0,y=0;for(let T=0;T<o;T++){const b=Math.random()*2-1;p=(p+.025*b)/1.025;const E=c*(x+p-g);g=p,x=E,_[T]=E;const A=Math.abs(E);A>y&&(y=A)}const v=y>0?.92/y:1;for(let T=0;T<o;T++)_[T]*=v}const h=Math.max(64,Math.round(e/65)),d=Math.floor(e*.65),u=t.createBuffer(1,d,e),f=u.getChannelData(0);for(let m=0;m<d;m++){const _=m%h/h,p=_<.08?_/.08:Math.exp(-((_-.08)*5.8));f[m]=.14+.86*p*me(.88,1.08)}return{white:s,pink:a,brown:l,gauPulse:u}}_createUrbanImpulseResponse(t,e=2.6){const n=t.sampleRate,s=Math.floor(n*e),i=t.createBuffer(2,s,n),a=[{ms:35,gL:.54,gR:.36,spreadMs:3.5,cutoff:4600},{ms:62,gL:.28,gR:.49,spreadMs:4.5,cutoff:3800},{ms:95,gL:.42,gR:.25,spreadMs:5.5,cutoff:3100},{ms:138,gL:.22,gR:.35,spreadMs:6.5,cutoff:2500},{ms:185,gL:.27,gR:.19,spreadMs:8,cutoff:1950}],o=Math.floor(n*.14);for(let l=0;l<2;l++){const c=i.getChannelData(l);c[0]=.28,s>1&&(c[1]=.08);let h=0,d=0;const u=Math.floor(n*.022);for(let p=u;p<s;p++){const g=p/n,x=p/s,y=.22*Math.exp(-g/.42)+.14*Math.exp(-g/.96),v=Math.min(1,(p-u)/(n*.055)),T=5500*Math.pow(380/5500,Math.pow(x,.72)),b=1-Math.exp(-2*Math.PI*T/n),E=Math.random()*2-1;h+=b*(E-h),d+=b*(h-d),c[p]+=d*y*v}for(let p=0;p<a.length;p++){const g=a[p],x=Math.floor(g.ms/1e3*n),y=Math.max(4,Math.floor(g.spreadMs/1e3*n)),v=l===0?g.gL:g.gR,T=1-Math.exp(-2*Math.PI*g.cutoff/n);let b=0;const E=l===0?0:Math.floor((p%2===0?1:-1)*.0012*n),A=Math.max(2,x+E);A<s&&(c[A]+=v*.42);for(let S=0;S<y&&A+S<s;S++){const w=Math.exp(-S/(y*.38)),C=Math.random()*2-1;b+=T*(C-b),c[A+S]+=b*v*w*.85}}for(let p=0;p<o;p++){const g=s-1-p;g>=0&&(c[g]*=p/o)}let f=0;for(let p=0;p<s;p++)f+=c[p]*c[p];const m=Math.sqrt(f/s),_=m>0?xe(.11/m,.25,1.35):1;for(let p=0;p<s;p++)c[p]*=_}return i}unlock(){if(this.disposed||!this.ctx&&!this._initGraph())return!1;if(this.ctx.state==="running")return this.unlocked=!0,this._removeGestureListeners(),!0;if(this.ctx.state==="suspended"&&!this._unlockPromise)try{const t=this.ctx.resume();t&&typeof t.then=="function"&&(this._unlockPromise=t.then(()=>{this._unlockPromise=null,this.ctx&&this.ctx.state==="running"&&(this.unlocked=!0,this._removeGestureListeners())}).catch(()=>{this._unlockPromise=null}))}catch{this._unlockPromise=null}return this.unlocked}setMuted(t){if(this.muted=!!t,this._masterGain&&this.ctx){const e=this.ctx.currentTime;this._masterGain.gain.cancelScheduledValues(e),this._masterGain.gain.setTargetAtTime(this.muted?0:.88,e,.015)}}isMuted(){return this.muted}setTimeScale(t){const e=ke(t,1);this.timeScale=xe(e,.05,4)}_canPlay(t=!1){if(this.disposed||this.muted||!this.ctx||!this._worldBus||this.ctx.state!=="running")return!1;const e=t?_x:Lh+8;return!(this._activeVoices>=e)}_arrivalDelay(t){const e=Math.max(0,ke(t,0));return Math.min(fx,e/dx)/Math.max(px,this.timeScale)}_timeStretch(){return 1/xe(this.timeScale,.35,1.6)}_airCutoff(t){const e=Math.max(0,ke(t,0)),n=Math.min(1,e/gx);return zh*Math.pow(mx/zh,Math.pow(n,.72))}_distGain(t,e=38,n=.03){const s=Math.max(0,ke(t,0)),i=e/(e+s);return xe(i,n,1)}_registerSource(t,e=null){this._activeSources.add(t),this._activeVoices++;let n=!1;t.onended=()=>{if(!n){n=!0,this._activeSources.delete(t),this._activeVoices>0&&this._activeVoices--;try{t.disconnect()}catch{}if(e)if(typeof e=="function")e();else try{e.disconnect()}catch{}}}}_createNoiseSource(t,e=!0){const n=this.ctx.createBufferSource();return n.buffer=t,n.loop=e,n}_randomOffset(t){return Math.random()*Math.max(0,t.duration-.05)}_createSpatialBus(t,e={}){const n=this.ctx,s=Math.max(0,ke(t,0)),i=ke(e.refDist,40),a=ke(e.floor,.03),o=ke(e.reverbBoost,1),l=xe(s/600,0,1),c=n.createGain(),h=this._distGain(s,i,a)*ke(e.gain,1);c.gain.value=h;const d=n.createBiquadFilter();d.type="lowpass",d.frequency.value=this._airCutoff(s),d.Q.value=.62;let u=d;c.connect(d);let f=null;if(typeof n.createStereoPanner=="function"){f=n.createStereoPanner();const b=Number.isFinite(e.pan)?e.pan:me(-.28,.28);f.pan.value=xe(b,-1,1),u.connect(f),u=f}const m=n.createGain(),_=n.createGain(),p=xe((.2+l*.58)*o,.06,1.25),g=xe(1-l*.36,.42,1);m.gain.value=g,_.gain.value=p,u.connect(m),u.connect(_),m.connect(this._worldBus),_.connect(this._worldReverbSend);let x=0,y=!1;const v=()=>{if(!y){y=!0;try{c.disconnect()}catch{}try{d.disconnect()}catch{}try{f&&f.disconnect()}catch{}try{m.disconnect()}catch{}try{_.disconnect()}catch{}}};return{input:c,airLPF:d,dryGain:m,wetGain:_,track:(b,E=null)=>{x++,this._registerSource(b,()=>{if(E)try{E.disconnect()}catch{}x--,x<=0&&v()})},dispose:v}}_createShaper(t){const e=this.ctx.createWaveShaper();return e.curve=t,e.oversample="2x",e}playDetonation(t,e,n={}){if(!this._canPlay())return;const s=this.ctx,i=Math.max(.1,ke(t,10)),a=Math.max(0,ke(e,50)),o=Math.cbrt(i),l=this._timeStretch(),c=s.currentTime+this._arrivalDelay(a),h=xe(.15+.145*o,.18,2.25)*l,d=xe(.85+.42*o,.9,5.2)*l,u=xe(.45+Math.log10(1+i)*.28,.45,1.35),f=this._createSpatialBus(a,{refDist:32+o*16,floor:.05,gain:xe(.75+Math.log10(1+i)*.18,.65,1.3),pan:n.pan,reverbBoost:ke(n.reverbBoost,1)*(1+Math.min(.45,o*.04))}),m=xe(.055+.016*o,.055,.22)*l,_=this._createNoiseSource(this._buffers.white,!0),p=s.createBiquadFilter();p.type="bandpass",p.frequency.setValueAtTime(xe(3200-o*120,1400,3400),c),p.frequency.exponentialRampToValueAtTime(xe(950-o*35,380,980),c+m),p.Q.value=.85;const g=this._createShaper(this._curves.crack),x=s.createGain();x.gain.setValueAtTime(Jt,c),x.gain.linearRampToValueAtTime(.92*u,c+.002),x.gain.exponentialRampToValueAtTime(.28*u,c+Math.min(.018,m*.3)),x.gain.exponentialRampToValueAtTime(Jt,c+m),_.connect(p),p.connect(g),g.connect(x),x.connect(f.input),_.start(c,this._randomOffset(this._buffers.white)),_.stop(c+m+.04),f.track(_);const y=me(.008,.017)*l,v=this._createNoiseSource(this._buffers.white,!0),T=s.createBiquadFilter();T.type="bandpass",T.frequency.value=me(1200,2400),T.Q.value=1.1;const b=s.createGain();b.gain.setValueAtTime(Jt,c+y),b.gain.linearRampToValueAtTime(.42*u,c+y+.003),b.gain.exponentialRampToValueAtTime(Jt,c+y+m*.85),v.connect(T),T.connect(b),b.connect(f.input),v.start(c+y,this._randomOffset(this._buffers.white)),v.stop(c+y+m+.04),f.track(v);const E=xe(h*1.9+.35*l,.45,3.6*l),A=xe(60-o*1.6,40,60),S=xe(28-o*.65,19,30),w=s.createOscillator();w.type="sine",w.frequency.setValueAtTime(A*1.18,c),w.frequency.exponentialRampToValueAtTime(A,c+.035),w.frequency.exponentialRampToValueAtTime(S,c+E);const C=s.createOscillator();C.type="triangle",C.frequency.setValueAtTime(A*1.52,c),C.frequency.exponentialRampToValueAtTime(S*1.32,c+E*.88);const U=s.createGain();U.gain.value=.34;const N=this._createShaper(this._curves.subDrive),L=s.createBiquadFilter();L.type="lowpass",L.frequency.value=210,L.Q.value=.7;const X=s.createGain();X.gain.setValueAtTime(Jt,c),X.gain.linearRampToValueAtTime(.95*u,c+.012),X.gain.setValueAtTime(.86*u,c+Math.min(.08,E*.14)),X.gain.exponentialRampToValueAtTime(Jt,c+E),w.connect(N),C.connect(U),U.connect(N),N.connect(L),L.connect(X),X.connect(f.input),w.start(c),C.start(c),w.stop(c+E+.05),C.stop(c+E+.05),f.track(w),f.track(C);const O=this._createNoiseSource(this._buffers.brown,!0),q=s.createBiquadFilter();q.type="lowpass",q.frequency.setValueAtTime(xe(920-o*28,360,920),c),q.frequency.exponentialRampToValueAtTime(105,c+d),q.Q.value=.8;const k=s.createGain();k.gain.setValueAtTime(Jt,c),k.gain.linearRampToValueAtTime(.82*u,c+.018),k.gain.exponentialRampToValueAtTime(.32*u,c+d*.36),k.gain.exponentialRampToValueAtTime(Jt,c+d);const H=this._createShaper(this._curves.softSat);O.connect(q),q.connect(H),H.connect(k),k.connect(f.input),O.start(c,this._randomOffset(this._buffers.brown)),O.stop(c+d+.05),f.track(O);const K=d*.78,W=this._createNoiseSource(this._buffers.pink,!0),j=s.createBiquadFilter();j.type="lowpass",j.frequency.setValueAtTime(xe(1650-o*50,580,1650),c),j.frequency.exponentialRampToValueAtTime(190,c+K),j.Q.value=.55;const tt=s.createGain();tt.gain.setValueAtTime(Jt,c),tt.gain.linearRampToValueAtTime(.55*u,c+.01),tt.gain.exponentialRampToValueAtTime(.18*u,c+K*.28),tt.gain.exponentialRampToValueAtTime(Jt,c+K),W.connect(j),j.connect(tt),tt.connect(f.input),W.start(c,this._randomOffset(this._buffers.pink)),W.stop(c+K+.05),f.track(W);const Y=c+h*.68,ot=xe(.45+.22*o,.5,2.8)*l,Z=Y+ot*.42,D=this._createNoiseSource(this._buffers.pink,!0),rt=s.createBiquadFilter();rt.type="bandpass",rt.Q.value=1.65,rt.frequency.setValueAtTime(220,Y),rt.frequency.exponentialRampToValueAtTime(xe(820-o*20,420,880),Z),rt.frequency.exponentialRampToValueAtTime(190,Y+ot);const dt=s.createGain();dt.gain.setValueAtTime(Jt,Y),dt.gain.linearRampToValueAtTime(.32*u,Z),dt.gain.exponentialRampToValueAtTime(Jt,Y+ot),D.connect(rt),rt.connect(dt),dt.connect(f.input),D.start(Y,this._randomOffset(this._buffers.pink)),D.stop(Y+ot+.05),f.track(D)}playNuclearDetonation(t,e){if(!this._canPlay())return;const n=this.ctx,s=Math.max(.1,ke(t,15)),i=Math.max(0,ke(e,400)),a=Math.cbrt(s),o=this._timeStretch(),l=n.currentTime+this._arrivalDelay(i),c=xe(5+Math.log10(1+s)*1.18,5.2,8.2)*o,h=xe(3+Math.log10(1+s)*.72,3,5)*o,d=this._createSpatialBus(i,{refDist:320+a*220,floor:.24,gain:xe(1.05+Math.log10(1+s)*.14,1,1.45),pan:me(-.14,.14),reverbBoost:1.55}),u=xe(.12+a*.032,.12,.32)*o,f=[{dt:0,gain:1,freq:2600,dur:.18*o},{dt:u,gain:.86,freq:1450,dur:.28*o}];for(let H=0;H<f.length;H++){const K=f[H],W=l+K.dt,j=this._createNoiseSource(this._buffers.white,!0),tt=n.createBiquadFilter();tt.type="bandpass",tt.frequency.setValueAtTime(K.freq,W),tt.frequency.exponentialRampToValueAtTime(280,W+K.dur),tt.Q.value=.68;const Y=this._createShaper(this._curves.crack),ot=n.createGain();ot.gain.setValueAtTime(Jt,W),ot.gain.linearRampToValueAtTime(K.gain,W+.004),ot.gain.exponentialRampToValueAtTime(.28*K.gain,W+K.dur*.32),ot.gain.exponentialRampToValueAtTime(Jt,W+K.dur),j.connect(tt),tt.connect(Y),Y.connect(ot),ot.connect(d.input),j.start(W,this._randomOffset(this._buffers.white)),j.stop(W+K.dur+.05),d.track(j)}const m=n.createOscillator();m.type="sine",m.frequency.setValueAtTime(55,l),m.frequency.exponentialRampToValueAtTime(28,l+h*.55),m.frequency.exponentialRampToValueAtTime(19,l+h);const _=n.createOscillator();_.type="triangle",_.frequency.setValueAtTime(72,l),_.frequency.exponentialRampToValueAtTime(31,l+h*.6),_.frequency.exponentialRampToValueAtTime(21,l+h);const p=n.createGain();p.gain.value=.42;const g=this._createShaper(this._curves.subDrive),x=n.createBiquadFilter();x.type="lowpass",x.frequency.value=145,x.Q.value=.75;const y=n.createGain();y.gain.setValueAtTime(Jt,l),y.gain.linearRampToValueAtTime(1.1,l+.025),y.gain.setValueAtTime(.95,l+.45*o),y.gain.exponentialRampToValueAtTime(.32,l+h*.58),y.gain.exponentialRampToValueAtTime(Jt,l+h),m.connect(g),_.connect(p),p.connect(g),g.connect(x),x.connect(y),y.connect(d.input),m.start(l),_.start(l),m.stop(l+h+.06),_.stop(l+h+.06),d.track(m),d.track(_);const v=this._createNoiseSource(this._buffers.brown,!0),T=n.createBiquadFilter();T.type="lowpass",T.frequency.setValueAtTime(580,l),T.frequency.exponentialRampToValueAtTime(240,l+c*.38),T.frequency.exponentialRampToValueAtTime(75,l+c),T.Q.value=.9;const b=n.createGain();b.gain.setValueAtTime(Jt,l),b.gain.linearRampToValueAtTime(.95,l+.06);const E=[.65,1.35,2.25,3.35,4.55];for(let H=0;H<E.length;H++){const K=l+E[H]*(c/6.2);if(K<l+c-.5){const W=Math.max(.08,.72*Math.pow(.74,H));b.gain.linearRampToValueAtTime(W*.62,K-.14),b.gain.linearRampToValueAtTime(W,K)}}b.gain.exponentialRampToValueAtTime(Jt,l+c);const A=this._createShaper(this._curves.softSat);v.connect(T),T.connect(A),A.connect(b),b.connect(d.input),v.start(l,this._randomOffset(this._buffers.brown)),v.stop(l+c+.08),d.track(v);const S=c*.85,w=this._createNoiseSource(this._buffers.pink,!0),C=n.createBiquadFilter();C.type="lowpass",C.frequency.setValueAtTime(920,l),C.frequency.exponentialRampToValueAtTime(140,l+S);const U=n.createGain();U.gain.setValueAtTime(Jt,l),U.gain.linearRampToValueAtTime(.58,l+.04),U.gain.exponentialRampToValueAtTime(.18,l+S*.35),U.gain.exponentialRampToValueAtTime(Jt,l+S),w.connect(C),C.connect(U),U.connect(d.input),w.start(l,this._randomOffset(this._buffers.pink)),w.stop(l+S+.05),d.track(w);const N=l+xe(.85+a*.12,.85,1.8)*o,L=xe(2.8+a*.35,2.8,5.2)*o,X=N+L*.38,O=this._createNoiseSource(this._buffers.pink,!0),q=n.createBiquadFilter();q.type="bandpass",q.Q.value=1.3,q.frequency.setValueAtTime(160,N),q.frequency.exponentialRampToValueAtTime(540,X),q.frequency.exponentialRampToValueAtTime(140,N+L);const k=n.createGain();k.gain.setValueAtTime(Jt,N),k.gain.linearRampToValueAtTime(.54,X),k.gain.exponentialRampToValueAtTime(Jt,N+L),O.connect(q),q.connect(k),k.connect(d.input),O.start(N,this._randomOffset(this._buffers.pink)),O.stop(N+L+.05),d.track(O)}playCollapse(t,e=1){if(!this._canPlay())return;const n=this.ctx,s=Math.max(0,ke(t,60)),i=xe(ke(e,1),.3,3),a=this._timeStretch(),o=n.currentTime+this._arrivalDelay(s),l=this._createSpatialBus(s,{refDist:52+i*16,floor:.04,gain:xe(.62+i*.2,.5,1.15),reverbBoost:1.18}),c=xe(1.4+i*.85,1.5,3.8)*a,h=this._createNoiseSource(this._buffers.brown,!0),d=n.createBiquadFilter();d.type="lowpass",d.frequency.setValueAtTime(340,o),d.frequency.exponentialRampToValueAtTime(92,o+c);const u=n.createGain();u.gain.setValueAtTime(Jt,o),u.gain.linearRampToValueAtTime(.65,o+.14*a),u.gain.exponentialRampToValueAtTime(.28,o+c*.55),u.gain.exponentialRampToValueAtTime(Jt,o+c),h.connect(d),d.connect(u),u.connect(l.input),h.start(o,this._randomOffset(this._buffers.brown)),h.stop(o+c+.06),l.track(h);const f=Math.min(12,Math.max(5,Math.round(6+i*3)));for(let m=0;m<f;m++){const _=o+me(0,c*.72),p=me(.14,.34)*a,g=me(.32,.78)*(1-m/(f+2)*.45),x=this._createNoiseSource(this._buffers.brown,!0),y=n.createBiquadFilter();y.type="lowpass",y.frequency.setValueAtTime(me(180,440),_),y.frequency.exponentialRampToValueAtTime(75,_+p),y.Q.value=1.05;const v=n.createGain();if(v.gain.setValueAtTime(Jt,_),v.gain.linearRampToValueAtTime(g,_+.008),v.gain.exponentialRampToValueAtTime(Jt,_+p),x.connect(y),y.connect(v),v.connect(l.input),x.start(_,this._randomOffset(this._buffers.brown)),x.stop(_+p+.03),l.track(x),m%2===0){const T=n.createOscillator();T.type="sine";const b=me(52,88);T.frequency.setValueAtTime(b,_),T.frequency.exponentialRampToValueAtTime(b*.46,_+.14*a);const E=n.createGain();E.gain.setValueAtTime(Jt,_),E.gain.linearRampToValueAtTime(g*.45,_+.006),E.gain.exponentialRampToValueAtTime(Jt,_+.15*a),T.connect(E),E.connect(l.input),T.start(_),T.stop(_+.17*a),l.track(T)}}}playGlassShatter(t){if(!this._canPlay(!0))return;const e=this.ctx,n=Math.max(0,ke(t,40)),s=this._timeStretch(),i=e.currentTime+this._arrivalDelay(n),a=this._createSpatialBus(n,{refDist:30,floor:.02,gain:.56,reverbBoost:.9}),o=Math.max(4,Lh-this._activeVoices),l=Math.min(o,Math.floor(me(12,23))),c=.52*s;for(let h=0;h<l;h++){const d=h<l*.45?me(0,.16):me(.08,1),u=i+d*c,f=me(.018,.055)*s,m=typeof e.createStereoPanner=="function"?e.createStereoPanner():null;m&&(m.pan.value=me(-.85,.85),m.connect(a.input));const _=m||a.input;if(h%3===0){const p=e.createOscillator();p.type=h%2===0?"sine":"triangle";const g=me(2800,7800);p.frequency.setValueAtTime(g,u),p.frequency.exponentialRampToValueAtTime(g*me(.92,1.04),u+f*2.2);const x=e.createGain();x.gain.setValueAtTime(Jt,u),x.gain.linearRampToValueAtTime(me(.08,.2),u+.002),x.gain.exponentialRampToValueAtTime(Jt,u+f*2.4),p.connect(x),x.connect(_),p.start(u),p.stop(u+f*2.6+.02),a.track(p,m)}else{const p=this._createNoiseSource(this._buffers.white,!0),g=e.createBiquadFilter();g.type="bandpass",g.frequency.value=me(2600,7600),g.Q.value=me(2.4,5.5);const x=e.createGain();x.gain.setValueAtTime(Jt,u),x.gain.linearRampToValueAtTime(me(.18,.42),u+.002),x.gain.exponentialRampToValueAtTime(Jt,u+f),p.connect(g),g.connect(x),x.connect(_),p.start(u,this._randomOffset(this._buffers.white)),p.stop(u+f+.02),a.track(p,m)}}}playTankCannon(t){if(!this._canPlay())return;const e=this.ctx,n=Math.max(0,ke(t,40)),s=this._timeStretch(),i=e.currentTime+this._arrivalDelay(n),a=this._createSpatialBus(n,{refDist:55,floor:.05,gain:.96,reverbBoost:1.25}),o=.075*s,l=this._createNoiseSource(this._buffers.white,!0),c=e.createBiquadFilter();c.type="bandpass",c.frequency.setValueAtTime(2400,i),c.frequency.exponentialRampToValueAtTime(620,i+o),c.Q.value=.75;const h=this._createShaper(this._curves.crack),d=e.createGain();d.gain.setValueAtTime(Jt,i),d.gain.linearRampToValueAtTime(.95,i+.002),d.gain.exponentialRampToValueAtTime(Jt,i+o),l.connect(c),c.connect(h),h.connect(d),d.connect(a.input),l.start(i,this._randomOffset(this._buffers.white)),l.stop(i+o+.03),a.track(l);const u=.36*s,f=e.createOscillator();f.type="sine",f.frequency.setValueAtTime(142,i),f.frequency.exponentialRampToValueAtTime(36,i+u);const m=this._createShaper(this._curves.subDrive),_=e.createGain();_.gain.setValueAtTime(Jt,i),_.gain.linearRampToValueAtTime(.9,i+.005),_.gain.exponentialRampToValueAtTime(Jt,i+u),f.connect(m),m.connect(_),_.connect(a.input),f.start(i),f.stop(i+u+.03),a.track(f);const p=.58*s,g=this._createNoiseSource(this._buffers.brown,!0),x=e.createBiquadFilter();x.type="lowpass",x.frequency.setValueAtTime(880,i),x.frequency.exponentialRampToValueAtTime(135,i+p);const y=e.createGain();y.gain.setValueAtTime(Jt,i),y.gain.linearRampToValueAtTime(.75,i+.01),y.gain.exponentialRampToValueAtTime(Jt,i+p),g.connect(x),x.connect(y),y.connect(a.input),g.start(i,this._randomOffset(this._buffers.brown)),g.stop(i+p+.03),a.track(g);const v=i+.29*s,T=.65*s,b=this._createNoiseSource(this._buffers.brown,!0),E=e.createBiquadFilter();E.type="lowpass",E.frequency.setValueAtTime(420,v),E.frequency.exponentialRampToValueAtTime(120,v+T);const A=e.createGain();A.gain.setValueAtTime(Jt,v),A.gain.linearRampToValueAtTime(.32,v+.04),A.gain.exponentialRampToValueAtTime(Jt,v+T),b.connect(E),E.connect(A),A.connect(a.input),b.start(v,this._randomOffset(this._buffers.brown)),b.stop(v+T+.04),a.track(b)}playArmorRicochet(t){if(!this._canPlay())return;const e=this.ctx,n=Math.max(0,ke(t,30)),s=this._timeStretch(),i=e.currentTime+this._arrivalDelay(n),a=this._createSpatialBus(n,{refDist:38,floor:.03,gain:.72,reverbBoost:.85}),o=this._createNoiseSource(this._buffers.white,!0),l=e.createBiquadFilter();l.type="bandpass",l.frequency.value=me(3100,4400),l.Q.value=14;const c=e.createGain();c.gain.setValueAtTime(Jt,i),c.gain.linearRampToValueAtTime(.85,i+.002),c.gain.exponentialRampToValueAtTime(Jt,i+.09*s),o.connect(l),l.connect(c),c.connect(a.input),o.start(i,this._randomOffset(this._buffers.white)),o.stop(i+.11*s),a.track(o);const h=me(.36,.52)*s,d=e.createOscillator();d.type="triangle";const u=2200*me(.95,1.08);d.frequency.setValueAtTime(u,i),d.frequency.exponentialRampToValueAtTime(u*1.14,i+.025*s),d.frequency.exponentialRampToValueAtTime(650*me(.94,1.05),i+h);const f=e.createBiquadFilter();f.type="bandpass",f.frequency.setValueAtTime(u,i),f.frequency.exponentialRampToValueAtTime(680,i+h),f.Q.value=3.2;const m=e.createGain();m.gain.setValueAtTime(Jt,i),m.gain.linearRampToValueAtTime(.55,i+.006),m.gain.exponentialRampToValueAtTime(.28,i+h*.35),m.gain.exponentialRampToValueAtTime(Jt,i+h),d.connect(f),f.connect(m),m.connect(a.input),d.start(i),d.stop(i+h+.03),a.track(d)}playArmorPenetration(t){if(!this._canPlay())return;const e=this.ctx,n=Math.max(0,ke(t,30)),s=this._timeStretch(),i=e.currentTime+this._arrivalDelay(n),a=this._createSpatialBus(n,{refDist:42,floor:.04,gain:.88,reverbBoost:.95}),o=.22*s,l=this._createNoiseSource(this._buffers.pink,!0),c=e.createBiquadFilter();c.type="bandpass",c.frequency.setValueAtTime(1150,i),c.frequency.exponentialRampToValueAtTime(280,i+o),c.Q.value=1.1;const h=this._createShaper(this._curves.crack),d=e.createGain();d.gain.setValueAtTime(Jt,i),d.gain.linearRampToValueAtTime(.95,i+.003),d.gain.exponentialRampToValueAtTime(Jt,i+o),l.connect(c),c.connect(h),h.connect(d),d.connect(a.input),l.start(i,this._randomOffset(this._buffers.pink)),l.stop(i+o+.03),a.track(l);const u=[{freq:148,gain:.52,dur:.36},{freq:312,gain:.34,dur:.28},{freq:584,gain:.22,dur:.19}];for(let g=0;g<u.length;g++){const x=u[g],y=e.createOscillator();y.type=g===0?"triangle":"sine",y.frequency.setValueAtTime(x.freq*me(.96,1.04),i),y.frequency.exponentialRampToValueAtTime(x.freq*.88,i+x.dur*s);const v=e.createGain();v.gain.setValueAtTime(Jt,i),v.gain.linearRampToValueAtTime(x.gain,i+.004),v.gain.exponentialRampToValueAtTime(Jt,i+x.dur*s),y.connect(v),v.connect(a.input),y.start(i),y.stop(i+x.dur*s+.03),a.track(y)}const f=.48*s,m=this._createNoiseSource(this._buffers.white,!0),_=e.createBiquadFilter();_.type="bandpass",_.frequency.setValueAtTime(4200,i),_.frequency.exponentialRampToValueAtTime(1900,i+f),_.Q.value=1.4;const p=e.createGain();p.gain.setValueAtTime(Jt,i),p.gain.linearRampToValueAtTime(.32,i+.012),p.gain.exponentialRampToValueAtTime(Jt,i+f),m.connect(_),_.connect(p),p.connect(a.input),m.start(i,this._randomOffset(this._buffers.white)),m.stop(i+f+.03),a.track(m)}playCookoffPop(t){if(!this._canPlay())return;const e=this.ctx,n=Math.max(0,ke(t,35)),s=this._timeStretch(),i=e.currentTime+this._arrivalDelay(n),a=this._createSpatialBus(n,{refDist:36,floor:.03,gain:.72,reverbBoost:.9}),o=e.createOscillator();o.type="sine",o.frequency.setValueAtTime(me(160,210),i),o.frequency.exponentialRampToValueAtTime(52,i+.11*s);const l=e.createGain();l.gain.setValueAtTime(Jt,i),l.gain.linearRampToValueAtTime(.85,i+.003),l.gain.exponentialRampToValueAtTime(Jt,i+.12*s),o.connect(l),l.connect(a.input),o.start(i),o.stop(i+.14*s),a.track(o);const c=me(.32,.58)*s,h=this._createNoiseSource(this._buffers.pink,!0),d=e.createBiquadFilter();d.type="bandpass",d.frequency.setValueAtTime(me(2800,3800),i),d.frequency.exponentialRampToValueAtTime(1150,i+c),d.Q.value=1.8;const u=e.createGain();u.gain.setValueAtTime(Jt,i),u.gain.linearRampToValueAtTime(.55,i+.015),u.gain.exponentialRampToValueAtTime(.24,i+c*.45),u.gain.exponentialRampToValueAtTime(Jt,i+c),h.connect(d),d.connect(u),u.connect(a.input),h.start(i,this._randomOffset(this._buffers.pink)),h.stop(i+c+.03),a.track(h)}playRocketWhoosh(t){if(!this._canPlay())return;const e=this.ctx,n=Math.max(0,ke(t,45)),s=this._timeStretch(),i=e.currentTime+this._arrivalDelay(n),a=me(.78,1.18)*s,o=i+a*.42,l=this._createSpatialBus(n,{refDist:52,floor:.04,gain:.8,reverbBoost:.95}),c=this._createNoiseSource(this._buffers.brown,!0),h=e.createBiquadFilter();h.type="lowpass",h.frequency.value=480;const d=e.createGain();d.gain.setValueAtTime(Jt,i),d.gain.linearRampToValueAtTime(.72,i+.025),d.gain.exponentialRampToValueAtTime(Jt,i+.24*s),c.connect(h),h.connect(d),d.connect(l.input),c.start(i,this._randomOffset(this._buffers.brown)),c.stop(i+.26*s),l.track(c);const u=this._createNoiseSource(this._buffers.pink,!0),f=e.createBiquadFilter();f.type="bandpass",f.Q.value=1.6,f.frequency.setValueAtTime(360,i),f.frequency.exponentialRampToValueAtTime(1480,o),f.frequency.exponentialRampToValueAtTime(290,i+a);const m=e.createGain();m.gain.setValueAtTime(Jt,i),m.gain.linearRampToValueAtTime(.82,o),m.gain.exponentialRampToValueAtTime(Jt,i+a);let _=l.input;if(typeof e.createStereoPanner=="function"){const p=e.createStereoPanner(),g=Math.random()<.5?1:-1;p.pan.setValueAtTime(-.65*g,i),p.pan.linearRampToValueAtTime(.65*g,i+a),p.connect(l.input),_=p}u.connect(f),f.connect(m),m.connect(_),u.start(i,this._randomOffset(this._buffers.pink)),u.stop(i+a+.04),l.track(u,_===l.input?null:_)}playGau8Burst(t){if(!this._canPlay())return;const e=this.ctx,n=Math.max(0,ke(t,60)),s=this._timeStretch(),i=e.currentTime+this._arrivalDelay(n),a=.55*s,o=this._createSpatialBus(n,{refDist:90,floor:.06,gain:.96,reverbBoost:1.25}),l=this._createNoiseSource(this._buffers.gauPulse,!0),c=e.createGain();c.gain.value=1;const h=this._createNoiseSource(this._buffers.pink,!0),d=e.createBiquadFilter();d.type="bandpass",d.frequency.setValueAtTime(520,i),d.frequency.exponentialRampToValueAtTime(340,i+a),d.Q.value=.85;const u=this._createNoiseSource(this._buffers.white,!0),f=e.createBiquadFilter();f.type="bandpass",f.frequency.value=2100,f.Q.value=1.1;const m=e.createGain();m.gain.value=.42;const _=e.createOscillator();_.type="sawtooth",_.frequency.setValueAtTime(65,i),_.frequency.linearRampToValueAtTime(62.5,i+a);const p=e.createGain();p.gain.value=.28;const g=e.createGain();g.gain.value=0;const x=this._createShaper(this._curves.crack),y=e.createBiquadFilter();y.type="lowpass",y.frequency.value=3400,y.Q.value=.65;const v=e.createGain();v.gain.setValueAtTime(Jt,i),v.gain.linearRampToValueAtTime(.95,i+.018),v.gain.setValueAtTime(.92,i+a-.035),v.gain.exponentialRampToValueAtTime(Jt,i+a),h.connect(d),d.connect(g),u.connect(f),f.connect(m),m.connect(g),_.connect(p),p.connect(g),l.connect(c),c.connect(g.gain),g.connect(x),x.connect(y),y.connect(v),v.connect(o.input),l.start(i),h.start(i,this._randomOffset(this._buffers.pink)),u.start(i,this._randomOffset(this._buffers.white)),_.start(i);const T=i+a+.04;l.stop(T),h.stop(T),u.stop(T),_.stop(T),o.track(l),o.track(h),o.track(u),o.track(_)}playFireCrackle(t=.5){if(!this._canPlay(!0))return;const e=this.ctx,n=e.currentTime,s=xe(ke(t,.5),.05,1),i=.075+(1-s)*.16;if(n-this._lastFireCrackleAt<i)return;this._lastFireCrackleAt=n;const a=me(.01,.026),o=this._createNoiseSource(this._buffers.white,!0),l=e.createBiquadFilter();l.type="bandpass",l.frequency.value=Math.random()<.72?me(2400,6200):me(520,1100),l.Q.value=me(1.8,4.2);const c=e.createGain();c.gain.setValueAtTime(Jt,n),c.gain.linearRampToValueAtTime(me(.025,.075)*s,n+.002),c.gain.exponentialRampToValueAtTime(Jt,n+a);let h=this._worldBus,d=null;typeof e.createStereoPanner=="function"&&(d=e.createStereoPanner(),d.pan.value=me(-.75,.75),d.connect(this._worldBus),h=d),o.connect(l),l.connect(c),c.connect(h),o.start(n,this._randomOffset(this._buffers.white)),o.stop(n+a+.015),this._registerSource(o,d)}playProbeClick(){if(this.disposed||this.muted||!this.ctx||!this._masterGain||this.ctx.state!=="running")return;const t=this.ctx,e=t.currentTime,n=t.createOscillator();n.type="triangle",n.frequency.setValueAtTime(1440,e),n.frequency.exponentialRampToValueAtTime(920,e+.026);const s=t.createGain();s.gain.setValueAtTime(Jt,e),s.gain.linearRampToValueAtTime(.11,e+.002),s.gain.exponentialRampToValueAtTime(Jt,e+.032),n.connect(s),s.connect(this._masterGain),n.start(e),n.stop(e+.04),this._registerSource(n)}update(t){if(this.disposed||!this.ctx)return;const e=Math.max(0,ke(t,0));this._voiceTimer+=e,this._voiceTimer>=2&&(this._voiceTimer=0,this._activeSources.size===0&&this._activeVoices!==0&&(this._activeVoices=0))}reset(){if(this._lastFireCrackleAt=0,!this.ctx)return;const t=Array.from(this._activeSources);this._activeSources.clear(),this._activeVoices=0;for(let e=0;e<t.length;e++){const n=t[e];n.onended=null;try{n.stop(0)}catch{}try{n.disconnect()}catch{}}try{this._worldBus&&this._worldBus.disconnect(),this._worldReverbSend&&this._worldReverbSend.disconnect(),this._reverbSend&&this._reverbSend.disconnect(),this._convolver&&this._convolver.disconnect()}catch{}this._rebuildWorldBuses()}dispose(){if(!this.disposed){if(this.disposed=!0,this._removeGestureListeners(),this.reset(),this.ctx){const t=this.ctx;this.ctx=null;try{const e=t.close();e&&typeof e.catch=="function"&&e.catch(()=>{})}catch{}}this._masterGain=null,this._dcFilter=null,this._compressor=null,this._dryBus=null,this._reverbSend=null,this._convolver=null,this._reverbLPF=null,this._reverbReturn=null,this._worldBus=null,this._worldReverbSend=null,this._buffers=null,this._impulseBuffer=null,this._curves=null,this.unlocked=!1}}}const cr=["urban","armor","bunker","forest","overview"],xx=[1,.2,.05];function Ot(r,t,e,n){const s=document.createElement(r);return n&&(s.id=n),t&&(s.className=t),e!=null&&(s.textContent=String(e)),s}function Ie(r,t,e,n){const s=Ot("button",r,t,n);return s.type="button",e&&s.addEventListener("click",e),s}function os(r,t=1,e="--"){const n=Number(r);return Number.isFinite(n)?n.toFixed(t):e}function Nh(r){const t=String(r||"").toUpperCase();return/^(FAIL|SNAP|KILL|DESTROYED|TOSS|TURRET_TOSS|CATASTROPHIC_KILL|IGNITE)$/.test(t)?"bz-badge bz-badge-fail":/^(DAMAGED|SCORCH|STRIP|BEND|MOBILITY|CRUSH|FLIP|PARTIAL|PARTIAL_PEN)$/.test(t)?"bz-badge bz-badge-damaged":"bz-badge bz-badge-survive"}class yx{constructor(t,e={}){this.root=t,this.cb=e,this.weapons=[],this.selectedId=null,this.activeCat="bombs",this.sheetCat="all",this.activeCam="urban",this.camIndex=0,this.quality="ultra",this.timeScale=1,this.probeMode=!1,this.muted=!1,this.airburst=0,this.fuze=0,this.placedCount=0,this.collapsed=!1,this.sheetOpen=!1,this.settingsOpen=!1,this._toastTimer=null,this._camBtns=new Map,this._catBtns=new Map,this._sheetCatBtns=new Map,this._qualityBtns=new Map,this._slomoBtns=new Map,this._onKeyDown=n=>{n.code==="Escape"&&(this.sheetOpen&&this.openWeaponSheet(!1),this.settingsOpen&&this.toggleSettings(!1))},window.addEventListener("keydown",this._onKeyDown),this._build()}_selectedWeapon(){return this.weapons.find(t=>t.id===this.selectedId)||this.weapons[0]||null}_build(){this.root.className="bz-hud-root",this.root.replaceChildren(),this._buildTopBar(),this._buildLeftPanel(),this._buildTelemetryCard(),this._buildMobileDock(),this._buildWeaponSheet(),this._buildSettingsPopover(),this._buildProbeCard(),this._toast=Ot("div","bz-toast bz-hidden","","bz-toast"),this.root.appendChild(this._toast)}_buildTopBar(){const t=Ot("div","bz-topbar","","bz-topbar"),e=Ot("div","bz-brand");e.appendChild(Ot("span","bz-title","BLAST ZONE v4")),this._weaponPill=Ot("span","bz-weapon-pill","Mk 84"),e.appendChild(this._weaponPill),t.appendChild(e);const n=Ot("div","bz-topbar-mobile");this._mPso=Ot("span","bz-mtel","-- kPa"),this._mDst=Ot("span","bz-mtel","0%"),this._mFps=Ot("span","bz-mtel","-- fps"),n.append(this._mPso,this._mDst,this._mFps),t.appendChild(n);const s=Ot("div","bz-topbar-desktop"),i=Ot("div","bz-btn-group");for(const o of cr){const l=gr[o]?.label||o,c=Ie("bz-btn",l,()=>{this.setActiveCamera(o),this.cb.onCameraPreset?.(o)});this._camBtns.set(o,c),i.appendChild(c)}const a=Ot("div","bz-btn-group");this._probeBtn=Ie("bz-btn","Inspect",()=>{this.cb.onProbeToggle?.(!this.probeMode)}),this._muteBtn=Ie("bz-btn","Audio On",()=>{this.cb.onMuteToggle?.(!this.muted)}),this._resetBtn=Ie("bz-btn bz-btn-danger","Reset",()=>{this.cb.onReset?.()}),this._collapseBtn=Ie("bz-btn","Hide UI",()=>{this.collapsed=!this.collapsed,this._leftPanel.classList.toggle("is-collapsed",this.collapsed),this._collapseBtn.textContent=this.collapsed?"Arsenal":"Hide UI"}),a.append(this._probeBtn,this._muteBtn,this._resetBtn,this._collapseBtn),s.append(i,a),t.appendChild(s),this.root.appendChild(t)}_buildLeftPanel(){const t=Ot("div","bz-panel bz-panel-left","","bz-panel-left"),e=Ot("div","bz-panel-title");e.append(Ot("span","","ARSENAL (22)"),Ot("span","","CLICK TO FIRE")),t.appendChild(e);const n=Ot("div","bz-cat-tabs");for(const h of sh){const d=Ie("bz-cat-btn",h.label,()=>{this.activeCat=h.id,this._renderWeaponLists()});this._catBtns.set(h.id,d),n.appendChild(d)}t.appendChild(n),this._deskWeaponList=Ot("div","bz-weapon-list"),t.appendChild(this._deskWeaponList);const s=Ot("div","bz-weapon-info");this._wInfoName=Ot("div","bz-winfo-name",""),this._wInfoMeta=Ot("div","bz-winfo-meta",""),this._wInfoDesc=Ot("div","bz-winfo-desc",""),s.append(this._wInfoName,this._wInfoMeta,this._wInfoDesc),t.appendChild(s);const i=Ot("div","bz-slider-row"),a=Ot("div","bz-slider-head");this._hobVal=Ot("span","bz-slider-val","0 m"),a.append(Ot("span","","Height of Burst"),this._hobVal),this._hobSlider=Ot("input","bz-slider"),this._hobSlider.type="range",this._hobSlider.min="0",this._hobSlider.max="80",this._hobSlider.step="1",this._hobSlider.value="0",this._hobSlider.addEventListener("input",()=>{const h=Number(this._hobSlider.value);this.airburst=h,this._hobVal.textContent=Math.round(h)+" m",this.cb.onAirburstChange?.(h)}),i.append(a,this._hobSlider),t.appendChild(i);const o=Ot("div","bz-slider-row"),l=Ot("div","bz-slider-head");this._fzVal=Ot("span","bz-slider-val","0.0 s"),l.append(Ot("span","","Fuze Delay"),this._fzVal),this._fzSlider=Ot("input","bz-slider"),this._fzSlider.type="range",this._fzSlider.min="0",this._fzSlider.max="5",this._fzSlider.step="0.1",this._fzSlider.value="0",this._fzSlider.addEventListener("input",()=>{const h=Number(this._fzSlider.value);this.fuze=h,this._fzVal.textContent=h.toFixed(1)+" s",this.cb.onFuzeChange?.(h)}),o.append(l,this._fzSlider),t.appendChild(o);const c=Ot("div","bz-panel-actions");this._detPlacedBtn=Ie("bz-btn bz-btn-danger","Detonate (0)",()=>{this.cb.onDetonateAll?.()}),this._fireCenterBtn=Ie("bz-btn bz-btn-primary","Fire at View",()=>{this.cb.onFireAtView?.()}),c.append(this._fireCenterBtn,this._detPlacedBtn),t.appendChild(c),this._leftPanel=t,this.root.appendChild(t)}_buildTelemetryCard(){const t=Ot("div","bz-telemetry-card","","bz-telemetry-card");t.appendChild(Ot("div","bz-panel-title","TELEMETRY & QUALITY"));const e=Ot("div","bz-tel-grid"),n=o=>{const l=Ot("div","bz-tel-item");l.appendChild(Ot("span","bz-tel-lbl",o));const c=Ot("span","bz-tel-val","--");return l.appendChild(c),e.appendChild(l),c};this._tPso=n("Peak Pso"),this._tImp=n("Impulse"),this._tCrater=n("Crater"),this._tDest=n("Destroyed"),this._tTrees=n("Trees Hit"),this._tFps=n("FPS"),t.appendChild(e);const s=Ot("div","bz-settings-row");s.appendChild(Ot("span","bz-tel-lbl","Graphics Preset"));const i=Ot("div","bz-quality-pills");for(const o of ca){const l=Ie("bz-qbtn",Zs[o].label,()=>{this.cb.onQualityChange?.(o)});this._qualityBtns.set(o,l),i.appendChild(l)}s.appendChild(i),s.appendChild(Ot("span","bz-tel-lbl","Time Scale"));const a=Ot("div","bz-slomo-pills");for(const o of xx){const l=Ie("bz-qbtn",o+"x",()=>{this.cb.onTimeScaleChange?.(o)});this._slomoBtns.set(o,l),a.appendChild(l)}s.appendChild(a),t.appendChild(s),this.root.appendChild(t)}_buildMobileDock(){const t=Ot("div","bz-dock","","bz-dock"),e=Ie("bz-dock-btn bz-dock-btn-fire","",()=>{this.cb.onFireAtView?.()},"bz-dock-fire");e.append(Ot("span","bz-dock-lbl","Fire"),Ot("span","bz-dock-sub","Target")),this._dockWeaponSub=Ot("span","bz-dock-sub","Mk 84");const n=Ie("bz-dock-btn","",()=>{this.openWeaponSheet(!this.sheetOpen)},"bz-dock-weapon");n.append(Ot("span","bz-dock-lbl","Weapon"),this._dockWeaponSub),this._dockInspectBtn=Ie("bz-dock-btn","",()=>{this.cb.onProbeToggle?.(!this.probeMode)},"bz-dock-inspect"),this._dockInspectBtn.append(Ot("span","bz-dock-lbl","Inspect"),Ot("span","bz-dock-sub","Probe")),this._dockCamSub=Ot("span","bz-dock-sub","Urban");const s=Ie("bz-dock-btn","",()=>{this.camIndex=(this.camIndex+1)%cr.length;const a=cr[this.camIndex];this.setActiveCamera(a),this.cb.onCameraPreset?.(a)},"bz-dock-cam");s.append(Ot("span","bz-dock-lbl","Camera"),this._dockCamSub);const i=Ie("bz-dock-btn","",()=>{this.toggleSettings(!this.settingsOpen)},"bz-dock-settings");i.append(Ot("span","bz-dock-lbl","More"),Ot("span","bz-dock-sub","Qual/Rst")),t.append(e,n,this._dockInspectBtn,s,i),this.root.appendChild(t)}_buildWeaponSheet(){this._sheetBackdrop=Ot("div","bz-sheet-backdrop bz-hidden","","bz-sheet-backdrop"),this._sheetBackdrop.addEventListener("click",()=>this.openWeaponSheet(!1));const t=Ot("div","bz-weapon-sheet","","bz-weapon-sheet"),e=Ot("div","bz-sheet-handle","","bz-sheet-handle");e.addEventListener("click",()=>this.openWeaponSheet(!1)),t.appendChild(e);const n=Ot("div","bz-sheet-header");n.append(Ot("span","bz-panel-title","SELECT WEAPON (22)"),Ie("bz-btn","Close",()=>this.openWeaponSheet(!1))),t.appendChild(n);const s=Ot("div","bz-sheet-tabs","","bz-sheet-tabs");for(const o of sh){const l=Ie("bz-cat-btn",o.label,()=>{this.sheetCat=this.sheetCat===o.id?"all":o.id,this._renderWeaponLists()});this._sheetCatBtns.set(o.id,l),s.appendChild(l)}t.appendChild(s),this._sheetList=Ot("div","bz-sheet-list","","bz-sheet-list"),t.appendChild(this._sheetList),this._sheetAllRow=Ot("div","bz-panel-actions");const i=Ie("bz-btn","All 22 Weapons",()=>{this.sheetCat="all",this._renderWeaponLists()}),a=Ie("bz-btn bz-btn-danger","Reset Range",()=>{this.openWeaponSheet(!1),this.cb.onReset?.()});this._sheetAllRow.append(i,a),t.appendChild(this._sheetAllRow),this._weaponSheet=t,this.root.append(this._sheetBackdrop,t)}_buildSettingsPopover(){const t=Ot("div","bz-settings-popover bz-hidden","","bz-settings-popover"),e=Ot("div","bz-probe-head");e.append(Ot("span","bz-probe-title","SETTINGS"),Ie("bz-btn","X",()=>this.toggleSettings(!1))),t.appendChild(e),t.appendChild(Ot("div","bz-tel-lbl","Graphics Quality"));const n=Ot("div","bz-quality-pills");n.style.margin="4px 0 8px";for(const o of ca){const l=Ie("bz-qbtn",Zs[o].label,()=>{this.cb.onQualityChange?.(o)});n.appendChild(l)}this._popQualityRow=n,t.appendChild(n),t.appendChild(Ot("div","bz-tel-lbl","Camera Presets"));const s=Ot("div","bz-quality-pills");s.style.gridTemplateColumns="repeat(3, 1fr)",s.style.margin="4px 0 8px";for(const o of cr)s.appendChild(Ie("bz-qbtn",gr[o].label,()=>{this.setActiveCamera(o),this.cb.onCameraPreset?.(o),this.toggleSettings(!1)}));t.appendChild(s);const i=Ot("div","bz-panel-actions");this._popMuteBtn=Ie("bz-btn","Toggle Audio",()=>this.cb.onMuteToggle?.(!this.muted));const a=Ie("bz-btn bz-btn-danger","Reset World",()=>{this.cb.onReset?.(),this.toggleSettings(!1)});i.append(this._popMuteBtn,a),t.appendChild(i),this._settingsPop=t,this.root.appendChild(t)}_buildProbeCard(){const t=Ot("div","bz-probe-card bz-hidden","","bz-probe-card"),e=Ot("div","bz-probe-head");e.append(Ot("span","bz-probe-title","INSPECT PROBE"),Ie("bz-btn","Close",()=>{t.classList.add("bz-hidden"),this.cb.onClearProbe?.()})),t.appendChild(e);const n=Ot("div","bz-probe-metrics"),s=i=>{const a=Ot("div","bz-pm");a.appendChild(Ot("div","bz-pm-l",i));const o=Ot("div","bz-pm-v","--");return a.appendChild(o),n.appendChild(a),o};this._pPso=s("Peak Pso"),this._pImp=s("Impulse"),this._pArr=s("Arrival"),this._pDur=s("Pos Dur"),this._pThm=s("Thermal"),this._pRng=s("Range"),t.appendChild(n),this._wfCanvas=Ot("canvas","","","bz-friedlander-canvas"),this._wfCanvas.width=286,this._wfCanvas.height=78,t.appendChild(this._wfCanvas),this._probeBadges=Ot("div","bz-badge-row"),t.appendChild(this._probeBadges),this._probeCard=t,this.root.appendChild(t)}setWeapons(t,e){if(this.weapons=Array.isArray(t)?t:[],e){this.selectedId=e;const n=this._selectedWeapon();n&&(this.activeCat=n.category)}this._renderWeaponLists(),this._syncSelectedInfo()}selectWeapon(t){this.selectedId=t;const e=this._selectedWeapon();if(e){this.airburst=e.defaultHob||0;const n=e.maxHob||(e.isNuclear?350:80);this._hobSlider.max=String(n),this._hobSlider.value=String(Math.max(0,Math.min(n,this.airburst))),this._hobVal.textContent=Math.round(Math.max(0,this.airburst))+" m"}this._renderWeaponLists(),this._syncSelectedInfo()}_syncSelectedInfo(){const t=this._selectedWeapon();if(!t)return;const e=t.shortName||t.name;this._weaponPill.textContent=e+" · "+aa(t),this._dockWeaponSub.textContent=e,this._wInfoName.textContent=t.name,this._wInfoMeta.textContent=aa(t)+" · "+(t.sourceNote||""),this._wInfoDesc.textContent=t.desc||""}_renderWeaponLists(){for(const[s,i]of this._catBtns.entries())i.classList.toggle("is-active",s===this.activeCat);for(const[s,i]of this._sheetCatBtns.entries())i.classList.toggle("is-active",s===this.sheetCat);const t=this.activeCat==="all"?this.weapons:this.weapons.filter(s=>s.category===this.activeCat),e=this.sheetCat==="all"?this.weapons:this.weapons.filter(s=>s.category===this.sheetCat),n=(s,i,a)=>{s.replaceChildren();for(const o of i){const l=Ie("bz-wbtn"+(o.id===this.selectedId?" is-active":""),"",()=>{this.selectWeapon(o.id),this.cb.onSelectWeapon?.(o.id),a&&this.openWeaponSheet(!1)});l.dataset.weaponId=o.id,l.append(Ot("span","bz-wbtn-name",o.name),Ot("span","bz-wbtn-yield",aa(o))),s.appendChild(l)}};n(this._deskWeaponList,t,!1),n(this._sheetList,e,!0)}setActiveCamera(t){this.activeCam=t;const e=cr.indexOf(t);e>=0&&(this.camIndex=e);for(const[n,s]of this._camBtns.entries())s.classList.toggle("is-active",n===t);this._dockCamSub.textContent=gr[t]?.label||t}openWeaponSheet(t){this.sheetOpen=!!t,this.sheetOpen?(this._renderWeaponLists(),this._weaponSheet.classList.add("is-open"),this._sheetBackdrop.classList.remove("bz-hidden")):(this._weaponSheet.classList.remove("is-open"),this._sheetBackdrop.classList.add("bz-hidden"))}toggleSettings(t){this.settingsOpen=!!t,this._settingsPop.classList.toggle("bz-hidden",!this.settingsOpen)}setState(t={}){if(t.quality!==void 0){this.quality=t.quality;for(const[n,s]of this._qualityBtns.entries())s.classList.toggle("is-active",n===this.quality);const e=this._popQualityRow.querySelectorAll(".bz-qbtn");ca.forEach((n,s)=>{e[s]?.classList.toggle("is-active",n===this.quality)})}if(t.timeScale!==void 0){this.timeScale=t.timeScale;for(const[e,n]of this._slomoBtns.entries())n.classList.toggle("is-active",Math.abs(e-this.timeScale)<.01)}t.probeMode!==void 0&&(this.probeMode=!!t.probeMode,this._probeBtn.classList.toggle("is-active",this.probeMode),this._dockInspectBtn.classList.toggle("is-active",this.probeMode)),t.muted!==void 0&&(this.muted=!!t.muted,this._muteBtn.textContent=this.muted?"Muted":"Audio On",this._muteBtn.classList.toggle("is-active",this.muted),this._popMuteBtn.textContent=this.muted?"Unmute Audio":"Mute Audio"),t.placedCount!==void 0&&(this.placedCount=t.placedCount,this._detPlacedBtn.textContent=`Detonate (${this.placedCount})`)}updateTelemetry(t={}){const e=Number.isFinite(t.peakPsoKpa)?`${t.peakPsoKpa.toFixed(1)} kPa`:"--",n=Number.isFinite(t.peakImpulseKpaMs)?`${Math.round(t.peakImpulseKpaMs)} kPa·ms`:"--",s=t.craterDiameter>0?`${t.craterDiameter.toFixed(1)} m`:"0 m",i=`${Math.round(t.destroyedPct||0)}%`,a=`${Math.round(t.fps||0)}`;this._tPso.textContent=e,this._tImp.textContent=n,this._tCrater.textContent=s,this._tDest.textContent=i,this._tTrees.textContent=String(t.treesSnapped||0),this._tFps.textContent=a,this._mPso.textContent=e,this._mDst.textContent=i,this._mFps.textContent=`${a} fps`,t.placedCount!==void 0&&(this._detPlacedBtn.textContent=`Detonate (${t.placedCount})`)}updateProbe(t){if(!t){this._probeCard.classList.add("bz-hidden");return}this._probeCard.classList.remove("bz-hidden"),this._pPso.textContent=`${os(t.psoKpa,1)} kPa`,this._pImp.textContent=`${os(t.isKpaMs,0)} kPa·ms`,this._pArr.textContent=`${os(t.taSec,3)} s`,this._pDur.textContent=`${os(t.tdSec,3)} s`,this._pThm.textContent=`${os(t.thermalFluenceCalCm2,1)} cal`,this._pRng.textContent=`${os(t.range,0)} m`,this._probeBadges.replaceChildren();const e=t.outcomes||{};for(const n of["glass","timber","brick","cmu","concrete","steel"])e[n]&&this._probeBadges.appendChild(Ot("span",Nh(e[n]),`${n}: ${e[n]}`));t.treeOutcome&&this._probeBadges.appendChild(Ot("span",Nh(t.treeOutcome),`tree: ${t.treeOutcome}`)),this._drawWaveform(t.waveform)}_drawWaveform(t){const e=this._wfCanvas,n=e?.getContext("2d");if(!n||!t||!t.pressuresKpa?.length)return;const s=e.width,i=e.height;n.clearRect(0,0,s,i);const a=t.pressuresKpa,o=Math.max(1,t.maxKpa||1),l=Math.min(-.5,t.minKpa||-.5),c=o-l,h=i-8-(0-l)/c*(i-18);n.strokeStyle="rgba(148,163,184,0.35)",n.lineWidth=1,n.beginPath(),n.moveTo(0,h),n.lineTo(s,h),n.stroke(),n.beginPath();for(let u=0;u<a.length;u++){const f=u/(a.length-1)*s,m=i-8-(a[u]-l)/c*(i-18);u===0?n.moveTo(f,m):n.lineTo(f,m)}n.strokeStyle="#fbbf24",n.lineWidth=2,n.stroke(),n.lineTo(s,h),n.lineTo(0,h),n.closePath();const d=n.createLinearGradient(0,0,0,i);d.addColorStop(0,"rgba(245, 158, 11, 0.42)"),d.addColorStop(Math.max(.01,Math.min(.99,h/i)),"rgba(245, 158, 11, 0.08)"),d.addColorStop(1,"rgba(56, 189, 248, 0.25)"),n.fillStyle=d,n.fill(),n.fillStyle="#cbd5e1",n.font="10px system-ui, sans-serif",n.fillText(`Pso ${os(t.psoKpa,1)} kPa`,6,12),n.fillText(`td ${os(t.tdSec,2)}s`,s-58,12),t.peakSuctionKpa<-.1&&(n.fillStyle="#7dd3fc",n.fillText(`suction ${os(t.peakSuctionKpa,1)} kPa`,6,i-4))}showToast(t,e=2200){this._toast&&(this._toast.textContent=String(t),this._toast.classList.remove("bz-hidden"),this._toastTimer&&clearTimeout(this._toastTimer),this._toastTimer=setTimeout(()=>{this._toast.classList.add("bz-hidden")},e))}dispose(){window.removeEventListener("keydown",this._onKeyDown),this._toastTimer&&clearTimeout(this._toastTimer),this.root.replaceChildren()}}const fa="mk84_2000lb";function Ws(r,t){const e=document.getElementById("bz-load-bar"),n=document.getElementById("bz-load-status");e&&(e.style.width=`${Math.max(4,Math.min(100,r))}%`),n&&t&&(n.textContent=t)}function Mx(){const r=document.getElementById("bz-loading");r&&(r.classList.add("is-hidden"),setTimeout(()=>r.remove(),500))}async function bx(){const r=document.getElementById("canvas-wrap"),t=document.getElementById("hud-root");let e=V_(),n=ch(e);const s={setCamera:()=>{},detonate:()=>null,selectWeapon:()=>!1,openWeapons:()=>{},getCameraState:()=>({theta:0,phi:1,radius:150,target:{x:0,y:0,z:0}}),fps:60,ready:!1,weapons:Ei.map(k=>k.id)};window.__bz=s,Ws(16,"Creating WebGL renderer & sky…");const i=K_(r,n),{renderer:a,scene:o,camera:l}=i,c=new X_(o);c.createEnvMap(a);const h=new s1(a,o,l,n);Ws(36,"Loading baked PBR textures…");const d=await f1(a,n);Ws(62,"Constructing 1 km range & vehicle models…");const u=new yv(o,d,n);Ws(80,"Compiling GLSL shaders & audio engine…");const f=new ux(o,u,d,n,h);f.camera=l;const m=new vx;m.lastCamPos=l.position;const _=new Cv(o,u,f,m,n),p=new G_(o,u,_,f,m);p.selectWeapon(fa);let g=1,x=!1,y=60,v=0,T=null;const b=new G(-164,0,-164);let E=!1;const A=new Au,S=new xt;function w(k,H){const K=a.domElement.getBoundingClientRect();return K.width<=0||K.height<=0?null:(S.x=(k-K.left)/K.width*2-1,S.y=-((H-K.top)/K.height)*2+1,A.setFromCamera(S,l),u.raycastGround(A))}function C(){const k=p.getSelectedWeapon();if(!k||!E||x){f.updateContourRings(0,0,null,!1);return}const H=k.allowAirburst?p.airburstMeters:k.defaultHob||0,K=k_(k.tntKg||.1,H,k.yieldKt||0);f.updateContourRings(b.x,b.z,K,!0)}const U=new o1(l,a.domElement,u,{onTap(k,H){m.unlock();const K=w(k,H);if(!K)return;if(x){m.playProbeClick();const j=_.placeProbe(K.x,K.z);L.updateProbe(j),L.showToast(`Probe placed (${Math.round(K.x)}, ${Math.round(K.z)})`);return}const W=p.getSelectedWeapon();p.fireAt(K.x,K.y,K.z),W?.delivery==="placed"?(L.setState({placedCount:p.getPlacedCount()}),L.showToast(`${W.shortName} placed — click Detonate`)):L.showToast(`${W?.shortName||"Ordnance"} inbound`)},onPointerMoveWorld(k,H){const K=w(k,H);K?(b.copy(K),E=!0):E=!1,C()}}),N=_.applyDetonation.bind(_);_.applyDetonation=k=>{const H=N(k),K=k||{},W=!!K.isNuclear||(K.yieldKt||0)>0,j=Math.max(.01,Number(K.tntKg)||(W?(K.yieldKt||.02)*1e6:1)),tt=Math.hypot((Number(K.x)||0)-l.position.x,(Number(K.y)||0)-l.position.y,(Number(K.z)||0)-l.position.z),Y=W?Ll(K.yieldKt||.02,tt,K.hobMeters||0):zl(j,Math.max(1,tt),K.hobMeters||0),ot=Math.min(W?4.2:2.8,Math.max(.12,Math.pow(Y.psoKpa||.5,.36)*.45));return U.addShake(ot,tt),W&&c.triggerFlash(Math.min(1.6,.55+Math.log10(Math.max(.02,K.yieldKt||.02)*100)*.35)),(!K.isSecondary||!T)&&(T={peakPsoKpa:H?.peakPsoKpa,peakImpulseKpaMs:H?.peakImpulseKpaMs,craterDiameter:H?.craterDiameter||0,craterDepth:H?.craterDepth||0}),H};const L=new yx(t,{onSelectWeapon(k){m.unlock(),p.selectWeapon(k),C()},onAirburstChange(k){p.setAirburst(k),C()},onFuzeChange(k){p.setFuze(k)},onTimeScaleChange(k){g=k,m.setTimeScale(k),L.setState({timeScale:k}),L.showToast(`Time scale: ${k}x`)},onCameraPreset(k){U.setCamera(k)},onDetonateAll(){m.unlock();const k=p.detonateAllPlaced();L.setState({placedCount:0}),L.showToast(k>0?`Detonated ${k} charge(s)`:"No placed charges")},onFireAtView(){m.unlock();const k=U.target,H=u.getTerrainHeight(k.x,k.z);p.fireAt(k.x,H,k.z);const K=p.getSelectedWeapon();L.showToast(`${K?.shortName||"Weapon"} firing at view target`)},onProbeToggle(k){x=!!k,L.setState({probeMode:x}),C(),L.showToast(x?"Inspect mode: click/tap terrain":"Inspect mode off")},onClearProbe(){_.clearProbes()},onQualityChange(k){e=W_(k),n=ch(e);const H=i.applyQuality(n);h.resize(H.width,H.height,H.dpr),h.applyQuality(n),d.setAnisotropy(n.anisotropy),u.setQuality?.(n),_.setQuality?.(n),f.setQuality?.(n),L.setState({quality:e}),L.showToast(`Quality: ${n.label}`)},onMuteToggle(k){m.unlock(),m.setMuted(k),L.setState({muted:k})},onReset(){p.reset(),_.reset(),f.reset(),u.reset(),m.reset(),T=null,L.updateProbe(null),L.setState({placedCount:0}),L.showToast("Range reset")}});L.setWeapons(Ei,fa),L.setActiveCamera("urban"),L.setState({quality:e,timeScale:1,probeMode:!1,muted:!1,placedCount:0});const X=()=>{const k=Math.max(1,r?.clientWidth||window.innerWidth||1280),H=Math.max(1,r?.clientHeight||window.innerHeight||720),K=i.resize(k,H,n.pixelRatioCap);h.resize(K.width,K.height,K.dpr)};window.addEventListener("resize",X),s.setCamera=k=>{const H=U.setCamera(k,!0);return L.setActiveCamera(H),i.updateShadowFollow(U.target),H},s.detonate=(k,H=0,K=0)=>{const W=k||p.getSelectedWeapon()?.id||fa,j=As(W);if(!j)return null;const tt=u.getTerrainHeight(H,K),Y=j.defaultHob||0;return p.detonateImmediate(H,tt+Y,K,W,{hobMeters:Y})},s.selectWeapon=k=>{const H=p.selectWeapon(k);return H&&(L.selectWeapon(k),C()),H},s.openWeapons=(k=!0)=>(L.openWeaponSheet(k),!0),s.getCameraState=()=>U.getCameraState(),s.getVfxCounts=()=>f.getActiveVfxCounts?f.getActiveVfxCounts():f.getActiveCounts?.(),s.getLastTelemetry=()=>T?{...T}:null,s.getModelBounds=k=>{const K=u.targetVehicles.find(Z=>Z&&Z.id===k)?.rootGroup;if(!K)return null;K.updateMatrixWorld(!0);const W=new _e().copy(K.matrixWorld).invert(),j=new vs,tt=new vs,Y=new _e;if(K.traverse(Z=>{!Z.isMesh||!Z.geometry||Z.userData?.isAntenna||Z.userData?.ignoreDamageState||(Z.geometry.boundingBox||Z.geometry.computeBoundingBox(),Y.multiplyMatrices(W,Z.matrixWorld),tt.copy(Z.geometry.boundingBox).applyMatrix4(Y),j.union(tt))}),j.isEmpty())return null;const ot=new G;return j.getSize(ot),{width:Number(ot.x.toFixed(3)),height:Number(ot.y.toFixed(3)),length:Number(ot.z.toFixed(3))}},Object.defineProperty(s,"fps",{get:()=>Math.round(y),enumerable:!0,configurable:!0}),Ws(94,"Warming up scene…"),U.update(.016),i.updateShadowFollow(U.target),c.update(.016,l.position),h.render(),s.ready=!0,Ws(100,"Ready"),Mx();let O=performance.now();const q=k=>{const H=Math.min(.05,Math.max(.001,(k-O)*.001));O=k;const K=1/H;y=y*.9+Math.min(144,K)*.1;const W=H*g;if(U.update(H),i.updateShadowFollow(U.target),c.update(H,l.position),u.update(W),p.update(W),_.update(W),f.update(W),m.update(H),h.update(H),h.render(),k-v>160){v=k;const j=_.getStats?.()||{};L.updateTelemetry({peakPsoKpa:T?.peakPsoKpa,peakImpulseKpaMs:T?.peakImpulseKpaMs,craterDiameter:T?.craterDiameter||0,destroyedPct:j.pctDestroyed||0,treesSnapped:j.treesSnapped||0,placedCount:p.getPlacedCount(),fps:y})}requestAnimationFrame(q)};requestAnimationFrame(q)}bx().catch(r=>{console.error("[BlastZone v4] Fatal boot error:",r),Ws(100,"Boot error: "+(r?.message||r))});
