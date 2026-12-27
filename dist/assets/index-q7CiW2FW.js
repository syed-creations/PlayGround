(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const r of i)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(i){const r={};return i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?r.credentials="include":i.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(i){if(i.ep)return;i.ep=!0;const r=e(i);fetch(i.href,r)}})();const So="180",Eh=0,il=1,wh=2,Ec=1,wc=2,Un=3,zn=0,Ze=1,ze=2,Kn=0,vi=1,nn=2,sl=3,rl=4,Th=5,ui=100,Ah=101,Rh=102,Ch=103,Ph=104,Lh=200,Dh=201,Ih=202,Uh=203,Ra=204,Ca=205,Nh=206,Fh=207,Oh=208,Bh=209,zh=210,kh=211,Hh=212,Gh=213,Vh=214,Pa=0,La=1,Da=2,ji=3,Ia=4,Ua=5,Na=6,Fa=7,bo=0,Wh=1,Xh=2,Jn=0,qh=1,Yh=2,$h=3,Eo=4,Zh=5,Kh=6,Jh=7,Tc=300,Qi=301,ts=302,Oa=303,Ba=304,Br=306,Is=1e3,mi=1001,za=1002,sn=1003,jh=1004,$s=1005,Mn=1006,Xr=1007,gi=1008,En=1009,Ac=1010,Rc=1011,Us=1012,wo=1013,Si=1014,yn=1015,Vs=1016,To=1017,Ao=1018,Ns=1020,Cc=35902,Pc=35899,Lc=1021,Dc=1022,mn=1023,Fs=1026,Os=1027,Ro=1028,Co=1029,Ic=1030,Po=1031,Lo=1033,wr=33776,Tr=33777,Ar=33778,Rr=33779,ka=35840,Ha=35841,Ga=35842,Va=35843,Wa=36196,Xa=37492,qa=37496,Ya=37808,$a=37809,Za=37810,Ka=37811,Ja=37812,ja=37813,Qa=37814,to=37815,eo=37816,no=37817,io=37818,so=37819,ro=37820,ao=37821,oo=36492,lo=36494,co=36495,ho=36283,uo=36284,fo=36285,po=36286,Qh=3200,tu=3201,Do=0,eu=1,Zn="",Be="srgb",es="srgb-linear",Lr="linear",fe="srgb",Ai=7680,al=519,nu=512,iu=513,su=514,Uc=515,ru=516,au=517,ou=518,lu=519,mo=35044,ol="300 es",Sn=2e3,Dr=2001;class ss{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const i=n[t];if(i!==void 0){const r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,t);t.target=null}}}const ke=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let ll=1234567;const As=Math.PI/180,Bs=180/Math.PI;function bn(){const s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ke[s&255]+ke[s>>8&255]+ke[s>>16&255]+ke[s>>24&255]+"-"+ke[t&255]+ke[t>>8&255]+"-"+ke[t>>16&15|64]+ke[t>>24&255]+"-"+ke[e&63|128]+ke[e>>8&255]+"-"+ke[e>>16&255]+ke[e>>24&255]+ke[n&255]+ke[n>>8&255]+ke[n>>16&255]+ke[n>>24&255]).toLowerCase()}function $t(s,t,e){return Math.max(t,Math.min(e,s))}function Io(s,t){return(s%t+t)%t}function cu(s,t,e,n,i){return n+(s-t)*(i-n)/(e-t)}function hu(s,t,e){return s!==t?(e-s)/(t-s):0}function Rs(s,t,e){return(1-e)*s+e*t}function uu(s,t,e,n){return Rs(s,t,1-Math.exp(-e*n))}function du(s,t=1){return t-Math.abs(Io(s,t*2)-t)}function fu(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function pu(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function mu(s,t){return s+Math.floor(Math.random()*(t-s+1))}function gu(s,t){return s+Math.random()*(t-s)}function _u(s){return s*(.5-Math.random())}function vu(s){s!==void 0&&(ll=s);let t=ll+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function xu(s){return s*As}function Mu(s){return s*Bs}function yu(s){return(s&s-1)===0&&s!==0}function Su(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function bu(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Eu(s,t,e,n,i){const r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),u=o((t+n)/2),h=r((t-n)/2),d=o((t-n)/2),m=r((n-t)/2),g=o((n-t)/2);switch(i){case"XYX":s.set(a*u,l*h,l*d,a*c);break;case"YZY":s.set(l*d,a*u,l*h,a*c);break;case"ZXZ":s.set(l*h,l*d,a*u,a*c);break;case"XZX":s.set(a*u,l*g,l*m,a*c);break;case"YXY":s.set(l*m,a*u,l*g,a*c);break;case"ZYZ":s.set(l*g,l*m,a*u,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function pn(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function ce(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const Xe={DEG2RAD:As,RAD2DEG:Bs,generateUUID:bn,clamp:$t,euclideanModulo:Io,mapLinear:cu,inverseLerp:hu,lerp:Rs,damp:uu,pingpong:du,smoothstep:fu,smootherstep:pu,randInt:mu,randFloat:gu,randFloatSpread:_u,seededRandom:vu,degToRad:xu,radToDeg:Mu,isPowerOfTwo:yu,ceilPowerOfTwo:Su,floorPowerOfTwo:bu,setQuaternionFromProperEuler:Eu,normalize:ce,denormalize:pn};class ft{constructor(t=0,e=0){ft.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=$t(this.x,t.x,e.x),this.y=$t(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=$t(this.x,t,e),this.y=$t(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar($t(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos($t(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*i+t.x,this.y=r*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ws{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,o,a){let l=n[i+0],c=n[i+1],u=n[i+2],h=n[i+3];const d=r[o+0],m=r[o+1],g=r[o+2],_=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h;return}if(a===1){t[e+0]=d,t[e+1]=m,t[e+2]=g,t[e+3]=_;return}if(h!==_||l!==d||c!==m||u!==g){let f=1-a;const p=l*d+c*m+u*g+h*_,b=p>=0?1:-1,M=1-p*p;if(M>Number.EPSILON){const T=Math.sqrt(M),A=Math.atan2(T,p*b);f=Math.sin(f*A)/T,a=Math.sin(a*A)/T}const v=a*b;if(l=l*f+d*v,c=c*f+m*v,u=u*f+g*v,h=h*f+_*v,f===1-a){const T=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=T,c*=T,u*=T,h*=T}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,i,r,o){const a=n[i],l=n[i+1],c=n[i+2],u=n[i+3],h=r[o],d=r[o+1],m=r[o+2],g=r[o+3];return t[e]=a*g+u*h+l*m-c*d,t[e+1]=l*g+u*d+c*h-a*m,t[e+2]=c*g+u*m+a*d-l*h,t[e+3]=u*g-a*h-l*d-c*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(i/2),h=a(r/2),d=l(n/2),m=l(i/2),g=l(r/2);switch(o){case"XYZ":this._x=d*u*h+c*m*g,this._y=c*m*h-d*u*g,this._z=c*u*g+d*m*h,this._w=c*u*h-d*m*g;break;case"YXZ":this._x=d*u*h+c*m*g,this._y=c*m*h-d*u*g,this._z=c*u*g-d*m*h,this._w=c*u*h+d*m*g;break;case"ZXY":this._x=d*u*h-c*m*g,this._y=c*m*h+d*u*g,this._z=c*u*g+d*m*h,this._w=c*u*h-d*m*g;break;case"ZYX":this._x=d*u*h-c*m*g,this._y=c*m*h+d*u*g,this._z=c*u*g-d*m*h,this._w=c*u*h+d*m*g;break;case"YZX":this._x=d*u*h+c*m*g,this._y=c*m*h+d*u*g,this._z=c*u*g-d*m*h,this._w=c*u*h-d*m*g;break;case"XZY":this._x=d*u*h-c*m*g,this._y=c*m*h-d*u*g,this._z=c*u*g+d*m*h,this._w=c*u*h+d*m*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],u=e[6],h=e[10],d=n+a+h;if(d>0){const m=.5/Math.sqrt(d+1);this._w=.25/m,this._x=(u-l)*m,this._y=(r-c)*m,this._z=(o-i)*m}else if(n>a&&n>h){const m=2*Math.sqrt(1+n-a-h);this._w=(u-l)/m,this._x=.25*m,this._y=(i+o)/m,this._z=(r+c)/m}else if(a>h){const m=2*Math.sqrt(1+a-n-h);this._w=(r-c)/m,this._x=(i+o)/m,this._y=.25*m,this._z=(l+u)/m}else{const m=2*Math.sqrt(1+h-n-a);this._w=(o-i)/m,this._x=(r+c)/m,this._y=(l+u)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs($t(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+o*a+i*c-r*l,this._y=i*u+o*l+r*a-n*c,this._z=r*u+o*c+n*l-i*a,this._w=o*u-n*a-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,i=this._y,r=this._z,o=this._w;let a=o*t._w+n*t._x+i*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;const l=1-a*a;if(l<=Number.EPSILON){const m=1-e;return this._w=m*o+e*this._w,this._x=m*n+e*this._x,this._y=m*i+e*this._y,this._z=m*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),u=Math.atan2(c,a),h=Math.sin((1-e)*u)/c,d=Math.sin(e*u)/c;return this._w=o*h+this._w*d,this._x=n*h+this._x*d,this._y=i*h+this._y*d,this._z=r*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class U{constructor(t=0,e=0,n=0){U.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(cl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(cl.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*i-a*n),u=2*(a*e-r*i),h=2*(r*n-o*e);return this.x=e+l*c+o*h-a*u,this.y=n+l*u+a*c-r*h,this.z=i+l*h+r*u-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=$t(this.x,t.x,e.x),this.y=$t(this.y,t.y,e.y),this.z=$t(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=$t(this.x,t,e),this.y=$t(this.y,t,e),this.z=$t(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar($t(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=i*l-r*a,this.y=r*o-n*l,this.z=n*a-i*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return qr.copy(this).projectOnVector(t),this.sub(qr)}reflect(t){return this.sub(qr.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos($t(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const qr=new U,cl=new Ws;class Xt{constructor(t,e,n,i,r,o,a,l,c){Xt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,l,c)}set(t,e,n,i,r,o,a,l,c){const u=this.elements;return u[0]=t,u[1]=i,u[2]=a,u[3]=e,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],h=n[7],d=n[2],m=n[5],g=n[8],_=i[0],f=i[3],p=i[6],b=i[1],M=i[4],v=i[7],T=i[2],A=i[5],C=i[8];return r[0]=o*_+a*b+l*T,r[3]=o*f+a*M+l*A,r[6]=o*p+a*v+l*C,r[1]=c*_+u*b+h*T,r[4]=c*f+u*M+h*A,r[7]=c*p+u*v+h*C,r[2]=d*_+m*b+g*T,r[5]=d*f+m*M+g*A,r[8]=d*p+m*v+g*C,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8];return e*o*u-e*a*c-n*r*u+n*a*l+i*r*c-i*o*l}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],h=u*o-a*c,d=a*l-u*r,m=c*r-o*l,g=e*h+n*d+i*m;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return t[0]=h*_,t[1]=(i*c-u*n)*_,t[2]=(a*n-i*o)*_,t[3]=d*_,t[4]=(u*e-i*l)*_,t[5]=(i*r-a*e)*_,t[6]=m*_,t[7]=(n*l-c*e)*_,t[8]=(o*e-n*r)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-i*c,i*l,-i*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Yr.makeScale(t,e)),this}rotate(t){return this.premultiply(Yr.makeRotation(-t)),this}translate(t,e){return this.premultiply(Yr.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Yr=new Xt;function Nc(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function Ir(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function wu(){const s=Ir("canvas");return s.style.display="block",s}const hl={};function zs(s){s in hl||(hl[s]=!0,console.warn(s))}function Tu(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}const ul=new Xt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),dl=new Xt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Au(){const s={enabled:!0,workingColorSpace:es,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===fe&&(i.r=Bn(i.r),i.g=Bn(i.g),i.b=Bn(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===fe&&(i.r=Ki(i.r),i.g=Ki(i.g),i.b=Ki(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Zn?Lr:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,r){return zs("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(i,r)},toWorkingColorSpace:function(i,r){return zs("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(i,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[es]:{primaries:t,whitePoint:n,transfer:Lr,toXYZ:ul,fromXYZ:dl,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Be},outputColorSpaceConfig:{drawingBufferColorSpace:Be}},[Be]:{primaries:t,whitePoint:n,transfer:fe,toXYZ:ul,fromXYZ:dl,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Be}}}),s}const ie=Au();function Bn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Ki(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let Ri;class Ru{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ri===void 0&&(Ri=Ir("canvas")),Ri.width=t.width,Ri.height=t.height;const i=Ri.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=Ri}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Ir("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=Bn(r[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Bn(e[n]/255)*255):e[n]=Bn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Cu=0;class Uo{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Cu++}),this.uuid=bn(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push($r(i[o].image)):r.push($r(i[o]))}else r=$r(i);n.url=r}return e||(t.images[this.uuid]=n),n}}function $r(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Ru.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Pu=0;const Zr=new U;class Ge extends ss{constructor(t=Ge.DEFAULT_IMAGE,e=Ge.DEFAULT_MAPPING,n=mi,i=mi,r=Mn,o=gi,a=mn,l=En,c=Ge.DEFAULT_ANISOTROPY,u=Zn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Pu++}),this.uuid=bn(),this.name="",this.source=new Uo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ft(0,0),this.repeat=new ft(1,1),this.center=new ft(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Zr).x}get height(){return this.source.getSize(Zr).y}get depth(){return this.source.getSize(Zr).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Tc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Is:t.x=t.x-Math.floor(t.x);break;case mi:t.x=t.x<0?0:1;break;case za:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Is:t.y=t.y-Math.floor(t.y);break;case mi:t.y=t.y<0?0:1;break;case za:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Ge.DEFAULT_IMAGE=null;Ge.DEFAULT_MAPPING=Tc;Ge.DEFAULT_ANISOTROPY=1;class pe{constructor(t=0,e=0,n=0,i=1){pe.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r;const l=t.elements,c=l[0],u=l[4],h=l[8],d=l[1],m=l[5],g=l[9],_=l[2],f=l[6],p=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-_)<.01&&Math.abs(g-f)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+_)<.1&&Math.abs(g+f)<.1&&Math.abs(c+m+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const M=(c+1)/2,v=(m+1)/2,T=(p+1)/2,A=(u+d)/4,C=(h+_)/4,R=(g+f)/4;return M>v&&M>T?M<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(M),i=A/n,r=C/n):v>T?v<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(v),n=A/i,r=R/i):T<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(T),n=C/r,i=R/r),this.set(n,i,r,e),this}let b=Math.sqrt((f-g)*(f-g)+(h-_)*(h-_)+(d-u)*(d-u));return Math.abs(b)<.001&&(b=1),this.x=(f-g)/b,this.y=(h-_)/b,this.z=(d-u)/b,this.w=Math.acos((c+m+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=$t(this.x,t.x,e.x),this.y=$t(this.y,t.y,e.y),this.z=$t(this.z,t.z,e.z),this.w=$t(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=$t(this.x,t,e),this.y=$t(this.y,t,e),this.z=$t(this.z,t,e),this.w=$t(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar($t(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Lu extends ss{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Mn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new pe(0,0,t,e),this.scissorTest=!1,this.viewport=new pe(0,0,t,e);const i={width:t,height:e,depth:n.depth},r=new Ge(i);this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){const e={minFilter:Mn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const i=Object.assign({},t.textures[e].image);this.textures[e].source=new Uo(i)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class bi extends Lu{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Fc extends Ge{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=sn,this.minFilter=sn,this.wrapR=mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Du extends Ge{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=sn,this.minFilter=sn,this.wrapR=mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class wi{constructor(t=new U(1/0,1/0,1/0),e=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(hn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(hn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=hn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,hn):hn.fromBufferAttribute(r,o),hn.applyMatrix4(t.matrixWorld),this.expandByPoint(hn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Zs.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Zs.copy(n.boundingBox)),Zs.applyMatrix4(t.matrixWorld),this.union(Zs)}const i=t.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,hn),hn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(cs),Ks.subVectors(this.max,cs),Ci.subVectors(t.a,cs),Pi.subVectors(t.b,cs),Li.subVectors(t.c,cs),Hn.subVectors(Pi,Ci),Gn.subVectors(Li,Pi),si.subVectors(Ci,Li);let e=[0,-Hn.z,Hn.y,0,-Gn.z,Gn.y,0,-si.z,si.y,Hn.z,0,-Hn.x,Gn.z,0,-Gn.x,si.z,0,-si.x,-Hn.y,Hn.x,0,-Gn.y,Gn.x,0,-si.y,si.x,0];return!Kr(e,Ci,Pi,Li,Ks)||(e=[1,0,0,0,1,0,0,0,1],!Kr(e,Ci,Pi,Li,Ks))?!1:(Js.crossVectors(Hn,Gn),e=[Js.x,Js.y,Js.z],Kr(e,Ci,Pi,Li,Ks))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,hn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(hn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Rn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Rn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Rn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Rn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Rn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Rn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Rn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Rn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Rn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Rn=[new U,new U,new U,new U,new U,new U,new U,new U],hn=new U,Zs=new wi,Ci=new U,Pi=new U,Li=new U,Hn=new U,Gn=new U,si=new U,cs=new U,Ks=new U,Js=new U,ri=new U;function Kr(s,t,e,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){ri.fromArray(s,r);const a=i.x*Math.abs(ri.x)+i.y*Math.abs(ri.y)+i.z*Math.abs(ri.z),l=t.dot(ri),c=e.dot(ri),u=n.dot(ri);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}const Iu=new wi,hs=new U,Jr=new U;class rs{constructor(t=new U,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Iu.setFromPoints(t).getCenter(n);let i=0;for(let r=0,o=t.length;r<o;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;hs.subVectors(t,this.center);const e=hs.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(hs,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Jr.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(hs.copy(t.center).add(Jr)),this.expandByPoint(hs.copy(t.center).sub(Jr))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const Cn=new U,jr=new U,js=new U,Vn=new U,Qr=new U,Qs=new U,ta=new U;class No{constructor(t=new U,e=new U(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Cn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Cn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Cn.copy(this.origin).addScaledVector(this.direction,e),Cn.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){jr.copy(t).add(e).multiplyScalar(.5),js.copy(e).sub(t).normalize(),Vn.copy(this.origin).sub(jr);const r=t.distanceTo(e)*.5,o=-this.direction.dot(js),a=Vn.dot(this.direction),l=-Vn.dot(js),c=Vn.lengthSq(),u=Math.abs(1-o*o);let h,d,m,g;if(u>0)if(h=o*l-a,d=o*a-l,g=r*u,h>=0)if(d>=-g)if(d<=g){const _=1/u;h*=_,d*=_,m=h*(h+o*d+2*a)+d*(o*h+d+2*l)+c}else d=r,h=Math.max(0,-(o*d+a)),m=-h*h+d*(d+2*l)+c;else d=-r,h=Math.max(0,-(o*d+a)),m=-h*h+d*(d+2*l)+c;else d<=-g?(h=Math.max(0,-(-o*r+a)),d=h>0?-r:Math.min(Math.max(-r,-l),r),m=-h*h+d*(d+2*l)+c):d<=g?(h=0,d=Math.min(Math.max(-r,-l),r),m=d*(d+2*l)+c):(h=Math.max(0,-(o*r+a)),d=h>0?r:Math.min(Math.max(-r,-l),r),m=-h*h+d*(d+2*l)+c);else d=o>0?-r:r,h=Math.max(0,-(o*d+a)),m=-h*h+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),i&&i.copy(jr).addScaledVector(js,d),m}intersectSphere(t,e){Cn.subVectors(t.center,this.origin);const n=Cn.dot(this.direction),i=Cn.dot(Cn)-n*n,r=t.radius*t.radius;if(i>r)return null;const o=Math.sqrt(r-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,o,a,l;const c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,i=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,i=(t.min.x-d.x)*c),u>=0?(r=(t.min.y-d.y)*u,o=(t.max.y-d.y)*u):(r=(t.max.y-d.y)*u,o=(t.min.y-d.y)*u),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),h>=0?(a=(t.min.z-d.z)*h,l=(t.max.z-d.z)*h):(a=(t.max.z-d.z)*h,l=(t.min.z-d.z)*h),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Cn)!==null}intersectTriangle(t,e,n,i,r){Qr.subVectors(e,t),Qs.subVectors(n,t),ta.crossVectors(Qr,Qs);let o=this.direction.dot(ta),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Vn.subVectors(this.origin,t);const l=a*this.direction.dot(Qs.crossVectors(Vn,Qs));if(l<0)return null;const c=a*this.direction.dot(Qr.cross(Vn));if(c<0||l+c>o)return null;const u=-a*Vn.dot(ta);return u<0?null:this.at(u/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class he{constructor(t,e,n,i,r,o,a,l,c,u,h,d,m,g,_,f){he.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,l,c,u,h,d,m,g,_,f)}set(t,e,n,i,r,o,a,l,c,u,h,d,m,g,_,f){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=i,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=u,p[10]=h,p[14]=d,p[3]=m,p[7]=g,p[11]=_,p[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new he().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/Di.setFromMatrixColumn(t,0).length(),r=1/Di.setFromMatrixColumn(t,1).length(),o=1/Di.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),u=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){const d=o*u,m=o*h,g=a*u,_=a*h;e[0]=l*u,e[4]=-l*h,e[8]=c,e[1]=m+g*c,e[5]=d-_*c,e[9]=-a*l,e[2]=_-d*c,e[6]=g+m*c,e[10]=o*l}else if(t.order==="YXZ"){const d=l*u,m=l*h,g=c*u,_=c*h;e[0]=d+_*a,e[4]=g*a-m,e[8]=o*c,e[1]=o*h,e[5]=o*u,e[9]=-a,e[2]=m*a-g,e[6]=_+d*a,e[10]=o*l}else if(t.order==="ZXY"){const d=l*u,m=l*h,g=c*u,_=c*h;e[0]=d-_*a,e[4]=-o*h,e[8]=g+m*a,e[1]=m+g*a,e[5]=o*u,e[9]=_-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){const d=o*u,m=o*h,g=a*u,_=a*h;e[0]=l*u,e[4]=g*c-m,e[8]=d*c+_,e[1]=l*h,e[5]=_*c+d,e[9]=m*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){const d=o*l,m=o*c,g=a*l,_=a*c;e[0]=l*u,e[4]=_-d*h,e[8]=g*h+m,e[1]=h,e[5]=o*u,e[9]=-a*u,e[2]=-c*u,e[6]=m*h+g,e[10]=d-_*h}else if(t.order==="XZY"){const d=o*l,m=o*c,g=a*l,_=a*c;e[0]=l*u,e[4]=-h,e[8]=c*u,e[1]=d*h+_,e[5]=o*u,e[9]=m*h-g,e[2]=g*h-m,e[6]=a*u,e[10]=_*h+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Uu,t,Nu)}lookAt(t,e,n){const i=this.elements;return tn.subVectors(t,e),tn.lengthSq()===0&&(tn.z=1),tn.normalize(),Wn.crossVectors(n,tn),Wn.lengthSq()===0&&(Math.abs(n.z)===1?tn.x+=1e-4:tn.z+=1e-4,tn.normalize(),Wn.crossVectors(n,tn)),Wn.normalize(),tr.crossVectors(tn,Wn),i[0]=Wn.x,i[4]=tr.x,i[8]=tn.x,i[1]=Wn.y,i[5]=tr.y,i[9]=tn.y,i[2]=Wn.z,i[6]=tr.z,i[10]=tn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],h=n[5],d=n[9],m=n[13],g=n[2],_=n[6],f=n[10],p=n[14],b=n[3],M=n[7],v=n[11],T=n[15],A=i[0],C=i[4],R=i[8],y=i[12],S=i[1],P=i[5],O=i[9],W=i[13],G=i[2],$=i[6],K=i[10],tt=i[14],Y=i[3],ot=i[7],_t=i[11],At=i[15];return r[0]=o*A+a*S+l*G+c*Y,r[4]=o*C+a*P+l*$+c*ot,r[8]=o*R+a*O+l*K+c*_t,r[12]=o*y+a*W+l*tt+c*At,r[1]=u*A+h*S+d*G+m*Y,r[5]=u*C+h*P+d*$+m*ot,r[9]=u*R+h*O+d*K+m*_t,r[13]=u*y+h*W+d*tt+m*At,r[2]=g*A+_*S+f*G+p*Y,r[6]=g*C+_*P+f*$+p*ot,r[10]=g*R+_*O+f*K+p*_t,r[14]=g*y+_*W+f*tt+p*At,r[3]=b*A+M*S+v*G+T*Y,r[7]=b*C+M*P+v*$+T*ot,r[11]=b*R+M*O+v*K+T*_t,r[15]=b*y+M*W+v*tt+T*At,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],u=t[2],h=t[6],d=t[10],m=t[14],g=t[3],_=t[7],f=t[11],p=t[15];return g*(+r*l*h-i*c*h-r*a*d+n*c*d+i*a*m-n*l*m)+_*(+e*l*m-e*c*d+r*o*d-i*o*m+i*c*u-r*l*u)+f*(+e*c*h-e*a*m-r*o*h+n*o*m+r*a*u-n*c*u)+p*(-i*a*u-e*l*h+e*a*d+i*o*h-n*o*d+n*l*u)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],h=t[9],d=t[10],m=t[11],g=t[12],_=t[13],f=t[14],p=t[15],b=h*f*c-_*d*c+_*l*m-a*f*m-h*l*p+a*d*p,M=g*d*c-u*f*c-g*l*m+o*f*m+u*l*p-o*d*p,v=u*_*c-g*h*c+g*a*m-o*_*m-u*a*p+o*h*p,T=g*h*l-u*_*l-g*a*d+o*_*d+u*a*f-o*h*f,A=e*b+n*M+i*v+r*T;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const C=1/A;return t[0]=b*C,t[1]=(_*d*r-h*f*r-_*i*m+n*f*m+h*i*p-n*d*p)*C,t[2]=(a*f*r-_*l*r+_*i*c-n*f*c-a*i*p+n*l*p)*C,t[3]=(h*l*r-a*d*r-h*i*c+n*d*c+a*i*m-n*l*m)*C,t[4]=M*C,t[5]=(u*f*r-g*d*r+g*i*m-e*f*m-u*i*p+e*d*p)*C,t[6]=(g*l*r-o*f*r-g*i*c+e*f*c+o*i*p-e*l*p)*C,t[7]=(o*d*r-u*l*r+u*i*c-e*d*c-o*i*m+e*l*m)*C,t[8]=v*C,t[9]=(g*h*r-u*_*r-g*n*m+e*_*m+u*n*p-e*h*p)*C,t[10]=(o*_*r-g*a*r+g*n*c-e*_*c-o*n*p+e*a*p)*C,t[11]=(u*a*r-o*h*r-u*n*c+e*h*c+o*n*m-e*a*m)*C,t[12]=T*C,t[13]=(u*_*i-g*h*i+g*n*d-e*_*d-u*n*f+e*h*f)*C,t[14]=(g*a*i-o*_*i-g*n*l+e*_*l+o*n*f-e*a*f)*C,t[15]=(o*h*i-u*a*i+u*n*l-e*h*l-o*n*d+e*a*d)*C,this}scale(t){const e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,u*a+n,u*l-i*o,0,c*l-i*a,u*l+i*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,o){return this.set(1,n,r,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,u=o+o,h=a+a,d=r*c,m=r*u,g=r*h,_=o*u,f=o*h,p=a*h,b=l*c,M=l*u,v=l*h,T=n.x,A=n.y,C=n.z;return i[0]=(1-(_+p))*T,i[1]=(m+v)*T,i[2]=(g-M)*T,i[3]=0,i[4]=(m-v)*A,i[5]=(1-(d+p))*A,i[6]=(f+b)*A,i[7]=0,i[8]=(g+M)*C,i[9]=(f-b)*C,i[10]=(1-(d+_))*C,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let r=Di.set(i[0],i[1],i[2]).length();const o=Di.set(i[4],i[5],i[6]).length(),a=Di.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),t.x=i[12],t.y=i[13],t.z=i[14],un.copy(this);const c=1/r,u=1/o,h=1/a;return un.elements[0]*=c,un.elements[1]*=c,un.elements[2]*=c,un.elements[4]*=u,un.elements[5]*=u,un.elements[6]*=u,un.elements[8]*=h,un.elements[9]*=h,un.elements[10]*=h,e.setFromRotationMatrix(un),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,i,r,o,a=Sn,l=!1){const c=this.elements,u=2*r/(e-t),h=2*r/(n-i),d=(e+t)/(e-t),m=(n+i)/(n-i);let g,_;if(l)g=r/(o-r),_=o*r/(o-r);else if(a===Sn)g=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===Dr)g=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=m,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,r,o,a=Sn,l=!1){const c=this.elements,u=2/(e-t),h=2/(n-i),d=-(e+t)/(e-t),m=-(n+i)/(n-i);let g,_;if(l)g=1/(o-r),_=o/(o-r);else if(a===Sn)g=-2/(o-r),_=-(o+r)/(o-r);else if(a===Dr)g=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=h,c[9]=0,c[13]=m,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Di=new U,un=new he,Uu=new U(0,0,0),Nu=new U(1,1,1),Wn=new U,tr=new U,tn=new U,fl=new he,pl=new Ws;class gn{constructor(t=0,e=0,n=0,i=gn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,r=i[0],o=i[4],a=i[8],l=i[1],c=i[5],u=i[9],h=i[2],d=i[6],m=i[10];switch(e){case"XYZ":this._y=Math.asin($t(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,m),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-$t(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin($t(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,m),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-$t(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin($t(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-$t(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return fl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(fl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return pl.setFromEuler(this),this.setFromQuaternion(pl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}gn.DEFAULT_ORDER="XYZ";class Fo{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Fu=0;const ml=new U,Ii=new Ws,Pn=new he,er=new U,us=new U,Ou=new U,Bu=new Ws,gl=new U(1,0,0),_l=new U(0,1,0),vl=new U(0,0,1),xl={type:"added"},zu={type:"removed"},Ui={type:"childadded",child:null},ea={type:"childremoved",child:null};class Le extends ss{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Fu++}),this.uuid=bn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Le.DEFAULT_UP.clone();const t=new U,e=new gn,n=new Ws,i=new U(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new he},normalMatrix:{value:new Xt}}),this.matrix=new he,this.matrixWorld=new he,this.matrixAutoUpdate=Le.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Le.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Fo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ii.setFromAxisAngle(t,e),this.quaternion.multiply(Ii),this}rotateOnWorldAxis(t,e){return Ii.setFromAxisAngle(t,e),this.quaternion.premultiply(Ii),this}rotateX(t){return this.rotateOnAxis(gl,t)}rotateY(t){return this.rotateOnAxis(_l,t)}rotateZ(t){return this.rotateOnAxis(vl,t)}translateOnAxis(t,e){return ml.copy(t).applyQuaternion(this.quaternion),this.position.add(ml.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(gl,t)}translateY(t){return this.translateOnAxis(_l,t)}translateZ(t){return this.translateOnAxis(vl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Pn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?er.copy(t):er.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),us.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Pn.lookAt(us,er,this.up):Pn.lookAt(er,us,this.up),this.quaternion.setFromRotationMatrix(Pn),i&&(Pn.extractRotation(i.matrixWorld),Ii.setFromRotationMatrix(Pn),this.quaternion.premultiply(Ii.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(xl),Ui.child=t,this.dispatchEvent(Ui),Ui.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(zu),ea.child=t,this.dispatchEvent(ea),ea.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Pn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Pn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Pn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(xl),Ui.child=t,this.dispatchEvent(Ui),Ui.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(us,t,Ou),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(us,Bu,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const h=l[c];r(t.shapes,h)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));i.material=a}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];i.animations.push(r(t.animations,l))}}if(e){const a=o(t.geometries),l=o(t.materials),c=o(t.textures),u=o(t.images),h=o(t.shapes),d=o(t.skeletons),m=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),m.length>0&&(n.animations=m),g.length>0&&(n.nodes=g)}return n.object=i,n;function o(a){const l=[];for(const c in a){const u=a[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}Le.DEFAULT_UP=new U(0,1,0);Le.DEFAULT_MATRIX_AUTO_UPDATE=!0;Le.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const dn=new U,Ln=new U,na=new U,Dn=new U,Ni=new U,Fi=new U,Ml=new U,ia=new U,sa=new U,ra=new U,aa=new pe,oa=new pe,la=new pe;class ln{constructor(t=new U,e=new U,n=new U){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),dn.subVectors(t,e),i.cross(dn);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){dn.subVectors(i,e),Ln.subVectors(n,e),na.subVectors(t,e);const o=dn.dot(dn),a=dn.dot(Ln),l=dn.dot(na),c=Ln.dot(Ln),u=Ln.dot(na),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;const d=1/h,m=(c*l-a*u)*d,g=(o*u-a*l)*d;return r.set(1-m-g,g,m)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Dn)===null?!1:Dn.x>=0&&Dn.y>=0&&Dn.x+Dn.y<=1}static getInterpolation(t,e,n,i,r,o,a,l){return this.getBarycoord(t,e,n,i,Dn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Dn.x),l.addScaledVector(o,Dn.y),l.addScaledVector(a,Dn.z),l)}static getInterpolatedAttribute(t,e,n,i,r,o){return aa.setScalar(0),oa.setScalar(0),la.setScalar(0),aa.fromBufferAttribute(t,e),oa.fromBufferAttribute(t,n),la.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(aa,r.x),o.addScaledVector(oa,r.y),o.addScaledVector(la,r.z),o}static isFrontFacing(t,e,n,i){return dn.subVectors(n,e),Ln.subVectors(t,e),dn.cross(Ln).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return dn.subVectors(this.c,this.b),Ln.subVectors(this.a,this.b),dn.cross(Ln).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return ln.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return ln.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return ln.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return ln.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return ln.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,r=this.c;let o,a;Ni.subVectors(i,n),Fi.subVectors(r,n),ia.subVectors(t,n);const l=Ni.dot(ia),c=Fi.dot(ia);if(l<=0&&c<=0)return e.copy(n);sa.subVectors(t,i);const u=Ni.dot(sa),h=Fi.dot(sa);if(u>=0&&h<=u)return e.copy(i);const d=l*h-u*c;if(d<=0&&l>=0&&u<=0)return o=l/(l-u),e.copy(n).addScaledVector(Ni,o);ra.subVectors(t,r);const m=Ni.dot(ra),g=Fi.dot(ra);if(g>=0&&m<=g)return e.copy(r);const _=m*c-l*g;if(_<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(Fi,a);const f=u*g-m*h;if(f<=0&&h-u>=0&&m-g>=0)return Ml.subVectors(r,i),a=(h-u)/(h-u+(m-g)),e.copy(i).addScaledVector(Ml,a);const p=1/(f+_+d);return o=_*p,a=d*p,e.copy(n).addScaledVector(Ni,o).addScaledVector(Fi,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Oc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Xn={h:0,s:0,l:0},nr={h:0,s:0,l:0};function ca(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}class Dt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Be){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ie.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=ie.workingColorSpace){return this.r=t,this.g=e,this.b=n,ie.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=ie.workingColorSpace){if(t=Io(t,1),e=$t(e,0,1),n=$t(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=ca(o,r,t+1/3),this.g=ca(o,r,t),this.b=ca(o,r,t-1/3)}return ie.colorSpaceToWorking(this,i),this}setStyle(t,e=Be){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Be){const n=Oc[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Bn(t.r),this.g=Bn(t.g),this.b=Bn(t.b),this}copyLinearToSRGB(t){return this.r=Ki(t.r),this.g=Ki(t.g),this.b=Ki(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Be){return ie.workingToColorSpace(He.copy(this),t),Math.round($t(He.r*255,0,255))*65536+Math.round($t(He.g*255,0,255))*256+Math.round($t(He.b*255,0,255))}getHexString(t=Be){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ie.workingColorSpace){ie.workingToColorSpace(He.copy(this),e);const n=He.r,i=He.g,r=He.b,o=Math.max(n,i,r),a=Math.min(n,i,r);let l,c;const u=(a+o)/2;if(a===o)l=0,c=0;else{const h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case n:l=(i-r)/h+(i<r?6:0);break;case i:l=(r-n)/h+2;break;case r:l=(n-i)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=ie.workingColorSpace){return ie.workingToColorSpace(He.copy(this),e),t.r=He.r,t.g=He.g,t.b=He.b,t}getStyle(t=Be){ie.workingToColorSpace(He.copy(this),t);const e=He.r,n=He.g,i=He.b;return t!==Be?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Xn),this.setHSL(Xn.h+t,Xn.s+e,Xn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Xn),t.getHSL(nr);const n=Rs(Xn.h,nr.h,e),i=Rs(Xn.s,nr.s,e),r=Rs(Xn.l,nr.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const He=new Dt;Dt.NAMES=Oc;let ku=0;class ei extends ss{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ku++}),this.uuid=bn(),this.name="",this.type="Material",this.blending=vi,this.side=zn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ra,this.blendDst=Ca,this.blendEquation=ui,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Dt(0,0,0),this.blendAlpha=0,this.depthFunc=ji,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=al,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ai,this.stencilZFail=Ai,this.stencilZPass=Ai,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==vi&&(n.blending=this.blending),this.side!==zn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ra&&(n.blendSrc=this.blendSrc),this.blendDst!==Ca&&(n.blendDst=this.blendDst),this.blendEquation!==ui&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ji&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==al&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ai&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ai&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ai&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(e){const r=i(t.textures),o=i(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class as extends ei{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Dt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gn,this.combine=bo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Pe=new U,ir=new ft;let Hu=0;class Ve{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Hu++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=mo,this.updateRanges=[],this.gpuType=yn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ir.fromBufferAttribute(this,e),ir.applyMatrix3(t),this.setXY(e,ir.x,ir.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Pe.fromBufferAttribute(this,e),Pe.applyMatrix3(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Pe.fromBufferAttribute(this,e),Pe.applyMatrix4(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Pe.fromBufferAttribute(this,e),Pe.applyNormalMatrix(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Pe.fromBufferAttribute(this,e),Pe.transformDirection(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=pn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ce(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=pn(e,this.array)),e}setX(t,e){return this.normalized&&(e=ce(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=pn(e,this.array)),e}setY(t,e){return this.normalized&&(e=ce(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=pn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ce(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=pn(e,this.array)),e}setW(t,e){return this.normalized&&(e=ce(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ce(e,this.array),n=ce(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=ce(e,this.array),n=ce(n,this.array),i=ce(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=ce(e,this.array),n=ce(n,this.array),i=ce(i,this.array),r=ce(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==mo&&(t.usage=this.usage),t}}class Bc extends Ve{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class zc extends Ve{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class ee extends Ve{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Gu=0;const on=new he,ha=new Le,Oi=new U,en=new wi,ds=new wi,Fe=new U;class De extends ss{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Gu++}),this.uuid=bn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Nc(t)?zc:Bc)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Xt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return on.makeRotationFromQuaternion(t),this.applyMatrix4(on),this}rotateX(t){return on.makeRotationX(t),this.applyMatrix4(on),this}rotateY(t){return on.makeRotationY(t),this.applyMatrix4(on),this}rotateZ(t){return on.makeRotationZ(t),this.applyMatrix4(on),this}translate(t,e,n){return on.makeTranslation(t,e,n),this.applyMatrix4(on),this}scale(t,e,n){return on.makeScale(t,e,n),this.applyMatrix4(on),this}lookAt(t){return ha.lookAt(t),ha.updateMatrix(),this.applyMatrix4(ha.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Oi).negate(),this.translate(Oi.x,Oi.y,Oi.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let i=0,r=t.length;i<r;i++){const o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ee(n,3))}else{const n=Math.min(t.length,e.count);for(let i=0;i<n;i++){const r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new wi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const r=e[n];en.setFromBufferAttribute(r),this.morphTargetsRelative?(Fe.addVectors(this.boundingBox.min,en.min),this.boundingBox.expandByPoint(Fe),Fe.addVectors(this.boundingBox.max,en.max),this.boundingBox.expandByPoint(Fe)):(this.boundingBox.expandByPoint(en.min),this.boundingBox.expandByPoint(en.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new rs);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){const n=this.boundingSphere.center;if(en.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];ds.setFromBufferAttribute(a),this.morphTargetsRelative?(Fe.addVectors(en.min,ds.min),en.expandByPoint(Fe),Fe.addVectors(en.max,ds.max),en.expandByPoint(Fe)):(en.expandByPoint(ds.min),en.expandByPoint(ds.max))}en.getCenter(n);let i=0;for(let r=0,o=t.count;r<o;r++)Fe.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(Fe));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Fe.fromBufferAttribute(a,c),l&&(Oi.fromBufferAttribute(t,c),Fe.add(Oi)),i=Math.max(i,n.distanceToSquared(Fe))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ve(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let R=0;R<n.count;R++)a[R]=new U,l[R]=new U;const c=new U,u=new U,h=new U,d=new ft,m=new ft,g=new ft,_=new U,f=new U;function p(R,y,S){c.fromBufferAttribute(n,R),u.fromBufferAttribute(n,y),h.fromBufferAttribute(n,S),d.fromBufferAttribute(r,R),m.fromBufferAttribute(r,y),g.fromBufferAttribute(r,S),u.sub(c),h.sub(c),m.sub(d),g.sub(d);const P=1/(m.x*g.y-g.x*m.y);isFinite(P)&&(_.copy(u).multiplyScalar(g.y).addScaledVector(h,-m.y).multiplyScalar(P),f.copy(h).multiplyScalar(m.x).addScaledVector(u,-g.x).multiplyScalar(P),a[R].add(_),a[y].add(_),a[S].add(_),l[R].add(f),l[y].add(f),l[S].add(f))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let R=0,y=b.length;R<y;++R){const S=b[R],P=S.start,O=S.count;for(let W=P,G=P+O;W<G;W+=3)p(t.getX(W+0),t.getX(W+1),t.getX(W+2))}const M=new U,v=new U,T=new U,A=new U;function C(R){T.fromBufferAttribute(i,R),A.copy(T);const y=a[R];M.copy(y),M.sub(T.multiplyScalar(T.dot(y))).normalize(),v.crossVectors(A,y);const P=v.dot(l[R])<0?-1:1;o.setXYZW(R,M.x,M.y,M.z,P)}for(let R=0,y=b.length;R<y;++R){const S=b[R],P=S.start,O=S.count;for(let W=P,G=P+O;W<G;W+=3)C(t.getX(W+0)),C(t.getX(W+1)),C(t.getX(W+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ve(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,m=n.count;d<m;d++)n.setXYZ(d,0,0,0);const i=new U,r=new U,o=new U,a=new U,l=new U,c=new U,u=new U,h=new U;if(t)for(let d=0,m=t.count;d<m;d+=3){const g=t.getX(d+0),_=t.getX(d+1),f=t.getX(d+2);i.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,f),u.subVectors(o,r),h.subVectors(i,r),u.cross(h),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,f),a.add(u),l.add(u),c.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(f,c.x,c.y,c.z)}else for(let d=0,m=e.count;d<m;d+=3)i.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),u.subVectors(o,r),h.subVectors(i,r),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Fe.fromBufferAttribute(t,e),Fe.normalize(),t.setXYZ(e,Fe.x,Fe.y,Fe.z)}toNonIndexed(){function t(a,l){const c=a.array,u=a.itemSize,h=a.normalized,d=new c.constructor(l.length*u);let m=0,g=0;for(let _=0,f=l.length;_<f;_++){a.isInterleavedBufferAttribute?m=l[_]*a.data.stride+a.offset:m=l[_]*u;for(let p=0;p<u;p++)d[g++]=c[m++]}return new Ve(d,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new De,n=this.index.array,i=this.attributes;for(const a in i){const l=i[a],c=t(l,n);e.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let u=0,h=c.length;u<h;u++){const d=c[u],m=t(d,n);l.push(m)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const i={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){const m=c[h];u.push(m.toJSON(t.data))}u.length>0&&(i[l]=u,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const i=t.attributes;for(const c in i){const u=i[c];this.setAttribute(c,u.clone(e))}const r=t.morphAttributes;for(const c in r){const u=[],h=r[c];for(let d=0,m=h.length;d<m;d++)u.push(h[d].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,u=o.length;c<u;c++){const h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const yl=new he,ai=new No,sr=new rs,Sl=new U,rr=new U,ar=new U,or=new U,ua=new U,lr=new U,bl=new U,cr=new U;class oe extends Le{constructor(t=new De,e=new as){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const a=this.morphTargetInfluences;if(r&&a){lr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const u=a[l],h=r[l];u!==0&&(ua.fromBufferAttribute(h,t),o?lr.addScaledVector(ua,u):lr.addScaledVector(ua.sub(e),u))}e.add(lr)}return e}raycast(t,e){const n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),sr.copy(n.boundingSphere),sr.applyMatrix4(r),ai.copy(t.ray).recast(t.near),!(sr.containsPoint(ai.origin)===!1&&(ai.intersectSphere(sr,Sl)===null||ai.origin.distanceToSquared(Sl)>(t.far-t.near)**2))&&(yl.copy(r).invert(),ai.copy(t.ray).applyMatrix4(yl),!(n.boundingBox!==null&&ai.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ai)))}_computeIntersections(t,e,n){let i;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,m=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){const f=d[g],p=o[f.materialIndex],b=Math.max(f.start,m.start),M=Math.min(a.count,Math.min(f.start+f.count,m.start+m.count));for(let v=b,T=M;v<T;v+=3){const A=a.getX(v),C=a.getX(v+1),R=a.getX(v+2);i=hr(this,p,t,n,c,u,h,A,C,R),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=f.materialIndex,e.push(i))}}else{const g=Math.max(0,m.start),_=Math.min(a.count,m.start+m.count);for(let f=g,p=_;f<p;f+=3){const b=a.getX(f),M=a.getX(f+1),v=a.getX(f+2);i=hr(this,o,t,n,c,u,h,b,M,v),i&&(i.faceIndex=Math.floor(f/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){const f=d[g],p=o[f.materialIndex],b=Math.max(f.start,m.start),M=Math.min(l.count,Math.min(f.start+f.count,m.start+m.count));for(let v=b,T=M;v<T;v+=3){const A=v,C=v+1,R=v+2;i=hr(this,p,t,n,c,u,h,A,C,R),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=f.materialIndex,e.push(i))}}else{const g=Math.max(0,m.start),_=Math.min(l.count,m.start+m.count);for(let f=g,p=_;f<p;f+=3){const b=f,M=f+1,v=f+2;i=hr(this,o,t,n,c,u,h,b,M,v),i&&(i.faceIndex=Math.floor(f/3),e.push(i))}}}}function Vu(s,t,e,n,i,r,o,a){let l;if(t.side===Ze?l=n.intersectTriangle(o,r,i,!0,a):l=n.intersectTriangle(i,r,o,t.side===zn,a),l===null)return null;cr.copy(a),cr.applyMatrix4(s.matrixWorld);const c=e.ray.origin.distanceTo(cr);return c<e.near||c>e.far?null:{distance:c,point:cr.clone(),object:s}}function hr(s,t,e,n,i,r,o,a,l,c){s.getVertexPosition(a,rr),s.getVertexPosition(l,ar),s.getVertexPosition(c,or);const u=Vu(s,t,e,n,rr,ar,or,bl);if(u){const h=new U;ln.getBarycoord(bl,rr,ar,or,h),i&&(u.uv=ln.getInterpolatedAttribute(i,a,l,c,h,new ft)),r&&(u.uv1=ln.getInterpolatedAttribute(r,a,l,c,h,new ft)),o&&(u.normal=ln.getInterpolatedAttribute(o,a,l,c,h,new U),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const d={a,b:l,c,normal:new U,materialIndex:0};ln.getNormal(rr,ar,or,d.normal),u.face=d,u.barycoord=h}return u}class Te extends De{constructor(t=1,e=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};const a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],u=[],h=[];let d=0,m=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,i,o,2),g("x","z","y",1,-1,t,n,-e,i,o,3),g("x","y","z",1,-1,t,e,n,i,r,4),g("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new ee(c,3)),this.setAttribute("normal",new ee(u,3)),this.setAttribute("uv",new ee(h,2));function g(_,f,p,b,M,v,T,A,C,R,y){const S=v/C,P=T/R,O=v/2,W=T/2,G=A/2,$=C+1,K=R+1;let tt=0,Y=0;const ot=new U;for(let _t=0;_t<K;_t++){const At=_t*P-W;for(let Ht=0;Ht<$;Ht++){const se=Ht*S-O;ot[_]=se*b,ot[f]=At*M,ot[p]=G,c.push(ot.x,ot.y,ot.z),ot[_]=0,ot[f]=0,ot[p]=A>0?1:-1,u.push(ot.x,ot.y,ot.z),h.push(Ht/C),h.push(1-_t/R),tt+=1}}for(let _t=0;_t<R;_t++)for(let At=0;At<C;At++){const Ht=d+At+$*_t,se=d+At+$*(_t+1),le=d+(At+1)+$*(_t+1),jt=d+(At+1)+$*_t;l.push(Ht,se,jt),l.push(se,le,jt),Y+=6}a.addGroup(m,Y,y),m+=Y,d+=tt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Te(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function ns(s){const t={};for(const e in s){t[e]={};for(const n in s[e]){const i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function Ye(s){const t={};for(let e=0;e<s.length;e++){const n=ns(s[e]);for(const i in n)t[i]=n[i]}return t}function Wu(s){const t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function kc(s){const t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ie.workingColorSpace}const Xu={clone:ns,merge:Ye};var qu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Yu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class kn extends ei{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=qu,this.fragmentShader=Yu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ns(t.uniforms),this.uniformsGroups=Wu(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Hc extends Le{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new he,this.projectionMatrix=new he,this.projectionMatrixInverse=new he,this.coordinateSystem=Sn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const qn=new U,El=new ft,wl=new ft;class $e extends Hc{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Bs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(As*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Bs*2*Math.atan(Math.tan(As*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){qn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(qn.x,qn.y).multiplyScalar(-t/qn.z),qn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(qn.x,qn.y).multiplyScalar(-t/qn.z)}getViewSize(t,e){return this.getViewBounds(t,El,wl),e.subVectors(wl,El)}setViewOffset(t,e,n,i,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(As*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*i/l,e-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Bi=-90,zi=1;class $u extends Le{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new $e(Bi,zi,t,e);i.layers=this.layers,this.add(i);const r=new $e(Bi,zi,t,e);r.layers=this.layers,this.add(r);const o=new $e(Bi,zi,t,e);o.layers=this.layers,this.add(o);const a=new $e(Bi,zi,t,e);a.layers=this.layers,this.add(a);const l=new $e(Bi,zi,t,e);l.layers=this.layers,this.add(l);const c=new $e(Bi,zi,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,r,o,a,l]=e;for(const c of e)this.remove(c);if(t===Sn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Dr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,u]=this.children,h=t.getRenderTarget(),d=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,r),t.setRenderTarget(n,1,i),t.render(e,o),t.setRenderTarget(n,2,i),t.render(e,a),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,c),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,i),t.render(e,u),t.setRenderTarget(h,d,m),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Gc extends Ge{constructor(t=[],e=Qi,n,i,r,o,a,l,c,u){super(t,e,n,i,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Zu extends bi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Gc(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Te(5,5,5),r=new kn({name:"CubemapFromEquirect",uniforms:ns(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ze,blending:Kn});r.uniforms.tEquirect.value=e;const o=new oe(i,r),a=e.minFilter;return e.minFilter===gi&&(e.minFilter=Mn),new $u(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(r)}}class Ot extends Le{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Ku={type:"move"};class da{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ot,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ot,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ot,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const _ of t.hand.values()){const f=e.getJointPose(_,n),p=this._getHandJoint(c,_);f!==null&&(p.matrix.fromArray(f.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=f.radius),p.visible=f!==null}const u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),m=.02,g=.005;c.inputState.pinching&&d>m+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=m-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Ku)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Ot;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class zr{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Dt(t),this.near=e,this.far=n}clone(){return new zr(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Oo extends Le{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new gn,this.environmentIntensity=1,this.environmentRotation=new gn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Ju{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=mo,this.updateRanges=[],this.version=0,this.uuid=bn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,r=this.stride;i<r;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=bn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=bn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const qe=new U;class Ur{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.applyMatrix4(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.applyNormalMatrix(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.transformDirection(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=pn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ce(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=ce(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ce(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ce(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ce(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=pn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=pn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=pn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=pn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=ce(e,this.array),n=ce(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=ce(e,this.array),n=ce(n,this.array),i=ce(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=ce(e,this.array),n=ce(n,this.array),i=ce(i,this.array),r=ce(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return new Ve(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Ur(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class jn extends ei{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Dt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let ki;const fs=new U,Hi=new U,Gi=new U,Vi=new ft,ps=new ft,Vc=new he,ur=new U,ms=new U,dr=new U,Tl=new ft,fa=new ft,Al=new ft;class xi extends Le{constructor(t=new jn){if(super(),this.isSprite=!0,this.type="Sprite",ki===void 0){ki=new De;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Ju(e,5);ki.setIndex([0,1,2,0,2,3]),ki.setAttribute("position",new Ur(n,3,0,!1)),ki.setAttribute("uv",new Ur(n,2,3,!1))}this.geometry=ki,this.material=t,this.center=new ft(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Hi.setFromMatrixScale(this.matrixWorld),Vc.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Gi.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Hi.multiplyScalar(-Gi.z);const n=this.material.rotation;let i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));const o=this.center;fr(ur.set(-.5,-.5,0),Gi,o,Hi,i,r),fr(ms.set(.5,-.5,0),Gi,o,Hi,i,r),fr(dr.set(.5,.5,0),Gi,o,Hi,i,r),Tl.set(0,0),fa.set(1,0),Al.set(1,1);let a=t.ray.intersectTriangle(ur,ms,dr,!1,fs);if(a===null&&(fr(ms.set(-.5,.5,0),Gi,o,Hi,i,r),fa.set(0,1),a=t.ray.intersectTriangle(ur,dr,ms,!1,fs),a===null))return;const l=t.ray.origin.distanceTo(fs);l<t.near||l>t.far||e.push({distance:l,point:fs.clone(),uv:ln.getInterpolation(fs,ur,ms,dr,Tl,fa,Al,new ft),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function fr(s,t,e,n,i,r){Vi.subVectors(s,e).addScalar(.5).multiply(n),i!==void 0?(ps.x=r*Vi.x-i*Vi.y,ps.y=i*Vi.x+r*Vi.y):ps.copy(Vi),s.copy(t),s.x+=ps.x,s.y+=ps.y,s.applyMatrix4(Vc)}class ju extends Ge{constructor(t=null,e=1,n=1,i,r,o,a,l,c=sn,u=sn,h,d){super(null,o,a,l,c,u,i,r,h,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Rl extends Ve{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Wi=new he,Cl=new he,pr=[],Pl=new wi,Qu=new he,gs=new oe,_s=new rs;class Xi extends oe{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Rl(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Qu)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new wi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Wi),Pl.copy(t.boundingBox).applyMatrix4(Wi),this.boundingBox.union(Pl)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new rs),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Wi),_s.copy(t.boundingSphere).applyMatrix4(Wi),this.boundingSphere.union(_s)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(t,e){const n=this.matrixWorld,i=this.count;if(gs.geometry=this.geometry,gs.material=this.material,gs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),_s.copy(this.boundingSphere),_s.applyMatrix4(n),t.ray.intersectsSphere(_s)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Wi),Cl.multiplyMatrices(n,Wi),gs.matrixWorld=Cl,gs.raycast(t,pr);for(let o=0,a=pr.length;o<a;o++){const l=pr[o];l.instanceId=r,l.object=this,e.push(l)}pr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Rl(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new ju(new Float32Array(i*this.count),i,this.count,Ro,yn));const r=this.morphTexture.source.data.data;let o=0;for(let c=0;c<n.length;c++)o+=n[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=i*t;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const pa=new U,td=new U,ed=new Xt;class $n{constructor(t=new U(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=pa.subVectors(n,e).cross(td.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(pa),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||ed.getNormalMatrix(t),i=this.coplanarPoint(pa).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const oi=new rs,nd=new ft(.5,.5),mr=new U;class Bo{constructor(t=new $n,e=new $n,n=new $n,i=new $n,r=new $n,o=new $n){this.planes=[t,e,n,i,r,o]}set(t,e,n,i,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Sn,n=!1){const i=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],h=r[5],d=r[6],m=r[7],g=r[8],_=r[9],f=r[10],p=r[11],b=r[12],M=r[13],v=r[14],T=r[15];if(i[0].setComponents(c-o,m-u,p-g,T-b).normalize(),i[1].setComponents(c+o,m+u,p+g,T+b).normalize(),i[2].setComponents(c+a,m+h,p+_,T+M).normalize(),i[3].setComponents(c-a,m-h,p-_,T-M).normalize(),n)i[4].setComponents(l,d,f,v).normalize(),i[5].setComponents(c-l,m-d,p-f,T-v).normalize();else if(i[4].setComponents(c-l,m-d,p-f,T-v).normalize(),e===Sn)i[5].setComponents(c+l,m+d,p+f,T+v).normalize();else if(e===Dr)i[5].setComponents(l,d,f,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),oi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),oi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(oi)}intersectsSprite(t){oi.center.set(0,0,0);const e=nd.distanceTo(t.center);return oi.radius=.7071067811865476+e,oi.applyMatrix4(t.matrixWorld),this.intersectsSphere(oi)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(mr.x=i.normal.x>0?t.max.x:t.min.x,mr.y=i.normal.y>0?t.max.y:t.min.y,mr.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(mr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class zo extends ei{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Dt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Ll=new he,go=new No,gr=new rs,_r=new U;class Wc extends Le{constructor(t=new De,e=new zo){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),gr.copy(n.boundingSphere),gr.applyMatrix4(i),gr.radius+=r,t.ray.intersectsSphere(gr)===!1)return;Ll.copy(i).invert(),go.copy(t.ray).applyMatrix4(Ll);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,h=n.attributes.position;if(c!==null){const d=Math.max(0,o.start),m=Math.min(c.count,o.start+o.count);for(let g=d,_=m;g<_;g++){const f=c.getX(g);_r.fromBufferAttribute(h,f),Dl(_r,f,l,i,t,e,this)}}else{const d=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let g=d,_=m;g<_;g++)_r.fromBufferAttribute(h,g),Dl(_r,g,l,i,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Dl(s,t,e,n,i,r,o){const a=go.distanceSqToPoint(s);if(a<e){const l=new U;go.closestPointToPoint(s,l),l.applyMatrix4(n);const c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class ko extends Ge{constructor(t,e,n,i,r,o,a,l,c){super(t,e,n,i,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Xc extends Ge{constructor(t,e,n=Si,i,r,o,a=sn,l=sn,c,u=Fs,h=1){if(u!==Fs&&u!==Os)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:t,height:e,depth:h};super(d,i,r,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Uo(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class qc extends Ge{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Ho extends De{constructor(t=1,e=1,n=4,i=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:i,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),r=Math.max(1,Math.floor(r));const o=[],a=[],l=[],c=[],u=e/2,h=Math.PI/2*t,d=e,m=2*h+d,g=n*2+r,_=i+1,f=new U,p=new U;for(let b=0;b<=g;b++){let M=0,v=0,T=0,A=0;if(b<=n){const y=b/n,S=y*Math.PI/2;v=-u-t*Math.cos(S),T=t*Math.sin(S),A=-t*Math.cos(S),M=y*h}else if(b<=n+r){const y=(b-n)/r;v=-u+y*e,T=t,A=0,M=h+y*d}else{const y=(b-n-r)/n,S=y*Math.PI/2;v=u+t*Math.sin(S),T=t*Math.cos(S),A=t*Math.sin(S),M=h+d+y*h}const C=Math.max(0,Math.min(1,M/m));let R=0;b===0?R=.5/i:b===g&&(R=-.5/i);for(let y=0;y<=i;y++){const S=y/i,P=S*Math.PI*2,O=Math.sin(P),W=Math.cos(P);p.x=-T*W,p.y=v,p.z=T*O,a.push(p.x,p.y,p.z),f.set(-T*W,A,T*O),f.normalize(),l.push(f.x,f.y,f.z),c.push(S+R,C)}if(b>0){const y=(b-1)*_;for(let S=0;S<i;S++){const P=y+S,O=y+S+1,W=b*_+S,G=b*_+S+1;o.push(P,O,W),o.push(O,G,W)}}}this.setIndex(o),this.setAttribute("position",new ee(a,3)),this.setAttribute("normal",new ee(l,3)),this.setAttribute("uv",new ee(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ho(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}}class Qn extends De{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);const r=[],o=[],a=[],l=[],c=new U,u=new ft;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let h=0,d=3;h<=e;h++,d+=3){const m=n+h/e*i;c.x=t*Math.cos(m),c.y=t*Math.sin(m),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[d]/t+1)/2,u.y=(o[d+1]/t+1)/2,l.push(u.x,u.y)}for(let h=1;h<=e;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new ee(o,3)),this.setAttribute("normal",new ee(a,3)),this.setAttribute("uv",new ee(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Qn(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class zt extends De{constructor(t=1,e=1,n=1,i=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};const c=this;i=Math.floor(i),r=Math.floor(r);const u=[],h=[],d=[],m=[];let g=0;const _=[],f=n/2;let p=0;b(),o===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(u),this.setAttribute("position",new ee(h,3)),this.setAttribute("normal",new ee(d,3)),this.setAttribute("uv",new ee(m,2));function b(){const v=new U,T=new U;let A=0;const C=(e-t)/n;for(let R=0;R<=r;R++){const y=[],S=R/r,P=S*(e-t)+t;for(let O=0;O<=i;O++){const W=O/i,G=W*l+a,$=Math.sin(G),K=Math.cos(G);T.x=P*$,T.y=-S*n+f,T.z=P*K,h.push(T.x,T.y,T.z),v.set($,C,K).normalize(),d.push(v.x,v.y,v.z),m.push(W,1-S),y.push(g++)}_.push(y)}for(let R=0;R<i;R++)for(let y=0;y<r;y++){const S=_[y][R],P=_[y+1][R],O=_[y+1][R+1],W=_[y][R+1];(t>0||y!==0)&&(u.push(S,P,W),A+=3),(e>0||y!==r-1)&&(u.push(P,O,W),A+=3)}c.addGroup(p,A,0),p+=A}function M(v){const T=g,A=new ft,C=new U;let R=0;const y=v===!0?t:e,S=v===!0?1:-1;for(let O=1;O<=i;O++)h.push(0,f*S,0),d.push(0,S,0),m.push(.5,.5),g++;const P=g;for(let O=0;O<=i;O++){const G=O/i*l+a,$=Math.cos(G),K=Math.sin(G);C.x=y*K,C.y=f*S,C.z=y*$,h.push(C.x,C.y,C.z),d.push(0,S,0),A.x=$*.5+.5,A.y=K*.5*S+.5,m.push(A.x,A.y),g++}for(let O=0;O<i;O++){const W=T+O,G=P+O;v===!0?u.push(G,G+1,W):u.push(G+1,G,W),R+=3}c.addGroup(p,R,v===!0?1:2),p+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new zt(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Ie extends zt{constructor(t=1,e=1,n=32,i=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,i,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new Ie(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Xs extends De{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};const r=[],o=[];a(i),c(n),u(),this.setAttribute("position",new ee(r,3)),this.setAttribute("normal",new ee(r.slice(),3)),this.setAttribute("uv",new ee(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(b){const M=new U,v=new U,T=new U;for(let A=0;A<e.length;A+=3)m(e[A+0],M),m(e[A+1],v),m(e[A+2],T),l(M,v,T,b)}function l(b,M,v,T){const A=T+1,C=[];for(let R=0;R<=A;R++){C[R]=[];const y=b.clone().lerp(v,R/A),S=M.clone().lerp(v,R/A),P=A-R;for(let O=0;O<=P;O++)O===0&&R===A?C[R][O]=y:C[R][O]=y.clone().lerp(S,O/P)}for(let R=0;R<A;R++)for(let y=0;y<2*(A-R)-1;y++){const S=Math.floor(y/2);y%2===0?(d(C[R][S+1]),d(C[R+1][S]),d(C[R][S])):(d(C[R][S+1]),d(C[R+1][S+1]),d(C[R+1][S]))}}function c(b){const M=new U;for(let v=0;v<r.length;v+=3)M.x=r[v+0],M.y=r[v+1],M.z=r[v+2],M.normalize().multiplyScalar(b),r[v+0]=M.x,r[v+1]=M.y,r[v+2]=M.z}function u(){const b=new U;for(let M=0;M<r.length;M+=3){b.x=r[M+0],b.y=r[M+1],b.z=r[M+2];const v=f(b)/2/Math.PI+.5,T=p(b)/Math.PI+.5;o.push(v,1-T)}g(),h()}function h(){for(let b=0;b<o.length;b+=6){const M=o[b+0],v=o[b+2],T=o[b+4],A=Math.max(M,v,T),C=Math.min(M,v,T);A>.9&&C<.1&&(M<.2&&(o[b+0]+=1),v<.2&&(o[b+2]+=1),T<.2&&(o[b+4]+=1))}}function d(b){r.push(b.x,b.y,b.z)}function m(b,M){const v=b*3;M.x=t[v+0],M.y=t[v+1],M.z=t[v+2]}function g(){const b=new U,M=new U,v=new U,T=new U,A=new ft,C=new ft,R=new ft;for(let y=0,S=0;y<r.length;y+=9,S+=6){b.set(r[y+0],r[y+1],r[y+2]),M.set(r[y+3],r[y+4],r[y+5]),v.set(r[y+6],r[y+7],r[y+8]),A.set(o[S+0],o[S+1]),C.set(o[S+2],o[S+3]),R.set(o[S+4],o[S+5]),T.copy(b).add(M).add(v).divideScalar(3);const P=f(T);_(A,S+0,b,P),_(C,S+2,M,P),_(R,S+4,v,P)}}function _(b,M,v,T){T<0&&b.x===1&&(o[M]=b.x-1),v.x===0&&v.z===0&&(o[M]=T/2/Math.PI+.5)}function f(b){return Math.atan2(b.z,-b.x)}function p(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Xs(t.vertices,t.indices,t.radius,t.details)}}class kr extends Xs{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new kr(t.radius,t.detail)}}class wn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,i=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let i=0;const r=n.length;let o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(r-1);const u=n[i],d=n[i+1]-u,m=(o-u)/d;return(i+m)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);const o=this.getPoint(i),a=this.getPoint(r),l=e||(o.isVector2?new ft:new U);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new U,i=[],r=[],o=[],a=new U,l=new he;for(let m=0;m<=t;m++){const g=m/t;i[m]=this.getTangentAt(g,new U)}r[0]=new U,o[0]=new U;let c=Number.MAX_VALUE;const u=Math.abs(i[0].x),h=Math.abs(i[0].y),d=Math.abs(i[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let m=1;m<=t;m++){if(r[m]=r[m-1].clone(),o[m]=o[m-1].clone(),a.crossVectors(i[m-1],i[m]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos($t(i[m-1].dot(i[m]),-1,1));r[m].applyMatrix4(l.makeRotationAxis(a,g))}o[m].crossVectors(i[m],r[m])}if(e===!0){let m=Math.acos($t(r[0].dot(r[t]),-1,1));m/=t,i[0].dot(a.crossVectors(r[0],r[t]))>0&&(m=-m);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(i[g],m*g)),o[g].crossVectors(i[g],r[g])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Go extends wn{constructor(t=0,e=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new ft){const n=e,i=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);const a=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=l-this.aX,m=c-this.aY;l=d*u-m*h+this.aX,c=d*h+m*u+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class id extends Go{constructor(t,e,n,i,r,o){super(t,e,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Vo(){let s=0,t=0,e=0,n=0;function i(r,o,a,l){s=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){i(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,u,h){let d=(o-r)/c-(a-r)/(c+u)+(a-o)/u,m=(a-o)/u-(l-o)/(u+h)+(l-a)/h;d*=u,m*=u,i(o,a,d,m)},calc:function(r){const o=r*r,a=o*r;return s+t*r+e*o+n*a}}}const vr=new U,ma=new Vo,ga=new Vo,_a=new Vo;class sd extends wn{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new U){const n=e,i=this.points,r=i.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,u;this.closed||a>0?c=i[(a-1)%r]:(vr.subVectors(i[0],i[1]).add(i[0]),c=vr);const h=i[a%r],d=i[(a+1)%r];if(this.closed||a+2<r?u=i[(a+2)%r]:(vr.subVectors(i[r-1],i[r-2]).add(i[r-1]),u=vr),this.curveType==="centripetal"||this.curveType==="chordal"){const m=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(h),m),_=Math.pow(h.distanceToSquared(d),m),f=Math.pow(d.distanceToSquared(u),m);_<1e-4&&(_=1),g<1e-4&&(g=_),f<1e-4&&(f=_),ma.initNonuniformCatmullRom(c.x,h.x,d.x,u.x,g,_,f),ga.initNonuniformCatmullRom(c.y,h.y,d.y,u.y,g,_,f),_a.initNonuniformCatmullRom(c.z,h.z,d.z,u.z,g,_,f)}else this.curveType==="catmullrom"&&(ma.initCatmullRom(c.x,h.x,d.x,u.x,this.tension),ga.initCatmullRom(c.y,h.y,d.y,u.y,this.tension),_a.initCatmullRom(c.z,h.z,d.z,u.z,this.tension));return n.set(ma.calc(l),ga.calc(l),_a.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new U().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Il(s,t,e,n,i){const r=(n-t)*.5,o=(i-e)*.5,a=s*s,l=s*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*s+e}function rd(s,t){const e=1-s;return e*e*t}function ad(s,t){return 2*(1-s)*s*t}function od(s,t){return s*s*t}function Cs(s,t,e,n){return rd(s,t)+ad(s,e)+od(s,n)}function ld(s,t){const e=1-s;return e*e*e*t}function cd(s,t){const e=1-s;return 3*e*e*s*t}function hd(s,t){return 3*(1-s)*s*s*t}function ud(s,t){return s*s*s*t}function Ps(s,t,e,n,i){return ld(s,t)+cd(s,e)+hd(s,n)+ud(s,i)}class Yc extends wn{constructor(t=new ft,e=new ft,n=new ft,i=new ft){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new ft){const n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ps(t,i.x,r.x,o.x,a.x),Ps(t,i.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class dd extends wn{constructor(t=new U,e=new U,n=new U,i=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new U){const n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ps(t,i.x,r.x,o.x,a.x),Ps(t,i.y,r.y,o.y,a.y),Ps(t,i.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class $c extends wn{constructor(t=new ft,e=new ft){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ft){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ft){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class fd extends wn{constructor(t=new U,e=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new U){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new U){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Zc extends wn{constructor(t=new ft,e=new ft,n=new ft){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ft){const n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(Cs(t,i.x,r.x,o.x),Cs(t,i.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class pd extends wn{constructor(t=new U,e=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new U){const n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(Cs(t,i.x,r.x,o.x),Cs(t,i.y,r.y,o.y),Cs(t,i.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Kc extends wn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ft){const n=e,i=this.points,r=(i.length-1)*t,o=Math.floor(r),a=r-o,l=i[o===0?o:o-1],c=i[o],u=i[o>i.length-2?i.length-1:o+1],h=i[o>i.length-3?i.length-1:o+2];return n.set(Il(a,l.x,c.x,u.x,h.x),Il(a,l.y,c.y,u.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new ft().fromArray(i))}return this}}var Ul=Object.freeze({__proto__:null,ArcCurve:id,CatmullRomCurve3:sd,CubicBezierCurve:Yc,CubicBezierCurve3:dd,EllipseCurve:Go,LineCurve:$c,LineCurve3:fd,QuadraticBezierCurve:Zc,QuadraticBezierCurve3:pd,SplineCurve:Kc});class md extends wn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ul[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),i=this.getCurveLengths();let r=0;for(;r<i.length;){if(i[r]>=n){const o=i[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let i=0,r=this.curves;i<r.length;i++){const o=r[i],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){const u=l[c];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(new Ul[i.type]().fromJSON(i))}return this}}class Nl extends md{constructor(t){super(),this.type="Path",this.currentPoint=new ft,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new $c(this.currentPoint.clone(),new ft(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){const r=new Zc(this.currentPoint.clone(),new ft(t,e),new ft(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,o){const a=new Yc(this.currentPoint.clone(),new ft(t,e),new ft(n,i),new ft(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new Kc(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,i,r,o),this}absarc(t,e,n,i,r,o){return this.absellipse(t,e,n,n,i,r,o),this}ellipse(t,e,n,i,r,o,a,l){const c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+c,e+u,n,i,r,o,a,l),this}absellipse(t,e,n,i,r,o,a,l){const c=new Go(t,e,n,i,r,o,a,l);if(this.curves.length>0){const h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);const u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Jc extends Nl{constructor(t){super(t),this.uuid=bn(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(new Nl().fromJSON(i))}return this}}function gd(s,t,e=2){const n=t&&t.length,i=n?t[0]*e:s.length;let r=jc(s,0,i,e,!0);const o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=yd(s,t,r,e)),s.length>80*e){a=1/0,l=1/0;let u=-1/0,h=-1/0;for(let d=e;d<i;d+=e){const m=s[d],g=s[d+1];m<a&&(a=m),g<l&&(l=g),m>u&&(u=m),g>h&&(h=g)}c=Math.max(u-a,h-l),c=c!==0?32767/c:0}return ks(r,o,e,a,l,c,0),o}function jc(s,t,e,n,i){let r;if(i===Dd(s,t,e,n)>0)for(let o=t;o<e;o+=n)r=Fl(o/n|0,s[o],s[o+1],r);else for(let o=e-n;o>=t;o-=n)r=Fl(o/n|0,s[o],s[o+1],r);return r&&is(r,r.next)&&(Gs(r),r=r.next),r}function Ei(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(is(e,e.next)||Ee(e.prev,e,e.next)===0)){if(Gs(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function ks(s,t,e,n,i,r,o){if(!s)return;!o&&r&&Td(s,n,i,r);let a=s;for(;s.prev!==s.next;){const l=s.prev,c=s.next;if(r?vd(s,n,i,r):_d(s)){t.push(l.i,s.i,c.i),Gs(s),s=c.next,a=c.next;continue}if(s=c,s===a){o?o===1?(s=xd(Ei(s),t),ks(s,t,e,n,i,r,2)):o===2&&Md(s,t,e,n,i,r):ks(Ei(s),t,e,n,i,r,1);break}}}function _d(s){const t=s.prev,e=s,n=s.next;if(Ee(t,e,n)>=0)return!1;const i=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,u=Math.min(i,r,o),h=Math.min(a,l,c),d=Math.max(i,r,o),m=Math.max(a,l,c);let g=n.next;for(;g!==t;){if(g.x>=u&&g.x<=d&&g.y>=h&&g.y<=m&&Ss(i,a,r,l,o,c,g.x,g.y)&&Ee(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function vd(s,t,e,n){const i=s.prev,r=s,o=s.next;if(Ee(i,r,o)>=0)return!1;const a=i.x,l=r.x,c=o.x,u=i.y,h=r.y,d=o.y,m=Math.min(a,l,c),g=Math.min(u,h,d),_=Math.max(a,l,c),f=Math.max(u,h,d),p=_o(m,g,t,e,n),b=_o(_,f,t,e,n);let M=s.prevZ,v=s.nextZ;for(;M&&M.z>=p&&v&&v.z<=b;){if(M.x>=m&&M.x<=_&&M.y>=g&&M.y<=f&&M!==i&&M!==o&&Ss(a,u,l,h,c,d,M.x,M.y)&&Ee(M.prev,M,M.next)>=0||(M=M.prevZ,v.x>=m&&v.x<=_&&v.y>=g&&v.y<=f&&v!==i&&v!==o&&Ss(a,u,l,h,c,d,v.x,v.y)&&Ee(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;M&&M.z>=p;){if(M.x>=m&&M.x<=_&&M.y>=g&&M.y<=f&&M!==i&&M!==o&&Ss(a,u,l,h,c,d,M.x,M.y)&&Ee(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;v&&v.z<=b;){if(v.x>=m&&v.x<=_&&v.y>=g&&v.y<=f&&v!==i&&v!==o&&Ss(a,u,l,h,c,d,v.x,v.y)&&Ee(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function xd(s,t){let e=s;do{const n=e.prev,i=e.next.next;!is(n,i)&&th(n,e,e.next,i)&&Hs(n,i)&&Hs(i,n)&&(t.push(n.i,e.i,i.i),Gs(e),Gs(e.next),e=s=i),e=e.next}while(e!==s);return Ei(e)}function Md(s,t,e,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Cd(o,a)){let l=eh(o,a);o=Ei(o,o.next),l=Ei(l,l.next),ks(o,t,e,n,i,r,0),ks(l,t,e,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function yd(s,t,e,n){const i=[];for(let r=0,o=t.length;r<o;r++){const a=t[r]*n,l=r<o-1?t[r+1]*n:s.length,c=jc(s,a,l,n,!1);c===c.next&&(c.steiner=!0),i.push(Rd(c))}i.sort(Sd);for(let r=0;r<i.length;r++)e=bd(i[r],e);return e}function Sd(s,t){let e=s.x-t.x;if(e===0&&(e=s.y-t.y,e===0)){const n=(s.next.y-s.y)/(s.next.x-s.x),i=(t.next.y-t.y)/(t.next.x-t.x);e=n-i}return e}function bd(s,t){const e=Ed(s,t);if(!e)return t;const n=eh(e,s);return Ei(n,n.next),Ei(e,e.next)}function Ed(s,t){let e=t;const n=s.x,i=s.y;let r=-1/0,o;if(is(s,e))return e;do{if(is(s,e.next))return e.next;if(i<=e.y&&i>=e.next.y&&e.next.y!==e.y){const h=e.x+(i-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(h<=n&&h>r&&(r=h,o=e.x<e.next.x?e:e.next,h===n))return o}e=e.next}while(e!==t);if(!o)return null;const a=o,l=o.x,c=o.y;let u=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Qc(i<c?n:r,i,l,c,i<c?r:n,i,e.x,e.y)){const h=Math.abs(i-e.y)/(n-e.x);Hs(e,s)&&(h<u||h===u&&(e.x>o.x||e.x===o.x&&wd(o,e)))&&(o=e,u=h)}e=e.next}while(e!==a);return o}function wd(s,t){return Ee(s.prev,s,t.prev)<0&&Ee(t.next,s,s.next)<0}function Td(s,t,e,n){let i=s;do i.z===0&&(i.z=_o(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,Ad(i)}function Ad(s){let t,e=1;do{let n=s,i;s=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(i=n,n=n.nextZ,a--):(i=o,o=o.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=o}r.nextZ=null,e*=2}while(t>1);return s}function _o(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function Rd(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function Qc(s,t,e,n,i,r,o,a){return(i-o)*(t-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(i-o)*(n-a)}function Ss(s,t,e,n,i,r,o,a){return!(s===o&&t===a)&&Qc(s,t,e,n,i,r,o,a)}function Cd(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!Pd(s,t)&&(Hs(s,t)&&Hs(t,s)&&Ld(s,t)&&(Ee(s.prev,s,t.prev)||Ee(s,t.prev,t))||is(s,t)&&Ee(s.prev,s,s.next)>0&&Ee(t.prev,t,t.next)>0)}function Ee(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function is(s,t){return s.x===t.x&&s.y===t.y}function th(s,t,e,n){const i=Mr(Ee(s,t,e)),r=Mr(Ee(s,t,n)),o=Mr(Ee(e,n,s)),a=Mr(Ee(e,n,t));return!!(i!==r&&o!==a||i===0&&xr(s,e,t)||r===0&&xr(s,n,t)||o===0&&xr(e,s,n)||a===0&&xr(e,t,n))}function xr(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function Mr(s){return s>0?1:s<0?-1:0}function Pd(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&th(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function Hs(s,t){return Ee(s.prev,s,s.next)<0?Ee(s,t,s.next)>=0&&Ee(s,s.prev,t)>=0:Ee(s,t,s.prev)<0||Ee(s,s.next,t)<0}function Ld(s,t){let e=s,n=!1;const i=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function eh(s,t){const e=vo(s.i,s.x,s.y),n=vo(t.i,t.x,t.y),i=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Fl(s,t,e,n){const i=vo(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Gs(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function vo(s,t,e){return{i:s,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Dd(s,t,e,n){let i=0;for(let r=t,o=e-n;r<e;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}class Id{static triangulate(t,e,n=2){return gd(t,e,n)}}class Ls{static area(t){const e=t.length;let n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return n*.5}static isClockWise(t){return Ls.area(t)<0}static triangulateShape(t,e){const n=[],i=[],r=[];Ol(t),Bl(n,t);let o=t.length;e.forEach(Ol);for(let l=0;l<e.length;l++)i.push(o),o+=e[l].length,Bl(n,e[l]);const a=Id.triangulate(n,i);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}}function Ol(s){const t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function Bl(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}class Nr extends Xs{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Nr(t.radius,t.detail)}}class fn extends Xs{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new fn(t.radius,t.detail)}}class cn extends De{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(i),c=a+1,u=l+1,h=t/a,d=e/l,m=[],g=[],_=[],f=[];for(let p=0;p<u;p++){const b=p*d-o;for(let M=0;M<c;M++){const v=M*h-r;g.push(v,-b,0),_.push(0,0,1),f.push(M/a),f.push(1-p/l)}}for(let p=0;p<l;p++)for(let b=0;b<a;b++){const M=b+c*p,v=b+c*(p+1),T=b+1+c*(p+1),A=b+1+c*p;m.push(M,v,A),m.push(v,T,A)}this.setIndex(m),this.setAttribute("position",new ee(g,3)),this.setAttribute("normal",new ee(_,3)),this.setAttribute("uv",new ee(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new cn(t.width,t.height,t.widthSegments,t.heightSegments)}}class Ji extends De{constructor(t=.5,e=1,n=32,i=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);const a=[],l=[],c=[],u=[];let h=t;const d=(e-t)/i,m=new U,g=new ft;for(let _=0;_<=i;_++){for(let f=0;f<=n;f++){const p=r+f/n*o;m.x=h*Math.cos(p),m.y=h*Math.sin(p),l.push(m.x,m.y,m.z),c.push(0,0,1),g.x=(m.x/e+1)/2,g.y=(m.y/e+1)/2,u.push(g.x,g.y)}h+=d}for(let _=0;_<i;_++){const f=_*(n+1);for(let p=0;p<n;p++){const b=p+f,M=b,v=b+n+1,T=b+n+2,A=b+1;a.push(M,v,A),a.push(v,T,A)}}this.setIndex(a),this.setAttribute("position",new ee(l,3)),this.setAttribute("normal",new ee(c,3)),this.setAttribute("uv",new ee(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ji(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Wo extends De{constructor(t=new Jc([new ft(0,.5),new ft(-.5,-.5),new ft(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const n=[],i=[],r=[],o=[];let a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let u=0;u<t.length;u++)c(t[u]),this.addGroup(a,l,u),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new ee(i,3)),this.setAttribute("normal",new ee(r,3)),this.setAttribute("uv",new ee(o,2));function c(u){const h=i.length/3,d=u.extractPoints(e);let m=d.shape;const g=d.holes;Ls.isClockWise(m)===!1&&(m=m.reverse());for(let f=0,p=g.length;f<p;f++){const b=g[f];Ls.isClockWise(b)===!0&&(g[f]=b.reverse())}const _=Ls.triangulateShape(m,g);for(let f=0,p=g.length;f<p;f++){const b=g[f];m=m.concat(b)}for(let f=0,p=m.length;f<p;f++){const b=m[f];i.push(b.x,b.y,0),r.push(0,0,1),o.push(b.x,b.y)}for(let f=0,p=_.length;f<p;f++){const b=_[f],M=b[0]+h,v=b[1]+h,T=b[2]+h;n.push(M,v,T),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return Ud(e,t)}static fromJSON(t,e){const n=[];for(let i=0,r=t.shapes.length;i<r;i++){const o=e[t.shapes[i]];n.push(o)}return new Wo(n,t.curveSegments)}}function Ud(s,t){if(t.shapes=[],Array.isArray(s))for(let e=0,n=s.length;e<n;e++){const i=s[e];t.shapes.push(i.uuid)}else t.shapes.push(s.uuid);return t}class vn extends De{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(o+a,Math.PI);let c=0;const u=[],h=new U,d=new U,m=[],g=[],_=[],f=[];for(let p=0;p<=n;p++){const b=[],M=p/n;let v=0;p===0&&o===0?v=.5/e:p===n&&l===Math.PI&&(v=-.5/e);for(let T=0;T<=e;T++){const A=T/e;h.x=-t*Math.cos(i+A*r)*Math.sin(o+M*a),h.y=t*Math.cos(o+M*a),h.z=t*Math.sin(i+A*r)*Math.sin(o+M*a),g.push(h.x,h.y,h.z),d.copy(h).normalize(),_.push(d.x,d.y,d.z),f.push(A+v,1-M),b.push(c++)}u.push(b)}for(let p=0;p<n;p++)for(let b=0;b<e;b++){const M=u[p][b+1],v=u[p][b],T=u[p+1][b],A=u[p+1][b+1];(p!==0||o>0)&&m.push(M,v,A),(p!==n-1||l<Math.PI)&&m.push(v,T,A)}this.setIndex(m),this.setAttribute("position",new ee(g,3)),this.setAttribute("normal",new ee(_,3)),this.setAttribute("uv",new ee(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new vn(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Je extends De{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);const o=[],a=[],l=[],c=[],u=new U,h=new U,d=new U;for(let m=0;m<=n;m++)for(let g=0;g<=i;g++){const _=g/i*r,f=m/n*Math.PI*2;h.x=(t+e*Math.cos(f))*Math.cos(_),h.y=(t+e*Math.cos(f))*Math.sin(_),h.z=e*Math.sin(f),a.push(h.x,h.y,h.z),u.x=t*Math.cos(_),u.y=t*Math.sin(_),d.subVectors(h,u).normalize(),l.push(d.x,d.y,d.z),c.push(g/i),c.push(m/n)}for(let m=1;m<=n;m++)for(let g=1;g<=i;g++){const _=(i+1)*m+g-1,f=(i+1)*(m-1)+g-1,p=(i+1)*(m-1)+g,b=(i+1)*m+g;o.push(_,f,b),o.push(f,p,b)}this.setIndex(o),this.setAttribute("position",new ee(a,3)),this.setAttribute("normal",new ee(l,3)),this.setAttribute("uv",new ee(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Je(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Ce extends ei{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Dt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Dt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Do,this.normalScale=new ft(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Nd extends ei{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Dt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Dt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Do,this.normalScale=new ft(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gn,this.combine=bo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Fd extends ei{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Qh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Od extends ei{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class Xo extends Le{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Dt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class qo extends Xo{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Le.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Dt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const va=new he,zl=new U,kl=new U;class nh{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ft(512,512),this.mapType=En,this.map=null,this.mapPass=null,this.matrix=new he,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Bo,this._frameExtents=new ft(1,1),this._viewportCount=1,this._viewports=[new pe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;zl.setFromMatrixPosition(t.matrixWorld),e.position.copy(zl),kl.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(kl),e.updateMatrixWorld(),va.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(va,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(va)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Hl=new he,vs=new U,xa=new U;class Bd extends nh{constructor(){super(new $e(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ft(4,2),this._viewportCount=6,this._viewports=[new pe(2,1,1,1),new pe(0,1,1,1),new pe(3,1,1,1),new pe(1,1,1,1),new pe(3,0,1,1),new pe(1,0,1,1)],this._cubeDirections=[new U(1,0,0),new U(-1,0,0),new U(0,0,1),new U(0,0,-1),new U(0,1,0),new U(0,-1,0)],this._cubeUps=[new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,0,1),new U(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,i=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),vs.setFromMatrixPosition(t.matrixWorld),n.position.copy(vs),xa.copy(n.position),xa.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(xa),n.updateMatrixWorld(),i.makeTranslation(-vs.x,-vs.y,-vs.z),Hl.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Hl,n.coordinateSystem,n.reversedDepth)}}class Mi extends Xo{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Bd}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class ih extends Hc{constructor(t=-1,e=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-t,o=n+t,a=i+e,l=i-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class zd extends nh{constructor(){super(new ih(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class yi extends Xo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Le.DEFAULT_UP),this.updateMatrix(),this.target=new Le,this.shadow=new zd}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class kd extends $e{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}const Gl=new he;class Hd{constructor(t,e,n=0,i=1/0){this.ray=new No(t,e),this.near=n,this.far=i,this.camera=null,this.layers=new Fo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Gl.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Gl),this}intersectObject(t,e=!0,n=[]){return xo(t,this,n,e),n.sort(Vl),n}intersectObjects(t,e=!0,n=[]){for(let i=0,r=t.length;i<r;i++)xo(t[i],this,n,e);return n.sort(Vl),n}}function Vl(s,t){return s.distance-t.distance}function xo(s,t,e,n){let i=!0;if(s.layers.test(t.layers)&&s.raycast(t,e)===!1&&(i=!1),i===!0&&n===!0){const r=s.children;for(let o=0,a=r.length;o<a;o++)xo(r[o],t,e,!0)}}function Wl(s,t,e,n){const i=Gd(n);switch(e){case Lc:return s*t;case Ro:return s*t/i.components*i.byteLength;case Co:return s*t/i.components*i.byteLength;case Ic:return s*t*2/i.components*i.byteLength;case Po:return s*t*2/i.components*i.byteLength;case Dc:return s*t*3/i.components*i.byteLength;case mn:return s*t*4/i.components*i.byteLength;case Lo:return s*t*4/i.components*i.byteLength;case wr:case Tr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Ar:case Rr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Ha:case Va:return Math.max(s,16)*Math.max(t,8)/4;case ka:case Ga:return Math.max(s,8)*Math.max(t,8)/2;case Wa:case Xa:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case qa:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Ya:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case $a:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Za:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Ka:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case Ja:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case ja:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Qa:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case to:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case eo:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case no:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case io:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case so:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case ro:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case ao:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case oo:case lo:case co:return Math.ceil(s/4)*Math.ceil(t/4)*16;case ho:case uo:return Math.ceil(s/4)*Math.ceil(t/4)*8;case fo:case po:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Gd(s){switch(s){case En:case Ac:return{byteLength:1,components:1};case Us:case Rc:case Vs:return{byteLength:2,components:1};case To:case Ao:return{byteLength:2,components:4};case Si:case wo:case yn:return{byteLength:4,components:1};case Cc:case Pc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:So}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=So);function sh(){let s=null,t=!1,e=null,n=null;function i(r,o){e(r,o),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function Vd(s){const t=new WeakMap;function e(a,l){const c=a.array,u=a.usage,h=c.byteLength,d=s.createBuffer();s.bindBuffer(l,d),s.bufferData(l,c,u),a.onUploadCallback();let m;if(c instanceof Float32Array)m=s.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)m=s.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?m=s.HALF_FLOAT:m=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=s.SHORT;else if(c instanceof Uint32Array)m=s.UNSIGNED_INT;else if(c instanceof Int32Array)m=s.INT;else if(c instanceof Int8Array)m=s.BYTE;else if(c instanceof Uint8Array)m=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)m=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,l,c){const u=l.array,h=l.updateRanges;if(s.bindBuffer(c,a),h.length===0)s.bufferSubData(c,0,u);else{h.sort((m,g)=>m.start-g.start);let d=0;for(let m=1;m<h.length;m++){const g=h[d],_=h[m];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++d,h[d]=_)}h.length=d+1;for(let m=0,g=h.length;m<g;m++){const _=h[m];s.bufferSubData(c,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(s.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:r,update:o}}var Wd=`#ifdef USE_ALPHAHASH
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
#endif`,qd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Yd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,$d=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Zd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Kd=`#ifdef USE_AOMAP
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
#endif`,Jd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,jd=`#ifdef USE_BATCHING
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
#endif`,af=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,of=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Mf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,yf="gl_FragColor = linearToOutputTexel( gl_FragColor );",Sf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,bf=`#ifdef USE_ENVMAP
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
#endif`,Ef=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,wf=`#ifdef USE_ENVMAP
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
#endif`,Tf=`#ifdef USE_ENVMAP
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
#endif`,Rf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Cf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Pf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Lf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Df=`#ifdef USE_GRADIENTMAP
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
}`,If=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Uf=`LambertMaterial material;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ff=`uniform bool receiveShadow;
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
#endif`,Of=`#ifdef USE_ENVMAP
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
#endif`,Bf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,zf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,kf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Hf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Gf=`PhysicalMaterial material;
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
#endif`,qf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Yf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,$f=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Zf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Kf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Jf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,jf=`#ifdef USE_MAP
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
#endif`,tp=`#if defined( USE_POINTS_UV )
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
#endif`,ep=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,np=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ip=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,sp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,rp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ap=`#ifdef USE_MORPHTARGETS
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
#endif`,op=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,lp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,cp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,hp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,up=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,dp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,fp=`#ifdef USE_NORMALMAP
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
#endif`,pp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,mp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,gp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,_p=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,vp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,xp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Mp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,yp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Sp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,bp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ep=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,wp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Tp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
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
#endif`,Ap=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Rp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Cp=`float getShadowMask() {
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
}`,Pp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Lp=`#ifdef USE_SKINNING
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
#endif`,Dp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ip=`#ifdef USE_SKINNING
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
#endif`,Up=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Np=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Fp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Op=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Bp=`#ifdef USE_TRANSMISSION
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
#endif`,zp=`#ifdef USE_TRANSMISSION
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
#endif`,kp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Hp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Wp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Xp=`uniform sampler2D t2D;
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
}`,qp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Yp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,$p=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Zp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Kp=`#include <common>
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
}`,Jp=`#if DEPTH_PACKING == 3200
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
}`,jp=`#define DISTANCE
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
}`,Qp=`#define DISTANCE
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
}`,t0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,e0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,n0=`uniform float scale;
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
}`,i0=`uniform vec3 diffuse;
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
}`,s0=`#include <common>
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
}`,r0=`uniform vec3 diffuse;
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
}`,a0=`#define LAMBERT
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
}`,o0=`#define LAMBERT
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
}`,l0=`#define MATCAP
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
}`,c0=`#define MATCAP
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
}`,h0=`#define NORMAL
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
}`,u0=`#define NORMAL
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
}`,d0=`#define PHONG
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
}`,f0=`#define PHONG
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
}`,p0=`#define STANDARD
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
}`,m0=`#define STANDARD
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
}`,g0=`#define TOON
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
}`,_0=`#define TOON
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
}`,v0=`uniform float size;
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
}`,x0=`uniform vec3 diffuse;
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
}`,M0=`#include <common>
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
}`,y0=`uniform vec3 color;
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
}`,S0=`uniform float rotation;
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
}`,b0=`uniform vec3 diffuse;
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
}`,qt={alphahash_fragment:Wd,alphahash_pars_fragment:Xd,alphamap_fragment:qd,alphamap_pars_fragment:Yd,alphatest_fragment:$d,alphatest_pars_fragment:Zd,aomap_fragment:Kd,aomap_pars_fragment:Jd,batching_pars_vertex:jd,batching_vertex:Qd,begin_vertex:tf,beginnormal_vertex:ef,bsdfs:nf,iridescence_fragment:sf,bumpmap_pars_fragment:rf,clipping_planes_fragment:af,clipping_planes_pars_fragment:of,clipping_planes_pars_vertex:lf,clipping_planes_vertex:cf,color_fragment:hf,color_pars_fragment:uf,color_pars_vertex:df,color_vertex:ff,common:pf,cube_uv_reflection_fragment:mf,defaultnormal_vertex:gf,displacementmap_pars_vertex:_f,displacementmap_vertex:vf,emissivemap_fragment:xf,emissivemap_pars_fragment:Mf,colorspace_fragment:yf,colorspace_pars_fragment:Sf,envmap_fragment:bf,envmap_common_pars_fragment:Ef,envmap_pars_fragment:wf,envmap_pars_vertex:Tf,envmap_physical_pars_fragment:Of,envmap_vertex:Af,fog_vertex:Rf,fog_pars_vertex:Cf,fog_fragment:Pf,fog_pars_fragment:Lf,gradientmap_pars_fragment:Df,lightmap_pars_fragment:If,lights_lambert_fragment:Uf,lights_lambert_pars_fragment:Nf,lights_pars_begin:Ff,lights_toon_fragment:Bf,lights_toon_pars_fragment:zf,lights_phong_fragment:kf,lights_phong_pars_fragment:Hf,lights_physical_fragment:Gf,lights_physical_pars_fragment:Vf,lights_fragment_begin:Wf,lights_fragment_maps:Xf,lights_fragment_end:qf,logdepthbuf_fragment:Yf,logdepthbuf_pars_fragment:$f,logdepthbuf_pars_vertex:Zf,logdepthbuf_vertex:Kf,map_fragment:Jf,map_pars_fragment:jf,map_particle_fragment:Qf,map_particle_pars_fragment:tp,metalnessmap_fragment:ep,metalnessmap_pars_fragment:np,morphinstance_vertex:ip,morphcolor_vertex:sp,morphnormal_vertex:rp,morphtarget_pars_vertex:ap,morphtarget_vertex:op,normal_fragment_begin:lp,normal_fragment_maps:cp,normal_pars_fragment:hp,normal_pars_vertex:up,normal_vertex:dp,normalmap_pars_fragment:fp,clearcoat_normal_fragment_begin:pp,clearcoat_normal_fragment_maps:mp,clearcoat_pars_fragment:gp,iridescence_pars_fragment:_p,opaque_fragment:vp,packing:xp,premultiplied_alpha_fragment:Mp,project_vertex:yp,dithering_fragment:Sp,dithering_pars_fragment:bp,roughnessmap_fragment:Ep,roughnessmap_pars_fragment:wp,shadowmap_pars_fragment:Tp,shadowmap_pars_vertex:Ap,shadowmap_vertex:Rp,shadowmask_pars_fragment:Cp,skinbase_vertex:Pp,skinning_pars_vertex:Lp,skinning_vertex:Dp,skinnormal_vertex:Ip,specularmap_fragment:Up,specularmap_pars_fragment:Np,tonemapping_fragment:Fp,tonemapping_pars_fragment:Op,transmission_fragment:Bp,transmission_pars_fragment:zp,uv_pars_fragment:kp,uv_pars_vertex:Hp,uv_vertex:Gp,worldpos_vertex:Vp,background_vert:Wp,background_frag:Xp,backgroundCube_vert:qp,backgroundCube_frag:Yp,cube_vert:$p,cube_frag:Zp,depth_vert:Kp,depth_frag:Jp,distanceRGBA_vert:jp,distanceRGBA_frag:Qp,equirect_vert:t0,equirect_frag:e0,linedashed_vert:n0,linedashed_frag:i0,meshbasic_vert:s0,meshbasic_frag:r0,meshlambert_vert:a0,meshlambert_frag:o0,meshmatcap_vert:l0,meshmatcap_frag:c0,meshnormal_vert:h0,meshnormal_frag:u0,meshphong_vert:d0,meshphong_frag:f0,meshphysical_vert:p0,meshphysical_frag:m0,meshtoon_vert:g0,meshtoon_frag:_0,points_vert:v0,points_frag:x0,shadow_vert:M0,shadow_frag:y0,sprite_vert:S0,sprite_frag:b0},dt={common:{diffuse:{value:new Dt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xt},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xt}},envmap:{envMap:{value:null},envMapRotation:{value:new Xt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xt},normalScale:{value:new ft(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Dt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Dt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0},uvTransform:{value:new Xt}},sprite:{diffuse:{value:new Dt(16777215)},opacity:{value:1},center:{value:new ft(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xt},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0}}},xn={basic:{uniforms:Ye([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.fog]),vertexShader:qt.meshbasic_vert,fragmentShader:qt.meshbasic_frag},lambert:{uniforms:Ye([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,dt.lights,{emissive:{value:new Dt(0)}}]),vertexShader:qt.meshlambert_vert,fragmentShader:qt.meshlambert_frag},phong:{uniforms:Ye([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,dt.lights,{emissive:{value:new Dt(0)},specular:{value:new Dt(1118481)},shininess:{value:30}}]),vertexShader:qt.meshphong_vert,fragmentShader:qt.meshphong_frag},standard:{uniforms:Ye([dt.common,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.roughnessmap,dt.metalnessmap,dt.fog,dt.lights,{emissive:{value:new Dt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:qt.meshphysical_vert,fragmentShader:qt.meshphysical_frag},toon:{uniforms:Ye([dt.common,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.gradientmap,dt.fog,dt.lights,{emissive:{value:new Dt(0)}}]),vertexShader:qt.meshtoon_vert,fragmentShader:qt.meshtoon_frag},matcap:{uniforms:Ye([dt.common,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,{matcap:{value:null}}]),vertexShader:qt.meshmatcap_vert,fragmentShader:qt.meshmatcap_frag},points:{uniforms:Ye([dt.points,dt.fog]),vertexShader:qt.points_vert,fragmentShader:qt.points_frag},dashed:{uniforms:Ye([dt.common,dt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:qt.linedashed_vert,fragmentShader:qt.linedashed_frag},depth:{uniforms:Ye([dt.common,dt.displacementmap]),vertexShader:qt.depth_vert,fragmentShader:qt.depth_frag},normal:{uniforms:Ye([dt.common,dt.bumpmap,dt.normalmap,dt.displacementmap,{opacity:{value:1}}]),vertexShader:qt.meshnormal_vert,fragmentShader:qt.meshnormal_frag},sprite:{uniforms:Ye([dt.sprite,dt.fog]),vertexShader:qt.sprite_vert,fragmentShader:qt.sprite_frag},background:{uniforms:{uvTransform:{value:new Xt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:qt.background_vert,fragmentShader:qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Xt}},vertexShader:qt.backgroundCube_vert,fragmentShader:qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:qt.cube_vert,fragmentShader:qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:qt.equirect_vert,fragmentShader:qt.equirect_frag},distanceRGBA:{uniforms:Ye([dt.common,dt.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:qt.distanceRGBA_vert,fragmentShader:qt.distanceRGBA_frag},shadow:{uniforms:Ye([dt.lights,dt.fog,{color:{value:new Dt(0)},opacity:{value:1}}]),vertexShader:qt.shadow_vert,fragmentShader:qt.shadow_frag}};xn.physical={uniforms:Ye([xn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xt},clearcoatNormalScale:{value:new ft(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xt},sheen:{value:0},sheenColor:{value:new Dt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xt},transmissionSamplerSize:{value:new ft},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xt},attenuationDistance:{value:0},attenuationColor:{value:new Dt(0)},specularColor:{value:new Dt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xt},anisotropyVector:{value:new ft},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xt}}]),vertexShader:qt.meshphysical_vert,fragmentShader:qt.meshphysical_frag};const yr={r:0,b:0,g:0},li=new gn,E0=new he;function w0(s,t,e,n,i,r,o){const a=new Dt(0);let l=r===!0?0:1,c,u,h=null,d=0,m=null;function g(M){let v=M.isScene===!0?M.background:null;return v&&v.isTexture&&(v=(M.backgroundBlurriness>0?e:t).get(v)),v}function _(M){let v=!1;const T=g(M);T===null?p(a,l):T&&T.isColor&&(p(T,1),v=!0);const A=s.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,o):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function f(M,v){const T=g(v);T&&(T.isCubeTexture||T.mapping===Br)?(u===void 0&&(u=new oe(new Te(1,1,1),new kn({name:"BackgroundCubeMaterial",uniforms:ns(xn.backgroundCube.uniforms),vertexShader:xn.backgroundCube.vertexShader,fragmentShader:xn.backgroundCube.fragmentShader,side:Ze,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(A,C,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),li.copy(v.backgroundRotation),li.x*=-1,li.y*=-1,li.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(li.y*=-1,li.z*=-1),u.material.uniforms.envMap.value=T,u.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(E0.makeRotationFromEuler(li)),u.material.toneMapped=ie.getTransfer(T.colorSpace)!==fe,(h!==T||d!==T.version||m!==s.toneMapping)&&(u.material.needsUpdate=!0,h=T,d=T.version,m=s.toneMapping),u.layers.enableAll(),M.unshift(u,u.geometry,u.material,0,0,null)):T&&T.isTexture&&(c===void 0&&(c=new oe(new cn(2,2),new kn({name:"BackgroundMaterial",uniforms:ns(xn.background.uniforms),vertexShader:xn.background.vertexShader,fragmentShader:xn.background.fragmentShader,side:zn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=T,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=ie.getTransfer(T.colorSpace)!==fe,T.matrixAutoUpdate===!0&&T.updateMatrix(),c.material.uniforms.uvTransform.value.copy(T.matrix),(h!==T||d!==T.version||m!==s.toneMapping)&&(c.material.needsUpdate=!0,h=T,d=T.version,m=s.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function p(M,v){M.getRGB(yr,kc(s)),n.buffers.color.setClear(yr.r,yr.g,yr.b,v,o)}function b(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,v=1){a.set(M),l=v,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,p(a,l)},render:_,addToRenderList:f,dispose:b}}function T0(s,t){const e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null);let r=i,o=!1;function a(S,P,O,W,G){let $=!1;const K=h(W,O,P);r!==K&&(r=K,c(r.object)),$=m(S,W,O,G),$&&g(S,W,O,G),G!==null&&t.update(G,s.ELEMENT_ARRAY_BUFFER),($||o)&&(o=!1,v(S,P,O,W),G!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(G).buffer))}function l(){return s.createVertexArray()}function c(S){return s.bindVertexArray(S)}function u(S){return s.deleteVertexArray(S)}function h(S,P,O){const W=O.wireframe===!0;let G=n[S.id];G===void 0&&(G={},n[S.id]=G);let $=G[P.id];$===void 0&&($={},G[P.id]=$);let K=$[W];return K===void 0&&(K=d(l()),$[W]=K),K}function d(S){const P=[],O=[],W=[];for(let G=0;G<e;G++)P[G]=0,O[G]=0,W[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:O,attributeDivisors:W,object:S,attributes:{},index:null}}function m(S,P,O,W){const G=r.attributes,$=P.attributes;let K=0;const tt=O.getAttributes();for(const Y in tt)if(tt[Y].location>=0){const _t=G[Y];let At=$[Y];if(At===void 0&&(Y==="instanceMatrix"&&S.instanceMatrix&&(At=S.instanceMatrix),Y==="instanceColor"&&S.instanceColor&&(At=S.instanceColor)),_t===void 0||_t.attribute!==At||At&&_t.data!==At.data)return!0;K++}return r.attributesNum!==K||r.index!==W}function g(S,P,O,W){const G={},$=P.attributes;let K=0;const tt=O.getAttributes();for(const Y in tt)if(tt[Y].location>=0){let _t=$[Y];_t===void 0&&(Y==="instanceMatrix"&&S.instanceMatrix&&(_t=S.instanceMatrix),Y==="instanceColor"&&S.instanceColor&&(_t=S.instanceColor));const At={};At.attribute=_t,_t&&_t.data&&(At.data=_t.data),G[Y]=At,K++}r.attributes=G,r.attributesNum=K,r.index=W}function _(){const S=r.newAttributes;for(let P=0,O=S.length;P<O;P++)S[P]=0}function f(S){p(S,0)}function p(S,P){const O=r.newAttributes,W=r.enabledAttributes,G=r.attributeDivisors;O[S]=1,W[S]===0&&(s.enableVertexAttribArray(S),W[S]=1),G[S]!==P&&(s.vertexAttribDivisor(S,P),G[S]=P)}function b(){const S=r.newAttributes,P=r.enabledAttributes;for(let O=0,W=P.length;O<W;O++)P[O]!==S[O]&&(s.disableVertexAttribArray(O),P[O]=0)}function M(S,P,O,W,G,$,K){K===!0?s.vertexAttribIPointer(S,P,O,G,$):s.vertexAttribPointer(S,P,O,W,G,$)}function v(S,P,O,W){_();const G=W.attributes,$=O.getAttributes(),K=P.defaultAttributeValues;for(const tt in $){const Y=$[tt];if(Y.location>=0){let ot=G[tt];if(ot===void 0&&(tt==="instanceMatrix"&&S.instanceMatrix&&(ot=S.instanceMatrix),tt==="instanceColor"&&S.instanceColor&&(ot=S.instanceColor)),ot!==void 0){const _t=ot.normalized,At=ot.itemSize,Ht=t.get(ot);if(Ht===void 0)continue;const se=Ht.buffer,le=Ht.type,jt=Ht.bytesPerElement,J=le===s.INT||le===s.UNSIGNED_INT||ot.gpuType===wo;if(ot.isInterleavedBufferAttribute){const et=ot.data,xt=et.stride,Nt=ot.offset;if(et.isInstancedInterleavedBuffer){for(let St=0;St<Y.locationSize;St++)p(Y.location+St,et.meshPerAttribute);S.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=et.meshPerAttribute*et.count)}else for(let St=0;St<Y.locationSize;St++)f(Y.location+St);s.bindBuffer(s.ARRAY_BUFFER,se);for(let St=0;St<Y.locationSize;St++)M(Y.location+St,At/Y.locationSize,le,_t,xt*jt,(Nt+At/Y.locationSize*St)*jt,J)}else{if(ot.isInstancedBufferAttribute){for(let et=0;et<Y.locationSize;et++)p(Y.location+et,ot.meshPerAttribute);S.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=ot.meshPerAttribute*ot.count)}else for(let et=0;et<Y.locationSize;et++)f(Y.location+et);s.bindBuffer(s.ARRAY_BUFFER,se);for(let et=0;et<Y.locationSize;et++)M(Y.location+et,At/Y.locationSize,le,_t,At*jt,At/Y.locationSize*et*jt,J)}}else if(K!==void 0){const _t=K[tt];if(_t!==void 0)switch(_t.length){case 2:s.vertexAttrib2fv(Y.location,_t);break;case 3:s.vertexAttrib3fv(Y.location,_t);break;case 4:s.vertexAttrib4fv(Y.location,_t);break;default:s.vertexAttrib1fv(Y.location,_t)}}}}b()}function T(){R();for(const S in n){const P=n[S];for(const O in P){const W=P[O];for(const G in W)u(W[G].object),delete W[G];delete P[O]}delete n[S]}}function A(S){if(n[S.id]===void 0)return;const P=n[S.id];for(const O in P){const W=P[O];for(const G in W)u(W[G].object),delete W[G];delete P[O]}delete n[S.id]}function C(S){for(const P in n){const O=n[P];if(O[S.id]===void 0)continue;const W=O[S.id];for(const G in W)u(W[G].object),delete W[G];delete O[S.id]}}function R(){y(),o=!0,r!==i&&(r=i,c(r.object))}function y(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:R,resetDefaultState:y,dispose:T,releaseStatesOfGeometry:A,releaseStatesOfProgram:C,initAttributes:_,enableAttribute:f,disableUnusedAttributes:b}}function A0(s,t,e){let n;function i(c){n=c}function r(c,u){s.drawArrays(n,c,u),e.update(u,n,1)}function o(c,u,h){h!==0&&(s.drawArraysInstanced(n,c,u,h),e.update(u,n,h))}function a(c,u,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,h);let m=0;for(let g=0;g<h;g++)m+=u[g];e.update(m,n,1)}function l(c,u,h,d){if(h===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<c.length;g++)o(c[g],u[g],d[g]);else{m.multiDrawArraysInstancedWEBGL(n,c,0,u,0,d,0,h);let g=0;for(let _=0;_<h;_++)g+=u[_]*d[_];e.update(g,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function R0(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const C=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(C){return!(C!==mn&&n.convert(C)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(C){const R=C===Vs&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==En&&n.convert(C)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==yn&&!R)}function l(C){if(C==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const h=e.logarithmicDepthBuffer===!0,d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),m=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=s.getParameter(s.MAX_TEXTURE_SIZE),f=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),b=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),M=s.getParameter(s.MAX_VARYING_VECTORS),v=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),T=g>0,A=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:m,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:f,maxAttributes:p,maxVertexUniforms:b,maxVaryings:M,maxFragmentUniforms:v,vertexTextures:T,maxSamples:A}}function C0(s){const t=this;let e=null,n=0,i=!1,r=!1;const o=new $n,a=new Xt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){const m=h.length!==0||d||n!==0||i;return i=d,n=h.length,m},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){e=u(h,d,0)},this.setState=function(h,d,m){const g=h.clippingPlanes,_=h.clipIntersection,f=h.clipShadows,p=s.get(h);if(!i||g===null||g.length===0||r&&!f)r?u(null):c();else{const b=r?0:n,M=b*4;let v=p.clippingState||null;l.value=v,v=u(g,d,M,m);for(let T=0;T!==M;++T)v[T]=e[T];p.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(h,d,m,g){const _=h!==null?h.length:0;let f=null;if(_!==0){if(f=l.value,g!==!0||f===null){const p=m+_*4,b=d.matrixWorldInverse;a.getNormalMatrix(b),(f===null||f.length<p)&&(f=new Float32Array(p));for(let M=0,v=m;M!==_;++M,v+=4)o.copy(h[M]).applyMatrix4(b,a),o.normal.toArray(f,v),f[v+3]=o.constant}l.value=f,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,f}}function P0(s){let t=new WeakMap;function e(o,a){return a===Oa?o.mapping=Qi:a===Ba&&(o.mapping=ts),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===Oa||a===Ba)if(t.has(o)){const l=t.get(o).texture;return e(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new Zu(l.height);return c.fromEquirectangularTexture(s,o),t.set(o,c),o.addEventListener("dispose",i),e(c.texture,o.mapping)}else return null}}return o}function i(o){const a=o.target;a.removeEventListener("dispose",i);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}const Zi=4,Xl=[.125,.215,.35,.446,.526,.582],di=20,Ma=new ih,ql=new Dt;let ya=null,Sa=0,ba=0,Ea=!1;const hi=(1+Math.sqrt(5))/2,qi=1/hi,Yl=[new U(-hi,qi,0),new U(hi,qi,0),new U(-qi,0,hi),new U(qi,0,hi),new U(0,hi,-qi),new U(0,hi,qi),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)],L0=new U;class $l{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100,r={}){const{size:o=256,position:a=L0}=r;ya=this._renderer.getRenderTarget(),Sa=this._renderer.getActiveCubeFace(),ba=this._renderer.getActiveMipmapLevel(),Ea=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,i,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Jl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Kl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(ya,Sa,ba),this._renderer.xr.enabled=Ea,t.scissorTest=!1,Sr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Qi||t.mapping===ts?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),ya=this._renderer.getRenderTarget(),Sa=this._renderer.getActiveCubeFace(),ba=this._renderer.getActiveMipmapLevel(),Ea=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Mn,minFilter:Mn,generateMipmaps:!1,type:Vs,format:mn,colorSpace:es,depthBuffer:!1},i=Zl(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Zl(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=D0(r)),this._blurMaterial=I0(r,t,e)}return i}_compileMaterial(t){const e=new oe(this._lodPlanes[0],t);this._renderer.compile(e,Ma)}_sceneToCubeUV(t,e,n,i,r){const l=new $e(90,1,e,n),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,m=h.toneMapping;h.getClearColor(ql),h.toneMapping=Jn,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(i),h.clearDepth(),h.setRenderTarget(null));const _=new as({name:"PMREM.Background",side:Ze,depthWrite:!1,depthTest:!1}),f=new oe(new Te,_);let p=!1;const b=t.background;b?b.isColor&&(_.color.copy(b),t.background=null,p=!0):(_.color.copy(ql),p=!0);for(let M=0;M<6;M++){const v=M%3;v===0?(l.up.set(0,c[M],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+u[M],r.y,r.z)):v===1?(l.up.set(0,0,c[M]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+u[M],r.z)):(l.up.set(0,c[M],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+u[M]));const T=this._cubeSize;Sr(i,v*T,M>2?T:0,T,T),h.setRenderTarget(i),p&&h.render(f,l),h.render(t,l)}f.geometry.dispose(),f.material.dispose(),h.toneMapping=m,h.autoClear=d,t.background=b}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===Qi||t.mapping===ts;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Jl()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Kl());const r=i?this._cubemapMaterial:this._equirectMaterial,o=new oe(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const l=this._cubeSize;Sr(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,Ma)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const i=this._lodPlanes.length;for(let r=1;r<i;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Yl[(i-r-1)%Yl.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,i,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,i,"latitudinal",r),this._halfBlur(o,t,n,n,i,"longitudinal",r)}_halfBlur(t,e,n,i,r,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,h=new oe(this._lodPlanes[i],c),d=c.uniforms,m=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*di-1),_=r/g,f=isFinite(r)?1+Math.floor(u*_):di;f>di&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${f} samples when the maximum is set to ${di}`);const p=[];let b=0;for(let C=0;C<di;++C){const R=C/_,y=Math.exp(-R*R/2);p.push(y),C===0?b+=y:C<f&&(b+=2*y)}for(let C=0;C<p.length;C++)p[C]=p[C]/b;d.envMap.value=t.texture,d.samples.value=f,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:M}=this;d.dTheta.value=g,d.mipInt.value=M-n;const v=this._sizeLods[i],T=3*v*(i>M-Zi?i-M+Zi:0),A=4*(this._cubeSize-v);Sr(e,T,A,3*v,2*v),l.setRenderTarget(e),l.render(h,Ma)}}function D0(s){const t=[],e=[],n=[];let i=s;const r=s-Zi+1+Xl.length;for(let o=0;o<r;o++){const a=Math.pow(2,i);e.push(a);let l=1/a;o>s-Zi?l=Xl[o-s+Zi-1]:o===0&&(l=0),n.push(l);const c=1/(a-2),u=-c,h=1+c,d=[u,u,h,u,h,h,u,u,h,h,u,h],m=6,g=6,_=3,f=2,p=1,b=new Float32Array(_*g*m),M=new Float32Array(f*g*m),v=new Float32Array(p*g*m);for(let A=0;A<m;A++){const C=A%3*2/3-1,R=A>2?0:-1,y=[C,R,0,C+2/3,R,0,C+2/3,R+1,0,C,R,0,C+2/3,R+1,0,C,R+1,0];b.set(y,_*g*A),M.set(d,f*g*A);const S=[A,A,A,A,A,A];v.set(S,p*g*A)}const T=new De;T.setAttribute("position",new Ve(b,_)),T.setAttribute("uv",new Ve(M,f)),T.setAttribute("faceIndex",new Ve(v,p)),t.push(T),i>Zi&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Zl(s,t,e){const n=new bi(s,t,e);return n.texture.mapping=Br,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Sr(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function I0(s,t,e){const n=new Float32Array(di),i=new U(0,1,0);return new kn({name:"SphericalGaussianBlur",defines:{n:di,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Yo(),fragmentShader:`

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
		`,blending:Kn,depthTest:!1,depthWrite:!1})}function Kl(){return new kn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Yo(),fragmentShader:`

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
		`,blending:Kn,depthTest:!1,depthWrite:!1})}function Jl(){return new kn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Yo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Kn,depthTest:!1,depthWrite:!1})}function Yo(){return`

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
	`}function U0(s){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===Oa||l===Ba,u=l===Qi||l===ts;if(c||u){let h=t.get(a);const d=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new $l(s)),h=c?e.fromEquirectangular(a,h):e.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),h.texture;if(h!==void 0)return h.texture;{const m=a.image;return c&&m&&m.height>0||u&&m&&i(m)?(e===null&&(e=new $l(s)),h=c?e.fromEquirectangular(a):e.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function i(a){let l=0;const c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function r(a){const l=a.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function N0(s){const t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&zs("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function F0(s,t,e,n){const i={},r=new WeakMap;function o(h){const d=h.target;d.index!==null&&t.remove(d.index);for(const g in d.attributes)t.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete i[d.id];const m=r.get(d);m&&(t.remove(m),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(h,d){return i[d.id]===!0||(d.addEventListener("dispose",o),i[d.id]=!0,e.memory.geometries++),d}function l(h){const d=h.attributes;for(const m in d)t.update(d[m],s.ARRAY_BUFFER)}function c(h){const d=[],m=h.index,g=h.attributes.position;let _=0;if(m!==null){const b=m.array;_=m.version;for(let M=0,v=b.length;M<v;M+=3){const T=b[M+0],A=b[M+1],C=b[M+2];d.push(T,A,A,C,C,T)}}else if(g!==void 0){const b=g.array;_=g.version;for(let M=0,v=b.length/3-1;M<v;M+=3){const T=M+0,A=M+1,C=M+2;d.push(T,A,A,C,C,T)}}else return;const f=new(Nc(d)?zc:Bc)(d,1);f.version=_;const p=r.get(h);p&&t.remove(p),r.set(h,f)}function u(h){const d=r.get(h);if(d){const m=h.index;m!==null&&d.version<m.version&&c(h)}else c(h);return r.get(h)}return{get:a,update:l,getWireframeAttribute:u}}function O0(s,t,e){let n;function i(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,m){s.drawElements(n,m,r,d*o),e.update(m,n,1)}function c(d,m,g){g!==0&&(s.drawElementsInstanced(n,m,r,d*o,g),e.update(m,n,g))}function u(d,m,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,r,d,0,g);let f=0;for(let p=0;p<g;p++)f+=m[p];e.update(f,n,1)}function h(d,m,g,_){if(g===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let p=0;p<d.length;p++)c(d[p]/o,m[p],_[p]);else{f.multiDrawElementsInstancedWEBGL(n,m,0,r,d,0,_,0,g);let p=0;for(let b=0;b<g;b++)p+=m[b]*_[b];e.update(p,n,1)}}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function B0(s){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case s.TRIANGLES:e.triangles+=a*(r/3);break;case s.LINES:e.lines+=a*(r/2);break;case s.LINE_STRIP:e.lines+=a*(r-1);break;case s.LINE_LOOP:e.lines+=a*r;break;case s.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function z0(s,t,e){const n=new WeakMap,i=new pe;function r(o,a,l){const c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0;let d=n.get(a);if(d===void 0||d.count!==h){let S=function(){R.dispose(),n.delete(a),a.removeEventListener("dispose",S)};var m=S;d!==void 0&&d.texture.dispose();const g=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,f=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],b=a.morphAttributes.normal||[],M=a.morphAttributes.color||[];let v=0;g===!0&&(v=1),_===!0&&(v=2),f===!0&&(v=3);let T=a.attributes.position.count*v,A=1;T>t.maxTextureSize&&(A=Math.ceil(T/t.maxTextureSize),T=t.maxTextureSize);const C=new Float32Array(T*A*4*h),R=new Fc(C,T,A,h);R.type=yn,R.needsUpdate=!0;const y=v*4;for(let P=0;P<h;P++){const O=p[P],W=b[P],G=M[P],$=T*A*4*P;for(let K=0;K<O.count;K++){const tt=K*y;g===!0&&(i.fromBufferAttribute(O,K),C[$+tt+0]=i.x,C[$+tt+1]=i.y,C[$+tt+2]=i.z,C[$+tt+3]=0),_===!0&&(i.fromBufferAttribute(W,K),C[$+tt+4]=i.x,C[$+tt+5]=i.y,C[$+tt+6]=i.z,C[$+tt+7]=0),f===!0&&(i.fromBufferAttribute(G,K),C[$+tt+8]=i.x,C[$+tt+9]=i.y,C[$+tt+10]=i.z,C[$+tt+11]=G.itemSize===4?i.w:1)}}d={count:h,texture:R,size:new ft(T,A)},n.set(a,d),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,e);else{let g=0;for(let f=0;f<c.length;f++)g+=c[f];const _=a.morphTargetsRelative?1:1-g;l.getUniforms().setValue(s,"morphTargetBaseInfluence",_),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function k0(s,t,e,n){let i=new WeakMap;function r(l){const c=n.render.frame,u=l.geometry,h=t.get(l,u);if(i.get(h)!==c&&(t.update(h),i.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==c&&(e.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;i.get(d)!==c&&(d.update(),i.set(d,c))}return h}function o(){i=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}const rh=new Ge,jl=new Xc(1,1),ah=new Fc,oh=new Du,lh=new Gc,Ql=[],tc=[],ec=new Float32Array(16),nc=new Float32Array(9),ic=new Float32Array(4);function os(s,t,e){const n=s[0];if(n<=0||n>0)return s;const i=t*e;let r=Ql[i];if(r===void 0&&(r=new Float32Array(i),Ql[i]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,s[o].toArray(r,a)}return r}function Ue(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function Ne(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function Hr(s,t){let e=tc[t];e===void 0&&(e=new Int32Array(t),tc[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function H0(s,t){const e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function G0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ue(e,t))return;s.uniform2fv(this.addr,t),Ne(e,t)}}function V0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ue(e,t))return;s.uniform3fv(this.addr,t),Ne(e,t)}}function W0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ue(e,t))return;s.uniform4fv(this.addr,t),Ne(e,t)}}function X0(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ue(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Ne(e,t)}else{if(Ue(e,n))return;ic.set(n),s.uniformMatrix2fv(this.addr,!1,ic),Ne(e,n)}}function q0(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ue(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Ne(e,t)}else{if(Ue(e,n))return;nc.set(n),s.uniformMatrix3fv(this.addr,!1,nc),Ne(e,n)}}function Y0(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ue(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Ne(e,t)}else{if(Ue(e,n))return;ec.set(n),s.uniformMatrix4fv(this.addr,!1,ec),Ne(e,n)}}function $0(s,t){const e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function Z0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ue(e,t))return;s.uniform2iv(this.addr,t),Ne(e,t)}}function K0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ue(e,t))return;s.uniform3iv(this.addr,t),Ne(e,t)}}function J0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ue(e,t))return;s.uniform4iv(this.addr,t),Ne(e,t)}}function j0(s,t){const e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function Q0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ue(e,t))return;s.uniform2uiv(this.addr,t),Ne(e,t)}}function tm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ue(e,t))return;s.uniform3uiv(this.addr,t),Ne(e,t)}}function em(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ue(e,t))return;s.uniform4uiv(this.addr,t),Ne(e,t)}}function nm(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(jl.compareFunction=Uc,r=jl):r=rh,e.setTexture2D(t||r,i)}function im(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||oh,i)}function sm(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||lh,i)}function rm(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||ah,i)}function am(s){switch(s){case 5126:return H0;case 35664:return G0;case 35665:return V0;case 35666:return W0;case 35674:return X0;case 35675:return q0;case 35676:return Y0;case 5124:case 35670:return $0;case 35667:case 35671:return Z0;case 35668:case 35672:return K0;case 35669:case 35673:return J0;case 5125:return j0;case 36294:return Q0;case 36295:return tm;case 36296:return em;case 35678:case 36198:case 36298:case 36306:case 35682:return nm;case 35679:case 36299:case 36307:return im;case 35680:case 36300:case 36308:case 36293:return sm;case 36289:case 36303:case 36311:case 36292:return rm}}function om(s,t){s.uniform1fv(this.addr,t)}function lm(s,t){const e=os(t,this.size,2);s.uniform2fv(this.addr,e)}function cm(s,t){const e=os(t,this.size,3);s.uniform3fv(this.addr,e)}function hm(s,t){const e=os(t,this.size,4);s.uniform4fv(this.addr,e)}function um(s,t){const e=os(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function dm(s,t){const e=os(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function fm(s,t){const e=os(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function pm(s,t){s.uniform1iv(this.addr,t)}function mm(s,t){s.uniform2iv(this.addr,t)}function gm(s,t){s.uniform3iv(this.addr,t)}function _m(s,t){s.uniform4iv(this.addr,t)}function vm(s,t){s.uniform1uiv(this.addr,t)}function xm(s,t){s.uniform2uiv(this.addr,t)}function Mm(s,t){s.uniform3uiv(this.addr,t)}function ym(s,t){s.uniform4uiv(this.addr,t)}function Sm(s,t,e){const n=this.cache,i=t.length,r=Hr(e,i);Ue(n,r)||(s.uniform1iv(this.addr,r),Ne(n,r));for(let o=0;o!==i;++o)e.setTexture2D(t[o]||rh,r[o])}function bm(s,t,e){const n=this.cache,i=t.length,r=Hr(e,i);Ue(n,r)||(s.uniform1iv(this.addr,r),Ne(n,r));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||oh,r[o])}function Em(s,t,e){const n=this.cache,i=t.length,r=Hr(e,i);Ue(n,r)||(s.uniform1iv(this.addr,r),Ne(n,r));for(let o=0;o!==i;++o)e.setTextureCube(t[o]||lh,r[o])}function wm(s,t,e){const n=this.cache,i=t.length,r=Hr(e,i);Ue(n,r)||(s.uniform1iv(this.addr,r),Ne(n,r));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||ah,r[o])}function Tm(s){switch(s){case 5126:return om;case 35664:return lm;case 35665:return cm;case 35666:return hm;case 35674:return um;case 35675:return dm;case 35676:return fm;case 5124:case 35670:return pm;case 35667:case 35671:return mm;case 35668:case 35672:return gm;case 35669:case 35673:return _m;case 5125:return vm;case 36294:return xm;case 36295:return Mm;case 36296:return ym;case 35678:case 36198:case 36298:case 36306:case 35682:return Sm;case 35679:case 36299:case 36307:return bm;case 35680:case 36300:case 36308:case 36293:return Em;case 36289:case 36303:case 36311:case 36292:return wm}}class Am{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=am(e.type)}}class Rm{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Tm(e.type)}}class Cm{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let r=0,o=i.length;r!==o;++r){const a=i[r];a.setValue(t,e[a.id],n)}}}const wa=/(\w+)(\])?(\[|\.)?/g;function sc(s,t){s.seq.push(t),s.map[t.id]=t}function Pm(s,t,e){const n=s.name,i=n.length;for(wa.lastIndex=0;;){const r=wa.exec(n),o=wa.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){sc(e,c===void 0?new Am(a,s,t):new Rm(a,s,t));break}else{let h=e.map[a];h===void 0&&(h=new Cm(a),sc(e,h)),e=h}}}class Cr{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const r=t.getActiveUniform(e,i),o=t.getUniformLocation(e,r.name);Pm(r,o,this)}}setValue(t,e,n,i){const r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,o=e.length;r!==o;++r){const a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,r=t.length;i!==r;++i){const o=t[i];o.id in e&&n.push(o)}return n}}function rc(s,t,e){const n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}const Lm=37297;let Dm=0;function Im(s,t){const e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=i;o<r;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const ac=new Xt;function Um(s){ie._getMatrix(ac,ie.workingColorSpace,s);const t=`mat3( ${ac.elements.map(e=>e.toFixed(4))} )`;switch(ie.getTransfer(s)){case Lr:return[t,"LinearTransferOETF"];case fe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function oc(s,t,e){const n=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Im(s.getShaderSource(t),a)}else return r}function Nm(s,t){const e=Um(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Fm(s,t){let e;switch(t){case qh:e="Linear";break;case Yh:e="Reinhard";break;case $h:e="Cineon";break;case Eo:e="ACESFilmic";break;case Kh:e="AgX";break;case Jh:e="Neutral";break;case Zh:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const br=new U;function Om(){ie.getLuminanceCoefficients(br);const s=br.x.toFixed(4),t=br.y.toFixed(4),e=br.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Bm(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(bs).join(`
`)}function zm(s){const t=[];for(const e in s){const n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function km(s,t){const e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const r=s.getActiveAttrib(t,i),o=r.name;let a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:s.getAttribLocation(t,o),locationSize:a}}return e}function bs(s){return s!==""}function lc(s,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function cc(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Hm=/^[ \t]*#include +<([\w\d./]+)>/gm;function Mo(s){return s.replace(Hm,Vm)}const Gm=new Map;function Vm(s,t){let e=qt[t];if(e===void 0){const n=Gm.get(t);if(n!==void 0)e=qt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Mo(e)}const Wm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function hc(s){return s.replace(Wm,Xm)}function Xm(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function uc(s){let t=`precision ${s.precision} float;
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
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function qm(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Ec?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===wc?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Un&&(t="SHADOWMAP_TYPE_VSM"),t}function Ym(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Qi:case ts:t="ENVMAP_TYPE_CUBE";break;case Br:t="ENVMAP_TYPE_CUBE_UV";break}return t}function $m(s){let t="ENVMAP_MODE_REFLECTION";return s.envMap&&s.envMapMode===ts&&(t="ENVMAP_MODE_REFRACTION"),t}function Zm(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case bo:t="ENVMAP_BLENDING_MULTIPLY";break;case Wh:t="ENVMAP_BLENDING_MIX";break;case Xh:t="ENVMAP_BLENDING_ADD";break}return t}function Km(s){const t=s.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Jm(s,t,e,n){const i=s.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const l=qm(e),c=Ym(e),u=$m(e),h=Zm(e),d=Km(e),m=Bm(e),g=zm(r),_=i.createProgram();let f,p,b=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(bs).join(`
`),f.length>0&&(f+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(bs).join(`
`),p.length>0&&(p+=`
`)):(f=[uc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(bs).join(`
`),p=[uc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Jn?"#define TONE_MAPPING":"",e.toneMapping!==Jn?qt.tonemapping_pars_fragment:"",e.toneMapping!==Jn?Fm("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",qt.colorspace_pars_fragment,Nm("linearToOutputTexel",e.outputColorSpace),Om(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(bs).join(`
`)),o=Mo(o),o=lc(o,e),o=cc(o,e),a=Mo(a),a=lc(a,e),a=cc(a,e),o=hc(o),a=hc(a),e.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,f=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+f,p=["#define varying in",e.glslVersion===ol?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ol?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const M=b+f+o,v=b+p+a,T=rc(i,i.VERTEX_SHADER,M),A=rc(i,i.FRAGMENT_SHADER,v);i.attachShader(_,T),i.attachShader(_,A),e.index0AttributeName!==void 0?i.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(_,0,"position"),i.linkProgram(_);function C(P){if(s.debug.checkShaderErrors){const O=i.getProgramInfoLog(_)||"",W=i.getShaderInfoLog(T)||"",G=i.getShaderInfoLog(A)||"",$=O.trim(),K=W.trim(),tt=G.trim();let Y=!0,ot=!0;if(i.getProgramParameter(_,i.LINK_STATUS)===!1)if(Y=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,_,T,A);else{const _t=oc(i,T,"vertex"),At=oc(i,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(_,i.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+$+`
`+_t+`
`+At)}else $!==""?console.warn("THREE.WebGLProgram: Program Info Log:",$):(K===""||tt==="")&&(ot=!1);ot&&(P.diagnostics={runnable:Y,programLog:$,vertexShader:{log:K,prefix:f},fragmentShader:{log:tt,prefix:p}})}i.deleteShader(T),i.deleteShader(A),R=new Cr(i,_),y=km(i,_)}let R;this.getUniforms=function(){return R===void 0&&C(this),R};let y;this.getAttributes=function(){return y===void 0&&C(this),y};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=i.getProgramParameter(_,Lm)),S},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Dm++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=T,this.fragmentShader=A,this}let jm=0;class Qm{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new tg(t),e.set(t,n)),n}}class tg{constructor(t){this.id=jm++,this.code=t,this.usedTimes=0}}function eg(s,t,e,n,i,r,o){const a=new Fo,l=new Qm,c=new Set,u=[],h=i.logarithmicDepthBuffer,d=i.vertexTextures;let m=i.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(y){return c.add(y),y===0?"uv":`uv${y}`}function f(y,S,P,O,W){const G=O.fog,$=W.geometry,K=y.isMeshStandardMaterial?O.environment:null,tt=(y.isMeshStandardMaterial?e:t).get(y.envMap||K),Y=tt&&tt.mapping===Br?tt.image.height:null,ot=g[y.type];y.precision!==null&&(m=i.getMaxPrecision(y.precision),m!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",m,"instead."));const _t=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,At=_t!==void 0?_t.length:0;let Ht=0;$.morphAttributes.position!==void 0&&(Ht=1),$.morphAttributes.normal!==void 0&&(Ht=2),$.morphAttributes.color!==void 0&&(Ht=3);let se,le,jt,J;if(ot){const ae=xn[ot];se=ae.vertexShader,le=ae.fragmentShader}else se=y.vertexShader,le=y.fragmentShader,l.update(y),jt=l.getVertexShaderID(y),J=l.getFragmentShaderID(y);const et=s.getRenderTarget(),xt=s.state.buffers.depth.getReversed(),Nt=W.isInstancedMesh===!0,St=W.isBatchedMesh===!0,Zt=!!y.map,Ae=!!y.matcap,I=!!tt,re=!!y.aoMap,kt=!!y.lightMap,It=!!y.bumpMap,bt=!!y.normalMap,ue=!!y.displacementMap,Et=!!y.emissiveMap,Gt=!!y.metalnessMap,L=!!y.roughnessMap,H=y.anisotropy>0,E=y.clearcoat>0,x=y.dispersion>0,D=y.iridescence>0,k=y.sheen>0,Z=y.transmission>0,q=H&&!!y.anisotropyMap,nt=E&&!!y.clearcoatMap,j=E&&!!y.clearcoatNormalMap,lt=E&&!!y.clearcoatRoughnessMap,vt=D&&!!y.iridescenceMap,rt=D&&!!y.iridescenceThicknessMap,gt=k&&!!y.sheenColorMap,Ft=k&&!!y.sheenRoughnessMap,Rt=!!y.specularMap,pt=!!y.specularColorMap,Wt=!!y.specularIntensityMap,N=Z&&!!y.transmissionMap,at=Z&&!!y.thicknessMap,ct=!!y.gradientMap,yt=!!y.alphaMap,it=y.alphaTest>0,Q=!!y.alphaHash,Tt=!!y.extensions;let Vt=Jn;y.toneMapped&&(et===null||et.isXRRenderTarget===!0)&&(Vt=s.toneMapping);const _e={shaderID:ot,shaderType:y.type,shaderName:y.name,vertexShader:se,fragmentShader:le,defines:y.defines,customVertexShaderID:jt,customFragmentShaderID:J,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:m,batching:St,batchingColor:St&&W._colorsTexture!==null,instancing:Nt,instancingColor:Nt&&W.instanceColor!==null,instancingMorph:Nt&&W.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:et===null?s.outputColorSpace:et.isXRRenderTarget===!0?et.texture.colorSpace:es,alphaToCoverage:!!y.alphaToCoverage,map:Zt,matcap:Ae,envMap:I,envMapMode:I&&tt.mapping,envMapCubeUVHeight:Y,aoMap:re,lightMap:kt,bumpMap:It,normalMap:bt,displacementMap:d&&ue,emissiveMap:Et,normalMapObjectSpace:bt&&y.normalMapType===eu,normalMapTangentSpace:bt&&y.normalMapType===Do,metalnessMap:Gt,roughnessMap:L,anisotropy:H,anisotropyMap:q,clearcoat:E,clearcoatMap:nt,clearcoatNormalMap:j,clearcoatRoughnessMap:lt,dispersion:x,iridescence:D,iridescenceMap:vt,iridescenceThicknessMap:rt,sheen:k,sheenColorMap:gt,sheenRoughnessMap:Ft,specularMap:Rt,specularColorMap:pt,specularIntensityMap:Wt,transmission:Z,transmissionMap:N,thicknessMap:at,gradientMap:ct,opaque:y.transparent===!1&&y.blending===vi&&y.alphaToCoverage===!1,alphaMap:yt,alphaTest:it,alphaHash:Q,combine:y.combine,mapUv:Zt&&_(y.map.channel),aoMapUv:re&&_(y.aoMap.channel),lightMapUv:kt&&_(y.lightMap.channel),bumpMapUv:It&&_(y.bumpMap.channel),normalMapUv:bt&&_(y.normalMap.channel),displacementMapUv:ue&&_(y.displacementMap.channel),emissiveMapUv:Et&&_(y.emissiveMap.channel),metalnessMapUv:Gt&&_(y.metalnessMap.channel),roughnessMapUv:L&&_(y.roughnessMap.channel),anisotropyMapUv:q&&_(y.anisotropyMap.channel),clearcoatMapUv:nt&&_(y.clearcoatMap.channel),clearcoatNormalMapUv:j&&_(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:lt&&_(y.clearcoatRoughnessMap.channel),iridescenceMapUv:vt&&_(y.iridescenceMap.channel),iridescenceThicknessMapUv:rt&&_(y.iridescenceThicknessMap.channel),sheenColorMapUv:gt&&_(y.sheenColorMap.channel),sheenRoughnessMapUv:Ft&&_(y.sheenRoughnessMap.channel),specularMapUv:Rt&&_(y.specularMap.channel),specularColorMapUv:pt&&_(y.specularColorMap.channel),specularIntensityMapUv:Wt&&_(y.specularIntensityMap.channel),transmissionMapUv:N&&_(y.transmissionMap.channel),thicknessMapUv:at&&_(y.thicknessMap.channel),alphaMapUv:yt&&_(y.alphaMap.channel),vertexTangents:!!$.attributes.tangent&&(bt||H),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,pointsUvs:W.isPoints===!0&&!!$.attributes.uv&&(Zt||yt),fog:!!G,useFog:y.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:y.flatShading===!0&&y.wireframe===!1,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:xt,skinning:W.isSkinnedMesh===!0,morphTargets:$.morphAttributes.position!==void 0,morphNormals:$.morphAttributes.normal!==void 0,morphColors:$.morphAttributes.color!==void 0,morphTargetsCount:At,morphTextureStride:Ht,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:y.dithering,shadowMapEnabled:s.shadowMap.enabled&&P.length>0,shadowMapType:s.shadowMap.type,toneMapping:Vt,decodeVideoTexture:Zt&&y.map.isVideoTexture===!0&&ie.getTransfer(y.map.colorSpace)===fe,decodeVideoTextureEmissive:Et&&y.emissiveMap.isVideoTexture===!0&&ie.getTransfer(y.emissiveMap.colorSpace)===fe,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===ze,flipSided:y.side===Ze,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Tt&&y.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Tt&&y.extensions.multiDraw===!0||St)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return _e.vertexUv1s=c.has(1),_e.vertexUv2s=c.has(2),_e.vertexUv3s=c.has(3),c.clear(),_e}function p(y){const S=[];if(y.shaderID?S.push(y.shaderID):(S.push(y.customVertexShaderID),S.push(y.customFragmentShaderID)),y.defines!==void 0)for(const P in y.defines)S.push(P),S.push(y.defines[P]);return y.isRawShaderMaterial===!1&&(b(S,y),M(S,y),S.push(s.outputColorSpace)),S.push(y.customProgramCacheKey),S.join()}function b(y,S){y.push(S.precision),y.push(S.outputColorSpace),y.push(S.envMapMode),y.push(S.envMapCubeUVHeight),y.push(S.mapUv),y.push(S.alphaMapUv),y.push(S.lightMapUv),y.push(S.aoMapUv),y.push(S.bumpMapUv),y.push(S.normalMapUv),y.push(S.displacementMapUv),y.push(S.emissiveMapUv),y.push(S.metalnessMapUv),y.push(S.roughnessMapUv),y.push(S.anisotropyMapUv),y.push(S.clearcoatMapUv),y.push(S.clearcoatNormalMapUv),y.push(S.clearcoatRoughnessMapUv),y.push(S.iridescenceMapUv),y.push(S.iridescenceThicknessMapUv),y.push(S.sheenColorMapUv),y.push(S.sheenRoughnessMapUv),y.push(S.specularMapUv),y.push(S.specularColorMapUv),y.push(S.specularIntensityMapUv),y.push(S.transmissionMapUv),y.push(S.thicknessMapUv),y.push(S.combine),y.push(S.fogExp2),y.push(S.sizeAttenuation),y.push(S.morphTargetsCount),y.push(S.morphAttributeCount),y.push(S.numDirLights),y.push(S.numPointLights),y.push(S.numSpotLights),y.push(S.numSpotLightMaps),y.push(S.numHemiLights),y.push(S.numRectAreaLights),y.push(S.numDirLightShadows),y.push(S.numPointLightShadows),y.push(S.numSpotLightShadows),y.push(S.numSpotLightShadowsWithMaps),y.push(S.numLightProbes),y.push(S.shadowMapType),y.push(S.toneMapping),y.push(S.numClippingPlanes),y.push(S.numClipIntersection),y.push(S.depthPacking)}function M(y,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),S.gradientMap&&a.enable(22),y.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),y.push(a.mask)}function v(y){const S=g[y.type];let P;if(S){const O=xn[S];P=Xu.clone(O.uniforms)}else P=y.uniforms;return P}function T(y,S){let P;for(let O=0,W=u.length;O<W;O++){const G=u[O];if(G.cacheKey===S){P=G,++P.usedTimes;break}}return P===void 0&&(P=new Jm(s,S,y,r),u.push(P)),P}function A(y){if(--y.usedTimes===0){const S=u.indexOf(y);u[S]=u[u.length-1],u.pop(),y.destroy()}}function C(y){l.remove(y)}function R(){l.dispose()}return{getParameters:f,getProgramCacheKey:p,getUniforms:v,acquireProgram:T,releaseProgram:A,releaseShaderCache:C,programs:u,dispose:R}}function ng(){let s=new WeakMap;function t(o){return s.has(o)}function e(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,l){s.get(o)[a]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function ig(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function dc(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function fc(){const s=[];let t=0;const e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function o(h,d,m,g,_,f){let p=s[t];return p===void 0?(p={id:h.id,object:h,geometry:d,material:m,groupOrder:g,renderOrder:h.renderOrder,z:_,group:f},s[t]=p):(p.id=h.id,p.object=h,p.geometry=d,p.material=m,p.groupOrder=g,p.renderOrder=h.renderOrder,p.z=_,p.group=f),t++,p}function a(h,d,m,g,_,f){const p=o(h,d,m,g,_,f);m.transmission>0?n.push(p):m.transparent===!0?i.push(p):e.push(p)}function l(h,d,m,g,_,f){const p=o(h,d,m,g,_,f);m.transmission>0?n.unshift(p):m.transparent===!0?i.unshift(p):e.unshift(p)}function c(h,d){e.length>1&&e.sort(h||ig),n.length>1&&n.sort(d||dc),i.length>1&&i.sort(d||dc)}function u(){for(let h=t,d=s.length;h<d;h++){const m=s[h];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:a,unshift:l,finish:u,sort:c}}function sg(){let s=new WeakMap;function t(n,i){const r=s.get(n);let o;return r===void 0?(o=new fc,s.set(n,[o])):i>=r.length?(o=new fc,r.push(o)):o=r[i],o}function e(){s=new WeakMap}return{get:t,dispose:e}}function rg(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new U,color:new Dt};break;case"SpotLight":e={position:new U,direction:new U,color:new Dt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new U,color:new Dt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new U,skyColor:new Dt,groundColor:new Dt};break;case"RectAreaLight":e={color:new Dt,position:new U,halfWidth:new U,halfHeight:new U};break}return s[t.id]=e,e}}}function ag(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}let og=0;function lg(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function cg(s){const t=new rg,e=ag(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new U);const i=new U,r=new he,o=new he;function a(c){let u=0,h=0,d=0;for(let y=0;y<9;y++)n.probe[y].set(0,0,0);let m=0,g=0,_=0,f=0,p=0,b=0,M=0,v=0,T=0,A=0,C=0;c.sort(lg);for(let y=0,S=c.length;y<S;y++){const P=c[y],O=P.color,W=P.intensity,G=P.distance,$=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)u+=O.r*W,h+=O.g*W,d+=O.b*W;else if(P.isLightProbe){for(let K=0;K<9;K++)n.probe[K].addScaledVector(P.sh.coefficients[K],W);C++}else if(P.isDirectionalLight){const K=t.get(P);if(K.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const tt=P.shadow,Y=e.get(P);Y.shadowIntensity=tt.intensity,Y.shadowBias=tt.bias,Y.shadowNormalBias=tt.normalBias,Y.shadowRadius=tt.radius,Y.shadowMapSize=tt.mapSize,n.directionalShadow[m]=Y,n.directionalShadowMap[m]=$,n.directionalShadowMatrix[m]=P.shadow.matrix,b++}n.directional[m]=K,m++}else if(P.isSpotLight){const K=t.get(P);K.position.setFromMatrixPosition(P.matrixWorld),K.color.copy(O).multiplyScalar(W),K.distance=G,K.coneCos=Math.cos(P.angle),K.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),K.decay=P.decay,n.spot[_]=K;const tt=P.shadow;if(P.map&&(n.spotLightMap[T]=P.map,T++,tt.updateMatrices(P),P.castShadow&&A++),n.spotLightMatrix[_]=tt.matrix,P.castShadow){const Y=e.get(P);Y.shadowIntensity=tt.intensity,Y.shadowBias=tt.bias,Y.shadowNormalBias=tt.normalBias,Y.shadowRadius=tt.radius,Y.shadowMapSize=tt.mapSize,n.spotShadow[_]=Y,n.spotShadowMap[_]=$,v++}_++}else if(P.isRectAreaLight){const K=t.get(P);K.color.copy(O).multiplyScalar(W),K.halfWidth.set(P.width*.5,0,0),K.halfHeight.set(0,P.height*.5,0),n.rectArea[f]=K,f++}else if(P.isPointLight){const K=t.get(P);if(K.color.copy(P.color).multiplyScalar(P.intensity),K.distance=P.distance,K.decay=P.decay,P.castShadow){const tt=P.shadow,Y=e.get(P);Y.shadowIntensity=tt.intensity,Y.shadowBias=tt.bias,Y.shadowNormalBias=tt.normalBias,Y.shadowRadius=tt.radius,Y.shadowMapSize=tt.mapSize,Y.shadowCameraNear=tt.camera.near,Y.shadowCameraFar=tt.camera.far,n.pointShadow[g]=Y,n.pointShadowMap[g]=$,n.pointShadowMatrix[g]=P.shadow.matrix,M++}n.point[g]=K,g++}else if(P.isHemisphereLight){const K=t.get(P);K.skyColor.copy(P.color).multiplyScalar(W),K.groundColor.copy(P.groundColor).multiplyScalar(W),n.hemi[p]=K,p++}}f>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=dt.LTC_FLOAT_1,n.rectAreaLTC2=dt.LTC_FLOAT_2):(n.rectAreaLTC1=dt.LTC_HALF_1,n.rectAreaLTC2=dt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=d;const R=n.hash;(R.directionalLength!==m||R.pointLength!==g||R.spotLength!==_||R.rectAreaLength!==f||R.hemiLength!==p||R.numDirectionalShadows!==b||R.numPointShadows!==M||R.numSpotShadows!==v||R.numSpotMaps!==T||R.numLightProbes!==C)&&(n.directional.length=m,n.spot.length=_,n.rectArea.length=f,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=b,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=v+T-A,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=C,R.directionalLength=m,R.pointLength=g,R.spotLength=_,R.rectAreaLength=f,R.hemiLength=p,R.numDirectionalShadows=b,R.numPointShadows=M,R.numSpotShadows=v,R.numSpotMaps=T,R.numLightProbes=C,n.version=og++)}function l(c,u){let h=0,d=0,m=0,g=0,_=0;const f=u.matrixWorldInverse;for(let p=0,b=c.length;p<b;p++){const M=c[p];if(M.isDirectionalLight){const v=n.directional[h];v.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(f),h++}else if(M.isSpotLight){const v=n.spot[m];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(f),v.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(f),m++}else if(M.isRectAreaLight){const v=n.rectArea[g];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(f),o.identity(),r.copy(M.matrixWorld),r.premultiply(f),o.extractRotation(r),v.halfWidth.set(M.width*.5,0,0),v.halfHeight.set(0,M.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),g++}else if(M.isPointLight){const v=n.point[d];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(f),d++}else if(M.isHemisphereLight){const v=n.hemi[_];v.direction.setFromMatrixPosition(M.matrixWorld),v.direction.transformDirection(f),_++}}}return{setup:a,setupView:l,state:n}}function pc(s){const t=new cg(s),e=[],n=[];function i(u){c.camera=u,e.length=0,n.length=0}function r(u){e.push(u)}function o(u){n.push(u)}function a(){t.setup(e)}function l(u){t.setupView(e,u)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function hg(s){let t=new WeakMap;function e(i,r=0){const o=t.get(i);let a;return o===void 0?(a=new pc(s),t.set(i,[a])):r>=o.length?(a=new pc(s),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const ug=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,dg=`uniform sampler2D shadow_pass;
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
}`;function fg(s,t,e){let n=new Bo;const i=new ft,r=new ft,o=new pe,a=new Fd({depthPacking:tu}),l=new Od,c={},u=e.maxTextureSize,h={[zn]:Ze,[Ze]:zn,[ze]:ze},d=new kn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ft},radius:{value:4}},vertexShader:ug,fragmentShader:dg}),m=d.clone();m.defines.HORIZONTAL_PASS=1;const g=new De;g.setAttribute("position",new Ve(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new oe(g,d),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ec;let p=this.type;this.render=function(A,C,R){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||A.length===0)return;const y=s.getRenderTarget(),S=s.getActiveCubeFace(),P=s.getActiveMipmapLevel(),O=s.state;O.setBlending(Kn),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);const W=p!==Un&&this.type===Un,G=p===Un&&this.type!==Un;for(let $=0,K=A.length;$<K;$++){const tt=A[$],Y=tt.shadow;if(Y===void 0){console.warn("THREE.WebGLShadowMap:",tt,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;i.copy(Y.mapSize);const ot=Y.getFrameExtents();if(i.multiply(ot),r.copy(Y.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(r.x=Math.floor(u/ot.x),i.x=r.x*ot.x,Y.mapSize.x=r.x),i.y>u&&(r.y=Math.floor(u/ot.y),i.y=r.y*ot.y,Y.mapSize.y=r.y)),Y.map===null||W===!0||G===!0){const At=this.type!==Un?{minFilter:sn,magFilter:sn}:{};Y.map!==null&&Y.map.dispose(),Y.map=new bi(i.x,i.y,At),Y.map.texture.name=tt.name+".shadowMap",Y.camera.updateProjectionMatrix()}s.setRenderTarget(Y.map),s.clear();const _t=Y.getViewportCount();for(let At=0;At<_t;At++){const Ht=Y.getViewport(At);o.set(r.x*Ht.x,r.y*Ht.y,r.x*Ht.z,r.y*Ht.w),O.viewport(o),Y.updateMatrices(tt,At),n=Y.getFrustum(),v(C,R,Y.camera,tt,this.type)}Y.isPointLightShadow!==!0&&this.type===Un&&b(Y,R),Y.needsUpdate=!1}p=this.type,f.needsUpdate=!1,s.setRenderTarget(y,S,P)};function b(A,C){const R=t.update(_);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,m.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,m.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new bi(i.x,i.y)),d.uniforms.shadow_pass.value=A.map.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,s.setRenderTarget(A.mapPass),s.clear(),s.renderBufferDirect(C,null,R,d,_,null),m.uniforms.shadow_pass.value=A.mapPass.texture,m.uniforms.resolution.value=A.mapSize,m.uniforms.radius.value=A.radius,s.setRenderTarget(A.map),s.clear(),s.renderBufferDirect(C,null,R,m,_,null)}function M(A,C,R,y){let S=null;const P=R.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(P!==void 0)S=P;else if(S=R.isPointLight===!0?l:a,s.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0||C.alphaToCoverage===!0){const O=S.uuid,W=C.uuid;let G=c[O];G===void 0&&(G={},c[O]=G);let $=G[W];$===void 0&&($=S.clone(),G[W]=$,C.addEventListener("dispose",T)),S=$}if(S.visible=C.visible,S.wireframe=C.wireframe,y===Un?S.side=C.shadowSide!==null?C.shadowSide:C.side:S.side=C.shadowSide!==null?C.shadowSide:h[C.side],S.alphaMap=C.alphaMap,S.alphaTest=C.alphaToCoverage===!0?.5:C.alphaTest,S.map=C.map,S.clipShadows=C.clipShadows,S.clippingPlanes=C.clippingPlanes,S.clipIntersection=C.clipIntersection,S.displacementMap=C.displacementMap,S.displacementScale=C.displacementScale,S.displacementBias=C.displacementBias,S.wireframeLinewidth=C.wireframeLinewidth,S.linewidth=C.linewidth,R.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const O=s.properties.get(S);O.light=R}return S}function v(A,C,R,y,S){if(A.visible===!1)return;if(A.layers.test(C.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&S===Un)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,A.matrixWorld);const W=t.update(A),G=A.material;if(Array.isArray(G)){const $=W.groups;for(let K=0,tt=$.length;K<tt;K++){const Y=$[K],ot=G[Y.materialIndex];if(ot&&ot.visible){const _t=M(A,ot,y,S);A.onBeforeShadow(s,A,C,R,W,_t,Y),s.renderBufferDirect(R,null,W,_t,A,Y),A.onAfterShadow(s,A,C,R,W,_t,Y)}}}else if(G.visible){const $=M(A,G,y,S);A.onBeforeShadow(s,A,C,R,W,$,null),s.renderBufferDirect(R,null,W,$,A,null),A.onAfterShadow(s,A,C,R,W,$,null)}}const O=A.children;for(let W=0,G=O.length;W<G;W++)v(O[W],C,R,y,S)}function T(A){A.target.removeEventListener("dispose",T);for(const R in c){const y=c[R],S=A.target.uuid;S in y&&(y[S].dispose(),delete y[S])}}}const pg={[Pa]:La,[Da]:Na,[Ia]:Fa,[ji]:Ua,[La]:Pa,[Na]:Da,[Fa]:Ia,[Ua]:ji};function mg(s,t){function e(){let N=!1;const at=new pe;let ct=null;const yt=new pe(0,0,0,0);return{setMask:function(it){ct!==it&&!N&&(s.colorMask(it,it,it,it),ct=it)},setLocked:function(it){N=it},setClear:function(it,Q,Tt,Vt,_e){_e===!0&&(it*=Vt,Q*=Vt,Tt*=Vt),at.set(it,Q,Tt,Vt),yt.equals(at)===!1&&(s.clearColor(it,Q,Tt,Vt),yt.copy(at))},reset:function(){N=!1,ct=null,yt.set(-1,0,0,0)}}}function n(){let N=!1,at=!1,ct=null,yt=null,it=null;return{setReversed:function(Q){if(at!==Q){const Tt=t.get("EXT_clip_control");Q?Tt.clipControlEXT(Tt.LOWER_LEFT_EXT,Tt.ZERO_TO_ONE_EXT):Tt.clipControlEXT(Tt.LOWER_LEFT_EXT,Tt.NEGATIVE_ONE_TO_ONE_EXT),at=Q;const Vt=it;it=null,this.setClear(Vt)}},getReversed:function(){return at},setTest:function(Q){Q?et(s.DEPTH_TEST):xt(s.DEPTH_TEST)},setMask:function(Q){ct!==Q&&!N&&(s.depthMask(Q),ct=Q)},setFunc:function(Q){if(at&&(Q=pg[Q]),yt!==Q){switch(Q){case Pa:s.depthFunc(s.NEVER);break;case La:s.depthFunc(s.ALWAYS);break;case Da:s.depthFunc(s.LESS);break;case ji:s.depthFunc(s.LEQUAL);break;case Ia:s.depthFunc(s.EQUAL);break;case Ua:s.depthFunc(s.GEQUAL);break;case Na:s.depthFunc(s.GREATER);break;case Fa:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}yt=Q}},setLocked:function(Q){N=Q},setClear:function(Q){it!==Q&&(at&&(Q=1-Q),s.clearDepth(Q),it=Q)},reset:function(){N=!1,ct=null,yt=null,it=null,at=!1}}}function i(){let N=!1,at=null,ct=null,yt=null,it=null,Q=null,Tt=null,Vt=null,_e=null;return{setTest:function(ae){N||(ae?et(s.STENCIL_TEST):xt(s.STENCIL_TEST))},setMask:function(ae){at!==ae&&!N&&(s.stencilMask(ae),at=ae)},setFunc:function(ae,An,_n){(ct!==ae||yt!==An||it!==_n)&&(s.stencilFunc(ae,An,_n),ct=ae,yt=An,it=_n)},setOp:function(ae,An,_n){(Q!==ae||Tt!==An||Vt!==_n)&&(s.stencilOp(ae,An,_n),Q=ae,Tt=An,Vt=_n)},setLocked:function(ae){N=ae},setClear:function(ae){_e!==ae&&(s.clearStencil(ae),_e=ae)},reset:function(){N=!1,at=null,ct=null,yt=null,it=null,Q=null,Tt=null,Vt=null,_e=null}}}const r=new e,o=new n,a=new i,l=new WeakMap,c=new WeakMap;let u={},h={},d=new WeakMap,m=[],g=null,_=!1,f=null,p=null,b=null,M=null,v=null,T=null,A=null,C=new Dt(0,0,0),R=0,y=!1,S=null,P=null,O=null,W=null,G=null;const $=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let K=!1,tt=0;const Y=s.getParameter(s.VERSION);Y.indexOf("WebGL")!==-1?(tt=parseFloat(/^WebGL (\d)/.exec(Y)[1]),K=tt>=1):Y.indexOf("OpenGL ES")!==-1&&(tt=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),K=tt>=2);let ot=null,_t={};const At=s.getParameter(s.SCISSOR_BOX),Ht=s.getParameter(s.VIEWPORT),se=new pe().fromArray(At),le=new pe().fromArray(Ht);function jt(N,at,ct,yt){const it=new Uint8Array(4),Q=s.createTexture();s.bindTexture(N,Q),s.texParameteri(N,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(N,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Tt=0;Tt<ct;Tt++)N===s.TEXTURE_3D||N===s.TEXTURE_2D_ARRAY?s.texImage3D(at,0,s.RGBA,1,1,yt,0,s.RGBA,s.UNSIGNED_BYTE,it):s.texImage2D(at+Tt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,it);return Q}const J={};J[s.TEXTURE_2D]=jt(s.TEXTURE_2D,s.TEXTURE_2D,1),J[s.TEXTURE_CUBE_MAP]=jt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),J[s.TEXTURE_2D_ARRAY]=jt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),J[s.TEXTURE_3D]=jt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),et(s.DEPTH_TEST),o.setFunc(ji),It(!1),bt(il),et(s.CULL_FACE),re(Kn);function et(N){u[N]!==!0&&(s.enable(N),u[N]=!0)}function xt(N){u[N]!==!1&&(s.disable(N),u[N]=!1)}function Nt(N,at){return h[N]!==at?(s.bindFramebuffer(N,at),h[N]=at,N===s.DRAW_FRAMEBUFFER&&(h[s.FRAMEBUFFER]=at),N===s.FRAMEBUFFER&&(h[s.DRAW_FRAMEBUFFER]=at),!0):!1}function St(N,at){let ct=m,yt=!1;if(N){ct=d.get(at),ct===void 0&&(ct=[],d.set(at,ct));const it=N.textures;if(ct.length!==it.length||ct[0]!==s.COLOR_ATTACHMENT0){for(let Q=0,Tt=it.length;Q<Tt;Q++)ct[Q]=s.COLOR_ATTACHMENT0+Q;ct.length=it.length,yt=!0}}else ct[0]!==s.BACK&&(ct[0]=s.BACK,yt=!0);yt&&s.drawBuffers(ct)}function Zt(N){return g!==N?(s.useProgram(N),g=N,!0):!1}const Ae={[ui]:s.FUNC_ADD,[Ah]:s.FUNC_SUBTRACT,[Rh]:s.FUNC_REVERSE_SUBTRACT};Ae[Ch]=s.MIN,Ae[Ph]=s.MAX;const I={[Lh]:s.ZERO,[Dh]:s.ONE,[Ih]:s.SRC_COLOR,[Ra]:s.SRC_ALPHA,[zh]:s.SRC_ALPHA_SATURATE,[Oh]:s.DST_COLOR,[Nh]:s.DST_ALPHA,[Uh]:s.ONE_MINUS_SRC_COLOR,[Ca]:s.ONE_MINUS_SRC_ALPHA,[Bh]:s.ONE_MINUS_DST_COLOR,[Fh]:s.ONE_MINUS_DST_ALPHA,[kh]:s.CONSTANT_COLOR,[Hh]:s.ONE_MINUS_CONSTANT_COLOR,[Gh]:s.CONSTANT_ALPHA,[Vh]:s.ONE_MINUS_CONSTANT_ALPHA};function re(N,at,ct,yt,it,Q,Tt,Vt,_e,ae){if(N===Kn){_===!0&&(xt(s.BLEND),_=!1);return}if(_===!1&&(et(s.BLEND),_=!0),N!==Th){if(N!==f||ae!==y){if((p!==ui||v!==ui)&&(s.blendEquation(s.FUNC_ADD),p=ui,v=ui),ae)switch(N){case vi:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case nn:s.blendFunc(s.ONE,s.ONE);break;case sl:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case rl:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case vi:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case nn:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case sl:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case rl:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}b=null,M=null,T=null,A=null,C.set(0,0,0),R=0,f=N,y=ae}return}it=it||at,Q=Q||ct,Tt=Tt||yt,(at!==p||it!==v)&&(s.blendEquationSeparate(Ae[at],Ae[it]),p=at,v=it),(ct!==b||yt!==M||Q!==T||Tt!==A)&&(s.blendFuncSeparate(I[ct],I[yt],I[Q],I[Tt]),b=ct,M=yt,T=Q,A=Tt),(Vt.equals(C)===!1||_e!==R)&&(s.blendColor(Vt.r,Vt.g,Vt.b,_e),C.copy(Vt),R=_e),f=N,y=!1}function kt(N,at){N.side===ze?xt(s.CULL_FACE):et(s.CULL_FACE);let ct=N.side===Ze;at&&(ct=!ct),It(ct),N.blending===vi&&N.transparent===!1?re(Kn):re(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),r.setMask(N.colorWrite);const yt=N.stencilWrite;a.setTest(yt),yt&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),Et(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?et(s.SAMPLE_ALPHA_TO_COVERAGE):xt(s.SAMPLE_ALPHA_TO_COVERAGE)}function It(N){S!==N&&(N?s.frontFace(s.CW):s.frontFace(s.CCW),S=N)}function bt(N){N!==Eh?(et(s.CULL_FACE),N!==P&&(N===il?s.cullFace(s.BACK):N===wh?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):xt(s.CULL_FACE),P=N}function ue(N){N!==O&&(K&&s.lineWidth(N),O=N)}function Et(N,at,ct){N?(et(s.POLYGON_OFFSET_FILL),(W!==at||G!==ct)&&(s.polygonOffset(at,ct),W=at,G=ct)):xt(s.POLYGON_OFFSET_FILL)}function Gt(N){N?et(s.SCISSOR_TEST):xt(s.SCISSOR_TEST)}function L(N){N===void 0&&(N=s.TEXTURE0+$-1),ot!==N&&(s.activeTexture(N),ot=N)}function H(N,at,ct){ct===void 0&&(ot===null?ct=s.TEXTURE0+$-1:ct=ot);let yt=_t[ct];yt===void 0&&(yt={type:void 0,texture:void 0},_t[ct]=yt),(yt.type!==N||yt.texture!==at)&&(ot!==ct&&(s.activeTexture(ct),ot=ct),s.bindTexture(N,at||J[N]),yt.type=N,yt.texture=at)}function E(){const N=_t[ot];N!==void 0&&N.type!==void 0&&(s.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function x(){try{s.compressedTexImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function D(){try{s.compressedTexImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function k(){try{s.texSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Z(){try{s.texSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function q(){try{s.compressedTexSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function nt(){try{s.compressedTexSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function j(){try{s.texStorage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function lt(){try{s.texStorage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function vt(){try{s.texImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function rt(){try{s.texImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function gt(N){se.equals(N)===!1&&(s.scissor(N.x,N.y,N.z,N.w),se.copy(N))}function Ft(N){le.equals(N)===!1&&(s.viewport(N.x,N.y,N.z,N.w),le.copy(N))}function Rt(N,at){let ct=c.get(at);ct===void 0&&(ct=new WeakMap,c.set(at,ct));let yt=ct.get(N);yt===void 0&&(yt=s.getUniformBlockIndex(at,N.name),ct.set(N,yt))}function pt(N,at){const yt=c.get(at).get(N);l.get(at)!==yt&&(s.uniformBlockBinding(at,yt,N.__bindingPointIndex),l.set(at,yt))}function Wt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),u={},ot=null,_t={},h={},d=new WeakMap,m=[],g=null,_=!1,f=null,p=null,b=null,M=null,v=null,T=null,A=null,C=new Dt(0,0,0),R=0,y=!1,S=null,P=null,O=null,W=null,G=null,se.set(0,0,s.canvas.width,s.canvas.height),le.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:et,disable:xt,bindFramebuffer:Nt,drawBuffers:St,useProgram:Zt,setBlending:re,setMaterial:kt,setFlipSided:It,setCullFace:bt,setLineWidth:ue,setPolygonOffset:Et,setScissorTest:Gt,activeTexture:L,bindTexture:H,unbindTexture:E,compressedTexImage2D:x,compressedTexImage3D:D,texImage2D:vt,texImage3D:rt,updateUBOMapping:Rt,uniformBlockBinding:pt,texStorage2D:j,texStorage3D:lt,texSubImage2D:k,texSubImage3D:Z,compressedTexSubImage2D:q,compressedTexSubImage3D:nt,scissor:gt,viewport:Ft,reset:Wt}}function gg(s,t,e,n,i,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ft,u=new WeakMap;let h;const d=new WeakMap;let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(E,x){return m?new OffscreenCanvas(E,x):Ir("canvas")}function _(E,x,D){let k=1;const Z=H(E);if((Z.width>D||Z.height>D)&&(k=D/Math.max(Z.width,Z.height)),k<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){const q=Math.floor(k*Z.width),nt=Math.floor(k*Z.height);h===void 0&&(h=g(q,nt));const j=x?g(q,nt):h;return j.width=q,j.height=nt,j.getContext("2d").drawImage(E,0,0,q,nt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Z.width+"x"+Z.height+") to ("+q+"x"+nt+")."),j}else return"data"in E&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Z.width+"x"+Z.height+")."),E;return E}function f(E){return E.generateMipmaps}function p(E){s.generateMipmap(E)}function b(E){return E.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?s.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function M(E,x,D,k,Z=!1){if(E!==null){if(s[E]!==void 0)return s[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let q=x;if(x===s.RED&&(D===s.FLOAT&&(q=s.R32F),D===s.HALF_FLOAT&&(q=s.R16F),D===s.UNSIGNED_BYTE&&(q=s.R8)),x===s.RED_INTEGER&&(D===s.UNSIGNED_BYTE&&(q=s.R8UI),D===s.UNSIGNED_SHORT&&(q=s.R16UI),D===s.UNSIGNED_INT&&(q=s.R32UI),D===s.BYTE&&(q=s.R8I),D===s.SHORT&&(q=s.R16I),D===s.INT&&(q=s.R32I)),x===s.RG&&(D===s.FLOAT&&(q=s.RG32F),D===s.HALF_FLOAT&&(q=s.RG16F),D===s.UNSIGNED_BYTE&&(q=s.RG8)),x===s.RG_INTEGER&&(D===s.UNSIGNED_BYTE&&(q=s.RG8UI),D===s.UNSIGNED_SHORT&&(q=s.RG16UI),D===s.UNSIGNED_INT&&(q=s.RG32UI),D===s.BYTE&&(q=s.RG8I),D===s.SHORT&&(q=s.RG16I),D===s.INT&&(q=s.RG32I)),x===s.RGB_INTEGER&&(D===s.UNSIGNED_BYTE&&(q=s.RGB8UI),D===s.UNSIGNED_SHORT&&(q=s.RGB16UI),D===s.UNSIGNED_INT&&(q=s.RGB32UI),D===s.BYTE&&(q=s.RGB8I),D===s.SHORT&&(q=s.RGB16I),D===s.INT&&(q=s.RGB32I)),x===s.RGBA_INTEGER&&(D===s.UNSIGNED_BYTE&&(q=s.RGBA8UI),D===s.UNSIGNED_SHORT&&(q=s.RGBA16UI),D===s.UNSIGNED_INT&&(q=s.RGBA32UI),D===s.BYTE&&(q=s.RGBA8I),D===s.SHORT&&(q=s.RGBA16I),D===s.INT&&(q=s.RGBA32I)),x===s.RGB&&(D===s.UNSIGNED_INT_5_9_9_9_REV&&(q=s.RGB9_E5),D===s.UNSIGNED_INT_10F_11F_11F_REV&&(q=s.R11F_G11F_B10F)),x===s.RGBA){const nt=Z?Lr:ie.getTransfer(k);D===s.FLOAT&&(q=s.RGBA32F),D===s.HALF_FLOAT&&(q=s.RGBA16F),D===s.UNSIGNED_BYTE&&(q=nt===fe?s.SRGB8_ALPHA8:s.RGBA8),D===s.UNSIGNED_SHORT_4_4_4_4&&(q=s.RGBA4),D===s.UNSIGNED_SHORT_5_5_5_1&&(q=s.RGB5_A1)}return(q===s.R16F||q===s.R32F||q===s.RG16F||q===s.RG32F||q===s.RGBA16F||q===s.RGBA32F)&&t.get("EXT_color_buffer_float"),q}function v(E,x){let D;return E?x===null||x===Si||x===Ns?D=s.DEPTH24_STENCIL8:x===yn?D=s.DEPTH32F_STENCIL8:x===Us&&(D=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===Si||x===Ns?D=s.DEPTH_COMPONENT24:x===yn?D=s.DEPTH_COMPONENT32F:x===Us&&(D=s.DEPTH_COMPONENT16),D}function T(E,x){return f(E)===!0||E.isFramebufferTexture&&E.minFilter!==sn&&E.minFilter!==Mn?Math.log2(Math.max(x.width,x.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?x.mipmaps.length:1}function A(E){const x=E.target;x.removeEventListener("dispose",A),R(x),x.isVideoTexture&&u.delete(x)}function C(E){const x=E.target;x.removeEventListener("dispose",C),S(x)}function R(E){const x=n.get(E);if(x.__webglInit===void 0)return;const D=E.source,k=d.get(D);if(k){const Z=k[x.__cacheKey];Z.usedTimes--,Z.usedTimes===0&&y(E),Object.keys(k).length===0&&d.delete(D)}n.remove(E)}function y(E){const x=n.get(E);s.deleteTexture(x.__webglTexture);const D=E.source,k=d.get(D);delete k[x.__cacheKey],o.memory.textures--}function S(E){const x=n.get(E);if(E.depthTexture&&(E.depthTexture.dispose(),n.remove(E.depthTexture)),E.isWebGLCubeRenderTarget)for(let k=0;k<6;k++){if(Array.isArray(x.__webglFramebuffer[k]))for(let Z=0;Z<x.__webglFramebuffer[k].length;Z++)s.deleteFramebuffer(x.__webglFramebuffer[k][Z]);else s.deleteFramebuffer(x.__webglFramebuffer[k]);x.__webglDepthbuffer&&s.deleteRenderbuffer(x.__webglDepthbuffer[k])}else{if(Array.isArray(x.__webglFramebuffer))for(let k=0;k<x.__webglFramebuffer.length;k++)s.deleteFramebuffer(x.__webglFramebuffer[k]);else s.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&s.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&s.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let k=0;k<x.__webglColorRenderbuffer.length;k++)x.__webglColorRenderbuffer[k]&&s.deleteRenderbuffer(x.__webglColorRenderbuffer[k]);x.__webglDepthRenderbuffer&&s.deleteRenderbuffer(x.__webglDepthRenderbuffer)}const D=E.textures;for(let k=0,Z=D.length;k<Z;k++){const q=n.get(D[k]);q.__webglTexture&&(s.deleteTexture(q.__webglTexture),o.memory.textures--),n.remove(D[k])}n.remove(E)}let P=0;function O(){P=0}function W(){const E=P;return E>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+i.maxTextures),P+=1,E}function G(E){const x=[];return x.push(E.wrapS),x.push(E.wrapT),x.push(E.wrapR||0),x.push(E.magFilter),x.push(E.minFilter),x.push(E.anisotropy),x.push(E.internalFormat),x.push(E.format),x.push(E.type),x.push(E.generateMipmaps),x.push(E.premultiplyAlpha),x.push(E.flipY),x.push(E.unpackAlignment),x.push(E.colorSpace),x.join()}function $(E,x){const D=n.get(E);if(E.isVideoTexture&&Gt(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&D.__version!==E.version){const k=E.image;if(k===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(k.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{J(D,E,x);return}}else E.isExternalTexture&&(D.__webglTexture=E.sourceTexture?E.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,D.__webglTexture,s.TEXTURE0+x)}function K(E,x){const D=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&D.__version!==E.version){J(D,E,x);return}e.bindTexture(s.TEXTURE_2D_ARRAY,D.__webglTexture,s.TEXTURE0+x)}function tt(E,x){const D=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&D.__version!==E.version){J(D,E,x);return}e.bindTexture(s.TEXTURE_3D,D.__webglTexture,s.TEXTURE0+x)}function Y(E,x){const D=n.get(E);if(E.version>0&&D.__version!==E.version){et(D,E,x);return}e.bindTexture(s.TEXTURE_CUBE_MAP,D.__webglTexture,s.TEXTURE0+x)}const ot={[Is]:s.REPEAT,[mi]:s.CLAMP_TO_EDGE,[za]:s.MIRRORED_REPEAT},_t={[sn]:s.NEAREST,[jh]:s.NEAREST_MIPMAP_NEAREST,[$s]:s.NEAREST_MIPMAP_LINEAR,[Mn]:s.LINEAR,[Xr]:s.LINEAR_MIPMAP_NEAREST,[gi]:s.LINEAR_MIPMAP_LINEAR},At={[nu]:s.NEVER,[lu]:s.ALWAYS,[iu]:s.LESS,[Uc]:s.LEQUAL,[su]:s.EQUAL,[ou]:s.GEQUAL,[ru]:s.GREATER,[au]:s.NOTEQUAL};function Ht(E,x){if(x.type===yn&&t.has("OES_texture_float_linear")===!1&&(x.magFilter===Mn||x.magFilter===Xr||x.magFilter===$s||x.magFilter===gi||x.minFilter===Mn||x.minFilter===Xr||x.minFilter===$s||x.minFilter===gi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(E,s.TEXTURE_WRAP_S,ot[x.wrapS]),s.texParameteri(E,s.TEXTURE_WRAP_T,ot[x.wrapT]),(E===s.TEXTURE_3D||E===s.TEXTURE_2D_ARRAY)&&s.texParameteri(E,s.TEXTURE_WRAP_R,ot[x.wrapR]),s.texParameteri(E,s.TEXTURE_MAG_FILTER,_t[x.magFilter]),s.texParameteri(E,s.TEXTURE_MIN_FILTER,_t[x.minFilter]),x.compareFunction&&(s.texParameteri(E,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(E,s.TEXTURE_COMPARE_FUNC,At[x.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===sn||x.minFilter!==$s&&x.minFilter!==gi||x.type===yn&&t.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){const D=t.get("EXT_texture_filter_anisotropic");s.texParameterf(E,D.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,i.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function se(E,x){let D=!1;E.__webglInit===void 0&&(E.__webglInit=!0,x.addEventListener("dispose",A));const k=x.source;let Z=d.get(k);Z===void 0&&(Z={},d.set(k,Z));const q=G(x);if(q!==E.__cacheKey){Z[q]===void 0&&(Z[q]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,D=!0),Z[q].usedTimes++;const nt=Z[E.__cacheKey];nt!==void 0&&(Z[E.__cacheKey].usedTimes--,nt.usedTimes===0&&y(x)),E.__cacheKey=q,E.__webglTexture=Z[q].texture}return D}function le(E,x,D){return Math.floor(Math.floor(E/D)/x)}function jt(E,x,D,k){const q=E.updateRanges;if(q.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,x.width,x.height,D,k,x.data);else{q.sort((rt,gt)=>rt.start-gt.start);let nt=0;for(let rt=1;rt<q.length;rt++){const gt=q[nt],Ft=q[rt],Rt=gt.start+gt.count,pt=le(Ft.start,x.width,4),Wt=le(gt.start,x.width,4);Ft.start<=Rt+1&&pt===Wt&&le(Ft.start+Ft.count-1,x.width,4)===pt?gt.count=Math.max(gt.count,Ft.start+Ft.count-gt.start):(++nt,q[nt]=Ft)}q.length=nt+1;const j=s.getParameter(s.UNPACK_ROW_LENGTH),lt=s.getParameter(s.UNPACK_SKIP_PIXELS),vt=s.getParameter(s.UNPACK_SKIP_ROWS);s.pixelStorei(s.UNPACK_ROW_LENGTH,x.width);for(let rt=0,gt=q.length;rt<gt;rt++){const Ft=q[rt],Rt=Math.floor(Ft.start/4),pt=Math.ceil(Ft.count/4),Wt=Rt%x.width,N=Math.floor(Rt/x.width),at=pt,ct=1;s.pixelStorei(s.UNPACK_SKIP_PIXELS,Wt),s.pixelStorei(s.UNPACK_SKIP_ROWS,N),e.texSubImage2D(s.TEXTURE_2D,0,Wt,N,at,ct,D,k,x.data)}E.clearUpdateRanges(),s.pixelStorei(s.UNPACK_ROW_LENGTH,j),s.pixelStorei(s.UNPACK_SKIP_PIXELS,lt),s.pixelStorei(s.UNPACK_SKIP_ROWS,vt)}}function J(E,x,D){let k=s.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(k=s.TEXTURE_2D_ARRAY),x.isData3DTexture&&(k=s.TEXTURE_3D);const Z=se(E,x),q=x.source;e.bindTexture(k,E.__webglTexture,s.TEXTURE0+D);const nt=n.get(q);if(q.version!==nt.__version||Z===!0){e.activeTexture(s.TEXTURE0+D);const j=ie.getPrimaries(ie.workingColorSpace),lt=x.colorSpace===Zn?null:ie.getPrimaries(x.colorSpace),vt=x.colorSpace===Zn||j===lt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,x.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,x.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,vt);let rt=_(x.image,!1,i.maxTextureSize);rt=L(x,rt);const gt=r.convert(x.format,x.colorSpace),Ft=r.convert(x.type);let Rt=M(x.internalFormat,gt,Ft,x.colorSpace,x.isVideoTexture);Ht(k,x);let pt;const Wt=x.mipmaps,N=x.isVideoTexture!==!0,at=nt.__version===void 0||Z===!0,ct=q.dataReady,yt=T(x,rt);if(x.isDepthTexture)Rt=v(x.format===Os,x.type),at&&(N?e.texStorage2D(s.TEXTURE_2D,1,Rt,rt.width,rt.height):e.texImage2D(s.TEXTURE_2D,0,Rt,rt.width,rt.height,0,gt,Ft,null));else if(x.isDataTexture)if(Wt.length>0){N&&at&&e.texStorage2D(s.TEXTURE_2D,yt,Rt,Wt[0].width,Wt[0].height);for(let it=0,Q=Wt.length;it<Q;it++)pt=Wt[it],N?ct&&e.texSubImage2D(s.TEXTURE_2D,it,0,0,pt.width,pt.height,gt,Ft,pt.data):e.texImage2D(s.TEXTURE_2D,it,Rt,pt.width,pt.height,0,gt,Ft,pt.data);x.generateMipmaps=!1}else N?(at&&e.texStorage2D(s.TEXTURE_2D,yt,Rt,rt.width,rt.height),ct&&jt(x,rt,gt,Ft)):e.texImage2D(s.TEXTURE_2D,0,Rt,rt.width,rt.height,0,gt,Ft,rt.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){N&&at&&e.texStorage3D(s.TEXTURE_2D_ARRAY,yt,Rt,Wt[0].width,Wt[0].height,rt.depth);for(let it=0,Q=Wt.length;it<Q;it++)if(pt=Wt[it],x.format!==mn)if(gt!==null)if(N){if(ct)if(x.layerUpdates.size>0){const Tt=Wl(pt.width,pt.height,x.format,x.type);for(const Vt of x.layerUpdates){const _e=pt.data.subarray(Vt*Tt/pt.data.BYTES_PER_ELEMENT,(Vt+1)*Tt/pt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,it,0,0,Vt,pt.width,pt.height,1,gt,_e)}x.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,it,0,0,0,pt.width,pt.height,rt.depth,gt,pt.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,it,Rt,pt.width,pt.height,rt.depth,0,pt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else N?ct&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,it,0,0,0,pt.width,pt.height,rt.depth,gt,Ft,pt.data):e.texImage3D(s.TEXTURE_2D_ARRAY,it,Rt,pt.width,pt.height,rt.depth,0,gt,Ft,pt.data)}else{N&&at&&e.texStorage2D(s.TEXTURE_2D,yt,Rt,Wt[0].width,Wt[0].height);for(let it=0,Q=Wt.length;it<Q;it++)pt=Wt[it],x.format!==mn?gt!==null?N?ct&&e.compressedTexSubImage2D(s.TEXTURE_2D,it,0,0,pt.width,pt.height,gt,pt.data):e.compressedTexImage2D(s.TEXTURE_2D,it,Rt,pt.width,pt.height,0,pt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):N?ct&&e.texSubImage2D(s.TEXTURE_2D,it,0,0,pt.width,pt.height,gt,Ft,pt.data):e.texImage2D(s.TEXTURE_2D,it,Rt,pt.width,pt.height,0,gt,Ft,pt.data)}else if(x.isDataArrayTexture)if(N){if(at&&e.texStorage3D(s.TEXTURE_2D_ARRAY,yt,Rt,rt.width,rt.height,rt.depth),ct)if(x.layerUpdates.size>0){const it=Wl(rt.width,rt.height,x.format,x.type);for(const Q of x.layerUpdates){const Tt=rt.data.subarray(Q*it/rt.data.BYTES_PER_ELEMENT,(Q+1)*it/rt.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Q,rt.width,rt.height,1,gt,Ft,Tt)}x.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,rt.width,rt.height,rt.depth,gt,Ft,rt.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,Rt,rt.width,rt.height,rt.depth,0,gt,Ft,rt.data);else if(x.isData3DTexture)N?(at&&e.texStorage3D(s.TEXTURE_3D,yt,Rt,rt.width,rt.height,rt.depth),ct&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,rt.width,rt.height,rt.depth,gt,Ft,rt.data)):e.texImage3D(s.TEXTURE_3D,0,Rt,rt.width,rt.height,rt.depth,0,gt,Ft,rt.data);else if(x.isFramebufferTexture){if(at)if(N)e.texStorage2D(s.TEXTURE_2D,yt,Rt,rt.width,rt.height);else{let it=rt.width,Q=rt.height;for(let Tt=0;Tt<yt;Tt++)e.texImage2D(s.TEXTURE_2D,Tt,Rt,it,Q,0,gt,Ft,null),it>>=1,Q>>=1}}else if(Wt.length>0){if(N&&at){const it=H(Wt[0]);e.texStorage2D(s.TEXTURE_2D,yt,Rt,it.width,it.height)}for(let it=0,Q=Wt.length;it<Q;it++)pt=Wt[it],N?ct&&e.texSubImage2D(s.TEXTURE_2D,it,0,0,gt,Ft,pt):e.texImage2D(s.TEXTURE_2D,it,Rt,gt,Ft,pt);x.generateMipmaps=!1}else if(N){if(at){const it=H(rt);e.texStorage2D(s.TEXTURE_2D,yt,Rt,it.width,it.height)}ct&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,gt,Ft,rt)}else e.texImage2D(s.TEXTURE_2D,0,Rt,gt,Ft,rt);f(x)&&p(k),nt.__version=q.version,x.onUpdate&&x.onUpdate(x)}E.__version=x.version}function et(E,x,D){if(x.image.length!==6)return;const k=se(E,x),Z=x.source;e.bindTexture(s.TEXTURE_CUBE_MAP,E.__webglTexture,s.TEXTURE0+D);const q=n.get(Z);if(Z.version!==q.__version||k===!0){e.activeTexture(s.TEXTURE0+D);const nt=ie.getPrimaries(ie.workingColorSpace),j=x.colorSpace===Zn?null:ie.getPrimaries(x.colorSpace),lt=x.colorSpace===Zn||nt===j?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,x.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,x.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,lt);const vt=x.isCompressedTexture||x.image[0].isCompressedTexture,rt=x.image[0]&&x.image[0].isDataTexture,gt=[];for(let Q=0;Q<6;Q++)!vt&&!rt?gt[Q]=_(x.image[Q],!0,i.maxCubemapSize):gt[Q]=rt?x.image[Q].image:x.image[Q],gt[Q]=L(x,gt[Q]);const Ft=gt[0],Rt=r.convert(x.format,x.colorSpace),pt=r.convert(x.type),Wt=M(x.internalFormat,Rt,pt,x.colorSpace),N=x.isVideoTexture!==!0,at=q.__version===void 0||k===!0,ct=Z.dataReady;let yt=T(x,Ft);Ht(s.TEXTURE_CUBE_MAP,x);let it;if(vt){N&&at&&e.texStorage2D(s.TEXTURE_CUBE_MAP,yt,Wt,Ft.width,Ft.height);for(let Q=0;Q<6;Q++){it=gt[Q].mipmaps;for(let Tt=0;Tt<it.length;Tt++){const Vt=it[Tt];x.format!==mn?Rt!==null?N?ct&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Tt,0,0,Vt.width,Vt.height,Rt,Vt.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Tt,Wt,Vt.width,Vt.height,0,Vt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):N?ct&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Tt,0,0,Vt.width,Vt.height,Rt,pt,Vt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Tt,Wt,Vt.width,Vt.height,0,Rt,pt,Vt.data)}}}else{if(it=x.mipmaps,N&&at){it.length>0&&yt++;const Q=H(gt[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,yt,Wt,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(rt){N?ct&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,gt[Q].width,gt[Q].height,Rt,pt,gt[Q].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,Wt,gt[Q].width,gt[Q].height,0,Rt,pt,gt[Q].data);for(let Tt=0;Tt<it.length;Tt++){const _e=it[Tt].image[Q].image;N?ct&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Tt+1,0,0,_e.width,_e.height,Rt,pt,_e.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Tt+1,Wt,_e.width,_e.height,0,Rt,pt,_e.data)}}else{N?ct&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,Rt,pt,gt[Q]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,Wt,Rt,pt,gt[Q]);for(let Tt=0;Tt<it.length;Tt++){const Vt=it[Tt];N?ct&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Tt+1,0,0,Rt,pt,Vt.image[Q]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Tt+1,Wt,Rt,pt,Vt.image[Q])}}}f(x)&&p(s.TEXTURE_CUBE_MAP),q.__version=Z.version,x.onUpdate&&x.onUpdate(x)}E.__version=x.version}function xt(E,x,D,k,Z,q){const nt=r.convert(D.format,D.colorSpace),j=r.convert(D.type),lt=M(D.internalFormat,nt,j,D.colorSpace),vt=n.get(x),rt=n.get(D);if(rt.__renderTarget=x,!vt.__hasExternalTextures){const gt=Math.max(1,x.width>>q),Ft=Math.max(1,x.height>>q);Z===s.TEXTURE_3D||Z===s.TEXTURE_2D_ARRAY?e.texImage3D(Z,q,lt,gt,Ft,x.depth,0,nt,j,null):e.texImage2D(Z,q,lt,gt,Ft,0,nt,j,null)}e.bindFramebuffer(s.FRAMEBUFFER,E),Et(x)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,k,Z,rt.__webglTexture,0,ue(x)):(Z===s.TEXTURE_2D||Z>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&Z<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,k,Z,rt.__webglTexture,q),e.bindFramebuffer(s.FRAMEBUFFER,null)}function Nt(E,x,D){if(s.bindRenderbuffer(s.RENDERBUFFER,E),x.depthBuffer){const k=x.depthTexture,Z=k&&k.isDepthTexture?k.type:null,q=v(x.stencilBuffer,Z),nt=x.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,j=ue(x);Et(x)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,j,q,x.width,x.height):D?s.renderbufferStorageMultisample(s.RENDERBUFFER,j,q,x.width,x.height):s.renderbufferStorage(s.RENDERBUFFER,q,x.width,x.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,nt,s.RENDERBUFFER,E)}else{const k=x.textures;for(let Z=0;Z<k.length;Z++){const q=k[Z],nt=r.convert(q.format,q.colorSpace),j=r.convert(q.type),lt=M(q.internalFormat,nt,j,q.colorSpace),vt=ue(x);D&&Et(x)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,vt,lt,x.width,x.height):Et(x)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,vt,lt,x.width,x.height):s.renderbufferStorage(s.RENDERBUFFER,lt,x.width,x.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function St(E,x){if(x&&x.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,E),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const k=n.get(x.depthTexture);k.__renderTarget=x,(!k.__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),$(x.depthTexture,0);const Z=k.__webglTexture,q=ue(x);if(x.depthTexture.format===Fs)Et(x)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,Z,0,q):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,Z,0);else if(x.depthTexture.format===Os)Et(x)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,Z,0,q):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,Z,0);else throw new Error("Unknown depthTexture format")}function Zt(E){const x=n.get(E),D=E.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==E.depthTexture){const k=E.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),k){const Z=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,k.removeEventListener("dispose",Z)};k.addEventListener("dispose",Z),x.__depthDisposeCallback=Z}x.__boundDepthTexture=k}if(E.depthTexture&&!x.__autoAllocateDepthBuffer){if(D)throw new Error("target.depthTexture not supported in Cube render targets");const k=E.texture.mipmaps;k&&k.length>0?St(x.__webglFramebuffer[0],E):St(x.__webglFramebuffer,E)}else if(D){x.__webglDepthbuffer=[];for(let k=0;k<6;k++)if(e.bindFramebuffer(s.FRAMEBUFFER,x.__webglFramebuffer[k]),x.__webglDepthbuffer[k]===void 0)x.__webglDepthbuffer[k]=s.createRenderbuffer(),Nt(x.__webglDepthbuffer[k],E,!1);else{const Z=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,q=x.__webglDepthbuffer[k];s.bindRenderbuffer(s.RENDERBUFFER,q),s.framebufferRenderbuffer(s.FRAMEBUFFER,Z,s.RENDERBUFFER,q)}}else{const k=E.texture.mipmaps;if(k&&k.length>0?e.bindFramebuffer(s.FRAMEBUFFER,x.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=s.createRenderbuffer(),Nt(x.__webglDepthbuffer,E,!1);else{const Z=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,q=x.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,q),s.framebufferRenderbuffer(s.FRAMEBUFFER,Z,s.RENDERBUFFER,q)}}e.bindFramebuffer(s.FRAMEBUFFER,null)}function Ae(E,x,D){const k=n.get(E);x!==void 0&&xt(k.__webglFramebuffer,E,E.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),D!==void 0&&Zt(E)}function I(E){const x=E.texture,D=n.get(E),k=n.get(x);E.addEventListener("dispose",C);const Z=E.textures,q=E.isWebGLCubeRenderTarget===!0,nt=Z.length>1;if(nt||(k.__webglTexture===void 0&&(k.__webglTexture=s.createTexture()),k.__version=x.version,o.memory.textures++),q){D.__webglFramebuffer=[];for(let j=0;j<6;j++)if(x.mipmaps&&x.mipmaps.length>0){D.__webglFramebuffer[j]=[];for(let lt=0;lt<x.mipmaps.length;lt++)D.__webglFramebuffer[j][lt]=s.createFramebuffer()}else D.__webglFramebuffer[j]=s.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){D.__webglFramebuffer=[];for(let j=0;j<x.mipmaps.length;j++)D.__webglFramebuffer[j]=s.createFramebuffer()}else D.__webglFramebuffer=s.createFramebuffer();if(nt)for(let j=0,lt=Z.length;j<lt;j++){const vt=n.get(Z[j]);vt.__webglTexture===void 0&&(vt.__webglTexture=s.createTexture(),o.memory.textures++)}if(E.samples>0&&Et(E)===!1){D.__webglMultisampledFramebuffer=s.createFramebuffer(),D.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,D.__webglMultisampledFramebuffer);for(let j=0;j<Z.length;j++){const lt=Z[j];D.__webglColorRenderbuffer[j]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,D.__webglColorRenderbuffer[j]);const vt=r.convert(lt.format,lt.colorSpace),rt=r.convert(lt.type),gt=M(lt.internalFormat,vt,rt,lt.colorSpace,E.isXRRenderTarget===!0),Ft=ue(E);s.renderbufferStorageMultisample(s.RENDERBUFFER,Ft,gt,E.width,E.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+j,s.RENDERBUFFER,D.__webglColorRenderbuffer[j])}s.bindRenderbuffer(s.RENDERBUFFER,null),E.depthBuffer&&(D.__webglDepthRenderbuffer=s.createRenderbuffer(),Nt(D.__webglDepthRenderbuffer,E,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(q){e.bindTexture(s.TEXTURE_CUBE_MAP,k.__webglTexture),Ht(s.TEXTURE_CUBE_MAP,x);for(let j=0;j<6;j++)if(x.mipmaps&&x.mipmaps.length>0)for(let lt=0;lt<x.mipmaps.length;lt++)xt(D.__webglFramebuffer[j][lt],E,x,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+j,lt);else xt(D.__webglFramebuffer[j],E,x,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);f(x)&&p(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(nt){for(let j=0,lt=Z.length;j<lt;j++){const vt=Z[j],rt=n.get(vt);let gt=s.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(gt=E.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(gt,rt.__webglTexture),Ht(gt,vt),xt(D.__webglFramebuffer,E,vt,s.COLOR_ATTACHMENT0+j,gt,0),f(vt)&&p(gt)}e.unbindTexture()}else{let j=s.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(j=E.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(j,k.__webglTexture),Ht(j,x),x.mipmaps&&x.mipmaps.length>0)for(let lt=0;lt<x.mipmaps.length;lt++)xt(D.__webglFramebuffer[lt],E,x,s.COLOR_ATTACHMENT0,j,lt);else xt(D.__webglFramebuffer,E,x,s.COLOR_ATTACHMENT0,j,0);f(x)&&p(j),e.unbindTexture()}E.depthBuffer&&Zt(E)}function re(E){const x=E.textures;for(let D=0,k=x.length;D<k;D++){const Z=x[D];if(f(Z)){const q=b(E),nt=n.get(Z).__webglTexture;e.bindTexture(q,nt),p(q),e.unbindTexture()}}}const kt=[],It=[];function bt(E){if(E.samples>0){if(Et(E)===!1){const x=E.textures,D=E.width,k=E.height;let Z=s.COLOR_BUFFER_BIT;const q=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,nt=n.get(E),j=x.length>1;if(j)for(let vt=0;vt<x.length;vt++)e.bindFramebuffer(s.FRAMEBUFFER,nt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+vt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,nt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+vt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,nt.__webglMultisampledFramebuffer);const lt=E.texture.mipmaps;lt&&lt.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,nt.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,nt.__webglFramebuffer);for(let vt=0;vt<x.length;vt++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(Z|=s.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(Z|=s.STENCIL_BUFFER_BIT)),j){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,nt.__webglColorRenderbuffer[vt]);const rt=n.get(x[vt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,rt,0)}s.blitFramebuffer(0,0,D,k,0,0,D,k,Z,s.NEAREST),l===!0&&(kt.length=0,It.length=0,kt.push(s.COLOR_ATTACHMENT0+vt),E.depthBuffer&&E.resolveDepthBuffer===!1&&(kt.push(q),It.push(q),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,It)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,kt))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),j)for(let vt=0;vt<x.length;vt++){e.bindFramebuffer(s.FRAMEBUFFER,nt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+vt,s.RENDERBUFFER,nt.__webglColorRenderbuffer[vt]);const rt=n.get(x[vt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,nt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+vt,s.TEXTURE_2D,rt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,nt.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.resolveDepthBuffer===!1&&l){const x=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[x])}}}function ue(E){return Math.min(i.maxSamples,E.samples)}function Et(E){const x=n.get(E);return E.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function Gt(E){const x=o.render.frame;u.get(E)!==x&&(u.set(E,x),E.update())}function L(E,x){const D=E.colorSpace,k=E.format,Z=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||D!==es&&D!==Zn&&(ie.getTransfer(D)===fe?(k!==mn||Z!==En)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",D)),x}function H(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=W,this.resetTextureUnits=O,this.setTexture2D=$,this.setTexture2DArray=K,this.setTexture3D=tt,this.setTextureCube=Y,this.rebindTextures=Ae,this.setupRenderTarget=I,this.updateRenderTargetMipmap=re,this.updateMultisampleRenderTarget=bt,this.setupDepthRenderbuffer=Zt,this.setupFrameBufferTexture=xt,this.useMultisampledRTT=Et}function _g(s,t){function e(n,i=Zn){let r;const o=ie.getTransfer(i);if(n===En)return s.UNSIGNED_BYTE;if(n===To)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Ao)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Cc)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Pc)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===Ac)return s.BYTE;if(n===Rc)return s.SHORT;if(n===Us)return s.UNSIGNED_SHORT;if(n===wo)return s.INT;if(n===Si)return s.UNSIGNED_INT;if(n===yn)return s.FLOAT;if(n===Vs)return s.HALF_FLOAT;if(n===Lc)return s.ALPHA;if(n===Dc)return s.RGB;if(n===mn)return s.RGBA;if(n===Fs)return s.DEPTH_COMPONENT;if(n===Os)return s.DEPTH_STENCIL;if(n===Ro)return s.RED;if(n===Co)return s.RED_INTEGER;if(n===Ic)return s.RG;if(n===Po)return s.RG_INTEGER;if(n===Lo)return s.RGBA_INTEGER;if(n===wr||n===Tr||n===Ar||n===Rr)if(o===fe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===wr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Tr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ar)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Rr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===wr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Tr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ar)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Rr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ka||n===Ha||n===Ga||n===Va)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ka)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ha)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ga)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Va)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Wa||n===Xa||n===qa)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Wa||n===Xa)return o===fe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===qa)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ya||n===$a||n===Za||n===Ka||n===Ja||n===ja||n===Qa||n===to||n===eo||n===no||n===io||n===so||n===ro||n===ao)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ya)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===$a)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Za)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ka)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ja)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ja)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Qa)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===to)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===eo)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===no)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===io)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===so)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ro)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ao)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===oo||n===lo||n===co)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===oo)return o===fe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===lo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===co)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ho||n===uo||n===fo||n===po)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===ho)return r.COMPRESSED_RED_RGTC1_EXT;if(n===uo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===fo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===po)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ns?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}const vg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,xg=`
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

}`;class Mg{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new qc(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new kn({vertexShader:vg,fragmentShader:xg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new oe(new cn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class yg extends ss{constructor(t,e){super();const n=this;let i=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,d=null,m=null,g=null;const _=typeof XRWebGLBinding<"u",f=new Mg,p={},b=e.getContextAttributes();let M=null,v=null;const T=[],A=[],C=new ft;let R=null;const y=new $e;y.viewport=new pe;const S=new $e;S.viewport=new pe;const P=[y,S],O=new kd;let W=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let et=T[J];return et===void 0&&(et=new da,T[J]=et),et.getTargetRaySpace()},this.getControllerGrip=function(J){let et=T[J];return et===void 0&&(et=new da,T[J]=et),et.getGripSpace()},this.getHand=function(J){let et=T[J];return et===void 0&&(et=new da,T[J]=et),et.getHandSpace()};function $(J){const et=A.indexOf(J.inputSource);if(et===-1)return;const xt=T[et];xt!==void 0&&(xt.update(J.inputSource,J.frame,c||o),xt.dispatchEvent({type:J.type,data:J.inputSource}))}function K(){i.removeEventListener("select",$),i.removeEventListener("selectstart",$),i.removeEventListener("selectend",$),i.removeEventListener("squeeze",$),i.removeEventListener("squeezestart",$),i.removeEventListener("squeezeend",$),i.removeEventListener("end",K),i.removeEventListener("inputsourceschange",tt);for(let J=0;J<T.length;J++){const et=A[J];et!==null&&(A[J]=null,T[J].disconnect(et))}W=null,G=null,f.reset();for(const J in p)delete p[J];t.setRenderTarget(M),m=null,d=null,h=null,i=null,v=null,jt.stop(),n.isPresenting=!1,t.setPixelRatio(R),t.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){a=J,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return d!==null?d:m},this.getBinding=function(){return h===null&&_&&(h=new XRWebGLBinding(i,e)),h},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(J){if(i=J,i!==null){if(M=t.getRenderTarget(),i.addEventListener("select",$),i.addEventListener("selectstart",$),i.addEventListener("selectend",$),i.addEventListener("squeeze",$),i.addEventListener("squeezestart",$),i.addEventListener("squeezeend",$),i.addEventListener("end",K),i.addEventListener("inputsourceschange",tt),b.xrCompatible!==!0&&await e.makeXRCompatible(),R=t.getPixelRatio(),t.getSize(C),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let xt=null,Nt=null,St=null;b.depth&&(St=b.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,xt=b.stencil?Os:Fs,Nt=b.stencil?Ns:Si);const Zt={colorFormat:e.RGBA8,depthFormat:St,scaleFactor:r};h=this.getBinding(),d=h.createProjectionLayer(Zt),i.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),v=new bi(d.textureWidth,d.textureHeight,{format:mn,type:En,depthTexture:new Xc(d.textureWidth,d.textureHeight,Nt,void 0,void 0,void 0,void 0,void 0,void 0,xt),stencilBuffer:b.stencil,colorSpace:t.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{const xt={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(i,e,xt),i.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),v=new bi(m.framebufferWidth,m.framebufferHeight,{format:mn,type:En,colorSpace:t.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),jt.setContext(i),jt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};function tt(J){for(let et=0;et<J.removed.length;et++){const xt=J.removed[et],Nt=A.indexOf(xt);Nt>=0&&(A[Nt]=null,T[Nt].disconnect(xt))}for(let et=0;et<J.added.length;et++){const xt=J.added[et];let Nt=A.indexOf(xt);if(Nt===-1){for(let Zt=0;Zt<T.length;Zt++)if(Zt>=A.length){A.push(xt),Nt=Zt;break}else if(A[Zt]===null){A[Zt]=xt,Nt=Zt;break}if(Nt===-1)break}const St=T[Nt];St&&St.connect(xt)}}const Y=new U,ot=new U;function _t(J,et,xt){Y.setFromMatrixPosition(et.matrixWorld),ot.setFromMatrixPosition(xt.matrixWorld);const Nt=Y.distanceTo(ot),St=et.projectionMatrix.elements,Zt=xt.projectionMatrix.elements,Ae=St[14]/(St[10]-1),I=St[14]/(St[10]+1),re=(St[9]+1)/St[5],kt=(St[9]-1)/St[5],It=(St[8]-1)/St[0],bt=(Zt[8]+1)/Zt[0],ue=Ae*It,Et=Ae*bt,Gt=Nt/(-It+bt),L=Gt*-It;if(et.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(L),J.translateZ(Gt),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert(),St[10]===-1)J.projectionMatrix.copy(et.projectionMatrix),J.projectionMatrixInverse.copy(et.projectionMatrixInverse);else{const H=Ae+Gt,E=I+Gt,x=ue-L,D=Et+(Nt-L),k=re*I/E*H,Z=kt*I/E*H;J.projectionMatrix.makePerspective(x,D,k,Z,H,E),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}}function At(J,et){et===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(et.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(i===null)return;let et=J.near,xt=J.far;f.texture!==null&&(f.depthNear>0&&(et=f.depthNear),f.depthFar>0&&(xt=f.depthFar)),O.near=S.near=y.near=et,O.far=S.far=y.far=xt,(W!==O.near||G!==O.far)&&(i.updateRenderState({depthNear:O.near,depthFar:O.far}),W=O.near,G=O.far),O.layers.mask=J.layers.mask|6,y.layers.mask=O.layers.mask&3,S.layers.mask=O.layers.mask&5;const Nt=J.parent,St=O.cameras;At(O,Nt);for(let Zt=0;Zt<St.length;Zt++)At(St[Zt],Nt);St.length===2?_t(O,y,S):O.projectionMatrix.copy(y.projectionMatrix),Ht(J,O,Nt)};function Ht(J,et,xt){xt===null?J.matrix.copy(et.matrixWorld):(J.matrix.copy(xt.matrixWorld),J.matrix.invert(),J.matrix.multiply(et.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(et.projectionMatrix),J.projectionMatrixInverse.copy(et.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=Bs*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(d===null&&m===null))return l},this.setFoveation=function(J){l=J,d!==null&&(d.fixedFoveation=J),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=J)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh(O)},this.getCameraTexture=function(J){return p[J]};let se=null;function le(J,et){if(u=et.getViewerPose(c||o),g=et,u!==null){const xt=u.views;m!==null&&(t.setRenderTargetFramebuffer(v,m.framebuffer),t.setRenderTarget(v));let Nt=!1;xt.length!==O.cameras.length&&(O.cameras.length=0,Nt=!0);for(let I=0;I<xt.length;I++){const re=xt[I];let kt=null;if(m!==null)kt=m.getViewport(re);else{const bt=h.getViewSubImage(d,re);kt=bt.viewport,I===0&&(t.setRenderTargetTextures(v,bt.colorTexture,bt.depthStencilTexture),t.setRenderTarget(v))}let It=P[I];It===void 0&&(It=new $e,It.layers.enable(I),It.viewport=new pe,P[I]=It),It.matrix.fromArray(re.transform.matrix),It.matrix.decompose(It.position,It.quaternion,It.scale),It.projectionMatrix.fromArray(re.projectionMatrix),It.projectionMatrixInverse.copy(It.projectionMatrix).invert(),It.viewport.set(kt.x,kt.y,kt.width,kt.height),I===0&&(O.matrix.copy(It.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),Nt===!0&&O.cameras.push(It)}const St=i.enabledFeatures;if(St&&St.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&_){h=n.getBinding();const I=h.getDepthInformation(xt[0]);I&&I.isValid&&I.texture&&f.init(I,i.renderState)}if(St&&St.includes("camera-access")&&_){t.state.unbindTexture(),h=n.getBinding();for(let I=0;I<xt.length;I++){const re=xt[I].camera;if(re){let kt=p[re];kt||(kt=new qc,p[re]=kt);const It=h.getCameraImage(re);kt.sourceTexture=It}}}}for(let xt=0;xt<T.length;xt++){const Nt=A[xt],St=T[xt];Nt!==null&&St!==void 0&&St.update(Nt,et,c||o)}se&&se(J,et),et.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:et}),g=null}const jt=new sh;jt.setAnimationLoop(le),this.setAnimationLoop=function(J){se=J},this.dispose=function(){}}}const ci=new gn,Sg=new he;function bg(s,t){function e(f,p){f.matrixAutoUpdate===!0&&f.updateMatrix(),p.value.copy(f.matrix)}function n(f,p){p.color.getRGB(f.fogColor.value,kc(s)),p.isFog?(f.fogNear.value=p.near,f.fogFar.value=p.far):p.isFogExp2&&(f.fogDensity.value=p.density)}function i(f,p,b,M,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(f,p):p.isMeshToonMaterial?(r(f,p),h(f,p)):p.isMeshPhongMaterial?(r(f,p),u(f,p)):p.isMeshStandardMaterial?(r(f,p),d(f,p),p.isMeshPhysicalMaterial&&m(f,p,v)):p.isMeshMatcapMaterial?(r(f,p),g(f,p)):p.isMeshDepthMaterial?r(f,p):p.isMeshDistanceMaterial?(r(f,p),_(f,p)):p.isMeshNormalMaterial?r(f,p):p.isLineBasicMaterial?(o(f,p),p.isLineDashedMaterial&&a(f,p)):p.isPointsMaterial?l(f,p,b,M):p.isSpriteMaterial?c(f,p):p.isShadowMaterial?(f.color.value.copy(p.color),f.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(f,p){f.opacity.value=p.opacity,p.color&&f.diffuse.value.copy(p.color),p.emissive&&f.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(f.map.value=p.map,e(p.map,f.mapTransform)),p.alphaMap&&(f.alphaMap.value=p.alphaMap,e(p.alphaMap,f.alphaMapTransform)),p.bumpMap&&(f.bumpMap.value=p.bumpMap,e(p.bumpMap,f.bumpMapTransform),f.bumpScale.value=p.bumpScale,p.side===Ze&&(f.bumpScale.value*=-1)),p.normalMap&&(f.normalMap.value=p.normalMap,e(p.normalMap,f.normalMapTransform),f.normalScale.value.copy(p.normalScale),p.side===Ze&&f.normalScale.value.negate()),p.displacementMap&&(f.displacementMap.value=p.displacementMap,e(p.displacementMap,f.displacementMapTransform),f.displacementScale.value=p.displacementScale,f.displacementBias.value=p.displacementBias),p.emissiveMap&&(f.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,f.emissiveMapTransform)),p.specularMap&&(f.specularMap.value=p.specularMap,e(p.specularMap,f.specularMapTransform)),p.alphaTest>0&&(f.alphaTest.value=p.alphaTest);const b=t.get(p),M=b.envMap,v=b.envMapRotation;M&&(f.envMap.value=M,ci.copy(v),ci.x*=-1,ci.y*=-1,ci.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(ci.y*=-1,ci.z*=-1),f.envMapRotation.value.setFromMatrix4(Sg.makeRotationFromEuler(ci)),f.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,f.reflectivity.value=p.reflectivity,f.ior.value=p.ior,f.refractionRatio.value=p.refractionRatio),p.lightMap&&(f.lightMap.value=p.lightMap,f.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,f.lightMapTransform)),p.aoMap&&(f.aoMap.value=p.aoMap,f.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,f.aoMapTransform))}function o(f,p){f.diffuse.value.copy(p.color),f.opacity.value=p.opacity,p.map&&(f.map.value=p.map,e(p.map,f.mapTransform))}function a(f,p){f.dashSize.value=p.dashSize,f.totalSize.value=p.dashSize+p.gapSize,f.scale.value=p.scale}function l(f,p,b,M){f.diffuse.value.copy(p.color),f.opacity.value=p.opacity,f.size.value=p.size*b,f.scale.value=M*.5,p.map&&(f.map.value=p.map,e(p.map,f.uvTransform)),p.alphaMap&&(f.alphaMap.value=p.alphaMap,e(p.alphaMap,f.alphaMapTransform)),p.alphaTest>0&&(f.alphaTest.value=p.alphaTest)}function c(f,p){f.diffuse.value.copy(p.color),f.opacity.value=p.opacity,f.rotation.value=p.rotation,p.map&&(f.map.value=p.map,e(p.map,f.mapTransform)),p.alphaMap&&(f.alphaMap.value=p.alphaMap,e(p.alphaMap,f.alphaMapTransform)),p.alphaTest>0&&(f.alphaTest.value=p.alphaTest)}function u(f,p){f.specular.value.copy(p.specular),f.shininess.value=Math.max(p.shininess,1e-4)}function h(f,p){p.gradientMap&&(f.gradientMap.value=p.gradientMap)}function d(f,p){f.metalness.value=p.metalness,p.metalnessMap&&(f.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,f.metalnessMapTransform)),f.roughness.value=p.roughness,p.roughnessMap&&(f.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,f.roughnessMapTransform)),p.envMap&&(f.envMapIntensity.value=p.envMapIntensity)}function m(f,p,b){f.ior.value=p.ior,p.sheen>0&&(f.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),f.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(f.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,f.sheenColorMapTransform)),p.sheenRoughnessMap&&(f.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,f.sheenRoughnessMapTransform))),p.clearcoat>0&&(f.clearcoat.value=p.clearcoat,f.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(f.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,f.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(f.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ze&&f.clearcoatNormalScale.value.negate())),p.dispersion>0&&(f.dispersion.value=p.dispersion),p.iridescence>0&&(f.iridescence.value=p.iridescence,f.iridescenceIOR.value=p.iridescenceIOR,f.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],f.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(f.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,f.iridescenceMapTransform)),p.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),p.transmission>0&&(f.transmission.value=p.transmission,f.transmissionSamplerMap.value=b.texture,f.transmissionSamplerSize.value.set(b.width,b.height),p.transmissionMap&&(f.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,f.transmissionMapTransform)),f.thickness.value=p.thickness,p.thicknessMap&&(f.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=p.attenuationDistance,f.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(f.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(f.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=p.specularIntensity,f.specularColor.value.copy(p.specularColor),p.specularColorMap&&(f.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,f.specularColorMapTransform)),p.specularIntensityMap&&(f.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,f.specularIntensityMapTransform))}function g(f,p){p.matcap&&(f.matcap.value=p.matcap)}function _(f,p){const b=t.get(p).light;f.referencePosition.value.setFromMatrixPosition(b.matrixWorld),f.nearDistance.value=b.shadow.camera.near,f.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Eg(s,t,e,n){let i={},r={},o=[];const a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(b,M){const v=M.program;n.uniformBlockBinding(b,v)}function c(b,M){let v=i[b.id];v===void 0&&(g(b),v=u(b),i[b.id]=v,b.addEventListener("dispose",f));const T=M.program;n.updateUBOMapping(b,T);const A=t.render.frame;r[b.id]!==A&&(d(b),r[b.id]=A)}function u(b){const M=h();b.__bindingPointIndex=M;const v=s.createBuffer(),T=b.__size,A=b.usage;return s.bindBuffer(s.UNIFORM_BUFFER,v),s.bufferData(s.UNIFORM_BUFFER,T,A),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,M,v),v}function h(){for(let b=0;b<a;b++)if(o.indexOf(b)===-1)return o.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(b){const M=i[b.id],v=b.uniforms,T=b.__cache;s.bindBuffer(s.UNIFORM_BUFFER,M);for(let A=0,C=v.length;A<C;A++){const R=Array.isArray(v[A])?v[A]:[v[A]];for(let y=0,S=R.length;y<S;y++){const P=R[y];if(m(P,A,y,T)===!0){const O=P.__offset,W=Array.isArray(P.value)?P.value:[P.value];let G=0;for(let $=0;$<W.length;$++){const K=W[$],tt=_(K);typeof K=="number"||typeof K=="boolean"?(P.__data[0]=K,s.bufferSubData(s.UNIFORM_BUFFER,O+G,P.__data)):K.isMatrix3?(P.__data[0]=K.elements[0],P.__data[1]=K.elements[1],P.__data[2]=K.elements[2],P.__data[3]=0,P.__data[4]=K.elements[3],P.__data[5]=K.elements[4],P.__data[6]=K.elements[5],P.__data[7]=0,P.__data[8]=K.elements[6],P.__data[9]=K.elements[7],P.__data[10]=K.elements[8],P.__data[11]=0):(K.toArray(P.__data,G),G+=tt.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,O,P.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function m(b,M,v,T){const A=b.value,C=M+"_"+v;if(T[C]===void 0)return typeof A=="number"||typeof A=="boolean"?T[C]=A:T[C]=A.clone(),!0;{const R=T[C];if(typeof A=="number"||typeof A=="boolean"){if(R!==A)return T[C]=A,!0}else if(R.equals(A)===!1)return R.copy(A),!0}return!1}function g(b){const M=b.uniforms;let v=0;const T=16;for(let C=0,R=M.length;C<R;C++){const y=Array.isArray(M[C])?M[C]:[M[C]];for(let S=0,P=y.length;S<P;S++){const O=y[S],W=Array.isArray(O.value)?O.value:[O.value];for(let G=0,$=W.length;G<$;G++){const K=W[G],tt=_(K),Y=v%T,ot=Y%tt.boundary,_t=Y+ot;v+=ot,_t!==0&&T-_t<tt.storage&&(v+=T-_t),O.__data=new Float32Array(tt.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=v,v+=tt.storage}}}const A=v%T;return A>0&&(v+=T-A),b.__size=v,b.__cache={},this}function _(b){const M={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(M.boundary=4,M.storage=4):b.isVector2?(M.boundary=8,M.storage=8):b.isVector3||b.isColor?(M.boundary=16,M.storage=12):b.isVector4?(M.boundary=16,M.storage=16):b.isMatrix3?(M.boundary=48,M.storage=48):b.isMatrix4?(M.boundary=64,M.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),M}function f(b){const M=b.target;M.removeEventListener("dispose",f);const v=o.indexOf(M.__bindingPointIndex);o.splice(v,1),s.deleteBuffer(i[M.id]),delete i[M.id],delete r[M.id]}function p(){for(const b in i)s.deleteBuffer(i[b]);o=[],i={},r={}}return{bind:l,update:c,dispose:p}}class ch{constructor(t={}){const{canvas:e=wu(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=o;const g=new Uint32Array(4),_=new Int32Array(4);let f=null,p=null;const b=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Jn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const v=this;let T=!1;this._outputColorSpace=Be;let A=0,C=0,R=null,y=-1,S=null;const P=new pe,O=new pe;let W=null;const G=new Dt(0);let $=0,K=e.width,tt=e.height,Y=1,ot=null,_t=null;const At=new pe(0,0,K,tt),Ht=new pe(0,0,K,tt);let se=!1;const le=new Bo;let jt=!1,J=!1;const et=new he,xt=new U,Nt=new pe,St={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Zt=!1;function Ae(){return R===null?Y:1}let I=n;function re(w,B){return e.getContext(w,B)}try{const w={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${So}`),e.addEventListener("webglcontextlost",ct,!1),e.addEventListener("webglcontextrestored",yt,!1),e.addEventListener("webglcontextcreationerror",it,!1),I===null){const B="webgl2";if(I=re(B,w),I===null)throw re(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let kt,It,bt,ue,Et,Gt,L,H,E,x,D,k,Z,q,nt,j,lt,vt,rt,gt,Ft,Rt,pt,Wt;function N(){kt=new N0(I),kt.init(),Rt=new _g(I,kt),It=new R0(I,kt,t,Rt),bt=new mg(I,kt),It.reversedDepthBuffer&&d&&bt.buffers.depth.setReversed(!0),ue=new B0(I),Et=new ng,Gt=new gg(I,kt,bt,Et,It,Rt,ue),L=new P0(v),H=new U0(v),E=new Vd(I),pt=new T0(I,E),x=new F0(I,E,ue,pt),D=new k0(I,x,E,ue),rt=new z0(I,It,Gt),j=new C0(Et),k=new eg(v,L,H,kt,It,pt,j),Z=new bg(v,Et),q=new sg,nt=new hg(kt),vt=new w0(v,L,H,bt,D,m,l),lt=new fg(v,D,It),Wt=new Eg(I,ue,It,bt),gt=new A0(I,kt,ue),Ft=new O0(I,kt,ue),ue.programs=k.programs,v.capabilities=It,v.extensions=kt,v.properties=Et,v.renderLists=q,v.shadowMap=lt,v.state=bt,v.info=ue}N();const at=new yg(v,I);this.xr=at,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){const w=kt.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){const w=kt.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return Y},this.setPixelRatio=function(w){w!==void 0&&(Y=w,this.setSize(K,tt,!1))},this.getSize=function(w){return w.set(K,tt)},this.setSize=function(w,B,V=!0){if(at.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}K=w,tt=B,e.width=Math.floor(w*Y),e.height=Math.floor(B*Y),V===!0&&(e.style.width=w+"px",e.style.height=B+"px"),this.setViewport(0,0,w,B)},this.getDrawingBufferSize=function(w){return w.set(K*Y,tt*Y).floor()},this.setDrawingBufferSize=function(w,B,V){K=w,tt=B,Y=V,e.width=Math.floor(w*V),e.height=Math.floor(B*V),this.setViewport(0,0,w,B)},this.getCurrentViewport=function(w){return w.copy(P)},this.getViewport=function(w){return w.copy(At)},this.setViewport=function(w,B,V,X){w.isVector4?At.set(w.x,w.y,w.z,w.w):At.set(w,B,V,X),bt.viewport(P.copy(At).multiplyScalar(Y).round())},this.getScissor=function(w){return w.copy(Ht)},this.setScissor=function(w,B,V,X){w.isVector4?Ht.set(w.x,w.y,w.z,w.w):Ht.set(w,B,V,X),bt.scissor(O.copy(Ht).multiplyScalar(Y).round())},this.getScissorTest=function(){return se},this.setScissorTest=function(w){bt.setScissorTest(se=w)},this.setOpaqueSort=function(w){ot=w},this.setTransparentSort=function(w){_t=w},this.getClearColor=function(w){return w.copy(vt.getClearColor())},this.setClearColor=function(){vt.setClearColor(...arguments)},this.getClearAlpha=function(){return vt.getClearAlpha()},this.setClearAlpha=function(){vt.setClearAlpha(...arguments)},this.clear=function(w=!0,B=!0,V=!0){let X=0;if(w){let z=!1;if(R!==null){const st=R.texture.format;z=st===Lo||st===Po||st===Co}if(z){const st=R.texture.type,mt=st===En||st===Si||st===Us||st===Ns||st===To||st===Ao,wt=vt.getClearColor(),Mt=vt.getClearAlpha(),Ut=wt.r,Bt=wt.g,Pt=wt.b;mt?(g[0]=Ut,g[1]=Bt,g[2]=Pt,g[3]=Mt,I.clearBufferuiv(I.COLOR,0,g)):(_[0]=Ut,_[1]=Bt,_[2]=Pt,_[3]=Mt,I.clearBufferiv(I.COLOR,0,_))}else X|=I.COLOR_BUFFER_BIT}B&&(X|=I.DEPTH_BUFFER_BIT),V&&(X|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ct,!1),e.removeEventListener("webglcontextrestored",yt,!1),e.removeEventListener("webglcontextcreationerror",it,!1),vt.dispose(),q.dispose(),nt.dispose(),Et.dispose(),L.dispose(),H.dispose(),D.dispose(),pt.dispose(),Wt.dispose(),k.dispose(),at.dispose(),at.removeEventListener("sessionstart",_n),at.removeEventListener("sessionend",Jo),ni.stop()};function ct(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function yt(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;const w=ue.autoReset,B=lt.enabled,V=lt.autoUpdate,X=lt.needsUpdate,z=lt.type;N(),ue.autoReset=w,lt.enabled=B,lt.autoUpdate=V,lt.needsUpdate=X,lt.type=z}function it(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Q(w){const B=w.target;B.removeEventListener("dispose",Q),Tt(B)}function Tt(w){Vt(w),Et.remove(w)}function Vt(w){const B=Et.get(w).programs;B!==void 0&&(B.forEach(function(V){k.releaseProgram(V)}),w.isShaderMaterial&&k.releaseShaderCache(w))}this.renderBufferDirect=function(w,B,V,X,z,st){B===null&&(B=St);const mt=z.isMesh&&z.matrixWorld.determinant()<0,wt=vh(w,B,V,X,z);bt.setMaterial(X,mt);let Mt=V.index,Ut=1;if(X.wireframe===!0){if(Mt=x.getWireframeAttribute(V),Mt===void 0)return;Ut=2}const Bt=V.drawRange,Pt=V.attributes.position;let Kt=Bt.start*Ut,de=(Bt.start+Bt.count)*Ut;st!==null&&(Kt=Math.max(Kt,st.start*Ut),de=Math.min(de,(st.start+st.count)*Ut)),Mt!==null?(Kt=Math.max(Kt,0),de=Math.min(de,Mt.count)):Pt!=null&&(Kt=Math.max(Kt,0),de=Math.min(de,Pt.count));const we=de-Kt;if(we<0||we===1/0)return;pt.setup(z,X,wt,V,Mt);let Me,me=gt;if(Mt!==null&&(Me=E.get(Mt),me=Ft,me.setIndex(Me)),z.isMesh)X.wireframe===!0?(bt.setLineWidth(X.wireframeLinewidth*Ae()),me.setMode(I.LINES)):me.setMode(I.TRIANGLES);else if(z.isLine){let Lt=X.linewidth;Lt===void 0&&(Lt=1),bt.setLineWidth(Lt*Ae()),z.isLineSegments?me.setMode(I.LINES):z.isLineLoop?me.setMode(I.LINE_LOOP):me.setMode(I.LINE_STRIP)}else z.isPoints?me.setMode(I.POINTS):z.isSprite&&me.setMode(I.TRIANGLES);if(z.isBatchedMesh)if(z._multiDrawInstances!==null)zs("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),me.renderMultiDrawInstances(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount,z._multiDrawInstances);else if(kt.get("WEBGL_multi_draw"))me.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{const Lt=z._multiDrawStarts,Se=z._multiDrawCounts,ne=z._multiDrawCount,je=Mt?E.get(Mt).bytesPerElement:1,Ti=Et.get(X).currentProgram.getUniforms();for(let Qe=0;Qe<ne;Qe++)Ti.setValue(I,"_gl_DrawID",Qe),me.render(Lt[Qe]/je,Se[Qe])}else if(z.isInstancedMesh)me.renderInstances(Kt,we,z.count);else if(V.isInstancedBufferGeometry){const Lt=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,Se=Math.min(V.instanceCount,Lt);me.renderInstances(Kt,we,Se)}else me.render(Kt,we)};function _e(w,B,V){w.transparent===!0&&w.side===ze&&w.forceSinglePass===!1?(w.side=Ze,w.needsUpdate=!0,Ys(w,B,V),w.side=zn,w.needsUpdate=!0,Ys(w,B,V),w.side=ze):Ys(w,B,V)}this.compile=function(w,B,V=null){V===null&&(V=w),p=nt.get(V),p.init(B),M.push(p),V.traverseVisible(function(z){z.isLight&&z.layers.test(B.layers)&&(p.pushLight(z),z.castShadow&&p.pushShadow(z))}),w!==V&&w.traverseVisible(function(z){z.isLight&&z.layers.test(B.layers)&&(p.pushLight(z),z.castShadow&&p.pushShadow(z))}),p.setupLights();const X=new Set;return w.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;const st=z.material;if(st)if(Array.isArray(st))for(let mt=0;mt<st.length;mt++){const wt=st[mt];_e(wt,V,z),X.add(wt)}else _e(st,V,z),X.add(st)}),p=M.pop(),X},this.compileAsync=function(w,B,V=null){const X=this.compile(w,B,V);return new Promise(z=>{function st(){if(X.forEach(function(mt){Et.get(mt).currentProgram.isReady()&&X.delete(mt)}),X.size===0){z(w);return}setTimeout(st,10)}kt.get("KHR_parallel_shader_compile")!==null?st():setTimeout(st,10)})};let ae=null;function An(w){ae&&ae(w)}function _n(){ni.stop()}function Jo(){ni.start()}const ni=new sh;ni.setAnimationLoop(An),typeof self<"u"&&ni.setContext(self),this.setAnimationLoop=function(w){ae=w,at.setAnimationLoop(w),w===null?ni.stop():ni.start()},at.addEventListener("sessionstart",_n),at.addEventListener("sessionend",Jo),this.render=function(w,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),at.enabled===!0&&at.isPresenting===!0&&(at.cameraAutoUpdate===!0&&at.updateCamera(B),B=at.getCamera()),w.isScene===!0&&w.onBeforeRender(v,w,B,R),p=nt.get(w,M.length),p.init(B),M.push(p),et.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),le.setFromProjectionMatrix(et,Sn,B.reversedDepth),J=this.localClippingEnabled,jt=j.init(this.clippingPlanes,J),f=q.get(w,b.length),f.init(),b.push(f),at.enabled===!0&&at.isPresenting===!0){const st=v.xr.getDepthSensingMesh();st!==null&&Vr(st,B,-1/0,v.sortObjects)}Vr(w,B,0,v.sortObjects),f.finish(),v.sortObjects===!0&&f.sort(ot,_t),Zt=at.enabled===!1||at.isPresenting===!1||at.hasDepthSensing()===!1,Zt&&vt.addToRenderList(f,w),this.info.render.frame++,jt===!0&&j.beginShadows();const V=p.state.shadowsArray;lt.render(V,w,B),jt===!0&&j.endShadows(),this.info.autoReset===!0&&this.info.reset();const X=f.opaque,z=f.transmissive;if(p.setupLights(),B.isArrayCamera){const st=B.cameras;if(z.length>0)for(let mt=0,wt=st.length;mt<wt;mt++){const Mt=st[mt];Qo(X,z,w,Mt)}Zt&&vt.render(w);for(let mt=0,wt=st.length;mt<wt;mt++){const Mt=st[mt];jo(f,w,Mt,Mt.viewport)}}else z.length>0&&Qo(X,z,w,B),Zt&&vt.render(w),jo(f,w,B);R!==null&&C===0&&(Gt.updateMultisampleRenderTarget(R),Gt.updateRenderTargetMipmap(R)),w.isScene===!0&&w.onAfterRender(v,w,B),pt.resetDefaultState(),y=-1,S=null,M.pop(),M.length>0?(p=M[M.length-1],jt===!0&&j.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,b.pop(),b.length>0?f=b[b.length-1]:f=null};function Vr(w,B,V,X){if(w.visible===!1)return;if(w.layers.test(B.layers)){if(w.isGroup)V=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(B);else if(w.isLight)p.pushLight(w),w.castShadow&&p.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||le.intersectsSprite(w)){X&&Nt.setFromMatrixPosition(w.matrixWorld).applyMatrix4(et);const mt=D.update(w),wt=w.material;wt.visible&&f.push(w,mt,wt,V,Nt.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||le.intersectsObject(w))){const mt=D.update(w),wt=w.material;if(X&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Nt.copy(w.boundingSphere.center)):(mt.boundingSphere===null&&mt.computeBoundingSphere(),Nt.copy(mt.boundingSphere.center)),Nt.applyMatrix4(w.matrixWorld).applyMatrix4(et)),Array.isArray(wt)){const Mt=mt.groups;for(let Ut=0,Bt=Mt.length;Ut<Bt;Ut++){const Pt=Mt[Ut],Kt=wt[Pt.materialIndex];Kt&&Kt.visible&&f.push(w,mt,Kt,V,Nt.z,Pt)}}else wt.visible&&f.push(w,mt,wt,V,Nt.z,null)}}const st=w.children;for(let mt=0,wt=st.length;mt<wt;mt++)Vr(st[mt],B,V,X)}function jo(w,B,V,X){const z=w.opaque,st=w.transmissive,mt=w.transparent;p.setupLightsView(V),jt===!0&&j.setGlobalState(v.clippingPlanes,V),X&&bt.viewport(P.copy(X)),z.length>0&&qs(z,B,V),st.length>0&&qs(st,B,V),mt.length>0&&qs(mt,B,V),bt.buffers.depth.setTest(!0),bt.buffers.depth.setMask(!0),bt.buffers.color.setMask(!0),bt.setPolygonOffset(!1)}function Qo(w,B,V,X){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[X.id]===void 0&&(p.state.transmissionRenderTarget[X.id]=new bi(1,1,{generateMipmaps:!0,type:kt.has("EXT_color_buffer_half_float")||kt.has("EXT_color_buffer_float")?Vs:En,minFilter:gi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ie.workingColorSpace}));const st=p.state.transmissionRenderTarget[X.id],mt=X.viewport||P;st.setSize(mt.z*v.transmissionResolutionScale,mt.w*v.transmissionResolutionScale);const wt=v.getRenderTarget(),Mt=v.getActiveCubeFace(),Ut=v.getActiveMipmapLevel();v.setRenderTarget(st),v.getClearColor(G),$=v.getClearAlpha(),$<1&&v.setClearColor(16777215,.5),v.clear(),Zt&&vt.render(V);const Bt=v.toneMapping;v.toneMapping=Jn;const Pt=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),p.setupLightsView(X),jt===!0&&j.setGlobalState(v.clippingPlanes,X),qs(w,V,X),Gt.updateMultisampleRenderTarget(st),Gt.updateRenderTargetMipmap(st),kt.has("WEBGL_multisampled_render_to_texture")===!1){let Kt=!1;for(let de=0,we=B.length;de<we;de++){const Me=B[de],me=Me.object,Lt=Me.geometry,Se=Me.material,ne=Me.group;if(Se.side===ze&&me.layers.test(X.layers)){const je=Se.side;Se.side=Ze,Se.needsUpdate=!0,tl(me,V,X,Lt,Se,ne),Se.side=je,Se.needsUpdate=!0,Kt=!0}}Kt===!0&&(Gt.updateMultisampleRenderTarget(st),Gt.updateRenderTargetMipmap(st))}v.setRenderTarget(wt,Mt,Ut),v.setClearColor(G,$),Pt!==void 0&&(X.viewport=Pt),v.toneMapping=Bt}function qs(w,B,V){const X=B.isScene===!0?B.overrideMaterial:null;for(let z=0,st=w.length;z<st;z++){const mt=w[z],wt=mt.object,Mt=mt.geometry,Ut=mt.group;let Bt=mt.material;Bt.allowOverride===!0&&X!==null&&(Bt=X),wt.layers.test(V.layers)&&tl(wt,B,V,Mt,Bt,Ut)}}function tl(w,B,V,X,z,st){w.onBeforeRender(v,B,V,X,z,st),w.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),z.onBeforeRender(v,B,V,X,w,st),z.transparent===!0&&z.side===ze&&z.forceSinglePass===!1?(z.side=Ze,z.needsUpdate=!0,v.renderBufferDirect(V,B,X,z,w,st),z.side=zn,z.needsUpdate=!0,v.renderBufferDirect(V,B,X,z,w,st),z.side=ze):v.renderBufferDirect(V,B,X,z,w,st),w.onAfterRender(v,B,V,X,z,st)}function Ys(w,B,V){B.isScene!==!0&&(B=St);const X=Et.get(w),z=p.state.lights,st=p.state.shadowsArray,mt=z.state.version,wt=k.getParameters(w,z.state,st,B,V),Mt=k.getProgramCacheKey(wt);let Ut=X.programs;X.environment=w.isMeshStandardMaterial?B.environment:null,X.fog=B.fog,X.envMap=(w.isMeshStandardMaterial?H:L).get(w.envMap||X.environment),X.envMapRotation=X.environment!==null&&w.envMap===null?B.environmentRotation:w.envMapRotation,Ut===void 0&&(w.addEventListener("dispose",Q),Ut=new Map,X.programs=Ut);let Bt=Ut.get(Mt);if(Bt!==void 0){if(X.currentProgram===Bt&&X.lightsStateVersion===mt)return nl(w,wt),Bt}else wt.uniforms=k.getUniforms(w),w.onBeforeCompile(wt,v),Bt=k.acquireProgram(wt,Mt),Ut.set(Mt,Bt),X.uniforms=wt.uniforms;const Pt=X.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Pt.clippingPlanes=j.uniform),nl(w,wt),X.needsLights=Mh(w),X.lightsStateVersion=mt,X.needsLights&&(Pt.ambientLightColor.value=z.state.ambient,Pt.lightProbe.value=z.state.probe,Pt.directionalLights.value=z.state.directional,Pt.directionalLightShadows.value=z.state.directionalShadow,Pt.spotLights.value=z.state.spot,Pt.spotLightShadows.value=z.state.spotShadow,Pt.rectAreaLights.value=z.state.rectArea,Pt.ltc_1.value=z.state.rectAreaLTC1,Pt.ltc_2.value=z.state.rectAreaLTC2,Pt.pointLights.value=z.state.point,Pt.pointLightShadows.value=z.state.pointShadow,Pt.hemisphereLights.value=z.state.hemi,Pt.directionalShadowMap.value=z.state.directionalShadowMap,Pt.directionalShadowMatrix.value=z.state.directionalShadowMatrix,Pt.spotShadowMap.value=z.state.spotShadowMap,Pt.spotLightMatrix.value=z.state.spotLightMatrix,Pt.spotLightMap.value=z.state.spotLightMap,Pt.pointShadowMap.value=z.state.pointShadowMap,Pt.pointShadowMatrix.value=z.state.pointShadowMatrix),X.currentProgram=Bt,X.uniformsList=null,Bt}function el(w){if(w.uniformsList===null){const B=w.currentProgram.getUniforms();w.uniformsList=Cr.seqWithValue(B.seq,w.uniforms)}return w.uniformsList}function nl(w,B){const V=Et.get(w);V.outputColorSpace=B.outputColorSpace,V.batching=B.batching,V.batchingColor=B.batchingColor,V.instancing=B.instancing,V.instancingColor=B.instancingColor,V.instancingMorph=B.instancingMorph,V.skinning=B.skinning,V.morphTargets=B.morphTargets,V.morphNormals=B.morphNormals,V.morphColors=B.morphColors,V.morphTargetsCount=B.morphTargetsCount,V.numClippingPlanes=B.numClippingPlanes,V.numIntersection=B.numClipIntersection,V.vertexAlphas=B.vertexAlphas,V.vertexTangents=B.vertexTangents,V.toneMapping=B.toneMapping}function vh(w,B,V,X,z){B.isScene!==!0&&(B=St),Gt.resetTextureUnits();const st=B.fog,mt=X.isMeshStandardMaterial?B.environment:null,wt=R===null?v.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:es,Mt=(X.isMeshStandardMaterial?H:L).get(X.envMap||mt),Ut=X.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,Bt=!!V.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Pt=!!V.morphAttributes.position,Kt=!!V.morphAttributes.normal,de=!!V.morphAttributes.color;let we=Jn;X.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(we=v.toneMapping);const Me=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,me=Me!==void 0?Me.length:0,Lt=Et.get(X),Se=p.state.lights;if(jt===!0&&(J===!0||w!==S)){const We=w===S&&X.id===y;j.setState(X,w,We)}let ne=!1;X.version===Lt.__version?(Lt.needsLights&&Lt.lightsStateVersion!==Se.state.version||Lt.outputColorSpace!==wt||z.isBatchedMesh&&Lt.batching===!1||!z.isBatchedMesh&&Lt.batching===!0||z.isBatchedMesh&&Lt.batchingColor===!0&&z.colorTexture===null||z.isBatchedMesh&&Lt.batchingColor===!1&&z.colorTexture!==null||z.isInstancedMesh&&Lt.instancing===!1||!z.isInstancedMesh&&Lt.instancing===!0||z.isSkinnedMesh&&Lt.skinning===!1||!z.isSkinnedMesh&&Lt.skinning===!0||z.isInstancedMesh&&Lt.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&Lt.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&Lt.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&Lt.instancingMorph===!1&&z.morphTexture!==null||Lt.envMap!==Mt||X.fog===!0&&Lt.fog!==st||Lt.numClippingPlanes!==void 0&&(Lt.numClippingPlanes!==j.numPlanes||Lt.numIntersection!==j.numIntersection)||Lt.vertexAlphas!==Ut||Lt.vertexTangents!==Bt||Lt.morphTargets!==Pt||Lt.morphNormals!==Kt||Lt.morphColors!==de||Lt.toneMapping!==we||Lt.morphTargetsCount!==me)&&(ne=!0):(ne=!0,Lt.__version=X.version);let je=Lt.currentProgram;ne===!0&&(je=Ys(X,B,z));let Ti=!1,Qe=!1,ls=!1;const be=je.getUniforms(),rn=Lt.uniforms;if(bt.useProgram(je.program)&&(Ti=!0,Qe=!0,ls=!0),X.id!==y&&(y=X.id,Qe=!0),Ti||S!==w){bt.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),be.setValue(I,"projectionMatrix",w.projectionMatrix),be.setValue(I,"viewMatrix",w.matrixWorldInverse);const Ke=be.map.cameraPosition;Ke!==void 0&&Ke.setValue(I,xt.setFromMatrixPosition(w.matrixWorld)),It.logarithmicDepthBuffer&&be.setValue(I,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&be.setValue(I,"isOrthographic",w.isOrthographicCamera===!0),S!==w&&(S=w,Qe=!0,ls=!0)}if(z.isSkinnedMesh){be.setOptional(I,z,"bindMatrix"),be.setOptional(I,z,"bindMatrixInverse");const We=z.skeleton;We&&(We.boneTexture===null&&We.computeBoneTexture(),be.setValue(I,"boneTexture",We.boneTexture,Gt))}z.isBatchedMesh&&(be.setOptional(I,z,"batchingTexture"),be.setValue(I,"batchingTexture",z._matricesTexture,Gt),be.setOptional(I,z,"batchingIdTexture"),be.setValue(I,"batchingIdTexture",z._indirectTexture,Gt),be.setOptional(I,z,"batchingColorTexture"),z._colorsTexture!==null&&be.setValue(I,"batchingColorTexture",z._colorsTexture,Gt));const an=V.morphAttributes;if((an.position!==void 0||an.normal!==void 0||an.color!==void 0)&&rt.update(z,V,je),(Qe||Lt.receiveShadow!==z.receiveShadow)&&(Lt.receiveShadow=z.receiveShadow,be.setValue(I,"receiveShadow",z.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(rn.envMap.value=Mt,rn.flipEnvMap.value=Mt.isCubeTexture&&Mt.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&B.environment!==null&&(rn.envMapIntensity.value=B.environmentIntensity),Qe&&(be.setValue(I,"toneMappingExposure",v.toneMappingExposure),Lt.needsLights&&xh(rn,ls),st&&X.fog===!0&&Z.refreshFogUniforms(rn,st),Z.refreshMaterialUniforms(rn,X,Y,tt,p.state.transmissionRenderTarget[w.id]),Cr.upload(I,el(Lt),rn,Gt)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(Cr.upload(I,el(Lt),rn,Gt),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&be.setValue(I,"center",z.center),be.setValue(I,"modelViewMatrix",z.modelViewMatrix),be.setValue(I,"normalMatrix",z.normalMatrix),be.setValue(I,"modelMatrix",z.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){const We=X.uniformsGroups;for(let Ke=0,Wr=We.length;Ke<Wr;Ke++){const ii=We[Ke];Wt.update(ii,je),Wt.bind(ii,je)}}return je}function xh(w,B){w.ambientLightColor.needsUpdate=B,w.lightProbe.needsUpdate=B,w.directionalLights.needsUpdate=B,w.directionalLightShadows.needsUpdate=B,w.pointLights.needsUpdate=B,w.pointLightShadows.needsUpdate=B,w.spotLights.needsUpdate=B,w.spotLightShadows.needsUpdate=B,w.rectAreaLights.needsUpdate=B,w.hemisphereLights.needsUpdate=B}function Mh(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(w,B,V){const X=Et.get(w);X.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),Et.get(w.texture).__webglTexture=B,Et.get(w.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:V,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,B){const V=Et.get(w);V.__webglFramebuffer=B,V.__useDefaultFramebuffer=B===void 0};const yh=I.createFramebuffer();this.setRenderTarget=function(w,B=0,V=0){R=w,A=B,C=V;let X=!0,z=null,st=!1,mt=!1;if(w){const Mt=Et.get(w);if(Mt.__useDefaultFramebuffer!==void 0)bt.bindFramebuffer(I.FRAMEBUFFER,null),X=!1;else if(Mt.__webglFramebuffer===void 0)Gt.setupRenderTarget(w);else if(Mt.__hasExternalTextures)Gt.rebindTextures(w,Et.get(w.texture).__webglTexture,Et.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){const Pt=w.depthTexture;if(Mt.__boundDepthTexture!==Pt){if(Pt!==null&&Et.has(Pt)&&(w.width!==Pt.image.width||w.height!==Pt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Gt.setupDepthRenderbuffer(w)}}const Ut=w.texture;(Ut.isData3DTexture||Ut.isDataArrayTexture||Ut.isCompressedArrayTexture)&&(mt=!0);const Bt=Et.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Bt[B])?z=Bt[B][V]:z=Bt[B],st=!0):w.samples>0&&Gt.useMultisampledRTT(w)===!1?z=Et.get(w).__webglMultisampledFramebuffer:Array.isArray(Bt)?z=Bt[V]:z=Bt,P.copy(w.viewport),O.copy(w.scissor),W=w.scissorTest}else P.copy(At).multiplyScalar(Y).floor(),O.copy(Ht).multiplyScalar(Y).floor(),W=se;if(V!==0&&(z=yh),bt.bindFramebuffer(I.FRAMEBUFFER,z)&&X&&bt.drawBuffers(w,z),bt.viewport(P),bt.scissor(O),bt.setScissorTest(W),st){const Mt=Et.get(w.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+B,Mt.__webglTexture,V)}else if(mt){const Mt=B;for(let Ut=0;Ut<w.textures.length;Ut++){const Bt=Et.get(w.textures[Ut]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+Ut,Bt.__webglTexture,V,Mt)}}else if(w!==null&&V!==0){const Mt=Et.get(w.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Mt.__webglTexture,V)}y=-1},this.readRenderTargetPixels=function(w,B,V,X,z,st,mt,wt=0){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Mt=Et.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&mt!==void 0&&(Mt=Mt[mt]),Mt){bt.bindFramebuffer(I.FRAMEBUFFER,Mt);try{const Ut=w.textures[wt],Bt=Ut.format,Pt=Ut.type;if(!It.textureFormatReadable(Bt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!It.textureTypeReadable(Pt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=w.width-X&&V>=0&&V<=w.height-z&&(w.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+wt),I.readPixels(B,V,X,z,Rt.convert(Bt),Rt.convert(Pt),st))}finally{const Ut=R!==null?Et.get(R).__webglFramebuffer:null;bt.bindFramebuffer(I.FRAMEBUFFER,Ut)}}},this.readRenderTargetPixelsAsync=async function(w,B,V,X,z,st,mt,wt=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Mt=Et.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&mt!==void 0&&(Mt=Mt[mt]),Mt)if(B>=0&&B<=w.width-X&&V>=0&&V<=w.height-z){bt.bindFramebuffer(I.FRAMEBUFFER,Mt);const Ut=w.textures[wt],Bt=Ut.format,Pt=Ut.type;if(!It.textureFormatReadable(Bt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!It.textureTypeReadable(Pt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Kt=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,Kt),I.bufferData(I.PIXEL_PACK_BUFFER,st.byteLength,I.STREAM_READ),w.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+wt),I.readPixels(B,V,X,z,Rt.convert(Bt),Rt.convert(Pt),0);const de=R!==null?Et.get(R).__webglFramebuffer:null;bt.bindFramebuffer(I.FRAMEBUFFER,de);const we=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await Tu(I,we,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,Kt),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,st),I.deleteBuffer(Kt),I.deleteSync(we),st}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,B=null,V=0){const X=Math.pow(2,-V),z=Math.floor(w.image.width*X),st=Math.floor(w.image.height*X),mt=B!==null?B.x:0,wt=B!==null?B.y:0;Gt.setTexture2D(w,0),I.copyTexSubImage2D(I.TEXTURE_2D,V,0,0,mt,wt,z,st),bt.unbindTexture()};const Sh=I.createFramebuffer(),bh=I.createFramebuffer();this.copyTextureToTexture=function(w,B,V=null,X=null,z=0,st=null){st===null&&(z!==0?(zs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),st=z,z=0):st=0);let mt,wt,Mt,Ut,Bt,Pt,Kt,de,we;const Me=w.isCompressedTexture?w.mipmaps[st]:w.image;if(V!==null)mt=V.max.x-V.min.x,wt=V.max.y-V.min.y,Mt=V.isBox3?V.max.z-V.min.z:1,Ut=V.min.x,Bt=V.min.y,Pt=V.isBox3?V.min.z:0;else{const an=Math.pow(2,-z);mt=Math.floor(Me.width*an),wt=Math.floor(Me.height*an),w.isDataArrayTexture?Mt=Me.depth:w.isData3DTexture?Mt=Math.floor(Me.depth*an):Mt=1,Ut=0,Bt=0,Pt=0}X!==null?(Kt=X.x,de=X.y,we=X.z):(Kt=0,de=0,we=0);const me=Rt.convert(B.format),Lt=Rt.convert(B.type);let Se;B.isData3DTexture?(Gt.setTexture3D(B,0),Se=I.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(Gt.setTexture2DArray(B,0),Se=I.TEXTURE_2D_ARRAY):(Gt.setTexture2D(B,0),Se=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,B.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,B.unpackAlignment);const ne=I.getParameter(I.UNPACK_ROW_LENGTH),je=I.getParameter(I.UNPACK_IMAGE_HEIGHT),Ti=I.getParameter(I.UNPACK_SKIP_PIXELS),Qe=I.getParameter(I.UNPACK_SKIP_ROWS),ls=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,Me.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Me.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Ut),I.pixelStorei(I.UNPACK_SKIP_ROWS,Bt),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Pt);const be=w.isDataArrayTexture||w.isData3DTexture,rn=B.isDataArrayTexture||B.isData3DTexture;if(w.isDepthTexture){const an=Et.get(w),We=Et.get(B),Ke=Et.get(an.__renderTarget),Wr=Et.get(We.__renderTarget);bt.bindFramebuffer(I.READ_FRAMEBUFFER,Ke.__webglFramebuffer),bt.bindFramebuffer(I.DRAW_FRAMEBUFFER,Wr.__webglFramebuffer);for(let ii=0;ii<Mt;ii++)be&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Et.get(w).__webglTexture,z,Pt+ii),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Et.get(B).__webglTexture,st,we+ii)),I.blitFramebuffer(Ut,Bt,mt,wt,Kt,de,mt,wt,I.DEPTH_BUFFER_BIT,I.NEAREST);bt.bindFramebuffer(I.READ_FRAMEBUFFER,null),bt.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(z!==0||w.isRenderTargetTexture||Et.has(w)){const an=Et.get(w),We=Et.get(B);bt.bindFramebuffer(I.READ_FRAMEBUFFER,Sh),bt.bindFramebuffer(I.DRAW_FRAMEBUFFER,bh);for(let Ke=0;Ke<Mt;Ke++)be?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,an.__webglTexture,z,Pt+Ke):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,an.__webglTexture,z),rn?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,We.__webglTexture,st,we+Ke):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,We.__webglTexture,st),z!==0?I.blitFramebuffer(Ut,Bt,mt,wt,Kt,de,mt,wt,I.COLOR_BUFFER_BIT,I.NEAREST):rn?I.copyTexSubImage3D(Se,st,Kt,de,we+Ke,Ut,Bt,mt,wt):I.copyTexSubImage2D(Se,st,Kt,de,Ut,Bt,mt,wt);bt.bindFramebuffer(I.READ_FRAMEBUFFER,null),bt.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else rn?w.isDataTexture||w.isData3DTexture?I.texSubImage3D(Se,st,Kt,de,we,mt,wt,Mt,me,Lt,Me.data):B.isCompressedArrayTexture?I.compressedTexSubImage3D(Se,st,Kt,de,we,mt,wt,Mt,me,Me.data):I.texSubImage3D(Se,st,Kt,de,we,mt,wt,Mt,me,Lt,Me):w.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,st,Kt,de,mt,wt,me,Lt,Me.data):w.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,st,Kt,de,Me.width,Me.height,me,Me.data):I.texSubImage2D(I.TEXTURE_2D,st,Kt,de,mt,wt,me,Lt,Me);I.pixelStorei(I.UNPACK_ROW_LENGTH,ne),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,je),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Ti),I.pixelStorei(I.UNPACK_SKIP_ROWS,Qe),I.pixelStorei(I.UNPACK_SKIP_IMAGES,ls),st===0&&B.generateMipmaps&&I.generateMipmap(Se),bt.unbindTexture()},this.initRenderTarget=function(w){Et.get(w).__webglFramebuffer===void 0&&Gt.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?Gt.setTextureCube(w,0):w.isData3DTexture?Gt.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?Gt.setTexture2DArray(w,0):Gt.setTexture2D(w,0),bt.unbindTexture()},this.resetState=function(){A=0,C=0,R=null,bt.reset(),pt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Sn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=ie._getDrawingBufferColorSpace(t),e.unpackColorSpace=ie._getUnpackColorSpace()}}const _i={minX:-23.5,maxX:23.5,minZ:-62,maxZ:62,towerZ:{outer:27,inner:39},coreZ:51},xe=s=>1.6*Math.sin(s*.075),Er=s=>s===0?1:0,hh={Marksman:{icon:"bow",label:"Marksman"},Fighter:{icon:"sword",label:"Fighter"},Mage:{icon:"staff",label:"Mage"},Tank:{icon:"shield",label:"Tank"},Assassin:{icon:"axes",label:"Assassin"},Support:{icon:"heart",label:"Support"}},Gr=[{id:"liora",name:"Liora",title:"Dawnlight Archer",role:"Marksman",difficulty:2,specialty:"Long-range burst / Siege",tagline:"Her arrows carry the first light of dawn — and the last thing her enemies ever see.",lore:"Raised in the Sky Citadel, Liora traded courtly life for the frontier, guarding the realm with a bow forged from a fallen star.",basicType:"physical",look:{skin:"#f6c9a8",hair:"#f7d36d",hairHi:"#fff1b5",primary:"#f6f0e2",secondary:"#2f5ccf",accent:"#ffd36b",dark:"#1d2c52",metal:"#efc66d",eye:"#2a83d8",glow:"#79e8ff",cape:"#2e5bd1"},base:{hp:640,hpLv:96,mp:380,mpLv:40,attack:64,attackLv:8.2,power:0,powerLv:0,armor:22,armorLv:3.2,mr:24,mrLv:2.6,attackSpeed:1.08,attackSpeedLv:.022,range:8.4,moveSpeed:7,mpRegen:2.4},rating:{damage:5,defense:2,mobility:4,difficulty:2},skills:[{name:"Piercing Radiance",icon:"arrowRight",desc:"Fires a lance of dawnlight that pierces through enemies in a line.",type:"line",cd:5.5,mana:45,range:11.5,speed:30,radius:.85,pierce:5,dmgType:"physical",base:85,growth:16,ad:.85,color:"#ffe08a",sfx:"shot"},{name:"Starlight Volley",icon:"bow",desc:"Looses a fan of five starlight arrows that slow enemies hit.",type:"fan",count:5,spread:.62,cd:7.5,mana:55,range:8.8,speed:26,radius:.65,pierce:1,dmgType:"physical",base:44,growth:8,ad:.42,slow:.22,slowDur:1.2,color:"#7de3ff",sfx:"shot"},{name:"Celestial Barrage",icon:"star",desc:"Calls down a storm of starlight arrows on a wide area for 2.3s.",type:"aoe",cd:42,mana:120,range:12,radius:5.2,delay:.55,duration:2.3,interval:.38,ticks:6,dmgType:"physical",base:66,growth:14,ad:.5,color:"#ffd86b",sfx:"barrage"}]},{id:"kael",name:"Kael",title:"Obsidian Blade",role:"Fighter",difficulty:2,specialty:"Dive / Sustained damage",tagline:"The edge of his blade is matched only by the fire in his oath.",lore:"A disgraced captain of the Iron Legion, Kael wanders the lane seeking worthy opponents and redemption in equal measure.",basicType:"physical",look:{skin:"#e9b48f",hair:"#1c1b24",hairHi:"#3b3448",primary:"#2b2d3a",secondary:"#b23434",accent:"#ffb35a",dark:"#15161f",metal:"#d9a84f",eye:"#ff8c42",glow:"#ff6a3c",cape:"#b52d2d"},base:{hp:780,hpLv:118,mp:340,mpLv:36,attack:68,attackLv:9,power:0,powerLv:0,armor:32,armorLv:4.2,mr:28,mrLv:3.2,attackSpeed:.95,attackSpeedLv:.02,range:2.5,moveSpeed:7.5,mpRegen:2.1},rating:{damage:4,defense:3,mobility:3,difficulty:2},skills:[{name:"Crescent Charge",icon:"arrowRight",desc:"Dashes forward, carving everything in his path and gaining a shield.",type:"dash",cd:7,mana:40,range:6.8,dist:6.8,speed:31,width:1.7,dmgType:"physical",base:80,growth:16,ad:.7,shieldBase:60,shieldGrowth:20,shieldAd:.35,color:"#ff7a52",sfx:"dash"},{name:"Blade Cyclone",icon:"axes",desc:"Spins his obsidian blade in a deadly circle, slowing nearby enemies.",type:"nova",cd:8,mana:50,radius:4.2,dmgType:"physical",base:72,growth:14,ad:.62,slow:.28,slowDur:1.5,color:"#ffb057",sfx:"whirl"},{name:"Heaven Splitter",icon:"boom",desc:"Leaps toward a target area and cleaves it, stunning enemies hit.",type:"aoe",cd:48,mana:110,range:8.5,radius:4.8,delay:.5,dmgType:"physical",base:210,growth:46,ad:1,stun:1.05,color:"#ff5a3c",sfx:"quake"}]},{id:"lyra",name:"Lyra",title:"Arcane Bloom",role:"Mage",difficulty:3,specialty:"Area control / Burst",tagline:"Every star she plucks from the heavens becomes a spell of impossible beauty.",lore:"Prodigy of the Astral Academy, Lyra keeps a fragment of a dying nebula in her staff and a far brighter spark in her heart.",basicType:"magic",look:{skin:"#f1c3ad",hair:"#b78be8",hairHi:"#e0c4ff",primary:"#5a3f9e",secondary:"#2a1f5e",accent:"#ff8fe1",dark:"#1d1642",metal:"#f0cc7a",eye:"#c15cff",glow:"#d58bff",cape:"#7b52d6"},base:{hp:600,hpLv:88,mp:460,mpLv:50,attack:50,attackLv:6,power:34,powerLv:8,armor:20,armorLv:3,mr:28,mrLv:3,attackSpeed:.86,attackSpeedLv:.018,range:7.2,moveSpeed:7.1,mpRegen:3},rating:{damage:5,defense:1,mobility:3,difficulty:3},skills:[{name:"Astral Spark",icon:"star",desc:"Hurls a crackling star that bursts on impact.",type:"line",cd:5.5,mana:50,range:10,speed:27,radius:.9,pierce:0,explodeRadius:2.1,dmgType:"magic",base:90,growth:20,ap:1,color:"#c08bff",sfx:"magic"},{name:"Gravity Well",icon:"target",desc:"Opens a well that drags enemies inward, slowing and damaging them.",type:"aoe",cd:10,mana:60,range:9.5,radius:4,delay:.35,duration:2.1,interval:.38,ticks:6,dmgType:"magic",base:30,growth:7,ap:.24,slow:.35,slowDur:.6,pull:1.5,color:"#9f6cff",sfx:"void"},{name:"Eclipse Meteor",icon:"boom",desc:"Summons a falling star after a brief delay, stunning all it strikes.",type:"aoe",cd:46,mana:130,range:12.5,radius:5.4,delay:1.05,dmgType:"magic",base:250,growth:60,ap:1.2,stun:1,color:"#ff7be5",sfx:"meteor"}]},{id:"thorne",name:"Thorne",title:"Iron Warden",role:"Tank",difficulty:1,specialty:"Crowd control / Frontline",tagline:"Behind his aegis, there is nothing to fear.",lore:"The last warden of the Sunken Gate, Thorne has held the line against a thousand sieges without ever taking a single step back.",basicType:"physical",look:{skin:"#d7a27f",hair:"#d9dee6",hairHi:"#ffffff",primary:"#4d6470",secondary:"#1e9c97",accent:"#ffd36b",dark:"#1a2b33",metal:"#aebbc4",eye:"#53e0d0",glow:"#6ffff0",cape:"#157f82"},base:{hp:940,hpLv:150,mp:360,mpLv:38,attack:56,attackLv:7.2,power:0,powerLv:0,armor:42,armorLv:5,mr:36,mrLv:4,attackSpeed:.8,attackSpeedLv:.018,range:2.6,moveSpeed:7,mpRegen:2.2},rating:{damage:2,defense:5,mobility:2,difficulty:1},skills:[{name:"Bulwark Charge",icon:"shield",desc:"Charges with his aegis, stunning the first enemies he crashes into.",type:"dash",cd:9,mana:45,range:6.2,dist:6.2,speed:27,width:2,dmgType:"magic",base:62,growth:12,ad:.5,stun:.8,shieldBase:100,shieldGrowth:34,shieldHpPct:.05,color:"#54e0d0",sfx:"dash"},{name:"Aegis Pulse",icon:"shield",desc:"Releases a shockwave of iron light, slowing foes and shielding himself.",type:"nova",cd:10,mana:55,radius:4.2,dmgType:"magic",base:48,growth:9,ad:.35,slow:.32,slowDur:1.6,shieldBase:120,shieldGrowth:36,shieldHpPct:.05,shieldAd:.2,color:"#6ff7e6",sfx:"pulse"},{name:"Titan's Wrath",icon:"boom",desc:"Slams the earth after a short wind-up, stunning everyone nearby.",type:"aoe",cd:50,mana:120,range:0,radius:5.6,delay:.55,dmgType:"magic",base:175,growth:38,ad:.8,stun:1.3,color:"#ffe08a",sfx:"quake"}]},{id:"nyx",name:"Nyx",title:"Shadow Fang",role:"Assassin",difficulty:3,specialty:"Burst / Execution",tagline:"You will not hear the blade. You will only feel the silence.",lore:"A phantom of the Umbral Court, Nyx slips between shadows to collect debts that are always paid in full.",basicType:"physical",look:{skin:"#b9a7c9",hair:"#231b35",hairHi:"#5b3a8c",primary:"#2a2140",secondary:"#6f2a8f",accent:"#ff5fb8",dark:"#120e1e",metal:"#9aa0b8",eye:"#ff4fa3",glow:"#ff4fa3",cape:"#3b1c5c"},base:{hp:660,hpLv:102,mp:340,mpLv:36,attack:74,attackLv:9.6,power:0,powerLv:0,armor:25,armorLv:3.4,mr:24,mrLv:2.8,attackSpeed:1.22,attackSpeedLv:.025,range:2.45,moveSpeed:7.9,mpRegen:2.2},rating:{damage:5,defense:2,mobility:4,difficulty:3},skills:[{name:"Shadow Step",icon:"arrowRight",desc:"Blinks through the shadows, cutting every enemy along her path.",type:"dash",cd:5.5,mana:35,range:7.4,dist:7.4,speed:43,width:1.5,dmgType:"physical",base:90,growth:19,ad:.8,color:"#ff69c7",sfx:"blink"},{name:"Fan of Knives",icon:"axes",desc:"Throws a fan of shadow daggers that slow enemies hit.",type:"fan",count:5,spread:.8,cd:6.5,mana:45,range:7.6,speed:31,radius:.6,pierce:1,dmgType:"physical",base:44,growth:9,ad:.4,slow:.22,slowDur:1,color:"#d17bff",sfx:"blades"},{name:"Death Blossom",icon:"boom",desc:"Unleashes a storm of blades that deals bonus damage to wounded foes.",type:"nova",cd:38,mana:100,radius:4.7,dmgType:"physical",base:165,growth:35,ad:.9,execute:.25,slow:.3,slowDur:1.5,color:"#ff4fa3",sfx:"blades"}]},{id:"seraphine",name:"Seraphine",title:"Celestial Muse",role:"Support",difficulty:2,specialty:"Healing / Teamfight",tagline:"Hope is a song — and she knows every word.",lore:"A wandering songstress blessed by the dawn, Seraphine mends wounds with her hymns and turns the tide with a single radiant verse.",basicType:"magic",look:{skin:"#f8d2bd",hair:"#ff9ebf",hairHi:"#ffd4e4",primary:"#fff5f2",secondary:"#e3648f",accent:"#ffd98a",dark:"#3b2647",metal:"#f6d27c",eye:"#ff6f9f",glow:"#ffe6a3",cape:"#ffd5e2"},base:{hp:690,hpLv:105,mp:450,mpLv:48,attack:48,attackLv:5.8,power:28,powerLv:6.8,armor:24,armorLv:3.4,mr:30,mrLv:3.4,attackSpeed:.9,attackSpeedLv:.018,range:6.9,moveSpeed:7.2,mpRegen:3.1},rating:{damage:3,defense:3,mobility:3,difficulty:2},skills:[{name:"Radiant Chord",icon:"star",desc:"Sings a piercing note of light that strikes every enemy in its path.",type:"line",cd:5.5,mana:45,range:9.5,speed:25,radius:.95,pierce:2,dmgType:"magic",base:74,growth:15,ap:.62,color:"#ffe28f",sfx:"chime"},{name:"Guiding Light",icon:"heart",desc:"Heals herself and nearby allies, granting a shield and a burst of speed.",type:"heal",cd:10,mana:60,radius:6.2,healBase:85,healGrowth:20,healAp:.65,healHpPct:.03,shieldBase:45,shieldGrowth:14,shieldAp:.3,speedBoost:.28,speedBoostDur:2,color:"#8fffe4",sfx:"heal"},{name:"Seraphic Hymn",icon:"wing",desc:"Calls down a hymn of judgement that stuns enemies and heals allies in the area.",type:"aoe",cd:55,mana:130,range:10,radius:6,delay:.75,dmgType:"magic",base:155,growth:33,ap:.8,stun:1,allyHealBase:110,allyHealGrowth:24,healAp:.5,color:"#ffe9a8",sfx:"hymn"}]}],ti=Object.fromEntries(Gr.map(s=>[s.id,s])),wg=[{id:"swift_boots",name:"Swift Boots",icon:"wing",cost:420,color:"#6fe3ff",stats:{moveSpeedPct:.08,attackSpeed:.1},desc:"+8% Move Speed · +10% Attack Speed"},{id:"bloodlust_axe",name:"Bloodlust Axe",icon:"axes",cost:640,color:"#ff6a5a",stats:{attack:34,lifesteal:.08},desc:"+34 Attack · +8% Lifesteal"},{id:"arcane_staff",name:"Arcane Staff",icon:"staff",cost:650,color:"#b58bff",stats:{power:55,cdr:.1},desc:"+55 Magic Power · +10% Cooldown Reduction"},{id:"ogre_armor",name:"Ogre Armor",icon:"shield",cost:620,color:"#7fd3a1",stats:{maxHp:320,armor:32},desc:"+320 Health · +32 Physical Defense"},{id:"oracle_cloak",name:"Oracle Cloak",icon:"heart",cost:600,color:"#ff9fc9",stats:{maxHp:240,mr:32},desc:"+240 Health · +32 Magic Defense"},{id:"wind_chaser",name:"Wind Chaser",icon:"bow",cost:720,color:"#ffe08a",stats:{attack:16,attackSpeed:.22,moveSpeedPct:.05},desc:"+16 Attack · +22% Attack Speed · +5% Move Speed"},{id:"crystal_tome",name:"Crystal Tome",icon:"book",cost:820,color:"#7cb8ff",stats:{power:85,cdr:.1,maxMp:150},desc:"+85 Magic Power · +10% CDR · +150 Mana"},{id:"titan_plate",name:"Titan Plate",icon:"shield",cost:840,color:"#a9c7ff",stats:{maxHp:620,armor:26},desc:"+620 Health · +26 Physical Defense"},{id:"vampire_scythe",name:"Vampire Scythe",icon:"axes",cost:800,color:"#ff77a8",stats:{attack:46,lifesteal:.14},desc:"+46 Attack · +14% Lifesteal"},{id:"immortal_blade",name:"Immortal Blade",icon:"sword",cost:980,color:"#ffd36b",stats:{attack:65,armor:18},desc:"+65 Attack · +18 Physical Defense"}];Object.fromEntries(wg.map(s=>[s.id,s]));const Tg=[{name:"Kael",rank:"Mythic · IV",hero:"kael",status:"In lobby"},{name:"LunaVale",rank:"Legend · II",hero:"lyra",status:"In match"},{name:"IronWard",rank:"Mythic · V",hero:"thorne",status:"In lobby"}],Fr=["Last-hitting minions grants bonus gold. Every coin counts!","Your Ultimate unlocks at level 4. Save it for the right moment.","Towers prioritize minions. Push with your wave before diving.","Red buff increases damage; blue buff grants cooldown reduction and mana.","Buy items any time from the Shop — power up before the next fight.","Hold Tab to inspect the scoreboard and enemy items.","Don't fight alone under an enemy tower. Wait for your minions."],xs={name:"Regen",cd:45,duration:4,healPct:.28,speedBoost:.18};function mc(s){return 100+(s-1)*35}function Ag(s){return Math.min(21,5.5+s*1.05)}const gc={coin:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5.5"/><path d="M12 8.2v7.6M9.7 10.2h4.6M9.7 13.8h4.6"/>',gem:'<path d="M6 4h12l4 5.5L12 21 2 9.5 6 4Z"/><path d="M2 9.5h20M9 4l-2 5.5L12 21l5-11.5L15 4"/>',ticket:'<path d="M3 8a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v1.6a2.4 2.4 0 0 0 0 4.8V16a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-1.6a2.4 2.4 0 0 0 0-4.8V8Z"/><path d="M14 6v12" stroke-dasharray="2 3"/>',plus:'<path d="M12 5v14M5 12h14"/>',gear:'<circle cx="12" cy="12" r="3.2"/><path d="M19.4 15a1.7 1.7 0 0 0 .34 1.87l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.7 1.7 0 0 0-1.87-.34 1.7 1.7 0 0 0-1.03 1.56V21a2 2 0 1 1-4 0v-.09A1.7 1.7 0 0 0 8.9 19.3a1.7 1.7 0 0 0-1.87.34l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.7 1.7 0 0 0 4.7 15a1.7 1.7 0 0 0-1.56-1.03H3a2 2 0 1 1 0-4h.09A1.7 1.7 0 0 0 4.7 8.9a1.7 1.7 0 0 0-.34-1.87l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.7 1.7 0 0 0 9 4.6a1.7 1.7 0 0 0 1.03-1.56V3a2 2 0 1 1 4 0v.09A1.7 1.7 0 0 0 15 4.7a1.7 1.7 0 0 0 1.87-.34l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.7 1.7 0 0 0 19.4 9v.01a1.7 1.7 0 0 0 1.56 1.02H21a2 2 0 1 1 0 4h-.09a1.7 1.7 0 0 0-1.51 1Z"/>',sound:'<path d="M11 5 6 9H3v6h3l5 4V5Z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13"/>',mute:'<path d="M11 5 6 9H3v6h3l5 4V5Z"/><path d="m16 9 5 6M21 9l-5 6"/>',shop:'<path d="M4 9h16l-1.2 11H5.2L4 9Z"/><path d="M8 9V7a4 4 0 0 1 8 0v2"/><path d="M9 13h6"/>',calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/><path d="m9 15 2 2 4-4"/>',users:'<circle cx="9" cy="8" r="3.4"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><path d="M16 5.2a3.3 3.3 0 0 1 0 6.4M17.5 14.2A5.6 5.6 0 0 1 21.5 20"/>',book:'<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16H6.5A2.5 2.5 0 0 0 4 21.5v-16Z"/><path d="M4 19a2.5 2.5 0 0 1 2.5-2.5H20"/><path d="M8 7.5h8M8 11h5"/>',chest:'<path d="M3 10a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3v9H3v-9Z"/><path d="M3 10h18M10 13h4v3h-4z"/><path d="M5 7V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v2"/>',sword:'<path d="M14.5 4H20v5.5L9.5 20 4 14.5 14.5 4Z"/><path d="m6 12 6 6M4 20l3-3M13 7l4 4"/>',shield:'<path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6l-8-3Z"/><path d="m9 12 2.2 2.2L15.5 10"/>',bow:'<path d="M5 19C15 19 19 15 19 5"/><path d="M5 19 19 5"/><path d="m15 5 4 0 0 4"/><path d="m5 15 4 4"/>',staff:'<path d="M5 21 15 9"/><circle cx="17" cy="7" r="3"/><path d="M17 1v1.5M23 7h-1.5M21.2 2.8l-1 1M12.8 2.8l1 1"/>',star:'<path d="m12 2.5 2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.1 1.2-6.5L2.5 9.4l6.6-.9 2.9-6Z"/>',fire:'<path d="M12 22c4 0 7-2.8 7-6.8 0-3.2-2-5.6-4.2-7.4-.4 1.4-1.3 2.5-2.6 3.2.2-3.4-1.2-7-4.2-9 .2 3.4-3 5.8-3 10.2C5 19 8 22 12 22Z"/><path d="M12 18.5c1.6 0 2.7-1.1 2.7-2.6 0-1.3-.9-2.2-1.7-3-.1.8-.7 1.3-1.3 1.7-.6.4-.9.9-.9 1.6 0 1.3.8 2.3 1.2 2.3Z"/>',bolt:'<path d="M13 2 4.5 13.5H11L9.5 22 19 10h-6.5L13 2Z"/>',heart:'<path d="M12 20.5S3 15 3 8.8A4.8 4.8 0 0 1 12 6a4.8 4.8 0 0 1 9 2.8c0 6.2-9 11.7-9 11.7Z"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/>',skull:'<path d="M5 11a7 7 0 1 1 14 0c0 2.2-1 3.6-2.4 4.7V19a2 2 0 0 1-2 2h-5.2a2 2 0 0 1-2-2v-3.3C6 14.6 5 13.2 5 11Z"/><circle cx="9.2" cy="11.2" r="1.5"/><circle cx="14.8" cy="11.2" r="1.5"/><path d="M10.5 17.5v2M13.5 17.5v2"/>',flag:'<path d="M5 21V4M5 4h12l-2 4 2 4H5"/>',arrowRight:'<path d="M5 12h14M13 6l6 6-6 6"/>',arrowLeft:'<path d="M19 12H5M11 6l-6 6 6 6"/>',pause:'<path d="M8 5v14M16 5v14"/>',play:'<path d="M7 4.5 20 12 7 19.5v-15Z"/>',bag:'<path d="M5 8h14l1.5 12h-17L5 8Z"/><path d="M8.5 8V6a3.5 3.5 0 0 1 7 0v2"/>',crown:'<path d="m3 8 4.5 4L12 4l4.5 8L21 8l-2 11H5L3 8Z"/><path d="M5 19h14"/>',mail:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',check:'<path d="m4.5 12.5 5 5 10-11"/>',lock:'<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/><circle cx="12" cy="15.5" r="1.4"/>',heal:'<path d="M9 3h6v6h6v6h-6v6H9v-6H3V9h6V3Z"/>',target:'<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3"/><path d="M12 1.5v4M12 18.5v4M1.5 12h4M18.5 12h4"/>',map:'<path d="m3 6 6-2 6 2 6-2v14l-6 2-6-2-6 2V6Z"/><path d="M9 4v14M15 6v14"/>',revive:'<path d="M20 11A8 8 0 1 0 5.2 16.7"/><path d="M20 4v7h-7"/><path d="M12 8v8M8 12h8"/>',gem2:'<path d="m12 2 7 6-7 14L5 8l7-6Z"/><path d="M5 8h14M12 2v20"/>',wing:'<path d="M3 19C5 10 11 5 21 4c-2 4-4 6-7 8 2 0 4-.5 6-1-2 3.5-5 5.5-9 6.5-2.5.6-5 .3-8 .5Z"/>',axes:'<path d="M4 20 14 10M14 20 4 10"/><path d="M11 7c1.8-2.2 5-3 8-2l-2 5-5 1M13 17c1.8 2.2 5 3 8 2l-2-5-5-1"/>',boom:'<path d="m12 2 1.8 6.2L20 6l-3.4 5.2L22 14l-6.2 1.8L18 21l-6-3.4L7 21l2.2-5.2L3 14l5.4-2.8L5 6l6.2 2.2L12 2Z"/>'};function Fn(s,t=""){const e=gc[s]||gc.star,n=["star","fire","bolt","heart","crown","play","gem2"].includes(s);return`<svg class="ic ${t}" viewBox="0 0 24 24" fill="${n?"currentColor":"none"}" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${e}</svg>`}function _c(){return`<svg class="crest-svg" viewBox="0 0 120 110" aria-hidden="true">
    <defs>
      <linearGradient id="cg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff3c4"/><stop offset=".45" stop-color="#f2c45b"/><stop offset="1" stop-color="#9c6a1d"/></linearGradient>
      <linearGradient id="cb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7fe8ff"/><stop offset="1" stop-color="#1e6bff"/></linearGradient>
    </defs>
    <path d="M60 4 108 20v34c0 27-19 43-48 52C31 97 12 81 12 54V20L60 4Z" fill="#071524" stroke="url(#cg)" stroke-width="3.5"/>
    <path d="M60 14 98 27v27c0 21-14 34-38 42-24-8-38-21-38-42V27L60 14Z" fill="none" stroke="#f2c45b" stroke-opacity=".4" stroke-width="1.4"/>
    <path d="M60 26 75 48 64 48 60 82 56 48 45 48 60 26Z" fill="url(#cb)" stroke="#fff4cc" stroke-width="1.6"/>
    <path d="M36 42c8 4 14 4 20 0M84 42c-8 4-14 4-20 0" fill="none" stroke="url(#cg)" stroke-width="3" stroke-linecap="round"/>
    <circle cx="60" cy="20" r="3.2" fill="#ffe7a3"/>
  </svg>`}const vc=new Map;function Tn(s,t){let e=vc.get(s);return e||(e=t(),vc.set(s,e)),e}const ve=(s=1,t=12,e=8)=>Tn(`s${s}_${t}_${e}`,()=>new vn(s,t,e)),Jt=(s,t,e)=>Tn(`b${s}_${t}_${e}`,()=>new Te(s,t,e)),Nn=(s,t,e=6)=>Tn(`c${s}_${t}_${e}`,()=>new Ho(s,t,4,e)),Qt=(s,t,e,n=10)=>Tn(`cy${s}_${t}_${e}_${n}`,()=>new zt(s,t,e,n)),ye=(s,t,e=8)=>Tn(`co${s}_${t}_${e}`,()=>new Ie(s,t,e)),te=(s,t,e=6,n=Math.PI*2)=>Tn(`t${s}_${t}_${e}_${n.toFixed(2)}`,()=>new Je(s,t,e,24,n)),Re=s=>Tn(`o${s}`,()=>new fn(s,0)),fi=s=>Tn(`d${s}`,()=>new kr(s,0));function Ct(s,t={}){return new Ce({color:s,roughness:t.roughness??.62,metalness:t.metalness??.12,emissive:t.emissive??0,emissiveIntensity:t.emissiveIntensity??1,transparent:!!t.transparent,opacity:t.opacity??1,flatShading:!!t.flat,side:t.side??zn,depthWrite:t.depthWrite??!0})}function Oe(s,t={}){return new as({color:s,transparent:t.transparent??!0,opacity:t.opacity??1,blending:t.additive?nn:vi,depthWrite:t.depthWrite??!1,side:t.side??ze,fog:t.fog??!1})}function F(s,t,e,n=[0,0,0],i=[0,0,0],r=[1,1,1],o=!0){const a=new oe(t,e);return a.position.set(n[0],n[1],n[2]),a.rotation.set(i[0],i[1],i[2]),typeof r=="number"?a.scale.setScalar(r):a.scale.set(r[0],r[1],r[2]),a.castShadow=o,s.add(a),a}function pi(s){s.traverse?.(t=>{if(t.isMesh||t.isSprite){const e=Array.isArray(t.material)?t.material:[t.material];for(const n of e)n&&!n.userData?.shared&&n.dispose?.()}})}function $o(s,t={}){const n=(ti[s]||ti.liora).look,i=!!t.lobby,r=new Ot,o=new Ot;r.add(o);const a={skin:Ct(n.skin,{roughness:.72}),hair:Ct(n.hair,{roughness:.5}),hairHi:Ct(n.hairHi,{roughness:.45}),primary:Ct(n.primary,{roughness:.5,metalness:.12}),secondary:Ct(n.secondary,{roughness:.55,metalness:.15}),accent:Ct(n.accent,{roughness:.3,metalness:.6,emissive:n.accent,emissiveIntensity:.18}),metal:Ct(n.metal,{roughness:.28,metalness:.82}),dark:Ct(n.dark,{roughness:.5,metalness:.25}),glow:Ct(n.glow,{roughness:.25,emissive:n.glow,emissiveIntensity:1.8,color:n.glow}),eye:Ct(n.eye,{roughness:.3,emissive:n.eye,emissiveIntensity:.65,color:n.eye}),cape:Ct(n.cape,{roughness:.82,side:ze}),white:Ct("#fff8ea",{roughness:.55}),black:Ct("#0d0d15",{roughness:.35})},l=Object.values(a).map(M=>({mat:M,emissive:M.emissive.clone(),intensity:M.emissiveIntensity})),c=new Ot;c.position.set(-.155,.82,0),o.add(c);const u=new Ot;u.position.set(.155,.82,0),o.add(u);for(const[M,v]of[[c,-1],[u,1]])F(M,Nn(.12,.36,7),a.dark,[0,-.28,0],[0,0,0],[1,1,1]),F(M,Jt(.22,.26,.32),a.primary,[0,-.67,.035]),F(M,Jt(.23,.085,.36),a.metal,[0,-.79,.055]),F(M,Jt(.24,.05,.26),a.accent,[0,-.5,.03]),v>0&&F(M,Jt(.1,.22,.06),a.metal,[.1,-.34,.08]);const h=new Ot;h.position.set(0,.82,0),o.add(h),F(h,Nn(.265,.3,9),a.primary,[0,.27,0],[0,0,0],[1.12,1,.8]),F(h,Qt(.25,.23,.16,10),a.dark,[0,.03,0],[0,0,0],[1.05,1,.78]),F(h,te(.245,.05,6),a.accent,[0,.1,0],[Math.PI/2,0,0],[1.06,.82,1]),F(h,Jt(.17,.18,.07),a.metal,[0,.32,.22]),F(h,Re(.09),a.glow,[0,.32,.265]),F(h,Qt(.095,.115,.15,8),a.skin,[0,.64,0]);for(const M of[-1,1]){const v=F(h,ve(.2,9,7),a.accent,[M*.38,.49,0],[0,0,0],[1.15,.8,1]);M===1&&(v.scale.x*=-1),F(h,ye(.11,.24,6),a.metal,[M*.47,.58,0],[0,0,-M*.45])}const d=new Ot;d.position.set(-.41,.47,0),h.add(d);const m=new Ot;m.position.set(.41,.47,0),h.add(m);for(const M of[d,m])F(M,Nn(.1,.2,7),a.skin,[0,-.17,0]),F(M,Nn(.105,.2,7),a.secondary,[0,-.42,0]),F(M,te(.115,.035,6),a.metal,[0,-.3,0],[Math.PI/2,0,0]),F(M,ve(.105,8,6),a.dark,[0,-.6,.01],[0,0,0],[1,1.05,1]);const g=new Ot;g.position.set(0,.8,0),h.add(g),F(g,ve(.26,14,10),a.skin,[0,.12,0],[0,0,0],[.96,1.04,.95]);for(const M of[-1,1])F(g,ve(.05,8,6),a.eye,[M*.102,.125,.225],[0,0,0],[.85,1.25,.5]),F(g,ve(.016,6,5),a.white,[M*.088,.155,.252]),F(g,Jt(.095,.022,.02),a.hair,[M*.105,.215,.23],[0,0,M*.15]);F(g,Jt(.05,.02,.02),Ct("#b75b63",{roughness:.7}),[0,.01,.245]),F(g,ve(.292,14,10),a.hair,[0,.185,-.062],[0,0,0],[1.03,1,1]);for(const[M,v,T]of[[-.15,.35,.85],[.15,-.35,.85],[-.02,.08,1.05],[.07,-.2,.9]])F(g,ye(.105*T,.26,6),a.hair,[M,.285,.205],[.55,0,v]);F(g,ve(.09,8,6),a.hairHi,[-.13,.38,.08],[0,0,0],[1.2,.55,1.2]);for(const M of[-1,1])F(g,Nn(.085,.3,6),a.hair,[M*.255,.02,-.01],[.08,0,M*.12]);const _=new Ot;_.position.set(0,.55,-.21),h.add(_),F(_,Jt(.62,.9,.045),a.cape,[0,-.45,0]),F(_,Jt(.66,.06,.06),a.metal,[0,-.02,.01]);const f={rig:o,torso:h,head:g,armL:d,armR:m,legL:c,legR:u,capePivot:_,armBaseL:{x:0,z:.16,y:0},armBaseR:{x:0,z:-.16,y:0},hairTails:[],orbiters:[],wings:null,halo:null,weapon:null},p=f.hairTails;let b="slash";if(s==="liora"){_.visible=!1;const M=a.accent;F(h,Qt(.21,.36,.34,9),a.white,[0,-.1,0],[0,0,0],[1.15,1,.9]),F(h,Qt(.37,.4,.07,9),M,[0,-.26,0],[0,0,0],[1.15,1,.9]),F(h,ye(.17,.34,4),a.secondary,[0,-.12,.24],[.08,0,0],[1,1,.35]),F(h,ye(.17,.34,4),a.secondary,[0,-.12,-.24],[-.08,0,0],[1,1,.35]),F(h,ve(.17,8,6),a.primary,[-.36,.48,0],[0,0,0],[.95,.72,1]),F(h,ve(.17,8,6),a.primary,[.36,.48,0],[0,0,0],[.95,.72,1]);for(const A of[-1,1]){const C=new Ot;C.position.set(A*.27,.3,-.1),g.add(C),F(C,ve(.13,8,6),a.hairHi,[A*.07,.03,0],[0,0,0],[1,1.1,1]),F(C,te(.105,.032,6),a.accent,[A*.11,.02,0],[Math.PI/2,0,.3*A]);for(let R=0;R<5;R++){const y=.15-R*.012;F(C,ve(y,9,7),R<2?a.hair:a.hairHi,[A*(.16+Math.sin(R*.9)*.07),-.2-R*.27,-.02-R*.035],[0,0,0],[.9,1.35,.9])}F(C,ye(.12,.34,6),a.hair,[A*.2,-1.62,-.2],[.1,0,.1*A]),p.push({group:C,baseX:.06,baseZ:A*.12,phase:A*1.3})}F(g,Re(.07),a.glow,[-.22,.33,.13]);const v=new Ot;v.position.set(0,-.58,.06),d.add(v),F(v,te(.68,.045,7,Math.PI*1.25),a.metal,[0,0,0],[0,0,-Math.PI*.625]),F(v,te(.64,.02,6,Math.PI*1.15),a.glow,[0,0,.02],[0,0,-Math.PI*.575]);const T=Ct("#e9fbff",{emissive:"#9fefff",emissiveIntensity:1.2,roughness:.2});F(v,Qt(.012,.012,1.27,5),T,[-.26,0,0]),F(v,Re(.11),a.glow,[.68,0,0],[0,0,0],[1,1.4,.6]),f.bow=v,f.bowString=T,f.weapon=v,f.armBaseL={x:i?-1.05:-1.12,z:.34,y:0},f.armBaseR={x:-.18,z:-.3,y:0},b="bow"}if(s==="kael"){for(const[T,A,C,R]of[[-.15,.2,.5,.36],[.02,0,.05,.44],[.16,-.2,-.45,.38],[-.05,.4,.15,.32],[.1,-.4,-.1,.34]])F(g,ye(.115,R,5),a.hair,[T,.42,-.02],[.12,A,C]);F(g,ve(.294,12,8),a.hair,[0,.2,-.07],[0,0,0],[1.03,.95,1]),F(h,te(.22,.085,7),a.secondary,[0,.58,.01],[Math.PI/2,0,0],[1.05,.9,1]);const M=new Ot;M.position.set(-.18,.58,-.17),h.add(M),F(M,Jt(.17,.72,.045),a.secondary,[0,-.34,0],[.15,0,.12]),F(M,Jt(.17,.52,.045),a.cape,[.17,-.25,-.03],[.1,0,-.18]),p.push({group:M,baseX:.22,baseZ:.04,phase:.7}),F(_,Jt(.72,.98,.05),a.primary,[0,-.5,0]),F(_,Jt(.75,.08,.07),a.secondary,[0,-.04,0]),F(_,Jt(.08,.9,.06),a.accent,[-.3,-.52,.02]),F(_,Jt(.08,.9,.06),a.accent,[.3,-.52,.02]),F(h,ve(.25,8,6),a.dark,[-.42,.5,0],[0,0,0],[1.15,.9,1.1]),F(h,ye(.12,.3,5),a.accent,[-.56,.6,0],[0,0,.85]),F(h,te(.2,.035,6),a.accent,[-.42,.5,0],[0,0,Math.PI/2],[1.1,1,1]);const v=new Ot;v.position.set(0,-.6,.04),m.add(v),F(v,Qt(.04,.045,.36,7),a.dark,[0,-.02,0]),F(v,Jt(.46,.085,.11),a.metal,[0,-.22,0]),F(v,Re(.075),a.glow,[0,-.34,0]),F(v,Jt(.25,1.38,.075),Ct("#3a3d4c",{roughness:.32,metalness:.7}),[0,-1.02,0],[0,0,0],[1,1,.55]),F(v,Jt(.075,1.42,.1),a.glow,[.085,-1.04,0]),F(v,ye(.125,.32,4),Ct("#5b6070",{roughness:.3,metalness:.7}),[0,-1.82,0],[0,Math.PI/4,0],[1.1,1,.55]),f.weapon=v,f.armBaseL={x:-.05,z:.22,y:0},f.armBaseR={x:i?-.62:-.25,z:-.26,y:0},i&&(v.rotation.set(-.35,0,.3),f.armBaseR={x:-2.35,z:-.42,y:.15},v.rotation.set(.55,0,.42)),b="sword"}if(s==="lyra"){_.visible=!1;const M=new Ot;M.position.set(0,.36,-.02),M.rotation.x=-.12,g.add(M),F(M,Qt(.56,.6,.055,16),a.secondary,[0,.01,0]),F(M,Qt(.31,.36,.07,14),a.accent,[0,.06,0]),F(M,ye(.3,.72,12),a.primary,[.1,.42,-.05],[.08,0,-.22]),F(M,te(.19,.025,5),a.glow,[.24,.6,-.1],[.2,0,-.55]),F(M,Re(.085),a.glow,[-.24,.15,.14]),F(M,Re(.06),a.glow,[.31,.1,.2]);for(const T of[-1,1]){const A=new Ot;A.position.set(T*.25,.08,-.06),g.add(A);for(let C=0;C<4;C++)F(A,Nn(.09-C*.008,.3,7),C===0?a.hair:a.hairHi,[T*(.04+C*.035),-.16-C*.26,-.05-C*.04],[.1,0,T*.15]);p.push({group:A,baseX:.05,baseZ:T*.06,phase:T*.9})}F(h,Qt(.26,.52,.78,12),a.primary,[0,-.36,0],[0,0,0],[1,1,.82]),F(h,Qt(.27,.5,.75,12),a.secondary,[0,-.33,.02],[0,0,0],[.82,1,.88]),F(h,te(.36,.035,6),a.accent,[0,-.57,0],[Math.PI/2,0,0],[1.05,.86,1]),F(h,Re(.12),a.accent,[0,.16,.24]),F(h,Re(.07),a.glow,[0,.16,.32]);for(const T of[-1,1])F(h,ve(.17,8,6),a.accent,[T*.38,.5,0],[0,0,0],[1.05,.8,1]);const v=new Ot;v.position.set(0,-.58,.06),m.add(v),F(v,Qt(.036,.044,1.9,7),a.metal,[0,.3,0]),F(v,te(.16,.035,6),a.accent,[0,1.32,0],[0,0,0]),F(v,Re(.17),a.glow,[0,1.32,0],[0,0,0],[1,1.15,1]),F(v,ye(.09,.22,6),a.accent,[0,1.58,0]),F(v,te(.08,.025,5),a.glow,[0,-.64,0],[Math.PI/2,0,0]),f.weapon=v,f.armBaseL={x:-.2,z:.32,y:.1},f.armBaseR={x:-.45,z:-.28,y:0};for(let T=0;T<3;T++){const A=F(h,Re(.075+T*.012),T===1?a.accent:a.glow,[.7,.3,0],[0,0,0],[1,1,1],!1);f.orbiters.push({mesh:A,radius:.68+T*.1,speed:.9+T*.25,phase:T*2.1,y:.35+T*.18})}b="staff"}if(s==="thorne"){F(g,ve(.3,12,8),a.metal,[0,.25,-.07],[0,0,0],[1.02,.86,1]);for(let T=-1;T<=1;T++)F(g,ye(.085,.26,5),a.hairHi,[T*.12,.42,.06],[.1,0,-T*.25]);F(g,Jt(.5,.12,.14),a.accent,[0,.24,.16]),F(h,Jt(.6,.42,.12),a.primary,[0,.3,.19]),F(h,Jt(.68,.2,.5),a.metal,[0,.46,0]),F(h,te(.32,.055,6),a.accent,[0,.55,0],[.25,0,0],[1.06,.82,1]),F(h,ve(.13,8,6),a.glow,[0,.3,.27]);for(const T of[-1,1])F(h,ve(.29,9,7),a.metal,[T*.47,.5,0],[0,0,0],[1.15,.86,1.18]),F(h,te(.24,.045,6),a.accent,[T*.5,.48,0],[0,0,Math.PI/2],[1.1,1,1]),F(h,ye(.11,.3,5),a.accent,[T*.62,.66,0],[0,0,-T*.65]),F(h,Jt(.26,.38,.1),a.primary,[T*.27,-.12,.16],[.08,0,T*.08]),F(h,Jt(.26,.4,.1),a.primary,[T*.27,-.12,-.16],[-.08,0,T*.08]),F(h,Jt(.28,.06,.11),a.accent,[T*.28,-.3,.17],[.08,0,T*.08]);F(_,Jt(.86,1.05,.05),a.cape,[0,-.53,0]);const M=new Ot;M.position.set(-.08,-.42,.2),M.rotation.y=-.12,d.add(M),F(M,Qt(.64,.64,.11,14),a.metal,[0,0,0],[Math.PI/2,0,0]),F(M,te(.58,.055,7),a.accent,[0,0,.06]),F(M,te(.28,.085,7),a.primary,[0,0,.075]),F(M,Re(.19),a.glow,[0,0,.1],[0,0,0],[1,1.25,.5]),f.shield=M;const v=new Ot;v.position.set(0,-.6,.04),m.add(v),F(v,Qt(.05,.06,1.5,8),a.dark,[0,-.5,0]),F(v,te(.075,.03,5),a.accent,[0,-.18,0],[Math.PI/2,0,0]),F(v,Jt(.62,.42,.44),a.metal,[0,-1.22,0]),F(v,Jt(.68,.12,.5),a.accent,[0,-1.22,0]),F(v,ye(.16,.28,4),a.accent,[0,-1.56,0],[0,Math.PI/4,0],[1.4,1,1]),f.weapon=v,f.armBaseL={x:i?-.75:-.8,z:.38,y:-.1},f.armBaseR={x:-.1,z:-.3,y:0},i&&(f.armBaseR={x:-.35,z:-.4,y:0}),b="maul"}if(s==="nyx"){F(g,ve(.34,12,8),a.dark,[0,.23,-.09],[0,0,0],[1.02,1.08,1.02]),F(g,ye(.24,.44,7),a.dark,[.02,.5,-.14],[-.45,0,.05]),F(g,Jt(.38,.17,.12),a.secondary,[0,.005,.205],[.08,0,0]),F(g,Jt(.43,.05,.15),a.accent,[0,.07,.22]);for(const v of[-1,1])F(g,ye(.075,.36,5),a.dark,[v*.3,.26,-.1],[0,0,-v*.55]);F(h,Jt(.42,.3,.08),a.secondary,[0,.27,.2]),F(h,te(.23,.06,6),a.secondary,[0,.57,.01],[Math.PI/2,0,0]);const M=new Ot;M.position.set(.12,.57,-.18),h.add(M),F(M,Jt(.15,.8,.04),a.secondary,[-.12,-.38,0],[.22,0,.2]),F(M,Jt(.13,.6,.04),a.accent,[.1,-.28,-.04],[.15,0,-.28]),p.push({group:M,baseX:.15,baseZ:.04,phase:1.9}),F(_,Jt(.44,.62,.04),a.cape,[0,-.32,0]);for(const v of[-1,1])F(h,ve(.19,8,6),a.dark,[v*.4,.5,0],[0,0,0],[1.1,.8,1]);for(const[v,T]of[[d,-1],[m,1]]){const A=new Ot;A.position.set(0,-.6,.03),A.rotation.x=-.35,v.add(A),F(A,Qt(.035,.04,.25,6),a.primary,[0,0,0]),F(A,Jt(.2,.055,.07),a.accent,[0,.15,0]),F(A,ye(.085,.6,4),a.metal,[0,.47,.02],[.2,Math.PI/4,0],[1,1,.42]),F(A,ye(.045,.6,4),a.glow,[0,.47,.04],[.2,Math.PI/4,0],[1,1,.5],!1),T===1?f.weapon=A:f.offWeapon=A}f.armBaseL={x:-.32,z:.36,y:.25},f.armBaseR={x:-.32,z:-.36,y:-.25},f.rigBaseY=-.05,b="daggers"}if(s==="seraphine"){_.visible=!1,F(h,Qt(.23,.5,.62,12),a.primary,[0,-.27,0],[0,0,0],[1.05,1,.88]),F(h,Qt(.4,.62,.3,12),a.secondary,[0,-.46,0],[0,0,0],[1.12,1,.92]),F(h,te(.26,.045,6),a.accent,[0,.06,0],[Math.PI/2,0,0],[1.08,.86,1]);for(let R=0;R<5;R++){const y=R/5*Math.PI*2;F(h,ve(.17,8,6),R%2?a.cape:a.white,[Math.sin(y)*.36,-.36,Math.cos(y)*.3],[0,y,0],[1.1,.55,.8])}F(h,Re(.1),a.glow,[0,.28,.27]);for(const R of[-1,1])F(h,ve(.16,8,6),a.accent,[R*.36,.5,0],[0,0,0],[1.2,.65,1]);for(const R of[-1,1]){const y=new Ot;y.position.set(R*.24,.1,-.06),g.add(y);for(let S=0;S<4;S++)F(y,ve(.11-S*.01,8,6),S%2?a.hairHi:a.hair,[R*(.05+S*.045),-.14-S*.23,-.06-S*.03],[0,0,0],[.9,1.3,.9]);F(y,ye(.1,.28,6),a.hair,[R*.22,-1.08,-.18]),p.push({group:y,baseX:.05,baseZ:R*.1,phase:R*1.4})}F(g,ve(.14,8,6),a.hair,[.23,.37,-.02],[0,0,0],[1,1,1]),F(g,te(.12,.035,6),a.accent,[.26,.37,-.02],[.3,.4,.6]),F(g,Re(.09),a.glow,[.36,.42,0]);const M=F(g,te(.25,.028,6),a.accent,[0,.58,-.03],[Math.PI/2-.12,0,0],[1,1,1],!1);M.material=Ct(n.accent,{emissive:n.accent,emissiveIntensity:1.4,metalness:.6,roughness:.25}),l.push({mat:M.material,emissive:M.material.emissive.clone(),intensity:M.material.emissiveIntensity}),f.halo=M;const v=new Ce({color:"#fff2fa",emissive:"#ffc1e3",emissiveIntensity:.55,roughness:.4,transparent:!0,opacity:.74,side:ze,depthWrite:!1});l.push({mat:v,emissive:v.emissive.clone(),intensity:v.emissiveIntensity});const T=new Jc;T.moveTo(0,0),T.quadraticCurveTo(.55,.42,.95,.15),T.quadraticCurveTo(.75,-.12,.82,-.5),T.quadraticCurveTo(.45,-.38,.3,-.62),T.quadraticCurveTo(.15,-.25,0,0);const A=Tn("wingGeo",()=>new Wo(T,10));f.wings=[];for(const R of[-1,1]){const y=new Ot;y.position.set(R*.12,.5,-.23),h.add(y);const S=new oe(A,v);S.scale.x=R*1.05,S.scale.y=1.15,S.castShadow=!1,y.add(S),f.wings.push({group:y,side:R,baseY:R*.55})}const C=new Ot;C.position.set(0,-.58,.06),m.add(C),F(C,Qt(.032,.04,1.8,7),a.white,[0,.3,0]),F(C,te(.09,.03,6),a.accent,[0,-.1,0],[Math.PI/2,0,0]),F(C,te(.18,.032,6),a.accent,[0,1.3,0]),F(C,Re(.16),a.glow,[0,1.3,0],[0,0,0],[1,1.25,1]),F(C,ye(.11,.25,6),a.secondary,[0,1.57,0]),F(C,ye(.075,.25,6),a.accent,[0,1.07,0],[Math.PI,0,0]),f.weapon=C,f.armBaseL={x:-.15,z:.34,y:.1},f.armBaseR={x:-.45,z:-.26,y:0},b="staff"}return r.userData={heroId:s,parts:f,flashMats:l,flash:0,meleeStyle:b,lobby:i,seed:(s.charCodeAt(0)+s.length*7)%6.28,orbitAngle:0},r}function uh(s,t,e,n={}){const i=s.userData,r=i.parts;if(!r)return;const o=i.seed,a=!!n.moving,l=n.dead||0,c=n.speed||1,u=e+o,h=n.lobby,d=u*(8.2+c*1.4),m=a&&!l?Math.sin(d)*.72:0;r.legL.rotation.x=Xe.lerp(r.legL.rotation.x,m,1-Math.exp(-t*16)),r.legR.rotation.x=Xe.lerp(r.legR.rotation.x,-m,1-Math.exp(-t*16)),r.legL.rotation.z===0&&i.heroId==="nyx"&&(r.legL.rotation.z=.08,r.legR.rotation.z=-.08);const g=r.rigBaseY||0,_=l>.02?0:a?Math.abs(Math.sin(d))*.055:Math.sin(u*2.1)*.02;r.rig.position.y=Xe.lerp(r.rig.position.y,g+_-l*.25,1-Math.exp(-t*14)),r.rig.position.z=Xe.lerp(r.rig.position.z,-l*.3,1-Math.exp(-t*8)),r.rig.rotation.x=Xe.lerp(r.rig.rotation.x,-l*1.42,1-Math.exp(-t*8)),r.torso.rotation.x=(a?.08*Math.min(1,c):.015)*(1-l),r.torso.rotation.y=a?Math.sin(d)*.06:Math.sin(u*1.2)*.025;const f=n.attack>0?Math.sin((1-Math.min(1,n.attack))*Math.PI):0,p=n.cast>0?Math.sin((1-Math.min(1,n.cast))*Math.PI):0,b=r.armBaseL,M=r.armBaseR;let v=a?Math.sin(d)*.42*Math.min(1.2,c):Math.sin(u*1.8)*.035,T=b.x+(h?0:v)+Math.sin(u*1.4+.7)*.03,A=M.x-(h?0:v*.8)+Math.sin(u*1.2)*.03,C=b.z+(h?0:Math.sin(u*1.5)*.03),R=M.z-(h?0:Math.sin(u*1.5+.5)*.03),y=b.y,S=M.y;if(f>0)switch(i.meleeStyle){case"bow":T-=.12*f,A-=1.05*f,S+=.35*f,R-=.35*f;break;case"sword":A=M.x-2.3*f,R=M.z+.55*f,r.torso.rotation.y+=.42*f;break;case"staff":A=M.x-1.15*f,R=M.z+.12*f,T-=.35*f;break;case"maul":A=M.x-2*f,R=M.z+.35*f,r.torso.rotation.y-=.3*f;break;case"daggers":A=M.x-1.65*f,S+=.5*f,T=b.x-1.2*f,y-=.35*f;break}if(p>0)switch(i.meleeStyle){case"bow":T-=.18*p,A-=1.25*p,S+=.45*p,R-=.3*p;break;case"staff":A=M.x-1.7*p,T=b.x-1.1*p,C+=.25*p,R+=.12*p;break;default:A=M.x-(i.meleeStyle==="daggers"?1.9:1.55)*p,T=b.x-1.2*p,C+=.3*p,R+=.25*p}h&&(i.heroId==="liora"&&(T=b.x+Math.sin(u*1.1)*.03,A=M.x+Math.sin(u*1.4)*.04),i.heroId==="nyx"&&(T+=Math.sin(u*1.3)*.05,A+=Math.cos(u*1.2)*.05));const P=1-Math.exp(-t*18);r.armL.rotation.x=Xe.lerp(r.armL.rotation.x,T,P),r.armR.rotation.x=Xe.lerp(r.armR.rotation.x,A,P),r.armL.rotation.z=Xe.lerp(r.armL.rotation.z,C,P),r.armR.rotation.z=Xe.lerp(r.armR.rotation.z,R,P),r.armL.rotation.y=Xe.lerp(r.armL.rotation.y,y,P),r.armR.rotation.y=Xe.lerp(r.armR.rotation.y,S,P),r.head.rotation.y=h?Math.sin(u*.55)*.16-.05:Math.sin(u*.8)*.04,r.head.rotation.x=h?Math.sin(u*.8)*.035:0,r.head.rotation.z=h?.05+Math.sin(u*.7)*.025:0;const O=a?.34:0;r.capePivot.rotation.x=Xe.lerp(r.capePivot.rotation.x,.12+O+Math.sin(u*1.9)*.055,P*.6),r.capePivot.rotation.z=Math.sin(u*1.4+.5)*.04+(a?Math.sin(d*.5)*.05:0);for(const G of r.hairTails)G.group.rotation.x=Xe.lerp(G.group.rotation.x,G.baseX+Math.sin(u*1.5+G.phase)*.06+O*.5,P*.5),G.group.rotation.z=Xe.lerp(G.group.rotation.z,G.baseZ+Math.sin(u*1.25+G.phase*1.4)*.055,P*.5);if(r.wings)for(const G of r.wings){const $=.22+Math.sin(u*2.6)*.22+(h?.1:0);G.group.rotation.y=Xe.lerp(G.group.rotation.y,G.side*(.16+$),P*.6),G.group.rotation.z=Math.sin(u*1.9+G.side)*.06}if(r.halo&&(r.halo.position.y=.58+Math.sin(u*2.2)*.035,r.halo.rotation.z=u*.5),r.orbiters.length){i.orbitAngle+=t*1.1;for(const G of r.orbiters){const $=i.orbitAngle*G.speed+G.phase;G.mesh.position.set(Math.cos($)*G.radius,G.y+Math.sin(u*2.2+G.phase)*.08,Math.sin($)*G.radius*.8),G.mesh.rotation.y=$*2}}i.heroId==="liora"&&r.bow&&(r.bow.rotation.z=Math.sin(u*1.1)*.03+(h?.08:0)-f*.15,r.bow.rotation.x=.04);const W=n.flash||0;if(i.flash+=(W-i.flash)*Math.min(1,t*20),Math.abs(i.flash)>.005||i._wasFlashing){for(const G of i.flashMats)G.mat.emissive.copy(G.emissive).lerp(Rg,Math.min(1,i.flash*.85)),G.mat.emissiveIntensity=G.intensity+i.flash*.9;i._wasFlashing=Math.abs(i.flash)>.005}}const Rg=new Dt("#ffffff"),dh=()=>Ct("#cfd3c4",{roughness:.82}),fh=()=>Ct("#e6b95f",{roughness:.3,metalness:.72}),ph=()=>Ct("#6f7a76",{roughness:.88});function Cg(s){const t=s===0?"#48b7ff":"#ff5a55",e=s===0?"#1d5dd6":"#a9242b",n=dh(),i=fh(),r=ph(),o=Ct(t,{emissive:t,emissiveIntensity:2.1,roughness:.2,metalness:.2,transparent:!0,opacity:.95}),a=Oe(t,{opacity:.75,additive:!0}),l=Ct(e,{roughness:.75,side:ze}),c=new Ot,u=new Ot;c.add(u),F(u,Qt(2.1,2.35,.42,10),r,[0,.21,0]),F(u,Qt(1.72,1.96,.36,10),n,[0,.58,0]),F(u,Qt(1.42,1.58,.26,10),n,[0,.88,0]),F(u,te(1.62,.07,6),i,[0,.74,0],[Math.PI/2,0,0]),F(u,Qt(.94,1.14,3.5,8),n,[0,2.72,0]),F(u,Qt(.86,.94,.22,8),i,[0,4.44,0]),F(u,te(1.02,.075,6),i,[0,1.55,0],[Math.PI/2,0,0]);for(let b=0;b<4;b++){const M=b/4*Math.PI*2+Math.PI/4;F(u,Qt(.2,.27,3,6),r,[Math.cos(M)*1.05,2.4,Math.sin(M)*1.05]),F(u,ye(.28,.42,6),i,[Math.cos(M)*1.05,4.1,Math.sin(M)*1.05])}F(u,Qt(1.3,.9,.42,8),r,[0,4.72,0]),F(u,Qt(1.42,1.34,.16,8),i,[0,4.98,0]);for(let b=0;b<4;b++){const M=b/4*Math.PI*2;F(u,ye(.18,.7,5),n,[Math.cos(M)*1.16,5.35,Math.sin(M)*1.16],[0,0,0])}for(const b of[-1,1])F(u,Qt(.045,.045,1.7,5),i,[b*1.12,3.55,.66]),F(u,Jt(.52,1.1,.04),l,[b*1.12,3.35,.68],[.03,b*.25,0]),F(u,Re(.12),s===0?Ct("#bfeaff",{emissive:"#68c8ff",emissiveIntensity:1.2}):Ct("#ffd0b0",{emissive:"#ff6b4a",emissiveIntensity:1.2}),[b*1.12,3.45,.72],[0,0,0],[.8,.8,.35]);const h=F(u,Re(.62),o,[0,6.15,0],[0,0,0],[.8,1.45,.8]);F(h,Re(.33),Ct("#ffffff",{emissive:"#ffffff",emissiveIntensity:1.4,transparent:!0,opacity:.7,roughness:.1}),[0,0,0],[0,0,0],[.7,1.2,.7],!1);const d=F(u,te(.95,.045,6),a,[0,6,0],[Math.PI/2,0,0],[1,1,1],!1),m=F(u,te(.78,.035,6),a,[0,6.15,0],[0,0,.5],[1,1,1],!1),g=new Mi(t,8,10,2);g.position.set(0,6.1,0),u.add(g);const _=new Ot;_.visible=!1,c.add(_),F(_,Qt(2,2.2,.36,9),r,[0,.18,0],[.04,.2,.07]);const f=fi(.45),p=[[-.6,.55,.2,.9],[.55,.5,-.25,.75],[.1,.72,.55,.6],[-.1,.42,-.6,.55],[.85,.35,.6,.4],[-.9,.35,-.45,.36],[.2,1,-.05,.5]];for(const[b,M,v,T]of p)F(_,f,Math.random()>.35?n:r,[b,M,v],[Math.random()*2,Math.random()*2,Math.random()*2],[T,T*.8,T]);for(let b=0;b<3;b++)F(_,Nn(.15,.7,6),r,[(b-1)*.9,.55,b%2?.5:-.4],[.8,b*.8,.9]);return c.userData={main:u,rubble:_,crystal:h,crystalMat:o,ring1:d,ring2:m,light:g,teamCol:t,seed:Math.random()*6},c}function Pg(s){const t=s===0?"#49c6ff":"#ff5a55",e=dh(),n=fh(),i=ph(),r=Ct(t,{emissive:t,emissiveIntensity:2.2,roughness:.15,metalness:.25,transparent:!0,opacity:.95}),o=Oe(t,{opacity:.8,additive:!0}),a=new Ot;F(a,Qt(5.4,5.7,.24,24),i,[0,.12,0]),F(a,Qt(4.6,5,.24,24),e,[0,.34,0]),F(a,te(4.9,.1,6),n,[0,.48,0],[Math.PI/2,0,0]),F(a,te(5.45,.1,6),n,[0,.25,0],[Math.PI/2,0,0]),F(a,Qt(3.4,3.7,.3,20),e,[0,.62,0]);for(let f=0;f<6;f++){const p=f/6*Math.PI*2,b=Math.cos(p)*3.95,M=Math.sin(p)*3.95;F(a,Qt(.36,.5,2.5,6),e,[b,1.7,M]),F(a,Qt(.44,.38,.22,6),n,[b,3,M]),F(a,Re(.23),o,[b,3.36,M],[0,0,0],[.8,1.3,.8],!1)}F(a,Qt(1.7,2.1,.6,12),i,[0,1.05,0]),F(a,Qt(1.35,1.55,.45,12),n,[0,1.55,0]),F(a,te(1.38,.1,6),n,[0,1.78,0],[Math.PI/2,0,0]);const l=new Ot;l.position.set(0,5,0),a.add(l),F(l,Re(1.35),r,[0,0,0],[0,0,0],[.8,1.75,.8]),F(l,Re(.72),Ct("#ffffff",{emissive:"#ffffff",emissiveIntensity:1.6,transparent:!0,opacity:.72,roughness:.08}),[0,0,0],[0,0,0],[.65,1.5,.65],!1);const c=F(l,te(1.9,.075,7),n,[0,-.2,0],[Math.PI/2,0,0]),u=F(l,te(2.2,.045,6),o,[0,.35,0],[.5,0,.3],[1,1,1],!1),h=F(l,te(2.5,.04,6),o,[0,-.7,0],[-.4,.4,0],[1,1,1],!1),d=[];for(let f=0;f<4;f++){const p=F(l,Re(.28),r,[0,0,0],[0,0,0],[.7,1.4,.7],!1);d.push({mesh:p,phase:f/4*Math.PI*2,radius:2.7,y:f%2?.7:-.5})}const m=new Mi(t,14,16,2);m.position.set(0,5,0),a.add(m);const g=new oe(new vn(3.8,20,12),new as({color:t,transparent:!0,opacity:.12,wireframe:!0,blending:nn,depthWrite:!1}));g.position.set(0,3.2,0),g.scale.y=1.15,a.add(g);const _=new Ot;_.visible=!1,a.add(_);for(let f=0;f<9;f++){const p=f*1.8,b=.7+f%3*.8;F(_,fi(.55+f%2*.25),f%3?e:i,[Math.cos(p)*b,.45+f%3*.15,Math.sin(p)*b*.8],[f,f*.7,f*.3])}return a.userData={crystalRoot:l,crystal,crystalMat:r,ringA:c,ringB:u,ringC:h,orbiters:d,shield:g,light:m,teamCol:t,seed:1.3},a}function Lg(s,t){const e=s.userData;e.main.visible=!t,e.rubble.visible=t}function Dg(s,t){const e=s.userData;e.crystalRoot.visible=!t,e.rubble.visible=t,e.shield.visible=!1}function Ig(s="red"){const t=s==="red",e=Ct(t?"#4d2f2b":"#243b4d",{roughness:.9,flat:!0}),n=Ct(t?"#6a3a2d":"#2e5068",{roughness:.88,flat:!0}),i=Ct(t?"#ff7a36":"#54e4ff",{emissive:t?"#ff5a1f":"#24c8ff",emissiveIntensity:2.1,roughness:.3}),r=Ct(t?"#f1c27a":"#bfe9ff",{roughness:.4,metalness:.3}),o=new Ot,a=new Ot;o.add(a);for(const d of[-1,1])F(a,Nn(.34,.35,6),e,[d*.62,.5,.15],[.1,0,d*.08]),F(a,Nn(.3,.3,6),e,[d*.55,.48,-.42],[-.15,0,d*.05]);F(a,fi(1),e,[0,1.36,-.05],[.1,.4,0],[1,.95,.82]),F(a,fi(.72),n,[0,1.72,.24],[0,.8,.1],[1.1,.72,.8]),F(a,ve(.3,9,7),i,[0,1.4,.58],[0,0,0],[1,1.1,.6],!1),F(a,te(.38,.07,5),n,[0,1.4,.56],[0,0,0],[1,1.1,.7]);const l=new Ot;l.position.set(0,2.32,.28),a.add(l),F(l,fi(.54),e,[0,0,0],[.2,.3,0],[1,.86,.95]),F(l,Jt(.5,.16,.34),n,[0,-.2,.24],[.15,0,0]);for(const d of[-1,1])F(l,ve(.09,7,5),i,[d*.21,.08,.46],[0,0,0],[1,.7,.6],!1),F(l,ye(.14,.52,5),r,[d*.36,.42,.02],[.1,0,-d*.65]);const c=new Ot;c.position.set(-.95,1.72,.05),a.add(c);const u=new Ot;u.position.set(.95,1.72,.05),a.add(u);for(const d of[c,u])F(d,fi(.44),n,[0,-.45,.08],[0,.4,0],[1,1.1,.95]),F(d,fi(.52),e,[0,-1.02,.24],[.3,.2,0],[1,.9,1.05]),F(d,ve(.25,8,6),i,[0,-.95,.56],[0,0,0],[1,.9,.65],!1);for(const[d,m,g,_,f]of[[-.7,2.25,-.3,.9,-.4],[.72,2.2,-.36,.7,-.5],[0,2.25,-.58,1,-.7],[.42,2.05,-.6,.6,-.65]])F(a,ye(.2,.95,5),t?i:r,[d,m,g],[f,0,0],[_,1,_]);const h=new Mi(t?"#ff7a36":"#54e4ff",5,8,2);return h.position.set(0,1.6,.8),a.add(h),o.userData={rig:a,head:l,armL:c,armR:u,light:h,seed:Math.random()*6,buffType:s},o}function On(s="rgba(255,255,255,1)",t="rgba(255,255,255,0)"){const e=document.createElement("canvas");e.width=e.height=64;const n=e.getContext("2d"),i=n.createRadialGradient(32,32,0,32,32,32);i.addColorStop(0,s),i.addColorStop(.35,s.replace(/[\d.]+\)$/,"0.55)")),i.addColorStop(1,t),n.fillStyle=i,n.fillRect(0,0,64,64);const r=new ko(e);return r.colorSpace=Be,r}function mh(s=.82,t=1,e=56){return Tn(`ring_${s}_${t}_${e}`,()=>new Ji(s,t,e))}function Ug(){const s={};let t;try{t=new ch({antialias:!0,alpha:!0,preserveDrawingBuffer:!0,powerPreference:"high-performance"}),t.setPixelRatio(1),t.setSize(192,192,!1),t.outputColorSpace=Be,t.toneMapping=Eo,t.toneMappingExposure=1.15,t.setClearColor(0,0)}catch(l){return console.warn("Portrait renderer unavailable",l),s}const e=new Oo,n=new $e(27,1,.1,40);n.position.set(.55,2.95,6.5),n.lookAt(0,2.18,0),e.add(new qo(14676479,3814216,1.25));const i=new yi(16773848,2.6);i.position.set(-2.2,4.5,4.5),e.add(i);const r=new yi(9428223,2.2);r.position.set(3,3.2,-3.5),e.add(r);const o=new Mi(16763256,4,9,2);o.position.set(1.5,2.2,2.5),e.add(o);const a=new xi(new jn({map:On("rgba(255,220,150,0.9)","rgba(255,220,150,0)"),transparent:!0,opacity:.45,depthWrite:!1,blending:nn}));a.position.set(0,2.2,-1.2),a.scale.set(5.2,5.2,1),e.add(a);try{for(const l of Gr){let c;try{c=$o(l.id,{lobby:!0}),c.scale.setScalar(1.38),c.rotation.y=.16,e.add(c),uh(c,1,.6,{lobby:!0}),t.render(e,n),s[l.id]=t.domElement.toDataURL("image/png")}catch(u){console.warn("Portrait failed for",l.id,u)}finally{c&&(e.remove(c),pi(c))}}}finally{a.material.map?.dispose(),a.material.dispose(),t.dispose(),t.forceContextLoss?.()}return s}function Ds(s,t,e=""){const n=t[s.id];return n?`<span class="avatar ${e}" style="--h1:${s.look.accent};--h2:${s.look.secondary}"><img src="${n}" alt="" draggable="false"></span>`:`<span class="avatar avatar-fallback ${e}" style="--h1:${s.look.accent};--h2:${s.look.secondary}">${s.name[0]}</span>`}function ut(s,t,e,n=[0,0,0],i=[0,0,0],r=[1,1,1]){const o=new oe(t,e);return o.position.set(...n),o.rotation.set(...i),typeof r=="number"?o.scale.setScalar(r):o.scale.set(...r),s.add(o),o}function xc(s,t,e){const n=document.createElement("canvas");n.width=s,n.height=t,e(n.getContext("2d"),s,t);const i=new ko(n);return i.colorSpace=Be,i.anisotropy=4,i}class Ng{constructor(t){this.renderer=t,this.scene=new Oo,this.scene.fog=new zr(13625339,34,105),this.camera=new $e(34,1.6,.1,160),this.time=0,this.pointer={x:0,y:0,tx:0,ty:0},this.heroRoot=new Ot,this.heroRoot.position.set(0,.52,1.65),this.scene.add(this.heroRoot),this.heroModel=null,this.currentHero=null,this.switchT=1,this.accent=new Dt("#79e8ff"),this.pulse=0,this.clouds=[],this.islands=[],this.banners=[],this.motes=null,this._lights(),this._sky(),this._terrace(),this._city(),this._clouds(),this._islands(),this._motes()}_lights(){const t=this.scene;t.add(new qo(14676735,7307151,1.35));const e=new yi(16773846,2.9);e.position.set(-7,13,9),e.target.position.set(0,1.6,1.2),e.castShadow=!0,e.shadow.mapSize.set(1024,1024),e.shadow.camera.left=-6,e.shadow.camera.right=6,e.shadow.camera.top=7,e.shadow.camera.bottom=-5,e.shadow.camera.near=1,e.shadow.camera.far=40,e.shadow.bias=-8e-4,e.shadow.normalBias=.03,t.add(e,e.target),this.sun=e;const n=new yi(16766089,2.2);n.position.set(4,5.5,-7),t.add(n);const i=new yi(8183039,1.1);i.position.set(-6,3,-1),t.add(i),this.heroKey=new Mi(16773328,16,12,2),this.heroKey.position.set(1.8,3.2,4.4),t.add(this.heroKey),this.heroRim=new Mi(8382975,22,12,2),this.heroRim.position.set(-1.8,3,.2),t.add(this.heroRim)}_sky(){const t=new kn({side:Ze,depthWrite:!1,fog:!1,uniforms:{top:{value:new Dt("#2a76d8")},mid:{value:new Dt("#7bc5f6")},horizon:{value:new Dt("#eef7ff")},bottom:{value:new Dt("#b8d8ee")}},vertexShader:"varying vec3 vDir; void main(){ vDir = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`varying vec3 vDir; uniform vec3 top; uniform vec3 mid; uniform vec3 horizon; uniform vec3 bottom;
        void main(){
          float y = vDir.y;
          vec3 col = mix(horizon, mid, smoothstep(0.0, 0.22, y));
          col = mix(col, top, smoothstep(0.18, 0.78, y));
          col = mix(col, bottom, smoothstep(0.0, -0.3, y));
          vec3 sunDir = normalize(vec3(0.28, 0.22, -0.93));
          float sun = pow(max(dot(normalize(vDir), sunDir), 0.0), 20.0);
          col += vec3(1.0, 0.83, 0.58) * sun * 0.42;
          float haze = pow(1.0 - abs(y), 8.0);
          col += vec3(1.0, 0.94, 0.82) * haze * 0.1;
          gl_FragColor = vec4(col, 1.0);
        }`}),e=new oe(new vn(130,28,16),t);e.renderOrder=-20,this.scene.add(e);const n=new xi(new jn({map:On("rgba(255,235,190,1)","rgba(255,210,140,0)"),transparent:!0,opacity:.9,depthWrite:!1,blending:nn,fog:!1}));n.position.set(8,15,-70),n.scale.set(42,42,1),this.scene.add(n);const i=Oe("#ffe8b0",{opacity:.07,additive:!0});for(let r=0;r<5;r++){const o=ut(this.scene,new cn(1.4+r*.4,46),i,[3.5+(r-2)*2,27,-35],[0,0,(r-2)*.24]);o.material=i}}_terrace(){const t=this.scene,e=xc(512,512,(h,d,m)=>{const g=h.createRadialGradient(d/2,m/2,10,d/2,m/2,d/2);g.addColorStop(0,"#e7f2f8"),g.addColorStop(.5,"#bcd8e8"),g.addColorStop(1,"#8fb9d6"),h.fillStyle=g,h.fillRect(0,0,d,m),h.strokeStyle="rgba(255,255,255,0.55)",h.lineWidth=2;for(let _=0;_<16;_++){const f=_/16*Math.PI*2;h.beginPath(),h.moveTo(d/2,m/2),h.lineTo(d/2+Math.cos(f)*d,m/2+Math.sin(f)*m),h.stroke()}for(const _ of[70,130,190,246])h.beginPath(),h.arc(d/2,m/2,_,0,Math.PI*2),h.strokeStyle="rgba(214,170,86,0.55)",h.lineWidth=_===246?8:3,h.stroke()}),n=ut(t,new Qn(24,64),new Ce({map:e,roughness:.55,metalness:.12}),[0,-.01,0],[-Math.PI/2,0,0]);n.receiveShadow=!0;const i=Ct("#e8ecf0",{roughness:.45,metalness:.08}),r=Ct("#d7d3c8",{roughness:.55,metalness:.06}),o=Ct("#eac36a",{roughness:.28,metalness:.78}),a=Ct("#17365f",{roughness:.5,metalness:.2});for(const[h,d,m,g]of[[6.3,.18,.09,r],[5.5,.2,.19,i],[4.65,.22,.3,r]]){const _=ut(t,new zt(h,h+.12,d,48),g,[0,m,1.45]);_.receiveShadow=!0,_.castShadow=!0}const l=ut(t,new zt(3.75,3.95,.34,56),i,[0,.51,1.45]);l.receiveShadow=!0,ut(t,new Je(3.78,.075,8,72),o,[0,.69,1.45],[Math.PI/2,0,0]),ut(t,new Je(4.7,.05,7,72),o,[0,.42,1.45],[Math.PI/2,0,0]);const c=xc(512,512,(h,d,m)=>{const g=h.createRadialGradient(d/2,m/2,8,d/2,m/2,d/2);g.addColorStop(0,"#dff6ff"),g.addColorStop(.42,"#7ec5ef"),g.addColorStop(.62,"#2f6fbe"),g.addColorStop(.68,"#f1d184"),g.addColorStop(.76,"#23477b"),g.addColorStop(.9,"#1b3765"),g.addColorStop(1,"#e9c36c"),h.fillStyle=g,h.fillRect(0,0,d,m),h.translate(d/2,m/2),h.strokeStyle="rgba(255,236,180,0.85)",h.lineWidth=3;for(let _=0;_<12;_++)h.save(),h.rotate(_/12*Math.PI*2),h.beginPath(),h.moveTo(0,-70),h.lineTo(18,-180),h.lineTo(-18,-180),h.closePath(),h.stroke(),h.restore();for(const[_,f,p]of[[72,5,"#ffe7a6"],[116,2,"#9fe4ff"],[150,3,"#ffe7a6"],[184,2,"#b9cff2"]])h.beginPath(),h.arc(0,0,_,0,Math.PI*2),h.strokeStyle=p,h.lineWidth=f,h.stroke();for(let _=0;_<24;_++){const f=_/24*Math.PI*2;h.beginPath(),h.arc(Math.cos(f)*184,Math.sin(f)*184,4,0,Math.PI*2),h.fillStyle="#ffe7a6",h.fill()}h.beginPath();for(let _=0;_<8;_++){const f=_/8*Math.PI*2-Math.PI/2,p=_%2?34:64;h.lineTo(Math.cos(f)*p,Math.sin(f)*p)}h.closePath(),h.fillStyle="rgba(255,246,214,0.92)",h.fill()}),u=ut(t,new Qn(3.72,64),new Ce({map:c,roughness:.3,metalness:.25,emissive:"#163d68",emissiveIntensity:.35}),[0,.685,1.45],[-Math.PI/2,0,0]);u.receiveShadow=!0,this.accentRingMat=Oe(this.accent,{opacity:.85,additive:!0}),this.accentRing=ut(t,mh(.94,1,72),this.accentRingMat,[0,.7,1.45],[-Math.PI/2,0,0],3.78),this.glowDiscMat=Oe(this.accent,{opacity:.2,additive:!0}),this.glowDisc=ut(t,new Qn(1,48),this.glowDiscMat,[0,.703,1.45],[-Math.PI/2,0,0],3.5);for(let h=0;h<14;h++){const d=Math.PI*1.08+h/13*Math.PI*.84,m=Math.cos(d)*6.05,g=Math.sin(d)*6.05+1.45;g>4.8||(ut(t,new zt(.16,.2,1.05,8),i,[m,.62,g]),ut(t,new vn(.22,10,7),o,[m,1.2,g]))}for(const[h,d,m,g]of[[-5.1,.4,"#2e6fd8",-1],[5.1,.4,"#c9973f",1]]){const _=new Ot;_.position.set(h,0,d),t.add(_),ut(_,new zt(.45,.58,.45,10),a,[0,.24,0]),ut(_,new zt(.32,.4,3.9,10),i,[0,2.4,0]),ut(_,new zt(.46,.36,.22,10),o,[0,4.42,0]),ut(_,new zt(.46,.36,.2,10),o,[0,.64,0]),ut(_,new Ie(.5,1.1,8),o,[0,5.08,0]),ut(_,new vn(.32,12,8),o,[0,5.78,0]);const f=new Ce({color:"#fff4cf",emissive:"#ffd77a",emissiveIntensity:2.4,roughness:.2}),p=ut(_,new vn(.2,12,8),f,[0,6.2,0]);p.castShadow=!1;const b=new xi(new jn({map:On("rgba(255,225,150,1)","rgba(255,200,100,0)"),transparent:!0,opacity:.75,depthWrite:!1,blending:nn}));b.position.set(0,6.2,0),b.scale.set(2.4,2.4,1),_.add(b);const M=new Mi(m==="#2e6fd8"?8377599:16764794,14,13,2);M.position.set(0,6,.3),_.add(M);const v=new Ot;v.position.set(0,4.15,.35),_.add(v);const T=new Ce({color:m,roughness:.75,side:ze});ut(v,new cn(1,2.4,1,4),T,[0,-1.2,0]),ut(v,new Ie(.52,.55,4),T,[0,-2.66,0],[Math.PI,Math.PI/4,0]),ut(v,new zt(.045,.045,1.2,6),o,[0,-.04,0],[0,0,Math.PI/2]),ut(v,new fn(.23,0),o,[0,-1.1,.03],[0,0,0],[.8,1.1,.25]),this.banners.push({group:v,phase:g*1.2,x:h})}this.runes=[];for(let h=0;h<6;h++){const d=.4+h*1.05,m=new Ce({color:"#bfe9ff",emissive:"#63cfff",emissiveIntensity:1.5,roughness:.25,metalness:.3,transparent:!0,opacity:.9}),g=ut(t,new fn(.18+h%3*.05,0),m,[Math.cos(d)*4.9,1.5+h%3*.55,Math.sin(d)*4.9+1.2],[0,d,0],[.7,1.45,.7]);this.runes.push({mesh:g,baseY:1.5+h%3*.55,phase:h*1.1,a:d})}}_makeTower(t,e,n,i,r,o={}){const a=this.cityMats.white,l=this.cityMats.cream,c=this.cityMats.gold,u=o.blue?this.cityMats.blueRoof:this.cityMats.goldRoof,h=this.cityMats.window,d=new Ot;d.position.set(e,0,n),d.rotation.y=o.rot||0,t.add(d),ut(d,new zt(r*1.5,r*1.8,i*.1,10),l,[0,i*.05,0]),ut(d,new zt(r*.86,r*1.05,i*.62,10),o.cream?l:a,[0,i*.41,0]),ut(d,new zt(r*1.06,r*.92,i*.05,10),c,[0,i*.12,0]),ut(d,new zt(r*.94,r*.98,i*.055,10),c,[0,i*.56,0]),ut(d,new zt(r*.72,r*.82,i*.2,8),a,[0,i*.78,0]);const m=5;for(let _=0;_<m;_++){const f=_/m*Math.PI*2;ut(d,new zt(r*.085,r*.1,i*.2,6),o.cream?a:l,[Math.cos(f)*r*.92,i*.78,Math.sin(f)*r*.92])}ut(d,new Je(r*.92,r*.07,6,12),c,[0,i*.89,0],[Math.PI/2,0,0]),ut(d,new Ie(r*1.12,i*.16,10),u,[0,i*.975,0]),ut(d,new zt(r*.14,r*.2,i*.1,6),c,[0,i*1.09,0]),ut(d,new Ie(r*.2,i*.12,6),u,[0,i*1.19,0]),ut(d,new vn(r*.13,8,6),c,[0,i*1.265,0]);const g=Math.max(2,Math.round(i/5));for(let _=0;_<g;_++){const f=i*(.2+_/g*.5);for(let p=0;p<3;p++){const b=p*2.1+.4;ut(d,new Te(r*.28,i*.055,r*.1),h,[Math.cos(b)*r*.96,f,Math.sin(b)*r*.96],[0,-b+Math.PI/2,0])}}for(let _=0;_<3;_++){const f=_*2.1+.2;ut(d,new Te(r*.28,i*.34,r*.5),o.cream?a:l,[Math.cos(f)*r*1.1,i*.17,Math.sin(f)*r*1.1],[0,-f,0]),ut(d,new Ie(r*.2,i*.12,4),u,[Math.cos(f)*r*1.1,i*.4,Math.sin(f)*r*1.1])}return d}_city(){const t=this.scene,e=Ct("#eceee8",{roughness:.72}),n=Ct("#d9d2bf",{roughness:.78}),i=Ct("#edc775",{roughness:.32,metalness:.72}),r=Ct("#3e7fd8",{roughness:.42,metalness:.3,emissive:"#1d4aa0",emissiveIntensity:.15}),o=Ct("#d8b05f",{roughness:.38,metalness:.55}),a=Ct("#8ad0ff",{roughness:.25,emissive:"#5db6ff",emissiveIntensity:1,metalness:.2}),l=Ct("#8f9eaa",{roughness:.9,flat:!0}),c=Ct("#75b56a",{roughness:.85});this.cityMats={white:e,cream:n,gold:i,blueRoof:r,goldRoof:o,window:a,rock:l,grass:c};const u=new Ot;t.add(u),ut(u,new Te(86,5,16),n,[0,-1.5,-26]),ut(u,new Te(70,3.5,14),e,[0,1.5,-40]);for(let R=0;R<9;R++){const y=-36+R*9;ut(u,new zt(1.15,1.4,8,8),e,[y,3.2,-22]),ut(u,new zt(1.5,1.3,.9,8),i,[y,7.4,-22]),ut(u,new Te(9,1.2,2.2),n,[y+4.5,9.4,-22])}const h=new Ce({color:"#87d2ff",emissive:"#3d9eff",emissiveIntensity:.5,transparent:!0,opacity:.72,roughness:.2});for(const R of[-31.5,-13.5,13.5,31.5])ut(u,new cn(2.2,17),h,[R,4.5,-25.8],[.12,0,0]);const d=[[-33,-46,24,2.4,{blue:!0}],[-25,-34,16,1.9,{blue:!1}],[-18,-44,25,2.2,{blue:!0}],[-11,-31,12,1.5,{blue:!1,cream:!0}],[-5.5,-43,21,1.9,{blue:!0}],[12.5,-40,19,1.9,{blue:!0}],[19,-33,14,1.7,{blue:!1}],[26,-46,26,2.4,{blue:!0}],[34,-35,15,1.8,{blue:!1}],[41,-50,22,2.2,{blue:!0}],[7.5,-49,16,1.8,{blue:!1,cream:!0}]];for(const[R,y,S,P,O]of d)this._makeTower(u,R,y,S,P,O);const m=3.6,g=-36,_=new Ot;_.position.set(m,0,g),u.add(_),ut(_,new zt(7.2,8.2,5,12),n,[0,1.2,0]),ut(_,new zt(5.6,6.4,2.2,12),e,[0,4.8,0]),ut(_,new zt(4.3,5.2,12,12),e,[0,11.8,0]),ut(_,new Je(4.6,.42,6,24),i,[0,8.6,0],[Math.PI/2,0,0]),ut(_,new Je(4,.36,6,24),i,[0,14.8,0],[Math.PI/2,0,0]),ut(_,new zt(2.6,3.5,9,10),e,[0,22.2,0]),ut(_,new zt(3.2,2.7,.8,12),i,[0,17.2,0]);for(let R=0;R<6;R++){const y=R/6*Math.PI*2;ut(_,new zt(.55,.75,10.5,7),e,[Math.cos(y)*4.4,11,Math.sin(y)*4.4]),ut(_,new Ie(.75,2.8,6),i,[Math.cos(y)*4.4,17.7,Math.sin(y)*4.4])}ut(_,new Je(3.2,.28,6,24),i,[0,25.5,0],[Math.PI/2,0,0]),ut(_,new Ie(2.5,6,10),r,[0,30.2,0]),ut(_,new Ie(1.1,6.5,8),i,[0,35.2,0]);const f=Oe("#ffe6a6",{opacity:.55,additive:!0}),p=ut(_,new Je(5.8,.13,6,40),f,[0,19.5,0],[Math.PI/2+.25,0,0]),b=ut(_,new Je(7.6,.1,6,40),Oe("#9de7ff",{opacity:.45,additive:!0}),[0,20.6,0],[Math.PI/2-.3,0,.2]),M=Oe("#ffe6a8",{opacity:.36,additive:!0,depthWrite:!1}),v=ut(_,new zt(.55,.9,85,10,1,!0),M,[0,55,0]),T=ut(_,new zt(1.7,2.5,85,12,1,!0),Oe("#ffd98c",{opacity:.1,additive:!0,depthWrite:!1}),[0,55,0]),A=ut(_,new zt(.2,.35,85,8,1,!0),Oe("#ffffff",{opacity:.6,additive:!0,depthWrite:!1}),[0,55,0]),C=new xi(new jn({map:On("rgba(255,236,180,1)","rgba(255,200,90,0)"),transparent:!0,opacity:.95,depthWrite:!1,blending:nn}));C.position.set(0,24,2),C.scale.set(16,16,1),_.add(C),this.beam=v,this.beam2=T,this.beam3=A,this.coreGlow=C,this.halo1=p,this.halo2=b;for(const R of[-1,1]){const y=R*15.5,S=-17;ut(u,new Te(1.6,13,1.6),e,[y,6.5,S]),ut(u,new Te(2.2,.9,2.2),i,[y,13.2,S]),ut(u,new Ie(1.2,2.6,4),r,[y,14.9,S],[0,Math.PI/4,0]);for(let P=0;P<3;P++)ut(u,new Te(.35,5.5,.35),i,[y-R*(1.4+P*1.5),10.8,S]);ut(u,new Te(7.2,.35,.4),i,[y-R*3.4,13.4,S])}for(const[R,y,S,P]of[[-52,-62,28,3],[-43,-72,36,3.6],[48,-66,30,3.2],[58,-74,40,4],[-66,-80,42,4],[12,-74,34,3.6],[-20,-76,30,3.2]])ut(u,new zt(P*.55,P,S,7),Ct("#c9d9e8",{roughness:.9}),[R,S*.5-2,y]),ut(u,new Ie(P*.7,S*.25,7),Ct("#a9c4df",{roughness:.9}),[R,S*1.08,y])}_clouds(){const t=new Nd({color:"#ffffff",emissive:"#dcecff",emissiveIntensity:.22,transparent:!0,opacity:.9,fog:!0}),e=[[-24,13,-32,4.5],[-11,19,-48,5.5],[16,15,-36,5],[28,20,-50,6],[-34,22,-58,6],[-3,23,-62,7],[8,12,-49,4],[-17,9,-40,3.8],[23,9,-30,4.2],[0,27,-72,8],[-42,12,-42,5],[39,15,-45,5],[3,14,-31,2.6],[-6,17,-39,3.2],[11,21,-43,3.6]],n=new vn(1,9,7);for(const[i,r,o,a]of e){const l=new Ot;l.position.set(i,r,o);const c=[[0,0,0,1],[.8,.12,.1,.75],[-.85,-.05,.05,.7],[.35,.42,-.05,.68],[-.35,.3,.1,.62],[1.45,-.12,0,.48],[-1.45,-.15,0,.44]];for(const[u,h,d,m]of c){const g=new oe(n,t);g.position.set(u*a*.7,h*a*.7,d*a),g.scale.set(m*a,m*a*.62,m*a*.8),l.add(g)}this.scene.add(l),this.clouds.push({group:l,baseX:i,speed:.12+Math.random()*.16,phase:Math.random()*6})}}_islands(){const t=this.cityMats,e=[[-15.5,8.5,-19,1.15,!0],[16.5,11,-24,1.35,!1],[9.5,6.2,-16,.7,!0],[-24,13,-34,1.5,!1]];for(const[n,i,r,o,a]of e){const l=new Ot;l.position.set(n,i,r),l.scale.setScalar(o),this.scene.add(l),ut(l,new zt(2.6,2.1,.7,9),t.grass,[0,0,0]),ut(l,new Ie(2.1,3.6,8),t.rock,[0,-2.1,0],[Math.PI,.3,0]),ut(l,new Je(2.4,.12,6,20),t.gold,[0,.2,0],[Math.PI/2,0,0]),this._makeTower(l,.2,-.2,6.5,.85,{blue:a});for(const[u,h]of[[-1.4,.6],[1.5,.8],[-.8,-1.2]])ut(l,new zt(.12,.16,1,6),Ct("#7a6245",{roughness:.8}),[u,.85,h]),ut(l,new Ie(.75,1.8,7),Ct("#5ea86c",{roughness:.85}),[u,2.1,h]),ut(l,new Ie(.55,1.3,7),Ct("#7fc57f",{roughness:.85}),[u,2.85,h]);const c=new as({color:"#c5f0ff",transparent:!0,opacity:.6,side:ze,depthWrite:!1,fog:!0});ut(l,new cn(.9,7),c,[.9,-3.4,1.7],[.02,.4,0]),ut(l,new cn(.5,6),c,[-.2,-3,2],[.02,.2,0]),this.islands.push({group:l,baseY:i,phase:n*.37,s:o})}}_motes(){const e=new Float32Array(570),n=new Float32Array(570),i=new Float32Array(190),r=new Dt("#ffe4a0"),o=new Dt("#8fe8ff");for(let u=0;u<190;u++){e[u*3]=(Math.random()-.5)*17,e[u*3+1]=.4+Math.random()*8,e[u*3+2]=-7+Math.random()*14;const h=Math.random()>.45?r:o;n[u*3]=h.r,n[u*3+1]=h.g,n[u*3+2]=h.b,i[u]=Math.random()*6.28}const a=new De;a.setAttribute("position",new Ve(e,3)),a.setAttribute("color",new Ve(n,3));const l=new zo({size:.16,map:On("rgba(255,255,255,1)","rgba(255,255,255,0)"),transparent:!0,opacity:.9,vertexColors:!0,depthWrite:!1,blending:nn,sizeAttenuation:!0}),c=new Wc(a,l);this.scene.add(c),this.motes={points:c,base:e.slice(),seed:i}}setHero(t,e=!1){const n=ti[t]||ti.liora;this.currentHero=t,this.heroModel&&(this.heroRoot.remove(this.heroModel),pi(this.heroModel));const i=$o(t,{lobby:!0});i.scale.setScalar(1.48),this.heroRoot.add(i),this.heroModel=i,this.heroRoot.rotation.y=0,this.accent.set(n.look.accent),this.accentRingMat.color.copy(this.accent),this.glowDiscMat.color.copy(this.accent),this.heroRim.color.set(n.look.accent),this.switchT=e?1:0,this.pulse=e?0:1,this.heroModel.userData.flash=e?0:.8}setPointer(t,e){this.pointer.tx=Math.max(-1,Math.min(1,t)),this.pointer.ty=Math.max(-1,Math.min(1,e))}resize(t,e){const n=t/e;this.camera.aspect=n,n<.8?(this.camera.fov=37,this.camera.position.set(0,2.95,12.6),this.camera.lookAt(0,2.42,.6)):n<1.25?(this.camera.fov=34,this.camera.position.set(.2,2.85,10.2),this.camera.lookAt(.05,2.25,.8)):(this.camera.fov=33,this.camera.position.set(.35,2.8,8.9),this.camera.lookAt(.05,2.2,.6)),this.camera.updateProjectionMatrix()}update(t){const e=this.time+=t,n=this.pointer;n.x+=(n.tx-n.x)*Math.min(1,t*2.5),n.y+=(n.ty-n.y)*Math.min(1,t*2.5),this.switchT<1&&(this.switchT=Math.min(1,this.switchT+t*3.4));const i=this.switchT,r=i<1?1-Math.pow(1-i,3):1,o=i<1?Math.sin(i*Math.PI)*.06:0;if(this.heroModel){const u=1.48*(.82+.18*r+o);this.heroModel.scale.setScalar(u),this.heroRoot.position.y=.52-(1-r)*.25,this.heroRoot.rotation.y=(1-r)*-.65+Math.sin(e*.35)*.1+n.x*.24,uh(this.heroModel,t,e,{lobby:!0,flash:Math.max(0,.8-e*0)*0}),this.heroModel.userData.flash=Math.max(0,this.heroModel.userData.flash-t*2.8),this.heroModel.userData.flash=Math.max(0,this.heroModel.userData.flash-t*2.8),this.heroModel.userData.flashMatOverride=null}this.pulse=Math.max(0,this.pulse-t*1.8);const a=1+this.pulse*.12+Math.sin(e*1.8)*.012;this.accentRing.scale.setScalar(3.78*a),this.accentRingMat.opacity=.55+Math.sin(e*2.2)*.18+this.pulse*.4,this.glowDiscMat.opacity=.16+Math.sin(e*1.7)*.05+this.pulse*.22;const l=this.camera.position.z,c=this.camera.aspect<.8;this.camera.position.x=.35+n.x*(c?.25:.5),this.camera.position.y=(c?2.95:2.8)+n.y*-.18+Math.sin(e*.5)*.035,this.camera.position.z=l,this.camera.lookAt(.05+n.x*(c?.08:.22),(c?2.42:2.2)-n.y*.08,.6),this.heroKey.intensity=15+Math.sin(e*2.3)*2.5,this.heroRim.intensity=20+Math.sin(e*1.7+1)*4;for(const u of this.clouds)u.group.position.x=u.baseX+Math.sin(e*u.speed*.4+u.phase)*2.6,u.group.position.y+=Math.sin(e*.4+u.phase)*5e-4;for(const u of this.islands)u.group.position.y=u.baseY+Math.sin(e*.55+u.phase)*.28,u.group.rotation.y=Math.sin(e*.22+u.phase)*.07;for(const u of this.banners)u.group.rotation.x=Math.sin(e*1.25+u.phase)*.06+.04;for(const u of this.runes)u.mesh.position.y=u.baseY+Math.sin(e*1.2+u.phase)*.22,u.mesh.rotation.y+=t*.7;if(this.beam&&(this.beam.material.opacity=.3+Math.sin(e*1.9)*.08,this.beam2.material.opacity=.08+Math.sin(e*1.3+1)*.035,this.beam3.material.opacity=.5+Math.sin(e*3.1)*.18,this.coreGlow.material.opacity=.8+Math.sin(e*2.2)*.14,this.halo1.rotation.z+=t*.12,this.halo2.rotation.z-=t*.09),this.motes){const u=this.motes.points.geometry.attributes.position.array;for(let h=0;h<u.length/3;h++){const d=this.motes.seed[h];u[h*3]=this.motes.base[h*3]+Math.sin(e*.32+d)*.55,u[h*3+1]=this.motes.base[h*3+1]+Math.sin(e*.5+d*1.7)*.6,u[h*3+2]=this.motes.base[h*3+2]+Math.cos(e*.27+d)*.4}this.motes.points.geometry.attributes.position.needsUpdate=!0,this.motes.points.material.opacity=.72+Math.sin(e*1.4)*.16}}}const Mc=3.75,Ta=11;function Es(s,t){const e=t==="outer"?_i.towerZ.outer:_i.towerZ.inner,n=s===0?e:-e;return{x:xe(n)+(s===0?Mc:-Mc),z:n}}function Pr(s){const t=s===0?_i.coreZ:-51;return{x:xe(t),z:t}}function yo(s){const t=s===0?59:-59;return{x:xe(t),z:t}}const $i=[{id:"redA",type:"red",x:xe(17.5)+13.4,z:17.5},{id:"blueA",type:"blue",x:xe(17.5)-13.4,z:17.5},{id:"redB",type:"red",x:xe(-17.5)+13.4,z:-17.5},{id:"blueB",type:"blue",x:xe(-17.5)-13.4,z:-17.5}];function Fg(s){return function(){s|=0,s=s+1831565813|0;let t=Math.imul(s^s>>>15,1|s);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function ge(s,t,e,n=[0,0,0],i=[0,0,0],r=[1,1,1]){const o=new oe(t,e);return o.position.set(...n),o.rotation.set(...i),typeof r=="number"?o.scale.setScalar(r):o.scale.set(...r),s.add(o),o}function Ms(s,t,e,n={}){const i=document.createElement("canvas");i.width=s,i.height=t,e(i.getContext("2d"),s,t);const r=new ko(i);return r.colorSpace=Be,r.anisotropy=4,n.repeat&&(r.wrapS=r.wrapT=Is,r.repeat.set(n.repeat[0],n.repeat[1])),n.wrapT&&(r.wrapT=Is),r}function yc(s,t,e,n,i,r=4){const o=[],a=[],l=[];let c=0;for(let h=t;h<=e+.001;h+=n,c++){const d=xe(h),m=d-s/2,g=d+s/2;if(o.push(m,i,h,g,i,h),a.push(0,(h-t)/r,1,(h-t)/r),c>0){const _=(c-1)*2,f=_+1,p=_+2,b=_+3;l.push(_,p,f,f,p,b)}}const u=new De;return u.setAttribute("position",new ee(o,3)),u.setAttribute("uv",new ee(a,2)),u.setIndex(l),u.computeVertexNormals(),u}function Og(s,t){const e=Fg(20261227),n={obstacles:t,campDefs:$i,animated:{}},i=Ms(256,256,(L,H,E)=>{L.fillStyle="#1a5136",L.fillRect(0,0,H,E);const x=["#256844","#144430","#2f7b4f","#1e5c3c","#38895a","#0f3b2a"];for(let D=0;D<1700;D++){L.strokeStyle=x[e()*x.length|0],L.globalAlpha=.25+e()*.5,L.lineWidth=1;const k=e()*H,Z=e()*E;L.beginPath(),L.moveTo(k,Z),L.lineTo(k+(e()-.5)*4,Z-2-e()*5),L.stroke()}L.globalAlpha=1;for(let D=0;D<14;D++)L.fillStyle=e()>.5?"#7cd6a0":"#ffe08a",L.beginPath(),L.arc(e()*H,e()*E,1.3,0,6.3),L.fill()},{repeat:[11,24]}),r=Ms(256,256,(L,H,E)=>{L.fillStyle="#6f7c69",L.fillRect(0,0,H,E);const x=4,D=4,k=H/D,Z=E/x,q=["#808b77","#74806c","#8a927e","#6a7565","#7c8672","#919987"];for(let nt=0;nt<x;nt++)for(let j=0;j<D;j++)L.fillStyle=q[e()*q.length|0],L.fillRect(j*k+1.5+(e()-.5)*2,nt*Z+1.5,k-3,Z-3),L.strokeStyle="rgba(35,48,36,0.35)",L.lineWidth=2,L.strokeRect(j*k+1.5,nt*Z+1.5,k-3,Z-3);for(let nt=0;nt<500;nt++)L.fillStyle=e()>.5?"rgba(255,255,255,0.05)":"rgba(20,30,20,0.09)",L.fillRect(e()*H,e()*E,2+e()*3,1+e()*2);L.strokeStyle="rgba(28,38,30,0.45)",L.lineWidth=1.5;for(let nt=0;nt<6;nt++){let j=e()*H,lt=e()*E;L.beginPath(),L.moveTo(j,lt);for(let vt=0;vt<4;vt++)j+=(e()-.5)*26,lt+=(e()-.5)*26,L.lineTo(j,lt);L.stroke()}for(const[nt,j]of[[0,26],[H-26,H]]){const lt=L.createLinearGradient(nt===0?0:H,0,nt===0?26:H-26,0);lt.addColorStop(0,"rgba(26,81,54,0.88)"),lt.addColorStop(1,"rgba(26,81,54,0)"),L.fillStyle=lt,L.fillRect(nt,0,j-nt,E);for(let vt=0;vt<26;vt++)L.fillStyle="rgba(47,123,79,0.8)",L.beginPath(),L.arc(nt===0?e()*24:H-e()*24,e()*E,2+e()*4,0,6.3),L.fill()}},{wrapT:!0}),o=Ms(256,256,(L,H,E)=>{const x=L.createLinearGradient(0,0,H,E);x.addColorStop(0,"#145a7a"),x.addColorStop(.5,"#1e7fa2"),x.addColorStop(1,"#155f80"),L.fillStyle=x,L.fillRect(0,0,H,E);for(let D=0;D<34;D++){L.strokeStyle=`rgba(160,235,255,${.08+e()*.25})`,L.lineWidth=1+e()*2;const k=e()*E,Z=e()*H;L.beginPath(),L.moveTo(Z,k),L.bezierCurveTo(Z+20,k-5,Z+40,k+5,Z+64,k),L.stroke()}for(let D=0;D<28;D++)L.fillStyle="rgba(220,250,255,0.4)",L.fillRect(e()*H,e()*E,1+e()*5,1)},{repeat:[5,1.6]}),a=Ms(256,128,(L,H,E)=>{L.fillStyle="#8d917f",L.fillRect(0,0,H,E);for(let x=0;x<2;x++)for(let D=0;D<5;D++)L.fillStyle=["#a3a691","#969b86","#8b907c","#aaad98"][e()*4|0],L.fillRect(D*(H/5)+2,x*(E/2)+2,H/5-4,E/2-4);L.fillStyle="rgba(224,190,110,0.65)",L.fillRect(0,0,H,5),L.fillRect(0,E-5,H,5)},{repeat:[1,2]}),l=new Ce({map:i,roughness:.94,metalness:0}),c=new oe(new cn(82,158),l);c.rotation.x=-Math.PI/2,c.receiveShadow=!0,s.add(c);const u=new Ce({color:"#233c2c",roughness:.95}),h=new oe(yc(10.9,-63,63,2,.022,4),u);s.add(h);const d=new Ce({map:r,roughness:.9,metalness:.02,side:ze}),m=new oe(yc(9.4,-63,63,2,.04,4),d);m.receiveShadow=!0,s.add(m);const g=-5.5,_=new Ce({map:o,color:"#a4e3f2",roughness:.16,metalness:.35,transparent:!0,opacity:.9}),f=new oe(new cn(80,6.6),_);f.rotation.x=-Math.PI/2,f.position.set(0,.065,g),s.add(f),n.animated.riverTex=o;const p=new Ce({color:"#6f7d66",roughness:.95});for(const L of[-3.75,3.75]){const H=new oe(new cn(80,1),p);H.rotation.x=-Math.PI/2,H.position.set(0,.052,g+L),s.add(H)}const b=Ct("#9aa08f",{roughness:.86}),M=Ct("#566158",{roughness:.9}),v=Ct("#e3b95f",{roughness:.3,metalness:.72}),T=new Ce({map:a,roughness:.82}),A=new Ot;s.add(A);for(let L=0;L<5;L++){const H=-10.3+L*2.05,E=xe(H),x=ge(A,new Te(9.9,.26,2.12),T,[E,.13,H]);x.receiveShadow=!0;for(const D of[-1,1])ge(A,new Te(.48,1,.5),b,[E+D*4.95,.5,H]),ge(A,new Te(.6,.16,.62),v,[E+D*4.95,1.05,H]),ge(A,new Te(.3,.2,2),b,[E+D*4.95,.72,H])}for(const[L,H]of[[-10.9,-1],[-10.9,1],[-.1,-1],[-.1,1]]){const E=xe(L)+H*4.95;ge(A,new zt(.26,.4,1.9,8),M,[E,1,L]),ge(A,new zt(.34,.28,.18,8),v,[E,2,L]),ge(A,new fn(.28,0),Ct("#8fe9ff",{emissive:"#5cd6ff",emissiveIntensity:2.2,roughness:.2}),[E,2.42,L],[0,0,0],[.8,1.3,.8]);const x=new xi(new jn({map:On("rgba(150,235,255,1)","rgba(70,190,255,0)"),transparent:!0,opacity:.8,depthWrite:!1,blending:nn}));x.position.set(E,2.42,L),x.scale.set(2.6,2.6,1),A.add(x)}for(const L of[-11.45,.45])ge(A,new Te(10.2,.44,.5),M,[xe(L),.12,L]);const C=L=>Ms(512,512,(H,E,x)=>{const D=E/2,k=x/2,Z=L===0?"#48b8ff":"#ff665c",q=L===0?"#1d4c9c":"#74222a",nt=H.createRadialGradient(D,k,10,D,k,E/2);nt.addColorStop(0,"#c8c9bc"),nt.addColorStop(.42,"#9da295"),nt.addColorStop(.6,"#727c72"),nt.addColorStop(.63,"#e9c16b"),nt.addColorStop(.72,q),nt.addColorStop(.9,"#35443f"),nt.addColorStop(.95,"#e9c16b"),nt.addColorStop(1,"#4b5b52"),H.fillStyle=nt,H.fillRect(0,0,E,x),H.strokeStyle="rgba(30,40,36,0.4)",H.lineWidth=2;for(let j=0;j<12;j++){const lt=j/12*Math.PI*2;H.beginPath(),H.moveTo(D+Math.cos(lt)*60,k+Math.sin(lt)*60),H.lineTo(D+Math.cos(lt)*E*.46,k+Math.sin(lt)*E*.46),H.stroke()}for(const[j,lt,vt]of[[E*.2,4,"#f2cf82"],[E*.32,6,Z],[E*.45,4,"#f2cf82"]])H.beginPath(),H.arc(D,k,j,0,Math.PI*2),H.strokeStyle=vt,H.lineWidth=lt,H.stroke();H.beginPath();for(let j=0;j<8;j++){const lt=j/8*Math.PI*2-Math.PI/2,vt=j%2?E*.12:E*.23;H.lineTo(D+Math.cos(lt)*vt,k+Math.sin(lt)*vt)}H.closePath(),H.fillStyle="rgba(242,207,130,0.5)",H.fill(),H.strokeStyle="#fff0bf",H.lineWidth=3,H.stroke()});for(const L of[0,1]){const H=Pr(L),E=new Ce({map:C(L),roughness:.62,metalness:.12}),x=new oe(new Qn(8.6,56),E);x.rotation.x=-Math.PI/2,x.position.set(H.x,.048,H.z),x.receiveShadow=!0,s.add(x);const D=yo(L),k=Ct(L===0?"#2b7ee8":"#d63f4a",{emissive:L===0?"#4fc4ff":"#ff6d5e",emissiveIntensity:.9,roughness:.18,metalness:.3,transparent:!0,opacity:.86});ge(s,new zt(3.2,3.4,.16,24),M,[D.x,.09,D.z]),ge(s,new zt(2.8,2.8,.1,24),k,[D.x,.19,D.z]),ge(s,new Je(3.2,.12,6,32),v,[D.x,.2,D.z],[Math.PI/2,0,0]);for(let q=0;q<5;q++){const nt=q/5*Math.PI*2+.4,j=D.x+Math.cos(nt)*3.9,lt=D.z+Math.sin(nt)*3.9;ge(s,new zt(.24,.34,1.5,6),b,[j,.8,lt]),ge(s,new fn(.24,0),k,[j,1.82,lt],[0,0,0],[.8,1.3,.8])}const Z=new xi(new jn({map:On(L===0?"rgba(140,220,255,1)":"rgba(255,170,140,1)","rgba(0,0,0,0)"),transparent:!0,opacity:.6,depthWrite:!1,blending:nn}));Z.position.set(D.x,1.2,D.z),Z.scale.set(8,8,1),s.add(Z),n.obstacles.push({x:H.x,z:H.z,r:2.7},{x:D.x,z:D.z,r:2.35,isFountain:!0})}for(const L of $i){const H=L.type==="red"?"#ff7b3d":"#54dcff",E=new oe(new Qn(3.6,28),new Ce({color:L.type==="red"?"#4d4034":"#31464c",roughness:.96}));E.rotation.x=-Math.PI/2,E.position.set(L.x,.047,L.z),s.add(E),ge(s,mh(.84,1,40),Oe(H,{opacity:.5,additive:!0}),[L.x,.075,L.z],[-Math.PI/2,0,0],3.55).castShadow=!1;for(let D=0;D<6;D++){const k=D/6*Math.PI*2+.3,Z=3.35+D%2*.22,q=L.x+Math.cos(k)*Z,nt=L.z+Math.sin(k)*Z,j=.65+D%3*.3;ge(s,new zt(.24,.4,j,6),M,[q,j/2,nt],[.08*(D%2?1:-1),k,.1]),ge(s,new fn(.13,0),Oe(H,{opacity:.85,additive:!0}),[q,j+.16,nt],[0,k,0],[.8,1.3,.8]).castShadow=!1}const x=L.z+(L.z>0?-3.9:3.9);ge(s,new zt(.07,.1,2.8,6),M,[L.x,1.4,x]),ge(s,new Te(.9,.6,.05),Ct(L.type==="red"?"#8f2f25":"#1f5a8f",{roughness:.8,side:ze}),[L.x+.45,2.35,x]),ge(s,new fn(.15,0),Ct(H,{emissive:H,emissiveIntensity:1.8}),[L.x,2.95,x])}for(const L of[-46,-33,-11,10,33,46])for(const H of[-1,1]){const E=xe(L)+H*8.2,x=L+(H>0?.8:-.8);n.obstacles.push({x:E,z:x,r:.95});const D=2.2+((L*7+H*13)%17+17)%17*.13;if(ge(s,new zt(1,1.25,.38,8),M,[E,.19,x]),ge(s,new zt(.62,.72,.25,8),b,[E,.5,x]),ge(s,new zt(.5,.58,D,8),b,[E,.62+D/2,x],[.04*H,.3,.05*H]),ge(s,new Je(.57,.085,6,14),v,[E,.95,x],[Math.PI/2,0,0]),ge(s,new zt(.58,.5,.24,8),v,[E+.03*H,.62+D+.05,x]),ge(s,new Ie(.48,.7,6),b,[E+.04,.95+D+.3,x],[.1,.4,.14],[1,1,.85]),(H+Math.round(L))%2===0){const k=Ct("#ffdd8a",{emissive:"#ffc75c",emissiveIntensity:2,roughness:.2});ge(s,new fn(.34,0),k,[E-H*.2,1.05+D+.55,x],[0,.4,0],[.7,1.35,.7]);const Z=new xi(new jn({map:On("rgba(255,225,150,1)","rgba(255,180,70,0)"),transparent:!0,opacity:.75,depthWrite:!1,blending:nn}));Z.position.set(E-H*.2,1.05+D+.55,x),Z.scale.set(3.6,3.6,1),s.add(Z)}ge(s,new Te(.3,1.7,.9),M,[E+.75*H,.75,x+.45],[.3,.5,.45*H])}const R=new Le,y=new Dt,S=(L,H,E=7.7,x=4.8,D=4.6)=>{if(Math.abs(L-xe(H))<E||Math.abs(L)>28.5||Math.abs(H)>61.5)return!1;for(const k of $i)if(Math.hypot(L-k.x,H-k.z)<x)return!1;for(const k of n.obstacles)if(Math.hypot(L-k.x,H-k.z)<Math.max(D,k.r+1.2))return!1;for(const k of[Es(0,"outer"),Es(0,"inner"),Es(1,"outer"),Es(1,"inner"),Pr(0),Pr(1)])if(Math.hypot(L-k.x,H-k.z)<D+1.8)return!1;return!0},P=(L,H,E,x,D,k,Z,q,nt,j)=>{R.position.set(E,x,D),R.rotation.set(0,nt,0),R.scale.set(k,Z,q),R.updateMatrix(),L.setMatrixAt(H,R.matrix),j&&L.setColorAt(H,y.set(j))},O=[];for(let L=0;L<900&&O.length<74;L++){const H=-28+e()*56,E=-60+e()*120;E>-12.5&&E<1.2||S(H,E,7.8,5,4.4)&&(O.some(x=>Math.hypot(x.x-H,x.z-E)<2.5)||O.push({x:H,z:E,h:2+e()*2.6,s:.75+e()*.65,c:e(),ry:e()*6.28}))}for(const L of O)n.obstacles.push({x:L.x,z:L.z,r:.55*L.s});const W=new Ce({color:"#6a4b36",roughness:.95,flatShading:!0}),G=new Ce({color:"#ffffff",roughness:.9,flatShading:!0}),$=new Xi(new zt(.24,.42,1,6),W,O.length),K=new Xi(new Nr(1.35,1),G,O.length*2),tt=["#1e6d4a","#2b8358","#399765","#206b57","#27795a","#44a36e","#1c6046"];O.forEach((L,H)=>{const E=2.4+L.h*.55;P($,H,L.x,E/2,L.z,L.s,E,L.s,L.ry,null);const x=tt[L.c*tt.length|0];P(K,H*2,L.x,E+.25*L.s,L.z,1.15*L.s,.95*L.s,1.15*L.s,L.ry,x),P(K,H*2+1,L.x+Math.cos(L.ry)*.7*L.s,E+.95*L.s,L.z+Math.sin(L.ry)*.7*L.s,.8*L.s,.72*L.s,.8*L.s,L.ry+1.2,tt[(L.c*3.7+.23)%1*tt.length|0])}),$.instanceMatrix.needsUpdate=!0,K.instanceMatrix.needsUpdate=!0,K.instanceColor&&(K.instanceColor.needsUpdate=!0),s.add($,K);const Y=[];for(let L=0;L<600&&Y.length<78;L++){const H=-56+e()*112,E=e()>.5?1:-1,x=xe(H)+E*(5.5+e()*2.7);H>-11.8&&H<.6||S(x,H,5.3,4.6,2.8)&&(Math.abs(x-xe(H))<5.25||Y.push({x,z:H,s:.65+e()*.55,c:e(),ry:e()*6.28}))}const ot=new Xi(new Nr(.85,1),new Ce({color:"#ffffff",roughness:.95,flatShading:!0}),Y.length),_t=["#2b8358","#37935f","#3ea26a","#246f52","#55a86d"];Y.forEach((L,H)=>P(ot,H,L.x,.48*L.s,L.z,L.s*1.15,L.s*.82,L.s,L.ry,_t[L.c*_t.length|0])),ot.instanceColor&&(ot.instanceColor.needsUpdate=!0),s.add(ot);const At=[];for(let L=0;L<400&&At.length<42;L++){const H=-27+e()*54,E=-59+e()*118;if(Math.abs(E+5.5)<2.4||Math.abs(H-xe(E))<5.6||Math.abs(E+5.5)<4.3&&Math.abs(H)<6.5||Math.abs(H-xe(E))>15&&Math.abs(E)>55||$i.some(k=>Math.hypot(H-k.x,E-k.z)<4.4)||n.obstacles.some(k=>Math.hypot(H-k.x,E-k.z)<k.r+1.1))continue;const D=.5+e()*.95;At.push({x:H,z:E,s:D,r:e()*6.28,c:e()}),Math.abs(H)<23&&n.obstacles.push({x:H,z:E,r:D*.62})}const Ht=new Xi(new kr(.8,0),new Ce({color:"#ffffff",roughness:.95,flatShading:!0}),At.length*2),se=["#7f8e8c","#6a7b7c","#8f9b94","#5d706f","#788a7e"];At.forEach((L,H)=>{P(Ht,H*2,L.x,.42*L.s,L.z,L.s,L.s*.8,L.s,L.r,se[L.c*se.length|0]),P(Ht,H*2+1,L.x+.55*L.s,.26*L.s,L.z+.3*L.s,L.s*.55,L.s*.5,L.s*.55,L.r+1,se[(L.c*2.3+.2)%1*se.length|0])}),Ht.instanceColor&&(Ht.instanceColor.needsUpdate=!0),s.add(Ht);const le=[];for(let L=0;L<500&&le.length<110;L++){const H=e()>.5?-9.4+e()*.8:-1.9+e()*.8,E=-26+e()*52;Math.abs(E-xe(H))<6.2||le.push({x:E,z:H,h:.8+e()*1,ry:e()*6.28,c:e()})}const jt=new Xi(new Ie(.07,1,5),new Ce({color:"#ffffff",roughness:.9,flatShading:!0}),le.length),J=["#3d8a5d","#2d7450","#4c9c68","#6aa86b"];le.forEach((L,H)=>P(jt,H,L.x,.25+L.h*.5,L.z,1,L.h,1,L.ry,J[L.c*J.length|0])),jt.instanceColor&&(jt.instanceColor.needsUpdate=!0),s.add(jt);const et=[];for(let L=0;L<400&&et.length<130;L++){const H=-56+e()*112,E=xe(H)+(e()>.5?1:-1)*(5+e()*16);Math.abs(H+5.5)<3.6||$i.some(x=>Math.hypot(E-x.x,H-x.z)<3.7)||Math.abs(E-xe(H))<4.9||et.push({x:E,z:H,s:.7+e()*.8,c:e(),h:.08+e()*.2})}const xt=new Xi(new fn(.13,0),new as({color:"#ffffff"}),et.length),Nt=["#ffe38d","#8ef0ff","#ff9bd2","#b7f7d0","#ffd36b"];et.forEach((L,H)=>P(xt,H,L.x,L.h,L.z,L.s,L.s,L.s,L.c*6,Nt[L.c*Nt.length|0])),xt.instanceColor&&(xt.instanceColor.needsUpdate=!0),s.add(xt);const St=190,Zt=new Float32Array(St*3),Ae=new Float32Array(St*3),I=new Float32Array(St),re=new Float32Array(St*3),kt=new Dt("#ffe38a"),It=new Dt("#8ff3ff"),bt=new Dt("#b9ffcb");for(let L=0;L<St;L++){const H=-58+Math.random()*116,E=xe(H)+(Math.random()-.5)*44,x=.5+Math.random()*4.2;re[L*3]=E,re[L*3+1]=x,re[L*3+2]=H,I[L]=Math.random()*6.28;const D=e()>.66?e()>.5?It:bt:kt;Ae[L*3]=D.r,Ae[L*3+1]=D.g,Ae[L*3+2]=D.b}Zt.set(re);const ue=new De;ue.setAttribute("position",new Ve(Zt,3)),ue.setAttribute("color",new Ve(Ae,3));const Et=new zo({size:.22,map:On("rgba(255,255,255,1)","rgba(255,255,255,0)"),transparent:!0,opacity:.9,vertexColors:!0,depthWrite:!1,blending:nn,sizeAttenuation:!0}),Gt=new Wc(ue,Et);return s.add(Gt),n.animated.fireflies={points:Gt,base:re,seeds:I},n}const ys=(s,t,e)=>Math.max(t,Math.min(e,s)),Bg=s=>document.getElementById(s),In=(s=0,t=0)=>new ft(s,t),zg=[[-4.1,46],[3.9,45.4],[-2,48.4],[2.3,47.8]];class kg{constructor({renderer:t,audio:e,portraits:n,selectedHeroId:i,onExit:r,onRematch:o}){this.renderer=t,this.audio=e,this.portraits=n||{},this.selectedHeroId=i||"liora",this.onExit=r,this.onRematch=o,this.scene=new Oo,this.scene.background=new Dt("#0c3436"),this.scene.fog=new zr("#0c3436",46,92),this.camera=new $e(42,1.6,.1,170),this.camera.position.set(0,22,62),this.canvas=t.domElement,this.active=!0,this.disposed=!1,this.ended=!1,this.paused=!1,this.modal=null,this.scoreTab=!1,this.time=0,this.matchTime=0,this.frame=0,this.uiAcc=0,this.minimapAcc=0,this.idSeq=1,this.teamKills=[0,0],this.firstBlood=!1,this.shake=0,this.winner=null,this.endReason="",this.camTarget=new U(xe(44),0,40),this.camLook=new U(xe(44),0,40),this.heroes=[],this.minions=[],this.towers={0:{},1:{}},this.cores={},this.structures=[],this.monsters=[],this.projectiles=[],this.zones=[],this.floats=[],this.floatPool=[],this.feedEls=[],this.announce={cur:null,until:0,queue:[]},this.nextWaveAt=.9,this.waveNo=0,this.autoPlay=!1,this.keys=new Set,this.joy={x:0,y:0,active:!1,id:null,cx:0,cy:0,radius:40},this.mouseNDC=new ft(0,0),this.aim=In(0,28),this.touchMode=!1,this.raycaster=new Hd,this.groundPlane=new $n(new U(0,1,0),0),this._v=new U,this._v2=new U,this._bound=[],this.dom={};for(const a of["world-bars","float-layer","minimap","score-blue","score-red","game-timer","hud-kda","hud-gold","hud-cs","kill-feed","announce","announce-main","announce-sub","game-hint","joystick","joy-knob","hero-hud","hud-portrait","hud-level","hud-hero-name","hud-role","hud-hp-fill","hud-hp-text","hud-mp-fill","hud-mp-text","hud-xp-fill","hud-xp-text","buff-bar","btn-recall","btn-heal","btn-attack","recall-cd","heal-cd","channel-bar","channel-text","channel-fill","respawn-overlay","respawn-count","respawn-time","respawn-tip","btn-pause","btn-shop","btn-score-toggle","btn-pause-resume","btn-pause-surrender","btn-pause-quit","modal-pause","modal-shop","modal-score","modal-end","shop-close","shop-gold","shop-grid","score-close","score-body","score-sub","end-title","end-sub","end-kda","end-gold","end-damage","end-time","end-score","end-hero","end-again","end-lobby","pause-score-line","shop-hint","respawn-icon"])this.dom[a.replace(/-([a-z])/g,(l,c)=>c.toUpperCase())]=Bg(a);this._initLights(),this._initWorld(),this._initStructures(),this._initHeroes(),this._initMonsters(),this._initAimIndicator(),this._initFloatPool(),this._initUI(),this._bindEvents();for(let a=0;a<24;a++)this._step(.05);this._snapCamera(),this.resize(),this._updateUI(.016)}_initLights(){this.scene.add(new qo(13234175,1456941,1.25));const t=new yi(16773328,2.55);t.castShadow=!0,t.shadow.mapSize.set(1024,1024),t.shadow.camera.left=-22,t.shadow.camera.right=22,t.shadow.camera.top=24,t.shadow.camera.bottom=-24,t.shadow.camera.near=1,t.shadow.camera.far=70,t.shadow.bias=-7e-4,t.shadow.normalBias=.04,this.scene.add(t,t.target),this.sun=t;const e=new yi(7854591,.9);e.position.set(-14,10,-18),this.scene.add(e)}_initWorld(){this.obstacles=[],this.world=Og(this.scene,this.obstacles);const t={0:yo(0),1:yo(1)};this.fountains=t}_initAimIndicator(){const t=new Ot,e=new oe(new Ji(.62,.78,32),Oe("#ffe08a",{opacity:.9}));e.rotation.x=-Math.PI/2;const n=new oe(new Qn(.14,16),Oe("#fff2c4",{opacity:.9}));n.rotation.x=-Math.PI/2;const i=new oe(new Ji(.28,.33,24),Oe("#ffe08a",{opacity:.5}));i.rotation.x=-Math.PI/2;const r=new oe(new Ie(.2,.46,3),Oe("#ffe08a",{opacity:.85}));r.rotation.x=Math.PI/2,r.position.set(0,.02,.98),r.rotation.z=Math.PI,t.add(e,n,i,r),t.position.y=.1,this.scene.add(t),this.aimIndicator=t}_initFloatPool(){for(let t=0;t<44;t++){const e=document.createElement("div");e.className="float-num",this.dom.floatLayer.appendChild(e),this.floatPool.push({el:e,busy:!1})}}resize(){const t=window.innerWidth,e=window.innerHeight;this.camera.aspect=t/e,this.portrait=this.camera.aspect<.8,this.camera.fov=this.portrait?45:42,this.camera.updateProjectionMatrix(),this.viewW=t,this.viewH=e}_snapCamera(){const t=this.player;if(!t)return;const e=this.portrait?{y:27.5,z:23,look:3.8}:{y:21.5,z:17.5,look:4.6};this.camTarget.set(t.pos.x,e.y,t.pos.y+e.z),this.camLook.set(t.pos.x+t.facing.x*1.4,.6,t.pos.y-e.look),this.camera.position.copy(this.camTarget),this.camera.lookAt(this.camLook)}_on(t,e,n,i){t.addEventListener(e,n,i),this._bound.push([t,e,n,i])}dispose(){if(!this.disposed){this.disposed=!0,this.active=!1;for(const[t,e,n,i]of this._bound)t.removeEventListener(e,n,i);this._bound=[],this._resetJoystick();for(const t of this.heroes)this.dom.worldBars.removeChild(t.barEl),pi(t.model),this.scene.remove(t.model);for(const t of this.minions)t.barEl?.parentNode&&t.barEl.remove(),this.scene.remove(t.model);for(const t of this.structures)this.dom.worldBars.removeChild(t.barEl),pi(t.model),this.scene.remove(t.model);for(const t of this.monsters)this.dom.worldBars.removeChild(t.barEl),pi(t.model),this.scene.remove(t.model);for(const t of this.projectiles)this.scene.remove(t.mesh);for(const t of this.zones)this.scene.remove(t.group);for(const t of this.floatPool)t.el.remove();this.dom.killFeed.innerHTML="",pi(this.scene)}}_initStructures(){for(const t of[0,1]){for(const i of["outer","inner"]){const r=Es(t,i),o=i==="outer"?2500:2900,a={id:this.idSeq++,kind:"tower",team:t,tier:i,pos:In(r.x,r.z),radius:1.65,hp:o,maxHp:o,dead:!1,invulnerable:!1,range:Ta,nextAttackAt:0,target:null,retargetAt:0,barY:8,model:Cg(t),name:i==="outer"?"Outer Tower":"Inner Tower",hitFlash:0,deadAt:0,lastHitTime:-10};a.model.position.set(r.x,0,r.z),this.scene.add(a.model),a.model.traverse(u=>{u.isMesh&&(u.castShadow=!1)}),this.obstacles.push({x:r.x,z:r.z,r:1.75,structure:!0});const l=Oe(t===0?"#54c8ff":"#ff635c",{opacity:.34,additive:!0}),c=new oe(new Ji(Ta-.18,Ta,72),l);c.rotation.x=-Math.PI/2,c.position.set(r.x,.13,r.z),c.visible=!1,this.scene.add(c),a.rangeRing=c,this.towers[t][i]=a,this.structures.push(a),this._createBar(a)}const e=Pr(t),n={id:this.idSeq++,kind:"core",team:t,pos:In(e.x,e.z),radius:2.75,hp:4200,maxHp:4200,dead:!1,invulnerable:!0,barY:9.6,model:Pg(t),name:t===0?"Dawn Core":"Ember Core",hitFlash:0,deadAt:0,lastHitTime:-10};n.model.position.set(e.x,0,e.z),this.scene.add(n.model),n.model.traverse(i=>{i.isMesh&&(i.castShadow=!1)}),this.cores[t]=n,this.structures.push(n),this._createBar(n)}this._refreshInvulnerability()}_refreshInvulnerability(){for(const t of[0,1]){const e=this.towers[t],n=this.cores[t];e.outer.invulnerable!==!1&&(e.outer.invulnerable=!1);const i=e.outer.dead;e.inner.invulnerable!==i&&(e.inner.invulnerable=i);const r=!e.inner.dead;n.invulnerable!==r&&(n.invulnerable=r);for(const o of[e.outer,e.inner,n])o.barEl&&this._refreshBar(o)}}_createBar(t){const e=document.createElement("div");return t.kind==="hero"?(e.className=`wbar hero team-${t.team} ${t.isPlayer?"is-player ally":t.team===this.player?.team?"ally":"enemy"}`,e.innerHTML=`<div class="wbar-top">${t.isPlayer?'<em class="you">YOU</em>':""}<span class="wlv">1</span><span class="wname">${t.hero.name}</span></div><div class="wbar-hp"><i></i><b class="wsh"></b></div><div class="wbar-mp"><i></i></div>`):t.kind==="monster"?(e.className=`wbar monster ${t.buffType}`,e.innerHTML=`<div class="wbar-top"><span class="wlv buff">${t.buffType==="red"?"DMG":"CDR"}</span><span class="wname">${t.name}</span></div><div class="wbar-hp"><i></i></div>`):(e.className=`wbar ${t.kind} team-${t.team}`,e.innerHTML=`<div class="wbar-top"><span class="wname">${t.name}</span><span class="wtag"></span></div><div class="wbar-hp"><i></i><b class="wsh"></b></div>`),this.dom.worldBars.appendChild(e),t.barEl=e,t.barFill=e.querySelector(".wbar-hp > i"),t.barSh=e.querySelector(".wsh"),t.barMpFill=e.querySelector(".wbar-mp > i"),t.barLv=e.querySelector(".wlv"),t.barTag=e.querySelector(".wtag"),e}_initHeroes(){const t=Gr.filter(o=>o.id!==this.selectedHeroId).map(o=>o.id),e=[this.selectedHeroId,...t.slice(0,4)],n=[t[4],...t.slice(0,4)],i=46;this._createHero(e[0],0,!0,xe(i),i,0),zg.forEach(([o,a],l)=>this._createHero(e[l+1],0,!1,xe(a)+o,a,l+1));const r=[[3.9,46.6],[-3.8,46],[2.1,49],[-2.2,48.4],[0,46.2]];n.forEach((o,a)=>{const[l,c]=r[a];this._createHero(o,1,!1,xe(-c)+l,-c,a+5)}),this.blueRoster=e,this.redRoster=n}_createHero(t,e,n,i,r,o){const a=ti[t],l=$o(t,{lobby:!1});l.scale.setScalar(1.2),l.position.set(i,0,r);const c=In(0,e===0?-1:1);l.rotation.y=Math.atan2(c.x,c.y),l.traverse(h=>{h.isMesh&&(h.castShadow=n)}),this.scene.add(l);const u={id:this.idSeq++,kind:"hero",heroId:t,hero:a,team:e,isPlayer:n,name:a.name,slot:o,pos:In(i,r),facing:c,radius:.64,level:1,xp:0,gold:500,goldEarned:500,items:[],kills:0,deaths:0,assists:0,cs:0,damageDealt:0,streak:0,dead:!1,respawnAt:0,deathAnim:0,stunUntil:0,slowUntil:0,slowPct:0,hasteUntil:0,hastePct:0,shield:0,shieldUntil:0,hot:null,channel:null,dash:null,attackCooldown:0,attackAnim:0,castAnim:0,castLockUntil:0,flashT:0,cds:[0,0,0],cdMax:[1,1,1],healCd:0,recallCd:0,buffs:{redUntil:0,blueUntil:0},lastDamagedTime:-99,lastDealtTime:-99,contributors:new Map,moving:!1,moveInput:In(),model:l,barY:3.25,stats:{},maxHp:1,maxMp:1,hp:1,mp:1,shopCount:0,ai:{laneSide:[.5,2.4,-2.2,1.5,-1,0][o%6],retargetAt:0,nextSkillAt:0,shopAt:1+Math.random()*2.5,retreat:!1,strafeDir:Math.random()>.5?1:-1,target:null,seed:Math.random()*6}};this._recalcStats(u,!0),this.heroes.push(u),this._createBar(u),n&&(this.player=u)}_recalcStats(t,e=!1){const n=t.hero.base,i=t.level-1,r=t.stats;r.maxHp=n.hp+n.hpLv*i,r.maxMp=n.mp+n.mpLv*i,r.attack=n.attack+n.attackLv*i,r.power=n.power+n.powerLv*i,r.armor=n.armor+n.armorLv*i,r.mr=n.mr+n.mrLv*i,r.attackSpeed=n.attackSpeed+(n.attackSpeedLv||0)*i,r.range=n.range,r.moveSpeed=n.moveSpeed,r.cdr=0,r.lifesteal=0,r.moveSpeedPct=0,r.mpRegen=(n.mpRegen||2.2)+(n.mpRegen||2.2)*.09*i;for(const o of t.items){const a=o.stats;r.maxHp+=a.maxHp||0,r.maxMp+=a.maxMp||0,r.attack+=a.attack||0,r.power+=a.power||0,r.armor+=a.armor||0,r.mr+=a.mr||0,r.attackSpeed+=a.attackSpeed||0,r.cdr+=a.cdr||0,r.lifesteal+=a.lifesteal||0,r.moveSpeedPct+=a.moveSpeedPct||0}if(r.moveSpeed*=1+r.moveSpeedPct,r.cdr=Math.min(.4,r.cdr),r.attackSpeed=Math.min(2.7,r.attackSpeed),e)t.maxHp=r.maxHp,t.maxMp=r.maxMp,t.hp=r.maxHp,t.mp=r.maxMp;else{const o=r.maxHp-t.maxHp,a=r.maxMp-t.maxMp;t.maxHp=r.maxHp,t.maxMp=r.maxMp,o>0&&(t.hp+=o),a>0&&(t.mp+=a),t.hp=Math.min(t.maxHp,t.hp),t.mp=Math.min(t.maxMp,t.mp)}}_initMonsters(){for(const t of $i){const e=Ig(t.type);e.position.set(t.x,0,t.z),e.rotation.y=t.z>0?Math.PI:0,e.traverse(i=>{i.isMesh&&(i.castShadow=!1)}),this.scene.add(e);const n={id:this.idSeq++,kind:"monster",team:-1,neutral:!0,camp:t,buffType:t.type,pos:In(t.x,t.z),home:In(t.x,t.z),radius:1.15,hp:860,maxHp:860,attack:40,range:2.9,attackSpeed:.8,moveSpeed:4.6,attackCooldown:0,attackAnim:0,state:"idle",target:null,dead:!1,respawnAt:0,deathAnim:0,model:e,barY:4.1,name:t.type==="red"?"Infernal Golem":"Azure Sentinel",buffTypeLabel:t.type==="red"?"DMG":"CDR",def:18,lastProvoked:-99,facing:In(0,1),moving:!1};this.scene.add(e),this.monsters.push(n),this._createBar(n)}}_initUI(){const t=this.player,e=t.hero;this.dom.hudPortrait.innerHTML=Ds(e,this.portraits,"hud-avatar"),this.dom.hudHeroName.textContent=e.name,this.dom.hudRole.textContent=e.role.toUpperCase(),this.dom.heroHud.style.setProperty("--accent",e.look.accent),this.dom.respawnIcon.innerHTML=Ds(e,this.portraits,"respawn-avatar"),document.querySelectorAll("[data-ic]").forEach(n=>{n.innerHTML=Fn(n.dataset.ic)}),this.skillBtns=[...document.querySelectorAll(".skill-btn")];for(const n of this.skillBtns){const i=Number(n.dataset.skill),r=e.skills[i];n.querySelector(".skill-ic").innerHTML=Fn(r.icon),n.querySelector(".skill-name").textContent=r.name,n.querySelector(".skill-cost").textContent=r.mana,n.style.setProperty("--sc",r.color),n.classList.add(`s${i}`)}this.dom.gameHint.innerHTML='<span class="hint-desktop">WASD move · Mouse aim · Click / Space attack · Q E R skills · F Regen · B Recall · P Shop · Tab Scores · Esc Menu</span><span class="hint-touch">Left stick to move · Right buttons to cast · Push with minions and shatter the enemy Core</span>',this.dom.endHero.innerHTML=Ds(e,this.portraits,"end-avatar"),this.dom.endHero.insertAdjacentHTML("beforeend",`<div><b>${e.name}</b><span>${e.title} · ${e.role}</span></div>`),this.dom.scoreBlue.textContent="0",this.dom.scoreRed.textContent="0",this.dom.minimap.width=280,this.dom.minimap.height=360,this.mm=this.dom.minimap.getContext("2d")}_bindEvents(){this._on(window,"keydown",n=>this._onKeyDown(n)),this._on(window,"keyup",n=>this._onKeyUp(n)),this._on(window,"blur",()=>{this.keys.clear(),this._resetJoystick()}),this._on(window,"pointerdown",n=>{n.pointerType==="touch"&&(this.touchMode=!0)},!0),this._on(this.canvas,"pointermove",n=>this._onPointerMove(n)),this._on(this.canvas,"pointerdown",n=>this._onCanvasDown(n)),this._on(this.canvas,"contextmenu",n=>n.preventDefault());const t=this.dom.joystick;this._on(t,"pointerdown",n=>{if(this.modal||this.ended)return;n.preventDefault();const i=t.getBoundingClientRect();this.joy.cx=i.left+i.width/2,this.joy.cy=i.top+i.height/2,this.joy.radius=i.width*.34,this.joy.id=n.pointerId,this.joy.active=!0;try{t.setPointerCapture(n.pointerId)}catch{}this._joyMove(n)}),this._on(t,"pointermove",n=>{this.joy.active&&n.pointerId===this.joy.id&&(n.preventDefault(),this._joyMove(n))});const e=n=>{n.pointerId===this.joy.id&&this._resetJoystick()};this._on(t,"pointerup",e),this._on(t,"pointercancel",e);for(const n of this.skillBtns)this._on(n,"pointerdown",i=>{i.preventDefault(),!(this.modal||this.ended)&&this.playerCast(Number(n.dataset.skill),i.pointerType==="touch"||this.touchMode)});this._on(this.dom.btnAttack,"pointerdown",n=>{n.preventDefault(),!(this.modal||this.ended)&&this.playerBasicAttack(!0,n.pointerType==="touch"||this.touchMode)}),this._on(this.dom.btnHeal,"pointerdown",n=>{n.preventDefault(),!(this.modal||this.ended)&&this.playerHeal()}),this._on(this.dom.btnRecall,"pointerdown",n=>{n.preventDefault(),!(this.modal||this.ended)&&this.playerRecall()}),this._on(this.dom.btnPause,"click",()=>{!this.modal&&!this.ended&&this.openModal("pause")}),this._on(this.dom.btnShop,"click",()=>{!this.modal&&!this.ended&&this.openModal("shop")}),this._on(this.dom.btnScoreToggle,"click",()=>{this.ended||(this.modal==="score"?(this.scoreTab=!1,this.closeModal()):this.modal||(this.scoreTab=!1,this.openModal("score")))}),this._on(this.dom.btnPauseResume,"click",()=>this.closeModal()),this._on(this.dom.btnPauseSurrender,"click",()=>{this.ended||(this.closeModal(),this._endMatch(Er(this.player.team),"surrender"))}),this._on(this.dom.btnPauseQuit,"click",()=>this.onExit?.()),this._on(this.dom.shopClose,"click",()=>this.closeModal()),this._on(this.dom.scoreClose,"click",()=>this.closeModal()),this._on(this.dom.endAgain,"click",()=>this.onRematch?.()),this._on(this.dom.endLobby,"click",()=>this.onExit?.()),this._on(this.dom.shopGrid,"click",n=>{const i=n.target.closest("[data-buy]");i&&!i.disabled&&this._buyPlayerItem(i.dataset.buy)})}_onKeyDown(t){if(!this.active)return;const e=t.code;if(e==="Escape"){if(t.preventDefault(),this.ended)return;this.modal?this.closeModal():this.openModal("pause");return}if(!this.ended){if(e==="Tab"){if(t.preventDefault(),this.modal==="score"||this.modal)return;this.scoreTab=!0,this.openModal("score");return}if(!this.modal){switch(e){case"KeyQ":case"Digit1":t.repeat||this.playerCast(0,!1),t.preventDefault();return;case"KeyE":case"Digit2":t.repeat||this.playerCast(1,!1),t.preventDefault();return;case"KeyR":case"Digit3":t.repeat||this.playerCast(2,!1),t.preventDefault();return;case"Space":t.preventDefault(),t.repeat||this.playerBasicAttack(!0,!1);return;case"KeyF":t.repeat||this.playerHeal();return;case"KeyB":t.repeat||this.playerRecall();return;case"KeyP":case"KeyV":t.repeat||this.openModal("shop");return}this.keys.add(e)}}}_onKeyUp(t){this.keys.delete(t.code),t.code==="Tab"&&this.scoreTab&&this.modal==="score"&&(this.scoreTab=!1,this.closeModal())}_onPointerMove(t){if(t.pointerType!=="mouse")return;this.touchMode=!1;const e=this.canvas.getBoundingClientRect();this.mouseNDC.x=(t.clientX-e.left)/e.width*2-1,this.mouseNDC.y=-((t.clientY-e.top)/e.height)*2+1,this._updateAimFromMouse()}_onCanvasDown(t){if(!(this.modal||this.ended)&&t.pointerType==="mouse"&&t.button===0){const e=this.canvas.getBoundingClientRect();this.mouseNDC.x=(t.clientX-e.left)/e.width*2-1,this.mouseNDC.y=-((t.clientY-e.top)/e.height)*2+1,this._updateAimFromMouse(),this.playerBasicAttack(!0,!1)}}_updateAimFromMouse(){this.raycaster.setFromCamera(this.mouseNDC,this.camera);const t=this.raycaster.ray.intersectPlane(this.groundPlane,this._v);t&&(this.aim.x=ys(t.x,_i.minX,_i.maxX),this.aim.y=ys(t.z,_i.minZ,_i.maxZ))}_joyMove(t){let e=t.clientX-this.joy.cx,n=t.clientY-this.joy.cy;const i=Math.hypot(e,n),r=this.joy.radius||40;i>r&&(e*=r/i,n*=r/i),this.joy.x=e/r,this.joy.y=n/r,this.dom.joyKnob.style.transform=`translate(${e}px, ${n}px)`}_resetJoystick(){this.joy.x=0,this.joy.y=0,this.joy.active=!1,this.joy.id=null,this.dom.joyKnob&&(this.dom.joyKnob.style.transform="translate(0px, 0px)")}_playerInput(){let t=0,e=0;const n=this.keys;(n.has("KeyW")||n.has("ArrowUp"))&&(e-=1),(n.has("KeyS")||n.has("ArrowDown"))&&(e+=1),(n.has("KeyA")||n.has("ArrowLeft"))&&(t-=1),(n.has("KeyD")||n.has("ArrowRight"))&&(t+=1),Math.hypot(this.joy.x,this.joy.y)>.14&&(t+=this.joy.x,e+=this.joy.y);const i=Math.hypot(t,e);return i>1&&(t/=i,e/=i),{x:t,z:e,len:Math.min(1,i)}}_dist(t,e,n,i){return Math.hypot(t-n,e-i)}_nearPlayer(t,e,n=28){return!!this.player&&this._dist(t,e,this.player.pos.x,this.player.pos.y)<=n}_fmtTime(t){const e=Math.max(0,Math.floor(t));return`${String(Math.floor(e/60)).padStart(2,"0")}:${String(e%60).padStart(2,"0")}`}_enemyHeroes(t){const e=[];for(const n of this.heroes)n.team!==t&&!n.dead&&e.push(n);return e}_allyHeroes(t,e=!1){const n=[];for(const i of this.heroes)i.team===t&&(e||!i.dead)&&n.push(i);return n}_skillVictims(t,e,n,i,r=[]){r.length=0;const o=a=>this._dist(a.pos.x,a.pos.y,e,n)<=i+(a.radius||0)*.5;for(const a of this.heroes)a.team!==t&&!a.dead&&o(a)&&r.push(a);for(const a of this.minions)a.team!==t&&!a.dead&&o(a)&&r.push(a);for(const a of this.monsters)!a.dead&&o(a)&&r.push(a);return r}_nearestEnemy(t,e,n,i,r={}){const{structures:o=!0,monsters:a=!0,minions:l=!0,heroes:c=!0,fromPos:u=!1}=r;let h=null,d=i;const m=(g,_,f)=>{if(!g||g.dead)return;const p=this._dist(_,f,e,n);p<d&&(d=p,h=g)};if(c)for(const g of this.heroes)g.team!==t.team&&!g.dead&&m(g,u?t.pos.x:g.pos.x,u?t.pos.y:g.pos.y);if(l)for(const g of this.minions)g.team!==t.team&&!g.dead&&m(g,u?t.pos.x:g.pos.x,u?t.pos.y:g.pos.z);if(a)for(const g of this.monsters)g.dead||m(g,u?t.pos.x:g.pos.x,u?t.pos.y:g.pos.z);if(o)for(const g of this.structures)g.team===t.team||g.dead||g.invulnerable||m(g,u?t.pos.x:g.pos.x,u?t.pos.y:g.pos.z);return h}_colDist(t,e,n){const i=(t.kind==="hero",t.pos.x),r=t.kind==="hero"?t.pos.y:t.pos.z;return this._dist(i,r,e,n)}_floatText(t,e,n,i,r="phys"){if(!this.floatPool||!this.floatPool.length)return;let o=this.floatPool.find(a=>!a.busy);if(!o){o=this.floatPool[0];for(const a of this.floatPool)a.born<o.born&&(o=a)}o.busy=!0,o.born=this.time,o.x=t,o.y=e,o.z=n,o.life=r==="big"||r==="info"||r==="immune"?1.2:.92,o.rise=r==="gold"?26:42,o.el.className=`float-num ${r}`,o.el.textContent=i,o.el.style.opacity="0"}_updateFloats(){if(!this.floatPool)return;const t=this.viewW||window.innerWidth,e=this.viewH||window.innerHeight,n=this._pv||(this._pv=new U);for(const i of this.floatPool){if(!i.busy){i.el.style.opacity!=="0"&&(i.el.style.opacity="0");continue}const r=this.time-i.born;if(r>=i.life){i.busy=!1,i.el.style.opacity="0";continue}if(n.set(i.x,i.y,i.z).project(this.camera),n.z>1||n.z<-1){i.el.style.opacity="0";continue}const o=(n.x*.5+.5)*t,a=(-n.y*.5+.5)*e-r*i.rise,l=r<.12?.72+r/.12*.46:1.18-Math.min(1,(r-.12)/.2)*.18,c=r>i.life*.65?1-(r-i.life*.65)/(i.life*.35):Math.min(1,r/.06+.3);i.el.style.left=`${o}px`,i.el.style.top=`${a}px`,i.el.style.opacity=String(Math.max(0,c)),i.el.style.transform=`translate(-50%, -50%) scale(${l.toFixed(3)})`}}_refreshBar(t){if(!t||!t.barEl)return;const e=ys(t.hp/t.maxHp,0,1)*100;t.barFill&&(t.barFill.style.width=`${e}%`),t.kind==="hero"?(t.barSh&&(t.barSh.style.width=`${ys(t.shield/t.maxHp,0,1)*100}%`),t.barMpFill&&(t.barMpFill.style.width=`${ys(t.mp/t.maxMp,0,1)*100}%`),t.barLv&&(t.barLv.textContent=String(t.level))):(t.kind==="tower"||t.kind==="core")&&t.barTag&&(t.barTag.textContent=t.invulnerable?"SHIELDED":"",t.barTag.classList.toggle("shield",!!t.invulnerable))}_projectBar(t,e,n,i){const r=this.viewW||window.innerWidth,o=this.viewH||window.innerHeight,a=this._pv||(this._pv=new U);if(a.set(e,n,i).project(this.camera),a.z>1||a.z<-1||a.x<-1.12||a.x>1.12||a.y<-1.12||a.y>1.12){t.classList.add("hidden");return}t.classList.remove("hidden"),t.style.left=`${(a.x*.5+.5)*r}px`,t.style.top=`${(-a.y*.5+.5)*o}px`}_updateBars(){const t=this.player;if(!t)return;const e=t.pos.x,n=t.pos.y;for(const i of this.heroes)if(i.barEl){if(i.dead){i.barEl.classList.add("hidden");continue}if(!i.isPlayer&&i.team!==t.team&&this._dist(i.pos.x,i.pos.y,e,n)>23&&this.time-i.lastDamagedTime>5&&this.time-i.lastDealtTime>5){i.barEl.classList.add("hidden");continue}this._projectBar(i.barEl,i.pos.x,i.barY,i.pos.y),i.barEl.style.opacity=i.team!==t.team?"0.95":"1"}for(const i of this.minions)if(i.barEl){if(i.dead){i.barEl.classList.add("hidden");continue}this._projectBar(i.barEl,i.pos.x,2.35,i.pos.z)}for(const i of this.structures)if(i.barEl){if(i.dead){i.barEl.classList.add("hidden");continue}this._projectBar(i.barEl,i.pos.x,i.barY,i.pos.z),i.kind==="tower"&&i.rangeRing&&(i.rangeRing.visible=!t.dead&&this._dist(i.pos.x,i.pos.y,e,n)<i.range+2.5)}for(const i of this.monsters)if(i.barEl){if(i.dead){i.barEl.classList.add("hidden");continue}if(this._dist(i.pos.x,i.pos.y,e,n)>34&&i.state!=="combat"){i.barEl.classList.add("hidden");continue}this._projectBar(i.barEl,i.pos.x,i.barY,i.pos.y)}}_announce(t,e,n="gold",i=2.3){this.announce.queue.push({main:t,sub:e,kind:n,dur:i}),this.announce.queue.length>4&&this.announce.queue.shift()}_updateAnnounce(){const t=this.announce,e=this.dom.announce;if(e){if(t.cur&&this.time>=t.cur.until&&(t.cur=null,e.classList.remove("show")),!t.cur&&t.queue.length){const n=t.queue.shift();t.cur={...n,start:this.time,until:this.time+n.dur},this.dom.announceMain.textContent=n.main,this.dom.announceSub.textContent=n.sub||"",e.classList.remove("blue","red","gold"),e.classList.add("show",n.kind||"gold"),this.audio?.sfx("announce",{vol:.8})}t.cur&&(t.cur.start,this.time)}}_feed(t,e="gold",n=5){const i=document.createElement("div");for(i.className=`feed-item ${e}`,i.innerHTML=t,this.dom.killFeed.prepend(i),this.feedEls.push({el:i,until:this.time+n,outAt:0});this.feedEls.length>5;)this.feedEls.shift().el.remove()}_updateFeed(){for(let t=this.feedEls.length-1;t>=0;t--){const e=this.feedEls[t];!e.outAt&&this.time>=e.until&&(e.outAt=this.time+.42,e.el.classList.add("out")),e.outAt&&this.time>=e.outAt&&(e.el.remove(),this.feedEls.splice(t,1))}}_grantGold(t,e,n=!1){!t||t.dead||e<=0||(t.gold+=e,t.goldEarned+=e,n&&this._floatText(t.pos.x,3.3,t.pos.y,`+${Math.round(e)}`,"gold"))}_grantXp(t,e){if(!t||t.dead||e<=0||t.level>=15)return;t.xp+=e;let n=!1;for(;t.level<15&&t.xp>=mc(t.level);)t.xp-=mc(t.level),t.level++,n=!0;t.level>=15&&(t.xp=0),n&&(this._recalcStats(t),t.dead||(t.hp=Math.min(t.maxHp,t.hp+t.maxHp*.16),t.mp=Math.min(t.maxMp,t.mp+t.maxMp*.16)),this._floatText(t.pos.x,3.7,t.pos.y,`LEVEL ${t.level}`,"big"),t.isPlayer?(this.audio?.sfx("levelup"),t.level===4&&this._announce("ULTIMATE UNLOCKED",`${t.hero.skills[2].name} is ready to cast`,"gold")):t.team===this.player.team&&this.audio?.sfx("levelup",{vol:.22}),this._refreshBar(t))}_healEntity(t,e,n=null,i={}){if(!t||t.dead||t.kind!=="hero"||e<=0)return 0;const r=t.hp;t.hp=Math.min(t.maxHp,t.hp+e);const o=t.hp-r;return o>.8&&!i.silent&&this._floatText(t.pos.x,3.3,t.pos.y,`+${Math.round(o)}`,"heal"),o>0&&this._refreshBar(t),o}_applyShield(t,e,n=4){!t||t.dead||e<=0||(t.shield=Math.min(t.maxHp*.8,t.shield+e),t.shieldUntil=Math.max(t.shieldUntil||0,this.time+n),(t.isPlayer||t.shield>=1)&&this._floatText(t.pos.x,3.5,t.pos.y,`+${Math.round(e)} SHIELD`,"shield"),this._refreshBar(t))}_applySlow(t,e,n){!t||t.dead||t.kind!=="hero"&&t.kind!=="monster"||(t.slowUntil>this.time?t.slowPct=Math.max(t.slowPct,e):t.slowPct=e,t.slowUntil=Math.max(t.slowUntil,this.time+n))}_applyStun(t,e){!t||t.dead||t.kind!=="hero"&&t.kind!=="monster"||(t.stunUntil=Math.max(t.stunUntil||0,this.time+e),t.kind==="hero"&&(t.channel&&(this._interruptChannel(t),t.channel=null),t.isPlayer&&this._floatText(t.pos.x,3.7,t.pos.y,"STUNNED","info")))}_interruptChannel(t){t.channel&&(t.channel=null,t.isPlayer&&this._floatText(t.pos.x,3.6,t.pos.y,"Interrupted","info"))}_mitigate(t,e,n){let i=0;return t.kind==="hero"?i=n==="magic"?t.stats.mr:t.stats.armor:t.kind==="tower"||t.kind==="core"?i=n==="magic"?20:30:t.kind==="minion"?i=10:t.kind==="monster"&&(i=12),e*(100/(100+Math.max(0,i)))}_dealDamage(t,e,n="physical",i=null,r={}){if(!t||t.dead||e<=0)return 0;if((t.kind==="tower"||t.kind==="core")&&t.invulnerable)return(r.forceFloat||i?.isPlayer)&&this._floatText(t.pos.x,4.6,t.pos.z,"SHIELDED","immune"),0;if(t.kind==="hero"&&t.invulnUntil&&this.time<t.invulnUntil)return 0;let o=e;i&&i.kind==="hero"&&i.buffs.redUntil>this.time&&(o*=1.22);let l=this._mitigate(t,o,n),c=0;t.kind==="hero"&&t.shield>0&&t.shieldUntil>this.time&&(c=Math.min(t.shield,l),t.shield-=c,l-=c);const u=l;if(t.hp=Math.max(0,t.hp-u),t.lastDamagedTime=this.time,t.hitFlash=.14,t.kind==="hero"&&(i&&i.kind==="hero"&&t.contributors.set(i.id,this.time),t.channel&&this._interruptChannel(t),i&&i.kind==="hero"&&i.team!==t.team))for(const h of this.structures)h.kind!=="tower"||h.team!==t.team||h.dead||this._dist(h.pos.x,h.pos.y,i.pos.x,i.pos.y)<=h.range&&(h.forcedTarget=i,h.forcedUntil=this.time+2.2);if(t.kind==="monster"&&i&&i.kind==="hero"&&(t.state="combat",t.target=i,t.lastProvoked=this.time),i&&i.kind==="hero"&&(i.damageDealt+=u,i.lastDealtTime=this.time,r.basic&&i.stats.lifesteal>0&&u>0&&this._healEntity(i,u*i.stats.lifesteal,i,{silent:u*i.stats.lifesteal<4})),u>=1&&(r.floatAlways||i?.isPlayer||t.isPlayer)){const h=t.isPlayer?"player-hit":n==="magic"?"magic":"phys",d=String(Math.round(u));u>=1&&this._floatText(t.pos.x+(Math.random()-.5)*.6,t.barY?Math.min(t.barY*.72,3.2):2.4,t.kind==="hero"?t.pos.y:t.pos.z,d,h)}else c>=1&&(i?.isPlayer||t.isPlayer)&&this._floatText(t.pos.x,3.2,t.pos.y,"ABSORBED","shield");return t.hp<=0?this._killEntity(t,i):t.barEl&&this._refreshBar(t),u}_killEntity(t,e){!t||t.dead||(t.kind==="hero"?this._onHeroDeath(t,e):t.kind==="minion"?this._onMinionDeath(t,e):t.kind==="monster"?this._onMonsterDeath(t,e):(t.kind==="tower"||t.kind==="core")&&this._onStructureDeath(t,e))}_onHeroDeath(t,e){if(t.dead)return;t.dead=!0,t.hp=0,t.shield=0,t.shieldUntil=0,t.deathAt=this.time,t.deathAnim=0,t.deaths++,t.respawnAt=this.time+Ag(t.level),t.channel=null,t.dash=null,t.hot=null,t.chase=null,t.attackAnim=0,t.castAnim=0,t.moving=!1,t.moveInput.set(0,0),t.lastDamagedTime=this.time;const n=Er(t.team);let i=e&&e.kind==="hero"&&e.team===n?e:null;if(!i){let l=null,c=-1e9;for(const u of this.heroes){if(u.team!==n||u.dead)continue;const h=t.contributors.get(u.id);h!==void 0&&h>c&&(c=h,l=u)}l&&this.time-c<8&&(i=l)}const r=t.streak;if(t.streak=0,i){i.kills++,i.streak++;const l=150+t.level*10+Math.min(160,r*28);if(this._grantGold(i,l,!1),this._grantXp(i,110+t.level*22),this._floatText(i.pos.x,3.5,i.pos.y,`+${l}`,"gold"),i.streak===3||i.streak===5||i.streak===8||i.streak===12){const c=i.streak>=12?"LEGENDARY":i.streak>=8?"UNSTOPPABLE":i.streak>=5?"RAMPAGE":"DOMINATING";this._announce(`${i.name} IS ${c}!`,`${i.streak} kill streak`,i.team===0?"blue":"red")}}for(const l of this.heroes){if(l===i||l.dead||l.team!==n)continue;const c=t.contributors.get(l.id);c!==void 0&&this.time-c<8&&(l.assists++,this._grantGold(l,65,!1),this._grantXp(l,55))}this.teamKills[n]++,this.firstBlood?t.isPlayer?this._announce("YOU HAVE BEEN SLAIN",`${i?i.name:"The enemy"} claims your bounty`,"red",2.2):i&&i.isPlayer&&this._announce("ENEMY SLAIN",`${t.name} has fallen`,"gold",1.9):(this.firstBlood=!0,this._announce("FIRST BLOOD",`${i?i.name:"The hunt"} draws first blood`,"gold",2.6));const o=i?i.team===0?"#8fdcff":"#ff9d92":"#ffe6a3",a=t.team===0?"#8fdcff":"#ff9d92";this._feed(`${i?`<b style="color:${o}">${i.name}</b>`:"<b>Minions</b>"} <span class="f-ic">${Fn("sword")}</span> <b style="color:${a}">${t.name}</b>`,i?.isPlayer||t.isPlayer?"you":i?i.team===0?"blue":"red":"gold"),this.audio?.sfx(t.isPlayer?"death":"kill",{vol:t.isPlayer?1:.5}),this.shake=Math.max(this.shake,t.isPlayer?.55:.12),t.isPlayer&&(this.dom.respawnTip.textContent=Fr[Math.floor(Math.random()*Fr.length)]),this._refreshBar(t)}_onMinionDeath(t,e){if(t.dead)return;t.dead=!0,t.hp=0,t.barEl&&t.barEl.parentNode&&t.barEl.remove(),t.barEl=null,this.scene.remove(t.model),pi(t.model);const n=t.type==="siege"?62:t.type==="ranged"?36:44,i=t.type==="siege"?64:t.type==="ranged"?38:48;e&&e.kind==="hero"?(e.cs++,this._grantGold(e,n,!1),this._grantXp(e,i),e.isPlayer&&this._floatText(t.pos.x,2,t.pos.z,`+${n}`,"gold")):e&&e.owner&&e.owner.kind==="hero"&&(e.owner.cs++,this._grantGold(e.owner,n,!1),this._grantXp(e.owner,i));for(const r of this.heroes)r.dead||r.team!==Er(t.team)||r!==e&&this._dist(r.pos.x,r.pos.y,t.pos.x,t.pos.z)<7.5&&this._grantXp(r,i*.35)}_onMonsterDeath(t,e){if(t.dead)return;t.dead=!0,t.hp=0,t.state="dead",t.target=null,t.respawnAt=this.time+36,t.deathAnim=0;const n=e&&e.kind==="hero"?e:null;if(n){this._grantGold(n,90,!1),this._grantXp(n,130),this._floatText(n.pos.x,3.3,n.pos.y,"+90","gold"),t.buffType==="red"?(n.buffs.redUntil=this.time+48,this._floatText(n.pos.x,4.2,n.pos.y,"RED BUFF","big")):(n.buffs.blueUntil=this.time+48,n.mp=Math.min(n.maxMp,n.mp+n.maxMp*.3),this._floatText(n.pos.x,4.2,n.pos.y,"BLUE BUFF","magic"));const i=n.team===0?"#8fdcff":"#ff9d92";this._feed(`<b style="color:${i}">${n.name}</b> <span class="f-ic">${Fn("boom")}</span> ${t.name}`,n.isPlayer?"you":"gold")}this.audio?.sfx("kill",{vol:.35}),t.barEl&&(t.barEl.classList.add("hidden"),this._refreshBar(t))}_onStructureDeath(t,e){if(t.dead)return;t.dead=!0,t.hp=0,t.deadAt=this.time,t.forcedTarget=null,t.invulnerable=!1,t.kind==="tower"?Lg(t.model,!0):Dg(t.model,!0),t.rangeRing&&(t.rangeRing.visible=!1);const n=t.team===this.player.team;e&&e.kind==="hero"&&t.kind==="tower"&&(this._grantGold(e,170,!1),this._grantXp(e,100)),this.audio?.sfx("tower",{vol:n?.9:.75}),this.shake=Math.max(this.shake,t.kind==="core"?1.2:.8),t.kind==="tower"?(this._announce(n?"ALLIED TOWER DESTROYED":"TOWER DESTROYED",n?`${t.name} has fallen — defend your base!`:`Enemy ${t.name.toLowerCase()} shattered`,n?"red":"blue",2.1),this._feed(`${Fn("flag")} ${t.team===0?"Dawn":"Ember"} ${t.name.toLowerCase()} destroyed`,n?"red":"blue"),this._refreshInvulnerability()):(this._announce(t.team===0?"DAWN CORE SHATTERED":"EMBER CORE SHATTERED",t.team===0?"The Ember legion claims victory":"Victory for the Dawn!",t.team===0?"red":"blue"),this._refreshBar(t),this._endMatch(Er(t.team),"core"))}}class Hg{constructor(){this.ctx=null,this.master=null,this.musicGain=null,this.sfxGain=null,this.muted=!1,this.mode="off",this.timer=null,this.step=0,this.lastSfx=new Map;try{this.muted=localStorage.getItem("ml3d_muted")==="1"}catch{}}unlock(){if(this.ctx){this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{});return}try{const t=window.AudioContext||window.webkitAudioContext;if(!t)return;if(this.ctx=new t,this.master=this.ctx.createGain(),this.master.gain.value=this.muted?0:.6,this.master.connect(this.ctx.destination),this.musicGain=this.ctx.createGain(),this.musicGain.gain.value=.17,this.musicGain.connect(this.master),this.sfxGain=this.ctx.createGain(),this.sfxGain.gain.value=.42,this.sfxGain.connect(this.master),this.pendingMode){const e=this.pendingMode;this.pendingMode=null,this.setMode(e)}}catch{this.ctx=null}}setMuted(t){this.muted=!!t;try{localStorage.setItem("ml3d_muted",this.muted?"1":"0")}catch{}this.master&&this.ctx&&this.master.gain.setTargetAtTime(this.muted?0:.6,this.ctx.currentTime,.03)}toggle(){return this.setMuted(!this.muted),this.muted}setMode(t){if(!this.ctx){this.pendingMode=t,this.mode=t;return}if(this.mode=t,this.timer&&(clearInterval(this.timer),this.timer=null),t==="off"||this.muted)return;this.step=0;const e=t==="lobby"?430:310;this.timer=setInterval(()=>this._tick(),e)}_tick(){if(!this.ctx||this.muted||this.mode==="off"||this.ctx.state!=="running")return;const t=this.ctx.currentTime+.03,e=this.step++;if(this.mode==="lobby"){const n=[293.66,369.99,440,554.37,659.25,739.99,880,1108.73],i=[0,2,4,3,5,4,2,1,0,3,5,7,6,4,2,3],r=n[i[e%i.length]];this._note(r,.9,"triangle",.11,t,this.musicGain),e%4===0&&this._note(r/4,1.7,"sine",.2,t,this.musicGain),e%8===0&&(this._note(r*1.5,1.8,"sine",.06,t,this.musicGain),this._note(r*.75,1.2,"sine",.07,t+.21,this.musicGain))}else{const n=[110,110,130.81,98,110,110,146.83,123.47],i=n[e%n.length];e%2===0&&(this._note(i,.25,"sine",.32,t,this.musicGain),this._noise(.05,.05,180,t,this.musicGain)),e%4===1&&this._noise(.08,.04,2600,t,this.musicGain,.8),e%8===4&&this._note(i*2,.4,"triangle",.12,t,this.musicGain),e%16===12&&this._note(i*3,.7,"sawtooth",.045,t,this.musicGain,380)}}_note(t,e,n,i,r,o,a){const l=this.ctx;if(!l)return;const c=l.createOscillator(),u=l.createGain();c.type=n,c.frequency.setValueAtTime(t,r),a&&c.frequency.exponentialRampToValueAtTime(Math.max(30,a),r+e),u.gain.setValueAtTime(1e-4,r),u.gain.exponentialRampToValueAtTime(Math.max(2e-4,i),r+Math.min(.025,e*.2)),u.gain.exponentialRampToValueAtTime(1e-4,r+e),c.connect(u),u.connect(o||this.sfxGain),c.start(r),c.stop(r+e+.03)}_noise(t,e,n,i,r,o=.9){const a=this.ctx;if(!a)return;const l=Math.max(1,Math.floor(a.sampleRate*t)),c=a.createBuffer(1,l,a.sampleRate),u=c.getChannelData(0);for(let g=0;g<l;g++)u[g]=(Math.random()*2-1)*(1-g/l);const h=a.createBufferSource();h.buffer=c;const d=a.createBiquadFilter();d.type="bandpass",d.frequency.value=n,d.Q.value=o;const m=a.createGain();m.gain.value=e,h.connect(d),d.connect(m),m.connect(r||this.sfxGain),h.start(i)}sfx(t,e={}){if(!this.ctx||this.muted||this.ctx.state!=="running")return;const n=performance.now(),i=t==="hit"||t==="attack"?55:30;if(n-(this.lastSfx.get(t)||0)<i)return;this.lastSfx.set(t,n);const r=this.ctx.currentTime+.005,o=e.vol??1,a=(c,u,h,d,m,g=0)=>this._note(c,u,h,d*o,r+g,null,m),l=(c,u,h,d=0)=>this._noise(c,u*o,h,r+d);switch(t){case"hover":a(740,.05,"sine",.07);break;case"click":a(520,.07,"triangle",.2,760),a(1040,.08,"sine",.08,1300,.03);break;case"select":a(392,.12,"triangle",.22,523),a(784,.2,"sine",.14,1046,.08);break;case"error":a(180,.14,"sawtooth",.16,120),a(140,.18,"sawtooth",.12,90,.08);break;case"attack":l(.07,.16,1900),a(280,.06,"triangle",.1,160);break;case"hit":l(.08,.22,620+Math.random()*200),a(130,.08,"sine",.2,70);break;case"shot":a(820,.14,"triangle",.2,280),l(.08,.1,3200);break;case"magic":a(660,.2,"sine",.2,1320),a(990,.28,"triangle",.1,1980,.05),l(.2,.06,1400);break;case"dash":l(.2,.2,1100),a(240,.2,"sawtooth",.14,520);break;case"blink":a(1200,.1,"sine",.16,420),a(420,.14,"triangle",.1,1500,.05);break;case"whirl":l(.26,.2,800),a(300,.25,"sawtooth",.12,560);break;case"blades":l(.15,.2,2600),a(900,.12,"triangle",.12,400);break;case"pulse":a(180,.35,"sine",.3,70),a(540,.22,"triangle",.1,980);break;case"quake":l(.45,.32,140,0),a(90,.5,"sine",.4,38);break;case"meteor":a(1200,.7,"sawtooth",.1,140),l(.6,.2,500,.1),a(80,.55,"sine",.5,36,.72),l(.5,.36,170,.72);break;case"void":a(300,.45,"sine",.2,110),a(220,.5,"triangle",.1,90,.08);break;case"barrage":a(440,.2,"triangle",.15,880);for(let c=0;c<4;c++)l(.08,.1,2400,c*.14);break;case"chime":a(1046,.3,"sine",.2,1318),a(1568,.4,"sine",.1,1568,.07);break;case"heal":[523,659,784,1046].forEach((c,u)=>a(c,.35,"sine",.13,c,u*.08));break;case"hymn":[392,523,659,784].forEach((c,u)=>a(c,.9,"sine",.14,c,u*.12)),l(.5,.16,160,.4);break;case"death":a(330,.3,"sawtooth",.18,110),l(.3,.16,500,.05);break;case"kill":[523,659,784,1046].forEach((c,u)=>a(c,.25,"triangle",.2,c,u*.07));break;case"announce":a(392,.35,"triangle",.22,392),a(587,.55,"triangle",.2,587,.14),a(784,.5,"sine",.1,784,.14);break;case"levelup":[523,784,1046,1318].forEach((c,u)=>a(c,.32,"triangle",.16,c,u*.06));break;case"buy":a(880,.08,"triangle",.18,1320),a(1320,.16,"sine",.14,1760,.06);break;case"recall":a(262,.5,"sine",.16,1046),a(523,.4,"triangle",.08,2093,.25);break;case"tower":a(70,.9,"sine",.5,32),l(.8,.35,160,0),[330,392,523].forEach((c,u)=>a(c,.5,"triangle",.12,c,.25+u*.09));break;case"victory":[392,523,659,784,1046,1318].forEach((c,u)=>{a(c,.7,"triangle",.2,c,u*.12),a(c*2,.5,"sine",.08,c*2,u*.12)});break;case"defeat":[392,349,293,220,164].forEach((c,u)=>a(c,.8,"sawtooth",.12,c*.94,u*.18));break}}}const Yt=s=>document.getElementById(s),Yi=s=>new Promise(t=>setTimeout(t,s)),ht={scene:"loading",selectedHero:"liora",portraits:{},lobby:null,arena:null,audio:new Hg,renderer:null,tipIndex:0};try{const s=localStorage.getItem("ml3d_hero");s&&ti[s]&&(ht.selectedHero=s)}catch{}let Sc=null;function ws(s){let t=Yt("toast");t||(t=document.createElement("div"),t.id="toast",Yt("app").appendChild(t)),t.textContent=s,t.classList.add("show"),clearTimeout(Sc),Sc=setTimeout(()=>t.classList.remove("show"),2200)}function Yn(s,t){const e=Yt("loading-fill");e&&(e.style.width=`${s}%`),t&&(Yt("loading-msg").textContent=t)}function Gg(s){const t=hh[s.role];Yt("hero-role").textContent=t.label,Yt("hero-role").innerHTML=`${Fn(t.icon)}<span>${t.label}</span>`,Yt("hero-specialty").textContent=s.specialty,Yt("hero-name").textContent=s.name,Yt("hero-title").textContent=s.title,Yt("hero-tagline").textContent=`${s.tagline}”`,Yt("hero-lore").textContent=s.lore,Yt("hero-role-meta").textContent=t.label;const e=Yt("hero-ratings"),n=[["damage","Damage"],["defense","Defense"],["mobility","Mobility"],["difficulty","Difficulty"]];e.innerHTML=n.map(([r,o])=>{const a=s.rating[r];return`<div class="rating"><div class="rating-top"><span>${o}</span><b>${a}/5</b></div><div class="rating-pips">${[1,2,3,4,5].map(l=>`<i class="${l<=a?"on":""}"></i>`).join("")}</div></div>`}).join(""),Yt("hero-difficulty").innerHTML=[1,2,3,4,5].map(r=>`<i class="${r<=s.difficulty?"on":""}"></i>`).join(""),Yt("enter-sub").textContent=`Play as ${s.name}`;const i=Yt("lobby-screen");i.style.setProperty("--accent",s.look.accent),i.style.setProperty("--h1",s.look.accent)}function Vg(){const s=Yt("hero-list");s.innerHTML=Gr.map(t=>{const e=hh[t.role];return`<button class="hero-card" type="button" role="option" data-hero="${t.id}" style="--h1:${t.look.accent};--h2:${t.look.secondary}" aria-label="${t.name}, ${t.role}">
      ${Ds(t,ht.portraits,"hc-avatar")}
      <span class="hc-name">${t.name}</span>
      <span class="hc-role">${Fn(e.icon)}${e.label}</span>
    </button>`}).join("")}function Wg(){Yt("squad-list").innerHTML=Tg.map(s=>{const t=ti[s.hero],e=s.status==="In match";return`<div class="squad-row">
      ${Ds(t,ht.portraits,"sq-avatar")}
      <div><div class="sq-name">${s.name}</div><div class="sq-rank">${s.rank}</div></div>
      <span class="sq-status ${e?"busy":""}">${s.status}</span>
    </div>`}).join("")}function Xg(){Yt("spell-name").textContent=xs.name,Yt("spell-desc").textContent=`Restores ${Math.round(xs.healPct*100)}% Health over ${xs.duration}s and grants ${Math.round(xs.speedBoost*100)}% bonus Movement Speed.`;const s=document.querySelector(".spell-cd");s&&(s.textContent=`${xs.cd}s`)}function Zo(s,t={}){const e=ti[s];if(!e)return;const n=ht.selectedHero!==s;ht.selectedHero=s;try{localStorage.setItem("ml3d_hero",s)}catch{}Gg(e),document.querySelectorAll("#hero-list .hero-card").forEach(i=>{const r=i.dataset.hero===s;i.classList.toggle("selected",r),i.setAttribute("aria-selected",r?"true":"false")}),ht.lobby&&ht.lobby.setHero(s,t.instant),!t.silent&&ht.scene==="lobby"&&ht.audio.sfx(n?"select":"hover")}function Ko(s){ht.scene=s,Yt("lobby-screen").classList.toggle("active",s==="lobby"),Yt("arena-screen").classList.toggle("active",s==="arena"),Yt("vignette").style.opacity=s==="lobby"?"0.55":"1"}function gh(){ht.arena&&(ht.arena.dispose(),ht.arena=null),document.body.classList.remove("in-arena"),Ko("lobby"),ht.audio.setMode("lobby"),ht.lobby&&ht.lobby.resize(window.innerWidth,window.innerHeight)}function Or(s=ht.selectedHero){ht.audio.unlock(),ht.audio.sfx("click"),ht.arena&&(ht.arena.dispose(),ht.arena=null),ht.selectedHero=s;try{localStorage.setItem("ml3d_hero",s)}catch{}Ko("arena"),document.body.classList.add("in-arena"),ht.arena=new kg({renderer:ht.renderer,audio:ht.audio,portraits:ht.portraits,selectedHeroId:s,onExit:()=>gh(),onRematch:()=>Or(s)}),ht.audio.setMode("battle"),Ts()}function Ts(){if(!ht.renderer)return;const s=window.innerWidth,t=window.innerHeight,e=Math.min(window.devicePixelRatio||1,2);ht.renderer.setPixelRatio(e),ht.renderer.setSize(s,t),ht.lobby&&ht.lobby.resize(s,t),ht.arena&&ht.arena.resize()}async function qg(){Yn(8,"Summoning the citadel"),Yt("lobby-crest").innerHTML=_c(),Yt("loading-crest").innerHTML=_c(),document.querySelectorAll("#lobby-screen [data-ic], #loading [data-ic]").forEach(e=>{e.innerHTML=Fn(e.dataset.ic)}),Xg(),await Yi(30),Yn(22,"Painting hero portraits"),await Yi(20),ht.portraits=Ug(),Yn(58,"Constructing the sky citadel"),await Yi(20);const s=Yt("game-canvas");let t;try{t=new ch({canvas:s,antialias:!0,powerPreference:"high-performance"})}catch(e){console.error("WebGL unavailable",e),Yn(100,"WebGL is required to run this game"),Yt("loading-msg").textContent="WebGL could not be initialised in this browser.";return}ht.renderer=t,t.outputColorSpace=Be,t.toneMapping=Eo,t.toneMappingExposure=1.06,t.shadowMap.enabled=!0,t.shadowMap.type=wc,Yn(72,"Raising the showroom dais"),await Yi(20),ht.lobby=new Ng(t),Vg(),Wg(),Zo(ht.selectedHero,{instant:!0,silent:!0}),Ts(),Yn(94,"Warming up the arena"),await Yi(20),Yg(),Ts(),window.addEventListener("resize",Ts),window.addEventListener("orientationchange",()=>setTimeout(Ts,120)),Yn(100,"Ready"),await Yi(60),Ko("lobby"),Yt("loading").classList.add("hide"),ht.audio.setMode("lobby"),requestAnimationFrame(_h),setTimeout(()=>{const e=Yt("loading");e&&(e.style.display="none")},800)}function Yg(){Yt("hero-list").addEventListener("click",n=>{const i=n.target.closest("[data-hero]");i&&Zo(i.dataset.hero)}),Yt("hero-list").addEventListener("pointerover",n=>{const i=n.target.closest("[data-hero]");i&&i.dataset.hero!==ht.selectedHero&&ht.audio.sfx("hover")}),Yt("enter-arena").addEventListener("click",()=>Or()),Yt("enter-arena").addEventListener("pointerenter",()=>ht.audio.sfx("hover")),Yt("lobby-mute").addEventListener("click",()=>{ht.audio.unlock();const n=ht.audio.toggle();Aa(n)}),Aa(ht.audio.muted),Yt("lobby-gear").addEventListener("click",()=>{ht.audio.sfx("click"),ws("Audio can be toggled from the speaker button or with M.")}),document.querySelectorAll("[data-lobby-nav]").forEach(n=>{n.addEventListener("click",()=>{ht.audio.unlock(),ht.audio.sfx("click");const i=n.dataset.lobbyNav;i==="heroes"?ws("Pick any hero from the roster on the right."):i==="codex"?ws("Codex: last-hit minions for gold, push with waves, shatter the Core."):i==="events"?ws("No live events — the Celestial Bridge brawl is always open."):document.querySelectorAll("[data-lobby-nav]").forEach(r=>r.classList.toggle("active",r===n))})});const s=Yt("lobby-tip"),t=()=>{s.textContent=Fr[ht.tipIndex%Fr.length],ht.tipIndex++};t(),setInterval(()=>{ht.scene==="lobby"&&t()},6500),window.addEventListener("pointermove",n=>{ht.scene!=="lobby"||!ht.lobby||ht.lobby.setPointer(n.clientX/window.innerWidth*2-1,n.clientY/window.innerHeight*2-1)});const e=()=>{ht.audio.unlock(),ht.audio.mode&&ht.audio.mode!=="off"&&ht.audio.setMode(ht.audio.mode)};window.addEventListener("pointerdown",e,{capture:!0}),window.addEventListener("keydown",n=>{n.code==="KeyM"&&!n.repeat&&(ht.audio.unlock(),Aa(ht.audio.toggle())),n.code==="Enter"&&ht.scene==="lobby"&&(n.preventDefault(),Or())})}function Aa(s){const t=Yt("lobby-mute");t&&(t.innerHTML=Fn(s?"mute":"sound"),t.classList.toggle("off",s),document.querySelector('#arena-screen [data-ic="sound"]'))}let bc=0;function _h(s){const t=Math.min(.05,Math.max(.001,(s-bc)/1e3||.016));bc=s,ht.scene==="lobby"&&ht.lobby&&ht.renderer?(ht.lobby.update(t),ht.renderer.render(ht.lobby.scene,ht.lobby.camera)):ht.scene==="arena"&&ht.arena&&ht.arena.update(t),requestAnimationFrame(_h)}window.__dawnverse={get scene(){return ht.scene},get arena(){return ht.arena},get lobby(){return ht.lobby},state:ht,selectHero:Zo,startArena:Or,exitArena:gh,toast:ws};qg().catch(s=>{console.error("Boot failed",s),Yn(100,"Something went wrong while starting the game");const t=Yt("loading-msg");t&&(t.textContent=`Startup error: ${s?.message||s}`)});
