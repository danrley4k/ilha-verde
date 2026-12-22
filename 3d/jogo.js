(()=>{var wd=0,Hu=1,bd=2;var Us=1,Ed=2,Dr=3,wi=0,un=1,Lt=2,Os=0,Lr=1,Hs=2,zu=3,Ra=4,Ml=5;var zs=100,Td=101,Rd=102,Cd=103,Pd=104,Id=200,Ca=201,Dd=202,Ld=203,ku=204,Br=205,Bd=206,Nd=207,Fd=208,Ud=209,Od=210,Hd=211,zd=212,kd=213,Gd=214,Zo=0,jo=1,$o=2,mr=3,el=4,tl=5,nl=6,il=7,Sl=0,Vd=1,Wd=2,bi=0,Gu=1,Vu=2,Wu=3,Pa=4,Xu=5,Qu=6,Yu=7,Tu="attached",Xd="detached",qu=300,Ji=301,us=302,hs=303,Ia=304,On=1e3,Cn=1001,gr=1002,bt=1003,Nr=1004;var Da=1005;var _t=1006,wl=1007;var kn=1008;var gn=1009,Ku=1010,Ju=1011,Fr=1012,bl=1013,Gn=1014,sn=1015,zt=1016,El=1017,Tl=1018,ks=1020,Zu=35902,La=35899,ju=1021,Ba=1022,In=1023,xi=1026,Ei=1027,Gs=1028,Rl=1029,fs=1030,Cl=1031;var Pl=1033,Na=33776,Fa=33777,Ua=33778,Oa=33779,Il=35840,Dl=35841,Ll=35842,Bl=35843,Nl=36196,Fl=37492,Ul=37496,Ol=37488,Hl=37489,Ha=37490,zl=37491,kl=37808,Gl=37809,Vl=37810,Wl=37811,Xl=37812,Ql=37813,Yl=37814,ql=37815,Kl=37816,Jl=37817,Zl=37818,jl=37819,$l=37820,ec=37821,tc=36492,nc=36494,ic=36495,sc=36283,rc=36284,za=36285,ac=36286;var Es=2300,Ts=2301,Ko=2302,Ru=2303,Cu=2400,Pu=2401,Iu=2402,Qd=2500;var $u=0,ka=1,Ur=2,Yd=3200;var Ga=0,qd=1,Zi="",Ht="srgb",cn="srgb-linear",aa="linear",yt="srgb";var Jo=7680;var Kd=519,Jd=512,Zd=513,jd=514,eh=515,$d=516,ep=517,th=518,nh=519,ih=35044,Or=35048;var sh="300 es",Yn=2e3,xr=2001;function zm(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var km={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(km.Float16Array=Float16Array);function Gm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function vr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function tp(){let i=vr("canvas");return i.style.display="block",i}var Nf={},Ar=null;function oa(...i){let e="THREE."+i.shift();Ar?Ar("log",e,...i):console.log(e,...i)}function np(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ze(...i){i=np(i);let e="THREE."+i.shift();if(Ar)Ar("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function We(...i){i=np(i);let e="THREE."+i.shift();if(Ar)Ar("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function qn(...i){let e=i.join(" ");e in Nf||(Nf[e]=!0,ze(...i))}function ip(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var sp={[Zo]:Zo,[$o]:nl,[el]:el,[mr]:tl,[jo]:jo,[nl]:$o,[il]:il,[tl]:mr},vi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},pn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ff=1234567,sa=Math.PI/180,Rs=180/Math.PI;function Ti(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(pn[i&255]+pn[i>>8&255]+pn[i>>16&255]+pn[i>>24&255]+"-"+pn[e&255]+pn[e>>8&255]+"-"+pn[e>>16&15|64]+pn[e>>24&255]+"-"+pn[t&63|128]+pn[t>>8&255]+"-"+pn[t>>16&255]+pn[t>>24&255]+pn[n&255]+pn[n>>8&255]+pn[n>>16&255]+pn[n>>24&255]).toLowerCase()}function ot(i,e,t){return Math.max(e,Math.min(t,i))}function rh(i,e){return(i%e+e)%e}function Vm(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Wm(i,e,t){return i!==e?(t-i)/(e-i):0}function ra(i,e,t){return(1-t)*i+t*e}function Xm(i,e,t,n){return ra(i,e,1-Math.exp(-t*n))}function Qm(i,e=1){return e-Math.abs(rh(i,e*2)-e)}function Ym(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function qm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Km(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Jm(i,e){return i+Math.random()*(e-i)}function Zm(i){return i*(.5-Math.random())}function jm(i){i!==void 0&&(Ff=i);let e=Ff+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function $m(i){return i*sa}function e0(i){return i*Rs}function t0(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function n0(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function Va(i){return Math.pow(2,Math.floor(Math.log2(i)))}function i0(i,e,t,n,s){let r=Math.cos,a=Math.sin,l=r(t/2),o=a(t/2),c=r((e+n)/2),u=a((e+n)/2),f=r((e-n)/2),h=a((e-n)/2),p=r((n-e)/2),g=a((n-e)/2);switch(s){case"XYX":i.set(l*u,o*f,o*h,l*c);break;case"YZY":i.set(o*h,l*u,o*f,l*c);break;case"ZXZ":i.set(o*f,o*h,l*u,l*c);break;case"XZX":i.set(l*u,o*g,o*p,l*c);break;case"YXY":i.set(o*p,l*u,o*g,l*c);break;case"ZYZ":i.set(o*g,o*p,l*u,l*c);break;default:ze("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function oc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function ah(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=oc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function oh(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=oc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var xn={DEG2RAD:sa,RAD2DEG:Rs,generateUUID:Ti,clamp:ot,euclideanModulo:rh,mapLinear:Vm,inverseLerp:Wm,lerp:ra,damp:Xm,pingpong:Qm,smoothstep:Ym,smootherstep:qm,randInt:Km,randFloat:Jm,randFloatSpread:Zm,seededRandom:jm,degToRad:$m,radToDeg:e0,isPowerOfTwo:t0,ceilPowerOfTwo:n0,floorPowerOfTwo:Va,setQuaternionFromProperEuler:i0,normalize:oh,denormalize:ah},Ne=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ot(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ot(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Mt=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,l){let o=n[s+0],c=n[s+1],u=n[s+2],f=n[s+3],h=r[a+0],p=r[a+1],g=r[a+2],v=r[a+3];if(f!==v||o!==h||c!==p||u!==g){let m=o*h+c*p+u*g+f*v;m<0&&(h=-h,p=-p,g=-g,v=-v,m=-m);let x=1-l;if(m<.9995){let y=Math.acos(m),b=Math.sin(y);x=Math.sin(x*y)/b,l=Math.sin(l*y)/b,o=o*x+h*l,c=c*x+p*l,u=u*x+g*l,f=f*x+v*l}else{o=o*x+h*l,c=c*x+p*l,u=u*x+g*l,f=f*x+v*l;let y=1/Math.sqrt(o*o+c*c+u*u+f*f);o*=y,c*=y,u*=y,f*=y}}e[t]=o,e[t+1]=c,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,s,r,a){let l=n[s],o=n[s+1],c=n[s+2],u=n[s+3],f=r[a],h=r[a+1],p=r[a+2],g=r[a+3];return e[t]=l*g+u*f+o*p-c*h,e[t+1]=o*g+u*h+c*f-l*p,e[t+2]=c*g+u*p+l*h-o*f,e[t+3]=u*g-l*f-o*h-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,l=Math.cos,o=Math.sin,c=l(n/2),u=l(s/2),f=l(r/2),h=o(n/2),p=o(s/2),g=o(r/2);switch(a){case"XYZ":this._x=h*u*f+c*p*g,this._y=c*p*f-h*u*g,this._z=c*u*g+h*p*f,this._w=c*u*f-h*p*g;break;case"YXZ":this._x=h*u*f+c*p*g,this._y=c*p*f-h*u*g,this._z=c*u*g-h*p*f,this._w=c*u*f+h*p*g;break;case"ZXY":this._x=h*u*f-c*p*g,this._y=c*p*f+h*u*g,this._z=c*u*g+h*p*f,this._w=c*u*f-h*p*g;break;case"ZYX":this._x=h*u*f-c*p*g,this._y=c*p*f+h*u*g,this._z=c*u*g-h*p*f,this._w=c*u*f+h*p*g;break;case"YZX":this._x=h*u*f+c*p*g,this._y=c*p*f+h*u*g,this._z=c*u*g-h*p*f,this._w=c*u*f-h*p*g;break;case"XZY":this._x=h*u*f-c*p*g,this._y=c*p*f-h*u*g,this._z=c*u*g+h*p*f,this._w=c*u*f+h*p*g;break;default:ze("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],l=t[5],o=t[9],c=t[2],u=t[6],f=t[10],h=n+l+f;if(h>0){let p=.5/Math.sqrt(h+1);this._w=.25/p,this._x=(u-o)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(n>l&&n>f){let p=2*Math.sqrt(1+n-l-f);this._w=(u-o)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(l>f){let p=2*Math.sqrt(1+l-n-f);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(o+u)/p}else{let p=2*Math.sqrt(1+f-n-l);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(o+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ot(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,l=t._x,o=t._y,c=t._z,u=t._w;return this._x=n*u+a*l+s*c-r*o,this._y=s*u+a*o+r*l-n*c,this._z=r*u+a*c+n*o-s*l,this._w=a*u-n*l-s*o-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,l=this.dot(e);l<0&&(n=-n,s=-s,r=-r,a=-a,l=-l);let o=1-t;if(l<.9995){let c=Math.acos(l),u=Math.sin(c);o=Math.sin(o*c)/u,t=Math.sin(t*c)/u,this._x=this._x*o+n*t,this._y=this._y*o+s*t,this._z=this._z*o+r*t,this._w=this._w*o+a*t,this._onChangeCallback()}else this._x=this._x*o+n*t,this._y=this._y*o+s*t,this._z=this._z*o+r*t,this._w=this._w*o+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},N=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Uf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Uf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,l=e.z,o=e.w,c=2*(a*s-l*n),u=2*(l*t-r*s),f=2*(r*n-a*t);return this.x=t+o*c+a*f-l*u,this.y=n+o*u+l*c-r*f,this.z=s+o*f+r*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this.z=ot(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this.z=ot(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ot(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,l=t.y,o=t.z;return this.x=s*o-r*l,this.y=r*a-n*o,this.z=n*l-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return tu.copy(this).projectOnVector(e),this.sub(tu)}reflect(e){return this.sub(tu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ot(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},tu=new N,Uf=new Mt,Ke=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,a,l,o,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,l,o,c)}set(e,t,n,s,r,a,l,o,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=l,u[3]=t,u[4]=r,u[5]=o,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],l=n[3],o=n[6],c=n[1],u=n[4],f=n[7],h=n[2],p=n[5],g=n[8],v=s[0],m=s[3],x=s[6],y=s[1],b=s[4],S=s[7],T=s[2],E=s[5],d=s[8];return r[0]=a*v+l*y+o*T,r[3]=a*m+l*b+o*E,r[6]=a*x+l*S+o*d,r[1]=c*v+u*y+f*T,r[4]=c*m+u*b+f*E,r[7]=c*x+u*S+f*d,r[2]=h*v+p*y+g*T,r[5]=h*m+p*b+g*E,r[8]=h*x+p*S+g*d,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],l=e[5],o=e[6],c=e[7],u=e[8];return t*a*u-t*l*c-n*r*u+n*l*o+s*r*c-s*a*o}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],l=e[5],o=e[6],c=e[7],u=e[8],f=u*a-l*c,h=l*o-u*r,p=c*r-a*o,g=t*f+n*h+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return e[0]=f*v,e[1]=(s*c-u*n)*v,e[2]=(l*n-s*a)*v,e[3]=h*v,e[4]=(u*t-s*o)*v,e[5]=(s*r-l*t)*v,e[6]=p*v,e[7]=(n*o-c*t)*v,e[8]=(a*t-n*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,l){let o=Math.cos(r),c=Math.sin(r);return this.set(n*o,n*c,-n*(o*a+c*l)+a+e,-s*c,s*o,-s*(-c*a+o*l)+l+t,0,0,1),this}scale(e,t){return qn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(nu.makeScale(e,t)),this}rotate(e){return qn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(nu.makeRotation(-e)),this}translate(e,t){return qn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(nu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},nu=new Ke,Of=new Ke().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Hf=new Ke().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function s0(){let i={enabled:!0,workingColorSpace:cn,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===yt&&(s.r=ki(s.r),s.g=ki(s.g),s.b=ki(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===yt&&(s.r=pr(s.r),s.g=pr(s.g),s.b=pr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Zi?aa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[cn]:{primaries:e,whitePoint:n,transfer:aa,toXYZ:Of,fromXYZ:Hf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ht},outputColorSpaceConfig:{drawingBufferColorSpace:Ht}},[Ht]:{primaries:e,whitePoint:n,transfer:yt,toXYZ:Of,fromXYZ:Hf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ht}}}),i}var at=s0();function ki(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function pr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var er,sl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{er===void 0&&(er=vr("canvas")),er.width=e.width,er.height=e.height;let s=er.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=er}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=vr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ki(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ki(t[n]/255)*255):t[n]=ki(t[n]);return{data:t,width:e.width,height:e.height}}else return ze("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},r0=0,_r=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:r0++}),this.uuid=Ti(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,l=s.length;a<l;a++)s[a].isDataTexture?r.push(iu(s[a].image)):r.push(iu(s[a]))}else r=iu(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function iu(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?sl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ze("Texture: Unable to serialize Texture."),{})}var a0=0,su=new N,en=class i extends vi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Cn,s=Cn,r=_t,a=kn,l=In,o=gn,c=i.DEFAULT_ANISOTROPY,u=Zi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:a0++}),this.uuid=Ti(),this.name="",this.source=new _r(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=l,this.internalFormat=null,this.type=o,this.offset=new Ne(0,0),this.repeat=new Ne(1,1),this.center=new Ne(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ke,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(su).x}get height(){return this.source.getSize(su).y}get depth(){return this.source.getSize(su).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){ze(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){ze(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==qu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case On:e.x=e.x-Math.floor(e.x);break;case Cn:e.x=e.x<0?0:1;break;case gr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case On:e.y=e.y-Math.floor(e.y);break;case Cn:e.y=e.y<0?0:1;break;case gr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};en.DEFAULT_IMAGE=null;en.DEFAULT_MAPPING=qu;en.DEFAULT_ANISOTROPY=1;var $e=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=ot(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,o=e.elements,c=o[0],u=o[4],f=o[8],h=o[1],p=o[5],g=o[9],v=o[2],m=o[6],x=o[10];if(Math.abs(u-h)<.01&&Math.abs(f-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+h)<.1&&Math.abs(f+v)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+x-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(c+1)/2,S=(p+1)/2,T=(x+1)/2,E=(u+h)/4,d=(f+v)/4,_=(g+m)/4;return b>S&&b>T?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=E/n,r=d/n):S>T?S<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),n=E/s,r=_/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=d/r,s=_/r),this.set(n,s,r,t),this}let y=Math.sqrt((m-g)*(m-g)+(f-v)*(f-v)+(h-u)*(h-u));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(f-v)/y,this.z=(h-u)/y,this.w=Math.acos((c+p+x-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this.z=ot(this.z,e.z,t.z),this.w=ot(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this.z=ot(this.z,e,t),this.w=ot(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ot(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},rl=class extends vi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:_t,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new $e(0,0,e,t),this.scissorTest=!1,this.viewport=new $e(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new en({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:_t,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let l=this.textures[r],o=l.images?l.images[0]:l.image;o.width=e,o.height=t,o.depth=n,l.isData3DTexture!==!0&&(l.isArrayTexture=o.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new _r(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Wt=class extends rl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},la=class extends en{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=bt,this.minFilter=bt,this.wrapR=Cn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var al=class extends en{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=bt,this.minFilter=bt,this.wrapR=Cn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Ge=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,a,l,o,c,u,f,h,p,g,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,l,o,c,u,f,h,p,g,v,m)}set(e,t,n,s,r,a,l,o,c,u,f,h,p,g,v,m){let x=this.elements;return x[0]=e,x[4]=t,x[8]=n,x[12]=s,x[1]=r,x[5]=a,x[9]=l,x[13]=o,x[2]=c,x[6]=u,x[10]=f,x[14]=h,x[3]=p,x[7]=g,x[11]=v,x[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/tr.setFromMatrixColumn(e,0).length(),r=1/tr.setFromMatrixColumn(e,1).length(),a=1/tr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),l=Math.sin(n),o=Math.cos(s),c=Math.sin(s),u=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let h=a*u,p=a*f,g=l*u,v=l*f;t[0]=o*u,t[4]=-o*f,t[8]=c,t[1]=p+g*c,t[5]=h-v*c,t[9]=-l*o,t[2]=v-h*c,t[6]=g+p*c,t[10]=a*o}else if(e.order==="YXZ"){let h=o*u,p=o*f,g=c*u,v=c*f;t[0]=h+v*l,t[4]=g*l-p,t[8]=a*c,t[1]=a*f,t[5]=a*u,t[9]=-l,t[2]=p*l-g,t[6]=v+h*l,t[10]=a*o}else if(e.order==="ZXY"){let h=o*u,p=o*f,g=c*u,v=c*f;t[0]=h-v*l,t[4]=-a*f,t[8]=g+p*l,t[1]=p+g*l,t[5]=a*u,t[9]=v-h*l,t[2]=-a*c,t[6]=l,t[10]=a*o}else if(e.order==="ZYX"){let h=a*u,p=a*f,g=l*u,v=l*f;t[0]=o*u,t[4]=g*c-p,t[8]=h*c+v,t[1]=o*f,t[5]=v*c+h,t[9]=p*c-g,t[2]=-c,t[6]=l*o,t[10]=a*o}else if(e.order==="YZX"){let h=a*o,p=a*c,g=l*o,v=l*c;t[0]=o*u,t[4]=v-h*f,t[8]=g*f+p,t[1]=f,t[5]=a*u,t[9]=-l*u,t[2]=-c*u,t[6]=p*f+g,t[10]=h-v*f}else if(e.order==="XZY"){let h=a*o,p=a*c,g=l*o,v=l*c;t[0]=o*u,t[4]=-f,t[8]=c*u,t[1]=h*f+v,t[5]=a*u,t[9]=p*f-g,t[2]=g*f-p,t[6]=l*u,t[10]=v*f+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(o0,e,l0)}lookAt(e,t,n){let s=this.elements;return Bn.subVectors(e,t),Bn.lengthSq()===0&&(Bn.z=1),Bn.normalize(),is.crossVectors(n,Bn),is.lengthSq()===0&&(Math.abs(n.z)===1?Bn.x+=1e-4:Bn.z+=1e-4,Bn.normalize(),is.crossVectors(n,Bn)),is.normalize(),Ao.crossVectors(Bn,is),s[0]=is.x,s[4]=Ao.x,s[8]=Bn.x,s[1]=is.y,s[5]=Ao.y,s[9]=Bn.y,s[2]=is.z,s[6]=Ao.z,s[10]=Bn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],l=n[4],o=n[8],c=n[12],u=n[1],f=n[5],h=n[9],p=n[13],g=n[2],v=n[6],m=n[10],x=n[14],y=n[3],b=n[7],S=n[11],T=n[15],E=s[0],d=s[4],_=s[8],I=s[12],P=s[1],L=s[5],H=s[9],B=s[13],O=s[2],G=s[6],V=s[10],W=s[14],j=s[3],z=s[7],q=s[11],ce=s[15];return r[0]=a*E+l*P+o*O+c*j,r[4]=a*d+l*L+o*G+c*z,r[8]=a*_+l*H+o*V+c*q,r[12]=a*I+l*B+o*W+c*ce,r[1]=u*E+f*P+h*O+p*j,r[5]=u*d+f*L+h*G+p*z,r[9]=u*_+f*H+h*V+p*q,r[13]=u*I+f*B+h*W+p*ce,r[2]=g*E+v*P+m*O+x*j,r[6]=g*d+v*L+m*G+x*z,r[10]=g*_+v*H+m*V+x*q,r[14]=g*I+v*B+m*W+x*ce,r[3]=y*E+b*P+S*O+T*j,r[7]=y*d+b*L+S*G+T*z,r[11]=y*_+b*H+S*V+T*q,r[15]=y*I+b*B+S*W+T*ce,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],l=e[5],o=e[9],c=e[13],u=e[2],f=e[6],h=e[10],p=e[14],g=e[3],v=e[7],m=e[11],x=e[15],y=o*p-c*h,b=l*p-c*f,S=l*h-o*f,T=a*p-c*u,E=a*h-o*u,d=a*f-l*u;return t*(v*y-m*b+x*S)-n*(g*y-m*T+x*E)+s*(g*b-v*T+x*d)-r*(g*S-v*E+m*d)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],l=e[9],o=e[2],c=e[6],u=e[10];return t*(a*u-l*c)-n*(r*u-l*o)+s*(r*c-a*o)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],l=e[5],o=e[6],c=e[7],u=e[8],f=e[9],h=e[10],p=e[11],g=e[12],v=e[13],m=e[14],x=e[15],y=t*l-n*a,b=t*o-s*a,S=t*c-r*a,T=n*o-s*l,E=n*c-r*l,d=s*c-r*o,_=u*v-f*g,I=u*m-h*g,P=u*x-p*g,L=f*m-h*v,H=f*x-p*v,B=h*x-p*m,O=y*B-b*H+S*L+T*P-E*I+d*_;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let G=1/O;return e[0]=(l*B-o*H+c*L)*G,e[1]=(s*H-n*B-r*L)*G,e[2]=(v*d-m*E+x*T)*G,e[3]=(h*E-f*d-p*T)*G,e[4]=(o*P-a*B-c*I)*G,e[5]=(t*B-s*P+r*I)*G,e[6]=(m*S-g*d-x*b)*G,e[7]=(u*d-h*S+p*b)*G,e[8]=(a*H-l*P+c*_)*G,e[9]=(n*P-t*H-r*_)*G,e[10]=(g*E-v*S+x*y)*G,e[11]=(f*S-u*E-p*y)*G,e[12]=(l*I-a*L-o*_)*G,e[13]=(t*L-n*I+s*_)*G,e[14]=(v*b-g*T-m*y)*G,e[15]=(u*T-f*b+h*y)*G,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,l=e.y,o=e.z,c=r*a,u=r*l;return this.set(c*a+n,c*l-s*o,c*o+s*l,0,c*l+s*o,u*l+n,u*o-s*a,0,c*o-s*l,u*o+s*a,r*o*o+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,l=t._z,o=t._w,c=r+r,u=a+a,f=l+l,h=r*c,p=r*u,g=r*f,v=a*u,m=a*f,x=l*f,y=o*c,b=o*u,S=o*f,T=n.x,E=n.y,d=n.z;return s[0]=(1-(v+x))*T,s[1]=(p+S)*T,s[2]=(g-b)*T,s[3]=0,s[4]=(p-S)*E,s[5]=(1-(h+x))*E,s[6]=(m+y)*E,s[7]=0,s[8]=(g+b)*d,s[9]=(m-y)*d,s[10]=(1-(h+v))*d,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=tr.set(s[0],s[1],s[2]).length(),l=tr.set(s[4],s[5],s[6]).length(),o=tr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),si.copy(this);let c=1/a,u=1/l,f=1/o;return si.elements[0]*=c,si.elements[1]*=c,si.elements[2]*=c,si.elements[4]*=u,si.elements[5]*=u,si.elements[6]*=u,si.elements[8]*=f,si.elements[9]*=f,si.elements[10]*=f,t.setFromRotationMatrix(si),n.x=a,n.y=l,n.z=o,this}makePerspective(e,t,n,s,r,a,l=Yn,o=!1){let c=this.elements,u=2*r/(t-e),f=2*r/(n-s),h=(t+e)/(t-e),p=(n+s)/(n-s),g,v;if(o)g=r/(a-r),v=a*r/(a-r);else if(l===Yn)g=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(l===xr)g=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=f,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,l=Yn,o=!1){let c=this.elements,u=2/(t-e),f=2/(n-s),h=-(t+e)/(t-e),p=-(n+s)/(n-s),g,v;if(o)g=1/(a-r),v=a/(a-r);else if(l===Yn)g=-2/(a-r),v=-(a+r)/(a-r);else if(l===xr)g=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=f,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},tr=new N,si=new Ge,o0=new N(0,0,0),l0=new N(1,1,1),is=new N,Ao=new N,Bn=new N,zf=new Ge,kf=new Mt,Ai=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],l=s[8],o=s[1],c=s[5],u=s[9],f=s[2],h=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(ot(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ot(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(l,p),this._z=Math.atan2(o,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(ot(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(o,r));break;case"ZYX":this._y=Math.asin(-ot(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,p),this._z=Math.atan2(o,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ot(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(l,p));break;case"XZY":this._z=Math.asin(-ot(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:ze("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return zf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(zf,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return kf.setFromEuler(this),this.setFromQuaternion(kf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ai.DEFAULT_ORDER="XYZ";var ca=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},c0=0,Gf=new N,nr=new Mt,Bi=new Ge,_o=new N,qr=new N,u0=new N,h0=new Mt,Vf=new N(1,0,0),Wf=new N(0,1,0),Xf=new N(0,0,1),Qf={type:"added"},f0={type:"removed"},ir={type:"childadded",child:null},ru={type:"childremoved",child:null},au=!0,ou=!0,Dt=class i extends vi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:c0++}),this.uuid=Ti(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new N,t=new Ai,n=new Mt,s=new N(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ge},normalMatrix:{value:new Ke}}),this.matrix=new Ge,this.matrixWorld=new Ge,this.matrixAutoUpdate=au,this.matrixWorldAutoUpdate=ou,this.matrixWorldNeedsUpdate=!1,this.layers=new ca,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return nr.setFromAxisAngle(e,t),this.quaternion.multiply(nr),this}rotateOnWorldAxis(e,t){return nr.setFromAxisAngle(e,t),this.quaternion.premultiply(nr),this}rotateX(e){return this.rotateOnAxis(Vf,e)}rotateY(e){return this.rotateOnAxis(Wf,e)}rotateZ(e){return this.rotateOnAxis(Xf,e)}translateOnAxis(e,t){return Gf.copy(e).applyQuaternion(this.quaternion),this.position.add(Gf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Vf,e)}translateY(e){return this.translateOnAxis(Wf,e)}translateZ(e){return this.translateOnAxis(Xf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Bi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?_o.copy(e):_o.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),qr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Bi.lookAt(qr,_o,this.up):Bi.lookAt(_o,qr,this.up),this.quaternion.setFromRotationMatrix(Bi),s&&(Bi.extractRotation(s.matrixWorld),nr.setFromRotationMatrix(Bi),this.quaternion.premultiply(nr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(We("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Qf),ir.child=e,this.dispatchEvent(ir),ir.child=null):We("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(f0),ru.child=e,this.dispatchEvent(ru),ru.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Bi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Bi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Bi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Qf),ir.child=e,this.dispatchEvent(ir),ir.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qr,e,u0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qr,h0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,l=r.length;a<l;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(l=>({...l})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(l,o){return l[o.uuid]===void 0&&(l[o.uuid]=o.toJSON(e)),o.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let o=l.shapes;if(Array.isArray(o))for(let c=0,u=o.length;c<u;c++){let f=o[c];r(e.shapes,f)}else r(e.shapes,o)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let o=0,c=this.material.length;o<c;o++)l.push(r(e.materials,this.material[o]));s.material=l}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){let o=this.animations[l];s.animations.push(r(e.animations,o))}}if(t){let l=a(e.geometries),o=a(e.materials),c=a(e.textures),u=a(e.images),f=a(e.shapes),h=a(e.skeletons),p=a(e.animations),g=a(e.nodes);l.length>0&&(n.geometries=l),o.length>0&&(n.materials=o),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),h.length>0&&(n.skeletons=h),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(l){let o=[];for(let c in l){let u=l[c];delete u.metadata,o.push(u)}return o}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return qn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),au}static set DEFAULT_MATRIX_AUTO_UPDATE(e){qn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),au=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return qn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ou}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){qn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ou=e}};Dt.DEFAULT_UP=new N(0,1,0);var Un=class extends Dt{constructor(){super(),this.isGroup=!0,this.type="Group"}},d0={type:"move"},yr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Un,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Un,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Un,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,l=this._targetRay,o=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let v of e.hand.values()){let m=t.getJointPose(v,n),x=this._getHandJoint(c,v);m!==null&&(x.matrix.fromArray(m.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=m.radius),x.visible=m!==null}let u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],h=u.position.distanceTo(f.position),p=.02,g=.005;c.inputState.pinching&&h>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else o!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,o.eventsEnabled&&o.dispatchEvent({type:"gripUpdated",data:e,target:this})));l!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(d0)))}return l!==null&&(l.visible=s!==null),o!==null&&(o.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Un;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},rp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ri={h:0,s:0,l:0},ys={h:0,s:0,l:0};function lu(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ue=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ht){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,at.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=at.workingColorSpace){return this.r=e,this.g=t,this.b=n,at.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=at.workingColorSpace){if(e=rh(e,1),t=ot(t,0,1),n=ot(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=lu(a,r,e+1/3),this.g=lu(a,r,e),this.b=lu(a,r,e-1/3)}return at.colorSpaceToWorking(this,s),this}setStyle(e,t=Ht){function n(r){r!==void 0&&parseFloat(r)<1&&ze("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],l=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:ze("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);ze("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ht){let n=rp[e.toLowerCase()];return n!==void 0?this.setHex(n,t):ze("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ki(e.r),this.g=ki(e.g),this.b=ki(e.b),this}copyLinearToSRGB(e){return this.r=pr(e.r),this.g=pr(e.g),this.b=pr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ht){return at.workingToColorSpace(mn.copy(this),e),Math.round(ot(mn.r*255,0,255))*65536+Math.round(ot(mn.g*255,0,255))*256+Math.round(ot(mn.b*255,0,255))}getHexString(e=Ht){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=at.workingColorSpace){at.workingToColorSpace(mn.copy(this),t);let n=mn.r,s=mn.g,r=mn.b,a=Math.max(n,s,r),l=Math.min(n,s,r),o,c,u=(l+a)/2;if(l===a)o=0,c=0;else{let f=a-l;switch(c=u<=.5?f/(a+l):f/(2-a-l),a){case n:o=(s-r)/f+(s<r?6:0);break;case s:o=(r-n)/f+2;break;case r:o=(n-s)/f+4;break}o/=6}return e.h=o,e.s=c,e.l=u,e}getRGB(e,t=at.workingColorSpace){return at.workingToColorSpace(mn.copy(this),t),e.r=mn.r,e.g=mn.g,e.b=mn.b,e}getStyle(e=Ht){at.workingToColorSpace(mn.copy(this),e);let t=mn.r,n=mn.g,s=mn.b;return e!==Ht?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(ri),this.setHSL(ri.h+e,ri.s+t,ri.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ri),e.getHSL(ys),ri.s===0&&(ri.h=ys.h),ys.s===0&&(ys.h=ri.h);let n=ra(ri.h,ys.h,t),s=ra(ri.s,ys.s,t),r=ra(ri.l,ys.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},mn=new Ue;Ue.NAMES=rp;var ua=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ue(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Cs=class extends Dt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ai,this.environmentIntensity=1,this.environmentRotation=new Ai,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},ai=new N,Ni=new N,cu=new N,Fi=new N,sr=new N,rr=new N,Yf=new N,uu=new N,hu=new N,fu=new N,du=new $e,pu=new $e,mu=new $e,ha=class i{constructor(e=new N,t=new N,n=new N){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),ai.subVectors(e,t),s.cross(ai);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){ai.subVectors(s,t),Ni.subVectors(n,t),cu.subVectors(e,t);let a=ai.dot(ai),l=ai.dot(Ni),o=ai.dot(cu),c=Ni.dot(Ni),u=Ni.dot(cu),f=a*c-l*l;if(f===0)return r.set(0,0,0),null;let h=1/f,p=(c*o-l*u)*h,g=(a*u-l*o)*h;return r.set(1-p-g,g,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Fi)===null?!1:Fi.x>=0&&Fi.y>=0&&Fi.x+Fi.y<=1}static getInterpolation(e,t,n,s,r,a,l,o){return this.getBarycoord(e,t,n,s,Fi)===null?(o.x=0,o.y=0,"z"in o&&(o.z=0),"w"in o&&(o.w=0),null):(o.setScalar(0),o.addScaledVector(r,Fi.x),o.addScaledVector(a,Fi.y),o.addScaledVector(l,Fi.z),o)}static getInterpolatedAttribute(e,t,n,s,r,a){return du.setScalar(0),pu.setScalar(0),mu.setScalar(0),du.fromBufferAttribute(e,t),pu.fromBufferAttribute(e,n),mu.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(du,r.x),a.addScaledVector(pu,r.y),a.addScaledVector(mu,r.z),a}static isFrontFacing(e,t,n,s){return ai.subVectors(n,t),Ni.subVectors(e,t),ai.cross(Ni).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ai.subVectors(this.c,this.b),Ni.subVectors(this.a,this.b),ai.cross(Ni).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,l;sr.subVectors(s,n),rr.subVectors(r,n),uu.subVectors(e,n);let o=sr.dot(uu),c=rr.dot(uu);if(o<=0&&c<=0)return t.copy(n);hu.subVectors(e,s);let u=sr.dot(hu),f=rr.dot(hu);if(u>=0&&f<=u)return t.copy(s);let h=o*f-u*c;if(h<=0&&o>=0&&u<=0&&o-u>0)return a=o/(o-u),t.copy(n).addScaledVector(sr,a);fu.subVectors(e,r);let p=sr.dot(fu),g=rr.dot(fu);if(g>=0&&p<=g)return t.copy(r);let v=p*c-o*g;if(v<=0&&c>=0&&g<=0)return l=c/(c-g),t.copy(n).addScaledVector(rr,l);let m=u*g-p*f;if(m<=0&&f-u>=0&&p-g>=0)return Yf.subVectors(r,s),l=(f-u)/(f-u+(p-g)),t.copy(s).addScaledVector(Yf,l);let x=1/(m+v+h);return a=v*x,l=h*x,t.copy(n).addScaledVector(sr,a).addScaledVector(rr,l)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},wn=class{constructor(e=new N(1/0,1/0,1/0),t=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(oi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(oi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=oi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,l=r.count;a<l;a++)e.isMesh===!0?e.getVertexPosition(a,oi):oi.fromBufferAttribute(r,a),oi.applyMatrix4(e.matrixWorld),this.expandByPoint(oi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),yo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),yo.copy(n.boundingBox)),yo.applyMatrix4(e.matrixWorld),this.union(yo)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,oi),oi.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Kr),Mo.subVectors(this.max,Kr),ar.subVectors(e.a,Kr),or.subVectors(e.b,Kr),lr.subVectors(e.c,Kr),!gu(p0,ar,or,lr,Mo)))return!1;ss.subVectors(or,ar),rs.subVectors(lr,or),Ms.subVectors(ar,lr);let t=[0,-ss.z,ss.y,0,-rs.z,rs.y,0,-Ms.z,Ms.y,ss.z,0,-ss.x,rs.z,0,-rs.x,Ms.z,0,-Ms.x,-ss.y,ss.x,0,-rs.y,rs.x,0,-Ms.y,Ms.x,0];return gu(t,ar,or,lr,Mo)?(So.crossVectors(ss,rs),t=[So.x,So.y,So.z],gu(t,ar,or,lr,Mo)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,oi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(oi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ui[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ui[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ui[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ui[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ui[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ui[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ui[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ui[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ui),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ui=[new N,new N,new N,new N,new N,new N,new N,new N],oi=new N,yo=new wn,ar=new N,or=new N,lr=new N,ss=new N,rs=new N,Ms=new N,Kr=new N,Mo=new N,So=new N,Ss=new N,p0=[1,0,0,0,1,0,0,0,1];function gu(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ss.fromArray(i,r);let l=s.x*Math.abs(Ss.x)+s.y*Math.abs(Ss.y)+s.z*Math.abs(Ss.z),o=e.dot(Ss),c=t.dot(Ss),u=n.dot(Ss);if(Math.max(-Math.max(o,c,u),Math.min(o,c,u))>l)return!1}return!0}var Gt=new N,wo=new Ne,m0=0,vt=class extends vi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:m0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=ih,this.updateRanges=[],this.gpuType=sn,this.version=0,this._normalizationScale=e!==void 0?oc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)wo.fromBufferAttribute(this,t),wo.applyMatrix3(e),this.setXY(t,wo.x,wo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.applyMatrix3(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.applyMatrix4(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.applyNormalMatrix(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.transformDirection(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):ah(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):oh(e,this.array)}};var Mr=class extends vt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Sr=class extends vt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var dt=class extends vt{constructor(e,t,n){super(new Float32Array(e),t,n)}},g0=new wn,Jr=new N,xu=new N,tn=class{constructor(e=new N,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):g0.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Jr.subVectors(e,this.center);let t=Jr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Jr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(xu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Jr.copy(e.center).add(xu)),this.expandByPoint(Jr.copy(e.center).sub(xu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},x0=0,Qn=new Ge,vu=new Dt,cr=new N,Nn=new wn,Zr=new wn,pi=new N,bo=new N,Eo=new N,At=class i extends vi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:x0++}),this.uuid=Ti(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(zm(e)?Sr:Mr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ke().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Qn.makeRotationFromQuaternion(e),this.applyMatrix4(Qn),this}rotateX(e){return Qn.makeRotationX(e),this.applyMatrix4(Qn),this}rotateY(e){return Qn.makeRotationY(e),this.applyMatrix4(Qn),this}rotateZ(e){return Qn.makeRotationZ(e),this.applyMatrix4(Qn),this}translate(e,t,n){return Qn.makeTranslation(e,t,n),this.applyMatrix4(Qn),this}scale(e,t,n){return Qn.makeScale(e,t,n),this.applyMatrix4(Qn),this}lookAt(e){return vu.lookAt(e),vu.updateMatrix(),this.applyMatrix4(vu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(cr).negate(),this.translate(cr.x,cr.y,cr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new dt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&ze("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new wn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){We("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Nn.setFromBufferAttribute(r),this.morphTargetsRelative?(bo.addVectors(this.boundingBox.min,Nn.min),Eo.addVectors(this.boundingBox.max,Nn.max),this.boundingBox.expandByPoint(bo),this.boundingBox.expandByPoint(Eo)):(this.boundingBox.expandByPoint(Nn.min),this.boundingBox.expandByPoint(Nn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&We('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new tn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){We("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(e){let n=this.boundingSphere.center;if(Nn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let l=t[r];Zr.setFromBufferAttribute(l),this.morphTargetsRelative?(bo.addVectors(Nn.min,Zr.min),Eo.addVectors(Nn.max,Zr.max),Nn.expandByPoint(bo),Nn.expandByPoint(Eo)):(Nn.expandByPoint(Zr.min),Nn.expandByPoint(Zr.max))}Nn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)pi.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(pi));if(t)for(let r=0,a=t.length;r<a;r++){let l=t[r],o=this.morphTargetsRelative;for(let c=0,u=l.count;c<u;c++)pi.fromBufferAttribute(l,c),o&&(cr.fromBufferAttribute(e,c),pi.add(cr)),s=Math.max(s,n.distanceToSquared(pi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&We('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){We("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new vt(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let l=[],o=[],c=new Uint8Array(n.count);for(let I=0;I<n.count;I++)l[I]=new N,o[I]=new N;let u=new N,f=new N,h=new N,p=new Ne,g=new Ne,v=new Ne,m=new N,x=new N;function y(I,P,L){c[I]=c[P]=c[L]=1,u.fromBufferAttribute(n,I),f.fromBufferAttribute(n,P),h.fromBufferAttribute(n,L),p.fromBufferAttribute(r,I),g.fromBufferAttribute(r,P),v.fromBufferAttribute(r,L),f.sub(u),h.sub(u),g.sub(p),v.sub(p);let H=1/(g.x*v.y-v.x*g.y);isFinite(H)&&(m.copy(f).multiplyScalar(v.y).addScaledVector(h,-g.y).multiplyScalar(H),x.copy(h).multiplyScalar(g.x).addScaledVector(f,-v.x).multiplyScalar(H),l[I].add(m),l[P].add(m),l[L].add(m),o[I].add(x),o[P].add(x),o[L].add(x))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let I=0,P=b.length;I<P;++I){let L=b[I],H=L.start,B=L.count;for(let O=H,G=Math.min(e.count,H+B);O<G;O+=3)y(e.getX(O+0),e.getX(O+1),e.getX(O+2))}let S=new N,T=new N,E=new N,d=new N;function _(I){E.fromBufferAttribute(s,I),d.copy(E);let P=l[I];S.copy(P),S.sub(E.multiplyScalar(E.dot(P))).normalize(),S.lengthSq()===0&&(Math.abs(d.x)<.9?S.set(1,0,0):S.set(0,1,0),S.crossVectors(d,S).normalize()),T.crossVectors(d,P);let H=T.dot(o[I])<0?-1:1;a.setXYZW(I,S.x,S.y,S.z,H)}for(let I=0,P=n.count;I<P;++I)c[I]&&_(I);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new vt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,p=n.count;h<p;h++)n.setXYZ(h,0,0,0);let s=new N,r=new N,a=new N,l=new N,o=new N,c=new N,u=new N,f=new N;if(e)for(let h=0,p=e.count;h<p;h+=3){let g=e.getX(h+0),v=e.getX(h+1),m=e.getX(h+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,v),a.fromBufferAttribute(t,m),u.subVectors(a,r),f.subVectors(s,r),u.cross(f),l.fromBufferAttribute(n,g),o.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),l.add(u),o.add(u),c.add(u),n.setXYZ(g,l.x,l.y,l.z),n.setXYZ(v,o.x,o.y,o.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let h=0,p=t.count;h<p;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),u.subVectors(a,r),f.subVectors(s,r),u.cross(f),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)pi.fromBufferAttribute(e,t),pi.normalize(),e.setXYZ(t,pi.x,pi.y,pi.z)}toNonIndexed(){function e(l,o){let c=l.array,u=l.itemSize,f=l.normalized,h=new c.constructor(o.length*u),p=0,g=0;for(let v=0,m=o.length;v<m;v++){l.isInterleavedBufferAttribute?p=o[v]*l.data.stride+l.offset:p=o[v]*u;for(let x=0;x<u;x++)h[g++]=c[p++]}return new vt(h,u,f)}if(this.index===null)return ze("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let l in s){let o=s[l],c=e(o,n);t.setAttribute(l,c)}let r=this.morphAttributes;for(let l in r){let o=[],c=r[l];for(let u=0,f=c.length;u<f;u++){let h=c[u],p=e(h,n);o.push(p)}t.morphAttributes[l]=o}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let l=0,o=a.length;l<o;l++){let c=a[l];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let o=this.parameters;for(let c in o)o[c]!==void 0&&(e[c]=o[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let o in n){let c=n[o];e.data.attributes[o]=c.toJSON(e.data)}let s={},r=!1;for(let o in this.morphAttributes){let c=this.morphAttributes[o],u=[];for(let f=0,h=c.length;f<h;f++){let p=c[f];u.push(p.toJSON(e.data))}u.length>0&&(s[o]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let l=this.boundingSphere;return l!==null&&(e.data.boundingSphere=l.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],f=r[c];for(let h=0,p=f.length;h<p;h++)u.push(f[h].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,u=a.length;c<u;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let l=e.boundingBox;l!==null&&(this.boundingBox=l.clone());let o=e.boundingSphere;return o!==null&&(this.boundingSphere=o.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},wr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=ih,this.updateRanges=[],this.version=0,this.uuid=Ti()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=qf(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=qf(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function qf(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Ti()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Sn=new N,br=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?oc(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Sn.fromBufferAttribute(this,t),Sn.applyMatrix4(e),this.setXYZ(t,Sn.x,Sn.y,Sn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Sn.fromBufferAttribute(this,t),Sn.applyNormalMatrix(e),this.setXYZ(t,Sn.x,Sn.y,Sn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Sn.fromBufferAttribute(this,t),Sn.transformDirection(e),this.setXYZ(t,Sn.x,Sn.y,Sn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){oa("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new vt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){oa("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):ah(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):oh(e,this.data.array)}},Au=new N,v0=new N,A0=new Ke,Fn=class{constructor(e=new N(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Au.subVectors(n,t).cross(v0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Au),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||A0.getNormalMatrix(e),s=this.coplanarPoint(Au).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},_0=0,bn=class extends vi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:_0++}),this.uuid=Ti(),this.name="",this.type="Material",this.blending=Lr,this.side=wi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ku,this.blendDst=Br,this.blendEquation=zs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ue(0,0,0),this.blendAlpha=0,this.depthFunc=mr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Kd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Jo,this.stencilZFail=Jo,this.stencilZPass=Jo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){ze(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){ze(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let l in r){let o=r[l];delete o.metadata,a.push(o)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ue().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Fn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ne().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ne().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Oi=new N,_u=new N,To=new N,Ro=new N,Ps=class{constructor(e=new N,t=new N(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Oi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Oi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Oi.copy(this.origin).addScaledVector(this.direction,t),Oi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){_u.copy(e).add(t).multiplyScalar(.5),To.copy(t).sub(e).normalize(),Ro.copy(this.origin).sub(_u);let r=e.distanceTo(t)*.5,a=-this.direction.dot(To),l=Ro.dot(this.direction),o=-Ro.dot(To),c=Ro.lengthSq(),u=Math.abs(1-a*a),f,h,p,g;if(u>0)if(f=a*o-l,h=a*l-o,g=r*u,f>=0)if(h>=-g)if(h<=g){let v=1/u;f*=v,h*=v,p=f*(f+a*h+2*l)+h*(a*f+h+2*o)+c}else h=r,f=Math.max(0,-(a*h+l)),p=-f*f+h*(h+2*o)+c;else h=-r,f=Math.max(0,-(a*h+l)),p=-f*f+h*(h+2*o)+c;else h<=-g?(f=Math.max(0,-(-a*r+l)),h=f>0?-r:Math.min(Math.max(-r,-o),r),p=-f*f+h*(h+2*o)+c):h<=g?(f=0,h=Math.min(Math.max(-r,-o),r),p=h*(h+2*o)+c):(f=Math.max(0,-(a*r+l)),h=f>0?r:Math.min(Math.max(-r,-o),r),p=-f*f+h*(h+2*o)+c);else h=a>0?-r:r,f=Math.max(0,-(a*h+l)),p=-f*f+h*(h+2*o)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(_u).addScaledVector(To,h),p}intersectSphere(e,t){if(e.radius<0)return null;Oi.subVectors(e.center,this.origin);let n=Oi.dot(this.direction),s=Oi.dot(Oi)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),l=n-a,o=n+a;return o<0?null:l<0?this.at(o,t):this.at(l,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,l,o,c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,h=this.origin;return c>=0?(n=(e.min.x-h.x)*c,s=(e.max.x-h.x)*c):(n=(e.max.x-h.x)*c,s=(e.min.x-h.x)*c),u>=0?(r=(e.min.y-h.y)*u,a=(e.max.y-h.y)*u):(r=(e.max.y-h.y)*u,a=(e.min.y-h.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(l=(e.min.z-h.z)*f,o=(e.max.z-h.z)*f):(l=(e.max.z-h.z)*f,o=(e.min.z-h.z)*f),n>o||l>s)||((l>n||n!==n)&&(n=l),(o<s||s!==s)&&(s=o),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Oi)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,l=this.direction,o=l.x,c=l.y,u=l.z,f=e.x-a.x,h=e.y-a.y,p=e.z-a.z,g=t.x-a.x,v=t.y-a.y,m=t.z-a.z,x=n.x-a.x,y=n.y-a.y,b=n.z-a.z,S=Math.abs(o),T=Math.abs(c),E=Math.abs(u),d,_,I,P,L,H,B,O,G,V,W,j;if(S>=T&&S>=E?(I=o,H=f,G=g,j=x,o>=0?(d=c,_=u,P=h,L=p,B=v,O=m,V=y,W=b):(d=u,_=c,P=p,L=h,B=m,O=v,V=b,W=y)):T>=E?(I=c,H=h,G=v,j=y,c>=0?(d=u,_=o,P=p,L=f,B=m,O=g,V=b,W=x):(d=o,_=u,P=f,L=p,B=g,O=m,V=x,W=b)):(I=u,H=p,G=m,j=b,u>=0?(d=o,_=c,P=f,L=h,B=g,O=v,V=x,W=y):(d=c,_=o,P=h,L=f,B=v,O=g,V=y,W=x)),I===0)return null;let z=d/I,q=_/I,ce=1/I,me=P-z*H,Pe=L-q*H,ee=B-z*G,ne=O-q*G,le=V-z*j,Ie=W-q*j,xe=le*ne-Ie*ee,re=me*Ie-Pe*le,et=ee*Pe-ne*me;if(s){if(xe<0||re<0||et<0)return null}else if((xe<0||re<0||et<0)&&(xe>0||re>0||et>0))return null;let Te=xe+re+et;if(Te===0)return null;let Ve=ce*(xe*H+re*G+et*j);return(Te>0?Ve<0:Ve>0)?null:this.at(Ve/Te,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},_i=class extends bn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ai,this.combine=Sl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Kf=new Ge,ws=new Ps,Co=new tn,Jf=new N,Po=new N,Io=new N,Do=new N,Zf=new N,jf=new N,$f=new N,Lo=new Ne,Bo=new Ne,No=new Ne,yu=new $e,Fo=new $e,ed=new N,Uo=new N,Bt=class extends Dt{constructor(e=new At,t=new _i){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],l=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let o=this.morphTargetInfluences;if(a&&o){Fo.setScalar(0);for(let c=0,u=a.length;c<u;c++){let f=o[c];f!==0&&(yu.fromBufferAttribute(a[c],t),l?Fo.addScaledVector(yu,f):Fo.addScaledVector(yu.sub(n),f))}n.add(Fo)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Co.copy(n.boundingSphere),Co.applyMatrix4(r),ws.copy(e.ray).recast(e.near),!(Co.containsPoint(ws.origin)===!1&&(ws.intersectSphere(Co,Jf)===null||ws.origin.distanceToSquared(Jf)>(e.far-e.near)**2))&&(Kf.copy(r).invert(),ws.copy(e.ray).applyMatrix4(Kf),!(n.boundingBox!==null&&ws.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ws)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,l=r.index,o=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,h=r.groups,p=r.drawRange;if(l!==null)if(Array.isArray(a))for(let g=0,v=h.length;g<v;g++){let m=h[g],x=a[m.materialIndex],y=Math.max(m.start,p.start),b=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let S=y,T=b;S<T;S+=3){let E=l.getX(S),d=l.getX(S+1),_=l.getX(S+2);s=Oo(this,x,e,n,c,u,f,E,d,_),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),v=Math.min(l.count,p.start+p.count);for(let m=g,x=v;m<x;m+=3){let y=l.getX(m),b=l.getX(m+1),S=l.getX(m+2);s=Oo(this,a,e,n,c,u,f,y,b,S),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(o!==void 0)if(Array.isArray(a))for(let g=0,v=h.length;g<v;g++){let m=h[g],x=a[m.materialIndex],y=Math.max(m.start,p.start),b=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let S=y,T=b;S<T;S+=3){let E=S,d=S+1,_=S+2;s=Oo(this,x,e,n,c,u,f,E,d,_),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),v=Math.min(o.count,p.start+p.count);for(let m=g,x=v;m<x;m+=3){let y=m,b=m+1,S=m+2;s=Oo(this,a,e,n,c,u,f,y,b,S),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function y0(i,e,t,n,s,r,a,l){let o;if(e.side===un?o=n.intersectTriangle(a,r,s,!0,l):o=n.intersectTriangle(s,r,a,e.side===wi,l),o===null)return null;Uo.copy(l),Uo.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Uo);return c<t.near||c>t.far?null:{distance:c,point:Uo.clone(),object:i}}function Oo(i,e,t,n,s,r,a,l,o,c){i.getVertexAttribute("position",l,Po),i.getVertexAttribute("position",o,Io),i.getVertexAttribute("position",c,Do);let u=y0(i,e,t,n,Po,Io,Do,ed);if(u){let f=new N;ha.getBarycoord(ed,Po,Io,Do,f),s&&(i.getVertexAttribute("uv",l,Lo),i.getVertexAttribute("uv",o,Bo),i.getVertexAttribute("uv",c,No),u.uv=new Ne().addScaledVector(Lo,f.x).addScaledVector(Bo,f.y).addScaledVector(No,f.z)),r&&(i.getVertexAttribute("uv1",l,Lo),i.getVertexAttribute("uv1",o,Bo),i.getVertexAttribute("uv1",c,No),u.uv1=new Ne().addScaledVector(Lo,f.x).addScaledVector(Bo,f.y).addScaledVector(No,f.z)),a&&(i.getVertexAttribute("normal",l,Zf),i.getVertexAttribute("normal",o,jf),i.getVertexAttribute("normal",c,$f),u.normal=new N().addScaledVector(Zf,f.x).addScaledVector(jf,f.y).addScaledVector($f,f.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a:l,b:o,c,normal:new N,materialIndex:0};ha.getNormal(Po,Io,Do,h.normal),u.face=h,u.barycoord=f}return u}var jr=new $e,td=new $e,nd=new $e,id=new $e,$r=new $e,Ho=new N,Mu=new tn,sd=new Ge,Su=new Ps,fa=class extends Bt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Tu,this.bindMatrix=new Ge,this.bindMatrixInverse=new Ge,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new wn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ho),this.boundingBox.expandByPoint(Ho)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new tn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ho),this.boundingSphere.expandByPoint(Ho)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Mu.copy(this.boundingSphere),Mu.applyMatrix4(s),e.ray.intersectsSphere(Mu)!==!1&&(sd.copy(s).invert(),Su.copy(e.ray).applyMatrix4(sd),!(this.boundingBox!==null&&Su.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Su)))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e==="position"?this.applyBoneTransform(t,n):(e==="normal"||e==="tangent")&&($r.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,$r),n.x=$r.x,n.y=$r.y,n.z=$r.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new $e,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Tu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Xd?this.bindMatrixInverse.copy(this.bindMatrix).invert():ze("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;td.fromBufferAttribute(s.attributes.skinIndex,e),nd.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(jr.copy(t),t.set(0,0,0,0)):(jr.set(t.x,t.y,t.z,1),t.set(0,0,0)),jr.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=nd.getComponent(r);if(a!==0){let l=td.getComponent(r);id.copy(jr).applyMatrix4(n.boneInverses[l]).applyMatrix4(n.bones[l].matrixWorld),t.addScaledVector(id,a)}}return t.isVector4&&(t.w=jr.w),t.applyMatrix4(this.bindMatrixInverse)}},Er=class extends Dt{constructor(){super(),this.isBone=!0,this.type="Bone"}},En=class extends en{constructor(e=null,t=1,n=1,s,r,a,l,o,c=bt,u=bt,f,h){super(null,a,l,o,c,u,s,r,f,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},rd=new Ge,M0=new Ge,Is=class i{constructor(e=[],t=[]){this.uuid=Ti(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){ze("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Ge)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Ge;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let l=e[r]?e[r].matrixWorld:M0;rd.multiplyMatrices(l,t[r]),rd.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new En(t,e,e,In,sn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],a=t[r];a===void 0&&(ze("Skeleton: No bone found with UUID:",r),a=new Er),this.bones.push(a),this.boneInverses.push(new Ge().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let l=n[s];e.boneInverses.push(l.toArray())}return e}},Tn=class extends vt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ur=new Ge,ad=new Ge,zo=[],od=new wn,S0=new Ge,ea=new Bt,ta=new tn,Hn=class extends Bt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Tn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,S0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new wn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ur),od.copy(e.boundingBox).applyMatrix4(ur),this.boundingBox.union(od)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new tn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ur),ta.copy(e.boundingSphere).applyMatrix4(ur),this.boundingSphere.union(ta)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let l=0;l<n.length;l++)n[l]=s[a+l]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(ea.geometry=this.geometry,ea.material=this.material,ea.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ta.copy(this.boundingSphere),ta.applyMatrix4(n),e.ray.intersectsSphere(ta)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ur),ad.multiplyMatrices(n,ur),ea.matrixWorld=ad,ea.raycast(e,zo);for(let a=0,l=zo.length;a<l;a++){let o=zo[a];o.instanceId=r,o.object=this,t.push(o)}zo.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Tn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new En(new Float32Array(s*this.count),s,this.count,Gs,sn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let l=this.geometry.morphTargetsRelative?1:1-a,o=s*e;return r[o]=l,r.set(n,o+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},bs=new tn,w0=new Ne(.5,.5),ko=new N,yi=class{constructor(e=new Fn,t=new Fn,n=new Fn,s=new Fn,r=new Fn,a=new Fn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let l=this.planes;return l[0].copy(e),l[1].copy(t),l[2].copy(n),l[3].copy(s),l[4].copy(r),l[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Yn,n=!1){let s=this.planes,r=e.elements,a=r[0],l=r[1],o=r[2],c=r[3],u=r[4],f=r[5],h=r[6],p=r[7],g=r[8],v=r[9],m=r[10],x=r[11],y=r[12],b=r[13],S=r[14],T=r[15];if(s[0].setComponents(c-a,p-u,x-g,T-y).normalize(),s[1].setComponents(c+a,p+u,x+g,T+y).normalize(),s[2].setComponents(c+l,p+f,x+v,T+b).normalize(),s[3].setComponents(c-l,p-f,x-v,T-b).normalize(),n)s[4].setComponents(o,h,m,S).normalize(),s[5].setComponents(c-o,p-h,x-m,T-S).normalize();else if(s[4].setComponents(c-o,p-h,x-m,T-S).normalize(),t===Yn)s[5].setComponents(c+o,p+h,x+m,T+S).normalize();else if(t===xr)s[5].setComponents(o,h,m,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),bs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),bs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(bs)}intersectsSprite(e){bs.center.set(0,0,0);let t=w0.distanceTo(e.center);return bs.radius=.7071067811865476+t,bs.applyMatrix4(e.matrixWorld),this.intersectsSphere(bs)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(ko.x=s.normal.x>0?e.max.x:e.min.x,ko.y=s.normal.y>0?e.max.y:e.min.y,ko.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ko)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},ld=new Ge,ol=class i{constructor(){this.coordinateSystem=Yn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];ld.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new yi),n[s].setFromProjectionMatrix(ld,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new yi),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Tr=class extends bn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ue(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},ll=new N,cl=new N,cd=new Ge,na=new Ps,Go=new tn,wu=new N,ud=new N,Ds=class extends Dt{constructor(e=new At,t=new Tr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)ll.fromBufferAttribute(t,s-1),cl.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=ll.distanceTo(cl);e.setAttribute("lineDistance",new dt(n,1))}else ze("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Go.copy(n.boundingSphere),Go.applyMatrix4(s),Go.radius+=r,e.ray.intersectsSphere(Go)===!1)return;cd.copy(s).invert(),na.copy(e.ray).applyMatrix4(cd);let l=r/s.getMaxScaleOnAxis(),o=l*l,c=this.isLineSegments?2:1,u=n.index,h=n.attributes.position;if(u!==null){let p=Math.max(0,a.start),g=Math.min(u.count,a.start+a.count);for(let v=p,m=g-1;v<m;v+=c){let x=u.getX(v),y=u.getX(v+1),b=Vo(this,e,na,o,x,y,v);b&&t.push(b)}if(this.isLineLoop){let v=u.getX(g-1),m=u.getX(p),x=Vo(this,e,na,o,v,m,g-1);x&&t.push(x)}}else{let p=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let v=p,m=g-1;v<m;v+=c){let x=Vo(this,e,na,o,v,v+1,v);x&&t.push(x)}if(this.isLineLoop){let v=Vo(this,e,na,o,g-1,p,g-1);v&&t.push(v)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}};function Vo(i,e,t,n,s,r,a){let l=i.geometry.attributes.position;if(ll.fromBufferAttribute(l,s),cl.fromBufferAttribute(l,r),t.distanceSqToSegment(ll,cl,wu,ud)>n)return;wu.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(wu);if(!(c<e.near||c>e.far))return{distance:c,point:ud.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var hd=new N,fd=new N,da=class extends Ds{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)hd.fromBufferAttribute(t,s),fd.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+hd.distanceTo(fd);e.setAttribute("lineDistance",new dt(n,1))}else ze("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},pa=class extends Ds{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Rr=class extends bn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ue(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},dd=new Ge,Du=new Ps,Wo=new tn,Xo=new N,ls=class extends Dt{constructor(e=new At,t=new Rr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Wo.copy(n.boundingSphere),Wo.applyMatrix4(s),Wo.radius+=r,e.ray.intersectsSphere(Wo)===!1)return;dd.copy(s).invert(),Du.copy(e.ray).applyMatrix4(dd);let l=r/s.getMaxScaleOnAxis(),o=l*l,c=n.index,f=n.attributes.position;if(c!==null){let h=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let g=h,v=p;g<v;g++){let m=c.getX(g);Xo.fromBufferAttribute(f,m),pd(Xo,m,o,s,e,t,this)}}else{let h=Math.max(0,a.start),p=Math.min(f.count,a.start+a.count);for(let g=h,v=p;g<v;g++)Xo.fromBufferAttribute(f,g),pd(Xo,g,o,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}};function pd(i,e,t,n,s,r,a){let l=Du.distanceSqToPoint(i);if(l<t){let o=new N;Du.closestPointToPoint(i,o),o.applyMatrix4(n);let c=s.ray.origin.distanceTo(o);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(l),point:o,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var ma=class extends en{constructor(e=[],t=Ji,n,s,r,a,l,o,c,u){super(e,t,n,s,r,a,l,o,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var li=class extends en{constructor(e,t,n=Gn,s,r,a,l=bt,o=bt,c,u=xi,f=1){if(u!==xi&&u!==Ei)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:f};super(h,s,r,a,l,o,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new _r(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},ga=class extends li{constructor(e,t=Gn,n=Ji,s,r,a=bt,l=bt,o,c=xi){let u={width:e,height:e,depth:1},f=[u,u,u,u,u,u];super(e,e,t,n,s,r,a,l,o,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},xa=class extends en{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Cr=class i extends At{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let l=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let o=[],c=[],u=[],f=[],h=0,p=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(o),this.setAttribute("position",new dt(c,3)),this.setAttribute("normal",new dt(u,3)),this.setAttribute("uv",new dt(f,2));function g(v,m,x,y,b,S,T,E,d,_,I){let P=S/d,L=T/_,H=S/2,B=T/2,O=E/2,G=d+1,V=_+1,W=0,j=0,z=new N;for(let q=0;q<V;q++){let ce=q*L-B;for(let me=0;me<G;me++){let Pe=me*P-H;z[v]=Pe*y,z[m]=ce*b,z[x]=O,c.push(z.x,z.y,z.z),z[v]=0,z[m]=0,z[x]=E>0?1:-1,u.push(z.x,z.y,z.z),f.push(me/d),f.push(1-q/_),W+=1}}for(let q=0;q<_;q++)for(let ce=0;ce<d;ce++){let me=h+ce+G*q,Pe=h+ce+G*(q+1),ee=h+(ce+1)+G*(q+1),ne=h+(ce+1)+G*q;o.push(me,Pe,ne),o.push(Pe,ee,ne),j+=6}l.addGroup(p,j,I),p+=j,h+=W}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var ul=class i extends At{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];l(s),c(n),u(),this.setAttribute("position",new dt(r,3)),this.setAttribute("normal",new dt(r.slice(),3)),this.setAttribute("uv",new dt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function l(y){let b=new N,S=new N,T=new N;for(let E=0;E<t.length;E+=3)p(t[E+0],b),p(t[E+1],S),p(t[E+2],T),o(b,S,T,y)}function o(y,b,S,T){let E=T+1,d=[];for(let _=0;_<=E;_++){d[_]=[];let I=y.clone().lerp(S,_/E),P=b.clone().lerp(S,_/E),L=E-_;for(let H=0;H<=L;H++)H===0&&_===E?d[_][H]=I:d[_][H]=I.clone().lerp(P,H/L)}for(let _=0;_<E;_++)for(let I=0;I<2*(E-_)-1;I++){let P=Math.floor(I/2);I%2===0?(h(d[_][P+1]),h(d[_+1][P]),h(d[_][P])):(h(d[_][P+1]),h(d[_+1][P+1]),h(d[_+1][P]))}}function c(y){let b=new N;for(let S=0;S<r.length;S+=3)b.x=r[S+0],b.y=r[S+1],b.z=r[S+2],b.normalize().multiplyScalar(y),r[S+0]=b.x,r[S+1]=b.y,r[S+2]=b.z}function u(){let y=new N;for(let b=0;b<r.length;b+=3){y.x=r[b+0],y.y=r[b+1],y.z=r[b+2];let S=m(y)/2/Math.PI+.5,T=x(y)/Math.PI+.5;a.push(S,1-T)}g(),f()}function f(){for(let y=0;y<a.length;y+=6){let b=a[y+0],S=a[y+2],T=a[y+4],E=Math.max(b,S,T),d=Math.min(b,S,T);E>.9&&d<.1&&(b<.2&&(a[y+0]+=1),S<.2&&(a[y+2]+=1),T<.2&&(a[y+4]+=1))}}function h(y){r.push(y.x,y.y,y.z)}function p(y,b){let S=y*3;b.x=e[S+0],b.y=e[S+1],b.z=e[S+2]}function g(){let y=new N,b=new N,S=new N,T=new N,E=new Ne,d=new Ne,_=new Ne;for(let I=0,P=0;I<r.length;I+=9,P+=6){y.set(r[I+0],r[I+1],r[I+2]),b.set(r[I+3],r[I+4],r[I+5]),S.set(r[I+6],r[I+7],r[I+8]),E.set(a[P+0],a[P+1]),d.set(a[P+2],a[P+3]),_.set(a[P+4],a[P+5]),T.copy(y).add(b).add(S).divideScalar(3);let L=m(T);v(E,P+0,y,L),v(d,P+2,b,L),v(_,P+4,S,L)}}function v(y,b,S,T){T<0&&y.x===1&&(a[b]=y.x-1),S.x===0&&S.z===0&&(a[b]=T/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function x(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var va=class i extends ul{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var Gi=class i extends At{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,l=Math.floor(n),o=Math.floor(s),c=l+1,u=o+1,f=e/l,h=t/o,p=[],g=[],v=[],m=[];for(let x=0;x<u;x++){let y=x*h-a;for(let b=0;b<c;b++){let S=b*f-r;g.push(S,-y,0),v.push(0,0,1),m.push(b/l),m.push(1-x/o)}}for(let x=0;x<o;x++)for(let y=0;y<l;y++){let b=y+c*x,S=y+c*(x+1),T=y+1+c*(x+1),E=y+1+c*x;p.push(b,S,E),p.push(S,T,E)}this.setIndex(p),this.setAttribute("position",new dt(g,3)),this.setAttribute("normal",new dt(v,3)),this.setAttribute("uv",new dt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Aa=class i extends At{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:l},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let o=Math.min(a+l,Math.PI),c=0,u=[],f=new N,h=new N,p=[],g=[],v=[],m=[];for(let x=0;x<=n;x++){let y=[],b=x/n,S=a+b*l,T=e*Math.cos(S),E=Math.sqrt(e*e-T*T),d=0;x===0&&a===0?d=.5/t:x===n&&o===Math.PI&&(d=-.5/t);for(let _=0;_<=t;_++){let I=_/t,P=s+I*r;f.x=-E*Math.cos(P),f.y=T,f.z=E*Math.sin(P),g.push(f.x,f.y,f.z),h.copy(f).normalize(),v.push(h.x,h.y,h.z),m.push(I+d,1-b),y.push(c++)}u.push(y)}for(let x=0;x<n;x++)for(let y=0;y<t;y++){let b=u[x][y+1],S=u[x][y],T=u[x+1][y],E=u[x+1][y+1];(x!==0||a>0)&&p.push(b,S,E),(x!==n-1||o<Math.PI)&&p.push(S,T,E)}this.setIndex(p),this.setAttribute("position",new dt(g,3)),this.setAttribute("normal",new dt(v,3)),this.setAttribute("uv",new dt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function Vs(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(md(s))s.isRenderTargetTexture?(ze("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(md(s[0])){let r=[];for(let a=0,l=s.length;a<l;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function vn(i){let e={};for(let t=0;t<i.length;t++){let n=Vs(i[t]);for(let s in n)e[s]=n[s]}return e}function md(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function b0(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function lh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:at.workingColorSpace}var ap={clone:Vs,merge:vn},E0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,T0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Yt=class extends bn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=E0,this.fragmentShader=T0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Vs(e.uniforms),this.uniformsGroups=b0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Ue().setHex(s.value);break;case"v2":this.uniforms[n].value=new Ne().fromArray(s.value);break;case"v3":this.uniforms[n].value=new N().fromArray(s.value);break;case"v4":this.uniforms[n].value=new $e().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Ke().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Ge().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},hl=class extends Yt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},nn=class extends bn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ue(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ga,this.normalScale=new Ne(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ai,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Rn=class extends nn{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ne(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ue(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ue(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ue(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return ot(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return qn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){qn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var zn=class extends bn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ga,this.normalScale=new Ne(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ai,this.combine=Sl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},fl=class extends bn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Yd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},dl=class extends bn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function os(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function ia(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function R0(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function gd(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,a=0;a!==n;++r){let l=t[r]*e;for(let o=0;o!==e;++o)s[a++]=i[l+o]}return s}function C0(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=i[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=i[s++];while(r!==void 0)}var Mi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let l=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===l)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let l=t[1];e<l&&(n=2,r=l);for(let o=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===o)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let l=n+a>>>1;e<t[l]?a=l:n=l+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},pl=class extends Mi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Cu,endingEnd:Cu}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,l=s[r],o=s[a];if(l===void 0)switch(this.getSettings_().endingStart){case Pu:r=e,l=2*t-n;break;case Iu:r=s.length-2,l=t+s[r]-s[r+1];break;default:r=e,l=n}if(o===void 0)switch(this.getSettings_().endingEnd){case Pu:a=e,o=2*n-t;break;case Iu:a=1,o=n+s[1]-s[0];break;default:a=e-1,o=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-l),this._weightNext=c/(o-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=e*l,c=o-l,u=this._offsetPrev,f=this._offsetNext,h=this._weightPrev,p=this._weightNext,g=(n-t)/(s-t),v=g*g,m=v*g,x=-h*m+2*h*v-h*g,y=(1+h)*m+(-1.5-2*h)*v+(-.5+h)*g+1,b=(-1-p)*m+(1.5+p)*v+.5*g,S=p*m-p*v;for(let T=0;T!==l;++T)r[T]=x*a[u+T]+y*a[c+T]+b*a[o+T]+S*a[f+T];return r}},ml=class extends Mi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=e*l,c=o-l,u=(n-t)/(s-t),f=1-u;for(let h=0;h!==l;++h)r[h]=a[c+h]*f+a[o+h]*u;return r}},gl=class extends Mi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},xl=class extends Mi{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=e*l,c=o-l,u=this.inTangents,f=this.outTangents;if(!u||!f){let g=(n-t)/(s-t),v=1-g;for(let m=0;m!==l;++m)r[m]=a[c+m]*v+a[o+m]*g;return r}let h=l*2,p=e-1;for(let g=0;g!==l;++g){let v=a[c+g],m=a[o+g],x=p*h+g*2,y=f[x],b=f[x+1],S=e*h+g*2,T=u[S],E=u[S+1],d=I0(n,t,y,T,s);r[g]=op(d,v,b,E,m)}return r}};function op(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function P0(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function I0(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let l=op(r,e,t,n,s)-i;if(Math.abs(l)<1e-10)break;let o=P0(r,e,t,n,s);if(Math.abs(o)<1e-10)break;r=Math.max(0,Math.min(1,r-l/o))}return r}var Pn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=os(t,this.TimeBufferType),this.values=os(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:os(e.times,Array),values:os(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),ia(e.settings)&&(n.settings={inTangents:os(e.settings.inTangents,Array),outTangents:os(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new gl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ml(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new pl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new xl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Es:t=this.InterpolantFactoryMethodDiscrete;break;case Ts:t=this.InterpolantFactoryMethodLinear;break;case Ko:t=this.InterpolantFactoryMethodSmooth;break;case Ru:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ze("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Es;case this.InterpolantFactoryMethodLinear:return Ts;case this.InterpolantFactoryMethodSmooth:return Ko;case this.InterpolantFactoryMethodBezier:return Ru}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;ia(this.settings)&&(xd(this.settings.inTangents,e),xd(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;ia(this.settings)&&(vd(this.settings.inTangents,e),vd(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let l=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*l,a*l)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(We("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(We("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let l=0;l!==r;l++){let o=n[l];if(typeof o=="number"&&isNaN(o)){We("KeyframeTrack: Time is not a valid number.",this,l,o),e=!1;break}if(a!==null&&a>o){We("KeyframeTrack: Out of order keys.",this,l,o,a),e=!1;break}a=o}if(s!==void 0&&Gm(s))for(let l=0,o=s.length;l!==o;++l){let c=s[l];if(isNaN(c)){We("KeyframeTrack: Value is not a valid number.",this,l,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ko,r=e.length-1,a=1;for(let l=1;l<r;++l){let o=!1,c=e[l],u=e[l+1];if(c!==u&&(l!==1||c!==e[0]))if(s)o=!0;else{let f=l*n,h=f-n,p=f+n;for(let g=0;g!==n;++g){let v=t[f+g];if(v!==t[h+g]||v!==t[p+g]){o=!0;break}}}if(o){if(l!==a){e[a]=e[l];let f=l*n,h=a*n;for(let p=0;p!==n;++p)t[h+p]=t[f+p]}++a}}if(r>0){e[a]=e[r];for(let l=r*n,o=a*n,c=0;c!==n;++c)t[o+c]=t[l+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,ia(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function xd(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function vd(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Pn.prototype.ValueTypeName="";Pn.prototype.TimeBufferType=Float32Array;Pn.prototype.ValueBufferType=Float32Array;Pn.prototype.DefaultInterpolation=Ts;var Vi=class extends Pn{constructor(e,t,n){super(e,t,n)}};Vi.prototype.ValueTypeName="bool";Vi.prototype.ValueBufferType=Array;Vi.prototype.DefaultInterpolation=Es;Vi.prototype.InterpolantFactoryMethodLinear=void 0;Vi.prototype.InterpolantFactoryMethodSmooth=void 0;var _a=class extends Pn{constructor(e,t,n,s){super(e,t,n,s)}};_a.prototype.ValueTypeName="color";var Wi=class extends Pn{constructor(e,t,n,s){super(e,t,n,s)}};Wi.prototype.ValueTypeName="number";var vl=class extends Mi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=(n-t)/(s-t),c=e*l;for(let u=c+l;c!==u;c+=4)Mt.slerpFlat(r,0,a,c-l,a,c,o);return r}},Xi=class extends Pn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new vl(this.times,this.values,this.getValueSize(),e)}};Xi.prototype.ValueTypeName="quaternion";Xi.prototype.InterpolantFactoryMethodSmooth=void 0;var Qi=class extends Pn{constructor(e,t,n){super(e,t,n)}};Qi.prototype.ValueTypeName="string";Qi.prototype.ValueBufferType=Array;Qi.prototype.DefaultInterpolation=Es;Qi.prototype.InterpolantFactoryMethodLinear=void 0;Qi.prototype.InterpolantFactoryMethodSmooth=void 0;var cs=class extends Pn{constructor(e,t,n,s){super(e,t,n,s)}};cs.prototype.ValueTypeName="vector";var ya=class{constructor(e="",t=-1,n=[],s=Qd){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=Ti(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let a=0,l=n.length;a!==l;++a)t.push(L0(n[a]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push(Pn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,a=[];for(let l=0;l<r;l++){let o=[],c=[];o.push((l+r-1)%r,l,(l+1)%r),c.push(0,1,0);let u=R0(o);o=gd(o,1,u),c=gd(c,1,u),!s&&o[0]===0&&(o.push(r),c.push(c[0])),a.push(new Wi(".morphTargetInfluences["+t[l].name+"]",o,c).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let l=0,o=e.length;l<o;l++){let c=e[l],u=c.name.match(r);if(u&&u.length>1){let f=u[1],h=s[f];h||(s[f]=h=[]),h.push(c)}}let a=[];for(let l in s)a.push(this.CreateFromMorphTargetSequence(l,s[l],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function D0(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Wi;case"vector":case"vector2":case"vector3":case"vector4":return cs;case"color":return _a;case"quaternion":return Xi;case"bool":case"boolean":return Vi;case"string":return Qi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function L0(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=D0(i.type);if(i.times===void 0){let n=[],s=[];C0(i.keys,n,s,"value"),i.times=n,i.values=s}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),ia(i.settings)&&(t.settings={inTangents:os(i.settings.inTangents,Float32Array),outTangents:os(i.settings.outTangents,Float32Array)}),t}var gi={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Ad(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Ad(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Ad(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Al=class{constructor(e,t,n){let s=this,r=!1,a=0,l=0,o,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){l++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,l),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,l),a===l&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),o?o(u):u},this.setURLModifier=function(u){return o=u,this},this.addHandler=function(u,f){return c.push(u,f),this},this.removeHandler=function(u){let f=c.indexOf(u);return f!==-1&&c.splice(f,2),this},this.getHandler=function(u){for(let f=0,h=c.length;f<h;f+=2){let p=c[f],g=c[f+1];if(p.global&&(p.lastIndex=0),p.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},lp=new Al,ci=class{constructor(e){this.manager=e!==void 0?e:lp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};ci.DEFAULT_MATERIAL_NAME="__DEFAULT";var Hi={},Lu=class extends Error{constructor(e,t){super(e),this.response=t}},Ls=class extends ci{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=gi.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(Hi[e]!==void 0){Hi[e].push({onLoad:t,onProgress:n,onError:s});return}Hi[e]=[],Hi[e].push({onLoad:t,onProgress:n,onError:s});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),l=this.mimeType,o=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&ze("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let u=Hi[e],f=c.body.getReader(),h=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),p=h?parseInt(h):0,g=p!==0,v=0,m=new ReadableStream({start(x){y();function y(){f.read().then(({done:b,value:S})=>{if(b)x.close();else{v+=S.byteLength;let T=new ProgressEvent("progress",{lengthComputable:g,loaded:v,total:p});for(let E=0,d=u.length;E<d;E++){let _=u[E];_.onProgress&&_.onProgress(T)}x.enqueue(S),y()}},b=>{x.error(b)})}}});return new Response(m)}else throw new Lu(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(o){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,l));case"json":return c.json();default:if(l==="")return c.text();{let f=/charset="?([^;"\s]*)"?/i.exec(l),h=f&&f[1]?f[1].toLowerCase():void 0,p=new TextDecoder(h);return c.arrayBuffer().then(g=>p.decode(g))}}}).then(c=>{gi.add(`file:${e}`,c);let u=Hi[e];delete Hi[e];for(let f=0,h=u.length;f<h;f++){let p=u[f];p.onLoad&&p.onLoad(c)}}).catch(c=>{let u=Hi[e];if(u===void 0)throw this.manager.itemError(e),c;delete Hi[e];for(let f=0,h=u.length;f<h;f++){let p=u[f];p.onError&&p.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var hr=new WeakMap,_l=class extends ci{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=gi.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let f=hr.get(a);f===void 0&&(f=[],hr.set(a,f)),f.push({onLoad:t,onError:s})}return a}let l=vr("img");function o(){u(),t&&t(this);let f=hr.get(this)||[];for(let h=0;h<f.length;h++){let p=f[h];p.onLoad&&p.onLoad(this)}hr.delete(this),r.manager.itemEnd(e)}function c(f){u(),s&&s(f),gi.remove(`image:${e}`);let h=hr.get(this)||[];for(let p=0;p<h.length;p++){let g=h[p];g.onError&&g.onError(f)}hr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){l.removeEventListener("load",o,!1),l.removeEventListener("error",c,!1)}return l.addEventListener("load",o,!1),l.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(l.crossOrigin=this.crossOrigin),gi.add(`image:${e}`,l),r.manager.itemStart(e),l.fetchPriority=this.priority,l.src=e,l}};var Ma=class extends ci{constructor(e){super(e)}load(e,t,n,s){let r=this,a=new En,l=new Ls(this.manager);return l.setPriority(this.priority),l.setCache(this.cache),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setPath(this.path),l.setWithCredentials(r.withCredentials),l.load(e,function(o){let c;try{c=r.parse(o)}catch(u){s!==void 0?s(u):We(u);return}r._applyTexData(a,c),t&&t(a,c)},n,s),a}createDataTexture(e){let t=new En;return this._applyTexData(t,this.parse(e)),t}_applyTexData(e,t){t.image!==void 0?e.image=t.image:t.data!==void 0&&(e.image.width=t.width,e.image.height=t.height,e.image.data=t.data),e.wrapS=t.wrapS!==void 0?t.wrapS:Cn,e.wrapT=t.wrapT!==void 0?t.wrapT:Cn,e.magFilter=t.magFilter!==void 0?t.magFilter:_t,e.minFilter=t.minFilter!==void 0?t.minFilter:_t,e.anisotropy=t.anisotropy!==void 0?t.anisotropy:1,t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.mipmaps!==void 0&&(e.mipmaps=t.mipmaps,e.minFilter=kn),t.mipmapCount===1&&(e.minFilter=_t),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),e.needsUpdate=!0}},Bs=class extends ci{constructor(e){super(e)}load(e,t,n,s){let r=new en,a=new _l(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(l){r.image=l,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Ns=class extends Dt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ue(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Sa=class extends Ns{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Dt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ue(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},bu=new Ge,_d=new N,yd=new N,Pr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ne(512,512),this.mapType=gn,this.map=null,this.mapPass=null,this.matrix=new Ge,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new yi,this._frameExtents=new Ne(1,1),this._viewportCount=1,this._viewports=[new $e(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;_d.setFromMatrixPosition(e.matrixWorld),t.position.copy(_d),yd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(yd),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){bu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(bu,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,l=s?s.w/r.y:1,o=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===xr||e.reversedDepth?t.set(.5*a,0,0,.5*a+o,0,.5*l,0,.5*l+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+o,0,.5*l,0,.5*l+c,0,0,.5,.5,0,0,0,1),t.multiply(bu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Qo=new N,Yo=new Mt,mi=new N,wa=class extends Dt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ge,this.projectionMatrix=new Ge,this.projectionMatrixInverse=new Ge,this.coordinateSystem=Yn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Qo,Yo,mi),mi.x===1&&mi.y===1&&mi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Qo,Yo,mi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Qo,Yo,mi),mi.x===1&&mi.y===1&&mi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Qo,Yo,mi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},as=new N,Md=new Ne,Sd=new Ne,Vt=class extends wa{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Rs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(sa*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Rs*2*Math.atan(Math.tan(sa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){as.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(as.x,as.y).multiplyScalar(-e/as.z),as.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(as.x,as.y).multiplyScalar(-e/as.z)}getViewSize(e,t){return this.getViewBounds(e,Md,Sd),t.subVectors(Sd,Md)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(sa*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let o=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/o,t-=a.offsetY*n/c,s*=a.width/o,n*=a.height/c}let l=this.filmOffset;l!==0&&(r+=e*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Bu=class extends Pr{constructor(){super(new Vt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Rs*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},ba=class extends Ns{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Dt.DEFAULT_UP),this.updateMatrix(),this.target=new Dt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Bu}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Nu=class extends Pr{constructor(){super(new Vt(90,1,.5,500)),this.isPointLightShadow=!0}},Ea=class extends Ns{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Nu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Yi=class extends wa{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,l=s+t,o=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,l-=u*this.view.offsetY,o=l-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,l,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Fu=class extends Pr{constructor(){super(new Yi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},qi=class extends Ns{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Dt.DEFAULT_UP),this.updateMatrix(),this.target=new Dt,this.shadow=new Fu}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Ki=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},Fs=class extends At{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Eu=new WeakMap,Ta=class extends ci{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&ze("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&ze("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=gi.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(c=>{Eu.has(a)===!0?(s&&s(Eu.get(a)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(c),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);return}let l={};l.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",l.headers=this.requestHeader,l.priority=this.priority,l.cache=this.cache,l.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let o=fetch(e,l).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return gi.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),Eu.set(o,c),gi.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});gi.add(`image-bitmap:${e}`,o),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var fr=-90,dr=1,Ir=class extends Dt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Vt(fr,dr,e,t);s.layers=this.layers,this.add(s);let r=new Vt(fr,dr,e,t);r.layers=this.layers,this.add(r);let a=new Vt(fr,dr,e,t);a.layers=this.layers,this.add(a);let l=new Vt(fr,dr,e,t);l.layers=this.layers,this.add(l);let o=new Vt(fr,dr,e,t);o.layers=this.layers,this.add(o);let c=new Vt(fr,dr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,l,o]=t;for(let c of t)this.remove(c);if(e===Yn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(e===xr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,l,o,c,u]=this.children,f=e.getRenderTarget(),h=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=v,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(f,h,p),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},yl=class extends Vt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var ch="\\[\\]\\.:\\/",B0=new RegExp("["+ch+"]","g"),uh="[^"+ch+"]",N0="[^"+ch.replace("\\.","")+"]",F0=/((?:WC+[\/:])*)/.source.replace("WC",uh),U0=/(WCOD+)?/.source.replace("WCOD",N0),O0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",uh),H0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",uh),z0=new RegExp("^"+F0+U0+O0+H0+"$"),k0=["material","materials","bones","map"],qo=["__proto__","constructor","prototype"],Uu=class{constructor(e,t,n){let s=n||Rt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Rt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(B0,"")}static parseTrackName(e){let t=z0.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);k0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let l=r[a];if(l.name===t||l.uuid===t)return l;let o=n(l.children);if(o)return o}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){ze("PropertyBinding: No target node found for track: "+this.path+".");return}if(qo.includes(n)||qo.includes(t.objectIndex)||qo.includes(s)||qo.includes(r)){We("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){We("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){We("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){We("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){We("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){We("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){We("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){We("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;We("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let l=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?l=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let o=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){We("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){We("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){We("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}o=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(o=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(o=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[o],this.setValue=this.SetterByBindingTypeAndVersioning[o][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Rt.Composite=Uu;Rt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Rt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Rt.prototype.GetterByBindingType=[Rt.prototype._getValue_direct,Rt.prototype._getValue_array,Rt.prototype._getValue_arrayElement,Rt.prototype._getValue_toArray];Rt.prototype.SetterByBindingTypeAndVersioning=[[Rt.prototype._setValue_direct,Rt.prototype._setValue_direct_setNeedsUpdate,Rt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Rt.prototype._setValue_array,Rt.prototype._setValue_array_setNeedsUpdate,Rt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Rt.prototype._setValue_arrayElement,Rt.prototype._setValue_arrayElement_setNeedsUpdate,Rt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Rt.prototype._setValue_fromArray,Rt.prototype._setValue_fromArray_setNeedsUpdate,Rt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Ay=new Float32Array(1);var Ou=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};var zi=G0();function G0(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let o=0;o<256;++o){let c=o-127;c<-27?(n[o]=0,n[o|256]=32768,s[o]=24,s[o|256]=24):c<-14?(n[o]=1024>>-c-14,n[o|256]=1024>>-c-14|32768,s[o]=-c-1,s[o|256]=-c-1):c<=15?(n[o]=c+15<<10,n[o|256]=c+15<<10|32768,s[o]=13,s[o|256]=13):c<128?(n[o]=31744,n[o|256]=64512,s[o]=24,s[o|256]=24):(n[o]=31744,n[o|256]=64512,s[o]=13,s[o|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),l=new Uint32Array(64);for(let o=1;o<1024;++o){let c=o<<13,u=0;for(;(c&8388608)===0;)c<<=1,u-=8388608;c&=-8388609,u+=947912704,r[o]=c|u}for(let o=1024;o<2048;++o)r[o]=939524096+(o-1024<<13);for(let o=1;o<31;++o)a[o]=o<<23;a[31]=1199570944,a[32]=2147483648;for(let o=33;o<63;++o)a[o]=2147483648+(o-32<<23);a[63]=3347054592;for(let o=1;o<64;++o)o!==32&&(l[o]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:l}}function V0(i){Math.abs(i)>65504&&ze("DataUtils.toHalfFloat(): Value out of range."),i=ot(i,-65504,65504),zi.floatView[0]=i;let e=zi.uint32View[0],t=e>>23&511;return zi.baseTable[t]+((e&8388607)>>zi.shiftTable[t])}function W0(i){let e=i>>10;return zi.uint32View[0]=zi.mantissaTable[zi.offsetTable[e]+(i&1023)]+zi.exponentTable[e],zi.floatView[0]}var Si=class{static toHalfFloat(e){return V0(e)}static fromHalfFloat(e){return W0(e)}};function hh(i,e,t,n){let s=X0(n);switch(t){case ju:return i*e;case Gs:return i*e/s.components*s.byteLength;case Rl:return i*e/s.components*s.byteLength;case fs:return i*e*2/s.components*s.byteLength;case Cl:return i*e*2/s.components*s.byteLength;case Ba:return i*e*3/s.components*s.byteLength;case In:return i*e*4/s.components*s.byteLength;case Pl:return i*e*4/s.components*s.byteLength;case Na:case Fa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ua:case Oa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Dl:case Bl:return Math.max(i,16)*Math.max(e,8)/4;case Il:case Ll:return Math.max(i,8)*Math.max(e,8)/2;case Nl:case Fl:case Ol:case Hl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ul:case Ha:case zl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case kl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Gl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Vl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Wl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Xl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Ql:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Yl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case ql:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Kl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Jl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Zl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case jl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case $l:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case ec:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case tc:case nc:case ic:return Math.ceil(i/4)*Math.ceil(e/4)*16;case sc:case rc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case za:case ac:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function X0(i){switch(i){case gn:case Ku:return{byteLength:1,components:1};case Fr:case Ju:case zt:return{byteLength:2,components:1};case El:case Tl:return{byteLength:2,components:4};case Gn:case bl:case sn:return{byteLength:4,components:1};case Zu:case La:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?ze("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Pp(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Y0(i){let e=new WeakMap;function t(o,c){let u=o.array,f=o.usage,h=u.byteLength,p=i.createBuffer();i.bindBuffer(c,p),i.bufferData(c,u,f),o.onUploadCallback();let g;if(u instanceof Float32Array)g=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)g=i.HALF_FLOAT;else if(u instanceof Uint16Array)g=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)g=i.SHORT;else if(u instanceof Uint32Array)g=i.UNSIGNED_INT;else if(u instanceof Int32Array)g=i.INT;else if(u instanceof Int8Array)g=i.BYTE;else if(u instanceof Uint8Array)g=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)g=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:p,type:g,bytesPerElement:u.BYTES_PER_ELEMENT,version:o.version,size:h}}function n(o,c,u){let f=c.array,h=c.updateRanges;if(i.bindBuffer(u,o),h.length===0)i.bufferSubData(u,0,f);else{h.sort(s);let p=0;for(let g=1;g<h.length;g++){let v=h[p],m=h[g];m.start<=v.start+v.count+1?v.count=Math.max(v.count,m.start+m.count-v.start):(++p,h[p]=m)}h.length=p+1;for(let g=0,v=h.length;g<v;g++){let m=h[g];i.bufferSubData(u,m.start*f.BYTES_PER_ELEMENT,f,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o,c){return o.start-c.start}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(i.deleteBuffer(c.buffer),e.delete(o))}function l(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let f=e.get(o);(!f||f.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let u=e.get(o);if(u===void 0)e.set(o,t(o,c));else if(u.version<o.version){if(u.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,o,c),u.version=o.version}}return{get:r,remove:a,update:l}}var q0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,K0=`#ifdef USE_ALPHAHASH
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
#endif`,J0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Z0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,j0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,$0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,eg=`#ifdef USE_AOMAP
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
#endif`,tg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ng=`#ifdef USE_BATCHING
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
#endif`,ig=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,sg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,rg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ag=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,og=`#ifdef USE_IRIDESCENCE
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
#endif`,lg=`#ifdef USE_BUMPMAP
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
#endif`,cg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ug=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,hg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,fg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,dg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,pg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,mg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,gg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,xg=`#define PI 3.141592653589793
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
} // validated`,vg=`vec3 transformedNormal = objectNormal;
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
#endif`,Ag=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,_g=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,yg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Mg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Sg="gl_FragColor = linearToOutputTexel( gl_FragColor );",wg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,bg=`#ifdef USE_ENVMAP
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
#endif`,Eg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Tg=`#ifdef USE_ENVMAP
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
#endif`,Rg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Cg=`#ifdef USE_ENVMAP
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
#endif`,Pg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ig=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Dg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Lg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Bg=`#ifdef USE_GRADIENTMAP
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
}`,Ng=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Fg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ug=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Og=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Hg=`#ifdef USE_ANISOTROPY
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
#endif`,zg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,kg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Gg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Vg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Wg=`PhysicalMaterial material;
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
#endif`,Xg=`uniform sampler2D dfgLUT;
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
}`,Qg=`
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
#endif`,Yg=`#if defined( RE_IndirectDiffuse )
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
#endif`,qg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Kg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Jg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Zg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,jg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$g=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ex=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,tx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,nx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ix=`#if defined( USE_POINTS_UV )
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
#endif`,sx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,rx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ax=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ox=`#if defined( USE_MORPHCOLORS )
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
#endif`,lx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,cx=`#ifdef USE_MORPHTARGETS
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
#endif`,ux=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,hx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,fx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,dx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,px=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,mx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,gx=`#ifdef USE_NORMALMAP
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
#endif`,xx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,vx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ax=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,_x=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,yx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Mx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Sx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,wx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,bx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ex=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Tx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Rx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Cx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Px=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ix=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Dx=`float getShadowMask() {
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
}`,Lx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Bx=`#ifdef USE_SKINNING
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
#endif`,Nx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Fx=`#ifdef USE_SKINNING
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
#endif`,Ux=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ox=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Hx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,zx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,kx=`#ifdef USE_TRANSMISSION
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
#endif`,Gx=`#ifdef USE_TRANSMISSION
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
#endif`,Vx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Wx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Yx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,qx=`uniform sampler2D t2D;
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
}`,Kx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Jx=`uniform float backgroundBlurriness;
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
}`,Zx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,jx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$x=`#include <common>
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
}`,ev=`#if DEPTH_PACKING == 3200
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
}`,tv=`#define DISTANCE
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
}`,nv=`#define DISTANCE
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
}`,iv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,sv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rv=`uniform float scale;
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
}`,av=`uniform vec3 diffuse;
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
}`,ov=`#include <common>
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
}`,lv=`uniform vec3 diffuse;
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
}`,cv=`#define LAMBERT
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
}`,uv=`#define LAMBERT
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
}`,hv=`#define MATCAP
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
}`,fv=`#define MATCAP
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
}`,dv=`#define NORMAL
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
}`,pv=`#define NORMAL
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
}`,mv=`#define PHONG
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
}`,gv=`#define PHONG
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
}`,xv=`#define STANDARD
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
}`,vv=`#define STANDARD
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
}`,Av=`#define TOON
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
}`,_v=`#define TOON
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
}`,yv=`uniform float size;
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
}`,Mv=`uniform vec3 diffuse;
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
}`,Sv=`#include <common>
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
}`,wv=`uniform vec3 color;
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
}`,bv=`uniform float rotation;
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
}`,Ev=`uniform vec3 diffuse;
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
}`,tt={alphahash_fragment:q0,alphahash_pars_fragment:K0,alphamap_fragment:J0,alphamap_pars_fragment:Z0,alphatest_fragment:j0,alphatest_pars_fragment:$0,aomap_fragment:eg,aomap_pars_fragment:tg,batching_pars_vertex:ng,batching_vertex:ig,begin_vertex:sg,beginnormal_vertex:rg,bsdfs:ag,iridescence_fragment:og,bumpmap_pars_fragment:lg,clipping_planes_fragment:cg,clipping_planes_pars_fragment:ug,clipping_planes_pars_vertex:hg,clipping_planes_vertex:fg,color_fragment:dg,color_pars_fragment:pg,color_pars_vertex:mg,color_vertex:gg,common:xg,defaultnormal_vertex:vg,displacementmap_pars_vertex:Ag,displacementmap_vertex:_g,emissivemap_fragment:yg,emissivemap_pars_fragment:Mg,colorspace_fragment:Sg,colorspace_pars_fragment:wg,envmap_fragment:bg,envmap_common_pars_fragment:Eg,envmap_pars_fragment:Tg,envmap_pars_vertex:Rg,envmap_physical_pars_fragment:Hg,envmap_vertex:Cg,fog_vertex:Pg,fog_pars_vertex:Ig,fog_fragment:Dg,fog_pars_fragment:Lg,gradientmap_pars_fragment:Bg,lightmap_pars_fragment:Ng,lights_lambert_fragment:Fg,lights_lambert_pars_fragment:Ug,lights_pars_begin:Og,lights_toon_fragment:zg,lights_toon_pars_fragment:kg,lights_phong_fragment:Gg,lights_phong_pars_fragment:Vg,lights_physical_fragment:Wg,lights_physical_pars_fragment:Xg,lights_fragment_begin:Qg,lights_fragment_maps:Yg,lights_fragment_end:qg,lightprobes_pars_fragment:Kg,logdepthbuf_fragment:Jg,logdepthbuf_pars_fragment:Zg,logdepthbuf_pars_vertex:jg,logdepthbuf_vertex:$g,map_fragment:ex,map_pars_fragment:tx,map_particle_fragment:nx,map_particle_pars_fragment:ix,metalnessmap_fragment:sx,metalnessmap_pars_fragment:rx,morphinstance_vertex:ax,morphcolor_vertex:ox,morphnormal_vertex:lx,morphtarget_pars_vertex:cx,morphtarget_vertex:ux,normal_fragment_begin:hx,normal_fragment_maps:fx,normal_pars_fragment:dx,normal_pars_vertex:px,normal_vertex:mx,normalmap_pars_fragment:gx,clearcoat_normal_fragment_begin:xx,clearcoat_normal_fragment_maps:vx,clearcoat_pars_fragment:Ax,iridescence_pars_fragment:_x,opaque_fragment:yx,packing:Mx,premultiplied_alpha_fragment:Sx,project_vertex:wx,dithering_fragment:bx,dithering_pars_fragment:Ex,roughnessmap_fragment:Tx,roughnessmap_pars_fragment:Rx,shadowmap_pars_fragment:Cx,shadowmap_pars_vertex:Px,shadowmap_vertex:Ix,shadowmask_pars_fragment:Dx,skinbase_vertex:Lx,skinning_pars_vertex:Bx,skinning_vertex:Nx,skinnormal_vertex:Fx,specularmap_fragment:Ux,specularmap_pars_fragment:Ox,tonemapping_fragment:Hx,tonemapping_pars_fragment:zx,transmission_fragment:kx,transmission_pars_fragment:Gx,uv_pars_fragment:Vx,uv_pars_vertex:Wx,uv_vertex:Xx,worldpos_vertex:Qx,background_vert:Yx,background_frag:qx,backgroundCube_vert:Kx,backgroundCube_frag:Jx,cube_vert:Zx,cube_frag:jx,depth_vert:$x,depth_frag:ev,distance_vert:tv,distance_frag:nv,equirect_vert:iv,equirect_frag:sv,linedashed_vert:rv,linedashed_frag:av,meshbasic_vert:ov,meshbasic_frag:lv,meshlambert_vert:cv,meshlambert_frag:uv,meshmatcap_vert:hv,meshmatcap_frag:fv,meshnormal_vert:dv,meshnormal_frag:pv,meshphong_vert:mv,meshphong_frag:gv,meshphysical_vert:xv,meshphysical_frag:vv,meshtoon_vert:Av,meshtoon_frag:_v,points_vert:yv,points_frag:Mv,shadow_vert:Sv,shadow_frag:wv,sprite_vert:bv,sprite_frag:Ev},Qa=class extends Wt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new ma(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Cr(5,5,5),r=new Yt({name:"CubemapFromEquirect",uniforms:Vs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:un,blending:Os});r.uniforms.tEquirect.value=t;let a=new Bt(s,r),l=t.minFilter;return t.minFilter===kn&&(t.minFilter=_t),new Ir(1,10,this).update(e,a),t.minFilter=l,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},uc=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Ir(1,10,null),this._boxMesh=new Bt(new Cr(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Ji||e.mapping===us?(this._cubemapMaterial===null&&(this._cubemapMaterial=up(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=cp(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=up(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=cp(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function hc(i,e,t){return new Qa(i,{minFilter:kn,generateMipmaps:e,type:zt,colorSpace:cn,depthBuffer:t})}function zr(i,e,t){return new Yt({name:i,uniforms:e,vertexShader:tt.cube_vert,fragmentShader:t,side:un,blending:Os,depthTest:!1,depthWrite:!1})}function cp(i){return zr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function up(i){return zr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Tv=256,hp=256,Rv=512,ph=class{constructor(e){this._cubeMapGenerator=new uc(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Va(6/r),16),Tv),l=Math.min(2*a,hp),o=2/l,c=2/a,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-o*o/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=hc(a,!1,!1),n.texture.minFilter=_t);let f=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Cv());let h=this._blurMaterial.uniforms;return h.envMap.value=f.texture,h.falloff.value=-.5/(u*u),h.level.value=Math.log2(f.width/l),h.sourceSize.value=l,h.radius.value=a>16?Math.ceil(4*u/o):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===Ji||e.mapping===us?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Va(s),hp),Rv);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=hc(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function Cv(){return zr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ee={common:{diffuse:{value:new Ue(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ke}},envmap:{envMap:{value:null},envMapRotation:{value:new Ke},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ke}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ke}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ke},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ke},normalScale:{value:new Ne(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ke},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ke}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ke}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ke}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ue(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ue(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0},uvTransform:{value:new Ke}},sprite:{diffuse:{value:new Ue(16777215)},opacity:{value:1},center:{value:new Ne(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}}},Ci={basic:{uniforms:vn([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.fog]),vertexShader:tt.meshbasic_vert,fragmentShader:tt.meshbasic_frag},lambert:{uniforms:vn([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new Ue(0)},envMapIntensity:{value:1}}]),vertexShader:tt.meshlambert_vert,fragmentShader:tt.meshlambert_frag},phong:{uniforms:vn([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new Ue(0)},specular:{value:new Ue(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:tt.meshphong_vert,fragmentShader:tt.meshphong_frag},standard:{uniforms:vn([Ee.common,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.roughnessmap,Ee.metalnessmap,Ee.fog,Ee.lights,{emissive:{value:new Ue(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag},toon:{uniforms:vn([Ee.common,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.gradientmap,Ee.fog,Ee.lights,{emissive:{value:new Ue(0)}}]),vertexShader:tt.meshtoon_vert,fragmentShader:tt.meshtoon_frag},matcap:{uniforms:vn([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,{matcap:{value:null}}]),vertexShader:tt.meshmatcap_vert,fragmentShader:tt.meshmatcap_frag},points:{uniforms:vn([Ee.points,Ee.fog]),vertexShader:tt.points_vert,fragmentShader:tt.points_frag},dashed:{uniforms:vn([Ee.common,Ee.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:tt.linedashed_vert,fragmentShader:tt.linedashed_frag},depth:{uniforms:vn([Ee.common,Ee.displacementmap]),vertexShader:tt.depth_vert,fragmentShader:tt.depth_frag},normal:{uniforms:vn([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,{opacity:{value:1}}]),vertexShader:tt.meshnormal_vert,fragmentShader:tt.meshnormal_frag},sprite:{uniforms:vn([Ee.sprite,Ee.fog]),vertexShader:tt.sprite_vert,fragmentShader:tt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ke},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:tt.background_vert,fragmentShader:tt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ke}},vertexShader:tt.backgroundCube_vert,fragmentShader:tt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:tt.cube_vert,fragmentShader:tt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:tt.equirect_vert,fragmentShader:tt.equirect_frag},distance:{uniforms:vn([Ee.common,Ee.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:tt.distance_vert,fragmentShader:tt.distance_frag},shadow:{uniforms:vn([Ee.lights,Ee.fog,{color:{value:new Ue(0)},opacity:{value:1}}]),vertexShader:tt.shadow_vert,fragmentShader:tt.shadow_frag}};Ci.physical={uniforms:vn([Ci.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ke},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ke},clearcoatNormalScale:{value:new Ne(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ke},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ke},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ke},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ke},sheen:{value:0},sheenColor:{value:new Ue(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ke},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ke},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ke},transmissionSamplerSize:{value:new Ne},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ke},attenuationDistance:{value:0},attenuationColor:{value:new Ue(0)},specularColor:{value:new Ue(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ke},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ke},anisotropyVector:{value:new Ne},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ke}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag};var lc={r:0,b:0,g:0},Pv=new Ge,Ip=new Ke;Ip.set(-1,0,0,0,1,0,0,0,1);function Iv(i,e,t,n,s,r){let a=new Ue(0),l=s===!0?0:1,o,c,u=null,f=0,h=null,p=new WeakMap,g=null;function v(T){let E=T.isScene===!0?T.background:null;if(E&&E.isTexture){let d=E.mapping;(d===Ji||d===us||d===hs||d===Ia)&&T.backgroundBlurriness>0&&E.isPMREMTexture===!1?E=m(T):E=e.get(E)}return E}function m(T){let E=T.background,d=p.get(T);d===void 0&&(d={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){d.texture.removeEventListener("dispose",d.onTextureDispose),d.texture=null,d.renderTarget.dispose(),d.renderTarget=null}},p.set(T,d));let _=T.backgroundBlurriness;if(d.texture!==E||d.version!==E.pmremVersion||d.blurriness!==_){let I=E.image;if(!(I&&(E.isCubeTexture===!0?I.length===6&&I.includes(void 0)===!1:I.height>0)))return null;g===null&&(g=new ph(i)),d.renderTarget=g.fromTexture(E,_,d.renderTarget),d.texture!==E&&(d.texture!==null&&d.texture.removeEventListener("dispose",d.onTextureDispose),E.addEventListener("dispose",d.onTextureDispose),d.texture=E),d.version=E.pmremVersion,d.blurriness=_}return d.renderTarget.texture}function x(T){let E=!1,d=v(T);d===null?b(a,l):d&&d.isColor&&(b(d,1),E=!0);let _=i.xr.getEnvironmentBlendMode();_==="additive"?t.buffers.color.setClear(0,0,0,1,r):_==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||E)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(T,E){let d=v(E);d&&d.isCubeTexture?(c===void 0&&(c=new Bt(new Cr(1,1,1),new Yt({name:"BackgroundCubeMaterial",uniforms:Vs(Ci.backgroundCube.uniforms),vertexShader:Ci.backgroundCube.vertexShader,fragmentShader:Ci.backgroundCube.fragmentShader,side:un,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(_,I,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=d,c.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Pv.makeRotationFromEuler(E.backgroundRotation)).transpose(),d.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Ip),c.material.toneMapped=at.getTransfer(d.colorSpace)!==yt,(u!==d||f!==d.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,u=d,f=d.version,h=i.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null)):d&&d.isTexture&&(o===void 0&&(o=new Bt(new Gi(2,2),new Yt({name:"BackgroundMaterial",uniforms:Vs(Ci.background.uniforms),vertexShader:Ci.background.vertexShader,fragmentShader:Ci.background.fragmentShader,side:wi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),o.geometry.deleteAttribute("normal"),Object.defineProperty(o.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(o)),o.material.uniforms.t2D.value=d,o.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,o.material.toneMapped=at.getTransfer(d.colorSpace)!==yt,d.matrixAutoUpdate===!0&&d.updateMatrix(),o.material.uniforms.uvTransform.value.copy(d.matrix),(u!==d||f!==d.version||h!==i.toneMapping)&&(o.material.needsUpdate=!0,u=d,f=d.version,h=i.toneMapping),o.layers.enableAll(),T.unshift(o,o.geometry,o.material,0,0,null))}function b(T,E){T.getRGB(lc,lh(i)),t.buffers.color.setClear(lc.r,lc.g,lc.b,E,r)}function S(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),o!==void 0&&(o.geometry.dispose(),o.material.dispose(),o=void 0),p=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return a},setClearColor:function(T,E=1){a.set(T),l=E,b(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(T){l=T,b(a,l)},render:x,addToRenderList:y,dispose:S}}function Dv(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null),r=s,a=!1;function l(L,H,B,O,G){let V=!1,W=f(L,O,B,H);r!==W&&(r=W,c(r.object)),V=p(L,O,B,G),V&&g(L,O,B,G),G!==null&&e.update(G,i.ELEMENT_ARRAY_BUFFER),(V||a)&&(a=!1,S(L,H,B,O),G!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(G).buffer))}function o(){return i.createVertexArray()}function c(L){return i.bindVertexArray(L)}function u(L){return i.deleteVertexArray(L)}function f(L,H,B,O){let G=O.wireframe===!0,V=n[H.id];V===void 0&&(V={},n[H.id]=V);let W=L.isInstancedMesh===!0?L.id:0,j=V[W];j===void 0&&(j={},V[W]=j);let z=j[B.id];z===void 0&&(z={},j[B.id]=z);let q=z[G];return q===void 0&&(q=h(o()),z[G]=q),q}function h(L){let H=[],B=[],O=[];for(let G=0;G<t;G++)H[G]=0,B[G]=0,O[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:H,enabledAttributes:B,attributeDivisors:O,object:L,attributes:{},index:null}}function p(L,H,B,O){let G=r.attributes,V=H.attributes,W=0,j=B.getAttributes();for(let z in j)if(j[z].location>=0){let ce=G[z],me=V[z];if(me===void 0&&(z==="instanceMatrix"&&L.instanceMatrix&&(me=L.instanceMatrix),z==="instanceColor"&&L.instanceColor&&(me=L.instanceColor)),ce===void 0||ce.attribute!==me||me&&ce.data!==me.data)return!0;W++}return r.attributesNum!==W||r.index!==O}function g(L,H,B,O){let G={},V=H.attributes,W=0,j=B.getAttributes();for(let z in j)if(j[z].location>=0){let ce=V[z];ce===void 0&&(z==="instanceMatrix"&&L.instanceMatrix&&(ce=L.instanceMatrix),z==="instanceColor"&&L.instanceColor&&(ce=L.instanceColor));let me={};me.attribute=ce,ce&&ce.data&&(me.data=ce.data),G[z]=me,W++}r.attributes=G,r.attributesNum=W,r.index=O}function v(){let L=r.newAttributes;for(let H=0,B=L.length;H<B;H++)L[H]=0}function m(L){x(L,0)}function x(L,H){let B=r.newAttributes,O=r.enabledAttributes,G=r.attributeDivisors;B[L]=1,O[L]===0&&(i.enableVertexAttribArray(L),O[L]=1),G[L]!==H&&(i.vertexAttribDivisor(L,H),G[L]=H)}function y(){let L=r.newAttributes,H=r.enabledAttributes;for(let B=0,O=H.length;B<O;B++)H[B]!==L[B]&&(i.disableVertexAttribArray(B),H[B]=0)}function b(L,H,B,O,G,V,W){W===!0?i.vertexAttribIPointer(L,H,B,G,V):i.vertexAttribPointer(L,H,B,O,G,V)}function S(L,H,B,O){v();let G=O.attributes,V=B.getAttributes(),W=H.defaultAttributeValues;for(let j in V){let z=V[j];if(z.location>=0){let q=G[j];if(q===void 0&&(j==="instanceMatrix"&&L.instanceMatrix&&(q=L.instanceMatrix),j==="instanceColor"&&L.instanceColor&&(q=L.instanceColor)),q!==void 0){let ce=q.normalized,me=q.itemSize,Pe=e.get(q);if(Pe===void 0)continue;let ee=Pe.buffer,ne=Pe.type,le=Pe.bytesPerElement,Ie=ne===i.INT||ne===i.UNSIGNED_INT||q.gpuType===bl;if(q.isInterleavedBufferAttribute){let xe=q.data,re=xe.isInterleavedBuffer===!0?xe.stride:xe.itemSize,et=q.offset;if(xe.isInstancedInterleavedBuffer||xe.isInstancedBufferAttribute){for(let Te=0;Te<z.locationSize;Te++)x(z.location+Te,xe.meshPerAttribute);L.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=xe.meshPerAttribute*xe.count)}else for(let Te=0;Te<z.locationSize;Te++)m(z.location+Te);i.bindBuffer(i.ARRAY_BUFFER,ee);for(let Te=0;Te<z.locationSize;Te++)b(z.location+Te,me/z.locationSize,ne,ce,re*le,(et+me/z.locationSize*Te)*le,Ie)}else{if(q.isInstancedBufferAttribute){for(let xe=0;xe<z.locationSize;xe++)x(z.location+xe,q.meshPerAttribute);L.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let xe=0;xe<z.locationSize;xe++)m(z.location+xe);i.bindBuffer(i.ARRAY_BUFFER,ee);for(let xe=0;xe<z.locationSize;xe++)b(z.location+xe,me/z.locationSize,ne,ce,me*le,me/z.locationSize*xe*le,Ie)}}else if(W!==void 0){let ce=W[j];if(ce!==void 0)switch(ce.length){case 2:i.vertexAttrib2fv(z.location,ce);break;case 3:i.vertexAttrib3fv(z.location,ce);break;case 4:i.vertexAttrib4fv(z.location,ce);break;default:i.vertexAttrib1fv(z.location,ce)}}}}y()}function T(){I();for(let L in n){let H=n[L];for(let B in H){let O=H[B];for(let G in O){let V=O[G];for(let W in V)u(V[W].object),delete V[W];delete O[G]}}delete n[L]}}function E(L){if(n[L.id]===void 0)return;let H=n[L.id];for(let B in H){let O=H[B];for(let G in O){let V=O[G];for(let W in V)u(V[W].object),delete V[W];delete O[G]}}delete n[L.id]}function d(L){for(let H in n){let B=n[H];for(let O in B){let G=B[O];if(G[L.id]===void 0)continue;let V=G[L.id];for(let W in V)u(V[W].object),delete V[W];delete G[L.id]}}}function _(L){for(let H in n){let B=n[H],O=L.isInstancedMesh===!0?L.id:0,G=B[O];if(G!==void 0){for(let V in G){let W=G[V];for(let j in W)u(W[j].object),delete W[j];delete G[V]}delete B[O],Object.keys(B).length===0&&delete n[H]}}}function I(){P(),a=!0,r!==s&&(r=s,c(r.object))}function P(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:I,resetDefaultState:P,dispose:T,releaseStatesOfGeometry:E,releaseStatesOfObject:_,releaseStatesOfProgram:d,initAttributes:v,enableAttribute:m,disableUnusedAttributes:y}}function Lv(i,e,t){let n;function s(o){n=o}function r(o,c){i.drawArrays(n,o,c),t.update(c,n,1)}function a(o,c,u){u!==0&&(i.drawArraysInstanced(n,o,c,u),t.update(c,n,u))}function l(o,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,o,0,c,0,u);let h=0;for(let p=0;p<u;p++)h+=c[p];t.update(h,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=l}function Bv(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let d=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(d.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(d){return!(d!==In&&n.convert(d)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(d){let _=d===zt&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(d!==gn&&d!==sn&&!_&&n.convert(d)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function o(d){if(d==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";d="mediump"}return d==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=o(c);u!==c&&(ze("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&ze("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&ze("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),x=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),E=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:o,textureFormatReadable:a,textureTypeReadable:l,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:x,maxVertexUniforms:y,maxVaryings:b,maxFragmentUniforms:S,maxSamples:T,samples:E}}function Nv(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Fn,l=new Ke,o={value:null,needsUpdate:!1};this.uniform=o,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){let p=f.length!==0||h||n!==0||s;return s=h,n=f.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,h){t=u(f,h,0)},this.setState=function(f,h,p){let g=f.clippingPlanes,v=f.clipIntersection,m=f.clipShadows,x=i.get(f);if(!s||g===null||g.length===0||r&&!m)r?u(null):c();else{let y=r?0:n,b=y*4,S=x.clippingState||null;o.value=S,S=u(g,h,b,p);for(let T=0;T!==b;++T)S[T]=t[T];x.clippingState=S,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function c(){o.value!==t&&(o.value=t,o.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(f,h,p,g){let v=f!==null?f.length:0,m=null;if(v!==0){if(m=o.value,g!==!0||m===null){let x=p+v*4,y=h.matrixWorldInverse;l.getNormalMatrix(y),(m===null||m.length<x)&&(m=new Float32Array(x));for(let b=0,S=p;b!==v;++b,S+=4)a.copy(f[b]).applyMatrix4(y,l),a.normal.toArray(m,S),m[S+3]=a.constant}o.value=m,o.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}var fp=256,Fv=3,Uv=20,Dp=256,Lp=16,Ov=3,Hv=new N,zv=new Ue,fc=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new uc(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:l=Hv}=r,o=this._renderer;this._setSize(a);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let f=o.autoClear,h=o.autoClearColor,p=o.autoClearDepth,g=o.autoClearStencil,v=e.background;o.autoClear=!0,o.autoClearColor=!0,o.autoClearDepth=!0,o.autoClearStencil=!0,v===null&&(e.background=o.getClearColor(zv));let m=new Ir(n,s,u);return m.position.copy(l),m.update(o,e),o.autoClear=f,o.autoClearColor=h,o.autoClearDepth=p,o.autoClearStencil=g,e.background=v,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(fp,Va(e))}_fromTexture(e,t){e.mapping===Ji||e.mapping===us?this._setSize(e.image.length===0?fp:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=hc(e,!1,!1),n=Math.log2(e)-Fv;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=hc(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=kv(),this._integrationMaterial=Gv());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Lp);for(let a=0;a<=n;a++){let l=i.lodToRoughness(a,n);if(a>n-Ov)r.roughness.value=l,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let o=l>0?Math.log2(t)+.5*Math.log2(6/(Dp*Math.pow(l,4)))+.5:0;s.roughness.value=l,s.lodBias.value=o,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Vv());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function kv(){return zr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Dp}u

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
	`)}function Gv(){return zr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Lp}},`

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
	`)}function Vv(){return zr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Uv}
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
	`)}function Wv(i){let e=new WeakMap,t=new WeakMap,n=null;function s(h,p=!1){return h==null?null:p?a(h):r(h)}function r(h){if(h&&h.isTexture){let p=h.mapping;if(p===hs||p===Ia)if(e.has(h)){let g=e.get(h).texture;return l(g,h.mapping)}else{let g=h.image;if(g&&g.height>0){let v=new Qa(g.height);return v.fromEquirectangularTexture(i,h),e.set(h,v),h.addEventListener("dispose",c),l(v.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let p=h.mapping,g=p===hs||p===Ia,v=p===Ji||p===us;if(g||v){let m=t.get(h),x=m!==void 0?m.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==x)return n===null&&(n=new fc(i)),m=g?n.fromEquirectangular(h,m):n.fromCubemap(h,m),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),m.texture;if(m!==void 0)return m.texture;{let y=h.image;return g&&y&&y.height>0||v&&y&&o(y)?(n===null&&(n=new fc(i)),m=g?n.fromEquirectangular(h):n.fromCubemap(h),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),h.addEventListener("dispose",u),m.texture):null}}}return h}function l(h,p){return p===hs?h.mapping=Ji:p===Ia&&(h.mapping=us),h}function o(h){let p=0,g=6;for(let v=0;v<g;v++)h[v]!==void 0&&p++;return p===g}function c(h){let p=h.target;p.removeEventListener("dispose",c);let g=e.get(p);g!==void 0&&(e.delete(p),g.dispose())}function u(h){let p=h.target;p.removeEventListener("dispose",u);let g=t.get(p);g!==void 0&&(t.delete(p),g.dispose())}function f(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function Xv(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&qn("WebGLRenderer: "+n+" extension not supported."),s}}}function Qv(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function l(g){o(g.target)}function o(g){g.index!==null&&e.remove(g.index);for(let m in g.attributes)e.remove(g.attributes[m]);g.removeEventListener("dispose",l),delete s[g.id],a.unregister(g);let v=r.get(g);v&&(e.remove(v),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function c(g,v){return s[v.id]!==void 0||(v.addEventListener("dispose",l),s[v.id]=new WeakRef(v),a.register(v,v.id,v),t.memory.geometries++),v}function u(g){let v=g.attributes;for(let m in v)e.update(v[m],i.ARRAY_BUFFER)}function f(g){let v=g.index,m=g.attributes.position,x=0;if(m===void 0)return;let y=v!==null?v.count:m.count-1,b=m.count>=65535?Sr:Mr,S=new b(Math.ceil(y/3)*6,1),T=S.array;if(v!==null){let d=v.array;x=v.version;for(let _=0,I=0;_<y;_+=3){let P=d[_+0],L=d[_+1],H=d[_+2];T[I++]=P,T[I++]=L,T[I++]=L,T[I++]=H,T[I++]=H,T[I++]=P}}else{x=m.version;for(let d=0,_=0;d<y;d+=3){let I=d+0,P=d+1,L=d+2;T[_++]=I,T[_++]=P,T[_++]=P,T[_++]=L,T[_++]=L,T[_++]=I}}S.version=x;let E=r.get(g);E&&e.remove(E),r.set(g,S)}function h(g){let v=r.get(g);if(v){let m=g.index;m!==null&&v.version<m.version&&f(g)}else f(g);return r.get(g)}function p(){for(let g in s){let v=s[g].deref();v!==void 0&&o(v)}}return{get:c,update:u,getWireframeAttribute:h,dispose:p}}function Yv(i,e,t){let n;function s(f){n=f}let r,a;function l(f){r=f.type,a=f.bytesPerElement}function o(f,h){i.drawElements(n,h,r,f*a),t.update(h,n,1)}function c(f,h,p){p!==0&&(i.drawElementsInstanced(n,h,r,f*a,p),t.update(h,n,p))}function u(f,h,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,f,0,p);let v=0;for(let m=0;m<p;m++)v+=h[m];t.update(v,n,1)}this.setMode=s,this.setIndex=l,this.render=o,this.renderInstances=c,this.renderMultiDraw=u}function qv(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,l){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=l*(r/3);break;case i.LINES:t.lines+=l*(r/2);break;case i.LINE_STRIP:t.lines+=l*(r-1);break;case i.LINE_LOOP:t.lines+=l*r;break;case i.POINTS:t.points+=l*r;break;default:We("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Kv(i,e,t){let n=new WeakMap,s=new $e;function r(a,l,o){let c=a.morphTargetInfluences,u=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,f=u!==void 0?u.length:0,h=n.get(l);if(h===void 0||h.count!==f){let I=function(){d.dispose(),n.delete(l),l.removeEventListener("dispose",I)};h!==void 0&&h.texture.dispose();let p=l.morphAttributes.position!==void 0,g=l.morphAttributes.normal!==void 0,v=l.morphAttributes.color!==void 0,m=l.morphAttributes.position||[],x=l.morphAttributes.normal||[],y=l.morphAttributes.color||[],b=0;p===!0&&(b=1),g===!0&&(b=2),v===!0&&(b=3);let S=l.attributes.position.count*b,T=1;S>e.maxTextureSize&&(T=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);let E=new Float32Array(S*T*4*f),d=new la(E,S,T,f);d.type=sn,d.needsUpdate=!0;let _=b*4;for(let P=0;P<f;P++){let L=m[P],H=x[P],B=y[P],O=S*T*4*P;for(let G=0;G<L.count;G++){let V=G*_;p===!0&&(s.fromBufferAttribute(L,G),E[O+V+0]=s.x,E[O+V+1]=s.y,E[O+V+2]=s.z,E[O+V+3]=0),g===!0&&(s.fromBufferAttribute(H,G),E[O+V+4]=s.x,E[O+V+5]=s.y,E[O+V+6]=s.z,E[O+V+7]=0),v===!0&&(s.fromBufferAttribute(B,G),E[O+V+8]=s.x,E[O+V+9]=s.y,E[O+V+10]=s.z,E[O+V+11]=B.itemSize===4?s.w:1)}}h={count:f,texture:d,size:new Ne(S,T)},n.set(l,h),l.addEventListener("dispose",I)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)o.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let p=0;for(let v=0;v<c.length;v++)p+=c[v];let g=l.morphTargetsRelative?1:1-p;o.getUniforms().setValue(i,"morphTargetBaseInfluence",g),o.getUniforms().setValue(i,"morphTargetInfluences",c)}o.getUniforms().setValue(i,"morphTargetsTexture",h.texture,t),o.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function Jv(i,e,t,n,s){let r=new WeakMap;function a(c){let u=s.render.frame,f=c.geometry,h=e.get(c,f);if(r.get(h)!==u&&(e.update(h),r.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),r.get(c)!==u&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==u&&(p.update(),r.set(p,u))}return h}function l(){r=new WeakMap}function o(c){let u=c.target;u.removeEventListener("dispose",o),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:l}}var Zv={[Gu]:"LINEAR_TONE_MAPPING",[Vu]:"REINHARD_TONE_MAPPING",[Wu]:"CINEON_TONE_MAPPING",[Pa]:"ACES_FILMIC_TONE_MAPPING",[Qu]:"AGX_TONE_MAPPING",[Yu]:"NEUTRAL_TONE_MAPPING",[Xu]:"CUSTOM_TONE_MAPPING"};function jv(i,e,t,n,s,r){let a=new Wt(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,o=null,c=null,u=new At;u.setAttribute("position",new dt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new dt([0,2,0,0,2,0],2));let f=new hl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new Bt(u,f),p=new Yi(-1,1,1,-1,0,1),g=null,v=null,m=!1,x,y=null,b=[],S=!1,T=performance.now();this.setSize=function(E,d){a.setSize(E,d),l!==null&&l.setSize(E,d),o!==null&&o.setSize(E,d);for(let _=0;_<b.length;_++){let I=b[_];I.setSize&&I.setSize(E,d)}},this.setEffects=function(E){b=E,S=b.length>0&&b[0].isRenderPass===!0;let d=a.width,_=a.height;b.length>0&&l===null&&(l=new Wt(d,_,{type:zt,depthBuffer:!1,stencilBuffer:!1}),o=new Wt(d,_,{type:zt,depthBuffer:!1,stencilBuffer:!1}));let I=s===!0&&b.some(P=>P.needsDepthTexture===!0);I!==(a.depthTexture!==null)&&(I===!0&&c===null&&(c=new li(d,_),r===!0&&(c.format=Ei,c.type=ks)),a.dispose(),a.depthTexture=I?c:null,a.resolveDepthBuffer=I,a.storeMultisampledDepthBuffer=I);for(let P=0;P<b.length;P++){let L=b[P];L.setSize&&L.setSize(d,_),I&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(c)}},this.begin=function(E,d){if(m||E.toneMapping===bi&&b.length===0)return!1;if(y=d,d!==null){let _=d.width,I=d.height;(a.width!==_||a.height!==I)&&this.setSize(_,I)}return S===!1&&E.setRenderTarget(a),x=E.toneMapping,E.toneMapping=bi,!0},this.hasRenderPass=function(){return S},this.end=function(E){E.toneMapping=x,m=!0;let d=performance.now(),_=(d-T)/1e3;T=d;let I=a,P=l;for(let L=0;L<b.length;L++){let H=b[L];H.enabled!==!1&&(H.render(E,P,I,_),H.needsSwap!==!1&&(I=P,P=P===l?o:l))}if(g!==E.outputColorSpace||v!==E.toneMapping){g=E.outputColorSpace,v=E.toneMapping,f.defines={},at.getTransfer(g)===yt&&(f.defines.SRGB_TRANSFER="");let L=Zv[v];L&&(f.defines[L]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=I.texture,E.setRenderTarget(y),E.render(h,p),y=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),l!==null&&l.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),u.dispose(),f.dispose()}}var Bp=new en,Np=new li(1,1),Fp=new ga(1),Up=new la,Op=new al,Hp=new ma,dp=[],pp=[],mp=new Float32Array(16),gp=new Float32Array(9),xp=new Float32Array(4);function kr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=dp[s];if(r===void 0&&(r=new Float32Array(s),dp[s]=r),e!==0){n.toArray(r,0);for(let a=1,l=0;a!==e;++a)l+=t,i[a].toArray(r,l)}return r}function qt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Kt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function pc(i,e){let t=pp[e];t===void 0&&(t=new Int32Array(e),pp[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function $v(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function eA(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(qt(t,e))return;i.uniform2fv(this.addr,e),Kt(t,e)}}function tA(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(qt(t,e))return;i.uniform3fv(this.addr,e),Kt(t,e)}}function nA(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(qt(t,e))return;i.uniform4fv(this.addr,e),Kt(t,e)}}function iA(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(qt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Kt(t,e)}else{if(qt(t,n))return;xp.set(n),i.uniformMatrix2fv(this.addr,!1,xp),Kt(t,n)}}function sA(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(qt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Kt(t,e)}else{if(qt(t,n))return;gp.set(n),i.uniformMatrix3fv(this.addr,!1,gp),Kt(t,n)}}function rA(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(qt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Kt(t,e)}else{if(qt(t,n))return;mp.set(n),i.uniformMatrix4fv(this.addr,!1,mp),Kt(t,n)}}function aA(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function oA(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(qt(t,e))return;i.uniform2iv(this.addr,e),Kt(t,e)}}function lA(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(qt(t,e))return;i.uniform3iv(this.addr,e),Kt(t,e)}}function cA(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(qt(t,e))return;i.uniform4iv(this.addr,e),Kt(t,e)}}function uA(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function hA(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(qt(t,e))return;i.uniform2uiv(this.addr,e),Kt(t,e)}}function fA(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(qt(t,e))return;i.uniform3uiv(this.addr,e),Kt(t,e)}}function dA(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(qt(t,e))return;i.uniform4uiv(this.addr,e),Kt(t,e)}}function mc(i){return i.version===0&&(i.compareFunction=nh,i.needsUpdate=!0),i}function pA(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=mc(Np):r=Bp,t.setTexture2D(e||r,s)}function mA(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Op,s)}function gA(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=mc(Fp):r=Hp,t.setTextureCube(e||r,s)}function xA(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Up,s)}function vA(i){switch(i){case 5126:return $v;case 35664:return eA;case 35665:return tA;case 35666:return nA;case 35674:return iA;case 35675:return sA;case 35676:return rA;case 5124:case 35670:return aA;case 35667:case 35671:return oA;case 35668:case 35672:return lA;case 35669:case 35673:return cA;case 5125:return uA;case 36294:return hA;case 36295:return fA;case 36296:return dA;case 35678:case 36198:case 36298:case 36306:case 35682:return pA;case 35679:case 36299:case 36307:return mA;case 35680:case 36300:case 36308:case 36293:return gA;case 36289:case 36303:case 36311:case 36292:return xA}}function AA(i,e){i.uniform1fv(this.addr,e)}function _A(i,e){let t=kr(e,this.size,2);i.uniform2fv(this.addr,t)}function yA(i,e){let t=kr(e,this.size,3);i.uniform3fv(this.addr,t)}function MA(i,e){let t=kr(e,this.size,4);i.uniform4fv(this.addr,t)}function SA(i,e){let t=kr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function wA(i,e){let t=kr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function bA(i,e){let t=kr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function EA(i,e){i.uniform1iv(this.addr,e)}function TA(i,e){i.uniform2iv(this.addr,e)}function RA(i,e){i.uniform3iv(this.addr,e)}function CA(i,e){i.uniform4iv(this.addr,e)}function PA(i,e){i.uniform1uiv(this.addr,e)}function IA(i,e){i.uniform2uiv(this.addr,e)}function DA(i,e){i.uniform3uiv(this.addr,e)}function LA(i,e){i.uniform4uiv(this.addr,e)}function BA(i,e,t){let n=this.cache,s=e.length,r=pc(t,s);qt(n,r)||(i.uniform1iv(this.addr,r),Kt(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=mc(Np):a=Bp;for(let l=0;l!==s;++l)t.setTexture2D(e[l]||a,r[l])}function NA(i,e,t){let n=this.cache,s=e.length,r=pc(t,s);qt(n,r)||(i.uniform1iv(this.addr,r),Kt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Op,r[a])}function FA(i,e,t){let n=this.cache,s=e.length,r=pc(t,s);qt(n,r)||(i.uniform1iv(this.addr,r),Kt(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=mc(Fp):a=Hp;for(let l=0;l!==s;++l)t.setTextureCube(e[l]||a,r[l])}function UA(i,e,t){let n=this.cache,s=e.length,r=pc(t,s);qt(n,r)||(i.uniform1iv(this.addr,r),Kt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Up,r[a])}function OA(i){switch(i){case 5126:return AA;case 35664:return _A;case 35665:return yA;case 35666:return MA;case 35674:return SA;case 35675:return wA;case 35676:return bA;case 5124:case 35670:return EA;case 35667:case 35671:return TA;case 35668:case 35672:return RA;case 35669:case 35673:return CA;case 5125:return PA;case 36294:return IA;case 36295:return DA;case 36296:return LA;case 35678:case 36198:case 36298:case 36306:case 35682:return BA;case 35679:case 36299:case 36307:return NA;case 35680:case 36300:case 36308:case 36293:return FA;case 36289:case 36303:case 36311:case 36292:return UA}}var mh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=vA(t.type)}},gh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=OA(t.type)}},xh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let l=s[r];l.setValue(e,t[l.id],n)}}},fh=/(\w+)(\])?(\[|\.)?/g;function vp(i,e){i.seq.push(e),i.map[e.id]=e}function HA(i,e,t){let n=i.name,s=n.length;for(fh.lastIndex=0;;){let r=fh.exec(n),a=fh.lastIndex,l=r[1],o=r[2]==="]",c=r[3];if(o&&(l=l|0),c===void 0||c==="["&&a+2===s){vp(t,c===void 0?new mh(l,i,e):new gh(l,i,e));break}else{let f=t.map[l];f===void 0&&(f=new xh(l),vp(t,f)),t=f}}}var Hr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let l=e.getActiveUniform(t,a),o=e.getUniformLocation(t,l.name);HA(l,o,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let l=t[r],o=n[l.id];o.needsUpdate!==!1&&l.setValue(e,o.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Ap(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var zA=37297,kA=0;function GA(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let l=a+1;n.push(`${l===e?">":" "} ${l}: ${t[a]}`)}return n.join(`
`)}var _p=new Ke;function VA(i){at._getMatrix(_p,at.workingColorSpace,i);let e=`mat3( ${_p.elements.map(t=>t.toFixed(4))} )`;switch(at.getTransfer(i)){case aa:return[e,"LinearTransferOETF"];case yt:return[e,"sRGBTransferOETF"];default:return ze("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function yp(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let l=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+GA(i.getShaderSource(e),l)}else return r}function WA(i,e){let t=VA(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var XA={[Gu]:"Linear",[Vu]:"Reinhard",[Wu]:"Cineon",[Pa]:"ACESFilmic",[Qu]:"AgX",[Yu]:"Neutral",[Xu]:"Custom"};function QA(i,e){let t=XA[e];return t===void 0?(ze("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var cc=new N;function YA(){at.getLuminanceCoefficients(cc);let i=cc.x.toFixed(4),e=cc.y.toFixed(4),t=cc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function qA(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Xa).join(`
`)}function KA(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function JA(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,l=1;r.type===i.FLOAT_MAT2&&(l=2),r.type===i.FLOAT_MAT3&&(l=3),r.type===i.FLOAT_MAT4&&(l=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:l}}return t}function Xa(i){return i!==""}function Mp(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Sp(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var ZA=/^[ \t]*#include +<([\w\d./]+)>/gm;function vh(i){return i.replace(ZA,jA)}function jA(i,e){let t=tt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return vh(t)}var $A=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function wp(i){return i.replace($A,e_)}function e_(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function bp(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var t_={[Us]:"SHADOWMAP_TYPE_PCF",[Dr]:"SHADOWMAP_TYPE_VSM"};function n_(i){return t_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var i_={[us]:"ENVMAP_MODE_REFRACTION"};function s_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":i_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var r_={[Sl]:"ENVMAP_BLENDING_MULTIPLY",[Vd]:"ENVMAP_BLENDING_MIX",[Wd]:"ENVMAP_BLENDING_ADD"};function a_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":r_[i.combine]||"ENVMAP_BLENDING_NONE"}function o_(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,l=t.fragmentShader,o=n_(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=s_(t),f=a_(t),h=qA(t),p=KA(r),g=s.createProgram(),v,m,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Xa).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Xa).join(`
`),m.length>0&&(m+=`
`)):(v=[bp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+o:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Xa).join(`
`),m=[bp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+o:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==bi?"#define TONE_MAPPING":"",t.toneMapping!==bi?tt.tonemapping_pars_fragment:"",t.toneMapping!==bi?QA("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",tt.colorspace_pars_fragment,WA("linearToOutputTexel",t.outputColorSpace),YA(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Xa).join(`
`)),a=vh(a),a=Mp(a,t),a=Sp(a,t),l=vh(l),l=Mp(l,t),l=Sp(l,t),a=wp(a),l=wp(l),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,v=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",t.glslVersion===sh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===sh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=x+v+a,b=x+m+l,S=Ap(s,s.VERTEX_SHADER,y),T=Ap(s,s.FRAGMENT_SHADER,b);s.attachShader(g,S),s.attachShader(g,T),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function E(P){if(i.debug.checkShaderErrors){let L=s.getProgramInfoLog(g)||"",H=s.getShaderInfoLog(S)||"",B=s.getShaderInfoLog(T)||"",O=L.trim(),G=H.trim(),V=B.trim(),W=!0,j=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(W=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,S,T);else{let z=yp(s,S,"vertex"),q=yp(s,T,"fragment");We("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+O+`
`+z+`
`+q)}else O!==""?ze("WebGLProgram: Program Info Log:",O):(G===""||V==="")&&(j=!1);j&&(P.diagnostics={runnable:W,programLog:O,vertexShader:{log:G,prefix:v},fragmentShader:{log:V,prefix:m}})}s.deleteShader(S),s.deleteShader(T),d=new Hr(s,g),_=JA(s,g)}let d;this.getUniforms=function(){return d===void 0&&E(this),d};let _;this.getAttributes=function(){return _===void 0&&E(this),_};let I=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(g,zA)),I},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=kA++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=S,this.fragmentShader=T,this}var l_=0,Ah=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new _h(e),t.set(e,n)),n}},_h=class{constructor(e){this.id=l_++,this.code=e,this.usedTimes=0}};function c_(i){return i===fs||i===Ha||i===za}function u_(i,e,t,n,s,r){let a=new ca,l=new Ah,o=new Set,c=[],u=new Map,f=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(d){return o.add(d),d===0?"uv":`uv${d}`}function g(d,_,I,P,L,H){let B=P.fog,O=L.geometry,G=d.isMeshStandardMaterial||d.isMeshLambertMaterial||d.isMeshPhongMaterial?P.environment:null,V=d.isMeshStandardMaterial||d.isMeshLambertMaterial&&!d.envMap||d.isMeshPhongMaterial&&!d.envMap,W=e.get(d.envMap||G,V),j=h[d.type],z=n.precision;d.precision!==null&&(z=n.getMaxPrecision(d.precision),z!==d.precision&&ze("WebGLProgram.getParameters:",d.precision,"not supported, using",z,"instead."));let q=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,ce=q!==void 0?q.length:0,me=0;O.morphAttributes.position!==void 0&&(me=1),O.morphAttributes.normal!==void 0&&(me=2),O.morphAttributes.color!==void 0&&(me=3);let Pe,ee,ne,le;if(j){let be=Ci[j];Pe=be.vertexShader,ee=be.fragmentShader}else{Pe=d.vertexShader,ee=d.fragmentShader;let be=l.getVertexShaderStage(d),rt=l.getFragmentShaderStage(d);l.update(d,be,rt),ne=be.id,le=rt.id}let Ie=i.getRenderTarget(),xe=i.state.buffers.depth.getReversed(),re=L.isInstancedMesh===!0,et=L.isBatchedMesh===!0,Te=!!d.map,Ve=!!d.matcap,ht=!!W,Xe=ht&&W.isPMREMTexture===!0,gt=!!d.aoMap,je=!!d.lightMap,Pt=!!d.bumpMap&&d.wireframe===!1,pt=!!d.normalMap,ln=!!d.displacementMap,Ft=!!d.emissiveMap,Ot=!!d.metalnessMap,Xt=!!d.roughnessMap,k=d.anisotropy>0,R=d.clearcoat>0,K=d.diffuseRoughness>0,oe=d.dispersion>0,Ae=d.retroreflectivity>0,Z=d.iridescence>0,Oe=d.sheen>0,ge=d.transmission>0,X=k&&!!d.anisotropyMap,C=R&&!!d.clearcoatMap,M=R&&!!d.clearcoatNormalMap,U=R&&!!d.clearcoatRoughnessMap,ae=K&&!!d.diffuseRoughnessMap,$=Z&&!!d.iridescenceMap,pe=Z&&!!d.iridescenceThicknessMap,de=Oe&&!!d.sheenColorMap,te=Oe&&!!d.sheenRoughnessMap,ie=!!d.specularMap,_e=!!d.specularColorMap,De=!!d.specularIntensityMap,D=ge&&!!d.transmissionMap,se=ge&&!!d.thicknessMap,he=!!d.gradientMap,ve=!!d.alphaMap,Se=d.alphaTest>0,we=!!d.alphaHash,Qe=!!d.extensions,fe=bi;d.toneMapped&&(Ie===null||Ie.isXRRenderTarget===!0)&&(fe=i.toneMapping);let nt=Xe?W.isCompressedCubeTexture?W.image[0].mipmaps:W.mipmaps:null,He={shaderID:j,shaderType:d.type,shaderName:d.name,vertexShader:Pe,fragmentShader:ee,defines:d.defines,customVertexShaderID:ne,customFragmentShaderID:le,isRawShaderMaterial:d.isRawShaderMaterial===!0,glslVersion:d.glslVersion,precision:z,batching:et,batchingColor:et&&L._colorsTexture!==null,instancing:re,instancingColor:re&&L.instanceColor!==null,instancingMorph:re&&L.morphTexture!==null,outputColorSpace:Ie===null?i.outputColorSpace:Ie.isXRRenderTarget===!0?Ie.texture.colorSpace:at.workingColorSpace,alphaToCoverage:!!d.alphaToCoverage,map:Te,matcap:Ve,envMap:ht,envMapMode:ht&&W.mapping,envMapPMREM:Xe,envMapMaxLod:Xe?nt.length-1:null,envMapSize:Xe?nt[0].width:null,aoMap:gt,lightMap:je,bumpMap:Pt,normalMap:pt,displacementMap:ln,emissiveMap:Ft,normalMapObjectSpace:pt&&d.normalMapType===qd,normalMapTangentSpace:pt&&d.normalMapType===Ga,packedNormalMap:pt&&d.normalMapType===Ga&&c_(d.normalMap.format),metalnessMap:Ot,roughnessMap:Xt,anisotropy:k,anisotropyMap:X,clearcoat:R,clearcoatMap:C,clearcoatNormalMap:M,clearcoatRoughnessMap:U,diffuseRoughness:K,diffuseRoughnessMap:ae,dispersion:oe,retroreflection:Ae,iridescence:Z,iridescenceMap:$,iridescenceThicknessMap:pe,sheen:Oe,sheenColorMap:de,sheenRoughnessMap:te,specularMap:ie,specularColorMap:_e,specularIntensityMap:De,transmission:ge,transmissionMap:D,thicknessMap:se,gradientMap:he,opaque:d.transparent===!1&&d.blending===Lr&&d.alphaToCoverage===!1,alphaMap:ve,alphaTest:Se,alphaHash:we,combine:d.combine,mapUv:Te&&p(d.map.channel),aoMapUv:gt&&p(d.aoMap.channel),lightMapUv:je&&p(d.lightMap.channel),bumpMapUv:Pt&&p(d.bumpMap.channel),normalMapUv:pt&&p(d.normalMap.channel),displacementMapUv:ln&&p(d.displacementMap.channel),emissiveMapUv:Ft&&p(d.emissiveMap.channel),metalnessMapUv:Ot&&p(d.metalnessMap.channel),roughnessMapUv:Xt&&p(d.roughnessMap.channel),anisotropyMapUv:X&&p(d.anisotropyMap.channel),clearcoatMapUv:C&&p(d.clearcoatMap.channel),clearcoatNormalMapUv:M&&p(d.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:U&&p(d.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ae&&p(d.diffuseRoughnessMap.channel),iridescenceMapUv:$&&p(d.iridescenceMap.channel),iridescenceThicknessMapUv:pe&&p(d.iridescenceThicknessMap.channel),sheenColorMapUv:de&&p(d.sheenColorMap.channel),sheenRoughnessMapUv:te&&p(d.sheenRoughnessMap.channel),specularMapUv:ie&&p(d.specularMap.channel),specularColorMapUv:_e&&p(d.specularColorMap.channel),specularIntensityMapUv:De&&p(d.specularIntensityMap.channel),transmissionMapUv:D&&p(d.transmissionMap.channel),thicknessMapUv:se&&p(d.thicknessMap.channel),alphaMapUv:ve&&p(d.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(pt||k),vertexNormals:!!O.attributes.normal,vertexColors:d.vertexColors,vertexAlphas:d.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!O.attributes.uv&&(Te||ve),fog:!!B,useFog:d.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:d.wireframe===!1&&(d.flatShading===!0||O.attributes.normal===void 0&&pt===!1&&(d.isMeshLambertMaterial||d.isMeshPhongMaterial||d.isMeshStandardMaterial||d.isMeshPhysicalMaterial)),sizeAttenuation:d.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:xe,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:O.attributes.position!==void 0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:ce,morphTextureStride:me,numSunLights:_.sun.length,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numSunLightShadows:_.sunShadowMap.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbeGrids:H.filter(be=>be.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:d.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:fe,decodeVideoTexture:Te&&d.map.isVideoTexture===!0&&at.getTransfer(d.map.colorSpace)===yt,decodeVideoTextureEmissive:Ft&&d.emissiveMap.isVideoTexture===!0&&at.getTransfer(d.emissiveMap.colorSpace)===yt,premultipliedAlpha:d.premultipliedAlpha,doubleSided:d.side===Lt,flipSided:d.side===un,useDepthPacking:d.depthPacking>=0,depthPacking:d.depthPacking||0,index0AttributeName:d.index0AttributeName,extensionClipCullDistance:Qe&&d.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Qe&&d.extensions.multiDraw===!0||et)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:d.customProgramCacheKey()};return He.vertexUv1s=o.has(1),He.vertexUv2s=o.has(2),He.vertexUv3s=o.has(3),o.clear(),He}function v(d){let _=[];if(d.shaderID?_.push(d.shaderID):(_.push(d.customVertexShaderID),_.push(d.customFragmentShaderID)),d.defines!==void 0)for(let I in d.defines)_.push(I),_.push(d.defines[I]);return d.isRawShaderMaterial===!1&&(m(_,d),x(_,d)),_.push(d.customProgramCacheKey),_.join()}function m(d,_){d.push(_.precision),d.push(_.outputColorSpace),d.push(_.envMapMode),d.push(_.envMapPMREM),d.push(_.envMapMaxLod),d.push(_.envMapSize),d.push(_.mapUv),d.push(_.alphaMapUv),d.push(_.lightMapUv),d.push(_.aoMapUv),d.push(_.bumpMapUv),d.push(_.normalMapUv),d.push(_.displacementMapUv),d.push(_.emissiveMapUv),d.push(_.metalnessMapUv),d.push(_.roughnessMapUv),d.push(_.anisotropyMapUv),d.push(_.clearcoatMapUv),d.push(_.clearcoatNormalMapUv),d.push(_.clearcoatRoughnessMapUv),d.push(_.diffuseRoughnessMapUv),d.push(_.iridescenceMapUv),d.push(_.iridescenceThicknessMapUv),d.push(_.sheenColorMapUv),d.push(_.sheenRoughnessMapUv),d.push(_.specularMapUv),d.push(_.specularColorMapUv),d.push(_.specularIntensityMapUv),d.push(_.transmissionMapUv),d.push(_.thicknessMapUv),d.push(_.combine),d.push(_.fogExp2),d.push(_.sizeAttenuation),d.push(_.morphTargetsCount),d.push(_.numSunLights),d.push(_.numDirLights),d.push(_.numPointLights),d.push(_.numSpotLights),d.push(_.numSpotLightMaps),d.push(_.numHemiLights),d.push(_.numRectAreaLights),d.push(_.numSunLightShadows),d.push(_.numDirLightShadows),d.push(_.numPointLightShadows),d.push(_.numSpotLightShadows),d.push(_.numSpotLightShadowsWithMaps),d.push(_.numLightProbeGrids),d.push(_.shadowMapType),d.push(_.toneMapping),d.push(_.numClippingPlanes),d.push(_.numClipIntersection),d.push(_.depthPacking)}function x(d,_){a.disableAll(),_.instancing&&a.enable(0),_.instancingColor&&a.enable(1),_.instancingMorph&&a.enable(2),_.matcap&&a.enable(3),_.envMap&&a.enable(4),_.normalMapObjectSpace&&a.enable(5),_.normalMapTangentSpace&&a.enable(6),_.clearcoat&&a.enable(7),_.iridescence&&a.enable(8),_.alphaTest&&a.enable(9),_.vertexColors&&a.enable(10),_.vertexAlphas&&a.enable(11),_.vertexUv1s&&a.enable(12),_.vertexUv2s&&a.enable(13),_.vertexUv3s&&a.enable(14),_.vertexTangents&&a.enable(15),_.anisotropy&&a.enable(16),_.alphaHash&&a.enable(17),_.batching&&a.enable(18),_.dispersion&&a.enable(19),_.retroreflection&&a.enable(24),_.diffuseRoughness&&a.enable(25),_.batchingColor&&a.enable(20),_.gradientMap&&a.enable(21),_.packedNormalMap&&a.enable(22),_.vertexNormals&&a.enable(23),d.push(a.mask),a.disableAll(),_.fog&&a.enable(0),_.useFog&&a.enable(1),_.flatShading&&a.enable(2),_.logarithmicDepthBuffer&&a.enable(3),_.reversedDepthBuffer&&a.enable(4),_.skinning&&a.enable(5),_.morphTargets&&a.enable(6),_.morphNormals&&a.enable(7),_.morphColors&&a.enable(8),_.premultipliedAlpha&&a.enable(9),_.shadowMapEnabled&&a.enable(10),_.doubleSided&&a.enable(11),_.flipSided&&a.enable(12),_.useDepthPacking&&a.enable(13),_.dithering&&a.enable(14),_.transmission&&a.enable(15),_.sheen&&a.enable(16),_.opaque&&a.enable(17),_.pointsUvs&&a.enable(18),_.decodeVideoTexture&&a.enable(19),_.decodeVideoTextureEmissive&&a.enable(20),_.alphaToCoverage&&a.enable(21),_.numLightProbeGrids>0&&a.enable(22),_.hasPositionAttribute&&a.enable(23),d.push(a.mask)}function y(d){let _=h[d.type],I;if(_){let P=Ci[_];I=ap.clone(P.uniforms)}else I=d.uniforms;return I}function b(d,_){let I=u.get(_);return I!==void 0?++I.usedTimes:(I=new o_(i,_,d,s),c.push(I),u.set(_,I)),I}function S(d){if(--d.usedTimes===0){let _=c.indexOf(d);c[_]=c[c.length-1],c.pop(),u.delete(d.cacheKey),d.destroy()}}function T(d){l.remove(d)}function E(){l.dispose()}return{getParameters:g,getProgramCacheKey:v,getUniforms:y,acquireProgram:b,releaseProgram:S,releaseShaderCache:T,programs:c,dispose:E}}function h_(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let l=i.get(a);return l===void 0&&(l={},i.set(a,l)),l}function n(a){i.delete(a)}function s(a,l,o){i.get(a)[l]=o}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function f_(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Ep(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Tp(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(h){let p=0;return h.isInstancedMesh&&(p+=2),h.isSkinnedMesh&&(p+=1),p}function l(h,p,g,v,m,x){let y=i[e];return y===void 0?(y={id:h.id,object:h,geometry:p,material:g,materialVariant:a(h),groupOrder:v,renderOrder:h.renderOrder,z:m,group:x},i[e]=y):(y.id=h.id,y.object=h,y.geometry=p,y.material=g,y.materialVariant=a(h),y.groupOrder=v,y.renderOrder=h.renderOrder,y.z=m,y.group=x),e++,y}function o(h,p,g,v,m,x,y){y.reversedDepth===!0&&(m=-m);let b=l(h,p,g,v,m,x);g.transmission>0?n.push(b):g.transparent===!0?s.push(b):t.push(b)}function c(h,p,g,v,m,x){let y=l(h,p,g,v,m,x);g.transmission>0?n.unshift(y):g.transparent===!0?s.unshift(y):t.unshift(y)}function u(h,p){t.length>1&&t.sort(h||f_),n.length>1&&n.sort(p||Ep),s.length>1&&s.sort(p||Ep)}function f(){for(let h=e,p=i.length;h<p;h++){let g=i[h];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:c,finish:f,sort:u}}function d_(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Tp,i.set(n,[a])):s>=r.length?(a=new Tp,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function p_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new N,color:new Ue};break;case"SpotLight":t={position:new N,direction:new N,color:new Ue,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new N,color:new Ue,distance:0,decay:0};break;case"HemisphereLight":t={direction:new N,skyColor:new Ue,groundColor:new Ue};break;case"RectAreaLight":t={color:new Ue,position:new N,halfWidth:new N,halfHeight:new N};break}return i[e.id]=t,t}}}function m_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ne};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ne};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ne,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var g_=0;function x_(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function v_(i){let e=new p_,t=m_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new N,r=new Ge,a=new Ge;function l(c){let u=0,f=0,h=0,p=0,g=0,v=0,m=0,x=0,y=0,b=0,S=0,T=0,E=0,d=0,_=0,I=0;c.sort(x_);for(let L=0,H=c.length;L<H;L++){let B=c[L],O=B.color,G=B.intensity,V=B.distance,W=null;if(B.shadow&&B.shadow.map&&(B.shadow.map.texture.format===fs?W=B.shadow.map.texture:W=B.shadow.map.depthTexture||B.shadow.map.texture),B.isAmbientLight)u+=O.r*G,f+=O.g*G,h+=O.b*G;else if(B.isSunLight){let j=e.get(B);if(j.color.copy(B.color).multiplyScalar(B.intensity),B.castShadow){let z=B.shadow,q=t.get(B);q.shadowIntensity=z.intensity,q.shadowBias=z.bias,q.shadowNormalBias=z.normalBias,q.shadowRadius=z.radius,q.shadowMapSize.copy(z.mapSize).multiply(z.getFrameExtents()),n.sunShadow[g]=q,n.sunShadowMap[g]=W;let ce=z.getViewportCount();for(let me=0;me<ce;me++)n.sunShadowMatrix[v+me]=z.getMatrix(me),n.sunShadowCascade[v+me]=z._cascadeData[me];v+=ce,g++}n.sun[p]=j,p++}else if(B.isDirectionalLight){let j=e.get(B);if(j.color.copy(B.color).multiplyScalar(B.intensity),B.castShadow){let z=B.shadow,q=t.get(B);q.shadowIntensity=z.intensity,q.shadowBias=z.bias,q.shadowNormalBias=z.normalBias,q.shadowRadius=z.radius,q.shadowMapSize=z.mapSize,n.directionalShadow[m]=q,n.directionalShadowMap[m]=W,n.directionalShadowMatrix[m]=B.shadow.matrix,T++}n.directional[m]=j,m++}else if(B.isSpotLight){let j=e.get(B);j.position.setFromMatrixPosition(B.matrixWorld),j.color.copy(O).multiplyScalar(G),j.distance=V,j.coneCos=Math.cos(B.angle),j.penumbraCos=Math.cos(B.angle*(1-B.penumbra)),j.decay=B.decay,n.spot[y]=j;let z=B.shadow;if(B.map&&(n.spotLightMap[_]=B.map,_++,z.updateMatrices(B),B.castShadow&&I++),n.spotLightMatrix[y]=z.matrix,B.castShadow){let q=t.get(B);q.shadowIntensity=z.intensity,q.shadowBias=z.bias,q.shadowNormalBias=z.normalBias,q.shadowRadius=z.radius,q.shadowMapSize=z.mapSize,n.spotShadow[y]=q,n.spotShadowMap[y]=W,d++}y++}else if(B.isRectAreaLight){let j=e.get(B);j.color.copy(O).multiplyScalar(G),j.halfWidth.set(B.width*.5,0,0),j.halfHeight.set(0,B.height*.5,0),n.rectArea[b]=j,b++}else if(B.isPointLight){let j=e.get(B);if(j.color.copy(B.color).multiplyScalar(B.intensity),j.distance=B.distance,j.decay=B.decay,B.castShadow){let z=B.shadow,q=t.get(B);q.shadowIntensity=z.intensity,q.shadowBias=z.bias,q.shadowNormalBias=z.normalBias,q.shadowRadius=z.radius,q.shadowMapSize=z.mapSize,q.shadowCameraNear=z.camera.near,q.shadowCameraFar=z.camera.far,n.pointShadow[x]=q,n.pointShadowMap[x]=W,n.pointShadowMatrix[x]=B.shadow.matrix,E++}n.point[x]=j,x++}else if(B.isHemisphereLight){let j=e.get(B);j.skyColor.copy(B.color).multiplyScalar(G),j.groundColor.copy(B.groundColor).multiplyScalar(G),n.hemi[S]=j,S++}}b>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ee.LTC_FLOAT_1,n.rectAreaLTC2=Ee.LTC_FLOAT_2):(n.rectAreaLTC1=Ee.LTC_HALF_1,n.rectAreaLTC2=Ee.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=h;let P=n.hash;(P.sunLength!==p||P.directionalLength!==m||P.pointLength!==x||P.spotLength!==y||P.rectAreaLength!==b||P.hemiLength!==S||P.numSunShadows!==g||P.numDirectionalShadows!==T||P.numPointShadows!==E||P.numSpotShadows!==d||P.numSpotMaps!==_)&&(n.sun.length=p,n.directional.length=m,n.spot.length=y,n.rectArea.length=b,n.point.length=x,n.hemi.length=S,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=E,n.pointShadowMap.length=E,n.pointShadowMatrix.length=E,n.spotShadow.length=d,n.spotShadowMap.length=d,n.spotLightMatrix.length=d+_-I,n.spotLightMap.length=_,n.numSpotLightShadowsWithMaps=I,P.sunLength=p,P.directionalLength=m,P.pointLength=x,P.spotLength=y,P.rectAreaLength=b,P.hemiLength=S,P.numSunShadows=g,P.numDirectionalShadows=T,P.numPointShadows=E,P.numSpotShadows=d,P.numSpotMaps=_,n.version=g_++)}function o(c,u){let f=0,h=0,p=0,g=0,v=0,m=0,x=u.matrixWorldInverse;for(let y=0,b=c.length;y<b;y++){let S=c[y];if(S.isSunLight){let T=n.sun[f];T.direction.setFromMatrixPosition(S.matrixWorld),T.direction.transformDirection(x),f++}else if(S.isDirectionalLight){let T=n.directional[h];T.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(x),h++}else if(S.isSpotLight){let T=n.spot[g];T.position.setFromMatrixPosition(S.matrixWorld),T.position.applyMatrix4(x),T.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(x),g++}else if(S.isRectAreaLight){let T=n.rectArea[v];T.position.setFromMatrixPosition(S.matrixWorld),T.position.applyMatrix4(x),a.identity(),r.copy(S.matrixWorld),r.premultiply(x),a.extractRotation(r),T.halfWidth.set(S.width*.5,0,0),T.halfHeight.set(0,S.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),v++}else if(S.isPointLight){let T=n.point[p];T.position.setFromMatrixPosition(S.matrixWorld),T.position.applyMatrix4(x),p++}else if(S.isHemisphereLight){let T=n.hemi[m];T.direction.setFromMatrixPosition(S.matrixWorld),T.direction.transformDirection(x),m++}}}return{setup:l,setupView:o,state:n}}function Rp(i){let e=new v_(i),t=[],n=[],s=[];function r(f){u.camera=f,t.length=0,n.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):t.push(f)}function l(f){n.push(f)}function o(){e.setup(t),s.sort((f,h)=>f.priority-h.priority||f.id-h.id)}function c(f){e.setupView(t,f)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:o,setupLightsView:c,pushLight:a,pushShadow:l}}function A_(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),l;return a===void 0?(l=new Rp(i),e.set(s,[l])):r>=a.length?(l=new Rp(i),a.push(l)):l=a[r],l}function n(){e=new WeakMap}return{get:t,dispose:n}}var __=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,y_=`uniform sampler2D shadow_pass;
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
}`,M_=[new N(1,0,0),new N(-1,0,0),new N(0,1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1)],S_=[new N(0,-1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1),new N(0,-1,0),new N(0,-1,0)],Cp=new Ge,Wa=new N,dh=new N;function w_(i,e,t){let n=new yi,s=new Ne,r=new Ne,a=new $e,l=new fl,o=new dl,c={},u=t.maxTextureSize,f={[wi]:un,[un]:wi,[Lt]:Lt},h=new Yt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ne},radius:{value:4}},vertexShader:__,fragmentShader:y_}),p=h.clone();p.defines.HORIZONTAL_PASS=1;let g=new At;g.setAttribute("position",new vt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Bt(g,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Us;let x=this.type;this.render=function(E,d,_){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;this.type===Ed&&(ze("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Us);let I=i.getRenderTarget(),P=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),H=i.state;H.setBlending(Os),H.buffers.depth.getReversed()===!0?H.buffers.color.setClear(0,0,0,0):H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);let B=x!==this.type;B&&d.traverse(function(O){O.material&&(Array.isArray(O.material)?O.material.forEach(G=>G.needsUpdate=!0):O.material.needsUpdate=!0)});for(let O=0,G=E.length;O<G;O++){let V=E[O],W=V.shadow;if(W===void 0){ze("WebGLShadowMap:",V,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);let j=W.getFrameExtents();s.multiply(j),r.copy(W.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/j.x),s.x=r.x*j.x,W.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/j.y),s.y=r.y*j.y,W.mapSize.y=r.y));let z=i.state.buffers.depth.getReversed();if(W.camera._reversedDepth=z,W.map===null||B===!0){if(W.map!==null&&(W.map.depthTexture!==null&&(W.map.depthTexture.dispose(),W.map.depthTexture=null),W.map.dispose()),this.type===Dr){if(V.isPointLight){ze("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}W.map=new Wt(s.x,s.y,{format:fs,type:zt,minFilter:_t,magFilter:_t,generateMipmaps:!1}),W.map.texture.name=V.name+".shadowMap",W.map.depthTexture=new li(s.x,s.y,sn),W.map.depthTexture.name=V.name+".shadowMapDepth",W.map.depthTexture.format=xi,W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=bt,W.map.depthTexture.magFilter=bt}else V.isPointLight?(W.map=new Qa(s.x),W.map.depthTexture=new ga(s.x,Gn)):(W.map=new Wt(s.x,s.y),W.map.depthTexture=new li(s.x,s.y,Gn)),W.map.depthTexture.name=V.name+".shadowMap",W.map.depthTexture.format=xi,this.type===Us?(W.map.depthTexture.compareFunction=z?th:eh,W.map.depthTexture.minFilter=_t,W.map.depthTexture.magFilter=_t):(W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=bt,W.map.depthTexture.magFilter=bt);W.camera.updateProjectionMatrix()}W.map.isWebGLCubeRenderTarget!==!0&&(W.map.width!==s.x||W.map.height!==s.y)&&W.map.setSize(s.x,s.y);let q=W.map.isWebGLCubeRenderTarget?6:W.getViewportCount();V.isPointLight!==!0&&W.updateMatrices(V,_);let ce=(W.camera.layers.mask&4294967294)!==0?W.camera.layers:_.layers;for(let me=0;me<q;me++){let Pe=W.getCamera(me);if(V.isPointLight){let ee=W.camera,ne=W.matrix,le=V.distance||ee.far;le!==ee.far&&(ee.far=le,ee.updateProjectionMatrix()),Wa.setFromMatrixPosition(V.matrixWorld),ee.position.copy(Wa),dh.copy(ee.position),dh.add(M_[me]),ee.up.copy(S_[me]),ee.lookAt(dh),ee.updateMatrixWorld(),ne.makeTranslation(-Wa.x,-Wa.y,-Wa.z),Cp.multiplyMatrices(ee.projectionMatrix,ee.matrixWorldInverse),W._frustum.setFromProjectionMatrix(Cp,ee.coordinateSystem,ee.reversedDepth)}if(W.map.isWebGLCubeRenderTarget)i.setRenderTarget(W.map,me),i.clear();else{me===0&&(i.setRenderTarget(W.map),i.clear());let ee=W.getViewport(me);a.set(r.x*ee.x,r.y*ee.y,r.x*ee.z,r.y*ee.w),H.viewport(a)}n=W.getFrustum(me),S(d,_,Pe,V,ce,this.type)}W.isPointLightShadow!==!0&&this.type===Dr&&y(W,_),W.needsUpdate=!1}x=this.type,m.needsUpdate=!1,i.setRenderTarget(I,P,L)};function y(E,d){let _=e.update(v);h.defines.VSM_SAMPLES!==E.blurSamples&&(h.defines.VSM_SAMPLES=E.blurSamples,p.defines.VSM_SAMPLES=E.blurSamples,h.needsUpdate=!0,p.needsUpdate=!0),E.mapPass===null?E.mapPass=new Wt(s.x,s.y,{format:fs,type:zt}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),h.uniforms.shadow_pass.value=E.map.depthTexture,h.uniforms.resolution.value.set(E.map.width,E.map.height),h.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(d,null,_,h,v,null),p.uniforms.shadow_pass.value=E.mapPass.texture,p.uniforms.resolution.value.set(E.map.width,E.map.height),p.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(d,null,_,p,v,null)}function b(E,d,_,I){let P=null,L=_.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(L!==void 0)P=L;else if(P=_.isPointLight===!0?o:l,i.localClippingEnabled&&d.clipShadows===!0&&Array.isArray(d.clippingPlanes)&&d.clippingPlanes.length!==0||d.displacementMap&&d.displacementScale!==0||d.alphaMap&&d.alphaTest>0||d.map&&d.alphaTest>0||d.alphaToCoverage===!0){let H=P.uuid,B=d.uuid,O=c[H];O===void 0&&(O={},c[H]=O);let G=O[B];G===void 0&&(G=P.clone(),O[B]=G,d.addEventListener("dispose",T)),P=G}if(P.visible=d.visible,P.wireframe=d.wireframe,I===Dr?P.side=d.shadowSide!==null?d.shadowSide:d.side:P.side=d.shadowSide!==null?d.shadowSide:f[d.side],P.alphaMap=d.alphaMap,P.alphaTest=d.alphaToCoverage===!0?.5:d.alphaTest,P.map=d.map,P.clipShadows=d.clipShadows,P.clippingPlanes=d.clippingPlanes,P.clipIntersection=d.clipIntersection,P.displacementMap=d.displacementMap,P.displacementScale=d.displacementScale,P.displacementBias=d.displacementBias,P.wireframeLinewidth=d.wireframeLinewidth,P.linewidth=d.linewidth,_.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let H=i.properties.get(P);H.light=_}return P}function S(E,d,_,I,P,L){if(E.visible===!1)return;if(E.layers.test(P)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&L===Dr)&&(!E.frustumCulled||E.intersectsFrustum(n))){E.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,E.matrixWorld);let O=e.update(E),G=E.material;if(Array.isArray(G)){let V=O.groups;for(let W=0,j=V.length;W<j;W++){let z=V[W],q=G[z.materialIndex];if(q&&q.visible){let ce=b(E,q,I,L);E.onBeforeShadow(i,E,d,_,O,ce,z),i.renderBufferDirect(_,null,O,ce,E,z),E.onAfterShadow(i,E,d,_,O,ce,z)}}}else if(G.visible){let V=b(E,G,I,L);E.onBeforeShadow(i,E,d,_,O,V,null),i.renderBufferDirect(_,null,O,V,E,null),E.onAfterShadow(i,E,d,_,O,V,null)}}let B=E.children;for(let O=0,G=B.length;O<G;O++)S(B[O],d,_,I,P,L)}function T(E){E.target.removeEventListener("dispose",T);for(let _ in c){let I=c[_],P=E.target.uuid;P in I&&(I[P].dispose(),delete I[P])}}}function b_(i,e){function t(){let D=!1,se=new $e,he=null,ve=new $e(0,0,0,0);return{setMask:function(Se){he!==Se&&!D&&(i.colorMask(Se,Se,Se,Se),he=Se)},setLocked:function(Se){D=Se},setClear:function(Se,we,Qe,fe,nt){nt===!0&&(Se*=fe,we*=fe,Qe*=fe),se.set(Se,we,Qe,fe),ve.equals(se)===!1&&(i.clearColor(Se,we,Qe,fe),ve.copy(se))},reset:function(){D=!1,he=null,ve.set(-1,0,0,0)}}}function n(){let D=!1,se=!1,he=null,ve=null,Se=null;return{setReversed:function(we){if(se!==we){let Qe=e.get("EXT_clip_control");we?Qe.clipControlEXT(Qe.LOWER_LEFT_EXT,Qe.ZERO_TO_ONE_EXT):Qe.clipControlEXT(Qe.LOWER_LEFT_EXT,Qe.NEGATIVE_ONE_TO_ONE_EXT),se=we;let fe=Se;Se=null,this.setClear(fe)}},getReversed:function(){return se},setTest:function(we){we?xe(i.DEPTH_TEST):re(i.DEPTH_TEST)},setMask:function(we){he!==we&&!D&&(i.depthMask(we),he=we)},setFunc:function(we){if(se&&(we=sp[we]),ve!==we){switch(we){case Zo:i.depthFunc(i.NEVER);break;case jo:i.depthFunc(i.ALWAYS);break;case $o:i.depthFunc(i.LESS);break;case mr:i.depthFunc(i.LEQUAL);break;case el:i.depthFunc(i.EQUAL);break;case tl:i.depthFunc(i.GEQUAL);break;case nl:i.depthFunc(i.GREATER);break;case il:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ve=we}},setLocked:function(we){D=we},setClear:function(we){Se!==we&&(Se=we,se&&(we=1-we),i.clearDepth(we))},reset:function(){D=!1,he=null,ve=null,Se=null,se=!1}}}function s(){let D=!1,se=null,he=null,ve=null,Se=null,we=null,Qe=null,fe=null,nt=null;return{setTest:function(He){D||(He?xe(i.STENCIL_TEST):re(i.STENCIL_TEST))},setMask:function(He){se!==He&&!D&&(i.stencilMask(He),se=He)},setFunc:function(He,be,rt){(he!==He||ve!==be||Se!==rt)&&(i.stencilFunc(He,be,rt),he=He,ve=be,Se=rt)},setOp:function(He,be,rt){(we!==He||Qe!==be||fe!==rt)&&(i.stencilOp(He,be,rt),we=He,Qe=be,fe=rt)},setLocked:function(He){D=He},setClear:function(He){nt!==He&&(i.clearStencil(He),nt=He)},reset:function(){D=!1,se=null,he=null,ve=null,Se=null,we=null,Qe=null,fe=null,nt=null}}}let r=new t,a=new n,l=new s,o={},c=new WeakMap,u={},f={},h={},p=new WeakMap,g=[],v=null,m=!1,x=null,y=null,b=null,S=null,T=null,E=null,d=null,_=new Ue(0,0,0),I=0,P=!1,L=null,H=null,B=null,O=null,G=null,V=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,j=0,z=i.getParameter(i.VERSION);z.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(z)[1]),W=j>=1):z.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),W=j>=2);let q=null,ce={},me=i.getParameter(i.SCISSOR_BOX),Pe=i.getParameter(i.VIEWPORT),ee=new $e().fromArray(me),ne=new $e().fromArray(Pe);function le(D,se,he,ve){let Se=new Uint8Array(4),we=i.createTexture();i.bindTexture(D,we),i.texParameteri(D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(D,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Qe=0;Qe<he;Qe++)D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY?i.texImage3D(se,0,i.RGBA,1,1,ve,0,i.RGBA,i.UNSIGNED_BYTE,Se):i.texImage2D(se+Qe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Se);return we}let Ie={};Ie[i.TEXTURE_2D]=le(i.TEXTURE_2D,i.TEXTURE_2D,1),Ie[i.TEXTURE_CUBE_MAP]=le(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ie[i.TEXTURE_2D_ARRAY]=le(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ie[i.TEXTURE_3D]=le(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),l.setClear(0),xe(i.DEPTH_TEST),a.setFunc(mr),pt(!1),ln(Hu),xe(i.CULL_FACE),je(Os);function xe(D){u[D]!==!0&&(i.enable(D),u[D]=!0)}function re(D){u[D]!==!1&&(i.disable(D),u[D]=!1)}function et(D,se){return D===i.FRAMEBUFFER?h[i.DRAW_FRAMEBUFFER]===se&&h[i.READ_FRAMEBUFFER]===se?!1:(i.bindFramebuffer(i.FRAMEBUFFER,se),h[i.DRAW_FRAMEBUFFER]=se,h[i.READ_FRAMEBUFFER]=se,!0):h[D]===se?!1:(i.bindFramebuffer(D,se),h[D]=se,!0)}function Te(D){return D===i.FRAMEBUFFER&&(D=i.DRAW_FRAMEBUFFER),h[D]||null}function Ve(D,se){let he=g,ve=!1;if(D){he=p.get(se),he===void 0&&(he=[],p.set(se,he));let Se=D.textures;if(he.length!==Se.length||he[0]!==i.COLOR_ATTACHMENT0){for(let we=0,Qe=Se.length;we<Qe;we++)he[we]=i.COLOR_ATTACHMENT0+we;he.length=Se.length,ve=!0}}else he[0]!==i.BACK&&(he[0]=i.BACK,ve=!0);ve&&i.drawBuffers(he)}function ht(D){return v!==D?(i.useProgram(D),v=D,!0):!1}let Xe={[zs]:i.FUNC_ADD,[Td]:i.FUNC_SUBTRACT,[Rd]:i.FUNC_REVERSE_SUBTRACT};Xe[Cd]=i.MIN,Xe[Pd]=i.MAX;let gt={[Id]:i.ZERO,[Ca]:i.ONE,[Dd]:i.SRC_COLOR,[ku]:i.SRC_ALPHA,[Od]:i.SRC_ALPHA_SATURATE,[Fd]:i.DST_COLOR,[Bd]:i.DST_ALPHA,[Ld]:i.ONE_MINUS_SRC_COLOR,[Br]:i.ONE_MINUS_SRC_ALPHA,[Ud]:i.ONE_MINUS_DST_COLOR,[Nd]:i.ONE_MINUS_DST_ALPHA,[Hd]:i.CONSTANT_COLOR,[zd]:i.ONE_MINUS_CONSTANT_COLOR,[kd]:i.CONSTANT_ALPHA,[Gd]:i.ONE_MINUS_CONSTANT_ALPHA};function je(D,se,he,ve,Se,we,Qe,fe,nt,He){if(D===Os){m===!0&&(re(i.BLEND),m=!1);return}if(m===!1&&(xe(i.BLEND),m=!0),D!==Ml){if(D!==x||He!==P){if((y!==zs||T!==zs)&&(i.blendEquation(i.FUNC_ADD),y=zs,T=zs),He)switch(D){case Lr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Hs:i.blendFunc(i.ONE,i.ONE);break;case zu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ra:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:We("WebGLState: Invalid blending: ",D);break}else switch(D){case Lr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Hs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case zu:We("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ra:We("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:We("WebGLState: Invalid blending: ",D);break}b=null,S=null,E=null,d=null,_.set(0,0,0),I=0,x=D,P=He}return}Se=Se||se,we=we||he,Qe=Qe||ve,(se!==y||Se!==T)&&(i.blendEquationSeparate(Xe[se],Xe[Se]),y=se,T=Se),(he!==b||ve!==S||we!==E||Qe!==d)&&(i.blendFuncSeparate(gt[he],gt[ve],gt[we],gt[Qe]),b=he,S=ve,E=we,d=Qe),(fe.equals(_)===!1||nt!==I)&&(i.blendColor(fe.r,fe.g,fe.b,nt),_.copy(fe),I=nt),x=D,P=!1}function Pt(D,se){D.side===Lt?re(i.CULL_FACE):xe(i.CULL_FACE);let he=D.side===un;se&&(he=!he),pt(he),D.blending===Lr&&D.transparent===!1?je(Os):je(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),r.setMask(D.colorWrite);let ve=D.stencilWrite;l.setTest(ve),ve&&(l.setMask(D.stencilWriteMask),l.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),l.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),Ot(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?xe(i.SAMPLE_ALPHA_TO_COVERAGE):re(i.SAMPLE_ALPHA_TO_COVERAGE)}function pt(D){L!==D&&(D?i.frontFace(i.CW):i.frontFace(i.CCW),L=D)}function ln(D){D!==wd?(xe(i.CULL_FACE),D!==H&&(D===Hu?i.cullFace(i.BACK):D===bd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):re(i.CULL_FACE),H=D}function Ft(D){D!==B&&(W&&i.lineWidth(D),B=D)}function Ot(D,se,he){D?(xe(i.POLYGON_OFFSET_FILL),(O!==se||G!==he)&&(O=se,G=he,a.getReversed()&&(se=-se,he=-he),i.polygonOffset(se,he))):re(i.POLYGON_OFFSET_FILL)}function Xt(D){D?xe(i.SCISSOR_TEST):re(i.SCISSOR_TEST)}function k(D){D===void 0&&(D=i.TEXTURE0+V-1),q!==D&&(i.activeTexture(D),q=D)}function R(D,se,he){he===void 0&&(q===null?he=i.TEXTURE0+V-1:he=q);let ve=ce[he];ve===void 0&&(ve={type:void 0,texture:void 0},ce[he]=ve),(ve.type!==D||ve.texture!==se)&&(q!==he&&(i.activeTexture(he),q=he),i.bindTexture(D,se||Ie[D]),ve.type=D,ve.texture=se)}function K(){let D=ce[q];D!==void 0&&D.type!==void 0&&(i.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function oe(){try{i.compressedTexImage2D(...arguments)}catch(D){We("WebGLState:",D)}}function Ae(){try{i.compressedTexImage3D(...arguments)}catch(D){We("WebGLState:",D)}}function Z(){try{i.texSubImage2D(...arguments)}catch(D){We("WebGLState:",D)}}function Oe(){try{i.texSubImage3D(...arguments)}catch(D){We("WebGLState:",D)}}function ge(){try{i.compressedTexSubImage2D(...arguments)}catch(D){We("WebGLState:",D)}}function X(){try{i.compressedTexSubImage3D(...arguments)}catch(D){We("WebGLState:",D)}}function C(){try{i.texStorage2D(...arguments)}catch(D){We("WebGLState:",D)}}function M(){try{i.texStorage3D(...arguments)}catch(D){We("WebGLState:",D)}}function U(){try{i.texImage2D(...arguments)}catch(D){We("WebGLState:",D)}}function ae(){try{i.texImage3D(...arguments)}catch(D){We("WebGLState:",D)}}function $(D){return f[D]!==void 0?f[D]:i.getParameter(D)}function pe(D,se){f[D]!==se&&(i.pixelStorei(D,se),f[D]=se)}function de(D){ee.equals(D)===!1&&(i.scissor(D.x,D.y,D.z,D.w),ee.copy(D))}function te(D){ne.equals(D)===!1&&(i.viewport(D.x,D.y,D.z,D.w),ne.copy(D))}function ie(D,se){let he=c.get(se);he===void 0&&(he=new WeakMap,c.set(se,he));let ve=he.get(D);ve===void 0&&(ve=i.getUniformBlockIndex(se,D.name),i.uniformBlockBinding(se,ve,ve),he.set(D,ve))}function _e(D,se,he){let Se=c.get(se).get(D);o[Se]!==he&&(i.bindBufferBase(i.UNIFORM_BUFFER,Se,he),o[Se]=he)}function De(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},f={},q=null,ce={},h={},o={},p=new WeakMap,g=[],v=null,m=!1,x=null,y=null,b=null,S=null,T=null,E=null,d=null,_=new Ue(0,0,0),I=0,P=!1,L=null,H=null,B=null,O=null,G=null,ee.set(0,0,i.canvas.width,i.canvas.height),ne.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),l.reset()}return{buffers:{color:r,depth:a,stencil:l},enable:xe,disable:re,bindFramebuffer:et,getBoundFramebuffer:Te,drawBuffers:Ve,useProgram:ht,setBlending:je,setMaterial:Pt,setFlipSided:pt,setCullFace:ln,setLineWidth:Ft,setPolygonOffset:Ot,setScissorTest:Xt,activeTexture:k,bindTexture:R,unbindTexture:K,compressedTexImage2D:oe,compressedTexImage3D:Ae,texImage2D:U,texImage3D:ae,pixelStorei:pe,getParameter:$,updateUBOMapping:ie,uniformBlockBinding:_e,texStorage2D:C,texStorage3D:M,texSubImage2D:Z,texSubImage3D:Oe,compressedTexSubImage2D:ge,compressedTexSubImage3D:X,scissor:de,viewport:te,reset:De}}function E_(i,e,t,n,s,r,a){let l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,o=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ne,u=new WeakMap,f=new Set,h,p=new WeakMap,g=new Set,v=new FinalizationRegistry(C=>g.delete(C)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(C,M){return m?new OffscreenCanvas(C,M):vr("canvas")}function y(C,M,U){let ae=1,$=X(C);if(($.width>U||$.height>U)&&(ae=U/Math.max($.width,$.height)),ae<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let pe=Math.floor(ae*$.width),de=Math.floor(ae*$.height);h===void 0&&(h=x(pe,de));let te=M?x(pe,de):h;return te.width=pe,te.height=de,te.getContext("2d").drawImage(C,0,0,pe,de),ze("WebGLRenderer: Texture has been resized from ("+$.width+"x"+$.height+") to ("+pe+"x"+de+")."),te}else return"data"in C&&ze("WebGLRenderer: Image in DataTexture is too big ("+$.width+"x"+$.height+")."),C;return C}function b(C){return C.type===sn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:C.generateMipmaps}function S(C){i.generateMipmap(C)}function T(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(C,M,U,ae,$,pe=!1){if(C!==null){if(i[C]!==void 0)return i[C];ze("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let de;ae&&(de=e.get("EXT_texture_norm16"),de||ze("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let te=M;if(M===i.RED&&(U===i.FLOAT&&(te=i.R32F),U===i.HALF_FLOAT&&(te=i.R16F),U===i.UNSIGNED_BYTE&&(te=i.R8),U===i.UNSIGNED_SHORT&&de&&(te=de.R16_EXT),U===i.SHORT&&de&&(te=de.R16_SNORM_EXT)),M===i.RED_INTEGER&&(U===i.UNSIGNED_BYTE&&(te=i.R8UI),U===i.UNSIGNED_SHORT&&(te=i.R16UI),U===i.UNSIGNED_INT&&(te=i.R32UI),U===i.BYTE&&(te=i.R8I),U===i.SHORT&&(te=i.R16I),U===i.INT&&(te=i.R32I)),M===i.RG&&(U===i.FLOAT&&(te=i.RG32F),U===i.HALF_FLOAT&&(te=i.RG16F),U===i.UNSIGNED_BYTE&&(te=i.RG8),U===i.UNSIGNED_SHORT&&de&&(te=de.RG16_EXT),U===i.SHORT&&de&&(te=de.RG16_SNORM_EXT)),M===i.RG_INTEGER&&(U===i.UNSIGNED_BYTE&&(te=i.RG8UI),U===i.UNSIGNED_SHORT&&(te=i.RG16UI),U===i.UNSIGNED_INT&&(te=i.RG32UI),U===i.BYTE&&(te=i.RG8I),U===i.SHORT&&(te=i.RG16I),U===i.INT&&(te=i.RG32I)),M===i.RGB_INTEGER&&(U===i.UNSIGNED_BYTE&&(te=i.RGB8UI),U===i.UNSIGNED_SHORT&&(te=i.RGB16UI),U===i.UNSIGNED_INT&&(te=i.RGB32UI),U===i.BYTE&&(te=i.RGB8I),U===i.SHORT&&(te=i.RGB16I),U===i.INT&&(te=i.RGB32I)),M===i.RGBA_INTEGER&&(U===i.UNSIGNED_BYTE&&(te=i.RGBA8UI),U===i.UNSIGNED_SHORT&&(te=i.RGBA16UI),U===i.UNSIGNED_INT&&(te=i.RGBA32UI),U===i.BYTE&&(te=i.RGBA8I),U===i.SHORT&&(te=i.RGBA16I),U===i.INT&&(te=i.RGBA32I)),M===i.RGB&&(U===i.UNSIGNED_SHORT&&de&&(te=de.RGB16_EXT),U===i.SHORT&&de&&(te=de.RGB16_SNORM_EXT),U===i.UNSIGNED_INT_5_9_9_9_REV&&(te=i.RGB9_E5),U===i.UNSIGNED_INT_10F_11F_11F_REV&&(te=i.R11F_G11F_B10F)),M===i.RGBA){let ie=pe?aa:at.getTransfer($);U===i.FLOAT&&(te=i.RGBA32F),U===i.HALF_FLOAT&&(te=i.RGBA16F),U===i.UNSIGNED_BYTE&&(te=ie===yt?i.SRGB8_ALPHA8:i.RGBA8),U===i.UNSIGNED_SHORT&&de&&(te=de.RGBA16_EXT),U===i.SHORT&&de&&(te=de.RGBA16_SNORM_EXT),U===i.UNSIGNED_SHORT_4_4_4_4&&(te=i.RGBA4),U===i.UNSIGNED_SHORT_5_5_5_1&&(te=i.RGB5_A1)}return(te===i.R16F||te===i.R32F||te===i.RG16F||te===i.RG32F||te===i.RGBA16F||te===i.RGBA32F)&&e.get("EXT_color_buffer_float"),te}function d(C,M){let U;return C?M===null||M===Gn||M===ks?U=i.DEPTH24_STENCIL8:M===sn?U=i.DEPTH32F_STENCIL8:M===Fr&&(U=i.DEPTH24_STENCIL8,ze("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Gn||M===ks?U=i.DEPTH_COMPONENT24:M===sn?U=i.DEPTH_COMPONENT32F:M===Fr&&(U=i.DEPTH_COMPONENT16),U}function _(C,M){return b(C)===!0||C.isFramebufferTexture&&C.minFilter!==bt&&C.minFilter!==_t?Math.log2(Math.max(M.width,M.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?M.mipmaps.length:1}function I(C){let M=new WeakRef(C);n.get(C).__ref=M,g.add(M),v.register(C,M,M)}function P(C){let M=n.get(C).__ref;M!==void 0&&(g.delete(M),v.unregister(M))}function L(C){B(C.target)}function H(C){O(C.target)}function B(C){C.removeEventListener("dispose",L),P(C),V(C),C.isVideoTexture&&u.delete(C),C.isHTMLTexture&&f.delete(C)}function O(C){C.removeEventListener("dispose",H),P(C),j(C)}function G(){for(let C of g){let M=C.deref();M!==void 0&&(M.isRenderTarget===!0?O(M):B(M))}g.clear(),f.clear()}function V(C){let M=n.get(C);if(M.__webglInit===void 0)return;let U=C.source,ae=p.get(U);if(ae){let $=ae[M.__cacheKey];$.usedTimes--,$.usedTimes===0&&W(C),Object.keys(ae).length===0&&p.delete(U)}n.remove(C)}function W(C){let M=n.get(C);i.deleteTexture(M.__webglTexture);let U=C.source,ae=p.get(U);delete ae[M.__cacheKey],a.memory.textures--}function j(C){let M=n.get(C);M.__depthDisposeCallback&&M.__depthDisposeCallback();let U=C.depthTexture;if(U&&U.renderTarget===C&&B(U),C.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(M.__webglFramebuffer[$]))for(let pe=0;pe<M.__webglFramebuffer[$].length;pe++)i.deleteFramebuffer(M.__webglFramebuffer[$][pe]);else i.deleteFramebuffer(M.__webglFramebuffer[$]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[$])}else{if(Array.isArray(M.__webglFramebuffer))for(let $=0;$<M.__webglFramebuffer.length;$++)i.deleteFramebuffer(M.__webglFramebuffer[$]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let $=0;$<M.__webglColorRenderbuffer.length;$++)M.__webglColorRenderbuffer[$]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[$]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let ae=C.textures;for(let $=0,pe=ae.length;$<pe;$++){let de=n.get(ae[$]);de.__webglTexture&&(i.deleteTexture(de.__webglTexture),a.memory.textures--),n.remove(ae[$])}n.remove(C)}let z=0;function q(){z=0}function ce(){return z}function me(C){z=C}function Pe(){let C=z;return C>=s.maxTextures&&ze("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),z+=1,C}function ee(C){let M=[];return M.push(C.wrapS),M.push(C.wrapT),M.push(C.wrapR||0),M.push(C.magFilter),M.push(C.minFilter),M.push(C.anisotropy),M.push(C.internalFormat),M.push(C.format),M.push(C.type),M.push(C.generateMipmaps),M.push(C.mipmapsAutoUpdate),M.push(C.premultiplyAlpha),M.push(C.flipY),M.push(C.unpackAlignment),M.push(C.colorSpace),M.join()}function ne(C,M){let U=n.get(C);if(C.isVideoTexture&&Oe(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&U.__version!==C.version){let ae=C.image;if(ae===null)ze("WebGLRenderer: Texture marked for update but no image data found.");else if(ae.complete===!1)ze("WebGLRenderer: Texture marked for update but image is incomplete");else{je(U,C,M);return}}else C.isExternalTexture&&(U.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,U.__webglTexture,i.TEXTURE0+M)}function le(C,M){let U=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&U.__version!==C.version){je(U,C,M);return}else C.isExternalTexture&&(U.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,U.__webglTexture,i.TEXTURE0+M)}function Ie(C,M){let U=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&U.__version!==C.version){je(U,C,M);return}t.bindTexture(i.TEXTURE_3D,U.__webglTexture,i.TEXTURE0+M)}function xe(C,M){let U=n.get(C);if(C.version>0&&U.__version!==C.version){Pt(U,C,M);return}t.bindTexture(i.TEXTURE_CUBE_MAP,U.__webglTexture,i.TEXTURE0+M)}let re={[On]:i.REPEAT,[Cn]:i.CLAMP_TO_EDGE,[gr]:i.MIRRORED_REPEAT},et={[bt]:i.NEAREST,[Nr]:i.NEAREST_MIPMAP_NEAREST,[Da]:i.NEAREST_MIPMAP_LINEAR,[_t]:i.LINEAR,[wl]:i.LINEAR_MIPMAP_NEAREST,[kn]:i.LINEAR_MIPMAP_LINEAR},Te={[Jd]:i.NEVER,[nh]:i.ALWAYS,[Zd]:i.LESS,[eh]:i.LEQUAL,[jd]:i.EQUAL,[th]:i.GEQUAL,[$d]:i.GREATER,[ep]:i.NOTEQUAL};function Ve(C,M){let U=M.magFilter,ae=M.minFilter;if(M.type===sn&&M.format!==xi&&M.format!==Ei&&e.has("OES_texture_float_linear")===!1&&((U!==bt||ae!==bt&&ae!==Nr)&&qn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),U=bt,ae=ae!==bt&&ae!==_t&&M.mipmaps.length>0?Nr:bt),i.texParameteri(C,i.TEXTURE_WRAP_S,re[M.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,re[M.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,re[M.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,et[U]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,et[ae]),M.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,Te[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===bt||M.minFilter!==Da&&M.minFilter!==kn||M.type===sn&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let $=e.get("EXT_texture_filter_anisotropic");i.texParameterf(C,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function ht(C,M){let U=!1;C.__webglInit===void 0&&(C.__webglInit=!0,M.addEventListener("dispose",L),I(M));let ae=M.source,$=p.get(ae);$===void 0&&($={},p.set(ae,$));let pe=ee(M);if(pe!==C.__cacheKey){$[pe]===void 0&&($[pe]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,U=!0),$[pe].usedTimes++;let de=$[C.__cacheKey];de!==void 0&&($[C.__cacheKey].usedTimes--,de.usedTimes===0&&W(M)),C.__cacheKey=pe,C.__webglTexture=$[pe].texture}return U}function Xe(C,M,U){return Math.floor(Math.floor(C/U)/M)}function gt(C,M,U,ae){let pe=C.updateRanges;if(pe.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,M.width,M.height,U,ae,M.data);else{pe.sort((De,D)=>De.start-D.start);let de=0;for(let De=1;De<pe.length;De++){let D=pe[de],se=pe[De],he=D.start+D.count,ve=Xe(se.start,M.width,4),Se=Xe(D.start,M.width,4);se.start<=he+1&&ve===Se&&Xe(se.start+se.count-1,M.width,4)===ve?D.count=Math.max(D.count,se.start+se.count-D.start):(++de,pe[de]=se)}pe.length=de+1;let te=t.getParameter(i.UNPACK_ROW_LENGTH),ie=t.getParameter(i.UNPACK_SKIP_PIXELS),_e=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,M.width);for(let De=0,D=pe.length;De<D;De++){let se=pe[De],he=Math.floor(se.start/4),ve=Math.ceil(se.count/4),Se=he%M.width,we=Math.floor(he/M.width),Qe=ve,fe=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Se),t.pixelStorei(i.UNPACK_SKIP_ROWS,we),t.texSubImage2D(i.TEXTURE_2D,0,Se,we,Qe,fe,U,ae,M.data)}C.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,te),t.pixelStorei(i.UNPACK_SKIP_PIXELS,ie),t.pixelStorei(i.UNPACK_SKIP_ROWS,_e)}}function je(C,M,U){let ae=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(ae=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(ae=i.TEXTURE_3D);let $=ht(C,M),pe=M.source;t.bindTexture(ae,C.__webglTexture,i.TEXTURE0+U);let de=n.get(pe);if(pe.version!==de.__version||$===!0){if(t.activeTexture(i.TEXTURE0+U),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let fe=at.getPrimaries(at.workingColorSpace),nt=M.colorSpace===Zi?null:at.getPrimaries(M.colorSpace),He=M.colorSpace===Zi||fe===nt?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,He)}t.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment);let ie=y(M.image,!1,s.maxTextureSize);ie=ge(M,ie);let _e=r.convert(M.format,M.colorSpace),De=r.convert(M.type),D=E(M.internalFormat,_e,De,M.normalized,M.colorSpace,M.isVideoTexture);Ve(ae,M);let se,he=M.mipmaps,ve=M.isVideoTexture!==!0,Se=de.__version===void 0||$===!0,we=pe.dataReady,Qe=_(M,ie);if(M.isDepthTexture)D=d(M.format===Ei,M.type),Se&&(ve?t.texStorage2D(i.TEXTURE_2D,1,D,ie.width,ie.height):t.texImage2D(i.TEXTURE_2D,0,D,ie.width,ie.height,0,_e,De,null));else if(M.isDataTexture)if(he.length>0){ve&&Se&&t.texStorage2D(i.TEXTURE_2D,Qe,D,he[0].width,he[0].height);for(let fe=0,nt=he.length;fe<nt;fe++)se=he[fe],ve?we&&t.texSubImage2D(i.TEXTURE_2D,fe,0,0,se.width,se.height,_e,De,se.data):t.texImage2D(i.TEXTURE_2D,fe,D,se.width,se.height,0,_e,De,se.data);M.generateMipmaps=!1}else ve?(Se&&t.texStorage2D(i.TEXTURE_2D,Qe,D,ie.width,ie.height),we&&gt(M,ie,_e,De)):t.texImage2D(i.TEXTURE_2D,0,D,ie.width,ie.height,0,_e,De,ie.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){ve&&Se&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Qe,D,he[0].width,he[0].height,ie.depth);for(let fe=0,nt=he.length;fe<nt;fe++)if(se=he[fe],M.format!==In)if(_e!==null)if(ve){if(we)if(M.layerUpdates.size>0){let He=hh(se.width,se.height,M.format,M.type);for(let be of M.layerUpdates){let rt=se.data.subarray(be*He/se.data.BYTES_PER_ELEMENT,(be+1)*He/se.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,fe,0,0,be,se.width,se.height,1,_e,rt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,fe,0,0,0,se.width,se.height,ie.depth,_e,se.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,fe,D,se.width,se.height,ie.depth,0,se.data,0,0);else ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ve?we&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,fe,0,0,0,se.width,se.height,ie.depth,_e,De,se.data):t.texImage3D(i.TEXTURE_2D_ARRAY,fe,D,se.width,se.height,ie.depth,0,_e,De,se.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{ve&&Se&&t.texStorage2D(i.TEXTURE_2D,Qe,D,he[0].width,he[0].height);for(let fe=0,nt=he.length;fe<nt;fe++)se=he[fe],M.format!==In?_e!==null?ve?we&&t.compressedTexSubImage2D(i.TEXTURE_2D,fe,0,0,se.width,se.height,_e,se.data):t.compressedTexImage2D(i.TEXTURE_2D,fe,D,se.width,se.height,0,se.data):ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ve?we&&t.texSubImage2D(i.TEXTURE_2D,fe,0,0,se.width,se.height,_e,De,se.data):t.texImage2D(i.TEXTURE_2D,fe,D,se.width,se.height,0,_e,De,se.data)}else if(M.isDataArrayTexture)if(ve){if(Se&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Qe,D,ie.width,ie.height,ie.depth),we)if(M.layerUpdates.size>0){let fe=hh(ie.width,ie.height,M.format,M.type);for(let nt of M.layerUpdates){let He=ie.data.subarray(nt*fe/ie.data.BYTES_PER_ELEMENT,(nt+1)*fe/ie.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,nt,ie.width,ie.height,1,_e,De,He)}M.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ie.width,ie.height,ie.depth,_e,De,ie.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,D,ie.width,ie.height,ie.depth,0,_e,De,ie.data);else if(M.isData3DTexture)ve?(Se&&t.texStorage3D(i.TEXTURE_3D,Qe,D,ie.width,ie.height,ie.depth),we&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ie.width,ie.height,ie.depth,_e,De,ie.data)):t.texImage3D(i.TEXTURE_3D,0,D,ie.width,ie.height,ie.depth,0,_e,De,ie.data);else if(M.isFramebufferTexture){if(Se)if(ve)t.texStorage2D(i.TEXTURE_2D,Qe,D,ie.width,ie.height);else{let fe=ie.width,nt=ie.height;for(let He=0;He<Qe;He++)t.texImage2D(i.TEXTURE_2D,He,D,fe,nt,0,_e,De,null),fe>>=1,nt>>=1}}else if(M.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let fe=i.canvas;if(fe.getAttribute("content")!=="drawable"&&fe.setAttribute("content","drawable"),ie.hasAttribute("drawable")||ie.setAttribute("drawable",""),ie.parentNode!==fe){fe.appendChild(ie),f.add(M),fe.onpaint=rt=>{let kt=rt.changedElements;for(let ni of f)kt.includes(ni.image)&&(ni.needsUpdate=!0)},fe.requestPaint();return}let nt;try{nt=fe.getElementImageDefaultSize(ie)}catch(rt){if(rt.name!=="InvalidStateError")throw rt;fe.requestPaint();return}let He=Math.ceil(nt.width),be=Math.ceil(nt.height);if(He===0||be===0)return;(Se||C.__width!==He||C.__height!==be)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,He,be,0,i.RGBA,i.UNSIGNED_BYTE,null),C.__width=He,C.__height=be),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,ie,{width:He,height:be}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(he.length>0){if(ve&&Se){let fe=X(he[0]);t.texStorage2D(i.TEXTURE_2D,Qe,D,fe.width,fe.height)}for(let fe=0,nt=he.length;fe<nt;fe++)se=he[fe],ve?we&&t.texSubImage2D(i.TEXTURE_2D,fe,0,0,_e,De,se):t.texImage2D(i.TEXTURE_2D,fe,D,_e,De,se);M.generateMipmaps=!1}else if(ve){if(Se){let fe=X(ie);t.texStorage2D(i.TEXTURE_2D,Qe,D,fe.width,fe.height)}we&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,_e,De,ie)}else t.texImage2D(i.TEXTURE_2D,0,D,_e,De,ie);b(M)&&M.mipmapsAutoUpdate===!0&&S(ae),de.__version=pe.version,M.onUpdate&&M.onUpdate(M)}C.__version=M.version}function Pt(C,M,U){if(M.image.length!==6)return;let ae=ht(C,M),$=M.source;t.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+U);let pe=n.get($);if($.version!==pe.__version||ae===!0){t.activeTexture(i.TEXTURE0+U);let de=at.getPrimaries(at.workingColorSpace),te=M.colorSpace===Zi?null:at.getPrimaries(M.colorSpace),ie=M.colorSpace===Zi||de===te?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ie);let _e=M.isCompressedTexture||M.image[0].isCompressedTexture,De=M.image[0]&&M.image[0].isDataTexture,D=[];for(let be=0;be<6;be++)!_e&&!De?D[be]=y(M.image[be],!0,s.maxCubemapSize):D[be]=De?M.image[be].image:M.image[be],D[be]=ge(M,D[be]);let se=D[0],he=r.convert(M.format,M.colorSpace),ve=r.convert(M.type),Se=E(M.internalFormat,he,ve,M.normalized,M.colorSpace),we=M.isVideoTexture!==!0,Qe=pe.__version===void 0||ae===!0,fe=$.dataReady,nt=_(M,se);Ve(i.TEXTURE_CUBE_MAP,M);let He;if(M.isDepthTexture){if(Se=d(M.format===Ei,M.type),Qe)if(we)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Se,se.width,se.height);else for(let be=0;be<6;be++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,Se,se.width,se.height,0,he,ve,null)}else if(_e){we&&Qe&&t.texStorage2D(i.TEXTURE_CUBE_MAP,nt,Se,se.width,se.height);for(let be=0;be<6;be++){He=D[be].mipmaps;for(let rt=0;rt<He.length;rt++){let kt=He[rt];M.format!==In?he!==null?we?fe&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,rt,0,0,kt.width,kt.height,he,kt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,rt,Se,kt.width,kt.height,0,kt.data):ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):we?fe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,rt,0,0,kt.width,kt.height,he,ve,kt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,rt,Se,kt.width,kt.height,0,he,ve,kt.data)}}}else{if(He=M.mipmaps,we&&Qe){He.length>0&&nt++;let be=X(D[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,nt,Se,be.width,be.height)}for(let be=0;be<6;be++)if(De){we?fe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,0,0,D[be].width,D[be].height,he,ve,D[be].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,Se,D[be].width,D[be].height,0,he,ve,D[be].data);for(let rt=0;rt<He.length;rt++){let ni=He[rt].image[be].image;we?fe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,rt+1,0,0,ni.width,ni.height,he,ve,ni.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,rt+1,Se,ni.width,ni.height,0,he,ve,ni.data)}}else{we?fe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,0,0,he,ve,D[be]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,Se,he,ve,D[be]);for(let rt=0;rt<He.length;rt++){let kt=He[rt];we?fe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,rt+1,0,0,he,ve,kt.image[be]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,rt+1,Se,he,ve,kt.image[be])}}}b(M)&&M.mipmapsAutoUpdate===!0&&S(i.TEXTURE_CUBE_MAP),pe.__version=$.version,M.onUpdate&&M.onUpdate(M)}C.__version=M.version}function pt(C,M,U,ae,$,pe){let de=r.convert(U.format,U.colorSpace),te=r.convert(U.type),ie=E(U.internalFormat,de,te,U.normalized,U.colorSpace),_e=n.get(M),De=n.get(U);if(De.__renderTarget=M,!_e.__hasExternalTextures){let D=Math.max(1,M.width>>pe),se=Math.max(1,M.height>>pe);$===i.TEXTURE_3D||$===i.TEXTURE_2D_ARRAY?t.texImage3D($,pe,ie,D,se,M.depth,0,de,te,null):t.texImage2D($,pe,ie,D,se,0,de,te,null)}t.bindFramebuffer(i.FRAMEBUFFER,C),Z(M)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ae,$,De.__webglTexture,0,Ae(M)):($===i.TEXTURE_2D||$>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&$<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ae,$,De.__webglTexture,pe),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ln(C,M,U){if(i.bindRenderbuffer(i.RENDERBUFFER,C),M.depthBuffer){let ae=M.depthTexture,$=ae&&ae.isDepthTexture?ae.type:null,pe=d(M.stencilBuffer,$),de=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Z(M)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ae(M),pe,M.width,M.height):U?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ae(M),pe,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,pe,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,de,i.RENDERBUFFER,C)}else{let ae=M.textures;for(let $=0;$<ae.length;$++){let pe=ae[$],de=r.convert(pe.format,pe.colorSpace),te=r.convert(pe.type),ie=E(pe.internalFormat,de,te,pe.normalized,pe.colorSpace);Z(M)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ae(M),ie,M.width,M.height):U?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ae(M),ie,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,ie,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ft(C,M,U){let ae=M.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,C),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let $=n.get(M.depthTexture);$.__renderTarget=M;let pe=ae?M.depthTexture.image[0]:M.depthTexture.image;(!$.__webglTexture||pe.width!==M.width||pe.height!==M.height)&&(pe.width=M.width,pe.height=M.height,M.depthTexture.needsUpdate=!0),ae?xe(M.depthTexture,0):ne(M.depthTexture,0);let de=$.__webglTexture,te=Ae(M),ie=ae?i.TEXTURE_CUBE_MAP_POSITIVE_X+U:i.TEXTURE_2D,_e=M.depthTexture.format===Ei?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(M.depthTexture.format===xi)Z(M)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,_e,ie,de,0,te):i.framebufferTexture2D(i.FRAMEBUFFER,_e,ie,de,0);else if(M.depthTexture.format===Ei)Z(M)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,_e,ie,de,0,te):i.framebufferTexture2D(i.FRAMEBUFFER,_e,ie,de,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ot(C){let M=n.get(C),U=C.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==C.depthTexture){let ae=C.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),ae){let $=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,ae.removeEventListener("dispose",$)};ae.addEventListener("dispose",$),M.__depthDisposeCallback=$}M.__boundDepthTexture=ae}if(C.depthTexture&&!M.__autoAllocateDepthBuffer)if(U)for(let ae=0;ae<6;ae++)Ft(M.__webglFramebuffer[ae],C,ae);else C.texture.mipmaps.length>0?Ft(M.__webglFramebuffer[0],C,0):Ft(M.__webglFramebuffer,C,0);else if(U){M.__webglDepthbuffer=[];for(let ae=0;ae<6;ae++)if(t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[ae]),M.__webglDepthbuffer[ae]===void 0)M.__webglDepthbuffer[ae]=i.createRenderbuffer(),ln(M.__webglDepthbuffer[ae],C,!1);else{let $=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pe=M.__webglDepthbuffer[ae];i.bindRenderbuffer(i.RENDERBUFFER,pe),i.framebufferRenderbuffer(i.FRAMEBUFFER,$,i.RENDERBUFFER,pe)}}else if(C.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),ln(M.__webglDepthbuffer,C,!1);else{let $=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pe=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,pe),i.framebufferRenderbuffer(i.FRAMEBUFFER,$,i.RENDERBUFFER,pe)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Xt(C,M,U){let ae=n.get(C);M!==void 0&&pt(ae.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),U!==void 0&&Ot(C)}function k(C){let M=C.texture,U=n.get(C),ae=n.get(M);C.addEventListener("dispose",H),I(C);let $=C.textures,pe=C.isWebGLCubeRenderTarget===!0,de=$.length>1;if(de||(ae.__webglTexture===void 0&&(ae.__webglTexture=i.createTexture()),ae.__version=M.version,a.memory.textures++),pe){U.__webglFramebuffer=[];for(let te=0;te<6;te++)if(M.mipmaps.length>0){U.__webglFramebuffer[te]=[];for(let ie=0;ie<M.mipmaps.length;ie++)U.__webglFramebuffer[te][ie]=i.createFramebuffer()}else U.__webglFramebuffer[te]=i.createFramebuffer()}else{if(M.mipmaps.length>0){U.__webglFramebuffer=[];for(let te=0;te<M.mipmaps.length;te++)U.__webglFramebuffer[te]=i.createFramebuffer()}else U.__webglFramebuffer=i.createFramebuffer();if(de)for(let te=0,ie=$.length;te<ie;te++){let _e=n.get($[te]);_e.__webglTexture===void 0&&(_e.__webglTexture=i.createTexture(),a.memory.textures++)}if(C.samples>0&&Z(C)===!1){U.__webglMultisampledFramebuffer=i.createFramebuffer(),U.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,U.__webglMultisampledFramebuffer);for(let te=0;te<$.length;te++){let ie=$[te];U.__webglColorRenderbuffer[te]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,U.__webglColorRenderbuffer[te]);let _e=r.convert(ie.format,ie.colorSpace),De=r.convert(ie.type),D=E(ie.internalFormat,_e,De,ie.normalized,ie.colorSpace,C.isXRRenderTarget===!0),se=Ae(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,se,D,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+te,i.RENDERBUFFER,U.__webglColorRenderbuffer[te])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(U.__webglDepthRenderbuffer=i.createRenderbuffer(),ln(U.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(pe){t.bindTexture(i.TEXTURE_CUBE_MAP,ae.__webglTexture),Ve(i.TEXTURE_CUBE_MAP,M);for(let te=0;te<6;te++)if(M.mipmaps.length>0)for(let ie=0;ie<M.mipmaps.length;ie++)pt(U.__webglFramebuffer[te][ie],C,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+te,ie);else pt(U.__webglFramebuffer[te],C,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+te,0);b(M)?S(i.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}else if(de){for(let te=0,ie=$.length;te<ie;te++){let _e=$[te],De=n.get(_e),D=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(D=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(D,De.__webglTexture),Ve(D,_e),pt(U.__webglFramebuffer,C,_e,i.COLOR_ATTACHMENT0+te,D,0),b(_e)&&S(D)}t.unbindTexture()}else{let te=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(te=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(te,ae.__webglTexture),Ve(te,M),M.mipmaps.length>0)for(let ie=0;ie<M.mipmaps.length;ie++)pt(U.__webglFramebuffer[ie],C,M,i.COLOR_ATTACHMENT0,te,ie);else pt(U.__webglFramebuffer,C,M,i.COLOR_ATTACHMENT0,te,0);b(M)?S(te):M.mipmaps.length>0&&i.texParameteri(te,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}C.depthBuffer&&Ot(C)}function R(C){let M=C.textures;for(let U=0,ae=M.length;U<ae;U++){let $=M[U];if(b($)&&$.mipmapsAutoUpdate===!0){let pe=T(C),de=n.get($).__webglTexture;t.bindTexture(pe,de),S(pe),t.unbindTexture()}}}let K=[];function oe(C){if(C.samples>0){if(Z(C)===!1){let M=C.textures,U=C.width,ae=C.height,$=i.COLOR_BUFFER_BIT,pe=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,de=n.get(C),te=M.length>1;if(te)for(let _e=0;_e<M.length;_e++)t.bindFramebuffer(i.FRAMEBUFFER,de.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_e,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,de.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+_e,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,de.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,de.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,de.__webglFramebuffer);for(let _e=0;_e<M.length;_e++){if(C.resolveDepthBuffer&&(C.depthBuffer&&($|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&($|=i.STENCIL_BUFFER_BIT)),te){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,de.__webglColorRenderbuffer[_e]);let De=n.get(M[_e]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,De,0)}i.blitFramebuffer(0,0,U,ae,0,0,U,ae,$,i.NEAREST),o===!0&&(K.length=0,K.push(i.COLOR_ATTACHMENT0+_e),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&K.push(pe),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,K))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),te)for(let _e=0;_e<M.length;_e++){t.bindFramebuffer(i.FRAMEBUFFER,de.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_e,i.RENDERBUFFER,de.__webglColorRenderbuffer[_e]);let De=n.get(M[_e]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,de.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+_e,i.TEXTURE_2D,De,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,de.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&o){let M=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function Ae(C){return Math.min(s.maxSamples,C.samples)}function Z(C){let M=n.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Oe(C){let M=a.render.frame;u.get(C)!==M&&(u.set(C,M),C.update())}function ge(C,M){let U=C.colorSpace,ae=C.format,$=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||U!==cn&&U!==Zi&&(at.getTransfer(U)===yt?(ae!==In||$!==gn)&&ze("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):We("WebGLTextures: Unsupported texture color space:",U)),M}function X(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=Pe,this.resetTextureUnits=q,this.getTextureUnits=ce,this.setTextureUnits=me,this.setTexture2D=ne,this.setTexture2DArray=le,this.setTexture3D=Ie,this.setTextureCube=xe,this.rebindTextures=Xt,this.setupRenderTarget=k,this.updateRenderTargetMipmap=R,this.updateMultisampleRenderTarget=oe,this.setupDepthRenderbuffer=Ot,this.setupFrameBufferTexture=pt,this.useMultisampledRTT=Z,this.dispose=G}function T_(i,e){function t(n,s=Zi){let r,a=at.getTransfer(s);if(n===gn)return i.UNSIGNED_BYTE;if(n===El)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Tl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Zu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===La)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Ku)return i.BYTE;if(n===Ju)return i.SHORT;if(n===Fr)return i.UNSIGNED_SHORT;if(n===bl)return i.INT;if(n===Gn)return i.UNSIGNED_INT;if(n===sn)return i.FLOAT;if(n===zt)return i.HALF_FLOAT;if(n===ju)return i.ALPHA;if(n===Ba)return i.RGB;if(n===In)return i.RGBA;if(n===xi)return i.DEPTH_COMPONENT;if(n===Ei)return i.DEPTH_STENCIL;if(n===Gs)return i.RED;if(n===Rl)return i.RED_INTEGER;if(n===fs)return i.RG;if(n===Cl)return i.RG_INTEGER;if(n===Pl)return i.RGBA_INTEGER;if(n===Na||n===Fa||n===Ua||n===Oa)if(a===yt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Na)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Fa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ua)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Oa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Na)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Fa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ua)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Oa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Il||n===Dl||n===Ll||n===Bl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Il)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Dl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ll)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Bl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Nl||n===Fl||n===Ul||n===Ol||n===Hl||n===Ha||n===zl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Nl||n===Fl)return a===yt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ul)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Ol)return r.COMPRESSED_R11_EAC;if(n===Hl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ha)return r.COMPRESSED_RG11_EAC;if(n===zl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===kl||n===Gl||n===Vl||n===Wl||n===Xl||n===Ql||n===Yl||n===ql||n===Kl||n===Jl||n===Zl||n===jl||n===$l||n===ec)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===kl)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Gl)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Vl)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Wl)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Xl)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ql)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Yl)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ql)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Kl)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Jl)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Zl)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===jl)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===$l)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ec)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===tc||n===nc||n===ic)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===tc)return a===yt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===nc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ic)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===sc||n===rc||n===za||n===ac)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===sc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===rc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===za)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ac)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ks?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var R_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,C_=`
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

}`,yh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new xa(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Yt({vertexShader:R_,fragmentShader:C_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Bt(new Gi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Mh=class extends vi{constructor(e,t){super();let n=this,s=null,r=1,a=null,l="local-floor",o=1,c=null,u=null,f=null,h=null,p=null,g=null,v=typeof XRWebGLBinding<"u",m=new yh,x={},y=t.getContextAttributes(),b=null,S=null,T=[],E=[],d=new Ne,_=null,I=null,P=new Vt;P.viewport=new $e;let L=new Vt;L.viewport=new $e;let H=[P,L],B=new yl,O=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ee){let ne=T[ee];return ne===void 0&&(ne=new yr,T[ee]=ne),ne.getTargetRaySpace()},this.getControllerGrip=function(ee){let ne=T[ee];return ne===void 0&&(ne=new yr,T[ee]=ne),ne.getGripSpace()},this.getHand=function(ee){let ne=T[ee];return ne===void 0&&(ne=new yr,T[ee]=ne),ne.getHandSpace()};function V(ee){let ne=E.indexOf(ee.inputSource);if(ne===-1)return;let le=T[ne];le!==void 0&&(le.update(ee.inputSource,ee.frame,c||a),le.dispatchEvent({type:ee.type,data:ee.inputSource}))}function W(){s.removeEventListener("select",V),s.removeEventListener("selectstart",V),s.removeEventListener("selectend",V),s.removeEventListener("squeeze",V),s.removeEventListener("squeezestart",V),s.removeEventListener("squeezeend",V),s.removeEventListener("end",W),s.removeEventListener("inputsourceschange",j);for(let ee=0;ee<T.length;ee++){let ne=E[ee];ne!==null&&(E[ee]=null,T[ee].disconnect(ne))}O=null,G=null,m.reset();for(let ee in x)delete x[ee];if(e.setRenderTarget(b),p=null,h=null,f=null,s=null,S=null,Pe.stop(),n.isPresenting=!1,e.setPixelRatio(_),e.setSize(d.width,d.height,!1),I!==null){let ee=I.camera;ee.fov=I.fov,ee.zoom=I.zoom,ee.updateProjectionMatrix(),I=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ee){r=ee,n.isPresenting===!0&&ze("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ee){l=ee,n.isPresenting===!0&&ze("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(ee){c=ee},this.getBaseLayer=function(){return h!==null?h:p},this.getBinding=function(){return f===null&&v&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(ee){if(s=ee,s!==null){if(b=e.getRenderTarget(),s.addEventListener("select",V),s.addEventListener("selectstart",V),s.addEventListener("selectend",V),s.addEventListener("squeeze",V),s.addEventListener("squeezestart",V),s.addEventListener("squeezeend",V),s.addEventListener("end",W),s.addEventListener("inputsourceschange",j),y.xrCompatible!==!0&&await t.makeXRCompatible(),_=e.getPixelRatio(),e.getSize(d),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let le=null,Ie=null,xe=null;y.depth&&(xe=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,le=y.stencil?Ei:xi,Ie=y.stencil?ks:Gn);let re={colorFormat:t.RGBA8,depthFormat:xe,scaleFactor:r};f=this.getBinding(),h=f.createProjectionLayer(re),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),S=new Wt(h.textureWidth,h.textureHeight,{format:In,type:gn,depthTexture:new li(h.textureWidth,h.textureHeight,Ie,void 0,void 0,void 0,void 0,void 0,void 0,le),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let le={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,le),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new Wt(p.framebufferWidth,p.framebufferHeight,{format:In,type:gn,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(o),c=null,a=await s.requestReferenceSpace(l),Pe.setContext(s),Pe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function j(ee){for(let ne=0;ne<ee.removed.length;ne++){let le=ee.removed[ne],Ie=E.indexOf(le);Ie>=0&&(E[Ie]=null,T[Ie].disconnect(le))}for(let ne=0;ne<ee.added.length;ne++){let le=ee.added[ne],Ie=E.indexOf(le);if(Ie===-1){for(let re=0;re<T.length;re++)if(re>=E.length){E.push(le),Ie=re;break}else if(E[re]===null){E[re]=le,Ie=re;break}if(Ie===-1)break}let xe=T[Ie];xe&&xe.connect(le)}}function z(ee,ne){ne===null?ee.matrixWorld.copy(ee.matrix):ee.matrixWorld.multiplyMatrices(ne.matrixWorld,ee.matrix),ee.matrixWorldInverse.copy(ee.matrixWorld).invert()}this.updateCamera=function(ee){if(s===null)return;let ne=ee.near,le=ee.far;m.texture!==null&&(m.depthNear>0&&(ne=m.depthNear),m.depthFar>0&&(le=m.depthFar)),B.near=L.near=P.near=ne,B.far=L.far=P.far=le,(O!==B.near||G!==B.far)&&(s.updateRenderState({depthNear:B.near,depthFar:B.far}),O=B.near,G=B.far),B.layers.mask=ee.layers.mask|6,P.layers.mask=B.layers.mask&-5,L.layers.mask=B.layers.mask&-3;let Ie=ee.parent,xe=B.cameras;z(B,Ie);for(let re=0;re<xe.length;re++)z(xe[re],Ie);B.projectionMatrix.copy(P.projectionMatrix),B.projectionMatrixInverse.copy(P.projectionMatrixInverse),I===null&&ee.isPerspectiveCamera&&(I={camera:ee,fov:ee.fov,zoom:ee.zoom}),q(ee,B,Ie)};function q(ee,ne,le){le===null?ee.matrix.copy(ne.matrixWorld):(ee.matrix.copy(le.matrixWorld),ee.matrix.invert(),ee.matrix.multiply(ne.matrixWorld)),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.updateMatrixWorld(!0),ee.projectionMatrix.copy(ne.projectionMatrix),ee.projectionMatrixInverse.copy(ne.projectionMatrixInverse),ee.isPerspectiveCamera&&(ee.fov=Rs*2*Math.atan(1/ee.projectionMatrix.elements[5]),ee.zoom=1)}this.getCamera=function(){return B},this.getFoveation=function(){if(!(h===null&&p===null))return o},this.setFoveation=function(ee){o=ee,h!==null&&(h.fixedFoveation=ee),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=ee)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(B)},this.getCameraTexture=function(ee){return x[ee]};let ce=null;function me(ee,ne){if(u=ne.getViewerPose(c||a),g=ne,u!==null){let le=u.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let Ie=!1;le.length!==B.cameras.length&&(B.cameras.length=0,Ie=!0);for(let Te=0;Te<le.length;Te++){let Ve=le[Te],ht=null;if(p!==null)ht=p.getViewport(Ve);else{let gt=f.getViewSubImage(h,Ve);ht=gt.viewport,Te===0&&(e.setRenderTargetTextures(S,gt.colorTexture,gt.depthStencilTexture),e.setRenderTarget(S))}let Xe=H[Te];Xe===void 0&&(Xe=new Vt,Xe.layers.enable(Te),Xe.viewport=new $e,H[Te]=Xe),Xe.matrix.fromArray(Ve.transform.matrix),Xe.matrix.decompose(Xe.position,Xe.quaternion,Xe.scale),Xe.projectionMatrix.fromArray(Ve.projectionMatrix),Xe.projectionMatrixInverse.copy(Xe.projectionMatrix).invert(),Xe.viewport.set(ht.x,ht.y,ht.width,ht.height),Te===0&&(B.matrix.copy(Xe.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale)),Ie===!0&&B.cameras.push(Xe)}let xe=s.enabledFeatures;if(xe&&xe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){f=n.getBinding();let Te=f.getDepthInformation(le[0]);Te&&Te.isValid&&Te.texture&&m.init(Te,s.renderState)}if(xe&&xe.includes("camera-access")&&v){e.state.unbindTexture(),f=n.getBinding();for(let Te=0;Te<le.length;Te++){let Ve=le[Te].camera;if(Ve){let ht=x[Ve];ht||(ht=new xa,x[Ve]=ht);let Xe=f.getCameraImage(Ve);ht.sourceTexture=Xe}}}}for(let le=0;le<T.length;le++){let Ie=E[le],xe=T[le];Ie!==null&&xe!==void 0&&xe.update(Ie,ne,c||a)}ce&&ce(ee,ne),ne.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ne}),g=null}let Pe=new Pp;Pe.setAnimationLoop(me),this.setAnimationLoop=function(ee){ce=ee},this.dispose=function(){}}},P_=new Ge,zp=new Ke;zp.set(-1,0,0,0,1,0,0,0,1);function I_(i,e){function t(m,x){m.matrixAutoUpdate===!0&&m.updateMatrix(),x.value.copy(m.matrix)}function n(m,x){x.color.getRGB(m.fogColor.value,lh(i)),x.isFog?(m.fogNear.value=x.near,m.fogFar.value=x.far):x.isFogExp2&&(m.fogDensity.value=x.density)}function s(m,x,y,b,S){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?r(m,x):x.isMeshLambertMaterial?(r(m,x),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(r(m,x),f(m,x)):x.isMeshPhongMaterial?(r(m,x),u(m,x),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(r(m,x),h(m,x),x.isMeshPhysicalMaterial&&p(m,x,S)):x.isMeshMatcapMaterial?(r(m,x),g(m,x)):x.isMeshDepthMaterial?r(m,x):x.isMeshDistanceMaterial?(r(m,x),v(m,x)):x.isMeshNormalMaterial?r(m,x):x.isLineBasicMaterial?(a(m,x),x.isLineDashedMaterial&&l(m,x)):x.isPointsMaterial?o(m,x,y,b):x.isSpriteMaterial?c(m,x):x.isShadowMaterial?(m.color.value.copy(x.color),m.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(m,x){m.opacity.value=x.opacity,x.color&&m.diffuse.value.copy(x.color),x.emissive&&m.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(m.map.value=x.map,t(x.map,m.mapTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,t(x.alphaMap,m.alphaMapTransform)),x.bumpMap&&(m.bumpMap.value=x.bumpMap,t(x.bumpMap,m.bumpMapTransform),m.bumpScale.value=x.bumpScale,x.side===un&&(m.bumpScale.value*=-1)),x.normalMap&&(m.normalMap.value=x.normalMap,t(x.normalMap,m.normalMapTransform),m.normalScale.value.copy(x.normalScale),x.side===un&&m.normalScale.value.negate()),x.displacementMap&&(m.displacementMap.value=x.displacementMap,t(x.displacementMap,m.displacementMapTransform),m.displacementScale.value=x.displacementScale,m.displacementBias.value=x.displacementBias),x.emissiveMap&&(m.emissiveMap.value=x.emissiveMap,t(x.emissiveMap,m.emissiveMapTransform)),x.specularMap&&(m.specularMap.value=x.specularMap,t(x.specularMap,m.specularMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest);let y=e.get(x),b=y.envMap,S=y.envMapRotation;b&&(m.envMap.value=b,m.envMapRotation.value.setFromMatrix4(P_.makeRotationFromEuler(S)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(zp),m.reflectivity.value=x.reflectivity,m.ior.value=x.ior,m.refractionRatio.value=x.refractionRatio),x.lightMap&&(m.lightMap.value=x.lightMap,m.lightMapIntensity.value=x.lightMapIntensity,t(x.lightMap,m.lightMapTransform)),x.aoMap&&(m.aoMap.value=x.aoMap,m.aoMapIntensity.value=x.aoMapIntensity,t(x.aoMap,m.aoMapTransform))}function a(m,x){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,x.map&&(m.map.value=x.map,t(x.map,m.mapTransform))}function l(m,x){m.dashSize.value=x.dashSize,m.totalSize.value=x.dashSize+x.gapSize,m.scale.value=x.scale}function o(m,x,y,b){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,m.size.value=x.size*y,m.scale.value=b*.5,x.map&&(m.map.value=x.map,t(x.map,m.uvTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,t(x.alphaMap,m.alphaMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest)}function c(m,x){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,m.rotation.value=x.rotation,x.map&&(m.map.value=x.map,t(x.map,m.mapTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,t(x.alphaMap,m.alphaMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest)}function u(m,x){m.specular.value.copy(x.specular),m.shininess.value=Math.max(x.shininess,1e-4)}function f(m,x){x.gradientMap&&(m.gradientMap.value=x.gradientMap)}function h(m,x){m.metalness.value=x.metalness,x.metalnessMap&&(m.metalnessMap.value=x.metalnessMap,t(x.metalnessMap,m.metalnessMapTransform)),m.roughness.value=x.roughness,x.roughnessMap&&(m.roughnessMap.value=x.roughnessMap,t(x.roughnessMap,m.roughnessMapTransform)),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)}function p(m,x,y){m.ior.value=x.ior,x.diffuseRoughness>0&&(m.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=x.diffuseRoughnessMap,t(x.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),x.sheen>0&&(m.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),m.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(m.sheenColorMap.value=x.sheenColorMap,t(x.sheenColorMap,m.sheenColorMapTransform)),x.sheenRoughnessMap&&(m.sheenRoughnessMap.value=x.sheenRoughnessMap,t(x.sheenRoughnessMap,m.sheenRoughnessMapTransform))),x.clearcoat>0&&(m.clearcoat.value=x.clearcoat,m.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(m.clearcoatMap.value=x.clearcoatMap,t(x.clearcoatMap,m.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,t(x.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(m.clearcoatNormalMap.value=x.clearcoatNormalMap,t(x.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===un&&m.clearcoatNormalScale.value.negate())),x.dispersion>0&&(m.dispersion.value=x.dispersion),x.retroreflectivity>0&&(m.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(m.iridescence.value=x.iridescence,m.iridescenceIOR.value=x.iridescenceIOR,m.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(m.iridescenceMap.value=x.iridescenceMap,t(x.iridescenceMap,m.iridescenceMapTransform)),x.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=x.iridescenceThicknessMap,t(x.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),x.transmission>0&&(m.transmission.value=x.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),x.transmissionMap&&(m.transmissionMap.value=x.transmissionMap,t(x.transmissionMap,m.transmissionMapTransform)),m.thickness.value=x.thickness,x.thicknessMap&&(m.thicknessMap.value=x.thicknessMap,t(x.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=x.attenuationDistance,m.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(m.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(m.anisotropyMap.value=x.anisotropyMap,t(x.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=x.specularIntensity,m.specularColor.value.copy(x.specularColor),x.specularColorMap&&(m.specularColorMap.value=x.specularColorMap,t(x.specularColorMap,m.specularColorMapTransform)),x.specularIntensityMap&&(m.specularIntensityMap.value=x.specularIntensityMap,t(x.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,x){x.matcap&&(m.matcap.value=x.matcap)}function v(m,x){let y=e.get(x).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function D_(i,e,t,n){let s={},r={};function a(y,b){let S=b.program;n.uniformBlockBinding(y,S,s[y.id])}function l(y,b){let S=s[y.id];S===void 0&&(g(y),S=o(y),s[y.id]=S,y.addEventListener("dispose",m));let T=b.program;n.updateUBOMapping(y,T);let E=e.render.frame;r[y.id]!==E&&(c(y),r[y.id]=E)}function o(y){let b=i.createBuffer(),S=y.__size,T=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,S,T),i.bindBuffer(i.UNIFORM_BUFFER,null),b}function c(y){let b=s[y.id],S=y.uniforms,T=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let E=0,d=S.length;E<d;E++){let _=S[E];if(Array.isArray(_))for(let I=0,P=_.length;I<P;I++)u(_[I],E,I,T);else u(_,E,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(y,b,S,T){if(h(y,b,S,T)===!0){let E=y.__offset,d=y.value;if(Array.isArray(d)){let _=0;for(let I=0;I<d.length;I++){let P=d[I],L=v(P,!0);f(P,y.__data,_),_+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else f(d,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,E,y.__data)}}function f(y,b,S){typeof y=="number"||typeof y=="boolean"?b[S]=y:y.isMatrix3?(b[S]=y.elements[0],b[S+1]=y.elements[1],b[S+2]=y.elements[2],b[S+3]=0,b[S+4]=y.elements[3],b[S+5]=y.elements[4],b[S+6]=y.elements[5],b[S+7]=0,b[S+8]=y.elements[6],b[S+9]=y.elements[7],b[S+10]=y.elements[8],b[S+11]=0):ArrayBuffer.isView(y)?b.set(y.subarray(0,b.length-S),S):y.toArray(b,S)}function h(y,b,S,T){let E=y.value,d=b+"_"+S;if(Array.isArray(E)){T[d]===void 0&&(T[d]=[]);let _=T[d],I=!1;for(let P=0;P<E.length;P++)p(E[P],_,P)===!0&&(I=!0);return I}return p(E,T,d)}function p(y,b,S){if(b[S]===void 0)return typeof y=="number"||typeof y=="boolean"?b[S]=y:ArrayBuffer.isView(y)?b[S]=y.slice():b[S]=y.clone(),!0;{let T=b[S];if(typeof y=="number"||typeof y=="boolean"){if(T!==y)return b[S]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(T.equals(y)===!1)return T.copy(y),!0}}return!1}function g(y){let b=y.uniforms,S=0,T=16;for(let d=0,_=b.length;d<_;d++){let I=Array.isArray(b[d])?b[d]:[b[d]];for(let P=0,L=I.length;P<L;P++){let H=I[P],B=Array.isArray(H.value)?H.value:[H.value],O=Array.isArray(b[d])||Array.isArray(H.value),G=S;for(let W=0,j=B.length;W<j;W++){let z=B[W],q=v(z,O),ce=S%T,me=ce%q.boundary,Pe=ce+me;S+=me,Pe!==0&&T-Pe<q.storage&&(S+=T-Pe),W===0&&(G=S),S+=q.storage}let V=H.type==="int"?Int32Array:H.type==="uint"?Uint32Array:Float32Array;H.__data=new V((S-G)/Float32Array.BYTES_PER_ELEMENT),H.__offset=G}}let E=S%T;return E>0&&(S+=T-E),y.__size=S,y.__cache={},this}function v(y,b){let S={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(S.boundary=4,S.storage=4):y.isVector2?(S.boundary=8,S.storage=8):y.isVector3||y.isColor?(S.boundary=16,S.storage=12):y.isVector4?(S.boundary=16,S.storage=16):y.isMatrix3?(S.boundary=16,S.storage=48):y.isMatrix4?(S.boundary=16,S.storage=64):y.isTexture?ze("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(S.boundary=16,S.storage=y.byteLength):ze("WebGLRenderer: Unsupported uniform value type.",y),b===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function m(y){let b=y.target;b.removeEventListener("dispose",m),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function x(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:a,update:l,dispose:x}}var L_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ri=null;function B_(){return Ri===null&&(Ri=new En(L_,16,16,fs,zt),Ri.name="DFG_LUT",Ri.minFilter=_t,Ri.magFilter=_t,Ri.wrapS=Cn,Ri.wrapT=Cn,Ri.generateMipmaps=!1,Ri.needsUpdate=!0),Ri}var dc=class{constructor(e={}){let{canvas:t=tp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:l=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:h=!1,outputBufferType:p=gn}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;let v=p,m=new Set([Pl,Cl,Rl]),x=new Set([gn,Gn,Fr,ks,El,Tl]),y=new Uint32Array(4),b=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[],intensity:[]},T=null,E=null,d=[],_=[],I=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=bi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,L=!1,H=null,B=null,O=null,G=null;this._outputColorSpace=Ht;let V=0,W=0,j=null,z=-1,q=null,ce=new $e,me=new $e,Pe=null,ee=new Ue(0),ne=0,le=t.width,Ie=t.height,xe=1,re=null,et=null,Te=new $e(0,0,le,Ie),Ve=new $e(0,0,le,Ie),ht=!1,Xe=new yi,gt=new ol,je=!1,Pt=!1,pt=new Ge,ln=new N,Ft=new $e,Ot={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Xt=!1;function k(){return j===null?xe:1}let R=n;function K(w,F){return t.getContext(w,F)}let oe,Ae,Z,Oe,ge,X,C,M,U,ae,$,pe,de,te,ie,_e,De,D,se,he,ve,Se,we;try{let w={alpha:!0,depth:s,stencil:r,antialias:l,premultipliedAlpha:o,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",nt,!1),t.addEventListener("webglcontextrestored",He,!1),t.addEventListener("webglcontextcreationerror",be,!1),R===null){let F="webgl2";if(R=K(F,w),R===null)throw K(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Qe()}catch(w){throw t.removeEventListener("webglcontextlost",nt,!1),t.removeEventListener("webglcontextrestored",He,!1),t.removeEventListener("webglcontextcreationerror",be,!1),We("WebGLRenderer: "+w.message),w}function Qe(){oe=new Xv(R),oe.init(),ve=new T_(R,oe),Ae=new Bv(R,oe,e,ve),Z=new b_(R,oe),Ae.reversedDepthBuffer&&h&&Z.buffers.depth.setReversed(!0),B=R.createFramebuffer(),O=R.createFramebuffer(),G=R.createFramebuffer(),Oe=new qv(R),ge=new h_,X=new E_(R,oe,Z,ge,Ae,ve,Oe),C=new Wv(P),M=new Y0(R),Se=new Dv(R,M),U=new Qv(R,M,Oe,Se),ae=new Jv(R,U,M,Se,Oe),D=new Kv(R,Ae,X),ie=new Nv(ge),$=new u_(P,C,oe,Ae,Se,ie),pe=new I_(P,ge),de=new d_,te=new A_(oe),De=new Iv(P,C,Z,ae,g,o),_e=new w_(P,ae,Ae),we=new D_(R,Oe,Ae,Z),se=new Lv(R,oe,Oe),he=new Yv(R,oe,Oe),Oe.programs=$.programs,P.capabilities=Ae,P.extensions=oe,P.properties=ge,P.renderLists=de,P.shadowMap=_e,P.state=Z,P.info=Oe}v!==gn&&(I=new jv(v,t.width,t.height,l,s,r));let fe=new Mh(P,R);this.xr=fe,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){let w=oe.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=oe.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return xe},this.setPixelRatio=function(w){w===void 0||w===xe||(xe=w,this.setSize(le,Ie,!1))},this.getSize=function(w){return w.set(le,Ie)},this.setSize=function(w,F,J=!0){if(fe.isPresenting){ze("WebGLRenderer: Can't change size while VR device is presenting.");return}le=w,Ie=F,t.width=Math.floor(w*xe),t.height=Math.floor(F*xe),J===!0&&(t.style.width=w+"px",t.style.height=F+"px"),I!==null&&I.setSize(t.width,t.height),this.setViewport(0,0,w,F)},this.getDrawingBufferSize=function(w){return w.set(le*xe,Ie*xe).floor()},this.setDrawingBufferSize=function(w,F,J){le=w,Ie=F,xe=J,t.width=Math.floor(w*J),t.height=Math.floor(F*J),I!==null&&I.setSize(t.width,t.height),this.setViewport(0,0,w,F)},this.setEffects=function(w){if(v===gn){We("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let F=0;F<w.length;F++)if(w[F].isOutputPass===!0){ze("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(ce)},this.getViewport=function(w){return w.copy(Te)},this.setViewport=function(w,F,J,Q){w.isVector4?Te.set(w.x,w.y,w.z,w.w):Te.set(w,F,J,Q),Z.viewport(ce.copy(Te).multiplyScalar(k()).round())},this.getScissor=function(w){return w.copy(Ve)},this.setScissor=function(w,F,J,Q){w.isVector4?Ve.set(w.x,w.y,w.z,w.w):Ve.set(w,F,J,Q),Z.scissor(me.copy(Ve).multiplyScalar(k()).round())},this.getScissorTest=function(){return ht},this.setScissorTest=function(w){Z.setScissorTest(ht=w)},this.setOpaqueSort=function(w){re=w},this.setTransparentSort=function(w){et=w},this.getClearColor=function(w){return w.copy(De.getClearColor())},this.setClearColor=function(){De.setClearColor(...arguments)},this.getClearAlpha=function(){return De.getClearAlpha()},this.setClearAlpha=function(){De.setClearAlpha(...arguments)},this.clear=function(w=!0,F=!0,J=!0){let Q=0;if(w){let Y=!1;if(j!==null){let ye=j.texture.format;Y=m.has(ye)}if(Y){let ye=j.texture.type,Le=x.has(ye),Me=De.getClearColor(),Re=De.getClearAlpha(),ke=Me.r,Ye=Me.g,ft=Me.b;Le?(y[0]=ke,y[1]=Ye,y[2]=ft,y[3]=Re,R.clearBufferuiv(R.COLOR,0,y)):(b[0]=ke,b[1]=Ye,b[2]=ft,b[3]=Re,R.clearBufferiv(R.COLOR,0,b))}else Q|=R.COLOR_BUFFER_BIT}F&&(Q|=R.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),J&&(Q|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Q!==0&&R.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),H=w},this.dispose=function(){t.removeEventListener("webglcontextlost",nt,!1),t.removeEventListener("webglcontextrestored",He,!1),t.removeEventListener("webglcontextcreationerror",be,!1),I!==null&&I.dispose(),De.dispose(),de.dispose(),te.dispose(),X.dispose(),ge.dispose(),C.dispose(),ae.dispose(),U.dispose(),Se.dispose(),we.dispose(),$.dispose(),fe.dispose(),fe.removeEventListener("sessionstart",bf),fe.removeEventListener("sessionend",Ef),vs.stop()};function nt(w){w.preventDefault(),oa("WebGLRenderer: Context Lost."),L=!0}function He(){oa("WebGLRenderer: Context Restored."),L=!1;let w=Oe.autoReset,F=_e.enabled,J=_e.autoUpdate,Q=_e.needsUpdate,Y=_e.type;Qe(),Oe.autoReset=w,_e.enabled=F,_e.autoUpdate=J,_e.needsUpdate=Q,_e.type=Y}function be(w){We("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function rt(w){let F=w.target;F.removeEventListener("dispose",rt),kt(F)}function kt(w){ni(w),ge.remove(w)}function ni(w){let F=ge.get(w).programs;F!==void 0&&(F.forEach(function(J){$.releaseProgram(J)}),(w.isShaderMaterial||w.isNodeMaterial)&&$.releaseShaderCache(w))}this.renderBufferDirect=function(w,F,J,Q,Y,ye){F===null&&(F=Ot);let Le=Y.isMesh&&Y.matrixWorld.determinantAffine()<0,Me=Um(w,F,J,Q,Y);Z.setMaterial(Q,Le);let Re=J.index,ke=1;if(Q.wireframe===!0){if(Re=U.getWireframeAttribute(J),Re===void 0)return;ke=2}let Ye=J.drawRange,ft=J.attributes.position,Fe=Ye.start*ke,ut=(Ye.start+Ye.count)*ke;ye!==null&&(Fe=Math.max(Fe,ye.start*ke),ut=Math.min(ut,(ye.start+ye.count)*ke)),Re!==null?(Fe=Math.max(Fe,0),ut=Math.min(ut,Re.count)):ft!=null&&(Fe=Math.max(Fe,0),ut=Math.min(ut,ft.count));let Ut=ut-Fe;if(Ut<0||Ut===1/0)return;Se.setup(Y,Q,Me,J,Re);let Ct,Tt=se;if(Re!==null&&(Ct=M.get(Re),Tt=he,Tt.setIndex(Ct)),Y.isMesh)Q.wireframe===!0?(Z.setLineWidth(Q.wireframeLinewidth*k()),Tt.setMode(R.LINES)):Tt.setMode(R.TRIANGLES);else if(Y.isLine){let fn=Q.linewidth;fn===void 0&&(fn=1),Z.setLineWidth(fn*k()),Y.isLineSegments?Tt.setMode(R.LINES):Y.isLineLoop?Tt.setMode(R.LINE_LOOP):Tt.setMode(R.LINE_STRIP)}else Y.isPoints?Tt.setMode(R.POINTS):Y.isSprite&&Tt.setMode(R.TRIANGLES);if(Y.isBatchedMesh)if(oe.get("WEBGL_multi_draw"))Tt.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{let fn=Y._multiDrawStarts,Be=Y._multiDrawCounts,Mn=Y._multiDrawCount,xt=Re?M.get(Re).bytesPerElement:1,As=ge.get(Q).currentProgram.getUniforms();for(let dn=0;dn<Mn;dn++)As.setValue(R,"_gl_DrawID",dn),Tt.render(fn[dn]/xt,Be[dn])}else if(Y.isInstancedMesh)Tt.renderInstances(Fe,Ut,Y.count);else if(J.isInstancedBufferGeometry){let fn=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,Be=Math.min(J.instanceCount,fn);Tt.renderInstances(Fe,Ut,Be)}else Tt.render(Fe,Ut)};function wf(w,F,J,Q){H!==null&&w.isNodeMaterial&&H.setObject(Q,w),je===!0&&ie.setState(w,J,!1),w.transparent===!0&&w.side===Lt&&w.forceSinglePass===!1?(w.side=un,w.needsUpdate=!0,Yr(w,F,Q),w.side=wi,w.needsUpdate=!0,Yr(w,F,Q),w.side=Lt):Yr(w,F,Q)}this.compile=function(w,F,J=null){J===null&&(J=w),H!==null&&H.renderStart(w,F,J),E=te.get(J),E.init(F),_.push(E),J.traverseVisible(function(Y){Y.isLight&&Y.layers.test(F.layers)&&(E.pushLight(Y),Y.castShadow&&E.pushShadow(Y))}),w!==J&&w.traverseVisible(function(Y){Y.isLight&&Y.layers.test(F.layers)&&(E.pushLight(Y),Y.castShadow&&E.pushShadow(Y))}),E.setupLights(),H!==null&&H.updateLights(E.state.lightsArray),Pt=this.localClippingEnabled,je=ie.init(this.clippingPlanes,Pt),je===!0&&ie.setGlobalState(this.clippingPlanes,F),H!==null&&_e.render(E.state.shadowsArray,J,F);let Q=new Set;return w.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let ye=Y.material;if(ye)if(Array.isArray(ye))for(let Le=0;Le<ye.length;Le++){let Me=ye[Le];wf(Me,J,F,Y),Q.add(Me)}else wf(ye,J,F,Y),Q.add(ye)}),E=_.pop(),H!==null&&H.renderEnd(),Q},this.compileAsync=function(w,F,J=null){let Q=this.compile(w,F,J);return new Promise(Y=>{function ye(){if(Q.forEach(function(Le){let Re=ge.get(Le).currentProgram;(Re===void 0||Re.isReady())&&Q.delete(Le)}),Q.size===0){Y(w);return}setTimeout(ye,10)}oe.get("KHR_parallel_shader_compile")!==null?ye():setTimeout(ye,10)})};let $c=null;function Nm(w){$c&&$c(w)}function bf(){vs.stop()}function Ef(){vs.start()}let vs=new Pp;vs.setAnimationLoop(Nm),typeof self<"u"&&vs.setContext(self),this.setAnimationLoop=function(w){$c=w,fe.setAnimationLoop(w),w===null?vs.stop():vs.start()},fe.addEventListener("sessionstart",bf),fe.addEventListener("sessionend",Ef),this.render=function(w,F){if(F!==void 0&&F.isCamera!==!0){We("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;H!==null&&H.renderStart(w,F);let J=fe.enabled===!0&&fe.isPresenting===!0,Q=I!==null&&(j===null||J)&&I.begin(P,j);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),fe.enabled===!0&&fe.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(fe.cameraAutoUpdate===!0&&fe.updateCamera(F),F=fe.getCamera()),w.isScene===!0&&w.onBeforeRender(P,w,F,j),E=te.get(w,_.length),E.init(F),E.state.textureUnits=X.getTextureUnits(),_.push(E),pt.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),F.isArrayCamera?gt.setFromArrayCamera(F):Xe.setFromProjectionMatrix(pt,Yn,F.reversedDepth),Pt=this.localClippingEnabled,je=ie.init(this.clippingPlanes,Pt),T=de.get(w,d.length),T.init(),d.push(T),this.info.render.frame++,fe.enabled===!0&&fe.isPresenting===!0){let Le=P.xr.getDepthSensingMesh();Le!==null&&eu(Le,F,-1/0,P.sortObjects)}eu(w,F,0,P.sortObjects),T.finish(),H!==null&&H.updateLights(E.state.lightsArray),P.sortObjects===!0&&T.sort(re,et),Xt=fe.enabled===!1||fe.isPresenting===!1||fe.hasDepthSensing()===!1,Xt&&De.addToRenderList(T,w),this.info.autoReset===!0&&this.info.reset(),je===!0&&ie.beginShadows();let Y=E.state.shadowsArray;if(_e.render(Y,w,F),je===!0&&ie.endShadows(),(Q&&I.hasRenderPass())===!1){let Le=T.opaque,Me=T.transmissive;if(E.setupLights(),F.isArrayCamera){let Re=F.cameras;if(Me.length>0)for(let ke=0,Ye=Re.length;ke<Ye;ke++){let ft=Re[ke];Rf(Le,Me,w,ft)}Xt&&De.render(w);for(let ke=0,Ye=Re.length;ke<Ye;ke++){let ft=Re[ke];Tf(T,w,ft,ft.viewport)}}else Me.length>0&&Rf(Le,Me,w,F),Xt&&De.render(w),Tf(T,w,F)}j!==null&&W===0&&(X.updateMultisampleRenderTarget(j),X.updateRenderTargetMipmap(j)),Q&&I.end(P),w.isScene===!0&&w.onAfterRender(P,w,F),Se.resetDefaultState(),z=-1,q=null,_.pop(),_.length>0?(E=_[_.length-1],X.setTextureUnits(E.state.textureUnits),je===!0&&ie.setGlobalState(P.clippingPlanes,E.state.camera)):E=null,d.pop(),d.length>0?T=d[d.length-1]:T=null,H!==null&&H.renderEnd()};function eu(w,F,J,Q){if(w.visible===!1)return;if(w.layers.test(F.layers)){if(w.isGroup)J=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(F);else if(w.isLight)E.pushLight(w),w.castShadow&&E.pushShadow(w);else if(w.isSprite){let Le=F.isArrayCamera?gt:Xe;if(!w.frustumCulled||w.intersectsFrustum(Le)){Q&&Ft.setFromMatrixPosition(w.matrixWorld).applyMatrix4(pt);let Me=ae.update(w),Re=w.material;Re.visible&&T.push(w,Me,Re,J,Ft.z,null,F)}}else if(w.isMesh||w.isLine||w.isPoints){let Le=F.isArrayCamera?gt:Xe;if(!w.frustumCulled||w.intersectsFrustum(Le)){let Me=ae.update(w),Re=w.material;if(Q&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Ft.copy(w.boundingSphere.center)):(Me.boundingSphere===null&&Me.computeBoundingSphere(),Ft.copy(Me.boundingSphere.center)),Ft.applyMatrix4(w.matrixWorld).applyMatrix4(pt)),Array.isArray(Re)){let ke=Me.groups;for(let Ye=0,ft=ke.length;Ye<ft;Ye++){let Fe=ke[Ye],ut=Re[Fe.materialIndex];ut&&ut.visible&&T.push(w,Me,ut,J,Ft.z,Fe,F)}}else Re.visible&&T.push(w,Me,Re,J,Ft.z,null,F)}}}let ye=w.children;for(let Le=0,Me=ye.length;Le<Me;Le++)eu(ye[Le],F,J,Q)}function Tf(w,F,J,Q){let{opaque:Y,transmissive:ye,transparent:Le}=w;E.setupLightsView(J),je===!0&&ie.setGlobalState(P.clippingPlanes,J),Q&&Z.viewport(ce.copy(Q)),Y.length>0&&xo(Y,F,J),ye.length>0&&xo(ye,F,J),Le.length>0&&xo(Le,F,J),Z.buffers.depth.setTest(!0),Z.buffers.depth.setMask(!0),Z.buffers.color.setMask(!0),Z.setPolygonOffset(!1)}function Rf(w,F,J,Q){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[Q.id]===void 0){let Fe=oe.has("EXT_color_buffer_half_float")||oe.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[Q.id]=new Wt(1,1,{generateMipmaps:!0,type:Fe?zt:gn,minFilter:kn,samples:Math.max(4,Ae.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:at.workingColorSpace})}let ye=E.state.transmissionRenderTarget[Q.id],Le=Q.viewport||ce;ye.setSize(Le.z*P.transmissionResolutionScale,Le.w*P.transmissionResolutionScale);let Me=P.getRenderTarget(),Re=P.getActiveCubeFace(),ke=P.getActiveMipmapLevel();P.setRenderTarget(ye),P.getClearColor(ee),ne=P.getClearAlpha(),ne<1&&P.setClearColor(16777215,.5),P.clear(),Xt&&De.render(J);let Ye=P.toneMapping;P.toneMapping=bi;let ft=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),E.setupLightsView(Q),je===!0&&ie.setGlobalState(P.clippingPlanes,Q),xo(w,J,Q),X.updateMultisampleRenderTarget(ye),X.updateRenderTargetMipmap(ye),oe.has("WEBGL_multisampled_render_to_texture")===!1){let Fe=!1;for(let ut=0,Ut=F.length;ut<Ut;ut++){let Ct=F[ut],{object:Tt,geometry:fn,material:Be,group:Mn}=Ct;if(Be.side===Lt&&Tt.layers.test(Q.layers)){let xt=Be.side;Be.side=un,Be.needsUpdate=!0,Cf(Tt,J,Q,fn,Be,Mn),Be.side=xt,Be.needsUpdate=!0,Fe=!0}}Fe===!0&&(X.updateMultisampleRenderTarget(ye),X.updateRenderTargetMipmap(ye))}P.setRenderTarget(Me,Re,ke),P.setClearColor(ee,ne),ft!==void 0&&(Q.viewport=ft),P.toneMapping=Ye}function xo(w,F,J){let Q=F.isScene===!0?F.overrideMaterial:null;for(let Y=0,ye=w.length;Y<ye;Y++){let Le=w[Y],{object:Me,geometry:Re,group:ke}=Le,Ye=Le.material;Ye.allowOverride===!0&&Q!==null&&(Ye=Q),Me.layers.test(J.layers)&&Cf(Me,F,J,Re,Ye,ke)}}function Cf(w,F,J,Q,Y,ye){H!==null&&Y.isNodeMaterial&&H.setObject(w,Y),w.onBeforeRender(P,F,J,Q,Y,ye),w.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),Y.onBeforeRender(P,F,J,Q,w,ye),Y.transparent===!0&&Y.side===Lt&&Y.forceSinglePass===!1?(Y.side=un,Y.needsUpdate=!0,P.renderBufferDirect(J,F,Q,Y,w,ye),Y.side=wi,Y.needsUpdate=!0,P.renderBufferDirect(J,F,Q,Y,w,ye),Y.side=Lt):P.renderBufferDirect(J,F,Q,Y,w,ye),w.onAfterRender(P,F,J,Q,Y,ye)}function Pf(w){let F=0;for(let J of w)J.texture!==null&&F++;return F}function Yr(w,F,J){F.isScene!==!0&&(F=Ot);let Q=ge.get(w),Y=E.state.lights,ye=E.state.shadowsArray,Le=Y.state.version,Me=$.getParameters(w,Y.state,ye,F,J,E.state.lightProbeGridArray),Re=$.getProgramCacheKey(Me),ke=Q.programs;Q.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?F.environment:null,Q.fog=F.fog;let Ye=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;Q.envMap=C.get(w.envMap||Q.environment,Ye),Q.envMapRotation=Q.environment!==null&&w.envMap===null?F.environmentRotation:w.envMapRotation,ke===void 0&&(w.addEventListener("dispose",rt),ke=new Map,Q.programs=ke,Q.programVariants=new Map);let ft=ke.get(Re);if(ft!==void 0){if(Q.currentProgram===ft&&Q.lightsStateVersion===Le)return Df(w,Me),ft}else Me.uniforms=$.getUniforms(w),H!==null&&w.isNodeMaterial&&H.build(w,J,Me),w.onBeforeCompile(Me,P),ft=$.acquireProgram(Me,Re),ke.set(Re,ft),Q.uniforms=Me.uniforms;let Fe=Q.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Fe.clippingPlanes=ie.uniform),Df(w,Me),Q.needsLights=Hm(w),Q.lightsStateVersion=Le,Q.needsLights&&(Fe.ambientLightColor.value=Y.state.ambient,Fe.sunLights.value=Y.state.sun,Fe.sunLightShadows.value=Y.state.sunShadow,Fe.directionalLights.value=Y.state.directional,Fe.directionalLightShadows.value=Y.state.directionalShadow,Fe.spotLights.value=Y.state.spot,Fe.spotLightShadows.value=Y.state.spotShadow,Fe.rectAreaLights.value=Y.state.rectArea,Fe.ltc_1.value=Y.state.rectAreaLTC1,Fe.ltc_2.value=Y.state.rectAreaLTC2,Fe.pointLights.value=Y.state.point,Fe.pointLightShadows.value=Y.state.pointShadow,Fe.hemisphereLights.value=Y.state.hemi,Fe.sunShadowMatrix.value=Y.state.sunShadowMatrix,Fe.sunShadowCascade.value=Y.state.sunShadowCascade,Fe.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,Fe.spotLightMatrix.value=Y.state.spotLightMatrix,Fe.spotLightMap.value=Y.state.spotLightMap,Fe.pointShadowMatrix.value=Y.state.pointShadowMatrix),Q.numLightProbeGrids=Pf(E.state.lightProbeGridArray),Q.currentProgram=ft,Q.uniformsList=null,ft}function Fm(w,F,J,Q,Y){let ye=ge.get(w),Le=ye.currentProgram.id+","+Q+","+Y,Me=ye.programVariants.get(Le);return Me===void 0?(Me=Yr(w,F,J),ye.programVariants.set(Le,Me)):(ye.currentProgram=Me,ye.uniformsList=null,ye.outputColorSpace=Q,ye.toneMapping=Y),Me}function If(w){if(w.uniformsList===null){let F=w.currentProgram.getUniforms();w.uniformsList=Hr.seqWithValue(F.seq,w.uniforms)}return w.uniformsList}function Df(w,F){let J=ge.get(w);J.outputColorSpace=F.outputColorSpace,J.batching=F.batching,J.batchingColor=F.batchingColor,J.instancing=F.instancing,J.instancingColor=F.instancingColor,J.instancingMorph=F.instancingMorph,J.skinning=F.skinning,J.morphTargets=F.morphTargets,J.morphNormals=F.morphNormals,J.morphColors=F.morphColors,J.morphTargetsCount=F.morphTargetsCount,J.numClippingPlanes=F.numClippingPlanes,J.numIntersection=F.numClipIntersection,J.vertexAlphas=F.vertexAlphas,J.vertexTangents=F.vertexTangents,J.toneMapping=F.toneMapping}function Um(w,F,J,Q,Y){F.isScene!==!0&&(F=Ot),X.resetTextureUnits();let ye=F.fog,Le=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial?F.environment:null,Me=j===null?P.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:at.workingColorSpace,Re=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial&&!Q.envMap||Q.isMeshPhongMaterial&&!Q.envMap,ke=C.get(Q.envMap||Le,Re),Ye=Q.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,ft=!!J.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),Fe=!!J.morphAttributes.position,ut=!!J.morphAttributes.normal,Ut=!!J.morphAttributes.color,Ct=bi;Q.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(Ct=P.toneMapping);let Tt=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,fn=Tt!==void 0?Tt.length:0,Be=ge.get(Q),Mn=E.state.lights;if(je===!0&&(Pt===!0||w!==q)){let It=w===q&&Q.id===z;ie.setState(Q,w,It)}let xt=!1,As=!1;Q.version===Be.__version?Be.needsLights&&Be.lightsStateVersion!==Mn.state.version||Y.isBatchedMesh&&Be.batching===!1||!Y.isBatchedMesh&&Be.batching===!0||Y.isBatchedMesh&&Be.batchingColor===!0&&Y._colorsTexture===null||Y.isBatchedMesh&&Be.batchingColor===!1&&Y._colorsTexture!==null||Y.isInstancedMesh&&Be.instancing===!1||!Y.isInstancedMesh&&Be.instancing===!0||Y.isSkinnedMesh&&Be.skinning===!1||!Y.isSkinnedMesh&&Be.skinning===!0||Y.isInstancedMesh&&Be.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&Be.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&Be.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&Be.instancingMorph===!1&&Y.morphTexture!==null||Be.envMap!==ke||Q.fog===!0&&Be.fog!==ye||Be.numClippingPlanes!==void 0&&(Be.numClippingPlanes!==ie.numPlanes||Be.numIntersection!==ie.numIntersection)||Be.vertexAlphas!==Ye||Be.vertexTangents!==ft||Be.morphTargets!==Fe||Be.morphNormals!==ut||Be.morphColors!==Ut||Be.morphTargetsCount!==fn||Be.numLightProbeGrids!==Pf(E.state.lightProbeGridArray)?xt=!0:(Be.outputColorSpace!==Me||Be.toneMapping!==Ct)&&(As=!0):(xt=!0,Be.__version=Q.version);let dn=Be.currentProgram;(xt===!0||As===!0)&&(dn=As===!0?Fm(Q,F,Y,Me,Ct):Yr(Q,F,Y),H&&Q.isNodeMaterial&&H.onUpdateProgram(Q,dn,Be));let vo=!1,ns=!1,_s=!1,mt=dn.getUniforms(),$t=Be.uniforms;if(Z.useProgram(dn.program)&&(vo=!0,ns=!0,_s=!0),Q.id!==z&&(z=Q.id,ns=!0),vo||q!==w){Z.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),mt.setValue(R,"projectionMatrix",w.projectionMatrix),mt.setValue(R,"viewMatrix",w.matrixWorldInverse);let Qt=mt.map.cameraPosition;Qt!==void 0&&Qt.setValue(R,ln.setFromMatrixPosition(w.matrixWorld)),Ae.logarithmicDepthBuffer&&mt.setValue(R,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&mt.setValue(R,"isOrthographic",w.isOrthographicCamera===!0),q!==w&&(q=w,ns=!0,_s=!0)}if(Be.needsLights&&(Mn.state.sunShadowMap.length>0&&mt.setValue(R,"sunShadowMap",Mn.state.sunShadowMap,X),Mn.state.directionalShadowMap.length>0&&mt.setValue(R,"directionalShadowMap",Mn.state.directionalShadowMap,X),Mn.state.spotShadowMap.length>0&&mt.setValue(R,"spotShadowMap",Mn.state.spotShadowMap,X),Mn.state.pointShadowMap.length>0&&mt.setValue(R,"pointShadowMap",Mn.state.pointShadowMap,X)),Y.isSkinnedMesh){mt.setOptional(R,Y,"bindMatrix"),mt.setOptional(R,Y,"bindMatrixInverse");let It=Y.skeleton;It&&(It.boneTexture===null&&It.computeBoneTexture(),mt.setValue(R,"boneTexture",It.boneTexture,X))}Y.isBatchedMesh&&(mt.setOptional(R,Y,"batchingTexture"),mt.setValue(R,"batchingTexture",Y._matricesTexture,X),mt.setOptional(R,Y,"batchingIdTexture"),mt.setValue(R,"batchingIdTexture",Y._indirectTexture,X),mt.setOptional(R,Y,"batchingColorTexture"),Y._colorsTexture!==null&&mt.setValue(R,"batchingColorTexture",Y._colorsTexture,X));let ii=J.morphAttributes;if((ii.position!==void 0||ii.normal!==void 0||ii.color!==void 0)&&D.update(Y,J,dn),(ns||Be.receiveShadow!==Y.receiveShadow)&&(Be.receiveShadow=Y.receiveShadow,mt.setValue(R,"receiveShadow",Y.receiveShadow)),(Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial)&&Q.envMap===null&&F.environment!==null&&($t.envMapIntensity.value=F.environmentIntensity),$t.dfgLUT!==void 0&&($t.dfgLUT.value=B_()),ns){if(mt.setValue(R,"toneMappingExposure",P.toneMappingExposure),Be.needsLights&&Om($t,_s),ye&&Q.fog===!0&&pe.refreshFogUniforms($t,ye),pe.refreshMaterialUniforms($t,Q,xe,Ie,E.state.transmissionRenderTarget[w.id]),Be.needsLights&&Be.numLightProbeGrids>0){let It=S,Qt=0;for(let di of E.state.lightProbeGridArray)di.texture!==null&&(It.textures[Qt]=di.texture,It.min[Qt]=di.boundingBox.min,It.max[Qt]=di.boundingBox.max,It.resolution[Qt]=di.resolution,It.intensity[Qt]=di.intensity,Qt++);for(let di in It)It[di].length=Qt;$t.probesSH.value=It.textures,$t.probesMin.value=It.min,$t.probesMax.value=It.max,$t.probesResolution.value=It.resolution,$t.probesIntensity.value=It.intensity}Hr.upload(R,If(Be),$t,X)}if(Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(Hr.upload(R,If(Be),$t,X),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&mt.setValue(R,"center",Y.center),mt.setValue(R,"modelViewMatrix",Y.modelViewMatrix),mt.setValue(R,"normalMatrix",Y.normalMatrix),mt.setValue(R,"modelMatrix",Y.matrixWorld),Q.uniformsGroups!==void 0){let It=Q.uniformsGroups;for(let Qt=0,di=It.length;Qt<di;Qt++){let Bf=It[Qt];we.update(Bf,dn),we.bind(Bf,dn)}}return dn}function Om(w,F){w.ambientLightColor.needsUpdate=F,w.sunLights.needsUpdate=F,w.sunLightShadows.needsUpdate=F,w.directionalLights.needsUpdate=F,w.directionalLightShadows.needsUpdate=F,w.pointLights.needsUpdate=F,w.pointLightShadows.needsUpdate=F,w.spotLights.needsUpdate=F,w.spotLightShadows.needsUpdate=F,w.rectAreaLights.needsUpdate=F,w.hemisphereLights.needsUpdate=F}function Hm(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return V},this.getActiveMipmapLevel=function(){return W},this.getRenderTarget=function(){return j},this.setRenderTargetTextures=function(w,F,J){let Q=ge.get(w);Q.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,Q.__autoAllocateDepthBuffer===!1&&(Q.__useRenderToTexture=!1),ge.get(w.texture).__webglTexture=F,ge.get(w.depthTexture).__webglTexture=Q.__autoAllocateDepthBuffer?void 0:J,Q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,F){let J=ge.get(w);J.__webglFramebuffer=F,J.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(w,F=0,J=0){j=w,V=F,W=J;let Q=null,Y=!1,ye=!1;if(w){let Me=ge.get(w);if(Me.__useDefaultFramebuffer!==void 0){Z.bindFramebuffer(R.FRAMEBUFFER,Me.__webglFramebuffer),ce.copy(w.viewport),me.copy(w.scissor),Pe=w.scissorTest,Z.viewport(ce),Z.scissor(me),Z.setScissorTest(Pe),z=-1;return}else if(Me.__webglFramebuffer===void 0)X.setupRenderTarget(w);else if(Me.__hasExternalTextures)X.rebindTextures(w,ge.get(w.texture).__webglTexture,ge.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let Ye=w.depthTexture;if(Me.__boundDepthTexture!==Ye){if(Ye!==null&&ge.has(Ye)&&(w.width!==Ye.image.width||w.height!==Ye.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");X.setupDepthRenderbuffer(w)}}let Re=w.texture;(Re.isData3DTexture||Re.isDataArrayTexture||Re.isCompressedArrayTexture)&&(ye=!0);let ke=ge.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(ke[F])?Q=ke[F][J]:Q=ke[F],Y=!0):w.samples>0&&X.useMultisampledRTT(w)===!1?Q=ge.get(w).__webglMultisampledFramebuffer:Array.isArray(ke)?Q=ke[J]:Q=ke,ce.copy(w.viewport),me.copy(w.scissor),Pe=w.scissorTest}else ce.copy(Te).multiplyScalar(xe).round(),me.copy(Ve).multiplyScalar(xe).round(),Pe=ht;if(J!==0&&(Q=B),Z.bindFramebuffer(R.FRAMEBUFFER,Q)&&Z.drawBuffers(w,Q),Z.viewport(ce),Z.scissor(me),Z.setScissorTest(Pe),Y){let Me=ge.get(w.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+F,Me.__webglTexture,J)}else if(ye){let Me=F;for(let Re=0;Re<w.textures.length;Re++){let ke=ge.get(w.textures[Re]);R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0+Re,ke.__webglTexture,J,Me)}}else if(w!==null&&J!==0){let Me=ge.get(w.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,Me.__webglTexture,J)}z=-1};function Lf(w){let F=ge.get(w);return(F.__readFormat!==w.format||F.__readType!==w.type)&&(F.__readFormat=w.format,F.__readType=w.type,F.__formatReadable=Ae.textureFormatReadable(w.format),F.__typeReadable=Ae.textureTypeReadable(w.type)),F}this.readRenderTargetPixels=function(w,F,J,Q,Y,ye,Le,Me=0){if(!(w&&w.isWebGLRenderTarget)){We("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Re=ge.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Le!==void 0&&(Re=Re[Le]),Array.isArray(Re)&&(Re=Re[0]),Re){let ke=Z.getBoundFramebuffer(R.READ_FRAMEBUFFER);Z.bindFramebuffer(R.READ_FRAMEBUFFER,Re);try{let Ye=w.textures[Me],ft=Ye.format,Fe=Ye.type;w.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+Me);let ut=Lf(Ye);if(ut.__formatReadable===!1){We("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ut.__typeReadable===!1){We("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=w.width-Q&&J>=0&&J<=w.height-Y&&R.readPixels(F,J,Q,Y,ve.convert(ft),ve.convert(Fe),ye)}finally{Z.bindFramebuffer(R.READ_FRAMEBUFFER,ke)}}},this.readRenderTargetPixelsAsync=async function(w,F,J,Q,Y,ye,Le,Me=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Re=ge.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Le!==void 0&&(Re=Re[Le]),Array.isArray(Re)&&(Re=Re[0]),Re)if(F>=0&&F<=w.width-Q&&J>=0&&J<=w.height-Y){let ke=Z.getBoundFramebuffer(R.READ_FRAMEBUFFER);Z.bindFramebuffer(R.READ_FRAMEBUFFER,Re);let Ye=w.textures[Me],ft=Ye.format,Fe=Ye.type;w.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+Me);let ut=Lf(Ye);if(ut.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ut.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ut=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,Ut),R.bufferData(R.PIXEL_PACK_BUFFER,ye.byteLength,R.STREAM_READ),R.readPixels(F,J,Q,Y,ve.convert(ft),ve.convert(Fe),0),R.bindBuffer(R.PIXEL_PACK_BUFFER,null),Z.bindFramebuffer(R.READ_FRAMEBUFFER,ke);let Ct=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await ip(R,Ct,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,Ut),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,ye),R.bindBuffer(R.PIXEL_PACK_BUFFER,null),R.deleteBuffer(Ut),R.deleteSync(Ct),ye}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,F=null,J=0){let Q=Math.pow(2,-J),Y=Math.floor(w.image.width*Q),ye=Math.floor(w.image.height*Q),Le=F!==null?F.x:0,Me=F!==null?F.y:0;X.setTexture2D(w,0),Z.activeTexture(R.TEXTURE0),R.copyTexSubImage2D(R.TEXTURE_2D,J,0,0,Le,Me,Y,ye),Z.unbindTexture()},this.copyTextureToTexture=function(w,F,J=null,Q=null,Y=0,ye=0){let Le,Me,Re,ke,Ye,ft,Fe,ut,Ut,Ct=w.isCompressedTexture?w.mipmaps[ye]:w.image;if(J!==null)Le=J.max.x-J.min.x,Me=J.max.y-J.min.y,Re=J.isBox3?J.max.z-J.min.z:1,ke=J.min.x,Ye=J.min.y,ft=J.isBox3?J.min.z:0;else{let mt=Math.pow(2,-Y);Le=Math.floor(w.width*mt),Me=Math.floor(w.height*mt),w.isDataArrayTexture?Re=Ct.depth:w.isData3DTexture?Re=Math.floor(Ct.depth*mt):Re=1,ke=0,Ye=0,ft=0}Q!==null?(Fe=Q.x,ut=Q.y,Ut=Q.z):(Fe=0,ut=0,Ut=0);let Tt=ve.convert(F.format),fn=ve.convert(F.type),Be;F.isData3DTexture?(X.setTexture3D(F,0),Be=R.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(X.setTexture2DArray(F,0),Be=R.TEXTURE_2D_ARRAY):(X.setTexture2D(F,0),Be=R.TEXTURE_2D),Z.activeTexture(R.TEXTURE0),Z.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,F.flipY),Z.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),Z.pixelStorei(R.UNPACK_ALIGNMENT,F.unpackAlignment);let Mn=Z.getParameter(R.UNPACK_ROW_LENGTH),xt=Z.getParameter(R.UNPACK_IMAGE_HEIGHT),As=Z.getParameter(R.UNPACK_SKIP_PIXELS),dn=Z.getParameter(R.UNPACK_SKIP_ROWS),vo=Z.getParameter(R.UNPACK_SKIP_IMAGES);Z.pixelStorei(R.UNPACK_ROW_LENGTH,Ct.width),Z.pixelStorei(R.UNPACK_IMAGE_HEIGHT,Ct.height),Z.pixelStorei(R.UNPACK_SKIP_PIXELS,ke),Z.pixelStorei(R.UNPACK_SKIP_ROWS,Ye),Z.pixelStorei(R.UNPACK_SKIP_IMAGES,ft);let ns=w.isDataArrayTexture||w.isData3DTexture,_s=F.isDataArrayTexture||F.isData3DTexture;if(w.isDepthTexture){let mt=ge.get(w),$t=ge.get(F),ii=ge.get(mt.__renderTarget),It=ge.get($t.__renderTarget);Z.bindFramebuffer(R.READ_FRAMEBUFFER,ii.__webglFramebuffer),Z.bindFramebuffer(R.DRAW_FRAMEBUFFER,It.__webglFramebuffer);for(let Qt=0;Qt<Re;Qt++)ns&&(R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,ge.get(w).__webglTexture,Y,ft+Qt),R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,ge.get(F).__webglTexture,ye,Ut+Qt)),R.blitFramebuffer(ke,Ye,ke+Le,Ye+Me,Fe,ut,Fe+Le,ut+Me,R.DEPTH_BUFFER_BIT,R.NEAREST);Z.bindFramebuffer(R.READ_FRAMEBUFFER,null),Z.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else if(Y!==0||w.isRenderTargetTexture||ge.has(w)){let mt=ge.get(w),$t=ge.get(F);Z.bindFramebuffer(R.READ_FRAMEBUFFER,O),Z.bindFramebuffer(R.DRAW_FRAMEBUFFER,G);for(let ii=0;ii<Re;ii++)ns?R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,mt.__webglTexture,Y,ft+ii):R.framebufferTexture2D(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,mt.__webglTexture,Y),_s?R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,$t.__webglTexture,ye,Ut+ii):R.framebufferTexture2D(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,$t.__webglTexture,ye),Y!==0?R.blitFramebuffer(ke,Ye,ke+Le,Ye+Me,Fe,ut,Fe+Le,ut+Me,R.COLOR_BUFFER_BIT,R.NEAREST):_s?R.copyTexSubImage3D(Be,ye,Fe,ut,Ut+ii,ke,Ye,Le,Me):R.copyTexSubImage2D(Be,ye,Fe,ut,ke,Ye,Le,Me);Z.bindFramebuffer(R.READ_FRAMEBUFFER,null),Z.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else _s?w.isDataTexture||w.isData3DTexture?R.texSubImage3D(Be,ye,Fe,ut,Ut,Le,Me,Re,Tt,fn,Ct.data):F.isCompressedArrayTexture?R.compressedTexSubImage3D(Be,ye,Fe,ut,Ut,Ct.width,Ct.height,Re,Tt,Ct.data):R.texSubImage3D(Be,ye,Fe,ut,Ut,Le,Me,Re,Tt,fn,Ct):w.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,ye,Fe,ut,Le,Me,Tt,fn,Ct.data):w.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,ye,Fe,ut,Ct.width,Ct.height,Tt,Ct.data):R.texSubImage2D(R.TEXTURE_2D,ye,Fe,ut,Le,Me,Tt,fn,Ct);Z.pixelStorei(R.UNPACK_ROW_LENGTH,Mn),Z.pixelStorei(R.UNPACK_IMAGE_HEIGHT,xt),Z.pixelStorei(R.UNPACK_SKIP_PIXELS,As),Z.pixelStorei(R.UNPACK_SKIP_ROWS,dn),Z.pixelStorei(R.UNPACK_SKIP_IMAGES,vo),ye===0&&F.generateMipmaps===!0&&F.mipmapsAutoUpdate===!0&&R.generateMipmap(Be),Z.unbindTexture()},this.initRenderTarget=function(w){ge.get(w).__webglFramebuffer===void 0&&X.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?X.setTextureCube(w,0):w.isData3DTexture?X.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?X.setTexture2DArray(w,0):X.setTexture2D(w,0),Z.unbindTexture()},this.resetState=function(){V=0,W=0,j=null,Z.reset(),Se.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Yn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=at._getDrawingBufferColorSpace(e),t.unpackColorSpace=at._getUnpackColorSpace()}};var N_=new Float64Array(1),_S=new Int32Array(N_.buffer);function Sh(i,e){if(e===$u)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Ur||e===ka){let t=i.getIndex();if(t===null){let r=[],a=i.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)r.push(l);i.setIndex(r),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===Ur)for(let r=1;r<=n;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(s),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function kp(i){let e=new Map,t=new Map,n=i.clone();return Gp(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,a=e.get(s),l=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=l.map(function(o){return t.get(o)}),r.bind(r.skeleton,r.bindMatrix)}),n}function Gp(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)Gp(i.children[n],e.children[n],t)}var gc=class extends ci{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Ph(t)}),this.register(function(t){return new Ih(t)}),this.register(function(t){return new Dh(t)}),this.register(function(t){return new kh(t)}),this.register(function(t){return new Gh(t)}),this.register(function(t){return new Vh(t)}),this.register(function(t){return new Bh(t)}),this.register(function(t){return new Nh(t)}),this.register(function(t){return new Fh(t)}),this.register(function(t){return new Uh(t)}),this.register(function(t){return new Ch(t)}),this.register(function(t){return new Oh(t)}),this.register(function(t){return new Lh(t)}),this.register(function(t){return new zh(t)}),this.register(function(t){return new Hh(t)}),this.register(function(t){return new Th(t)}),this.register(function(t){return new xc(t,lt.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new xc(t,lt.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new Wh(t)})}load(e,t,n,s){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let c=Ki.extractUrlBase(e);a=Ki.resolveURL(c,this.path)}else a=Ki.extractUrlBase(e);this.manager.itemStart(e);let l=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},o=new Ls(this.manager);o.setPriority(this.priority),o.setCache(this.cache),o.setPath(this.path),o.setResponseType("arraybuffer"),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(e,function(c){try{r.parse(c,a,function(u){t(u),r.manager.itemEnd(e)},l)}catch(u){l(u)}},n,l)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,a={},l={},o=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(o.decode(new Uint8Array(e,0,4))===Yp){try{a[lt.KHR_BINARY_GLTF]=new Xh(e)}catch(f){s&&s(f);return}r=JSON.parse(a[lt.KHR_BINARY_GLTF].content)}else r=JSON.parse(o.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new jh(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let f=this.pluginCallbacks[u](c);f.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),l[f.name]=f,a[f.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let f=r.extensionsUsed[u],h=r.extensionsRequired||[];switch(f){case lt.KHR_MATERIALS_UNLIT:a[f]=new Rh;break;case lt.KHR_DRACO_MESH_COMPRESSION:a[f]=new Qh(r,this.dracoLoader);break;case lt.KHR_TEXTURE_TRANSFORM:a[f]=new Yh;break;case lt.KHR_MESH_QUANTIZATION:a[f]=new qh;break;default:h.indexOf(f)>=0&&l[f]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+f+'".')}}c.setExtensions(a),c.setPlugins(l),c.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function F_(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function Nt(i,e,t){let n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var lt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Th=class{constructor(e){this.parser=e,this.name=lt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,o=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,u=new Ue(16777215);o.color!==void 0&&u.setRGB(o.color[0],o.color[1],o.color[2],cn);let f=o.range!==void 0?o.range:0;switch(o.type){case"directional":c=new qi(u),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Ea(u),c.distance=f;break;case"spot":c=new ba(u),c.distance=f,o.spot=o.spot||{},o.spot.innerConeAngle=o.spot.innerConeAngle!==void 0?o.spot.innerConeAngle:0,o.spot.outerConeAngle=o.spot.outerConeAngle!==void 0?o.spot.outerConeAngle:Math.PI/4,c.angle=o.spot.outerConeAngle,c.penumbra=1-o.spot.innerConeAngle/o.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+o.type)}return c.position.set(0,0,0),Pi(c,o),o.intensity!==void 0&&(c.intensity=o.intensity),c.name=t.createUniqueName(o.name||"light_"+e),s=Promise.resolve(c),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],l=(r.extensions&&r.extensions[this.name]||{}).light;return l===void 0?null:this._loadLight(l).then(function(o){return n._getNodeRef(t.cache,l,o)})}},Rh=class{constructor(){this.name=lt.KHR_MATERIALS_UNLIT}getMaterialType(){return _i}extendParams(e,t,n){let s=[];e.color=new Ue(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],cn),e.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,Ht))}return Promise.all(s)}},Ch=class{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=Nt(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},Ph=class{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Nt(this.parser,e,this.name)!==null?Rn:null}extendMaterialParams(e,t){let n=Nt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Ne(r,r)}return Promise.all(s)}},Ih=class{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return Nt(this.parser,e,this.name)!==null?Rn:null}extendMaterialParams(e,t){let n=Nt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(s)}},Dh=class{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Nt(this.parser,e,this.name)!==null?Rn:null}extendMaterialParams(e,t){let n=Nt(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},Lh=class{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Nt(this.parser,e,this.name)!==null?Rn:null}extendMaterialParams(e,t){let n=Nt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}},Bh=class{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_SHEEN}getMaterialType(e){return Nt(this.parser,e,this.name)!==null?Rn:null}extendMaterialParams(e,t){let n=Nt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(t.sheenColor=new Ue(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],cn)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,Ht)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}},Nh=class{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Nt(this.parser,e,this.name)!==null?Rn:null}extendMaterialParams(e,t){let n=Nt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(s)}},Fh=class{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_VOLUME}getMaterialType(e){return Nt(this.parser,e,this.name)!==null?Rn:null}extendMaterialParams(e,t){let n=Nt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new Ue().setRGB(r[0],r[1],r[2],cn),Promise.all(s)}},Uh=class{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_IOR}getMaterialType(e){return Nt(this.parser,e,this.name)!==null?Rn:null}extendMaterialParams(e,t){let n=Nt(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},Oh=class{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Nt(this.parser,e,this.name)!==null?Rn:null}extendMaterialParams(e,t){let n=Nt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new Ue().setRGB(r[0],r[1],r[2],cn),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,Ht)),Promise.all(s)}},Hh=class{constructor(e){this.parser=e,this.name=lt.EXT_MATERIALS_BUMP}getMaterialType(e){return Nt(this.parser,e,this.name)!==null?Rn:null}extendMaterialParams(e,t){let n=Nt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(s)}},zh=class{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Nt(this.parser,e,this.name)!==null?Rn:null}extendMaterialParams(e,t){let n=Nt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}},kh=class{constructor(e){this.parser=e,this.name=lt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},Gh=class{constructor(e){this.parser=e,this.name=lt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],l=s.images[a.source],o=n.textureLoader;if(l.uri){let c=n.options.manager.getHandler(l.uri);c!==null&&(o=c)}return n.loadTextureImage(e,a.source,o)}},Vh=class{constructor(e){this.parser=e,this.name=lt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],l=s.images[a.source],o=n.textureLoader;if(l.uri){let c=n.options.manager.getHandler(l.uri);c!==null&&(o=c)}return n.loadTextureImage(e,a.source,o)}},xc=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(l){let o=s.byteOffset||0,c=s.byteLength||0,u=s.count,f=s.byteStride,h=new Uint8Array(l,o,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(u,f,h,s.mode,s.filter).then(function(p){return p.buffer}):a.ready.then(function(){let p=new ArrayBuffer(u*f);return a.decodeGltfBuffer(new Uint8Array(p),u,f,h,s.mode,s.filter),p})})}else return null}},Wh=class{constructor(e){this.name=lt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let c of s.primitives)if(c.mode!==Kn.TRIANGLES&&c.mode!==Kn.TRIANGLE_STRIP&&c.mode!==Kn.TRIANGLE_FAN&&c.mode!==void 0)return null;let a=n.extensions[this.name].attributes,l=[],o={};for(let c in a)l.push(this.parser.getDependency("accessor",a[c]).then(u=>(o[c]=u,o[c])));return l.length<1?null:(l.push(this.parser.createNodeMesh(e)),Promise.all(l).then(c=>{let u=c.pop(),f=u.isGroup?u.children:[u],h=c[0].count,p=[];for(let g of f){let v=new Ge,m=new N,x=new Mt,y=new N(1,1,1),b=new Hn(g.geometry,g.material,h);for(let T=0;T<h;T++)o.TRANSLATION&&m.fromBufferAttribute(o.TRANSLATION,T),o.ROTATION&&x.fromBufferAttribute(o.ROTATION,T),o.SCALE&&y.fromBufferAttribute(o.SCALE,T),b.setMatrixAt(T,v.compose(m,x,y));let S=null;for(let T in o)if(T==="_COLOR_0"){let E=o[T];b.instanceColor=new Tn(E.array,E.itemSize,E.normalized)}else if(T!=="TRANSLATION"&&T!=="ROTATION"&&T!=="SCALE"){if(S===null){let d=b.geometry;S=new At,S.name=d.name;for(let _ in d.attributes)S.setAttribute(_,d.attributes[_]);for(let _ in d.morphAttributes)S.morphAttributes[_]=d.morphAttributes[_];d.index!==null&&S.setIndex(d.index),S.morphTargetsRelative=d.morphTargetsRelative;for(let _ of d.groups)S.addGroup(_.start,_.count,_.materialIndex);d.boundingBox!==null&&(S.boundingBox=d.boundingBox.clone()),d.boundingSphere!==null&&(S.boundingSphere=d.boundingSphere.clone()),S.drawRange.start=d.drawRange.start,S.drawRange.count=d.drawRange.count,S.userData=Object.assign({},d.userData),b.geometry=S}let E=o[T];S.setAttribute(T,new Tn(E.array,E.itemSize,E.normalized))}Dt.prototype.copy.call(b,g),this.parser.assignFinalMaterial(b),p.push(b)}return u.isGroup?(u.clear(),u.add(...p),u):p[0]}))}},Yp="glTF",Ya=12,Vp={JSON:1313821514,BIN:5130562},Xh=class{constructor(e){this.name=lt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Ya),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Yp)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-Ya,r=new DataView(e,Ya),a=0;for(;a<s;){let l=r.getUint32(a,!0);a+=4;let o=r.getUint32(a,!0);if(a+=4,o===Vp.JSON){let c=new Uint8Array(e,Ya+a,l);this.content=n.decode(c)}else if(o===Vp.BIN){let c=Ya+a;this.body=e.slice(c,c+l)}a+=l}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Qh=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=lt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,l={},o={},c={};for(let u in a){let f=Jh[u]||u.toLowerCase();l[f]=a[u]}for(let u in e.attributes){let f=Jh[u]||u.toLowerCase();if(a[u]!==void 0){let h=n.accessors[e.attributes[u]],p=Gr[h.componentType];c[f]=p.name,o[f]=h.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(f,h){s.decodeDracoFile(u,function(p){for(let g in p.attributes){let v=p.attributes[g],m=o[g];m!==void 0&&(v.normalized=m)}f(p)},l,c,cn,h)})})}},Yh=class{constructor(){this.name=lt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},qh=class{constructor(){this.name=lt.KHR_MESH_QUANTIZATION}},vc=class extends Mi{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let a=0;a!==s;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=l*2,c=l*3,u=s-t,f=(n-t)/u,h=f*f,p=h*f,g=e*c,v=g-c,m=-2*p+3*h,x=p-h,y=1-m,b=x-h+f;for(let S=0;S!==l;S++){let T=a[v+S+l],E=a[v+S+o]*u,d=a[g+S+l],_=a[g+S]*u;r[S]=y*T+b*E+m*d+x*_}return r}},U_=new Mt,Kh=class extends vc{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return U_.fromArray(r).normalize().toArray(r),r}},Kn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Gr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Wp={9728:bt,9729:_t,9984:Nr,9985:wl,9986:Da,9987:kn},Xp={33071:Cn,33648:gr,10497:On},wh={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Jh={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},ds={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},O_={CUBICSPLINE:void 0,LINEAR:Ts,STEP:Es},bh={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function H_(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new nn({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:wi})),i.DefaultMaterial}function Xs(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Pi(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function z_(i,e,t){let n=!1,s=!1,r=!1;for(let c=0,u=e.length;c<u;c++){let f=e[c];if(f.POSITION!==void 0&&(n=!0),f.NORMAL!==void 0&&(s=!0),f.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let a=[],l=[],o=[];for(let c=0,u=e.length;c<u;c++){let f=e[c];if(n){let h=f.POSITION!==void 0?t.getDependency("accessor",f.POSITION):i.attributes.position;a.push(h)}if(s){let h=f.NORMAL!==void 0?t.getDependency("accessor",f.NORMAL):i.attributes.normal;l.push(h)}if(r){let h=f.COLOR_0!==void 0?t.getDependency("accessor",f.COLOR_0):i.attributes.color;o.push(h)}}return Promise.all([Promise.all(a),Promise.all(l),Promise.all(o)]).then(function(c){let u=c[0],f=c[1],h=c[2];return n&&(i.morphAttributes.position=u),s&&(i.morphAttributes.normal=f),r&&(i.morphAttributes.color=h),i.morphTargetsRelative=!0,i})}function k_(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function G_(i){let e,t=i.extensions&&i.extensions[lt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Eh(t.attributes):e=i.indices+":"+Eh(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+Eh(i.targets[n]);return e}function Eh(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Zh(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function V_(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var W_=new Ge,jh=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new F_,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let n=!1,s=-1,r=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let l=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(l)===!0;let o=l.match(/Version\/(\d+)/);s=n&&o?parseInt(o[1],10):-1,r=l.indexOf("Firefox")>-1,a=r?l.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&a<98?(this.textureLoader=new Bs(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new Ta(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Ls(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let l={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:n,userData:{}};return Xs(r,l,s),Pi(l,s),Promise.all(n._invokeAll(function(o){return o.afterRoot&&o.afterRoot(l)})).then(function(){for(let o of l.scenes)o.updateMatrixWorld();e(l)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let a=t[s].joints;for(let l=0,o=a.length;l<o;l++)e[a[l]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let a=e[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(a,l)=>{let o=this.associations.get(a);o!=null&&this.associations.set(l,o);for(let[c,u]of a.children.entries())r(u,l.children[c])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[lt.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,a){n.load(Ki.resolveURL(t.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let a=wh[s.type],l=Gr[s.componentType],o=s.normalized===!0,c=new l(s.count*a);return Promise.resolve(new vt(c,a,o))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){let l=a[0],o=wh[s.type],c=Gr[s.componentType],u=c.BYTES_PER_ELEMENT,f=u*o,h=s.byteOffset||0,p=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,g=s.normalized===!0,v,m;if(p&&p!==f){let x=Math.floor(h/p),y="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+x+":"+s.count,b=t.cache.get(y);b||(v=new c(l,x*p,s.count*p/u),b=new wr(v,p/u),t.cache.add(y,b)),m=new br(b,o,h%p/u,g)}else l===null?v=new c(s.count*o):v=new c(l,h,s.count*o),m=new vt(v,o,g);if(s.sparse!==void 0){let x=wh.SCALAR,y=Gr[s.sparse.indices.componentType],b=s.sparse.indices.byteOffset||0,S=s.sparse.values.byteOffset||0,T=new y(a[1],b,s.sparse.count*x),E=new c(a[2],S,s.sparse.count*o);l!==null&&(m=new vt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let d=0,_=T.length;d<_;d++){let I=T[d];if(m.setX(I,E[d*o]),o>=2&&m.setY(I,E[d*o+1]),o>=3&&m.setZ(I,E[d*o+2]),o>=4&&m.setW(I,E[d*o+3]),o>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r],l=this.textureLoader;if(a.uri){let o=n.manager.getHandler(a.uri);o!==null&&(l=o)}return this.loadTextureImage(e,r,l)}loadTextureImage(e,t,n){let s=this,r=this.json,a=r.textures[e],l=r.images[t],o=(l.uri||l.bufferView)+":"+a.sampler;if(this.textureCache[o])return this.textureCache[o];let c=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=a.name||l.name||"",u.name===""&&typeof l.uri=="string"&&l.uri.startsWith("data:image/")===!1&&(u.name=l.uri);let h=(r.samplers||{})[a.sampler]||{};return u.magFilter=Wp[h.magFilter]||_t,u.minFilter=Wp[h.minFilter]||kn,u.wrapS=Xp[h.wrapS]||On,u.wrapT=Xp[h.wrapT]||On,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==bt&&u.minFilter!==_t,s.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[o]=c,c}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());let a=s.images[e],l=self.URL||self.webkitURL,o=a.uri||"",c=!1,u;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)u=n.getDependency("bufferView",a.bufferView).then(function(h){return new Promise(function(p,g){t.parse(h,p,g)})});else{if(a.bufferView!==void 0)o=n.getDependency("bufferView",a.bufferView).then(function(h){c=!0;let p=new Blob([h],{type:a.mimeType});return o=l.createObjectURL(p),o});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");u=Promise.resolve(o).then(function(h){return new Promise(function(p,g){let v=p;t.isImageBitmapLoader===!0&&(v=function(m){let x=new en(m);x.needsUpdate=!0,p(x)}),t.load(Ki.resolveURL(h,r.path),v,void 0,g)})})}let f=u.then(function(h){return c===!0&&l.revokeObjectURL(o),Pi(h,a),h.userData.mimeType=a.mimeType||V_(a.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",o),h});return this.sourceCache[e]=f,f}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[lt.KHR_TEXTURE_TRANSFORM]){let l=n.extensions!==void 0?n.extensions[lt.KHR_TEXTURE_TRANSFORM]:void 0;if(l){let o=r.associations.get(a);a=r.extensions[lt.KHR_TEXTURE_TRANSFORM].extendTexture(a,l),r.associations.set(a,o)}}return s!==void 0&&(a.colorSpace=s),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let l="PointsMaterial:"+n.uuid,o=this.cache.get(l);o||(o=new Rr,bn.prototype.copy.call(o,n),o.color.copy(n.color),o.map=n.map,o.sizeAttenuation=!1,this.cache.add(l,o)),n=o}else if(e.isLine){let l="LineBasicMaterial:"+n.uuid,o=this.cache.get(l);o||(o=new Tr,bn.prototype.copy.call(o,n),o.color.copy(n.color),o.map=n.map,this.cache.add(l,o)),n=o}if(s||r||a){let l="ClonedMaterial:"+n.uuid+":";s&&(l+="derivative-tangents:"),r&&(l+="vertex-colors:"),a&&(l+="flat-shading:");let o=this.cache.get(l);o||(o=n.clone(),r&&(o.vertexColors=!0),a&&(o.flatShading=!0),s&&(o.normalScale&&(o.normalScale.y*=-1),o.clearcoatNormalScale&&(o.clearcoatNormalScale.y*=-1)),this.cache.add(l,o),this.associations.set(o,this.associations.get(n))),n=o}e.material=n}getMaterialType(){return nn}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],a,l={},o=r.extensions||{},c=[];if(o[lt.KHR_MATERIALS_UNLIT]){let f=s[lt.KHR_MATERIALS_UNLIT];a=f.getMaterialType(),c.push(f.extendParams(l,r,t))}else{let f=r.pbrMetallicRoughness||{};if(l.color=new Ue(1,1,1),l.opacity=1,Array.isArray(f.baseColorFactor)){let h=f.baseColorFactor;l.color.setRGB(h[0],h[1],h[2],cn),l.opacity=h[3]}f.baseColorTexture!==void 0&&c.push(t.assignTexture(l,"map",f.baseColorTexture,Ht)),l.metalness=f.metallicFactor!==void 0?f.metallicFactor:1,l.roughness=f.roughnessFactor!==void 0?f.roughnessFactor:1,f.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(l,"metalnessMap",f.metallicRoughnessTexture)),c.push(t.assignTexture(l,"roughnessMap",f.metallicRoughnessTexture))),a=this._invokeOne(function(h){return h.getMaterialType&&h.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(h){return h.extendMaterialParams&&h.extendMaterialParams(e,l)})))}r.doubleSided===!0&&(l.side=Lt);let u=r.alphaMode||bh.OPAQUE;if(u===bh.BLEND?(l.transparent=!0,l.depthWrite=!1):(l.transparent=!1,u===bh.MASK&&(l.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==_i&&(c.push(t.assignTexture(l,"normalMap",r.normalTexture)),l.normalScale=new Ne(1,1),r.normalTexture.scale!==void 0)){let f=r.normalTexture.scale;l.normalScale.set(f,f)}if(r.occlusionTexture!==void 0&&a!==_i&&(c.push(t.assignTexture(l,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(l.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==_i){let f=r.emissiveFactor;l.emissive=new Ue().setRGB(f[0],f[1],f[2],cn)}return r.emissiveTexture!==void 0&&a!==_i&&c.push(t.assignTexture(l,"emissiveMap",r.emissiveTexture,Ht)),Promise.all(c).then(function(){let f=new a(l);return r.name&&(f.name=r.name),Pi(f,r),t.associations.set(f,{materials:e}),r.extensions&&Xs(s,f,r),f})}createUniqueName(e){let t=Rt.sanitizeNodeName(e||"");if(this.nodeNamesUsed.has(t)){let n=this.nodeNamesUsed.get(t)+1;return this.nodeNamesUsed.set(t,n),t+"_"+n}else return this.nodeNamesUsed.set(t,0),t}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(l){return n[lt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(l,t).then(function(o){return Qp(o,l,t)})}let a=[];for(let l=0,o=e.length;l<o;l++){let c=e[l],u=G_(c),f=s[u];if(f)a.push(f.promise);else{let h;c.extensions&&c.extensions[lt.KHR_DRACO_MESH_COMPRESSION]?h=r(c):h=Qp(new At,c,t),c.mode===Kn.TRIANGLE_STRIP?h=h.then(p=>Sh(p,ka)):c.mode===Kn.TRIANGLE_FAN&&(h=h.then(p=>Sh(p,Ur))),s[u]={primitive:c,promise:h},a.push(h)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],a=r.primitives,l=[];for(let o=0,c=a.length;o<c;o++){let u=a[o].material===void 0?H_(this.cache):this.getDependency("material",a[o].material);l.push(u)}return l.push(t.loadGeometries(a)),Promise.all(l).then(async function(o){let c=o.slice(0,o.length-1),u=o[o.length-1],f=[];for(let p=0,g=u.length;p<g;p++){let v=u[p],m=a[p],x,y=c[p];if(m.mode===Kn.TRIANGLES||m.mode===Kn.TRIANGLE_STRIP||m.mode===Kn.TRIANGLE_FAN||m.mode===void 0){let b=r.isSkinnedMesh===!0,S=v.hasAttribute("skinIndex")&&v.hasAttribute("skinWeight");b&&S===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),x=b&&S?new fa(v,y):new Bt(v,y),x.isSkinnedMesh===!0&&x.normalizeSkinWeights()}else if(m.mode===Kn.LINES)x=new da(v,y);else if(m.mode===Kn.LINE_STRIP)x=new Ds(v,y);else if(m.mode===Kn.LINE_LOOP)x=new pa(v,y);else if(m.mode===Kn.POINTS)x=new ls(v,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(x.geometry.morphAttributes).length>0&&k_(x,r),x.name=t.createUniqueName(r.name||"mesh_"+e),Pi(x,r),m.extensions&&Xs(s,x,m),t.assignFinalMaterial(x),f.push(x)}for(let p=0,g=f.length;p<g;p++)t.associations.set(f[p],{meshes:e,primitives:p});if(f.length===1)return r.extensions&&Xs(s,f[0],r),f[0];let h=new Un;r.extensions&&Xs(s,h,r),t.associations.set(h,{meshes:e});for(let p=0,g=f.length;p<g;p++)h.add(f[p]);return h})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Vt(xn.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new Yi(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Pi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),a=s,l=[],o=[];for(let c=0,u=a.length;c<u;c++){let f=a[c];if(f){l.push(f);let h=new Ge;r!==null&&h.fromArray(r.array,c*16),o.push(h)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Is(l,o)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,a=[],l=[],o=[],c=[],u=[];for(let f=0,h=s.channels.length;f<h;f++){let p=s.channels[f],g=s.samplers[p.sampler],v=p.target,m=v.node,x=s.parameters!==void 0?s.parameters[g.input]:g.input,y=s.parameters!==void 0?s.parameters[g.output]:g.output;v.node!==void 0&&(a.push(this.getDependency("node",m)),l.push(this.getDependency("accessor",x)),o.push(this.getDependency("accessor",y)),c.push(g),u.push(v))}return Promise.all([Promise.all(a),Promise.all(l),Promise.all(o),Promise.all(c),Promise.all(u)]).then(function(f){let h=f[0],p=f[1],g=f[2],v=f[3],m=f[4],x=[];for(let b=0,S=h.length;b<S;b++){let T=h[b],E=p[b],d=g[b],_=v[b],I=m[b];if(T===void 0)continue;T.updateMatrix&&T.updateMatrix();let P=n._createAnimationTracks(T,E,d,_,I);if(P)for(let L=0;L<P.length;L++)x.push(P[L])}let y=new ya(r,void 0,x);return Pi(y,s),y})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let a=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(l){if(l.isMesh)for(let o=0,c=s.weights.length;o<c;o++)l.morphTargetInfluences[o]=s.weights[o]}),a})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),a=[],l=s.children||[];for(let c=0,u=l.length;c<u;c++)a.push(n.getDependency("node",l[c]));let o=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),o]).then(function(c){let u=c[0],f=c[1],h=c[2];h!==null&&u.traverse(function(p){p.isSkinnedMesh&&p.bind(h,W_)});for(let p=0,g=f.length;p<g;p++)u.add(f[p]);if(u.userData.pivot!==void 0&&f.length>0){let p=u.userData.pivot,g=f[0];u.pivot=new N().fromArray(p),u.position.x-=p[0],u.position.y-=p[1],u.position.z-=p[2],g.position.set(0,0,0),delete u.userData.pivot}return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?s.createUniqueName(r.name):"",l=[],o=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return o&&l.push(o),r.camera!==void 0&&l.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){l.push(c)}),this.nodeCache[e]=Promise.all(l).then(function(c){let u;if(r.isBone===!0?u=new Er:c.length>1?u=new Un:c.length===1?u=c[0]:u=new Dt,u!==c[0])for(let f=0,h=c.length;f<h;f++)u.add(c[f]);if(r.name&&(u.userData.name=r.name,u.name=a),Pi(u,r),r.extensions&&Xs(n,u,r),r.matrix!==void 0){let f=new Ge;f.fromArray(r.matrix),u.applyMatrix4(f)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!s.associations.has(u))s.associations.set(u,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let f=s.associations.get(u);s.associations.set(u,{...f})}return s.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new Un;n.name&&(r.name=s.createUniqueName(n.name)),Pi(r,n),n.extensions&&Xs(t,r,n);let a=n.nodes||[],l=[];for(let o=0,c=a.length;o<c;o++)l.push(s.getDependency("node",a[o]));return Promise.all(l).then(function(o){for(let u=0,f=o.length;u<f;u++){let h=o[u];h.parent!==null?r.add(kp(h)):r.add(h)}let c=u=>{let f=new Map;for(let[h,p]of s.associations)(h instanceof bn||h instanceof en)&&f.set(h,p);return u.traverse(h=>{let p=s.associations.get(h);p!=null&&f.set(h,p)}),f};return s.associations=c(r),r})}_createAnimationTracks(e,t,n,s,r){let a=[],l=e.name?e.name:e.uuid,o=[];function c(p){p.morphTargetInfluences&&o.push(p.name?p.name:p.uuid)}ds[r.path]===ds.weights?(c(e),e.isGroup&&e.children.forEach(c)):o.push(l);let u;switch(ds[r.path]){case ds.weights:u=Wi;break;case ds.rotation:u=Xi;break;case ds.translation:case ds.scale:u=cs;break;default:n.itemSize===1?u=Wi:u=cs;break}let f=s.interpolation!==void 0?O_[s.interpolation]:Ts,h=this._getArrayFromAccessor(n);for(let p=0,g=o.length;p<g;p++){let v=new u(o[p]+"."+ds[r.path],t.array,h,f);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(v),a.push(v)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Zh(t.constructor),s=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof Xi?Kh:vc;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function X_(i,e,t){let n=e.attributes,s=new wn;if(n.POSITION!==void 0){let l=t.json.accessors[n.POSITION],o=l.min,c=l.max;if(o!==void 0&&c!==void 0){if(s.set(new N(o[0],o[1],o[2]),new N(c[0],c[1],c[2])),l.normalized){let u=Zh(Gr[l.componentType]);s.min.multiplyScalar(u),s.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let l=new N,o=new N;for(let c=0,u=r.length;c<u;c++){let f=r[c];if(f.POSITION!==void 0){let h=t.json.accessors[f.POSITION],p=h.min,g=h.max;if(p!==void 0&&g!==void 0){if(o.setX(Math.max(Math.abs(p[0]),Math.abs(g[0]))),o.setY(Math.max(Math.abs(p[1]),Math.abs(g[1]))),o.setZ(Math.max(Math.abs(p[2]),Math.abs(g[2]))),h.normalized){let v=Zh(Gr[h.componentType]);o.multiplyScalar(v)}l.max(o)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(l)}i.boundingBox=s;let a=new tn;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=a}function Qp(i,e,t){let n=e.attributes,s=[];function r(a,l){return t.getDependency("accessor",a).then(function(o){i.setAttribute(l,o)})}for(let a in n){let l=Jh[a]||a.toLowerCase();l in i.attributes||s.push(r(n[a],l))}if(e.indices!==void 0&&!i.index){let a=t.getDependency("accessor",e.indices).then(function(l){i.setIndex(l)});s.push(a)}return at.workingColorSpace!==cn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${at.workingColorSpace}" not supported.`),Pi(i,e),X_(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?z_(i,e.targets,t):i})}var Ac=class extends Ma{constructor(e){super(e),this.type=zt}parse(e){let a=function(_,I){switch(_){case 1:throw new Error("THREE.HDRLoader: Read Error: "+(I||""));case 2:throw new Error("THREE.HDRLoader: Write Error: "+(I||""));case 3:throw new Error("THREE.HDRLoader: Bad File Format: "+(I||""));default:case 4:throw new Error("THREE.HDRLoader: Memory Error: "+(I||""))}},f=function(_,I,P){I=I||1024;let H=_.pos,B=-1,O=0,G="",V=String.fromCharCode.apply(null,new Uint16Array(_.subarray(H,H+128)));for(;0>(B=V.indexOf(`
`))&&O<I&&H<_.byteLength;)G+=V,O+=V.length,H+=128,V=String.fromCharCode.apply(null,new Uint16Array(_.subarray(H,H+128)));return-1<B?(P!==!1&&(_.pos+=O+B+1),G+V.slice(0,B)):!1},h=function(_){let I=/^#\?(\S+)/,P=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,L=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,H=/^\s*FORMAT=(\S+)\s*$/,B=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,O={valid:0,string:"",comments:"",programtype:"RGBE",format:"",gamma:1,exposure:1,width:0,height:0},G,V;for((_.pos>=_.byteLength||!(G=f(_)))&&a(1,"no header found"),(V=G.match(I))||a(3,"bad initial token"),O.valid|=1,O.programtype=V[1],O.string+=G+`
`;G=f(_),G!==!1;){if(O.string+=G+`
`,G.charAt(0)==="#"){O.comments+=G+`
`;continue}if((V=G.match(P))&&(O.gamma=parseFloat(V[1])),(V=G.match(L))&&(O.exposure=parseFloat(V[1])),(V=G.match(H))&&(O.valid|=2,O.format=V[1]),(V=G.match(B))&&(O.valid|=4,O.height=parseInt(V[1],10),O.width=parseInt(V[2],10)),O.valid&2&&O.valid&4)break}return O.valid&2||a(3,"missing format specifier"),O.valid&4||a(3,"missing image size specifier"),O},p=function(_,I,P){let L=I;if(L<8||L>32767||_[0]!==2||_[1]!==2||_[2]&128)return new Uint8Array(_);L!==(_[2]<<8|_[3])&&a(3,"wrong scanline width");let H=new Uint8Array(4*I*P);H.length||a(4,"unable to allocate buffer space");let B=0,O=0,G=4*L,V=new Uint8Array(4),W=new Uint8Array(G),j=P;for(;j>0&&O<_.byteLength;){O+4>_.byteLength&&a(1),V[0]=_[O++],V[1]=_[O++],V[2]=_[O++],V[3]=_[O++],(V[0]!=2||V[1]!=2||(V[2]<<8|V[3])!=L)&&a(3,"bad rgbe scanline format");let z=0,q;for(;z<G&&O<_.byteLength;){q=_[O++];let me=q>128;if(me&&(q-=128),(q===0||z+q>G)&&a(3,"bad scanline data"),me){let Pe=_[O++];for(let ee=0;ee<q;ee++)W[z++]=Pe}else W.set(_.subarray(O,O+q),z),z+=q,O+=q}let ce=L;for(let me=0;me<ce;me++){let Pe=0;H[B]=W[me+Pe],Pe+=L,H[B+1]=W[me+Pe],Pe+=L,H[B+2]=W[me+Pe],Pe+=L,H[B+3]=W[me+Pe],B+=4}j--}return H},g=function(_,I,P,L){let H=_[I+3],B=Math.pow(2,H-128)/255;P[L+0]=_[I+0]*B,P[L+1]=_[I+1]*B,P[L+2]=_[I+2]*B,P[L+3]=1},v=function(_,I,P,L){let H=_[I+3],B=Math.pow(2,H-128)/255;P[L+0]=Si.toHalfFloat(Math.min(_[I+0]*B,65504)),P[L+1]=Si.toHalfFloat(Math.min(_[I+1]*B,65504)),P[L+2]=Si.toHalfFloat(Math.min(_[I+2]*B,65504)),P[L+3]=Si.toHalfFloat(1)},m=new Uint8Array(e);m.pos=0;let x=h(m),y=x.width,b=x.height,S=p(m.subarray(m.pos),y,b),T,E,d;switch(this.type){case sn:d=S.length/4;let _=new Float32Array(d*4);for(let P=0;P<d;P++)g(S,P*4,_,P*4);T=_,E=sn;break;case zt:d=S.length/4;let I=new Uint16Array(d*4);for(let P=0;P<d;P++)v(S,P*4,I,P*4);T=I,E=zt;break;default:throw new Error("THREE.HDRLoader: Unsupported type: "+this.type)}return{width:y,height:b,data:T,header:x.string,gamma:x.gamma,exposure:x.exposure,type:E,colorSpace:cn,minFilter:_t,magFilter:_t,generateMipmaps:!1,flipY:!0}}setDataType(e){return this.type=e,this}};function qp(i,e){let t=i.attributes.position.count,n=i.index.array,s=n.length,r=new At;for(let o in i.attributes){let c=i.attributes[o];if(c.isInterleavedBufferAttribute){let u=new c.array.constructor(c.count*c.itemSize);for(let f=0;f<c.count;f++)for(let h=0;h<c.itemSize;h++)u[f*c.itemSize+h]=c.array[f*c.data.stride+c.offset+h];if(c.itemSize===3&&u.BYTES_PER_ELEMENT===1){let f=new u.constructor(c.count*4);for(let h=0;h<c.count;h++)for(let p=0;p<3;p++)f[h*4+p]=u[h*3+p];c={array:f,itemSize:4,normalized:c.normalized}}else c={array:u,itemSize:c.itemSize,normalized:c.normalized}}A=new c.array.constructor(c.array.length*e);for(let u=0;u<e;u++)A.set(c.array,u*c.array.length);r.setAttribute(o,new vt(A,c.itemSize,c.normalized))}let a=new Float32Array(t*e);for(let o=0;o<e;o++)a.fill(o/(e-1),o*t,(o+1)*t);r.setAttribute("shell",new vt(a,1));let l=new Uint32Array(s*e);for(let o=0;o<e;o++)for(let c=0;c<s;c++)l[o*s+c]=n[c]+o*t;return r.setIndex(new vt(l,1)),r.userData.perLayer=s,r.userData.layers=e,r}function Kp(i={}){let e=new nn({vertexColors:!0,roughness:i.rough??.82,metalness:0,envMapIntensity:i.env??.7}),t=e.userData.u={uFreq:{value:i.freq??420},uLen:{value:i.len??1},uDroop:{value:i.droop??.95},uWet:{value:0},uSw:{value:new N},uFT:{value:0},uTip:{value:i.tip??1.25},uRim:{value:i.rim??.35},uThin:{value:i.thin??1}};return e.onBeforeCompile=n=>{Object.assign(n.uniforms,t),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
attribute float shell; attribute vec4 _fur; uniform float uLen,uDroop,uFT; uniform vec3 uSw; varying float vShell; varying vec3 vRest; varying float vL;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vShell=shell; vRest=position; vL=_fur.w; float fl=_fur.w*uLen;
transformed += fl*(normal*shell*(1.-.35*shell) + _fur.xyz*shell*shell*uDroop + shell*shell*(uSw+normal*.10*sin(uFT*3.1+position.z*9.+position.y*7.)+vec3(.12,0.,.10)*sin(uFT*2.3+position.x*11.+position.y*5.)));`),n.vertexShader=n.vertexShader.replace("#include <shadowmap_vertex>",`#ifdef USE_SHADOWMAP
worldPosition.xyz+=vec3(.7213,.4734,.5055)*.07;
#endif
#include <shadowmap_vertex>`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
varying float vShell; varying vec3 vRest; varying float vL; uniform float uFreq,uTip,uRim,uThin;
uint hu(uvec3 v){ v=v*1664525u+1013904223u; v.x+=v.y*v.z; v.y+=v.z*v.x; v.z+=v.x*v.y; v^=v>>16u; v.x+=v.y*v.z; return v.x; }
float strand(vec3 p,out float r2){ vec3 c=floor(p),f=p-c-.5; uint h=hu(uvec3(ivec3(c)+4096)); float r=float(h&1023u)/1023.; r2=float((h>>10u)&1023u)/1023.; return r-dot(f,f)*.55; }`).replace("#include <color_fragment>",`#include <color_fragment>
float fpx=length(fwidth(vRest))*uFreq; float oct=exp2(ceil(max(0.,log2(max(fpx*.55,1e-3))))); float r2; float st=strand(vRest*uFreq/oct,r2); r2=mix(r2,.5,smoothstep(2.,9.,fpx)*.7); st=mix(st,.55,smoothstep(3.,14.,fpx)*.6);
if(vShell>.001){ if(vL<.0018) discard; float need=(vShell*vShell*.80+vShell*.12)*uThin; if(st<need) discard; }
float occ=mix(mix(1.,.42,smoothstep(.006,.022,vL)),1.,smoothstep(0.,.75,vShell)); occ=mix(occ,.84,smoothstep(.7,2.6,fpx)*.75); r2=mix(r2,.5,smoothstep(.7,2.6,fpx)*.6); diffuseColor.rgb*=occ*(.80+.42*r2)*mix(1.,uTip,vShell*vShell);`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
{ float fr=pow(1.-saturate(dot(normalize(vViewPosition),normal)),3.); totalEmissiveRadiance+=diffuseColor.rgb*fr*uRim; }`)},e}var Jn=["hips","spine","chest","neck","head","clavL","armL","foreL","handL","thighL","shinL","footL","toeL","clavR","armR","foreR","handR","thighR","shinR","footR","toeR"],$h={anda:{v:1.371,per:1.1167,h:[[.0106,.8864,-.0159],[.007,.886,-.0145],[.0029,.8854,-.0113],[-.0022,.887,-.0041],[-.0065,.8932,.0034],[-.0093,.901,.009],[-.0139,.9093,.0145],[-.0179,.9118,.0157],[-.0203,.9087,.0166],[-.0222,.9033,.0156],[-.0231,.8999,.0139],[-.0239,.8987,.0117],[-.0244,.8961,.0076],[-.0247,.8918,.003],[-.0246,.8871,-.0021],[-.0234,.8841,-.0069],[-.022,.8833,-.0107],[-.0203,.885,-.0134],[-.0187,.8891,-.0157],[-.0156,.8932,-.0163],[-.012,.8957,-.0154],[-.0083,.896,-.0143],[-.0041,.8962,-.0118],[8e-4,.8954,-.005],[.0067,.8983,.0034],[.0098,.899,.0098],[.0149,.9006,.0146],[.0186,.8999,.0158],[.0211,.8985,.0168],[.0229,.8979,.0152],[.0238,.8987,.0136],[.0247,.8996,.0111],[.0248,.8981,.007],[.0253,.8944,.0026],[.025,.8914,-.0023],[.0236,.8899,-.0067],[.0223,.8894,-.0104],[.0204,.8892,-.013],[.0179,.8885,-.0154],[.0145,.887,-.0158]],c:[.1,.575],q:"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"},passo:{v:1.65,per:.975,h:[[.0117,.8806,-.0089],[.0088,.8805,-.0077],[.0052,.8811,-.0034],[.0018,.886,.0021],[-9e-4,.8931,.007],[-.0037,.9025,.0114],[-.0067,.9072,.0135],[-.0091,.904,.0131],[-.0112,.8991,.0115],[-.0132,.8963,.0105],[-.0152,.8948,.0089],[-.0155,.8935,.0056],[-.0156,.8911,.0022],[-.0159,.8884,-.0014],[-.0153,.8859,-.0025],[-.0157,.8831,-.0049],[-.0152,.8802,-.0073],[-.0144,.8801,-.0085],[-.0135,.8803,-.009],[-.0125,.8794,-.0088],[-.0108,.8775,-.0085],[-.0085,.8773,-.0083],[-.0059,.8774,-.0051],[-.0027,.8818,4e-4],[3e-4,.8888,.0052],[.0027,.8962,.0093],[.0058,.8982,.0105],[.0082,.8939,.0101],[.01,.8891,.0085],[.0124,.888,.0073],[.0144,.8884,.0057],[.0154,.8883,.0024],[.0157,.8869,-9e-4],[.0163,.8839,-.0047],[.0162,.8824,-.0064],[.017,.8811,-.0082],[.0163,.8798,-.0098],[.0155,.8806,-.0109],[.0143,.8815,-.0106],[.0135,.8817,-.0094]],c:[.125,.575],q:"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"},trote:{v:2.783,per:.8,h:[[-8e-4,.9532,.012],[-.0015,.9476,.0115],[-.0012,.937,.0106],[-.0013,.9236,.0104],[-.0019,.9081,.0112],[-.0046,.8926,.0094],[-.0068,.8805,.0046],[-.0081,.8706,-7e-4],[-.0097,.8678,-.005],[-.0109,.8709,-.0086],[-.0115,.8769,-.0115],[-.0093,.8872,-.0136],[-.0075,.9013,-.0131],[-.0059,.9167,-.0107],[-.0034,.9321,-.0065],[-.0017,.9451,-.0013],[6e-4,.9571,.0058],[.0022,.9652,.0107],[.0037,.9695,.013],[.0044,.9697,.0152],[.004,.9672,.0133],[.0045,.9611,.0122],[.0036,.9502,.01],[.0032,.9353,.0082],[.0031,.9184,.0069],[.0044,.9001,.0044],[.0051,.8844,-.0012],[.0048,.8717,-.0069],[.0056,.8653,-.0122],[.0065,.865,-.0171],[.0065,.8693,-.0202],[.0052,.8792,-.0213],[.0049,.8921,-.0205],[.0043,.9071,-.0175],[.0029,.9215,-.0126],[.0032,.934,-.007],[.0015,.9449,.0017],[.0013,.9531,.0085],[6e-4,.9571,.0124],[1e-4,.9566,.0155]],c:[.075,.375],q:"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"},corre:{v:4.288,per:.675,h:[[.0025,.92,.0109],[.0049,.9164,.012],[.0067,.9104,.0121],[.0079,.9024,.0122],[.0083,.8916,.0117],[.0065,.8815,.0055],[.005,.872,5e-4],[.005,.8648,-.0033],[.0039,.862,-.0094],[.0026,.861,-.0148],[5e-4,.8632,-.0179],[6e-4,.8699,-.0196],[9e-4,.8792,-.0191],[.0029,.8904,-.013],[.0038,.8998,-.008],[.0037,.9074,-.0028],[.0031,.9141,.0048],[.0032,.9215,.0074],[.0021,.9251,.0101],[.001,.9258,.0118],[-6e-4,.9249,.0136],[-.0026,.9215,.0146],[-.0049,.9143,.0143],[-.007,.9043,.0137],[-.0081,.8931,.0133],[-.0074,.8813,.0096],[-.0065,.8708,.0038],[-.0065,.8624,-.0021],[-.0057,.8587,-.0085],[-.0054,.8578,-.0134],[-.0025,.8596,-.0179],[-.0025,.8666,-.019],[-.0027,.8758,-.0178],[-.0035,.8871,-.0129],[-.0039,.8967,-.0081],[-.0033,.9047,-.0031],[-.0011,.911,.0062],[-.0019,.9187,.0059],[-1e-4,.9219,.0078],[.001,.9219,.0091]],c:[.1,.375],q:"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"},parado:{v:0,per:7.6833026,h:[[1e-4,.9299,.0039],[.0028,.9261,.0054],[2e-4,.927,3e-4],[-9e-4,.9279,-0],[-3e-4,.928,3e-4],[.0019,.9284,.0038],[.0031,.9278,.006],[.0013,.9261,.0092],[-.0039,.9255,.0123],[-.0088,.9245,.0148],[-.0122,.9255,.0124],[-.0123,.9279,.004],[.0023,.929,.004],[.0181,.9286,-.0023],[.0329,.9294,-.0021],[.0403,.9274,.0018],[.0399,.9292,.0052],[.0323,.9288,.0106],[.0197,.928,.0157],[.005,.9264,.0187],[-.0103,.9243,.0215],[-.0256,.9251,.0186],[-.0173,.9227,.0093],[.0188,.9213,.0028],[.0651,.9184,.0015],[.1021,.9146,.0092],[.1057,.914,.0162],[.0785,.9193,.0148],[.041,.9233,.0073],[.006,.9233,-.0014],[-.0199,.926,-.0056],[-.0354,.927,-.0116],[-.044,.9245,-.0187],[-.0424,.9269,-.0221],[-.0231,.9263,-.0244],[.002,.9246,-.0198],[.0271,.9226,-.0105],[.0526,.9221,-9e-4],[.0801,.9195,.0062],[.0912,.9184,.0084],[.0751,.9215,.0064],[.0381,.9226,.0032],[-.0085,.9219,4e-4],[-.0494,.9235,.0024],[-.0735,.9247,.006],[-.0844,.9237,.0054],[-.0929,.9225,5e-4],[-.1126,.9184,-.0068],[-.1318,.9194,-.0169],[-.1243,.9221,-.0184],[-.0831,.9203,-.0245],[-.0336,.9234,-.0297],[.0051,.9256,-.0277],[.0315,.9249,-.0251],[.0473,.924,-.0165],[.0537,.9218,-.0084],[.0517,.9219,-7e-4],[.0381,.9251,.004],[.011,.925,.0018],[-.0218,.9257,.0022],[-.0456,.9285,.0043],[-.0493,.9272,.0033],[-.036,.9279,.0045],[-.0185,.9289,.0055]],c:[0,1],q:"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"},nada:{v:1.2,per:2.3666572,h:[[.0067,0,-.0037],[-.0125,0,-3e-4],[-.0278,5e-4,.0039],[-.0407,.0033,.0107],[-.0532,.0062,.0125],[-.0633,.0086,.0073],[-.0733,.0086,-2e-4],[-.0798,.0069,-.0023],[-.0812,.0074,.0011],[-.0837,.0061,-.0022],[-.0822,.0024,-.0075],[-.0792,-5e-4,-.0043],[-.0753,-.0016,-.0071],[-.0716,-.0027,-.0126],[-.0666,-.0051,-.0119],[-.0565,-.005,-.0048],[-.048,-.0056,-.0015],[-.0372,-.0051,.0036],[-.0249,-.0035,.0133],[-.0119,-.0022,.0201],[.0044,-1e-4,.0202],[.0197,.0024,.0161],[.0318,.003,.0153],[.0485,.0038,.0242],[.0621,.0057,.0228],[.0662,.0026,.0172],[.0676,1e-4,.0073],[.0713,9e-4,.0027],[.0766,1e-4,.0012],[.0787,-9e-4,-.0058],[.0759,-.0029,-.0124],[.0739,-.0051,-.0118],[.073,-.0057,-.0123],[.0651,-.0064,-.017],[.0611,-.0066,-.0162],[.0557,-.0039,-.0131],[.0498,-.0015,-.0139],[.0386,-.0013,-.0182],[.025,-.0021,-.0141],[.0175,-7e-4,-.0062]],c:[0,1],q:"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"},boia:{v:1.2,per:1.6166602,h:[[.0021,.0068,-.0113],[.0023,.0109,-.0013],[.0016,.0138,.011],[6e-4,.016,.0224],[-5e-4,.0186,.0314],[-.0015,.0203,.0387],[-.0014,.0204,.0467],[3e-4,.0214,.0526],[.003,.0232,.0567],[.0046,.0251,.0561],[.0042,.0262,.0534],[.0039,.0259,.0492],[.0037,.0241,.0434],[.003,.0211,.036],[.0023,.0176,.0278],[.0014,.0141,.0188],[2e-4,.0099,.0096],[-.001,.0054,5e-4],[-.0022,7e-4,-.0076],[-.0029,-.0038,-.0142],[-.0033,-.0081,-.0199],[-.0034,-.0121,-.0262],[-.0029,-.0156,-.0317],[-.0026,-.0182,-.0357],[-.0025,-.0202,-.0394],[-.0027,-.0214,-.0414],[-.003,-.022,-.0411],[-.0032,-.0225,-.0385],[-.0028,-.023,-.0342],[-.0021,-.0231,-.0289],[-9e-4,-.0228,-.0242],[1e-4,-.0214,-.019],[6e-4,-.0195,-.0156],[7e-4,-.0178,-.0147],[6e-4,-.0162,-.0162],[4e-4,-.0144,-.019],[3e-4,-.0111,-.0197],[5e-4,-.0073,-.0196],[.001,-.0029,-.0187],[.0016,.002,-.0164]],c:[0,1],q:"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"}};var ms=Math.PI/180,ui=(i,e,t)=>new N(i,e,t),Q_=ui(1,0,0),Y_=ui(0,1,0),q_=ui(0,0,1),An=(i,e)=>{let t=i.length,n=(e%1+1)%1*t,s=Math.floor(n),r=n-s,a=i[(s+t-1)%t],l=i[s%t],o=i[(s+1)%t],c=i[(s+2)%t];return l+.5*r*(o-a+r*(2*a-5*l+4*o-c+r*(3*(l-o)+c-a)))},ps=.031,_c={hx:[1.3,-1.2,-3.8,-7,-1,6,4.4,2.6],hy:[0,0,0,1.6,5,.6,0,0],fx:[2.6,.7,-1.8,-4.6,-7,1,8,5.2],fy:[0,0,0,0,.8,5.4,1.4,0]},Zn={hx:[7,11,1,-12,-18,-15,-9,-1],hy:[2.5,0,0,0,5,8,7,5],h2:[6,10,10,0,-14,-13,-5,3],h2y:[4,1,0,0,1,6,7,6],fx:[-9,-2,3.5,11,19,12,1,-11],fy:[5,8,11,11,5,0,0,0],f2:[-6,2,7,12,20,24,15,4],f2y:[0,8,12,13,9,5,0,0],up:[.05,.02,0,.03,.08,.07,.02,.02],pt:[-3,1,9,9,3,-4,-6,-6],sp:[10,14,4,-6,-11,-7,-1,5]},Tc=class{constructor(e){this.b={},this.o=[],e.traverse(t=>{if(t.isBone){let n=t.parent&&t.parent.isBone?this.b[t.parent.name]:null,s={n:t,p:n,off:t.position.clone(),q:new Mt,w:ui(0,0,0)};this.b[t.name]=s,this.o.push(s)}}),this.root=this.o[0]}put(e,t,n){let s=this.b[e];return s.q.copy(t),s.p?(s.w.copy(s.off).applyQuaternion(s.p.q).add(s.p.w),s.n.quaternion.copy(s.p.q).invert().multiply(t)):(s.w.copy(n),s.n.position.copy(n),s.n.quaternion.copy(t)),s.w}},bc=new Mt,Ec=new Mt,Jp=new Mt,Et=(i,e=new Mt)=>e.setFromAxisAngle(Q_,i),Dn=(i,e=new Mt)=>e.setFromAxisAngle(Y_,i),Wr=(i,e=new Mt)=>e.setFromAxisAngle(q_,i),Jt=(i,e,t)=>i+(e-i)*t,rn=(()=>{let i={};for(let e in $h){let t=$h[e],n=atob(t.q),s=new Uint8Array(n.length);for(let l=0;l<s.length;l++)s[l]=n.charCodeAt(l);let r=new Int16Array(s.buffer),a=new Float32Array(r.length);for(let l=0;l<a.length;l++)a[l]=r[l]/32767;i[e]={...t,F:a,s:t.v*t.per,n:a.length/Jn.length/4}}return[i.anda,i.passo,i.trote,i.corre,i.parado,i.nada,i.boia]})(),Pc=Jn.length,yc=new Float32Array(Pc*4),Vr=new Float32Array(Pc*4),Zp=new Float32Array(Pc*4);function K_(i,e,t,n){let s=(e%1+1)%1*i.n,r=Math.floor(s),a=s-r,l=a*a,o=l*a,c=-.5*o+l-.5*a,u=1.5*o-2.5*l+1,f=-1.5*o+2*l+.5*a,h=.5*o-.5*l,p=Pc*4,g=i.F,v=(r+i.n-1)%i.n*p,m=r%i.n*p,x=(r+1)%i.n*p,y=(r+2)%i.n*p;for(let T=0;T<p;T+=4){let E=0;for(let _=0;_<4;_++)yc[T+_]=g[v+T+_]*c+g[m+T+_]*u+g[x+T+_]*f+g[y+T+_]*h,n&&(Zp[T+_]=yc[T+_]),E+=yc[T+_]*Zp[T+_];let d=E<0?-t:t;for(let _=0;_<4;_++)Vr[T+_]+=yc[T+_]*d}let b=i.h,S=T=>b[r%i.n][T]*(1-a)+b[(r+1)%i.n][T]*a;return[S(0),S(1),S(2)]}var Mc=(i,e)=>{Vr.fill(0);let t=[0,0,0],n=1;for(let[s,r,a]of e)if(Math.abs(a)>.001){let l=K_(s,r,a,n);n=0;for(let o=0;o<3;o++)t[o]+=l[o]*a}return Jn.forEach((s,r)=>i[s].set(Vr[r*4],Vr[r*4+1],Vr[r*4+2],Vr[r*4+3]).normalize()),t},Sc=xn.smoothstep,jn=xn.clamp,Rc=class{constructor(e){this.r=new Tc(e);let t=this.r.b,n=(s,r,a)=>new Mt().setFromUnitVectors(t[s].off.clone().normalize(),a.normalize());this.al={};for(let[s,r]of[["L",1],["R",-1]])this.al["thigh"+s]=n("shin"+s,0,ui(.045*r,-1,0)),this.al["shin"+s]=n("foot"+s,0,ui(.01*r,-1,-.02)),this.al["arm"+s]=n("fore"+s,0,ui(.13*r,-1,0)),this.al["fore"+s]=n("hand"+s,0,ui(-.04*r,-1,.05));this.ph=0,this.v=0,this.w=0,this.sw=0,this.t=0,this.lk={R:{x:0,z:0,on:0},L:{x:0,z:0,on:0}},this.q={};for(let s of Jn)this.q[s]=new Mt}leg(e,t){let n=this.r,s=n.b["thigh"+e],r=n.b["shin"+e],a=n.b["foot"+e],l=s.w,o=r.w.clone(),c=a.w.clone(),u=o.distanceTo(l),f=c.distanceTo(o),h=t.clone().sub(l),p=jn(h.length(),.3,(u+f)*.9985);h.normalize();let g=o.clone().sub(l),v=g.clone().addScaledVector(h,-g.dot(h));v.lengthSq()<1e-5&&v.set(0,0,1).applyQuaternion(s.q),v.addScaledVector(h,-v.dot(h)).normalize();let m=jn((u*u+p*p-f*f)/(2*u*p),-1,1),x=l.clone().addScaledVector(h,m*u).addScaledVector(v,Math.sqrt(1-m*m)*u),y=l.clone().addScaledVector(h,p),b=new Mt;b.setFromUnitVectors(g.normalize(),x.clone().sub(l).normalize()).multiply(s.q),n.put("thigh"+e,b.clone()),b.setFromUnitVectors(c.sub(o).normalize(),y.sub(x).normalize()).multiply(r.q),n.put("shin"+e,b.clone())}parado(e,t,n){this.pi=((this.pi??.1)+t/rn[4].per*(.1+.75*Sc(Math.sin(n*.31)+Math.sin(n*.173+1),.1,1.1)))%1;let s=Mc(e,[[rn[4],this.pi,1]]),r=Math.sin(n*1.75),a=Et(-r*.012);e.chest.premultiply(a);for(let l of"LR")for(let o of["clav","arm","fore","hand"])e[o+l].premultiply(a);return e.head.premultiply(Dn((Math.sin(n*.43)*.2+Math.sin(n*.19+2)*.26)*Sc(Math.sin(n*.23+1),-.3,.5))),s}nado(e,t,n){let s=this.fl=(this.fl??1)+((n<.35?1:0)-(this.fl??1))*Math.min(1,t*2.2);this.pn=((this.pn||0)+t*Jt(.12+n*.34,.42,s))%1;let r=this.qf||=Object.fromEntries(Jn.map(o=>[o,new Mt])),a=Mc(e,[[rn[5],this.pn,1]]),l=Et(-8*ms);for(let o of Jn)e[o].premultiply(l);if(s>.004){let o=Mc(r,[[rn[6],this.pn,1]]),c=Et(-66*ms),u=Et(-14*ms);for(let f of Jn)r[f].premultiply(c),(f==="head"||f==="neck")&&r[f].premultiply(f==="head"?Et(-36*ms):u),e[f].slerp(r[f],s);for(let f=0;f<3;f++)a[f]=Jt(a[f],o[f],s);a[1]-=.45*s}return a}update(e,t,n,s={}){this.t+=e;let r=this.t,a=this.r,l=s.ground;this.v+=(t-this.v)*Math.min(1,e*11+(e?0:1)),s.fix&&(this.v=t);let o=this.v;this.sw+=((n?1:0)-this.sw)*Math.min(1,e*4);let c=this.sw<.004?0:this.sw,u=o<rn[1].v?jn((o-rn[0].v)/(rn[1].v-rn[0].v),0,1):o<rn[2].v?1+Sc(o,1.85,2.65):2+Math.min(1.3,(o-rn[2].v)/(rn[3].v-rn[2].v));this.g=(this.g??u)+jn(u-(this.g??u),-e*5.5,e*5.5)*(e?1:0)+(e?0:u-(this.g??u));let f=Math.min(2,Math.floor(this.g)),h=this.g-f,p=[0,0,0,0],g=jn(this.g-1,0,1);p[f]=1-h,p[f+1]=h;let v=0;p.forEach((ne,le)=>{v+=ne*rn[le].s}),o<rn[0].v&&(v*=Math.pow(Math.max(o,.15)/rn[0].v,.42)),this.w+=(Sc(o,.02,.85)-this.w)*Math.min(1,e*(t>o?9:6)+(e?0:1));let m=this.w<.004?0:this.w,x=this.ph,y=e*(c>.5?.55+t*.3:Math.max(o/v,t<.2?.85*m:0));this.ph=(this.ph+y)%1;let b=s.fase??this.ph,S=this.q,T=this.qi||=Object.fromEntries(Jn.map(ne=>[ne,new Mt])),E=0,d=0,_=[];for(let ne=0;ne<4;ne++)Math.abs(p[ne])>.001&&(_.push([rn[ne],b,p[ne]]),E+=rn[ne].c[0]*p[ne],d+=rn[ne].c[1]*p[ne]);let I=Mc(S,_);if(m<1){let ne=this.parado(T,e,r);for(let le of Jn)S[le].copy(Ec.copy(T[le]).slerp(S[le],m));for(let le=0;le<3;le++)I[le]=Jt(ne[le],I[le],m)}if(c){let ne=this.nado(T,e,t);for(let le of Jn)S[le].slerp(T[le],c);for(let le=0;le<3;le++)I[le]=Jt(I[le],ne[le]+(le===1?.925:0),c)}else this.fl=1;let P=l?jn((l(0,.7)-l(0,-.2))/.9,-.6,.6):0;this.sl=(this.sl||0)+(P-(this.sl||0))*Math.min(1,e*5);let L=(jn((s.acc||0)*1.6,-9,10)+this.sl*13*m)*ms*(1-c),H=jn((s.look||0)+jn((s.turn||0)*.22,-.5,.5)*m,-1.15,1.15)*(1-c);S.hips.premultiply(Et(L*.35)),S.spine.premultiply(Et(L*.7));let B=Et(L),O=Dn(H*.1).multiply(B);S.chest.premultiply(O);for(let ne of"LR")for(let le of["clav","arm","fore","hand"])S[le+ne].premultiply(O);S.neck.premultiply(Dn(H*.35).multiply(Et(L*.6))),S.head.premultiply(Dn(H*.85).multiply(Et(L*.2)));for(let ne of"LR")S["hand"+ne].slerp(S["fore"+ne],.45);for(let[ne,le]of[["L",1],["R",-1]]){let Ie=jp.copy(a.b["fore"+ne].off).normalize().applyQuaternion(bc.copy(S.chest).invert().multiply(S["arm"+ne])).z;S["clav"+ne].copy(S.chest).multiply(Dn(-le*Ie*.28)).multiply(Wr(-le*.2*(1-c)))}let G=ui(I[0],I[1],I[2]);for(let ne of Jn)a.put(ne,S[ne],ne==="hips"?G:void 0);let V=ne=>{let le=a.b["foot"+ne],Ie=a.b["toe"+ne],xe=(re,et,Te)=>jp.set(0,et,Te).applyQuaternion(re.q).y+re.w.y;return Math.min(xe(le,-.072,-.055),xe(le,-.072,.03),xe(Ie,-.03,0),xe(Ie,-.03,.075))},W=Math.min(V("R"),V("L")),j=(1-c)*Math.max(-W*(1-g*m),-W),z=s.pos,q=z?Math.sin(z.a):0,ce=z?Math.cos(z.a):1,me=[];for(let[ne,le]of[["R",0],["L",.5]]){let Ie=a.b["foot"+ne].w.clone(),xe=a.b["toe"+ne].w,re=this.lk[ne],et=0,Te=0;if(z&&e>=0){let Ve=((b-le-E+.5)%1+1)%1-.5,ht=c<.3&&(m<.22||Ve>=0&&Ve<d-E&&m>.55),Xe=z.x+xe.x*ce+xe.z*q,gt=z.z+xe.z*ce-xe.x*q;if(ht){re.on||(re.on=1,re.wx=Xe+re.x,re.wz=gt+re.z,re.wa=z.a+(re.a||0),s.passo&&m>.4&&s.passo(ne,Ie,t));let je=(re.wa-z.a)%(2*Math.PI);je>Math.PI&&(je-=2*Math.PI),je<-Math.PI&&(je+=2*Math.PI),re.a=jn(je,-.55,.55),re.a!==je&&(re.wa=z.a+re.a),re.x=re.wx-Xe,re.z=re.wz-gt;let Pt=Math.hypot(re.x,re.z),pt=.17;Pt>pt&&(re.x*=pt/Pt,re.z*=pt/Pt,re.wx=Xe+re.x,re.wz=gt+re.z)}else{re.on=0;let je=Math.exp(-e*11);re.x*=je,re.z*=je,re.a=(re.a||0)*je}J_(re)>1.5&&(re.x=re.z=0),et=re.x*ce-re.z*q,Te=re.x*q+re.z*ce}Ie.x+=et,Ie.z+=Te,me.push([ne,Ie,l?jn(l(Ie.x,Ie.z+.05),-.45,.45):0])}let Pe=Math.min(me[0][2],me[1][2])*(1-c);this.gd=(this.gd||0)+(Pe-(this.gd||0))*Math.min(1,e*12+(e?0:1));let ee=j+this.gd;a.root.n.position.y+=ee;for(let ne of a.o)ne.w.y+=ee;if(c<.5)for(let[ne,le,Ie]of me){let xe=a.b["foot"+ne].q.clone(),re=a.b["toe"+ne].q.clone(),et=this.lk[ne].a||0;if(et){let ht=Dn(et);xe.premultiply(ht),re.premultiply(ht)}le.y+=j+Ie;let Te=V(ne)-this.gd,Ve=jn(1-Math.max(0,Te)/.1,0,1);if(this.leg(ne,le),l&&Ve>0){let Xe=Math.atan2(l(le.x,le.z+.04+.09)-l(le.x,le.z+.04-.09),.18),gt=Math.atan2(l(le.x+.09,le.z)-l(le.x-.09,le.z),2*.09),je=Et(-Xe*Ve).multiply(Wr(gt*Ve*.8));xe.premultiply(je),re.premultiply(je)}a.put("foot"+ne,xe),a.put("toe"+ne,re)}}},jp=ui(0,0,0),J_=i=>Math.hypot(i.x,i.z),$p=(i,e,t,n,s,r=.6)=>{let a=xn.clamp(Math.hypot(i,e),Math.max((t+n)*r,Math.abs(t-n)*1.03),(t+n)*.9985),l=Math.atan2(e,-i),o=Math.acos(xn.clamp((t*t+a*a-n*n)/(2*t*a),-1,1)),c=Math.acos(xn.clamp((n*n+a*a-t*t)/(2*n*a),-1,1));return[l+s*o,l-s*c]},wc={hx:[7,3.6,0,-3.8,-7.6,-5.5,1,6.5],hy:[0,0,0,0,1.2,6,6.2,2],fx:[7.4,3.6,0,-3.8,-7.4,-4.6,2.4,7.2],fy:[0,0,0,0,1.4,6.6,6.4,2]},em=["dy","dz","p","nk","hd","jw","fx","fp","hx","hp","tl","er","sp","kn"],tm={pe:[0,0,0,0,0,0,0,0,0,0,0,0,0,0],senta:[-.425,.15,.74,.02,.02,0,-.035,0,.43,1.02,1.15,0,.5,.22],uiva:[-.42,.155,.8,-.62,-1.02,.3,-.045,0,.43,1.02,1.15,.75,.5,.22],bebe:[-.085,.02,-.2,1.22,.92,.06,.11,.1,.02,0,.35,.25,.8,0],fareja:[-.03,.01,-.09,1.02,.55,0,.04,0,0,0,.45,0,.2,0],deita:[-.425,0,.03,.04,.1,0,.235,1.28,.4,1.06,1.25,.1,.9,1.12]},Cc=class{constructor(e){this.r=new Tc(e),this.ph=Math.random(),this.w=0,this.tr=0,this.rn=0,this.t=Math.random()*50,this.pit=0,this.act="pe",this.P={},this.Vv={};for(let n of em)this.P[n]=0,this.Vv[n]=0;this.yb=0;let t=this.r.b;this.L={},this.A={};for(let[n,s]of[["uarm","farm"],["farm","fcan"],["fcan","fpaw"],["thigh","shin"],["shin","hcan"],["hcan","hpaw"]]){let r=t[s+"L"].off;this.L[n]=Math.hypot(r.y,r.z),this.A[n]=Math.atan2(r.z,-r.y)}this.base=this.r.root.off.clone()}update(e,t,n,s=0,r=0,a){let l=xn.smoothstep,o=(re,et,Te)=>{this[re]+=(et-this[re])*Math.min(1,e*Te)};this.t+=e,o("w",Math.min(1,t/.6),7),o("tr",l(t,1.5,2.3),5),o("rn",l(t,4.2,5.6),5),o("yb",xn.clamp(r,-2.5,2.5)*.11,5);let c=this.w,u=this.tr,f=this.rn,h=Jt(Jt(.8,1.42,u),2.5,f);this.ph=(this.ph+e*t/h)%1;let p=tm[t>.25?"pe":this.act]||tm.pe;{let re=e;for(;re>0;){let et=Math.min(re,.02);re-=et,em.forEach((Te,Ve)=>{this.Vv[Te]+=((p[Ve]-this.P[Te])*34-this.Vv[Te]*10.6)*et,this.P[Te]+=this.Vv[Te]*et})}}let g=this.P,v=this.ph,m=this.r,x=this.t,y=Math.sin(x*2.1),b=this.L,S=this.A,T=f*c,E=u*(1-f)*c,d=n?[n(.09,.28),n(-.09,.28),n(.09,-.4+g.hx),n(-.09,-.4+g.hx)]:[0,0,0,0],_=(d[0]+d[1])/2,I=(d[2]+d[3])/2;o("pit",Math.atan2(_-I,.68),8);let P=this.act==="uiva"?1:0,L=this.act==="bebe"?Math.min(1,Math.max(0,g.nk)):0,H=Math.sin(v*4*Math.PI)*.008*c*(1-u)+Math.sin(v*4*Math.PI+.9)*.02*E+(An(Zn.up,v)-.045)*T,B=this.pit*(1-g.sp*.4)+g.p+An(Zn.pt,v)*ms*T,O=An(Zn.sp,v)*ms*T,G=Math.sin(v*2*Math.PI)*.035*c*(1-f),V=this.yb,W=Math.sin(v*2*Math.PI+.5)*.035*c*(1-f),j=(_+I)/2,z=Dn(G-V*.8).multiply(Wr(W)).multiply(Et(-B+O*.8));m.put("hips",z,ui(0,this.base.y+j+H-.012-.36*Math.sin(this.pit+An(Zn.pt,v)*ms*T)+g.dy+y*.003,this.base.z+g.dz)),m.put("spine",Dn(G*.3+V*.2).multiply(Et(-B+O*.1))),m.put("chest",Dn(-G+V).multiply(Wr(-W*.6)).multiply(Et(-B-O*.55)));let q=Jt(y*.012,Math.sin(v*4*Math.PI+.6)*Jt(.035,.022,u),c)+L*Math.sin(x*8.5)*.035+P*Math.sin(x*5)*.02,ce=Jt(Jt(Jt(0,.2,c),.16,u),.34,f)+g.nk,me=s*(1-f)*(1-Math.min(1,Math.abs(g.nk))),Pe=(1-c)*(1-Math.min(1,Math.abs(g.nk))),ee=B-g.p;m.put("neck",Dn(me*.45-G+V*1.9).multiply(Et(-ee*.5+ce+q))),m.put("head",Dn(me+V*2.4+Pe*(Math.sin(x*.37)*.32+Math.sin(x*.83+1)*.1)).multiply(Wr(Pe*Math.sin(x*.29)*.07)).multiply(Et(Jt(ce*.15,g.nk*.5+g.hd,Math.min(1,Math.abs(g.nk)*3))+q*.5-ee*.2))),m.put("jaw",bc.copy(m.b.head.q).multiply(Et(.02+T*.16+E*.1+Math.max(0,y)*.015+g.jw*(P?.8+.2*Math.sin(x*3.1):1)+L*Math.max(0,Math.sin(x*17))*.1,Ec)).clone());for(let re of["L","R"])m.put("ear"+re,bc.copy(m.b.head.q).multiply(Et(-T*.55-g.er*.7+Math.max(0,Math.sin(x*.9+(re==="L"?1:0))-.96)*5,Ec)).clone());let ne=Jt(.6,.24,Math.min(1,g.sp*1.4)),le=0;for(let[re,et]of[["L",1],["R",-1]]){let Te=re==="R",Ve=Te?0:.5,ht=(M,U,ae)=>Jt(Jt(M,U,u),ae,f)*c,Xe=ht(An(_c.fx,v+Ve)*ps-.03,An(wc.fx,v+Ve+.5)*ps-.02,(An(Te?Zn.fx:Zn.f2,v)-3)*ps)-.03*(1-c)+g.fx,gt=Math.max(0,ht(An(_c.fy,v+Ve),An(wc.fy,v+Ve+.5),An(Te?Zn.fy:Zn.f2y,v)*.95)*ps),je=ht(An(_c.hx,v+Ve)*ps,An(wc.hx,v+Ve)*ps,(An(Te?Zn.hx:Zn.h2,v)+2)*ps)+g.hx,Pt=Math.max(0,ht(An(_c.hy,v+Ve),An(wc.hy,v+Ve),An(Te?Zn.hy:Zn.h2y,v))*ps);if(a&&c>.5){let M=gt<.012,U=Pt<.012;M&&!this["a"+re]&&a(.09*et,.285+Xe,t),U&&!this["b"+re]&&a(.09*et,-.415+je,t),this["a"+re]=M,this["b"+re]=U}let pt=m.b.chest.q;m.put("scap"+re,bc.copy(pt).multiply(Et(-(Xe-g.fx)*.55,Ec)).clone());let ln=m.put("uarm"+re,Jp),Ft=Xe-g.fx,Ot=je-g.hx,Xt=.285+Xe,k=d[le]+.06+gt,R=S.fcan-gt*5.5+Ft*.35+g.fp;gt<.02&&(R+=Math.max(0,-Ft-.08)*-1.2);let K=Xt-Math.sin(R)*b.fcan,oe=k+Math.cos(R)*b.fcan,[Ae,Z]=$p(oe-ln.y,K-ln.z,b.uarm,b.farm,-1,ne);m.put("uarm"+re,Dn(V*.6).multiply(Et(-(Ae-S.uarm)))),m.put("farm"+re,Et(-(Z-S.farm))),m.put("fcan"+re,Et(-(R-S.fcan))),m.put("fpaw"+re,Et(gt>.015?Math.min(1.1,gt*6):-this.pit));let Oe=m.put("thigh"+re,Jp);Xt=-.415+je,k=d[2+le]+.07+Pt,R=S.hcan-Ot*.55+(Ot<-.12?(Ot+.12)*1.6:0)+Math.min(.5,Pt*1.4)*(Ot>0?1:-.3)+g.hp;let ge=Xt-Math.sin(R)*b.hcan,X=k+Math.cos(R)*b.hcan;[Ae,Z]=$p(X-Oe.y,ge-Oe.z,b.thigh,b.shin,1,ne);let C=Wr(-et*g.kn).multiply(Dn(et*g.sp*.25));m.put("thigh"+re,C.clone().multiply(Et(-(Ae-S.thigh)))),m.put("shin"+re,C.clone().multiply(Et(-(Z-S.shin)))),m.put("hcan"+re,Et(-(R-S.hcan))),m.put("hpaw"+re,Et(Pt>.015?Math.min(1.2,Pt*5):-this.pit)),le++}let Ie=Jt(Jt(Jt(0,-.35,c),-.5,u),-.8,f)-g.tl,xe=Jt(Math.sin(x*1.3)*.1,Math.sin(v*2*Math.PI)*.13,c)-V*1.6;for(let re=1;re<5;re++)m.put("tail"+re,Dn(xe*(.5+re*.35)+g.sp*(re-1)*.18).multiply(Et(-Ie*(1+(re-2.5)*(g.tl>.8?.1:-.1))+(re-1)*.05*Math.sin(x*1.9-re)*.4)))}};var Ic=tt,Z_="directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ]",ef=Ic.lights_fragment_begin.split(`
`),nm=ef.findIndex(i=>i.includes(Z_));nm>0?(ef.splice(nm+1,0,"#ifdef LUZ","directLight.color *= luzExtra();","#endif"),Ic.lights_fragment_begin=ef.join(`
`)):console.error("luz: three mudou");{let i=Ic.shadowmap_pars_fragment,e=i.indexOf("float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;"),t=i.indexOf(") * 0.2;",e);e>0&&t>0?Ic.shadowmap_pars_fragment=i.slice(0,e)+`
#ifdef LUZV
shadow=texture(shadowMap,shadowCoord.xyz);
#else
float phi=interleavedGradientNoise(gl_FragCoord.xy)*PI2; vec2 q=vec2(cos(phi),sin(phi))*radius,w=vec2(-q.y,q.x); shadow=(texture(shadowMap,vec3(shadowCoord.xy+q*.9,shadowCoord.z))+texture(shadowMap,vec3(shadowCoord.xy-q*.45,shadowCoord.z))+texture(shadowMap,vec3(shadowCoord.xy+w*.7,shadowCoord.z))+texture(shadowMap,vec3(shadowCoord.xy-w*.8,shadowCoord.z)))*.25;
#endif
`+i.slice(t+8):console.error("sombra: three mudou")}var ji={tFS:{value:null},mFS:{value:new Ge},uShC:{value:new $e(0,0,30,0)},tFN:{value:null},uLT:{value:0},uFS:{value:0},uCloud:{value:1}},im=`uniform highp sampler2DShadow tFS; uniform mat4 mFS; uniform float uFS;
float longe(vec3 wp){ vec4 c=mFS*vec4(wp+vec3(.18,.14,.13),1.); vec3 q=c.xyz/c.w; if(uFS<.5||q.x<0.||q.x>1.||q.y<0.||q.y>1.) return 1.; `,j_=`
#ifdef LUZ
uniform sampler2D tFN; uniform float uLT,uCloud; varying float vNu;
#ifdef LUZV
uniform vec4 uShC; varying float vFx; ${im} return texture(tFS,q); }
#endif
#endif
`,$_=`
#ifdef LUZ
{ vec3 wq=cameraPosition+mvPosition.xyz*mat3(viewMatrix); vec2 q=wq.xz*.0030+uLT*vec2(.0022,.0013); float a=textureLod(tFN,q,1.).r*.84+textureLod(tFN,q*3.7+.31,1.).g*.16; vNu=mix(1.,mix(1.,.42,smoothstep(.585,.70,a)),uCloud);
#ifdef LUZV
float d=distance(wq.xz,uShC.xy)/uShC.z; vFx=d<.72?1.:mix(1.,longe(wq),smoothstep(.72,.96,d));
#endif
}
#endif
#include <fog_vertex>`,ey=`
#ifdef LUZ
varying float vNu;
#ifdef LUZV
varying float vFx; float luzExtra(){ return vNu*vFx; }
#else
uniform vec4 uShC; ${im} vec2 e=vec2(.00022,0.); return texture(tFS,vec3(q.xy+e.xy,q.z))*.25+texture(tFS,vec3(q.xy-e.xy,q.z))*.25+texture(tFS,vec3(q.xy+e.yx,q.z))*.25+texture(tFS,vec3(q.xy-e.yx,q.z))*.25; }
float luzExtra(){ vec3 wp=cameraPosition-vViewPosition*mat3(viewMatrix); float d=distance(wp.xz,uShC.xy)/uShC.z; return d<.72?vNu:vNu*mix(1.,longe(wp),smoothstep(.72,.96,d)); }
#endif
#endif
`;function hi(i,e={}){let t=i.onBeforeCompile,n=i.customProgramCacheKey?i.customProgramCacheKey():"";return i.defines={...i.defines||{},LUZ:""},e.v&&(i.defines.LUZV=""),e.longe&&(i.defines.LONGE=""),i.onBeforeCompile=(s,r)=>{t&&t(s,r),Object.assign(s.uniforms,ji),s.fragmentShader=s.fragmentShader.replace("void main() {",ey+`
void main() {`),s.vertexShader=s.vertexShader.replace("void main() {",j_+`
void main() {`).replace("#include <fog_vertex>",$_)},i.customProgramCacheKey=()=>n+"L"+(e.v||0)+(e.longe||0),i}function sm(i,e,t,n,s){let r=new qi(16777215,1);r.castShadow=!0,r.shadow.mapSize.set(n,n);let a=r.shadow.camera;Object.assign(a,{left:-150,right:150,top:112,bottom:-112,near:1,far:420}),a.updateProjectionMatrix(),r.shadow.normalBias=0,r.position.set(120,0,75).addScaledVector(t,210),r.target.position.set(120,0,75),r.updateMatrixWorld(),r.target.updateMatrixWorld();let l=i.shadowMap.render;i.shadowMap.render=function(o,c,u){i.shadowMap.render=l;let f=s(),h=i.shadowMap.autoUpdate,p=i.shadowMap.needsUpdate;i.shadowMap.autoUpdate=!0,l.call(i.shadowMap,[r],c,u),f(),i.shadowMap.autoUpdate=h,i.shadowMap.needsUpdate=p,ji.tFS.value=r.shadow.map.depthTexture||r.shadow.map.texture,ji.mFS.value.copy(r.shadow.matrix),ji.uFS.value=1,l.call(i.shadowMap,o,c,u)}}var ty="varying vec2 vU; void main(){ vU=uv; gl_Position=vec4(position.xy,0.,1.); }",ny={type:zt,generateMipmaps:!1},iy={type:La,format:Ba,generateMipmaps:!1},tf=new At;tf.setAttribute("position",new dt([-1,-1,0,3,-1,0,-1,3,0],3));tf.setAttribute("uv",new dt([0,0,2,0,0,2],2));var Dc=class{constructor(e){this.R=e,this.H=e.extensions.has("EXT_color_buffer_float")?iy:ny,this.cam=new Yi(-1,1,1,-1,0,1),this.sc=new Cs,this.sc.matrixWorldAutoUpdate=!1,this.q=new Bt(tf),this.q.frustumCulled=!1,this.sc.add(this.q);let t=(s,r,a={})=>new Yt({vertexShader:ty,fragmentShader:"precision highp float; varying vec2 vU; "+s,uniforms:r,depthTest:!1,depthWrite:!1,toneMapped:!1,...a}),n=()=>({value:null});this.blit=t("uniform sampler2D tC; void main(){ gl_FragColor=vec4(texture2D(tC,vU).rgb,1.); }",{tC:n()}),this.down=t("uniform sampler2D tC; uniform vec2 uP; uniform float uK; vec3 g(vec2 o){ return min(texture2D(tC,vU+o*uP).rgb,vec3(24.)); } void main(){ vec3 c=(g(vec2(-1.,-1.))+g(vec2(1.,-1.))+g(vec2(-1.,1.))+g(vec2(1.,1.)))*.25; if(uK>0.){ float l=max(c.r,max(c.g,c.b)); c*=max(0.,l-uK)/max(l,1e-3); } gl_FragColor=vec4(c,1.); }",{tC:n(),uP:{value:new Ne},uK:{value:0}}),this.up=t("uniform sampler2D tC; uniform vec2 uP; void main(){ vec3 c=texture2D(tC,vU).rgb*4.; c+=(texture2D(tC,vU+vec2(uP.x,0.)).rgb+texture2D(tC,vU-vec2(uP.x,0.)).rgb+texture2D(tC,vU+vec2(0.,uP.y)).rgb+texture2D(tC,vU-vec2(0.,uP.y)).rgb)*2.; c+=texture2D(tC,vU+uP).rgb+texture2D(tC,vU-uP).rgb+texture2D(tC,vU+vec2(uP.x,-uP.y)).rgb+texture2D(tC,vU+vec2(-uP.x,uP.y)).rgb; gl_FragColor=vec4(c/16.,1.); }",{tC:n(),uP:{value:new Ne}},{blending:Hs}),this.ray=t("uniform sampler2D tC; uniform highp sampler2D tD; uniform vec2 uS; uniform float uI; float ih(vec2 p){ return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715)))); } void main(){ vec2 d=(uS-vU)/16.; float ln=length(uS-vU); vec2 p=vU+d*ih(gl_FragCoord.xy); float w=1.; vec3 c=vec3(0.); for(int i=0;i<14;i++){ if(p.x>0.&&p.x<1.&&p.y>0.&&p.y<1.){ float z=texture2D(tD,p).r; if(z>.99999){ vec3 q=min(texture2D(tC,p).rgb,vec3(6.)); c+=q*w*smoothstep(.55,1.4,dot(q,vec3(.33))); } } p+=d; w*=.915; } gl_FragColor=vec4(c/14.*uI*exp(-ln*1.4),1.); }",{tC:n(),tD:n(),uS:{value:new Ne},uI:{value:0}}),this.fin=t(`uniform sampler2D tC,tB,tR; uniform float uB,uE,uT; uniform vec2 uP;
vec3 aces(vec3 x){ mat3 a=mat3(.59719,.07600,.02840,.35458,.90834,.13383,.04823,.01566,.83777),b=mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602); x=a*x; x=(x*(x+.0245786)-.000090537)/(x*(.983729*x+.4329510)+.238081); return clamp(b*x,0.,1.); }
void main(){ vec3 m=texture2D(tC,vU).rgb,c=m; vec3 n=(texture2D(tC,vU+vec2(uP.x,0.)).rgb+texture2D(tC,vU-vec2(uP.x,0.)).rgb+texture2D(tC,vU+vec2(0.,uP.y)).rgb+texture2D(tC,vU-vec2(0.,uP.y)).rgb)*.25; vec3 dl=m-n; c+=clamp(dl,-.08*(m+.1),.08*(m+.1))*.9;   /* nitidez leve */
 c+=texture2D(tB,vU).rgb*uB+texture2D(tR,vU).rgb*vec3(1.,.90,.70); c=aces(c*uE*1.6667*.72);
 float l=dot(c,vec3(.2126,.7152,.0722)); c=mix(vec3(l),c,1.12); c=mix(c,c*c*(3.-2.*c),.22); c*=mix(vec3(.965,.99,1.05),vec3(1.035,1.0,.955),smoothstep(.08,.75,l));
 vec2 q=vU-.5; c*=1.-dot(q,q)*.34; c=mix(c*12.92,1.055*pow(max(c,vec3(1e-5)),vec3(1./2.4))-.055,step(.0031308,c)); c+=(fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))-.5)/255.; gl_FragColor=vec4(c,1.); }`,{tC:n(),tB:n(),tR:n(),uB:{value:.11},uE:{value:1},uT:{value:0},uP:{value:new Ne}}),this.black=new En(new Uint8Array([0,0,0,255]),1,1),this.black.needsUpdate=!0}size(e,t,n){this.free();let s=this.H;this.w=e,this.h=t;let r=()=>{let o=new li(e,t,Gn);return o.minFilter=o.magFilter=bt,o};this.A=new Wt(e,t,{...s,samples:n,depthTexture:r()}),this.B=new Wt(e,t,{...s,depthBuffer:!1}),this.L=[];let a=e,l=t;for(let o=0;o<5;o++)a=Math.max(2,a>>1),l=Math.max(2,l>>1),this.L.push(new Wt(a,l,{...s,depthBuffer:!1}));this.rr=new Wt(e>>2,t>>2,{...s,depthBuffer:!1})}free(){for(let e of[this.A,this.B,this.rr,...this.L||[]])e&&(e.depthTexture&&e.depthTexture.dispose(),e.dispose());this.A=null}pass(e,t){this.q.material=e,this.R.setRenderTarget(t),this.R.render(this.sc,this.cam)}copy(){let e=this.blit.uniforms;e.tC.value=this.A.texture,this.R.autoClear=!1,this.pass(this.blit,this.B)}finish(e,t,n){let s=this.R,r=s.autoClear;s.autoClear=!1;let a=this.down.uniforms,l=this.L,o=this.B,c=this.w,u=this.h;for(let p=0;p<5;p++)a.tC.value=o.texture,a.uP.value.set(1/c,1/u),a.uK.value=p?0:1.05,this.pass(this.down,l[p]),o=l[p],c=o.width,u=o.height;let f=this.up.uniforms;for(let p=4;p>0;p--)f.tC.value=l[p].texture,f.uP.value.set(1/l[p].width,1/l[p].height),this.pass(this.up,l[p-1]);let h=this.fin.uniforms;if(t>.01){let p=this.ray.uniforms;p.tC.value=this.B.texture,p.tD.value=this.A.depthTexture,p.uS.value.copy(e),p.uI.value=t,this.pass(this.ray,this.rr),h.tR.value=this.rr.texture}else h.tR.value=this.black;h.tC.value=this.B.texture,h.tB.value=l[0].texture,h.uE.value=n,h.uP.value.set(1/this.w,1/this.h),this.pass(this.fin,null),s.autoClear=r}};var Nc=class{async load(e,t=""){let n=this.m=await(await fetch(e+"terra.json"+t)).json(),s=(await fetch(e+"terra.bin"+t)).body.pipeThrough(new DecompressionStream("gzip")),r=new Int16Array(await new Response(s).arrayBuffer()),a=n.nx*n.ny,{nx:l,ny:o}=n,c=[];for(let p=0;p<7;p++){let g=new Float32Array(a),v=[.001,1/500,1/3e4,1/3e4,1/2e4,1/2e4,1/2e4][p];for(let m=0;m<o;m++){let x=0;for(let y=0;y<l;y++)x=x+r[p*a+m*l+y]<<16>>16,g[m*l+y]=x*v}c.push(g)}[this.h,this.d,this.g,this.o,this.fx,this.fy,this.rio]=c;{let p=new Uint8Array(a*4);for(let v=0;v<a;v++)p[v*4]=127.5+c[4][v]*127,p[v*4+1]=127.5+c[5][v]*127,p[v*4+2]=c[6][v]*255,p[v*4+3]=255;let g=this.mask=new En(p,l,o);g.minFilter=g.magFilter=_t,g.needsUpdate=!0}let u=new Uint16Array(a*4),f=Si.toHalfFloat;for(let p=0;p<a;p++)u[p*4]=f(this.h[p]),u[p*4+1]=f(this.d[p]),u[p*4+2]=f(this.g[p]),u[p*4+3]=f(this.o[p]);let h=this.tex=new En(u,l,o,In,zt);h.minFilter=h.magFilter=_t,h.needsUpdate=!0,this.shade=new Uint8Array(a).fill(255),this.map=new $e(n.x0,n.z0,1/(l*n.px),1/(o*n.px)),this.half=new Ne(.5/l,.5/o)}s(e,t,n){let s=this.m,r=(t-s.x0)/s.px,a=(n-s.z0)/s.px;r=Math.max(0,Math.min(s.nx-1.001,r)),a=Math.max(0,Math.min(s.ny-1.001,a));let l=Math.floor(r),o=Math.floor(a),c=r-l,u=a-o,f=o*s.nx+l;return(e[f]*(1-c)+e[f+1]*c)*(1-u)+(e[f+s.nx]*(1-c)+e[f+s.nx+1]*c)*u}y(e,t){return this.s(this.h,e,t)}blob(e,t,n,s){let r=this.m,a=Math.ceil(n/r.px),l=Math.round((e-r.x0)/r.px),o=Math.round((t-r.z0)/r.px);for(let c=-a;c<=a;c++)for(let u=-a;u<=a;u++){let f=Math.hypot(u,c)*r.px/n;if(f>=1||l+u<0||o+c<0||l+u>=r.nx||o+c>=r.ny)continue;let h=(o+c)*r.nx+l+u,p=1-s*(1-f*f)*(1-f*f);this.shade[h]=Math.round(this.shade[h]*p)}}shadeTex(){let e=new En(this.shade,this.m.nx,this.m.ny,Gs,gn);return e.minFilter=e.magFilter=_t,e.unpackAlignment=1,e.needsUpdate=!0,e}},Ys="uniform sampler2D tMk; uniform sampler2D tH; uniform vec4 uMap; uniform vec2 uHalf; vec4 ter(vec2 p){ return texture2D(tH,clamp((p-uMap.xy)*uMap.zw+uHalf,0.,1.)); } vec4 msk(vec2 p){ vec4 m=texture2D(tMk,clamp((p-uMap.xy)*uMap.zw+uHalf,0.,1.)); m.xy=m.xy*2.-1.; return m; }",rm=[[.86,.51,23,.115],[.98,-.2,13.5,.07],[.55,.83,7.6,.04],[-.25,.97,4.7,.022]],sy=`void waves(vec2 p,float t,float a,out vec3 o,out vec2 g){ o=vec3(0.); g=vec2(0.); vec4 W; ${rm.map(i=>`W=vec4(${i.map(e=>e.toFixed(4)).join(",")}); { float k=6.28318/W.z,c=sqrt(9.8*k),f=k*dot(W.xy,p)-c*t; o.y+=W.w*sin(f); o.xz+=W.xy*W.w*.75*cos(f); g+=W.xy*k*W.w*cos(f); }`).join(`
`)} o*=a; g*=a; }`,am=(i,e,t,n)=>{let s=0;for(let[r,a,l,o]of rm){let c=6.28318/l,u=Math.sqrt(9.8*c);s+=o*Math.sin(c*(r*i+a*e)-u*t)}return s*n},Fc="float h1(vec2 p){ vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z);} float n2(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);} float fb(vec2 p){ return n2(p)*.5+n2(p*2.1+7.)*.28+n2(p*4.3+3.)*.15+.035; }",ry=`uniform sampler2D tNo; float fbt(vec2 p){ return texture2D(tNo,p*.03125).r; }
`,Lc=(i,e)=>{let t=Math.imul(i|0,374761393)^Math.imul(e|0,668265263);return t=Math.imul(t^t>>>13,1274126177),((t^t>>>16)>>>0)/4294967296},Qs=(i,e,t)=>{let n=Math.floor(i),s=Math.floor(e),r=i-n,a=e-s,l=r*r*(3-2*r),o=a*a*(3-2*a),c=g=>t?(g%t+t)%t:g,u=c(n),f=c(n+1),h=c(s),p=c(s+1);return(Lc(u,h)*(1-l)+Lc(f,h)*l)*(1-o)+(Lc(u,p)*(1-l)+Lc(f,p)*l)*o};function om(){let e=new Uint8Array(262144);for(let n=0;n<512;n++)for(let s=0;s<512;s++){let r=s/16,a=n/16;e[n*512+s]=255*(Qs(r,a,32)*.5+Qs(r*2+200,a*2+200,64)*.28+Qs(r*4+900,a*4+900,128)*.15+.035)}let t=new En(e,512,512,Gs);return t.wrapS=t.wrapT=On,t.magFilter=_t,t.minFilter=kn,t.generateMipmaps=!0,t.unpackAlignment=1,t.needsUpdate=!0,t}var Uc=`float sPh(vec2 p,float t){ return t/6.4+n2(p*.021)*1.5+n2(p*.085+5.)*.24; }
float lvlp(float ph,vec2 p,float t,float sea){ float u=fract(ph); float g=smoothstep(0.,.20,u)*(1.-smoothstep(.20,.94,u)); g*=.80+.55*(n2(p*.34+floor(ph)*7.3)-.5)+.30*(n2(p*1.15-floor(ph)*3.1)-.5)+.20; return mix(.008*sin(t*1.3+p.x*.8+p.y*.5),g*.27-.035,sea); }
float lvl(vec2 p,float t,float sea){ return lvlp(sPh(p,t),p,t,sea); }
float wav(vec2 p,float t,float s,float sea){ float A=.40*smoothstep(-.4,4.2,s)*(1.-smoothstep(8.,26.,s))*sea*(.55+.9*n2(p*.05+t*.02)); float u=fract(sPh(p,t)+s/11.),b=u*11.,f=(1.-u)*11.; return A*(exp(-b*b/6.5)+exp(-f*f/2.6)); }
float nivel(vec2 p,float t,vec4 t4,float sea){ float s=-t4.g; return wav(p,t,s,sea)+lvl(p,t,sea)*(1.-smoothstep(1.,9.,s)); }`,ay=`#define NR 12
uniform vec4 uRip[NR]; uniform int uNR; vec3 rip(vec2 p,float t){ vec3 o=vec3(0.); for(int i=0;i<NR;i++){ if(i>=uNR) break; vec4 r=uRip[i]; vec2 d=p-r.xy; float l=length(d),a=t-r.z; if(a<0.||a>3.2||l>4.5) continue; float x=l-a*1.05-.06; float e=exp(-x*x*9.)*exp(-a*1.25)*r.w*smoothstep(0.,.12,l); o.xy+=d/max(l,.01)*cos(x*15.)*e; o.z+=max(0.,sin(x*15.+1.))*e; } return o; }`,Ja=i=>i-Math.floor(i),Bc=(i,e)=>{let t=Ja(i*.1031),n=Ja(e*.1031),s=t,r=t*(n+33.33)+n*(s+33.33)+s*(t+33.33);return t+=r,n+=r,s+=r,Ja((t+n)*s)},qa=(i,e)=>{let t=Math.floor(i),n=Math.floor(e),s=i-t,r=e-n;return s=s*s*(3-2*s),r=r*r*(3-2*r),(Bc(t,n)*(1-s)+Bc(t+1,n)*s)*(1-r)+(Bc(t,n+1)*(1-s)+Bc(t+1,n+1)*s)*r},Ka=(i,e,t)=>(t=Math.min(1,Math.max(0,(t-i)/(e-i))),t*t*(3-2*t));function lm(i,e,t,n){let s=-i.s(i.d,e,t),r=1-i.s(i.rio,e,t),a=n/6.4+qa(e*.021,t*.021)*1.5+qa(e*.085+5,t*.085+5)*.24,l=0;if(s<26&&r>.01){let o=.4*Ka(-.4,4.2,s)*(1-Ka(8,26,s))*r*(.55+.9*qa(e*.05+n*.02,t*.05+n*.02)),c=Ja(a+s/11),u=c*11,f=(1-c)*11;l=o*(Math.exp(-u*u/6.5)+Math.exp(-f*f/2.6))}if(s<9){let o=Ja(a),c=Math.floor(a),u=Ka(0,.2,o)*(1-Ka(.2,.94,o))*(1+.55*(qa(e*.34+c*7.3,t*.34+c*7.3)-.5)+.3*(qa(e*1.15-c*3.1,t*1.15-c*3.1)-.5));l+=(u*.27-.035)*r*(1-Ka(1,9,s))}return l}var Ii=16;function Za(i,e){let t=[],n=[],s=Ii/i;for(let a=0;a<=i;a++)for(let l=0;l<=i;l++)t.push(l*s,0,a*s);for(let a=0;a<i;a++)for(let l=0;l<i;l++){let o=a*(i+1)+l,c=o+1,u=o+i+1,f=u+1;n.push(o,u,c,c,u,f)}if(e){let a=[];for(let o=0;o<=i;o++)a.push(o);for(let o=1;o<=i;o++)a.push(o*(i+1)+i);for(let o=i-1;o>=0;o--)a.push(i*(i+1)+o);for(let o=i-1;o>=0;o--)a.push(o*(i+1));let l=t.length/3;for(let o of a)t.push(t[o*3],-1,t[o*3+2]);for(let o=0;o<a.length-1;o++)n.push(a[o],a[o+1],l+o,a[o+1],l+o+1,l+o)}let r=new At;return r.setAttribute("position",new dt(t,3)),r.setAttribute("normal",new dt(t.map((a,l)=>l%3===1?1:0),3)),r.setAttribute("uv",new dt(new Float32Array(t.length/3*2),2)),r.setIndex(n),r}function cm(i,e){let t=new nn({roughness:1,metalness:0,envMapIntensity:.55});return t.defines={USE_UV:""},t.onBeforeCompile=n=>{Object.assign(n.uniforms,i,{tG:{value:e.grama},tGn:{value:e.grama_n},tM:{value:e.mata},tMn:{value:e.mata_n},tA:{value:e.areia},tAn:{value:e.areia_n},tF:{value:e.agua_f}}),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
${Ys}
${Fc}
${Uc}
uniform float uT; varying vec2 vP; varying float vH; varying float vPh;`).replace("#include <beginnormal_vertex>","vec2 wp=position.xz+instanceMatrix[3].xz; float e=.5; float hh=ter(wp).r; vec3 objectNormal=normalize(vec3(ter(wp-vec2(e,0.)).r-ter(wp+vec2(e,0.)).r,2.*e,ter(wp-vec2(0.,e)).r-ter(wp+vec2(0.,e)).r)); vP=wp; vH=hh; vPh=sPh(wp,uT);").replace("#include <begin_vertex>","vec3 transformed=vec3(position.x,hh+min(position.y,0.)*.6,position.z);"),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
${Ys}
${Fc}
${Uc}
${ry}uniform float uRefr; varying vec2 vP; varying float vH; varying float vPh; uniform sampler2D tG,tGn,tM,tMn,tA,tAn,tF,tS; uniform float uT; vec3 gN; float gR;`).replace("#include <map_fragment>",`
vec4 MK=msk(vP); float sea=1.-MK.z,tg=ter(vP).b; float und=max(0.,-vH); vec2 P=vP;
if(und>.001){ vec2 w1=texture2D(tF,vP*.11+uT*vec2(.021,.013)).bb,w2=texture2D(tF,vP*.17-uT*vec2(.017,.02)).bb; P+=(w1.x-w2.x)*min(und,1.6)*.38; }   /* refra\xE7\xE3o: o fundo treme */
float sS=texture2D(tS,(vP-uMap.xy)*uMap.zw+uHalf).r,big=fbt(vP*.055),med=fbt(vP*.31+4.); float gb=max(tg,MK.z*smoothstep(.10,.52,vH+(med-.5)*.45)); float gm=smoothstep(.34,.66,gb+(med-.5)*.55); float fo=smoothstep(.45,.62,big+(med-.5)*.35+(1.-sS)*.35);
/* cada ponto l\xEA s\xF3 as texturas que aparecem nele */
vec2 u1=P*.36,u2=mat2(.8,.6,-.6,.8)*P*.083; vec3 cl=vec3(0.),nl=vec3(0.);
if(gm<.996){ vec3 cs=mix(texture2D(tA,P*.27).rgb,texture2D(tA,u2).rgb,.4); cs*=vec3(1.72,1.62,1.52)*(.90+.24*med); cs*=.93+.16*h1(floor(vP*210.)); cs=mix(cs,cs*vec3(.45,.45,.41),MK.z); vec3 ns=mix(texture2D(tAn,P*.105).xyz,texture2D(tAn,mat2(.9,.44,-.44,.9)*P*.31).xyz,.45); ns.xy=(ns.xy-.5)*1.05+.5; cl=cs*(1.-gm); nl=ns*(1.-gm); }
if(gm>.004){ vec3 cv=vec3(0.),nv=vec3(0.); if(fo<.996){ vec3 cg=mix(texture2D(tG,u1).rgb,texture2D(tG,u2).rgb,.38)*vec3(.42,.70,.33)*(.78+.5*big); cv=cg*(1.-fo); nv=texture2D(tGn,u1).xyz*(1.-fo); } if(fo>.004){ vec3 cm=mix(texture2D(tM,P*.30).rgb,texture2D(tM,u2*1.1).rgb,.35)*vec3(.74,.86,.58); cv+=cm*fo; nv+=texture2D(tMn,P*.30).xyz*fo; } cl+=cv*gm; nl+=nv*gm; } gR=mix(.92,.97,gm);
float LV=vH<.6?lvlp(vPh,vP,uT,sea):-9.; float mw=mix(.10,.27,sea)+(med-.5)*.07; float wet=smoothstep(mw+.05,mw-.09,vH); float film=smoothstep(.055,.0,vH-LV)*sea; cl*=mix(1.,.47,wet); gR=mix(gR,mix(.62,.10,film),wet*(1.-gm*.7)); nl=mix(nl,vec3(.5,.5,1.),wet*mix(.45,.92,film));
if(abs(vH-mw-.03)<.056&&sea>.05&&gm<.95){ float ln=smoothstep(.030,.0,abs(vH-mw-.03+(fbt(vP*1.7)-.5)*.05))*sea*(1.-gm); cl=mix(cl,cl*vec3(.42,.36,.28),ln*smoothstep(.45,.7,fbt(vP*4.))*.75); }
if(vH<LV){ float dp=LV-vH; vec2 q=vP*.16; float ca=min(texture2D(tF,q+uT*vec2(.018,.011)).g,texture2D(tF,q*1.23-uT*vec2(.013,.019)).g); cl*=1.+ca*3.6*exp(-dp*.45)*smoothstep(.02,.4,dp); if(uRefr<.5) cl*=exp(-vec3(.46,.105,.085)*dp*1.7); cl=mix(cl,cl*vec3(.60,.80,.52),MK.z*smoothstep(0.,.8,dp)); }
cl*=mix(.42,1.,sS); diffuseColor.rgb=cl; gN=nl*2.-1.;`).replace("#include <roughnessmap_fragment>","float roughnessFactor=gR;").replace("#include <normal_fragment_maps>","{ vec3 wn=normalize((vec4(normal,0.)*viewMatrix).xyz); vec3 tn=normalize(vec3(1.,0.,0.)-wn*wn.x),bt=normalize(cross(wn,tn)); normal=normalize((viewMatrix*vec4(normalize(tn*gN.x*.9-bt*gN.y*.9+wn*gN.z),0.)).xyz); }")},t}var um=`uniform sampler2D tNu; float cob(vec2 p,float t){ float a=texture2D(tNu,p*.135+t*vec2(.0016,.0009)).r,b=texture2D(tNu,p*.52+t*vec2(.0021,.0015)).g,c=texture2D(tNu,p*1.7+t*vec2(.003,.002)).g; return smoothstep(.565,.775,a*.80+b*.145+c*.075); }
float cob2(vec2 p,float t){ float a=texture2D(tNu,p*.135+t*vec2(.0016,.0009)).r,b=texture2D(tNu,p*.52+t*vec2(.0021,.0015)).g; return smoothstep(.565,.775,a*.81+b*.19); }
vec4 nuvL(vec3 d,float t){ vec2 p=d.xz/(max(d.y,0.)+.22); float a=textureLod(tNu,p*.135+t*vec2(.0016,.0009),3.).r,b=textureLod(tNu,p*.40+t*vec2(.0021,.0015),3.).g,c=smoothstep(.50,.78,a*.80+b*.20); return vec4(mix(vec3(1.35,1.30,1.22),vec3(.66,.74,.86),c*.9),c*smoothstep(.0,.30,d.y)*.80); }   /* nuvem borrada, para o reflexo */
vec4 nuv(vec3 d,float t,vec3 sn){ if(d.y<.015) return vec4(0.); vec2 p=d.xz/(d.y+.13); float c=cob(p,t); if(c<.004) return vec4(0.); vec2 sd=normalize(sn.xz)*.11; float l=cob2(p+sd,t)*.6+cob2(p+sd*2.4,t)*.4; float g=max(dot(d,sn),0.); vec3 k=mix(vec3(1.45,1.36,1.24),vec3(.46,.55,.70),clamp(l*.92+c*.18-.08,0.,1.)); k+=vec3(1.,.82,.55)*pow(g,14.)*(1.-c)*1.2; return vec4(k,c*smoothstep(.015,.12,d.y)*.96); }`;function hm(i,e){return new Yt({uniforms:{...i,tK:{value:e.ceu},tNu:{value:e.nuvem}},side:un,depthWrite:!1,depthTest:!0,vertexShader:"varying vec3 vD; void main(){ vD=position; vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*position,1.); gl_Position=p.xyww; }",fragmentShader:`uniform sampler2D tK; uniform float uSky,uT,uRefr; uniform vec3 uSun; varying vec3 vD; ${um}
void main(){ vec3 d=normalize(vD); vec3 c=textureLod(tK,vec2(atan(d.z,d.x)*.1591549+.5,.5+asin(clamp(d.y,-1.,1.))*.3183099),0.).rgb*uSky; vec4 n=nuv(d,uT,uSun); c=mix(c,n.rgb,n.a); float s=max(dot(d,uSun),0.); c+=vec3(1.,.80,.52)*(pow(s,900.)*22.+pow(s,60.)*.35)*(1.-n.a*.85); if(uRefr>.5) c*=1.+(fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))-.5)*.032; gl_FragColor=vec4(c,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`})}function rf(i,e,t){let n=t?{transparent:!1,depthWrite:!1}:{transparent:!0,depthWrite:!1,blending:Ml,blendSrc:Ca,blendDst:Br,blendSrcAlpha:Ca,blendDstAlpha:Br};return new Yt({defines:t?{REFR:""}:{},uniforms:{...i,tN:{value:e.agua_n},tF:{value:e.agua_f},tK:{value:e.ceu},tNu:{value:e.nuvem},tR:{value:null},uRefl:{value:0},uPV:{value:new Ge},tC:{value:null},tD:{value:null},uRes:{value:new Ne(1,1)},uNF:{value:new Ne(.12,2500)}},side:Lt,...n,vertexShader:`${Ys}
${Fc}
${Uc}
${sy}
uniform float uT; uniform mat4 uPV; varying vec3 vW; varying vec2 vG; varying vec4 vC; varying float vA; varying float vZ; varying float vPh;
void main(){ vec4 w=modelMatrix*instanceMatrix*vec4(position,1.); vec2 p=w.xz; vec4 t4=ter(p); float sea=1.-msk(p).z,dep=max(0.,-t4.r),ds=distance(cameraPosition.xz,p),nr=1.-smoothstep(60.,100.,ds); float a=smoothstep(.25,3.2,dep)*mix(.06,1.,t4.a)*nr; vec3 o; vec2 g; waves(p,uT,a,o,g);
 float n0=0.; if(nr>.0){ n0=nivel(p,uT,t4,sea); float e=.45; vec2 px=p+vec2(e,0.),pz=p+vec2(0.,e); g+=vec2(nivel(px,uT,ter(px),sea)-n0,nivel(pz,uT,ter(pz),sea)-n0)/e*nr; }
 vPh=sPh(p,uT); w.xyz+=o; w.y+=n0*nr; vW=w.xyz; vG=g; vA=a; vec4 mv=viewMatrix*w; vZ=mv.z; gl_Position=projectionMatrix*mv; vC=uPV*vec4(w.x,0.,w.z,1.); }`,fragmentShader:`precision highp float; ${Ys}
${Fc}
${Uc}
${ay}
${um}
uniform sampler2D tN,tF,tK,tR,tC; uniform highp sampler2D tD; uniform float uT,uRefl,uSky; uniform vec2 uRes,uNF; uniform vec3 uSun,uSunC,uFogC; uniform float uFogD; varying vec3 vW; varying vec2 vG; varying vec4 vC; varying float vA; varying float vZ; varying float vPh;
float uLod=1.5; vec3 sky(vec3 d){ vec2 uv=vec2(atan(d.z,d.x)*.1591549+.5,.5+asin(clamp(d.y,-1.,1.))*.3183099); vec3 c=textureLod(tK,uv,uLod).rgb*uSky; vec4 n=nuvL(d,uT); return mix(c,n.rgb,n.a*.9); }
float lz(vec2 u){ float d=textureLod(tD,u,0.).r; return uNF.x*uNF.y/((uNF.y-uNF.x)*d-uNF.y); }
void main(){
 float cov=1.;
#ifdef REFR
 /* borda contra o que est\xE1 na frente (perna, pedra, junco): m\xE9dia de 5 pontos, sem serrilhado */
 vec2 su=gl_FragCoord.xy/uRes,e1=1./uRes; float zc=gl_FragCoord.z,zx=dFdx(zc),zy=dFdy(zc); cov=(step(zc,textureLod(tD,su,0.).r)*2.+step(zc+zx,textureLod(tD,su+vec2(e1.x,0.),0.).r)+step(zc-zx,textureLod(tD,su-vec2(e1.x,0.),0.).r)+step(zc+zy,textureLod(tD,su+vec2(0.,e1.y),0.).r)+step(zc-zy,textureLod(tD,su-vec2(0.,e1.y),0.).r))/6.; if(cov<.1) discard;
#endif
 vec2 p=vW.xz; vec4 t4=ter(p),mk=msk(p); float sea=1.-mk.z,op=t4.a,sh=-t4.g; vec3 E=cameraPosition-vW; float ds=length(E); vec3 V=E/ds;
 float gd=vW.y-t4.r;
#ifndef REFR
 if(gd<-.02) discard;
#endif
 /* ondinhas: no rio, seguem a correnteza (duas fases, sem emenda) */
 float nf=1./(1.+ds*.030); vec2 fl=mk.xy; float sp=length(fl); vec2 a0=texture2D(tN,p*.043+uT*vec2(.0105,.0065)).xy*2.-1.,a1=texture2D(tN,mat2(.8,-.6,.6,.8)*p*.115+uT*vec2(-.021,.017)).xy*2.-1.,a2=texture2D(tN,mat2(.5,.87,-.87,.5)*p*.37+uT*vec2(.05,.031)).xy*2.-1.; vec2 nd=a0*.50+a1*.42*mix(.55,1.,nf)+a2*.34*nf;
 float rf0=0.; if(mk.z>.02){ float c0=fract(uT*.33),c1=fract(uT*.33+.5),bw=abs(c0*2.-1.); vec2 f=fl*3.1; vec3 q0=texture2D(tN,(p-f*c0)*.17).xyz,q1=texture2D(tN,(p-f*c1)*.17+.37).xyz,r0=texture2D(tN,(p-f*c0)*.45+.2).xyz,r1=texture2D(tN,(p-f*c1)*.45+.7).xyz; vec2 rn=mix(q0.xy,q1.xy,bw)*2.-1.; rn+=(mix(r0.xy,r1.xy,bw)*2.-1.)*.55*nf; nd=mix(nd*.8,rn*(.34+sp*.9),mk.z); rf0=mix(texture2D(tF,(p-f*c0)*.16).r,texture2D(tF,(p-f*c1)*.16+.4).r,bw); }
 float str=mix(.30,.44,op)*mix(.22,1.,smoothstep(.0,1.2,gd)); nd*=str*mix(.35,1.,nf); vec3 rp=rip(p,uT); nd-=rp.xy*.85; vec3 N=normalize(vec3(-vG.x-nd.x,1.,-vG.y-nd.y)); if(dot(N,V)<.02) N=normalize(N+V*(.05-dot(N,V)));
 float nv=max(dot(N,V),0.); float F=.02+.98*pow(1.-nv,5.); F*=mix(1.,.62,smoothstep(20.,220.,ds)); vec3 R=reflect(-V,N); R.y=sqrt(R.y*R.y+.004)*.97+.02; R=normalize(R); uLod=1.5+2.5*smoothstep(8.,90.,ds); vec3 rc=sky(R);
 if(uRefl>.01){ vec2 uv=vC.xy/vC.w*.5+.5; uv+=vec2(N.x*.045,N.z*.06); float sv=.006+.010*smoothstep(2.,30.,ds); vec4 rf=texture2D(tR,uv)*.4+texture2D(tR,uv+vec2(.0015,sv))*.3+texture2D(tR,uv-vec2(.0015,sv))*.3; rc=mix(rc,rf.rgb/max(rf.a,.001),smoothstep(.0,1.,rf.a)*.96*uRefl); }
 vec3 Hh=normalize(V+uSun); float nh=max(dot(N,Hh),0.); float ro=mix(.045,.15,smoothstep(0.,160.,ds)),r2=ro*ro*ro*ro,dd=nh*nh*(r2-1.)+1.; vec3 spec=uSunC*min(r2/(3.14159*dd*dd)*.25/max(.12,nv),60.)*(.02+.98*pow(1.-max(dot(V,Hh),0.),5.));
 float dv=gd,path; vec3 bg=vec3(0.); float col=max(gd,0.);
#ifdef REFR
 float zf=-vZ,rs=ds/zf; float th=max(0.,(-lz(su)-zf)*rs); vec2 vn=(viewMatrix*vec4(N.x,0.,N.z,0.)).xy; vec2 of=vn*min(th,1.6)*.11/max(1.,ds*.16); of.x*=uRes.y/uRes.x; float t2=(-lz(clamp(su+of,.001,.999))-zf)*rs; vec2 s2=clamp(su+of*smoothstep(.0,.30,t2),.001,.999); t2=(-lz(s2)-zf)*rs; if(t2<.0){ s2=su; t2=th; } bg=textureLod(tC,s2,0.).rgb; dv=th*max(V.y,.06); path=min(t2,60.); path=min(path,col*3.2+.35+max(0.,sh-9.)*2.);   /* no raso a luz volta do fundo: a cor acompanha a profundidade, sem degrau */
#else
 path=gd/max(.32,nv*.75+.25);
#endif
 path+=max(0.,sh-26.)*.6;
 float cr=clamp(vW.y*2.0+.12,0.,1.); vec3 sig=mix(vec3(.40,.17,.24),vec3(.30,.060,.048),sea); vec3 Tr3=exp(-path*sig*.9); float Tr=exp(-path*mix(.40,.135,sea));
 vec3 scat=mix(vec3(.030,.058,.036),vec3(.0070,.080,.108),sea); scat=mix(scat*vec3(1.25,1.45,1.3),scat,smoothstep(.2,7.,gd)); float back=pow(max(dot(-V,normalize(vec3(uSun.x,.08,uSun.z)))*.5+.5,0.),3.); scat+=vec3(.012,.115,.100)*cr*(vA+smoothstep(.0,.55,vW.y)*sea)*(.35+back*1.4); scat*=(uSunC*.17*max(uSun.y,0.)+.22);
 /* espuma */
 float foam=0.,fa=1.; vec3 fc=vec3(0.); if(ds<210.&&(sh<13.||mk.z>.02||rp.z>.001||clamp(vW.y*2.2+.2,0.,1.)*vA>.5||dv<.2)){   /* espuma s\xF3 onde pode existir */
 float ph=fract(vPh+sh/11.),b=ph*11.,f=(1.-ph)*11.; float br=smoothstep(8.5,3.2,sh)*smoothstep(-1.6,.6,sh)*sea; vec2 dr=vec2(n2(p*.13+uT*.04),n2(p*.17-uT*.05))-.5; float f1=texture2D(tF,p*.17+uT*vec2(.010,.007)+dr*.10+nd*.04).r,f2=texture2D(tF,p*.49-uT*vec2(.018,.011)+dr*.06).r,f3=texture2D(tF,p*1.45+uT*vec2(.02,-.03)).r; float pat=f1*.62+f2*.42+f3*.22;
 float hole=n2(p*.55+dr*1.5)*.5+n2(p*1.6-uT*.08)*.3; float am=(exp(-f*f/.55)*.95+exp(-b*b/.55)*.90+exp(-b/2.6)*(.72-hole*.85))*br; am+=(.20-hole*.16)*br+smoothstep(12.,5.,sh)*sea*.04;
 /* beirinha: na subida a espuma vem cheia e rendada; na volta fica s\xF3 um fio falhado */
 float u=fract(vPh),vol=smoothstep(.20,.62,u),fal=n2(p*.75+floor(vPh)*3.7)*.65+n2(p*2.6)*.35,dg=max(dv,smoothstep(.12,.45,gd)*.2); float eg=smoothstep(.0,.014,dg)*smoothstep(mix(.115,.045,vol),mix(.030,.012,vol),dg); am+=eg*sea*mix(.98,.70,vol)*smoothstep(mix(.12,.36,vol),mix(.42,.66,vol),fal); am+=smoothstep(.16,.03,dg)*sea*(.34-vol*.18)*fal+smoothstep(.09,.01,dv)*smoothstep(.12,.45,gd)*.42*fal; am+=eg*mk.z*smoothstep(.35,.9,sp)*.45*fal;
 am+=smoothstep(.55,.95,clamp(vW.y*2.2+.2,0.,1.)*vA)*.42; am+=rp.z*1.1; am+=mk.z*smoothstep(.5,1.,sp)*.13*(1.-smoothstep(.6,2.2,sh)); pat=mix(pat,rf0*.95+f3*.22,mk.z*.75);
 foam=smoothstep(1.00-am,1.42-am*.86,pat+.10); foam=clamp(foam,0.,1.)*(1.-smoothstep(90.,210.,ds)); fa=smoothstep((1.-pat)*.016,.016+(1.-pat)*.030,dv); float fd=smoothstep(.0,.6,foam); fc=vec3(.90,.95,1.)*(dot(uSunC,vec3(.33))*.30*max(dot(normalize(mix(vec3(0.,1.,0.),N,.7)),uSun),0.)+.24)*(.70+.48*f3)*mix(.80,1.,fd); foam*=mix(.80,.95,fd); }
 float soft=smoothstep(.0,mix(.060,.085,sea),dv);
 vec3 hz=textureLod(tK,vec2(atan(-V.z,-V.x)*.1591549+.5,.507),4.).rgb*uSky; float fg=1.-exp(-ds*ds*uFogD*uFogD*.55);
#ifdef REFR
 vec3 c=F*rc+spec+(1.-F)*(bg*Tr3+(1.-Tr)*scat); c=mix(c,fc,foam); vec3 b0=textureLod(tC,su,0.).rgb; c=mix(b0,c,max(soft,foam*fa)); c=mix(c,hz,fg); c=mix(b0,c,cov); gl_FragColor=vec4(c,1.);
#else
 soft=smoothstep(-.012,.045,gd); float al=1.-(1.-F)*Tr; vec3 c=F*rc+spec+(1.-F)*(1.-Tr)*scat; c=mix(c,fc,foam); al=mix(al,1.,foam*.94); c*=soft; al*=soft; c=mix(c,hz,fg); al=mix(al,1.,fg); vec3 un=c/max(al,1e-4); gl_FragColor=vec4(un,al);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 gl_FragColor.rgb*=al;
#endif
}`})}function af(i,e,t={}){if(i.onBeforeCompile=n=>{Object.assign(n.uniforms,e,{tFv:{value:e.tFv.value}}),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
uniform float uT,uWind; uniform sampler2D tFv;${t.arv?" uniform vec4 uLD; uniform vec3 uPl; varying float vFd; varying float vFa;"+(t.leaf?" attribute vec3 cc;":""):""}`).replace("#include <color_vertex>",t.arv?`#include <color_vertex>
vColor.rgb=color.rrr;
#ifdef USE_INSTANCING_COLOR
vColor.rgb*=instanceColor.rgb;
#endif`:"#include <color_vertex>").replace("#include <begin_vertex>",`#include <begin_vertex>
#ifdef USE_INSTANCING
{ vec3 ip=instanceMatrix[3].xyz; float sc=length(instanceMatrix[1].xyz); float fd=0.;
 ${t.arv?`/* de longe a mesma \xE1rvore vai perdendo folhas e gravetos aos poucos; as folhas que ficam crescem */ vec4 LD=uLD*${t.arv.toFixed(2)}; float dK=distance(cameraPosition.xz,ip.xz); fd=clamp((dK-LD.x)/(LD.y-LD.x),0.,1.); float K=dK<LD.y?mix(1.1,.36,fd):mix(.36,.17,clamp((dK-LD.z)/(LD.w-LD.z),0.,1.)),ks=clamp((K-color.b)*10.,0.,1.); vFd=fd; { vec2 q0=cameraPosition.xz,ab=uPl.xz-q0; float tt=dot(ip.xz-q0,ab)/max(dot(ab,ab),.01); vFa=uPl.y>.5&&tt>0.&&tt<1.02?mix(.12,1.,smoothstep(.45,.85,distance(ip.xz,q0+ab*tt)/sc)):1.; }   /* tronco na frente do jogador: some por inteiro, n\xE3o em peda\xE7os */ ${t.leaf?"transformed+=cc*2.*(ks*pow(min(K,1.),-.48)-1.);":"if(color.b>.001) transformed-=normal*color.g*.25*(1.-ks);"}`:""} vec2 gq=ip.xz*.012-uT*vec2(.040,.024); float gu=.35+1.25*smoothstep(.36,.66,textureLod(tFv,gq,2.).b); float hy=position.y*sc,rd=length(position.xz)*sc; float bend=${(t.bend??.0012).toFixed(5)}*hy*hy*uWind; vec3 dw=vec3(.86,0.,.51); vec3 ofs=dw*bend*((sin(uT*.95+ip.x*.7+ip.z)*.55+.6)*gu);
 float bp=dot(floor(position*sc*.55+.5),vec3(1.7,2.3,3.1))+ip.x; float bs=min(rd,5.)*${(t.sway??.011).toFixed(4)}*gu*uWind; ofs+=vec3(sin(uT*1.35+position.x*.5+ip.z)*bs,sin(uT*1.7+position.z*.6+position.x*.4+ip.x)*bs*.9,cos(uT*1.2+position.z*.5+ip.x)*bs);
 ${t.leaf?`
#ifndef LONGE
vec3 lp=ip+position*sc; float fl=sin(uT*5.6+dot(lp,vec3(3.1,2.3,2.7)))*.5+sin(uT*9.1+dot(lp,vec3(5.1,1.7,4.3)))*.35; ofs+=vec3(.6,.55,-.5)*fl*${t.leaf.toFixed(3)}*(.25+gu)*uWind*(1.-fd);
#endif
`:""} transformed+=(transpose(mat3(instanceMatrix))*ofs)/(sc*sc); }
#endif`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
uniform float uCamD;`+(t.arv?" varying float vFa;":"")).replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
{ float vd=length(vViewPosition),fa=smoothstep(.45,1.3,vd); ${t.arv&&!t.leaf?"fa=min(fa,vFa);":"if(vViewPosition.z<uCamD-.15) fa=min(fa,.10+.90*smoothstep(.40,1.05,length(vViewPosition.xy+vec2(0.,-.1))));"} if(fa<.99){ vec2 k=floor(gl_FragCoord.xy); if(fract(52.9829189*fract(dot(k,vec2(.06711056,.00583715))))>fa) discard; } }`),t.leaf&&(n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
uniform vec3 uSunV,uSunC; uniform float uLeafGain;`).replace("#include <map_fragment>",`#include <map_fragment>
{ vec2 ts=vec2(textureSize(map,0)); vec2 dx=dFdx(vMapUv*ts),dy=dFdy(vMapUv*ts); float lod=max(0.,.5*log2(max(dot(dx,dx),dot(dy,dy)))); diffuseColor.a*=1.+lod*.28; }`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
{ vec3 vv=normalize(vViewPosition); float bk=pow(max(dot(-vv,uSunV),0.),3.);  totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.10,1.18,.30)*uSunC*(.030+bk*.30)*vColor.r*(.35+.65*vColor.r); totalEmissiveRadiance+=vec3(.022,.026,.031)*vColor.r; }`))},t.leaf){let n=i.onBeforeCompile;i.onBeforeCompile=s=>{n(s),s.fragmentShader=s.fragmentShader.replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
 normal=normalize(vNormal);`)}}if(t.arv&&!t.leaf){let n=i.onBeforeCompile;i.onBeforeCompile=s=>{n(s),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
varying float vFd;`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
#ifdef USE_NORMALMAP
normal=normalize(mix(normal,nonPerturbedNormal,vFd));
#endif`)}}return i.customProgramCacheKey=()=>["f",t.leaf,t.bend,t.sway,t.arv].join("_"),i}var fi=3,nf=10;function sf(i,e){let t=12345,n=()=>(t=t*16807%2147483647)/2147483647,s=[],r=[],a=[],l=[];for(let u=0;u<nf;u++){let f=n()*6.283,h=Math.sqrt(n())*.17,p=Math.cos(f)*h,g=Math.sin(f)*h,v=n()*6.283,m=.55+n()*.5,x=.005+n()*.0045,y=.12+n()*.3,b=Math.cos(v),S=Math.sin(v),T=s.length/3;if(u>=i)continue;let E=[p,g];for(let d=0;d<e;d++){let _=d/2,I=m*_,P=y*_*_,L=x*(1-_*.55);for(let H of[-1,1])s.push(p+b*P,I,g+S*P),r.push(-S*L*H,b*L*H),a.push(_,u/nf)}s.push(p+b*y,m*.97,g+S*y),r.push(0,0),a.push(1,u/nf),e===2?l.push(T,T+1,T+2,T+1,T+3,T+2,T+2,T+3,T+4):l.push(T,T+1,T+2)}let o=new Fs,c=[];for(let u=0;u<s.length;u+=3)c.push(s[u]*.8,1,s[u+2]*.8);return o.setAttribute("position",new dt(s,3)),o.setAttribute("normal",new dt(c,3)),o.setAttribute("kt",new dt(a,2)),o.setAttribute("lado",new dt(r,2)),o.setIndex(l),o}var Oc=class{constructor(e,t,n,s,r){Object.assign(this,{ter:t,q:s}),this.cel=new Map,this.m=new Un;let a=this.u={uC:{value:new Ne},uR:{value:new $e(s.gR,s.gN,s.gM,0)},tF:{value:n.agua_f}},l=this.mat=new zn({side:Lt});l.onBeforeCompile=o=>{Object.assign(o.uniforms,e,a),o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 ip; attribute vec4 ia,ib; attribute vec2 kt,lado; uniform vec2 uC; uniform vec4 uR; uniform float uT,uWind; uniform sampler2D tF; varying vec3 vGc;`).replace("#include <beginnormal_vertex>","float ca=cos(ib.x*6.2832),sa=sin(ib.x*6.2832); vec2 gn=ia.zw*2.-1.; vec3 objectNormal=normalize(vec3(gn.x,.75,gn.y)*1.5+vec3(normal.x*ca-normal.z*sa,0.,normal.x*sa+normal.z*ca)*.8);").replace("#include <begin_vertex>",`vec2 gp=ip.xz; float dst=distance(gp,uC),dc=distance(ip,cameraPosition),sw=ia.y,f1=smoothstep(uR.y-4.,uR.y-.4,dc),f2=smoothstep(uR.z-5.,uR.z-.5,dc); float sc=ia.x*.7*(1.-smoothstep(uR.x*.66,uR.x*.98,dst));
 sc*=(kt.y>.55?1.-f1:1.)*(kt.y>.25?1.-f2:1.)*(ib.z>.58?1.-f2:1.); float lw=(1.+f1*.7+f2*1.3)*mix(.75,1.35,sw)*step(.03,sc); vec3 transformed=vec3((position.xz*mix(.75,1.35,sw)*step(.03,sc)+lado*lw),position.y*sc*1.15).xzy; transformed.xz=mat2(ca,sa,-sa,ca)*transformed.xz;
 float wv=smoothstep(.36,.66,textureLod(tF,gp*.012-uT*vec2(.040,.024),2.).b),wv1=textureLod(tF,gp*.05-uT*vec2(.10,.06),1.).b-.5,wv2=sin(uT*4.3+gp.x*1.7+gp.y*1.1+sw*6.)*(.05+.10*wv); transformed.xz+=vec2(.86,.51)*kt.x*kt.x*sc*(wv*.75+wv1*.8+wv2+.08)*uWind; transformed.y*=1.-kt.x*wv*.16*uWind; vec2 aw=gp-uC; float pu=smoothstep(.75,.1,length(aw)); transformed.xz+=normalize(aw+.001)*pu*kt.x*.28; transformed.y*=1.-pu*.45; transformed+=ip;
 vGc=mix(vec3(.026,.038,.010),mix(vec3(.105,.165,.028),vec3(.235,.215,.070),smoothstep(.42,.95,ib.y*.55+kt.y*.55)),kt.x*.92+.08)*(.72+.55*sw); if(kt.y>.88) vGc=mix(vGc,vec3(.36,.29,.13),smoothstep(.55,.9,kt.x)*step(.62,sw));`),o.fragmentShader=o.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vGc; uniform vec3 uSunV,uSunC;`).replace("#include <color_fragment>","diffuseColor.rgb=vGc;").replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
 normal=normalize(vNormal);`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
{ float bk=pow(max(dot(-normalize(vViewPosition),uSunV),0.),4.); totalEmissiveRadiance+=vGc*vec3(1.,1.1,.4)*uSunC*bk*.25; totalEmissiveRadiance+=vec3(.024,.028,.032); }`)},l.customProgramCacheKey=()=>"capim",r(l,{v:1}),this.L=[[sf(10,2),7e3],[sf(6,1),9e3],[sf(3,1),16e3]].map(([o,c])=>{let u=[new Float32Array(c*3),new Uint8Array(c*4),new Uint8Array(c*4)],f=u.map((p,g)=>{let v=new Tn(p,g?4:3,g>0);return v.setUsage(Or),o.setAttribute(["ip","ia","ib"][g],v),v});o.instanceCount=0;let h=new Bt(o,l);return h.frustumCulled=!1,h.receiveShadow=!0,h.userData.capim=1,h.renderOrder=-1,this.m.add(h),{n:c,A:u,at:f,M:h,g:o,c:0}}),this.sp=new tn(new N,2.7)}faz(e,t){let n=this.ter,s=Math.round(this.q.gd*fi*fi),r=[],a=[],l=[],o=(p,g,v)=>(v=Math.min(1,Math.max(0,(v-p)/(g-p))),v*v*(3-2*v)),c=(Math.imul(e+991,73856093)^Math.imul(t+577,19349663))&2147483646;c=c%2147483646+1;let u=()=>(c=c*16807%2147483647)/2147483647;u(),u();let f=0;for(let p=0;p<s;p++){let g=(e+u())*fi,v=(t+u())*fi,m=u(),x=u(),y=n.y(g,v),b=Math.max(n.s(n.g,g,v),n.s(n.rio,g,v)*o(.16,.55,y));if(b<.3||y<.02)continue;let S=Qs(g*.55,v*.55),T=g*.09+3,E=v*.09+3,d=Qs(T,E)*.5+Qs(T*2.1+7,E*2.1+7)*.28+Qs(T*4.3+3,E*4.3+3)*.15+.035,_=o(.55,.85,b+(S-.5)*.4)*o(.22,.46,d+x*.28)*(.16+.36*(S*.6+x*.4))*(1-.38*(1-n.s(n.shade,g,v)/255));if(_<.035)continue;let I=n.y(g-.5,v)-n.y(g+.5,v),P=n.y(g,v-.5)-n.y(g,v+.5),L=.75/Math.hypot(I,1,P);r.push(g,y-.02,v),f+=y,a.push(Math.min(255,_/.7*255),x*255,(I*L*.5+.5)*255,(P*L*.5+.5)*255),l.push(m*255,S*255,0,0)}let h=r.length/3;for(let p=0;p<h;p++)l[p*4+2]=p/h*255;return h?{c:h,l:Math.ceil(h*.6),P:new Float32Array(r),A:new Uint8Array(a),B:new Uint8Array(l),y:f/h}:0}monta(e,t,n,s){this.u.uC.value.set(n,s);let{gR:r,gN:a,gM:l}=this.q,o=r+fi,c=Math.floor((n-o)/fi),u=Math.floor((n+o)/fi),f=Math.floor((s-o)/fi),h=Math.floor((s+o)/fi),p=this.L,g=t.position.x,v=t.position.y,m=t.position.z;for(let y of p)y.c=0;let x=[];for(let y=f;y<=h;y++)for(let b=c;b<=u;b++){let S=(b+.5)*fi,T=(y+.5)*fi;if(Math.hypot(S-n,T-s)>r+1.5)continue;let E=b*1e3+y,d=this.cel.get(E);d===void 0&&this.cel.set(E,d=this.faz(b,y)),d&&(this.sp.center.set(S,d.y+.2,T),e.intersectsSphere(this.sp)&&x.push([Math.max(0,Math.hypot(S-g,d.y-v,T-m)-2.2),d]))}x.sort((y,b)=>y[0]-b[0]);for(let[y,b]of x){let S=p[y<a?0:y<l?1:2],T=Math.min(y<l?b.c:b.l,S.n-S.c);if(T<=0)continue;let E=S.c;S.A[0].set(T===b.c?b.P:b.P.subarray(0,T*3),E*3),S.A[1].set(T===b.c?b.A:b.A.subarray(0,T*4),E*4),S.A[2].set(T===b.c?b.B:b.B.subarray(0,T*4),E*4),S.c+=T}for(let y of p)y.g.instanceCount=y.c,y.M.visible=y.c>0,y.c&&y.at.forEach((b,S)=>{b.clearUpdateRanges(),b.addUpdateRange(0,y.c*(S?4:3)),b.needsUpdate=!0})}fim(){for(let e of this.L)e.g.dispose();this.mat.dispose()}};var ja=(i,e)=>new dt(i,e),Xr=77,Je=()=>(Xr=Xr*16807%2147483647)/2147483647,$n=Math.PI*2,qs=class{constructor(){this.p=[],this.n=[],this.c=[],this.i=[]}v(e,t,n,s,r,a,l){let o=Math.hypot(s,r,a)||1;return this.p.push(e,t,n),this.n.push(s/o,r/o,a/o),this.c.push(l[0],l[1],l[2],1),this.p.length/3-1}blade(e,t,n,s,r,a,l,o,c=4){let u=Math.cos(r),f=Math.sin(r),h=null;for(let p=0;p<=c;p++){let g=p/c,v=a*g*g,m=n*(g-.18*a/n*g*g*g),x=s*(1-Math.pow(g,2.2))+8e-4,y=l.map((d,_)=>d+(o[_]-d)*g),b=e+u*v,S=t+f*v,T=this.v(b-f*x,m,S+u*x,u*.5-f*.6,.7,f*.5+u*.6,y),E=this.v(b+f*x,m,S-u*x,u*.5+f*.6,.7,f*.5-u*.6,y);h&&this.i.push(h[0],T,h[1],h[1],T,E),h=[T,E]}}tube(e,t,n,s){let r=null;for(let a=0;a<e.length;a++){let l=this.p.length/3;for(let o=0;o<n;o++){let c=o/n*$n;this.v(e[a][0]+Math.cos(c)*t[a],e[a][1],e[a][2]+Math.sin(c)*t[a],Math.cos(c),.15,Math.sin(c),s[a])}if(r!==null)for(let o=0;o<n;o++){let c=r+o,u=r+(o+1)%n;this.i.push(c,c+n,u,u,c+n,u+n)}r=l}}geo(){let e=new At;return e.setAttribute("position",ja(this.p,3)),e.setAttribute("normal",ja(this.n,3)),e.setAttribute("color",ja(this.c,4)),e.setIndex(this.i),e}};function of(i){Xr=i;let e=new qs;for(let t=0;t<44;t++){let n=Je()*$n,s=Math.sqrt(Je())*.42,r=.55+Je()*1.15;e.blade(Math.cos(n)*s,Math.sin(n)*s,r,.008+Je()*.007,n+Je()*2.2-.6,.12+Je()*Je()*.95,[.045,.06,.018],[.24,.29,.085].map(a=>a*(.8+Je()*.5)),4)}for(let t=0;t<5;t++){let n=Je()*$n,s=Je()*.2,r=Math.cos(n)*s,a=Math.sin(n)*s,l=1.35+Je()*.5,o=(Je()-.5)*.16,c=[.12,.15,.05],u=[.12,.055,.022],f=h=>[r+o*h*h,l*h,a+o*.6*h*h];e.tube([f(0),f(.5),f(.8),f(.81),f(.93),f(.94),f(1)],[.005,.0045,.004,.0115,.0115,.003,.001],6,[c,c,c,u,u,c,[.3,.25,.12]])}return e.geo()}function lf(i){Xr=i;let e=new qs;for(let t=0;t<30;t++){let n=Je()*$n,s=Math.sqrt(Je())*.16,r=.45+Je()*.55;e.blade(Math.cos(n)*s,Math.sin(n)*s,r,.0045+Je()*.003,n+Je()-.5,.1+Je()*.34,[.04,.055,.014],(Je()<.35?[.42,.33,.14]:[.19,.235,.06]).map(a=>a*(.8+Je()*.5)),3)}for(let t=0;t<7;t++){let n=Je()*$n,s=Je()*.1,r=Math.cos(n)*s,a=Math.sin(n)*s,l=.85+Je()*.35,o=.1+Je()*.16,c=[.3,.27,.11],u=f=>[r+Math.cos(n)*o*f*f,l*f,a+Math.sin(n)*o*f*f];e.tube([u(0),u(.72),u(.74),u(.86),u(1)],[.0022,.0018,.006,.007,8e-4],4,[c,c,[.42,.32,.15],[.46,.36,.18],[.4,.3,.15]])}return e.geo()}function kc(i,e,t,n=7){Xr=i;let s=new qs;for(let r=0;r<9;r++){let a=Je()*$n,l=Je()*.13;s.blade(Math.cos(a)*l,Math.sin(a)*l,.1+Je()*.1,.008,a,.08,[.04,.07,.02],[.11,.18,.04],2)}for(let r=0;r<n;r++){let a=Je()*$n,l=Math.sqrt(Je())*.16,o=Math.cos(a)*l,c=Math.sin(a)*l,u=.2+Je()*.22,f=Math.cos(a)*.05,h=Math.sin(a)*.05,p=[.08,.13,.035];s.tube([[o,0,c],[o+f*.3,u*.55,c+h*.3],[o+f,u,c+h]],[.0022,.0019,.0017],4,[p,p,p]);let g=o+f,v=c+h,m=9,x=.022+Je()*.01,y=f*5,b=h*5,S=.15+Je()*.5,T=s.v(g,u+.006,v,y,1,b,t);for(let d=0;d<m;d++){let _=d/m*$n,I=$n/m*.46,P=.8+Je()*.3,L=e.map(z=>z*(.78+Je()*.35)),H=(z,q)=>u-q*(y*Math.cos(z)+b*Math.sin(z))*.7+q*S,B=(z,q,ce)=>s.v(g+Math.cos(z)*q,H(z,q),v+Math.sin(z)*q,y+Math.cos(z)*-.25,1,b+Math.sin(z)*-.25,L.map(me=>me*ce)),O=B(_-I*.5,x*.22,.6),G=B(_+I*.5,x*.22,.6),V=B(_-I,x*.72*P,1),W=B(_+I,x*.72*P,1),j=B(_,x*P,1.05);s.i.push(O,V,G,G,V,W,V,j,W)}let E=s.p.length/3;for(let d=0;d<6;d++){let _=d/6*$n;s.v(g+Math.cos(_)*x*.27,u+.003,v+Math.sin(_)*x*.27,Math.cos(_),.8,Math.sin(_),t.map(I=>I*.7))}for(let d=0;d<6;d++)s.i.push(T,E+(d+1)%6,E+d)}return s.geo()}function fm(i){Xr=i;let e=new va(1,2),t=e.attributes.position,n=new Map;for(let r=0;r<t.count;r++){let a=[t.getX(r),t.getY(r),t.getZ(r)].map(o=>o.toFixed(3)).join();n.has(a)||n.set(a,.92+Je()*.11);let l=n.get(a);t.setXYZ(r,t.getX(r)*l,t.getY(r)*l*.55,t.getZ(r)*l*.78)}let s=e.attributes.normal;for(let r=0;r<t.count;r++){let a=t.getX(r),l=t.getY(r)/.3,o=t.getZ(r)/.61,c=Math.hypot(a,l,o);s.setXYZ(r,a/c,l/c,o/c)}return e.setAttribute("color",ja(new Array(t.count*4).fill(1),4)),e}function dm(){let i=new qs,e=11,t=5;for(let n=0;n<=t;n++)for(let s=0;s<e;s++){let r=(s/(e-1)-.5)*2.3,a=n/t,l=1+.06*(s%2?1:-1)*a,o=[.8,.66,.55].map((c,u)=>c*(.82+.25*(s%2))*(u?1-.12*a:1));i.v(Math.sin(r)*a*l,Math.sin(a*2.6)*.34,Math.cos(r)*a*l-.4,Math.sin(r)*.5,1,Math.cos(r)*.5,o)}for(let n=0;n<t;n++)for(let s=0;s<e-1;s++){let r=n*e+s;i.i.push(r,r+e,r+1,r+1,r+e,r+e+1)}return i.geo()}function pm(){let i=new Gi(1,1,2,2);i.rotateX(-Math.PI/2);let e=i.attributes.position;for(let t=0;t<e.count;t++)e.setY(t,.02+.09*Math.abs(e.getX(t))+.05*e.getZ(t)*e.getX(t));return i.computeVertexNormals(),i.setAttribute("color",ja(new Array(e.count*4).fill(1),4)),i}function mm(i,e){let t=new qs,n=[.8,.8,.79],s=[.42,.44,.47],r=[.05,.05,.055],a=[.85,.5,.1];t.tube([[0,0,.23],[0,.004,.2],[0,.012,.13],[0,0,.03],[0,-.004,-.1],[0,0,-.2],[0,.004,-.29]].map(h=>h),[.003,.02,.032,.048,.042,.02,.004],8,[a,a,n,n,n,n,n]);{t.p.length=t.n.length=t.c.length=t.i.length=0;let h=[.25,.215,.19,.14,.04,-.1,-.2,-.3],p=[.002,.007,.024,.034,.05,.043,.02,.012],g=[a,a,n,n,n,n,n,n],v=null;for(let m=0;m<h.length;m++){let x=t.p.length/3;for(let y=0;y<8;y++){let b=y/8*$n;t.v(Math.cos(b)*p[m]*(m===7?3.4:1),Math.sin(b)*p[m]*(m===7?.3:.9)+(m<4?.008:0),h[m],Math.cos(b),Math.sin(b),0,g[m])}if(v!==null)for(let y=0;y<8;y++){let b=v+y,S=v+(y+1)%8;t.i.push(b,S,b+8,S,S+8,b+8)}v=x}}for(let h of[1,-1]){let p=[.03,.16,.32,.46,.6,.7],g=[.075,.085,.06,.015,-.05,-.115],v=[-.085,-.075,-.065,-.075,-.1,-.135],m=t.p.length/3;p.forEach((x,y)=>{let b=y>4?r:s;t.v(x*h,.02,g[y],0,1,0,b),t.v(x*h,.016,v[y],0,1,0,y>3?r:n)});for(let x=0;x<5;x++){let y=m+x*2;t.i.push(y,y+2,y+1,y+1,y+2,y+3)}}let l=t.geo(),o=new nn({vertexColors:!0,roughness:.8,side:Lt,envMapIntensity:.9});l.setAttribute("fa",new Tn(new Float32Array(i*2),2)),o.onBeforeCompile=h=>{h.vertexShader=h.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 fa;`).replace("#include <begin_vertex>","vec3 transformed=position; { float x=abs(position.x),sg=sign(position.x); if(x>.028){ float a1=fa.x*.95+.12,a2=-fa.x*.55-.20+fa.y; float l1=min(x,.32),l2=max(0.,x-.32); transformed.x=sg*(cos(a1)*l1+cos(a1+a2)*l2); transformed.y=position.y+sin(a1)*l1+sin(a1+a2)*l2; } }")};let c=new Hn(l,o,i);c.frustumCulled=!1,c.castShadow=!1;let u=[];for(let h=0;h<i;h++)u.push({cx:34+Je()*70,cz:20+Je()*110,R:10+Je()*16,h:9+Je()*10,w:(.24+Je()*.16)*(Je()<.5?1:-1),p:Je()*6.28,f:Je()*9});let f=new Dt;return f.rotation.order="YXZ",{m:c,up(h){u.forEach((p,g)=>{let v=p.p+h*p.w,m=p.cx+Math.cos(v)*p.R+Math.sin(h*.05+g)*14,x=p.cz+Math.sin(v)*p.R,y=p.h+Math.sin(h*.21+p.f)*2.2;f.position.set(m,y,x),f.rotation.set(-Math.cos(h*.21+p.f)*.06,Math.atan2(-Math.sin(v)*Math.sign(p.w),Math.cos(v)*Math.sign(p.w)),-Math.sign(p.w)*-.32),f.scale.setScalar(1.15),f.updateMatrix(),c.setMatrixAt(g,f.matrix);let b=Math.sin(h*.33+p.f*2),S=xn.smoothstep(b,.1,.5),T=h*11+p.f;c.geometry.attributes.fa.setXY(g,Math.sin(T)*.62*S+.05,-Math.max(0,Math.cos(T))*.55*S)}),c.instanceMatrix.needsUpdate=!0,c.geometry.attributes.fa.needsUpdate=!0}}}function gm(i,e,t){let n=new Fs,s=new Gi(.085,.085,1,2);n.index=s.index,n.setAttribute("position",s.attributes.position),n.setAttribute("normal",s.attributes.normal),n.setAttribute("uv",s.attributes.uv);let r=new Float32Array(t*4);for(let c=0;c<t*4;c++)r[c]=Je();n.setAttribute("sd",new Tn(r,4)),n.instanceCount=t;let a={uC:{value:new N}},l=new zn({map:e,alphaTest:.4,side:Lt});l.onBeforeCompile=c=>{Object.assign(c.uniforms,i,a),c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
${Ys}
attribute vec4 sd; uniform float uT; uniform vec3 uC; uniform sampler2D tS; varying vec3 vFc;`).replace("#include <begin_vertex>","float ti=uT*(.045+.035*sd.w)+sd.z*7.; float cy=floor(ti),fr=ti-cy; vec2 h=fract(sin(vec2(cy*12.98+sd.x*78.2,cy*39.3+sd.y*11.1))*43758.5); vec2 q=uC.xz+(fract((sd.xy+h)-uC.xz/34.)-.5)*34.; vec2 gp=q+vec2(.86,.5)*fr*3.6+vec2(sin(uT*1.4+sd.w*40.),cos(uT*1.1+sd.z*40.))*.45; float sh=texture2D(tS,(gp-uMap.xy)*uMap.zw+uHalf).r; float gy=ter(gp).r; float a=uT*(1.6+sd.x*2.)+sd.w*30.,b=uT*(2.3+sd.y*1.5)+sd.z*20.; mat3 rm=mat3(cos(a),0.,-sin(a),0.,1.,0.,sin(a),0.,cos(a))*mat3(1.,0.,0.,0.,cos(b),sin(b),0.,-sin(b),cos(b)); vec3 transformed=rm*position*step(sh,.93)*step(.05,gy)*(.7+sd.w*.6)+vec3(gp.x,gy+mix(6.5,.02,fr),gp.y); vFc=mix(vec3(1.5,.95,.35),vec3(1.1,1.2,.6),step(.5,sd.x));"),c.fragmentShader=c.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vFc;`).replace("#include <map_fragment>",`#include <map_fragment>
diffuseColor.rgb*=vFc;`)};let o=new Bt(n,l);return o.frustumCulled=!1,o.receiveShadow=!1,o.userData.u=a,o}function xm(i,e){let t=new At,n=new Float32Array(e*3);for(let l=0;l<e*3;l++)n[l]=Je();t.setAttribute("position",new vt(n,3));let s={...i,uC:{value:new N},uH:{value:700},tD:{value:null},uDR:{value:new Ne}},r=new Yt({uniforms:s,transparent:!0,depthWrite:!1,blending:Hs,vertexShader:`${Ys}
uniform sampler2D tS; uniform float uT,uH; uniform vec3 uC; varying float vA; void main(){ vec3 p=position; vec3 w=uC+(fract(p+vec3(uT*.012,uT*.004*(p.x-.5),uT*.009)-uC/vec3(16.,5.,16.))-.5)*vec3(16.,5.,16.); w.x+=sin(uT*.7+p.y*40.)*.2; w.y+=sin(uT*.5+p.z*50.)*.15; float d=distance(w,cameraPosition); vA=smoothstep(8.,3.,d)*smoothstep(.5,1.6,d)*(.35+.65*sin(uT*1.3+p.x*90.)); vA*=mix(.25,1.,1.-texture2D(tS,(w.xz-uMap.xy)*uMap.zw+uHalf).r*.9); gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); gl_PointSize=clamp(uH*.011/d,1.,5.); }`,fragmentShader:`uniform highp sampler2D tD; uniform vec2 uDR; void prof(){ if(uDR.x>0.&&gl_FragCoord.z>textureLod(tD,gl_FragCoord.xy/uDR,0.).r) discard; } uniform vec3 uSunC; varying float vA; void main(){ prof(); float r=length(gl_PointCoord-.5); gl_FragColor=vec4(uSunC*vec3(1.,.86,.6)*.30*max(vA,0.)*smoothstep(.5,.05,r),1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}),a=new ls(t,r);return a.frustumCulled=!1,a.renderOrder=7,a}var Hc=class{constructor(e=220){this.n=e,this.k=0,this.P=new Float32Array(e*3),this.V=new Float32Array(e*3),this.A=new Float32Array(e*2);let t=new At;t.setAttribute("position",new vt(this.P,3)),t.setAttribute("ab",new vt(this.A,2)),this.u={uH:{value:700},tD:{value:null},uDR:{value:new Ne}},this.m=new ls(t,new Yt({uniforms:this.u,transparent:!0,depthWrite:!1,vertexShader:"attribute vec2 ab; uniform float uH; varying float vA; void main(){ vec4 m=viewMatrix*vec4(position,1.); vA=ab.x; gl_Position=projectionMatrix*m; gl_PointSize=ab.x<=0.?0.:clamp(uH*ab.y/-m.z,1.,26.); }",fragmentShader:`uniform highp sampler2D tD; uniform vec2 uDR; void prof(){ if(uDR.x>0.&&gl_FragCoord.z>textureLod(tD,gl_FragCoord.xy/uDR,0.).r) discard; } varying float vA; void main(){ prof(); vec2 q=gl_PointCoord-.5; float r=length(q); if(r>.5||vA<=0.) discard; gl_FragColor=vec4(vec3(.80,.86,.90)*(.85+.5*smoothstep(.2,-.3,q.y)),smoothstep(.5,.12,r)*min(1.,vA*2.2)*.62);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`})),this.m.frustumCulled=!1,this.m.renderOrder=8,this.on=0}solta(e,t,n,s,r,a=0,l=0){for(let o=0;o<s;o++){let c=this.k=(this.k+1)%this.n,u=Math.random()*$n,f=Math.random();this.P.set([e+Math.cos(u)*.1,t,n+Math.sin(u)*.1],c*3),this.V.set([Math.cos(u)*r*(.25+f*.5)+a,r*(.8+Math.random()*1.1),Math.sin(u)*r*(.25+f*.5)+l],c*3),this.A[c*2]=.55+Math.random()*.4,this.A[c*2+1]=.012+Math.random()*.03*Math.min(1.4,r)}this.on=1.4}up(e){if(!(this.on<=0)){this.on-=e;for(let t=0;t<this.n;t++)if(this.A[t*2]>0){this.A[t*2]-=e,this.V[t*3+1]-=7.5*e;for(let n=0;n<3;n++)this.P[t*3+n]+=this.V[t*3+n]*e}this.m.geometry.attributes.position.needsUpdate=this.m.geometry.attributes.ab.needsUpdate=!0}}},zc=class{constructor(e,t=90){this.ter=e,this.n=t,this.k=0;let n=new Gi(1,1,1,2);n.rotateX(-Math.PI/2),n.setAttribute("pt",new Tn(new Float32Array(t*2).fill(-99),2)),this.u={uT:{value:0}};let s=new Yt({uniforms:this.u,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-8,blending:Ra,premultipliedAlpha:!0,vertexShader:"attribute vec2 pt; varying vec2 vU; varying vec2 vPt; void main(){ vU=uv; vPt=pt; gl_Position=projectionMatrix*viewMatrix*instanceMatrix*vec4(position,1.); }",fragmentShader:"uniform float uT; varying vec2 vU; varying vec2 vPt; float e(vec2 p,vec2 c,vec2 r){ return length((p-c)/r); } void main(){ vec2 p=vU; float d; if(vPt.y<.5){ d=min(e(p,vec2(.5,.22),vec2(.24,.17)),min(e(p,vec2(.47,.62),vec2(.30,.20)),e(p,vec2(.40,.42),vec2(.17,.22)))); d=min(d,e(p,vec2(.33,.86),vec2(.10,.075))); d=min(d,e(p,vec2(.50,.88),vec2(.065,.055))); d=min(d,e(p,vec2(.63,.85),vec2(.06,.05))); d=min(d,e(p,vec2(.74,.79),vec2(.055,.05))); } else { d=e(p,vec2(.5,.34),vec2(.24,.20)); d=min(d,min(e(p,vec2(.24,.62),vec2(.10,.13)),e(p,vec2(.41,.74),vec2(.10,.14)))); d=min(d,min(e(p,vec2(.59,.74),vec2(.10,.14)),e(p,vec2(.76,.62),vec2(.10,.13)))); } float a=smoothstep(1.12,.72,d)*smoothstep(26.,12.,uT-vPt.x)*.80; float rim=smoothstep(.30,.0,abs(d-1.22))*smoothstep(26.,12.,uT-vPt.x)*.10; gl_FragColor=vec4(mix(vec3(1.),vec3(.50,.49,.47),min(1.,a*1.25))+rim*.4,1.); }"});this.m=new Hn(n,s,t),this.m.frustumCulled=!1,this.m.count=0,this.m.renderOrder=1,this.o=new Dt,this.nr=new N}poe(e,t,n,s,r,a){let l=this.ter,o=l.y(e,t);if(o<.02||l.s(l.g,e,t)>.45||l.s(l.rio,e,t)>.5&&o>.3)return;let c=this.k=(this.k+1)%this.n,u=.15;this.nr.set(l.y(e-u,t)-l.y(e+u,t),2*u,l.y(e,t-u)-l.y(e,t+u)).normalize(),this.o.position.set(e,o+.018,t),this.o.quaternion.setFromUnitVectors(new N(0,1,0),this.nr).multiply(new Mt().setFromAxisAngle(new N(0,1,0),n+Math.PI)),this.o.scale.set(r?a*.8:a*.46,1,a),this.o.updateMatrix(),this.m.setMatrixAt(c,this.o.matrix),this.m.geometry.attributes.pt.setXY(c,s,r),this.m.instanceMatrix.needsUpdate=this.m.geometry.attributes.pt.needsUpdate=!0,this.m.count=Math.max(this.m.count,c+1)}};var co="?v=4",uo="assets/",an=i=>document.getElementById(i),_n=new URLSearchParams(location.search),hn=xn,Gc=3/64,$s={get:(i,e)=>{try{return localStorage.getItem(i)??e}catch{return e}},set:(i,e)=>{try{localStorage.setItem(i,e)}catch{}}},po=[{dpr:1,sh:1024,shR:24,gd:5.5,gR:14,gN:6,gM:10,fur:8,refl:0,l0:12,l1:30,fs:2048,pos:0},{dpr:1.4,sh:1536,shR:24,gd:7.5,gR:23,gN:8,gM:14,fur:12,refl:.34,l0:17,l1:40,fs:2048,pos:1,ms:2,ray:0},{dpr:1.75,sh:1792,shR:25,gd:9,gR:32,gN:10,gM:18,fur:16,refl:.42,l0:22,l1:50,fs:4096,pos:1,ms:2,ray:1}],yn=+(_n.get("q")??$s.get("ilha3d_q",1));po[yn]||(yn=1);var st=po[yn],_f=i=>{let e=an("ld");e&&(e.innerHTML="<b>N\xE3o consegui abrir o 3D</b><br><small>"+String(i).slice(0,200)+"</small>"),console.error(i)};addEventListener("error",i=>{an("load")&&_f(i.message)});addEventListener("unhandledrejection",i=>{an("load")&&_f(i.reason&&i.reason.message||i.reason)});var it=new dc({canvas:an("c"),antialias:!st.pos,stencil:!1,powerPreference:"high-performance"});it.toneMapping=Pa;it.toneMappingExposure=1.16;it.shadowMap.enabled=!0;it.shadowMap.type=Us;it.info.autoReset=!1;if(!it.extensions.has("EXT_color_buffer_float")&&!it.extensions.has("EXT_color_buffer_half_float")){yn=0,st=po[0];for(let i of po)i.pos=0}it.domElement.addEventListener("webglcontextlost",i=>{i.preventDefault(),yn>0&&$s.set("ilha3d_q",yn-1),setTimeout(()=>location.reload(),600)});var wt=new Cs,ct=new Vt(55,1,.12,2500),Vn=+$s.get("ilha3d_r"+yn,1)||1,xs=new N(.7213,.4734,.5055).normalize(),Cm=new Ue(.62,.76,.88),St={tH:{value:null},tS:{value:null},uMap:{value:null},uHalf:{value:null},uT:{value:0},uWind:{value:1},uSun:{value:xs},uSunV:{value:new N},uSunC:{value:new Ue(4.9,4.3,3.45)},tMk:{value:null},tNo:{value:null},uLD:{value:new $e(12,24,40,55)},tFv:{value:null},uRefr:{value:0},uCamD:{value:4},uPl:{value:new N},uRip:{value:Array.from({length:12},()=>new $e(0,0,-99,0))},uNR:{value:0},uFogC:{value:Cm},uFogD:{value:.0026},uSky:{value:1.12},uLeafGain:{value:1}};function mo(){let i=Math.min(devicePixelRatio||1,st.dpr)*Vn;it.setPixelRatio(i),it.setSize(innerWidth,innerHeight,!1);let e=it.domElement.width,t=it.domElement.height;st.pos?(ei||=new Dc(it),ei.size(e,t,+(_n.get("ms")??st.ms))):ei&&ei.free(),ly(),ti&&ti.uniforms.uRes.value.set(e,t),Ln&&(Ln.u.uH.value=t*.9,Ln.u.uDR.value.set(st.pos?e:0,t)),ts&&(ts.material.uniforms.uH.value=t,ts.material.uniforms.uDR.value.set(st.pos?e:0,t)),ct.aspect=innerWidth/innerHeight,ct.fov=innerWidth>innerHeight?52:66,ct.updateProjectionMatrix(),Zs&&(Zs.dispose(),Zs=null),st.refl&&(Zs=new Wt(Math.max(64,Math.round(innerWidth*i*st.refl)),Math.max(64,Math.round(innerHeight*i*st.refl)),{type:zt}))}var Zs=null,ei=null,Ln=null,ts=null,js=null,mf=null,Jc=null;addEventListener("resize",mo);var gf=[];function ly(){if(Wn){ti=gf[st.pos?1:0],St.uRefr.value=st.pos?1:0;for(let i of[...Wn.w,Wn.ring])i.material=ti,i.layers.set(st.pos?2:0);for(let i of[Ln&&Ln.m,ts])i&&i.layers.set(st.pos?2:0)}}var vm=0,Pm=1,ho=async i=>{let e=await i;vm++;let t=an("bar");return t&&(t.style.width=Math.round(vm/Pm*100)+"%"),e},cy=new gc,uy=new Bs,Vc=i=>ho(fetch(uo+i+".glb.gz"+co).then(e=>{if(!e.ok)throw Error("falta "+i);return new Response(e.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()}).then(e=>cy.parseAsync(e,""))),Am=(i,e=!0,t=!0)=>ho(uy.loadAsync(uo+i+co)).then(n=>(e&&(n.colorSpace=Ht),t&&(n.wrapS=n.wrapT=On),n.anisotropy=e?4:2,n)),jt={},Ce=new Nc;var Di=[];(async()=>{Pm=53;let i=[["agua_n",0],["agua_f",0],["nuvem",0],["grama",1],["grama_n",0],["mata",1],["mata_n",0],["areia",1],["areia_n",0],["casca_birch",1],["cascan_birch",0],["casca_oak",1],["cascan_oak",0],["casca_pine",1],["cascan_pine",0],["casca_willow",1],["cascan_willow",0],["folha_ash",1],["folha_aspen",1],["folha_oak",1],["folha_pine",1],["fern_02",1],["nettle_plant",1],["shrub_03",1],["rock_moss_set_01",1],["rock_moss_set_01_n",0],["coast_rocks_05",1],["coast_rocks_05_n",0],["dead_tree_trunk",1],["dead_tree_trunk_n",0],["tree_stump_01",1],["tree_stump_01_n",0]],e=["carvalho","olmo","freixo","alamo","betula","abeto","pinho","arb1","arb2","arb3"],t=["fern_02","nettle_plant","shrub_03","rock_moss_set_01","coast_rocks_05","dead_tree_trunk","tree_stump_01"],n={},s=ho(fetch(uo+"mapa.json"+co).then(r=>r.json()));await Promise.all([ho(Ce.load(uo,co)),...i.map(async([r,a])=>{jt[r]=await Am(r+".webp",!!a)}),(async()=>{jt.ceu=await Am("ceu.jpg",!0,!1),jt.ceu.mapping=hs,jt.ceu.wrapS=On})(),(async()=>{let r=await ho(new Ac().loadAsync(uo+"ceu.hdr"+co));r.mapping=hs,wt.environment=r})(),...e.map(async r=>{n[r]=await Vc("arv_"+r)}),...t.map(async r=>{n[r]=await Vc("ph_"+r)}),(async()=>{n.humano=await Vc("humano"),n.lobo=await Vc("lobo")})()]),hy(await s,n,e,t),mo(),an("ldt").textContent="Preparando os gr\xE1ficos\u2026",await new Promise(r=>setTimeout(r,30)),jc(0),sm(it,wt,xs,st.fs,vy);for(let r=0;r<3;r++)Sf(performance.now());an("load").remove(),window.__ok=1,_n.get("still")||requestAnimationFrame(fo)})().catch(_f);var Qr,on,Wn,gs,ti,Li,es=[],go=[],ue,Ze=(i,e)=>{let t=Math.imul(i|0,73856093)^Math.imul(e|0,19349663);return t=Math.imul(t^t>>>13,1274126177),((t^t>>>16)>>>0)/4294967296};function hy(i,e,t,n){St.tNo.value=om(),St.tH.value=Ce.tex,St.tMk.value=Ce.mask,St.tFv.value=jt.agua_f,ji.tFN.value=jt.nuvem,St.uMap.value=Ce.map,St.uHalf.value=Ce.half,Qr=new Bt(new Aa(1,32,20),hm(St,jt)),Qr.frustumCulled=!1,Qr.renderOrder=3,Qr.userData.ceu=1,wt.add(Qr),wt.environmentIntensity=.8,wt.fog=new ua(Cm,.0026),wt.add(new Sa(12901620,8223317,.5)),on=new qi(16777215,1),on.color.setRGB(1,.87,.69),on.intensity=5,on.castShadow=!0,on.shadow.bias=-4e-4,on.shadow.normalBias=.035,wt.add(on,on.target),Dm();let s=(k,R,K,oe)=>hi(af(k,R,K),oe),r=["abeto","olmo","freixo","alamo","carvalho","olmo","freixo","carvalho","betula","olmo","freixo"],a={};i.t.forEach(([k,R,K],oe)=>{let Ae=r[k];Ae==="abeto"&&Ze(R,3)>.5&&(Ae="pinho");let Z=R*Gc,Oe=K*Gc,ge=.78+Ze(R|0,K|0)*.42;(a[Ae]||=[]).push([Z,Oe,ge,Ze(R,9)*6.283,Ze(K,5)]),Di.push([Z,Oe,.42*ge]),Ce.blob(Z,Oe,Ae==="abeto"||Ae==="pinho"?3.4*ge:4.8*ge,.5)});let l={carvalho:"oak",olmo:"willow",freixo:"oak",alamo:"willow",betula:"birch",abeto:"pine",pinho:"pine"},o={carvalho:"oak",olmo:"ash",freixo:"ash",alamo:"aspen",betula:"aspen",abeto:"pine",pinho:"pine",arb1:"ash",arb2:"oak",arb3:"pine"},c={carvalho:[.8,.92,.62],olmo:[.82,.95,.6],freixo:[.9,1,.66],alamo:[.88,1,.66],betula:[1,1.05,.62],abeto:[.72,.86,.66],pinho:[.8,.92,.66],arb1:[.78,.92,.55],arb2:[.74,.86,.52],arb3:[.7,.84,.62]},u={},f={},h=(k,R=0)=>u[k+R]||=s(new zn({map:jt["folha_"+o[k]],alphaTest:.42,side:Lt,vertexColors:!0,color:new Ue(...c[k])}),St,{arv:k.startsWith("arb")?.5:1,leaf:k.startsWith("arb")?.01:.022,bend:k.startsWith("arb")?.012:.0013},{v:1,longe:R}),p=(k,R=0,K=1)=>f[k+R+K]||=s(new zn({map:jt["casca_"+k],normalMap:R?null:jt["cascan_"+k],vertexColors:!0,color:k==="birch"?16777215:12168864}),St,{arv:K,bend:.0013},{longe:R}),g=(k,R,K,oe,Ae=!0,Z=0,Oe)=>{let ge={l0:Z,cast:Ae,list:R.map(([X,C,M,U,ae])=>{let $=new Ge().compose(new N(X,Ce.y(X,C)-.06,C),new Mt().setFromAxisAngle(new N(0,1,0),U),new N(M,M*(.94+ae*.14),M));return{x:X,z:C,s:M,m:$,v:ae}}),lod:[],far:oe};if(K.forEach(X=>{ge.lod.push(X.map(([C,M])=>{let U=new Hn(C,M,R.length);return U.frustumCulled=!1,U.castShadow=Ae,U.receiveShadow=!0,U.count=0,U.instanceMatrix.setUsage(Or),U.setColorAt(0,new Ue(1,1,1)),U.renderOrder=-2,wt.add(U),U}))}),ge.lod.length>1){for(let X of ge.lod.flat())X.castShadow=!1;for(let X of ge.lod[0])X.onBeforeRender=(C,M,U)=>{X.userData.c=X.count,U===Zt&&(X.count=0)},X.onAfterRender=()=>{X.count=X.userData.c};ge.sh=Oe.map(([X,C])=>{let M=new Hn(X,C,R.length);return M.frustumCulled=!1,M.castShadow=!0,M.count=0,M.renderOrder=-2,M.instanceMatrix.setUsage(Or),M.onBeforeRender=(U,ae,$)=>{M.userData.c=M.count,M.count=$===Zt?ge.r0:0},M.onAfterRender=()=>{M.count=M.userData.c},wt.add(M),M})}else for(let X of ge.lod.flat())X.onBeforeRender=(C,M,U)=>{X.userData.c=X.count,U===Zt&&oe<100&&(X.count=0)},X.onAfterRender=()=>{X.count=X.userData.c};return go.push(ge),ge},v=(k,R)=>{let K;return e[k].scene.traverse(oe=>{oe.isMesh&&(oe.name===R||R===void 0)&&(K||=oe.geometry)}),K},m=k=>{let R=[];return e[k].scene.traverse(K=>{K.isMesh&&R.push(K.geometry)}),R},x=.36,y=.17,b=(k,R)=>{let K=new At;for(let oe in k.attributes)K.setAttribute(oe,k.attributes[oe]);return K.setIndex(new vt(k.index.array.slice(0,R),1)),K},S=(k,R,K)=>k.attributes.color.array[R*(k.attributes.color.data?k.attributes.color.data.stride:4)+K],T=(k,R)=>{let K=k.index.array,oe=0;for(;oe<K.length&&S(k,K[oe],2)<R*255;)oe+=3;return b(k,oe)},E=k=>{if(k.attributes.cc)return k;let R=k.attributes.position,K=R.count,oe=S(k,0,1),Ae=new Int16Array(K*4);for(let Z=0;Z<K;Z+=oe)for(let Oe=0;Oe<3;Oe++){let ge=0;for(let X=0;X<oe;X++)ge+=R.getComponent(Z+X,Oe)/oe;for(let X=0;X<oe;X++)Ae[(Z+X)*4+Oe]=Math.max(-32767,Math.min(32767,(R.getComponent(Z+X,Oe)-ge)/2*32767))}return k.setAttribute("cc",new vt(Ae,4,!0)),k.userData.u=oe,k},d=(k,R)=>b(E(k),Math.floor(k.attributes.position.count/k.userData.u*R)*k.userData.u/4*6),_=(k,R)=>{E(k);let K=k.userData.u,oe=Math.floor(k.attributes.position.count/K*R)*K,Ae=new At,Z=new Float32Array(oe*3),Oe=Math.pow(R,-.48)-1;for(let ge=0;ge<oe;ge++)for(let X=0;X<3;X++)Z[ge*3+X]=k.attributes.position.getComponent(ge,X)+k.attributes.cc.array[ge*4+X]/32767*2*Oe;for(let ge of["normal","uv","color"])Ae.setAttribute(ge,k.attributes[ge]);return Ae.setAttribute("position",new vt(Z,3)),Ae.setIndex(new vt(k.index.array.slice(0,oe/4*6),1)),Ae},I=(k,R,K)=>{let oe=v(k,"tronco0"),Ae=v(k,"folhas0");return{l:[[[oe,p(R,0,K)],[E(Ae),h(k,0)]],[[T(oe,x),p(R,1,K)],[d(Ae,x),h(k,1)]],[[T(oe,y),p(R,1,K)],[d(Ae,y),h(k,1)]]],s:[[T(oe,x),p(R,1,K)],[_(Ae,x),h(k,1)]]}};for(let k in a){let R=I(k,l[k],1);g(k,a[k],R.l,1e9,!0,0,R.s)}let P=(k,R={})=>hi(new nn({map:jt[k],normalMap:jt[k+"_n"]||null,roughness:.9,envMapIntensity:.55,...R})),L=(k,R)=>{let K=m(k);for(let oe of K)oe.attributes.color||oe.setAttribute("color",new vt(new Uint8Array(oe.attributes.position.count*4).fill(255),4,!0));return s(new zn({map:jt[k],alphaTest:.4,side:Lt,vertexColors:!0,color:R}),St,{leaf:.008,bend:.05},{v:1})},H=L("fern_02",12899994),B=L("nettle_plant",12767898),O=L("shrub_03",13030556),G={},V=(k,R,K,oe,Ae)=>(G[k]||=[]).push([R,K,oe,Ae,Ze(R*50,K*50)]);for(let[k,R,K,oe]of i.s){let Ae=R*Gc,Z=K*Gc,Oe=Ze(k,1)*6.283,ge=Ze(k,2);if(oe===13)V("log",Ae,Z,.9+ge*.3,Oe),Di.push([Ae,Z,.5]);else if(oe===3)for(let X=0;X<3;X++)V("fern"+(X+k)%4,Ae+(Ze(k,X+3)-.5)*1.4,Z+(Ze(k,X+7)-.5)*1.4,1.25+Ze(k,X)*.7,Oe+X*2);else if(oe===12||oe===11)for(let X=0;X<7;X++)V("nettle"+(4+(X&1)),Ae+(Ze(k,X+3)-.5)*1.1,Z+(Ze(k,X+17)-.5)*1.1,3.4+Ze(k,X)*1.6,Oe+X);else if(oe===10||oe===9)for(let X=0;X<7;X++)V("shr"+X%4,Ae+(Ze(k,X+3)-.5)*1,Z+(Ze(k,X+11)-.5)*1,1.6+Ze(k,X)*.8,Oe+X*1.3);else{let X=oe===8||oe===2?3:1+(k&1);V("arb"+X,Ae,Z,.72+ge*.5,Oe),Ce.blob(Ae,Z,1.5,.4)}}for(let k=0;k<900;k++){let R=Ze(k,101)*240,K=Ze(k,103)*150;Ce.s(Ce.g,R,K)<.9||Ce.s(Ce.shade.map?Ce.shade:Ce.g,R,K)>215||V("fern"+k%4,R,K,.9+Ze(k,5)*.8,Ze(k,6)*6.283)}let W=m("fern_02"),j=m("nettle_plant"),z=m("shrub_03");for(let k in G){let R=+k.slice(-1);if(k.startsWith("fern"))g(k,G[k],[[[W[R],H]]],48,!1);else if(k.startsWith("nettle"))g(k,G[k],[[[j[R],B]]],40,!1);else if(k.startsWith("shr"))g(k,G[k],[[[z[R],O]]],40,!1);else if(k==="log")g(k,G[k],[[[v("dead_tree_trunk"),P("dead_tree_trunk")]]],90);else{let K=I(k,"oak",.5);g(k,G[k],K.l,95,!0,.5,K.s)}}let q=m("rock_moss_set_01"),ce=q.map(()=>[]),me=[];for(let k=0;k<260;k++){let R=Ze(k,211)*240,K=Ze(k,213)*150,oe=Ce.s(Ce.d,R,K),Ae=Ce.s(Ce.o,R,K);if(!(Di.some(Z=>Math.hypot(Z[0]-R,Z[1]-K)<2.2)||Math.hypot(R-48.6,K-77.7)<7)){if(oe>6&&Ce.s(Ce.g,R,K)>.8&&k%3===0){let Z=.22+Ze(k,7)*.36;ce[k%q.length].push([R,K,Z,Ze(k,8)*6.283,0]),Di.push([R,K,Z*1.1]),Ce.blob(R,K,Z*2.2,.4)}else if(oe>-5&&oe<1.2&&me.length<34){let Z=.35+Ze(k,7)*.75;me.push([R,K,Z,Ze(k,8)*6.283,0]),Di.push([R,K,Z*1.55])}}}let Pe=k=>{let R=k.onBeforeCompile;k.onBeforeCompile=(oe,Ae)=>{R(oe,Ae),oe.uniforms.tNo=St.tNo,oe.fragmentShader=oe.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D tNo; float gWet;`).replace("#include <map_fragment>",`#include <map_fragment>
{ vec3 wq=cameraPosition-vViewPosition*mat3(viewMatrix); gWet=smoothstep(.36,.10,wq.y+(texture2D(tNo,wq.xz*.05+wq.y*.07).r-.5)*.22); diffuseColor.rgb*=mix(vec3(1.),vec3(.52,.53,.53),gWet); }`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor=mix(roughnessFactor,.50,gWet);`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
normal=normalize(mix(normal,nonPerturbedNormal,gWet*.45));`)};let K=k.customProgramCacheKey;return k.customProgramCacheKey=()=>K()+"W",k},ee=P("rock_moss_set_01",{color:13617852}),ne=Pe(P("coast_rocks_05",{color:14209734}));q.forEach((k,R)=>{ce[R].length&&g("r"+R,ce[R],[[[k,ee]]],120)});let le=g("costa",me,[[[v("coast_rocks_05"),ne]]],150);for(let k of le.list)k.m.elements[13]-=.22*k.s;let Ie=[];for(let k=0;k<400&&Ie.length<14;k++){let R=Ze(k,311)*240,K=Ze(k,313)*150;Ce.s(Ce.g,R,K)<.95||Di.some(oe=>Math.hypot(oe[0]-R,oe[1]-K)<3)||(Ie.push([R,K,.62+Ze(k,3)*.3,Ze(k,4)*6.283,0]),Di.push([R,K,.5]))}g("toco",Ie,[[[v("tree_stump_01"),P("tree_stump_01")]]],90),St.tS.value=Ce.shadeTex();let xe=hi(cm(St,jt));gf.push(rf(St,jt,!1),rf(St,jt,!0)),ti=gf[0];let re=24,et=19,Te=[];for(let k=0;k<et;k++)for(let R=0;R<re;R++){let K=Ce.m.x0+R*Ii,oe=Ce.m.z0+k*Ii,Ae=99,Z=-99;for(let Oe=0;Oe<=16;Oe++)for(let ge=0;ge<=16;ge++){let X=Ce.y(K+ge,oe+Oe);X<Ae&&(Ae=X),X>Z&&(Z=X)}Te.push({x:K,z:oe,lo:Ae,hi:Z,box:new wn(new N(K,Ae-.5,oe),new N(K+Ii,Math.max(Z,.6),oe+Ii))})}let Ve=(k,R,K)=>{let oe=new Hn(k,R,Te.length);return oe.frustumCulled=!1,oe.count=0,Object.assign(oe,K),wt.add(oe),oe},ht=Ve(Za(40),ti,{renderOrder:5}),Xe=Ve(Za(16),ti,{renderOrder:5}),gt=Ve(Za(2),ti,{renderOrder:5});Wn={L:Te,g:[32,16,8,4].map(k=>Ve(Za(k,1),xe,{receiveShadow:!0,renderOrder:1})),w:[ht,Xe,gt]};{let k=Ce.m.x0,R=Ce.m.z0,K=k+re*Ii,oe=R+et*Ii,Ae=2200,Z=[],Oe=[],ge=(ae,$,pe,de)=>{let te=Z.length/3;Z.push(ae,0,$,pe,0,$,ae,0,de,pe,0,de),Oe.push(te,te+2,te+1,te+1,te+2,te+3)},X=[-Ae,-500,k,K,760,Ae],C=[-Ae,-500,R,oe,660,Ae];for(let ae=0;ae<5;ae++)for(let $=0;$<5;$++)($!==2||ae!==2)&&ge(X[$],C[ae],X[$+1],C[ae+1]);let M=new At;M.setAttribute("position",new dt(Z,3)),M.setIndex(Oe);let U=new Hn(M,ti,1);U.setMatrixAt(0,new Ge),U.frustumCulled=!1,U.renderOrder=5,wt.add(U),Wn.ring=U}Im();{let k=hi(af(new zn({vertexColors:!0,side:Lt}),St,{bend:.055,sway:.05}),{v:1}),R={j0:[],j1:[],c0:[],c1:[],f0:[],f1:[],f2:[],sx:[],cc:[],fc:[],fd:[],gx:[]},K=(X,C)=>Ze(X*7+C*131,C*977+X);for(let X=0;X<9e3;X++){let C=K(X,1)*240,M=K(X,2)*150,U=Ce.y(C,M),ae=Ce.s(Ce.rio,C,M),$=Ce.s(Ce.g,C,M),pe=K(X,3)*6.283,de=K(X,4),te=Ze(Math.floor(C/5),Math.floor(M/5)+400);if(ae>.8&&U>-.32&&U<.26&&te<.62&&R.j0.length+R.j1.length<420)R["j"+(X&1)].push([C,M,.72+de*.5,pe,de]);else if(ae>.8&&U>-.55&&U<.5&&de<.5&&R.gx.length<420)R.gx.push([C,M,.035+de*de*.5,pe,K(X,6)]);else if($>.8&&U>.5){let ie=Ze(Math.floor(C/9)+90,Math.floor(M/9));ie<.3&&R.f0.length<260?R.f0.push([C,M,.85+de*.6,pe,de]):ie>.42&&ie<.6&&R.f1.length<240?R.f1.push([C,M,.8+de*.6,pe,de]):ie>.8&&R.f2.length<200?R.f2.push([C,M,.8+de*.5,pe,de]):R.c0.length+R.c1.length<760&&R["c"+(X&1)].push([C,M,.7+de*.55,pe,de])}}for(let X=0;X<6e3;X++){let C=K(X,11)*240,M=K(X,12)*150,U=Ce.y(C,M),ae=1-Ce.s(Ce.rio,C,M),$=K(X,13)*6.283,pe=K(X,14);if(ae>.8&&U>.12&&U<.95&&Ce.s(Ce.g,C,M)<.3&&(pe<.1&&R.cc.length<160?R.cc.push([C,M,.035+K(X,15)*.045,$,pe*9]):U<.5&&R.sx.length<620&&R.sx.push([C,M,.018+pe*pe*.055,$,K(X,16)])),Ce.s(Ce.shade,C,M)<185&&U>.4){let de=K(X,17)<.6?"fc":"fd";R[de].length<650&&R[de].push([C,M,.14+pe*.16,$,K(X,18)])}}let oe={j0:of(11),j1:of(57),c0:lf(21),c1:lf(87),f0:kc(31,[.86,.84,.78],[.8,.5,.05]),f1:kc(45,[.36,.2,.62],[.72,.52,.1],9),f2:kc(63,[.88,.58,.07],[.4,.17,.03])};for(let X in oe)R[X].length&&g(X,R[X],[[[oe[X],k]]],X[0]==="j"?90:46,X[0]==="j");let Ae=hi(new nn({vertexColors:!0,roughness:.62,envMapIntensity:.6,color:6249042})),Z=hi(new nn({vertexColors:!0,roughness:.42,side:Lt,envMapIntensity:.8})),Oe=X=>hi(new zn({map:jt["folha_"+X],alphaTest:.4,side:Lt,vertexColors:!0,color:X==="oak"?16754778:15249504}),{v:1});g("sx",[...R.sx,...R.gx],[[[fm(5),Ae]]],34,!1),g("cc",R.cc,[[[dm(),Z]]],24,!1);let ge=pm();for(let[X,C]of[["fc","oak"],["fd","ash"]]){let M=g(X,R[X],[[[ge,Oe(C)]]],40,!1);for(let U of M.list)U.m.elements[13]+=.075}for(let X of go.slice(-4,-2))for(let C of X.list)C.m.elements[13]+=.055-C.s*.1}Ln=new Hc,js=new zc(Ce),mf=mm(8,St),Jc=gm(St,jt.folha_ash,90),ts=xm(St,170),wt.add(Ln.m,js.m,mf.m,Jc,ts);let je=(k,R)=>(k.traverse(K=>{if(!K.isMesh)return;K.frustumCulled=!1,K.receiveShadow=!0,K.castShadow=!0,K.renderOrder=-3;let oe=K.name==="cabelo";if(K.geometry.attributes._fur)K.userData.base=K.geometry,K.userData.hair=oe,K.material=hi(Kp(oe?{freq:300,rough:.75,rim:.03,env:.22,thin:.72}:{env:.62,rim:.28})),yf(K),K.onBeforeShadow=()=>{K.geometry.setDrawRange(0,K.geometry.userData.perLayer)},K.onBeforeRender=(Ae,Z,Oe)=>{Oe===Zt&&K.geometry.setDrawRange(0,K.geometry.userData.perLayer)},K.onAfterRender=()=>{K.geometry.setDrawRange(0,1/0)},K.onAfterShadow=()=>{K.geometry.setDrawRange(0,1/0)};else{if(K.material=new nn({vertexColors:!0,roughness:K.name==="olhos"?.1:K.name==="pele"?.58:.95,envMapIntensity:.6}),K.name==="camisa"||K.name==="calcao"){let Ae=K.material.userData.u={uSw:{value:new N},uFT:{value:0}},Z=K.name==="camisa"?1.18:.82,Oe=K.name==="camisa"?.9:.56,ge=K.name==="camisa"?.029:.016;K.material.onBeforeCompile=X=>{Object.assign(X.uniforms,Ae),X.vertexShader=X.vertexShader.replace("#include <common>",`#include <common>
uniform vec3 uSw; uniform float uFT;`).replace("#include <begin_vertex>",`#include <begin_vertex>
{ float hm=smoothstep(${Z.toFixed(3)},${Oe.toFixed(3)},position.y); float an=atan(position.z,position.x); transformed+=normal*hm*${ge.toFixed(3)}*(.55+.45*sin(an*3.+uFT*4.6-position.y*14.)+.35*sin(an*5.-uFT*6.3))*(.35+length(uSw)*1.2); transformed+=uSw*hm*hm*${(ge*2.2).toFixed(3)}; }`)},K.material.customProgramCacheKey=()=>K.name}hi(K.material)}}),k);Li=je(e.humano.scene),wt.add(Li);let Pt=e.lobo,pt=+(_n.get("x")??48.6),ln=+(_n.get("z")??77.7);ue={x:pt,z:ln,y:Ce.y(pt,ln),a:Math.PI,v:0,run:!1,sw:0,an:new Rc(Li)};let Ft=k=>{let R=k.clone(!0),K={};R.traverse(Z=>{Z.isBone&&(K[Z.name]=Z)});let oe=[];k.traverse(Z=>{Z.isSkinnedMesh&&oe.push(Z)});let Ae=0;return R.traverse(Z=>{if(Z.isSkinnedMesh){let Oe=oe[Ae++];Z.bind(new Is(Oe.skeleton.bones.map(ge=>K[ge.name]),Oe.skeleton.boneInverses),Oe.bindMatrix)}}),R},Ot=[[57,74],[60,77],[58.5,80.5],[120,60],[150,95]],Xt=Ot.map((k,R)=>R?Ft(Pt.scene):Pt.scene);Xt.forEach(k=>je(k)),es=[],Ot.forEach(([k,R],K)=>{let oe=Xt[K];wt.add(oe);let Ae=.94+Ze(K,77)*.12;oe.scale.setScalar(Ae),es.push({g:oe,x:k,z:R,act:"pe",y:0,a:Ze(K,5)*6.28,v:0,tv:0,ta:0,t:1+K,hx:k,hz:R,an:new Cc(oe),s:Ae,id:K})})}function yf(i,e=0){let t=i.userData.hair?Math.min(22,Math.max(14,st.fur*1.5|0)):e<5?st.fur:e<9?Math.min(11,st.fur):e<16?7:e<28?4:2;i.userData.n!==t&&(i.userData.n=t,i.geometry=i.userData.base.userData["f"+t]||=qp(i.userData.base,t))}function Im(){gs&&(wt.remove(gs.m),gs.fim()),gs=new Oc(St,Ce,jt,st,hi),wt.add(gs.m)}function Dm(){let i=on.shadow;i.mapSize.set(st.sh,st.sh),i.map&&(i.map.dispose(),i.map=null);let e=st.shR;Object.assign(i.camera,{left:-e,right:e,top:e,bottom:-e,near:1,far:140}),i.camera.updateProjectionMatrix()}function Mf(i){yn=i,st=po[i],Vn=+$s.get("ilha3d_r"+i,1)||1,Kc=1,$s.set("ilha3d_q",i),Dm(),Im();for(let e of[Li,...es.map(t=>t.g)])e.traverse(t=>{t.userData.base&&yf(t)});mo(),jc(0),an("bq").textContent=["Leve","M\xE9dio","Alto"][i]}var Wc=new yi,$a=new Ge,eo=new tn(new N,9),cf=new Ge,_m=new Ue,Js=[1e9,0,0,0],to=(i,e)=>{i.clearUpdateRanges(),i.addUpdateRange(0,e*i.itemSize),i.needsUpdate=!0},qc=new N(0,1,0).cross(xs).normalize(),uf=xs.clone().cross(qc).normalize(),fy=(i,e,t)=>{let n=on.target.position,s=i-n.x,r=e+5-n.y,a=t-n.z,l=st.shR+7;return Math.abs(s*qc.x+r*qc.y+a*qc.z)<l&&Math.abs(s*uf.x+r*uf.y+a*uf.z)<l},hf=new Ge,dy=(i,e)=>{hf.copy(i),e=Math.max(.001,e);for(let t of[0,1,2,4,5,6,8,9,10])hf.elements[t]*=e;return hf},Zc={agua:!1,perto:!1};function jc(){St.uLD.value.set(st.l0*.45,st.l0-1,st.l0+(st.l1-st.l0)*.25,st.l1-1.6),$a.copy(ct.projectionMatrix),$a.elements[0]*=.86,$a.elements[5]*=.8,$a.multiply(ct.matrixWorldInverse),Wc.setFromProjectionMatrix($a);let i=ct.position.x,e=ct.position.z,t=st.shR*1.3;for(let a of go){let l=0,o=[],c=a.lod.map(()=>0),u=a.sh||!a.cast,f=a.V||=[];f.length=0;for(let h of a.list)(h.d=Math.hypot(h.x-i,h.z-e))<=a.far&&f.push(h);f.sort((h,p)=>h.d-p.d);for(let h of f){let p=h.d,g=p>a.far*.8?dy(h.m,(a.far-p)/(a.far*.2)):h.m,v=a.sh&&fy(h.x,h.m.elements[13],h.z);if(a.far>100||a.sh?(eo.center.set(h.x,h.m.elements[13]+6,h.z),eo.radius=9):(eo.center.set(h.x,h.m.elements[13]+.6,h.z),eo.radius=2),(u||p>(a.far>100?t:13))&&!Wc.intersectsSphere(eo)){v&&o.push(h);continue}let m=a.lod.length>1&&p>st.l0*(a.l0||1)?p>st.l1*(a.l0||1)?2:1:0;if(a.sh)if(m===0){for(let x of a.sh)x.setMatrixAt(l,h.m);l++}else v&&o.push(h);for(let x of a.lod[m]){x.setMatrixAt(c[m],g);let y=.8+h.v*.36;_m.setRGB(y*(1+(h.v-.5)*.14),y,y*(1-(h.v-.5)*.16)),x.setColorAt(c[m],_m)}c[m]++}a.r0=l;for(let h of o){for(let p of a.sh)p.setMatrixAt(l,h.m);l++}if(a.lod.forEach((h,p)=>{for(let g of h)g.count=c[p],g.visible=c[p]>0,c[p]&&(to(g.instanceMatrix,c[p]),to(g.instanceColor,c[p]))}),a.sh)for(let h of a.sh)h.count=l,h.visible=l>0,l&&to(h.instanceMatrix,l)}let n=[0,0,0,0],s=[0,0,0];Zc.perto=!1;let r=[];for(let a of Wn.L)Wc.intersectsBox(a.box)&&(a.dd=Math.hypot(Math.max(a.x-i,0,i-a.x-Ii),Math.max(a.z-e,0,e-a.z-Ii)),r.push(a));r.sort((a,l)=>a.dd-l.dd);for(let a of r){let l=a.dd,o=l<18?0:l<48?1:l<100?2:3;if(cf.makeTranslation(a.x,0,a.z),a.hi>-9&&Wn.g[o].setMatrixAt(n[o]++,cf),a.lo<.42){let c=l<26?0:l<95?1:2;Wn.w[c].setMatrixAt(s[c]++,cf),l<55&&a.lo<.1&&(Zc.perto=!0)}}Wn.g.forEach((a,l)=>{a.count=n[l],a.visible=n[l]>0,n[l]&&to(a.instanceMatrix,n[l])}),Wn.w.forEach((a,l)=>{a.count=s[l],a.visible=s[l]>0,s[l]&&to(a.instanceMatrix,s[l])}),gs.monta(Wc,ct,ue.x-Math.sin(qe.yaw)*st.gR*.35,ue.z-Math.cos(qe.yaw)*st.gR*.35)}var qe={yaw:+(_n.get("yaw")??-.12),pit:+(_n.get("pit")??.2),dist:4.6,top:!1,jx:0,jy:0,run:!1,key:{}};(()=>{let i=an("joy"),e=an("jk"),t=null,n=[0,0],s=new Map,r=0,a=u=>{let f=(u.clientX-n[0])/48,h=(u.clientY-n[1])/48,p=Math.hypot(f,h);p>1&&(f/=p,h/=p),qe.jx=f,qe.jy=h,e.style.transform=`translate(${f*40}px,${h*40}px)`};i.addEventListener("pointerdown",u=>{t=u.pointerId;try{i.setPointerCapture(t)}catch{}let f=i.getBoundingClientRect();n=[f.left+f.width/2,f.top+f.height/2],a(u),u.preventDefault()}),i.addEventListener("pointermove",u=>{u.pointerId===t&&a(u)});let l=u=>{u.pointerId===t&&(t=null,qe.jx=qe.jy=0,e.style.transform="")};i.addEventListener("pointerup",l),i.addEventListener("pointercancel",l);let o=an("c");o.addEventListener("pointerdown",u=>{s.set(u.pointerId,[u.clientX,u.clientY]);try{o.setPointerCapture(u.pointerId)}catch{}r=0}),o.addEventListener("pointermove",u=>{let f=s.get(u.pointerId);if(!f)return;let h=u.clientX-f[0],p=u.clientY-f[1];if(f[0]=u.clientX,f[1]=u.clientY,s.size===1)qe.yaw-=h*.0062,qe.pit=hn.clamp(qe.pit+p*.0045,-.28,1.45);else{let g=[...s.values()],v=Math.hypot(g[0][0]-g[1][0],g[0][1]-g[1][1]);r&&(qe.dist=hn.clamp(qe.dist*r/v,1.8,42)),r=v}});let c=u=>{s.delete(u.pointerId),r=0};o.addEventListener("pointerup",c),o.addEventListener("pointercancel",c),o.addEventListener("wheel",u=>{qe.dist=hn.clamp(qe.dist*(1+u.deltaY*.001),1.8,42),u.preventDefault()},{passive:!1}),addEventListener("keydown",u=>{qe.key[u.code]=1}),addEventListener("keyup",u=>{qe.key[u.code]=0}),addEventListener("contextmenu",u=>u.preventDefault()),an("br").onclick=()=>{qe.run=!qe.run,an("br").classList.toggle("on",qe.run)},an("bc").onclick=()=>{qe.top=!qe.top,an("bc").textContent=qe.top?"De cima":"De tr\xE1s",qe.top?(qe.pit=1.02,qe.dist=17):(qe.pit=.2,qe.dist=4.6)},an("bq").textContent=["Leve","M\xE9dio","Alto"][yn],an("bq").onclick=()=>Mf((yn+1)%3)})();var ym=(i,e,t)=>{for(let n of Di){let s=i-n[0],r=e-n[1],a=Math.hypot(s,r),l=n[2]+t;a<l&&a>1e-4&&(i=n[0]+s/a*l,e=n[1]+r/a*l)}return[hn.clamp(i,-55,295),hn.clamp(e,-55,215)]},Mm=(i,e,t)=>{let n=(e-i)%(2*Math.PI);return n>Math.PI&&(n-=2*Math.PI),n<-Math.PI&&(n+=2*Math.PI),i+n*t},Sm=0,ff=0,lo=(i,e,t)=>{St.uRip.value[Sm=(Sm+1)%12].set(i,e,Xn,t),St.uNR.value=12},wm=(i,e)=>-Ce.y(i,e),Ks=(i,e)=>Math.atan2(Math.sin(i-e),Math.cos(i-e)),no=null,py=(i,e,t,n)=>{let s=Math.ceil(Math.hypot(t-i,n-e)/1.1);for(let r=1;r<s;r++)if(Ce.y(i+(t-i)*r/s,e+(n-e)*r/s)<.03)return!1;return!0};function my(i){if(i.userData.mats)return i.userData.mats;let e=[];return i.traverse(t=>{t.isMesh&&t.material.userData.u&&t.material.userData.u.uSw&&e.push(t.material.userData.u)}),i.userData.mats=e}function bm(i,e,t,n,s,r){let o=.35+.5*Math.sin(Xn*.7+i.x*.1)*Math.sin(Xn*.31),c=Math.sin(n),u=Math.cos(n),f=i.sw3||={x:0,z:0,vx:0,vz:0},h=(.86*u-.51*c)*o*.8+(i.tr||0)*-.1,p=(.86*c+.51*u)*o*.8-t*.22-(i.ac||0)*.05,g=Math.min(s,.033);f.vx+=((h-f.x)*60-f.vx*7)*g,f.vz+=((p-f.z)*60-f.vz*7)*g,f.x+=f.vx*g,f.z+=f.vz*g;let v=-Math.min(1.3,Math.abs(f.z))*.1+(t>.5?Math.sin(i.an.ph*4*Math.PI)*.1*Math.min(1.6,t*.4):0);for(let m of my(e))m.uSw.value.set(hn.clamp(f.x,-1.1,1.1)*r,v*r,hn.clamp(f.z,-1.3,1.1)*r),m.uFT.value=Xn}function Lm(i,e){let t=qe.key,n=qe.jx+(t.KeyD||t.ArrowRight?1:0)-(t.KeyA||t.ArrowLeft?1:0),s=qe.jy+(t.KeyS||t.ArrowDown?1:0)-(t.KeyW||t.ArrowUp?1:0),r=Math.min(1,Math.hypot(n,s)),a=qe.run||t.ShiftLeft,l=am(ue.x,ue.z,e,hn.smoothstep(-Ce.y(ue.x,ue.z),.25,3.2)*hn.lerp(.06,1,Ce.s(Ce.o,ue.x,ue.z))),o=Ce.y(ue.x,ue.z),c=l-o;ue.swim=c>1.25||ue.swim&&c>1.1;let u=ue.swim?1.5:(a?5.2:1.55)*(c>.25?hn.clamp(1.15-c*.55,.4,1):1),f=r>.12?Math.abs(Ks(ue.a,Math.atan2(n,s)+qe.yaw)):0,h=r>.12?u*(a?Math.max(.75,r):r)*(a?1-.55*hn.smoothstep(f,.5,2.2):1):0,p=ue.v;ue.v+=(h-ue.v)*Math.min(1,i*(h>ue.v?5:6.5));let g=ue.a;if(r>.12){let d=Ks(ue.a,Math.atan2(n,s)+qe.yaw),_=ue.swim?2.4:14/Math.max(1.4,ue.v);ue.a-=hn.clamp(d*(ue.v>3?6:8.5),-_,_)*i}_n.get("v")&&(ue.v=+_n.get("v"));let v=ue.x,m=ue.z;[ue.x,ue.z]=ym(ue.x+Math.sin(ue.a)*ue.v*i,ue.z+Math.cos(ue.a)*ue.v*i,.28);let x=Math.max(Ce.y(ue.x,ue.z),ue.swim?l+lm(Ce,ue.x,ue.z,e)-.93:-99);ue.y+=(x-ue.y)*Math.min(1,i*14),i>0&&(ue.tr=(ue.tr||0)+(Ks(ue.a,g)/i-(ue.tr||0))*Math.min(1,i*7),ue.ac=(ue.ac||0)+((ue.v-p)/i-(ue.ac||0))*Math.min(1,i*6)),Li.position.set(ue.x,ue.y,ue.z),Li.rotation.order="YXZ",Li.rotation.y=ue.a,Li.rotation.z=ue.swim?0:hn.clamp(-ue.tr*ue.v*.03,-.32,.32);let y=i>0?Math.min(ue.v,Math.hypot(ue.x-v,ue.z-m)/i+.15):ue.v,b=Math.sin(ue.a),S=Math.cos(ue.a),T=0,E=9;for(let d of es){let _=Math.hypot(d.x-ue.x,d.z-ue.z);if(_<E){let I=Ks(Math.atan2(d.x-ue.x,d.z-ue.z),ue.a);Math.abs(I)<1.7&&(E=_,T=I)}}if(ue.lk=(ue.lk||0)+(T-(ue.lk||0))*Math.min(1,i*3.5),ue.an.update(i,y<.16?0:y,ue.swim,{pos:ue,turn:ue.tr,acc:ue.ac,look:ue.lk,ground:(d,_)=>Ce.y(ue.x+d*S+_*b,ue.z+_*S-d*b)-ue.y,passo:(d,_,I)=>{let P=ue.x+_.x*S+(_.z+.06)*b,L=ue.z+(_.z+.06)*S-_.x*b;wm(P,L)>.02?(lo(P,L,Math.min(1,.35+I*.13)),Ln.solta(P,.02,L,Math.min(26,5+I*5|0),.55+I*.28,b*I*.3,S*I*.3)):js.poe(P,L,ue.a+(d==="L"?.12:-.12),Xn,0,.27)}}),ff-=i,c>.28&&y>.25&&ff<0&&(ff=ue.swim?.34:.42,lo(ue.x+b*.25,ue.z+S*.25,ue.swim?.75:.5),ue.swim&&Ln.solta(ue.x+b*.75,ue.y+.9,ue.z+S*.75,7,.75,b*.5,S*.5)),bm(ue,Li,y,ue.a,i,1),!no){no=[];for(let d=0;d<6e4&&no.length<160;d++){let _=Ze(d,611)*240,I=Ze(d,613)*150,P=Ce.y(_,I);if(P>-.02&&P<.03&&Ce.s(Ce.rio,_,I)>.8){let H=Ce.y(_-.6,I)-Ce.y(_+.6,I),B=Ce.y(_,I-.6)-Ce.y(_,I+.6),O=Math.hypot(H,B)||1,G=_-H/O*.66,V=I-B/O*.66;Di.some(W=>Math.hypot(W[0]-G,W[1]-V)<W[2]+1)||no.push([G,V,Math.atan2(H,B)])}}}for(let d of es){let _=ue.x-d.x,I=ue.z-d.z,P=Math.hypot(_,I),L=d.a,H=d.v;if(d.t-=i,P<3.4&&d.tv<5)d.tv=7.4,d.act="pe",d.goal=null,d.ta=Math.atan2(-_,-I)+(Ze(e*9,d.id)-.5)*.9,d.t=2.2+Ze(e,d.id)*1.5;else if(d.goal){let j=d.goal[0]-d.x,z=d.goal[1]-d.z,q=Math.hypot(j,z);q<.18||d.t<-40?(d.tv=0,d.ta=d.goal[2],d.a=Mm(d.a,d.ta,Math.min(1,i*2.4)),(Math.abs(Ks(d.ta,d.a))<.2||d.t<-40)&&(d.act="bebe",d.t=7+Ze(e,d.id)*4,d.goal=null)):(d.ta=Math.atan2(j,z),d.tv=q>7?3.1:Math.min(1.15,.3+q*.6))}else if(d.t<=0){let j=Ze(e*97,d.id*7),z=Ze(e*53,d.id*3+1),q=Math.hypot(d.hx-d.x,d.hz-d.z);if(d.act==="uiva")d.act="senta",d.t=4+j*4;else if(j<.44){if(d.tv=0,d.act=z<.28?"pe":z<.5?"senta":z<.72?"fareja":z<.84?"uiva":"deita",d.t={pe:4,senta:9,fareja:5,uiva:6,deita:16}[d.act]*(.7+j),d.act==="uiva")for(let ce of es)ce!==d&&!ce.goal&&ce.tv<3.5&&Math.hypot(ce.x-d.x,ce.z-d.z)<45&&(ce.tv=0,ce.act="senta",ce.t=1+Ze(ce.id,e*11)*2,ce.eco=1)}else if(j<.58){let ce=null,me=70;for(let Pe of no){if(!py(d.x,d.z,Pe[0],Pe[1]))continue;let ee=Math.hypot(Pe[0]-d.x,Pe[1]-d.z)+Ze(Pe[0]*9,e*7)*14;ee<me&&!es.some(ne=>ne!==d&&Math.hypot(ne.x-Pe[0],ne.z-Pe[1])<2.4)&&(me=ee,ce=Pe)}d.act="pe",d.goal=ce,d.t=ce?0:1}else d.act="pe",d.tv=j>.95?7:j>.76?3.1:1.15,d.t=3+z*6,d.ta=q>16?Math.atan2(d.hx-d.x,d.hz-d.z):d.a+(z-.5)*3;d.eco&&d.act!=="uiva"&&(d.eco=0,d.tv=0,d.goal=null,d.act="uiva",d.t=5)}if(_n.get("wv")&&(d.tv=+_n.get("wv")),_n.get("wa")&&(d.tv=0,d.goal=null,d.act=_n.get("wa")),d.an.act=d.act||"pe",d.tv>0&&!d.goal){let j=0;for(let z of[0,.45,-.45,.9,-.9,1.5,-1.5,2.2,-2.2,3]){let q=d.ta+z,ce=d.v>3?1.7:1,me=Math.sin(q),Pe=Math.cos(q);if(Ce.y(d.x+me*1.2,d.z+Pe*1.2)>.05&&Ce.y(d.x+me*2.7*ce,d.z+Pe*2.7*ce)>.05){z&&(d.ta=q,d.t=Math.max(d.t,.8)),j=1;break}}j||(d.ta=d.a+2,Ce.y(d.x,d.z)<.05&&(d.ta=Math.atan2(Ce.y(d.x+1.5,d.z)-Ce.y(d.x-1.5,d.z),Ce.y(d.x,d.z+1.5)-Ce.y(d.x,d.z-1.5)),d.tv=Math.max(d.tv,1.15)))}let B=Math.abs(d.an.P.dy)>.1&&d.v<.5,O=B?0:d.tv;d.v+=(O-d.v)*Math.min(1,i*(O>d.v?2.4:3.6)),O>.1&&(d.a=Mm(d.a,d.ta,Math.min(1,i*(d.v>3.5?3:2)))),[d.x,d.z]=ym(d.x+Math.sin(d.a)*d.v*i,d.z+Math.cos(d.a)*d.v*i,.4),d.y=Math.max(Ce.y(d.x,d.z),-.46),d.g.position.set(d.x,d.y,d.z),d.g.rotation.order="YXZ",d.g.rotation.y=d.a,i>0&&(d.tr=(d.tr||0)+(Ks(d.a,L)/i-(d.tr||0))*Math.min(1,i*6),d.ac=(d.ac||0)+((d.v-H)/i-(d.ac||0))*Math.min(1,i*5)),d.g.rotation.z=hn.clamp(-d.tr*d.v*.02,-.22,.22);let G=Math.sin(d.a),V=Math.cos(d.a),W=Math.hypot(d.x-ct.position.x,d.z-ct.position.z);if(d.g.visible=W<110,d.g.visible){let j=0;P<12&&(j=hn.clamp(Ks(Math.atan2(_,I),d.a),-1,1)),d.lk=(d.lk||0)+(j-(d.lk||0))*Math.min(1,i*3),d.an.update(i,d.v<.12?0:d.v/d.s,(z,q)=>(Ce.y(d.x+(z*V+q*G)*d.s,d.z+(q*V-z*G)*d.s)-d.y)/d.s,d.lk,d.tr,W<26?(z,q,ce)=>{let me=d.x+z*V+q*G,Pe=d.z+q*V-z*G;wm(me,Pe)>.02?(lo(me,Pe,.4),Ln.solta(me,.02,Pe,4+ce|0,.5+ce*.15)):js.poe(me,Pe,d.a,Xn,1,.105)}:null),d.act==="bebe"&&W<30&&(d.rb=(d.rb||0)-i,d.rb<0&&d.an.P.nk>1&&(d.rb=.75,lo(d.x+G*.8,d.z+V*.8,.22))),W<40&&bm(d,d.g,d.v,d.a,i,.55),d.g.traverse(z=>{z.userData.base&&yf(z,W)})}}Ln.up(i),mf.up(e),js.u.uT.value=Xn}var io=new N,xf=new N,vf=!0;function gy(i){let e=ue.swim?1.25:1.42;io.lerp(xf.set(ue.x,ue.y+e,ue.z),vf?1:Math.min(1,i*12));let t=Math.sin(qe.pit),n=Math.cos(qe.pit),s=qe.dist,r=ct.position;for(let h=0;h<6&&(r.set(io.x-0+Math.sin(qe.yaw)*n*s,io.y+t*s,io.z+Math.cos(qe.yaw)*n*s),!(r.y>Math.max(Ce.y(r.x,r.z),0)+.28));h++)s*=.82;if(r.y=Math.max(r.y,Math.max(Ce.y(r.x,r.z),0)+.28),vf=!1,ct.lookAt(io),window.__d.camSet){let h=window.__d.camSet;ct.position.set(h[0],h[1],h[2]),ct.lookAt(h[3],h[4],h[5])}ct.updateMatrixWorld(),St.uSunV.value.copy(xs).transformDirection(ct.matrixWorldInverse),Jc.userData.u.uC.value.set(ue.x,0,ue.z),ts.material.uniforms.uC.value.copy(ct.position).addScaledVector(xf.set(-Math.sin(qe.yaw),0,-Math.cos(qe.yaw)),5);let a=st.shR*2/st.sh,l=new N(ue.x,ue.y,ue.z).addScaledVector(new N(-Math.sin(qe.yaw),0,-Math.cos(qe.yaw)),st.shR*.45),o=on.shadow.camera;on.target.position.copy(l),on.position.copy(l).addScaledVector(xs,70);let c=new Ge().lookAt(on.position,on.target.position,o.up),u=c.clone().invert(),f=l.clone().applyMatrix4(u);f.x=Math.round(f.x/a)*a,f.y=Math.round(f.y/a)*a,f.applyMatrix4(c),on.position.add(f.clone().sub(l)),on.target.position.copy(f),on.target.updateMatrixWorld(),ji.uShC.value.set(l.x,l.z,st.shR,0),ji.uLT.value=Xn,St.uCamD.value=qe.dist>9?0:s,St.uPl.value.set(ue.x,qe.dist>9?0:1,ue.z)}var Zt=new Vt,$i=new $e,so=new Fn,Em=new $e;function xy(){let i=ti.uniforms;Zt.copy(ct,!1),Zt.position.set(ct.position.x,-ct.position.y,ct.position.z);let e=new N;ct.getWorldDirection(e),e.y*=-1,Zt.up.set(0,-1,0).applyQuaternion(ct.quaternion);let t=new N(0,1,0).applyQuaternion(ct.quaternion);Zt.up.set(t.x,-t.y,t.z).multiplyScalar(1),Zt.lookAt(e.add(Zt.position)),Zt.updateMatrixWorld(),Zt.projectionMatrix.copy(ct.projectionMatrix),i.uPV.value.multiplyMatrices(Zt.projectionMatrix,Zt.matrixWorldInverse),so.setFromNormalAndCoplanarPoint(new N(0,1,0),new N(0,.02,0)).applyMatrix4(Zt.matrixWorldInverse),$i.set(so.normal.x,so.normal.y,so.normal.z,so.constant);let n=Zt.projectionMatrix.elements;Em.set((Math.sign($i.x)+n[8])/n[0],(Math.sign($i.y)+n[9])/n[5],-1,(1+n[10])/n[14]),$i.multiplyScalar(2/$i.dot(Em)),n[2]=$i.x,n[6]=$i.y,n[10]=$i.z+1-.002,n[14]=$i.w,Zt.projectionMatrixInverse.copy(Zt.projectionMatrix).invert();let s=[Qr,gs.m,...Wn.w,Wn.ring,Ln.m,ts,Jc,js.m],r=s.map(u=>u.visible);s.forEach(u=>{u.visible=!1});let a=wt.background,l=it.shadowMap.autoUpdate;wt.background=null,it.shadowMap.autoUpdate=!1;let o=new Ue;it.getClearColor(o);let c=it.getClearAlpha();it.setClearColor(0,0),it.setRenderTarget(Zs),it.clear(),it.render(wt,Zt),it.setRenderTarget(null),it.setClearColor(o,c),wt.background=a,it.shadowMap.autoUpdate=l,s.forEach((u,f)=>{u.visible=r[f]}),i.tR.value=Zs.texture}var Xn=_n.get("t")?+_n.get("t"):0,df=0,ro=0,Af=0,ao=0,pf=0,Tm=0;function Sf(i){let e=Math.min(.05,Math.max(.001,df?(i-df)/1e3:.016));df=i,Xn+=e,St.uT.value=Xn,Lm(e,Xn),gy(e);let t=ct.position;Math.abs(t.x-Js[0])+Math.abs(t.z-Js[1])+Math.abs(qe.yaw-Js[2])*8+Math.abs(qe.pit-Js[3])*6>.5&&(jc(),Js=[t.x,t.z,qe.yaw,qe.pit]),it.info.reset(),it.shadowMap.autoUpdate=!1;let s=Tm++%2===0,r=ti.uniforms,a=Zs&&Zc.perto;if(it.shadowMap.needsUpdate=!1,a&&(!s||r.uRefl.value<=0)&&xy(),r.uRefl.value=a?Math.min(1,r.uRefl.value+(Tm<4?1:.05)):0,it.shadowMap.needsUpdate=s,!st.pos){ct.layers.set(0),it.render(wt,ct);return}ct.layers.set(0),it.setRenderTarget(ei.A),it.autoClear=!0,it.render(wt,ct),ei.copy();let l=wt.background,o=ti.uniforms;o.tC.value=ei.A.texture,o.tD.value=ei.A.depthTexture,o.uNF.value.set(ct.near,ct.far),Ln.u.tD.value=ts.material.uniforms.tD.value=ei.A.depthTexture,wt.background=null,wt.matrixWorldAutoUpdate=!1,it.shadowMap.needsUpdate=!1,it.autoClear=!1,ct.layers.set(2),it.setRenderTarget(ei.B),it.render(wt,ct),ct.layers.set(0),wt.background=l,wt.matrixWorldAutoUpdate=!0,it.autoClear=!0,oo.copy(xs).multiplyScalar(900).add(ct.position).project(ct);let c=ct.getWorldDirection(xf).dot(xs),u=st.ray&&c>.1?hn.smoothstep(1.9-Math.max(Math.abs(oo.x),Math.abs(oo.y)),0,1.1)*1.15:0;Rm.set(oo.x*.5+.5,oo.y*.5+.5),ei.finish(Rm,u,it.toneMappingExposure),it.setRenderTarget(null)}var oo=new N,Rm=new Ne;function vy(){let i=[Li,...es.map(t=>t.g)];i.forEach(t=>{t.visible=!1});let e=[];for(let t of go){let n=t.sh||t.lod[0].filter(s=>s.castShadow);for(let s of n)e.push([s,s.count,s.visible]),t.list.forEach((r,a)=>s.setMatrixAt(a,r.m)),s.count=t.list.length,s.visible=!0,s.instanceMatrix.needsUpdate=!0}return()=>{i.forEach(t=>{t.visible=!0}),Js[0]=1e9}}var Kc=1,Xc=0,Qc=0,Yc=0,Bm=0;function fo(i){Bm||requestAnimationFrame(fo);let e=i-(fo.p??i-16);if(e<10)return;fo.p=i;let t=performance.now();if(Sf(i),Yc+=performance.now()-t,e>400||document.hidden){ro=ao=Yc=0;return}if(ro+=e,ao++,ro<700)return;let n=ro/ao,s=Yc/ao;if(Af=Math.round(1e3/n),ro=ao=Yc=0,an("fps").textContent=Af+" qps"+(Vn<.99?" \xB7 "+Math.round(Vn*100)+"%":""),!_n.get("fix"))if(n>20.5){if(Qc=0,++pf<2)return;pf=0,Xc&&i-Xc<9e3&&(Kc=Math.max(.5,Vn-.05)),Xc=0,Vn>(yn?.56:.71)&&s<n*.75?(Vn=Math.max(yn?.55:.7,Vn*hn.clamp(Math.sqrt(17.5/n),.8,.94)),$s.set("ilha3d_r"+yn,Vn.toFixed(2)),mo()):yn>0&&n>31&&Mf(yn-1)}else pf=0,n<17.6&&Vn<Kc-.01?++Qc>9&&(Qc=0,Vn=Math.min(Kc,Vn+.06),Xc=i,$s.set("ilha3d_r"+yn,Vn.toFixed(2)),mo()):Qc=0}window.__d={U:St,LU:ji,get resp(){return Ln},get peg(){return js},anel:lo,solids:Di,sim:(i,e=.04)=>{for(let t=0;t<i;t++)Xn+=e,Lm(e,Xn);vf=!0,Js[0]=1e9},sets:go,get chunks(){return Wn},C:qe,get P(){return ue},get W(){return es},R:it,ter:Ce,frame:Sf,scene:wt,cam:ct,setQ:Mf,place:jc,loop:i=>{Bm=1,fo(i)},get fps(){return Af},get gr(){return gs},get pos(){return ei},vis:Zc};})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
