(()=>{var Vd=0,Jh=1,Wd=2;var Qs=1,Xd=2,zr=3,Ri=0,fn=1,Ot=2,Ys=0,Hr=1,qs=2,Zh=3,za=4,Dl=5;var Ks=100,Qd=101,Yd=102,qd=103,Kd=104,Jd=200,Ha=201,Zd=202,jd=203,jh=204,kr=205,$d=206,ep=207,tp=208,np=209,ip=210,sp=211,rp=212,ap=213,op=214,ol=0,ll=1,cl=2,Mr=3,hl=4,ul=5,fl=6,dl=7,Ll=0,lp=1,cp=2,Ci=0,$h=1,eu=2,tu=3,ka=4,nu=5,iu=6,su=7,Oh="attached",hp="detached",ru=300,es=301,xs=302,vs=303,Ga=304,Hn=1e3,In=1001,Sr=1002,Rt=1003,Gr=1004;var Va=1005;var wt=1006,Bl=1007;var Vn=1008;var yn=1009,au=1010,ou=1011,Vr=1012,Nl=1013,Wn=1014,on=1015,Vt=1016,Fl=1017,Ul=1018,Js=1020,lu=35902,Wa=35899,cu=1021,Xa=1022,Ln=1023,_i=1026,Pi=1027,Zs=1028,Ol=1029,ys=1030,zl=1031;var Hl=1033,Qa=33776,Ya=33777,qa=33778,Ka=33779,kl=35840,Gl=35841,Vl=35842,Wl=35843,Xl=36196,Ql=37492,Yl=37496,ql=37488,Kl=37489,Ja=37490,Jl=37491,Zl=37808,jl=37809,$l=37810,ec=37811,tc=37812,nc=37813,ic=37814,sc=37815,rc=37816,ac=37817,oc=37818,lc=37819,cc=37820,hc=37821,uc=36492,fc=36494,dc=36495,pc=36283,mc=36284,Za=36285,gc=36286;var Ns=2300,Fs=2301,rl=2302,zh=2303,Hh=2400,kh=2401,Gh=2402,up=2500;var hu=0,ja=1,Wr=2,fp=3200;var $a=0,dp=1,ts="",Gt="srgb",un="srgb-linear",xa="linear",Et="srgb";var al=7680;var pp=519,mp=512,gp=513,xp=514,uu=515,vp=516,yp=517,fu=518,du=519,pu=35044,Xr=35048;var mu="300 es",qn=2e3,wr=2001;function o0(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var l0={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(l0.Float16Array=Float16Array);function c0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Er(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Ap(){let i=Er("canvas");return i.style.display="block",i}var ed={},br=null;function va(...i){let e="THREE."+i.shift();br?br("log",e,...i):console.log(e,...i)}function _p(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ge(...i){i=_p(i);let e="THREE."+i.shift();if(br)br("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Ye(...i){i=_p(i);let e="THREE."+i.shift();if(br)br("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Kn(...i){let e=i.join(" ");e in ed||(ed[e]=!0,Ge(...i))}function Mp(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Sp={[ol]:ol,[cl]:fl,[hl]:hl,[Mr]:ul,[ll]:ll,[fl]:cl,[dl]:dl,[ul]:Mr},Mi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},xn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],td=1234567,ma=Math.PI/180,Us=180/Math.PI;function Ii(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(xn[i&255]+xn[i>>8&255]+xn[i>>16&255]+xn[i>>24&255]+"-"+xn[e&255]+xn[e>>8&255]+"-"+xn[e>>16&15|64]+xn[e>>24&255]+"-"+xn[t&63|128]+xn[t>>8&255]+"-"+xn[t>>16&255]+xn[t>>24&255]+xn[n&255]+xn[n>>8&255]+xn[n>>16&255]+xn[n>>24&255]).toLowerCase()}function ut(i,e,t){return Math.max(e,Math.min(t,i))}function gu(i,e){return(i%e+e)%e}function h0(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function u0(i,e,t){return i!==e?(t-i)/(e-i):0}function ga(i,e,t){return(1-t)*i+t*e}function f0(i,e,t,n){return ga(i,e,1-Math.exp(-t*n))}function d0(i,e=1){return e-Math.abs(gu(i,e*2)-e)}function p0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function m0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function g0(i,e){return i+Math.floor(Math.random()*(e-i+1))}function x0(i,e){return i+Math.random()*(e-i)}function v0(i){return i*(.5-Math.random())}function y0(i){i!==void 0&&(td=i);let e=td+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function A0(i){return i*ma}function _0(i){return i*Us}function M0(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function S0(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function eo(i){return Math.pow(2,Math.floor(Math.log2(i)))}function w0(i,e,t,n,s){let r=Math.cos,a=Math.sin,l=r(t/2),o=a(t/2),c=r((e+n)/2),u=a((e+n)/2),h=r((e-n)/2),f=a((e-n)/2),p=r((n-e)/2),x=a((n-e)/2);switch(s){case"XYX":i.set(l*u,o*h,o*f,l*c);break;case"YZY":i.set(o*f,l*u,o*h,l*c);break;case"ZXZ":i.set(o*h,o*f,l*u,l*c);break;case"XZX":i.set(l*u,o*x,o*p,l*c);break;case"YXY":i.set(o*p,l*u,o*x,l*c);break;case"ZYZ":i.set(o*x,o*p,l*u,l*c);break;default:Ge("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function xc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function xu(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=xc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function vu(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=xc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Wt={DEG2RAD:ma,RAD2DEG:Us,generateUUID:Ii,clamp:ut,euclideanModulo:gu,mapLinear:h0,inverseLerp:u0,lerp:ga,damp:f0,pingpong:d0,smoothstep:p0,smootherstep:m0,randInt:g0,randFloat:x0,randFloatSpread:v0,seededRandom:y0,degToRad:A0,radToDeg:_0,isPowerOfTwo:M0,ceilPowerOfTwo:S0,floorPowerOfTwo:eo,setQuaternionFromProperEuler:w0,normalize:vu,denormalize:xu},Ue=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ut(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ut(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},mt=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,l){let o=n[s+0],c=n[s+1],u=n[s+2],h=n[s+3],f=r[a+0],p=r[a+1],x=r[a+2],v=r[a+3];if(h!==v||o!==f||c!==p||u!==x){let g=o*f+c*p+u*x+h*v;g<0&&(f=-f,p=-p,x=-x,v=-v,g=-g);let m=1-l;if(g<.9995){let _=Math.acos(g),b=Math.sin(_);m=Math.sin(m*_)/b,l=Math.sin(l*_)/b,o=o*m+f*l,c=c*m+p*l,u=u*m+x*l,h=h*m+v*l}else{o=o*m+f*l,c=c*m+p*l,u=u*m+x*l,h=h*m+v*l;let _=1/Math.sqrt(o*o+c*c+u*u+h*h);o*=_,c*=_,u*=_,h*=_}}e[t]=o,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,r,a){let l=n[s],o=n[s+1],c=n[s+2],u=n[s+3],h=r[a],f=r[a+1],p=r[a+2],x=r[a+3];return e[t]=l*x+u*h+o*p-c*f,e[t+1]=o*x+u*f+c*h-l*p,e[t+2]=c*x+u*p+l*f-o*h,e[t+3]=u*x-l*h-o*f-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,l=Math.cos,o=Math.sin,c=l(n/2),u=l(s/2),h=l(r/2),f=o(n/2),p=o(s/2),x=o(r/2);switch(a){case"XYZ":this._x=f*u*h+c*p*x,this._y=c*p*h-f*u*x,this._z=c*u*x+f*p*h,this._w=c*u*h-f*p*x;break;case"YXZ":this._x=f*u*h+c*p*x,this._y=c*p*h-f*u*x,this._z=c*u*x-f*p*h,this._w=c*u*h+f*p*x;break;case"ZXY":this._x=f*u*h-c*p*x,this._y=c*p*h+f*u*x,this._z=c*u*x+f*p*h,this._w=c*u*h-f*p*x;break;case"ZYX":this._x=f*u*h-c*p*x,this._y=c*p*h+f*u*x,this._z=c*u*x-f*p*h,this._w=c*u*h+f*p*x;break;case"YZX":this._x=f*u*h+c*p*x,this._y=c*p*h+f*u*x,this._z=c*u*x-f*p*h,this._w=c*u*h-f*p*x;break;case"XZY":this._x=f*u*h-c*p*x,this._y=c*p*h-f*u*x,this._z=c*u*x+f*p*h,this._w=c*u*h+f*p*x;break;default:Ge("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],l=t[5],o=t[9],c=t[2],u=t[6],h=t[10],f=n+l+h;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(u-o)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(n>l&&n>h){let p=2*Math.sqrt(1+n-l-h);this._w=(u-o)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(l>h){let p=2*Math.sqrt(1+l-n-h);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(o+u)/p}else{let p=2*Math.sqrt(1+h-n-l);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(o+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ut(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,l=t._x,o=t._y,c=t._z,u=t._w;return this._x=n*u+a*l+s*c-r*o,this._y=s*u+a*o+r*l-n*c,this._z=r*u+a*c+n*o-s*l,this._w=a*u-n*l-s*o-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,l=this.dot(e);l<0&&(n=-n,s=-s,r=-r,a=-a,l=-l);let o=1-t;if(l<.9995){let c=Math.acos(l),u=Math.sin(c);o=Math.sin(o*c)/u,t=Math.sin(t*c)/u,this._x=this._x*o+n*t,this._y=this._y*o+s*t,this._z=this._z*o+r*t,this._w=this._w*o+a*t,this._onChangeCallback()}else this._x=this._x*o+n*t,this._y=this._y*o+s*t,this._z=this._z*o+r*t,this._w=this._w*o+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(nd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(nd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,l=e.z,o=e.w,c=2*(a*s-l*n),u=2*(l*t-r*s),h=2*(r*n-a*t);return this.x=t+o*c+a*h-l*u,this.y=n+o*u+l*c-r*h,this.z=s+o*h+r*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this.z=ut(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this.z=ut(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ut(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,l=t.y,o=t.z;return this.x=s*o-r*l,this.y=r*a-n*o,this.z=n*l-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return fh.copy(this).projectOnVector(e),this.sub(fh)}reflect(e){return this.sub(fh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ut(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},fh=new F,nd=new mt,je=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,a,l,o,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,l,o,c)}set(e,t,n,s,r,a,l,o,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=l,u[3]=t,u[4]=r,u[5]=o,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],l=n[3],o=n[6],c=n[1],u=n[4],h=n[7],f=n[2],p=n[5],x=n[8],v=s[0],g=s[3],m=s[6],_=s[1],b=s[4],M=s[7],E=s[2],w=s[5],d=s[8];return r[0]=a*v+l*_+o*E,r[3]=a*g+l*b+o*w,r[6]=a*m+l*M+o*d,r[1]=c*v+u*_+h*E,r[4]=c*g+u*b+h*w,r[7]=c*m+u*M+h*d,r[2]=f*v+p*_+x*E,r[5]=f*g+p*b+x*w,r[8]=f*m+p*M+x*d,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],l=e[5],o=e[6],c=e[7],u=e[8];return t*a*u-t*l*c-n*r*u+n*l*o+s*r*c-s*a*o}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],l=e[5],o=e[6],c=e[7],u=e[8],h=u*a-l*c,f=l*o-u*r,p=c*r-a*o,x=t*h+n*f+s*p;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/x;return e[0]=h*v,e[1]=(s*c-u*n)*v,e[2]=(l*n-s*a)*v,e[3]=f*v,e[4]=(u*t-s*o)*v,e[5]=(s*r-l*t)*v,e[6]=p*v,e[7]=(n*o-c*t)*v,e[8]=(a*t-n*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,l){let o=Math.cos(r),c=Math.sin(r);return this.set(n*o,n*c,-n*(o*a+c*l)+a+e,-s*c,s*o,-s*(-c*a+o*l)+l+t,0,0,1),this}scale(e,t){return Kn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(dh.makeScale(e,t)),this}rotate(e){return Kn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(dh.makeRotation(-e)),this}translate(e,t){return Kn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(dh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},dh=new je,id=new je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),sd=new je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function E0(){let i={enabled:!0,workingColorSpace:un,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Et&&(s.r=Xi(s.r),s.g=Xi(s.g),s.b=Xi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Et&&(s.r=_r(s.r),s.g=_r(s.g),s.b=_r(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ts?xa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[un]:{primaries:e,whitePoint:n,transfer:xa,toXYZ:id,fromXYZ:sd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Gt},outputColorSpaceConfig:{drawingBufferColorSpace:Gt}},[Gt]:{primaries:e,whitePoint:n,transfer:Et,toXYZ:id,fromXYZ:sd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Gt}}}),i}var ht=E0();function Xi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function _r(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var or,pl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{or===void 0&&(or=Er("canvas")),or.width=e.width,or.height=e.height;let s=or.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=or}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Er("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Xi(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Xi(t[n]/255)*255):t[n]=Xi(t[n]);return{data:t,width:e.width,height:e.height}}else return Ge("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},b0=0,Tr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:b0++}),this.uuid=Ii(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,l=s.length;a<l;a++)s[a].isDataTexture?r.push(ph(s[a].image)):r.push(ph(s[a]))}else r=ph(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function ph(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?pl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ge("Texture: Unable to serialize Texture."),{})}var T0=0,mh=new F,sn=class i extends Mi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=In,s=In,r=wt,a=Vn,l=Ln,o=yn,c=i.DEFAULT_ANISOTROPY,u=ts){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:T0++}),this.uuid=Ii(),this.name="",this.source=new Tr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=l,this.internalFormat=null,this.type=o,this.offset=new Ue(0,0),this.repeat=new Ue(1,1),this.center=new Ue(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new je,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(mh).x}get height(){return this.source.getSize(mh).y}get depth(){return this.source.getSize(mh).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ge(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ge(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ru)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Hn:e.x=e.x-Math.floor(e.x);break;case In:e.x=e.x<0?0:1;break;case Sr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Hn:e.y=e.y-Math.floor(e.y);break;case In:e.y=e.y<0?0:1;break;case Sr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};sn.DEFAULT_IMAGE=null;sn.DEFAULT_MAPPING=ru;sn.DEFAULT_ANISOTROPY=1;var nt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=ut(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,o=e.elements,c=o[0],u=o[4],h=o[8],f=o[1],p=o[5],x=o[9],v=o[2],g=o[6],m=o[10];if(Math.abs(u-f)<.01&&Math.abs(h-v)<.01&&Math.abs(x-g)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+v)<.1&&Math.abs(x+g)<.1&&Math.abs(c+p+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(c+1)/2,M=(p+1)/2,E=(m+1)/2,w=(u+f)/4,d=(h+v)/4,y=(x+g)/4;return b>M&&b>E?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=w/n,r=d/n):M>E?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=w/s,r=y/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=d/r,s=y/r),this.set(n,s,r,t),this}let _=Math.sqrt((g-x)*(g-x)+(h-v)*(h-v)+(f-u)*(f-u));return Math.abs(_)<.001&&(_=1),this.x=(g-x)/_,this.y=(h-v)/_,this.z=(f-u)/_,this.w=Math.acos((c+p+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this.z=ut(this.z,e.z,t.z),this.w=ut(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this.z=ut(this.z,e,t),this.w=ut(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ut(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ml=class extends Mi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:wt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new nt(0,0,e,t),this.scissorTest=!1,this.viewport=new nt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new sn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:wt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let l=this.textures[r],o=l.images?l.images[0]:l.image;o.width=e,o.height=t,o.depth=n,l.isData3DTexture!==!0&&(l.isArrayTexture=o.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Tr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},qt=class extends ml{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ya=class extends sn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Rt,this.minFilter=Rt,this.wrapR=In,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var gl=class extends sn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Rt,this.minFilter=Rt,this.wrapR=In,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var We=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,a,l,o,c,u,h,f,p,x,v,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,l,o,c,u,h,f,p,x,v,g)}set(e,t,n,s,r,a,l,o,c,u,h,f,p,x,v,g){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=l,m[13]=o,m[2]=c,m[6]=u,m[10]=h,m[14]=f,m[3]=p,m[7]=x,m[11]=v,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/lr.setFromMatrixColumn(e,0).length(),r=1/lr.setFromMatrixColumn(e,1).length(),a=1/lr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),l=Math.sin(n),o=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let f=a*u,p=a*h,x=l*u,v=l*h;t[0]=o*u,t[4]=-o*h,t[8]=c,t[1]=p+x*c,t[5]=f-v*c,t[9]=-l*o,t[2]=v-f*c,t[6]=x+p*c,t[10]=a*o}else if(e.order==="YXZ"){let f=o*u,p=o*h,x=c*u,v=c*h;t[0]=f+v*l,t[4]=x*l-p,t[8]=a*c,t[1]=a*h,t[5]=a*u,t[9]=-l,t[2]=p*l-x,t[6]=v+f*l,t[10]=a*o}else if(e.order==="ZXY"){let f=o*u,p=o*h,x=c*u,v=c*h;t[0]=f-v*l,t[4]=-a*h,t[8]=x+p*l,t[1]=p+x*l,t[5]=a*u,t[9]=v-f*l,t[2]=-a*c,t[6]=l,t[10]=a*o}else if(e.order==="ZYX"){let f=a*u,p=a*h,x=l*u,v=l*h;t[0]=o*u,t[4]=x*c-p,t[8]=f*c+v,t[1]=o*h,t[5]=v*c+f,t[9]=p*c-x,t[2]=-c,t[6]=l*o,t[10]=a*o}else if(e.order==="YZX"){let f=a*o,p=a*c,x=l*o,v=l*c;t[0]=o*u,t[4]=v-f*h,t[8]=x*h+p,t[1]=h,t[5]=a*u,t[9]=-l*u,t[2]=-c*u,t[6]=p*h+x,t[10]=f-v*h}else if(e.order==="XZY"){let f=a*o,p=a*c,x=l*o,v=l*c;t[0]=o*u,t[4]=-h,t[8]=c*u,t[1]=f*h+v,t[5]=a*u,t[9]=p*h-x,t[2]=x*h-p,t[6]=l*u,t[10]=v*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(R0,e,C0)}lookAt(e,t,n){let s=this.elements;return Fn.subVectors(e,t),Fn.lengthSq()===0&&(Fn.z=1),Fn.normalize(),hs.crossVectors(n,Fn),hs.lengthSq()===0&&(Math.abs(n.z)===1?Fn.x+=1e-4:Fn.z+=1e-4,Fn.normalize(),hs.crossVectors(n,Fn)),hs.normalize(),Co.crossVectors(Fn,hs),s[0]=hs.x,s[4]=Co.x,s[8]=Fn.x,s[1]=hs.y,s[5]=Co.y,s[9]=Fn.y,s[2]=hs.z,s[6]=Co.z,s[10]=Fn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],l=n[4],o=n[8],c=n[12],u=n[1],h=n[5],f=n[9],p=n[13],x=n[2],v=n[6],g=n[10],m=n[14],_=n[3],b=n[7],M=n[11],E=n[15],w=s[0],d=s[4],y=s[8],I=s[12],P=s[1],L=s[5],z=s[9],B=s[13],O=s[2],G=s[6],W=s[10],V=s[14],j=s[3],k=s[7],K=s[11],oe=s[15];return r[0]=a*w+l*P+o*O+c*j,r[4]=a*d+l*L+o*G+c*k,r[8]=a*y+l*z+o*W+c*K,r[12]=a*I+l*B+o*V+c*oe,r[1]=u*w+h*P+f*O+p*j,r[5]=u*d+h*L+f*G+p*k,r[9]=u*y+h*z+f*W+p*K,r[13]=u*I+h*B+f*V+p*oe,r[2]=x*w+v*P+g*O+m*j,r[6]=x*d+v*L+g*G+m*k,r[10]=x*y+v*z+g*W+m*K,r[14]=x*I+v*B+g*V+m*oe,r[3]=_*w+b*P+M*O+E*j,r[7]=_*d+b*L+M*G+E*k,r[11]=_*y+b*z+M*W+E*K,r[15]=_*I+b*B+M*V+E*oe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],l=e[5],o=e[9],c=e[13],u=e[2],h=e[6],f=e[10],p=e[14],x=e[3],v=e[7],g=e[11],m=e[15],_=o*p-c*f,b=l*p-c*h,M=l*f-o*h,E=a*p-c*u,w=a*f-o*u,d=a*h-l*u;return t*(v*_-g*b+m*M)-n*(x*_-g*E+m*w)+s*(x*b-v*E+m*d)-r*(x*M-v*w+g*d)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],l=e[9],o=e[2],c=e[6],u=e[10];return t*(a*u-l*c)-n*(r*u-l*o)+s*(r*c-a*o)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],l=e[5],o=e[6],c=e[7],u=e[8],h=e[9],f=e[10],p=e[11],x=e[12],v=e[13],g=e[14],m=e[15],_=t*l-n*a,b=t*o-s*a,M=t*c-r*a,E=n*o-s*l,w=n*c-r*l,d=s*c-r*o,y=u*v-h*x,I=u*g-f*x,P=u*m-p*x,L=h*g-f*v,z=h*m-p*v,B=f*m-p*g,O=_*B-b*z+M*L+E*P-w*I+d*y;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let G=1/O;return e[0]=(l*B-o*z+c*L)*G,e[1]=(s*z-n*B-r*L)*G,e[2]=(v*d-g*w+m*E)*G,e[3]=(f*w-h*d-p*E)*G,e[4]=(o*P-a*B-c*I)*G,e[5]=(t*B-s*P+r*I)*G,e[6]=(g*M-x*d-m*b)*G,e[7]=(u*d-f*M+p*b)*G,e[8]=(a*z-l*P+c*y)*G,e[9]=(n*P-t*z-r*y)*G,e[10]=(x*w-v*M+m*_)*G,e[11]=(h*M-u*w-p*_)*G,e[12]=(l*I-a*L-o*y)*G,e[13]=(t*L-n*I+s*y)*G,e[14]=(v*b-x*E-g*_)*G,e[15]=(u*E-h*b+f*_)*G,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,l=e.y,o=e.z,c=r*a,u=r*l;return this.set(c*a+n,c*l-s*o,c*o+s*l,0,c*l+s*o,u*l+n,u*o-s*a,0,c*o-s*l,u*o+s*a,r*o*o+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,l=t._z,o=t._w,c=r+r,u=a+a,h=l+l,f=r*c,p=r*u,x=r*h,v=a*u,g=a*h,m=l*h,_=o*c,b=o*u,M=o*h,E=n.x,w=n.y,d=n.z;return s[0]=(1-(v+m))*E,s[1]=(p+M)*E,s[2]=(x-b)*E,s[3]=0,s[4]=(p-M)*w,s[5]=(1-(f+m))*w,s[6]=(g+_)*w,s[7]=0,s[8]=(x+b)*d,s[9]=(g-_)*d,s[10]=(1-(f+v))*d,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=lr.set(s[0],s[1],s[2]).length(),l=lr.set(s[4],s[5],s[6]).length(),o=lr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),ri.copy(this);let c=1/a,u=1/l,h=1/o;return ri.elements[0]*=c,ri.elements[1]*=c,ri.elements[2]*=c,ri.elements[4]*=u,ri.elements[5]*=u,ri.elements[6]*=u,ri.elements[8]*=h,ri.elements[9]*=h,ri.elements[10]*=h,t.setFromRotationMatrix(ri),n.x=a,n.y=l,n.z=o,this}makePerspective(e,t,n,s,r,a,l=qn,o=!1){let c=this.elements,u=2*r/(t-e),h=2*r/(n-s),f=(t+e)/(t-e),p=(n+s)/(n-s),x,v;if(o)x=r/(a-r),v=a*r/(a-r);else if(l===qn)x=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(l===wr)x=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,l=qn,o=!1){let c=this.elements,u=2/(t-e),h=2/(n-s),f=-(t+e)/(t-e),p=-(n+s)/(n-s),x,v;if(o)x=1/(a-r),v=a/(a-r);else if(l===qn)x=-2/(a-r),v=-(a+r)/(a-r);else if(l===wr)x=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=h,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=x,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},lr=new F,ri=new We,R0=new F(0,0,0),C0=new F(1,1,1),hs=new F,Co=new F,Fn=new F,rd=new We,ad=new mt,Si=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],l=s[8],o=s[1],c=s[5],u=s[9],h=s[2],f=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(ut(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ut(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(l,p),this._z=Math.atan2(o,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(ut(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(o,r));break;case"ZYX":this._y=Math.asin(-ut(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(o,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ut(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(l,p));break;case"XZY":this._z=Math.asin(-ut(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:Ge("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return rd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(rd,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ad.setFromEuler(this),this.setFromQuaternion(ad,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Si.DEFAULT_ORDER="XYZ";var Aa=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},P0=0,od=new F,cr=new mt,Oi=new We,Po=new F,ra=new F,I0=new F,D0=new mt,ld=new F(1,0,0),cd=new F(0,1,0),hd=new F(0,0,1),ud={type:"added"},L0={type:"removed"},hr={type:"childadded",child:null},gh={type:"childremoved",child:null},xh=!0,vh=!0,Ut=class i extends Mi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:P0++}),this.uuid=Ii(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new F,t=new Si,n=new mt,s=new F(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new We},normalMatrix:{value:new je}}),this.matrix=new We,this.matrixWorld=new We,this.matrixAutoUpdate=xh,this.matrixWorldAutoUpdate=vh,this.matrixWorldNeedsUpdate=!1,this.layers=new Aa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return cr.setFromAxisAngle(e,t),this.quaternion.multiply(cr),this}rotateOnWorldAxis(e,t){return cr.setFromAxisAngle(e,t),this.quaternion.premultiply(cr),this}rotateX(e){return this.rotateOnAxis(ld,e)}rotateY(e){return this.rotateOnAxis(cd,e)}rotateZ(e){return this.rotateOnAxis(hd,e)}translateOnAxis(e,t){return od.copy(e).applyQuaternion(this.quaternion),this.position.add(od.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ld,e)}translateY(e){return this.translateOnAxis(cd,e)}translateZ(e){return this.translateOnAxis(hd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Oi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Po.copy(e):Po.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ra.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Oi.lookAt(ra,Po,this.up):Oi.lookAt(Po,ra,this.up),this.quaternion.setFromRotationMatrix(Oi),s&&(Oi.extractRotation(s.matrixWorld),cr.setFromRotationMatrix(Oi),this.quaternion.premultiply(cr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ye("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ud),hr.child=e,this.dispatchEvent(hr),hr.child=null):Ye("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(L0),gh.child=e,this.dispatchEvent(gh),gh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Oi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Oi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Oi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ud),hr.child=e,this.dispatchEvent(hr),hr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ra,e,I0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ra,D0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,l=r.length;a<l;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(l=>({...l})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(l,o){return l[o.uuid]===void 0&&(l[o.uuid]=o.toJSON(e)),o.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let o=l.shapes;if(Array.isArray(o))for(let c=0,u=o.length;c<u;c++){let h=o[c];r(e.shapes,h)}else r(e.shapes,o)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let o=0,c=this.material.length;o<c;o++)l.push(r(e.materials,this.material[o]));s.material=l}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){let o=this.animations[l];s.animations.push(r(e.animations,o))}}if(t){let l=a(e.geometries),o=a(e.materials),c=a(e.textures),u=a(e.images),h=a(e.shapes),f=a(e.skeletons),p=a(e.animations),x=a(e.nodes);l.length>0&&(n.geometries=l),o.length>0&&(n.materials=o),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),x.length>0&&(n.nodes=x)}return n.object=s,n;function a(l){let o=[];for(let c in l){let u=l[c];delete u.metadata,o.push(u)}return o}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Kn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),xh}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Kn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),xh=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Kn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),vh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Kn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),vh=e}};Ut.DEFAULT_UP=new F(0,1,0);var zn=class extends Ut{constructor(){super(),this.isGroup=!0,this.type="Group"}},B0={type:"move"},Rr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new zn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new zn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new zn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,l=this._targetRay,o=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let v of e.hand.values()){let g=t.getJointPose(v,n),m=this._getHandJoint(c,v);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),p=.02,x=.005;c.inputState.pinching&&f>p+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=p-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else o!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,o.eventsEnabled&&o.dispatchEvent({type:"gripUpdated",data:e,target:this})));l!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(B0)))}return l!==null&&(l.visible=s!==null),o!==null&&(o.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new zn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},wp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ai={h:0,s:0,l:0},Ps={h:0,s:0,l:0};function yh(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var ze=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Gt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ht.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=ht.workingColorSpace){return this.r=e,this.g=t,this.b=n,ht.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=ht.workingColorSpace){if(e=gu(e,1),t=ut(t,0,1),n=ut(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=yh(a,r,e+1/3),this.g=yh(a,r,e),this.b=yh(a,r,e-1/3)}return ht.colorSpaceToWorking(this,s),this}setStyle(e,t=Gt){function n(r){r!==void 0&&parseFloat(r)<1&&Ge("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],l=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ge("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ge("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Gt){let n=wp[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ge("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Xi(e.r),this.g=Xi(e.g),this.b=Xi(e.b),this}copyLinearToSRGB(e){return this.r=_r(e.r),this.g=_r(e.g),this.b=_r(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Gt){return ht.workingToColorSpace(vn.copy(this),e),Math.round(ut(vn.r*255,0,255))*65536+Math.round(ut(vn.g*255,0,255))*256+Math.round(ut(vn.b*255,0,255))}getHexString(e=Gt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ht.workingColorSpace){ht.workingToColorSpace(vn.copy(this),t);let n=vn.r,s=vn.g,r=vn.b,a=Math.max(n,s,r),l=Math.min(n,s,r),o,c,u=(l+a)/2;if(l===a)o=0,c=0;else{let h=a-l;switch(c=u<=.5?h/(a+l):h/(2-a-l),a){case n:o=(s-r)/h+(s<r?6:0);break;case s:o=(r-n)/h+2;break;case r:o=(n-s)/h+4;break}o/=6}return e.h=o,e.s=c,e.l=u,e}getRGB(e,t=ht.workingColorSpace){return ht.workingToColorSpace(vn.copy(this),t),e.r=vn.r,e.g=vn.g,e.b=vn.b,e}getStyle(e=Gt){ht.workingToColorSpace(vn.copy(this),e);let t=vn.r,n=vn.g,s=vn.b;return e!==Gt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(ai),this.setHSL(ai.h+e,ai.s+t,ai.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ai),e.getHSL(Ps),ai.s===0&&(ai.h=Ps.h),Ps.s===0&&(Ps.h=ai.h);let n=ga(ai.h,Ps.h,t),s=ga(ai.s,Ps.s,t),r=ga(ai.l,Ps.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},vn=new ze;ze.NAMES=wp;var _a=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new ze(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Os=class extends Ut{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Si,this.environmentIntensity=1,this.environmentRotation=new Si,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},oi=new F,zi=new F,Ah=new F,Hi=new F,ur=new F,fr=new F,fd=new F,_h=new F,Mh=new F,Sh=new F,wh=new nt,Eh=new nt,bh=new nt,Ma=class i{constructor(e=new F,t=new F,n=new F){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),oi.subVectors(e,t),s.cross(oi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){oi.subVectors(s,t),zi.subVectors(n,t),Ah.subVectors(e,t);let a=oi.dot(oi),l=oi.dot(zi),o=oi.dot(Ah),c=zi.dot(zi),u=zi.dot(Ah),h=a*c-l*l;if(h===0)return r.set(0,0,0),null;let f=1/h,p=(c*o-l*u)*f,x=(a*u-l*o)*f;return r.set(1-p-x,x,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Hi)===null?!1:Hi.x>=0&&Hi.y>=0&&Hi.x+Hi.y<=1}static getInterpolation(e,t,n,s,r,a,l,o){return this.getBarycoord(e,t,n,s,Hi)===null?(o.x=0,o.y=0,"z"in o&&(o.z=0),"w"in o&&(o.w=0),null):(o.setScalar(0),o.addScaledVector(r,Hi.x),o.addScaledVector(a,Hi.y),o.addScaledVector(l,Hi.z),o)}static getInterpolatedAttribute(e,t,n,s,r,a){return wh.setScalar(0),Eh.setScalar(0),bh.setScalar(0),wh.fromBufferAttribute(e,t),Eh.fromBufferAttribute(e,n),bh.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(wh,r.x),a.addScaledVector(Eh,r.y),a.addScaledVector(bh,r.z),a}static isFrontFacing(e,t,n,s){return oi.subVectors(n,t),zi.subVectors(e,t),oi.cross(zi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return oi.subVectors(this.c,this.b),zi.subVectors(this.a,this.b),oi.cross(zi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,l;ur.subVectors(s,n),fr.subVectors(r,n),_h.subVectors(e,n);let o=ur.dot(_h),c=fr.dot(_h);if(o<=0&&c<=0)return t.copy(n);Mh.subVectors(e,s);let u=ur.dot(Mh),h=fr.dot(Mh);if(u>=0&&h<=u)return t.copy(s);let f=o*h-u*c;if(f<=0&&o>=0&&u<=0&&o-u>0)return a=o/(o-u),t.copy(n).addScaledVector(ur,a);Sh.subVectors(e,r);let p=ur.dot(Sh),x=fr.dot(Sh);if(x>=0&&p<=x)return t.copy(r);let v=p*c-o*x;if(v<=0&&c>=0&&x<=0)return l=c/(c-x),t.copy(n).addScaledVector(fr,l);let g=u*x-p*h;if(g<=0&&h-u>=0&&p-x>=0)return fd.subVectors(r,s),l=(h-u)/(h-u+(p-x)),t.copy(s).addScaledVector(fd,l);let m=1/(g+v+f);return a=v*m,l=f*m,t.copy(n).addScaledVector(ur,a).addScaledVector(fr,l)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},En=class{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(li.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(li.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=li.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,l=r.count;a<l;a++)e.isMesh===!0?e.getVertexPosition(a,li):li.fromBufferAttribute(r,a),li.applyMatrix4(e.matrixWorld),this.expandByPoint(li);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Io.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Io.copy(n.boundingBox)),Io.applyMatrix4(e.matrixWorld),this.union(Io)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,li),li.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(aa),Do.subVectors(this.max,aa),dr.subVectors(e.a,aa),pr.subVectors(e.b,aa),mr.subVectors(e.c,aa),!Th(N0,dr,pr,mr,Do)))return!1;us.subVectors(pr,dr),fs.subVectors(mr,pr),Is.subVectors(dr,mr);let t=[0,-us.z,us.y,0,-fs.z,fs.y,0,-Is.z,Is.y,us.z,0,-us.x,fs.z,0,-fs.x,Is.z,0,-Is.x,-us.y,us.x,0,-fs.y,fs.x,0,-Is.y,Is.x,0];return Th(t,dr,pr,mr,Do)?(Lo.crossVectors(us,fs),t=[Lo.x,Lo.y,Lo.z],Th(t,dr,pr,mr,Do)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,li).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(li).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ki[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ki[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ki[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ki[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ki[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ki[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ki[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ki[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ki),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ki=[new F,new F,new F,new F,new F,new F,new F,new F],li=new F,Io=new En,dr=new F,pr=new F,mr=new F,us=new F,fs=new F,Is=new F,aa=new F,Do=new F,Lo=new F,Ds=new F,N0=[1,0,0,0,1,0,0,0,1];function Th(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ds.fromArray(i,r);let l=s.x*Math.abs(Ds.x)+s.y*Math.abs(Ds.y)+s.z*Math.abs(Ds.z),o=e.dot(Ds),c=t.dot(Ds),u=n.dot(Ds);if(Math.max(-Math.max(o,c,u),Math.min(o,c,u))>l)return!1}return!0}var Qt=new F,Bo=new Ue,F0=0,Mt=class extends Mi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:F0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=pu,this.updateRanges=[],this.gpuType=on,this.version=0,this._normalizationScale=e!==void 0?xc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Bo.fromBufferAttribute(this,t),Bo.applyMatrix3(e),this.setXY(t,Bo.x,Bo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.applyMatrix3(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.applyMatrix4(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.applyNormalMatrix(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.transformDirection(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):xu(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):vu(e,this.array)}};var Cr=class extends Mt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Pr=class extends Mt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var xt=class extends Mt{constructor(e,t,n){super(new Float32Array(e),t,n)}},U0=new En,oa=new F,Rh=new F,rn=class{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):U0.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;oa.subVectors(e,this.center);let t=oa.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(oa,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Rh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(oa.copy(e.center).add(Rh)),this.expandByPoint(oa.copy(e.center).sub(Rh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},O0=0,Yn=new We,Ch=new Ut,gr=new F,Un=new En,la=new En,vi=new F,No=new F,Fo=new F,St=class i extends Mi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:O0++}),this.uuid=Ii(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(o0(e)?Pr:Cr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new je().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Yn.makeRotationFromQuaternion(e),this.applyMatrix4(Yn),this}rotateX(e){return Yn.makeRotationX(e),this.applyMatrix4(Yn),this}rotateY(e){return Yn.makeRotationY(e),this.applyMatrix4(Yn),this}rotateZ(e){return Yn.makeRotationZ(e),this.applyMatrix4(Yn),this}translate(e,t,n){return Yn.makeTranslation(e,t,n),this.applyMatrix4(Yn),this}scale(e,t,n){return Yn.makeScale(e,t,n),this.applyMatrix4(Yn),this}lookAt(e){return Ch.lookAt(e),Ch.updateMatrix(),this.applyMatrix4(Ch.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(gr).negate(),this.translate(gr.x,gr.y,gr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new xt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ge("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new En);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ye("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Un.setFromBufferAttribute(r),this.morphTargetsRelative?(No.addVectors(this.boundingBox.min,Un.min),Fo.addVectors(this.boundingBox.max,Un.max),this.boundingBox.expandByPoint(No),this.boundingBox.expandByPoint(Fo)):(this.boundingBox.expandByPoint(Un.min),this.boundingBox.expandByPoint(Un.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ye('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new rn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ye("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(e){let n=this.boundingSphere.center;if(Un.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let l=t[r];la.setFromBufferAttribute(l),this.morphTargetsRelative?(No.addVectors(Un.min,la.min),Fo.addVectors(Un.max,la.max),Un.expandByPoint(No),Un.expandByPoint(Fo)):(Un.expandByPoint(la.min),Un.expandByPoint(la.max))}Un.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)vi.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(vi));if(t)for(let r=0,a=t.length;r<a;r++){let l=t[r],o=this.morphTargetsRelative;for(let c=0,u=l.count;c<u;c++)vi.fromBufferAttribute(l,c),o&&(gr.fromBufferAttribute(e,c),vi.add(gr)),s=Math.max(s,n.distanceToSquared(vi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ye('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ye("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Mt(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let l=[],o=[],c=new Uint8Array(n.count);for(let I=0;I<n.count;I++)l[I]=new F,o[I]=new F;let u=new F,h=new F,f=new F,p=new Ue,x=new Ue,v=new Ue,g=new F,m=new F;function _(I,P,L){c[I]=c[P]=c[L]=1,u.fromBufferAttribute(n,I),h.fromBufferAttribute(n,P),f.fromBufferAttribute(n,L),p.fromBufferAttribute(r,I),x.fromBufferAttribute(r,P),v.fromBufferAttribute(r,L),h.sub(u),f.sub(u),x.sub(p),v.sub(p);let z=1/(x.x*v.y-v.x*x.y);isFinite(z)&&(g.copy(h).multiplyScalar(v.y).addScaledVector(f,-x.y).multiplyScalar(z),m.copy(f).multiplyScalar(x.x).addScaledVector(h,-v.x).multiplyScalar(z),l[I].add(g),l[P].add(g),l[L].add(g),o[I].add(m),o[P].add(m),o[L].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let I=0,P=b.length;I<P;++I){let L=b[I],z=L.start,B=L.count;for(let O=z,G=Math.min(e.count,z+B);O<G;O+=3)_(e.getX(O+0),e.getX(O+1),e.getX(O+2))}let M=new F,E=new F,w=new F,d=new F;function y(I){w.fromBufferAttribute(s,I),d.copy(w);let P=l[I];M.copy(P),M.sub(w.multiplyScalar(w.dot(P))).normalize(),M.lengthSq()===0&&(Math.abs(d.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(d,M).normalize()),E.crossVectors(d,P);let z=E.dot(o[I])<0?-1:1;a.setXYZW(I,M.x,M.y,M.z,z)}for(let I=0,P=n.count;I<P;++I)c[I]&&y(I);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Mt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);let s=new F,r=new F,a=new F,l=new F,o=new F,c=new F,u=new F,h=new F;if(e)for(let f=0,p=e.count;f<p;f+=3){let x=e.getX(f+0),v=e.getX(f+1),g=e.getX(f+2);s.fromBufferAttribute(t,x),r.fromBufferAttribute(t,v),a.fromBufferAttribute(t,g),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),l.fromBufferAttribute(n,x),o.fromBufferAttribute(n,v),c.fromBufferAttribute(n,g),l.add(u),o.add(u),c.add(u),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(v,o.x,o.y,o.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,p=t.count;f<p;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)vi.fromBufferAttribute(e,t),vi.normalize(),e.setXYZ(t,vi.x,vi.y,vi.z)}toNonIndexed(){function e(l,o){let c=l.array,u=l.itemSize,h=l.normalized,f=new c.constructor(o.length*u),p=0,x=0;for(let v=0,g=o.length;v<g;v++){l.isInterleavedBufferAttribute?p=o[v]*l.data.stride+l.offset:p=o[v]*u;for(let m=0;m<u;m++)f[x++]=c[p++]}return new Mt(f,u,h)}if(this.index===null)return Ge("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let l in s){let o=s[l],c=e(o,n);t.setAttribute(l,c)}let r=this.morphAttributes;for(let l in r){let o=[],c=r[l];for(let u=0,h=c.length;u<h;u++){let f=c[u],p=e(f,n);o.push(p)}t.morphAttributes[l]=o}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let l=0,o=a.length;l<o;l++){let c=a[l];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let o=this.parameters;for(let c in o)o[c]!==void 0&&(e[c]=o[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let o in n){let c=n[o];e.data.attributes[o]=c.toJSON(e.data)}let s={},r=!1;for(let o in this.morphAttributes){let c=this.morphAttributes[o],u=[];for(let h=0,f=c.length;h<f;h++){let p=c[h];u.push(p.toJSON(e.data))}u.length>0&&(s[o]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let l=this.boundingSphere;return l!==null&&(e.data.boundingSphere=l.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],h=r[c];for(let f=0,p=h.length;f<p;f++)u.push(h[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,u=a.length;c<u;c++){let h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}let l=e.boundingBox;l!==null&&(this.boundingBox=l.clone());let o=e.boundingSphere;return o!==null&&(this.boundingSphere=o.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ir=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=pu,this.updateRanges=[],this.version=0,this.uuid=Ii()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=dd(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=dd(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function dd(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Ii()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var wn=new F,Dr=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?xc(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)wn.fromBufferAttribute(this,t),wn.applyMatrix4(e),this.setXYZ(t,wn.x,wn.y,wn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)wn.fromBufferAttribute(this,t),wn.applyNormalMatrix(e),this.setXYZ(t,wn.x,wn.y,wn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)wn.fromBufferAttribute(this,t),wn.transformDirection(e),this.setXYZ(t,wn.x,wn.y,wn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){va("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Mt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){va("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):xu(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):vu(e,this.data.array)}},Ph=new F,z0=new F,H0=new je,On=class{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Ph.subVectors(n,t).cross(z0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Ph),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||H0.getNormalMatrix(e),s=this.coplanarPoint(Ph).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},k0=0,bn=class extends Mi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:k0++}),this.uuid=Ii(),this.name="",this.type="Material",this.blending=Hr,this.side=Ri,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=jh,this.blendDst=kr,this.blendEquation=Ks,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ze(0,0,0),this.blendAlpha=0,this.depthFunc=Mr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=pp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=al,this.stencilZFail=al,this.stencilZPass=al,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ge(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ge(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let l in r){let o=r[l];delete o.metadata,a.push(o)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ze().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new On().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ue().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ue().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Gi=new F,Ih=new F,Uo=new F,Oo=new F,zs=class{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Gi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Gi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Gi.copy(this.origin).addScaledVector(this.direction,t),Gi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Ih.copy(e).add(t).multiplyScalar(.5),Uo.copy(t).sub(e).normalize(),Oo.copy(this.origin).sub(Ih);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Uo),l=Oo.dot(this.direction),o=-Oo.dot(Uo),c=Oo.lengthSq(),u=Math.abs(1-a*a),h,f,p,x;if(u>0)if(h=a*o-l,f=a*l-o,x=r*u,h>=0)if(f>=-x)if(f<=x){let v=1/u;h*=v,f*=v,p=h*(h+a*f+2*l)+f*(a*h+f+2*o)+c}else f=r,h=Math.max(0,-(a*f+l)),p=-h*h+f*(f+2*o)+c;else f=-r,h=Math.max(0,-(a*f+l)),p=-h*h+f*(f+2*o)+c;else f<=-x?(h=Math.max(0,-(-a*r+l)),f=h>0?-r:Math.min(Math.max(-r,-o),r),p=-h*h+f*(f+2*o)+c):f<=x?(h=0,f=Math.min(Math.max(-r,-o),r),p=f*(f+2*o)+c):(h=Math.max(0,-(a*r+l)),f=h>0?r:Math.min(Math.max(-r,-o),r),p=-h*h+f*(f+2*o)+c);else f=a>0?-r:r,h=Math.max(0,-(a*f+l)),p=-h*h+f*(f+2*o)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Ih).addScaledVector(Uo,f),p}intersectSphere(e,t){if(e.radius<0)return null;Gi.subVectors(e.center,this.origin);let n=Gi.dot(this.direction),s=Gi.dot(Gi)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),l=n-a,o=n+a;return o<0?null:l<0?this.at(o,t):this.at(l,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,l,o,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),u>=0?(r=(e.min.y-f.y)*u,a=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,a=(e.min.y-f.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),h>=0?(l=(e.min.z-f.z)*h,o=(e.max.z-f.z)*h):(l=(e.max.z-f.z)*h,o=(e.min.z-f.z)*h),n>o||l>s)||((l>n||n!==n)&&(n=l),(o<s||s!==s)&&(s=o),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Gi)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,l=this.direction,o=l.x,c=l.y,u=l.z,h=e.x-a.x,f=e.y-a.y,p=e.z-a.z,x=t.x-a.x,v=t.y-a.y,g=t.z-a.z,m=n.x-a.x,_=n.y-a.y,b=n.z-a.z,M=Math.abs(o),E=Math.abs(c),w=Math.abs(u),d,y,I,P,L,z,B,O,G,W,V,j;if(M>=E&&M>=w?(I=o,z=h,G=x,j=m,o>=0?(d=c,y=u,P=f,L=p,B=v,O=g,W=_,V=b):(d=u,y=c,P=p,L=f,B=g,O=v,W=b,V=_)):E>=w?(I=c,z=f,G=v,j=_,c>=0?(d=u,y=o,P=p,L=h,B=g,O=x,W=b,V=m):(d=o,y=u,P=h,L=p,B=x,O=g,W=m,V=b)):(I=u,z=p,G=g,j=b,u>=0?(d=o,y=c,P=h,L=f,B=x,O=v,W=m,V=_):(d=c,y=o,P=f,L=h,B=v,O=x,W=_,V=m)),I===0)return null;let k=d/I,K=y/I,oe=1/I,de=P-k*z,Re=L-K*z,ee=B-k*G,te=O-K*G,le=W-k*j,be=V-K*j,xe=le*te-be*ee,ge=de*be-Re*le,De=ee*Re-te*de;if(s){if(xe<0||ge<0||De<0)return null}else if((xe<0||ge<0||De<0)&&(xe>0||ge>0||De>0))return null;let Ce=xe+ge+De;if(Ce===0)return null;let ke=oe*(xe*z+ge*G+De*j);return(Ce>0?ke<0:ke>0)?null:this.at(ke/Ce,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},wi=class extends bn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Si,this.combine=Ll,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},pd=new We,Ls=new zs,zo=new rn,md=new F,Ho=new F,ko=new F,Go=new F,gd=new F,xd=new F,vd=new F,Vo=new Ue,Wo=new Ue,Xo=new Ue,Dh=new nt,Qo=new nt,yd=new F,Yo=new F,zt=class extends Ut{constructor(e=new St,t=new wi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],l=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let o=this.morphTargetInfluences;if(a&&o){Qo.setScalar(0);for(let c=0,u=a.length;c<u;c++){let h=o[c];h!==0&&(Dh.fromBufferAttribute(a[c],t),l?Qo.addScaledVector(Dh,h):Qo.addScaledVector(Dh.sub(n),h))}n.add(Qo)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),zo.copy(n.boundingSphere),zo.applyMatrix4(r),Ls.copy(e.ray).recast(e.near),!(zo.containsPoint(Ls.origin)===!1&&(Ls.intersectSphere(zo,md)===null||Ls.origin.distanceToSquared(md)>(e.far-e.near)**2))&&(pd.copy(r).invert(),Ls.copy(e.ray).applyMatrix4(pd),!(n.boundingBox!==null&&Ls.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ls)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,l=r.index,o=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,p=r.drawRange;if(l!==null)if(Array.isArray(a))for(let x=0,v=f.length;x<v;x++){let g=f[x],m=a[g.materialIndex],_=Math.max(g.start,p.start),b=Math.min(l.count,Math.min(g.start+g.count,p.start+p.count));for(let M=_,E=b;M<E;M+=3){let w=l.getX(M),d=l.getX(M+1),y=l.getX(M+2);s=qo(this,m,e,n,c,u,h,w,d,y),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let x=Math.max(0,p.start),v=Math.min(l.count,p.start+p.count);for(let g=x,m=v;g<m;g+=3){let _=l.getX(g),b=l.getX(g+1),M=l.getX(g+2);s=qo(this,a,e,n,c,u,h,_,b,M),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(o!==void 0)if(Array.isArray(a))for(let x=0,v=f.length;x<v;x++){let g=f[x],m=a[g.materialIndex],_=Math.max(g.start,p.start),b=Math.min(o.count,Math.min(g.start+g.count,p.start+p.count));for(let M=_,E=b;M<E;M+=3){let w=M,d=M+1,y=M+2;s=qo(this,m,e,n,c,u,h,w,d,y),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let x=Math.max(0,p.start),v=Math.min(o.count,p.start+p.count);for(let g=x,m=v;g<m;g+=3){let _=g,b=g+1,M=g+2;s=qo(this,a,e,n,c,u,h,_,b,M),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function G0(i,e,t,n,s,r,a,l){let o;if(e.side===fn?o=n.intersectTriangle(a,r,s,!0,l):o=n.intersectTriangle(s,r,a,e.side===Ri,l),o===null)return null;Yo.copy(l),Yo.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Yo);return c<t.near||c>t.far?null:{distance:c,point:Yo.clone(),object:i}}function qo(i,e,t,n,s,r,a,l,o,c){i.getVertexAttribute("position",l,Ho),i.getVertexAttribute("position",o,ko),i.getVertexAttribute("position",c,Go);let u=G0(i,e,t,n,Ho,ko,Go,yd);if(u){let h=new F;Ma.getBarycoord(yd,Ho,ko,Go,h),s&&(i.getVertexAttribute("uv",l,Vo),i.getVertexAttribute("uv",o,Wo),i.getVertexAttribute("uv",c,Xo),u.uv=new Ue().addScaledVector(Vo,h.x).addScaledVector(Wo,h.y).addScaledVector(Xo,h.z)),r&&(i.getVertexAttribute("uv1",l,Vo),i.getVertexAttribute("uv1",o,Wo),i.getVertexAttribute("uv1",c,Xo),u.uv1=new Ue().addScaledVector(Vo,h.x).addScaledVector(Wo,h.y).addScaledVector(Xo,h.z)),a&&(i.getVertexAttribute("normal",l,gd),i.getVertexAttribute("normal",o,xd),i.getVertexAttribute("normal",c,vd),u.normal=new F().addScaledVector(gd,h.x).addScaledVector(xd,h.y).addScaledVector(vd,h.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a:l,b:o,c,normal:new F,materialIndex:0};Ma.getNormal(Ho,ko,Go,f.normal),u.face=f,u.barycoord=h}return u}var ca=new nt,Ad=new nt,_d=new nt,Md=new nt,ha=new nt,Ko=new F,Lh=new rn,Sd=new We,Bh=new zs,Sa=class extends zt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Oh,this.bindMatrix=new We,this.bindMatrixInverse=new We,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new En),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ko),this.boundingBox.expandByPoint(Ko)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new rn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ko),this.boundingSphere.expandByPoint(Ko)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Lh.copy(this.boundingSphere),Lh.applyMatrix4(s),e.ray.intersectsSphere(Lh)!==!1&&(Sd.copy(s).invert(),Bh.copy(e.ray).applyMatrix4(Sd),!(this.boundingBox!==null&&Bh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Bh)))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e==="position"?this.applyBoneTransform(t,n):(e==="normal"||e==="tangent")&&(ha.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,ha),n.x=ha.x,n.y=ha.y,n.z=ha.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new nt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Oh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===hp?this.bindMatrixInverse.copy(this.bindMatrix).invert():Ge("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;Ad.fromBufferAttribute(s.attributes.skinIndex,e),_d.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(ca.copy(t),t.set(0,0,0,0)):(ca.set(t.x,t.y,t.z,1),t.set(0,0,0)),ca.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=_d.getComponent(r);if(a!==0){let l=Ad.getComponent(r);Md.copy(ca).applyMatrix4(n.boneInverses[l]).applyMatrix4(n.bones[l].matrixWorld),t.addScaledVector(Md,a)}}return t.isVector4&&(t.w=ca.w),t.applyMatrix4(this.bindMatrixInverse)}},Lr=class extends Ut{constructor(){super(),this.isBone=!0,this.type="Bone"}},Tn=class extends sn{constructor(e=null,t=1,n=1,s,r,a,l,o,c=Rt,u=Rt,h,f){super(null,a,l,o,c,u,s,r,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},wd=new We,V0=new We,Hs=class i{constructor(e=[],t=[]){this.uuid=Ii(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Ge("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new We)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new We;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let l=e[r]?e[r].matrixWorld:V0;wd.multiplyMatrices(l,t[r]),wd.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Tn(t,e,e,Ln,on);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],a=t[r];a===void 0&&(Ge("Skeleton: No bone found with UUID:",r),a=new Lr),this.bones.push(a),this.boneInverses.push(new We().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let l=n[s];e.boneInverses.push(l.toArray())}return e}},Rn=class extends Mt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},xr=new We,Ed=new We,Jo=[],bd=new En,W0=new We,ua=new zt,fa=new rn,kn=class extends zt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Rn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,W0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new En),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,xr),bd.copy(e.boundingBox).applyMatrix4(xr),this.boundingBox.union(bd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new rn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,xr),fa.copy(e.boundingSphere).applyMatrix4(xr),this.boundingSphere.union(fa)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let l=0;l<n.length;l++)n[l]=s[a+l]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(ua.geometry=this.geometry,ua.material=this.material,ua.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),fa.copy(this.boundingSphere),fa.applyMatrix4(n),e.ray.intersectsSphere(fa)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,xr),Ed.multiplyMatrices(n,xr),ua.matrixWorld=Ed,ua.raycast(e,Jo);for(let a=0,l=Jo.length;a<l;a++){let o=Jo[a];o.instanceId=r,o.object=this,t.push(o)}Jo.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Rn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Tn(new Float32Array(s*this.count),s,this.count,Zs,on));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let l=this.geometry.morphTargetsRelative?1:1-a,o=s*e;return r[o]=l,r.set(n,o+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Bs=new rn,X0=new Ue(.5,.5),Zo=new F,Ei=class{constructor(e=new On,t=new On,n=new On,s=new On,r=new On,a=new On){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let l=this.planes;return l[0].copy(e),l[1].copy(t),l[2].copy(n),l[3].copy(s),l[4].copy(r),l[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=qn,n=!1){let s=this.planes,r=e.elements,a=r[0],l=r[1],o=r[2],c=r[3],u=r[4],h=r[5],f=r[6],p=r[7],x=r[8],v=r[9],g=r[10],m=r[11],_=r[12],b=r[13],M=r[14],E=r[15];if(s[0].setComponents(c-a,p-u,m-x,E-_).normalize(),s[1].setComponents(c+a,p+u,m+x,E+_).normalize(),s[2].setComponents(c+l,p+h,m+v,E+b).normalize(),s[3].setComponents(c-l,p-h,m-v,E-b).normalize(),n)s[4].setComponents(o,f,g,M).normalize(),s[5].setComponents(c-o,p-f,m-g,E-M).normalize();else if(s[4].setComponents(c-o,p-f,m-g,E-M).normalize(),t===qn)s[5].setComponents(c+o,p+f,m+g,E+M).normalize();else if(t===wr)s[5].setComponents(o,f,g,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Bs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Bs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Bs)}intersectsSprite(e){Bs.center.set(0,0,0);let t=X0.distanceTo(e.center);return Bs.radius=.7071067811865476+t,Bs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Bs)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Zo.x=s.normal.x>0?e.max.x:e.min.x,Zo.y=s.normal.y>0?e.max.y:e.min.y,Zo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Zo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Td=new We,xl=class i{constructor(){this.coordinateSystem=qn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Td.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ei),n[s].setFromProjectionMatrix(Td,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Ei),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Br=class extends bn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ze(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},vl=new F,yl=new F,Rd=new We,da=new zs,jo=new rn,Nh=new F,Cd=new F,ks=class extends Ut{constructor(e=new St,t=new Br){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)vl.fromBufferAttribute(t,s-1),yl.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=vl.distanceTo(yl);e.setAttribute("lineDistance",new xt(n,1))}else Ge("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),jo.copy(n.boundingSphere),jo.applyMatrix4(s),jo.radius+=r,e.ray.intersectsSphere(jo)===!1)return;Rd.copy(s).invert(),da.copy(e.ray).applyMatrix4(Rd);let l=r/s.getMaxScaleOnAxis(),o=l*l,c=this.isLineSegments?2:1,u=n.index,f=n.attributes.position;if(u!==null){let p=Math.max(0,a.start),x=Math.min(u.count,a.start+a.count);for(let v=p,g=x-1;v<g;v+=c){let m=u.getX(v),_=u.getX(v+1),b=$o(this,e,da,o,m,_,v);b&&t.push(b)}if(this.isLineLoop){let v=u.getX(x-1),g=u.getX(p),m=$o(this,e,da,o,v,g,x-1);m&&t.push(m)}}else{let p=Math.max(0,a.start),x=Math.min(f.count,a.start+a.count);for(let v=p,g=x-1;v<g;v+=c){let m=$o(this,e,da,o,v,v+1,v);m&&t.push(m)}if(this.isLineLoop){let v=$o(this,e,da,o,x-1,p,x-1);v&&t.push(v)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}};function $o(i,e,t,n,s,r,a){let l=i.geometry.attributes.position;if(vl.fromBufferAttribute(l,s),yl.fromBufferAttribute(l,r),t.distanceSqToSegment(vl,yl,Nh,Cd)>n)return;Nh.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Nh);if(!(c<e.near||c>e.far))return{distance:c,point:Cd.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var Pd=new F,Id=new F,wa=class extends ks{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Pd.fromBufferAttribute(t,s),Id.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Pd.distanceTo(Id);e.setAttribute("lineDistance",new xt(n,1))}else Ge("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Ea=class extends ks{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Nr=class extends bn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ze(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Dd=new We,Vh=new zs,el=new rn,tl=new F,ms=class extends Ut{constructor(e=new St,t=new Nr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),el.copy(n.boundingSphere),el.applyMatrix4(s),el.radius+=r,e.ray.intersectsSphere(el)===!1)return;Dd.copy(s).invert(),Vh.copy(e.ray).applyMatrix4(Dd);let l=r/s.getMaxScaleOnAxis(),o=l*l,c=n.index,h=n.attributes.position;if(c!==null){let f=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let x=f,v=p;x<v;x++){let g=c.getX(x);tl.fromBufferAttribute(h,g),Ld(tl,g,o,s,e,t,this)}}else{let f=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let x=f,v=p;x<v;x++)tl.fromBufferAttribute(h,x),Ld(tl,x,o,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}};function Ld(i,e,t,n,s,r,a){let l=Vh.distanceSqToPoint(i);if(l<t){let o=new F;Vh.closestPointToPoint(i,o),o.applyMatrix4(n);let c=s.ray.origin.distanceTo(o);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(l),point:o,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var ba=class extends sn{constructor(e=[],t=es,n,s,r,a,l,o,c,u){super(e,t,n,s,r,a,l,o,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var ci=class extends sn{constructor(e,t,n=Wn,s,r,a,l=Rt,o=Rt,c,u=_i,h=1){if(u!==_i&&u!==Pi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:h};super(f,s,r,a,l,o,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Tr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Ta=class extends ci{constructor(e,t=Wn,n=es,s,r,a=Rt,l=Rt,o,c=_i){let u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,n,s,r,a,l,o,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Ra=class extends sn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Fr=class i extends St{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let l=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let o=[],c=[],u=[],h=[],f=0,p=0;x("z","y","x",-1,-1,n,t,e,a,r,0),x("z","y","x",1,-1,n,t,-e,a,r,1),x("x","z","y",1,1,e,n,t,s,a,2),x("x","z","y",1,-1,e,n,-t,s,a,3),x("x","y","z",1,-1,e,t,n,s,r,4),x("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(o),this.setAttribute("position",new xt(c,3)),this.setAttribute("normal",new xt(u,3)),this.setAttribute("uv",new xt(h,2));function x(v,g,m,_,b,M,E,w,d,y,I){let P=M/d,L=E/y,z=M/2,B=E/2,O=w/2,G=d+1,W=y+1,V=0,j=0,k=new F;for(let K=0;K<W;K++){let oe=K*L-B;for(let de=0;de<G;de++){let Re=de*P-z;k[v]=Re*_,k[g]=oe*b,k[m]=O,c.push(k.x,k.y,k.z),k[v]=0,k[g]=0,k[m]=w>0?1:-1,u.push(k.x,k.y,k.z),h.push(de/d),h.push(1-K/y),V+=1}}for(let K=0;K<y;K++)for(let oe=0;oe<d;oe++){let de=f+oe+G*K,Re=f+oe+G*(K+1),ee=f+(oe+1)+G*(K+1),te=f+(oe+1)+G*K;o.push(de,Re,te),o.push(Re,ee,te),j+=6}l.addGroup(p,j,I),p+=j,f+=V}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Al=class i extends St{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];l(s),c(n),u(),this.setAttribute("position",new xt(r,3)),this.setAttribute("normal",new xt(r.slice(),3)),this.setAttribute("uv",new xt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function l(_){let b=new F,M=new F,E=new F;for(let w=0;w<t.length;w+=3)p(t[w+0],b),p(t[w+1],M),p(t[w+2],E),o(b,M,E,_)}function o(_,b,M,E){let w=E+1,d=[];for(let y=0;y<=w;y++){d[y]=[];let I=_.clone().lerp(M,y/w),P=b.clone().lerp(M,y/w),L=w-y;for(let z=0;z<=L;z++)z===0&&y===w?d[y][z]=I:d[y][z]=I.clone().lerp(P,z/L)}for(let y=0;y<w;y++)for(let I=0;I<2*(w-y)-1;I++){let P=Math.floor(I/2);I%2===0?(f(d[y][P+1]),f(d[y+1][P]),f(d[y][P])):(f(d[y][P+1]),f(d[y+1][P+1]),f(d[y+1][P]))}}function c(_){let b=new F;for(let M=0;M<r.length;M+=3)b.x=r[M+0],b.y=r[M+1],b.z=r[M+2],b.normalize().multiplyScalar(_),r[M+0]=b.x,r[M+1]=b.y,r[M+2]=b.z}function u(){let _=new F;for(let b=0;b<r.length;b+=3){_.x=r[b+0],_.y=r[b+1],_.z=r[b+2];let M=g(_)/2/Math.PI+.5,E=m(_)/Math.PI+.5;a.push(M,1-E)}x(),h()}function h(){for(let _=0;_<a.length;_+=6){let b=a[_+0],M=a[_+2],E=a[_+4],w=Math.max(b,M,E),d=Math.min(b,M,E);w>.9&&d<.1&&(b<.2&&(a[_+0]+=1),M<.2&&(a[_+2]+=1),E<.2&&(a[_+4]+=1))}}function f(_){r.push(_.x,_.y,_.z)}function p(_,b){let M=_*3;b.x=e[M+0],b.y=e[M+1],b.z=e[M+2]}function x(){let _=new F,b=new F,M=new F,E=new F,w=new Ue,d=new Ue,y=new Ue;for(let I=0,P=0;I<r.length;I+=9,P+=6){_.set(r[I+0],r[I+1],r[I+2]),b.set(r[I+3],r[I+4],r[I+5]),M.set(r[I+6],r[I+7],r[I+8]),w.set(a[P+0],a[P+1]),d.set(a[P+2],a[P+3]),y.set(a[P+4],a[P+5]),E.copy(_).add(b).add(M).divideScalar(3);let L=g(E);v(w,P+0,_,L),v(d,P+2,b,L),v(y,P+4,M,L)}}function v(_,b,M,E){E<0&&_.x===1&&(a[b]=_.x-1),M.x===0&&M.z===0&&(a[b]=E/2/Math.PI+.5)}function g(_){return Math.atan2(_.z,-_.x)}function m(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var Ca=class i extends Al{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var Qi=class i extends St{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,l=Math.floor(n),o=Math.floor(s),c=l+1,u=o+1,h=e/l,f=t/o,p=[],x=[],v=[],g=[];for(let m=0;m<u;m++){let _=m*f-a;for(let b=0;b<c;b++){let M=b*h-r;x.push(M,-_,0),v.push(0,0,1),g.push(b/l),g.push(1-m/o)}}for(let m=0;m<o;m++)for(let _=0;_<l;_++){let b=_+c*m,M=_+c*(m+1),E=_+1+c*(m+1),w=_+1+c*m;p.push(b,M,w),p.push(M,E,w)}this.setIndex(p),this.setAttribute("position",new xt(x,3)),this.setAttribute("normal",new xt(v,3)),this.setAttribute("uv",new xt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Pa=class i extends St{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:l},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let o=Math.min(a+l,Math.PI),c=0,u=[],h=new F,f=new F,p=[],x=[],v=[],g=[];for(let m=0;m<=n;m++){let _=[],b=m/n,M=a+b*l,E=e*Math.cos(M),w=Math.sqrt(e*e-E*E),d=0;m===0&&a===0?d=.5/t:m===n&&o===Math.PI&&(d=-.5/t);for(let y=0;y<=t;y++){let I=y/t,P=s+I*r;h.x=-w*Math.cos(P),h.y=E,h.z=w*Math.sin(P),x.push(h.x,h.y,h.z),f.copy(h).normalize(),v.push(f.x,f.y,f.z),g.push(I+d,1-b),_.push(c++)}u.push(_)}for(let m=0;m<n;m++)for(let _=0;_<t;_++){let b=u[m][_+1],M=u[m][_],E=u[m+1][_],w=u[m+1][_+1];(m!==0||a>0)&&p.push(b,M,w),(m!==n-1||o<Math.PI)&&p.push(M,E,w)}this.setIndex(p),this.setAttribute("position",new xt(x,3)),this.setAttribute("normal",new xt(v,3)),this.setAttribute("uv",new xt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function js(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Bd(s))s.isRenderTargetTexture?(Ge("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Bd(s[0])){let r=[];for(let a=0,l=s.length;a<l;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function An(i){let e={};for(let t=0;t<i.length;t++){let n=js(i[t]);for(let s in n)e[s]=n[s]}return e}function Bd(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Q0(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function yu(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ht.workingColorSpace}var Ep={clone:js,merge:An},Y0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,q0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Zt=class extends bn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Y0,this.fragmentShader=q0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=js(e.uniforms),this.uniformsGroups=Q0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new ze().setHex(s.value);break;case"v2":this.uniforms[n].value=new Ue().fromArray(s.value);break;case"v3":this.uniforms[n].value=new F().fromArray(s.value);break;case"v4":this.uniforms[n].value=new nt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new je().fromArray(s.value);break;case"m4":this.uniforms[n].value=new We().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},_l=class extends Zt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},an=class extends bn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ze(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ze(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=$a,this.normalScale=new Ue(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Si,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Cn=class extends an{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ue(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new ze(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ze(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ze(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return ut(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Kn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Kn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Gn=class extends bn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ze(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=$a,this.normalScale=new Ue(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Si,this.combine=Ll,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ml=class extends bn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=fp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Sl=class extends bn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ps(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function pa(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function K0(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function Nd(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,a=0;a!==n;++r){let l=t[r]*e;for(let o=0;o!==e;++o)s[a++]=i[l+o]}return s}function J0(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=i[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=i[s++];while(r!==void 0)}var bi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let l=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===l)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let l=t[1];e<l&&(n=2,r=l);for(let o=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===o)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let l=n+a>>>1;e<t[l]?a=l:n=l+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},wl=class extends bi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Hh,endingEnd:Hh}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,l=s[r],o=s[a];if(l===void 0)switch(this.getSettings_().endingStart){case kh:r=e,l=2*t-n;break;case Gh:r=s.length-2,l=t+s[r]-s[r+1];break;default:r=e,l=n}if(o===void 0)switch(this.getSettings_().endingEnd){case kh:a=e,o=2*n-t;break;case Gh:a=1,o=n+s[1]-s[0];break;default:a=e-1,o=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-l),this._weightNext=c/(o-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=e*l,c=o-l,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,p=this._weightNext,x=(n-t)/(s-t),v=x*x,g=v*x,m=-f*g+2*f*v-f*x,_=(1+f)*g+(-1.5-2*f)*v+(-.5+f)*x+1,b=(-1-p)*g+(1.5+p)*v+.5*x,M=p*g-p*v;for(let E=0;E!==l;++E)r[E]=m*a[u+E]+_*a[c+E]+b*a[o+E]+M*a[h+E];return r}},El=class extends bi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=e*l,c=o-l,u=(n-t)/(s-t),h=1-u;for(let f=0;f!==l;++f)r[f]=a[c+f]*h+a[o+f]*u;return r}},bl=class extends bi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Tl=class extends bi{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=e*l,c=o-l,u=this.inTangents,h=this.outTangents;if(!u||!h){let x=(n-t)/(s-t),v=1-x;for(let g=0;g!==l;++g)r[g]=a[c+g]*v+a[o+g]*x;return r}let f=l*2,p=e-1;for(let x=0;x!==l;++x){let v=a[c+x],g=a[o+x],m=p*f+x*2,_=h[m],b=h[m+1],M=e*f+x*2,E=u[M],w=u[M+1],d=j0(n,t,_,E,s);r[x]=bp(d,v,b,w,g)}return r}};function bp(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Z0(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function j0(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let l=bp(r,e,t,n,s)-i;if(Math.abs(l)<1e-10)break;let o=Z0(r,e,t,n,s);if(Math.abs(o)<1e-10)break;r=Math.max(0,Math.min(1,r-l/o))}return r}var Dn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ps(t,this.TimeBufferType),this.values=ps(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ps(e.times,Array),values:ps(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),pa(e.settings)&&(n.settings={inTangents:ps(e.settings.inTangents,Array),outTangents:ps(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new bl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new El(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new wl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Tl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Ns:t=this.InterpolantFactoryMethodDiscrete;break;case Fs:t=this.InterpolantFactoryMethodLinear;break;case rl:t=this.InterpolantFactoryMethodSmooth;break;case zh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ge("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ns;case this.InterpolantFactoryMethodLinear:return Fs;case this.InterpolantFactoryMethodSmooth:return rl;case this.InterpolantFactoryMethodBezier:return zh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;pa(this.settings)&&(Fd(this.settings.inTangents,e),Fd(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;pa(this.settings)&&(Ud(this.settings.inTangents,e),Ud(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let l=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*l,a*l)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ye("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ye("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let l=0;l!==r;l++){let o=n[l];if(typeof o=="number"&&isNaN(o)){Ye("KeyframeTrack: Time is not a valid number.",this,l,o),e=!1;break}if(a!==null&&a>o){Ye("KeyframeTrack: Out of order keys.",this,l,o,a),e=!1;break}a=o}if(s!==void 0&&c0(s))for(let l=0,o=s.length;l!==o;++l){let c=s[l];if(isNaN(c)){Ye("KeyframeTrack: Value is not a valid number.",this,l,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===rl,r=e.length-1,a=1;for(let l=1;l<r;++l){let o=!1,c=e[l],u=e[l+1];if(c!==u&&(l!==1||c!==e[0]))if(s)o=!0;else{let h=l*n,f=h-n,p=h+n;for(let x=0;x!==n;++x){let v=t[h+x];if(v!==t[f+x]||v!==t[p+x]){o=!0;break}}}if(o){if(l!==a){e[a]=e[l];let h=l*n,f=a*n;for(let p=0;p!==n;++p)t[f+p]=t[h+p]}++a}}if(r>0){e[a]=e[r];for(let l=r*n,o=a*n,c=0;c!==n;++c)t[o+c]=t[l+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,pa(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Fd(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Ud(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Dn.prototype.ValueTypeName="";Dn.prototype.TimeBufferType=Float32Array;Dn.prototype.ValueBufferType=Float32Array;Dn.prototype.DefaultInterpolation=Fs;var Yi=class extends Dn{constructor(e,t,n){super(e,t,n)}};Yi.prototype.ValueTypeName="bool";Yi.prototype.ValueBufferType=Array;Yi.prototype.DefaultInterpolation=Ns;Yi.prototype.InterpolantFactoryMethodLinear=void 0;Yi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ia=class extends Dn{constructor(e,t,n,s){super(e,t,n,s)}};Ia.prototype.ValueTypeName="color";var qi=class extends Dn{constructor(e,t,n,s){super(e,t,n,s)}};qi.prototype.ValueTypeName="number";var Rl=class extends bi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=(n-t)/(s-t),c=e*l;for(let u=c+l;c!==u;c+=4)mt.slerpFlat(r,0,a,c-l,a,c,o);return r}},Ki=class extends Dn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Rl(this.times,this.values,this.getValueSize(),e)}};Ki.prototype.ValueTypeName="quaternion";Ki.prototype.InterpolantFactoryMethodSmooth=void 0;var Ji=class extends Dn{constructor(e,t,n){super(e,t,n)}};Ji.prototype.ValueTypeName="string";Ji.prototype.ValueBufferType=Array;Ji.prototype.DefaultInterpolation=Ns;Ji.prototype.InterpolantFactoryMethodLinear=void 0;Ji.prototype.InterpolantFactoryMethodSmooth=void 0;var gs=class extends Dn{constructor(e,t,n,s){super(e,t,n,s)}};gs.prototype.ValueTypeName="vector";var Da=class{constructor(e="",t=-1,n=[],s=up){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=Ii(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let a=0,l=n.length;a!==l;++a)t.push(eg(n[a]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push(Dn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,a=[];for(let l=0;l<r;l++){let o=[],c=[];o.push((l+r-1)%r,l,(l+1)%r),c.push(0,1,0);let u=K0(o);o=Nd(o,1,u),c=Nd(c,1,u),!s&&o[0]===0&&(o.push(r),c.push(c[0])),a.push(new qi(".morphTargetInfluences["+t[l].name+"]",o,c).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let l=0,o=e.length;l<o;l++){let c=e[l],u=c.name.match(r);if(u&&u.length>1){let h=u[1],f=s[h];f||(s[h]=f=[]),f.push(c)}}let a=[];for(let l in s)a.push(this.CreateFromMorphTargetSequence(l,s[l],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function $0(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return qi;case"vector":case"vector2":case"vector3":case"vector4":return gs;case"color":return Ia;case"quaternion":return Ki;case"bool":case"boolean":return Yi;case"string":return Ji}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function eg(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=$0(i.type);if(i.times===void 0){let n=[],s=[];J0(i.keys,n,s,"value"),i.times=n,i.values=s}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),pa(i.settings)&&(t.settings={inTangents:ps(i.settings.inTangents,Float32Array),outTangents:ps(i.settings.outTangents,Float32Array)}),t}var Ai={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Od(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Od(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Od(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Cl=class{constructor(e,t,n){let s=this,r=!1,a=0,l=0,o,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){l++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,l),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,l),a===l&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),o?o(u):u},this.setURLModifier=function(u){return o=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=c.length;h<f;h+=2){let p=c[h],x=c[h+1];if(p.global&&(p.lastIndex=0),p.test(u))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Tp=new Cl,hi=class{constructor(e){this.manager=e!==void 0?e:Tp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};hi.DEFAULT_MATERIAL_NAME="__DEFAULT";var Vi={},Wh=class extends Error{constructor(e,t){super(e),this.response=t}},Gs=class extends hi{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Ai.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(Vi[e]!==void 0){Vi[e].push({onLoad:t,onProgress:n,onError:s});return}Vi[e]=[],Vi[e].push({onLoad:t,onProgress:n,onError:s});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),l=this.mimeType,o=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Ge("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let u=Vi[e],h=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),p=f?parseInt(f):0,x=p!==0,v=0,g=new ReadableStream({start(m){_();function _(){h.read().then(({done:b,value:M})=>{if(b)m.close();else{v+=M.byteLength;let E=new ProgressEvent("progress",{lengthComputable:x,loaded:v,total:p});for(let w=0,d=u.length;w<d;w++){let y=u[w];y.onProgress&&y.onProgress(E)}m.enqueue(M),_()}},b=>{m.error(b)})}}});return new Response(g)}else throw new Wh(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(o){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,l));case"json":return c.json();default:if(l==="")return c.text();{let h=/charset="?([^;"\s]*)"?/i.exec(l),f=h&&h[1]?h[1].toLowerCase():void 0,p=new TextDecoder(f);return c.arrayBuffer().then(x=>p.decode(x))}}}).then(c=>{Ai.add(`file:${e}`,c);let u=Vi[e];delete Vi[e];for(let h=0,f=u.length;h<f;h++){let p=u[h];p.onLoad&&p.onLoad(c)}}).catch(c=>{let u=Vi[e];if(u===void 0)throw this.manager.itemError(e),c;delete Vi[e];for(let h=0,f=u.length;h<f;h++){let p=u[h];p.onError&&p.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var vr=new WeakMap,Pl=class extends hi{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Ai.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let h=vr.get(a);h===void 0&&(h=[],vr.set(a,h)),h.push({onLoad:t,onError:s})}return a}let l=Er("img");function o(){u(),t&&t(this);let h=vr.get(this)||[];for(let f=0;f<h.length;f++){let p=h[f];p.onLoad&&p.onLoad(this)}vr.delete(this),r.manager.itemEnd(e)}function c(h){u(),s&&s(h),Ai.remove(`image:${e}`);let f=vr.get(this)||[];for(let p=0;p<f.length;p++){let x=f[p];x.onError&&x.onError(h)}vr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){l.removeEventListener("load",o,!1),l.removeEventListener("error",c,!1)}return l.addEventListener("load",o,!1),l.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(l.crossOrigin=this.crossOrigin),Ai.add(`image:${e}`,l),r.manager.itemStart(e),l.fetchPriority=this.priority,l.src=e,l}};var La=class extends hi{constructor(e){super(e)}load(e,t,n,s){let r=this,a=new Tn,l=new Gs(this.manager);return l.setPriority(this.priority),l.setCache(this.cache),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setPath(this.path),l.setWithCredentials(r.withCredentials),l.load(e,function(o){let c;try{c=r.parse(o)}catch(u){s!==void 0?s(u):Ye(u);return}r._applyTexData(a,c),t&&t(a,c)},n,s),a}createDataTexture(e){let t=new Tn;return this._applyTexData(t,this.parse(e)),t}_applyTexData(e,t){t.image!==void 0?e.image=t.image:t.data!==void 0&&(e.image.width=t.width,e.image.height=t.height,e.image.data=t.data),e.wrapS=t.wrapS!==void 0?t.wrapS:In,e.wrapT=t.wrapT!==void 0?t.wrapT:In,e.magFilter=t.magFilter!==void 0?t.magFilter:wt,e.minFilter=t.minFilter!==void 0?t.minFilter:wt,e.anisotropy=t.anisotropy!==void 0?t.anisotropy:1,t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.mipmaps!==void 0&&(e.mipmaps=t.mipmaps,e.minFilter=Vn),t.mipmapCount===1&&(e.minFilter=wt),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),e.needsUpdate=!0}},Vs=class extends hi{constructor(e){super(e)}load(e,t,n,s){let r=new sn,a=new Pl(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(l){r.image=l,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Ws=class extends Ut{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ze(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Ba=class extends Ws{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ut.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ze(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Fh=new We,zd=new F,Hd=new F,Ur=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ue(512,512),this.mapType=yn,this.map=null,this.mapPass=null,this.matrix=new We,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ei,this._frameExtents=new Ue(1,1),this._viewportCount=1,this._viewports=[new nt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;zd.setFromMatrixPosition(e.matrixWorld),t.position.copy(zd),Hd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Hd),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Fh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Fh,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,l=s?s.w/r.y:1,o=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===wr||e.reversedDepth?t.set(.5*a,0,0,.5*a+o,0,.5*l,0,.5*l+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+o,0,.5*l,0,.5*l+c,0,0,.5,.5,0,0,0,1),t.multiply(Fh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},nl=new F,il=new mt,yi=new F,Na=class extends Ut{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new We,this.projectionMatrix=new We,this.projectionMatrixInverse=new We,this.coordinateSystem=qn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(nl,il,yi),yi.x===1&&yi.y===1&&yi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(nl,il,yi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(nl,il,yi),yi.x===1&&yi.y===1&&yi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(nl,il,yi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},ds=new F,kd=new Ue,Gd=new Ue,Yt=class extends Na{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Us*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ma*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Us*2*Math.atan(Math.tan(ma*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ds.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ds.x,ds.y).multiplyScalar(-e/ds.z),ds.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ds.x,ds.y).multiplyScalar(-e/ds.z)}getViewSize(e,t){return this.getViewBounds(e,kd,Gd),t.subVectors(Gd,kd)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ma*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let o=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/o,t-=a.offsetY*n/c,s*=a.width/o,n*=a.height/c}let l=this.filmOffset;l!==0&&(r+=e*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Xh=class extends Ur{constructor(){super(new Yt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Us*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Fa=class extends Ws{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ut.DEFAULT_UP),this.updateMatrix(),this.target=new Ut,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Xh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Qh=class extends Ur{constructor(){super(new Yt(90,1,.5,500)),this.isPointLightShadow=!0}},Ua=class extends Ws{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Qh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Zi=class extends Na{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,l=s+t,o=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,l-=u*this.view.offsetY,o=l-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,l,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Yh=class extends Ur{constructor(){super(new Zi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ji=class extends Ws{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ut.DEFAULT_UP),this.updateMatrix(),this.target=new Ut,this.shadow=new Yh}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var $i=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},Xs=class extends St{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Uh=new WeakMap,Oa=class extends hi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Ge("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Ge("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Ai.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(c=>{Uh.has(a)===!0?(s&&s(Uh.get(a)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(c),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);return}let l={};l.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",l.headers=this.requestHeader,l.priority=this.priority,l.cache=this.cache,l.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let o=fetch(e,l).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return Ai.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),Uh.set(o,c),Ai.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Ai.add(`image-bitmap:${e}`,o),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var yr=-90,Ar=1,Or=class extends Ut{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Yt(yr,Ar,e,t);s.layers=this.layers,this.add(s);let r=new Yt(yr,Ar,e,t);r.layers=this.layers,this.add(r);let a=new Yt(yr,Ar,e,t);a.layers=this.layers,this.add(a);let l=new Yt(yr,Ar,e,t);l.layers=this.layers,this.add(l);let o=new Yt(yr,Ar,e,t);o.layers=this.layers,this.add(o);let c=new Yt(yr,Ar,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,l,o]=t;for(let c of t)this.remove(c);if(e===qn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(e===wr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,l,o,c,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=v,e.setRenderTarget(n,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,f,p),e.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},Il=class extends Yt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Au="\\[\\]\\.:\\/",tg=new RegExp("["+Au+"]","g"),_u="[^"+Au+"]",ng="[^"+Au.replace("\\.","")+"]",ig=/((?:WC+[\/:])*)/.source.replace("WC",_u),sg=/(WCOD+)?/.source.replace("WCOD",ng),rg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",_u),ag=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",_u),og=new RegExp("^"+ig+sg+rg+ag+"$"),lg=["material","materials","bones","map"],sl=["__proto__","constructor","prototype"],qh=class{constructor(e,t,n){let s=n||Dt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Dt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(tg,"")}static parseTrackName(e){let t=og.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);lg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let l=r[a];if(l.name===t||l.uuid===t)return l;let o=n(l.children);if(o)return o}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ge("PropertyBinding: No target node found for track: "+this.path+".");return}if(sl.includes(n)||sl.includes(t.objectIndex)||sl.includes(s)||sl.includes(r)){Ye("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Ye("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ye("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ye("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ye("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ye("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Ye("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Ye("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;Ye("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let l=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?l=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let o=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Ye("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ye("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){Ye("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}o=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(o=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(o=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[o],this.setValue=this.SetterByBindingTypeAndVersioning[o][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Dt.Composite=qh;Dt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Dt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Dt.prototype.GetterByBindingType=[Dt.prototype._getValue_direct,Dt.prototype._getValue_array,Dt.prototype._getValue_arrayElement,Dt.prototype._getValue_toArray];Dt.prototype.SetterByBindingTypeAndVersioning=[[Dt.prototype._setValue_direct,Dt.prototype._setValue_direct_setNeedsUpdate,Dt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Dt.prototype._setValue_array,Dt.prototype._setValue_array_setNeedsUpdate,Dt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Dt.prototype._setValue_arrayElement,Dt.prototype._setValue_arrayElement_setNeedsUpdate,Dt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Dt.prototype._setValue_fromArray,Dt.prototype._setValue_fromArray_setNeedsUpdate,Dt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var V_=new Float32Array(1);var Kh=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};var Wi=cg();function cg(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let o=0;o<256;++o){let c=o-127;c<-27?(n[o]=0,n[o|256]=32768,s[o]=24,s[o|256]=24):c<-14?(n[o]=1024>>-c-14,n[o|256]=1024>>-c-14|32768,s[o]=-c-1,s[o|256]=-c-1):c<=15?(n[o]=c+15<<10,n[o|256]=c+15<<10|32768,s[o]=13,s[o|256]=13):c<128?(n[o]=31744,n[o|256]=64512,s[o]=24,s[o|256]=24):(n[o]=31744,n[o|256]=64512,s[o]=13,s[o|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),l=new Uint32Array(64);for(let o=1;o<1024;++o){let c=o<<13,u=0;for(;(c&8388608)===0;)c<<=1,u-=8388608;c&=-8388609,u+=947912704,r[o]=c|u}for(let o=1024;o<2048;++o)r[o]=939524096+(o-1024<<13);for(let o=1;o<31;++o)a[o]=o<<23;a[31]=1199570944,a[32]=2147483648;for(let o=33;o<63;++o)a[o]=2147483648+(o-32<<23);a[63]=3347054592;for(let o=1;o<64;++o)o!==32&&(l[o]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:l}}function hg(i){Math.abs(i)>65504&&Ge("DataUtils.toHalfFloat(): Value out of range."),i=ut(i,-65504,65504),Wi.floatView[0]=i;let e=Wi.uint32View[0],t=e>>23&511;return Wi.baseTable[t]+((e&8388607)>>Wi.shiftTable[t])}function ug(i){let e=i>>10;return Wi.uint32View[0]=Wi.mantissaTable[Wi.offsetTable[e]+(i&1023)]+Wi.exponentTable[e],Wi.floatView[0]}var Ti=class{static toHalfFloat(e){return hg(e)}static fromHalfFloat(e){return ug(e)}};function Mu(i,e,t,n){let s=fg(n);switch(t){case cu:return i*e;case Zs:return i*e/s.components*s.byteLength;case Ol:return i*e/s.components*s.byteLength;case ys:return i*e*2/s.components*s.byteLength;case zl:return i*e*2/s.components*s.byteLength;case Xa:return i*e*3/s.components*s.byteLength;case Ln:return i*e*4/s.components*s.byteLength;case Hl:return i*e*4/s.components*s.byteLength;case Qa:case Ya:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case qa:case Ka:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Gl:case Wl:return Math.max(i,16)*Math.max(e,8)/4;case kl:case Vl:return Math.max(i,8)*Math.max(e,8)/2;case Xl:case Ql:case ql:case Kl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Yl:case Ja:case Jl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Zl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case jl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case $l:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case ec:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case tc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case nc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case ic:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case sc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case rc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case ac:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case oc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case lc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case cc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case hc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case uc:case fc:case dc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case pc:case mc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Za:case gc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function fg(i){switch(i){case yn:case au:return{byteLength:1,components:1};case Vr:case ou:case Vt:return{byteLength:2,components:1};case Fl:case Ul:return{byteLength:2,components:4};case Wn:case Nl:case on:return{byteLength:4,components:1};case lu:case Wa:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ge("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Kp(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function pg(i){let e=new WeakMap;function t(o,c){let u=o.array,h=o.usage,f=u.byteLength,p=i.createBuffer();i.bindBuffer(c,p),i.bufferData(c,u,h),o.onUploadCallback();let x;if(u instanceof Float32Array)x=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)x=i.HALF_FLOAT;else if(u instanceof Uint16Array)x=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)x=i.SHORT;else if(u instanceof Uint32Array)x=i.UNSIGNED_INT;else if(u instanceof Int32Array)x=i.INT;else if(u instanceof Int8Array)x=i.BYTE;else if(u instanceof Uint8Array)x=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)x=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:p,type:x,bytesPerElement:u.BYTES_PER_ELEMENT,version:o.version,size:f}}function n(o,c,u){let h=c.array,f=c.updateRanges;if(i.bindBuffer(u,o),f.length===0)i.bufferSubData(u,0,h);else{f.sort(s);let p=0;for(let x=1;x<f.length;x++){let v=f[p],g=f[x];g.start<=v.start+v.count+1?v.count=Math.max(v.count,g.start+g.count-v.start):(++p,f[p]=g)}f.length=p+1;for(let x=0,v=f.length;x<v;x++){let g=f[x];i.bufferSubData(u,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o,c){return o.start-c.start}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(i.deleteBuffer(c.buffer),e.delete(o))}function l(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let u=e.get(o);if(u===void 0)e.set(o,t(o,c));else if(u.version<o.version){if(u.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,o,c),u.version=o.version}}return{get:r,remove:a,update:l}}var mg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,gg=`#ifdef USE_ALPHAHASH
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
#endif`,xg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,vg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,yg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ag=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,_g=`#ifdef USE_AOMAP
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
#endif`,Mg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Sg=`#ifdef USE_BATCHING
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
#endif`,wg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Eg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,bg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Tg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Rg=`#ifdef USE_IRIDESCENCE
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
#endif`,Cg=`#ifdef USE_BUMPMAP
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
#endif`,Pg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ig=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Dg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Lg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Bg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Ng=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Fg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Ug=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Og=`#define PI 3.141592653589793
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
} // validated`,zg=`vec3 transformedNormal = objectNormal;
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
#endif`,Hg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,kg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Gg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Vg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Wg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Xg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Qg=`#ifdef USE_ENVMAP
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
#endif`,Yg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,qg=`#ifdef USE_ENVMAP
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
#endif`,Kg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Jg=`#ifdef USE_ENVMAP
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
#endif`,Zg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,jg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,$g=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ex=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,tx=`#ifdef USE_GRADIENTMAP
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
}`,nx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ix=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,sx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,rx=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,ax=`#ifdef USE_ANISOTROPY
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
#endif`,ox=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,cx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,hx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ux=`PhysicalMaterial material;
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
#endif`,fx=`uniform sampler2D dfgLUT;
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
}`,dx=`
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
#endif`,px=`#if defined( RE_IndirectDiffuse )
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
#endif`,mx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,gx=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,xx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,vx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,yx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ax=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,_x=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Mx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Sx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,wx=`#if defined( USE_POINTS_UV )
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
#endif`,Ex=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,bx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Tx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Rx=`#if defined( USE_MORPHCOLORS )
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
#endif`,Cx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Px=`#ifdef USE_MORPHTARGETS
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
#endif`,Ix=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Dx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Lx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Bx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Nx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Fx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Ux=`#ifdef USE_NORMALMAP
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
#endif`,Ox=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,zx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Hx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,kx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Gx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Vx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Wx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Xx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Qx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Yx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,qx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Kx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Jx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Zx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,jx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,$x=`float getShadowMask() {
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
}`,ev=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,tv=`#ifdef USE_SKINNING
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
#endif`,nv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,iv=`#ifdef USE_SKINNING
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
#endif`,sv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,rv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,av=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ov=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,lv=`#ifdef USE_TRANSMISSION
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
#endif`,cv=`#ifdef USE_TRANSMISSION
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
#endif`,hv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,pv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,mv=`uniform sampler2D t2D;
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
}`,gv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xv=`uniform float backgroundBlurriness;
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
}`,vv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,yv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Av=`#include <common>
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
}`,_v=`#if DEPTH_PACKING == 3200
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
}`,Mv=`#define DISTANCE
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
}`,Sv=`#define DISTANCE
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
}`,wv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ev=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bv=`uniform float scale;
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
}`,Tv=`uniform vec3 diffuse;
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
}`,Rv=`#include <common>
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
}`,Cv=`uniform vec3 diffuse;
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
}`,Pv=`#define LAMBERT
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
}`,Iv=`#define LAMBERT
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
}`,Dv=`#define MATCAP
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
}`,Lv=`#define MATCAP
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
}`,Bv=`#define NORMAL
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
}`,Nv=`#define NORMAL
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
}`,Fv=`#define PHONG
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
}`,Uv=`#define PHONG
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
}`,Ov=`#define STANDARD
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
}`,zv=`#define STANDARD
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
}`,Hv=`#define TOON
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
}`,kv=`#define TOON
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
}`,Gv=`uniform float size;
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
}`,Vv=`uniform vec3 diffuse;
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
}`,Wv=`#include <common>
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
}`,Xv=`uniform vec3 color;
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
}`,Qv=`uniform float rotation;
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
}`,Yv=`uniform vec3 diffuse;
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
}`,it={alphahash_fragment:mg,alphahash_pars_fragment:gg,alphamap_fragment:xg,alphamap_pars_fragment:vg,alphatest_fragment:yg,alphatest_pars_fragment:Ag,aomap_fragment:_g,aomap_pars_fragment:Mg,batching_pars_vertex:Sg,batching_vertex:wg,begin_vertex:Eg,beginnormal_vertex:bg,bsdfs:Tg,iridescence_fragment:Rg,bumpmap_pars_fragment:Cg,clipping_planes_fragment:Pg,clipping_planes_pars_fragment:Ig,clipping_planes_pars_vertex:Dg,clipping_planes_vertex:Lg,color_fragment:Bg,color_pars_fragment:Ng,color_pars_vertex:Fg,color_vertex:Ug,common:Og,defaultnormal_vertex:zg,displacementmap_pars_vertex:Hg,displacementmap_vertex:kg,emissivemap_fragment:Gg,emissivemap_pars_fragment:Vg,colorspace_fragment:Wg,colorspace_pars_fragment:Xg,envmap_fragment:Qg,envmap_common_pars_fragment:Yg,envmap_pars_fragment:qg,envmap_pars_vertex:Kg,envmap_physical_pars_fragment:ax,envmap_vertex:Jg,fog_vertex:Zg,fog_pars_vertex:jg,fog_fragment:$g,fog_pars_fragment:ex,gradientmap_pars_fragment:tx,lightmap_pars_fragment:nx,lights_lambert_fragment:ix,lights_lambert_pars_fragment:sx,lights_pars_begin:rx,lights_toon_fragment:ox,lights_toon_pars_fragment:lx,lights_phong_fragment:cx,lights_phong_pars_fragment:hx,lights_physical_fragment:ux,lights_physical_pars_fragment:fx,lights_fragment_begin:dx,lights_fragment_maps:px,lights_fragment_end:mx,lightprobes_pars_fragment:gx,logdepthbuf_fragment:xx,logdepthbuf_pars_fragment:vx,logdepthbuf_pars_vertex:yx,logdepthbuf_vertex:Ax,map_fragment:_x,map_pars_fragment:Mx,map_particle_fragment:Sx,map_particle_pars_fragment:wx,metalnessmap_fragment:Ex,metalnessmap_pars_fragment:bx,morphinstance_vertex:Tx,morphcolor_vertex:Rx,morphnormal_vertex:Cx,morphtarget_pars_vertex:Px,morphtarget_vertex:Ix,normal_fragment_begin:Dx,normal_fragment_maps:Lx,normal_pars_fragment:Bx,normal_pars_vertex:Nx,normal_vertex:Fx,normalmap_pars_fragment:Ux,clearcoat_normal_fragment_begin:Ox,clearcoat_normal_fragment_maps:zx,clearcoat_pars_fragment:Hx,iridescence_pars_fragment:kx,opaque_fragment:Gx,packing:Vx,premultiplied_alpha_fragment:Wx,project_vertex:Xx,dithering_fragment:Qx,dithering_pars_fragment:Yx,roughnessmap_fragment:qx,roughnessmap_pars_fragment:Kx,shadowmap_pars_fragment:Jx,shadowmap_pars_vertex:Zx,shadowmap_vertex:jx,shadowmask_pars_fragment:$x,skinbase_vertex:ev,skinning_pars_vertex:tv,skinning_vertex:nv,skinnormal_vertex:iv,specularmap_fragment:sv,specularmap_pars_fragment:rv,tonemapping_fragment:av,tonemapping_pars_fragment:ov,transmission_fragment:lv,transmission_pars_fragment:cv,uv_pars_fragment:hv,uv_pars_vertex:uv,uv_vertex:fv,worldpos_vertex:dv,background_vert:pv,background_frag:mv,backgroundCube_vert:gv,backgroundCube_frag:xv,cube_vert:vv,cube_frag:yv,depth_vert:Av,depth_frag:_v,distance_vert:Mv,distance_frag:Sv,equirect_vert:wv,equirect_frag:Ev,linedashed_vert:bv,linedashed_frag:Tv,meshbasic_vert:Rv,meshbasic_frag:Cv,meshlambert_vert:Pv,meshlambert_frag:Iv,meshmatcap_vert:Dv,meshmatcap_frag:Lv,meshnormal_vert:Bv,meshnormal_frag:Nv,meshphong_vert:Fv,meshphong_frag:Uv,meshphysical_vert:Ov,meshphysical_frag:zv,meshtoon_vert:Hv,meshtoon_frag:kv,points_vert:Gv,points_frag:Vv,shadow_vert:Wv,shadow_frag:Xv,sprite_vert:Qv,sprite_frag:Yv},io=class extends qt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new ba(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Fr(5,5,5),r=new Zt({name:"CubemapFromEquirect",uniforms:js(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:fn,blending:Ys});r.uniforms.tEquirect.value=t;let a=new zt(s,r),l=t.minFilter;return t.minFilter===Vn&&(t.minFilter=wt),new Or(1,10,this).update(e,a),t.minFilter=l,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Ac=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Or(1,10,null),this._boxMesh=new zt(new Fr(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===es||e.mapping===xs?(this._cubemapMaterial===null&&(this._cubemapMaterial=Cp(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Rp(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Cp(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Rp(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function _c(i,e,t){return new io(i,{minFilter:Vn,generateMipmaps:e,type:Vt,colorSpace:un,depthBuffer:t})}function Yr(i,e,t){return new Zt({name:i,uniforms:e,vertexShader:it.cube_vert,fragmentShader:t,side:fn,blending:Ys,depthTest:!1,depthWrite:!1})}function Rp(i){return Yr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Cp(i){return Yr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var qv=256,Pp=256,Kv=512,Eu=class{constructor(e){this._cubeMapGenerator=new Ac(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(eo(6/r),16),qv),l=Math.min(2*a,Pp),o=2/l,c=2/a,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-o*o/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=_c(a,!1,!1),n.texture.minFilter=wt);let h=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Jv());let f=this._blurMaterial.uniforms;return f.envMap.value=h.texture,f.falloff.value=-.5/(u*u),f.level.value=Math.log2(h.width/l),f.sourceSize.value=l,f.radius.value=a>16?Math.ceil(4*u/o):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===es||e.mapping===xs?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(eo(s),Pp),Kv);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=_c(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function Jv(){return Yr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Te={common:{diffuse:{value:new ze(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new je}},envmap:{envMap:{value:null},envMapRotation:{value:new je},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new je},normalScale:{value:new Ue(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ze(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ze(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0},uvTransform:{value:new je}},sprite:{diffuse:{value:new ze(16777215)},opacity:{value:1},center:{value:new Ue(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}}},Li={basic:{uniforms:An([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.fog]),vertexShader:it.meshbasic_vert,fragmentShader:it.meshbasic_frag},lambert:{uniforms:An([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new ze(0)},envMapIntensity:{value:1}}]),vertexShader:it.meshlambert_vert,fragmentShader:it.meshlambert_frag},phong:{uniforms:An([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new ze(0)},specular:{value:new ze(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:it.meshphong_vert,fragmentShader:it.meshphong_frag},standard:{uniforms:An([Te.common,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.roughnessmap,Te.metalnessmap,Te.fog,Te.lights,{emissive:{value:new ze(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag},toon:{uniforms:An([Te.common,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.gradientmap,Te.fog,Te.lights,{emissive:{value:new ze(0)}}]),vertexShader:it.meshtoon_vert,fragmentShader:it.meshtoon_frag},matcap:{uniforms:An([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,{matcap:{value:null}}]),vertexShader:it.meshmatcap_vert,fragmentShader:it.meshmatcap_frag},points:{uniforms:An([Te.points,Te.fog]),vertexShader:it.points_vert,fragmentShader:it.points_frag},dashed:{uniforms:An([Te.common,Te.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:it.linedashed_vert,fragmentShader:it.linedashed_frag},depth:{uniforms:An([Te.common,Te.displacementmap]),vertexShader:it.depth_vert,fragmentShader:it.depth_frag},normal:{uniforms:An([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,{opacity:{value:1}}]),vertexShader:it.meshnormal_vert,fragmentShader:it.meshnormal_frag},sprite:{uniforms:An([Te.sprite,Te.fog]),vertexShader:it.sprite_vert,fragmentShader:it.sprite_frag},background:{uniforms:{uvTransform:{value:new je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:it.background_vert,fragmentShader:it.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new je}},vertexShader:it.backgroundCube_vert,fragmentShader:it.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:it.cube_vert,fragmentShader:it.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:it.equirect_vert,fragmentShader:it.equirect_frag},distance:{uniforms:An([Te.common,Te.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:it.distance_vert,fragmentShader:it.distance_frag},shadow:{uniforms:An([Te.lights,Te.fog,{color:{value:new ze(0)},opacity:{value:1}}]),vertexShader:it.shadow_vert,fragmentShader:it.shadow_frag}};Li.physical={uniforms:An([Li.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new je},clearcoatNormalScale:{value:new Ue(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new je},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new je},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new je},sheen:{value:0},sheenColor:{value:new ze(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new je},transmissionSamplerSize:{value:new Ue},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new je},attenuationDistance:{value:0},attenuationColor:{value:new ze(0)},specularColor:{value:new ze(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new je},anisotropyVector:{value:new Ue},anisotropyMap:{value:null},anisotropyMapTransform:{value:new je}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag};var vc={r:0,b:0,g:0},Zv=new We,Jp=new je;Jp.set(-1,0,0,0,1,0,0,0,1);function jv(i,e,t,n,s,r){let a=new ze(0),l=s===!0?0:1,o,c,u=null,h=0,f=null,p=new WeakMap,x=null;function v(E){let w=E.isScene===!0?E.background:null;if(w&&w.isTexture){let d=w.mapping;(d===es||d===xs||d===vs||d===Ga)&&E.backgroundBlurriness>0&&w.isPMREMTexture===!1?w=g(E):w=e.get(w)}return w}function g(E){let w=E.background,d=p.get(E);d===void 0&&(d={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){d.texture.removeEventListener("dispose",d.onTextureDispose),d.texture=null,d.renderTarget.dispose(),d.renderTarget=null}},p.set(E,d));let y=E.backgroundBlurriness;if(d.texture!==w||d.version!==w.pmremVersion||d.blurriness!==y){let I=w.image;if(!(I&&(w.isCubeTexture===!0?I.length===6&&I.includes(void 0)===!1:I.height>0)))return null;x===null&&(x=new Eu(i)),d.renderTarget=x.fromTexture(w,y,d.renderTarget),d.texture!==w&&(d.texture!==null&&d.texture.removeEventListener("dispose",d.onTextureDispose),w.addEventListener("dispose",d.onTextureDispose),d.texture=w),d.version=w.pmremVersion,d.blurriness=y}return d.renderTarget.texture}function m(E){let w=!1,d=v(E);d===null?b(a,l):d&&d.isColor&&(b(d,1),w=!0);let y=i.xr.getEnvironmentBlendMode();y==="additive"?t.buffers.color.setClear(0,0,0,1,r):y==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||w)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(E,w){let d=v(w);d&&d.isCubeTexture?(c===void 0&&(c=new zt(new Fr(1,1,1),new Zt({name:"BackgroundCubeMaterial",uniforms:js(Li.backgroundCube.uniforms),vertexShader:Li.backgroundCube.vertexShader,fragmentShader:Li.backgroundCube.fragmentShader,side:fn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(y,I,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=d,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Zv.makeRotationFromEuler(w.backgroundRotation)).transpose(),d.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Jp),c.material.toneMapped=ht.getTransfer(d.colorSpace)!==Et,(u!==d||h!==d.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=d,h=d.version,f=i.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null)):d&&d.isTexture&&(o===void 0&&(o=new zt(new Qi(2,2),new Zt({name:"BackgroundMaterial",uniforms:js(Li.background.uniforms),vertexShader:Li.background.vertexShader,fragmentShader:Li.background.fragmentShader,side:Ri,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),o.geometry.deleteAttribute("normal"),Object.defineProperty(o.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(o)),o.material.uniforms.t2D.value=d,o.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,o.material.toneMapped=ht.getTransfer(d.colorSpace)!==Et,d.matrixAutoUpdate===!0&&d.updateMatrix(),o.material.uniforms.uvTransform.value.copy(d.matrix),(u!==d||h!==d.version||f!==i.toneMapping)&&(o.material.needsUpdate=!0,u=d,h=d.version,f=i.toneMapping),o.layers.enableAll(),E.unshift(o,o.geometry,o.material,0,0,null))}function b(E,w){E.getRGB(vc,yu(i)),t.buffers.color.setClear(vc.r,vc.g,vc.b,w,r)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),o!==void 0&&(o.geometry.dispose(),o.material.dispose(),o=void 0),p=new WeakMap,x!==null&&(x.dispose(),x=null)}return{getClearColor:function(){return a},setClearColor:function(E,w=1){a.set(E),l=w,b(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(E){l=E,b(a,l)},render:m,addToRenderList:_,dispose:M}}function $v(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function l(L,z,B,O,G){let W=!1,V=h(L,O,B,z);r!==V&&(r=V,c(r.object)),W=p(L,O,B,G),W&&x(L,O,B,G),G!==null&&e.update(G,i.ELEMENT_ARRAY_BUFFER),(W||a)&&(a=!1,M(L,z,B,O),G!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(G).buffer))}function o(){return i.createVertexArray()}function c(L){return i.bindVertexArray(L)}function u(L){return i.deleteVertexArray(L)}function h(L,z,B,O){let G=O.wireframe===!0,W=n[z.id];W===void 0&&(W={},n[z.id]=W);let V=L.isInstancedMesh===!0?L.id:0,j=W[V];j===void 0&&(j={},W[V]=j);let k=j[B.id];k===void 0&&(k={},j[B.id]=k);let K=k[G];return K===void 0&&(K=f(o()),k[G]=K),K}function f(L){let z=[],B=[],O=[];for(let G=0;G<t;G++)z[G]=0,B[G]=0,O[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:B,attributeDivisors:O,object:L,attributes:{},index:null}}function p(L,z,B,O){let G=r.attributes,W=z.attributes,V=0,j=B.getAttributes();for(let k in j)if(j[k].location>=0){let oe=G[k],de=W[k];if(de===void 0&&(k==="instanceMatrix"&&L.instanceMatrix&&(de=L.instanceMatrix),k==="instanceColor"&&L.instanceColor&&(de=L.instanceColor)),oe===void 0||oe.attribute!==de||de&&oe.data!==de.data)return!0;V++}return r.attributesNum!==V||r.index!==O}function x(L,z,B,O){let G={},W=z.attributes,V=0,j=B.getAttributes();for(let k in j)if(j[k].location>=0){let oe=W[k];oe===void 0&&(k==="instanceMatrix"&&L.instanceMatrix&&(oe=L.instanceMatrix),k==="instanceColor"&&L.instanceColor&&(oe=L.instanceColor));let de={};de.attribute=oe,oe&&oe.data&&(de.data=oe.data),G[k]=de,V++}r.attributes=G,r.attributesNum=V,r.index=O}function v(){let L=r.newAttributes;for(let z=0,B=L.length;z<B;z++)L[z]=0}function g(L){m(L,0)}function m(L,z){let B=r.newAttributes,O=r.enabledAttributes,G=r.attributeDivisors;B[L]=1,O[L]===0&&(i.enableVertexAttribArray(L),O[L]=1),G[L]!==z&&(i.vertexAttribDivisor(L,z),G[L]=z)}function _(){let L=r.newAttributes,z=r.enabledAttributes;for(let B=0,O=z.length;B<O;B++)z[B]!==L[B]&&(i.disableVertexAttribArray(B),z[B]=0)}function b(L,z,B,O,G,W,V){V===!0?i.vertexAttribIPointer(L,z,B,G,W):i.vertexAttribPointer(L,z,B,O,G,W)}function M(L,z,B,O){v();let G=O.attributes,W=B.getAttributes(),V=z.defaultAttributeValues;for(let j in W){let k=W[j];if(k.location>=0){let K=G[j];if(K===void 0&&(j==="instanceMatrix"&&L.instanceMatrix&&(K=L.instanceMatrix),j==="instanceColor"&&L.instanceColor&&(K=L.instanceColor)),K!==void 0){let oe=K.normalized,de=K.itemSize,Re=e.get(K);if(Re===void 0)continue;let ee=Re.buffer,te=Re.type,le=Re.bytesPerElement,be=te===i.INT||te===i.UNSIGNED_INT||K.gpuType===Nl;if(K.isInterleavedBufferAttribute){let xe=K.data,ge=xe.isInterleavedBuffer===!0?xe.stride:xe.itemSize,De=K.offset;if(xe.isInstancedInterleavedBuffer||xe.isInstancedBufferAttribute){for(let Ce=0;Ce<k.locationSize;Ce++)m(k.location+Ce,xe.meshPerAttribute);L.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=xe.meshPerAttribute*xe.count)}else for(let Ce=0;Ce<k.locationSize;Ce++)g(k.location+Ce);i.bindBuffer(i.ARRAY_BUFFER,ee);for(let Ce=0;Ce<k.locationSize;Ce++)b(k.location+Ce,de/k.locationSize,te,oe,ge*le,(De+de/k.locationSize*Ce)*le,be)}else{if(K.isInstancedBufferAttribute){for(let xe=0;xe<k.locationSize;xe++)m(k.location+xe,K.meshPerAttribute);L.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let xe=0;xe<k.locationSize;xe++)g(k.location+xe);i.bindBuffer(i.ARRAY_BUFFER,ee);for(let xe=0;xe<k.locationSize;xe++)b(k.location+xe,de/k.locationSize,te,oe,de*le,de/k.locationSize*xe*le,be)}}else if(V!==void 0){let oe=V[j];if(oe!==void 0)switch(oe.length){case 2:i.vertexAttrib2fv(k.location,oe);break;case 3:i.vertexAttrib3fv(k.location,oe);break;case 4:i.vertexAttrib4fv(k.location,oe);break;default:i.vertexAttrib1fv(k.location,oe)}}}}_()}function E(){I();for(let L in n){let z=n[L];for(let B in z){let O=z[B];for(let G in O){let W=O[G];for(let V in W)u(W[V].object),delete W[V];delete O[G]}}delete n[L]}}function w(L){if(n[L.id]===void 0)return;let z=n[L.id];for(let B in z){let O=z[B];for(let G in O){let W=O[G];for(let V in W)u(W[V].object),delete W[V];delete O[G]}}delete n[L.id]}function d(L){for(let z in n){let B=n[z];for(let O in B){let G=B[O];if(G[L.id]===void 0)continue;let W=G[L.id];for(let V in W)u(W[V].object),delete W[V];delete G[L.id]}}}function y(L){for(let z in n){let B=n[z],O=L.isInstancedMesh===!0?L.id:0,G=B[O];if(G!==void 0){for(let W in G){let V=G[W];for(let j in V)u(V[j].object),delete V[j];delete G[W]}delete B[O],Object.keys(B).length===0&&delete n[z]}}}function I(){P(),a=!0,r!==s&&(r=s,c(r.object))}function P(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:I,resetDefaultState:P,dispose:E,releaseStatesOfGeometry:w,releaseStatesOfObject:y,releaseStatesOfProgram:d,initAttributes:v,enableAttribute:g,disableUnusedAttributes:_}}function ey(i,e,t){let n;function s(o){n=o}function r(o,c){i.drawArrays(n,o,c),t.update(c,n,1)}function a(o,c,u){u!==0&&(i.drawArraysInstanced(n,o,c,u),t.update(c,n,u))}function l(o,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,o,0,c,0,u);let f=0;for(let p=0;p<u;p++)f+=c[p];t.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=l}function ty(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let d=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(d.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(d){return!(d!==Ln&&n.convert(d)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(d){let y=d===Vt&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(d!==yn&&d!==on&&!y&&n.convert(d)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function o(d){if(d==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";d="mediump"}return d==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=o(c);u!==c&&(Ge("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&Ge("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&Ge("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:o,textureFormatReadable:a,textureTypeReadable:l,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:h,maxTextures:p,maxVertexTextures:x,maxTextureSize:v,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:_,maxVaryings:b,maxFragmentUniforms:M,maxSamples:E,samples:w}}function ny(i){let e=this,t=null,n=0,s=!1,r=!1,a=new On,l=new je,o={value:null,needsUpdate:!1};this.uniform=o,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let p=h.length!==0||f||n!==0||s;return s=f,n=h.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,p){let x=h.clippingPlanes,v=h.clipIntersection,g=h.clipShadows,m=i.get(h);if(!s||x===null||x.length===0||r&&!g)r?u(null):c();else{let _=r?0:n,b=_*4,M=m.clippingState||null;o.value=M,M=u(x,f,b,p);for(let E=0;E!==b;++E)M[E]=t[E];m.clippingState=M,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function c(){o.value!==t&&(o.value=t,o.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,f,p,x){let v=h!==null?h.length:0,g=null;if(v!==0){if(g=o.value,x!==!0||g===null){let m=p+v*4,_=f.matrixWorldInverse;l.getNormalMatrix(_),(g===null||g.length<m)&&(g=new Float32Array(m));for(let b=0,M=p;b!==v;++b,M+=4)a.copy(h[b]).applyMatrix4(_,l),a.normal.toArray(g,M),g[M+3]=a.constant}o.value=g,o.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,g}}var Ip=256,iy=3,sy=20,Zp=256,jp=16,ry=3,ay=new F,oy=new ze,Mc=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Ac(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:l=ay}=r,o=this._renderer;this._setSize(a);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let h=o.autoClear,f=o.autoClearColor,p=o.autoClearDepth,x=o.autoClearStencil,v=e.background;o.autoClear=!0,o.autoClearColor=!0,o.autoClearDepth=!0,o.autoClearStencil=!0,v===null&&(e.background=o.getClearColor(oy));let g=new Or(n,s,u);return g.position.copy(l),g.update(o,e),o.autoClear=h,o.autoClearColor=f,o.autoClearDepth=p,o.autoClearStencil=x,e.background=v,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Ip,eo(e))}_fromTexture(e,t){e.mapping===es||e.mapping===xs?this._setSize(e.image.length===0?Ip:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=_c(e,!1,!1),n=Math.log2(e)-iy;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=_c(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=ly(),this._integrationMaterial=cy());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/jp);for(let a=0;a<=n;a++){let l=i.lodToRoughness(a,n);if(a>n-ry)r.roughness.value=l,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let o=l>0?Math.log2(t)+.5*Math.log2(6/(Zp*Math.pow(l,4)))+.5:0;s.roughness.value=l,s.lodBias.value=o,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=hy());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function ly(){return Yr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Zp}u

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
	`)}function cy(){return Yr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:jp}},`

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
	`)}function hy(){return Yr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${sy}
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
	`)}function uy(i){let e=new WeakMap,t=new WeakMap,n=null;function s(f,p=!1){return f==null?null:p?a(f):r(f)}function r(f){if(f&&f.isTexture){let p=f.mapping;if(p===vs||p===Ga)if(e.has(f)){let x=e.get(f).texture;return l(x,f.mapping)}else{let x=f.image;if(x&&x.height>0){let v=new io(x.height);return v.fromEquirectangularTexture(i,f),e.set(f,v),f.addEventListener("dispose",c),l(v.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let p=f.mapping,x=p===vs||p===Ga,v=p===es||p===xs;if(x||v){let g=t.get(f),m=g!==void 0?g.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==m)return n===null&&(n=new Mc(i)),g=x?n.fromEquirectangular(f,g):n.fromCubemap(f,g),g.texture.pmremVersion=f.pmremVersion,t.set(f,g),g.texture;if(g!==void 0)return g.texture;{let _=f.image;return x&&_&&_.height>0||v&&_&&o(_)?(n===null&&(n=new Mc(i)),g=x?n.fromEquirectangular(f):n.fromCubemap(f),g.texture.pmremVersion=f.pmremVersion,t.set(f,g),f.addEventListener("dispose",u),g.texture):null}}}return f}function l(f,p){return p===vs?f.mapping=es:p===Ga&&(f.mapping=xs),f}function o(f){let p=0,x=6;for(let v=0;v<x;v++)f[v]!==void 0&&p++;return p===x}function c(f){let p=f.target;p.removeEventListener("dispose",c);let x=e.get(p);x!==void 0&&(e.delete(p),x.dispose())}function u(f){let p=f.target;p.removeEventListener("dispose",u);let x=t.get(p);x!==void 0&&(t.delete(p),x.dispose())}function h(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:h}}function fy(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Kn("WebGLRenderer: "+n+" extension not supported."),s}}}function dy(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(x=>delete s[x]);function l(x){o(x.target)}function o(x){x.index!==null&&e.remove(x.index);for(let g in x.attributes)e.remove(x.attributes[g]);x.removeEventListener("dispose",l),delete s[x.id],a.unregister(x);let v=r.get(x);v&&(e.remove(v),r.delete(x)),n.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,t.memory.geometries--}function c(x,v){return s[v.id]!==void 0||(v.addEventListener("dispose",l),s[v.id]=new WeakRef(v),a.register(v,v.id,v),t.memory.geometries++),v}function u(x){let v=x.attributes;for(let g in v)e.update(v[g],i.ARRAY_BUFFER)}function h(x){let v=x.index,g=x.attributes.position,m=0;if(g===void 0)return;let _=v!==null?v.count:g.count-1,b=g.count>=65535?Pr:Cr,M=new b(Math.ceil(_/3)*6,1),E=M.array;if(v!==null){let d=v.array;m=v.version;for(let y=0,I=0;y<_;y+=3){let P=d[y+0],L=d[y+1],z=d[y+2];E[I++]=P,E[I++]=L,E[I++]=L,E[I++]=z,E[I++]=z,E[I++]=P}}else{m=g.version;for(let d=0,y=0;d<_;d+=3){let I=d+0,P=d+1,L=d+2;E[y++]=I,E[y++]=P,E[y++]=P,E[y++]=L,E[y++]=L,E[y++]=I}}M.version=m;let w=r.get(x);w&&e.remove(w),r.set(x,M)}function f(x){let v=r.get(x);if(v){let g=x.index;g!==null&&v.version<g.version&&h(x)}else h(x);return r.get(x)}function p(){for(let x in s){let v=s[x].deref();v!==void 0&&o(v)}}return{get:c,update:u,getWireframeAttribute:f,dispose:p}}function py(i,e,t){let n;function s(h){n=h}let r,a;function l(h){r=h.type,a=h.bytesPerElement}function o(h,f){i.drawElements(n,f,r,h*a),t.update(f,n,1)}function c(h,f,p){p!==0&&(i.drawElementsInstanced(n,f,r,h*a,p),t.update(f,n,p))}function u(h,f,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,h,0,p);let v=0;for(let g=0;g<p;g++)v+=f[g];t.update(v,n,1)}this.setMode=s,this.setIndex=l,this.render=o,this.renderInstances=c,this.renderMultiDraw=u}function my(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,l){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=l*(r/3);break;case i.LINES:t.lines+=l*(r/2);break;case i.LINE_STRIP:t.lines+=l*(r-1);break;case i.LINE_LOOP:t.lines+=l*r;break;case i.POINTS:t.points+=l*r;break;default:Ye("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function gy(i,e,t){let n=new WeakMap,s=new nt;function r(a,l,o){let c=a.morphTargetInfluences,u=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,h=u!==void 0?u.length:0,f=n.get(l);if(f===void 0||f.count!==h){let I=function(){d.dispose(),n.delete(l),l.removeEventListener("dispose",I)};f!==void 0&&f.texture.dispose();let p=l.morphAttributes.position!==void 0,x=l.morphAttributes.normal!==void 0,v=l.morphAttributes.color!==void 0,g=l.morphAttributes.position||[],m=l.morphAttributes.normal||[],_=l.morphAttributes.color||[],b=0;p===!0&&(b=1),x===!0&&(b=2),v===!0&&(b=3);let M=l.attributes.position.count*b,E=1;M>e.maxTextureSize&&(E=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let w=new Float32Array(M*E*4*h),d=new ya(w,M,E,h);d.type=on,d.needsUpdate=!0;let y=b*4;for(let P=0;P<h;P++){let L=g[P],z=m[P],B=_[P],O=M*E*4*P;for(let G=0;G<L.count;G++){let W=G*y;p===!0&&(s.fromBufferAttribute(L,G),w[O+W+0]=s.x,w[O+W+1]=s.y,w[O+W+2]=s.z,w[O+W+3]=0),x===!0&&(s.fromBufferAttribute(z,G),w[O+W+4]=s.x,w[O+W+5]=s.y,w[O+W+6]=s.z,w[O+W+7]=0),v===!0&&(s.fromBufferAttribute(B,G),w[O+W+8]=s.x,w[O+W+9]=s.y,w[O+W+10]=s.z,w[O+W+11]=B.itemSize===4?s.w:1)}}f={count:h,texture:d,size:new Ue(M,E)},n.set(l,f),l.addEventListener("dispose",I)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)o.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let p=0;for(let v=0;v<c.length;v++)p+=c[v];let x=l.morphTargetsRelative?1:1-p;o.getUniforms().setValue(i,"morphTargetBaseInfluence",x),o.getUniforms().setValue(i,"morphTargetInfluences",c)}o.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),o.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function xy(i,e,t,n,s){let r=new WeakMap;function a(c){let u=s.render.frame,h=c.geometry,f=e.get(c,h);if(r.get(f)!==u&&(e.update(f),r.set(f,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),r.get(c)!==u&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==u&&(p.update(),r.set(p,u))}return f}function l(){r=new WeakMap}function o(c){let u=c.target;u.removeEventListener("dispose",o),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:l}}var vy={[$h]:"LINEAR_TONE_MAPPING",[eu]:"REINHARD_TONE_MAPPING",[tu]:"CINEON_TONE_MAPPING",[ka]:"ACES_FILMIC_TONE_MAPPING",[iu]:"AGX_TONE_MAPPING",[su]:"NEUTRAL_TONE_MAPPING",[nu]:"CUSTOM_TONE_MAPPING"};function yy(i,e,t,n,s,r){let a=new qt(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,o=null,c=null,u=new St;u.setAttribute("position",new xt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new xt([0,2,0,0,2,0],2));let h=new _l({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new zt(u,h),p=new Zi(-1,1,1,-1,0,1),x=null,v=null,g=!1,m,_=null,b=[],M=!1,E=performance.now();this.setSize=function(w,d){a.setSize(w,d),l!==null&&l.setSize(w,d),o!==null&&o.setSize(w,d);for(let y=0;y<b.length;y++){let I=b[y];I.setSize&&I.setSize(w,d)}},this.setEffects=function(w){b=w,M=b.length>0&&b[0].isRenderPass===!0;let d=a.width,y=a.height;b.length>0&&l===null&&(l=new qt(d,y,{type:Vt,depthBuffer:!1,stencilBuffer:!1}),o=new qt(d,y,{type:Vt,depthBuffer:!1,stencilBuffer:!1}));let I=s===!0&&b.some(P=>P.needsDepthTexture===!0);I!==(a.depthTexture!==null)&&(I===!0&&c===null&&(c=new ci(d,y),r===!0&&(c.format=Pi,c.type=Js)),a.dispose(),a.depthTexture=I?c:null,a.resolveDepthBuffer=I,a.storeMultisampledDepthBuffer=I);for(let P=0;P<b.length;P++){let L=b[P];L.setSize&&L.setSize(d,y),I&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(c)}},this.begin=function(w,d){if(g||w.toneMapping===Ci&&b.length===0)return!1;if(_=d,d!==null){let y=d.width,I=d.height;(a.width!==y||a.height!==I)&&this.setSize(y,I)}return M===!1&&w.setRenderTarget(a),m=w.toneMapping,w.toneMapping=Ci,!0},this.hasRenderPass=function(){return M},this.end=function(w){w.toneMapping=m,g=!0;let d=performance.now(),y=(d-E)/1e3;E=d;let I=a,P=l;for(let L=0;L<b.length;L++){let z=b[L];z.enabled!==!1&&(z.render(w,P,I,y),z.needsSwap!==!1&&(I=P,P=P===l?o:l))}if(x!==w.outputColorSpace||v!==w.toneMapping){x=w.outputColorSpace,v=w.toneMapping,h.defines={},ht.getTransfer(x)===Et&&(h.defines.SRGB_TRANSFER="");let L=vy[v];L&&(h.defines[L]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=I.texture,w.setRenderTarget(_),w.render(f,p),_=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),l!==null&&l.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),u.dispose(),h.dispose()}}var $p=new sn,em=new ci(1,1),tm=new Ta(1),nm=new ya,im=new gl,sm=new ba,Dp=[],Lp=[],Bp=new Float32Array(16),Np=new Float32Array(9),Fp=new Float32Array(4);function qr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Dp[s];if(r===void 0&&(r=new Float32Array(s),Dp[s]=r),e!==0){n.toArray(r,0);for(let a=1,l=0;a!==e;++a)l+=t,i[a].toArray(r,l)}return r}function jt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function $t(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function wc(i,e){let t=Lp[e];t===void 0&&(t=new Int32Array(e),Lp[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Ay(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function _y(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;i.uniform2fv(this.addr,e),$t(t,e)}}function My(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(jt(t,e))return;i.uniform3fv(this.addr,e),$t(t,e)}}function Sy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;i.uniform4fv(this.addr,e),$t(t,e)}}function wy(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(jt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),$t(t,e)}else{if(jt(t,n))return;Fp.set(n),i.uniformMatrix2fv(this.addr,!1,Fp),$t(t,n)}}function Ey(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(jt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),$t(t,e)}else{if(jt(t,n))return;Np.set(n),i.uniformMatrix3fv(this.addr,!1,Np),$t(t,n)}}function by(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(jt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),$t(t,e)}else{if(jt(t,n))return;Bp.set(n),i.uniformMatrix4fv(this.addr,!1,Bp),$t(t,n)}}function Ty(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Ry(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;i.uniform2iv(this.addr,e),$t(t,e)}}function Cy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(jt(t,e))return;i.uniform3iv(this.addr,e),$t(t,e)}}function Py(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;i.uniform4iv(this.addr,e),$t(t,e)}}function Iy(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Dy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;i.uniform2uiv(this.addr,e),$t(t,e)}}function Ly(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(jt(t,e))return;i.uniform3uiv(this.addr,e),$t(t,e)}}function By(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;i.uniform4uiv(this.addr,e),$t(t,e)}}function Ec(i){return i.version===0&&(i.compareFunction=du,i.needsUpdate=!0),i}function Ny(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Ec(em):r=$p,t.setTexture2D(e||r,s)}function Fy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||im,s)}function Uy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Ec(tm):r=sm,t.setTextureCube(e||r,s)}function Oy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||nm,s)}function zy(i){switch(i){case 5126:return Ay;case 35664:return _y;case 35665:return My;case 35666:return Sy;case 35674:return wy;case 35675:return Ey;case 35676:return by;case 5124:case 35670:return Ty;case 35667:case 35671:return Ry;case 35668:case 35672:return Cy;case 35669:case 35673:return Py;case 5125:return Iy;case 36294:return Dy;case 36295:return Ly;case 36296:return By;case 35678:case 36198:case 36298:case 36306:case 35682:return Ny;case 35679:case 36299:case 36307:return Fy;case 35680:case 36300:case 36308:case 36293:return Uy;case 36289:case 36303:case 36311:case 36292:return Oy}}function Hy(i,e){i.uniform1fv(this.addr,e)}function ky(i,e){let t=qr(e,this.size,2);i.uniform2fv(this.addr,t)}function Gy(i,e){let t=qr(e,this.size,3);i.uniform3fv(this.addr,t)}function Vy(i,e){let t=qr(e,this.size,4);i.uniform4fv(this.addr,t)}function Wy(i,e){let t=qr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Xy(i,e){let t=qr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Qy(i,e){let t=qr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Yy(i,e){i.uniform1iv(this.addr,e)}function qy(i,e){i.uniform2iv(this.addr,e)}function Ky(i,e){i.uniform3iv(this.addr,e)}function Jy(i,e){i.uniform4iv(this.addr,e)}function Zy(i,e){i.uniform1uiv(this.addr,e)}function jy(i,e){i.uniform2uiv(this.addr,e)}function $y(i,e){i.uniform3uiv(this.addr,e)}function eA(i,e){i.uniform4uiv(this.addr,e)}function tA(i,e,t){let n=this.cache,s=e.length,r=wc(t,s);jt(n,r)||(i.uniform1iv(this.addr,r),$t(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Ec(em):a=$p;for(let l=0;l!==s;++l)t.setTexture2D(e[l]||a,r[l])}function nA(i,e,t){let n=this.cache,s=e.length,r=wc(t,s);jt(n,r)||(i.uniform1iv(this.addr,r),$t(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||im,r[a])}function iA(i,e,t){let n=this.cache,s=e.length,r=wc(t,s);jt(n,r)||(i.uniform1iv(this.addr,r),$t(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Ec(tm):a=sm;for(let l=0;l!==s;++l)t.setTextureCube(e[l]||a,r[l])}function sA(i,e,t){let n=this.cache,s=e.length,r=wc(t,s);jt(n,r)||(i.uniform1iv(this.addr,r),$t(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||nm,r[a])}function rA(i){switch(i){case 5126:return Hy;case 35664:return ky;case 35665:return Gy;case 35666:return Vy;case 35674:return Wy;case 35675:return Xy;case 35676:return Qy;case 5124:case 35670:return Yy;case 35667:case 35671:return qy;case 35668:case 35672:return Ky;case 35669:case 35673:return Jy;case 5125:return Zy;case 36294:return jy;case 36295:return $y;case 36296:return eA;case 35678:case 36198:case 36298:case 36306:case 35682:return tA;case 35679:case 36299:case 36307:return nA;case 35680:case 36300:case 36308:case 36293:return iA;case 36289:case 36303:case 36311:case 36292:return sA}}var bu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=zy(t.type)}},Tu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=rA(t.type)}},Ru=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let l=s[r];l.setValue(e,t[l.id],n)}}},Su=/(\w+)(\])?(\[|\.)?/g;function Up(i,e){i.seq.push(e),i.map[e.id]=e}function aA(i,e,t){let n=i.name,s=n.length;for(Su.lastIndex=0;;){let r=Su.exec(n),a=Su.lastIndex,l=r[1],o=r[2]==="]",c=r[3];if(o&&(l=l|0),c===void 0||c==="["&&a+2===s){Up(t,c===void 0?new bu(l,i,e):new Tu(l,i,e));break}else{let h=t.map[l];h===void 0&&(h=new Ru(l),Up(t,h)),t=h}}}var Qr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let l=e.getActiveUniform(t,a),o=e.getUniformLocation(t,l.name);aA(l,o,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let l=t[r],o=n[l.id];o.needsUpdate!==!1&&l.setValue(e,o.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Op(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var oA=37297,lA=0;function cA(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let l=a+1;n.push(`${l===e?">":" "} ${l}: ${t[a]}`)}return n.join(`
`)}var zp=new je;function hA(i){ht._getMatrix(zp,ht.workingColorSpace,i);let e=`mat3( ${zp.elements.map(t=>t.toFixed(4))} )`;switch(ht.getTransfer(i)){case xa:return[e,"LinearTransferOETF"];case Et:return[e,"sRGBTransferOETF"];default:return Ge("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Hp(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let l=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+cA(i.getShaderSource(e),l)}else return r}function uA(i,e){let t=hA(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var fA={[$h]:"Linear",[eu]:"Reinhard",[tu]:"Cineon",[ka]:"ACESFilmic",[iu]:"AgX",[su]:"Neutral",[nu]:"Custom"};function dA(i,e){let t=fA[e];return t===void 0?(Ge("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var yc=new F;function pA(){ht.getLuminanceCoefficients(yc);let i=yc.x.toFixed(4),e=yc.y.toFixed(4),t=yc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function mA(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(no).join(`
`)}function gA(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function xA(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,l=1;r.type===i.FLOAT_MAT2&&(l=2),r.type===i.FLOAT_MAT3&&(l=3),r.type===i.FLOAT_MAT4&&(l=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:l}}return t}function no(i){return i!==""}function kp(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Gp(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var vA=/^[ \t]*#include +<([\w\d./]+)>/gm;function Cu(i){return i.replace(vA,yA)}function yA(i,e){let t=it[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Cu(t)}var AA=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Vp(i){return i.replace(AA,_A)}function _A(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Wp(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var MA={[Qs]:"SHADOWMAP_TYPE_PCF",[zr]:"SHADOWMAP_TYPE_VSM"};function SA(i){return MA[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var wA={[xs]:"ENVMAP_MODE_REFRACTION"};function EA(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":wA[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var bA={[Ll]:"ENVMAP_BLENDING_MULTIPLY",[lp]:"ENVMAP_BLENDING_MIX",[cp]:"ENVMAP_BLENDING_ADD"};function TA(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":bA[i.combine]||"ENVMAP_BLENDING_NONE"}function RA(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,l=t.fragmentShader,o=SA(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=EA(t),h=TA(t),f=mA(t),p=gA(r),x=s.createProgram(),v,g,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(no).join(`
`),v.length>0&&(v+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(no).join(`
`),g.length>0&&(g+=`
`)):(v=[Wp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+o:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(no).join(`
`),g=[Wp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+o:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ci?"#define TONE_MAPPING":"",t.toneMapping!==Ci?it.tonemapping_pars_fragment:"",t.toneMapping!==Ci?dA("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",it.colorspace_pars_fragment,uA("linearToOutputTexel",t.outputColorSpace),pA(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(no).join(`
`)),a=Cu(a),a=kp(a,t),a=Gp(a,t),l=Cu(l),l=kp(l,t),l=Gp(l,t),a=Vp(a),l=Vp(l),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,v=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,g=["#define varying in",t.glslVersion===mu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===mu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let _=m+v+a,b=m+g+l,M=Op(s,s.VERTEX_SHADER,_),E=Op(s,s.FRAGMENT_SHADER,b);s.attachShader(x,M),s.attachShader(x,E),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function w(P){if(i.debug.checkShaderErrors){let L=s.getProgramInfoLog(x)||"",z=s.getShaderInfoLog(M)||"",B=s.getShaderInfoLog(E)||"",O=L.trim(),G=z.trim(),W=B.trim(),V=!0,j=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(V=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,M,E);else{let k=Hp(s,M,"vertex"),K=Hp(s,E,"fragment");Ye("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+O+`
`+k+`
`+K)}else O!==""?Ge("WebGLProgram: Program Info Log:",O):(G===""||W==="")&&(j=!1);j&&(P.diagnostics={runnable:V,programLog:O,vertexShader:{log:G,prefix:v},fragmentShader:{log:W,prefix:g}})}s.deleteShader(M),s.deleteShader(E),d=new Qr(s,x),y=xA(s,x)}let d;this.getUniforms=function(){return d===void 0&&w(this),d};let y;this.getAttributes=function(){return y===void 0&&w(this),y};let I=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(x,oA)),I},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=lA++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=M,this.fragmentShader=E,this}var CA=0,Pu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Iu(e),t.set(e,n)),n}},Iu=class{constructor(e){this.id=CA++,this.code=e,this.usedTimes=0}};function PA(i){return i===ys||i===Ja||i===Za}function IA(i,e,t,n,s,r){let a=new Aa,l=new Pu,o=new Set,c=[],u=new Map,h=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(d){return o.add(d),d===0?"uv":`uv${d}`}function x(d,y,I,P,L,z){let B=P.fog,O=L.geometry,G=d.isMeshStandardMaterial||d.isMeshLambertMaterial||d.isMeshPhongMaterial?P.environment:null,W=d.isMeshStandardMaterial||d.isMeshLambertMaterial&&!d.envMap||d.isMeshPhongMaterial&&!d.envMap,V=e.get(d.envMap||G,W),j=f[d.type],k=n.precision;d.precision!==null&&(k=n.getMaxPrecision(d.precision),k!==d.precision&&Ge("WebGLProgram.getParameters:",d.precision,"not supported, using",k,"instead."));let K=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,oe=K!==void 0?K.length:0,de=0;O.morphAttributes.position!==void 0&&(de=1),O.morphAttributes.normal!==void 0&&(de=2),O.morphAttributes.color!==void 0&&(de=3);let Re,ee,te,le;if(j){let Ee=Li[j];Re=Ee.vertexShader,ee=Ee.fragmentShader}else{Re=d.vertexShader,ee=d.fragmentShader;let Ee=l.getVertexShaderStage(d),ot=l.getFragmentShaderStage(d);l.update(d,Ee,ot),te=Ee.id,le=ot.id}let be=i.getRenderTarget(),xe=i.state.buffers.depth.getReversed(),ge=L.isInstancedMesh===!0,De=L.isBatchedMesh===!0,Ce=!!d.map,ke=!!d.matcap,$e=!!V,Xe=$e&&V.isPMREMTexture===!0,vt=!!d.aoMap,Qe=!!d.lightMap,Nt=!!d.bumpMap&&d.wireframe===!1,ct=!!d.normalMap,qe=!!d.displacementMap,pt=!!d.emissiveMap,yt=!!d.metalnessMap,Pt=!!d.roughnessMap,H=d.anisotropy>0,R=d.clearcoat>0,Q=d.diffuseRoughness>0,re=d.dispersion>0,ve=d.retroreflectivity>0,J=d.iridescence>0,Be=d.sheen>0,me=d.transmission>0,X=H&&!!d.anisotropyMap,C=R&&!!d.clearcoatMap,S=R&&!!d.clearcoatNormalMap,N=R&&!!d.clearcoatRoughnessMap,ae=Q&&!!d.diffuseRoughnessMap,$=J&&!!d.iridescenceMap,ue=J&&!!d.iridescenceThicknessMap,he=Be&&!!d.sheenColorMap,ne=Be&&!!d.sheenRoughnessMap,se=!!d.specularMap,Ae=!!d.specularColorMap,Le=!!d.specularIntensityMap,D=me&&!!d.transmissionMap,ie=me&&!!d.thicknessMap,fe=!!d.gradientMap,ye=!!d.alphaMap,Se=d.alphaTest>0,we=!!d.alphaHash,Ke=!!d.extensions,pe=Ci;d.toneMapped&&(be===null||be.isXRRenderTarget===!0)&&(pe=i.toneMapping);let st=Xe?V.isCompressedCubeTexture?V.image[0].mipmaps:V.mipmaps:null,He={shaderID:j,shaderType:d.type,shaderName:d.name,vertexShader:Re,fragmentShader:ee,defines:d.defines,customVertexShaderID:te,customFragmentShaderID:le,isRawShaderMaterial:d.isRawShaderMaterial===!0,glslVersion:d.glslVersion,precision:k,batching:De,batchingColor:De&&L._colorsTexture!==null,instancing:ge,instancingColor:ge&&L.instanceColor!==null,instancingMorph:ge&&L.morphTexture!==null,outputColorSpace:be===null?i.outputColorSpace:be.isXRRenderTarget===!0?be.texture.colorSpace:ht.workingColorSpace,alphaToCoverage:!!d.alphaToCoverage,map:Ce,matcap:ke,envMap:$e,envMapMode:$e&&V.mapping,envMapPMREM:Xe,envMapMaxLod:Xe?st.length-1:null,envMapSize:Xe?st[0].width:null,aoMap:vt,lightMap:Qe,bumpMap:Nt,normalMap:ct,displacementMap:qe,emissiveMap:pt,normalMapObjectSpace:ct&&d.normalMapType===dp,normalMapTangentSpace:ct&&d.normalMapType===$a,packedNormalMap:ct&&d.normalMapType===$a&&PA(d.normalMap.format),metalnessMap:yt,roughnessMap:Pt,anisotropy:H,anisotropyMap:X,clearcoat:R,clearcoatMap:C,clearcoatNormalMap:S,clearcoatRoughnessMap:N,diffuseRoughness:Q,diffuseRoughnessMap:ae,dispersion:re,retroreflection:ve,iridescence:J,iridescenceMap:$,iridescenceThicknessMap:ue,sheen:Be,sheenColorMap:he,sheenRoughnessMap:ne,specularMap:se,specularColorMap:Ae,specularIntensityMap:Le,transmission:me,transmissionMap:D,thicknessMap:ie,gradientMap:fe,opaque:d.transparent===!1&&d.blending===Hr&&d.alphaToCoverage===!1,alphaMap:ye,alphaTest:Se,alphaHash:we,combine:d.combine,mapUv:Ce&&p(d.map.channel),aoMapUv:vt&&p(d.aoMap.channel),lightMapUv:Qe&&p(d.lightMap.channel),bumpMapUv:Nt&&p(d.bumpMap.channel),normalMapUv:ct&&p(d.normalMap.channel),displacementMapUv:qe&&p(d.displacementMap.channel),emissiveMapUv:pt&&p(d.emissiveMap.channel),metalnessMapUv:yt&&p(d.metalnessMap.channel),roughnessMapUv:Pt&&p(d.roughnessMap.channel),anisotropyMapUv:X&&p(d.anisotropyMap.channel),clearcoatMapUv:C&&p(d.clearcoatMap.channel),clearcoatNormalMapUv:S&&p(d.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:N&&p(d.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ae&&p(d.diffuseRoughnessMap.channel),iridescenceMapUv:$&&p(d.iridescenceMap.channel),iridescenceThicknessMapUv:ue&&p(d.iridescenceThicknessMap.channel),sheenColorMapUv:he&&p(d.sheenColorMap.channel),sheenRoughnessMapUv:ne&&p(d.sheenRoughnessMap.channel),specularMapUv:se&&p(d.specularMap.channel),specularColorMapUv:Ae&&p(d.specularColorMap.channel),specularIntensityMapUv:Le&&p(d.specularIntensityMap.channel),transmissionMapUv:D&&p(d.transmissionMap.channel),thicknessMapUv:ie&&p(d.thicknessMap.channel),alphaMapUv:ye&&p(d.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(ct||H),vertexNormals:!!O.attributes.normal,vertexColors:d.vertexColors,vertexAlphas:d.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!O.attributes.uv&&(Ce||ye),fog:!!B,useFog:d.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:d.wireframe===!1&&(d.flatShading===!0||O.attributes.normal===void 0&&ct===!1&&(d.isMeshLambertMaterial||d.isMeshPhongMaterial||d.isMeshStandardMaterial||d.isMeshPhysicalMaterial)),sizeAttenuation:d.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:xe,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:O.attributes.position!==void 0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:oe,morphTextureStride:de,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbeGrids:z.filter(Ee=>Ee.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:d.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:pe,decodeVideoTexture:Ce&&d.map.isVideoTexture===!0&&ht.getTransfer(d.map.colorSpace)===Et,decodeVideoTextureEmissive:pt&&d.emissiveMap.isVideoTexture===!0&&ht.getTransfer(d.emissiveMap.colorSpace)===Et,premultipliedAlpha:d.premultipliedAlpha,doubleSided:d.side===Ot,flipSided:d.side===fn,useDepthPacking:d.depthPacking>=0,depthPacking:d.depthPacking||0,index0AttributeName:d.index0AttributeName,extensionClipCullDistance:Ke&&d.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ke&&d.extensions.multiDraw===!0||De)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:d.customProgramCacheKey()};return He.vertexUv1s=o.has(1),He.vertexUv2s=o.has(2),He.vertexUv3s=o.has(3),o.clear(),He}function v(d){let y=[];if(d.shaderID?y.push(d.shaderID):(y.push(d.customVertexShaderID),y.push(d.customFragmentShaderID)),d.defines!==void 0)for(let I in d.defines)y.push(I),y.push(d.defines[I]);return d.isRawShaderMaterial===!1&&(g(y,d),m(y,d)),y.push(d.customProgramCacheKey),y.join()}function g(d,y){d.push(y.precision),d.push(y.outputColorSpace),d.push(y.envMapMode),d.push(y.envMapPMREM),d.push(y.envMapMaxLod),d.push(y.envMapSize),d.push(y.mapUv),d.push(y.alphaMapUv),d.push(y.lightMapUv),d.push(y.aoMapUv),d.push(y.bumpMapUv),d.push(y.normalMapUv),d.push(y.displacementMapUv),d.push(y.emissiveMapUv),d.push(y.metalnessMapUv),d.push(y.roughnessMapUv),d.push(y.anisotropyMapUv),d.push(y.clearcoatMapUv),d.push(y.clearcoatNormalMapUv),d.push(y.clearcoatRoughnessMapUv),d.push(y.diffuseRoughnessMapUv),d.push(y.iridescenceMapUv),d.push(y.iridescenceThicknessMapUv),d.push(y.sheenColorMapUv),d.push(y.sheenRoughnessMapUv),d.push(y.specularMapUv),d.push(y.specularColorMapUv),d.push(y.specularIntensityMapUv),d.push(y.transmissionMapUv),d.push(y.thicknessMapUv),d.push(y.combine),d.push(y.fogExp2),d.push(y.sizeAttenuation),d.push(y.morphTargetsCount),d.push(y.numSunLights),d.push(y.numDirLights),d.push(y.numPointLights),d.push(y.numSpotLights),d.push(y.numSpotLightMaps),d.push(y.numHemiLights),d.push(y.numRectAreaLights),d.push(y.numSunLightShadows),d.push(y.numDirLightShadows),d.push(y.numPointLightShadows),d.push(y.numSpotLightShadows),d.push(y.numSpotLightShadowsWithMaps),d.push(y.numLightProbeGrids),d.push(y.shadowMapType),d.push(y.toneMapping),d.push(y.numClippingPlanes),d.push(y.numClipIntersection),d.push(y.depthPacking)}function m(d,y){a.disableAll(),y.instancing&&a.enable(0),y.instancingColor&&a.enable(1),y.instancingMorph&&a.enable(2),y.matcap&&a.enable(3),y.envMap&&a.enable(4),y.normalMapObjectSpace&&a.enable(5),y.normalMapTangentSpace&&a.enable(6),y.clearcoat&&a.enable(7),y.iridescence&&a.enable(8),y.alphaTest&&a.enable(9),y.vertexColors&&a.enable(10),y.vertexAlphas&&a.enable(11),y.vertexUv1s&&a.enable(12),y.vertexUv2s&&a.enable(13),y.vertexUv3s&&a.enable(14),y.vertexTangents&&a.enable(15),y.anisotropy&&a.enable(16),y.alphaHash&&a.enable(17),y.batching&&a.enable(18),y.dispersion&&a.enable(19),y.retroreflection&&a.enable(24),y.diffuseRoughness&&a.enable(25),y.batchingColor&&a.enable(20),y.gradientMap&&a.enable(21),y.packedNormalMap&&a.enable(22),y.vertexNormals&&a.enable(23),d.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),y.numLightProbeGrids>0&&a.enable(22),y.hasPositionAttribute&&a.enable(23),d.push(a.mask)}function _(d){let y=f[d.type],I;if(y){let P=Li[y];I=Ep.clone(P.uniforms)}else I=d.uniforms;return I}function b(d,y){let I=u.get(y);return I!==void 0?++I.usedTimes:(I=new RA(i,y,d,s),c.push(I),u.set(y,I)),I}function M(d){if(--d.usedTimes===0){let y=c.indexOf(d);c[y]=c[c.length-1],c.pop(),u.delete(d.cacheKey),d.destroy()}}function E(d){l.remove(d)}function w(){l.dispose()}return{getParameters:x,getProgramCacheKey:v,getUniforms:_,acquireProgram:b,releaseProgram:M,releaseShaderCache:E,programs:c,dispose:w}}function DA(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let l=i.get(a);return l===void 0&&(l={},i.set(a,l)),l}function n(a){i.delete(a)}function s(a,l,o){i.get(a)[l]=o}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function LA(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Xp(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Qp(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(f){let p=0;return f.isInstancedMesh&&(p+=2),f.isSkinnedMesh&&(p+=1),p}function l(f,p,x,v,g,m){let _=i[e];return _===void 0?(_={id:f.id,object:f,geometry:p,material:x,materialVariant:a(f),groupOrder:v,renderOrder:f.renderOrder,z:g,group:m},i[e]=_):(_.id=f.id,_.object=f,_.geometry=p,_.material=x,_.materialVariant=a(f),_.groupOrder=v,_.renderOrder=f.renderOrder,_.z=g,_.group=m),e++,_}function o(f,p,x,v,g,m,_){_.reversedDepth===!0&&(g=-g);let b=l(f,p,x,v,g,m);x.transmission>0?n.push(b):x.transparent===!0?s.push(b):t.push(b)}function c(f,p,x,v,g,m){let _=l(f,p,x,v,g,m);x.transmission>0?n.unshift(_):x.transparent===!0?s.unshift(_):t.unshift(_)}function u(f,p){t.length>1&&t.sort(f||LA),n.length>1&&n.sort(p||Xp),s.length>1&&s.sort(p||Xp)}function h(){for(let f=e,p=i.length;f<p;f++){let x=i[f];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:c,finish:h,sort:u}}function BA(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Qp,i.set(n,[a])):s>=r.length?(a=new Qp,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function NA(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new F,color:new ze};break;case"SpotLight":t={position:new F,direction:new F,color:new ze,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new F,color:new ze,distance:0,decay:0};break;case"HemisphereLight":t={direction:new F,skyColor:new ze,groundColor:new ze};break;case"RectAreaLight":t={color:new ze,position:new F,halfWidth:new F,halfHeight:new F};break}return i[e.id]=t,t}}}function FA(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ue};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ue};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ue,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var UA=0;function OA(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function zA(i){let e=new NA,t=FA(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new F,r=new We,a=new We;function l(c){let u=0,h=0,f=0,p=0,x=0,v=0,g=0,m=0,_=0,b=0,M=0,E=0,w=0,d=0,y=0,I=0;c.sort(OA);for(let L=0,z=c.length;L<z;L++){let B=c[L],O=B.color,G=B.intensity,W=B.distance,V=null;if(B.shadow&&B.shadow.map&&(B.shadow.map.texture.format===ys?V=B.shadow.map.texture:V=B.shadow.map.depthTexture||B.shadow.map.texture),B.isAmbientLight)u+=O.r*G,h+=O.g*G,f+=O.b*G;else if(B.isSunLight){let j=e.get(B);if(j.color.copy(B.color).multiplyScalar(B.intensity),B.castShadow){let k=B.shadow,K=t.get(B);K.shadowIntensity=k.intensity,K.shadowBias=k.bias,K.shadowNormalBias=k.normalBias,K.shadowRadius=k.radius,K.shadowMapSize.copy(k.mapSize).multiply(k.getFrameExtents()),n.sunShadow[x]=K,n.sunShadowMap[x]=V;let oe=k.getViewportCount();for(let de=0;de<oe;de++)n.sunShadowMatrix[v+de]=k.getMatrix(de),n.sunShadowCascade[v+de]=k._cascadeData[de];v+=oe,x++}n.sun[p]=j,p++}else if(B.isDirectionalLight){let j=e.get(B);if(j.color.copy(B.color).multiplyScalar(B.intensity),B.castShadow){let k=B.shadow,K=t.get(B);K.shadowIntensity=k.intensity,K.shadowBias=k.bias,K.shadowNormalBias=k.normalBias,K.shadowRadius=k.radius,K.shadowMapSize=k.mapSize,n.directionalShadow[g]=K,n.directionalShadowMap[g]=V,n.directionalShadowMatrix[g]=B.shadow.matrix,E++}n.directional[g]=j,g++}else if(B.isSpotLight){let j=e.get(B);j.position.setFromMatrixPosition(B.matrixWorld),j.color.copy(O).multiplyScalar(G),j.distance=W,j.coneCos=Math.cos(B.angle),j.penumbraCos=Math.cos(B.angle*(1-B.penumbra)),j.decay=B.decay,n.spot[_]=j;let k=B.shadow;if(B.map&&(n.spotLightMap[y]=B.map,y++,k.updateMatrices(B),B.castShadow&&I++),n.spotLightMatrix[_]=k.matrix,B.castShadow){let K=t.get(B);K.shadowIntensity=k.intensity,K.shadowBias=k.bias,K.shadowNormalBias=k.normalBias,K.shadowRadius=k.radius,K.shadowMapSize=k.mapSize,n.spotShadow[_]=K,n.spotShadowMap[_]=V,d++}_++}else if(B.isRectAreaLight){let j=e.get(B);j.color.copy(O).multiplyScalar(G),j.halfWidth.set(B.width*.5,0,0),j.halfHeight.set(0,B.height*.5,0),n.rectArea[b]=j,b++}else if(B.isPointLight){let j=e.get(B);if(j.color.copy(B.color).multiplyScalar(B.intensity),j.distance=B.distance,j.decay=B.decay,B.castShadow){let k=B.shadow,K=t.get(B);K.shadowIntensity=k.intensity,K.shadowBias=k.bias,K.shadowNormalBias=k.normalBias,K.shadowRadius=k.radius,K.shadowMapSize=k.mapSize,K.shadowCameraNear=k.camera.near,K.shadowCameraFar=k.camera.far,n.pointShadow[m]=K,n.pointShadowMap[m]=V,n.pointShadowMatrix[m]=B.shadow.matrix,w++}n.point[m]=j,m++}else if(B.isHemisphereLight){let j=e.get(B);j.skyColor.copy(B.color).multiplyScalar(G),j.groundColor.copy(B.groundColor).multiplyScalar(G),n.hemi[M]=j,M++}}b>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Te.LTC_FLOAT_1,n.rectAreaLTC2=Te.LTC_FLOAT_2):(n.rectAreaLTC1=Te.LTC_HALF_1,n.rectAreaLTC2=Te.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;let P=n.hash;(P.sunLength!==p||P.directionalLength!==g||P.pointLength!==m||P.spotLength!==_||P.rectAreaLength!==b||P.hemiLength!==M||P.numSunShadows!==x||P.numDirectionalShadows!==E||P.numPointShadows!==w||P.numSpotShadows!==d||P.numSpotMaps!==y)&&(n.sun.length=p,n.directional.length=g,n.spot.length=_,n.rectArea.length=b,n.point.length=m,n.hemi.length=M,n.sunShadow.length=x,n.sunShadowMap.length=x,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=d,n.spotShadowMap.length=d,n.spotLightMatrix.length=d+y-I,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=I,P.sunLength=p,P.directionalLength=g,P.pointLength=m,P.spotLength=_,P.rectAreaLength=b,P.hemiLength=M,P.numSunShadows=x,P.numDirectionalShadows=E,P.numPointShadows=w,P.numSpotShadows=d,P.numSpotMaps=y,n.version=UA++)}function o(c,u){let h=0,f=0,p=0,x=0,v=0,g=0,m=u.matrixWorldInverse;for(let _=0,b=c.length;_<b;_++){let M=c[_];if(M.isSunLight){let E=n.sun[h];E.direction.setFromMatrixPosition(M.matrixWorld),E.direction.transformDirection(m),h++}else if(M.isDirectionalLight){let E=n.directional[f];E.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(m),f++}else if(M.isSpotLight){let E=n.spot[x];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(m),E.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(m),x++}else if(M.isRectAreaLight){let E=n.rectArea[v];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(m),a.identity(),r.copy(M.matrixWorld),r.premultiply(m),a.extractRotation(r),E.halfWidth.set(M.width*.5,0,0),E.halfHeight.set(0,M.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),v++}else if(M.isPointLight){let E=n.point[p];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(m),p++}else if(M.isHemisphereLight){let E=n.hemi[g];E.direction.setFromMatrixPosition(M.matrixWorld),E.direction.transformDirection(m),g++}}}return{setup:l,setupView:o,state:n}}function Yp(i){let e=new zA(i),t=[],n=[],s=[];function r(h){u.camera=h,t.length=0,n.length=0,s.length=0}function a(h){h.isLightProbeGrid?s.push(h):t.push(h)}function l(h){n.push(h)}function o(){e.setup(t),s.sort((h,f)=>h.priority-f.priority||h.id-f.id)}function c(h){e.setupView(t,h)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:o,setupLightsView:c,pushLight:a,pushShadow:l}}function HA(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),l;return a===void 0?(l=new Yp(i),e.set(s,[l])):r>=a.length?(l=new Yp(i),a.push(l)):l=a[r],l}function n(){e=new WeakMap}return{get:t,dispose:n}}var kA=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,GA=`uniform sampler2D shadow_pass;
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
}`,VA=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],WA=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],qp=new We,to=new F,wu=new F;function XA(i,e,t){let n=new Ei,s=new Ue,r=new Ue,a=new nt,l=new Ml,o=new Sl,c={},u=t.maxTextureSize,h={[Ri]:fn,[fn]:Ri,[Ot]:Ot},f=new Zt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ue},radius:{value:4}},vertexShader:kA,fragmentShader:GA}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let x=new St;x.setAttribute("position",new Mt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new zt(x,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Qs;let m=this.type;this.render=function(w,d,y){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||w.length===0)return;this.type===Xd&&(Ge("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Qs);let I=i.getRenderTarget(),P=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),z=i.state;z.setBlending(Ys),z.buffers.depth.getReversed()===!0?z.buffers.color.setClear(0,0,0,0):z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);let B=m!==this.type;B&&d.traverse(function(O){O.material&&(Array.isArray(O.material)?O.material.forEach(G=>G.needsUpdate=!0):O.material.needsUpdate=!0)});for(let O=0,G=w.length;O<G;O++){let W=w[O],V=W.shadow;if(V===void 0){Ge("WebGLShadowMap:",W,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let j=V.getFrameExtents();s.multiply(j),r.copy(V.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/j.x),s.x=r.x*j.x,V.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/j.y),s.y=r.y*j.y,V.mapSize.y=r.y));let k=i.state.buffers.depth.getReversed();if(V.camera._reversedDepth=k,V.map===null||B===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===zr){if(W.isPointLight){Ge("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new qt(s.x,s.y,{format:ys,type:Vt,minFilter:wt,magFilter:wt,generateMipmaps:!1}),V.map.texture.name=W.name+".shadowMap",V.map.depthTexture=new ci(s.x,s.y,on),V.map.depthTexture.name=W.name+".shadowMapDepth",V.map.depthTexture.format=_i,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Rt,V.map.depthTexture.magFilter=Rt}else W.isPointLight?(V.map=new io(s.x),V.map.depthTexture=new Ta(s.x,Wn)):(V.map=new qt(s.x,s.y),V.map.depthTexture=new ci(s.x,s.y,Wn)),V.map.depthTexture.name=W.name+".shadowMap",V.map.depthTexture.format=_i,this.type===Qs?(V.map.depthTexture.compareFunction=k?fu:uu,V.map.depthTexture.minFilter=wt,V.map.depthTexture.magFilter=wt):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Rt,V.map.depthTexture.magFilter=Rt);V.camera.updateProjectionMatrix()}V.map.isWebGLCubeRenderTarget!==!0&&(V.map.width!==s.x||V.map.height!==s.y)&&V.map.setSize(s.x,s.y);let K=V.map.isWebGLCubeRenderTarget?6:V.getViewportCount();W.isPointLight!==!0&&V.updateMatrices(W,y);let oe=(V.camera.layers.mask&4294967294)!==0?V.camera.layers:y.layers;for(let de=0;de<K;de++){let Re=V.getCamera(de);if(W.isPointLight){let ee=V.camera,te=V.matrix,le=W.distance||ee.far;le!==ee.far&&(ee.far=le,ee.updateProjectionMatrix()),to.setFromMatrixPosition(W.matrixWorld),ee.position.copy(to),wu.copy(ee.position),wu.add(VA[de]),ee.up.copy(WA[de]),ee.lookAt(wu),ee.updateMatrixWorld(),te.makeTranslation(-to.x,-to.y,-to.z),qp.multiplyMatrices(ee.projectionMatrix,ee.matrixWorldInverse),V._frustum.setFromProjectionMatrix(qp,ee.coordinateSystem,ee.reversedDepth)}if(V.map.isWebGLCubeRenderTarget)i.setRenderTarget(V.map,de),i.clear();else{de===0&&(i.setRenderTarget(V.map),i.clear());let ee=V.getViewport(de);a.set(r.x*ee.x,r.y*ee.y,r.x*ee.z,r.y*ee.w),z.viewport(a)}n=V.getFrustum(de),M(d,y,Re,W,oe,this.type)}V.isPointLightShadow!==!0&&this.type===zr&&_(V,y),V.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(I,P,L)};function _(w,d){let y=e.update(v);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,p.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),w.mapPass===null?w.mapPass=new qt(s.x,s.y,{format:ys,type:Vt}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),f.uniforms.shadow_pass.value=w.map.depthTexture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(d,null,y,f,v,null),p.uniforms.shadow_pass.value=w.mapPass.texture,p.uniforms.resolution.value.set(w.map.width,w.map.height),p.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(d,null,y,p,v,null)}function b(w,d,y,I){let P=null,L=y.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(L!==void 0)P=L;else if(P=y.isPointLight===!0?o:l,i.localClippingEnabled&&d.clipShadows===!0&&Array.isArray(d.clippingPlanes)&&d.clippingPlanes.length!==0||d.displacementMap&&d.displacementScale!==0||d.alphaMap&&d.alphaTest>0||d.map&&d.alphaTest>0||d.alphaToCoverage===!0){let z=P.uuid,B=d.uuid,O=c[z];O===void 0&&(O={},c[z]=O);let G=O[B];G===void 0&&(G=P.clone(),O[B]=G,d.addEventListener("dispose",E)),P=G}if(P.visible=d.visible,P.wireframe=d.wireframe,I===zr?P.side=d.shadowSide!==null?d.shadowSide:d.side:P.side=d.shadowSide!==null?d.shadowSide:h[d.side],P.alphaMap=d.alphaMap,P.alphaTest=d.alphaToCoverage===!0?.5:d.alphaTest,P.map=d.map,P.clipShadows=d.clipShadows,P.clippingPlanes=d.clippingPlanes,P.clipIntersection=d.clipIntersection,P.displacementMap=d.displacementMap,P.displacementScale=d.displacementScale,P.displacementBias=d.displacementBias,P.wireframeLinewidth=d.wireframeLinewidth,P.linewidth=d.linewidth,y.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let z=i.properties.get(P);z.light=y}return P}function M(w,d,y,I,P,L){if(w.visible===!1)return;if(w.layers.test(P)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&L===zr)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,w.matrixWorld);let O=e.update(w),G=w.material;if(Array.isArray(G)){let W=O.groups;for(let V=0,j=W.length;V<j;V++){let k=W[V],K=G[k.materialIndex];if(K&&K.visible){let oe=b(w,K,I,L);w.onBeforeShadow(i,w,d,y,O,oe,k),i.renderBufferDirect(y,null,O,oe,w,k),w.onAfterShadow(i,w,d,y,O,oe,k)}}}else if(G.visible){let W=b(w,G,I,L);w.onBeforeShadow(i,w,d,y,O,W,null),i.renderBufferDirect(y,null,O,W,w,null),w.onAfterShadow(i,w,d,y,O,W,null)}}let B=w.children;for(let O=0,G=B.length;O<G;O++)M(B[O],d,y,I,P,L)}function E(w){w.target.removeEventListener("dispose",E);for(let y in c){let I=c[y],P=w.target.uuid;P in I&&(I[P].dispose(),delete I[P])}}}function QA(i,e){function t(){let D=!1,ie=new nt,fe=null,ye=new nt(0,0,0,0);return{setMask:function(Se){fe!==Se&&!D&&(i.colorMask(Se,Se,Se,Se),fe=Se)},setLocked:function(Se){D=Se},setClear:function(Se,we,Ke,pe,st){st===!0&&(Se*=pe,we*=pe,Ke*=pe),ie.set(Se,we,Ke,pe),ye.equals(ie)===!1&&(i.clearColor(Se,we,Ke,pe),ye.copy(ie))},reset:function(){D=!1,fe=null,ye.set(-1,0,0,0)}}}function n(){let D=!1,ie=!1,fe=null,ye=null,Se=null;return{setReversed:function(we){if(ie!==we){let Ke=e.get("EXT_clip_control");we?Ke.clipControlEXT(Ke.LOWER_LEFT_EXT,Ke.ZERO_TO_ONE_EXT):Ke.clipControlEXT(Ke.LOWER_LEFT_EXT,Ke.NEGATIVE_ONE_TO_ONE_EXT),ie=we;let pe=Se;Se=null,this.setClear(pe)}},getReversed:function(){return ie},setTest:function(we){we?xe(i.DEPTH_TEST):ge(i.DEPTH_TEST)},setMask:function(we){fe!==we&&!D&&(i.depthMask(we),fe=we)},setFunc:function(we){if(ie&&(we=Sp[we]),ye!==we){switch(we){case ol:i.depthFunc(i.NEVER);break;case ll:i.depthFunc(i.ALWAYS);break;case cl:i.depthFunc(i.LESS);break;case Mr:i.depthFunc(i.LEQUAL);break;case hl:i.depthFunc(i.EQUAL);break;case ul:i.depthFunc(i.GEQUAL);break;case fl:i.depthFunc(i.GREATER);break;case dl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ye=we}},setLocked:function(we){D=we},setClear:function(we){Se!==we&&(Se=we,ie&&(we=1-we),i.clearDepth(we))},reset:function(){D=!1,fe=null,ye=null,Se=null,ie=!1}}}function s(){let D=!1,ie=null,fe=null,ye=null,Se=null,we=null,Ke=null,pe=null,st=null;return{setTest:function(He){D||(He?xe(i.STENCIL_TEST):ge(i.STENCIL_TEST))},setMask:function(He){ie!==He&&!D&&(i.stencilMask(He),ie=He)},setFunc:function(He,Ee,ot){(fe!==He||ye!==Ee||Se!==ot)&&(i.stencilFunc(He,Ee,ot),fe=He,ye=Ee,Se=ot)},setOp:function(He,Ee,ot){(we!==He||Ke!==Ee||pe!==ot)&&(i.stencilOp(He,Ee,ot),we=He,Ke=Ee,pe=ot)},setLocked:function(He){D=He},setClear:function(He){st!==He&&(i.clearStencil(He),st=He)},reset:function(){D=!1,ie=null,fe=null,ye=null,Se=null,we=null,Ke=null,pe=null,st=null}}}let r=new t,a=new n,l=new s,o={},c=new WeakMap,u={},h={},f={},p=new WeakMap,x=[],v=null,g=!1,m=null,_=null,b=null,M=null,E=null,w=null,d=null,y=new ze(0,0,0),I=0,P=!1,L=null,z=null,B=null,O=null,G=null,W=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,j=0,k=i.getParameter(i.VERSION);k.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(k)[1]),V=j>=1):k.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),V=j>=2);let K=null,oe={},de=i.getParameter(i.SCISSOR_BOX),Re=i.getParameter(i.VIEWPORT),ee=new nt().fromArray(de),te=new nt().fromArray(Re);function le(D,ie,fe,ye){let Se=new Uint8Array(4),we=i.createTexture();i.bindTexture(D,we),i.texParameteri(D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(D,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ke=0;Ke<fe;Ke++)D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY?i.texImage3D(ie,0,i.RGBA,1,1,ye,0,i.RGBA,i.UNSIGNED_BYTE,Se):i.texImage2D(ie+Ke,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Se);return we}let be={};be[i.TEXTURE_2D]=le(i.TEXTURE_2D,i.TEXTURE_2D,1),be[i.TEXTURE_CUBE_MAP]=le(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),be[i.TEXTURE_2D_ARRAY]=le(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),be[i.TEXTURE_3D]=le(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),l.setClear(0),xe(i.DEPTH_TEST),a.setFunc(Mr),ct(!1),qe(Jh),xe(i.CULL_FACE),Qe(Ys);function xe(D){u[D]!==!0&&(i.enable(D),u[D]=!0)}function ge(D){u[D]!==!1&&(i.disable(D),u[D]=!1)}function De(D,ie){return D===i.FRAMEBUFFER?f[i.DRAW_FRAMEBUFFER]===ie&&f[i.READ_FRAMEBUFFER]===ie?!1:(i.bindFramebuffer(i.FRAMEBUFFER,ie),f[i.DRAW_FRAMEBUFFER]=ie,f[i.READ_FRAMEBUFFER]=ie,!0):f[D]===ie?!1:(i.bindFramebuffer(D,ie),f[D]=ie,!0)}function Ce(D){return D===i.FRAMEBUFFER&&(D=i.DRAW_FRAMEBUFFER),f[D]||null}function ke(D,ie){let fe=x,ye=!1;if(D){fe=p.get(ie),fe===void 0&&(fe=[],p.set(ie,fe));let Se=D.textures;if(fe.length!==Se.length||fe[0]!==i.COLOR_ATTACHMENT0){for(let we=0,Ke=Se.length;we<Ke;we++)fe[we]=i.COLOR_ATTACHMENT0+we;fe.length=Se.length,ye=!0}}else fe[0]!==i.BACK&&(fe[0]=i.BACK,ye=!0);ye&&i.drawBuffers(fe)}function $e(D){return v!==D?(i.useProgram(D),v=D,!0):!1}let Xe={[Ks]:i.FUNC_ADD,[Qd]:i.FUNC_SUBTRACT,[Yd]:i.FUNC_REVERSE_SUBTRACT};Xe[qd]=i.MIN,Xe[Kd]=i.MAX;let vt={[Jd]:i.ZERO,[Ha]:i.ONE,[Zd]:i.SRC_COLOR,[jh]:i.SRC_ALPHA,[ip]:i.SRC_ALPHA_SATURATE,[tp]:i.DST_COLOR,[$d]:i.DST_ALPHA,[jd]:i.ONE_MINUS_SRC_COLOR,[kr]:i.ONE_MINUS_SRC_ALPHA,[np]:i.ONE_MINUS_DST_COLOR,[ep]:i.ONE_MINUS_DST_ALPHA,[sp]:i.CONSTANT_COLOR,[rp]:i.ONE_MINUS_CONSTANT_COLOR,[ap]:i.CONSTANT_ALPHA,[op]:i.ONE_MINUS_CONSTANT_ALPHA};function Qe(D,ie,fe,ye,Se,we,Ke,pe,st,He){if(D===Ys){g===!0&&(ge(i.BLEND),g=!1);return}if(g===!1&&(xe(i.BLEND),g=!0),D!==Dl){if(D!==m||He!==P){if((_!==Ks||E!==Ks)&&(i.blendEquation(i.FUNC_ADD),_=Ks,E=Ks),He)switch(D){case Hr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case qs:i.blendFunc(i.ONE,i.ONE);break;case Zh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case za:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ye("WebGLState: Invalid blending: ",D);break}else switch(D){case Hr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case qs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Zh:Ye("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case za:Ye("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ye("WebGLState: Invalid blending: ",D);break}b=null,M=null,w=null,d=null,y.set(0,0,0),I=0,m=D,P=He}return}Se=Se||ie,we=we||fe,Ke=Ke||ye,(ie!==_||Se!==E)&&(i.blendEquationSeparate(Xe[ie],Xe[Se]),_=ie,E=Se),(fe!==b||ye!==M||we!==w||Ke!==d)&&(i.blendFuncSeparate(vt[fe],vt[ye],vt[we],vt[Ke]),b=fe,M=ye,w=we,d=Ke),(pe.equals(y)===!1||st!==I)&&(i.blendColor(pe.r,pe.g,pe.b,st),y.copy(pe),I=st),m=D,P=!1}function Nt(D,ie){D.side===Ot?ge(i.CULL_FACE):xe(i.CULL_FACE);let fe=D.side===fn;ie&&(fe=!fe),ct(fe),D.blending===Hr&&D.transparent===!1?Qe(Ys):Qe(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),r.setMask(D.colorWrite);let ye=D.stencilWrite;l.setTest(ye),ye&&(l.setMask(D.stencilWriteMask),l.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),l.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),yt(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?xe(i.SAMPLE_ALPHA_TO_COVERAGE):ge(i.SAMPLE_ALPHA_TO_COVERAGE)}function ct(D){L!==D&&(D?i.frontFace(i.CW):i.frontFace(i.CCW),L=D)}function qe(D){D!==Vd?(xe(i.CULL_FACE),D!==z&&(D===Jh?i.cullFace(i.BACK):D===Wd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ge(i.CULL_FACE),z=D}function pt(D){D!==B&&(V&&i.lineWidth(D),B=D)}function yt(D,ie,fe){D?(xe(i.POLYGON_OFFSET_FILL),(O!==ie||G!==fe)&&(O=ie,G=fe,a.getReversed()&&(ie=-ie,fe=-fe),i.polygonOffset(ie,fe))):ge(i.POLYGON_OFFSET_FILL)}function Pt(D){D?xe(i.SCISSOR_TEST):ge(i.SCISSOR_TEST)}function H(D){D===void 0&&(D=i.TEXTURE0+W-1),K!==D&&(i.activeTexture(D),K=D)}function R(D,ie,fe){fe===void 0&&(K===null?fe=i.TEXTURE0+W-1:fe=K);let ye=oe[fe];ye===void 0&&(ye={type:void 0,texture:void 0},oe[fe]=ye),(ye.type!==D||ye.texture!==ie)&&(K!==fe&&(i.activeTexture(fe),K=fe),i.bindTexture(D,ie||be[D]),ye.type=D,ye.texture=ie)}function Q(){let D=oe[K];D!==void 0&&D.type!==void 0&&(i.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function re(){try{i.compressedTexImage2D(...arguments)}catch(D){Ye("WebGLState:",D)}}function ve(){try{i.compressedTexImage3D(...arguments)}catch(D){Ye("WebGLState:",D)}}function J(){try{i.texSubImage2D(...arguments)}catch(D){Ye("WebGLState:",D)}}function Be(){try{i.texSubImage3D(...arguments)}catch(D){Ye("WebGLState:",D)}}function me(){try{i.compressedTexSubImage2D(...arguments)}catch(D){Ye("WebGLState:",D)}}function X(){try{i.compressedTexSubImage3D(...arguments)}catch(D){Ye("WebGLState:",D)}}function C(){try{i.texStorage2D(...arguments)}catch(D){Ye("WebGLState:",D)}}function S(){try{i.texStorage3D(...arguments)}catch(D){Ye("WebGLState:",D)}}function N(){try{i.texImage2D(...arguments)}catch(D){Ye("WebGLState:",D)}}function ae(){try{i.texImage3D(...arguments)}catch(D){Ye("WebGLState:",D)}}function $(D){return h[D]!==void 0?h[D]:i.getParameter(D)}function ue(D,ie){h[D]!==ie&&(i.pixelStorei(D,ie),h[D]=ie)}function he(D){ee.equals(D)===!1&&(i.scissor(D.x,D.y,D.z,D.w),ee.copy(D))}function ne(D){te.equals(D)===!1&&(i.viewport(D.x,D.y,D.z,D.w),te.copy(D))}function se(D,ie){let fe=c.get(ie);fe===void 0&&(fe=new WeakMap,c.set(ie,fe));let ye=fe.get(D);ye===void 0&&(ye=i.getUniformBlockIndex(ie,D.name),i.uniformBlockBinding(ie,ye,ye),fe.set(D,ye))}function Ae(D,ie,fe){let Se=c.get(ie).get(D);o[Se]!==fe&&(i.bindBufferBase(i.UNIFORM_BUFFER,Se,fe),o[Se]=fe)}function Le(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},h={},K=null,oe={},f={},o={},p=new WeakMap,x=[],v=null,g=!1,m=null,_=null,b=null,M=null,E=null,w=null,d=null,y=new ze(0,0,0),I=0,P=!1,L=null,z=null,B=null,O=null,G=null,ee.set(0,0,i.canvas.width,i.canvas.height),te.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),l.reset()}return{buffers:{color:r,depth:a,stencil:l},enable:xe,disable:ge,bindFramebuffer:De,getBoundFramebuffer:Ce,drawBuffers:ke,useProgram:$e,setBlending:Qe,setMaterial:Nt,setFlipSided:ct,setCullFace:qe,setLineWidth:pt,setPolygonOffset:yt,setScissorTest:Pt,activeTexture:H,bindTexture:R,unbindTexture:Q,compressedTexImage2D:re,compressedTexImage3D:ve,texImage2D:N,texImage3D:ae,pixelStorei:ue,getParameter:$,updateUBOMapping:se,uniformBlockBinding:Ae,texStorage2D:C,texStorage3D:S,texSubImage2D:J,texSubImage3D:Be,compressedTexSubImage2D:me,compressedTexSubImage3D:X,scissor:he,viewport:ne,reset:Le}}function YA(i,e,t,n,s,r,a){let l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,o=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ue,u=new WeakMap,h=new Set,f,p=new WeakMap,x=new Set,v=new FinalizationRegistry(C=>x.delete(C)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(C,S){return g?new OffscreenCanvas(C,S):Er("canvas")}function _(C,S,N){let ae=1,$=X(C);if(($.width>N||$.height>N)&&(ae=N/Math.max($.width,$.height)),ae<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let ue=Math.floor(ae*$.width),he=Math.floor(ae*$.height);f===void 0&&(f=m(ue,he));let ne=S?m(ue,he):f;return ne.width=ue,ne.height=he,ne.getContext("2d").drawImage(C,0,0,ue,he),Ge("WebGLRenderer: Texture has been resized from ("+$.width+"x"+$.height+") to ("+ue+"x"+he+")."),ne}else return"data"in C&&Ge("WebGLRenderer: Image in DataTexture is too big ("+$.width+"x"+$.height+")."),C;return C}function b(C){return C.type===on&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:C.generateMipmaps}function M(C){i.generateMipmap(C)}function E(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(C,S,N,ae,$,ue=!1){if(C!==null){if(i[C]!==void 0)return i[C];Ge("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let he;ae&&(he=e.get("EXT_texture_norm16"),he||Ge("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ne=S;if(S===i.RED&&(N===i.FLOAT&&(ne=i.R32F),N===i.HALF_FLOAT&&(ne=i.R16F),N===i.UNSIGNED_BYTE&&(ne=i.R8),N===i.UNSIGNED_SHORT&&he&&(ne=he.R16_EXT),N===i.SHORT&&he&&(ne=he.R16_SNORM_EXT)),S===i.RED_INTEGER&&(N===i.UNSIGNED_BYTE&&(ne=i.R8UI),N===i.UNSIGNED_SHORT&&(ne=i.R16UI),N===i.UNSIGNED_INT&&(ne=i.R32UI),N===i.BYTE&&(ne=i.R8I),N===i.SHORT&&(ne=i.R16I),N===i.INT&&(ne=i.R32I)),S===i.RG&&(N===i.FLOAT&&(ne=i.RG32F),N===i.HALF_FLOAT&&(ne=i.RG16F),N===i.UNSIGNED_BYTE&&(ne=i.RG8),N===i.UNSIGNED_SHORT&&he&&(ne=he.RG16_EXT),N===i.SHORT&&he&&(ne=he.RG16_SNORM_EXT)),S===i.RG_INTEGER&&(N===i.UNSIGNED_BYTE&&(ne=i.RG8UI),N===i.UNSIGNED_SHORT&&(ne=i.RG16UI),N===i.UNSIGNED_INT&&(ne=i.RG32UI),N===i.BYTE&&(ne=i.RG8I),N===i.SHORT&&(ne=i.RG16I),N===i.INT&&(ne=i.RG32I)),S===i.RGB_INTEGER&&(N===i.UNSIGNED_BYTE&&(ne=i.RGB8UI),N===i.UNSIGNED_SHORT&&(ne=i.RGB16UI),N===i.UNSIGNED_INT&&(ne=i.RGB32UI),N===i.BYTE&&(ne=i.RGB8I),N===i.SHORT&&(ne=i.RGB16I),N===i.INT&&(ne=i.RGB32I)),S===i.RGBA_INTEGER&&(N===i.UNSIGNED_BYTE&&(ne=i.RGBA8UI),N===i.UNSIGNED_SHORT&&(ne=i.RGBA16UI),N===i.UNSIGNED_INT&&(ne=i.RGBA32UI),N===i.BYTE&&(ne=i.RGBA8I),N===i.SHORT&&(ne=i.RGBA16I),N===i.INT&&(ne=i.RGBA32I)),S===i.RGB&&(N===i.UNSIGNED_SHORT&&he&&(ne=he.RGB16_EXT),N===i.SHORT&&he&&(ne=he.RGB16_SNORM_EXT),N===i.UNSIGNED_INT_5_9_9_9_REV&&(ne=i.RGB9_E5),N===i.UNSIGNED_INT_10F_11F_11F_REV&&(ne=i.R11F_G11F_B10F)),S===i.RGBA){let se=ue?xa:ht.getTransfer($);N===i.FLOAT&&(ne=i.RGBA32F),N===i.HALF_FLOAT&&(ne=i.RGBA16F),N===i.UNSIGNED_BYTE&&(ne=se===Et?i.SRGB8_ALPHA8:i.RGBA8),N===i.UNSIGNED_SHORT&&he&&(ne=he.RGBA16_EXT),N===i.SHORT&&he&&(ne=he.RGBA16_SNORM_EXT),N===i.UNSIGNED_SHORT_4_4_4_4&&(ne=i.RGBA4),N===i.UNSIGNED_SHORT_5_5_5_1&&(ne=i.RGB5_A1)}return(ne===i.R16F||ne===i.R32F||ne===i.RG16F||ne===i.RG32F||ne===i.RGBA16F||ne===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ne}function d(C,S){let N;return C?S===null||S===Wn||S===Js?N=i.DEPTH24_STENCIL8:S===on?N=i.DEPTH32F_STENCIL8:S===Vr&&(N=i.DEPTH24_STENCIL8,Ge("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Wn||S===Js?N=i.DEPTH_COMPONENT24:S===on?N=i.DEPTH_COMPONENT32F:S===Vr&&(N=i.DEPTH_COMPONENT16),N}function y(C,S){return b(C)===!0||C.isFramebufferTexture&&C.minFilter!==Rt&&C.minFilter!==wt?Math.log2(Math.max(S.width,S.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?S.mipmaps.length:1}function I(C){let S=new WeakRef(C);n.get(C).__ref=S,x.add(S),v.register(C,S,S)}function P(C){let S=n.get(C).__ref;S!==void 0&&(x.delete(S),v.unregister(S))}function L(C){B(C.target)}function z(C){O(C.target)}function B(C){C.removeEventListener("dispose",L),P(C),W(C),C.isVideoTexture&&u.delete(C),C.isHTMLTexture&&h.delete(C)}function O(C){C.removeEventListener("dispose",z),P(C),j(C)}function G(){for(let C of x){let S=C.deref();S!==void 0&&(S.isRenderTarget===!0?O(S):B(S))}x.clear(),h.clear()}function W(C){let S=n.get(C);if(S.__webglInit===void 0)return;let N=C.source,ae=p.get(N);if(ae){let $=ae[S.__cacheKey];$.usedTimes--,$.usedTimes===0&&V(C),Object.keys(ae).length===0&&p.delete(N)}n.remove(C)}function V(C){let S=n.get(C);i.deleteTexture(S.__webglTexture);let N=C.source,ae=p.get(N);delete ae[S.__cacheKey],a.memory.textures--}function j(C){let S=n.get(C);S.__depthDisposeCallback&&S.__depthDisposeCallback();let N=C.depthTexture;if(N&&N.renderTarget===C&&B(N),C.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(S.__webglFramebuffer[$]))for(let ue=0;ue<S.__webglFramebuffer[$].length;ue++)i.deleteFramebuffer(S.__webglFramebuffer[$][ue]);else i.deleteFramebuffer(S.__webglFramebuffer[$]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[$])}else{if(Array.isArray(S.__webglFramebuffer))for(let $=0;$<S.__webglFramebuffer.length;$++)i.deleteFramebuffer(S.__webglFramebuffer[$]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let $=0;$<S.__webglColorRenderbuffer.length;$++)S.__webglColorRenderbuffer[$]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[$]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let ae=C.textures;for(let $=0,ue=ae.length;$<ue;$++){let he=n.get(ae[$]);he.__webglTexture&&(i.deleteTexture(he.__webglTexture),a.memory.textures--),n.remove(ae[$])}n.remove(C)}let k=0;function K(){k=0}function oe(){return k}function de(C){k=C}function Re(){let C=k;return C>=s.maxTextures&&Ge("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),k+=1,C}function ee(C){let S=[];return S.push(C.wrapS),S.push(C.wrapT),S.push(C.wrapR||0),S.push(C.magFilter),S.push(C.minFilter),S.push(C.anisotropy),S.push(C.internalFormat),S.push(C.format),S.push(C.type),S.push(C.generateMipmaps),S.push(C.mipmapsAutoUpdate),S.push(C.premultiplyAlpha),S.push(C.flipY),S.push(C.unpackAlignment),S.push(C.colorSpace),S.join()}function te(C,S){let N=n.get(C);if(C.isVideoTexture&&Be(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&N.__version!==C.version){let ae=C.image;if(ae===null)Ge("WebGLRenderer: Texture marked for update but no image data found.");else if(ae.complete===!1)Ge("WebGLRenderer: Texture marked for update but image is incomplete");else{Qe(N,C,S);return}}else C.isExternalTexture&&(N.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,N.__webglTexture,i.TEXTURE0+S)}function le(C,S){let N=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&N.__version!==C.version){Qe(N,C,S);return}else C.isExternalTexture&&(N.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,N.__webglTexture,i.TEXTURE0+S)}function be(C,S){let N=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&N.__version!==C.version){Qe(N,C,S);return}t.bindTexture(i.TEXTURE_3D,N.__webglTexture,i.TEXTURE0+S)}function xe(C,S){let N=n.get(C);if(C.version>0&&N.__version!==C.version){Nt(N,C,S);return}t.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture,i.TEXTURE0+S)}let ge={[Hn]:i.REPEAT,[In]:i.CLAMP_TO_EDGE,[Sr]:i.MIRRORED_REPEAT},De={[Rt]:i.NEAREST,[Gr]:i.NEAREST_MIPMAP_NEAREST,[Va]:i.NEAREST_MIPMAP_LINEAR,[wt]:i.LINEAR,[Bl]:i.LINEAR_MIPMAP_NEAREST,[Vn]:i.LINEAR_MIPMAP_LINEAR},Ce={[mp]:i.NEVER,[du]:i.ALWAYS,[gp]:i.LESS,[uu]:i.LEQUAL,[xp]:i.EQUAL,[fu]:i.GEQUAL,[vp]:i.GREATER,[yp]:i.NOTEQUAL};function ke(C,S){let N=S.magFilter,ae=S.minFilter;if(S.type===on&&S.format!==_i&&S.format!==Pi&&e.has("OES_texture_float_linear")===!1&&((N!==Rt||ae!==Rt&&ae!==Gr)&&Kn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),N=Rt,ae=ae!==Rt&&ae!==wt&&S.mipmaps.length>0?Gr:Rt),i.texParameteri(C,i.TEXTURE_WRAP_S,ge[S.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,ge[S.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,ge[S.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,De[N]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,De[ae]),S.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,Ce[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Rt||S.minFilter!==Va&&S.minFilter!==Vn||S.type===on&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let $=e.get("EXT_texture_filter_anisotropic");i.texParameterf(C,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function $e(C,S){let N=!1;C.__webglInit===void 0&&(C.__webglInit=!0,S.addEventListener("dispose",L),I(S));let ae=S.source,$=p.get(ae);$===void 0&&($={},p.set(ae,$));let ue=ee(S);if(ue!==C.__cacheKey){$[ue]===void 0&&($[ue]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,N=!0),$[ue].usedTimes++;let he=$[C.__cacheKey];he!==void 0&&($[C.__cacheKey].usedTimes--,he.usedTimes===0&&V(S)),C.__cacheKey=ue,C.__webglTexture=$[ue].texture}return N}function Xe(C,S,N){return Math.floor(Math.floor(C/N)/S)}function vt(C,S,N,ae){let ue=C.updateRanges;if(ue.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,N,ae,S.data);else{ue.sort((Le,D)=>Le.start-D.start);let he=0;for(let Le=1;Le<ue.length;Le++){let D=ue[he],ie=ue[Le],fe=D.start+D.count,ye=Xe(ie.start,S.width,4),Se=Xe(D.start,S.width,4);ie.start<=fe+1&&ye===Se&&Xe(ie.start+ie.count-1,S.width,4)===ye?D.count=Math.max(D.count,ie.start+ie.count-D.start):(++he,ue[he]=ie)}ue.length=he+1;let ne=t.getParameter(i.UNPACK_ROW_LENGTH),se=t.getParameter(i.UNPACK_SKIP_PIXELS),Ae=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let Le=0,D=ue.length;Le<D;Le++){let ie=ue[Le],fe=Math.floor(ie.start/4),ye=Math.ceil(ie.count/4),Se=fe%S.width,we=Math.floor(fe/S.width),Ke=ye,pe=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Se),t.pixelStorei(i.UNPACK_SKIP_ROWS,we),t.texSubImage2D(i.TEXTURE_2D,0,Se,we,Ke,pe,N,ae,S.data)}C.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,ne),t.pixelStorei(i.UNPACK_SKIP_PIXELS,se),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ae)}}function Qe(C,S,N){let ae=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(ae=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(ae=i.TEXTURE_3D);let $=$e(C,S),ue=S.source;t.bindTexture(ae,C.__webglTexture,i.TEXTURE0+N);let he=n.get(ue);if(ue.version!==he.__version||$===!0){if(t.activeTexture(i.TEXTURE0+N),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let pe=ht.getPrimaries(ht.workingColorSpace),st=S.colorSpace===ts?null:ht.getPrimaries(S.colorSpace),He=S.colorSpace===ts||pe===st?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,He)}t.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment);let se=_(S.image,!1,s.maxTextureSize);se=me(S,se);let Ae=r.convert(S.format,S.colorSpace),Le=r.convert(S.type),D=w(S.internalFormat,Ae,Le,S.normalized,S.colorSpace,S.isVideoTexture);ke(ae,S);let ie,fe=S.mipmaps,ye=S.isVideoTexture!==!0,Se=he.__version===void 0||$===!0,we=ue.dataReady,Ke=y(S,se);if(S.isDepthTexture)D=d(S.format===Pi,S.type),Se&&(ye?t.texStorage2D(i.TEXTURE_2D,1,D,se.width,se.height):t.texImage2D(i.TEXTURE_2D,0,D,se.width,se.height,0,Ae,Le,null));else if(S.isDataTexture)if(fe.length>0){ye&&Se&&t.texStorage2D(i.TEXTURE_2D,Ke,D,fe[0].width,fe[0].height);for(let pe=0,st=fe.length;pe<st;pe++)ie=fe[pe],ye?we&&t.texSubImage2D(i.TEXTURE_2D,pe,0,0,ie.width,ie.height,Ae,Le,ie.data):t.texImage2D(i.TEXTURE_2D,pe,D,ie.width,ie.height,0,Ae,Le,ie.data);S.generateMipmaps=!1}else ye?(Se&&t.texStorage2D(i.TEXTURE_2D,Ke,D,se.width,se.height),we&&vt(S,se,Ae,Le)):t.texImage2D(i.TEXTURE_2D,0,D,se.width,se.height,0,Ae,Le,se.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){ye&&Se&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ke,D,fe[0].width,fe[0].height,se.depth);for(let pe=0,st=fe.length;pe<st;pe++)if(ie=fe[pe],S.format!==Ln)if(Ae!==null)if(ye){if(we)if(S.layerUpdates.size>0){let He=Mu(ie.width,ie.height,S.format,S.type);for(let Ee of S.layerUpdates){let ot=ie.data.subarray(Ee*He/ie.data.BYTES_PER_ELEMENT,(Ee+1)*He/ie.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,pe,0,0,Ee,ie.width,ie.height,1,Ae,ot)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,pe,0,0,0,ie.width,ie.height,se.depth,Ae,ie.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,pe,D,ie.width,ie.height,se.depth,0,ie.data,0,0);else Ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ye?we&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,pe,0,0,0,ie.width,ie.height,se.depth,Ae,Le,ie.data):t.texImage3D(i.TEXTURE_2D_ARRAY,pe,D,ie.width,ie.height,se.depth,0,Ae,Le,ie.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{ye&&Se&&t.texStorage2D(i.TEXTURE_2D,Ke,D,fe[0].width,fe[0].height);for(let pe=0,st=fe.length;pe<st;pe++)ie=fe[pe],S.format!==Ln?Ae!==null?ye?we&&t.compressedTexSubImage2D(i.TEXTURE_2D,pe,0,0,ie.width,ie.height,Ae,ie.data):t.compressedTexImage2D(i.TEXTURE_2D,pe,D,ie.width,ie.height,0,ie.data):Ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ye?we&&t.texSubImage2D(i.TEXTURE_2D,pe,0,0,ie.width,ie.height,Ae,Le,ie.data):t.texImage2D(i.TEXTURE_2D,pe,D,ie.width,ie.height,0,Ae,Le,ie.data)}else if(S.isDataArrayTexture)if(ye){if(Se&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ke,D,se.width,se.height,se.depth),we)if(S.layerUpdates.size>0){let pe=Mu(se.width,se.height,S.format,S.type);for(let st of S.layerUpdates){let He=se.data.subarray(st*pe/se.data.BYTES_PER_ELEMENT,(st+1)*pe/se.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,st,se.width,se.height,1,Ae,Le,He)}S.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,se.width,se.height,se.depth,Ae,Le,se.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,D,se.width,se.height,se.depth,0,Ae,Le,se.data);else if(S.isData3DTexture)ye?(Se&&t.texStorage3D(i.TEXTURE_3D,Ke,D,se.width,se.height,se.depth),we&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,se.width,se.height,se.depth,Ae,Le,se.data)):t.texImage3D(i.TEXTURE_3D,0,D,se.width,se.height,se.depth,0,Ae,Le,se.data);else if(S.isFramebufferTexture){if(Se)if(ye)t.texStorage2D(i.TEXTURE_2D,Ke,D,se.width,se.height);else{let pe=se.width,st=se.height;for(let He=0;He<Ke;He++)t.texImage2D(i.TEXTURE_2D,He,D,pe,st,0,Ae,Le,null),pe>>=1,st>>=1}}else if(S.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let pe=i.canvas;if(pe.getAttribute("content")!=="drawable"&&pe.setAttribute("content","drawable"),se.hasAttribute("drawable")||se.setAttribute("drawable",""),se.parentNode!==pe){pe.appendChild(se),h.add(S),pe.onpaint=ot=>{let Xt=ot.changedElements;for(let ii of h)Xt.includes(ii.image)&&(ii.needsUpdate=!0)},pe.requestPaint();return}let st;try{st=pe.getElementImageDefaultSize(se)}catch(ot){if(ot.name!=="InvalidStateError")throw ot;pe.requestPaint();return}let He=Math.ceil(st.width),Ee=Math.ceil(st.height);if(He===0||Ee===0)return;(Se||C.__width!==He||C.__height!==Ee)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,He,Ee,0,i.RGBA,i.UNSIGNED_BYTE,null),C.__width=He,C.__height=Ee),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,se,{width:He,height:Ee}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(fe.length>0){if(ye&&Se){let pe=X(fe[0]);t.texStorage2D(i.TEXTURE_2D,Ke,D,pe.width,pe.height)}for(let pe=0,st=fe.length;pe<st;pe++)ie=fe[pe],ye?we&&t.texSubImage2D(i.TEXTURE_2D,pe,0,0,Ae,Le,ie):t.texImage2D(i.TEXTURE_2D,pe,D,Ae,Le,ie);S.generateMipmaps=!1}else if(ye){if(Se){let pe=X(se);t.texStorage2D(i.TEXTURE_2D,Ke,D,pe.width,pe.height)}we&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ae,Le,se)}else t.texImage2D(i.TEXTURE_2D,0,D,Ae,Le,se);b(S)&&S.mipmapsAutoUpdate===!0&&M(ae),he.__version=ue.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function Nt(C,S,N){if(S.image.length!==6)return;let ae=$e(C,S),$=S.source;t.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+N);let ue=n.get($);if($.version!==ue.__version||ae===!0){t.activeTexture(i.TEXTURE0+N);let he=ht.getPrimaries(ht.workingColorSpace),ne=S.colorSpace===ts?null:ht.getPrimaries(S.colorSpace),se=S.colorSpace===ts||he===ne?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,se);let Ae=S.isCompressedTexture||S.image[0].isCompressedTexture,Le=S.image[0]&&S.image[0].isDataTexture,D=[];for(let Ee=0;Ee<6;Ee++)!Ae&&!Le?D[Ee]=_(S.image[Ee],!0,s.maxCubemapSize):D[Ee]=Le?S.image[Ee].image:S.image[Ee],D[Ee]=me(S,D[Ee]);let ie=D[0],fe=r.convert(S.format,S.colorSpace),ye=r.convert(S.type),Se=w(S.internalFormat,fe,ye,S.normalized,S.colorSpace),we=S.isVideoTexture!==!0,Ke=ue.__version===void 0||ae===!0,pe=$.dataReady,st=y(S,ie);ke(i.TEXTURE_CUBE_MAP,S);let He;if(S.isDepthTexture){if(Se=d(S.format===Pi,S.type),Ke)if(we)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Se,ie.width,ie.height);else for(let Ee=0;Ee<6;Ee++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,Se,ie.width,ie.height,0,fe,ye,null)}else if(Ae){we&&Ke&&t.texStorage2D(i.TEXTURE_CUBE_MAP,st,Se,ie.width,ie.height);for(let Ee=0;Ee<6;Ee++){He=D[Ee].mipmaps;for(let ot=0;ot<He.length;ot++){let Xt=He[ot];S.format!==Ln?fe!==null?we?pe&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,ot,0,0,Xt.width,Xt.height,fe,Xt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,ot,Se,Xt.width,Xt.height,0,Xt.data):Ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):we?pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,ot,0,0,Xt.width,Xt.height,fe,ye,Xt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,ot,Se,Xt.width,Xt.height,0,fe,ye,Xt.data)}}}else{if(He=S.mipmaps,we&&Ke){He.length>0&&st++;let Ee=X(D[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,st,Se,Ee.width,Ee.height)}for(let Ee=0;Ee<6;Ee++)if(Le){we?pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,0,0,D[Ee].width,D[Ee].height,fe,ye,D[Ee].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,Se,D[Ee].width,D[Ee].height,0,fe,ye,D[Ee].data);for(let ot=0;ot<He.length;ot++){let ii=He[ot].image[Ee].image;we?pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,ot+1,0,0,ii.width,ii.height,fe,ye,ii.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,ot+1,Se,ii.width,ii.height,0,fe,ye,ii.data)}}else{we?pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,0,0,fe,ye,D[Ee]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,Se,fe,ye,D[Ee]);for(let ot=0;ot<He.length;ot++){let Xt=He[ot];we?pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,ot+1,0,0,fe,ye,Xt.image[Ee]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,ot+1,Se,fe,ye,Xt.image[Ee])}}}b(S)&&S.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),ue.__version=$.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function ct(C,S,N,ae,$,ue){let he=r.convert(N.format,N.colorSpace),ne=r.convert(N.type),se=w(N.internalFormat,he,ne,N.normalized,N.colorSpace),Ae=n.get(S),Le=n.get(N);if(Le.__renderTarget=S,!Ae.__hasExternalTextures){let D=Math.max(1,S.width>>ue),ie=Math.max(1,S.height>>ue);$===i.TEXTURE_3D||$===i.TEXTURE_2D_ARRAY?t.texImage3D($,ue,se,D,ie,S.depth,0,he,ne,null):t.texImage2D($,ue,se,D,ie,0,he,ne,null)}t.bindFramebuffer(i.FRAMEBUFFER,C),J(S)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ae,$,Le.__webglTexture,0,ve(S)):($===i.TEXTURE_2D||$>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&$<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ae,$,Le.__webglTexture,ue),t.bindFramebuffer(i.FRAMEBUFFER,null)}function qe(C,S,N){if(i.bindRenderbuffer(i.RENDERBUFFER,C),S.depthBuffer){let ae=S.depthTexture,$=ae&&ae.isDepthTexture?ae.type:null,ue=d(S.stencilBuffer,$),he=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;J(S)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ve(S),ue,S.width,S.height):N?i.renderbufferStorageMultisample(i.RENDERBUFFER,ve(S),ue,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,ue,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,he,i.RENDERBUFFER,C)}else{let ae=S.textures;for(let $=0;$<ae.length;$++){let ue=ae[$],he=r.convert(ue.format,ue.colorSpace),ne=r.convert(ue.type),se=w(ue.internalFormat,he,ne,ue.normalized,ue.colorSpace);J(S)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ve(S),se,S.width,S.height):N?i.renderbufferStorageMultisample(i.RENDERBUFFER,ve(S),se,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,se,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function pt(C,S,N){let ae=S.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,C),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let $=n.get(S.depthTexture);$.__renderTarget=S;let ue=ae?S.depthTexture.image[0]:S.depthTexture.image;(!$.__webglTexture||ue.width!==S.width||ue.height!==S.height)&&(ue.width=S.width,ue.height=S.height,S.depthTexture.needsUpdate=!0),ae?xe(S.depthTexture,0):te(S.depthTexture,0);let he=$.__webglTexture,ne=ve(S),se=ae?i.TEXTURE_CUBE_MAP_POSITIVE_X+N:i.TEXTURE_2D,Ae=S.depthTexture.format===Pi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(S.depthTexture.format===_i)J(S)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ae,se,he,0,ne):i.framebufferTexture2D(i.FRAMEBUFFER,Ae,se,he,0);else if(S.depthTexture.format===Pi)J(S)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ae,se,he,0,ne):i.framebufferTexture2D(i.FRAMEBUFFER,Ae,se,he,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function yt(C){let S=n.get(C),N=C.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==C.depthTexture){let ae=C.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),ae){let $=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,ae.removeEventListener("dispose",$)};ae.addEventListener("dispose",$),S.__depthDisposeCallback=$}S.__boundDepthTexture=ae}if(C.depthTexture&&!S.__autoAllocateDepthBuffer)if(N)for(let ae=0;ae<6;ae++)pt(S.__webglFramebuffer[ae],C,ae);else C.texture.mipmaps.length>0?pt(S.__webglFramebuffer[0],C,0):pt(S.__webglFramebuffer,C,0);else if(N){S.__webglDepthbuffer=[];for(let ae=0;ae<6;ae++)if(t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[ae]),S.__webglDepthbuffer[ae]===void 0)S.__webglDepthbuffer[ae]=i.createRenderbuffer(),qe(S.__webglDepthbuffer[ae],C,!1);else{let $=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ue=S.__webglDepthbuffer[ae];i.bindRenderbuffer(i.RENDERBUFFER,ue),i.framebufferRenderbuffer(i.FRAMEBUFFER,$,i.RENDERBUFFER,ue)}}else if(C.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),qe(S.__webglDepthbuffer,C,!1);else{let $=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ue=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ue),i.framebufferRenderbuffer(i.FRAMEBUFFER,$,i.RENDERBUFFER,ue)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Pt(C,S,N){let ae=n.get(C);S!==void 0&&ct(ae.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),N!==void 0&&yt(C)}function H(C){let S=C.texture,N=n.get(C),ae=n.get(S);C.addEventListener("dispose",z),I(C);let $=C.textures,ue=C.isWebGLCubeRenderTarget===!0,he=$.length>1;if(he||(ae.__webglTexture===void 0&&(ae.__webglTexture=i.createTexture()),ae.__version=S.version,a.memory.textures++),ue){N.__webglFramebuffer=[];for(let ne=0;ne<6;ne++)if(S.mipmaps.length>0){N.__webglFramebuffer[ne]=[];for(let se=0;se<S.mipmaps.length;se++)N.__webglFramebuffer[ne][se]=i.createFramebuffer()}else N.__webglFramebuffer[ne]=i.createFramebuffer()}else{if(S.mipmaps.length>0){N.__webglFramebuffer=[];for(let ne=0;ne<S.mipmaps.length;ne++)N.__webglFramebuffer[ne]=i.createFramebuffer()}else N.__webglFramebuffer=i.createFramebuffer();if(he)for(let ne=0,se=$.length;ne<se;ne++){let Ae=n.get($[ne]);Ae.__webglTexture===void 0&&(Ae.__webglTexture=i.createTexture(),a.memory.textures++)}if(C.samples>0&&J(C)===!1){N.__webglMultisampledFramebuffer=i.createFramebuffer(),N.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,N.__webglMultisampledFramebuffer);for(let ne=0;ne<$.length;ne++){let se=$[ne];N.__webglColorRenderbuffer[ne]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,N.__webglColorRenderbuffer[ne]);let Ae=r.convert(se.format,se.colorSpace),Le=r.convert(se.type),D=w(se.internalFormat,Ae,Le,se.normalized,se.colorSpace,C.isXRRenderTarget===!0),ie=ve(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,ie,D,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ne,i.RENDERBUFFER,N.__webglColorRenderbuffer[ne])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(N.__webglDepthRenderbuffer=i.createRenderbuffer(),qe(N.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ue){t.bindTexture(i.TEXTURE_CUBE_MAP,ae.__webglTexture),ke(i.TEXTURE_CUBE_MAP,S);for(let ne=0;ne<6;ne++)if(S.mipmaps.length>0)for(let se=0;se<S.mipmaps.length;se++)ct(N.__webglFramebuffer[ne][se],C,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,se);else ct(N.__webglFramebuffer[ne],C,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0);b(S)?M(i.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),t.unbindTexture()}else if(he){for(let ne=0,se=$.length;ne<se;ne++){let Ae=$[ne],Le=n.get(Ae),D=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(D=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(D,Le.__webglTexture),ke(D,Ae),ct(N.__webglFramebuffer,C,Ae,i.COLOR_ATTACHMENT0+ne,D,0),b(Ae)&&M(D)}t.unbindTexture()}else{let ne=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(ne=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ne,ae.__webglTexture),ke(ne,S),S.mipmaps.length>0)for(let se=0;se<S.mipmaps.length;se++)ct(N.__webglFramebuffer[se],C,S,i.COLOR_ATTACHMENT0,ne,se);else ct(N.__webglFramebuffer,C,S,i.COLOR_ATTACHMENT0,ne,0);b(S)?M(ne):S.mipmaps.length>0&&i.texParameteri(ne,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),t.unbindTexture()}C.depthBuffer&&yt(C)}function R(C){let S=C.textures;for(let N=0,ae=S.length;N<ae;N++){let $=S[N];if(b($)&&$.mipmapsAutoUpdate===!0){let ue=E(C),he=n.get($).__webglTexture;t.bindTexture(ue,he),M(ue),t.unbindTexture()}}}let Q=[];function re(C){if(C.samples>0){if(J(C)===!1){let S=C.textures,N=C.width,ae=C.height,$=i.COLOR_BUFFER_BIT,ue=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,he=n.get(C),ne=S.length>1;if(ne)for(let Ae=0;Ae<S.length;Ae++)t.bindFramebuffer(i.FRAMEBUFFER,he.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ae,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,he.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ae,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,he.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,he.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,he.__webglFramebuffer);for(let Ae=0;Ae<S.length;Ae++){if(C.resolveDepthBuffer&&(C.depthBuffer&&($|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&($|=i.STENCIL_BUFFER_BIT)),ne){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,he.__webglColorRenderbuffer[Ae]);let Le=n.get(S[Ae]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Le,0)}i.blitFramebuffer(0,0,N,ae,0,0,N,ae,$,i.NEAREST),o===!0&&(Q.length=0,Q.push(i.COLOR_ATTACHMENT0+Ae),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&Q.push(ue),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Q))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ne)for(let Ae=0;Ae<S.length;Ae++){t.bindFramebuffer(i.FRAMEBUFFER,he.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ae,i.RENDERBUFFER,he.__webglColorRenderbuffer[Ae]);let Le=n.get(S[Ae]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,he.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ae,i.TEXTURE_2D,Le,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,he.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&o){let S=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function ve(C){return Math.min(s.maxSamples,C.samples)}function J(C){let S=n.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Be(C){let S=a.render.frame;u.get(C)!==S&&(u.set(C,S),C.update())}function me(C,S){let N=C.colorSpace,ae=C.format,$=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||N!==un&&N!==ts&&(ht.getTransfer(N)===Et?(ae!==Ln||$!==yn)&&Ge("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ye("WebGLTextures: Unsupported texture color space:",N)),S}function X(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=Re,this.resetTextureUnits=K,this.getTextureUnits=oe,this.setTextureUnits=de,this.setTexture2D=te,this.setTexture2DArray=le,this.setTexture3D=be,this.setTextureCube=xe,this.rebindTextures=Pt,this.setupRenderTarget=H,this.updateRenderTargetMipmap=R,this.updateMultisampleRenderTarget=re,this.setupDepthRenderbuffer=yt,this.setupFrameBufferTexture=ct,this.useMultisampledRTT=J,this.dispose=G}function qA(i,e){function t(n,s=ts){let r,a=ht.getTransfer(s);if(n===yn)return i.UNSIGNED_BYTE;if(n===Fl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ul)return i.UNSIGNED_SHORT_5_5_5_1;if(n===lu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Wa)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===au)return i.BYTE;if(n===ou)return i.SHORT;if(n===Vr)return i.UNSIGNED_SHORT;if(n===Nl)return i.INT;if(n===Wn)return i.UNSIGNED_INT;if(n===on)return i.FLOAT;if(n===Vt)return i.HALF_FLOAT;if(n===cu)return i.ALPHA;if(n===Xa)return i.RGB;if(n===Ln)return i.RGBA;if(n===_i)return i.DEPTH_COMPONENT;if(n===Pi)return i.DEPTH_STENCIL;if(n===Zs)return i.RED;if(n===Ol)return i.RED_INTEGER;if(n===ys)return i.RG;if(n===zl)return i.RG_INTEGER;if(n===Hl)return i.RGBA_INTEGER;if(n===Qa||n===Ya||n===qa||n===Ka)if(a===Et)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Qa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ya)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===qa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ka)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Qa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ya)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===qa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ka)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===kl||n===Gl||n===Vl||n===Wl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===kl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Gl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Vl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Wl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Xl||n===Ql||n===Yl||n===ql||n===Kl||n===Ja||n===Jl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Xl||n===Ql)return a===Et?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Yl)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===ql)return r.COMPRESSED_R11_EAC;if(n===Kl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ja)return r.COMPRESSED_RG11_EAC;if(n===Jl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Zl||n===jl||n===$l||n===ec||n===tc||n===nc||n===ic||n===sc||n===rc||n===ac||n===oc||n===lc||n===cc||n===hc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Zl)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===jl)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===$l)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ec)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===tc)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===nc)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ic)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===sc)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===rc)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ac)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===oc)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===lc)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===cc)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===hc)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===uc||n===fc||n===dc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===uc)return a===Et?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===fc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===dc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===pc||n===mc||n===Za||n===gc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===pc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===mc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Za)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===gc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Js?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var KA=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,JA=`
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

}`,Du=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ra(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Zt({vertexShader:KA,fragmentShader:JA,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new zt(new Qi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Lu=class extends Mi{constructor(e,t){super();let n=this,s=null,r=1,a=null,l="local-floor",o=1,c=null,u=null,h=null,f=null,p=null,x=null,v=typeof XRWebGLBinding<"u",g=new Du,m={},_=t.getContextAttributes(),b=null,M=null,E=[],w=[],d=new Ue,y=null,I=null,P=new Yt;P.viewport=new nt;let L=new Yt;L.viewport=new nt;let z=[P,L],B=new Il,O=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ee){let te=E[ee];return te===void 0&&(te=new Rr,E[ee]=te),te.getTargetRaySpace()},this.getControllerGrip=function(ee){let te=E[ee];return te===void 0&&(te=new Rr,E[ee]=te),te.getGripSpace()},this.getHand=function(ee){let te=E[ee];return te===void 0&&(te=new Rr,E[ee]=te),te.getHandSpace()};function W(ee){let te=w.indexOf(ee.inputSource);if(te===-1)return;let le=E[te];le!==void 0&&(le.update(ee.inputSource,ee.frame,c||a),le.dispatchEvent({type:ee.type,data:ee.inputSource}))}function V(){s.removeEventListener("select",W),s.removeEventListener("selectstart",W),s.removeEventListener("selectend",W),s.removeEventListener("squeeze",W),s.removeEventListener("squeezestart",W),s.removeEventListener("squeezeend",W),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",j);for(let ee=0;ee<E.length;ee++){let te=w[ee];te!==null&&(w[ee]=null,E[ee].disconnect(te))}O=null,G=null,g.reset();for(let ee in m)delete m[ee];if(e.setRenderTarget(b),p=null,f=null,h=null,s=null,M=null,Re.stop(),n.isPresenting=!1,e.setPixelRatio(y),e.setSize(d.width,d.height,!1),I!==null){let ee=I.camera;ee.fov=I.fov,ee.zoom=I.zoom,ee.updateProjectionMatrix(),I=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ee){r=ee,n.isPresenting===!0&&Ge("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ee){l=ee,n.isPresenting===!0&&Ge("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(ee){c=ee},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return h===null&&v&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(ee){if(s=ee,s!==null){if(b=e.getRenderTarget(),s.addEventListener("select",W),s.addEventListener("selectstart",W),s.addEventListener("selectend",W),s.addEventListener("squeeze",W),s.addEventListener("squeezestart",W),s.addEventListener("squeezeend",W),s.addEventListener("end",V),s.addEventListener("inputsourceschange",j),_.xrCompatible!==!0&&await t.makeXRCompatible(),y=e.getPixelRatio(),e.getSize(d),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let le=null,be=null,xe=null;_.depth&&(xe=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,le=_.stencil?Pi:_i,be=_.stencil?Js:Wn);let ge={colorFormat:t.RGBA8,depthFormat:xe,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(ge),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),M=new qt(f.textureWidth,f.textureHeight,{format:Ln,type:yn,depthTexture:new ci(f.textureWidth,f.textureHeight,be,void 0,void 0,void 0,void 0,void 0,void 0,le),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let le={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,le),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),M=new qt(p.framebufferWidth,p.framebufferHeight,{format:Ln,type:yn,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(o),c=null,a=await s.requestReferenceSpace(l),Re.setContext(s),Re.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function j(ee){for(let te=0;te<ee.removed.length;te++){let le=ee.removed[te],be=w.indexOf(le);be>=0&&(w[be]=null,E[be].disconnect(le))}for(let te=0;te<ee.added.length;te++){let le=ee.added[te],be=w.indexOf(le);if(be===-1){for(let ge=0;ge<E.length;ge++)if(ge>=w.length){w.push(le),be=ge;break}else if(w[ge]===null){w[ge]=le,be=ge;break}if(be===-1)break}let xe=E[be];xe&&xe.connect(le)}}function k(ee,te){te===null?ee.matrixWorld.copy(ee.matrix):ee.matrixWorld.multiplyMatrices(te.matrixWorld,ee.matrix),ee.matrixWorldInverse.copy(ee.matrixWorld).invert()}this.updateCamera=function(ee){if(s===null)return;let te=ee.near,le=ee.far;g.texture!==null&&(g.depthNear>0&&(te=g.depthNear),g.depthFar>0&&(le=g.depthFar)),B.near=L.near=P.near=te,B.far=L.far=P.far=le,(O!==B.near||G!==B.far)&&(s.updateRenderState({depthNear:B.near,depthFar:B.far}),O=B.near,G=B.far),B.layers.mask=ee.layers.mask|6,P.layers.mask=B.layers.mask&-5,L.layers.mask=B.layers.mask&-3;let be=ee.parent,xe=B.cameras;k(B,be);for(let ge=0;ge<xe.length;ge++)k(xe[ge],be);B.projectionMatrix.copy(P.projectionMatrix),B.projectionMatrixInverse.copy(P.projectionMatrixInverse),I===null&&ee.isPerspectiveCamera&&(I={camera:ee,fov:ee.fov,zoom:ee.zoom}),K(ee,B,be)};function K(ee,te,le){le===null?ee.matrix.copy(te.matrixWorld):(ee.matrix.copy(le.matrixWorld),ee.matrix.invert(),ee.matrix.multiply(te.matrixWorld)),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.updateMatrixWorld(!0),ee.projectionMatrix.copy(te.projectionMatrix),ee.projectionMatrixInverse.copy(te.projectionMatrixInverse),ee.isPerspectiveCamera&&(ee.fov=Us*2*Math.atan(1/ee.projectionMatrix.elements[5]),ee.zoom=1)}this.getCamera=function(){return B},this.getFoveation=function(){if(!(f===null&&p===null))return o},this.setFoveation=function(ee){o=ee,f!==null&&(f.fixedFoveation=ee),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=ee)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(B)},this.getCameraTexture=function(ee){return m[ee]};let oe=null;function de(ee,te){if(u=te.getViewerPose(c||a),x=te,u!==null){let le=u.views;p!==null&&(e.setRenderTargetFramebuffer(M,p.framebuffer),e.setRenderTarget(M));let be=!1;le.length!==B.cameras.length&&(B.cameras.length=0,be=!0);for(let Ce=0;Ce<le.length;Ce++){let ke=le[Ce],$e=null;if(p!==null)$e=p.getViewport(ke);else{let vt=h.getViewSubImage(f,ke);$e=vt.viewport,Ce===0&&(e.setRenderTargetTextures(M,vt.colorTexture,vt.depthStencilTexture),e.setRenderTarget(M))}let Xe=z[Ce];Xe===void 0&&(Xe=new Yt,Xe.layers.enable(Ce),Xe.viewport=new nt,z[Ce]=Xe),Xe.matrix.fromArray(ke.transform.matrix),Xe.matrix.decompose(Xe.position,Xe.quaternion,Xe.scale),Xe.projectionMatrix.fromArray(ke.projectionMatrix),Xe.projectionMatrixInverse.copy(Xe.projectionMatrix).invert(),Xe.viewport.set($e.x,$e.y,$e.width,$e.height),Ce===0&&(B.matrix.copy(Xe.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale)),be===!0&&B.cameras.push(Xe)}let xe=s.enabledFeatures;if(xe&&xe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){h=n.getBinding();let Ce=h.getDepthInformation(le[0]);Ce&&Ce.isValid&&Ce.texture&&g.init(Ce,s.renderState)}if(xe&&xe.includes("camera-access")&&v){e.state.unbindTexture(),h=n.getBinding();for(let Ce=0;Ce<le.length;Ce++){let ke=le[Ce].camera;if(ke){let $e=m[ke];$e||($e=new Ra,m[ke]=$e);let Xe=h.getCameraImage(ke);$e.sourceTexture=Xe}}}}for(let le=0;le<E.length;le++){let be=w[le],xe=E[le];be!==null&&xe!==void 0&&xe.update(be,te,c||a)}oe&&oe(ee,te),te.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:te}),x=null}let Re=new Kp;Re.setAnimationLoop(de),this.setAnimationLoop=function(ee){oe=ee},this.dispose=function(){}}},ZA=new We,rm=new je;rm.set(-1,0,0,0,1,0,0,0,1);function jA(i,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,yu(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,_,b,M){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),h(g,m)):m.isMeshPhongMaterial?(r(g,m),u(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),f(g,m),m.isMeshPhysicalMaterial&&p(g,m,M)):m.isMeshMatcapMaterial?(r(g,m),x(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),v(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&l(g,m)):m.isPointsMaterial?o(g,m,_,b):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===fn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===fn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let _=e.get(m),b=_.envMap,M=_.envMapRotation;b&&(g.envMap.value=b,g.envMapRotation.value.setFromMatrix4(ZA.makeRotationFromEuler(M)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(rm),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function l(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function o(g,m,_,b){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*_,g.scale.value=b*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function u(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function h(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function f(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function p(g,m,_){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===fn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function x(g,m){m.matcap&&(g.matcap.value=m.matcap)}function v(g,m){let _=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function $A(i,e,t,n){let s={},r={};function a(_,b){let M=b.program;n.uniformBlockBinding(_,M,s[_.id])}function l(_,b){let M=s[_.id];M===void 0&&(x(_),M=o(_),s[_.id]=M,_.addEventListener("dispose",g));let E=b.program;n.updateUBOMapping(_,E);let w=e.render.frame;r[_.id]!==w&&(c(_),r[_.id]=w)}function o(_){let b=i.createBuffer(),M=_.__size,E=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,M,E),i.bindBuffer(i.UNIFORM_BUFFER,null),b}function c(_){let b=s[_.id],M=_.uniforms,E=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let w=0,d=M.length;w<d;w++){let y=M[w];if(Array.isArray(y))for(let I=0,P=y.length;I<P;I++)u(y[I],w,I,E);else u(y,w,0,E)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(_,b,M,E){if(f(_,b,M,E)===!0){let w=_.__offset,d=_.value;if(Array.isArray(d)){let y=0;for(let I=0;I<d.length;I++){let P=d[I],L=v(P,!0);h(P,_.__data,y),y+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else h(d,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,w,_.__data)}}function h(_,b,M){typeof _=="number"||typeof _=="boolean"?b[M]=_:_.isMatrix3?(b[M]=_.elements[0],b[M+1]=_.elements[1],b[M+2]=_.elements[2],b[M+3]=0,b[M+4]=_.elements[3],b[M+5]=_.elements[4],b[M+6]=_.elements[5],b[M+7]=0,b[M+8]=_.elements[6],b[M+9]=_.elements[7],b[M+10]=_.elements[8],b[M+11]=0):ArrayBuffer.isView(_)?b.set(_.subarray(0,b.length-M),M):_.toArray(b,M)}function f(_,b,M,E){let w=_.value,d=b+"_"+M;if(Array.isArray(w)){E[d]===void 0&&(E[d]=[]);let y=E[d],I=!1;for(let P=0;P<w.length;P++)p(w[P],y,P)===!0&&(I=!0);return I}return p(w,E,d)}function p(_,b,M){if(b[M]===void 0)return typeof _=="number"||typeof _=="boolean"?b[M]=_:ArrayBuffer.isView(_)?b[M]=_.slice():b[M]=_.clone(),!0;{let E=b[M];if(typeof _=="number"||typeof _=="boolean"){if(E!==_)return b[M]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(E.equals(_)===!1)return E.copy(_),!0}}return!1}function x(_){let b=_.uniforms,M=0,E=16;for(let d=0,y=b.length;d<y;d++){let I=Array.isArray(b[d])?b[d]:[b[d]];for(let P=0,L=I.length;P<L;P++){let z=I[P],B=Array.isArray(z.value)?z.value:[z.value],O=Array.isArray(b[d])||Array.isArray(z.value),G=M;for(let V=0,j=B.length;V<j;V++){let k=B[V],K=v(k,O),oe=M%E,de=oe%K.boundary,Re=oe+de;M+=de,Re!==0&&E-Re<K.storage&&(M+=E-Re),V===0&&(G=M),M+=K.storage}let W=z.type==="int"?Int32Array:z.type==="uint"?Uint32Array:Float32Array;z.__data=new W((M-G)/Float32Array.BYTES_PER_ELEMENT),z.__offset=G}}let w=M%E;return w>0&&(M+=E-w),_.__size=M,_.__cache={},this}function v(_,b){let M={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(M.boundary=4,M.storage=4):_.isVector2?(M.boundary=8,M.storage=8):_.isVector3||_.isColor?(M.boundary=16,M.storage=12):_.isVector4?(M.boundary=16,M.storage=16):_.isMatrix3?(M.boundary=16,M.storage=48):_.isMatrix4?(M.boundary=16,M.storage=64):_.isTexture?Ge("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(M.boundary=16,M.storage=_.byteLength):Ge("WebGLRenderer: Unsupported uniform value type.",_),b===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function g(_){let b=_.target;b.removeEventListener("dispose",g),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function m(){for(let _ in s)i.deleteBuffer(s[_]);s={},r={}}return{bind:a,update:l,dispose:m}}var e_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Di=null;function t_(){return Di===null&&(Di=new Tn(e_,16,16,ys,Vt),Di.name="DFG_LUT",Di.minFilter=wt,Di.magFilter=wt,Di.wrapS=In,Di.wrapT=In,Di.generateMipmaps=!1,Di.needsUpdate=!0),Di}var Sc=class{constructor(e={}){let{canvas:t=Ap(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:l=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1,outputBufferType:p=yn}=e;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=n.getContextAttributes().alpha}else x=a;let v=p,g=new Set([Hl,zl,Ol]),m=new Set([yn,Wn,Vr,Js,Fl,Ul]),_=new Uint32Array(4),b=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,w=null,d=[],y=[],I=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ci,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,L=!1,z=null,B=null,O=null,G=null;this._outputColorSpace=Gt;let W=0,V=0,j=null,k=-1,K=null,oe=new nt,de=new nt,Re=null,ee=new ze(0),te=0,le=t.width,be=t.height,xe=1,ge=null,De=null,Ce=new nt(0,0,le,be),ke=new nt(0,0,le,be),$e=!1,Xe=new Ei,vt=new xl,Qe=!1,Nt=!1,ct=new We,qe=new F,pt=new nt,yt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Pt=!1;function H(){return j===null?xe:1}let R=n;function Q(T,U){return t.getContext(T,U)}let re,ve,J,Be,me,X,C,S,N,ae,$,ue,he,ne,se,Ae,Le,D,ie,fe,ye,Se,we;try{let T={alpha:!0,depth:s,stencil:r,antialias:l,premultipliedAlpha:o,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",st,!1),t.addEventListener("webglcontextrestored",He,!1),t.addEventListener("webglcontextcreationerror",Ee,!1),R===null){let U="webgl2";if(R=Q(U,T),R===null)throw Q(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ke()}catch(T){throw t.removeEventListener("webglcontextlost",st,!1),t.removeEventListener("webglcontextrestored",He,!1),t.removeEventListener("webglcontextcreationerror",Ee,!1),Ye("WebGLRenderer: "+T.message),T}function Ke(){re=new fy(R),re.init(),ye=new qA(R,re),ve=new ty(R,re,e,ye),J=new QA(R,re),ve.reversedDepthBuffer&&f&&J.buffers.depth.setReversed(!0),B=R.createFramebuffer(),O=R.createFramebuffer(),G=R.createFramebuffer(),Be=new my(R),me=new DA,X=new YA(R,re,J,me,ve,ye,Be),C=new uy(P),S=new pg(R),Se=new $v(R,S),N=new dy(R,S,Be,Se),ae=new xy(R,N,S,Se,Be),D=new gy(R,ve,X),se=new ny(me),$=new IA(P,C,re,ve,Se,se),ue=new jA(P,me),he=new BA,ne=new HA(re),Le=new jv(P,C,J,ae,x,o),Ae=new XA(P,ae,ve),we=new $A(R,Be,ve,J),ie=new ey(R,re,Be),fe=new py(R,re,Be),Be.programs=$.programs,P.capabilities=ve,P.extensions=re,P.properties=me,P.renderLists=he,P.shadowMap=Ae,P.state=J,P.info=Be}v!==yn&&(I=new yy(v,t.width,t.height,l,s,r));let pe=new Lu(P,R);this.xr=pe,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){let T=re.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=re.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return xe},this.setPixelRatio=function(T){T===void 0||T===xe||(xe=T,this.setSize(le,be,!1))},this.getSize=function(T){return T.set(le,be)},this.setSize=function(T,U,Z=!0){if(pe.isPresenting){Ge("WebGLRenderer: Can't change size while VR device is presenting.");return}le=T,be=U,t.width=Math.floor(T*xe),t.height=Math.floor(U*xe),Z===!0&&(t.style.width=T+"px",t.style.height=U+"px"),I!==null&&I.setSize(t.width,t.height),this.setViewport(0,0,T,U)},this.getDrawingBufferSize=function(T){return T.set(le*xe,be*xe).floor()},this.setDrawingBufferSize=function(T,U,Z){le=T,be=U,xe=Z,t.width=Math.floor(T*Z),t.height=Math.floor(U*Z),I!==null&&I.setSize(t.width,t.height),this.setViewport(0,0,T,U)},this.setEffects=function(T){if(v===yn){Ye("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let U=0;U<T.length;U++)if(T[U].isOutputPass===!0){Ge("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(oe)},this.getViewport=function(T){return T.copy(Ce)},this.setViewport=function(T,U,Z,Y){T.isVector4?Ce.set(T.x,T.y,T.z,T.w):Ce.set(T,U,Z,Y),J.viewport(oe.copy(Ce).multiplyScalar(H()).round())},this.getScissor=function(T){return T.copy(ke)},this.setScissor=function(T,U,Z,Y){T.isVector4?ke.set(T.x,T.y,T.z,T.w):ke.set(T,U,Z,Y),J.scissor(de.copy(ke).multiplyScalar(H()).round())},this.getScissorTest=function(){return $e},this.setScissorTest=function(T){J.setScissorTest($e=T)},this.setOpaqueSort=function(T){ge=T},this.setTransparentSort=function(T){De=T},this.getClearColor=function(T){return T.copy(Le.getClearColor())},this.setClearColor=function(){Le.setClearColor(...arguments)},this.getClearAlpha=function(){return Le.getClearAlpha()},this.setClearAlpha=function(){Le.setClearAlpha(...arguments)},this.clear=function(T=!0,U=!0,Z=!0){let Y=0;if(T){let q=!1;if(j!==null){let _e=j.texture.format;q=g.has(_e)}if(q){let _e=j.texture.type,Ne=m.has(_e),Me=Le.getClearColor(),Pe=Le.getClearAlpha(),Ve=Me.r,Je=Me.g,gt=Me.b;Ne?(_[0]=Ve,_[1]=Je,_[2]=gt,_[3]=Pe,R.clearBufferuiv(R.COLOR,0,_)):(b[0]=Ve,b[1]=Je,b[2]=gt,b[3]=Pe,R.clearBufferiv(R.COLOR,0,b))}else Y|=R.COLOR_BUFFER_BIT}U&&(Y|=R.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Z&&(Y|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Y!==0&&R.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),z=T},this.dispose=function(){t.removeEventListener("webglcontextlost",st,!1),t.removeEventListener("webglcontextrestored",He,!1),t.removeEventListener("webglcontextcreationerror",Ee,!1),I!==null&&I.dispose(),Le.dispose(),he.dispose(),ne.dispose(),X.dispose(),me.dispose(),C.dispose(),ae.dispose(),N.dispose(),Se.dispose(),we.dispose(),$.dispose(),pe.dispose(),pe.removeEventListener("sessionstart",Wf),pe.removeEventListener("sessionend",Xf),Ts.stop()};function st(T){T.preventDefault(),va("WebGLRenderer: Context Lost."),L=!0}function He(){va("WebGLRenderer: Context Restored."),L=!1;let T=Be.autoReset,U=Ae.enabled,Z=Ae.autoUpdate,Y=Ae.needsUpdate,q=Ae.type;Ke(),Be.autoReset=T,Ae.enabled=U,Ae.autoUpdate=Z,Ae.needsUpdate=Y,Ae.type=q}function Ee(T){Ye("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function ot(T){let U=T.target;U.removeEventListener("dispose",ot),Xt(U)}function Xt(T){ii(T),me.remove(T)}function ii(T){let U=me.get(T).programs;U!==void 0&&(U.forEach(function(Z){$.releaseProgram(Z)}),(T.isShaderMaterial||T.isNodeMaterial)&&$.releaseShaderCache(T))}this.renderBufferDirect=function(T,U,Z,Y,q,_e){U===null&&(U=yt);let Ne=q.isMesh&&q.matrixWorld.determinantAffine()<0,Me=s0(T,U,Z,Y,q);J.setMaterial(Y,Ne);let Pe=Z.index,Ve=1;if(Y.wireframe===!0){if(Pe=N.getWireframeAttribute(Z),Pe===void 0)return;Ve=2}let Je=Z.drawRange,gt=Z.attributes.position,Oe=Je.start*Ve,dt=(Je.start+Je.count)*Ve;_e!==null&&(Oe=Math.max(Oe,_e.start*Ve),dt=Math.min(dt,(_e.start+_e.count)*Ve)),Pe!==null?(Oe=Math.max(Oe,0),dt=Math.min(dt,Pe.count)):gt!=null&&(Oe=Math.max(Oe,0),dt=Math.min(dt,gt.count));let kt=dt-Oe;if(kt<0||kt===1/0)return;Se.setup(q,Y,Me,Z,Pe);let Bt,It=ie;if(Pe!==null&&(Bt=S.get(Pe),It=fe,It.setIndex(Bt)),q.isMesh)Y.wireframe===!0?(J.setLineWidth(Y.wireframeLinewidth*H()),It.setMode(R.LINES)):It.setMode(R.TRIANGLES);else if(q.isLine){let mn=Y.linewidth;mn===void 0&&(mn=1),J.setLineWidth(mn*H()),q.isLineSegments?It.setMode(R.LINES):q.isLineLoop?It.setMode(R.LINE_LOOP):It.setMode(R.LINE_STRIP)}else q.isPoints?It.setMode(R.POINTS):q.isSprite&&It.setMode(R.TRIANGLES);if(q.isBatchedMesh)if(re.get("WEBGL_multi_draw"))It.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let mn=q._multiDrawStarts,Fe=q._multiDrawCounts,Sn=q._multiDrawCount,_t=Pe?S.get(Pe).bytesPerElement:1,Rs=me.get(Y).currentProgram.getUniforms();for(let gn=0;gn<Sn;gn++)Rs.setValue(R,"_gl_DrawID",gn),It.render(mn[gn]/_t,Fe[gn])}else if(q.isInstancedMesh)It.renderInstances(Oe,kt,q.count);else if(Z.isInstancedBufferGeometry){let mn=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,Fe=Math.min(Z.instanceCount,mn);It.renderInstances(Oe,kt,Fe)}else It.render(Oe,kt)};function Vf(T,U,Z,Y){z!==null&&T.isNodeMaterial&&z.setObject(Y,T),Qe===!0&&se.setState(T,Z,!1),T.transparent===!0&&T.side===Ot&&T.forceSinglePass===!1?(T.side=fn,T.needsUpdate=!0,sa(T,U,Y),T.side=Ri,T.needsUpdate=!0,sa(T,U,Y),T.side=Ot):sa(T,U,Y)}this.compile=function(T,U,Z=null){Z===null&&(Z=T),z!==null&&z.renderStart(T,U,Z),w=ne.get(Z),w.init(U),y.push(w),Z.traverseVisible(function(q){q.isLight&&q.layers.test(U.layers)&&(w.pushLight(q),q.castShadow&&w.pushShadow(q))}),T!==Z&&T.traverseVisible(function(q){q.isLight&&q.layers.test(U.layers)&&(w.pushLight(q),q.castShadow&&w.pushShadow(q))}),w.setupLights(),z!==null&&z.updateLights(w.state.lightsArray),Nt=this.localClippingEnabled,Qe=se.init(this.clippingPlanes,Nt),Qe===!0&&se.setGlobalState(this.clippingPlanes,U),z!==null&&Ae.render(w.state.shadowsArray,Z,U);let Y=new Set;return T.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let _e=q.material;if(_e)if(Array.isArray(_e))for(let Ne=0;Ne<_e.length;Ne++){let Me=_e[Ne];Vf(Me,Z,U,q),Y.add(Me)}else Vf(_e,Z,U,q),Y.add(_e)}),w=y.pop(),z!==null&&z.renderEnd(),Y},this.compileAsync=function(T,U,Z=null){let Y=this.compile(T,U,Z);return new Promise(q=>{function _e(){if(Y.forEach(function(Ne){let Pe=me.get(Ne).currentProgram;(Pe===void 0||Pe.isReady())&&Y.delete(Ne)}),Y.size===0){q(T);return}setTimeout(_e,10)}re.get("KHR_parallel_shader_compile")!==null?_e():setTimeout(_e,10)})};let hh=null;function n0(T){hh&&hh(T)}function Wf(){Ts.stop()}function Xf(){Ts.start()}let Ts=new Kp;Ts.setAnimationLoop(n0),typeof self<"u"&&Ts.setContext(self),this.setAnimationLoop=function(T){hh=T,pe.setAnimationLoop(T),T===null?Ts.stop():Ts.start()},pe.addEventListener("sessionstart",Wf),pe.addEventListener("sessionend",Xf),this.render=function(T,U){if(U!==void 0&&U.isCamera!==!0){Ye("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;z!==null&&z.renderStart(T,U);let Z=pe.enabled===!0&&pe.isPresenting===!0,Y=I!==null&&(j===null||Z)&&I.begin(P,j);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),pe.enabled===!0&&pe.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(pe.cameraAutoUpdate===!0&&pe.updateCamera(U),U=pe.getCamera()),T.isScene===!0&&T.onBeforeRender(P,T,U,j),w=ne.get(T,y.length),w.init(U),w.state.textureUnits=X.getTextureUnits(),y.push(w),ct.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera?vt.setFromArrayCamera(U):Xe.setFromProjectionMatrix(ct,qn,U.reversedDepth),Nt=this.localClippingEnabled,Qe=se.init(this.clippingPlanes,Nt),E=he.get(T,d.length),E.init(),d.push(E),this.info.render.frame++,pe.enabled===!0&&pe.isPresenting===!0){let Ne=P.xr.getDepthSensingMesh();Ne!==null&&uh(Ne,U,-1/0,P.sortObjects)}uh(T,U,0,P.sortObjects),E.finish(),z!==null&&z.updateLights(w.state.lightsArray),P.sortObjects===!0&&E.sort(ge,De),Pt=pe.enabled===!1||pe.isPresenting===!1||pe.hasDepthSensing()===!1,Pt&&Le.addToRenderList(E,T),this.info.autoReset===!0&&this.info.reset(),Qe===!0&&se.beginShadows();let q=w.state.shadowsArray;if(Ae.render(q,T,U),Qe===!0&&se.endShadows(),(Y&&I.hasRenderPass())===!1){let Ne=E.opaque,Me=E.transmissive;if(w.setupLights(),U.isArrayCamera){let Pe=U.cameras;if(Me.length>0)for(let Ve=0,Je=Pe.length;Ve<Je;Ve++){let gt=Pe[Ve];Yf(Ne,Me,T,gt)}Pt&&Le.render(T);for(let Ve=0,Je=Pe.length;Ve<Je;Ve++){let gt=Pe[Ve];Qf(E,T,gt,gt.viewport)}}else Me.length>0&&Yf(Ne,Me,T,U),Pt&&Le.render(T),Qf(E,T,U)}j!==null&&V===0&&(X.updateMultisampleRenderTarget(j),X.updateRenderTargetMipmap(j)),Y&&I.end(P),T.isScene===!0&&T.onAfterRender(P,T,U),Se.resetDefaultState(),k=-1,K=null,y.pop(),y.length>0?(w=y[y.length-1],X.setTextureUnits(w.state.textureUnits),Qe===!0&&se.setGlobalState(P.clippingPlanes,w.state.camera)):w=null,d.pop(),d.length>0?E=d[d.length-1]:E=null,z!==null&&z.renderEnd()};function uh(T,U,Z,Y){if(T.visible===!1)return;if(T.layers.test(U.layers)){if(T.isGroup)Z=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(U);else if(T.isLight)w.pushLight(T),T.castShadow&&w.pushShadow(T);else if(T.isSprite){let Ne=U.isArrayCamera?vt:Xe;if(!T.frustumCulled||T.intersectsFrustum(Ne)){Y&&pt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(ct);let Me=ae.update(T),Pe=T.material;Pe.visible&&E.push(T,Me,Pe,Z,pt.z,null,U)}}else if(T.isMesh||T.isLine||T.isPoints){let Ne=U.isArrayCamera?vt:Xe;if(!T.frustumCulled||T.intersectsFrustum(Ne)){let Me=ae.update(T),Pe=T.material;if(Y&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),pt.copy(T.boundingSphere.center)):(Me.boundingSphere===null&&Me.computeBoundingSphere(),pt.copy(Me.boundingSphere.center)),pt.applyMatrix4(T.matrixWorld).applyMatrix4(ct)),Array.isArray(Pe)){let Ve=Me.groups;for(let Je=0,gt=Ve.length;Je<gt;Je++){let Oe=Ve[Je],dt=Pe[Oe.materialIndex];dt&&dt.visible&&E.push(T,Me,dt,Z,pt.z,Oe,U)}}else Pe.visible&&E.push(T,Me,Pe,Z,pt.z,null,U)}}}let _e=T.children;for(let Ne=0,Me=_e.length;Ne<Me;Ne++)uh(_e[Ne],U,Z,Y)}function Qf(T,U,Z,Y){let{opaque:q,transmissive:_e,transparent:Ne}=T;w.setupLightsView(Z),Qe===!0&&se.setGlobalState(P.clippingPlanes,Z),Y&&J.viewport(oe.copy(Y)),q.length>0&&To(q,U,Z),_e.length>0&&To(_e,U,Z),Ne.length>0&&To(Ne,U,Z),J.buffers.depth.setTest(!0),J.buffers.depth.setMask(!0),J.buffers.color.setMask(!0),J.setPolygonOffset(!1)}function Yf(T,U,Z,Y){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[Y.id]===void 0){let Oe=re.has("EXT_color_buffer_half_float")||re.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[Y.id]=new qt(1,1,{generateMipmaps:!0,type:Oe?Vt:yn,minFilter:Vn,samples:Math.max(4,ve.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ht.workingColorSpace})}let _e=w.state.transmissionRenderTarget[Y.id],Ne=Y.viewport||oe;_e.setSize(Ne.z*P.transmissionResolutionScale,Ne.w*P.transmissionResolutionScale);let Me=P.getRenderTarget(),Pe=P.getActiveCubeFace(),Ve=P.getActiveMipmapLevel();P.setRenderTarget(_e),P.getClearColor(ee),te=P.getClearAlpha(),te<1&&P.setClearColor(16777215,.5),P.clear(),Pt&&Le.render(Z);let Je=P.toneMapping;P.toneMapping=Ci;let gt=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),w.setupLightsView(Y),Qe===!0&&se.setGlobalState(P.clippingPlanes,Y),To(T,Z,Y),X.updateMultisampleRenderTarget(_e),X.updateRenderTargetMipmap(_e),re.has("WEBGL_multisampled_render_to_texture")===!1){let Oe=!1;for(let dt=0,kt=U.length;dt<kt;dt++){let Bt=U[dt],{object:It,geometry:mn,material:Fe,group:Sn}=Bt;if(Fe.side===Ot&&It.layers.test(Y.layers)){let _t=Fe.side;Fe.side=fn,Fe.needsUpdate=!0,qf(It,Z,Y,mn,Fe,Sn),Fe.side=_t,Fe.needsUpdate=!0,Oe=!0}}Oe===!0&&(X.updateMultisampleRenderTarget(_e),X.updateRenderTargetMipmap(_e))}P.setRenderTarget(Me,Pe,Ve),P.setClearColor(ee,te),gt!==void 0&&(Y.viewport=gt),P.toneMapping=Je}function To(T,U,Z){let Y=U.isScene===!0?U.overrideMaterial:null;for(let q=0,_e=T.length;q<_e;q++){let Ne=T[q],{object:Me,geometry:Pe,group:Ve}=Ne,Je=Ne.material;Je.allowOverride===!0&&Y!==null&&(Je=Y),Me.layers.test(Z.layers)&&qf(Me,U,Z,Pe,Je,Ve)}}function qf(T,U,Z,Y,q,_e){z!==null&&q.isNodeMaterial&&z.setObject(T,q),T.onBeforeRender(P,U,Z,Y,q,_e),T.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),q.onBeforeRender(P,U,Z,Y,T,_e),q.transparent===!0&&q.side===Ot&&q.forceSinglePass===!1?(q.side=fn,q.needsUpdate=!0,P.renderBufferDirect(Z,U,Y,q,T,_e),q.side=Ri,q.needsUpdate=!0,P.renderBufferDirect(Z,U,Y,q,T,_e),q.side=Ot):P.renderBufferDirect(Z,U,Y,q,T,_e),T.onAfterRender(P,U,Z,Y,q,_e)}function Kf(T){let U=0;for(let Z of T)Z.texture!==null&&U++;return U}function sa(T,U,Z){U.isScene!==!0&&(U=yt);let Y=me.get(T),q=w.state.lights,_e=w.state.shadowsArray,Ne=q.state.version,Me=$.getParameters(T,q.state,_e,U,Z,w.state.lightProbeGridArray),Pe=$.getProgramCacheKey(Me),Ve=Y.programs;Y.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?U.environment:null,Y.fog=U.fog;let Je=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;Y.envMap=C.get(T.envMap||Y.environment,Je),Y.envMapRotation=Y.environment!==null&&T.envMap===null?U.environmentRotation:T.envMapRotation,Ve===void 0&&(T.addEventListener("dispose",ot),Ve=new Map,Y.programs=Ve,Y.programVariants=new Map);let gt=Ve.get(Pe);if(gt!==void 0){if(Y.currentProgram===gt&&Y.lightsStateVersion===Ne)return Zf(T,Me),gt}else Me.uniforms=$.getUniforms(T),z!==null&&T.isNodeMaterial&&z.build(T,Z,Me),T.onBeforeCompile(Me,P),gt=$.acquireProgram(Me,Pe),Ve.set(Pe,gt),Y.uniforms=Me.uniforms;let Oe=Y.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Oe.clippingPlanes=se.uniform),Zf(T,Me),Y.needsLights=a0(T),Y.lightsStateVersion=Ne,Y.needsLights&&(Oe.ambientLightColor.value=q.state.ambient,Oe.sunLights.value=q.state.sun,Oe.sunLightShadows.value=q.state.sunShadow,Oe.directionalLights.value=q.state.directional,Oe.directionalLightShadows.value=q.state.directionalShadow,Oe.spotLights.value=q.state.spot,Oe.spotLightShadows.value=q.state.spotShadow,Oe.rectAreaLights.value=q.state.rectArea,Oe.ltc_1.value=q.state.rectAreaLTC1,Oe.ltc_2.value=q.state.rectAreaLTC2,Oe.pointLights.value=q.state.point,Oe.pointLightShadows.value=q.state.pointShadow,Oe.hemisphereLights.value=q.state.hemi,Oe.sunShadowMatrix.value=q.state.sunShadowMatrix,Oe.sunShadowCascade.value=q.state.sunShadowCascade,Oe.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Oe.spotLightMatrix.value=q.state.spotLightMatrix,Oe.spotLightMap.value=q.state.spotLightMap,Oe.pointShadowMatrix.value=q.state.pointShadowMatrix),Y.numLightProbeGrids=Kf(w.state.lightProbeGridArray),Y.currentProgram=gt,Y.uniformsList=null,gt}function i0(T,U,Z,Y,q){let _e=me.get(T),Ne=_e.currentProgram.id+","+Y+","+q,Me=_e.programVariants.get(Ne);return Me===void 0?(Me=sa(T,U,Z),_e.programVariants.set(Ne,Me)):(_e.currentProgram=Me,_e.uniformsList=null,_e.outputColorSpace=Y,_e.toneMapping=q),Me}function Jf(T){if(T.uniformsList===null){let U=T.currentProgram.getUniforms();T.uniformsList=Qr.seqWithValue(U.seq,T.uniforms)}return T.uniformsList}function Zf(T,U){let Z=me.get(T);Z.outputColorSpace=U.outputColorSpace,Z.batching=U.batching,Z.batchingColor=U.batchingColor,Z.instancing=U.instancing,Z.instancingColor=U.instancingColor,Z.instancingMorph=U.instancingMorph,Z.skinning=U.skinning,Z.morphTargets=U.morphTargets,Z.morphNormals=U.morphNormals,Z.morphColors=U.morphColors,Z.morphTargetsCount=U.morphTargetsCount,Z.numClippingPlanes=U.numClippingPlanes,Z.numIntersection=U.numClipIntersection,Z.vertexAlphas=U.vertexAlphas,Z.vertexTangents=U.vertexTangents,Z.toneMapping=U.toneMapping}function s0(T,U,Z,Y,q){U.isScene!==!0&&(U=yt),X.resetTextureUnits();let _e=U.fog,Ne=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial?U.environment:null,Me=j===null?P.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:ht.workingColorSpace,Pe=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial&&!Y.envMap||Y.isMeshPhongMaterial&&!Y.envMap,Ve=C.get(Y.envMap||Ne,Pe),Je=Y.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,gt=!!Z.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Oe=!!Z.morphAttributes.position,dt=!!Z.morphAttributes.normal,kt=!!Z.morphAttributes.color,Bt=Ci;Y.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(Bt=P.toneMapping);let It=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,mn=It!==void 0?It.length:0,Fe=me.get(Y),Sn=w.state.lights;if(Qe===!0&&(Nt===!0||T!==K)){let Ft=T===K&&Y.id===k;se.setState(Y,T,Ft)}let _t=!1,Rs=!1;Y.version===Fe.__version?Fe.needsLights&&Fe.lightsStateVersion!==Sn.state.version||q.isBatchedMesh&&Fe.batching===!1||!q.isBatchedMesh&&Fe.batching===!0||q.isBatchedMesh&&Fe.batchingColor===!0&&q._colorsTexture===null||q.isBatchedMesh&&Fe.batchingColor===!1&&q._colorsTexture!==null||q.isInstancedMesh&&Fe.instancing===!1||!q.isInstancedMesh&&Fe.instancing===!0||q.isSkinnedMesh&&Fe.skinning===!1||!q.isSkinnedMesh&&Fe.skinning===!0||q.isInstancedMesh&&Fe.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&Fe.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&Fe.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&Fe.instancingMorph===!1&&q.morphTexture!==null||Fe.envMap!==Ve||Y.fog===!0&&Fe.fog!==_e||Fe.numClippingPlanes!==void 0&&(Fe.numClippingPlanes!==se.numPlanes||Fe.numIntersection!==se.numIntersection)||Fe.vertexAlphas!==Je||Fe.vertexTangents!==gt||Fe.morphTargets!==Oe||Fe.morphNormals!==dt||Fe.morphColors!==kt||Fe.morphTargetsCount!==mn||Fe.numLightProbeGrids!==Kf(w.state.lightProbeGridArray)?_t=!0:(Fe.outputColorSpace!==Me||Fe.toneMapping!==Bt)&&(Rs=!0):(_t=!0,Fe.__version=Y.version);let gn=Fe.currentProgram;(_t===!0||Rs===!0)&&(gn=Rs===!0?i0(Y,U,q,Me,Bt):sa(Y,U,q),z&&Y.isNodeMaterial&&z.onUpdateProgram(Y,gn,Fe));let Ro=!1,cs=!1,Cs=!1,At=gn.getUniforms(),nn=Fe.uniforms;if(J.useProgram(gn.program)&&(Ro=!0,cs=!0,Cs=!0),Y.id!==k&&(k=Y.id,cs=!0),Ro||K!==T){J.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),At.setValue(R,"projectionMatrix",T.projectionMatrix),At.setValue(R,"viewMatrix",T.matrixWorldInverse);let Jt=At.map.cameraPosition;Jt!==void 0&&Jt.setValue(R,qe.setFromMatrixPosition(T.matrixWorld)),ve.logarithmicDepthBuffer&&At.setValue(R,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&At.setValue(R,"isOrthographic",T.isOrthographicCamera===!0),K!==T&&(K=T,cs=!0,Cs=!0)}if(Fe.needsLights&&(Sn.state.sunShadowMap.length>0&&At.setValue(R,"sunShadowMap",Sn.state.sunShadowMap,X),Sn.state.directionalShadowMap.length>0&&At.setValue(R,"directionalShadowMap",Sn.state.directionalShadowMap,X),Sn.state.spotShadowMap.length>0&&At.setValue(R,"spotShadowMap",Sn.state.spotShadowMap,X),Sn.state.pointShadowMap.length>0&&At.setValue(R,"pointShadowMap",Sn.state.pointShadowMap,X)),q.isSkinnedMesh){At.setOptional(R,q,"bindMatrix"),At.setOptional(R,q,"bindMatrixInverse");let Ft=q.skeleton;Ft&&(Ft.boneTexture===null&&Ft.computeBoneTexture(),At.setValue(R,"boneTexture",Ft.boneTexture,X))}q.isBatchedMesh&&(At.setOptional(R,q,"batchingTexture"),At.setValue(R,"batchingTexture",q._matricesTexture,X),At.setOptional(R,q,"batchingIdTexture"),At.setValue(R,"batchingIdTexture",q._indirectTexture,X),At.setOptional(R,q,"batchingColorTexture"),q._colorsTexture!==null&&At.setValue(R,"batchingColorTexture",q._colorsTexture,X));let si=Z.morphAttributes;if((si.position!==void 0||si.normal!==void 0||si.color!==void 0)&&D.update(q,Z,gn),(cs||Fe.receiveShadow!==q.receiveShadow)&&(Fe.receiveShadow=q.receiveShadow,At.setValue(R,"receiveShadow",q.receiveShadow)),(Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial)&&Y.envMap===null&&U.environment!==null&&(nn.envMapIntensity.value=U.environmentIntensity),nn.dfgLUT!==void 0&&(nn.dfgLUT.value=t_()),cs){if(At.setValue(R,"toneMappingExposure",P.toneMappingExposure),Fe.needsLights&&r0(nn,Cs),_e&&Y.fog===!0&&ue.refreshFogUniforms(nn,_e),ue.refreshMaterialUniforms(nn,Y,xe,be,w.state.transmissionRenderTarget[T.id]),Fe.needsLights&&Fe.numLightProbeGrids>0){let Ft=M,Jt=0;for(let xi of w.state.lightProbeGridArray)xi.texture!==null&&(Ft.textures[Jt]=xi.texture,Ft.min[Jt]=xi.boundingBox.min,Ft.max[Jt]=xi.boundingBox.max,Ft.resolution[Jt]=xi.resolution,Ft.intensity[Jt]=xi.intensity,Jt++);for(let xi in Ft)Ft[xi].length=Jt;nn.probesSH.value=Ft.textures,nn.probesMin.value=Ft.min,nn.probesMax.value=Ft.max,nn.probesResolution.value=Ft.resolution,nn.probesIntensity.value=Ft.intensity}Qr.upload(R,Jf(Fe),nn,X)}if(Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(Qr.upload(R,Jf(Fe),nn,X),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&At.setValue(R,"center",q.center),At.setValue(R,"modelViewMatrix",q.modelViewMatrix),At.setValue(R,"normalMatrix",q.normalMatrix),At.setValue(R,"modelMatrix",q.matrixWorld),Y.uniformsGroups!==void 0){let Ft=Y.uniformsGroups;for(let Jt=0,xi=Ft.length;Jt<xi;Jt++){let $f=Ft[Jt];we.update($f,gn),we.bind($f,gn)}}return gn}function r0(T,U){T.ambientLightColor.needsUpdate=U,T.sunLights.needsUpdate=U,T.sunLightShadows.needsUpdate=U,T.directionalLights.needsUpdate=U,T.directionalLightShadows.needsUpdate=U,T.pointLights.needsUpdate=U,T.pointLightShadows.needsUpdate=U,T.spotLights.needsUpdate=U,T.spotLightShadows.needsUpdate=U,T.rectAreaLights.needsUpdate=U,T.hemisphereLights.needsUpdate=U}function a0(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return W},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return j},this.setRenderTargetTextures=function(T,U,Z){let Y=me.get(T);Y.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),me.get(T.texture).__webglTexture=U,me.get(T.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:Z,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,U){let Z=me.get(T);Z.__webglFramebuffer=U,Z.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(T,U=0,Z=0){j=T,W=U,V=Z;let Y=null,q=!1,_e=!1;if(T){let Me=me.get(T);if(Me.__useDefaultFramebuffer!==void 0){J.bindFramebuffer(R.FRAMEBUFFER,Me.__webglFramebuffer),oe.copy(T.viewport),de.copy(T.scissor),Re=T.scissorTest,J.viewport(oe),J.scissor(de),J.setScissorTest(Re),k=-1;return}else if(Me.__webglFramebuffer===void 0)X.setupRenderTarget(T);else if(Me.__hasExternalTextures)X.rebindTextures(T,me.get(T.texture).__webglTexture,me.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Je=T.depthTexture;if(Me.__boundDepthTexture!==Je){if(Je!==null&&me.has(Je)&&(T.width!==Je.image.width||T.height!==Je.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");X.setupDepthRenderbuffer(T)}}let Pe=T.texture;(Pe.isData3DTexture||Pe.isDataArrayTexture||Pe.isCompressedArrayTexture)&&(_e=!0);let Ve=me.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Ve[U])?Y=Ve[U][Z]:Y=Ve[U],q=!0):T.samples>0&&X.useMultisampledRTT(T)===!1?Y=me.get(T).__webglMultisampledFramebuffer:Array.isArray(Ve)?Y=Ve[Z]:Y=Ve,oe.copy(T.viewport),de.copy(T.scissor),Re=T.scissorTest}else oe.copy(Ce).multiplyScalar(xe).round(),de.copy(ke).multiplyScalar(xe).round(),Re=$e;if(Z!==0&&(Y=B),J.bindFramebuffer(R.FRAMEBUFFER,Y)&&J.drawBuffers(T,Y),J.viewport(oe),J.scissor(de),J.setScissorTest(Re),q){let Me=me.get(T.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+U,Me.__webglTexture,Z)}else if(_e){let Me=U;for(let Pe=0;Pe<T.textures.length;Pe++){let Ve=me.get(T.textures[Pe]);R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0+Pe,Ve.__webglTexture,Z,Me)}}else if(T!==null&&Z!==0){let Me=me.get(T.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,Me.__webglTexture,Z)}k=-1};function jf(T){let U=me.get(T);return(U.__readFormat!==T.format||U.__readType!==T.type)&&(U.__readFormat=T.format,U.__readType=T.type,U.__formatReadable=ve.textureFormatReadable(T.format),U.__typeReadable=ve.textureTypeReadable(T.type)),U}this.readRenderTargetPixels=function(T,U,Z,Y,q,_e,Ne,Me=0){if(!(T&&T.isWebGLRenderTarget)){Ye("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pe=me.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ne!==void 0&&(Pe=Pe[Ne]),Array.isArray(Pe)&&(Pe=Pe[0]),Pe){let Ve=J.getBoundFramebuffer(R.READ_FRAMEBUFFER);J.bindFramebuffer(R.READ_FRAMEBUFFER,Pe);try{let Je=T.textures[Me],gt=Je.format,Oe=Je.type;T.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+Me);let dt=jf(Je);if(dt.__formatReadable===!1){Ye("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(dt.__typeReadable===!1){Ye("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=T.width-Y&&Z>=0&&Z<=T.height-q&&R.readPixels(U,Z,Y,q,ye.convert(gt),ye.convert(Oe),_e)}finally{J.bindFramebuffer(R.READ_FRAMEBUFFER,Ve)}}},this.readRenderTargetPixelsAsync=async function(T,U,Z,Y,q,_e,Ne,Me=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pe=me.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ne!==void 0&&(Pe=Pe[Ne]),Array.isArray(Pe)&&(Pe=Pe[0]),Pe)if(U>=0&&U<=T.width-Y&&Z>=0&&Z<=T.height-q){let Ve=J.getBoundFramebuffer(R.READ_FRAMEBUFFER);J.bindFramebuffer(R.READ_FRAMEBUFFER,Pe);let Je=T.textures[Me],gt=Je.format,Oe=Je.type;T.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+Me);let dt=jf(Je);if(dt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(dt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let kt=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,kt),R.bufferData(R.PIXEL_PACK_BUFFER,_e.byteLength,R.STREAM_READ),R.readPixels(U,Z,Y,q,ye.convert(gt),ye.convert(Oe),0),R.bindBuffer(R.PIXEL_PACK_BUFFER,null),J.bindFramebuffer(R.READ_FRAMEBUFFER,Ve);let Bt=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await Mp(R,Bt,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,kt),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,_e),R.bindBuffer(R.PIXEL_PACK_BUFFER,null),R.deleteBuffer(kt),R.deleteSync(Bt),_e}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,U=null,Z=0){let Y=Math.pow(2,-Z),q=Math.floor(T.image.width*Y),_e=Math.floor(T.image.height*Y),Ne=U!==null?U.x:0,Me=U!==null?U.y:0;X.setTexture2D(T,0),J.activeTexture(R.TEXTURE0),R.copyTexSubImage2D(R.TEXTURE_2D,Z,0,0,Ne,Me,q,_e),J.unbindTexture()},this.copyTextureToTexture=function(T,U,Z=null,Y=null,q=0,_e=0){let Ne,Me,Pe,Ve,Je,gt,Oe,dt,kt,Bt=T.isCompressedTexture?T.mipmaps[_e]:T.image;if(Z!==null)Ne=Z.max.x-Z.min.x,Me=Z.max.y-Z.min.y,Pe=Z.isBox3?Z.max.z-Z.min.z:1,Ve=Z.min.x,Je=Z.min.y,gt=Z.isBox3?Z.min.z:0;else{let At=Math.pow(2,-q);Ne=Math.floor(T.width*At),Me=Math.floor(T.height*At),T.isDataArrayTexture?Pe=Bt.depth:T.isData3DTexture?Pe=Math.floor(Bt.depth*At):Pe=1,Ve=0,Je=0,gt=0}Y!==null?(Oe=Y.x,dt=Y.y,kt=Y.z):(Oe=0,dt=0,kt=0);let It=ye.convert(U.format),mn=ye.convert(U.type),Fe;U.isData3DTexture?(X.setTexture3D(U,0),Fe=R.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(X.setTexture2DArray(U,0),Fe=R.TEXTURE_2D_ARRAY):(X.setTexture2D(U,0),Fe=R.TEXTURE_2D),J.activeTexture(R.TEXTURE0),J.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,U.flipY),J.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),J.pixelStorei(R.UNPACK_ALIGNMENT,U.unpackAlignment);let Sn=J.getParameter(R.UNPACK_ROW_LENGTH),_t=J.getParameter(R.UNPACK_IMAGE_HEIGHT),Rs=J.getParameter(R.UNPACK_SKIP_PIXELS),gn=J.getParameter(R.UNPACK_SKIP_ROWS),Ro=J.getParameter(R.UNPACK_SKIP_IMAGES);J.pixelStorei(R.UNPACK_ROW_LENGTH,Bt.width),J.pixelStorei(R.UNPACK_IMAGE_HEIGHT,Bt.height),J.pixelStorei(R.UNPACK_SKIP_PIXELS,Ve),J.pixelStorei(R.UNPACK_SKIP_ROWS,Je),J.pixelStorei(R.UNPACK_SKIP_IMAGES,gt);let cs=T.isDataArrayTexture||T.isData3DTexture,Cs=U.isDataArrayTexture||U.isData3DTexture;if(T.isDepthTexture){let At=me.get(T),nn=me.get(U),si=me.get(At.__renderTarget),Ft=me.get(nn.__renderTarget);J.bindFramebuffer(R.READ_FRAMEBUFFER,si.__webglFramebuffer),J.bindFramebuffer(R.DRAW_FRAMEBUFFER,Ft.__webglFramebuffer);for(let Jt=0;Jt<Pe;Jt++)cs&&(R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,me.get(T).__webglTexture,q,gt+Jt),R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,me.get(U).__webglTexture,_e,kt+Jt)),R.blitFramebuffer(Ve,Je,Ve+Ne,Je+Me,Oe,dt,Oe+Ne,dt+Me,R.DEPTH_BUFFER_BIT,R.NEAREST);J.bindFramebuffer(R.READ_FRAMEBUFFER,null),J.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else if(q!==0||T.isRenderTargetTexture||me.has(T)){let At=me.get(T),nn=me.get(U);J.bindFramebuffer(R.READ_FRAMEBUFFER,O),J.bindFramebuffer(R.DRAW_FRAMEBUFFER,G);for(let si=0;si<Pe;si++)cs?R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,At.__webglTexture,q,gt+si):R.framebufferTexture2D(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,At.__webglTexture,q),Cs?R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,nn.__webglTexture,_e,kt+si):R.framebufferTexture2D(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,nn.__webglTexture,_e),q!==0?R.blitFramebuffer(Ve,Je,Ve+Ne,Je+Me,Oe,dt,Oe+Ne,dt+Me,R.COLOR_BUFFER_BIT,R.NEAREST):Cs?R.copyTexSubImage3D(Fe,_e,Oe,dt,kt+si,Ve,Je,Ne,Me):R.copyTexSubImage2D(Fe,_e,Oe,dt,Ve,Je,Ne,Me);J.bindFramebuffer(R.READ_FRAMEBUFFER,null),J.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else Cs?T.isDataTexture||T.isData3DTexture?R.texSubImage3D(Fe,_e,Oe,dt,kt,Ne,Me,Pe,It,mn,Bt.data):U.isCompressedArrayTexture?R.compressedTexSubImage3D(Fe,_e,Oe,dt,kt,Bt.width,Bt.height,Pe,It,Bt.data):R.texSubImage3D(Fe,_e,Oe,dt,kt,Ne,Me,Pe,It,mn,Bt):T.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,_e,Oe,dt,Ne,Me,It,mn,Bt.data):T.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,_e,Oe,dt,Bt.width,Bt.height,It,Bt.data):R.texSubImage2D(R.TEXTURE_2D,_e,Oe,dt,Ne,Me,It,mn,Bt);J.pixelStorei(R.UNPACK_ROW_LENGTH,Sn),J.pixelStorei(R.UNPACK_IMAGE_HEIGHT,_t),J.pixelStorei(R.UNPACK_SKIP_PIXELS,Rs),J.pixelStorei(R.UNPACK_SKIP_ROWS,gn),J.pixelStorei(R.UNPACK_SKIP_IMAGES,Ro),_e===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0&&R.generateMipmap(Fe),J.unbindTexture()},this.initRenderTarget=function(T){me.get(T).__webglFramebuffer===void 0&&X.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?X.setTextureCube(T,0):T.isData3DTexture?X.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?X.setTexture2DArray(T,0):X.setTexture2D(T,0),J.unbindTexture()},this.resetState=function(){W=0,V=0,j=null,J.reset(),Se.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return qn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ht._getDrawingBufferColorSpace(e),t.unpackColorSpace=ht._getUnpackColorSpace()}};var n_=new Float64Array(1),WS=new Int32Array(n_.buffer);function Bu(i,e){if(e===hu)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Wr||e===ja){let t=i.getIndex();if(t===null){let r=[],a=i.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)r.push(l);i.setIndex(r),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===Wr)for(let r=1;r<=n;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(s),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function am(i){let e=new Map,t=new Map,n=i.clone();return om(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,a=e.get(s),l=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=l.map(function(o){return t.get(o)}),r.bind(r.skeleton,r.bindMatrix)}),n}function om(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)om(i.children[n],e.children[n],t)}var bc=class extends hi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new ku(t)}),this.register(function(t){return new Gu(t)}),this.register(function(t){return new Vu(t)}),this.register(function(t){return new ju(t)}),this.register(function(t){return new $u(t)}),this.register(function(t){return new ef(t)}),this.register(function(t){return new Xu(t)}),this.register(function(t){return new Qu(t)}),this.register(function(t){return new Yu(t)}),this.register(function(t){return new qu(t)}),this.register(function(t){return new Hu(t)}),this.register(function(t){return new Ku(t)}),this.register(function(t){return new Wu(t)}),this.register(function(t){return new Zu(t)}),this.register(function(t){return new Ju(t)}),this.register(function(t){return new Ou(t)}),this.register(function(t){return new Tc(t,ft.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new Tc(t,ft.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new tf(t)})}load(e,t,n,s){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let c=$i.extractUrlBase(e);a=$i.resolveURL(c,this.path)}else a=$i.extractUrlBase(e);this.manager.itemStart(e);let l=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},o=new Gs(this.manager);o.setPriority(this.priority),o.setCache(this.cache),o.setPath(this.path),o.setResponseType("arraybuffer"),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(e,function(c){try{r.parse(c,a,function(u){t(u),r.manager.itemEnd(e)},l)}catch(u){l(u)}},n,l)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,a={},l={},o=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(o.decode(new Uint8Array(e,0,4))===fm){try{a[ft.KHR_BINARY_GLTF]=new nf(e)}catch(h){s&&s(h);return}r=JSON.parse(a[ft.KHR_BINARY_GLTF].content)}else r=JSON.parse(o.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new hf(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let h=this.pluginCallbacks[u](c);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),l[h.name]=h,a[h.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let h=r.extensionsUsed[u],f=r.extensionsRequired||[];switch(h){case ft.KHR_MATERIALS_UNLIT:a[h]=new zu;break;case ft.KHR_DRACO_MESH_COMPRESSION:a[h]=new sf(r,this.dracoLoader);break;case ft.KHR_TEXTURE_TRANSFORM:a[h]=new rf;break;case ft.KHR_MESH_QUANTIZATION:a[h]=new af;break;default:f.indexOf(h)>=0&&l[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}c.setExtensions(a),c.setPlugins(l),c.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function i_(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function Ht(i,e,t){let n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var ft={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Ou=class{constructor(e){this.parser=e,this.name=ft.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,o=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,u=new ze(16777215);o.color!==void 0&&u.setRGB(o.color[0],o.color[1],o.color[2],un);let h=o.range!==void 0?o.range:0;switch(o.type){case"directional":c=new ji(u),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Ua(u),c.distance=h;break;case"spot":c=new Fa(u),c.distance=h,o.spot=o.spot||{},o.spot.innerConeAngle=o.spot.innerConeAngle!==void 0?o.spot.innerConeAngle:0,o.spot.outerConeAngle=o.spot.outerConeAngle!==void 0?o.spot.outerConeAngle:Math.PI/4,c.angle=o.spot.outerConeAngle,c.penumbra=1-o.spot.innerConeAngle/o.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+o.type)}return c.position.set(0,0,0),Bi(c,o),o.intensity!==void 0&&(c.intensity=o.intensity),c.name=t.createUniqueName(o.name||"light_"+e),s=Promise.resolve(c),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],l=(r.extensions&&r.extensions[this.name]||{}).light;return l===void 0?null:this._loadLight(l).then(function(o){return n._getNodeRef(t.cache,l,o)})}},zu=class{constructor(){this.name=ft.KHR_MATERIALS_UNLIT}getMaterialType(){return wi}extendParams(e,t,n){let s=[];e.color=new ze(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],un),e.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,Gt))}return Promise.all(s)}},Hu=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=Ht(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},ku=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Ht(this.parser,e,this.name)!==null?Cn:null}extendMaterialParams(e,t){let n=Ht(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Ue(r,r)}return Promise.all(s)}},Gu=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return Ht(this.parser,e,this.name)!==null?Cn:null}extendMaterialParams(e,t){let n=Ht(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(s)}},Vu=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Ht(this.parser,e,this.name)!==null?Cn:null}extendMaterialParams(e,t){let n=Ht(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},Wu=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Ht(this.parser,e,this.name)!==null?Cn:null}extendMaterialParams(e,t){let n=Ht(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}},Xu=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_SHEEN}getMaterialType(e){return Ht(this.parser,e,this.name)!==null?Cn:null}extendMaterialParams(e,t){let n=Ht(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(t.sheenColor=new ze(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],un)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,Gt)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}},Qu=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Ht(this.parser,e,this.name)!==null?Cn:null}extendMaterialParams(e,t){let n=Ht(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(s)}},Yu=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_VOLUME}getMaterialType(e){return Ht(this.parser,e,this.name)!==null?Cn:null}extendMaterialParams(e,t){let n=Ht(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new ze().setRGB(r[0],r[1],r[2],un),Promise.all(s)}},qu=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_IOR}getMaterialType(e){return Ht(this.parser,e,this.name)!==null?Cn:null}extendMaterialParams(e,t){let n=Ht(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},Ku=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Ht(this.parser,e,this.name)!==null?Cn:null}extendMaterialParams(e,t){let n=Ht(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new ze().setRGB(r[0],r[1],r[2],un),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,Gt)),Promise.all(s)}},Ju=class{constructor(e){this.parser=e,this.name=ft.EXT_MATERIALS_BUMP}getMaterialType(e){return Ht(this.parser,e,this.name)!==null?Cn:null}extendMaterialParams(e,t){let n=Ht(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(s)}},Zu=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Ht(this.parser,e,this.name)!==null?Cn:null}extendMaterialParams(e,t){let n=Ht(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}},ju=class{constructor(e){this.parser=e,this.name=ft.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},$u=class{constructor(e){this.parser=e,this.name=ft.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],l=s.images[a.source],o=n.textureLoader;if(l.uri){let c=n.options.manager.getHandler(l.uri);c!==null&&(o=c)}return n.loadTextureImage(e,a.source,o)}},ef=class{constructor(e){this.parser=e,this.name=ft.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],l=s.images[a.source],o=n.textureLoader;if(l.uri){let c=n.options.manager.getHandler(l.uri);c!==null&&(o=c)}return n.loadTextureImage(e,a.source,o)}},Tc=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(l){let o=s.byteOffset||0,c=s.byteLength||0,u=s.count,h=s.byteStride,f=new Uint8Array(l,o,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(u,h,f,s.mode,s.filter).then(function(p){return p.buffer}):a.ready.then(function(){let p=new ArrayBuffer(u*h);return a.decodeGltfBuffer(new Uint8Array(p),u,h,f,s.mode,s.filter),p})})}else return null}},tf=class{constructor(e){this.name=ft.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let c of s.primitives)if(c.mode!==Jn.TRIANGLES&&c.mode!==Jn.TRIANGLE_STRIP&&c.mode!==Jn.TRIANGLE_FAN&&c.mode!==void 0)return null;let a=n.extensions[this.name].attributes,l=[],o={};for(let c in a)l.push(this.parser.getDependency("accessor",a[c]).then(u=>(o[c]=u,o[c])));return l.length<1?null:(l.push(this.parser.createNodeMesh(e)),Promise.all(l).then(c=>{let u=c.pop(),h=u.isGroup?u.children:[u],f=c[0].count,p=[];for(let x of h){let v=new We,g=new F,m=new mt,_=new F(1,1,1),b=new kn(x.geometry,x.material,f);for(let E=0;E<f;E++)o.TRANSLATION&&g.fromBufferAttribute(o.TRANSLATION,E),o.ROTATION&&m.fromBufferAttribute(o.ROTATION,E),o.SCALE&&_.fromBufferAttribute(o.SCALE,E),b.setMatrixAt(E,v.compose(g,m,_));let M=null;for(let E in o)if(E==="_COLOR_0"){let w=o[E];b.instanceColor=new Rn(w.array,w.itemSize,w.normalized)}else if(E!=="TRANSLATION"&&E!=="ROTATION"&&E!=="SCALE"){if(M===null){let d=b.geometry;M=new St,M.name=d.name;for(let y in d.attributes)M.setAttribute(y,d.attributes[y]);for(let y in d.morphAttributes)M.morphAttributes[y]=d.morphAttributes[y];d.index!==null&&M.setIndex(d.index),M.morphTargetsRelative=d.morphTargetsRelative;for(let y of d.groups)M.addGroup(y.start,y.count,y.materialIndex);d.boundingBox!==null&&(M.boundingBox=d.boundingBox.clone()),d.boundingSphere!==null&&(M.boundingSphere=d.boundingSphere.clone()),M.drawRange.start=d.drawRange.start,M.drawRange.count=d.drawRange.count,M.userData=Object.assign({},d.userData),b.geometry=M}let w=o[E];M.setAttribute(E,new Rn(w.array,w.itemSize,w.normalized))}Ut.prototype.copy.call(b,x),this.parser.assignFinalMaterial(b),p.push(b)}return u.isGroup?(u.clear(),u.add(...p),u):p[0]}))}},fm="glTF",so=12,lm={JSON:1313821514,BIN:5130562},nf=class{constructor(e){this.name=ft.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,so),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==fm)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-so,r=new DataView(e,so),a=0;for(;a<s;){let l=r.getUint32(a,!0);a+=4;let o=r.getUint32(a,!0);if(a+=4,o===lm.JSON){let c=new Uint8Array(e,so+a,l);this.content=n.decode(c)}else if(o===lm.BIN){let c=so+a;this.body=e.slice(c,c+l)}a+=l}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},sf=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=ft.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,l={},o={},c={};for(let u in a){let h=lf[u]||u.toLowerCase();l[h]=a[u]}for(let u in e.attributes){let h=lf[u]||u.toLowerCase();if(a[u]!==void 0){let f=n.accessors[e.attributes[u]],p=Kr[f.componentType];c[h]=p.name,o[h]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(h,f){s.decodeDracoFile(u,function(p){for(let x in p.attributes){let v=p.attributes[x],g=o[x];g!==void 0&&(v.normalized=g)}h(p)},l,c,un,f)})})}},rf=class{constructor(){this.name=ft.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},af=class{constructor(){this.name=ft.KHR_MESH_QUANTIZATION}},Rc=class extends bi{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let a=0;a!==s;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=l*2,c=l*3,u=s-t,h=(n-t)/u,f=h*h,p=f*h,x=e*c,v=x-c,g=-2*p+3*f,m=p-f,_=1-g,b=m-f+h;for(let M=0;M!==l;M++){let E=a[v+M+l],w=a[v+M+o]*u,d=a[x+M+l],y=a[x+M]*u;r[M]=_*E+b*w+g*d+m*y}return r}},s_=new mt,of=class extends Rc{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return s_.fromArray(r).normalize().toArray(r),r}},Jn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Kr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},cm={9728:Rt,9729:wt,9984:Gr,9985:Bl,9986:Va,9987:Vn},hm={33071:In,33648:Sr,10497:Hn},Nu={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},lf={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},As={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},r_={CUBICSPLINE:void 0,LINEAR:Fs,STEP:Ns},Fu={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function a_(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new an({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Ri})),i.DefaultMaterial}function $s(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Bi(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function o_(i,e,t){let n=!1,s=!1,r=!1;for(let c=0,u=e.length;c<u;c++){let h=e[c];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(s=!0),h.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let a=[],l=[],o=[];for(let c=0,u=e.length;c<u;c++){let h=e[c];if(n){let f=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):i.attributes.position;a.push(f)}if(s){let f=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):i.attributes.normal;l.push(f)}if(r){let f=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):i.attributes.color;o.push(f)}}return Promise.all([Promise.all(a),Promise.all(l),Promise.all(o)]).then(function(c){let u=c[0],h=c[1],f=c[2];return n&&(i.morphAttributes.position=u),s&&(i.morphAttributes.normal=h),r&&(i.morphAttributes.color=f),i.morphTargetsRelative=!0,i})}function l_(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function c_(i){let e,t=i.extensions&&i.extensions[ft.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Uu(t.attributes):e=i.indices+":"+Uu(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+Uu(i.targets[n]);return e}function Uu(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function cf(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function h_(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var u_=new We,hf=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new i_,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let n=!1,s=-1,r=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let l=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(l)===!0;let o=l.match(/Version\/(\d+)/);s=n&&o?parseInt(o[1],10):-1,r=l.indexOf("Firefox")>-1,a=r?l.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&a<98?(this.textureLoader=new Vs(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new Oa(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Gs(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let l={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:n,userData:{}};return $s(r,l,s),Bi(l,s),Promise.all(n._invokeAll(function(o){return o.afterRoot&&o.afterRoot(l)})).then(function(){for(let o of l.scenes)o.updateMatrixWorld();e(l)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let a=t[s].joints;for(let l=0,o=a.length;l<o;l++)e[a[l]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let a=e[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(a,l)=>{let o=this.associations.get(a);o!=null&&this.associations.set(l,o);for(let[c,u]of a.children.entries())r(u,l.children[c])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[ft.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,a){n.load($i.resolveURL(t.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let a=Nu[s.type],l=Kr[s.componentType],o=s.normalized===!0,c=new l(s.count*a);return Promise.resolve(new Mt(c,a,o))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){let l=a[0],o=Nu[s.type],c=Kr[s.componentType],u=c.BYTES_PER_ELEMENT,h=u*o,f=s.byteOffset||0,p=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,x=s.normalized===!0,v,g;if(p&&p!==h){let m=Math.floor(f/p),_="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+m+":"+s.count,b=t.cache.get(_);b||(v=new c(l,m*p,s.count*p/u),b=new Ir(v,p/u),t.cache.add(_,b)),g=new Dr(b,o,f%p/u,x)}else l===null?v=new c(s.count*o):v=new c(l,f,s.count*o),g=new Mt(v,o,x);if(s.sparse!==void 0){let m=Nu.SCALAR,_=Kr[s.sparse.indices.componentType],b=s.sparse.indices.byteOffset||0,M=s.sparse.values.byteOffset||0,E=new _(a[1],b,s.sparse.count*m),w=new c(a[2],M,s.sparse.count*o);l!==null&&(g=new Mt(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let d=0,y=E.length;d<y;d++){let I=E[d];if(g.setX(I,w[d*o]),o>=2&&g.setY(I,w[d*o+1]),o>=3&&g.setZ(I,w[d*o+2]),o>=4&&g.setW(I,w[d*o+3]),o>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=x}return g})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r],l=this.textureLoader;if(a.uri){let o=n.manager.getHandler(a.uri);o!==null&&(l=o)}return this.loadTextureImage(e,r,l)}loadTextureImage(e,t,n){let s=this,r=this.json,a=r.textures[e],l=r.images[t],o=(l.uri||l.bufferView)+":"+a.sampler;if(this.textureCache[o])return this.textureCache[o];let c=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=a.name||l.name||"",u.name===""&&typeof l.uri=="string"&&l.uri.startsWith("data:image/")===!1&&(u.name=l.uri);let f=(r.samplers||{})[a.sampler]||{};return u.magFilter=cm[f.magFilter]||wt,u.minFilter=cm[f.minFilter]||Vn,u.wrapS=hm[f.wrapS]||Hn,u.wrapT=hm[f.wrapT]||Hn,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==Rt&&u.minFilter!==wt,s.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[o]=c,c}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(f=>f.clone());let a=s.images[e],l=self.URL||self.webkitURL,o=a.uri||"",c=!1,u;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)u=n.getDependency("bufferView",a.bufferView).then(function(f){return new Promise(function(p,x){t.parse(f,p,x)})});else{if(a.bufferView!==void 0)o=n.getDependency("bufferView",a.bufferView).then(function(f){c=!0;let p=new Blob([f],{type:a.mimeType});return o=l.createObjectURL(p),o});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");u=Promise.resolve(o).then(function(f){return new Promise(function(p,x){let v=p;t.isImageBitmapLoader===!0&&(v=function(g){let m=new sn(g);m.needsUpdate=!0,p(m)}),t.load($i.resolveURL(f,r.path),v,void 0,x)})})}let h=u.then(function(f){return c===!0&&l.revokeObjectURL(o),Bi(f,a),f.userData.mimeType=a.mimeType||h_(a.uri),f}).catch(function(f){throw console.error("THREE.GLTFLoader: Couldn't load texture",o),f});return this.sourceCache[e]=h,h}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[ft.KHR_TEXTURE_TRANSFORM]){let l=n.extensions!==void 0?n.extensions[ft.KHR_TEXTURE_TRANSFORM]:void 0;if(l){let o=r.associations.get(a);a=r.extensions[ft.KHR_TEXTURE_TRANSFORM].extendTexture(a,l),r.associations.set(a,o)}}return s!==void 0&&(a.colorSpace=s),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let l="PointsMaterial:"+n.uuid,o=this.cache.get(l);o||(o=new Nr,bn.prototype.copy.call(o,n),o.color.copy(n.color),o.map=n.map,o.sizeAttenuation=!1,this.cache.add(l,o)),n=o}else if(e.isLine){let l="LineBasicMaterial:"+n.uuid,o=this.cache.get(l);o||(o=new Br,bn.prototype.copy.call(o,n),o.color.copy(n.color),o.map=n.map,this.cache.add(l,o)),n=o}if(s||r||a){let l="ClonedMaterial:"+n.uuid+":";s&&(l+="derivative-tangents:"),r&&(l+="vertex-colors:"),a&&(l+="flat-shading:");let o=this.cache.get(l);o||(o=n.clone(),r&&(o.vertexColors=!0),a&&(o.flatShading=!0),s&&(o.normalScale&&(o.normalScale.y*=-1),o.clearcoatNormalScale&&(o.clearcoatNormalScale.y*=-1)),this.cache.add(l,o),this.associations.set(o,this.associations.get(n))),n=o}e.material=n}getMaterialType(){return an}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],a,l={},o=r.extensions||{},c=[];if(o[ft.KHR_MATERIALS_UNLIT]){let h=s[ft.KHR_MATERIALS_UNLIT];a=h.getMaterialType(),c.push(h.extendParams(l,r,t))}else{let h=r.pbrMetallicRoughness||{};if(l.color=new ze(1,1,1),l.opacity=1,Array.isArray(h.baseColorFactor)){let f=h.baseColorFactor;l.color.setRGB(f[0],f[1],f[2],un),l.opacity=f[3]}h.baseColorTexture!==void 0&&c.push(t.assignTexture(l,"map",h.baseColorTexture,Gt)),l.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,l.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(l,"metalnessMap",h.metallicRoughnessTexture)),c.push(t.assignTexture(l,"roughnessMap",h.metallicRoughnessTexture))),a=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,l)})))}r.doubleSided===!0&&(l.side=Ot);let u=r.alphaMode||Fu.OPAQUE;if(u===Fu.BLEND?(l.transparent=!0,l.depthWrite=!1):(l.transparent=!1,u===Fu.MASK&&(l.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==wi&&(c.push(t.assignTexture(l,"normalMap",r.normalTexture)),l.normalScale=new Ue(1,1),r.normalTexture.scale!==void 0)){let h=r.normalTexture.scale;l.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&a!==wi&&(c.push(t.assignTexture(l,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(l.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==wi){let h=r.emissiveFactor;l.emissive=new ze().setRGB(h[0],h[1],h[2],un)}return r.emissiveTexture!==void 0&&a!==wi&&c.push(t.assignTexture(l,"emissiveMap",r.emissiveTexture,Gt)),Promise.all(c).then(function(){let h=new a(l);return r.name&&(h.name=r.name),Bi(h,r),t.associations.set(h,{materials:e}),r.extensions&&$s(s,h,r),h})}createUniqueName(e){let t=Dt.sanitizeNodeName(e||"");if(this.nodeNamesUsed.has(t)){let n=this.nodeNamesUsed.get(t)+1;return this.nodeNamesUsed.set(t,n),t+"_"+n}else return this.nodeNamesUsed.set(t,0),t}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(l){return n[ft.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(l,t).then(function(o){return um(o,l,t)})}let a=[];for(let l=0,o=e.length;l<o;l++){let c=e[l],u=c_(c),h=s[u];if(h)a.push(h.promise);else{let f;c.extensions&&c.extensions[ft.KHR_DRACO_MESH_COMPRESSION]?f=r(c):f=um(new St,c,t),c.mode===Jn.TRIANGLE_STRIP?f=f.then(p=>Bu(p,ja)):c.mode===Jn.TRIANGLE_FAN&&(f=f.then(p=>Bu(p,Wr))),s[u]={primitive:c,promise:f},a.push(f)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],a=r.primitives,l=[];for(let o=0,c=a.length;o<c;o++){let u=a[o].material===void 0?a_(this.cache):this.getDependency("material",a[o].material);l.push(u)}return l.push(t.loadGeometries(a)),Promise.all(l).then(async function(o){let c=o.slice(0,o.length-1),u=o[o.length-1],h=[];for(let p=0,x=u.length;p<x;p++){let v=u[p],g=a[p],m,_=c[p];if(g.mode===Jn.TRIANGLES||g.mode===Jn.TRIANGLE_STRIP||g.mode===Jn.TRIANGLE_FAN||g.mode===void 0){let b=r.isSkinnedMesh===!0,M=v.hasAttribute("skinIndex")&&v.hasAttribute("skinWeight");b&&M===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),m=b&&M?new Sa(v,_):new zt(v,_),m.isSkinnedMesh===!0&&m.normalizeSkinWeights()}else if(g.mode===Jn.LINES)m=new wa(v,_);else if(g.mode===Jn.LINE_STRIP)m=new ks(v,_);else if(g.mode===Jn.LINE_LOOP)m=new Ea(v,_);else if(g.mode===Jn.POINTS)m=new ms(v,_);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(m.geometry.morphAttributes).length>0&&l_(m,r),m.name=t.createUniqueName(r.name||"mesh_"+e),Bi(m,r),g.extensions&&$s(s,m,g),t.assignFinalMaterial(m),h.push(m)}for(let p=0,x=h.length;p<x;p++)t.associations.set(h[p],{meshes:e,primitives:p});if(h.length===1)return r.extensions&&$s(s,h[0],r),h[0];let f=new zn;r.extensions&&$s(s,f,r),t.associations.set(f,{meshes:e});for(let p=0,x=h.length;p<x;p++)f.add(h[p]);return f})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Yt(Wt.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new Zi(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Bi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),a=s,l=[],o=[];for(let c=0,u=a.length;c<u;c++){let h=a[c];if(h){l.push(h);let f=new We;r!==null&&f.fromArray(r.array,c*16),o.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Hs(l,o)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,a=[],l=[],o=[],c=[],u=[];for(let h=0,f=s.channels.length;h<f;h++){let p=s.channels[h],x=s.samplers[p.sampler],v=p.target,g=v.node,m=s.parameters!==void 0?s.parameters[x.input]:x.input,_=s.parameters!==void 0?s.parameters[x.output]:x.output;v.node!==void 0&&(a.push(this.getDependency("node",g)),l.push(this.getDependency("accessor",m)),o.push(this.getDependency("accessor",_)),c.push(x),u.push(v))}return Promise.all([Promise.all(a),Promise.all(l),Promise.all(o),Promise.all(c),Promise.all(u)]).then(function(h){let f=h[0],p=h[1],x=h[2],v=h[3],g=h[4],m=[];for(let b=0,M=f.length;b<M;b++){let E=f[b],w=p[b],d=x[b],y=v[b],I=g[b];if(E===void 0)continue;E.updateMatrix&&E.updateMatrix();let P=n._createAnimationTracks(E,w,d,y,I);if(P)for(let L=0;L<P.length;L++)m.push(P[L])}let _=new Da(r,void 0,m);return Bi(_,s),_})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let a=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(l){if(l.isMesh)for(let o=0,c=s.weights.length;o<c;o++)l.morphTargetInfluences[o]=s.weights[o]}),a})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),a=[],l=s.children||[];for(let c=0,u=l.length;c<u;c++)a.push(n.getDependency("node",l[c]));let o=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),o]).then(function(c){let u=c[0],h=c[1],f=c[2];f!==null&&u.traverse(function(p){p.isSkinnedMesh&&p.bind(f,u_)});for(let p=0,x=h.length;p<x;p++)u.add(h[p]);if(u.userData.pivot!==void 0&&h.length>0){let p=u.userData.pivot,x=h[0];u.pivot=new F().fromArray(p),u.position.x-=p[0],u.position.y-=p[1],u.position.z-=p[2],x.position.set(0,0,0),delete u.userData.pivot}return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?s.createUniqueName(r.name):"",l=[],o=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return o&&l.push(o),r.camera!==void 0&&l.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){l.push(c)}),this.nodeCache[e]=Promise.all(l).then(function(c){let u;if(r.isBone===!0?u=new Lr:c.length>1?u=new zn:c.length===1?u=c[0]:u=new Ut,u!==c[0])for(let h=0,f=c.length;h<f;h++)u.add(c[h]);if(r.name&&(u.userData.name=r.name,u.name=a),Bi(u,r),r.extensions&&$s(n,u,r),r.matrix!==void 0){let h=new We;h.fromArray(r.matrix),u.applyMatrix4(h)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!s.associations.has(u))s.associations.set(u,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let h=s.associations.get(u);s.associations.set(u,{...h})}return s.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new zn;n.name&&(r.name=s.createUniqueName(n.name)),Bi(r,n),n.extensions&&$s(t,r,n);let a=n.nodes||[],l=[];for(let o=0,c=a.length;o<c;o++)l.push(s.getDependency("node",a[o]));return Promise.all(l).then(function(o){for(let u=0,h=o.length;u<h;u++){let f=o[u];f.parent!==null?r.add(am(f)):r.add(f)}let c=u=>{let h=new Map;for(let[f,p]of s.associations)(f instanceof bn||f instanceof sn)&&h.set(f,p);return u.traverse(f=>{let p=s.associations.get(f);p!=null&&h.set(f,p)}),h};return s.associations=c(r),r})}_createAnimationTracks(e,t,n,s,r){let a=[],l=e.name?e.name:e.uuid,o=[];function c(p){p.morphTargetInfluences&&o.push(p.name?p.name:p.uuid)}As[r.path]===As.weights?(c(e),e.isGroup&&e.children.forEach(c)):o.push(l);let u;switch(As[r.path]){case As.weights:u=qi;break;case As.rotation:u=Ki;break;case As.translation:case As.scale:u=gs;break;default:n.itemSize===1?u=qi:u=gs;break}let h=s.interpolation!==void 0?r_[s.interpolation]:Fs,f=this._getArrayFromAccessor(n);for(let p=0,x=o.length;p<x;p++){let v=new u(o[p]+"."+As[r.path],t.array,f,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(v),a.push(v)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=cf(t.constructor),s=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof Ki?of:Rc;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function f_(i,e,t){let n=e.attributes,s=new En;if(n.POSITION!==void 0){let l=t.json.accessors[n.POSITION],o=l.min,c=l.max;if(o!==void 0&&c!==void 0){if(s.set(new F(o[0],o[1],o[2]),new F(c[0],c[1],c[2])),l.normalized){let u=cf(Kr[l.componentType]);s.min.multiplyScalar(u),s.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let l=new F,o=new F;for(let c=0,u=r.length;c<u;c++){let h=r[c];if(h.POSITION!==void 0){let f=t.json.accessors[h.POSITION],p=f.min,x=f.max;if(p!==void 0&&x!==void 0){if(o.setX(Math.max(Math.abs(p[0]),Math.abs(x[0]))),o.setY(Math.max(Math.abs(p[1]),Math.abs(x[1]))),o.setZ(Math.max(Math.abs(p[2]),Math.abs(x[2]))),f.normalized){let v=cf(Kr[f.componentType]);o.multiplyScalar(v)}l.max(o)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(l)}i.boundingBox=s;let a=new rn;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=a}function um(i,e,t){let n=e.attributes,s=[];function r(a,l){return t.getDependency("accessor",a).then(function(o){i.setAttribute(l,o)})}for(let a in n){let l=lf[a]||a.toLowerCase();l in i.attributes||s.push(r(n[a],l))}if(e.indices!==void 0&&!i.index){let a=t.getDependency("accessor",e.indices).then(function(l){i.setIndex(l)});s.push(a)}return ht.workingColorSpace!==un&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${ht.workingColorSpace}" not supported.`),Bi(i,e),f_(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?o_(i,e.targets,t):i})}var Cc=class extends La{constructor(e){super(e),this.type=Vt}parse(e){let a=function(y,I){switch(y){case 1:throw new Error("THREE.HDRLoader: Read Error: "+(I||""));case 2:throw new Error("THREE.HDRLoader: Write Error: "+(I||""));case 3:throw new Error("THREE.HDRLoader: Bad File Format: "+(I||""));default:case 4:throw new Error("THREE.HDRLoader: Memory Error: "+(I||""))}},h=function(y,I,P){I=I||1024;let z=y.pos,B=-1,O=0,G="",W=String.fromCharCode.apply(null,new Uint16Array(y.subarray(z,z+128)));for(;0>(B=W.indexOf(`
`))&&O<I&&z<y.byteLength;)G+=W,O+=W.length,z+=128,W=String.fromCharCode.apply(null,new Uint16Array(y.subarray(z,z+128)));return-1<B?(P!==!1&&(y.pos+=O+B+1),G+W.slice(0,B)):!1},f=function(y){let I=/^#\?(\S+)/,P=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,L=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,z=/^\s*FORMAT=(\S+)\s*$/,B=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,O={valid:0,string:"",comments:"",programtype:"RGBE",format:"",gamma:1,exposure:1,width:0,height:0},G,W;for((y.pos>=y.byteLength||!(G=h(y)))&&a(1,"no header found"),(W=G.match(I))||a(3,"bad initial token"),O.valid|=1,O.programtype=W[1],O.string+=G+`
`;G=h(y),G!==!1;){if(O.string+=G+`
`,G.charAt(0)==="#"){O.comments+=G+`
`;continue}if((W=G.match(P))&&(O.gamma=parseFloat(W[1])),(W=G.match(L))&&(O.exposure=parseFloat(W[1])),(W=G.match(z))&&(O.valid|=2,O.format=W[1]),(W=G.match(B))&&(O.valid|=4,O.height=parseInt(W[1],10),O.width=parseInt(W[2],10)),O.valid&2&&O.valid&4)break}return O.valid&2||a(3,"missing format specifier"),O.valid&4||a(3,"missing image size specifier"),O},p=function(y,I,P){let L=I;if(L<8||L>32767||y[0]!==2||y[1]!==2||y[2]&128)return new Uint8Array(y);L!==(y[2]<<8|y[3])&&a(3,"wrong scanline width");let z=new Uint8Array(4*I*P);z.length||a(4,"unable to allocate buffer space");let B=0,O=0,G=4*L,W=new Uint8Array(4),V=new Uint8Array(G),j=P;for(;j>0&&O<y.byteLength;){O+4>y.byteLength&&a(1),W[0]=y[O++],W[1]=y[O++],W[2]=y[O++],W[3]=y[O++],(W[0]!=2||W[1]!=2||(W[2]<<8|W[3])!=L)&&a(3,"bad rgbe scanline format");let k=0,K;for(;k<G&&O<y.byteLength;){K=y[O++];let de=K>128;if(de&&(K-=128),(K===0||k+K>G)&&a(3,"bad scanline data"),de){let Re=y[O++];for(let ee=0;ee<K;ee++)V[k++]=Re}else V.set(y.subarray(O,O+K),k),k+=K,O+=K}let oe=L;for(let de=0;de<oe;de++){let Re=0;z[B]=V[de+Re],Re+=L,z[B+1]=V[de+Re],Re+=L,z[B+2]=V[de+Re],Re+=L,z[B+3]=V[de+Re],B+=4}j--}return z},x=function(y,I,P,L){let z=y[I+3],B=Math.pow(2,z-128)/255;P[L+0]=y[I+0]*B,P[L+1]=y[I+1]*B,P[L+2]=y[I+2]*B,P[L+3]=1},v=function(y,I,P,L){let z=y[I+3],B=Math.pow(2,z-128)/255;P[L+0]=Ti.toHalfFloat(Math.min(y[I+0]*B,65504)),P[L+1]=Ti.toHalfFloat(Math.min(y[I+1]*B,65504)),P[L+2]=Ti.toHalfFloat(Math.min(y[I+2]*B,65504)),P[L+3]=Ti.toHalfFloat(1)},g=new Uint8Array(e);g.pos=0;let m=f(g),_=m.width,b=m.height,M=p(g.subarray(g.pos),_,b),E,w,d;switch(this.type){case on:d=M.length/4;let y=new Float32Array(d*4);for(let P=0;P<d;P++)x(M,P*4,y,P*4);E=y,w=on;break;case Vt:d=M.length/4;let I=new Uint16Array(d*4);for(let P=0;P<d;P++)v(M,P*4,I,P*4);E=I,w=Vt;break;default:throw new Error("THREE.HDRLoader: Unsupported type: "+this.type)}return{width:_,height:b,data:E,header:m.string,gamma:m.gamma,exposure:m.exposure,type:w,colorSpace:un,minFilter:wt,magFilter:wt,generateMipmaps:!1,flipY:!0}}setDataType(e){return this.type=e,this}};function dm(i,e){let t=i.attributes.position.count,n=i.index.array,s=n.length,r=new St;for(let o in i.attributes){let c=i.attributes[o];if(c.isInterleavedBufferAttribute){let u=new c.array.constructor(c.count*c.itemSize);for(let h=0;h<c.count;h++)for(let f=0;f<c.itemSize;f++)u[h*c.itemSize+f]=c.array[h*c.data.stride+c.offset+f];if(c.itemSize===3&&u.BYTES_PER_ELEMENT===1){let h=new u.constructor(c.count*4);for(let f=0;f<c.count;f++)for(let p=0;p<3;p++)h[f*4+p]=u[f*3+p];c={array:h,itemSize:4,normalized:c.normalized}}else c={array:u,itemSize:c.itemSize,normalized:c.normalized}}A=new c.array.constructor(c.array.length*e);for(let u=0;u<e;u++)A.set(c.array,u*c.array.length);r.setAttribute(o,new Mt(A,c.itemSize,c.normalized))}let a=new Float32Array(t*e);for(let o=0;o<e;o++)a.fill(o/(e-1),o*t,(o+1)*t);r.setAttribute("shell",new Mt(a,1));let l=new Uint32Array(s*e);for(let o=0;o<e;o++)for(let c=0;c<s;c++)l[o*s+c]=n[c]+o*t;return r.setIndex(new Mt(l,1)),r.userData.perLayer=s,r.userData.layers=e,r}function pm(i={}){let e=new an({vertexColors:!0,roughness:i.rough??.82,metalness:0,envMapIntensity:i.env??.7}),t=e.userData.u={uFreq:{value:i.freq??420},uLen:{value:i.len??1},uDroop:{value:i.droop??.95},uWet:{value:0},uSw:{value:new F},uFT:{value:0},uTip:{value:i.tip??1.25},uRim:{value:i.rim??.35},uThin:{value:i.thin??1}};return e.onBeforeCompile=n=>{Object.assign(n.uniforms,t),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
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
{ float fr=pow(1.-saturate(dot(normalize(vViewPosition),normal)),3.); totalEmissiveRadiance+=diffuseColor.rgb*fr*uRim; }`)},e}var Zn=["hips","spine","chest","neck","head","clavL","armL","foreL","handL","thighL","shinL","footL","toeL","clavR","armR","foreR","handR","thighR","shinR","footR","toeR"],uf={anda:{v:1.371,per:1.1167,h:[[.0106,.8864,-.0159],[.007,.886,-.0145],[.0029,.8854,-.0113],[-.0022,.887,-.0041],[-.0065,.8932,.0034],[-.0093,.901,.009],[-.0139,.9093,.0145],[-.0179,.9118,.0157],[-.0203,.9087,.0166],[-.0222,.9033,.0156],[-.0231,.8999,.0139],[-.0239,.8987,.0117],[-.0244,.8961,.0076],[-.0247,.8918,.003],[-.0246,.8871,-.0021],[-.0234,.8841,-.0069],[-.022,.8833,-.0107],[-.0203,.885,-.0134],[-.0187,.8891,-.0157],[-.0156,.8932,-.0163],[-.012,.8957,-.0154],[-.0083,.896,-.0143],[-.0041,.8962,-.0118],[8e-4,.8954,-.005],[.0067,.8983,.0034],[.0098,.899,.0098],[.0149,.9006,.0146],[.0186,.8999,.0158],[.0211,.8985,.0168],[.0229,.8979,.0152],[.0238,.8987,.0136],[.0247,.8996,.0111],[.0248,.8981,.007],[.0253,.8944,.0026],[.025,.8914,-.0023],[.0236,.8899,-.0067],[.0223,.8894,-.0104],[.0204,.8892,-.013],[.0179,.8885,-.0154],[.0145,.887,-.0158]],c:[.1,.575],q:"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"},passo:{v:1.65,per:.975,h:[[.0117,.8806,-.0089],[.0088,.8805,-.0077],[.0052,.8811,-.0034],[.0018,.886,.0021],[-9e-4,.8931,.007],[-.0037,.9025,.0114],[-.0067,.9072,.0135],[-.0091,.904,.0131],[-.0112,.8991,.0115],[-.0132,.8963,.0105],[-.0152,.8948,.0089],[-.0155,.8935,.0056],[-.0156,.8911,.0022],[-.0159,.8884,-.0014],[-.0153,.8859,-.0025],[-.0157,.8831,-.0049],[-.0152,.8802,-.0073],[-.0144,.8801,-.0085],[-.0135,.8803,-.009],[-.0125,.8794,-.0088],[-.0108,.8775,-.0085],[-.0085,.8773,-.0083],[-.0059,.8774,-.0051],[-.0027,.8818,4e-4],[3e-4,.8888,.0052],[.0027,.8962,.0093],[.0058,.8982,.0105],[.0082,.8939,.0101],[.01,.8891,.0085],[.0124,.888,.0073],[.0144,.8884,.0057],[.0154,.8883,.0024],[.0157,.8869,-9e-4],[.0163,.8839,-.0047],[.0162,.8824,-.0064],[.017,.8811,-.0082],[.0163,.8798,-.0098],[.0155,.8806,-.0109],[.0143,.8815,-.0106],[.0135,.8817,-.0094]],c:[.125,.575],q:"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"},trote:{v:2.783,per:.8,h:[[-8e-4,.9532,.012],[-.0015,.9476,.0115],[-.0012,.937,.0106],[-.0013,.9236,.0104],[-.0019,.9081,.0112],[-.0046,.8926,.0094],[-.0068,.8805,.0046],[-.0081,.8706,-7e-4],[-.0097,.8678,-.005],[-.0109,.8709,-.0086],[-.0115,.8769,-.0115],[-.0093,.8872,-.0136],[-.0075,.9013,-.0131],[-.0059,.9167,-.0107],[-.0034,.9321,-.0065],[-.0017,.9451,-.0013],[6e-4,.9571,.0058],[.0022,.9652,.0107],[.0037,.9695,.013],[.0044,.9697,.0152],[.004,.9672,.0133],[.0045,.9611,.0122],[.0036,.9502,.01],[.0032,.9353,.0082],[.0031,.9184,.0069],[.0044,.9001,.0044],[.0051,.8844,-.0012],[.0048,.8717,-.0069],[.0056,.8653,-.0122],[.0065,.865,-.0171],[.0065,.8693,-.0202],[.0052,.8792,-.0213],[.0049,.8921,-.0205],[.0043,.9071,-.0175],[.0029,.9215,-.0126],[.0032,.934,-.007],[.0015,.9449,.0017],[.0013,.9531,.0085],[6e-4,.9571,.0124],[1e-4,.9566,.0155]],c:[.075,.375],q:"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"},corre:{v:4.288,per:.675,h:[[.0025,.92,.0109],[.0049,.9164,.012],[.0067,.9104,.0121],[.0079,.9024,.0122],[.0083,.8916,.0117],[.0065,.8815,.0055],[.005,.872,5e-4],[.005,.8648,-.0033],[.0039,.862,-.0094],[.0026,.861,-.0148],[5e-4,.8632,-.0179],[6e-4,.8699,-.0196],[9e-4,.8792,-.0191],[.0029,.8904,-.013],[.0038,.8998,-.008],[.0037,.9074,-.0028],[.0031,.9141,.0048],[.0032,.9215,.0074],[.0021,.9251,.0101],[.001,.9258,.0118],[-6e-4,.9249,.0136],[-.0026,.9215,.0146],[-.0049,.9143,.0143],[-.007,.9043,.0137],[-.0081,.8931,.0133],[-.0074,.8813,.0096],[-.0065,.8708,.0038],[-.0065,.8624,-.0021],[-.0057,.8587,-.0085],[-.0054,.8578,-.0134],[-.0025,.8596,-.0179],[-.0025,.8666,-.019],[-.0027,.8758,-.0178],[-.0035,.8871,-.0129],[-.0039,.8967,-.0081],[-.0033,.9047,-.0031],[-.0011,.911,.0062],[-.0019,.9187,.0059],[-1e-4,.9219,.0078],[.001,.9219,.0091]],c:[.1,.375],q:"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"},parado:{v:0,per:7.6833026,h:[[1e-4,.9299,.0039],[.0028,.9261,.0054],[2e-4,.927,3e-4],[-9e-4,.9279,-0],[-3e-4,.928,3e-4],[.0019,.9284,.0038],[.0031,.9278,.006],[.0013,.9261,.0092],[-.0039,.9255,.0123],[-.0088,.9245,.0148],[-.0122,.9255,.0124],[-.0123,.9279,.004],[.0023,.929,.004],[.0181,.9286,-.0023],[.0329,.9294,-.0021],[.0403,.9274,.0018],[.0399,.9292,.0052],[.0323,.9288,.0106],[.0197,.928,.0157],[.005,.9264,.0187],[-.0103,.9243,.0215],[-.0256,.9251,.0186],[-.0173,.9227,.0093],[.0188,.9213,.0028],[.0651,.9184,.0015],[.1021,.9146,.0092],[.1057,.914,.0162],[.0785,.9193,.0148],[.041,.9233,.0073],[.006,.9233,-.0014],[-.0199,.926,-.0056],[-.0354,.927,-.0116],[-.044,.9245,-.0187],[-.0424,.9269,-.0221],[-.0231,.9263,-.0244],[.002,.9246,-.0198],[.0271,.9226,-.0105],[.0526,.9221,-9e-4],[.0801,.9195,.0062],[.0912,.9184,.0084],[.0751,.9215,.0064],[.0381,.9226,.0032],[-.0085,.9219,4e-4],[-.0494,.9235,.0024],[-.0735,.9247,.006],[-.0844,.9237,.0054],[-.0929,.9225,5e-4],[-.1126,.9184,-.0068],[-.1318,.9194,-.0169],[-.1243,.9221,-.0184],[-.0831,.9203,-.0245],[-.0336,.9234,-.0297],[.0051,.9256,-.0277],[.0315,.9249,-.0251],[.0473,.924,-.0165],[.0537,.9218,-.0084],[.0517,.9219,-7e-4],[.0381,.9251,.004],[.011,.925,.0018],[-.0218,.9257,.0022],[-.0456,.9285,.0043],[-.0493,.9272,.0033],[-.036,.9279,.0045],[-.0185,.9289,.0055]],c:[0,1],q:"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"},nada:{v:1.2,per:2.3666572,h:[[.0067,0,-.0037],[-.0125,0,-3e-4],[-.0278,5e-4,.0039],[-.0407,.0033,.0107],[-.0532,.0062,.0125],[-.0633,.0086,.0073],[-.0733,.0086,-2e-4],[-.0798,.0069,-.0023],[-.0812,.0074,.0011],[-.0837,.0061,-.0022],[-.0822,.0024,-.0075],[-.0792,-5e-4,-.0043],[-.0753,-.0016,-.0071],[-.0716,-.0027,-.0126],[-.0666,-.0051,-.0119],[-.0565,-.005,-.0048],[-.048,-.0056,-.0015],[-.0372,-.0051,.0036],[-.0249,-.0035,.0133],[-.0119,-.0022,.0201],[.0044,-1e-4,.0202],[.0197,.0024,.0161],[.0318,.003,.0153],[.0485,.0038,.0242],[.0621,.0057,.0228],[.0662,.0026,.0172],[.0676,1e-4,.0073],[.0713,9e-4,.0027],[.0766,1e-4,.0012],[.0787,-9e-4,-.0058],[.0759,-.0029,-.0124],[.0739,-.0051,-.0118],[.073,-.0057,-.0123],[.0651,-.0064,-.017],[.0611,-.0066,-.0162],[.0557,-.0039,-.0131],[.0498,-.0015,-.0139],[.0386,-.0013,-.0182],[.025,-.0021,-.0141],[.0175,-7e-4,-.0062]],c:[0,1],q:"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"},boia:{v:1.2,per:1.6166602,h:[[.0021,.0068,-.0113],[.0023,.0109,-.0013],[.0016,.0138,.011],[6e-4,.016,.0224],[-5e-4,.0186,.0314],[-.0015,.0203,.0387],[-.0014,.0204,.0467],[3e-4,.0214,.0526],[.003,.0232,.0567],[.0046,.0251,.0561],[.0042,.0262,.0534],[.0039,.0259,.0492],[.0037,.0241,.0434],[.003,.0211,.036],[.0023,.0176,.0278],[.0014,.0141,.0188],[2e-4,.0099,.0096],[-.001,.0054,5e-4],[-.0022,7e-4,-.0076],[-.0029,-.0038,-.0142],[-.0033,-.0081,-.0199],[-.0034,-.0121,-.0262],[-.0029,-.0156,-.0317],[-.0026,-.0182,-.0357],[-.0025,-.0202,-.0394],[-.0027,-.0214,-.0414],[-.003,-.022,-.0411],[-.0032,-.0225,-.0385],[-.0028,-.023,-.0342],[-.0021,-.0231,-.0289],[-9e-4,-.0228,-.0242],[1e-4,-.0214,-.019],[6e-4,-.0195,-.0156],[7e-4,-.0178,-.0147],[6e-4,-.0162,-.0162],[4e-4,-.0144,-.019],[3e-4,-.0111,-.0197],[5e-4,-.0073,-.0196],[.001,-.0029,-.0187],[.0016,.002,-.0164]],c:[0,1],q:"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"}};var Ms=Math.PI/180,ui=(i,e,t)=>new F(i,e,t),d_=ui(1,0,0),p_=ui(0,1,0),m_=ui(0,0,1),Lt=(i,e)=>{let t=i.length,n=(e%1+1)%1*t,s=Math.floor(n),r=n-s,a=i[(s+t-1)%t],l=i[s%t],o=i[(s+1)%t],c=i[(s+2)%t];return l+.5*r*(o-a+r*(2*a-5*l+4*o-c+r*(3*(l-o)+c-a)))},_s=.031,Pc={hx:[1.3,-1.2,-3.8,-7,-1,6,4.4,2.6],hy:[0,0,0,1.6,5,.6,0,0],fx:[2.6,.7,-1.8,-4.6,-7,1,8,5.2],fy:[0,0,0,0,.8,5.4,1.4,0]},jn={hx:[7,11,1,-12,-18,-15,-9,-1],hy:[2.5,0,0,0,5,8,7,5],h2:[6,10,10,0,-14,-13,-5,3],h2y:[4,1,0,0,1,6,7,6],fx:[-9,-2,3.5,11,19,12,1,-11],fy:[5,8,11,11,5,0,0,0],f2:[-6,2,7,12,20,24,15,4],f2y:[0,8,12,13,9,5,0,0],up:[.05,.02,0,.03,.08,.07,.02,.02],pt:[-3,1,9,9,3,-4,-6,-6],sp:[10,14,4,-6,-11,-7,-1,5]},jr=class{constructor(e){this.b={},this.o=[],e.traverse(t=>{if(t.isBone){let n=t.parent&&t.parent.isBone?this.b[t.parent.name]:null,s={n:t,p:n,off:t.position.clone(),q:new mt,w:ui(0,0,0)};this.b[t.name]=s,this.o.push(s)}}),this.root=this.o[0]}put(e,t,n){let s=this.b[e];return s.q.copy(t),s.p?(s.w.copy(s.off).applyQuaternion(s.p.q).add(s.p.w),s.n.quaternion.copy(s.p.q).invert().multiply(t)):(s.w.copy(n),s.n.position.copy(n),s.n.quaternion.copy(t)),s.w}},Nc=new mt,Fc=new mt,mm=new mt,Ct=(i,e=new mt)=>e.setFromAxisAngle(d_,i),Bn=(i,e=new mt)=>e.setFromAxisAngle(p_,i),Zr=(i,e=new mt)=>e.setFromAxisAngle(m_,i),en=(i,e,t)=>i+(e-i)*t,ln=(()=>{let i={};for(let e in uf){let t=uf[e],n=atob(t.q),s=new Uint8Array(n.length);for(let l=0;l<s.length;l++)s[l]=n.charCodeAt(l);let r=new Int16Array(s.buffer),a=new Float32Array(r.length);for(let l=0;l<a.length;l++)a[l]=r[l]/32767;i[e]={...t,F:a,s:t.v*t.per,n:a.length/Zn.length/4}}return[i.anda,i.passo,i.trote,i.corre,i.parado,i.nada,i.boia]})(),zc=Zn.length,Ic=new Float32Array(zc*4),Jr=new Float32Array(zc*4),gm=new Float32Array(zc*4);function g_(i,e,t,n){let s=(e%1+1)%1*i.n,r=Math.floor(s),a=s-r,l=a*a,o=l*a,c=-.5*o+l-.5*a,u=1.5*o-2.5*l+1,h=-1.5*o+2*l+.5*a,f=.5*o-.5*l,p=zc*4,x=i.F,v=(r+i.n-1)%i.n*p,g=r%i.n*p,m=(r+1)%i.n*p,_=(r+2)%i.n*p;for(let E=0;E<p;E+=4){let w=0;for(let y=0;y<4;y++)Ic[E+y]=x[v+E+y]*c+x[g+E+y]*u+x[m+E+y]*h+x[_+E+y]*f,n&&(gm[E+y]=Ic[E+y]),w+=Ic[E+y]*gm[E+y];let d=w<0?-t:t;for(let y=0;y<4;y++)Jr[E+y]+=Ic[E+y]*d}let b=i.h,M=E=>b[r%i.n][E]*(1-a)+b[(r+1)%i.n][E]*a;return[M(0),M(1),M(2)]}var Dc=(i,e)=>{Jr.fill(0);let t=[0,0,0],n=1;for(let[s,r,a]of e)if(Math.abs(a)>.001){let l=g_(s,r,a,n);n=0;for(let o=0;o<3;o++)t[o]+=l[o]*a}return Zn.forEach((s,r)=>i[s].set(Jr[r*4],Jr[r*4+1],Jr[r*4+2],Jr[r*4+3]).normalize()),t},Lc=Wt.smoothstep,$n=Wt.clamp,Uc=class{constructor(e){this.r=new jr(e);let t=this.r.b,n=(s,r,a)=>new mt().setFromUnitVectors(t[s].off.clone().normalize(),a.normalize());this.al={};for(let[s,r]of[["L",1],["R",-1]])this.al["thigh"+s]=n("shin"+s,0,ui(.045*r,-1,0)),this.al["shin"+s]=n("foot"+s,0,ui(.01*r,-1,-.02)),this.al["arm"+s]=n("fore"+s,0,ui(.13*r,-1,0)),this.al["fore"+s]=n("hand"+s,0,ui(-.04*r,-1,.05));this.ph=0,this.v=0,this.w=0,this.sw=0,this.t=0,this.lk={R:{x:0,z:0,on:0},L:{x:0,z:0,on:0}},this.q={};for(let s of Zn)this.q[s]=new mt}leg(e,t){let n=this.r,s=n.b["thigh"+e],r=n.b["shin"+e],a=n.b["foot"+e],l=s.w,o=r.w.clone(),c=a.w.clone(),u=o.distanceTo(l),h=c.distanceTo(o),f=t.clone().sub(l),p=$n(f.length(),.3,(u+h)*.9985);f.normalize();let x=o.clone().sub(l),v=x.clone().addScaledVector(f,-x.dot(f));v.lengthSq()<1e-5&&v.set(0,0,1).applyQuaternion(s.q),v.addScaledVector(f,-v.dot(f)).normalize();let g=$n((u*u+p*p-h*h)/(2*u*p),-1,1),m=l.clone().addScaledVector(f,g*u).addScaledVector(v,Math.sqrt(1-g*g)*u),_=l.clone().addScaledVector(f,p),b=new mt;b.setFromUnitVectors(x.normalize(),m.clone().sub(l).normalize()).multiply(s.q),n.put("thigh"+e,b.clone()),b.setFromUnitVectors(c.sub(o).normalize(),_.sub(m).normalize()).multiply(r.q),n.put("shin"+e,b.clone())}parado(e,t,n){this.pi=((this.pi??.1)+t/ln[4].per*(.1+.75*Lc(Math.sin(n*.31)+Math.sin(n*.173+1),.1,1.1)))%1;let s=Dc(e,[[ln[4],this.pi,1]]),r=Math.sin(n*1.75),a=Ct(-r*.012);e.chest.premultiply(a);for(let l of"LR")for(let o of["clav","arm","fore","hand"])e[o+l].premultiply(a);return e.head.premultiply(Bn((Math.sin(n*.43)*.2+Math.sin(n*.19+2)*.26)*Lc(Math.sin(n*.23+1),-.3,.5))),s}nado(e,t,n){let s=this.fl=(this.fl??1)+((n<.35?1:0)-(this.fl??1))*Math.min(1,t*2.2);this.pn=((this.pn||0)+t*en(.12+n*.34,.42,s))%1;let r=this.qf||=Object.fromEntries(Zn.map(o=>[o,new mt])),a=Dc(e,[[ln[5],this.pn,1]]),l=Ct(-8*Ms);for(let o of Zn)e[o].premultiply(l);if(s>.004){let o=Dc(r,[[ln[6],this.pn,1]]),c=Ct(-66*Ms),u=Ct(-14*Ms);for(let h of Zn)r[h].premultiply(c),(h==="head"||h==="neck")&&r[h].premultiply(h==="head"?Ct(-36*Ms):u),e[h].slerp(r[h],s);for(let h=0;h<3;h++)a[h]=en(a[h],o[h],s);a[1]-=.45*s}return a}update(e,t,n,s={}){this.t+=e;let r=this.t,a=this.r,l=s.ground;this.v+=(t-this.v)*Math.min(1,e*11+(e?0:1)),s.fix&&(this.v=t);let o=this.v;this.sw+=((n?1:0)-this.sw)*Math.min(1,e*4);let c=this.sw<.004?0:this.sw,u=o<ln[1].v?$n((o-ln[0].v)/(ln[1].v-ln[0].v),0,1):o<ln[2].v?1+Lc(o,1.85,2.65):2+Math.min(1.3,(o-ln[2].v)/(ln[3].v-ln[2].v));this.g=(this.g??u)+$n(u-(this.g??u),-e*5.5,e*5.5)*(e?1:0)+(e?0:u-(this.g??u));let h=Math.min(2,Math.floor(this.g)),f=this.g-h,p=[0,0,0,0],x=$n(this.g-1,0,1);p[h]=1-f,p[h+1]=f;let v=0;p.forEach((te,le)=>{v+=te*ln[le].s}),o<ln[0].v&&(v*=Math.pow(Math.max(o,.15)/ln[0].v,.42)),this.w+=(Lc(o,.02,.85)-this.w)*Math.min(1,e*(t>o?9:6)+(e?0:1));let g=this.w<.004?0:this.w,m=this.ph,_=e*(c>.5?.55+t*.3:Math.max(o/v,t<.2?.85*g:0));this.ph=(this.ph+_)%1;let b=s.fase??this.ph,M=this.q,E=this.qi||=Object.fromEntries(Zn.map(te=>[te,new mt])),w=0,d=0,y=[];for(let te=0;te<4;te++)Math.abs(p[te])>.001&&(y.push([ln[te],b,p[te]]),w+=ln[te].c[0]*p[te],d+=ln[te].c[1]*p[te]);let I=Dc(M,y);if(g<1){let te=this.parado(E,e,r);for(let le of Zn)M[le].copy(Fc.copy(E[le]).slerp(M[le],g));for(let le=0;le<3;le++)I[le]=en(te[le],I[le],g)}if(c){let te=this.nado(E,e,t);for(let le of Zn)M[le].slerp(E[le],c);for(let le=0;le<3;le++)I[le]=en(I[le],te[le]+(le===1?.925:0),c)}else this.fl=1;let P=l?$n((l(0,.7)-l(0,-.2))/.9,-.6,.6):0;this.sl=(this.sl||0)+(P-(this.sl||0))*Math.min(1,e*5);let L=($n((s.acc||0)*1.6,-9,10)+this.sl*13*g)*Ms*(1-c),z=$n((s.look||0)+$n((s.turn||0)*.22,-.5,.5)*g,-1.15,1.15)*(1-c);M.hips.premultiply(Ct(L*.35)),M.spine.premultiply(Ct(L*.7));let B=Ct(L),O=Bn(z*.1).multiply(B);M.chest.premultiply(O);for(let te of"LR")for(let le of["clav","arm","fore","hand"])M[le+te].premultiply(O);M.neck.premultiply(Bn(z*.35).multiply(Ct(L*.6))),M.head.premultiply(Bn(z*.85).multiply(Ct(L*.2)));for(let te of"LR")M["hand"+te].slerp(M["fore"+te],.45);for(let[te,le]of[["L",1],["R",-1]]){let be=xm.copy(a.b["fore"+te].off).normalize().applyQuaternion(Nc.copy(M.chest).invert().multiply(M["arm"+te])).z;M["clav"+te].copy(M.chest).multiply(Bn(-le*be*.28)).multiply(Zr(-le*.2*(1-c)))}let G=ui(I[0],I[1],I[2]);for(let te of Zn)a.put(te,M[te],te==="hips"?G:void 0);let W=te=>{let le=a.b["foot"+te],be=a.b["toe"+te],xe=(ge,De,Ce)=>xm.set(0,De,Ce).applyQuaternion(ge.q).y+ge.w.y;return Math.min(xe(le,-.072,-.055),xe(le,-.072,.03),xe(be,-.03,0),xe(be,-.03,.075))},V=Math.min(W("R"),W("L")),j=(1-c)*Math.max(-V*(1-x*g),-V),k=s.pos,K=k?Math.sin(k.a):0,oe=k?Math.cos(k.a):1,de=[];for(let[te,le]of[["R",0],["L",.5]]){let be=a.b["foot"+te].w.clone(),xe=a.b["toe"+te].w,ge=this.lk[te],De=0,Ce=0;if(k&&e>=0){let ke=((b-le-w+.5)%1+1)%1-.5,$e=c<.3&&(g<.22||ke>=0&&ke<d-w&&g>.55),Xe=k.x+xe.x*oe+xe.z*K,vt=k.z+xe.z*oe-xe.x*K;if($e){ge.on||(ge.on=1,ge.wx=Xe+ge.x,ge.wz=vt+ge.z,ge.wa=k.a+(ge.a||0),s.passo&&g>.4&&s.passo(te,be,t));let Qe=(ge.wa-k.a)%(2*Math.PI);Qe>Math.PI&&(Qe-=2*Math.PI),Qe<-Math.PI&&(Qe+=2*Math.PI),ge.a=$n(Qe,-.55,.55),ge.a!==Qe&&(ge.wa=k.a+ge.a),ge.x=ge.wx-Xe,ge.z=ge.wz-vt;let Nt=Math.hypot(ge.x,ge.z),ct=.17;Nt>ct&&(ge.x*=ct/Nt,ge.z*=ct/Nt,ge.wx=Xe+ge.x,ge.wz=vt+ge.z)}else{ge.on=0;let Qe=Math.exp(-e*11);ge.x*=Qe,ge.z*=Qe,ge.a=(ge.a||0)*Qe}x_(ge)>1.5&&(ge.x=ge.z=0),De=ge.x*oe-ge.z*K,Ce=ge.x*K+ge.z*oe}be.x+=De,be.z+=Ce,de.push([te,be,l?$n(l(be.x,be.z+.05),-.45,.45):0])}let Re=Math.min(de[0][2],de[1][2])*(1-c);this.gd=(this.gd||0)+(Re-(this.gd||0))*Math.min(1,e*12+(e?0:1));let ee=j+this.gd;a.root.n.position.y+=ee;for(let te of a.o)te.w.y+=ee;if(c<.5)for(let[te,le,be]of de){let xe=a.b["foot"+te].q.clone(),ge=a.b["toe"+te].q.clone(),De=this.lk[te].a||0;if(De){let $e=Bn(De);xe.premultiply($e),ge.premultiply($e)}le.y+=j+be;let Ce=W(te)-this.gd,ke=$n(1-Math.max(0,Ce)/.1,0,1);if(this.leg(te,le),l&&ke>0){let Xe=Math.atan2(l(le.x,le.z+.04+.09)-l(le.x,le.z+.04-.09),.18),vt=Math.atan2(l(le.x+.09,le.z)-l(le.x-.09,le.z),2*.09),Qe=Ct(-Xe*ke).multiply(Zr(vt*ke*.8));xe.premultiply(Qe),ge.premultiply(Qe)}a.put("foot"+te,xe),a.put("toe"+te,ge)}}},xm=ui(0,0,0),x_=i=>Math.hypot(i.x,i.z),ro=(i,e,t,n,s,r=.6)=>{let a=Wt.clamp(Math.hypot(i,e),Math.max((t+n)*r,Math.abs(t-n)*1.03),(t+n)*.9985),l=Math.atan2(e,-i),o=Math.acos(Wt.clamp((t*t+a*a-n*n)/(2*t*a),-1,1)),c=Math.acos(Wt.clamp((n*n+a*a-t*t)/(2*n*a),-1,1));return[l+s*o,l-s*c]},Bc={hx:[7,3.6,0,-3.8,-7.6,-5.5,1,6.5],hy:[0,0,0,0,1.2,6,6.2,2],fx:[7.4,3.6,0,-3.8,-7.4,-4.6,2.4,7.2],fy:[0,0,0,0,1.4,6.6,6.4,2]},vm=["dy","dz","p","nk","hd","jw","fx","fp","hx","hp","tl","er","sp","kn"],ym={pe:[0,0,0,0,0,0,0,0,0,0,0,0,0,0],senta:[-.425,.15,.74,.02,.02,0,-.035,0,.43,1.02,1.15,0,.5,.22],uiva:[-.42,.155,.8,-.62,-1.02,.3,-.045,0,.43,1.02,1.15,.75,.5,.22],bebe:[-.085,.02,-.2,1.22,.92,.06,.11,.1,.02,0,.35,.25,.8,0],fareja:[-.03,.01,-.09,1.02,.55,0,.04,0,0,0,.45,0,.2,0],come:[-.1,.02,-.2,1.2,.74,.14,.12,.1,.02,0,.3,.2,.8,0],espreita:[-.075,0,-.03,.62,-.34,0,0,0,0,0,.25,.3,.1,0],deita:[-.425,0,.03,.04,.1,0,.235,1.28,.4,1.06,1.25,.1,.9,1.12]},Oc=class{constructor(e){this.r=new jr(e),this.ph=Math.random(),this.w=0,this.tr=0,this.rn=0,this.t=Math.random()*50,this.pit=0,this.act="pe",this.P={},this.Vv={};for(let n of vm)this.P[n]=0,this.Vv[n]=0;this.yb=0;let t=this.r.b;this.L={},this.A={};for(let[n,s]of[["uarm","farm"],["farm","fcan"],["fcan","fpaw"],["thigh","shin"],["shin","hcan"],["hcan","hpaw"]]){let r=t[s+"L"].off;this.L[n]=Math.hypot(r.y,r.z),this.A[n]=Math.atan2(r.z,-r.y)}this.base=this.r.root.off.clone()}update(e,t,n,s=0,r=0,a){let l=Wt.smoothstep,o=(De,Ce,ke)=>{this[De]+=(Ce-this[De])*Math.min(1,e*ke)};this.t+=e,o("w",Math.min(1,t/.6),7),o("tr",l(t,1.5,2.3),5),o("rn",l(t,4.2,5.6),5),o("yb",Wt.clamp(r,-2.5,2.5)*.11,5);let c=this.w,u=this.tr,h=this.rn,f=en(en(.8,1.42,u),2.5,h);this.ph=(this.ph+e*t/f)%1;let p=ym[t>.25?this.baixo?"espreita":"pe":this.act]||ym.pe,x=this.act==="come"&&t<.25?Math.min(1,Math.max(0,this.P.nk)):0;{let De=e;for(;De>0;){let Ce=Math.min(De,.02);De-=Ce,vm.forEach((ke,$e)=>{this.Vv[ke]+=((p[$e]-this.P[ke])*34-this.Vv[ke]*10.6)*Ce,this.P[ke]+=this.Vv[ke]*Ce})}}let v=this.P,g=this.ph,m=this.r,_=this.t,b=Math.sin(_*2.1),M=this.L,E=this.A,w=h*c,d=u*(1-h)*c,y=n?[n(.09,.28),n(-.09,.28),n(.09,-.4+v.hx),n(-.09,-.4+v.hx)]:[0,0,0,0],I=(y[0]+y[1])/2,P=(y[2]+y[3])/2;o("pit",Math.atan2(I-P,.68),8);let L=this.act==="uiva"?1:0,z=this.act==="bebe"?Math.min(1,Math.max(0,v.nk)):0,B=Math.sin(g*4*Math.PI)*.008*c*(1-u)+Math.sin(g*4*Math.PI+.9)*.02*d+(Lt(jn.up,g)-.045)*w,O=this.pit*(1-v.sp*.4)+v.p+Lt(jn.pt,g)*Ms*w,G=Lt(jn.sp,g)*Ms*w,W=Math.sin(g*2*Math.PI)*.035*c*(1-h),V=this.yb,j=Math.sin(g*2*Math.PI+.5)*.035*c*(1-h),k=(I+P)/2,K=Bn(W-V*.8).multiply(Zr(j)).multiply(Ct(-O+G*.8));m.put("hips",K,ui(0,this.base.y+k+B-.012-.36*Math.sin(this.pit+Lt(jn.pt,g)*Ms*w)+v.dy+b*.003,this.base.z+v.dz)),m.put("spine",Bn(W*.3+V*.2).multiply(Ct(-O+G*.1))),m.put("chest",Bn(-W+V).multiply(Zr(-j*.6)).multiply(Ct(-O-G*.55)));let oe=en(b*.012,Math.sin(g*4*Math.PI+.6)*en(.035,.022,u),c)+z*Math.sin(_*8.5)*.035+L*Math.sin(_*5)*.02+x*(Math.sin(_*4.1)*.09+Math.max(0,Math.sin(_*1.3))*-.16),de=en(en(en(0,.2,c),.16,u),.34,h)+v.nk,Re=s*(1-h)*(1-Math.min(1,Math.abs(v.nk))),ee=(1-c)*(1-Math.min(1,Math.abs(v.nk))),te=O-v.p;m.put("neck",Bn(Re*.45-W+V*1.9).multiply(Ct(-te*.5+de+oe))),m.put("head",Bn(Re+x*Math.sin(_*6.3)*.13+V*2.4+ee*(Math.sin(_*.37)*.32+Math.sin(_*.83+1)*.1)).multiply(Zr(ee*Math.sin(_*.29)*.07)).multiply(Ct(en(de*.15,v.nk*.5+v.hd,Math.min(1,Math.abs(v.nk)*3))+oe*.5-te*.2))),m.put("jaw",Nc.copy(m.b.head.q).multiply(Ct(.02+w*.16+d*.1+Math.max(0,b)*.015+v.jw*(L?.8+.2*Math.sin(_*3.1):1)+z*Math.max(0,Math.sin(_*17))*.1,Fc)).clone());for(let De of["L","R"])m.put("ear"+De,Nc.copy(m.b.head.q).multiply(Ct(-w*.55-v.er*.7+Math.max(0,Math.sin(_*.9+(De==="L"?1:0))-.96)*5,Fc)).clone());let le=en(.6,.24,Math.min(1,v.sp*1.4)),be=0;for(let[De,Ce]of[["L",1],["R",-1]]){let ke=De==="R",$e=ke?0:.5,Xe=(N,ae,$)=>en(en(N,ae,u),$,h)*c,vt=Xe(Lt(Pc.fx,g+$e)*_s-.03,Lt(Bc.fx,g+$e+.5)*_s-.02,(Lt(ke?jn.fx:jn.f2,g)-3)*_s)-.03*(1-c)+v.fx,Qe=Math.max(0,Xe(Lt(Pc.fy,g+$e),Lt(Bc.fy,g+$e+.5),Lt(ke?jn.fy:jn.f2y,g)*.95)*_s),Nt=Xe(Lt(Pc.hx,g+$e)*_s,Lt(Bc.hx,g+$e)*_s,(Lt(ke?jn.hx:jn.h2,g)+2)*_s)+v.hx,ct=Math.max(0,Xe(Lt(Pc.hy,g+$e),Lt(Bc.hy,g+$e),Lt(ke?jn.hy:jn.h2y,g))*_s);if(a&&c>.5){let N=Qe<.012,ae=ct<.012;N&&!this["a"+De]&&a(.09*Ce,.285+vt,t),ae&&!this["b"+De]&&a(.09*Ce,-.415+Nt,t),this["a"+De]=N,this["b"+De]=ae}let qe=m.b.chest.q;m.put("scap"+De,Nc.copy(qe).multiply(Ct(-(vt-v.fx)*.55,Fc)).clone());let pt=m.put("uarm"+De,mm),yt=vt-v.fx,Pt=Nt-v.hx,H=.285+vt,R=y[be]+.06+Qe,Q=E.fcan-Qe*5.5+yt*.35+v.fp;Qe<.02&&(Q+=Math.max(0,-yt-.08)*-1.2);let re=H-Math.sin(Q)*M.fcan,ve=R+Math.cos(Q)*M.fcan,[J,Be]=ro(ve-pt.y,re-pt.z,M.uarm,M.farm,-1,le);m.put("uarm"+De,Bn(V*.6).multiply(Ct(-(J-E.uarm)))),m.put("farm"+De,Ct(-(Be-E.farm))),m.put("fcan"+De,Ct(-(Q-E.fcan))),m.put("fpaw"+De,Ct(Qe>.015?Math.min(1.1,Qe*6):-this.pit));let me=m.put("thigh"+De,mm);H=-.415+Nt,R=y[2+be]+.07+ct,Q=E.hcan-Pt*.55+(Pt<-.12?(Pt+.12)*1.6:0)+Math.min(.5,ct*1.4)*(Pt>0?1:-.3)+v.hp;let X=H-Math.sin(Q)*M.hcan,C=R+Math.cos(Q)*M.hcan;[J,Be]=ro(C-me.y,X-me.z,M.thigh,M.shin,1,le);let S=Zr(-Ce*v.kn).multiply(Bn(Ce*v.sp*.25));m.put("thigh"+De,S.clone().multiply(Ct(-(J-E.thigh)))),m.put("shin"+De,S.clone().multiply(Ct(-(Be-E.shin)))),m.put("hcan"+De,Ct(-(Q-E.hcan))),m.put("hpaw"+De,Ct(ct>.015?Math.min(1.2,ct*5):-this.pit)),be++}let xe=en(en(en(0,-.35,c),-.5,u),-.8,h)-v.tl,ge=en(Math.sin(_*1.3)*.1,Math.sin(g*2*Math.PI)*.13,c)-V*1.6;for(let De=1;De<5;De++)m.put("tail"+De,Bn(ge*(.5+De*.35)+v.sp*(De-1)*.18).multiply(Ct(-xe*(1+(De-2.5)*(v.tl>.8?.1:-.1))+(De-1)*.05*Math.sin(_*1.9-De)*.4)))}};var ff=Math.PI/180,kc=(i,e,t)=>new F(i,e,t),v_=kc(1,0,0),y_=kc(0,1,0),A_=kc(0,0,1),dn=(i,e=new mt)=>e.setFromAxisAngle(v_,i),is=(i,e=new mt)=>e.setFromAxisAngle(y_,i),df=(i,e=new mt)=>e.setFromAxisAngle(A_,i),ss=(i,e,t)=>i+(e-i)*t,Am=Wt.smoothstep,pf=Wt.clamp,mf=new mt,gf=new mt,_m=new mt,Sm=["dy","dz","p","nk","hd","jw","fx","fl","fp","hx","hp","tl","er","sp","kn","cb"],wm={cervo:{px:.032,vt:[2.4,4.2],sa:1.18,cr:2.35,mn:.6,el:[.1,.34],nw:.1,nr:.3,er:.5,tw:-.05,tr:1.9,cap:11,nib:5.5,a:{hx:[1,-1,-2.5,-6,-7.5,-8.5,-4.5,3.5,7],hy:[0,0,0,0,0,1.5,3,4,0],fx:[5,4,2,-1,-4,-6.5,-7,-2.5,2],fy:[0,0,0,0,0,.5,2.5,4.5,4]},c:{hx:[7,-12.5,-14.5,-5.5,5],hy:[0,6,13,11,7],h2:[9,-12,-10.5,-2.5,7],h2y:[0,4,9,8,5],fx:[0,9.5,10.5,-9.5,-6],fy:[7,4,0,0,7],f2:[1,10.5,13.5,-2.5,-3],f2y:[6,4,0,0,5],up:[0,.06,.03,0,.06],pt:[4,1,-5,-6,-1],sp:[4,-4,-8,2,10]},pose:{pe:{},alerta:{nk:-.14,hd:.06,er:-.35,tl:-.3},come:{p:-.07,dy:-.01,nk:2.06,hd:-.1,fx:.1,er:.1,cb:.2},bebe:{p:-.12,dy:-.03,nk:2.1,hd:-.18,fx:.15,er:.2,cb:.24},deita:{dy:-.545,p:.02,nk:.05,hd:.05,fx:.16,fp:1.7,hx:.34,hp:1.15,sp:.9,kn:.75,tl:.1},morto:{nk:.55,hd:.2,fx:.1,fl:.05,hx:-.1,jw:.12,er:.4}}},coelho:{px:.0105,vt:[.9,1.8],sa:.34,cr:3.4,mn:.26,el:[0,0],nw:0,nr:.1,er:1.15,tw:0,tr:-.2,cap:6.5,nib:11,a:{hx:[3.5,-.5,-3.5,-7,-3.5,1.5,3.5,4],hy:[0,0,0,.5,2,3,0,0],ha:[0,0,0,-35,-30,-10,0,0],fx:[2.5,1,-2,-4,-6,-1.5,3.5,5.5],fy:[0,0,0,0,.5,2,2,0]},c:{hx:[-5.5,-11,-9.5,-1.5,8.5,5.5],hy:[0,7,10,7,4,0],ha:[-60,-95,-95,-60,-20,0],fx:[5.5,9,12,11.5,3.5,4],fy:[7,7,6,0,0,0],up:[.021,.042,.0525,.042,.021,0],pt:[14,8,0,-10,-8,0],sp:[-4,-12,-12,2,16,14],junto:1},pose:{pe:{},alerta:{p:.16,nk:-.3,hd:-.05,er:-.05},come:{p:-.08,nk:.72,hd:.42,er:.25},bebe:{p:-.12,nk:.75,hd:.35,er:.4},empina:{p:1.02,dy:.012,dz:-.012,nk:-.85,hd:.36,fl:.115,fx:-.03,fp:.9,er:-.1,hx:.012},deita:{dy:-.03,p:-.04,nk:.12,hd:.1,fx:.03,fp:.5,er:1.3},morto:{nk:.3,hd:.1,fx:.03,fl:.015,hx:-.05,hp:-.6,er:.7}}},urso:{px:.0225,vt:[2.2,3.8],sa:1.3,cr:2,mn:.42,el:[0,0],nw:.06,nr:.12,er:.4,tw:0,tr:0,cap:8.5,nib:4.5,gira:1,a:{hx:[-10,3,11,8,6,4,1,-3],hy:[1,4,2.5,0,0,0,0,0],ha:[-45,-35,-8,0,0,0,0,-12],fx:[-9,-12,-3,9,18,18,12,3],fy:[0,0,3,5,3,0,0,0]},c:{hx:[-25,-9,7,25,26,8,-8,-20],hy:[18,6,4,0,0,0,0,11],h2:[-13,3,19,26,14,-14,-25,-24],h2y:[10,5,3,0,0,10,20,19],ha:[-80,-50,-15,0,0,-5,-25,-60],fx:[16,6,-2,-8,6,26,28,22],fy:[3,0,0,0,14,19,13,7],f2:[-12,-13,-12,6,20,20,15,3],f2y:[0,1,5,12,18,9,3,0],up:[.04,0,0,0,.03,.05,.04,.06],pt:[-3,0,2,11,11,5,0,-4],sp:[-5,3,12,16,10,-4,-9,-8]},pose:{pe:{},alerta:{nk:-.18,hd:-.08},fareja:{p:-.05,nk:.62,hd:.3,fx:.04,cb:.12},come:{p:-.1,dy:-.03,nk:.85,hd:.42,fx:.1,cb:.18},bebe:{p:-.16,dy:-.05,nk:.95,hd:.3,fx:.14,cb:.22},ruge:{p:.02,nk:-.1,hd:-.16,jw:.95,er:.6},empina:{p:1.18,dy:.06,dz:.06,nk:-1.02,hd:.46,fl:.62,fx:-.26,fp:.5,hx:.2,jw:.45,er:.2},deita:{dy:-.52,p:-.02,nk:.3,hd:.18,fx:.3,fp:1,hx:.3,hp:.3,sp:.9,kn:.6},morto:{nk:.3,hd:.1}}}},Mm=Object.fromEntries(Sm.map(i=>[i,0])),Hc=class{constructor(e,t){this.E=t;let n=this.r=new jr(e),s=n.b;this.ph=Math.random(),this.t=Math.random()*50,this.act="pe",this.w=this.rn=this.yb=this.pit=0,this.P={...Mm},this.Vv={...Mm},this.L={},this.A={};let r=this.R0={};for(let o of n.o)r[o.n.name]=o.p?r[o.p.n.name].clone().add(o.off):o.off.clone();this.y0=r.hips.y,this.k=r.hips.y/.7,this.bz=[r.fpawL.z,r.hpawL.z],this.jz=[(r.uarmL.z+r.scapL.z)/2,r.thighL.z],this.bx=[r.fpawL.x,r.hpawL.x],this.py=[r.fpawL.y,r.hpawL.y],this.Lb=this.bz[0]-this.bz[1];for(let[o,c]of[["uarm","farm"],["farm","fcan"],["fcan","fpaw"],["thigh","shin"],["shin","hcan"],["hcan","hpaw"]]){let u=s[c+"L"].off;this.L[o]=Math.hypot(u.y,u.z),this.A[o]=Math.atan2(u.z,-u.y)}let a=(o,c)=>{let u=0,h=0;for(let f=0;f<o.length;f++){let p=(f+1)%o.length;c[f]===0&&c[p]===0&&o[f]>o[p]&&(u+=o[f]-o[p],h++)}return h?u/h*o.length*t.px:1},l=(o,c)=>{let u=0,h=0;return o.forEach((f,p)=>{c[p]===0&&(u+=f,h++)}),u/h};this.gh=t.sa/a(t.a.hx,t.a.hy),this.gf=t.sa/a(t.a.fx,t.a.fy),this.mh=l(t.a.hx,t.a.hy),this.mf=l(t.a.fx,t.a.fy)}update(e,t,n,s=0,r=0,a){let l=this.E,o=this.k,c=(qe,pt,yt)=>{this[qe]+=(pt-this[qe])*Math.min(1,e*yt)};this.t+=e,c("w",Math.min(1,t/(.45*o+.15)),7),c("rn",Am(t,l.vt[0],l.vt[1]),6),c("yb",pf(r,-2.5,2.5)*.1,5);let u=this.w,h=this.rn,f=ss(l.sa*Math.pow(pf(t/(l.sa*.95),.25,1.8),.45),Math.max(l.sa*1.5,t/l.cr),h);this.ph=(this.ph+e*t/f)%1;let p=l.pose[t>.25&&this.act!=="morto"?"pe":this.act]||l.pose.pe,x=this.act==="empina"||this.act==="morto";for(let qe=e;qe>0;qe-=.02){let pt=Math.min(qe,.02);for(let yt of Sm)this.Vv[yt]+=(((p[yt]||0)-this.P[yt])*(x?26:30)-this.Vv[yt]*10.2)*pt,this.P[yt]+=this.Vv[yt]*pt}let v=this.P,g=this.ph,m=this.r,_=this.t,b=Math.sin(_*(o<.4?7:2)),M=this.L,E=this.A,w=l.c,d=l.a,y=l.px,I=h*u,P=u*(1-h),L=this.bz[0],z=this.bz[1],B=this.bx[0],O=this.bx[1],G=n?[n(B,L),n(-B,L),n(O,z+v.hx),n(-O,z+v.hx)]:[0,0,0,0],W=(G[0]+G[1])/2,V=(G[2]+G[3])/2;c("pit",Math.atan2(W-V,this.Lb),8);let j=this.act==="come"||this.act==="bebe"?pf(v.nk,0,1):0,k=Lt(w.pt,g)*ff*I,K=Math.sin(g*4*Math.PI)*.01*P*o+(Lt(w.up,g)-.02*o)*I,oe=this.pit*(1-v.sp*.4)+v.p+k,de=Lt(w.sp,g)*ff*I,Re=l.gira?.075:.035,ee=Math.sin(g*2*Math.PI)*Re*P,te=this.yb,le=Math.sin(g*2*Math.PI+.5)*Re*P,be=(W+V)/2,xe=this.R0.hips.z;m.put("hips",is(ee-te*.8).multiply(df(le)).multiply(dn(-oe+de*.8)),kc(0,this.y0+be+K+xe*Math.sin(this.pit+k)+v.dy+b*.003*o,xe+v.dz)),m.put("spine",is(ee*.3+te*.2).multiply(dn(-oe+de*.1+b*.004))),m.put("chest",is(-ee+te).multiply(df(-le*.6)).multiply(dn(-oe-de*.55+v.cb)));let ge=ss(b*.01,Math.sin(g*4*Math.PI+.6)*.045,P)+j*Math.sin(_*1.1)*.05+I*Math.sin(g*2*Math.PI)*.05,De=ss(ss(0,l.nw,u),l.nr,h*u)+v.nk,Ce=Math.min(1,Math.abs(v.nk)),ke=s*(1-h)*(1-Ce),$e=(1-u)*(1-Math.min(1,Math.abs(v.nk)*1.2)),Xe=oe-v.p;m.put("neck",is(ke*.45-ee+te*1.9+j*Math.sin(_*.37)*.22).multiply(dn(-Xe*.5+De+ge))),m.put("head",is(ke+te*2.4+j*Math.sin(_*.37+.3)*.28+$e*(Math.sin(_*.37)*.42+Math.sin(_*.83+1)*.12)).multiply(dn(ss(De*.15,v.nk*.5+v.hd,Math.min(1,Math.abs(v.nk)*3))+ge*.5-Xe*.2))),m.put("jaw",mf.copy(m.b.head.q).multiply(dn(.01+I*.06+v.jw*(.85+.15*Math.sin(_*9))+j*(.05+.07*Math.max(0,Math.sin(_*l.nib*2))),gf)).clone());for(let qe of["L","R"]){let pt=qe==="L"?1:-1;m.put("ear"+qe,mf.copy(m.b.head.q).multiply(dn(-I*l.er-v.er*.8+Math.max(0,Math.sin(_*.7+pt)-.93)*6,gf)).multiply(is(Math.max(0,Math.sin(_*.53+pt*1.7)-.7)*1.6*pt*(1-I))).clone())}let vt=ss(l.mn,.16,Math.min(1,v.sp*1.4)),Qe=0;for(let[qe,pt]of[["L",1],["R",-1]]){let yt=qe==="R",Pt=yt?0:.5,H=w.junto?yt?0:.06:0,R=(D,ie,fe)=>yt||!ie?Lt(D,g+(ie||w.junto?yt?0:H:Pt)+(fe||0)):Lt(ie,g),Q=(Lt(d.fx,g+Pt)-this.mf)*y*this.gf*P+(R(w.fx,w.f2)*y+this.jz[0]-L)*I,re=Math.max(0,Lt(d.fy,g+Pt)*y*Math.min(1.3,this.gf)*P+R(w.fy,w.f2y)*y*I)+Math.max(0,v.fl),ve=(Lt(d.hx,g+Pt)-this.mh)*y*this.gh*P+(R(w.hx,w.h2)*y+this.jz[1]-z)*I,J=Math.max(0,Lt(d.hy,g+Pt)*y*Math.min(1.3,this.gh)*P+R(w.hy,w.h2y)*y*I),Be=((d.ha?Lt(d.ha,g+Pt):0)*P+(w.ha?R(w.ha):0)*I)*ff;if(a&&u>.5){let D=re<.012*o,ie=J<.012*o;D&&!this["a"+qe]&&a(B*pt,L+Q,t),ie&&!this["b"+qe]&&a(O*pt,z+ve,t),this["a"+qe]=D,this["b"+qe]=ie}let me=Math.min(1,1-v.fl/(.3*o+.02));m.put("scap"+qe,mf.copy(m.b.chest.q).multiply(dn(-Q*.5/o,gf)).clone());let X=m.put("uarm"+qe,_m),C=L+Q+v.fx,S=G[Qe]*Math.max(0,me)+this.py[0]+re,N=E.fcan-(re-Math.max(0,v.fl))*4.6/o+Q*.35/o+v.fp;if(re<.02*o&&(N+=Math.max(0,-Q/o-.08)*-1.1),v.fl>.01){let D=Am(v.fl,0,.1*o+.02);C=ss(C,X.z+(.1+v.fx*.4)*o,D),S=ss(S,X.y-(M.uarm+M.farm)*.92,D)}let ae=C-Math.sin(N)*M.fcan,$=S+Math.cos(N)*M.fcan,[ue,he]=ro($-X.y,ae-X.z,M.uarm,M.farm,-1,vt);m.put("uarm"+qe,is(te*.6).multiply(dn(-(ue-E.uarm)))),m.put("farm"+qe,dn(-(he-E.farm))),m.put("fcan"+qe,dn(-(N-E.fcan))),m.put("fpaw"+qe,dn(re>.015*o?Math.min(1,re*5/o):-this.pit));let ne=m.put("thigh"+qe,_m);if(C=z+ve+v.hx,S=G[2+Qe]+this.py[1]+J,N=E.hcan+v.hp+(d.ha?Be:(-ve*.55+(ve<-.12*o?(ve+.12*o)*1.6:0)+Math.min(.5,J*1.4)*(ve>0?1:-.3))/o),d.ha){let D=Math.max(0,-Be);S+=Math.sin(Math.min(1.2,D))*M.hcan*.1}let se=C-Math.sin(N)*M.hcan,Ae=S+Math.cos(N)*M.hcan;[ue,he]=ro(Ae-ne.y,se-ne.z,M.thigh,M.shin,1,vt);let Le=df(-pt*v.kn).multiply(is(pt*v.sp*.25));m.put("thigh"+qe,Le.clone().multiply(dn(-(ue-E.thigh)))),m.put("shin"+qe,Le.clone().multiply(dn(-(he-E.shin)))),m.put("hcan"+qe,dn(-(N-E.hcan))),m.put("hpaw"+qe,dn(J>.015*o?Math.min(1.1,J*4/o):-this.pit)),Qe++}let Nt=ss(l.tw*u,l.tr,h*u)-v.tl,ct=Math.sin(_*1.3)*.06+(Math.sin(_*.6)>.8?Math.sin(_*14)*.25:0)*(1-u)-te*1.2;for(let qe=1;qe<5;qe++)m.put("tail"+qe,is(ct*(.4+qe*.2)).multiply(dn(Nt*(1-(qe-1)*.06)-oe*.5)))}};var xf=Math.PI*2,fi=Wt.clamp,rs=(i,e)=>Math.atan2(Math.sin(i-e),Math.cos(i-e)),__={cervo:{anda:1.05,foge:8.7,ac:2.2,giro:2.4,r:.38,ve:100,casa:20,medo:{P:[7.5,13],L:11,U:9},alerta:1.75,folego:8,peg:.075,bal:.4,larg:.15},coelho:{anda:.55,foge:6.4,ac:4.5,giro:6,r:.14,ve:55,casa:9,medo:{P:[3.8,7.5],L:7,U:5},alerta:1.8,folego:5,peg:.035,bal:.16,larg:.055},urso:{anda:1.05,foge:6.6,ac:1.8,giro:1.7,r:.62,ve:110,casa:26,peg:.17,bal:.6,larg:.3}},Gc=class{constructor(e){this.c=e,this.L=[],this.caca=null,this.prox=25,this.r=4711,this.kills=0}rnd(){return(this.r=this.r*16807%2147483647)/2147483647}lugar(e,t,n,s){let{ter:r,solids:a,P:l}=this.c;for(let o=0;o<240;o++){let c=this.rnd()*xf,u=Math.sqrt(this.rnd())*n*(1+o/120),h=e+Math.cos(c)*u,f=t+Math.sin(c)*u;if(!(h<6||f<6||h>234||f>144||r.y(h,f)<.45||r.s(r.g,h,f)<.75)&&!(s&&Math.hypot(h-l().x,f-l().z)<s)&&!a.some(p=>Math.hypot(p[0]-h,p[1]-f)<p[2]+1.1))return[h,f]}return[e,t]}cria(e,t,n,s,r,a){let[l,o]=this.lugar(n,s,7),c=this.L.length;t.scale.setScalar(a),this.c.scene.add(t);let u={esp:e,pr:__[e],g:t,x:l,z:o,y:0,a:this.rnd()*xf,v:0,tv:0,ta:0,t:1+this.rnd()*6,act:"pe",hx:l,hz:o,an:new Hc(t,wm[e]),s:a,id:100+c,grupo:r,vivo:!0,medo:0,fol:1,rola:0,vr:0,base:[n,s]};return this.L.push(u),u}assusta(e,t,n,s){let r=e.pr;if(e.vivo){if(e.medo<=0)for(let a of this.L)a!==e&&a.vivo&&a.grupo===e.grupo&&a.medo<=0&&Math.hypot(a.x-e.x,a.z-e.z)<22&&(a.medo=.15+this.rnd()*.5,a.fx=t,a.fz=n,a.espera=this.rnd()*.45);e.medo=2.6+this.rnd()*2,e.fx=t,e.fz=n,e.goal=null,e.espera=e.espera||0}}morre(e){e.vivo=!1,e.act="morto",e.tv=0,e.medo=0,e.goal=null,e.lado=this.rnd()<.5?1:-1,e.fim=0,this.kills++}passo(e,t){let{ter:n,P:s,lobos:r,bebidas:a,seco:l,HI:o}=this.c,c=r(),u=s();this.cacada(e,t);for(let h of this.L){let f=h.pr,p=()=>this.rnd();if(h.t-=e,h.fol=Math.min(1,h.fol+e*.06),!h.vivo){this.corpo(h,e);continue}let x=Math.hypot(u.x-h.x,u.z-h.z);if(h.esp==="urso"){this.urso(h,e,t,x),this.anda(h,e,t);continue}let v=null,g=9e9,m=null,_=9e9,b=(M,E,w)=>{let d=Math.hypot(M-h.x,E-h.z);d<w&&d<g&&(g=d,v=[M,E]),d<w*f.alerta&&d<_&&(_=d,m=[M,E])};b(u.x,u.z,f.medo.P[u.v>3?1:0]);for(let M of c)b(M.x,M.z,f.medo.L*(M.v>4?1.5:M.caca?.8:.62));for(let M of this.L)M.esp==="urso"&&M.vivo&&b(M.x,M.z,f.medo.U*(M.v>3?1.5:.8));if(v&&this.assusta(h,v[0],v[1],t),h.espera>0)h.espera-=e,h.v<.5&&(h.act="alerta",h.tv=0);else if(h.medo>0){h.medo-=e,h.fol=Math.max(.35,h.fol-e/f.folego*.65);let E=Math.atan2(h.x-h.fx,h.z-h.fz);h.esp==="coelho"?E+=Math.sin(t*5.2+h.id)*.85:E+=Math.sin(t*.9+h.id*2)*.35,Math.hypot(h.x-118,h.z-74)>78&&(E=Math.atan2(118-h.x,74-h.z)*.5+E*.5),h.ta=E,h.tv=f.foge*(.62+.38*h.fol)*(.96+h.id%5*.02),h.act="pe",h.medo<=0&&(h.tv=0,h.act=h.esp==="coelho"&&p()<.5?"empina":"alerta",h.t=3+p()*3,h.hx=h.x,h.hz=h.z,h.virar=[h.fx,h.fz])}else if(m&&h.act!=="morto"&&_<9e9&&!h.goal)h.tv=0,h.act=h.esp==="coelho"&&(h.id+(t/9|0))%3===0?"empina":"alerta",h.olha=m,h.t=Math.max(h.t,1.2+p());else if(h.goal){let M=h.goal[0]-h.x,E=h.goal[1]-h.z,w=Math.hypot(M,E);w<.25||h.t<-45?(h.tv=0,h.a-=fi(rs(h.a,h.goal[2]),-2*e,2*e),(Math.abs(rs(h.a,h.goal[2]))<.15||h.t<-45)&&(h.act="bebe",h.t=6+p()*5,h.goal=null)):(h.ta=Math.atan2(M,E),h.tv=Math.min(f.anda*1.25,.25+w*.6))}else if(h.t<=0){let M=p(),E=Math.hypot(h.hx-h.x,h.hz-h.z);if(h.olha=null,M<.46)h.tv=0,h.act="come",h.t=5+p()*9;else if(M<.54)h.tv=0,h.act=h.esp==="coelho"&&p()<.5?"empina":"alerta",h.t=2+p()*3;else if(M<.6)h.tv=0,h.act="deita",h.t=14+p()*16;else if(M<.67&&a()){let w=null,d=55;for(let y of a()){let I=Math.hypot(y[0]-h.x,y[1]-h.z)+p()*14;I<d&&!this.L.some(P=>P!==h&&Math.hypot(P.x-y[0],P.z-y[1])<2)&&l(h.x,h.z,y[0],y[1])&&(d=I,w=y)}if(w){let y=h.esp==="coelho"?.44:-.06;h.goal=[w[0]+Math.sin(w[2])*y,w[1]+Math.cos(w[2])*y,w[2]],h.act="pe",h.t=0}else h.t=.5}else{h.act="pe",h.tv=f.anda*(.8+p()*.4),h.t=2+p()*(h.esp==="coelho"?1.6:5);let w=h.hx,d=h.hz,y=this.L.find(I=>I.vivo&&I.grupo===h.grupo);y&&y!==h?(w=y.x,d=y.z):p()<.25&&(h.hx=h.x+(p()-.5)*14,h.hz=h.z+(p()-.5)*14),h.ta=Math.hypot(w-h.x,d-h.z)>f.casa*.5||E>f.casa?Math.atan2(w-h.x,d-h.z)+(p()-.5)*.7:h.a+(p()-.5)*2.4}}this.anda(h,e,t)}}urso(e,t,n,s){let r=this.c.P(),a=e.pr,l=()=>this.rnd(),o=Math.atan2(r.x-e.x,r.z-e.z);if(e.cd=(e.cd||0)-t,e.fase){e.ft-=t,e.fase==="empina"?(e.tv=0,e.act="empina",e.a-=fi(rs(e.a,o),-1.5*t,1.5*t),e.ft<0&&(e.fase="ruge",e.ft=1.7)):e.fase==="ruge"?(e.tv=0,e.act="ruge",e.a-=fi(rs(e.a,o),-2*t,2*t),e.ft<0&&(s<7.5&&!e.foi?(e.fase="corre",e.ft=2.2,e.foi=1):(e.fase=null,e.cd=16,e.foi=0,e.act="pe",e.t=5,e.tv=a.anda*1.3,e.ta=o+Math.PI+(l()-.5)))):e.fase==="corre"&&(e.act="pe",e.tv=a.foge,e.ta=o,(s<2.6||e.ft<0)&&(e.fase="ruge",e.ft=1.9,e.tv=0,e.v*=.4));return}if(s<9&&e.cd<0&&!r.swim){e.fase=s<5?"ruge":"empina",e.ft=2.3,e.goal=null;return}if(e.t<=0){let c=l(),u=Math.hypot(e.hx-e.x,e.hz-e.z);c<.3?(e.tv=0,e.act="come",e.t=5+l()*7):c<.46?(e.tv=0,e.act="fareja",e.t=3+l()*4):c<.52?(e.tv=0,e.act="empina",e.t=4+l()*3):c<.6?(e.tv=0,e.act="deita",e.t=16+l()*18):(e.act="pe",e.tv=a.anda*(.85+l()*.4),e.t=4+l()*7,e.ta=u>a.casa?Math.atan2(e.hx-e.x,e.hz-e.z):e.a+(l()-.5)*2.2)}}anda(e,t,n){let{ter:s,free:r,cam:a,peg:l,anel:o,resp:c,balanco:u,furSet:h,frus:f,T0:p}=this.c,x=e.pr,v=e.a,g=e.v,m=e.v>3;if(e.tv>0&&!e.goal){let M=0;for(let E of[0,.4,-.4,.8,-.8,1.3,-1.3,2,-2,2.8]){let w=e.ta+E,d=m?2:1,y=Math.sin(w),I=Math.cos(w),P=e.esp==="coelho"?.6:1.2;if(s.y(e.x+y*P,e.z+I*P)>.06&&s.y(e.x+y*P*2.2*d,e.z+I*P*2.2*d)>.06){E&&(e.ta=w),M=1;break}}M||(e.ta=Math.atan2(s.y(e.x+1.5,e.z)-s.y(e.x-1.5,e.z),s.y(e.x,e.z+1.5)-s.y(e.x,e.z-1.5)))}let _=e.tv>0&&Math.abs(e.an.P.dy)>.12*e.an.k&&e.v<.4&&e.medo<=0,b=_?0:e.tv;if(e.v+=(b-e.v)*Math.min(1,t*(b>e.v?x.ac:3.4)),b>.1){let M=x.giro*(m?1.15:1);e.a-=fi(rs(e.a,e.ta)*4,-M,M)*t}else{let M=e.virar||(e.act==="alerta"||e.act==="empina"?e.olha:null);if(M){let E=rs(e.a,Math.atan2(M[0]-e.x,M[1]-e.z));Math.abs(E)>.9?e.a-=fi(E,-1.6,1.6)*t:e.virar=null}}[e.x,e.z]=r(e.x+Math.sin(e.a)*e.v*t,e.z+Math.cos(e.a)*e.v*t,x.r),e.y=Math.max(s.y(e.x,e.z),-.4),e.g.position.set(e.x,e.y,e.z),e.g.rotation.order="YXZ",e.g.rotation.y=e.a,t>0&&(e.tr=(e.tr||0)+(rs(e.a,v)/t-(e.tr||0))*Math.min(1,t*6)),e.g.rotation.z=fi(-e.tr*e.v*.018,-.24,.24),this.mostra(e,t,n)}mostra(e,t,n){let{ter:s,P:r,cam:a,peg:l,anel:o,resp:c,balanco:u,furSet:h,frus:f,T0:p}=this.c,x=e.pr,v=Math.hypot(e.x-a.position.x,e.z-a.position.z),g=r();if(e.g.visible=v<x.ve&&(v<12||f(e.x,e.y+.6,e.z,2.2)),e.dt=(e.dt||0)+t,!e.g.visible||v>40&&(e.id+this.fc)%2)return;let m=e.dt;e.dt=0;let _=Math.sin(e.a),b=Math.cos(e.a),M=e.medo>0?null:e.olha||(Math.hypot(g.x-e.x,g.z-e.z)<12?[g.x,g.z]:null),E=M?fi(rs(Math.atan2(M[0]-e.x,M[1]-e.z),e.a),-1.1,1.1):0;e.lk=(e.lk||0)+(E-(e.lk||0))*Math.min(1,m*3),e.an.act=e.act,e.an.update(m,e.v<.1?0:e.v/e.s,e.vivo?(w,d)=>(s.y(e.x+(w*b+d*_)*e.s,e.z+(d*b-w*_)*e.s)-e.y)/e.s:null,e.lk,e.tr||0,v<24?(w,d)=>{let y=e.x+(w*b+d*_)*e.s,I=e.z+(d*b-w*_)*e.s;s.y(y,I)<-.02?(o(y,I,.35),c().solta(y,.02,I,4+e.v|0,.4+e.v*.12)):l().poe(y,I,e.a,p(),1,x.peg*e.s)}:null),v<30&&u(e,e.g,e.v,e.a,m,x.bal),e.g.traverse(w=>{w.userData.base?h(w,v):w.isMesh&&w.name==="olhos"&&(w.visible=v<16)})}corpo(e,t){let{ter:n}=this.c;if(e.v*=Math.exp(-t*3),e.x+=Math.sin(e.a)*e.v*t,e.z+=Math.cos(e.a)*e.v*t,e.vr+=((1.5*e.lado-e.rola)*30-e.vr*7)*Math.min(t,.03),e.rola+=e.vr*Math.min(t,.03),Math.abs(e.rola)>1.56&&(e.rola=1.56*e.lado,e.vr*=-.2),e.y=n.y(e.x,e.z),e.g.position.set(e.x,e.y+e.pr.larg*e.s*Math.sin(Math.abs(e.rola))-(e.fim>0?e.fim*.1:0),e.z),e.g.rotation.set(0,e.a,e.rola),this.mostra(e,t),e.fim>0&&(e.fim+=t,e.fim>8)){let[s,r]=this.lugar(e.base[0],e.base[1],30,42);Object.assign(e,{x:s,z:r,hx:s,hz:r,vivo:!0,act:"come",t:6,rola:0,vr:0,fim:0,fol:1,v:0,medo:0,olha:null,virar:null})}}cacada(e,t){let n=this.c.lobos(),s=this.caca;if(!s){if(this.prox-=e,this.prox>0||!n.length)return;this.prox=12;let c=null;for(let h of n)if(!(h.medoP>0))for(let f of this.L){if(f.esp==="urso"||!f.vivo)continue;let p=Math.hypot(f.x-h.x,f.z-h.z)*(f.esp==="coelho"?1.15:1);p<62&&(!c||p<c.d)&&this.c.seco(h.x,h.z,f.x,f.z)&&(c={d:p,b:f,w:h})}if(!c)return;let u=n.filter(h=>Math.hypot(h.x-c.w.x,h.z-c.w.z)<48).sort((h,f)=>Math.hypot(h.x-c.b.x,h.z-c.b.z)-Math.hypot(f.x-c.b.x,f.z-c.b.z)).slice(0,c.b.esp==="coelho"?2:5);this.caca={b:c.b,lobos:u,fase:"chega",t:0},u.forEach((h,f)=>{h.caca=1,h.vaga=f,h.goal=null});return}s.t+=e;let r=s.b,a=c=>{for(let u of s.lobos)u.caca=0,u.act="pe",u.t=.5,u.hx=u.x*.4+u.hx*.6,u.hz=u.z*.4+u.hz*.6;this.caca=null,this.prox=c},l=s.lobos.map(c=>Math.hypot(c.x-r.x,c.z-r.z)),o=Math.min(...l);if(s.fase==="chega")o<9||r.medo>0?(s.fase="corre",s.t=0,this.assusta(r,s.lobos[l.indexOf(o)].x,s.lobos[l.indexOf(o)].z,t)):s.t>50&&a(30);else if(s.fase==="corre"){let c=l.filter(u=>u<2.6).length;o<(r.esp==="coelho"?.75:1.15)&&(r.esp==="coelho"||c>1||s.lobos.length<2||s.t>9)?(this.morre(r),s.fase="come",s.t=0):(s.t>17||o>34)&&a(45+this.rnd()*40)}else s.t>(r.esp==="coelho"?15:34)&&(r.fim=.01,a(80+this.rnd()*80))}lobo(e,t,n){let s=this.caca;if(!s||!e.caca)return!1;let r=s.b,a=e.vaga,l=s.lobos.length,o=r.x-e.x,c=r.z-e.z,u=Math.hypot(o,c);if(e.t=1,s.fase==="chega"){let h=(a-(l-1)/2)*.38*fi(u/14,0,1);e.ta=Math.atan2(o,c)+h,e.tv=u>26?3.2:u>14?1.3:.85,e.act="pe",e.baixo=u<26?1:0}else if(s.fase==="corre"){e.baixo=0;let h=fi(u/9,0,1.1),f=r.x+Math.sin(r.a)*r.v*h,p=r.z+Math.cos(r.a)*r.v*h,x=(a%2?1:-1)*Math.ceil(a/2)*1.1*fi(u/6,0,1);e.ta=Math.atan2(f-e.x,p-e.z)+Math.atan2(x,Math.max(3,u)),e.tv=u<1?Math.max(r.v,1):8.9-a*.15,e.act="pe"}else{e.baixo=0;let h=r.esp==="coelho",f=r.a+Math.PI/2*-r.lado*0+(a+.5)/l*xf,p=h?.72:1.02,x=h?.12:.62,v=r.x-Math.cos(r.a)*x*r.lado*r.s,g=r.z+Math.sin(r.a)*x*r.lado*r.s,m=v+Math.sin(f)*p,_=g+Math.cos(f)*p*1,b=m-e.x,M=_-e.z,E=Math.hypot(b,M);if(E>.3&&e.act!=="come")e.ta=Math.atan2(b,M),e.tv=Math.min(3.1,.35+E*.8),e.act="pe";else{e.tv=0;let w=Math.atan2(v-e.x,g-e.z);e.a-=fi(rs(e.a,w),-2.4*t,2.4*t),e.act="come"}}return!0}};var Vc=it,M_="directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ]",vf=Vc.lights_fragment_begin.split(`
`),Em=vf.findIndex(i=>i.includes(M_));Em>0?(vf.splice(Em+1,0,"#ifdef LUZ","directLight.color *= luzExtra();","#endif"),Vc.lights_fragment_begin=vf.join(`
`)):console.error("luz: three mudou");{let i=Vc.shadowmap_pars_fragment,e=i.indexOf("float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;"),t=i.indexOf(") * 0.2;",e);e>0&&t>0?Vc.shadowmap_pars_fragment=i.slice(0,e)+`
#ifdef LUZV
shadow=texture(shadowMap,shadowCoord.xyz);
#else
float phi=interleavedGradientNoise(gl_FragCoord.xy)*PI2; vec2 q=vec2(cos(phi),sin(phi))*radius,w=vec2(-q.y,q.x); shadow=(texture(shadowMap,vec3(shadowCoord.xy+q*.9,shadowCoord.z))+texture(shadowMap,vec3(shadowCoord.xy-q*.45,shadowCoord.z))+texture(shadowMap,vec3(shadowCoord.xy+w*.7,shadowCoord.z))+texture(shadowMap,vec3(shadowCoord.xy-w*.8,shadowCoord.z)))*.25;
#endif
`+i.slice(t+8):console.error("sombra: three mudou")}var as={tFS:{value:null},mFS:{value:new We},uShC:{value:new nt(0,0,30,0)},tFN:{value:null},uLT:{value:0},uFS:{value:0},uCloud:{value:1}},bm=`uniform highp sampler2DShadow tFS; uniform mat4 mFS; uniform float uFS;
float longe(vec3 wp){ vec4 c=mFS*vec4(wp+vec3(.18,.14,.13),1.); vec3 q=c.xyz/c.w; if(uFS<.5||q.x<0.||q.x>1.||q.y<0.||q.y>1.) return 1.; `,S_=`
#ifdef LUZ
uniform sampler2D tFN; uniform float uLT,uCloud; varying float vNu;
#ifdef LUZV
uniform vec4 uShC; varying float vFx; ${bm} return texture(tFS,q); }
#endif
#endif
`,w_=`
#ifdef LUZ
{ vec3 wq=cameraPosition+mvPosition.xyz*mat3(viewMatrix); vec2 q=wq.xz*.0030+uLT*vec2(.0022,.0013); float a=textureLod(tFN,q,1.).r*.84+textureLod(tFN,q*3.7+.31,1.).g*.16; vNu=mix(1.,mix(1.,.42,smoothstep(.585,.70,a)),uCloud);
#ifdef LUZV
float d=distance(wq.xz,uShC.xy)/uShC.z; vFx=d<.72?1.:mix(1.,longe(wq),smoothstep(.72,.96,d));
#endif
}
#endif
#include <fog_vertex>`,E_=`
#ifdef LUZ
varying float vNu;
#ifdef LUZV
varying float vFx; float luzExtra(){ return vNu*vFx; }
#else
uniform vec4 uShC; ${bm} vec2 e=vec2(.00022,0.); return texture(tFS,vec3(q.xy+e.xy,q.z))*.25+texture(tFS,vec3(q.xy-e.xy,q.z))*.25+texture(tFS,vec3(q.xy+e.yx,q.z))*.25+texture(tFS,vec3(q.xy-e.yx,q.z))*.25; }
float luzExtra(){ vec3 wp=cameraPosition-vViewPosition*mat3(viewMatrix); float d=distance(wp.xz,uShC.xy)/uShC.z; return d<.72?vNu:vNu*mix(1.,longe(wp),smoothstep(.72,.96,d)); }
#endif
#endif
`;function di(i,e={}){let t=i.onBeforeCompile,n=i.customProgramCacheKey?i.customProgramCacheKey():"";return i.defines={...i.defines||{},LUZ:""},e.v&&(i.defines.LUZV=""),e.longe&&(i.defines.LONGE=""),i.onBeforeCompile=(s,r)=>{t&&t(s,r),Object.assign(s.uniforms,as),s.fragmentShader=s.fragmentShader.replace("void main() {",E_+`
void main() {`),s.vertexShader=s.vertexShader.replace("void main() {",S_+`
void main() {`).replace("#include <fog_vertex>",w_)},i.customProgramCacheKey=()=>n+"L"+(e.v||0)+(e.longe||0),i}function Tm(i,e,t,n,s){let r=new ji(16777215,1);r.castShadow=!0,r.shadow.mapSize.set(n,n);let a=r.shadow.camera;Object.assign(a,{left:-150,right:150,top:112,bottom:-112,near:1,far:420}),a.updateProjectionMatrix(),r.shadow.normalBias=0,r.position.set(120,0,75).addScaledVector(t,210),r.target.position.set(120,0,75),r.updateMatrixWorld(),r.target.updateMatrixWorld();let l=i.shadowMap.render;i.shadowMap.render=function(o,c,u){i.shadowMap.render=l;let h=s(),f=i.shadowMap.autoUpdate,p=i.shadowMap.needsUpdate;i.shadowMap.autoUpdate=!0,l.call(i.shadowMap,[r],c,u),h(),i.shadowMap.autoUpdate=f,i.shadowMap.needsUpdate=p,as.tFS.value=r.shadow.map.depthTexture||r.shadow.map.texture,as.mFS.value.copy(r.shadow.matrix),as.uFS.value=1,l.call(i.shadowMap,o,c,u)}}var b_="varying vec2 vU; void main(){ vU=uv; gl_Position=vec4(position.xy,0.,1.); }",T_={type:Vt,generateMipmaps:!1},R_={type:Wa,format:Xa,generateMipmaps:!1},yf=new St;yf.setAttribute("position",new xt([-1,-1,0,3,-1,0,-1,3,0],3));yf.setAttribute("uv",new xt([0,0,2,0,0,2],2));var Wc=class{constructor(e){this.R=e,this.H=e.extensions.has("EXT_color_buffer_float")?R_:T_,this.cam=new Zi(-1,1,1,-1,0,1),this.sc=new Os,this.sc.matrixWorldAutoUpdate=!1,this.q=new zt(yf),this.q.frustumCulled=!1,this.sc.add(this.q);let t=(s,r,a={})=>new Zt({vertexShader:b_,fragmentShader:"precision highp float; varying vec2 vU; "+s,uniforms:r,depthTest:!1,depthWrite:!1,toneMapped:!1,...a}),n=()=>({value:null});this.blit=t("uniform sampler2D tC; void main(){ gl_FragColor=vec4(texture2D(tC,vU).rgb,1.); }",{tC:n()}),this.down=t("uniform sampler2D tC; uniform vec2 uP; uniform float uK; vec3 g(vec2 o){ return min(texture2D(tC,vU+o*uP).rgb,vec3(24.)); } void main(){ vec3 c=(g(vec2(-1.,-1.))+g(vec2(1.,-1.))+g(vec2(-1.,1.))+g(vec2(1.,1.)))*.25; if(uK>0.){ float l=max(c.r,max(c.g,c.b)); c*=max(0.,l-uK)/max(l,1e-3); } gl_FragColor=vec4(c,1.); }",{tC:n(),uP:{value:new Ue},uK:{value:0}}),this.up=t("uniform sampler2D tC; uniform vec2 uP; void main(){ vec3 c=texture2D(tC,vU).rgb*4.; c+=(texture2D(tC,vU+vec2(uP.x,0.)).rgb+texture2D(tC,vU-vec2(uP.x,0.)).rgb+texture2D(tC,vU+vec2(0.,uP.y)).rgb+texture2D(tC,vU-vec2(0.,uP.y)).rgb)*2.; c+=texture2D(tC,vU+uP).rgb+texture2D(tC,vU-uP).rgb+texture2D(tC,vU+vec2(uP.x,-uP.y)).rgb+texture2D(tC,vU+vec2(-uP.x,uP.y)).rgb; gl_FragColor=vec4(c/16.,1.); }",{tC:n(),uP:{value:new Ue}},{blending:qs}),this.ray=t("uniform sampler2D tC; uniform highp sampler2D tD; uniform vec2 uS; uniform float uI; float ih(vec2 p){ return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715)))); } void main(){ vec2 d=(uS-vU)/16.; float ln=length(uS-vU); vec2 p=vU+d*ih(gl_FragCoord.xy); float w=1.; vec3 c=vec3(0.); for(int i=0;i<14;i++){ if(p.x>0.&&p.x<1.&&p.y>0.&&p.y<1.){ float z=texture2D(tD,p).r; if(z>.99999){ vec3 q=min(texture2D(tC,p).rgb,vec3(6.)); c+=q*w*smoothstep(.55,1.4,dot(q,vec3(.33))); } } p+=d; w*=.915; } gl_FragColor=vec4(c/14.*uI*exp(-ln*1.4),1.); }",{tC:n(),tD:n(),uS:{value:new Ue},uI:{value:0}}),this.fin=t(`uniform sampler2D tC,tB,tR; uniform float uB,uE,uT; uniform vec2 uP;
vec3 aces(vec3 x){ mat3 a=mat3(.59719,.07600,.02840,.35458,.90834,.13383,.04823,.01566,.83777),b=mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602); x=a*x; x=(x*(x+.0245786)-.000090537)/(x*(.983729*x+.4329510)+.238081); return clamp(b*x,0.,1.); }
void main(){ vec3 m=texture2D(tC,vU).rgb,c=m; vec3 n=(texture2D(tC,vU+vec2(uP.x,0.)).rgb+texture2D(tC,vU-vec2(uP.x,0.)).rgb+texture2D(tC,vU+vec2(0.,uP.y)).rgb+texture2D(tC,vU-vec2(0.,uP.y)).rgb)*.25; vec3 dl=m-n; c+=clamp(dl,-.08*(m+.1),.08*(m+.1))*.9;   /* nitidez leve */
 c+=texture2D(tB,vU).rgb*uB+texture2D(tR,vU).rgb*vec3(1.,.90,.70); c=aces(c*uE*1.6667*.72);
 float l=dot(c,vec3(.2126,.7152,.0722)); c=mix(vec3(l),c,1.12); c=mix(c,c*c*(3.-2.*c),.22); c*=mix(vec3(.965,.99,1.05),vec3(1.035,1.0,.955),smoothstep(.08,.75,l));
 vec2 q=vU-.5; c*=1.-dot(q,q)*.34; c=mix(c*12.92,1.055*pow(max(c,vec3(1e-5)),vec3(1./2.4))-.055,step(.0031308,c)); c+=(fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))-.5)/255.; gl_FragColor=vec4(c,1.); }`,{tC:n(),tB:n(),tR:n(),uB:{value:.11},uE:{value:1},uT:{value:0},uP:{value:new Ue}}),this.black=new Tn(new Uint8Array([0,0,0,255]),1,1),this.black.needsUpdate=!0}size(e,t,n){this.free();let s=this.H;this.w=e,this.h=t;let r=()=>{let o=new ci(e,t,Wn);return o.minFilter=o.magFilter=Rt,o};this.A=new qt(e,t,{...s,samples:n,depthTexture:r()}),this.B=new qt(e,t,{...s,depthBuffer:!1}),this.L=[];let a=e,l=t;for(let o=0;o<5;o++)a=Math.max(2,a>>1),l=Math.max(2,l>>1),this.L.push(new qt(a,l,{...s,depthBuffer:!1}));this.rr=new qt(e>>2,t>>2,{...s,depthBuffer:!1})}free(){for(let e of[this.A,this.B,this.rr,...this.L||[]])e&&(e.depthTexture&&e.depthTexture.dispose(),e.dispose());this.A=null}pass(e,t){this.q.material=e,this.R.setRenderTarget(t),this.R.render(this.sc,this.cam)}copy(){let e=this.blit.uniforms;e.tC.value=this.A.texture,this.R.autoClear=!1,this.pass(this.blit,this.B)}finish(e,t,n){let s=this.R,r=s.autoClear;s.autoClear=!1;let a=this.down.uniforms,l=this.L,o=this.B,c=this.w,u=this.h;for(let p=0;p<5;p++)a.tC.value=o.texture,a.uP.value.set(1/c,1/u),a.uK.value=p?0:1.05,this.pass(this.down,l[p]),o=l[p],c=o.width,u=o.height;let h=this.up.uniforms;for(let p=4;p>0;p--)h.tC.value=l[p].texture,h.uP.value.set(1/l[p].width,1/l[p].height),this.pass(this.up,l[p-1]);let f=this.fin.uniforms;if(t>.01){let p=this.ray.uniforms;p.tC.value=this.B.texture,p.tD.value=this.A.depthTexture,p.uS.value.copy(e),p.uI.value=t,this.pass(this.ray,this.rr),f.tR.value=this.rr.texture}else f.tR.value=this.black;f.tC.value=this.B.texture,f.tB.value=l[0].texture,f.uE.value=n,f.uP.value.set(1/this.w,1/this.h),this.pass(this.fin,null),s.autoClear=r}};var Yc=class{async load(e,t=""){let n=this.m=await(await fetch(e+"terra.json"+t)).json(),s=(await fetch(e+"terra.bin"+t)).body.pipeThrough(new DecompressionStream("gzip")),r=new Int16Array(await new Response(s).arrayBuffer()),a=n.nx*n.ny,{nx:l,ny:o}=n,c=[];for(let p=0;p<7;p++){let x=new Float32Array(a),v=[.001,1/500,1/3e4,1/3e4,1/2e4,1/2e4,1/2e4][p];for(let g=0;g<o;g++){let m=0;for(let _=0;_<l;_++)m=m+r[p*a+g*l+_]<<16>>16,x[g*l+_]=m*v}c.push(x)}[this.h,this.d,this.g,this.o,this.fx,this.fy,this.rio]=c;{let p=new Uint8Array(a*4);for(let v=0;v<a;v++)p[v*4]=127.5+c[4][v]*127,p[v*4+1]=127.5+c[5][v]*127,p[v*4+2]=c[6][v]*255,p[v*4+3]=255;let x=this.mask=new Tn(p,l,o);x.minFilter=x.magFilter=wt,x.needsUpdate=!0}let u=new Uint16Array(a*4),h=Ti.toHalfFloat;for(let p=0;p<a;p++)u[p*4]=h(this.h[p]),u[p*4+1]=h(this.d[p]),u[p*4+2]=h(this.g[p]),u[p*4+3]=h(this.o[p]);let f=this.tex=new Tn(u,l,o,Ln,Vt);f.minFilter=f.magFilter=wt,f.needsUpdate=!0,this.shade=new Uint8Array(a).fill(255),this.map=new nt(n.x0,n.z0,1/(l*n.px),1/(o*n.px)),this.half=new Ue(.5/l,.5/o)}s(e,t,n){let s=this.m,r=(t-s.x0)/s.px,a=(n-s.z0)/s.px;r=Math.max(0,Math.min(s.nx-1.001,r)),a=Math.max(0,Math.min(s.ny-1.001,a));let l=Math.floor(r),o=Math.floor(a),c=r-l,u=a-o,h=o*s.nx+l;return(e[h]*(1-c)+e[h+1]*c)*(1-u)+(e[h+s.nx]*(1-c)+e[h+s.nx+1]*c)*u}y(e,t){return this.s(this.h,e,t)}blob(e,t,n,s){let r=this.m,a=Math.ceil(n/r.px),l=Math.round((e-r.x0)/r.px),o=Math.round((t-r.z0)/r.px);for(let c=-a;c<=a;c++)for(let u=-a;u<=a;u++){let h=Math.hypot(u,c)*r.px/n;if(h>=1||l+u<0||o+c<0||l+u>=r.nx||o+c>=r.ny)continue;let f=(o+c)*r.nx+l+u,p=1-s*(1-h*h)*(1-h*h);this.shade[f]=Math.round(this.shade[f]*p)}}shadeTex(){let e=new Tn(this.shade,this.m.nx,this.m.ny,Zs,yn);return e.minFilter=e.magFilter=wt,e.unpackAlignment=1,e.needsUpdate=!0,e}},tr="uniform sampler2D tMk; uniform sampler2D tH; uniform vec4 uMap; uniform vec2 uHalf; vec4 ter(vec2 p){ return texture2D(tH,clamp((p-uMap.xy)*uMap.zw+uHalf,0.,1.)); } vec4 msk(vec2 p){ vec4 m=texture2D(tMk,clamp((p-uMap.xy)*uMap.zw+uHalf,0.,1.)); m.xy=m.xy*2.-1.; return m; }",Rm=[[.86,.51,23,.115],[.98,-.2,13.5,.07],[.55,.83,7.6,.04],[-.25,.97,4.7,.022]],C_=`void waves(vec2 p,float t,float a,out vec3 o,out vec2 g){ o=vec3(0.); g=vec2(0.); vec4 W; ${Rm.map(i=>`W=vec4(${i.map(e=>e.toFixed(4)).join(",")}); { float k=6.28318/W.z,c=sqrt(9.8*k),f=k*dot(W.xy,p)-c*t; o.y+=W.w*sin(f); o.xz+=W.xy*W.w*.75*cos(f); g+=W.xy*k*W.w*cos(f); }`).join(`
`)} o*=a; g*=a; }`,Cm=(i,e,t,n)=>{let s=0;for(let[r,a,l,o]of Rm){let c=6.28318/l,u=Math.sqrt(9.8*c);s+=o*Math.sin(c*(r*i+a*e)-u*t)}return s*n},qc="float h1(vec2 p){ vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z);} float n2(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);} float fb(vec2 p){ return n2(p)*.5+n2(p*2.1+7.)*.28+n2(p*4.3+3.)*.15+.035; }",P_=`uniform sampler2D tNo; float fbt(vec2 p){ return texture2D(tNo,p*.03125).r; }
`,Xc=(i,e)=>{let t=Math.imul(i|0,374761393)^Math.imul(e|0,668265263);return t=Math.imul(t^t>>>13,1274126177),((t^t>>>16)>>>0)/4294967296},er=(i,e,t)=>{let n=Math.floor(i),s=Math.floor(e),r=i-n,a=e-s,l=r*r*(3-2*r),o=a*a*(3-2*a),c=x=>t?(x%t+t)%t:x,u=c(n),h=c(n+1),f=c(s),p=c(s+1);return(Xc(u,f)*(1-l)+Xc(h,f)*l)*(1-o)+(Xc(u,p)*(1-l)+Xc(h,p)*l)*o};function Pm(){let e=new Uint8Array(262144);for(let n=0;n<512;n++)for(let s=0;s<512;s++){let r=s/16,a=n/16;e[n*512+s]=255*(er(r,a,32)*.5+er(r*2+200,a*2+200,64)*.28+er(r*4+900,a*4+900,128)*.15+.035)}let t=new Tn(e,512,512,Zs);return t.wrapS=t.wrapT=Hn,t.magFilter=wt,t.minFilter=Vn,t.generateMipmaps=!0,t.unpackAlignment=1,t.needsUpdate=!0,t}var Kc=`float sPh(vec2 p,float t){ return t/6.4+n2(p*.021)*1.5+n2(p*.085+5.)*.24; }
float lvlp(float ph,vec2 p,float t,float sea){ float u=fract(ph); float g=smoothstep(0.,.20,u)*(1.-smoothstep(.20,.94,u)); g*=.80+.55*(n2(p*.34+floor(ph)*7.3)-.5)+.30*(n2(p*1.15-floor(ph)*3.1)-.5)+.20; return mix(.008*sin(t*1.3+p.x*.8+p.y*.5),g*.27-.035,sea); }
float lvl(vec2 p,float t,float sea){ return lvlp(sPh(p,t),p,t,sea); }
float wav(vec2 p,float t,float s,float sea){ float A=.40*smoothstep(-.4,4.2,s)*(1.-smoothstep(8.,26.,s))*sea*(.55+.9*n2(p*.05+t*.02)); float u=fract(sPh(p,t)+s/11.),b=u*11.,f=(1.-u)*11.; return A*(exp(-b*b/6.5)+exp(-f*f/2.6)); }
float nivel(vec2 p,float t,vec4 t4,float sea){ float s=-t4.g; return wav(p,t,s,sea)+lvl(p,t,sea)*(1.-smoothstep(1.,9.,s)); }`,I_=`#define NR 12
uniform vec4 uRip[NR]; uniform int uNR; vec3 rip(vec2 p,float t){ vec3 o=vec3(0.); for(int i=0;i<NR;i++){ if(i>=uNR) break; vec4 r=uRip[i]; vec2 d=p-r.xy; float l=length(d),a=t-r.z; if(a<0.||a>3.2||l>4.5) continue; float x=l-a*1.05-.06; float e=exp(-x*x*9.)*exp(-a*1.25)*r.w*smoothstep(0.,.12,l); o.xy+=d/max(l,.01)*cos(x*15.)*e; o.z+=max(0.,sin(x*15.+1.))*e; } return o; }`,lo=i=>i-Math.floor(i),Qc=(i,e)=>{let t=lo(i*.1031),n=lo(e*.1031),s=t,r=t*(n+33.33)+n*(s+33.33)+s*(t+33.33);return t+=r,n+=r,s+=r,lo((t+n)*s)},ao=(i,e)=>{let t=Math.floor(i),n=Math.floor(e),s=i-t,r=e-n;return s=s*s*(3-2*s),r=r*r*(3-2*r),(Qc(t,n)*(1-s)+Qc(t+1,n)*s)*(1-r)+(Qc(t,n+1)*(1-s)+Qc(t+1,n+1)*s)*r},oo=(i,e,t)=>(t=Math.min(1,Math.max(0,(t-i)/(e-i))),t*t*(3-2*t));function Im(i,e,t,n){let s=-i.s(i.d,e,t),r=1-i.s(i.rio,e,t),a=n/6.4+ao(e*.021,t*.021)*1.5+ao(e*.085+5,t*.085+5)*.24,l=0;if(s<26&&r>.01){let o=.4*oo(-.4,4.2,s)*(1-oo(8,26,s))*r*(.55+.9*ao(e*.05+n*.02,t*.05+n*.02)),c=lo(a+s/11),u=c*11,h=(1-c)*11;l=o*(Math.exp(-u*u/6.5)+Math.exp(-h*h/2.6))}if(s<9){let o=lo(a),c=Math.floor(a),u=oo(0,.2,o)*(1-oo(.2,.94,o))*(1+.55*(ao(e*.34+c*7.3,t*.34+c*7.3)-.5)+.3*(ao(e*1.15-c*3.1,t*1.15-c*3.1)-.5));l+=(u*.27-.035)*r*(1-oo(1,9,s))}return l}var Ni=16;function co(i,e){let t=[],n=[],s=Ni/i;for(let a=0;a<=i;a++)for(let l=0;l<=i;l++)t.push(l*s,0,a*s);for(let a=0;a<i;a++)for(let l=0;l<i;l++){let o=a*(i+1)+l,c=o+1,u=o+i+1,h=u+1;n.push(o,u,c,c,u,h)}if(e){let a=[];for(let o=0;o<=i;o++)a.push(o);for(let o=1;o<=i;o++)a.push(o*(i+1)+i);for(let o=i-1;o>=0;o--)a.push(i*(i+1)+o);for(let o=i-1;o>=0;o--)a.push(o*(i+1));let l=t.length/3;for(let o of a)t.push(t[o*3],-1,t[o*3+2]);for(let o=0;o<a.length-1;o++)n.push(a[o],a[o+1],l+o,a[o+1],l+o+1,l+o)}let r=new St;return r.setAttribute("position",new xt(t,3)),r.setAttribute("normal",new xt(t.map((a,l)=>l%3===1?1:0),3)),r.setAttribute("uv",new xt(new Float32Array(t.length/3*2),2)),r.setIndex(n),r}function Dm(i,e){let t=new an({roughness:1,metalness:0,envMapIntensity:.55});return t.defines={USE_UV:""},t.onBeforeCompile=n=>{Object.assign(n.uniforms,i,{tG:{value:e.grama},tGn:{value:e.grama_n},tM:{value:e.mata},tMn:{value:e.mata_n},tA:{value:e.areia},tAn:{value:e.areia_n},tF:{value:e.agua_f}}),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
${tr}
${qc}
${Kc}
uniform float uT; varying vec2 vP; varying float vH; varying float vPh;`).replace("#include <beginnormal_vertex>","vec2 wp=position.xz+instanceMatrix[3].xz; float e=.5; float hh=ter(wp).r; vec3 objectNormal=normalize(vec3(ter(wp-vec2(e,0.)).r-ter(wp+vec2(e,0.)).r,2.*e,ter(wp-vec2(0.,e)).r-ter(wp+vec2(0.,e)).r)); vP=wp; vH=hh; vPh=sPh(wp,uT);").replace("#include <begin_vertex>","vec3 transformed=vec3(position.x,hh+min(position.y,0.)*.6,position.z);"),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
${tr}
${qc}
${Kc}
${P_}uniform float uRefr; varying vec2 vP; varying float vH; varying float vPh; uniform sampler2D tG,tGn,tM,tMn,tA,tAn,tF,tS; uniform float uT; vec3 gN; float gR;`).replace("#include <map_fragment>",`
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
cl*=mix(.42,1.,sS); diffuseColor.rgb=cl; gN=nl*2.-1.;`).replace("#include <roughnessmap_fragment>","float roughnessFactor=gR;").replace("#include <normal_fragment_maps>","{ vec3 wn=normalize((vec4(normal,0.)*viewMatrix).xyz); vec3 tn=normalize(vec3(1.,0.,0.)-wn*wn.x),bt=normalize(cross(wn,tn)); normal=normalize((viewMatrix*vec4(normalize(tn*gN.x*.9-bt*gN.y*.9+wn*gN.z),0.)).xyz); }")},t}var Lm=`uniform sampler2D tNu; float cob(vec2 p,float t){ float a=texture2D(tNu,p*.135+t*vec2(.0016,.0009)).r,b=texture2D(tNu,p*.52+t*vec2(.0021,.0015)).g,c=texture2D(tNu,p*1.7+t*vec2(.003,.002)).g; return smoothstep(.565,.775,a*.80+b*.145+c*.075); }
float cob2(vec2 p,float t){ float a=texture2D(tNu,p*.135+t*vec2(.0016,.0009)).r,b=texture2D(tNu,p*.52+t*vec2(.0021,.0015)).g; return smoothstep(.565,.775,a*.81+b*.19); }
vec4 nuvL(vec3 d,float t){ vec2 p=d.xz/(max(d.y,0.)+.22); float a=textureLod(tNu,p*.135+t*vec2(.0016,.0009),3.).r,b=textureLod(tNu,p*.40+t*vec2(.0021,.0015),3.).g,c=smoothstep(.50,.78,a*.80+b*.20); return vec4(mix(vec3(1.35,1.30,1.22),vec3(.66,.74,.86),c*.9),c*smoothstep(.0,.30,d.y)*.80); }   /* nuvem borrada, para o reflexo */
vec4 nuv(vec3 d,float t,vec3 sn){ if(d.y<.015) return vec4(0.); vec2 p=d.xz/(d.y+.13); float c=cob(p,t); if(c<.004) return vec4(0.); vec2 sd=normalize(sn.xz)*.11; float l=cob2(p+sd,t)*.6+cob2(p+sd*2.4,t)*.4; float g=max(dot(d,sn),0.); vec3 k=mix(vec3(1.45,1.36,1.24),vec3(.46,.55,.70),clamp(l*.92+c*.18-.08,0.,1.)); k+=vec3(1.,.82,.55)*pow(g,14.)*(1.-c)*1.2; return vec4(k,c*smoothstep(.015,.12,d.y)*.96); }`;function Bm(i,e){return new Zt({uniforms:{...i,tK:{value:e.ceu},tNu:{value:e.nuvem}},side:fn,depthWrite:!1,depthTest:!0,vertexShader:"varying vec3 vD; void main(){ vD=position; vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*position,1.); gl_Position=p.xyww; }",fragmentShader:`uniform sampler2D tK; uniform float uSky,uT,uRefr; uniform vec3 uSun; varying vec3 vD; ${Lm}
void main(){ vec3 d=normalize(vD); vec3 c=textureLod(tK,vec2(atan(d.z,d.x)*.1591549+.5,.5+asin(clamp(d.y,-1.,1.))*.3183099),0.).rgb*uSky; vec4 n=nuv(d,uT,uSun); c=mix(c,n.rgb,n.a); float s=max(dot(d,uSun),0.); c+=vec3(1.,.80,.52)*(pow(s,900.)*22.+pow(s,60.)*.35)*(1.-n.a*.85); if(uRefr>.5) c*=1.+(fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))-.5)*.032; gl_FragColor=vec4(c,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`})}function Mf(i,e,t){let n=t?{transparent:!1,depthWrite:!1}:{transparent:!0,depthWrite:!1,blending:Dl,blendSrc:Ha,blendDst:kr,blendSrcAlpha:Ha,blendDstAlpha:kr};return new Zt({defines:t?{REFR:""}:{},uniforms:{...i,tN:{value:e.agua_n},tF:{value:e.agua_f},tK:{value:e.ceu},tNu:{value:e.nuvem},tR:{value:null},uRefl:{value:0},uPV:{value:new We},tC:{value:null},tD:{value:null},uRes:{value:new Ue(1,1)},uNF:{value:new Ue(.12,2500)}},side:Ot,...n,vertexShader:`${tr}
${qc}
${Kc}
${C_}
uniform float uT; uniform mat4 uPV; varying vec3 vW; varying vec2 vG; varying vec4 vC; varying float vA; varying float vZ; varying float vPh;
void main(){ vec4 w=modelMatrix*instanceMatrix*vec4(position,1.); vec2 p=w.xz; vec4 t4=ter(p); float sea=1.-msk(p).z,dep=max(0.,-t4.r),ds=distance(cameraPosition.xz,p),nr=1.-smoothstep(60.,100.,ds); float a=smoothstep(.25,3.2,dep)*mix(.06,1.,t4.a)*nr; vec3 o; vec2 g; waves(p,uT,a,o,g);
 float n0=0.; if(nr>.0){ n0=nivel(p,uT,t4,sea); float e=.45; vec2 px=p+vec2(e,0.),pz=p+vec2(0.,e); g+=vec2(nivel(px,uT,ter(px),sea)-n0,nivel(pz,uT,ter(pz),sea)-n0)/e*nr; }
 vPh=sPh(p,uT); w.xyz+=o; w.y+=n0*nr; vW=w.xyz; vG=g; vA=a; vec4 mv=viewMatrix*w; vZ=mv.z; gl_Position=projectionMatrix*mv; vC=uPV*vec4(w.x,0.,w.z,1.); }`,fragmentShader:`precision highp float; ${tr}
${qc}
${Kc}
${I_}
${Lm}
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
}`})}function Sf(i,e,t={}){if(i.onBeforeCompile=n=>{Object.assign(n.uniforms,e,{tFv:{value:e.tFv.value}}),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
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
{ float vd=length(vViewPosition),fa=smoothstep(.45,1.3,vd); ${t.arv===1&&!t.leaf?"fa=min(fa,vFa);":"if(vViewPosition.z<uCamD-.15) fa=min(fa,.10+.90*smoothstep(.40,1.05,length(vViewPosition.xy+vec2(0.,-.1))));"} if(fa<.99){ vec2 k=floor(gl_FragCoord.xy); if(fract(52.9829189*fract(dot(k,vec2(.06711056,.00583715))))>fa) discard; } }`),t.leaf&&(n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
uniform vec3 uSunV,uSunC; uniform float uLeafGain;`).replace("#include <map_fragment>",`#include <map_fragment>
{ vec2 ts=vec2(textureSize(map,0)); vec2 dx=dFdx(vMapUv*ts),dy=dFdy(vMapUv*ts); float lod=max(0.,.5*log2(max(dot(dx,dx),dot(dy,dy)))); diffuseColor.a*=1.+lod*.28; }`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
{ vec3 vv=normalize(vViewPosition); float bk=pow(max(dot(-vv,uSunV),0.),3.);  totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.10,1.18,.30)*uSunC*(.030+bk*.30)*vColor.r*(.35+.65*vColor.r); totalEmissiveRadiance+=vec3(.022,.026,.031)*vColor.r; }`))},t.leaf){let n=i.onBeforeCompile;i.onBeforeCompile=s=>{n(s),s.fragmentShader=s.fragmentShader.replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
 normal=normalize(vNormal);`)}}if(t.arv&&!t.leaf){let n=i.onBeforeCompile;i.onBeforeCompile=s=>{n(s),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
varying float vFd;`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
#ifdef USE_NORMALMAP
normal=normalize(mix(normal,nonPerturbedNormal,vFd));
#endif`)}}return i.customProgramCacheKey=()=>["f",t.leaf,t.bend,t.sway,t.arv].join("_"),i}var pi=3,Af=10;function _f(i,e){let t=12345,n=()=>(t=t*16807%2147483647)/2147483647,s=[],r=[],a=[],l=[];for(let u=0;u<Af;u++){let h=n()*6.283,f=Math.sqrt(n())*.17,p=Math.cos(h)*f,x=Math.sin(h)*f,v=n()*6.283,g=.55+n()*.5,m=.005+n()*.0045,_=.12+n()*.3,b=Math.cos(v),M=Math.sin(v),E=s.length/3;if(u>=i)continue;let w=[p,x];for(let d=0;d<e;d++){let y=d/2,I=g*y,P=_*y*y,L=m*(1-y*.55);for(let z of[-1,1])s.push(p+b*P,I,x+M*P),r.push(-M*L*z,b*L*z),a.push(y,u/Af)}s.push(p+b*_,g*.97,x+M*_),r.push(0,0),a.push(1,u/Af),e===2?l.push(E,E+1,E+2,E+1,E+3,E+2,E+2,E+3,E+4):l.push(E,E+1,E+2)}let o=new Xs,c=[];for(let u=0;u<s.length;u+=3)c.push(s[u]*.8,1,s[u+2]*.8);return o.setAttribute("position",new xt(s,3)),o.setAttribute("normal",new xt(c,3)),o.setAttribute("kt",new xt(a,2)),o.setAttribute("lado",new xt(r,2)),o.setIndex(l),o}var Jc=class{constructor(e,t,n,s,r){Object.assign(this,{ter:t,q:s}),this.cel=new Map,this.m=new zn;let a=this.u={uC:{value:new Ue},uR:{value:new nt(s.gR,s.gN,s.gM,0)},tF:{value:n.agua_f}},l=this.mat=new Gn({side:Ot});l.onBeforeCompile=o=>{Object.assign(o.uniforms,e,a),o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 ip; attribute vec4 ia,ib; attribute vec2 kt,lado; uniform vec2 uC; uniform vec4 uR; uniform float uT,uWind; uniform sampler2D tF; varying vec3 vGc;`).replace("#include <beginnormal_vertex>","float ca=cos(ib.x*6.2832),sa=sin(ib.x*6.2832); vec2 gn=ia.zw*2.-1.; vec3 objectNormal=normalize(vec3(gn.x,.75,gn.y)*1.5+vec3(normal.x*ca-normal.z*sa,0.,normal.x*sa+normal.z*ca)*.8);").replace("#include <begin_vertex>",`vec2 gp=ip.xz; float dst=distance(gp,uC),dc=distance(ip,cameraPosition),sw=ia.y,f1=smoothstep(uR.y-4.,uR.y-.4,dc),f2=smoothstep(uR.z-5.,uR.z-.5,dc); float sc=ia.x*.7*(1.-smoothstep(uR.x*.66,uR.x*.98,dst));
 sc*=(kt.y>.55?1.-f1:1.)*(kt.y>.25?1.-f2:1.)*(ib.z>.58?1.-f2:1.); float lw=(1.+f1*.7+f2*1.3)*mix(.75,1.35,sw)*step(.03,sc); vec3 transformed=vec3((position.xz*mix(.75,1.35,sw)*step(.03,sc)+lado*lw),position.y*sc*1.15).xzy; transformed.xz=mat2(ca,sa,-sa,ca)*transformed.xz;
 float wv=smoothstep(.36,.66,textureLod(tF,gp*.012-uT*vec2(.040,.024),2.).b),wv1=textureLod(tF,gp*.05-uT*vec2(.10,.06),1.).b-.5,wv2=sin(uT*4.3+gp.x*1.7+gp.y*1.1+sw*6.)*(.05+.10*wv); transformed.xz+=vec2(.86,.51)*kt.x*kt.x*sc*(wv*.75+wv1*.8+wv2+.08)*uWind; transformed.y*=1.-kt.x*wv*.16*uWind; vec2 aw=gp-uC; float pu=smoothstep(.75,.1,length(aw)); transformed.xz+=normalize(aw+.001)*pu*kt.x*.28; transformed.y*=1.-pu*.45; transformed+=ip;
 vGc=mix(vec3(.026,.038,.010),mix(vec3(.105,.165,.028),vec3(.235,.215,.070),smoothstep(.42,.95,ib.y*.55+kt.y*.55)),kt.x*.92+.08)*(.72+.55*sw); if(kt.y>.88) vGc=mix(vGc,vec3(.36,.29,.13),smoothstep(.55,.9,kt.x)*step(.62,sw));`),o.fragmentShader=o.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vGc; uniform vec3 uSunV,uSunC;`).replace("#include <color_fragment>","diffuseColor.rgb=vGc;").replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
 normal=normalize(vNormal);`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
{ float bk=pow(max(dot(-normalize(vViewPosition),uSunV),0.),4.); totalEmissiveRadiance+=vGc*vec3(1.,1.1,.4)*uSunC*bk*.25; totalEmissiveRadiance+=vec3(.024,.028,.032); }`)},l.customProgramCacheKey=()=>"capim",r(l,{v:1}),this.L=[[_f(10,2),7e3],[_f(6,1),9e3],[_f(3,1),16e3]].map(([o,c])=>{let u=[new Float32Array(c*3),new Uint8Array(c*4),new Uint8Array(c*4)],h=u.map((p,x)=>{let v=new Rn(p,x?4:3,x>0);return v.setUsage(Xr),o.setAttribute(["ip","ia","ib"][x],v),v});o.instanceCount=0;let f=new zt(o,l);return f.frustumCulled=!1,f.receiveShadow=!0,f.userData.capim=1,f.renderOrder=-1,this.m.add(f),{n:c,A:u,at:h,M:f,g:o,c:0}}),this.sp=new rn(new F,2.7)}faz(e,t){let n=this.ter,s=Math.round(this.q.gd*pi*pi),r=[],a=[],l=[],o=(p,x,v)=>(v=Math.min(1,Math.max(0,(v-p)/(x-p))),v*v*(3-2*v)),c=(Math.imul(e+991,73856093)^Math.imul(t+577,19349663))&2147483646;c=c%2147483646+1;let u=()=>(c=c*16807%2147483647)/2147483647;u(),u();let h=0;for(let p=0;p<s;p++){let x=(e+u())*pi,v=(t+u())*pi,g=u(),m=u(),_=n.y(x,v),b=Math.max(n.s(n.g,x,v),n.s(n.rio,x,v)*o(.16,.55,_));if(b<.3||_<.02)continue;let M=er(x*.55,v*.55),E=x*.09+3,w=v*.09+3,d=er(E,w)*.5+er(E*2.1+7,w*2.1+7)*.28+er(E*4.3+3,w*4.3+3)*.15+.035,y=o(.55,.85,b+(M-.5)*.4)*o(.22,.46,d+m*.28)*(.16+.36*(M*.6+m*.4))*(1-.38*(1-n.s(n.shade,x,v)/255));if(y<.035)continue;let I=n.y(x-.5,v)-n.y(x+.5,v),P=n.y(x,v-.5)-n.y(x,v+.5),L=.75/Math.hypot(I,1,P);r.push(x,_-.02,v),h+=_,a.push(Math.min(255,y/.7*255),m*255,(I*L*.5+.5)*255,(P*L*.5+.5)*255),l.push(g*255,M*255,0,0)}let f=r.length/3;for(let p=0;p<f;p++)l[p*4+2]=p/f*255;return f?{c:f,l:Math.ceil(f*.6),P:new Float32Array(r),A:new Uint8Array(a),B:new Uint8Array(l),y:h/f}:0}monta(e,t,n,s){this.u.uC.value.set(n,s);let{gR:r,gN:a,gM:l}=this.q,o=r+pi,c=Math.floor((n-o)/pi),u=Math.floor((n+o)/pi),h=Math.floor((s-o)/pi),f=Math.floor((s+o)/pi),p=this.L,x=t.position.x,v=t.position.y,g=t.position.z;for(let _ of p)_.c=0;let m=[];for(let _=h;_<=f;_++)for(let b=c;b<=u;b++){let M=(b+.5)*pi,E=(_+.5)*pi;if(Math.hypot(M-n,E-s)>r+1.5)continue;let w=b*1e3+_,d=this.cel.get(w);d===void 0&&this.cel.set(w,d=this.faz(b,_)),d&&(this.sp.center.set(M,d.y+.2,E),e.intersectsSphere(this.sp)&&m.push([Math.max(0,Math.hypot(M-x,d.y-v,E-g)-2.2),d]))}m.sort((_,b)=>_[0]-b[0]);for(let[_,b]of m){let M=p[_<a?0:_<l?1:2],E=Math.min(_<l?b.c:b.l,M.n-M.c);if(E<=0)continue;let w=M.c;M.A[0].set(E===b.c?b.P:b.P.subarray(0,E*3),w*3),M.A[1].set(E===b.c?b.A:b.A.subarray(0,E*4),w*4),M.A[2].set(E===b.c?b.B:b.B.subarray(0,E*4),w*4),M.c+=E}for(let _ of p)_.g.instanceCount=_.c,_.M.visible=_.c>0,_.c&&_.at.forEach((b,M)=>{b.clearUpdateRanges(),b.addUpdateRange(0,_.c*(M?4:3)),b.needsUpdate=!0})}fim(){for(let e of this.L)e.g.dispose();this.mat.dispose()}};var ho=(i,e)=>new xt(i,e),$r=77,et=()=>($r=$r*16807%2147483647)/2147483647,ei=Math.PI*2,nr=class{constructor(){this.p=[],this.n=[],this.c=[],this.i=[]}v(e,t,n,s,r,a,l){let o=Math.hypot(s,r,a)||1;return this.p.push(e,t,n),this.n.push(s/o,r/o,a/o),this.c.push(l[0],l[1],l[2],1),this.p.length/3-1}blade(e,t,n,s,r,a,l,o,c=4){let u=Math.cos(r),h=Math.sin(r),f=null;for(let p=0;p<=c;p++){let x=p/c,v=a*x*x,g=n*(x-.18*a/n*x*x*x),m=s*(1-Math.pow(x,2.2))+8e-4,_=l.map((d,y)=>d+(o[y]-d)*x),b=e+u*v,M=t+h*v,E=this.v(b-h*m,g,M+u*m,u*.5-h*.6,.7,h*.5+u*.6,_),w=this.v(b+h*m,g,M-u*m,u*.5+h*.6,.7,h*.5-u*.6,_);f&&this.i.push(f[0],E,f[1],f[1],E,w),f=[E,w]}}tube(e,t,n,s){let r=null;for(let a=0;a<e.length;a++){let l=this.p.length/3;for(let o=0;o<n;o++){let c=o/n*ei;this.v(e[a][0]+Math.cos(c)*t[a],e[a][1],e[a][2]+Math.sin(c)*t[a],Math.cos(c),.15,Math.sin(c),s[a])}if(r!==null)for(let o=0;o<n;o++){let c=r+o,u=r+(o+1)%n;this.i.push(c,c+n,u,u,c+n,u+n)}r=l}}geo(){let e=new St;return e.setAttribute("position",ho(this.p,3)),e.setAttribute("normal",ho(this.n,3)),e.setAttribute("color",ho(this.c,4)),e.setIndex(this.i),e}};function wf(i){$r=i;let e=new nr;for(let t=0;t<44;t++){let n=et()*ei,s=Math.sqrt(et())*.42,r=.55+et()*1.15;e.blade(Math.cos(n)*s,Math.sin(n)*s,r,.008+et()*.007,n+et()*2.2-.6,.12+et()*et()*.95,[.045,.06,.018],[.24,.29,.085].map(a=>a*(.8+et()*.5)),4)}for(let t=0;t<5;t++){let n=et()*ei,s=et()*.2,r=Math.cos(n)*s,a=Math.sin(n)*s,l=1.35+et()*.5,o=(et()-.5)*.16,c=[.12,.15,.05],u=[.12,.055,.022],h=f=>[r+o*f*f,l*f,a+o*.6*f*f];e.tube([h(0),h(.5),h(.8),h(.81),h(.93),h(.94),h(1)],[.005,.0045,.004,.0115,.0115,.003,.001],6,[c,c,c,u,u,c,[.3,.25,.12]])}return e.geo()}function Ef(i){$r=i;let e=new nr;for(let t=0;t<30;t++){let n=et()*ei,s=Math.sqrt(et())*.16,r=.45+et()*.55;e.blade(Math.cos(n)*s,Math.sin(n)*s,r,.0045+et()*.003,n+et()-.5,.1+et()*.34,[.04,.055,.014],(et()<.35?[.42,.33,.14]:[.19,.235,.06]).map(a=>a*(.8+et()*.5)),3)}for(let t=0;t<7;t++){let n=et()*ei,s=et()*.1,r=Math.cos(n)*s,a=Math.sin(n)*s,l=.85+et()*.35,o=.1+et()*.16,c=[.3,.27,.11],u=h=>[r+Math.cos(n)*o*h*h,l*h,a+Math.sin(n)*o*h*h];e.tube([u(0),u(.72),u(.74),u(.86),u(1)],[.0022,.0018,.006,.007,8e-4],4,[c,c,[.42,.32,.15],[.46,.36,.18],[.4,.3,.15]])}return e.geo()}function $c(i,e,t,n=7){$r=i;let s=new nr;for(let r=0;r<9;r++){let a=et()*ei,l=et()*.13;s.blade(Math.cos(a)*l,Math.sin(a)*l,.1+et()*.1,.008,a,.08,[.04,.07,.02],[.11,.18,.04],2)}for(let r=0;r<n;r++){let a=et()*ei,l=Math.sqrt(et())*.16,o=Math.cos(a)*l,c=Math.sin(a)*l,u=.2+et()*.22,h=Math.cos(a)*.05,f=Math.sin(a)*.05,p=[.08,.13,.035];s.tube([[o,0,c],[o+h*.3,u*.55,c+f*.3],[o+h,u,c+f]],[.0022,.0019,.0017],4,[p,p,p]);let x=o+h,v=c+f,g=9,m=.022+et()*.01,_=h*5,b=f*5,M=.15+et()*.5,E=s.v(x,u+.006,v,_,1,b,t);for(let d=0;d<g;d++){let y=d/g*ei,I=ei/g*.46,P=.8+et()*.3,L=e.map(k=>k*(.78+et()*.35)),z=(k,K)=>u-K*(_*Math.cos(k)+b*Math.sin(k))*.7+K*M,B=(k,K,oe)=>s.v(x+Math.cos(k)*K,z(k,K),v+Math.sin(k)*K,_+Math.cos(k)*-.25,1,b+Math.sin(k)*-.25,L.map(de=>de*oe)),O=B(y-I*.5,m*.22,.6),G=B(y+I*.5,m*.22,.6),W=B(y-I,m*.72*P,1),V=B(y+I,m*.72*P,1),j=B(y,m*P,1.05);s.i.push(O,W,G,G,W,V,W,j,V)}let w=s.p.length/3;for(let d=0;d<6;d++){let y=d/6*ei;s.v(x+Math.cos(y)*m*.27,u+.003,v+Math.sin(y)*m*.27,Math.cos(y),.8,Math.sin(y),t.map(I=>I*.7))}for(let d=0;d<6;d++)s.i.push(E,w+(d+1)%6,w+d)}return s.geo()}function Nm(i){$r=i;let e=new Ca(1,2),t=e.attributes.position,n=new Map;for(let r=0;r<t.count;r++){let a=[t.getX(r),t.getY(r),t.getZ(r)].map(o=>o.toFixed(3)).join();n.has(a)||n.set(a,.92+et()*.11);let l=n.get(a);t.setXYZ(r,t.getX(r)*l,t.getY(r)*l*.55,t.getZ(r)*l*.78)}let s=e.attributes.normal;for(let r=0;r<t.count;r++){let a=t.getX(r),l=t.getY(r)/.3,o=t.getZ(r)/.61,c=Math.hypot(a,l,o);s.setXYZ(r,a/c,l/c,o/c)}return e.setAttribute("color",ho(new Array(t.count*4).fill(1),4)),e}function Fm(){let i=new nr,e=11,t=5;for(let n=0;n<=t;n++)for(let s=0;s<e;s++){let r=(s/(e-1)-.5)*2.3,a=n/t,l=1+.06*(s%2?1:-1)*a,o=[.8,.66,.55].map((c,u)=>c*(.82+.25*(s%2))*(u?1-.12*a:1));i.v(Math.sin(r)*a*l,Math.sin(a*2.6)*.34,Math.cos(r)*a*l-.4,Math.sin(r)*.5,1,Math.cos(r)*.5,o)}for(let n=0;n<t;n++)for(let s=0;s<e-1;s++){let r=n*e+s;i.i.push(r,r+e,r+1,r+1,r+e,r+e+1)}return i.geo()}function Um(){let i=new Qi(1,1,2,2);i.rotateX(-Math.PI/2);let e=i.attributes.position;for(let t=0;t<e.count;t++)e.setY(t,.02+.09*Math.abs(e.getX(t))+.05*e.getZ(t)*e.getX(t));return i.computeVertexNormals(),i.setAttribute("color",ho(new Array(e.count*4).fill(1),4)),i}function Om(i,e){let t=new nr,n=[.8,.8,.79],s=[.42,.44,.47],r=[.05,.05,.055],a=[.85,.5,.1];t.tube([[0,0,.23],[0,.004,.2],[0,.012,.13],[0,0,.03],[0,-.004,-.1],[0,0,-.2],[0,.004,-.29]].map(f=>f),[.003,.02,.032,.048,.042,.02,.004],8,[a,a,n,n,n,n,n]);{t.p.length=t.n.length=t.c.length=t.i.length=0;let f=[.25,.215,.19,.14,.04,-.1,-.2,-.3],p=[.002,.007,.024,.034,.05,.043,.02,.012],x=[a,a,n,n,n,n,n,n],v=null;for(let g=0;g<f.length;g++){let m=t.p.length/3;for(let _=0;_<8;_++){let b=_/8*ei;t.v(Math.cos(b)*p[g]*(g===7?3.4:1),Math.sin(b)*p[g]*(g===7?.3:.9)+(g<4?.008:0),f[g],Math.cos(b),Math.sin(b),0,x[g])}if(v!==null)for(let _=0;_<8;_++){let b=v+_,M=v+(_+1)%8;t.i.push(b,M,b+8,M,M+8,b+8)}v=m}}for(let f of[1,-1]){let p=[.03,.16,.32,.46,.6,.7],x=[.075,.085,.06,.015,-.05,-.115],v=[-.085,-.075,-.065,-.075,-.1,-.135],g=t.p.length/3;p.forEach((m,_)=>{let b=_>4?r:s;t.v(m*f,.02,x[_],0,1,0,b),t.v(m*f,.016,v[_],0,1,0,_>3?r:n)});for(let m=0;m<5;m++){let _=g+m*2;t.i.push(_,_+2,_+1,_+1,_+2,_+3)}}let l=t.geo(),o=new an({vertexColors:!0,roughness:.8,side:Ot,envMapIntensity:.9});l.setAttribute("fa",new Rn(new Float32Array(i*2),2)),o.onBeforeCompile=f=>{f.vertexShader=f.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 fa;`).replace("#include <begin_vertex>","vec3 transformed=position; { float x=abs(position.x),sg=sign(position.x); if(x>.028){ float a1=fa.x*.95+.12,a2=-fa.x*.55-.20+fa.y; float l1=min(x,.32),l2=max(0.,x-.32); transformed.x=sg*(cos(a1)*l1+cos(a1+a2)*l2); transformed.y=position.y+sin(a1)*l1+sin(a1+a2)*l2; } }")};let c=new kn(l,o,i);c.frustumCulled=!1,c.castShadow=!1;let u=[];for(let f=0;f<i;f++)u.push({cx:34+et()*70,cz:20+et()*110,R:10+et()*16,h:9+et()*10,w:(.24+et()*.16)*(et()<.5?1:-1),p:et()*6.28,f:et()*9});let h=new Ut;return h.rotation.order="YXZ",{m:c,up(f){u.forEach((p,x)=>{let v=p.p+f*p.w,g=p.cx+Math.cos(v)*p.R+Math.sin(f*.05+x)*14,m=p.cz+Math.sin(v)*p.R,_=p.h+Math.sin(f*.21+p.f)*2.2;h.position.set(g,_,m),h.rotation.set(-Math.cos(f*.21+p.f)*.06,Math.atan2(-Math.sin(v)*Math.sign(p.w),Math.cos(v)*Math.sign(p.w)),-Math.sign(p.w)*-.32),h.scale.setScalar(1.15),h.updateMatrix(),c.setMatrixAt(x,h.matrix);let b=Math.sin(f*.33+p.f*2),M=Wt.smoothstep(b,.1,.5),E=f*11+p.f;c.geometry.attributes.fa.setXY(x,Math.sin(E)*.62*M+.05,-Math.max(0,Math.cos(E))*.55*M)}),c.instanceMatrix.needsUpdate=!0,c.geometry.attributes.fa.needsUpdate=!0}}}function zm(i,e,t){let n=new Xs,s=new Qi(.085,.085,1,2);n.index=s.index,n.setAttribute("position",s.attributes.position),n.setAttribute("normal",s.attributes.normal),n.setAttribute("uv",s.attributes.uv);let r=new Float32Array(t*4);for(let c=0;c<t*4;c++)r[c]=et();n.setAttribute("sd",new Rn(r,4)),n.instanceCount=t;let a={uC:{value:new F}},l=new Gn({map:e,alphaTest:.4,side:Ot});l.onBeforeCompile=c=>{Object.assign(c.uniforms,i,a),c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
${tr}
attribute vec4 sd; uniform float uT; uniform vec3 uC; uniform sampler2D tS; varying vec3 vFc;`).replace("#include <begin_vertex>","float ti=uT*(.045+.035*sd.w)+sd.z*7.; float cy=floor(ti),fr=ti-cy; vec2 h=fract(sin(vec2(cy*12.98+sd.x*78.2,cy*39.3+sd.y*11.1))*43758.5); vec2 q=uC.xz+(fract((sd.xy+h)-uC.xz/34.)-.5)*34.; vec2 gp=q+vec2(.86,.5)*fr*3.6+vec2(sin(uT*1.4+sd.w*40.),cos(uT*1.1+sd.z*40.))*.45; float sh=texture2D(tS,(gp-uMap.xy)*uMap.zw+uHalf).r; float gy=ter(gp).r; float a=uT*(1.6+sd.x*2.)+sd.w*30.,b=uT*(2.3+sd.y*1.5)+sd.z*20.; mat3 rm=mat3(cos(a),0.,-sin(a),0.,1.,0.,sin(a),0.,cos(a))*mat3(1.,0.,0.,0.,cos(b),sin(b),0.,-sin(b),cos(b)); vec3 transformed=rm*position*step(sh,.93)*step(.05,gy)*(.7+sd.w*.6)+vec3(gp.x,gy+mix(6.5,.02,fr),gp.y); vFc=mix(vec3(1.5,.95,.35),vec3(1.1,1.2,.6),step(.5,sd.x));"),c.fragmentShader=c.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vFc;`).replace("#include <map_fragment>",`#include <map_fragment>
diffuseColor.rgb*=vFc;`)};let o=new zt(n,l);return o.frustumCulled=!1,o.receiveShadow=!1,o.userData.u=a,o}function Hm(i,e){let t=new St,n=new Float32Array(e*3);for(let l=0;l<e*3;l++)n[l]=et();t.setAttribute("position",new Mt(n,3));let s={...i,uC:{value:new F},uH:{value:700},tD:{value:null},uDR:{value:new Ue}},r=new Zt({uniforms:s,transparent:!0,depthWrite:!1,blending:qs,vertexShader:`${tr}
uniform sampler2D tS; uniform float uT,uH; uniform vec3 uC; varying float vA; void main(){ vec3 p=position; vec3 w=uC+(fract(p+vec3(uT*.012,uT*.004*(p.x-.5),uT*.009)-uC/vec3(16.,5.,16.))-.5)*vec3(16.,5.,16.); w.x+=sin(uT*.7+p.y*40.)*.2; w.y+=sin(uT*.5+p.z*50.)*.15; float d=distance(w,cameraPosition); vA=smoothstep(8.,3.,d)*smoothstep(.5,1.6,d)*(.35+.65*sin(uT*1.3+p.x*90.)); vA*=mix(.25,1.,1.-texture2D(tS,(w.xz-uMap.xy)*uMap.zw+uHalf).r*.9); gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); gl_PointSize=clamp(uH*.011/d,1.,5.); }`,fragmentShader:`uniform highp sampler2D tD; uniform vec2 uDR; void prof(){ if(uDR.x>0.&&gl_FragCoord.z>textureLod(tD,gl_FragCoord.xy/uDR,0.).r) discard; } uniform vec3 uSunC; varying float vA; void main(){ prof(); float r=length(gl_PointCoord-.5); gl_FragColor=vec4(uSunC*vec3(1.,.86,.6)*.30*max(vA,0.)*smoothstep(.5,.05,r),1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}),a=new ms(t,r);return a.frustumCulled=!1,a.renderOrder=7,a}var Zc=class{constructor(e=220){this.n=e,this.k=0,this.P=new Float32Array(e*3),this.V=new Float32Array(e*3),this.A=new Float32Array(e*2);let t=new St;t.setAttribute("position",new Mt(this.P,3)),t.setAttribute("ab",new Mt(this.A,2)),this.u={uH:{value:700},tD:{value:null},uDR:{value:new Ue}},this.m=new ms(t,new Zt({uniforms:this.u,transparent:!0,depthWrite:!1,vertexShader:"attribute vec2 ab; uniform float uH; varying float vA; void main(){ vec4 m=viewMatrix*vec4(position,1.); vA=ab.x; gl_Position=projectionMatrix*m; gl_PointSize=ab.x<=0.?0.:clamp(uH*ab.y/-m.z,1.,26.); }",fragmentShader:`uniform highp sampler2D tD; uniform vec2 uDR; void prof(){ if(uDR.x>0.&&gl_FragCoord.z>textureLod(tD,gl_FragCoord.xy/uDR,0.).r) discard; } varying float vA; void main(){ prof(); vec2 q=gl_PointCoord-.5; float r=length(q); if(r>.5||vA<=0.) discard; gl_FragColor=vec4(vec3(.80,.86,.90)*(.85+.5*smoothstep(.2,-.3,q.y)),smoothstep(.5,.12,r)*min(1.,vA*2.2)*.62);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`})),this.m.frustumCulled=!1,this.m.renderOrder=8,this.on=0}solta(e,t,n,s,r,a=0,l=0){for(let o=0;o<s;o++){let c=this.k=(this.k+1)%this.n,u=Math.random()*ei,h=Math.random();this.P.set([e+Math.cos(u)*.1,t,n+Math.sin(u)*.1],c*3),this.V.set([Math.cos(u)*r*(.25+h*.5)+a,r*(.8+Math.random()*1.1),Math.sin(u)*r*(.25+h*.5)+l],c*3),this.A[c*2]=.55+Math.random()*.4,this.A[c*2+1]=.012+Math.random()*.03*Math.min(1.4,r)}this.on=1.4}up(e){if(!(this.on<=0)){this.on-=e;for(let t=0;t<this.n;t++)if(this.A[t*2]>0){this.A[t*2]-=e,this.V[t*3+1]-=7.5*e;for(let n=0;n<3;n++)this.P[t*3+n]+=this.V[t*3+n]*e}this.m.geometry.attributes.position.needsUpdate=this.m.geometry.attributes.ab.needsUpdate=!0}}},jc=class{constructor(e,t=90){this.ter=e,this.n=t,this.k=0;let n=new Qi(1,1,1,2);n.rotateX(-Math.PI/2),n.setAttribute("pt",new Rn(new Float32Array(t*2).fill(-99),2)),this.u={uT:{value:0}};let s=new Zt({uniforms:this.u,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-8,blending:za,premultipliedAlpha:!0,vertexShader:"attribute vec2 pt; varying vec2 vU; varying vec2 vPt; void main(){ vU=uv; vPt=pt; gl_Position=projectionMatrix*viewMatrix*instanceMatrix*vec4(position,1.); }",fragmentShader:"uniform float uT; varying vec2 vU; varying vec2 vPt; float e(vec2 p,vec2 c,vec2 r){ return length((p-c)/r); } void main(){ vec2 p=vU; float d; if(vPt.y<.5){ d=min(e(p,vec2(.5,.22),vec2(.24,.17)),min(e(p,vec2(.47,.62),vec2(.30,.20)),e(p,vec2(.40,.42),vec2(.17,.22)))); d=min(d,e(p,vec2(.33,.86),vec2(.10,.075))); d=min(d,e(p,vec2(.50,.88),vec2(.065,.055))); d=min(d,e(p,vec2(.63,.85),vec2(.06,.05))); d=min(d,e(p,vec2(.74,.79),vec2(.055,.05))); } else { d=e(p,vec2(.5,.34),vec2(.24,.20)); d=min(d,min(e(p,vec2(.24,.62),vec2(.10,.13)),e(p,vec2(.41,.74),vec2(.10,.14)))); d=min(d,min(e(p,vec2(.59,.74),vec2(.10,.14)),e(p,vec2(.76,.62),vec2(.10,.13)))); } float a=smoothstep(1.12,.72,d)*smoothstep(26.,12.,uT-vPt.x)*.80; float rim=smoothstep(.30,.0,abs(d-1.22))*smoothstep(26.,12.,uT-vPt.x)*.10; gl_FragColor=vec4(mix(vec3(1.),vec3(.50,.49,.47),min(1.,a*1.25))+rim*.4,1.); }"});this.m=new kn(n,s,t),this.m.frustumCulled=!1,this.m.count=0,this.m.renderOrder=1,this.o=new Ut,this.nr=new F}poe(e,t,n,s,r,a){let l=this.ter,o=l.y(e,t);if(o<.02||l.s(l.g,e,t)>.45||l.s(l.rio,e,t)>.5&&o>.3)return;let c=this.k=(this.k+1)%this.n,u=.15;this.nr.set(l.y(e-u,t)-l.y(e+u,t),2*u,l.y(e,t-u)-l.y(e,t+u)).normalize(),this.o.position.set(e,o+.018,t),this.o.quaternion.setFromUnitVectors(new F(0,1,0),this.nr).multiply(new mt().setFromAxisAngle(new F(0,1,0),n+Math.PI)),this.o.scale.set(r?a*.8:a*.46,1,a),this.o.updateMatrix(),this.m.setMatrixAt(c,this.o.matrix),this.m.geometry.attributes.pt.setXY(c,s,r),this.m.instanceMatrix.needsUpdate=this.m.geometry.attributes.pt.needsUpdate=!0,this.m.count=Math.max(this.m.count,c+1)}};var Ao="?v=4",_o="assets/",cn=i=>document.getElementById(i),_n=new URLSearchParams(location.search),pn=Wt,eh=3/64,ar={get:(i,e)=>{try{return localStorage.getItem(i)??e}catch{return e}},set:(i,e)=>{try{localStorage.setItem(i,e)}catch{}}},wo=[{dpr:1,sh:1024,shR:24,gd:5.5,gR:14,gN:6,gM:10,fur:8,refl:0,l0:12,l1:30,fs:2048,pos:0},{dpr:1.4,sh:1536,shR:24,gd:7.5,gR:23,gN:8,gM:14,fur:12,refl:.34,l0:17,l1:40,fs:2048,pos:1,ms:2,ray:0},{dpr:1.75,sh:1792,shR:25,gd:9,gR:32,gN:10,gM:18,fur:16,refl:.42,l0:22,l1:50,fs:4096,pos:1,ms:2,ray:1}],Mn=+(_n.get("q")??ar.get("ilha3d_q",1));wo[Mn]||(Mn=1);var at=wo[Mn],Hf=i=>{let e=cn("ld");e&&(e.innerHTML="<b>N\xE3o consegui abrir o 3D</b><br><small>"+String(i).slice(0,200)+"</small>"),console.error(i)};addEventListener("error",i=>{cn("load")&&Hf(i.message)});addEventListener("unhandledrejection",i=>{cn("load")&&Hf(i.reason&&i.reason.message||i.reason)});var rt=new Sc({canvas:cn("c"),antialias:!at.pos,stencil:!1,powerPreference:"high-performance"});rt.toneMapping=ka;rt.toneMappingExposure=1.16;rt.shadowMap.enabled=!0;rt.shadowMap.type=Qs;rt.info.autoReset=!1;if(!rt.extensions.has("EXT_color_buffer_float")&&!rt.extensions.has("EXT_color_buffer_half_float")){Mn=0,at=wo[0];for(let i of wo)i.pos=0}rt.domElement.addEventListener("webglcontextlost",i=>{i.preventDefault(),Mn>0&&ar.set("ilha3d_q",Mn-1),setTimeout(()=>location.reload(),600)});var bt=new Os,lt=new Yt(55,1,.12,2500),Xn=+ar.get("ilha3d_r"+Mn,1)||1,bs=new F(.7213,.4734,.5055).normalize(),Km=new ze(.62,.76,.88),Tt={tH:{value:null},tS:{value:null},uMap:{value:null},uHalf:{value:null},uT:{value:0},uWind:{value:1},uSun:{value:bs},uSunV:{value:new F},uSunC:{value:new ze(4.9,4.3,3.45)},tMk:{value:null},tNo:{value:null},uLD:{value:new nt(12,24,40,55)},tFv:{value:null},uRefr:{value:0},uCamD:{value:4},uPl:{value:new F},uRip:{value:Array.from({length:12},()=>new nt(0,0,-99,0))},uNR:{value:0},uFogC:{value:Km},uFogD:{value:.0026},uSky:{value:1.12},uLeafGain:{value:1}};function Eo(){let i=Math.min(devicePixelRatio||1,at.dpr)*Xn;rt.setPixelRatio(i),rt.setSize(innerWidth,innerHeight,!1);let e=rt.domElement.width,t=rt.domElement.height;at.pos?(ti||=new Wc(rt),ti.size(e,t,+(_n.get("ms")??at.ms))):ti&&ti.free(),L_(),ni&&ni.uniforms.uRes.value.set(e,t),Pn&&(Pn.u.uH.value=t*.9,Pn.u.uDR.value.set(at.pos?e:0,t)),ls&&(ls.material.uniforms.uH.value=t,ls.material.uniforms.uDR.value.set(at.pos?e:0,t)),lt.aspect=innerWidth/innerHeight,lt.fov=innerWidth>innerHeight?52:66,lt.updateProjectionMatrix(),rr&&(rr.dispose(),rr=null),at.refl&&(rr=new qt(Math.max(64,Math.round(innerWidth*i*at.refl)),Math.max(64,Math.round(innerHeight*i*at.refl)),{type:Vt}))}var rr=null,ti=null,Pn=null,ls=null,Es=null,Df=null,ah=null;addEventListener("resize",Eo);var Lf=[];function L_(){if(Qn){ni=Lf[at.pos?1:0],Tt.uRefr.value=at.pos?1:0;for(let i of[...Qn.w,Qn.ring])i.material=ni,i.layers.set(at.pos?2:0);for(let i of[Pn&&Pn.m,ls])i&&i.layers.set(at.pos?2:0)}}var km=0,Jm=1,Mo=async i=>{let e=await i;km++;let t=cn("bar");return t&&(t.style.width=Math.round(km/Jm*100)+"%"),e},B_=new bc,N_=new Vs,uo=i=>Mo(fetch(_o+i+".glb.gz"+Ao).then(e=>{if(!e.ok)throw Error("falta "+i);return new Response(e.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()}).then(e=>B_.parseAsync(e,""))),Gm=(i,e=!0,t=!0)=>Mo(N_.loadAsync(_o+i+Ao)).then(n=>(e&&(n.colorSpace=Gt),t&&(n.wrapS=n.wrapT=Hn),n.anisotropy=e?4:2,n)),Kt={},Ie=new Yc;var mi=[];(async()=>{Jm=56;let i=[["agua_n",0],["agua_f",0],["nuvem",0],["grama",1],["grama_n",0],["mata",1],["mata_n",0],["areia",1],["areia_n",0],["casca_birch",1],["cascan_birch",0],["casca_oak",1],["cascan_oak",0],["casca_pine",1],["cascan_pine",0],["casca_willow",1],["cascan_willow",0],["folha_ash",1],["folha_aspen",1],["folha_oak",1],["folha_pine",1],["fern_02",1],["nettle_plant",1],["shrub_03",1],["rock_moss_set_01",1],["rock_moss_set_01_n",0],["coast_rocks_05",1],["coast_rocks_05_n",0],["dead_tree_trunk",1],["dead_tree_trunk_n",0],["tree_stump_01",1],["tree_stump_01_n",0]],e=["carvalho","olmo","freixo","alamo","betula","abeto","pinho","arb1","arb2","arb3"],t=["fern_02","nettle_plant","shrub_03","rock_moss_set_01","coast_rocks_05","dead_tree_trunk","tree_stump_01"],n={},s=Mo(fetch(_o+"mapa.json"+Ao).then(r=>r.json()));await Promise.all([Mo(Ie.load(_o,Ao)),...i.map(async([r,a])=>{Kt[r]=await Gm(r+".webp",!!a),t.includes(r.replace(/_n$/,""))&&(Kt[r].flipY=!1)}),(async()=>{Kt.ceu=await Gm("ceu.jpg",!0,!1),Kt.ceu.mapping=vs,Kt.ceu.wrapS=Hn})(),(async()=>{let r=await Mo(new Cc().loadAsync(_o+"ceu.hdr"+Ao));r.mapping=vs,bt.environment=r})(),...e.map(async r=>{n[r]=await uo("arv_"+r)}),...t.map(async r=>{n[r]=await uo("ph_"+r)}),(async()=>{n.humano=await uo("humano"),n.lobo=await uo("lobo");for(let r of["cervo","coelho","urso"])n[r]=await uo(r)})()]),F_(await s,n,e,t),Eo(),cn("ldt").textContent="Preparando os gr\xE1ficos\u2026",await new Promise(r=>setTimeout(r,30)),ch(0),Tm(rt,bt,bs,at.fs,G_);for(let r=0;r<3;r++)Gf(performance.now());cn("load").remove(),window.__ok=1,_n.get("still")||requestAnimationFrame(So)})().catch(Hf);var ea,hn,Qn,Ss,ni,Fi,Ui=[],bo=[],ce,ws=null,tt=(i,e)=>{let t=Math.imul(i|0,73856093)^Math.imul(e|0,19349663);return t=Math.imul(t^t>>>13,1274126177),((t^t>>>16)>>>0)/4294967296};function F_(i,e,t,n){Tt.tNo.value=Pm(),Tt.tH.value=Ie.tex,Tt.tMk.value=Ie.mask,Tt.tFv.value=Kt.agua_f,as.tFN.value=Kt.nuvem,Tt.uMap.value=Ie.map,Tt.uHalf.value=Ie.half,ea=new zt(new Pa(1,32,20),Bm(Tt,Kt)),ea.frustumCulled=!1,ea.renderOrder=3,ea.userData.ceu=1,bt.add(ea),bt.environmentIntensity=.8,bt.fog=new _a(Km,.0026),bt.add(new Ba(12901620,8223317,.5)),hn=new ji(16777215,1),hn.color.setRGB(1,.87,.69),hn.intensity=5,hn.castShadow=!0,hn.shadow.bias=-4e-4,hn.shadow.normalBias=.035,bt.add(hn,hn.target),jm();let s=(H,R,Q,re)=>di(Sf(H,R,Q),re),r=["abeto","olmo","freixo","alamo","carvalho","olmo","freixo","carvalho","betula","olmo","freixo"],a={};i.t.forEach(([H,R,Q],re)=>{let ve=r[H];ve==="abeto"&&tt(R,3)>.5&&(ve="pinho");let J=R*eh,Be=Q*eh,me=.78+tt(R|0,Q|0)*.42;(a[ve]||=[]).push([J,Be,me,tt(R,9)*6.283,tt(Q,5)]),mi.push([J,Be,.42*me]),Ie.blob(J,Be,ve==="abeto"||ve==="pinho"?3.4*me:4.8*me,.5)});let l={carvalho:"oak",olmo:"willow",freixo:"oak",alamo:"willow",betula:"birch",abeto:"pine",pinho:"pine"},o={carvalho:"oak",olmo:"ash",freixo:"ash",alamo:"aspen",betula:"aspen",abeto:"pine",pinho:"pine",arb1:"ash",arb2:"oak",arb3:"pine"},c={carvalho:[.8,.92,.62],olmo:[.82,.95,.6],freixo:[.9,1,.66],alamo:[.88,1,.66],betula:[1,1.05,.62],abeto:[.72,.86,.66],pinho:[.8,.92,.66],arb1:[.78,.92,.55],arb2:[.74,.86,.52],arb3:[.7,.84,.62]},u={},h={},f=(H,R=0)=>u[H+R]||=s(new Gn({map:Kt["folha_"+o[H]],alphaTest:.42,side:Ot,vertexColors:!0,color:new ze(...c[H])}),Tt,{arv:H.startsWith("arb")?.5:1,leaf:H.startsWith("arb")?.01:.022,bend:H.startsWith("arb")?.012:.0013},{v:1,longe:R}),p=(H,R=0,Q=1)=>h[H+R+Q]||=s(new Gn({map:Kt["casca_"+H],normalMap:R?null:Kt["cascan_"+H],vertexColors:!0,color:H==="birch"?16777215:12168864}),Tt,{arv:Q,bend:.0013},{longe:R}),x=(H,R,Q,re,ve=!0,J=0,Be)=>{let me={l0:J,cast:ve,list:R.map(([X,C,S,N,ae])=>{let $=new We().compose(new F(X,Ie.y(X,C)-.06,C),new mt().setFromAxisAngle(new F(0,1,0),N),new F(S,S*(.94+ae*.14),S));return{x:X,z:C,s:S,m:$,v:ae}}),lod:[],far:re};if(Q.forEach(X=>{me.lod.push(X.map(([C,S])=>{let N=new kn(C,S,R.length);return N.frustumCulled=!1,N.castShadow=ve,N.receiveShadow=!0,N.count=0,N.instanceMatrix.setUsage(Xr),N.setColorAt(0,new ze(1,1,1)),N.renderOrder=-2,bt.add(N),N}))}),me.lod.length>1){for(let X of me.lod.flat())X.castShadow=!1;for(let X of me.lod[0])X.onBeforeRender=(C,S,N)=>{X.userData.c=X.count,N===tn&&(X.count=0)},X.onAfterRender=()=>{X.count=X.userData.c};me.sh=Be.map(([X,C])=>{let S=new kn(X,C,R.length);return S.frustumCulled=!1,S.castShadow=!0,S.count=0,S.renderOrder=-2,S.instanceMatrix.setUsage(Xr),S.onBeforeRender=(N,ae,$)=>{S.userData.c=S.count,S.count=$===tn?me.r0:0},S.onAfterRender=()=>{S.count=S.userData.c},bt.add(S),S})}else for(let X of me.lod.flat())X.onBeforeRender=(C,S,N)=>{X.userData.c=X.count,N===tn&&re<100&&(X.count=0)},X.onAfterRender=()=>{X.count=X.userData.c};return bo.push(me),me},v=(H,R)=>{let Q;return e[H].scene.traverse(re=>{re.isMesh&&(re.name===R||R===void 0)&&(Q||=re.geometry)}),Q},g=H=>{let R=[];return e[H].scene.traverse(Q=>{Q.isMesh&&R.push(Q.geometry)}),R},m=.36,_=.17,b=(H,R)=>{let Q=new St;for(let re in H.attributes)Q.setAttribute(re,H.attributes[re]);return Q.setIndex(new Mt(H.index.array.slice(0,R),1)),Q},M=(H,R,Q)=>H.attributes.color.array[R*(H.attributes.color.data?H.attributes.color.data.stride:4)+Q],E=(H,R)=>{let Q=H.index.array,re=0;for(;re<Q.length&&M(H,Q[re],2)<R*255;)re+=3;return b(H,re)},w=H=>{if(H.attributes.cc)return H;let R=H.attributes.position,Q=R.count,re=M(H,0,1),ve=new Int16Array(Q*4);for(let J=0;J<Q;J+=re)for(let Be=0;Be<3;Be++){let me=0;for(let X=0;X<re;X++)me+=R.getComponent(J+X,Be)/re;for(let X=0;X<re;X++)ve[(J+X)*4+Be]=Math.max(-32767,Math.min(32767,(R.getComponent(J+X,Be)-me)/2*32767))}return H.setAttribute("cc",new Mt(ve,4,!0)),H.userData.u=re,H},d=(H,R)=>b(w(H),Math.floor(H.attributes.position.count/H.userData.u*R)*H.userData.u/4*6),y=(H,R)=>{w(H);let Q=H.userData.u,re=Math.floor(H.attributes.position.count/Q*R)*Q,ve=new St,J=new Float32Array(re*3),Be=Math.pow(R,-.48)-1;for(let me=0;me<re;me++)for(let X=0;X<3;X++)J[me*3+X]=H.attributes.position.getComponent(me,X)+H.attributes.cc.array[me*4+X]/32767*2*Be;for(let me of["normal","uv","color"])ve.setAttribute(me,H.attributes[me]);return ve.setAttribute("position",new Mt(J,3)),ve.setIndex(new Mt(H.index.array.slice(0,re/4*6),1)),ve},I=(H,R,Q)=>{let re=v(H,"tronco0"),ve=v(H,"folhas0");return{l:[[[re,p(R,0,Q)],[w(ve),f(H,0)]],[[E(re,m),p(R,1,Q)],[d(ve,m),f(H,1)]],[[E(re,_),p(R,1,Q)],[d(ve,_),f(H,1)]]],s:[[E(re,m),p(R,1,Q)],[y(ve,m),f(H,1)]]}};for(let H in a){let R=I(H,l[H],1);x(H,a[H],R.l,1e9,!0,0,R.s)}let P=(H,R={})=>di(new an({map:Kt[H],normalMap:Kt[H+"_n"]||null,roughness:.9,envMapIntensity:.55,...R})),L=(H,R)=>{let Q=g(H);for(let re of Q)re.attributes.color||re.setAttribute("color",new Mt(new Uint8Array(re.attributes.position.count*4).fill(255),4,!0));return s(new Gn({map:Kt[H],alphaTest:.4,side:Ot,vertexColors:!0,color:R}),Tt,{leaf:.008,bend:.05},{v:1})},z=L("fern_02",12899994),B=L("nettle_plant",12767898),O=L("shrub_03",13030556),G={},W=(H,R,Q,re,ve)=>(G[H]||=[]).push([R,Q,re,ve,tt(R*50,Q*50)]);for(let[H,R,Q,re]of i.s){let ve=R*eh,J=Q*eh,Be=tt(H,1)*6.283,me=tt(H,2);if(re===13)W("log",ve,J,.9+me*.3,Be),mi.push([ve,J,.5]);else if(re===3)for(let X=0;X<3;X++)W("fern"+(X+H)%4,ve+(tt(H,X+3)-.5)*1.4,J+(tt(H,X+7)-.5)*1.4,1.25+tt(H,X)*.7,Be+X*2);else if(re===12||re===11)for(let X=0;X<7;X++)W("nettle"+(4+(X&1)),ve+(tt(H,X+3)-.5)*1.1,J+(tt(H,X+17)-.5)*1.1,3.4+tt(H,X)*1.6,Be+X);else if(re===10||re===9)for(let X=0;X<7;X++)W("shr"+X%4,ve+(tt(H,X+3)-.5)*1,J+(tt(H,X+11)-.5)*1,1.6+tt(H,X)*.8,Be+X*1.3);else{let X=re===8||re===2?3:1+(H&1);W("arb"+X,ve,J,.72+me*.5,Be),Ie.blob(ve,J,1.5,.4)}}for(let H=0;H<900;H++){let R=tt(H,101)*240,Q=tt(H,103)*150;Ie.s(Ie.g,R,Q)<.9||Ie.s(Ie.shade.map?Ie.shade:Ie.g,R,Q)>215||W("fern"+H%4,R,Q,.9+tt(H,5)*.8,tt(H,6)*6.283)}let V=g("fern_02"),j=g("nettle_plant"),k=g("shrub_03");for(let H in G){let R=+H.slice(-1);if(H.startsWith("fern"))x(H,G[H],[[[V[R],z]]],48,!1);else if(H.startsWith("nettle"))x(H,G[H],[[[j[R],B]]],40,!1);else if(H.startsWith("shr"))x(H,G[H],[[[k[R],O]]],40,!1);else if(H==="log")x(H,G[H],[[[v("dead_tree_trunk"),P("dead_tree_trunk")]]],90);else{let Q=I(H,"oak",.5);x(H,G[H],Q.l,95,!0,.5,Q.s)}}let K=g("rock_moss_set_01"),oe=K.map(()=>[]),de=[];for(let H=0;H<260;H++){let R=tt(H,211)*240,Q=tt(H,213)*150,re=Ie.s(Ie.d,R,Q),ve=Ie.s(Ie.o,R,Q);if(!(mi.some(J=>Math.hypot(J[0]-R,J[1]-Q)<2.2)||Math.hypot(R-48.6,Q-77.7)<7)){if(re>6&&Ie.s(Ie.g,R,Q)>.8&&H%3===0){let J=.22+tt(H,7)*.36;oe[H%K.length].push([R,Q,J,tt(H,8)*6.283,0]),mi.push([R,Q,J*1.1]),Ie.blob(R,Q,J*2.2,.4)}else if(re>-5&&re<1.2&&de.length<34){let J=.35+tt(H,7)*.75;de.push([R,Q,J,tt(H,8)*6.283,0]),mi.push([R,Q,J*1.55])}}}let Re=H=>{let R=H.onBeforeCompile;H.onBeforeCompile=(re,ve)=>{R(re,ve),re.uniforms.tNo=Tt.tNo,re.fragmentShader=re.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D tNo; float gWet;`).replace("#include <map_fragment>",`#include <map_fragment>
{ vec3 wq=cameraPosition-vViewPosition*mat3(viewMatrix); gWet=smoothstep(.36,.10,wq.y+(texture2D(tNo,wq.xz*.05+wq.y*.07).r-.5)*.22); diffuseColor.rgb*=mix(vec3(1.),vec3(.52,.53,.53),gWet); }`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor=mix(roughnessFactor,.50,gWet);`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
normal=normalize(mix(normal,nonPerturbedNormal,gWet*.45));`)};let Q=H.customProgramCacheKey;return H.customProgramCacheKey=()=>Q()+"W",H},ee=P("rock_moss_set_01",{color:13617852}),te=Re(P("coast_rocks_05",{color:14209734}));K.forEach((H,R)=>{oe[R].length&&x("r"+R,oe[R],[[[H,ee]]],120)});let le=x("costa",de,[[[v("coast_rocks_05"),te]]],150);for(let H of le.list)H.m.elements[13]-=.22*H.s;let be=[];for(let H=0;H<400&&be.length<14;H++){let R=tt(H,311)*240,Q=tt(H,313)*150;Ie.s(Ie.g,R,Q)<.95||mi.some(re=>Math.hypot(re[0]-R,re[1]-Q)<3)||(be.push([R,Q,.62+tt(H,3)*.3,tt(H,4)*6.283,0]),mi.push([R,Q,.5]))}x("toco",be,[[[v("tree_stump_01"),P("tree_stump_01")]]],90),Tt.tS.value=Ie.shadeTex();let xe=di(Dm(Tt,Kt));Lf.push(Mf(Tt,Kt,!1),Mf(Tt,Kt,!0)),ni=Lf[0];let ge=24,De=19,Ce=[];for(let H=0;H<De;H++)for(let R=0;R<ge;R++){let Q=Ie.m.x0+R*Ni,re=Ie.m.z0+H*Ni,ve=99,J=-99;for(let Be=0;Be<=16;Be++)for(let me=0;me<=16;me++){let X=Ie.y(Q+me,re+Be);X<ve&&(ve=X),X>J&&(J=X)}Ce.push({x:Q,z:re,lo:ve,hi:J,box:new En(new F(Q,ve-.5,re),new F(Q+Ni,Math.max(J,.6),re+Ni))})}let ke=(H,R,Q)=>{let re=new kn(H,R,Ce.length);return re.frustumCulled=!1,re.count=0,Object.assign(re,Q),bt.add(re),re},$e=ke(co(40),ni,{renderOrder:5}),Xe=ke(co(16),ni,{renderOrder:5}),vt=ke(co(2),ni,{renderOrder:5});Qn={L:Ce,g:[32,16,8,4].map(H=>ke(co(H,1),xe,{receiveShadow:!0,renderOrder:1})),w:[$e,Xe,vt]};{let H=Ie.m.x0,R=Ie.m.z0,Q=H+ge*Ni,re=R+De*Ni,ve=2200,J=[],Be=[],me=(ae,$,ue,he)=>{let ne=J.length/3;J.push(ae,0,$,ue,0,$,ae,0,he,ue,0,he),Be.push(ne,ne+2,ne+1,ne+1,ne+2,ne+3)},X=[-ve,-500,H,Q,760,ve],C=[-ve,-500,R,re,660,ve];for(let ae=0;ae<5;ae++)for(let $=0;$<5;$++)($!==2||ae!==2)&&me(X[$],C[ae],X[$+1],C[ae+1]);let S=new St;S.setAttribute("position",new xt(J,3)),S.setIndex(Be);let N=new kn(S,ni,1);N.setMatrixAt(0,new We),N.frustumCulled=!1,N.renderOrder=5,bt.add(N),Qn.ring=N}Zm();{let H=di(Sf(new Gn({vertexColors:!0,side:Ot}),Tt,{bend:.055,sway:.05}),{v:1}),R={j0:[],j1:[],c0:[],c1:[],f0:[],f1:[],f2:[],sx:[],cc:[],fc:[],fd:[],gx:[]},Q=(X,C)=>tt(X*7+C*131,C*977+X);for(let X=0;X<9e3;X++){let C=Q(X,1)*240,S=Q(X,2)*150,N=Ie.y(C,S),ae=Ie.s(Ie.rio,C,S),$=Ie.s(Ie.g,C,S),ue=Q(X,3)*6.283,he=Q(X,4),ne=tt(Math.floor(C/5),Math.floor(S/5)+400);if(ae>.8&&N>-.32&&N<.26&&ne<.62&&R.j0.length+R.j1.length<420)R["j"+(X&1)].push([C,S,.72+he*.5,ue,he]);else if(ae>.8&&N>-.55&&N<.5&&he<.5&&R.gx.length<420)R.gx.push([C,S,.035+he*he*.5,ue,Q(X,6)]);else if($>.8&&N>.5){let se=tt(Math.floor(C/9)+90,Math.floor(S/9));se<.3&&R.f0.length<260?R.f0.push([C,S,.85+he*.6,ue,he]):se>.42&&se<.6&&R.f1.length<240?R.f1.push([C,S,.8+he*.6,ue,he]):se>.8&&R.f2.length<200?R.f2.push([C,S,.8+he*.5,ue,he]):R.c0.length+R.c1.length<760&&R["c"+(X&1)].push([C,S,.7+he*.55,ue,he])}}for(let X=0;X<6e3;X++){let C=Q(X,11)*240,S=Q(X,12)*150,N=Ie.y(C,S),ae=1-Ie.s(Ie.rio,C,S),$=Q(X,13)*6.283,ue=Q(X,14);if(ae>.8&&N>.12&&N<.95&&Ie.s(Ie.g,C,S)<.3&&(ue<.1&&R.cc.length<160?R.cc.push([C,S,.035+Q(X,15)*.045,$,ue*9]):N<.5&&R.sx.length<620&&R.sx.push([C,S,.018+ue*ue*.055,$,Q(X,16)])),Ie.s(Ie.shade,C,S)<185&&N>.4){let he=Q(X,17)<.6?"fc":"fd";R[he].length<650&&R[he].push([C,S,.14+ue*.16,$,Q(X,18)])}}let re={j0:wf(11),j1:wf(57),c0:Ef(21),c1:Ef(87),f0:$c(31,[.86,.84,.78],[.8,.5,.05]),f1:$c(45,[.36,.2,.62],[.72,.52,.1],9),f2:$c(63,[.88,.58,.07],[.4,.17,.03])};for(let X in re)R[X].length&&x(X,R[X],[[[re[X],H]]],X[0]==="j"?90:46,X[0]==="j");let ve=di(new an({vertexColors:!0,roughness:.62,envMapIntensity:.6,color:6249042})),J=di(new an({vertexColors:!0,roughness:.42,side:Ot,envMapIntensity:.8})),Be=X=>di(new Gn({map:Kt["folha_"+X],alphaTest:.4,side:Ot,vertexColors:!0,color:X==="oak"?16754778:15249504}),{v:1});x("sx",[...R.sx,...R.gx],[[[Nm(5),ve]]],34,!1),x("cc",R.cc,[[[Fm(),J]]],24,!1);let me=Um();for(let[X,C]of[["fc","oak"],["fd","ash"]]){let S=x(X,R[X],[[[me,Be(C)]]],40,!1);for(let N of S.list)N.m.elements[13]+=.075}for(let X of bo.slice(-4,-2))for(let C of X.list)C.m.elements[13]+=.055-C.s*.1}Pn=new Zc,Es=new jc(Ie),Df=Om(8,Tt),ah=zm(Tt,Kt.folha_ash,90),ls=Hm(Tt,170),bt.add(Pn.m,Es.m,Df.m,ah,ls);let Qe=(H,R)=>(H.traverse(Q=>{if(!Q.isMesh)return;Q.frustumCulled=!1,Q.receiveShadow=!0,Q.castShadow=!0,Q.renderOrder=-3;let re=Q.name==="cabelo";if(Q.geometry.attributes._fur)Q.userData.base=Q.geometry,Q.userData.hair=re,Q.material=di(pm(re?{freq:300,rough:.75,rim:.03,env:.22,thin:.72}:{env:.62,rim:.28})),oh(Q),Q.onBeforeShadow=()=>{Q.geometry.setDrawRange(0,Q.geometry.userData.perLayer)},Q.onBeforeRender=(ve,J,Be)=>{Be===tn&&Q.geometry.setDrawRange(0,Q.geometry.userData.perLayer)},Q.onAfterRender=()=>{Q.geometry.setDrawRange(0,1/0)},Q.onAfterShadow=()=>{Q.geometry.setDrawRange(0,1/0)};else{if(Q.material=new an({vertexColors:!0,roughness:Q.name==="olhos"?.1:Q.name==="pele"?.58:.95,envMapIntensity:.6}),Q.name==="camisa"||Q.name==="calcao"){let ve=Q.material.userData.u={uSw:{value:new F},uFT:{value:0}},J=Q.name==="camisa"?1.18:.82,Be=Q.name==="camisa"?.9:.56,me=Q.name==="camisa"?.029:.016;Q.material.onBeforeCompile=X=>{Object.assign(X.uniforms,ve),X.vertexShader=X.vertexShader.replace("#include <common>",`#include <common>
uniform vec3 uSw; uniform float uFT;`).replace("#include <begin_vertex>",`#include <begin_vertex>
{ float hm=smoothstep(${J.toFixed(3)},${Be.toFixed(3)},position.y); float an=atan(position.z,position.x); transformed+=normal*hm*${me.toFixed(3)}*(.55+.45*sin(an*3.+uFT*4.6-position.y*14.)+.35*sin(an*5.-uFT*6.3))*(.35+length(uSw)*1.2); transformed+=uSw*hm*hm*${(me*2.2).toFixed(3)}; }`)},Q.material.customProgramCacheKey=()=>Q.name}di(Q.material)}}),H);Fi=Qe(e.humano.scene),bt.add(Fi);let Nt=e.lobo,ct=+(_n.get("x")??48.6),qe=+(_n.get("z")??77.7);ce={x:ct,z:qe,y:Ie.y(ct,qe),a:Math.PI,v:0,run:!1,sw:0,an:new Uc(Fi)};let pt=H=>{let R=H.clone(!0),Q={};R.traverse(J=>{J.isBone&&(Q[J.name]=J)});let re=[];H.traverse(J=>{J.isSkinnedMesh&&re.push(J)});let ve=0;return R.traverse(J=>{if(J.isSkinnedMesh){let Be=re[ve++];J.bind(new Hs(Be.skeleton.bones.map(me=>Q[me.name]),Be.skeleton.boneInverses),Be.bindMatrix)}}),R},yt=[[57,74],[60,77],[58.5,80.5],[120,60],[150,95]],Pt=yt.map((H,R)=>R?pt(Nt.scene):Nt.scene);Pt.forEach(H=>Qe(H)),Ui=[],yt.forEach(([H,R],Q)=>{let re=Pt[Q];bt.add(re);let ve=.94+tt(Q,77)*.12;re.scale.setScalar(ve),Ui.push({g:re,x:H,z:R,act:"pe",y:0,a:tt(Q,5)*6.28,v:0,tv:0,ta:0,t:1+Q,hx:H,hz:R,an:new Oc(re),s:ve,id:Q})}),ws=new Gc({ter:Ie,solids:mi,free:Bf,scene:bt,cam:lt,HI:tt,P:()=>ce,lobos:()=>Ui,bebidas:()=>ta,seco:$m,peg:()=>Es,resp:()=>Pn,anel:ia,balanco:Nf,furSet:oh,T0:()=>Nn,frus:(H,R,Q,re)=>(gi.center.set(H,R,Q),gi.radius=re,na.intersectsSphere(gi))});for(let[H,R]of[["cervo",[[70,66,1,1.02],[73,63,1,.9],[67,62,1,.86],[118,78,2,1],[122,74,2,.88],[160,60,3,.9],[163,64,3,.98]]],["coelho",[[58,84,11,1],[61,86,11,.9],[64,72,12,1.05],[88,58,13,.95],[104,92,14,1],[107,94,14,.88],[140,70,15,1],[82,96,16,.92]]],["urso",[[98,40,21,1],[150,92,22,1.08]]]]){let Q=R.map((re,ve)=>ve?pt(e[H].scene):e[H].scene);Q.forEach(re=>Qe(re)),R.forEach(([re,ve,J,Be],me)=>{let X=Q[me];H==="cervo"&&me%5&&me!==3&&X.traverse(C=>{C.name==="chifre"&&(C.visible=!1,C.userData.femea=1)}),ws.cria(H,X,re,ve,H+J,Be)})}}function oh(i,e=0){let t=i.userData.hair?Math.min(22,Math.max(14,at.fur*1.5|0)):e<5?at.fur:e<9?Math.min(11,at.fur):e<16?7:e<28?4:2;i.userData.n!==t&&(i.userData.n=t,i.geometry=i.userData.base.userData["f"+t]||=dm(i.userData.base,t))}function Zm(){Ss&&(bt.remove(Ss.m),Ss.fim()),Ss=new Jc(Tt,Ie,Kt,at,di),bt.add(Ss.m)}function jm(){let i=hn.shadow;i.mapSize.set(at.sh,at.sh),i.map&&(i.map.dispose(),i.map=null);let e=at.shR;Object.assign(i.camera,{left:-e,right:e,top:e,bottom:-e,near:1,far:140}),i.camera.updateProjectionMatrix()}function kf(i){Mn=i,at=wo[i],Xn=+ar.get("ilha3d_r"+i,1)||1,rh=1,ar.set("ilha3d_q",i),jm(),Zm();for(let e of[Fi,...Ui.map(t=>t.g)])e.traverse(t=>{t.userData.base&&oh(t)});Eo(),ch(0),cn("bq").textContent=["Leve","M\xE9dio","Alto"][i]}var na=new Ei,fo=new We,gi=new rn(new F,9),bf=new We,Vm=new ze,sr=[1e9,0,0,0],po=(i,e)=>{i.clearUpdateRanges(),i.addUpdateRange(0,e*i.itemSize),i.needsUpdate=!0},sh=new F(0,1,0).cross(bs).normalize(),Tf=bs.clone().cross(sh).normalize(),U_=(i,e,t)=>{let n=hn.target.position,s=i-n.x,r=e+5-n.y,a=t-n.z,l=at.shR+7;return Math.abs(s*sh.x+r*sh.y+a*sh.z)<l&&Math.abs(s*Tf.x+r*Tf.y+a*Tf.z)<l},Rf=new We,O_=(i,e)=>{Rf.copy(i),e=Math.max(.001,e);for(let t of[0,1,2,4,5,6,8,9,10])Rf.elements[t]*=e;return Rf},lh={agua:!1,perto:!1};function ch(){Tt.uLD.value.set(at.l0*.45,at.l0-1,at.l0+(at.l1-at.l0)*.25,at.l1-1.6),fo.copy(lt.projectionMatrix),fo.elements[0]*=.86,fo.elements[5]*=.8,fo.multiply(lt.matrixWorldInverse),na.setFromProjectionMatrix(fo);let i=lt.position.x,e=lt.position.z,t=at.shR*1.3;for(let a of bo){let l=0,o=[],c=a.lod.map(()=>0),u=a.sh||!a.cast,h=a.V||=[];h.length=0;for(let f of a.list)(f.d=Math.hypot(f.x-i,f.z-e))<=a.far&&h.push(f);h.sort((f,p)=>f.d-p.d);for(let f of h){let p=f.d,x=p>a.far*.8?O_(f.m,(a.far-p)/(a.far*.2)):f.m,v=a.sh&&U_(f.x,f.m.elements[13],f.z);if(a.far>100||a.sh?(gi.center.set(f.x,f.m.elements[13]+6,f.z),gi.radius=9):(gi.center.set(f.x,f.m.elements[13]+.6,f.z),gi.radius=2),(u||p>(a.far>100?t:13))&&!na.intersectsSphere(gi)){v&&o.push(f);continue}let g=a.lod.length>1&&p>at.l0*(a.l0||1)?p>at.l1*(a.l0||1)?2:1:0;if(a.sh)if(g===0){for(let m of a.sh)m.setMatrixAt(l,f.m);l++}else v&&o.push(f);for(let m of a.lod[g]){m.setMatrixAt(c[g],x);let _=.8+f.v*.36;Vm.setRGB(_*(1+(f.v-.5)*.14),_,_*(1-(f.v-.5)*.16)),m.setColorAt(c[g],Vm)}c[g]++}a.r0=l;for(let f of o){for(let p of a.sh)p.setMatrixAt(l,f.m);l++}if(a.lod.forEach((f,p)=>{for(let x of f)x.count=c[p],x.visible=c[p]>0,c[p]&&(po(x.instanceMatrix,c[p]),po(x.instanceColor,c[p]))}),a.sh)for(let f of a.sh)f.count=l,f.visible=l>0,l&&po(f.instanceMatrix,l)}let n=[0,0,0,0],s=[0,0,0];lh.perto=!1;let r=[];for(let a of Qn.L)na.intersectsBox(a.box)&&(a.dd=Math.hypot(Math.max(a.x-i,0,i-a.x-Ni),Math.max(a.z-e,0,e-a.z-Ni)),r.push(a));r.sort((a,l)=>a.dd-l.dd);for(let a of r){let l=a.dd,o=l<18?0:l<48?1:l<100?2:3;if(bf.makeTranslation(a.x,0,a.z),a.hi>-9&&Qn.g[o].setMatrixAt(n[o]++,bf),a.lo<.42){let c=l<26?0:l<95?1:2;Qn.w[c].setMatrixAt(s[c]++,bf),l<55&&a.lo<.1&&(lh.perto=!0)}}Qn.g.forEach((a,l)=>{a.count=n[l],a.visible=n[l]>0,n[l]&&po(a.instanceMatrix,n[l])}),Qn.w.forEach((a,l)=>{a.count=s[l],a.visible=s[l]>0,s[l]&&po(a.instanceMatrix,s[l])}),Ss.monta(na,lt,ce.x-Math.sin(Ze.yaw)*at.gR*.35,ce.z-Math.cos(Ze.yaw)*at.gR*.35)}var Ze={yaw:+(_n.get("yaw")??-.12),pit:+(_n.get("pit")??.2),dist:4.6,top:!1,jx:0,jy:0,run:!1,key:{}};(()=>{let i=cn("joy"),e=cn("jk"),t=null,n=[0,0],s=new Map,r=0,a=u=>{let h=(u.clientX-n[0])/48,f=(u.clientY-n[1])/48,p=Math.hypot(h,f);p>1&&(h/=p,f/=p),Ze.jx=h,Ze.jy=f,e.style.transform=`translate(${h*40}px,${f*40}px)`};i.addEventListener("pointerdown",u=>{t=u.pointerId;try{i.setPointerCapture(t)}catch{}let h=i.getBoundingClientRect();n=[h.left+h.width/2,h.top+h.height/2],a(u),u.preventDefault()}),i.addEventListener("pointermove",u=>{u.pointerId===t&&a(u)});let l=u=>{u.pointerId===t&&(t=null,Ze.jx=Ze.jy=0,e.style.transform="")};i.addEventListener("pointerup",l),i.addEventListener("pointercancel",l);let o=cn("c");o.addEventListener("pointerdown",u=>{s.set(u.pointerId,[u.clientX,u.clientY]);try{o.setPointerCapture(u.pointerId)}catch{}r=0}),o.addEventListener("pointermove",u=>{let h=s.get(u.pointerId);if(!h)return;let f=u.clientX-h[0],p=u.clientY-h[1];if(h[0]=u.clientX,h[1]=u.clientY,s.size===1)Ze.yaw-=f*.0062,Ze.pit=pn.clamp(Ze.pit+p*.0045,-.28,1.45);else{let x=[...s.values()],v=Math.hypot(x[0][0]-x[1][0],x[0][1]-x[1][1]);r&&(Ze.dist=pn.clamp(Ze.dist*r/v,1.8,42)),r=v}});let c=u=>{s.delete(u.pointerId),r=0};o.addEventListener("pointerup",c),o.addEventListener("pointercancel",c),o.addEventListener("wheel",u=>{Ze.dist=pn.clamp(Ze.dist*(1+u.deltaY*.001),1.8,42),u.preventDefault()},{passive:!1}),addEventListener("keydown",u=>{Ze.key[u.code]=1}),addEventListener("keyup",u=>{Ze.key[u.code]=0}),addEventListener("contextmenu",u=>u.preventDefault()),cn("br").onclick=()=>{Ze.run=!Ze.run,cn("br").classList.toggle("on",Ze.run)},cn("bc").onclick=()=>{Ze.top=!Ze.top,cn("bc").textContent=Ze.top?"De cima":"De tr\xE1s",Ze.top?(Ze.pit=1.02,Ze.dist=17):(Ze.pit=.2,Ze.dist=4.6)},cn("bq").textContent=["Leve","M\xE9dio","Alto"][Mn],cn("bq").onclick=()=>kf((Mn+1)%3)})();var Bf=(i,e,t)=>{for(let n of mi){let s=i-n[0],r=e-n[1],a=Math.hypot(s,r),l=n[2]+t;a<l&&a>1e-4&&(i=n[0]+s/a*l,e=n[1]+r/a*l)}return[pn.clamp(i,-55,295),pn.clamp(e,-55,215)]},Wm=(i,e,t)=>{let n=(e-i)%(2*Math.PI);return n>Math.PI&&(n-=2*Math.PI),n<-Math.PI&&(n+=2*Math.PI),i+n*t},Xm=0,Cf=0,ia=(i,e,t)=>{Tt.uRip.value[Xm=(Xm+1)%12].set(i,e,Nn,t),Tt.uNR.value=12},Qm=(i,e)=>-Ie.y(i,e),ir=(i,e)=>Math.atan2(Math.sin(i-e),Math.cos(i-e)),ta=null,$m=(i,e,t,n)=>{let s=Math.ceil(Math.hypot(t-i,n-e)/1.1);for(let r=1;r<s;r++)if(Ie.y(i+(t-i)*r/s,e+(n-e)*r/s)<.03)return!1;return!0};function z_(i){if(i.userData.mats)return i.userData.mats;let e=[];return i.traverse(t=>{t.isMesh&&t.material.userData.u&&t.material.userData.u.uSw&&e.push(t.material.userData.u)}),i.userData.mats=e}function Nf(i,e,t,n,s,r){let o=.35+.5*Math.sin(Nn*.7+i.x*.1)*Math.sin(Nn*.31),c=Math.sin(n),u=Math.cos(n),h=i.sw3||={x:0,z:0,vx:0,vz:0},f=(.86*u-.51*c)*o*.8+(i.tr||0)*-.1,p=(.86*c+.51*u)*o*.8-t*.22-(i.ac||0)*.05,x=Math.min(s,.033);h.vx+=((f-h.x)*60-h.vx*7)*x,h.vz+=((p-h.z)*60-h.vz*7)*x,h.x+=h.vx*x,h.z+=h.vz*x;let v=-Math.min(1.3,Math.abs(h.z))*.1+(t>.5?Math.sin(i.an.ph*4*Math.PI)*.1*Math.min(1.6,t*.4):0);for(let g of z_(e))g.uSw.value.set(pn.clamp(h.x,-1.1,1.1)*r,v*r,pn.clamp(h.z,-1.3,1.1)*r),g.uFT.value=Nn}function e0(i,e){let t=Ze.key,n=Ze.jx+(t.KeyD||t.ArrowRight?1:0)-(t.KeyA||t.ArrowLeft?1:0),s=Ze.jy+(t.KeyS||t.ArrowDown?1:0)-(t.KeyW||t.ArrowUp?1:0),r=Math.min(1,Math.hypot(n,s)),a=Ze.run||t.ShiftLeft,l=Cm(ce.x,ce.z,e,pn.smoothstep(-Ie.y(ce.x,ce.z),.25,3.2)*pn.lerp(.06,1,Ie.s(Ie.o,ce.x,ce.z))),o=Ie.y(ce.x,ce.z),c=l-o;ce.swim=c>1.25||ce.swim&&c>1.1;let u=ce.swim?1.5:(a?5.2:1.55)*(c>.25?pn.clamp(1.15-c*.55,.4,1):1),h=r>.12?Math.abs(ir(ce.a,Math.atan2(n,s)+Ze.yaw)):0,f=r>.12?u*(a?Math.max(.75,r):r)*(a?1-.55*pn.smoothstep(h,.5,2.2):1):0,p=ce.v;ce.v+=(f-ce.v)*Math.min(1,i*(f>ce.v?5:6.5));let x=ce.a;if(r>.12){let d=ir(ce.a,Math.atan2(n,s)+Ze.yaw),y=ce.swim?2.4:14/Math.max(1.4,ce.v);ce.a-=pn.clamp(d*(ce.v>3?6:8.5),-y,y)*i}_n.get("v")&&(ce.v=+_n.get("v"));let v=ce.x,g=ce.z;[ce.x,ce.z]=Bf(ce.x+Math.sin(ce.a)*ce.v*i,ce.z+Math.cos(ce.a)*ce.v*i,.28);let m=Math.max(Ie.y(ce.x,ce.z),ce.swim?l+Im(Ie,ce.x,ce.z,e)-.93:-99);ce.y+=(m-ce.y)*Math.min(1,i*14),i>0&&(ce.tr=(ce.tr||0)+(ir(ce.a,x)/i-(ce.tr||0))*Math.min(1,i*7),ce.ac=(ce.ac||0)+((ce.v-p)/i-(ce.ac||0))*Math.min(1,i*6)),Fi.position.set(ce.x,ce.y,ce.z),Fi.rotation.order="YXZ",Fi.rotation.y=ce.a,Fi.rotation.z=ce.swim?0:pn.clamp(-ce.tr*ce.v*.03,-.32,.32);let _=i>0?Math.min(ce.v,Math.hypot(ce.x-v,ce.z-g)/i+.15):ce.v,b=Math.sin(ce.a),M=Math.cos(ce.a),E=0,w=9;for(let d of[...Ui,...ws.L]){let y=Math.hypot(d.x-ce.x,d.z-ce.z);if(y<w){let I=ir(Math.atan2(d.x-ce.x,d.z-ce.z),ce.a);Math.abs(I)<1.7&&(w=y,E=I)}}if(ce.lk=(ce.lk||0)+(E-(ce.lk||0))*Math.min(1,i*3.5),ce.an.update(i,_<.16?0:_,ce.swim,{pos:ce,turn:ce.tr,acc:ce.ac,look:ce.lk,ground:(d,y)=>Ie.y(ce.x+d*M+y*b,ce.z+y*M-d*b)-ce.y,passo:(d,y,I)=>{let P=ce.x+y.x*M+(y.z+.06)*b,L=ce.z+(y.z+.06)*M-y.x*b;Qm(P,L)>.02?(ia(P,L,Math.min(1,.35+I*.13)),Pn.solta(P,.02,L,Math.min(26,5+I*5|0),.55+I*.28,b*I*.3,M*I*.3)):Es.poe(P,L,ce.a+(d==="L"?.12:-.12),Nn,0,.27)}}),Cf-=i,c>.28&&_>.25&&Cf<0&&(Cf=ce.swim?.34:.42,ia(ce.x+b*.25,ce.z+M*.25,ce.swim?.75:.5),ce.swim&&Pn.solta(ce.x+b*.75,ce.y+.9,ce.z+M*.75,7,.75,b*.5,M*.5)),Nf(ce,Fi,_,ce.a,i,1),!ta){ta=[];for(let d=0;d<6e4&&ta.length<160;d++){let y=tt(d,611)*240,I=tt(d,613)*150,P=Ie.y(y,I);if(P>-.02&&P<.03&&Ie.s(Ie.rio,y,I)>.8){let z=Ie.y(y-.6,I)-Ie.y(y+.6,I),B=Ie.y(y,I-.6)-Ie.y(y,I+.6),O=Math.hypot(z,B)||1,G=y-z/O*.66,W=I-B/O*.66;mi.some(V=>Math.hypot(V[0]-G,V[1]-W)<V[2]+1)||ta.push([G,W,Math.atan2(z,B)])}}}for(let d of Ui){let y=ce.x-d.x,I=ce.z-d.z,P=Math.hypot(y,I),L=d.a,z=d.v;if(d.t-=i,P<3.4&&d.tv<5)d.medoP=1.8,d.tv=7.4,d.act="pe",d.goal=null,d.ta=Math.atan2(-y,-I)+(tt(e*9,d.id)-.5)*.9,d.t=2.2+tt(e,d.id)*1.5;else if(d.medoP>0)d.medoP-=i;else if(!ws.lobo(d,i,e)){if(d.goal){let j=d.goal[0]-d.x,k=d.goal[1]-d.z,K=Math.hypot(j,k);K<.18||d.t<-40?(d.tv=0,d.ta=d.goal[2],d.a=Wm(d.a,d.ta,Math.min(1,i*2.4)),(Math.abs(ir(d.ta,d.a))<.2||d.t<-40)&&(d.act="bebe",d.t=7+tt(e,d.id)*4,d.goal=null)):(d.ta=Math.atan2(j,k),d.tv=K>7?3.1:Math.min(1.15,.3+K*.6))}else if(d.t<=0){let j=tt(e*97,d.id*7),k=tt(e*53,d.id*3+1),K=Math.hypot(d.hx-d.x,d.hz-d.z);if(d.act==="uiva")d.act="senta",d.t=4+j*4;else if(j<.44){if(d.tv=0,d.act=k<.28?"pe":k<.5?"senta":k<.72?"fareja":k<.84?"uiva":"deita",d.t={pe:4,senta:9,fareja:5,uiva:6,deita:16}[d.act]*(.7+j),d.act==="uiva")for(let oe of Ui)oe!==d&&!oe.goal&&oe.tv<3.5&&Math.hypot(oe.x-d.x,oe.z-d.z)<45&&(oe.tv=0,oe.act="senta",oe.t=1+tt(oe.id,e*11)*2,oe.eco=1)}else if(j<.58){let oe=null,de=70;for(let Re of ta){if(!$m(d.x,d.z,Re[0],Re[1]))continue;let ee=Math.hypot(Re[0]-d.x,Re[1]-d.z)+tt(Re[0]*9,e*7)*14;ee<de&&!Ui.some(te=>te!==d&&Math.hypot(te.x-Re[0],te.z-Re[1])<2.4)&&(de=ee,oe=Re)}d.act="pe",d.goal=oe,d.t=oe?0:1}else d.act="pe",d.tv=j>.95?7:j>.76?3.1:1.15,d.t=3+k*6,d.ta=K>16?Math.atan2(d.hx-d.x,d.hz-d.z):d.a+(k-.5)*3;d.eco&&d.act!=="uiva"&&(d.eco=0,d.tv=0,d.goal=null,d.act="uiva",d.t=5)}}if(_n.get("wv")&&(d.tv=+_n.get("wv")),_n.get("wa")&&(d.tv=0,d.goal=null,d.act=_n.get("wa")),d.an.act=d.act||"pe",d.an.baixo=d.caca&&d.baixo,d.tv>0&&!d.goal){let j=0;for(let k of[0,.45,-.45,.9,-.9,1.5,-1.5,2.2,-2.2,3]){let K=d.ta+k,oe=d.v>3?1.7:1,de=Math.sin(K),Re=Math.cos(K);if(Ie.y(d.x+de*1.2,d.z+Re*1.2)>.05&&Ie.y(d.x+de*2.7*oe,d.z+Re*2.7*oe)>.05){k&&(d.ta=K,d.t=Math.max(d.t,.8)),j=1;break}}j||(d.ta=d.a+2,Ie.y(d.x,d.z)<.05&&(d.ta=Math.atan2(Ie.y(d.x+1.5,d.z)-Ie.y(d.x-1.5,d.z),Ie.y(d.x,d.z+1.5)-Ie.y(d.x,d.z-1.5)),d.tv=Math.max(d.tv,1.15)))}let B=Math.abs(d.an.P.dy)>.1&&d.v<.5,O=B?0:d.tv;d.v+=(O-d.v)*Math.min(1,i*(O>d.v?2.4:3.6)),O>.1&&(d.a=Wm(d.a,d.ta,Math.min(1,i*(d.v>3.5?3:2)))),[d.x,d.z]=Bf(d.x+Math.sin(d.a)*d.v*i,d.z+Math.cos(d.a)*d.v*i,.4),d.y=Math.max(Ie.y(d.x,d.z),-.46),d.g.position.set(d.x,d.y,d.z),d.g.rotation.order="YXZ",d.g.rotation.y=d.a,i>0&&(d.tr=(d.tr||0)+(ir(d.a,L)/i-(d.tr||0))*Math.min(1,i*6),d.ac=(d.ac||0)+((d.v-z)/i-(d.ac||0))*Math.min(1,i*5)),d.g.rotation.z=pn.clamp(-d.tr*d.v*.02,-.22,.22);let G=Math.sin(d.a),W=Math.cos(d.a),V=Math.hypot(d.x-lt.position.x,d.z-lt.position.z);if(d.g.visible=V<110&&(V<12||(gi.center.set(d.x,d.y+.5,d.z),gi.radius=2,na.intersectsSphere(gi))),d.g.visible){let j=0;P<12&&(j=pn.clamp(ir(Math.atan2(y,I),d.a),-1,1)),d.lk=(d.lk||0)+(j-(d.lk||0))*Math.min(1,i*3),d.an.update(i,d.v<.12?0:d.v/d.s,(k,K)=>(Ie.y(d.x+(k*W+K*G)*d.s,d.z+(K*W-k*G)*d.s)-d.y)/d.s,d.lk,d.tr,V<26?(k,K,oe)=>{let de=d.x+k*W+K*G,Re=d.z+K*W-k*G;Qm(de,Re)>.02?(ia(de,Re,.4),Pn.solta(de,.02,Re,4+oe|0,.5+oe*.15)):Es.poe(de,Re,d.a,Nn,1,.105)}:null),d.act==="bebe"&&V<30&&(d.rb=(d.rb||0)-i,d.rb<0&&d.an.P.nk>1&&(d.rb=.75,ia(d.x+G*.8,d.z+W*.8,.22))),V<40&&Nf(d,d.g,d.v,d.a,i,.55),d.g.traverse(k=>{k.userData.base&&oh(k,V)})}}ws.fc=zf,ws.passo(i,e),Pn.up(i),Df.up(e),Es.u.uT.value=Nn}var mo=new F,Ff=new F,Uf=!0;function H_(i){let e=ce.swim?1.25:1.42;mo.lerp(Ff.set(ce.x,ce.y+e,ce.z),Uf?1:Math.min(1,i*12));let t=Math.sin(Ze.pit),n=Math.cos(Ze.pit),s=Ze.dist,r=lt.position;for(let f=0;f<6&&(r.set(mo.x-0+Math.sin(Ze.yaw)*n*s,mo.y+t*s,mo.z+Math.cos(Ze.yaw)*n*s),!(r.y>Math.max(Ie.y(r.x,r.z),0)+.28));f++)s*=.82;if(r.y=Math.max(r.y,Math.max(Ie.y(r.x,r.z),0)+.28),Uf=!1,lt.lookAt(mo),window.__d.camSet){let f=window.__d.camSet;lt.position.set(f[0],f[1],f[2]),lt.lookAt(f[3],f[4],f[5])}lt.updateMatrixWorld(),Tt.uSunV.value.copy(bs).transformDirection(lt.matrixWorldInverse),ah.userData.u.uC.value.set(ce.x,0,ce.z),ls.material.uniforms.uC.value.copy(lt.position).addScaledVector(Ff.set(-Math.sin(Ze.yaw),0,-Math.cos(Ze.yaw)),5);let a=at.shR*2/at.sh,l=new F(ce.x,ce.y,ce.z).addScaledVector(new F(-Math.sin(Ze.yaw),0,-Math.cos(Ze.yaw)),at.shR*.45),o=hn.shadow.camera;hn.target.position.copy(l),hn.position.copy(l).addScaledVector(bs,70);let c=new We().lookAt(hn.position,hn.target.position,o.up),u=c.clone().invert(),h=l.clone().applyMatrix4(u);h.x=Math.round(h.x/a)*a,h.y=Math.round(h.y/a)*a,h.applyMatrix4(c),hn.position.add(h.clone().sub(l)),hn.target.position.copy(h),hn.target.updateMatrixWorld(),as.uShC.value.set(l.x,l.z,at.shR,0),as.uLT.value=Nn,Tt.uCamD.value=Ze.dist>9?0:s,Tt.uPl.value.set(ce.x,Ze.dist>9?0:1,ce.z)}var tn=new Yt,os=new nt,go=new On,Ym=new nt;function k_(){let i=ni.uniforms;tn.copy(lt,!1),tn.position.set(lt.position.x,-lt.position.y,lt.position.z);let e=new F;lt.getWorldDirection(e),e.y*=-1,tn.up.set(0,-1,0).applyQuaternion(lt.quaternion);let t=new F(0,1,0).applyQuaternion(lt.quaternion);tn.up.set(t.x,-t.y,t.z).multiplyScalar(1),tn.lookAt(e.add(tn.position)),tn.updateMatrixWorld(),tn.projectionMatrix.copy(lt.projectionMatrix),i.uPV.value.multiplyMatrices(tn.projectionMatrix,tn.matrixWorldInverse),go.setFromNormalAndCoplanarPoint(new F(0,1,0),new F(0,.02,0)).applyMatrix4(tn.matrixWorldInverse),os.set(go.normal.x,go.normal.y,go.normal.z,go.constant);let n=tn.projectionMatrix.elements;Ym.set((Math.sign(os.x)+n[8])/n[0],(Math.sign(os.y)+n[9])/n[5],-1,(1+n[10])/n[14]),os.multiplyScalar(2/os.dot(Ym)),n[2]=os.x,n[6]=os.y,n[10]=os.z+1-.002,n[14]=os.w,tn.projectionMatrixInverse.copy(tn.projectionMatrix).invert();let s=[ea,Ss.m,...Qn.w,Qn.ring,Pn.m,ls,ah,Es.m],r=s.map(u=>u.visible);s.forEach(u=>{u.visible=!1});let a=bt.background,l=rt.shadowMap.autoUpdate;bt.background=null,rt.shadowMap.autoUpdate=!1;let o=new ze;rt.getClearColor(o);let c=rt.getClearAlpha();rt.setClearColor(0,0),rt.setRenderTarget(rr),rt.clear(),rt.render(bt,tn),rt.setRenderTarget(null),rt.setClearColor(o,c),bt.background=a,rt.shadowMap.autoUpdate=l,s.forEach((u,h)=>{u.visible=r[h]}),i.tR.value=rr.texture}var Nn=_n.get("t")?+_n.get("t"):0,Pf=0,xo=0,Of=0,vo=0,If=0,zf=0;function Gf(i){let e=Math.min(.05,Math.max(.001,Pf?(i-Pf)/1e3:.016));Pf=i,Nn+=e,Tt.uT.value=Nn,e0(e,Nn),H_(e);let t=lt.position;Math.abs(t.x-sr[0])+Math.abs(t.z-sr[1])+Math.abs(Ze.yaw-sr[2])*8+Math.abs(Ze.pit-sr[3])*6>.5&&(ch(),sr=[t.x,t.z,Ze.yaw,Ze.pit]),rt.info.reset(),rt.shadowMap.autoUpdate=!1;let s=zf++%2===0,r=ni.uniforms,a=rr&&lh.perto;if(rt.shadowMap.needsUpdate=!1,a&&(!s||r.uRefl.value<=0)&&k_(),r.uRefl.value=a?Math.min(1,r.uRefl.value+(zf<4?1:.05)):0,rt.shadowMap.needsUpdate=s,!at.pos){lt.layers.set(0),rt.render(bt,lt);return}lt.layers.set(0),rt.setRenderTarget(ti.A),rt.autoClear=!0,rt.render(bt,lt),ti.copy();let l=bt.background,o=ni.uniforms;o.tC.value=ti.A.texture,o.tD.value=ti.A.depthTexture,o.uNF.value.set(lt.near,lt.far),Pn.u.tD.value=ls.material.uniforms.tD.value=ti.A.depthTexture,bt.background=null,bt.matrixWorldAutoUpdate=!1,rt.shadowMap.needsUpdate=!1,rt.autoClear=!1,lt.layers.set(2),rt.setRenderTarget(ti.B),rt.render(bt,lt),lt.layers.set(0),bt.background=l,bt.matrixWorldAutoUpdate=!0,rt.autoClear=!0,yo.copy(bs).multiplyScalar(900).add(lt.position).project(lt);let c=lt.getWorldDirection(Ff).dot(bs),u=at.ray&&c>.1?pn.smoothstep(1.9-Math.max(Math.abs(yo.x),Math.abs(yo.y)),0,1.1)*1.15:0;qm.set(yo.x*.5+.5,yo.y*.5+.5),ti.finish(qm,u,rt.toneMappingExposure),rt.setRenderTarget(null)}var yo=new F,qm=new Ue;function G_(){let i=[Fi,...Ui.map(t=>t.g),...ws.L.map(t=>t.g)];i.forEach(t=>{t.visible=!1});let e=[];for(let t of bo){let n=t.sh||t.lod[0].filter(s=>s.castShadow);for(let s of n)e.push([s,s.count,s.visible]),t.list.forEach((r,a)=>s.setMatrixAt(a,r.m)),s.count=t.list.length,s.visible=!0,s.instanceMatrix.needsUpdate=!0}return()=>{i.forEach(t=>{t.visible=!0}),sr[0]=1e9}}var rh=1,th=0,nh=0,ih=0,t0=0;function So(i){t0||requestAnimationFrame(So);let e=i-(So.p??i-16);if(e<10)return;So.p=i;let t=performance.now();if(Gf(i),ih+=performance.now()-t,e>400||document.hidden){xo=vo=ih=0;return}if(xo+=e,vo++,xo<700)return;let n=xo/vo,s=ih/vo;if(Of=Math.round(1e3/n),xo=vo=ih=0,cn("fps").textContent=Of+" qps"+(Xn<.99?" \xB7 "+Math.round(Xn*100)+"%":""),!_n.get("fix"))if(n>20.5){if(nh=0,++If<2)return;If=0,th&&i-th<9e3&&(rh=Math.max(.5,Xn-.05)),th=0,Xn>(Mn?.56:.71)&&s<n*.75?(Xn=Math.max(Mn?.55:.7,Xn*pn.clamp(Math.sqrt(17.5/n),.8,.94)),ar.set("ilha3d_r"+Mn,Xn.toFixed(2)),Eo()):Mn>0&&n>31&&kf(Mn-1)}else If=0,n<17.6&&Xn<rh-.01?++nh>9&&(nh=0,Xn=Math.min(rh,Xn+.06),th=i,ar.set("ilha3d_r"+Mn,Xn.toFixed(2)),Eo()):nh=0}window.__d={U:Tt,LU:as,get resp(){return Pn},get peg(){return Es},anel:ia,solids:mi,sim:(i,e=.04)=>{for(let t=0;t<i;t++)Nn+=e,e0(e,Nn);Uf=!0,sr[0]=1e9},sets:bo,get chunks(){return Qn},C:Ze,get P(){return ce},get W(){return Ui},get F(){return ws},R:rt,ter:Ie,frame:Gf,scene:bt,cam:lt,setQ:kf,place:ch,loop:i=>{t0=1,So(i)},get fps(){return Of},get gr(){return Ss},get pos(){return ti},vis:lh};})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
