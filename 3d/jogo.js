(()=>{var _p=0,du=1,wp=2;var ir=1,Sp=2,qr=3,Hi=0,yn=1,Tt=2,sr=0,Jr=1,ds=2,pu=3,$o=4,Wl=5;var rr=100,Ep=101,bp=102,Tp=103,Rp=104,Cp=200,ea=201,Pp=202,Ip=203,mu=204,Kr=205,Dp=206,Bp=207,Lp=208,Fp=209,Np=210,Up=211,Hp=212,zp=213,Op=214,Al=0,yl=1,Ml=2,Ir=3,_l=4,wl=5,Sl=6,El=7,Xl=0,kp=1,Vp=2,zi=0,gu=1,vu=2,xu=3,ta=4,Au=5,yu=6,Mu=7,tu="attached",Gp="detached",_u=300,ps=301,Cs=302,Ps=303,na=304,qn=1e3,Tn=1001,Dr=1002,Bt=1003,Zr=1004;var ia=1005;var Ct=1006,Ql=1007;var Zn=1008;var Rn=1009,wu=1010,Su=1011,jr=1012,Yl=1013,jn=1014,gn=1015,jt=1016,ql=1017,Jl=1018,or=1020,Eu=35902,sa=35899,bu=1021,ra=1022,kn=1023,Bi=1026,Oi=1027,ar=1028,Kl=1029,Is=1030,Zl=1031;var jl=1033,oa=33776,aa=33777,la=33778,ca=33779,$l=35840,ec=35841,tc=35842,nc=35843,ic=36196,sc=37492,rc=37496,oc=37488,ac=37489,ha=37490,lc=37491,cc=37808,hc=37809,uc=37810,fc=37811,dc=37812,pc=37813,mc=37814,gc=37815,vc=37816,xc=37817,Ac=37818,yc=37819,Mc=37820,_c=37821,wc=36492,Sc=36494,Ec=36495,bc=36283,Tc=36284,ua=36285,Rc=36286;var Xs=2300,Qs=2301,vl=2302,nu=2303,iu=2400,su=2401,ru=2402,Wp=2500;var Tu=0,fa=1,$r=2,Xp=3200;var da=0,Qp=1,_i="",Zt="srgb",xn="srgb-linear",Po="linear",Pt="srgb";var xl=7680;var Yp=519,qp=512,Jp=513,Kp=514,Ru=515,Zp=516,jp=517,Cu=518,Pu=519,Iu=35044,eo=35048;var Du="300 es",ii=2e3,Br=2001;function K0(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var Z0={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Z0.Float16Array=Float16Array);function j0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Lr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function $p(){let i=Lr("canvas");return i.style.display="block",i}var Bd={},Fr=null;function Io(...i){let e="THREE."+i.shift();Fr?Fr("log",e,...i):console.log(e,...i)}function em(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ge(...i){i=em(i);let e="THREE."+i.shift();if(Fr)Fr("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Je(...i){i=em(i);let e="THREE."+i.shift();if(Fr)Fr("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function si(...i){let e=i.join(" ");e in Bd||(Bd[e]=!0,Ge(...i))}function tm(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var nm={[Al]:Al,[Ml]:Sl,[_l]:_l,[Ir]:wl,[yl]:yl,[Sl]:Ml,[El]:El,[wl]:Ir},Li=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},En=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ld=1234567,Ro=Math.PI/180,Ys=180/Math.PI;function ki(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(En[i&255]+En[i>>8&255]+En[i>>16&255]+En[i>>24&255]+"-"+En[e&255]+En[e>>8&255]+"-"+En[e>>16&15|64]+En[e>>24&255]+"-"+En[t&63|128]+En[t>>8&255]+"-"+En[t>>16&255]+En[t>>24&255]+En[n&255]+En[n>>8&255]+En[n>>16&255]+En[n>>24&255]).toLowerCase()}function gt(i,e,t){return Math.max(e,Math.min(t,i))}function Bu(i,e){return(i%e+e)%e}function $0(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function eg(i,e,t){return i!==e?(t-i)/(e-i):0}function Co(i,e,t){return(1-t)*i+t*e}function tg(i,e,t,n){return Co(i,e,1-Math.exp(-t*n))}function ng(i,e=1){return e-Math.abs(Bu(i,e*2)-e)}function ig(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function sg(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function rg(i,e){return i+Math.floor(Math.random()*(e-i+1))}function og(i,e){return i+Math.random()*(e-i)}function ag(i){return i*(.5-Math.random())}function lg(i){i!==void 0&&(Ld=i);let e=Ld+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function cg(i){return i*Ro}function hg(i){return i*Ys}function ug(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function fg(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function pa(i){return Math.pow(2,Math.floor(Math.log2(i)))}function dg(i,e,t,n,s){let r=Math.cos,o=Math.sin,l=r(t/2),a=o(t/2),c=r((e+n)/2),u=o((e+n)/2),h=r((e-n)/2),f=o((e-n)/2),p=r((n-e)/2),v=o((n-e)/2);switch(s){case"XYX":i.set(l*u,a*h,a*f,l*c);break;case"YZY":i.set(a*f,l*u,a*h,l*c);break;case"ZXZ":i.set(a*h,a*f,l*u,l*c);break;case"XZX":i.set(l*u,a*v,a*p,l*c);break;case"YXY":i.set(a*p,l*u,a*v,l*c);break;case"ZYZ":i.set(a*v,a*p,l*u,l*c);break;default:Ge("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Cc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Lu(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Cc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Fu(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Cc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Xt={DEG2RAD:Ro,RAD2DEG:Ys,generateUUID:ki,clamp:gt,euclideanModulo:Bu,mapLinear:$0,inverseLerp:eg,lerp:Co,damp:tg,pingpong:ng,smoothstep:ig,smootherstep:sg,randInt:rg,randFloat:og,randFloatSpread:ag,seededRandom:lg,degToRad:cg,radToDeg:hg,isPowerOfTwo:ug,ceilPowerOfTwo:fg,floorPowerOfTwo:pa,setQuaternionFromProperEuler:dg,normalize:Fu,denormalize:Lu},Le=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=gt(this.x,e.x,t.x),this.y=gt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=gt(this.x,e,t),this.y=gt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(gt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(gt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},lt=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,l){let a=n[s+0],c=n[s+1],u=n[s+2],h=n[s+3],f=r[o+0],p=r[o+1],v=r[o+2],x=r[o+3];if(h!==x||a!==f||c!==p||u!==v){let m=a*f+c*p+u*v+h*x;m<0&&(f=-f,p=-p,v=-v,x=-x,m=-m);let g=1-l;if(m<.9995){let y=Math.acos(m),R=Math.sin(y);g=Math.sin(g*y)/R,l=Math.sin(l*y)/R,a=a*g+f*l,c=c*g+p*l,u=u*g+v*l,h=h*g+x*l}else{a=a*g+f*l,c=c*g+p*l,u=u*g+v*l,h=h*g+x*l;let y=1/Math.sqrt(a*a+c*c+u*u+h*h);a*=y,c*=y,u*=y,h*=y}}e[t]=a,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,r,o){let l=n[s],a=n[s+1],c=n[s+2],u=n[s+3],h=r[o],f=r[o+1],p=r[o+2],v=r[o+3];return e[t]=l*v+u*h+a*p-c*f,e[t+1]=a*v+u*f+c*h-l*p,e[t+2]=c*v+u*p+l*f-a*h,e[t+3]=u*v-l*h-a*f-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,l=Math.cos,a=Math.sin,c=l(n/2),u=l(s/2),h=l(r/2),f=a(n/2),p=a(s/2),v=a(r/2);switch(o){case"XYZ":this._x=f*u*h+c*p*v,this._y=c*p*h-f*u*v,this._z=c*u*v+f*p*h,this._w=c*u*h-f*p*v;break;case"YXZ":this._x=f*u*h+c*p*v,this._y=c*p*h-f*u*v,this._z=c*u*v-f*p*h,this._w=c*u*h+f*p*v;break;case"ZXY":this._x=f*u*h-c*p*v,this._y=c*p*h+f*u*v,this._z=c*u*v+f*p*h,this._w=c*u*h-f*p*v;break;case"ZYX":this._x=f*u*h-c*p*v,this._y=c*p*h+f*u*v,this._z=c*u*v-f*p*h,this._w=c*u*h+f*p*v;break;case"YZX":this._x=f*u*h+c*p*v,this._y=c*p*h+f*u*v,this._z=c*u*v-f*p*h,this._w=c*u*h-f*p*v;break;case"XZY":this._x=f*u*h-c*p*v,this._y=c*p*h-f*u*v,this._z=c*u*v+f*p*h,this._w=c*u*h+f*p*v;break;default:Ge("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],l=t[5],a=t[9],c=t[2],u=t[6],h=t[10],f=n+l+h;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(u-a)*p,this._y=(r-c)*p,this._z=(o-s)*p}else if(n>l&&n>h){let p=2*Math.sqrt(1+n-l-h);this._w=(u-a)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+c)/p}else if(l>h){let p=2*Math.sqrt(1+l-n-h);this._w=(r-c)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(a+u)/p}else{let p=2*Math.sqrt(1+h-n-l);this._w=(o-s)/p,this._x=(r+c)/p,this._y=(a+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(gt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,l=t._x,a=t._y,c=t._z,u=t._w;return this._x=n*u+o*l+s*c-r*a,this._y=s*u+o*a+r*l-n*c,this._z=r*u+o*c+n*a-s*l,this._w=o*u-n*l-s*a-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,l=this.dot(e);l<0&&(n=-n,s=-s,r=-r,o=-o,l=-l);let a=1-t;if(l<.9995){let c=Math.acos(l),u=Math.sin(c);a=Math.sin(a*c)/u,t=Math.sin(t*c)/u,this._x=this._x*a+n*t,this._y=this._y*a+s*t,this._z=this._z*a+r*t,this._w=this._w*a+o*t,this._onChangeCallback()}else this._x=this._x*a+n*t,this._y=this._y*a+s*t,this._z=this._z*a+r*t,this._w=this._w*a+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},N=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Fd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Fd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,l=e.z,a=e.w,c=2*(o*s-l*n),u=2*(l*t-r*s),h=2*(r*n-o*t);return this.x=t+a*c+o*h-l*u,this.y=n+a*u+l*c-r*h,this.z=s+a*h+r*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=gt(this.x,e.x,t.x),this.y=gt(this.y,e.y,t.y),this.z=gt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=gt(this.x,e,t),this.y=gt(this.y,e,t),this.z=gt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(gt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,l=t.y,a=t.z;return this.x=s*a-r*l,this.y=r*o-n*a,this.z=n*l-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ch.copy(this).projectOnVector(e),this.sub(Ch)}reflect(e){return this.sub(Ch.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(gt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ch=new N,Fd=new lt,tt=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,o,l,a,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,l,a,c)}set(e,t,n,s,r,o,l,a,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=l,u[3]=t,u[4]=r,u[5]=a,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],l=n[3],a=n[6],c=n[1],u=n[4],h=n[7],f=n[2],p=n[5],v=n[8],x=s[0],m=s[3],g=s[6],y=s[1],R=s[4],_=s[7],T=s[2],w=s[5],d=s[8];return r[0]=o*x+l*y+a*T,r[3]=o*m+l*R+a*w,r[6]=o*g+l*_+a*d,r[1]=c*x+u*y+h*T,r[4]=c*m+u*R+h*w,r[7]=c*g+u*_+h*d,r[2]=f*x+p*y+v*T,r[5]=f*m+p*R+v*w,r[8]=f*g+p*_+v*d,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],l=e[5],a=e[6],c=e[7],u=e[8];return t*o*u-t*l*c-n*r*u+n*l*a+s*r*c-s*o*a}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],l=e[5],a=e[6],c=e[7],u=e[8],h=u*o-l*c,f=l*a-u*r,p=c*r-o*a,v=t*h+n*f+s*p;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/v;return e[0]=h*x,e[1]=(s*c-u*n)*x,e[2]=(l*n-s*o)*x,e[3]=f*x,e[4]=(u*t-s*a)*x,e[5]=(s*r-l*t)*x,e[6]=p*x,e[7]=(n*a-c*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,l){let a=Math.cos(r),c=Math.sin(r);return this.set(n*a,n*c,-n*(a*o+c*l)+o+e,-s*c,s*a,-s*(-c*o+a*l)+l+t,0,0,1),this}scale(e,t){return si("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ph.makeScale(e,t)),this}rotate(e){return si("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ph.makeRotation(-e)),this}translate(e,t){return si("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ph.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Ph=new tt,Nd=new tt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ud=new tt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function pg(){let i={enabled:!0,workingColorSpace:xn,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Pt&&(s.r=is(s.r),s.g=is(s.g),s.b=is(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Pt&&(s.r=Pr(s.r),s.g=Pr(s.g),s.b=Pr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===_i?Po:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[xn]:{primaries:e,whitePoint:n,transfer:Po,toXYZ:Nd,fromXYZ:Ud,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Zt},outputColorSpaceConfig:{drawingBufferColorSpace:Zt}},[Zt]:{primaries:e,whitePoint:n,transfer:Pt,toXYZ:Nd,fromXYZ:Ud,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Zt}}}),i}var mt=pg();function is(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Pr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var gr,bl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{gr===void 0&&(gr=Lr("canvas")),gr.width=e.width,gr.height=e.height;let s=gr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=gr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Lr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=is(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(is(t[n]/255)*255):t[n]=is(t[n]);return{data:t,width:e.width,height:e.height}}else return Ge("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},mg=0,Nr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:mg++}),this.uuid=ki(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,l=s.length;o<l;o++)s[o].isDataTexture?r.push(Ih(s[o].image)):r.push(Ih(s[o]))}else r=Ih(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Ih(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?bl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ge("Texture: Unable to serialize Texture."),{})}var gg=0,Dh=new N,ln=class i extends Li{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Tn,s=Tn,r=Ct,o=Zn,l=kn,a=Rn,c=i.DEFAULT_ANISOTROPY,u=_i){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:gg++}),this.uuid=ki(),this.name="",this.source=new Nr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=l,this.internalFormat=null,this.type=a,this.offset=new Le(0,0),this.repeat=new Le(1,1),this.center=new Le(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new tt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Dh).x}get height(){return this.source.getSize(Dh).y}get depth(){return this.source.getSize(Dh).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ge(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ge(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==_u)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case qn:e.x=e.x-Math.floor(e.x);break;case Tn:e.x=e.x<0?0:1;break;case Dr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case qn:e.y=e.y-Math.floor(e.y);break;case Tn:e.y=e.y<0?0:1;break;case Dr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};ln.DEFAULT_IMAGE=null;ln.DEFAULT_MAPPING=_u;ln.DEFAULT_ANISOTROPY=1;var nt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=gt(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,a=e.elements,c=a[0],u=a[4],h=a[8],f=a[1],p=a[5],v=a[9],x=a[2],m=a[6],g=a[10];if(Math.abs(u-f)<.01&&Math.abs(h-x)<.01&&Math.abs(v-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+x)<.1&&Math.abs(v+m)<.1&&Math.abs(c+p+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let R=(c+1)/2,_=(p+1)/2,T=(g+1)/2,w=(u+f)/4,d=(h+x)/4,M=(v+m)/4;return R>_&&R>T?R<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(R),s=w/n,r=d/n):_>T?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=w/s,r=M/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=d/r,s=M/r),this.set(n,s,r,t),this}let y=Math.sqrt((m-v)*(m-v)+(h-x)*(h-x)+(f-u)*(f-u));return Math.abs(y)<.001&&(y=1),this.x=(m-v)/y,this.y=(h-x)/y,this.z=(f-u)/y,this.w=Math.acos((c+p+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=gt(this.x,e.x,t.x),this.y=gt(this.y,e.y,t.y),this.z=gt(this.z,e.z,t.z),this.w=gt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=gt(this.x,e,t),this.y=gt(this.y,e,t),this.z=gt(this.z,e,t),this.w=gt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(gt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Tl=class extends Li{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ct,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new nt(0,0,e,t),this.scissorTest=!1,this.viewport=new nt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new ln({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Ct,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let l=this.textures[r],a=l.images?l.images[0]:l.image;a.width=e,a.height=t,a.depth=n,l.isData3DTexture!==!0&&(l.isArrayTexture=a.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Nr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},nn=class extends Tl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Do=class extends ln{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Bt,this.minFilter=Bt,this.wrapR=Tn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Rl=class extends ln{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Bt,this.minFilter=Bt,this.wrapR=Tn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var ke=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,o,l,a,c,u,h,f,p,v,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,l,a,c,u,h,f,p,v,x,m)}set(e,t,n,s,r,o,l,a,c,u,h,f,p,v,x,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=l,g[13]=a,g[2]=c,g[6]=u,g[10]=h,g[14]=f,g[3]=p,g[7]=v,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/vr.setFromMatrixColumn(e,0).length(),r=1/vr.setFromMatrixColumn(e,1).length(),o=1/vr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),l=Math.sin(n),a=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let f=o*u,p=o*h,v=l*u,x=l*h;t[0]=a*u,t[4]=-a*h,t[8]=c,t[1]=p+v*c,t[5]=f-x*c,t[9]=-l*a,t[2]=x-f*c,t[6]=v+p*c,t[10]=o*a}else if(e.order==="YXZ"){let f=a*u,p=a*h,v=c*u,x=c*h;t[0]=f+x*l,t[4]=v*l-p,t[8]=o*c,t[1]=o*h,t[5]=o*u,t[9]=-l,t[2]=p*l-v,t[6]=x+f*l,t[10]=o*a}else if(e.order==="ZXY"){let f=a*u,p=a*h,v=c*u,x=c*h;t[0]=f-x*l,t[4]=-o*h,t[8]=v+p*l,t[1]=p+v*l,t[5]=o*u,t[9]=x-f*l,t[2]=-o*c,t[6]=l,t[10]=o*a}else if(e.order==="ZYX"){let f=o*u,p=o*h,v=l*u,x=l*h;t[0]=a*u,t[4]=v*c-p,t[8]=f*c+x,t[1]=a*h,t[5]=x*c+f,t[9]=p*c-v,t[2]=-c,t[6]=l*a,t[10]=o*a}else if(e.order==="YZX"){let f=o*a,p=o*c,v=l*a,x=l*c;t[0]=a*u,t[4]=x-f*h,t[8]=v*h+p,t[1]=h,t[5]=o*u,t[9]=-l*u,t[2]=-c*u,t[6]=p*h+v,t[10]=f-x*h}else if(e.order==="XZY"){let f=o*a,p=o*c,v=l*a,x=l*c;t[0]=a*u,t[4]=-h,t[8]=c*u,t[1]=f*h+x,t[5]=o*u,t[9]=p*h-v,t[2]=v*h-p,t[6]=l*u,t[10]=x*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(vg,e,xg)}lookAt(e,t,n){let s=this.elements;return Wn.subVectors(e,t),Wn.lengthSq()===0&&(Wn.z=1),Wn.normalize(),ws.crossVectors(n,Wn),ws.lengthSq()===0&&(Math.abs(n.z)===1?Wn.x+=1e-4:Wn.z+=1e-4,Wn.normalize(),ws.crossVectors(n,Wn)),ws.normalize(),ka.crossVectors(Wn,ws),s[0]=ws.x,s[4]=ka.x,s[8]=Wn.x,s[1]=ws.y,s[5]=ka.y,s[9]=Wn.y,s[2]=ws.z,s[6]=ka.z,s[10]=Wn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],l=n[4],a=n[8],c=n[12],u=n[1],h=n[5],f=n[9],p=n[13],v=n[2],x=n[6],m=n[10],g=n[14],y=n[3],R=n[7],_=n[11],T=n[15],w=s[0],d=s[4],M=s[8],I=s[12],P=s[1],L=s[5],H=s[9],D=s[13],U=s[2],k=s[6],W=s[10],G=s[14],ie=s[3],X=s[7],Z=s[11],he=s[15];return r[0]=o*w+l*P+a*U+c*ie,r[4]=o*d+l*L+a*k+c*X,r[8]=o*M+l*H+a*W+c*Z,r[12]=o*I+l*D+a*G+c*he,r[1]=u*w+h*P+f*U+p*ie,r[5]=u*d+h*L+f*k+p*X,r[9]=u*M+h*H+f*W+p*Z,r[13]=u*I+h*D+f*G+p*he,r[2]=v*w+x*P+m*U+g*ie,r[6]=v*d+x*L+m*k+g*X,r[10]=v*M+x*H+m*W+g*Z,r[14]=v*I+x*D+m*G+g*he,r[3]=y*w+R*P+_*U+T*ie,r[7]=y*d+R*L+_*k+T*X,r[11]=y*M+R*H+_*W+T*Z,r[15]=y*I+R*D+_*G+T*he,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],l=e[5],a=e[9],c=e[13],u=e[2],h=e[6],f=e[10],p=e[14],v=e[3],x=e[7],m=e[11],g=e[15],y=a*p-c*f,R=l*p-c*h,_=l*f-a*h,T=o*p-c*u,w=o*f-a*u,d=o*h-l*u;return t*(x*y-m*R+g*_)-n*(v*y-m*T+g*w)+s*(v*R-x*T+g*d)-r*(v*_-x*w+m*d)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],l=e[9],a=e[2],c=e[6],u=e[10];return t*(o*u-l*c)-n*(r*u-l*a)+s*(r*c-o*a)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],l=e[5],a=e[6],c=e[7],u=e[8],h=e[9],f=e[10],p=e[11],v=e[12],x=e[13],m=e[14],g=e[15],y=t*l-n*o,R=t*a-s*o,_=t*c-r*o,T=n*a-s*l,w=n*c-r*l,d=s*c-r*a,M=u*x-h*v,I=u*m-f*v,P=u*g-p*v,L=h*m-f*x,H=h*g-p*x,D=f*g-p*m,U=y*D-R*H+_*L+T*P-w*I+d*M;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/U;return e[0]=(l*D-a*H+c*L)*k,e[1]=(s*H-n*D-r*L)*k,e[2]=(x*d-m*w+g*T)*k,e[3]=(f*w-h*d-p*T)*k,e[4]=(a*P-o*D-c*I)*k,e[5]=(t*D-s*P+r*I)*k,e[6]=(m*_-v*d-g*R)*k,e[7]=(u*d-f*_+p*R)*k,e[8]=(o*H-l*P+c*M)*k,e[9]=(n*P-t*H-r*M)*k,e[10]=(v*w-x*_+g*y)*k,e[11]=(h*_-u*w-p*y)*k,e[12]=(l*I-o*L-a*M)*k,e[13]=(t*L-n*I+s*M)*k,e[14]=(x*R-v*T-m*y)*k,e[15]=(u*T-h*R+f*y)*k,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,l=e.y,a=e.z,c=r*o,u=r*l;return this.set(c*o+n,c*l-s*a,c*a+s*l,0,c*l+s*a,u*l+n,u*a-s*o,0,c*a-s*l,u*a+s*o,r*a*a+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,l=t._z,a=t._w,c=r+r,u=o+o,h=l+l,f=r*c,p=r*u,v=r*h,x=o*u,m=o*h,g=l*h,y=a*c,R=a*u,_=a*h,T=n.x,w=n.y,d=n.z;return s[0]=(1-(x+g))*T,s[1]=(p+_)*T,s[2]=(v-R)*T,s[3]=0,s[4]=(p-_)*w,s[5]=(1-(f+g))*w,s[6]=(m+y)*w,s[7]=0,s[8]=(v+R)*d,s[9]=(m-y)*d,s[10]=(1-(f+x))*d,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=vr.set(s[0],s[1],s[2]).length(),l=vr.set(s[4],s[5],s[6]).length(),a=vr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),gi.copy(this);let c=1/o,u=1/l,h=1/a;return gi.elements[0]*=c,gi.elements[1]*=c,gi.elements[2]*=c,gi.elements[4]*=u,gi.elements[5]*=u,gi.elements[6]*=u,gi.elements[8]*=h,gi.elements[9]*=h,gi.elements[10]*=h,t.setFromRotationMatrix(gi),n.x=o,n.y=l,n.z=a,this}makePerspective(e,t,n,s,r,o,l=ii,a=!1){let c=this.elements,u=2*r/(t-e),h=2*r/(n-s),f=(t+e)/(t-e),p=(n+s)/(n-s),v,x;if(a)v=r/(o-r),x=o*r/(o-r);else if(l===ii)v=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(l===Br)v=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=v,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,l=ii,a=!1){let c=this.elements,u=2/(t-e),h=2/(n-s),f=-(t+e)/(t-e),p=-(n+s)/(n-s),v,x;if(a)v=1/(o-r),x=o/(o-r);else if(l===ii)v=-2/(o-r),x=-(o+r)/(o-r);else if(l===Br)v=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=h,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=v,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},vr=new N,gi=new ke,vg=new N(0,0,0),xg=new N(1,1,1),ws=new N,ka=new N,Wn=new N,Hd=new ke,zd=new lt,ri=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],l=s[8],a=s[1],c=s[5],u=s[9],h=s[2],f=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(gt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-gt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(l,p),this._z=Math.atan2(a,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(gt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(a,r));break;case"ZYX":this._y=Math.asin(-gt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(a,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(gt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(l,p));break;case"XZY":this._z=Math.asin(-gt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:Ge("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Hd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Hd,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return zd.setFromEuler(this),this.setFromQuaternion(zd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ri.DEFAULT_ORDER="XYZ";var Bo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Ag=0,Od=new N,xr=new lt,Ki=new ke,Va=new N,xo=new N,yg=new N,Mg=new lt,kd=new N(1,0,0),Vd=new N(0,1,0),Gd=new N(0,0,1),Wd={type:"added"},_g={type:"removed"},Ar={type:"childadded",child:null},Bh={type:"childremoved",child:null},Lh=!0,Fh=!0,Vt=class i extends Li{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ag++}),this.uuid=ki(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new N,t=new ri,n=new lt,s=new N(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ke},normalMatrix:{value:new tt}}),this.matrix=new ke,this.matrixWorld=new ke,this.matrixAutoUpdate=Lh,this.matrixWorldAutoUpdate=Fh,this.matrixWorldNeedsUpdate=!1,this.layers=new Bo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return xr.setFromAxisAngle(e,t),this.quaternion.multiply(xr),this}rotateOnWorldAxis(e,t){return xr.setFromAxisAngle(e,t),this.quaternion.premultiply(xr),this}rotateX(e){return this.rotateOnAxis(kd,e)}rotateY(e){return this.rotateOnAxis(Vd,e)}rotateZ(e){return this.rotateOnAxis(Gd,e)}translateOnAxis(e,t){return Od.copy(e).applyQuaternion(this.quaternion),this.position.add(Od.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(kd,e)}translateY(e){return this.translateOnAxis(Vd,e)}translateZ(e){return this.translateOnAxis(Gd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ki.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Va.copy(e):Va.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),xo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ki.lookAt(xo,Va,this.up):Ki.lookAt(Va,xo,this.up),this.quaternion.setFromRotationMatrix(Ki),s&&(Ki.extractRotation(s.matrixWorld),xr.setFromRotationMatrix(Ki),this.quaternion.premultiply(xr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Je("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Wd),Ar.child=e,this.dispatchEvent(Ar),Ar.child=null):Je("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(_g),Bh.child=e,this.dispatchEvent(Bh),Bh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ki.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ki.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ki),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Wd),Ar.child=e,this.dispatchEvent(Ar),Ar.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xo,e,yg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xo,Mg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,l=r.length;o<l;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(l=>({...l})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(l,a){return l[a.uuid]===void 0&&(l[a.uuid]=a.toJSON(e)),a.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let a=l.shapes;if(Array.isArray(a))for(let c=0,u=a.length;c<u;c++){let h=a[c];r(e.shapes,h)}else r(e.shapes,a)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let a=0,c=this.material.length;a<c;a++)l.push(r(e.materials,this.material[a]));s.material=l}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){let a=this.animations[l];s.animations.push(r(e.animations,a))}}if(t){let l=o(e.geometries),a=o(e.materials),c=o(e.textures),u=o(e.images),h=o(e.shapes),f=o(e.skeletons),p=o(e.animations),v=o(e.nodes);l.length>0&&(n.geometries=l),a.length>0&&(n.materials=a),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),v.length>0&&(n.nodes=v)}return n.object=s,n;function o(l){let a=[];for(let c in l){let u=l[c];delete u.metadata,a.push(u)}return a}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return si('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Lh}static set DEFAULT_MATRIX_AUTO_UPDATE(e){si('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Lh=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return si('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Fh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){si('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Fh=e}};Vt.DEFAULT_UP=new N(0,1,0);var Yn=class extends Vt{constructor(){super(),this.isGroup=!0,this.type="Group"}},wg={type:"move"},Ur=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Yn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Yn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Yn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,l=this._targetRay,a=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,n),g=this._getHandJoint(c,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),p=.02,v=.005;c.inputState.pinching&&f>p+v?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=p-v&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else a!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,a.eventsEnabled&&a.dispatchEvent({type:"gripUpdated",data:e,target:this})));l!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(wg)))}return l!==null&&(l.visible=s!==null),a!==null&&(a.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Yn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},im={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},vi={h:0,s:0,l:0},Os={h:0,s:0,l:0};function Nh(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ne=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Zt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,mt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=mt.workingColorSpace){return this.r=e,this.g=t,this.b=n,mt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=mt.workingColorSpace){if(e=Bu(e,1),t=gt(t,0,1),n=gt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Nh(o,r,e+1/3),this.g=Nh(o,r,e),this.b=Nh(o,r,e-1/3)}return mt.colorSpaceToWorking(this,s),this}setStyle(e,t=Zt){function n(r){r!==void 0&&parseFloat(r)<1&&Ge("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],l=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ge("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);Ge("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Zt){let n=im[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ge("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=is(e.r),this.g=is(e.g),this.b=is(e.b),this}copyLinearToSRGB(e){return this.r=Pr(e.r),this.g=Pr(e.g),this.b=Pr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Zt){return mt.workingToColorSpace(bn.copy(this),e),Math.round(gt(bn.r*255,0,255))*65536+Math.round(gt(bn.g*255,0,255))*256+Math.round(gt(bn.b*255,0,255))}getHexString(e=Zt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=mt.workingColorSpace){mt.workingToColorSpace(bn.copy(this),t);let n=bn.r,s=bn.g,r=bn.b,o=Math.max(n,s,r),l=Math.min(n,s,r),a,c,u=(l+o)/2;if(l===o)a=0,c=0;else{let h=o-l;switch(c=u<=.5?h/(o+l):h/(2-o-l),o){case n:a=(s-r)/h+(s<r?6:0);break;case s:a=(r-n)/h+2;break;case r:a=(n-s)/h+4;break}a/=6}return e.h=a,e.s=c,e.l=u,e}getRGB(e,t=mt.workingColorSpace){return mt.workingToColorSpace(bn.copy(this),t),e.r=bn.r,e.g=bn.g,e.b=bn.b,e}getStyle(e=Zt){mt.workingToColorSpace(bn.copy(this),e);let t=bn.r,n=bn.g,s=bn.b;return e!==Zt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(vi),this.setHSL(vi.h+e,vi.s+t,vi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(vi),e.getHSL(Os),vi.s===0&&(vi.h=Os.h),Os.s===0&&(Os.h=vi.h);let n=Co(vi.h,Os.h,t),s=Co(vi.s,Os.s,t),r=Co(vi.l,Os.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},bn=new Ne;Ne.NAMES=im;var Lo=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ne(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var qs=class extends Vt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ri,this.environmentIntensity=1,this.environmentRotation=new ri,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},xi=new N,Zi=new N,Uh=new N,ji=new N,yr=new N,Mr=new N,Xd=new N,Hh=new N,zh=new N,Oh=new N,kh=new nt,Vh=new nt,Gh=new nt,Fo=class i{constructor(e=new N,t=new N,n=new N){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),xi.subVectors(e,t),s.cross(xi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){xi.subVectors(s,t),Zi.subVectors(n,t),Uh.subVectors(e,t);let o=xi.dot(xi),l=xi.dot(Zi),a=xi.dot(Uh),c=Zi.dot(Zi),u=Zi.dot(Uh),h=o*c-l*l;if(h===0)return r.set(0,0,0),null;let f=1/h,p=(c*a-l*u)*f,v=(o*u-l*a)*f;return r.set(1-p-v,v,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,ji)===null?!1:ji.x>=0&&ji.y>=0&&ji.x+ji.y<=1}static getInterpolation(e,t,n,s,r,o,l,a){return this.getBarycoord(e,t,n,s,ji)===null?(a.x=0,a.y=0,"z"in a&&(a.z=0),"w"in a&&(a.w=0),null):(a.setScalar(0),a.addScaledVector(r,ji.x),a.addScaledVector(o,ji.y),a.addScaledVector(l,ji.z),a)}static getInterpolatedAttribute(e,t,n,s,r,o){return kh.setScalar(0),Vh.setScalar(0),Gh.setScalar(0),kh.fromBufferAttribute(e,t),Vh.fromBufferAttribute(e,n),Gh.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(kh,r.x),o.addScaledVector(Vh,r.y),o.addScaledVector(Gh,r.z),o}static isFrontFacing(e,t,n,s){return xi.subVectors(n,t),Zi.subVectors(e,t),xi.cross(Zi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return xi.subVectors(this.c,this.b),Zi.subVectors(this.a,this.b),xi.cross(Zi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,l;yr.subVectors(s,n),Mr.subVectors(r,n),Hh.subVectors(e,n);let a=yr.dot(Hh),c=Mr.dot(Hh);if(a<=0&&c<=0)return t.copy(n);zh.subVectors(e,s);let u=yr.dot(zh),h=Mr.dot(zh);if(u>=0&&h<=u)return t.copy(s);let f=a*h-u*c;if(f<=0&&a>=0&&u<=0&&a-u>0)return o=a/(a-u),t.copy(n).addScaledVector(yr,o);Oh.subVectors(e,r);let p=yr.dot(Oh),v=Mr.dot(Oh);if(v>=0&&p<=v)return t.copy(r);let x=p*c-a*v;if(x<=0&&c>=0&&v<=0)return l=c/(c-v),t.copy(n).addScaledVector(Mr,l);let m=u*v-p*h;if(m<=0&&h-u>=0&&p-v>=0)return Xd.subVectors(r,s),l=(h-u)/(h-u+(p-v)),t.copy(s).addScaledVector(Xd,l);let g=1/(m+x+f);return o=x*g,l=f*g,t.copy(n).addScaledVector(yr,o).addScaledVector(Mr,l)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ln=class{constructor(e=new N(1/0,1/0,1/0),t=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Ai.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Ai.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Ai.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,l=r.count;o<l;o++)e.isMesh===!0?e.getVertexPosition(o,Ai):Ai.fromBufferAttribute(r,o),Ai.applyMatrix4(e.matrixWorld),this.expandByPoint(Ai);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ga.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ga.copy(n.boundingBox)),Ga.applyMatrix4(e.matrixWorld),this.union(Ga)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Ai),Ai.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Ao),Wa.subVectors(this.max,Ao),_r.subVectors(e.a,Ao),wr.subVectors(e.b,Ao),Sr.subVectors(e.c,Ao),!Wh(Sg,_r,wr,Sr,Wa)))return!1;Ss.subVectors(wr,_r),Es.subVectors(Sr,wr),ks.subVectors(_r,Sr);let t=[0,-Ss.z,Ss.y,0,-Es.z,Es.y,0,-ks.z,ks.y,Ss.z,0,-Ss.x,Es.z,0,-Es.x,ks.z,0,-ks.x,-Ss.y,Ss.x,0,-Es.y,Es.x,0,-ks.y,ks.x,0];return Wh(t,_r,wr,Sr,Wa)?(Xa.crossVectors(Ss,Es),t=[Xa.x,Xa.y,Xa.z],Wh(t,_r,wr,Sr,Wa)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ai).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ai).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:($i[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),$i[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),$i[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),$i[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),$i[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),$i[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),$i[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),$i[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints($i),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},$i=[new N,new N,new N,new N,new N,new N,new N,new N],Ai=new N,Ga=new Ln,_r=new N,wr=new N,Sr=new N,Ss=new N,Es=new N,ks=new N,Ao=new N,Wa=new N,Xa=new N,Vs=new N,Sg=[1,0,0,0,1,0,0,0,1];function Wh(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Vs.fromArray(i,r);let l=s.x*Math.abs(Vs.x)+s.y*Math.abs(Vs.y)+s.z*Math.abs(Vs.z),a=e.dot(Vs),c=t.dot(Vs),u=n.dot(Vs);if(Math.max(-Math.max(a,c,u),Math.min(a,c,u))>l)return!1}return!0}var en=new N,Qa=new Le,Eg=0,At=class extends Li{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Eg++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Iu,this.updateRanges=[],this.gpuType=gn,this.version=0,this._normalizationScale=e!==void 0?Cc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Qa.fromBufferAttribute(this,t),Qa.applyMatrix3(e),this.setXY(t,Qa.x,Qa.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)en.fromBufferAttribute(this,t),en.applyMatrix3(e),this.setXYZ(t,en.x,en.y,en.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)en.fromBufferAttribute(this,t),en.applyMatrix4(e),this.setXYZ(t,en.x,en.y,en.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)en.fromBufferAttribute(this,t),en.applyNormalMatrix(e),this.setXYZ(t,en.x,en.y,en.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)en.fromBufferAttribute(this,t),en.transformDirection(e),this.setXYZ(t,en.x,en.y,en.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Lu(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Fu(e,this.array)}};var Hr=class extends At{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var zr=class extends At{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Xe=class extends At{constructor(e,t,n){super(new Float32Array(e),t,n)}},bg=new Ln,yo=new N,Xh=new N,mn=class{constructor(e=new N,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):bg.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;yo.subVectors(e,this.center);let t=yo.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(yo,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Xh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(yo.copy(e.center).add(Xh)),this.expandByPoint(yo.copy(e.center).sub(Xh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Tg=0,ni=new ke,Qh=new Vt,Er=new N,Xn=new Ln,Mo=new Ln,Pi=new N,Ya=new N,qa=new N,rt=class i extends Li{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Tg++}),this.uuid=ki(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(K0(e)?zr:Hr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new tt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ni.makeRotationFromQuaternion(e),this.applyMatrix4(ni),this}rotateX(e){return ni.makeRotationX(e),this.applyMatrix4(ni),this}rotateY(e){return ni.makeRotationY(e),this.applyMatrix4(ni),this}rotateZ(e){return ni.makeRotationZ(e),this.applyMatrix4(ni),this}translate(e,t,n){return ni.makeTranslation(e,t,n),this.applyMatrix4(ni),this}scale(e,t,n){return ni.makeScale(e,t,n),this.applyMatrix4(ni),this}lookAt(e){return Qh.lookAt(e),Qh.updateMatrix(),this.applyMatrix4(Qh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Er).negate(),this.translate(Er.x,Er.y,Er.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Xe(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ge("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ln);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Je("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Xn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ya.addVectors(this.boundingBox.min,Xn.min),qa.addVectors(this.boundingBox.max,Xn.max),this.boundingBox.expandByPoint(Ya),this.boundingBox.expandByPoint(qa)):(this.boundingBox.expandByPoint(Xn.min),this.boundingBox.expandByPoint(Xn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Je('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new mn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Je("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(e){let n=this.boundingSphere.center;if(Xn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let l=t[r];Mo.setFromBufferAttribute(l),this.morphTargetsRelative?(Ya.addVectors(Xn.min,Mo.min),qa.addVectors(Xn.max,Mo.max),Xn.expandByPoint(Ya),Xn.expandByPoint(qa)):(Xn.expandByPoint(Mo.min),Xn.expandByPoint(Mo.max))}Xn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Pi.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Pi));if(t)for(let r=0,o=t.length;r<o;r++){let l=t[r],a=this.morphTargetsRelative;for(let c=0,u=l.count;c<u;c++)Pi.fromBufferAttribute(l,c),a&&(Er.fromBufferAttribute(e,c),Pi.add(Er)),s=Math.max(s,n.distanceToSquared(Pi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Je('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Je("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new At(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let l=[],a=[],c=new Uint8Array(n.count);for(let I=0;I<n.count;I++)l[I]=new N,a[I]=new N;let u=new N,h=new N,f=new N,p=new Le,v=new Le,x=new Le,m=new N,g=new N;function y(I,P,L){c[I]=c[P]=c[L]=1,u.fromBufferAttribute(n,I),h.fromBufferAttribute(n,P),f.fromBufferAttribute(n,L),p.fromBufferAttribute(r,I),v.fromBufferAttribute(r,P),x.fromBufferAttribute(r,L),h.sub(u),f.sub(u),v.sub(p),x.sub(p);let H=1/(v.x*x.y-x.x*v.y);isFinite(H)&&(m.copy(h).multiplyScalar(x.y).addScaledVector(f,-v.y).multiplyScalar(H),g.copy(f).multiplyScalar(v.x).addScaledVector(h,-x.x).multiplyScalar(H),l[I].add(m),l[P].add(m),l[L].add(m),a[I].add(g),a[P].add(g),a[L].add(g))}let R=this.groups;R.length===0&&(R=[{start:0,count:e.count}]);for(let I=0,P=R.length;I<P;++I){let L=R[I],H=L.start,D=L.count;for(let U=H,k=Math.min(e.count,H+D);U<k;U+=3)y(e.getX(U+0),e.getX(U+1),e.getX(U+2))}let _=new N,T=new N,w=new N,d=new N;function M(I){w.fromBufferAttribute(s,I),d.copy(w);let P=l[I];_.copy(P),_.sub(w.multiplyScalar(w.dot(P))).normalize(),_.lengthSq()===0&&(Math.abs(d.x)<.9?_.set(1,0,0):_.set(0,1,0),_.crossVectors(d,_).normalize()),T.crossVectors(d,P);let H=T.dot(a[I])<0?-1:1;o.setXYZW(I,_.x,_.y,_.z,H)}for(let I=0,P=n.count;I<P;++I)c[I]&&M(I);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new At(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);let s=new N,r=new N,o=new N,l=new N,a=new N,c=new N,u=new N,h=new N;if(e)for(let f=0,p=e.count;f<p;f+=3){let v=e.getX(f+0),x=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,v),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,m),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),l.fromBufferAttribute(n,v),a.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),l.add(u),a.add(u),c.add(u),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(x,a.x,a.y,a.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,p=t.count;f<p;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Pi.fromBufferAttribute(e,t),Pi.normalize(),e.setXYZ(t,Pi.x,Pi.y,Pi.z)}toNonIndexed(){function e(l,a){let c=l.array,u=l.itemSize,h=l.normalized,f=new c.constructor(a.length*u),p=0,v=0;for(let x=0,m=a.length;x<m;x++){l.isInterleavedBufferAttribute?p=a[x]*l.data.stride+l.offset:p=a[x]*u;for(let g=0;g<u;g++)f[v++]=c[p++]}return new At(f,u,h)}if(this.index===null)return Ge("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let l in s){let a=s[l],c=e(a,n);t.setAttribute(l,c)}let r=this.morphAttributes;for(let l in r){let a=[],c=r[l];for(let u=0,h=c.length;u<h;u++){let f=c[u],p=e(f,n);a.push(p)}t.morphAttributes[l]=a}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let l=0,a=o.length;l<a;l++){let c=o[l];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let a=this.parameters;for(let c in a)a[c]!==void 0&&(e[c]=a[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let a in n){let c=n[a];e.data.attributes[a]=c.toJSON(e.data)}let s={},r=!1;for(let a in this.morphAttributes){let c=this.morphAttributes[a],u=[];for(let h=0,f=c.length;h<f;h++){let p=c[h];u.push(p.toJSON(e.data))}u.length>0&&(s[a]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let l=this.boundingSphere;return l!==null&&(e.data.boundingSphere=l.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],h=r[c];for(let f=0,p=h.length;f<p;f++)u.push(h[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let l=e.boundingBox;l!==null&&(this.boundingBox=l.clone());let a=e.boundingSphere;return a!==null&&(this.boundingSphere=a.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Or=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Iu,this.updateRanges=[],this.version=0,this.uuid=ki()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Qd(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Qd(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Qd(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=ki()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Bn=new N,kr=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?Cc(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Bn.fromBufferAttribute(this,t),Bn.applyMatrix4(e),this.setXYZ(t,Bn.x,Bn.y,Bn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Bn.fromBufferAttribute(this,t),Bn.applyNormalMatrix(e),this.setXYZ(t,Bn.x,Bn.y,Bn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Bn.fromBufferAttribute(this,t),Bn.transformDirection(e),this.setXYZ(t,Bn.x,Bn.y,Bn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Io("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new At(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Io("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Lu(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Fu(e,this.data.array)}},Yh=new N,Rg=new N,Cg=new tt,Qn=class{constructor(e=new N(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Yh.subVectors(n,t).cross(Rg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Yh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Cg.getNormalMatrix(e),s=this.coplanarPoint(Yh).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Pg=0,Fn=class extends Li{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Pg++}),this.uuid=ki(),this.name="",this.type="Material",this.blending=Jr,this.side=Hi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=mu,this.blendDst=Kr,this.blendEquation=rr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ne(0,0,0),this.blendAlpha=0,this.depthFunc=Ir,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Yp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=xl,this.stencilZFail=xl,this.stencilZPass=xl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ge(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ge(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let l in r){let a=r[l];delete a.metadata,o.push(a)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ne().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Qn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Le().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Le().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var es=new N,qh=new N,Ja=new N,Ka=new N,Js=class{constructor(e=new N,t=new N(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,es)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=es.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(es.copy(this.origin).addScaledVector(this.direction,t),es.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){qh.copy(e).add(t).multiplyScalar(.5),Ja.copy(t).sub(e).normalize(),Ka.copy(this.origin).sub(qh);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Ja),l=Ka.dot(this.direction),a=-Ka.dot(Ja),c=Ka.lengthSq(),u=Math.abs(1-o*o),h,f,p,v;if(u>0)if(h=o*a-l,f=o*l-a,v=r*u,h>=0)if(f>=-v)if(f<=v){let x=1/u;h*=x,f*=x,p=h*(h+o*f+2*l)+f*(o*h+f+2*a)+c}else f=r,h=Math.max(0,-(o*f+l)),p=-h*h+f*(f+2*a)+c;else f=-r,h=Math.max(0,-(o*f+l)),p=-h*h+f*(f+2*a)+c;else f<=-v?(h=Math.max(0,-(-o*r+l)),f=h>0?-r:Math.min(Math.max(-r,-a),r),p=-h*h+f*(f+2*a)+c):f<=v?(h=0,f=Math.min(Math.max(-r,-a),r),p=f*(f+2*a)+c):(h=Math.max(0,-(o*r+l)),f=h>0?r:Math.min(Math.max(-r,-a),r),p=-h*h+f*(f+2*a)+c);else f=o>0?-r:r,h=Math.max(0,-(o*f+l)),p=-h*h+f*(f+2*a)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(qh).addScaledVector(Ja,f),p}intersectSphere(e,t){if(e.radius<0)return null;es.subVectors(e.center,this.origin);let n=es.dot(this.direction),s=es.dot(es)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),l=n-o,a=n+o;return a<0?null:l<0?this.at(a,t):this.at(l,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,l,a,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),u>=0?(r=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(l=(e.min.z-f.z)*h,a=(e.max.z-f.z)*h):(l=(e.max.z-f.z)*h,a=(e.min.z-f.z)*h),n>a||l>s)||((l>n||n!==n)&&(n=l),(a<s||s!==s)&&(s=a),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,es)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,l=this.direction,a=l.x,c=l.y,u=l.z,h=e.x-o.x,f=e.y-o.y,p=e.z-o.z,v=t.x-o.x,x=t.y-o.y,m=t.z-o.z,g=n.x-o.x,y=n.y-o.y,R=n.z-o.z,_=Math.abs(a),T=Math.abs(c),w=Math.abs(u),d,M,I,P,L,H,D,U,k,W,G,ie;if(_>=T&&_>=w?(I=a,H=h,k=v,ie=g,a>=0?(d=c,M=u,P=f,L=p,D=x,U=m,W=y,G=R):(d=u,M=c,P=p,L=f,D=m,U=x,W=R,G=y)):T>=w?(I=c,H=f,k=x,ie=y,c>=0?(d=u,M=a,P=p,L=h,D=m,U=v,W=R,G=g):(d=a,M=u,P=h,L=p,D=v,U=m,W=g,G=R)):(I=u,H=p,k=m,ie=R,u>=0?(d=a,M=c,P=h,L=f,D=v,U=x,W=g,G=y):(d=c,M=a,P=f,L=h,D=x,U=v,W=y,G=g)),I===0)return null;let X=d/I,Z=M/I,he=1/I,me=P-X*H,Pe=L-Z*H,j=D-X*k,ve=U-Z*k,Te=W-X*ie,Fe=G-Z*ie,Me=Te*ve-Fe*j,Qe=me*Fe-Pe*Te,ae=j*Pe-ve*me;if(s){if(Me<0||Qe<0||ae<0)return null}else if((Me<0||Qe<0||ae<0)&&(Me>0||Qe>0||ae>0))return null;let re=Me+Qe+ae;if(re===0)return null;let Ee=he*(Me*H+Qe*k+ae*ie);return(re>0?Ee<0:Ee>0)?null:this.at(Ee/re,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},oi=class extends Fn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ne(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ri,this.combine=Xl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Yd=new ke,Gs=new Js,Za=new mn,qd=new N,ja=new N,$a=new N,el=new N,Jd=new N,Kd=new N,Zd=new N,tl=new Le,nl=new Le,il=new Le,Jh=new nt,sl=new nt,jd=new N,rl=new N,Dt=class extends Vt{constructor(e=new rt,t=new oi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],o=s.morphAttributes[e],l=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let a=this.morphTargetInfluences;if(o&&a){sl.setScalar(0);for(let c=0,u=o.length;c<u;c++){let h=a[c];h!==0&&(Jh.fromBufferAttribute(o[c],t),l?sl.addScaledVector(Jh,h):sl.addScaledVector(Jh.sub(n),h))}n.add(sl)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Za.copy(n.boundingSphere),Za.applyMatrix4(r),Gs.copy(e.ray).recast(e.near),!(Za.containsPoint(Gs.origin)===!1&&(Gs.intersectSphere(Za,qd)===null||Gs.origin.distanceToSquared(qd)>(e.far-e.near)**2))&&(Yd.copy(r).invert(),Gs.copy(e.ray).applyMatrix4(Yd),!(n.boundingBox!==null&&Gs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Gs)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,l=r.index,a=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,p=r.drawRange;if(l!==null)if(Array.isArray(o))for(let v=0,x=f.length;v<x;v++){let m=f[v],g=o[m.materialIndex],y=Math.max(m.start,p.start),R=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let _=y,T=R;_<T;_+=3){let w=l.getX(_),d=l.getX(_+1),M=l.getX(_+2);s=ol(this,g,e,n,c,u,h,w,d,M),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let v=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);for(let m=v,g=x;m<g;m+=3){let y=l.getX(m),R=l.getX(m+1),_=l.getX(m+2);s=ol(this,o,e,n,c,u,h,y,R,_),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(a!==void 0)if(Array.isArray(o))for(let v=0,x=f.length;v<x;v++){let m=f[v],g=o[m.materialIndex],y=Math.max(m.start,p.start),R=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let _=y,T=R;_<T;_+=3){let w=_,d=_+1,M=_+2;s=ol(this,g,e,n,c,u,h,w,d,M),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let v=Math.max(0,p.start),x=Math.min(a.count,p.start+p.count);for(let m=v,g=x;m<g;m+=3){let y=m,R=m+1,_=m+2;s=ol(this,o,e,n,c,u,h,y,R,_),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Ig(i,e,t,n,s,r,o,l){let a;if(e.side===yn?a=n.intersectTriangle(o,r,s,!0,l):a=n.intersectTriangle(s,r,o,e.side===Hi,l),a===null)return null;rl.copy(l),rl.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(rl);return c<t.near||c>t.far?null:{distance:c,point:rl.clone(),object:i}}function ol(i,e,t,n,s,r,o,l,a,c){i.getVertexAttribute("position",l,ja),i.getVertexAttribute("position",a,$a),i.getVertexAttribute("position",c,el);let u=Ig(i,e,t,n,ja,$a,el,jd);if(u){let h=new N;Fo.getBarycoord(jd,ja,$a,el,h),s&&(i.getVertexAttribute("uv",l,tl),i.getVertexAttribute("uv",a,nl),i.getVertexAttribute("uv",c,il),u.uv=new Le().addScaledVector(tl,h.x).addScaledVector(nl,h.y).addScaledVector(il,h.z)),r&&(i.getVertexAttribute("uv1",l,tl),i.getVertexAttribute("uv1",a,nl),i.getVertexAttribute("uv1",c,il),u.uv1=new Le().addScaledVector(tl,h.x).addScaledVector(nl,h.y).addScaledVector(il,h.z)),o&&(i.getVertexAttribute("normal",l,Jd),i.getVertexAttribute("normal",a,Kd),i.getVertexAttribute("normal",c,Zd),u.normal=new N().addScaledVector(Jd,h.x).addScaledVector(Kd,h.y).addScaledVector(Zd,h.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a:l,b:a,c,normal:new N,materialIndex:0};Fo.getNormal(ja,$a,el,f.normal),u.face=f,u.barycoord=h}return u}var _o=new nt,$d=new nt,ep=new nt,tp=new nt,wo=new nt,al=new N,Kh=new mn,np=new ke,Zh=new Js,No=class extends Dt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=tu,this.bindMatrix=new ke,this.bindMatrixInverse=new ke,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Ln),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,al),this.boundingBox.expandByPoint(al)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new mn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,al),this.boundingSphere.expandByPoint(al)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Kh.copy(this.boundingSphere),Kh.applyMatrix4(s),e.ray.intersectsSphere(Kh)!==!1&&(np.copy(s).invert(),Zh.copy(e.ray).applyMatrix4(np),!(this.boundingBox!==null&&Zh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Zh)))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e==="position"?this.applyBoneTransform(t,n):(e==="normal"||e==="tangent")&&(wo.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,wo),n.x=wo.x,n.y=wo.y,n.z=wo.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new nt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===tu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Gp?this.bindMatrixInverse.copy(this.bindMatrix).invert():Ge("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;$d.fromBufferAttribute(s.attributes.skinIndex,e),ep.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(_o.copy(t),t.set(0,0,0,0)):(_o.set(t.x,t.y,t.z,1),t.set(0,0,0)),_o.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=ep.getComponent(r);if(o!==0){let l=$d.getComponent(r);tp.copy(_o).applyMatrix4(n.boneInverses[l]).applyMatrix4(n.bones[l].matrixWorld),t.addScaledVector(tp,o)}}return t.isVector4&&(t.w=_o.w),t.applyMatrix4(this.bindMatrixInverse)}},Vr=class extends Vt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Nn=class extends ln{constructor(e=null,t=1,n=1,s,r,o,l,a,c=Bt,u=Bt,h,f){super(null,o,l,a,c,u,s,r,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ip=new ke,Dg=new ke,Ks=class i{constructor(e=[],t=[]){this.uuid=ki(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Ge("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new ke)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new ke;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let l=e[r]?e[r].matrixWorld:Dg;ip.multiplyMatrices(l,t[r]),ip.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Nn(t,e,e,kn,gn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],o=t[r];o===void 0&&(Ge("Skeleton: No bone found with UUID:",r),o=new Vr),this.bones.push(o),this.boneInverses.push(new ke().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let l=n[s];e.boneInverses.push(l.toArray())}return e}},An=class extends At{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},br=new ke,sp=new ke,ll=[],rp=new Ln,Bg=new ke,So=new Dt,Eo=new mn,Un=class extends Dt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new An(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Bg)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ln),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,br),rp.copy(e.boundingBox).applyMatrix4(br),this.boundingBox.union(rp)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new mn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,br),Eo.copy(e.boundingSphere).applyMatrix4(br),this.boundingSphere.union(Eo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let l=0;l<n.length;l++)n[l]=s[o+l]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(So.geometry=this.geometry,So.material=this.material,So.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Eo.copy(this.boundingSphere),Eo.applyMatrix4(n),e.ray.intersectsSphere(Eo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,br),sp.multiplyMatrices(n,br),So.matrixWorld=sp,So.raycast(e,ll);for(let o=0,l=ll.length;o<l;o++){let a=ll[o];a.instanceId=r,a.object=this,t.push(a)}ll.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new An(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Nn(new Float32Array(s*this.count),s,this.count,ar,gn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let l=this.geometry.morphTargetsRelative?1:1-o,a=s*e;return r[a]=l,r.set(n,a+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Ws=new mn,Lg=new Le(.5,.5),cl=new N,Fi=class{constructor(e=new Qn,t=new Qn,n=new Qn,s=new Qn,r=new Qn,o=new Qn){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let l=this.planes;return l[0].copy(e),l[1].copy(t),l[2].copy(n),l[3].copy(s),l[4].copy(r),l[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ii,n=!1){let s=this.planes,r=e.elements,o=r[0],l=r[1],a=r[2],c=r[3],u=r[4],h=r[5],f=r[6],p=r[7],v=r[8],x=r[9],m=r[10],g=r[11],y=r[12],R=r[13],_=r[14],T=r[15];if(s[0].setComponents(c-o,p-u,g-v,T-y).normalize(),s[1].setComponents(c+o,p+u,g+v,T+y).normalize(),s[2].setComponents(c+l,p+h,g+x,T+R).normalize(),s[3].setComponents(c-l,p-h,g-x,T-R).normalize(),n)s[4].setComponents(a,f,m,_).normalize(),s[5].setComponents(c-a,p-f,g-m,T-_).normalize();else if(s[4].setComponents(c-a,p-f,g-m,T-_).normalize(),t===ii)s[5].setComponents(c+a,p+f,g+m,T+_).normalize();else if(t===Br)s[5].setComponents(a,f,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ws.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ws.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ws)}intersectsSprite(e){Ws.center.set(0,0,0);let t=Lg.distanceTo(e.center);return Ws.radius=.7071067811865476+t,Ws.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ws)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(cl.x=s.normal.x>0?e.max.x:e.min.x,cl.y=s.normal.y>0?e.max.y:e.min.y,cl.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(cl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},op=new ke,Cl=class i{constructor(){this.coordinateSystem=ii,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];op.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Fi),n[s].setFromProjectionMatrix(op,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Fi),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Gr=class extends Fn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ne(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Pl=new N,Il=new N,ap=new ke,bo=new Js,hl=new mn,jh=new N,lp=new N,Zs=class extends Vt{constructor(e=new rt,t=new Gr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Pl.fromBufferAttribute(t,s-1),Il.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Pl.distanceTo(Il);e.setAttribute("lineDistance",new Xe(n,1))}else Ge("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),hl.copy(n.boundingSphere),hl.applyMatrix4(s),hl.radius+=r,e.ray.intersectsSphere(hl)===!1)return;ap.copy(s).invert(),bo.copy(e.ray).applyMatrix4(ap);let l=r/s.getMaxScaleOnAxis(),a=l*l,c=this.isLineSegments?2:1,u=n.index,f=n.attributes.position;if(u!==null){let p=Math.max(0,o.start),v=Math.min(u.count,o.start+o.count);for(let x=p,m=v-1;x<m;x+=c){let g=u.getX(x),y=u.getX(x+1),R=ul(this,e,bo,a,g,y,x);R&&t.push(R)}if(this.isLineLoop){let x=u.getX(v-1),m=u.getX(p),g=ul(this,e,bo,a,x,m,v-1);g&&t.push(g)}}else{let p=Math.max(0,o.start),v=Math.min(f.count,o.start+o.count);for(let x=p,m=v-1;x<m;x+=c){let g=ul(this,e,bo,a,x,x+1,x);g&&t.push(g)}if(this.isLineLoop){let x=ul(this,e,bo,a,v-1,p,v-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}};function ul(i,e,t,n,s,r,o){let l=i.geometry.attributes.position;if(Pl.fromBufferAttribute(l,s),Il.fromBufferAttribute(l,r),t.distanceSqToSegment(Pl,Il,jh,lp)>n)return;jh.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(jh);if(!(c<e.near||c>e.far))return{distance:c,point:lp.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var cp=new N,hp=new N,Uo=class extends Zs{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)cp.fromBufferAttribute(t,s),hp.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+cp.distanceTo(hp);e.setAttribute("lineDistance",new Xe(n,1))}else Ge("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Ho=class extends Zs{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Wr=class extends Fn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ne(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},up=new ke,ou=new Js,fl=new mn,dl=new N,Jn=class extends Vt{constructor(e=new rt,t=new Wr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),fl.copy(n.boundingSphere),fl.applyMatrix4(s),fl.radius+=r,e.ray.intersectsSphere(fl)===!1)return;up.copy(s).invert(),ou.copy(e.ray).applyMatrix4(up);let l=r/s.getMaxScaleOnAxis(),a=l*l,c=n.index,h=n.attributes.position;if(c!==null){let f=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let v=f,x=p;v<x;v++){let m=c.getX(v);dl.fromBufferAttribute(h,m),fp(dl,m,a,s,e,t,this)}}else{let f=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let v=f,x=p;v<x;v++)dl.fromBufferAttribute(h,v),fp(dl,v,a,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}};function fp(i,e,t,n,s,r,o){let l=ou.distanceSqToPoint(i);if(l<t){let a=new N;ou.closestPointToPoint(i,a),a.applyMatrix4(n);let c=s.ray.origin.distanceTo(a);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(l),point:a,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var zo=class extends ln{constructor(e=[],t=ps,n,s,r,o,l,a,c,u){super(e,t,n,s,r,o,l,a,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Oo=class extends ln{constructor(e,t,n,s,r,o,l,a,c){super(e,t,n,s,r,o,l,a,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var yi=class extends ln{constructor(e,t,n=jn,s,r,o,l=Bt,a=Bt,c,u=Bi,h=1){if(u!==Bi&&u!==Oi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:h};super(f,s,r,o,l,a,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Nr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},ko=class extends yi{constructor(e,t=jn,n=ps,s,r,o=Bt,l=Bt,a,c=Bi){let u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,n,s,r,o,l,a,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Vo=class extends ln{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Xr=class i extends rt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let l=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let a=[],c=[],u=[],h=[],f=0,p=0;v("z","y","x",-1,-1,n,t,e,o,r,0),v("z","y","x",1,-1,n,t,-e,o,r,1),v("x","z","y",1,1,e,n,t,s,o,2),v("x","z","y",1,-1,e,n,-t,s,o,3),v("x","y","z",1,-1,e,t,n,s,r,4),v("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(a),this.setAttribute("position",new Xe(c,3)),this.setAttribute("normal",new Xe(u,3)),this.setAttribute("uv",new Xe(h,2));function v(x,m,g,y,R,_,T,w,d,M,I){let P=_/d,L=T/M,H=_/2,D=T/2,U=w/2,k=d+1,W=M+1,G=0,ie=0,X=new N;for(let Z=0;Z<W;Z++){let he=Z*L-D;for(let me=0;me<k;me++){let Pe=me*P-H;X[x]=Pe*y,X[m]=he*R,X[g]=U,c.push(X.x,X.y,X.z),X[x]=0,X[m]=0,X[g]=w>0?1:-1,u.push(X.x,X.y,X.z),h.push(me/d),h.push(1-Z/M),G+=1}}for(let Z=0;Z<M;Z++)for(let he=0;he<d;he++){let me=f+he+k*Z,Pe=f+he+k*(Z+1),j=f+(he+1)+k*(Z+1),ve=f+(he+1)+k*Z;a.push(me,Pe,ve),a.push(Pe,j,ve),ie+=6}l.addGroup(p,ie,I),p+=ie,f+=G}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Go=class i extends rt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,l=0,a=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:l,thetaLength:a};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],f=[],p=[],v=0,x=[],m=n/2,g=0;y(),o===!1&&(e>0&&R(!0),t>0&&R(!1)),this.setIndex(u),this.setAttribute("position",new Xe(h,3)),this.setAttribute("normal",new Xe(f,3)),this.setAttribute("uv",new Xe(p,2));function y(){let _=new N,T=new N,w=0,d=(t-e)/n;for(let M=0;M<=r;M++){let I=[],P=M/r,L=P*(t-e)+e;for(let H=0;H<=s;H++){let D=H/s,U=D*a+l,k=Math.sin(U),W=Math.cos(U);T.x=L*k,T.y=-P*n+m,T.z=L*W,h.push(T.x,T.y,T.z),_.set(k,d,W).normalize(),f.push(_.x,_.y,_.z),p.push(D,1-P),I.push(v++)}x.push(I)}for(let M=0;M<s;M++)for(let I=0;I<r;I++){let P=x[I][M],L=x[I+1][M],H=x[I+1][M+1],D=x[I][M+1];(e>0||I!==0)&&(u.push(P,L,D),w+=3),(t>0||I!==r-1)&&(u.push(L,H,D),w+=3)}c.addGroup(g,w,0),g+=w}function R(_){let T=v,w=new Le,d=new N,M=0,I=_===!0?e:t,P=_===!0?1:-1;for(let H=1;H<=s;H++)h.push(0,m*P,0),f.push(0,P,0),p.push(.5,.5),v++;let L=v;for(let H=0;H<=s;H++){let U=H/s*a+l,k=Math.cos(U),W=Math.sin(U);d.x=I*W,d.y=m*P,d.z=I*k,h.push(d.x,d.y,d.z),f.push(0,P,0),w.x=k*.5+.5,w.y=W*.5*P+.5,p.push(w.x,w.y),v++}for(let H=0;H<s;H++){let D=T+H,U=L+H;_===!0?u.push(U,U+1,D):u.push(U+1,U,D),M+=3}c.addGroup(g,M,_===!0?1:2),g+=M}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Dl=class i extends rt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];l(s),c(n),u(),this.setAttribute("position",new Xe(r,3)),this.setAttribute("normal",new Xe(r.slice(),3)),this.setAttribute("uv",new Xe(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function l(y){let R=new N,_=new N,T=new N;for(let w=0;w<t.length;w+=3)p(t[w+0],R),p(t[w+1],_),p(t[w+2],T),a(R,_,T,y)}function a(y,R,_,T){let w=T+1,d=[];for(let M=0;M<=w;M++){d[M]=[];let I=y.clone().lerp(_,M/w),P=R.clone().lerp(_,M/w),L=w-M;for(let H=0;H<=L;H++)H===0&&M===w?d[M][H]=I:d[M][H]=I.clone().lerp(P,H/L)}for(let M=0;M<w;M++)for(let I=0;I<2*(w-M)-1;I++){let P=Math.floor(I/2);I%2===0?(f(d[M][P+1]),f(d[M+1][P]),f(d[M][P])):(f(d[M][P+1]),f(d[M+1][P+1]),f(d[M+1][P]))}}function c(y){let R=new N;for(let _=0;_<r.length;_+=3)R.x=r[_+0],R.y=r[_+1],R.z=r[_+2],R.normalize().multiplyScalar(y),r[_+0]=R.x,r[_+1]=R.y,r[_+2]=R.z}function u(){let y=new N;for(let R=0;R<r.length;R+=3){y.x=r[R+0],y.y=r[R+1],y.z=r[R+2];let _=m(y)/2/Math.PI+.5,T=g(y)/Math.PI+.5;o.push(_,1-T)}v(),h()}function h(){for(let y=0;y<o.length;y+=6){let R=o[y+0],_=o[y+2],T=o[y+4],w=Math.max(R,_,T),d=Math.min(R,_,T);w>.9&&d<.1&&(R<.2&&(o[y+0]+=1),_<.2&&(o[y+2]+=1),T<.2&&(o[y+4]+=1))}}function f(y){r.push(y.x,y.y,y.z)}function p(y,R){let _=y*3;R.x=e[_+0],R.y=e[_+1],R.z=e[_+2]}function v(){let y=new N,R=new N,_=new N,T=new N,w=new Le,d=new Le,M=new Le;for(let I=0,P=0;I<r.length;I+=9,P+=6){y.set(r[I+0],r[I+1],r[I+2]),R.set(r[I+3],r[I+4],r[I+5]),_.set(r[I+6],r[I+7],r[I+8]),w.set(o[P+0],o[P+1]),d.set(o[P+2],o[P+3]),M.set(o[P+4],o[P+5]),T.copy(y).add(R).add(_).divideScalar(3);let L=m(T);x(w,P+0,y,L),x(d,P+2,R,L),x(M,P+4,_,L)}}function x(y,R,_,T){T<0&&y.x===1&&(o[R]=y.x-1),_.x===0&&_.z===0&&(o[R]=T/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function g(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var js=class i extends Dl{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var ss=class i extends rt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,l=Math.floor(n),a=Math.floor(s),c=l+1,u=a+1,h=e/l,f=t/a,p=[],v=[],x=[],m=[];for(let g=0;g<u;g++){let y=g*f-o;for(let R=0;R<c;R++){let _=R*h-r;v.push(_,-y,0),x.push(0,0,1),m.push(R/l),m.push(1-g/a)}}for(let g=0;g<a;g++)for(let y=0;y<l;y++){let R=y+c*g,_=y+c*(g+1),T=y+1+c*(g+1),w=y+1+c*g;p.push(R,_,w),p.push(_,T,w)}this.setIndex(p),this.setAttribute("position",new Xe(v,3)),this.setAttribute("normal",new Xe(x,3)),this.setAttribute("uv",new Xe(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var $s=class i extends rt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:l},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let a=Math.min(o+l,Math.PI),c=0,u=[],h=new N,f=new N,p=[],v=[],x=[],m=[];for(let g=0;g<=n;g++){let y=[],R=g/n,_=o+R*l,T=e*Math.cos(_),w=Math.sqrt(e*e-T*T),d=0;g===0&&o===0?d=.5/t:g===n&&a===Math.PI&&(d=-.5/t);for(let M=0;M<=t;M++){let I=M/t,P=s+I*r;h.x=-w*Math.cos(P),h.y=T,h.z=w*Math.sin(P),v.push(h.x,h.y,h.z),f.copy(h).normalize(),x.push(f.x,f.y,f.z),m.push(I+d,1-R),y.push(c++)}u.push(y)}for(let g=0;g<n;g++)for(let y=0;y<t;y++){let R=u[g][y+1],_=u[g][y],T=u[g+1][y],w=u[g+1][y+1];(g!==0||o>0)&&p.push(R,_,w),(g!==n-1||a<Math.PI)&&p.push(_,T,w)}this.setIndex(p),this.setAttribute("position",new Xe(v,3)),this.setAttribute("normal",new Xe(x,3)),this.setAttribute("uv",new Xe(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Wo=class i extends rt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,o=0,l=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:l},n=Math.floor(n),s=Math.floor(s);let a=[],c=[],u=[],h=[],f=new N,p=new N,v=new N;for(let x=0;x<=n;x++){let m=o+x/n*l;for(let g=0;g<=s;g++){let y=g/s*r;p.x=(e+t*Math.cos(m))*Math.cos(y),p.y=(e+t*Math.cos(m))*Math.sin(y),p.z=t*Math.sin(m),c.push(p.x,p.y,p.z),f.x=e*Math.cos(y),f.y=e*Math.sin(y),v.subVectors(p,f).normalize(),u.push(v.x,v.y,v.z),h.push(g/s),h.push(x/n)}}for(let x=1;x<=n;x++)for(let m=1;m<=s;m++){let g=(s+1)*x+m-1,y=(s+1)*(x-1)+m-1,R=(s+1)*(x-1)+m,_=(s+1)*x+m;a.push(g,y,_),a.push(y,R,_)}this.setIndex(a),this.setAttribute("position",new Xe(c,3)),this.setAttribute("normal",new Xe(u,3)),this.setAttribute("uv",new Xe(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function lr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(dp(s))s.isRenderTargetTexture?(Ge("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(dp(s[0])){let r=[];for(let o=0,l=s.length;o<l;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Cn(i){let e={};for(let t=0;t<i.length;t++){let n=lr(i[t]);for(let s in n)e[s]=n[s]}return e}function dp(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Fg(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Nu(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:mt.workingColorSpace}var sm={clone:lr,merge:Cn},Ng=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ug=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Gt=class extends Fn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ng,this.fragmentShader=Ug,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=lr(e.uniforms),this.uniformsGroups=Fg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Ne().setHex(s.value);break;case"v2":this.uniforms[n].value=new Le().fromArray(s.value);break;case"v3":this.uniforms[n].value=new N().fromArray(s.value);break;case"v4":this.uniforms[n].value=new nt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new tt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ke().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Bl=class extends Gt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Wt=class extends Fn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ne(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ne(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=da,this.normalScale=new Le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ri,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Hn=class extends Wt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Le(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ne(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ne(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ne(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return gt(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return si('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){si('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Kn=class extends Fn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ne(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ne(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=da,this.normalScale=new Le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ri,this.combine=Xl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ll=class extends Fn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Xp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Fl=class extends Fn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ts(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function To(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function Hg(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function pp(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){let l=t[r]*e;for(let a=0;a!==e;++a)s[o++]=i[l+a]}return s}function zg(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=i[s++];while(r!==void 0)}var Ni=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let l=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===l)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let l=t[1];e<l&&(n=2,r=l);for(let a=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let l=n+o>>>1;e<t[l]?o=l:n=l+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Nl=class extends Ni{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:iu,endingEnd:iu}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,l=s[r],a=s[o];if(l===void 0)switch(this.getSettings_().endingStart){case su:r=e,l=2*t-n;break;case ru:r=s.length-2,l=t+s[r]-s[r+1];break;default:r=e,l=n}if(a===void 0)switch(this.getSettings_().endingEnd){case su:o=e,a=2*n-t;break;case ru:o=1,a=n+s[1]-s[0];break;default:o=e-1,a=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-l),this._weightNext=c/(a-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=e*l,c=a-l,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,p=this._weightNext,v=(n-t)/(s-t),x=v*v,m=x*v,g=-f*m+2*f*x-f*v,y=(1+f)*m+(-1.5-2*f)*x+(-.5+f)*v+1,R=(-1-p)*m+(1.5+p)*x+.5*v,_=p*m-p*x;for(let T=0;T!==l;++T)r[T]=g*o[u+T]+y*o[c+T]+R*o[a+T]+_*o[h+T];return r}},Ul=class extends Ni{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=e*l,c=a-l,u=(n-t)/(s-t),h=1-u;for(let f=0;f!==l;++f)r[f]=o[c+f]*h+o[a+f]*u;return r}},Hl=class extends Ni{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},zl=class extends Ni{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=e*l,c=a-l,u=this.inTangents,h=this.outTangents;if(!u||!h){let v=(n-t)/(s-t),x=1-v;for(let m=0;m!==l;++m)r[m]=o[c+m]*x+o[a+m]*v;return r}let f=l*2,p=e-1;for(let v=0;v!==l;++v){let x=o[c+v],m=o[a+v],g=p*f+v*2,y=h[g],R=h[g+1],_=e*f+v*2,T=u[_],w=u[_+1],d=kg(n,t,y,T,s);r[v]=rm(d,x,R,w,m)}return r}};function rm(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Og(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function kg(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let l=rm(r,e,t,n,s)-i;if(Math.abs(l)<1e-10)break;let a=Og(r,e,t,n,s);if(Math.abs(a)<1e-10)break;r=Math.max(0,Math.min(1,r-l/a))}return r}var On=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ts(t,this.TimeBufferType),this.values=Ts(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ts(e.times,Array),values:Ts(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),To(e.settings)&&(n.settings={inTangents:Ts(e.settings.inTangents,Array),outTangents:Ts(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Hl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ul(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Nl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new zl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Xs:t=this.InterpolantFactoryMethodDiscrete;break;case Qs:t=this.InterpolantFactoryMethodLinear;break;case vl:t=this.InterpolantFactoryMethodSmooth;break;case nu:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ge("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Xs;case this.InterpolantFactoryMethodLinear:return Qs;case this.InterpolantFactoryMethodSmooth:return vl;case this.InterpolantFactoryMethodBezier:return nu}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;To(this.settings)&&(mp(this.settings.inTangents,e),mp(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;To(this.settings)&&(gp(this.settings.inTangents,e),gp(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let l=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*l,o*l)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Je("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Je("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let l=0;l!==r;l++){let a=n[l];if(typeof a=="number"&&isNaN(a)){Je("KeyframeTrack: Time is not a valid number.",this,l,a),e=!1;break}if(o!==null&&o>a){Je("KeyframeTrack: Out of order keys.",this,l,a,o),e=!1;break}o=a}if(s!==void 0&&j0(s))for(let l=0,a=s.length;l!==a;++l){let c=s[l];if(isNaN(c)){Je("KeyframeTrack: Value is not a valid number.",this,l,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===vl,r=e.length-1,o=1;for(let l=1;l<r;++l){let a=!1,c=e[l],u=e[l+1];if(c!==u&&(l!==1||c!==e[0]))if(s)a=!0;else{let h=l*n,f=h-n,p=h+n;for(let v=0;v!==n;++v){let x=t[h+v];if(x!==t[f+v]||x!==t[p+v]){a=!0;break}}}if(a){if(l!==o){e[o]=e[l];let h=l*n,f=o*n;for(let p=0;p!==n;++p)t[f+p]=t[h+p]}++o}}if(r>0){e[o]=e[r];for(let l=r*n,a=o*n,c=0;c!==n;++c)t[a+c]=t[l+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,To(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function mp(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function gp(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}On.prototype.ValueTypeName="";On.prototype.TimeBufferType=Float32Array;On.prototype.ValueBufferType=Float32Array;On.prototype.DefaultInterpolation=Qs;var rs=class extends On{constructor(e,t,n){super(e,t,n)}};rs.prototype.ValueTypeName="bool";rs.prototype.ValueBufferType=Array;rs.prototype.DefaultInterpolation=Xs;rs.prototype.InterpolantFactoryMethodLinear=void 0;rs.prototype.InterpolantFactoryMethodSmooth=void 0;var Xo=class extends On{constructor(e,t,n,s){super(e,t,n,s)}};Xo.prototype.ValueTypeName="color";var os=class extends On{constructor(e,t,n,s){super(e,t,n,s)}};os.prototype.ValueTypeName="number";var Ol=class extends Ni{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=(n-t)/(s-t),c=e*l;for(let u=c+l;c!==u;c+=4)lt.slerpFlat(r,0,o,c-l,o,c,a);return r}},as=class extends On{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Ol(this.times,this.values,this.getValueSize(),e)}};as.prototype.ValueTypeName="quaternion";as.prototype.InterpolantFactoryMethodSmooth=void 0;var ls=class extends On{constructor(e,t,n){super(e,t,n)}};ls.prototype.ValueTypeName="string";ls.prototype.ValueBufferType=Array;ls.prototype.DefaultInterpolation=Xs;ls.prototype.InterpolantFactoryMethodLinear=void 0;ls.prototype.InterpolantFactoryMethodSmooth=void 0;var Rs=class extends On{constructor(e,t,n,s){super(e,t,n,s)}};Rs.prototype.ValueTypeName="vector";var Qo=class{constructor(e="",t=-1,n=[],s=Wp){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=ki(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let o=0,l=n.length;o!==l;++o)t.push(Gg(n[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(On.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,o=[];for(let l=0;l<r;l++){let a=[],c=[];a.push((l+r-1)%r,l,(l+1)%r),c.push(0,1,0);let u=Hg(a);a=pp(a,1,u),c=pp(c,1,u),!s&&a[0]===0&&(a.push(r),c.push(c[0])),o.push(new os(".morphTargetInfluences["+t[l].name+"]",a,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let l=0,a=e.length;l<a;l++){let c=e[l],u=c.name.match(r);if(u&&u.length>1){let h=u[1],f=s[h];f||(s[h]=f=[]),f.push(c)}}let o=[];for(let l in s)o.push(this.CreateFromMorphTargetSequence(l,s[l],t,n));return o}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Vg(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return os;case"vector":case"vector2":case"vector3":case"vector4":return Rs;case"color":return Xo;case"quaternion":return as;case"bool":case"boolean":return rs;case"string":return ls}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function Gg(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Vg(i.type);if(i.times===void 0){let n=[],s=[];zg(i.keys,n,s,"value"),i.times=n,i.values=s}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),To(i.settings)&&(t.settings={inTangents:Ts(i.settings.inTangents,Float32Array),outTangents:Ts(i.settings.outTangents,Float32Array)}),t}var Di={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(vp(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!vp(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function vp(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var kl=class{constructor(e,t,n){let s=this,r=!1,o=0,l=0,a,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){l++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,l),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,l),o===l&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),a?a(u):u},this.setURLModifier=function(u){return a=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=c.length;h<f;h+=2){let p=c[h],v=c[h+1];if(p.global&&(p.lastIndex=0),p.test(u))return v}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},om=new kl,Mi=class{constructor(e){this.manager=e!==void 0?e:om,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Mi.DEFAULT_MATERIAL_NAME="__DEFAULT";var ts={},au=class extends Error{constructor(e,t){super(e),this.response=t}},er=class extends Mi{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Di.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(ts[e]!==void 0){ts[e].push({onLoad:t,onProgress:n,onError:s});return}ts[e]=[],ts[e].push({onLoad:t,onProgress:n,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),l=this.mimeType,a=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Ge("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let u=ts[e],h=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),p=f?parseInt(f):0,v=p!==0,x=0,m=new ReadableStream({start(g){y();function y(){h.read().then(({done:R,value:_})=>{if(R)g.close();else{x+=_.byteLength;let T=new ProgressEvent("progress",{lengthComputable:v,loaded:x,total:p});for(let w=0,d=u.length;w<d;w++){let M=u[w];M.onProgress&&M.onProgress(T)}g.enqueue(_),y()}},R=>{g.error(R)})}}});return new Response(m)}else throw new au(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(a){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,l));case"json":return c.json();default:if(l==="")return c.text();{let h=/charset="?([^;"\s]*)"?/i.exec(l),f=h&&h[1]?h[1].toLowerCase():void 0,p=new TextDecoder(f);return c.arrayBuffer().then(v=>p.decode(v))}}}).then(c=>{Di.add(`file:${e}`,c);let u=ts[e];delete ts[e];for(let h=0,f=u.length;h<f;h++){let p=u[h];p.onLoad&&p.onLoad(c)}}).catch(c=>{let u=ts[e];if(u===void 0)throw this.manager.itemError(e),c;delete ts[e];for(let h=0,f=u.length;h<f;h++){let p=u[h];p.onError&&p.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Tr=new WeakMap,Vl=class extends Mi{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Di.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let h=Tr.get(o);h===void 0&&(h=[],Tr.set(o,h)),h.push({onLoad:t,onError:s})}return o}let l=Lr("img");function a(){u(),t&&t(this);let h=Tr.get(this)||[];for(let f=0;f<h.length;f++){let p=h[f];p.onLoad&&p.onLoad(this)}Tr.delete(this),r.manager.itemEnd(e)}function c(h){u(),s&&s(h),Di.remove(`image:${e}`);let f=Tr.get(this)||[];for(let p=0;p<f.length;p++){let v=f[p];v.onError&&v.onError(h)}Tr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){l.removeEventListener("load",a,!1),l.removeEventListener("error",c,!1)}return l.addEventListener("load",a,!1),l.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(l.crossOrigin=this.crossOrigin),Di.add(`image:${e}`,l),r.manager.itemStart(e),l.fetchPriority=this.priority,l.src=e,l}};var Yo=class extends Mi{constructor(e){super(e)}load(e,t,n,s){let r=this,o=new Nn,l=new er(this.manager);return l.setPriority(this.priority),l.setCache(this.cache),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setPath(this.path),l.setWithCredentials(r.withCredentials),l.load(e,function(a){let c;try{c=r.parse(a)}catch(u){s!==void 0?s(u):Je(u);return}r._applyTexData(o,c),t&&t(o,c)},n,s),o}createDataTexture(e){let t=new Nn;return this._applyTexData(t,this.parse(e)),t}_applyTexData(e,t){t.image!==void 0?e.image=t.image:t.data!==void 0&&(e.image.width=t.width,e.image.height=t.height,e.image.data=t.data),e.wrapS=t.wrapS!==void 0?t.wrapS:Tn,e.wrapT=t.wrapT!==void 0?t.wrapT:Tn,e.magFilter=t.magFilter!==void 0?t.magFilter:Ct,e.minFilter=t.minFilter!==void 0?t.minFilter:Ct,e.anisotropy=t.anisotropy!==void 0?t.anisotropy:1,t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.mipmaps!==void 0&&(e.mipmaps=t.mipmaps,e.minFilter=Zn),t.mipmapCount===1&&(e.minFilter=Ct),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),e.needsUpdate=!0}},tr=class extends Mi{constructor(e){super(e)}load(e,t,n,s){let r=new ln,o=new Vl(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(l){r.image=l,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},nr=class extends Vt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ne(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},qo=class extends nr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Vt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ne(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},$h=new ke,xp=new N,Ap=new N,Qr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Le(512,512),this.mapType=Rn,this.map=null,this.mapPass=null,this.matrix=new ke,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Fi,this._frameExtents=new Le(1,1),this._viewportCount=1,this._viewports=[new nt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;xp.setFromMatrixPosition(e.matrixWorld),t.position.copy(xp),Ap.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Ap),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){$h.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix($h,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,l=s?s.w/r.y:1,a=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Br||e.reversedDepth?t.set(.5*o,0,0,.5*o+a,0,.5*l,0,.5*l+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+a,0,.5*l,0,.5*l+c,0,0,.5,.5,0,0,0,1),t.multiply($h)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},pl=new N,ml=new lt,Ii=new N,Jo=class extends Vt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ke,this.projectionMatrix=new ke,this.projectionMatrixInverse=new ke,this.coordinateSystem=ii,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(pl,ml,Ii),Ii.x===1&&Ii.y===1&&Ii.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(pl,ml,Ii.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(pl,ml,Ii),Ii.x===1&&Ii.y===1&&Ii.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(pl,ml,Ii.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},bs=new N,yp=new Le,Mp=new Le,tn=class extends Jo{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ys*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ro*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ys*2*Math.atan(Math.tan(Ro*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){bs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(bs.x,bs.y).multiplyScalar(-e/bs.z),bs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(bs.x,bs.y).multiplyScalar(-e/bs.z)}getViewSize(e,t){return this.getViewBounds(e,yp,Mp),t.subVectors(Mp,yp)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ro*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let a=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/a,t-=o.offsetY*n/c,s*=o.width/a,n*=o.height/c}let l=this.filmOffset;l!==0&&(r+=e*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},lu=class extends Qr{constructor(){super(new tn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Ys*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Ko=class extends nr{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Vt.DEFAULT_UP),this.updateMatrix(),this.target=new Vt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new lu}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},cu=class extends Qr{constructor(){super(new tn(90,1,.5,500)),this.isPointLightShadow=!0}},Zo=class extends nr{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new cu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},cs=class extends Jo{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,l=s+t,a=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,l-=u*this.view.offsetY,a=l-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,l,a,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},hu=class extends Qr{constructor(){super(new cs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},hs=class extends nr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Vt.DEFAULT_UP),this.updateMatrix(),this.target=new Vt,this.shadow=new hu}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var us=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},fs=class extends rt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var eu=new WeakMap,jo=class extends Mi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Ge("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Ge("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Di.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(c=>{eu.has(o)===!0?(s&&s(eu.get(o)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(c),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);return}let l={};l.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",l.headers=this.requestHeader,l.priority=this.priority,l.cache=this.cache,l.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let a=fetch(e,l).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return Di.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),eu.set(a,c),Di.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Di.add(`image-bitmap:${e}`,a),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Rr=-90,Cr=1,Yr=class extends Vt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new tn(Rr,Cr,e,t);s.layers=this.layers,this.add(s);let r=new tn(Rr,Cr,e,t);r.layers=this.layers,this.add(r);let o=new tn(Rr,Cr,e,t);o.layers=this.layers,this.add(o);let l=new tn(Rr,Cr,e,t);l.layers=this.layers,this.add(l);let a=new tn(Rr,Cr,e,t);a.layers=this.layers,this.add(a);let c=new tn(Rr,Cr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,l,a]=t;for(let c of t)this.remove(c);if(e===ii)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),a.up.set(0,1,0),a.lookAt(0,0,-1);else if(e===Br)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),a.up.set(0,-1,0),a.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,l,a,c,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),v=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=x,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,f,p),e.xr.enabled=v,n.texture.needsPMREMUpdate=!0}},Gl=class extends tn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Uu="\\[\\]\\.:\\/",Wg=new RegExp("["+Uu+"]","g"),Hu="[^"+Uu+"]",Xg="[^"+Uu.replace("\\.","")+"]",Qg=/((?:WC+[\/:])*)/.source.replace("WC",Hu),Yg=/(WCOD+)?/.source.replace("WCOD",Xg),qg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Hu),Jg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Hu),Kg=new RegExp("^"+Qg+Yg+qg+Jg+"$"),Zg=["material","materials","bones","map"],gl=["__proto__","constructor","prototype"],uu=class{constructor(e,t,n){let s=n||Ft.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Ft=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Wg,"")}static parseTrackName(e){let t=Kg.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Zg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let l=r[o];if(l.name===t||l.uuid===t)return l;let a=n(l.children);if(a)return a}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ge("PropertyBinding: No target node found for track: "+this.path+".");return}if(gl.includes(n)||gl.includes(t.objectIndex)||gl.includes(s)||gl.includes(r)){Je("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Je("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Je("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Je("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Je("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Je("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Je("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Je("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;Je("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let l=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?l=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let a=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(o[r]===void 0){Je("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}a=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(a=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(a=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[a],this.setValue=this.SetterByBindingTypeAndVersioning[a][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ft.Composite=uu;Ft.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ft.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ft.prototype.GetterByBindingType=[Ft.prototype._getValue_direct,Ft.prototype._getValue_array,Ft.prototype._getValue_arrayElement,Ft.prototype._getValue_toArray];Ft.prototype.SetterByBindingTypeAndVersioning=[[Ft.prototype._setValue_direct,Ft.prototype._setValue_direct_setNeedsUpdate,Ft.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ft.prototype._setValue_array,Ft.prototype._setValue_array_setNeedsUpdate,Ft.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ft.prototype._setValue_arrayElement,Ft.prototype._setValue_arrayElement_setNeedsUpdate,Ft.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ft.prototype._setValue_fromArray,Ft.prototype._setValue_fromArray_setNeedsUpdate,Ft.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var WM=new Float32Array(1);var fu=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};var ns=jg();function jg(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let a=0;a<256;++a){let c=a-127;c<-27?(n[a]=0,n[a|256]=32768,s[a]=24,s[a|256]=24):c<-14?(n[a]=1024>>-c-14,n[a|256]=1024>>-c-14|32768,s[a]=-c-1,s[a|256]=-c-1):c<=15?(n[a]=c+15<<10,n[a|256]=c+15<<10|32768,s[a]=13,s[a|256]=13):c<128?(n[a]=31744,n[a|256]=64512,s[a]=24,s[a|256]=24):(n[a]=31744,n[a|256]=64512,s[a]=13,s[a|256]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),l=new Uint32Array(64);for(let a=1;a<1024;++a){let c=a<<13,u=0;for(;(c&8388608)===0;)c<<=1,u-=8388608;c&=-8388609,u+=947912704,r[a]=c|u}for(let a=1024;a<2048;++a)r[a]=939524096+(a-1024<<13);for(let a=1;a<31;++a)o[a]=a<<23;o[31]=1199570944,o[32]=2147483648;for(let a=33;a<63;++a)o[a]=2147483648+(a-32<<23);o[63]=3347054592;for(let a=1;a<64;++a)a!==32&&(l[a]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:o,offsetTable:l}}function $g(i){Math.abs(i)>65504&&Ge("DataUtils.toHalfFloat(): Value out of range."),i=gt(i,-65504,65504),ns.floatView[0]=i;let e=ns.uint32View[0],t=e>>23&511;return ns.baseTable[t]+((e&8388607)>>ns.shiftTable[t])}function ev(i){let e=i>>10;return ns.uint32View[0]=ns.mantissaTable[ns.offsetTable[e]+(i&1023)]+ns.exponentTable[e],ns.floatView[0]}var Ui=class{static toHalfFloat(e){return $g(e)}static fromHalfFloat(e){return ev(e)}};function zu(i,e,t,n){let s=tv(n);switch(t){case bu:return i*e;case ar:return i*e/s.components*s.byteLength;case Kl:return i*e/s.components*s.byteLength;case Is:return i*e*2/s.components*s.byteLength;case Zl:return i*e*2/s.components*s.byteLength;case ra:return i*e*3/s.components*s.byteLength;case kn:return i*e*4/s.components*s.byteLength;case jl:return i*e*4/s.components*s.byteLength;case oa:case aa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case la:case ca:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ec:case nc:return Math.max(i,16)*Math.max(e,8)/4;case $l:case tc:return Math.max(i,8)*Math.max(e,8)/2;case ic:case sc:case oc:case ac:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case rc:case ha:case lc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case cc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case hc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case uc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case fc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case dc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case pc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case mc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case gc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case vc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case xc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Ac:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case yc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Mc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case _c:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case wc:case Sc:case Ec:return Math.ceil(i/4)*Math.ceil(e/4)*16;case bc:case Tc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case ua:case Rc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function tv(i){switch(i){case Rn:case wu:return{byteLength:1,components:1};case jr:case Su:case jt:return{byteLength:2,components:1};case ql:case Jl:return{byteLength:2,components:4};case jn:case Yl:case gn:return{byteLength:4,components:1};case Eu:case sa:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ge("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Rm(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function iv(i){let e=new WeakMap;function t(a,c){let u=a.array,h=a.usage,f=u.byteLength,p=i.createBuffer();i.bindBuffer(c,p),i.bufferData(c,u,h),a.onUploadCallback();let v;if(u instanceof Float32Array)v=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)v=i.HALF_FLOAT;else if(u instanceof Uint16Array)v=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)v=i.SHORT;else if(u instanceof Uint32Array)v=i.UNSIGNED_INT;else if(u instanceof Int32Array)v=i.INT;else if(u instanceof Int8Array)v=i.BYTE;else if(u instanceof Uint8Array)v=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)v=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:p,type:v,bytesPerElement:u.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,c,u){let h=c.array,f=c.updateRanges;if(i.bindBuffer(u,a),f.length===0)i.bufferSubData(u,0,h);else{f.sort(s);let p=0;for(let v=1;v<f.length;v++){let x=f[p],m=f[v];m.start<=x.start+x.count+1?x.count=Math.max(x.count,m.start+m.count-x.start):(++p,f[p]=m)}f.length=p+1;for(let v=0,x=f.length;v<x;v++){let m=f[v];i.bufferSubData(u,m.start*h.BYTES_PER_ELEMENT,h,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a,c){return a.start-c.start}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function l(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let u=e.get(a);if(u===void 0)e.set(a,t(a,c));else if(u.version<a.version){if(u.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,a,c),u.version=a.version}}return{get:r,remove:o,update:l}}var sv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,rv=`#ifdef USE_ALPHAHASH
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
#endif`,ov=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,av=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,lv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,cv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,hv=`#ifdef USE_AOMAP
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
#endif`,uv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,fv=`#ifdef USE_BATCHING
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
#endif`,dv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,pv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,mv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,gv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,vv=`#ifdef USE_IRIDESCENCE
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
#endif`,xv=`#ifdef USE_BUMPMAP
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
#endif`,Av=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,yv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Mv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,_v=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,wv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Sv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Ev=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,bv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Tv=`#define PI 3.141592653589793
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
} // validated`,Rv=`vec3 transformedNormal = objectNormal;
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
#endif`,Cv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Pv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Iv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Dv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Bv="gl_FragColor = linearToOutputTexel( gl_FragColor );",Lv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Fv=`#ifdef USE_ENVMAP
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
#endif`,Nv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Uv=`#ifdef USE_ENVMAP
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
#endif`,Hv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,zv=`#ifdef USE_ENVMAP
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
#endif`,Ov=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,kv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Vv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Gv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Wv=`#ifdef USE_GRADIENTMAP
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
}`,Xv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Qv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Yv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,qv=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Jv=`#ifdef USE_ANISOTROPY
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
#endif`,Kv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Zv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,jv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,$v=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ex=`PhysicalMaterial material;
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
#endif`,tx=`uniform sampler2D dfgLUT;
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
}`,nx=`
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
#endif`,ix=`#if defined( RE_IndirectDiffuse )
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
#endif`,sx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,rx=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,ox=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ax=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,lx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,cx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,hx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ux=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,fx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,dx=`#if defined( USE_POINTS_UV )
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
#endif`,px=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,mx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,gx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,vx=`#if defined( USE_MORPHCOLORS )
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
#endif`,xx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ax=`#ifdef USE_MORPHTARGETS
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
#endif`,yx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Mx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,_x=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,wx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Sx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ex=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,bx=`#ifdef USE_NORMALMAP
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
#endif`,Tx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Rx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Cx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Px=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ix=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Dx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Bx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Lx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Fx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Nx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ux=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Hx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,zx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ox=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,kx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Vx=`float getShadowMask() {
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
}`,Gx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Wx=`#ifdef USE_SKINNING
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
#endif`,Xx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Qx=`#ifdef USE_SKINNING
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
#endif`,Yx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,qx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Jx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Kx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Zx=`#ifdef USE_TRANSMISSION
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
#endif`,jx=`#ifdef USE_TRANSMISSION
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
#endif`,$x=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,e1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,t1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,n1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,i1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,s1=`uniform sampler2D t2D;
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
}`,r1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,o1=`uniform float backgroundBlurriness;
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
}`,a1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,l1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,c1=`#include <common>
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
}`,h1=`#if DEPTH_PACKING == 3200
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
}`,u1=`#define DISTANCE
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
}`,f1=`#define DISTANCE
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
}`,d1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,p1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,m1=`uniform float scale;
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
}`,g1=`uniform vec3 diffuse;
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
}`,v1=`#include <common>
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
}`,x1=`uniform vec3 diffuse;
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
}`,A1=`#define LAMBERT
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
}`,y1=`#define LAMBERT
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
}`,M1=`#define MATCAP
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
}`,_1=`#define MATCAP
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
}`,w1=`#define NORMAL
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
}`,S1=`#define NORMAL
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
}`,E1=`#define PHONG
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
}`,b1=`#define PHONG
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
}`,T1=`#define STANDARD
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
}`,R1=`#define STANDARD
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
}`,C1=`#define TOON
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
}`,P1=`#define TOON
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
}`,I1=`uniform float size;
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
}`,D1=`uniform vec3 diffuse;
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
}`,B1=`#include <common>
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
}`,L1=`uniform vec3 color;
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
}`,F1=`uniform float rotation;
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
}`,N1=`uniform vec3 diffuse;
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
}`,ct={alphahash_fragment:sv,alphahash_pars_fragment:rv,alphamap_fragment:ov,alphamap_pars_fragment:av,alphatest_fragment:lv,alphatest_pars_fragment:cv,aomap_fragment:hv,aomap_pars_fragment:uv,batching_pars_vertex:fv,batching_vertex:dv,begin_vertex:pv,beginnormal_vertex:mv,bsdfs:gv,iridescence_fragment:vv,bumpmap_pars_fragment:xv,clipping_planes_fragment:Av,clipping_planes_pars_fragment:yv,clipping_planes_pars_vertex:Mv,clipping_planes_vertex:_v,color_fragment:wv,color_pars_fragment:Sv,color_pars_vertex:Ev,color_vertex:bv,common:Tv,defaultnormal_vertex:Rv,displacementmap_pars_vertex:Cv,displacementmap_vertex:Pv,emissivemap_fragment:Iv,emissivemap_pars_fragment:Dv,colorspace_fragment:Bv,colorspace_pars_fragment:Lv,envmap_fragment:Fv,envmap_common_pars_fragment:Nv,envmap_pars_fragment:Uv,envmap_pars_vertex:Hv,envmap_physical_pars_fragment:Jv,envmap_vertex:zv,fog_vertex:Ov,fog_pars_vertex:kv,fog_fragment:Vv,fog_pars_fragment:Gv,gradientmap_pars_fragment:Wv,lightmap_pars_fragment:Xv,lights_lambert_fragment:Qv,lights_lambert_pars_fragment:Yv,lights_pars_begin:qv,lights_toon_fragment:Kv,lights_toon_pars_fragment:Zv,lights_phong_fragment:jv,lights_phong_pars_fragment:$v,lights_physical_fragment:ex,lights_physical_pars_fragment:tx,lights_fragment_begin:nx,lights_fragment_maps:ix,lights_fragment_end:sx,lightprobes_pars_fragment:rx,logdepthbuf_fragment:ox,logdepthbuf_pars_fragment:ax,logdepthbuf_pars_vertex:lx,logdepthbuf_vertex:cx,map_fragment:hx,map_pars_fragment:ux,map_particle_fragment:fx,map_particle_pars_fragment:dx,metalnessmap_fragment:px,metalnessmap_pars_fragment:mx,morphinstance_vertex:gx,morphcolor_vertex:vx,morphnormal_vertex:xx,morphtarget_pars_vertex:Ax,morphtarget_vertex:yx,normal_fragment_begin:Mx,normal_fragment_maps:_x,normal_pars_fragment:wx,normal_pars_vertex:Sx,normal_vertex:Ex,normalmap_pars_fragment:bx,clearcoat_normal_fragment_begin:Tx,clearcoat_normal_fragment_maps:Rx,clearcoat_pars_fragment:Cx,iridescence_pars_fragment:Px,opaque_fragment:Ix,packing:Dx,premultiplied_alpha_fragment:Bx,project_vertex:Lx,dithering_fragment:Fx,dithering_pars_fragment:Nx,roughnessmap_fragment:Ux,roughnessmap_pars_fragment:Hx,shadowmap_pars_fragment:zx,shadowmap_pars_vertex:Ox,shadowmap_vertex:kx,shadowmask_pars_fragment:Vx,skinbase_vertex:Gx,skinning_pars_vertex:Wx,skinning_vertex:Xx,skinnormal_vertex:Qx,specularmap_fragment:Yx,specularmap_pars_fragment:qx,tonemapping_fragment:Jx,tonemapping_pars_fragment:Kx,transmission_fragment:Zx,transmission_pars_fragment:jx,uv_pars_fragment:$x,uv_pars_vertex:e1,uv_vertex:t1,worldpos_vertex:n1,background_vert:i1,background_frag:s1,backgroundCube_vert:r1,backgroundCube_frag:o1,cube_vert:a1,cube_frag:l1,depth_vert:c1,depth_frag:h1,distance_vert:u1,distance_frag:f1,equirect_vert:d1,equirect_frag:p1,linedashed_vert:m1,linedashed_frag:g1,meshbasic_vert:v1,meshbasic_frag:x1,meshlambert_vert:A1,meshlambert_frag:y1,meshmatcap_vert:M1,meshmatcap_frag:_1,meshnormal_vert:w1,meshnormal_frag:S1,meshphong_vert:E1,meshphong_frag:b1,meshphysical_vert:T1,meshphysical_frag:R1,meshtoon_vert:C1,meshtoon_frag:P1,points_vert:I1,points_frag:D1,shadow_vert:B1,shadow_frag:L1,sprite_vert:F1,sprite_frag:N1},va=class extends nn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new zo(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Xr(5,5,5),r=new Gt({name:"CubemapFromEquirect",uniforms:lr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:yn,blending:sr});r.uniforms.tEquirect.value=t;let o=new Dt(s,r),l=t.minFilter;return t.minFilter===Zn&&(t.minFilter=Ct),new Yr(1,10,this).update(e,o),t.minFilter=l,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},Dc=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Yr(1,10,null),this._boxMesh=new Dt(new Xr(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===ps||e.mapping===Cs?(this._cubemapMaterial===null&&(this._cubemapMaterial=lm(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=am(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=lm(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=am(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Bc(i,e,t){return new va(i,{minFilter:Zn,generateMipmaps:e,type:jt,colorSpace:xn,depthBuffer:t})}function no(i,e,t){return new Gt({name:i,uniforms:e,vertexShader:ct.cube_vert,fragmentShader:t,side:yn,blending:sr,depthTest:!1,depthWrite:!1})}function am(i){return no(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function lm(i){return no(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var U1=256,cm=256,H1=512,Vu=class{constructor(e){this._cubeMapGenerator=new Dc(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(pa(6/r),16),U1),l=Math.min(2*o,cm),a=2/l,c=2/o,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-a*a/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=Bc(o,!1,!1),n.texture.minFilter=Ct);let h=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=z1());let f=this._blurMaterial.uniforms;return f.envMap.value=h.texture,f.falloff.value=-.5/(u*u),f.level.value=Math.log2(h.width/l),f.sourceSize.value=l,f.radius.value=o>16?Math.ceil(4*u/a):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===ps||e.mapping===Cs?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(pa(s),cm),H1);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Bc(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function z1(){return no("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ie={common:{diffuse:{value:new Ne(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new tt}},envmap:{envMap:{value:null},envMapRotation:{value:new tt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new tt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new tt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new tt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new tt},normalScale:{value:new Le(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new tt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new tt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new tt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new tt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ne(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ne(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0},uvTransform:{value:new tt}},sprite:{diffuse:{value:new Ne(16777215)},opacity:{value:1},center:{value:new Le(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}}},Gi={basic:{uniforms:Cn([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.fog]),vertexShader:ct.meshbasic_vert,fragmentShader:ct.meshbasic_frag},lambert:{uniforms:Cn([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,Ie.lights,{emissive:{value:new Ne(0)},envMapIntensity:{value:1}}]),vertexShader:ct.meshlambert_vert,fragmentShader:ct.meshlambert_frag},phong:{uniforms:Cn([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,Ie.lights,{emissive:{value:new Ne(0)},specular:{value:new Ne(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ct.meshphong_vert,fragmentShader:ct.meshphong_frag},standard:{uniforms:Cn([Ie.common,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.roughnessmap,Ie.metalnessmap,Ie.fog,Ie.lights,{emissive:{value:new Ne(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag},toon:{uniforms:Cn([Ie.common,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.gradientmap,Ie.fog,Ie.lights,{emissive:{value:new Ne(0)}}]),vertexShader:ct.meshtoon_vert,fragmentShader:ct.meshtoon_frag},matcap:{uniforms:Cn([Ie.common,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,{matcap:{value:null}}]),vertexShader:ct.meshmatcap_vert,fragmentShader:ct.meshmatcap_frag},points:{uniforms:Cn([Ie.points,Ie.fog]),vertexShader:ct.points_vert,fragmentShader:ct.points_frag},dashed:{uniforms:Cn([Ie.common,Ie.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ct.linedashed_vert,fragmentShader:ct.linedashed_frag},depth:{uniforms:Cn([Ie.common,Ie.displacementmap]),vertexShader:ct.depth_vert,fragmentShader:ct.depth_frag},normal:{uniforms:Cn([Ie.common,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,{opacity:{value:1}}]),vertexShader:ct.meshnormal_vert,fragmentShader:ct.meshnormal_frag},sprite:{uniforms:Cn([Ie.sprite,Ie.fog]),vertexShader:ct.sprite_vert,fragmentShader:ct.sprite_frag},background:{uniforms:{uvTransform:{value:new tt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ct.background_vert,fragmentShader:ct.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new tt}},vertexShader:ct.backgroundCube_vert,fragmentShader:ct.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ct.cube_vert,fragmentShader:ct.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ct.equirect_vert,fragmentShader:ct.equirect_frag},distance:{uniforms:Cn([Ie.common,Ie.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ct.distance_vert,fragmentShader:ct.distance_frag},shadow:{uniforms:Cn([Ie.lights,Ie.fog,{color:{value:new Ne(0)},opacity:{value:1}}]),vertexShader:ct.shadow_vert,fragmentShader:ct.shadow_frag}};Gi.physical={uniforms:Cn([Gi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new tt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new tt},clearcoatNormalScale:{value:new Le(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new tt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new tt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new tt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new tt},sheen:{value:0},sheenColor:{value:new Ne(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new tt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new tt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new tt},transmissionSamplerSize:{value:new Le},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new tt},attenuationDistance:{value:0},attenuationColor:{value:new Ne(0)},specularColor:{value:new Ne(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new tt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new tt},anisotropyVector:{value:new Le},anisotropyMap:{value:null},anisotropyMapTransform:{value:new tt}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag};var Pc={r:0,b:0,g:0},O1=new ke,Cm=new tt;Cm.set(-1,0,0,0,1,0,0,0,1);function k1(i,e,t,n,s,r){let o=new Ne(0),l=s===!0?0:1,a,c,u=null,h=0,f=null,p=new WeakMap,v=null;function x(T){let w=T.isScene===!0?T.background:null;if(w&&w.isTexture){let d=w.mapping;(d===ps||d===Cs||d===Ps||d===na)&&T.backgroundBlurriness>0&&w.isPMREMTexture===!1?w=m(T):w=e.get(w)}return w}function m(T){let w=T.background,d=p.get(T);d===void 0&&(d={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){d.texture.removeEventListener("dispose",d.onTextureDispose),d.texture=null,d.renderTarget.dispose(),d.renderTarget=null}},p.set(T,d));let M=T.backgroundBlurriness;if(d.texture!==w||d.version!==w.pmremVersion||d.blurriness!==M){let I=w.image;if(!(I&&(w.isCubeTexture===!0?I.length===6&&I.includes(void 0)===!1:I.height>0)))return null;v===null&&(v=new Vu(i)),d.renderTarget=v.fromTexture(w,M,d.renderTarget),d.texture!==w&&(d.texture!==null&&d.texture.removeEventListener("dispose",d.onTextureDispose),w.addEventListener("dispose",d.onTextureDispose),d.texture=w),d.version=w.pmremVersion,d.blurriness=M}return d.renderTarget.texture}function g(T){let w=!1,d=x(T);d===null?R(o,l):d&&d.isColor&&(R(d,1),w=!0);let M=i.xr.getEnvironmentBlendMode();M==="additive"?t.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||w)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(T,w){let d=x(w);d&&d.isCubeTexture?(c===void 0&&(c=new Dt(new Xr(1,1,1),new Gt({name:"BackgroundCubeMaterial",uniforms:lr(Gi.backgroundCube.uniforms),vertexShader:Gi.backgroundCube.vertexShader,fragmentShader:Gi.backgroundCube.fragmentShader,side:yn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,I,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=d,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(O1.makeRotationFromEuler(w.backgroundRotation)).transpose(),d.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Cm),c.material.toneMapped=mt.getTransfer(d.colorSpace)!==Pt,(u!==d||h!==d.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=d,h=d.version,f=i.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null)):d&&d.isTexture&&(a===void 0&&(a=new Dt(new ss(2,2),new Gt({name:"BackgroundMaterial",uniforms:lr(Gi.background.uniforms),vertexShader:Gi.background.vertexShader,fragmentShader:Gi.background.fragmentShader,side:Hi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),a.geometry.deleteAttribute("normal"),Object.defineProperty(a.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(a)),a.material.uniforms.t2D.value=d,a.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,a.material.toneMapped=mt.getTransfer(d.colorSpace)!==Pt,d.matrixAutoUpdate===!0&&d.updateMatrix(),a.material.uniforms.uvTransform.value.copy(d.matrix),(u!==d||h!==d.version||f!==i.toneMapping)&&(a.material.needsUpdate=!0,u=d,h=d.version,f=i.toneMapping),a.layers.enableAll(),T.unshift(a,a.geometry,a.material,0,0,null))}function R(T,w){T.getRGB(Pc,Nu(i)),t.buffers.color.setClear(Pc.r,Pc.g,Pc.b,w,r)}function _(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),a!==void 0&&(a.geometry.dispose(),a.material.dispose(),a=void 0),p=new WeakMap,v!==null&&(v.dispose(),v=null)}return{getClearColor:function(){return o},setClearColor:function(T,w=1){o.set(T),l=w,R(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(T){l=T,R(o,l)},render:g,addToRenderList:y,dispose:_}}function V1(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function l(L,H,D,U,k){let W=!1,G=h(L,U,D,H);r!==G&&(r=G,c(r.object)),W=p(L,U,D,k),W&&v(L,U,D,k),k!==null&&e.update(k,i.ELEMENT_ARRAY_BUFFER),(W||o)&&(o=!1,_(L,H,D,U),k!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function a(){return i.createVertexArray()}function c(L){return i.bindVertexArray(L)}function u(L){return i.deleteVertexArray(L)}function h(L,H,D,U){let k=U.wireframe===!0,W=n[H.id];W===void 0&&(W={},n[H.id]=W);let G=L.isInstancedMesh===!0?L.id:0,ie=W[G];ie===void 0&&(ie={},W[G]=ie);let X=ie[D.id];X===void 0&&(X={},ie[D.id]=X);let Z=X[k];return Z===void 0&&(Z=f(a()),X[k]=Z),Z}function f(L){let H=[],D=[],U=[];for(let k=0;k<t;k++)H[k]=0,D[k]=0,U[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:H,enabledAttributes:D,attributeDivisors:U,object:L,attributes:{},index:null}}function p(L,H,D,U){let k=r.attributes,W=H.attributes,G=0,ie=D.getAttributes();for(let X in ie)if(ie[X].location>=0){let he=k[X],me=W[X];if(me===void 0&&(X==="instanceMatrix"&&L.instanceMatrix&&(me=L.instanceMatrix),X==="instanceColor"&&L.instanceColor&&(me=L.instanceColor)),he===void 0||he.attribute!==me||me&&he.data!==me.data)return!0;G++}return r.attributesNum!==G||r.index!==U}function v(L,H,D,U){let k={},W=H.attributes,G=0,ie=D.getAttributes();for(let X in ie)if(ie[X].location>=0){let he=W[X];he===void 0&&(X==="instanceMatrix"&&L.instanceMatrix&&(he=L.instanceMatrix),X==="instanceColor"&&L.instanceColor&&(he=L.instanceColor));let me={};me.attribute=he,he&&he.data&&(me.data=he.data),k[X]=me,G++}r.attributes=k,r.attributesNum=G,r.index=U}function x(){let L=r.newAttributes;for(let H=0,D=L.length;H<D;H++)L[H]=0}function m(L){g(L,0)}function g(L,H){let D=r.newAttributes,U=r.enabledAttributes,k=r.attributeDivisors;D[L]=1,U[L]===0&&(i.enableVertexAttribArray(L),U[L]=1),k[L]!==H&&(i.vertexAttribDivisor(L,H),k[L]=H)}function y(){let L=r.newAttributes,H=r.enabledAttributes;for(let D=0,U=H.length;D<U;D++)H[D]!==L[D]&&(i.disableVertexAttribArray(D),H[D]=0)}function R(L,H,D,U,k,W,G){G===!0?i.vertexAttribIPointer(L,H,D,k,W):i.vertexAttribPointer(L,H,D,U,k,W)}function _(L,H,D,U){x();let k=U.attributes,W=D.getAttributes(),G=H.defaultAttributeValues;for(let ie in W){let X=W[ie];if(X.location>=0){let Z=k[ie];if(Z===void 0&&(ie==="instanceMatrix"&&L.instanceMatrix&&(Z=L.instanceMatrix),ie==="instanceColor"&&L.instanceColor&&(Z=L.instanceColor)),Z!==void 0){let he=Z.normalized,me=Z.itemSize,Pe=e.get(Z);if(Pe===void 0)continue;let j=Pe.buffer,ve=Pe.type,Te=Pe.bytesPerElement,Fe=ve===i.INT||ve===i.UNSIGNED_INT||Z.gpuType===Yl;if(Z.isInterleavedBufferAttribute){let Me=Z.data,Qe=Me.isInterleavedBuffer===!0?Me.stride:Me.itemSize,ae=Z.offset;if(Me.isInstancedInterleavedBuffer||Me.isInstancedBufferAttribute){for(let re=0;re<X.locationSize;re++)g(X.location+re,Me.meshPerAttribute);L.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=Me.meshPerAttribute*Me.count)}else for(let re=0;re<X.locationSize;re++)m(X.location+re);i.bindBuffer(i.ARRAY_BUFFER,j);for(let re=0;re<X.locationSize;re++)R(X.location+re,me/X.locationSize,ve,he,Qe*Te,(ae+me/X.locationSize*re)*Te,Fe)}else{if(Z.isInstancedBufferAttribute){for(let Me=0;Me<X.locationSize;Me++)g(X.location+Me,Z.meshPerAttribute);L.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let Me=0;Me<X.locationSize;Me++)m(X.location+Me);i.bindBuffer(i.ARRAY_BUFFER,j);for(let Me=0;Me<X.locationSize;Me++)R(X.location+Me,me/X.locationSize,ve,he,me*Te,me/X.locationSize*Me*Te,Fe)}}else if(G!==void 0){let he=G[ie];if(he!==void 0)switch(he.length){case 2:i.vertexAttrib2fv(X.location,he);break;case 3:i.vertexAttrib3fv(X.location,he);break;case 4:i.vertexAttrib4fv(X.location,he);break;default:i.vertexAttrib1fv(X.location,he)}}}}y()}function T(){I();for(let L in n){let H=n[L];for(let D in H){let U=H[D];for(let k in U){let W=U[k];for(let G in W)u(W[G].object),delete W[G];delete U[k]}}delete n[L]}}function w(L){if(n[L.id]===void 0)return;let H=n[L.id];for(let D in H){let U=H[D];for(let k in U){let W=U[k];for(let G in W)u(W[G].object),delete W[G];delete U[k]}}delete n[L.id]}function d(L){for(let H in n){let D=n[H];for(let U in D){let k=D[U];if(k[L.id]===void 0)continue;let W=k[L.id];for(let G in W)u(W[G].object),delete W[G];delete k[L.id]}}}function M(L){for(let H in n){let D=n[H],U=L.isInstancedMesh===!0?L.id:0,k=D[U];if(k!==void 0){for(let W in k){let G=k[W];for(let ie in G)u(G[ie].object),delete G[ie];delete k[W]}delete D[U],Object.keys(D).length===0&&delete n[H]}}}function I(){P(),o=!0,r!==s&&(r=s,c(r.object))}function P(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:I,resetDefaultState:P,dispose:T,releaseStatesOfGeometry:w,releaseStatesOfObject:M,releaseStatesOfProgram:d,initAttributes:x,enableAttribute:m,disableUnusedAttributes:y}}function G1(i,e,t){let n;function s(a){n=a}function r(a,c){i.drawArrays(n,a,c),t.update(c,n,1)}function o(a,c,u){u!==0&&(i.drawArraysInstanced(n,a,c,u),t.update(c,n,u))}function l(a,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,a,0,c,0,u);let f=0;for(let p=0;p<u;p++)f+=c[p];t.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=l}function W1(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let d=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(d.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(d){return!(d!==kn&&n.convert(d)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(d){let M=d===jt&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(d!==Rn&&d!==gn&&!M&&n.convert(d)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function a(d){if(d==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";d="mediump"}return d==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=a(c);u!==c&&(Ge("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&Ge("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&Ge("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),R=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:a,textureFormatReadable:o,textureTypeReadable:l,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:h,maxTextures:p,maxVertexTextures:v,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:y,maxVaryings:R,maxFragmentUniforms:_,maxSamples:T,samples:w}}function X1(i){let e=this,t=null,n=0,s=!1,r=!1,o=new Qn,l=new tt,a={value:null,needsUpdate:!1};this.uniform=a,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let p=h.length!==0||f||n!==0||s;return s=f,n=h.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,p){let v=h.clippingPlanes,x=h.clipIntersection,m=h.clipShadows,g=i.get(h);if(!s||v===null||v.length===0||r&&!m)r?u(null):c();else{let y=r?0:n,R=y*4,_=g.clippingState||null;a.value=_,_=u(v,f,R,p);for(let T=0;T!==R;++T)_[T]=t[T];g.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function c(){a.value!==t&&(a.value=t,a.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,f,p,v){let x=h!==null?h.length:0,m=null;if(x!==0){if(m=a.value,v!==!0||m===null){let g=p+x*4,y=f.matrixWorldInverse;l.getNormalMatrix(y),(m===null||m.length<g)&&(m=new Float32Array(g));for(let R=0,_=p;R!==x;++R,_+=4)o.copy(h[R]).applyMatrix4(y,l),o.normal.toArray(m,_),m[_+3]=o.constant}a.value=m,a.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}var hm=256,Q1=3,Y1=20,Pm=256,Im=16,q1=3,J1=new N,K1=new Ne,Lc=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Dc(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:l=J1}=r,a=this._renderer;this._setSize(o);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let h=a.autoClear,f=a.autoClearColor,p=a.autoClearDepth,v=a.autoClearStencil,x=e.background;a.autoClear=!0,a.autoClearColor=!0,a.autoClearDepth=!0,a.autoClearStencil=!0,x===null&&(e.background=a.getClearColor(K1));let m=new Yr(n,s,u);return m.position.copy(l),m.update(a,e),a.autoClear=h,a.autoClearColor=f,a.autoClearDepth=p,a.autoClearStencil=v,e.background=x,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(hm,pa(e))}_fromTexture(e,t){e.mapping===ps||e.mapping===Cs?this._setSize(e.image.length===0?hm:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Bc(e,!1,!1),n=Math.log2(e)-Q1;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Bc(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Z1(),this._integrationMaterial=j1());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Im);for(let o=0;o<=n;o++){let l=i.lodToRoughness(o,n);if(o>n-q1)r.roughness.value=l,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let a=l>0?Math.log2(t)+.5*Math.log2(6/(Pm*Math.pow(l,4)))+.5:0;s.roughness.value=l,s.lodBias.value=a,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=$1());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function Z1(){return no("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Pm}u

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
	`)}function j1(){return no("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Im}},`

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
	`)}function $1(){return no("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Y1}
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
	`)}function eA(i){let e=new WeakMap,t=new WeakMap,n=null;function s(f,p=!1){return f==null?null:p?o(f):r(f)}function r(f){if(f&&f.isTexture){let p=f.mapping;if(p===Ps||p===na)if(e.has(f)){let v=e.get(f).texture;return l(v,f.mapping)}else{let v=f.image;if(v&&v.height>0){let x=new va(v.height);return x.fromEquirectangularTexture(i,f),e.set(f,x),f.addEventListener("dispose",c),l(x.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let p=f.mapping,v=p===Ps||p===na,x=p===ps||p===Cs;if(v||x){let m=t.get(f),g=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return n===null&&(n=new Lc(i)),m=v?n.fromEquirectangular(f,m):n.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),m.texture;if(m!==void 0)return m.texture;{let y=f.image;return v&&y&&y.height>0||x&&y&&a(y)?(n===null&&(n=new Lc(i)),m=v?n.fromEquirectangular(f):n.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),f.addEventListener("dispose",u),m.texture):null}}}return f}function l(f,p){return p===Ps?f.mapping=ps:p===na&&(f.mapping=Cs),f}function a(f){let p=0,v=6;for(let x=0;x<v;x++)f[x]!==void 0&&p++;return p===v}function c(f){let p=f.target;p.removeEventListener("dispose",c);let v=e.get(p);v!==void 0&&(e.delete(p),v.dispose())}function u(f){let p=f.target;p.removeEventListener("dispose",u);let v=t.get(p);v!==void 0&&(t.delete(p),v.dispose())}function h(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:h}}function tA(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&si("WebGLRenderer: "+n+" extension not supported."),s}}}function nA(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(v=>delete s[v]);function l(v){a(v.target)}function a(v){v.index!==null&&e.remove(v.index);for(let m in v.attributes)e.remove(v.attributes[m]);v.removeEventListener("dispose",l),delete s[v.id],o.unregister(v);let x=r.get(v);x&&(e.remove(x),r.delete(v)),n.releaseStatesOfGeometry(v),v.isInstancedBufferGeometry===!0&&delete v._maxInstanceCount,t.memory.geometries--}function c(v,x){return s[x.id]!==void 0||(x.addEventListener("dispose",l),s[x.id]=new WeakRef(x),o.register(x,x.id,x),t.memory.geometries++),x}function u(v){let x=v.attributes;for(let m in x)e.update(x[m],i.ARRAY_BUFFER)}function h(v){let x=v.index,m=v.attributes.position,g=0;if(m===void 0)return;let y=x!==null?x.count:m.count-1,R=m.count>=65535?zr:Hr,_=new R(Math.ceil(y/3)*6,1),T=_.array;if(x!==null){let d=x.array;g=x.version;for(let M=0,I=0;M<y;M+=3){let P=d[M+0],L=d[M+1],H=d[M+2];T[I++]=P,T[I++]=L,T[I++]=L,T[I++]=H,T[I++]=H,T[I++]=P}}else{g=m.version;for(let d=0,M=0;d<y;d+=3){let I=d+0,P=d+1,L=d+2;T[M++]=I,T[M++]=P,T[M++]=P,T[M++]=L,T[M++]=L,T[M++]=I}}_.version=g;let w=r.get(v);w&&e.remove(w),r.set(v,_)}function f(v){let x=r.get(v);if(x){let m=v.index;m!==null&&x.version<m.version&&h(v)}else h(v);return r.get(v)}function p(){for(let v in s){let x=s[v].deref();x!==void 0&&a(x)}}return{get:c,update:u,getWireframeAttribute:f,dispose:p}}function iA(i,e,t){let n;function s(h){n=h}let r,o;function l(h){r=h.type,o=h.bytesPerElement}function a(h,f){i.drawElements(n,f,r,h*o),t.update(f,n,1)}function c(h,f,p){p!==0&&(i.drawElementsInstanced(n,f,r,h*o,p),t.update(f,n,p))}function u(h,f,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,h,0,p);let x=0;for(let m=0;m<p;m++)x+=f[m];t.update(x,n,1)}this.setMode=s,this.setIndex=l,this.render=a,this.renderInstances=c,this.renderMultiDraw=u}function sA(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,l){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=l*(r/3);break;case i.LINES:t.lines+=l*(r/2);break;case i.LINE_STRIP:t.lines+=l*(r-1);break;case i.LINE_LOOP:t.lines+=l*r;break;case i.POINTS:t.points+=l*r;break;default:Je("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function rA(i,e,t){let n=new WeakMap,s=new nt;function r(o,l,a){let c=o.morphTargetInfluences,u=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,h=u!==void 0?u.length:0,f=n.get(l);if(f===void 0||f.count!==h){let I=function(){d.dispose(),n.delete(l),l.removeEventListener("dispose",I)};f!==void 0&&f.texture.dispose();let p=l.morphAttributes.position!==void 0,v=l.morphAttributes.normal!==void 0,x=l.morphAttributes.color!==void 0,m=l.morphAttributes.position||[],g=l.morphAttributes.normal||[],y=l.morphAttributes.color||[],R=0;p===!0&&(R=1),v===!0&&(R=2),x===!0&&(R=3);let _=l.attributes.position.count*R,T=1;_>e.maxTextureSize&&(T=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let w=new Float32Array(_*T*4*h),d=new Do(w,_,T,h);d.type=gn,d.needsUpdate=!0;let M=R*4;for(let P=0;P<h;P++){let L=m[P],H=g[P],D=y[P],U=_*T*4*P;for(let k=0;k<L.count;k++){let W=k*M;p===!0&&(s.fromBufferAttribute(L,k),w[U+W+0]=s.x,w[U+W+1]=s.y,w[U+W+2]=s.z,w[U+W+3]=0),v===!0&&(s.fromBufferAttribute(H,k),w[U+W+4]=s.x,w[U+W+5]=s.y,w[U+W+6]=s.z,w[U+W+7]=0),x===!0&&(s.fromBufferAttribute(D,k),w[U+W+8]=s.x,w[U+W+9]=s.y,w[U+W+10]=s.z,w[U+W+11]=D.itemSize===4?s.w:1)}}f={count:h,texture:d,size:new Le(_,T)},n.set(l,f),l.addEventListener("dispose",I)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)a.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let p=0;for(let x=0;x<c.length;x++)p+=c[x];let v=l.morphTargetsRelative?1:1-p;a.getUniforms().setValue(i,"morphTargetBaseInfluence",v),a.getUniforms().setValue(i,"morphTargetInfluences",c)}a.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),a.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function oA(i,e,t,n,s){let r=new WeakMap;function o(c){let u=s.render.frame,h=c.geometry,f=e.get(c,h);if(r.get(f)!==u&&(e.update(f),r.set(f,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),r.get(c)!==u&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==u&&(p.update(),r.set(p,u))}return f}function l(){r=new WeakMap}function a(c){let u=c.target;u.removeEventListener("dispose",a),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:l}}var aA={[gu]:"LINEAR_TONE_MAPPING",[vu]:"REINHARD_TONE_MAPPING",[xu]:"CINEON_TONE_MAPPING",[ta]:"ACES_FILMIC_TONE_MAPPING",[yu]:"AGX_TONE_MAPPING",[Mu]:"NEUTRAL_TONE_MAPPING",[Au]:"CUSTOM_TONE_MAPPING"};function lA(i,e,t,n,s,r){let o=new nn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,a=null,c=null,u=new rt;u.setAttribute("position",new Xe([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Xe([0,2,0,0,2,0],2));let h=new Bl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Dt(u,h),p=new cs(-1,1,1,-1,0,1),v=null,x=null,m=!1,g,y=null,R=[],_=!1,T=performance.now();this.setSize=function(w,d){o.setSize(w,d),l!==null&&l.setSize(w,d),a!==null&&a.setSize(w,d);for(let M=0;M<R.length;M++){let I=R[M];I.setSize&&I.setSize(w,d)}},this.setEffects=function(w){R=w,_=R.length>0&&R[0].isRenderPass===!0;let d=o.width,M=o.height;R.length>0&&l===null&&(l=new nn(d,M,{type:jt,depthBuffer:!1,stencilBuffer:!1}),a=new nn(d,M,{type:jt,depthBuffer:!1,stencilBuffer:!1}));let I=s===!0&&R.some(P=>P.needsDepthTexture===!0);I!==(o.depthTexture!==null)&&(I===!0&&c===null&&(c=new yi(d,M),r===!0&&(c.format=Oi,c.type=or)),o.dispose(),o.depthTexture=I?c:null,o.resolveDepthBuffer=I,o.storeMultisampledDepthBuffer=I);for(let P=0;P<R.length;P++){let L=R[P];L.setSize&&L.setSize(d,M),I&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(c)}},this.begin=function(w,d){if(m||w.toneMapping===zi&&R.length===0)return!1;if(y=d,d!==null){let M=d.width,I=d.height;(o.width!==M||o.height!==I)&&this.setSize(M,I)}return _===!1&&w.setRenderTarget(o),g=w.toneMapping,w.toneMapping=zi,!0},this.hasRenderPass=function(){return _},this.end=function(w){w.toneMapping=g,m=!0;let d=performance.now(),M=(d-T)/1e3;T=d;let I=o,P=l;for(let L=0;L<R.length;L++){let H=R[L];H.enabled!==!1&&(H.render(w,P,I,M),H.needsSwap!==!1&&(I=P,P=P===l?a:l))}if(v!==w.outputColorSpace||x!==w.toneMapping){v=w.outputColorSpace,x=w.toneMapping,h.defines={},mt.getTransfer(v)===Pt&&(h.defines.SRGB_TRANSFER="");let L=aA[x];L&&(h.defines[L]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=I.texture,w.setRenderTarget(y),w.render(f,p),y=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),l!==null&&l.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),u.dispose(),h.dispose()}}var Dm=new ln,Bm=new yi(1,1),Lm=new ko(1),Fm=new Do,Nm=new Rl,Um=new zo,um=[],fm=[],dm=new Float32Array(16),pm=new Float32Array(9),mm=new Float32Array(4);function io(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=um[s];if(r===void 0&&(r=new Float32Array(s),um[s]=r),e!==0){n.toArray(r,0);for(let o=1,l=0;o!==e;++o)l+=t,i[o].toArray(r,l)}return r}function cn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function hn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Nc(i,e){let t=fm[e];t===void 0&&(t=new Int32Array(e),fm[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function cA(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function hA(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(cn(t,e))return;i.uniform2fv(this.addr,e),hn(t,e)}}function uA(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(cn(t,e))return;i.uniform3fv(this.addr,e),hn(t,e)}}function fA(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(cn(t,e))return;i.uniform4fv(this.addr,e),hn(t,e)}}function dA(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(cn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),hn(t,e)}else{if(cn(t,n))return;mm.set(n),i.uniformMatrix2fv(this.addr,!1,mm),hn(t,n)}}function pA(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(cn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),hn(t,e)}else{if(cn(t,n))return;pm.set(n),i.uniformMatrix3fv(this.addr,!1,pm),hn(t,n)}}function mA(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(cn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),hn(t,e)}else{if(cn(t,n))return;dm.set(n),i.uniformMatrix4fv(this.addr,!1,dm),hn(t,n)}}function gA(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function vA(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(cn(t,e))return;i.uniform2iv(this.addr,e),hn(t,e)}}function xA(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(cn(t,e))return;i.uniform3iv(this.addr,e),hn(t,e)}}function AA(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(cn(t,e))return;i.uniform4iv(this.addr,e),hn(t,e)}}function yA(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function MA(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(cn(t,e))return;i.uniform2uiv(this.addr,e),hn(t,e)}}function _A(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(cn(t,e))return;i.uniform3uiv(this.addr,e),hn(t,e)}}function wA(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(cn(t,e))return;i.uniform4uiv(this.addr,e),hn(t,e)}}function Uc(i){return i.version===0&&(i.compareFunction=Pu,i.needsUpdate=!0),i}function SA(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Uc(Bm):r=Dm,t.setTexture2D(e||r,s)}function EA(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Nm,s)}function bA(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Uc(Lm):r=Um,t.setTextureCube(e||r,s)}function TA(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Fm,s)}function RA(i){switch(i){case 5126:return cA;case 35664:return hA;case 35665:return uA;case 35666:return fA;case 35674:return dA;case 35675:return pA;case 35676:return mA;case 5124:case 35670:return gA;case 35667:case 35671:return vA;case 35668:case 35672:return xA;case 35669:case 35673:return AA;case 5125:return yA;case 36294:return MA;case 36295:return _A;case 36296:return wA;case 35678:case 36198:case 36298:case 36306:case 35682:return SA;case 35679:case 36299:case 36307:return EA;case 35680:case 36300:case 36308:case 36293:return bA;case 36289:case 36303:case 36311:case 36292:return TA}}function CA(i,e){i.uniform1fv(this.addr,e)}function PA(i,e){let t=io(e,this.size,2);i.uniform2fv(this.addr,t)}function IA(i,e){let t=io(e,this.size,3);i.uniform3fv(this.addr,t)}function DA(i,e){let t=io(e,this.size,4);i.uniform4fv(this.addr,t)}function BA(i,e){let t=io(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function LA(i,e){let t=io(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function FA(i,e){let t=io(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function NA(i,e){i.uniform1iv(this.addr,e)}function UA(i,e){i.uniform2iv(this.addr,e)}function HA(i,e){i.uniform3iv(this.addr,e)}function zA(i,e){i.uniform4iv(this.addr,e)}function OA(i,e){i.uniform1uiv(this.addr,e)}function kA(i,e){i.uniform2uiv(this.addr,e)}function VA(i,e){i.uniform3uiv(this.addr,e)}function GA(i,e){i.uniform4uiv(this.addr,e)}function WA(i,e,t){let n=this.cache,s=e.length,r=Nc(t,s);cn(n,r)||(i.uniform1iv(this.addr,r),hn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Uc(Bm):o=Dm;for(let l=0;l!==s;++l)t.setTexture2D(e[l]||o,r[l])}function XA(i,e,t){let n=this.cache,s=e.length,r=Nc(t,s);cn(n,r)||(i.uniform1iv(this.addr,r),hn(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Nm,r[o])}function QA(i,e,t){let n=this.cache,s=e.length,r=Nc(t,s);cn(n,r)||(i.uniform1iv(this.addr,r),hn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Uc(Lm):o=Um;for(let l=0;l!==s;++l)t.setTextureCube(e[l]||o,r[l])}function YA(i,e,t){let n=this.cache,s=e.length,r=Nc(t,s);cn(n,r)||(i.uniform1iv(this.addr,r),hn(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Fm,r[o])}function qA(i){switch(i){case 5126:return CA;case 35664:return PA;case 35665:return IA;case 35666:return DA;case 35674:return BA;case 35675:return LA;case 35676:return FA;case 5124:case 35670:return NA;case 35667:case 35671:return UA;case 35668:case 35672:return HA;case 35669:case 35673:return zA;case 5125:return OA;case 36294:return kA;case 36295:return VA;case 36296:return GA;case 35678:case 36198:case 36298:case 36306:case 35682:return WA;case 35679:case 36299:case 36307:return XA;case 35680:case 36300:case 36308:case 36293:return QA;case 36289:case 36303:case 36311:case 36292:return YA}}var Gu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=RA(t.type)}},Wu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=qA(t.type)}},Xu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let l=s[r];l.setValue(e,t[l.id],n)}}},Ou=/(\w+)(\])?(\[|\.)?/g;function gm(i,e){i.seq.push(e),i.map[e.id]=e}function JA(i,e,t){let n=i.name,s=n.length;for(Ou.lastIndex=0;;){let r=Ou.exec(n),o=Ou.lastIndex,l=r[1],a=r[2]==="]",c=r[3];if(a&&(l=l|0),c===void 0||c==="["&&o+2===s){gm(t,c===void 0?new Gu(l,i,e):new Wu(l,i,e));break}else{let h=t.map[l];h===void 0&&(h=new Xu(l),gm(t,h)),t=h}}}var to=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let l=e.getActiveUniform(t,o),a=e.getUniformLocation(t,l.name);JA(l,a,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let l=t[r],a=n[l.id];a.needsUpdate!==!1&&l.setValue(e,a.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function vm(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var KA=37297,ZA=0;function jA(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let l=o+1;n.push(`${l===e?">":" "} ${l}: ${t[o]}`)}return n.join(`
`)}var xm=new tt;function $A(i){mt._getMatrix(xm,mt.workingColorSpace,i);let e=`mat3( ${xm.elements.map(t=>t.toFixed(4))} )`;switch(mt.getTransfer(i)){case Po:return[e,"LinearTransferOETF"];case Pt:return[e,"sRGBTransferOETF"];default:return Ge("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Am(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let l=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+jA(i.getShaderSource(e),l)}else return r}function ey(i,e){let t=$A(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var ty={[gu]:"Linear",[vu]:"Reinhard",[xu]:"Cineon",[ta]:"ACESFilmic",[yu]:"AgX",[Mu]:"Neutral",[Au]:"Custom"};function ny(i,e){let t=ty[e];return t===void 0?(Ge("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Ic=new N;function iy(){mt.getLuminanceCoefficients(Ic);let i=Ic.x.toFixed(4),e=Ic.y.toFixed(4),t=Ic.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function sy(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ga).join(`
`)}function ry(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function oy(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,l=1;r.type===i.FLOAT_MAT2&&(l=2),r.type===i.FLOAT_MAT3&&(l=3),r.type===i.FLOAT_MAT4&&(l=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:l}}return t}function ga(i){return i!==""}function ym(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Mm(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var ay=/^[ \t]*#include +<([\w\d./]+)>/gm;function Qu(i){return i.replace(ay,ly)}function ly(i,e){let t=ct[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Qu(t)}var cy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function _m(i){return i.replace(cy,hy)}function hy(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function wm(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var uy={[ir]:"SHADOWMAP_TYPE_PCF",[qr]:"SHADOWMAP_TYPE_VSM"};function fy(i){return uy[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var dy={[Cs]:"ENVMAP_MODE_REFRACTION"};function py(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":dy[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var my={[Xl]:"ENVMAP_BLENDING_MULTIPLY",[kp]:"ENVMAP_BLENDING_MIX",[Vp]:"ENVMAP_BLENDING_ADD"};function gy(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":my[i.combine]||"ENVMAP_BLENDING_NONE"}function vy(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,l=t.fragmentShader,a=fy(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=py(t),h=gy(t),f=sy(t),p=ry(r),v=s.createProgram(),x,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(ga).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(ga).join(`
`),m.length>0&&(m+=`
`)):(x=[wm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+a:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ga).join(`
`),m=[wm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+a:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==zi?"#define TONE_MAPPING":"",t.toneMapping!==zi?ct.tonemapping_pars_fragment:"",t.toneMapping!==zi?ny("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ct.colorspace_pars_fragment,ey("linearToOutputTexel",t.outputColorSpace),iy(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ga).join(`
`)),o=Qu(o),o=ym(o,t),o=Mm(o,t),l=Qu(l),l=ym(l,t),l=Mm(l,t),o=_m(o),l=_m(l),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",t.glslVersion===Du?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Du?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=g+x+o,R=g+m+l,_=vm(s,s.VERTEX_SHADER,y),T=vm(s,s.FRAGMENT_SHADER,R);s.attachShader(v,_),s.attachShader(v,T),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function w(P){if(i.debug.checkShaderErrors){let L=s.getProgramInfoLog(v)||"",H=s.getShaderInfoLog(_)||"",D=s.getShaderInfoLog(T)||"",U=L.trim(),k=H.trim(),W=D.trim(),G=!0,ie=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(G=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,_,T);else{let X=Am(s,_,"vertex"),Z=Am(s,T,"fragment");Je("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+U+`
`+X+`
`+Z)}else U!==""?Ge("WebGLProgram: Program Info Log:",U):(k===""||W==="")&&(ie=!1);ie&&(P.diagnostics={runnable:G,programLog:U,vertexShader:{log:k,prefix:x},fragmentShader:{log:W,prefix:m}})}s.deleteShader(_),s.deleteShader(T),d=new to(s,v),M=oy(s,v)}let d;this.getUniforms=function(){return d===void 0&&w(this),d};let M;this.getAttributes=function(){return M===void 0&&w(this),M};let I=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(v,KA)),I},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=ZA++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=_,this.fragmentShader=T,this}var xy=0,Yu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new qu(e),t.set(e,n)),n}},qu=class{constructor(e){this.id=xy++,this.code=e,this.usedTimes=0}};function Ay(i){return i===Is||i===ha||i===ua}function yy(i,e,t,n,s,r){let o=new Bo,l=new Yu,a=new Set,c=[],u=new Map,h=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(d){return a.add(d),d===0?"uv":`uv${d}`}function v(d,M,I,P,L,H){let D=P.fog,U=L.geometry,k=d.isMeshStandardMaterial||d.isMeshLambertMaterial||d.isMeshPhongMaterial?P.environment:null,W=d.isMeshStandardMaterial||d.isMeshLambertMaterial&&!d.envMap||d.isMeshPhongMaterial&&!d.envMap,G=e.get(d.envMap||k,W),ie=f[d.type],X=n.precision;d.precision!==null&&(X=n.getMaxPrecision(d.precision),X!==d.precision&&Ge("WebGLProgram.getParameters:",d.precision,"not supported, using",X,"instead."));let Z=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,he=Z!==void 0?Z.length:0,me=0;U.morphAttributes.position!==void 0&&(me=1),U.morphAttributes.normal!==void 0&&(me=2),U.morphAttributes.color!==void 0&&(me=3);let Pe,j,ve,Te;if(ie){let Ce=Gi[ie];Pe=Ce.vertexShader,j=Ce.fragmentShader}else{Pe=d.vertexShader,j=d.fragmentShader;let Ce=l.getVertexShaderStage(d),pt=l.getFragmentShaderStage(d);l.update(d,Ce,pt),ve=Ce.id,Te=pt.id}let Fe=i.getRenderTarget(),Me=i.state.buffers.depth.getReversed(),Qe=L.isInstancedMesh===!0,ae=L.isBatchedMesh===!0,re=!!d.map,Ee=!!d.matcap,Ue=!!G,xe=Ue&&G.isPMREMTexture===!0,ut=!!d.aoMap,Ze=!!d.lightMap,Mt=!!d.bumpMap&&d.wireframe===!1,ft=!!d.normalMap,We=!!d.displacementMap,at=!!d.emissiveMap,et=!!d.metalnessMap,Et=!!d.roughnessMap,Ot=d.anisotropy>0,E=d.clearcoat>0,O=d.diffuseRoughness>0,K=d.dispersion>0,V=d.retroreflectivity>0,Y=d.iridescence>0,Ae=d.sheen>0,de=d.transmission>0,ue=Ot&&!!d.anisotropyMap,b=E&&!!d.clearcoatMap,S=E&&!!d.clearcoatNormalMap,F=E&&!!d.clearcoatRoughnessMap,$=O&&!!d.diffuseRoughnessMap,te=Y&&!!d.iridescenceMap,oe=Y&&!!d.iridescenceThicknessMap,ce=Ae&&!!d.sheenColorMap,Q=Ae&&!!d.sheenRoughnessMap,ee=!!d.specularMap,ge=!!d.specularColorMap,De=!!d.specularIntensityMap,B=de&&!!d.transmissionMap,se=de&&!!d.thicknessMap,fe=!!d.gradientMap,ye=!!d.alphaMap,be=d.alphaTest>0,Re=!!d.alphaHash,Ke=!!d.extensions,pe=zi;d.toneMapped&&(Fe===null||Fe.isXRRenderTarget===!0)&&(pe=i.toneMapping);let dt=xe?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,Ve={shaderID:ie,shaderType:d.type,shaderName:d.name,vertexShader:Pe,fragmentShader:j,defines:d.defines,customVertexShaderID:ve,customFragmentShaderID:Te,isRawShaderMaterial:d.isRawShaderMaterial===!0,glslVersion:d.glslVersion,precision:X,batching:ae,batchingColor:ae&&L._colorsTexture!==null,instancing:Qe,instancingColor:Qe&&L.instanceColor!==null,instancingMorph:Qe&&L.morphTexture!==null,outputColorSpace:Fe===null?i.outputColorSpace:Fe.isXRRenderTarget===!0?Fe.texture.colorSpace:mt.workingColorSpace,alphaToCoverage:!!d.alphaToCoverage,map:re,matcap:Ee,envMap:Ue,envMapMode:Ue&&G.mapping,envMapPMREM:xe,envMapMaxLod:xe?dt.length-1:null,envMapSize:xe?dt[0].width:null,aoMap:ut,lightMap:Ze,bumpMap:Mt,normalMap:ft,displacementMap:We,emissiveMap:at,normalMapObjectSpace:ft&&d.normalMapType===Qp,normalMapTangentSpace:ft&&d.normalMapType===da,packedNormalMap:ft&&d.normalMapType===da&&Ay(d.normalMap.format),metalnessMap:et,roughnessMap:Et,anisotropy:Ot,anisotropyMap:ue,clearcoat:E,clearcoatMap:b,clearcoatNormalMap:S,clearcoatRoughnessMap:F,diffuseRoughness:O,diffuseRoughnessMap:$,dispersion:K,retroreflection:V,iridescence:Y,iridescenceMap:te,iridescenceThicknessMap:oe,sheen:Ae,sheenColorMap:ce,sheenRoughnessMap:Q,specularMap:ee,specularColorMap:ge,specularIntensityMap:De,transmission:de,transmissionMap:B,thicknessMap:se,gradientMap:fe,opaque:d.transparent===!1&&d.blending===Jr&&d.alphaToCoverage===!1,alphaMap:ye,alphaTest:be,alphaHash:Re,combine:d.combine,mapUv:re&&p(d.map.channel),aoMapUv:ut&&p(d.aoMap.channel),lightMapUv:Ze&&p(d.lightMap.channel),bumpMapUv:Mt&&p(d.bumpMap.channel),normalMapUv:ft&&p(d.normalMap.channel),displacementMapUv:We&&p(d.displacementMap.channel),emissiveMapUv:at&&p(d.emissiveMap.channel),metalnessMapUv:et&&p(d.metalnessMap.channel),roughnessMapUv:Et&&p(d.roughnessMap.channel),anisotropyMapUv:ue&&p(d.anisotropyMap.channel),clearcoatMapUv:b&&p(d.clearcoatMap.channel),clearcoatNormalMapUv:S&&p(d.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:F&&p(d.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:$&&p(d.diffuseRoughnessMap.channel),iridescenceMapUv:te&&p(d.iridescenceMap.channel),iridescenceThicknessMapUv:oe&&p(d.iridescenceThicknessMap.channel),sheenColorMapUv:ce&&p(d.sheenColorMap.channel),sheenRoughnessMapUv:Q&&p(d.sheenRoughnessMap.channel),specularMapUv:ee&&p(d.specularMap.channel),specularColorMapUv:ge&&p(d.specularColorMap.channel),specularIntensityMapUv:De&&p(d.specularIntensityMap.channel),transmissionMapUv:B&&p(d.transmissionMap.channel),thicknessMapUv:se&&p(d.thicknessMap.channel),alphaMapUv:ye&&p(d.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(ft||Ot),vertexNormals:!!U.attributes.normal,vertexColors:d.vertexColors,vertexAlphas:d.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!U.attributes.uv&&(re||ye),fog:!!D,useFog:d.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:d.wireframe===!1&&(d.flatShading===!0||U.attributes.normal===void 0&&ft===!1&&(d.isMeshLambertMaterial||d.isMeshPhongMaterial||d.isMeshStandardMaterial||d.isMeshPhysicalMaterial)),sizeAttenuation:d.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:Me,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:U.attributes.position!==void 0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:he,morphTextureStride:me,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbeGrids:H.filter(Ce=>Ce.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:d.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:pe,decodeVideoTexture:re&&d.map.isVideoTexture===!0&&mt.getTransfer(d.map.colorSpace)===Pt,decodeVideoTextureEmissive:at&&d.emissiveMap.isVideoTexture===!0&&mt.getTransfer(d.emissiveMap.colorSpace)===Pt,premultipliedAlpha:d.premultipliedAlpha,doubleSided:d.side===Tt,flipSided:d.side===yn,useDepthPacking:d.depthPacking>=0,depthPacking:d.depthPacking||0,index0AttributeName:d.index0AttributeName,extensionClipCullDistance:Ke&&d.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ke&&d.extensions.multiDraw===!0||ae)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:d.customProgramCacheKey()};return Ve.vertexUv1s=a.has(1),Ve.vertexUv2s=a.has(2),Ve.vertexUv3s=a.has(3),a.clear(),Ve}function x(d){let M=[];if(d.shaderID?M.push(d.shaderID):(M.push(d.customVertexShaderID),M.push(d.customFragmentShaderID)),d.defines!==void 0)for(let I in d.defines)M.push(I),M.push(d.defines[I]);return d.isRawShaderMaterial===!1&&(m(M,d),g(M,d)),M.push(d.customProgramCacheKey),M.join()}function m(d,M){d.push(M.precision),d.push(M.outputColorSpace),d.push(M.envMapMode),d.push(M.envMapPMREM),d.push(M.envMapMaxLod),d.push(M.envMapSize),d.push(M.mapUv),d.push(M.alphaMapUv),d.push(M.lightMapUv),d.push(M.aoMapUv),d.push(M.bumpMapUv),d.push(M.normalMapUv),d.push(M.displacementMapUv),d.push(M.emissiveMapUv),d.push(M.metalnessMapUv),d.push(M.roughnessMapUv),d.push(M.anisotropyMapUv),d.push(M.clearcoatMapUv),d.push(M.clearcoatNormalMapUv),d.push(M.clearcoatRoughnessMapUv),d.push(M.diffuseRoughnessMapUv),d.push(M.iridescenceMapUv),d.push(M.iridescenceThicknessMapUv),d.push(M.sheenColorMapUv),d.push(M.sheenRoughnessMapUv),d.push(M.specularMapUv),d.push(M.specularColorMapUv),d.push(M.specularIntensityMapUv),d.push(M.transmissionMapUv),d.push(M.thicknessMapUv),d.push(M.combine),d.push(M.fogExp2),d.push(M.sizeAttenuation),d.push(M.morphTargetsCount),d.push(M.numSunLights),d.push(M.numDirLights),d.push(M.numPointLights),d.push(M.numSpotLights),d.push(M.numSpotLightMaps),d.push(M.numHemiLights),d.push(M.numRectAreaLights),d.push(M.numSunLightShadows),d.push(M.numDirLightShadows),d.push(M.numPointLightShadows),d.push(M.numSpotLightShadows),d.push(M.numSpotLightShadowsWithMaps),d.push(M.numLightProbeGrids),d.push(M.shadowMapType),d.push(M.toneMapping),d.push(M.numClippingPlanes),d.push(M.numClipIntersection),d.push(M.depthPacking)}function g(d,M){o.disableAll(),M.instancing&&o.enable(0),M.instancingColor&&o.enable(1),M.instancingMorph&&o.enable(2),M.matcap&&o.enable(3),M.envMap&&o.enable(4),M.normalMapObjectSpace&&o.enable(5),M.normalMapTangentSpace&&o.enable(6),M.clearcoat&&o.enable(7),M.iridescence&&o.enable(8),M.alphaTest&&o.enable(9),M.vertexColors&&o.enable(10),M.vertexAlphas&&o.enable(11),M.vertexUv1s&&o.enable(12),M.vertexUv2s&&o.enable(13),M.vertexUv3s&&o.enable(14),M.vertexTangents&&o.enable(15),M.anisotropy&&o.enable(16),M.alphaHash&&o.enable(17),M.batching&&o.enable(18),M.dispersion&&o.enable(19),M.retroreflection&&o.enable(24),M.diffuseRoughness&&o.enable(25),M.batchingColor&&o.enable(20),M.gradientMap&&o.enable(21),M.packedNormalMap&&o.enable(22),M.vertexNormals&&o.enable(23),d.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),M.numLightProbeGrids>0&&o.enable(22),M.hasPositionAttribute&&o.enable(23),d.push(o.mask)}function y(d){let M=f[d.type],I;if(M){let P=Gi[M];I=sm.clone(P.uniforms)}else I=d.uniforms;return I}function R(d,M){let I=u.get(M);return I!==void 0?++I.usedTimes:(I=new vy(i,M,d,s),c.push(I),u.set(M,I)),I}function _(d){if(--d.usedTimes===0){let M=c.indexOf(d);c[M]=c[c.length-1],c.pop(),u.delete(d.cacheKey),d.destroy()}}function T(d){l.remove(d)}function w(){l.dispose()}return{getParameters:v,getProgramCacheKey:x,getUniforms:y,acquireProgram:R,releaseProgram:_,releaseShaderCache:T,programs:c,dispose:w}}function My(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let l=i.get(o);return l===void 0&&(l={},i.set(o,l)),l}function n(o){i.delete(o)}function s(o,l,a){i.get(o)[l]=a}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function _y(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Sm(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Em(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(f){let p=0;return f.isInstancedMesh&&(p+=2),f.isSkinnedMesh&&(p+=1),p}function l(f,p,v,x,m,g){let y=i[e];return y===void 0?(y={id:f.id,object:f,geometry:p,material:v,materialVariant:o(f),groupOrder:x,renderOrder:f.renderOrder,z:m,group:g},i[e]=y):(y.id=f.id,y.object=f,y.geometry=p,y.material=v,y.materialVariant=o(f),y.groupOrder=x,y.renderOrder=f.renderOrder,y.z=m,y.group=g),e++,y}function a(f,p,v,x,m,g,y){y.reversedDepth===!0&&(m=-m);let R=l(f,p,v,x,m,g);v.transmission>0?n.push(R):v.transparent===!0?s.push(R):t.push(R)}function c(f,p,v,x,m,g){let y=l(f,p,v,x,m,g);v.transmission>0?n.unshift(y):v.transparent===!0?s.unshift(y):t.unshift(y)}function u(f,p){t.length>1&&t.sort(f||_y),n.length>1&&n.sort(p||Sm),s.length>1&&s.sort(p||Sm)}function h(){for(let f=e,p=i.length;f<p;f++){let v=i[f];if(v.id===null)break;v.id=null,v.object=null,v.geometry=null,v.material=null,v.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:u}}function wy(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new Em,i.set(n,[o])):s>=r.length?(o=new Em,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function Sy(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new N,color:new Ne};break;case"SpotLight":t={position:new N,direction:new N,color:new Ne,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new N,color:new Ne,distance:0,decay:0};break;case"HemisphereLight":t={direction:new N,skyColor:new Ne,groundColor:new Ne};break;case"RectAreaLight":t={color:new Ne,position:new N,halfWidth:new N,halfHeight:new N};break}return i[e.id]=t,t}}}function Ey(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Le};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Le};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Le,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var by=0;function Ty(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Ry(i){let e=new Sy,t=Ey(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new N,r=new ke,o=new ke;function l(c){let u=0,h=0,f=0,p=0,v=0,x=0,m=0,g=0,y=0,R=0,_=0,T=0,w=0,d=0,M=0,I=0;c.sort(Ty);for(let L=0,H=c.length;L<H;L++){let D=c[L],U=D.color,k=D.intensity,W=D.distance,G=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===Is?G=D.shadow.map.texture:G=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)u+=U.r*k,h+=U.g*k,f+=U.b*k;else if(D.isSunLight){let ie=e.get(D);if(ie.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let X=D.shadow,Z=t.get(D);Z.shadowIntensity=X.intensity,Z.shadowBias=X.bias,Z.shadowNormalBias=X.normalBias,Z.shadowRadius=X.radius,Z.shadowMapSize.copy(X.mapSize).multiply(X.getFrameExtents()),n.sunShadow[v]=Z,n.sunShadowMap[v]=G;let he=X.getViewportCount();for(let me=0;me<he;me++)n.sunShadowMatrix[x+me]=X.getMatrix(me),n.sunShadowCascade[x+me]=X._cascadeData[me];x+=he,v++}n.sun[p]=ie,p++}else if(D.isDirectionalLight){let ie=e.get(D);if(ie.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let X=D.shadow,Z=t.get(D);Z.shadowIntensity=X.intensity,Z.shadowBias=X.bias,Z.shadowNormalBias=X.normalBias,Z.shadowRadius=X.radius,Z.shadowMapSize=X.mapSize,n.directionalShadow[m]=Z,n.directionalShadowMap[m]=G,n.directionalShadowMatrix[m]=D.shadow.matrix,T++}n.directional[m]=ie,m++}else if(D.isSpotLight){let ie=e.get(D);ie.position.setFromMatrixPosition(D.matrixWorld),ie.color.copy(U).multiplyScalar(k),ie.distance=W,ie.coneCos=Math.cos(D.angle),ie.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),ie.decay=D.decay,n.spot[y]=ie;let X=D.shadow;if(D.map&&(n.spotLightMap[M]=D.map,M++,X.updateMatrices(D),D.castShadow&&I++),n.spotLightMatrix[y]=X.matrix,D.castShadow){let Z=t.get(D);Z.shadowIntensity=X.intensity,Z.shadowBias=X.bias,Z.shadowNormalBias=X.normalBias,Z.shadowRadius=X.radius,Z.shadowMapSize=X.mapSize,n.spotShadow[y]=Z,n.spotShadowMap[y]=G,d++}y++}else if(D.isRectAreaLight){let ie=e.get(D);ie.color.copy(U).multiplyScalar(k),ie.halfWidth.set(D.width*.5,0,0),ie.halfHeight.set(0,D.height*.5,0),n.rectArea[R]=ie,R++}else if(D.isPointLight){let ie=e.get(D);if(ie.color.copy(D.color).multiplyScalar(D.intensity),ie.distance=D.distance,ie.decay=D.decay,D.castShadow){let X=D.shadow,Z=t.get(D);Z.shadowIntensity=X.intensity,Z.shadowBias=X.bias,Z.shadowNormalBias=X.normalBias,Z.shadowRadius=X.radius,Z.shadowMapSize=X.mapSize,Z.shadowCameraNear=X.camera.near,Z.shadowCameraFar=X.camera.far,n.pointShadow[g]=Z,n.pointShadowMap[g]=G,n.pointShadowMatrix[g]=D.shadow.matrix,w++}n.point[g]=ie,g++}else if(D.isHemisphereLight){let ie=e.get(D);ie.skyColor.copy(D.color).multiplyScalar(k),ie.groundColor.copy(D.groundColor).multiplyScalar(k),n.hemi[_]=ie,_++}}R>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ie.LTC_FLOAT_1,n.rectAreaLTC2=Ie.LTC_FLOAT_2):(n.rectAreaLTC1=Ie.LTC_HALF_1,n.rectAreaLTC2=Ie.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;let P=n.hash;(P.sunLength!==p||P.directionalLength!==m||P.pointLength!==g||P.spotLength!==y||P.rectAreaLength!==R||P.hemiLength!==_||P.numSunShadows!==v||P.numDirectionalShadows!==T||P.numPointShadows!==w||P.numSpotShadows!==d||P.numSpotMaps!==M)&&(n.sun.length=p,n.directional.length=m,n.spot.length=y,n.rectArea.length=R,n.point.length=g,n.hemi.length=_,n.sunShadow.length=v,n.sunShadowMap.length=v,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=d,n.spotShadowMap.length=d,n.spotLightMatrix.length=d+M-I,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=I,P.sunLength=p,P.directionalLength=m,P.pointLength=g,P.spotLength=y,P.rectAreaLength=R,P.hemiLength=_,P.numSunShadows=v,P.numDirectionalShadows=T,P.numPointShadows=w,P.numSpotShadows=d,P.numSpotMaps=M,n.version=by++)}function a(c,u){let h=0,f=0,p=0,v=0,x=0,m=0,g=u.matrixWorldInverse;for(let y=0,R=c.length;y<R;y++){let _=c[y];if(_.isSunLight){let T=n.sun[h];T.direction.setFromMatrixPosition(_.matrixWorld),T.direction.transformDirection(g),h++}else if(_.isDirectionalLight){let T=n.directional[f];T.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(g),f++}else if(_.isSpotLight){let T=n.spot[v];T.position.setFromMatrixPosition(_.matrixWorld),T.position.applyMatrix4(g),T.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(g),v++}else if(_.isRectAreaLight){let T=n.rectArea[x];T.position.setFromMatrixPosition(_.matrixWorld),T.position.applyMatrix4(g),o.identity(),r.copy(_.matrixWorld),r.premultiply(g),o.extractRotation(r),T.halfWidth.set(_.width*.5,0,0),T.halfHeight.set(0,_.height*.5,0),T.halfWidth.applyMatrix4(o),T.halfHeight.applyMatrix4(o),x++}else if(_.isPointLight){let T=n.point[p];T.position.setFromMatrixPosition(_.matrixWorld),T.position.applyMatrix4(g),p++}else if(_.isHemisphereLight){let T=n.hemi[m];T.direction.setFromMatrixPosition(_.matrixWorld),T.direction.transformDirection(g),m++}}}return{setup:l,setupView:a,state:n}}function bm(i){let e=new Ry(i),t=[],n=[],s=[];function r(h){u.camera=h,t.length=0,n.length=0,s.length=0}function o(h){h.isLightProbeGrid?s.push(h):t.push(h)}function l(h){n.push(h)}function a(){e.setup(t),s.sort((h,f)=>h.priority-f.priority||h.id-f.id)}function c(h){e.setupView(t,h)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:a,setupLightsView:c,pushLight:o,pushShadow:l}}function Cy(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),l;return o===void 0?(l=new bm(i),e.set(s,[l])):r>=o.length?(l=new bm(i),o.push(l)):l=o[r],l}function n(){e=new WeakMap}return{get:t,dispose:n}}var Py=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Iy=`uniform sampler2D shadow_pass;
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
}`,Dy=[new N(1,0,0),new N(-1,0,0),new N(0,1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1)],By=[new N(0,-1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1),new N(0,-1,0),new N(0,-1,0)],Tm=new ke,ma=new N,ku=new N;function Ly(i,e,t){let n=new Fi,s=new Le,r=new Le,o=new nt,l=new Ll,a=new Fl,c={},u=t.maxTextureSize,h={[Hi]:yn,[yn]:Hi,[Tt]:Tt},f=new Gt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Le},radius:{value:4}},vertexShader:Py,fragmentShader:Iy}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let v=new rt;v.setAttribute("position",new At(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Dt(v,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ir;let g=this.type;this.render=function(w,d,M){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;this.type===Sp&&(Ge("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ir);let I=i.getRenderTarget(),P=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),H=i.state;H.setBlending(sr),H.buffers.depth.getReversed()===!0?H.buffers.color.setClear(0,0,0,0):H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);let D=g!==this.type;D&&d.traverse(function(U){U.material&&(Array.isArray(U.material)?U.material.forEach(k=>k.needsUpdate=!0):U.material.needsUpdate=!0)});for(let U=0,k=w.length;U<k;U++){let W=w[U],G=W.shadow;if(G===void 0){Ge("WebGLShadowMap:",W,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);let ie=G.getFrameExtents();s.multiply(ie),r.copy(G.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/ie.x),s.x=r.x*ie.x,G.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/ie.y),s.y=r.y*ie.y,G.mapSize.y=r.y));let X=i.state.buffers.depth.getReversed();if(G.camera._reversedDepth=X,G.map===null||D===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===qr){if(W.isPointLight){Ge("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new nn(s.x,s.y,{format:Is,type:jt,minFilter:Ct,magFilter:Ct,generateMipmaps:!1}),G.map.texture.name=W.name+".shadowMap",G.map.depthTexture=new yi(s.x,s.y,gn),G.map.depthTexture.name=W.name+".shadowMapDepth",G.map.depthTexture.format=Bi,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Bt,G.map.depthTexture.magFilter=Bt}else W.isPointLight?(G.map=new va(s.x),G.map.depthTexture=new ko(s.x,jn)):(G.map=new nn(s.x,s.y),G.map.depthTexture=new yi(s.x,s.y,jn)),G.map.depthTexture.name=W.name+".shadowMap",G.map.depthTexture.format=Bi,this.type===ir?(G.map.depthTexture.compareFunction=X?Cu:Ru,G.map.depthTexture.minFilter=Ct,G.map.depthTexture.magFilter=Ct):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Bt,G.map.depthTexture.magFilter=Bt);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==s.x||G.map.height!==s.y)&&G.map.setSize(s.x,s.y);let Z=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();W.isPointLight!==!0&&G.updateMatrices(W,M);let he=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:M.layers;for(let me=0;me<Z;me++){let Pe=G.getCamera(me);if(W.isPointLight){let j=G.camera,ve=G.matrix,Te=W.distance||j.far;Te!==j.far&&(j.far=Te,j.updateProjectionMatrix()),ma.setFromMatrixPosition(W.matrixWorld),j.position.copy(ma),ku.copy(j.position),ku.add(Dy[me]),j.up.copy(By[me]),j.lookAt(ku),j.updateMatrixWorld(),ve.makeTranslation(-ma.x,-ma.y,-ma.z),Tm.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),G._frustum.setFromProjectionMatrix(Tm,j.coordinateSystem,j.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)i.setRenderTarget(G.map,me),i.clear();else{me===0&&(i.setRenderTarget(G.map),i.clear());let j=G.getViewport(me);o.set(r.x*j.x,r.y*j.y,r.x*j.z,r.y*j.w),H.viewport(o)}n=G.getFrustum(me),_(d,M,Pe,W,he,this.type)}G.isPointLightShadow!==!0&&this.type===qr&&y(G,M),G.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(I,P,L)};function y(w,d){let M=e.update(x);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,p.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),w.mapPass===null?w.mapPass=new nn(s.x,s.y,{format:Is,type:jt}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),f.uniforms.shadow_pass.value=w.map.depthTexture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(d,null,M,f,x,null),p.uniforms.shadow_pass.value=w.mapPass.texture,p.uniforms.resolution.value.set(w.map.width,w.map.height),p.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(d,null,M,p,x,null)}function R(w,d,M,I){let P=null,L=M.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(L!==void 0)P=L;else if(P=M.isPointLight===!0?a:l,i.localClippingEnabled&&d.clipShadows===!0&&Array.isArray(d.clippingPlanes)&&d.clippingPlanes.length!==0||d.displacementMap&&d.displacementScale!==0||d.alphaMap&&d.alphaTest>0||d.map&&d.alphaTest>0||d.alphaToCoverage===!0){let H=P.uuid,D=d.uuid,U=c[H];U===void 0&&(U={},c[H]=U);let k=U[D];k===void 0&&(k=P.clone(),U[D]=k,d.addEventListener("dispose",T)),P=k}if(P.visible=d.visible,P.wireframe=d.wireframe,I===qr?P.side=d.shadowSide!==null?d.shadowSide:d.side:P.side=d.shadowSide!==null?d.shadowSide:h[d.side],P.alphaMap=d.alphaMap,P.alphaTest=d.alphaToCoverage===!0?.5:d.alphaTest,P.map=d.map,P.clipShadows=d.clipShadows,P.clippingPlanes=d.clippingPlanes,P.clipIntersection=d.clipIntersection,P.displacementMap=d.displacementMap,P.displacementScale=d.displacementScale,P.displacementBias=d.displacementBias,P.wireframeLinewidth=d.wireframeLinewidth,P.linewidth=d.linewidth,M.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let H=i.properties.get(P);H.light=M}return P}function _(w,d,M,I,P,L){if(w.visible===!1)return;if(w.layers.test(P)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&L===qr)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,w.matrixWorld);let U=e.update(w),k=w.material;if(Array.isArray(k)){let W=U.groups;for(let G=0,ie=W.length;G<ie;G++){let X=W[G],Z=k[X.materialIndex];if(Z&&Z.visible){let he=R(w,Z,I,L);w.onBeforeShadow(i,w,d,M,U,he,X),i.renderBufferDirect(M,null,U,he,w,X),w.onAfterShadow(i,w,d,M,U,he,X)}}}else if(k.visible){let W=R(w,k,I,L);w.onBeforeShadow(i,w,d,M,U,W,null),i.renderBufferDirect(M,null,U,W,w,null),w.onAfterShadow(i,w,d,M,U,W,null)}}let D=w.children;for(let U=0,k=D.length;U<k;U++)_(D[U],d,M,I,P,L)}function T(w){w.target.removeEventListener("dispose",T);for(let M in c){let I=c[M],P=w.target.uuid;P in I&&(I[P].dispose(),delete I[P])}}}function Fy(i,e){function t(){let B=!1,se=new nt,fe=null,ye=new nt(0,0,0,0);return{setMask:function(be){fe!==be&&!B&&(i.colorMask(be,be,be,be),fe=be)},setLocked:function(be){B=be},setClear:function(be,Re,Ke,pe,dt){dt===!0&&(be*=pe,Re*=pe,Ke*=pe),se.set(be,Re,Ke,pe),ye.equals(se)===!1&&(i.clearColor(be,Re,Ke,pe),ye.copy(se))},reset:function(){B=!1,fe=null,ye.set(-1,0,0,0)}}}function n(){let B=!1,se=!1,fe=null,ye=null,be=null;return{setReversed:function(Re){if(se!==Re){let Ke=e.get("EXT_clip_control");Re?Ke.clipControlEXT(Ke.LOWER_LEFT_EXT,Ke.ZERO_TO_ONE_EXT):Ke.clipControlEXT(Ke.LOWER_LEFT_EXT,Ke.NEGATIVE_ONE_TO_ONE_EXT),se=Re;let pe=be;be=null,this.setClear(pe)}},getReversed:function(){return se},setTest:function(Re){Re?Me(i.DEPTH_TEST):Qe(i.DEPTH_TEST)},setMask:function(Re){fe!==Re&&!B&&(i.depthMask(Re),fe=Re)},setFunc:function(Re){if(se&&(Re=nm[Re]),ye!==Re){switch(Re){case Al:i.depthFunc(i.NEVER);break;case yl:i.depthFunc(i.ALWAYS);break;case Ml:i.depthFunc(i.LESS);break;case Ir:i.depthFunc(i.LEQUAL);break;case _l:i.depthFunc(i.EQUAL);break;case wl:i.depthFunc(i.GEQUAL);break;case Sl:i.depthFunc(i.GREATER);break;case El:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ye=Re}},setLocked:function(Re){B=Re},setClear:function(Re){be!==Re&&(be=Re,se&&(Re=1-Re),i.clearDepth(Re))},reset:function(){B=!1,fe=null,ye=null,be=null,se=!1}}}function s(){let B=!1,se=null,fe=null,ye=null,be=null,Re=null,Ke=null,pe=null,dt=null;return{setTest:function(Ve){B||(Ve?Me(i.STENCIL_TEST):Qe(i.STENCIL_TEST))},setMask:function(Ve){se!==Ve&&!B&&(i.stencilMask(Ve),se=Ve)},setFunc:function(Ve,Ce,pt){(fe!==Ve||ye!==Ce||be!==pt)&&(i.stencilFunc(Ve,Ce,pt),fe=Ve,ye=Ce,be=pt)},setOp:function(Ve,Ce,pt){(Re!==Ve||Ke!==Ce||pe!==pt)&&(i.stencilOp(Ve,Ce,pt),Re=Ve,Ke=Ce,pe=pt)},setLocked:function(Ve){B=Ve},setClear:function(Ve){dt!==Ve&&(i.clearStencil(Ve),dt=Ve)},reset:function(){B=!1,se=null,fe=null,ye=null,be=null,Re=null,Ke=null,pe=null,dt=null}}}let r=new t,o=new n,l=new s,a={},c=new WeakMap,u={},h={},f={},p=new WeakMap,v=[],x=null,m=!1,g=null,y=null,R=null,_=null,T=null,w=null,d=null,M=new Ne(0,0,0),I=0,P=!1,L=null,H=null,D=null,U=null,k=null,W=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,ie=0,X=i.getParameter(i.VERSION);X.indexOf("WebGL")!==-1?(ie=parseFloat(/^WebGL (\d)/.exec(X)[1]),G=ie>=1):X.indexOf("OpenGL ES")!==-1&&(ie=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),G=ie>=2);let Z=null,he={},me=i.getParameter(i.SCISSOR_BOX),Pe=i.getParameter(i.VIEWPORT),j=new nt().fromArray(me),ve=new nt().fromArray(Pe);function Te(B,se,fe,ye){let be=new Uint8Array(4),Re=i.createTexture();i.bindTexture(B,Re),i.texParameteri(B,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(B,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ke=0;Ke<fe;Ke++)B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY?i.texImage3D(se,0,i.RGBA,1,1,ye,0,i.RGBA,i.UNSIGNED_BYTE,be):i.texImage2D(se+Ke,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,be);return Re}let Fe={};Fe[i.TEXTURE_2D]=Te(i.TEXTURE_2D,i.TEXTURE_2D,1),Fe[i.TEXTURE_CUBE_MAP]=Te(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Fe[i.TEXTURE_2D_ARRAY]=Te(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Fe[i.TEXTURE_3D]=Te(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),l.setClear(0),Me(i.DEPTH_TEST),o.setFunc(Ir),ft(!1),We(du),Me(i.CULL_FACE),Ze(sr);function Me(B){u[B]!==!0&&(i.enable(B),u[B]=!0)}function Qe(B){u[B]!==!1&&(i.disable(B),u[B]=!1)}function ae(B,se){return B===i.FRAMEBUFFER?f[i.DRAW_FRAMEBUFFER]===se&&f[i.READ_FRAMEBUFFER]===se?!1:(i.bindFramebuffer(i.FRAMEBUFFER,se),f[i.DRAW_FRAMEBUFFER]=se,f[i.READ_FRAMEBUFFER]=se,!0):f[B]===se?!1:(i.bindFramebuffer(B,se),f[B]=se,!0)}function re(B){return B===i.FRAMEBUFFER&&(B=i.DRAW_FRAMEBUFFER),f[B]||null}function Ee(B,se){let fe=v,ye=!1;if(B){fe=p.get(se),fe===void 0&&(fe=[],p.set(se,fe));let be=B.textures;if(fe.length!==be.length||fe[0]!==i.COLOR_ATTACHMENT0){for(let Re=0,Ke=be.length;Re<Ke;Re++)fe[Re]=i.COLOR_ATTACHMENT0+Re;fe.length=be.length,ye=!0}}else fe[0]!==i.BACK&&(fe[0]=i.BACK,ye=!0);ye&&i.drawBuffers(fe)}function Ue(B){return x!==B?(i.useProgram(B),x=B,!0):!1}let xe={[rr]:i.FUNC_ADD,[Ep]:i.FUNC_SUBTRACT,[bp]:i.FUNC_REVERSE_SUBTRACT};xe[Tp]=i.MIN,xe[Rp]=i.MAX;let ut={[Cp]:i.ZERO,[ea]:i.ONE,[Pp]:i.SRC_COLOR,[mu]:i.SRC_ALPHA,[Np]:i.SRC_ALPHA_SATURATE,[Lp]:i.DST_COLOR,[Dp]:i.DST_ALPHA,[Ip]:i.ONE_MINUS_SRC_COLOR,[Kr]:i.ONE_MINUS_SRC_ALPHA,[Fp]:i.ONE_MINUS_DST_COLOR,[Bp]:i.ONE_MINUS_DST_ALPHA,[Up]:i.CONSTANT_COLOR,[Hp]:i.ONE_MINUS_CONSTANT_COLOR,[zp]:i.CONSTANT_ALPHA,[Op]:i.ONE_MINUS_CONSTANT_ALPHA};function Ze(B,se,fe,ye,be,Re,Ke,pe,dt,Ve){if(B===sr){m===!0&&(Qe(i.BLEND),m=!1);return}if(m===!1&&(Me(i.BLEND),m=!0),B!==Wl){if(B!==g||Ve!==P){if((y!==rr||T!==rr)&&(i.blendEquation(i.FUNC_ADD),y=rr,T=rr),Ve)switch(B){case Jr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ds:i.blendFunc(i.ONE,i.ONE);break;case pu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case $o:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Je("WebGLState: Invalid blending: ",B);break}else switch(B){case Jr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ds:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case pu:Je("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case $o:Je("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Je("WebGLState: Invalid blending: ",B);break}R=null,_=null,w=null,d=null,M.set(0,0,0),I=0,g=B,P=Ve}return}be=be||se,Re=Re||fe,Ke=Ke||ye,(se!==y||be!==T)&&(i.blendEquationSeparate(xe[se],xe[be]),y=se,T=be),(fe!==R||ye!==_||Re!==w||Ke!==d)&&(i.blendFuncSeparate(ut[fe],ut[ye],ut[Re],ut[Ke]),R=fe,_=ye,w=Re,d=Ke),(pe.equals(M)===!1||dt!==I)&&(i.blendColor(pe.r,pe.g,pe.b,dt),M.copy(pe),I=dt),g=B,P=!1}function Mt(B,se){B.side===Tt?Qe(i.CULL_FACE):Me(i.CULL_FACE);let fe=B.side===yn;se&&(fe=!fe),ft(fe),B.blending===Jr&&B.transparent===!1?Ze(sr):Ze(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),o.setFunc(B.depthFunc),o.setTest(B.depthTest),o.setMask(B.depthWrite),r.setMask(B.colorWrite);let ye=B.stencilWrite;l.setTest(ye),ye&&(l.setMask(B.stencilWriteMask),l.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),l.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),et(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?Me(i.SAMPLE_ALPHA_TO_COVERAGE):Qe(i.SAMPLE_ALPHA_TO_COVERAGE)}function ft(B){L!==B&&(B?i.frontFace(i.CW):i.frontFace(i.CCW),L=B)}function We(B){B!==_p?(Me(i.CULL_FACE),B!==H&&(B===du?i.cullFace(i.BACK):B===wp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Qe(i.CULL_FACE),H=B}function at(B){B!==D&&(G&&i.lineWidth(B),D=B)}function et(B,se,fe){B?(Me(i.POLYGON_OFFSET_FILL),(U!==se||k!==fe)&&(U=se,k=fe,o.getReversed()&&(se=-se,fe=-fe),i.polygonOffset(se,fe))):Qe(i.POLYGON_OFFSET_FILL)}function Et(B){B?Me(i.SCISSOR_TEST):Qe(i.SCISSOR_TEST)}function Ot(B){B===void 0&&(B=i.TEXTURE0+W-1),Z!==B&&(i.activeTexture(B),Z=B)}function E(B,se,fe){fe===void 0&&(Z===null?fe=i.TEXTURE0+W-1:fe=Z);let ye=he[fe];ye===void 0&&(ye={type:void 0,texture:void 0},he[fe]=ye),(ye.type!==B||ye.texture!==se)&&(Z!==fe&&(i.activeTexture(fe),Z=fe),i.bindTexture(B,se||Fe[B]),ye.type=B,ye.texture=se)}function O(){let B=he[Z];B!==void 0&&B.type!==void 0&&(i.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function K(){try{i.compressedTexImage2D(...arguments)}catch(B){Je("WebGLState:",B)}}function V(){try{i.compressedTexImage3D(...arguments)}catch(B){Je("WebGLState:",B)}}function Y(){try{i.texSubImage2D(...arguments)}catch(B){Je("WebGLState:",B)}}function Ae(){try{i.texSubImage3D(...arguments)}catch(B){Je("WebGLState:",B)}}function de(){try{i.compressedTexSubImage2D(...arguments)}catch(B){Je("WebGLState:",B)}}function ue(){try{i.compressedTexSubImage3D(...arguments)}catch(B){Je("WebGLState:",B)}}function b(){try{i.texStorage2D(...arguments)}catch(B){Je("WebGLState:",B)}}function S(){try{i.texStorage3D(...arguments)}catch(B){Je("WebGLState:",B)}}function F(){try{i.texImage2D(...arguments)}catch(B){Je("WebGLState:",B)}}function $(){try{i.texImage3D(...arguments)}catch(B){Je("WebGLState:",B)}}function te(B){return h[B]!==void 0?h[B]:i.getParameter(B)}function oe(B,se){h[B]!==se&&(i.pixelStorei(B,se),h[B]=se)}function ce(B){j.equals(B)===!1&&(i.scissor(B.x,B.y,B.z,B.w),j.copy(B))}function Q(B){ve.equals(B)===!1&&(i.viewport(B.x,B.y,B.z,B.w),ve.copy(B))}function ee(B,se){let fe=c.get(se);fe===void 0&&(fe=new WeakMap,c.set(se,fe));let ye=fe.get(B);ye===void 0&&(ye=i.getUniformBlockIndex(se,B.name),i.uniformBlockBinding(se,ye,ye),fe.set(B,ye))}function ge(B,se,fe){let be=c.get(se).get(B);a[be]!==fe&&(i.bindBufferBase(i.UNIFORM_BUFFER,be,fe),a[be]=fe)}function De(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},h={},Z=null,he={},f={},a={},p=new WeakMap,v=[],x=null,m=!1,g=null,y=null,R=null,_=null,T=null,w=null,d=null,M=new Ne(0,0,0),I=0,P=!1,L=null,H=null,D=null,U=null,k=null,j.set(0,0,i.canvas.width,i.canvas.height),ve.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),l.reset()}return{buffers:{color:r,depth:o,stencil:l},enable:Me,disable:Qe,bindFramebuffer:ae,getBoundFramebuffer:re,drawBuffers:Ee,useProgram:Ue,setBlending:Ze,setMaterial:Mt,setFlipSided:ft,setCullFace:We,setLineWidth:at,setPolygonOffset:et,setScissorTest:Et,activeTexture:Ot,bindTexture:E,unbindTexture:O,compressedTexImage2D:K,compressedTexImage3D:V,texImage2D:F,texImage3D:$,pixelStorei:oe,getParameter:te,updateUBOMapping:ee,uniformBlockBinding:ge,texStorage2D:b,texStorage3D:S,texSubImage2D:Y,texSubImage3D:Ae,compressedTexSubImage2D:de,compressedTexSubImage3D:ue,scissor:ce,viewport:Q,reset:De}}function Ny(i,e,t,n,s,r,o){let l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,a=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Le,u=new WeakMap,h=new Set,f,p=new WeakMap,v=new Set,x=new FinalizationRegistry(b=>v.delete(b)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(b,S){return m?new OffscreenCanvas(b,S):Lr("canvas")}function y(b,S,F){let $=1,te=ue(b);if((te.width>F||te.height>F)&&($=F/Math.max(te.width,te.height)),$<1)if(typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&b instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&b instanceof ImageBitmap||typeof VideoFrame<"u"&&b instanceof VideoFrame){let oe=Math.floor($*te.width),ce=Math.floor($*te.height);f===void 0&&(f=g(oe,ce));let Q=S?g(oe,ce):f;return Q.width=oe,Q.height=ce,Q.getContext("2d").drawImage(b,0,0,oe,ce),Ge("WebGLRenderer: Texture has been resized from ("+te.width+"x"+te.height+") to ("+oe+"x"+ce+")."),Q}else return"data"in b&&Ge("WebGLRenderer: Image in DataTexture is too big ("+te.width+"x"+te.height+")."),b;return b}function R(b){return b.type===gn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:b.generateMipmaps}function _(b){i.generateMipmap(b)}function T(b){return b.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:b.isWebGL3DRenderTarget?i.TEXTURE_3D:b.isWebGLArrayRenderTarget||b.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(b,S,F,$,te,oe=!1){if(b!==null){if(i[b]!==void 0)return i[b];Ge("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+b+"'")}let ce;$&&(ce=e.get("EXT_texture_norm16"),ce||Ge("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Q=S;if(S===i.RED&&(F===i.FLOAT&&(Q=i.R32F),F===i.HALF_FLOAT&&(Q=i.R16F),F===i.UNSIGNED_BYTE&&(Q=i.R8),F===i.UNSIGNED_SHORT&&ce&&(Q=ce.R16_EXT),F===i.SHORT&&ce&&(Q=ce.R16_SNORM_EXT)),S===i.RED_INTEGER&&(F===i.UNSIGNED_BYTE&&(Q=i.R8UI),F===i.UNSIGNED_SHORT&&(Q=i.R16UI),F===i.UNSIGNED_INT&&(Q=i.R32UI),F===i.BYTE&&(Q=i.R8I),F===i.SHORT&&(Q=i.R16I),F===i.INT&&(Q=i.R32I)),S===i.RG&&(F===i.FLOAT&&(Q=i.RG32F),F===i.HALF_FLOAT&&(Q=i.RG16F),F===i.UNSIGNED_BYTE&&(Q=i.RG8),F===i.UNSIGNED_SHORT&&ce&&(Q=ce.RG16_EXT),F===i.SHORT&&ce&&(Q=ce.RG16_SNORM_EXT)),S===i.RG_INTEGER&&(F===i.UNSIGNED_BYTE&&(Q=i.RG8UI),F===i.UNSIGNED_SHORT&&(Q=i.RG16UI),F===i.UNSIGNED_INT&&(Q=i.RG32UI),F===i.BYTE&&(Q=i.RG8I),F===i.SHORT&&(Q=i.RG16I),F===i.INT&&(Q=i.RG32I)),S===i.RGB_INTEGER&&(F===i.UNSIGNED_BYTE&&(Q=i.RGB8UI),F===i.UNSIGNED_SHORT&&(Q=i.RGB16UI),F===i.UNSIGNED_INT&&(Q=i.RGB32UI),F===i.BYTE&&(Q=i.RGB8I),F===i.SHORT&&(Q=i.RGB16I),F===i.INT&&(Q=i.RGB32I)),S===i.RGBA_INTEGER&&(F===i.UNSIGNED_BYTE&&(Q=i.RGBA8UI),F===i.UNSIGNED_SHORT&&(Q=i.RGBA16UI),F===i.UNSIGNED_INT&&(Q=i.RGBA32UI),F===i.BYTE&&(Q=i.RGBA8I),F===i.SHORT&&(Q=i.RGBA16I),F===i.INT&&(Q=i.RGBA32I)),S===i.RGB&&(F===i.UNSIGNED_SHORT&&ce&&(Q=ce.RGB16_EXT),F===i.SHORT&&ce&&(Q=ce.RGB16_SNORM_EXT),F===i.UNSIGNED_INT_5_9_9_9_REV&&(Q=i.RGB9_E5),F===i.UNSIGNED_INT_10F_11F_11F_REV&&(Q=i.R11F_G11F_B10F)),S===i.RGBA){let ee=oe?Po:mt.getTransfer(te);F===i.FLOAT&&(Q=i.RGBA32F),F===i.HALF_FLOAT&&(Q=i.RGBA16F),F===i.UNSIGNED_BYTE&&(Q=ee===Pt?i.SRGB8_ALPHA8:i.RGBA8),F===i.UNSIGNED_SHORT&&ce&&(Q=ce.RGBA16_EXT),F===i.SHORT&&ce&&(Q=ce.RGBA16_SNORM_EXT),F===i.UNSIGNED_SHORT_4_4_4_4&&(Q=i.RGBA4),F===i.UNSIGNED_SHORT_5_5_5_1&&(Q=i.RGB5_A1)}return(Q===i.R16F||Q===i.R32F||Q===i.RG16F||Q===i.RG32F||Q===i.RGBA16F||Q===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Q}function d(b,S){let F;return b?S===null||S===jn||S===or?F=i.DEPTH24_STENCIL8:S===gn?F=i.DEPTH32F_STENCIL8:S===jr&&(F=i.DEPTH24_STENCIL8,Ge("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===jn||S===or?F=i.DEPTH_COMPONENT24:S===gn?F=i.DEPTH_COMPONENT32F:S===jr&&(F=i.DEPTH_COMPONENT16),F}function M(b,S){return R(b)===!0||b.isFramebufferTexture&&b.minFilter!==Bt&&b.minFilter!==Ct?Math.log2(Math.max(S.width,S.height))+1:b.mipmaps.length>0?b.mipmaps.length:b.isCompressedTexture&&Array.isArray(b.image)?S.mipmaps.length:1}function I(b){let S=new WeakRef(b);n.get(b).__ref=S,v.add(S),x.register(b,S,S)}function P(b){let S=n.get(b).__ref;S!==void 0&&(v.delete(S),x.unregister(S))}function L(b){D(b.target)}function H(b){U(b.target)}function D(b){b.removeEventListener("dispose",L),P(b),W(b),b.isVideoTexture&&u.delete(b),b.isHTMLTexture&&h.delete(b)}function U(b){b.removeEventListener("dispose",H),P(b),ie(b)}function k(){for(let b of v){let S=b.deref();S!==void 0&&(S.isRenderTarget===!0?U(S):D(S))}v.clear(),h.clear()}function W(b){let S=n.get(b);if(S.__webglInit===void 0)return;let F=b.source,$=p.get(F);if($){let te=$[S.__cacheKey];te.usedTimes--,te.usedTimes===0&&G(b),Object.keys($).length===0&&p.delete(F)}n.remove(b)}function G(b){let S=n.get(b);i.deleteTexture(S.__webglTexture);let F=b.source,$=p.get(F);delete $[S.__cacheKey],o.memory.textures--}function ie(b){let S=n.get(b);S.__depthDisposeCallback&&S.__depthDisposeCallback();let F=b.depthTexture;if(F&&F.renderTarget===b&&D(F),b.isWebGLCubeRenderTarget)for(let te=0;te<6;te++){if(Array.isArray(S.__webglFramebuffer[te]))for(let oe=0;oe<S.__webglFramebuffer[te].length;oe++)i.deleteFramebuffer(S.__webglFramebuffer[te][oe]);else i.deleteFramebuffer(S.__webglFramebuffer[te]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[te])}else{if(Array.isArray(S.__webglFramebuffer))for(let te=0;te<S.__webglFramebuffer.length;te++)i.deleteFramebuffer(S.__webglFramebuffer[te]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let te=0;te<S.__webglColorRenderbuffer.length;te++)S.__webglColorRenderbuffer[te]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[te]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let $=b.textures;for(let te=0,oe=$.length;te<oe;te++){let ce=n.get($[te]);ce.__webglTexture&&(i.deleteTexture(ce.__webglTexture),o.memory.textures--),n.remove($[te])}n.remove(b)}let X=0;function Z(){X=0}function he(){return X}function me(b){X=b}function Pe(){let b=X;return b>=s.maxTextures&&Ge("WebGLTextures: Trying to use "+(b+1)+" texture units while this GPU supports only "+s.maxTextures),X+=1,b}function j(b){let S=[];return S.push(b.wrapS),S.push(b.wrapT),S.push(b.wrapR||0),S.push(b.magFilter),S.push(b.minFilter),S.push(b.anisotropy),S.push(b.internalFormat),S.push(b.format),S.push(b.type),S.push(b.generateMipmaps),S.push(b.mipmapsAutoUpdate),S.push(b.premultiplyAlpha),S.push(b.flipY),S.push(b.unpackAlignment),S.push(b.colorSpace),S.join()}function ve(b,S){let F=n.get(b);if(b.isVideoTexture&&Ae(b),b.isRenderTargetTexture===!1&&b.isExternalTexture!==!0&&b.version>0&&F.__version!==b.version){let $=b.image;if($===null)Ge("WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)Ge("WebGLRenderer: Texture marked for update but image is incomplete");else{Ze(F,b,S);return}}else b.isExternalTexture&&(F.__webglTexture=b.sourceTexture?b.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,F.__webglTexture,i.TEXTURE0+S)}function Te(b,S){let F=n.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&F.__version!==b.version){Ze(F,b,S);return}else b.isExternalTexture&&(F.__webglTexture=b.sourceTexture?b.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,F.__webglTexture,i.TEXTURE0+S)}function Fe(b,S){let F=n.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&F.__version!==b.version){Ze(F,b,S);return}t.bindTexture(i.TEXTURE_3D,F.__webglTexture,i.TEXTURE0+S)}function Me(b,S){let F=n.get(b);if(b.version>0&&F.__version!==b.version){Mt(F,b,S);return}t.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture,i.TEXTURE0+S)}let Qe={[qn]:i.REPEAT,[Tn]:i.CLAMP_TO_EDGE,[Dr]:i.MIRRORED_REPEAT},ae={[Bt]:i.NEAREST,[Zr]:i.NEAREST_MIPMAP_NEAREST,[ia]:i.NEAREST_MIPMAP_LINEAR,[Ct]:i.LINEAR,[Ql]:i.LINEAR_MIPMAP_NEAREST,[Zn]:i.LINEAR_MIPMAP_LINEAR},re={[qp]:i.NEVER,[Pu]:i.ALWAYS,[Jp]:i.LESS,[Ru]:i.LEQUAL,[Kp]:i.EQUAL,[Cu]:i.GEQUAL,[Zp]:i.GREATER,[jp]:i.NOTEQUAL};function Ee(b,S){let F=S.magFilter,$=S.minFilter;if(S.type===gn&&S.format!==Bi&&S.format!==Oi&&e.has("OES_texture_float_linear")===!1&&((F!==Bt||$!==Bt&&$!==Zr)&&si("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),F=Bt,$=$!==Bt&&$!==Ct&&S.mipmaps.length>0?Zr:Bt),i.texParameteri(b,i.TEXTURE_WRAP_S,Qe[S.wrapS]),i.texParameteri(b,i.TEXTURE_WRAP_T,Qe[S.wrapT]),(b===i.TEXTURE_3D||b===i.TEXTURE_2D_ARRAY)&&i.texParameteri(b,i.TEXTURE_WRAP_R,Qe[S.wrapR]),i.texParameteri(b,i.TEXTURE_MAG_FILTER,ae[F]),i.texParameteri(b,i.TEXTURE_MIN_FILTER,ae[$]),S.compareFunction&&(i.texParameteri(b,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(b,i.TEXTURE_COMPARE_FUNC,re[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Bt||S.minFilter!==ia&&S.minFilter!==Zn||S.type===gn&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let te=e.get("EXT_texture_filter_anisotropic");i.texParameterf(b,te.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function Ue(b,S){let F=!1;b.__webglInit===void 0&&(b.__webglInit=!0,S.addEventListener("dispose",L),I(S));let $=S.source,te=p.get($);te===void 0&&(te={},p.set($,te));let oe=j(S);if(oe!==b.__cacheKey){te[oe]===void 0&&(te[oe]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,F=!0),te[oe].usedTimes++;let ce=te[b.__cacheKey];ce!==void 0&&(te[b.__cacheKey].usedTimes--,ce.usedTimes===0&&G(S)),b.__cacheKey=oe,b.__webglTexture=te[oe].texture}return F}function xe(b,S,F){return Math.floor(Math.floor(b/F)/S)}function ut(b,S,F,$){let oe=b.updateRanges;if(oe.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,F,$,S.data);else{oe.sort((De,B)=>De.start-B.start);let ce=0;for(let De=1;De<oe.length;De++){let B=oe[ce],se=oe[De],fe=B.start+B.count,ye=xe(se.start,S.width,4),be=xe(B.start,S.width,4);se.start<=fe+1&&ye===be&&xe(se.start+se.count-1,S.width,4)===ye?B.count=Math.max(B.count,se.start+se.count-B.start):(++ce,oe[ce]=se)}oe.length=ce+1;let Q=t.getParameter(i.UNPACK_ROW_LENGTH),ee=t.getParameter(i.UNPACK_SKIP_PIXELS),ge=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let De=0,B=oe.length;De<B;De++){let se=oe[De],fe=Math.floor(se.start/4),ye=Math.ceil(se.count/4),be=fe%S.width,Re=Math.floor(fe/S.width),Ke=ye,pe=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,be),t.pixelStorei(i.UNPACK_SKIP_ROWS,Re),t.texSubImage2D(i.TEXTURE_2D,0,be,Re,Ke,pe,F,$,S.data)}b.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,Q),t.pixelStorei(i.UNPACK_SKIP_PIXELS,ee),t.pixelStorei(i.UNPACK_SKIP_ROWS,ge)}}function Ze(b,S,F){let $=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&($=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&($=i.TEXTURE_3D);let te=Ue(b,S),oe=S.source;t.bindTexture($,b.__webglTexture,i.TEXTURE0+F);let ce=n.get(oe);if(oe.version!==ce.__version||te===!0){if(t.activeTexture(i.TEXTURE0+F),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let pe=mt.getPrimaries(mt.workingColorSpace),dt=S.colorSpace===_i?null:mt.getPrimaries(S.colorSpace),Ve=S.colorSpace===_i||pe===dt?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ve)}t.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment);let ee=y(S.image,!1,s.maxTextureSize);ee=de(S,ee);let ge=r.convert(S.format,S.colorSpace),De=r.convert(S.type),B=w(S.internalFormat,ge,De,S.normalized,S.colorSpace,S.isVideoTexture);Ee($,S);let se,fe=S.mipmaps,ye=S.isVideoTexture!==!0,be=ce.__version===void 0||te===!0,Re=oe.dataReady,Ke=M(S,ee);if(S.isDepthTexture)B=d(S.format===Oi,S.type),be&&(ye?t.texStorage2D(i.TEXTURE_2D,1,B,ee.width,ee.height):t.texImage2D(i.TEXTURE_2D,0,B,ee.width,ee.height,0,ge,De,null));else if(S.isDataTexture)if(fe.length>0){ye&&be&&t.texStorage2D(i.TEXTURE_2D,Ke,B,fe[0].width,fe[0].height);for(let pe=0,dt=fe.length;pe<dt;pe++)se=fe[pe],ye?Re&&t.texSubImage2D(i.TEXTURE_2D,pe,0,0,se.width,se.height,ge,De,se.data):t.texImage2D(i.TEXTURE_2D,pe,B,se.width,se.height,0,ge,De,se.data);S.generateMipmaps=!1}else ye?(be&&t.texStorage2D(i.TEXTURE_2D,Ke,B,ee.width,ee.height),Re&&ut(S,ee,ge,De)):t.texImage2D(i.TEXTURE_2D,0,B,ee.width,ee.height,0,ge,De,ee.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){ye&&be&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ke,B,fe[0].width,fe[0].height,ee.depth);for(let pe=0,dt=fe.length;pe<dt;pe++)if(se=fe[pe],S.format!==kn)if(ge!==null)if(ye){if(Re)if(S.layerUpdates.size>0){let Ve=zu(se.width,se.height,S.format,S.type);for(let Ce of S.layerUpdates){let pt=se.data.subarray(Ce*Ve/se.data.BYTES_PER_ELEMENT,(Ce+1)*Ve/se.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,pe,0,0,Ce,se.width,se.height,1,ge,pt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,pe,0,0,0,se.width,se.height,ee.depth,ge,se.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,pe,B,se.width,se.height,ee.depth,0,se.data,0,0);else Ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ye?Re&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,pe,0,0,0,se.width,se.height,ee.depth,ge,De,se.data):t.texImage3D(i.TEXTURE_2D_ARRAY,pe,B,se.width,se.height,ee.depth,0,ge,De,se.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{ye&&be&&t.texStorage2D(i.TEXTURE_2D,Ke,B,fe[0].width,fe[0].height);for(let pe=0,dt=fe.length;pe<dt;pe++)se=fe[pe],S.format!==kn?ge!==null?ye?Re&&t.compressedTexSubImage2D(i.TEXTURE_2D,pe,0,0,se.width,se.height,ge,se.data):t.compressedTexImage2D(i.TEXTURE_2D,pe,B,se.width,se.height,0,se.data):Ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ye?Re&&t.texSubImage2D(i.TEXTURE_2D,pe,0,0,se.width,se.height,ge,De,se.data):t.texImage2D(i.TEXTURE_2D,pe,B,se.width,se.height,0,ge,De,se.data)}else if(S.isDataArrayTexture)if(ye){if(be&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ke,B,ee.width,ee.height,ee.depth),Re)if(S.layerUpdates.size>0){let pe=zu(ee.width,ee.height,S.format,S.type);for(let dt of S.layerUpdates){let Ve=ee.data.subarray(dt*pe/ee.data.BYTES_PER_ELEMENT,(dt+1)*pe/ee.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,dt,ee.width,ee.height,1,ge,De,Ve)}S.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ee.width,ee.height,ee.depth,ge,De,ee.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,B,ee.width,ee.height,ee.depth,0,ge,De,ee.data);else if(S.isData3DTexture)ye?(be&&t.texStorage3D(i.TEXTURE_3D,Ke,B,ee.width,ee.height,ee.depth),Re&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ee.width,ee.height,ee.depth,ge,De,ee.data)):t.texImage3D(i.TEXTURE_3D,0,B,ee.width,ee.height,ee.depth,0,ge,De,ee.data);else if(S.isFramebufferTexture){if(be)if(ye)t.texStorage2D(i.TEXTURE_2D,Ke,B,ee.width,ee.height);else{let pe=ee.width,dt=ee.height;for(let Ve=0;Ve<Ke;Ve++)t.texImage2D(i.TEXTURE_2D,Ve,B,pe,dt,0,ge,De,null),pe>>=1,dt>>=1}}else if(S.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let pe=i.canvas;if(pe.getAttribute("content")!=="drawable"&&pe.setAttribute("content","drawable"),ee.hasAttribute("drawable")||ee.setAttribute("drawable",""),ee.parentNode!==pe){pe.appendChild(ee),h.add(S),pe.onpaint=pt=>{let $t=pt.changedElements;for(let pi of h)$t.includes(pi.image)&&(pi.needsUpdate=!0)},pe.requestPaint();return}let dt;try{dt=pe.getElementImageDefaultSize(ee)}catch(pt){if(pt.name!=="InvalidStateError")throw pt;pe.requestPaint();return}let Ve=Math.ceil(dt.width),Ce=Math.ceil(dt.height);if(Ve===0||Ce===0)return;(be||b.__width!==Ve||b.__height!==Ce)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Ve,Ce,0,i.RGBA,i.UNSIGNED_BYTE,null),b.__width=Ve,b.__height=Ce),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,ee,{width:Ve,height:Ce}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(fe.length>0){if(ye&&be){let pe=ue(fe[0]);t.texStorage2D(i.TEXTURE_2D,Ke,B,pe.width,pe.height)}for(let pe=0,dt=fe.length;pe<dt;pe++)se=fe[pe],ye?Re&&t.texSubImage2D(i.TEXTURE_2D,pe,0,0,ge,De,se):t.texImage2D(i.TEXTURE_2D,pe,B,ge,De,se);S.generateMipmaps=!1}else if(ye){if(be){let pe=ue(ee);t.texStorage2D(i.TEXTURE_2D,Ke,B,pe.width,pe.height)}Re&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ge,De,ee)}else t.texImage2D(i.TEXTURE_2D,0,B,ge,De,ee);R(S)&&S.mipmapsAutoUpdate===!0&&_($),ce.__version=oe.version,S.onUpdate&&S.onUpdate(S)}b.__version=S.version}function Mt(b,S,F){if(S.image.length!==6)return;let $=Ue(b,S),te=S.source;t.bindTexture(i.TEXTURE_CUBE_MAP,b.__webglTexture,i.TEXTURE0+F);let oe=n.get(te);if(te.version!==oe.__version||$===!0){t.activeTexture(i.TEXTURE0+F);let ce=mt.getPrimaries(mt.workingColorSpace),Q=S.colorSpace===_i?null:mt.getPrimaries(S.colorSpace),ee=S.colorSpace===_i||ce===Q?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee);let ge=S.isCompressedTexture||S.image[0].isCompressedTexture,De=S.image[0]&&S.image[0].isDataTexture,B=[];for(let Ce=0;Ce<6;Ce++)!ge&&!De?B[Ce]=y(S.image[Ce],!0,s.maxCubemapSize):B[Ce]=De?S.image[Ce].image:S.image[Ce],B[Ce]=de(S,B[Ce]);let se=B[0],fe=r.convert(S.format,S.colorSpace),ye=r.convert(S.type),be=w(S.internalFormat,fe,ye,S.normalized,S.colorSpace),Re=S.isVideoTexture!==!0,Ke=oe.__version===void 0||$===!0,pe=te.dataReady,dt=M(S,se);Ee(i.TEXTURE_CUBE_MAP,S);let Ve;if(S.isDepthTexture){if(be=d(S.format===Oi,S.type),Ke)if(Re)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,be,se.width,se.height);else for(let Ce=0;Ce<6;Ce++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,be,se.width,se.height,0,fe,ye,null)}else if(ge){Re&&Ke&&t.texStorage2D(i.TEXTURE_CUBE_MAP,dt,be,se.width,se.height);for(let Ce=0;Ce<6;Ce++){Ve=B[Ce].mipmaps;for(let pt=0;pt<Ve.length;pt++){let $t=Ve[pt];S.format!==kn?fe!==null?Re?pe&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,pt,0,0,$t.width,$t.height,fe,$t.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,pt,be,$t.width,$t.height,0,$t.data):Ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Re?pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,pt,0,0,$t.width,$t.height,fe,ye,$t.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,pt,be,$t.width,$t.height,0,fe,ye,$t.data)}}}else{if(Ve=S.mipmaps,Re&&Ke){Ve.length>0&&dt++;let Ce=ue(B[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,dt,be,Ce.width,Ce.height)}for(let Ce=0;Ce<6;Ce++)if(De){Re?pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,0,0,B[Ce].width,B[Ce].height,fe,ye,B[Ce].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,be,B[Ce].width,B[Ce].height,0,fe,ye,B[Ce].data);for(let pt=0;pt<Ve.length;pt++){let pi=Ve[pt].image[Ce].image;Re?pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,pt+1,0,0,pi.width,pi.height,fe,ye,pi.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,pt+1,be,pi.width,pi.height,0,fe,ye,pi.data)}}else{Re?pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,0,0,fe,ye,B[Ce]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,be,fe,ye,B[Ce]);for(let pt=0;pt<Ve.length;pt++){let $t=Ve[pt];Re?pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,pt+1,0,0,fe,ye,$t.image[Ce]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,pt+1,be,fe,ye,$t.image[Ce])}}}R(S)&&S.mipmapsAutoUpdate===!0&&_(i.TEXTURE_CUBE_MAP),oe.__version=te.version,S.onUpdate&&S.onUpdate(S)}b.__version=S.version}function ft(b,S,F,$,te,oe){let ce=r.convert(F.format,F.colorSpace),Q=r.convert(F.type),ee=w(F.internalFormat,ce,Q,F.normalized,F.colorSpace),ge=n.get(S),De=n.get(F);if(De.__renderTarget=S,!ge.__hasExternalTextures){let B=Math.max(1,S.width>>oe),se=Math.max(1,S.height>>oe);te===i.TEXTURE_3D||te===i.TEXTURE_2D_ARRAY?t.texImage3D(te,oe,ee,B,se,S.depth,0,ce,Q,null):t.texImage2D(te,oe,ee,B,se,0,ce,Q,null)}t.bindFramebuffer(i.FRAMEBUFFER,b),Y(S)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,$,te,De.__webglTexture,0,V(S)):(te===i.TEXTURE_2D||te>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&te<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,$,te,De.__webglTexture,oe),t.bindFramebuffer(i.FRAMEBUFFER,null)}function We(b,S,F){if(i.bindRenderbuffer(i.RENDERBUFFER,b),S.depthBuffer){let $=S.depthTexture,te=$&&$.isDepthTexture?$.type:null,oe=d(S.stencilBuffer,te),ce=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Y(S)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,V(S),oe,S.width,S.height):F?i.renderbufferStorageMultisample(i.RENDERBUFFER,V(S),oe,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,oe,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ce,i.RENDERBUFFER,b)}else{let $=S.textures;for(let te=0;te<$.length;te++){let oe=$[te],ce=r.convert(oe.format,oe.colorSpace),Q=r.convert(oe.type),ee=w(oe.internalFormat,ce,Q,oe.normalized,oe.colorSpace);Y(S)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,V(S),ee,S.width,S.height):F?i.renderbufferStorageMultisample(i.RENDERBUFFER,V(S),ee,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,ee,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function at(b,S,F){let $=S.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,b),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let te=n.get(S.depthTexture);te.__renderTarget=S;let oe=$?S.depthTexture.image[0]:S.depthTexture.image;(!te.__webglTexture||oe.width!==S.width||oe.height!==S.height)&&(oe.width=S.width,oe.height=S.height,S.depthTexture.needsUpdate=!0),$?Me(S.depthTexture,0):ve(S.depthTexture,0);let ce=te.__webglTexture,Q=V(S),ee=$?i.TEXTURE_CUBE_MAP_POSITIVE_X+F:i.TEXTURE_2D,ge=S.depthTexture.format===Oi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(S.depthTexture.format===Bi)Y(S)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ge,ee,ce,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,ge,ee,ce,0);else if(S.depthTexture.format===Oi)Y(S)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ge,ee,ce,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,ge,ee,ce,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function et(b){let S=n.get(b),F=b.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==b.depthTexture){let $=b.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),$){let te=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,$.removeEventListener("dispose",te)};$.addEventListener("dispose",te),S.__depthDisposeCallback=te}S.__boundDepthTexture=$}if(b.depthTexture&&!S.__autoAllocateDepthBuffer)if(F)for(let $=0;$<6;$++)at(S.__webglFramebuffer[$],b,$);else b.texture.mipmaps.length>0?at(S.__webglFramebuffer[0],b,0):at(S.__webglFramebuffer,b,0);else if(F){S.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[$]),S.__webglDepthbuffer[$]===void 0)S.__webglDepthbuffer[$]=i.createRenderbuffer(),We(S.__webglDepthbuffer[$],b,!1);else{let te=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,oe=S.__webglDepthbuffer[$];i.bindRenderbuffer(i.RENDERBUFFER,oe),i.framebufferRenderbuffer(i.FRAMEBUFFER,te,i.RENDERBUFFER,oe)}}else if(b.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),We(S.__webglDepthbuffer,b,!1);else{let te=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,oe=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,oe),i.framebufferRenderbuffer(i.FRAMEBUFFER,te,i.RENDERBUFFER,oe)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Et(b,S,F){let $=n.get(b);S!==void 0&&ft($.__webglFramebuffer,b,b.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),F!==void 0&&et(b)}function Ot(b){let S=b.texture,F=n.get(b),$=n.get(S);b.addEventListener("dispose",H),I(b);let te=b.textures,oe=b.isWebGLCubeRenderTarget===!0,ce=te.length>1;if(ce||($.__webglTexture===void 0&&($.__webglTexture=i.createTexture()),$.__version=S.version,o.memory.textures++),oe){F.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(S.mipmaps.length>0){F.__webglFramebuffer[Q]=[];for(let ee=0;ee<S.mipmaps.length;ee++)F.__webglFramebuffer[Q][ee]=i.createFramebuffer()}else F.__webglFramebuffer[Q]=i.createFramebuffer()}else{if(S.mipmaps.length>0){F.__webglFramebuffer=[];for(let Q=0;Q<S.mipmaps.length;Q++)F.__webglFramebuffer[Q]=i.createFramebuffer()}else F.__webglFramebuffer=i.createFramebuffer();if(ce)for(let Q=0,ee=te.length;Q<ee;Q++){let ge=n.get(te[Q]);ge.__webglTexture===void 0&&(ge.__webglTexture=i.createTexture(),o.memory.textures++)}if(b.samples>0&&Y(b)===!1){F.__webglMultisampledFramebuffer=i.createFramebuffer(),F.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let Q=0;Q<te.length;Q++){let ee=te[Q];F.__webglColorRenderbuffer[Q]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,F.__webglColorRenderbuffer[Q]);let ge=r.convert(ee.format,ee.colorSpace),De=r.convert(ee.type),B=w(ee.internalFormat,ge,De,ee.normalized,ee.colorSpace,b.isXRRenderTarget===!0),se=V(b);i.renderbufferStorageMultisample(i.RENDERBUFFER,se,B,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Q,i.RENDERBUFFER,F.__webglColorRenderbuffer[Q])}i.bindRenderbuffer(i.RENDERBUFFER,null),b.depthBuffer&&(F.__webglDepthRenderbuffer=i.createRenderbuffer(),We(F.__webglDepthRenderbuffer,b,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(oe){t.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture),Ee(i.TEXTURE_CUBE_MAP,S);for(let Q=0;Q<6;Q++)if(S.mipmaps.length>0)for(let ee=0;ee<S.mipmaps.length;ee++)ft(F.__webglFramebuffer[Q][ee],b,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ee);else ft(F.__webglFramebuffer[Q],b,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);R(S)?_(i.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),t.unbindTexture()}else if(ce){for(let Q=0,ee=te.length;Q<ee;Q++){let ge=te[Q],De=n.get(ge),B=i.TEXTURE_2D;(b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(B=b.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(B,De.__webglTexture),Ee(B,ge),ft(F.__webglFramebuffer,b,ge,i.COLOR_ATTACHMENT0+Q,B,0),R(ge)&&_(B)}t.unbindTexture()}else{let Q=i.TEXTURE_2D;if((b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(Q=b.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Q,$.__webglTexture),Ee(Q,S),S.mipmaps.length>0)for(let ee=0;ee<S.mipmaps.length;ee++)ft(F.__webglFramebuffer[ee],b,S,i.COLOR_ATTACHMENT0,Q,ee);else ft(F.__webglFramebuffer,b,S,i.COLOR_ATTACHMENT0,Q,0);R(S)?_(Q):S.mipmaps.length>0&&i.texParameteri(Q,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),t.unbindTexture()}b.depthBuffer&&et(b)}function E(b){let S=b.textures;for(let F=0,$=S.length;F<$;F++){let te=S[F];if(R(te)&&te.mipmapsAutoUpdate===!0){let oe=T(b),ce=n.get(te).__webglTexture;t.bindTexture(oe,ce),_(oe),t.unbindTexture()}}}let O=[];function K(b){if(b.samples>0){if(Y(b)===!1){let S=b.textures,F=b.width,$=b.height,te=i.COLOR_BUFFER_BIT,oe=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ce=n.get(b),Q=S.length>1;if(Q)for(let ge=0;ge<S.length;ge++)t.bindFramebuffer(i.FRAMEBUFFER,ce.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ce.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ce.__webglMultisampledFramebuffer),b.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ce.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ce.__webglFramebuffer);for(let ge=0;ge<S.length;ge++){if(b.resolveDepthBuffer&&(b.depthBuffer&&(te|=i.DEPTH_BUFFER_BIT),b.stencilBuffer&&b.resolveStencilBuffer&&(te|=i.STENCIL_BUFFER_BIT)),Q){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ce.__webglColorRenderbuffer[ge]);let De=n.get(S[ge]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,De,0)}i.blitFramebuffer(0,0,F,$,0,0,F,$,te,i.NEAREST),a===!0&&(O.length=0,O.push(i.COLOR_ATTACHMENT0+ge),b.depthBuffer&&b.storeMultisampledDepthBuffer===!1&&O.push(oe),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,O))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Q)for(let ge=0;ge<S.length;ge++){t.bindFramebuffer(i.FRAMEBUFFER,ce.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.RENDERBUFFER,ce.__webglColorRenderbuffer[ge]);let De=n.get(S[ge]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ce.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.TEXTURE_2D,De,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ce.__webglMultisampledFramebuffer)}else if(b.depthBuffer&&b.storeMultisampledDepthBuffer===!1&&a){let S=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function V(b){return Math.min(s.maxSamples,b.samples)}function Y(b){let S=n.get(b);return b.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Ae(b){let S=o.render.frame;u.get(b)!==S&&(u.set(b,S),b.update())}function de(b,S){let F=b.colorSpace,$=b.format,te=b.type;return b.isCompressedTexture===!0||b.isVideoTexture===!0||F!==xn&&F!==_i&&(mt.getTransfer(F)===Pt?($!==kn||te!==Rn)&&Ge("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Je("WebGLTextures: Unsupported texture color space:",F)),S}function ue(b){return typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement?(c.width=b.naturalWidth||b.width,c.height=b.naturalHeight||b.height):typeof VideoFrame<"u"&&b instanceof VideoFrame?(c.width=b.displayWidth,c.height=b.displayHeight):(c.width=b.width,c.height=b.height),c}this.allocateTextureUnit=Pe,this.resetTextureUnits=Z,this.getTextureUnits=he,this.setTextureUnits=me,this.setTexture2D=ve,this.setTexture2DArray=Te,this.setTexture3D=Fe,this.setTextureCube=Me,this.rebindTextures=Et,this.setupRenderTarget=Ot,this.updateRenderTargetMipmap=E,this.updateMultisampleRenderTarget=K,this.setupDepthRenderbuffer=et,this.setupFrameBufferTexture=ft,this.useMultisampledRTT=Y,this.dispose=k}function Uy(i,e){function t(n,s=_i){let r,o=mt.getTransfer(s);if(n===Rn)return i.UNSIGNED_BYTE;if(n===ql)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Jl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Eu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===sa)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===wu)return i.BYTE;if(n===Su)return i.SHORT;if(n===jr)return i.UNSIGNED_SHORT;if(n===Yl)return i.INT;if(n===jn)return i.UNSIGNED_INT;if(n===gn)return i.FLOAT;if(n===jt)return i.HALF_FLOAT;if(n===bu)return i.ALPHA;if(n===ra)return i.RGB;if(n===kn)return i.RGBA;if(n===Bi)return i.DEPTH_COMPONENT;if(n===Oi)return i.DEPTH_STENCIL;if(n===ar)return i.RED;if(n===Kl)return i.RED_INTEGER;if(n===Is)return i.RG;if(n===Zl)return i.RG_INTEGER;if(n===jl)return i.RGBA_INTEGER;if(n===oa||n===aa||n===la||n===ca)if(o===Pt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===oa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===aa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===la)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ca)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===oa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===aa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===la)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ca)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===$l||n===ec||n===tc||n===nc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===$l)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ec)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===tc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===nc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ic||n===sc||n===rc||n===oc||n===ac||n===ha||n===lc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ic||n===sc)return o===Pt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===rc)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===oc)return r.COMPRESSED_R11_EAC;if(n===ac)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ha)return r.COMPRESSED_RG11_EAC;if(n===lc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===cc||n===hc||n===uc||n===fc||n===dc||n===pc||n===mc||n===gc||n===vc||n===xc||n===Ac||n===yc||n===Mc||n===_c)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===cc)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===hc)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===uc)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===fc)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===dc)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===pc)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===mc)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===gc)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===vc)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===xc)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ac)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===yc)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Mc)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===_c)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===wc||n===Sc||n===Ec)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===wc)return o===Pt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Sc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ec)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===bc||n===Tc||n===ua||n===Rc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===bc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Tc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ua)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Rc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===or?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Hy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,zy=`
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

}`,Ju=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Vo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Gt({vertexShader:Hy,fragmentShader:zy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Dt(new ss(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ku=class extends Li{constructor(e,t){super();let n=this,s=null,r=1,o=null,l="local-floor",a=1,c=null,u=null,h=null,f=null,p=null,v=null,x=typeof XRWebGLBinding<"u",m=new Ju,g={},y=t.getContextAttributes(),R=null,_=null,T=[],w=[],d=new Le,M=null,I=null,P=new tn;P.viewport=new nt;let L=new tn;L.viewport=new nt;let H=[P,L],D=new Gl,U=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let ve=T[j];return ve===void 0&&(ve=new Ur,T[j]=ve),ve.getTargetRaySpace()},this.getControllerGrip=function(j){let ve=T[j];return ve===void 0&&(ve=new Ur,T[j]=ve),ve.getGripSpace()},this.getHand=function(j){let ve=T[j];return ve===void 0&&(ve=new Ur,T[j]=ve),ve.getHandSpace()};function W(j){let ve=w.indexOf(j.inputSource);if(ve===-1)return;let Te=T[ve];Te!==void 0&&(Te.update(j.inputSource,j.frame,c||o),Te.dispatchEvent({type:j.type,data:j.inputSource}))}function G(){s.removeEventListener("select",W),s.removeEventListener("selectstart",W),s.removeEventListener("selectend",W),s.removeEventListener("squeeze",W),s.removeEventListener("squeezestart",W),s.removeEventListener("squeezeend",W),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",ie);for(let j=0;j<T.length;j++){let ve=w[j];ve!==null&&(w[j]=null,T[j].disconnect(ve))}U=null,k=null,m.reset();for(let j in g)delete g[j];if(e.setRenderTarget(R),p=null,f=null,h=null,s=null,_=null,Pe.stop(),n.isPresenting=!1,e.setPixelRatio(M),e.setSize(d.width,d.height,!1),I!==null){let j=I.camera;j.fov=I.fov,j.zoom=I.zoom,j.updateProjectionMatrix(),I=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,n.isPresenting===!0&&Ge("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){l=j,n.isPresenting===!0&&Ge("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return h===null&&x&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return v},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(R=e.getRenderTarget(),s.addEventListener("select",W),s.addEventListener("selectstart",W),s.addEventListener("selectend",W),s.addEventListener("squeeze",W),s.addEventListener("squeezestart",W),s.addEventListener("squeezeend",W),s.addEventListener("end",G),s.addEventListener("inputsourceschange",ie),y.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(d),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Te=null,Fe=null,Me=null;y.depth&&(Me=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Te=y.stencil?Oi:Bi,Fe=y.stencil?or:jn);let Qe={colorFormat:t.RGBA8,depthFormat:Me,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(Qe),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),_=new nn(f.textureWidth,f.textureHeight,{format:kn,type:Rn,depthTexture:new yi(f.textureWidth,f.textureHeight,Fe,void 0,void 0,void 0,void 0,void 0,void 0,Te),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let Te={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,Te),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),_=new nn(p.framebufferWidth,p.framebufferHeight,{format:kn,type:Rn,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(a),c=null,o=await s.requestReferenceSpace(l),Pe.setContext(s),Pe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function ie(j){for(let ve=0;ve<j.removed.length;ve++){let Te=j.removed[ve],Fe=w.indexOf(Te);Fe>=0&&(w[Fe]=null,T[Fe].disconnect(Te))}for(let ve=0;ve<j.added.length;ve++){let Te=j.added[ve],Fe=w.indexOf(Te);if(Fe===-1){for(let Qe=0;Qe<T.length;Qe++)if(Qe>=w.length){w.push(Te),Fe=Qe;break}else if(w[Qe]===null){w[Qe]=Te,Fe=Qe;break}if(Fe===-1)break}let Me=T[Fe];Me&&Me.connect(Te)}}function X(j,ve){ve===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(ve.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let ve=j.near,Te=j.far;m.texture!==null&&(m.depthNear>0&&(ve=m.depthNear),m.depthFar>0&&(Te=m.depthFar)),D.near=L.near=P.near=ve,D.far=L.far=P.far=Te,(U!==D.near||k!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),U=D.near,k=D.far),D.layers.mask=j.layers.mask|6,P.layers.mask=D.layers.mask&-5,L.layers.mask=D.layers.mask&-3;let Fe=j.parent,Me=D.cameras;X(D,Fe);for(let Qe=0;Qe<Me.length;Qe++)X(Me[Qe],Fe);D.projectionMatrix.copy(P.projectionMatrix),D.projectionMatrixInverse.copy(P.projectionMatrixInverse),I===null&&j.isPerspectiveCamera&&(I={camera:j,fov:j.fov,zoom:j.zoom}),Z(j,D,Fe)};function Z(j,ve,Te){Te===null?j.matrix.copy(ve.matrixWorld):(j.matrix.copy(Te.matrixWorld),j.matrix.invert(),j.matrix.multiply(ve.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(ve.projectionMatrix),j.projectionMatrixInverse.copy(ve.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=Ys*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(f===null&&p===null))return a},this.setFoveation=function(j){a=j,f!==null&&(f.fixedFoveation=j),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=j)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(D)},this.getCameraTexture=function(j){return g[j]};let he=null;function me(j,ve){if(u=ve.getViewerPose(c||o),v=ve,u!==null){let Te=u.views;p!==null&&(e.setRenderTargetFramebuffer(_,p.framebuffer),e.setRenderTarget(_));let Fe=!1;Te.length!==D.cameras.length&&(D.cameras.length=0,Fe=!0);for(let re=0;re<Te.length;re++){let Ee=Te[re],Ue=null;if(p!==null)Ue=p.getViewport(Ee);else{let ut=h.getViewSubImage(f,Ee);Ue=ut.viewport,re===0&&(e.setRenderTargetTextures(_,ut.colorTexture,ut.depthStencilTexture),e.setRenderTarget(_))}let xe=H[re];xe===void 0&&(xe=new tn,xe.layers.enable(re),xe.viewport=new nt,H[re]=xe),xe.matrix.fromArray(Ee.transform.matrix),xe.matrix.decompose(xe.position,xe.quaternion,xe.scale),xe.projectionMatrix.fromArray(Ee.projectionMatrix),xe.projectionMatrixInverse.copy(xe.projectionMatrix).invert(),xe.viewport.set(Ue.x,Ue.y,Ue.width,Ue.height),re===0&&(D.matrix.copy(xe.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),Fe===!0&&D.cameras.push(xe)}let Me=s.enabledFeatures;if(Me&&Me.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){h=n.getBinding();let re=h.getDepthInformation(Te[0]);re&&re.isValid&&re.texture&&m.init(re,s.renderState)}if(Me&&Me.includes("camera-access")&&x){e.state.unbindTexture(),h=n.getBinding();for(let re=0;re<Te.length;re++){let Ee=Te[re].camera;if(Ee){let Ue=g[Ee];Ue||(Ue=new Vo,g[Ee]=Ue);let xe=h.getCameraImage(Ee);Ue.sourceTexture=xe}}}}for(let Te=0;Te<T.length;Te++){let Fe=w[Te],Me=T[Te];Fe!==null&&Me!==void 0&&Me.update(Fe,ve,c||o)}he&&he(j,ve),ve.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ve}),v=null}let Pe=new Rm;Pe.setAnimationLoop(me),this.setAnimationLoop=function(j){he=j},this.dispose=function(){}}},Oy=new ke,Hm=new tt;Hm.set(-1,0,0,0,1,0,0,0,1);function ky(i,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,Nu(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,y,R,_){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),h(m,g)):g.isMeshPhongMaterial?(r(m,g),u(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),f(m,g),g.isMeshPhysicalMaterial&&p(m,g,_)):g.isMeshMatcapMaterial?(r(m,g),v(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),x(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&l(m,g)):g.isPointsMaterial?a(m,g,y,R):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===yn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===yn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let y=e.get(g),R=y.envMap,_=y.envMapRotation;R&&(m.envMap.value=R,m.envMapRotation.value.setFromMatrix4(Oy.makeRotationFromEuler(_)).transpose(),R.isCubeTexture&&R.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Hm),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function l(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function a(m,g,y,R){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*y,m.scale.value=R*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function u(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function h(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function f(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function p(m,g,y){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===yn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function v(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){let y=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Vy(i,e,t,n){let s={},r={};function o(y,R){let _=R.program;n.uniformBlockBinding(y,_,s[y.id])}function l(y,R){let _=s[y.id];_===void 0&&(v(y),_=a(y),s[y.id]=_,y.addEventListener("dispose",m));let T=R.program;n.updateUBOMapping(y,T);let w=e.render.frame;r[y.id]!==w&&(c(y),r[y.id]=w)}function a(y){let R=i.createBuffer(),_=y.__size,T=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,R),i.bufferData(i.UNIFORM_BUFFER,_,T),i.bindBuffer(i.UNIFORM_BUFFER,null),R}function c(y){let R=s[y.id],_=y.uniforms,T=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,R);for(let w=0,d=_.length;w<d;w++){let M=_[w];if(Array.isArray(M))for(let I=0,P=M.length;I<P;I++)u(M[I],w,I,T);else u(M,w,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(y,R,_,T){if(f(y,R,_,T)===!0){let w=y.__offset,d=y.value;if(Array.isArray(d)){let M=0;for(let I=0;I<d.length;I++){let P=d[I],L=x(P,!0);h(P,y.__data,M),M+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else h(d,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,w,y.__data)}}function h(y,R,_){typeof y=="number"||typeof y=="boolean"?R[_]=y:y.isMatrix3?(R[_]=y.elements[0],R[_+1]=y.elements[1],R[_+2]=y.elements[2],R[_+3]=0,R[_+4]=y.elements[3],R[_+5]=y.elements[4],R[_+6]=y.elements[5],R[_+7]=0,R[_+8]=y.elements[6],R[_+9]=y.elements[7],R[_+10]=y.elements[8],R[_+11]=0):ArrayBuffer.isView(y)?R.set(y.subarray(0,R.length-_),_):y.toArray(R,_)}function f(y,R,_,T){let w=y.value,d=R+"_"+_;if(Array.isArray(w)){T[d]===void 0&&(T[d]=[]);let M=T[d],I=!1;for(let P=0;P<w.length;P++)p(w[P],M,P)===!0&&(I=!0);return I}return p(w,T,d)}function p(y,R,_){if(R[_]===void 0)return typeof y=="number"||typeof y=="boolean"?R[_]=y:ArrayBuffer.isView(y)?R[_]=y.slice():R[_]=y.clone(),!0;{let T=R[_];if(typeof y=="number"||typeof y=="boolean"){if(T!==y)return R[_]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(T.equals(y)===!1)return T.copy(y),!0}}return!1}function v(y){let R=y.uniforms,_=0,T=16;for(let d=0,M=R.length;d<M;d++){let I=Array.isArray(R[d])?R[d]:[R[d]];for(let P=0,L=I.length;P<L;P++){let H=I[P],D=Array.isArray(H.value)?H.value:[H.value],U=Array.isArray(R[d])||Array.isArray(H.value),k=_;for(let G=0,ie=D.length;G<ie;G++){let X=D[G],Z=x(X,U),he=_%T,me=he%Z.boundary,Pe=he+me;_+=me,Pe!==0&&T-Pe<Z.storage&&(_+=T-Pe),G===0&&(k=_),_+=Z.storage}let W=H.type==="int"?Int32Array:H.type==="uint"?Uint32Array:Float32Array;H.__data=new W((_-k)/Float32Array.BYTES_PER_ELEMENT),H.__offset=k}}let w=_%T;return w>0&&(_+=T-w),y.__size=_,y.__cache={},this}function x(y,R){let _={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(_.boundary=4,_.storage=4):y.isVector2?(_.boundary=8,_.storage=8):y.isVector3||y.isColor?(_.boundary=16,_.storage=12):y.isVector4?(_.boundary=16,_.storage=16):y.isMatrix3?(_.boundary=16,_.storage=48):y.isMatrix4?(_.boundary=16,_.storage=64):y.isTexture?Ge("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(_.boundary=16,_.storage=y.byteLength):Ge("WebGLRenderer: Unsupported uniform value type.",y),R===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function m(y){let R=y.target;R.removeEventListener("dispose",m),i.deleteBuffer(s[R.id]),delete s[R.id],delete r[R.id]}function g(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:o,update:l,dispose:g}}var Gy=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Vi=null;function Wy(){return Vi===null&&(Vi=new Nn(Gy,16,16,Is,jt),Vi.name="DFG_LUT",Vi.minFilter=Ct,Vi.magFilter=Ct,Vi.wrapS=Tn,Vi.wrapT=Tn,Vi.generateMipmaps=!1,Vi.needsUpdate=!0),Vi}var Fc=class{constructor(e={}){let{canvas:t=$p(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:l=!1,premultipliedAlpha:a=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1,outputBufferType:p=Rn}=e;this.isWebGLRenderer=!0;let v;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");v=n.getContextAttributes().alpha}else v=o;let x=p,m=new Set([jl,Zl,Kl]),g=new Set([Rn,jn,jr,or,ql,Jl]),y=new Uint32Array(4),R=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[],intensity:[]},T=null,w=null,d=[],M=[],I=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=zi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,L=!1,H=null,D=null,U=null,k=null;this._outputColorSpace=Zt;let W=0,G=0,ie=null,X=-1,Z=null,he=new nt,me=new nt,Pe=null,j=new Ne(0),ve=0,Te=t.width,Fe=t.height,Me=1,Qe=null,ae=null,re=new nt(0,0,Te,Fe),Ee=new nt(0,0,Te,Fe),Ue=!1,xe=new Fi,ut=new Cl,Ze=!1,Mt=!1,ft=new ke,We=new N,at=new nt,et={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Et=!1;function Ot(){return ie===null?Me:1}let E=n;function O(C,z){return t.getContext(C,z)}let K,V,Y,Ae,de,ue,b,S,F,$,te,oe,ce,Q,ee,ge,De,B,se,fe,ye,be,Re;try{let C={alpha:!0,depth:s,stencil:r,antialias:l,premultipliedAlpha:a,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",dt,!1),t.addEventListener("webglcontextrestored",Ve,!1),t.addEventListener("webglcontextcreationerror",Ce,!1),E===null){let z="webgl2";if(E=O(z,C),E===null)throw O(z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ke()}catch(C){throw t.removeEventListener("webglcontextlost",dt,!1),t.removeEventListener("webglcontextrestored",Ve,!1),t.removeEventListener("webglcontextcreationerror",Ce,!1),Je("WebGLRenderer: "+C.message),C}function Ke(){K=new tA(E),K.init(),ye=new Uy(E,K),V=new W1(E,K,e,ye),Y=new Fy(E,K),V.reversedDepthBuffer&&f&&Y.buffers.depth.setReversed(!0),D=E.createFramebuffer(),U=E.createFramebuffer(),k=E.createFramebuffer(),Ae=new sA(E),de=new My,ue=new Ny(E,K,Y,de,V,ye,Ae),b=new eA(P),S=new iv(E),be=new V1(E,S),F=new nA(E,S,Ae,be),$=new oA(E,F,S,be,Ae),B=new rA(E,V,ue),ee=new X1(de),te=new yy(P,b,K,V,be,ee),oe=new ky(P,de),ce=new wy,Q=new Cy(K),De=new k1(P,b,Y,$,v,a),ge=new Ly(P,$,V),Re=new Vy(E,Ae,V,Y),se=new G1(E,K,Ae),fe=new iA(E,K,Ae),Ae.programs=te.programs,P.capabilities=V,P.extensions=K,P.properties=de,P.renderLists=ce,P.shadowMap=ge,P.state=Y,P.info=Ae}x!==Rn&&(I=new lA(x,t.width,t.height,l,s,r));let pe=new Ku(P,E);this.xr=pe,this.getContext=function(){return E},this.getContextAttributes=function(){return E.getContextAttributes()},this.forceContextLoss=function(){let C=K.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=K.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return Me},this.setPixelRatio=function(C){C===void 0||C===Me||(Me=C,this.setSize(Te,Fe,!1))},this.getSize=function(C){return C.set(Te,Fe)},this.setSize=function(C,z,ne=!0){if(pe.isPresenting){Ge("WebGLRenderer: Can't change size while VR device is presenting.");return}Te=C,Fe=z,t.width=Math.floor(C*Me),t.height=Math.floor(z*Me),ne===!0&&(t.style.width=C+"px",t.style.height=z+"px"),I!==null&&I.setSize(t.width,t.height),this.setViewport(0,0,C,z)},this.getDrawingBufferSize=function(C){return C.set(Te*Me,Fe*Me).floor()},this.setDrawingBufferSize=function(C,z,ne){Te=C,Fe=z,Me=ne,t.width=Math.floor(C*ne),t.height=Math.floor(z*ne),I!==null&&I.setSize(t.width,t.height),this.setViewport(0,0,C,z)},this.setEffects=function(C){if(x===Rn){Je("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let z=0;z<C.length;z++)if(C[z].isOutputPass===!0){Ge("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy(he)},this.getViewport=function(C){return C.copy(re)},this.setViewport=function(C,z,ne,q){C.isVector4?re.set(C.x,C.y,C.z,C.w):re.set(C,z,ne,q),Y.viewport(he.copy(re).multiplyScalar(Ot()).round())},this.getScissor=function(C){return C.copy(Ee)},this.setScissor=function(C,z,ne,q){C.isVector4?Ee.set(C.x,C.y,C.z,C.w):Ee.set(C,z,ne,q),Y.scissor(me.copy(Ee).multiplyScalar(Ot()).round())},this.getScissorTest=function(){return Ue},this.setScissorTest=function(C){Y.setScissorTest(Ue=C)},this.setOpaqueSort=function(C){Qe=C},this.setTransparentSort=function(C){ae=C},this.getClearColor=function(C){return C.copy(De.getClearColor())},this.setClearColor=function(){De.setClearColor(...arguments)},this.getClearAlpha=function(){return De.getClearAlpha()},this.setClearAlpha=function(){De.setClearAlpha(...arguments)},this.clear=function(C=!0,z=!0,ne=!0){let q=0;if(C){let J=!1;if(ie!==null){let we=ie.texture.format;J=m.has(we)}if(J){let we=ie.texture.type,He=g.has(we),Se=De.getClearColor(),Be=De.getClearAlpha(),Ye=Se.r,je=Se.g,yt=Se.b;He?(y[0]=Ye,y[1]=je,y[2]=yt,y[3]=Be,E.clearBufferuiv(E.COLOR,0,y)):(R[0]=Ye,R[1]=je,R[2]=yt,R[3]=Be,E.clearBufferiv(E.COLOR,0,R))}else q|=E.COLOR_BUFFER_BIT}z&&(q|=E.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ne&&(q|=E.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q!==0&&E.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(C){C.setRenderer(this),H=C},this.dispose=function(){t.removeEventListener("webglcontextlost",dt,!1),t.removeEventListener("webglcontextrestored",Ve,!1),t.removeEventListener("webglcontextcreationerror",Ce,!1),I!==null&&I.dispose(),De.dispose(),ce.dispose(),Q.dispose(),ue.dispose(),de.dispose(),b.dispose(),$.dispose(),F.dispose(),be.dispose(),Re.dispose(),te.dispose(),pe.dispose(),pe.removeEventListener("sessionstart",wd),pe.removeEventListener("sessionend",Sd),Us.stop()};function dt(C){C.preventDefault(),Io("WebGLRenderer: Context Lost."),L=!0}function Ve(){Io("WebGLRenderer: Context Restored."),L=!1;let C=Ae.autoReset,z=ge.enabled,ne=ge.autoUpdate,q=ge.needsUpdate,J=ge.type;Ke(),Ae.autoReset=C,ge.enabled=z,ge.autoUpdate=ne,ge.needsUpdate=q,ge.type=J}function Ce(C){Je("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function pt(C){let z=C.target;z.removeEventListener("dispose",pt),$t(z)}function $t(C){pi(C),de.remove(C)}function pi(C){let z=de.get(C).programs;z!==void 0&&(z.forEach(function(ne){te.releaseProgram(ne)}),(C.isShaderMaterial||C.isNodeMaterial)&&te.releaseShaderCache(C))}this.renderBufferDirect=function(C,z,ne,q,J,we){z===null&&(z=et);let He=J.isMesh&&J.matrixWorld.determinantAffine()<0,Se=Y0(C,z,ne,q,J);Y.setMaterial(q,He);let Be=ne.index,Ye=1;if(q.wireframe===!0){if(Be=F.getWireframeAttribute(ne),Be===void 0)return;Ye=2}let je=ne.drawRange,yt=ne.attributes.position,Oe=je.start*Ye,xt=(je.start+je.count)*Ye;we!==null&&(Oe=Math.max(Oe,we.start*Ye),xt=Math.min(xt,(we.start+we.count)*Ye)),Be!==null?(Oe=Math.max(Oe,0),xt=Math.min(xt,Be.count)):yt!=null&&(Oe=Math.max(Oe,0),xt=Math.min(xt,yt.count));let Jt=xt-Oe;if(Jt<0||Jt===1/0)return;be.setup(J,q,Se,ne,Be);let Ht,Lt=se;if(Be!==null&&(Ht=S.get(Be),Lt=fe,Lt.setIndex(Ht)),J.isMesh)q.wireframe===!0?(Y.setLineWidth(q.wireframeLinewidth*Ot()),Lt.setMode(E.LINES)):Lt.setMode(E.TRIANGLES);else if(J.isLine){let wn=q.linewidth;wn===void 0&&(wn=1),Y.setLineWidth(wn*Ot()),J.isLineSegments?Lt.setMode(E.LINES):J.isLineLoop?Lt.setMode(E.LINE_LOOP):Lt.setMode(E.LINE_STRIP)}else J.isPoints?Lt.setMode(E.POINTS):J.isSprite&&Lt.setMode(E.TRIANGLES);if(J.isBatchedMesh)if(K.get("WEBGL_multi_draw"))Lt.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{let wn=J._multiDrawStarts,ze=J._multiDrawCounts,Dn=J._multiDrawCount,bt=Be?S.get(Be).bytesPerElement:1,Hs=de.get(q).currentProgram.getUniforms();for(let Sn=0;Sn<Dn;Sn++)Hs.setValue(E,"_gl_DrawID",Sn),Lt.render(wn[Sn]/bt,ze[Sn])}else if(J.isInstancedMesh)Lt.renderInstances(Oe,Jt,J.count);else if(ne.isInstancedBufferGeometry){let wn=ne._maxInstanceCount!==void 0?ne._maxInstanceCount:1/0,ze=Math.min(ne.instanceCount,wn);Lt.renderInstances(Oe,Jt,ze)}else Lt.render(Oe,Jt)};function _d(C,z,ne,q){H!==null&&C.isNodeMaterial&&H.setObject(q,C),Ze===!0&&ee.setState(C,ne,!1),C.transparent===!0&&C.side===Tt&&C.forceSinglePass===!1?(C.side=yn,C.needsUpdate=!0,vo(C,z,q),C.side=Hi,C.needsUpdate=!0,vo(C,z,q),C.side=Tt):vo(C,z,q)}this.compile=function(C,z,ne=null){ne===null&&(ne=C),H!==null&&H.renderStart(C,z,ne),w=Q.get(ne),w.init(z),M.push(w),ne.traverseVisible(function(J){J.isLight&&J.layers.test(z.layers)&&(w.pushLight(J),J.castShadow&&w.pushShadow(J))}),C!==ne&&C.traverseVisible(function(J){J.isLight&&J.layers.test(z.layers)&&(w.pushLight(J),J.castShadow&&w.pushShadow(J))}),w.setupLights(),H!==null&&H.updateLights(w.state.lightsArray),Mt=this.localClippingEnabled,Ze=ee.init(this.clippingPlanes,Mt),Ze===!0&&ee.setGlobalState(this.clippingPlanes,z),H!==null&&ge.render(w.state.shadowsArray,ne,z);let q=new Set;return C.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;let we=J.material;if(we)if(Array.isArray(we))for(let He=0;He<we.length;He++){let Se=we[He];_d(Se,ne,z,J),q.add(Se)}else _d(we,ne,z,J),q.add(we)}),w=M.pop(),H!==null&&H.renderEnd(),q},this.compileAsync=function(C,z,ne=null){let q=this.compile(C,z,ne);return new Promise(J=>{function we(){if(q.forEach(function(He){let Be=de.get(He).currentProgram;(Be===void 0||Be.isReady())&&q.delete(He)}),q.size===0){J(C);return}setTimeout(we,10)}K.get("KHR_parallel_shader_compile")!==null?we():setTimeout(we,10)})};let Th=null;function X0(C){Th&&Th(C)}function wd(){Us.stop()}function Sd(){Us.start()}let Us=new Rm;Us.setAnimationLoop(X0),typeof self<"u"&&Us.setContext(self),this.setAnimationLoop=function(C){Th=C,pe.setAnimationLoop(C),C===null?Us.stop():Us.start()},pe.addEventListener("sessionstart",wd),pe.addEventListener("sessionend",Sd),this.render=function(C,z){if(z!==void 0&&z.isCamera!==!0){Je("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;H!==null&&H.renderStart(C,z);let ne=pe.enabled===!0&&pe.isPresenting===!0,q=I!==null&&(ie===null||ne)&&I.begin(P,ie);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),pe.enabled===!0&&pe.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(pe.cameraAutoUpdate===!0&&pe.updateCamera(z),z=pe.getCamera()),C.isScene===!0&&C.onBeforeRender(P,C,z,ie),w=Q.get(C,M.length),w.init(z),w.state.textureUnits=ue.getTextureUnits(),M.push(w),ft.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),z.isArrayCamera?ut.setFromArrayCamera(z):xe.setFromProjectionMatrix(ft,ii,z.reversedDepth),Mt=this.localClippingEnabled,Ze=ee.init(this.clippingPlanes,Mt),T=ce.get(C,d.length),T.init(),d.push(T),this.info.render.frame++,pe.enabled===!0&&pe.isPresenting===!0){let He=P.xr.getDepthSensingMesh();He!==null&&Rh(He,z,-1/0,P.sortObjects)}Rh(C,z,0,P.sortObjects),T.finish(),H!==null&&H.updateLights(w.state.lightsArray),P.sortObjects===!0&&T.sort(Qe,ae),Et=pe.enabled===!1||pe.isPresenting===!1||pe.hasDepthSensing()===!1,Et&&De.addToRenderList(T,C),this.info.autoReset===!0&&this.info.reset(),Ze===!0&&ee.beginShadows();let J=w.state.shadowsArray;if(ge.render(J,C,z),Ze===!0&&ee.endShadows(),(q&&I.hasRenderPass())===!1){let He=T.opaque,Se=T.transmissive;if(w.setupLights(),z.isArrayCamera){let Be=z.cameras;if(Se.length>0)for(let Ye=0,je=Be.length;Ye<je;Ye++){let yt=Be[Ye];bd(He,Se,C,yt)}Et&&De.render(C);for(let Ye=0,je=Be.length;Ye<je;Ye++){let yt=Be[Ye];Ed(T,C,yt,yt.viewport)}}else Se.length>0&&bd(He,Se,C,z),Et&&De.render(C),Ed(T,C,z)}ie!==null&&G===0&&(ue.updateMultisampleRenderTarget(ie),ue.updateRenderTargetMipmap(ie)),q&&I.end(P),C.isScene===!0&&C.onAfterRender(P,C,z),be.resetDefaultState(),X=-1,Z=null,M.pop(),M.length>0?(w=M[M.length-1],ue.setTextureUnits(w.state.textureUnits),Ze===!0&&ee.setGlobalState(P.clippingPlanes,w.state.camera)):w=null,d.pop(),d.length>0?T=d[d.length-1]:T=null,H!==null&&H.renderEnd()};function Rh(C,z,ne,q){if(C.visible===!1)return;if(C.layers.test(z.layers)){if(C.isGroup)ne=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(z);else if(C.isLight)w.pushLight(C),C.castShadow&&w.pushShadow(C);else if(C.isSprite){let He=z.isArrayCamera?ut:xe;if(!C.frustumCulled||C.intersectsFrustum(He)){q&&at.setFromMatrixPosition(C.matrixWorld).applyMatrix4(ft);let Se=$.update(C),Be=C.material;Be.visible&&T.push(C,Se,Be,ne,at.z,null,z)}}else if(C.isMesh||C.isLine||C.isPoints){let He=z.isArrayCamera?ut:xe;if(!C.frustumCulled||C.intersectsFrustum(He)){let Se=$.update(C),Be=C.material;if(q&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),at.copy(C.boundingSphere.center)):(Se.boundingSphere===null&&Se.computeBoundingSphere(),at.copy(Se.boundingSphere.center)),at.applyMatrix4(C.matrixWorld).applyMatrix4(ft)),Array.isArray(Be)){let Ye=Se.groups;for(let je=0,yt=Ye.length;je<yt;je++){let Oe=Ye[je],xt=Be[Oe.materialIndex];xt&&xt.visible&&T.push(C,Se,xt,ne,at.z,Oe,z)}}else Be.visible&&T.push(C,Se,Be,ne,at.z,null,z)}}}let we=C.children;for(let He=0,Se=we.length;He<Se;He++)Rh(we[He],z,ne,q)}function Ed(C,z,ne,q){let{opaque:J,transmissive:we,transparent:He}=C;w.setupLightsView(ne),Ze===!0&&ee.setGlobalState(P.clippingPlanes,ne),q&&Y.viewport(he.copy(q)),J.length>0&&za(J,z,ne),we.length>0&&za(we,z,ne),He.length>0&&za(He,z,ne),Y.buffers.depth.setTest(!0),Y.buffers.depth.setMask(!0),Y.buffers.color.setMask(!0),Y.setPolygonOffset(!1)}function bd(C,z,ne,q){if((ne.isScene===!0?ne.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[q.id]===void 0){let Oe=K.has("EXT_color_buffer_half_float")||K.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[q.id]=new nn(1,1,{generateMipmaps:!0,type:Oe?jt:Rn,minFilter:Zn,samples:Math.max(4,V.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:mt.workingColorSpace})}let we=w.state.transmissionRenderTarget[q.id],He=q.viewport||he;we.setSize(He.z*P.transmissionResolutionScale,He.w*P.transmissionResolutionScale);let Se=P.getRenderTarget(),Be=P.getActiveCubeFace(),Ye=P.getActiveMipmapLevel();P.setRenderTarget(we),P.getClearColor(j),ve=P.getClearAlpha(),ve<1&&P.setClearColor(16777215,.5),P.clear(),Et&&De.render(ne);let je=P.toneMapping;P.toneMapping=zi;let yt=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),w.setupLightsView(q),Ze===!0&&ee.setGlobalState(P.clippingPlanes,q),za(C,ne,q),ue.updateMultisampleRenderTarget(we),ue.updateRenderTargetMipmap(we),K.has("WEBGL_multisampled_render_to_texture")===!1){let Oe=!1;for(let xt=0,Jt=z.length;xt<Jt;xt++){let Ht=z[xt],{object:Lt,geometry:wn,material:ze,group:Dn}=Ht;if(ze.side===Tt&&Lt.layers.test(q.layers)){let bt=ze.side;ze.side=yn,ze.needsUpdate=!0,Td(Lt,ne,q,wn,ze,Dn),ze.side=bt,ze.needsUpdate=!0,Oe=!0}}Oe===!0&&(ue.updateMultisampleRenderTarget(we),ue.updateRenderTargetMipmap(we))}P.setRenderTarget(Se,Be,Ye),P.setClearColor(j,ve),yt!==void 0&&(q.viewport=yt),P.toneMapping=je}function za(C,z,ne){let q=z.isScene===!0?z.overrideMaterial:null;for(let J=0,we=C.length;J<we;J++){let He=C[J],{object:Se,geometry:Be,group:Ye}=He,je=He.material;je.allowOverride===!0&&q!==null&&(je=q),Se.layers.test(ne.layers)&&Td(Se,z,ne,Be,je,Ye)}}function Td(C,z,ne,q,J,we){H!==null&&J.isNodeMaterial&&H.setObject(C,J),C.onBeforeRender(P,z,ne,q,J,we),C.modelViewMatrix.multiplyMatrices(ne.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),J.onBeforeRender(P,z,ne,q,C,we),J.transparent===!0&&J.side===Tt&&J.forceSinglePass===!1?(J.side=yn,J.needsUpdate=!0,P.renderBufferDirect(ne,z,q,J,C,we),J.side=Hi,J.needsUpdate=!0,P.renderBufferDirect(ne,z,q,J,C,we),J.side=Tt):P.renderBufferDirect(ne,z,q,J,C,we),C.onAfterRender(P,z,ne,q,J,we)}function Rd(C){let z=0;for(let ne of C)ne.texture!==null&&z++;return z}function vo(C,z,ne){z.isScene!==!0&&(z=et);let q=de.get(C),J=w.state.lights,we=w.state.shadowsArray,He=J.state.version,Se=te.getParameters(C,J.state,we,z,ne,w.state.lightProbeGridArray),Be=te.getProgramCacheKey(Se),Ye=q.programs;q.environment=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?z.environment:null,q.fog=z.fog;let je=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap;q.envMap=b.get(C.envMap||q.environment,je),q.envMapRotation=q.environment!==null&&C.envMap===null?z.environmentRotation:C.envMapRotation,Ye===void 0&&(C.addEventListener("dispose",pt),Ye=new Map,q.programs=Ye,q.programVariants=new Map);let yt=Ye.get(Be);if(yt!==void 0){if(q.currentProgram===yt&&q.lightsStateVersion===He)return Pd(C,Se),yt}else Se.uniforms=te.getUniforms(C),H!==null&&C.isNodeMaterial&&H.build(C,ne,Se),C.onBeforeCompile(Se,P),yt=te.acquireProgram(Se,Be),Ye.set(Be,yt),q.uniforms=Se.uniforms;let Oe=q.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Oe.clippingPlanes=ee.uniform),Pd(C,Se),q.needsLights=J0(C),q.lightsStateVersion=He,q.needsLights&&(Oe.ambientLightColor.value=J.state.ambient,Oe.sunLights.value=J.state.sun,Oe.sunLightShadows.value=J.state.sunShadow,Oe.directionalLights.value=J.state.directional,Oe.directionalLightShadows.value=J.state.directionalShadow,Oe.spotLights.value=J.state.spot,Oe.spotLightShadows.value=J.state.spotShadow,Oe.rectAreaLights.value=J.state.rectArea,Oe.ltc_1.value=J.state.rectAreaLTC1,Oe.ltc_2.value=J.state.rectAreaLTC2,Oe.pointLights.value=J.state.point,Oe.pointLightShadows.value=J.state.pointShadow,Oe.hemisphereLights.value=J.state.hemi,Oe.sunShadowMatrix.value=J.state.sunShadowMatrix,Oe.sunShadowCascade.value=J.state.sunShadowCascade,Oe.directionalShadowMatrix.value=J.state.directionalShadowMatrix,Oe.spotLightMatrix.value=J.state.spotLightMatrix,Oe.spotLightMap.value=J.state.spotLightMap,Oe.pointShadowMatrix.value=J.state.pointShadowMatrix),q.numLightProbeGrids=Rd(w.state.lightProbeGridArray),q.currentProgram=yt,q.uniformsList=null,yt}function Q0(C,z,ne,q,J){let we=de.get(C),He=we.currentProgram.id+","+q+","+J,Se=we.programVariants.get(He);return Se===void 0?(Se=vo(C,z,ne),we.programVariants.set(He,Se)):(we.currentProgram=Se,we.uniformsList=null,we.outputColorSpace=q,we.toneMapping=J),Se}function Cd(C){if(C.uniformsList===null){let z=C.currentProgram.getUniforms();C.uniformsList=to.seqWithValue(z.seq,C.uniforms)}return C.uniformsList}function Pd(C,z){let ne=de.get(C);ne.outputColorSpace=z.outputColorSpace,ne.batching=z.batching,ne.batchingColor=z.batchingColor,ne.instancing=z.instancing,ne.instancingColor=z.instancingColor,ne.instancingMorph=z.instancingMorph,ne.skinning=z.skinning,ne.morphTargets=z.morphTargets,ne.morphNormals=z.morphNormals,ne.morphColors=z.morphColors,ne.morphTargetsCount=z.morphTargetsCount,ne.numClippingPlanes=z.numClippingPlanes,ne.numIntersection=z.numClipIntersection,ne.vertexAlphas=z.vertexAlphas,ne.vertexTangents=z.vertexTangents,ne.toneMapping=z.toneMapping}function Y0(C,z,ne,q,J){z.isScene!==!0&&(z=et),ue.resetTextureUnits();let we=z.fog,He=q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial?z.environment:null,Se=ie===null?P.outputColorSpace:ie.isXRRenderTarget===!0?ie.texture.colorSpace:mt.workingColorSpace,Be=q.isMeshStandardMaterial||q.isMeshLambertMaterial&&!q.envMap||q.isMeshPhongMaterial&&!q.envMap,Ye=b.get(q.envMap||He,Be),je=q.vertexColors===!0&&!!ne.attributes.color&&ne.attributes.color.itemSize===4,yt=!!ne.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Oe=!!ne.morphAttributes.position,xt=!!ne.morphAttributes.normal,Jt=!!ne.morphAttributes.color,Ht=zi;q.toneMapped&&(ie===null||ie.isXRRenderTarget===!0)&&(Ht=P.toneMapping);let Lt=ne.morphAttributes.position||ne.morphAttributes.normal||ne.morphAttributes.color,wn=Lt!==void 0?Lt.length:0,ze=de.get(q),Dn=w.state.lights;if(Ze===!0&&(Mt===!0||C!==Z)){let kt=C===Z&&q.id===X;ee.setState(q,C,kt)}let bt=!1,Hs=!1;q.version===ze.__version?ze.needsLights&&ze.lightsStateVersion!==Dn.state.version||J.isBatchedMesh&&ze.batching===!1||!J.isBatchedMesh&&ze.batching===!0||J.isBatchedMesh&&ze.batchingColor===!0&&J._colorsTexture===null||J.isBatchedMesh&&ze.batchingColor===!1&&J._colorsTexture!==null||J.isInstancedMesh&&ze.instancing===!1||!J.isInstancedMesh&&ze.instancing===!0||J.isSkinnedMesh&&ze.skinning===!1||!J.isSkinnedMesh&&ze.skinning===!0||J.isInstancedMesh&&ze.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&ze.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&ze.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&ze.instancingMorph===!1&&J.morphTexture!==null||ze.envMap!==Ye||q.fog===!0&&ze.fog!==we||ze.numClippingPlanes!==void 0&&(ze.numClippingPlanes!==ee.numPlanes||ze.numIntersection!==ee.numIntersection)||ze.vertexAlphas!==je||ze.vertexTangents!==yt||ze.morphTargets!==Oe||ze.morphNormals!==xt||ze.morphColors!==Jt||ze.morphTargetsCount!==wn||ze.numLightProbeGrids!==Rd(w.state.lightProbeGridArray)?bt=!0:(ze.outputColorSpace!==Se||ze.toneMapping!==Ht)&&(Hs=!0):(bt=!0,ze.__version=q.version);let Sn=ze.currentProgram;(bt===!0||Hs===!0)&&(Sn=Hs===!0?Q0(q,z,J,Se,Ht):vo(q,z,J),H&&q.isNodeMaterial&&H.onUpdateProgram(q,Sn,ze));let Oa=!1,_s=!1,zs=!1,_t=Sn.getUniforms(),pn=ze.uniforms;if(Y.useProgram(Sn.program)&&(Oa=!0,_s=!0,zs=!0),q.id!==X&&(X=q.id,_s=!0),Oa||Z!==C){Y.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),_t.setValue(E,"projectionMatrix",C.projectionMatrix),_t.setValue(E,"viewMatrix",C.matrixWorldInverse);let an=_t.map.cameraPosition;an!==void 0&&an.setValue(E,We.setFromMatrixPosition(C.matrixWorld)),V.logarithmicDepthBuffer&&_t.setValue(E,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&_t.setValue(E,"isOrthographic",C.isOrthographicCamera===!0),Z!==C&&(Z=C,_s=!0,zs=!0)}if(ze.needsLights&&(Dn.state.sunShadowMap.length>0&&_t.setValue(E,"sunShadowMap",Dn.state.sunShadowMap,ue),Dn.state.directionalShadowMap.length>0&&_t.setValue(E,"directionalShadowMap",Dn.state.directionalShadowMap,ue),Dn.state.spotShadowMap.length>0&&_t.setValue(E,"spotShadowMap",Dn.state.spotShadowMap,ue),Dn.state.pointShadowMap.length>0&&_t.setValue(E,"pointShadowMap",Dn.state.pointShadowMap,ue)),J.isSkinnedMesh){_t.setOptional(E,J,"bindMatrix"),_t.setOptional(E,J,"bindMatrixInverse");let kt=J.skeleton;kt&&(kt.boneTexture===null&&kt.computeBoneTexture(),_t.setValue(E,"boneTexture",kt.boneTexture,ue))}J.isBatchedMesh&&(_t.setOptional(E,J,"batchingTexture"),_t.setValue(E,"batchingTexture",J._matricesTexture,ue),_t.setOptional(E,J,"batchingIdTexture"),_t.setValue(E,"batchingIdTexture",J._indirectTexture,ue),_t.setOptional(E,J,"batchingColorTexture"),J._colorsTexture!==null&&_t.setValue(E,"batchingColorTexture",J._colorsTexture,ue));let mi=ne.morphAttributes;if((mi.position!==void 0||mi.normal!==void 0||mi.color!==void 0)&&B.update(J,ne,Sn),(_s||ze.receiveShadow!==J.receiveShadow)&&(ze.receiveShadow=J.receiveShadow,_t.setValue(E,"receiveShadow",J.receiveShadow)),(q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial)&&q.envMap===null&&z.environment!==null&&(pn.envMapIntensity.value=z.environmentIntensity),pn.dfgLUT!==void 0&&(pn.dfgLUT.value=Wy()),_s){if(_t.setValue(E,"toneMappingExposure",P.toneMappingExposure),ze.needsLights&&q0(pn,zs),we&&q.fog===!0&&oe.refreshFogUniforms(pn,we),oe.refreshMaterialUniforms(pn,q,Me,Fe,w.state.transmissionRenderTarget[C.id]),ze.needsLights&&ze.numLightProbeGrids>0){let kt=_,an=0;for(let Ci of w.state.lightProbeGridArray)Ci.texture!==null&&(kt.textures[an]=Ci.texture,kt.min[an]=Ci.boundingBox.min,kt.max[an]=Ci.boundingBox.max,kt.resolution[an]=Ci.resolution,kt.intensity[an]=Ci.intensity,an++);for(let Ci in kt)kt[Ci].length=an;pn.probesSH.value=kt.textures,pn.probesMin.value=kt.min,pn.probesMax.value=kt.max,pn.probesResolution.value=kt.resolution,pn.probesIntensity.value=kt.intensity}to.upload(E,Cd(ze),pn,ue)}if(q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(to.upload(E,Cd(ze),pn,ue),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&_t.setValue(E,"center",J.center),_t.setValue(E,"modelViewMatrix",J.modelViewMatrix),_t.setValue(E,"normalMatrix",J.normalMatrix),_t.setValue(E,"modelMatrix",J.matrixWorld),q.uniformsGroups!==void 0){let kt=q.uniformsGroups;for(let an=0,Ci=kt.length;an<Ci;an++){let Dd=kt[an];Re.update(Dd,Sn),Re.bind(Dd,Sn)}}return Sn}function q0(C,z){C.ambientLightColor.needsUpdate=z,C.sunLights.needsUpdate=z,C.sunLightShadows.needsUpdate=z,C.directionalLights.needsUpdate=z,C.directionalLightShadows.needsUpdate=z,C.pointLights.needsUpdate=z,C.pointLightShadows.needsUpdate=z,C.spotLights.needsUpdate=z,C.spotLightShadows.needsUpdate=z,C.rectAreaLights.needsUpdate=z,C.hemisphereLights.needsUpdate=z}function J0(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return W},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return ie},this.setRenderTargetTextures=function(C,z,ne){let q=de.get(C);q.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),de.get(C.texture).__webglTexture=z,de.get(C.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:ne,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,z){let ne=de.get(C);ne.__webglFramebuffer=z,ne.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(C,z=0,ne=0){ie=C,W=z,G=ne;let q=null,J=!1,we=!1;if(C){let Se=de.get(C);if(Se.__useDefaultFramebuffer!==void 0){Y.bindFramebuffer(E.FRAMEBUFFER,Se.__webglFramebuffer),he.copy(C.viewport),me.copy(C.scissor),Pe=C.scissorTest,Y.viewport(he),Y.scissor(me),Y.setScissorTest(Pe),X=-1;return}else if(Se.__webglFramebuffer===void 0)ue.setupRenderTarget(C);else if(Se.__hasExternalTextures)ue.rebindTextures(C,de.get(C.texture).__webglTexture,de.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let je=C.depthTexture;if(Se.__boundDepthTexture!==je){if(je!==null&&de.has(je)&&(C.width!==je.image.width||C.height!==je.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ue.setupDepthRenderbuffer(C)}}let Be=C.texture;(Be.isData3DTexture||Be.isDataArrayTexture||Be.isCompressedArrayTexture)&&(we=!0);let Ye=de.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Ye[z])?q=Ye[z][ne]:q=Ye[z],J=!0):C.samples>0&&ue.useMultisampledRTT(C)===!1?q=de.get(C).__webglMultisampledFramebuffer:Array.isArray(Ye)?q=Ye[ne]:q=Ye,he.copy(C.viewport),me.copy(C.scissor),Pe=C.scissorTest}else he.copy(re).multiplyScalar(Me).round(),me.copy(Ee).multiplyScalar(Me).round(),Pe=Ue;if(ne!==0&&(q=D),Y.bindFramebuffer(E.FRAMEBUFFER,q)&&Y.drawBuffers(C,q),Y.viewport(he),Y.scissor(me),Y.setScissorTest(Pe),J){let Se=de.get(C.texture);E.framebufferTexture2D(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_CUBE_MAP_POSITIVE_X+z,Se.__webglTexture,ne)}else if(we){let Se=z;for(let Be=0;Be<C.textures.length;Be++){let Ye=de.get(C.textures[Be]);E.framebufferTextureLayer(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0+Be,Ye.__webglTexture,ne,Se)}}else if(C!==null&&ne!==0){let Se=de.get(C.texture);E.framebufferTexture2D(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_2D,Se.__webglTexture,ne)}X=-1};function Id(C){let z=de.get(C);return(z.__readFormat!==C.format||z.__readType!==C.type)&&(z.__readFormat=C.format,z.__readType=C.type,z.__formatReadable=V.textureFormatReadable(C.format),z.__typeReadable=V.textureTypeReadable(C.type)),z}this.readRenderTargetPixels=function(C,z,ne,q,J,we,He,Se=0){if(!(C&&C.isWebGLRenderTarget)){Je("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Be=de.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&He!==void 0&&(Be=Be[He]),Array.isArray(Be)&&(Be=Be[0]),Be){let Ye=Y.getBoundFramebuffer(E.READ_FRAMEBUFFER);Y.bindFramebuffer(E.READ_FRAMEBUFFER,Be);try{let je=C.textures[Se],yt=je.format,Oe=je.type;C.textures.length>1&&E.readBuffer(E.COLOR_ATTACHMENT0+Se);let xt=Id(je);if(xt.__formatReadable===!1){Je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(xt.__typeReadable===!1){Je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=C.width-q&&ne>=0&&ne<=C.height-J&&E.readPixels(z,ne,q,J,ye.convert(yt),ye.convert(Oe),we)}finally{Y.bindFramebuffer(E.READ_FRAMEBUFFER,Ye)}}},this.readRenderTargetPixelsAsync=async function(C,z,ne,q,J,we,He,Se=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Be=de.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&He!==void 0&&(Be=Be[He]),Array.isArray(Be)&&(Be=Be[0]),Be)if(z>=0&&z<=C.width-q&&ne>=0&&ne<=C.height-J){let Ye=Y.getBoundFramebuffer(E.READ_FRAMEBUFFER);Y.bindFramebuffer(E.READ_FRAMEBUFFER,Be);let je=C.textures[Se],yt=je.format,Oe=je.type;C.textures.length>1&&E.readBuffer(E.COLOR_ATTACHMENT0+Se);let xt=Id(je);if(xt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(xt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Jt=E.createBuffer();E.bindBuffer(E.PIXEL_PACK_BUFFER,Jt),E.bufferData(E.PIXEL_PACK_BUFFER,we.byteLength,E.STREAM_READ),E.readPixels(z,ne,q,J,ye.convert(yt),ye.convert(Oe),0),E.bindBuffer(E.PIXEL_PACK_BUFFER,null),Y.bindFramebuffer(E.READ_FRAMEBUFFER,Ye);let Ht=E.fenceSync(E.SYNC_GPU_COMMANDS_COMPLETE,0);return E.flush(),await tm(E,Ht,4),E.bindBuffer(E.PIXEL_PACK_BUFFER,Jt),E.getBufferSubData(E.PIXEL_PACK_BUFFER,0,we),E.bindBuffer(E.PIXEL_PACK_BUFFER,null),E.deleteBuffer(Jt),E.deleteSync(Ht),we}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,z=null,ne=0){let q=Math.pow(2,-ne),J=Math.floor(C.image.width*q),we=Math.floor(C.image.height*q),He=z!==null?z.x:0,Se=z!==null?z.y:0;ue.setTexture2D(C,0),Y.activeTexture(E.TEXTURE0),E.copyTexSubImage2D(E.TEXTURE_2D,ne,0,0,He,Se,J,we),Y.unbindTexture()},this.copyTextureToTexture=function(C,z,ne=null,q=null,J=0,we=0){let He,Se,Be,Ye,je,yt,Oe,xt,Jt,Ht=C.isCompressedTexture?C.mipmaps[we]:C.image;if(ne!==null)He=ne.max.x-ne.min.x,Se=ne.max.y-ne.min.y,Be=ne.isBox3?ne.max.z-ne.min.z:1,Ye=ne.min.x,je=ne.min.y,yt=ne.isBox3?ne.min.z:0;else{let _t=Math.pow(2,-J);He=Math.floor(C.width*_t),Se=Math.floor(C.height*_t),C.isDataArrayTexture?Be=Ht.depth:C.isData3DTexture?Be=Math.floor(Ht.depth*_t):Be=1,Ye=0,je=0,yt=0}q!==null?(Oe=q.x,xt=q.y,Jt=q.z):(Oe=0,xt=0,Jt=0);let Lt=ye.convert(z.format),wn=ye.convert(z.type),ze;z.isData3DTexture?(ue.setTexture3D(z,0),ze=E.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(ue.setTexture2DArray(z,0),ze=E.TEXTURE_2D_ARRAY):(ue.setTexture2D(z,0),ze=E.TEXTURE_2D),Y.activeTexture(E.TEXTURE0),Y.pixelStorei(E.UNPACK_FLIP_Y_WEBGL,z.flipY),Y.pixelStorei(E.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),Y.pixelStorei(E.UNPACK_ALIGNMENT,z.unpackAlignment);let Dn=Y.getParameter(E.UNPACK_ROW_LENGTH),bt=Y.getParameter(E.UNPACK_IMAGE_HEIGHT),Hs=Y.getParameter(E.UNPACK_SKIP_PIXELS),Sn=Y.getParameter(E.UNPACK_SKIP_ROWS),Oa=Y.getParameter(E.UNPACK_SKIP_IMAGES);Y.pixelStorei(E.UNPACK_ROW_LENGTH,Ht.width),Y.pixelStorei(E.UNPACK_IMAGE_HEIGHT,Ht.height),Y.pixelStorei(E.UNPACK_SKIP_PIXELS,Ye),Y.pixelStorei(E.UNPACK_SKIP_ROWS,je),Y.pixelStorei(E.UNPACK_SKIP_IMAGES,yt);let _s=C.isDataArrayTexture||C.isData3DTexture,zs=z.isDataArrayTexture||z.isData3DTexture;if(C.isDepthTexture){let _t=de.get(C),pn=de.get(z),mi=de.get(_t.__renderTarget),kt=de.get(pn.__renderTarget);Y.bindFramebuffer(E.READ_FRAMEBUFFER,mi.__webglFramebuffer),Y.bindFramebuffer(E.DRAW_FRAMEBUFFER,kt.__webglFramebuffer);for(let an=0;an<Be;an++)_s&&(E.framebufferTextureLayer(E.READ_FRAMEBUFFER,E.COLOR_ATTACHMENT0,de.get(C).__webglTexture,J,yt+an),E.framebufferTextureLayer(E.DRAW_FRAMEBUFFER,E.COLOR_ATTACHMENT0,de.get(z).__webglTexture,we,Jt+an)),E.blitFramebuffer(Ye,je,Ye+He,je+Se,Oe,xt,Oe+He,xt+Se,E.DEPTH_BUFFER_BIT,E.NEAREST);Y.bindFramebuffer(E.READ_FRAMEBUFFER,null),Y.bindFramebuffer(E.DRAW_FRAMEBUFFER,null)}else if(J!==0||C.isRenderTargetTexture||de.has(C)){let _t=de.get(C),pn=de.get(z);Y.bindFramebuffer(E.READ_FRAMEBUFFER,U),Y.bindFramebuffer(E.DRAW_FRAMEBUFFER,k);for(let mi=0;mi<Be;mi++)_s?E.framebufferTextureLayer(E.READ_FRAMEBUFFER,E.COLOR_ATTACHMENT0,_t.__webglTexture,J,yt+mi):E.framebufferTexture2D(E.READ_FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_2D,_t.__webglTexture,J),zs?E.framebufferTextureLayer(E.DRAW_FRAMEBUFFER,E.COLOR_ATTACHMENT0,pn.__webglTexture,we,Jt+mi):E.framebufferTexture2D(E.DRAW_FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_2D,pn.__webglTexture,we),J!==0?E.blitFramebuffer(Ye,je,Ye+He,je+Se,Oe,xt,Oe+He,xt+Se,E.COLOR_BUFFER_BIT,E.NEAREST):zs?E.copyTexSubImage3D(ze,we,Oe,xt,Jt+mi,Ye,je,He,Se):E.copyTexSubImage2D(ze,we,Oe,xt,Ye,je,He,Se);Y.bindFramebuffer(E.READ_FRAMEBUFFER,null),Y.bindFramebuffer(E.DRAW_FRAMEBUFFER,null)}else zs?C.isDataTexture||C.isData3DTexture?E.texSubImage3D(ze,we,Oe,xt,Jt,He,Se,Be,Lt,wn,Ht.data):z.isCompressedArrayTexture?E.compressedTexSubImage3D(ze,we,Oe,xt,Jt,Ht.width,Ht.height,Be,Lt,Ht.data):E.texSubImage3D(ze,we,Oe,xt,Jt,He,Se,Be,Lt,wn,Ht):C.isDataTexture?E.texSubImage2D(E.TEXTURE_2D,we,Oe,xt,He,Se,Lt,wn,Ht.data):C.isCompressedTexture?E.compressedTexSubImage2D(E.TEXTURE_2D,we,Oe,xt,Ht.width,Ht.height,Lt,Ht.data):E.texSubImage2D(E.TEXTURE_2D,we,Oe,xt,He,Se,Lt,wn,Ht);Y.pixelStorei(E.UNPACK_ROW_LENGTH,Dn),Y.pixelStorei(E.UNPACK_IMAGE_HEIGHT,bt),Y.pixelStorei(E.UNPACK_SKIP_PIXELS,Hs),Y.pixelStorei(E.UNPACK_SKIP_ROWS,Sn),Y.pixelStorei(E.UNPACK_SKIP_IMAGES,Oa),we===0&&z.generateMipmaps===!0&&z.mipmapsAutoUpdate===!0&&E.generateMipmap(ze),Y.unbindTexture()},this.initRenderTarget=function(C){de.get(C).__webglFramebuffer===void 0&&ue.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?ue.setTextureCube(C,0):C.isData3DTexture?ue.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?ue.setTexture2DArray(C,0):ue.setTexture2D(C,0),Y.unbindTexture()},this.resetState=function(){W=0,G=0,ie=null,Y.reset(),be.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ii}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=mt._getDrawingBufferColorSpace(e),t.unpackColorSpace=mt._getUnpackColorSpace()}};var Xy=new Float64Array(1),VS=new Int32Array(Xy.buffer);function Zu(i,e){if(e===Tu)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===$r||e===fa){let t=i.getIndex();if(t===null){let r=[],o=i.getAttribute("position");if(o!==void 0){for(let l=0;l<o.count;l++)r.push(l);i.setIndex(r),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===$r)for(let r=1;r<=n;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(s),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function zm(i){let e=new Map,t=new Map,n=i.clone();return Om(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,o=e.get(s),l=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=l.map(function(a){return t.get(a)}),r.bind(r.skeleton,r.bindMatrix)}),n}function Om(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)Om(i.children[n],e.children[n],t)}var Hc=class extends Mi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new rf(t)}),this.register(function(t){return new of(t)}),this.register(function(t){return new af(t)}),this.register(function(t){return new gf(t)}),this.register(function(t){return new vf(t)}),this.register(function(t){return new xf(t)}),this.register(function(t){return new cf(t)}),this.register(function(t){return new hf(t)}),this.register(function(t){return new uf(t)}),this.register(function(t){return new ff(t)}),this.register(function(t){return new sf(t)}),this.register(function(t){return new df(t)}),this.register(function(t){return new lf(t)}),this.register(function(t){return new mf(t)}),this.register(function(t){return new pf(t)}),this.register(function(t){return new tf(t)}),this.register(function(t){return new zc(t,vt.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new zc(t,vt.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new Af(t)})}load(e,t,n,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=us.extractUrlBase(e);o=us.resolveURL(c,this.path)}else o=us.extractUrlBase(e);this.manager.itemStart(e);let l=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},a=new er(this.manager);a.setPriority(this.priority),a.setCache(this.cache),a.setPath(this.path),a.setResponseType("arraybuffer"),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials),a.load(e,function(c){try{r.parse(c,o,function(u){t(u),r.manager.itemEnd(e)},l)}catch(u){l(u)}},n,l)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,o={},l={},a=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(a.decode(new Uint8Array(e,0,4))===Xm){try{o[vt.KHR_BINARY_GLTF]=new yf(e)}catch(h){s&&s(h);return}r=JSON.parse(o[vt.KHR_BINARY_GLTF].content)}else r=JSON.parse(a.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new Tf(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let h=this.pluginCallbacks[u](c);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),l[h.name]=h,o[h.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let h=r.extensionsUsed[u],f=r.extensionsRequired||[];switch(h){case vt.KHR_MATERIALS_UNLIT:o[h]=new nf;break;case vt.KHR_DRACO_MESH_COMPRESSION:o[h]=new Mf(r,this.dracoLoader);break;case vt.KHR_TEXTURE_TRANSFORM:o[h]=new _f;break;case vt.KHR_MESH_QUANTIZATION:o[h]=new wf;break;default:f.indexOf(h)>=0&&l[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}c.setExtensions(o),c.setPlugins(l),c.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function Qy(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function Yt(i,e,t){let n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var vt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},tf=class{constructor(e){this.parser=e,this.name=vt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,a=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,u=new Ne(16777215);a.color!==void 0&&u.setRGB(a.color[0],a.color[1],a.color[2],xn);let h=a.range!==void 0?a.range:0;switch(a.type){case"directional":c=new hs(u),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Zo(u),c.distance=h;break;case"spot":c=new Ko(u),c.distance=h,a.spot=a.spot||{},a.spot.innerConeAngle=a.spot.innerConeAngle!==void 0?a.spot.innerConeAngle:0,a.spot.outerConeAngle=a.spot.outerConeAngle!==void 0?a.spot.outerConeAngle:Math.PI/4,c.angle=a.spot.outerConeAngle,c.penumbra=1-a.spot.innerConeAngle/a.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+a.type)}return c.position.set(0,0,0),Wi(c,a),a.intensity!==void 0&&(c.intensity=a.intensity),c.name=t.createUniqueName(a.name||"light_"+e),s=Promise.resolve(c),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],l=(r.extensions&&r.extensions[this.name]||{}).light;return l===void 0?null:this._loadLight(l).then(function(a){return n._getNodeRef(t.cache,l,a)})}},nf=class{constructor(){this.name=vt.KHR_MATERIALS_UNLIT}getMaterialType(){return oi}extendParams(e,t,n){let s=[];e.color=new Ne(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],xn),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,Zt))}return Promise.all(s)}},sf=class{constructor(e){this.parser=e,this.name=vt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=Yt(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},rf=class{constructor(e){this.parser=e,this.name=vt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Yt(this.parser,e,this.name)!==null?Hn:null}extendMaterialParams(e,t){let n=Yt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Le(r,r)}return Promise.all(s)}},of=class{constructor(e){this.parser=e,this.name=vt.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return Yt(this.parser,e,this.name)!==null?Hn:null}extendMaterialParams(e,t){let n=Yt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(s)}},af=class{constructor(e){this.parser=e,this.name=vt.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Yt(this.parser,e,this.name)!==null?Hn:null}extendMaterialParams(e,t){let n=Yt(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},lf=class{constructor(e){this.parser=e,this.name=vt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Yt(this.parser,e,this.name)!==null?Hn:null}extendMaterialParams(e,t){let n=Yt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}},cf=class{constructor(e){this.parser=e,this.name=vt.KHR_MATERIALS_SHEEN}getMaterialType(e){return Yt(this.parser,e,this.name)!==null?Hn:null}extendMaterialParams(e,t){let n=Yt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(t.sheenColor=new Ne(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],xn)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,Zt)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}},hf=class{constructor(e){this.parser=e,this.name=vt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Yt(this.parser,e,this.name)!==null?Hn:null}extendMaterialParams(e,t){let n=Yt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(s)}},uf=class{constructor(e){this.parser=e,this.name=vt.KHR_MATERIALS_VOLUME}getMaterialType(e){return Yt(this.parser,e,this.name)!==null?Hn:null}extendMaterialParams(e,t){let n=Yt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new Ne().setRGB(r[0],r[1],r[2],xn),Promise.all(s)}},ff=class{constructor(e){this.parser=e,this.name=vt.KHR_MATERIALS_IOR}getMaterialType(e){return Yt(this.parser,e,this.name)!==null?Hn:null}extendMaterialParams(e,t){let n=Yt(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},df=class{constructor(e){this.parser=e,this.name=vt.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Yt(this.parser,e,this.name)!==null?Hn:null}extendMaterialParams(e,t){let n=Yt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new Ne().setRGB(r[0],r[1],r[2],xn),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,Zt)),Promise.all(s)}},pf=class{constructor(e){this.parser=e,this.name=vt.EXT_MATERIALS_BUMP}getMaterialType(e){return Yt(this.parser,e,this.name)!==null?Hn:null}extendMaterialParams(e,t){let n=Yt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(s)}},mf=class{constructor(e){this.parser=e,this.name=vt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Yt(this.parser,e,this.name)!==null?Hn:null}extendMaterialParams(e,t){let n=Yt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}},gf=class{constructor(e){this.parser=e,this.name=vt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},vf=class{constructor(e){this.parser=e,this.name=vt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],l=s.images[o.source],a=n.textureLoader;if(l.uri){let c=n.options.manager.getHandler(l.uri);c!==null&&(a=c)}return n.loadTextureImage(e,o.source,a)}},xf=class{constructor(e){this.parser=e,this.name=vt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],l=s.images[o.source],a=n.textureLoader;if(l.uri){let c=n.options.manager.getHandler(l.uri);c!==null&&(a=c)}return n.loadTextureImage(e,o.source,a)}},zc=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(l){let a=s.byteOffset||0,c=s.byteLength||0,u=s.count,h=s.byteStride,f=new Uint8Array(l,a,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,h,f,s.mode,s.filter).then(function(p){return p.buffer}):o.ready.then(function(){let p=new ArrayBuffer(u*h);return o.decodeGltfBuffer(new Uint8Array(p),u,h,f,s.mode,s.filter),p})})}else return null}},Af=class{constructor(e){this.name=vt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let c of s.primitives)if(c.mode!==li.TRIANGLES&&c.mode!==li.TRIANGLE_STRIP&&c.mode!==li.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=n.extensions[this.name].attributes,l=[],a={};for(let c in o)l.push(this.parser.getDependency("accessor",o[c]).then(u=>(a[c]=u,a[c])));return l.length<1?null:(l.push(this.parser.createNodeMesh(e)),Promise.all(l).then(c=>{let u=c.pop(),h=u.isGroup?u.children:[u],f=c[0].count,p=[];for(let v of h){let x=new ke,m=new N,g=new lt,y=new N(1,1,1),R=new Un(v.geometry,v.material,f);for(let T=0;T<f;T++)a.TRANSLATION&&m.fromBufferAttribute(a.TRANSLATION,T),a.ROTATION&&g.fromBufferAttribute(a.ROTATION,T),a.SCALE&&y.fromBufferAttribute(a.SCALE,T),R.setMatrixAt(T,x.compose(m,g,y));let _=null;for(let T in a)if(T==="_COLOR_0"){let w=a[T];R.instanceColor=new An(w.array,w.itemSize,w.normalized)}else if(T!=="TRANSLATION"&&T!=="ROTATION"&&T!=="SCALE"){if(_===null){let d=R.geometry;_=new rt,_.name=d.name;for(let M in d.attributes)_.setAttribute(M,d.attributes[M]);for(let M in d.morphAttributes)_.morphAttributes[M]=d.morphAttributes[M];d.index!==null&&_.setIndex(d.index),_.morphTargetsRelative=d.morphTargetsRelative;for(let M of d.groups)_.addGroup(M.start,M.count,M.materialIndex);d.boundingBox!==null&&(_.boundingBox=d.boundingBox.clone()),d.boundingSphere!==null&&(_.boundingSphere=d.boundingSphere.clone()),_.drawRange.start=d.drawRange.start,_.drawRange.count=d.drawRange.count,_.userData=Object.assign({},d.userData),R.geometry=_}let w=a[T];_.setAttribute(T,new An(w.array,w.itemSize,w.normalized))}Vt.prototype.copy.call(R,v),this.parser.assignFinalMaterial(R),p.push(R)}return u.isGroup?(u.clear(),u.add(...p),u):p[0]}))}},Xm="glTF",xa=12,km={JSON:1313821514,BIN:5130562},yf=class{constructor(e){this.name=vt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,xa),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Xm)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-xa,r=new DataView(e,xa),o=0;for(;o<s;){let l=r.getUint32(o,!0);o+=4;let a=r.getUint32(o,!0);if(o+=4,a===km.JSON){let c=new Uint8Array(e,xa+o,l);this.content=n.decode(c)}else if(a===km.BIN){let c=xa+o;this.body=e.slice(c,c+l)}o+=l}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Mf=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=vt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,l={},a={},c={};for(let u in o){let h=Ef[u]||u.toLowerCase();l[h]=o[u]}for(let u in e.attributes){let h=Ef[u]||u.toLowerCase();if(o[u]!==void 0){let f=n.accessors[e.attributes[u]],p=so[f.componentType];c[h]=p.name,a[h]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(h,f){s.decodeDracoFile(u,function(p){for(let v in p.attributes){let x=p.attributes[v],m=a[v];m!==void 0&&(x.normalized=m)}h(p)},l,c,xn,f)})})}},_f=class{constructor(){this.name=vt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},wf=class{constructor(){this.name=vt.KHR_MESH_QUANTIZATION}},Oc=class extends Ni{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=l*2,c=l*3,u=s-t,h=(n-t)/u,f=h*h,p=f*h,v=e*c,x=v-c,m=-2*p+3*f,g=p-f,y=1-m,R=g-f+h;for(let _=0;_!==l;_++){let T=o[x+_+l],w=o[x+_+a]*u,d=o[v+_+l],M=o[v+_]*u;r[_]=y*T+R*w+m*d+g*M}return r}},Yy=new lt,Sf=class extends Oc{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return Yy.fromArray(r).normalize().toArray(r),r}},li={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},so={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Vm={9728:Bt,9729:Ct,9984:Zr,9985:Ql,9986:ia,9987:Zn},Gm={33071:Tn,33648:Dr,10497:qn},ju={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Ef={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Ds={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},qy={CUBICSPLINE:void 0,LINEAR:Qs,STEP:Xs},$u={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Jy(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Wt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Hi})),i.DefaultMaterial}function cr(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Wi(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Ky(i,e,t){let n=!1,s=!1,r=!1;for(let c=0,u=e.length;c<u;c++){let h=e[c];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(s=!0),h.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let o=[],l=[],a=[];for(let c=0,u=e.length;c<u;c++){let h=e[c];if(n){let f=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):i.attributes.position;o.push(f)}if(s){let f=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):i.attributes.normal;l.push(f)}if(r){let f=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):i.attributes.color;a.push(f)}}return Promise.all([Promise.all(o),Promise.all(l),Promise.all(a)]).then(function(c){let u=c[0],h=c[1],f=c[2];return n&&(i.morphAttributes.position=u),s&&(i.morphAttributes.normal=h),r&&(i.morphAttributes.color=f),i.morphTargetsRelative=!0,i})}function Zy(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function jy(i){let e,t=i.extensions&&i.extensions[vt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+ef(t.attributes):e=i.indices+":"+ef(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+ef(i.targets[n]);return e}function ef(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function bf(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function $y(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var eM=new ke,Tf=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Qy,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let n=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let l=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(l)===!0;let a=l.match(/Version\/(\d+)/);s=n&&a?parseInt(a[1],10):-1,r=l.indexOf("Firefox")>-1,o=r?l.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&o<98?(this.textureLoader=new tr(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new jo(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new er(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let l={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return cr(r,l,s),Wi(l,s),Promise.all(n._invokeAll(function(a){return a.afterRoot&&a.afterRoot(l)})).then(function(){for(let a of l.scenes)a.updateMatrixWorld();e(l)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let o=t[s].joints;for(let l=0,a=o.length;l<a;l++)e[o[l]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(o,l)=>{let a=this.associations.get(o);a!=null&&this.associations.set(l,a);for(let[c,u]of o.children.entries())r(u,l.children[c])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[vt.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){n.load(us.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let o=ju[s.type],l=so[s.componentType],a=s.normalized===!0,c=new l(s.count*o);return Promise.resolve(new At(c,o,a))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let l=o[0],a=ju[s.type],c=so[s.componentType],u=c.BYTES_PER_ELEMENT,h=u*a,f=s.byteOffset||0,p=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,v=s.normalized===!0,x,m;if(p&&p!==h){let g=Math.floor(f/p),y="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+g+":"+s.count,R=t.cache.get(y);R||(x=new c(l,g*p,s.count*p/u),R=new Or(x,p/u),t.cache.add(y,R)),m=new kr(R,a,f%p/u,v)}else l===null?x=new c(s.count*a):x=new c(l,f,s.count*a),m=new At(x,a,v);if(s.sparse!==void 0){let g=ju.SCALAR,y=so[s.sparse.indices.componentType],R=s.sparse.indices.byteOffset||0,_=s.sparse.values.byteOffset||0,T=new y(o[1],R,s.sparse.count*g),w=new c(o[2],_,s.sparse.count*a);l!==null&&(m=new At(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let d=0,M=T.length;d<M;d++){let I=T[d];if(m.setX(I,w[d*a]),a>=2&&m.setY(I,w[d*a+1]),a>=3&&m.setZ(I,w[d*a+2]),a>=4&&m.setW(I,w[d*a+3]),a>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=v}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],l=this.textureLoader;if(o.uri){let a=n.manager.getHandler(o.uri);a!==null&&(l=a)}return this.loadTextureImage(e,r,l)}loadTextureImage(e,t,n){let s=this,r=this.json,o=r.textures[e],l=r.images[t],a=(l.uri||l.bufferView)+":"+o.sampler;if(this.textureCache[a])return this.textureCache[a];let c=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=o.name||l.name||"",u.name===""&&typeof l.uri=="string"&&l.uri.startsWith("data:image/")===!1&&(u.name=l.uri);let f=(r.samplers||{})[o.sampler]||{};return u.magFilter=Vm[f.magFilter]||Ct,u.minFilter=Vm[f.minFilter]||Zn,u.wrapS=Gm[f.wrapS]||qn,u.wrapT=Gm[f.wrapT]||qn,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==Bt&&u.minFilter!==Ct,s.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[a]=c,c}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(f=>f.clone());let o=s.images[e],l=self.URL||self.webkitURL,a=o.uri||"",c=!1,u;if(t.isKTX2Loader===!0&&o.bufferView!==void 0)u=n.getDependency("bufferView",o.bufferView).then(function(f){return new Promise(function(p,v){t.parse(f,p,v)})});else{if(o.bufferView!==void 0)a=n.getDependency("bufferView",o.bufferView).then(function(f){c=!0;let p=new Blob([f],{type:o.mimeType});return a=l.createObjectURL(p),a});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");u=Promise.resolve(a).then(function(f){return new Promise(function(p,v){let x=p;t.isImageBitmapLoader===!0&&(x=function(m){let g=new ln(m);g.needsUpdate=!0,p(g)}),t.load(us.resolveURL(f,r.path),x,void 0,v)})})}let h=u.then(function(f){return c===!0&&l.revokeObjectURL(a),Wi(f,o),f.userData.mimeType=o.mimeType||$y(o.uri),f}).catch(function(f){throw console.error("THREE.GLTFLoader: Couldn't load texture",a),f});return this.sourceCache[e]=h,h}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[vt.KHR_TEXTURE_TRANSFORM]){let l=n.extensions!==void 0?n.extensions[vt.KHR_TEXTURE_TRANSFORM]:void 0;if(l){let a=r.associations.get(o);o=r.extensions[vt.KHR_TEXTURE_TRANSFORM].extendTexture(o,l),r.associations.set(o,a)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let l="PointsMaterial:"+n.uuid,a=this.cache.get(l);a||(a=new Wr,Fn.prototype.copy.call(a,n),a.color.copy(n.color),a.map=n.map,a.sizeAttenuation=!1,this.cache.add(l,a)),n=a}else if(e.isLine){let l="LineBasicMaterial:"+n.uuid,a=this.cache.get(l);a||(a=new Gr,Fn.prototype.copy.call(a,n),a.color.copy(n.color),a.map=n.map,this.cache.add(l,a)),n=a}if(s||r||o){let l="ClonedMaterial:"+n.uuid+":";s&&(l+="derivative-tangents:"),r&&(l+="vertex-colors:"),o&&(l+="flat-shading:");let a=this.cache.get(l);a||(a=n.clone(),r&&(a.vertexColors=!0),o&&(a.flatShading=!0),s&&(a.normalScale&&(a.normalScale.y*=-1),a.clearcoatNormalScale&&(a.clearcoatNormalScale.y*=-1)),this.cache.add(l,a),this.associations.set(a,this.associations.get(n))),n=a}e.material=n}getMaterialType(){return Wt}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],o,l={},a=r.extensions||{},c=[];if(a[vt.KHR_MATERIALS_UNLIT]){let h=s[vt.KHR_MATERIALS_UNLIT];o=h.getMaterialType(),c.push(h.extendParams(l,r,t))}else{let h=r.pbrMetallicRoughness||{};if(l.color=new Ne(1,1,1),l.opacity=1,Array.isArray(h.baseColorFactor)){let f=h.baseColorFactor;l.color.setRGB(f[0],f[1],f[2],xn),l.opacity=f[3]}h.baseColorTexture!==void 0&&c.push(t.assignTexture(l,"map",h.baseColorTexture,Zt)),l.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,l.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(l,"metalnessMap",h.metallicRoughnessTexture)),c.push(t.assignTexture(l,"roughnessMap",h.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,l)})))}r.doubleSided===!0&&(l.side=Tt);let u=r.alphaMode||$u.OPAQUE;if(u===$u.BLEND?(l.transparent=!0,l.depthWrite=!1):(l.transparent=!1,u===$u.MASK&&(l.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==oi&&(c.push(t.assignTexture(l,"normalMap",r.normalTexture)),l.normalScale=new Le(1,1),r.normalTexture.scale!==void 0)){let h=r.normalTexture.scale;l.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&o!==oi&&(c.push(t.assignTexture(l,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(l.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==oi){let h=r.emissiveFactor;l.emissive=new Ne().setRGB(h[0],h[1],h[2],xn)}return r.emissiveTexture!==void 0&&o!==oi&&c.push(t.assignTexture(l,"emissiveMap",r.emissiveTexture,Zt)),Promise.all(c).then(function(){let h=new o(l);return r.name&&(h.name=r.name),Wi(h,r),t.associations.set(h,{materials:e}),r.extensions&&cr(s,h,r),h})}createUniqueName(e){let t=Ft.sanitizeNodeName(e||"");if(this.nodeNamesUsed.has(t)){let n=this.nodeNamesUsed.get(t)+1;return this.nodeNamesUsed.set(t,n),t+"_"+n}else return this.nodeNamesUsed.set(t,0),t}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(l){return n[vt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(l,t).then(function(a){return Wm(a,l,t)})}let o=[];for(let l=0,a=e.length;l<a;l++){let c=e[l],u=jy(c),h=s[u];if(h)o.push(h.promise);else{let f;c.extensions&&c.extensions[vt.KHR_DRACO_MESH_COMPRESSION]?f=r(c):f=Wm(new rt,c,t),c.mode===li.TRIANGLE_STRIP?f=f.then(p=>Zu(p,fa)):c.mode===li.TRIANGLE_FAN&&(f=f.then(p=>Zu(p,$r))),s[u]={primitive:c,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],o=r.primitives,l=[];for(let a=0,c=o.length;a<c;a++){let u=o[a].material===void 0?Jy(this.cache):this.getDependency("material",o[a].material);l.push(u)}return l.push(t.loadGeometries(o)),Promise.all(l).then(async function(a){let c=a.slice(0,a.length-1),u=a[a.length-1],h=[];for(let p=0,v=u.length;p<v;p++){let x=u[p],m=o[p],g,y=c[p];if(m.mode===li.TRIANGLES||m.mode===li.TRIANGLE_STRIP||m.mode===li.TRIANGLE_FAN||m.mode===void 0){let R=r.isSkinnedMesh===!0,_=x.hasAttribute("skinIndex")&&x.hasAttribute("skinWeight");R&&_===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),g=R&&_?new No(x,y):new Dt(x,y),g.isSkinnedMesh===!0&&g.normalizeSkinWeights()}else if(m.mode===li.LINES)g=new Uo(x,y);else if(m.mode===li.LINE_STRIP)g=new Zs(x,y);else if(m.mode===li.LINE_LOOP)g=new Ho(x,y);else if(m.mode===li.POINTS)g=new Jn(x,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(g.geometry.morphAttributes).length>0&&Zy(g,r),g.name=t.createUniqueName(r.name||"mesh_"+e),Wi(g,r),m.extensions&&cr(s,g,m),t.assignFinalMaterial(g),h.push(g)}for(let p=0,v=h.length;p<v;p++)t.associations.set(h[p],{meshes:e,primitives:p});if(h.length===1)return r.extensions&&cr(s,h[0],r),h[0];let f=new Yn;r.extensions&&cr(s,f,r),t.associations.set(f,{meshes:e});for(let p=0,v=h.length;p<v;p++)f.add(h[p]);return f})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new tn(Xt.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new cs(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Wi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),o=s,l=[],a=[];for(let c=0,u=o.length;c<u;c++){let h=o[c];if(h){l.push(h);let f=new ke;r!==null&&f.fromArray(r.array,c*16),a.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Ks(l,a)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],l=[],a=[],c=[],u=[];for(let h=0,f=s.channels.length;h<f;h++){let p=s.channels[h],v=s.samplers[p.sampler],x=p.target,m=x.node,g=s.parameters!==void 0?s.parameters[v.input]:v.input,y=s.parameters!==void 0?s.parameters[v.output]:v.output;x.node!==void 0&&(o.push(this.getDependency("node",m)),l.push(this.getDependency("accessor",g)),a.push(this.getDependency("accessor",y)),c.push(v),u.push(x))}return Promise.all([Promise.all(o),Promise.all(l),Promise.all(a),Promise.all(c),Promise.all(u)]).then(function(h){let f=h[0],p=h[1],v=h[2],x=h[3],m=h[4],g=[];for(let R=0,_=f.length;R<_;R++){let T=f[R],w=p[R],d=v[R],M=x[R],I=m[R];if(T===void 0)continue;T.updateMatrix&&T.updateMatrix();let P=n._createAnimationTracks(T,w,d,M,I);if(P)for(let L=0;L<P.length;L++)g.push(P[L])}let y=new Qo(r,void 0,g);return Wi(y,s),y})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(l){if(l.isMesh)for(let a=0,c=s.weights.length;a<c;a++)l.morphTargetInfluences[a]=s.weights[a]}),o})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),o=[],l=s.children||[];for(let c=0,u=l.length;c<u;c++)o.push(n.getDependency("node",l[c]));let a=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),a]).then(function(c){let u=c[0],h=c[1],f=c[2];f!==null&&u.traverse(function(p){p.isSkinnedMesh&&p.bind(f,eM)});for(let p=0,v=h.length;p<v;p++)u.add(h[p]);if(u.userData.pivot!==void 0&&h.length>0){let p=u.userData.pivot,v=h[0];u.pivot=new N().fromArray(p),u.position.x-=p[0],u.position.y-=p[1],u.position.z-=p[2],v.position.set(0,0,0),delete u.userData.pivot}return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",l=[],a=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return a&&l.push(a),r.camera!==void 0&&l.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){l.push(c)}),this.nodeCache[e]=Promise.all(l).then(function(c){let u;if(r.isBone===!0?u=new Vr:c.length>1?u=new Yn:c.length===1?u=c[0]:u=new Vt,u!==c[0])for(let h=0,f=c.length;h<f;h++)u.add(c[h]);if(r.name&&(u.userData.name=r.name,u.name=o),Wi(u,r),r.extensions&&cr(n,u,r),r.matrix!==void 0){let h=new ke;h.fromArray(r.matrix),u.applyMatrix4(h)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!s.associations.has(u))s.associations.set(u,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let h=s.associations.get(u);s.associations.set(u,{...h})}return s.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new Yn;n.name&&(r.name=s.createUniqueName(n.name)),Wi(r,n),n.extensions&&cr(t,r,n);let o=n.nodes||[],l=[];for(let a=0,c=o.length;a<c;a++)l.push(s.getDependency("node",o[a]));return Promise.all(l).then(function(a){for(let u=0,h=a.length;u<h;u++){let f=a[u];f.parent!==null?r.add(zm(f)):r.add(f)}let c=u=>{let h=new Map;for(let[f,p]of s.associations)(f instanceof Fn||f instanceof ln)&&h.set(f,p);return u.traverse(f=>{let p=s.associations.get(f);p!=null&&h.set(f,p)}),h};return s.associations=c(r),r})}_createAnimationTracks(e,t,n,s,r){let o=[],l=e.name?e.name:e.uuid,a=[];function c(p){p.morphTargetInfluences&&a.push(p.name?p.name:p.uuid)}Ds[r.path]===Ds.weights?(c(e),e.isGroup&&e.children.forEach(c)):a.push(l);let u;switch(Ds[r.path]){case Ds.weights:u=os;break;case Ds.rotation:u=as;break;case Ds.translation:case Ds.scale:u=Rs;break;default:n.itemSize===1?u=os:u=Rs;break}let h=s.interpolation!==void 0?qy[s.interpolation]:Qs,f=this._getArrayFromAccessor(n);for(let p=0,v=a.length;p<v;p++){let x=new u(a[p]+"."+Ds[r.path],t.array,f,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(x),o.push(x)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=bf(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof as?Sf:Oc;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function tM(i,e,t){let n=e.attributes,s=new Ln;if(n.POSITION!==void 0){let l=t.json.accessors[n.POSITION],a=l.min,c=l.max;if(a!==void 0&&c!==void 0){if(s.set(new N(a[0],a[1],a[2]),new N(c[0],c[1],c[2])),l.normalized){let u=bf(so[l.componentType]);s.min.multiplyScalar(u),s.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let l=new N,a=new N;for(let c=0,u=r.length;c<u;c++){let h=r[c];if(h.POSITION!==void 0){let f=t.json.accessors[h.POSITION],p=f.min,v=f.max;if(p!==void 0&&v!==void 0){if(a.setX(Math.max(Math.abs(p[0]),Math.abs(v[0]))),a.setY(Math.max(Math.abs(p[1]),Math.abs(v[1]))),a.setZ(Math.max(Math.abs(p[2]),Math.abs(v[2]))),f.normalized){let x=bf(so[f.componentType]);a.multiplyScalar(x)}l.max(a)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(l)}i.boundingBox=s;let o=new mn;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function Wm(i,e,t){let n=e.attributes,s=[];function r(o,l){return t.getDependency("accessor",o).then(function(a){i.setAttribute(l,a)})}for(let o in n){let l=Ef[o]||o.toLowerCase();l in i.attributes||s.push(r(n[o],l))}if(e.indices!==void 0&&!i.index){let o=t.getDependency("accessor",e.indices).then(function(l){i.setIndex(l)});s.push(o)}return mt.workingColorSpace!==xn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${mt.workingColorSpace}" not supported.`),Wi(i,e),tM(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?Ky(i,e.targets,t):i})}var kc=class extends Yo{constructor(e){super(e),this.type=jt}parse(e){let o=function(M,I){switch(M){case 1:throw new Error("THREE.HDRLoader: Read Error: "+(I||""));case 2:throw new Error("THREE.HDRLoader: Write Error: "+(I||""));case 3:throw new Error("THREE.HDRLoader: Bad File Format: "+(I||""));default:case 4:throw new Error("THREE.HDRLoader: Memory Error: "+(I||""))}},h=function(M,I,P){I=I||1024;let H=M.pos,D=-1,U=0,k="",W=String.fromCharCode.apply(null,new Uint16Array(M.subarray(H,H+128)));for(;0>(D=W.indexOf(`
`))&&U<I&&H<M.byteLength;)k+=W,U+=W.length,H+=128,W=String.fromCharCode.apply(null,new Uint16Array(M.subarray(H,H+128)));return-1<D?(P!==!1&&(M.pos+=U+D+1),k+W.slice(0,D)):!1},f=function(M){let I=/^#\?(\S+)/,P=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,L=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,H=/^\s*FORMAT=(\S+)\s*$/,D=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,U={valid:0,string:"",comments:"",programtype:"RGBE",format:"",gamma:1,exposure:1,width:0,height:0},k,W;for((M.pos>=M.byteLength||!(k=h(M)))&&o(1,"no header found"),(W=k.match(I))||o(3,"bad initial token"),U.valid|=1,U.programtype=W[1],U.string+=k+`
`;k=h(M),k!==!1;){if(U.string+=k+`
`,k.charAt(0)==="#"){U.comments+=k+`
`;continue}if((W=k.match(P))&&(U.gamma=parseFloat(W[1])),(W=k.match(L))&&(U.exposure=parseFloat(W[1])),(W=k.match(H))&&(U.valid|=2,U.format=W[1]),(W=k.match(D))&&(U.valid|=4,U.height=parseInt(W[1],10),U.width=parseInt(W[2],10)),U.valid&2&&U.valid&4)break}return U.valid&2||o(3,"missing format specifier"),U.valid&4||o(3,"missing image size specifier"),U},p=function(M,I,P){let L=I;if(L<8||L>32767||M[0]!==2||M[1]!==2||M[2]&128)return new Uint8Array(M);L!==(M[2]<<8|M[3])&&o(3,"wrong scanline width");let H=new Uint8Array(4*I*P);H.length||o(4,"unable to allocate buffer space");let D=0,U=0,k=4*L,W=new Uint8Array(4),G=new Uint8Array(k),ie=P;for(;ie>0&&U<M.byteLength;){U+4>M.byteLength&&o(1),W[0]=M[U++],W[1]=M[U++],W[2]=M[U++],W[3]=M[U++],(W[0]!=2||W[1]!=2||(W[2]<<8|W[3])!=L)&&o(3,"bad rgbe scanline format");let X=0,Z;for(;X<k&&U<M.byteLength;){Z=M[U++];let me=Z>128;if(me&&(Z-=128),(Z===0||X+Z>k)&&o(3,"bad scanline data"),me){let Pe=M[U++];for(let j=0;j<Z;j++)G[X++]=Pe}else G.set(M.subarray(U,U+Z),X),X+=Z,U+=Z}let he=L;for(let me=0;me<he;me++){let Pe=0;H[D]=G[me+Pe],Pe+=L,H[D+1]=G[me+Pe],Pe+=L,H[D+2]=G[me+Pe],Pe+=L,H[D+3]=G[me+Pe],D+=4}ie--}return H},v=function(M,I,P,L){let H=M[I+3],D=Math.pow(2,H-128)/255;P[L+0]=M[I+0]*D,P[L+1]=M[I+1]*D,P[L+2]=M[I+2]*D,P[L+3]=1},x=function(M,I,P,L){let H=M[I+3],D=Math.pow(2,H-128)/255;P[L+0]=Ui.toHalfFloat(Math.min(M[I+0]*D,65504)),P[L+1]=Ui.toHalfFloat(Math.min(M[I+1]*D,65504)),P[L+2]=Ui.toHalfFloat(Math.min(M[I+2]*D,65504)),P[L+3]=Ui.toHalfFloat(1)},m=new Uint8Array(e);m.pos=0;let g=f(m),y=g.width,R=g.height,_=p(m.subarray(m.pos),y,R),T,w,d;switch(this.type){case gn:d=_.length/4;let M=new Float32Array(d*4);for(let P=0;P<d;P++)v(_,P*4,M,P*4);T=M,w=gn;break;case jt:d=_.length/4;let I=new Uint16Array(d*4);for(let P=0;P<d;P++)x(_,P*4,I,P*4);T=I,w=jt;break;default:throw new Error("THREE.HDRLoader: Unsupported type: "+this.type)}return{width:y,height:R,data:T,header:g.string,gamma:g.gamma,exposure:g.exposure,type:w,colorSpace:xn,minFilter:Ct,magFilter:Ct,generateMipmaps:!1,flipY:!0}}setDataType(e){return this.type=e,this}};function Qm(i,e){let t=i.attributes.position.count,n=i.index.array,s=n.length,r=new rt;for(let a in i.attributes){let c=i.attributes[a];if(c.isInterleavedBufferAttribute){let u=new c.array.constructor(c.count*c.itemSize);for(let h=0;h<c.count;h++)for(let f=0;f<c.itemSize;f++)u[h*c.itemSize+f]=c.array[h*c.data.stride+c.offset+f];if(c.itemSize===3&&u.BYTES_PER_ELEMENT===1){let h=new u.constructor(c.count*4);for(let f=0;f<c.count;f++)for(let p=0;p<3;p++)h[f*4+p]=u[f*3+p];c={array:h,itemSize:4,normalized:c.normalized}}else c={array:u,itemSize:c.itemSize,normalized:c.normalized}}A=new c.array.constructor(c.array.length*e);for(let u=0;u<e;u++)A.set(c.array,u*c.array.length);r.setAttribute(a,new At(A,c.itemSize,c.normalized))}let o=new Float32Array(t*e);for(let a=0;a<e;a++)o.fill(a/(e-1),a*t,(a+1)*t);r.setAttribute("shell",new At(o,1));let l=new Uint32Array(s*e);for(let a=0;a<e;a++)for(let c=0;c<s;c++)l[a*s+c]=n[c]+a*t;return r.setIndex(new At(l,1)),r.userData.perLayer=s,r.userData.layers=e,r}function Ym(i={}){let e=new Wt({vertexColors:!i.map,map:i.map||null,normalMap:i.nm||null,roughness:i.rough??.82,metalness:0,envMapIntensity:i.env??.7});i.nm&&e.normalScale.setScalar(i.ns??1);let t=e.userData.u={uFreq:{value:i.freq??420},uLen:{value:i.len??1},uDroop:{value:i.droop??.95},uWet:{value:0},uSw:{value:new N},uFT:{value:0},uTip:{value:i.tip??1.25},uRim:{value:i.rim??.35},uThin:{value:i.thin??1}};return e.onBeforeCompile=n=>{Object.assign(n.uniforms,t),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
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
float occ=mix(mix(1.,.42,smoothstep(.006,.022,vL)),1.,smoothstep(0.,.75,vShell)); occ=mix(occ,.84,smoothstep(.7,2.6,fpx)*.75); r2=mix(r2,.5,smoothstep(.7,2.6,fpx)*.6); diffuseColor.rgb*=occ*(.80+.42*r2)*mix(1.,uTip,vShell*vShell);`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor=mix(.36,roughnessFactor,smoothstep(.0010,.0019,vL)); /* pele lisa: nariz, casco */`).replace("#include <aomap_fragment>",`#include <aomap_fragment>
reflectedLight.indirectDiffuse*=vec3(1.14,1.02,.74); reflectedLight.indirectSpecular*=vec3(1.05,1.,.82); /* sombra menos azul: o ch\xE3o e as folhas devolvem luz quente */`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
{ float fr=pow(1.-saturate(dot(normalize(vViewPosition),normal)),3.); totalEmissiveRadiance+=diffuseColor.rgb*fr*uRim; }`)},e}var qm={lobo:{freq:440},cervo:{freq:620},coelho:{freq:980},urso:{freq:330}};var Vn=["hips","spine","chest","neck","head","clavL","armL","foreL","handL","thighL","shinL","footL","toeL","clavR","armR","foreR","handR","thighR","shinR","footR","toeR"],Rf={anda:{v:1.371,per:1.1167,h:[[.0106,.8864,-.0159],[.007,.886,-.0145],[.0029,.8854,-.0113],[-.0022,.887,-.0041],[-.0065,.8932,.0034],[-.0093,.901,.009],[-.0139,.9093,.0145],[-.0179,.9118,.0157],[-.0203,.9087,.0166],[-.0222,.9033,.0156],[-.0231,.8999,.0139],[-.0239,.8987,.0117],[-.0244,.8961,.0076],[-.0247,.8918,.003],[-.0246,.8871,-.0021],[-.0234,.8841,-.0069],[-.022,.8833,-.0107],[-.0203,.885,-.0134],[-.0187,.8891,-.0157],[-.0156,.8932,-.0163],[-.012,.8957,-.0154],[-.0083,.896,-.0143],[-.0041,.8962,-.0118],[8e-4,.8954,-.005],[.0067,.8983,.0034],[.0098,.899,.0098],[.0149,.9006,.0146],[.0186,.8999,.0158],[.0211,.8985,.0168],[.0229,.8979,.0152],[.0238,.8987,.0136],[.0247,.8996,.0111],[.0248,.8981,.007],[.0253,.8944,.0026],[.025,.8914,-.0023],[.0236,.8899,-.0067],[.0223,.8894,-.0104],[.0204,.8892,-.013],[.0179,.8885,-.0154],[.0145,.887,-.0158]],c:[.1,.575],q:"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"},passo:{v:1.65,per:.975,h:[[.0117,.8806,-.0089],[.0088,.8805,-.0077],[.0052,.8811,-.0034],[.0018,.886,.0021],[-9e-4,.8931,.007],[-.0037,.9025,.0114],[-.0067,.9072,.0135],[-.0091,.904,.0131],[-.0112,.8991,.0115],[-.0132,.8963,.0105],[-.0152,.8948,.0089],[-.0155,.8935,.0056],[-.0156,.8911,.0022],[-.0159,.8884,-.0014],[-.0153,.8859,-.0025],[-.0157,.8831,-.0049],[-.0152,.8802,-.0073],[-.0144,.8801,-.0085],[-.0135,.8803,-.009],[-.0125,.8794,-.0088],[-.0108,.8775,-.0085],[-.0085,.8773,-.0083],[-.0059,.8774,-.0051],[-.0027,.8818,4e-4],[3e-4,.8888,.0052],[.0027,.8962,.0093],[.0058,.8982,.0105],[.0082,.8939,.0101],[.01,.8891,.0085],[.0124,.888,.0073],[.0144,.8884,.0057],[.0154,.8883,.0024],[.0157,.8869,-9e-4],[.0163,.8839,-.0047],[.0162,.8824,-.0064],[.017,.8811,-.0082],[.0163,.8798,-.0098],[.0155,.8806,-.0109],[.0143,.8815,-.0106],[.0135,.8817,-.0094]],c:[.125,.575],q:"4wDrBDQIo3+VBl/+mv/Rf4UDHfw8BNJ/FgKP+00B5X+xAgr7YALZf4UDHfw8BNJ/LAhH4MHfdXf0Di/spvCgfCIQ3+k382B8RxQdAZ703H1UHz8BqfSUexYIlQBz/71/sP1UAYL/+H+FAx38PATSf9YNEPxSMs90HSgf8HQohHHbLfj8oiGhcuribwzCBO97MOvxCxwEqX1Y3B35l/uoeqfS3fgk+2J3wQBxBRYIn3/QBon+g//Of2cDKfx1BNF/xQGt+3EB53+fAjT7awLbf2cDKfx1BNF/VAj63zfgfXc0DVrriPHLfDQOcunC85d8ERagAOn0l32wIs8ADfW3erQMh/4t/1p/c/6b/wr//H9nAyn8dQTRf1sOf/qiMox0YSmc7icplXDwL3P9hSHScWDi7AptBex7Fu1RCsYEFH7P33H6z/uweyrVJPpo+2N4SADpBV0Hpn+NBsn+kf/Sf34DX/yABNF/lQGl+54B5394Ah77kQLaf34DX/yABNF/cQg84D7gj3eoCxfr7vHzfHYMmem/8858JhdZAGL1cH2wJqEAovWReT4TJ/zk/np+4QGI/Wz+839+A1/8gATRf0gOlPnbMml0Eyqh7cQp8W8XMaH9syFHccXhpQjUBuN79/HfByIG1X6f5nL7avxSfVjaCPv++yp6wP+sBaEGs38aBqr+wP/Yf6kCUvyDBNZ/hQHR+50B6X9PAlT7qgLdf6kCUvyDBNZ/1Qgs4cHfpXe4CoXry/EWfWULTOpV8/184RYKAMr1hX3cKngAMPY1eAsdT/l6/nh8gwre+pn9cH+pAlL8gwTWf9QNa/j2Mll0Qipo7Foqcm/RMa39yyHvcIbhnwhMB817RPaxB2sGO3+J7pX+c/y+ftvgG/5A/BR8Lf/EBLoE0X+5BUD+aADbf/EBFvyvBNZ/2gEY/IUB6n+7AsH7mQLff/EBFvyvBNZ/0whl4vDeu3eiCqHsEPEwfRoLzusm8iR9TBQhAFf2An7IL9cA2/ZjdtsqVPYx/jV4IBrH9wH9/3zxARb8rwTWf0gMPvbOMm50ySkC6jQr2G5bMmL9yCGxcE7iHQjQB/57yvkkB+EGdn9V9TgDuvx4f6PnswLz/Jd9t/43BAAD439fBST+3wDef7wBJvzBBNd/vwEs/H4B63/CAt/7aALhf7wBJvzBBNd/GQnc48PdvHc2CwTu6u8zfVAL5+048Dd9fg9fAD/3wX6PM40BwvfadJ48e/Qb/yRwWDBv9ez9B3a8ASb8wQTXf2UL0vW8MoR06iiJ6V0rBG+ZMfX82iH/cN7jKAauCGl8f/1HBfsHnX9T+TUEwP28f4vtrAP0/Zd+K/48BCsC5X90BX3+5wDef54BnPyuBNt/owFV/IEB7X/ZAvj7XALhf54BnPyuBNt/dAmB5W/csncZDJ7vku4ofU0MVe8e7y192AkrAPD3XX9MNtwBfPimc3BK1/L+/0pn3UJc8+D+Z2yeAZz8rgTbf3MLIffNMpZ0yyf+6rwq8m+gL0/8/iHIccHl1gVZCcp8NwEGBZwImn/W+54Ebf7Wf0bzMgSI/kl/tP2pAxkA7H+PBf/+TAHdf6IBdv11BOJ/5QGm/JcB7n8TAx38dgLgf6IBdv11BOJ/rglu5k7biXfqDdbwIe3qfEwOPfAR7u98tANBAJL4un/lOIAC+fhqclRPTPI0AINjiEqj8ir/MWeiAXb9dQTif5kMr/qtMr10Qie77k4pTXGXLdX84SGpcsjoOAYXClB9RgSJBTYJeX+P/WsEA//lfz34JQT9/rB/ff3XAmD+7n+aBW7/jAHdf4ABTP4dBOl/JAL6/L4B7n8gA0P8tgLgf4ABTP4dBOl/jwlt50jacHcYEFjykuuUfI0QqfGp7J58Yv2RACX5yX8FOk0DLvnXcUlJU/VdAGVoFUWd9XL/QGuAAUz+HQTpf2wMcv4AMil1WiZI8u8nlXJ+K9b9mCGUcwvsEAfKCsZ9vwaEBrUJSH/Y/pUEev/of9/7bgRj/9p/UP0yAtv97n+LBbb/YwHef7UB3f7qA+t/SgIp/cYB739gA1D81ALef7UB3f7qA+t/bwl86CrZTXeIEvDz0+kbfGMTdPK16yV8wffcAHj5j38gOd0DF/lFcsNBp/c1AH5t8zz/92D/RHC1Ad3+6gPrf3YLXwEoMZ512STp9LMmx3OyKdn/ZiCZdB7vpwdLCyR+egkxBw8KC3+R/wQEsf/vf+P98AOR/+t/KP1RAon9638XBR0AHwHkfyUBYP9cA/J/8wKE/bcB7X/6A5z82gLcfyUBYP9cA/J/8QnT6e3XG3cyFZL1F+iBe78WrPJH64d7r/I6AcD5JH+PNl8E5fh8c/U5KvqfAPlx/TOO+vT/1nQlAWD/XAPyfwAKtgMqMBt2FCPn9pkl3HTfJ60BFR+UdUvyFQiyC3d+CwyyB1wKxn7k/0wDyP/0f8n+QQOo//N/Sf1GAfT87X8ABSoAPAHkfzoBxv/7AvV/TgO5/WsB7X9jBMX8gwLbfzoBxv/7AvV/Xgpn68LW9HYFGID3VubIekYaEfPC6sd6ue0+AaX5hX6aMk4Ei/hBdQYxwPxmAS92pyko/fkA/ng6Acb/+wL1f6cIgAYjL4J2xiBz+SokJXZaJbADmx28dvr05gbaC8h+aQ6QBrMKkH7//3sCCwD5fxv/cwLu//h/Xf06AHz87H/8BDwAYQHkf1gBMACeAvZ/lQPz/QAB7X/IBPD8JALaf1gBMACeAvZ/FAtr7OTVwnYNG9n46+TueXYd7fOE6et5PukpAWr5x31lLQYEKvhad1YndP9UAsd5iB7Z/zQCSHxYATAAngL2f+0HrwkGLsd2Qx6V/EEigndrItgF+hvsd2f3DQYODP5+LBHCBf0KO34hAKABLQD8fz//mAETAPx/gv1B/+L7539OBY4AfQHgf34B6QAUAvh/dwNc/sAA8H/FBEX98QHdf34B6QAUAvh/9wul7R7Vl3bYHUj6reMReZUgdvS56AZ5SeUTASr5/Hy6JqoDzfereWEdIQIzA4V8ahN+AmMDcn5+AekAFAL4f54HWQ2tLPV2qRtSAO4f03jyHqIHtBoOefX5oQVWDCJ/rRNlBUsL2305AMQANgD+fzX/uAAfAP5/fv1s/gf73X8cBZwA1wHhf4sBQwGzAfh/bQNp/mcA8X+jBD79kwHff4sBQwGzAfh/rgzJ7mzUb3ZdIKD7hOIyeIkjn/Qz6Bp4vuLEANv4ZnwqHwgDl/fTe+ET8QQBBEl+VQlABXwEeH+LAUMBswH4fzsH7hAlKxd3/Rj9A4cd8nl9G40JWBkKelr9OQWLDD9/zBULBZMLfn2LABEAPAD/f0P/AQAoAP5/q/1D/e35zX+ABYwA/gHcfwQCiwFpAfd/HQOT/hAA839HBGb9MQHlfwQCiwFpAfd/3Q0t8J3TMnaeIvr8eeFZdzMm2PSx5zN3q+C7ANT45XtBFroCjfe8fZEJQgdSBFx/+v6LBwEFrH8EAosBaQH3f1kHpxRMKSd3dBbwB78a4npBGP8LmRfcetAA/ATeDD9/cRfhBPoLKn0UAXX/YAD9f0//XP9NAP5/OP7b/CL5w3+2BaMAIALZf1gC0AElAfV/ygLk/uT/9n/VA779AAHqf1gC0AElAfV/6Q6d8dnS9nWuJFr+a+B7dpcoPvX+5kx2s9/N/6H4onuDDHcBw/ccfzkA1QhtBJ1/2vUbCTUFKX9YAtABJQH1f20HEBhgJyh3lhO0C+4Xp3uXFA8OJRaTe3wEkQQIDSx/8xiABEIM3HyrAbb+XAD6fxj/kP5IAPx/9P5o/An5wH/UBY0AGwLYf6IC2wH0APR/jALv/qr/939dA879uQDuf6IC2wH0APR/ZQ+J8xzS1XV5JlQAMd+WdbwqOvYP5m11w9+I/Y34n3s4AuH+afi/f1L3rAhTBFV/X+30CAkFN36iAtsB9AD0f+IGhxqFJUR3iRB0Dn8VQXxYEVgQARQofKYIiwPyDP9+MBp9A2UMoHwdAhb+YQD3f0/+2/1HAPd/t//V+9f4un/oBXIADwLYf/EC5QHTAPJ/GwLp/oL/+X8LA8z9hgDxf/EC5QHTAPJ/hg/f9WLRwXXhJ7YC2t20dIAsqPfw5J90X+A6+Rf5pnub+Fj6xvmBf5DtegelBFt+YOS6BywFonzxAuUB0wDyf2MGWxzwI1x3xg2WEGoTqnx6DisSCxKSfNwMSgLbDK1+Vhs/AoMMZXzpApf9fgDwf0L9Ov1aAPB/GAAV++T4tH/jBWAA4QHZf90CBQKjAPJ/MgL7/nX/+X/xAtX9lwDxf90CBQKjAPJ/JhAP+K/Qj3UwKccEyNzcc+4tYPmz4+JzReHw8zX6iHt58df0X/uYfgrkoQUSBa18wtvXBWIFgHrdAgUCowDyf5QFWB3DIoJ3DQvVEdsR/3y4Cz0TdhDrfNgQLQG+DDx+3RwlAYYMEHyeBNP8VgDff2v8TfwZAOR/fwAi+vn4q3/hBS4AygHZfykDEAJWAPF/6QHq/lb/+n9/AsX9XAD0fykDEAJWAPF/AhBp+izQgnU8KjIHk9v7cjgvMvt04iRzeuFR8Z/6UXsg7g7yz/vnfe3e1ATQBHZ7JNcOBQkFF3kpAxACVgDxfyMFzB33IaZ3zAigEqoQOX1kCcUTYA8sfTgUmgBxDMZ9Ch+PAEUMkXtHB1X9VQDDfw78nPwPAOR/TADS+Tv5q39JBj4AuwHUfyYDPQIMAPB/rwHo/ln/+3+XArH9fQDzfyYDPQIMAPB/JxAd/L/PYnU1K+QIsto4ctMwQftA4mtySuFa8//5d3v87hT0//ozfgbhqwNjBA985tjxA5AEunkmAz0CDADwfyMF4R2aIbp3AQcpE9cPXX2eBz4UbQ5UfdkVugAzDIZ9oiKqAPALpHqvCyr/ngB1f5D9NP55APZ/z/+e+f75sn8aBjkAgwHXf2QDQgLz/+5/jwED/zz/+39sAtD9aQD0f2QDQgLz/+5/Wg/P/YzPc3XnK9wKrNlxcUsyPvsM4rpxOOHU9br4nHsF8572rPnVfkvn0gLFA4B9Fd4uA/IDUXtkA0IC8//ufxUFmh2ZIc13oQU9E3sPd30qBhgUMQ51fasWuADQC2p9+CaYAG8LYnmxEQgBywDDfqoB6P/bAPt/Of/H+dP6vX+HBVkAWAHff5MCWQLo//N/lQH9/i//+39WAsf9QAD1f5MCWQLo//N/uA5F/2rPf3UXLG8M8Nj0cA4zavvd4VhxauGc9u33q3to93X3+fg6f8ju5f9sA8l+cORVAG4D8nyTAlkC6P/zf2QFvRwbItp3zATHEpwPjn00BVgTlA6TfWsWZQBJC4N9SisoANIK+HfeGsgDcgEUfRMLlALWAXp/7/5v+jn80X8MBbsA7ADkf50BnwLK//V/DALM/kn/+X/kAmr9dADwf50BnwLK//V/Vw1uAX/PsHXJK88ODth6cOUzJvss4glxCuJf92H313u8+jr4cPhtf6r1IfwbA3t/TOub/NwCPH6dAZ8Cyv/1f3sFhxv5IuJ3xQSwEVQQn335BNsRtg+rfQMUwf+mCvl9XjBK/yYKEnZtKGgG9QFDeQAcawWPAsB8ef65+u/93X/IBNwAdADnf0gBrQKp//Z/CALR/lj/+X87A2L9tQDtf0gBrQKp//Z/VQxqApLP0HXpKtcPudeOcE8zx/sO4kxxpeMl+aP2Rnx2/un5ffePf9H5N/s/Ar1/H/Gr+wgCCn9IAa0Cqf/2f7IF6xlPJNZ3hAUXEKgRoH2IBd0PaBGwfRQP9/6TCb1+vTQQ/jsJP3TCOZgIzQHicT4zHQhqAvx07f3L+nn+3X8DBZEAiwDlfxABQwK9//l/3wHb/kv/+n8dA4v9sQDvfxABQwK9//l/TgwLAovP0HXiKUgPHdgocbUx6Py+4fZxZuUX+hP2q3wlAsr61faLf1388PqKAdZ/fvZG+3ABjH8QAUMCvf/5f0EGHxjKJbp3lQZhDhgTkn2hBisOvBKmfSgJgP6yCF1//Tcc/ZkIvnJBRwwKkgHYaVBGAwoXAndqVv3S+igA3X9CBcn/PADjf0IBNgELAPx/3gFk/iP/+H8LA0n9aADuf0IBNgELAPx/eg1G/6TPvXVVKToMatktcskvDP2j4cJyN+jt+Xz1Ln1uBYb6XPZmf8z9D/sIAeF/1fo9+w4BzH9CATYBCwD8f28GxxYaJ493YAjIDLoUYX2HCLkMGxR6fd0CAf7rB7R/vjob/D0IW3F/TMwHvwBTZqRO9wdCAapkG/00++0B3H+ABTD/6P/gf1oBSgBfAP1/1gEa/vz+93/AAjP9LQDwf1oBSgBfAP1/zQ2E+0/Q5HUXKakI19oPczsuXvyw4WJzUutp+fH0qH0cCOj5+fUzf9T+3/qdAON/Df7r+rcA4X9aAUoAXwD9f5cGeBVeKF931woSC4sWCn1TC4wLOxUvfZf8Qf0pB7h/7zvo+i8IsHDZRmsCSf+SasRJmQL1/5Jo+/zp+7QC3n+WBbf+CADef7gBc/+2APt/9AHk/fn+9n8RAyn9LwDuf7gBc/+2APt/Wg1l+DfRJXY/KNcFNdz3cwQtUfrl4hd0Xu4y+YD0En7UCpv5nvX0flX/bvtUAOp/wP9m+3gA6n+4AXP/tgD7f1kGDhSbKTR3UQ0nCYUYlXwODh8KtRbFfPL2o/x+Bnd/zzrz+TsIOnF7QV4AKf/5bZxDewDU/69s3vxW/DED3n8jBVD+QgDifyIBy/4xAft/rwJy/QH/8H+TA8P8LADofyIBy/4xAft/xgzF9SzSY3bXJmADoN34dKErxfe45Oh0g/Ep+Sf0b35jDYD5TvWtfrn/KPwlAPB/jAAY/EgA738iAcv+MQH7f2gGwhEPKwx3IBB8BsEa9XutEfwIexdAfPbxNfz3BQd/AzhK+U0ImHLLObr+yP4xclc6wv5R/+txJf1P/foD4H84BS3+MQDgfzcBT/6MAfh/9AIt/UX/7n//A4z8agDjfzcBT/6MAfh/3Ast80XTpnYIJf0AIt8HduwpLPXE5sd1KPTR+fPzun7SDxz6BfVnfgMA4fzy//V/2gDR/BAA9H83AU/+jAH4f8IGNg96LNx2CxOrA+4cK3tMFZkHiRiSe+DsJfzCBV9+qDMq+XEIm3RCMCH9If6AdpguE/1t/it3a/1X/kwE439WBRL+IgDff48B2/3wAfR/MAPG/J//6n9uBC78ogDcf48B2/3wAfR/IguS8HbU2nYQI4P+2eAVd/QnwfLc6KR2b/ZJ+s3z7X6VEo762vQIfkkAm/3p//l/DAGL/QIA+H+PAdv98AH0fyIH/AyPLbF2LxYhAekeNXqyGLQFRhquelLoQPzgBZh9+y1q+bEI9HbeJWz7af0neoghS/tm/Wl7sP1Y//AE4X+6Bev9FgDaf6YBVP1dAvB/HANN/N7/6H9vBLf72gDYf6YBVP1dAvB//wpH7dzV5XbcICD7GeMvePYkVfEm6q930PhU+oTzDn87FYz6ovSYfYkAW/7z//x/OgFM/gcA+3+mAVT9XQLwfwMI2Ap6Ln92eBnQ/p8gHXkZHNMDBByieVXkYvwXBsV8+ibL+fEIbnnVGh/5e/zqfOgT9Pgc/C9+2/0oAJYF23/qBeD96//Xf+UB//y+Aut//AIQ/CgA5380BH77KQHYf+UB//y+Aut/zgoB6mnX5HaoHsT3aeUdec4hS/AR66V4KvyA+lzzMn9NF636cvQ2fekA6f75//1/egHd/gkA/H/lAf/8vgLrf+YICQkuL052dBzZ/AsiBXhyH88CER2XeKfh7vxiBiV8rh6e+uoI1Hv8ECP3xft8fiEI9/YU+1N/KP43AbwGzX9KBu/91P/Tf50CuPwaA+R/pALV+3wA5n/CA0L7kQHYf50CuPwaA+R/igoi5x3Z63ZHHML0w+fxeeAepu6g7HZ5AgBK+zjzRX+xGGr7GPTxfFgBY/+n//1/kQFb/7P//H+dArj8GgPkf1EKNQfxLwN2Dh8c+ygj/nabInACih2dd8LfKP1aBqx7GBUT+6sI2n3CBrX1jftTf6v8hvWk+ml/wf66AW4Hw3+NBuT9m//Pf88CePxiA99/YAKf+6sA5n98Aw/7uwHXf88CePxiA99/vwpB5N3a0nbDGX3xTOqhenwba+2m7UB66wNn/FnzQn8CGob8+/OzfNsBDgCX//t/WgETAJ7//X/PAnj8YgPff3sLXwWPML91oyFK+U4k2XXJJSgCEh6EdhLfQP6jBn97wgqJ/EkIOn9m/br0jvtlf4fyhPSC+qZ+dv86As8HvX/GBvv9j//Nf1kDafyRA9p/HAJx+9oA5X/ZAtr63gHZf1kDafyRA9p/EwqZ4nvc+nagFnzvYOxYe04YrOvE7/J6KwgB/pjzHn8eGyH+8vN/fIgC5gCT//h/vwACAZn//X9ZA2n8kQPaf4QMigMNMYJ1/iNy91EltnSIKGkB1R5sdVTfigCwBpN76v8s/24Hx3829ZL1xvsLfxTqUvXO+ot9MwDxAi4Is3+2BgP+dP/Of8ADPPy/A9V/9AGa+xEB53+6AhT7LQLbf8ADPPy/A9V/kQkw4eTdE3fiE7btNu7Ye2MVbOpc8Xl7iwzN/9vzzX4ZHO3/+vNLfIsDqwGK/+9/vP/tAZf/+3/AAzz8vwPVf/sMAAGLMU11qiXp9H8mlnPIKksAnh9rdHjgmQQ7Bs97BfaOAxEGan9G6yr2hPvYfaLg7fWx+pJ7nADiAzMIrH+FBiL+nv/Rfz8DIfzzA9Z/KwKA+xcB5X/NAv36DQLafz8DIfzzA9Z/zwhf4AnfPndREaDsqO9DfKQS3emC8vN76RDHACP0UX5hHeUAL/QEfEMFuAGN/+B/iP4vAqX/+H8/AyH88wPWf8wNqP4IMv50DCe58mMnl3JtLL7+kyCHcxPinwkiBfh7bO7oCH8EZH7h4NL3N/vLewnXnPeh+tt4"},trote:{v:2.783,per:.8,h:[[-8e-4,.9532,.012],[-.0015,.9476,.0115],[-.0012,.937,.0106],[-.0013,.9236,.0104],[-.0019,.9081,.0112],[-.0046,.8926,.0094],[-.0068,.8805,.0046],[-.0081,.8706,-7e-4],[-.0097,.8678,-.005],[-.0109,.8709,-.0086],[-.0115,.8769,-.0115],[-.0093,.8872,-.0136],[-.0075,.9013,-.0131],[-.0059,.9167,-.0107],[-.0034,.9321,-.0065],[-.0017,.9451,-.0013],[6e-4,.9571,.0058],[.0022,.9652,.0107],[.0037,.9695,.013],[.0044,.9697,.0152],[.004,.9672,.0133],[.0045,.9611,.0122],[.0036,.9502,.01],[.0032,.9353,.0082],[.0031,.9184,.0069],[.0044,.9001,.0044],[.0051,.8844,-.0012],[.0048,.8717,-.0069],[.0056,.8653,-.0122],[.0065,.865,-.0171],[.0065,.8693,-.0202],[.0052,.8792,-.0213],[.0049,.8921,-.0205],[.0043,.9071,-.0175],[.0029,.9215,-.0126],[.0032,.934,-.007],[.0015,.9449,.0017],[.0013,.9531,.0085],[6e-4,.9571,.0124],[1e-4,.9566,.0155]],c:[.075,.375],q:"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"},corre:{v:4.288,per:.675,h:[[.0025,.92,.0109],[.0049,.9164,.012],[.0067,.9104,.0121],[.0079,.9024,.0122],[.0083,.8916,.0117],[.0065,.8815,.0055],[.005,.872,5e-4],[.005,.8648,-.0033],[.0039,.862,-.0094],[.0026,.861,-.0148],[5e-4,.8632,-.0179],[6e-4,.8699,-.0196],[9e-4,.8792,-.0191],[.0029,.8904,-.013],[.0038,.8998,-.008],[.0037,.9074,-.0028],[.0031,.9141,.0048],[.0032,.9215,.0074],[.0021,.9251,.0101],[.001,.9258,.0118],[-6e-4,.9249,.0136],[-.0026,.9215,.0146],[-.0049,.9143,.0143],[-.007,.9043,.0137],[-.0081,.8931,.0133],[-.0074,.8813,.0096],[-.0065,.8708,.0038],[-.0065,.8624,-.0021],[-.0057,.8587,-.0085],[-.0054,.8578,-.0134],[-.0025,.8596,-.0179],[-.0025,.8666,-.019],[-.0027,.8758,-.0178],[-.0035,.8871,-.0129],[-.0039,.8967,-.0081],[-.0033,.9047,-.0031],[-.0011,.911,.0062],[-.0019,.9187,.0059],[-1e-4,.9219,.0078],[.001,.9219,.0091]],c:[.1,.375],q:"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"},parado:{v:0,per:7.6833026,h:[[1e-4,.9299,.0039],[.0028,.9261,.0054],[2e-4,.927,3e-4],[-9e-4,.9279,-0],[-3e-4,.928,3e-4],[.0019,.9284,.0038],[.0031,.9278,.006],[.0013,.9261,.0092],[-.0039,.9255,.0123],[-.0088,.9245,.0148],[-.0122,.9255,.0124],[-.0123,.9279,.004],[.0023,.929,.004],[.0181,.9286,-.0023],[.0329,.9294,-.0021],[.0403,.9274,.0018],[.0399,.9292,.0052],[.0323,.9288,.0106],[.0197,.928,.0157],[.005,.9264,.0187],[-.0103,.9243,.0215],[-.0256,.9251,.0186],[-.0173,.9227,.0093],[.0188,.9213,.0028],[.0651,.9184,.0015],[.1021,.9146,.0092],[.1057,.914,.0162],[.0785,.9193,.0148],[.041,.9233,.0073],[.006,.9233,-.0014],[-.0199,.926,-.0056],[-.0354,.927,-.0116],[-.044,.9245,-.0187],[-.0424,.9269,-.0221],[-.0231,.9263,-.0244],[.002,.9246,-.0198],[.0271,.9226,-.0105],[.0526,.9221,-9e-4],[.0801,.9195,.0062],[.0912,.9184,.0084],[.0751,.9215,.0064],[.0381,.9226,.0032],[-.0085,.9219,4e-4],[-.0494,.9235,.0024],[-.0735,.9247,.006],[-.0844,.9237,.0054],[-.0929,.9225,5e-4],[-.1126,.9184,-.0068],[-.1318,.9194,-.0169],[-.1243,.9221,-.0184],[-.0831,.9203,-.0245],[-.0336,.9234,-.0297],[.0051,.9256,-.0277],[.0315,.9249,-.0251],[.0473,.924,-.0165],[.0537,.9218,-.0084],[.0517,.9219,-7e-4],[.0381,.9251,.004],[.011,.925,.0018],[-.0218,.9257,.0022],[-.0456,.9285,.0043],[-.0493,.9272,.0033],[-.036,.9279,.0045],[-.0185,.9289,.0055]],c:[0,1],q:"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"},nada:{v:1.2,per:2.3666572,h:[[.0067,0,-.0037],[-.0125,0,-3e-4],[-.0278,5e-4,.0039],[-.0407,.0033,.0107],[-.0532,.0062,.0125],[-.0633,.0086,.0073],[-.0733,.0086,-2e-4],[-.0798,.0069,-.0023],[-.0812,.0074,.0011],[-.0837,.0061,-.0022],[-.0822,.0024,-.0075],[-.0792,-5e-4,-.0043],[-.0753,-.0016,-.0071],[-.0716,-.0027,-.0126],[-.0666,-.0051,-.0119],[-.0565,-.005,-.0048],[-.048,-.0056,-.0015],[-.0372,-.0051,.0036],[-.0249,-.0035,.0133],[-.0119,-.0022,.0201],[.0044,-1e-4,.0202],[.0197,.0024,.0161],[.0318,.003,.0153],[.0485,.0038,.0242],[.0621,.0057,.0228],[.0662,.0026,.0172],[.0676,1e-4,.0073],[.0713,9e-4,.0027],[.0766,1e-4,.0012],[.0787,-9e-4,-.0058],[.0759,-.0029,-.0124],[.0739,-.0051,-.0118],[.073,-.0057,-.0123],[.0651,-.0064,-.017],[.0611,-.0066,-.0162],[.0557,-.0039,-.0131],[.0498,-.0015,-.0139],[.0386,-.0013,-.0182],[.025,-.0021,-.0141],[.0175,-7e-4,-.0062]],c:[0,1],q:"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"},boia:{v:1.2,per:1.6166602,h:[[.0021,.0068,-.0113],[.0023,.0109,-.0013],[.0016,.0138,.011],[6e-4,.016,.0224],[-5e-4,.0186,.0314],[-.0015,.0203,.0387],[-.0014,.0204,.0467],[3e-4,.0214,.0526],[.003,.0232,.0567],[.0046,.0251,.0561],[.0042,.0262,.0534],[.0039,.0259,.0492],[.0037,.0241,.0434],[.003,.0211,.036],[.0023,.0176,.0278],[.0014,.0141,.0188],[2e-4,.0099,.0096],[-.001,.0054,5e-4],[-.0022,7e-4,-.0076],[-.0029,-.0038,-.0142],[-.0033,-.0081,-.0199],[-.0034,-.0121,-.0262],[-.0029,-.0156,-.0317],[-.0026,-.0182,-.0357],[-.0025,-.0202,-.0394],[-.0027,-.0214,-.0414],[-.003,-.022,-.0411],[-.0032,-.0225,-.0385],[-.0028,-.023,-.0342],[-.0021,-.0231,-.0289],[-9e-4,-.0228,-.0242],[1e-4,-.0214,-.019],[6e-4,-.0195,-.0156],[7e-4,-.0178,-.0147],[6e-4,-.0162,-.0162],[4e-4,-.0144,-.019],[3e-4,-.0111,-.0197],[5e-4,-.0073,-.0196],[.001,-.0029,-.0187],[.0016,.002,-.0164]],c:[0,1],q:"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"},corta:{v:0,per:1.7833262,h:[[-.0141,.929,-.047],[-.013,.9287,-.047],[-.0122,.9294,-.0475],[-.0118,.93,-.0476],[-.0114,.9305,-.0463],[-.0109,.93,-.0433],[-.0111,.9298,-.039],[-.0106,.93,-.0336],[-.0099,.9299,-.0276],[-.0091,.9295,-.0223],[-.0084,.9297,-.0183],[-.0084,.9291,-.0179],[-.0097,.9286,-.0221],[-.0109,.9285,-.0272],[-.0129,.9284,-.0325],[-.0153,.9281,-.0376],[-.018,.9269,-.0416],[-.021,.9266,-.0436],[-.0231,.9266,-.0422],[-.0223,.9266,-.0338],[-.016,.9231,-.0224],[-.0107,.9231,-.0088],[-.0085,.9223,-.0023],[-.0039,.9214,-.0042],[-5e-4,.9235,-.0076],[.0023,.9257,-.0091],[.004,.9264,-.0081],[.0047,.9263,-.0067],[.006,.9261,-.0054],[.0086,.9252,-.0046],[.0113,.9238,-.0042],[.0166,.9219,-.0028],[.021,.9193,.001],[.0267,.9157,.0066],[.0336,.9107,.0138],[.0381,.9052,.0231],[.0426,.8977,.0331],[.0472,.889,.0412],[.0513,.8789,.0488],[.0543,.8679,.0556],[.0534,.8586,.0639],[.0494,.8541,.0723],[.0407,.8576,.0826],[.027,.8676,.0951],[.0119,.877,.1063],[-.0024,.8843,.1126],[-.0131,.8903,.11],[-.0206,.8966,.0967],[-.0259,.9036,.0698],[-.0297,.91,.0294],[-.0331,.916,-.0131],[-.0329,.9245,-.0337],[-.0283,.9242,-.0439],[-.0243,.9245,-.0531],[-.0202,.9264,-.059],[-.016,.929,-.0548]],c:[0,1],q:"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"}};var Ls=Math.PI/180,un=(i,e,t)=>new N(i,e,t),nM=un(1,0,0),iM=un(0,1,0),sM=un(0,0,1),Nt=(i,e)=>{let t=i.length,n=(e%1+1)%1*t,s=Math.floor(n),r=n-s,o=i[(s+t-1)%t],l=i[s%t],a=i[(s+1)%t],c=i[(s+2)%t];return l+.5*r*(a-o+r*(2*o-5*l+4*a-c+r*(3*(l-a)+c-o)))},Bs=.031,Vc={hx:[1.3,-1.2,-3.8,-7,-1,6,4.4,2.6],hy:[0,0,0,1.6,5,.6,0,0],fx:[2.6,.7,-1.8,-4.6,-7,1,8,5.2],fy:[0,0,0,0,.8,5.4,1.4,0]},ci={hx:[7,11,1,-12,-18,-15,-9,-1],hy:[2.5,0,0,0,5,8,7,5],h2:[6,10,10,0,-14,-13,-5,3],h2y:[4,1,0,0,1,6,7,6],fx:[-9,-2,3.5,11,19,12,1,-11],fy:[5,8,11,11,5,0,0,0],f2:[-6,2,7,12,20,24,15,4],f2y:[0,8,12,13,9,5,0,0],up:[.05,.02,0,.03,.08,.07,.02,.02],pt:[-3,1,9,9,3,-4,-6,-6],sp:[10,14,4,-6,-11,-7,-1,5]},lo=class{constructor(e){this.b={},this.o=[],e.traverse(t=>{if(t.isBone){let n=t.parent&&t.parent.isBone?this.b[t.parent.name]:null,s={n:t,p:n,off:t.position.clone(),q:new lt,w:un(0,0,0)};this.b[t.name]=s,this.o.push(s)}}),this.root=this.o[0]}put(e,t,n){let s=this.b[e];return s.q.copy(t),s.p?(s.w.copy(s.off).applyQuaternion(s.p.q).add(s.p.w),s.n.quaternion.copy(s.p.q).invert().multiply(t)):(s.w.copy(n),s.n.position.copy(n),s.n.quaternion.copy(t)),s.w}},Xc=new lt,Qc=new lt,Jm=new lt,It=(i,e=new lt)=>e.setFromAxisAngle(nM,i),Pn=(i,e=new lt)=>e.setFromAxisAngle(iM,i),ao=(i,e=new lt)=>e.setFromAxisAngle(sM,i),rn=(i,e,t)=>i+(e-i)*t,sn=(()=>{let i={};for(let e in Rf){let t=Rf[e],n=atob(t.q),s=new Uint8Array(n.length);for(let l=0;l<s.length;l++)s[l]=n.charCodeAt(l);let r=new Int16Array(s.buffer),o=new Float32Array(r.length);for(let l=0;l<o.length;l++)o[l]=r[l]/32767;i[e]={...t,F:o,s:t.v*t.per,n:o.length/Vn.length/4}}return[i.anda,i.passo,i.trote,i.corre,i.parado,i.nada,i.boia,i.corta]})(),Jc=Vn.length,Gc=new Float32Array(Jc*4),oo=new Float32Array(Jc*4),Km=new Float32Array(Jc*4);function rM(i,e,t,n){let s=(e%1+1)%1*i.n,r=Math.floor(s),o=s-r,l=o*o,a=l*o,c=-.5*a+l-.5*o,u=1.5*a-2.5*l+1,h=-1.5*a+2*l+.5*o,f=.5*a-.5*l,p=Jc*4,v=i.F,x=(r+i.n-1)%i.n*p,m=r%i.n*p,g=(r+1)%i.n*p,y=(r+2)%i.n*p;for(let T=0;T<p;T+=4){let w=0;for(let M=0;M<4;M++)Gc[T+M]=v[x+T+M]*c+v[m+T+M]*u+v[g+T+M]*h+v[y+T+M]*f,n&&(Km[T+M]=Gc[T+M]),w+=Gc[T+M]*Km[T+M];let d=w<0?-t:t;for(let M=0;M<4;M++)oo[T+M]+=Gc[T+M]*d}let R=i.h,_=T=>R[r%i.n][T]*(1-o)+R[(r+1)%i.n][T]*o;return[_(0),_(1),_(2)]}var ro=(i,e)=>{oo.fill(0);let t=[0,0,0],n=1;for(let[s,r,o]of e)if(Math.abs(o)>.001){let l=rM(s,r,o,n);n=0;for(let a=0;a<3;a++)t[a]+=l[a]*o}return Vn.forEach((s,r)=>i[s].set(oo[r*4],oo[r*4+1],oo[r*4+2],oo[r*4+3]).normalize()),t},hr=Xt.smoothstep,Gn=Xt.clamp,Yc=class{constructor(e){this.r=new lo(e);let t=this.r.b,n=(s,r,o)=>new lt().setFromUnitVectors(t[s].off.clone().normalize(),o.normalize());this.al={};for(let[s,r]of[["L",1],["R",-1]])this.al["thigh"+s]=n("shin"+s,0,un(.045*r,-1,0)),this.al["shin"+s]=n("foot"+s,0,un(.01*r,-1,-.02)),this.al["arm"+s]=n("fore"+s,0,un(.13*r,-1,0)),this.al["fore"+s]=n("hand"+s,0,un(-.04*r,-1,.05));this.ph=0,this.v=0,this.w=0,this.sw=0,this.t=0,this.lk={R:{x:0,z:0,on:0},L:{x:0,z:0,on:0}},this.q={};for(let s of Vn)this.q[s]=new lt;ro(this.q,[[sn[4],.1,1]]),this.q0R=this.q.handR.clone().slerp(this.q.foreR,.45),this.uw=0}braco(e,t,n,s){let r=this.r,o=r.b["arm"+e],l=r.b["fore"+e],a=r.b["hand"+e],c=o.w,u=l.w.clone(),h=a.w.clone(),f=u.distanceTo(c),p=h.distanceTo(u),v=h.clone().lerp(t,n).sub(c),x=Gn(v.length(),.12,(f+p)*.995);v.normalize();let m=u.clone().sub(c),g=m.clone().addScaledVector(v,-m.dot(v));s&&g.lerp(s,n),g.addScaledVector(v,-g.dot(v)),g.lengthSq()<1e-5&&g.set(0,-1,-.3),g.normalize();let y=Gn((f*f+x*x-p*p)/(2*f*x),-1,1),R=c.clone().addScaledVector(v,y*f).addScaledVector(g,Math.sqrt(1-y*y)*f),_=c.clone().addScaledVector(v,x),T=new lt,w=l.q.clone().invert().multiply(a.q);T.setFromUnitVectors(m.normalize(),R.clone().sub(c).normalize()).multiply(o.q),r.put("arm"+e,T.clone()),T.setFromUnitVectors(h.sub(u).normalize(),_.sub(R).normalize()).multiply(l.q),r.put("fore"+e,T.clone()),r.put("hand"+e,T.multiply(w))}leg(e,t){let n=this.r,s=n.b["thigh"+e],r=n.b["shin"+e],o=n.b["foot"+e],l=s.w,a=r.w.clone(),c=o.w.clone(),u=a.distanceTo(l),h=c.distanceTo(a),f=t.clone().sub(l),p=Gn(f.length(),.3,(u+h)*.9985);f.normalize();let v=a.clone().sub(l),x=v.clone().addScaledVector(f,-v.dot(f));x.lengthSq()<1e-5&&x.set(0,0,1).applyQuaternion(s.q),x.addScaledVector(f,-x.dot(f)).normalize();let m=Gn((u*u+p*p-h*h)/(2*u*p),-1,1),g=l.clone().addScaledVector(f,m*u).addScaledVector(x,Math.sqrt(1-m*m)*u),y=l.clone().addScaledVector(f,p),R=new lt;R.setFromUnitVectors(v.normalize(),g.clone().sub(l).normalize()).multiply(s.q),n.put("thigh"+e,R.clone()),R.setFromUnitVectors(c.sub(a).normalize(),y.sub(g).normalize()).multiply(r.q),n.put("shin"+e,R.clone())}parado(e,t,n){this.pi=((this.pi??.1)+t/sn[4].per*(.1+.75*hr(Math.sin(n*.31)+Math.sin(n*.173+1),.1,1.1)))%1;let s=ro(e,[[sn[4],this.pi,1]]),r=Math.sin(n*1.75),o=It(-r*.012);e.chest.premultiply(o);for(let l of"LR")for(let a of["clav","arm","fore","hand"])e[a+l].premultiply(o);return e.head.premultiply(Pn((Math.sin(n*.43)*.2+Math.sin(n*.19+2)*.26)*hr(Math.sin(n*.23+1),-.3,.5))),s}nado(e,t,n){let s=this.fl=(this.fl??1)+((n<.35?1:0)-(this.fl??1))*Math.min(1,t*2.2);this.pn=((this.pn||0)+t*rn(.12+n*.34,.42,s))%1;let r=this.qf||=Object.fromEntries(Vn.map(a=>[a,new lt])),o=ro(e,[[sn[5],this.pn,1]]),l=It(-8*Ls);for(let a of Vn)e[a].premultiply(l);if(s>.004){let a=ro(r,[[sn[6],this.pn,1]]),c=It(-66*Ls),u=It(-14*Ls);for(let h of Vn)r[h].premultiply(c),(h==="head"||h==="neck")&&r[h].premultiply(h==="head"?It(-36*Ls):u),e[h].slerp(r[h],s);for(let h=0;h<3;h++)o[h]=rn(o[h],a[h],s);o[1]-=.45*s}return o}update(e,t,n,s={}){this.t+=e;let r=this.t,o=this.r,l=s.ground;this.v+=(t-this.v)*Math.min(1,e*11+(e?0:1)),s.fix&&(this.v=t);let a=this.v;this.sw+=((n?1:0)-this.sw)*Math.min(1,e*4);let c=this.sw<.004?0:this.sw,u=a<sn[1].v?Gn((a-sn[0].v)/(sn[1].v-sn[0].v),0,1):a<sn[2].v?1+hr(a,1.85,2.65):2+Math.min(1.3,(a-sn[2].v)/(sn[3].v-sn[2].v));this.g=(this.g??u)+Gn(u-(this.g??u),-e*5.5,e*5.5)*(e?1:0)+(e?0:u-(this.g??u));let h=Math.min(2,Math.floor(this.g)),f=this.g-h,p=[0,0,0,0],v=Gn(this.g-1,0,1);p[h]=1-f,p[h+1]=f;let x=0;p.forEach((ae,re)=>{x+=ae*sn[re].s}),a<sn[0].v&&(x*=Math.pow(Math.max(a,.15)/sn[0].v,.42)),this.w+=(hr(a,.02,.85)-this.w)*Math.min(1,e*(t>a?9:6)+(e?0:1));let m=this.w<.004?0:this.w,g=this.ph,y=e*(c>.5?.55+t*.3:Math.max(a/x,t<.2?.85*m:0));this.ph=(this.ph+y)%1;let R=s.fase??this.ph,_=this.q,T=this.qi||=Object.fromEntries(Vn.map(ae=>[ae,new lt])),w=0,d=0,M=[];for(let ae=0;ae<4;ae++)Math.abs(p[ae])>.001&&(M.push([sn[ae],R,p[ae]]),w+=sn[ae].c[0]*p[ae],d+=sn[ae].c[1]*p[ae]);let I=ro(_,M);if(m<1){let ae=this.parado(T,e,r);for(let re of Vn)_[re].copy(Qc.copy(T[re]).slerp(_[re],m));for(let re=0;re<3;re++)I[re]=rn(ae[re],I[re],m)}if(c){let ae=this.nado(T,e,t);for(let re of Vn)_[re].slerp(T[re],c);for(let re=0;re<3;re++)I[re]=rn(I[re],ae[re]+(re===1?.925:0),c)}else this.fl=1;let P=s.uso,L=P&&P.tipo==="golpe",H=P&&P.tipo==="lanca";this.uw+=((P&&P.tipo!=="tocha"&&P.u<(L?1.02:.86)?1:0)-this.uw)*Math.min(1,e*13),this.uw<.003&&(this.uw=0),L&&(this.gu=P.u),H&&(this.lu=P.u);let D=this.uw,U=[0,0,0];if(D&&s.fer!=="lanca"){let ae=ro(T,[[sn[7],(this.gu||0)%1,1]]);if(s.fer==="picareta"){let re=It(.4);I[1]-=.1*D;for(let Ee of Vn)/thigh|shin|foot|toe|hips/.test(Ee)||T[Ee].premultiply(re)}for(let re of Vn)_[re].slerp(T[re],D);for(let re=0;re<3;re++)I[re]=rn(I[re],ae[re],D)}else if(D){let ae=this.lu||0,re=hr(ae,0,.32),Ee=hr(ae,.42,.54),Ue=1-hr(ae,.72,1);U=[re,Ee,Ue];let xe=(-.6*re+1.05*Ee)*Ue*D,ut=Pn(xe).multiply(It((.06*re+.2*Ee)*Ue*D));_.spine.premultiply(Pn(xe*.5));for(let Ze of["chest","clavL","clavR","armL","armR","foreL","foreR","handL","handR"])_[Ze].premultiply(ut);I[2]+=(-.06*re+.26*Ee)*Ue*D,I[1]-=.05*Ee*Ue*D}let k=l?Gn((l(0,.7)-l(0,-.2))/.9,-.6,.6):0;this.sl=(this.sl||0)+(k-(this.sl||0))*Math.min(1,e*5);let W=(Gn((s.acc||0)*1.6,-9,10)+this.sl*13*m)*Ls*(1-c),G=Gn((s.look||0)+Gn((s.turn||0)*.22,-.5,.5)*m,-1.15,1.15)*(1-c);_.hips.premultiply(It(W*.35)),_.spine.premultiply(It(W*.7));let ie=It(W),X=Pn(G*.1).multiply(ie);_.chest.premultiply(X);for(let ae of"LR")for(let re of["clav","arm","fore","hand"])_[re+ae].premultiply(X);_.neck.premultiply(Pn(G*.35).multiply(It(W*.6))),_.head.premultiply(Pn(G*.85).multiply(It(W*.2)));for(let ae of"LR")_["hand"+ae].slerp(_["fore"+ae],.45);for(let[ae,re]of[["L",1],["R",-1]]){let Ee=Zm.copy(o.b["fore"+ae].off).normalize().applyQuaternion(Xc.copy(_.chest).invert().multiply(_["arm"+ae])).z;_["clav"+ae].copy(_.chest).multiply(Pn(-re*Ee*.28)).multiply(ao(-re*.2*(1-c)))}let Z=un(I[0],I[1],I[2]);for(let ae of Vn)o.put(ae,_[ae],ae==="hips"?Z:void 0);let he=ae=>{let re=o.b["foot"+ae],Ee=o.b["toe"+ae],Ue=(xe,ut,Ze)=>Zm.set(0,ut,Ze).applyQuaternion(xe.q).y+xe.w.y;return Math.min(Ue(re,-.072,-.055),Ue(re,-.072,.03),Ue(Ee,-.03,0),Ue(Ee,-.03,.075))},me=Math.min(he("R"),he("L")),Pe=(1-c)*Math.max(-me*(1-v*m),-me),j=s.pos,ve=j?Math.sin(j.a):0,Te=j?Math.cos(j.a):1,Fe=[];for(let[ae,re]of[["R",0],["L",.5]]){let Ee=o.b["foot"+ae].w.clone(),Ue=o.b["toe"+ae].w,xe=this.lk[ae],ut=0,Ze=0;if(j&&e>=0){let Mt=((R-re-w+.5)%1+1)%1-.5,ft=c<.3&&(m<.22||Mt>=0&&Mt<d-w&&m>.55),We=j.x+Ue.x*Te+Ue.z*ve,at=j.z+Ue.z*Te-Ue.x*ve;if(ft){xe.on||(xe.on=1,xe.wx=We+xe.x,xe.wz=at+xe.z,xe.wa=j.a+(xe.a||0),s.passo&&m>.4&&s.passo(ae,Ee,t));let et=(xe.wa-j.a)%(2*Math.PI);et>Math.PI&&(et-=2*Math.PI),et<-Math.PI&&(et+=2*Math.PI),xe.a=Gn(et,-.55,.55),xe.a!==et&&(xe.wa=j.a+xe.a),xe.x=xe.wx-We,xe.z=xe.wz-at;let Et=Math.hypot(xe.x,xe.z),Ot=.17;Et>Ot&&(xe.x*=Ot/Et,xe.z*=Ot/Et,xe.wx=We+xe.x,xe.wz=at+xe.z)}else{xe.on=0;let et=Math.exp(-e*11);xe.x*=et,xe.z*=et,xe.a=(xe.a||0)*et}oM(xe)>1.5&&(xe.x=xe.z=0),ut=xe.x*Te-xe.z*ve,Ze=xe.x*ve+xe.z*Te}Ee.x+=ut,Ee.z+=Ze,Fe.push([ae,Ee,l?Gn(l(Ee.x,Ee.z+.05),-.45,.45):0])}let Me=Math.min(Fe[0][2],Fe[1][2])*(1-c);this.gd=(this.gd||0)+(Me-(this.gd||0))*Math.min(1,e*12+(e?0:1));let Qe=Pe+this.gd;o.root.n.position.y+=Qe;for(let ae of o.o)ae.w.y+=Qe;if(c<.5)for(let[ae,re,Ee]of Fe){let Ue=o.b["foot"+ae].q.clone(),xe=o.b["toe"+ae].q.clone(),ut=this.lk[ae].a||0;if(ut){let ft=Pn(ut);Ue.premultiply(ft),xe.premultiply(ft)}re.y+=Pe+Ee;let Ze=he(ae)-this.gd,Mt=Gn(1-Math.max(0,Ze)/.1,0,1);if(this.leg(ae,re),l&&Mt>0){let We=Math.atan2(l(re.x,re.z+.04+.09)-l(re.x,re.z+.04-.09),.18),at=Math.atan2(l(re.x+.09,re.z)-l(re.x-.09,re.z),2*.09),et=It(-We*Mt).multiply(ao(at*Mt*.8));Ue.premultiply(et),xe.premultiply(et)}o.put("foot"+ae,Ue),o.put("toe"+ae,xe)}if(D&&s.fer==="lanca"){let[ae,re,Ee]=U,Ue=Qe+(I[1]-.925),xe=I[2],ut=re*Ee,Ze=ae*Ee,Mt=un(-.24-.04*Ze+.14*ut,1.06+.05*Ze+.1*ut+Ue,-.02-.24*Ze+.72*ut+xe);this.braco("R",Mt,D,un(-.5,-.6,-.6)),this.braco("L",un(Mt.x+.05,Mt.y+.01,Mt.z+.4),D,un(.6,-.8,0))}{let ae=s.fer==="lanca"&&c<.5?1-v*m:0;if(this.kc=(this.kc||0)+(ae*(1-D)-(this.kc||0))*Math.min(1,e*7),this.kc>.01){let re=o.b.chest.w,Ee=Math.sin(R*2*Math.PI)*.05*m;this.braco("R",un(re.x-.27,re.y-.1+Math.abs(Ee)*.5,re.z+.27+Ee),this.kc,un(-.35,-.9,-.4))}}if(s.fer==="tocha"&&c<.5){this.tw=Math.min(1,(this.tw||0)+e*3);let ae=P&&P.tipo==="tocha"?Math.sin(P.u*Math.PI*4)*.28*Math.sin(P.u*Math.PI):0,re=o.b.chest.w;this.braco("R",un(re.x-.27+ae,re.y+.16+Math.sin(R*4*Math.PI)*.012*m,re.z+.4),this.tw,un(-.55,-.8,-.1))}else this.tw=0}},Zm=un(0,0,0),oM=i=>Math.hypot(i.x,i.z),Aa=(i,e,t,n,s,r=.6)=>{let o=Xt.clamp(Math.hypot(i,e),Math.max((t+n)*r,Math.abs(t-n)*1.03),(t+n)*.9985),l=Math.atan2(e,-i),a=Math.acos(Xt.clamp((t*t+o*o-n*n)/(2*t*o),-1,1)),c=Math.acos(Xt.clamp((n*n+o*o-t*t)/(2*n*o),-1,1));return[l+s*a,l-s*c]},Wc={hx:[7,3.6,0,-3.8,-7.6,-5.5,1,6.5],hy:[0,0,0,0,1.2,6,6.2,2],fx:[7.4,3.6,0,-3.8,-7.4,-4.6,2.4,7.2],fy:[0,0,0,0,1.4,6.6,6.4,2]},jm=["dy","dz","p","nk","hd","jw","fx","fp","hx","hp","tl","er","sp","kn"],$m={pe:[0,0,0,0,0,0,0,0,0,0,0,0,0,0],senta:[-.425,.15,.74,.02,.02,0,-.035,0,.43,1.02,1.15,0,.5,.22],uiva:[-.42,.155,.8,-.62,-1.02,.3,-.045,0,.43,1.02,1.15,.75,.5,.22],bebe:[-.085,.02,-.2,1.22,.92,.06,.11,.1,.02,0,.35,.25,.8,0],fareja:[-.03,.01,-.09,1.02,.55,0,.04,0,0,0,.45,0,.2,0],come:[-.1,.02,-.2,1.2,.74,.14,.12,.1,.02,0,.3,.2,.8,0],espreita:[-.075,0,-.03,.62,-.34,0,0,0,0,0,.25,.3,.1,0],deita:[-.425,0,.03,.04,.1,0,.235,1.28,.4,1.06,1.25,.1,.9,1.12]},qc=class{constructor(e){this.r=new lo(e),this.ph=Math.random(),this.w=0,this.tr=0,this.rn=0,this.t=Math.random()*50,this.pit=0,this.act="pe",this.P={},this.Vv={};for(let n of jm)this.P[n]=0,this.Vv[n]=0;this.yb=0;let t=this.r.b;this.L={},this.A={};for(let[n,s]of[["uarm","farm"],["farm","fcan"],["fcan","fpaw"],["thigh","shin"],["shin","hcan"],["hcan","hpaw"]]){let r=t[s+"L"].off;this.L[n]=Math.hypot(r.y,r.z),this.A[n]=Math.atan2(r.z,-r.y)}this.base=this.r.root.off.clone()}update(e,t,n,s=0,r=0,o){let l=Xt.smoothstep,a=(ae,re,Ee)=>{this[ae]+=(re-this[ae])*Math.min(1,e*Ee)};this.t+=e,a("w",Math.min(1,t/.6),7),a("tr",l(t,1.5,2.3),5),a("rn",l(t,4.2,5.6),5),a("yb",Xt.clamp(r,-2.5,2.5)*.11,5);let c=this.w,u=this.tr,h=this.rn,f=rn(rn(.8,1.42,u),2.5,h);this.ph=(this.ph+e*t/f)%1;let p=$m[t>.25?this.baixo?"espreita":"pe":this.act]||$m.pe,v=this.act==="come"&&t<.25?Math.min(1,Math.max(0,this.P.nk)):0;{let ae=e;for(;ae>0;){let re=Math.min(ae,.02);ae-=re,jm.forEach((Ee,Ue)=>{this.Vv[Ee]+=((p[Ue]-this.P[Ee])*34-this.Vv[Ee]*10.6)*re,this.P[Ee]+=this.Vv[Ee]*re})}}let x=this.P,m=this.ph,g=this.r,y=this.t,R=Math.sin(y*2.1),_=this.L,T=this.A,w=h*c,d=u*(1-h)*c,M=n?[n(.09,.28),n(-.09,.28),n(.09,-.4+x.hx),n(-.09,-.4+x.hx)]:[0,0,0,0],I=(M[0]+M[1])/2,P=(M[2]+M[3])/2;a("pit",Math.atan2(I-P,.68),8);let L=this.act==="uiva"?1:0,H=this.act==="bebe"?Math.min(1,Math.max(0,x.nk)):0,D=Math.sin(m*4*Math.PI)*.008*c*(1-u)+Math.sin(m*4*Math.PI+.9)*.02*d+(Nt(ci.up,m)-.045)*w,U=this.pit*(1-x.sp*.4)+x.p+Nt(ci.pt,m)*Ls*w,k=Nt(ci.sp,m)*Ls*w,W=Math.sin(m*2*Math.PI)*.035*c*(1-h),G=this.yb,ie=Math.sin(m*2*Math.PI+.5)*.035*c*(1-h),X=(I+P)/2,Z=Pn(W-G*.8).multiply(ao(ie)).multiply(It(-U+k*.8));g.put("hips",Z,un(0,this.base.y+X+D-.012-.36*Math.sin(this.pit+Nt(ci.pt,m)*Ls*w)+x.dy+R*.003,this.base.z+x.dz)),g.put("spine",Pn(W*.3+G*.2).multiply(It(-U+k*.1))),g.put("chest",Pn(-W+G).multiply(ao(-ie*.6)).multiply(It(-U-k*.55)));let he=rn(R*.012,Math.sin(m*4*Math.PI+.6)*rn(.035,.022,u),c)+H*Math.sin(y*8.5)*.035+L*Math.sin(y*5)*.02+v*(Math.sin(y*4.1)*.09+Math.max(0,Math.sin(y*1.3))*-.16),me=rn(rn(rn(0,.2,c),.16,u),.34,h)+x.nk,Pe=s*(1-h)*(1-Math.min(1,Math.abs(x.nk))),j=(1-c)*(1-Math.min(1,Math.abs(x.nk))),ve=U-x.p;g.put("neck",Pn(Pe*.45-W+G*1.9).multiply(It(-ve*.5+me+he))),g.put("head",Pn(Pe+v*Math.sin(y*6.3)*.13+G*2.4+j*(Math.sin(y*.37)*.32+Math.sin(y*.83+1)*.1)).multiply(ao(j*Math.sin(y*.29)*.07)).multiply(It(rn(me*.15,x.nk*.5+x.hd,Math.min(1,Math.abs(x.nk)*3))+he*.5-ve*.2))),g.put("jaw",Xc.copy(g.b.head.q).multiply(It(.02+w*.16+d*.1+Math.max(0,R)*.015+x.jw*(L?.8+.2*Math.sin(y*3.1):1)+H*Math.max(0,Math.sin(y*17))*.1,Qc)).clone());for(let ae of["L","R"])g.put("ear"+ae,Xc.copy(g.b.head.q).multiply(It(-w*.55-x.er*.7+Math.max(0,Math.sin(y*.9+(ae==="L"?1:0))-.96)*5,Qc)).clone());let Te=rn(.6,.24,Math.min(1,x.sp*1.4)),Fe=0;for(let[ae,re]of[["L",1],["R",-1]]){let Ee=ae==="R",Ue=Ee?0:.5,xe=(F,$,te)=>rn(rn(F,$,u),te,h)*c,ut=xe(Nt(Vc.fx,m+Ue)*Bs-.03,Nt(Wc.fx,m+Ue+.5)*Bs-.02,(Nt(Ee?ci.fx:ci.f2,m)-3)*Bs)-.03*(1-c)+x.fx,Ze=Math.max(0,xe(Nt(Vc.fy,m+Ue),Nt(Wc.fy,m+Ue+.5),Nt(Ee?ci.fy:ci.f2y,m)*.95)*Bs),Mt=xe(Nt(Vc.hx,m+Ue)*Bs,Nt(Wc.hx,m+Ue)*Bs,(Nt(Ee?ci.hx:ci.h2,m)+2)*Bs)+x.hx,ft=Math.max(0,xe(Nt(Vc.hy,m+Ue),Nt(Wc.hy,m+Ue),Nt(Ee?ci.hy:ci.h2y,m))*Bs);if(o&&c>.5){let F=Ze<.012,$=ft<.012;F&&!this["a"+ae]&&o(.09*re,.285+ut,t),$&&!this["b"+ae]&&o(.09*re,-.415+Mt,t),this["a"+ae]=F,this["b"+ae]=$}let We=g.b.chest.q;g.put("scap"+ae,Xc.copy(We).multiply(It(-(ut-x.fx)*.55,Qc)).clone());let at=g.put("uarm"+ae,Jm),et=ut-x.fx,Et=Mt-x.hx,Ot=.285+ut,E=M[Fe]+.06+Ze,O=T.fcan-Ze*5.5+et*.35+x.fp;Ze<.02&&(O+=Math.max(0,-et-.08)*-1.2);let K=Ot-Math.sin(O)*_.fcan,V=E+Math.cos(O)*_.fcan,[Y,Ae]=Aa(V-at.y,K-at.z,_.uarm,_.farm,-1,Te);g.put("uarm"+ae,Pn(G*.6).multiply(It(-(Y-T.uarm)))),g.put("farm"+ae,It(-(Ae-T.farm))),g.put("fcan"+ae,It(-(O-T.fcan))),g.put("fpaw"+ae,It(Ze>.015?Math.min(1.1,Ze*6):-this.pit));let de=g.put("thigh"+ae,Jm);Ot=-.415+Mt,E=M[2+Fe]+.07+ft,O=T.hcan-Et*.55+(Et<-.12?(Et+.12)*1.6:0)+Math.min(.5,ft*1.4)*(Et>0?1:-.3)+x.hp;let ue=Ot-Math.sin(O)*_.hcan,b=E+Math.cos(O)*_.hcan;[Y,Ae]=Aa(b-de.y,ue-de.z,_.thigh,_.shin,1,Te);let S=ao(-re*x.kn).multiply(Pn(re*x.sp*.25));g.put("thigh"+ae,S.clone().multiply(It(-(Y-T.thigh)))),g.put("shin"+ae,S.clone().multiply(It(-(Ae-T.shin)))),g.put("hcan"+ae,It(-(O-T.hcan))),g.put("hpaw"+ae,It(ft>.015?Math.min(1.2,ft*5):-this.pit)),Fe++}let Me=rn(rn(rn(0,-.35,c),-.5,u),-.8,h)-x.tl,Qe=rn(Math.sin(y*1.3)*.1,Math.sin(m*2*Math.PI)*.13,c)-G*1.6;for(let ae=1;ae<5;ae++)g.put("tail"+ae,Pn(Qe*(.5+ae*.35)+x.sp*(ae-1)*.18).multiply(It(-Me*(1+(ae-2.5)*(x.tl>.8?.1:-.1))+(ae-1)*.05*Math.sin(y*1.9-ae)*.4)))}};var Cf=Math.PI/180,Zc=(i,e,t)=>new N(i,e,t),aM=Zc(1,0,0),lM=Zc(0,1,0),cM=Zc(0,0,1),Mn=(i,e=new lt)=>e.setFromAxisAngle(aM,i),ms=(i,e=new lt)=>e.setFromAxisAngle(lM,i),Pf=(i,e=new lt)=>e.setFromAxisAngle(cM,i),gs=(i,e,t)=>i+(e-i)*t,e0=Xt.smoothstep,If=Xt.clamp,Df=new lt,Bf=new lt,t0=new lt,i0=["dy","dz","p","nk","hd","jw","fx","fl","fp","hx","hp","tl","er","sp","kn","cb"],s0={cervo:{px:.032,vt:[2.4,4.2],sa:1.18,cr:2.35,mn:.6,el:[.1,.34],nw:.1,nr:.3,er:.5,tw:-.05,tr:1.9,cap:11,nib:5.5,a:{hx:[1,-1,-2.5,-6,-7.5,-8.5,-4.5,3.5,7],hy:[0,0,0,0,0,1.5,3,4,0],fx:[5,4,2,-1,-4,-6.5,-7,-2.5,2],fy:[0,0,0,0,0,.5,2.5,4.5,4]},c:{hx:[7,-12.5,-14.5,-5.5,5],hy:[0,6,13,11,7],h2:[9,-12,-10.5,-2.5,7],h2y:[0,4,9,8,5],fx:[0,9.5,10.5,-9.5,-6],fy:[7,4,0,0,7],f2:[1,10.5,13.5,-2.5,-3],f2y:[6,4,0,0,5],up:[0,.06,.03,0,.06],pt:[4,1,-5,-6,-1],sp:[4,-4,-8,2,10]},pose:{pe:{},alerta:{nk:-.14,hd:.06,er:-.35,tl:-.3},come:{p:-.07,dy:-.01,nk:2.06,hd:-.1,fx:.1,er:.1,cb:.2},bebe:{p:-.12,dy:-.03,nk:2.1,hd:-.18,fx:.15,er:.2,cb:.24},deita:{dy:-.545,p:.02,nk:.05,hd:.05,fx:.16,fp:1.7,hx:.34,hp:1.15,sp:.9,kn:.75,tl:.1},morto:{nk:.55,hd:.2,fx:.1,fl:.05,hx:-.1,jw:.12,er:.4}}},coelho:{px:.0105,vt:[.9,1.8],sa:.34,cr:3.4,mn:.26,el:[0,0],nw:0,nr:.1,er:1.15,tw:0,tr:-.2,cap:6.5,nib:11,a:{hx:[3.5,-.5,-3.5,-7,-3.5,1.5,3.5,4],hy:[0,0,0,.5,2,3,0,0],ha:[0,0,0,-35,-30,-10,0,0],fx:[2.5,1,-2,-4,-6,-1.5,3.5,5.5],fy:[0,0,0,0,.5,2,2,0]},c:{hx:[-5.5,-11,-9.5,-1.5,8.5,5.5],hy:[0,7,10,7,4,0],ha:[-60,-95,-95,-60,-20,0],fx:[5.5,9,12,11.5,3.5,4],fy:[7,7,6,0,0,0],up:[.021,.042,.0525,.042,.021,0],pt:[14,8,0,-10,-8,0],sp:[-4,-12,-12,2,16,14],junto:1},pose:{pe:{},alerta:{p:.16,nk:-.3,hd:-.05,er:-.05},come:{p:-.08,nk:.72,hd:.42,er:.25},bebe:{p:-.12,nk:.75,hd:.35,er:.4},empina:{p:1.02,dy:.012,dz:-.012,nk:-.85,hd:.36,fl:.115,fx:-.03,fp:.9,er:-.1,hx:.012},deita:{dy:-.03,p:-.04,nk:.12,hd:.1,fx:.03,fp:.5,er:1.3},morto:{nk:.3,hd:.1,fx:.03,fl:.015,hx:-.05,hp:-.6,er:.7}}},urso:{px:.0225,vt:[2.2,3.8],sa:1.3,cr:2,mn:.42,el:[0,0],nw:.06,nr:.12,er:.4,tw:0,tr:0,cap:8.5,nib:4.5,gira:1,a:{hx:[-10,3,11,8,6,4,1,-3],hy:[1,4,2.5,0,0,0,0,0],ha:[-45,-35,-8,0,0,0,0,-12],fx:[-9,-12,-3,9,18,18,12,3],fy:[0,0,3,5,3,0,0,0]},c:{hx:[-25,-9,7,25,26,8,-8,-20],hy:[18,6,4,0,0,0,0,11],h2:[-13,3,19,26,14,-14,-25,-24],h2y:[10,5,3,0,0,10,20,19],ha:[-80,-50,-15,0,0,-5,-25,-60],fx:[16,6,-2,-8,6,26,28,22],fy:[3,0,0,0,14,19,13,7],f2:[-12,-13,-12,6,20,20,15,3],f2y:[0,1,5,12,18,9,3,0],up:[.04,0,0,0,.03,.05,.04,.06],pt:[-3,0,2,11,11,5,0,-4],sp:[-5,3,12,16,10,-4,-9,-8]},pose:{pe:{},alerta:{nk:-.18,hd:-.08},fareja:{p:-.05,nk:.62,hd:.3,fx:.04,cb:.12},come:{p:-.1,dy:-.03,nk:.85,hd:.42,fx:.1,cb:.18},bebe:{p:-.16,dy:-.05,nk:.95,hd:.3,fx:.14,cb:.22},ruge:{p:.02,nk:-.1,hd:-.16,jw:.95,er:.6},empina:{p:1.18,dy:.06,dz:.06,nk:-1.02,hd:.46,fl:.62,fx:-.26,fp:.5,hx:.2,jw:.45,er:.2},deita:{dy:-.52,p:-.02,nk:.3,hd:.18,fx:.3,fp:1,hx:.3,hp:.3,sp:.9,kn:.6},morto:{nk:.3,hd:.1}}}},n0=Object.fromEntries(i0.map(i=>[i,0])),Kc=class{constructor(e,t){this.E=t;let n=this.r=new lo(e),s=n.b;this.ph=Math.random(),this.t=Math.random()*50,this.act="pe",this.w=this.rn=this.yb=this.pit=0,this.P={...n0},this.Vv={...n0},this.L={},this.A={};let r=this.R0={};for(let a of n.o)r[a.n.name]=a.p?r[a.p.n.name].clone().add(a.off):a.off.clone();this.y0=r.hips.y,this.k=r.hips.y/.7,this.bz=[r.fpawL.z,r.hpawL.z],this.jz=[(r.uarmL.z+r.scapL.z)/2,r.thighL.z],this.bx=[r.fpawL.x,r.hpawL.x],this.py=[r.fpawL.y,r.hpawL.y],this.Lb=this.bz[0]-this.bz[1];for(let[a,c]of[["uarm","farm"],["farm","fcan"],["fcan","fpaw"],["thigh","shin"],["shin","hcan"],["hcan","hpaw"]]){let u=s[c+"L"].off;this.L[a]=Math.hypot(u.y,u.z),this.A[a]=Math.atan2(u.z,-u.y)}let o=(a,c)=>{let u=0,h=0;for(let f=0;f<a.length;f++){let p=(f+1)%a.length;c[f]===0&&c[p]===0&&a[f]>a[p]&&(u+=a[f]-a[p],h++)}return h?u/h*a.length*t.px:1},l=(a,c)=>{let u=0,h=0;return a.forEach((f,p)=>{c[p]===0&&(u+=f,h++)}),u/h};this.gh=t.sa/o(t.a.hx,t.a.hy),this.gf=t.sa/o(t.a.fx,t.a.fy),this.mh=l(t.a.hx,t.a.hy),this.mf=l(t.a.fx,t.a.fy)}update(e,t,n,s=0,r=0,o){let l=this.E,a=this.k,c=(We,at,et)=>{this[We]+=(at-this[We])*Math.min(1,e*et)};this.t+=e,c("w",Math.min(1,t/(.45*a+.15)),7),c("rn",e0(t,l.vt[0],l.vt[1]),6),c("yb",If(r,-2.5,2.5)*.1,5);let u=this.w,h=this.rn,f=gs(l.sa*Math.pow(If(t/(l.sa*.95),.25,1.8),.45),Math.max(l.sa*1.5,t/l.cr),h);this.ph=(this.ph+e*t/f)%1;let p=l.pose[t>.25&&this.act!=="morto"?"pe":this.act]||l.pose.pe,v=this.act==="empina"||this.act==="morto";for(let We=e;We>0;We-=.02){let at=Math.min(We,.02);for(let et of i0)this.Vv[et]+=(((p[et]||0)-this.P[et])*(v?26:30)-this.Vv[et]*10.2)*at,this.P[et]+=this.Vv[et]*at}let x=this.P,m=this.ph,g=this.r,y=this.t,R=Math.sin(y*(a<.4?7:2)),_=this.L,T=this.A,w=l.c,d=l.a,M=l.px,I=h*u,P=u*(1-h),L=this.bz[0],H=this.bz[1],D=this.bx[0],U=this.bx[1],k=n?[n(D,L),n(-D,L),n(U,H+x.hx),n(-U,H+x.hx)]:[0,0,0,0],W=(k[0]+k[1])/2,G=(k[2]+k[3])/2;c("pit",Math.atan2(W-G,this.Lb),8);let ie=this.act==="come"||this.act==="bebe"?If(x.nk,0,1):0,X=Nt(w.pt,m)*Cf*I,Z=Math.sin(m*4*Math.PI)*.01*P*a+(Nt(w.up,m)-.02*a)*I,he=this.pit*(1-x.sp*.4)+x.p+X,me=Nt(w.sp,m)*Cf*I,Pe=l.gira?.075:.035,j=Math.sin(m*2*Math.PI)*Pe*P,ve=this.yb,Te=Math.sin(m*2*Math.PI+.5)*Pe*P,Fe=(W+G)/2,Me=this.R0.hips.z;g.put("hips",ms(j-ve*.8).multiply(Pf(Te)).multiply(Mn(-he+me*.8)),Zc(0,this.y0+Fe+Z+Me*Math.sin(this.pit+X)+x.dy+R*.003*a,Me+x.dz)),g.put("spine",ms(j*.3+ve*.2).multiply(Mn(-he+me*.1+R*.004))),g.put("chest",ms(-j+ve).multiply(Pf(-Te*.6)).multiply(Mn(-he-me*.55+x.cb)));let Qe=gs(R*.01,Math.sin(m*4*Math.PI+.6)*.045,P)+ie*Math.sin(y*1.1)*.05+I*Math.sin(m*2*Math.PI)*.05,ae=gs(gs(0,l.nw,u),l.nr,h*u)+x.nk,re=Math.min(1,Math.abs(x.nk)),Ee=s*(1-h)*(1-re),Ue=(1-u)*(1-Math.min(1,Math.abs(x.nk)*1.2)),xe=he-x.p;g.put("neck",ms(Ee*.45-j+ve*1.9+ie*Math.sin(y*.37)*.22).multiply(Mn(-xe*.5+ae+Qe))),g.put("head",ms(Ee+ve*2.4+ie*Math.sin(y*.37+.3)*.28+Ue*(Math.sin(y*.37)*.42+Math.sin(y*.83+1)*.12)).multiply(Mn(gs(ae*.15,x.nk*.5+x.hd,Math.min(1,Math.abs(x.nk)*3))+Qe*.5-xe*.2))),g.put("jaw",Df.copy(g.b.head.q).multiply(Mn(.01+I*.06+x.jw*(.85+.15*Math.sin(y*9))+ie*(.05+.07*Math.max(0,Math.sin(y*l.nib*2))),Bf)).clone());for(let We of["L","R"]){let at=We==="L"?1:-1;g.put("ear"+We,Df.copy(g.b.head.q).multiply(Mn(-I*l.er-x.er*.8+Math.max(0,Math.sin(y*.7+at)-.93)*6,Bf)).multiply(ms(Math.max(0,Math.sin(y*.53+at*1.7)-.7)*1.6*at*(1-I))).clone())}let ut=gs(l.mn,.16,Math.min(1,x.sp*1.4)),Ze=0;for(let[We,at]of[["L",1],["R",-1]]){let et=We==="R",Et=et?0:.5,Ot=w.junto?et?0:.06:0,E=(B,se,fe)=>et||!se?Nt(B,m+(se||w.junto?et?0:Ot:Et)+(fe||0)):Nt(se,m),O=(Nt(d.fx,m+Et)-this.mf)*M*this.gf*P+(E(w.fx,w.f2)*M+this.jz[0]-L)*I,K=Math.max(0,Nt(d.fy,m+Et)*M*Math.min(1.3,this.gf)*P+E(w.fy,w.f2y)*M*I)+Math.max(0,x.fl),V=(Nt(d.hx,m+Et)-this.mh)*M*this.gh*P+(E(w.hx,w.h2)*M+this.jz[1]-H)*I,Y=Math.max(0,Nt(d.hy,m+Et)*M*Math.min(1.3,this.gh)*P+E(w.hy,w.h2y)*M*I),Ae=((d.ha?Nt(d.ha,m+Et):0)*P+(w.ha?E(w.ha):0)*I)*Cf;if(o&&u>.5){let B=K<.012*a,se=Y<.012*a;B&&!this["a"+We]&&o(D*at,L+O,t),se&&!this["b"+We]&&o(U*at,H+V,t),this["a"+We]=B,this["b"+We]=se}let de=Math.min(1,1-x.fl/(.3*a+.02));g.put("scap"+We,Df.copy(g.b.chest.q).multiply(Mn(-O*.5/a,Bf)).clone());let ue=g.put("uarm"+We,t0),b=L+O+x.fx,S=k[Ze]*Math.max(0,de)+this.py[0]+K,F=T.fcan-(K-Math.max(0,x.fl))*4.6/a+O*.35/a+x.fp;if(K<.02*a&&(F+=Math.max(0,-O/a-.08)*-1.1),x.fl>.01){let B=e0(x.fl,0,.1*a+.02);b=gs(b,ue.z+(.1+x.fx*.4)*a,B),S=gs(S,ue.y-(_.uarm+_.farm)*.92,B)}let $=b-Math.sin(F)*_.fcan,te=S+Math.cos(F)*_.fcan,[oe,ce]=Aa(te-ue.y,$-ue.z,_.uarm,_.farm,-1,ut);g.put("uarm"+We,ms(ve*.6).multiply(Mn(-(oe-T.uarm)))),g.put("farm"+We,Mn(-(ce-T.farm))),g.put("fcan"+We,Mn(-(F-T.fcan))),g.put("fpaw"+We,Mn(K>.015*a?Math.min(1,K*5/a):-this.pit));let Q=g.put("thigh"+We,t0);if(b=H+V+x.hx,S=k[2+Ze]+this.py[1]+Y,F=T.hcan+x.hp+(d.ha?Ae:(-V*.55+(V<-.12*a?(V+.12*a)*1.6:0)+Math.min(.5,Y*1.4)*(V>0?1:-.3))/a),d.ha){let B=Math.max(0,-Ae);S+=Math.sin(Math.min(1.2,B))*_.hcan*.1}let ee=b-Math.sin(F)*_.hcan,ge=S+Math.cos(F)*_.hcan;[oe,ce]=Aa(ge-Q.y,ee-Q.z,_.thigh,_.shin,1,ut);let De=Pf(-at*x.kn).multiply(ms(at*x.sp*.25));g.put("thigh"+We,De.clone().multiply(Mn(-(oe-T.thigh)))),g.put("shin"+We,De.clone().multiply(Mn(-(ce-T.shin)))),g.put("hcan"+We,Mn(-(F-T.hcan))),g.put("hpaw"+We,Mn(Y>.015*a?Math.min(1.1,Y*4/a):-this.pit)),Ze++}let Mt=gs(l.tw*u,l.tr,h*u)-x.tl,ft=Math.sin(y*1.3)*.06+(Math.sin(y*.6)>.8?Math.sin(y*14)*.25:0)*(1-u)-ve*1.2;for(let We=1;We<5;We++)g.put("tail"+We,ms(ft*(.4+We*.2)).multiply(Mn(Mt*(1-(We-1)*.06)-he*.5)))}};var Lf=Math.PI*2,wi=Xt.clamp,vs=(i,e)=>Math.atan2(Math.sin(i-e),Math.cos(i-e)),hM={cervo:{anda:1.05,foge:8.7,ac:2.2,giro:2.4,r:.38,ve:100,casa:20,medo:{P:[7.5,13],L:11,U:9},alerta:1.75,folego:8,peg:.075,bal:.4,larg:.15},coelho:{anda:.55,foge:6.4,ac:4.5,giro:6,r:.14,ve:55,casa:9,medo:{P:[3.8,7.5],L:7,U:5},alerta:1.8,folego:5,peg:.035,bal:.16,larg:.055},urso:{anda:1.05,foge:6.6,ac:1.8,giro:1.7,r:.62,ve:110,casa:26,peg:.17,bal:.6,larg:.3}},jc=class{constructor(e){this.c=e,this.L=[],this.caca=null,this.prox=25,this.r=4711,this.kills=0}rnd(){return(this.r=this.r*16807%2147483647)/2147483647}lugar(e,t,n,s){let{ter:r,solids:o,P:l}=this.c;for(let a=0;a<240;a++){let c=this.rnd()*Lf,u=Math.sqrt(this.rnd())*n*(1+a/120),h=e+Math.cos(c)*u,f=t+Math.sin(c)*u;if(!(h<6||f<6||h>234||f>144||r.y(h,f)<.45||r.s(r.g,h,f)<.75)&&!(s&&Math.hypot(h-l().x,f-l().z)<s)&&!o.some(p=>Math.hypot(p[0]-h,p[1]-f)<p[2]+1.1))return[h,f]}return[e,t]}cria(e,t,n,s,r,o){let[l,a]=this.lugar(n,s,7),c=this.L.length;t.scale.setScalar(o),this.c.scene.add(t);let u={esp:e,pr:hM[e],g:t,x:l,z:a,y:0,a:this.rnd()*Lf,v:0,tv:0,ta:0,t:1+this.rnd()*6,act:"pe",hx:l,hz:a,an:new Kc(t,s0[e]),s:o,id:100+c,grupo:r,vivo:!0,medo:0,fol:1,rola:0,vr:0,base:[n,s]};return this.L.push(u),u}assusta(e,t,n,s){let r=e.pr;if(e.vivo){if(e.medo<=0)for(let o of this.L)o!==e&&o.vivo&&o.grupo===e.grupo&&o.medo<=0&&Math.hypot(o.x-e.x,o.z-e.z)<22&&(o.medo=.15+this.rnd()*.5,o.fx=t,o.fz=n,o.espera=this.rnd()*.45);e.medo=2.6+this.rnd()*2,e.fx=t,e.fz=n,e.goal=null,e.espera=e.espera||0}}morre(e){e.vivo=!1,e.act="morto",e.tv=0,e.medo=0,e.goal=null,e.lado=this.rnd()<.5?1:-1,e.fim=0,this.kills++}passo(e,t){let{ter:n,P:s,lobos:r,bebidas:o,seco:l,HI:a}=this.c,c=r(),u=s();this.cacada(e,t);for(let h of this.L){let f=h.pr,p=()=>this.rnd();if(h.t-=e,h.fol=Math.min(1,h.fol+e*.06),!h.vivo){this.corpo(h,e);continue}let v=Math.hypot(u.x-h.x,u.z-h.z);if(h.esp==="urso"){this.urso(h,e,t,v),this.anda(h,e,t);continue}let x=null,m=9e9,g=null,y=9e9,R=(_,T,w)=>{let d=Math.hypot(_-h.x,T-h.z);d<w&&d<m&&(m=d,x=[_,T]),d<w*f.alerta&&d<y&&(y=d,g=[_,T])};R(u.x,u.z,f.medo.P[u.v>3?1:0]);for(let _ of c)R(_.x,_.z,f.medo.L*(_.v>4?1.5:_.caca?.8:.62));for(let _ of this.L)_.esp==="urso"&&_.vivo&&R(_.x,_.z,f.medo.U*(_.v>3?1.5:.8));if(x&&this.assusta(h,x[0],x[1],t),h.espera>0)h.espera-=e,h.v<.5&&(h.act="alerta",h.tv=0);else if(h.medo>0){h.medo-=e,h.fol=Math.max(.35,h.fol-e/f.folego*.65);let T=Math.atan2(h.x-h.fx,h.z-h.fz);h.esp==="coelho"?T+=Math.sin(t*5.2+h.id)*.85:T+=Math.sin(t*.9+h.id*2)*.35,Math.hypot(h.x-118,h.z-74)>78&&(T=Math.atan2(118-h.x,74-h.z)*.5+T*.5),h.ta=T,h.tv=f.foge*(.62+.38*h.fol)*(.96+h.id%5*.02),h.act="pe",h.medo<=0&&(h.tv=0,h.act=h.esp==="coelho"&&p()<.5?"empina":"alerta",h.t=3+p()*3,h.hx=h.x,h.hz=h.z,h.virar=[h.fx,h.fz])}else if(g&&h.act!=="morto"&&y<9e9&&!h.goal)h.tv=0,h.act=h.esp==="coelho"&&(h.id+(t/9|0))%3===0?"empina":"alerta",h.olha=g,h.t=Math.max(h.t,1.2+p());else if(h.goal){let _=h.goal[0]-h.x,T=h.goal[1]-h.z,w=Math.hypot(_,T);w<.25||h.t<-45?(h.tv=0,h.a-=wi(vs(h.a,h.goal[2]),-2*e,2*e),(Math.abs(vs(h.a,h.goal[2]))<.15||h.t<-45)&&(h.act="bebe",h.t=6+p()*5,h.goal=null)):(h.ta=Math.atan2(_,T),h.tv=Math.min(f.anda*1.25,.25+w*.6))}else if(h.t<=0){let _=p(),T=Math.hypot(h.hx-h.x,h.hz-h.z);if(h.olha=null,_<.46)h.tv=0,h.act="come",h.t=5+p()*9;else if(_<.54)h.tv=0,h.act=h.esp==="coelho"&&p()<.5?"empina":"alerta",h.t=2+p()*3;else if(_<.6)h.tv=0,h.act="deita",h.t=14+p()*16;else if(_<.67&&o()){let w=null,d=55;for(let M of o()){let I=Math.hypot(M[0]-h.x,M[1]-h.z)+p()*14;I<d&&!this.L.some(P=>P!==h&&Math.hypot(P.x-M[0],P.z-M[1])<2)&&l(h.x,h.z,M[0],M[1])&&(d=I,w=M)}if(w){let M=h.esp==="coelho"?.44:-.06;h.goal=[w[0]+Math.sin(w[2])*M,w[1]+Math.cos(w[2])*M,w[2]],h.act="pe",h.t=0}else h.t=.5}else{h.act="pe",h.tv=f.anda*(.8+p()*.4),h.t=2+p()*(h.esp==="coelho"?1.6:5);let w=h.hx,d=h.hz,M=this.L.find(I=>I.vivo&&I.grupo===h.grupo);M&&M!==h?(w=M.x,d=M.z):p()<.25&&(h.hx=h.x+(p()-.5)*14,h.hz=h.z+(p()-.5)*14),h.ta=Math.hypot(w-h.x,d-h.z)>f.casa*.5||T>f.casa?Math.atan2(w-h.x,d-h.z)+(p()-.5)*.7:h.a+(p()-.5)*2.4}}this.anda(h,e,t)}}urso(e,t,n,s){let r=this.c.P(),o=e.pr,l=()=>this.rnd(),a=Math.atan2(r.x-e.x,r.z-e.z);if(e.cd=(e.cd||0)-t,e.fase){e.ft-=t,e.fase==="empina"?(e.tv=0,e.act="empina",e.a-=wi(vs(e.a,a),-1.5*t,1.5*t),e.ft<0&&(e.fase="ruge",e.ft=1.7)):e.fase==="ruge"?(e.tv=0,e.act="ruge",e.a-=wi(vs(e.a,a),-2*t,2*t),e.ft<0&&(s<7.5&&!e.foi?(e.fase="corre",e.ft=2.2,e.foi=1):(e.fase=null,e.cd=16,e.foi=0,e.act="pe",e.t=5,e.tv=o.anda*1.3,e.ta=a+Math.PI+(l()-.5)))):e.fase==="corre"&&(e.act="pe",e.tv=o.foge,e.ta=a,(s<2.6||e.ft<0)&&(e.fase="ruge",e.ft=1.9,e.tv=0,e.v*=.4));return}if(s<9&&e.cd<0&&!r.swim){e.fase=s<5?"ruge":"empina",e.ft=2.3,e.goal=null;return}if(e.t<=0){let c=l(),u=Math.hypot(e.hx-e.x,e.hz-e.z);c<.3?(e.tv=0,e.act="come",e.t=5+l()*7):c<.46?(e.tv=0,e.act="fareja",e.t=3+l()*4):c<.52?(e.tv=0,e.act="empina",e.t=4+l()*3):c<.6?(e.tv=0,e.act="deita",e.t=16+l()*18):(e.act="pe",e.tv=o.anda*(.85+l()*.4),e.t=4+l()*7,e.ta=u>o.casa?Math.atan2(e.hx-e.x,e.hz-e.z):e.a+(l()-.5)*2.2)}}anda(e,t,n){let{ter:s,free:r,cam:o,peg:l,anel:a,resp:c,balanco:u,furSet:h,frus:f,T0:p}=this.c,v=e.pr,x=e.a,m=e.v,g=e.v>3;if(e.tv>0&&!e.goal){let _=0;for(let T of[0,.4,-.4,.8,-.8,1.3,-1.3,2,-2,2.8]){let w=e.ta+T,d=g?2:1,M=Math.sin(w),I=Math.cos(w),P=e.esp==="coelho"?.6:1.2;if(s.y(e.x+M*P,e.z+I*P)>.06&&s.y(e.x+M*P*2.2*d,e.z+I*P*2.2*d)>.06){T&&(e.ta=w),_=1;break}}_||(e.ta=Math.atan2(s.y(e.x+1.5,e.z)-s.y(e.x-1.5,e.z),s.y(e.x,e.z+1.5)-s.y(e.x,e.z-1.5)))}let y=e.tv>0&&Math.abs(e.an.P.dy)>.12*e.an.k&&e.v<.4&&e.medo<=0,R=y?0:e.tv;if(e.v+=(R-e.v)*Math.min(1,t*(R>e.v?v.ac:3.4)),R>.1){let _=v.giro*(g?1.15:1);e.a-=wi(vs(e.a,e.ta)*4,-_,_)*t}else{let _=e.virar||(e.act==="alerta"||e.act==="empina"?e.olha:null);if(_){let T=vs(e.a,Math.atan2(_[0]-e.x,_[1]-e.z));Math.abs(T)>.9?e.a-=wi(T,-1.6,1.6)*t:e.virar=null}}[e.x,e.z]=r(e.x+Math.sin(e.a)*e.v*t,e.z+Math.cos(e.a)*e.v*t,v.r),e.y=Math.max(s.y(e.x,e.z),-.4),e.g.position.set(e.x,e.y,e.z),e.g.rotation.order="YXZ",e.g.rotation.y=e.a,t>0&&(e.tr=(e.tr||0)+(vs(e.a,x)/t-(e.tr||0))*Math.min(1,t*6)),e.g.rotation.z=wi(-e.tr*e.v*.018,-.24,.24),this.mostra(e,t,n)}mostra(e,t,n){let{ter:s,P:r,cam:o,peg:l,anel:a,resp:c,balanco:u,furSet:h,frus:f,T0:p}=this.c,v=e.pr,x=Math.hypot(e.x-o.position.x,e.z-o.position.z),m=r();if(e.g.visible=x<v.ve&&(x<12||f(e.x,e.y+.6,e.z,2.2)),e.dt=(e.dt||0)+t,!e.g.visible||x>40&&(e.id+this.fc)%2)return;let g=e.dt;e.dt=0;let y=Math.sin(e.a),R=Math.cos(e.a),_=e.medo>0?null:e.olha||(Math.hypot(m.x-e.x,m.z-e.z)<12?[m.x,m.z]:null),T=_?wi(vs(Math.atan2(_[0]-e.x,_[1]-e.z),e.a),-1.1,1.1):0;e.lk=(e.lk||0)+(T-(e.lk||0))*Math.min(1,g*3),e.an.act=e.act,e.an.update(g,e.v<.1?0:e.v/e.s,e.vivo?(w,d)=>(s.y(e.x+(w*R+d*y)*e.s,e.z+(d*R-w*y)*e.s)-e.y)/e.s:null,e.lk,e.tr||0,x<24?(w,d)=>{let M=e.x+(w*R+d*y)*e.s,I=e.z+(d*R-w*y)*e.s;s.y(M,I)<-.02?(a(M,I,.35),c().solta(M,.02,I,4+e.v|0,.4+e.v*.12)):l().poe(M,I,e.a,p(),1,v.peg*e.s)}:null),x<30&&u(e,e.g,e.v,e.a,g,v.bal),e.g.traverse(w=>{w.userData.base?h(w,x):w.isMesh&&(w.name==="olhos"||w.name==="garra"||w.name==="bigode")&&(w.visible=x<(w.name==="bigode"?5:16))})}fere(e){e.vidas=(e.vidas??{cervo:2,coelho:1,urso:8}[e.esp])-1;let t=this.c.P();return e.vidas<=0?(this.morre(e),e.jog=14,e.vidas=void 0,{cervo:6,coelho:1,urso:14}[e.esp]):(e.esp==="urso"?(e.fase="ruge",e.ft=.8,e.foi=0):this.assusta(e,t.x,t.z,0),0)}corpo(e,t){let{ter:n}=this.c;if(e.jog>0&&(e.jog-=t)<=0&&(e.fim=.01),e.v*=Math.exp(-t*3),e.x+=Math.sin(e.a)*e.v*t,e.z+=Math.cos(e.a)*e.v*t,e.vr+=((1.5*e.lado-e.rola)*30-e.vr*7)*Math.min(t,.03),e.rola+=e.vr*Math.min(t,.03),Math.abs(e.rola)>1.56&&(e.rola=1.56*e.lado,e.vr*=-.2),e.y=n.y(e.x,e.z),e.g.position.set(e.x,e.y+e.pr.larg*e.s*Math.sin(Math.abs(e.rola))-(e.fim>0?e.fim*.1:0),e.z),e.g.rotation.set(0,e.a,e.rola),this.mostra(e,t),e.fim>0&&(e.fim+=t,e.fim>8)){let[s,r]=this.lugar(e.base[0],e.base[1],30,42);Object.assign(e,{x:s,z:r,hx:s,hz:r,vivo:!0,act:"come",t:6,rola:0,vr:0,fim:0,fol:1,v:0,medo:0,olha:null,virar:null})}}cacada(e,t){let n=this.c.lobos(),s=this.caca;if(!s){if(this.prox-=e,this.prox>0||!n.length)return;this.prox=12;let c=null;for(let h of n)if(!(h.medoP>0))for(let f of this.L){if(f.esp==="urso"||!f.vivo)continue;let p=Math.hypot(f.x-h.x,f.z-h.z)*(f.esp==="coelho"?1.15:1);p<62&&(!c||p<c.d)&&this.c.seco(h.x,h.z,f.x,f.z)&&(c={d:p,b:f,w:h})}if(!c)return;let u=n.filter(h=>Math.hypot(h.x-c.w.x,h.z-c.w.z)<48).sort((h,f)=>Math.hypot(h.x-c.b.x,h.z-c.b.z)-Math.hypot(f.x-c.b.x,f.z-c.b.z)).slice(0,c.b.esp==="coelho"?2:5);this.caca={b:c.b,lobos:u,fase:"chega",t:0},u.forEach((h,f)=>{h.caca=1,h.vaga=f,h.goal=null});return}s.t+=e;let r=s.b,o=c=>{for(let u of s.lobos)u.caca=0,u.act="pe",u.t=.5,u.hx=u.x*.4+u.hx*.6,u.hz=u.z*.4+u.hz*.6;this.caca=null,this.prox=c},l=s.lobos.map(c=>Math.hypot(c.x-r.x,c.z-r.z)),a=Math.min(...l);if(s.fase==="chega")a<9||r.medo>0?(s.fase="corre",s.t=0,this.assusta(r,s.lobos[l.indexOf(a)].x,s.lobos[l.indexOf(a)].z,t)):s.t>50&&o(30);else if(s.fase==="corre"){let c=l.filter(u=>u<2.6).length;a<(r.esp==="coelho"?.75:1.15)&&(r.esp==="coelho"||c>1||s.lobos.length<2||s.t>9)?(this.morre(r),s.fase="come",s.t=0):(s.t>17||a>34)&&o(45+this.rnd()*40)}else s.t>(r.esp==="coelho"?15:34)&&(r.fim=.01,o(80+this.rnd()*80))}lobo(e,t,n){let s=this.caca;if(!s||!e.caca)return!1;let r=s.b,o=e.vaga,l=s.lobos.length,a=r.x-e.x,c=r.z-e.z,u=Math.hypot(a,c);if(e.t=1,s.fase==="chega"){let h=(o-(l-1)/2)*.38*wi(u/14,0,1);e.ta=Math.atan2(a,c)+h,e.tv=u>26?3.2:u>14?1.3:.85,e.act="pe",e.baixo=u<26?1:0}else if(s.fase==="corre"){e.baixo=0;let h=wi(u/9,0,1.1),f=r.x+Math.sin(r.a)*r.v*h,p=r.z+Math.cos(r.a)*r.v*h,v=(o%2?1:-1)*Math.ceil(o/2)*1.1*wi(u/6,0,1);e.ta=Math.atan2(f-e.x,p-e.z)+Math.atan2(v,Math.max(3,u)),e.tv=u<1?Math.max(r.v,1):8.9-o*.15,e.act="pe"}else{e.baixo=0;let h=r.esp==="coelho",f=r.a+Math.PI/2*-r.lado*0+(o+.5)/l*Lf,p=h?.72:1.02,v=h?.12:.62,x=r.x-Math.cos(r.a)*v*r.lado*r.s,m=r.z+Math.sin(r.a)*v*r.lado*r.s,g=x+Math.sin(f)*p,y=m+Math.cos(f)*p*1,R=g-e.x,_=y-e.z,T=Math.hypot(R,_);if(T>.3&&e.act!=="come")e.ta=Math.atan2(R,_),e.tv=Math.min(3.1,.35+T*.8),e.act="pe";else{e.tv=0;let w=Math.atan2(x-e.x,m-e.z);e.a-=wi(vs(e.a,w),-2.4*t,2.4*t),e.act="come"}}return!0}};var th=class{async load(e,t=""){let n=this.m=await(await fetch(e+"terra.json"+t)).json(),s=(await fetch(e+"terra.bin"+t)).body.pipeThrough(new DecompressionStream("gzip")),r=new Int16Array(await new Response(s).arrayBuffer()),o=n.nx*n.ny,{nx:l,ny:a}=n,c=[];for(let p=0;p<7;p++){let v=new Float32Array(o),x=[.001,1/500,1/3e4,1/3e4,1/2e4,1/2e4,1/2e4][p];for(let m=0;m<a;m++){let g=0;for(let y=0;y<l;y++)g=g+r[p*o+m*l+y]<<16>>16,v[m*l+y]=g*x}c.push(v)}[this.h,this.d,this.g,this.o,this.fx,this.fy,this.rio]=c;{let p=(await fetch(e+"onda.bin"+t)).body.pipeThrough(new DecompressionStream("gzip")),v=new Int16Array(await new Response(p).arrayBuffer()),x=this.tau=new Float32Array(o);for(let m=0;m<a;m++){let g=0;for(let y=0;y<l;y++)g+=v[m*l+y],x[m*l+y]=g/2e3}}{let p=new Uint8Array(o*4);for(let x=0;x<o;x++)p[x*4]=127.5+c[4][x]*127,p[x*4+1]=127.5+c[5][x]*127,p[x*4+2]=c[6][x]*255,p[x*4+3]=c[2][x]*255;let v=this.mask=new Nn(p,l,a);v.minFilter=v.magFilter=Ct,v.needsUpdate=!0}let u=new Uint16Array(o*4),h=Ui.toHalfFloat;for(let p=0;p<o;p++)u[p*4]=h(this.h[p]),u[p*4+1]=h(this.d[p]),u[p*4+2]=h(this.tau[p]),u[p*4+3]=h(this.o[p]);let f=this.tex=new Nn(u,l,a,kn,jt);f.minFilter=f.magFilter=Ct,f.needsUpdate=!0,this.shade=new Uint8Array(o).fill(255),this.map=new nt(n.x0,n.z0,1/(l*n.px),1/(a*n.px)),this.half=new Le(.5/l,.5/a)}s(e,t,n){let s=this.m,r=(t-s.x0)/s.px,o=(n-s.z0)/s.px;r=Math.max(0,Math.min(s.nx-1.001,r)),o=Math.max(0,Math.min(s.ny-1.001,o));let l=Math.floor(r),a=Math.floor(o),c=r-l,u=o-a,h=a*s.nx+l;return(e[h]*(1-c)+e[h+1]*c)*(1-u)+(e[h+s.nx]*(1-c)+e[h+s.nx+1]*c)*u}y(e,t){return this.s(this.h,e,t)}blob(e,t,n,s){let r=this.m,o=Math.ceil(n/r.px),l=Math.round((e-r.x0)/r.px),a=Math.round((t-r.z0)/r.px);for(let c=-o;c<=o;c++)for(let u=-o;u<=o;u++){let h=Math.hypot(u,c)*r.px/n;if(h>=1||l+u<0||a+c<0||l+u>=r.nx||a+c>=r.ny)continue;let f=(a+c)*r.nx+l+u,p=1-s*(1-h*h)*(1-h*h);this.shade[f]=Math.round(this.shade[f]*p)}}shadeTex(){let e=new Nn(this.shade,this.m.nx,this.m.ny,ar,Rn);return e.minFilter=e.magFilter=Ct,e.unpackAlignment=1,e.needsUpdate=!0,e}},Xi="uniform sampler2D tMk; uniform sampler2D tH; uniform vec4 uMap; uniform vec2 uHalf; vec4 ter(vec2 p){ return texture2D(tH,clamp((p-uMap.xy)*uMap.zw+uHalf,0.,1.)); } vec4 msk(vec2 p){ vec4 m=texture2D(tMk,clamp((p-uMap.xy)*uMap.zw+uHalf,0.,1.)); m.xy=m.xy*2.-1.; return m; }",r0=[[.86,.51,23,.115],[.98,-.2,13.5,.07],[.55,.83,7.6,.04],[-.25,.97,4.7,.022]],uM=`void waves(vec2 p,float t,float a,out vec3 o,out vec2 g){ o=vec3(0.); g=vec2(0.); vec4 W; ${r0.map(i=>`W=vec4(${i.map(e=>e.toFixed(4)).join(",")}); { float k=6.28318/W.z,c=sqrt(9.8*k),f=k*dot(W.xy,p)-c*t; o.y+=W.w*sin(f); o.xz+=W.xy*W.w*.75*cos(f); g+=W.xy*k*W.w*cos(f); }`).join(`
`)} o*=a; g*=a; }`,o0=(i,e,t,n)=>{let s=0;for(let[r,o,l,a]of r0){let c=6.28318/l,u=Math.sqrt(9.8*c);s+=a*Math.sin(c*(r*i+o*e)-u*t)}return s*n},nh="float h1(vec2 p){ vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z);} float n2(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);} float fb(vec2 p){ return n2(p)*.5+n2(p*2.1+7.)*.28+n2(p*4.3+3.)*.15+.035; }",fM=`uniform sampler2D tNo; float fbt(vec2 p){ return texture2D(tNo,p*.03125).r; }
`,$c=(i,e)=>{let t=Math.imul(i|0,374761393)^Math.imul(e|0,668265263);return t=Math.imul(t^t>>>13,1274126177),((t^t>>>16)>>>0)/4294967296},ur=(i,e,t)=>{let n=Math.floor(i),s=Math.floor(e),r=i-n,o=e-s,l=r*r*(3-2*r),a=o*o*(3-2*o),c=v=>t?(v%t+t)%t:v,u=c(n),h=c(n+1),f=c(s),p=c(s+1);return($c(u,f)*(1-l)+$c(h,f)*l)*(1-a)+($c(u,p)*(1-l)+$c(h,p)*l)*a};function a0(){let e=new Uint8Array(262144);for(let n=0;n<512;n++)for(let s=0;s<512;s++){let r=s/16,o=n/16;e[n*512+s]=255*(ur(r,o,32)*.5+ur(r*2+200,o*2+200,64)*.28+ur(r*4+900,o*4+900,128)*.15+.035)}let t=new Nn(e,512,512,ar);return t.wrapS=t.wrapT=qn,t.magFilter=Ct,t.minFilter=Zn,t.generateMipmaps=!0,t.unpackAlignment=1,t.needsUpdate=!0,t}var ih=`/* fase da onda no ponto: 0 = crista passando. Cada onda nasce no mar aberto e viaja at\xE9 a praia, mais devagar no raso */
float sPh(vec4 t4,float t){ return t/6.4-t4.b; } float lam(float dep){ return 6.4*clamp(1.05+1.75*sqrt(max(dep,0.)),1.05,4.6); }
float lvlp(float ph,vec2 p,float t,float sea){ float u=fract(ph); float g=smoothstep(0.,.20,u)*(1.-smoothstep(.20,.94,u)); g*=.80+.55*(n2(p*.34+floor(ph)*7.3)-.5)+.30*(n2(p*1.15-floor(ph)*3.1)-.5)+.20; return mix(.008*sin(t*1.3+p.x*.8+p.y*.5),g*.27-.035,sea); }
float forca(float n,vec2 p){ return .52+.95*n2(p*.021+n*vec2(3.7,9.1)); }
float wav(vec2 p,float t,vec4 t4,float sea){ float s=-t4.g; if(s<-.5||s>62.||sea<.01) return 0.; float ph=sPh(t4,t),n=floor(ph),u=ph-n,L=lam(-t4.r),k=smoothstep(60.,5.,s),k2=k*k,b=u*L,f=(1.-u)*L,wb=mix(5.2,1.9,k),wf=mix(5.,1.45,k2); float A=mix(.07,.46,k2)*smoothstep(62.,48.,s)*smoothstep(-.4,3.8,s)*sea*mix(.55,1.,t4.a); return A*(exp(-b*b/(2.*wb*wb))*forca(n,p)+exp(-f*f/(2.*wf*wf))*forca(n+1.,p)); }
float nivel(vec2 p,float t,vec4 t4,float sea){ float s=-t4.g; return wav(p,t,t4,sea)+(s<9.?lvlp(sPh(t4,t),p,t,sea)*(1.-smoothstep(1.,9.,s)):0.); }`,dM=`#define NR 12
uniform vec4 uRip[NR]; uniform int uNR; vec3 rip(vec2 p,float t){ vec3 o=vec3(0.); for(int i=0;i<NR;i++){ if(i>=uNR) break; vec4 r=uRip[i]; vec2 d=p-r.xy; float l=length(d),a=t-r.z; if(a<0.||a>3.2||l>4.5) continue; float x=l-a*1.05-.06; float e=exp(-x*x*9.)*exp(-a*1.25)*r.w*smoothstep(0.,.12,l); o.xy+=d/max(l,.01)*cos(x*15.)*e; o.z+=max(0.,sin(x*15.+1.))*e; } return o; }`,Ff=i=>i-Math.floor(i),eh=(i,e)=>{let t=Ff(i*.1031),n=Ff(e*.1031),s=t,r=t*(n+33.33)+n*(s+33.33)+s*(t+33.33);return t+=r,n+=r,s+=r,Ff((t+n)*s)},Nf=(i,e)=>{let t=Math.floor(i),n=Math.floor(e),s=i-t,r=e-n;return s=s*s*(3-2*s),r=r*r*(3-2*r),(eh(t,n)*(1-s)+eh(t+1,n)*s)*(1-r)+(eh(t,n+1)*(1-s)+eh(t+1,n+1)*s)*r},co=(i,e,t)=>(t=Math.min(1,Math.max(0,(t-i)/(e-i))),t*t*(3-2*t));function l0(i,e,t,n){let s=-i.s(i.d,e,t),r=1-i.s(i.rio,e,t),o=n/6.4-i.s(i.tau,e,t),l=Math.floor(o),a=o-l,c=h=>.52+.95*Nf(e*.021+h*3.7,t*.021+h*9.1),u=0;if(s<62&&s>-.5&&r>.01){let h=6.4*Math.min(4.6,Math.max(1.05,1.05+1.75*Math.sqrt(Math.max(-i.y(e,t),0)))),f=co(60,5,s),p=f*f,v=a*h,x=(1-a)*h,m=5.2+(1.9-5.2)*f,g=5+(1.45-5)*p;u=(.07+.39*p)*co(62,48,s)*co(-.4,3.8,s)*r*(.55+.45*i.s(i.o,e,t))*(Math.exp(-v*v/(2*m*m))*c(l)+Math.exp(-x*x/(2*g*g))*c(l+1))}if(s<9){let h=co(0,.2,a)*(1-co(.2,.94,a))*(1+.55*(Nf(e*.34+l*7.3,t*.34+l*7.3)-.5)+.3*(Nf(e*1.15-l*3.1,t*1.15-l*3.1)-.5));u+=(h*.27-.035)*r*(1-co(1,9,s))}return u}var Qi=16;function ya(i,e){let t=[],n=[],s=Qi/i;for(let o=0;o<=i;o++)for(let l=0;l<=i;l++)t.push(l*s,0,o*s);for(let o=0;o<i;o++)for(let l=0;l<i;l++){let a=o*(i+1)+l,c=a+1,u=a+i+1,h=u+1;n.push(a,u,c,c,u,h)}if(e){let o=[];for(let a=0;a<=i;a++)o.push(a);for(let a=1;a<=i;a++)o.push(a*(i+1)+i);for(let a=i-1;a>=0;a--)o.push(i*(i+1)+a);for(let a=i-1;a>=0;a--)o.push(a*(i+1));let l=t.length/3;for(let a of o)t.push(t[a*3],-1,t[a*3+2]);for(let a=0;a<o.length-1;a++)n.push(o[a],o[a+1],l+a,o[a+1],l+a+1,l+a)}let r=new rt;return r.setAttribute("position",new Xe(t,3)),r.setAttribute("normal",new Xe(t.map((o,l)=>l%3===1?1:0),3)),r.setAttribute("uv",new Xe(new Float32Array(t.length/3*2),2)),r.setIndex(n),r}function c0(i,e){let t=new Wt({roughness:1,metalness:0,envMapIntensity:.55});return t.defines={USE_UV:""},t.onBeforeCompile=n=>{Object.assign(n.uniforms,i,{tG:{value:e.grama},tGn:{value:e.grama_n},tM:{value:e.mata},tMn:{value:e.mata_n},tA:{value:e.areia},tAn:{value:e.areia_n},tF:{value:e.agua_f}}),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
${Xi}
${nh}
${ih}
uniform float uT; varying vec2 vP; varying float vH; varying float vPh;`).replace("#include <beginnormal_vertex>","vec2 wp=position.xz+instanceMatrix[3].xz; float e=.5; float hh=ter(wp).r; vec3 objectNormal=normalize(vec3(ter(wp-vec2(e,0.)).r-ter(wp+vec2(e,0.)).r,2.*e,ter(wp-vec2(0.,e)).r-ter(wp+vec2(0.,e)).r)); vP=wp; vH=hh; vPh=sPh(ter(wp),uT);").replace("#include <begin_vertex>","vec3 transformed=vec3(position.x,hh+min(position.y,0.)*.6,position.z);"),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
${Xi}
${nh}
${ih}
${fM}uniform float uRefr; varying vec2 vP; varying float vH; varying float vPh; uniform sampler2D tG,tGn,tM,tMn,tA,tAn,tF,tS; uniform vec4 uCli,uSol2; uniform float uT; vec3 gN; float gR;`).replace("#include <map_fragment>",`
vec4 MK=msk(vP); float sea=1.-MK.z,tg=MK.a; float und=max(0.,-vH); vec2 P=vP;
if(und>.001){ vec2 w1=texture2D(tF,vP*.11+uT*vec2(.021,.013)).bb,w2=texture2D(tF,vP*.17-uT*vec2(.017,.02)).bb; P+=(w1.x-w2.x)*min(und,1.6)*.38; }   /* refra\xE7\xE3o: o fundo treme */
float sS=texture2D(tS,(vP-uMap.xy)*uMap.zw+uHalf).r,big=fbt(vP*.055),med=fbt(vP*.31+4.); float gb=max(tg,MK.z*smoothstep(.10,.52,vH+(med-.5)*.45)); float gm=smoothstep(.34,.66,gb+(med-.5)*.55); float fo=smoothstep(.45,.62,big+(med-.5)*.35+(1.-sS)*.35);
/* cada ponto l\xEA s\xF3 as texturas que aparecem nele */
vec2 u1=P*.36,u2=mat2(.8,.6,-.6,.8)*P*.083; vec3 cl=vec3(0.),nl=vec3(0.);
if(gm<.996){ vec3 cs=mix(texture2D(tA,P*.27).rgb,texture2D(tA,u2).rgb,.4); cs*=vec3(1.72,1.62,1.52)*(.90+.24*med); cs*=.93+.16*h1(floor(vP*210.)); cs=mix(cs,cs*vec3(.45,.45,.41),MK.z); vec3 ns=mix(texture2D(tAn,P*.105).xyz,texture2D(tAn,mat2(.9,.44,-.44,.9)*P*.31).xyz,.45); ns.xy=(ns.xy-.5)*1.05+.5; cl=cs*(1.-gm); nl=ns*(1.-gm); }
if(gm>.004){ vec3 cv=vec3(0.),nv=vec3(0.); if(fo<.996){ vec3 cg=mix(texture2D(tG,u1).rgb,texture2D(tG,u2).rgb,.38)*vec3(.42,.70,.33)*(.78+.5*big); cv=cg*(1.-fo); nv=texture2D(tGn,u1).xyz*(1.-fo); } if(fo>.004){ vec3 cm=mix(texture2D(tM,P*.30).rgb,texture2D(tM,u2*1.1).rgb,.35)*vec3(.74,.86,.58); cv+=cm*fo; nv+=texture2D(tMn,P*.30).xyz*fo; } cl+=cv*gm; nl+=nv*gm; } gR=mix(.92,.97,gm);
float LV=vH<.6?lvlp(vPh,vP,uT,sea):-9.; float mw=mix(.10,.27,sea)+(med-.5)*.07; float wet=smoothstep(mw+.05,mw-.09,vH); float film=smoothstep(.055,.0,vH-LV)*sea; cl*=mix(1.,.47,wet); gR=mix(gR,mix(.62,.10,film),wet*(1.-gm*.7)); nl=mix(nl,vec3(.5,.5,1.),wet*mix(.45,.92,film));
if(abs(vH-mw-.03)<.056&&sea>.05&&gm<.95){ float ln=smoothstep(.030,.0,abs(vH-mw-.03+(fbt(vP*1.7)-.5)*.05))*sea*(1.-gm); cl=mix(cl,cl*vec3(.42,.36,.28),ln*smoothstep(.45,.7,fbt(vP*4.))*.75); }
if(vH<LV){ float dp=LV-vH; vec2 q=vP*.16; float ca=min(texture2D(tF,q+uT*vec2(.018,.011)).g,texture2D(tF,q*1.23-uT*vec2(.013,.019)).g); cl*=1.+ca*3.6*exp(-dp*.45)*smoothstep(.02,.4,dp); if(uRefr<.5) cl*=exp(-vec3(.46,.105,.085)*dp*1.7); cl=mix(cl,cl*vec3(.60,.80,.52),MK.z*smoothstep(0.,.8,dp)); }
{ float up=(vec4(normalize(vNormal),0.)*viewMatrix).y,pe=fbt(vP*.17+3.); if(uSol2.x>.01){ float m=uSol2.x,po=smoothstep(.54,.63,pe*m+(m-1.)*.2)*smoothstep(.970,.994,up)*smoothstep(.42,.7,vH)*smoothstep(38.,14.,length(vViewPosition)); cl*=mix(1.,.66,m*(1.-gm*.30)); gR=mix(gR,.58,m*.8); vec2 pg=vec2(0.); if(po>.02&&uCli.z>.02&&length(vViewPosition)<16.){ vec2 q=vP*3.4,c=floor(q),f=fract(q)-.5; float r=h1(c),k=uT*1.6+r*9.,n=floor(k),tt=k-n; vec2 h=vec2(h1(c+n*1.7),h1(c.yx-n*2.3)),d=f-(h-.5)*.5; float l=length(d),w=l-tt*.40; pg=d/max(l,.02)*cos(w*46.)*exp(-w*w*260.)*(1.-tt)*step(h.x*.9,uCli.z); } cl=mix(cl,cl*vec3(.42,.44,.46),po); gR=mix(gR,.13,po); nl=mix(nl,vec3(.5+pg*.16,1.),po*.97); }
 if(uSol2.y>.01){ float a=uSol2.y,sn=smoothstep(.0,.30,a*1.45-(1.-fbt(vP*.42))*.62-(1.-fbt(vP*2.6))*.22-(1.-up)*2.4)*smoothstep(.22,.55,vH+(med-.5)*.3); cl=mix(cl,vec3(.70,.745,.81)*(.93+.12*fbt(vP*1.9)),sn); gR=mix(gR,.74,sn); nl=mix(nl,mix(nl,vec3(.5+(fbt(vP*1.3)-.5)*.10,.5+(fbt(vP*1.3+9.)-.5)*.10,1.),.82),sn); } }
cl*=mix(.42,1.,mix(sS,1.,uSol2.y*.35)); diffuseColor.rgb=cl; gN=nl*2.-1.;`).replace("#include <roughnessmap_fragment>","float roughnessFactor=gR;").replace("#include <normal_fragment_maps>","{ vec3 wn=normalize((vec4(normal,0.)*viewMatrix).xyz); vec3 tn=normalize(vec3(1.,0.,0.)-wn*wn.x),bt=normalize(cross(wn,tn)); normal=normalize((viewMatrix*vec4(normalize(tn*gN.x*.9-bt*gN.y*.9+wn*gN.z),0.)).xyz); }")},t}var h0=`uniform sampler2D tNu; uniform vec4 uCli,uSol2; uniform vec3 uCz; vec3 clima(vec3 c,vec3 d){ c=mix(c,uCz*(.80+.32*clamp(d.y,0.,1.)),uCli.x*.95); return c+vec3(.55,.62,.85)*uSol2.z*.45*uCli.x; } float lim(float x){ return smoothstep(mix(.565,.34,uCli.x),mix(.775,.70,uCli.x),x); }
float cob(vec2 p,float t){ float a=texture2D(tNu,p*.135+t*vec2(.0016,.0009)).r,b=texture2D(tNu,p*.52+t*vec2(.0021,.0015)).g,c=texture2D(tNu,p*1.7+t*vec2(.003,.002)).g; return lim(a*.80+b*.145+c*.075); }
float cob2(vec2 p,float t){ float a=texture2D(tNu,p*.135+t*vec2(.0016,.0009)).r,b=texture2D(tNu,p*.52+t*vec2(.0021,.0015)).g; return lim(a*.81+b*.19); }
vec4 nuvL(vec3 d,float t){ vec2 p=d.xz/(max(d.y,0.)+.22); float a=textureLod(tNu,p*.135+t*vec2(.0016,.0009),3.).r,b=textureLod(tNu,p*.40+t*vec2(.0021,.0015),3.).g,c=smoothstep(.50,.78,a*.80+b*.20); return vec4(mix(mix(vec3(1.35,1.30,1.22),vec3(.66,.74,.86),c*.9),uCz*mix(1.2,.75,c),uCli.x),c*smoothstep(.0,.30,d.y)*.80); }   /* nuvem borrada, para o reflexo */
vec4 nuv(vec3 d,float t,vec3 sn){ if(d.y<.015) return vec4(0.); vec2 p=d.xz/(d.y+.13); float c=cob(p,t); if(c<.004) return vec4(0.); vec2 sd=normalize(sn.xz)*.11; float l=cob2(p+sd,t)*.6+cob2(p+sd*2.4,t)*.4; float g=max(dot(d,sn),0.); vec3 k=mix(vec3(1.45,1.36,1.24),vec3(.46,.55,.70),clamp(l*.92+c*.18-.08,0.,1.)); k+=vec3(1.,.82,.55)*pow(g,14.)*(1.-c)*1.2; k=mix(k,uCz*mix(1.30,.62,clamp(l*.8+c*.25,0.,1.)),uCli.x); return vec4(k,c*smoothstep(.015,.12,d.y)*.96); }`;function u0(i,e){return new Gt({uniforms:{...i,tK:{value:e.ceu},tNu:{value:e.nuvem}},side:yn,depthWrite:!1,depthTest:!0,vertexShader:"varying vec3 vD; void main(){ vD=position; vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*position,1.); gl_Position=p.xyww; }",fragmentShader:`uniform sampler2D tK; uniform float uSky,uT,uRefr; uniform vec3 uSun,uFogC; varying vec3 vD; ${h0}
void main(){ vec3 d=normalize(vD); vec3 c=textureLod(tK,vec2(atan(d.z,d.x)*.1591549+.5,.5+asin(clamp(d.y,-1.,1.))*.3183099),0.).rgb*uSky; c=clima(c,d); vec4 n=nuv(d,uT,uSun); c=mix(c,n.rgb,n.a); c=mix(c,uFogC,clamp(uCli.y*1.5,0.,1.)*(1.-smoothstep(.0,.30+.6*uCli.y,d.y))+uCli.x*.85*(1.-smoothstep(.0,.10,d.y))*(1.-uCli.y)); float s=max(dot(d,uSun),0.); c+=vec3(1.,.80,.52)*(pow(s,900.)*22.+pow(s,60.)*.35)*(1.-n.a*.85)*(1.-uCli.x*.97)*(1.-uCli.y); if(uRefr>.5) c*=1.+(fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))-.5)*.032; gl_FragColor=vec4(c,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`})}function zf(i,e,t){let n=t?{transparent:!1,depthWrite:!1}:{transparent:!0,depthWrite:!1,blending:Wl,blendSrc:ea,blendDst:Kr,blendSrcAlpha:ea,blendDstAlpha:Kr};return new Gt({defines:t?{REFR:""}:{},uniforms:{...i,tN:{value:e.agua_n},tF:{value:e.agua_f},tK:{value:e.ceu},tNu:{value:e.nuvem},tR:{value:null},uRefl:{value:0},uPV:{value:new ke},tC:{value:null},tD:{value:null},uRes:{value:new Le(1,1)},uNF:{value:new Le(.12,2500)}},side:Tt,...n,vertexShader:`${Xi}
${nh}
${ih}
${uM}
uniform float uT; uniform mat4 uPV; varying vec3 vW; varying vec2 vG; varying vec4 vC; varying float vA; varying float vZ; varying float vPh;
void main(){ vec4 w=modelMatrix*instanceMatrix*vec4(position,1.); vec2 p=w.xz; vec4 t4=ter(p); float sea=1.-msk(p).z,dep=max(0.,-t4.r),ds=distance(cameraPosition.xz,p),nr=1.-smoothstep(60.,100.,ds); float a=smoothstep(.25,3.2,dep)*mix(.06,1.,t4.a)*mix(.45,1.,smoothstep(12.,58.,-t4.g))*nr; vec3 o; vec2 g; waves(p,uT,a,o,g);
 float n0=0.; if(nr>.0){ n0=nivel(p,uT,t4,sea); float e=.45; vec2 px=p+vec2(e,0.),pz=p+vec2(0.,e); g+=vec2(nivel(px,uT,ter(px),sea)-n0,nivel(pz,uT,ter(pz),sea)-n0)/e*nr; }
 vPh=sPh(t4,uT); w.xyz+=o; w.y+=n0*nr; vW=w.xyz; vG=g; vA=a; vec4 mv=viewMatrix*w; vZ=mv.z; gl_Position=projectionMatrix*mv; vC=uPV*vec4(w.x,0.,w.z,1.); }`,fragmentShader:`precision highp float; ${Xi}
${nh}
${ih}
${dM}
${h0}
uniform sampler2D tN,tF,tK,tR,tC; uniform highp sampler2D tD; uniform float uT,uRefl,uSky; uniform vec2 uRes,uNF; uniform vec3 uSun,uSunC,uFogC; uniform float uFogD; varying vec3 vW; varying vec2 vG; varying vec4 vC; varying float vA; varying float vZ; varying float vPh;
float uLod=1.5; vec3 sky(vec3 d){ vec2 uv=vec2(atan(d.z,d.x)*.1591549+.5,.5+asin(clamp(d.y,-1.,1.))*.3183099); vec3 c=clima(textureLod(tK,uv,uLod).rgb*uSky,d); vec4 n=nuvL(d,uT); return mix(c,n.rgb,n.a*.9); }
/* gotas de chuva na \xE1gua */
vec2 pingo(vec2 p){ vec2 o=vec2(0.); for(int i=0;i<2;i++){ vec2 q=p*(i==0?2.6:4.3)+float(i)*3.7,c=floor(q),f=fract(q)-.5; float r=h1(c),k=uT*1.5+r*9.,n=floor(k),tt=k-n; vec2 h=vec2(h1(c+n*1.7),h1(c.yx-n*2.3)); if(h.x*.9<uCli.z){ vec2 d=f-(h-.5)*.5; float l=length(d),w=l-tt*.40; o+=d/max(l,.02)*cos(w*46.)*exp(-w*w*260.)*(1.-tt)*smoothstep(.5,.35,l); } } return o; }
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
 float str=mix(.30,.44,op)*mix(.22,1.,smoothstep(.0,1.2,gd)); nd*=str*mix(.35,1.,nf); vec3 rp=rip(p,uT); nd-=rp.xy*.85; if(uCli.z>.02&&ds<26.) nd-=pingo(p)*.55*smoothstep(26.,12.,ds); vec3 N=normalize(vec3(-vG.x-nd.x,1.,-vG.y-nd.y)); if(dot(N,V)<.02) N=normalize(N+V*(.05-dot(N,V)));
 float nv=max(dot(N,V),0.); float F=.02+.98*pow(1.-nv,5.); F*=mix(1.,.62,smoothstep(20.,220.,ds)); vec3 R=reflect(-V,N); R.y=sqrt(R.y*R.y+.004)*.97+.02; R=normalize(R); uLod=1.5+2.5*smoothstep(8.,90.,ds); vec3 rc=sky(R);
 if(uRefl>.01){ vec2 uv=vC.xy/vC.w*.5+.5; uv+=vec2(N.x*.045,N.z*.06); float sv=.006+.010*smoothstep(2.,30.,ds); vec4 rf=texture2D(tR,uv)*.4+texture2D(tR,uv+vec2(.0015,sv))*.3+texture2D(tR,uv-vec2(.0015,sv))*.3; rc=mix(rc,rf.rgb/max(rf.a,.001),smoothstep(.0,1.,rf.a)*.96*uRefl); }
 vec3 Hh=normalize(V+uSun); float nh=max(dot(N,Hh),0.); float ro=mix(.045,.15,smoothstep(0.,160.,ds)),r2=ro*ro*ro*ro,dd=nh*nh*(r2-1.)+1.; vec3 spec=uSunC*min(r2/(3.14159*dd*dd)*.25/max(.12,nv),60.)*(.02+.98*pow(1.-max(dot(V,Hh),0.),5.));
 float dv=gd,path; vec3 bg=vec3(0.); float col=max(gd,0.);
#ifdef REFR
 float zf=-vZ,rs=ds/zf; float th=max(0.,(-lz(su)-zf)*rs); vec2 vn=(viewMatrix*vec4(N.x,0.,N.z,0.)).xy; vec2 of=vn*min(th,1.6)*.11/max(1.,ds*.16); of.x*=uRes.y/uRes.x; float t2=(-lz(clamp(su+of,.001,.999))-zf)*rs; vec2 s2=clamp(su+of*smoothstep(.0,.30,t2),.001,.999); t2=(-lz(s2)-zf)*rs; if(t2<.0){ s2=su; t2=th; } bg=textureLod(tC,s2,0.).rgb; dv=th*max(V.y,.06); path=min(t2,60.); path=min(path,col*3.2+.35+pow(max(0.,sh-6.),2.)*.09);   /* no raso a luz volta do fundo: a cor acompanha a profundidade, sem degrau */
#else
 path=gd/max(.32,nv*.75+.25);
#endif
 path+=max(0.,sh-26.)*.6;
 float cr=clamp(vW.y*2.0+.12,0.,1.); vec3 sig=mix(vec3(.40,.17,.24),vec3(.30,.060,.048),sea); vec3 Tr3=exp(-path*sig*.9); float Tr=exp(-path*mix(.40,.135,sea));
 vec3 scat=mix(vec3(.030,.058,.036),vec3(.0070,.080,.108),sea); scat=mix(scat*vec3(1.25,1.45,1.3),scat,smoothstep(.2,7.,gd)); float back=pow(max(dot(-V,normalize(vec3(uSun.x,.08,uSun.z)))*.5+.5,0.),3.); scat+=vec3(.012,.115,.100)*cr*(vA+smoothstep(.0,.55,vW.y)*sea)*(.35+back*1.4); scat*=(uSunC*.17*max(uSun.y,0.)+mix(vec3(.22),uCz*.42,uCli.x));
 /* espuma */
 float foam=0.,fa=1.; vec3 fc=vec3(0.); if(ds<210.&&(sh<13.||mk.z>.02||rp.z>.001||clamp(vW.y*2.2+.2,0.,1.)*vA>.5||dv<.2)){   /* espuma s\xF3 onde pode existir */
 float LW=lam(-t4.r),ph=fract(vPh),b=ph*LW,f=(1.-ph)*LW,fo1=forca(floor(vPh),p),fo2=forca(floor(vPh)+1.,p); float br=smoothstep(8.5,3.2,sh)*smoothstep(-1.6,.6,sh)*sea; vec2 dr=vec2(n2(p*.13+uT*.04),n2(p*.17-uT*.05))-.5; float f1=texture2D(tF,p*.17+uT*vec2(.010,.007)+dr*.10+nd*.04).r,f2=texture2D(tF,p*.49-uT*vec2(.018,.011)+dr*.06).r,f3=texture2D(tF,p*1.45+uT*vec2(.02,-.03)).r; float pat=f1*.62+f2*.42+f3*.22;
 float hole=n2(p*.55+dr*1.5)*.5+n2(p*1.6-uT*.08)*.3; float am=(exp(-f*f/.55)*.95*smoothstep(.55,.95,fo2)+exp(-b*b/.55)*.90*smoothstep(.55,.95,fo1)+exp(-b/2.6)*(.72-hole*.85)*mix(.5,1.,smoothstep(.6,1.,fo1)))*br; am+=(.20-hole*.16)*br+smoothstep(12.,5.,sh)*sea*.04;
 /* beirinha: na subida a espuma vem cheia e rendada; na volta fica s\xF3 um fio falhado */
 float u=fract(vPh),vol=smoothstep(.20,.62,u),fal=n2(p*.75+floor(vPh)*3.7)*.65+n2(p*2.6)*.35,dg=max(dv,smoothstep(.12,.45,gd)*.2); float eg=smoothstep(.0,.014,dg)*smoothstep(mix(.115,.045,vol),mix(.030,.012,vol),dg); am+=eg*sea*mix(.98,.70,vol)*smoothstep(mix(.12,.36,vol),mix(.42,.66,vol),fal); am+=smoothstep(.16,.03,dg)*sea*(.34-vol*.18)*fal+smoothstep(.09,.01,dv)*smoothstep(.12,.45,gd)*.42*fal; am+=eg*mk.z*smoothstep(.35,.9,sp)*.45*fal;
 am+=smoothstep(.55,.95,clamp(vW.y*2.2+.2,0.,1.)*vA)*.42; am+=rp.z*1.1; am+=mk.z*smoothstep(.5,1.,sp)*.13*(1.-smoothstep(.6,2.2,sh)); pat=mix(pat,rf0*.95+f3*.22,mk.z*.75);
 foam=smoothstep(1.00-am,1.42-am*.86,pat+.10); foam=clamp(foam,0.,1.)*(1.-smoothstep(90.,210.,ds)); fa=smoothstep((1.-pat)*.016,.016+(1.-pat)*.030,dv); float fd=smoothstep(.0,.6,foam); fc=vec3(.90,.95,1.)*(dot(uSunC,vec3(.33))*.30*max(dot(normalize(mix(vec3(0.,1.,0.),N,.7)),uSun),0.)+mix(.24,uCz.g*.80,uCli.x))*(.70+.48*f3)*mix(.80,1.,fd); foam*=mix(.80,.95,fd); }
 float soft=smoothstep(.0,mix(.060,.085,sea),dv);
 vec3 hz=textureLod(tK,vec2(atan(-V.z,-V.x)*.1591549+.5,.507),4.).rgb*uSky; hz=mix(hz,uFogC,max(uCli.x,clamp(uCli.y*2.,0.,1.))); float fg=1.-exp(-ds*ds*uFogD*uFogD*.55);
#ifdef REFR
 vec3 c=F*rc+spec+(1.-F)*(bg*Tr3+(1.-Tr)*scat); c=mix(c,fc,foam); vec3 b0=textureLod(tC,su,0.).rgb; c=mix(b0,c,max(soft,foam*fa)); c=mix(c,hz,fg); c=mix(b0,c,cov); gl_FragColor=vec4(c,1.);
#else
 soft=smoothstep(-.012,.045,gd); float al=1.-(1.-F)*Tr; vec3 c=F*rc+spec+(1.-F)*(1.-Tr)*scat; c=mix(c,fc,foam); al=mix(al,1.,foam*.94); c*=soft; al*=soft; c=mix(c,hz,fg); al=mix(al,1.,fg); vec3 un=c/max(al,1e-4); gl_FragColor=vec4(un,al);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 gl_FragColor.rgb*=al;
#endif
}`})}function Of(i,e,t={}){if(i.onBeforeCompile=n=>{Object.assign(n.uniforms,e,{tFv:{value:e.tFv.value}}),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
uniform float uTW,uWind; uniform sampler2D tFv;${t.arv?" uniform vec4 uLD; uniform vec3 uPl; varying float vFd; varying float vFa;"+(t.leaf?" attribute vec3 cc;":""):""}`).replace("#include <color_vertex>",t.arv?`#include <color_vertex>
vColor.rgb=color.rrr;
#ifdef USE_INSTANCING_COLOR
vColor.rgb*=instanceColor.rgb;
#endif`:"#include <color_vertex>").replace("#include <begin_vertex>",`#include <begin_vertex>
#ifdef USE_INSTANCING
{ vec3 ip=instanceMatrix[3].xyz; float sc=length(instanceMatrix[1].xyz); float fd=0.;
 ${t.arv?`/* de longe a mesma \xE1rvore vai perdendo folhas e gravetos aos poucos; as folhas que ficam crescem */ vec4 LD=uLD*${t.arv.toFixed(2)}; float dK=distance(cameraPosition.xz,ip.xz)${t.arv===1?"/clamp(sc,.3,1.)":""}; fd=clamp((dK-LD.x)/(LD.y-LD.x),0.,1.); float K=dK<LD.y?mix(1.1,.36,fd):mix(.36,.17,clamp((dK-LD.z)/(LD.w-LD.z),0.,1.)),ks=clamp((K-color.b)*10.,0.,1.); vFd=fd; { vec2 q0=cameraPosition.xz,ab=uPl.xz-q0; float tt=dot(ip.xz-q0,ab)/max(dot(ab,ab),.01); vFa=uPl.y>.5&&tt>0.&&tt<1.02?mix(.12,1.,smoothstep(.45,.85,distance(ip.xz,q0+ab*tt)/sc)):1.; }   /* tronco na frente do jogador: some por inteiro, n\xE3o em peda\xE7os */ ${t.leaf?"transformed+=cc*2.*(ks*pow(min(K,1.),-.48)-1.);":"if(color.b>.001) transformed-=normal*color.g*.25*(1.-ks);"}`:""} vec2 gq=ip.xz*.012-uTW*vec2(.040,.024); float gu=.35+1.25*smoothstep(.36,.66,textureLod(tFv,gq,2.).b); float hy=position.y*sc,rd=length(position.xz)*sc; float bend=${(t.bend??.0012).toFixed(5)}*hy*hy*uWind; vec3 dw=vec3(.86,0.,.51); vec3 ofs=dw*bend*((sin(uTW*.95+ip.x*.7+ip.z)*.55+.6)*gu);
 float bp=dot(floor(position*sc*.55+.5),vec3(1.7,2.3,3.1))+ip.x; float bs=min(rd,5.)*${(t.sway??.019).toFixed(4)}*gu*uWind; /* a \xE1rvore inteira balan\xE7a e volta, cada galho com seu tempo */ ofs+=vec3(.86,.12,.51)*sin(uTW*.62+ip.x*.21+ip.z*.17+hy*.10)*hy*hy*${((t.bend??.0012)*.55).toFixed(5)}*gu*uWind; ofs+=vec3(sin(uTW*1.35+position.x*.5+ip.z)*bs,sin(uTW*1.7+position.z*.6+position.x*.4+ip.x)*bs*.9,cos(uTW*1.2+position.z*.5+ip.x)*bs);
 ${t.leaf?`
#ifndef LONGE
vec3 lp=ip+position*sc; float fl=sin(uTW*5.6+dot(lp,vec3(3.1,2.3,2.7)))*.5+sin(uTW*9.1+dot(lp,vec3(5.1,1.7,4.3)))*.35; ofs+=vec3(.6,.55,-.5)*fl*${t.leaf.toFixed(3)}*(.25+gu)*uWind*(1.-fd);
#endif
`:""} transformed+=(transpose(mat3(instanceMatrix))*ofs)/(sc*sc); }
#endif`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
uniform float uCamD;`+(t.arv?" varying float vFa;":"")).replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
{ float vd=length(vViewPosition),fa=smoothstep(.45,1.3,vd); ${t.arv===1&&!t.leaf?"fa=min(fa,vFa);":"if(vViewPosition.z<uCamD-.15) fa=min(fa,.10+.90*smoothstep(.40,1.05,length(vViewPosition.xy+vec2(0.,-.1))));"} if(fa<.99){ vec2 k=floor(gl_FragCoord.xy); if(fract(52.9829189*fract(dot(k,vec2(.06711056,.00583715))))>fa) discard; } }`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
uniform vec4 uSol2;`).replace("#include <color_fragment>",`#include <color_fragment>
{ vec3 wn=normalize((vec4(vNormal,0.)*viewMatrix).xyz); diffuseColor.rgb*=mix(1.,.80,uSol2.x); float nv=smoothstep(-.20,.60,wn.y)*smoothstep(.15,.85,uSol2.y); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.68,.73,.80)*${t.leaf?"(.55+.45*vColor.r)":"1."},nv*${t.leaf?".88":".70"}); }`),t.leaf&&(n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
uniform vec3 uSunV,uSunC; uniform float uLeafGain;`).replace("#include <map_fragment>",`#include <map_fragment>
{ vec2 ts=vec2(textureSize(map,0)); vec2 dx=dFdx(vMapUv*ts),dy=dFdy(vMapUv*ts); float lod=max(0.,.5*log2(max(dot(dx,dx),dot(dy,dy)))); diffuseColor.a*=1.+lod*.28; }`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
{ vec3 vv=normalize(vViewPosition); float bk=pow(max(dot(-vv,uSunV),0.),3.);  totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.10,1.18,.30)*uSunC*(.030+bk*.30)*vColor.r*(.35+.65*vColor.r); totalEmissiveRadiance+=vec3(.022,.026,.031)*vColor.r; }`))},t.leaf){let n=i.onBeforeCompile;i.onBeforeCompile=s=>{n(s),s.fragmentShader=s.fragmentShader.replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
 normal=normalize(vNormal);`)}}if(t.arv&&!t.leaf){let n=i.onBeforeCompile;i.onBeforeCompile=s=>{n(s),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
varying float vFd;`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
#ifdef USE_NORMALMAP
normal=normalize(mix(normal,nonPerturbedNormal,vFd));
#endif`)}}return i.customProgramCacheKey=()=>["f",t.leaf,t.bend,t.sway,t.arv].join("_"),i}var Si=3,Uf=10;function Hf(i,e){let t=12345,n=()=>(t=t*16807%2147483647)/2147483647,s=[],r=[],o=[],l=[];for(let u=0;u<Uf;u++){let h=n()*6.283,f=Math.sqrt(n())*.17,p=Math.cos(h)*f,v=Math.sin(h)*f,x=n()*6.283,m=.55+n()*.5,g=.005+n()*.0045,y=.12+n()*.3,R=Math.cos(x),_=Math.sin(x),T=s.length/3;if(u>=i)continue;let w=[p,v];for(let d=0;d<e;d++){let M=d/2,I=m*M,P=y*M*M,L=g*(1-M*.55);for(let H of[-1,1])s.push(p+R*P,I,v+_*P),r.push(-_*L*H,R*L*H),o.push(M,u/Uf)}s.push(p+R*y,m*.97,v+_*y),r.push(0,0),o.push(1,u/Uf),e===2?l.push(T,T+1,T+2,T+1,T+3,T+2,T+2,T+3,T+4):l.push(T,T+1,T+2)}let a=new fs,c=[];for(let u=0;u<s.length;u+=3)c.push(s[u]*.8,1,s[u+2]*.8);return a.setAttribute("position",new Xe(s,3)),a.setAttribute("normal",new Xe(c,3)),a.setAttribute("kt",new Xe(o,2)),a.setAttribute("lado",new Xe(r,2)),a.setIndex(l),a}var sh=class{constructor(e,t,n,s,r){Object.assign(this,{ter:t,q:s}),this.cel=new Map,this.m=new Yn;let o=this.u={uC:{value:new Le},uR:{value:new nt(s.gR,s.gN,s.gM,0)},tF:{value:n.agua_f}},l=this.mat=new Kn({side:Tt});l.onBeforeCompile=a=>{Object.assign(a.uniforms,e,o),a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 ip; attribute vec4 ia,ib; attribute vec2 kt,lado; uniform vec2 uC; uniform vec4 uR; uniform float uTW,uWind; uniform vec4 uSol2; uniform sampler2D tF; varying vec3 vGc;`).replace("#include <beginnormal_vertex>","float ca=cos(ib.x*6.2832),sa=sin(ib.x*6.2832); vec2 gn=ia.zw*2.-1.; vec3 objectNormal=normalize(vec3(gn.x,.75,gn.y)*1.5+vec3(normal.x*ca-normal.z*sa,0.,normal.x*sa+normal.z*ca)*.8);").replace("#include <begin_vertex>",`vec2 gp=ip.xz; float dst=distance(gp,uC),dc=distance(ip,cameraPosition),sw=ia.y,f1=smoothstep(uR.y-4.,uR.y-.4,dc),f2=smoothstep(uR.z-5.,uR.z-.5,dc); float sc=ia.x*.7*(1.-smoothstep(uR.x*.66,uR.x*.98,dst))*(1.-.50*uSol2.y);
 sc*=(kt.y>.55?1.-f1:1.)*(kt.y>.25?1.-f2:1.)*(ib.z>.58?1.-f2:1.); float lw=(1.+f1*.7+f2*1.3)*mix(.75,1.35,sw)*step(.03,sc); vec3 transformed=vec3((position.xz*mix(.75,1.35,sw)*step(.03,sc)+lado*lw),position.y*sc*1.15).xzy; transformed.xz=mat2(ca,sa,-sa,ca)*transformed.xz;
 float wv=smoothstep(.36,.66,textureLod(tF,gp*.012-uTW*vec2(.040,.024),2.).b),wv1=textureLod(tF,gp*.05-uTW*vec2(.10,.06),1.).b-.5,wv2=sin(uTW*4.3+gp.x*1.7+gp.y*1.1+sw*6.)*(.05+.10*wv); transformed.xz+=vec2(.86,.51)*kt.x*kt.x*sc*(wv*.75+wv1*.8+wv2+.08)*uWind; transformed.y*=1.-kt.x*wv*.16*uWind; vec2 aw=gp-uC; float pu=smoothstep(.75,.1,length(aw)); transformed.xz+=normalize(aw+.001)*pu*kt.x*.28; transformed.y*=1.-pu*.45; transformed+=ip;
 vGc=mix(vec3(.026,.038,.010),mix(vec3(.105,.165,.028),vec3(.235,.215,.070),smoothstep(.42,.95,ib.y*.55+kt.y*.55)),kt.x*.92+.08)*(.72+.55*sw); if(kt.y>.88) vGc=mix(vGc,vec3(.36,.29,.13),smoothstep(.55,.9,kt.x)*step(.62,sw)); vGc*=mix(1.,.78,uSol2.x); vGc=mix(vGc,vec3(.60,.65,.72),smoothstep(.2,.9,uSol2.y)*smoothstep(.15,.95,kt.x)*.80);`),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vGc; uniform vec3 uSunV,uSunC;`).replace("#include <color_fragment>","diffuseColor.rgb=vGc;").replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
 normal=normalize(vNormal);`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
{ float bk=pow(max(dot(-normalize(vViewPosition),uSunV),0.),4.); totalEmissiveRadiance+=vGc*vec3(1.,1.1,.4)*uSunC*bk*.25; totalEmissiveRadiance+=vec3(.024,.028,.032); }`)},l.customProgramCacheKey=()=>"capim",r(l,{v:1}),this.L=[[Hf(10,2),7e3],[Hf(6,1),9e3],[Hf(3,1),16e3]].map(([a,c])=>{let u=[new Float32Array(c*3),new Uint8Array(c*4),new Uint8Array(c*4)],h=u.map((p,v)=>{let x=new An(p,v?4:3,v>0);return x.setUsage(eo),a.setAttribute(["ip","ia","ib"][v],x),x});a.instanceCount=0;let f=new Dt(a,l);return f.frustumCulled=!1,f.receiveShadow=!0,f.userData.capim=1,f.renderOrder=-1,this.m.add(f),{n:c,A:u,at:h,M:f,g:a,c:0}}),this.sp=new mn(new N,2.7)}faz(e,t){let n=this.ter,s=Math.round(this.q.gd*Si*Si),r=[],o=[],l=[],a=(p,v,x)=>(x=Math.min(1,Math.max(0,(x-p)/(v-p))),x*x*(3-2*x)),c=(Math.imul(e+991,73856093)^Math.imul(t+577,19349663))&2147483646;c=c%2147483646+1;let u=()=>(c=c*16807%2147483647)/2147483647;u(),u();let h=0;for(let p=0;p<s;p++){let v=(e+u())*Si,x=(t+u())*Si,m=u(),g=u(),y=n.y(v,x),R=Math.max(n.s(n.g,v,x),n.s(n.rio,v,x)*a(.16,.55,y));if(R<.3||y<.02)continue;let _=ur(v*.55,x*.55),T=v*.09+3,w=x*.09+3,d=ur(T,w)*.5+ur(T*2.1+7,w*2.1+7)*.28+ur(T*4.3+3,w*4.3+3)*.15+.035,M=a(.55,.85,R+(_-.5)*.4)*a(.22,.46,d+g*.28)*(.16+.36*(_*.6+g*.4))*(1-.38*(1-n.s(n.shade,v,x)/255));if(M<.035)continue;let I=n.y(v-.5,x)-n.y(v+.5,x),P=n.y(v,x-.5)-n.y(v,x+.5),L=.75/Math.hypot(I,1,P);r.push(v,y-.02,x),h+=y,o.push(Math.min(255,M/.7*255),g*255,(I*L*.5+.5)*255,(P*L*.5+.5)*255),l.push(m*255,_*255,0,0)}let f=r.length/3;for(let p=0;p<f;p++)l[p*4+2]=p/f*255;return f?{c:f,l:Math.ceil(f*.6),P:new Float32Array(r),A:new Uint8Array(o),B:new Uint8Array(l),y:h/f}:0}monta(e,t,n,s){this.u.uC.value.set(n,s);let{gR:r,gN:o,gM:l}=this.q,a=r+Si,c=Math.floor((n-a)/Si),u=Math.floor((n+a)/Si),h=Math.floor((s-a)/Si),f=Math.floor((s+a)/Si),p=this.L,v=t.position.x,x=t.position.y,m=t.position.z;for(let y of p)y.c=0;let g=[];for(let y=h;y<=f;y++)for(let R=c;R<=u;R++){let _=(R+.5)*Si,T=(y+.5)*Si;if(Math.hypot(_-n,T-s)>r+1.5)continue;let w=R*1e3+y,d=this.cel.get(w);d===void 0&&this.cel.set(w,d=this.faz(R,y)),d&&(this.sp.center.set(_,d.y+.2,T),e.intersectsSphere(this.sp)&&g.push([Math.max(0,Math.hypot(_-v,d.y-x,T-m)-2.2),d]))}g.sort((y,R)=>y[0]-R[0]);for(let[y,R]of g){let _=p[y<o?0:y<l?1:2],T=Math.min(y<l?R.c:R.l,_.n-_.c);if(T<=0)continue;let w=_.c;_.A[0].set(T===R.c?R.P:R.P.subarray(0,T*3),w*3),_.A[1].set(T===R.c?R.A:R.A.subarray(0,T*4),w*4),_.A[2].set(T===R.c?R.B:R.B.subarray(0,T*4),w*4),_.c+=T}for(let y of p)y.g.instanceCount=y.c,y.M.visible=y.c>0,y.c&&y.at.forEach((R,_)=>{R.clearUpdateRanges(),R.addUpdateRange(0,y.c*(_?4:3)),R.needsUpdate=!0})}fim(){for(let e of this.L)e.g.dispose();this.mat.dispose()}};var kf=Xt.clamp,Ma=(i,e,t)=>new N(i,e,t),Vf=(i,e,t)=>new Ne(i,e,t),Fs={sol:{nome:"Sol",cov:0,luz:1,amb:1,neb:.0026,ven:1,chu:0,nev:0,rai:0,cz:[.62,.76,.88]},nublado:{nome:"Nublado",cov:.82,luz:.26,amb:.95,neb:.004,ven:1.35,chu:0,nev:0,rai:0,cz:[.6,.65,.71]},chuva:{nome:"Chuva",cov:1,luz:.09,amb:.74,neb:.0085,ven:1.7,chu:.62,nev:0,rai:0,cz:[.42,.47,.52]},tempestade:{nome:"Tempestade",cov:1,luz:.03,amb:.5,neb:.012,ven:3,chu:1,nev:0,rai:1,cz:[.2,.235,.275]},neblina:{nome:"Neblina",cov:.72,luz:.2,amb:.92,neb:.03,ven:.55,chu:0,nev:0,rai:0,cz:[.62,.66,.69]},neve:{nome:"Neve",cov:.92,luz:.26,amb:.98,neb:.0105,ven:1,chu:0,nev:1,rai:0,cz:[.66,.7,.76]}},pM=["cov","luz","amb","neb","ven","chu","nev","rai"],mM={sol:["nublado","sol","nublado","neblina"],nublado:["chuva","sol","chuva","neve","sol"],chuva:["tempestade","nublado","sol","neblina"],tempestade:["chuva","chuva","nublado"],neblina:["sol","nublado"],neve:["nublado","sol"]},f0="uniform highp sampler2D tD; uniform vec2 uDR; void prof(){ if(uDR.x>0.&&gl_FragCoord.z>textureLod(tD,gl_FragCoord.xy/uDR,0.).r) discard; } ",rh=class{constructor(e,t,n,s,r,o){Object.assign(this,{U:e,LU:t,scene:n,sun:s,hemi:r}),this.tipo="sol",this.auto=!0,this.t=150,this.v={...Fs.sol,cz:Vf(...Fs.sol.cz)},this.vel=.12,this.mol=0,this.acu=0,this.fl=0,this.pr=4,this.tr=0,this.i0={sun:s.intensity,env:n.environmentIntensity,hem:r.intensity,sc:e.uSunC.value.clone()};let l=this.u={...e,uC:{value:Ma(0,0,0)},uH:{value:700},tD:{value:null},uDR:{value:new Le},uVe:{value:Ma(2,-9,1)},uTc:{value:0},uQ:{value:0},uNv:{value:Ma(0,0,0)}},a=(h,f)=>{let p=new Float32Array(h*f);for(let v=0;v<p.length;v++)p[v]=Math.random();return p},c=`
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`;{let h=new fs;h.setAttribute("position",new Xe([-.5,0,0,.5,0,0,-.5,1,0,.5,1,0],3)),h.setIndex([0,1,2,1,3,2]),h.setAttribute("sd",new An(a(o,4),4)),h.instanceCount=o,this.n=o,this.chuva=new Dt(h,new Gt({uniforms:l,transparent:!0,depthWrite:!1,side:Tt,vertexShader:`${Xi}
attribute vec4 sd; uniform vec3 uC,uVe; uniform float uTc; uniform vec4 uCli; varying float vA; varying float vY; void main(){ vec3 B=vec3(12.,9.,12.),v=uVe*(.85+.3*sd.w); vec3 p=uC+(fract(sd.xyz+v*uTc/B-uC/B)-.5)*B; p.y+=1.5; float d=distance(p,cameraPosition); vec3 dir=normalize(uVe),sd2=normalize(cross(dir,p-cameraPosition)); float ln=mix(.28,.55,sd.w); vec3 w=p-dir*ln*position.y+sd2*position.x*max(.0034,d*.0016); vY=position.y; vA=step(sd.w,uCli.z)*smoothstep(7.5,4.5,d)*smoothstep(.3,1.,d)*step(max(ter(p.xz).r,0.),p.y); gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); if(vA<.01) gl_Position=vec4(2.,2.,2.,1.); }`,fragmentShader:`${f0} uniform vec3 uCz; varying float vA; varying float vY; void main(){ prof(); gl_FragColor=vec4(uCz*1.5+.05,vA*.42*(1.-vY*.75));${c}`}))}let u=(h,f,p)=>{let v=new rt;return v.setAttribute("position",new At(a(h,3),3)),new Jn(v,new Gt({uniforms:l,transparent:!0,depthWrite:!1,vertexShader:`${Xi}
uniform vec3 uC,uNv; uniform float uTc,uH,uT; uniform vec4 uCli; varying float vA; ${f}`,fragmentShader:`${f0} uniform vec3 uCz; varying float vA; ${p}${c}`}))};this.neve=u(o*1.3|0,"void main(){ vec3 B=vec3(13.,9.,13.),s=position; vec3 p=uC+(fract(s+uNv*(.7+.6*s.x)/B-uC/B)-.5)*B; p.y+=1.5; p.x+=sin(uT*1.1+s.y*50.)*.25; p.z+=cos(uT*.9+s.x*60.)*.25; float d=distance(p,cameraPosition); vA=step(fract(s.x*7.31+s.z*3.7),uCli.w)*smoothstep(8.,5.,d)*smoothstep(.5,1.3,d)*step(max(ter(p.xz).r,0.),p.y); gl_Position=vA<.01?vec4(2.,2.,2.,1.):projectionMatrix*viewMatrix*vec4(p,1.); gl_PointSize=clamp(uH*mix(.014,.026,s.z)/d,1.,14.); }","void main(){ prof(); float r=length(gl_PointCoord-.5); gl_FragColor=vec4(uCz*1.15+.12,vA*.85*smoothstep(.5,.15,r));"),this.ping=u(o*.35|0,"void main(){ float k=uTc*2.6+position.x*9.,f=fract(k),i=floor(k); vec2 h=fract(sin(vec2(i*12.98+position.y*78.2,i*39.3+position.z*11.1))*43758.5); vec2 q=uC.xz+(h-.5)*15.; float y=max(ter(q).r,0.); vec3 p=vec3(q.x,y+.02+f*(1.-f)*.16,q.y); float d=distance(p,cameraPosition); vA=(1.-f)*step(position.z,uCli.z)*smoothstep(9.,5.,d); gl_Position=vA<.01?vec4(2.,2.,2.,1.):projectionMatrix*viewMatrix*vec4(p,1.); gl_PointSize=clamp(uH*(.012+f*.035)/d,1.,16.); }","void main(){ prof(); vec2 q=gl_PointCoord-.5; q.y*=1.6; float r=length(q); gl_FragColor=vec4(uCz*1.6+.06,vA*.40*smoothstep(.5,.32,r)*smoothstep(.12,.34,r));");for(let[h,f]of[[this.chuva,9],[this.neve,9],[this.ping,7]])h.frustumCulled=!1,h.renderOrder=f,h.visible=!1,n.add(h);this.raio=new Dt(new rt,new oi({color:Vf(9,10,14),fog:!1,side:Tt,toneMapped:!0})),this.raio.frustumCulled=!1,this.raio.renderOrder=4,this.raio.visible=!1,n.add(this.raio)}get objs(){return[this.chuva,this.neve,this.ping]}muda(e,t){this.tipo=e,this.vel=t?.55:.1,this.t=110+Math.random()*120}solta(e){let t=e.getWorldDirection(Ma(0,0,0)),n=Math.atan2(t.x,t.z)+(Math.random()-.5)*1.5,s=170+Math.random()*160,r=e.position.x+Math.sin(n)*s,o=e.position.z+Math.cos(n)*s,l=Ma(Math.cos(n),0,-Math.sin(n)),a=[],c=[],u=(f,p,v,x,m)=>{let g=0,y=f.y,R=(f.y-p)/x,_=f.x,T=[];for(let w=0;w<=x;w++)T.push([_,y]),m&&w>1&&Math.random()<.22&&u({x:_,y},y-18-Math.random()*30,v*.45,7,0),_+=(Math.random()-.5)*R*1.5+(m?0:R*.5*(g||(g=Math.random()<.5?-1:1))),y-=R;T.forEach(([w,d],M)=>{let I=a.length/3,P=v*(1-M/T.length*.5);for(let L of[-1,1])a.push(r+l.x*(w+L*P),d,o+l.z*(w+L*P));M&&c.push(I-2,I-1,I,I-1,I+1,I)})};u({x:0,y:130},0,.55,20,1);let h=new rt;h.setAttribute("position",new Xe(a,3)),h.setIndex(c),this.raio.geometry.dispose(),this.raio.geometry=h,this.fl=1,this.tr=.22}passo(e,t){let n=this.v,s=this.U,r=Fs[this.tipo],o=1-Math.exp(-e*this.vel);if(this.auto&&(this.t-=e)<0){let u=mM[this.tipo];this.muda(u[Math.random()*u.length|0])}for(let u of pM)n[u]+=(r[u]-n[u])*o;n.cz.lerp(this.tc||=Vf(0,0,0),0),this.tc.setRGB(...r.cz),n.cz.lerp(this.tc,o),this.mol=kf(this.mol+e*(n.chu>.05?n.chu/16:-1/55),0,1),this.acu=kf(this.acu+e*(n.nev>.3?n.nev/34:-(n.chu>.1?1/14:n.luz>.6?1/40:1/90)),0,1),n.rai>.5&&(this.pr-=e)<0&&(this.pr=3+Math.random()*8,this.solta(t)),this.fl*=Math.exp(-e*7),this.tr-=e,this.raio.visible=this.tr>0&&Math.sin(this.tr*90)>-.4;let l=this.fl*(.6+.4*Math.sin(this.fl*40));s.uCli.value.set(n.cov,kf((n.neb-.003)/.027,0,1),n.chu,n.nev),s.uSol2.value.set(this.mol,this.acu,l,n.luz),s.uCz.value.copy(n.cz),s.uFogC.value.copy(n.cz).multiplyScalar(1+l*.8),s.uFogD.value=n.neb,this.scene.fog.color.copy(s.uFogC.value),this.scene.fog.density=n.neb;let a=n.luz;this.sun.intensity=this.i0.sun*a,s.uSunC.value.copy(this.i0.sc).multiplyScalar(a),this.scene.environmentIntensity=this.i0.env*n.amb*(.62+.38*(1-n.cov))+l*.5,this.hemi.intensity=this.i0.hem*(1+n.cov*1.5)*n.amb+l*2.2,this.hemi.color.setRGB(.55,.72,.91).lerp(this.tc.setRGB(.78,.84,.9),n.cov),this.LU.uCloud.value=1-n.cov,s.uWind.value=n.ven,s.uTW.value+=e*(.55+.45*n.ven);let c=this.u;c.uTc.value+=e,c.uC.value.copy(t.position),c.uVe.value.set(.86*n.ven*1.5,-9.5,.51*n.ven*1.5),c.uNv.value.x+=e*.86*n.ven*.9,c.uNv.value.y-=e*1.05,c.uNv.value.z+=e*.51*n.ven*.9,this.chuva.visible=this.ping.visible=n.chu>.02,this.neve.visible=n.nev>.02}};var Gf={R:{c:[-.0273,-.0639,.0694],a:[.4609,.3976,.7934]},L:{c:[.0273,-.0639,.0694],a:[-.4609,.3976,.7934]}};var qt=(i,e,t)=>new N(i,e,t),lh=Xt,d0=lh.clamp,Xf=lh.smoothstep,Qf=lt,p0=9,Yi=()=>(p0=p0*16807%2147483647)/2147483647,hh=["mao","machado","picareta","lanca","tocha"],m0={mao:"M\xE3o",machado:"Machado",picareta:"Picareta",lanca:"Lan\xE7a",tocha:"Tocha"},gM=i=>{let e=[],t=[],n=[],s=[];for(let{g:o,c:l}of i){let a=e.length/3;o.computeVertexNormals();let c=o.attributes.position,u=o.attributes.normal;for(let h=0;h<c.count;h++){e.push(c.getX(h),c.getY(h),c.getZ(h)),t.push(u.getX(h),u.getY(h),u.getZ(h));let f=l(c.getX(h),c.getY(h),c.getZ(h),h);n.push(...f)}if(o.index)for(let h of o.index.array)s.push(h+a);else for(let h=0;h<c.count;h++)s.push(h+a)}let r=new rt;return r.setAttribute("position",new Xe(e,3)),r.setAttribute("normal",new Xe(t,3)),r.setAttribute("color",new Xe(n,3)),r.setIndex(s),r},oh=(i,e,t=.012,n=3)=>{let o=[],l=[],a=[];for(let h=0;h<n;h++)a.push([Yi()*i,Yi()*6.28]);let c=Yi()*9;for(let h=0;h<=22;h++){let f=h/22*i,p=Math.sin(f/i*4+c)*t,v=Math.sin(f/i*3+c*2)*t;for(let x=0;x<=9;x++){let m=x/9*6.2832,g=e*(1+.1*Math.sin(m*2+f*9+c)+(h===0||h===22?-.18:0));for(let[y,R]of a)g+=e*.3*Math.exp(-((f-y)**2)/6e-4-(Math.cos(m-R)<.3?9:0));o.push(p+Math.cos(m)*g,f,v+Math.sin(m)*g)}}for(let h=0;h<22;h++)for(let f=0;f<9;f++){let p=h*10+f;l.push(p,p+9+1,p+1,p+1,p+9+1,p+9+2)}let u=new rt;return u.setAttribute("position",new Xe(o,3)),u.setIndex(l),{g:u,c:(h,f,p,v)=>{let x=.75+.35*Math.sin(f*70+Math.atan2(p,h)*5)*.4+(Yi()-.5)*.22;return[.235*x,.135*x,.066*x]}}},Wf=(i,e=2,t=[.2,.205,.215])=>{let n=new js(1,e),s=n.attributes.position,r=(a,c,u)=>{let h=Math.sin(a*12.9+c*78.2+u*37.7)*43758.5;return h-Math.floor(h)};for(let a=0;a<s.count;a++){let c=s.getX(a),u=s.getY(a),h=s.getZ(a),f=1+(r(Math.round(c*6),Math.round(u*6),Math.round(h*6))-.5)*.16,p=i(c*f,u*f,h*f);s.setXYZ(a,...p)}let o=0,l=1;return{g:n,c:(a,c,u,h)=>(h%3===0&&(l=.72+Yi()*.62),t.map(f=>f*l))}},ho=(i,e,t,n=0)=>{let s=[];for(let r=0;r<e;r++){let o=new Wo(t*(1+Yi()*.08),.0042,5,14);o.rotateX(Math.PI/2+(r%2?.22:-.22)),o.rotateY(Yi()*3),o.translate(0,i+r*.0085,n),s.push({g:o,c:()=>{let l=.8+Yi()*.4;return[.34*l,.245*l,.13*l]}})}return s};function vM(){let i={},e=new Wt({vertexColors:!0,roughness:.82,side:Tt}),t=(n,s,r)=>{let o=new Dt(gM(s),e);o.castShadow=o.receiveShadow=!0,o.visible=!1,o.frustumCulled=!1,o.name="fer_"+n,i[n]={m:o,...r}};return t("machado",[oh(.8,.0165),Wf((n,s,r)=>{let o=r*.5+.5;return[n*.03*(1-Xf(r,.15,1)*.96),.715+s*(.036+.03*o*o),r*.088+.022]}),...ho(.69,7,.024),...ho(.672,3,.021)],{len:.8,peg:.13,mao:.52}),t("picareta",[oh(.86,.0175),Wf((n,s,r)=>{let o=Math.abs(r),l=1-Xf(o,.15,1)*.9;return[n*.026*l,.785+s*.03*l-r*r*.055,r*.235]},3),...ho(.75,9,.028)],{len:.86,peg:.13,mao:.56}),t("lanca",[oh(1.72,.014,.01,5),Wf((n,s,r)=>{let o=s*.5+.5,l=Math.sin(Math.min(1,o*1.05)*Math.PI*.96+.12)*.9;return[n*.01*l+0,1.785+s*.105,r*.03*Math.max(.04,l)]},2,[.16,.155,.165]),...ho(1.668,8,.018)],{len:1.88,peg:.78,mao:.95}),t("tocha",[oh(.56,.0165,.006,2),{g:new Go(.036,.027,.13,12,4).translate(0,.565,0),c:(n,s,r)=>{let o=.5+Yi()*.8;return[.04*o,.03*o,.022*o]}},...ho(.51,4,.031),...ho(.6,3,.036)],{len:.62,peg:.16,mao:.16}),i}function xM(){let e=new rt,t=new Float32Array(78);for(let r=0;r<78;r++)t[r]=Yi();e.setAttribute("position",new At(t,3));let n={uP:{value:qt(0,0,0)},uT:{value:0},uH:{value:700},uV:{value:qt(0,0,0)},tD:{value:null},uDR:{value:new Le}},s=new Jn(e,new Gt({uniforms:n,transparent:!0,depthWrite:!1,blending:ds,vertexShader:"uniform vec3 uP,uV; uniform float uT,uH; varying float vL; varying float vS; void main(){ float l=fract(uT*(1.5+position.z*.8)+position.x*7.); vL=l; vS=position.y; vec3 p=uP+vec3((position.x-.5)*.055*(1.-l*.6)+sin(uT*9.+position.y*20.)*.014*l,l*.21,(position.z-.5)*.055*(1.-l*.6)+cos(uT*8.+position.x*20.)*.014*l)-uV*l*.10; vec4 v=viewMatrix*vec4(p,1.); gl_Position=projectionMatrix*v; gl_PointSize=clamp(uH*mix(.085,.018,l)*(.7+.5*position.y)/-v.z,1.,90.); }",fragmentShader:`uniform highp sampler2D tD; uniform vec2 uDR; varying float vL; varying float vS; void main(){ if(uDR.x>0.&&gl_FragCoord.z>textureLod(tD,gl_FragCoord.xy/uDR,0.).r) discard; float r=length(gl_PointCoord-.5); vec3 c=mix(vec3(3.2,1.7,.45),vec3(1.5,.28,.03),vL); gl_FragColor=vec4(c*smoothstep(.5,.05,r)*(1.-vL)*.42,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}));return s.frustumCulled=!1,s.renderOrder=8,s.visible=!1,s.userData.u=n,s}var Yf=class{constructor(e=180){this.n=e,this.k=0,this.P=new Float32Array(e*3).fill(-50),this.V=new Float32Array(e*3),this.C=new Float32Array(e*3),this.L=new Float32Array(e),this.S=new Float32Array(e);let t=new rt;t.setAttribute("position",new At(this.P,3)),t.setAttribute("color",new At(this.C,3)),t.setAttribute("tam",new At(this.S,1)),this.u={uH:{value:700}},this.m=new Jn(t,new Gt({uniforms:this.u,vertexShader:"attribute vec3 color; attribute float tam; uniform float uH; varying vec3 vC; void main(){ vC=color; vec4 v=viewMatrix*vec4(position,1.); gl_Position=projectionMatrix*v; gl_PointSize=tam<=0.?0.:clamp(uH*tam/-v.z,1.,24.); }",fragmentShader:`varying vec3 vC; void main(){ vec2 q=abs(gl_PointCoord-.5); if(q.x*1.6+q.y>.5) discard; gl_FragColor=vec4(vC,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`})),this.m.frustumCulled=!1,this.m.renderOrder=-1}solta(e,t,n,s,r=1,o=.022){for(let l=0;l<s;l++){let a=this.k=(this.k+1)%this.n,c=.5+Math.random()*.8;this.P.set([e.x,e.y,e.z],a*3),this.V.set([(t.x*.9+(Math.random()-.5)*1.8)*r,(.6+Math.random()*1.8)*r,(t.z*.9+(Math.random()-.5)*1.8)*r],a*3),this.C.set([n[0]*c,n[1]*c,n[2]*c],a*3),this.L[a]=1.2+Math.random(),this.S[a]=o*(.5+Math.random())}this.on=3}up(e,t){if(this.on>0){this.on-=e;for(let n=0;n<this.n;n++)if(this.L[n]>0){if(this.L[n]-=e,this.L[n]<=0){this.S[n]=0;continue}let s=t.y(this.P[n*3],this.P[n*3+2]);if(this.P[n*3+1]>s+.012){this.V[n*3+1]-=9*e;for(let r=0;r<3;r++)this.P[n*3+r]+=this.V[n*3+r]*e}else this.P[n*3+1]=s+.012}for(let n of["position","color","tam"])this.m.geometry.attributes[n].needsUpdate=!0}}},ah=[[0,[-.03,.1,1]],[.27,[-.05,.14,1]],[.4,[-.25,.25,.93]],[.49,[-.55,.2,.8]],[.57,[-.85,.1,.45]],[.645,[-.65,.38,-.62]],[.715,[-.35,.78,-.55]],[.785,[-.05,.62,-.8]],[.845,[0,.97,-.25]],[.9,[0,.75,.66]],[.945,[-.02,.22,.97]],[1,[-.03,.1,1]]].map(([i,e])=>[i,qt(...e).normalize()]),AM=i=>{let e=0;for(;e<ah.length-2&&ah[e+1][0]<i;)e++;let[t,n]=ah[e],[s,r]=ah[e+1];return n.clone().lerp(r,Xf(i,t,s)).normalize()},yM=new ke,MM=(i,e)=>{let t=i.clone().normalize(),n=e.clone().addScaledVector(t,-e.dot(t)).normalize(),s=t.clone().cross(n);return new Qf().setFromRotationMatrix(yM.makeBasis(s,t,n))},ch=class{constructor(e){this.c=e,this.mod=vM();for(let t in this.mod)e.me.add(this.mod[t].m);this.fogo=xM(),this.las=new Yf,e.scene.add(this.fogo,this.las.m),this.sel="mao",this.uso=null,this.inv={madeira:0,pedra:0,carne:0};try{Object.assign(this.inv,JSON.parse(localStorage.getItem("ilha3d_inv")||"{}"))}catch{}this.queda=[],this.treme=0,this.brota=[],this.mostra()}troca(e){this.sel=e,this.uso=null;for(let t in this.mod)this.mod[t].m.visible=t===e;this.fogo.visible=e==="tocha"}ganha(e,t){this.inv[e]+=t;try{localStorage.setItem("ilha3d_inv",JSON.stringify(this.inv))}catch{}this.mostra("+"+t+" "+e)}mostra(e){let t=document.getElementById("inv");t&&(t.textContent=Object.entries(this.inv).filter(([,n])=>n).map(([n,s])=>n[0].toUpperCase()+n.slice(1)+" "+s).join("  \xB7  ")),e&&this.aviso(e)}aviso(e){let t=document.getElementById("av");t&&(t.textContent=e,t.style.opacity=1,clearTimeout(this.ta),this.ta=setTimeout(()=>{t.style.opacity=0},1500))}alvo(){let{P:e,arv:t,pedras:n,bichos:s}=this.c,r=e(),o=null,l=9,a=(c,u,h,f,p,v)=>{let x=Math.hypot(u-r.x,h-r.z)-f,m=Math.atan2(u-r.x,h-r.z),g=Math.abs(Math.atan2(Math.sin(m-r.a),Math.cos(m-r.a)));x<v&&g<(x<.9?2.2:1.25)&&x+g*.5<l&&(l=x+g*.5,o={o:c,x:u,z:h,r:f,tipo:p,a:m,d:x})};if(this.sel==="machado")for(let c of t)c.fora||a(c,c.x,c.z,this.rTronco(c),"arv",2.1);if(this.sel==="picareta")for(let c of n())for(let u of c.list)a(u,u.x,u.z,u.s*.85,"pedra",2);if(this.sel==="lanca")for(let c of s())c.vivo&&a(c,c.x,c.z,.3*c.s,"bicho",2.3);return o}rTronco(e){return Math.max(.03,.24*e.s*(e.s>1.15?1.1:1))}usa(){if(this.uso||this.c.P().swim)return;if(this.sel==="mao")return this.aviso("Escolha uma ferramenta");if(this.sel==="tocha"){this.uso={tipo:"tocha",u:0,dur:.9};return}let e=this.alvo();this.uso={tipo:this.sel==="lanca"?"lanca":"golpe",u:this.sel==="lanca"?0:.3,dur:this.sel==="lanca"?.85:1.78,a:e,bateu:0}}antes(e){let t=this.uso,n=this.c.P();if(!t)return;if(t.tipo!=="tocha"&&(n.v*=Math.exp(-e*12)),t.a){let r=Math.atan2(t.a.x-n.x,t.a.z-n.z),o=Math.atan2(Math.sin(r-n.a),Math.cos(r-n.a));n.a+=o*Math.min(1,e*7);let l=t.a.r+(t.tipo==="lanca"?1.45:1.13),a=Math.hypot(t.a.x-n.x,t.a.z-n.z),c=d0(a-l,-1.4*e,(t.tipo==="lanca"?0:1.1)*e);t.a.tipo!=="bicho"&&(n.x+=(t.a.x-n.x)/a*c,n.z+=(t.a.z-n.z)/a*c)}if(t.tipo!=="golpe")t.u+=e/t.dur;else{let r=t.u>.8&&t.u<.95?1:1.12;t.u+=e/t.dur*r}let s=t.tipo==="lanca"?.52:.955;!t.bateu&&t.u>=s&&(t.bateu=1,this.bate(t)),t.u>=(t.tipo==="golpe"?1.16:1)&&(this.uso=null,this.seg&&this.sel!=="tocha"&&this.usa())}bate(e){let{ter:t,balancaArv:n,tira:s,anel:r}=this.c,o=this.c.P(),l=Math.sin(o.a),a=Math.cos(o.a),c=e.a,u=o.y+.95;if(!c)return;let h=c.x-l*c.r,f=c.z-a*c.r,p=qt(h,u,f),v=qt(-l,0,-a);if(c.tipo==="arv"){let x=c.o;if(x.fora)return;x.vida=(x.vida??{Muda:1,Jovem:3,Adulta:6,Antiga:9}[this.c.NIVEL(x.id)])-1,this.las.solta(p,v,[.62,.44,.24],14+x.s*8|0,1),this.las.solta(p,v,[.16,.11,.07],6,.8),this.treme=Math.max(this.treme,.25),n(x),this.corte(x,c,u),x.vida<=0&&this.derruba(x,l,a)}else if(c.tipo==="pedra"){let x=c.o;x.vida=(x.vida??3+x.s*5|0)-1,p.y=t.y(h,f)+x.s*.55,this.las.solta(p,v,[.3,.29,.27],16,1.15,.02),this.las.solta(p,qt(0,1,0),[1.6,1.2,.6],4,1.6,.01),this.treme=.3,x.vida<=0&&(this.las.solta(p,v,[.26,.25,.23],40,1.3,.05),s(x),this.ganha("pedra",2+x.s*5|0))}else{let x=c.o;if(Math.hypot(x.x-o.x,x.z-o.z)>2.9)return;this.las.solta(qt(x.x,x.y+.55*x.s,x.z),v,[.3,.02,.02],7,.6,.014),this.c.fere(x)}}corte(e,t,n){let s=this.c.P();if(!e.talho){let l=new $s(1,14,10),a=e.talho=new Dt(l,this.mt||=new Wt({color:12159573,roughness:.9}));a.position.set(t.x-Math.sin(s.a)*t.r*.93,n,t.z-Math.cos(s.a)*t.r*.93),a.rotation.y=s.a,a.renderOrder=-2,e.gol=0,this.c.scene.add(a)}e.gol++;let r=Math.min(1,.35+e.gol*.13),o=t.r;e.talho.scale.set(o*.85*r,.035+.055*r*Math.min(1,e.s),o*.13*r+.004)}derruba(e,t,n){let{scene:s,tiraArv:r,toco:o}=this.c,l=e.S;r(e),e.talho&&(s.remove(e.talho),e.talho=null);let a=l.lod[0].map(c=>{let u=new Un(c.geometry,c.material,1);return u.setMatrixAt(0,e.m),u.setColorAt(0,new Ne(1,1,1)),u.castShadow=u.receiveShadow=!0,u.frustumCulled=!1,u.renderOrder=-2,s.add(u),u});this.queda.push({e,o:a,a:.02,v:.1,dx:t+(Math.random()-.5)*.35,dz:n+(Math.random()-.5)*.35,t:0,chao:0,m0:e.m.clone(),h:Math.min(.5,.5*e.s)}),o(e)}quedas(e){for(let t of this.queda){t.t+=e;let{e:n}=t,s=Math.hypot(t.dx,t.dz),r=qt(t.dz/s,0,-t.dx/s),o=10*n.s;if(!t.chao){t.v+=2.6/Math.max(1.2,Math.sqrt(o))*Math.sin(Math.max(.06,t.a))*2.4*e,t.a+=t.v*e;let h=Math.PI/2-.03-Math.atan2(this.c.ter.y(n.x+t.dx/s*o*.7,n.z+t.dz/s*o*.7)-this.c.ter.y(n.x,n.z),o*.7);if(t.a>=h)if(t.a=h,t.v*=-.16,(Math.abs(t.v)<.1||t.q>1)&&(t.chao=t.t,t.v=0),t.q)t.q++;else{t.q=1,this.treme=1.1*Math.min(1,n.s+.2);for(let p=1;p<9;p++){let v=n.x+t.dx/s*o*p/9,x=n.z+t.dz/s*o*p/9;this.las.solta(qt(v,this.c.ter.y(v,x)+.3,x),qt(0,1,0),[.1,.19,.04],9,1.3,.05)}this.c.reassa();let f=this.c.NIVEL(n.id);this.ganha("madeira",{Muda:1,Jovem:3,Adulta:8,Antiga:14}[f])}}let l=t.chao?d0((t.t-t.chao-9)/3,0,1):0,a=new Qf().setFromAxisAngle(r,t.a),c=qt(n.x,this.c.ter.y(n.x,n.z)+t.h*(1-l),n.z),u=new ke().makeTranslation(c.x,c.y-l*.8,c.z).multiply(new ke().makeRotationFromQuaternion(a)).multiply(new ke().makeScale(1-l*.15,1-l*.15,1-l*.15)).multiply(new ke().makeTranslation(-c.x,-(this.c.ter.y(n.x,n.z)+t.h*.25),-c.z)).multiply(t.m0);t.o.forEach(h=>{h.setMatrixAt(0,u),h.instanceMatrix.needsUpdate=!0}),l>=1&&(t.o.forEach(h=>{this.c.scene.remove(h),h.dispose()}),t.fim=1)}this.queda=this.queda.filter(t=>!t.fim)}mao(e,t){let{me:n,P:s,cam:r}=this.c,o=s().an,l=o.r,a=this.mod[this.sel],c=this.uso;if(this.las.up(e,this.c.ter),this.quedas(e),this.treme*=Math.exp(-e*6),this.gr===void 0&&(this.gr=null,n.traverse(w=>{w.name==="pele"&&(this.gr=w.material.userData.g.uGr.value)})),(!a||s().swim)&&this.gr&&this.gr.multiplyScalar(Math.exp(-e*10)),!a){this.c.U.uTo.value.w=0;return}if(a.m.visible=!s().swim,this.fogo.visible=this.sel==="tocha"&&a.m.visible,!a.m.visible){this.c.U.uTo.value.w=0;return}let u=w=>qt(...Gf[w].c),h=w=>qt(...Gf[w].a),f=w=>l.b["fore"+w].q,p=(w,d)=>new Qf().setFromUnitVectors(h(w).applyQuaternion(f(w)),d).multiply(f(w)),v=(w,d)=>(l.put("hand"+w,d),l.b["hand"+w].w.clone().add(u(w).applyQuaternion(d))),x=c&&(c.tipo==="golpe"||c.tipo==="lanca")?o.uw:0;this.k=(this.k||0)+((x>.01?x:0)-(this.k||0))*Math.min(1,e*16),x=this.k,c&&c.tipo==="golpe"&&(this.uu=c.u);let m,g,y=a.mao,R,_=h("R").applyQuaternion(f("R"));if(this.sel==="tocha")m=qt(-.04,1,.22).normalize(),g=qt(0,0,1),y=a.peg;else if(this.sel==="lanca"){let w=o.kc||0;m=_.lerp(qt(-.03,.99,.1),w).normalize(),g=qt(0,0,1),x>.01&&(m.lerp(qt(.02,-.05,1),x).normalize(),g=qt(0,-1,0),y=lh.lerp(y,.52,x))}else if(m=_.lerp(qt(-.06,-.3,.95),.55).normalize(),g=qt(0,-1,.1),x>.01){let w=AM(Math.min(1,this.uu??0));this.sel==="picareta"&&w.applyAxisAngle(qt(1,0,0),.42),m=m.lerp(w,x).normalize(),g=g.lerp(qt(1,0,0).cross(m),x),y=lh.lerp(y,a.peg+.115,x)}if(R=v("R",p("R",m)),x>.02){let w=R.clone().addScaledVector(m,this.sel==="lanca"?.44:-.115);for(let M=0;M<2;M++)o.braco("L",w.clone().sub(u("L").applyQuaternion(p("L",m))),Math.min(1,x*1.05));let d=f("L").clone().slerp(p("L",m),x);l.put("handL",d)}this.gr&&(this.gr.x+=(1-this.gr.x)*Math.min(1,e*10),this.gr.y+=((x>.3?1:0)-this.gr.y)*Math.min(1,e*12)),a.m.quaternion.copy(MM(m,g)),a.m.position.copy(R).addScaledVector(m,-y);let T=this.c.U;if(this.sel==="tocha"){let w=R.clone().addScaledVector(m,a.len-y-.02).applyMatrix4(n.matrixWorld.compose(n.position,n.quaternion,n.scale)),d=this.fogo.userData.u;d.uP.value.copy(w),d.uT.value=t,d.uV.value.set(Math.sin(s().a)*s().v*.3,0,Math.cos(s().a)*s().v*.3),T.uTo.value.set(w.x,w.y+.1,w.z,(1.7-1.35*T.uSol2.value.w)*(.85+.1*Math.sin(t*17)+.08*Math.sin(t*29.3)))}else T.uTo.value.w=0}};function g0(){let i=new Wt({vertexColors:!0,roughness:.56}),e=i.userData.g={uGr:{value:new Le(0,0)}};return i.onBeforeCompile=t=>{Object.assign(t.uniforms,e),t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 _grip,_grin; uniform vec2 uGr; varying vec3 vPr;`).replace("#include <beginnormal_vertex>","float gq=position.x<0.?uGr.x:uGr.y; vec3 objectNormal=normalize(vec3(normal)+_grin*gq);").replace("#include <begin_vertex>","vec3 transformed=vec3(position)+_grip*gq; vPr=position;"),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vPr; uniform vec3 uSunC; float ph3(vec3 p){ p=fract(p*.3183+.1); p*=17.; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); } float pn3(vec3 x){ vec3 i=floor(x),f=fract(x); f=f*f*(3.-2.*f); return mix(mix(mix(ph3(i),ph3(i+vec3(1,0,0)),f.x),mix(ph3(i+vec3(0,1,0)),ph3(i+vec3(1,1,0)),f.x),f.y),mix(mix(ph3(i+vec3(0,0,1)),ph3(i+vec3(1,0,1)),f.x),mix(ph3(i+vec3(0,1,1)),ph3(i+vec3(1,1,1)),f.x),f.y),f.z); }`).replace("#include <color_fragment>",`#include <color_fragment>
float vd0=length(vViewPosition),pf=length(fwidth(vPr))*430.,pk=1.-smoothstep(.25,.75,pf),po1=pn3(vPr*46.),po2=mix(.45,pn3(vPr*430.),pk); diffuseColor.rgb*=mix(vec3(1.05,.96,.93),vec3(.95,1.03,1.04),po1); diffuseColor.rgb*=1.-.10*(po2-.45);`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor=clamp(roughnessFactor+(po2-.45)*.16-.06*po1,.3,1.);`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
{ float a=pk*smoothstep(3.6,1.2,vd0); if(a>0.){ float h=pn3(vPr*430.)*.6+pn3(vPr*150.)*.8; vec3 dx=dFdx(-vViewPosition),dy=dFdy(-vViewPosition); vec3 r1=cross(dy,normal),r2=cross(normal,dx); float dt=dot(dx,r1); vec3 g=sign(dt)*(dFdx(h)*r1+dFdy(h)*r2); normal=normalize(abs(dt)*normal-g*.00030*a); } }`).replace("#include <aomap_fragment>",`#include <aomap_fragment>
reflectedLight.indirectDiffuse*=vec3(1.12,1.04,.72); reflectedLight.indirectSpecular*=vec3(1.04,1.,.84);`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
{ float li=dot(reflectedLight.directDiffuse,vec3(.333))/max(dot(diffuseColor.rgb*uSunC*.3183,vec3(.333)),1e-4); reflectedLight.directDiffuse+=diffuseColor.rgb*vec3(1.,.28,.16)*uSunC*.045*smoothstep(0.,.18,li)*smoothstep(.75,.2,li); }`)},i.customProgramCacheKey=()=>"pele",i}function _M(){let i=document.createElement("canvas");i.width=i.height=256;let e=i.getContext("2d"),t=7,n=()=>(t=t*16807%2147483647)/2147483647;e.clearRect(0,0,256,256);for(let l=0;l<4;l++)for(let c=0;c<30;c++){let u=l*64+6+n()*52,h=150+n()*104,f=(n()-.5)*26,p=1.1+n()*2.1,v=150+n()*105|0;e.strokeStyle=`rgba(${v},${v},${v},1)`;let x=u,m=256;for(let g=1;g<=14;g++){let y=g/14,R=Math.max(l*64+2,Math.min(l*64+62,u+f*y*y+Math.sin(y*5+c)*1.6)),_=256-h*y;e.lineWidth=p*(1-y*y*.85),e.beginPath(),e.moveTo(x,m+1),e.lineTo(R,_),e.stroke(),x=R,m=_}}let s=e.getImageData(0,0,256,256),r=s.data;for(let l=0;l<r.length;l+=4)r[l+3]<8&&(r[l]=r[l+1]=r[l+2]=190);e.putImageData(s,0,0);let o=new Oo(i);return o.colorSpace=_i,o.anisotropy=4,o.premultiplyAlpha=!1,o}function v0(i=[.026,.018,.013],e=[.06,.04,.027]){let t=new Wt({map:_M(),alphaTest:.3,side:Tt,vertexColors:!0,roughness:.62}),n=t.userData.u={uSw:{value:new N},uFT:{value:0}};return t.onBeforeCompile=s=>{Object.assign(s.uniforms,n),s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
uniform vec3 uSw; uniform float uFT;`).replace("#include <begin_vertex>",`#include <begin_vertex>
{ float h=uv.y*uv.y; transformed+=h*(uSw*.042+vec3(sin(uFT*2.3+position.x*60.+position.y*30.),.4*sin(uFT*3.1+position.z*50.),cos(uFT*2.1+position.z*60.))*.0022*(1.+length(uSw)*2.)); }`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
uniform vec3 uSunV,uSunC;`).replace("#include <color_fragment>",`{ vec2 ts=vec2(256.); vec2 dx=dFdx(vMapUv*ts),dy=dFdy(vMapUv*ts); diffuseColor.a*=1.+max(0.,.5*log2(max(dot(dx,dx),dot(dy,dy))))*.42; float fo=diffuseColor.r; diffuseColor.rgb=mix(vec3(${i}),vec3(${e}),smoothstep(.2,1.,vColor.b)*vColor.g)*(.45+.85*fo)*vColor.r*1.25; }`).replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
normal=normalize(vNormal);`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
{ vec3 px=dFdx(vViewPosition),py=dFdy(vViewPosition); vec3 T=normalize(-(px*dFdy(vMapUv.y)-py*dFdx(vMapUv.y))+1e-6),VV=normalize(vViewPosition),H=normalize(VV+uSunV); float li=clamp(dot(reflectedLight.directDiffuse,vec3(1.))/max(dot(diffuseColor.rgb*uSunC,vec3(.3183)),1e-4),0.,1.); float a=dot(normalize(T+normal*.10),H),b=dot(normalize(T-normal*.16),H); reflectedLight.directSpecular=uSunC*li*vColor.r*(pow(sqrt(max(0.,1.-a*a)),110.)*.030+pow(sqrt(max(0.,1.-b*b)),26.)*vec3(.030,.020,.013)*.55); }`)},t.customProgramCacheKey=()=>"cabelo",t}var uh=ct,wM="directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ]",Jf=uh.lights_fragment_begin.split(`
`),x0=Jf.findIndex(i=>i.includes(wM));x0>0?(Jf.splice(x0+1,0,"#ifdef LUZ","directLight.color *= luzExtra();","#endif"),uh.lights_fragment_begin=Jf.join(`
`)):console.error("luz: three mudou");{let i=uh.shadowmap_pars_fragment,e=i.indexOf("float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;"),t=i.indexOf(") * 0.2;",e);e>0&&t>0?uh.shadowmap_pars_fragment=i.slice(0,e)+`
#ifdef LUZV
shadow=texture(shadowMap,shadowCoord.xyz);
#else
float phi=interleavedGradientNoise(gl_FragCoord.xy)*PI2; vec2 q=vec2(cos(phi),sin(phi))*radius,w=vec2(-q.y,q.x); shadow=(texture(shadowMap,vec3(shadowCoord.xy+q*.9,shadowCoord.z))+texture(shadowMap,vec3(shadowCoord.xy-q*.45,shadowCoord.z))+texture(shadowMap,vec3(shadowCoord.xy+w*.7,shadowCoord.z))+texture(shadowMap,vec3(shadowCoord.xy-w*.8,shadowCoord.z)))*.25;
#endif
`+i.slice(t+8):console.error("sombra: three mudou")}var Ei={tFS:{value:null},mFS:{value:new ke},uShC:{value:new nt(0,0,30,0)},tFN:{value:null},uLT:{value:0},uFS:{value:0},uCloud:{value:1},uTo:{value:new nt(0,0,0,0)}},A0=`uniform highp sampler2DShadow tFS; uniform mat4 mFS; uniform float uFS;
float longe(vec3 wp){ vec4 c=mFS*vec4(wp+vec3(.18,.14,.13),1.); vec3 q=c.xyz/c.w; if(uFS<.5||q.x<0.||q.x>1.||q.y<0.||q.y>1.) return 1.; `,SM=`
#ifdef LUZ
uniform sampler2D tFN; uniform float uLT,uCloud; varying float vNu;
#ifdef LUZV
uniform vec4 uShC; varying float vFx; ${A0} return texture(tFS,q); }
#endif
#endif
`,EM=`
#ifdef LUZ
{ vec3 wq=cameraPosition+mvPosition.xyz*mat3(viewMatrix); vec2 q=wq.xz*.0030+uLT*vec2(.0022,.0013); float a=textureLod(tFN,q,1.).r*.84+textureLod(tFN,q*3.7+.31,1.).g*.16; vNu=mix(1.,mix(1.,.42,smoothstep(.585,.70,a)),uCloud);
#ifdef LUZV
float d=distance(wq.xz,uShC.xy)/uShC.z; vFx=d<.72?1.:mix(1.,longe(wq),smoothstep(.72,.96,d));
#endif
}
#endif
#include <fog_vertex>`,bM=`
#ifdef LUZ
varying float vNu;
#ifdef LUZV
varying float vFx; float luzExtra(){ return vNu*vFx; }
#else
uniform vec4 uShC; ${A0} vec2 e=vec2(.00022,0.); return texture(tFS,vec3(q.xy+e.xy,q.z))*.25+texture(tFS,vec3(q.xy-e.xy,q.z))*.25+texture(tFS,vec3(q.xy+e.yx,q.z))*.25+texture(tFS,vec3(q.xy-e.yx,q.z))*.25; }
float luzExtra(){ vec3 wp=cameraPosition-vViewPosition*mat3(viewMatrix); float d=distance(wp.xz,uShC.xy)/uShC.z; return d<.72?vNu:vNu*mix(1.,longe(wp),smoothstep(.72,.96,d)); }
#endif
#endif
`;function $n(i,e={}){let t=i.onBeforeCompile,n=i.customProgramCacheKey?i.customProgramCacheKey():"";return i.defines={...i.defines||{},LUZ:""},e.v&&(i.defines.LUZV=""),e.longe&&(i.defines.LONGE=""),i.onBeforeCompile=(s,r)=>{t&&t(s,r),Object.assign(s.uniforms,Ei),s.fragmentShader=s.fragmentShader.replace("void main() {",`uniform vec4 uTo;
`+bM+`
void main() {`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
if(uTo.w>0.){ vec3 tl=uTo.xyz-(cameraPosition-vViewPosition*mat3(viewMatrix)); float t2=dot(tl,tl); if(t2<90.) reflectedLight.directDiffuse+=diffuseColor.rgb*vec3(1.,.50,.17)*uTo.w*(.35+.65*max(dot((vec4(normal,0.)*viewMatrix).xyz,normalize(tl)),0.))/(1.+t2*.55)*smoothstep(90.,30.,t2); }`),s.vertexShader=s.vertexShader.replace("void main() {",SM+`
void main() {`).replace("#include <fog_vertex>",EM)},i.customProgramCacheKey=()=>n+"L"+(e.v||0)+(e.longe||0),i}var qf=null;function Kf(i,e,t,n,s){let r=new hs(16777215,1);r.castShadow=!0,r.shadow.mapSize.set(n,n);let o=r.shadow.camera;Object.assign(o,{left:-150,right:150,top:112,bottom:-112,near:1,far:420}),o.updateProjectionMatrix(),r.shadow.normalBias=0,r.position.set(120,0,75).addScaledVector(t,210),r.target.position.set(120,0,75),r.updateMatrixWorld(),r.target.updateMatrixWorld();let l=i.shadowMap.render;i.shadowMap.render=function(a,c,u){i.shadowMap.render=l;let h=s(),f=i.shadowMap.autoUpdate,p=i.shadowMap.needsUpdate;i.shadowMap.autoUpdate=!0,l.call(i.shadowMap,[r],c,u),h(),i.shadowMap.autoUpdate=f,i.shadowMap.needsUpdate=p,Ei.tFS.value=r.shadow.map.depthTexture||r.shadow.map.texture,Ei.mFS.value.copy(r.shadow.matrix),Ei.uFS.value=1,qf&&qf.dispose(),qf=r.shadow,l.call(i.shadowMap,a,c,u)}}var TM="varying vec2 vU; void main(){ vU=uv; gl_Position=vec4(position.xy,0.,1.); }",RM={type:jt,generateMipmaps:!1},CM={type:sa,format:ra,generateMipmaps:!1},Zf=new rt;Zf.setAttribute("position",new Xe([-1,-1,0,3,-1,0,-1,3,0],3));Zf.setAttribute("uv",new Xe([0,0,2,0,0,2],2));var fh=class{constructor(e){this.R=e,this.H=e.extensions.has("EXT_color_buffer_float")?CM:RM,this.cam=new cs(-1,1,1,-1,0,1),this.sc=new qs,this.sc.matrixWorldAutoUpdate=!1,this.q=new Dt(Zf),this.q.frustumCulled=!1,this.sc.add(this.q);let t=(s,r,o={})=>new Gt({vertexShader:TM,fragmentShader:"precision highp float; varying vec2 vU; "+s,uniforms:r,depthTest:!1,depthWrite:!1,toneMapped:!1,...o}),n=()=>({value:null});this.blit=t("uniform sampler2D tC; void main(){ gl_FragColor=vec4(texture2D(tC,vU).rgb,1.); }",{tC:n()}),this.down=t("uniform sampler2D tC; uniform vec2 uP; uniform float uK; vec3 g(vec2 o){ return min(texture2D(tC,vU+o*uP).rgb,vec3(24.)); } void main(){ vec3 c=(g(vec2(-1.,-1.))+g(vec2(1.,-1.))+g(vec2(-1.,1.))+g(vec2(1.,1.)))*.25; if(uK>0.){ float l=max(c.r,max(c.g,c.b)); c*=max(0.,l-uK)/max(l,1e-3); } gl_FragColor=vec4(c,1.); }",{tC:n(),uP:{value:new Le},uK:{value:0}}),this.up=t("uniform sampler2D tC; uniform vec2 uP; void main(){ vec3 c=texture2D(tC,vU).rgb*4.; c+=(texture2D(tC,vU+vec2(uP.x,0.)).rgb+texture2D(tC,vU-vec2(uP.x,0.)).rgb+texture2D(tC,vU+vec2(0.,uP.y)).rgb+texture2D(tC,vU-vec2(0.,uP.y)).rgb)*2.; c+=texture2D(tC,vU+uP).rgb+texture2D(tC,vU-uP).rgb+texture2D(tC,vU+vec2(uP.x,-uP.y)).rgb+texture2D(tC,vU+vec2(-uP.x,uP.y)).rgb; gl_FragColor=vec4(c/16.,1.); }",{tC:n(),uP:{value:new Le}},{blending:ds}),this.ray=t("uniform sampler2D tC; uniform highp sampler2D tD; uniform vec2 uS; uniform float uI; float ih(vec2 p){ return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715)))); } void main(){ vec2 d=(uS-vU)/16.; float ln=length(uS-vU); vec2 p=vU+d*ih(gl_FragCoord.xy); float w=1.; vec3 c=vec3(0.); for(int i=0;i<14;i++){ if(p.x>0.&&p.x<1.&&p.y>0.&&p.y<1.){ float z=texture2D(tD,p).r; if(z>.99999){ vec3 q=min(texture2D(tC,p).rgb,vec3(6.)); c+=q*w*smoothstep(.55,1.4,dot(q,vec3(.33))); } } p+=d; w*=.915; } gl_FragColor=vec4(c/14.*uI*exp(-ln*1.4),1.); }",{tC:n(),tD:n(),uS:{value:new Le},uI:{value:0}}),this.fin=t(`uniform sampler2D tC,tB,tR; uniform float uB,uE,uT; uniform vec2 uP;
vec3 aces(vec3 x){ mat3 a=mat3(.59719,.07600,.02840,.35458,.90834,.13383,.04823,.01566,.83777),b=mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602); x=a*x; x=(x*(x+.0245786)-.000090537)/(x*(.983729*x+.4329510)+.238081); return clamp(b*x,0.,1.); }
void main(){ vec3 m=texture2D(tC,vU).rgb,c=m; vec3 n=(texture2D(tC,vU+vec2(uP.x,0.)).rgb+texture2D(tC,vU-vec2(uP.x,0.)).rgb+texture2D(tC,vU+vec2(0.,uP.y)).rgb+texture2D(tC,vU-vec2(0.,uP.y)).rgb)*.25; vec3 dl=m-n; c+=clamp(dl,-.08*(m+.1),.08*(m+.1))*.9;   /* nitidez leve */
 c+=texture2D(tB,vU).rgb*uB+texture2D(tR,vU).rgb*vec3(1.,.90,.70); c=aces(c*uE*1.6667*.72);
 float l=dot(c,vec3(.2126,.7152,.0722)); c=mix(vec3(l),c,1.12); c=mix(c,c*c*(3.-2.*c),.22); c*=mix(vec3(.965,.99,1.05),vec3(1.035,1.0,.955),smoothstep(.08,.75,l));
 vec2 q=vU-.5; c*=1.-dot(q,q)*.34; c=mix(c*12.92,1.055*pow(max(c,vec3(1e-5)),vec3(1./2.4))-.055,step(.0031308,c)); c+=(fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))-.5)/255.; gl_FragColor=vec4(c,1.); }`,{tC:n(),tB:n(),tR:n(),uB:{value:.11},uE:{value:1},uT:{value:0},uP:{value:new Le}}),this.black=new Nn(new Uint8Array([0,0,0,255]),1,1),this.black.needsUpdate=!0}size(e,t,n){this.free();let s=this.H;this.w=e,this.h=t;let r=()=>{let a=new yi(e,t,jn);return a.minFilter=a.magFilter=Bt,a};this.A=new nn(e,t,{...s,samples:n,depthTexture:r()}),this.B=new nn(e,t,{...s,depthBuffer:!1}),this.L=[];let o=e,l=t;for(let a=0;a<5;a++)o=Math.max(2,o>>1),l=Math.max(2,l>>1),this.L.push(new nn(o,l,{...s,depthBuffer:!1}));this.rr=new nn(e>>2,t>>2,{...s,depthBuffer:!1})}free(){for(let e of[this.A,this.B,this.rr,...this.L||[]])e&&(e.depthTexture&&e.depthTexture.dispose(),e.dispose());this.A=null}pass(e,t){this.q.material=e,this.R.setRenderTarget(t),this.R.render(this.sc,this.cam)}copy(){let e=this.blit.uniforms;e.tC.value=this.A.texture,this.R.autoClear=!1,this.pass(this.blit,this.B)}finish(e,t,n){let s=this.R,r=s.autoClear;s.autoClear=!1;let o=this.down.uniforms,l=this.L,a=this.B,c=this.w,u=this.h;for(let p=0;p<5;p++)o.tC.value=a.texture,o.uP.value.set(1/c,1/u),o.uK.value=p?0:1.05,this.pass(this.down,l[p]),a=l[p],c=a.width,u=a.height;let h=this.up.uniforms;for(let p=4;p>0;p--)h.tC.value=l[p].texture,h.uP.value.set(1/l[p].width,1/l[p].height),this.pass(this.up,l[p-1]);let f=this.fin.uniforms;if(t>.01){let p=this.ray.uniforms;p.tC.value=this.B.texture,p.tD.value=this.A.depthTexture,p.uS.value.copy(e),p.uI.value=t,this.pass(this.ray,this.rr),f.tR.value=this.rr.texture}else f.tR.value=this.black;f.tC.value=this.B.texture,f.tB.value=l[0].texture,f.uE.value=n,f.uP.value.set(1/this.w,1/this.h),this.pass(this.fin,null),s.autoClear=r}};var _a=(i,e)=>new Xe(i,e),uo=77,it=()=>(uo=uo*16807%2147483647)/2147483647,hi=Math.PI*2,fr=class{constructor(){this.p=[],this.n=[],this.c=[],this.i=[]}v(e,t,n,s,r,o,l){let a=Math.hypot(s,r,o)||1;return this.p.push(e,t,n),this.n.push(s/a,r/a,o/a),this.c.push(l[0],l[1],l[2],1),this.p.length/3-1}blade(e,t,n,s,r,o,l,a,c=4){let u=Math.cos(r),h=Math.sin(r),f=null;for(let p=0;p<=c;p++){let v=p/c,x=o*v*v,m=n*(v-.18*o/n*v*v*v),g=s*(1-Math.pow(v,2.2))+8e-4,y=l.map((d,M)=>d+(a[M]-d)*v),R=e+u*x,_=t+h*x,T=this.v(R-h*g,m,_+u*g,u*.5-h*.6,.7,h*.5+u*.6,y),w=this.v(R+h*g,m,_-u*g,u*.5+h*.6,.7,h*.5-u*.6,y);f&&this.i.push(f[0],T,f[1],f[1],T,w),f=[T,w]}}tube(e,t,n,s){let r=null;for(let o=0;o<e.length;o++){let l=this.p.length/3;for(let a=0;a<n;a++){let c=a/n*hi;this.v(e[o][0]+Math.cos(c)*t[o],e[o][1],e[o][2]+Math.sin(c)*t[o],Math.cos(c),.15,Math.sin(c),s[o])}if(r!==null)for(let a=0;a<n;a++){let c=r+a,u=r+(a+1)%n;this.i.push(c,c+n,u,u,c+n,u+n)}r=l}}geo(){let e=new rt;return e.setAttribute("position",_a(this.p,3)),e.setAttribute("normal",_a(this.n,3)),e.setAttribute("color",_a(this.c,4)),e.setIndex(this.i),e}};function jf(i){uo=i;let e=new fr;for(let t=0;t<44;t++){let n=it()*hi,s=Math.sqrt(it())*.42,r=.55+it()*1.15;e.blade(Math.cos(n)*s,Math.sin(n)*s,r,.008+it()*.007,n+it()*2.2-.6,.12+it()*it()*.95,[.045,.06,.018],[.24,.29,.085].map(o=>o*(.8+it()*.5)),4)}for(let t=0;t<5;t++){let n=it()*hi,s=it()*.2,r=Math.cos(n)*s,o=Math.sin(n)*s,l=1.35+it()*.5,a=(it()-.5)*.16,c=[.12,.15,.05],u=[.12,.055,.022],h=f=>[r+a*f*f,l*f,o+a*.6*f*f];e.tube([h(0),h(.5),h(.8),h(.81),h(.93),h(.94),h(1)],[.005,.0045,.004,.0115,.0115,.003,.001],6,[c,c,c,u,u,c,[.3,.25,.12]])}return e.geo()}function $f(i){uo=i;let e=new fr;for(let t=0;t<30;t++){let n=it()*hi,s=Math.sqrt(it())*.16,r=.45+it()*.55;e.blade(Math.cos(n)*s,Math.sin(n)*s,r,.0045+it()*.003,n+it()-.5,.1+it()*.34,[.04,.055,.014],(it()<.35?[.42,.33,.14]:[.19,.235,.06]).map(o=>o*(.8+it()*.5)),3)}for(let t=0;t<7;t++){let n=it()*hi,s=it()*.1,r=Math.cos(n)*s,o=Math.sin(n)*s,l=.85+it()*.35,a=.1+it()*.16,c=[.3,.27,.11],u=h=>[r+Math.cos(n)*a*h*h,l*h,o+Math.sin(n)*a*h*h];e.tube([u(0),u(.72),u(.74),u(.86),u(1)],[.0022,.0018,.006,.007,8e-4],4,[c,c,[.42,.32,.15],[.46,.36,.18],[.4,.3,.15]])}return e.geo()}function mh(i,e,t,n=7){uo=i;let s=new fr;for(let r=0;r<9;r++){let o=it()*hi,l=it()*.13;s.blade(Math.cos(o)*l,Math.sin(o)*l,.1+it()*.1,.008,o,.08,[.04,.07,.02],[.11,.18,.04],2)}for(let r=0;r<n;r++){let o=it()*hi,l=Math.sqrt(it())*.16,a=Math.cos(o)*l,c=Math.sin(o)*l,u=.2+it()*.22,h=Math.cos(o)*.05,f=Math.sin(o)*.05,p=[.08,.13,.035];s.tube([[a,0,c],[a+h*.3,u*.55,c+f*.3],[a+h,u,c+f]],[.0022,.0019,.0017],4,[p,p,p]);let v=a+h,x=c+f,m=9,g=.022+it()*.01,y=h*5,R=f*5,_=.15+it()*.5,T=s.v(v,u+.006,x,y,1,R,t);for(let d=0;d<m;d++){let M=d/m*hi,I=hi/m*.46,P=.8+it()*.3,L=e.map(X=>X*(.78+it()*.35)),H=(X,Z)=>u-Z*(y*Math.cos(X)+R*Math.sin(X))*.7+Z*_,D=(X,Z,he)=>s.v(v+Math.cos(X)*Z,H(X,Z),x+Math.sin(X)*Z,y+Math.cos(X)*-.25,1,R+Math.sin(X)*-.25,L.map(me=>me*he)),U=D(M-I*.5,g*.22,.6),k=D(M+I*.5,g*.22,.6),W=D(M-I,g*.72*P,1),G=D(M+I,g*.72*P,1),ie=D(M,g*P,1.05);s.i.push(U,W,k,k,W,G,W,ie,G)}let w=s.p.length/3;for(let d=0;d<6;d++){let M=d/6*hi;s.v(v+Math.cos(M)*g*.27,u+.003,x+Math.sin(M)*g*.27,Math.cos(M),.8,Math.sin(M),t.map(I=>I*.7))}for(let d=0;d<6;d++)s.i.push(T,w+(d+1)%6,w+d)}return s.geo()}function y0(i){uo=i;let e=new js(1,2),t=e.attributes.position,n=new Map;for(let r=0;r<t.count;r++){let o=[t.getX(r),t.getY(r),t.getZ(r)].map(a=>a.toFixed(3)).join();n.has(o)||n.set(o,.92+it()*.11);let l=n.get(o);t.setXYZ(r,t.getX(r)*l,t.getY(r)*l*.55,t.getZ(r)*l*.78)}let s=e.attributes.normal;for(let r=0;r<t.count;r++){let o=t.getX(r),l=t.getY(r)/.3,a=t.getZ(r)/.61,c=Math.hypot(o,l,a);s.setXYZ(r,o/c,l/c,a/c)}return e.setAttribute("color",_a(new Array(t.count*4).fill(1),4)),e}function M0(){let i=new fr,e=11,t=5;for(let n=0;n<=t;n++)for(let s=0;s<e;s++){let r=(s/(e-1)-.5)*2.3,o=n/t,l=1+.06*(s%2?1:-1)*o,a=[.8,.66,.55].map((c,u)=>c*(.82+.25*(s%2))*(u?1-.12*o:1));i.v(Math.sin(r)*o*l,Math.sin(o*2.6)*.34,Math.cos(r)*o*l-.4,Math.sin(r)*.5,1,Math.cos(r)*.5,a)}for(let n=0;n<t;n++)for(let s=0;s<e-1;s++){let r=n*e+s;i.i.push(r,r+e,r+1,r+1,r+e,r+e+1)}return i.geo()}function _0(){let i=new ss(1,1,2,2);i.rotateX(-Math.PI/2);let e=i.attributes.position;for(let t=0;t<e.count;t++)e.setY(t,.02+.09*Math.abs(e.getX(t))+.05*e.getZ(t)*e.getX(t));return i.computeVertexNormals(),i.setAttribute("color",_a(new Array(e.count*4).fill(1),4)),i}function w0(i,e){let t=new fr,n=[.8,.8,.79],s=[.42,.44,.47],r=[.05,.05,.055],o=[.85,.5,.1];t.tube([[0,0,.23],[0,.004,.2],[0,.012,.13],[0,0,.03],[0,-.004,-.1],[0,0,-.2],[0,.004,-.29]].map(f=>f),[.003,.02,.032,.048,.042,.02,.004],8,[o,o,n,n,n,n,n]);{t.p.length=t.n.length=t.c.length=t.i.length=0;let f=[.25,.215,.19,.14,.04,-.1,-.2,-.3],p=[.002,.007,.024,.034,.05,.043,.02,.012],v=[o,o,n,n,n,n,n,n],x=null;for(let m=0;m<f.length;m++){let g=t.p.length/3;for(let y=0;y<8;y++){let R=y/8*hi;t.v(Math.cos(R)*p[m]*(m===7?3.4:1),Math.sin(R)*p[m]*(m===7?.3:.9)+(m<4?.008:0),f[m],Math.cos(R),Math.sin(R),0,v[m])}if(x!==null)for(let y=0;y<8;y++){let R=x+y,_=x+(y+1)%8;t.i.push(R,_,R+8,_,_+8,R+8)}x=g}}for(let f of[1,-1]){let p=[.03,.16,.32,.46,.6,.7],v=[.075,.085,.06,.015,-.05,-.115],x=[-.085,-.075,-.065,-.075,-.1,-.135],m=t.p.length/3;p.forEach((g,y)=>{let R=y>4?r:s;t.v(g*f,.02,v[y],0,1,0,R),t.v(g*f,.016,x[y],0,1,0,y>3?r:n)});for(let g=0;g<5;g++){let y=m+g*2;t.i.push(y,y+2,y+1,y+1,y+2,y+3)}}let l=t.geo(),a=new Wt({vertexColors:!0,roughness:.8,side:Tt,envMapIntensity:.9});l.setAttribute("fa",new An(new Float32Array(i*2),2)),a.onBeforeCompile=f=>{f.vertexShader=f.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 fa;`).replace("#include <begin_vertex>","vec3 transformed=position; { float x=abs(position.x),sg=sign(position.x); if(x>.028){ float a1=fa.x*.95+.12,a2=-fa.x*.55-.20+fa.y; float l1=min(x,.32),l2=max(0.,x-.32); transformed.x=sg*(cos(a1)*l1+cos(a1+a2)*l2); transformed.y=position.y+sin(a1)*l1+sin(a1+a2)*l2; } }")};let c=new Un(l,a,i);c.frustumCulled=!1,c.castShadow=!1;let u=[];for(let f=0;f<i;f++)u.push({cx:34+it()*70,cz:20+it()*110,R:10+it()*16,h:9+it()*10,w:(.24+it()*.16)*(it()<.5?1:-1),p:it()*6.28,f:it()*9});let h=new Vt;return h.rotation.order="YXZ",{m:c,up(f){u.forEach((p,v)=>{let x=p.p+f*p.w,m=p.cx+Math.cos(x)*p.R+Math.sin(f*.05+v)*14,g=p.cz+Math.sin(x)*p.R,y=p.h+Math.sin(f*.21+p.f)*2.2;h.position.set(m,y,g),h.rotation.set(-Math.cos(f*.21+p.f)*.06,Math.atan2(-Math.sin(x)*Math.sign(p.w),Math.cos(x)*Math.sign(p.w)),-Math.sign(p.w)*-.32),h.scale.setScalar(1.15),h.updateMatrix(),c.setMatrixAt(v,h.matrix);let R=Math.sin(f*.33+p.f*2),_=Xt.smoothstep(R,.1,.5),T=f*11+p.f;c.geometry.attributes.fa.setXY(v,Math.sin(T)*.62*_+.05,-Math.max(0,Math.cos(T))*.55*_)}),c.instanceMatrix.needsUpdate=!0,c.geometry.attributes.fa.needsUpdate=!0}}}function S0(i,e,t){let n=new fs,s=new ss(.085,.085,1,2);n.index=s.index,n.setAttribute("position",s.attributes.position),n.setAttribute("normal",s.attributes.normal),n.setAttribute("uv",s.attributes.uv);let r=new Float32Array(t*4);for(let c=0;c<t*4;c++)r[c]=it();n.setAttribute("sd",new An(r,4)),n.instanceCount=t;let o={uC:{value:new N}},l=new Kn({map:e,alphaTest:.4,side:Tt});l.onBeforeCompile=c=>{Object.assign(c.uniforms,i,o),c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
${Xi}
attribute vec4 sd; uniform float uT; uniform vec3 uC; uniform sampler2D tS; varying vec3 vFc;`).replace("#include <begin_vertex>","float ti=uT*(.045+.035*sd.w)+sd.z*7.; float cy=floor(ti),fr=ti-cy; vec2 h=fract(sin(vec2(cy*12.98+sd.x*78.2,cy*39.3+sd.y*11.1))*43758.5); vec2 q=uC.xz+(fract((sd.xy+h)-uC.xz/34.)-.5)*34.; vec2 gp=q+vec2(.86,.5)*fr*3.6+vec2(sin(uT*1.4+sd.w*40.),cos(uT*1.1+sd.z*40.))*.45; float sh=texture2D(tS,(gp-uMap.xy)*uMap.zw+uHalf).r; float gy=ter(gp).r; float a=uT*(1.6+sd.x*2.)+sd.w*30.,b=uT*(2.3+sd.y*1.5)+sd.z*20.; mat3 rm=mat3(cos(a),0.,-sin(a),0.,1.,0.,sin(a),0.,cos(a))*mat3(1.,0.,0.,0.,cos(b),sin(b),0.,-sin(b),cos(b)); vec3 transformed=rm*position*step(sh,.93)*step(.05,gy)*(.7+sd.w*.6)+vec3(gp.x,gy+mix(6.5,.02,fr),gp.y); vFc=mix(vec3(1.5,.95,.35),vec3(1.1,1.2,.6),step(.5,sd.x));"),c.fragmentShader=c.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vFc;`).replace("#include <map_fragment>",`#include <map_fragment>
diffuseColor.rgb*=vFc;`)};let a=new Dt(n,l);return a.frustumCulled=!1,a.receiveShadow=!1,a.userData.u=o,a}function E0(i,e){let t=new rt,n=new Float32Array(e*3);for(let l=0;l<e*3;l++)n[l]=it();t.setAttribute("position",new At(n,3));let s={...i,uC:{value:new N},uH:{value:700},tD:{value:null},uDR:{value:new Le}},r=new Gt({uniforms:s,transparent:!0,depthWrite:!1,blending:ds,vertexShader:`${Xi}
uniform sampler2D tS; uniform float uT,uH; uniform vec3 uC; varying float vA; void main(){ vec3 p=position; vec3 w=uC+(fract(p+vec3(uT*.012,uT*.004*(p.x-.5),uT*.009)-uC/vec3(16.,5.,16.))-.5)*vec3(16.,5.,16.); w.x+=sin(uT*.7+p.y*40.)*.2; w.y+=sin(uT*.5+p.z*50.)*.15; float d=distance(w,cameraPosition); vA=smoothstep(8.,3.,d)*smoothstep(.5,1.6,d)*(.35+.65*sin(uT*1.3+p.x*90.)); vA*=mix(.25,1.,1.-texture2D(tS,(w.xz-uMap.xy)*uMap.zw+uHalf).r*.9); gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); gl_PointSize=clamp(uH*.011/d,1.,5.); }`,fragmentShader:`uniform highp sampler2D tD; uniform vec2 uDR; void prof(){ if(uDR.x>0.&&gl_FragCoord.z>textureLod(tD,gl_FragCoord.xy/uDR,0.).r) discard; } uniform vec3 uSunC; varying float vA; void main(){ prof(); float r=length(gl_PointCoord-.5); gl_FragColor=vec4(uSunC*vec3(1.,.86,.6)*.30*max(vA,0.)*smoothstep(.5,.05,r),1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}),o=new Jn(t,r);return o.frustumCulled=!1,o.renderOrder=7,o}var dh=class{constructor(e=220){this.n=e,this.k=0,this.P=new Float32Array(e*3),this.V=new Float32Array(e*3),this.A=new Float32Array(e*2);let t=new rt;t.setAttribute("position",new At(this.P,3)),t.setAttribute("ab",new At(this.A,2)),this.u={uH:{value:700},tD:{value:null},uDR:{value:new Le}},this.m=new Jn(t,new Gt({uniforms:this.u,transparent:!0,depthWrite:!1,vertexShader:"attribute vec2 ab; uniform float uH; varying float vA; void main(){ vec4 m=viewMatrix*vec4(position,1.); vA=ab.x; gl_Position=projectionMatrix*m; gl_PointSize=ab.x<=0.?0.:clamp(uH*ab.y/-m.z,1.,26.); }",fragmentShader:`uniform highp sampler2D tD; uniform vec2 uDR; void prof(){ if(uDR.x>0.&&gl_FragCoord.z>textureLod(tD,gl_FragCoord.xy/uDR,0.).r) discard; } varying float vA; void main(){ prof(); vec2 q=gl_PointCoord-.5; float r=length(q); if(r>.5||vA<=0.) discard; gl_FragColor=vec4(vec3(.80,.86,.90)*(.85+.5*smoothstep(.2,-.3,q.y)),smoothstep(.5,.12,r)*min(1.,vA*2.2)*.62);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`})),this.m.frustumCulled=!1,this.m.renderOrder=8,this.on=0}solta(e,t,n,s,r,o=0,l=0){for(let a=0;a<s;a++){let c=this.k=(this.k+1)%this.n,u=Math.random()*hi,h=Math.random();this.P.set([e+Math.cos(u)*.1,t,n+Math.sin(u)*.1],c*3),this.V.set([Math.cos(u)*r*(.25+h*.5)+o,r*(.8+Math.random()*1.1),Math.sin(u)*r*(.25+h*.5)+l],c*3),this.A[c*2]=.55+Math.random()*.4,this.A[c*2+1]=.012+Math.random()*.03*Math.min(1.4,r)}this.on=1.4}up(e){if(!(this.on<=0)){this.on-=e;for(let t=0;t<this.n;t++)if(this.A[t*2]>0){this.A[t*2]-=e,this.V[t*3+1]-=7.5*e;for(let n=0;n<3;n++)this.P[t*3+n]+=this.V[t*3+n]*e}this.m.geometry.attributes.position.needsUpdate=this.m.geometry.attributes.ab.needsUpdate=!0}}},ph=class{constructor(e,t=90){this.ter=e,this.n=t,this.k=0;let n=new ss(1,1,1,2);n.rotateX(-Math.PI/2),n.setAttribute("pt",new An(new Float32Array(t*2).fill(-99),2)),this.u={uT:{value:0}};let s=new Gt({uniforms:this.u,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-8,blending:$o,premultipliedAlpha:!0,vertexShader:"attribute vec2 pt; varying vec2 vU; varying vec2 vPt; void main(){ vU=uv; vPt=pt; gl_Position=projectionMatrix*viewMatrix*instanceMatrix*vec4(position,1.); }",fragmentShader:"uniform float uT; varying vec2 vU; varying vec2 vPt; float e(vec2 p,vec2 c,vec2 r){ return length((p-c)/r); } void main(){ vec2 p=vU; float d; if(vPt.y<.5){ d=min(e(p,vec2(.5,.22),vec2(.24,.17)),min(e(p,vec2(.47,.62),vec2(.30,.20)),e(p,vec2(.40,.42),vec2(.17,.22)))); d=min(d,e(p,vec2(.33,.86),vec2(.10,.075))); d=min(d,e(p,vec2(.50,.88),vec2(.065,.055))); d=min(d,e(p,vec2(.63,.85),vec2(.06,.05))); d=min(d,e(p,vec2(.74,.79),vec2(.055,.05))); } else { d=e(p,vec2(.5,.34),vec2(.24,.20)); d=min(d,min(e(p,vec2(.24,.62),vec2(.10,.13)),e(p,vec2(.41,.74),vec2(.10,.14)))); d=min(d,min(e(p,vec2(.59,.74),vec2(.10,.14)),e(p,vec2(.76,.62),vec2(.10,.13)))); } float a=smoothstep(1.12,.72,d)*smoothstep(26.,12.,uT-vPt.x)*.80; float rim=smoothstep(.30,.0,abs(d-1.22))*smoothstep(26.,12.,uT-vPt.x)*.10; gl_FragColor=vec4(mix(vec3(1.),vec3(.50,.49,.47),min(1.,a*1.25))+rim*.4,1.); }"});this.m=new Un(n,s,t),this.m.frustumCulled=!1,this.m.count=0,this.m.renderOrder=1,this.o=new Vt,this.nr=new N}poe(e,t,n,s,r,o){let l=this.ter,a=l.y(e,t);if(a<.02||!(this.neve>.35&&a>.4)&&(l.s(l.g,e,t)>.45||l.s(l.rio,e,t)>.5&&a>.3))return;let c=this.k=(this.k+1)%this.n,u=.15;this.nr.set(l.y(e-u,t)-l.y(e+u,t),2*u,l.y(e,t-u)-l.y(e,t+u)).normalize(),this.o.position.set(e,a+.018,t),this.o.quaternion.setFromUnitVectors(new N(0,1,0),this.nr).multiply(new lt().setFromAxisAngle(new N(0,1,0),n+Math.PI)),this.o.scale.set(r?o*.8:o*.46,1,o),this.o.updateMatrix(),this.m.setMatrixAt(c,this.o.matrix),this.m.geometry.attributes.pt.setXY(c,s,r),this.m.instanceMatrix.needsUpdate=this.m.geometry.attributes.pt.needsUpdate=!0,this.m.count=Math.max(this.m.count,c+1)}};var Ia="?v=10",Da="assets/",zt=i=>document.getElementById(i),on=new URLSearchParams(location.search),Kt=Xt,gh=3/64,ys={get:(i,e)=>{try{return localStorage.getItem(i)??e}catch{return e}},set:(i,e)=>{try{localStorage.setItem(i,e)}catch{}}},Na=[{dpr:1,sh:1024,shR:24,gd:5.5,gR:14,gN:6,gM:10,fur:8,refl:0,l0:12,l1:30,fs:2048,pos:0},{dpr:1.4,sh:1536,shR:24,gd:7.5,gR:23,gN:8,gM:14,fur:12,refl:.34,l0:17,l1:40,fs:2048,pos:1,ms:2,ray:0},{dpr:1.75,sh:1792,shR:25,gd:9,gR:32,gN:10,gM:18,fur:16,refl:.42,l0:22,l1:50,fs:4096,pos:1,ms:2,ray:1}],_n=+(on.get("q")??ys.get("ilha3d_q",1));Na[_n]||(_n=1);var ot=Na[_n],Ad=i=>{let e=zt("ld");e&&(e.innerHTML="<b>N\xE3o consegui abrir o 3D</b><br><small>"+String(i).slice(0,200)+"</small>"),console.error(i)};addEventListener("error",i=>{zt("load")&&Ad(i.message)});addEventListener("unhandledrejection",i=>{zt("load")&&Ad(i.reason&&i.reason.message||i.reason)});var ht=new Fc({canvas:zt("c"),antialias:!ot.pos,stencil:!1,powerPreference:"high-performance"});ht.toneMapping=ta;ht.toneMappingExposure=1.16;ht.shadowMap.enabled=!0;ht.shadowMap.type=ir;ht.info.autoReset=!1;if(!ht.extensions.has("EXT_color_buffer_float")&&!ht.extensions.has("EXT_color_buffer_half_float")){_n=0,ot=Na[0];for(let i of Na)i.pos=0}ht.domElement.addEventListener("webglcontextlost",i=>{i.preventDefault(),_n>0&&ys.set("ilha3d_q",_n-1),setTimeout(()=>location.reload(),600)});var St=new qs,st=new tn(55,1,.12,2500),ei=+ys.get("ilha3d_r"+_n,1)||1,Ms=new N(.7213,.4734,.5055).normalize(),L0=new Ne(.62,.76,.88),wt={tH:{value:null},tS:{value:null},uMap:{value:null},uHalf:{value:null},uT:{value:0},uWind:{value:1},uSun:{value:Ms},uSunV:{value:new N},uSunC:{value:new Ne(4.9,4.3,3.45)},tMk:{value:null},tNo:{value:null},uLD:{value:new nt(12,24,40,55)},uCli:{value:new nt},uSol2:{value:new nt(0,0,0,1)},uCz:{value:new Ne(.62,.76,.88)},uTW:{value:0},uTo:Ei.uTo,tFv:{value:null},uRefr:{value:0},uCamD:{value:4},uPl:{value:new N},uRip:{value:Array.from({length:12},()=>new nt(0,0,-99,0))},uNR:{value:0},uFogC:{value:L0},uFogD:{value:.0026},uSky:{value:1.12},uLeafGain:{value:1}};function Ua(){let i=Math.min(devicePixelRatio||1,ot.dpr)*ei;ht.setPixelRatio(i),ht.setSize(innerWidth,innerHeight,!1);let e=ht.domElement.width,t=ht.domElement.height;if(ot.pos?(ui||=new fh(ht),ui.size(e,t,+(on.get("ms")??ot.ms))):ui&&ui.free(),IM(),fi&&fi.uniforms.uRes.value.set(e,t),zn&&(zn.u.uH.value=t*.9,zn.u.uDR.value.set(ot.pos?e:0,t)),Ji&&(Ji.material.uniforms.uH.value=t,Ji.material.uniforms.uDR.value.set(ot.pos?e:0,t),Ut.u.uH.value=t,Ut.u.uDR.value.set(ot.pos?e:0,t),Rt)){let n=Rt.fogo.userData.u;n.uH.value=t,n.uDR.value.set(ot.pos?e:0,t),Rt.las.u.uH.value=t}st.aspect=innerWidth/innerHeight,st.fov=innerWidth>innerHeight?52:66,st.updateProjectionMatrix(),pr&&(pr.dispose(),pr=null),ot.refl&&(pr=new nn(Math.max(64,Math.round(innerWidth*i*ot.refl)),Math.max(64,Math.round(innerHeight*i*ot.refl)),{type:jt}))}var pr=null,ui=null,zn=null,Ji=null,As=null,hd=null,_h=null;addEventListener("resize",Ua);var ud=[];function IM(){if(ti){fi=ud[ot.pos?1:0],wt.uRefr.value=ot.pos?1:0;for(let i of[...ti.w,ti.ring])i.material=fi,i.layers.set(ot.pos?2:0);for(let i of[zn&&zn.m,Ji,...Ut?Ut.objs:[],Rt&&Rt.fogo])i&&i.layers.set(ot.pos?2:0)}}var b0=0,F0=1,Ba=async i=>{let e=await i;b0++;let t=zt("bar");return t&&(t.style.width=Math.round(b0/F0*100)+"%"),e},DM=new Hc,BM=new tr,wa=i=>Ba(fetch(Da+i+".glb.gz"+Ia).then(e=>{if(!e.ok)throw Error("falta "+i);return new Response(e.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()}).then(e=>DM.parseAsync(e,""))),T0=(i,e=!0,t=!0)=>Ba(BM.loadAsync(Da+i+Ia)).then(n=>(e&&(n.colorSpace=Zt),t&&(n.wrapS=n.wrapT=qn),n.anisotropy=e?4:2,n)),Qt={},_e=new th;var vn=[];(async()=>{F0=64;let i=[["agua_n",0],["agua_f",0],["nuvem",0],["grama",1],["grama_n",0],["mata",1],["mata_n",0],["areia",1],["areia_n",0],["casca_birch",1],["cascan_birch",0],["casca_oak",1],["cascan_oak",0],["casca_pine",1],["cascan_pine",0],["casca_willow",1],["cascan_willow",0],["folha_ash",1],["folha_aspen",1],["folha_oak",1],["folha_pine",1],["fern_02",1],["nettle_plant",1],["shrub_03",1],["rock_moss_set_01",1],["rock_moss_set_01_n",0],["coast_rocks_05",1],["coast_rocks_05_n",0],["dead_tree_trunk",1],["dead_tree_trunk_n",0],["tree_stump_01",1],["tree_stump_01_n",0],...["lobo","cervo","coelho","urso"].flatMap(r=>[["pel_"+r,1],["pel_"+r+"_n",0]])],e=["carvalho","olmo","freixo","alamo","betula","abeto","pinho","arb1","arb2","arb3"],t=["fern_02","nettle_plant","shrub_03","rock_moss_set_01","coast_rocks_05","dead_tree_trunk","tree_stump_01"],n={},s=Ba(fetch(Da+"mapa.json"+Ia).then(r=>r.json()));await Promise.all([Ba(_e.load(Da,Ia)),...i.map(async([r,o])=>{Qt[r]=await T0(r+".webp",!!o),r.startsWith("pel_")&&(Qt[r].wrapS=Qt[r].wrapT=Tn,Qt[r].anisotropy=4),(r.startsWith("pel_")||t.includes(r.replace(/_n$/,"")))&&(Qt[r].flipY=!1)}),(async()=>{Qt.ceu=await T0("ceu.jpg",!0,!1),Qt.ceu.mapping=Ps,Qt.ceu.wrapS=qn})(),(async()=>{let r=await Ba(new kc().loadAsync(Da+"ceu.hdr"+Ia));r.mapping=Ps,St.environment=r})(),...e.map(async r=>{n[r]=await wa("arv_"+r)}),...t.map(async r=>{n[r]=await wa("ph_"+r)}),(async()=>{n.humano=await wa("humano"),n.lobo=await wa("lobo");for(let r of["cervo","coelho","urso"])n[r]=await wa(r)})()]),LM(await s,n,e,t),Ua(),zt("ldt").textContent="Preparando os gr\xE1ficos\u2026",await new Promise(r=>setTimeout(r,30)),bh(0),Kf(ht,St,Ms,ot.fs,G0);for(let r=0;r<3;r++)Md(performance.now());zt("load").remove(),window.__ok=1,on.get("still")||requestAnimationFrame(Fa)})().catch(Ad);var fo,dn,ti,Ns,fi,bi,Ri=[],mr=[],le,qi=null,ed,Ut=null,Ha=[],Rt=null,qe=(i,e)=>{let t=Math.imul(i|0,73856093)^Math.imul(e|0,19349663);return t=Math.imul(t^t>>>13,1274126177),((t^t>>>16)>>>0)/4294967296};function LM(i,e,t,n){wt.tNo.value=a0(),wt.tH.value=_e.tex,wt.tMk.value=_e.mask,wt.tFv.value=Qt.agua_f,Ei.tFN.value=Qt.nuvem,wt.uMap.value=_e.map,wt.uHalf.value=_e.half,fo=new Dt(new $s(1,32,20),u0(wt,Qt)),fo.frustumCulled=!1,fo.renderOrder=3,fo.userData.ceu=1,St.add(fo),St.environmentIntensity=.8,St.fog=new Lo(L0,.0026),ed=new qo(12901620,8223317,.5),St.add(ed),dn=new hs(16777215,1),dn.color.setRGB(1,.87,.69),dn.intensity=5,dn.castShadow=!0,dn.shadow.bias=-4e-4,dn.shadow.normalBias=.035,St.add(dn,dn.target),O0();let s=(E,O,K,V)=>$n(Of(E,O,K),V),r=["abeto","olmo","freixo","alamo","carvalho","olmo","freixo","carvalho","betula","olmo","freixo"],o={};i.t.forEach(([E,O,K],V)=>{let Y=r[E];Y==="abeto"&&qe(O,3)>.5&&(Y="pinho");let Ae=O*gh,de=K*gh,ue=FM(O,K),b=fd(ue),S=[Ae,de,.42*b];(o[Y]||=[]).push([Ae,de,b,qe(O,9)*6.283,qe(K,5),ue,S]),vn.push(S),_e.blob(Ae,de,Y==="abeto"||Y==="pinho"?3.4*b:4.8*b,.5)});{let E=Object.keys(o);for(let O=0,K=0;O<900&&K<80;O++){let V=qe(O,811)*240,Y=qe(O,813)*150;if(_e.s(_e.g,V,Y)<.9||_e.y(V,Y)<.6||vn.some(b=>Math.hypot(b[0]-V,b[1]-Y)<2.6)||Math.hypot(V-48.6,Y-77.7)<6)continue;K++;let Ae=qe(O,7)*.2,de=[V,Y,.06],ue=E[qe(O,5)*E.length|0];o[ue].push([V,Y,fd(Ae),qe(O,9)*6.283,qe(O,5),Ae,de]),vn.push(de)}}let l={carvalho:"oak",olmo:"willow",freixo:"oak",alamo:"willow",betula:"birch",abeto:"pine",pinho:"pine"},a={carvalho:"oak",olmo:"ash",freixo:"ash",alamo:"aspen",betula:"aspen",abeto:"pine",pinho:"pine",arb1:"ash",arb2:"oak",arb3:"pine"},c={carvalho:[.8,.92,.62],olmo:[.82,.95,.6],freixo:[.9,1,.66],alamo:[.88,1,.66],betula:[1,1.05,.62],abeto:[.72,.86,.66],pinho:[.8,.92,.66],arb1:[.78,.92,.55],arb2:[.74,.86,.52],arb3:[.7,.84,.62]},u={},h={},f=(E,O=0)=>u[E+O]||=s(new Kn({map:Qt["folha_"+a[E]],alphaTest:.42,side:Tt,vertexColors:!0,color:new Ne(...c[E])}),wt,{arv:E.startsWith("arb")?.5:1,leaf:E.startsWith("arb")?.01:.022,bend:E.startsWith("arb")?.016:.0018},{v:1,longe:O}),p=(E,O=0,K=1)=>h[E+O+K]||=s(new Kn({map:Qt["casca_"+E],normalMap:O?null:Qt["cascan_"+E],vertexColors:!0,color:E==="birch"?16777215:12168864}),wt,{arv:K,bend:K<1?.016:.0018},{longe:O}),v=(E,O,K,V,Y=!0,Ae=0,de)=>{let ue={l0:Ae,cast:Y,list:O.map(([b,S,F,$,te])=>{let oe=new ke().compose(new N(b,_e.y(b,S)-.06,S),new lt().setFromAxisAngle(new N(0,1,0),$),new N(F,F*(.94+te*.14),F));return{x:b,z:S,s:F,m:oe,v:te}}),lod:[],far:V};if(K.forEach(b=>{ue.lod.push(b.map(([S,F])=>{let $=new Un(S,F,O.length);return $.frustumCulled=!1,$.castShadow=Y,$.receiveShadow=!0,$.count=0,$.instanceMatrix.setUsage(eo),$.setColorAt(0,new Ne(1,1,1)),$.renderOrder=-2,St.add($),$}))}),ue.lod.length>1){for(let b of ue.lod.flat())b.castShadow=!1;for(let b of ue.lod[0])b.onBeforeRender=(S,F,$)=>{b.userData.c=b.count,$===fn&&(b.count=0)},b.onAfterRender=()=>{b.count=b.userData.c};ue.sh=de.map(([b,S])=>{let F=new Un(b,S,O.length);return F.frustumCulled=!1,F.castShadow=!0,F.count=0,F.renderOrder=-2,F.instanceMatrix.setUsage(eo),F.onBeforeRender=($,te,oe)=>{F.userData.c=F.count,F.count=oe===fn?ue.r0:0},F.onAfterRender=()=>{F.count=F.userData.c},St.add(F),F})}else for(let b of ue.lod.flat())b.onBeforeRender=(S,F,$)=>{b.userData.c=b.count,$===fn&&V<100&&(b.count=0)},b.onAfterRender=()=>{b.count=b.userData.c};return mr.push(ue),ue},x=(E,O)=>{let K;return e[E].scene.traverse(V=>{V.isMesh&&(V.name===O||O===void 0)&&(K||=V.geometry)}),K},m=E=>{let O=[];return e[E].scene.traverse(K=>{K.isMesh&&O.push(K.geometry)}),O},g=.36,y=.17,R=(E,O)=>{let K=new rt;for(let V in E.attributes)K.setAttribute(V,E.attributes[V]);return K.setIndex(new At(E.index.array.slice(0,O),1)),K},_=(E,O,K)=>E.attributes.color.array[O*(E.attributes.color.data?E.attributes.color.data.stride:4)+K],T=(E,O)=>{let K=E.index.array,V=0;for(;V<K.length&&_(E,K[V],2)<O*255;)V+=3;return R(E,V)},w=E=>{if(E.attributes.cc)return E;let O=E.attributes.position,K=O.count,V=_(E,0,1),Y=new Int16Array(K*4);for(let Ae=0;Ae<K;Ae+=V)for(let de=0;de<3;de++){let ue=0;for(let b=0;b<V;b++)ue+=O.getComponent(Ae+b,de)/V;for(let b=0;b<V;b++)Y[(Ae+b)*4+de]=Math.max(-32767,Math.min(32767,(O.getComponent(Ae+b,de)-ue)/2*32767))}return E.setAttribute("cc",new At(Y,4,!0)),E.userData.u=V,E},d=(E,O)=>R(w(E),Math.floor(E.attributes.position.count/E.userData.u*O)*E.userData.u/4*6),M=(E,O)=>{w(E);let K=E.userData.u,V=Math.floor(E.attributes.position.count/K*O)*K,Y=new rt,Ae=new Float32Array(V*3),de=Math.pow(O,-.48)-1;for(let ue=0;ue<V;ue++)for(let b=0;b<3;b++)Ae[ue*3+b]=E.attributes.position.getComponent(ue,b)+E.attributes.cc.array[ue*4+b]/32767*2*de;for(let ue of["normal","uv","color"])Y.setAttribute(ue,E.attributes[ue]);return Y.setAttribute("position",new At(Ae,3)),Y.setIndex(new At(E.index.array.slice(0,V/4*6),1)),Y},I=(E,O,K)=>{let V=x(E,"tronco0"),Y=x(E,"folhas0");return{l:[[[V,p(O,0,K)],[w(Y),f(E,0)]],[[T(V,g),p(O,1,K)],[d(Y,g),f(E,1)]],[[T(V,y),p(O,1,K)],[d(Y,y),f(E,1)]]],s:[[T(V,y),p(O,1,K)],[M(Y,.2),f(E,1)]]}};for(let E in o){let O=I(E,l[E],1),K=v(E,o[E],O.l,1e9,!0,0,O.s);K.arv=E,K.list.forEach((V,Y)=>{[,,,V.a,,V.id,V.so]=o[E][Y],V.S=K,V.n=E,wh(V),Ha.push(V)})}let P=(E,O={})=>$n(new Wt({map:Qt[E],normalMap:Qt[E+"_n"]||null,roughness:.9,envMapIntensity:.55,...O})),L=(E,O)=>{let K=m(E);for(let V of K)V.attributes.color||V.setAttribute("color",new At(new Uint8Array(V.attributes.position.count*4).fill(255),4,!0));return s(new Kn({map:Qt[E],alphaTest:.4,side:Tt,vertexColors:!0,color:O}),wt,{leaf:.008,bend:.05},{v:1})},H=L("fern_02",12899994),D=L("nettle_plant",12767898),U=L("shrub_03",13030556),k={},W=(E,O,K,V,Y)=>(k[E]||=[]).push([O,K,V,Y,qe(O*50,K*50)]);for(let[E,O,K,V]of i.s){let Y=O*gh,Ae=K*gh,de=qe(E,1)*6.283,ue=qe(E,2);if(V===13)W("log",Y,Ae,.9+ue*.3,de),vn.push([Y,Ae,.5]);else if(V===3)for(let b=0;b<3;b++)W("fern"+(b+E)%4,Y+(qe(E,b+3)-.5)*1.4,Ae+(qe(E,b+7)-.5)*1.4,1.25+qe(E,b)*.7,de+b*2);else if(V===12||V===11)for(let b=0;b<7;b++)W("nettle"+(4+(b&1)),Y+(qe(E,b+3)-.5)*1.1,Ae+(qe(E,b+17)-.5)*1.1,3.4+qe(E,b)*1.6,de+b);else if(V===10||V===9)for(let b=0;b<7;b++)W("shr"+b%4,Y+(qe(E,b+3)-.5)*1,Ae+(qe(E,b+11)-.5)*1,1.6+qe(E,b)*.8,de+b*1.3);else{let b=V===8||V===2?3:1+(E&1);W("arb"+b,Y,Ae,.72+ue*.5,de),_e.blob(Y,Ae,1.5,.4)}}for(let E=0;E<900;E++){let O=qe(E,101)*240,K=qe(E,103)*150;_e.s(_e.g,O,K)<.9||_e.s(_e.shade.map?_e.shade:_e.g,O,K)>215||W("fern"+E%4,O,K,.9+qe(E,5)*.8,qe(E,6)*6.283)}let G=m("fern_02"),ie=m("nettle_plant"),X=m("shrub_03");for(let E in k){let O=+E.slice(-1);if(E.startsWith("fern"))v(E,k[E],[[[G[O],H]]],48,!1);else if(E.startsWith("nettle"))v(E,k[E],[[[ie[O],D]]],40,!1);else if(E.startsWith("shr"))v(E,k[E],[[[X[O],U]]],40,!1);else if(E==="log")v(E,k[E],[[[x("dead_tree_trunk"),P("dead_tree_trunk")]]],90);else{let K=I(E,"oak",.5);v(E,k[E],K.l,95,!0,.5,K.s)}}let Z=m("rock_moss_set_01"),he=Z.map(()=>[]),me=[];for(let E=0;E<260;E++){let O=qe(E,211)*240,K=qe(E,213)*150,V=_e.s(_e.d,O,K),Y=_e.s(_e.o,O,K);if(!(vn.some(Ae=>Math.hypot(Ae[0]-O,Ae[1]-K)<2.2)||Math.hypot(O-48.6,K-77.7)<7)){if(V>6&&_e.s(_e.g,O,K)>.8&&E%3===0){let Ae=.22+qe(E,7)*.36;he[E%Z.length].push([O,K,Ae,qe(E,8)*6.283,0]),vn.push([O,K,Ae*1.1]),_e.blob(O,K,Ae*2.2,.4)}else if(V>-5&&V<1.2&&me.length<34){let Ae=.35+qe(E,7)*.75;me.push([O,K,Ae,qe(E,8)*6.283,0]),vn.push([O,K,Ae*1.55])}}}let Pe=E=>{let O=E.onBeforeCompile;E.onBeforeCompile=(V,Y)=>{O(V,Y),V.uniforms.tNo=wt.tNo,V.fragmentShader=V.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D tNo; float gWet;`).replace("#include <map_fragment>",`#include <map_fragment>
{ vec3 wq=cameraPosition-vViewPosition*mat3(viewMatrix); gWet=smoothstep(.36,.10,wq.y+(texture2D(tNo,wq.xz*.05+wq.y*.07).r-.5)*.22); diffuseColor.rgb*=mix(vec3(1.),vec3(.52,.53,.53),gWet); }`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor=mix(roughnessFactor,.50,gWet);`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
normal=normalize(mix(normal,nonPerturbedNormal,gWet*.45));`)};let K=E.customProgramCacheKey;return E.customProgramCacheKey=()=>K()+"W",E},j=P("rock_moss_set_01",{color:13617852}),ve=Pe(P("coast_rocks_05",{color:14209734}));Z.forEach((E,O)=>{he[O].length&&(v("r"+O,he[O],[[[E,j]]],120).ped=1)});let Te=v("costa",me,[[[x("coast_rocks_05"),ve]]],150);for(let E of Te.list)E.m.elements[13]-=.22*E.s;let Fe=[];for(let E=0;E<400&&Fe.length<14;E++){let O=qe(E,311)*240,K=qe(E,313)*150;_e.s(_e.g,O,K)<.95||vn.some(V=>Math.hypot(V[0]-O,V[1]-K)<3)||(Fe.push([O,K,.62+qe(E,3)*.3,qe(E,4)*6.283,0]),vn.push([O,K,.5]))}Te.ped=1;let Me=P("tree_stump_01");v("toco",Fe,[[[x("tree_stump_01"),Me]]],90);{let O=[[0,.37],[.1,.3],[.26,.262],[.47,.25]],K=[],V=[],Y=[],Ae=[],de=oe=>1+.1*Math.sin(oe*3+1)+.05*Math.sin(oe*7);O.forEach(([oe,ce],Q)=>{for(let ee=0;ee<=18;ee++){let ge=ee/18*6.2832,De=ce*(1+(de(ge)-1)*(1.6-oe*2));K.push(Math.cos(ge)*De,oe+(Q===3?Math.sin(ge*2+.5)*.035+Math.sin(ge*5)*.01:0),Math.sin(ge)*De),V.push(ee/18*3,oe*1.6),Y.push(.55+oe,0,0,1)}});for(let oe=0;oe<3;oe++)for(let ce=0;ce<18;ce++){let Q=oe*19+ce;Ae.push(Q,Q+18+1,Q+1,Q+1,Q+18+1,Q+18+2)}let ue=new rt;ue.setAttribute("position",new Xe(K,3)),ue.setAttribute("uv",new Xe(V,2)),ue.setAttribute("color",new Xe(Y,4)),ue.setIndex(Ae),ue.computeVertexNormals();let b=[],S=[],F=[],$=9;for(let oe=0;oe<=$;oe++)for(let ce=0;ce<=18;ce++){let Q=ce/18*6.2832,ee=oe/$,ge=.25*ee*(1+(de(Q)-1)*.66),De=(.8+.22*Math.sin(ee*34))*(ee>.93?.45:1);b.push(Math.cos(Q)*ge,.47+(Math.sin(Q*2+.5)*.035+Math.sin(Q*5)*.01)*ee+.006*Math.sin(ee*20+Q*3),Math.sin(Q)*ge),S.push(.62*De,.42*De,.22*De)}for(let oe=0;oe<$;oe++)for(let ce=0;ce<18;ce++){let Q=oe*19+ce;F.push(Q,Q+1,Q+18+1,Q+1,Q+18+2,Q+18+1)}let te=new rt;te.setAttribute("position",new Xe(b,3)),te.setAttribute("color",new Xe(S,3)),te.setIndex(F),te.computeVertexNormals(),td=v("toco2",Array.from({length:70},()=>[-9999,0,1,0,0]),[[[ue,p("oak",0,1)],[te,$n(new Wt({vertexColors:!0,roughness:.85}))]]],90)}wt.tS.value=_e.shadeTex();let Qe=$n(c0(wt,Qt));ud.push(zf(wt,Qt,!1),zf(wt,Qt,!0)),fi=ud[0];let ae=24,re=19,Ee=[];for(let E=0;E<re;E++)for(let O=0;O<ae;O++){let K=_e.m.x0+O*Qi,V=_e.m.z0+E*Qi,Y=99,Ae=-99;for(let de=0;de<=16;de++)for(let ue=0;ue<=16;ue++){let b=_e.y(K+ue,V+de);b<Y&&(Y=b),b>Ae&&(Ae=b)}Ee.push({x:K,z:V,lo:Y,hi:Ae,box:new Ln(new N(K,Y-.5,V),new N(K+Qi,Math.max(Ae,.6),V+Qi))})}let Ue=(E,O,K)=>{let V=new Un(E,O,Ee.length);return V.frustumCulled=!1,V.count=0,Object.assign(V,K),St.add(V),V},xe=Ue(ya(40),fi,{renderOrder:5}),ut=Ue(ya(16),fi,{renderOrder:5}),Ze=Ue(ya(2),fi,{renderOrder:5});ti={L:Ee,g:[32,16,8,4].map(E=>Ue(ya(E,1),Qe,{receiveShadow:!0,renderOrder:1})),w:[xe,ut,Ze]};{let E=_e.m.x0,O=_e.m.z0,K=E+ae*Qi,V=O+re*Qi,Y=2200,Ae=[],de=[],ue=(te,oe,ce,Q)=>{let ee=Ae.length/3;Ae.push(te,0,oe,ce,0,oe,te,0,Q,ce,0,Q),de.push(ee,ee+2,ee+1,ee+1,ee+2,ee+3)},b=[-Y,-500,E,K,760,Y],S=[-Y,-500,O,V,660,Y];for(let te=0;te<5;te++)for(let oe=0;oe<5;oe++)(oe!==2||te!==2)&&ue(b[oe],S[te],b[oe+1],S[te+1]);let F=new rt;F.setAttribute("position",new Xe(Ae,3)),F.setIndex(de);let $=new Un(F,fi,1);$.setMatrixAt(0,new ke),$.frustumCulled=!1,$.renderOrder=5,St.add($),ti.ring=$}z0();{let E=$n(Of(new Kn({vertexColors:!0,side:Tt}),wt,{bend:.055,sway:.05}),{v:1}),O={j0:[],j1:[],c0:[],c1:[],f0:[],f1:[],f2:[],sx:[],cc:[],fc:[],fd:[],gx:[]},K=(b,S)=>qe(b*7+S*131,S*977+b);for(let b=0;b<9e3;b++){let S=K(b,1)*240,F=K(b,2)*150,$=_e.y(S,F),te=_e.s(_e.rio,S,F),oe=_e.s(_e.g,S,F),ce=K(b,3)*6.283,Q=K(b,4),ee=qe(Math.floor(S/5),Math.floor(F/5)+400);if(te>.8&&$>-.32&&$<.26&&ee<.62&&O.j0.length+O.j1.length<420)O["j"+(b&1)].push([S,F,.72+Q*.5,ce,Q]);else if(te>.8&&$>-.55&&$<.5&&Q<.5&&O.gx.length<420)O.gx.push([S,F,.035+Q*Q*.5,ce,K(b,6)]);else if(oe>.8&&$>.5){let ge=qe(Math.floor(S/9)+90,Math.floor(F/9));ge<.3&&O.f0.length<260?O.f0.push([S,F,.85+Q*.6,ce,Q]):ge>.42&&ge<.6&&O.f1.length<240?O.f1.push([S,F,.8+Q*.6,ce,Q]):ge>.8&&O.f2.length<200?O.f2.push([S,F,.8+Q*.5,ce,Q]):O.c0.length+O.c1.length<760&&O["c"+(b&1)].push([S,F,.7+Q*.55,ce,Q])}}for(let b=0;b<6e3;b++){let S=K(b,11)*240,F=K(b,12)*150,$=_e.y(S,F),te=1-_e.s(_e.rio,S,F),oe=K(b,13)*6.283,ce=K(b,14);if(te>.8&&$>.12&&$<.95&&_e.s(_e.g,S,F)<.3&&(ce<.1&&O.cc.length<160?O.cc.push([S,F,.035+K(b,15)*.045,oe,ce*9]):$<.5&&O.sx.length<620&&O.sx.push([S,F,.018+ce*ce*.055,oe,K(b,16)])),_e.s(_e.shade,S,F)<185&&$>.4){let Q=K(b,17)<.6?"fc":"fd";O[Q].length<650&&O[Q].push([S,F,.14+ce*.16,oe,K(b,18)])}}let V={j0:jf(11),j1:jf(57),c0:$f(21),c1:$f(87),f0:mh(31,[.86,.84,.78],[.8,.5,.05]),f1:mh(45,[.36,.2,.62],[.72,.52,.1],9),f2:mh(63,[.88,.58,.07],[.4,.17,.03])};for(let b in V)O[b].length&&v(b,O[b],[[[V[b],E]]],b[0]==="j"?58:46,b[0]==="j");let Y=$n(new Wt({vertexColors:!0,roughness:.62,envMapIntensity:.6,color:6249042})),Ae=$n(new Wt({vertexColors:!0,roughness:.42,side:Tt,envMapIntensity:.8})),de=b=>$n(new Kn({map:Qt["folha_"+b],alphaTest:.4,side:Tt,vertexColors:!0,color:b==="oak"?16754778:15249504}),{v:1});v("sx",[...O.sx,...O.gx],[[[y0(5),Y]]],34,!1),v("cc",O.cc,[[[M0(),Ae]]],24,!1);let ue=_0();for(let[b,S]of[["fc","oak"],["fd","ash"]]){let F=v(b,O[b],[[[ue,de(S)]]],40,!1);for(let $ of F.list)$.m.elements[13]+=.075}for(let b of mr.slice(-4,-2))for(let S of b.list)S.m.elements[13]+=.055-S.s*.1}zn=new dh,As=new ph(_e),hd=w0(8,wt),_h=S0(wt,Qt.folha_ash,90),Ji=E0(wt,170),St.add(zn.m,As.m,hd.m,_h,Ji),Ut=new rh(wt,Ei,St,dn,ed,[900,1800,3e3][_n]);{let E=on.get("cl")||ys.get("ilha3d_cl","");Fs[E]&&(Ut.auto=!1,Ut.tipo=E,on.get("cl")&&(Ut.vel=60,Ut.mol=Fs[E].chu>0?1:0,Ut.acu=+(on.get("ac")??(E==="neve"?1:0))))}let Mt=(E,O)=>{let K=O&&{...qm[O],map:Qt["pel_"+O],nm:Qt["pel_"+O+"_n"],env:.62,rim:.28};return E.traverse(V=>{if(!V.isMesh)return;V.frustumCulled=!1,V.receiveShadow=!0,V.castShadow=!0,V.renderOrder=-3;let Y=V.name==="cabelo";if(V.geometry.attributes._fur)V.userData.base=V.geometry,V.userData.hair=Y,V.material=$n(Ym(Y?{freq:300,rough:.75,rim:.03,env:.22,thin:.72}:K)),Sh(V),V.onBeforeShadow=()=>{V.geometry.setDrawRange(0,V.geometry.userData.perLayer)},V.onBeforeRender=(Ae,de,ue)=>{ue===fn&&V.geometry.setDrawRange(0,V.geometry.userData.perLayer)},V.onAfterRender=()=>{V.geometry.setDrawRange(0,1/0)},V.onAfterShadow=()=>{V.geometry.setDrawRange(0,1/0)};else if(Y||V.name==="pele"){V.material=Y?v0():g0();let Ae=V.material.onBeforeCompile;V.material.onBeforeCompile=(de,ue)=>{Ae(de,ue),de.uniforms.uSunC=wt.uSunC,de.uniforms.uSunV=wt.uSunV},$n(V.material)}else{if(V.material=new Wt({vertexColors:!0,roughness:V.name==="olhos"?.1:V.name==="pele"?.58:.95,envMapIntensity:.6}),V.name==="camisa"||V.name==="calcao"){let Ae=V.material.userData.u={uSw:{value:new N},uFT:{value:0}},de=V.name==="camisa"?1.18:.82,ue=V.name==="camisa"?.9:.56,b=V.name==="camisa"?.029:.016;V.material.onBeforeCompile=S=>{Object.assign(S.uniforms,Ae),S.vertexShader=S.vertexShader.replace("#include <common>",`#include <common>
uniform vec3 uSw; uniform float uFT;`).replace("#include <begin_vertex>",`#include <begin_vertex>
{ float hm=smoothstep(${de.toFixed(3)},${ue.toFixed(3)},position.y); float an=atan(position.z,position.x); transformed+=normal*hm*${b.toFixed(3)}*(.55+.45*sin(an*3.+uFT*4.6-position.y*14.)+.35*sin(an*5.-uFT*6.3))*(.35+length(uSw)*1.2); transformed+=uSw*hm*hm*${(b*2.2).toFixed(3)}; }`)},V.material.customProgramCacheKey=()=>V.name}$n(V.material)}}),E};bi=Mt(e.humano.scene),St.add(bi);let ft=e.lobo,We=+(on.get("x")??48.6),at=+(on.get("z")??77.7);le={x:We,z:at,y:_e.y(We,at),a:Math.PI,v:0,run:!1,sw:0,an:new Yc(bi)},Rt=new ch({scene:St,me:bi,cam:st,ter:_e,U:wt,P:()=>le,arv:Ha,NIVEL:N0,pedras:()=>mr.filter(E=>E.ped),bichos:()=>[...qi.L,...Ri],reassa:()=>Kf(ht,St,Ms,ot.fs,G0),balancaArv:E=>{E.tb=.7,La.includes(E)||La.push(E)},tira:E=>{for(let O of mr){let K=O.list.indexOf(E);K>=0&&O.list.splice(K,1)}UM(E.x,E.z),di[0]=1e9},tiraArv:E=>{E.fora=!0,E.S.list.splice(E.S.list.indexOf(E),1);let O=vn.indexOf(E.so);O>=0&&vn.splice(O,1),di[0]=1e9,E.volta=75},toco:E=>{let O=td.list[NM++%td.list.length];O.x=E.x,O.z=E.z,O.s=E.s,O.m.compose(new N(E.x,_e.y(E.x,E.z)-.03,E.z),new lt().setFromAxisAngle(U0,E.a),new N(O.s,O.s*.9,O.s)),di[0]=1e9},fere:E=>{if(E.esp){let O=qi.fere(E);O&&Rt.ganha("carne",O)}else E.medoP=5,E.tv=7.6,E.act="pe",E.goal=null,E.ta=Math.atan2(E.x-le.x,E.z-le.z),E.t=5}}),Rt.troca(on.get("fer")||"mao");let et=E=>{let O=E.clone(!0),K={};O.traverse(Ae=>{Ae.isBone&&(K[Ae.name]=Ae)});let V=[];E.traverse(Ae=>{Ae.isSkinnedMesh&&V.push(Ae)});let Y=0;return O.traverse(Ae=>{if(Ae.isSkinnedMesh){let de=V[Y++];Ae.bind(new Ks(de.skeleton.bones.map(ue=>K[ue.name]),de.skeleton.boneInverses),de.bindMatrix)}}),O},Et=[[57,74],[60,77],[58.5,80.5],[120,60],[150,95]],Ot=Et.map((E,O)=>O?et(ft.scene):ft.scene);Ot.forEach(E=>Mt(E,"lobo")),Ri=[],Et.forEach(([E,O],K)=>{let V=Ot[K];St.add(V);let Y=.94+qe(K,77)*.12;V.scale.setScalar(Y),Ri.push({g:V,x:E,z:O,act:"pe",y:0,a:qe(K,5)*6.28,v:0,tv:0,ta:0,t:1+K,hx:E,hz:O,an:new qc(V),s:Y,id:K})}),qi=new jc({ter:_e,solids:vn,free:dd,scene:St,cam:st,HI:qe,P:()=>le,lobos:()=>Ri,bebidas:()=>po,seco:k0,peg:()=>As,resp:()=>zn,anel:go,balanco:pd,furSet:Sh,T0:()=>In,frus:(E,O,K,V)=>(Ti.center.set(E,O,K),Ti.radius=V,mo.intersectsSphere(Ti))});for(let[E,O]of[["cervo",[[70,66,1,1.02],[73,63,1,.9],[67,62,1,.86],[118,78,2,1],[122,74,2,.88],[160,60,3,.9],[163,64,3,.98]]],["coelho",[[58,84,11,1],[61,86,11,.9],[64,72,12,1.05],[88,58,13,.95],[104,92,14,1],[107,94,14,.88],[140,70,15,1],[82,96,16,.92]]],["urso",[[98,40,21,1],[150,92,22,1.08]]]]){let K=O.map((V,Y)=>Y?et(e[E].scene):e[E].scene);K.forEach(V=>Mt(V,E)),O.forEach(([V,Y,Ae,de],ue)=>{let b=K[ue];E==="cervo"&&ue%5&&ue!==3&&b.traverse(S=>{S.name==="chifre"&&(S.visible=!1,S.userData.femea=1)}),qi.cria(E,b,V,Y,E+Ae,de)})}}var FM=(i,e)=>{let t=qe(i+7,e+3),n=qe(e+1,i+9);return t<.13?.86+n*.14:t<.36?.22+n*.26:.52+n*.32},fd=i=>i<.2?.09+i*.8:i<.5?.25+(i-.2)*1.55:i<.85?.715+(i-.5)*1.25:1.15+(i-.85)*2.3,N0=i=>i<.2?"Muda":i<.5?"Jovem":i<.85?"Adulta":"Antiga",U0=new N(0,1,0),wh=i=>{let e=i.s=fd(i.id),t=e*Kt.lerp(.66,1,Kt.smoothstep(e,.1,.9))*(e>1.15?1.08:1);i.m.compose(new N(i.x,_e.y(i.x,i.z)-.06*Math.min(1,e*2),i.z),new lt().setFromAxisAngle(U0,i.a),new N(t,e*(.94+i.v*.14),t)),i.so&&(i.so[2]=.42*e)},td=null,NM=0,La=[],UM=(i,e)=>{let t=vn.findIndex(n=>Math.hypot(n[0]-i,n[1]-e)<.05);t>=0&&vn.splice(t,1)},RE=new lt,nd=new ke;function H0(i){for(let e=La.length-1;e>=0;e--){let t=La[e];if(t.tb-=i,wh(t),t.tb<=0||t.fora)La.splice(e,1);else{let n=Math.sin(t.tb*46)*.01*t.tb,s=_e.y(t.x,t.z);t.m.premultiply(nd.makeTranslation(-t.x,-s,-t.z)).premultiply(nd.makeRotationFromEuler(new ri(n*Math.cos(le.a),0,-n*Math.sin(le.a)))).premultiply(nd.makeTranslation(t.x,s,t.z))}di[0]=1e9}}var id=0;function HM(i){for(let e of Ha)e.fora&&(e.volta-=i)<0&&(e.fora=!1,e.id=0,e.vida=void 0,e.x+=.7,e.z+=.4,wh(e),e.S.list.push(e),vn.push(e.so=[e.x,e.z,.05]),di[0]=1e9);if(!((id+=i)<4)){for(let e of Ha)!e.fora&&e.id<1&&(e.id=Math.min(1,e.id+id/(e.id<.5?1500:5400)),wh(e));id=0}}function Sh(i,e=0){let t=i.userData.hair?Math.min(22,Math.max(14,ot.fur*1.5|0)):e<4.5?ot.fur:e<8?Math.min(10,ot.fur):e<14?6:e<24?3:2;i.userData.n!==t&&(i.userData.n=t,i.geometry=i.userData.base.userData["f"+t]||=Qm(i.userData.base,t))}function z0(){Ns&&(St.remove(Ns.m),Ns.fim()),Ns=new sh(wt,_e,Qt,ot,$n),St.add(Ns.m)}function O0(){let i=dn.shadow;i.mapSize.set(ot.sh,ot.sh),i.map&&(i.map.dispose(),i.map=null);let e=ot.shR;Object.assign(i.camera,{left:-e,right:e,top:e,bottom:-e,near:1,far:140}),i.camera.updateProjectionMatrix()}function yd(i){_n=i,ot=Na[i],ei=+ys.get("ilha3d_r"+i,1)||1,Mh=1,ys.set("ilha3d_q",i),O0(),z0();for(let e of[bi,...Ri.map(t=>t.g)])e.traverse(t=>{t.userData.base&&Sh(t)});Ua(),bh(0),zt("bq").textContent=["Leve","M\xE9dio","Alto"][i]}var mo=new Fi,Sa=new ke,Ti=new mn(new N,9),sd=new ke,R0=new Ne,di=[1e9,0,0,0],Ea=(i,e)=>{i.clearUpdateRanges(),i.addUpdateRange(0,e*i.itemSize),i.needsUpdate=!0},yh=new N(0,1,0).cross(Ms).normalize(),rd=Ms.clone().cross(yh).normalize(),zM=(i,e,t)=>{let n=dn.target.position,s=i-n.x,r=e+5-n.y,o=t-n.z,l=ot.shR+7;return Math.abs(s*yh.x+r*yh.y+o*yh.z)<l&&Math.abs(s*rd.x+r*rd.y+o*rd.z)<l},od=new ke,OM=(i,e)=>{od.copy(i),e=Math.max(.001,e);for(let t of[0,1,2,4,5,6,8,9,10])od.elements[t]*=e;return od},Eh={agua:!1,perto:!1};function bh(){wt.uLD.value.set(ot.l0*.45,ot.l0-1.8,ot.l0+(ot.l1-ot.l0)*.25,ot.l1-1.6),Sa.copy(st.projectionMatrix),Sa.elements[0]*=.86,Sa.elements[5]*=.8,Sa.multiply(st.matrixWorldInverse),mo.setFromProjectionMatrix(Sa);let i=st.position.x,e=st.position.z,t=ot.shR*1.3;for(let o of mr){let l=0,a=[],c=o.lod.map(()=>0),u=o.sh||!o.cast,h=o.V||=[];h.length=0;for(let f of o.list)(f.d=Math.hypot(f.x-i,f.z-e))<=o.far&&h.push(f);h.sort((f,p)=>f.d-p.d);for(let f of h){let p=f.d,v=p>o.far*.8?OM(f.m,(o.far-p)/(o.far*.2)):f.m,x=o.sh&&zM(f.x,f.m.elements[13],f.z);if(o.far>100||o.sh?(Ti.center.set(f.x,f.m.elements[13]+6,f.z),Ti.radius=9):(Ti.center.set(f.x,f.m.elements[13]+.6,f.z),Ti.radius=2),(u||p>(o.far>100?t:13))&&!mo.intersectsSphere(Ti)){x&&a.push(f);continue}let m=o.arv?p/Kt.clamp(f.s*(.94+f.v*.14),.3,1):p,g=o.lod.length>1&&m>ot.l0*(o.l0||1)?m>ot.l1*(o.l0||1)?2:1:0;if(o.sh)if(g===0){for(let y of o.sh)y.setMatrixAt(l,f.m);l++}else x&&a.push(f);for(let y of o.lod[g]){y.setMatrixAt(c[g],v);let R=.8+f.v*.36;R0.setRGB(R*(1+(f.v-.5)*.14),R,R*(1-(f.v-.5)*.16)),y.setColorAt(c[g],R0)}c[g]++}o.r0=l;for(let f of a){for(let p of o.sh)p.setMatrixAt(l,f.m);l++}if(o.lod.forEach((f,p)=>{for(let v of f)v.count=c[p],v.visible=c[p]>0,c[p]&&(Ea(v.instanceMatrix,c[p]),Ea(v.instanceColor,c[p]))}),o.sh)for(let f of o.sh)f.count=l,f.visible=l>0,l&&Ea(f.instanceMatrix,l)}let n=[0,0,0,0],s=[0,0,0];Eh.perto=!1;let r=[];for(let o of ti.L)mo.intersectsBox(o.box)&&(o.dd=Math.hypot(Math.max(o.x-i,0,i-o.x-Qi),Math.max(o.z-e,0,e-o.z-Qi)),r.push(o));r.sort((o,l)=>o.dd-l.dd);for(let o of r){let l=o.dd,a=l<18?0:l<48?1:l<100?2:3;if(sd.makeTranslation(o.x,0,o.z),o.hi>-9&&ti.g[a].setMatrixAt(n[a]++,sd),o.lo<.42){let c=l<26?0:l<95?1:2;ti.w[c].setMatrixAt(s[c]++,sd),l<55&&o.lo<.1&&(Eh.perto=!0)}}ti.g.forEach((o,l)=>{o.count=n[l],o.visible=n[l]>0,n[l]&&Ea(o.instanceMatrix,n[l])}),ti.w.forEach((o,l)=>{o.count=s[l],o.visible=s[l]>0,s[l]&&Ea(o.instanceMatrix,s[l])}),Ns.monta(mo,st,le.x-Math.sin($e.yaw)*ot.gR*.35,le.z-Math.cos($e.yaw)*ot.gR*.35)}var $e={yaw:+(on.get("yaw")??-.12),pit:+(on.get("pit")??.2),dist:4.6,top:!1,jx:0,jy:0,run:!1,key:{}};(()=>{let i=zt("joy"),e=zt("jk"),t=null,n=[0,0],s=new Map,r=0,o=u=>{let h=(u.clientX-n[0])/48,f=(u.clientY-n[1])/48,p=Math.hypot(h,f);p>1&&(h/=p,f/=p),$e.jx=h,$e.jy=f,e.style.transform=`translate(${h*40}px,${f*40}px)`};i.addEventListener("pointerdown",u=>{t=u.pointerId;try{i.setPointerCapture(t)}catch{}let h=i.getBoundingClientRect();n=[h.left+h.width/2,h.top+h.height/2],o(u),u.preventDefault()}),i.addEventListener("pointermove",u=>{u.pointerId===t&&o(u)});let l=u=>{u.pointerId===t&&(t=null,$e.jx=$e.jy=0,e.style.transform="")};i.addEventListener("pointerup",l),i.addEventListener("pointercancel",l);let a=zt("c");a.addEventListener("pointerdown",u=>{s.set(u.pointerId,[u.clientX,u.clientY]);try{a.setPointerCapture(u.pointerId)}catch{}r=0}),a.addEventListener("pointermove",u=>{let h=s.get(u.pointerId);if(!h)return;let f=u.clientX-h[0],p=u.clientY-h[1];if(h[0]=u.clientX,h[1]=u.clientY,s.size===1)$e.yaw-=f*.0062,$e.pit=Kt.clamp($e.pit+p*.0045,-.28,1.45);else{let v=[...s.values()],x=Math.hypot(v[0][0]-v[1][0],v[0][1]-v[1][1]);r&&($e.dist=Kt.clamp($e.dist*r/x,1.8,42)),r=x}});let c=u=>{s.delete(u.pointerId),r=0};a.addEventListener("pointerup",c),a.addEventListener("pointercancel",c),a.addEventListener("wheel",u=>{$e.dist=Kt.clamp($e.dist*(1+u.deltaY*.001),1.8,42),u.preventDefault()},{passive:!1}),addEventListener("keydown",u=>{$e.key[u.code]=1}),addEventListener("keyup",u=>{$e.key[u.code]=0}),addEventListener("contextmenu",u=>u.preventDefault()),zt("br").onclick=()=>{$e.run=!$e.run,zt("br").classList.toggle("on",$e.run)},zt("bc").onclick=()=>{$e.top=!$e.top,zt("bc").textContent=$e.top?"De cima":"De tr\xE1s",$e.top?($e.pit=1.02,$e.dist=17):($e.pit=.2,$e.dist=4.6)};{let u=["auto",...Object.keys(Fs)],h=()=>"Clima: "+(Ut&&!Ut.auto?Fs[Ut.tipo].nome:"Auto");zt("bk").onclick=()=>{if(!Ut)return;let f=Ut.auto?0:u.indexOf(Ut.tipo),p=u[(f+1)%u.length];Ut.auto=p==="auto",p!=="auto"&&Ut.muda(p,!0),ys.set("ilha3d_cl",p==="auto"?"":p),zt("bk").textContent=h()},setTimeout(function f(){if(!Ut)return setTimeout(f,500);zt("bk").textContent=h()},500)}zt("bf").onclick=()=>{if(!Rt)return;let u=hh[(hh.indexOf(Rt.sel)+1)%hh.length];Rt.troca(u),zt("bf").textContent=m0[u],zt("bu").style.display=u==="mao"?"none":""};{let u=zt("bu"),h=p=>{Rt&&(Rt.seg=!0,Rt.usa(),u.classList.add("on"),p.preventDefault())},f=()=>{Rt&&(Rt.seg=!1),u.classList.remove("on")};u.addEventListener("pointerdown",h);for(let p of["pointerup","pointercancel","pointerleave"])u.addEventListener(p,f);addEventListener("keydown",p=>{p.code==="KeyE"&&!p.repeat&&h(p),p.code==="KeyQ"&&!p.repeat&&zt("bf").click()}),addEventListener("keyup",p=>{p.code==="KeyE"&&f()})}zt("bq").textContent=["Leve","M\xE9dio","Alto"][_n],zt("bq").onclick=()=>yd((_n+1)%3)})();var dd=(i,e,t)=>{for(let n of vn){let s=i-n[0],r=e-n[1],o=Math.hypot(s,r),l=n[2]+t;o<l&&o>1e-4&&(i=n[0]+s/o*l,e=n[1]+r/o*l)}return[Kt.clamp(i,-55,295),Kt.clamp(e,-55,215)]},C0=(i,e,t)=>{let n=(e-i)%(2*Math.PI);return n>Math.PI&&(n-=2*Math.PI),n<-Math.PI&&(n+=2*Math.PI),i+n*t},P0=0,ad=0,go=(i,e,t)=>{wt.uRip.value[P0=(P0+1)%12].set(i,e,In,t),wt.uNR.value=12},I0=(i,e)=>-_e.y(i,e),dr=(i,e)=>Math.atan2(Math.sin(i-e),Math.cos(i-e)),po=null,k0=(i,e,t,n)=>{let s=Math.ceil(Math.hypot(t-i,n-e)/1.1);for(let r=1;r<s;r++)if(_e.y(i+(t-i)*r/s,e+(n-e)*r/s)<.03)return!1;return!0};function kM(i){if(i.userData.mats)return i.userData.mats;let e=[];return i.traverse(t=>{t.isMesh&&t.material.userData.u&&t.material.userData.u.uSw&&e.push(t.material.userData.u)}),i.userData.mats=e}function pd(i,e,t,n,s,r){let a=.35+.5*Math.sin(In*.7+i.x*.1)*Math.sin(In*.31),c=Math.sin(n),u=Math.cos(n),h=i.sw3||={x:0,z:0,vx:0,vz:0},f=(.86*u-.51*c)*a*.8+(i.tr||0)*-.1,p=(.86*c+.51*u)*a*.8-t*.22-(i.ac||0)*.05,v=Math.min(s,.033);h.vx+=((f-h.x)*60-h.vx*7)*v,h.vz+=((p-h.z)*60-h.vz*7)*v,h.x+=h.vx*v,h.z+=h.vz*v;let x=-Math.min(1.3,Math.abs(h.z))*.1+(t>.5?Math.sin(i.an.ph*4*Math.PI)*.1*Math.min(1.6,t*.4):0);for(let m of kM(e))m.uSw.value.set(Kt.clamp(h.x,-1.1,1.1)*r,x*r,Kt.clamp(h.z,-1.3,1.1)*r),m.uFT.value=In}function V0(i,e){Rt.antes(i);let t=$e.key,n=$e.jx+(t.KeyD||t.ArrowRight?1:0)-(t.KeyA||t.ArrowLeft?1:0),s=$e.jy+(t.KeyS||t.ArrowDown?1:0)-(t.KeyW||t.ArrowUp?1:0),r=Math.min(1,Math.hypot(n,s)),o=$e.run||t.ShiftLeft,l=o0(le.x,le.z,e,Kt.smoothstep(-_e.y(le.x,le.z),.25,3.2)*Kt.lerp(.06,1,_e.s(_e.o,le.x,le.z))*Kt.lerp(.45,1,Kt.smoothstep(-_e.s(_e.d,le.x,le.z),12,58))),a=_e.y(le.x,le.z),c=l-a;le.swim=c>1.25||le.swim&&c>1.1;let u=le.swim?1.5:(o?5.2:1.55)*(c>.25?Kt.clamp(1.15-c*.55,.4,1):1),h=r>.12?Math.abs(dr(le.a,Math.atan2(n,s)+$e.yaw)):0,f=r>.12?u*(o?Math.max(.75,r):r)*(o?1-.55*Kt.smoothstep(h,.5,2.2):1)*(Rt.uso&&Rt.uso.tipo!=="tocha"?0:1):0,p=le.v;le.v+=(f-le.v)*Math.min(1,i*(f>le.v?5:6.5));let v=le.a;if(r>.12&&!(Rt.uso&&Rt.uso.tipo!=="tocha")){let d=dr(le.a,Math.atan2(n,s)+$e.yaw),M=le.swim?2.4:14/Math.max(1.4,le.v);le.a-=Kt.clamp(d*(le.v>3?6:8.5),-M,M)*i}on.get("v")&&(le.v=+on.get("v"));let x=le.x,m=le.z;[le.x,le.z]=dd(le.x+Math.sin(le.a)*le.v*i,le.z+Math.cos(le.a)*le.v*i,.28);let g=Math.max(_e.y(le.x,le.z),le.swim?l+l0(_e,le.x,le.z,e)-.93:-99);le.y+=(g-le.y)*Math.min(1,i*14),i>0&&(le.tr=(le.tr||0)+(dr(le.a,v)/i-(le.tr||0))*Math.min(1,i*7),le.ac=(le.ac||0)+((le.v-p)/i-(le.ac||0))*Math.min(1,i*6)),bi.position.set(le.x,le.y,le.z),bi.rotation.order="YXZ",bi.rotation.y=le.a,bi.rotation.z=le.swim?0:Kt.clamp(-le.tr*le.v*.03,-.32,.32);let y=i>0?Math.min(le.v,Math.hypot(le.x-x,le.z-m)/i+.15):le.v,R=Math.sin(le.a),_=Math.cos(le.a),T=0,w=9;for(let d of[...Ri,...qi.L]){let M=Math.hypot(d.x-le.x,d.z-le.z);if(M<w){let I=dr(Math.atan2(d.x-le.x,d.z-le.z),le.a);Math.abs(I)<1.7&&(w=M,T=I)}}if(le.lk=(le.lk||0)+(T-(le.lk||0))*Math.min(1,i*3.5),le.an.update(i,y<.16?0:y,le.swim,{uso:Rt.uso,fer:Rt.sel,pos:le,turn:le.tr,acc:le.ac,look:le.lk,ground:(d,M)=>_e.y(le.x+d*_+M*R,le.z+M*_-d*R)-le.y,passo:(d,M,I)=>{let P=le.x+M.x*_+(M.z+.06)*R,L=le.z+(M.z+.06)*_-M.x*R;I0(P,L)>.02?(go(P,L,Math.min(1,.35+I*.13)),zn.solta(P,.02,L,Math.min(26,5+I*5|0),.55+I*.28,R*I*.3,_*I*.3)):As.poe(P,L,le.a+(d==="L"?.12:-.12),In,0,.27)}}),ad-=i,c>.28&&y>.25&&ad<0&&(ad=le.swim?.34:.42,go(le.x+R*.25,le.z+_*.25,le.swim?.75:.5),le.swim&&zn.solta(le.x+R*.75,le.y+.9,le.z+_*.75,7,.75,R*.5,_*.5)),pd(le,bi,y,le.a,i,1),Rt.mao(i,e),H0(i),!po){po=[];for(let d=0;d<6e4&&po.length<160;d++){let M=qe(d,611)*240,I=qe(d,613)*150,P=_e.y(M,I);if(P>-.02&&P<.03&&_e.s(_e.rio,M,I)>.8){let H=_e.y(M-.6,I)-_e.y(M+.6,I),D=_e.y(M,I-.6)-_e.y(M,I+.6),U=Math.hypot(H,D)||1,k=M-H/U*.66,W=I-D/U*.66;vn.some(G=>Math.hypot(G[0]-k,G[1]-W)<G[2]+1)||po.push([k,W,Math.atan2(H,D)])}}}for(let d of Ri){let M=le.x-d.x,I=le.z-d.z,P=Math.hypot(M,I),L=d.a,H=d.v;if(d.t-=i,P<3.4&&d.tv<5)d.medoP=1.8,d.tv=7.4,d.act="pe",d.goal=null,d.ta=Math.atan2(-M,-I)+(qe(e*9,d.id)-.5)*.9,d.t=2.2+qe(e,d.id)*1.5;else if(d.medoP>0)d.medoP-=i;else if(!qi.lobo(d,i,e)){if(d.goal){let ie=d.goal[0]-d.x,X=d.goal[1]-d.z,Z=Math.hypot(ie,X);Z<.18||d.t<-40?(d.tv=0,d.ta=d.goal[2],d.a=C0(d.a,d.ta,Math.min(1,i*2.4)),(Math.abs(dr(d.ta,d.a))<.2||d.t<-40)&&(d.act="bebe",d.t=7+qe(e,d.id)*4,d.goal=null)):(d.ta=Math.atan2(ie,X),d.tv=Z>7?3.1:Math.min(1.15,.3+Z*.6))}else if(d.t<=0){let ie=qe(e*97,d.id*7),X=qe(e*53,d.id*3+1),Z=Math.hypot(d.hx-d.x,d.hz-d.z);if(d.act==="uiva")d.act="senta",d.t=4+ie*4;else if(ie<.44){if(d.tv=0,d.act=X<.28?"pe":X<.5?"senta":X<.72?"fareja":X<.84?"uiva":"deita",d.t={pe:4,senta:9,fareja:5,uiva:6,deita:16}[d.act]*(.7+ie),d.act==="uiva")for(let he of Ri)he!==d&&!he.goal&&he.tv<3.5&&Math.hypot(he.x-d.x,he.z-d.z)<45&&(he.tv=0,he.act="senta",he.t=1+qe(he.id,e*11)*2,he.eco=1)}else if(ie<.58){let he=null,me=70;for(let Pe of po){if(!k0(d.x,d.z,Pe[0],Pe[1]))continue;let j=Math.hypot(Pe[0]-d.x,Pe[1]-d.z)+qe(Pe[0]*9,e*7)*14;j<me&&!Ri.some(ve=>ve!==d&&Math.hypot(ve.x-Pe[0],ve.z-Pe[1])<2.4)&&(me=j,he=Pe)}d.act="pe",d.goal=he,d.t=he?0:1}else d.act="pe",d.tv=ie>.95?7:ie>.76?3.1:1.15,d.t=3+X*6,d.ta=Z>16?Math.atan2(d.hx-d.x,d.hz-d.z):d.a+(X-.5)*3;d.eco&&d.act!=="uiva"&&(d.eco=0,d.tv=0,d.goal=null,d.act="uiva",d.t=5)}}if(on.get("wv")&&(d.tv=+on.get("wv")),on.get("wa")&&(d.tv=0,d.goal=null,d.act=on.get("wa")),d.an.act=d.act||"pe",d.an.baixo=d.caca&&d.baixo,d.tv>0&&!d.goal){let ie=0;for(let X of[0,.45,-.45,.9,-.9,1.5,-1.5,2.2,-2.2,3]){let Z=d.ta+X,he=d.v>3?1.7:1,me=Math.sin(Z),Pe=Math.cos(Z);if(_e.y(d.x+me*1.2,d.z+Pe*1.2)>.05&&_e.y(d.x+me*2.7*he,d.z+Pe*2.7*he)>.05){X&&(d.ta=Z,d.t=Math.max(d.t,.8)),ie=1;break}}ie||(d.ta=d.a+2,_e.y(d.x,d.z)<.05&&(d.ta=Math.atan2(_e.y(d.x+1.5,d.z)-_e.y(d.x-1.5,d.z),_e.y(d.x,d.z+1.5)-_e.y(d.x,d.z-1.5)),d.tv=Math.max(d.tv,1.15)))}let D=Math.abs(d.an.P.dy)>.1&&d.v<.5,U=D?0:d.tv;d.v+=(U-d.v)*Math.min(1,i*(U>d.v?2.4:3.6)),U>.1&&(d.a=C0(d.a,d.ta,Math.min(1,i*(d.v>3.5?3:2)))),[d.x,d.z]=dd(d.x+Math.sin(d.a)*d.v*i,d.z+Math.cos(d.a)*d.v*i,.4),d.y=Math.max(_e.y(d.x,d.z),-.46),d.g.position.set(d.x,d.y,d.z),d.g.rotation.order="YXZ",d.g.rotation.y=d.a,i>0&&(d.tr=(d.tr||0)+(dr(d.a,L)/i-(d.tr||0))*Math.min(1,i*6),d.ac=(d.ac||0)+((d.v-H)/i-(d.ac||0))*Math.min(1,i*5)),d.g.rotation.z=Kt.clamp(-d.tr*d.v*.02,-.22,.22);let k=Math.sin(d.a),W=Math.cos(d.a),G=Math.hypot(d.x-st.position.x,d.z-st.position.z);if(d.g.visible=G<110&&(G<12||(Ti.center.set(d.x,d.y+.5,d.z),Ti.radius=2,mo.intersectsSphere(Ti))),d.g.visible){let ie=0;P<12&&(ie=Kt.clamp(dr(Math.atan2(M,I),d.a),-1,1)),d.lk=(d.lk||0)+(ie-(d.lk||0))*Math.min(1,i*3),d.an.update(i,d.v<.12?0:d.v/d.s,(X,Z)=>(_e.y(d.x+(X*W+Z*k)*d.s,d.z+(Z*W-X*k)*d.s)-d.y)/d.s,d.lk,d.tr,G<26?(X,Z,he)=>{let me=d.x+X*W+Z*k,Pe=d.z+Z*W-X*k;I0(me,Pe)>.02?(go(me,Pe,.4),zn.solta(me,.02,Pe,4+he|0,.5+he*.15)):As.poe(me,Pe,d.a,In,1,.105)}:null),d.act==="bebe"&&G<30&&(d.rb=(d.rb||0)-i,d.rb<0&&d.an.P.nk>1&&(d.rb=.75,go(d.x+k*.8,d.z+W*.8,.22))),G<40&&pd(d,d.g,d.v,d.a,i,.55),d.g.traverse(X=>{X.userData.base&&Sh(X,G)})}}qi.fc=xd,qi.passo(i,e),zn.up(i),hd.up(e),As.u.uT.value=In}var ba=new N,md=new N,gd=!0;function VM(i){let e=le.swim?1.25:1.42;ba.lerp(md.set(le.x,le.y+e,le.z),gd?1:Math.min(1,i*12));let t=Math.sin($e.pit),n=Math.cos($e.pit),s=$e.dist,r=st.position;for(let f=0;f<6&&(r.set(ba.x-0+Math.sin($e.yaw)*n*s,ba.y+t*s,ba.z+Math.cos($e.yaw)*n*s),!(r.y>Math.max(_e.y(r.x,r.z),0)+.28));f++)s*=.82;if(r.y=Math.max(r.y,Math.max(_e.y(r.x,r.z),0)+.28),gd=!1,st.lookAt(ba),window.__d.camSet){let f=window.__d.camSet;st.position.set(f[0],f[1],f[2]),st.lookAt(f[3],f[4],f[5])}st.updateMatrixWorld(),wt.uSunV.value.copy(Ms).transformDirection(st.matrixWorldInverse),_h.userData.u.uC.value.set(le.x,0,le.z),Ji.material.uniforms.uC.value.copy(st.position).addScaledVector(md.set(-Math.sin($e.yaw),0,-Math.cos($e.yaw)),5);let o=ot.shR*2/ot.sh,l=new N(le.x,le.y,le.z).addScaledVector(new N(-Math.sin($e.yaw),0,-Math.cos($e.yaw)),ot.shR*.45),a=dn.shadow.camera;dn.target.position.copy(l),dn.position.copy(l).addScaledVector(Ms,70);let c=new ke().lookAt(dn.position,dn.target.position,a.up),u=c.clone().invert(),h=l.clone().applyMatrix4(u);h.x=Math.round(h.x/o)*o,h.y=Math.round(h.y/o)*o,h.applyMatrix4(c),dn.position.add(h.clone().sub(l)),dn.target.position.copy(h),dn.target.updateMatrixWorld(),Ei.uShC.value.set(l.x,l.z,ot.shR,0),Ei.uLT.value=In,wt.uCamD.value=$e.dist>9?0:s,wt.uPl.value.set(le.x,$e.dist>9?0:1,le.z)}var fn=new tn,xs=new nt,Ta=new Qn,D0=new nt;function GM(){let i=fi.uniforms;fn.copy(st,!1),fn.position.set(st.position.x,-st.position.y,st.position.z);let e=new N;st.getWorldDirection(e),e.y*=-1,fn.up.set(0,-1,0).applyQuaternion(st.quaternion);let t=new N(0,1,0).applyQuaternion(st.quaternion);fn.up.set(t.x,-t.y,t.z).multiplyScalar(1),fn.lookAt(e.add(fn.position)),fn.updateMatrixWorld(),fn.projectionMatrix.copy(st.projectionMatrix),i.uPV.value.multiplyMatrices(fn.projectionMatrix,fn.matrixWorldInverse),Ta.setFromNormalAndCoplanarPoint(new N(0,1,0),new N(0,.02,0)).applyMatrix4(fn.matrixWorldInverse),xs.set(Ta.normal.x,Ta.normal.y,Ta.normal.z,Ta.constant);let n=fn.projectionMatrix.elements;D0.set((Math.sign(xs.x)+n[8])/n[0],(Math.sign(xs.y)+n[9])/n[5],-1,(1+n[10])/n[14]),xs.multiplyScalar(2/xs.dot(D0)),n[2]=xs.x,n[6]=xs.y,n[10]=xs.z+1-.002,n[14]=xs.w,fn.projectionMatrixInverse.copy(fn.projectionMatrix).invert();let s=[fo,Ns.m,...ti.w,ti.ring,zn.m,Ji,_h,As.m,...Ut.objs,Ut.raio,Rt.fogo,Rt.las.m],r=s.map(u=>u.visible);s.forEach(u=>{u.visible=!1});let o=St.background,l=ht.shadowMap.autoUpdate;St.background=null,ht.shadowMap.autoUpdate=!1;let a=new Ne;ht.getClearColor(a);let c=ht.getClearAlpha();ht.setClearColor(0,0),ht.setRenderTarget(pr),ht.clear(),ht.render(St,fn),ht.setRenderTarget(null),ht.setClearColor(a,c),St.background=o,ht.shadowMap.autoUpdate=l,s.forEach((u,h)=>{u.visible=r[h]}),i.tR.value=pr.texture}var In=on.get("t")?+on.get("t"):0,ld=0,Ra=0,vd=0,Ca=0,cd=0,xd=0;function Md(i){let e=Math.min(.05,Math.max(.001,ld?(i-ld)/1e3:.016));ld=i,In+=e,wt.uT.value=In,V0(e,In),VM(e),Rt.treme>.01&&(st.position.x+=Math.sin(In*71)*.02*Rt.treme,st.position.y+=Math.sin(In*83)*.026*Rt.treme,st.updateMatrixWorld()),Ut.passo(e,st),As.neve=Ut.acu,Ji.visible=Ut.v.luz>.4,HM(e);let t=st.position;Math.abs(t.x-di[0])+Math.abs(t.z-di[1])+Math.abs($e.yaw-di[2])*8+Math.abs($e.pit-di[3])*6>.5&&(bh(),di=[t.x,t.z,$e.yaw,$e.pit]),ht.info.reset(),ht.shadowMap.autoUpdate=!1;let s=xd++%2===0,r=fi.uniforms,o=pr&&Eh.perto;if(ht.shadowMap.needsUpdate=!1,o&&(!s||r.uRefl.value<=0)&&GM(),r.uRefl.value=o?Math.min(1,r.uRefl.value+(xd<4?1:.05)):0,ht.shadowMap.needsUpdate=s,!ot.pos){st.layers.set(0),ht.render(St,st);return}st.layers.set(0),ht.setRenderTarget(ui.A),ht.autoClear=!0,ht.render(St,st),ui.copy();let l=St.background,a=fi.uniforms;a.tC.value=ui.A.texture,a.tD.value=ui.A.depthTexture,a.uNF.value.set(st.near,st.far),zn.u.tD.value=Ji.material.uniforms.tD.value=Ut.u.tD.value=Rt.fogo.userData.u.tD.value=ui.A.depthTexture,St.background=null,St.matrixWorldAutoUpdate=!1,ht.shadowMap.needsUpdate=!1,ht.autoClear=!1,st.layers.set(2),ht.setRenderTarget(ui.B),ht.render(St,st),st.layers.set(0),St.background=l,St.matrixWorldAutoUpdate=!0,ht.autoClear=!0,Pa.copy(Ms).multiplyScalar(900).add(st.position).project(st);let c=st.getWorldDirection(md).dot(Ms),u=ot.ray&&c>.1&&Ut.v.luz>.35?Kt.smoothstep(1.9-Math.max(Math.abs(Pa.x),Math.abs(Pa.y)),0,1.1)*1.15:0;B0.set(Pa.x*.5+.5,Pa.y*.5+.5),ui.finish(B0,u,ht.toneMappingExposure),ht.setRenderTarget(null)}var Pa=new N,B0=new Le;function G0(){let i=[bi,...Ri.map(t=>t.g),...qi.L.map(t=>t.g)];i.forEach(t=>{t.visible=!1});let e=[];for(let t of mr){let n=t.sh||t.lod[0].filter(s=>s.castShadow);for(let s of n)e.push([s,s.count,s.visible]),t.list.forEach((r,o)=>s.setMatrixAt(o,r.m)),s.count=t.list.length,s.visible=!0,s.instanceMatrix.needsUpdate=!0}return()=>{i.forEach(t=>{t.visible=!0}),di[0]=1e9}}var Mh=1,vh=0,xh=0,Ah=0,W0=0;function Fa(i){W0||requestAnimationFrame(Fa);let e=i-(Fa.p??i-16);if(e<10)return;Fa.p=i;let t=performance.now();if(Md(i),Ah+=performance.now()-t,e>400||document.hidden){Ra=Ca=Ah=0;return}if(Ra+=e,Ca++,Ra<700)return;let n=Ra/Ca,s=Ah/Ca;if(vd=Math.round(1e3/n),Ra=Ca=Ah=0,zt("fps").textContent=vd+" qps"+(ei<.99?" \xB7 "+Math.round(ei*100)+"%":""),!on.get("fix"))if(n>20.5){if(xh=0,++cd<2)return;cd=0,vh&&i-vh<9e3&&(Mh=Math.max(.5,ei-.05)),vh=0,ei>(_n?.56:.71)&&s<n*.75?(ei=Math.max(_n?.55:.7,ei*Kt.clamp(Math.sqrt(17.5/n),.8,.94)),ys.set("ilha3d_r"+_n,ei.toFixed(2)),Ua()):_n>0&&n>31&&yd(_n-1)}else cd=0,n<17.6&&ei<Mh-.01?++xh>9&&(xh=0,ei=Math.min(Mh,ei+.06),vh=i,ys.set("ilha3d_r"+_n,ei.toFixed(2)),Ua()):xh=0}window.__d={U:wt,LU:Ei,get resp(){return zn},get peg(){return As},anel:go,solids:vn,sim:(i,e=.04)=>{for(let t=0;t<i;t++)In+=e,V0(e,In);gd=!0,di[0]=1e9},sets:mr,get chunks(){return ti},C:$e,get P(){return le},get W(){return Ri},get F(){return qi},get K(){return Ut},get E(){return Rt},abala:H0,arv:Ha,NIVEL:N0,R:ht,ter:_e,frame:Md,scene:St,cam:st,setQ:yd,place:bh,loop:i=>{W0=1,Fa(i)},get fps(){return vd},get gr(){return Ns},get pos(){return ui},vis:Eh};})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
