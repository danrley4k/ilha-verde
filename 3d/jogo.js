(()=>{var yp=0,pu=1,Mp=2;var ir=1,_p=2,qr=3,Ui=0,An=1,Dt=2,sr=0,Jr=1,fs=2,mu=3,Zo=4,Xl=5;var rr=100,wp=101,Sp=102,Ep=103,bp=104,Tp=200,jo=201,Rp=202,Cp=203,gu=204,Kr=205,Pp=206,Ip=207,Dp=208,Bp=209,Lp=210,Np=211,Fp=212,Up=213,Hp=214,yl=0,Ml=1,_l=2,Ir=3,wl=4,Sl=5,El=6,bl=7,Ql=0,Op=1,zp=2,Hi=0,vu=1,xu=2,Au=3,$o=4,yu=5,Mu=6,_u=7,nu="attached",kp="detached",wu=300,ds=301,Cs=302,Ps=303,ea=304,qn=1e3,On=1001,Dr=1002,Bt=1003,Zr=1004;var ta=1005;var Rt=1006,Yl=1007;var Zn=1008;var Tn=1009,Su=1010,Eu=1011,jr=1012,ql=1013,jn=1014,mn=1015,Kt=1016,Jl=1017,Kl=1018,or=1020,bu=35902,na=35899,Tu=1021,ia=1022,kn=1023,Di=1026,Oi=1027,ar=1028,Zl=1029,Is=1030,jl=1031;var $l=1033,sa=33776,ra=33777,oa=33778,aa=33779,ec=35840,tc=35841,nc=35842,ic=35843,sc=36196,rc=37492,oc=37496,ac=37488,lc=37489,la=37490,cc=37491,hc=37808,uc=37809,fc=37810,dc=37811,pc=37812,mc=37813,gc=37814,vc=37815,xc=37816,Ac=37817,yc=37818,Mc=37819,_c=37820,wc=37821,Sc=36492,Ec=36494,bc=36495,Tc=36283,Rc=36284,ca=36285,Cc=36286;var Xs=2300,Qs=2301,xl=2302,iu=2303,su=2400,ru=2401,ou=2402,Vp=2500;var Ru=0,ha=1,$r=2,Gp=3200;var ua=0,Wp=1,ps="",Jt="srgb",vn="srgb-linear",Co="linear",Ct="srgb";var Al=7680;var Xp=519,Qp=512,Yp=513,qp=514,Cu=515,Jp=516,Kp=517,Pu=518,Iu=519,Du=35044,eo=35048;var Bu="300 es",ni=2e3,Br=2001;function X0(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}var Q0={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Q0.Float16Array=Float16Array);function Y0(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Lr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Zp(){let s=Lr("canvas");return s.style.display="block",s}var Id={},Nr=null;function Po(...s){let e="THREE."+s.shift();Nr?Nr("log",e,...s):console.log(e,...s)}function jp(s){let e=s[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=s[1];t&&t.isStackTrace?s[0]+=" "+t.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Ge(...s){s=jp(s);let e="THREE."+s.shift();if(Nr)Nr("warn",e,...s);else{let t=s[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...s)}}function Je(...s){s=jp(s);let e="THREE."+s.shift();if(Nr)Nr("error",e,...s);else{let t=s[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...s)}}function ii(...s){let e=s.join(" ");e in Id||(Id[e]=!0,Ge(...s))}function $p(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var em={[yl]:yl,[_l]:El,[wl]:wl,[Ir]:Sl,[Ml]:Ml,[El]:_l,[bl]:bl,[Sl]:Ir},Bi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,e);e.target=null}}},En=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Dd=1234567,To=Math.PI/180,Ys=180/Math.PI;function zi(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(En[s&255]+En[s>>8&255]+En[s>>16&255]+En[s>>24&255]+"-"+En[e&255]+En[e>>8&255]+"-"+En[e>>16&15|64]+En[e>>24&255]+"-"+En[t&63|128]+En[t>>8&255]+"-"+En[t>>16&255]+En[t>>24&255]+En[n&255]+En[n>>8&255]+En[n>>16&255]+En[n>>24&255]).toLowerCase()}function gt(s,e,t){return Math.max(e,Math.min(t,s))}function Lu(s,e){return(s%e+e)%e}function q0(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function J0(s,e,t){return s!==e?(t-s)/(e-s):0}function Ro(s,e,t){return(1-t)*s+t*e}function K0(s,e,t,n){return Ro(s,e,1-Math.exp(-t*n))}function Z0(s,e=1){return e-Math.abs(Lu(s,e*2)-e)}function j0(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function $0(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function eg(s,e){return s+Math.floor(Math.random()*(e-s+1))}function tg(s,e){return s+Math.random()*(e-s)}function ng(s){return s*(.5-Math.random())}function ig(s){s!==void 0&&(Dd=s);let e=Dd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function sg(s){return s*To}function rg(s){return s*Ys}function og(s){return s>0&&Number.isInteger(s)&&2**Math.round(Math.log2(s))===s}function ag(s){return Math.pow(2,Math.ceil(Math.log2(s)))}function fa(s){return Math.pow(2,Math.floor(Math.log2(s)))}function lg(s,e,t,n,i){let r=Math.cos,o=Math.sin,l=r(t/2),a=o(t/2),c=r((e+n)/2),u=o((e+n)/2),h=r((e-n)/2),f=o((e-n)/2),p=r((n-e)/2),v=o((n-e)/2);switch(i){case"XYX":s.set(l*u,a*h,a*f,l*c);break;case"YZY":s.set(a*f,l*u,a*h,l*c);break;case"ZXZ":s.set(a*h,a*f,l*u,l*c);break;case"XZX":s.set(l*u,a*v,a*p,l*c);break;case"YXY":s.set(a*p,l*u,a*v,l*c);break;case"ZYZ":s.set(a*v,a*p,l*u,l*c);break;default:Ge("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Pc(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Nu(s,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return s;let t=Pc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/t,-1)}function Fu(s,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return s;let t=Pc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*t)}var Wt={DEG2RAD:To,RAD2DEG:Ys,generateUUID:zi,clamp:gt,euclideanModulo:Lu,mapLinear:q0,inverseLerp:J0,lerp:Ro,damp:K0,pingpong:Z0,smoothstep:j0,smootherstep:$0,randInt:eg,randFloat:tg,randFloatSpread:ng,seededRandom:ig,degToRad:sg,radToDeg:rg,isPowerOfTwo:og,ceilPowerOfTwo:ag,floorPowerOfTwo:fa,setQuaternionFromProperEuler:lg,normalize:Fu,denormalize:Nu},Ne=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=gt(this.x,e.x,t.x),this.y=gt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=gt(this.x,e,t),this.y=gt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(gt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(gt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*i+e.x,this.y=r*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},lt=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,o,l){let a=n[i+0],c=n[i+1],u=n[i+2],h=n[i+3],f=r[o+0],p=r[o+1],v=r[o+2],x=r[o+3];if(h!==x||a!==f||c!==p||u!==v){let g=a*f+c*p+u*v+h*x;g<0&&(f=-f,p=-p,v=-v,x=-x,g=-g);let m=1-l;if(g<.9995){let M=Math.acos(g),R=Math.sin(M);m=Math.sin(m*M)/R,l=Math.sin(l*M)/R,a=a*m+f*l,c=c*m+p*l,u=u*m+v*l,h=h*m+x*l}else{a=a*m+f*l,c=c*m+p*l,u=u*m+v*l,h=h*m+x*l;let M=1/Math.sqrt(a*a+c*c+u*u+h*h);a*=M,c*=M,u*=M,h*=M}}e[t]=a,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,i,r,o){let l=n[i],a=n[i+1],c=n[i+2],u=n[i+3],h=r[o],f=r[o+1],p=r[o+2],v=r[o+3];return e[t]=l*v+u*h+a*p-c*f,e[t+1]=a*v+u*f+c*h-l*p,e[t+2]=c*v+u*p+l*f-a*h,e[t+3]=u*v-l*h-a*f-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,o=e._order,l=Math.cos,a=Math.sin,c=l(n/2),u=l(i/2),h=l(r/2),f=a(n/2),p=a(i/2),v=a(r/2);switch(o){case"XYZ":this._x=f*u*h+c*p*v,this._y=c*p*h-f*u*v,this._z=c*u*v+f*p*h,this._w=c*u*h-f*p*v;break;case"YXZ":this._x=f*u*h+c*p*v,this._y=c*p*h-f*u*v,this._z=c*u*v-f*p*h,this._w=c*u*h+f*p*v;break;case"ZXY":this._x=f*u*h-c*p*v,this._y=c*p*h+f*u*v,this._z=c*u*v+f*p*h,this._w=c*u*h-f*p*v;break;case"ZYX":this._x=f*u*h-c*p*v,this._y=c*p*h+f*u*v,this._z=c*u*v-f*p*h,this._w=c*u*h+f*p*v;break;case"YZX":this._x=f*u*h+c*p*v,this._y=c*p*h+f*u*v,this._z=c*u*v-f*p*h,this._w=c*u*h-f*p*v;break;case"XZY":this._x=f*u*h-c*p*v,this._y=c*p*h-f*u*v,this._z=c*u*v+f*p*h,this._w=c*u*h+f*p*v;break;default:Ge("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],o=t[1],l=t[5],a=t[9],c=t[2],u=t[6],h=t[10],f=n+l+h;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(u-a)*p,this._y=(r-c)*p,this._z=(o-i)*p}else if(n>l&&n>h){let p=2*Math.sqrt(1+n-l-h);this._w=(u-a)/p,this._x=.25*p,this._y=(i+o)/p,this._z=(r+c)/p}else if(l>h){let p=2*Math.sqrt(1+l-n-h);this._w=(r-c)/p,this._x=(i+o)/p,this._y=.25*p,this._z=(a+u)/p}else{let p=2*Math.sqrt(1+h-n-l);this._w=(o-i)/p,this._x=(r+c)/p,this._y=(a+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(gt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,o=e._w,l=t._x,a=t._y,c=t._z,u=t._w;return this._x=n*u+o*l+i*c-r*a,this._y=i*u+o*a+r*l-n*c,this._z=r*u+o*c+n*a-i*l,this._w=o*u-n*l-i*a-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,i=e._y,r=e._z,o=e._w,l=this.dot(e);l<0&&(n=-n,i=-i,r=-r,o=-o,l=-l);let a=1-t;if(l<.9995){let c=Math.acos(l),u=Math.sin(c);a=Math.sin(a*c)/u,t=Math.sin(t*c)/u,this._x=this._x*a+n*t,this._y=this._y*a+i*t,this._z=this._z*a+r*t,this._w=this._w*a+o*t,this._onChangeCallback()}else this._x=this._x*a+n*t,this._y=this._y*a+i*t,this._z=this._z*a+r*t,this._w=this._w*a+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Bd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Bd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,o=e.y,l=e.z,a=e.w,c=2*(o*i-l*n),u=2*(l*t-r*i),h=2*(r*n-o*t);return this.x=t+a*c+o*h-l*u,this.y=n+a*u+l*c-r*h,this.z=i+a*h+r*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=gt(this.x,e.x,t.x),this.y=gt(this.y,e.y,t.y),this.z=gt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=gt(this.x,e,t),this.y=gt(this.y,e,t),this.z=gt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(gt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,o=t.x,l=t.y,a=t.z;return this.x=i*a-r*l,this.y=r*o-n*a,this.z=n*l-i*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ph.copy(this).projectOnVector(e),this.sub(Ph)}reflect(e){return this.sub(Ph.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(gt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ph=new F,Bd=new lt,tt=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,i,r,o,l,a,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,l,a,c)}set(e,t,n,i,r,o,l,a,c){let u=this.elements;return u[0]=e,u[1]=i,u[2]=l,u[3]=t,u[4]=r,u[5]=a,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],l=n[3],a=n[6],c=n[1],u=n[4],h=n[7],f=n[2],p=n[5],v=n[8],x=i[0],g=i[3],m=i[6],M=i[1],R=i[4],_=i[7],T=i[2],w=i[5],d=i[8];return r[0]=o*x+l*M+a*T,r[3]=o*g+l*R+a*w,r[6]=o*m+l*_+a*d,r[1]=c*x+u*M+h*T,r[4]=c*g+u*R+h*w,r[7]=c*m+u*_+h*d,r[2]=f*x+p*M+v*T,r[5]=f*g+p*R+v*w,r[8]=f*m+p*_+v*d,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],l=e[5],a=e[6],c=e[7],u=e[8];return t*o*u-t*l*c-n*r*u+n*l*a+i*r*c-i*o*a}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],l=e[5],a=e[6],c=e[7],u=e[8],h=u*o-l*c,f=l*a-u*r,p=c*r-o*a,v=t*h+n*f+i*p;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/v;return e[0]=h*x,e[1]=(i*c-u*n)*x,e[2]=(l*n-i*o)*x,e[3]=f*x,e[4]=(u*t-i*a)*x,e[5]=(i*r-l*t)*x,e[6]=p*x,e[7]=(n*a-c*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,o,l){let a=Math.cos(r),c=Math.sin(r);return this.set(n*a,n*c,-n*(a*o+c*l)+o+e,-i*c,i*a,-i*(-c*o+a*l)+l+t,0,0,1),this}scale(e,t){return ii("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ih.makeScale(e,t)),this}rotate(e){return ii("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ih.makeRotation(-e)),this}translate(e,t){return ii("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ih.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Ih=new tt,Ld=new tt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Nd=new tt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function cg(){let s={enabled:!0,workingColorSpace:vn,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Ct&&(i.r=ns(i.r),i.g=ns(i.g),i.b=ns(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ct&&(i.r=Pr(i.r),i.g=Pr(i.g),i.b=Pr(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===ps?Co:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[vn]:{primaries:e,whitePoint:n,transfer:Co,toXYZ:Ld,fromXYZ:Nd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Jt},outputColorSpaceConfig:{drawingBufferColorSpace:Jt}},[Jt]:{primaries:e,whitePoint:n,transfer:Ct,toXYZ:Ld,fromXYZ:Nd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Jt}}}),s}var mt=cg();function ns(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Pr(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var gr,Tl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{gr===void 0&&(gr=Lr("canvas")),gr.width=e.width,gr.height=e.height;let i=gr.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=gr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Lr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=ns(r[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ns(t[n]/255)*255):t[n]=ns(t[n]);return{data:t,width:e.width,height:e.height}}else return Ge("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},hg=0,Fr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:hg++}),this.uuid=zi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,l=i.length;o<l;o++)i[o].isDataTexture?r.push(Dh(i[o].image)):r.push(Dh(i[o]))}else r=Dh(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function Dh(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Tl.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Ge("Texture: Unable to serialize Texture."),{})}var ug=0,Bh=new F,dn=class s extends Bi{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=On,i=On,r=Rt,o=Zn,l=kn,a=Tn,c=s.DEFAULT_ANISOTROPY,u=ps){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ug++}),this.uuid=zi(),this.name="",this.source=new Fr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=l,this.internalFormat=null,this.type=a,this.offset=new Ne(0,0),this.repeat=new Ne(1,1),this.center=new Ne(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new tt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Bh).x}get height(){return this.source.getSize(Bh).y}get depth(){return this.source.getSize(Bh).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ge(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){Ge(`Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==wu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case qn:e.x=e.x-Math.floor(e.x);break;case On:e.x=e.x<0?0:1;break;case Dr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case qn:e.y=e.y-Math.floor(e.y);break;case On:e.y=e.y<0?0:1;break;case Dr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};dn.DEFAULT_IMAGE=null;dn.DEFAULT_MAPPING=wu;dn.DEFAULT_ANISOTROPY=1;var nt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=gt(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,a=e.elements,c=a[0],u=a[4],h=a[8],f=a[1],p=a[5],v=a[9],x=a[2],g=a[6],m=a[10];if(Math.abs(u-f)<.01&&Math.abs(h-x)<.01&&Math.abs(v-g)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+x)<.1&&Math.abs(v+g)<.1&&Math.abs(c+p+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let R=(c+1)/2,_=(p+1)/2,T=(m+1)/2,w=(u+f)/4,d=(h+x)/4,y=(v+g)/4;return R>_&&R>T?R<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(R),i=w/n,r=d/n):_>T?_<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(_),n=w/i,r=y/i):T<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(T),n=d/r,i=y/r),this.set(n,i,r,t),this}let M=Math.sqrt((g-v)*(g-v)+(h-x)*(h-x)+(f-u)*(f-u));return Math.abs(M)<.001&&(M=1),this.x=(g-v)/M,this.y=(h-x)/M,this.z=(f-u)/M,this.w=Math.acos((c+p+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=gt(this.x,e.x,t.x),this.y=gt(this.y,e.y,t.y),this.z=gt(this.z,e.z,t.z),this.w=gt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=gt(this.x,e,t),this.y=gt(this.y,e,t),this.z=gt(this.z,e,t),this.w=gt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(gt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Rl=class extends Bi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Rt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new nt(0,0,e,t),this.scissorTest=!1,this.viewport=new nt(0,0,e,t),this.textures=[];let i=n.count;for(let r=0;r<i;r++)this.textures[r]=new dn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Rt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let l=this.textures[r],a=l.images?l.images[0]:l.image;a.width=e,a.height=t,a.depth=n,l.isData3DTexture!==!0&&(l.isArrayTexture=a.depth>1)}let i=this._depthTexture;this.textures.length===0&&i!==null&&i.renderTarget===this&&(i.image.width=e,i.image.height=t,i.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new Fr(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},en=class extends Rl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Io=class extends dn{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Bt,this.minFilter=Bt,this.wrapR=On,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Cl=class extends dn{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Bt,this.minFilter=Bt,this.wrapR=On,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var ke=class s{static{this.prototype.isMatrix4=!0}constructor(e,t,n,i,r,o,l,a,c,u,h,f,p,v,x,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,l,a,c,u,h,f,p,v,x,g)}set(e,t,n,i,r,o,l,a,c,u,h,f,p,v,x,g){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=i,m[1]=r,m[5]=o,m[9]=l,m[13]=a,m[2]=c,m[6]=u,m[10]=h,m[14]=f,m[3]=p,m[7]=v,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,i=1/vr.setFromMatrixColumn(e,0).length(),r=1/vr.setFromMatrixColumn(e,1).length(),o=1/vr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,o=Math.cos(n),l=Math.sin(n),a=Math.cos(i),c=Math.sin(i),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let f=o*u,p=o*h,v=l*u,x=l*h;t[0]=a*u,t[4]=-a*h,t[8]=c,t[1]=p+v*c,t[5]=f-x*c,t[9]=-l*a,t[2]=x-f*c,t[6]=v+p*c,t[10]=o*a}else if(e.order==="YXZ"){let f=a*u,p=a*h,v=c*u,x=c*h;t[0]=f+x*l,t[4]=v*l-p,t[8]=o*c,t[1]=o*h,t[5]=o*u,t[9]=-l,t[2]=p*l-v,t[6]=x+f*l,t[10]=o*a}else if(e.order==="ZXY"){let f=a*u,p=a*h,v=c*u,x=c*h;t[0]=f-x*l,t[4]=-o*h,t[8]=v+p*l,t[1]=p+v*l,t[5]=o*u,t[9]=x-f*l,t[2]=-o*c,t[6]=l,t[10]=o*a}else if(e.order==="ZYX"){let f=o*u,p=o*h,v=l*u,x=l*h;t[0]=a*u,t[4]=v*c-p,t[8]=f*c+x,t[1]=a*h,t[5]=x*c+f,t[9]=p*c-v,t[2]=-c,t[6]=l*a,t[10]=o*a}else if(e.order==="YZX"){let f=o*a,p=o*c,v=l*a,x=l*c;t[0]=a*u,t[4]=x-f*h,t[8]=v*h+p,t[1]=h,t[5]=o*u,t[9]=-l*u,t[2]=-c*u,t[6]=p*h+v,t[10]=f-x*h}else if(e.order==="XZY"){let f=o*a,p=o*c,v=l*a,x=l*c;t[0]=a*u,t[4]=-h,t[8]=c*u,t[1]=f*h+x,t[5]=o*u,t[9]=p*h-v,t[2]=v*h-p,t[6]=l*u,t[10]=x*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(fg,e,dg)}lookAt(e,t,n){let i=this.elements;return Wn.subVectors(e,t),Wn.lengthSq()===0&&(Wn.z=1),Wn.normalize(),ws.crossVectors(n,Wn),ws.lengthSq()===0&&(Math.abs(n.z)===1?Wn.x+=1e-4:Wn.z+=1e-4,Wn.normalize(),ws.crossVectors(n,Wn)),ws.normalize(),Va.crossVectors(Wn,ws),i[0]=ws.x,i[4]=Va.x,i[8]=Wn.x,i[1]=ws.y,i[5]=Va.y,i[9]=Wn.y,i[2]=ws.z,i[6]=Va.z,i[10]=Wn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],l=n[4],a=n[8],c=n[12],u=n[1],h=n[5],f=n[9],p=n[13],v=n[2],x=n[6],g=n[10],m=n[14],M=n[3],R=n[7],_=n[11],T=n[15],w=i[0],d=i[4],y=i[8],I=i[12],P=i[1],L=i[5],H=i[9],D=i[13],U=i[2],z=i[6],W=i[10],G=i[14],ie=i[3],X=i[7],K=i[11],ce=i[15];return r[0]=o*w+l*P+a*U+c*ie,r[4]=o*d+l*L+a*z+c*X,r[8]=o*y+l*H+a*W+c*K,r[12]=o*I+l*D+a*G+c*ce,r[1]=u*w+h*P+f*U+p*ie,r[5]=u*d+h*L+f*z+p*X,r[9]=u*y+h*H+f*W+p*K,r[13]=u*I+h*D+f*G+p*ce,r[2]=v*w+x*P+g*U+m*ie,r[6]=v*d+x*L+g*z+m*X,r[10]=v*y+x*H+g*W+m*K,r[14]=v*I+x*D+g*G+m*ce,r[3]=M*w+R*P+_*U+T*ie,r[7]=M*d+R*L+_*z+T*X,r[11]=M*y+R*H+_*W+T*K,r[15]=M*I+R*D+_*G+T*ce,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],o=e[1],l=e[5],a=e[9],c=e[13],u=e[2],h=e[6],f=e[10],p=e[14],v=e[3],x=e[7],g=e[11],m=e[15],M=a*p-c*f,R=l*p-c*h,_=l*f-a*h,T=o*p-c*u,w=o*f-a*u,d=o*h-l*u;return t*(x*M-g*R+m*_)-n*(v*M-g*T+m*w)+i*(v*R-x*T+m*d)-r*(v*_-x*w+g*d)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[1],o=e[5],l=e[9],a=e[2],c=e[6],u=e[10];return t*(o*u-l*c)-n*(r*u-l*a)+i*(r*c-o*a)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],l=e[5],a=e[6],c=e[7],u=e[8],h=e[9],f=e[10],p=e[11],v=e[12],x=e[13],g=e[14],m=e[15],M=t*l-n*o,R=t*a-i*o,_=t*c-r*o,T=n*a-i*l,w=n*c-r*l,d=i*c-r*a,y=u*x-h*v,I=u*g-f*v,P=u*m-p*v,L=h*g-f*x,H=h*m-p*x,D=f*m-p*g,U=M*D-R*H+_*L+T*P-w*I+d*y;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let z=1/U;return e[0]=(l*D-a*H+c*L)*z,e[1]=(i*H-n*D-r*L)*z,e[2]=(x*d-g*w+m*T)*z,e[3]=(f*w-h*d-p*T)*z,e[4]=(a*P-o*D-c*I)*z,e[5]=(t*D-i*P+r*I)*z,e[6]=(g*_-v*d-m*R)*z,e[7]=(u*d-f*_+p*R)*z,e[8]=(o*H-l*P+c*y)*z,e[9]=(n*P-t*H-r*y)*z,e[10]=(v*w-x*_+m*M)*z,e[11]=(h*_-u*w-p*M)*z,e[12]=(l*I-o*L-a*y)*z,e[13]=(t*L-n*I+i*y)*z,e[14]=(x*R-v*T-g*M)*z,e[15]=(u*T-h*R+f*M)*z,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,o=e.x,l=e.y,a=e.z,c=r*o,u=r*l;return this.set(c*o+n,c*l-i*a,c*a+i*l,0,c*l+i*a,u*l+n,u*a-i*o,0,c*a-i*l,u*a+i*o,r*a*a+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,o){return this.set(1,n,r,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,o=t._y,l=t._z,a=t._w,c=r+r,u=o+o,h=l+l,f=r*c,p=r*u,v=r*h,x=o*u,g=o*h,m=l*h,M=a*c,R=a*u,_=a*h,T=n.x,w=n.y,d=n.z;return i[0]=(1-(x+m))*T,i[1]=(p+_)*T,i[2]=(v-R)*T,i[3]=0,i[4]=(p-_)*w,i[5]=(1-(f+m))*w,i[6]=(g+M)*w,i[7]=0,i[8]=(v+R)*d,i[9]=(g-M)*d,i[10]=(1-(f+x))*d,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=vr.set(i[0],i[1],i[2]).length(),l=vr.set(i[4],i[5],i[6]).length(),a=vr.set(i[8],i[9],i[10]).length();r<0&&(o=-o),mi.copy(this);let c=1/o,u=1/l,h=1/a;return mi.elements[0]*=c,mi.elements[1]*=c,mi.elements[2]*=c,mi.elements[4]*=u,mi.elements[5]*=u,mi.elements[6]*=u,mi.elements[8]*=h,mi.elements[9]*=h,mi.elements[10]*=h,t.setFromRotationMatrix(mi),n.x=o,n.y=l,n.z=a,this}makePerspective(e,t,n,i,r,o,l=ni,a=!1){let c=this.elements,u=2*r/(t-e),h=2*r/(n-i),f=(t+e)/(t-e),p=(n+i)/(n-i),v,x;if(a)v=r/(o-r),x=o*r/(o-r);else if(l===ni)v=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(l===Br)v=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=v,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,r,o,l=ni,a=!1){let c=this.elements,u=2/(t-e),h=2/(n-i),f=-(t+e)/(t-e),p=-(n+i)/(n-i),v,x;if(a)v=1/(o-r),x=o/(o-r);else if(l===ni)v=-2/(o-r),x=-(o+r)/(o-r);else if(l===Br)v=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=h,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=v,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},vr=new F,mi=new ke,fg=new F(0,0,0),dg=new F(1,1,1),ws=new F,Va=new F,Wn=new F,Fd=new ke,Ud=new lt,si=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],o=i[4],l=i[8],a=i[1],c=i[5],u=i[9],h=i[2],f=i[6],p=i[10];switch(t){case"XYZ":this._y=Math.asin(gt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-gt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(l,p),this._z=Math.atan2(a,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(gt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(a,r));break;case"ZYX":this._y=Math.asin(-gt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(a,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(gt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(l,p));break;case"XZY":this._z=Math.asin(-gt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:Ge("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Fd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Fd,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ud.setFromEuler(this),this.setFromQuaternion(Ud,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};si.DEFAULT_ORDER="XYZ";var Do=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},pg=0,Hd=new F,xr=new lt,Ji=new ke,Ga=new F,vo=new F,mg=new F,gg=new lt,Od=new F(1,0,0),zd=new F(0,1,0),kd=new F(0,0,1),Vd={type:"added"},vg={type:"removed"},Ar={type:"childadded",child:null},Lh={type:"childremoved",child:null},Nh=!0,Fh=!0,Vt=class s extends Bi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:pg++}),this.uuid=zi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new F,t=new si,n=new lt,i=new F(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ke},normalMatrix:{value:new tt}}),this.matrix=new ke,this.matrixWorld=new ke,this.matrixAutoUpdate=Nh,this.matrixWorldAutoUpdate=Fh,this.matrixWorldNeedsUpdate=!1,this.layers=new Do,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return xr.setFromAxisAngle(e,t),this.quaternion.multiply(xr),this}rotateOnWorldAxis(e,t){return xr.setFromAxisAngle(e,t),this.quaternion.premultiply(xr),this}rotateX(e){return this.rotateOnAxis(Od,e)}rotateY(e){return this.rotateOnAxis(zd,e)}rotateZ(e){return this.rotateOnAxis(kd,e)}translateOnAxis(e,t){return Hd.copy(e).applyQuaternion(this.quaternion),this.position.add(Hd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Od,e)}translateY(e){return this.translateOnAxis(zd,e)}translateZ(e){return this.translateOnAxis(kd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ji.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ga.copy(e):Ga.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),vo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ji.lookAt(vo,Ga,this.up):Ji.lookAt(Ga,vo,this.up),this.quaternion.setFromRotationMatrix(Ji),i&&(Ji.extractRotation(i.matrixWorld),xr.setFromRotationMatrix(Ji),this.quaternion.premultiply(xr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Je("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Vd),Ar.child=e,this.dispatchEvent(Ar),Ar.child=null):Je("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(vg),Lh.child=e,this.dispatchEvent(Lh),Lh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ji.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ji.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ji),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Vd),Ar.child=e,this.dispatchEvent(Ar),Ar.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vo,e,mg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vo,gg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,i=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*i,r[13]+=n-r[1]*t-r[5]*n-r[9]*i,r[14]+=i-r[2]*t-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,l=r.length;o<l;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(i.count=this.count),this.isInstancedMesh&&(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(i.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(l=>({...l})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(l,a){return l[a.uuid]===void 0&&(l[a.uuid]=a.toJSON(e)),a.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let a=l.shapes;if(Array.isArray(a))for(let c=0,u=a.length;c<u;c++){let h=a[c];r(e.shapes,h)}else r(e.shapes,a)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let a=0,c=this.material.length;a<c;a++)l.push(r(e.materials,this.material[a]));i.material=l}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let l=0;l<this.children.length;l++)i.children.push(this.children[l].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let l=0;l<this.animations.length;l++){let a=this.animations[l];i.animations.push(r(e.animations,a))}}if(t){let l=o(e.geometries),a=o(e.materials),c=o(e.textures),u=o(e.images),h=o(e.shapes),f=o(e.skeletons),p=o(e.animations),v=o(e.nodes);l.length>0&&(n.geometries=l),a.length>0&&(n.materials=a),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),v.length>0&&(n.nodes=v)}return n.object=i,n;function o(l){let a=[];for(let c in l){let u=l[c];delete u.metadata,a.push(u)}return a}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ii('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Nh}static set DEFAULT_MATRIX_AUTO_UPDATE(e){ii('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Nh=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ii('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Fh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){ii('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Fh=e}};Vt.DEFAULT_UP=new F(0,1,0);var Yn=class extends Vt{constructor(){super(),this.isGroup=!0,this.type="Group"}},xg={type:"move"},Ur=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Yn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Yn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Yn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,o=null,l=this._targetRay,a=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let x of e.hand.values()){let g=t.getJointPose(x,n),m=this._getHandJoint(c,x);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),p=.02,v=.005;c.inputState.pinching&&f>p+v?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=p-v&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else a!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,a.eventsEnabled&&a.dispatchEvent({type:"gripUpdated",data:e,target:this})));l!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(l.matrix.fromArray(i.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,i.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(i.linearVelocity)):l.hasLinearVelocity=!1,i.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(i.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(xg)))}return l!==null&&(l.visible=i!==null),a!==null&&(a.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Yn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},tm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},gi={h:0,s:0,l:0},zs={h:0,s:0,l:0};function Uh(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var Fe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Jt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,mt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=mt.workingColorSpace){return this.r=e,this.g=t,this.b=n,mt.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=mt.workingColorSpace){if(e=Lu(e,1),t=gt(t,0,1),n=gt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Uh(o,r,e+1/3),this.g=Uh(o,r,e),this.b=Uh(o,r,e-1/3)}return mt.colorSpaceToWorking(this,i),this}setStyle(e,t=Jt){function n(r){r!==void 0&&parseFloat(r)<1&&Ge("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=i[1],l=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ge("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);Ge("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Jt){let n=tm[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ge("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ns(e.r),this.g=ns(e.g),this.b=ns(e.b),this}copyLinearToSRGB(e){return this.r=Pr(e.r),this.g=Pr(e.g),this.b=Pr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Jt){return mt.workingToColorSpace(bn.copy(this),e),Math.round(gt(bn.r*255,0,255))*65536+Math.round(gt(bn.g*255,0,255))*256+Math.round(gt(bn.b*255,0,255))}getHexString(e=Jt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=mt.workingColorSpace){mt.workingToColorSpace(bn.copy(this),t);let n=bn.r,i=bn.g,r=bn.b,o=Math.max(n,i,r),l=Math.min(n,i,r),a,c,u=(l+o)/2;if(l===o)a=0,c=0;else{let h=o-l;switch(c=u<=.5?h/(o+l):h/(2-o-l),o){case n:a=(i-r)/h+(i<r?6:0);break;case i:a=(r-n)/h+2;break;case r:a=(n-i)/h+4;break}a/=6}return e.h=a,e.s=c,e.l=u,e}getRGB(e,t=mt.workingColorSpace){return mt.workingToColorSpace(bn.copy(this),t),e.r=bn.r,e.g=bn.g,e.b=bn.b,e}getStyle(e=Jt){mt.workingToColorSpace(bn.copy(this),e);let t=bn.r,n=bn.g,i=bn.b;return e!==Jt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(gi),this.setHSL(gi.h+e,gi.s+t,gi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(gi),e.getHSL(zs),gi.s===0&&(gi.h=zs.h),zs.s===0&&(zs.h=gi.h);let n=Ro(gi.h,zs.h,t),i=Ro(gi.s,zs.s,t),r=Ro(gi.l,zs.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},bn=new Fe;Fe.NAMES=tm;var Bo=class s{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Fe(e),this.density=t}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var qs=class extends Vt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new si,this.environmentIntensity=1,this.environmentRotation=new si,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},vi=new F,Ki=new F,Hh=new F,Zi=new F,yr=new F,Mr=new F,Gd=new F,Oh=new F,zh=new F,kh=new F,Vh=new nt,Gh=new nt,Wh=new nt,Lo=class s{constructor(e=new F,t=new F,n=new F){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),vi.subVectors(e,t),i.cross(vi);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){vi.subVectors(i,t),Ki.subVectors(n,t),Hh.subVectors(e,t);let o=vi.dot(vi),l=vi.dot(Ki),a=vi.dot(Hh),c=Ki.dot(Ki),u=Ki.dot(Hh),h=o*c-l*l;if(h===0)return r.set(0,0,0),null;let f=1/h,p=(c*a-l*u)*f,v=(o*u-l*a)*f;return r.set(1-p-v,v,p)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Zi)===null?!1:Zi.x>=0&&Zi.y>=0&&Zi.x+Zi.y<=1}static getInterpolation(e,t,n,i,r,o,l,a){return this.getBarycoord(e,t,n,i,Zi)===null?(a.x=0,a.y=0,"z"in a&&(a.z=0),"w"in a&&(a.w=0),null):(a.setScalar(0),a.addScaledVector(r,Zi.x),a.addScaledVector(o,Zi.y),a.addScaledVector(l,Zi.z),a)}static getInterpolatedAttribute(e,t,n,i,r,o){return Vh.setScalar(0),Gh.setScalar(0),Wh.setScalar(0),Vh.fromBufferAttribute(e,t),Gh.fromBufferAttribute(e,n),Wh.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(Vh,r.x),o.addScaledVector(Gh,r.y),o.addScaledVector(Wh,r.z),o}static isFrontFacing(e,t,n,i){return vi.subVectors(n,t),Ki.subVectors(e,t),vi.cross(Ki).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return vi.subVectors(this.c,this.b),Ki.subVectors(this.a,this.b),vi.cross(Ki).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,o,l;yr.subVectors(i,n),Mr.subVectors(r,n),Oh.subVectors(e,n);let a=yr.dot(Oh),c=Mr.dot(Oh);if(a<=0&&c<=0)return t.copy(n);zh.subVectors(e,i);let u=yr.dot(zh),h=Mr.dot(zh);if(u>=0&&h<=u)return t.copy(i);let f=a*h-u*c;if(f<=0&&a>=0&&u<=0&&a-u>0)return o=a/(a-u),t.copy(n).addScaledVector(yr,o);kh.subVectors(e,r);let p=yr.dot(kh),v=Mr.dot(kh);if(v>=0&&p<=v)return t.copy(r);let x=p*c-a*v;if(x<=0&&c>=0&&v<=0)return l=c/(c-v),t.copy(n).addScaledVector(Mr,l);let g=u*v-p*h;if(g<=0&&h-u>=0&&p-v>=0)return Gd.subVectors(r,i),l=(h-u)/(h-u+(p-v)),t.copy(i).addScaledVector(Gd,l);let m=1/(g+x+f);return o=x*m,l=f*m,t.copy(n).addScaledVector(yr,o).addScaledVector(Mr,l)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Bn=class{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(xi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(xi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=xi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,l=r.count;o<l;o++)e.isMesh===!0?e.getVertexPosition(o,xi):xi.fromBufferAttribute(r,o),xi.applyMatrix4(e.matrixWorld),this.expandByPoint(xi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Wa.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Wa.copy(n.boundingBox)),Wa.applyMatrix4(e.matrixWorld),this.union(Wa)}let i=e.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,xi),xi.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(xo),Xa.subVectors(this.max,xo),_r.subVectors(e.a,xo),wr.subVectors(e.b,xo),Sr.subVectors(e.c,xo),!Xh(Ag,_r,wr,Sr,Xa)))return!1;Ss.subVectors(wr,_r),Es.subVectors(Sr,wr),ks.subVectors(_r,Sr);let t=[0,-Ss.z,Ss.y,0,-Es.z,Es.y,0,-ks.z,ks.y,Ss.z,0,-Ss.x,Es.z,0,-Es.x,ks.z,0,-ks.x,-Ss.y,Ss.x,0,-Es.y,Es.x,0,-ks.y,ks.x,0];return Xh(t,_r,wr,Sr,Xa)?(Qa.crossVectors(Ss,Es),t=[Qa.x,Qa.y,Qa.z],Xh(t,_r,wr,Sr,Xa)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,xi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(xi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ji[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ji[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ji[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ji[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ji[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ji[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ji[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ji[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ji),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ji=[new F,new F,new F,new F,new F,new F,new F,new F],xi=new F,Wa=new Bn,_r=new F,wr=new F,Sr=new F,Ss=new F,Es=new F,ks=new F,xo=new F,Xa=new F,Qa=new F,Vs=new F,Ag=[1,0,0,0,1,0,0,0,1];function Xh(s,e,t,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){Vs.fromArray(s,r);let l=i.x*Math.abs(Vs.x)+i.y*Math.abs(Vs.y)+i.z*Math.abs(Vs.z),a=e.dot(Vs),c=t.dot(Vs),u=n.dot(Vs);if(Math.max(-Math.max(a,c,u),Math.min(a,c,u))>l)return!1}return!0}var jt=new F,Ya=new Ne,yg=0,At=class extends Bi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:yg++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Du,this.updateRanges=[],this.gpuType=mn,this.version=0,this._normalizationScale=e!==void 0?Pc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ya.fromBufferAttribute(this,t),Ya.applyMatrix3(e),this.setXY(t,Ya.x,Ya.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)jt.fromBufferAttribute(this,t),jt.applyMatrix3(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)jt.fromBufferAttribute(this,t),jt.applyMatrix4(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)jt.fromBufferAttribute(this,t),jt.applyNormalMatrix(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)jt.fromBufferAttribute(this,t),jt.transformDirection(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Nu(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Fu(e,this.array)}};var Hr=class extends At{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Or=class extends At{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Xe=class extends At{constructor(e,t,n){super(new Float32Array(e),t,n)}},Mg=new Bn,Ao=new F,Qh=new F,pn=class{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Mg.setFromPoints(e).getCenter(n);let i=0;for(let r=0,o=e.length;r<o;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ao.subVectors(e,this.center);let t=Ao.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Ao,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Qh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ao.copy(e.center).add(Qh)),this.expandByPoint(Ao.copy(e.center).sub(Qh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},_g=0,ti=new ke,Yh=new Vt,Er=new F,Xn=new Bn,yo=new Bn,Ci=new F,qa=new F,Ja=new F,rt=class s extends Bi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:_g++}),this.uuid=zi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(X0(e)?Or:Hr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new tt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ti.makeRotationFromQuaternion(e),this.applyMatrix4(ti),this}rotateX(e){return ti.makeRotationX(e),this.applyMatrix4(ti),this}rotateY(e){return ti.makeRotationY(e),this.applyMatrix4(ti),this}rotateZ(e){return ti.makeRotationZ(e),this.applyMatrix4(ti),this}translate(e,t,n){return ti.makeTranslation(e,t,n),this.applyMatrix4(ti),this}scale(e,t,n){return ti.makeScale(e,t,n),this.applyMatrix4(ti),this}lookAt(e){return Yh.lookAt(e),Yh.updateMatrix(),this.applyMatrix4(Yh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Er).negate(),this.translate(Er.x,Er.y,Er.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Xe(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&Ge("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Bn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Je("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];Xn.setFromBufferAttribute(r),this.morphTargetsRelative?(qa.addVectors(this.boundingBox.min,Xn.min),Ja.addVectors(this.boundingBox.max,Xn.max),this.boundingBox.expandByPoint(qa),this.boundingBox.expandByPoint(Ja)):(this.boundingBox.expandByPoint(Xn.min),this.boundingBox.expandByPoint(Xn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Je('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new pn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Je("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(e){let n=this.boundingSphere.center;if(Xn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let l=t[r];yo.setFromBufferAttribute(l),this.morphTargetsRelative?(qa.addVectors(Xn.min,yo.min),Ja.addVectors(Xn.max,yo.max),Xn.expandByPoint(qa),Xn.expandByPoint(Ja)):(Xn.expandByPoint(yo.min),Xn.expandByPoint(yo.max))}Xn.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)Ci.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(Ci));if(t)for(let r=0,o=t.length;r<o;r++){let l=t[r],a=this.morphTargetsRelative;for(let c=0,u=l.count;c<u;c++)Ci.fromBufferAttribute(l,c),a&&(Er.fromBufferAttribute(e,c),Ci.add(Er)),i=Math.max(i,n.distanceToSquared(Ci))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&Je('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Je("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new At(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let l=[],a=[],c=new Uint8Array(n.count);for(let I=0;I<n.count;I++)l[I]=new F,a[I]=new F;let u=new F,h=new F,f=new F,p=new Ne,v=new Ne,x=new Ne,g=new F,m=new F;function M(I,P,L){c[I]=c[P]=c[L]=1,u.fromBufferAttribute(n,I),h.fromBufferAttribute(n,P),f.fromBufferAttribute(n,L),p.fromBufferAttribute(r,I),v.fromBufferAttribute(r,P),x.fromBufferAttribute(r,L),h.sub(u),f.sub(u),v.sub(p),x.sub(p);let H=1/(v.x*x.y-x.x*v.y);isFinite(H)&&(g.copy(h).multiplyScalar(x.y).addScaledVector(f,-v.y).multiplyScalar(H),m.copy(f).multiplyScalar(v.x).addScaledVector(h,-x.x).multiplyScalar(H),l[I].add(g),l[P].add(g),l[L].add(g),a[I].add(m),a[P].add(m),a[L].add(m))}let R=this.groups;R.length===0&&(R=[{start:0,count:e.count}]);for(let I=0,P=R.length;I<P;++I){let L=R[I],H=L.start,D=L.count;for(let U=H,z=Math.min(e.count,H+D);U<z;U+=3)M(e.getX(U+0),e.getX(U+1),e.getX(U+2))}let _=new F,T=new F,w=new F,d=new F;function y(I){w.fromBufferAttribute(i,I),d.copy(w);let P=l[I];_.copy(P),_.sub(w.multiplyScalar(w.dot(P))).normalize(),_.lengthSq()===0&&(Math.abs(d.x)<.9?_.set(1,0,0):_.set(0,1,0),_.crossVectors(d,_).normalize()),T.crossVectors(d,P);let H=T.dot(a[I])<0?-1:1;o.setXYZW(I,_.x,_.y,_.z,H)}for(let I=0,P=n.count;I<P;++I)c[I]&&y(I);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new At(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);let i=new F,r=new F,o=new F,l=new F,a=new F,c=new F,u=new F,h=new F;if(e)for(let f=0,p=e.count;f<p;f+=3){let v=e.getX(f+0),x=e.getX(f+1),g=e.getX(f+2);i.fromBufferAttribute(t,v),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,g),u.subVectors(o,r),h.subVectors(i,r),u.cross(h),l.fromBufferAttribute(n,v),a.fromBufferAttribute(n,x),c.fromBufferAttribute(n,g),l.add(u),a.add(u),c.add(u),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(x,a.x,a.y,a.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,p=t.count;f<p;f+=3)i.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),u.subVectors(o,r),h.subVectors(i,r),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ci.fromBufferAttribute(e,t),Ci.normalize(),e.setXYZ(t,Ci.x,Ci.y,Ci.z)}toNonIndexed(){function e(l,a){let c=l.array,u=l.itemSize,h=l.normalized,f=new c.constructor(a.length*u),p=0,v=0;for(let x=0,g=a.length;x<g;x++){l.isInterleavedBufferAttribute?p=a[x]*l.data.stride+l.offset:p=a[x]*u;for(let m=0;m<u;m++)f[v++]=c[p++]}return new At(f,u,h)}if(this.index===null)return Ge("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let l in i){let a=i[l],c=e(a,n);t.setAttribute(l,c)}let r=this.morphAttributes;for(let l in r){let a=[],c=r[l];for(let u=0,h=c.length;u<h;u++){let f=c[u],p=e(f,n);a.push(p)}t.morphAttributes[l]=a}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let l=0,a=o.length;l<a;l++){let c=o[l];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let a=this.parameters;for(let c in a)a[c]!==void 0&&(e[c]=a[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let a in n){let c=n[a];e.data.attributes[a]=c.toJSON(e.data)}let i={},r=!1;for(let a in this.morphAttributes){let c=this.morphAttributes[a],u=[];for(let h=0,f=c.length;h<f;h++){let p=c[h];u.push(p.toJSON(e.data))}u.length>0&&(i[a]=u,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let l=this.boundingSphere;return l!==null&&(e.data.boundingSphere=l.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let c in i){let u=i[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],h=r[c];for(let f=0,p=h.length;f<p;f++)u.push(h[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let l=e.boundingBox;l!==null&&(this.boundingBox=l.clone());let a=e.boundingSphere;return a!==null&&(this.boundingSphere=a.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},zr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Du,this.updateRanges=[],this.version=0,this.uuid=zi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Wd(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Wd(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Wd(s){return s.buffer._uuid===void 0&&(s.buffer._uuid=zi()),s.byteOffset===0&&s.byteLength===s.buffer.byteLength?s.buffer._uuid:s.buffer._uuid+":"+s.byteOffset+":"+s.byteLength}var Dn=new F,kr=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i,this._normalizationScale=e!==void 0?Pc(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Dn.fromBufferAttribute(this,t),Dn.applyMatrix4(e),this.setXYZ(t,Dn.x,Dn.y,Dn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Dn.fromBufferAttribute(this,t),Dn.applyNormalMatrix(e),this.setXYZ(t,Dn.x,Dn.y,Dn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Dn.fromBufferAttribute(this,t),Dn.transformDirection(e),this.setXYZ(t,Dn.x,Dn.y,Dn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Po("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new At(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Po("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Nu(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Fu(e,this.data.array)}},qh=new F,wg=new F,Sg=new tt,Qn=class{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=qh.subVectors(n,t).cross(wg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let i=e.delta(qh),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(i,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Sg.getNormalMatrix(e),i=this.coplanarPoint(qh).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Eg=0,Ln=class extends Bi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Eg++}),this.uuid=zi(),this.name="",this.type="Material",this.blending=Jr,this.side=Ui,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=gu,this.blendDst=Kr,this.blendEquation=rr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Fe(0,0,0),this.blendAlpha=0,this.depthFunc=Ir,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Xp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Al,this.stencilZFail=Al,this.stencilZPass=Al,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ge(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){Ge(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let l in r){let a=r[l];delete a.metadata,o.push(a)}return o}if(t){let r=i(e.textures),o=i(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Fe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Qn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ne().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ne().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var $i=new F,Jh=new F,Ka=new F,Za=new F,Js=class{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,$i)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=$i.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):($i.copy(this.origin).addScaledVector(this.direction,t),$i.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Jh.copy(e).add(t).multiplyScalar(.5),Ka.copy(t).sub(e).normalize(),Za.copy(this.origin).sub(Jh);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Ka),l=Za.dot(this.direction),a=-Za.dot(Ka),c=Za.lengthSq(),u=Math.abs(1-o*o),h,f,p,v;if(u>0)if(h=o*a-l,f=o*l-a,v=r*u,h>=0)if(f>=-v)if(f<=v){let x=1/u;h*=x,f*=x,p=h*(h+o*f+2*l)+f*(o*h+f+2*a)+c}else f=r,h=Math.max(0,-(o*f+l)),p=-h*h+f*(f+2*a)+c;else f=-r,h=Math.max(0,-(o*f+l)),p=-h*h+f*(f+2*a)+c;else f<=-v?(h=Math.max(0,-(-o*r+l)),f=h>0?-r:Math.min(Math.max(-r,-a),r),p=-h*h+f*(f+2*a)+c):f<=v?(h=0,f=Math.min(Math.max(-r,-a),r),p=f*(f+2*a)+c):(h=Math.max(0,-(o*r+l)),f=h>0?r:Math.min(Math.max(-r,-a),r),p=-h*h+f*(f+2*a)+c);else f=o>0?-r:r,h=Math.max(0,-(o*f+l)),p=-h*h+f*(f+2*a)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),i&&i.copy(Jh).addScaledVector(Ka,f),p}intersectSphere(e,t){if(e.radius<0)return null;$i.subVectors(e.center,this.origin);let n=$i.dot(this.direction),i=$i.dot($i)-n*n,r=e.radius*e.radius;if(i>r)return null;let o=Math.sqrt(r-i),l=n-o,a=n+o;return a<0?null:l<0?this.at(a,t):this.at(l,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,o,l,a,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,i=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,i=(e.min.x-f.x)*c),u>=0?(r=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),h>=0?(l=(e.min.z-f.z)*h,a=(e.max.z-f.z)*h):(l=(e.max.z-f.z)*h,a=(e.min.z-f.z)*h),n>a||l>i)||((l>n||n!==n)&&(n=l),(a<i||i!==i)&&(i=a),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,$i)!==null}intersectTriangle(e,t,n,i,r){let o=this.origin,l=this.direction,a=l.x,c=l.y,u=l.z,h=e.x-o.x,f=e.y-o.y,p=e.z-o.z,v=t.x-o.x,x=t.y-o.y,g=t.z-o.z,m=n.x-o.x,M=n.y-o.y,R=n.z-o.z,_=Math.abs(a),T=Math.abs(c),w=Math.abs(u),d,y,I,P,L,H,D,U,z,W,G,ie;if(_>=T&&_>=w?(I=a,H=h,z=v,ie=m,a>=0?(d=c,y=u,P=f,L=p,D=x,U=g,W=M,G=R):(d=u,y=c,P=p,L=f,D=g,U=x,W=R,G=M)):T>=w?(I=c,H=f,z=x,ie=M,c>=0?(d=u,y=a,P=p,L=h,D=g,U=v,W=R,G=m):(d=a,y=u,P=h,L=p,D=v,U=g,W=m,G=R)):(I=u,H=p,z=g,ie=R,u>=0?(d=a,y=c,P=h,L=f,D=v,U=x,W=m,G=M):(d=c,y=a,P=f,L=h,D=x,U=v,W=M,G=m)),I===0)return null;let X=d/I,K=y/I,ce=1/I,pe=P-X*H,Pe=L-K*H,Z=D-X*z,ve=U-K*z,be=W-X*ie,Le=G-K*ie,Me=be*ve-Le*Z,Qe=pe*Le-Pe*be,ae=Z*Pe-ve*pe;if(i){if(Me<0||Qe<0||ae<0)return null}else if((Me<0||Qe<0||ae<0)&&(Me>0||Qe>0||ae>0))return null;let re=Me+Qe+ae;if(re===0)return null;let Te=ce*(Me*H+Qe*z+ae*ie);return(re>0?Te<0:Te>0)?null:this.at(Te/re,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ri=class extends Ln{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Fe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new si,this.combine=Ql,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Xd=new ke,Gs=new Js,ja=new pn,Qd=new F,$a=new F,el=new F,tl=new F,Yd=new F,qd=new F,Jd=new F,nl=new Ne,il=new Ne,sl=new Ne,Kh=new nt,rl=new nt,Kd=new F,ol=new F,It=class extends Vt{constructor(e=new rt,t=new ri){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let l=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let i=this.geometry,r=i.attributes[e],o=i.morphAttributes[e],l=i.morphTargetsRelative;n.fromBufferAttribute(r,t);let a=this.morphTargetInfluences;if(o&&a){rl.setScalar(0);for(let c=0,u=o.length;c<u;c++){let h=a[c];h!==0&&(Kh.fromBufferAttribute(o[c],t),l?rl.addScaledVector(Kh,h):rl.addScaledVector(Kh.sub(n),h))}n.add(rl)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ja.copy(n.boundingSphere),ja.applyMatrix4(r),Gs.copy(e.ray).recast(e.near),!(ja.containsPoint(Gs.origin)===!1&&(Gs.intersectSphere(ja,Qd)===null||Gs.origin.distanceToSquared(Qd)>(e.far-e.near)**2))&&(Xd.copy(r).invert(),Gs.copy(e.ray).applyMatrix4(Xd),!(n.boundingBox!==null&&Gs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Gs)))}_computeIntersections(e,t,n){let i,r=this.geometry,o=this.material,l=r.index,a=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,p=r.drawRange;if(l!==null)if(Array.isArray(o))for(let v=0,x=f.length;v<x;v++){let g=f[v],m=o[g.materialIndex],M=Math.max(g.start,p.start),R=Math.min(l.count,Math.min(g.start+g.count,p.start+p.count));for(let _=M,T=R;_<T;_+=3){let w=l.getX(_),d=l.getX(_+1),y=l.getX(_+2);i=al(this,m,e,n,c,u,h,w,d,y),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{let v=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);for(let g=v,m=x;g<m;g+=3){let M=l.getX(g),R=l.getX(g+1),_=l.getX(g+2);i=al(this,o,e,n,c,u,h,M,R,_),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}else if(a!==void 0)if(Array.isArray(o))for(let v=0,x=f.length;v<x;v++){let g=f[v],m=o[g.materialIndex],M=Math.max(g.start,p.start),R=Math.min(a.count,Math.min(g.start+g.count,p.start+p.count));for(let _=M,T=R;_<T;_+=3){let w=_,d=_+1,y=_+2;i=al(this,m,e,n,c,u,h,w,d,y),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{let v=Math.max(0,p.start),x=Math.min(a.count,p.start+p.count);for(let g=v,m=x;g<m;g+=3){let M=g,R=g+1,_=g+2;i=al(this,o,e,n,c,u,h,M,R,_),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}}};function bg(s,e,t,n,i,r,o,l){let a;if(e.side===An?a=n.intersectTriangle(o,r,i,!0,l):a=n.intersectTriangle(i,r,o,e.side===Ui,l),a===null)return null;ol.copy(l),ol.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(ol);return c<t.near||c>t.far?null:{distance:c,point:ol.clone(),object:s}}function al(s,e,t,n,i,r,o,l,a,c){s.getVertexAttribute("position",l,$a),s.getVertexAttribute("position",a,el),s.getVertexAttribute("position",c,tl);let u=bg(s,e,t,n,$a,el,tl,Kd);if(u){let h=new F;Lo.getBarycoord(Kd,$a,el,tl,h),i&&(s.getVertexAttribute("uv",l,nl),s.getVertexAttribute("uv",a,il),s.getVertexAttribute("uv",c,sl),u.uv=new Ne().addScaledVector(nl,h.x).addScaledVector(il,h.y).addScaledVector(sl,h.z)),r&&(s.getVertexAttribute("uv1",l,nl),s.getVertexAttribute("uv1",a,il),s.getVertexAttribute("uv1",c,sl),u.uv1=new Ne().addScaledVector(nl,h.x).addScaledVector(il,h.y).addScaledVector(sl,h.z)),o&&(s.getVertexAttribute("normal",l,Yd),s.getVertexAttribute("normal",a,qd),s.getVertexAttribute("normal",c,Jd),u.normal=new F().addScaledVector(Yd,h.x).addScaledVector(qd,h.y).addScaledVector(Jd,h.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a:l,b:a,c,normal:new F,materialIndex:0};Lo.getNormal($a,el,tl,f.normal),u.face=f,u.barycoord=h}return u}var Mo=new nt,Zd=new nt,jd=new nt,$d=new nt,_o=new nt,ll=new F,Zh=new pn,ep=new ke,jh=new Js,No=class extends It{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=nu,this.bindMatrix=new ke,this.bindMatrixInverse=new ke,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Bn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,ll),this.boundingBox.expandByPoint(ll)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new pn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,ll),this.boundingSphere.expandByPoint(ll)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Zh.copy(this.boundingSphere),Zh.applyMatrix4(i),e.ray.intersectsSphere(Zh)!==!1&&(ep.copy(i).invert(),jh.copy(e.ray).applyMatrix4(ep),!(this.boundingBox!==null&&jh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,jh)))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e==="position"?this.applyBoneTransform(t,n):(e==="normal"||e==="tangent")&&(_o.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,_o),n.x=_o.x,n.y=_o.y,n.z=_o.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new nt,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===nu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===kp?this.bindMatrixInverse.copy(this.bindMatrix).invert():Ge("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;Zd.fromBufferAttribute(i.attributes.skinIndex,e),jd.fromBufferAttribute(i.attributes.skinWeight,e),t.isVector4?(Mo.copy(t),t.set(0,0,0,0)):(Mo.set(t.x,t.y,t.z,1),t.set(0,0,0)),Mo.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=jd.getComponent(r);if(o!==0){let l=Zd.getComponent(r);$d.copy(Mo).applyMatrix4(n.boneInverses[l]).applyMatrix4(n.bones[l].matrixWorld),t.addScaledVector($d,o)}}return t.isVector4&&(t.w=Mo.w),t.applyMatrix4(this.bindMatrixInverse)}},Vr=class extends Vt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Nn=class extends dn{constructor(e=null,t=1,n=1,i,r,o,l,a,c=Bt,u=Bt,h,f){super(null,o,l,a,c,u,i,r,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},tp=new ke,Tg=new ke,Ks=class s{constructor(e=[],t=[]){this.uuid=zi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Ge("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new ke)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new ke;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let l=e[r]?e[r].matrixWorld:Tg;tp.multiplyMatrices(l,t[r]),tp.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Nn(t,e,e,kn,mn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let r=e.bones[n],o=t[r];o===void 0&&(Ge("Skeleton: No bone found with UUID:",r),o=new Vr),this.bones.push(o),this.boneInverses.push(new ke().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){let o=t[i];e.bones.push(o.uuid);let l=n[i];e.boneInverses.push(l.toArray())}return e}},xn=class extends At{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},br=new ke,np=new ke,cl=[],ip=new Bn,Rg=new ke,wo=new It,So=new pn,Fn=class extends It{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new xn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Rg)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Bn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,br),ip.copy(e.boundingBox).applyMatrix4(br),this.boundingBox.union(ip)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new pn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,br),So.copy(e.boundingSphere).applyMatrix4(br),this.boundingSphere.union(So)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let l=0;l<n.length;l++)n[l]=i[o+l]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(wo.geometry=this.geometry,wo.material=this.material,wo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),So.copy(this.boundingSphere),So.applyMatrix4(n),e.ray.intersectsSphere(So)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,br),np.multiplyMatrices(n,br),wo.matrixWorld=np,wo.raycast(e,cl);for(let o=0,l=cl.length;o<l;o++){let a=cl[o];a.instanceId=r,a.object=this,t.push(a)}cl.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new xn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Nn(new Float32Array(i*this.count),i,this.count,ar,mn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let l=this.geometry.morphTargetsRelative?1:1-o,a=i*e;return r[a]=l,r.set(n,a+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Ws=new pn,Cg=new Ne(.5,.5),hl=new F,Li=class{constructor(e=new Qn,t=new Qn,n=new Qn,i=new Qn,r=new Qn,o=new Qn){this.planes=[e,t,n,i,r,o]}set(e,t,n,i,r,o){let l=this.planes;return l[0].copy(e),l[1].copy(t),l[2].copy(n),l[3].copy(i),l[4].copy(r),l[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ni,n=!1){let i=this.planes,r=e.elements,o=r[0],l=r[1],a=r[2],c=r[3],u=r[4],h=r[5],f=r[6],p=r[7],v=r[8],x=r[9],g=r[10],m=r[11],M=r[12],R=r[13],_=r[14],T=r[15];if(i[0].setComponents(c-o,p-u,m-v,T-M).normalize(),i[1].setComponents(c+o,p+u,m+v,T+M).normalize(),i[2].setComponents(c+l,p+h,m+x,T+R).normalize(),i[3].setComponents(c-l,p-h,m-x,T-R).normalize(),n)i[4].setComponents(a,f,g,_).normalize(),i[5].setComponents(c-a,p-f,m-g,T-_).normalize();else if(i[4].setComponents(c-a,p-f,m-g,T-_).normalize(),t===ni)i[5].setComponents(c+a,p+f,m+g,T+_).normalize();else if(t===Br)i[5].setComponents(a,f,g,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ws.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ws.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ws)}intersectsSprite(e){Ws.center.set(0,0,0);let t=Cg.distanceTo(e.center);return Ws.radius=.7071067811865476+t,Ws.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ws)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(hl.x=i.normal.x>0?e.max.x:e.min.x,hl.y=i.normal.y>0?e.max.y:e.min.y,hl.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(hl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},sp=new ke,Pl=class s{constructor(){this.coordinateSystem=ni,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let i=0;i<t.length;i++){let r=t[i];sp.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new Li),n[i].setFromProjectionMatrix(sp,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let i=0;i<e._count;i++)t[i]===void 0&&(t[i]=new Li),t[i].copy(n[i]);return this._count=e._count,this}clone(){return new s().copy(this)}};var Gr=class extends Ln{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Fe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Il=new F,Dl=new F,rp=new ke,Eo=new Js,ul=new pn,$h=new F,op=new F,Zs=class extends Vt{constructor(e=new rt,t=new Gr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)Il.fromBufferAttribute(t,i-1),Dl.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=Il.distanceTo(Dl);e.setAttribute("lineDistance",new Xe(n,1))}else Ge("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ul.copy(n.boundingSphere),ul.applyMatrix4(i),ul.radius+=r,e.ray.intersectsSphere(ul)===!1)return;rp.copy(i).invert(),Eo.copy(e.ray).applyMatrix4(rp);let l=r/i.getMaxScaleOnAxis(),a=l*l,c=this.isLineSegments?2:1,u=n.index,f=n.attributes.position;if(u!==null){let p=Math.max(0,o.start),v=Math.min(u.count,o.start+o.count);for(let x=p,g=v-1;x<g;x+=c){let m=u.getX(x),M=u.getX(x+1),R=fl(this,e,Eo,a,m,M,x);R&&t.push(R)}if(this.isLineLoop){let x=u.getX(v-1),g=u.getX(p),m=fl(this,e,Eo,a,x,g,v-1);m&&t.push(m)}}else{let p=Math.max(0,o.start),v=Math.min(f.count,o.start+o.count);for(let x=p,g=v-1;x<g;x+=c){let m=fl(this,e,Eo,a,x,x+1,x);m&&t.push(m)}if(this.isLineLoop){let x=fl(this,e,Eo,a,v-1,p,v-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let l=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}};function fl(s,e,t,n,i,r,o){let l=s.geometry.attributes.position;if(Il.fromBufferAttribute(l,i),Dl.fromBufferAttribute(l,r),t.distanceSqToSegment(Il,Dl,$h,op)>n)return;$h.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo($h);if(!(c<e.near||c>e.far))return{distance:c,point:op.clone().applyMatrix4(s.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:s}}var ap=new F,lp=new F,Fo=class extends Zs{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)ap.fromBufferAttribute(t,i),lp.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+ap.distanceTo(lp);e.setAttribute("lineDistance",new Xe(n,1))}else Ge("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Uo=class extends Zs{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Wr=class extends Ln{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Fe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},cp=new ke,au=new Js,dl=new pn,pl=new F,Jn=class extends Vt{constructor(e=new rt,t=new Wr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),dl.copy(n.boundingSphere),dl.applyMatrix4(i),dl.radius+=r,e.ray.intersectsSphere(dl)===!1)return;cp.copy(i).invert(),au.copy(e.ray).applyMatrix4(cp);let l=r/i.getMaxScaleOnAxis(),a=l*l,c=n.index,h=n.attributes.position;if(c!==null){let f=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let v=f,x=p;v<x;v++){let g=c.getX(v);pl.fromBufferAttribute(h,g),hp(pl,g,a,i,e,t,this)}}else{let f=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let v=f,x=p;v<x;v++)pl.fromBufferAttribute(h,v),hp(pl,v,a,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let l=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}};function hp(s,e,t,n,i,r,o){let l=au.distanceSqToPoint(s);if(l<t){let a=new F;au.closestPointToPoint(s,a),a.applyMatrix4(n);let c=i.ray.origin.distanceTo(a);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(l),point:a,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Ho=class extends dn{constructor(e=[],t=ds,n,i,r,o,l,a,c,u){super(e,t,n,i,r,o,l,a,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var Ai=class extends dn{constructor(e,t,n=jn,i,r,o,l=Bt,a=Bt,c,u=Di,h=1){if(u!==Di&&u!==Oi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:h};super(f,i,r,o,l,a,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Fr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Oo=class extends Ai{constructor(e,t=jn,n=ds,i,r,o=Bt,l=Bt,a,c=Di){let u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,n,i,r,o,l,a,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},zo=class extends dn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Xr=class s extends rt{constructor(e=1,t=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let l=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let a=[],c=[],u=[],h=[],f=0,p=0;v("z","y","x",-1,-1,n,t,e,o,r,0),v("z","y","x",1,-1,n,t,-e,o,r,1),v("x","z","y",1,1,e,n,t,i,o,2),v("x","z","y",1,-1,e,n,-t,i,o,3),v("x","y","z",1,-1,e,t,n,i,r,4),v("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(a),this.setAttribute("position",new Xe(c,3)),this.setAttribute("normal",new Xe(u,3)),this.setAttribute("uv",new Xe(h,2));function v(x,g,m,M,R,_,T,w,d,y,I){let P=_/d,L=T/y,H=_/2,D=T/2,U=w/2,z=d+1,W=y+1,G=0,ie=0,X=new F;for(let K=0;K<W;K++){let ce=K*L-D;for(let pe=0;pe<z;pe++){let Pe=pe*P-H;X[x]=Pe*M,X[g]=ce*R,X[m]=U,c.push(X.x,X.y,X.z),X[x]=0,X[g]=0,X[m]=w>0?1:-1,u.push(X.x,X.y,X.z),h.push(pe/d),h.push(1-K/y),G+=1}}for(let K=0;K<y;K++)for(let ce=0;ce<d;ce++){let pe=f+ce+z*K,Pe=f+ce+z*(K+1),Z=f+(ce+1)+z*(K+1),ve=f+(ce+1)+z*K;a.push(pe,Pe,ve),a.push(Pe,Z,ve),ie+=6}l.addGroup(p,ie,I),p+=ie,f+=G}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var ko=class s extends rt{constructor(e=1,t=1,n=1,i=32,r=1,o=!1,l=0,a=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:l,thetaLength:a};let c=this;i=Math.floor(i),r=Math.floor(r);let u=[],h=[],f=[],p=[],v=0,x=[],g=n/2,m=0;M(),o===!1&&(e>0&&R(!0),t>0&&R(!1)),this.setIndex(u),this.setAttribute("position",new Xe(h,3)),this.setAttribute("normal",new Xe(f,3)),this.setAttribute("uv",new Xe(p,2));function M(){let _=new F,T=new F,w=0,d=(t-e)/n;for(let y=0;y<=r;y++){let I=[],P=y/r,L=P*(t-e)+e;for(let H=0;H<=i;H++){let D=H/i,U=D*a+l,z=Math.sin(U),W=Math.cos(U);T.x=L*z,T.y=-P*n+g,T.z=L*W,h.push(T.x,T.y,T.z),_.set(z,d,W).normalize(),f.push(_.x,_.y,_.z),p.push(D,1-P),I.push(v++)}x.push(I)}for(let y=0;y<i;y++)for(let I=0;I<r;I++){let P=x[I][y],L=x[I+1][y],H=x[I+1][y+1],D=x[I][y+1];(e>0||I!==0)&&(u.push(P,L,D),w+=3),(t>0||I!==r-1)&&(u.push(L,H,D),w+=3)}c.addGroup(m,w,0),m+=w}function R(_){let T=v,w=new Ne,d=new F,y=0,I=_===!0?e:t,P=_===!0?1:-1;for(let H=1;H<=i;H++)h.push(0,g*P,0),f.push(0,P,0),p.push(.5,.5),v++;let L=v;for(let H=0;H<=i;H++){let U=H/i*a+l,z=Math.cos(U),W=Math.sin(U);d.x=I*W,d.y=g*P,d.z=I*z,h.push(d.x,d.y,d.z),f.push(0,P,0),w.x=z*.5+.5,w.y=W*.5*P+.5,p.push(w.x,w.y),v++}for(let H=0;H<i;H++){let D=T+H,U=L+H;_===!0?u.push(U,U+1,D):u.push(U+1,U,D),y+=3}c.addGroup(m,y,_===!0?1:2),m+=y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Bl=class s extends rt{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let r=[],o=[];l(i),c(n),u(),this.setAttribute("position",new Xe(r,3)),this.setAttribute("normal",new Xe(r.slice(),3)),this.setAttribute("uv",new Xe(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function l(M){let R=new F,_=new F,T=new F;for(let w=0;w<t.length;w+=3)p(t[w+0],R),p(t[w+1],_),p(t[w+2],T),a(R,_,T,M)}function a(M,R,_,T){let w=T+1,d=[];for(let y=0;y<=w;y++){d[y]=[];let I=M.clone().lerp(_,y/w),P=R.clone().lerp(_,y/w),L=w-y;for(let H=0;H<=L;H++)H===0&&y===w?d[y][H]=I:d[y][H]=I.clone().lerp(P,H/L)}for(let y=0;y<w;y++)for(let I=0;I<2*(w-y)-1;I++){let P=Math.floor(I/2);I%2===0?(f(d[y][P+1]),f(d[y+1][P]),f(d[y][P])):(f(d[y][P+1]),f(d[y+1][P+1]),f(d[y+1][P]))}}function c(M){let R=new F;for(let _=0;_<r.length;_+=3)R.x=r[_+0],R.y=r[_+1],R.z=r[_+2],R.normalize().multiplyScalar(M),r[_+0]=R.x,r[_+1]=R.y,r[_+2]=R.z}function u(){let M=new F;for(let R=0;R<r.length;R+=3){M.x=r[R+0],M.y=r[R+1],M.z=r[R+2];let _=g(M)/2/Math.PI+.5,T=m(M)/Math.PI+.5;o.push(_,1-T)}v(),h()}function h(){for(let M=0;M<o.length;M+=6){let R=o[M+0],_=o[M+2],T=o[M+4],w=Math.max(R,_,T),d=Math.min(R,_,T);w>.9&&d<.1&&(R<.2&&(o[M+0]+=1),_<.2&&(o[M+2]+=1),T<.2&&(o[M+4]+=1))}}function f(M){r.push(M.x,M.y,M.z)}function p(M,R){let _=M*3;R.x=e[_+0],R.y=e[_+1],R.z=e[_+2]}function v(){let M=new F,R=new F,_=new F,T=new F,w=new Ne,d=new Ne,y=new Ne;for(let I=0,P=0;I<r.length;I+=9,P+=6){M.set(r[I+0],r[I+1],r[I+2]),R.set(r[I+3],r[I+4],r[I+5]),_.set(r[I+6],r[I+7],r[I+8]),w.set(o[P+0],o[P+1]),d.set(o[P+2],o[P+3]),y.set(o[P+4],o[P+5]),T.copy(M).add(R).add(_).divideScalar(3);let L=g(T);x(w,P+0,M,L),x(d,P+2,R,L),x(y,P+4,_,L)}}function x(M,R,_,T){T<0&&M.x===1&&(o[R]=M.x-1),_.x===0&&_.z===0&&(o[R]=T/2/Math.PI+.5)}function g(M){return Math.atan2(M.z,-M.x)}function m(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.vertices,e.indices,e.radius,e.detail)}};var js=class s extends Bl{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}};var is=class s extends rt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,o=t/2,l=Math.floor(n),a=Math.floor(i),c=l+1,u=a+1,h=e/l,f=t/a,p=[],v=[],x=[],g=[];for(let m=0;m<u;m++){let M=m*f-o;for(let R=0;R<c;R++){let _=R*h-r;v.push(_,-M,0),x.push(0,0,1),g.push(R/l),g.push(1-m/a)}}for(let m=0;m<a;m++)for(let M=0;M<l;M++){let R=M+c*m,_=M+c*(m+1),T=M+1+c*(m+1),w=M+1+c*m;p.push(R,_,w),p.push(_,T,w)}this.setIndex(p),this.setAttribute("position",new Xe(v,3)),this.setAttribute("normal",new Xe(x,3)),this.setAttribute("uv",new Xe(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}};var $s=class s extends rt{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,o=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:l},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let a=Math.min(o+l,Math.PI),c=0,u=[],h=new F,f=new F,p=[],v=[],x=[],g=[];for(let m=0;m<=n;m++){let M=[],R=m/n,_=o+R*l,T=e*Math.cos(_),w=Math.sqrt(e*e-T*T),d=0;m===0&&o===0?d=.5/t:m===n&&a===Math.PI&&(d=-.5/t);for(let y=0;y<=t;y++){let I=y/t,P=i+I*r;h.x=-w*Math.cos(P),h.y=T,h.z=w*Math.sin(P),v.push(h.x,h.y,h.z),f.copy(h).normalize(),x.push(f.x,f.y,f.z),g.push(I+d,1-R),M.push(c++)}u.push(M)}for(let m=0;m<n;m++)for(let M=0;M<t;M++){let R=u[m][M+1],_=u[m][M],T=u[m+1][M],w=u[m+1][M+1];(m!==0||o>0)&&p.push(R,_,w),(m!==n-1||a<Math.PI)&&p.push(_,T,w)}this.setIndex(p),this.setAttribute("position",new Xe(v,3)),this.setAttribute("normal",new Xe(x,3)),this.setAttribute("uv",new Xe(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Vo=class s extends rt{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2,o=0,l=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r,thetaStart:o,thetaLength:l},n=Math.floor(n),i=Math.floor(i);let a=[],c=[],u=[],h=[],f=new F,p=new F,v=new F;for(let x=0;x<=n;x++){let g=o+x/n*l;for(let m=0;m<=i;m++){let M=m/i*r;p.x=(e+t*Math.cos(g))*Math.cos(M),p.y=(e+t*Math.cos(g))*Math.sin(M),p.z=t*Math.sin(g),c.push(p.x,p.y,p.z),f.x=e*Math.cos(M),f.y=e*Math.sin(M),v.subVectors(p,f).normalize(),u.push(v.x,v.y,v.z),h.push(m/i),h.push(x/n)}}for(let x=1;x<=n;x++)for(let g=1;g<=i;g++){let m=(i+1)*x+g-1,M=(i+1)*(x-1)+g-1,R=(i+1)*(x-1)+g,_=(i+1)*x+g;a.push(m,M,_),a.push(M,R,_)}this.setIndex(a),this.setAttribute("position",new Xe(c,3)),this.setAttribute("normal",new Xe(u,3)),this.setAttribute("uv",new Xe(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function lr(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];if(up(i))i.isRenderTargetTexture?(Ge("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone();else if(Array.isArray(i))if(up(i[0])){let r=[];for(let o=0,l=i.length;o<l;o++)r[o]=i[o].clone();e[t][n]=r}else e[t][n]=i.slice();else e[t][n]=i}}return e}function Rn(s){let e={};for(let t=0;t<s.length;t++){let n=lr(s[t]);for(let i in n)e[i]=n[i]}return e}function up(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function Pg(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function Uu(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:mt.workingColorSpace}var nm={clone:lr,merge:Rn},Ig=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Dg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Gt=class extends Ln{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ig,this.fragmentShader=Dg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=lr(e.uniforms),this.uniformsGroups=Pg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let i=e.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=t[i.value]||null;break;case"c":this.uniforms[n].value=new Fe().setHex(i.value);break;case"v2":this.uniforms[n].value=new Ne().fromArray(i.value);break;case"v3":this.uniforms[n].value=new F().fromArray(i.value);break;case"v4":this.uniforms[n].value=new nt().fromArray(i.value);break;case"m3":this.uniforms[n].value=new tt().fromArray(i.value);break;case"m4":this.uniforms[n].value=new ke().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Ll=class extends Gt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},qt=class extends Ln{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Fe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Fe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ua,this.normalScale=new Ne(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new si,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Un=class extends qt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ne(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Fe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Fe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Fe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return gt(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return ii('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){ii('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Kn=class extends Ln{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Fe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Fe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ua,this.normalScale=new Ne(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new si,this.combine=Ql,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Nl=class extends Ln{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Gp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Fl=class extends Ln{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ts(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function bo(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}function Bg(s){function e(i,r){return s[i]-s[r]}let t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function fp(s,e,t){let n=s.length,i=new s.constructor(n);for(let r=0,o=0;o!==n;++r){let l=t[r]*e;for(let a=0;a!==e;++a)i[o++]=s[l+a]}return i}function Lg(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=s[i++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=s[i++];while(r!==void 0)}var Ni=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<i)){for(let l=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===l)break;if(r=i,i=t[++n],e<i)break e}o=t.length;break t}if(!(e>=r)){let l=t[1];e<l&&(n=2,r=l);for(let a=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(i=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let l=n+o>>>1;e<t[l]?o=l:n=l+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let o=0;o!==i;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ul=class extends Ni{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:su,endingEnd:su}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,o=e+1,l=i[r],a=i[o];if(l===void 0)switch(this.getSettings_().endingStart){case ru:r=e,l=2*t-n;break;case ou:r=i.length-2,l=t+i[r]-i[r+1];break;default:r=e,l=n}if(a===void 0)switch(this.getSettings_().endingEnd){case ru:o=e,a=2*n-t;break;case ou:o=1,a=n+i[1]-i[0];break;default:o=e-1,a=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-l),this._weightNext=c/(a-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=e*l,c=a-l,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,p=this._weightNext,v=(n-t)/(i-t),x=v*v,g=x*v,m=-f*g+2*f*x-f*v,M=(1+f)*g+(-1.5-2*f)*x+(-.5+f)*v+1,R=(-1-p)*g+(1.5+p)*x+.5*v,_=p*g-p*x;for(let T=0;T!==l;++T)r[T]=m*o[u+T]+M*o[c+T]+R*o[a+T]+_*o[h+T];return r}},Hl=class extends Ni{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=e*l,c=a-l,u=(n-t)/(i-t),h=1-u;for(let f=0;f!==l;++f)r[f]=o[c+f]*h+o[a+f]*u;return r}},Ol=class extends Ni{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},zl=class extends Ni{interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=e*l,c=a-l,u=this.inTangents,h=this.outTangents;if(!u||!h){let v=(n-t)/(i-t),x=1-v;for(let g=0;g!==l;++g)r[g]=o[c+g]*x+o[a+g]*v;return r}let f=l*2,p=e-1;for(let v=0;v!==l;++v){let x=o[c+v],g=o[a+v],m=p*f+v*2,M=h[m],R=h[m+1],_=e*f+v*2,T=u[_],w=u[_+1],d=Fg(n,t,M,T,i);r[v]=im(d,x,R,w,g)}return r}};function im(s,e,t,n,i){let r=1-s;return r*r*r*e+3*r*r*s*t+3*r*s*s*n+s*s*s*i}function Ng(s,e,t,n,i){let r=1-s;return 3*r*r*(t-e)+6*r*s*(n-t)+3*s*s*(i-n)}function Fg(s,e,t,n,i){let r=(s-e)/(i-e);for(let o=0;o<8;o++){let l=im(r,e,t,n,i)-s;if(Math.abs(l)<1e-10)break;let a=Ng(r,e,t,n,i);if(Math.abs(a)<1e-10)break;r=Math.max(0,Math.min(1,r-l/a))}return r}var zn=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ts(t,this.TimeBufferType),this.values=Ts(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ts(e.times,Array),values:Ts(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i),bo(e.settings)&&(n.settings={inTangents:Ts(e.settings.inTangents,Array),outTangents:Ts(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ol(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Hl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ul(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new zl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Xs:t=this.InterpolantFactoryMethodDiscrete;break;case Qs:t=this.InterpolantFactoryMethodLinear;break;case xl:t=this.InterpolantFactoryMethodSmooth;break;case iu:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ge("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Xs;case this.InterpolantFactoryMethodLinear:return Qs;case this.InterpolantFactoryMethodSmooth:return xl;case this.InterpolantFactoryMethodBezier:return iu}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e;bo(this.settings)&&(dp(this.settings.inTangents,e),dp(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e;bo(this.settings)&&(pp(this.settings.inTangents,e),pp(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let l=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*l,o*l)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Je("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(Je("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let l=0;l!==r;l++){let a=n[l];if(typeof a=="number"&&isNaN(a)){Je("KeyframeTrack: Time is not a valid number.",this,l,a),e=!1;break}if(o!==null&&o>a){Je("KeyframeTrack: Out of order keys.",this,l,a,o),e=!1;break}o=a}if(i!==void 0&&Y0(i))for(let l=0,a=i.length;l!==a;++l){let c=i[l];if(isNaN(c)){Je("KeyframeTrack: Value is not a valid number.",this,l,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===xl,r=e.length-1,o=1;for(let l=1;l<r;++l){let a=!1,c=e[l],u=e[l+1];if(c!==u&&(l!==1||c!==e[0]))if(i)a=!0;else{let h=l*n,f=h-n,p=h+n;for(let v=0;v!==n;++v){let x=t[h+v];if(x!==t[f+v]||x!==t[p+v]){a=!0;break}}}if(a){if(l!==o){e[o]=e[l];let h=l*n,f=o*n;for(let p=0;p!==n;++p)t[f+p]=t[h+p]}++o}}if(r>0){e[o]=e[r];for(let l=r*n,a=o*n,c=0;c!==n;++c)t[a+c]=t[l+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,bo(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function dp(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]+=e}function pp(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]*=e}zn.prototype.ValueTypeName="";zn.prototype.TimeBufferType=Float32Array;zn.prototype.ValueBufferType=Float32Array;zn.prototype.DefaultInterpolation=Qs;var ss=class extends zn{constructor(e,t,n){super(e,t,n)}};ss.prototype.ValueTypeName="bool";ss.prototype.ValueBufferType=Array;ss.prototype.DefaultInterpolation=Xs;ss.prototype.InterpolantFactoryMethodLinear=void 0;ss.prototype.InterpolantFactoryMethodSmooth=void 0;var Go=class extends zn{constructor(e,t,n,i){super(e,t,n,i)}};Go.prototype.ValueTypeName="color";var rs=class extends zn{constructor(e,t,n,i){super(e,t,n,i)}};rs.prototype.ValueTypeName="number";var kl=class extends Ni{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=(n-t)/(i-t),c=e*l;for(let u=c+l;c!==u;c+=4)lt.slerpFlat(r,0,o,c-l,o,c,a);return r}},os=class extends zn{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new kl(this.times,this.values,this.getValueSize(),e)}};os.prototype.ValueTypeName="quaternion";os.prototype.InterpolantFactoryMethodSmooth=void 0;var as=class extends zn{constructor(e,t,n){super(e,t,n)}};as.prototype.ValueTypeName="string";as.prototype.ValueBufferType=Array;as.prototype.DefaultInterpolation=Xs;as.prototype.InterpolantFactoryMethodLinear=void 0;as.prototype.InterpolantFactoryMethodSmooth=void 0;var Rs=class extends zn{constructor(e,t,n,i){super(e,t,n,i)}};Rs.prototype.ValueTypeName="vector";var Wo=class{constructor(e="",t=-1,n=[],i=Vp){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=zi(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let o=0,l=n.length;o!==l;++o)t.push(Hg(n[o]).scale(i));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(zn.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let r=t.length,o=[];for(let l=0;l<r;l++){let a=[],c=[];a.push((l+r-1)%r,l,(l+1)%r),c.push(0,1,0);let u=Bg(a);a=fp(a,1,u),c=fp(c,1,u),!i&&a[0]===0&&(a.push(r),c.push(c[0])),o.push(new rs(".morphTargetInfluences["+t[l].name+"]",a,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let l=0,a=e.length;l<a;l++){let c=e[l],u=c.name.match(r);if(u&&u.length>1){let h=u[1],f=i[h];f||(i[h]=f=[]),f.push(c)}}let o=[];for(let l in i)o.push(this.CreateFromMorphTargetSequence(l,i[l],t,n));return o}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Ug(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return rs;case"vector":case"vector2":case"vector3":case"vector4":return Rs;case"color":return Go;case"quaternion":return os;case"bool":case"boolean":return ss;case"string":return as}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function Hg(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Ug(s.type);if(s.times===void 0){let n=[],i=[];Lg(s.keys,n,i,"value"),s.times=n,s.values=i}let t;return e.parse!==void 0?t=e.parse(s):t=new e(s.name,s.times,s.values,s.interpolation),bo(s.settings)&&(t.settings={inTangents:Ts(s.settings.inTangents,Float32Array),outTangents:Ts(s.settings.outTangents,Float32Array)}),t}var Ii={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(mp(s)||(this.files[s]=e))},get:function(s){if(this.enabled!==!1&&!mp(s))return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};function mp(s){try{let e=s.slice(s.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Vl=class{constructor(e,t,n){let i=this,r=!1,o=0,l=0,a,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){l++,r===!1&&i.onStart!==void 0&&i.onStart(u,o,l),r=!0},this.itemEnd=function(u){o++,i.onProgress!==void 0&&i.onProgress(u,o,l),o===l&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),a?a(u):u},this.setURLModifier=function(u){return a=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=c.length;h<f;h+=2){let p=c[h],v=c[h+1];if(p.global&&(p.lastIndex=0),p.test(u))return v}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},sm=new Vl,yi=class{constructor(e){this.manager=e!==void 0?e:sm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};yi.DEFAULT_MATERIAL_NAME="__DEFAULT";var es={},lu=class extends Error{constructor(e,t){super(e),this.response=t}},er=class extends yi{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Ii.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(es[e]!==void 0){es[e].push({onLoad:t,onProgress:n,onError:i});return}es[e]=[],es[e].push({onLoad:t,onProgress:n,onError:i});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),l=this.mimeType,a=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Ge("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let u=es[e],h=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),p=f?parseInt(f):0,v=p!==0,x=0,g=new ReadableStream({start(m){M();function M(){h.read().then(({done:R,value:_})=>{if(R)m.close();else{x+=_.byteLength;let T=new ProgressEvent("progress",{lengthComputable:v,loaded:x,total:p});for(let w=0,d=u.length;w<d;w++){let y=u[w];y.onProgress&&y.onProgress(T)}m.enqueue(_),M()}},R=>{m.error(R)})}}});return new Response(g)}else throw new lu(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(a){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,l));case"json":return c.json();default:if(l==="")return c.text();{let h=/charset="?([^;"\s]*)"?/i.exec(l),f=h&&h[1]?h[1].toLowerCase():void 0,p=new TextDecoder(f);return c.arrayBuffer().then(v=>p.decode(v))}}}).then(c=>{Ii.add(`file:${e}`,c);let u=es[e];delete es[e];for(let h=0,f=u.length;h<f;h++){let p=u[h];p.onLoad&&p.onLoad(c)}}).catch(c=>{let u=es[e];if(u===void 0)throw this.manager.itemError(e),c;delete es[e];for(let h=0,f=u.length;h<f;h++){let p=u[h];p.onError&&p.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Tr=new WeakMap,Gl=class extends yi{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Ii.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let h=Tr.get(o);h===void 0&&(h=[],Tr.set(o,h)),h.push({onLoad:t,onError:i})}return o}let l=Lr("img");function a(){u(),t&&t(this);let h=Tr.get(this)||[];for(let f=0;f<h.length;f++){let p=h[f];p.onLoad&&p.onLoad(this)}Tr.delete(this),r.manager.itemEnd(e)}function c(h){u(),i&&i(h),Ii.remove(`image:${e}`);let f=Tr.get(this)||[];for(let p=0;p<f.length;p++){let v=f[p];v.onError&&v.onError(h)}Tr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){l.removeEventListener("load",a,!1),l.removeEventListener("error",c,!1)}return l.addEventListener("load",a,!1),l.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(l.crossOrigin=this.crossOrigin),Ii.add(`image:${e}`,l),r.manager.itemStart(e),l.fetchPriority=this.priority,l.src=e,l}};var Xo=class extends yi{constructor(e){super(e)}load(e,t,n,i){let r=this,o=new Nn,l=new er(this.manager);return l.setPriority(this.priority),l.setCache(this.cache),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setPath(this.path),l.setWithCredentials(r.withCredentials),l.load(e,function(a){let c;try{c=r.parse(a)}catch(u){i!==void 0?i(u):Je(u);return}r._applyTexData(o,c),t&&t(o,c)},n,i),o}createDataTexture(e){let t=new Nn;return this._applyTexData(t,this.parse(e)),t}_applyTexData(e,t){t.image!==void 0?e.image=t.image:t.data!==void 0&&(e.image.width=t.width,e.image.height=t.height,e.image.data=t.data),e.wrapS=t.wrapS!==void 0?t.wrapS:On,e.wrapT=t.wrapT!==void 0?t.wrapT:On,e.magFilter=t.magFilter!==void 0?t.magFilter:Rt,e.minFilter=t.minFilter!==void 0?t.minFilter:Rt,e.anisotropy=t.anisotropy!==void 0?t.anisotropy:1,t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.mipmaps!==void 0&&(e.mipmaps=t.mipmaps,e.minFilter=Zn),t.mipmapCount===1&&(e.minFilter=Rt),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),e.needsUpdate=!0}},tr=class extends yi{constructor(e){super(e)}load(e,t,n,i){let r=new dn,o=new Gl(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(l){r.image=l,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}},nr=class extends Vt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Fe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Qo=class extends nr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Vt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Fe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},eu=new ke,gp=new F,vp=new F,Qr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ne(512,512),this.mapType=Tn,this.map=null,this.mapPass=null,this.matrix=new ke,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Li,this._frameExtents=new Ne(1,1),this._viewportCount=1,this._viewports=[new nt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;gp.setFromMatrixPosition(e.matrixWorld),t.position.copy(gp),vp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(vp),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,i){eu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(eu,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=i?i.z/r.x:1,l=i?i.w/r.y:1,a=i?i.x/r.x:0,c=i?i.y/r.y:0;e.coordinateSystem===Br||e.reversedDepth?t.set(.5*o,0,0,.5*o+a,0,.5*l,0,.5*l+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+a,0,.5*l,0,.5*l+c,0,0,.5,.5,0,0,0,1),t.multiply(eu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ml=new F,gl=new lt,Pi=new F,Yo=class extends Vt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ke,this.projectionMatrix=new ke,this.projectionMatrixInverse=new ke,this.coordinateSystem=ni,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ml,gl,Pi),Pi.x===1&&Pi.y===1&&Pi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ml,gl,Pi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let i=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(ml,gl,Pi),Pi.x===1&&Pi.y===1&&Pi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ml,gl,Pi.set(1,1,1)).invert(),i}clone(){return new this.constructor().copy(this)}},bs=new F,xp=new Ne,Ap=new Ne,$t=class extends Yo{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ys*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(To*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ys*2*Math.atan(Math.tan(To*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){bs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(bs.x,bs.y).multiplyScalar(-e/bs.z),bs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(bs.x,bs.y).multiplyScalar(-e/bs.z)}getViewSize(e,t){return this.getViewBounds(e,xp,Ap),t.subVectors(Ap,xp)}setViewOffset(e,t,n,i,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(To*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let a=o.fullWidth,c=o.fullHeight;r+=o.offsetX*i/a,t-=o.offsetY*n/c,i*=o.width/a,n*=o.height/c}let l=this.filmOffset;l!==0&&(r+=e*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},cu=class extends Qr{constructor(){super(new $t(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Ys*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},qo=class extends nr{constructor(e,t,n=0,i=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Vt.DEFAULT_UP),this.updateMatrix(),this.target=new Vt,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new cu}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},hu=class extends Qr{constructor(){super(new $t(90,1,.5,500)),this.isPointLightShadow=!0}},Jo=class extends nr{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new hu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},ls=class extends Yo{constructor(e=-1,t=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,o=n+e,l=i+t,a=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,l-=u*this.view.offsetY,a=l-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,l,a,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},uu=class extends Qr{constructor(){super(new ls(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},cs=class extends nr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Vt.DEFAULT_UP),this.updateMatrix(),this.target=new Vt,this.shadow=new uu}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var hs=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},us=class extends rt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var tu=new WeakMap,Ko=class extends yi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Ge("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Ge("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Ii.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(c=>{tu.has(o)===!0?(i&&i(tu.get(o)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(c),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);return}let l={};l.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",l.headers=this.requestHeader,l.priority=this.priority,l.cache=this.cache,l.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let a=fetch(e,l).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return Ii.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){i&&i(c),tu.set(a,c),Ii.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Ii.add(`image-bitmap:${e}`,a),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Rr=-90,Cr=1,Yr=class extends Vt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new $t(Rr,Cr,e,t);i.layers=this.layers,this.add(i);let r=new $t(Rr,Cr,e,t);r.layers=this.layers,this.add(r);let o=new $t(Rr,Cr,e,t);o.layers=this.layers,this.add(o);let l=new $t(Rr,Cr,e,t);l.layers=this.layers,this.add(l);let a=new $t(Rr,Cr,e,t);a.layers=this.layers,this.add(a);let c=new $t(Rr,Cr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,o,l,a]=t;for(let c of t)this.remove(c);if(e===ni)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),a.up.set(0,1,0),a.lookAt(0,0,-1);else if(e===Br)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),a.up.set(0,-1,0),a.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,l,a,c,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),v=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(n,0,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,3,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,4,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=x,e.setRenderTarget(n,5,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,f,p),e.xr.enabled=v,n.texture.needsPMREMUpdate=!0}},Wl=class extends $t{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Hu="\\[\\]\\.:\\/",Og=new RegExp("["+Hu+"]","g"),Ou="[^"+Hu+"]",zg="[^"+Hu.replace("\\.","")+"]",kg=/((?:WC+[\/:])*)/.source.replace("WC",Ou),Vg=/(WCOD+)?/.source.replace("WCOD",zg),Gg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ou),Wg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ou),Xg=new RegExp("^"+kg+Vg+Gg+Wg+"$"),Qg=["material","materials","bones","map"],vl=["__proto__","constructor","prototype"],fu=class{constructor(e,t,n){let i=n||Nt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Nt=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Og,"")}static parseTrackName(e){let t=Xg.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);Qg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let l=r[o];if(l.name===t||l.uuid===t)return l;let a=n(l.children);if(a)return a}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ge("PropertyBinding: No target node found for track: "+this.path+".");return}if(vl.includes(n)||vl.includes(t.objectIndex)||vl.includes(i)||vl.includes(r)){Je("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Je("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Je("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Je("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Je("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Je("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Je("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Je("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[i];if(o===void 0){let c=t.nodeName;Je("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let l=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?l=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let a=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){Je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(o[r]===void 0){Je("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}a=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(a=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(a=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[a],this.setValue=this.SetterByBindingTypeAndVersioning[a][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Nt.Composite=fu;Nt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Nt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Nt.prototype.GetterByBindingType=[Nt.prototype._getValue_direct,Nt.prototype._getValue_array,Nt.prototype._getValue_arrayElement,Nt.prototype._getValue_toArray];Nt.prototype.SetterByBindingTypeAndVersioning=[[Nt.prototype._setValue_direct,Nt.prototype._setValue_direct_setNeedsUpdate,Nt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Nt.prototype._setValue_array,Nt.prototype._setValue_array_setNeedsUpdate,Nt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Nt.prototype._setValue_arrayElement,Nt.prototype._setValue_arrayElement_setNeedsUpdate,Nt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Nt.prototype._setValue_fromArray,Nt.prototype._setValue_fromArray_setNeedsUpdate,Nt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var HM=new Float32Array(1);var du=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,i){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,i){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=i,this}};var ts=Yg();function Yg(){let s=new ArrayBuffer(4),e=new Float32Array(s),t=new Uint32Array(s),n=new Uint32Array(512),i=new Uint32Array(512);for(let a=0;a<256;++a){let c=a-127;c<-27?(n[a]=0,n[a|256]=32768,i[a]=24,i[a|256]=24):c<-14?(n[a]=1024>>-c-14,n[a|256]=1024>>-c-14|32768,i[a]=-c-1,i[a|256]=-c-1):c<=15?(n[a]=c+15<<10,n[a|256]=c+15<<10|32768,i[a]=13,i[a|256]=13):c<128?(n[a]=31744,n[a|256]=64512,i[a]=24,i[a|256]=24):(n[a]=31744,n[a|256]=64512,i[a]=13,i[a|256]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),l=new Uint32Array(64);for(let a=1;a<1024;++a){let c=a<<13,u=0;for(;(c&8388608)===0;)c<<=1,u-=8388608;c&=-8388609,u+=947912704,r[a]=c|u}for(let a=1024;a<2048;++a)r[a]=939524096+(a-1024<<13);for(let a=1;a<31;++a)o[a]=a<<23;o[31]=1199570944,o[32]=2147483648;for(let a=33;a<63;++a)o[a]=2147483648+(a-32<<23);o[63]=3347054592;for(let a=1;a<64;++a)a!==32&&(l[a]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:i,mantissaTable:r,exponentTable:o,offsetTable:l}}function qg(s){Math.abs(s)>65504&&Ge("DataUtils.toHalfFloat(): Value out of range."),s=gt(s,-65504,65504),ts.floatView[0]=s;let e=ts.uint32View[0],t=e>>23&511;return ts.baseTable[t]+((e&8388607)>>ts.shiftTable[t])}function Jg(s){let e=s>>10;return ts.uint32View[0]=ts.mantissaTable[ts.offsetTable[e]+(s&1023)]+ts.exponentTable[e],ts.floatView[0]}var Fi=class{static toHalfFloat(e){return qg(e)}static fromHalfFloat(e){return Jg(e)}};function zu(s,e,t,n){let i=Kg(n);switch(t){case Tu:return s*e;case ar:return s*e/i.components*i.byteLength;case Zl:return s*e/i.components*i.byteLength;case Is:return s*e*2/i.components*i.byteLength;case jl:return s*e*2/i.components*i.byteLength;case ia:return s*e*3/i.components*i.byteLength;case kn:return s*e*4/i.components*i.byteLength;case $l:return s*e*4/i.components*i.byteLength;case sa:case ra:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case oa:case aa:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case tc:case ic:return Math.max(s,16)*Math.max(e,8)/4;case ec:case nc:return Math.max(s,8)*Math.max(e,8)/2;case sc:case rc:case ac:case lc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case oc:case la:case cc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case hc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case uc:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case fc:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case dc:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case pc:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case mc:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case gc:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case vc:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case xc:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Ac:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case yc:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Mc:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case _c:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case wc:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Sc:case Ec:case bc:return Math.ceil(s/4)*Math.ceil(e/4)*16;case Tc:case Rc:return Math.ceil(s/4)*Math.ceil(e/4)*8;case ca:case Cc:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Kg(s){switch(s){case Tn:case Su:return{byteLength:1,components:1};case jr:case Eu:case Kt:return{byteLength:2,components:1};case Jl:case Kl:return{byteLength:2,components:4};case jn:case ql:case mn:return{byteLength:4,components:1};case bu:case na:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ge("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function bm(){let s=null,e=!1,t=null,n=null;function i(r,o){n=s.requestAnimationFrame(i),t(r,o)}return{start:function(){e!==!0&&t!==null&&s!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function jg(s){let e=new WeakMap;function t(a,c){let u=a.array,h=a.usage,f=u.byteLength,p=s.createBuffer();s.bindBuffer(c,p),s.bufferData(c,u,h),a.onUploadCallback();let v;if(u instanceof Float32Array)v=s.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)v=s.HALF_FLOAT;else if(u instanceof Uint16Array)v=s.UNSIGNED_SHORT;else if(u instanceof Int16Array)v=s.SHORT;else if(u instanceof Uint32Array)v=s.UNSIGNED_INT;else if(u instanceof Int32Array)v=s.INT;else if(u instanceof Int8Array)v=s.BYTE;else if(u instanceof Uint8Array)v=s.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)v=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:p,type:v,bytesPerElement:u.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,c,u){let h=c.array,f=c.updateRanges;if(s.bindBuffer(u,a),f.length===0)s.bufferSubData(u,0,h);else{f.sort(i);let p=0;for(let v=1;v<f.length;v++){let x=f[p],g=f[v];g.start<=x.start+x.count+1?x.count=Math.max(x.count,g.start+g.count-x.start):(++p,f[p]=g)}f.length=p+1;for(let v=0,x=f.length;v<x;v++){let g=f[v];s.bufferSubData(u,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(a,c){return a.start-c.start}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(s.deleteBuffer(c.buffer),e.delete(a))}function l(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let u=e.get(a);if(u===void 0)e.set(a,t(a,c));else if(u.version<a.version){if(u.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,a,c),u.version=a.version}}return{get:r,remove:o,update:l}}var $g=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ev=`#ifdef USE_ALPHAHASH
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
#endif`,tv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,nv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,iv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,sv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,rv=`#ifdef USE_AOMAP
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
#endif`,ov=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,av=`#ifdef USE_BATCHING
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
#endif`,lv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,cv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,hv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,uv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,fv=`#ifdef USE_IRIDESCENCE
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
#endif`,dv=`#ifdef USE_BUMPMAP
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
#endif`,pv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,mv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,gv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,vv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,xv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Av=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,yv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Mv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,_v=`#define PI 3.141592653589793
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
} // validated`,wv=`vec3 transformedNormal = objectNormal;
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
#endif`,Sv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ev=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,bv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Tv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Rv="gl_FragColor = linearToOutputTexel( gl_FragColor );",Cv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Pv=`#ifdef USE_ENVMAP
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
#endif`,Iv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Dv=`#ifdef USE_ENVMAP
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
#endif`,Bv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Lv=`#ifdef USE_ENVMAP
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
#endif`,Nv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Fv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Uv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Hv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ov=`#ifdef USE_GRADIENTMAP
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
}`,zv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,kv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Vv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Gv=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Wv=`#ifdef USE_ANISOTROPY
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
#endif`,Xv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Qv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Yv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,qv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Jv=`PhysicalMaterial material;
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
#endif`,Kv=`uniform sampler2D dfgLUT;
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
}`,Zv=`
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
#endif`,jv=`#if defined( RE_IndirectDiffuse )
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
#endif`,$v=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ex=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,tx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,nx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ix=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,sx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,rx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ox=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ax=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,lx=`#if defined( USE_POINTS_UV )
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
#endif`,cx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,hx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ux=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,fx=`#if defined( USE_MORPHCOLORS )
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
#endif`,dx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,px=`#ifdef USE_MORPHTARGETS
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
#endif`,mx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,gx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,vx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,xx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ax=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,yx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Mx=`#ifdef USE_NORMALMAP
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
#endif`,_x=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,wx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Sx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ex=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,bx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Tx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Rx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Cx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Px=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ix=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Dx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Bx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Lx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Nx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Fx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ux=`float getShadowMask() {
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
}`,Hx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ox=`#ifdef USE_SKINNING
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
#endif`,zx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,kx=`#ifdef USE_SKINNING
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
#endif`,Vx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Gx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Wx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Xx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Qx=`#ifdef USE_TRANSMISSION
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
#endif`,Yx=`#ifdef USE_TRANSMISSION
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
#endif`,qx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Kx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,jx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,$x=`uniform sampler2D t2D;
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
}`,e1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,t1=`uniform float backgroundBlurriness;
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
}`,n1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,i1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,s1=`#include <common>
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
}`,r1=`#if DEPTH_PACKING == 3200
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
}`,o1=`#define DISTANCE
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
}`,a1=`#define DISTANCE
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
}`,l1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,c1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,h1=`uniform float scale;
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
}`,u1=`uniform vec3 diffuse;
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
}`,f1=`#include <common>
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
}`,d1=`uniform vec3 diffuse;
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
}`,p1=`#define LAMBERT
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
}`,m1=`#define LAMBERT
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
}`,g1=`#define MATCAP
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
}`,v1=`#define MATCAP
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
}`,x1=`#define NORMAL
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
}`,A1=`#define NORMAL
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
}`,y1=`#define PHONG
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
}`,M1=`#define PHONG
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
}`,_1=`#define STANDARD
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
}`,w1=`#define STANDARD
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
}`,S1=`#define TOON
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
}`,E1=`#define TOON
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
}`,b1=`uniform float size;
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
}`,T1=`uniform vec3 diffuse;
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
}`,R1=`#include <common>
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
}`,C1=`uniform vec3 color;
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
}`,P1=`uniform float rotation;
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
}`,I1=`uniform vec3 diffuse;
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
}`,ct={alphahash_fragment:$g,alphahash_pars_fragment:ev,alphamap_fragment:tv,alphamap_pars_fragment:nv,alphatest_fragment:iv,alphatest_pars_fragment:sv,aomap_fragment:rv,aomap_pars_fragment:ov,batching_pars_vertex:av,batching_vertex:lv,begin_vertex:cv,beginnormal_vertex:hv,bsdfs:uv,iridescence_fragment:fv,bumpmap_pars_fragment:dv,clipping_planes_fragment:pv,clipping_planes_pars_fragment:mv,clipping_planes_pars_vertex:gv,clipping_planes_vertex:vv,color_fragment:xv,color_pars_fragment:Av,color_pars_vertex:yv,color_vertex:Mv,common:_v,defaultnormal_vertex:wv,displacementmap_pars_vertex:Sv,displacementmap_vertex:Ev,emissivemap_fragment:bv,emissivemap_pars_fragment:Tv,colorspace_fragment:Rv,colorspace_pars_fragment:Cv,envmap_fragment:Pv,envmap_common_pars_fragment:Iv,envmap_pars_fragment:Dv,envmap_pars_vertex:Bv,envmap_physical_pars_fragment:Wv,envmap_vertex:Lv,fog_vertex:Nv,fog_pars_vertex:Fv,fog_fragment:Uv,fog_pars_fragment:Hv,gradientmap_pars_fragment:Ov,lightmap_pars_fragment:zv,lights_lambert_fragment:kv,lights_lambert_pars_fragment:Vv,lights_pars_begin:Gv,lights_toon_fragment:Xv,lights_toon_pars_fragment:Qv,lights_phong_fragment:Yv,lights_phong_pars_fragment:qv,lights_physical_fragment:Jv,lights_physical_pars_fragment:Kv,lights_fragment_begin:Zv,lights_fragment_maps:jv,lights_fragment_end:$v,lightprobes_pars_fragment:ex,logdepthbuf_fragment:tx,logdepthbuf_pars_fragment:nx,logdepthbuf_pars_vertex:ix,logdepthbuf_vertex:sx,map_fragment:rx,map_pars_fragment:ox,map_particle_fragment:ax,map_particle_pars_fragment:lx,metalnessmap_fragment:cx,metalnessmap_pars_fragment:hx,morphinstance_vertex:ux,morphcolor_vertex:fx,morphnormal_vertex:dx,morphtarget_pars_vertex:px,morphtarget_vertex:mx,normal_fragment_begin:gx,normal_fragment_maps:vx,normal_pars_fragment:xx,normal_pars_vertex:Ax,normal_vertex:yx,normalmap_pars_fragment:Mx,clearcoat_normal_fragment_begin:_x,clearcoat_normal_fragment_maps:wx,clearcoat_pars_fragment:Sx,iridescence_pars_fragment:Ex,opaque_fragment:bx,packing:Tx,premultiplied_alpha_fragment:Rx,project_vertex:Cx,dithering_fragment:Px,dithering_pars_fragment:Ix,roughnessmap_fragment:Dx,roughnessmap_pars_fragment:Bx,shadowmap_pars_fragment:Lx,shadowmap_pars_vertex:Nx,shadowmap_vertex:Fx,shadowmask_pars_fragment:Ux,skinbase_vertex:Hx,skinning_pars_vertex:Ox,skinning_vertex:zx,skinnormal_vertex:kx,specularmap_fragment:Vx,specularmap_pars_fragment:Gx,tonemapping_fragment:Wx,tonemapping_pars_fragment:Xx,transmission_fragment:Qx,transmission_pars_fragment:Yx,uv_pars_fragment:qx,uv_pars_vertex:Jx,uv_vertex:Kx,worldpos_vertex:Zx,background_vert:jx,background_frag:$x,backgroundCube_vert:e1,backgroundCube_frag:t1,cube_vert:n1,cube_frag:i1,depth_vert:s1,depth_frag:r1,distance_vert:o1,distance_frag:a1,equirect_vert:l1,equirect_frag:c1,linedashed_vert:h1,linedashed_frag:u1,meshbasic_vert:f1,meshbasic_frag:d1,meshlambert_vert:p1,meshlambert_frag:m1,meshmatcap_vert:g1,meshmatcap_frag:v1,meshnormal_vert:x1,meshnormal_frag:A1,meshphong_vert:y1,meshphong_frag:M1,meshphysical_vert:_1,meshphysical_frag:w1,meshtoon_vert:S1,meshtoon_frag:E1,points_vert:b1,points_frag:T1,shadow_vert:R1,shadow_frag:C1,sprite_vert:P1,sprite_frag:I1},ma=class extends en{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Ho(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Xr(5,5,5),r=new Gt({name:"CubemapFromEquirect",uniforms:lr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:An,blending:sr});r.uniforms.tEquirect.value=t;let o=new It(i,r),l=t.minFilter;return t.minFilter===Zn&&(t.minFilter=Rt),new Yr(1,10,this).update(e,o),t.minFilter=l,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(r)}},Bc=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Yr(1,10,null),this._boxMesh=new It(new Xr(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===ds||e.mapping===Cs?(this._cubemapMaterial===null&&(this._cubemapMaterial=om(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=rm(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,i),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=om(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=rm(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Lc(s,e,t){return new ma(s,{minFilter:Zn,generateMipmaps:e,type:Kt,colorSpace:vn,depthBuffer:t})}function no(s,e,t){return new Gt({name:s,uniforms:e,vertexShader:ct.cube_vert,fragmentShader:t,side:An,blending:sr,depthTest:!1,depthWrite:!1})}function rm(s){return no(s+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function om(s){return no(s+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var D1=256,am=256,B1=512,Gu=class{constructor(e){this._cubeMapGenerator=new Bc(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let i=t*9-1,r=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,o=Math.min(Math.max(fa(6/r),16),D1),l=Math.min(2*o,am),a=2/l,c=2/o,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-a*a/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=Lc(o,!1,!1),n.texture.minFilter=Rt);let h=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=L1());let f=this._blurMaterial.uniforms;return f.envMap.value=h.texture,f.falloff.value=-.5/(u*u),f.level.value=Math.log2(h.width/l),f.sourceSize.value=l,f.radius.value=o>16?Math.ceil(4*u/a):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,i=e.mapping===ds||e.mapping===Cs?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(fa(i),am),B1);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Lc(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function L1(){return no("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ie={common:{diffuse:{value:new Fe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new tt}},envmap:{envMap:{value:null},envMapRotation:{value:new tt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new tt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new tt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new tt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new tt},normalScale:{value:new Ne(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new tt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new tt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new tt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new tt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Fe(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Fe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0},uvTransform:{value:new tt}},sprite:{diffuse:{value:new Fe(16777215)},opacity:{value:1},center:{value:new Ne(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}}},Vi={basic:{uniforms:Rn([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.fog]),vertexShader:ct.meshbasic_vert,fragmentShader:ct.meshbasic_frag},lambert:{uniforms:Rn([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,Ie.lights,{emissive:{value:new Fe(0)},envMapIntensity:{value:1}}]),vertexShader:ct.meshlambert_vert,fragmentShader:ct.meshlambert_frag},phong:{uniforms:Rn([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,Ie.lights,{emissive:{value:new Fe(0)},specular:{value:new Fe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ct.meshphong_vert,fragmentShader:ct.meshphong_frag},standard:{uniforms:Rn([Ie.common,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.roughnessmap,Ie.metalnessmap,Ie.fog,Ie.lights,{emissive:{value:new Fe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag},toon:{uniforms:Rn([Ie.common,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.gradientmap,Ie.fog,Ie.lights,{emissive:{value:new Fe(0)}}]),vertexShader:ct.meshtoon_vert,fragmentShader:ct.meshtoon_frag},matcap:{uniforms:Rn([Ie.common,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,{matcap:{value:null}}]),vertexShader:ct.meshmatcap_vert,fragmentShader:ct.meshmatcap_frag},points:{uniforms:Rn([Ie.points,Ie.fog]),vertexShader:ct.points_vert,fragmentShader:ct.points_frag},dashed:{uniforms:Rn([Ie.common,Ie.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ct.linedashed_vert,fragmentShader:ct.linedashed_frag},depth:{uniforms:Rn([Ie.common,Ie.displacementmap]),vertexShader:ct.depth_vert,fragmentShader:ct.depth_frag},normal:{uniforms:Rn([Ie.common,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,{opacity:{value:1}}]),vertexShader:ct.meshnormal_vert,fragmentShader:ct.meshnormal_frag},sprite:{uniforms:Rn([Ie.sprite,Ie.fog]),vertexShader:ct.sprite_vert,fragmentShader:ct.sprite_frag},background:{uniforms:{uvTransform:{value:new tt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ct.background_vert,fragmentShader:ct.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new tt}},vertexShader:ct.backgroundCube_vert,fragmentShader:ct.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ct.cube_vert,fragmentShader:ct.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ct.equirect_vert,fragmentShader:ct.equirect_frag},distance:{uniforms:Rn([Ie.common,Ie.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ct.distance_vert,fragmentShader:ct.distance_frag},shadow:{uniforms:Rn([Ie.lights,Ie.fog,{color:{value:new Fe(0)},opacity:{value:1}}]),vertexShader:ct.shadow_vert,fragmentShader:ct.shadow_frag}};Vi.physical={uniforms:Rn([Vi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new tt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new tt},clearcoatNormalScale:{value:new Ne(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new tt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new tt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new tt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new tt},sheen:{value:0},sheenColor:{value:new Fe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new tt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new tt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new tt},transmissionSamplerSize:{value:new Ne},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new tt},attenuationDistance:{value:0},attenuationColor:{value:new Fe(0)},specularColor:{value:new Fe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new tt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new tt},anisotropyVector:{value:new Ne},anisotropyMap:{value:null},anisotropyMapTransform:{value:new tt}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag};var Ic={r:0,b:0,g:0},N1=new ke,Tm=new tt;Tm.set(-1,0,0,0,1,0,0,0,1);function F1(s,e,t,n,i,r){let o=new Fe(0),l=i===!0?0:1,a,c,u=null,h=0,f=null,p=new WeakMap,v=null;function x(T){let w=T.isScene===!0?T.background:null;if(w&&w.isTexture){let d=w.mapping;(d===ds||d===Cs||d===Ps||d===ea)&&T.backgroundBlurriness>0&&w.isPMREMTexture===!1?w=g(T):w=e.get(w)}return w}function g(T){let w=T.background,d=p.get(T);d===void 0&&(d={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){d.texture.removeEventListener("dispose",d.onTextureDispose),d.texture=null,d.renderTarget.dispose(),d.renderTarget=null}},p.set(T,d));let y=T.backgroundBlurriness;if(d.texture!==w||d.version!==w.pmremVersion||d.blurriness!==y){let I=w.image;if(!(I&&(w.isCubeTexture===!0?I.length===6&&I.includes(void 0)===!1:I.height>0)))return null;v===null&&(v=new Gu(s)),d.renderTarget=v.fromTexture(w,y,d.renderTarget),d.texture!==w&&(d.texture!==null&&d.texture.removeEventListener("dispose",d.onTextureDispose),w.addEventListener("dispose",d.onTextureDispose),d.texture=w),d.version=w.pmremVersion,d.blurriness=y}return d.renderTarget.texture}function m(T){let w=!1,d=x(T);d===null?R(o,l):d&&d.isColor&&(R(d,1),w=!0);let y=s.xr.getEnvironmentBlendMode();y==="additive"?t.buffers.color.setClear(0,0,0,1,r):y==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(s.autoClear||w)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function M(T,w){let d=x(w);d&&d.isCubeTexture?(c===void 0&&(c=new It(new Xr(1,1,1),new Gt({name:"BackgroundCubeMaterial",uniforms:lr(Vi.backgroundCube.uniforms),vertexShader:Vi.backgroundCube.vertexShader,fragmentShader:Vi.backgroundCube.fragmentShader,side:An,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(y,I,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=d,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(N1.makeRotationFromEuler(w.backgroundRotation)).transpose(),d.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Tm),c.material.toneMapped=mt.getTransfer(d.colorSpace)!==Ct,(u!==d||h!==d.version||f!==s.toneMapping)&&(c.material.needsUpdate=!0,u=d,h=d.version,f=s.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null)):d&&d.isTexture&&(a===void 0&&(a=new It(new is(2,2),new Gt({name:"BackgroundMaterial",uniforms:lr(Vi.background.uniforms),vertexShader:Vi.background.vertexShader,fragmentShader:Vi.background.fragmentShader,side:Ui,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),a.geometry.deleteAttribute("normal"),Object.defineProperty(a.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(a)),a.material.uniforms.t2D.value=d,a.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,a.material.toneMapped=mt.getTransfer(d.colorSpace)!==Ct,d.matrixAutoUpdate===!0&&d.updateMatrix(),a.material.uniforms.uvTransform.value.copy(d.matrix),(u!==d||h!==d.version||f!==s.toneMapping)&&(a.material.needsUpdate=!0,u=d,h=d.version,f=s.toneMapping),a.layers.enableAll(),T.unshift(a,a.geometry,a.material,0,0,null))}function R(T,w){T.getRGB(Ic,Uu(s)),t.buffers.color.setClear(Ic.r,Ic.g,Ic.b,w,r)}function _(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),a!==void 0&&(a.geometry.dispose(),a.material.dispose(),a=void 0),p=new WeakMap,v!==null&&(v.dispose(),v=null)}return{getClearColor:function(){return o},setClearColor:function(T,w=1){o.set(T),l=w,R(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(T){l=T,R(o,l)},render:m,addToRenderList:M,dispose:_}}function U1(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=f(null),r=i,o=!1;function l(L,H,D,U,z){let W=!1,G=h(L,U,D,H);r!==G&&(r=G,c(r.object)),W=p(L,U,D,z),W&&v(L,U,D,z),z!==null&&e.update(z,s.ELEMENT_ARRAY_BUFFER),(W||o)&&(o=!1,_(L,H,D,U),z!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(z).buffer))}function a(){return s.createVertexArray()}function c(L){return s.bindVertexArray(L)}function u(L){return s.deleteVertexArray(L)}function h(L,H,D,U){let z=U.wireframe===!0,W=n[H.id];W===void 0&&(W={},n[H.id]=W);let G=L.isInstancedMesh===!0?L.id:0,ie=W[G];ie===void 0&&(ie={},W[G]=ie);let X=ie[D.id];X===void 0&&(X={},ie[D.id]=X);let K=X[z];return K===void 0&&(K=f(a()),X[z]=K),K}function f(L){let H=[],D=[],U=[];for(let z=0;z<t;z++)H[z]=0,D[z]=0,U[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:H,enabledAttributes:D,attributeDivisors:U,object:L,attributes:{},index:null}}function p(L,H,D,U){let z=r.attributes,W=H.attributes,G=0,ie=D.getAttributes();for(let X in ie)if(ie[X].location>=0){let ce=z[X],pe=W[X];if(pe===void 0&&(X==="instanceMatrix"&&L.instanceMatrix&&(pe=L.instanceMatrix),X==="instanceColor"&&L.instanceColor&&(pe=L.instanceColor)),ce===void 0||ce.attribute!==pe||pe&&ce.data!==pe.data)return!0;G++}return r.attributesNum!==G||r.index!==U}function v(L,H,D,U){let z={},W=H.attributes,G=0,ie=D.getAttributes();for(let X in ie)if(ie[X].location>=0){let ce=W[X];ce===void 0&&(X==="instanceMatrix"&&L.instanceMatrix&&(ce=L.instanceMatrix),X==="instanceColor"&&L.instanceColor&&(ce=L.instanceColor));let pe={};pe.attribute=ce,ce&&ce.data&&(pe.data=ce.data),z[X]=pe,G++}r.attributes=z,r.attributesNum=G,r.index=U}function x(){let L=r.newAttributes;for(let H=0,D=L.length;H<D;H++)L[H]=0}function g(L){m(L,0)}function m(L,H){let D=r.newAttributes,U=r.enabledAttributes,z=r.attributeDivisors;D[L]=1,U[L]===0&&(s.enableVertexAttribArray(L),U[L]=1),z[L]!==H&&(s.vertexAttribDivisor(L,H),z[L]=H)}function M(){let L=r.newAttributes,H=r.enabledAttributes;for(let D=0,U=H.length;D<U;D++)H[D]!==L[D]&&(s.disableVertexAttribArray(D),H[D]=0)}function R(L,H,D,U,z,W,G){G===!0?s.vertexAttribIPointer(L,H,D,z,W):s.vertexAttribPointer(L,H,D,U,z,W)}function _(L,H,D,U){x();let z=U.attributes,W=D.getAttributes(),G=H.defaultAttributeValues;for(let ie in W){let X=W[ie];if(X.location>=0){let K=z[ie];if(K===void 0&&(ie==="instanceMatrix"&&L.instanceMatrix&&(K=L.instanceMatrix),ie==="instanceColor"&&L.instanceColor&&(K=L.instanceColor)),K!==void 0){let ce=K.normalized,pe=K.itemSize,Pe=e.get(K);if(Pe===void 0)continue;let Z=Pe.buffer,ve=Pe.type,be=Pe.bytesPerElement,Le=ve===s.INT||ve===s.UNSIGNED_INT||K.gpuType===ql;if(K.isInterleavedBufferAttribute){let Me=K.data,Qe=Me.isInterleavedBuffer===!0?Me.stride:Me.itemSize,ae=K.offset;if(Me.isInstancedInterleavedBuffer||Me.isInstancedBufferAttribute){for(let re=0;re<X.locationSize;re++)m(X.location+re,Me.meshPerAttribute);L.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=Me.meshPerAttribute*Me.count)}else for(let re=0;re<X.locationSize;re++)g(X.location+re);s.bindBuffer(s.ARRAY_BUFFER,Z);for(let re=0;re<X.locationSize;re++)R(X.location+re,pe/X.locationSize,ve,ce,Qe*be,(ae+pe/X.locationSize*re)*be,Le)}else{if(K.isInstancedBufferAttribute){for(let Me=0;Me<X.locationSize;Me++)m(X.location+Me,K.meshPerAttribute);L.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let Me=0;Me<X.locationSize;Me++)g(X.location+Me);s.bindBuffer(s.ARRAY_BUFFER,Z);for(let Me=0;Me<X.locationSize;Me++)R(X.location+Me,pe/X.locationSize,ve,ce,pe*be,pe/X.locationSize*Me*be,Le)}}else if(G!==void 0){let ce=G[ie];if(ce!==void 0)switch(ce.length){case 2:s.vertexAttrib2fv(X.location,ce);break;case 3:s.vertexAttrib3fv(X.location,ce);break;case 4:s.vertexAttrib4fv(X.location,ce);break;default:s.vertexAttrib1fv(X.location,ce)}}}}M()}function T(){I();for(let L in n){let H=n[L];for(let D in H){let U=H[D];for(let z in U){let W=U[z];for(let G in W)u(W[G].object),delete W[G];delete U[z]}}delete n[L]}}function w(L){if(n[L.id]===void 0)return;let H=n[L.id];for(let D in H){let U=H[D];for(let z in U){let W=U[z];for(let G in W)u(W[G].object),delete W[G];delete U[z]}}delete n[L.id]}function d(L){for(let H in n){let D=n[H];for(let U in D){let z=D[U];if(z[L.id]===void 0)continue;let W=z[L.id];for(let G in W)u(W[G].object),delete W[G];delete z[L.id]}}}function y(L){for(let H in n){let D=n[H],U=L.isInstancedMesh===!0?L.id:0,z=D[U];if(z!==void 0){for(let W in z){let G=z[W];for(let ie in G)u(G[ie].object),delete G[ie];delete z[W]}delete D[U],Object.keys(D).length===0&&delete n[H]}}}function I(){P(),o=!0,r!==i&&(r=i,c(r.object))}function P(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:l,reset:I,resetDefaultState:P,dispose:T,releaseStatesOfGeometry:w,releaseStatesOfObject:y,releaseStatesOfProgram:d,initAttributes:x,enableAttribute:g,disableUnusedAttributes:M}}function H1(s,e,t){let n;function i(a){n=a}function r(a,c){s.drawArrays(n,a,c),t.update(c,n,1)}function o(a,c,u){u!==0&&(s.drawArraysInstanced(n,a,c,u),t.update(c,n,u))}function l(a,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,a,0,c,0,u);let f=0;for(let p=0;p<u;p++)f+=c[p];t.update(f,n,1)}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=l}function O1(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let d=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(d.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(d){return!(d!==kn&&n.convert(d)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(d){let y=d===Kt&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(d!==Tn&&d!==mn&&!y&&n.convert(d)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function a(d){if(d==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";d="mediump"}return d==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=a(c);u!==c&&(Ge("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&Ge("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&Ge("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),v=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),M=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),R=s.getParameter(s.MAX_VARYING_VECTORS),_=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),T=s.getParameter(s.MAX_SAMPLES),w=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:a,textureFormatReadable:o,textureTypeReadable:l,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:h,maxTextures:p,maxVertexTextures:v,maxTextureSize:x,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:M,maxVaryings:R,maxFragmentUniforms:_,maxSamples:T,samples:w}}function z1(s){let e=this,t=null,n=0,i=!1,r=!1,o=new Qn,l=new tt,a={value:null,needsUpdate:!1};this.uniform=a,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let p=h.length!==0||f||n!==0||i;return i=f,n=h.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,p){let v=h.clippingPlanes,x=h.clipIntersection,g=h.clipShadows,m=s.get(h);if(!i||v===null||v.length===0||r&&!g)r?u(null):c();else{let M=r?0:n,R=M*4,_=m.clippingState||null;a.value=_,_=u(v,f,R,p);for(let T=0;T!==R;++T)_[T]=t[T];m.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=M}};function c(){a.value!==t&&(a.value=t,a.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,f,p,v){let x=h!==null?h.length:0,g=null;if(x!==0){if(g=a.value,v!==!0||g===null){let m=p+x*4,M=f.matrixWorldInverse;l.getNormalMatrix(M),(g===null||g.length<m)&&(g=new Float32Array(m));for(let R=0,_=p;R!==x;++R,_+=4)o.copy(h[R]).applyMatrix4(M,l),o.normal.toArray(g,_),g[_+3]=o.constant}a.value=g,a.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}var lm=256,k1=3,V1=20,Rm=256,Cm=16,G1=3,W1=new F,X1=new Fe,Nc=class s{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Bc(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,i=100,r={}){let{size:o=256,position:l=W1}=r,a=this._renderer;this._setSize(o);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let h=a.autoClear,f=a.autoClearColor,p=a.autoClearDepth,v=a.autoClearStencil,x=e.background;a.autoClear=!0,a.autoClearColor=!0,a.autoClearDepth=!0,a.autoClearStencil=!0,x===null&&(e.background=a.getClearColor(X1));let g=new Yr(n,i,u);return g.position.copy(l),g.update(a,e),a.autoClear=h,a.autoClearColor=f,a.autoClearDepth=p,a.autoClearStencil=v,e.background=x,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(lm,fa(e))}_fromTexture(e,t){e.mapping===ds||e.mapping===Cs?this._setSize(e.image.length===0?lm:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Lc(e,!1,!1),n=Math.log2(e)-k1;for(let i=0;i<=n;i++)t.texture.mipmaps.push({width:e>>i,height:e>>i});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Lc(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Q1(),this._integrationMaterial=Y1());let t=this._cubeSize,n=e.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Cm);for(let o=0;o<=n;o++){let l=s.lodToRoughness(o,n);if(o>n-G1)r.roughness.value=l,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let a=l>0?Math.log2(t)+.5*Math.log2(6/(Rm*Math.pow(l,4)))+.5:0;i.roughness.value=l,i.lodBias.value=a,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=q1());let n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),i.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function Q1(){return no("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Rm}u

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
	`)}function Y1(){return no("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Cm}},`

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
	`)}function q1(){return no("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${V1}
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
	`)}function J1(s){let e=new WeakMap,t=new WeakMap,n=null;function i(f,p=!1){return f==null?null:p?o(f):r(f)}function r(f){if(f&&f.isTexture){let p=f.mapping;if(p===Ps||p===ea)if(e.has(f)){let v=e.get(f).texture;return l(v,f.mapping)}else{let v=f.image;if(v&&v.height>0){let x=new ma(v.height);return x.fromEquirectangularTexture(s,f),e.set(f,x),f.addEventListener("dispose",c),l(x.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let p=f.mapping,v=p===Ps||p===ea,x=p===ds||p===Cs;if(v||x){let g=t.get(f),m=g!==void 0?g.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==m)return n===null&&(n=new Nc(s)),g=v?n.fromEquirectangular(f,g):n.fromCubemap(f,g),g.texture.pmremVersion=f.pmremVersion,t.set(f,g),g.texture;if(g!==void 0)return g.texture;{let M=f.image;return v&&M&&M.height>0||x&&M&&a(M)?(n===null&&(n=new Nc(s)),g=v?n.fromEquirectangular(f):n.fromCubemap(f),g.texture.pmremVersion=f.pmremVersion,t.set(f,g),f.addEventListener("dispose",u),g.texture):null}}}return f}function l(f,p){return p===Ps?f.mapping=ds:p===ea&&(f.mapping=Cs),f}function a(f){let p=0,v=6;for(let x=0;x<v;x++)f[x]!==void 0&&p++;return p===v}function c(f){let p=f.target;p.removeEventListener("dispose",c);let v=e.get(p);v!==void 0&&(e.delete(p),v.dispose())}function u(f){let p=f.target;p.removeEventListener("dispose",u);let v=t.get(p);v!==void 0&&(t.delete(p),v.dispose())}function h(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:h}}function K1(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i=s.getExtension(n);return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&ii("WebGLRenderer: "+n+" extension not supported."),i}}}function Z1(s,e,t,n){let i={},r=new WeakMap,o=new FinalizationRegistry(v=>delete i[v]);function l(v){a(v.target)}function a(v){v.index!==null&&e.remove(v.index);for(let g in v.attributes)e.remove(v.attributes[g]);v.removeEventListener("dispose",l),delete i[v.id],o.unregister(v);let x=r.get(v);x&&(e.remove(x),r.delete(v)),n.releaseStatesOfGeometry(v),v.isInstancedBufferGeometry===!0&&delete v._maxInstanceCount,t.memory.geometries--}function c(v,x){return i[x.id]!==void 0||(x.addEventListener("dispose",l),i[x.id]=new WeakRef(x),o.register(x,x.id,x),t.memory.geometries++),x}function u(v){let x=v.attributes;for(let g in x)e.update(x[g],s.ARRAY_BUFFER)}function h(v){let x=v.index,g=v.attributes.position,m=0;if(g===void 0)return;let M=x!==null?x.count:g.count-1,R=g.count>=65535?Or:Hr,_=new R(Math.ceil(M/3)*6,1),T=_.array;if(x!==null){let d=x.array;m=x.version;for(let y=0,I=0;y<M;y+=3){let P=d[y+0],L=d[y+1],H=d[y+2];T[I++]=P,T[I++]=L,T[I++]=L,T[I++]=H,T[I++]=H,T[I++]=P}}else{m=g.version;for(let d=0,y=0;d<M;d+=3){let I=d+0,P=d+1,L=d+2;T[y++]=I,T[y++]=P,T[y++]=P,T[y++]=L,T[y++]=L,T[y++]=I}}_.version=m;let w=r.get(v);w&&e.remove(w),r.set(v,_)}function f(v){let x=r.get(v);if(x){let g=v.index;g!==null&&x.version<g.version&&h(v)}else h(v);return r.get(v)}function p(){for(let v in i){let x=i[v].deref();x!==void 0&&a(x)}}return{get:c,update:u,getWireframeAttribute:f,dispose:p}}function j1(s,e,t){let n;function i(h){n=h}let r,o;function l(h){r=h.type,o=h.bytesPerElement}function a(h,f){s.drawElements(n,f,r,h*o),t.update(f,n,1)}function c(h,f,p){p!==0&&(s.drawElementsInstanced(n,f,r,h*o,p),t.update(f,n,p))}function u(h,f,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,h,0,p);let x=0;for(let g=0;g<p;g++)x+=f[g];t.update(x,n,1)}this.setMode=i,this.setIndex=l,this.render=a,this.renderInstances=c,this.renderMultiDraw=u}function $1(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,l){switch(t.calls++,o){case s.TRIANGLES:t.triangles+=l*(r/3);break;case s.LINES:t.lines+=l*(r/2);break;case s.LINE_STRIP:t.lines+=l*(r-1);break;case s.LINE_LOOP:t.lines+=l*r;break;case s.POINTS:t.points+=l*r;break;default:Je("WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function eA(s,e,t){let n=new WeakMap,i=new nt;function r(o,l,a){let c=o.morphTargetInfluences,u=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,h=u!==void 0?u.length:0,f=n.get(l);if(f===void 0||f.count!==h){let I=function(){d.dispose(),n.delete(l),l.removeEventListener("dispose",I)};f!==void 0&&f.texture.dispose();let p=l.morphAttributes.position!==void 0,v=l.morphAttributes.normal!==void 0,x=l.morphAttributes.color!==void 0,g=l.morphAttributes.position||[],m=l.morphAttributes.normal||[],M=l.morphAttributes.color||[],R=0;p===!0&&(R=1),v===!0&&(R=2),x===!0&&(R=3);let _=l.attributes.position.count*R,T=1;_>e.maxTextureSize&&(T=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let w=new Float32Array(_*T*4*h),d=new Io(w,_,T,h);d.type=mn,d.needsUpdate=!0;let y=R*4;for(let P=0;P<h;P++){let L=g[P],H=m[P],D=M[P],U=_*T*4*P;for(let z=0;z<L.count;z++){let W=z*y;p===!0&&(i.fromBufferAttribute(L,z),w[U+W+0]=i.x,w[U+W+1]=i.y,w[U+W+2]=i.z,w[U+W+3]=0),v===!0&&(i.fromBufferAttribute(H,z),w[U+W+4]=i.x,w[U+W+5]=i.y,w[U+W+6]=i.z,w[U+W+7]=0),x===!0&&(i.fromBufferAttribute(D,z),w[U+W+8]=i.x,w[U+W+9]=i.y,w[U+W+10]=i.z,w[U+W+11]=D.itemSize===4?i.w:1)}}f={count:h,texture:d,size:new Ne(_,T)},n.set(l,f),l.addEventListener("dispose",I)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)a.getUniforms().setValue(s,"morphTexture",o.morphTexture,t);else{let p=0;for(let x=0;x<c.length;x++)p+=c[x];let v=l.morphTargetsRelative?1:1-p;a.getUniforms().setValue(s,"morphTargetBaseInfluence",v),a.getUniforms().setValue(s,"morphTargetInfluences",c)}a.getUniforms().setValue(s,"morphTargetsTexture",f.texture,t),a.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:r}}function tA(s,e,t,n,i){let r=new WeakMap;function o(c){let u=i.render.frame,h=c.geometry,f=e.get(c,h);if(r.get(f)!==u&&(e.update(f),r.set(f,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),r.get(c)!==u&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==u&&(p.update(),r.set(p,u))}return f}function l(){r=new WeakMap}function a(c){let u=c.target;u.removeEventListener("dispose",a),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:l}}var nA={[vu]:"LINEAR_TONE_MAPPING",[xu]:"REINHARD_TONE_MAPPING",[Au]:"CINEON_TONE_MAPPING",[$o]:"ACES_FILMIC_TONE_MAPPING",[Mu]:"AGX_TONE_MAPPING",[_u]:"NEUTRAL_TONE_MAPPING",[yu]:"CUSTOM_TONE_MAPPING"};function iA(s,e,t,n,i,r){let o=new en(e,t,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,a=null,c=null,u=new rt;u.setAttribute("position",new Xe([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Xe([0,2,0,0,2,0],2));let h=new Ll({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new It(u,h),p=new ls(-1,1,1,-1,0,1),v=null,x=null,g=!1,m,M=null,R=[],_=!1,T=performance.now();this.setSize=function(w,d){o.setSize(w,d),l!==null&&l.setSize(w,d),a!==null&&a.setSize(w,d);for(let y=0;y<R.length;y++){let I=R[y];I.setSize&&I.setSize(w,d)}},this.setEffects=function(w){R=w,_=R.length>0&&R[0].isRenderPass===!0;let d=o.width,y=o.height;R.length>0&&l===null&&(l=new en(d,y,{type:Kt,depthBuffer:!1,stencilBuffer:!1}),a=new en(d,y,{type:Kt,depthBuffer:!1,stencilBuffer:!1}));let I=i===!0&&R.some(P=>P.needsDepthTexture===!0);I!==(o.depthTexture!==null)&&(I===!0&&c===null&&(c=new Ai(d,y),r===!0&&(c.format=Oi,c.type=or)),o.dispose(),o.depthTexture=I?c:null,o.resolveDepthBuffer=I,o.storeMultisampledDepthBuffer=I);for(let P=0;P<R.length;P++){let L=R[P];L.setSize&&L.setSize(d,y),I&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(c)}},this.begin=function(w,d){if(g||w.toneMapping===Hi&&R.length===0)return!1;if(M=d,d!==null){let y=d.width,I=d.height;(o.width!==y||o.height!==I)&&this.setSize(y,I)}return _===!1&&w.setRenderTarget(o),m=w.toneMapping,w.toneMapping=Hi,!0},this.hasRenderPass=function(){return _},this.end=function(w){w.toneMapping=m,g=!0;let d=performance.now(),y=(d-T)/1e3;T=d;let I=o,P=l;for(let L=0;L<R.length;L++){let H=R[L];H.enabled!==!1&&(H.render(w,P,I,y),H.needsSwap!==!1&&(I=P,P=P===l?a:l))}if(v!==w.outputColorSpace||x!==w.toneMapping){v=w.outputColorSpace,x=w.toneMapping,h.defines={},mt.getTransfer(v)===Ct&&(h.defines.SRGB_TRANSFER="");let L=nA[x];L&&(h.defines[L]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=I.texture,w.setRenderTarget(M),w.render(f,p),M=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),l!==null&&l.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),u.dispose(),h.dispose()}}var Pm=new dn,Im=new Ai(1,1),Dm=new Oo(1),Bm=new Io,Lm=new Cl,Nm=new Ho,cm=[],hm=[],um=new Float32Array(16),fm=new Float32Array(9),dm=new Float32Array(4);function io(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=cm[i];if(r===void 0&&(r=new Float32Array(i),cm[i]=r),e!==0){n.toArray(r,0);for(let o=1,l=0;o!==e;++o)l+=t,s[o].toArray(r,l)}return r}function ln(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function cn(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function Uc(s,e){let t=hm[e];t===void 0&&(t=new Int32Array(e),hm[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function sA(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function rA(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ln(t,e))return;s.uniform2fv(this.addr,e),cn(t,e)}}function oA(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(ln(t,e))return;s.uniform3fv(this.addr,e),cn(t,e)}}function aA(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ln(t,e))return;s.uniform4fv(this.addr,e),cn(t,e)}}function lA(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(ln(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),cn(t,e)}else{if(ln(t,n))return;dm.set(n),s.uniformMatrix2fv(this.addr,!1,dm),cn(t,n)}}function cA(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(ln(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),cn(t,e)}else{if(ln(t,n))return;fm.set(n),s.uniformMatrix3fv(this.addr,!1,fm),cn(t,n)}}function hA(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(ln(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),cn(t,e)}else{if(ln(t,n))return;um.set(n),s.uniformMatrix4fv(this.addr,!1,um),cn(t,n)}}function uA(s,e){let t=this.cache;e=Number(e),t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function fA(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ln(t,e))return;s.uniform2iv(this.addr,e),cn(t,e)}}function dA(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ln(t,e))return;s.uniform3iv(this.addr,e),cn(t,e)}}function pA(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ln(t,e))return;s.uniform4iv(this.addr,e),cn(t,e)}}function mA(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function gA(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ln(t,e))return;s.uniform2uiv(this.addr,e),cn(t,e)}}function vA(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ln(t,e))return;s.uniform3uiv(this.addr,e),cn(t,e)}}function xA(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ln(t,e))return;s.uniform4uiv(this.addr,e),cn(t,e)}}function Hc(s){return s.version===0&&(s.compareFunction=Iu,s.needsUpdate=!0),s}function AA(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=Hc(Im):r=Pm,t.setTexture2D(e||r,i)}function yA(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Lm,i)}function MA(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=Hc(Dm):r=Nm,t.setTextureCube(e||r,i)}function _A(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Bm,i)}function wA(s){switch(s){case 5126:return sA;case 35664:return rA;case 35665:return oA;case 35666:return aA;case 35674:return lA;case 35675:return cA;case 35676:return hA;case 5124:case 35670:return uA;case 35667:case 35671:return fA;case 35668:case 35672:return dA;case 35669:case 35673:return pA;case 5125:return mA;case 36294:return gA;case 36295:return vA;case 36296:return xA;case 35678:case 36198:case 36298:case 36306:case 35682:return AA;case 35679:case 36299:case 36307:return yA;case 35680:case 36300:case 36308:case 36293:return MA;case 36289:case 36303:case 36311:case 36292:return _A}}function SA(s,e){s.uniform1fv(this.addr,e)}function EA(s,e){let t=io(e,this.size,2);s.uniform2fv(this.addr,t)}function bA(s,e){let t=io(e,this.size,3);s.uniform3fv(this.addr,t)}function TA(s,e){let t=io(e,this.size,4);s.uniform4fv(this.addr,t)}function RA(s,e){let t=io(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function CA(s,e){let t=io(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function PA(s,e){let t=io(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function IA(s,e){s.uniform1iv(this.addr,e)}function DA(s,e){s.uniform2iv(this.addr,e)}function BA(s,e){s.uniform3iv(this.addr,e)}function LA(s,e){s.uniform4iv(this.addr,e)}function NA(s,e){s.uniform1uiv(this.addr,e)}function FA(s,e){s.uniform2uiv(this.addr,e)}function UA(s,e){s.uniform3uiv(this.addr,e)}function HA(s,e){s.uniform4uiv(this.addr,e)}function OA(s,e,t){let n=this.cache,i=e.length,r=Uc(t,i);ln(n,r)||(s.uniform1iv(this.addr,r),cn(n,r));let o;this.type===s.SAMPLER_2D_SHADOW?o=Hc(Im):o=Pm;for(let l=0;l!==i;++l)t.setTexture2D(e[l]||o,r[l])}function zA(s,e,t){let n=this.cache,i=e.length,r=Uc(t,i);ln(n,r)||(s.uniform1iv(this.addr,r),cn(n,r));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||Lm,r[o])}function kA(s,e,t){let n=this.cache,i=e.length,r=Uc(t,i);ln(n,r)||(s.uniform1iv(this.addr,r),cn(n,r));let o;this.type===s.SAMPLER_CUBE_SHADOW?o=Hc(Dm):o=Nm;for(let l=0;l!==i;++l)t.setTextureCube(e[l]||o,r[l])}function VA(s,e,t){let n=this.cache,i=e.length,r=Uc(t,i);ln(n,r)||(s.uniform1iv(this.addr,r),cn(n,r));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||Bm,r[o])}function GA(s){switch(s){case 5126:return SA;case 35664:return EA;case 35665:return bA;case 35666:return TA;case 35674:return RA;case 35675:return CA;case 35676:return PA;case 5124:case 35670:return IA;case 35667:case 35671:return DA;case 35668:case 35672:return BA;case 35669:case 35673:return LA;case 5125:return NA;case 36294:return FA;case 36295:return UA;case 36296:return HA;case 35678:case 36198:case 36298:case 36306:case 35682:return OA;case 35679:case 36299:case 36307:return zA;case 35680:case 36300:case 36308:case 36293:return kA;case 36289:case 36303:case 36311:case 36292:return VA}}var Wu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=wA(t.type)}},Xu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=GA(t.type)}},Qu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let l=i[r];l.setValue(e,t[l.id],n)}}},ku=/(\w+)(\])?(\[|\.)?/g;function pm(s,e){s.seq.push(e),s.map[e.id]=e}function WA(s,e,t){let n=s.name,i=n.length;for(ku.lastIndex=0;;){let r=ku.exec(n),o=ku.lastIndex,l=r[1],a=r[2]==="]",c=r[3];if(a&&(l=l|0),c===void 0||c==="["&&o+2===i){pm(t,c===void 0?new Wu(l,s,e):new Xu(l,s,e));break}else{let h=t.map[l];h===void 0&&(h=new Qu(l),pm(t,h)),t=h}}}var to=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let l=e.getActiveUniform(t,o),a=e.getUniformLocation(t,l.name);WA(l,a,this)}let i=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?i.push(o):r.push(o);i.length>0&&(this.seq=i.concat(r))}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,o=t.length;r!==o;++r){let l=t[r],a=n[l.id];a.needsUpdate!==!1&&l.setValue(e,a.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let o=e[i];o.id in t&&n.push(o)}return n}};function mm(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var XA=37297,QA=0;function YA(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=i;o<r;o++){let l=o+1;n.push(`${l===e?">":" "} ${l}: ${t[o]}`)}return n.join(`
`)}var gm=new tt;function qA(s){mt._getMatrix(gm,mt.workingColorSpace,s);let e=`mat3( ${gm.elements.map(t=>t.toFixed(4))} )`;switch(mt.getTransfer(s)){case Co:return[e,"LinearTransferOETF"];case Ct:return[e,"sRGBTransferOETF"];default:return Ge("WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function vm(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let l=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+YA(s.getShaderSource(e),l)}else return r}function JA(s,e){let t=qA(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var KA={[vu]:"Linear",[xu]:"Reinhard",[Au]:"Cineon",[$o]:"ACESFilmic",[Mu]:"AgX",[_u]:"Neutral",[yu]:"Custom"};function ZA(s,e){let t=KA[e];return t===void 0?(Ge("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Dc=new F;function jA(){mt.getLuminanceCoefficients(Dc);let s=Dc.x.toFixed(4),e=Dc.y.toFixed(4),t=Dc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function $A(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(pa).join(`
`)}function ey(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function ty(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),o=r.name,l=1;r.type===s.FLOAT_MAT2&&(l=2),r.type===s.FLOAT_MAT3&&(l=3),r.type===s.FLOAT_MAT4&&(l=4),t[o]={type:r.type,location:s.getAttribLocation(e,o),locationSize:l}}return t}function pa(s){return s!==""}function xm(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Am(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var ny=/^[ \t]*#include +<([\w\d./]+)>/gm;function Yu(s){return s.replace(ny,iy)}function iy(s,e){let t=ct[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Yu(t)}var sy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ym(s){return s.replace(sy,ry)}function ry(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Mm(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var oy={[ir]:"SHADOWMAP_TYPE_PCF",[qr]:"SHADOWMAP_TYPE_VSM"};function ay(s){return oy[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var ly={[Cs]:"ENVMAP_MODE_REFRACTION"};function cy(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":ly[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var hy={[Ql]:"ENVMAP_BLENDING_MULTIPLY",[Op]:"ENVMAP_BLENDING_MIX",[zp]:"ENVMAP_BLENDING_ADD"};function uy(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":hy[s.combine]||"ENVMAP_BLENDING_NONE"}function fy(s,e,t,n){let i=s.getContext(),r=t.defines,o=t.vertexShader,l=t.fragmentShader,a=ay(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=cy(t),h=uy(t),f=$A(t),p=ey(r),v=i.createProgram(),x,g,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(pa).join(`
`),x.length>0&&(x+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(pa).join(`
`),g.length>0&&(g+=`
`)):(x=[Mm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+a:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(pa).join(`
`),g=[Mm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+a:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Hi?"#define TONE_MAPPING":"",t.toneMapping!==Hi?ct.tonemapping_pars_fragment:"",t.toneMapping!==Hi?ZA("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ct.colorspace_pars_fragment,JA("linearToOutputTexel",t.outputColorSpace),jA(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(pa).join(`
`)),o=Yu(o),o=xm(o,t),o=Am(o,t),l=Yu(l),l=xm(l,t),l=Am(l,t),o=ym(o),l=ym(l),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,x=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,g=["#define varying in",t.glslVersion===Bu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Bu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let M=m+x+o,R=m+g+l,_=mm(i,i.VERTEX_SHADER,M),T=mm(i,i.FRAGMENT_SHADER,R);i.attachShader(v,_),i.attachShader(v,T),t.index0AttributeName!==void 0?i.bindAttribLocation(v,0,t.index0AttributeName):t.hasPositionAttribute===!0&&i.bindAttribLocation(v,0,"position"),i.linkProgram(v);function w(P){if(s.debug.checkShaderErrors){let L=i.getProgramInfoLog(v)||"",H=i.getShaderInfoLog(_)||"",D=i.getShaderInfoLog(T)||"",U=L.trim(),z=H.trim(),W=D.trim(),G=!0,ie=!0;if(i.getProgramParameter(v,i.LINK_STATUS)===!1)if(G=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,v,_,T);else{let X=vm(i,_,"vertex"),K=vm(i,T,"fragment");Je("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(v,i.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+U+`
`+X+`
`+K)}else U!==""?Ge("WebGLProgram: Program Info Log:",U):(z===""||W==="")&&(ie=!1);ie&&(P.diagnostics={runnable:G,programLog:U,vertexShader:{log:z,prefix:x},fragmentShader:{log:W,prefix:g}})}i.deleteShader(_),i.deleteShader(T),d=new to(i,v),y=ty(i,v)}let d;this.getUniforms=function(){return d===void 0&&w(this),d};let y;this.getAttributes=function(){return y===void 0&&w(this),y};let I=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=i.getProgramParameter(v,XA)),I},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=QA++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=_,this.fragmentShader=T,this}var dy=0,qu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let i=this._getShaderCacheForMaterial(e);return i.has(t)===!1&&(i.add(t),t.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Ju(e),t.set(e,n)),n}},Ju=class{constructor(e){this.id=dy++,this.code=e,this.usedTimes=0}};function py(s){return s===Is||s===la||s===ca}function my(s,e,t,n,i,r){let o=new Do,l=new qu,a=new Set,c=[],u=new Map,h=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(d){return a.add(d),d===0?"uv":`uv${d}`}function v(d,y,I,P,L,H){let D=P.fog,U=L.geometry,z=d.isMeshStandardMaterial||d.isMeshLambertMaterial||d.isMeshPhongMaterial?P.environment:null,W=d.isMeshStandardMaterial||d.isMeshLambertMaterial&&!d.envMap||d.isMeshPhongMaterial&&!d.envMap,G=e.get(d.envMap||z,W),ie=f[d.type],X=n.precision;d.precision!==null&&(X=n.getMaxPrecision(d.precision),X!==d.precision&&Ge("WebGLProgram.getParameters:",d.precision,"not supported, using",X,"instead."));let K=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,ce=K!==void 0?K.length:0,pe=0;U.morphAttributes.position!==void 0&&(pe=1),U.morphAttributes.normal!==void 0&&(pe=2),U.morphAttributes.color!==void 0&&(pe=3);let Pe,Z,ve,be;if(ie){let Ce=Vi[ie];Pe=Ce.vertexShader,Z=Ce.fragmentShader}else{Pe=d.vertexShader,Z=d.fragmentShader;let Ce=l.getVertexShaderStage(d),pt=l.getFragmentShaderStage(d);l.update(d,Ce,pt),ve=Ce.id,be=pt.id}let Le=s.getRenderTarget(),Me=s.state.buffers.depth.getReversed(),Qe=L.isInstancedMesh===!0,ae=L.isBatchedMesh===!0,re=!!d.map,Te=!!d.matcap,Ue=!!G,xe=Ue&&G.isPMREMTexture===!0,ut=!!d.aoMap,Ze=!!d.lightMap,Mt=!!d.bumpMap&&d.wireframe===!1,ft=!!d.normalMap,We=!!d.displacementMap,at=!!d.emissiveMap,et=!!d.metalnessMap,St=!!d.roughnessMap,zt=d.anisotropy>0,E=d.clearcoat>0,k=d.diffuseRoughness>0,V=d.dispersion>0,te=d.retroreflectivity>0,q=d.iridescence>0,Ae=d.sheen>0,me=d.transmission>0,ue=zt&&!!d.anisotropyMap,b=E&&!!d.clearcoatMap,S=E&&!!d.clearcoatNormalMap,N=E&&!!d.clearcoatRoughnessMap,j=k&&!!d.diffuseRoughnessMap,ee=q&&!!d.iridescenceMap,oe=q&&!!d.iridescenceThicknessMap,le=Ae&&!!d.sheenColorMap,Q=Ae&&!!d.sheenRoughnessMap,$=!!d.specularMap,ge=!!d.specularColorMap,De=!!d.specularIntensityMap,B=me&&!!d.transmissionMap,se=me&&!!d.thicknessMap,fe=!!d.gradientMap,ye=!!d.alphaMap,Ee=d.alphaTest>0,Re=!!d.alphaHash,Ke=!!d.extensions,de=Hi;d.toneMapped&&(Le===null||Le.isXRRenderTarget===!0)&&(de=s.toneMapping);let dt=xe?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,Ve={shaderID:ie,shaderType:d.type,shaderName:d.name,vertexShader:Pe,fragmentShader:Z,defines:d.defines,customVertexShaderID:ve,customFragmentShaderID:be,isRawShaderMaterial:d.isRawShaderMaterial===!0,glslVersion:d.glslVersion,precision:X,batching:ae,batchingColor:ae&&L._colorsTexture!==null,instancing:Qe,instancingColor:Qe&&L.instanceColor!==null,instancingMorph:Qe&&L.morphTexture!==null,outputColorSpace:Le===null?s.outputColorSpace:Le.isXRRenderTarget===!0?Le.texture.colorSpace:mt.workingColorSpace,alphaToCoverage:!!d.alphaToCoverage,map:re,matcap:Te,envMap:Ue,envMapMode:Ue&&G.mapping,envMapPMREM:xe,envMapMaxLod:xe?dt.length-1:null,envMapSize:xe?dt[0].width:null,aoMap:ut,lightMap:Ze,bumpMap:Mt,normalMap:ft,displacementMap:We,emissiveMap:at,normalMapObjectSpace:ft&&d.normalMapType===Wp,normalMapTangentSpace:ft&&d.normalMapType===ua,packedNormalMap:ft&&d.normalMapType===ua&&py(d.normalMap.format),metalnessMap:et,roughnessMap:St,anisotropy:zt,anisotropyMap:ue,clearcoat:E,clearcoatMap:b,clearcoatNormalMap:S,clearcoatRoughnessMap:N,diffuseRoughness:k,diffuseRoughnessMap:j,dispersion:V,retroreflection:te,iridescence:q,iridescenceMap:ee,iridescenceThicknessMap:oe,sheen:Ae,sheenColorMap:le,sheenRoughnessMap:Q,specularMap:$,specularColorMap:ge,specularIntensityMap:De,transmission:me,transmissionMap:B,thicknessMap:se,gradientMap:fe,opaque:d.transparent===!1&&d.blending===Jr&&d.alphaToCoverage===!1,alphaMap:ye,alphaTest:Ee,alphaHash:Re,combine:d.combine,mapUv:re&&p(d.map.channel),aoMapUv:ut&&p(d.aoMap.channel),lightMapUv:Ze&&p(d.lightMap.channel),bumpMapUv:Mt&&p(d.bumpMap.channel),normalMapUv:ft&&p(d.normalMap.channel),displacementMapUv:We&&p(d.displacementMap.channel),emissiveMapUv:at&&p(d.emissiveMap.channel),metalnessMapUv:et&&p(d.metalnessMap.channel),roughnessMapUv:St&&p(d.roughnessMap.channel),anisotropyMapUv:ue&&p(d.anisotropyMap.channel),clearcoatMapUv:b&&p(d.clearcoatMap.channel),clearcoatNormalMapUv:S&&p(d.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:N&&p(d.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:j&&p(d.diffuseRoughnessMap.channel),iridescenceMapUv:ee&&p(d.iridescenceMap.channel),iridescenceThicknessMapUv:oe&&p(d.iridescenceThicknessMap.channel),sheenColorMapUv:le&&p(d.sheenColorMap.channel),sheenRoughnessMapUv:Q&&p(d.sheenRoughnessMap.channel),specularMapUv:$&&p(d.specularMap.channel),specularColorMapUv:ge&&p(d.specularColorMap.channel),specularIntensityMapUv:De&&p(d.specularIntensityMap.channel),transmissionMapUv:B&&p(d.transmissionMap.channel),thicknessMapUv:se&&p(d.thicknessMap.channel),alphaMapUv:ye&&p(d.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(ft||zt),vertexNormals:!!U.attributes.normal,vertexColors:d.vertexColors,vertexAlphas:d.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!U.attributes.uv&&(re||ye),fog:!!D,useFog:d.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:d.wireframe===!1&&(d.flatShading===!0||U.attributes.normal===void 0&&ft===!1&&(d.isMeshLambertMaterial||d.isMeshPhongMaterial||d.isMeshStandardMaterial||d.isMeshPhysicalMaterial)),sizeAttenuation:d.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:Me,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:U.attributes.position!==void 0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:ce,morphTextureStride:pe,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbeGrids:H.filter(Ce=>Ce.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:d.dithering,shadowMapEnabled:s.shadowMap.enabled&&I.length>0,shadowMapType:s.shadowMap.type,toneMapping:de,decodeVideoTexture:re&&d.map.isVideoTexture===!0&&mt.getTransfer(d.map.colorSpace)===Ct,decodeVideoTextureEmissive:at&&d.emissiveMap.isVideoTexture===!0&&mt.getTransfer(d.emissiveMap.colorSpace)===Ct,premultipliedAlpha:d.premultipliedAlpha,doubleSided:d.side===Dt,flipSided:d.side===An,useDepthPacking:d.depthPacking>=0,depthPacking:d.depthPacking||0,index0AttributeName:d.index0AttributeName,extensionClipCullDistance:Ke&&d.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ke&&d.extensions.multiDraw===!0||ae)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:d.customProgramCacheKey()};return Ve.vertexUv1s=a.has(1),Ve.vertexUv2s=a.has(2),Ve.vertexUv3s=a.has(3),a.clear(),Ve}function x(d){let y=[];if(d.shaderID?y.push(d.shaderID):(y.push(d.customVertexShaderID),y.push(d.customFragmentShaderID)),d.defines!==void 0)for(let I in d.defines)y.push(I),y.push(d.defines[I]);return d.isRawShaderMaterial===!1&&(g(y,d),m(y,d)),y.push(d.customProgramCacheKey),y.join()}function g(d,y){d.push(y.precision),d.push(y.outputColorSpace),d.push(y.envMapMode),d.push(y.envMapPMREM),d.push(y.envMapMaxLod),d.push(y.envMapSize),d.push(y.mapUv),d.push(y.alphaMapUv),d.push(y.lightMapUv),d.push(y.aoMapUv),d.push(y.bumpMapUv),d.push(y.normalMapUv),d.push(y.displacementMapUv),d.push(y.emissiveMapUv),d.push(y.metalnessMapUv),d.push(y.roughnessMapUv),d.push(y.anisotropyMapUv),d.push(y.clearcoatMapUv),d.push(y.clearcoatNormalMapUv),d.push(y.clearcoatRoughnessMapUv),d.push(y.diffuseRoughnessMapUv),d.push(y.iridescenceMapUv),d.push(y.iridescenceThicknessMapUv),d.push(y.sheenColorMapUv),d.push(y.sheenRoughnessMapUv),d.push(y.specularMapUv),d.push(y.specularColorMapUv),d.push(y.specularIntensityMapUv),d.push(y.transmissionMapUv),d.push(y.thicknessMapUv),d.push(y.combine),d.push(y.fogExp2),d.push(y.sizeAttenuation),d.push(y.morphTargetsCount),d.push(y.numSunLights),d.push(y.numDirLights),d.push(y.numPointLights),d.push(y.numSpotLights),d.push(y.numSpotLightMaps),d.push(y.numHemiLights),d.push(y.numRectAreaLights),d.push(y.numSunLightShadows),d.push(y.numDirLightShadows),d.push(y.numPointLightShadows),d.push(y.numSpotLightShadows),d.push(y.numSpotLightShadowsWithMaps),d.push(y.numLightProbeGrids),d.push(y.shadowMapType),d.push(y.toneMapping),d.push(y.numClippingPlanes),d.push(y.numClipIntersection),d.push(y.depthPacking)}function m(d,y){o.disableAll(),y.instancing&&o.enable(0),y.instancingColor&&o.enable(1),y.instancingMorph&&o.enable(2),y.matcap&&o.enable(3),y.envMap&&o.enable(4),y.normalMapObjectSpace&&o.enable(5),y.normalMapTangentSpace&&o.enable(6),y.clearcoat&&o.enable(7),y.iridescence&&o.enable(8),y.alphaTest&&o.enable(9),y.vertexColors&&o.enable(10),y.vertexAlphas&&o.enable(11),y.vertexUv1s&&o.enable(12),y.vertexUv2s&&o.enable(13),y.vertexUv3s&&o.enable(14),y.vertexTangents&&o.enable(15),y.anisotropy&&o.enable(16),y.alphaHash&&o.enable(17),y.batching&&o.enable(18),y.dispersion&&o.enable(19),y.retroreflection&&o.enable(24),y.diffuseRoughness&&o.enable(25),y.batchingColor&&o.enable(20),y.gradientMap&&o.enable(21),y.packedNormalMap&&o.enable(22),y.vertexNormals&&o.enable(23),d.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reversedDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),y.numLightProbeGrids>0&&o.enable(22),y.hasPositionAttribute&&o.enable(23),d.push(o.mask)}function M(d){let y=f[d.type],I;if(y){let P=Vi[y];I=nm.clone(P.uniforms)}else I=d.uniforms;return I}function R(d,y){let I=u.get(y);return I!==void 0?++I.usedTimes:(I=new fy(s,y,d,i),c.push(I),u.set(y,I)),I}function _(d){if(--d.usedTimes===0){let y=c.indexOf(d);c[y]=c[c.length-1],c.pop(),u.delete(d.cacheKey),d.destroy()}}function T(d){l.remove(d)}function w(){l.dispose()}return{getParameters:v,getProgramCacheKey:x,getUniforms:M,acquireProgram:R,releaseProgram:_,releaseShaderCache:T,programs:c,dispose:w}}function gy(){let s=new WeakMap;function e(o){return s.has(o)}function t(o){let l=s.get(o);return l===void 0&&(l={},s.set(o,l)),l}function n(o){s.delete(o)}function i(o,l,a){s.get(o)[l]=a}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function vy(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.materialVariant!==e.materialVariant?s.materialVariant-e.materialVariant:s.z!==e.z?s.z-e.z:s.id-e.id}function _m(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function wm(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function o(f){let p=0;return f.isInstancedMesh&&(p+=2),f.isSkinnedMesh&&(p+=1),p}function l(f,p,v,x,g,m){let M=s[e];return M===void 0?(M={id:f.id,object:f,geometry:p,material:v,materialVariant:o(f),groupOrder:x,renderOrder:f.renderOrder,z:g,group:m},s[e]=M):(M.id=f.id,M.object=f,M.geometry=p,M.material=v,M.materialVariant=o(f),M.groupOrder=x,M.renderOrder=f.renderOrder,M.z=g,M.group=m),e++,M}function a(f,p,v,x,g,m,M){M.reversedDepth===!0&&(g=-g);let R=l(f,p,v,x,g,m);v.transmission>0?n.push(R):v.transparent===!0?i.push(R):t.push(R)}function c(f,p,v,x,g,m){let M=l(f,p,v,x,g,m);v.transmission>0?n.unshift(M):v.transparent===!0?i.unshift(M):t.unshift(M)}function u(f,p){t.length>1&&t.sort(f||vy),n.length>1&&n.sort(p||_m),i.length>1&&i.sort(p||_m)}function h(){for(let f=e,p=s.length;f<p;f++){let v=s[f];if(v.id===null)break;v.id=null,v.object=null,v.geometry=null,v.material=null,v.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:a,unshift:c,finish:h,sort:u}}function xy(){let s=new WeakMap;function e(n,i){let r=s.get(n),o;return r===void 0?(o=new wm,s.set(n,[o])):i>=r.length?(o=new wm,r.push(o)):o=r[i],o}function t(){s=new WeakMap}return{get:e,dispose:t}}function Ay(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new F,color:new Fe};break;case"SpotLight":t={position:new F,direction:new F,color:new Fe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new F,color:new Fe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new F,skyColor:new Fe,groundColor:new Fe};break;case"RectAreaLight":t={color:new Fe,position:new F,halfWidth:new F,halfHeight:new F};break}return s[e.id]=t,t}}}function yy(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ne};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ne};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ne,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var My=0;function _y(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function wy(s){let e=new Ay,t=yy(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new F,r=new ke,o=new ke;function l(c){let u=0,h=0,f=0,p=0,v=0,x=0,g=0,m=0,M=0,R=0,_=0,T=0,w=0,d=0,y=0,I=0;c.sort(_y);for(let L=0,H=c.length;L<H;L++){let D=c[L],U=D.color,z=D.intensity,W=D.distance,G=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===Is?G=D.shadow.map.texture:G=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)u+=U.r*z,h+=U.g*z,f+=U.b*z;else if(D.isSunLight){let ie=e.get(D);if(ie.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let X=D.shadow,K=t.get(D);K.shadowIntensity=X.intensity,K.shadowBias=X.bias,K.shadowNormalBias=X.normalBias,K.shadowRadius=X.radius,K.shadowMapSize.copy(X.mapSize).multiply(X.getFrameExtents()),n.sunShadow[v]=K,n.sunShadowMap[v]=G;let ce=X.getViewportCount();for(let pe=0;pe<ce;pe++)n.sunShadowMatrix[x+pe]=X.getMatrix(pe),n.sunShadowCascade[x+pe]=X._cascadeData[pe];x+=ce,v++}n.sun[p]=ie,p++}else if(D.isDirectionalLight){let ie=e.get(D);if(ie.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let X=D.shadow,K=t.get(D);K.shadowIntensity=X.intensity,K.shadowBias=X.bias,K.shadowNormalBias=X.normalBias,K.shadowRadius=X.radius,K.shadowMapSize=X.mapSize,n.directionalShadow[g]=K,n.directionalShadowMap[g]=G,n.directionalShadowMatrix[g]=D.shadow.matrix,T++}n.directional[g]=ie,g++}else if(D.isSpotLight){let ie=e.get(D);ie.position.setFromMatrixPosition(D.matrixWorld),ie.color.copy(U).multiplyScalar(z),ie.distance=W,ie.coneCos=Math.cos(D.angle),ie.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),ie.decay=D.decay,n.spot[M]=ie;let X=D.shadow;if(D.map&&(n.spotLightMap[y]=D.map,y++,X.updateMatrices(D),D.castShadow&&I++),n.spotLightMatrix[M]=X.matrix,D.castShadow){let K=t.get(D);K.shadowIntensity=X.intensity,K.shadowBias=X.bias,K.shadowNormalBias=X.normalBias,K.shadowRadius=X.radius,K.shadowMapSize=X.mapSize,n.spotShadow[M]=K,n.spotShadowMap[M]=G,d++}M++}else if(D.isRectAreaLight){let ie=e.get(D);ie.color.copy(U).multiplyScalar(z),ie.halfWidth.set(D.width*.5,0,0),ie.halfHeight.set(0,D.height*.5,0),n.rectArea[R]=ie,R++}else if(D.isPointLight){let ie=e.get(D);if(ie.color.copy(D.color).multiplyScalar(D.intensity),ie.distance=D.distance,ie.decay=D.decay,D.castShadow){let X=D.shadow,K=t.get(D);K.shadowIntensity=X.intensity,K.shadowBias=X.bias,K.shadowNormalBias=X.normalBias,K.shadowRadius=X.radius,K.shadowMapSize=X.mapSize,K.shadowCameraNear=X.camera.near,K.shadowCameraFar=X.camera.far,n.pointShadow[m]=K,n.pointShadowMap[m]=G,n.pointShadowMatrix[m]=D.shadow.matrix,w++}n.point[m]=ie,m++}else if(D.isHemisphereLight){let ie=e.get(D);ie.skyColor.copy(D.color).multiplyScalar(z),ie.groundColor.copy(D.groundColor).multiplyScalar(z),n.hemi[_]=ie,_++}}R>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ie.LTC_FLOAT_1,n.rectAreaLTC2=Ie.LTC_FLOAT_2):(n.rectAreaLTC1=Ie.LTC_HALF_1,n.rectAreaLTC2=Ie.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;let P=n.hash;(P.sunLength!==p||P.directionalLength!==g||P.pointLength!==m||P.spotLength!==M||P.rectAreaLength!==R||P.hemiLength!==_||P.numSunShadows!==v||P.numDirectionalShadows!==T||P.numPointShadows!==w||P.numSpotShadows!==d||P.numSpotMaps!==y)&&(n.sun.length=p,n.directional.length=g,n.spot.length=M,n.rectArea.length=R,n.point.length=m,n.hemi.length=_,n.sunShadow.length=v,n.sunShadowMap.length=v,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=d,n.spotShadowMap.length=d,n.spotLightMatrix.length=d+y-I,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=I,P.sunLength=p,P.directionalLength=g,P.pointLength=m,P.spotLength=M,P.rectAreaLength=R,P.hemiLength=_,P.numSunShadows=v,P.numDirectionalShadows=T,P.numPointShadows=w,P.numSpotShadows=d,P.numSpotMaps=y,n.version=My++)}function a(c,u){let h=0,f=0,p=0,v=0,x=0,g=0,m=u.matrixWorldInverse;for(let M=0,R=c.length;M<R;M++){let _=c[M];if(_.isSunLight){let T=n.sun[h];T.direction.setFromMatrixPosition(_.matrixWorld),T.direction.transformDirection(m),h++}else if(_.isDirectionalLight){let T=n.directional[f];T.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),T.direction.sub(i),T.direction.transformDirection(m),f++}else if(_.isSpotLight){let T=n.spot[v];T.position.setFromMatrixPosition(_.matrixWorld),T.position.applyMatrix4(m),T.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),T.direction.sub(i),T.direction.transformDirection(m),v++}else if(_.isRectAreaLight){let T=n.rectArea[x];T.position.setFromMatrixPosition(_.matrixWorld),T.position.applyMatrix4(m),o.identity(),r.copy(_.matrixWorld),r.premultiply(m),o.extractRotation(r),T.halfWidth.set(_.width*.5,0,0),T.halfHeight.set(0,_.height*.5,0),T.halfWidth.applyMatrix4(o),T.halfHeight.applyMatrix4(o),x++}else if(_.isPointLight){let T=n.point[p];T.position.setFromMatrixPosition(_.matrixWorld),T.position.applyMatrix4(m),p++}else if(_.isHemisphereLight){let T=n.hemi[g];T.direction.setFromMatrixPosition(_.matrixWorld),T.direction.transformDirection(m),g++}}}return{setup:l,setupView:a,state:n}}function Sm(s){let e=new wy(s),t=[],n=[],i=[];function r(h){u.camera=h,t.length=0,n.length=0,i.length=0}function o(h){h.isLightProbeGrid?i.push(h):t.push(h)}function l(h){n.push(h)}function a(){e.setup(t),i.sort((h,f)=>h.priority-f.priority||h.id-f.id)}function c(h){e.setupView(t,h)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:a,setupLightsView:c,pushLight:o,pushShadow:l}}function Sy(s){let e=new WeakMap;function t(i,r=0){let o=e.get(i),l;return o===void 0?(l=new Sm(s),e.set(i,[l])):r>=o.length?(l=new Sm(s),o.push(l)):l=o[r],l}function n(){e=new WeakMap}return{get:t,dispose:n}}var Ey=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,by=`uniform sampler2D shadow_pass;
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
}`,Ty=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],Ry=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],Em=new ke,da=new F,Vu=new F;function Cy(s,e,t){let n=new Li,i=new Ne,r=new Ne,o=new nt,l=new Nl,a=new Fl,c={},u=t.maxTextureSize,h={[Ui]:An,[An]:Ui,[Dt]:Dt},f=new Gt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ne},radius:{value:4}},vertexShader:Ey,fragmentShader:by}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let v=new rt;v.setAttribute("position",new At(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new It(v,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ir;let m=this.type;this.render=function(w,d,y){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||w.length===0)return;this.type===_p&&(Ge("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ir);let I=s.getRenderTarget(),P=s.getActiveCubeFace(),L=s.getActiveMipmapLevel(),H=s.state;H.setBlending(sr),H.buffers.depth.getReversed()===!0?H.buffers.color.setClear(0,0,0,0):H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);let D=m!==this.type;D&&d.traverse(function(U){U.material&&(Array.isArray(U.material)?U.material.forEach(z=>z.needsUpdate=!0):U.material.needsUpdate=!0)});for(let U=0,z=w.length;U<z;U++){let W=w[U],G=W.shadow;if(G===void 0){Ge("WebGLShadowMap:",W,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;i.copy(G.mapSize);let ie=G.getFrameExtents();i.multiply(ie),r.copy(G.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(r.x=Math.floor(u/ie.x),i.x=r.x*ie.x,G.mapSize.x=r.x),i.y>u&&(r.y=Math.floor(u/ie.y),i.y=r.y*ie.y,G.mapSize.y=r.y));let X=s.state.buffers.depth.getReversed();if(G.camera._reversedDepth=X,G.map===null||D===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===qr){if(W.isPointLight){Ge("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new en(i.x,i.y,{format:Is,type:Kt,minFilter:Rt,magFilter:Rt,generateMipmaps:!1}),G.map.texture.name=W.name+".shadowMap",G.map.depthTexture=new Ai(i.x,i.y,mn),G.map.depthTexture.name=W.name+".shadowMapDepth",G.map.depthTexture.format=Di,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Bt,G.map.depthTexture.magFilter=Bt}else W.isPointLight?(G.map=new ma(i.x),G.map.depthTexture=new Oo(i.x,jn)):(G.map=new en(i.x,i.y),G.map.depthTexture=new Ai(i.x,i.y,jn)),G.map.depthTexture.name=W.name+".shadowMap",G.map.depthTexture.format=Di,this.type===ir?(G.map.depthTexture.compareFunction=X?Pu:Cu,G.map.depthTexture.minFilter=Rt,G.map.depthTexture.magFilter=Rt):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Bt,G.map.depthTexture.magFilter=Bt);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==i.x||G.map.height!==i.y)&&G.map.setSize(i.x,i.y);let K=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();W.isPointLight!==!0&&G.updateMatrices(W,y);let ce=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:y.layers;for(let pe=0;pe<K;pe++){let Pe=G.getCamera(pe);if(W.isPointLight){let Z=G.camera,ve=G.matrix,be=W.distance||Z.far;be!==Z.far&&(Z.far=be,Z.updateProjectionMatrix()),da.setFromMatrixPosition(W.matrixWorld),Z.position.copy(da),Vu.copy(Z.position),Vu.add(Ty[pe]),Z.up.copy(Ry[pe]),Z.lookAt(Vu),Z.updateMatrixWorld(),ve.makeTranslation(-da.x,-da.y,-da.z),Em.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),G._frustum.setFromProjectionMatrix(Em,Z.coordinateSystem,Z.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)s.setRenderTarget(G.map,pe),s.clear();else{pe===0&&(s.setRenderTarget(G.map),s.clear());let Z=G.getViewport(pe);o.set(r.x*Z.x,r.y*Z.y,r.x*Z.z,r.y*Z.w),H.viewport(o)}n=G.getFrustum(pe),_(d,y,Pe,W,ce,this.type)}G.isPointLightShadow!==!0&&this.type===qr&&M(G,y),G.needsUpdate=!1}m=this.type,g.needsUpdate=!1,s.setRenderTarget(I,P,L)};function M(w,d){let y=e.update(x);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,p.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),w.mapPass===null?w.mapPass=new en(i.x,i.y,{format:Is,type:Kt}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),f.uniforms.shadow_pass.value=w.map.depthTexture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,s.setRenderTarget(w.mapPass),s.clear(),s.renderBufferDirect(d,null,y,f,x,null),p.uniforms.shadow_pass.value=w.mapPass.texture,p.uniforms.resolution.value.set(w.map.width,w.map.height),p.uniforms.radius.value=w.radius,s.setRenderTarget(w.map),s.clear(),s.renderBufferDirect(d,null,y,p,x,null)}function R(w,d,y,I){let P=null,L=y.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(L!==void 0)P=L;else if(P=y.isPointLight===!0?a:l,s.localClippingEnabled&&d.clipShadows===!0&&Array.isArray(d.clippingPlanes)&&d.clippingPlanes.length!==0||d.displacementMap&&d.displacementScale!==0||d.alphaMap&&d.alphaTest>0||d.map&&d.alphaTest>0||d.alphaToCoverage===!0){let H=P.uuid,D=d.uuid,U=c[H];U===void 0&&(U={},c[H]=U);let z=U[D];z===void 0&&(z=P.clone(),U[D]=z,d.addEventListener("dispose",T)),P=z}if(P.visible=d.visible,P.wireframe=d.wireframe,I===qr?P.side=d.shadowSide!==null?d.shadowSide:d.side:P.side=d.shadowSide!==null?d.shadowSide:h[d.side],P.alphaMap=d.alphaMap,P.alphaTest=d.alphaToCoverage===!0?.5:d.alphaTest,P.map=d.map,P.clipShadows=d.clipShadows,P.clippingPlanes=d.clippingPlanes,P.clipIntersection=d.clipIntersection,P.displacementMap=d.displacementMap,P.displacementScale=d.displacementScale,P.displacementBias=d.displacementBias,P.wireframeLinewidth=d.wireframeLinewidth,P.linewidth=d.linewidth,y.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let H=s.properties.get(P);H.light=y}return P}function _(w,d,y,I,P,L){if(w.visible===!1)return;if(w.layers.test(P)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&L===qr)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,w.matrixWorld);let U=e.update(w),z=w.material;if(Array.isArray(z)){let W=U.groups;for(let G=0,ie=W.length;G<ie;G++){let X=W[G],K=z[X.materialIndex];if(K&&K.visible){let ce=R(w,K,I,L);w.onBeforeShadow(s,w,d,y,U,ce,X),s.renderBufferDirect(y,null,U,ce,w,X),w.onAfterShadow(s,w,d,y,U,ce,X)}}}else if(z.visible){let W=R(w,z,I,L);w.onBeforeShadow(s,w,d,y,U,W,null),s.renderBufferDirect(y,null,U,W,w,null),w.onAfterShadow(s,w,d,y,U,W,null)}}let D=w.children;for(let U=0,z=D.length;U<z;U++)_(D[U],d,y,I,P,L)}function T(w){w.target.removeEventListener("dispose",T);for(let y in c){let I=c[y],P=w.target.uuid;P in I&&(I[P].dispose(),delete I[P])}}}function Py(s,e){function t(){let B=!1,se=new nt,fe=null,ye=new nt(0,0,0,0);return{setMask:function(Ee){fe!==Ee&&!B&&(s.colorMask(Ee,Ee,Ee,Ee),fe=Ee)},setLocked:function(Ee){B=Ee},setClear:function(Ee,Re,Ke,de,dt){dt===!0&&(Ee*=de,Re*=de,Ke*=de),se.set(Ee,Re,Ke,de),ye.equals(se)===!1&&(s.clearColor(Ee,Re,Ke,de),ye.copy(se))},reset:function(){B=!1,fe=null,ye.set(-1,0,0,0)}}}function n(){let B=!1,se=!1,fe=null,ye=null,Ee=null;return{setReversed:function(Re){if(se!==Re){let Ke=e.get("EXT_clip_control");Re?Ke.clipControlEXT(Ke.LOWER_LEFT_EXT,Ke.ZERO_TO_ONE_EXT):Ke.clipControlEXT(Ke.LOWER_LEFT_EXT,Ke.NEGATIVE_ONE_TO_ONE_EXT),se=Re;let de=Ee;Ee=null,this.setClear(de)}},getReversed:function(){return se},setTest:function(Re){Re?Me(s.DEPTH_TEST):Qe(s.DEPTH_TEST)},setMask:function(Re){fe!==Re&&!B&&(s.depthMask(Re),fe=Re)},setFunc:function(Re){if(se&&(Re=em[Re]),ye!==Re){switch(Re){case yl:s.depthFunc(s.NEVER);break;case Ml:s.depthFunc(s.ALWAYS);break;case _l:s.depthFunc(s.LESS);break;case Ir:s.depthFunc(s.LEQUAL);break;case wl:s.depthFunc(s.EQUAL);break;case Sl:s.depthFunc(s.GEQUAL);break;case El:s.depthFunc(s.GREATER);break;case bl:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}ye=Re}},setLocked:function(Re){B=Re},setClear:function(Re){Ee!==Re&&(Ee=Re,se&&(Re=1-Re),s.clearDepth(Re))},reset:function(){B=!1,fe=null,ye=null,Ee=null,se=!1}}}function i(){let B=!1,se=null,fe=null,ye=null,Ee=null,Re=null,Ke=null,de=null,dt=null;return{setTest:function(Ve){B||(Ve?Me(s.STENCIL_TEST):Qe(s.STENCIL_TEST))},setMask:function(Ve){se!==Ve&&!B&&(s.stencilMask(Ve),se=Ve)},setFunc:function(Ve,Ce,pt){(fe!==Ve||ye!==Ce||Ee!==pt)&&(s.stencilFunc(Ve,Ce,pt),fe=Ve,ye=Ce,Ee=pt)},setOp:function(Ve,Ce,pt){(Re!==Ve||Ke!==Ce||de!==pt)&&(s.stencilOp(Ve,Ce,pt),Re=Ve,Ke=Ce,de=pt)},setLocked:function(Ve){B=Ve},setClear:function(Ve){dt!==Ve&&(s.clearStencil(Ve),dt=Ve)},reset:function(){B=!1,se=null,fe=null,ye=null,Ee=null,Re=null,Ke=null,de=null,dt=null}}}let r=new t,o=new n,l=new i,a={},c=new WeakMap,u={},h={},f={},p=new WeakMap,v=[],x=null,g=!1,m=null,M=null,R=null,_=null,T=null,w=null,d=null,y=new Fe(0,0,0),I=0,P=!1,L=null,H=null,D=null,U=null,z=null,W=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,ie=0,X=s.getParameter(s.VERSION);X.indexOf("WebGL")!==-1?(ie=parseFloat(/^WebGL (\d)/.exec(X)[1]),G=ie>=1):X.indexOf("OpenGL ES")!==-1&&(ie=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),G=ie>=2);let K=null,ce={},pe=s.getParameter(s.SCISSOR_BOX),Pe=s.getParameter(s.VIEWPORT),Z=new nt().fromArray(pe),ve=new nt().fromArray(Pe);function be(B,se,fe,ye){let Ee=new Uint8Array(4),Re=s.createTexture();s.bindTexture(B,Re),s.texParameteri(B,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(B,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Ke=0;Ke<fe;Ke++)B===s.TEXTURE_3D||B===s.TEXTURE_2D_ARRAY?s.texImage3D(se,0,s.RGBA,1,1,ye,0,s.RGBA,s.UNSIGNED_BYTE,Ee):s.texImage2D(se+Ke,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Ee);return Re}let Le={};Le[s.TEXTURE_2D]=be(s.TEXTURE_2D,s.TEXTURE_2D,1),Le[s.TEXTURE_CUBE_MAP]=be(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Le[s.TEXTURE_2D_ARRAY]=be(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Le[s.TEXTURE_3D]=be(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),l.setClear(0),Me(s.DEPTH_TEST),o.setFunc(Ir),ft(!1),We(pu),Me(s.CULL_FACE),Ze(sr);function Me(B){u[B]!==!0&&(s.enable(B),u[B]=!0)}function Qe(B){u[B]!==!1&&(s.disable(B),u[B]=!1)}function ae(B,se){return B===s.FRAMEBUFFER?f[s.DRAW_FRAMEBUFFER]===se&&f[s.READ_FRAMEBUFFER]===se?!1:(s.bindFramebuffer(s.FRAMEBUFFER,se),f[s.DRAW_FRAMEBUFFER]=se,f[s.READ_FRAMEBUFFER]=se,!0):f[B]===se?!1:(s.bindFramebuffer(B,se),f[B]=se,!0)}function re(B){return B===s.FRAMEBUFFER&&(B=s.DRAW_FRAMEBUFFER),f[B]||null}function Te(B,se){let fe=v,ye=!1;if(B){fe=p.get(se),fe===void 0&&(fe=[],p.set(se,fe));let Ee=B.textures;if(fe.length!==Ee.length||fe[0]!==s.COLOR_ATTACHMENT0){for(let Re=0,Ke=Ee.length;Re<Ke;Re++)fe[Re]=s.COLOR_ATTACHMENT0+Re;fe.length=Ee.length,ye=!0}}else fe[0]!==s.BACK&&(fe[0]=s.BACK,ye=!0);ye&&s.drawBuffers(fe)}function Ue(B){return x!==B?(s.useProgram(B),x=B,!0):!1}let xe={[rr]:s.FUNC_ADD,[wp]:s.FUNC_SUBTRACT,[Sp]:s.FUNC_REVERSE_SUBTRACT};xe[Ep]=s.MIN,xe[bp]=s.MAX;let ut={[Tp]:s.ZERO,[jo]:s.ONE,[Rp]:s.SRC_COLOR,[gu]:s.SRC_ALPHA,[Lp]:s.SRC_ALPHA_SATURATE,[Dp]:s.DST_COLOR,[Pp]:s.DST_ALPHA,[Cp]:s.ONE_MINUS_SRC_COLOR,[Kr]:s.ONE_MINUS_SRC_ALPHA,[Bp]:s.ONE_MINUS_DST_COLOR,[Ip]:s.ONE_MINUS_DST_ALPHA,[Np]:s.CONSTANT_COLOR,[Fp]:s.ONE_MINUS_CONSTANT_COLOR,[Up]:s.CONSTANT_ALPHA,[Hp]:s.ONE_MINUS_CONSTANT_ALPHA};function Ze(B,se,fe,ye,Ee,Re,Ke,de,dt,Ve){if(B===sr){g===!0&&(Qe(s.BLEND),g=!1);return}if(g===!1&&(Me(s.BLEND),g=!0),B!==Xl){if(B!==m||Ve!==P){if((M!==rr||T!==rr)&&(s.blendEquation(s.FUNC_ADD),M=rr,T=rr),Ve)switch(B){case Jr:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case fs:s.blendFunc(s.ONE,s.ONE);break;case mu:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Zo:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Je("WebGLState: Invalid blending: ",B);break}else switch(B){case Jr:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case fs:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case mu:Je("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Zo:Je("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Je("WebGLState: Invalid blending: ",B);break}R=null,_=null,w=null,d=null,y.set(0,0,0),I=0,m=B,P=Ve}return}Ee=Ee||se,Re=Re||fe,Ke=Ke||ye,(se!==M||Ee!==T)&&(s.blendEquationSeparate(xe[se],xe[Ee]),M=se,T=Ee),(fe!==R||ye!==_||Re!==w||Ke!==d)&&(s.blendFuncSeparate(ut[fe],ut[ye],ut[Re],ut[Ke]),R=fe,_=ye,w=Re,d=Ke),(de.equals(y)===!1||dt!==I)&&(s.blendColor(de.r,de.g,de.b,dt),y.copy(de),I=dt),m=B,P=!1}function Mt(B,se){B.side===Dt?Qe(s.CULL_FACE):Me(s.CULL_FACE);let fe=B.side===An;se&&(fe=!fe),ft(fe),B.blending===Jr&&B.transparent===!1?Ze(sr):Ze(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),o.setFunc(B.depthFunc),o.setTest(B.depthTest),o.setMask(B.depthWrite),r.setMask(B.colorWrite);let ye=B.stencilWrite;l.setTest(ye),ye&&(l.setMask(B.stencilWriteMask),l.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),l.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),et(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?Me(s.SAMPLE_ALPHA_TO_COVERAGE):Qe(s.SAMPLE_ALPHA_TO_COVERAGE)}function ft(B){L!==B&&(B?s.frontFace(s.CW):s.frontFace(s.CCW),L=B)}function We(B){B!==yp?(Me(s.CULL_FACE),B!==H&&(B===pu?s.cullFace(s.BACK):B===Mp?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Qe(s.CULL_FACE),H=B}function at(B){B!==D&&(G&&s.lineWidth(B),D=B)}function et(B,se,fe){B?(Me(s.POLYGON_OFFSET_FILL),(U!==se||z!==fe)&&(U=se,z=fe,o.getReversed()&&(se=-se,fe=-fe),s.polygonOffset(se,fe))):Qe(s.POLYGON_OFFSET_FILL)}function St(B){B?Me(s.SCISSOR_TEST):Qe(s.SCISSOR_TEST)}function zt(B){B===void 0&&(B=s.TEXTURE0+W-1),K!==B&&(s.activeTexture(B),K=B)}function E(B,se,fe){fe===void 0&&(K===null?fe=s.TEXTURE0+W-1:fe=K);let ye=ce[fe];ye===void 0&&(ye={type:void 0,texture:void 0},ce[fe]=ye),(ye.type!==B||ye.texture!==se)&&(K!==fe&&(s.activeTexture(fe),K=fe),s.bindTexture(B,se||Le[B]),ye.type=B,ye.texture=se)}function k(){let B=ce[K];B!==void 0&&B.type!==void 0&&(s.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function V(){try{s.compressedTexImage2D(...arguments)}catch(B){Je("WebGLState:",B)}}function te(){try{s.compressedTexImage3D(...arguments)}catch(B){Je("WebGLState:",B)}}function q(){try{s.texSubImage2D(...arguments)}catch(B){Je("WebGLState:",B)}}function Ae(){try{s.texSubImage3D(...arguments)}catch(B){Je("WebGLState:",B)}}function me(){try{s.compressedTexSubImage2D(...arguments)}catch(B){Je("WebGLState:",B)}}function ue(){try{s.compressedTexSubImage3D(...arguments)}catch(B){Je("WebGLState:",B)}}function b(){try{s.texStorage2D(...arguments)}catch(B){Je("WebGLState:",B)}}function S(){try{s.texStorage3D(...arguments)}catch(B){Je("WebGLState:",B)}}function N(){try{s.texImage2D(...arguments)}catch(B){Je("WebGLState:",B)}}function j(){try{s.texImage3D(...arguments)}catch(B){Je("WebGLState:",B)}}function ee(B){return h[B]!==void 0?h[B]:s.getParameter(B)}function oe(B,se){h[B]!==se&&(s.pixelStorei(B,se),h[B]=se)}function le(B){Z.equals(B)===!1&&(s.scissor(B.x,B.y,B.z,B.w),Z.copy(B))}function Q(B){ve.equals(B)===!1&&(s.viewport(B.x,B.y,B.z,B.w),ve.copy(B))}function $(B,se){let fe=c.get(se);fe===void 0&&(fe=new WeakMap,c.set(se,fe));let ye=fe.get(B);ye===void 0&&(ye=s.getUniformBlockIndex(se,B.name),s.uniformBlockBinding(se,ye,ye),fe.set(B,ye))}function ge(B,se,fe){let Ee=c.get(se).get(B);a[Ee]!==fe&&(s.bindBufferBase(s.UNIFORM_BUFFER,Ee,fe),a[Ee]=fe)}function De(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),u={},h={},K=null,ce={},f={},a={},p=new WeakMap,v=[],x=null,g=!1,m=null,M=null,R=null,_=null,T=null,w=null,d=null,y=new Fe(0,0,0),I=0,P=!1,L=null,H=null,D=null,U=null,z=null,Z.set(0,0,s.canvas.width,s.canvas.height),ve.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),l.reset()}return{buffers:{color:r,depth:o,stencil:l},enable:Me,disable:Qe,bindFramebuffer:ae,getBoundFramebuffer:re,drawBuffers:Te,useProgram:Ue,setBlending:Ze,setMaterial:Mt,setFlipSided:ft,setCullFace:We,setLineWidth:at,setPolygonOffset:et,setScissorTest:St,activeTexture:zt,bindTexture:E,unbindTexture:k,compressedTexImage2D:V,compressedTexImage3D:te,texImage2D:N,texImage3D:j,pixelStorei:oe,getParameter:ee,updateUBOMapping:$,uniformBlockBinding:ge,texStorage2D:b,texStorage3D:S,texSubImage2D:q,texSubImage3D:Ae,compressedTexSubImage2D:me,compressedTexSubImage3D:ue,scissor:le,viewport:Q,reset:De}}function Iy(s,e,t,n,i,r,o){let l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,a=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ne,u=new WeakMap,h=new Set,f,p=new WeakMap,v=new Set,x=new FinalizationRegistry(b=>v.delete(b)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(b,S){return g?new OffscreenCanvas(b,S):Lr("canvas")}function M(b,S,N){let j=1,ee=ue(b);if((ee.width>N||ee.height>N)&&(j=N/Math.max(ee.width,ee.height)),j<1)if(typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&b instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&b instanceof ImageBitmap||typeof VideoFrame<"u"&&b instanceof VideoFrame){let oe=Math.floor(j*ee.width),le=Math.floor(j*ee.height);f===void 0&&(f=m(oe,le));let Q=S?m(oe,le):f;return Q.width=oe,Q.height=le,Q.getContext("2d").drawImage(b,0,0,oe,le),Ge("WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+oe+"x"+le+")."),Q}else return"data"in b&&Ge("WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),b;return b}function R(b){return b.type===mn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:b.generateMipmaps}function _(b){s.generateMipmap(b)}function T(b){return b.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:b.isWebGL3DRenderTarget?s.TEXTURE_3D:b.isWebGLArrayRenderTarget||b.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function w(b,S,N,j,ee,oe=!1){if(b!==null){if(s[b]!==void 0)return s[b];Ge("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+b+"'")}let le;j&&(le=e.get("EXT_texture_norm16"),le||Ge("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Q=S;if(S===s.RED&&(N===s.FLOAT&&(Q=s.R32F),N===s.HALF_FLOAT&&(Q=s.R16F),N===s.UNSIGNED_BYTE&&(Q=s.R8),N===s.UNSIGNED_SHORT&&le&&(Q=le.R16_EXT),N===s.SHORT&&le&&(Q=le.R16_SNORM_EXT)),S===s.RED_INTEGER&&(N===s.UNSIGNED_BYTE&&(Q=s.R8UI),N===s.UNSIGNED_SHORT&&(Q=s.R16UI),N===s.UNSIGNED_INT&&(Q=s.R32UI),N===s.BYTE&&(Q=s.R8I),N===s.SHORT&&(Q=s.R16I),N===s.INT&&(Q=s.R32I)),S===s.RG&&(N===s.FLOAT&&(Q=s.RG32F),N===s.HALF_FLOAT&&(Q=s.RG16F),N===s.UNSIGNED_BYTE&&(Q=s.RG8),N===s.UNSIGNED_SHORT&&le&&(Q=le.RG16_EXT),N===s.SHORT&&le&&(Q=le.RG16_SNORM_EXT)),S===s.RG_INTEGER&&(N===s.UNSIGNED_BYTE&&(Q=s.RG8UI),N===s.UNSIGNED_SHORT&&(Q=s.RG16UI),N===s.UNSIGNED_INT&&(Q=s.RG32UI),N===s.BYTE&&(Q=s.RG8I),N===s.SHORT&&(Q=s.RG16I),N===s.INT&&(Q=s.RG32I)),S===s.RGB_INTEGER&&(N===s.UNSIGNED_BYTE&&(Q=s.RGB8UI),N===s.UNSIGNED_SHORT&&(Q=s.RGB16UI),N===s.UNSIGNED_INT&&(Q=s.RGB32UI),N===s.BYTE&&(Q=s.RGB8I),N===s.SHORT&&(Q=s.RGB16I),N===s.INT&&(Q=s.RGB32I)),S===s.RGBA_INTEGER&&(N===s.UNSIGNED_BYTE&&(Q=s.RGBA8UI),N===s.UNSIGNED_SHORT&&(Q=s.RGBA16UI),N===s.UNSIGNED_INT&&(Q=s.RGBA32UI),N===s.BYTE&&(Q=s.RGBA8I),N===s.SHORT&&(Q=s.RGBA16I),N===s.INT&&(Q=s.RGBA32I)),S===s.RGB&&(N===s.UNSIGNED_SHORT&&le&&(Q=le.RGB16_EXT),N===s.SHORT&&le&&(Q=le.RGB16_SNORM_EXT),N===s.UNSIGNED_INT_5_9_9_9_REV&&(Q=s.RGB9_E5),N===s.UNSIGNED_INT_10F_11F_11F_REV&&(Q=s.R11F_G11F_B10F)),S===s.RGBA){let $=oe?Co:mt.getTransfer(ee);N===s.FLOAT&&(Q=s.RGBA32F),N===s.HALF_FLOAT&&(Q=s.RGBA16F),N===s.UNSIGNED_BYTE&&(Q=$===Ct?s.SRGB8_ALPHA8:s.RGBA8),N===s.UNSIGNED_SHORT&&le&&(Q=le.RGBA16_EXT),N===s.SHORT&&le&&(Q=le.RGBA16_SNORM_EXT),N===s.UNSIGNED_SHORT_4_4_4_4&&(Q=s.RGBA4),N===s.UNSIGNED_SHORT_5_5_5_1&&(Q=s.RGB5_A1)}return(Q===s.R16F||Q===s.R32F||Q===s.RG16F||Q===s.RG32F||Q===s.RGBA16F||Q===s.RGBA32F)&&e.get("EXT_color_buffer_float"),Q}function d(b,S){let N;return b?S===null||S===jn||S===or?N=s.DEPTH24_STENCIL8:S===mn?N=s.DEPTH32F_STENCIL8:S===jr&&(N=s.DEPTH24_STENCIL8,Ge("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===jn||S===or?N=s.DEPTH_COMPONENT24:S===mn?N=s.DEPTH_COMPONENT32F:S===jr&&(N=s.DEPTH_COMPONENT16),N}function y(b,S){return R(b)===!0||b.isFramebufferTexture&&b.minFilter!==Bt&&b.minFilter!==Rt?Math.log2(Math.max(S.width,S.height))+1:b.mipmaps.length>0?b.mipmaps.length:b.isCompressedTexture&&Array.isArray(b.image)?S.mipmaps.length:1}function I(b){let S=new WeakRef(b);n.get(b).__ref=S,v.add(S),x.register(b,S,S)}function P(b){let S=n.get(b).__ref;S!==void 0&&(v.delete(S),x.unregister(S))}function L(b){D(b.target)}function H(b){U(b.target)}function D(b){b.removeEventListener("dispose",L),P(b),W(b),b.isVideoTexture&&u.delete(b),b.isHTMLTexture&&h.delete(b)}function U(b){b.removeEventListener("dispose",H),P(b),ie(b)}function z(){for(let b of v){let S=b.deref();S!==void 0&&(S.isRenderTarget===!0?U(S):D(S))}v.clear(),h.clear()}function W(b){let S=n.get(b);if(S.__webglInit===void 0)return;let N=b.source,j=p.get(N);if(j){let ee=j[S.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&G(b),Object.keys(j).length===0&&p.delete(N)}n.remove(b)}function G(b){let S=n.get(b);s.deleteTexture(S.__webglTexture);let N=b.source,j=p.get(N);delete j[S.__cacheKey],o.memory.textures--}function ie(b){let S=n.get(b);S.__depthDisposeCallback&&S.__depthDisposeCallback();let N=b.depthTexture;if(N&&N.renderTarget===b&&D(N),b.isWebGLCubeRenderTarget)for(let ee=0;ee<6;ee++){if(Array.isArray(S.__webglFramebuffer[ee]))for(let oe=0;oe<S.__webglFramebuffer[ee].length;oe++)s.deleteFramebuffer(S.__webglFramebuffer[ee][oe]);else s.deleteFramebuffer(S.__webglFramebuffer[ee]);S.__webglDepthbuffer&&s.deleteRenderbuffer(S.__webglDepthbuffer[ee])}else{if(Array.isArray(S.__webglFramebuffer))for(let ee=0;ee<S.__webglFramebuffer.length;ee++)s.deleteFramebuffer(S.__webglFramebuffer[ee]);else s.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&s.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&s.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let ee=0;ee<S.__webglColorRenderbuffer.length;ee++)S.__webglColorRenderbuffer[ee]&&s.deleteRenderbuffer(S.__webglColorRenderbuffer[ee]);S.__webglDepthRenderbuffer&&s.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let j=b.textures;for(let ee=0,oe=j.length;ee<oe;ee++){let le=n.get(j[ee]);le.__webglTexture&&(s.deleteTexture(le.__webglTexture),o.memory.textures--),n.remove(j[ee])}n.remove(b)}let X=0;function K(){X=0}function ce(){return X}function pe(b){X=b}function Pe(){let b=X;return b>=i.maxTextures&&Ge("WebGLTextures: Trying to use "+(b+1)+" texture units while this GPU supports only "+i.maxTextures),X+=1,b}function Z(b){let S=[];return S.push(b.wrapS),S.push(b.wrapT),S.push(b.wrapR||0),S.push(b.magFilter),S.push(b.minFilter),S.push(b.anisotropy),S.push(b.internalFormat),S.push(b.format),S.push(b.type),S.push(b.generateMipmaps),S.push(b.mipmapsAutoUpdate),S.push(b.premultiplyAlpha),S.push(b.flipY),S.push(b.unpackAlignment),S.push(b.colorSpace),S.join()}function ve(b,S){let N=n.get(b);if(b.isVideoTexture&&Ae(b),b.isRenderTargetTexture===!1&&b.isExternalTexture!==!0&&b.version>0&&N.__version!==b.version){let j=b.image;if(j===null)Ge("WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)Ge("WebGLRenderer: Texture marked for update but image is incomplete");else{Ze(N,b,S);return}}else b.isExternalTexture&&(N.__webglTexture=b.sourceTexture?b.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,N.__webglTexture,s.TEXTURE0+S)}function be(b,S){let N=n.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&N.__version!==b.version){Ze(N,b,S);return}else b.isExternalTexture&&(N.__webglTexture=b.sourceTexture?b.sourceTexture:null);t.bindTexture(s.TEXTURE_2D_ARRAY,N.__webglTexture,s.TEXTURE0+S)}function Le(b,S){let N=n.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&N.__version!==b.version){Ze(N,b,S);return}t.bindTexture(s.TEXTURE_3D,N.__webglTexture,s.TEXTURE0+S)}function Me(b,S){let N=n.get(b);if(b.version>0&&N.__version!==b.version){Mt(N,b,S);return}t.bindTexture(s.TEXTURE_CUBE_MAP,N.__webglTexture,s.TEXTURE0+S)}let Qe={[qn]:s.REPEAT,[On]:s.CLAMP_TO_EDGE,[Dr]:s.MIRRORED_REPEAT},ae={[Bt]:s.NEAREST,[Zr]:s.NEAREST_MIPMAP_NEAREST,[ta]:s.NEAREST_MIPMAP_LINEAR,[Rt]:s.LINEAR,[Yl]:s.LINEAR_MIPMAP_NEAREST,[Zn]:s.LINEAR_MIPMAP_LINEAR},re={[Qp]:s.NEVER,[Iu]:s.ALWAYS,[Yp]:s.LESS,[Cu]:s.LEQUAL,[qp]:s.EQUAL,[Pu]:s.GEQUAL,[Jp]:s.GREATER,[Kp]:s.NOTEQUAL};function Te(b,S){let N=S.magFilter,j=S.minFilter;if(S.type===mn&&S.format!==Di&&S.format!==Oi&&e.has("OES_texture_float_linear")===!1&&((N!==Bt||j!==Bt&&j!==Zr)&&ii("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),N=Bt,j=j!==Bt&&j!==Rt&&S.mipmaps.length>0?Zr:Bt),s.texParameteri(b,s.TEXTURE_WRAP_S,Qe[S.wrapS]),s.texParameteri(b,s.TEXTURE_WRAP_T,Qe[S.wrapT]),(b===s.TEXTURE_3D||b===s.TEXTURE_2D_ARRAY)&&s.texParameteri(b,s.TEXTURE_WRAP_R,Qe[S.wrapR]),s.texParameteri(b,s.TEXTURE_MAG_FILTER,ae[N]),s.texParameteri(b,s.TEXTURE_MIN_FILTER,ae[j]),S.compareFunction&&(s.texParameteri(b,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(b,s.TEXTURE_COMPARE_FUNC,re[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Bt||S.minFilter!==ta&&S.minFilter!==Zn||S.type===mn&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let ee=e.get("EXT_texture_filter_anisotropic");s.texParameterf(b,ee.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,i.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function Ue(b,S){let N=!1;b.__webglInit===void 0&&(b.__webglInit=!0,S.addEventListener("dispose",L),I(S));let j=S.source,ee=p.get(j);ee===void 0&&(ee={},p.set(j,ee));let oe=Z(S);if(oe!==b.__cacheKey){ee[oe]===void 0&&(ee[oe]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,N=!0),ee[oe].usedTimes++;let le=ee[b.__cacheKey];le!==void 0&&(ee[b.__cacheKey].usedTimes--,le.usedTimes===0&&G(S)),b.__cacheKey=oe,b.__webglTexture=ee[oe].texture}return N}function xe(b,S,N){return Math.floor(Math.floor(b/N)/S)}function ut(b,S,N,j){let oe=b.updateRanges;if(oe.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,S.width,S.height,N,j,S.data);else{oe.sort((De,B)=>De.start-B.start);let le=0;for(let De=1;De<oe.length;De++){let B=oe[le],se=oe[De],fe=B.start+B.count,ye=xe(se.start,S.width,4),Ee=xe(B.start,S.width,4);se.start<=fe+1&&ye===Ee&&xe(se.start+se.count-1,S.width,4)===ye?B.count=Math.max(B.count,se.start+se.count-B.start):(++le,oe[le]=se)}oe.length=le+1;let Q=t.getParameter(s.UNPACK_ROW_LENGTH),$=t.getParameter(s.UNPACK_SKIP_PIXELS),ge=t.getParameter(s.UNPACK_SKIP_ROWS);t.pixelStorei(s.UNPACK_ROW_LENGTH,S.width);for(let De=0,B=oe.length;De<B;De++){let se=oe[De],fe=Math.floor(se.start/4),ye=Math.ceil(se.count/4),Ee=fe%S.width,Re=Math.floor(fe/S.width),Ke=ye,de=1;t.pixelStorei(s.UNPACK_SKIP_PIXELS,Ee),t.pixelStorei(s.UNPACK_SKIP_ROWS,Re),t.texSubImage2D(s.TEXTURE_2D,0,Ee,Re,Ke,de,N,j,S.data)}b.clearUpdateRanges(),t.pixelStorei(s.UNPACK_ROW_LENGTH,Q),t.pixelStorei(s.UNPACK_SKIP_PIXELS,$),t.pixelStorei(s.UNPACK_SKIP_ROWS,ge)}}function Ze(b,S,N){let j=s.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(j=s.TEXTURE_2D_ARRAY),S.isData3DTexture&&(j=s.TEXTURE_3D);let ee=Ue(b,S),oe=S.source;t.bindTexture(j,b.__webglTexture,s.TEXTURE0+N);let le=n.get(oe);if(oe.version!==le.__version||ee===!0){if(t.activeTexture(s.TEXTURE0+N),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let de=mt.getPrimaries(mt.workingColorSpace),dt=S.colorSpace===ps?null:mt.getPrimaries(S.colorSpace),Ve=S.colorSpace===ps||de===dt?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ve)}t.pixelStorei(s.UNPACK_ALIGNMENT,S.unpackAlignment);let $=M(S.image,!1,i.maxTextureSize);$=me(S,$);let ge=r.convert(S.format,S.colorSpace),De=r.convert(S.type),B=w(S.internalFormat,ge,De,S.normalized,S.colorSpace,S.isVideoTexture);Te(j,S);let se,fe=S.mipmaps,ye=S.isVideoTexture!==!0,Ee=le.__version===void 0||ee===!0,Re=oe.dataReady,Ke=y(S,$);if(S.isDepthTexture)B=d(S.format===Oi,S.type),Ee&&(ye?t.texStorage2D(s.TEXTURE_2D,1,B,$.width,$.height):t.texImage2D(s.TEXTURE_2D,0,B,$.width,$.height,0,ge,De,null));else if(S.isDataTexture)if(fe.length>0){ye&&Ee&&t.texStorage2D(s.TEXTURE_2D,Ke,B,fe[0].width,fe[0].height);for(let de=0,dt=fe.length;de<dt;de++)se=fe[de],ye?Re&&t.texSubImage2D(s.TEXTURE_2D,de,0,0,se.width,se.height,ge,De,se.data):t.texImage2D(s.TEXTURE_2D,de,B,se.width,se.height,0,ge,De,se.data);S.generateMipmaps=!1}else ye?(Ee&&t.texStorage2D(s.TEXTURE_2D,Ke,B,$.width,$.height),Re&&ut(S,$,ge,De)):t.texImage2D(s.TEXTURE_2D,0,B,$.width,$.height,0,ge,De,$.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){ye&&Ee&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Ke,B,fe[0].width,fe[0].height,$.depth);for(let de=0,dt=fe.length;de<dt;de++)if(se=fe[de],S.format!==kn)if(ge!==null)if(ye){if(Re)if(S.layerUpdates.size>0){let Ve=zu(se.width,se.height,S.format,S.type);for(let Ce of S.layerUpdates){let pt=se.data.subarray(Ce*Ve/se.data.BYTES_PER_ELEMENT,(Ce+1)*Ve/se.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,de,0,0,Ce,se.width,se.height,1,ge,pt)}}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,de,0,0,0,se.width,se.height,$.depth,ge,se.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,de,B,se.width,se.height,$.depth,0,se.data,0,0);else Ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ye?Re&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,de,0,0,0,se.width,se.height,$.depth,ge,De,se.data):t.texImage3D(s.TEXTURE_2D_ARRAY,de,B,se.width,se.height,$.depth,0,ge,De,se.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{ye&&Ee&&t.texStorage2D(s.TEXTURE_2D,Ke,B,fe[0].width,fe[0].height);for(let de=0,dt=fe.length;de<dt;de++)se=fe[de],S.format!==kn?ge!==null?ye?Re&&t.compressedTexSubImage2D(s.TEXTURE_2D,de,0,0,se.width,se.height,ge,se.data):t.compressedTexImage2D(s.TEXTURE_2D,de,B,se.width,se.height,0,se.data):Ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ye?Re&&t.texSubImage2D(s.TEXTURE_2D,de,0,0,se.width,se.height,ge,De,se.data):t.texImage2D(s.TEXTURE_2D,de,B,se.width,se.height,0,ge,De,se.data)}else if(S.isDataArrayTexture)if(ye){if(Ee&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Ke,B,$.width,$.height,$.depth),Re)if(S.layerUpdates.size>0){let de=zu($.width,$.height,S.format,S.type);for(let dt of S.layerUpdates){let Ve=$.data.subarray(dt*de/$.data.BYTES_PER_ELEMENT,(dt+1)*de/$.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,dt,$.width,$.height,1,ge,De,Ve)}S.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,$.width,$.height,$.depth,ge,De,$.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,B,$.width,$.height,$.depth,0,ge,De,$.data);else if(S.isData3DTexture)ye?(Ee&&t.texStorage3D(s.TEXTURE_3D,Ke,B,$.width,$.height,$.depth),Re&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,$.width,$.height,$.depth,ge,De,$.data)):t.texImage3D(s.TEXTURE_3D,0,B,$.width,$.height,$.depth,0,ge,De,$.data);else if(S.isFramebufferTexture){if(Ee)if(ye)t.texStorage2D(s.TEXTURE_2D,Ke,B,$.width,$.height);else{let de=$.width,dt=$.height;for(let Ve=0;Ve<Ke;Ve++)t.texImage2D(s.TEXTURE_2D,Ve,B,de,dt,0,ge,De,null),de>>=1,dt>>=1}}else if(S.isHTMLTexture){if(typeof s.texElementSubImage2D=="function"){let de=s.canvas;if(de.getAttribute("content")!=="drawable"&&de.setAttribute("content","drawable"),$.hasAttribute("drawable")||$.setAttribute("drawable",""),$.parentNode!==de){de.appendChild($),h.add(S),de.onpaint=pt=>{let Zt=pt.changedElements;for(let di of h)Zt.includes(di.image)&&(di.needsUpdate=!0)},de.requestPaint();return}let dt;try{dt=de.getElementImageDefaultSize($)}catch(pt){if(pt.name!=="InvalidStateError")throw pt;de.requestPaint();return}let Ve=Math.ceil(dt.width),Ce=Math.ceil(dt.height);if(Ve===0||Ce===0)return;(Ee||b.__width!==Ve||b.__height!==Ce)&&(t.texImage2D(s.TEXTURE_2D,0,s.RGBA8,Ve,Ce,0,s.RGBA,s.UNSIGNED_BYTE,null),b.__width=Ve,b.__height=Ce),s.texElementSubImage2D(s.TEXTURE_2D,0,0,0,$,{width:Ve,height:Ce}),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(fe.length>0){if(ye&&Ee){let de=ue(fe[0]);t.texStorage2D(s.TEXTURE_2D,Ke,B,de.width,de.height)}for(let de=0,dt=fe.length;de<dt;de++)se=fe[de],ye?Re&&t.texSubImage2D(s.TEXTURE_2D,de,0,0,ge,De,se):t.texImage2D(s.TEXTURE_2D,de,B,ge,De,se);S.generateMipmaps=!1}else if(ye){if(Ee){let de=ue($);t.texStorage2D(s.TEXTURE_2D,Ke,B,de.width,de.height)}Re&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,ge,De,$)}else t.texImage2D(s.TEXTURE_2D,0,B,ge,De,$);R(S)&&S.mipmapsAutoUpdate===!0&&_(j),le.__version=oe.version,S.onUpdate&&S.onUpdate(S)}b.__version=S.version}function Mt(b,S,N){if(S.image.length!==6)return;let j=Ue(b,S),ee=S.source;t.bindTexture(s.TEXTURE_CUBE_MAP,b.__webglTexture,s.TEXTURE0+N);let oe=n.get(ee);if(ee.version!==oe.__version||j===!0){t.activeTexture(s.TEXTURE0+N);let le=mt.getPrimaries(mt.workingColorSpace),Q=S.colorSpace===ps?null:mt.getPrimaries(S.colorSpace),$=S.colorSpace===ps||le===Q?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(s.UNPACK_ALIGNMENT,S.unpackAlignment),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,$);let ge=S.isCompressedTexture||S.image[0].isCompressedTexture,De=S.image[0]&&S.image[0].isDataTexture,B=[];for(let Ce=0;Ce<6;Ce++)!ge&&!De?B[Ce]=M(S.image[Ce],!0,i.maxCubemapSize):B[Ce]=De?S.image[Ce].image:S.image[Ce],B[Ce]=me(S,B[Ce]);let se=B[0],fe=r.convert(S.format,S.colorSpace),ye=r.convert(S.type),Ee=w(S.internalFormat,fe,ye,S.normalized,S.colorSpace),Re=S.isVideoTexture!==!0,Ke=oe.__version===void 0||j===!0,de=ee.dataReady,dt=y(S,se);Te(s.TEXTURE_CUBE_MAP,S);let Ve;if(S.isDepthTexture){if(Ee=d(S.format===Oi,S.type),Ke)if(Re)t.texStorage2D(s.TEXTURE_CUBE_MAP,1,Ee,se.width,se.height);else for(let Ce=0;Ce<6;Ce++)t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,Ee,se.width,se.height,0,fe,ye,null)}else if(ge){Re&&Ke&&t.texStorage2D(s.TEXTURE_CUBE_MAP,dt,Ee,se.width,se.height);for(let Ce=0;Ce<6;Ce++){Ve=B[Ce].mipmaps;for(let pt=0;pt<Ve.length;pt++){let Zt=Ve[pt];S.format!==kn?fe!==null?Re?de&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,pt,0,0,Zt.width,Zt.height,fe,Zt.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,pt,Ee,Zt.width,Zt.height,0,Zt.data):Ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Re?de&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,pt,0,0,Zt.width,Zt.height,fe,ye,Zt.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,pt,Ee,Zt.width,Zt.height,0,fe,ye,Zt.data)}}}else{if(Ve=S.mipmaps,Re&&Ke){Ve.length>0&&dt++;let Ce=ue(B[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,dt,Ee,Ce.width,Ce.height)}for(let Ce=0;Ce<6;Ce++)if(De){Re?de&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,0,0,B[Ce].width,B[Ce].height,fe,ye,B[Ce].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,Ee,B[Ce].width,B[Ce].height,0,fe,ye,B[Ce].data);for(let pt=0;pt<Ve.length;pt++){let di=Ve[pt].image[Ce].image;Re?de&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,pt+1,0,0,di.width,di.height,fe,ye,di.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,pt+1,Ee,di.width,di.height,0,fe,ye,di.data)}}else{Re?de&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,0,0,fe,ye,B[Ce]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,Ee,fe,ye,B[Ce]);for(let pt=0;pt<Ve.length;pt++){let Zt=Ve[pt];Re?de&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,pt+1,0,0,fe,ye,Zt.image[Ce]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,pt+1,Ee,fe,ye,Zt.image[Ce])}}}R(S)&&S.mipmapsAutoUpdate===!0&&_(s.TEXTURE_CUBE_MAP),oe.__version=ee.version,S.onUpdate&&S.onUpdate(S)}b.__version=S.version}function ft(b,S,N,j,ee,oe){let le=r.convert(N.format,N.colorSpace),Q=r.convert(N.type),$=w(N.internalFormat,le,Q,N.normalized,N.colorSpace),ge=n.get(S),De=n.get(N);if(De.__renderTarget=S,!ge.__hasExternalTextures){let B=Math.max(1,S.width>>oe),se=Math.max(1,S.height>>oe);ee===s.TEXTURE_3D||ee===s.TEXTURE_2D_ARRAY?t.texImage3D(ee,oe,$,B,se,S.depth,0,le,Q,null):t.texImage2D(ee,oe,$,B,se,0,le,Q,null)}t.bindFramebuffer(s.FRAMEBUFFER,b),q(S)?l.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,j,ee,De.__webglTexture,0,te(S)):(ee===s.TEXTURE_2D||ee>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,j,ee,De.__webglTexture,oe),t.bindFramebuffer(s.FRAMEBUFFER,null)}function We(b,S,N){if(s.bindRenderbuffer(s.RENDERBUFFER,b),S.depthBuffer){let j=S.depthTexture,ee=j&&j.isDepthTexture?j.type:null,oe=d(S.stencilBuffer,ee),le=S.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;q(S)?l.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,te(S),oe,S.width,S.height):N?s.renderbufferStorageMultisample(s.RENDERBUFFER,te(S),oe,S.width,S.height):s.renderbufferStorage(s.RENDERBUFFER,oe,S.width,S.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,le,s.RENDERBUFFER,b)}else{let j=S.textures;for(let ee=0;ee<j.length;ee++){let oe=j[ee],le=r.convert(oe.format,oe.colorSpace),Q=r.convert(oe.type),$=w(oe.internalFormat,le,Q,oe.normalized,oe.colorSpace);q(S)?l.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,te(S),$,S.width,S.height):N?s.renderbufferStorageMultisample(s.RENDERBUFFER,te(S),$,S.width,S.height):s.renderbufferStorage(s.RENDERBUFFER,$,S.width,S.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function at(b,S,N){let j=S.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(s.FRAMEBUFFER,b),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ee=n.get(S.depthTexture);ee.__renderTarget=S;let oe=j?S.depthTexture.image[0]:S.depthTexture.image;(!ee.__webglTexture||oe.width!==S.width||oe.height!==S.height)&&(oe.width=S.width,oe.height=S.height,S.depthTexture.needsUpdate=!0),j?Me(S.depthTexture,0):ve(S.depthTexture,0);let le=ee.__webglTexture,Q=te(S),$=j?s.TEXTURE_CUBE_MAP_POSITIVE_X+N:s.TEXTURE_2D,ge=S.depthTexture.format===Oi?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(S.depthTexture.format===Di)q(S)?l.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ge,$,le,0,Q):s.framebufferTexture2D(s.FRAMEBUFFER,ge,$,le,0);else if(S.depthTexture.format===Oi)q(S)?l.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ge,$,le,0,Q):s.framebufferTexture2D(s.FRAMEBUFFER,ge,$,le,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function et(b){let S=n.get(b),N=b.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==b.depthTexture){let j=b.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),j){let ee=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,j.removeEventListener("dispose",ee)};j.addEventListener("dispose",ee),S.__depthDisposeCallback=ee}S.__boundDepthTexture=j}if(b.depthTexture&&!S.__autoAllocateDepthBuffer)if(N)for(let j=0;j<6;j++)at(S.__webglFramebuffer[j],b,j);else b.texture.mipmaps.length>0?at(S.__webglFramebuffer[0],b,0):at(S.__webglFramebuffer,b,0);else if(N){S.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(t.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer[j]),S.__webglDepthbuffer[j]===void 0)S.__webglDepthbuffer[j]=s.createRenderbuffer(),We(S.__webglDepthbuffer[j],b,!1);else{let ee=b.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,oe=S.__webglDepthbuffer[j];s.bindRenderbuffer(s.RENDERBUFFER,oe),s.framebufferRenderbuffer(s.FRAMEBUFFER,ee,s.RENDERBUFFER,oe)}}else if(b.texture.mipmaps.length>0?t.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=s.createRenderbuffer(),We(S.__webglDepthbuffer,b,!1);else{let ee=b.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,oe=S.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,oe),s.framebufferRenderbuffer(s.FRAMEBUFFER,ee,s.RENDERBUFFER,oe)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function St(b,S,N){let j=n.get(b);S!==void 0&&ft(j.__webglFramebuffer,b,b.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),N!==void 0&&et(b)}function zt(b){let S=b.texture,N=n.get(b),j=n.get(S);b.addEventListener("dispose",H),I(b);let ee=b.textures,oe=b.isWebGLCubeRenderTarget===!0,le=ee.length>1;if(le||(j.__webglTexture===void 0&&(j.__webglTexture=s.createTexture()),j.__version=S.version,o.memory.textures++),oe){N.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(S.mipmaps.length>0){N.__webglFramebuffer[Q]=[];for(let $=0;$<S.mipmaps.length;$++)N.__webglFramebuffer[Q][$]=s.createFramebuffer()}else N.__webglFramebuffer[Q]=s.createFramebuffer()}else{if(S.mipmaps.length>0){N.__webglFramebuffer=[];for(let Q=0;Q<S.mipmaps.length;Q++)N.__webglFramebuffer[Q]=s.createFramebuffer()}else N.__webglFramebuffer=s.createFramebuffer();if(le)for(let Q=0,$=ee.length;Q<$;Q++){let ge=n.get(ee[Q]);ge.__webglTexture===void 0&&(ge.__webglTexture=s.createTexture(),o.memory.textures++)}if(b.samples>0&&q(b)===!1){N.__webglMultisampledFramebuffer=s.createFramebuffer(),N.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,N.__webglMultisampledFramebuffer);for(let Q=0;Q<ee.length;Q++){let $=ee[Q];N.__webglColorRenderbuffer[Q]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,N.__webglColorRenderbuffer[Q]);let ge=r.convert($.format,$.colorSpace),De=r.convert($.type),B=w($.internalFormat,ge,De,$.normalized,$.colorSpace,b.isXRRenderTarget===!0),se=te(b);s.renderbufferStorageMultisample(s.RENDERBUFFER,se,B,b.width,b.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Q,s.RENDERBUFFER,N.__webglColorRenderbuffer[Q])}s.bindRenderbuffer(s.RENDERBUFFER,null),b.depthBuffer&&(N.__webglDepthRenderbuffer=s.createRenderbuffer(),We(N.__webglDepthRenderbuffer,b,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(oe){t.bindTexture(s.TEXTURE_CUBE_MAP,j.__webglTexture),Te(s.TEXTURE_CUBE_MAP,S);for(let Q=0;Q<6;Q++)if(S.mipmaps.length>0)for(let $=0;$<S.mipmaps.length;$++)ft(N.__webglFramebuffer[Q][$],b,S,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,$);else ft(N.__webglFramebuffer[Q],b,S,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);R(S)?_(s.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),t.unbindTexture()}else if(le){for(let Q=0,$=ee.length;Q<$;Q++){let ge=ee[Q],De=n.get(ge),B=s.TEXTURE_2D;(b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(B=b.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(B,De.__webglTexture),Te(B,ge),ft(N.__webglFramebuffer,b,ge,s.COLOR_ATTACHMENT0+Q,B,0),R(ge)&&_(B)}t.unbindTexture()}else{let Q=s.TEXTURE_2D;if((b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(Q=b.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(Q,j.__webglTexture),Te(Q,S),S.mipmaps.length>0)for(let $=0;$<S.mipmaps.length;$++)ft(N.__webglFramebuffer[$],b,S,s.COLOR_ATTACHMENT0,Q,$);else ft(N.__webglFramebuffer,b,S,s.COLOR_ATTACHMENT0,Q,0);R(S)?_(Q):S.mipmaps.length>0&&s.texParameteri(Q,s.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),t.unbindTexture()}b.depthBuffer&&et(b)}function E(b){let S=b.textures;for(let N=0,j=S.length;N<j;N++){let ee=S[N];if(R(ee)&&ee.mipmapsAutoUpdate===!0){let oe=T(b),le=n.get(ee).__webglTexture;t.bindTexture(oe,le),_(oe),t.unbindTexture()}}}let k=[];function V(b){if(b.samples>0){if(q(b)===!1){let S=b.textures,N=b.width,j=b.height,ee=s.COLOR_BUFFER_BIT,oe=b.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,le=n.get(b),Q=S.length>1;if(Q)for(let ge=0;ge<S.length;ge++)t.bindFramebuffer(s.FRAMEBUFFER,le.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ge,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,le.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ge,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,le.__webglMultisampledFramebuffer),b.texture.mipmaps.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,le.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,le.__webglFramebuffer);for(let ge=0;ge<S.length;ge++){if(b.resolveDepthBuffer&&(b.depthBuffer&&(ee|=s.DEPTH_BUFFER_BIT),b.stencilBuffer&&b.resolveStencilBuffer&&(ee|=s.STENCIL_BUFFER_BIT)),Q){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,le.__webglColorRenderbuffer[ge]);let De=n.get(S[ge]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,De,0)}s.blitFramebuffer(0,0,N,j,0,0,N,j,ee,s.NEAREST),a===!0&&(k.length=0,k.push(s.COLOR_ATTACHMENT0+ge),b.depthBuffer&&b.storeMultisampledDepthBuffer===!1&&k.push(oe),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,k))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),Q)for(let ge=0;ge<S.length;ge++){t.bindFramebuffer(s.FRAMEBUFFER,le.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ge,s.RENDERBUFFER,le.__webglColorRenderbuffer[ge]);let De=n.get(S[ge]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,le.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ge,s.TEXTURE_2D,De,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,le.__webglMultisampledFramebuffer)}else if(b.depthBuffer&&b.storeMultisampledDepthBuffer===!1&&a){let S=b.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[S])}}}function te(b){return Math.min(i.maxSamples,b.samples)}function q(b){let S=n.get(b);return b.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Ae(b){let S=o.render.frame;u.get(b)!==S&&(u.set(b,S),b.update())}function me(b,S){let N=b.colorSpace,j=b.format,ee=b.type;return b.isCompressedTexture===!0||b.isVideoTexture===!0||N!==vn&&N!==ps&&(mt.getTransfer(N)===Ct?(j!==kn||ee!==Tn)&&Ge("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Je("WebGLTextures: Unsupported texture color space:",N)),S}function ue(b){return typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement?(c.width=b.naturalWidth||b.width,c.height=b.naturalHeight||b.height):typeof VideoFrame<"u"&&b instanceof VideoFrame?(c.width=b.displayWidth,c.height=b.displayHeight):(c.width=b.width,c.height=b.height),c}this.allocateTextureUnit=Pe,this.resetTextureUnits=K,this.getTextureUnits=ce,this.setTextureUnits=pe,this.setTexture2D=ve,this.setTexture2DArray=be,this.setTexture3D=Le,this.setTextureCube=Me,this.rebindTextures=St,this.setupRenderTarget=zt,this.updateRenderTargetMipmap=E,this.updateMultisampleRenderTarget=V,this.setupDepthRenderbuffer=et,this.setupFrameBufferTexture=ft,this.useMultisampledRTT=q,this.dispose=z}function Dy(s,e){function t(n,i=ps){let r,o=mt.getTransfer(i);if(n===Tn)return s.UNSIGNED_BYTE;if(n===Jl)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Kl)return s.UNSIGNED_SHORT_5_5_5_1;if(n===bu)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===na)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===Su)return s.BYTE;if(n===Eu)return s.SHORT;if(n===jr)return s.UNSIGNED_SHORT;if(n===ql)return s.INT;if(n===jn)return s.UNSIGNED_INT;if(n===mn)return s.FLOAT;if(n===Kt)return s.HALF_FLOAT;if(n===Tu)return s.ALPHA;if(n===ia)return s.RGB;if(n===kn)return s.RGBA;if(n===Di)return s.DEPTH_COMPONENT;if(n===Oi)return s.DEPTH_STENCIL;if(n===ar)return s.RED;if(n===Zl)return s.RED_INTEGER;if(n===Is)return s.RG;if(n===jl)return s.RG_INTEGER;if(n===$l)return s.RGBA_INTEGER;if(n===sa||n===ra||n===oa||n===aa)if(o===Ct)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===sa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ra)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===oa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===aa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===sa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ra)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===oa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===aa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ec||n===tc||n===nc||n===ic)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ec)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===tc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===nc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ic)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===sc||n===rc||n===oc||n===ac||n===lc||n===la||n===cc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===sc||n===rc)return o===Ct?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===oc)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===ac)return r.COMPRESSED_R11_EAC;if(n===lc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===la)return r.COMPRESSED_RG11_EAC;if(n===cc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===hc||n===uc||n===fc||n===dc||n===pc||n===mc||n===gc||n===vc||n===xc||n===Ac||n===yc||n===Mc||n===_c||n===wc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===hc)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===uc)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===fc)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===dc)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===pc)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===mc)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===gc)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===vc)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===xc)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ac)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===yc)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Mc)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===_c)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===wc)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Sc||n===Ec||n===bc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Sc)return o===Ct?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ec)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===bc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Tc||n===Rc||n===ca||n===Cc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Tc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Rc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ca)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Cc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===or?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}var By=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ly=`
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

}`,Ku=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new zo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Gt({vertexShader:By,fragmentShader:Ly,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new It(new is(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Zu=class extends Bi{constructor(e,t){super();let n=this,i=null,r=1,o=null,l="local-floor",a=1,c=null,u=null,h=null,f=null,p=null,v=null,x=typeof XRWebGLBinding<"u",g=new Ku,m={},M=t.getContextAttributes(),R=null,_=null,T=[],w=[],d=new Ne,y=null,I=null,P=new $t;P.viewport=new nt;let L=new $t;L.viewport=new nt;let H=[P,L],D=new Wl,U=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let ve=T[Z];return ve===void 0&&(ve=new Ur,T[Z]=ve),ve.getTargetRaySpace()},this.getControllerGrip=function(Z){let ve=T[Z];return ve===void 0&&(ve=new Ur,T[Z]=ve),ve.getGripSpace()},this.getHand=function(Z){let ve=T[Z];return ve===void 0&&(ve=new Ur,T[Z]=ve),ve.getHandSpace()};function W(Z){let ve=w.indexOf(Z.inputSource);if(ve===-1)return;let be=T[ve];be!==void 0&&(be.update(Z.inputSource,Z.frame,c||o),be.dispatchEvent({type:Z.type,data:Z.inputSource}))}function G(){i.removeEventListener("select",W),i.removeEventListener("selectstart",W),i.removeEventListener("selectend",W),i.removeEventListener("squeeze",W),i.removeEventListener("squeezestart",W),i.removeEventListener("squeezeend",W),i.removeEventListener("end",G),i.removeEventListener("inputsourceschange",ie);for(let Z=0;Z<T.length;Z++){let ve=w[Z];ve!==null&&(w[Z]=null,T[Z].disconnect(ve))}U=null,z=null,g.reset();for(let Z in m)delete m[Z];if(e.setRenderTarget(R),p=null,f=null,h=null,i=null,_=null,Pe.stop(),n.isPresenting=!1,e.setPixelRatio(y),e.setSize(d.width,d.height,!1),I!==null){let Z=I.camera;Z.fov=I.fov,Z.zoom=I.zoom,Z.updateProjectionMatrix(),I=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&Ge("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){l=Z,n.isPresenting===!0&&Ge("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return h===null&&x&&(h=new XRWebGLBinding(i,t)),h},this.getFrame=function(){return v},this.getSession=function(){return i},this.setSession=async function(Z){if(i=Z,i!==null){if(R=e.getRenderTarget(),i.addEventListener("select",W),i.addEventListener("selectstart",W),i.addEventListener("selectend",W),i.addEventListener("squeeze",W),i.addEventListener("squeezestart",W),i.addEventListener("squeezeend",W),i.addEventListener("end",G),i.addEventListener("inputsourceschange",ie),M.xrCompatible!==!0&&await t.makeXRCompatible(),y=e.getPixelRatio(),e.getSize(d),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let be=null,Le=null,Me=null;M.depth&&(Me=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,be=M.stencil?Oi:Di,Le=M.stencil?or:jn);let Qe={colorFormat:t.RGBA8,depthFormat:Me,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(Qe),i.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),_=new en(f.textureWidth,f.textureHeight,{format:kn,type:Tn,depthTexture:new Ai(f.textureWidth,f.textureHeight,Le,void 0,void 0,void 0,void 0,void 0,void 0,be),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let be={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(i,t,be),i.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),_=new en(p.framebufferWidth,p.framebufferHeight,{format:kn,type:Tn,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(a),c=null,o=await i.requestReferenceSpace(l),Pe.setContext(i),Pe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function ie(Z){for(let ve=0;ve<Z.removed.length;ve++){let be=Z.removed[ve],Le=w.indexOf(be);Le>=0&&(w[Le]=null,T[Le].disconnect(be))}for(let ve=0;ve<Z.added.length;ve++){let be=Z.added[ve],Le=w.indexOf(be);if(Le===-1){for(let Qe=0;Qe<T.length;Qe++)if(Qe>=w.length){w.push(be),Le=Qe;break}else if(w[Qe]===null){w[Qe]=be,Le=Qe;break}if(Le===-1)break}let Me=T[Le];Me&&Me.connect(be)}}function X(Z,ve){ve===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(ve.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(i===null)return;let ve=Z.near,be=Z.far;g.texture!==null&&(g.depthNear>0&&(ve=g.depthNear),g.depthFar>0&&(be=g.depthFar)),D.near=L.near=P.near=ve,D.far=L.far=P.far=be,(U!==D.near||z!==D.far)&&(i.updateRenderState({depthNear:D.near,depthFar:D.far}),U=D.near,z=D.far),D.layers.mask=Z.layers.mask|6,P.layers.mask=D.layers.mask&-5,L.layers.mask=D.layers.mask&-3;let Le=Z.parent,Me=D.cameras;X(D,Le);for(let Qe=0;Qe<Me.length;Qe++)X(Me[Qe],Le);D.projectionMatrix.copy(P.projectionMatrix),D.projectionMatrixInverse.copy(P.projectionMatrixInverse),I===null&&Z.isPerspectiveCamera&&(I={camera:Z,fov:Z.fov,zoom:Z.zoom}),K(Z,D,Le)};function K(Z,ve,be){be===null?Z.matrix.copy(ve.matrixWorld):(Z.matrix.copy(be.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(ve.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(ve.projectionMatrix),Z.projectionMatrixInverse.copy(ve.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Ys*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(f===null&&p===null))return a},this.setFoveation=function(Z){a=Z,f!==null&&(f.fixedFoveation=Z),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Z)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(D)},this.getCameraTexture=function(Z){return m[Z]};let ce=null;function pe(Z,ve){if(u=ve.getViewerPose(c||o),v=ve,u!==null){let be=u.views;p!==null&&(e.setRenderTargetFramebuffer(_,p.framebuffer),e.setRenderTarget(_));let Le=!1;be.length!==D.cameras.length&&(D.cameras.length=0,Le=!0);for(let re=0;re<be.length;re++){let Te=be[re],Ue=null;if(p!==null)Ue=p.getViewport(Te);else{let ut=h.getViewSubImage(f,Te);Ue=ut.viewport,re===0&&(e.setRenderTargetTextures(_,ut.colorTexture,ut.depthStencilTexture),e.setRenderTarget(_))}let xe=H[re];xe===void 0&&(xe=new $t,xe.layers.enable(re),xe.viewport=new nt,H[re]=xe),xe.matrix.fromArray(Te.transform.matrix),xe.matrix.decompose(xe.position,xe.quaternion,xe.scale),xe.projectionMatrix.fromArray(Te.projectionMatrix),xe.projectionMatrixInverse.copy(xe.projectionMatrix).invert(),xe.viewport.set(Ue.x,Ue.y,Ue.width,Ue.height),re===0&&(D.matrix.copy(xe.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),Le===!0&&D.cameras.push(xe)}let Me=i.enabledFeatures;if(Me&&Me.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){h=n.getBinding();let re=h.getDepthInformation(be[0]);re&&re.isValid&&re.texture&&g.init(re,i.renderState)}if(Me&&Me.includes("camera-access")&&x){e.state.unbindTexture(),h=n.getBinding();for(let re=0;re<be.length;re++){let Te=be[re].camera;if(Te){let Ue=m[Te];Ue||(Ue=new zo,m[Te]=Ue);let xe=h.getCameraImage(Te);Ue.sourceTexture=xe}}}}for(let be=0;be<T.length;be++){let Le=w[be],Me=T[be];Le!==null&&Me!==void 0&&Me.update(Le,ve,c||o)}ce&&ce(Z,ve),ve.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ve}),v=null}let Pe=new bm;Pe.setAnimationLoop(pe),this.setAnimationLoop=function(Z){ce=Z},this.dispose=function(){}}},Ny=new ke,Fm=new tt;Fm.set(-1,0,0,0,1,0,0,0,1);function Fy(s,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,Uu(s)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function i(g,m,M,R,_){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),h(g,m)):m.isMeshPhongMaterial?(r(g,m),u(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),f(g,m),m.isMeshPhysicalMaterial&&p(g,m,_)):m.isMeshMatcapMaterial?(r(g,m),v(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),x(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&l(g,m)):m.isPointsMaterial?a(g,m,M,R):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===An&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===An&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let M=e.get(m),R=M.envMap,_=M.envMapRotation;R&&(g.envMap.value=R,g.envMapRotation.value.setFromMatrix4(Ny.makeRotationFromEuler(_)).transpose(),R.isCubeTexture&&R.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Fm),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function l(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function a(g,m,M,R){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*M,g.scale.value=R*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function u(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function h(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function f(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function p(g,m,M){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===An&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=M.texture,g.transmissionSamplerSize.value.set(M.width,M.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function v(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){let M=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(M.matrixWorld),g.nearDistance.value=M.shadow.camera.near,g.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Uy(s,e,t,n){let i={},r={};function o(M,R){let _=R.program;n.uniformBlockBinding(M,_,i[M.id])}function l(M,R){let _=i[M.id];_===void 0&&(v(M),_=a(M),i[M.id]=_,M.addEventListener("dispose",g));let T=R.program;n.updateUBOMapping(M,T);let w=e.render.frame;r[M.id]!==w&&(c(M),r[M.id]=w)}function a(M){let R=s.createBuffer(),_=M.__size,T=M.usage;return s.bindBuffer(s.UNIFORM_BUFFER,R),s.bufferData(s.UNIFORM_BUFFER,_,T),s.bindBuffer(s.UNIFORM_BUFFER,null),R}function c(M){let R=i[M.id],_=M.uniforms,T=M.__cache;s.bindBuffer(s.UNIFORM_BUFFER,R);for(let w=0,d=_.length;w<d;w++){let y=_[w];if(Array.isArray(y))for(let I=0,P=y.length;I<P;I++)u(y[I],w,I,T);else u(y,w,0,T)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function u(M,R,_,T){if(f(M,R,_,T)===!0){let w=M.__offset,d=M.value;if(Array.isArray(d)){let y=0;for(let I=0;I<d.length;I++){let P=d[I],L=x(P,!0);h(P,M.__data,y),y+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else h(d,M.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,w,M.__data)}}function h(M,R,_){typeof M=="number"||typeof M=="boolean"?R[_]=M:M.isMatrix3?(R[_]=M.elements[0],R[_+1]=M.elements[1],R[_+2]=M.elements[2],R[_+3]=0,R[_+4]=M.elements[3],R[_+5]=M.elements[4],R[_+6]=M.elements[5],R[_+7]=0,R[_+8]=M.elements[6],R[_+9]=M.elements[7],R[_+10]=M.elements[8],R[_+11]=0):ArrayBuffer.isView(M)?R.set(M.subarray(0,R.length-_),_):M.toArray(R,_)}function f(M,R,_,T){let w=M.value,d=R+"_"+_;if(Array.isArray(w)){T[d]===void 0&&(T[d]=[]);let y=T[d],I=!1;for(let P=0;P<w.length;P++)p(w[P],y,P)===!0&&(I=!0);return I}return p(w,T,d)}function p(M,R,_){if(R[_]===void 0)return typeof M=="number"||typeof M=="boolean"?R[_]=M:ArrayBuffer.isView(M)?R[_]=M.slice():R[_]=M.clone(),!0;{let T=R[_];if(typeof M=="number"||typeof M=="boolean"){if(T!==M)return R[_]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(T.equals(M)===!1)return T.copy(M),!0}}return!1}function v(M){let R=M.uniforms,_=0,T=16;for(let d=0,y=R.length;d<y;d++){let I=Array.isArray(R[d])?R[d]:[R[d]];for(let P=0,L=I.length;P<L;P++){let H=I[P],D=Array.isArray(H.value)?H.value:[H.value],U=Array.isArray(R[d])||Array.isArray(H.value),z=_;for(let G=0,ie=D.length;G<ie;G++){let X=D[G],K=x(X,U),ce=_%T,pe=ce%K.boundary,Pe=ce+pe;_+=pe,Pe!==0&&T-Pe<K.storage&&(_+=T-Pe),G===0&&(z=_),_+=K.storage}let W=H.type==="int"?Int32Array:H.type==="uint"?Uint32Array:Float32Array;H.__data=new W((_-z)/Float32Array.BYTES_PER_ELEMENT),H.__offset=z}}let w=_%T;return w>0&&(_+=T-w),M.__size=_,M.__cache={},this}function x(M,R){let _={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(_.boundary=4,_.storage=4):M.isVector2?(_.boundary=8,_.storage=8):M.isVector3||M.isColor?(_.boundary=16,_.storage=12):M.isVector4?(_.boundary=16,_.storage=16):M.isMatrix3?(_.boundary=16,_.storage=48):M.isMatrix4?(_.boundary=16,_.storage=64):M.isTexture?Ge("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(_.boundary=16,_.storage=M.byteLength):Ge("WebGLRenderer: Unsupported uniform value type.",M),R===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function g(M){let R=M.target;R.removeEventListener("dispose",g),s.deleteBuffer(i[R.id]),delete i[R.id],delete r[R.id]}function m(){for(let M in i)s.deleteBuffer(i[M]);i={},r={}}return{bind:o,update:l,dispose:m}}var Hy=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ki=null;function Oy(){return ki===null&&(ki=new Nn(Hy,16,16,Is,Kt),ki.name="DFG_LUT",ki.minFilter=Rt,ki.magFilter=Rt,ki.wrapS=On,ki.wrapT=On,ki.generateMipmaps=!1,ki.needsUpdate=!0),ki}var Fc=class{constructor(e={}){let{canvas:t=Zp(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:l=!1,premultipliedAlpha:a=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1,outputBufferType:p=Tn}=e;this.isWebGLRenderer=!0;let v;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");v=n.getContextAttributes().alpha}else v=o;let x=p,g=new Set([$l,jl,Zl]),m=new Set([Tn,jn,jr,or,Jl,Kl]),M=new Uint32Array(4),R=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[],intensity:[]},T=null,w=null,d=[],y=[],I=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Hi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,L=!1,H=null,D=null,U=null,z=null;this._outputColorSpace=Jt;let W=0,G=0,ie=null,X=-1,K=null,ce=new nt,pe=new nt,Pe=null,Z=new Fe(0),ve=0,be=t.width,Le=t.height,Me=1,Qe=null,ae=null,re=new nt(0,0,be,Le),Te=new nt(0,0,be,Le),Ue=!1,xe=new Li,ut=new Pl,Ze=!1,Mt=!1,ft=new ke,We=new F,at=new nt,et={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},St=!1;function zt(){return ie===null?Me:1}let E=n;function k(C,O){return t.getContext(C,O)}let V,te,q,Ae,me,ue,b,S,N,j,ee,oe,le,Q,$,ge,De,B,se,fe,ye,Ee,Re;try{let C={alpha:!0,depth:i,stencil:r,antialias:l,premultipliedAlpha:a,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",dt,!1),t.addEventListener("webglcontextrestored",Ve,!1),t.addEventListener("webglcontextcreationerror",Ce,!1),E===null){let O="webgl2";if(E=k(O,C),E===null)throw k(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ke()}catch(C){throw t.removeEventListener("webglcontextlost",dt,!1),t.removeEventListener("webglcontextrestored",Ve,!1),t.removeEventListener("webglcontextcreationerror",Ce,!1),Je("WebGLRenderer: "+C.message),C}function Ke(){V=new K1(E),V.init(),ye=new Dy(E,V),te=new O1(E,V,e,ye),q=new Py(E,V),te.reversedDepthBuffer&&f&&q.buffers.depth.setReversed(!0),D=E.createFramebuffer(),U=E.createFramebuffer(),z=E.createFramebuffer(),Ae=new $1(E),me=new gy,ue=new Iy(E,V,q,me,te,ye,Ae),b=new J1(P),S=new jg(E),Ee=new U1(E,S),N=new Z1(E,S,Ae,Ee),j=new tA(E,N,S,Ee,Ae),B=new eA(E,te,ue),$=new z1(me),ee=new my(P,b,V,te,Ee,$),oe=new Fy(P,me),le=new xy,Q=new Sy(V),De=new F1(P,b,q,j,v,a),ge=new Cy(P,j,te),Re=new Uy(E,Ae,te,q),se=new H1(E,V,Ae),fe=new j1(E,V,Ae),Ae.programs=ee.programs,P.capabilities=te,P.extensions=V,P.properties=me,P.renderLists=le,P.shadowMap=ge,P.state=q,P.info=Ae}x!==Tn&&(I=new iA(x,t.width,t.height,l,i,r));let de=new Zu(P,E);this.xr=de,this.getContext=function(){return E},this.getContextAttributes=function(){return E.getContextAttributes()},this.forceContextLoss=function(){let C=V.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=V.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return Me},this.setPixelRatio=function(C){C===void 0||C===Me||(Me=C,this.setSize(be,Le,!1))},this.getSize=function(C){return C.set(be,Le)},this.setSize=function(C,O,ne=!0){if(de.isPresenting){Ge("WebGLRenderer: Can't change size while VR device is presenting.");return}be=C,Le=O,t.width=Math.floor(C*Me),t.height=Math.floor(O*Me),ne===!0&&(t.style.width=C+"px",t.style.height=O+"px"),I!==null&&I.setSize(t.width,t.height),this.setViewport(0,0,C,O)},this.getDrawingBufferSize=function(C){return C.set(be*Me,Le*Me).floor()},this.setDrawingBufferSize=function(C,O,ne){be=C,Le=O,Me=ne,t.width=Math.floor(C*ne),t.height=Math.floor(O*ne),I!==null&&I.setSize(t.width,t.height),this.setViewport(0,0,C,O)},this.setEffects=function(C){if(x===Tn){Je("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let O=0;O<C.length;O++)if(C[O].isOutputPass===!0){Ge("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy(ce)},this.getViewport=function(C){return C.copy(re)},this.setViewport=function(C,O,ne,Y){C.isVector4?re.set(C.x,C.y,C.z,C.w):re.set(C,O,ne,Y),q.viewport(ce.copy(re).multiplyScalar(zt()).round())},this.getScissor=function(C){return C.copy(Te)},this.setScissor=function(C,O,ne,Y){C.isVector4?Te.set(C.x,C.y,C.z,C.w):Te.set(C,O,ne,Y),q.scissor(pe.copy(Te).multiplyScalar(zt()).round())},this.getScissorTest=function(){return Ue},this.setScissorTest=function(C){q.setScissorTest(Ue=C)},this.setOpaqueSort=function(C){Qe=C},this.setTransparentSort=function(C){ae=C},this.getClearColor=function(C){return C.copy(De.getClearColor())},this.setClearColor=function(){De.setClearColor(...arguments)},this.getClearAlpha=function(){return De.getClearAlpha()},this.setClearAlpha=function(){De.setClearAlpha(...arguments)},this.clear=function(C=!0,O=!0,ne=!0){let Y=0;if(C){let J=!1;if(ie!==null){let _e=ie.texture.format;J=g.has(_e)}if(J){let _e=ie.texture.type,He=m.has(_e),we=De.getClearColor(),Be=De.getClearAlpha(),Ye=we.r,je=we.g,yt=we.b;He?(M[0]=Ye,M[1]=je,M[2]=yt,M[3]=Be,E.clearBufferuiv(E.COLOR,0,M)):(R[0]=Ye,R[1]=je,R[2]=yt,R[3]=Be,E.clearBufferiv(E.COLOR,0,R))}else Y|=E.COLOR_BUFFER_BIT}O&&(Y|=E.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ne&&(Y|=E.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Y!==0&&E.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(C){C.setRenderer(this),H=C},this.dispose=function(){t.removeEventListener("webglcontextlost",dt,!1),t.removeEventListener("webglcontextrestored",Ve,!1),t.removeEventListener("webglcontextcreationerror",Ce,!1),I!==null&&I.dispose(),De.dispose(),le.dispose(),Q.dispose(),ue.dispose(),me.dispose(),b.dispose(),j.dispose(),N.dispose(),Ee.dispose(),Re.dispose(),ee.dispose(),de.dispose(),de.removeEventListener("sessionstart",Md),de.removeEventListener("sessionend",_d),Us.stop()};function dt(C){C.preventDefault(),Po("WebGLRenderer: Context Lost."),L=!0}function Ve(){Po("WebGLRenderer: Context Restored."),L=!1;let C=Ae.autoReset,O=ge.enabled,ne=ge.autoUpdate,Y=ge.needsUpdate,J=ge.type;Ke(),Ae.autoReset=C,ge.enabled=O,ge.autoUpdate=ne,ge.needsUpdate=Y,ge.type=J}function Ce(C){Je("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function pt(C){let O=C.target;O.removeEventListener("dispose",pt),Zt(O)}function Zt(C){di(C),me.remove(C)}function di(C){let O=me.get(C).programs;O!==void 0&&(O.forEach(function(ne){ee.releaseProgram(ne)}),(C.isShaderMaterial||C.isNodeMaterial)&&ee.releaseShaderCache(C))}this.renderBufferDirect=function(C,O,ne,Y,J,_e){O===null&&(O=et);let He=J.isMesh&&J.matrixWorld.determinantAffine()<0,we=V0(C,O,ne,Y,J);q.setMaterial(Y,He);let Be=ne.index,Ye=1;if(Y.wireframe===!0){if(Be=N.getWireframeAttribute(ne),Be===void 0)return;Ye=2}let je=ne.drawRange,yt=ne.attributes.position,ze=je.start*Ye,xt=(je.start+je.count)*Ye;_e!==null&&(ze=Math.max(ze,_e.start*Ye),xt=Math.min(xt,(_e.start+_e.count)*Ye)),Be!==null?(ze=Math.max(ze,0),xt=Math.min(xt,Be.count)):yt!=null&&(ze=Math.max(ze,0),xt=Math.min(xt,yt.count));let Yt=xt-ze;if(Yt<0||Yt===1/0)return;Ee.setup(J,Y,we,ne,Be);let Ht,Lt=se;if(Be!==null&&(Ht=S.get(Be),Lt=fe,Lt.setIndex(Ht)),J.isMesh)Y.wireframe===!0?(q.setLineWidth(Y.wireframeLinewidth*zt()),Lt.setMode(E.LINES)):Lt.setMode(E.TRIANGLES);else if(J.isLine){let wn=Y.linewidth;wn===void 0&&(wn=1),q.setLineWidth(wn*zt()),J.isLineSegments?Lt.setMode(E.LINES):J.isLineLoop?Lt.setMode(E.LINE_LOOP):Lt.setMode(E.LINE_STRIP)}else J.isPoints?Lt.setMode(E.POINTS):J.isSprite&&Lt.setMode(E.TRIANGLES);if(J.isBatchedMesh)if(V.get("WEBGL_multi_draw"))Lt.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{let wn=J._multiDrawStarts,Oe=J._multiDrawCounts,In=J._multiDrawCount,Et=Be?S.get(Be).bytesPerElement:1,Hs=me.get(Y).currentProgram.getUniforms();for(let Sn=0;Sn<In;Sn++)Hs.setValue(E,"_gl_DrawID",Sn),Lt.render(wn[Sn]/Et,Oe[Sn])}else if(J.isInstancedMesh)Lt.renderInstances(ze,Yt,J.count);else if(ne.isInstancedBufferGeometry){let wn=ne._maxInstanceCount!==void 0?ne._maxInstanceCount:1/0,Oe=Math.min(ne.instanceCount,wn);Lt.renderInstances(ze,Yt,Oe)}else Lt.render(ze,Yt)};function yd(C,O,ne,Y){H!==null&&C.isNodeMaterial&&H.setObject(Y,C),Ze===!0&&$.setState(C,ne,!1),C.transparent===!0&&C.side===Dt&&C.forceSinglePass===!1?(C.side=An,C.needsUpdate=!0,go(C,O,Y),C.side=Ui,C.needsUpdate=!0,go(C,O,Y),C.side=Dt):go(C,O,Y)}this.compile=function(C,O,ne=null){ne===null&&(ne=C),H!==null&&H.renderStart(C,O,ne),w=Q.get(ne),w.init(O),y.push(w),ne.traverseVisible(function(J){J.isLight&&J.layers.test(O.layers)&&(w.pushLight(J),J.castShadow&&w.pushShadow(J))}),C!==ne&&C.traverseVisible(function(J){J.isLight&&J.layers.test(O.layers)&&(w.pushLight(J),J.castShadow&&w.pushShadow(J))}),w.setupLights(),H!==null&&H.updateLights(w.state.lightsArray),Mt=this.localClippingEnabled,Ze=$.init(this.clippingPlanes,Mt),Ze===!0&&$.setGlobalState(this.clippingPlanes,O),H!==null&&ge.render(w.state.shadowsArray,ne,O);let Y=new Set;return C.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;let _e=J.material;if(_e)if(Array.isArray(_e))for(let He=0;He<_e.length;He++){let we=_e[He];yd(we,ne,O,J),Y.add(we)}else yd(_e,ne,O,J),Y.add(_e)}),w=y.pop(),H!==null&&H.renderEnd(),Y},this.compileAsync=function(C,O,ne=null){let Y=this.compile(C,O,ne);return new Promise(J=>{function _e(){if(Y.forEach(function(He){let Be=me.get(He).currentProgram;(Be===void 0||Be.isReady())&&Y.delete(He)}),Y.size===0){J(C);return}setTimeout(_e,10)}V.get("KHR_parallel_shader_compile")!==null?_e():setTimeout(_e,10)})};let Rh=null;function z0(C){Rh&&Rh(C)}function Md(){Us.stop()}function _d(){Us.start()}let Us=new bm;Us.setAnimationLoop(z0),typeof self<"u"&&Us.setContext(self),this.setAnimationLoop=function(C){Rh=C,de.setAnimationLoop(C),C===null?Us.stop():Us.start()},de.addEventListener("sessionstart",Md),de.addEventListener("sessionend",_d),this.render=function(C,O){if(O!==void 0&&O.isCamera!==!0){Je("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;H!==null&&H.renderStart(C,O);let ne=de.enabled===!0&&de.isPresenting===!0,Y=I!==null&&(ie===null||ne)&&I.begin(P,ie);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),de.enabled===!0&&de.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(de.cameraAutoUpdate===!0&&de.updateCamera(O),O=de.getCamera()),C.isScene===!0&&C.onBeforeRender(P,C,O,ie),w=Q.get(C,y.length),w.init(O),w.state.textureUnits=ue.getTextureUnits(),y.push(w),ft.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera?ut.setFromArrayCamera(O):xe.setFromProjectionMatrix(ft,ni,O.reversedDepth),Mt=this.localClippingEnabled,Ze=$.init(this.clippingPlanes,Mt),T=le.get(C,d.length),T.init(),d.push(T),this.info.render.frame++,de.enabled===!0&&de.isPresenting===!0){let He=P.xr.getDepthSensingMesh();He!==null&&Ch(He,O,-1/0,P.sortObjects)}Ch(C,O,0,P.sortObjects),T.finish(),H!==null&&H.updateLights(w.state.lightsArray),P.sortObjects===!0&&T.sort(Qe,ae),St=de.enabled===!1||de.isPresenting===!1||de.hasDepthSensing()===!1,St&&De.addToRenderList(T,C),this.info.autoReset===!0&&this.info.reset(),Ze===!0&&$.beginShadows();let J=w.state.shadowsArray;if(ge.render(J,C,O),Ze===!0&&$.endShadows(),(Y&&I.hasRenderPass())===!1){let He=T.opaque,we=T.transmissive;if(w.setupLights(),O.isArrayCamera){let Be=O.cameras;if(we.length>0)for(let Ye=0,je=Be.length;Ye<je;Ye++){let yt=Be[Ye];Sd(He,we,C,yt)}St&&De.render(C);for(let Ye=0,je=Be.length;Ye<je;Ye++){let yt=Be[Ye];wd(T,C,yt,yt.viewport)}}else we.length>0&&Sd(He,we,C,O),St&&De.render(C),wd(T,C,O)}ie!==null&&G===0&&(ue.updateMultisampleRenderTarget(ie),ue.updateRenderTargetMipmap(ie)),Y&&I.end(P),C.isScene===!0&&C.onAfterRender(P,C,O),Ee.resetDefaultState(),X=-1,K=null,y.pop(),y.length>0?(w=y[y.length-1],ue.setTextureUnits(w.state.textureUnits),Ze===!0&&$.setGlobalState(P.clippingPlanes,w.state.camera)):w=null,d.pop(),d.length>0?T=d[d.length-1]:T=null,H!==null&&H.renderEnd()};function Ch(C,O,ne,Y){if(C.visible===!1)return;if(C.layers.test(O.layers)){if(C.isGroup)ne=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(O);else if(C.isLight)w.pushLight(C),C.castShadow&&w.pushShadow(C);else if(C.isSprite){let He=O.isArrayCamera?ut:xe;if(!C.frustumCulled||C.intersectsFrustum(He)){Y&&at.setFromMatrixPosition(C.matrixWorld).applyMatrix4(ft);let we=j.update(C),Be=C.material;Be.visible&&T.push(C,we,Be,ne,at.z,null,O)}}else if(C.isMesh||C.isLine||C.isPoints){let He=O.isArrayCamera?ut:xe;if(!C.frustumCulled||C.intersectsFrustum(He)){let we=j.update(C),Be=C.material;if(Y&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),at.copy(C.boundingSphere.center)):(we.boundingSphere===null&&we.computeBoundingSphere(),at.copy(we.boundingSphere.center)),at.applyMatrix4(C.matrixWorld).applyMatrix4(ft)),Array.isArray(Be)){let Ye=we.groups;for(let je=0,yt=Ye.length;je<yt;je++){let ze=Ye[je],xt=Be[ze.materialIndex];xt&&xt.visible&&T.push(C,we,xt,ne,at.z,ze,O)}}else Be.visible&&T.push(C,we,Be,ne,at.z,null,O)}}}let _e=C.children;for(let He=0,we=_e.length;He<we;He++)Ch(_e[He],O,ne,Y)}function wd(C,O,ne,Y){let{opaque:J,transmissive:_e,transparent:He}=C;w.setupLightsView(ne),Ze===!0&&$.setGlobalState(P.clippingPlanes,ne),Y&&q.viewport(ce.copy(Y)),J.length>0&&za(J,O,ne),_e.length>0&&za(_e,O,ne),He.length>0&&za(He,O,ne),q.buffers.depth.setTest(!0),q.buffers.depth.setMask(!0),q.buffers.color.setMask(!0),q.setPolygonOffset(!1)}function Sd(C,O,ne,Y){if((ne.isScene===!0?ne.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[Y.id]===void 0){let ze=V.has("EXT_color_buffer_half_float")||V.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[Y.id]=new en(1,1,{generateMipmaps:!0,type:ze?Kt:Tn,minFilter:Zn,samples:Math.max(4,te.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:mt.workingColorSpace})}let _e=w.state.transmissionRenderTarget[Y.id],He=Y.viewport||ce;_e.setSize(He.z*P.transmissionResolutionScale,He.w*P.transmissionResolutionScale);let we=P.getRenderTarget(),Be=P.getActiveCubeFace(),Ye=P.getActiveMipmapLevel();P.setRenderTarget(_e),P.getClearColor(Z),ve=P.getClearAlpha(),ve<1&&P.setClearColor(16777215,.5),P.clear(),St&&De.render(ne);let je=P.toneMapping;P.toneMapping=Hi;let yt=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),w.setupLightsView(Y),Ze===!0&&$.setGlobalState(P.clippingPlanes,Y),za(C,ne,Y),ue.updateMultisampleRenderTarget(_e),ue.updateRenderTargetMipmap(_e),V.has("WEBGL_multisampled_render_to_texture")===!1){let ze=!1;for(let xt=0,Yt=O.length;xt<Yt;xt++){let Ht=O[xt],{object:Lt,geometry:wn,material:Oe,group:In}=Ht;if(Oe.side===Dt&&Lt.layers.test(Y.layers)){let Et=Oe.side;Oe.side=An,Oe.needsUpdate=!0,Ed(Lt,ne,Y,wn,Oe,In),Oe.side=Et,Oe.needsUpdate=!0,ze=!0}}ze===!0&&(ue.updateMultisampleRenderTarget(_e),ue.updateRenderTargetMipmap(_e))}P.setRenderTarget(we,Be,Ye),P.setClearColor(Z,ve),yt!==void 0&&(Y.viewport=yt),P.toneMapping=je}function za(C,O,ne){let Y=O.isScene===!0?O.overrideMaterial:null;for(let J=0,_e=C.length;J<_e;J++){let He=C[J],{object:we,geometry:Be,group:Ye}=He,je=He.material;je.allowOverride===!0&&Y!==null&&(je=Y),we.layers.test(ne.layers)&&Ed(we,O,ne,Be,je,Ye)}}function Ed(C,O,ne,Y,J,_e){H!==null&&J.isNodeMaterial&&H.setObject(C,J),C.onBeforeRender(P,O,ne,Y,J,_e),C.modelViewMatrix.multiplyMatrices(ne.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),J.onBeforeRender(P,O,ne,Y,C,_e),J.transparent===!0&&J.side===Dt&&J.forceSinglePass===!1?(J.side=An,J.needsUpdate=!0,P.renderBufferDirect(ne,O,Y,J,C,_e),J.side=Ui,J.needsUpdate=!0,P.renderBufferDirect(ne,O,Y,J,C,_e),J.side=Dt):P.renderBufferDirect(ne,O,Y,J,C,_e),C.onAfterRender(P,O,ne,Y,J,_e)}function bd(C){let O=0;for(let ne of C)ne.texture!==null&&O++;return O}function go(C,O,ne){O.isScene!==!0&&(O=et);let Y=me.get(C),J=w.state.lights,_e=w.state.shadowsArray,He=J.state.version,we=ee.getParameters(C,J.state,_e,O,ne,w.state.lightProbeGridArray),Be=ee.getProgramCacheKey(we),Ye=Y.programs;Y.environment=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?O.environment:null,Y.fog=O.fog;let je=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap;Y.envMap=b.get(C.envMap||Y.environment,je),Y.envMapRotation=Y.environment!==null&&C.envMap===null?O.environmentRotation:C.envMapRotation,Ye===void 0&&(C.addEventListener("dispose",pt),Ye=new Map,Y.programs=Ye,Y.programVariants=new Map);let yt=Ye.get(Be);if(yt!==void 0){if(Y.currentProgram===yt&&Y.lightsStateVersion===He)return Rd(C,we),yt}else we.uniforms=ee.getUniforms(C),H!==null&&C.isNodeMaterial&&H.build(C,ne,we),C.onBeforeCompile(we,P),yt=ee.acquireProgram(we,Be),Ye.set(Be,yt),Y.uniforms=we.uniforms;let ze=Y.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(ze.clippingPlanes=$.uniform),Rd(C,we),Y.needsLights=W0(C),Y.lightsStateVersion=He,Y.needsLights&&(ze.ambientLightColor.value=J.state.ambient,ze.sunLights.value=J.state.sun,ze.sunLightShadows.value=J.state.sunShadow,ze.directionalLights.value=J.state.directional,ze.directionalLightShadows.value=J.state.directionalShadow,ze.spotLights.value=J.state.spot,ze.spotLightShadows.value=J.state.spotShadow,ze.rectAreaLights.value=J.state.rectArea,ze.ltc_1.value=J.state.rectAreaLTC1,ze.ltc_2.value=J.state.rectAreaLTC2,ze.pointLights.value=J.state.point,ze.pointLightShadows.value=J.state.pointShadow,ze.hemisphereLights.value=J.state.hemi,ze.sunShadowMatrix.value=J.state.sunShadowMatrix,ze.sunShadowCascade.value=J.state.sunShadowCascade,ze.directionalShadowMatrix.value=J.state.directionalShadowMatrix,ze.spotLightMatrix.value=J.state.spotLightMatrix,ze.spotLightMap.value=J.state.spotLightMap,ze.pointShadowMatrix.value=J.state.pointShadowMatrix),Y.numLightProbeGrids=bd(w.state.lightProbeGridArray),Y.currentProgram=yt,Y.uniformsList=null,yt}function k0(C,O,ne,Y,J){let _e=me.get(C),He=_e.currentProgram.id+","+Y+","+J,we=_e.programVariants.get(He);return we===void 0?(we=go(C,O,ne),_e.programVariants.set(He,we)):(_e.currentProgram=we,_e.uniformsList=null,_e.outputColorSpace=Y,_e.toneMapping=J),we}function Td(C){if(C.uniformsList===null){let O=C.currentProgram.getUniforms();C.uniformsList=to.seqWithValue(O.seq,C.uniforms)}return C.uniformsList}function Rd(C,O){let ne=me.get(C);ne.outputColorSpace=O.outputColorSpace,ne.batching=O.batching,ne.batchingColor=O.batchingColor,ne.instancing=O.instancing,ne.instancingColor=O.instancingColor,ne.instancingMorph=O.instancingMorph,ne.skinning=O.skinning,ne.morphTargets=O.morphTargets,ne.morphNormals=O.morphNormals,ne.morphColors=O.morphColors,ne.morphTargetsCount=O.morphTargetsCount,ne.numClippingPlanes=O.numClippingPlanes,ne.numIntersection=O.numClipIntersection,ne.vertexAlphas=O.vertexAlphas,ne.vertexTangents=O.vertexTangents,ne.toneMapping=O.toneMapping}function V0(C,O,ne,Y,J){O.isScene!==!0&&(O=et),ue.resetTextureUnits();let _e=O.fog,He=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial?O.environment:null,we=ie===null?P.outputColorSpace:ie.isXRRenderTarget===!0?ie.texture.colorSpace:mt.workingColorSpace,Be=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial&&!Y.envMap||Y.isMeshPhongMaterial&&!Y.envMap,Ye=b.get(Y.envMap||He,Be),je=Y.vertexColors===!0&&!!ne.attributes.color&&ne.attributes.color.itemSize===4,yt=!!ne.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),ze=!!ne.morphAttributes.position,xt=!!ne.morphAttributes.normal,Yt=!!ne.morphAttributes.color,Ht=Hi;Y.toneMapped&&(ie===null||ie.isXRRenderTarget===!0)&&(Ht=P.toneMapping);let Lt=ne.morphAttributes.position||ne.morphAttributes.normal||ne.morphAttributes.color,wn=Lt!==void 0?Lt.length:0,Oe=me.get(Y),In=w.state.lights;if(Ze===!0&&(Mt===!0||C!==K)){let kt=C===K&&Y.id===X;$.setState(Y,C,kt)}let Et=!1,Hs=!1;Y.version===Oe.__version?Oe.needsLights&&Oe.lightsStateVersion!==In.state.version||J.isBatchedMesh&&Oe.batching===!1||!J.isBatchedMesh&&Oe.batching===!0||J.isBatchedMesh&&Oe.batchingColor===!0&&J._colorsTexture===null||J.isBatchedMesh&&Oe.batchingColor===!1&&J._colorsTexture!==null||J.isInstancedMesh&&Oe.instancing===!1||!J.isInstancedMesh&&Oe.instancing===!0||J.isSkinnedMesh&&Oe.skinning===!1||!J.isSkinnedMesh&&Oe.skinning===!0||J.isInstancedMesh&&Oe.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&Oe.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&Oe.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&Oe.instancingMorph===!1&&J.morphTexture!==null||Oe.envMap!==Ye||Y.fog===!0&&Oe.fog!==_e||Oe.numClippingPlanes!==void 0&&(Oe.numClippingPlanes!==$.numPlanes||Oe.numIntersection!==$.numIntersection)||Oe.vertexAlphas!==je||Oe.vertexTangents!==yt||Oe.morphTargets!==ze||Oe.morphNormals!==xt||Oe.morphColors!==Yt||Oe.morphTargetsCount!==wn||Oe.numLightProbeGrids!==bd(w.state.lightProbeGridArray)?Et=!0:(Oe.outputColorSpace!==we||Oe.toneMapping!==Ht)&&(Hs=!0):(Et=!0,Oe.__version=Y.version);let Sn=Oe.currentProgram;(Et===!0||Hs===!0)&&(Sn=Hs===!0?k0(Y,O,J,we,Ht):go(Y,O,J),H&&Y.isNodeMaterial&&H.onUpdateProgram(Y,Sn,Oe));let ka=!1,_s=!1,Os=!1,_t=Sn.getUniforms(),fn=Oe.uniforms;if(q.useProgram(Sn.program)&&(ka=!0,_s=!0,Os=!0),Y.id!==X&&(X=Y.id,_s=!0),ka||K!==C){q.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),_t.setValue(E,"projectionMatrix",C.projectionMatrix),_t.setValue(E,"viewMatrix",C.matrixWorldInverse);let an=_t.map.cameraPosition;an!==void 0&&an.setValue(E,We.setFromMatrixPosition(C.matrixWorld)),te.logarithmicDepthBuffer&&_t.setValue(E,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&_t.setValue(E,"isOrthographic",C.isOrthographicCamera===!0),K!==C&&(K=C,_s=!0,Os=!0)}if(Oe.needsLights&&(In.state.sunShadowMap.length>0&&_t.setValue(E,"sunShadowMap",In.state.sunShadowMap,ue),In.state.directionalShadowMap.length>0&&_t.setValue(E,"directionalShadowMap",In.state.directionalShadowMap,ue),In.state.spotShadowMap.length>0&&_t.setValue(E,"spotShadowMap",In.state.spotShadowMap,ue),In.state.pointShadowMap.length>0&&_t.setValue(E,"pointShadowMap",In.state.pointShadowMap,ue)),J.isSkinnedMesh){_t.setOptional(E,J,"bindMatrix"),_t.setOptional(E,J,"bindMatrixInverse");let kt=J.skeleton;kt&&(kt.boneTexture===null&&kt.computeBoneTexture(),_t.setValue(E,"boneTexture",kt.boneTexture,ue))}J.isBatchedMesh&&(_t.setOptional(E,J,"batchingTexture"),_t.setValue(E,"batchingTexture",J._matricesTexture,ue),_t.setOptional(E,J,"batchingIdTexture"),_t.setValue(E,"batchingIdTexture",J._indirectTexture,ue),_t.setOptional(E,J,"batchingColorTexture"),J._colorsTexture!==null&&_t.setValue(E,"batchingColorTexture",J._colorsTexture,ue));let pi=ne.morphAttributes;if((pi.position!==void 0||pi.normal!==void 0||pi.color!==void 0)&&B.update(J,ne,Sn),(_s||Oe.receiveShadow!==J.receiveShadow)&&(Oe.receiveShadow=J.receiveShadow,_t.setValue(E,"receiveShadow",J.receiveShadow)),(Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial)&&Y.envMap===null&&O.environment!==null&&(fn.envMapIntensity.value=O.environmentIntensity),fn.dfgLUT!==void 0&&(fn.dfgLUT.value=Oy()),_s){if(_t.setValue(E,"toneMappingExposure",P.toneMappingExposure),Oe.needsLights&&G0(fn,Os),_e&&Y.fog===!0&&oe.refreshFogUniforms(fn,_e),oe.refreshMaterialUniforms(fn,Y,Me,Le,w.state.transmissionRenderTarget[C.id]),Oe.needsLights&&Oe.numLightProbeGrids>0){let kt=_,an=0;for(let Ri of w.state.lightProbeGridArray)Ri.texture!==null&&(kt.textures[an]=Ri.texture,kt.min[an]=Ri.boundingBox.min,kt.max[an]=Ri.boundingBox.max,kt.resolution[an]=Ri.resolution,kt.intensity[an]=Ri.intensity,an++);for(let Ri in kt)kt[Ri].length=an;fn.probesSH.value=kt.textures,fn.probesMin.value=kt.min,fn.probesMax.value=kt.max,fn.probesResolution.value=kt.resolution,fn.probesIntensity.value=kt.intensity}to.upload(E,Td(Oe),fn,ue)}if(Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(to.upload(E,Td(Oe),fn,ue),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&_t.setValue(E,"center",J.center),_t.setValue(E,"modelViewMatrix",J.modelViewMatrix),_t.setValue(E,"normalMatrix",J.normalMatrix),_t.setValue(E,"modelMatrix",J.matrixWorld),Y.uniformsGroups!==void 0){let kt=Y.uniformsGroups;for(let an=0,Ri=kt.length;an<Ri;an++){let Pd=kt[an];Re.update(Pd,Sn),Re.bind(Pd,Sn)}}return Sn}function G0(C,O){C.ambientLightColor.needsUpdate=O,C.sunLights.needsUpdate=O,C.sunLightShadows.needsUpdate=O,C.directionalLights.needsUpdate=O,C.directionalLightShadows.needsUpdate=O,C.pointLights.needsUpdate=O,C.pointLightShadows.needsUpdate=O,C.spotLights.needsUpdate=O,C.spotLightShadows.needsUpdate=O,C.rectAreaLights.needsUpdate=O,C.hemisphereLights.needsUpdate=O}function W0(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return W},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return ie},this.setRenderTargetTextures=function(C,O,ne){let Y=me.get(C);Y.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),me.get(C.texture).__webglTexture=O,me.get(C.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:ne,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,O){let ne=me.get(C);ne.__webglFramebuffer=O,ne.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(C,O=0,ne=0){ie=C,W=O,G=ne;let Y=null,J=!1,_e=!1;if(C){let we=me.get(C);if(we.__useDefaultFramebuffer!==void 0){q.bindFramebuffer(E.FRAMEBUFFER,we.__webglFramebuffer),ce.copy(C.viewport),pe.copy(C.scissor),Pe=C.scissorTest,q.viewport(ce),q.scissor(pe),q.setScissorTest(Pe),X=-1;return}else if(we.__webglFramebuffer===void 0)ue.setupRenderTarget(C);else if(we.__hasExternalTextures)ue.rebindTextures(C,me.get(C.texture).__webglTexture,me.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let je=C.depthTexture;if(we.__boundDepthTexture!==je){if(je!==null&&me.has(je)&&(C.width!==je.image.width||C.height!==je.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ue.setupDepthRenderbuffer(C)}}let Be=C.texture;(Be.isData3DTexture||Be.isDataArrayTexture||Be.isCompressedArrayTexture)&&(_e=!0);let Ye=me.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Ye[O])?Y=Ye[O][ne]:Y=Ye[O],J=!0):C.samples>0&&ue.useMultisampledRTT(C)===!1?Y=me.get(C).__webglMultisampledFramebuffer:Array.isArray(Ye)?Y=Ye[ne]:Y=Ye,ce.copy(C.viewport),pe.copy(C.scissor),Pe=C.scissorTest}else ce.copy(re).multiplyScalar(Me).round(),pe.copy(Te).multiplyScalar(Me).round(),Pe=Ue;if(ne!==0&&(Y=D),q.bindFramebuffer(E.FRAMEBUFFER,Y)&&q.drawBuffers(C,Y),q.viewport(ce),q.scissor(pe),q.setScissorTest(Pe),J){let we=me.get(C.texture);E.framebufferTexture2D(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_CUBE_MAP_POSITIVE_X+O,we.__webglTexture,ne)}else if(_e){let we=O;for(let Be=0;Be<C.textures.length;Be++){let Ye=me.get(C.textures[Be]);E.framebufferTextureLayer(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0+Be,Ye.__webglTexture,ne,we)}}else if(C!==null&&ne!==0){let we=me.get(C.texture);E.framebufferTexture2D(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_2D,we.__webglTexture,ne)}X=-1};function Cd(C){let O=me.get(C);return(O.__readFormat!==C.format||O.__readType!==C.type)&&(O.__readFormat=C.format,O.__readType=C.type,O.__formatReadable=te.textureFormatReadable(C.format),O.__typeReadable=te.textureTypeReadable(C.type)),O}this.readRenderTargetPixels=function(C,O,ne,Y,J,_e,He,we=0){if(!(C&&C.isWebGLRenderTarget)){Je("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Be=me.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&He!==void 0&&(Be=Be[He]),Array.isArray(Be)&&(Be=Be[0]),Be){let Ye=q.getBoundFramebuffer(E.READ_FRAMEBUFFER);q.bindFramebuffer(E.READ_FRAMEBUFFER,Be);try{let je=C.textures[we],yt=je.format,ze=je.type;C.textures.length>1&&E.readBuffer(E.COLOR_ATTACHMENT0+we);let xt=Cd(je);if(xt.__formatReadable===!1){Je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(xt.__typeReadable===!1){Je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=C.width-Y&&ne>=0&&ne<=C.height-J&&E.readPixels(O,ne,Y,J,ye.convert(yt),ye.convert(ze),_e)}finally{q.bindFramebuffer(E.READ_FRAMEBUFFER,Ye)}}},this.readRenderTargetPixelsAsync=async function(C,O,ne,Y,J,_e,He,we=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Be=me.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&He!==void 0&&(Be=Be[He]),Array.isArray(Be)&&(Be=Be[0]),Be)if(O>=0&&O<=C.width-Y&&ne>=0&&ne<=C.height-J){let Ye=q.getBoundFramebuffer(E.READ_FRAMEBUFFER);q.bindFramebuffer(E.READ_FRAMEBUFFER,Be);let je=C.textures[we],yt=je.format,ze=je.type;C.textures.length>1&&E.readBuffer(E.COLOR_ATTACHMENT0+we);let xt=Cd(je);if(xt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(xt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Yt=E.createBuffer();E.bindBuffer(E.PIXEL_PACK_BUFFER,Yt),E.bufferData(E.PIXEL_PACK_BUFFER,_e.byteLength,E.STREAM_READ),E.readPixels(O,ne,Y,J,ye.convert(yt),ye.convert(ze),0),E.bindBuffer(E.PIXEL_PACK_BUFFER,null),q.bindFramebuffer(E.READ_FRAMEBUFFER,Ye);let Ht=E.fenceSync(E.SYNC_GPU_COMMANDS_COMPLETE,0);return E.flush(),await $p(E,Ht,4),E.bindBuffer(E.PIXEL_PACK_BUFFER,Yt),E.getBufferSubData(E.PIXEL_PACK_BUFFER,0,_e),E.bindBuffer(E.PIXEL_PACK_BUFFER,null),E.deleteBuffer(Yt),E.deleteSync(Ht),_e}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,O=null,ne=0){let Y=Math.pow(2,-ne),J=Math.floor(C.image.width*Y),_e=Math.floor(C.image.height*Y),He=O!==null?O.x:0,we=O!==null?O.y:0;ue.setTexture2D(C,0),q.activeTexture(E.TEXTURE0),E.copyTexSubImage2D(E.TEXTURE_2D,ne,0,0,He,we,J,_e),q.unbindTexture()},this.copyTextureToTexture=function(C,O,ne=null,Y=null,J=0,_e=0){let He,we,Be,Ye,je,yt,ze,xt,Yt,Ht=C.isCompressedTexture?C.mipmaps[_e]:C.image;if(ne!==null)He=ne.max.x-ne.min.x,we=ne.max.y-ne.min.y,Be=ne.isBox3?ne.max.z-ne.min.z:1,Ye=ne.min.x,je=ne.min.y,yt=ne.isBox3?ne.min.z:0;else{let _t=Math.pow(2,-J);He=Math.floor(C.width*_t),we=Math.floor(C.height*_t),C.isDataArrayTexture?Be=Ht.depth:C.isData3DTexture?Be=Math.floor(Ht.depth*_t):Be=1,Ye=0,je=0,yt=0}Y!==null?(ze=Y.x,xt=Y.y,Yt=Y.z):(ze=0,xt=0,Yt=0);let Lt=ye.convert(O.format),wn=ye.convert(O.type),Oe;O.isData3DTexture?(ue.setTexture3D(O,0),Oe=E.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(ue.setTexture2DArray(O,0),Oe=E.TEXTURE_2D_ARRAY):(ue.setTexture2D(O,0),Oe=E.TEXTURE_2D),q.activeTexture(E.TEXTURE0),q.pixelStorei(E.UNPACK_FLIP_Y_WEBGL,O.flipY),q.pixelStorei(E.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),q.pixelStorei(E.UNPACK_ALIGNMENT,O.unpackAlignment);let In=q.getParameter(E.UNPACK_ROW_LENGTH),Et=q.getParameter(E.UNPACK_IMAGE_HEIGHT),Hs=q.getParameter(E.UNPACK_SKIP_PIXELS),Sn=q.getParameter(E.UNPACK_SKIP_ROWS),ka=q.getParameter(E.UNPACK_SKIP_IMAGES);q.pixelStorei(E.UNPACK_ROW_LENGTH,Ht.width),q.pixelStorei(E.UNPACK_IMAGE_HEIGHT,Ht.height),q.pixelStorei(E.UNPACK_SKIP_PIXELS,Ye),q.pixelStorei(E.UNPACK_SKIP_ROWS,je),q.pixelStorei(E.UNPACK_SKIP_IMAGES,yt);let _s=C.isDataArrayTexture||C.isData3DTexture,Os=O.isDataArrayTexture||O.isData3DTexture;if(C.isDepthTexture){let _t=me.get(C),fn=me.get(O),pi=me.get(_t.__renderTarget),kt=me.get(fn.__renderTarget);q.bindFramebuffer(E.READ_FRAMEBUFFER,pi.__webglFramebuffer),q.bindFramebuffer(E.DRAW_FRAMEBUFFER,kt.__webglFramebuffer);for(let an=0;an<Be;an++)_s&&(E.framebufferTextureLayer(E.READ_FRAMEBUFFER,E.COLOR_ATTACHMENT0,me.get(C).__webglTexture,J,yt+an),E.framebufferTextureLayer(E.DRAW_FRAMEBUFFER,E.COLOR_ATTACHMENT0,me.get(O).__webglTexture,_e,Yt+an)),E.blitFramebuffer(Ye,je,Ye+He,je+we,ze,xt,ze+He,xt+we,E.DEPTH_BUFFER_BIT,E.NEAREST);q.bindFramebuffer(E.READ_FRAMEBUFFER,null),q.bindFramebuffer(E.DRAW_FRAMEBUFFER,null)}else if(J!==0||C.isRenderTargetTexture||me.has(C)){let _t=me.get(C),fn=me.get(O);q.bindFramebuffer(E.READ_FRAMEBUFFER,U),q.bindFramebuffer(E.DRAW_FRAMEBUFFER,z);for(let pi=0;pi<Be;pi++)_s?E.framebufferTextureLayer(E.READ_FRAMEBUFFER,E.COLOR_ATTACHMENT0,_t.__webglTexture,J,yt+pi):E.framebufferTexture2D(E.READ_FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_2D,_t.__webglTexture,J),Os?E.framebufferTextureLayer(E.DRAW_FRAMEBUFFER,E.COLOR_ATTACHMENT0,fn.__webglTexture,_e,Yt+pi):E.framebufferTexture2D(E.DRAW_FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_2D,fn.__webglTexture,_e),J!==0?E.blitFramebuffer(Ye,je,Ye+He,je+we,ze,xt,ze+He,xt+we,E.COLOR_BUFFER_BIT,E.NEAREST):Os?E.copyTexSubImage3D(Oe,_e,ze,xt,Yt+pi,Ye,je,He,we):E.copyTexSubImage2D(Oe,_e,ze,xt,Ye,je,He,we);q.bindFramebuffer(E.READ_FRAMEBUFFER,null),q.bindFramebuffer(E.DRAW_FRAMEBUFFER,null)}else Os?C.isDataTexture||C.isData3DTexture?E.texSubImage3D(Oe,_e,ze,xt,Yt,He,we,Be,Lt,wn,Ht.data):O.isCompressedArrayTexture?E.compressedTexSubImage3D(Oe,_e,ze,xt,Yt,Ht.width,Ht.height,Be,Lt,Ht.data):E.texSubImage3D(Oe,_e,ze,xt,Yt,He,we,Be,Lt,wn,Ht):C.isDataTexture?E.texSubImage2D(E.TEXTURE_2D,_e,ze,xt,He,we,Lt,wn,Ht.data):C.isCompressedTexture?E.compressedTexSubImage2D(E.TEXTURE_2D,_e,ze,xt,Ht.width,Ht.height,Lt,Ht.data):E.texSubImage2D(E.TEXTURE_2D,_e,ze,xt,He,we,Lt,wn,Ht);q.pixelStorei(E.UNPACK_ROW_LENGTH,In),q.pixelStorei(E.UNPACK_IMAGE_HEIGHT,Et),q.pixelStorei(E.UNPACK_SKIP_PIXELS,Hs),q.pixelStorei(E.UNPACK_SKIP_ROWS,Sn),q.pixelStorei(E.UNPACK_SKIP_IMAGES,ka),_e===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0&&E.generateMipmap(Oe),q.unbindTexture()},this.initRenderTarget=function(C){me.get(C).__webglFramebuffer===void 0&&ue.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?ue.setTextureCube(C,0):C.isData3DTexture?ue.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?ue.setTexture2DArray(C,0):ue.setTexture2D(C,0),q.unbindTexture()},this.resetState=function(){W=0,G=0,ie=null,q.reset(),Ee.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ni}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=mt._getDrawingBufferColorSpace(e),t.unpackColorSpace=mt._getUnpackColorSpace()}};var zy=new Float64Array(1),US=new Int32Array(zy.buffer);function ju(s,e){if(e===Ru)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===$r||e===ha){let t=s.getIndex();if(t===null){let r=[],o=s.getAttribute("position");if(o!==void 0){for(let l=0;l<o.count;l++)r.push(l);s.setIndex(r),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}let n=t.count-2,i=[];if(e===$r)for(let r=1;r<=n;r++)i.push(t.getX(0)),i.push(t.getX(r)),i.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(i.push(t.getX(r)),i.push(t.getX(r+1)),i.push(t.getX(r+2))):(i.push(t.getX(r+2)),i.push(t.getX(r+1)),i.push(t.getX(r)));return i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),s.setIndex(i),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}function Um(s){let e=new Map,t=new Map,n=s.clone();return Hm(s,n,function(i,r){e.set(r,i),t.set(i,r)}),n.traverse(function(i){if(!i.isSkinnedMesh)return;let r=i,o=e.get(i),l=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=l.map(function(a){return t.get(a)}),r.bind(r.skeleton,r.bindMatrix)}),n}function Hm(s,e,t){t(s,e);for(let n=0;n<s.children.length;n++)Hm(s.children[n],e.children[n],t)}var Oc=class extends yi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new of(t)}),this.register(function(t){return new af(t)}),this.register(function(t){return new lf(t)}),this.register(function(t){return new vf(t)}),this.register(function(t){return new xf(t)}),this.register(function(t){return new Af(t)}),this.register(function(t){return new hf(t)}),this.register(function(t){return new uf(t)}),this.register(function(t){return new ff(t)}),this.register(function(t){return new df(t)}),this.register(function(t){return new rf(t)}),this.register(function(t){return new pf(t)}),this.register(function(t){return new cf(t)}),this.register(function(t){return new gf(t)}),this.register(function(t){return new mf(t)}),this.register(function(t){return new nf(t)}),this.register(function(t){return new zc(t,vt.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new zc(t,vt.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new yf(t)})}load(e,t,n,i){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=hs.extractUrlBase(e);o=hs.resolveURL(c,this.path)}else o=hs.extractUrlBase(e);this.manager.itemStart(e);let l=function(c){i?i(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},a=new er(this.manager);a.setPriority(this.priority),a.setCache(this.cache),a.setPath(this.path),a.setResponseType("arraybuffer"),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials),a.load(e,function(c){try{r.parse(c,o,function(u){t(u),r.manager.itemEnd(e)},l)}catch(u){l(u)}},n,l)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r,o={},l={},a=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(a.decode(new Uint8Array(e,0,4))===Gm){try{o[vt.KHR_BINARY_GLTF]=new Mf(e)}catch(h){i&&i(h);return}r=JSON.parse(o[vt.KHR_BINARY_GLTF].content)}else r=JSON.parse(a.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new Rf(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let h=this.pluginCallbacks[u](c);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),l[h.name]=h,o[h.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let h=r.extensionsUsed[u],f=r.extensionsRequired||[];switch(h){case vt.KHR_MATERIALS_UNLIT:o[h]=new sf;break;case vt.KHR_DRACO_MESH_COMPRESSION:o[h]=new _f(r,this.dracoLoader);break;case vt.KHR_TEXTURE_TRANSFORM:o[h]=new wf;break;case vt.KHR_MESH_QUANTIZATION:o[h]=new Sf;break;default:f.indexOf(h)>=0&&l[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}c.setExtensions(o),c.setPlugins(l),c.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}};function ky(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}function Xt(s,e,t){let n=s.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var vt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},nf=class{constructor(e){this.parser=e,this.name=vt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let r=t.json,a=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,u=new Fe(16777215);a.color!==void 0&&u.setRGB(a.color[0],a.color[1],a.color[2],vn);let h=a.range!==void 0?a.range:0;switch(a.type){case"directional":c=new cs(u),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Jo(u),c.distance=h;break;case"spot":c=new qo(u),c.distance=h,a.spot=a.spot||{},a.spot.innerConeAngle=a.spot.innerConeAngle!==void 0?a.spot.innerConeAngle:0,a.spot.outerConeAngle=a.spot.outerConeAngle!==void 0?a.spot.outerConeAngle:Math.PI/4,c.angle=a.spot.outerConeAngle,c.penumbra=1-a.spot.innerConeAngle/a.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+a.type)}return c.position.set(0,0,0),Gi(c,a),a.intensity!==void 0&&(c.intensity=a.intensity),c.name=t.createUniqueName(a.name||"light_"+e),i=Promise.resolve(c),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],l=(r.extensions&&r.extensions[this.name]||{}).light;return l===void 0?null:this._loadLight(l).then(function(a){return n._getNodeRef(t.cache,l,a)})}},sf=class{constructor(){this.name=vt.KHR_MATERIALS_UNLIT}getMaterialType(){return ri}extendParams(e,t,n){let i=[];e.color=new Fe(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],vn),e.opacity=o[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,Jt))}return Promise.all(i)}},rf=class{constructor(e){this.parser=e,this.name=vt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=Xt(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},of=class{constructor(e){this.parser=e,this.name=vt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Xt(this.parser,e,this.name)!==null?Un:null}extendMaterialParams(e,t){let n=Xt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&i.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(i.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Ne(r,r)}return Promise.all(i)}},af=class{constructor(e){this.parser=e,this.name=vt.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return Xt(this.parser,e,this.name)!==null?Un:null}extendMaterialParams(e,t){let n=Xt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(i)}},lf=class{constructor(e){this.parser=e,this.name=vt.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Xt(this.parser,e,this.name)!==null?Un:null}extendMaterialParams(e,t){let n=Xt(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},cf=class{constructor(e){this.parser=e,this.name=vt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Xt(this.parser,e,this.name)!==null?Un:null}extendMaterialParams(e,t){let n=Xt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&i.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&i.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(i)}},hf=class{constructor(e){this.parser=e,this.name=vt.KHR_MATERIALS_SHEEN}getMaterialType(e){return Xt(this.parser,e,this.name)!==null?Un:null}extendMaterialParams(e,t){let n=Xt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];if(t.sheenColor=new Fe(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],vn)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&i.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,Jt)),n.sheenRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(i)}},uf=class{constructor(e){this.parser=e,this.name=vt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Xt(this.parser,e,this.name)!==null?Un:null}extendMaterialParams(e,t){let n=Xt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&i.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(i)}},ff=class{constructor(e){this.parser=e,this.name=vt.KHR_MATERIALS_VOLUME}getMaterialType(e){return Xt(this.parser,e,this.name)!==null?Un:null}extendMaterialParams(e,t){let n=Xt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&i.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new Fe().setRGB(r[0],r[1],r[2],vn),Promise.all(i)}},df=class{constructor(e){this.parser=e,this.name=vt.KHR_MATERIALS_IOR}getMaterialType(e){return Xt(this.parser,e,this.name)!==null?Un:null}extendMaterialParams(e,t){let n=Xt(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},pf=class{constructor(e){this.parser=e,this.name=vt.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Xt(this.parser,e,this.name)!==null?Un:null}extendMaterialParams(e,t){let n=Xt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&i.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new Fe().setRGB(r[0],r[1],r[2],vn),n.specularColorTexture!==void 0&&i.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,Jt)),Promise.all(i)}},mf=class{constructor(e){this.parser=e,this.name=vt.EXT_MATERIALS_BUMP}getMaterialType(e){return Xt(this.parser,e,this.name)!==null?Un:null}extendMaterialParams(e,t){let n=Xt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&i.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(i)}},gf=class{constructor(e){this.parser=e,this.name=vt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Xt(this.parser,e,this.name)!==null?Un:null}extendMaterialParams(e,t){let n=Xt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&i.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(i)}},vf=class{constructor(e){this.parser=e,this.name=vt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let r=i.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},xf=class{constructor(e){this.parser=e,this.name=vt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],l=i.images[o.source],a=n.textureLoader;if(l.uri){let c=n.options.manager.getHandler(l.uri);c!==null&&(a=c)}return n.loadTextureImage(e,o.source,a)}},Af=class{constructor(e){this.parser=e,this.name=vt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],l=i.images[o.source],a=n.textureLoader;if(l.uri){let c=n.options.manager.getHandler(l.uri);c!==null&&(a=c)}return n.loadTextureImage(e,o.source,a)}},zc=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(l){let a=i.byteOffset||0,c=i.byteLength||0,u=i.count,h=i.byteStride,f=new Uint8Array(l,a,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,h,f,i.mode,i.filter).then(function(p){return p.buffer}):o.ready.then(function(){let p=new ArrayBuffer(u*h);return o.decodeGltfBuffer(new Uint8Array(p),u,h,f,i.mode,i.filter),p})})}else return null}},yf=class{constructor(e){this.name=vt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let c of i.primitives)if(c.mode!==oi.TRIANGLES&&c.mode!==oi.TRIANGLE_STRIP&&c.mode!==oi.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=n.extensions[this.name].attributes,l=[],a={};for(let c in o)l.push(this.parser.getDependency("accessor",o[c]).then(u=>(a[c]=u,a[c])));return l.length<1?null:(l.push(this.parser.createNodeMesh(e)),Promise.all(l).then(c=>{let u=c.pop(),h=u.isGroup?u.children:[u],f=c[0].count,p=[];for(let v of h){let x=new ke,g=new F,m=new lt,M=new F(1,1,1),R=new Fn(v.geometry,v.material,f);for(let T=0;T<f;T++)a.TRANSLATION&&g.fromBufferAttribute(a.TRANSLATION,T),a.ROTATION&&m.fromBufferAttribute(a.ROTATION,T),a.SCALE&&M.fromBufferAttribute(a.SCALE,T),R.setMatrixAt(T,x.compose(g,m,M));let _=null;for(let T in a)if(T==="_COLOR_0"){let w=a[T];R.instanceColor=new xn(w.array,w.itemSize,w.normalized)}else if(T!=="TRANSLATION"&&T!=="ROTATION"&&T!=="SCALE"){if(_===null){let d=R.geometry;_=new rt,_.name=d.name;for(let y in d.attributes)_.setAttribute(y,d.attributes[y]);for(let y in d.morphAttributes)_.morphAttributes[y]=d.morphAttributes[y];d.index!==null&&_.setIndex(d.index),_.morphTargetsRelative=d.morphTargetsRelative;for(let y of d.groups)_.addGroup(y.start,y.count,y.materialIndex);d.boundingBox!==null&&(_.boundingBox=d.boundingBox.clone()),d.boundingSphere!==null&&(_.boundingSphere=d.boundingSphere.clone()),_.drawRange.start=d.drawRange.start,_.drawRange.count=d.drawRange.count,_.userData=Object.assign({},d.userData),R.geometry=_}let w=a[T];_.setAttribute(T,new xn(w.array,w.itemSize,w.normalized))}Vt.prototype.copy.call(R,v),this.parser.assignFinalMaterial(R),p.push(R)}return u.isGroup?(u.clear(),u.add(...p),u):p[0]}))}},Gm="glTF",ga=12,Om={JSON:1313821514,BIN:5130562},Mf=class{constructor(e){this.name=vt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,ga),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Gm)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-ga,r=new DataView(e,ga),o=0;for(;o<i;){let l=r.getUint32(o,!0);o+=4;let a=r.getUint32(o,!0);if(o+=4,a===Om.JSON){let c=new Uint8Array(e,ga+o,l);this.content=n.decode(c)}else if(a===Om.BIN){let c=ga+o;this.body=e.slice(c,c+l)}o+=l}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},_f=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=vt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,l={},a={},c={};for(let u in o){let h=bf[u]||u.toLowerCase();l[h]=o[u]}for(let u in e.attributes){let h=bf[u]||u.toLowerCase();if(o[u]!==void 0){let f=n.accessors[e.attributes[u]],p=so[f.componentType];c[h]=p.name,a[h]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(h,f){i.decodeDracoFile(u,function(p){for(let v in p.attributes){let x=p.attributes[v],g=a[v];g!==void 0&&(x.normalized=g)}h(p)},l,c,vn,f)})})}},wf=class{constructor(){this.name=vt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),i=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*i,e.offset.x,-e.repeat.x*i,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},Sf=class{constructor(){this.name=vt.KHR_MESH_QUANTIZATION}},kc=class extends Ni{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let o=0;o!==i;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=l*2,c=l*3,u=i-t,h=(n-t)/u,f=h*h,p=f*h,v=e*c,x=v-c,g=-2*p+3*f,m=p-f,M=1-g,R=m-f+h;for(let _=0;_!==l;_++){let T=o[x+_+l],w=o[x+_+a]*u,d=o[v+_+l],y=o[v+_]*u;r[_]=M*T+R*w+g*d+m*y}return r}},Vy=new lt,Ef=class extends kc{interpolate_(e,t,n,i){let r=super.interpolate_(e,t,n,i);return Vy.fromArray(r).normalize().toArray(r),r}},oi={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},so={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},zm={9728:Bt,9729:Rt,9984:Zr,9985:Yl,9986:ta,9987:Zn},km={33071:On,33648:Dr,10497:qn},$u={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},bf={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Ds={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Gy={CUBICSPLINE:void 0,LINEAR:Qs,STEP:Xs},ef={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Wy(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new qt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Ui})),s.DefaultMaterial}function cr(s,e,t){for(let n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Gi(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Xy(s,e,t){let n=!1,i=!1,r=!1;for(let c=0,u=e.length;c<u;c++){let h=e[c];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(i=!0),h.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);let o=[],l=[],a=[];for(let c=0,u=e.length;c<u;c++){let h=e[c];if(n){let f=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):s.attributes.position;o.push(f)}if(i){let f=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):s.attributes.normal;l.push(f)}if(r){let f=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):s.attributes.color;a.push(f)}}return Promise.all([Promise.all(o),Promise.all(l),Promise.all(a)]).then(function(c){let u=c[0],h=c[1],f=c[2];return n&&(s.morphAttributes.position=u),i&&(s.morphAttributes.normal=h),r&&(s.morphAttributes.color=f),s.morphTargetsRelative=!0,s})}function Qy(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Yy(s){let e,t=s.extensions&&s.extensions[vt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+tf(t.attributes):e=s.indices+":"+tf(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+tf(s.targets[n]);return e}function tf(s){let e="",t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function Tf(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function qy(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var Jy=new ke,Rf=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new ky,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let n=!1,i=-1,r=!1,o=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let l=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(l)===!0;let a=l.match(/Version\/(\d+)/);i=n&&a?parseInt(a[1],10):-1,r=l.indexOf("Firefox")>-1,o=r?l.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&o<98?(this.textureLoader=new tr(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new Ko(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new er(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let l={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return cr(r,l,i),Gi(l,i),Promise.all(n._invokeAll(function(a){return a.afterRoot&&a.afterRoot(l)})).then(function(){for(let a of l.scenes)a.updateMatrixWorld();e(l)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){let o=t[i].joints;for(let l=0,a=o.length;l<a;l++)e[o[l]].isBone=!0}for(let i=0,r=e.length;i<r;i++){let o=e[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),r=(o,l)=>{let a=this.associations.get(o);a!=null&&this.associations.set(l,a);for(let[c,u]of o.children.entries())r(u,l.children[c])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[vt.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(r,o){n.load(hs.resolveURL(t.uri,i.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let o=$u[i.type],l=so[i.componentType],a=i.normalized===!0,c=new l(i.count*o);return Promise.resolve(new At(c,o,a))}let r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(o){let l=o[0],a=$u[i.type],c=so[i.componentType],u=c.BYTES_PER_ELEMENT,h=u*a,f=i.byteOffset||0,p=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,v=i.normalized===!0,x,g;if(p&&p!==h){let m=Math.floor(f/p),M="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+m+":"+i.count,R=t.cache.get(M);R||(x=new c(l,m*p,i.count*p/u),R=new zr(x,p/u),t.cache.add(M,R)),g=new kr(R,a,f%p/u,v)}else l===null?x=new c(i.count*a):x=new c(l,f,i.count*a),g=new At(x,a,v);if(i.sparse!==void 0){let m=$u.SCALAR,M=so[i.sparse.indices.componentType],R=i.sparse.indices.byteOffset||0,_=i.sparse.values.byteOffset||0,T=new M(o[1],R,i.sparse.count*m),w=new c(o[2],_,i.sparse.count*a);l!==null&&(g=new At(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let d=0,y=T.length;d<y;d++){let I=T[d];if(g.setX(I,w[d*a]),a>=2&&g.setY(I,w[d*a+1]),a>=3&&g.setZ(I,w[d*a+2]),a>=4&&g.setW(I,w[d*a+3]),a>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=v}return g})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],l=this.textureLoader;if(o.uri){let a=n.manager.getHandler(o.uri);a!==null&&(l=a)}return this.loadTextureImage(e,r,l)}loadTextureImage(e,t,n){let i=this,r=this.json,o=r.textures[e],l=r.images[t],a=(l.uri||l.bufferView)+":"+o.sampler;if(this.textureCache[a])return this.textureCache[a];let c=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=o.name||l.name||"",u.name===""&&typeof l.uri=="string"&&l.uri.startsWith("data:image/")===!1&&(u.name=l.uri);let f=(r.samplers||{})[o.sampler]||{};return u.magFilter=zm[f.magFilter]||Rt,u.minFilter=zm[f.minFilter]||Zn,u.wrapS=km[f.wrapS]||qn,u.wrapT=km[f.wrapT]||qn,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==Bt&&u.minFilter!==Rt,i.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[a]=c,c}loadImageSource(e,t){let n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(f=>f.clone());let o=i.images[e],l=self.URL||self.webkitURL,a=o.uri||"",c=!1,u;if(t.isKTX2Loader===!0&&o.bufferView!==void 0)u=n.getDependency("bufferView",o.bufferView).then(function(f){return new Promise(function(p,v){t.parse(f,p,v)})});else{if(o.bufferView!==void 0)a=n.getDependency("bufferView",o.bufferView).then(function(f){c=!0;let p=new Blob([f],{type:o.mimeType});return a=l.createObjectURL(p),a});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");u=Promise.resolve(a).then(function(f){return new Promise(function(p,v){let x=p;t.isImageBitmapLoader===!0&&(x=function(g){let m=new dn(g);m.needsUpdate=!0,p(m)}),t.load(hs.resolveURL(f,r.path),x,void 0,v)})})}let h=u.then(function(f){return c===!0&&l.revokeObjectURL(a),Gi(f,o),f.userData.mimeType=o.mimeType||qy(o.uri),f}).catch(function(f){throw console.error("THREE.GLTFLoader: Couldn't load texture",a),f});return this.sourceCache[e]=h,h}assignTexture(e,t,n,i){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[vt.KHR_TEXTURE_TRANSFORM]){let l=n.extensions!==void 0?n.extensions[vt.KHR_TEXTURE_TRANSFORM]:void 0;if(l){let a=r.associations.get(o);o=r.extensions[vt.KHR_TEXTURE_TRANSFORM].extendTexture(o,l),r.associations.set(o,a)}}return i!==void 0&&(o.colorSpace=i),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let l="PointsMaterial:"+n.uuid,a=this.cache.get(l);a||(a=new Wr,Ln.prototype.copy.call(a,n),a.color.copy(n.color),a.map=n.map,a.sizeAttenuation=!1,this.cache.add(l,a)),n=a}else if(e.isLine){let l="LineBasicMaterial:"+n.uuid,a=this.cache.get(l);a||(a=new Gr,Ln.prototype.copy.call(a,n),a.color.copy(n.color),a.map=n.map,this.cache.add(l,a)),n=a}if(i||r||o){let l="ClonedMaterial:"+n.uuid+":";i&&(l+="derivative-tangents:"),r&&(l+="vertex-colors:"),o&&(l+="flat-shading:");let a=this.cache.get(l);a||(a=n.clone(),r&&(a.vertexColors=!0),o&&(a.flatShading=!0),i&&(a.normalScale&&(a.normalScale.y*=-1),a.clearcoatNormalScale&&(a.clearcoatNormalScale.y*=-1)),this.cache.add(l,a),this.associations.set(a,this.associations.get(n))),n=a}e.material=n}getMaterialType(){return qt}loadMaterial(e){let t=this,n=this.json,i=this.extensions,r=n.materials[e],o,l={},a=r.extensions||{},c=[];if(a[vt.KHR_MATERIALS_UNLIT]){let h=i[vt.KHR_MATERIALS_UNLIT];o=h.getMaterialType(),c.push(h.extendParams(l,r,t))}else{let h=r.pbrMetallicRoughness||{};if(l.color=new Fe(1,1,1),l.opacity=1,Array.isArray(h.baseColorFactor)){let f=h.baseColorFactor;l.color.setRGB(f[0],f[1],f[2],vn),l.opacity=f[3]}h.baseColorTexture!==void 0&&c.push(t.assignTexture(l,"map",h.baseColorTexture,Jt)),l.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,l.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(l,"metalnessMap",h.metallicRoughnessTexture)),c.push(t.assignTexture(l,"roughnessMap",h.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,l)})))}r.doubleSided===!0&&(l.side=Dt);let u=r.alphaMode||ef.OPAQUE;if(u===ef.BLEND?(l.transparent=!0,l.depthWrite=!1):(l.transparent=!1,u===ef.MASK&&(l.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==ri&&(c.push(t.assignTexture(l,"normalMap",r.normalTexture)),l.normalScale=new Ne(1,1),r.normalTexture.scale!==void 0)){let h=r.normalTexture.scale;l.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&o!==ri&&(c.push(t.assignTexture(l,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(l.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==ri){let h=r.emissiveFactor;l.emissive=new Fe().setRGB(h[0],h[1],h[2],vn)}return r.emissiveTexture!==void 0&&o!==ri&&c.push(t.assignTexture(l,"emissiveMap",r.emissiveTexture,Jt)),Promise.all(c).then(function(){let h=new o(l);return r.name&&(h.name=r.name),Gi(h,r),t.associations.set(h,{materials:e}),r.extensions&&cr(i,h,r),h})}createUniqueName(e){let t=Nt.sanitizeNodeName(e||"");if(this.nodeNamesUsed.has(t)){let n=this.nodeNamesUsed.get(t)+1;return this.nodeNamesUsed.set(t,n),t+"_"+n}else return this.nodeNamesUsed.set(t,0),t}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function r(l){return n[vt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(l,t).then(function(a){return Vm(a,l,t)})}let o=[];for(let l=0,a=e.length;l<a;l++){let c=e[l],u=Yy(c),h=i[u];if(h)o.push(h.promise);else{let f;c.extensions&&c.extensions[vt.KHR_DRACO_MESH_COMPRESSION]?f=r(c):f=Vm(new rt,c,t),c.mode===oi.TRIANGLE_STRIP?f=f.then(p=>ju(p,ha)):c.mode===oi.TRIANGLE_FAN&&(f=f.then(p=>ju(p,$r))),i[u]={primitive:c,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,i=this.extensions,r=n.meshes[e],o=r.primitives,l=[];for(let a=0,c=o.length;a<c;a++){let u=o[a].material===void 0?Wy(this.cache):this.getDependency("material",o[a].material);l.push(u)}return l.push(t.loadGeometries(o)),Promise.all(l).then(async function(a){let c=a.slice(0,a.length-1),u=a[a.length-1],h=[];for(let p=0,v=u.length;p<v;p++){let x=u[p],g=o[p],m,M=c[p];if(g.mode===oi.TRIANGLES||g.mode===oi.TRIANGLE_STRIP||g.mode===oi.TRIANGLE_FAN||g.mode===void 0){let R=r.isSkinnedMesh===!0,_=x.hasAttribute("skinIndex")&&x.hasAttribute("skinWeight");R&&_===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),m=R&&_?new No(x,M):new It(x,M),m.isSkinnedMesh===!0&&m.normalizeSkinWeights()}else if(g.mode===oi.LINES)m=new Fo(x,M);else if(g.mode===oi.LINE_STRIP)m=new Zs(x,M);else if(g.mode===oi.LINE_LOOP)m=new Uo(x,M);else if(g.mode===oi.POINTS)m=new Jn(x,M);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(m.geometry.morphAttributes).length>0&&Qy(m,r),m.name=t.createUniqueName(r.name||"mesh_"+e),Gi(m,r),g.extensions&&cr(i,m,g),t.assignFinalMaterial(m),h.push(m)}for(let p=0,v=h.length;p<v;p++)t.associations.set(h[p],{meshes:e,primitives:p});if(h.length===1)return r.extensions&&cr(i,h[0],r),h[0];let f=new Yn;r.extensions&&cr(i,f,r),t.associations.set(f,{meshes:e});for(let p=0,v=h.length;p<v;p++)f.add(h[p]);return f})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new $t(Wt.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new ls(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Gi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let r=i.pop(),o=i,l=[],a=[];for(let c=0,u=o.length;c<u;c++){let h=o[c];if(h){l.push(h);let f=new ke;r!==null&&f.fromArray(r.array,c*16),a.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Ks(l,a)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,o=[],l=[],a=[],c=[],u=[];for(let h=0,f=i.channels.length;h<f;h++){let p=i.channels[h],v=i.samplers[p.sampler],x=p.target,g=x.node,m=i.parameters!==void 0?i.parameters[v.input]:v.input,M=i.parameters!==void 0?i.parameters[v.output]:v.output;x.node!==void 0&&(o.push(this.getDependency("node",g)),l.push(this.getDependency("accessor",m)),a.push(this.getDependency("accessor",M)),c.push(v),u.push(x))}return Promise.all([Promise.all(o),Promise.all(l),Promise.all(a),Promise.all(c),Promise.all(u)]).then(function(h){let f=h[0],p=h[1],v=h[2],x=h[3],g=h[4],m=[];for(let R=0,_=f.length;R<_;R++){let T=f[R],w=p[R],d=v[R],y=x[R],I=g[R];if(T===void 0)continue;T.updateMatrix&&T.updateMatrix();let P=n._createAnimationTracks(T,w,d,y,I);if(P)for(let L=0;L<P.length;L++)m.push(P[L])}let M=new Wo(r,void 0,m);return Gi(M,i),M})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&o.traverse(function(l){if(l.isMesh)for(let a=0,c=i.weights.length;a<c;a++)l.morphTargetInfluences[a]=i.weights[a]}),o})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),o=[],l=i.children||[];for(let c=0,u=l.length;c<u;c++)o.push(n.getDependency("node",l[c]));let a=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(o),a]).then(function(c){let u=c[0],h=c[1],f=c[2];f!==null&&u.traverse(function(p){p.isSkinnedMesh&&p.bind(f,Jy)});for(let p=0,v=h.length;p<v;p++)u.add(h[p]);if(u.userData.pivot!==void 0&&h.length>0){let p=u.userData.pivot,v=h[0];u.pivot=new F().fromArray(p),u.position.x-=p[0],u.position.y-=p[1],u.position.z-=p[2],v.position.set(0,0,0),delete u.userData.pivot}return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?i.createUniqueName(r.name):"",l=[],a=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return a&&l.push(a),r.camera!==void 0&&l.push(i.getDependency("camera",r.camera).then(function(c){return i._getNodeRef(i.cameraCache,r.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){l.push(c)}),this.nodeCache[e]=Promise.all(l).then(function(c){let u;if(r.isBone===!0?u=new Vr:c.length>1?u=new Yn:c.length===1?u=c[0]:u=new Vt,u!==c[0])for(let h=0,f=c.length;h<f;h++)u.add(c[h]);if(r.name&&(u.userData.name=r.name,u.name=o),Gi(u,r),r.extensions&&cr(n,u,r),r.matrix!==void 0){let h=new ke;h.fromArray(r.matrix),u.applyMatrix4(h)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!i.associations.has(u))i.associations.set(u,{});else if(r.mesh!==void 0&&i.meshCache.refs[r.mesh]>1){let h=i.associations.get(u);i.associations.set(u,{...h})}return i.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,r=new Yn;n.name&&(r.name=i.createUniqueName(n.name)),Gi(r,n),n.extensions&&cr(t,r,n);let o=n.nodes||[],l=[];for(let a=0,c=o.length;a<c;a++)l.push(i.getDependency("node",o[a]));return Promise.all(l).then(function(a){for(let u=0,h=a.length;u<h;u++){let f=a[u];f.parent!==null?r.add(Um(f)):r.add(f)}let c=u=>{let h=new Map;for(let[f,p]of i.associations)(f instanceof Ln||f instanceof dn)&&h.set(f,p);return u.traverse(f=>{let p=i.associations.get(f);p!=null&&h.set(f,p)}),h};return i.associations=c(r),r})}_createAnimationTracks(e,t,n,i,r){let o=[],l=e.name?e.name:e.uuid,a=[];function c(p){p.morphTargetInfluences&&a.push(p.name?p.name:p.uuid)}Ds[r.path]===Ds.weights?(c(e),e.isGroup&&e.children.forEach(c)):a.push(l);let u;switch(Ds[r.path]){case Ds.weights:u=rs;break;case Ds.rotation:u=os;break;case Ds.translation:case Ds.scale:u=Rs;break;default:n.itemSize===1?u=rs:u=Rs;break}let h=i.interpolation!==void 0?Gy[i.interpolation]:Qs,f=this._getArrayFromAccessor(n);for(let p=0,v=a.length;p<v;p++){let x=new u(a[p]+"."+Ds[r.path],t.array,f,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(x),o.push(x)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Tf(t.constructor),i=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof os?Ef:kc;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function Ky(s,e,t){let n=e.attributes,i=new Bn;if(n.POSITION!==void 0){let l=t.json.accessors[n.POSITION],a=l.min,c=l.max;if(a!==void 0&&c!==void 0){if(i.set(new F(a[0],a[1],a[2]),new F(c[0],c[1],c[2])),l.normalized){let u=Tf(so[l.componentType]);i.min.multiplyScalar(u),i.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let l=new F,a=new F;for(let c=0,u=r.length;c<u;c++){let h=r[c];if(h.POSITION!==void 0){let f=t.json.accessors[h.POSITION],p=f.min,v=f.max;if(p!==void 0&&v!==void 0){if(a.setX(Math.max(Math.abs(p[0]),Math.abs(v[0]))),a.setY(Math.max(Math.abs(p[1]),Math.abs(v[1]))),a.setZ(Math.max(Math.abs(p[2]),Math.abs(v[2]))),f.normalized){let x=Tf(so[f.componentType]);a.multiplyScalar(x)}l.max(a)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(l)}s.boundingBox=i;let o=new pn;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=o}function Vm(s,e,t){let n=e.attributes,i=[];function r(o,l){return t.getDependency("accessor",o).then(function(a){s.setAttribute(l,a)})}for(let o in n){let l=bf[o]||o.toLowerCase();l in s.attributes||i.push(r(n[o],l))}if(e.indices!==void 0&&!s.index){let o=t.getDependency("accessor",e.indices).then(function(l){s.setIndex(l)});i.push(o)}return mt.workingColorSpace!==vn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${mt.workingColorSpace}" not supported.`),Gi(s,e),Ky(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?Xy(s,e.targets,t):s})}var Vc=class extends Xo{constructor(e){super(e),this.type=Kt}parse(e){let o=function(y,I){switch(y){case 1:throw new Error("THREE.HDRLoader: Read Error: "+(I||""));case 2:throw new Error("THREE.HDRLoader: Write Error: "+(I||""));case 3:throw new Error("THREE.HDRLoader: Bad File Format: "+(I||""));default:case 4:throw new Error("THREE.HDRLoader: Memory Error: "+(I||""))}},h=function(y,I,P){I=I||1024;let H=y.pos,D=-1,U=0,z="",W=String.fromCharCode.apply(null,new Uint16Array(y.subarray(H,H+128)));for(;0>(D=W.indexOf(`
`))&&U<I&&H<y.byteLength;)z+=W,U+=W.length,H+=128,W=String.fromCharCode.apply(null,new Uint16Array(y.subarray(H,H+128)));return-1<D?(P!==!1&&(y.pos+=U+D+1),z+W.slice(0,D)):!1},f=function(y){let I=/^#\?(\S+)/,P=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,L=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,H=/^\s*FORMAT=(\S+)\s*$/,D=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,U={valid:0,string:"",comments:"",programtype:"RGBE",format:"",gamma:1,exposure:1,width:0,height:0},z,W;for((y.pos>=y.byteLength||!(z=h(y)))&&o(1,"no header found"),(W=z.match(I))||o(3,"bad initial token"),U.valid|=1,U.programtype=W[1],U.string+=z+`
`;z=h(y),z!==!1;){if(U.string+=z+`
`,z.charAt(0)==="#"){U.comments+=z+`
`;continue}if((W=z.match(P))&&(U.gamma=parseFloat(W[1])),(W=z.match(L))&&(U.exposure=parseFloat(W[1])),(W=z.match(H))&&(U.valid|=2,U.format=W[1]),(W=z.match(D))&&(U.valid|=4,U.height=parseInt(W[1],10),U.width=parseInt(W[2],10)),U.valid&2&&U.valid&4)break}return U.valid&2||o(3,"missing format specifier"),U.valid&4||o(3,"missing image size specifier"),U},p=function(y,I,P){let L=I;if(L<8||L>32767||y[0]!==2||y[1]!==2||y[2]&128)return new Uint8Array(y);L!==(y[2]<<8|y[3])&&o(3,"wrong scanline width");let H=new Uint8Array(4*I*P);H.length||o(4,"unable to allocate buffer space");let D=0,U=0,z=4*L,W=new Uint8Array(4),G=new Uint8Array(z),ie=P;for(;ie>0&&U<y.byteLength;){U+4>y.byteLength&&o(1),W[0]=y[U++],W[1]=y[U++],W[2]=y[U++],W[3]=y[U++],(W[0]!=2||W[1]!=2||(W[2]<<8|W[3])!=L)&&o(3,"bad rgbe scanline format");let X=0,K;for(;X<z&&U<y.byteLength;){K=y[U++];let pe=K>128;if(pe&&(K-=128),(K===0||X+K>z)&&o(3,"bad scanline data"),pe){let Pe=y[U++];for(let Z=0;Z<K;Z++)G[X++]=Pe}else G.set(y.subarray(U,U+K),X),X+=K,U+=K}let ce=L;for(let pe=0;pe<ce;pe++){let Pe=0;H[D]=G[pe+Pe],Pe+=L,H[D+1]=G[pe+Pe],Pe+=L,H[D+2]=G[pe+Pe],Pe+=L,H[D+3]=G[pe+Pe],D+=4}ie--}return H},v=function(y,I,P,L){let H=y[I+3],D=Math.pow(2,H-128)/255;P[L+0]=y[I+0]*D,P[L+1]=y[I+1]*D,P[L+2]=y[I+2]*D,P[L+3]=1},x=function(y,I,P,L){let H=y[I+3],D=Math.pow(2,H-128)/255;P[L+0]=Fi.toHalfFloat(Math.min(y[I+0]*D,65504)),P[L+1]=Fi.toHalfFloat(Math.min(y[I+1]*D,65504)),P[L+2]=Fi.toHalfFloat(Math.min(y[I+2]*D,65504)),P[L+3]=Fi.toHalfFloat(1)},g=new Uint8Array(e);g.pos=0;let m=f(g),M=m.width,R=m.height,_=p(g.subarray(g.pos),M,R),T,w,d;switch(this.type){case mn:d=_.length/4;let y=new Float32Array(d*4);for(let P=0;P<d;P++)v(_,P*4,y,P*4);T=y,w=mn;break;case Kt:d=_.length/4;let I=new Uint16Array(d*4);for(let P=0;P<d;P++)x(_,P*4,I,P*4);T=I,w=Kt;break;default:throw new Error("THREE.HDRLoader: Unsupported type: "+this.type)}return{width:M,height:R,data:T,header:m.string,gamma:m.gamma,exposure:m.exposure,type:w,colorSpace:vn,minFilter:Rt,magFilter:Rt,generateMipmaps:!1,flipY:!0}}setDataType(e){return this.type=e,this}};function Wm(s,e){let t=s.attributes.position.count,n=s.index.array,i=n.length,r=new rt;for(let a in s.attributes){let c=s.attributes[a];if(c.isInterleavedBufferAttribute){let u=new c.array.constructor(c.count*c.itemSize);for(let h=0;h<c.count;h++)for(let f=0;f<c.itemSize;f++)u[h*c.itemSize+f]=c.array[h*c.data.stride+c.offset+f];if(c.itemSize===3&&u.BYTES_PER_ELEMENT===1){let h=new u.constructor(c.count*4);for(let f=0;f<c.count;f++)for(let p=0;p<3;p++)h[f*4+p]=u[f*3+p];c={array:h,itemSize:4,normalized:c.normalized}}else c={array:u,itemSize:c.itemSize,normalized:c.normalized}}A=new c.array.constructor(c.array.length*e);for(let u=0;u<e;u++)A.set(c.array,u*c.array.length);r.setAttribute(a,new At(A,c.itemSize,c.normalized))}let o=new Float32Array(t*e);for(let a=0;a<e;a++)o.fill(a/(e-1),a*t,(a+1)*t);r.setAttribute("shell",new At(o,1));let l=new Uint32Array(i*e);for(let a=0;a<e;a++)for(let c=0;c<i;c++)l[a*i+c]=n[c]+a*t;return r.setIndex(new At(l,1)),r.userData.perLayer=i,r.userData.layers=e,r}function Xm(s={}){let e=new qt({vertexColors:!0,roughness:s.rough??.82,metalness:0,envMapIntensity:s.env??.7}),t=e.userData.u={uFreq:{value:s.freq??420},uLen:{value:s.len??1},uDroop:{value:s.droop??.95},uWet:{value:0},uSw:{value:new F},uFT:{value:0},uTip:{value:s.tip??1.25},uRim:{value:s.rim??.35},uThin:{value:s.thin??1}};return e.onBeforeCompile=n=>{Object.assign(n.uniforms,t),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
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
{ float fr=pow(1.-saturate(dot(normalize(vViewPosition),normal)),3.); totalEmissiveRadiance+=diffuseColor.rgb*fr*uRim; }`)},e}var Vn=["hips","spine","chest","neck","head","clavL","armL","foreL","handL","thighL","shinL","footL","toeL","clavR","armR","foreR","handR","thighR","shinR","footR","toeR"],Cf={anda:{v:1.371,per:1.1167,h:[[.0106,.8864,-.0159],[.007,.886,-.0145],[.0029,.8854,-.0113],[-.0022,.887,-.0041],[-.0065,.8932,.0034],[-.0093,.901,.009],[-.0139,.9093,.0145],[-.0179,.9118,.0157],[-.0203,.9087,.0166],[-.0222,.9033,.0156],[-.0231,.8999,.0139],[-.0239,.8987,.0117],[-.0244,.8961,.0076],[-.0247,.8918,.003],[-.0246,.8871,-.0021],[-.0234,.8841,-.0069],[-.022,.8833,-.0107],[-.0203,.885,-.0134],[-.0187,.8891,-.0157],[-.0156,.8932,-.0163],[-.012,.8957,-.0154],[-.0083,.896,-.0143],[-.0041,.8962,-.0118],[8e-4,.8954,-.005],[.0067,.8983,.0034],[.0098,.899,.0098],[.0149,.9006,.0146],[.0186,.8999,.0158],[.0211,.8985,.0168],[.0229,.8979,.0152],[.0238,.8987,.0136],[.0247,.8996,.0111],[.0248,.8981,.007],[.0253,.8944,.0026],[.025,.8914,-.0023],[.0236,.8899,-.0067],[.0223,.8894,-.0104],[.0204,.8892,-.013],[.0179,.8885,-.0154],[.0145,.887,-.0158]],c:[.1,.575],q:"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"},passo:{v:1.65,per:.975,h:[[.0117,.8806,-.0089],[.0088,.8805,-.0077],[.0052,.8811,-.0034],[.0018,.886,.0021],[-9e-4,.8931,.007],[-.0037,.9025,.0114],[-.0067,.9072,.0135],[-.0091,.904,.0131],[-.0112,.8991,.0115],[-.0132,.8963,.0105],[-.0152,.8948,.0089],[-.0155,.8935,.0056],[-.0156,.8911,.0022],[-.0159,.8884,-.0014],[-.0153,.8859,-.0025],[-.0157,.8831,-.0049],[-.0152,.8802,-.0073],[-.0144,.8801,-.0085],[-.0135,.8803,-.009],[-.0125,.8794,-.0088],[-.0108,.8775,-.0085],[-.0085,.8773,-.0083],[-.0059,.8774,-.0051],[-.0027,.8818,4e-4],[3e-4,.8888,.0052],[.0027,.8962,.0093],[.0058,.8982,.0105],[.0082,.8939,.0101],[.01,.8891,.0085],[.0124,.888,.0073],[.0144,.8884,.0057],[.0154,.8883,.0024],[.0157,.8869,-9e-4],[.0163,.8839,-.0047],[.0162,.8824,-.0064],[.017,.8811,-.0082],[.0163,.8798,-.0098],[.0155,.8806,-.0109],[.0143,.8815,-.0106],[.0135,.8817,-.0094]],c:[.125,.575],q:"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"},trote:{v:2.783,per:.8,h:[[-8e-4,.9532,.012],[-.0015,.9476,.0115],[-.0012,.937,.0106],[-.0013,.9236,.0104],[-.0019,.9081,.0112],[-.0046,.8926,.0094],[-.0068,.8805,.0046],[-.0081,.8706,-7e-4],[-.0097,.8678,-.005],[-.0109,.8709,-.0086],[-.0115,.8769,-.0115],[-.0093,.8872,-.0136],[-.0075,.9013,-.0131],[-.0059,.9167,-.0107],[-.0034,.9321,-.0065],[-.0017,.9451,-.0013],[6e-4,.9571,.0058],[.0022,.9652,.0107],[.0037,.9695,.013],[.0044,.9697,.0152],[.004,.9672,.0133],[.0045,.9611,.0122],[.0036,.9502,.01],[.0032,.9353,.0082],[.0031,.9184,.0069],[.0044,.9001,.0044],[.0051,.8844,-.0012],[.0048,.8717,-.0069],[.0056,.8653,-.0122],[.0065,.865,-.0171],[.0065,.8693,-.0202],[.0052,.8792,-.0213],[.0049,.8921,-.0205],[.0043,.9071,-.0175],[.0029,.9215,-.0126],[.0032,.934,-.007],[.0015,.9449,.0017],[.0013,.9531,.0085],[6e-4,.9571,.0124],[1e-4,.9566,.0155]],c:[.075,.375],q:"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"},corre:{v:4.288,per:.675,h:[[.0025,.92,.0109],[.0049,.9164,.012],[.0067,.9104,.0121],[.0079,.9024,.0122],[.0083,.8916,.0117],[.0065,.8815,.0055],[.005,.872,5e-4],[.005,.8648,-.0033],[.0039,.862,-.0094],[.0026,.861,-.0148],[5e-4,.8632,-.0179],[6e-4,.8699,-.0196],[9e-4,.8792,-.0191],[.0029,.8904,-.013],[.0038,.8998,-.008],[.0037,.9074,-.0028],[.0031,.9141,.0048],[.0032,.9215,.0074],[.0021,.9251,.0101],[.001,.9258,.0118],[-6e-4,.9249,.0136],[-.0026,.9215,.0146],[-.0049,.9143,.0143],[-.007,.9043,.0137],[-.0081,.8931,.0133],[-.0074,.8813,.0096],[-.0065,.8708,.0038],[-.0065,.8624,-.0021],[-.0057,.8587,-.0085],[-.0054,.8578,-.0134],[-.0025,.8596,-.0179],[-.0025,.8666,-.019],[-.0027,.8758,-.0178],[-.0035,.8871,-.0129],[-.0039,.8967,-.0081],[-.0033,.9047,-.0031],[-.0011,.911,.0062],[-.0019,.9187,.0059],[-1e-4,.9219,.0078],[.001,.9219,.0091]],c:[.1,.375],q:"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"},parado:{v:0,per:7.6833026,h:[[1e-4,.9299,.0039],[.0028,.9261,.0054],[2e-4,.927,3e-4],[-9e-4,.9279,-0],[-3e-4,.928,3e-4],[.0019,.9284,.0038],[.0031,.9278,.006],[.0013,.9261,.0092],[-.0039,.9255,.0123],[-.0088,.9245,.0148],[-.0122,.9255,.0124],[-.0123,.9279,.004],[.0023,.929,.004],[.0181,.9286,-.0023],[.0329,.9294,-.0021],[.0403,.9274,.0018],[.0399,.9292,.0052],[.0323,.9288,.0106],[.0197,.928,.0157],[.005,.9264,.0187],[-.0103,.9243,.0215],[-.0256,.9251,.0186],[-.0173,.9227,.0093],[.0188,.9213,.0028],[.0651,.9184,.0015],[.1021,.9146,.0092],[.1057,.914,.0162],[.0785,.9193,.0148],[.041,.9233,.0073],[.006,.9233,-.0014],[-.0199,.926,-.0056],[-.0354,.927,-.0116],[-.044,.9245,-.0187],[-.0424,.9269,-.0221],[-.0231,.9263,-.0244],[.002,.9246,-.0198],[.0271,.9226,-.0105],[.0526,.9221,-9e-4],[.0801,.9195,.0062],[.0912,.9184,.0084],[.0751,.9215,.0064],[.0381,.9226,.0032],[-.0085,.9219,4e-4],[-.0494,.9235,.0024],[-.0735,.9247,.006],[-.0844,.9237,.0054],[-.0929,.9225,5e-4],[-.1126,.9184,-.0068],[-.1318,.9194,-.0169],[-.1243,.9221,-.0184],[-.0831,.9203,-.0245],[-.0336,.9234,-.0297],[.0051,.9256,-.0277],[.0315,.9249,-.0251],[.0473,.924,-.0165],[.0537,.9218,-.0084],[.0517,.9219,-7e-4],[.0381,.9251,.004],[.011,.925,.0018],[-.0218,.9257,.0022],[-.0456,.9285,.0043],[-.0493,.9272,.0033],[-.036,.9279,.0045],[-.0185,.9289,.0055]],c:[0,1],q:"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"},nada:{v:1.2,per:2.3666572,h:[[.0067,0,-.0037],[-.0125,0,-3e-4],[-.0278,5e-4,.0039],[-.0407,.0033,.0107],[-.0532,.0062,.0125],[-.0633,.0086,.0073],[-.0733,.0086,-2e-4],[-.0798,.0069,-.0023],[-.0812,.0074,.0011],[-.0837,.0061,-.0022],[-.0822,.0024,-.0075],[-.0792,-5e-4,-.0043],[-.0753,-.0016,-.0071],[-.0716,-.0027,-.0126],[-.0666,-.0051,-.0119],[-.0565,-.005,-.0048],[-.048,-.0056,-.0015],[-.0372,-.0051,.0036],[-.0249,-.0035,.0133],[-.0119,-.0022,.0201],[.0044,-1e-4,.0202],[.0197,.0024,.0161],[.0318,.003,.0153],[.0485,.0038,.0242],[.0621,.0057,.0228],[.0662,.0026,.0172],[.0676,1e-4,.0073],[.0713,9e-4,.0027],[.0766,1e-4,.0012],[.0787,-9e-4,-.0058],[.0759,-.0029,-.0124],[.0739,-.0051,-.0118],[.073,-.0057,-.0123],[.0651,-.0064,-.017],[.0611,-.0066,-.0162],[.0557,-.0039,-.0131],[.0498,-.0015,-.0139],[.0386,-.0013,-.0182],[.025,-.0021,-.0141],[.0175,-7e-4,-.0062]],c:[0,1],q:"u2cpBdz7skpTUVMACviEYgVWivkc/HteSFbsCmv0MV13VecMrvXXXQVWivkc/HteXvYIwkAPiW64/PbW5RyzdeD1Kd7VCox6eEJA/mLtxmtzUxj94O58X1tTowqkBWJgdFnjCtYExloFVor5HPx7XjRb7yVfDh9QfzfHPdoFOWGIN6A9/QVLYZ5MAwD+/YNmP2nv+9b7nUhUd+gAMfihLWh88/9t+CMdQGj5AnP6/0lOUYT6dvLFYWxWXPXW8b1cilYrCrvswls+Va8Lou9XXWxWXPXW8b1cKPf1wYcIR291/xHXXxYxd3v6P95bCA970UbAASjxkmlKXdEAq/KdVn1gVAfGBKVTTWidB8sDtElsVlz11vG9XKdjHBjWDixLTUTjMi4FZ1/VQ/8vUQYnYctKYf/H/txn4Ga1++38+UugdiIBlvmhL6x7bQDB+WUgG2mHAU36zkjoUK31j+4XYYZW9vHg6Zxak1buCSXnZVr2VGsLTevFXIZW9vHg6Zxaxfbbw8ICk3CAAObYlxC+eKX73eAoAwl8DE0lBMTzZGUSZoUDI/VhTKxppgUeBONHLm3FBaQDdEKGVvbx4OmcWotsvQtrC9RB2VK1KQoCLlgDUhUmSgKPWmJJsAAuAd1owV9g/nH/61Thb77/wPehPeZ20f4e+LcudmmfASH7WkgTUbfzN+14YB9X7PAh5t1YY1g/CuPk7VdhV5sLeOkIWh9X7PAh5t1YPPa2xKH/BHFgA+7aHg3Defn/feFkBDt8Z1KDBn72RGEYbV8GfPcYQoBxkQQeAvM6u3WeBIAB/TEfV+zwIebdWFp02gDgBuM0f2H5IJ3+FUwMX2UWNf+/Uo1LhQRyBRRni1XrA1IECF+pYBj+R/ZRU2Zr8vzn9vhEQ2lZA338qUgCUdTyIu1kYEtX+vDH4/tXclqCCprkr1VZWnELrukhV0tX+vDH4/tXQPZJxHP+yHCaBU/bywvuec4DB+AtB6x7/VMACCz471/zcToI2vhGOcp2owLG/YsvBntUAi79IiNLV/rwx+P7V/V4YPr/AmAp3218GIT6rjyqZ30CMfm6SnlOWgQyB8Vk31A4BPkG4GLUWp3/GPr+WZpjLf9Z+jBQ8mhnBV7+D0mSULbyqO3YYKlWTfG/4lNYPlw1CpvkyFM2XXAK8OlCVKlWTfG/4lNY1vU4xDf9r3BzBRnbigr8ebYEat48CCV7pFGgCU754WF2cjQKPvn2N0B3DwKn+QUu13p8AS/5RyOpVk3xv+JTWMd6H/hr/kcjtXWvEHbzvi1obWT4B+6AP2xL2QFKCBBnslltAfYGCVvUZAIEv/68Tg1sBgSG/ntE/2gbBlL+70iVT6Dylu2hYXdVTvEx4k1ZIV4DCczk3VGyYHQIGuqDUHdVTvEx4k1ZkfV8w9P9SHCHBCTaPAureW4EZ9w7CnF6ykyQC077pGVqbuYMIfotP55ywwav/YU443WUBhb9VjF3VU7xMeJNWaF5n/fr8w8lE3eECZfloyWpaqjwrd3xOx1L9P4PCFJnF2NC/lEGwVBhcHEHwgO0PK916gcwA5sxBmmaBWD+7kh/TnbyBe1gYrhTb/ES4ZVaZmAnBqHlvE/JZNQE4OreS7hTb/ES4ZVax/XDwu/+7W/hAyzZgAxDeXQEUNoQDYp5TEgmDcj8wWhoZtsOBfsrSydpyQ7IBiVHkG0TD7oFL0C4U2/xEuGVWhh0QPnI4sksMXFJBEnSPSb6X1Lubcv+P0NMOP0QB4RmEWoj/EIFWUfKd70HnAUSLBJ8eAjjBOUdVGgKBNv+CUoLTi7xI+xgYhtT6O9K4J5agmGTAxHmrE6kZq4BpeuySRtT6O9K4J5a7PY/wtv+vW+zBGTYsgz1eEEFiNkpDUF540b7Ca7562nQX8wKG/nmU2VgyQ9sCg5SC2U6EG8JS0wbU+jvSuCeWg9ocf2Az4g46mK5BRS/fjDMT2f1nL0iSiNMpPzTBaxmH20I+wcEmEI4e+MHFgYtIXl+ughCBdsQJGdbAa39v0vbTL/vGOvfYjJSN+4K4Axb4WLNAcTmPU1DaSD/vOw5RjJSN+4K4AxbjfpjwJv+7W6QCGDWLw0EeIsIrdjxC+t4bEauCNH4SWoVYV4Jk/iOUuBhJg3MCPNQY2VsDSYIiEwyUjfuCuAMW4tXGAU8wfNEXU45EemxCD61OREEwrg5WWhJvPy5BaVoQWsE+wIEkEUye2kI7QUqIUp+LAkYBf0RE2YkACD+M020S3bu7Ou1Yw9RAO0S4StcvGIXAeLmek2DakL9JO1gRA9RAO0S4Stc/QGovIr/1GzVD1zSqw99dWMPDNbbDEB3W0cODIb7e2ndZXcNGfoZTGhodg5wBzxID2qQDhUHzkUPUQDtEuErXDVHaBHxuR1OdThtIguscEbvJOwXFbwqY6ZFU/4AByZrXGQR/SUFOE99dbAG0wJFMth5CwdXAoAm9mRWACL/q07DS+bvEe98ZJlRWu6g5V9d92HWANfpVk9paIX9p+8rSJlRWu6g5V9dkg6Ft1oCdWibGO7KvRTxbz8XrtHyDTN0+EgBELr+7WfWaVUSkvt5RU9uHRIsB+49OnFaEjsGdTiZUVruoOVfXWw43CEVuPRSpCXlMGarnElmFSkpEML0ZUNEhQDMCOprlln4/zUHIltObMQCFP8nRE5yzAL//oU5s2OqASIAQFCeTAXzfvPvZMdSL/Ff7HpeLWC9AbPuplIVZN//kfPRTsdSL/Ff7HpeRBvTtUkCqWTqH93EzRW8akoeas4PDGlxQUfiERMA0Wiaa8EUm/v9QbhxLhEEAiM4qHYyES4A0SzHUi/xX+x6XvwqITOUuxZV3BePOcau1EzGC1M0lMYKZS1DWQBiCYxshlX6/x4I4l5wZmQC1f+0TB1sfgLJ/3hEF2OcAskA+VAFTeT1UvdbZZ1T5vNC8ipfJl5MAoH061VyX0UB+Pj8VJ1T5vNC8ipfZisytXABWV4EKAK9hxRcY8wlSs42A69vOUP5Ecf/bmsUaMgUP/tjR5FtWhCgAB5APnFMEIz/YzmdU+bzQvIqXwgej0G0w+BWcw15PtW1dFJ2BF86xcylZUZCef9uCRhty1oB/9oH4FneaZYExwHGR/9v3QSDAcI9OGTFAT4AmU8nTVv3dPmNZb1U3fTa9tde71q0AUz50FkfWcQBMf3QW71U3fTa9tde5jwqttj//VRMM822LBH+Wd4yQ8s1APNo5T8fEN79tm2xXzESv/rfUpxi3RTFCGdOHWURFRQIK0u9VN302vbXXvoS+Er/zFNYDgY9QT2+H1jC//k9tNH6ZbFD4v5SCE5ssWAN/n0GmFNGby0HjQO/Puh0ngcCA3gzPmWsADoAUE44Tmb3dPrMZExW4PMb+pBduFj+/Qf+N1xqVDb+gwEwYExW4PMb+pBdVExWuWT7ckoBQUe1bwtFUL1Bo86b+wJiPkAgCoP4/W3jWMAKuvcYW4FYWhOJC65ZHVy3E7UK/lVMVuDzG/qQXf8LiVAY1HZYCwJkQ+PEV1vC/dZAQdRLZWNFDf7oBWBrRWOB/EYEnFBlc8sFFQILN095JAaXAVcopGXB/nr+xk3wTun5qvt6ZBlXW/X7/i9dpFtP+sEDGVkMWrD6zAWgWhlXW/X7/i9d4VeOvTP1QECoTrG3wwVARv5PN9Xa+ANaEUKPCW334GwOXO4J0vbmV0BdVg/EB/pVyWCTDxAH/1EZV1v1+/4vXdsH+1NG2SRYuP9rRd3J6lyr/ERDg9ahZPREx/2jBLdrbGHz+0MD21KGcocD8P8NOS14ngPD/+crRGYt/TP930yhT5P87/0iZM1WGvi7A6ldgV5N+YwIo1WaYKr6TQlIU81WGvi7A6ld7GEyxAjwbzbfWDe7dv9DPftaHdpF9hdR/kZdDQ/5b2k9Y/QNXfcnT5Jm7g+aBa9KdGbrD6QF2ErNVhr4uwOpXQAE/VVJ3oZYgP2ERsvOx15H+6RERdm+ZAFDZP/zBPJsZlvb/YEDhFm6a5D/cfv5RH1zJv/F+wQ392aL/P372UtnULn/FgGWY8RWyPohCmhdlF/l/IoMJlQGY1YAsAtBUMRWyPohCmhd12obzgPtBi7XYB7B1vnjNr1iYeKM89hKIk1KEAL6qWSSaeIQaffZRUJuBhDtAu8+V24GEOkCyz7EVsj6IQpoXWYA91bu4k1ZYvvjRnjTt2CL+fhEON3cZVxD8QAtBbZsD1IMACoEJWKVXi36+PaRVQZrDflI+HBFK2fQ/H76fku8UHED2wQlY4RWB/5GEbdc0WHO/2URs1CNZloF3A7ySoRWB/5GEbdcLXLC243tJinlZ/3KUvgnNFpnb++V9MdIAVAbEs75EGJIb04SQva/O9N0hw2r/GkyP3ZnDTf8+y6EVgf+RhG3XGD9KVYe6I5bEfjxRhnZ3WIb9jZEWuWCaL9FZwGSBDdrWE3lAAoE5mXCWGb61faYWwxnMvku+DdL4WaD/k767EvPUMUFgwi6Yg1W7//qFvFbomNaBKcXq0xIaAQLIBVLRg1W7//qFvFbG3iw6+nv3SNhburW3viZMSZqif49+BVH+E0fFPz4P2OocnMT7vMVNDd4CwuT9PkolXo/CsLzMyENVu//6hbxW1L8UlXe7Gdd2vbYRvfdnGSm9M5Coe0GazNGhwGzAvxqWVRSAJsBQ2AOY7kAsfi6UNdvqv/9+No96WZVAIn51UvKUCEHTQtgYqtVRAHEGj9bPGRHBx0bfEoIaCUOkRj4RKtVRAHEGj9bC3zt+gvxUxtEdNDiS/g1LMdsyAwI/B5CXUljFfz3XmYVcRwUD/K/Nv92UArC8GgrDHl4CSbwSCWrVUQBxBo/W+z8W1Wr7+xdWPdwR6zgHGU/9bFCXPG6a5pIKwOhAF1pXV7AAG7+dlZSb/MFJ/mEPhx5wgSF+HQor2fX/zD3iErwUHkHrwwOYp1V2wFgHXxaI2ROCMEdfkmUZ9AP7RpoRJ1V2wFgHXxaMH1RBfjwXhWjeUzu1/kqIzBxYRQlAiQ41EZfFC71F2i4aOsSxvB6RVZvsw9D+cs8GHJND2z4cjedVdsBYB18Wob8IFVX8otetfcoRzbjFma09QVC4PN/bG5M8gQ1/olmJmYzAen680zZdjAJ5/gVLoR9zges91cW9GgSADT3vEg4Ue0Ggw3CYfhVNwGAHshZ4WNACFsfL0nYZm0QWhzMRPhVNwGAHshZRH1UCMnyKBXOfbr3MwELFgR6RQuzCPMjjUdUDQXtkWeOWaILCux7WHpeSBbZAWlTHWQ/FiIAlkz4VTcBgB7IWVz8RFQj9alf2veGRu3lQ2e79XdAEvjQbTBQNAdW/HBjAmtwAvb3u0XweSgJ7fV1JIh+UQfW9PcNUWm8ALD4X0jMUcIEQA1wYZJW2v42HaJZ7mOiB40fGUm0ZooPPx3WRJJW2v42HaJZYX01Btz6dxh9fmX9wA6gDLp9ewCqEEURzEc5B/zmt2ZGUAQG9eZQYI9VqRV3/rBc61pqFQ79dleSVtr+Nh2iWUr+YlTk9bJf6vnwRmXmPWfr96lA9vffbbZPagg3+p9jMG7tAd30I0DZej8I2PPMIKd+MAYA854L82fq/kf2CkpzUYQBnAonYntWsfsnGpBa3mM9B6IenUnSZoAOfx3HRHtWsfsnGpBaZHtGAdEKPiClevsAIyI7DQp6OwGtIuMQPEfHDkHqC2fLVuAMJelYWrBdcxLt+PJUAF5gEtL4mlR7VrH7JxqQWukBlVXI9H9eiP7uR6HkQ2Yo/R1DCfHsa4BMqQc1+Almr23l/x3ztEAEe6MFifI1IKd+egMn8sgLmmb8/AD0hEuXUBf+LwcpY+1VGPhHFt9bzGKqBvobIUxBZigN6BuJRu1VGPhHFt9bMXUV+oIdwSkfctQB8DUgFc5wRQI4NrYaF0jZE1DsAWYdYN8Qf+m2T9dloBFc9uNKQWTKEbz2Ak3tVRj4RxbfWxEHAld88XpchQOhSbbg2mMcA0JH5+UHZylH3wYm981p3GgF/9XyM0iwd9oCE/BhKr58jQAk8OMXeGV8/d7zCE11UMj6iAVBYxVW+fTQEi5cYmDjBrkYOFDVYhILbRofTBVW+fTQEi5ctW6a8FMqzy18aVP8IEMlGwdoL/yKQnUhHUpZGD3vFWRoZ98USeooRTFtExLz8yc/8WwNEv3zmj8VVvn00BIuXD0Ki1fh7jlbjAemSXXdiGILCGZJQdxAYmdD5Qf79ztsr1/vAUT0LVR3bhMB+et4PcF2IP5Z7HwrcmTR/+v0jk52UHv8Gwc7Y7pWgPaMFGBbnVdqBVwWblqBUuYEOBltXrpWgPaMFGBbJmkN53oycC7TYY/wb0opIKdd7vJwSUItCUouGzbxuGMnbBwXLeqgPM1yQxCN7lYz/3RND7btHC66VoD2jBRgW/EKilbH7eJbSwnyR//bHmM2CktI29iSYTpDIQyR+htsRFhXCOL23lsLY3EEgeoNTsZuCQFa6lo8U2NIAg72FVCrT30Bpgm0Y4BVBvupGN5blFNPBmkVVl4gTDcFqRY8ZIBVBvupGN5bTmCB3sw5cTOlViTi6E7tKVBNRumuScpCokZNHJvx6WXAbKkXUOkCOzFzIA616SoxRnXpDP3o+CuAVQb7qRjeW+sLJ1Wp7NNcfQu3RXfa6WOxDQJIkdEZXpRCswwc+mts6VlQCOj1KFoCY1wEL+m5TTdwLQAa6Sc57GJIAtb0bFDrTksCmwhhZKtUxfvhF+FcJFOBBvoTBl/ATKoF5hQeZKtUxfvhF+Fce1LW2Lo/ID8LRULUwlBnOF86SNxzRMBTzUKlGxzxkmi+Z5kXgOmDQ8lu9BE57zU7GnBmEbjuszirVMX74RfhXOsQclVI6f5aLRAgRnXWW2FEEv9HHc8RXM9CPws/+FJsCGD8BGfziFMXazYE+ulsQml28P/16VErs2PVACbzOk+cThkBmAXaZE9Uh/pxFPRdu1EVBuMPBmHSS8sFwRCWZU9Uh/pxFPRdMUZw1BNCD0jIMkfGCU8BQXgnW89nOh9fcUGTGJbuzGlFXa4Vy+n7UdNjjhh3+ONLlGU/GLr3i0lPVIf6cRT0XV8VPFNv6SNckhSDRCrWjWHaFptGA88RXD1EBQrG9m5r2mRPArrxek3zccoDj+t4Ngl6NgCT68IgS2SqAFPzgk7UThIALgPLZG5ULfkWEW1eDVGkBlkLMGIiTOMGYwzpZW5ULfkWEW1e8DooziBBo042JGi/Mk1JRucYV8i9MnNkrEHzElTqB2rJVkEQ6Od7WUBbyBUv+LlWBFuxFSP4/FZuVC35FhFtXsAaK1Bz5/Bc/RmwQaHTFGH6G9hCUs+cXaFE7Qgr9jlrumXmAHDxTkzHdUcEE+6bLuR7cQH27ZUa2GMHAF/y7E4cTw8AywCeZJRUEPkvDsNeOFGNCBkHTWI6TRwJcAhRZZRUEPkvDsNeJjGuxgw+qFIvG1a+kEv7SvUN0sigKdJqREI+FAzswWkwXfMQt+jiUk9ijBHu9ExPE2JwEev0nE+UVBD5Lw7DXscgxEzS5W9duSEVPePQamBDIxw9Z88ZXxpDIQiE911s/GFYAWnzX1F4coAE4e53Nhh5MAK07p8l2GNrAEvzE09hT0YBIABnZHpUOvoUDRhfvFAzCxsEm2LrTdULlwWzZHpUOvoUDRhf+ig3vwM6gVSOFrq/sEl1T4YJeMleKB5sFUb6FWDuVmf9ZFwS+uk6SRls0A5z8olB1W09DvfxnD56VDr6FA0YX7YkzEce5z1gZihbNkTRC2JRKR41ANKvYoZB/wgD+mxtN1pvBIv2MVqgZkkBUuuiScdvq/6S6+c6DGTjAC709E4AUOABp//lYwVV1vr/C8leY1DKDKcBxGJNTmwNMwNPZAVV1vr/C8leKh/MuWs09FeEEbfC2EVFVr4EAsziJY5u90gNFifwmGXQakYSQeviQNVxawxu8U832HX4ClXwJy4FVdb6/wvJXiIi00AM75Rneig+L5DZDWkNJRkn1uJjcAVCvwqk/BRtU1JFCA/6emEnVg0BjeoxXD1b/f+Y6i5XGGTxAk32IU8pUP8DjwC0Y+dUAP1SDPFez1CjDAYBc2KdTk0NsgEeZOdUAP1SDPFe4RB3tw8qOV9+CkzI+zvXYZn+k9GkHkVzz0e/FM7wyWbbbNsQCuwPPppzrgeg7TczcXfUBfLseSnnVAD9UgzxXi4oWj6J+AtolSKeOK/k/2nAGUgi6v+aeBRDCwtQ/nBsmFPLCJn7bmCGV/UCw+xYW99c8QG07OtVwGQ2BWv4aE4PUBMImwGHY8tUKwEuDfZeHVEYDIoARWJWTqkMvP9uZMtUKwEuDfZe8wApuS8ePWY/BE7QYC5Fbbf7rdd1GbR20UMwE8nyB2pYaZoQaO6PRLlvtAfs7907S3KzBpDv0jbLVCsBLg32Xoo26z40ADZhxxoySeDyrmTXGP42WQpocOVEKAiS/o5rElz2BD77pljQZAUERPAsTSFuIQIb8Dk/+WXhBUH510xnUL8JiAAdY2BVzgJ3C6Je9lG0DHz+emEWT3wNTv2yY2BVzgJ3C6Jer/m7vKYXG2ooAE7UKyYXcif69dnfFul3sEAtEFz0omyWX0gPePF5UodlvA5f/HRM4md8Dsz7PElgVc4CdwuiXqpD6zvjB0paXBjtTmwBxGHKGDJHhQrnZl9JoQRF/sNoHGP7AD372VC0b7oCWfMjPSd41wBj80UqgGd0Blb74UrvUAcIR/7SYnJVngByBwFfHVSPDBX7iF9yUfwNTvqUYXJVngByBwFfa/arwHwSRG0m/c3WGSDSdAP4DtyBEi55/0DKBeDv7WypU+EEBPBrXzBV3hB/Bd9dFloQEWcENFlyVZ4AcgcBX2JQ/zKuDJ9UQSP7SZUHCGIGI9tJhwZIYvJM4wF+/T1mJWf3/QD7mUvIdFYBb/VMM9V6+/+i9Xki"},boia:{v:1.2,per:1.6166602,h:[[.0021,.0068,-.0113],[.0023,.0109,-.0013],[.0016,.0138,.011],[6e-4,.016,.0224],[-5e-4,.0186,.0314],[-.0015,.0203,.0387],[-.0014,.0204,.0467],[3e-4,.0214,.0526],[.003,.0232,.0567],[.0046,.0251,.0561],[.0042,.0262,.0534],[.0039,.0259,.0492],[.0037,.0241,.0434],[.003,.0211,.036],[.0023,.0176,.0278],[.0014,.0141,.0188],[2e-4,.0099,.0096],[-.001,.0054,5e-4],[-.0022,7e-4,-.0076],[-.0029,-.0038,-.0142],[-.0033,-.0081,-.0199],[-.0034,-.0121,-.0262],[-.0029,-.0156,-.0317],[-.0026,-.0182,-.0357],[-.0025,-.0202,-.0394],[-.0027,-.0214,-.0414],[-.003,-.022,-.0411],[-.0032,-.0225,-.0385],[-.0028,-.023,-.0342],[-.0021,-.0231,-.0289],[-9e-4,-.0228,-.0242],[1e-4,-.0214,-.019],[6e-4,-.0195,-.0156],[7e-4,-.0178,-.0147],[6e-4,-.0162,-.0162],[4e-4,-.0144,-.019],[3e-4,-.0111,-.0197],[5e-4,-.0073,-.0196],[.001,-.0029,-.0187],[.0016,.002,-.0164]],c:[0,1],q:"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"},corta:{v:0,per:1.7833262,h:[[-.0141,.929,-.047],[-.013,.9287,-.047],[-.0122,.9294,-.0475],[-.0118,.93,-.0476],[-.0114,.9305,-.0463],[-.0109,.93,-.0433],[-.0111,.9298,-.039],[-.0106,.93,-.0336],[-.0099,.9299,-.0276],[-.0091,.9295,-.0223],[-.0084,.9297,-.0183],[-.0084,.9291,-.0179],[-.0097,.9286,-.0221],[-.0109,.9285,-.0272],[-.0129,.9284,-.0325],[-.0153,.9281,-.0376],[-.018,.9269,-.0416],[-.021,.9266,-.0436],[-.0231,.9266,-.0422],[-.0223,.9266,-.0338],[-.016,.9231,-.0224],[-.0107,.9231,-.0088],[-.0085,.9223,-.0023],[-.0039,.9214,-.0042],[-5e-4,.9235,-.0076],[.0023,.9257,-.0091],[.004,.9264,-.0081],[.0047,.9263,-.0067],[.006,.9261,-.0054],[.0086,.9252,-.0046],[.0113,.9238,-.0042],[.0166,.9219,-.0028],[.021,.9193,.001],[.0267,.9157,.0066],[.0336,.9107,.0138],[.0381,.9052,.0231],[.0426,.8977,.0331],[.0472,.889,.0412],[.0513,.8789,.0488],[.0543,.8679,.0556],[.0534,.8586,.0639],[.0494,.8541,.0723],[.0407,.8576,.0826],[.027,.8676,.0951],[.0119,.877,.1063],[-.0024,.8843,.1126],[-.0131,.8903,.11],[-.0206,.8966,.0967],[-.0259,.9036,.0698],[-.0297,.91,.0294],[-.0331,.916,-.0131],[-.0329,.9245,-.0337],[-.0283,.9242,-.0439],[-.0243,.9245,-.0531],[-.0202,.9264,-.059],[-.016,.929,-.0548]],c:[0,1],q:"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"}};var Ls=Math.PI/180,yn=(s,e,t)=>new F(s,e,t),Zy=yn(1,0,0),jy=yn(0,1,0),$y=yn(0,0,1),Ft=(s,e)=>{let t=s.length,n=(e%1+1)%1*t,i=Math.floor(n),r=n-i,o=s[(i+t-1)%t],l=s[i%t],a=s[(i+1)%t],c=s[(i+2)%t];return l+.5*r*(a-o+r*(2*o-5*l+4*a-c+r*(3*(l-a)+c-o)))},Bs=.031,Gc={hx:[1.3,-1.2,-3.8,-7,-1,6,4.4,2.6],hy:[0,0,0,1.6,5,.6,0,0],fx:[2.6,.7,-1.8,-4.6,-7,1,8,5.2],fy:[0,0,0,0,.8,5.4,1.4,0]},ai={hx:[7,11,1,-12,-18,-15,-9,-1],hy:[2.5,0,0,0,5,8,7,5],h2:[6,10,10,0,-14,-13,-5,3],h2y:[4,1,0,0,1,6,7,6],fx:[-9,-2,3.5,11,19,12,1,-11],fy:[5,8,11,11,5,0,0,0],f2:[-6,2,7,12,20,24,15,4],f2y:[0,8,12,13,9,5,0,0],up:[.05,.02,0,.03,.08,.07,.02,.02],pt:[-3,1,9,9,3,-4,-6,-6],sp:[10,14,4,-6,-11,-7,-1,5]},lo=class{constructor(e){this.b={},this.o=[],e.traverse(t=>{if(t.isBone){let n=t.parent&&t.parent.isBone?this.b[t.parent.name]:null,i={n:t,p:n,off:t.position.clone(),q:new lt,w:yn(0,0,0)};this.b[t.name]=i,this.o.push(i)}}),this.root=this.o[0]}put(e,t,n){let i=this.b[e];return i.q.copy(t),i.p?(i.w.copy(i.off).applyQuaternion(i.p.q).add(i.p.w),i.n.quaternion.copy(i.p.q).invert().multiply(t)):(i.w.copy(n),i.n.position.copy(n),i.n.quaternion.copy(t)),i.w}},Qc=new lt,Yc=new lt,Qm=new lt,Pt=(s,e=new lt)=>e.setFromAxisAngle(Zy,s),Cn=(s,e=new lt)=>e.setFromAxisAngle(jy,s),ao=(s,e=new lt)=>e.setFromAxisAngle($y,s),nn=(s,e,t)=>s+(e-s)*t,tn=(()=>{let s={};for(let e in Cf){let t=Cf[e],n=atob(t.q),i=new Uint8Array(n.length);for(let l=0;l<i.length;l++)i[l]=n.charCodeAt(l);let r=new Int16Array(i.buffer),o=new Float32Array(r.length);for(let l=0;l<o.length;l++)o[l]=r[l]/32767;s[e]={...t,F:o,s:t.v*t.per,n:o.length/Vn.length/4}}return[s.anda,s.passo,s.trote,s.corre,s.parado,s.nada,s.boia,s.corta]})(),Kc=Vn.length,Wc=new Float32Array(Kc*4),oo=new Float32Array(Kc*4),Ym=new Float32Array(Kc*4);function eM(s,e,t,n){let i=(e%1+1)%1*s.n,r=Math.floor(i),o=i-r,l=o*o,a=l*o,c=-.5*a+l-.5*o,u=1.5*a-2.5*l+1,h=-1.5*a+2*l+.5*o,f=.5*a-.5*l,p=Kc*4,v=s.F,x=(r+s.n-1)%s.n*p,g=r%s.n*p,m=(r+1)%s.n*p,M=(r+2)%s.n*p;for(let T=0;T<p;T+=4){let w=0;for(let y=0;y<4;y++)Wc[T+y]=v[x+T+y]*c+v[g+T+y]*u+v[m+T+y]*h+v[M+T+y]*f,n&&(Ym[T+y]=Wc[T+y]),w+=Wc[T+y]*Ym[T+y];let d=w<0?-t:t;for(let y=0;y<4;y++)oo[T+y]+=Wc[T+y]*d}let R=s.h,_=T=>R[r%s.n][T]*(1-o)+R[(r+1)%s.n][T]*o;return[_(0),_(1),_(2)]}var ro=(s,e)=>{oo.fill(0);let t=[0,0,0],n=1;for(let[i,r,o]of e)if(Math.abs(o)>.001){let l=eM(i,r,o,n);n=0;for(let a=0;a<3;a++)t[a]+=l[a]*o}return Vn.forEach((i,r)=>s[i].set(oo[r*4],oo[r*4+1],oo[r*4+2],oo[r*4+3]).normalize()),t},hr=Wt.smoothstep,Gn=Wt.clamp,qc=class{constructor(e){this.r=new lo(e);let t=this.r.b,n=(i,r,o)=>new lt().setFromUnitVectors(t[i].off.clone().normalize(),o.normalize());this.al={};for(let[i,r]of[["L",1],["R",-1]])this.al["thigh"+i]=n("shin"+i,0,yn(.045*r,-1,0)),this.al["shin"+i]=n("foot"+i,0,yn(.01*r,-1,-.02)),this.al["arm"+i]=n("fore"+i,0,yn(.13*r,-1,0)),this.al["fore"+i]=n("hand"+i,0,yn(-.04*r,-1,.05));this.ph=0,this.v=0,this.w=0,this.sw=0,this.t=0,this.lk={R:{x:0,z:0,on:0},L:{x:0,z:0,on:0}},this.q={};for(let i of Vn)this.q[i]=new lt;ro(this.q,[[tn[4],.1,1]]),this.q0R=this.q.handR.clone().slerp(this.q.foreR,.45),this.uw=0}braco(e,t,n,i){let r=this.r,o=r.b["arm"+e],l=r.b["fore"+e],a=r.b["hand"+e],c=o.w,u=l.w.clone(),h=a.w.clone(),f=u.distanceTo(c),p=h.distanceTo(u),v=h.clone().lerp(t,n).sub(c),x=Gn(v.length(),.12,(f+p)*.995);v.normalize();let g=u.clone().sub(c),m=g.clone().addScaledVector(v,-g.dot(v));i&&m.lerp(i,n),m.addScaledVector(v,-m.dot(v)),m.lengthSq()<1e-5&&m.set(0,-1,-.3),m.normalize();let M=Gn((f*f+x*x-p*p)/(2*f*x),-1,1),R=c.clone().addScaledVector(v,M*f).addScaledVector(m,Math.sqrt(1-M*M)*f),_=c.clone().addScaledVector(v,x),T=new lt,w=l.q.clone().invert().multiply(a.q);T.setFromUnitVectors(g.normalize(),R.clone().sub(c).normalize()).multiply(o.q),r.put("arm"+e,T.clone()),T.setFromUnitVectors(h.sub(u).normalize(),_.sub(R).normalize()).multiply(l.q),r.put("fore"+e,T.clone()),r.put("hand"+e,T.multiply(w))}leg(e,t){let n=this.r,i=n.b["thigh"+e],r=n.b["shin"+e],o=n.b["foot"+e],l=i.w,a=r.w.clone(),c=o.w.clone(),u=a.distanceTo(l),h=c.distanceTo(a),f=t.clone().sub(l),p=Gn(f.length(),.3,(u+h)*.9985);f.normalize();let v=a.clone().sub(l),x=v.clone().addScaledVector(f,-v.dot(f));x.lengthSq()<1e-5&&x.set(0,0,1).applyQuaternion(i.q),x.addScaledVector(f,-x.dot(f)).normalize();let g=Gn((u*u+p*p-h*h)/(2*u*p),-1,1),m=l.clone().addScaledVector(f,g*u).addScaledVector(x,Math.sqrt(1-g*g)*u),M=l.clone().addScaledVector(f,p),R=new lt;R.setFromUnitVectors(v.normalize(),m.clone().sub(l).normalize()).multiply(i.q),n.put("thigh"+e,R.clone()),R.setFromUnitVectors(c.sub(a).normalize(),M.sub(m).normalize()).multiply(r.q),n.put("shin"+e,R.clone())}parado(e,t,n){this.pi=((this.pi??.1)+t/tn[4].per*(.1+.75*hr(Math.sin(n*.31)+Math.sin(n*.173+1),.1,1.1)))%1;let i=ro(e,[[tn[4],this.pi,1]]),r=Math.sin(n*1.75),o=Pt(-r*.012);e.chest.premultiply(o);for(let l of"LR")for(let a of["clav","arm","fore","hand"])e[a+l].premultiply(o);return e.head.premultiply(Cn((Math.sin(n*.43)*.2+Math.sin(n*.19+2)*.26)*hr(Math.sin(n*.23+1),-.3,.5))),i}nado(e,t,n){let i=this.fl=(this.fl??1)+((n<.35?1:0)-(this.fl??1))*Math.min(1,t*2.2);this.pn=((this.pn||0)+t*nn(.12+n*.34,.42,i))%1;let r=this.qf||=Object.fromEntries(Vn.map(a=>[a,new lt])),o=ro(e,[[tn[5],this.pn,1]]),l=Pt(-8*Ls);for(let a of Vn)e[a].premultiply(l);if(i>.004){let a=ro(r,[[tn[6],this.pn,1]]),c=Pt(-66*Ls),u=Pt(-14*Ls);for(let h of Vn)r[h].premultiply(c),(h==="head"||h==="neck")&&r[h].premultiply(h==="head"?Pt(-36*Ls):u),e[h].slerp(r[h],i);for(let h=0;h<3;h++)o[h]=nn(o[h],a[h],i);o[1]-=.45*i}return o}update(e,t,n,i={}){this.t+=e;let r=this.t,o=this.r,l=i.ground;this.v+=(t-this.v)*Math.min(1,e*11+(e?0:1)),i.fix&&(this.v=t);let a=this.v;this.sw+=((n?1:0)-this.sw)*Math.min(1,e*4);let c=this.sw<.004?0:this.sw,u=a<tn[1].v?Gn((a-tn[0].v)/(tn[1].v-tn[0].v),0,1):a<tn[2].v?1+hr(a,1.85,2.65):2+Math.min(1.3,(a-tn[2].v)/(tn[3].v-tn[2].v));this.g=(this.g??u)+Gn(u-(this.g??u),-e*5.5,e*5.5)*(e?1:0)+(e?0:u-(this.g??u));let h=Math.min(2,Math.floor(this.g)),f=this.g-h,p=[0,0,0,0],v=Gn(this.g-1,0,1);p[h]=1-f,p[h+1]=f;let x=0;p.forEach((ae,re)=>{x+=ae*tn[re].s}),a<tn[0].v&&(x*=Math.pow(Math.max(a,.15)/tn[0].v,.42)),this.w+=(hr(a,.02,.85)-this.w)*Math.min(1,e*(t>a?9:6)+(e?0:1));let g=this.w<.004?0:this.w,m=this.ph,M=e*(c>.5?.55+t*.3:Math.max(a/x,t<.2?.85*g:0));this.ph=(this.ph+M)%1;let R=i.fase??this.ph,_=this.q,T=this.qi||=Object.fromEntries(Vn.map(ae=>[ae,new lt])),w=0,d=0,y=[];for(let ae=0;ae<4;ae++)Math.abs(p[ae])>.001&&(y.push([tn[ae],R,p[ae]]),w+=tn[ae].c[0]*p[ae],d+=tn[ae].c[1]*p[ae]);let I=ro(_,y);if(g<1){let ae=this.parado(T,e,r);for(let re of Vn)_[re].copy(Yc.copy(T[re]).slerp(_[re],g));for(let re=0;re<3;re++)I[re]=nn(ae[re],I[re],g)}if(c){let ae=this.nado(T,e,t);for(let re of Vn)_[re].slerp(T[re],c);for(let re=0;re<3;re++)I[re]=nn(I[re],ae[re]+(re===1?.925:0),c)}else this.fl=1;let P=i.uso,L=P&&P.tipo==="golpe",H=P&&P.tipo==="lanca";this.uw+=((P&&P.tipo!=="tocha"&&P.u<(L?1.02:.86)?1:0)-this.uw)*Math.min(1,e*13),this.uw<.003&&(this.uw=0),L&&(this.gu=P.u),H&&(this.lu=P.u);let D=this.uw,U=[0,0,0];if(D&&i.fer!=="lanca"){let ae=ro(T,[[tn[7],(this.gu||0)%1,1]]);if(i.fer==="picareta"){let re=Pt(.4);I[1]-=.1*D;for(let Te of Vn)/thigh|shin|foot|toe|hips/.test(Te)||T[Te].premultiply(re)}for(let re of Vn)_[re].slerp(T[re],D);for(let re=0;re<3;re++)I[re]=nn(I[re],ae[re],D)}else if(D){let ae=this.lu||0,re=hr(ae,0,.32),Te=hr(ae,.42,.54),Ue=1-hr(ae,.72,1);U=[re,Te,Ue];let xe=(-.6*re+1.05*Te)*Ue*D,ut=Cn(xe).multiply(Pt((.06*re+.2*Te)*Ue*D));_.spine.premultiply(Cn(xe*.5));for(let Ze of["chest","clavL","clavR","armL","armR","foreL","foreR","handL","handR"])_[Ze].premultiply(ut);I[2]+=(-.06*re+.26*Te)*Ue*D,I[1]-=.05*Te*Ue*D}let z=l?Gn((l(0,.7)-l(0,-.2))/.9,-.6,.6):0;this.sl=(this.sl||0)+(z-(this.sl||0))*Math.min(1,e*5);let W=(Gn((i.acc||0)*1.6,-9,10)+this.sl*13*g)*Ls*(1-c),G=Gn((i.look||0)+Gn((i.turn||0)*.22,-.5,.5)*g,-1.15,1.15)*(1-c);_.hips.premultiply(Pt(W*.35)),_.spine.premultiply(Pt(W*.7));let ie=Pt(W),X=Cn(G*.1).multiply(ie);_.chest.premultiply(X);for(let ae of"LR")for(let re of["clav","arm","fore","hand"])_[re+ae].premultiply(X);_.neck.premultiply(Cn(G*.35).multiply(Pt(W*.6))),_.head.premultiply(Cn(G*.85).multiply(Pt(W*.2)));for(let ae of"LR")_["hand"+ae].slerp(_["fore"+ae],.45);for(let[ae,re]of[["L",1],["R",-1]]){let Te=qm.copy(o.b["fore"+ae].off).normalize().applyQuaternion(Qc.copy(_.chest).invert().multiply(_["arm"+ae])).z;_["clav"+ae].copy(_.chest).multiply(Cn(-re*Te*.28)).multiply(ao(-re*.2*(1-c)))}let K=yn(I[0],I[1],I[2]);for(let ae of Vn)o.put(ae,_[ae],ae==="hips"?K:void 0);let ce=ae=>{let re=o.b["foot"+ae],Te=o.b["toe"+ae],Ue=(xe,ut,Ze)=>qm.set(0,ut,Ze).applyQuaternion(xe.q).y+xe.w.y;return Math.min(Ue(re,-.072,-.055),Ue(re,-.072,.03),Ue(Te,-.03,0),Ue(Te,-.03,.075))},pe=Math.min(ce("R"),ce("L")),Pe=(1-c)*Math.max(-pe*(1-v*g),-pe),Z=i.pos,ve=Z?Math.sin(Z.a):0,be=Z?Math.cos(Z.a):1,Le=[];for(let[ae,re]of[["R",0],["L",.5]]){let Te=o.b["foot"+ae].w.clone(),Ue=o.b["toe"+ae].w,xe=this.lk[ae],ut=0,Ze=0;if(Z&&e>=0){let Mt=((R-re-w+.5)%1+1)%1-.5,ft=c<.3&&(g<.22||Mt>=0&&Mt<d-w&&g>.55),We=Z.x+Ue.x*be+Ue.z*ve,at=Z.z+Ue.z*be-Ue.x*ve;if(ft){xe.on||(xe.on=1,xe.wx=We+xe.x,xe.wz=at+xe.z,xe.wa=Z.a+(xe.a||0),i.passo&&g>.4&&i.passo(ae,Te,t));let et=(xe.wa-Z.a)%(2*Math.PI);et>Math.PI&&(et-=2*Math.PI),et<-Math.PI&&(et+=2*Math.PI),xe.a=Gn(et,-.55,.55),xe.a!==et&&(xe.wa=Z.a+xe.a),xe.x=xe.wx-We,xe.z=xe.wz-at;let St=Math.hypot(xe.x,xe.z),zt=.17;St>zt&&(xe.x*=zt/St,xe.z*=zt/St,xe.wx=We+xe.x,xe.wz=at+xe.z)}else{xe.on=0;let et=Math.exp(-e*11);xe.x*=et,xe.z*=et,xe.a=(xe.a||0)*et}tM(xe)>1.5&&(xe.x=xe.z=0),ut=xe.x*be-xe.z*ve,Ze=xe.x*ve+xe.z*be}Te.x+=ut,Te.z+=Ze,Le.push([ae,Te,l?Gn(l(Te.x,Te.z+.05),-.45,.45):0])}let Me=Math.min(Le[0][2],Le[1][2])*(1-c);this.gd=(this.gd||0)+(Me-(this.gd||0))*Math.min(1,e*12+(e?0:1));let Qe=Pe+this.gd;o.root.n.position.y+=Qe;for(let ae of o.o)ae.w.y+=Qe;if(c<.5)for(let[ae,re,Te]of Le){let Ue=o.b["foot"+ae].q.clone(),xe=o.b["toe"+ae].q.clone(),ut=this.lk[ae].a||0;if(ut){let ft=Cn(ut);Ue.premultiply(ft),xe.premultiply(ft)}re.y+=Pe+Te;let Ze=ce(ae)-this.gd,Mt=Gn(1-Math.max(0,Ze)/.1,0,1);if(this.leg(ae,re),l&&Mt>0){let We=Math.atan2(l(re.x,re.z+.04+.09)-l(re.x,re.z+.04-.09),.18),at=Math.atan2(l(re.x+.09,re.z)-l(re.x-.09,re.z),2*.09),et=Pt(-We*Mt).multiply(ao(at*Mt*.8));Ue.premultiply(et),xe.premultiply(et)}o.put("foot"+ae,Ue),o.put("toe"+ae,xe)}if(D&&i.fer==="lanca"){let[ae,re,Te]=U,Ue=Qe+(I[1]-.925),xe=I[2],ut=re*Te,Ze=ae*Te,Mt=yn(-.24-.04*Ze+.14*ut,1.06+.05*Ze+.1*ut+Ue,-.02-.24*Ze+.72*ut+xe);this.braco("R",Mt,D,yn(-.5,-.6,-.6)),this.braco("L",yn(Mt.x+.05,Mt.y+.01,Mt.z+.4),D,yn(.6,-.8,0))}if(i.fer==="tocha"&&c<.5){this.tw=Math.min(1,(this.tw||0)+e*3);let ae=P&&P.tipo==="tocha"?Math.sin(P.u*Math.PI*4)*.28*Math.sin(P.u*Math.PI):0,re=o.b.chest.w;this.braco("R",yn(re.x-.27+ae,re.y+.16+Math.sin(R*4*Math.PI)*.012*g,re.z+.4),this.tw,yn(-.55,-.8,-.1))}else this.tw=0}},qm=yn(0,0,0),tM=s=>Math.hypot(s.x,s.z),va=(s,e,t,n,i,r=.6)=>{let o=Wt.clamp(Math.hypot(s,e),Math.max((t+n)*r,Math.abs(t-n)*1.03),(t+n)*.9985),l=Math.atan2(e,-s),a=Math.acos(Wt.clamp((t*t+o*o-n*n)/(2*t*o),-1,1)),c=Math.acos(Wt.clamp((n*n+o*o-t*t)/(2*n*o),-1,1));return[l+i*a,l-i*c]},Xc={hx:[7,3.6,0,-3.8,-7.6,-5.5,1,6.5],hy:[0,0,0,0,1.2,6,6.2,2],fx:[7.4,3.6,0,-3.8,-7.4,-4.6,2.4,7.2],fy:[0,0,0,0,1.4,6.6,6.4,2]},Jm=["dy","dz","p","nk","hd","jw","fx","fp","hx","hp","tl","er","sp","kn"],Km={pe:[0,0,0,0,0,0,0,0,0,0,0,0,0,0],senta:[-.425,.15,.74,.02,.02,0,-.035,0,.43,1.02,1.15,0,.5,.22],uiva:[-.42,.155,.8,-.62,-1.02,.3,-.045,0,.43,1.02,1.15,.75,.5,.22],bebe:[-.085,.02,-.2,1.22,.92,.06,.11,.1,.02,0,.35,.25,.8,0],fareja:[-.03,.01,-.09,1.02,.55,0,.04,0,0,0,.45,0,.2,0],come:[-.1,.02,-.2,1.2,.74,.14,.12,.1,.02,0,.3,.2,.8,0],espreita:[-.075,0,-.03,.62,-.34,0,0,0,0,0,.25,.3,.1,0],deita:[-.425,0,.03,.04,.1,0,.235,1.28,.4,1.06,1.25,.1,.9,1.12]},Jc=class{constructor(e){this.r=new lo(e),this.ph=Math.random(),this.w=0,this.tr=0,this.rn=0,this.t=Math.random()*50,this.pit=0,this.act="pe",this.P={},this.Vv={};for(let n of Jm)this.P[n]=0,this.Vv[n]=0;this.yb=0;let t=this.r.b;this.L={},this.A={};for(let[n,i]of[["uarm","farm"],["farm","fcan"],["fcan","fpaw"],["thigh","shin"],["shin","hcan"],["hcan","hpaw"]]){let r=t[i+"L"].off;this.L[n]=Math.hypot(r.y,r.z),this.A[n]=Math.atan2(r.z,-r.y)}this.base=this.r.root.off.clone()}update(e,t,n,i=0,r=0,o){let l=Wt.smoothstep,a=(ae,re,Te)=>{this[ae]+=(re-this[ae])*Math.min(1,e*Te)};this.t+=e,a("w",Math.min(1,t/.6),7),a("tr",l(t,1.5,2.3),5),a("rn",l(t,4.2,5.6),5),a("yb",Wt.clamp(r,-2.5,2.5)*.11,5);let c=this.w,u=this.tr,h=this.rn,f=nn(nn(.8,1.42,u),2.5,h);this.ph=(this.ph+e*t/f)%1;let p=Km[t>.25?this.baixo?"espreita":"pe":this.act]||Km.pe,v=this.act==="come"&&t<.25?Math.min(1,Math.max(0,this.P.nk)):0;{let ae=e;for(;ae>0;){let re=Math.min(ae,.02);ae-=re,Jm.forEach((Te,Ue)=>{this.Vv[Te]+=((p[Ue]-this.P[Te])*34-this.Vv[Te]*10.6)*re,this.P[Te]+=this.Vv[Te]*re})}}let x=this.P,g=this.ph,m=this.r,M=this.t,R=Math.sin(M*2.1),_=this.L,T=this.A,w=h*c,d=u*(1-h)*c,y=n?[n(.09,.28),n(-.09,.28),n(.09,-.4+x.hx),n(-.09,-.4+x.hx)]:[0,0,0,0],I=(y[0]+y[1])/2,P=(y[2]+y[3])/2;a("pit",Math.atan2(I-P,.68),8);let L=this.act==="uiva"?1:0,H=this.act==="bebe"?Math.min(1,Math.max(0,x.nk)):0,D=Math.sin(g*4*Math.PI)*.008*c*(1-u)+Math.sin(g*4*Math.PI+.9)*.02*d+(Ft(ai.up,g)-.045)*w,U=this.pit*(1-x.sp*.4)+x.p+Ft(ai.pt,g)*Ls*w,z=Ft(ai.sp,g)*Ls*w,W=Math.sin(g*2*Math.PI)*.035*c*(1-h),G=this.yb,ie=Math.sin(g*2*Math.PI+.5)*.035*c*(1-h),X=(I+P)/2,K=Cn(W-G*.8).multiply(ao(ie)).multiply(Pt(-U+z*.8));m.put("hips",K,yn(0,this.base.y+X+D-.012-.36*Math.sin(this.pit+Ft(ai.pt,g)*Ls*w)+x.dy+R*.003,this.base.z+x.dz)),m.put("spine",Cn(W*.3+G*.2).multiply(Pt(-U+z*.1))),m.put("chest",Cn(-W+G).multiply(ao(-ie*.6)).multiply(Pt(-U-z*.55)));let ce=nn(R*.012,Math.sin(g*4*Math.PI+.6)*nn(.035,.022,u),c)+H*Math.sin(M*8.5)*.035+L*Math.sin(M*5)*.02+v*(Math.sin(M*4.1)*.09+Math.max(0,Math.sin(M*1.3))*-.16),pe=nn(nn(nn(0,.2,c),.16,u),.34,h)+x.nk,Pe=i*(1-h)*(1-Math.min(1,Math.abs(x.nk))),Z=(1-c)*(1-Math.min(1,Math.abs(x.nk))),ve=U-x.p;m.put("neck",Cn(Pe*.45-W+G*1.9).multiply(Pt(-ve*.5+pe+ce))),m.put("head",Cn(Pe+v*Math.sin(M*6.3)*.13+G*2.4+Z*(Math.sin(M*.37)*.32+Math.sin(M*.83+1)*.1)).multiply(ao(Z*Math.sin(M*.29)*.07)).multiply(Pt(nn(pe*.15,x.nk*.5+x.hd,Math.min(1,Math.abs(x.nk)*3))+ce*.5-ve*.2))),m.put("jaw",Qc.copy(m.b.head.q).multiply(Pt(.02+w*.16+d*.1+Math.max(0,R)*.015+x.jw*(L?.8+.2*Math.sin(M*3.1):1)+H*Math.max(0,Math.sin(M*17))*.1,Yc)).clone());for(let ae of["L","R"])m.put("ear"+ae,Qc.copy(m.b.head.q).multiply(Pt(-w*.55-x.er*.7+Math.max(0,Math.sin(M*.9+(ae==="L"?1:0))-.96)*5,Yc)).clone());let be=nn(.6,.24,Math.min(1,x.sp*1.4)),Le=0;for(let[ae,re]of[["L",1],["R",-1]]){let Te=ae==="R",Ue=Te?0:.5,xe=(N,j,ee)=>nn(nn(N,j,u),ee,h)*c,ut=xe(Ft(Gc.fx,g+Ue)*Bs-.03,Ft(Xc.fx,g+Ue+.5)*Bs-.02,(Ft(Te?ai.fx:ai.f2,g)-3)*Bs)-.03*(1-c)+x.fx,Ze=Math.max(0,xe(Ft(Gc.fy,g+Ue),Ft(Xc.fy,g+Ue+.5),Ft(Te?ai.fy:ai.f2y,g)*.95)*Bs),Mt=xe(Ft(Gc.hx,g+Ue)*Bs,Ft(Xc.hx,g+Ue)*Bs,(Ft(Te?ai.hx:ai.h2,g)+2)*Bs)+x.hx,ft=Math.max(0,xe(Ft(Gc.hy,g+Ue),Ft(Xc.hy,g+Ue),Ft(Te?ai.hy:ai.h2y,g))*Bs);if(o&&c>.5){let N=Ze<.012,j=ft<.012;N&&!this["a"+ae]&&o(.09*re,.285+ut,t),j&&!this["b"+ae]&&o(.09*re,-.415+Mt,t),this["a"+ae]=N,this["b"+ae]=j}let We=m.b.chest.q;m.put("scap"+ae,Qc.copy(We).multiply(Pt(-(ut-x.fx)*.55,Yc)).clone());let at=m.put("uarm"+ae,Qm),et=ut-x.fx,St=Mt-x.hx,zt=.285+ut,E=y[Le]+.06+Ze,k=T.fcan-Ze*5.5+et*.35+x.fp;Ze<.02&&(k+=Math.max(0,-et-.08)*-1.2);let V=zt-Math.sin(k)*_.fcan,te=E+Math.cos(k)*_.fcan,[q,Ae]=va(te-at.y,V-at.z,_.uarm,_.farm,-1,be);m.put("uarm"+ae,Cn(G*.6).multiply(Pt(-(q-T.uarm)))),m.put("farm"+ae,Pt(-(Ae-T.farm))),m.put("fcan"+ae,Pt(-(k-T.fcan))),m.put("fpaw"+ae,Pt(Ze>.015?Math.min(1.1,Ze*6):-this.pit));let me=m.put("thigh"+ae,Qm);zt=-.415+Mt,E=y[2+Le]+.07+ft,k=T.hcan-St*.55+(St<-.12?(St+.12)*1.6:0)+Math.min(.5,ft*1.4)*(St>0?1:-.3)+x.hp;let ue=zt-Math.sin(k)*_.hcan,b=E+Math.cos(k)*_.hcan;[q,Ae]=va(b-me.y,ue-me.z,_.thigh,_.shin,1,be);let S=ao(-re*x.kn).multiply(Cn(re*x.sp*.25));m.put("thigh"+ae,S.clone().multiply(Pt(-(q-T.thigh)))),m.put("shin"+ae,S.clone().multiply(Pt(-(Ae-T.shin)))),m.put("hcan"+ae,Pt(-(k-T.hcan))),m.put("hpaw"+ae,Pt(ft>.015?Math.min(1.2,ft*5):-this.pit)),Le++}let Me=nn(nn(nn(0,-.35,c),-.5,u),-.8,h)-x.tl,Qe=nn(Math.sin(M*1.3)*.1,Math.sin(g*2*Math.PI)*.13,c)-G*1.6;for(let ae=1;ae<5;ae++)m.put("tail"+ae,Cn(Qe*(.5+ae*.35)+x.sp*(ae-1)*.18).multiply(Pt(-Me*(1+(ae-2.5)*(x.tl>.8?.1:-.1))+(ae-1)*.05*Math.sin(M*1.9-ae)*.4)))}};var Pf=Math.PI/180,jc=(s,e,t)=>new F(s,e,t),nM=jc(1,0,0),iM=jc(0,1,0),sM=jc(0,0,1),Mn=(s,e=new lt)=>e.setFromAxisAngle(nM,s),ms=(s,e=new lt)=>e.setFromAxisAngle(iM,s),If=(s,e=new lt)=>e.setFromAxisAngle(sM,s),gs=(s,e,t)=>s+(e-s)*t,Zm=Wt.smoothstep,Df=Wt.clamp,Bf=new lt,Lf=new lt,jm=new lt,e0=["dy","dz","p","nk","hd","jw","fx","fl","fp","hx","hp","tl","er","sp","kn","cb"],t0={cervo:{px:.032,vt:[2.4,4.2],sa:1.18,cr:2.35,mn:.6,el:[.1,.34],nw:.1,nr:.3,er:.5,tw:-.05,tr:1.9,cap:11,nib:5.5,a:{hx:[1,-1,-2.5,-6,-7.5,-8.5,-4.5,3.5,7],hy:[0,0,0,0,0,1.5,3,4,0],fx:[5,4,2,-1,-4,-6.5,-7,-2.5,2],fy:[0,0,0,0,0,.5,2.5,4.5,4]},c:{hx:[7,-12.5,-14.5,-5.5,5],hy:[0,6,13,11,7],h2:[9,-12,-10.5,-2.5,7],h2y:[0,4,9,8,5],fx:[0,9.5,10.5,-9.5,-6],fy:[7,4,0,0,7],f2:[1,10.5,13.5,-2.5,-3],f2y:[6,4,0,0,5],up:[0,.06,.03,0,.06],pt:[4,1,-5,-6,-1],sp:[4,-4,-8,2,10]},pose:{pe:{},alerta:{nk:-.14,hd:.06,er:-.35,tl:-.3},come:{p:-.07,dy:-.01,nk:2.06,hd:-.1,fx:.1,er:.1,cb:.2},bebe:{p:-.12,dy:-.03,nk:2.1,hd:-.18,fx:.15,er:.2,cb:.24},deita:{dy:-.545,p:.02,nk:.05,hd:.05,fx:.16,fp:1.7,hx:.34,hp:1.15,sp:.9,kn:.75,tl:.1},morto:{nk:.55,hd:.2,fx:.1,fl:.05,hx:-.1,jw:.12,er:.4}}},coelho:{px:.0105,vt:[.9,1.8],sa:.34,cr:3.4,mn:.26,el:[0,0],nw:0,nr:.1,er:1.15,tw:0,tr:-.2,cap:6.5,nib:11,a:{hx:[3.5,-.5,-3.5,-7,-3.5,1.5,3.5,4],hy:[0,0,0,.5,2,3,0,0],ha:[0,0,0,-35,-30,-10,0,0],fx:[2.5,1,-2,-4,-6,-1.5,3.5,5.5],fy:[0,0,0,0,.5,2,2,0]},c:{hx:[-5.5,-11,-9.5,-1.5,8.5,5.5],hy:[0,7,10,7,4,0],ha:[-60,-95,-95,-60,-20,0],fx:[5.5,9,12,11.5,3.5,4],fy:[7,7,6,0,0,0],up:[.021,.042,.0525,.042,.021,0],pt:[14,8,0,-10,-8,0],sp:[-4,-12,-12,2,16,14],junto:1},pose:{pe:{},alerta:{p:.16,nk:-.3,hd:-.05,er:-.05},come:{p:-.08,nk:.72,hd:.42,er:.25},bebe:{p:-.12,nk:.75,hd:.35,er:.4},empina:{p:1.02,dy:.012,dz:-.012,nk:-.85,hd:.36,fl:.115,fx:-.03,fp:.9,er:-.1,hx:.012},deita:{dy:-.03,p:-.04,nk:.12,hd:.1,fx:.03,fp:.5,er:1.3},morto:{nk:.3,hd:.1,fx:.03,fl:.015,hx:-.05,hp:-.6,er:.7}}},urso:{px:.0225,vt:[2.2,3.8],sa:1.3,cr:2,mn:.42,el:[0,0],nw:.06,nr:.12,er:.4,tw:0,tr:0,cap:8.5,nib:4.5,gira:1,a:{hx:[-10,3,11,8,6,4,1,-3],hy:[1,4,2.5,0,0,0,0,0],ha:[-45,-35,-8,0,0,0,0,-12],fx:[-9,-12,-3,9,18,18,12,3],fy:[0,0,3,5,3,0,0,0]},c:{hx:[-25,-9,7,25,26,8,-8,-20],hy:[18,6,4,0,0,0,0,11],h2:[-13,3,19,26,14,-14,-25,-24],h2y:[10,5,3,0,0,10,20,19],ha:[-80,-50,-15,0,0,-5,-25,-60],fx:[16,6,-2,-8,6,26,28,22],fy:[3,0,0,0,14,19,13,7],f2:[-12,-13,-12,6,20,20,15,3],f2y:[0,1,5,12,18,9,3,0],up:[.04,0,0,0,.03,.05,.04,.06],pt:[-3,0,2,11,11,5,0,-4],sp:[-5,3,12,16,10,-4,-9,-8]},pose:{pe:{},alerta:{nk:-.18,hd:-.08},fareja:{p:-.05,nk:.62,hd:.3,fx:.04,cb:.12},come:{p:-.1,dy:-.03,nk:.85,hd:.42,fx:.1,cb:.18},bebe:{p:-.16,dy:-.05,nk:.95,hd:.3,fx:.14,cb:.22},ruge:{p:.02,nk:-.1,hd:-.16,jw:.95,er:.6},empina:{p:1.18,dy:.06,dz:.06,nk:-1.02,hd:.46,fl:.62,fx:-.26,fp:.5,hx:.2,jw:.45,er:.2},deita:{dy:-.52,p:-.02,nk:.3,hd:.18,fx:.3,fp:1,hx:.3,hp:.3,sp:.9,kn:.6},morto:{nk:.3,hd:.1}}}},$m=Object.fromEntries(e0.map(s=>[s,0])),Zc=class{constructor(e,t){this.E=t;let n=this.r=new lo(e),i=n.b;this.ph=Math.random(),this.t=Math.random()*50,this.act="pe",this.w=this.rn=this.yb=this.pit=0,this.P={...$m},this.Vv={...$m},this.L={},this.A={};let r=this.R0={};for(let a of n.o)r[a.n.name]=a.p?r[a.p.n.name].clone().add(a.off):a.off.clone();this.y0=r.hips.y,this.k=r.hips.y/.7,this.bz=[r.fpawL.z,r.hpawL.z],this.jz=[(r.uarmL.z+r.scapL.z)/2,r.thighL.z],this.bx=[r.fpawL.x,r.hpawL.x],this.py=[r.fpawL.y,r.hpawL.y],this.Lb=this.bz[0]-this.bz[1];for(let[a,c]of[["uarm","farm"],["farm","fcan"],["fcan","fpaw"],["thigh","shin"],["shin","hcan"],["hcan","hpaw"]]){let u=i[c+"L"].off;this.L[a]=Math.hypot(u.y,u.z),this.A[a]=Math.atan2(u.z,-u.y)}let o=(a,c)=>{let u=0,h=0;for(let f=0;f<a.length;f++){let p=(f+1)%a.length;c[f]===0&&c[p]===0&&a[f]>a[p]&&(u+=a[f]-a[p],h++)}return h?u/h*a.length*t.px:1},l=(a,c)=>{let u=0,h=0;return a.forEach((f,p)=>{c[p]===0&&(u+=f,h++)}),u/h};this.gh=t.sa/o(t.a.hx,t.a.hy),this.gf=t.sa/o(t.a.fx,t.a.fy),this.mh=l(t.a.hx,t.a.hy),this.mf=l(t.a.fx,t.a.fy)}update(e,t,n,i=0,r=0,o){let l=this.E,a=this.k,c=(We,at,et)=>{this[We]+=(at-this[We])*Math.min(1,e*et)};this.t+=e,c("w",Math.min(1,t/(.45*a+.15)),7),c("rn",Zm(t,l.vt[0],l.vt[1]),6),c("yb",Df(r,-2.5,2.5)*.1,5);let u=this.w,h=this.rn,f=gs(l.sa*Math.pow(Df(t/(l.sa*.95),.25,1.8),.45),Math.max(l.sa*1.5,t/l.cr),h);this.ph=(this.ph+e*t/f)%1;let p=l.pose[t>.25&&this.act!=="morto"?"pe":this.act]||l.pose.pe,v=this.act==="empina"||this.act==="morto";for(let We=e;We>0;We-=.02){let at=Math.min(We,.02);for(let et of e0)this.Vv[et]+=(((p[et]||0)-this.P[et])*(v?26:30)-this.Vv[et]*10.2)*at,this.P[et]+=this.Vv[et]*at}let x=this.P,g=this.ph,m=this.r,M=this.t,R=Math.sin(M*(a<.4?7:2)),_=this.L,T=this.A,w=l.c,d=l.a,y=l.px,I=h*u,P=u*(1-h),L=this.bz[0],H=this.bz[1],D=this.bx[0],U=this.bx[1],z=n?[n(D,L),n(-D,L),n(U,H+x.hx),n(-U,H+x.hx)]:[0,0,0,0],W=(z[0]+z[1])/2,G=(z[2]+z[3])/2;c("pit",Math.atan2(W-G,this.Lb),8);let ie=this.act==="come"||this.act==="bebe"?Df(x.nk,0,1):0,X=Ft(w.pt,g)*Pf*I,K=Math.sin(g*4*Math.PI)*.01*P*a+(Ft(w.up,g)-.02*a)*I,ce=this.pit*(1-x.sp*.4)+x.p+X,pe=Ft(w.sp,g)*Pf*I,Pe=l.gira?.075:.035,Z=Math.sin(g*2*Math.PI)*Pe*P,ve=this.yb,be=Math.sin(g*2*Math.PI+.5)*Pe*P,Le=(W+G)/2,Me=this.R0.hips.z;m.put("hips",ms(Z-ve*.8).multiply(If(be)).multiply(Mn(-ce+pe*.8)),jc(0,this.y0+Le+K+Me*Math.sin(this.pit+X)+x.dy+R*.003*a,Me+x.dz)),m.put("spine",ms(Z*.3+ve*.2).multiply(Mn(-ce+pe*.1+R*.004))),m.put("chest",ms(-Z+ve).multiply(If(-be*.6)).multiply(Mn(-ce-pe*.55+x.cb)));let Qe=gs(R*.01,Math.sin(g*4*Math.PI+.6)*.045,P)+ie*Math.sin(M*1.1)*.05+I*Math.sin(g*2*Math.PI)*.05,ae=gs(gs(0,l.nw,u),l.nr,h*u)+x.nk,re=Math.min(1,Math.abs(x.nk)),Te=i*(1-h)*(1-re),Ue=(1-u)*(1-Math.min(1,Math.abs(x.nk)*1.2)),xe=ce-x.p;m.put("neck",ms(Te*.45-Z+ve*1.9+ie*Math.sin(M*.37)*.22).multiply(Mn(-xe*.5+ae+Qe))),m.put("head",ms(Te+ve*2.4+ie*Math.sin(M*.37+.3)*.28+Ue*(Math.sin(M*.37)*.42+Math.sin(M*.83+1)*.12)).multiply(Mn(gs(ae*.15,x.nk*.5+x.hd,Math.min(1,Math.abs(x.nk)*3))+Qe*.5-xe*.2))),m.put("jaw",Bf.copy(m.b.head.q).multiply(Mn(.01+I*.06+x.jw*(.85+.15*Math.sin(M*9))+ie*(.05+.07*Math.max(0,Math.sin(M*l.nib*2))),Lf)).clone());for(let We of["L","R"]){let at=We==="L"?1:-1;m.put("ear"+We,Bf.copy(m.b.head.q).multiply(Mn(-I*l.er-x.er*.8+Math.max(0,Math.sin(M*.7+at)-.93)*6,Lf)).multiply(ms(Math.max(0,Math.sin(M*.53+at*1.7)-.7)*1.6*at*(1-I))).clone())}let ut=gs(l.mn,.16,Math.min(1,x.sp*1.4)),Ze=0;for(let[We,at]of[["L",1],["R",-1]]){let et=We==="R",St=et?0:.5,zt=w.junto?et?0:.06:0,E=(B,se,fe)=>et||!se?Ft(B,g+(se||w.junto?et?0:zt:St)+(fe||0)):Ft(se,g),k=(Ft(d.fx,g+St)-this.mf)*y*this.gf*P+(E(w.fx,w.f2)*y+this.jz[0]-L)*I,V=Math.max(0,Ft(d.fy,g+St)*y*Math.min(1.3,this.gf)*P+E(w.fy,w.f2y)*y*I)+Math.max(0,x.fl),te=(Ft(d.hx,g+St)-this.mh)*y*this.gh*P+(E(w.hx,w.h2)*y+this.jz[1]-H)*I,q=Math.max(0,Ft(d.hy,g+St)*y*Math.min(1.3,this.gh)*P+E(w.hy,w.h2y)*y*I),Ae=((d.ha?Ft(d.ha,g+St):0)*P+(w.ha?E(w.ha):0)*I)*Pf;if(o&&u>.5){let B=V<.012*a,se=q<.012*a;B&&!this["a"+We]&&o(D*at,L+k,t),se&&!this["b"+We]&&o(U*at,H+te,t),this["a"+We]=B,this["b"+We]=se}let me=Math.min(1,1-x.fl/(.3*a+.02));m.put("scap"+We,Bf.copy(m.b.chest.q).multiply(Mn(-k*.5/a,Lf)).clone());let ue=m.put("uarm"+We,jm),b=L+k+x.fx,S=z[Ze]*Math.max(0,me)+this.py[0]+V,N=T.fcan-(V-Math.max(0,x.fl))*4.6/a+k*.35/a+x.fp;if(V<.02*a&&(N+=Math.max(0,-k/a-.08)*-1.1),x.fl>.01){let B=Zm(x.fl,0,.1*a+.02);b=gs(b,ue.z+(.1+x.fx*.4)*a,B),S=gs(S,ue.y-(_.uarm+_.farm)*.92,B)}let j=b-Math.sin(N)*_.fcan,ee=S+Math.cos(N)*_.fcan,[oe,le]=va(ee-ue.y,j-ue.z,_.uarm,_.farm,-1,ut);m.put("uarm"+We,ms(ve*.6).multiply(Mn(-(oe-T.uarm)))),m.put("farm"+We,Mn(-(le-T.farm))),m.put("fcan"+We,Mn(-(N-T.fcan))),m.put("fpaw"+We,Mn(V>.015*a?Math.min(1,V*5/a):-this.pit));let Q=m.put("thigh"+We,jm);if(b=H+te+x.hx,S=z[2+Ze]+this.py[1]+q,N=T.hcan+x.hp+(d.ha?Ae:(-te*.55+(te<-.12*a?(te+.12*a)*1.6:0)+Math.min(.5,q*1.4)*(te>0?1:-.3))/a),d.ha){let B=Math.max(0,-Ae);S+=Math.sin(Math.min(1.2,B))*_.hcan*.1}let $=b-Math.sin(N)*_.hcan,ge=S+Math.cos(N)*_.hcan;[oe,le]=va(ge-Q.y,$-Q.z,_.thigh,_.shin,1,ut);let De=If(-at*x.kn).multiply(ms(at*x.sp*.25));m.put("thigh"+We,De.clone().multiply(Mn(-(oe-T.thigh)))),m.put("shin"+We,De.clone().multiply(Mn(-(le-T.shin)))),m.put("hcan"+We,Mn(-(N-T.hcan))),m.put("hpaw"+We,Mn(q>.015*a?Math.min(1.1,q*4/a):-this.pit)),Ze++}let Mt=gs(l.tw*u,l.tr,h*u)-x.tl,ft=Math.sin(M*1.3)*.06+(Math.sin(M*.6)>.8?Math.sin(M*14)*.25:0)*(1-u)-ve*1.2;for(let We=1;We<5;We++)m.put("tail"+We,ms(ft*(.4+We*.2)).multiply(Mn(Mt*(1-(We-1)*.06)-ce*.5)))}};var Nf=Math.PI*2,_i=Wt.clamp,vs=(s,e)=>Math.atan2(Math.sin(s-e),Math.cos(s-e)),rM={cervo:{anda:1.05,foge:8.7,ac:2.2,giro:2.4,r:.38,ve:100,casa:20,medo:{P:[7.5,13],L:11,U:9},alerta:1.75,folego:8,peg:.075,bal:.4,larg:.15},coelho:{anda:.55,foge:6.4,ac:4.5,giro:6,r:.14,ve:55,casa:9,medo:{P:[3.8,7.5],L:7,U:5},alerta:1.8,folego:5,peg:.035,bal:.16,larg:.055},urso:{anda:1.05,foge:6.6,ac:1.8,giro:1.7,r:.62,ve:110,casa:26,peg:.17,bal:.6,larg:.3}},$c=class{constructor(e){this.c=e,this.L=[],this.caca=null,this.prox=25,this.r=4711,this.kills=0}rnd(){return(this.r=this.r*16807%2147483647)/2147483647}lugar(e,t,n,i){let{ter:r,solids:o,P:l}=this.c;for(let a=0;a<240;a++){let c=this.rnd()*Nf,u=Math.sqrt(this.rnd())*n*(1+a/120),h=e+Math.cos(c)*u,f=t+Math.sin(c)*u;if(!(h<6||f<6||h>234||f>144||r.y(h,f)<.45||r.s(r.g,h,f)<.75)&&!(i&&Math.hypot(h-l().x,f-l().z)<i)&&!o.some(p=>Math.hypot(p[0]-h,p[1]-f)<p[2]+1.1))return[h,f]}return[e,t]}cria(e,t,n,i,r,o){let[l,a]=this.lugar(n,i,7),c=this.L.length;t.scale.setScalar(o),this.c.scene.add(t);let u={esp:e,pr:rM[e],g:t,x:l,z:a,y:0,a:this.rnd()*Nf,v:0,tv:0,ta:0,t:1+this.rnd()*6,act:"pe",hx:l,hz:a,an:new Zc(t,t0[e]),s:o,id:100+c,grupo:r,vivo:!0,medo:0,fol:1,rola:0,vr:0,base:[n,i]};return this.L.push(u),u}assusta(e,t,n,i){let r=e.pr;if(e.vivo){if(e.medo<=0)for(let o of this.L)o!==e&&o.vivo&&o.grupo===e.grupo&&o.medo<=0&&Math.hypot(o.x-e.x,o.z-e.z)<22&&(o.medo=.15+this.rnd()*.5,o.fx=t,o.fz=n,o.espera=this.rnd()*.45);e.medo=2.6+this.rnd()*2,e.fx=t,e.fz=n,e.goal=null,e.espera=e.espera||0}}morre(e){e.vivo=!1,e.act="morto",e.tv=0,e.medo=0,e.goal=null,e.lado=this.rnd()<.5?1:-1,e.fim=0,this.kills++}passo(e,t){let{ter:n,P:i,lobos:r,bebidas:o,seco:l,HI:a}=this.c,c=r(),u=i();this.cacada(e,t);for(let h of this.L){let f=h.pr,p=()=>this.rnd();if(h.t-=e,h.fol=Math.min(1,h.fol+e*.06),!h.vivo){this.corpo(h,e);continue}let v=Math.hypot(u.x-h.x,u.z-h.z);if(h.esp==="urso"){this.urso(h,e,t,v),this.anda(h,e,t);continue}let x=null,g=9e9,m=null,M=9e9,R=(_,T,w)=>{let d=Math.hypot(_-h.x,T-h.z);d<w&&d<g&&(g=d,x=[_,T]),d<w*f.alerta&&d<M&&(M=d,m=[_,T])};R(u.x,u.z,f.medo.P[u.v>3?1:0]);for(let _ of c)R(_.x,_.z,f.medo.L*(_.v>4?1.5:_.caca?.8:.62));for(let _ of this.L)_.esp==="urso"&&_.vivo&&R(_.x,_.z,f.medo.U*(_.v>3?1.5:.8));if(x&&this.assusta(h,x[0],x[1],t),h.espera>0)h.espera-=e,h.v<.5&&(h.act="alerta",h.tv=0);else if(h.medo>0){h.medo-=e,h.fol=Math.max(.35,h.fol-e/f.folego*.65);let T=Math.atan2(h.x-h.fx,h.z-h.fz);h.esp==="coelho"?T+=Math.sin(t*5.2+h.id)*.85:T+=Math.sin(t*.9+h.id*2)*.35,Math.hypot(h.x-118,h.z-74)>78&&(T=Math.atan2(118-h.x,74-h.z)*.5+T*.5),h.ta=T,h.tv=f.foge*(.62+.38*h.fol)*(.96+h.id%5*.02),h.act="pe",h.medo<=0&&(h.tv=0,h.act=h.esp==="coelho"&&p()<.5?"empina":"alerta",h.t=3+p()*3,h.hx=h.x,h.hz=h.z,h.virar=[h.fx,h.fz])}else if(m&&h.act!=="morto"&&M<9e9&&!h.goal)h.tv=0,h.act=h.esp==="coelho"&&(h.id+(t/9|0))%3===0?"empina":"alerta",h.olha=m,h.t=Math.max(h.t,1.2+p());else if(h.goal){let _=h.goal[0]-h.x,T=h.goal[1]-h.z,w=Math.hypot(_,T);w<.25||h.t<-45?(h.tv=0,h.a-=_i(vs(h.a,h.goal[2]),-2*e,2*e),(Math.abs(vs(h.a,h.goal[2]))<.15||h.t<-45)&&(h.act="bebe",h.t=6+p()*5,h.goal=null)):(h.ta=Math.atan2(_,T),h.tv=Math.min(f.anda*1.25,.25+w*.6))}else if(h.t<=0){let _=p(),T=Math.hypot(h.hx-h.x,h.hz-h.z);if(h.olha=null,_<.46)h.tv=0,h.act="come",h.t=5+p()*9;else if(_<.54)h.tv=0,h.act=h.esp==="coelho"&&p()<.5?"empina":"alerta",h.t=2+p()*3;else if(_<.6)h.tv=0,h.act="deita",h.t=14+p()*16;else if(_<.67&&o()){let w=null,d=55;for(let y of o()){let I=Math.hypot(y[0]-h.x,y[1]-h.z)+p()*14;I<d&&!this.L.some(P=>P!==h&&Math.hypot(P.x-y[0],P.z-y[1])<2)&&l(h.x,h.z,y[0],y[1])&&(d=I,w=y)}if(w){let y=h.esp==="coelho"?.44:-.06;h.goal=[w[0]+Math.sin(w[2])*y,w[1]+Math.cos(w[2])*y,w[2]],h.act="pe",h.t=0}else h.t=.5}else{h.act="pe",h.tv=f.anda*(.8+p()*.4),h.t=2+p()*(h.esp==="coelho"?1.6:5);let w=h.hx,d=h.hz,y=this.L.find(I=>I.vivo&&I.grupo===h.grupo);y&&y!==h?(w=y.x,d=y.z):p()<.25&&(h.hx=h.x+(p()-.5)*14,h.hz=h.z+(p()-.5)*14),h.ta=Math.hypot(w-h.x,d-h.z)>f.casa*.5||T>f.casa?Math.atan2(w-h.x,d-h.z)+(p()-.5)*.7:h.a+(p()-.5)*2.4}}this.anda(h,e,t)}}urso(e,t,n,i){let r=this.c.P(),o=e.pr,l=()=>this.rnd(),a=Math.atan2(r.x-e.x,r.z-e.z);if(e.cd=(e.cd||0)-t,e.fase){e.ft-=t,e.fase==="empina"?(e.tv=0,e.act="empina",e.a-=_i(vs(e.a,a),-1.5*t,1.5*t),e.ft<0&&(e.fase="ruge",e.ft=1.7)):e.fase==="ruge"?(e.tv=0,e.act="ruge",e.a-=_i(vs(e.a,a),-2*t,2*t),e.ft<0&&(i<7.5&&!e.foi?(e.fase="corre",e.ft=2.2,e.foi=1):(e.fase=null,e.cd=16,e.foi=0,e.act="pe",e.t=5,e.tv=o.anda*1.3,e.ta=a+Math.PI+(l()-.5)))):e.fase==="corre"&&(e.act="pe",e.tv=o.foge,e.ta=a,(i<2.6||e.ft<0)&&(e.fase="ruge",e.ft=1.9,e.tv=0,e.v*=.4));return}if(i<9&&e.cd<0&&!r.swim){e.fase=i<5?"ruge":"empina",e.ft=2.3,e.goal=null;return}if(e.t<=0){let c=l(),u=Math.hypot(e.hx-e.x,e.hz-e.z);c<.3?(e.tv=0,e.act="come",e.t=5+l()*7):c<.46?(e.tv=0,e.act="fareja",e.t=3+l()*4):c<.52?(e.tv=0,e.act="empina",e.t=4+l()*3):c<.6?(e.tv=0,e.act="deita",e.t=16+l()*18):(e.act="pe",e.tv=o.anda*(.85+l()*.4),e.t=4+l()*7,e.ta=u>o.casa?Math.atan2(e.hx-e.x,e.hz-e.z):e.a+(l()-.5)*2.2)}}anda(e,t,n){let{ter:i,free:r,cam:o,peg:l,anel:a,resp:c,balanco:u,furSet:h,frus:f,T0:p}=this.c,v=e.pr,x=e.a,g=e.v,m=e.v>3;if(e.tv>0&&!e.goal){let _=0;for(let T of[0,.4,-.4,.8,-.8,1.3,-1.3,2,-2,2.8]){let w=e.ta+T,d=m?2:1,y=Math.sin(w),I=Math.cos(w),P=e.esp==="coelho"?.6:1.2;if(i.y(e.x+y*P,e.z+I*P)>.06&&i.y(e.x+y*P*2.2*d,e.z+I*P*2.2*d)>.06){T&&(e.ta=w),_=1;break}}_||(e.ta=Math.atan2(i.y(e.x+1.5,e.z)-i.y(e.x-1.5,e.z),i.y(e.x,e.z+1.5)-i.y(e.x,e.z-1.5)))}let M=e.tv>0&&Math.abs(e.an.P.dy)>.12*e.an.k&&e.v<.4&&e.medo<=0,R=M?0:e.tv;if(e.v+=(R-e.v)*Math.min(1,t*(R>e.v?v.ac:3.4)),R>.1){let _=v.giro*(m?1.15:1);e.a-=_i(vs(e.a,e.ta)*4,-_,_)*t}else{let _=e.virar||(e.act==="alerta"||e.act==="empina"?e.olha:null);if(_){let T=vs(e.a,Math.atan2(_[0]-e.x,_[1]-e.z));Math.abs(T)>.9?e.a-=_i(T,-1.6,1.6)*t:e.virar=null}}[e.x,e.z]=r(e.x+Math.sin(e.a)*e.v*t,e.z+Math.cos(e.a)*e.v*t,v.r),e.y=Math.max(i.y(e.x,e.z),-.4),e.g.position.set(e.x,e.y,e.z),e.g.rotation.order="YXZ",e.g.rotation.y=e.a,t>0&&(e.tr=(e.tr||0)+(vs(e.a,x)/t-(e.tr||0))*Math.min(1,t*6)),e.g.rotation.z=_i(-e.tr*e.v*.018,-.24,.24),this.mostra(e,t,n)}mostra(e,t,n){let{ter:i,P:r,cam:o,peg:l,anel:a,resp:c,balanco:u,furSet:h,frus:f,T0:p}=this.c,v=e.pr,x=Math.hypot(e.x-o.position.x,e.z-o.position.z),g=r();if(e.g.visible=x<v.ve&&(x<12||f(e.x,e.y+.6,e.z,2.2)),e.dt=(e.dt||0)+t,!e.g.visible||x>40&&(e.id+this.fc)%2)return;let m=e.dt;e.dt=0;let M=Math.sin(e.a),R=Math.cos(e.a),_=e.medo>0?null:e.olha||(Math.hypot(g.x-e.x,g.z-e.z)<12?[g.x,g.z]:null),T=_?_i(vs(Math.atan2(_[0]-e.x,_[1]-e.z),e.a),-1.1,1.1):0;e.lk=(e.lk||0)+(T-(e.lk||0))*Math.min(1,m*3),e.an.act=e.act,e.an.update(m,e.v<.1?0:e.v/e.s,e.vivo?(w,d)=>(i.y(e.x+(w*R+d*M)*e.s,e.z+(d*R-w*M)*e.s)-e.y)/e.s:null,e.lk,e.tr||0,x<24?(w,d)=>{let y=e.x+(w*R+d*M)*e.s,I=e.z+(d*R-w*M)*e.s;i.y(y,I)<-.02?(a(y,I,.35),c().solta(y,.02,I,4+e.v|0,.4+e.v*.12)):l().poe(y,I,e.a,p(),1,v.peg*e.s)}:null),x<30&&u(e,e.g,e.v,e.a,m,v.bal),e.g.traverse(w=>{w.userData.base?h(w,x):w.isMesh&&w.name==="olhos"&&(w.visible=x<16)})}fere(e){e.vidas=(e.vidas??{cervo:2,coelho:1,urso:8}[e.esp])-1;let t=this.c.P();return e.vidas<=0?(this.morre(e),e.jog=14,e.vidas=void 0,{cervo:6,coelho:1,urso:14}[e.esp]):(e.esp==="urso"?(e.fase="ruge",e.ft=.8,e.foi=0):this.assusta(e,t.x,t.z,0),0)}corpo(e,t){let{ter:n}=this.c;if(e.jog>0&&(e.jog-=t)<=0&&(e.fim=.01),e.v*=Math.exp(-t*3),e.x+=Math.sin(e.a)*e.v*t,e.z+=Math.cos(e.a)*e.v*t,e.vr+=((1.5*e.lado-e.rola)*30-e.vr*7)*Math.min(t,.03),e.rola+=e.vr*Math.min(t,.03),Math.abs(e.rola)>1.56&&(e.rola=1.56*e.lado,e.vr*=-.2),e.y=n.y(e.x,e.z),e.g.position.set(e.x,e.y+e.pr.larg*e.s*Math.sin(Math.abs(e.rola))-(e.fim>0?e.fim*.1:0),e.z),e.g.rotation.set(0,e.a,e.rola),this.mostra(e,t),e.fim>0&&(e.fim+=t,e.fim>8)){let[i,r]=this.lugar(e.base[0],e.base[1],30,42);Object.assign(e,{x:i,z:r,hx:i,hz:r,vivo:!0,act:"come",t:6,rola:0,vr:0,fim:0,fol:1,v:0,medo:0,olha:null,virar:null})}}cacada(e,t){let n=this.c.lobos(),i=this.caca;if(!i){if(this.prox-=e,this.prox>0||!n.length)return;this.prox=12;let c=null;for(let h of n)if(!(h.medoP>0))for(let f of this.L){if(f.esp==="urso"||!f.vivo)continue;let p=Math.hypot(f.x-h.x,f.z-h.z)*(f.esp==="coelho"?1.15:1);p<62&&(!c||p<c.d)&&this.c.seco(h.x,h.z,f.x,f.z)&&(c={d:p,b:f,w:h})}if(!c)return;let u=n.filter(h=>Math.hypot(h.x-c.w.x,h.z-c.w.z)<48).sort((h,f)=>Math.hypot(h.x-c.b.x,h.z-c.b.z)-Math.hypot(f.x-c.b.x,f.z-c.b.z)).slice(0,c.b.esp==="coelho"?2:5);this.caca={b:c.b,lobos:u,fase:"chega",t:0},u.forEach((h,f)=>{h.caca=1,h.vaga=f,h.goal=null});return}i.t+=e;let r=i.b,o=c=>{for(let u of i.lobos)u.caca=0,u.act="pe",u.t=.5,u.hx=u.x*.4+u.hx*.6,u.hz=u.z*.4+u.hz*.6;this.caca=null,this.prox=c},l=i.lobos.map(c=>Math.hypot(c.x-r.x,c.z-r.z)),a=Math.min(...l);if(i.fase==="chega")a<9||r.medo>0?(i.fase="corre",i.t=0,this.assusta(r,i.lobos[l.indexOf(a)].x,i.lobos[l.indexOf(a)].z,t)):i.t>50&&o(30);else if(i.fase==="corre"){let c=l.filter(u=>u<2.6).length;a<(r.esp==="coelho"?.75:1.15)&&(r.esp==="coelho"||c>1||i.lobos.length<2||i.t>9)?(this.morre(r),i.fase="come",i.t=0):(i.t>17||a>34)&&o(45+this.rnd()*40)}else i.t>(r.esp==="coelho"?15:34)&&(r.fim=.01,o(80+this.rnd()*80))}lobo(e,t,n){let i=this.caca;if(!i||!e.caca)return!1;let r=i.b,o=e.vaga,l=i.lobos.length,a=r.x-e.x,c=r.z-e.z,u=Math.hypot(a,c);if(e.t=1,i.fase==="chega"){let h=(o-(l-1)/2)*.38*_i(u/14,0,1);e.ta=Math.atan2(a,c)+h,e.tv=u>26?3.2:u>14?1.3:.85,e.act="pe",e.baixo=u<26?1:0}else if(i.fase==="corre"){e.baixo=0;let h=_i(u/9,0,1.1),f=r.x+Math.sin(r.a)*r.v*h,p=r.z+Math.cos(r.a)*r.v*h,v=(o%2?1:-1)*Math.ceil(o/2)*1.1*_i(u/6,0,1);e.ta=Math.atan2(f-e.x,p-e.z)+Math.atan2(v,Math.max(3,u)),e.tv=u<1?Math.max(r.v,1):8.9-o*.15,e.act="pe"}else{e.baixo=0;let h=r.esp==="coelho",f=r.a+Math.PI/2*-r.lado*0+(o+.5)/l*Nf,p=h?.72:1.02,v=h?.12:.62,x=r.x-Math.cos(r.a)*v*r.lado*r.s,g=r.z+Math.sin(r.a)*v*r.lado*r.s,m=x+Math.sin(f)*p,M=g+Math.cos(f)*p*1,R=m-e.x,_=M-e.z,T=Math.hypot(R,_);if(T>.3&&e.act!=="come")e.ta=Math.atan2(R,_),e.tv=Math.min(3.1,.35+T*.8),e.act="pe";else{e.tv=0;let w=Math.atan2(x-e.x,g-e.z);e.a-=_i(vs(e.a,w),-2.4*t,2.4*t),e.act="come"}}return!0}};var nh=class{async load(e,t=""){let n=this.m=await(await fetch(e+"terra.json"+t)).json(),i=(await fetch(e+"terra.bin"+t)).body.pipeThrough(new DecompressionStream("gzip")),r=new Int16Array(await new Response(i).arrayBuffer()),o=n.nx*n.ny,{nx:l,ny:a}=n,c=[];for(let p=0;p<7;p++){let v=new Float32Array(o),x=[.001,1/500,1/3e4,1/3e4,1/2e4,1/2e4,1/2e4][p];for(let g=0;g<a;g++){let m=0;for(let M=0;M<l;M++)m=m+r[p*o+g*l+M]<<16>>16,v[g*l+M]=m*x}c.push(v)}[this.h,this.d,this.g,this.o,this.fx,this.fy,this.rio]=c;{let p=new Uint8Array(o*4);for(let x=0;x<o;x++)p[x*4]=127.5+c[4][x]*127,p[x*4+1]=127.5+c[5][x]*127,p[x*4+2]=c[6][x]*255,p[x*4+3]=255;let v=this.mask=new Nn(p,l,a);v.minFilter=v.magFilter=Rt,v.needsUpdate=!0}let u=new Uint16Array(o*4),h=Fi.toHalfFloat;for(let p=0;p<o;p++)u[p*4]=h(this.h[p]),u[p*4+1]=h(this.d[p]),u[p*4+2]=h(this.g[p]),u[p*4+3]=h(this.o[p]);let f=this.tex=new Nn(u,l,a,kn,Kt);f.minFilter=f.magFilter=Rt,f.needsUpdate=!0,this.shade=new Uint8Array(o).fill(255),this.map=new nt(n.x0,n.z0,1/(l*n.px),1/(a*n.px)),this.half=new Ne(.5/l,.5/a)}s(e,t,n){let i=this.m,r=(t-i.x0)/i.px,o=(n-i.z0)/i.px;r=Math.max(0,Math.min(i.nx-1.001,r)),o=Math.max(0,Math.min(i.ny-1.001,o));let l=Math.floor(r),a=Math.floor(o),c=r-l,u=o-a,h=a*i.nx+l;return(e[h]*(1-c)+e[h+1]*c)*(1-u)+(e[h+i.nx]*(1-c)+e[h+i.nx+1]*c)*u}y(e,t){return this.s(this.h,e,t)}blob(e,t,n,i){let r=this.m,o=Math.ceil(n/r.px),l=Math.round((e-r.x0)/r.px),a=Math.round((t-r.z0)/r.px);for(let c=-o;c<=o;c++)for(let u=-o;u<=o;u++){let h=Math.hypot(u,c)*r.px/n;if(h>=1||l+u<0||a+c<0||l+u>=r.nx||a+c>=r.ny)continue;let f=(a+c)*r.nx+l+u,p=1-i*(1-h*h)*(1-h*h);this.shade[f]=Math.round(this.shade[f]*p)}}shadeTex(){let e=new Nn(this.shade,this.m.nx,this.m.ny,ar,Tn);return e.minFilter=e.magFilter=Rt,e.unpackAlignment=1,e.needsUpdate=!0,e}},Wi="uniform sampler2D tMk; uniform sampler2D tH; uniform vec4 uMap; uniform vec2 uHalf; vec4 ter(vec2 p){ return texture2D(tH,clamp((p-uMap.xy)*uMap.zw+uHalf,0.,1.)); } vec4 msk(vec2 p){ vec4 m=texture2D(tMk,clamp((p-uMap.xy)*uMap.zw+uHalf,0.,1.)); m.xy=m.xy*2.-1.; return m; }",n0=[[.86,.51,23,.115],[.98,-.2,13.5,.07],[.55,.83,7.6,.04],[-.25,.97,4.7,.022]],oM=`void waves(vec2 p,float t,float a,out vec3 o,out vec2 g){ o=vec3(0.); g=vec2(0.); vec4 W; ${n0.map(s=>`W=vec4(${s.map(e=>e.toFixed(4)).join(",")}); { float k=6.28318/W.z,c=sqrt(9.8*k),f=k*dot(W.xy,p)-c*t; o.y+=W.w*sin(f); o.xz+=W.xy*W.w*.75*cos(f); g+=W.xy*k*W.w*cos(f); }`).join(`
`)} o*=a; g*=a; }`,i0=(s,e,t,n)=>{let i=0;for(let[r,o,l,a]of n0){let c=6.28318/l,u=Math.sqrt(9.8*c);i+=a*Math.sin(c*(r*s+o*e)-u*t)}return i*n},ih="float h1(vec2 p){ vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z);} float n2(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);} float fb(vec2 p){ return n2(p)*.5+n2(p*2.1+7.)*.28+n2(p*4.3+3.)*.15+.035; }",aM=`uniform sampler2D tNo; float fbt(vec2 p){ return texture2D(tNo,p*.03125).r; }
`,eh=(s,e)=>{let t=Math.imul(s|0,374761393)^Math.imul(e|0,668265263);return t=Math.imul(t^t>>>13,1274126177),((t^t>>>16)>>>0)/4294967296},ur=(s,e,t)=>{let n=Math.floor(s),i=Math.floor(e),r=s-n,o=e-i,l=r*r*(3-2*r),a=o*o*(3-2*o),c=v=>t?(v%t+t)%t:v,u=c(n),h=c(n+1),f=c(i),p=c(i+1);return(eh(u,f)*(1-l)+eh(h,f)*l)*(1-a)+(eh(u,p)*(1-l)+eh(h,p)*l)*a};function s0(){let e=new Uint8Array(262144);for(let n=0;n<512;n++)for(let i=0;i<512;i++){let r=i/16,o=n/16;e[n*512+i]=255*(ur(r,o,32)*.5+ur(r*2+200,o*2+200,64)*.28+ur(r*4+900,o*4+900,128)*.15+.035)}let t=new Nn(e,512,512,ar);return t.wrapS=t.wrapT=qn,t.magFilter=Rt,t.minFilter=Zn,t.generateMipmaps=!0,t.unpackAlignment=1,t.needsUpdate=!0,t}var sh=`float sPh(vec2 p,float t){ return t/6.4+n2(p*.021)*1.5+n2(p*.085+5.)*.24; }
float lvlp(float ph,vec2 p,float t,float sea){ float u=fract(ph); float g=smoothstep(0.,.20,u)*(1.-smoothstep(.20,.94,u)); g*=.80+.55*(n2(p*.34+floor(ph)*7.3)-.5)+.30*(n2(p*1.15-floor(ph)*3.1)-.5)+.20; return mix(.008*sin(t*1.3+p.x*.8+p.y*.5),g*.27-.035,sea); }
float lvl(vec2 p,float t,float sea){ return lvlp(sPh(p,t),p,t,sea); }
float wav(vec2 p,float t,float s,float sea){ float A=.40*smoothstep(-.4,4.2,s)*(1.-smoothstep(8.,26.,s))*sea*(.55+.9*n2(p*.05+t*.02)); float u=fract(sPh(p,t)+s/11.),b=u*11.,f=(1.-u)*11.; return A*(exp(-b*b/6.5)+exp(-f*f/2.6)); }
float nivel(vec2 p,float t,vec4 t4,float sea){ float s=-t4.g; return wav(p,t,s,sea)+lvl(p,t,sea)*(1.-smoothstep(1.,9.,s)); }`,lM=`#define NR 12
uniform vec4 uRip[NR]; uniform int uNR; vec3 rip(vec2 p,float t){ vec3 o=vec3(0.); for(int i=0;i<NR;i++){ if(i>=uNR) break; vec4 r=uRip[i]; vec2 d=p-r.xy; float l=length(d),a=t-r.z; if(a<0.||a>3.2||l>4.5) continue; float x=l-a*1.05-.06; float e=exp(-x*x*9.)*exp(-a*1.25)*r.w*smoothstep(0.,.12,l); o.xy+=d/max(l,.01)*cos(x*15.)*e; o.z+=max(0.,sin(x*15.+1.))*e; } return o; }`,ya=s=>s-Math.floor(s),th=(s,e)=>{let t=ya(s*.1031),n=ya(e*.1031),i=t,r=t*(n+33.33)+n*(i+33.33)+i*(t+33.33);return t+=r,n+=r,i+=r,ya((t+n)*i)},xa=(s,e)=>{let t=Math.floor(s),n=Math.floor(e),i=s-t,r=e-n;return i=i*i*(3-2*i),r=r*r*(3-2*r),(th(t,n)*(1-i)+th(t+1,n)*i)*(1-r)+(th(t,n+1)*(1-i)+th(t+1,n+1)*i)*r},Aa=(s,e,t)=>(t=Math.min(1,Math.max(0,(t-s)/(e-s))),t*t*(3-2*t));function r0(s,e,t,n){let i=-s.s(s.d,e,t),r=1-s.s(s.rio,e,t),o=n/6.4+xa(e*.021,t*.021)*1.5+xa(e*.085+5,t*.085+5)*.24,l=0;if(i<26&&r>.01){let a=.4*Aa(-.4,4.2,i)*(1-Aa(8,26,i))*r*(.55+.9*xa(e*.05+n*.02,t*.05+n*.02)),c=ya(o+i/11),u=c*11,h=(1-c)*11;l=a*(Math.exp(-u*u/6.5)+Math.exp(-h*h/2.6))}if(i<9){let a=ya(o),c=Math.floor(o),u=Aa(0,.2,a)*(1-Aa(.2,.94,a))*(1+.55*(xa(e*.34+c*7.3,t*.34+c*7.3)-.5)+.3*(xa(e*1.15-c*3.1,t*1.15-c*3.1)-.5));l+=(u*.27-.035)*r*(1-Aa(1,9,i))}return l}var Xi=16;function Ma(s,e){let t=[],n=[],i=Xi/s;for(let o=0;o<=s;o++)for(let l=0;l<=s;l++)t.push(l*i,0,o*i);for(let o=0;o<s;o++)for(let l=0;l<s;l++){let a=o*(s+1)+l,c=a+1,u=a+s+1,h=u+1;n.push(a,u,c,c,u,h)}if(e){let o=[];for(let a=0;a<=s;a++)o.push(a);for(let a=1;a<=s;a++)o.push(a*(s+1)+s);for(let a=s-1;a>=0;a--)o.push(s*(s+1)+a);for(let a=s-1;a>=0;a--)o.push(a*(s+1));let l=t.length/3;for(let a of o)t.push(t[a*3],-1,t[a*3+2]);for(let a=0;a<o.length-1;a++)n.push(o[a],o[a+1],l+a,o[a+1],l+a+1,l+a)}let r=new rt;return r.setAttribute("position",new Xe(t,3)),r.setAttribute("normal",new Xe(t.map((o,l)=>l%3===1?1:0),3)),r.setAttribute("uv",new Xe(new Float32Array(t.length/3*2),2)),r.setIndex(n),r}function o0(s,e){let t=new qt({roughness:1,metalness:0,envMapIntensity:.55});return t.defines={USE_UV:""},t.onBeforeCompile=n=>{Object.assign(n.uniforms,s,{tG:{value:e.grama},tGn:{value:e.grama_n},tM:{value:e.mata},tMn:{value:e.mata_n},tA:{value:e.areia},tAn:{value:e.areia_n},tF:{value:e.agua_f}}),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
${Wi}
${ih}
${sh}
uniform float uT; varying vec2 vP; varying float vH; varying float vPh;`).replace("#include <beginnormal_vertex>","vec2 wp=position.xz+instanceMatrix[3].xz; float e=.5; float hh=ter(wp).r; vec3 objectNormal=normalize(vec3(ter(wp-vec2(e,0.)).r-ter(wp+vec2(e,0.)).r,2.*e,ter(wp-vec2(0.,e)).r-ter(wp+vec2(0.,e)).r)); vP=wp; vH=hh; vPh=sPh(wp,uT);").replace("#include <begin_vertex>","vec3 transformed=vec3(position.x,hh+min(position.y,0.)*.6,position.z);"),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
${Wi}
${ih}
${sh}
${aM}uniform float uRefr; varying vec2 vP; varying float vH; varying float vPh; uniform sampler2D tG,tGn,tM,tMn,tA,tAn,tF,tS; uniform vec4 uCli,uSol2; uniform float uT; vec3 gN; float gR;`).replace("#include <map_fragment>",`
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
{ float up=(vec4(normalize(vNormal),0.)*viewMatrix).y,pe=fbt(vP*.17+3.); if(uSol2.x>.01){ float m=uSol2.x,po=smoothstep(.54,.63,pe*m+(m-1.)*.2)*smoothstep(.970,.994,up)*smoothstep(.42,.7,vH)*smoothstep(38.,14.,length(vViewPosition)); cl*=mix(1.,.66,m*(1.-gm*.30)); gR=mix(gR,.58,m*.8); vec2 pg=vec2(0.); if(po>.02&&uCli.z>.02&&length(vViewPosition)<16.){ vec2 q=vP*3.4,c=floor(q),f=fract(q)-.5; float r=h1(c),k=uT*1.6+r*9.,n=floor(k),tt=k-n; vec2 h=vec2(h1(c+n*1.7),h1(c.yx-n*2.3)),d=f-(h-.5)*.5; float l=length(d),w=l-tt*.40; pg=d/max(l,.02)*cos(w*46.)*exp(-w*w*260.)*(1.-tt)*step(h.x*.9,uCli.z); } cl=mix(cl,cl*vec3(.42,.44,.46),po); gR=mix(gR,.13,po); nl=mix(nl,vec3(.5+pg*.16,1.),po*.97); }
 if(uSol2.y>.01){ float a=uSol2.y,sn=smoothstep(.0,.30,a*1.45-(1.-fbt(vP*.42))*.62-(1.-fbt(vP*2.6))*.22-(1.-up)*2.4)*smoothstep(.22,.55,vH+(med-.5)*.3); cl=mix(cl,vec3(.70,.745,.81)*(.93+.12*fbt(vP*1.9)),sn); gR=mix(gR,.74,sn); nl=mix(nl,mix(nl,vec3(.5+(fbt(vP*1.3)-.5)*.10,.5+(fbt(vP*1.3+9.)-.5)*.10,1.),.82),sn); } }
cl*=mix(.42,1.,mix(sS,1.,uSol2.y*.35)); diffuseColor.rgb=cl; gN=nl*2.-1.;`).replace("#include <roughnessmap_fragment>","float roughnessFactor=gR;").replace("#include <normal_fragment_maps>","{ vec3 wn=normalize((vec4(normal,0.)*viewMatrix).xyz); vec3 tn=normalize(vec3(1.,0.,0.)-wn*wn.x),bt=normalize(cross(wn,tn)); normal=normalize((viewMatrix*vec4(normalize(tn*gN.x*.9-bt*gN.y*.9+wn*gN.z),0.)).xyz); }")},t}var a0=`uniform sampler2D tNu; uniform vec4 uCli,uSol2; uniform vec3 uCz; vec3 clima(vec3 c,vec3 d){ c=mix(c,uCz*(.80+.32*clamp(d.y,0.,1.)),uCli.x*.95); return c+vec3(.55,.62,.85)*uSol2.z*.45*uCli.x; } float lim(float x){ return smoothstep(mix(.565,.34,uCli.x),mix(.775,.70,uCli.x),x); }
float cob(vec2 p,float t){ float a=texture2D(tNu,p*.135+t*vec2(.0016,.0009)).r,b=texture2D(tNu,p*.52+t*vec2(.0021,.0015)).g,c=texture2D(tNu,p*1.7+t*vec2(.003,.002)).g; return lim(a*.80+b*.145+c*.075); }
float cob2(vec2 p,float t){ float a=texture2D(tNu,p*.135+t*vec2(.0016,.0009)).r,b=texture2D(tNu,p*.52+t*vec2(.0021,.0015)).g; return lim(a*.81+b*.19); }
vec4 nuvL(vec3 d,float t){ vec2 p=d.xz/(max(d.y,0.)+.22); float a=textureLod(tNu,p*.135+t*vec2(.0016,.0009),3.).r,b=textureLod(tNu,p*.40+t*vec2(.0021,.0015),3.).g,c=smoothstep(.50,.78,a*.80+b*.20); return vec4(mix(mix(vec3(1.35,1.30,1.22),vec3(.66,.74,.86),c*.9),uCz*mix(1.2,.75,c),uCli.x),c*smoothstep(.0,.30,d.y)*.80); }   /* nuvem borrada, para o reflexo */
vec4 nuv(vec3 d,float t,vec3 sn){ if(d.y<.015) return vec4(0.); vec2 p=d.xz/(d.y+.13); float c=cob(p,t); if(c<.004) return vec4(0.); vec2 sd=normalize(sn.xz)*.11; float l=cob2(p+sd,t)*.6+cob2(p+sd*2.4,t)*.4; float g=max(dot(d,sn),0.); vec3 k=mix(vec3(1.45,1.36,1.24),vec3(.46,.55,.70),clamp(l*.92+c*.18-.08,0.,1.)); k+=vec3(1.,.82,.55)*pow(g,14.)*(1.-c)*1.2; k=mix(k,uCz*mix(1.30,.62,clamp(l*.8+c*.25,0.,1.)),uCli.x); return vec4(k,c*smoothstep(.015,.12,d.y)*.96); }`;function l0(s,e){return new Gt({uniforms:{...s,tK:{value:e.ceu},tNu:{value:e.nuvem}},side:An,depthWrite:!1,depthTest:!0,vertexShader:"varying vec3 vD; void main(){ vD=position; vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*position,1.); gl_Position=p.xyww; }",fragmentShader:`uniform sampler2D tK; uniform float uSky,uT,uRefr; uniform vec3 uSun,uFogC; varying vec3 vD; ${a0}
void main(){ vec3 d=normalize(vD); vec3 c=textureLod(tK,vec2(atan(d.z,d.x)*.1591549+.5,.5+asin(clamp(d.y,-1.,1.))*.3183099),0.).rgb*uSky; c=clima(c,d); vec4 n=nuv(d,uT,uSun); c=mix(c,n.rgb,n.a); c=mix(c,uFogC,clamp(uCli.y*1.5,0.,1.)*(1.-smoothstep(.0,.30+.6*uCli.y,d.y))+uCli.x*.85*(1.-smoothstep(.0,.10,d.y))*(1.-uCli.y)); float s=max(dot(d,uSun),0.); c+=vec3(1.,.80,.52)*(pow(s,900.)*22.+pow(s,60.)*.35)*(1.-n.a*.85)*(1.-uCli.x*.97)*(1.-uCli.y); if(uRefr>.5) c*=1.+(fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))-.5)*.032; gl_FragColor=vec4(c,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`})}function Hf(s,e,t){let n=t?{transparent:!1,depthWrite:!1}:{transparent:!0,depthWrite:!1,blending:Xl,blendSrc:jo,blendDst:Kr,blendSrcAlpha:jo,blendDstAlpha:Kr};return new Gt({defines:t?{REFR:""}:{},uniforms:{...s,tN:{value:e.agua_n},tF:{value:e.agua_f},tK:{value:e.ceu},tNu:{value:e.nuvem},tR:{value:null},uRefl:{value:0},uPV:{value:new ke},tC:{value:null},tD:{value:null},uRes:{value:new Ne(1,1)},uNF:{value:new Ne(.12,2500)}},side:Dt,...n,vertexShader:`${Wi}
${ih}
${sh}
${oM}
uniform float uT; uniform mat4 uPV; varying vec3 vW; varying vec2 vG; varying vec4 vC; varying float vA; varying float vZ; varying float vPh;
void main(){ vec4 w=modelMatrix*instanceMatrix*vec4(position,1.); vec2 p=w.xz; vec4 t4=ter(p); float sea=1.-msk(p).z,dep=max(0.,-t4.r),ds=distance(cameraPosition.xz,p),nr=1.-smoothstep(60.,100.,ds); float a=smoothstep(.25,3.2,dep)*mix(.06,1.,t4.a)*nr; vec3 o; vec2 g; waves(p,uT,a,o,g);
 float n0=0.; if(nr>.0){ n0=nivel(p,uT,t4,sea); float e=.45; vec2 px=p+vec2(e,0.),pz=p+vec2(0.,e); g+=vec2(nivel(px,uT,ter(px),sea)-n0,nivel(pz,uT,ter(pz),sea)-n0)/e*nr; }
 vPh=sPh(p,uT); w.xyz+=o; w.y+=n0*nr; vW=w.xyz; vG=g; vA=a; vec4 mv=viewMatrix*w; vZ=mv.z; gl_Position=projectionMatrix*mv; vC=uPV*vec4(w.x,0.,w.z,1.); }`,fragmentShader:`precision highp float; ${Wi}
${ih}
${sh}
${lM}
${a0}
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
 float zf=-vZ,rs=ds/zf; float th=max(0.,(-lz(su)-zf)*rs); vec2 vn=(viewMatrix*vec4(N.x,0.,N.z,0.)).xy; vec2 of=vn*min(th,1.6)*.11/max(1.,ds*.16); of.x*=uRes.y/uRes.x; float t2=(-lz(clamp(su+of,.001,.999))-zf)*rs; vec2 s2=clamp(su+of*smoothstep(.0,.30,t2),.001,.999); t2=(-lz(s2)-zf)*rs; if(t2<.0){ s2=su; t2=th; } bg=textureLod(tC,s2,0.).rgb; dv=th*max(V.y,.06); path=min(t2,60.); path=min(path,col*3.2+.35+max(0.,sh-9.)*2.);   /* no raso a luz volta do fundo: a cor acompanha a profundidade, sem degrau */
#else
 path=gd/max(.32,nv*.75+.25);
#endif
 path+=max(0.,sh-26.)*.6;
 float cr=clamp(vW.y*2.0+.12,0.,1.); vec3 sig=mix(vec3(.40,.17,.24),vec3(.30,.060,.048),sea); vec3 Tr3=exp(-path*sig*.9); float Tr=exp(-path*mix(.40,.135,sea));
 vec3 scat=mix(vec3(.030,.058,.036),vec3(.0070,.080,.108),sea); scat=mix(scat*vec3(1.25,1.45,1.3),scat,smoothstep(.2,7.,gd)); float back=pow(max(dot(-V,normalize(vec3(uSun.x,.08,uSun.z)))*.5+.5,0.),3.); scat+=vec3(.012,.115,.100)*cr*(vA+smoothstep(.0,.55,vW.y)*sea)*(.35+back*1.4); scat*=(uSunC*.17*max(uSun.y,0.)+mix(vec3(.22),uCz*.42,uCli.x));
 /* espuma */
 float foam=0.,fa=1.; vec3 fc=vec3(0.); if(ds<210.&&(sh<13.||mk.z>.02||rp.z>.001||clamp(vW.y*2.2+.2,0.,1.)*vA>.5||dv<.2)){   /* espuma s\xF3 onde pode existir */
 float ph=fract(vPh+sh/11.),b=ph*11.,f=(1.-ph)*11.; float br=smoothstep(8.5,3.2,sh)*smoothstep(-1.6,.6,sh)*sea; vec2 dr=vec2(n2(p*.13+uT*.04),n2(p*.17-uT*.05))-.5; float f1=texture2D(tF,p*.17+uT*vec2(.010,.007)+dr*.10+nd*.04).r,f2=texture2D(tF,p*.49-uT*vec2(.018,.011)+dr*.06).r,f3=texture2D(tF,p*1.45+uT*vec2(.02,-.03)).r; float pat=f1*.62+f2*.42+f3*.22;
 float hole=n2(p*.55+dr*1.5)*.5+n2(p*1.6-uT*.08)*.3; float am=(exp(-f*f/.55)*.95+exp(-b*b/.55)*.90+exp(-b/2.6)*(.72-hole*.85))*br; am+=(.20-hole*.16)*br+smoothstep(12.,5.,sh)*sea*.04;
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
}`})}function Of(s,e,t={}){if(s.onBeforeCompile=n=>{Object.assign(n.uniforms,e,{tFv:{value:e.tFv.value}}),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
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
{ vec3 vv=normalize(vViewPosition); float bk=pow(max(dot(-vv,uSunV),0.),3.);  totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.10,1.18,.30)*uSunC*(.030+bk*.30)*vColor.r*(.35+.65*vColor.r); totalEmissiveRadiance+=vec3(.022,.026,.031)*vColor.r; }`))},t.leaf){let n=s.onBeforeCompile;s.onBeforeCompile=i=>{n(i),i.fragmentShader=i.fragmentShader.replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
 normal=normalize(vNormal);`)}}if(t.arv&&!t.leaf){let n=s.onBeforeCompile;s.onBeforeCompile=i=>{n(i),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
varying float vFd;`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
#ifdef USE_NORMALMAP
normal=normalize(mix(normal,nonPerturbedNormal,vFd));
#endif`)}}return s.customProgramCacheKey=()=>["f",t.leaf,t.bend,t.sway,t.arv].join("_"),s}var wi=3,Ff=10;function Uf(s,e){let t=12345,n=()=>(t=t*16807%2147483647)/2147483647,i=[],r=[],o=[],l=[];for(let u=0;u<Ff;u++){let h=n()*6.283,f=Math.sqrt(n())*.17,p=Math.cos(h)*f,v=Math.sin(h)*f,x=n()*6.283,g=.55+n()*.5,m=.005+n()*.0045,M=.12+n()*.3,R=Math.cos(x),_=Math.sin(x),T=i.length/3;if(u>=s)continue;let w=[p,v];for(let d=0;d<e;d++){let y=d/2,I=g*y,P=M*y*y,L=m*(1-y*.55);for(let H of[-1,1])i.push(p+R*P,I,v+_*P),r.push(-_*L*H,R*L*H),o.push(y,u/Ff)}i.push(p+R*M,g*.97,v+_*M),r.push(0,0),o.push(1,u/Ff),e===2?l.push(T,T+1,T+2,T+1,T+3,T+2,T+2,T+3,T+4):l.push(T,T+1,T+2)}let a=new us,c=[];for(let u=0;u<i.length;u+=3)c.push(i[u]*.8,1,i[u+2]*.8);return a.setAttribute("position",new Xe(i,3)),a.setAttribute("normal",new Xe(c,3)),a.setAttribute("kt",new Xe(o,2)),a.setAttribute("lado",new Xe(r,2)),a.setIndex(l),a}var rh=class{constructor(e,t,n,i,r){Object.assign(this,{ter:t,q:i}),this.cel=new Map,this.m=new Yn;let o=this.u={uC:{value:new Ne},uR:{value:new nt(i.gR,i.gN,i.gM,0)},tF:{value:n.agua_f}},l=this.mat=new Kn({side:Dt});l.onBeforeCompile=a=>{Object.assign(a.uniforms,e,o),a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 ip; attribute vec4 ia,ib; attribute vec2 kt,lado; uniform vec2 uC; uniform vec4 uR; uniform float uTW,uWind; uniform vec4 uSol2; uniform sampler2D tF; varying vec3 vGc;`).replace("#include <beginnormal_vertex>","float ca=cos(ib.x*6.2832),sa=sin(ib.x*6.2832); vec2 gn=ia.zw*2.-1.; vec3 objectNormal=normalize(vec3(gn.x,.75,gn.y)*1.5+vec3(normal.x*ca-normal.z*sa,0.,normal.x*sa+normal.z*ca)*.8);").replace("#include <begin_vertex>",`vec2 gp=ip.xz; float dst=distance(gp,uC),dc=distance(ip,cameraPosition),sw=ia.y,f1=smoothstep(uR.y-4.,uR.y-.4,dc),f2=smoothstep(uR.z-5.,uR.z-.5,dc); float sc=ia.x*.7*(1.-smoothstep(uR.x*.66,uR.x*.98,dst))*(1.-.50*uSol2.y);
 sc*=(kt.y>.55?1.-f1:1.)*(kt.y>.25?1.-f2:1.)*(ib.z>.58?1.-f2:1.); float lw=(1.+f1*.7+f2*1.3)*mix(.75,1.35,sw)*step(.03,sc); vec3 transformed=vec3((position.xz*mix(.75,1.35,sw)*step(.03,sc)+lado*lw),position.y*sc*1.15).xzy; transformed.xz=mat2(ca,sa,-sa,ca)*transformed.xz;
 float wv=smoothstep(.36,.66,textureLod(tF,gp*.012-uTW*vec2(.040,.024),2.).b),wv1=textureLod(tF,gp*.05-uTW*vec2(.10,.06),1.).b-.5,wv2=sin(uTW*4.3+gp.x*1.7+gp.y*1.1+sw*6.)*(.05+.10*wv); transformed.xz+=vec2(.86,.51)*kt.x*kt.x*sc*(wv*.75+wv1*.8+wv2+.08)*uWind; transformed.y*=1.-kt.x*wv*.16*uWind; vec2 aw=gp-uC; float pu=smoothstep(.75,.1,length(aw)); transformed.xz+=normalize(aw+.001)*pu*kt.x*.28; transformed.y*=1.-pu*.45; transformed+=ip;
 vGc=mix(vec3(.026,.038,.010),mix(vec3(.105,.165,.028),vec3(.235,.215,.070),smoothstep(.42,.95,ib.y*.55+kt.y*.55)),kt.x*.92+.08)*(.72+.55*sw); if(kt.y>.88) vGc=mix(vGc,vec3(.36,.29,.13),smoothstep(.55,.9,kt.x)*step(.62,sw)); vGc*=mix(1.,.78,uSol2.x); vGc=mix(vGc,vec3(.60,.65,.72),smoothstep(.2,.9,uSol2.y)*smoothstep(.15,.95,kt.x)*.80);`),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vGc; uniform vec3 uSunV,uSunC;`).replace("#include <color_fragment>","diffuseColor.rgb=vGc;").replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
 normal=normalize(vNormal);`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
{ float bk=pow(max(dot(-normalize(vViewPosition),uSunV),0.),4.); totalEmissiveRadiance+=vGc*vec3(1.,1.1,.4)*uSunC*bk*.25; totalEmissiveRadiance+=vec3(.024,.028,.032); }`)},l.customProgramCacheKey=()=>"capim",r(l,{v:1}),this.L=[[Uf(10,2),7e3],[Uf(6,1),9e3],[Uf(3,1),16e3]].map(([a,c])=>{let u=[new Float32Array(c*3),new Uint8Array(c*4),new Uint8Array(c*4)],h=u.map((p,v)=>{let x=new xn(p,v?4:3,v>0);return x.setUsage(eo),a.setAttribute(["ip","ia","ib"][v],x),x});a.instanceCount=0;let f=new It(a,l);return f.frustumCulled=!1,f.receiveShadow=!0,f.userData.capim=1,f.renderOrder=-1,this.m.add(f),{n:c,A:u,at:h,M:f,g:a,c:0}}),this.sp=new pn(new F,2.7)}faz(e,t){let n=this.ter,i=Math.round(this.q.gd*wi*wi),r=[],o=[],l=[],a=(p,v,x)=>(x=Math.min(1,Math.max(0,(x-p)/(v-p))),x*x*(3-2*x)),c=(Math.imul(e+991,73856093)^Math.imul(t+577,19349663))&2147483646;c=c%2147483646+1;let u=()=>(c=c*16807%2147483647)/2147483647;u(),u();let h=0;for(let p=0;p<i;p++){let v=(e+u())*wi,x=(t+u())*wi,g=u(),m=u(),M=n.y(v,x),R=Math.max(n.s(n.g,v,x),n.s(n.rio,v,x)*a(.16,.55,M));if(R<.3||M<.02)continue;let _=ur(v*.55,x*.55),T=v*.09+3,w=x*.09+3,d=ur(T,w)*.5+ur(T*2.1+7,w*2.1+7)*.28+ur(T*4.3+3,w*4.3+3)*.15+.035,y=a(.55,.85,R+(_-.5)*.4)*a(.22,.46,d+m*.28)*(.16+.36*(_*.6+m*.4))*(1-.38*(1-n.s(n.shade,v,x)/255));if(y<.035)continue;let I=n.y(v-.5,x)-n.y(v+.5,x),P=n.y(v,x-.5)-n.y(v,x+.5),L=.75/Math.hypot(I,1,P);r.push(v,M-.02,x),h+=M,o.push(Math.min(255,y/.7*255),m*255,(I*L*.5+.5)*255,(P*L*.5+.5)*255),l.push(g*255,_*255,0,0)}let f=r.length/3;for(let p=0;p<f;p++)l[p*4+2]=p/f*255;return f?{c:f,l:Math.ceil(f*.6),P:new Float32Array(r),A:new Uint8Array(o),B:new Uint8Array(l),y:h/f}:0}monta(e,t,n,i){this.u.uC.value.set(n,i);let{gR:r,gN:o,gM:l}=this.q,a=r+wi,c=Math.floor((n-a)/wi),u=Math.floor((n+a)/wi),h=Math.floor((i-a)/wi),f=Math.floor((i+a)/wi),p=this.L,v=t.position.x,x=t.position.y,g=t.position.z;for(let M of p)M.c=0;let m=[];for(let M=h;M<=f;M++)for(let R=c;R<=u;R++){let _=(R+.5)*wi,T=(M+.5)*wi;if(Math.hypot(_-n,T-i)>r+1.5)continue;let w=R*1e3+M,d=this.cel.get(w);d===void 0&&this.cel.set(w,d=this.faz(R,M)),d&&(this.sp.center.set(_,d.y+.2,T),e.intersectsSphere(this.sp)&&m.push([Math.max(0,Math.hypot(_-v,d.y-x,T-g)-2.2),d]))}m.sort((M,R)=>M[0]-R[0]);for(let[M,R]of m){let _=p[M<o?0:M<l?1:2],T=Math.min(M<l?R.c:R.l,_.n-_.c);if(T<=0)continue;let w=_.c;_.A[0].set(T===R.c?R.P:R.P.subarray(0,T*3),w*3),_.A[1].set(T===R.c?R.A:R.A.subarray(0,T*4),w*4),_.A[2].set(T===R.c?R.B:R.B.subarray(0,T*4),w*4),_.c+=T}for(let M of p)M.g.instanceCount=M.c,M.M.visible=M.c>0,M.c&&M.at.forEach((R,_)=>{R.clearUpdateRanges(),R.addUpdateRange(0,M.c*(_?4:3)),R.needsUpdate=!0})}fim(){for(let e of this.L)e.g.dispose();this.mat.dispose()}};var zf=Wt.clamp,_a=(s,e,t)=>new F(s,e,t),kf=(s,e,t)=>new Fe(s,e,t),Ns={sol:{nome:"Sol",cov:0,luz:1,amb:1,neb:.0026,ven:1,chu:0,nev:0,rai:0,cz:[.62,.76,.88]},nublado:{nome:"Nublado",cov:.82,luz:.26,amb:.95,neb:.004,ven:1.35,chu:0,nev:0,rai:0,cz:[.6,.65,.71]},chuva:{nome:"Chuva",cov:1,luz:.09,amb:.74,neb:.0085,ven:1.7,chu:.62,nev:0,rai:0,cz:[.42,.47,.52]},tempestade:{nome:"Tempestade",cov:1,luz:.03,amb:.5,neb:.012,ven:3,chu:1,nev:0,rai:1,cz:[.2,.235,.275]},neblina:{nome:"Neblina",cov:.72,luz:.2,amb:.92,neb:.03,ven:.55,chu:0,nev:0,rai:0,cz:[.62,.66,.69]},neve:{nome:"Neve",cov:.92,luz:.26,amb:.98,neb:.0105,ven:1,chu:0,nev:1,rai:0,cz:[.66,.7,.76]}},cM=["cov","luz","amb","neb","ven","chu","nev","rai"],hM={sol:["nublado","sol","nublado","neblina"],nublado:["chuva","sol","chuva","neve","sol"],chuva:["tempestade","nublado","sol","neblina"],tempestade:["chuva","chuva","nublado"],neblina:["sol","nublado"],neve:["nublado","sol"]},c0="uniform highp sampler2D tD; uniform vec2 uDR; void prof(){ if(uDR.x>0.&&gl_FragCoord.z>textureLod(tD,gl_FragCoord.xy/uDR,0.).r) discard; } ",oh=class{constructor(e,t,n,i,r,o){Object.assign(this,{U:e,LU:t,scene:n,sun:i,hemi:r}),this.tipo="sol",this.auto=!0,this.t=150,this.v={...Ns.sol,cz:kf(...Ns.sol.cz)},this.vel=.12,this.mol=0,this.acu=0,this.fl=0,this.pr=4,this.tr=0,this.i0={sun:i.intensity,env:n.environmentIntensity,hem:r.intensity,sc:e.uSunC.value.clone()};let l=this.u={...e,uC:{value:_a(0,0,0)},uH:{value:700},tD:{value:null},uDR:{value:new Ne},uVe:{value:_a(2,-9,1)},uTc:{value:0},uQ:{value:0},uNv:{value:_a(0,0,0)}},a=(h,f)=>{let p=new Float32Array(h*f);for(let v=0;v<p.length;v++)p[v]=Math.random();return p},c=`
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`;{let h=new us;h.setAttribute("position",new Xe([-.5,0,0,.5,0,0,-.5,1,0,.5,1,0],3)),h.setIndex([0,1,2,1,3,2]),h.setAttribute("sd",new xn(a(o,4),4)),h.instanceCount=o,this.n=o,this.chuva=new It(h,new Gt({uniforms:l,transparent:!0,depthWrite:!1,side:Dt,vertexShader:`${Wi}
attribute vec4 sd; uniform vec3 uC,uVe; uniform float uTc; uniform vec4 uCli; varying float vA; varying float vY; void main(){ vec3 B=vec3(12.,9.,12.),v=uVe*(.85+.3*sd.w); vec3 p=uC+(fract(sd.xyz+v*uTc/B-uC/B)-.5)*B; p.y+=1.5; float d=distance(p,cameraPosition); vec3 dir=normalize(uVe),sd2=normalize(cross(dir,p-cameraPosition)); float ln=mix(.28,.55,sd.w); vec3 w=p-dir*ln*position.y+sd2*position.x*max(.0034,d*.0016); vY=position.y; vA=step(sd.w,uCli.z)*smoothstep(7.5,4.5,d)*smoothstep(.3,1.,d)*step(max(ter(p.xz).r,0.),p.y); gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); if(vA<.01) gl_Position=vec4(2.,2.,2.,1.); }`,fragmentShader:`${c0} uniform vec3 uCz; varying float vA; varying float vY; void main(){ prof(); gl_FragColor=vec4(uCz*1.5+.05,vA*.42*(1.-vY*.75));${c}`}))}let u=(h,f,p)=>{let v=new rt;return v.setAttribute("position",new At(a(h,3),3)),new Jn(v,new Gt({uniforms:l,transparent:!0,depthWrite:!1,vertexShader:`${Wi}
uniform vec3 uC,uNv; uniform float uTc,uH,uT; uniform vec4 uCli; varying float vA; ${f}`,fragmentShader:`${c0} uniform vec3 uCz; varying float vA; ${p}${c}`}))};this.neve=u(o*1.3|0,"void main(){ vec3 B=vec3(13.,9.,13.),s=position; vec3 p=uC+(fract(s+uNv*(.7+.6*s.x)/B-uC/B)-.5)*B; p.y+=1.5; p.x+=sin(uT*1.1+s.y*50.)*.25; p.z+=cos(uT*.9+s.x*60.)*.25; float d=distance(p,cameraPosition); vA=step(fract(s.x*7.31+s.z*3.7),uCli.w)*smoothstep(8.,5.,d)*smoothstep(.5,1.3,d)*step(max(ter(p.xz).r,0.),p.y); gl_Position=vA<.01?vec4(2.,2.,2.,1.):projectionMatrix*viewMatrix*vec4(p,1.); gl_PointSize=clamp(uH*mix(.014,.026,s.z)/d,1.,14.); }","void main(){ prof(); float r=length(gl_PointCoord-.5); gl_FragColor=vec4(uCz*1.15+.12,vA*.85*smoothstep(.5,.15,r));"),this.ping=u(o*.35|0,"void main(){ float k=uTc*2.6+position.x*9.,f=fract(k),i=floor(k); vec2 h=fract(sin(vec2(i*12.98+position.y*78.2,i*39.3+position.z*11.1))*43758.5); vec2 q=uC.xz+(h-.5)*15.; float y=max(ter(q).r,0.); vec3 p=vec3(q.x,y+.02+f*(1.-f)*.16,q.y); float d=distance(p,cameraPosition); vA=(1.-f)*step(position.z,uCli.z)*smoothstep(9.,5.,d); gl_Position=vA<.01?vec4(2.,2.,2.,1.):projectionMatrix*viewMatrix*vec4(p,1.); gl_PointSize=clamp(uH*(.012+f*.035)/d,1.,16.); }","void main(){ prof(); vec2 q=gl_PointCoord-.5; q.y*=1.6; float r=length(q); gl_FragColor=vec4(uCz*1.6+.06,vA*.40*smoothstep(.5,.32,r)*smoothstep(.12,.34,r));");for(let[h,f]of[[this.chuva,9],[this.neve,9],[this.ping,7]])h.frustumCulled=!1,h.renderOrder=f,h.visible=!1,n.add(h);this.raio=new It(new rt,new ri({color:kf(9,10,14),fog:!1,side:Dt,toneMapped:!0})),this.raio.frustumCulled=!1,this.raio.renderOrder=4,this.raio.visible=!1,n.add(this.raio)}get objs(){return[this.chuva,this.neve,this.ping]}muda(e,t){this.tipo=e,this.vel=t?.55:.1,this.t=110+Math.random()*120}solta(e){let t=e.getWorldDirection(_a(0,0,0)),n=Math.atan2(t.x,t.z)+(Math.random()-.5)*1.5,i=170+Math.random()*160,r=e.position.x+Math.sin(n)*i,o=e.position.z+Math.cos(n)*i,l=_a(Math.cos(n),0,-Math.sin(n)),a=[],c=[],u=(f,p,v,x,g)=>{let m=0,M=f.y,R=(f.y-p)/x,_=f.x,T=[];for(let w=0;w<=x;w++)T.push([_,M]),g&&w>1&&Math.random()<.22&&u({x:_,y:M},M-18-Math.random()*30,v*.45,7,0),_+=(Math.random()-.5)*R*1.5+(g?0:R*.5*(m||(m=Math.random()<.5?-1:1))),M-=R;T.forEach(([w,d],y)=>{let I=a.length/3,P=v*(1-y/T.length*.5);for(let L of[-1,1])a.push(r+l.x*(w+L*P),d,o+l.z*(w+L*P));y&&c.push(I-2,I-1,I,I-1,I+1,I)})};u({x:0,y:130},0,.55,20,1);let h=new rt;h.setAttribute("position",new Xe(a,3)),h.setIndex(c),this.raio.geometry.dispose(),this.raio.geometry=h,this.fl=1,this.tr=.22}passo(e,t){let n=this.v,i=this.U,r=Ns[this.tipo],o=1-Math.exp(-e*this.vel);if(this.auto&&(this.t-=e)<0){let u=hM[this.tipo];this.muda(u[Math.random()*u.length|0])}for(let u of cM)n[u]+=(r[u]-n[u])*o;n.cz.lerp(this.tc||=kf(0,0,0),0),this.tc.setRGB(...r.cz),n.cz.lerp(this.tc,o),this.mol=zf(this.mol+e*(n.chu>.05?n.chu/16:-1/55),0,1),this.acu=zf(this.acu+e*(n.nev>.3?n.nev/34:-(n.chu>.1?1/14:n.luz>.6?1/40:1/90)),0,1),n.rai>.5&&(this.pr-=e)<0&&(this.pr=3+Math.random()*8,this.solta(t)),this.fl*=Math.exp(-e*7),this.tr-=e,this.raio.visible=this.tr>0&&Math.sin(this.tr*90)>-.4;let l=this.fl*(.6+.4*Math.sin(this.fl*40));i.uCli.value.set(n.cov,zf((n.neb-.003)/.027,0,1),n.chu,n.nev),i.uSol2.value.set(this.mol,this.acu,l,n.luz),i.uCz.value.copy(n.cz),i.uFogC.value.copy(n.cz).multiplyScalar(1+l*.8),i.uFogD.value=n.neb,this.scene.fog.color.copy(i.uFogC.value),this.scene.fog.density=n.neb;let a=n.luz;this.sun.intensity=this.i0.sun*a,i.uSunC.value.copy(this.i0.sc).multiplyScalar(a),this.scene.environmentIntensity=this.i0.env*n.amb*(.62+.38*(1-n.cov))+l*.5,this.hemi.intensity=this.i0.hem*(1+n.cov*1.5)*n.amb+l*2.2,this.hemi.color.setRGB(.55,.72,.91).lerp(this.tc.setRGB(.78,.84,.9),n.cov),this.LU.uCloud.value=1-n.cov,i.uWind.value=n.ven,i.uTW.value+=e*(.55+.45*n.ven);let c=this.u;c.uTc.value+=e,c.uC.value.copy(t.position),c.uVe.value.set(.86*n.ven*1.5,-9.5,.51*n.ven*1.5),c.uNv.value.x+=e*.86*n.ven*.9,c.uNv.value.y-=e*1.05,c.uNv.value.z+=e*.51*n.ven*.9,this.chuva.visible=this.ping.visible=n.chu>.02,this.neve.visible=n.nev>.02}};var Qt=(s,e,t)=>new F(s,e,t),ch=Wt,h0=ch.clamp,Gf=ch.smoothstep,Wf=lt,u0=9,Qi=()=>(u0=u0*16807%2147483647)/2147483647,uh=["mao","machado","picareta","lanca","tocha"],f0={mao:"M\xE3o",machado:"Machado",picareta:"Picareta",lanca:"Lan\xE7a",tocha:"Tocha"},uM=s=>{let e=[],t=[],n=[],i=[];for(let{g:o,c:l}of s){let a=e.length/3;o.computeVertexNormals();let c=o.attributes.position,u=o.attributes.normal;for(let h=0;h<c.count;h++){e.push(c.getX(h),c.getY(h),c.getZ(h)),t.push(u.getX(h),u.getY(h),u.getZ(h));let f=l(c.getX(h),c.getY(h),c.getZ(h),h);n.push(...f)}if(o.index)for(let h of o.index.array)i.push(h+a);else for(let h=0;h<c.count;h++)i.push(h+a)}let r=new rt;return r.setAttribute("position",new Xe(e,3)),r.setAttribute("normal",new Xe(t,3)),r.setAttribute("color",new Xe(n,3)),r.setIndex(i),r},ah=(s,e,t=.012,n=3)=>{let o=[],l=[],a=[];for(let h=0;h<n;h++)a.push([Qi()*s,Qi()*6.28]);let c=Qi()*9;for(let h=0;h<=22;h++){let f=h/22*s,p=Math.sin(f/s*4+c)*t,v=Math.sin(f/s*3+c*2)*t;for(let x=0;x<=9;x++){let g=x/9*6.2832,m=e*(1+.1*Math.sin(g*2+f*9+c)+(h===0||h===22?-.18:0));for(let[M,R]of a)m+=e*.3*Math.exp(-((f-M)**2)/6e-4-(Math.cos(g-R)<.3?9:0));o.push(p+Math.cos(g)*m,f,v+Math.sin(g)*m)}}for(let h=0;h<22;h++)for(let f=0;f<9;f++){let p=h*10+f;l.push(p,p+9+1,p+1,p+1,p+9+1,p+9+2)}let u=new rt;return u.setAttribute("position",new Xe(o,3)),u.setIndex(l),{g:u,c:(h,f,p,v)=>{let x=.75+.35*Math.sin(f*70+Math.atan2(p,h)*5)*.4+(Qi()-.5)*.22;return[.235*x,.135*x,.066*x]}}},Vf=(s,e=2,t=[.2,.205,.215])=>{let n=new js(1,e),i=n.attributes.position,r=(a,c,u)=>{let h=Math.sin(a*12.9+c*78.2+u*37.7)*43758.5;return h-Math.floor(h)};for(let a=0;a<i.count;a++){let c=i.getX(a),u=i.getY(a),h=i.getZ(a),f=1+(r(Math.round(c*6),Math.round(u*6),Math.round(h*6))-.5)*.16,p=s(c*f,u*f,h*f);i.setXYZ(a,...p)}let o=0,l=1;return{g:n,c:(a,c,u,h)=>(h%3===0&&(l=.72+Qi()*.62),t.map(f=>f*l))}},co=(s,e,t,n=0)=>{let i=[];for(let r=0;r<e;r++){let o=new Vo(t*(1+Qi()*.08),.0042,5,14);o.rotateX(Math.PI/2+(r%2?.22:-.22)),o.rotateY(Qi()*3),o.translate(0,s+r*.0085,n),i.push({g:o,c:()=>{let l=.8+Qi()*.4;return[.34*l,.245*l,.13*l]}})}return i};function fM(){let s={},e=new qt({vertexColors:!0,roughness:.82,side:Dt}),t=(n,i,r)=>{let o=new It(uM(i),e);o.castShadow=o.receiveShadow=!0,o.visible=!1,o.frustumCulled=!1,o.name="fer_"+n,s[n]={m:o,...r}};return t("machado",[ah(.8,.0165),Vf((n,i,r)=>{let o=r*.5+.5;return[n*.03*(1-Gf(r,.15,1)*.96),.715+i*(.036+.03*o*o),r*.088+.022]}),...co(.69,7,.024),...co(.672,3,.021)],{len:.8,peg:.13,mao:.52}),t("picareta",[ah(.86,.0175),Vf((n,i,r)=>{let o=Math.abs(r),l=1-Gf(o,.15,1)*.9;return[n*.026*l,.785+i*.03*l-r*r*.055,r*.235]},3),...co(.75,9,.028)],{len:.86,peg:.13,mao:.56}),t("lanca",[ah(1.72,.014,.01,5),Vf((n,i,r)=>{let o=i*.5+.5,l=Math.sin(Math.min(1,o*1.05)*Math.PI*.96+.12)*.9;return[n*.01*l+0,1.785+i*.105,r*.03*Math.max(.04,l)]},2,[.16,.155,.165]),...co(1.668,8,.018)],{len:1.88,peg:.78,mao:.95}),t("tocha",[ah(.56,.0165,.006,2),{g:new ko(.036,.027,.13,12,4).translate(0,.565,0),c:(n,i,r)=>{let o=.5+Qi()*.8;return[.04*o,.03*o,.022*o]}},...co(.51,4,.031),...co(.6,3,.036)],{len:.62,peg:.16,mao:.16}),s}function dM(){let e=new rt,t=new Float32Array(78);for(let r=0;r<78;r++)t[r]=Qi();e.setAttribute("position",new At(t,3));let n={uP:{value:Qt(0,0,0)},uT:{value:0},uH:{value:700},uV:{value:Qt(0,0,0)},tD:{value:null},uDR:{value:new Ne}},i=new Jn(e,new Gt({uniforms:n,transparent:!0,depthWrite:!1,blending:fs,vertexShader:"uniform vec3 uP,uV; uniform float uT,uH; varying float vL; varying float vS; void main(){ float l=fract(uT*(1.5+position.z*.8)+position.x*7.); vL=l; vS=position.y; vec3 p=uP+vec3((position.x-.5)*.055*(1.-l*.6)+sin(uT*9.+position.y*20.)*.014*l,l*.21,(position.z-.5)*.055*(1.-l*.6)+cos(uT*8.+position.x*20.)*.014*l)-uV*l*.10; vec4 v=viewMatrix*vec4(p,1.); gl_Position=projectionMatrix*v; gl_PointSize=clamp(uH*mix(.085,.018,l)*(.7+.5*position.y)/-v.z,1.,90.); }",fragmentShader:`uniform highp sampler2D tD; uniform vec2 uDR; varying float vL; varying float vS; void main(){ if(uDR.x>0.&&gl_FragCoord.z>textureLod(tD,gl_FragCoord.xy/uDR,0.).r) discard; float r=length(gl_PointCoord-.5); vec3 c=mix(vec3(3.2,1.7,.45),vec3(1.5,.28,.03),vL); gl_FragColor=vec4(c*smoothstep(.5,.05,r)*(1.-vL)*.42,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}));return i.frustumCulled=!1,i.renderOrder=8,i.visible=!1,i.userData.u=n,i}var Xf=class{constructor(e=180){this.n=e,this.k=0,this.P=new Float32Array(e*3).fill(-50),this.V=new Float32Array(e*3),this.C=new Float32Array(e*3),this.L=new Float32Array(e),this.S=new Float32Array(e);let t=new rt;t.setAttribute("position",new At(this.P,3)),t.setAttribute("color",new At(this.C,3)),t.setAttribute("tam",new At(this.S,1)),this.u={uH:{value:700}},this.m=new Jn(t,new Gt({uniforms:this.u,vertexShader:"attribute vec3 color; attribute float tam; uniform float uH; varying vec3 vC; void main(){ vC=color; vec4 v=viewMatrix*vec4(position,1.); gl_Position=projectionMatrix*v; gl_PointSize=tam<=0.?0.:clamp(uH*tam/-v.z,1.,24.); }",fragmentShader:`varying vec3 vC; void main(){ vec2 q=abs(gl_PointCoord-.5); if(q.x*1.6+q.y>.5) discard; gl_FragColor=vec4(vC,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`})),this.m.frustumCulled=!1,this.m.renderOrder=-1}solta(e,t,n,i,r=1,o=.022){for(let l=0;l<i;l++){let a=this.k=(this.k+1)%this.n,c=.5+Math.random()*.8;this.P.set([e.x,e.y,e.z],a*3),this.V.set([(t.x*.9+(Math.random()-.5)*1.8)*r,(.6+Math.random()*1.8)*r,(t.z*.9+(Math.random()-.5)*1.8)*r],a*3),this.C.set([n[0]*c,n[1]*c,n[2]*c],a*3),this.L[a]=1.2+Math.random(),this.S[a]=o*(.5+Math.random())}this.on=3}up(e,t){if(this.on>0){this.on-=e;for(let n=0;n<this.n;n++)if(this.L[n]>0){if(this.L[n]-=e,this.L[n]<=0){this.S[n]=0;continue}let i=t.y(this.P[n*3],this.P[n*3+2]);if(this.P[n*3+1]>i+.012){this.V[n*3+1]-=9*e;for(let r=0;r<3;r++)this.P[n*3+r]+=this.V[n*3+r]*e}else this.P[n*3+1]=i+.012}for(let n of["position","color","tam"])this.m.geometry.attributes[n].needsUpdate=!0}}},lh=[[0,[-.03,.1,1]],[.27,[-.05,.14,1]],[.4,[-.25,.25,.93]],[.49,[-.55,.2,.8]],[.57,[-.85,.1,.45]],[.645,[-.65,.38,-.62]],[.715,[-.35,.78,-.55]],[.785,[-.05,.62,-.8]],[.845,[0,.97,-.25]],[.9,[0,.75,.66]],[.945,[-.02,.22,.97]],[1,[-.03,.1,1]]].map(([s,e])=>[s,Qt(...e).normalize()]),pM=s=>{let e=0;for(;e<lh.length-2&&lh[e+1][0]<s;)e++;let[t,n]=lh[e],[i,r]=lh[e+1];return n.clone().lerp(r,Gf(s,t,i)).normalize()},mM=new ke,gM=(s,e)=>{let t=s.clone().normalize(),n=e.clone().addScaledVector(t,-e.dot(t)).normalize(),i=t.clone().cross(n);return new Wf().setFromRotationMatrix(mM.makeBasis(i,t,n))},hh=class{constructor(e){this.c=e,this.mod=fM();for(let t in this.mod)e.me.add(this.mod[t].m);this.fogo=dM(),this.las=new Xf,e.scene.add(this.fogo,this.las.m),this.sel="mao",this.uso=null,this.inv={madeira:0,pedra:0,carne:0};try{Object.assign(this.inv,JSON.parse(localStorage.getItem("ilha3d_inv")||"{}"))}catch{}this.queda=[],this.treme=0,this.brota=[],this.mostra()}troca(e){this.sel=e,this.uso=null;for(let t in this.mod)this.mod[t].m.visible=t===e;this.fogo.visible=e==="tocha"}ganha(e,t){this.inv[e]+=t;try{localStorage.setItem("ilha3d_inv",JSON.stringify(this.inv))}catch{}this.mostra("+"+t+" "+e)}mostra(e){let t=document.getElementById("inv");t&&(t.textContent=Object.entries(this.inv).filter(([,n])=>n).map(([n,i])=>n[0].toUpperCase()+n.slice(1)+" "+i).join("  \xB7  ")),e&&this.aviso(e)}aviso(e){let t=document.getElementById("av");t&&(t.textContent=e,t.style.opacity=1,clearTimeout(this.ta),this.ta=setTimeout(()=>{t.style.opacity=0},1500))}alvo(){let{P:e,arv:t,pedras:n,bichos:i}=this.c,r=e(),o=null,l=9,a=(c,u,h,f,p,v)=>{let x=Math.hypot(u-r.x,h-r.z)-f,g=Math.atan2(u-r.x,h-r.z),m=Math.abs(Math.atan2(Math.sin(g-r.a),Math.cos(g-r.a)));x<v&&m<(x<.9?2.2:1.25)&&x+m*.5<l&&(l=x+m*.5,o={o:c,x:u,z:h,r:f,tipo:p,a:g,d:x})};if(this.sel==="machado")for(let c of t)c.fora||a(c,c.x,c.z,this.rTronco(c),"arv",2.1);if(this.sel==="picareta")for(let c of n())for(let u of c.list)a(u,u.x,u.z,u.s*.85,"pedra",2);if(this.sel==="lanca")for(let c of i())c.vivo&&a(c,c.x,c.z,.3*c.s,"bicho",2.3);return o}rTronco(e){return Math.max(.03,.24*e.s*(e.s>1.15?1.1:1))}usa(){if(this.uso||this.c.P().swim)return;if(this.sel==="mao")return this.aviso("Escolha uma ferramenta");if(this.sel==="tocha"){this.uso={tipo:"tocha",u:0,dur:.9};return}let e=this.alvo();this.uso={tipo:this.sel==="lanca"?"lanca":"golpe",u:this.sel==="lanca"?0:.3,dur:this.sel==="lanca"?.85:1.78,a:e,bateu:0}}antes(e){let t=this.uso,n=this.c.P();if(!t)return;if(t.tipo!=="tocha"&&(n.v*=Math.exp(-e*12)),t.a){let r=Math.atan2(t.a.x-n.x,t.a.z-n.z),o=Math.atan2(Math.sin(r-n.a),Math.cos(r-n.a));n.a+=o*Math.min(1,e*7);let l=t.a.r+(t.tipo==="lanca"?1.45:1.13),a=Math.hypot(t.a.x-n.x,t.a.z-n.z),c=h0(a-l,-1.4*e,(t.tipo==="lanca"?0:1.1)*e);t.a.tipo!=="bicho"&&(n.x+=(t.a.x-n.x)/a*c,n.z+=(t.a.z-n.z)/a*c)}if(t.tipo!=="golpe")t.u+=e/t.dur;else{let r=t.u>.8&&t.u<.95?1:1.12;t.u+=e/t.dur*r}let i=t.tipo==="lanca"?.52:.955;!t.bateu&&t.u>=i&&(t.bateu=1,this.bate(t)),t.u>=(t.tipo==="golpe"?1.16:1)&&(this.uso=null,this.seg&&this.sel!=="tocha"&&this.usa())}bate(e){let{ter:t,balancaArv:n,tira:i,anel:r}=this.c,o=this.c.P(),l=Math.sin(o.a),a=Math.cos(o.a),c=e.a,u=o.y+.95;if(!c)return;let h=c.x-l*c.r,f=c.z-a*c.r,p=Qt(h,u,f),v=Qt(-l,0,-a);if(c.tipo==="arv"){let x=c.o;if(x.fora)return;x.vida=(x.vida??{Muda:1,Jovem:3,Adulta:6,Antiga:9}[this.c.NIVEL(x.id)])-1,this.las.solta(p,v,[.62,.44,.24],14+x.s*8|0,1),this.las.solta(p,v,[.16,.11,.07],6,.8),this.treme=Math.max(this.treme,.25),n(x),this.corte(x,c,u),x.vida<=0&&this.derruba(x,l,a)}else if(c.tipo==="pedra"){let x=c.o;x.vida=(x.vida??3+x.s*5|0)-1,p.y=t.y(h,f)+x.s*.55,this.las.solta(p,v,[.3,.29,.27],16,1.15,.02),this.las.solta(p,Qt(0,1,0),[1.6,1.2,.6],4,1.6,.01),this.treme=.3,x.vida<=0&&(this.las.solta(p,v,[.26,.25,.23],40,1.3,.05),i(x),this.ganha("pedra",2+x.s*5|0))}else{let x=c.o;if(Math.hypot(x.x-o.x,x.z-o.z)>2.9)return;this.las.solta(Qt(x.x,x.y+.55*x.s,x.z),v,[.3,.02,.02],7,.6,.014),this.c.fere(x)}}corte(e,t,n){let i=this.c.P();if(!e.talho){let l=new $s(1,14,10),a=e.talho=new It(l,this.mt||=new qt({color:12159573,roughness:.9}));a.position.set(t.x-Math.sin(i.a)*t.r*.93,n,t.z-Math.cos(i.a)*t.r*.93),a.rotation.y=i.a,a.renderOrder=-2,e.gol=0,this.c.scene.add(a)}e.gol++;let r=Math.min(1,.35+e.gol*.13),o=t.r;e.talho.scale.set(o*.85*r,.035+.055*r*Math.min(1,e.s),o*.13*r+.004)}derruba(e,t,n){let{scene:i,tiraArv:r,toco:o}=this.c,l=e.S;r(e),e.talho&&(i.remove(e.talho),e.talho=null);let a=l.lod[0].map(c=>{let u=new Fn(c.geometry,c.material,1);return u.setMatrixAt(0,e.m),u.setColorAt(0,new Fe(1,1,1)),u.castShadow=u.receiveShadow=!0,u.frustumCulled=!1,u.renderOrder=-2,i.add(u),u});this.queda.push({e,o:a,a:.02,v:.1,dx:t+(Math.random()-.5)*.35,dz:n+(Math.random()-.5)*.35,t:0,chao:0,m0:e.m.clone(),h:Math.min(.5,.5*e.s)}),o(e)}quedas(e){for(let t of this.queda){t.t+=e;let{e:n}=t,i=Math.hypot(t.dx,t.dz),r=Qt(t.dz/i,0,-t.dx/i),o=10*n.s;if(!t.chao){t.v+=2.6/Math.max(1.2,Math.sqrt(o))*Math.sin(Math.max(.06,t.a))*2.4*e,t.a+=t.v*e;let h=Math.PI/2-.03-Math.atan2(this.c.ter.y(n.x+t.dx/i*o*.7,n.z+t.dz/i*o*.7)-this.c.ter.y(n.x,n.z),o*.7);if(t.a>=h)if(t.a=h,t.v*=-.16,(Math.abs(t.v)<.1||t.q>1)&&(t.chao=t.t,t.v=0),t.q)t.q++;else{t.q=1,this.treme=1.1*Math.min(1,n.s+.2);for(let p=1;p<9;p++){let v=n.x+t.dx/i*o*p/9,x=n.z+t.dz/i*o*p/9;this.las.solta(Qt(v,this.c.ter.y(v,x)+.3,x),Qt(0,1,0),[.1,.19,.04],9,1.3,.05)}this.c.reassa();let f=this.c.NIVEL(n.id);this.ganha("madeira",{Muda:1,Jovem:3,Adulta:8,Antiga:14}[f])}}let l=t.chao?h0((t.t-t.chao-9)/3,0,1):0,a=new Wf().setFromAxisAngle(r,t.a),c=Qt(n.x,this.c.ter.y(n.x,n.z)+t.h*(1-l),n.z),u=new ke().makeTranslation(c.x,c.y-l*.8,c.z).multiply(new ke().makeRotationFromQuaternion(a)).multiply(new ke().makeScale(1-l*.15,1-l*.15,1-l*.15)).multiply(new ke().makeTranslation(-c.x,-(this.c.ter.y(n.x,n.z)+t.h*.25),-c.z)).multiply(t.m0);t.o.forEach(h=>{h.setMatrixAt(0,u),h.instanceMatrix.needsUpdate=!0}),l>=1&&(t.o.forEach(h=>{this.c.scene.remove(h),h.dispose()}),t.fim=1)}this.queda=this.queda.filter(t=>!t.fim)}mao(e,t){let{me:n,P:i,cam:r}=this.c,o=i().an,l=o.r,a=this.mod[this.sel],c=this.uso;if(this.las.up(e,this.c.ter),this.quedas(e),this.treme*=Math.exp(-e*6),!a)return;if(a.m.visible=!i().swim,this.fogo.visible=this.sel==="tocha"&&a.m.visible,!a.m.visible){this.c.U.uTo.value.w=0;return}let u=w=>l.b["hand"+w].w.clone().add(Qt(w==="R"?-.035:.035,-.055,.055).applyQuaternion(l.b["hand"+w].q)),h=u("R"),f,p,v,x;this.fq===void 0&&(this.fq={});let g=this.fq[this.sel]||={machado:Qt(-.1,-.42,.9),picareta:Qt(-.1,-.42,.9),lanca:Qt(-.04,.97,.22),tocha:Qt(0,.9,.35)}[this.sel],m=l.b.handR.q,M=this.h0||=new Wf().copy(o.q0R||m),R=m.clone().multiply(M.clone().invert());f=g.clone().applyQuaternion(R),p=Qt(0,-1,.1).applyQuaternion(R),v=h,x=a.mao,this.sel==="tocha"&&(f=Qt(-.05,1,.2).normalize(),p=Qt(0,0,1),x=a.peg);let _=c&&c.tipo==="golpe"||c&&c.tipo==="lanca"?o.uw:0;if(this.k=(this.k||0)+((_>.01?_:0)-(this.k||0))*Math.min(1,e*16),_=this.k,_>.01)if(this.sel==="lanca")f.lerp(Qt(.02,-.06,1),_).normalize(),p=Qt(0,-1,0),v=h,x=ch.lerp(x,.55,_);else{let w=u("L"),d=pM(Math.min(1,this.uu??0));this.sel==="picareta"&&d.applyAxisAngle(Qt(1,0,0),.42),f=f.lerp(d,_).normalize(),p=p.lerp(Qt(1,0,0).cross(f),_),v=h.clone().lerp(h.clone().add(w).multiplyScalar(.5),_),x=ch.lerp(x,a.peg,_)}c&&c.tipo==="golpe"&&(this.uu=c.u),a.m.quaternion.copy(gM(f,p)),a.m.position.copy(v).addScaledVector(f,-x);let T=this.c.U;if(this.sel==="tocha"){let w=v.clone().addScaledVector(f,a.len-x-.02).applyMatrix4(n.matrixWorld.compose(n.position,n.quaternion,n.scale)),d=this.fogo.userData.u;d.uP.value.copy(w),d.uT.value=t,d.uV.value.set(Math.sin(i().a)*i().v*.3,0,Math.cos(i().a)*i().v*.3),T.uTo.value.set(w.x,w.y+.1,w.z,(1.7-1.35*T.uSol2.value.w)*(.85+.1*Math.sin(t*17)+.08*Math.sin(t*29.3)))}else T.uTo.value.w=0}};var fh=ct,vM="directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ]",Yf=fh.lights_fragment_begin.split(`
`),d0=Yf.findIndex(s=>s.includes(vM));d0>0?(Yf.splice(d0+1,0,"#ifdef LUZ","directLight.color *= luzExtra();","#endif"),fh.lights_fragment_begin=Yf.join(`
`)):console.error("luz: three mudou");{let s=fh.shadowmap_pars_fragment,e=s.indexOf("float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;"),t=s.indexOf(") * 0.2;",e);e>0&&t>0?fh.shadowmap_pars_fragment=s.slice(0,e)+`
#ifdef LUZV
shadow=texture(shadowMap,shadowCoord.xyz);
#else
float phi=interleavedGradientNoise(gl_FragCoord.xy)*PI2; vec2 q=vec2(cos(phi),sin(phi))*radius,w=vec2(-q.y,q.x); shadow=(texture(shadowMap,vec3(shadowCoord.xy+q*.9,shadowCoord.z))+texture(shadowMap,vec3(shadowCoord.xy-q*.45,shadowCoord.z))+texture(shadowMap,vec3(shadowCoord.xy+w*.7,shadowCoord.z))+texture(shadowMap,vec3(shadowCoord.xy-w*.8,shadowCoord.z)))*.25;
#endif
`+s.slice(t+8):console.error("sombra: three mudou")}var Si={tFS:{value:null},mFS:{value:new ke},uShC:{value:new nt(0,0,30,0)},tFN:{value:null},uLT:{value:0},uFS:{value:0},uCloud:{value:1},uTo:{value:new nt(0,0,0,0)}},p0=`uniform highp sampler2DShadow tFS; uniform mat4 mFS; uniform float uFS;
float longe(vec3 wp){ vec4 c=mFS*vec4(wp+vec3(.18,.14,.13),1.); vec3 q=c.xyz/c.w; if(uFS<.5||q.x<0.||q.x>1.||q.y<0.||q.y>1.) return 1.; `,xM=`
#ifdef LUZ
uniform sampler2D tFN; uniform float uLT,uCloud; varying float vNu;
#ifdef LUZV
uniform vec4 uShC; varying float vFx; ${p0} return texture(tFS,q); }
#endif
#endif
`,AM=`
#ifdef LUZ
{ vec3 wq=cameraPosition+mvPosition.xyz*mat3(viewMatrix); vec2 q=wq.xz*.0030+uLT*vec2(.0022,.0013); float a=textureLod(tFN,q,1.).r*.84+textureLod(tFN,q*3.7+.31,1.).g*.16; vNu=mix(1.,mix(1.,.42,smoothstep(.585,.70,a)),uCloud);
#ifdef LUZV
float d=distance(wq.xz,uShC.xy)/uShC.z; vFx=d<.72?1.:mix(1.,longe(wq),smoothstep(.72,.96,d));
#endif
}
#endif
#include <fog_vertex>`,yM=`
#ifdef LUZ
varying float vNu;
#ifdef LUZV
varying float vFx; float luzExtra(){ return vNu*vFx; }
#else
uniform vec4 uShC; ${p0} vec2 e=vec2(.00022,0.); return texture(tFS,vec3(q.xy+e.xy,q.z))*.25+texture(tFS,vec3(q.xy-e.xy,q.z))*.25+texture(tFS,vec3(q.xy+e.yx,q.z))*.25+texture(tFS,vec3(q.xy-e.yx,q.z))*.25; }
float luzExtra(){ vec3 wp=cameraPosition-vViewPosition*mat3(viewMatrix); float d=distance(wp.xz,uShC.xy)/uShC.z; return d<.72?vNu:vNu*mix(1.,longe(wp),smoothstep(.72,.96,d)); }
#endif
#endif
`;function li(s,e={}){let t=s.onBeforeCompile,n=s.customProgramCacheKey?s.customProgramCacheKey():"";return s.defines={...s.defines||{},LUZ:""},e.v&&(s.defines.LUZV=""),e.longe&&(s.defines.LONGE=""),s.onBeforeCompile=(i,r)=>{t&&t(i,r),Object.assign(i.uniforms,Si),i.fragmentShader=i.fragmentShader.replace("void main() {",`uniform vec4 uTo;
`+yM+`
void main() {`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
if(uTo.w>0.){ vec3 tl=uTo.xyz-(cameraPosition-vViewPosition*mat3(viewMatrix)); float t2=dot(tl,tl); if(t2<90.) reflectedLight.directDiffuse+=diffuseColor.rgb*vec3(1.,.50,.17)*uTo.w*(.35+.65*max(dot((vec4(normal,0.)*viewMatrix).xyz,normalize(tl)),0.))/(1.+t2*.55)*smoothstep(90.,30.,t2); }`),i.vertexShader=i.vertexShader.replace("void main() {",xM+`
void main() {`).replace("#include <fog_vertex>",AM)},s.customProgramCacheKey=()=>n+"L"+(e.v||0)+(e.longe||0),s}var Qf=null;function qf(s,e,t,n,i){let r=new cs(16777215,1);r.castShadow=!0,r.shadow.mapSize.set(n,n);let o=r.shadow.camera;Object.assign(o,{left:-150,right:150,top:112,bottom:-112,near:1,far:420}),o.updateProjectionMatrix(),r.shadow.normalBias=0,r.position.set(120,0,75).addScaledVector(t,210),r.target.position.set(120,0,75),r.updateMatrixWorld(),r.target.updateMatrixWorld();let l=s.shadowMap.render;s.shadowMap.render=function(a,c,u){s.shadowMap.render=l;let h=i(),f=s.shadowMap.autoUpdate,p=s.shadowMap.needsUpdate;s.shadowMap.autoUpdate=!0,l.call(s.shadowMap,[r],c,u),h(),s.shadowMap.autoUpdate=f,s.shadowMap.needsUpdate=p,Si.tFS.value=r.shadow.map.depthTexture||r.shadow.map.texture,Si.mFS.value.copy(r.shadow.matrix),Si.uFS.value=1,Qf&&Qf.dispose(),Qf=r.shadow,l.call(s.shadowMap,a,c,u)}}var MM="varying vec2 vU; void main(){ vU=uv; gl_Position=vec4(position.xy,0.,1.); }",_M={type:Kt,generateMipmaps:!1},wM={type:na,format:ia,generateMipmaps:!1},Jf=new rt;Jf.setAttribute("position",new Xe([-1,-1,0,3,-1,0,-1,3,0],3));Jf.setAttribute("uv",new Xe([0,0,2,0,0,2],2));var dh=class{constructor(e){this.R=e,this.H=e.extensions.has("EXT_color_buffer_float")?wM:_M,this.cam=new ls(-1,1,1,-1,0,1),this.sc=new qs,this.sc.matrixWorldAutoUpdate=!1,this.q=new It(Jf),this.q.frustumCulled=!1,this.sc.add(this.q);let t=(i,r,o={})=>new Gt({vertexShader:MM,fragmentShader:"precision highp float; varying vec2 vU; "+i,uniforms:r,depthTest:!1,depthWrite:!1,toneMapped:!1,...o}),n=()=>({value:null});this.blit=t("uniform sampler2D tC; void main(){ gl_FragColor=vec4(texture2D(tC,vU).rgb,1.); }",{tC:n()}),this.down=t("uniform sampler2D tC; uniform vec2 uP; uniform float uK; vec3 g(vec2 o){ return min(texture2D(tC,vU+o*uP).rgb,vec3(24.)); } void main(){ vec3 c=(g(vec2(-1.,-1.))+g(vec2(1.,-1.))+g(vec2(-1.,1.))+g(vec2(1.,1.)))*.25; if(uK>0.){ float l=max(c.r,max(c.g,c.b)); c*=max(0.,l-uK)/max(l,1e-3); } gl_FragColor=vec4(c,1.); }",{tC:n(),uP:{value:new Ne},uK:{value:0}}),this.up=t("uniform sampler2D tC; uniform vec2 uP; void main(){ vec3 c=texture2D(tC,vU).rgb*4.; c+=(texture2D(tC,vU+vec2(uP.x,0.)).rgb+texture2D(tC,vU-vec2(uP.x,0.)).rgb+texture2D(tC,vU+vec2(0.,uP.y)).rgb+texture2D(tC,vU-vec2(0.,uP.y)).rgb)*2.; c+=texture2D(tC,vU+uP).rgb+texture2D(tC,vU-uP).rgb+texture2D(tC,vU+vec2(uP.x,-uP.y)).rgb+texture2D(tC,vU+vec2(-uP.x,uP.y)).rgb; gl_FragColor=vec4(c/16.,1.); }",{tC:n(),uP:{value:new Ne}},{blending:fs}),this.ray=t("uniform sampler2D tC; uniform highp sampler2D tD; uniform vec2 uS; uniform float uI; float ih(vec2 p){ return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715)))); } void main(){ vec2 d=(uS-vU)/16.; float ln=length(uS-vU); vec2 p=vU+d*ih(gl_FragCoord.xy); float w=1.; vec3 c=vec3(0.); for(int i=0;i<14;i++){ if(p.x>0.&&p.x<1.&&p.y>0.&&p.y<1.){ float z=texture2D(tD,p).r; if(z>.99999){ vec3 q=min(texture2D(tC,p).rgb,vec3(6.)); c+=q*w*smoothstep(.55,1.4,dot(q,vec3(.33))); } } p+=d; w*=.915; } gl_FragColor=vec4(c/14.*uI*exp(-ln*1.4),1.); }",{tC:n(),tD:n(),uS:{value:new Ne},uI:{value:0}}),this.fin=t(`uniform sampler2D tC,tB,tR; uniform float uB,uE,uT; uniform vec2 uP;
vec3 aces(vec3 x){ mat3 a=mat3(.59719,.07600,.02840,.35458,.90834,.13383,.04823,.01566,.83777),b=mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602); x=a*x; x=(x*(x+.0245786)-.000090537)/(x*(.983729*x+.4329510)+.238081); return clamp(b*x,0.,1.); }
void main(){ vec3 m=texture2D(tC,vU).rgb,c=m; vec3 n=(texture2D(tC,vU+vec2(uP.x,0.)).rgb+texture2D(tC,vU-vec2(uP.x,0.)).rgb+texture2D(tC,vU+vec2(0.,uP.y)).rgb+texture2D(tC,vU-vec2(0.,uP.y)).rgb)*.25; vec3 dl=m-n; c+=clamp(dl,-.08*(m+.1),.08*(m+.1))*.9;   /* nitidez leve */
 c+=texture2D(tB,vU).rgb*uB+texture2D(tR,vU).rgb*vec3(1.,.90,.70); c=aces(c*uE*1.6667*.72);
 float l=dot(c,vec3(.2126,.7152,.0722)); c=mix(vec3(l),c,1.12); c=mix(c,c*c*(3.-2.*c),.22); c*=mix(vec3(.965,.99,1.05),vec3(1.035,1.0,.955),smoothstep(.08,.75,l));
 vec2 q=vU-.5; c*=1.-dot(q,q)*.34; c=mix(c*12.92,1.055*pow(max(c,vec3(1e-5)),vec3(1./2.4))-.055,step(.0031308,c)); c+=(fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))-.5)/255.; gl_FragColor=vec4(c,1.); }`,{tC:n(),tB:n(),tR:n(),uB:{value:.11},uE:{value:1},uT:{value:0},uP:{value:new Ne}}),this.black=new Nn(new Uint8Array([0,0,0,255]),1,1),this.black.needsUpdate=!0}size(e,t,n){this.free();let i=this.H;this.w=e,this.h=t;let r=()=>{let a=new Ai(e,t,jn);return a.minFilter=a.magFilter=Bt,a};this.A=new en(e,t,{...i,samples:n,depthTexture:r()}),this.B=new en(e,t,{...i,depthBuffer:!1}),this.L=[];let o=e,l=t;for(let a=0;a<5;a++)o=Math.max(2,o>>1),l=Math.max(2,l>>1),this.L.push(new en(o,l,{...i,depthBuffer:!1}));this.rr=new en(e>>2,t>>2,{...i,depthBuffer:!1})}free(){for(let e of[this.A,this.B,this.rr,...this.L||[]])e&&(e.depthTexture&&e.depthTexture.dispose(),e.dispose());this.A=null}pass(e,t){this.q.material=e,this.R.setRenderTarget(t),this.R.render(this.sc,this.cam)}copy(){let e=this.blit.uniforms;e.tC.value=this.A.texture,this.R.autoClear=!1,this.pass(this.blit,this.B)}finish(e,t,n){let i=this.R,r=i.autoClear;i.autoClear=!1;let o=this.down.uniforms,l=this.L,a=this.B,c=this.w,u=this.h;for(let p=0;p<5;p++)o.tC.value=a.texture,o.uP.value.set(1/c,1/u),o.uK.value=p?0:1.05,this.pass(this.down,l[p]),a=l[p],c=a.width,u=a.height;let h=this.up.uniforms;for(let p=4;p>0;p--)h.tC.value=l[p].texture,h.uP.value.set(1/l[p].width,1/l[p].height),this.pass(this.up,l[p-1]);let f=this.fin.uniforms;if(t>.01){let p=this.ray.uniforms;p.tC.value=this.B.texture,p.tD.value=this.A.depthTexture,p.uS.value.copy(e),p.uI.value=t,this.pass(this.ray,this.rr),f.tR.value=this.rr.texture}else f.tR.value=this.black;f.tC.value=this.B.texture,f.tB.value=l[0].texture,f.uE.value=n,f.uP.value.set(1/this.w,1/this.h),this.pass(this.fin,null),i.autoClear=r}};var wa=(s,e)=>new Xe(s,e),ho=77,it=()=>(ho=ho*16807%2147483647)/2147483647,ci=Math.PI*2,fr=class{constructor(){this.p=[],this.n=[],this.c=[],this.i=[]}v(e,t,n,i,r,o,l){let a=Math.hypot(i,r,o)||1;return this.p.push(e,t,n),this.n.push(i/a,r/a,o/a),this.c.push(l[0],l[1],l[2],1),this.p.length/3-1}blade(e,t,n,i,r,o,l,a,c=4){let u=Math.cos(r),h=Math.sin(r),f=null;for(let p=0;p<=c;p++){let v=p/c,x=o*v*v,g=n*(v-.18*o/n*v*v*v),m=i*(1-Math.pow(v,2.2))+8e-4,M=l.map((d,y)=>d+(a[y]-d)*v),R=e+u*x,_=t+h*x,T=this.v(R-h*m,g,_+u*m,u*.5-h*.6,.7,h*.5+u*.6,M),w=this.v(R+h*m,g,_-u*m,u*.5+h*.6,.7,h*.5-u*.6,M);f&&this.i.push(f[0],T,f[1],f[1],T,w),f=[T,w]}}tube(e,t,n,i){let r=null;for(let o=0;o<e.length;o++){let l=this.p.length/3;for(let a=0;a<n;a++){let c=a/n*ci;this.v(e[o][0]+Math.cos(c)*t[o],e[o][1],e[o][2]+Math.sin(c)*t[o],Math.cos(c),.15,Math.sin(c),i[o])}if(r!==null)for(let a=0;a<n;a++){let c=r+a,u=r+(a+1)%n;this.i.push(c,c+n,u,u,c+n,u+n)}r=l}}geo(){let e=new rt;return e.setAttribute("position",wa(this.p,3)),e.setAttribute("normal",wa(this.n,3)),e.setAttribute("color",wa(this.c,4)),e.setIndex(this.i),e}};function Kf(s){ho=s;let e=new fr;for(let t=0;t<44;t++){let n=it()*ci,i=Math.sqrt(it())*.42,r=.55+it()*1.15;e.blade(Math.cos(n)*i,Math.sin(n)*i,r,.008+it()*.007,n+it()*2.2-.6,.12+it()*it()*.95,[.045,.06,.018],[.24,.29,.085].map(o=>o*(.8+it()*.5)),4)}for(let t=0;t<5;t++){let n=it()*ci,i=it()*.2,r=Math.cos(n)*i,o=Math.sin(n)*i,l=1.35+it()*.5,a=(it()-.5)*.16,c=[.12,.15,.05],u=[.12,.055,.022],h=f=>[r+a*f*f,l*f,o+a*.6*f*f];e.tube([h(0),h(.5),h(.8),h(.81),h(.93),h(.94),h(1)],[.005,.0045,.004,.0115,.0115,.003,.001],6,[c,c,c,u,u,c,[.3,.25,.12]])}return e.geo()}function Zf(s){ho=s;let e=new fr;for(let t=0;t<30;t++){let n=it()*ci,i=Math.sqrt(it())*.16,r=.45+it()*.55;e.blade(Math.cos(n)*i,Math.sin(n)*i,r,.0045+it()*.003,n+it()-.5,.1+it()*.34,[.04,.055,.014],(it()<.35?[.42,.33,.14]:[.19,.235,.06]).map(o=>o*(.8+it()*.5)),3)}for(let t=0;t<7;t++){let n=it()*ci,i=it()*.1,r=Math.cos(n)*i,o=Math.sin(n)*i,l=.85+it()*.35,a=.1+it()*.16,c=[.3,.27,.11],u=h=>[r+Math.cos(n)*a*h*h,l*h,o+Math.sin(n)*a*h*h];e.tube([u(0),u(.72),u(.74),u(.86),u(1)],[.0022,.0018,.006,.007,8e-4],4,[c,c,[.42,.32,.15],[.46,.36,.18],[.4,.3,.15]])}return e.geo()}function gh(s,e,t,n=7){ho=s;let i=new fr;for(let r=0;r<9;r++){let o=it()*ci,l=it()*.13;i.blade(Math.cos(o)*l,Math.sin(o)*l,.1+it()*.1,.008,o,.08,[.04,.07,.02],[.11,.18,.04],2)}for(let r=0;r<n;r++){let o=it()*ci,l=Math.sqrt(it())*.16,a=Math.cos(o)*l,c=Math.sin(o)*l,u=.2+it()*.22,h=Math.cos(o)*.05,f=Math.sin(o)*.05,p=[.08,.13,.035];i.tube([[a,0,c],[a+h*.3,u*.55,c+f*.3],[a+h,u,c+f]],[.0022,.0019,.0017],4,[p,p,p]);let v=a+h,x=c+f,g=9,m=.022+it()*.01,M=h*5,R=f*5,_=.15+it()*.5,T=i.v(v,u+.006,x,M,1,R,t);for(let d=0;d<g;d++){let y=d/g*ci,I=ci/g*.46,P=.8+it()*.3,L=e.map(X=>X*(.78+it()*.35)),H=(X,K)=>u-K*(M*Math.cos(X)+R*Math.sin(X))*.7+K*_,D=(X,K,ce)=>i.v(v+Math.cos(X)*K,H(X,K),x+Math.sin(X)*K,M+Math.cos(X)*-.25,1,R+Math.sin(X)*-.25,L.map(pe=>pe*ce)),U=D(y-I*.5,m*.22,.6),z=D(y+I*.5,m*.22,.6),W=D(y-I,m*.72*P,1),G=D(y+I,m*.72*P,1),ie=D(y,m*P,1.05);i.i.push(U,W,z,z,W,G,W,ie,G)}let w=i.p.length/3;for(let d=0;d<6;d++){let y=d/6*ci;i.v(v+Math.cos(y)*m*.27,u+.003,x+Math.sin(y)*m*.27,Math.cos(y),.8,Math.sin(y),t.map(I=>I*.7))}for(let d=0;d<6;d++)i.i.push(T,w+(d+1)%6,w+d)}return i.geo()}function m0(s){ho=s;let e=new js(1,2),t=e.attributes.position,n=new Map;for(let r=0;r<t.count;r++){let o=[t.getX(r),t.getY(r),t.getZ(r)].map(a=>a.toFixed(3)).join();n.has(o)||n.set(o,.92+it()*.11);let l=n.get(o);t.setXYZ(r,t.getX(r)*l,t.getY(r)*l*.55,t.getZ(r)*l*.78)}let i=e.attributes.normal;for(let r=0;r<t.count;r++){let o=t.getX(r),l=t.getY(r)/.3,a=t.getZ(r)/.61,c=Math.hypot(o,l,a);i.setXYZ(r,o/c,l/c,a/c)}return e.setAttribute("color",wa(new Array(t.count*4).fill(1),4)),e}function g0(){let s=new fr,e=11,t=5;for(let n=0;n<=t;n++)for(let i=0;i<e;i++){let r=(i/(e-1)-.5)*2.3,o=n/t,l=1+.06*(i%2?1:-1)*o,a=[.8,.66,.55].map((c,u)=>c*(.82+.25*(i%2))*(u?1-.12*o:1));s.v(Math.sin(r)*o*l,Math.sin(o*2.6)*.34,Math.cos(r)*o*l-.4,Math.sin(r)*.5,1,Math.cos(r)*.5,a)}for(let n=0;n<t;n++)for(let i=0;i<e-1;i++){let r=n*e+i;s.i.push(r,r+e,r+1,r+1,r+e,r+e+1)}return s.geo()}function v0(){let s=new is(1,1,2,2);s.rotateX(-Math.PI/2);let e=s.attributes.position;for(let t=0;t<e.count;t++)e.setY(t,.02+.09*Math.abs(e.getX(t))+.05*e.getZ(t)*e.getX(t));return s.computeVertexNormals(),s.setAttribute("color",wa(new Array(e.count*4).fill(1),4)),s}function x0(s,e){let t=new fr,n=[.8,.8,.79],i=[.42,.44,.47],r=[.05,.05,.055],o=[.85,.5,.1];t.tube([[0,0,.23],[0,.004,.2],[0,.012,.13],[0,0,.03],[0,-.004,-.1],[0,0,-.2],[0,.004,-.29]].map(f=>f),[.003,.02,.032,.048,.042,.02,.004],8,[o,o,n,n,n,n,n]);{t.p.length=t.n.length=t.c.length=t.i.length=0;let f=[.25,.215,.19,.14,.04,-.1,-.2,-.3],p=[.002,.007,.024,.034,.05,.043,.02,.012],v=[o,o,n,n,n,n,n,n],x=null;for(let g=0;g<f.length;g++){let m=t.p.length/3;for(let M=0;M<8;M++){let R=M/8*ci;t.v(Math.cos(R)*p[g]*(g===7?3.4:1),Math.sin(R)*p[g]*(g===7?.3:.9)+(g<4?.008:0),f[g],Math.cos(R),Math.sin(R),0,v[g])}if(x!==null)for(let M=0;M<8;M++){let R=x+M,_=x+(M+1)%8;t.i.push(R,_,R+8,_,_+8,R+8)}x=m}}for(let f of[1,-1]){let p=[.03,.16,.32,.46,.6,.7],v=[.075,.085,.06,.015,-.05,-.115],x=[-.085,-.075,-.065,-.075,-.1,-.135],g=t.p.length/3;p.forEach((m,M)=>{let R=M>4?r:i;t.v(m*f,.02,v[M],0,1,0,R),t.v(m*f,.016,x[M],0,1,0,M>3?r:n)});for(let m=0;m<5;m++){let M=g+m*2;t.i.push(M,M+2,M+1,M+1,M+2,M+3)}}let l=t.geo(),a=new qt({vertexColors:!0,roughness:.8,side:Dt,envMapIntensity:.9});l.setAttribute("fa",new xn(new Float32Array(s*2),2)),a.onBeforeCompile=f=>{f.vertexShader=f.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 fa;`).replace("#include <begin_vertex>","vec3 transformed=position; { float x=abs(position.x),sg=sign(position.x); if(x>.028){ float a1=fa.x*.95+.12,a2=-fa.x*.55-.20+fa.y; float l1=min(x,.32),l2=max(0.,x-.32); transformed.x=sg*(cos(a1)*l1+cos(a1+a2)*l2); transformed.y=position.y+sin(a1)*l1+sin(a1+a2)*l2; } }")};let c=new Fn(l,a,s);c.frustumCulled=!1,c.castShadow=!1;let u=[];for(let f=0;f<s;f++)u.push({cx:34+it()*70,cz:20+it()*110,R:10+it()*16,h:9+it()*10,w:(.24+it()*.16)*(it()<.5?1:-1),p:it()*6.28,f:it()*9});let h=new Vt;return h.rotation.order="YXZ",{m:c,up(f){u.forEach((p,v)=>{let x=p.p+f*p.w,g=p.cx+Math.cos(x)*p.R+Math.sin(f*.05+v)*14,m=p.cz+Math.sin(x)*p.R,M=p.h+Math.sin(f*.21+p.f)*2.2;h.position.set(g,M,m),h.rotation.set(-Math.cos(f*.21+p.f)*.06,Math.atan2(-Math.sin(x)*Math.sign(p.w),Math.cos(x)*Math.sign(p.w)),-Math.sign(p.w)*-.32),h.scale.setScalar(1.15),h.updateMatrix(),c.setMatrixAt(v,h.matrix);let R=Math.sin(f*.33+p.f*2),_=Wt.smoothstep(R,.1,.5),T=f*11+p.f;c.geometry.attributes.fa.setXY(v,Math.sin(T)*.62*_+.05,-Math.max(0,Math.cos(T))*.55*_)}),c.instanceMatrix.needsUpdate=!0,c.geometry.attributes.fa.needsUpdate=!0}}}function A0(s,e,t){let n=new us,i=new is(.085,.085,1,2);n.index=i.index,n.setAttribute("position",i.attributes.position),n.setAttribute("normal",i.attributes.normal),n.setAttribute("uv",i.attributes.uv);let r=new Float32Array(t*4);for(let c=0;c<t*4;c++)r[c]=it();n.setAttribute("sd",new xn(r,4)),n.instanceCount=t;let o={uC:{value:new F}},l=new Kn({map:e,alphaTest:.4,side:Dt});l.onBeforeCompile=c=>{Object.assign(c.uniforms,s,o),c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
${Wi}
attribute vec4 sd; uniform float uT; uniform vec3 uC; uniform sampler2D tS; varying vec3 vFc;`).replace("#include <begin_vertex>","float ti=uT*(.045+.035*sd.w)+sd.z*7.; float cy=floor(ti),fr=ti-cy; vec2 h=fract(sin(vec2(cy*12.98+sd.x*78.2,cy*39.3+sd.y*11.1))*43758.5); vec2 q=uC.xz+(fract((sd.xy+h)-uC.xz/34.)-.5)*34.; vec2 gp=q+vec2(.86,.5)*fr*3.6+vec2(sin(uT*1.4+sd.w*40.),cos(uT*1.1+sd.z*40.))*.45; float sh=texture2D(tS,(gp-uMap.xy)*uMap.zw+uHalf).r; float gy=ter(gp).r; float a=uT*(1.6+sd.x*2.)+sd.w*30.,b=uT*(2.3+sd.y*1.5)+sd.z*20.; mat3 rm=mat3(cos(a),0.,-sin(a),0.,1.,0.,sin(a),0.,cos(a))*mat3(1.,0.,0.,0.,cos(b),sin(b),0.,-sin(b),cos(b)); vec3 transformed=rm*position*step(sh,.93)*step(.05,gy)*(.7+sd.w*.6)+vec3(gp.x,gy+mix(6.5,.02,fr),gp.y); vFc=mix(vec3(1.5,.95,.35),vec3(1.1,1.2,.6),step(.5,sd.x));"),c.fragmentShader=c.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vFc;`).replace("#include <map_fragment>",`#include <map_fragment>
diffuseColor.rgb*=vFc;`)};let a=new It(n,l);return a.frustumCulled=!1,a.receiveShadow=!1,a.userData.u=o,a}function y0(s,e){let t=new rt,n=new Float32Array(e*3);for(let l=0;l<e*3;l++)n[l]=it();t.setAttribute("position",new At(n,3));let i={...s,uC:{value:new F},uH:{value:700},tD:{value:null},uDR:{value:new Ne}},r=new Gt({uniforms:i,transparent:!0,depthWrite:!1,blending:fs,vertexShader:`${Wi}
uniform sampler2D tS; uniform float uT,uH; uniform vec3 uC; varying float vA; void main(){ vec3 p=position; vec3 w=uC+(fract(p+vec3(uT*.012,uT*.004*(p.x-.5),uT*.009)-uC/vec3(16.,5.,16.))-.5)*vec3(16.,5.,16.); w.x+=sin(uT*.7+p.y*40.)*.2; w.y+=sin(uT*.5+p.z*50.)*.15; float d=distance(w,cameraPosition); vA=smoothstep(8.,3.,d)*smoothstep(.5,1.6,d)*(.35+.65*sin(uT*1.3+p.x*90.)); vA*=mix(.25,1.,1.-texture2D(tS,(w.xz-uMap.xy)*uMap.zw+uHalf).r*.9); gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); gl_PointSize=clamp(uH*.011/d,1.,5.); }`,fragmentShader:`uniform highp sampler2D tD; uniform vec2 uDR; void prof(){ if(uDR.x>0.&&gl_FragCoord.z>textureLod(tD,gl_FragCoord.xy/uDR,0.).r) discard; } uniform vec3 uSunC; varying float vA; void main(){ prof(); float r=length(gl_PointCoord-.5); gl_FragColor=vec4(uSunC*vec3(1.,.86,.6)*.30*max(vA,0.)*smoothstep(.5,.05,r),1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}),o=new Jn(t,r);return o.frustumCulled=!1,o.renderOrder=7,o}var ph=class{constructor(e=220){this.n=e,this.k=0,this.P=new Float32Array(e*3),this.V=new Float32Array(e*3),this.A=new Float32Array(e*2);let t=new rt;t.setAttribute("position",new At(this.P,3)),t.setAttribute("ab",new At(this.A,2)),this.u={uH:{value:700},tD:{value:null},uDR:{value:new Ne}},this.m=new Jn(t,new Gt({uniforms:this.u,transparent:!0,depthWrite:!1,vertexShader:"attribute vec2 ab; uniform float uH; varying float vA; void main(){ vec4 m=viewMatrix*vec4(position,1.); vA=ab.x; gl_Position=projectionMatrix*m; gl_PointSize=ab.x<=0.?0.:clamp(uH*ab.y/-m.z,1.,26.); }",fragmentShader:`uniform highp sampler2D tD; uniform vec2 uDR; void prof(){ if(uDR.x>0.&&gl_FragCoord.z>textureLod(tD,gl_FragCoord.xy/uDR,0.).r) discard; } varying float vA; void main(){ prof(); vec2 q=gl_PointCoord-.5; float r=length(q); if(r>.5||vA<=0.) discard; gl_FragColor=vec4(vec3(.80,.86,.90)*(.85+.5*smoothstep(.2,-.3,q.y)),smoothstep(.5,.12,r)*min(1.,vA*2.2)*.62);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`})),this.m.frustumCulled=!1,this.m.renderOrder=8,this.on=0}solta(e,t,n,i,r,o=0,l=0){for(let a=0;a<i;a++){let c=this.k=(this.k+1)%this.n,u=Math.random()*ci,h=Math.random();this.P.set([e+Math.cos(u)*.1,t,n+Math.sin(u)*.1],c*3),this.V.set([Math.cos(u)*r*(.25+h*.5)+o,r*(.8+Math.random()*1.1),Math.sin(u)*r*(.25+h*.5)+l],c*3),this.A[c*2]=.55+Math.random()*.4,this.A[c*2+1]=.012+Math.random()*.03*Math.min(1.4,r)}this.on=1.4}up(e){if(!(this.on<=0)){this.on-=e;for(let t=0;t<this.n;t++)if(this.A[t*2]>0){this.A[t*2]-=e,this.V[t*3+1]-=7.5*e;for(let n=0;n<3;n++)this.P[t*3+n]+=this.V[t*3+n]*e}this.m.geometry.attributes.position.needsUpdate=this.m.geometry.attributes.ab.needsUpdate=!0}}},mh=class{constructor(e,t=90){this.ter=e,this.n=t,this.k=0;let n=new is(1,1,1,2);n.rotateX(-Math.PI/2),n.setAttribute("pt",new xn(new Float32Array(t*2).fill(-99),2)),this.u={uT:{value:0}};let i=new Gt({uniforms:this.u,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-8,blending:Zo,premultipliedAlpha:!0,vertexShader:"attribute vec2 pt; varying vec2 vU; varying vec2 vPt; void main(){ vU=uv; vPt=pt; gl_Position=projectionMatrix*viewMatrix*instanceMatrix*vec4(position,1.); }",fragmentShader:"uniform float uT; varying vec2 vU; varying vec2 vPt; float e(vec2 p,vec2 c,vec2 r){ return length((p-c)/r); } void main(){ vec2 p=vU; float d; if(vPt.y<.5){ d=min(e(p,vec2(.5,.22),vec2(.24,.17)),min(e(p,vec2(.47,.62),vec2(.30,.20)),e(p,vec2(.40,.42),vec2(.17,.22)))); d=min(d,e(p,vec2(.33,.86),vec2(.10,.075))); d=min(d,e(p,vec2(.50,.88),vec2(.065,.055))); d=min(d,e(p,vec2(.63,.85),vec2(.06,.05))); d=min(d,e(p,vec2(.74,.79),vec2(.055,.05))); } else { d=e(p,vec2(.5,.34),vec2(.24,.20)); d=min(d,min(e(p,vec2(.24,.62),vec2(.10,.13)),e(p,vec2(.41,.74),vec2(.10,.14)))); d=min(d,min(e(p,vec2(.59,.74),vec2(.10,.14)),e(p,vec2(.76,.62),vec2(.10,.13)))); } float a=smoothstep(1.12,.72,d)*smoothstep(26.,12.,uT-vPt.x)*.80; float rim=smoothstep(.30,.0,abs(d-1.22))*smoothstep(26.,12.,uT-vPt.x)*.10; gl_FragColor=vec4(mix(vec3(1.),vec3(.50,.49,.47),min(1.,a*1.25))+rim*.4,1.); }"});this.m=new Fn(n,i,t),this.m.frustumCulled=!1,this.m.count=0,this.m.renderOrder=1,this.o=new Vt,this.nr=new F}poe(e,t,n,i,r,o){let l=this.ter,a=l.y(e,t);if(a<.02||!(this.neve>.35&&a>.4)&&(l.s(l.g,e,t)>.45||l.s(l.rio,e,t)>.5&&a>.3))return;let c=this.k=(this.k+1)%this.n,u=.15;this.nr.set(l.y(e-u,t)-l.y(e+u,t),2*u,l.y(e,t-u)-l.y(e,t+u)).normalize(),this.o.position.set(e,a+.018,t),this.o.quaternion.setFromUnitVectors(new F(0,1,0),this.nr).multiply(new lt().setFromAxisAngle(new F(0,1,0),n+Math.PI)),this.o.scale.set(r?o*.8:o*.46,1,o),this.o.updateMatrix(),this.m.setMatrixAt(c,this.o.matrix),this.m.geometry.attributes.pt.setXY(c,i,r),this.m.instanceMatrix.needsUpdate=this.m.geometry.attributes.pt.needsUpdate=!0,this.m.count=Math.max(this.m.count,c+1)}};var Da="?v=4",Ba="assets/",Ot=s=>document.getElementById(s),on=new URLSearchParams(location.search),rn=Wt,vh=3/64,ys={get:(s,e)=>{try{return localStorage.getItem(s)??e}catch{return e}},set:(s,e)=>{try{localStorage.setItem(s,e)}catch{}}},Ua=[{dpr:1,sh:1024,shR:24,gd:5.5,gR:14,gN:6,gM:10,fur:8,refl:0,l0:12,l1:30,fs:2048,pos:0},{dpr:1.4,sh:1536,shR:24,gd:7.5,gR:23,gN:8,gM:14,fur:12,refl:.34,l0:17,l1:40,fs:2048,pos:1,ms:2,ray:0},{dpr:1.75,sh:1792,shR:25,gd:9,gR:32,gN:10,gM:18,fur:16,refl:.42,l0:22,l1:50,fs:4096,pos:1,ms:2,ray:1}],_n=+(on.get("q")??ys.get("ilha3d_q",1));Ua[_n]||(_n=1);var ot=Ua[_n],vd=s=>{let e=Ot("ld");e&&(e.innerHTML="<b>N\xE3o consegui abrir o 3D</b><br><small>"+String(s).slice(0,200)+"</small>"),console.error(s)};addEventListener("error",s=>{Ot("load")&&vd(s.message)});addEventListener("unhandledrejection",s=>{Ot("load")&&vd(s.reason&&s.reason.message||s.reason)});var ht=new Fc({canvas:Ot("c"),antialias:!ot.pos,stencil:!1,powerPreference:"high-performance"});ht.toneMapping=$o;ht.toneMappingExposure=1.16;ht.shadowMap.enabled=!0;ht.shadowMap.type=ir;ht.info.autoReset=!1;if(!ht.extensions.has("EXT_color_buffer_float")&&!ht.extensions.has("EXT_color_buffer_half_float")){_n=0,ot=Ua[0];for(let s of Ua)s.pos=0}ht.domElement.addEventListener("webglcontextlost",s=>{s.preventDefault(),_n>0&&ys.set("ilha3d_q",_n-1),setTimeout(()=>location.reload(),600)});var wt=new qs,st=new $t(55,1,.12,2500),$n=+ys.get("ilha3d_r"+_n,1)||1,Ms=new F(.7213,.4734,.5055).normalize(),C0=new Fe(.62,.76,.88),bt={tH:{value:null},tS:{value:null},uMap:{value:null},uHalf:{value:null},uT:{value:0},uWind:{value:1},uSun:{value:Ms},uSunV:{value:new F},uSunC:{value:new Fe(4.9,4.3,3.45)},tMk:{value:null},tNo:{value:null},uLD:{value:new nt(12,24,40,55)},uCli:{value:new nt},uSol2:{value:new nt(0,0,0,1)},uCz:{value:new Fe(.62,.76,.88)},uTW:{value:0},uTo:Si.uTo,tFv:{value:null},uRefr:{value:0},uCamD:{value:4},uPl:{value:new F},uRip:{value:Array.from({length:12},()=>new nt(0,0,-99,0))},uNR:{value:0},uFogC:{value:C0},uFogD:{value:.0026},uSky:{value:1.12},uLeafGain:{value:1}};function Ha(){let s=Math.min(devicePixelRatio||1,ot.dpr)*$n;ht.setPixelRatio(s),ht.setSize(innerWidth,innerHeight,!1);let e=ht.domElement.width,t=ht.domElement.height;if(ot.pos?(hi||=new dh(ht),hi.size(e,t,+(on.get("ms")??ot.ms))):hi&&hi.free(),EM(),ui&&ui.uniforms.uRes.value.set(e,t),Hn&&(Hn.u.uH.value=t*.9,Hn.u.uDR.value.set(ot.pos?e:0,t)),qi&&(qi.material.uniforms.uH.value=t,qi.material.uniforms.uDR.value.set(ot.pos?e:0,t),Ut.u.uH.value=t,Ut.u.uDR.value.set(ot.pos?e:0,t),Tt)){let n=Tt.fogo.userData.u;n.uH.value=t,n.uDR.value.set(ot.pos?e:0,t),Tt.las.u.uH.value=t}st.aspect=innerWidth/innerHeight,st.fov=innerWidth>innerHeight?52:66,st.updateProjectionMatrix(),pr&&(pr.dispose(),pr=null),ot.refl&&(pr=new en(Math.max(64,Math.round(innerWidth*s*ot.refl)),Math.max(64,Math.round(innerHeight*s*ot.refl)),{type:Kt}))}var pr=null,hi=null,Hn=null,qi=null,As=null,ld=null,wh=null;addEventListener("resize",Ha);var cd=[];function EM(){if(ei){ui=cd[ot.pos?1:0],bt.uRefr.value=ot.pos?1:0;for(let s of[...ei.w,ei.ring])s.material=ui,s.layers.set(ot.pos?2:0);for(let s of[Hn&&Hn.m,qi,...Ut?Ut.objs:[],Tt&&Tt.fogo])s&&s.layers.set(ot.pos?2:0)}}var M0=0,P0=1,La=async s=>{let e=await s;M0++;let t=Ot("bar");return t&&(t.style.width=Math.round(M0/P0*100)+"%"),e},bM=new Oc,TM=new tr,Sa=s=>La(fetch(Ba+s+".glb.gz"+Da).then(e=>{if(!e.ok)throw Error("falta "+s);return new Response(e.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()}).then(e=>bM.parseAsync(e,""))),_0=(s,e=!0,t=!0)=>La(TM.loadAsync(Ba+s+Da)).then(n=>(e&&(n.colorSpace=Jt),t&&(n.wrapS=n.wrapT=qn),n.anisotropy=e?4:2,n)),sn={},Se=new nh;var gn=[];(async()=>{P0=56;let s=[["agua_n",0],["agua_f",0],["nuvem",0],["grama",1],["grama_n",0],["mata",1],["mata_n",0],["areia",1],["areia_n",0],["casca_birch",1],["cascan_birch",0],["casca_oak",1],["cascan_oak",0],["casca_pine",1],["cascan_pine",0],["casca_willow",1],["cascan_willow",0],["folha_ash",1],["folha_aspen",1],["folha_oak",1],["folha_pine",1],["fern_02",1],["nettle_plant",1],["shrub_03",1],["rock_moss_set_01",1],["rock_moss_set_01_n",0],["coast_rocks_05",1],["coast_rocks_05_n",0],["dead_tree_trunk",1],["dead_tree_trunk_n",0],["tree_stump_01",1],["tree_stump_01_n",0]],e=["carvalho","olmo","freixo","alamo","betula","abeto","pinho","arb1","arb2","arb3"],t=["fern_02","nettle_plant","shrub_03","rock_moss_set_01","coast_rocks_05","dead_tree_trunk","tree_stump_01"],n={},i=La(fetch(Ba+"mapa.json"+Da).then(r=>r.json()));await Promise.all([La(Se.load(Ba,Da)),...s.map(async([r,o])=>{sn[r]=await _0(r+".webp",!!o),t.includes(r.replace(/_n$/,""))&&(sn[r].flipY=!1)}),(async()=>{sn.ceu=await _0("ceu.jpg",!0,!1),sn.ceu.mapping=Ps,sn.ceu.wrapS=qn})(),(async()=>{let r=await La(new Vc().loadAsync(Ba+"ceu.hdr"+Da));r.mapping=Ps,wt.environment=r})(),...e.map(async r=>{n[r]=await Sa("arv_"+r)}),...t.map(async r=>{n[r]=await Sa("ph_"+r)}),(async()=>{n.humano=await Sa("humano"),n.lobo=await Sa("lobo");for(let r of["cervo","coelho","urso"])n[r]=await Sa(r)})()]),RM(await i,n,e,t),Ha(),Ot("ldt").textContent="Preparando os gr\xE1ficos\u2026",await new Promise(r=>setTimeout(r,30)),Th(0),qf(ht,wt,Ms,ot.fs,H0);for(let r=0;r<3;r++)Ad(performance.now());Ot("load").remove(),window.__ok=1,on.get("still")||requestAnimationFrame(Fa)})().catch(vd);var uo,un,ei,Fs,ui,Ei,Ti=[],mr=[],he,Yi=null,jf,Ut=null,Oa=[],Tt=null,qe=(s,e)=>{let t=Math.imul(s|0,73856093)^Math.imul(e|0,19349663);return t=Math.imul(t^t>>>13,1274126177),((t^t>>>16)>>>0)/4294967296};function RM(s,e,t,n){bt.tNo.value=s0(),bt.tH.value=Se.tex,bt.tMk.value=Se.mask,bt.tFv.value=sn.agua_f,Si.tFN.value=sn.nuvem,bt.uMap.value=Se.map,bt.uHalf.value=Se.half,uo=new It(new $s(1,32,20),l0(bt,sn)),uo.frustumCulled=!1,uo.renderOrder=3,uo.userData.ceu=1,wt.add(uo),wt.environmentIntensity=.8,wt.fog=new Bo(C0,.0026),jf=new Qo(12901620,8223317,.5),wt.add(jf),un=new cs(16777215,1),un.color.setRGB(1,.87,.69),un.intensity=5,un.castShadow=!0,un.shadow.bias=-4e-4,un.shadow.normalBias=.035,wt.add(un,un.target),N0();let i=(E,k,V,te)=>li(Of(E,k,V),te),r=["abeto","olmo","freixo","alamo","carvalho","olmo","freixo","carvalho","betula","olmo","freixo"],o={};s.t.forEach(([E,k,V],te)=>{let q=r[E];q==="abeto"&&qe(k,3)>.5&&(q="pinho");let Ae=k*vh,me=V*vh,ue=CM(k,V),b=hd(ue),S=[Ae,me,.42*b];(o[q]||=[]).push([Ae,me,b,qe(k,9)*6.283,qe(V,5),ue,S]),gn.push(S),Se.blob(Ae,me,q==="abeto"||q==="pinho"?3.4*b:4.8*b,.5)});{let E=Object.keys(o);for(let k=0,V=0;k<900&&V<80;k++){let te=qe(k,811)*240,q=qe(k,813)*150;if(Se.s(Se.g,te,q)<.9||Se.y(te,q)<.6||gn.some(b=>Math.hypot(b[0]-te,b[1]-q)<2.6)||Math.hypot(te-48.6,q-77.7)<6)continue;V++;let Ae=qe(k,7)*.2,me=[te,q,.06],ue=E[qe(k,5)*E.length|0];o[ue].push([te,q,hd(Ae),qe(k,9)*6.283,qe(k,5),Ae,me]),gn.push(me)}}let l={carvalho:"oak",olmo:"willow",freixo:"oak",alamo:"willow",betula:"birch",abeto:"pine",pinho:"pine"},a={carvalho:"oak",olmo:"ash",freixo:"ash",alamo:"aspen",betula:"aspen",abeto:"pine",pinho:"pine",arb1:"ash",arb2:"oak",arb3:"pine"},c={carvalho:[.8,.92,.62],olmo:[.82,.95,.6],freixo:[.9,1,.66],alamo:[.88,1,.66],betula:[1,1.05,.62],abeto:[.72,.86,.66],pinho:[.8,.92,.66],arb1:[.78,.92,.55],arb2:[.74,.86,.52],arb3:[.7,.84,.62]},u={},h={},f=(E,k=0)=>u[E+k]||=i(new Kn({map:sn["folha_"+a[E]],alphaTest:.42,side:Dt,vertexColors:!0,color:new Fe(...c[E])}),bt,{arv:E.startsWith("arb")?.5:1,leaf:E.startsWith("arb")?.01:.022,bend:E.startsWith("arb")?.016:.0018},{v:1,longe:k}),p=(E,k=0,V=1)=>h[E+k+V]||=i(new Kn({map:sn["casca_"+E],normalMap:k?null:sn["cascan_"+E],vertexColors:!0,color:E==="birch"?16777215:12168864}),bt,{arv:V,bend:V<1?.016:.0018},{longe:k}),v=(E,k,V,te,q=!0,Ae=0,me)=>{let ue={l0:Ae,cast:q,list:k.map(([b,S,N,j,ee])=>{let oe=new ke().compose(new F(b,Se.y(b,S)-.06,S),new lt().setFromAxisAngle(new F(0,1,0),j),new F(N,N*(.94+ee*.14),N));return{x:b,z:S,s:N,m:oe,v:ee}}),lod:[],far:te};if(V.forEach(b=>{ue.lod.push(b.map(([S,N])=>{let j=new Fn(S,N,k.length);return j.frustumCulled=!1,j.castShadow=q,j.receiveShadow=!0,j.count=0,j.instanceMatrix.setUsage(eo),j.setColorAt(0,new Fe(1,1,1)),j.renderOrder=-2,wt.add(j),j}))}),ue.lod.length>1){for(let b of ue.lod.flat())b.castShadow=!1;for(let b of ue.lod[0])b.onBeforeRender=(S,N,j)=>{b.userData.c=b.count,j===hn&&(b.count=0)},b.onAfterRender=()=>{b.count=b.userData.c};ue.sh=me.map(([b,S])=>{let N=new Fn(b,S,k.length);return N.frustumCulled=!1,N.castShadow=!0,N.count=0,N.renderOrder=-2,N.instanceMatrix.setUsage(eo),N.onBeforeRender=(j,ee,oe)=>{N.userData.c=N.count,N.count=oe===hn?ue.r0:0},N.onAfterRender=()=>{N.count=N.userData.c},wt.add(N),N})}else for(let b of ue.lod.flat())b.onBeforeRender=(S,N,j)=>{b.userData.c=b.count,j===hn&&te<100&&(b.count=0)},b.onAfterRender=()=>{b.count=b.userData.c};return mr.push(ue),ue},x=(E,k)=>{let V;return e[E].scene.traverse(te=>{te.isMesh&&(te.name===k||k===void 0)&&(V||=te.geometry)}),V},g=E=>{let k=[];return e[E].scene.traverse(V=>{V.isMesh&&k.push(V.geometry)}),k},m=.36,M=.17,R=(E,k)=>{let V=new rt;for(let te in E.attributes)V.setAttribute(te,E.attributes[te]);return V.setIndex(new At(E.index.array.slice(0,k),1)),V},_=(E,k,V)=>E.attributes.color.array[k*(E.attributes.color.data?E.attributes.color.data.stride:4)+V],T=(E,k)=>{let V=E.index.array,te=0;for(;te<V.length&&_(E,V[te],2)<k*255;)te+=3;return R(E,te)},w=E=>{if(E.attributes.cc)return E;let k=E.attributes.position,V=k.count,te=_(E,0,1),q=new Int16Array(V*4);for(let Ae=0;Ae<V;Ae+=te)for(let me=0;me<3;me++){let ue=0;for(let b=0;b<te;b++)ue+=k.getComponent(Ae+b,me)/te;for(let b=0;b<te;b++)q[(Ae+b)*4+me]=Math.max(-32767,Math.min(32767,(k.getComponent(Ae+b,me)-ue)/2*32767))}return E.setAttribute("cc",new At(q,4,!0)),E.userData.u=te,E},d=(E,k)=>R(w(E),Math.floor(E.attributes.position.count/E.userData.u*k)*E.userData.u/4*6),y=(E,k)=>{w(E);let V=E.userData.u,te=Math.floor(E.attributes.position.count/V*k)*V,q=new rt,Ae=new Float32Array(te*3),me=Math.pow(k,-.48)-1;for(let ue=0;ue<te;ue++)for(let b=0;b<3;b++)Ae[ue*3+b]=E.attributes.position.getComponent(ue,b)+E.attributes.cc.array[ue*4+b]/32767*2*me;for(let ue of["normal","uv","color"])q.setAttribute(ue,E.attributes[ue]);return q.setAttribute("position",new At(Ae,3)),q.setIndex(new At(E.index.array.slice(0,te/4*6),1)),q},I=(E,k,V)=>{let te=x(E,"tronco0"),q=x(E,"folhas0");return{l:[[[te,p(k,0,V)],[w(q),f(E,0)]],[[T(te,m),p(k,1,V)],[d(q,m),f(E,1)]],[[T(te,M),p(k,1,V)],[d(q,M),f(E,1)]]],s:[[T(te,M),p(k,1,V)],[y(q,.2),f(E,1)]]}};for(let E in o){let k=I(E,l[E],1),V=v(E,o[E],k.l,1e9,!0,0,k.s);V.arv=E,V.list.forEach((te,q)=>{[,,,te.a,,te.id,te.so]=o[E][q],te.S=V,te.n=E,Sh(te),Oa.push(te)})}let P=(E,k={})=>li(new qt({map:sn[E],normalMap:sn[E+"_n"]||null,roughness:.9,envMapIntensity:.55,...k})),L=(E,k)=>{let V=g(E);for(let te of V)te.attributes.color||te.setAttribute("color",new At(new Uint8Array(te.attributes.position.count*4).fill(255),4,!0));return i(new Kn({map:sn[E],alphaTest:.4,side:Dt,vertexColors:!0,color:k}),bt,{leaf:.008,bend:.05},{v:1})},H=L("fern_02",12899994),D=L("nettle_plant",12767898),U=L("shrub_03",13030556),z={},W=(E,k,V,te,q)=>(z[E]||=[]).push([k,V,te,q,qe(k*50,V*50)]);for(let[E,k,V,te]of s.s){let q=k*vh,Ae=V*vh,me=qe(E,1)*6.283,ue=qe(E,2);if(te===13)W("log",q,Ae,.9+ue*.3,me),gn.push([q,Ae,.5]);else if(te===3)for(let b=0;b<3;b++)W("fern"+(b+E)%4,q+(qe(E,b+3)-.5)*1.4,Ae+(qe(E,b+7)-.5)*1.4,1.25+qe(E,b)*.7,me+b*2);else if(te===12||te===11)for(let b=0;b<7;b++)W("nettle"+(4+(b&1)),q+(qe(E,b+3)-.5)*1.1,Ae+(qe(E,b+17)-.5)*1.1,3.4+qe(E,b)*1.6,me+b);else if(te===10||te===9)for(let b=0;b<7;b++)W("shr"+b%4,q+(qe(E,b+3)-.5)*1,Ae+(qe(E,b+11)-.5)*1,1.6+qe(E,b)*.8,me+b*1.3);else{let b=te===8||te===2?3:1+(E&1);W("arb"+b,q,Ae,.72+ue*.5,me),Se.blob(q,Ae,1.5,.4)}}for(let E=0;E<900;E++){let k=qe(E,101)*240,V=qe(E,103)*150;Se.s(Se.g,k,V)<.9||Se.s(Se.shade.map?Se.shade:Se.g,k,V)>215||W("fern"+E%4,k,V,.9+qe(E,5)*.8,qe(E,6)*6.283)}let G=g("fern_02"),ie=g("nettle_plant"),X=g("shrub_03");for(let E in z){let k=+E.slice(-1);if(E.startsWith("fern"))v(E,z[E],[[[G[k],H]]],48,!1);else if(E.startsWith("nettle"))v(E,z[E],[[[ie[k],D]]],40,!1);else if(E.startsWith("shr"))v(E,z[E],[[[X[k],U]]],40,!1);else if(E==="log")v(E,z[E],[[[x("dead_tree_trunk"),P("dead_tree_trunk")]]],90);else{let V=I(E,"oak",.5);v(E,z[E],V.l,95,!0,.5,V.s)}}let K=g("rock_moss_set_01"),ce=K.map(()=>[]),pe=[];for(let E=0;E<260;E++){let k=qe(E,211)*240,V=qe(E,213)*150,te=Se.s(Se.d,k,V),q=Se.s(Se.o,k,V);if(!(gn.some(Ae=>Math.hypot(Ae[0]-k,Ae[1]-V)<2.2)||Math.hypot(k-48.6,V-77.7)<7)){if(te>6&&Se.s(Se.g,k,V)>.8&&E%3===0){let Ae=.22+qe(E,7)*.36;ce[E%K.length].push([k,V,Ae,qe(E,8)*6.283,0]),gn.push([k,V,Ae*1.1]),Se.blob(k,V,Ae*2.2,.4)}else if(te>-5&&te<1.2&&pe.length<34){let Ae=.35+qe(E,7)*.75;pe.push([k,V,Ae,qe(E,8)*6.283,0]),gn.push([k,V,Ae*1.55])}}}let Pe=E=>{let k=E.onBeforeCompile;E.onBeforeCompile=(te,q)=>{k(te,q),te.uniforms.tNo=bt.tNo,te.fragmentShader=te.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D tNo; float gWet;`).replace("#include <map_fragment>",`#include <map_fragment>
{ vec3 wq=cameraPosition-vViewPosition*mat3(viewMatrix); gWet=smoothstep(.36,.10,wq.y+(texture2D(tNo,wq.xz*.05+wq.y*.07).r-.5)*.22); diffuseColor.rgb*=mix(vec3(1.),vec3(.52,.53,.53),gWet); }`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor=mix(roughnessFactor,.50,gWet);`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
normal=normalize(mix(normal,nonPerturbedNormal,gWet*.45));`)};let V=E.customProgramCacheKey;return E.customProgramCacheKey=()=>V()+"W",E},Z=P("rock_moss_set_01",{color:13617852}),ve=Pe(P("coast_rocks_05",{color:14209734}));K.forEach((E,k)=>{ce[k].length&&(v("r"+k,ce[k],[[[E,Z]]],120).ped=1)});let be=v("costa",pe,[[[x("coast_rocks_05"),ve]]],150);for(let E of be.list)E.m.elements[13]-=.22*E.s;let Le=[];for(let E=0;E<400&&Le.length<14;E++){let k=qe(E,311)*240,V=qe(E,313)*150;Se.s(Se.g,k,V)<.95||gn.some(te=>Math.hypot(te[0]-k,te[1]-V)<3)||(Le.push([k,V,.62+qe(E,3)*.3,qe(E,4)*6.283,0]),gn.push([k,V,.5]))}be.ped=1;let Me=P("tree_stump_01");v("toco",Le,[[[x("tree_stump_01"),Me]]],90);{let k=[[0,.37],[.1,.3],[.26,.262],[.47,.25]],V=[],te=[],q=[],Ae=[],me=oe=>1+.1*Math.sin(oe*3+1)+.05*Math.sin(oe*7);k.forEach(([oe,le],Q)=>{for(let $=0;$<=18;$++){let ge=$/18*6.2832,De=le*(1+(me(ge)-1)*(1.6-oe*2));V.push(Math.cos(ge)*De,oe+(Q===3?Math.sin(ge*2+.5)*.035+Math.sin(ge*5)*.01:0),Math.sin(ge)*De),te.push($/18*3,oe*1.6),q.push(.55+oe,0,0,1)}});for(let oe=0;oe<3;oe++)for(let le=0;le<18;le++){let Q=oe*19+le;Ae.push(Q,Q+18+1,Q+1,Q+1,Q+18+1,Q+18+2)}let ue=new rt;ue.setAttribute("position",new Xe(V,3)),ue.setAttribute("uv",new Xe(te,2)),ue.setAttribute("color",new Xe(q,4)),ue.setIndex(Ae),ue.computeVertexNormals();let b=[],S=[],N=[],j=9;for(let oe=0;oe<=j;oe++)for(let le=0;le<=18;le++){let Q=le/18*6.2832,$=oe/j,ge=.25*$*(1+(me(Q)-1)*.66),De=(.8+.22*Math.sin($*34))*($>.93?.45:1);b.push(Math.cos(Q)*ge,.47+(Math.sin(Q*2+.5)*.035+Math.sin(Q*5)*.01)*$+.006*Math.sin($*20+Q*3),Math.sin(Q)*ge),S.push(.62*De,.42*De,.22*De)}for(let oe=0;oe<j;oe++)for(let le=0;le<18;le++){let Q=oe*19+le;N.push(Q,Q+1,Q+18+1,Q+1,Q+18+2,Q+18+1)}let ee=new rt;ee.setAttribute("position",new Xe(b,3)),ee.setAttribute("color",new Xe(S,3)),ee.setIndex(N),ee.computeVertexNormals(),$f=v("toco2",Array.from({length:70},()=>[-9999,0,1,0,0]),[[[ue,p("oak",0,1)],[ee,li(new qt({vertexColors:!0,roughness:.85}))]]],90)}bt.tS.value=Se.shadeTex();let Qe=li(o0(bt,sn));cd.push(Hf(bt,sn,!1),Hf(bt,sn,!0)),ui=cd[0];let ae=24,re=19,Te=[];for(let E=0;E<re;E++)for(let k=0;k<ae;k++){let V=Se.m.x0+k*Xi,te=Se.m.z0+E*Xi,q=99,Ae=-99;for(let me=0;me<=16;me++)for(let ue=0;ue<=16;ue++){let b=Se.y(V+ue,te+me);b<q&&(q=b),b>Ae&&(Ae=b)}Te.push({x:V,z:te,lo:q,hi:Ae,box:new Bn(new F(V,q-.5,te),new F(V+Xi,Math.max(Ae,.6),te+Xi))})}let Ue=(E,k,V)=>{let te=new Fn(E,k,Te.length);return te.frustumCulled=!1,te.count=0,Object.assign(te,V),wt.add(te),te},xe=Ue(Ma(40),ui,{renderOrder:5}),ut=Ue(Ma(16),ui,{renderOrder:5}),Ze=Ue(Ma(2),ui,{renderOrder:5});ei={L:Te,g:[32,16,8,4].map(E=>Ue(Ma(E,1),Qe,{receiveShadow:!0,renderOrder:1})),w:[xe,ut,Ze]};{let E=Se.m.x0,k=Se.m.z0,V=E+ae*Xi,te=k+re*Xi,q=2200,Ae=[],me=[],ue=(ee,oe,le,Q)=>{let $=Ae.length/3;Ae.push(ee,0,oe,le,0,oe,ee,0,Q,le,0,Q),me.push($,$+2,$+1,$+1,$+2,$+3)},b=[-q,-500,E,V,760,q],S=[-q,-500,k,te,660,q];for(let ee=0;ee<5;ee++)for(let oe=0;oe<5;oe++)(oe!==2||ee!==2)&&ue(b[oe],S[ee],b[oe+1],S[ee+1]);let N=new rt;N.setAttribute("position",new Xe(Ae,3)),N.setIndex(me);let j=new Fn(N,ui,1);j.setMatrixAt(0,new ke),j.frustumCulled=!1,j.renderOrder=5,wt.add(j),ei.ring=j}L0();{let E=li(Of(new Kn({vertexColors:!0,side:Dt}),bt,{bend:.055,sway:.05}),{v:1}),k={j0:[],j1:[],c0:[],c1:[],f0:[],f1:[],f2:[],sx:[],cc:[],fc:[],fd:[],gx:[]},V=(b,S)=>qe(b*7+S*131,S*977+b);for(let b=0;b<9e3;b++){let S=V(b,1)*240,N=V(b,2)*150,j=Se.y(S,N),ee=Se.s(Se.rio,S,N),oe=Se.s(Se.g,S,N),le=V(b,3)*6.283,Q=V(b,4),$=qe(Math.floor(S/5),Math.floor(N/5)+400);if(ee>.8&&j>-.32&&j<.26&&$<.62&&k.j0.length+k.j1.length<420)k["j"+(b&1)].push([S,N,.72+Q*.5,le,Q]);else if(ee>.8&&j>-.55&&j<.5&&Q<.5&&k.gx.length<420)k.gx.push([S,N,.035+Q*Q*.5,le,V(b,6)]);else if(oe>.8&&j>.5){let ge=qe(Math.floor(S/9)+90,Math.floor(N/9));ge<.3&&k.f0.length<260?k.f0.push([S,N,.85+Q*.6,le,Q]):ge>.42&&ge<.6&&k.f1.length<240?k.f1.push([S,N,.8+Q*.6,le,Q]):ge>.8&&k.f2.length<200?k.f2.push([S,N,.8+Q*.5,le,Q]):k.c0.length+k.c1.length<760&&k["c"+(b&1)].push([S,N,.7+Q*.55,le,Q])}}for(let b=0;b<6e3;b++){let S=V(b,11)*240,N=V(b,12)*150,j=Se.y(S,N),ee=1-Se.s(Se.rio,S,N),oe=V(b,13)*6.283,le=V(b,14);if(ee>.8&&j>.12&&j<.95&&Se.s(Se.g,S,N)<.3&&(le<.1&&k.cc.length<160?k.cc.push([S,N,.035+V(b,15)*.045,oe,le*9]):j<.5&&k.sx.length<620&&k.sx.push([S,N,.018+le*le*.055,oe,V(b,16)])),Se.s(Se.shade,S,N)<185&&j>.4){let Q=V(b,17)<.6?"fc":"fd";k[Q].length<650&&k[Q].push([S,N,.14+le*.16,oe,V(b,18)])}}let te={j0:Kf(11),j1:Kf(57),c0:Zf(21),c1:Zf(87),f0:gh(31,[.86,.84,.78],[.8,.5,.05]),f1:gh(45,[.36,.2,.62],[.72,.52,.1],9),f2:gh(63,[.88,.58,.07],[.4,.17,.03])};for(let b in te)k[b].length&&v(b,k[b],[[[te[b],E]]],b[0]==="j"?58:46,b[0]==="j");let q=li(new qt({vertexColors:!0,roughness:.62,envMapIntensity:.6,color:6249042})),Ae=li(new qt({vertexColors:!0,roughness:.42,side:Dt,envMapIntensity:.8})),me=b=>li(new Kn({map:sn["folha_"+b],alphaTest:.4,side:Dt,vertexColors:!0,color:b==="oak"?16754778:15249504}),{v:1});v("sx",[...k.sx,...k.gx],[[[m0(5),q]]],34,!1),v("cc",k.cc,[[[g0(),Ae]]],24,!1);let ue=v0();for(let[b,S]of[["fc","oak"],["fd","ash"]]){let N=v(b,k[b],[[[ue,me(S)]]],40,!1);for(let j of N.list)j.m.elements[13]+=.075}for(let b of mr.slice(-4,-2))for(let S of b.list)S.m.elements[13]+=.055-S.s*.1}Hn=new ph,As=new mh(Se),ld=x0(8,bt),wh=A0(bt,sn.folha_ash,90),qi=y0(bt,170),wt.add(Hn.m,As.m,ld.m,wh,qi),Ut=new oh(bt,Si,wt,un,jf,[900,1800,3e3][_n]);{let E=on.get("cl")||ys.get("ilha3d_cl","");Ns[E]&&(Ut.auto=!1,Ut.tipo=E,on.get("cl")&&(Ut.vel=60,Ut.mol=Ns[E].chu>0?1:0,Ut.acu=+(on.get("ac")??(E==="neve"?1:0))))}let Mt=(E,k)=>(E.traverse(V=>{if(!V.isMesh)return;V.frustumCulled=!1,V.receiveShadow=!0,V.castShadow=!0,V.renderOrder=-3;let te=V.name==="cabelo";if(V.geometry.attributes._fur)V.userData.base=V.geometry,V.userData.hair=te,V.material=li(Xm(te?{freq:300,rough:.75,rim:.03,env:.22,thin:.72}:{env:.62,rim:.28})),Eh(V),V.onBeforeShadow=()=>{V.geometry.setDrawRange(0,V.geometry.userData.perLayer)},V.onBeforeRender=(q,Ae,me)=>{me===hn&&V.geometry.setDrawRange(0,V.geometry.userData.perLayer)},V.onAfterRender=()=>{V.geometry.setDrawRange(0,1/0)},V.onAfterShadow=()=>{V.geometry.setDrawRange(0,1/0)};else{if(V.material=new qt({vertexColors:!0,roughness:V.name==="olhos"?.1:V.name==="pele"?.58:.95,envMapIntensity:.6}),V.name==="camisa"||V.name==="calcao"){let q=V.material.userData.u={uSw:{value:new F},uFT:{value:0}},Ae=V.name==="camisa"?1.18:.82,me=V.name==="camisa"?.9:.56,ue=V.name==="camisa"?.029:.016;V.material.onBeforeCompile=b=>{Object.assign(b.uniforms,q),b.vertexShader=b.vertexShader.replace("#include <common>",`#include <common>
uniform vec3 uSw; uniform float uFT;`).replace("#include <begin_vertex>",`#include <begin_vertex>
{ float hm=smoothstep(${Ae.toFixed(3)},${me.toFixed(3)},position.y); float an=atan(position.z,position.x); transformed+=normal*hm*${ue.toFixed(3)}*(.55+.45*sin(an*3.+uFT*4.6-position.y*14.)+.35*sin(an*5.-uFT*6.3))*(.35+length(uSw)*1.2); transformed+=uSw*hm*hm*${(ue*2.2).toFixed(3)}; }`)},V.material.customProgramCacheKey=()=>V.name}li(V.material)}}),E);Ei=Mt(e.humano.scene),wt.add(Ei);let ft=e.lobo,We=+(on.get("x")??48.6),at=+(on.get("z")??77.7);he={x:We,z:at,y:Se.y(We,at),a:Math.PI,v:0,run:!1,sw:0,an:new qc(Ei)},Tt=new hh({scene:wt,me:Ei,cam:st,ter:Se,U:bt,P:()=>he,arv:Oa,NIVEL:I0,pedras:()=>mr.filter(E=>E.ped),bichos:()=>[...Yi.L,...Ti],reassa:()=>qf(ht,wt,Ms,ot.fs,H0),balancaArv:E=>{E.tb=.7,Na.includes(E)||Na.push(E)},tira:E=>{for(let k of mr){let V=k.list.indexOf(E);V>=0&&k.list.splice(V,1)}IM(E.x,E.z),fi[0]=1e9},tiraArv:E=>{E.fora=!0,E.S.list.splice(E.S.list.indexOf(E),1);let k=gn.indexOf(E.so);k>=0&&gn.splice(k,1),fi[0]=1e9,E.volta=75},toco:E=>{let k=$f.list[PM++%$f.list.length];k.x=E.x,k.z=E.z,k.s=E.s,k.m.compose(new F(E.x,Se.y(E.x,E.z)-.03,E.z),new lt().setFromAxisAngle(D0,E.a),new F(k.s,k.s*.9,k.s)),fi[0]=1e9},fere:E=>{if(E.esp){let k=Yi.fere(E);k&&Tt.ganha("carne",k)}else E.medoP=5,E.tv=7.6,E.act="pe",E.goal=null,E.ta=Math.atan2(E.x-he.x,E.z-he.z),E.t=5}}),Tt.troca(on.get("fer")||"mao");let et=E=>{let k=E.clone(!0),V={};k.traverse(Ae=>{Ae.isBone&&(V[Ae.name]=Ae)});let te=[];E.traverse(Ae=>{Ae.isSkinnedMesh&&te.push(Ae)});let q=0;return k.traverse(Ae=>{if(Ae.isSkinnedMesh){let me=te[q++];Ae.bind(new Ks(me.skeleton.bones.map(ue=>V[ue.name]),me.skeleton.boneInverses),me.bindMatrix)}}),k},St=[[57,74],[60,77],[58.5,80.5],[120,60],[150,95]],zt=St.map((E,k)=>k?et(ft.scene):ft.scene);zt.forEach(E=>Mt(E)),Ti=[],St.forEach(([E,k],V)=>{let te=zt[V];wt.add(te);let q=.94+qe(V,77)*.12;te.scale.setScalar(q),Ti.push({g:te,x:E,z:k,act:"pe",y:0,a:qe(V,5)*6.28,v:0,tv:0,ta:0,t:1+V,hx:E,hz:k,an:new Jc(te),s:q,id:V})}),Yi=new $c({ter:Se,solids:gn,free:ud,scene:wt,cam:st,HI:qe,P:()=>he,lobos:()=>Ti,bebidas:()=>fo,seco:F0,peg:()=>As,resp:()=>Hn,anel:mo,balanco:fd,furSet:Eh,T0:()=>Pn,frus:(E,k,V,te)=>(bi.center.set(E,k,V),bi.radius=te,po.intersectsSphere(bi))});for(let[E,k]of[["cervo",[[70,66,1,1.02],[73,63,1,.9],[67,62,1,.86],[118,78,2,1],[122,74,2,.88],[160,60,3,.9],[163,64,3,.98]]],["coelho",[[58,84,11,1],[61,86,11,.9],[64,72,12,1.05],[88,58,13,.95],[104,92,14,1],[107,94,14,.88],[140,70,15,1],[82,96,16,.92]]],["urso",[[98,40,21,1],[150,92,22,1.08]]]]){let V=k.map((te,q)=>q?et(e[E].scene):e[E].scene);V.forEach(te=>Mt(te)),k.forEach(([te,q,Ae,me],ue)=>{let b=V[ue];E==="cervo"&&ue%5&&ue!==3&&b.traverse(S=>{S.name==="chifre"&&(S.visible=!1,S.userData.femea=1)}),Yi.cria(E,b,te,q,E+Ae,me)})}}var CM=(s,e)=>{let t=qe(s+7,e+3),n=qe(e+1,s+9);return t<.13?.86+n*.14:t<.36?.22+n*.26:.52+n*.32},hd=s=>s<.2?.09+s*.8:s<.5?.25+(s-.2)*1.55:s<.85?.715+(s-.5)*1.25:1.15+(s-.85)*2.3,I0=s=>s<.2?"Muda":s<.5?"Jovem":s<.85?"Adulta":"Antiga",D0=new F(0,1,0),Sh=s=>{let e=s.s=hd(s.id),t=e*rn.lerp(.66,1,rn.smoothstep(e,.1,.9))*(e>1.15?1.08:1);s.m.compose(new F(s.x,Se.y(s.x,s.z)-.06*Math.min(1,e*2),s.z),new lt().setFromAxisAngle(D0,s.a),new F(t,e*(.94+s.v*.14),t)),s.so&&(s.so[2]=.42*e)},$f=null,PM=0,Na=[],IM=(s,e)=>{let t=gn.findIndex(n=>Math.hypot(n[0]-s,n[1]-e)<.05);t>=0&&gn.splice(t,1)},AE=new lt,ed=new ke;function B0(s){for(let e=Na.length-1;e>=0;e--){let t=Na[e];if(t.tb-=s,Sh(t),t.tb<=0||t.fora)Na.splice(e,1);else{let n=Math.sin(t.tb*46)*.01*t.tb,i=Se.y(t.x,t.z);t.m.premultiply(ed.makeTranslation(-t.x,-i,-t.z)).premultiply(ed.makeRotationFromEuler(new si(n*Math.cos(he.a),0,-n*Math.sin(he.a)))).premultiply(ed.makeTranslation(t.x,i,t.z))}fi[0]=1e9}}var td=0;function DM(s){for(let e of Oa)e.fora&&(e.volta-=s)<0&&(e.fora=!1,e.id=0,e.vida=void 0,e.x+=.7,e.z+=.4,Sh(e),e.S.list.push(e),gn.push(e.so=[e.x,e.z,.05]),fi[0]=1e9);if(!((td+=s)<4)){for(let e of Oa)!e.fora&&e.id<1&&(e.id=Math.min(1,e.id+td/(e.id<.5?1500:5400)),Sh(e));td=0}}function Eh(s,e=0){let t=s.userData.hair?Math.min(22,Math.max(14,ot.fur*1.5|0)):e<4.5?ot.fur:e<8?Math.min(10,ot.fur):e<14?6:e<24?3:2;s.userData.n!==t&&(s.userData.n=t,s.geometry=s.userData.base.userData["f"+t]||=Wm(s.userData.base,t))}function L0(){Fs&&(wt.remove(Fs.m),Fs.fim()),Fs=new rh(bt,Se,sn,ot,li),wt.add(Fs.m)}function N0(){let s=un.shadow;s.mapSize.set(ot.sh,ot.sh),s.map&&(s.map.dispose(),s.map=null);let e=ot.shR;Object.assign(s.camera,{left:-e,right:e,top:e,bottom:-e,near:1,far:140}),s.camera.updateProjectionMatrix()}function xd(s){_n=s,ot=Ua[s],$n=+ys.get("ilha3d_r"+s,1)||1,_h=1,ys.set("ilha3d_q",s),N0(),L0();for(let e of[Ei,...Ti.map(t=>t.g)])e.traverse(t=>{t.userData.base&&Eh(t)});Ha(),Th(0),Ot("bq").textContent=["Leve","M\xE9dio","Alto"][s]}var po=new Li,Ea=new ke,bi=new pn(new F,9),nd=new ke,w0=new Fe,fi=[1e9,0,0,0],ba=(s,e)=>{s.clearUpdateRanges(),s.addUpdateRange(0,e*s.itemSize),s.needsUpdate=!0},Mh=new F(0,1,0).cross(Ms).normalize(),id=Ms.clone().cross(Mh).normalize(),BM=(s,e,t)=>{let n=un.target.position,i=s-n.x,r=e+5-n.y,o=t-n.z,l=ot.shR+7;return Math.abs(i*Mh.x+r*Mh.y+o*Mh.z)<l&&Math.abs(i*id.x+r*id.y+o*id.z)<l},sd=new ke,LM=(s,e)=>{sd.copy(s),e=Math.max(.001,e);for(let t of[0,1,2,4,5,6,8,9,10])sd.elements[t]*=e;return sd},bh={agua:!1,perto:!1};function Th(){bt.uLD.value.set(ot.l0*.45,ot.l0-1.8,ot.l0+(ot.l1-ot.l0)*.25,ot.l1-1.6),Ea.copy(st.projectionMatrix),Ea.elements[0]*=.86,Ea.elements[5]*=.8,Ea.multiply(st.matrixWorldInverse),po.setFromProjectionMatrix(Ea);let s=st.position.x,e=st.position.z,t=ot.shR*1.3;for(let o of mr){let l=0,a=[],c=o.lod.map(()=>0),u=o.sh||!o.cast,h=o.V||=[];h.length=0;for(let f of o.list)(f.d=Math.hypot(f.x-s,f.z-e))<=o.far&&h.push(f);h.sort((f,p)=>f.d-p.d);for(let f of h){let p=f.d,v=p>o.far*.8?LM(f.m,(o.far-p)/(o.far*.2)):f.m,x=o.sh&&BM(f.x,f.m.elements[13],f.z);if(o.far>100||o.sh?(bi.center.set(f.x,f.m.elements[13]+6,f.z),bi.radius=9):(bi.center.set(f.x,f.m.elements[13]+.6,f.z),bi.radius=2),(u||p>(o.far>100?t:13))&&!po.intersectsSphere(bi)){x&&a.push(f);continue}let g=o.arv?p/rn.clamp(f.s*(.94+f.v*.14),.3,1):p,m=o.lod.length>1&&g>ot.l0*(o.l0||1)?g>ot.l1*(o.l0||1)?2:1:0;if(o.sh)if(m===0){for(let M of o.sh)M.setMatrixAt(l,f.m);l++}else x&&a.push(f);for(let M of o.lod[m]){M.setMatrixAt(c[m],v);let R=.8+f.v*.36;w0.setRGB(R*(1+(f.v-.5)*.14),R,R*(1-(f.v-.5)*.16)),M.setColorAt(c[m],w0)}c[m]++}o.r0=l;for(let f of a){for(let p of o.sh)p.setMatrixAt(l,f.m);l++}if(o.lod.forEach((f,p)=>{for(let v of f)v.count=c[p],v.visible=c[p]>0,c[p]&&(ba(v.instanceMatrix,c[p]),ba(v.instanceColor,c[p]))}),o.sh)for(let f of o.sh)f.count=l,f.visible=l>0,l&&ba(f.instanceMatrix,l)}let n=[0,0,0,0],i=[0,0,0];bh.perto=!1;let r=[];for(let o of ei.L)po.intersectsBox(o.box)&&(o.dd=Math.hypot(Math.max(o.x-s,0,s-o.x-Xi),Math.max(o.z-e,0,e-o.z-Xi)),r.push(o));r.sort((o,l)=>o.dd-l.dd);for(let o of r){let l=o.dd,a=l<18?0:l<48?1:l<100?2:3;if(nd.makeTranslation(o.x,0,o.z),o.hi>-9&&ei.g[a].setMatrixAt(n[a]++,nd),o.lo<.42){let c=l<26?0:l<95?1:2;ei.w[c].setMatrixAt(i[c]++,nd),l<55&&o.lo<.1&&(bh.perto=!0)}}ei.g.forEach((o,l)=>{o.count=n[l],o.visible=n[l]>0,n[l]&&ba(o.instanceMatrix,n[l])}),ei.w.forEach((o,l)=>{o.count=i[l],o.visible=i[l]>0,i[l]&&ba(o.instanceMatrix,i[l])}),Fs.monta(po,st,he.x-Math.sin($e.yaw)*ot.gR*.35,he.z-Math.cos($e.yaw)*ot.gR*.35)}var $e={yaw:+(on.get("yaw")??-.12),pit:+(on.get("pit")??.2),dist:4.6,top:!1,jx:0,jy:0,run:!1,key:{}};(()=>{let s=Ot("joy"),e=Ot("jk"),t=null,n=[0,0],i=new Map,r=0,o=u=>{let h=(u.clientX-n[0])/48,f=(u.clientY-n[1])/48,p=Math.hypot(h,f);p>1&&(h/=p,f/=p),$e.jx=h,$e.jy=f,e.style.transform=`translate(${h*40}px,${f*40}px)`};s.addEventListener("pointerdown",u=>{t=u.pointerId;try{s.setPointerCapture(t)}catch{}let h=s.getBoundingClientRect();n=[h.left+h.width/2,h.top+h.height/2],o(u),u.preventDefault()}),s.addEventListener("pointermove",u=>{u.pointerId===t&&o(u)});let l=u=>{u.pointerId===t&&(t=null,$e.jx=$e.jy=0,e.style.transform="")};s.addEventListener("pointerup",l),s.addEventListener("pointercancel",l);let a=Ot("c");a.addEventListener("pointerdown",u=>{i.set(u.pointerId,[u.clientX,u.clientY]);try{a.setPointerCapture(u.pointerId)}catch{}r=0}),a.addEventListener("pointermove",u=>{let h=i.get(u.pointerId);if(!h)return;let f=u.clientX-h[0],p=u.clientY-h[1];if(h[0]=u.clientX,h[1]=u.clientY,i.size===1)$e.yaw-=f*.0062,$e.pit=rn.clamp($e.pit+p*.0045,-.28,1.45);else{let v=[...i.values()],x=Math.hypot(v[0][0]-v[1][0],v[0][1]-v[1][1]);r&&($e.dist=rn.clamp($e.dist*r/x,1.8,42)),r=x}});let c=u=>{i.delete(u.pointerId),r=0};a.addEventListener("pointerup",c),a.addEventListener("pointercancel",c),a.addEventListener("wheel",u=>{$e.dist=rn.clamp($e.dist*(1+u.deltaY*.001),1.8,42),u.preventDefault()},{passive:!1}),addEventListener("keydown",u=>{$e.key[u.code]=1}),addEventListener("keyup",u=>{$e.key[u.code]=0}),addEventListener("contextmenu",u=>u.preventDefault()),Ot("br").onclick=()=>{$e.run=!$e.run,Ot("br").classList.toggle("on",$e.run)},Ot("bc").onclick=()=>{$e.top=!$e.top,Ot("bc").textContent=$e.top?"De cima":"De tr\xE1s",$e.top?($e.pit=1.02,$e.dist=17):($e.pit=.2,$e.dist=4.6)};{let u=["auto",...Object.keys(Ns)],h=()=>"Clima: "+(Ut&&!Ut.auto?Ns[Ut.tipo].nome:"Auto");Ot("bk").onclick=()=>{if(!Ut)return;let f=Ut.auto?0:u.indexOf(Ut.tipo),p=u[(f+1)%u.length];Ut.auto=p==="auto",p!=="auto"&&Ut.muda(p,!0),ys.set("ilha3d_cl",p==="auto"?"":p),Ot("bk").textContent=h()},setTimeout(function f(){if(!Ut)return setTimeout(f,500);Ot("bk").textContent=h()},500)}Ot("bf").onclick=()=>{if(!Tt)return;let u=uh[(uh.indexOf(Tt.sel)+1)%uh.length];Tt.troca(u),Ot("bf").textContent=f0[u],Ot("bu").style.display=u==="mao"?"none":""};{let u=Ot("bu"),h=p=>{Tt&&(Tt.seg=!0,Tt.usa(),u.classList.add("on"),p.preventDefault())},f=()=>{Tt&&(Tt.seg=!1),u.classList.remove("on")};u.addEventListener("pointerdown",h);for(let p of["pointerup","pointercancel","pointerleave"])u.addEventListener(p,f);addEventListener("keydown",p=>{p.code==="KeyE"&&!p.repeat&&h(p),p.code==="KeyQ"&&!p.repeat&&Ot("bf").click()}),addEventListener("keyup",p=>{p.code==="KeyE"&&f()})}Ot("bq").textContent=["Leve","M\xE9dio","Alto"][_n],Ot("bq").onclick=()=>xd((_n+1)%3)})();var ud=(s,e,t)=>{for(let n of gn){let i=s-n[0],r=e-n[1],o=Math.hypot(i,r),l=n[2]+t;o<l&&o>1e-4&&(s=n[0]+i/o*l,e=n[1]+r/o*l)}return[rn.clamp(s,-55,295),rn.clamp(e,-55,215)]},S0=(s,e,t)=>{let n=(e-s)%(2*Math.PI);return n>Math.PI&&(n-=2*Math.PI),n<-Math.PI&&(n+=2*Math.PI),s+n*t},E0=0,rd=0,mo=(s,e,t)=>{bt.uRip.value[E0=(E0+1)%12].set(s,e,Pn,t),bt.uNR.value=12},b0=(s,e)=>-Se.y(s,e),dr=(s,e)=>Math.atan2(Math.sin(s-e),Math.cos(s-e)),fo=null,F0=(s,e,t,n)=>{let i=Math.ceil(Math.hypot(t-s,n-e)/1.1);for(let r=1;r<i;r++)if(Se.y(s+(t-s)*r/i,e+(n-e)*r/i)<.03)return!1;return!0};function NM(s){if(s.userData.mats)return s.userData.mats;let e=[];return s.traverse(t=>{t.isMesh&&t.material.userData.u&&t.material.userData.u.uSw&&e.push(t.material.userData.u)}),s.userData.mats=e}function fd(s,e,t,n,i,r){let a=.35+.5*Math.sin(Pn*.7+s.x*.1)*Math.sin(Pn*.31),c=Math.sin(n),u=Math.cos(n),h=s.sw3||={x:0,z:0,vx:0,vz:0},f=(.86*u-.51*c)*a*.8+(s.tr||0)*-.1,p=(.86*c+.51*u)*a*.8-t*.22-(s.ac||0)*.05,v=Math.min(i,.033);h.vx+=((f-h.x)*60-h.vx*7)*v,h.vz+=((p-h.z)*60-h.vz*7)*v,h.x+=h.vx*v,h.z+=h.vz*v;let x=-Math.min(1.3,Math.abs(h.z))*.1+(t>.5?Math.sin(s.an.ph*4*Math.PI)*.1*Math.min(1.6,t*.4):0);for(let g of NM(e))g.uSw.value.set(rn.clamp(h.x,-1.1,1.1)*r,x*r,rn.clamp(h.z,-1.3,1.1)*r),g.uFT.value=Pn}function U0(s,e){Tt.antes(s);let t=$e.key,n=$e.jx+(t.KeyD||t.ArrowRight?1:0)-(t.KeyA||t.ArrowLeft?1:0),i=$e.jy+(t.KeyS||t.ArrowDown?1:0)-(t.KeyW||t.ArrowUp?1:0),r=Math.min(1,Math.hypot(n,i)),o=$e.run||t.ShiftLeft,l=i0(he.x,he.z,e,rn.smoothstep(-Se.y(he.x,he.z),.25,3.2)*rn.lerp(.06,1,Se.s(Se.o,he.x,he.z))),a=Se.y(he.x,he.z),c=l-a;he.swim=c>1.25||he.swim&&c>1.1;let u=he.swim?1.5:(o?5.2:1.55)*(c>.25?rn.clamp(1.15-c*.55,.4,1):1),h=r>.12?Math.abs(dr(he.a,Math.atan2(n,i)+$e.yaw)):0,f=r>.12?u*(o?Math.max(.75,r):r)*(o?1-.55*rn.smoothstep(h,.5,2.2):1)*(Tt.uso&&Tt.uso.tipo!=="tocha"?0:1):0,p=he.v;he.v+=(f-he.v)*Math.min(1,s*(f>he.v?5:6.5));let v=he.a;if(r>.12&&!(Tt.uso&&Tt.uso.tipo!=="tocha")){let d=dr(he.a,Math.atan2(n,i)+$e.yaw),y=he.swim?2.4:14/Math.max(1.4,he.v);he.a-=rn.clamp(d*(he.v>3?6:8.5),-y,y)*s}on.get("v")&&(he.v=+on.get("v"));let x=he.x,g=he.z;[he.x,he.z]=ud(he.x+Math.sin(he.a)*he.v*s,he.z+Math.cos(he.a)*he.v*s,.28);let m=Math.max(Se.y(he.x,he.z),he.swim?l+r0(Se,he.x,he.z,e)-.93:-99);he.y+=(m-he.y)*Math.min(1,s*14),s>0&&(he.tr=(he.tr||0)+(dr(he.a,v)/s-(he.tr||0))*Math.min(1,s*7),he.ac=(he.ac||0)+((he.v-p)/s-(he.ac||0))*Math.min(1,s*6)),Ei.position.set(he.x,he.y,he.z),Ei.rotation.order="YXZ",Ei.rotation.y=he.a,Ei.rotation.z=he.swim?0:rn.clamp(-he.tr*he.v*.03,-.32,.32);let M=s>0?Math.min(he.v,Math.hypot(he.x-x,he.z-g)/s+.15):he.v,R=Math.sin(he.a),_=Math.cos(he.a),T=0,w=9;for(let d of[...Ti,...Yi.L]){let y=Math.hypot(d.x-he.x,d.z-he.z);if(y<w){let I=dr(Math.atan2(d.x-he.x,d.z-he.z),he.a);Math.abs(I)<1.7&&(w=y,T=I)}}if(he.lk=(he.lk||0)+(T-(he.lk||0))*Math.min(1,s*3.5),he.an.update(s,M<.16?0:M,he.swim,{uso:Tt.uso,fer:Tt.sel,pos:he,turn:he.tr,acc:he.ac,look:he.lk,ground:(d,y)=>Se.y(he.x+d*_+y*R,he.z+y*_-d*R)-he.y,passo:(d,y,I)=>{let P=he.x+y.x*_+(y.z+.06)*R,L=he.z+(y.z+.06)*_-y.x*R;b0(P,L)>.02?(mo(P,L,Math.min(1,.35+I*.13)),Hn.solta(P,.02,L,Math.min(26,5+I*5|0),.55+I*.28,R*I*.3,_*I*.3)):As.poe(P,L,he.a+(d==="L"?.12:-.12),Pn,0,.27)}}),rd-=s,c>.28&&M>.25&&rd<0&&(rd=he.swim?.34:.42,mo(he.x+R*.25,he.z+_*.25,he.swim?.75:.5),he.swim&&Hn.solta(he.x+R*.75,he.y+.9,he.z+_*.75,7,.75,R*.5,_*.5)),fd(he,Ei,M,he.a,s,1),Tt.mao(s,e),B0(s),!fo){fo=[];for(let d=0;d<6e4&&fo.length<160;d++){let y=qe(d,611)*240,I=qe(d,613)*150,P=Se.y(y,I);if(P>-.02&&P<.03&&Se.s(Se.rio,y,I)>.8){let H=Se.y(y-.6,I)-Se.y(y+.6,I),D=Se.y(y,I-.6)-Se.y(y,I+.6),U=Math.hypot(H,D)||1,z=y-H/U*.66,W=I-D/U*.66;gn.some(G=>Math.hypot(G[0]-z,G[1]-W)<G[2]+1)||fo.push([z,W,Math.atan2(H,D)])}}}for(let d of Ti){let y=he.x-d.x,I=he.z-d.z,P=Math.hypot(y,I),L=d.a,H=d.v;if(d.t-=s,P<3.4&&d.tv<5)d.medoP=1.8,d.tv=7.4,d.act="pe",d.goal=null,d.ta=Math.atan2(-y,-I)+(qe(e*9,d.id)-.5)*.9,d.t=2.2+qe(e,d.id)*1.5;else if(d.medoP>0)d.medoP-=s;else if(!Yi.lobo(d,s,e)){if(d.goal){let ie=d.goal[0]-d.x,X=d.goal[1]-d.z,K=Math.hypot(ie,X);K<.18||d.t<-40?(d.tv=0,d.ta=d.goal[2],d.a=S0(d.a,d.ta,Math.min(1,s*2.4)),(Math.abs(dr(d.ta,d.a))<.2||d.t<-40)&&(d.act="bebe",d.t=7+qe(e,d.id)*4,d.goal=null)):(d.ta=Math.atan2(ie,X),d.tv=K>7?3.1:Math.min(1.15,.3+K*.6))}else if(d.t<=0){let ie=qe(e*97,d.id*7),X=qe(e*53,d.id*3+1),K=Math.hypot(d.hx-d.x,d.hz-d.z);if(d.act==="uiva")d.act="senta",d.t=4+ie*4;else if(ie<.44){if(d.tv=0,d.act=X<.28?"pe":X<.5?"senta":X<.72?"fareja":X<.84?"uiva":"deita",d.t={pe:4,senta:9,fareja:5,uiva:6,deita:16}[d.act]*(.7+ie),d.act==="uiva")for(let ce of Ti)ce!==d&&!ce.goal&&ce.tv<3.5&&Math.hypot(ce.x-d.x,ce.z-d.z)<45&&(ce.tv=0,ce.act="senta",ce.t=1+qe(ce.id,e*11)*2,ce.eco=1)}else if(ie<.58){let ce=null,pe=70;for(let Pe of fo){if(!F0(d.x,d.z,Pe[0],Pe[1]))continue;let Z=Math.hypot(Pe[0]-d.x,Pe[1]-d.z)+qe(Pe[0]*9,e*7)*14;Z<pe&&!Ti.some(ve=>ve!==d&&Math.hypot(ve.x-Pe[0],ve.z-Pe[1])<2.4)&&(pe=Z,ce=Pe)}d.act="pe",d.goal=ce,d.t=ce?0:1}else d.act="pe",d.tv=ie>.95?7:ie>.76?3.1:1.15,d.t=3+X*6,d.ta=K>16?Math.atan2(d.hx-d.x,d.hz-d.z):d.a+(X-.5)*3;d.eco&&d.act!=="uiva"&&(d.eco=0,d.tv=0,d.goal=null,d.act="uiva",d.t=5)}}if(on.get("wv")&&(d.tv=+on.get("wv")),on.get("wa")&&(d.tv=0,d.goal=null,d.act=on.get("wa")),d.an.act=d.act||"pe",d.an.baixo=d.caca&&d.baixo,d.tv>0&&!d.goal){let ie=0;for(let X of[0,.45,-.45,.9,-.9,1.5,-1.5,2.2,-2.2,3]){let K=d.ta+X,ce=d.v>3?1.7:1,pe=Math.sin(K),Pe=Math.cos(K);if(Se.y(d.x+pe*1.2,d.z+Pe*1.2)>.05&&Se.y(d.x+pe*2.7*ce,d.z+Pe*2.7*ce)>.05){X&&(d.ta=K,d.t=Math.max(d.t,.8)),ie=1;break}}ie||(d.ta=d.a+2,Se.y(d.x,d.z)<.05&&(d.ta=Math.atan2(Se.y(d.x+1.5,d.z)-Se.y(d.x-1.5,d.z),Se.y(d.x,d.z+1.5)-Se.y(d.x,d.z-1.5)),d.tv=Math.max(d.tv,1.15)))}let D=Math.abs(d.an.P.dy)>.1&&d.v<.5,U=D?0:d.tv;d.v+=(U-d.v)*Math.min(1,s*(U>d.v?2.4:3.6)),U>.1&&(d.a=S0(d.a,d.ta,Math.min(1,s*(d.v>3.5?3:2)))),[d.x,d.z]=ud(d.x+Math.sin(d.a)*d.v*s,d.z+Math.cos(d.a)*d.v*s,.4),d.y=Math.max(Se.y(d.x,d.z),-.46),d.g.position.set(d.x,d.y,d.z),d.g.rotation.order="YXZ",d.g.rotation.y=d.a,s>0&&(d.tr=(d.tr||0)+(dr(d.a,L)/s-(d.tr||0))*Math.min(1,s*6),d.ac=(d.ac||0)+((d.v-H)/s-(d.ac||0))*Math.min(1,s*5)),d.g.rotation.z=rn.clamp(-d.tr*d.v*.02,-.22,.22);let z=Math.sin(d.a),W=Math.cos(d.a),G=Math.hypot(d.x-st.position.x,d.z-st.position.z);if(d.g.visible=G<110&&(G<12||(bi.center.set(d.x,d.y+.5,d.z),bi.radius=2,po.intersectsSphere(bi))),d.g.visible){let ie=0;P<12&&(ie=rn.clamp(dr(Math.atan2(y,I),d.a),-1,1)),d.lk=(d.lk||0)+(ie-(d.lk||0))*Math.min(1,s*3),d.an.update(s,d.v<.12?0:d.v/d.s,(X,K)=>(Se.y(d.x+(X*W+K*z)*d.s,d.z+(K*W-X*z)*d.s)-d.y)/d.s,d.lk,d.tr,G<26?(X,K,ce)=>{let pe=d.x+X*W+K*z,Pe=d.z+K*W-X*z;b0(pe,Pe)>.02?(mo(pe,Pe,.4),Hn.solta(pe,.02,Pe,4+ce|0,.5+ce*.15)):As.poe(pe,Pe,d.a,Pn,1,.105)}:null),d.act==="bebe"&&G<30&&(d.rb=(d.rb||0)-s,d.rb<0&&d.an.P.nk>1&&(d.rb=.75,mo(d.x+z*.8,d.z+W*.8,.22))),G<40&&fd(d,d.g,d.v,d.a,s,.55),d.g.traverse(X=>{X.userData.base&&Eh(X,G)})}}Yi.fc=gd,Yi.passo(s,e),Hn.up(s),ld.up(e),As.u.uT.value=Pn}var Ta=new F,dd=new F,pd=!0;function FM(s){let e=he.swim?1.25:1.42;Ta.lerp(dd.set(he.x,he.y+e,he.z),pd?1:Math.min(1,s*12));let t=Math.sin($e.pit),n=Math.cos($e.pit),i=$e.dist,r=st.position;for(let f=0;f<6&&(r.set(Ta.x-0+Math.sin($e.yaw)*n*i,Ta.y+t*i,Ta.z+Math.cos($e.yaw)*n*i),!(r.y>Math.max(Se.y(r.x,r.z),0)+.28));f++)i*=.82;if(r.y=Math.max(r.y,Math.max(Se.y(r.x,r.z),0)+.28),pd=!1,st.lookAt(Ta),window.__d.camSet){let f=window.__d.camSet;st.position.set(f[0],f[1],f[2]),st.lookAt(f[3],f[4],f[5])}st.updateMatrixWorld(),bt.uSunV.value.copy(Ms).transformDirection(st.matrixWorldInverse),wh.userData.u.uC.value.set(he.x,0,he.z),qi.material.uniforms.uC.value.copy(st.position).addScaledVector(dd.set(-Math.sin($e.yaw),0,-Math.cos($e.yaw)),5);let o=ot.shR*2/ot.sh,l=new F(he.x,he.y,he.z).addScaledVector(new F(-Math.sin($e.yaw),0,-Math.cos($e.yaw)),ot.shR*.45),a=un.shadow.camera;un.target.position.copy(l),un.position.copy(l).addScaledVector(Ms,70);let c=new ke().lookAt(un.position,un.target.position,a.up),u=c.clone().invert(),h=l.clone().applyMatrix4(u);h.x=Math.round(h.x/o)*o,h.y=Math.round(h.y/o)*o,h.applyMatrix4(c),un.position.add(h.clone().sub(l)),un.target.position.copy(h),un.target.updateMatrixWorld(),Si.uShC.value.set(l.x,l.z,ot.shR,0),Si.uLT.value=Pn,bt.uCamD.value=$e.dist>9?0:i,bt.uPl.value.set(he.x,$e.dist>9?0:1,he.z)}var hn=new $t,xs=new nt,Ra=new Qn,T0=new nt;function UM(){let s=ui.uniforms;hn.copy(st,!1),hn.position.set(st.position.x,-st.position.y,st.position.z);let e=new F;st.getWorldDirection(e),e.y*=-1,hn.up.set(0,-1,0).applyQuaternion(st.quaternion);let t=new F(0,1,0).applyQuaternion(st.quaternion);hn.up.set(t.x,-t.y,t.z).multiplyScalar(1),hn.lookAt(e.add(hn.position)),hn.updateMatrixWorld(),hn.projectionMatrix.copy(st.projectionMatrix),s.uPV.value.multiplyMatrices(hn.projectionMatrix,hn.matrixWorldInverse),Ra.setFromNormalAndCoplanarPoint(new F(0,1,0),new F(0,.02,0)).applyMatrix4(hn.matrixWorldInverse),xs.set(Ra.normal.x,Ra.normal.y,Ra.normal.z,Ra.constant);let n=hn.projectionMatrix.elements;T0.set((Math.sign(xs.x)+n[8])/n[0],(Math.sign(xs.y)+n[9])/n[5],-1,(1+n[10])/n[14]),xs.multiplyScalar(2/xs.dot(T0)),n[2]=xs.x,n[6]=xs.y,n[10]=xs.z+1-.002,n[14]=xs.w,hn.projectionMatrixInverse.copy(hn.projectionMatrix).invert();let i=[uo,Fs.m,...ei.w,ei.ring,Hn.m,qi,wh,As.m,...Ut.objs,Ut.raio,Tt.fogo,Tt.las.m],r=i.map(u=>u.visible);i.forEach(u=>{u.visible=!1});let o=wt.background,l=ht.shadowMap.autoUpdate;wt.background=null,ht.shadowMap.autoUpdate=!1;let a=new Fe;ht.getClearColor(a);let c=ht.getClearAlpha();ht.setClearColor(0,0),ht.setRenderTarget(pr),ht.clear(),ht.render(wt,hn),ht.setRenderTarget(null),ht.setClearColor(a,c),wt.background=o,ht.shadowMap.autoUpdate=l,i.forEach((u,h)=>{u.visible=r[h]}),s.tR.value=pr.texture}var Pn=on.get("t")?+on.get("t"):0,od=0,Ca=0,md=0,Pa=0,ad=0,gd=0;function Ad(s){let e=Math.min(.05,Math.max(.001,od?(s-od)/1e3:.016));od=s,Pn+=e,bt.uT.value=Pn,U0(e,Pn),FM(e),Tt.treme>.01&&(st.position.x+=Math.sin(Pn*71)*.02*Tt.treme,st.position.y+=Math.sin(Pn*83)*.026*Tt.treme,st.updateMatrixWorld()),Ut.passo(e,st),As.neve=Ut.acu,qi.visible=Ut.v.luz>.4,DM(e);let t=st.position;Math.abs(t.x-fi[0])+Math.abs(t.z-fi[1])+Math.abs($e.yaw-fi[2])*8+Math.abs($e.pit-fi[3])*6>.5&&(Th(),fi=[t.x,t.z,$e.yaw,$e.pit]),ht.info.reset(),ht.shadowMap.autoUpdate=!1;let i=gd++%2===0,r=ui.uniforms,o=pr&&bh.perto;if(ht.shadowMap.needsUpdate=!1,o&&(!i||r.uRefl.value<=0)&&UM(),r.uRefl.value=o?Math.min(1,r.uRefl.value+(gd<4?1:.05)):0,ht.shadowMap.needsUpdate=i,!ot.pos){st.layers.set(0),ht.render(wt,st);return}st.layers.set(0),ht.setRenderTarget(hi.A),ht.autoClear=!0,ht.render(wt,st),hi.copy();let l=wt.background,a=ui.uniforms;a.tC.value=hi.A.texture,a.tD.value=hi.A.depthTexture,a.uNF.value.set(st.near,st.far),Hn.u.tD.value=qi.material.uniforms.tD.value=Ut.u.tD.value=Tt.fogo.userData.u.tD.value=hi.A.depthTexture,wt.background=null,wt.matrixWorldAutoUpdate=!1,ht.shadowMap.needsUpdate=!1,ht.autoClear=!1,st.layers.set(2),ht.setRenderTarget(hi.B),ht.render(wt,st),st.layers.set(0),wt.background=l,wt.matrixWorldAutoUpdate=!0,ht.autoClear=!0,Ia.copy(Ms).multiplyScalar(900).add(st.position).project(st);let c=st.getWorldDirection(dd).dot(Ms),u=ot.ray&&c>.1&&Ut.v.luz>.35?rn.smoothstep(1.9-Math.max(Math.abs(Ia.x),Math.abs(Ia.y)),0,1.1)*1.15:0;R0.set(Ia.x*.5+.5,Ia.y*.5+.5),hi.finish(R0,u,ht.toneMappingExposure),ht.setRenderTarget(null)}var Ia=new F,R0=new Ne;function H0(){let s=[Ei,...Ti.map(t=>t.g),...Yi.L.map(t=>t.g)];s.forEach(t=>{t.visible=!1});let e=[];for(let t of mr){let n=t.sh||t.lod[0].filter(i=>i.castShadow);for(let i of n)e.push([i,i.count,i.visible]),t.list.forEach((r,o)=>i.setMatrixAt(o,r.m)),i.count=t.list.length,i.visible=!0,i.instanceMatrix.needsUpdate=!0}return()=>{s.forEach(t=>{t.visible=!0}),fi[0]=1e9}}var _h=1,xh=0,Ah=0,yh=0,O0=0;function Fa(s){O0||requestAnimationFrame(Fa);let e=s-(Fa.p??s-16);if(e<10)return;Fa.p=s;let t=performance.now();if(Ad(s),yh+=performance.now()-t,e>400||document.hidden){Ca=Pa=yh=0;return}if(Ca+=e,Pa++,Ca<700)return;let n=Ca/Pa,i=yh/Pa;if(md=Math.round(1e3/n),Ca=Pa=yh=0,Ot("fps").textContent=md+" qps"+($n<.99?" \xB7 "+Math.round($n*100)+"%":""),!on.get("fix"))if(n>20.5){if(Ah=0,++ad<2)return;ad=0,xh&&s-xh<9e3&&(_h=Math.max(.5,$n-.05)),xh=0,$n>(_n?.56:.71)&&i<n*.75?($n=Math.max(_n?.55:.7,$n*rn.clamp(Math.sqrt(17.5/n),.8,.94)),ys.set("ilha3d_r"+_n,$n.toFixed(2)),Ha()):_n>0&&n>31&&xd(_n-1)}else ad=0,n<17.6&&$n<_h-.01?++Ah>9&&(Ah=0,$n=Math.min(_h,$n+.06),xh=s,ys.set("ilha3d_r"+_n,$n.toFixed(2)),Ha()):Ah=0}window.__d={U:bt,LU:Si,get resp(){return Hn},get peg(){return As},anel:mo,solids:gn,sim:(s,e=.04)=>{for(let t=0;t<s;t++)Pn+=e,U0(e,Pn);pd=!0,fi[0]=1e9},sets:mr,get chunks(){return ei},C:$e,get P(){return he},get W(){return Ti},get F(){return Yi},get K(){return Ut},get E(){return Tt},abala:B0,arv:Oa,NIVEL:I0,R:ht,ter:Se,frame:Ad,scene:wt,cam:st,setQ:xd,place:Th,loop:s=>{O0=1,Fa(s)},get fps(){return md},get gr(){return Fs},get pos(){return hi},vis:bh};})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
