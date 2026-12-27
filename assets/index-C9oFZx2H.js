(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const r of i)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(i){const r={};return i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?r.credentials="include":i.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(i){if(i.ep)return;i.ep=!0;const r=e(i);fetch(i.href,r)}})();const Ao="180",Lh=0,ll=1,Dh=2,Lc=1,Dc=2,Hn=3,Xn=0,tn=1,Ve=2,ni=0,Si=1,sn=2,cl=3,hl=4,Ih=5,gi=100,Uh=101,Nh=102,Fh=103,kh=104,Oh=200,Bh=201,zh=202,Hh=203,Ia=204,Ua=205,Gh=206,Vh=207,Wh=208,Xh=209,qh=210,$h=211,Yh=212,Zh=213,Kh=214,Na=0,Fa=1,ka=2,is=3,Oa=4,Ba=5,za=6,Ha=7,Ro=0,jh=1,Jh=2,ii=0,Qh=1,td=2,ed=3,Co=4,nd=5,id=6,sd=7,Ic=300,ss=301,rs=302,Ga=303,Va=304,zr=306,Fs=1e3,yi=1001,Wa=1002,cn=1003,rd=1004,js=1005,Tn=1006,$r=1007,Mi=1008,Dn=1009,Uc=1010,Nc=1011,ks=1012,Po=1013,Ei=1014,An=1015,qs=1016,Lo=1017,Do=1018,Os=1020,Fc=35902,kc=35899,Oc=1021,Bc=1022,Sn=1023,Bs=1026,zs=1027,Io=1028,Uo=1029,zc=1030,No=1031,Fo=1033,Rr=33776,Cr=33777,Pr=33778,Lr=33779,Xa=35840,qa=35841,$a=35842,Ya=35843,Za=36196,Ka=37492,ja=37496,Ja=37808,Qa=37809,to=37810,eo=37811,no=37812,io=37813,so=37814,ro=37815,ao=37816,oo=37817,lo=37818,co=37819,ho=37820,uo=37821,fo=36492,po=36494,mo=36495,go=36283,_o=36284,xo=36285,vo=36286,ad=3200,od=3201,ko=0,ld=1,ei="",Ge="srgb",as="srgb-linear",Ur="linear",ge="srgb",Pi=7680,dl=519,cd=512,hd=513,dd=514,Hc=515,ud=516,fd=517,pd=518,md=519,yo=35044,ul="300 es",Rn=2e3,Nr=2001;class cs{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const i=n[t];if(i!==void 0){const r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,t);t.target=null}}}const We=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let fl=1234567;const Ls=Math.PI/180,Hs=180/Math.PI;function Pn(){const s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(We[s&255]+We[s>>8&255]+We[s>>16&255]+We[s>>24&255]+"-"+We[t&255]+We[t>>8&255]+"-"+We[t>>16&15|64]+We[t>>24&255]+"-"+We[e&63|128]+We[e>>8&255]+"-"+We[e>>16&255]+We[e>>24&255]+We[n&255]+We[n>>8&255]+We[n>>16&255]+We[n>>24&255]).toLowerCase()}function Kt(s,t,e){return Math.max(t,Math.min(e,s))}function Oo(s,t){return(s%t+t)%t}function gd(s,t,e,n,i){return n+(s-t)*(i-n)/(e-t)}function _d(s,t,e){return s!==t?(e-s)/(t-s):0}function Ds(s,t,e){return(1-e)*s+e*t}function xd(s,t,e,n){return Ds(s,t,1-Math.exp(-e*n))}function vd(s,t=1){return t-Math.abs(Oo(s,t*2)-t)}function yd(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function Md(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function Sd(s,t){return s+Math.floor(Math.random()*(t-s+1))}function bd(s,t){return s+Math.random()*(t-s)}function wd(s){return s*(.5-Math.random())}function Ed(s){s!==void 0&&(fl=s);let t=fl+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Td(s){return s*Ls}function Ad(s){return s*Hs}function Rd(s){return(s&s-1)===0&&s!==0}function Cd(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Pd(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Ld(s,t,e,n,i){const r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+n)/2),h=o((t+n)/2),d=r((t-n)/2),u=o((t-n)/2),m=r((n-t)/2),g=o((n-t)/2);switch(i){case"XYX":s.set(a*h,c*d,c*u,a*l);break;case"YZY":s.set(c*u,a*h,c*d,a*l);break;case"ZXZ":s.set(c*d,c*u,a*h,a*l);break;case"XZX":s.set(a*h,c*g,c*m,a*l);break;case"YXY":s.set(c*m,a*h,c*g,a*l);break;case"ZYZ":s.set(c*g,c*m,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Mn(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function de(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const Ze={DEG2RAD:Ls,RAD2DEG:Hs,generateUUID:Pn,clamp:Kt,euclideanModulo:Oo,mapLinear:gd,inverseLerp:_d,lerp:Ds,damp:xd,pingpong:vd,smoothstep:yd,smootherstep:Md,randInt:Sd,randFloat:bd,randFloatSpread:wd,seededRandom:Ed,degToRad:Td,radToDeg:Ad,isPowerOfTwo:Rd,ceilPowerOfTwo:Cd,floorPowerOfTwo:Pd,setQuaternionFromProperEuler:Ld,normalize:de,denormalize:Mn};class ft{constructor(t=0,e=0){ft.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Kt(this.x,t.x,e.x),this.y=Kt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Kt(this.x,t,e),this.y=Kt(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Kt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Kt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*i+t.x,this.y=r*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class $s{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,o,a){let c=n[i+0],l=n[i+1],h=n[i+2],d=n[i+3];const u=r[o+0],m=r[o+1],g=r[o+2],_=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=d;return}if(a===1){t[e+0]=u,t[e+1]=m,t[e+2]=g,t[e+3]=_;return}if(d!==_||c!==u||l!==m||h!==g){let p=1-a;const f=c*u+l*m+h*g+d*_,b=f>=0?1:-1,v=1-f*f;if(v>Number.EPSILON){const T=Math.sqrt(v),A=Math.atan2(T,f*b);p=Math.sin(p*A)/T,a=Math.sin(a*A)/T}const x=a*b;if(c=c*p+u*x,l=l*p+m*x,h=h*p+g*x,d=d*p+_*x,p===1-a){const T=1/Math.sqrt(c*c+l*l+h*h+d*d);c*=T,l*=T,h*=T,d*=T}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,i,r,o){const a=n[i],c=n[i+1],l=n[i+2],h=n[i+3],d=r[o],u=r[o+1],m=r[o+2],g=r[o+3];return t[e]=a*g+h*d+c*m-l*u,t[e+1]=c*g+h*u+l*d-a*m,t[e+2]=l*g+h*m+a*u-c*d,t[e+3]=h*g-a*d-c*u-l*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(i/2),d=a(r/2),u=c(n/2),m=c(i/2),g=c(r/2);switch(o){case"XYZ":this._x=u*h*d+l*m*g,this._y=l*m*d-u*h*g,this._z=l*h*g+u*m*d,this._w=l*h*d-u*m*g;break;case"YXZ":this._x=u*h*d+l*m*g,this._y=l*m*d-u*h*g,this._z=l*h*g-u*m*d,this._w=l*h*d+u*m*g;break;case"ZXY":this._x=u*h*d-l*m*g,this._y=l*m*d+u*h*g,this._z=l*h*g+u*m*d,this._w=l*h*d-u*m*g;break;case"ZYX":this._x=u*h*d-l*m*g,this._y=l*m*d+u*h*g,this._z=l*h*g-u*m*d,this._w=l*h*d+u*m*g;break;case"YZX":this._x=u*h*d+l*m*g,this._y=l*m*d+u*h*g,this._z=l*h*g-u*m*d,this._w=l*h*d-u*m*g;break;case"XZY":this._x=u*h*d-l*m*g,this._y=l*m*d-u*h*g,this._z=l*h*g+u*m*d,this._w=l*h*d+u*m*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],d=e[10],u=n+a+d;if(u>0){const m=.5/Math.sqrt(u+1);this._w=.25/m,this._x=(h-c)*m,this._y=(r-l)*m,this._z=(o-i)*m}else if(n>a&&n>d){const m=2*Math.sqrt(1+n-a-d);this._w=(h-c)/m,this._x=.25*m,this._y=(i+o)/m,this._z=(r+l)/m}else if(a>d){const m=2*Math.sqrt(1+a-n-d);this._w=(r-l)/m,this._x=(i+o)/m,this._y=.25*m,this._z=(c+h)/m}else{const m=2*Math.sqrt(1+d-n-a);this._w=(o-i)/m,this._x=(r+l)/m,this._y=(c+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Kt(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+i*l-r*c,this._y=i*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-i*a,this._w=o*h-n*a-i*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,i=this._y,r=this._z,o=this._w;let a=o*t._w+n*t._x+i*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;const c=1-a*a;if(c<=Number.EPSILON){const m=1-e;return this._w=m*o+e*this._w,this._x=m*n+e*this._x,this._y=m*i+e*this._y,this._z=m*r+e*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,a),d=Math.sin((1-e)*h)/l,u=Math.sin(e*h)/l;return this._w=o*d+this._w*u,this._x=n*d+this._x*u,this._y=i*d+this._y*u,this._z=r*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class N{constructor(t=0,e=0,n=0){N.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(pl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(pl.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*i-a*n),h=2*(a*e-r*i),d=2*(r*n-o*e);return this.x=e+c*l+o*d-a*h,this.y=n+c*h+a*l-r*d,this.z=i+c*d+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Kt(this.x,t.x,e.x),this.y=Kt(this.y,t.y,e.y),this.z=Kt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Kt(this.x,t,e),this.y=Kt(this.y,t,e),this.z=Kt(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Kt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=i*c-r*a,this.y=r*o-n*c,this.z=n*a-i*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Yr.copy(this).projectOnVector(t),this.sub(Yr)}reflect(t){return this.sub(Yr.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Kt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Yr=new N,pl=new $s;class qt{constructor(t,e,n,i,r,o,a,c,l){qt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,c,l)}set(t,e,n,i,r,o,a,c,l){const h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],d=n[7],u=n[2],m=n[5],g=n[8],_=i[0],p=i[3],f=i[6],b=i[1],v=i[4],x=i[7],T=i[2],A=i[5],C=i[8];return r[0]=o*_+a*b+c*T,r[3]=o*p+a*v+c*A,r[6]=o*f+a*x+c*C,r[1]=l*_+h*b+d*T,r[4]=l*p+h*v+d*A,r[7]=l*f+h*x+d*C,r[2]=u*_+m*b+g*T,r[5]=u*p+m*v+g*A,r[8]=u*f+m*x+g*C,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+i*r*l-i*o*c}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],d=h*o-a*l,u=a*c-h*r,m=l*r-o*c,g=e*d+n*u+i*m;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return t[0]=d*_,t[1]=(i*l-h*n)*_,t[2]=(a*n-i*o)*_,t[3]=u*_,t[4]=(h*e-i*c)*_,t[5]=(i*r-a*e)*_,t[6]=m*_,t[7]=(n*c-l*e)*_,t[8]=(o*e-n*r)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,o,a){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-i*l,i*c,-i*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Zr.makeScale(t,e)),this}rotate(t){return this.premultiply(Zr.makeRotation(-t)),this}translate(t,e){return this.premultiply(Zr.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Zr=new qt;function Gc(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function Fr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Dd(){const s=Fr("canvas");return s.style.display="block",s}const ml={};function Gs(s){s in ml||(ml[s]=!0,console.warn(s))}function Id(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}const gl=new qt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),_l=new qt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ud(){const s={enabled:!0,workingColorSpace:as,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ge&&(i.r=Vn(i.r),i.g=Vn(i.g),i.b=Vn(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ge&&(i.r=ns(i.r),i.g=ns(i.g),i.b=ns(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===ei?Ur:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,r){return Gs("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(i,r)},toWorkingColorSpace:function(i,r){return Gs("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(i,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[as]:{primaries:t,whitePoint:n,transfer:Ur,toXYZ:gl,fromXYZ:_l,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ge},outputColorSpaceConfig:{drawingBufferColorSpace:Ge}},[Ge]:{primaries:t,whitePoint:n,transfer:ge,toXYZ:gl,fromXYZ:_l,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ge}}}),s}const ae=Ud();function Vn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function ns(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let Li;class Nd{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Li===void 0&&(Li=Fr("canvas")),Li.width=t.width,Li.height=t.height;const i=Li.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=Li}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Fr("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=Vn(r[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Vn(e[n]/255)*255):e[n]=Vn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Fd=0;class Bo{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Fd++}),this.uuid=Pn(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(Kr(i[o].image)):r.push(Kr(i[o]))}else r=Kr(i);n.url=r}return e||(t.images[this.uuid]=n),n}}function Kr(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Nd.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let kd=0;const jr=new N;class qe extends cs{constructor(t=qe.DEFAULT_IMAGE,e=qe.DEFAULT_MAPPING,n=yi,i=yi,r=Tn,o=Mi,a=Sn,c=Dn,l=qe.DEFAULT_ANISOTROPY,h=ei){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:kd++}),this.uuid=Pn(),this.name="",this.source=new Bo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new ft(0,0),this.repeat=new ft(1,1),this.center=new ft(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(jr).x}get height(){return this.source.getSize(jr).y}get depth(){return this.source.getSize(jr).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ic)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Fs:t.x=t.x-Math.floor(t.x);break;case yi:t.x=t.x<0?0:1;break;case Wa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Fs:t.y=t.y-Math.floor(t.y);break;case yi:t.y=t.y<0?0:1;break;case Wa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}qe.DEFAULT_IMAGE=null;qe.DEFAULT_MAPPING=Ic;qe.DEFAULT_ANISOTROPY=1;class _e{constructor(t=0,e=0,n=0,i=1){_e.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r;const c=t.elements,l=c[0],h=c[4],d=c[8],u=c[1],m=c[5],g=c[9],_=c[2],p=c[6],f=c[10];if(Math.abs(h-u)<.01&&Math.abs(d-_)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+_)<.1&&Math.abs(g+p)<.1&&Math.abs(l+m+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const v=(l+1)/2,x=(m+1)/2,T=(f+1)/2,A=(h+u)/4,C=(d+_)/4,R=(g+p)/4;return v>x&&v>T?v<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(v),i=A/n,r=C/n):x>T?x<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(x),n=A/i,r=R/i):T<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(T),n=C/r,i=R/r),this.set(n,i,r,e),this}let b=Math.sqrt((p-g)*(p-g)+(d-_)*(d-_)+(u-h)*(u-h));return Math.abs(b)<.001&&(b=1),this.x=(p-g)/b,this.y=(d-_)/b,this.z=(u-h)/b,this.w=Math.acos((l+m+f-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Kt(this.x,t.x,e.x),this.y=Kt(this.y,t.y,e.y),this.z=Kt(this.z,t.z,e.z),this.w=Kt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Kt(this.x,t,e),this.y=Kt(this.y,t,e),this.z=Kt(this.z,t,e),this.w=Kt(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Kt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Od extends cs{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Tn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new _e(0,0,t,e),this.scissorTest=!1,this.viewport=new _e(0,0,t,e);const i={width:t,height:e,depth:n.depth},r=new qe(i);this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){const e={minFilter:Tn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const i=Object.assign({},t.textures[e].image);this.textures[e].source=new Bo(i)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ti extends Od{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Vc extends qe{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=cn,this.minFilter=cn,this.wrapR=yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Bd extends qe{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=cn,this.minFilter=cn,this.wrapR=yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ri{constructor(t=new N(1/0,1/0,1/0),e=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(gn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(gn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=gn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,gn):gn.fromBufferAttribute(r,o),gn.applyMatrix4(t.matrixWorld),this.expandByPoint(gn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Js.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Js.copy(n.boundingBox)),Js.applyMatrix4(t.matrixWorld),this.union(Js)}const i=t.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,gn),gn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ps),Qs.subVectors(this.max,ps),Di.subVectors(t.a,ps),Ii.subVectors(t.b,ps),Ui.subVectors(t.c,ps),$n.subVectors(Ii,Di),Yn.subVectors(Ui,Ii),ci.subVectors(Di,Ui);let e=[0,-$n.z,$n.y,0,-Yn.z,Yn.y,0,-ci.z,ci.y,$n.z,0,-$n.x,Yn.z,0,-Yn.x,ci.z,0,-ci.x,-$n.y,$n.x,0,-Yn.y,Yn.x,0,-ci.y,ci.x,0];return!Jr(e,Di,Ii,Ui,Qs)||(e=[1,0,0,0,1,0,0,0,1],!Jr(e,Di,Ii,Ui,Qs))?!1:(tr.crossVectors($n,Yn),e=[tr.x,tr.y,tr.z],Jr(e,Di,Ii,Ui,Qs))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,gn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(gn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Fn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Fn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Fn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Fn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Fn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Fn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Fn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Fn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Fn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Fn=[new N,new N,new N,new N,new N,new N,new N,new N],gn=new N,Js=new Ri,Di=new N,Ii=new N,Ui=new N,$n=new N,Yn=new N,ci=new N,ps=new N,Qs=new N,tr=new N,hi=new N;function Jr(s,t,e,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){hi.fromArray(s,r);const a=i.x*Math.abs(hi.x)+i.y*Math.abs(hi.y)+i.z*Math.abs(hi.z),c=t.dot(hi),l=e.dot(hi),h=n.dot(hi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}const zd=new Ri,ms=new N,Qr=new N;class hs{constructor(t=new N,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):zd.setFromPoints(t).getCenter(n);let i=0;for(let r=0,o=t.length;r<o;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ms.subVectors(t,this.center);const e=ms.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(ms,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Qr.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ms.copy(t.center).add(Qr)),this.expandByPoint(ms.copy(t.center).sub(Qr))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const kn=new N,ta=new N,er=new N,Zn=new N,ea=new N,nr=new N,na=new N;class zo{constructor(t=new N,e=new N(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,kn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=kn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(kn.copy(this.origin).addScaledVector(this.direction,e),kn.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){ta.copy(t).add(e).multiplyScalar(.5),er.copy(e).sub(t).normalize(),Zn.copy(this.origin).sub(ta);const r=t.distanceTo(e)*.5,o=-this.direction.dot(er),a=Zn.dot(this.direction),c=-Zn.dot(er),l=Zn.lengthSq(),h=Math.abs(1-o*o);let d,u,m,g;if(h>0)if(d=o*c-a,u=o*a-c,g=r*h,d>=0)if(u>=-g)if(u<=g){const _=1/h;d*=_,u*=_,m=d*(d+o*u+2*a)+u*(o*d+u+2*c)+l}else u=r,d=Math.max(0,-(o*u+a)),m=-d*d+u*(u+2*c)+l;else u=-r,d=Math.max(0,-(o*u+a)),m=-d*d+u*(u+2*c)+l;else u<=-g?(d=Math.max(0,-(-o*r+a)),u=d>0?-r:Math.min(Math.max(-r,-c),r),m=-d*d+u*(u+2*c)+l):u<=g?(d=0,u=Math.min(Math.max(-r,-c),r),m=u*(u+2*c)+l):(d=Math.max(0,-(o*r+a)),u=d>0?r:Math.min(Math.max(-r,-c),r),m=-d*d+u*(u+2*c)+l);else u=o>0?-r:r,d=Math.max(0,-(o*u+a)),m=-d*d+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(ta).addScaledVector(er,u),m}intersectSphere(t,e){kn.subVectors(t.center,this.origin);const n=kn.dot(this.direction),i=kn.dot(kn)-n*n,r=t.radius*t.radius;if(i>r)return null;const o=Math.sqrt(r-i),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,o,a,c;const l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return l>=0?(n=(t.min.x-u.x)*l,i=(t.max.x-u.x)*l):(n=(t.max.x-u.x)*l,i=(t.min.x-u.x)*l),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),d>=0?(a=(t.min.z-u.z)*d,c=(t.max.z-u.z)*d):(a=(t.max.z-u.z)*d,c=(t.min.z-u.z)*d),n>c||a>i)||((a>n||n!==n)&&(n=a),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,kn)!==null}intersectTriangle(t,e,n,i,r){ea.subVectors(e,t),nr.subVectors(n,t),na.crossVectors(ea,nr);let o=this.direction.dot(na),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Zn.subVectors(this.origin,t);const c=a*this.direction.dot(nr.crossVectors(Zn,nr));if(c<0)return null;const l=a*this.direction.dot(ea.cross(Zn));if(l<0||c+l>o)return null;const h=-a*Zn.dot(na);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ue{constructor(t,e,n,i,r,o,a,c,l,h,d,u,m,g,_,p){ue.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,c,l,h,d,u,m,g,_,p)}set(t,e,n,i,r,o,a,c,l,h,d,u,m,g,_,p){const f=this.elements;return f[0]=t,f[4]=e,f[8]=n,f[12]=i,f[1]=r,f[5]=o,f[9]=a,f[13]=c,f[2]=l,f[6]=h,f[10]=d,f[14]=u,f[3]=m,f[7]=g,f[11]=_,f[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ue().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/Ni.setFromMatrixColumn(t,0).length(),r=1/Ni.setFromMatrixColumn(t,1).length(),o=1/Ni.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){const u=o*h,m=o*d,g=a*h,_=a*d;e[0]=c*h,e[4]=-c*d,e[8]=l,e[1]=m+g*l,e[5]=u-_*l,e[9]=-a*c,e[2]=_-u*l,e[6]=g+m*l,e[10]=o*c}else if(t.order==="YXZ"){const u=c*h,m=c*d,g=l*h,_=l*d;e[0]=u+_*a,e[4]=g*a-m,e[8]=o*l,e[1]=o*d,e[5]=o*h,e[9]=-a,e[2]=m*a-g,e[6]=_+u*a,e[10]=o*c}else if(t.order==="ZXY"){const u=c*h,m=c*d,g=l*h,_=l*d;e[0]=u-_*a,e[4]=-o*d,e[8]=g+m*a,e[1]=m+g*a,e[5]=o*h,e[9]=_-u*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){const u=o*h,m=o*d,g=a*h,_=a*d;e[0]=c*h,e[4]=g*l-m,e[8]=u*l+_,e[1]=c*d,e[5]=_*l+u,e[9]=m*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){const u=o*c,m=o*l,g=a*c,_=a*l;e[0]=c*h,e[4]=_-u*d,e[8]=g*d+m,e[1]=d,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=m*d+g,e[10]=u-_*d}else if(t.order==="XZY"){const u=o*c,m=o*l,g=a*c,_=a*l;e[0]=c*h,e[4]=-d,e[8]=l*h,e[1]=u*d+_,e[5]=o*h,e[9]=m*d-g,e[2]=g*d-m,e[6]=a*h,e[10]=_*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Hd,t,Gd)}lookAt(t,e,n){const i=this.elements;return on.subVectors(t,e),on.lengthSq()===0&&(on.z=1),on.normalize(),Kn.crossVectors(n,on),Kn.lengthSq()===0&&(Math.abs(n.z)===1?on.x+=1e-4:on.z+=1e-4,on.normalize(),Kn.crossVectors(n,on)),Kn.normalize(),ir.crossVectors(on,Kn),i[0]=Kn.x,i[4]=ir.x,i[8]=on.x,i[1]=Kn.y,i[5]=ir.y,i[9]=on.y,i[2]=Kn.z,i[6]=ir.z,i[10]=on.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],d=n[5],u=n[9],m=n[13],g=n[2],_=n[6],p=n[10],f=n[14],b=n[3],v=n[7],x=n[11],T=n[15],A=i[0],C=i[4],R=i[8],S=i[12],M=i[1],P=i[5],D=i[9],V=i[13],G=i[2],W=i[6],K=i[10],tt=i[14],Y=i[3],ot=i[7],_t=i[11],Rt=i[15];return r[0]=o*A+a*M+c*G+l*Y,r[4]=o*C+a*P+c*W+l*ot,r[8]=o*R+a*D+c*K+l*_t,r[12]=o*S+a*V+c*tt+l*Rt,r[1]=h*A+d*M+u*G+m*Y,r[5]=h*C+d*P+u*W+m*ot,r[9]=h*R+d*D+u*K+m*_t,r[13]=h*S+d*V+u*tt+m*Rt,r[2]=g*A+_*M+p*G+f*Y,r[6]=g*C+_*P+p*W+f*ot,r[10]=g*R+_*D+p*K+f*_t,r[14]=g*S+_*V+p*tt+f*Rt,r[3]=b*A+v*M+x*G+T*Y,r[7]=b*C+v*P+x*W+T*ot,r[11]=b*R+v*D+x*K+T*_t,r[15]=b*S+v*V+x*tt+T*Rt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],d=t[6],u=t[10],m=t[14],g=t[3],_=t[7],p=t[11],f=t[15];return g*(+r*c*d-i*l*d-r*a*u+n*l*u+i*a*m-n*c*m)+_*(+e*c*m-e*l*u+r*o*u-i*o*m+i*l*h-r*c*h)+p*(+e*l*d-e*a*m-r*o*d+n*o*m+r*a*h-n*l*h)+f*(-i*a*h-e*c*d+e*a*u+i*o*d-n*o*u+n*c*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],d=t[9],u=t[10],m=t[11],g=t[12],_=t[13],p=t[14],f=t[15],b=d*p*l-_*u*l+_*c*m-a*p*m-d*c*f+a*u*f,v=g*u*l-h*p*l-g*c*m+o*p*m+h*c*f-o*u*f,x=h*_*l-g*d*l+g*a*m-o*_*m-h*a*f+o*d*f,T=g*d*c-h*_*c-g*a*u+o*_*u+h*a*p-o*d*p,A=e*b+n*v+i*x+r*T;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const C=1/A;return t[0]=b*C,t[1]=(_*u*r-d*p*r-_*i*m+n*p*m+d*i*f-n*u*f)*C,t[2]=(a*p*r-_*c*r+_*i*l-n*p*l-a*i*f+n*c*f)*C,t[3]=(d*c*r-a*u*r-d*i*l+n*u*l+a*i*m-n*c*m)*C,t[4]=v*C,t[5]=(h*p*r-g*u*r+g*i*m-e*p*m-h*i*f+e*u*f)*C,t[6]=(g*c*r-o*p*r-g*i*l+e*p*l+o*i*f-e*c*f)*C,t[7]=(o*u*r-h*c*r+h*i*l-e*u*l-o*i*m+e*c*m)*C,t[8]=x*C,t[9]=(g*d*r-h*_*r-g*n*m+e*_*m+h*n*f-e*d*f)*C,t[10]=(o*_*r-g*a*r+g*n*l-e*_*l-o*n*f+e*a*f)*C,t[11]=(h*a*r-o*d*r-h*n*l+e*d*l+o*n*m-e*a*m)*C,t[12]=T*C,t[13]=(h*_*i-g*d*i+g*n*u-e*_*u-h*n*p+e*d*p)*C,t[14]=(g*a*i-o*_*i-g*n*c+e*_*c+o*n*p-e*a*p)*C,t[15]=(o*d*i-h*a*i+h*n*c-e*d*c-o*n*u+e*a*u)*C,this}scale(t){const e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-i*c,l*c+i*a,0,l*a+i*c,h*a+n,h*c-i*o,0,l*c-i*a,h*c+i*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,o){return this.set(1,n,r,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,d=a+a,u=r*l,m=r*h,g=r*d,_=o*h,p=o*d,f=a*d,b=c*l,v=c*h,x=c*d,T=n.x,A=n.y,C=n.z;return i[0]=(1-(_+f))*T,i[1]=(m+x)*T,i[2]=(g-v)*T,i[3]=0,i[4]=(m-x)*A,i[5]=(1-(u+f))*A,i[6]=(p+b)*A,i[7]=0,i[8]=(g+v)*C,i[9]=(p-b)*C,i[10]=(1-(u+_))*C,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let r=Ni.set(i[0],i[1],i[2]).length();const o=Ni.set(i[4],i[5],i[6]).length(),a=Ni.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),t.x=i[12],t.y=i[13],t.z=i[14],_n.copy(this);const l=1/r,h=1/o,d=1/a;return _n.elements[0]*=l,_n.elements[1]*=l,_n.elements[2]*=l,_n.elements[4]*=h,_n.elements[5]*=h,_n.elements[6]*=h,_n.elements[8]*=d,_n.elements[9]*=d,_n.elements[10]*=d,e.setFromRotationMatrix(_n),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,i,r,o,a=Rn,c=!1){const l=this.elements,h=2*r/(e-t),d=2*r/(n-i),u=(e+t)/(e-t),m=(n+i)/(n-i);let g,_;if(c)g=r/(o-r),_=o*r/(o-r);else if(a===Rn)g=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===Nr)g=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=d,l[9]=m,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,r,o,a=Rn,c=!1){const l=this.elements,h=2/(e-t),d=2/(n-i),u=-(e+t)/(e-t),m=-(n+i)/(n-i);let g,_;if(c)g=1/(o-r),_=o/(o-r);else if(a===Rn)g=-2/(o-r),_=-(o+r)/(o-r);else if(a===Nr)g=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=d,l[9]=0,l[13]=m,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Ni=new N,_n=new ue,Hd=new N(0,0,0),Gd=new N(1,1,1),Kn=new N,ir=new N,on=new N,xl=new ue,vl=new $s;class bn{constructor(t=0,e=0,n=0,i=bn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,r=i[0],o=i[4],a=i[8],c=i[1],l=i[5],h=i[9],d=i[2],u=i[6],m=i[10];switch(e){case"XYZ":this._y=Math.asin(Kt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Kt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Kt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,m),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Kt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,m),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Kt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-Kt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return xl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(xl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return vl.setFromEuler(this),this.setFromQuaternion(vl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}bn.DEFAULT_ORDER="XYZ";class Ho{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Vd=0;const yl=new N,Fi=new $s,On=new ue,sr=new N,gs=new N,Wd=new N,Xd=new $s,Ml=new N(1,0,0),Sl=new N(0,1,0),bl=new N(0,0,1),wl={type:"added"},qd={type:"removed"},ki={type:"childadded",child:null},ia={type:"childremoved",child:null};class Ne extends cs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Vd++}),this.uuid=Pn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ne.DEFAULT_UP.clone();const t=new N,e=new bn,n=new $s,i=new N(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ue},normalMatrix:{value:new qt}}),this.matrix=new ue,this.matrixWorld=new ue,this.matrixAutoUpdate=Ne.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ne.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ho,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Fi.setFromAxisAngle(t,e),this.quaternion.multiply(Fi),this}rotateOnWorldAxis(t,e){return Fi.setFromAxisAngle(t,e),this.quaternion.premultiply(Fi),this}rotateX(t){return this.rotateOnAxis(Ml,t)}rotateY(t){return this.rotateOnAxis(Sl,t)}rotateZ(t){return this.rotateOnAxis(bl,t)}translateOnAxis(t,e){return yl.copy(t).applyQuaternion(this.quaternion),this.position.add(yl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ml,t)}translateY(t){return this.translateOnAxis(Sl,t)}translateZ(t){return this.translateOnAxis(bl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(On.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?sr.copy(t):sr.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),gs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?On.lookAt(gs,sr,this.up):On.lookAt(sr,gs,this.up),this.quaternion.setFromRotationMatrix(On),i&&(On.extractRotation(i.matrixWorld),Fi.setFromRotationMatrix(On),this.quaternion.premultiply(Fi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(wl),ki.child=t,this.dispatchEvent(ki),ki.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(qd),ia.child=t,this.dispatchEvent(ia),ia.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),On.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),On.multiply(t.parent.matrixWorld)),t.applyMatrix4(On),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(wl),ki.child=t,this.dispatchEvent(ki),ki.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gs,t,Wd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gs,Xd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const d=c[l];r(t.shapes,d)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));i.material=a}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];i.animations.push(r(t.animations,c))}}if(e){const a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),d=o(t.shapes),u=o(t.skeletons),m=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),m.length>0&&(n.animations=m),g.length>0&&(n.nodes=g)}return n.object=i,n;function o(a){const c=[];for(const l in a){const h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}Ne.DEFAULT_UP=new N(0,1,0);Ne.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ne.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const xn=new N,Bn=new N,sa=new N,zn=new N,Oi=new N,Bi=new N,El=new N,ra=new N,aa=new N,oa=new N,la=new _e,ca=new _e,ha=new _e;class pn{constructor(t=new N,e=new N,n=new N){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),xn.subVectors(t,e),i.cross(xn);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){xn.subVectors(i,e),Bn.subVectors(n,e),sa.subVectors(t,e);const o=xn.dot(xn),a=xn.dot(Bn),c=xn.dot(sa),l=Bn.dot(Bn),h=Bn.dot(sa),d=o*l-a*a;if(d===0)return r.set(0,0,0),null;const u=1/d,m=(l*c-a*h)*u,g=(o*h-a*c)*u;return r.set(1-m-g,g,m)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,zn)===null?!1:zn.x>=0&&zn.y>=0&&zn.x+zn.y<=1}static getInterpolation(t,e,n,i,r,o,a,c){return this.getBarycoord(t,e,n,i,zn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,zn.x),c.addScaledVector(o,zn.y),c.addScaledVector(a,zn.z),c)}static getInterpolatedAttribute(t,e,n,i,r,o){return la.setScalar(0),ca.setScalar(0),ha.setScalar(0),la.fromBufferAttribute(t,e),ca.fromBufferAttribute(t,n),ha.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(la,r.x),o.addScaledVector(ca,r.y),o.addScaledVector(ha,r.z),o}static isFrontFacing(t,e,n,i){return xn.subVectors(n,e),Bn.subVectors(t,e),xn.cross(Bn).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return xn.subVectors(this.c,this.b),Bn.subVectors(this.a,this.b),xn.cross(Bn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return pn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return pn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return pn.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return pn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return pn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,r=this.c;let o,a;Oi.subVectors(i,n),Bi.subVectors(r,n),ra.subVectors(t,n);const c=Oi.dot(ra),l=Bi.dot(ra);if(c<=0&&l<=0)return e.copy(n);aa.subVectors(t,i);const h=Oi.dot(aa),d=Bi.dot(aa);if(h>=0&&d<=h)return e.copy(i);const u=c*d-h*l;if(u<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector(Oi,o);oa.subVectors(t,r);const m=Oi.dot(oa),g=Bi.dot(oa);if(g>=0&&m<=g)return e.copy(r);const _=m*l-c*g;if(_<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(n).addScaledVector(Bi,a);const p=h*g-m*d;if(p<=0&&d-h>=0&&m-g>=0)return El.subVectors(r,i),a=(d-h)/(d-h+(m-g)),e.copy(i).addScaledVector(El,a);const f=1/(p+_+u);return o=_*f,a=u*f,e.copy(n).addScaledVector(Oi,o).addScaledVector(Bi,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Wc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},jn={h:0,s:0,l:0},rr={h:0,s:0,l:0};function da(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}class It{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ge){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ae.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=ae.workingColorSpace){return this.r=t,this.g=e,this.b=n,ae.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=ae.workingColorSpace){if(t=Oo(t,1),e=Kt(e,0,1),n=Kt(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=da(o,r,t+1/3),this.g=da(o,r,t),this.b=da(o,r,t-1/3)}return ae.colorSpaceToWorking(this,i),this}setStyle(t,e=Ge){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ge){const n=Wc[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Vn(t.r),this.g=Vn(t.g),this.b=Vn(t.b),this}copyLinearToSRGB(t){return this.r=ns(t.r),this.g=ns(t.g),this.b=ns(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ge){return ae.workingToColorSpace(Xe.copy(this),t),Math.round(Kt(Xe.r*255,0,255))*65536+Math.round(Kt(Xe.g*255,0,255))*256+Math.round(Kt(Xe.b*255,0,255))}getHexString(t=Ge){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ae.workingColorSpace){ae.workingToColorSpace(Xe.copy(this),e);const n=Xe.r,i=Xe.g,r=Xe.b,o=Math.max(n,i,r),a=Math.min(n,i,r);let c,l;const h=(a+o)/2;if(a===o)c=0,l=0;else{const d=o-a;switch(l=h<=.5?d/(o+a):d/(2-o-a),o){case n:c=(i-r)/d+(i<r?6:0);break;case i:c=(r-n)/d+2;break;case r:c=(n-i)/d+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=ae.workingColorSpace){return ae.workingToColorSpace(Xe.copy(this),e),t.r=Xe.r,t.g=Xe.g,t.b=Xe.b,t}getStyle(t=Ge){ae.workingToColorSpace(Xe.copy(this),t);const e=Xe.r,n=Xe.g,i=Xe.b;return t!==Ge?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(jn),this.setHSL(jn.h+t,jn.s+e,jn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(jn),t.getHSL(rr);const n=Ds(jn.h,rr.h,e),i=Ds(jn.s,rr.s,e),r=Ds(jn.l,rr.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Xe=new It;It.NAMES=Wc;let $d=0;class ai extends cs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:$d++}),this.uuid=Pn(),this.name="",this.type="Material",this.blending=Si,this.side=Xn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ia,this.blendDst=Ua,this.blendEquation=gi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new It(0,0,0),this.blendAlpha=0,this.depthFunc=is,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=dl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Pi,this.stencilZFail=Pi,this.stencilZPass=Pi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Si&&(n.blending=this.blending),this.side!==Xn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ia&&(n.blendSrc=this.blendSrc),this.blendDst!==Ua&&(n.blendDst=this.blendDst),this.blendEquation!==gi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==is&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==dl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Pi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Pi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Pi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const o=[];for(const a in r){const c=r[a];delete c.metadata,o.push(c)}return o}if(e){const r=i(t.textures),o=i(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class ds extends ai{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new It(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bn,this.combine=Ro,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Ie=new N,ar=new ft;let Yd=0;class $e{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Yd++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=yo,this.updateRanges=[],this.gpuType=An,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ar.fromBufferAttribute(this,e),ar.applyMatrix3(t),this.setXY(e,ar.x,ar.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.applyMatrix3(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.applyMatrix4(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.applyNormalMatrix(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.transformDirection(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Mn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=de(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Mn(e,this.array)),e}setX(t,e){return this.normalized&&(e=de(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Mn(e,this.array)),e}setY(t,e){return this.normalized&&(e=de(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Mn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=de(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Mn(e,this.array)),e}setW(t,e){return this.normalized&&(e=de(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=de(e,this.array),n=de(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=de(e,this.array),n=de(n,this.array),i=de(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=de(e,this.array),n=de(n,this.array),i=de(i,this.array),r=de(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==yo&&(t.usage=this.usage),t}}class Xc extends $e{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class qc extends $e{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class se extends $e{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Zd=0;const un=new ue,ua=new Ne,zi=new N,ln=new Ri,_s=new Ri,ze=new N;class Fe extends cs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Zd++}),this.uuid=Pn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Gc(t)?qc:Xc)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new qt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return un.makeRotationFromQuaternion(t),this.applyMatrix4(un),this}rotateX(t){return un.makeRotationX(t),this.applyMatrix4(un),this}rotateY(t){return un.makeRotationY(t),this.applyMatrix4(un),this}rotateZ(t){return un.makeRotationZ(t),this.applyMatrix4(un),this}translate(t,e,n){return un.makeTranslation(t,e,n),this.applyMatrix4(un),this}scale(t,e,n){return un.makeScale(t,e,n),this.applyMatrix4(un),this}lookAt(t){return ua.lookAt(t),ua.updateMatrix(),this.applyMatrix4(ua.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(zi).negate(),this.translate(zi.x,zi.y,zi.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let i=0,r=t.length;i<r;i++){const o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new se(n,3))}else{const n=Math.min(t.length,e.count);for(let i=0;i<n;i++){const r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ri);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const r=e[n];ln.setFromBufferAttribute(r),this.morphTargetsRelative?(ze.addVectors(this.boundingBox.min,ln.min),this.boundingBox.expandByPoint(ze),ze.addVectors(this.boundingBox.max,ln.max),this.boundingBox.expandByPoint(ze)):(this.boundingBox.expandByPoint(ln.min),this.boundingBox.expandByPoint(ln.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new hs);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(t){const n=this.boundingSphere.center;if(ln.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];_s.setFromBufferAttribute(a),this.morphTargetsRelative?(ze.addVectors(ln.min,_s.min),ln.expandByPoint(ze),ze.addVectors(ln.max,_s.max),ln.expandByPoint(ze)):(ln.expandByPoint(_s.min),ln.expandByPoint(_s.max))}ln.getCenter(n);let i=0;for(let r=0,o=t.count;r<o;r++)ze.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(ze));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)ze.fromBufferAttribute(a,l),c&&(zi.fromBufferAttribute(t,l),ze.add(zi)),i=Math.max(i,n.distanceToSquared(ze))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new $e(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let R=0;R<n.count;R++)a[R]=new N,c[R]=new N;const l=new N,h=new N,d=new N,u=new ft,m=new ft,g=new ft,_=new N,p=new N;function f(R,S,M){l.fromBufferAttribute(n,R),h.fromBufferAttribute(n,S),d.fromBufferAttribute(n,M),u.fromBufferAttribute(r,R),m.fromBufferAttribute(r,S),g.fromBufferAttribute(r,M),h.sub(l),d.sub(l),m.sub(u),g.sub(u);const P=1/(m.x*g.y-g.x*m.y);isFinite(P)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(d,-m.y).multiplyScalar(P),p.copy(d).multiplyScalar(m.x).addScaledVector(h,-g.x).multiplyScalar(P),a[R].add(_),a[S].add(_),a[M].add(_),c[R].add(p),c[S].add(p),c[M].add(p))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let R=0,S=b.length;R<S;++R){const M=b[R],P=M.start,D=M.count;for(let V=P,G=P+D;V<G;V+=3)f(t.getX(V+0),t.getX(V+1),t.getX(V+2))}const v=new N,x=new N,T=new N,A=new N;function C(R){T.fromBufferAttribute(i,R),A.copy(T);const S=a[R];v.copy(S),v.sub(T.multiplyScalar(T.dot(S))).normalize(),x.crossVectors(A,S);const P=x.dot(c[R])<0?-1:1;o.setXYZW(R,v.x,v.y,v.z,P)}for(let R=0,S=b.length;R<S;++R){const M=b[R],P=M.start,D=M.count;for(let V=P,G=P+D;V<G;V+=3)C(t.getX(V+0)),C(t.getX(V+1)),C(t.getX(V+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new $e(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,m=n.count;u<m;u++)n.setXYZ(u,0,0,0);const i=new N,r=new N,o=new N,a=new N,c=new N,l=new N,h=new N,d=new N;if(t)for(let u=0,m=t.count;u<m;u+=3){const g=t.getX(u+0),_=t.getX(u+1),p=t.getX(u+2);i.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,p),h.subVectors(o,r),d.subVectors(i,r),h.cross(d),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,p),a.add(h),c.add(h),l.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(p,l.x,l.y,l.z)}else for(let u=0,m=e.count;u<m;u+=3)i.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),d.subVectors(i,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ze.fromBufferAttribute(t,e),ze.normalize(),t.setXYZ(e,ze.x,ze.y,ze.z)}toNonIndexed(){function t(a,c){const l=a.array,h=a.itemSize,d=a.normalized,u=new l.constructor(c.length*h);let m=0,g=0;for(let _=0,p=c.length;_<p;_++){a.isInterleavedBufferAttribute?m=c[_]*a.data.stride+a.offset:m=c[_]*h;for(let f=0;f<h;f++)u[g++]=l[m++]}return new $e(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Fe,n=this.index.array,i=this.attributes;for(const a in i){const c=i[a],l=t(c,n);e.setAttribute(a,l)}const r=this.morphAttributes;for(const a in r){const c=[],l=r[a];for(let h=0,d=l.length;h<d;h++){const u=l[h],m=t(u,n);c.push(m)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const i={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let d=0,u=l.length;d<u;d++){const m=l[d];h.push(m.toJSON(t.data))}h.length>0&&(i[c]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const i=t.attributes;for(const l in i){const h=i[l];this.setAttribute(l,h.clone(e))}const r=t.morphAttributes;for(const l in r){const h=[],d=r[l];for(let u=0,m=d.length;u<m;u++)h.push(d[u].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let l=0,h=o.length;l<h;l++){const d=o[l];this.addGroup(d.start,d.count,d.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Tl=new ue,di=new zo,or=new hs,Al=new N,lr=new N,cr=new N,hr=new N,fa=new N,dr=new N,Rl=new N,ur=new N;class Yt extends Ne{constructor(t=new Fe,e=new ds){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const a=this.morphTargetInfluences;if(r&&a){dr.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const h=a[c],d=r[c];h!==0&&(fa.fromBufferAttribute(d,t),o?dr.addScaledVector(fa,h):dr.addScaledVector(fa.sub(e),h))}e.add(dr)}return e}raycast(t,e){const n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),or.copy(n.boundingSphere),or.applyMatrix4(r),di.copy(t.ray).recast(t.near),!(or.containsPoint(di.origin)===!1&&(di.intersectSphere(or,Al)===null||di.origin.distanceToSquared(Al)>(t.far-t.near)**2))&&(Tl.copy(r).invert(),di.copy(t.ray).applyMatrix4(Tl),!(n.boundingBox!==null&&di.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,di)))}_computeIntersections(t,e,n){let i;const r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,m=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=u.length;g<_;g++){const p=u[g],f=o[p.materialIndex],b=Math.max(p.start,m.start),v=Math.min(a.count,Math.min(p.start+p.count,m.start+m.count));for(let x=b,T=v;x<T;x+=3){const A=a.getX(x),C=a.getX(x+1),R=a.getX(x+2);i=fr(this,f,t,n,l,h,d,A,C,R),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=p.materialIndex,e.push(i))}}else{const g=Math.max(0,m.start),_=Math.min(a.count,m.start+m.count);for(let p=g,f=_;p<f;p+=3){const b=a.getX(p),v=a.getX(p+1),x=a.getX(p+2);i=fr(this,o,t,n,l,h,d,b,v,x),i&&(i.faceIndex=Math.floor(p/3),e.push(i))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,_=u.length;g<_;g++){const p=u[g],f=o[p.materialIndex],b=Math.max(p.start,m.start),v=Math.min(c.count,Math.min(p.start+p.count,m.start+m.count));for(let x=b,T=v;x<T;x+=3){const A=x,C=x+1,R=x+2;i=fr(this,f,t,n,l,h,d,A,C,R),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=p.materialIndex,e.push(i))}}else{const g=Math.max(0,m.start),_=Math.min(c.count,m.start+m.count);for(let p=g,f=_;p<f;p+=3){const b=p,v=p+1,x=p+2;i=fr(this,o,t,n,l,h,d,b,v,x),i&&(i.faceIndex=Math.floor(p/3),e.push(i))}}}}function Kd(s,t,e,n,i,r,o,a){let c;if(t.side===tn?c=n.intersectTriangle(o,r,i,!0,a):c=n.intersectTriangle(i,r,o,t.side===Xn,a),c===null)return null;ur.copy(a),ur.applyMatrix4(s.matrixWorld);const l=e.ray.origin.distanceTo(ur);return l<e.near||l>e.far?null:{distance:l,point:ur.clone(),object:s}}function fr(s,t,e,n,i,r,o,a,c,l){s.getVertexPosition(a,lr),s.getVertexPosition(c,cr),s.getVertexPosition(l,hr);const h=Kd(s,t,e,n,lr,cr,hr,Rl);if(h){const d=new N;pn.getBarycoord(Rl,lr,cr,hr,d),i&&(h.uv=pn.getInterpolatedAttribute(i,a,c,l,d,new ft)),r&&(h.uv1=pn.getInterpolatedAttribute(r,a,c,l,d,new ft)),o&&(h.normal=pn.getInterpolatedAttribute(o,a,c,l,d,new N),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const u={a,b:c,c:l,normal:new N,materialIndex:0};pn.getNormal(lr,cr,hr,u.normal),h.face=u,h.barycoord=d}return h}class Pe extends Fe{constructor(t=1,e=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};const a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);const c=[],l=[],h=[],d=[];let u=0,m=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,i,o,2),g("x","z","y",1,-1,t,n,-e,i,o,3),g("x","y","z",1,-1,t,e,n,i,r,4),g("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new se(l,3)),this.setAttribute("normal",new se(h,3)),this.setAttribute("uv",new se(d,2));function g(_,p,f,b,v,x,T,A,C,R,S){const M=x/C,P=T/R,D=x/2,V=T/2,G=A/2,W=C+1,K=R+1;let tt=0,Y=0;const ot=new N;for(let _t=0;_t<K;_t++){const Rt=_t*P-V;for(let Ht=0;Ht<W;Ht++){const oe=Ht*M-D;ot[_]=oe*b,ot[p]=Rt*v,ot[f]=G,l.push(ot.x,ot.y,ot.z),ot[_]=0,ot[p]=0,ot[f]=A>0?1:-1,h.push(ot.x,ot.y,ot.z),d.push(Ht/C),d.push(1-_t/R),tt+=1}}for(let _t=0;_t<R;_t++)for(let Rt=0;Rt<C;Rt++){const Ht=u+Rt+W*_t,oe=u+Rt+W*(_t+1),he=u+(Rt+1)+W*(_t+1),ee=u+(Rt+1)+W*_t;c.push(Ht,oe,ee),c.push(oe,he,ee),Y+=6}a.addGroup(m,Y,S),m+=Y,u+=tt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Pe(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function os(s){const t={};for(const e in s){t[e]={};for(const n in s[e]){const i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function je(s){const t={};for(let e=0;e<s.length;e++){const n=os(s[e]);for(const i in n)t[i]=n[i]}return t}function jd(s){const t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function $c(s){const t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ae.workingColorSpace}const Jd={clone:os,merge:je};var Qd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,tu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class qn extends ai{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Qd,this.fragmentShader=tu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=os(t.uniforms),this.uniformsGroups=jd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Yc extends Ne{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ue,this.projectionMatrix=new ue,this.projectionMatrixInverse=new ue,this.coordinateSystem=Rn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Jn=new N,Cl=new ft,Pl=new ft;class Je extends Yc{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Hs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Ls*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Hs*2*Math.atan(Math.tan(Ls*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Jn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Jn.x,Jn.y).multiplyScalar(-t/Jn.z),Jn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Jn.x,Jn.y).multiplyScalar(-t/Jn.z)}getViewSize(t,e){return this.getViewBounds(t,Cl,Pl),e.subVectors(Pl,Cl)}setViewOffset(t,e,n,i,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Ls*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*i/c,e-=o.offsetY*n/l,i*=o.width/c,n*=o.height/l}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Hi=-90,Gi=1;class eu extends Ne{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new Je(Hi,Gi,t,e);i.layers=this.layers,this.add(i);const r=new Je(Hi,Gi,t,e);r.layers=this.layers,this.add(r);const o=new Je(Hi,Gi,t,e);o.layers=this.layers,this.add(o);const a=new Je(Hi,Gi,t,e);a.layers=this.layers,this.add(a);const c=new Je(Hi,Gi,t,e);c.layers=this.layers,this.add(c);const l=new Je(Hi,Gi,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,r,o,a,c]=e;for(const l of e)this.remove(l);if(t===Rn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Nr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,c,l,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,r),t.setRenderTarget(n,1,i),t.render(e,o),t.setRenderTarget(n,2,i),t.render(e,a),t.setRenderTarget(n,3,i),t.render(e,c),t.setRenderTarget(n,4,i),t.render(e,l),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(d,u,m),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Zc extends qe{constructor(t=[],e=ss,n,i,r,o,a,c,l,h){super(t,e,n,i,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class nu extends Ti{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Zc(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Pe(5,5,5),r=new qn({name:"CubemapFromEquirect",uniforms:os(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:tn,blending:ni});r.uniforms.tEquirect.value=e;const o=new Yt(i,r),a=e.minFilter;return e.minFilter===Mi&&(e.minFilter=Tn),new eu(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(r)}}class Pt extends Ne{constructor(){super(),this.isGroup=!0,this.type="Group"}}const iu={type:"move"};class pa{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Pt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Pt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Pt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(const _ of t.hand.values()){const p=e.getJointPose(_,n),f=this._getHandJoint(l,_);p!==null&&(f.matrix.fromArray(p.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=p.radius),f.visible=p!==null}const h=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],u=h.position.distanceTo(d.position),m=.02,g=.005;l.inputState.pinching&&u>m+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&u<=m-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(iu)))}return a!==null&&(a.visible=i!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Pt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class Hr{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new It(t),this.near=e,this.far=n}clone(){return new Hr(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Go extends Ne{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new bn,this.environmentIntensity=1,this.environmentRotation=new bn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class su{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=yo,this.updateRanges=[],this.version=0,this.uuid=Pn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,r=this.stride;i<r;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Pn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Pn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Ke=new N;class kr{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Ke.fromBufferAttribute(this,e),Ke.applyMatrix4(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ke.fromBufferAttribute(this,e),Ke.applyNormalMatrix(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ke.fromBufferAttribute(this,e),Ke.transformDirection(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Mn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=de(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=de(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=de(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=de(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=de(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Mn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Mn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Mn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Mn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=de(e,this.array),n=de(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=de(e,this.array),n=de(n,this.array),i=de(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=de(e,this.array),n=de(n,this.array),i=de(i,this.array),r=de(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return new $e(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new kr(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Wn extends ai{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new It(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Vi;const xs=new N,Wi=new N,Xi=new N,qi=new ft,vs=new ft,Kc=new ue,pr=new N,ys=new N,mr=new N,Ll=new ft,ma=new ft,Dl=new ft;class si extends Ne{constructor(t=new Wn){if(super(),this.isSprite=!0,this.type="Sprite",Vi===void 0){Vi=new Fe;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new su(e,5);Vi.setIndex([0,1,2,0,2,3]),Vi.setAttribute("position",new kr(n,3,0,!1)),Vi.setAttribute("uv",new kr(n,2,3,!1))}this.geometry=Vi,this.material=t,this.center=new ft(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Wi.setFromMatrixScale(this.matrixWorld),Kc.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Xi.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Wi.multiplyScalar(-Xi.z);const n=this.material.rotation;let i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));const o=this.center;gr(pr.set(-.5,-.5,0),Xi,o,Wi,i,r),gr(ys.set(.5,-.5,0),Xi,o,Wi,i,r),gr(mr.set(.5,.5,0),Xi,o,Wi,i,r),Ll.set(0,0),ma.set(1,0),Dl.set(1,1);let a=t.ray.intersectTriangle(pr,ys,mr,!1,xs);if(a===null&&(gr(ys.set(-.5,.5,0),Xi,o,Wi,i,r),ma.set(0,1),a=t.ray.intersectTriangle(pr,mr,ys,!1,xs),a===null))return;const c=t.ray.origin.distanceTo(xs);c<t.near||c>t.far||e.push({distance:c,point:xs.clone(),uv:pn.getInterpolation(xs,pr,ys,mr,Ll,ma,Dl,new ft),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function gr(s,t,e,n,i,r){qi.subVectors(s,e).addScalar(.5).multiply(n),i!==void 0?(vs.x=r*qi.x-i*qi.y,vs.y=i*qi.x+r*qi.y):vs.copy(qi),s.copy(t),s.x+=vs.x,s.y+=vs.y,s.applyMatrix4(Kc)}class ru extends qe{constructor(t=null,e=1,n=1,i,r,o,a,c,l=cn,h=cn,d,u){super(null,o,a,c,l,h,i,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Il extends $e{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const $i=new ue,Ul=new ue,_r=[],Nl=new Ri,au=new ue,Ms=new Yt,Ss=new hs;class Yi extends Yt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Il(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,au)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ri),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,$i),Nl.copy(t.boundingBox).applyMatrix4($i),this.boundingBox.union(Nl)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new hs),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,$i),Ss.copy(t.boundingSphere).applyMatrix4($i),this.boundingSphere.union(Ss)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(t,e){const n=this.matrixWorld,i=this.count;if(Ms.geometry=this.geometry,Ms.material=this.material,Ms.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ss.copy(this.boundingSphere),Ss.applyMatrix4(n),t.ray.intersectsSphere(Ss)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,$i),Ul.multiplyMatrices(n,$i),Ms.matrixWorld=Ul,Ms.raycast(t,_r);for(let o=0,a=_r.length;o<a;o++){const c=_r[o];c.instanceId=r,c.object=this,e.push(c)}_r.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Il(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new ru(new Float32Array(i*this.count),i,this.count,Io,An));const r=this.morphTexture.source.data.data;let o=0;for(let l=0;l<n.length;l++)o+=n[l];const a=this.geometry.morphTargetsRelative?1:1-o,c=i*t;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const ga=new N,ou=new N,lu=new qt;class ti{constructor(t=new N(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=ga.subVectors(n,e).cross(ou.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(ga),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||lu.getNormalMatrix(t),i=this.coplanarPoint(ga).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ui=new hs,cu=new ft(.5,.5),xr=new N;class Vo{constructor(t=new ti,e=new ti,n=new ti,i=new ti,r=new ti,o=new ti){this.planes=[t,e,n,i,r,o]}set(t,e,n,i,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Rn,n=!1){const i=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],d=r[5],u=r[6],m=r[7],g=r[8],_=r[9],p=r[10],f=r[11],b=r[12],v=r[13],x=r[14],T=r[15];if(i[0].setComponents(l-o,m-h,f-g,T-b).normalize(),i[1].setComponents(l+o,m+h,f+g,T+b).normalize(),i[2].setComponents(l+a,m+d,f+_,T+v).normalize(),i[3].setComponents(l-a,m-d,f-_,T-v).normalize(),n)i[4].setComponents(c,u,p,x).normalize(),i[5].setComponents(l-c,m-u,f-p,T-x).normalize();else if(i[4].setComponents(l-c,m-u,f-p,T-x).normalize(),e===Rn)i[5].setComponents(l+c,m+u,f+p,T+x).normalize();else if(e===Nr)i[5].setComponents(c,u,p,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ui.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ui.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ui)}intersectsSprite(t){ui.center.set(0,0,0);const e=cu.distanceTo(t.center);return ui.radius=.7071067811865476+e,ui.applyMatrix4(t.matrixWorld),this.intersectsSphere(ui)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(xr.x=i.normal.x>0?t.max.x:t.min.x,xr.y=i.normal.y>0?t.max.y:t.min.y,xr.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(xr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Wo extends ai{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new It(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Fl=new ue,Mo=new zo,vr=new hs,yr=new N;class jc extends Ne{constructor(t=new Fe,e=new Wo){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),vr.copy(n.boundingSphere),vr.applyMatrix4(i),vr.radius+=r,t.ray.intersectsSphere(vr)===!1)return;Fl.copy(i).invert(),Mo.copy(t.ray).applyMatrix4(Fl);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,d=n.attributes.position;if(l!==null){const u=Math.max(0,o.start),m=Math.min(l.count,o.start+o.count);for(let g=u,_=m;g<_;g++){const p=l.getX(g);yr.fromBufferAttribute(d,p),kl(yr,p,c,i,t,e,this)}}else{const u=Math.max(0,o.start),m=Math.min(d.count,o.start+o.count);for(let g=u,_=m;g<_;g++)yr.fromBufferAttribute(d,g),kl(yr,g,c,i,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function kl(s,t,e,n,i,r,o){const a=Mo.distanceSqToPoint(s);if(a<e){const c=new N;Mo.closestPointToPoint(s,c),c.applyMatrix4(n);const l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class Xo extends qe{constructor(t,e,n,i,r,o,a,c,l){super(t,e,n,i,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Jc extends qe{constructor(t,e,n=Ei,i,r,o,a=cn,c=cn,l,h=Bs,d=1){if(h!==Bs&&h!==zs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const u={width:t,height:e,depth:d};super(u,i,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Bo(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class Qc extends qe{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class qo extends Fe{constructor(t=1,e=1,n=4,i=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:i,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),r=Math.max(1,Math.floor(r));const o=[],a=[],c=[],l=[],h=e/2,d=Math.PI/2*t,u=e,m=2*d+u,g=n*2+r,_=i+1,p=new N,f=new N;for(let b=0;b<=g;b++){let v=0,x=0,T=0,A=0;if(b<=n){const S=b/n,M=S*Math.PI/2;x=-h-t*Math.cos(M),T=t*Math.sin(M),A=-t*Math.cos(M),v=S*d}else if(b<=n+r){const S=(b-n)/r;x=-h+S*e,T=t,A=0,v=d+S*u}else{const S=(b-n-r)/n,M=S*Math.PI/2;x=h+t*Math.sin(M),T=t*Math.cos(M),A=t*Math.sin(M),v=d+u+S*d}const C=Math.max(0,Math.min(1,v/m));let R=0;b===0?R=.5/i:b===g&&(R=-.5/i);for(let S=0;S<=i;S++){const M=S/i,P=M*Math.PI*2,D=Math.sin(P),V=Math.cos(P);f.x=-T*V,f.y=x,f.z=T*D,a.push(f.x,f.y,f.z),p.set(-T*V,A,T*D),p.normalize(),c.push(p.x,p.y,p.z),l.push(M+R,C)}if(b>0){const S=(b-1)*_;for(let M=0;M<i;M++){const P=S+M,D=S+M+1,V=b*_+M,G=b*_+M+1;o.push(P,D,V),o.push(D,G,V)}}}this.setIndex(o),this.setAttribute("position",new se(a,3)),this.setAttribute("normal",new se(c,3)),this.setAttribute("uv",new se(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new qo(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}}class Ln extends Fe{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);const r=[],o=[],a=[],c=[],l=new N,h=new ft;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let d=0,u=3;d<=e;d++,u+=3){const m=n+d/e*i;l.x=t*Math.cos(m),l.y=t*Math.sin(m),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[u]/t+1)/2,h.y=(o[u+1]/t+1)/2,c.push(h.x,h.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new se(o,3)),this.setAttribute("normal",new se(a,3)),this.setAttribute("uv",new se(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ln(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Bt extends Fe{constructor(t=1,e=1,n=1,i=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};const l=this;i=Math.floor(i),r=Math.floor(r);const h=[],d=[],u=[],m=[];let g=0;const _=[],p=n/2;let f=0;b(),o===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new se(d,3)),this.setAttribute("normal",new se(u,3)),this.setAttribute("uv",new se(m,2));function b(){const x=new N,T=new N;let A=0;const C=(e-t)/n;for(let R=0;R<=r;R++){const S=[],M=R/r,P=M*(e-t)+t;for(let D=0;D<=i;D++){const V=D/i,G=V*c+a,W=Math.sin(G),K=Math.cos(G);T.x=P*W,T.y=-M*n+p,T.z=P*K,d.push(T.x,T.y,T.z),x.set(W,C,K).normalize(),u.push(x.x,x.y,x.z),m.push(V,1-M),S.push(g++)}_.push(S)}for(let R=0;R<i;R++)for(let S=0;S<r;S++){const M=_[S][R],P=_[S+1][R],D=_[S+1][R+1],V=_[S][R+1];(t>0||S!==0)&&(h.push(M,P,V),A+=3),(e>0||S!==r-1)&&(h.push(P,D,V),A+=3)}l.addGroup(f,A,0),f+=A}function v(x){const T=g,A=new ft,C=new N;let R=0;const S=x===!0?t:e,M=x===!0?1:-1;for(let D=1;D<=i;D++)d.push(0,p*M,0),u.push(0,M,0),m.push(.5,.5),g++;const P=g;for(let D=0;D<=i;D++){const G=D/i*c+a,W=Math.cos(G),K=Math.sin(G);C.x=S*K,C.y=p*M,C.z=S*W,d.push(C.x,C.y,C.z),u.push(0,M,0),A.x=W*.5+.5,A.y=K*.5*M+.5,m.push(A.x,A.y),g++}for(let D=0;D<i;D++){const V=T+D,G=P+D;x===!0?h.push(G,G+1,V):h.push(G+1,G,V),R+=3}l.addGroup(f,R,x===!0?1:2),f+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Bt(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Ue extends Bt{constructor(t=1,e=1,n=32,i=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,i,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new Ue(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Ys extends Fe{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};const r=[],o=[];a(i),l(n),h(),this.setAttribute("position",new se(r,3)),this.setAttribute("normal",new se(r.slice(),3)),this.setAttribute("uv",new se(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(b){const v=new N,x=new N,T=new N;for(let A=0;A<e.length;A+=3)m(e[A+0],v),m(e[A+1],x),m(e[A+2],T),c(v,x,T,b)}function c(b,v,x,T){const A=T+1,C=[];for(let R=0;R<=A;R++){C[R]=[];const S=b.clone().lerp(x,R/A),M=v.clone().lerp(x,R/A),P=A-R;for(let D=0;D<=P;D++)D===0&&R===A?C[R][D]=S:C[R][D]=S.clone().lerp(M,D/P)}for(let R=0;R<A;R++)for(let S=0;S<2*(A-R)-1;S++){const M=Math.floor(S/2);S%2===0?(u(C[R][M+1]),u(C[R+1][M]),u(C[R][M])):(u(C[R][M+1]),u(C[R+1][M+1]),u(C[R+1][M]))}}function l(b){const v=new N;for(let x=0;x<r.length;x+=3)v.x=r[x+0],v.y=r[x+1],v.z=r[x+2],v.normalize().multiplyScalar(b),r[x+0]=v.x,r[x+1]=v.y,r[x+2]=v.z}function h(){const b=new N;for(let v=0;v<r.length;v+=3){b.x=r[v+0],b.y=r[v+1],b.z=r[v+2];const x=p(b)/2/Math.PI+.5,T=f(b)/Math.PI+.5;o.push(x,1-T)}g(),d()}function d(){for(let b=0;b<o.length;b+=6){const v=o[b+0],x=o[b+2],T=o[b+4],A=Math.max(v,x,T),C=Math.min(v,x,T);A>.9&&C<.1&&(v<.2&&(o[b+0]+=1),x<.2&&(o[b+2]+=1),T<.2&&(o[b+4]+=1))}}function u(b){r.push(b.x,b.y,b.z)}function m(b,v){const x=b*3;v.x=t[x+0],v.y=t[x+1],v.z=t[x+2]}function g(){const b=new N,v=new N,x=new N,T=new N,A=new ft,C=new ft,R=new ft;for(let S=0,M=0;S<r.length;S+=9,M+=6){b.set(r[S+0],r[S+1],r[S+2]),v.set(r[S+3],r[S+4],r[S+5]),x.set(r[S+6],r[S+7],r[S+8]),A.set(o[M+0],o[M+1]),C.set(o[M+2],o[M+3]),R.set(o[M+4],o[M+5]),T.copy(b).add(v).add(x).divideScalar(3);const P=p(T);_(A,M+0,b,P),_(C,M+2,v,P),_(R,M+4,x,P)}}function _(b,v,x,T){T<0&&b.x===1&&(o[v]=b.x-1),x.x===0&&x.z===0&&(o[v]=T/2/Math.PI+.5)}function p(b){return Math.atan2(b.z,-b.x)}function f(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ys(t.vertices,t.indices,t.radius,t.details)}}class Gr extends Ys{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Gr(t.radius,t.detail)}}class In{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,i=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let i=0;const r=n.length;let o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(i=Math.floor(a+(c-a)/2),l=n[i]-o,l<0)a=i+1;else if(l>0)c=i-1;else{c=i;break}if(i=c,n[i]===o)return i/(r-1);const h=n[i],u=n[i+1]-h,m=(o-h)/u;return(i+m)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);const o=this.getPoint(i),a=this.getPoint(r),c=e||(o.isVector2?new ft:new N);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new N,i=[],r=[],o=[],a=new N,c=new ue;for(let m=0;m<=t;m++){const g=m/t;i[m]=this.getTangentAt(g,new N)}r[0]=new N,o[0]=new N;let l=Number.MAX_VALUE;const h=Math.abs(i[0].x),d=Math.abs(i[0].y),u=Math.abs(i[0].z);h<=l&&(l=h,n.set(1,0,0)),d<=l&&(l=d,n.set(0,1,0)),u<=l&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let m=1;m<=t;m++){if(r[m]=r[m-1].clone(),o[m]=o[m-1].clone(),a.crossVectors(i[m-1],i[m]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(Kt(i[m-1].dot(i[m]),-1,1));r[m].applyMatrix4(c.makeRotationAxis(a,g))}o[m].crossVectors(i[m],r[m])}if(e===!0){let m=Math.acos(Kt(r[0].dot(r[t]),-1,1));m/=t,i[0].dot(a.crossVectors(r[0],r[t]))>0&&(m=-m);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(i[g],m*g)),o[g].crossVectors(i[g],r[g])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class $o extends In{constructor(t=0,e=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new ft){const n=e,i=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);const a=this.aStartAngle+t*r;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=c-this.aX,m=l-this.aY;c=u*h-m*d+this.aX,l=u*d+m*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class hu extends $o{constructor(t,e,n,i,r,o){super(t,e,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Yo(){let s=0,t=0,e=0,n=0;function i(r,o,a,c){s=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){i(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,d){let u=(o-r)/l-(a-r)/(l+h)+(a-o)/h,m=(a-o)/h-(c-o)/(h+d)+(c-a)/d;u*=h,m*=h,i(o,a,u,m)},calc:function(r){const o=r*r,a=o*r;return s+t*r+e*o+n*a}}}const Mr=new N,_a=new Yo,xa=new Yo,va=new Yo;class du extends In{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new N){const n=e,i=this.points,r=i.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=i[(a-1)%r]:(Mr.subVectors(i[0],i[1]).add(i[0]),l=Mr);const d=i[a%r],u=i[(a+1)%r];if(this.closed||a+2<r?h=i[(a+2)%r]:(Mr.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=Mr),this.curveType==="centripetal"||this.curveType==="chordal"){const m=this.curveType==="chordal"?.5:.25;let g=Math.pow(l.distanceToSquared(d),m),_=Math.pow(d.distanceToSquared(u),m),p=Math.pow(u.distanceToSquared(h),m);_<1e-4&&(_=1),g<1e-4&&(g=_),p<1e-4&&(p=_),_a.initNonuniformCatmullRom(l.x,d.x,u.x,h.x,g,_,p),xa.initNonuniformCatmullRom(l.y,d.y,u.y,h.y,g,_,p),va.initNonuniformCatmullRom(l.z,d.z,u.z,h.z,g,_,p)}else this.curveType==="catmullrom"&&(_a.initCatmullRom(l.x,d.x,u.x,h.x,this.tension),xa.initCatmullRom(l.y,d.y,u.y,h.y,this.tension),va.initCatmullRom(l.z,d.z,u.z,h.z,this.tension));return n.set(_a.calc(c),xa.calc(c),va.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new N().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Ol(s,t,e,n,i){const r=(n-t)*.5,o=(i-e)*.5,a=s*s,c=s*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*s+e}function uu(s,t){const e=1-s;return e*e*t}function fu(s,t){return 2*(1-s)*s*t}function pu(s,t){return s*s*t}function Is(s,t,e,n){return uu(s,t)+fu(s,e)+pu(s,n)}function mu(s,t){const e=1-s;return e*e*e*t}function gu(s,t){const e=1-s;return 3*e*e*s*t}function _u(s,t){return 3*(1-s)*s*s*t}function xu(s,t){return s*s*s*t}function Us(s,t,e,n,i){return mu(s,t)+gu(s,e)+_u(s,n)+xu(s,i)}class th extends In{constructor(t=new ft,e=new ft,n=new ft,i=new ft){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new ft){const n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Us(t,i.x,r.x,o.x,a.x),Us(t,i.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class vu extends In{constructor(t=new N,e=new N,n=new N,i=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new N){const n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Us(t,i.x,r.x,o.x,a.x),Us(t,i.y,r.y,o.y,a.y),Us(t,i.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class eh extends In{constructor(t=new ft,e=new ft){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ft){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ft){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class yu extends In{constructor(t=new N,e=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new N){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new N){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class nh extends In{constructor(t=new ft,e=new ft,n=new ft){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ft){const n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(Is(t,i.x,r.x,o.x),Is(t,i.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Mu extends In{constructor(t=new N,e=new N,n=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new N){const n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(Is(t,i.x,r.x,o.x),Is(t,i.y,r.y,o.y),Is(t,i.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class ih extends In{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ft){const n=e,i=this.points,r=(i.length-1)*t,o=Math.floor(r),a=r-o,c=i[o===0?o:o-1],l=i[o],h=i[o>i.length-2?i.length-1:o+1],d=i[o>i.length-3?i.length-1:o+2];return n.set(Ol(a,c.x,l.x,h.x,d.x),Ol(a,c.y,l.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new ft().fromArray(i))}return this}}var Bl=Object.freeze({__proto__:null,ArcCurve:hu,CatmullRomCurve3:du,CubicBezierCurve:th,CubicBezierCurve3:vu,EllipseCurve:$o,LineCurve:eh,LineCurve3:yu,QuadraticBezierCurve:nh,QuadraticBezierCurve3:Mu,SplineCurve:ih});class Su extends In{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Bl[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),i=this.getCurveLengths();let r=0;for(;r<i.length;){if(i[r]>=n){const o=i[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let i=0,r=this.curves;i<r.length;i++){const o=r[i],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){const h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(new Bl[i.type]().fromJSON(i))}return this}}class zl extends Su{constructor(t){super(),this.type="Path",this.currentPoint=new ft,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new eh(this.currentPoint.clone(),new ft(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){const r=new nh(this.currentPoint.clone(),new ft(t,e),new ft(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,o){const a=new th(this.currentPoint.clone(),new ft(t,e),new ft(n,i),new ft(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new ih(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,o){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,i,r,o),this}absarc(t,e,n,i,r,o){return this.absellipse(t,e,n,n,i,r,o),this}ellipse(t,e,n,i,r,o,a,c){const l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,i,r,o,a,c),this}absellipse(t,e,n,i,r,o,a,c){const l=new $o(t,e,n,i,r,o,a,c);if(this.curves.length>0){const d=l.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(l);const h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class sh extends zl{constructor(t){super(t),this.uuid=Pn(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(new zl().fromJSON(i))}return this}}function bu(s,t,e=2){const n=t&&t.length,i=n?t[0]*e:s.length;let r=rh(s,0,i,e,!0);const o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(n&&(r=Ru(s,t,r,e)),s.length>80*e){a=1/0,c=1/0;let h=-1/0,d=-1/0;for(let u=e;u<i;u+=e){const m=s[u],g=s[u+1];m<a&&(a=m),g<c&&(c=g),m>h&&(h=m),g>d&&(d=g)}l=Math.max(h-a,d-c),l=l!==0?32767/l:0}return Vs(r,o,e,a,c,l,0),o}function rh(s,t,e,n,i){let r;if(i===Bu(s,t,e,n)>0)for(let o=t;o<e;o+=n)r=Hl(o/n|0,s[o],s[o+1],r);else for(let o=e-n;o>=t;o-=n)r=Hl(o/n|0,s[o],s[o+1],r);return r&&ls(r,r.next)&&(Xs(r),r=r.next),r}function Ai(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(ls(e,e.next)||Ae(e.prev,e,e.next)===0)){if(Xs(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Vs(s,t,e,n,i,r,o){if(!s)return;!o&&r&&Iu(s,n,i,r);let a=s;for(;s.prev!==s.next;){const c=s.prev,l=s.next;if(r?Eu(s,n,i,r):wu(s)){t.push(c.i,s.i,l.i),Xs(s),s=l.next,a=l.next;continue}if(s=l,s===a){o?o===1?(s=Tu(Ai(s),t),Vs(s,t,e,n,i,r,2)):o===2&&Au(s,t,e,n,i,r):Vs(Ai(s),t,e,n,i,r,1);break}}}function wu(s){const t=s.prev,e=s,n=s.next;if(Ae(t,e,n)>=0)return!1;const i=t.x,r=e.x,o=n.x,a=t.y,c=e.y,l=n.y,h=Math.min(i,r,o),d=Math.min(a,c,l),u=Math.max(i,r,o),m=Math.max(a,c,l);let g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=u&&g.y>=d&&g.y<=m&&Ts(i,a,r,c,o,l,g.x,g.y)&&Ae(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Eu(s,t,e,n){const i=s.prev,r=s,o=s.next;if(Ae(i,r,o)>=0)return!1;const a=i.x,c=r.x,l=o.x,h=i.y,d=r.y,u=o.y,m=Math.min(a,c,l),g=Math.min(h,d,u),_=Math.max(a,c,l),p=Math.max(h,d,u),f=So(m,g,t,e,n),b=So(_,p,t,e,n);let v=s.prevZ,x=s.nextZ;for(;v&&v.z>=f&&x&&x.z<=b;){if(v.x>=m&&v.x<=_&&v.y>=g&&v.y<=p&&v!==i&&v!==o&&Ts(a,h,c,d,l,u,v.x,v.y)&&Ae(v.prev,v,v.next)>=0||(v=v.prevZ,x.x>=m&&x.x<=_&&x.y>=g&&x.y<=p&&x!==i&&x!==o&&Ts(a,h,c,d,l,u,x.x,x.y)&&Ae(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;v&&v.z>=f;){if(v.x>=m&&v.x<=_&&v.y>=g&&v.y<=p&&v!==i&&v!==o&&Ts(a,h,c,d,l,u,v.x,v.y)&&Ae(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;x&&x.z<=b;){if(x.x>=m&&x.x<=_&&x.y>=g&&x.y<=p&&x!==i&&x!==o&&Ts(a,h,c,d,l,u,x.x,x.y)&&Ae(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function Tu(s,t){let e=s;do{const n=e.prev,i=e.next.next;!ls(n,i)&&oh(n,e,e.next,i)&&Ws(n,i)&&Ws(i,n)&&(t.push(n.i,e.i,i.i),Xs(e),Xs(e.next),e=s=i),e=e.next}while(e!==s);return Ai(e)}function Au(s,t,e,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Fu(o,a)){let c=lh(o,a);o=Ai(o,o.next),c=Ai(c,c.next),Vs(o,t,e,n,i,r,0),Vs(c,t,e,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function Ru(s,t,e,n){const i=[];for(let r=0,o=t.length;r<o;r++){const a=t[r]*n,c=r<o-1?t[r+1]*n:s.length,l=rh(s,a,c,n,!1);l===l.next&&(l.steiner=!0),i.push(Nu(l))}i.sort(Cu);for(let r=0;r<i.length;r++)e=Pu(i[r],e);return e}function Cu(s,t){let e=s.x-t.x;if(e===0&&(e=s.y-t.y,e===0)){const n=(s.next.y-s.y)/(s.next.x-s.x),i=(t.next.y-t.y)/(t.next.x-t.x);e=n-i}return e}function Pu(s,t){const e=Lu(s,t);if(!e)return t;const n=lh(e,s);return Ai(n,n.next),Ai(e,e.next)}function Lu(s,t){let e=t;const n=s.x,i=s.y;let r=-1/0,o;if(ls(s,e))return e;do{if(ls(s,e.next))return e.next;if(i<=e.y&&i>=e.next.y&&e.next.y!==e.y){const d=e.x+(i-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=n&&d>r&&(r=d,o=e.x<e.next.x?e:e.next,d===n))return o}e=e.next}while(e!==t);if(!o)return null;const a=o,c=o.x,l=o.y;let h=1/0;e=o;do{if(n>=e.x&&e.x>=c&&n!==e.x&&ah(i<l?n:r,i,c,l,i<l?r:n,i,e.x,e.y)){const d=Math.abs(i-e.y)/(n-e.x);Ws(e,s)&&(d<h||d===h&&(e.x>o.x||e.x===o.x&&Du(o,e)))&&(o=e,h=d)}e=e.next}while(e!==a);return o}function Du(s,t){return Ae(s.prev,s,t.prev)<0&&Ae(t.next,s,s.next)<0}function Iu(s,t,e,n){let i=s;do i.z===0&&(i.z=So(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,Uu(i)}function Uu(s){let t,e=1;do{let n=s,i;s=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let l=0;l<e&&(a++,o=o.nextZ,!!o);l++);let c=e;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(i=n,n=n.nextZ,a--):(i=o,o=o.nextZ,c--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=o}r.nextZ=null,e*=2}while(t>1);return s}function So(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function Nu(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function ah(s,t,e,n,i,r,o,a){return(i-o)*(t-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(i-o)*(n-a)}function Ts(s,t,e,n,i,r,o,a){return!(s===o&&t===a)&&ah(s,t,e,n,i,r,o,a)}function Fu(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!ku(s,t)&&(Ws(s,t)&&Ws(t,s)&&Ou(s,t)&&(Ae(s.prev,s,t.prev)||Ae(s,t.prev,t))||ls(s,t)&&Ae(s.prev,s,s.next)>0&&Ae(t.prev,t,t.next)>0)}function Ae(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function ls(s,t){return s.x===t.x&&s.y===t.y}function oh(s,t,e,n){const i=br(Ae(s,t,e)),r=br(Ae(s,t,n)),o=br(Ae(e,n,s)),a=br(Ae(e,n,t));return!!(i!==r&&o!==a||i===0&&Sr(s,e,t)||r===0&&Sr(s,n,t)||o===0&&Sr(e,s,n)||a===0&&Sr(e,t,n))}function Sr(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function br(s){return s>0?1:s<0?-1:0}function ku(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&oh(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function Ws(s,t){return Ae(s.prev,s,s.next)<0?Ae(s,t,s.next)>=0&&Ae(s,s.prev,t)>=0:Ae(s,t,s.prev)<0||Ae(s,s.next,t)<0}function Ou(s,t){let e=s,n=!1;const i=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function lh(s,t){const e=bo(s.i,s.x,s.y),n=bo(t.i,t.x,t.y),i=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Hl(s,t,e,n){const i=bo(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Xs(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function bo(s,t,e){return{i:s,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Bu(s,t,e,n){let i=0;for(let r=t,o=e-n;r<e;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}class zu{static triangulate(t,e,n=2){return bu(t,e,n)}}class Ns{static area(t){const e=t.length;let n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return n*.5}static isClockWise(t){return Ns.area(t)<0}static triangulateShape(t,e){const n=[],i=[],r=[];Gl(t),Vl(n,t);let o=t.length;e.forEach(Gl);for(let c=0;c<e.length;c++)i.push(o),o+=e[c].length,Vl(n,e[c]);const a=zu.triangulate(n,i);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}}function Gl(s){const t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function Vl(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}class Or extends Ys{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Or(t.radius,t.detail)}}class vn extends Ys{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new vn(t.radius,t.detail)}}class mn extends Fe{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(i),l=a+1,h=c+1,d=t/a,u=e/c,m=[],g=[],_=[],p=[];for(let f=0;f<h;f++){const b=f*u-o;for(let v=0;v<l;v++){const x=v*d-r;g.push(x,-b,0),_.push(0,0,1),p.push(v/a),p.push(1-f/c)}}for(let f=0;f<c;f++)for(let b=0;b<a;b++){const v=b+l*f,x=b+l*(f+1),T=b+1+l*(f+1),A=b+1+l*f;m.push(v,x,A),m.push(x,T,A)}this.setIndex(m),this.setAttribute("position",new se(g,3)),this.setAttribute("normal",new se(_,3)),this.setAttribute("uv",new se(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new mn(t.width,t.height,t.widthSegments,t.heightSegments)}}class Gn extends Fe{constructor(t=.5,e=1,n=32,i=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);const a=[],c=[],l=[],h=[];let d=t;const u=(e-t)/i,m=new N,g=new ft;for(let _=0;_<=i;_++){for(let p=0;p<=n;p++){const f=r+p/n*o;m.x=d*Math.cos(f),m.y=d*Math.sin(f),c.push(m.x,m.y,m.z),l.push(0,0,1),g.x=(m.x/e+1)/2,g.y=(m.y/e+1)/2,h.push(g.x,g.y)}d+=u}for(let _=0;_<i;_++){const p=_*(n+1);for(let f=0;f<n;f++){const b=f+p,v=b,x=b+n+1,T=b+n+2,A=b+1;a.push(v,x,A),a.push(x,T,A)}}this.setIndex(a),this.setAttribute("position",new se(c,3)),this.setAttribute("normal",new se(l,3)),this.setAttribute("uv",new se(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Gn(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Zo extends Fe{constructor(t=new sh([new ft(0,.5),new ft(-.5,-.5),new ft(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const n=[],i=[],r=[],o=[];let a=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let h=0;h<t.length;h++)l(t[h]),this.addGroup(a,c,h),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new se(i,3)),this.setAttribute("normal",new se(r,3)),this.setAttribute("uv",new se(o,2));function l(h){const d=i.length/3,u=h.extractPoints(e);let m=u.shape;const g=u.holes;Ns.isClockWise(m)===!1&&(m=m.reverse());for(let p=0,f=g.length;p<f;p++){const b=g[p];Ns.isClockWise(b)===!0&&(g[p]=b.reverse())}const _=Ns.triangulateShape(m,g);for(let p=0,f=g.length;p<f;p++){const b=g[p];m=m.concat(b)}for(let p=0,f=m.length;p<f;p++){const b=m[p];i.push(b.x,b.y,0),r.push(0,0,1),o.push(b.x,b.y)}for(let p=0,f=_.length;p<f;p++){const b=_[p],v=b[0]+d,x=b[1]+d,T=b[2]+d;n.push(v,x,T),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return Hu(e,t)}static fromJSON(t,e){const n=[];for(let i=0,r=t.shapes.length;i<r;i++){const o=e[t.shapes[i]];n.push(o)}return new Zo(n,t.curveSegments)}}function Hu(s,t){if(t.shapes=[],Array.isArray(s))for(let e=0,n=s.length;e<n;e++){const i=s[e];t.shapes.push(i.uuid)}else t.shapes.push(s.uuid);return t}class yn extends Fe{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(o+a,Math.PI);let l=0;const h=[],d=new N,u=new N,m=[],g=[],_=[],p=[];for(let f=0;f<=n;f++){const b=[],v=f/n;let x=0;f===0&&o===0?x=.5/e:f===n&&c===Math.PI&&(x=-.5/e);for(let T=0;T<=e;T++){const A=T/e;d.x=-t*Math.cos(i+A*r)*Math.sin(o+v*a),d.y=t*Math.cos(o+v*a),d.z=t*Math.sin(i+A*r)*Math.sin(o+v*a),g.push(d.x,d.y,d.z),u.copy(d).normalize(),_.push(u.x,u.y,u.z),p.push(A+x,1-v),b.push(l++)}h.push(b)}for(let f=0;f<n;f++)for(let b=0;b<e;b++){const v=h[f][b+1],x=h[f][b],T=h[f+1][b],A=h[f+1][b+1];(f!==0||o>0)&&m.push(v,x,A),(f!==n-1||c<Math.PI)&&m.push(x,T,A)}this.setIndex(m),this.setAttribute("position",new se(g,3)),this.setAttribute("normal",new se(_,3)),this.setAttribute("uv",new se(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new yn(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class nn extends Fe{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);const o=[],a=[],c=[],l=[],h=new N,d=new N,u=new N;for(let m=0;m<=n;m++)for(let g=0;g<=i;g++){const _=g/i*r,p=m/n*Math.PI*2;d.x=(t+e*Math.cos(p))*Math.cos(_),d.y=(t+e*Math.cos(p))*Math.sin(_),d.z=e*Math.sin(p),a.push(d.x,d.y,d.z),h.x=t*Math.cos(_),h.y=t*Math.sin(_),u.subVectors(d,h).normalize(),c.push(u.x,u.y,u.z),l.push(g/i),l.push(m/n)}for(let m=1;m<=n;m++)for(let g=1;g<=i;g++){const _=(i+1)*m+g-1,p=(i+1)*(m-1)+g-1,f=(i+1)*(m-1)+g,b=(i+1)*m+g;o.push(_,p,b),o.push(p,f,b)}this.setIndex(o),this.setAttribute("position",new se(a,3)),this.setAttribute("normal",new se(c,3)),this.setAttribute("uv",new se(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new nn(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class De extends ai{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new It(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new It(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ko,this.normalScale=new ft(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Gu extends ai{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new It(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new It(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ko,this.normalScale=new ft(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bn,this.combine=Ro,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Vu extends ai{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ad,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Wu extends ai{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class Ko extends Ne{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new It(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class jo extends Ko{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ne.DEFAULT_UP),this.updateMatrix(),this.groundColor=new It(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const ya=new ue,Wl=new N,Xl=new N;class ch{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ft(512,512),this.mapType=Dn,this.map=null,this.mapPass=null,this.matrix=new ue,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Vo,this._frameExtents=new ft(1,1),this._viewportCount=1,this._viewports=[new _e(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Wl.setFromMatrixPosition(t.matrixWorld),e.position.copy(Wl),Xl.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Xl),e.updateMatrixWorld(),ya.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ya,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ya)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const ql=new ue,bs=new N,Ma=new N;class Xu extends ch{constructor(){super(new Je(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ft(4,2),this._viewportCount=6,this._viewports=[new _e(2,1,1,1),new _e(0,1,1,1),new _e(3,1,1,1),new _e(1,1,1,1),new _e(3,0,1,1),new _e(1,0,1,1)],this._cubeDirections=[new N(1,0,0),new N(-1,0,0),new N(0,0,1),new N(0,0,-1),new N(0,1,0),new N(0,-1,0)],this._cubeUps=[new N(0,1,0),new N(0,1,0),new N(0,1,0),new N(0,1,0),new N(0,0,1),new N(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,i=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),bs.setFromMatrixPosition(t.matrixWorld),n.position.copy(bs),Ma.copy(n.position),Ma.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Ma),n.updateMatrixWorld(),i.makeTranslation(-bs.x,-bs.y,-bs.z),ql.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ql,n.coordinateSystem,n.reversedDepth)}}class bi extends Ko{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Xu}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class hh extends Yc{constructor(t=-1,e=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-t,o=n+t,a=i+e,c=i-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class qu extends ch{constructor(){super(new hh(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class wi extends Ko{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ne.DEFAULT_UP),this.updateMatrix(),this.target=new Ne,this.shadow=new qu}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class $u extends Je{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}const $l=new ue;class Yu{constructor(t,e,n=0,i=1/0){this.ray=new zo(t,e),this.near=n,this.far=i,this.camera=null,this.layers=new Ho,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return $l.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4($l),this}intersectObject(t,e=!0,n=[]){return wo(t,this,n,e),n.sort(Yl),n}intersectObjects(t,e=!0,n=[]){for(let i=0,r=t.length;i<r;i++)wo(t[i],this,n,e);return n.sort(Yl),n}}function Yl(s,t){return s.distance-t.distance}function wo(s,t,e,n){let i=!0;if(s.layers.test(t.layers)&&s.raycast(t,e)===!1&&(i=!1),i===!0&&n===!0){const r=s.children;for(let o=0,a=r.length;o<a;o++)wo(r[o],t,e,!0)}}function Zl(s,t,e,n){const i=Zu(n);switch(e){case Oc:return s*t;case Io:return s*t/i.components*i.byteLength;case Uo:return s*t/i.components*i.byteLength;case zc:return s*t*2/i.components*i.byteLength;case No:return s*t*2/i.components*i.byteLength;case Bc:return s*t*3/i.components*i.byteLength;case Sn:return s*t*4/i.components*i.byteLength;case Fo:return s*t*4/i.components*i.byteLength;case Rr:case Cr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Pr:case Lr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case qa:case Ya:return Math.max(s,16)*Math.max(t,8)/4;case Xa:case $a:return Math.max(s,8)*Math.max(t,8)/2;case Za:case Ka:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case ja:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Ja:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Qa:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case to:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case eo:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case no:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case io:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case so:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case ro:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case ao:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case oo:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case lo:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case co:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case ho:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case uo:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case fo:case po:case mo:return Math.ceil(s/4)*Math.ceil(t/4)*16;case go:case _o:return Math.ceil(s/4)*Math.ceil(t/4)*8;case xo:case vo:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Zu(s){switch(s){case Dn:case Uc:return{byteLength:1,components:1};case ks:case Nc:case qs:return{byteLength:2,components:1};case Lo:case Do:return{byteLength:2,components:4};case Ei:case Po:case An:return{byteLength:4,components:1};case Fc:case kc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ao}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ao);function dh(){let s=null,t=!1,e=null,n=null;function i(r,o){e(r,o),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function Ku(s){const t=new WeakMap;function e(a,c){const l=a.array,h=a.usage,d=l.byteLength,u=s.createBuffer();s.bindBuffer(c,u),s.bufferData(c,l,h),a.onUploadCallback();let m;if(l instanceof Float32Array)m=s.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)m=s.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?m=s.HALF_FLOAT:m=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)m=s.SHORT;else if(l instanceof Uint32Array)m=s.UNSIGNED_INT;else if(l instanceof Int32Array)m=s.INT;else if(l instanceof Int8Array)m=s.BYTE;else if(l instanceof Uint8Array)m=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)m=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:m,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,c,l){const h=c.array,d=c.updateRanges;if(s.bindBuffer(l,a),d.length===0)s.bufferSubData(l,0,h);else{d.sort((m,g)=>m.start-g.start);let u=0;for(let m=1;m<d.length;m++){const g=d[u],_=d[m];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++u,d[u]=_)}d.length=u+1;for(let m=0,g=d.length;m<g;m++){const _=d[m];s.bufferSubData(l,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(s.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:i,remove:r,update:o}}var ju=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ju=`#ifdef USE_ALPHAHASH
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
#endif`,Qu=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,tf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ef=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,nf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,sf=`#ifdef USE_AOMAP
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
#endif`,rf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,af=`#ifdef USE_BATCHING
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
#endif`,of=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,lf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,cf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,hf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,df=`#ifdef USE_IRIDESCENCE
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
#endif`,uf=`#ifdef USE_BUMPMAP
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
#endif`,ff=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,pf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,mf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,gf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,_f=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,xf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,vf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,yf=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Mf=`#define PI 3.141592653589793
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
} // validated`,Sf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,bf=`vec3 transformedNormal = objectNormal;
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
#endif`,wf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ef=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Tf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Af=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Rf="gl_FragColor = linearToOutputTexel( gl_FragColor );",Cf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Pf=`#ifdef USE_ENVMAP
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
#endif`,Lf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Df=`#ifdef USE_ENVMAP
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
#endif`,If=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Uf=`#ifdef USE_ENVMAP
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
#endif`,Nf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ff=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,kf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Of=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Bf=`#ifdef USE_GRADIENTMAP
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
#endif`,Hf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Gf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Vf=`uniform bool receiveShadow;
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
#endif`,Wf=`#ifdef USE_ENVMAP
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
#endif`,Xf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,qf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,$f=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Yf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Zf=`PhysicalMaterial material;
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
#endif`,Kf=`struct PhysicalMaterial {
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
}`,jf=`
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
#endif`,Jf=`#if defined( RE_IndirectDiffuse )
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
#endif`,Qf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,tp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ep=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,np=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ip=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,sp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,rp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ap=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,op=`#if defined( USE_POINTS_UV )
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
#endif`,lp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,cp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,hp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,dp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,up=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,fp=`#ifdef USE_MORPHTARGETS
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
#endif`,pp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,mp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,gp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,_p=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,xp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,vp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,yp=`#ifdef USE_NORMALMAP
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
#endif`,Mp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Sp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,bp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,wp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ep=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Tp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ap=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Rp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Cp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Pp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Lp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Dp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ip=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Up=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Np=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Fp=`float getShadowMask() {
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
}`,kp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Op=`#ifdef USE_SKINNING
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
#endif`,Bp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,zp=`#ifdef USE_SKINNING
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
#endif`,Hp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Gp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Vp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Wp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Xp=`#ifdef USE_TRANSMISSION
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
#endif`,qp=`#ifdef USE_TRANSMISSION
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
#endif`,$p=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Yp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Kp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const jp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Jp=`uniform sampler2D t2D;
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
}`,Qp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,t0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,e0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,n0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,i0=`#include <common>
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
}`,s0=`#if DEPTH_PACKING == 3200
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
}`,r0=`#define DISTANCE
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
}`,a0=`#define DISTANCE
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
}`,o0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,l0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,c0=`uniform float scale;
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
}`,h0=`uniform vec3 diffuse;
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
}`,d0=`#include <common>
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
}`,u0=`uniform vec3 diffuse;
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
}`,f0=`#define LAMBERT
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
}`,p0=`#define LAMBERT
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
}`,m0=`#define MATCAP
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
}`,g0=`#define MATCAP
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
}`,_0=`#define NORMAL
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
}`,x0=`#define NORMAL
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
}`,v0=`#define PHONG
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
}`,y0=`#define PHONG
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
}`,M0=`#define STANDARD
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
}`,S0=`#define STANDARD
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
}`,b0=`#define TOON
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
}`,w0=`#define TOON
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
}`,E0=`uniform float size;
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
}`,T0=`uniform vec3 diffuse;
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
}`,A0=`#include <common>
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
}`,R0=`uniform vec3 color;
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
}`,C0=`uniform float rotation;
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
}`,P0=`uniform vec3 diffuse;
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
}`,$t={alphahash_fragment:ju,alphahash_pars_fragment:Ju,alphamap_fragment:Qu,alphamap_pars_fragment:tf,alphatest_fragment:ef,alphatest_pars_fragment:nf,aomap_fragment:sf,aomap_pars_fragment:rf,batching_pars_vertex:af,batching_vertex:of,begin_vertex:lf,beginnormal_vertex:cf,bsdfs:hf,iridescence_fragment:df,bumpmap_pars_fragment:uf,clipping_planes_fragment:ff,clipping_planes_pars_fragment:pf,clipping_planes_pars_vertex:mf,clipping_planes_vertex:gf,color_fragment:_f,color_pars_fragment:xf,color_pars_vertex:vf,color_vertex:yf,common:Mf,cube_uv_reflection_fragment:Sf,defaultnormal_vertex:bf,displacementmap_pars_vertex:wf,displacementmap_vertex:Ef,emissivemap_fragment:Tf,emissivemap_pars_fragment:Af,colorspace_fragment:Rf,colorspace_pars_fragment:Cf,envmap_fragment:Pf,envmap_common_pars_fragment:Lf,envmap_pars_fragment:Df,envmap_pars_vertex:If,envmap_physical_pars_fragment:Wf,envmap_vertex:Uf,fog_vertex:Nf,fog_pars_vertex:Ff,fog_fragment:kf,fog_pars_fragment:Of,gradientmap_pars_fragment:Bf,lightmap_pars_fragment:zf,lights_lambert_fragment:Hf,lights_lambert_pars_fragment:Gf,lights_pars_begin:Vf,lights_toon_fragment:Xf,lights_toon_pars_fragment:qf,lights_phong_fragment:$f,lights_phong_pars_fragment:Yf,lights_physical_fragment:Zf,lights_physical_pars_fragment:Kf,lights_fragment_begin:jf,lights_fragment_maps:Jf,lights_fragment_end:Qf,logdepthbuf_fragment:tp,logdepthbuf_pars_fragment:ep,logdepthbuf_pars_vertex:np,logdepthbuf_vertex:ip,map_fragment:sp,map_pars_fragment:rp,map_particle_fragment:ap,map_particle_pars_fragment:op,metalnessmap_fragment:lp,metalnessmap_pars_fragment:cp,morphinstance_vertex:hp,morphcolor_vertex:dp,morphnormal_vertex:up,morphtarget_pars_vertex:fp,morphtarget_vertex:pp,normal_fragment_begin:mp,normal_fragment_maps:gp,normal_pars_fragment:_p,normal_pars_vertex:xp,normal_vertex:vp,normalmap_pars_fragment:yp,clearcoat_normal_fragment_begin:Mp,clearcoat_normal_fragment_maps:Sp,clearcoat_pars_fragment:bp,iridescence_pars_fragment:wp,opaque_fragment:Ep,packing:Tp,premultiplied_alpha_fragment:Ap,project_vertex:Rp,dithering_fragment:Cp,dithering_pars_fragment:Pp,roughnessmap_fragment:Lp,roughnessmap_pars_fragment:Dp,shadowmap_pars_fragment:Ip,shadowmap_pars_vertex:Up,shadowmap_vertex:Np,shadowmask_pars_fragment:Fp,skinbase_vertex:kp,skinning_pars_vertex:Op,skinning_vertex:Bp,skinnormal_vertex:zp,specularmap_fragment:Hp,specularmap_pars_fragment:Gp,tonemapping_fragment:Vp,tonemapping_pars_fragment:Wp,transmission_fragment:Xp,transmission_pars_fragment:qp,uv_pars_fragment:$p,uv_pars_vertex:Yp,uv_vertex:Zp,worldpos_vertex:Kp,background_vert:jp,background_frag:Jp,backgroundCube_vert:Qp,backgroundCube_frag:t0,cube_vert:e0,cube_frag:n0,depth_vert:i0,depth_frag:s0,distanceRGBA_vert:r0,distanceRGBA_frag:a0,equirect_vert:o0,equirect_frag:l0,linedashed_vert:c0,linedashed_frag:h0,meshbasic_vert:d0,meshbasic_frag:u0,meshlambert_vert:f0,meshlambert_frag:p0,meshmatcap_vert:m0,meshmatcap_frag:g0,meshnormal_vert:_0,meshnormal_frag:x0,meshphong_vert:v0,meshphong_frag:y0,meshphysical_vert:M0,meshphysical_frag:S0,meshtoon_vert:b0,meshtoon_frag:w0,points_vert:E0,points_frag:T0,shadow_vert:A0,shadow_frag:R0,sprite_vert:C0,sprite_frag:P0},ut={common:{diffuse:{value:new It(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qt}},envmap:{envMap:{value:null},envMapRotation:{value:new qt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qt},normalScale:{value:new ft(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new It(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new It(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0},uvTransform:{value:new qt}},sprite:{diffuse:{value:new It(16777215)},opacity:{value:1},center:{value:new ft(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}}},En={basic:{uniforms:je([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.fog]),vertexShader:$t.meshbasic_vert,fragmentShader:$t.meshbasic_frag},lambert:{uniforms:je([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,ut.lights,{emissive:{value:new It(0)}}]),vertexShader:$t.meshlambert_vert,fragmentShader:$t.meshlambert_frag},phong:{uniforms:je([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,ut.lights,{emissive:{value:new It(0)},specular:{value:new It(1118481)},shininess:{value:30}}]),vertexShader:$t.meshphong_vert,fragmentShader:$t.meshphong_frag},standard:{uniforms:je([ut.common,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.roughnessmap,ut.metalnessmap,ut.fog,ut.lights,{emissive:{value:new It(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$t.meshphysical_vert,fragmentShader:$t.meshphysical_frag},toon:{uniforms:je([ut.common,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.gradientmap,ut.fog,ut.lights,{emissive:{value:new It(0)}}]),vertexShader:$t.meshtoon_vert,fragmentShader:$t.meshtoon_frag},matcap:{uniforms:je([ut.common,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,{matcap:{value:null}}]),vertexShader:$t.meshmatcap_vert,fragmentShader:$t.meshmatcap_frag},points:{uniforms:je([ut.points,ut.fog]),vertexShader:$t.points_vert,fragmentShader:$t.points_frag},dashed:{uniforms:je([ut.common,ut.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$t.linedashed_vert,fragmentShader:$t.linedashed_frag},depth:{uniforms:je([ut.common,ut.displacementmap]),vertexShader:$t.depth_vert,fragmentShader:$t.depth_frag},normal:{uniforms:je([ut.common,ut.bumpmap,ut.normalmap,ut.displacementmap,{opacity:{value:1}}]),vertexShader:$t.meshnormal_vert,fragmentShader:$t.meshnormal_frag},sprite:{uniforms:je([ut.sprite,ut.fog]),vertexShader:$t.sprite_vert,fragmentShader:$t.sprite_frag},background:{uniforms:{uvTransform:{value:new qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$t.background_vert,fragmentShader:$t.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new qt}},vertexShader:$t.backgroundCube_vert,fragmentShader:$t.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$t.cube_vert,fragmentShader:$t.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$t.equirect_vert,fragmentShader:$t.equirect_frag},distanceRGBA:{uniforms:je([ut.common,ut.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$t.distanceRGBA_vert,fragmentShader:$t.distanceRGBA_frag},shadow:{uniforms:je([ut.lights,ut.fog,{color:{value:new It(0)},opacity:{value:1}}]),vertexShader:$t.shadow_vert,fragmentShader:$t.shadow_frag}};En.physical={uniforms:je([En.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qt},clearcoatNormalScale:{value:new ft(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qt},sheen:{value:0},sheenColor:{value:new It(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qt},transmissionSamplerSize:{value:new ft},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qt},attenuationDistance:{value:0},attenuationColor:{value:new It(0)},specularColor:{value:new It(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qt},anisotropyVector:{value:new ft},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qt}}]),vertexShader:$t.meshphysical_vert,fragmentShader:$t.meshphysical_frag};const wr={r:0,b:0,g:0},fi=new bn,L0=new ue;function D0(s,t,e,n,i,r,o){const a=new It(0);let c=r===!0?0:1,l,h,d=null,u=0,m=null;function g(v){let x=v.isScene===!0?v.background:null;return x&&x.isTexture&&(x=(v.backgroundBlurriness>0?e:t).get(x)),x}function _(v){let x=!1;const T=g(v);T===null?f(a,c):T&&T.isColor&&(f(T,1),x=!0);const A=s.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,o):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function p(v,x){const T=g(x);T&&(T.isCubeTexture||T.mapping===zr)?(h===void 0&&(h=new Yt(new Pe(1,1,1),new qn({name:"BackgroundCubeMaterial",uniforms:os(En.backgroundCube.uniforms),vertexShader:En.backgroundCube.vertexShader,fragmentShader:En.backgroundCube.fragmentShader,side:tn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,C,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),fi.copy(x.backgroundRotation),fi.x*=-1,fi.y*=-1,fi.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(fi.y*=-1,fi.z*=-1),h.material.uniforms.envMap.value=T,h.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(L0.makeRotationFromEuler(fi)),h.material.toneMapped=ae.getTransfer(T.colorSpace)!==ge,(d!==T||u!==T.version||m!==s.toneMapping)&&(h.material.needsUpdate=!0,d=T,u=T.version,m=s.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):T&&T.isTexture&&(l===void 0&&(l=new Yt(new mn(2,2),new qn({name:"BackgroundMaterial",uniforms:os(En.background.uniforms),vertexShader:En.background.vertexShader,fragmentShader:En.background.fragmentShader,side:Xn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=T,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=ae.getTransfer(T.colorSpace)!==ge,T.matrixAutoUpdate===!0&&T.updateMatrix(),l.material.uniforms.uvTransform.value.copy(T.matrix),(d!==T||u!==T.version||m!==s.toneMapping)&&(l.material.needsUpdate=!0,d=T,u=T.version,m=s.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function f(v,x){v.getRGB(wr,$c(s)),n.buffers.color.setClear(wr.r,wr.g,wr.b,x,o)}function b(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,x=1){a.set(v),c=x,f(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(v){c=v,f(a,c)},render:_,addToRenderList:p,dispose:b}}function I0(s,t){const e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=u(null);let r=i,o=!1;function a(M,P,D,V,G){let W=!1;const K=d(V,D,P);r!==K&&(r=K,l(r.object)),W=m(M,V,D,G),W&&g(M,V,D,G),G!==null&&t.update(G,s.ELEMENT_ARRAY_BUFFER),(W||o)&&(o=!1,x(M,P,D,V),G!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(G).buffer))}function c(){return s.createVertexArray()}function l(M){return s.bindVertexArray(M)}function h(M){return s.deleteVertexArray(M)}function d(M,P,D){const V=D.wireframe===!0;let G=n[M.id];G===void 0&&(G={},n[M.id]=G);let W=G[P.id];W===void 0&&(W={},G[P.id]=W);let K=W[V];return K===void 0&&(K=u(c()),W[V]=K),K}function u(M){const P=[],D=[],V=[];for(let G=0;G<e;G++)P[G]=0,D[G]=0,V[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:D,attributeDivisors:V,object:M,attributes:{},index:null}}function m(M,P,D,V){const G=r.attributes,W=P.attributes;let K=0;const tt=D.getAttributes();for(const Y in tt)if(tt[Y].location>=0){const _t=G[Y];let Rt=W[Y];if(Rt===void 0&&(Y==="instanceMatrix"&&M.instanceMatrix&&(Rt=M.instanceMatrix),Y==="instanceColor"&&M.instanceColor&&(Rt=M.instanceColor)),_t===void 0||_t.attribute!==Rt||Rt&&_t.data!==Rt.data)return!0;K++}return r.attributesNum!==K||r.index!==V}function g(M,P,D,V){const G={},W=P.attributes;let K=0;const tt=D.getAttributes();for(const Y in tt)if(tt[Y].location>=0){let _t=W[Y];_t===void 0&&(Y==="instanceMatrix"&&M.instanceMatrix&&(_t=M.instanceMatrix),Y==="instanceColor"&&M.instanceColor&&(_t=M.instanceColor));const Rt={};Rt.attribute=_t,_t&&_t.data&&(Rt.data=_t.data),G[Y]=Rt,K++}r.attributes=G,r.attributesNum=K,r.index=V}function _(){const M=r.newAttributes;for(let P=0,D=M.length;P<D;P++)M[P]=0}function p(M){f(M,0)}function f(M,P){const D=r.newAttributes,V=r.enabledAttributes,G=r.attributeDivisors;D[M]=1,V[M]===0&&(s.enableVertexAttribArray(M),V[M]=1),G[M]!==P&&(s.vertexAttribDivisor(M,P),G[M]=P)}function b(){const M=r.newAttributes,P=r.enabledAttributes;for(let D=0,V=P.length;D<V;D++)P[D]!==M[D]&&(s.disableVertexAttribArray(D),P[D]=0)}function v(M,P,D,V,G,W,K){K===!0?s.vertexAttribIPointer(M,P,D,G,W):s.vertexAttribPointer(M,P,D,V,G,W)}function x(M,P,D,V){_();const G=V.attributes,W=D.getAttributes(),K=P.defaultAttributeValues;for(const tt in W){const Y=W[tt];if(Y.location>=0){let ot=G[tt];if(ot===void 0&&(tt==="instanceMatrix"&&M.instanceMatrix&&(ot=M.instanceMatrix),tt==="instanceColor"&&M.instanceColor&&(ot=M.instanceColor)),ot!==void 0){const _t=ot.normalized,Rt=ot.itemSize,Ht=t.get(ot);if(Ht===void 0)continue;const oe=Ht.buffer,he=Ht.type,ee=Ht.bytesPerElement,j=he===s.INT||he===s.UNSIGNED_INT||ot.gpuType===Po;if(ot.isInterleavedBufferAttribute){const et=ot.data,vt=et.stride,Ft=ot.offset;if(et.isInstancedInterleavedBuffer){for(let bt=0;bt<Y.locationSize;bt++)f(Y.location+bt,et.meshPerAttribute);M.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=et.meshPerAttribute*et.count)}else for(let bt=0;bt<Y.locationSize;bt++)p(Y.location+bt);s.bindBuffer(s.ARRAY_BUFFER,oe);for(let bt=0;bt<Y.locationSize;bt++)v(Y.location+bt,Rt/Y.locationSize,he,_t,vt*ee,(Ft+Rt/Y.locationSize*bt)*ee,j)}else{if(ot.isInstancedBufferAttribute){for(let et=0;et<Y.locationSize;et++)f(Y.location+et,ot.meshPerAttribute);M.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=ot.meshPerAttribute*ot.count)}else for(let et=0;et<Y.locationSize;et++)p(Y.location+et);s.bindBuffer(s.ARRAY_BUFFER,oe);for(let et=0;et<Y.locationSize;et++)v(Y.location+et,Rt/Y.locationSize,he,_t,Rt*ee,Rt/Y.locationSize*et*ee,j)}}else if(K!==void 0){const _t=K[tt];if(_t!==void 0)switch(_t.length){case 2:s.vertexAttrib2fv(Y.location,_t);break;case 3:s.vertexAttrib3fv(Y.location,_t);break;case 4:s.vertexAttrib4fv(Y.location,_t);break;default:s.vertexAttrib1fv(Y.location,_t)}}}}b()}function T(){R();for(const M in n){const P=n[M];for(const D in P){const V=P[D];for(const G in V)h(V[G].object),delete V[G];delete P[D]}delete n[M]}}function A(M){if(n[M.id]===void 0)return;const P=n[M.id];for(const D in P){const V=P[D];for(const G in V)h(V[G].object),delete V[G];delete P[D]}delete n[M.id]}function C(M){for(const P in n){const D=n[P];if(D[M.id]===void 0)continue;const V=D[M.id];for(const G in V)h(V[G].object),delete V[G];delete D[M.id]}}function R(){S(),o=!0,r!==i&&(r=i,l(r.object))}function S(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:R,resetDefaultState:S,dispose:T,releaseStatesOfGeometry:A,releaseStatesOfProgram:C,initAttributes:_,enableAttribute:p,disableUnusedAttributes:b}}function U0(s,t,e){let n;function i(l){n=l}function r(l,h){s.drawArrays(n,l,h),e.update(h,n,1)}function o(l,h,d){d!==0&&(s.drawArraysInstanced(n,l,h,d),e.update(h,n,d))}function a(l,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,d);let m=0;for(let g=0;g<d;g++)m+=h[g];e.update(m,n,1)}function c(l,h,d,u){if(d===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<l.length;g++)o(l[g],h[g],u[g]);else{m.multiDrawArraysInstancedWEBGL(n,l,0,h,0,u,0,d);let g=0;for(let _=0;_<d;_++)g+=h[_]*u[_];e.update(g,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function N0(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const C=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(C){return!(C!==Sn&&n.convert(C)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(C){const R=C===qs&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==Dn&&n.convert(C)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==An&&!R)}function c(C){if(C==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const d=e.logarithmicDepthBuffer===!0,u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),m=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=s.getParameter(s.MAX_TEXTURE_SIZE),p=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),f=s.getParameter(s.MAX_VERTEX_ATTRIBS),b=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),v=s.getParameter(s.MAX_VARYING_VECTORS),x=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),T=g>0,A=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:m,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:p,maxAttributes:f,maxVertexUniforms:b,maxVaryings:v,maxFragmentUniforms:x,vertexTextures:T,maxSamples:A}}function F0(s){const t=this;let e=null,n=0,i=!1,r=!1;const o=new ti,a=new qt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){const m=d.length!==0||u||n!==0||i;return i=u,n=d.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,m){const g=d.clippingPlanes,_=d.clipIntersection,p=d.clipShadows,f=s.get(d);if(!i||g===null||g.length===0||r&&!p)r?h(null):l();else{const b=r?0:n,v=b*4;let x=f.clippingState||null;c.value=x,x=h(g,u,v,m);for(let T=0;T!==v;++T)x[T]=e[T];f.clippingState=x,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=b}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,u,m,g){const _=d!==null?d.length:0;let p=null;if(_!==0){if(p=c.value,g!==!0||p===null){const f=m+_*4,b=u.matrixWorldInverse;a.getNormalMatrix(b),(p===null||p.length<f)&&(p=new Float32Array(f));for(let v=0,x=m;v!==_;++v,x+=4)o.copy(d[v]).applyMatrix4(b,a),o.normal.toArray(p,x),p[x+3]=o.constant}c.value=p,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,p}}function k0(s){let t=new WeakMap;function e(o,a){return a===Ga?o.mapping=ss:a===Va&&(o.mapping=rs),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===Ga||a===Va)if(t.has(o)){const c=t.get(o).texture;return e(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new nu(c.height);return l.fromEquirectangularTexture(s,o),t.set(o,l),o.addEventListener("dispose",i),e(l.texture,o.mapping)}else return null}}return o}function i(o){const a=o.target;a.removeEventListener("dispose",i);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}const Ji=4,Kl=[.125,.215,.35,.446,.526,.582],_i=20,Sa=new hh,jl=new It;let ba=null,wa=0,Ea=0,Ta=!1;const mi=(1+Math.sqrt(5))/2,Zi=1/mi,Jl=[new N(-mi,Zi,0),new N(mi,Zi,0),new N(-Zi,0,mi),new N(Zi,0,mi),new N(0,mi,-Zi),new N(0,mi,Zi),new N(-1,1,-1),new N(1,1,-1),new N(-1,1,1),new N(1,1,1)],O0=new N;class Ql{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100,r={}){const{size:o=256,position:a=O0}=r;ba=this._renderer.getRenderTarget(),wa=this._renderer.getActiveCubeFace(),Ea=this._renderer.getActiveMipmapLevel(),Ta=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,i,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=nc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ec(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(ba,wa,Ea),this._renderer.xr.enabled=Ta,t.scissorTest=!1,Er(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ss||t.mapping===rs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),ba=this._renderer.getRenderTarget(),wa=this._renderer.getActiveCubeFace(),Ea=this._renderer.getActiveMipmapLevel(),Ta=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Tn,minFilter:Tn,generateMipmaps:!1,type:qs,format:Sn,colorSpace:as,depthBuffer:!1},i=tc(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=tc(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=B0(r)),this._blurMaterial=z0(r,t,e)}return i}_compileMaterial(t){const e=new Yt(this._lodPlanes[0],t);this._renderer.compile(e,Sa)}_sceneToCubeUV(t,e,n,i,r){const c=new Je(90,1,e,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],d=this._renderer,u=d.autoClear,m=d.toneMapping;d.getClearColor(jl),d.toneMapping=ii,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(i),d.clearDepth(),d.setRenderTarget(null));const _=new ds({name:"PMREM.Background",side:tn,depthWrite:!1,depthTest:!1}),p=new Yt(new Pe,_);let f=!1;const b=t.background;b?b.isColor&&(_.color.copy(b),t.background=null,f=!0):(_.color.copy(jl),f=!0);for(let v=0;v<6;v++){const x=v%3;x===0?(c.up.set(0,l[v],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[v],r.y,r.z)):x===1?(c.up.set(0,0,l[v]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[v],r.z)):(c.up.set(0,l[v],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[v]));const T=this._cubeSize;Er(i,x*T,v>2?T:0,T,T),d.setRenderTarget(i),f&&d.render(p,c),d.render(t,c)}p.geometry.dispose(),p.material.dispose(),d.toneMapping=m,d.autoClear=u,t.background=b}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===ss||t.mapping===rs;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=nc()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ec());const r=i?this._cubemapMaterial:this._equirectMaterial,o=new Yt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const c=this._cubeSize;Er(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,Sa)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const i=this._lodPlanes.length;for(let r=1;r<i;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Jl[(i-r-1)%Jl.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,i,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,i,"latitudinal",r),this._halfBlur(o,t,n,n,i,"longitudinal",r)}_halfBlur(t,e,n,i,r,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,d=new Yt(this._lodPlanes[i],l),u=l.uniforms,m=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*_i-1),_=r/g,p=isFinite(r)?1+Math.floor(h*_):_i;p>_i&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${_i}`);const f=[];let b=0;for(let C=0;C<_i;++C){const R=C/_,S=Math.exp(-R*R/2);f.push(S),C===0?b+=S:C<p&&(b+=2*S)}for(let C=0;C<f.length;C++)f[C]=f[C]/b;u.envMap.value=t.texture,u.samples.value=p,u.weights.value=f,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);const{_lodMax:v}=this;u.dTheta.value=g,u.mipInt.value=v-n;const x=this._sizeLods[i],T=3*x*(i>v-Ji?i-v+Ji:0),A=4*(this._cubeSize-x);Er(e,T,A,3*x,2*x),c.setRenderTarget(e),c.render(d,Sa)}}function B0(s){const t=[],e=[],n=[];let i=s;const r=s-Ji+1+Kl.length;for(let o=0;o<r;o++){const a=Math.pow(2,i);e.push(a);let c=1/a;o>s-Ji?c=Kl[o-s+Ji-1]:o===0&&(c=0),n.push(c);const l=1/(a-2),h=-l,d=1+l,u=[h,h,d,h,d,d,h,h,d,d,h,d],m=6,g=6,_=3,p=2,f=1,b=new Float32Array(_*g*m),v=new Float32Array(p*g*m),x=new Float32Array(f*g*m);for(let A=0;A<m;A++){const C=A%3*2/3-1,R=A>2?0:-1,S=[C,R,0,C+2/3,R,0,C+2/3,R+1,0,C,R,0,C+2/3,R+1,0,C,R+1,0];b.set(S,_*g*A),v.set(u,p*g*A);const M=[A,A,A,A,A,A];x.set(M,f*g*A)}const T=new Fe;T.setAttribute("position",new $e(b,_)),T.setAttribute("uv",new $e(v,p)),T.setAttribute("faceIndex",new $e(x,f)),t.push(T),i>Ji&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function tc(s,t,e){const n=new Ti(s,t,e);return n.texture.mapping=zr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Er(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function z0(s,t,e){const n=new Float32Array(_i),i=new N(0,1,0);return new qn({name:"SphericalGaussianBlur",defines:{n:_i,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Jo(),fragmentShader:`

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
		`,blending:ni,depthTest:!1,depthWrite:!1})}function ec(){return new qn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Jo(),fragmentShader:`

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
		`,blending:ni,depthTest:!1,depthWrite:!1})}function nc(){return new qn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Jo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ni,depthTest:!1,depthWrite:!1})}function Jo(){return`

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
	`}function H0(s){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===Ga||c===Va,h=c===ss||c===rs;if(l||h){let d=t.get(a);const u=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return e===null&&(e=new Ql(s)),d=l?e.fromEquirectangular(a,d):e.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),d.texture;if(d!==void 0)return d.texture;{const m=a.image;return l&&m&&m.height>0||h&&m&&i(m)?(e===null&&(e=new Ql(s)),d=l?e.fromEquirectangular(a):e.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),a.addEventListener("dispose",r),d.texture):null}}}return a}function i(a){let c=0;const l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){const c=a.target;c.removeEventListener("dispose",r);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function G0(s){const t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&Gs("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function V0(s,t,e,n){const i={},r=new WeakMap;function o(d){const u=d.target;u.index!==null&&t.remove(u.index);for(const g in u.attributes)t.remove(u.attributes[g]);u.removeEventListener("dispose",o),delete i[u.id];const m=r.get(u);m&&(t.remove(m),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function a(d,u){return i[u.id]===!0||(u.addEventListener("dispose",o),i[u.id]=!0,e.memory.geometries++),u}function c(d){const u=d.attributes;for(const m in u)t.update(u[m],s.ARRAY_BUFFER)}function l(d){const u=[],m=d.index,g=d.attributes.position;let _=0;if(m!==null){const b=m.array;_=m.version;for(let v=0,x=b.length;v<x;v+=3){const T=b[v+0],A=b[v+1],C=b[v+2];u.push(T,A,A,C,C,T)}}else if(g!==void 0){const b=g.array;_=g.version;for(let v=0,x=b.length/3-1;v<x;v+=3){const T=v+0,A=v+1,C=v+2;u.push(T,A,A,C,C,T)}}else return;const p=new(Gc(u)?qc:Xc)(u,1);p.version=_;const f=r.get(d);f&&t.remove(f),r.set(d,p)}function h(d){const u=r.get(d);if(u){const m=d.index;m!==null&&u.version<m.version&&l(d)}else l(d);return r.get(d)}return{get:a,update:c,getWireframeAttribute:h}}function W0(s,t,e){let n;function i(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function c(u,m){s.drawElements(n,m,r,u*o),e.update(m,n,1)}function l(u,m,g){g!==0&&(s.drawElementsInstanced(n,m,r,u*o,g),e.update(m,n,g))}function h(u,m,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,r,u,0,g);let p=0;for(let f=0;f<g;f++)p+=m[f];e.update(p,n,1)}function d(u,m,g,_){if(g===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let f=0;f<u.length;f++)l(u[f]/o,m[f],_[f]);else{p.multiDrawElementsInstancedWEBGL(n,m,0,r,u,0,_,0,g);let f=0;for(let b=0;b<g;b++)f+=m[b]*_[b];e.update(f,n,1)}}this.setMode=i,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function X0(s){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case s.TRIANGLES:e.triangles+=a*(r/3);break;case s.LINES:e.lines+=a*(r/2);break;case s.LINE_STRIP:e.lines+=a*(r-1);break;case s.LINE_LOOP:e.lines+=a*r;break;case s.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function q0(s,t,e){const n=new WeakMap,i=new _e;function r(o,a,c){const l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0;let u=n.get(a);if(u===void 0||u.count!==d){let M=function(){R.dispose(),n.delete(a),a.removeEventListener("dispose",M)};var m=M;u!==void 0&&u.texture.dispose();const g=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,p=a.morphAttributes.color!==void 0,f=a.morphAttributes.position||[],b=a.morphAttributes.normal||[],v=a.morphAttributes.color||[];let x=0;g===!0&&(x=1),_===!0&&(x=2),p===!0&&(x=3);let T=a.attributes.position.count*x,A=1;T>t.maxTextureSize&&(A=Math.ceil(T/t.maxTextureSize),T=t.maxTextureSize);const C=new Float32Array(T*A*4*d),R=new Vc(C,T,A,d);R.type=An,R.needsUpdate=!0;const S=x*4;for(let P=0;P<d;P++){const D=f[P],V=b[P],G=v[P],W=T*A*4*P;for(let K=0;K<D.count;K++){const tt=K*S;g===!0&&(i.fromBufferAttribute(D,K),C[W+tt+0]=i.x,C[W+tt+1]=i.y,C[W+tt+2]=i.z,C[W+tt+3]=0),_===!0&&(i.fromBufferAttribute(V,K),C[W+tt+4]=i.x,C[W+tt+5]=i.y,C[W+tt+6]=i.z,C[W+tt+7]=0),p===!0&&(i.fromBufferAttribute(G,K),C[W+tt+8]=i.x,C[W+tt+9]=i.y,C[W+tt+10]=i.z,C[W+tt+11]=G.itemSize===4?i.w:1)}}u={count:d,texture:R,size:new ft(T,A)},n.set(a,u),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",o.morphTexture,e);else{let g=0;for(let p=0;p<l.length;p++)g+=l[p];const _=a.morphTargetsRelative?1:1-g;c.getUniforms().setValue(s,"morphTargetBaseInfluence",_),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",u.texture,e),c.getUniforms().setValue(s,"morphTargetsTextureSize",u.size)}return{update:r}}function $0(s,t,e,n){let i=new WeakMap;function r(c){const l=n.render.frame,h=c.geometry,d=t.get(c,h);if(i.get(d)!==l&&(t.update(d),i.set(d,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),i.get(c)!==l&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){const u=c.skeleton;i.get(u)!==l&&(u.update(),i.set(u,l))}return d}function o(){i=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}const uh=new qe,ic=new Jc(1,1),fh=new Vc,ph=new Bd,mh=new Zc,sc=[],rc=[],ac=new Float32Array(16),oc=new Float32Array(9),lc=new Float32Array(4);function us(s,t,e){const n=s[0];if(n<=0||n>0)return s;const i=t*e;let r=sc[i];if(r===void 0&&(r=new Float32Array(i),sc[i]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,s[o].toArray(r,a)}return r}function Oe(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function Be(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function Vr(s,t){let e=rc[t];e===void 0&&(e=new Int32Array(t),rc[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function Y0(s,t){const e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function Z0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;s.uniform2fv(this.addr,t),Be(e,t)}}function K0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Oe(e,t))return;s.uniform3fv(this.addr,t),Be(e,t)}}function j0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;s.uniform4fv(this.addr,t),Be(e,t)}}function J0(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Oe(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Be(e,t)}else{if(Oe(e,n))return;lc.set(n),s.uniformMatrix2fv(this.addr,!1,lc),Be(e,n)}}function Q0(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Oe(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Be(e,t)}else{if(Oe(e,n))return;oc.set(n),s.uniformMatrix3fv(this.addr,!1,oc),Be(e,n)}}function tm(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Oe(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Be(e,t)}else{if(Oe(e,n))return;ac.set(n),s.uniformMatrix4fv(this.addr,!1,ac),Be(e,n)}}function em(s,t){const e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function nm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;s.uniform2iv(this.addr,t),Be(e,t)}}function im(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Oe(e,t))return;s.uniform3iv(this.addr,t),Be(e,t)}}function sm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;s.uniform4iv(this.addr,t),Be(e,t)}}function rm(s,t){const e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function am(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;s.uniform2uiv(this.addr,t),Be(e,t)}}function om(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Oe(e,t))return;s.uniform3uiv(this.addr,t),Be(e,t)}}function lm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;s.uniform4uiv(this.addr,t),Be(e,t)}}function cm(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(ic.compareFunction=Hc,r=ic):r=uh,e.setTexture2D(t||r,i)}function hm(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||ph,i)}function dm(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||mh,i)}function um(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||fh,i)}function fm(s){switch(s){case 5126:return Y0;case 35664:return Z0;case 35665:return K0;case 35666:return j0;case 35674:return J0;case 35675:return Q0;case 35676:return tm;case 5124:case 35670:return em;case 35667:case 35671:return nm;case 35668:case 35672:return im;case 35669:case 35673:return sm;case 5125:return rm;case 36294:return am;case 36295:return om;case 36296:return lm;case 35678:case 36198:case 36298:case 36306:case 35682:return cm;case 35679:case 36299:case 36307:return hm;case 35680:case 36300:case 36308:case 36293:return dm;case 36289:case 36303:case 36311:case 36292:return um}}function pm(s,t){s.uniform1fv(this.addr,t)}function mm(s,t){const e=us(t,this.size,2);s.uniform2fv(this.addr,e)}function gm(s,t){const e=us(t,this.size,3);s.uniform3fv(this.addr,e)}function _m(s,t){const e=us(t,this.size,4);s.uniform4fv(this.addr,e)}function xm(s,t){const e=us(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function vm(s,t){const e=us(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function ym(s,t){const e=us(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function Mm(s,t){s.uniform1iv(this.addr,t)}function Sm(s,t){s.uniform2iv(this.addr,t)}function bm(s,t){s.uniform3iv(this.addr,t)}function wm(s,t){s.uniform4iv(this.addr,t)}function Em(s,t){s.uniform1uiv(this.addr,t)}function Tm(s,t){s.uniform2uiv(this.addr,t)}function Am(s,t){s.uniform3uiv(this.addr,t)}function Rm(s,t){s.uniform4uiv(this.addr,t)}function Cm(s,t,e){const n=this.cache,i=t.length,r=Vr(e,i);Oe(n,r)||(s.uniform1iv(this.addr,r),Be(n,r));for(let o=0;o!==i;++o)e.setTexture2D(t[o]||uh,r[o])}function Pm(s,t,e){const n=this.cache,i=t.length,r=Vr(e,i);Oe(n,r)||(s.uniform1iv(this.addr,r),Be(n,r));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||ph,r[o])}function Lm(s,t,e){const n=this.cache,i=t.length,r=Vr(e,i);Oe(n,r)||(s.uniform1iv(this.addr,r),Be(n,r));for(let o=0;o!==i;++o)e.setTextureCube(t[o]||mh,r[o])}function Dm(s,t,e){const n=this.cache,i=t.length,r=Vr(e,i);Oe(n,r)||(s.uniform1iv(this.addr,r),Be(n,r));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||fh,r[o])}function Im(s){switch(s){case 5126:return pm;case 35664:return mm;case 35665:return gm;case 35666:return _m;case 35674:return xm;case 35675:return vm;case 35676:return ym;case 5124:case 35670:return Mm;case 35667:case 35671:return Sm;case 35668:case 35672:return bm;case 35669:case 35673:return wm;case 5125:return Em;case 36294:return Tm;case 36295:return Am;case 36296:return Rm;case 35678:case 36198:case 36298:case 36306:case 35682:return Cm;case 35679:case 36299:case 36307:return Pm;case 35680:case 36300:case 36308:case 36293:return Lm;case 36289:case 36303:case 36311:case 36292:return Dm}}class Um{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=fm(e.type)}}class Nm{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Im(e.type)}}class Fm{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let r=0,o=i.length;r!==o;++r){const a=i[r];a.setValue(t,e[a.id],n)}}}const Aa=/(\w+)(\])?(\[|\.)?/g;function cc(s,t){s.seq.push(t),s.map[t.id]=t}function km(s,t,e){const n=s.name,i=n.length;for(Aa.lastIndex=0;;){const r=Aa.exec(n),o=Aa.lastIndex;let a=r[1];const c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===i){cc(e,l===void 0?new Um(a,s,t):new Nm(a,s,t));break}else{let d=e.map[a];d===void 0&&(d=new Fm(a),cc(e,d)),e=d}}}class Dr{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const r=t.getActiveUniform(e,i),o=t.getUniformLocation(e,r.name);km(r,o,this)}}setValue(t,e,n,i){const r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,o=e.length;r!==o;++r){const a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,r=t.length;i!==r;++i){const o=t[i];o.id in e&&n.push(o)}return n}}function hc(s,t,e){const n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}const Om=37297;let Bm=0;function zm(s,t){const e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=i;o<r;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const dc=new qt;function Hm(s){ae._getMatrix(dc,ae.workingColorSpace,s);const t=`mat3( ${dc.elements.map(e=>e.toFixed(4))} )`;switch(ae.getTransfer(s)){case Ur:return[t,"LinearTransferOETF"];case ge:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function uc(s,t,e){const n=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+zm(s.getShaderSource(t),a)}else return r}function Gm(s,t){const e=Hm(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Vm(s,t){let e;switch(t){case Qh:e="Linear";break;case td:e="Reinhard";break;case ed:e="Cineon";break;case Co:e="ACESFilmic";break;case id:e="AgX";break;case sd:e="Neutral";break;case nd:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Tr=new N;function Wm(){ae.getLuminanceCoefficients(Tr);const s=Tr.x.toFixed(4),t=Tr.y.toFixed(4),e=Tr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Xm(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(As).join(`
`)}function qm(s){const t=[];for(const e in s){const n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function $m(s,t){const e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const r=s.getActiveAttrib(t,i),o=r.name;let a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:s.getAttribLocation(t,o),locationSize:a}}return e}function As(s){return s!==""}function fc(s,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function pc(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Ym=/^[ \t]*#include +<([\w\d./]+)>/gm;function Eo(s){return s.replace(Ym,Km)}const Zm=new Map;function Km(s,t){let e=$t[t];if(e===void 0){const n=Zm.get(t);if(n!==void 0)e=$t[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Eo(e)}const jm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function mc(s){return s.replace(jm,Jm)}function Jm(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function gc(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}function Qm(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Lc?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===Dc?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Hn&&(t="SHADOWMAP_TYPE_VSM"),t}function tg(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case ss:case rs:t="ENVMAP_TYPE_CUBE";break;case zr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function eg(s){let t="ENVMAP_MODE_REFLECTION";return s.envMap&&s.envMapMode===rs&&(t="ENVMAP_MODE_REFRACTION"),t}function ng(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Ro:t="ENVMAP_BLENDING_MULTIPLY";break;case jh:t="ENVMAP_BLENDING_MIX";break;case Jh:t="ENVMAP_BLENDING_ADD";break}return t}function ig(s){const t=s.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function sg(s,t,e,n){const i=s.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const c=Qm(e),l=tg(e),h=eg(e),d=ng(e),u=ig(e),m=Xm(e),g=qm(r),_=i.createProgram();let p,f,b=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(As).join(`
`),p.length>0&&(p+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(As).join(`
`),f.length>0&&(f+=`
`)):(p=[gc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(As).join(`
`),f=[gc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ii?"#define TONE_MAPPING":"",e.toneMapping!==ii?$t.tonemapping_pars_fragment:"",e.toneMapping!==ii?Vm("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",$t.colorspace_pars_fragment,Gm("linearToOutputTexel",e.outputColorSpace),Wm(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(As).join(`
`)),o=Eo(o),o=fc(o,e),o=pc(o,e),a=Eo(a),a=fc(a,e),a=pc(a,e),o=mc(o),a=mc(a),e.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,p=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,f=["#define varying in",e.glslVersion===ul?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ul?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);const v=b+p+o,x=b+f+a,T=hc(i,i.VERTEX_SHADER,v),A=hc(i,i.FRAGMENT_SHADER,x);i.attachShader(_,T),i.attachShader(_,A),e.index0AttributeName!==void 0?i.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(_,0,"position"),i.linkProgram(_);function C(P){if(s.debug.checkShaderErrors){const D=i.getProgramInfoLog(_)||"",V=i.getShaderInfoLog(T)||"",G=i.getShaderInfoLog(A)||"",W=D.trim(),K=V.trim(),tt=G.trim();let Y=!0,ot=!0;if(i.getProgramParameter(_,i.LINK_STATUS)===!1)if(Y=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,_,T,A);else{const _t=uc(i,T,"vertex"),Rt=uc(i,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(_,i.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+W+`
`+_t+`
`+Rt)}else W!==""?console.warn("THREE.WebGLProgram: Program Info Log:",W):(K===""||tt==="")&&(ot=!1);ot&&(P.diagnostics={runnable:Y,programLog:W,vertexShader:{log:K,prefix:p},fragmentShader:{log:tt,prefix:f}})}i.deleteShader(T),i.deleteShader(A),R=new Dr(i,_),S=$m(i,_)}let R;this.getUniforms=function(){return R===void 0&&C(this),R};let S;this.getAttributes=function(){return S===void 0&&C(this),S};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=i.getProgramParameter(_,Om)),M},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Bm++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=T,this.fragmentShader=A,this}let rg=0;class ag{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new og(t),e.set(t,n)),n}}class og{constructor(t){this.id=rg++,this.code=t,this.usedTimes=0}}function lg(s,t,e,n,i,r,o){const a=new Ho,c=new ag,l=new Set,h=[],d=i.logarithmicDepthBuffer,u=i.vertexTextures;let m=i.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(S){return l.add(S),S===0?"uv":`uv${S}`}function p(S,M,P,D,V){const G=D.fog,W=V.geometry,K=S.isMeshStandardMaterial?D.environment:null,tt=(S.isMeshStandardMaterial?e:t).get(S.envMap||K),Y=tt&&tt.mapping===zr?tt.image.height:null,ot=g[S.type];S.precision!==null&&(m=i.getMaxPrecision(S.precision),m!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",m,"instead."));const _t=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,Rt=_t!==void 0?_t.length:0;let Ht=0;W.morphAttributes.position!==void 0&&(Ht=1),W.morphAttributes.normal!==void 0&&(Ht=2),W.morphAttributes.color!==void 0&&(Ht=3);let oe,he,ee,j;if(ot){const ce=En[ot];oe=ce.vertexShader,he=ce.fragmentShader}else oe=S.vertexShader,he=S.fragmentShader,c.update(S),ee=c.getVertexShaderID(S),j=c.getFragmentShaderID(S);const et=s.getRenderTarget(),vt=s.state.buffers.depth.getReversed(),Ft=V.isInstancedMesh===!0,bt=V.isBatchedMesh===!0,jt=!!S.map,Le=!!S.matcap,U=!!tt,le=!!S.aoMap,zt=!!S.lightMap,Ut=!!S.bumpMap,wt=!!S.normalMap,fe=!!S.displacementMap,Et=!!S.emissiveMap,Gt=!!S.metalnessMap,L=!!S.roughnessMap,H=S.anisotropy>0,w=S.clearcoat>0,y=S.dispersion>0,I=S.iridescence>0,z=S.sheen>0,Z=S.transmission>0,$=H&&!!S.anisotropyMap,nt=w&&!!S.clearcoatMap,J=w&&!!S.clearcoatNormalMap,lt=w&&!!S.clearcoatRoughnessMap,xt=I&&!!S.iridescenceMap,rt=I&&!!S.iridescenceThicknessMap,gt=z&&!!S.sheenColorMap,kt=z&&!!S.sheenRoughnessMap,Ct=!!S.specularMap,pt=!!S.specularColorMap,Wt=!!S.specularIntensityMap,k=Z&&!!S.transmissionMap,at=Z&&!!S.thicknessMap,ct=!!S.gradientMap,Mt=!!S.alphaMap,it=S.alphaTest>0,Q=!!S.alphaHash,At=!!S.extensions;let Vt=ii;S.toneMapped&&(et===null||et.isXRRenderTarget===!0)&&(Vt=s.toneMapping);const Se={shaderID:ot,shaderType:S.type,shaderName:S.name,vertexShader:oe,fragmentShader:he,defines:S.defines,customVertexShaderID:ee,customFragmentShaderID:j,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:m,batching:bt,batchingColor:bt&&V._colorsTexture!==null,instancing:Ft,instancingColor:Ft&&V.instanceColor!==null,instancingMorph:Ft&&V.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:et===null?s.outputColorSpace:et.isXRRenderTarget===!0?et.texture.colorSpace:as,alphaToCoverage:!!S.alphaToCoverage,map:jt,matcap:Le,envMap:U,envMapMode:U&&tt.mapping,envMapCubeUVHeight:Y,aoMap:le,lightMap:zt,bumpMap:Ut,normalMap:wt,displacementMap:u&&fe,emissiveMap:Et,normalMapObjectSpace:wt&&S.normalMapType===ld,normalMapTangentSpace:wt&&S.normalMapType===ko,metalnessMap:Gt,roughnessMap:L,anisotropy:H,anisotropyMap:$,clearcoat:w,clearcoatMap:nt,clearcoatNormalMap:J,clearcoatRoughnessMap:lt,dispersion:y,iridescence:I,iridescenceMap:xt,iridescenceThicknessMap:rt,sheen:z,sheenColorMap:gt,sheenRoughnessMap:kt,specularMap:Ct,specularColorMap:pt,specularIntensityMap:Wt,transmission:Z,transmissionMap:k,thicknessMap:at,gradientMap:ct,opaque:S.transparent===!1&&S.blending===Si&&S.alphaToCoverage===!1,alphaMap:Mt,alphaTest:it,alphaHash:Q,combine:S.combine,mapUv:jt&&_(S.map.channel),aoMapUv:le&&_(S.aoMap.channel),lightMapUv:zt&&_(S.lightMap.channel),bumpMapUv:Ut&&_(S.bumpMap.channel),normalMapUv:wt&&_(S.normalMap.channel),displacementMapUv:fe&&_(S.displacementMap.channel),emissiveMapUv:Et&&_(S.emissiveMap.channel),metalnessMapUv:Gt&&_(S.metalnessMap.channel),roughnessMapUv:L&&_(S.roughnessMap.channel),anisotropyMapUv:$&&_(S.anisotropyMap.channel),clearcoatMapUv:nt&&_(S.clearcoatMap.channel),clearcoatNormalMapUv:J&&_(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:lt&&_(S.clearcoatRoughnessMap.channel),iridescenceMapUv:xt&&_(S.iridescenceMap.channel),iridescenceThicknessMapUv:rt&&_(S.iridescenceThicknessMap.channel),sheenColorMapUv:gt&&_(S.sheenColorMap.channel),sheenRoughnessMapUv:kt&&_(S.sheenRoughnessMap.channel),specularMapUv:Ct&&_(S.specularMap.channel),specularColorMapUv:pt&&_(S.specularColorMap.channel),specularIntensityMapUv:Wt&&_(S.specularIntensityMap.channel),transmissionMapUv:k&&_(S.transmissionMap.channel),thicknessMapUv:at&&_(S.thicknessMap.channel),alphaMapUv:Mt&&_(S.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(wt||H),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:V.isPoints===!0&&!!W.attributes.uv&&(jt||Mt),fog:!!G,useFog:S.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:vt,skinning:V.isSkinnedMesh===!0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:Rt,morphTextureStride:Ht,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:s.shadowMap.enabled&&P.length>0,shadowMapType:s.shadowMap.type,toneMapping:Vt,decodeVideoTexture:jt&&S.map.isVideoTexture===!0&&ae.getTransfer(S.map.colorSpace)===ge,decodeVideoTextureEmissive:Et&&S.emissiveMap.isVideoTexture===!0&&ae.getTransfer(S.emissiveMap.colorSpace)===ge,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Ve,flipSided:S.side===tn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:At&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(At&&S.extensions.multiDraw===!0||bt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Se.vertexUv1s=l.has(1),Se.vertexUv2s=l.has(2),Se.vertexUv3s=l.has(3),l.clear(),Se}function f(S){const M=[];if(S.shaderID?M.push(S.shaderID):(M.push(S.customVertexShaderID),M.push(S.customFragmentShaderID)),S.defines!==void 0)for(const P in S.defines)M.push(P),M.push(S.defines[P]);return S.isRawShaderMaterial===!1&&(b(M,S),v(M,S),M.push(s.outputColorSpace)),M.push(S.customProgramCacheKey),M.join()}function b(S,M){S.push(M.precision),S.push(M.outputColorSpace),S.push(M.envMapMode),S.push(M.envMapCubeUVHeight),S.push(M.mapUv),S.push(M.alphaMapUv),S.push(M.lightMapUv),S.push(M.aoMapUv),S.push(M.bumpMapUv),S.push(M.normalMapUv),S.push(M.displacementMapUv),S.push(M.emissiveMapUv),S.push(M.metalnessMapUv),S.push(M.roughnessMapUv),S.push(M.anisotropyMapUv),S.push(M.clearcoatMapUv),S.push(M.clearcoatNormalMapUv),S.push(M.clearcoatRoughnessMapUv),S.push(M.iridescenceMapUv),S.push(M.iridescenceThicknessMapUv),S.push(M.sheenColorMapUv),S.push(M.sheenRoughnessMapUv),S.push(M.specularMapUv),S.push(M.specularColorMapUv),S.push(M.specularIntensityMapUv),S.push(M.transmissionMapUv),S.push(M.thicknessMapUv),S.push(M.combine),S.push(M.fogExp2),S.push(M.sizeAttenuation),S.push(M.morphTargetsCount),S.push(M.morphAttributeCount),S.push(M.numDirLights),S.push(M.numPointLights),S.push(M.numSpotLights),S.push(M.numSpotLightMaps),S.push(M.numHemiLights),S.push(M.numRectAreaLights),S.push(M.numDirLightShadows),S.push(M.numPointLightShadows),S.push(M.numSpotLightShadows),S.push(M.numSpotLightShadowsWithMaps),S.push(M.numLightProbes),S.push(M.shadowMapType),S.push(M.toneMapping),S.push(M.numClippingPlanes),S.push(M.numClipIntersection),S.push(M.depthPacking)}function v(S,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),M.gradientMap&&a.enable(22),S.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),S.push(a.mask)}function x(S){const M=g[S.type];let P;if(M){const D=En[M];P=Jd.clone(D.uniforms)}else P=S.uniforms;return P}function T(S,M){let P;for(let D=0,V=h.length;D<V;D++){const G=h[D];if(G.cacheKey===M){P=G,++P.usedTimes;break}}return P===void 0&&(P=new sg(s,M,S,r),h.push(P)),P}function A(S){if(--S.usedTimes===0){const M=h.indexOf(S);h[M]=h[h.length-1],h.pop(),S.destroy()}}function C(S){c.remove(S)}function R(){c.dispose()}return{getParameters:p,getProgramCacheKey:f,getUniforms:x,acquireProgram:T,releaseProgram:A,releaseShaderCache:C,programs:h,dispose:R}}function cg(){let s=new WeakMap;function t(o){return s.has(o)}function e(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,c){s.get(o)[a]=c}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function hg(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function _c(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function xc(){const s=[];let t=0;const e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function o(d,u,m,g,_,p){let f=s[t];return f===void 0?(f={id:d.id,object:d,geometry:u,material:m,groupOrder:g,renderOrder:d.renderOrder,z:_,group:p},s[t]=f):(f.id=d.id,f.object=d,f.geometry=u,f.material=m,f.groupOrder=g,f.renderOrder=d.renderOrder,f.z=_,f.group=p),t++,f}function a(d,u,m,g,_,p){const f=o(d,u,m,g,_,p);m.transmission>0?n.push(f):m.transparent===!0?i.push(f):e.push(f)}function c(d,u,m,g,_,p){const f=o(d,u,m,g,_,p);m.transmission>0?n.unshift(f):m.transparent===!0?i.unshift(f):e.unshift(f)}function l(d,u){e.length>1&&e.sort(d||hg),n.length>1&&n.sort(u||_c),i.length>1&&i.sort(u||_c)}function h(){for(let d=t,u=s.length;d<u;d++){const m=s[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:a,unshift:c,finish:h,sort:l}}function dg(){let s=new WeakMap;function t(n,i){const r=s.get(n);let o;return r===void 0?(o=new xc,s.set(n,[o])):i>=r.length?(o=new xc,r.push(o)):o=r[i],o}function e(){s=new WeakMap}return{get:t,dispose:e}}function ug(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new N,color:new It};break;case"SpotLight":e={position:new N,direction:new N,color:new It,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new N,color:new It,distance:0,decay:0};break;case"HemisphereLight":e={direction:new N,skyColor:new It,groundColor:new It};break;case"RectAreaLight":e={color:new It,position:new N,halfWidth:new N,halfHeight:new N};break}return s[t.id]=e,e}}}function fg(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}let pg=0;function mg(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function gg(s){const t=new ug,e=fg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new N);const i=new N,r=new ue,o=new ue;function a(l){let h=0,d=0,u=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let m=0,g=0,_=0,p=0,f=0,b=0,v=0,x=0,T=0,A=0,C=0;l.sort(mg);for(let S=0,M=l.length;S<M;S++){const P=l[S],D=P.color,V=P.intensity,G=P.distance,W=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=D.r*V,d+=D.g*V,u+=D.b*V;else if(P.isLightProbe){for(let K=0;K<9;K++)n.probe[K].addScaledVector(P.sh.coefficients[K],V);C++}else if(P.isDirectionalLight){const K=t.get(P);if(K.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const tt=P.shadow,Y=e.get(P);Y.shadowIntensity=tt.intensity,Y.shadowBias=tt.bias,Y.shadowNormalBias=tt.normalBias,Y.shadowRadius=tt.radius,Y.shadowMapSize=tt.mapSize,n.directionalShadow[m]=Y,n.directionalShadowMap[m]=W,n.directionalShadowMatrix[m]=P.shadow.matrix,b++}n.directional[m]=K,m++}else if(P.isSpotLight){const K=t.get(P);K.position.setFromMatrixPosition(P.matrixWorld),K.color.copy(D).multiplyScalar(V),K.distance=G,K.coneCos=Math.cos(P.angle),K.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),K.decay=P.decay,n.spot[_]=K;const tt=P.shadow;if(P.map&&(n.spotLightMap[T]=P.map,T++,tt.updateMatrices(P),P.castShadow&&A++),n.spotLightMatrix[_]=tt.matrix,P.castShadow){const Y=e.get(P);Y.shadowIntensity=tt.intensity,Y.shadowBias=tt.bias,Y.shadowNormalBias=tt.normalBias,Y.shadowRadius=tt.radius,Y.shadowMapSize=tt.mapSize,n.spotShadow[_]=Y,n.spotShadowMap[_]=W,x++}_++}else if(P.isRectAreaLight){const K=t.get(P);K.color.copy(D).multiplyScalar(V),K.halfWidth.set(P.width*.5,0,0),K.halfHeight.set(0,P.height*.5,0),n.rectArea[p]=K,p++}else if(P.isPointLight){const K=t.get(P);if(K.color.copy(P.color).multiplyScalar(P.intensity),K.distance=P.distance,K.decay=P.decay,P.castShadow){const tt=P.shadow,Y=e.get(P);Y.shadowIntensity=tt.intensity,Y.shadowBias=tt.bias,Y.shadowNormalBias=tt.normalBias,Y.shadowRadius=tt.radius,Y.shadowMapSize=tt.mapSize,Y.shadowCameraNear=tt.camera.near,Y.shadowCameraFar=tt.camera.far,n.pointShadow[g]=Y,n.pointShadowMap[g]=W,n.pointShadowMatrix[g]=P.shadow.matrix,v++}n.point[g]=K,g++}else if(P.isHemisphereLight){const K=t.get(P);K.skyColor.copy(P.color).multiplyScalar(V),K.groundColor.copy(P.groundColor).multiplyScalar(V),n.hemi[f]=K,f++}}p>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ut.LTC_FLOAT_1,n.rectAreaLTC2=ut.LTC_FLOAT_2):(n.rectAreaLTC1=ut.LTC_HALF_1,n.rectAreaLTC2=ut.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;const R=n.hash;(R.directionalLength!==m||R.pointLength!==g||R.spotLength!==_||R.rectAreaLength!==p||R.hemiLength!==f||R.numDirectionalShadows!==b||R.numPointShadows!==v||R.numSpotShadows!==x||R.numSpotMaps!==T||R.numLightProbes!==C)&&(n.directional.length=m,n.spot.length=_,n.rectArea.length=p,n.point.length=g,n.hemi.length=f,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=b,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=x+T-A,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=C,R.directionalLength=m,R.pointLength=g,R.spotLength=_,R.rectAreaLength=p,R.hemiLength=f,R.numDirectionalShadows=b,R.numPointShadows=v,R.numSpotShadows=x,R.numSpotMaps=T,R.numLightProbes=C,n.version=pg++)}function c(l,h){let d=0,u=0,m=0,g=0,_=0;const p=h.matrixWorldInverse;for(let f=0,b=l.length;f<b;f++){const v=l[f];if(v.isDirectionalLight){const x=n.directional[d];x.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(p),d++}else if(v.isSpotLight){const x=n.spot[m];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(p),x.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(p),m++}else if(v.isRectAreaLight){const x=n.rectArea[g];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(p),o.identity(),r.copy(v.matrixWorld),r.premultiply(p),o.extractRotation(r),x.halfWidth.set(v.width*.5,0,0),x.halfHeight.set(0,v.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),g++}else if(v.isPointLight){const x=n.point[u];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(p),u++}else if(v.isHemisphereLight){const x=n.hemi[_];x.direction.setFromMatrixPosition(v.matrixWorld),x.direction.transformDirection(p),_++}}}return{setup:a,setupView:c,state:n}}function vc(s){const t=new gg(s),e=[],n=[];function i(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function _g(s){let t=new WeakMap;function e(i,r=0){const o=t.get(i);let a;return o===void 0?(a=new vc(s),t.set(i,[a])):r>=o.length?(a=new vc(s),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const xg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,vg=`uniform sampler2D shadow_pass;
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
}`;function yg(s,t,e){let n=new Vo;const i=new ft,r=new ft,o=new _e,a=new Vu({depthPacking:od}),c=new Wu,l={},h=e.maxTextureSize,d={[Xn]:tn,[tn]:Xn,[Ve]:Ve},u=new qn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ft},radius:{value:4}},vertexShader:xg,fragmentShader:vg}),m=u.clone();m.defines.HORIZONTAL_PASS=1;const g=new Fe;g.setAttribute("position",new $e(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new Yt(g,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Lc;let f=this.type;this.render=function(A,C,R){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||A.length===0)return;const S=s.getRenderTarget(),M=s.getActiveCubeFace(),P=s.getActiveMipmapLevel(),D=s.state;D.setBlending(ni),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);const V=f!==Hn&&this.type===Hn,G=f===Hn&&this.type!==Hn;for(let W=0,K=A.length;W<K;W++){const tt=A[W],Y=tt.shadow;if(Y===void 0){console.warn("THREE.WebGLShadowMap:",tt,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;i.copy(Y.mapSize);const ot=Y.getFrameExtents();if(i.multiply(ot),r.copy(Y.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/ot.x),i.x=r.x*ot.x,Y.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/ot.y),i.y=r.y*ot.y,Y.mapSize.y=r.y)),Y.map===null||V===!0||G===!0){const Rt=this.type!==Hn?{minFilter:cn,magFilter:cn}:{};Y.map!==null&&Y.map.dispose(),Y.map=new Ti(i.x,i.y,Rt),Y.map.texture.name=tt.name+".shadowMap",Y.camera.updateProjectionMatrix()}s.setRenderTarget(Y.map),s.clear();const _t=Y.getViewportCount();for(let Rt=0;Rt<_t;Rt++){const Ht=Y.getViewport(Rt);o.set(r.x*Ht.x,r.y*Ht.y,r.x*Ht.z,r.y*Ht.w),D.viewport(o),Y.updateMatrices(tt,Rt),n=Y.getFrustum(),x(C,R,Y.camera,tt,this.type)}Y.isPointLightShadow!==!0&&this.type===Hn&&b(Y,R),Y.needsUpdate=!1}f=this.type,p.needsUpdate=!1,s.setRenderTarget(S,M,P)};function b(A,C){const R=t.update(_);u.defines.VSM_SAMPLES!==A.blurSamples&&(u.defines.VSM_SAMPLES=A.blurSamples,m.defines.VSM_SAMPLES=A.blurSamples,u.needsUpdate=!0,m.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new Ti(i.x,i.y)),u.uniforms.shadow_pass.value=A.map.texture,u.uniforms.resolution.value=A.mapSize,u.uniforms.radius.value=A.radius,s.setRenderTarget(A.mapPass),s.clear(),s.renderBufferDirect(C,null,R,u,_,null),m.uniforms.shadow_pass.value=A.mapPass.texture,m.uniforms.resolution.value=A.mapSize,m.uniforms.radius.value=A.radius,s.setRenderTarget(A.map),s.clear(),s.renderBufferDirect(C,null,R,m,_,null)}function v(A,C,R,S){let M=null;const P=R.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(P!==void 0)M=P;else if(M=R.isPointLight===!0?c:a,s.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0||C.alphaToCoverage===!0){const D=M.uuid,V=C.uuid;let G=l[D];G===void 0&&(G={},l[D]=G);let W=G[V];W===void 0&&(W=M.clone(),G[V]=W,C.addEventListener("dispose",T)),M=W}if(M.visible=C.visible,M.wireframe=C.wireframe,S===Hn?M.side=C.shadowSide!==null?C.shadowSide:C.side:M.side=C.shadowSide!==null?C.shadowSide:d[C.side],M.alphaMap=C.alphaMap,M.alphaTest=C.alphaToCoverage===!0?.5:C.alphaTest,M.map=C.map,M.clipShadows=C.clipShadows,M.clippingPlanes=C.clippingPlanes,M.clipIntersection=C.clipIntersection,M.displacementMap=C.displacementMap,M.displacementScale=C.displacementScale,M.displacementBias=C.displacementBias,M.wireframeLinewidth=C.wireframeLinewidth,M.linewidth=C.linewidth,R.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const D=s.properties.get(M);D.light=R}return M}function x(A,C,R,S,M){if(A.visible===!1)return;if(A.layers.test(C.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&M===Hn)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,A.matrixWorld);const V=t.update(A),G=A.material;if(Array.isArray(G)){const W=V.groups;for(let K=0,tt=W.length;K<tt;K++){const Y=W[K],ot=G[Y.materialIndex];if(ot&&ot.visible){const _t=v(A,ot,S,M);A.onBeforeShadow(s,A,C,R,V,_t,Y),s.renderBufferDirect(R,null,V,_t,A,Y),A.onAfterShadow(s,A,C,R,V,_t,Y)}}}else if(G.visible){const W=v(A,G,S,M);A.onBeforeShadow(s,A,C,R,V,W,null),s.renderBufferDirect(R,null,V,W,A,null),A.onAfterShadow(s,A,C,R,V,W,null)}}const D=A.children;for(let V=0,G=D.length;V<G;V++)x(D[V],C,R,S,M)}function T(A){A.target.removeEventListener("dispose",T);for(const R in l){const S=l[R],M=A.target.uuid;M in S&&(S[M].dispose(),delete S[M])}}}const Mg={[Na]:Fa,[ka]:za,[Oa]:Ha,[is]:Ba,[Fa]:Na,[za]:ka,[Ha]:Oa,[Ba]:is};function Sg(s,t){function e(){let k=!1;const at=new _e;let ct=null;const Mt=new _e(0,0,0,0);return{setMask:function(it){ct!==it&&!k&&(s.colorMask(it,it,it,it),ct=it)},setLocked:function(it){k=it},setClear:function(it,Q,At,Vt,Se){Se===!0&&(it*=Vt,Q*=Vt,At*=Vt),at.set(it,Q,At,Vt),Mt.equals(at)===!1&&(s.clearColor(it,Q,At,Vt),Mt.copy(at))},reset:function(){k=!1,ct=null,Mt.set(-1,0,0,0)}}}function n(){let k=!1,at=!1,ct=null,Mt=null,it=null;return{setReversed:function(Q){if(at!==Q){const At=t.get("EXT_clip_control");Q?At.clipControlEXT(At.LOWER_LEFT_EXT,At.ZERO_TO_ONE_EXT):At.clipControlEXT(At.LOWER_LEFT_EXT,At.NEGATIVE_ONE_TO_ONE_EXT),at=Q;const Vt=it;it=null,this.setClear(Vt)}},getReversed:function(){return at},setTest:function(Q){Q?et(s.DEPTH_TEST):vt(s.DEPTH_TEST)},setMask:function(Q){ct!==Q&&!k&&(s.depthMask(Q),ct=Q)},setFunc:function(Q){if(at&&(Q=Mg[Q]),Mt!==Q){switch(Q){case Na:s.depthFunc(s.NEVER);break;case Fa:s.depthFunc(s.ALWAYS);break;case ka:s.depthFunc(s.LESS);break;case is:s.depthFunc(s.LEQUAL);break;case Oa:s.depthFunc(s.EQUAL);break;case Ba:s.depthFunc(s.GEQUAL);break;case za:s.depthFunc(s.GREATER);break;case Ha:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Mt=Q}},setLocked:function(Q){k=Q},setClear:function(Q){it!==Q&&(at&&(Q=1-Q),s.clearDepth(Q),it=Q)},reset:function(){k=!1,ct=null,Mt=null,it=null,at=!1}}}function i(){let k=!1,at=null,ct=null,Mt=null,it=null,Q=null,At=null,Vt=null,Se=null;return{setTest:function(ce){k||(ce?et(s.STENCIL_TEST):vt(s.STENCIL_TEST))},setMask:function(ce){at!==ce&&!k&&(s.stencilMask(ce),at=ce)},setFunc:function(ce,Nn,wn){(ct!==ce||Mt!==Nn||it!==wn)&&(s.stencilFunc(ce,Nn,wn),ct=ce,Mt=Nn,it=wn)},setOp:function(ce,Nn,wn){(Q!==ce||At!==Nn||Vt!==wn)&&(s.stencilOp(ce,Nn,wn),Q=ce,At=Nn,Vt=wn)},setLocked:function(ce){k=ce},setClear:function(ce){Se!==ce&&(s.clearStencil(ce),Se=ce)},reset:function(){k=!1,at=null,ct=null,Mt=null,it=null,Q=null,At=null,Vt=null,Se=null}}}const r=new e,o=new n,a=new i,c=new WeakMap,l=new WeakMap;let h={},d={},u=new WeakMap,m=[],g=null,_=!1,p=null,f=null,b=null,v=null,x=null,T=null,A=null,C=new It(0,0,0),R=0,S=!1,M=null,P=null,D=null,V=null,G=null;const W=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let K=!1,tt=0;const Y=s.getParameter(s.VERSION);Y.indexOf("WebGL")!==-1?(tt=parseFloat(/^WebGL (\d)/.exec(Y)[1]),K=tt>=1):Y.indexOf("OpenGL ES")!==-1&&(tt=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),K=tt>=2);let ot=null,_t={};const Rt=s.getParameter(s.SCISSOR_BOX),Ht=s.getParameter(s.VIEWPORT),oe=new _e().fromArray(Rt),he=new _e().fromArray(Ht);function ee(k,at,ct,Mt){const it=new Uint8Array(4),Q=s.createTexture();s.bindTexture(k,Q),s.texParameteri(k,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(k,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let At=0;At<ct;At++)k===s.TEXTURE_3D||k===s.TEXTURE_2D_ARRAY?s.texImage3D(at,0,s.RGBA,1,1,Mt,0,s.RGBA,s.UNSIGNED_BYTE,it):s.texImage2D(at+At,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,it);return Q}const j={};j[s.TEXTURE_2D]=ee(s.TEXTURE_2D,s.TEXTURE_2D,1),j[s.TEXTURE_CUBE_MAP]=ee(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),j[s.TEXTURE_2D_ARRAY]=ee(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),j[s.TEXTURE_3D]=ee(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),et(s.DEPTH_TEST),o.setFunc(is),Ut(!1),wt(ll),et(s.CULL_FACE),le(ni);function et(k){h[k]!==!0&&(s.enable(k),h[k]=!0)}function vt(k){h[k]!==!1&&(s.disable(k),h[k]=!1)}function Ft(k,at){return d[k]!==at?(s.bindFramebuffer(k,at),d[k]=at,k===s.DRAW_FRAMEBUFFER&&(d[s.FRAMEBUFFER]=at),k===s.FRAMEBUFFER&&(d[s.DRAW_FRAMEBUFFER]=at),!0):!1}function bt(k,at){let ct=m,Mt=!1;if(k){ct=u.get(at),ct===void 0&&(ct=[],u.set(at,ct));const it=k.textures;if(ct.length!==it.length||ct[0]!==s.COLOR_ATTACHMENT0){for(let Q=0,At=it.length;Q<At;Q++)ct[Q]=s.COLOR_ATTACHMENT0+Q;ct.length=it.length,Mt=!0}}else ct[0]!==s.BACK&&(ct[0]=s.BACK,Mt=!0);Mt&&s.drawBuffers(ct)}function jt(k){return g!==k?(s.useProgram(k),g=k,!0):!1}const Le={[gi]:s.FUNC_ADD,[Uh]:s.FUNC_SUBTRACT,[Nh]:s.FUNC_REVERSE_SUBTRACT};Le[Fh]=s.MIN,Le[kh]=s.MAX;const U={[Oh]:s.ZERO,[Bh]:s.ONE,[zh]:s.SRC_COLOR,[Ia]:s.SRC_ALPHA,[qh]:s.SRC_ALPHA_SATURATE,[Wh]:s.DST_COLOR,[Gh]:s.DST_ALPHA,[Hh]:s.ONE_MINUS_SRC_COLOR,[Ua]:s.ONE_MINUS_SRC_ALPHA,[Xh]:s.ONE_MINUS_DST_COLOR,[Vh]:s.ONE_MINUS_DST_ALPHA,[$h]:s.CONSTANT_COLOR,[Yh]:s.ONE_MINUS_CONSTANT_COLOR,[Zh]:s.CONSTANT_ALPHA,[Kh]:s.ONE_MINUS_CONSTANT_ALPHA};function le(k,at,ct,Mt,it,Q,At,Vt,Se,ce){if(k===ni){_===!0&&(vt(s.BLEND),_=!1);return}if(_===!1&&(et(s.BLEND),_=!0),k!==Ih){if(k!==p||ce!==S){if((f!==gi||x!==gi)&&(s.blendEquation(s.FUNC_ADD),f=gi,x=gi),ce)switch(k){case Si:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case sn:s.blendFunc(s.ONE,s.ONE);break;case cl:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case hl:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case Si:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case sn:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case cl:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case hl:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}b=null,v=null,T=null,A=null,C.set(0,0,0),R=0,p=k,S=ce}return}it=it||at,Q=Q||ct,At=At||Mt,(at!==f||it!==x)&&(s.blendEquationSeparate(Le[at],Le[it]),f=at,x=it),(ct!==b||Mt!==v||Q!==T||At!==A)&&(s.blendFuncSeparate(U[ct],U[Mt],U[Q],U[At]),b=ct,v=Mt,T=Q,A=At),(Vt.equals(C)===!1||Se!==R)&&(s.blendColor(Vt.r,Vt.g,Vt.b,Se),C.copy(Vt),R=Se),p=k,S=!1}function zt(k,at){k.side===Ve?vt(s.CULL_FACE):et(s.CULL_FACE);let ct=k.side===tn;at&&(ct=!ct),Ut(ct),k.blending===Si&&k.transparent===!1?le(ni):le(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),o.setFunc(k.depthFunc),o.setTest(k.depthTest),o.setMask(k.depthWrite),r.setMask(k.colorWrite);const Mt=k.stencilWrite;a.setTest(Mt),Mt&&(a.setMask(k.stencilWriteMask),a.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),a.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),Et(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?et(s.SAMPLE_ALPHA_TO_COVERAGE):vt(s.SAMPLE_ALPHA_TO_COVERAGE)}function Ut(k){M!==k&&(k?s.frontFace(s.CW):s.frontFace(s.CCW),M=k)}function wt(k){k!==Lh?(et(s.CULL_FACE),k!==P&&(k===ll?s.cullFace(s.BACK):k===Dh?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):vt(s.CULL_FACE),P=k}function fe(k){k!==D&&(K&&s.lineWidth(k),D=k)}function Et(k,at,ct){k?(et(s.POLYGON_OFFSET_FILL),(V!==at||G!==ct)&&(s.polygonOffset(at,ct),V=at,G=ct)):vt(s.POLYGON_OFFSET_FILL)}function Gt(k){k?et(s.SCISSOR_TEST):vt(s.SCISSOR_TEST)}function L(k){k===void 0&&(k=s.TEXTURE0+W-1),ot!==k&&(s.activeTexture(k),ot=k)}function H(k,at,ct){ct===void 0&&(ot===null?ct=s.TEXTURE0+W-1:ct=ot);let Mt=_t[ct];Mt===void 0&&(Mt={type:void 0,texture:void 0},_t[ct]=Mt),(Mt.type!==k||Mt.texture!==at)&&(ot!==ct&&(s.activeTexture(ct),ot=ct),s.bindTexture(k,at||j[k]),Mt.type=k,Mt.texture=at)}function w(){const k=_t[ot];k!==void 0&&k.type!==void 0&&(s.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function y(){try{s.compressedTexImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function I(){try{s.compressedTexImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function z(){try{s.texSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Z(){try{s.texSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function $(){try{s.compressedTexSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function nt(){try{s.compressedTexSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function J(){try{s.texStorage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function lt(){try{s.texStorage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function xt(){try{s.texImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function rt(){try{s.texImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function gt(k){oe.equals(k)===!1&&(s.scissor(k.x,k.y,k.z,k.w),oe.copy(k))}function kt(k){he.equals(k)===!1&&(s.viewport(k.x,k.y,k.z,k.w),he.copy(k))}function Ct(k,at){let ct=l.get(at);ct===void 0&&(ct=new WeakMap,l.set(at,ct));let Mt=ct.get(k);Mt===void 0&&(Mt=s.getUniformBlockIndex(at,k.name),ct.set(k,Mt))}function pt(k,at){const Mt=l.get(at).get(k);c.get(at)!==Mt&&(s.uniformBlockBinding(at,Mt,k.__bindingPointIndex),c.set(at,Mt))}function Wt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},ot=null,_t={},d={},u=new WeakMap,m=[],g=null,_=!1,p=null,f=null,b=null,v=null,x=null,T=null,A=null,C=new It(0,0,0),R=0,S=!1,M=null,P=null,D=null,V=null,G=null,oe.set(0,0,s.canvas.width,s.canvas.height),he.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:et,disable:vt,bindFramebuffer:Ft,drawBuffers:bt,useProgram:jt,setBlending:le,setMaterial:zt,setFlipSided:Ut,setCullFace:wt,setLineWidth:fe,setPolygonOffset:Et,setScissorTest:Gt,activeTexture:L,bindTexture:H,unbindTexture:w,compressedTexImage2D:y,compressedTexImage3D:I,texImage2D:xt,texImage3D:rt,updateUBOMapping:Ct,uniformBlockBinding:pt,texStorage2D:J,texStorage3D:lt,texSubImage2D:z,texSubImage3D:Z,compressedTexSubImage2D:$,compressedTexSubImage3D:nt,scissor:gt,viewport:kt,reset:Wt}}function bg(s,t,e,n,i,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ft,h=new WeakMap;let d;const u=new WeakMap;let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(w,y){return m?new OffscreenCanvas(w,y):Fr("canvas")}function _(w,y,I){let z=1;const Z=H(w);if((Z.width>I||Z.height>I)&&(z=I/Math.max(Z.width,Z.height)),z<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){const $=Math.floor(z*Z.width),nt=Math.floor(z*Z.height);d===void 0&&(d=g($,nt));const J=y?g($,nt):d;return J.width=$,J.height=nt,J.getContext("2d").drawImage(w,0,0,$,nt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Z.width+"x"+Z.height+") to ("+$+"x"+nt+")."),J}else return"data"in w&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Z.width+"x"+Z.height+")."),w;return w}function p(w){return w.generateMipmaps}function f(w){s.generateMipmap(w)}function b(w){return w.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?s.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function v(w,y,I,z,Z=!1){if(w!==null){if(s[w]!==void 0)return s[w];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let $=y;if(y===s.RED&&(I===s.FLOAT&&($=s.R32F),I===s.HALF_FLOAT&&($=s.R16F),I===s.UNSIGNED_BYTE&&($=s.R8)),y===s.RED_INTEGER&&(I===s.UNSIGNED_BYTE&&($=s.R8UI),I===s.UNSIGNED_SHORT&&($=s.R16UI),I===s.UNSIGNED_INT&&($=s.R32UI),I===s.BYTE&&($=s.R8I),I===s.SHORT&&($=s.R16I),I===s.INT&&($=s.R32I)),y===s.RG&&(I===s.FLOAT&&($=s.RG32F),I===s.HALF_FLOAT&&($=s.RG16F),I===s.UNSIGNED_BYTE&&($=s.RG8)),y===s.RG_INTEGER&&(I===s.UNSIGNED_BYTE&&($=s.RG8UI),I===s.UNSIGNED_SHORT&&($=s.RG16UI),I===s.UNSIGNED_INT&&($=s.RG32UI),I===s.BYTE&&($=s.RG8I),I===s.SHORT&&($=s.RG16I),I===s.INT&&($=s.RG32I)),y===s.RGB_INTEGER&&(I===s.UNSIGNED_BYTE&&($=s.RGB8UI),I===s.UNSIGNED_SHORT&&($=s.RGB16UI),I===s.UNSIGNED_INT&&($=s.RGB32UI),I===s.BYTE&&($=s.RGB8I),I===s.SHORT&&($=s.RGB16I),I===s.INT&&($=s.RGB32I)),y===s.RGBA_INTEGER&&(I===s.UNSIGNED_BYTE&&($=s.RGBA8UI),I===s.UNSIGNED_SHORT&&($=s.RGBA16UI),I===s.UNSIGNED_INT&&($=s.RGBA32UI),I===s.BYTE&&($=s.RGBA8I),I===s.SHORT&&($=s.RGBA16I),I===s.INT&&($=s.RGBA32I)),y===s.RGB&&(I===s.UNSIGNED_INT_5_9_9_9_REV&&($=s.RGB9_E5),I===s.UNSIGNED_INT_10F_11F_11F_REV&&($=s.R11F_G11F_B10F)),y===s.RGBA){const nt=Z?Ur:ae.getTransfer(z);I===s.FLOAT&&($=s.RGBA32F),I===s.HALF_FLOAT&&($=s.RGBA16F),I===s.UNSIGNED_BYTE&&($=nt===ge?s.SRGB8_ALPHA8:s.RGBA8),I===s.UNSIGNED_SHORT_4_4_4_4&&($=s.RGBA4),I===s.UNSIGNED_SHORT_5_5_5_1&&($=s.RGB5_A1)}return($===s.R16F||$===s.R32F||$===s.RG16F||$===s.RG32F||$===s.RGBA16F||$===s.RGBA32F)&&t.get("EXT_color_buffer_float"),$}function x(w,y){let I;return w?y===null||y===Ei||y===Os?I=s.DEPTH24_STENCIL8:y===An?I=s.DEPTH32F_STENCIL8:y===ks&&(I=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===Ei||y===Os?I=s.DEPTH_COMPONENT24:y===An?I=s.DEPTH_COMPONENT32F:y===ks&&(I=s.DEPTH_COMPONENT16),I}function T(w,y){return p(w)===!0||w.isFramebufferTexture&&w.minFilter!==cn&&w.minFilter!==Tn?Math.log2(Math.max(y.width,y.height))+1:w.mipmaps!==void 0&&w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?y.mipmaps.length:1}function A(w){const y=w.target;y.removeEventListener("dispose",A),R(y),y.isVideoTexture&&h.delete(y)}function C(w){const y=w.target;y.removeEventListener("dispose",C),M(y)}function R(w){const y=n.get(w);if(y.__webglInit===void 0)return;const I=w.source,z=u.get(I);if(z){const Z=z[y.__cacheKey];Z.usedTimes--,Z.usedTimes===0&&S(w),Object.keys(z).length===0&&u.delete(I)}n.remove(w)}function S(w){const y=n.get(w);s.deleteTexture(y.__webglTexture);const I=w.source,z=u.get(I);delete z[y.__cacheKey],o.memory.textures--}function M(w){const y=n.get(w);if(w.depthTexture&&(w.depthTexture.dispose(),n.remove(w.depthTexture)),w.isWebGLCubeRenderTarget)for(let z=0;z<6;z++){if(Array.isArray(y.__webglFramebuffer[z]))for(let Z=0;Z<y.__webglFramebuffer[z].length;Z++)s.deleteFramebuffer(y.__webglFramebuffer[z][Z]);else s.deleteFramebuffer(y.__webglFramebuffer[z]);y.__webglDepthbuffer&&s.deleteRenderbuffer(y.__webglDepthbuffer[z])}else{if(Array.isArray(y.__webglFramebuffer))for(let z=0;z<y.__webglFramebuffer.length;z++)s.deleteFramebuffer(y.__webglFramebuffer[z]);else s.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&s.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&s.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let z=0;z<y.__webglColorRenderbuffer.length;z++)y.__webglColorRenderbuffer[z]&&s.deleteRenderbuffer(y.__webglColorRenderbuffer[z]);y.__webglDepthRenderbuffer&&s.deleteRenderbuffer(y.__webglDepthRenderbuffer)}const I=w.textures;for(let z=0,Z=I.length;z<Z;z++){const $=n.get(I[z]);$.__webglTexture&&(s.deleteTexture($.__webglTexture),o.memory.textures--),n.remove(I[z])}n.remove(w)}let P=0;function D(){P=0}function V(){const w=P;return w>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+w+" texture units while this GPU supports only "+i.maxTextures),P+=1,w}function G(w){const y=[];return y.push(w.wrapS),y.push(w.wrapT),y.push(w.wrapR||0),y.push(w.magFilter),y.push(w.minFilter),y.push(w.anisotropy),y.push(w.internalFormat),y.push(w.format),y.push(w.type),y.push(w.generateMipmaps),y.push(w.premultiplyAlpha),y.push(w.flipY),y.push(w.unpackAlignment),y.push(w.colorSpace),y.join()}function W(w,y){const I=n.get(w);if(w.isVideoTexture&&Gt(w),w.isRenderTargetTexture===!1&&w.isExternalTexture!==!0&&w.version>0&&I.__version!==w.version){const z=w.image;if(z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{j(I,w,y);return}}else w.isExternalTexture&&(I.__webglTexture=w.sourceTexture?w.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,I.__webglTexture,s.TEXTURE0+y)}function K(w,y){const I=n.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&I.__version!==w.version){j(I,w,y);return}e.bindTexture(s.TEXTURE_2D_ARRAY,I.__webglTexture,s.TEXTURE0+y)}function tt(w,y){const I=n.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&I.__version!==w.version){j(I,w,y);return}e.bindTexture(s.TEXTURE_3D,I.__webglTexture,s.TEXTURE0+y)}function Y(w,y){const I=n.get(w);if(w.version>0&&I.__version!==w.version){et(I,w,y);return}e.bindTexture(s.TEXTURE_CUBE_MAP,I.__webglTexture,s.TEXTURE0+y)}const ot={[Fs]:s.REPEAT,[yi]:s.CLAMP_TO_EDGE,[Wa]:s.MIRRORED_REPEAT},_t={[cn]:s.NEAREST,[rd]:s.NEAREST_MIPMAP_NEAREST,[js]:s.NEAREST_MIPMAP_LINEAR,[Tn]:s.LINEAR,[$r]:s.LINEAR_MIPMAP_NEAREST,[Mi]:s.LINEAR_MIPMAP_LINEAR},Rt={[cd]:s.NEVER,[md]:s.ALWAYS,[hd]:s.LESS,[Hc]:s.LEQUAL,[dd]:s.EQUAL,[pd]:s.GEQUAL,[ud]:s.GREATER,[fd]:s.NOTEQUAL};function Ht(w,y){if(y.type===An&&t.has("OES_texture_float_linear")===!1&&(y.magFilter===Tn||y.magFilter===$r||y.magFilter===js||y.magFilter===Mi||y.minFilter===Tn||y.minFilter===$r||y.minFilter===js||y.minFilter===Mi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(w,s.TEXTURE_WRAP_S,ot[y.wrapS]),s.texParameteri(w,s.TEXTURE_WRAP_T,ot[y.wrapT]),(w===s.TEXTURE_3D||w===s.TEXTURE_2D_ARRAY)&&s.texParameteri(w,s.TEXTURE_WRAP_R,ot[y.wrapR]),s.texParameteri(w,s.TEXTURE_MAG_FILTER,_t[y.magFilter]),s.texParameteri(w,s.TEXTURE_MIN_FILTER,_t[y.minFilter]),y.compareFunction&&(s.texParameteri(w,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(w,s.TEXTURE_COMPARE_FUNC,Rt[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===cn||y.minFilter!==js&&y.minFilter!==Mi||y.type===An&&t.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){const I=t.get("EXT_texture_filter_anisotropic");s.texParameterf(w,I.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,i.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function oe(w,y){let I=!1;w.__webglInit===void 0&&(w.__webglInit=!0,y.addEventListener("dispose",A));const z=y.source;let Z=u.get(z);Z===void 0&&(Z={},u.set(z,Z));const $=G(y);if($!==w.__cacheKey){Z[$]===void 0&&(Z[$]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,I=!0),Z[$].usedTimes++;const nt=Z[w.__cacheKey];nt!==void 0&&(Z[w.__cacheKey].usedTimes--,nt.usedTimes===0&&S(y)),w.__cacheKey=$,w.__webglTexture=Z[$].texture}return I}function he(w,y,I){return Math.floor(Math.floor(w/I)/y)}function ee(w,y,I,z){const $=w.updateRanges;if($.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,y.width,y.height,I,z,y.data);else{$.sort((rt,gt)=>rt.start-gt.start);let nt=0;for(let rt=1;rt<$.length;rt++){const gt=$[nt],kt=$[rt],Ct=gt.start+gt.count,pt=he(kt.start,y.width,4),Wt=he(gt.start,y.width,4);kt.start<=Ct+1&&pt===Wt&&he(kt.start+kt.count-1,y.width,4)===pt?gt.count=Math.max(gt.count,kt.start+kt.count-gt.start):(++nt,$[nt]=kt)}$.length=nt+1;const J=s.getParameter(s.UNPACK_ROW_LENGTH),lt=s.getParameter(s.UNPACK_SKIP_PIXELS),xt=s.getParameter(s.UNPACK_SKIP_ROWS);s.pixelStorei(s.UNPACK_ROW_LENGTH,y.width);for(let rt=0,gt=$.length;rt<gt;rt++){const kt=$[rt],Ct=Math.floor(kt.start/4),pt=Math.ceil(kt.count/4),Wt=Ct%y.width,k=Math.floor(Ct/y.width),at=pt,ct=1;s.pixelStorei(s.UNPACK_SKIP_PIXELS,Wt),s.pixelStorei(s.UNPACK_SKIP_ROWS,k),e.texSubImage2D(s.TEXTURE_2D,0,Wt,k,at,ct,I,z,y.data)}w.clearUpdateRanges(),s.pixelStorei(s.UNPACK_ROW_LENGTH,J),s.pixelStorei(s.UNPACK_SKIP_PIXELS,lt),s.pixelStorei(s.UNPACK_SKIP_ROWS,xt)}}function j(w,y,I){let z=s.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(z=s.TEXTURE_2D_ARRAY),y.isData3DTexture&&(z=s.TEXTURE_3D);const Z=oe(w,y),$=y.source;e.bindTexture(z,w.__webglTexture,s.TEXTURE0+I);const nt=n.get($);if($.version!==nt.__version||Z===!0){e.activeTexture(s.TEXTURE0+I);const J=ae.getPrimaries(ae.workingColorSpace),lt=y.colorSpace===ei?null:ae.getPrimaries(y.colorSpace),xt=y.colorSpace===ei||J===lt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,y.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,y.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,xt);let rt=_(y.image,!1,i.maxTextureSize);rt=L(y,rt);const gt=r.convert(y.format,y.colorSpace),kt=r.convert(y.type);let Ct=v(y.internalFormat,gt,kt,y.colorSpace,y.isVideoTexture);Ht(z,y);let pt;const Wt=y.mipmaps,k=y.isVideoTexture!==!0,at=nt.__version===void 0||Z===!0,ct=$.dataReady,Mt=T(y,rt);if(y.isDepthTexture)Ct=x(y.format===zs,y.type),at&&(k?e.texStorage2D(s.TEXTURE_2D,1,Ct,rt.width,rt.height):e.texImage2D(s.TEXTURE_2D,0,Ct,rt.width,rt.height,0,gt,kt,null));else if(y.isDataTexture)if(Wt.length>0){k&&at&&e.texStorage2D(s.TEXTURE_2D,Mt,Ct,Wt[0].width,Wt[0].height);for(let it=0,Q=Wt.length;it<Q;it++)pt=Wt[it],k?ct&&e.texSubImage2D(s.TEXTURE_2D,it,0,0,pt.width,pt.height,gt,kt,pt.data):e.texImage2D(s.TEXTURE_2D,it,Ct,pt.width,pt.height,0,gt,kt,pt.data);y.generateMipmaps=!1}else k?(at&&e.texStorage2D(s.TEXTURE_2D,Mt,Ct,rt.width,rt.height),ct&&ee(y,rt,gt,kt)):e.texImage2D(s.TEXTURE_2D,0,Ct,rt.width,rt.height,0,gt,kt,rt.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){k&&at&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Mt,Ct,Wt[0].width,Wt[0].height,rt.depth);for(let it=0,Q=Wt.length;it<Q;it++)if(pt=Wt[it],y.format!==Sn)if(gt!==null)if(k){if(ct)if(y.layerUpdates.size>0){const At=Zl(pt.width,pt.height,y.format,y.type);for(const Vt of y.layerUpdates){const Se=pt.data.subarray(Vt*At/pt.data.BYTES_PER_ELEMENT,(Vt+1)*At/pt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,it,0,0,Vt,pt.width,pt.height,1,gt,Se)}y.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,it,0,0,0,pt.width,pt.height,rt.depth,gt,pt.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,it,Ct,pt.width,pt.height,rt.depth,0,pt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else k?ct&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,it,0,0,0,pt.width,pt.height,rt.depth,gt,kt,pt.data):e.texImage3D(s.TEXTURE_2D_ARRAY,it,Ct,pt.width,pt.height,rt.depth,0,gt,kt,pt.data)}else{k&&at&&e.texStorage2D(s.TEXTURE_2D,Mt,Ct,Wt[0].width,Wt[0].height);for(let it=0,Q=Wt.length;it<Q;it++)pt=Wt[it],y.format!==Sn?gt!==null?k?ct&&e.compressedTexSubImage2D(s.TEXTURE_2D,it,0,0,pt.width,pt.height,gt,pt.data):e.compressedTexImage2D(s.TEXTURE_2D,it,Ct,pt.width,pt.height,0,pt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):k?ct&&e.texSubImage2D(s.TEXTURE_2D,it,0,0,pt.width,pt.height,gt,kt,pt.data):e.texImage2D(s.TEXTURE_2D,it,Ct,pt.width,pt.height,0,gt,kt,pt.data)}else if(y.isDataArrayTexture)if(k){if(at&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Mt,Ct,rt.width,rt.height,rt.depth),ct)if(y.layerUpdates.size>0){const it=Zl(rt.width,rt.height,y.format,y.type);for(const Q of y.layerUpdates){const At=rt.data.subarray(Q*it/rt.data.BYTES_PER_ELEMENT,(Q+1)*it/rt.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Q,rt.width,rt.height,1,gt,kt,At)}y.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,rt.width,rt.height,rt.depth,gt,kt,rt.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,Ct,rt.width,rt.height,rt.depth,0,gt,kt,rt.data);else if(y.isData3DTexture)k?(at&&e.texStorage3D(s.TEXTURE_3D,Mt,Ct,rt.width,rt.height,rt.depth),ct&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,rt.width,rt.height,rt.depth,gt,kt,rt.data)):e.texImage3D(s.TEXTURE_3D,0,Ct,rt.width,rt.height,rt.depth,0,gt,kt,rt.data);else if(y.isFramebufferTexture){if(at)if(k)e.texStorage2D(s.TEXTURE_2D,Mt,Ct,rt.width,rt.height);else{let it=rt.width,Q=rt.height;for(let At=0;At<Mt;At++)e.texImage2D(s.TEXTURE_2D,At,Ct,it,Q,0,gt,kt,null),it>>=1,Q>>=1}}else if(Wt.length>0){if(k&&at){const it=H(Wt[0]);e.texStorage2D(s.TEXTURE_2D,Mt,Ct,it.width,it.height)}for(let it=0,Q=Wt.length;it<Q;it++)pt=Wt[it],k?ct&&e.texSubImage2D(s.TEXTURE_2D,it,0,0,gt,kt,pt):e.texImage2D(s.TEXTURE_2D,it,Ct,gt,kt,pt);y.generateMipmaps=!1}else if(k){if(at){const it=H(rt);e.texStorage2D(s.TEXTURE_2D,Mt,Ct,it.width,it.height)}ct&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,gt,kt,rt)}else e.texImage2D(s.TEXTURE_2D,0,Ct,gt,kt,rt);p(y)&&f(z),nt.__version=$.version,y.onUpdate&&y.onUpdate(y)}w.__version=y.version}function et(w,y,I){if(y.image.length!==6)return;const z=oe(w,y),Z=y.source;e.bindTexture(s.TEXTURE_CUBE_MAP,w.__webglTexture,s.TEXTURE0+I);const $=n.get(Z);if(Z.version!==$.__version||z===!0){e.activeTexture(s.TEXTURE0+I);const nt=ae.getPrimaries(ae.workingColorSpace),J=y.colorSpace===ei?null:ae.getPrimaries(y.colorSpace),lt=y.colorSpace===ei||nt===J?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,y.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,y.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,lt);const xt=y.isCompressedTexture||y.image[0].isCompressedTexture,rt=y.image[0]&&y.image[0].isDataTexture,gt=[];for(let Q=0;Q<6;Q++)!xt&&!rt?gt[Q]=_(y.image[Q],!0,i.maxCubemapSize):gt[Q]=rt?y.image[Q].image:y.image[Q],gt[Q]=L(y,gt[Q]);const kt=gt[0],Ct=r.convert(y.format,y.colorSpace),pt=r.convert(y.type),Wt=v(y.internalFormat,Ct,pt,y.colorSpace),k=y.isVideoTexture!==!0,at=$.__version===void 0||z===!0,ct=Z.dataReady;let Mt=T(y,kt);Ht(s.TEXTURE_CUBE_MAP,y);let it;if(xt){k&&at&&e.texStorage2D(s.TEXTURE_CUBE_MAP,Mt,Wt,kt.width,kt.height);for(let Q=0;Q<6;Q++){it=gt[Q].mipmaps;for(let At=0;At<it.length;At++){const Vt=it[At];y.format!==Sn?Ct!==null?k?ct&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,At,0,0,Vt.width,Vt.height,Ct,Vt.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,At,Wt,Vt.width,Vt.height,0,Vt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):k?ct&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,At,0,0,Vt.width,Vt.height,Ct,pt,Vt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,At,Wt,Vt.width,Vt.height,0,Ct,pt,Vt.data)}}}else{if(it=y.mipmaps,k&&at){it.length>0&&Mt++;const Q=H(gt[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,Mt,Wt,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(rt){k?ct&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,gt[Q].width,gt[Q].height,Ct,pt,gt[Q].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,Wt,gt[Q].width,gt[Q].height,0,Ct,pt,gt[Q].data);for(let At=0;At<it.length;At++){const Se=it[At].image[Q].image;k?ct&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,At+1,0,0,Se.width,Se.height,Ct,pt,Se.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,At+1,Wt,Se.width,Se.height,0,Ct,pt,Se.data)}}else{k?ct&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,Ct,pt,gt[Q]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,Wt,Ct,pt,gt[Q]);for(let At=0;At<it.length;At++){const Vt=it[At];k?ct&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,At+1,0,0,Ct,pt,Vt.image[Q]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,At+1,Wt,Ct,pt,Vt.image[Q])}}}p(y)&&f(s.TEXTURE_CUBE_MAP),$.__version=Z.version,y.onUpdate&&y.onUpdate(y)}w.__version=y.version}function vt(w,y,I,z,Z,$){const nt=r.convert(I.format,I.colorSpace),J=r.convert(I.type),lt=v(I.internalFormat,nt,J,I.colorSpace),xt=n.get(y),rt=n.get(I);if(rt.__renderTarget=y,!xt.__hasExternalTextures){const gt=Math.max(1,y.width>>$),kt=Math.max(1,y.height>>$);Z===s.TEXTURE_3D||Z===s.TEXTURE_2D_ARRAY?e.texImage3D(Z,$,lt,gt,kt,y.depth,0,nt,J,null):e.texImage2D(Z,$,lt,gt,kt,0,nt,J,null)}e.bindFramebuffer(s.FRAMEBUFFER,w),Et(y)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,z,Z,rt.__webglTexture,0,fe(y)):(Z===s.TEXTURE_2D||Z>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&Z<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,z,Z,rt.__webglTexture,$),e.bindFramebuffer(s.FRAMEBUFFER,null)}function Ft(w,y,I){if(s.bindRenderbuffer(s.RENDERBUFFER,w),y.depthBuffer){const z=y.depthTexture,Z=z&&z.isDepthTexture?z.type:null,$=x(y.stencilBuffer,Z),nt=y.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,J=fe(y);Et(y)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,J,$,y.width,y.height):I?s.renderbufferStorageMultisample(s.RENDERBUFFER,J,$,y.width,y.height):s.renderbufferStorage(s.RENDERBUFFER,$,y.width,y.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,nt,s.RENDERBUFFER,w)}else{const z=y.textures;for(let Z=0;Z<z.length;Z++){const $=z[Z],nt=r.convert($.format,$.colorSpace),J=r.convert($.type),lt=v($.internalFormat,nt,J,$.colorSpace),xt=fe(y);I&&Et(y)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,xt,lt,y.width,y.height):Et(y)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,xt,lt,y.width,y.height):s.renderbufferStorage(s.RENDERBUFFER,lt,y.width,y.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function bt(w,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,w),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const z=n.get(y.depthTexture);z.__renderTarget=y,(!z.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),W(y.depthTexture,0);const Z=z.__webglTexture,$=fe(y);if(y.depthTexture.format===Bs)Et(y)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,Z,0,$):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,Z,0);else if(y.depthTexture.format===zs)Et(y)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,Z,0,$):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,Z,0);else throw new Error("Unknown depthTexture format")}function jt(w){const y=n.get(w),I=w.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==w.depthTexture){const z=w.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),z){const Z=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,z.removeEventListener("dispose",Z)};z.addEventListener("dispose",Z),y.__depthDisposeCallback=Z}y.__boundDepthTexture=z}if(w.depthTexture&&!y.__autoAllocateDepthBuffer){if(I)throw new Error("target.depthTexture not supported in Cube render targets");const z=w.texture.mipmaps;z&&z.length>0?bt(y.__webglFramebuffer[0],w):bt(y.__webglFramebuffer,w)}else if(I){y.__webglDepthbuffer=[];for(let z=0;z<6;z++)if(e.bindFramebuffer(s.FRAMEBUFFER,y.__webglFramebuffer[z]),y.__webglDepthbuffer[z]===void 0)y.__webglDepthbuffer[z]=s.createRenderbuffer(),Ft(y.__webglDepthbuffer[z],w,!1);else{const Z=w.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,$=y.__webglDepthbuffer[z];s.bindRenderbuffer(s.RENDERBUFFER,$),s.framebufferRenderbuffer(s.FRAMEBUFFER,Z,s.RENDERBUFFER,$)}}else{const z=w.texture.mipmaps;if(z&&z.length>0?e.bindFramebuffer(s.FRAMEBUFFER,y.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=s.createRenderbuffer(),Ft(y.__webglDepthbuffer,w,!1);else{const Z=w.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,$=y.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,$),s.framebufferRenderbuffer(s.FRAMEBUFFER,Z,s.RENDERBUFFER,$)}}e.bindFramebuffer(s.FRAMEBUFFER,null)}function Le(w,y,I){const z=n.get(w);y!==void 0&&vt(z.__webglFramebuffer,w,w.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),I!==void 0&&jt(w)}function U(w){const y=w.texture,I=n.get(w),z=n.get(y);w.addEventListener("dispose",C);const Z=w.textures,$=w.isWebGLCubeRenderTarget===!0,nt=Z.length>1;if(nt||(z.__webglTexture===void 0&&(z.__webglTexture=s.createTexture()),z.__version=y.version,o.memory.textures++),$){I.__webglFramebuffer=[];for(let J=0;J<6;J++)if(y.mipmaps&&y.mipmaps.length>0){I.__webglFramebuffer[J]=[];for(let lt=0;lt<y.mipmaps.length;lt++)I.__webglFramebuffer[J][lt]=s.createFramebuffer()}else I.__webglFramebuffer[J]=s.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){I.__webglFramebuffer=[];for(let J=0;J<y.mipmaps.length;J++)I.__webglFramebuffer[J]=s.createFramebuffer()}else I.__webglFramebuffer=s.createFramebuffer();if(nt)for(let J=0,lt=Z.length;J<lt;J++){const xt=n.get(Z[J]);xt.__webglTexture===void 0&&(xt.__webglTexture=s.createTexture(),o.memory.textures++)}if(w.samples>0&&Et(w)===!1){I.__webglMultisampledFramebuffer=s.createFramebuffer(),I.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,I.__webglMultisampledFramebuffer);for(let J=0;J<Z.length;J++){const lt=Z[J];I.__webglColorRenderbuffer[J]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,I.__webglColorRenderbuffer[J]);const xt=r.convert(lt.format,lt.colorSpace),rt=r.convert(lt.type),gt=v(lt.internalFormat,xt,rt,lt.colorSpace,w.isXRRenderTarget===!0),kt=fe(w);s.renderbufferStorageMultisample(s.RENDERBUFFER,kt,gt,w.width,w.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+J,s.RENDERBUFFER,I.__webglColorRenderbuffer[J])}s.bindRenderbuffer(s.RENDERBUFFER,null),w.depthBuffer&&(I.__webglDepthRenderbuffer=s.createRenderbuffer(),Ft(I.__webglDepthRenderbuffer,w,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if($){e.bindTexture(s.TEXTURE_CUBE_MAP,z.__webglTexture),Ht(s.TEXTURE_CUBE_MAP,y);for(let J=0;J<6;J++)if(y.mipmaps&&y.mipmaps.length>0)for(let lt=0;lt<y.mipmaps.length;lt++)vt(I.__webglFramebuffer[J][lt],w,y,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+J,lt);else vt(I.__webglFramebuffer[J],w,y,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);p(y)&&f(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(nt){for(let J=0,lt=Z.length;J<lt;J++){const xt=Z[J],rt=n.get(xt);let gt=s.TEXTURE_2D;(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(gt=w.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(gt,rt.__webglTexture),Ht(gt,xt),vt(I.__webglFramebuffer,w,xt,s.COLOR_ATTACHMENT0+J,gt,0),p(xt)&&f(gt)}e.unbindTexture()}else{let J=s.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(J=w.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(J,z.__webglTexture),Ht(J,y),y.mipmaps&&y.mipmaps.length>0)for(let lt=0;lt<y.mipmaps.length;lt++)vt(I.__webglFramebuffer[lt],w,y,s.COLOR_ATTACHMENT0,J,lt);else vt(I.__webglFramebuffer,w,y,s.COLOR_ATTACHMENT0,J,0);p(y)&&f(J),e.unbindTexture()}w.depthBuffer&&jt(w)}function le(w){const y=w.textures;for(let I=0,z=y.length;I<z;I++){const Z=y[I];if(p(Z)){const $=b(w),nt=n.get(Z).__webglTexture;e.bindTexture($,nt),f($),e.unbindTexture()}}}const zt=[],Ut=[];function wt(w){if(w.samples>0){if(Et(w)===!1){const y=w.textures,I=w.width,z=w.height;let Z=s.COLOR_BUFFER_BIT;const $=w.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,nt=n.get(w),J=y.length>1;if(J)for(let xt=0;xt<y.length;xt++)e.bindFramebuffer(s.FRAMEBUFFER,nt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+xt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,nt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+xt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,nt.__webglMultisampledFramebuffer);const lt=w.texture.mipmaps;lt&&lt.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,nt.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,nt.__webglFramebuffer);for(let xt=0;xt<y.length;xt++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(Z|=s.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(Z|=s.STENCIL_BUFFER_BIT)),J){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,nt.__webglColorRenderbuffer[xt]);const rt=n.get(y[xt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,rt,0)}s.blitFramebuffer(0,0,I,z,0,0,I,z,Z,s.NEAREST),c===!0&&(zt.length=0,Ut.length=0,zt.push(s.COLOR_ATTACHMENT0+xt),w.depthBuffer&&w.resolveDepthBuffer===!1&&(zt.push($),Ut.push($),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,Ut)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,zt))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),J)for(let xt=0;xt<y.length;xt++){e.bindFramebuffer(s.FRAMEBUFFER,nt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+xt,s.RENDERBUFFER,nt.__webglColorRenderbuffer[xt]);const rt=n.get(y[xt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,nt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+xt,s.TEXTURE_2D,rt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,nt.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.resolveDepthBuffer===!1&&c){const y=w.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[y])}}}function fe(w){return Math.min(i.maxSamples,w.samples)}function Et(w){const y=n.get(w);return w.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function Gt(w){const y=o.render.frame;h.get(w)!==y&&(h.set(w,y),w.update())}function L(w,y){const I=w.colorSpace,z=w.format,Z=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||I!==as&&I!==ei&&(ae.getTransfer(I)===ge?(z!==Sn||Z!==Dn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",I)),y}function H(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(l.width=w.naturalWidth||w.width,l.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(l.width=w.displayWidth,l.height=w.displayHeight):(l.width=w.width,l.height=w.height),l}this.allocateTextureUnit=V,this.resetTextureUnits=D,this.setTexture2D=W,this.setTexture2DArray=K,this.setTexture3D=tt,this.setTextureCube=Y,this.rebindTextures=Le,this.setupRenderTarget=U,this.updateRenderTargetMipmap=le,this.updateMultisampleRenderTarget=wt,this.setupDepthRenderbuffer=jt,this.setupFrameBufferTexture=vt,this.useMultisampledRTT=Et}function wg(s,t){function e(n,i=ei){let r;const o=ae.getTransfer(i);if(n===Dn)return s.UNSIGNED_BYTE;if(n===Lo)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Do)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Fc)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===kc)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===Uc)return s.BYTE;if(n===Nc)return s.SHORT;if(n===ks)return s.UNSIGNED_SHORT;if(n===Po)return s.INT;if(n===Ei)return s.UNSIGNED_INT;if(n===An)return s.FLOAT;if(n===qs)return s.HALF_FLOAT;if(n===Oc)return s.ALPHA;if(n===Bc)return s.RGB;if(n===Sn)return s.RGBA;if(n===Bs)return s.DEPTH_COMPONENT;if(n===zs)return s.DEPTH_STENCIL;if(n===Io)return s.RED;if(n===Uo)return s.RED_INTEGER;if(n===zc)return s.RG;if(n===No)return s.RG_INTEGER;if(n===Fo)return s.RGBA_INTEGER;if(n===Rr||n===Cr||n===Pr||n===Lr)if(o===ge)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Rr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Cr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Pr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Lr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Rr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Cr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Pr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Lr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Xa||n===qa||n===$a||n===Ya)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Xa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===qa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===$a)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ya)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Za||n===Ka||n===ja)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Za||n===Ka)return o===ge?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ja)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ja||n===Qa||n===to||n===eo||n===no||n===io||n===so||n===ro||n===ao||n===oo||n===lo||n===co||n===ho||n===uo)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ja)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Qa)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===to)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===eo)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===no)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===io)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===so)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ro)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ao)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===oo)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===lo)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===co)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ho)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===uo)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===fo||n===po||n===mo)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===fo)return o===ge?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===po)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===mo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===go||n===_o||n===xo||n===vo)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===go)return r.COMPRESSED_RED_RGTC1_EXT;if(n===_o)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===xo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===vo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Os?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}const Eg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Tg=`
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

}`;class Ag{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new Qc(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new qn({vertexShader:Eg,fragmentShader:Tg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Yt(new mn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Rg extends cs{constructor(t,e){super();const n=this;let i=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,d=null,u=null,m=null,g=null;const _=typeof XRWebGLBinding<"u",p=new Ag,f={},b=e.getContextAttributes();let v=null,x=null;const T=[],A=[],C=new ft;let R=null;const S=new Je;S.viewport=new _e;const M=new Je;M.viewport=new _e;const P=[S,M],D=new $u;let V=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let et=T[j];return et===void 0&&(et=new pa,T[j]=et),et.getTargetRaySpace()},this.getControllerGrip=function(j){let et=T[j];return et===void 0&&(et=new pa,T[j]=et),et.getGripSpace()},this.getHand=function(j){let et=T[j];return et===void 0&&(et=new pa,T[j]=et),et.getHandSpace()};function W(j){const et=A.indexOf(j.inputSource);if(et===-1)return;const vt=T[et];vt!==void 0&&(vt.update(j.inputSource,j.frame,l||o),vt.dispatchEvent({type:j.type,data:j.inputSource}))}function K(){i.removeEventListener("select",W),i.removeEventListener("selectstart",W),i.removeEventListener("selectend",W),i.removeEventListener("squeeze",W),i.removeEventListener("squeezestart",W),i.removeEventListener("squeezeend",W),i.removeEventListener("end",K),i.removeEventListener("inputsourceschange",tt);for(let j=0;j<T.length;j++){const et=A[j];et!==null&&(A[j]=null,T[j].disconnect(et))}V=null,G=null,p.reset();for(const j in f)delete f[j];t.setRenderTarget(v),m=null,u=null,d=null,i=null,x=null,ee.stop(),n.isPresenting=!1,t.setPixelRatio(R),t.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){a=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(j){l=j},this.getBaseLayer=function(){return u!==null?u:m},this.getBinding=function(){return d===null&&_&&(d=new XRWebGLBinding(i,e)),d},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(j){if(i=j,i!==null){if(v=t.getRenderTarget(),i.addEventListener("select",W),i.addEventListener("selectstart",W),i.addEventListener("selectend",W),i.addEventListener("squeeze",W),i.addEventListener("squeezestart",W),i.addEventListener("squeezeend",W),i.addEventListener("end",K),i.addEventListener("inputsourceschange",tt),b.xrCompatible!==!0&&await e.makeXRCompatible(),R=t.getPixelRatio(),t.getSize(C),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let vt=null,Ft=null,bt=null;b.depth&&(bt=b.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,vt=b.stencil?zs:Bs,Ft=b.stencil?Os:Ei);const jt={colorFormat:e.RGBA8,depthFormat:bt,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(jt),i.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),x=new Ti(u.textureWidth,u.textureHeight,{format:Sn,type:Dn,depthTexture:new Jc(u.textureWidth,u.textureHeight,Ft,void 0,void 0,void 0,void 0,void 0,void 0,vt),stencilBuffer:b.stencil,colorSpace:t.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{const vt={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(i,e,vt),i.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),x=new Ti(m.framebufferWidth,m.framebufferHeight,{format:Sn,type:Dn,colorSpace:t.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await i.requestReferenceSpace(a),ee.setContext(i),ee.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function tt(j){for(let et=0;et<j.removed.length;et++){const vt=j.removed[et],Ft=A.indexOf(vt);Ft>=0&&(A[Ft]=null,T[Ft].disconnect(vt))}for(let et=0;et<j.added.length;et++){const vt=j.added[et];let Ft=A.indexOf(vt);if(Ft===-1){for(let jt=0;jt<T.length;jt++)if(jt>=A.length){A.push(vt),Ft=jt;break}else if(A[jt]===null){A[jt]=vt,Ft=jt;break}if(Ft===-1)break}const bt=T[Ft];bt&&bt.connect(vt)}}const Y=new N,ot=new N;function _t(j,et,vt){Y.setFromMatrixPosition(et.matrixWorld),ot.setFromMatrixPosition(vt.matrixWorld);const Ft=Y.distanceTo(ot),bt=et.projectionMatrix.elements,jt=vt.projectionMatrix.elements,Le=bt[14]/(bt[10]-1),U=bt[14]/(bt[10]+1),le=(bt[9]+1)/bt[5],zt=(bt[9]-1)/bt[5],Ut=(bt[8]-1)/bt[0],wt=(jt[8]+1)/jt[0],fe=Le*Ut,Et=Le*wt,Gt=Ft/(-Ut+wt),L=Gt*-Ut;if(et.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX(L),j.translateZ(Gt),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert(),bt[10]===-1)j.projectionMatrix.copy(et.projectionMatrix),j.projectionMatrixInverse.copy(et.projectionMatrixInverse);else{const H=Le+Gt,w=U+Gt,y=fe-L,I=Et+(Ft-L),z=le*U/w*H,Z=zt*U/w*H;j.projectionMatrix.makePerspective(y,I,z,Z,H,w),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}}function Rt(j,et){et===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(et.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(i===null)return;let et=j.near,vt=j.far;p.texture!==null&&(p.depthNear>0&&(et=p.depthNear),p.depthFar>0&&(vt=p.depthFar)),D.near=M.near=S.near=et,D.far=M.far=S.far=vt,(V!==D.near||G!==D.far)&&(i.updateRenderState({depthNear:D.near,depthFar:D.far}),V=D.near,G=D.far),D.layers.mask=j.layers.mask|6,S.layers.mask=D.layers.mask&3,M.layers.mask=D.layers.mask&5;const Ft=j.parent,bt=D.cameras;Rt(D,Ft);for(let jt=0;jt<bt.length;jt++)Rt(bt[jt],Ft);bt.length===2?_t(D,S,M):D.projectionMatrix.copy(S.projectionMatrix),Ht(j,D,Ft)};function Ht(j,et,vt){vt===null?j.matrix.copy(et.matrixWorld):(j.matrix.copy(vt.matrixWorld),j.matrix.invert(),j.matrix.multiply(et.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(et.projectionMatrix),j.projectionMatrixInverse.copy(et.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=Hs*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(u===null&&m===null))return c},this.setFoveation=function(j){c=j,u!==null&&(u.fixedFoveation=j),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=j)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(D)},this.getCameraTexture=function(j){return f[j]};let oe=null;function he(j,et){if(h=et.getViewerPose(l||o),g=et,h!==null){const vt=h.views;m!==null&&(t.setRenderTargetFramebuffer(x,m.framebuffer),t.setRenderTarget(x));let Ft=!1;vt.length!==D.cameras.length&&(D.cameras.length=0,Ft=!0);for(let U=0;U<vt.length;U++){const le=vt[U];let zt=null;if(m!==null)zt=m.getViewport(le);else{const wt=d.getViewSubImage(u,le);zt=wt.viewport,U===0&&(t.setRenderTargetTextures(x,wt.colorTexture,wt.depthStencilTexture),t.setRenderTarget(x))}let Ut=P[U];Ut===void 0&&(Ut=new Je,Ut.layers.enable(U),Ut.viewport=new _e,P[U]=Ut),Ut.matrix.fromArray(le.transform.matrix),Ut.matrix.decompose(Ut.position,Ut.quaternion,Ut.scale),Ut.projectionMatrix.fromArray(le.projectionMatrix),Ut.projectionMatrixInverse.copy(Ut.projectionMatrix).invert(),Ut.viewport.set(zt.x,zt.y,zt.width,zt.height),U===0&&(D.matrix.copy(Ut.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),Ft===!0&&D.cameras.push(Ut)}const bt=i.enabledFeatures;if(bt&&bt.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&_){d=n.getBinding();const U=d.getDepthInformation(vt[0]);U&&U.isValid&&U.texture&&p.init(U,i.renderState)}if(bt&&bt.includes("camera-access")&&_){t.state.unbindTexture(),d=n.getBinding();for(let U=0;U<vt.length;U++){const le=vt[U].camera;if(le){let zt=f[le];zt||(zt=new Qc,f[le]=zt);const Ut=d.getCameraImage(le);zt.sourceTexture=Ut}}}}for(let vt=0;vt<T.length;vt++){const Ft=A[vt],bt=T[vt];Ft!==null&&bt!==void 0&&bt.update(Ft,et,l||o)}oe&&oe(j,et),et.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:et}),g=null}const ee=new dh;ee.setAnimationLoop(he),this.setAnimationLoop=function(j){oe=j},this.dispose=function(){}}}const pi=new bn,Cg=new ue;function Pg(s,t){function e(p,f){p.matrixAutoUpdate===!0&&p.updateMatrix(),f.value.copy(p.matrix)}function n(p,f){f.color.getRGB(p.fogColor.value,$c(s)),f.isFog?(p.fogNear.value=f.near,p.fogFar.value=f.far):f.isFogExp2&&(p.fogDensity.value=f.density)}function i(p,f,b,v,x){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(p,f):f.isMeshToonMaterial?(r(p,f),d(p,f)):f.isMeshPhongMaterial?(r(p,f),h(p,f)):f.isMeshStandardMaterial?(r(p,f),u(p,f),f.isMeshPhysicalMaterial&&m(p,f,x)):f.isMeshMatcapMaterial?(r(p,f),g(p,f)):f.isMeshDepthMaterial?r(p,f):f.isMeshDistanceMaterial?(r(p,f),_(p,f)):f.isMeshNormalMaterial?r(p,f):f.isLineBasicMaterial?(o(p,f),f.isLineDashedMaterial&&a(p,f)):f.isPointsMaterial?c(p,f,b,v):f.isSpriteMaterial?l(p,f):f.isShadowMaterial?(p.color.value.copy(f.color),p.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(p,f){p.opacity.value=f.opacity,f.color&&p.diffuse.value.copy(f.color),f.emissive&&p.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(p.map.value=f.map,e(f.map,p.mapTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,e(f.alphaMap,p.alphaMapTransform)),f.bumpMap&&(p.bumpMap.value=f.bumpMap,e(f.bumpMap,p.bumpMapTransform),p.bumpScale.value=f.bumpScale,f.side===tn&&(p.bumpScale.value*=-1)),f.normalMap&&(p.normalMap.value=f.normalMap,e(f.normalMap,p.normalMapTransform),p.normalScale.value.copy(f.normalScale),f.side===tn&&p.normalScale.value.negate()),f.displacementMap&&(p.displacementMap.value=f.displacementMap,e(f.displacementMap,p.displacementMapTransform),p.displacementScale.value=f.displacementScale,p.displacementBias.value=f.displacementBias),f.emissiveMap&&(p.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,p.emissiveMapTransform)),f.specularMap&&(p.specularMap.value=f.specularMap,e(f.specularMap,p.specularMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest);const b=t.get(f),v=b.envMap,x=b.envMapRotation;v&&(p.envMap.value=v,pi.copy(x),pi.x*=-1,pi.y*=-1,pi.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(pi.y*=-1,pi.z*=-1),p.envMapRotation.value.setFromMatrix4(Cg.makeRotationFromEuler(pi)),p.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=f.reflectivity,p.ior.value=f.ior,p.refractionRatio.value=f.refractionRatio),f.lightMap&&(p.lightMap.value=f.lightMap,p.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,p.lightMapTransform)),f.aoMap&&(p.aoMap.value=f.aoMap,p.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,p.aoMapTransform))}function o(p,f){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,f.map&&(p.map.value=f.map,e(f.map,p.mapTransform))}function a(p,f){p.dashSize.value=f.dashSize,p.totalSize.value=f.dashSize+f.gapSize,p.scale.value=f.scale}function c(p,f,b,v){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.size.value=f.size*b,p.scale.value=v*.5,f.map&&(p.map.value=f.map,e(f.map,p.uvTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,e(f.alphaMap,p.alphaMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest)}function l(p,f){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.rotation.value=f.rotation,f.map&&(p.map.value=f.map,e(f.map,p.mapTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,e(f.alphaMap,p.alphaMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest)}function h(p,f){p.specular.value.copy(f.specular),p.shininess.value=Math.max(f.shininess,1e-4)}function d(p,f){f.gradientMap&&(p.gradientMap.value=f.gradientMap)}function u(p,f){p.metalness.value=f.metalness,f.metalnessMap&&(p.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,p.metalnessMapTransform)),p.roughness.value=f.roughness,f.roughnessMap&&(p.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,p.roughnessMapTransform)),f.envMap&&(p.envMapIntensity.value=f.envMapIntensity)}function m(p,f,b){p.ior.value=f.ior,f.sheen>0&&(p.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),p.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(p.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,p.sheenColorMapTransform)),f.sheenRoughnessMap&&(p.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,p.sheenRoughnessMapTransform))),f.clearcoat>0&&(p.clearcoat.value=f.clearcoat,p.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(p.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,p.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(p.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===tn&&p.clearcoatNormalScale.value.negate())),f.dispersion>0&&(p.dispersion.value=f.dispersion),f.iridescence>0&&(p.iridescence.value=f.iridescence,p.iridescenceIOR.value=f.iridescenceIOR,p.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(p.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,p.iridescenceMapTransform)),f.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),f.transmission>0&&(p.transmission.value=f.transmission,p.transmissionSamplerMap.value=b.texture,p.transmissionSamplerSize.value.set(b.width,b.height),f.transmissionMap&&(p.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,p.transmissionMapTransform)),p.thickness.value=f.thickness,f.thicknessMap&&(p.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=f.attenuationDistance,p.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(p.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(p.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=f.specularIntensity,p.specularColor.value.copy(f.specularColor),f.specularColorMap&&(p.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,p.specularColorMapTransform)),f.specularIntensityMap&&(p.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,f){f.matcap&&(p.matcap.value=f.matcap)}function _(p,f){const b=t.get(f).light;p.referencePosition.value.setFromMatrixPosition(b.matrixWorld),p.nearDistance.value=b.shadow.camera.near,p.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Lg(s,t,e,n){let i={},r={},o=[];const a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function c(b,v){const x=v.program;n.uniformBlockBinding(b,x)}function l(b,v){let x=i[b.id];x===void 0&&(g(b),x=h(b),i[b.id]=x,b.addEventListener("dispose",p));const T=v.program;n.updateUBOMapping(b,T);const A=t.render.frame;r[b.id]!==A&&(u(b),r[b.id]=A)}function h(b){const v=d();b.__bindingPointIndex=v;const x=s.createBuffer(),T=b.__size,A=b.usage;return s.bindBuffer(s.UNIFORM_BUFFER,x),s.bufferData(s.UNIFORM_BUFFER,T,A),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,v,x),x}function d(){for(let b=0;b<a;b++)if(o.indexOf(b)===-1)return o.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(b){const v=i[b.id],x=b.uniforms,T=b.__cache;s.bindBuffer(s.UNIFORM_BUFFER,v);for(let A=0,C=x.length;A<C;A++){const R=Array.isArray(x[A])?x[A]:[x[A]];for(let S=0,M=R.length;S<M;S++){const P=R[S];if(m(P,A,S,T)===!0){const D=P.__offset,V=Array.isArray(P.value)?P.value:[P.value];let G=0;for(let W=0;W<V.length;W++){const K=V[W],tt=_(K);typeof K=="number"||typeof K=="boolean"?(P.__data[0]=K,s.bufferSubData(s.UNIFORM_BUFFER,D+G,P.__data)):K.isMatrix3?(P.__data[0]=K.elements[0],P.__data[1]=K.elements[1],P.__data[2]=K.elements[2],P.__data[3]=0,P.__data[4]=K.elements[3],P.__data[5]=K.elements[4],P.__data[6]=K.elements[5],P.__data[7]=0,P.__data[8]=K.elements[6],P.__data[9]=K.elements[7],P.__data[10]=K.elements[8],P.__data[11]=0):(K.toArray(P.__data,G),G+=tt.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,D,P.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function m(b,v,x,T){const A=b.value,C=v+"_"+x;if(T[C]===void 0)return typeof A=="number"||typeof A=="boolean"?T[C]=A:T[C]=A.clone(),!0;{const R=T[C];if(typeof A=="number"||typeof A=="boolean"){if(R!==A)return T[C]=A,!0}else if(R.equals(A)===!1)return R.copy(A),!0}return!1}function g(b){const v=b.uniforms;let x=0;const T=16;for(let C=0,R=v.length;C<R;C++){const S=Array.isArray(v[C])?v[C]:[v[C]];for(let M=0,P=S.length;M<P;M++){const D=S[M],V=Array.isArray(D.value)?D.value:[D.value];for(let G=0,W=V.length;G<W;G++){const K=V[G],tt=_(K),Y=x%T,ot=Y%tt.boundary,_t=Y+ot;x+=ot,_t!==0&&T-_t<tt.storage&&(x+=T-_t),D.__data=new Float32Array(tt.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=x,x+=tt.storage}}}const A=x%T;return A>0&&(x+=T-A),b.__size=x,b.__cache={},this}function _(b){const v={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(v.boundary=4,v.storage=4):b.isVector2?(v.boundary=8,v.storage=8):b.isVector3||b.isColor?(v.boundary=16,v.storage=12):b.isVector4?(v.boundary=16,v.storage=16):b.isMatrix3?(v.boundary=48,v.storage=48):b.isMatrix4?(v.boundary=64,v.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),v}function p(b){const v=b.target;v.removeEventListener("dispose",p);const x=o.indexOf(v.__bindingPointIndex);o.splice(x,1),s.deleteBuffer(i[v.id]),delete i[v.id],delete r[v.id]}function f(){for(const b in i)s.deleteBuffer(i[b]);o=[],i={},r={}}return{bind:c,update:l,dispose:f}}class gh{constructor(t={}){const{canvas:e=Dd(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=o;const g=new Uint32Array(4),_=new Int32Array(4);let p=null,f=null;const b=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ii,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const x=this;let T=!1;this._outputColorSpace=Ge;let A=0,C=0,R=null,S=-1,M=null;const P=new _e,D=new _e;let V=null;const G=new It(0);let W=0,K=e.width,tt=e.height,Y=1,ot=null,_t=null;const Rt=new _e(0,0,K,tt),Ht=new _e(0,0,K,tt);let oe=!1;const he=new Vo;let ee=!1,j=!1;const et=new ue,vt=new N,Ft=new _e,bt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let jt=!1;function Le(){return R===null?Y:1}let U=n;function le(E,O){return e.getContext(E,O)}try{const E={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Ao}`),e.addEventListener("webglcontextlost",ct,!1),e.addEventListener("webglcontextrestored",Mt,!1),e.addEventListener("webglcontextcreationerror",it,!1),U===null){const O="webgl2";if(U=le(O,E),U===null)throw le(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let zt,Ut,wt,fe,Et,Gt,L,H,w,y,I,z,Z,$,nt,J,lt,xt,rt,gt,kt,Ct,pt,Wt;function k(){zt=new G0(U),zt.init(),Ct=new wg(U,zt),Ut=new N0(U,zt,t,Ct),wt=new Sg(U,zt),Ut.reversedDepthBuffer&&u&&wt.buffers.depth.setReversed(!0),fe=new X0(U),Et=new cg,Gt=new bg(U,zt,wt,Et,Ut,Ct,fe),L=new k0(x),H=new H0(x),w=new Ku(U),pt=new I0(U,w),y=new V0(U,w,fe,pt),I=new $0(U,y,w,fe),rt=new q0(U,Ut,Gt),J=new F0(Et),z=new lg(x,L,H,zt,Ut,pt,J),Z=new Pg(x,Et),$=new dg,nt=new _g(zt),xt=new D0(x,L,H,wt,I,m,c),lt=new yg(x,I,Ut),Wt=new Lg(U,fe,Ut,wt),gt=new U0(U,zt,fe),kt=new W0(U,zt,fe),fe.programs=z.programs,x.capabilities=Ut,x.extensions=zt,x.properties=Et,x.renderLists=$,x.shadowMap=lt,x.state=wt,x.info=fe}k();const at=new Rg(x,U);this.xr=at,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){const E=zt.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=zt.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return Y},this.setPixelRatio=function(E){E!==void 0&&(Y=E,this.setSize(K,tt,!1))},this.getSize=function(E){return E.set(K,tt)},this.setSize=function(E,O,X=!0){if(at.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}K=E,tt=O,e.width=Math.floor(E*Y),e.height=Math.floor(O*Y),X===!0&&(e.style.width=E+"px",e.style.height=O+"px"),this.setViewport(0,0,E,O)},this.getDrawingBufferSize=function(E){return E.set(K*Y,tt*Y).floor()},this.setDrawingBufferSize=function(E,O,X){K=E,tt=O,Y=X,e.width=Math.floor(E*X),e.height=Math.floor(O*X),this.setViewport(0,0,E,O)},this.getCurrentViewport=function(E){return E.copy(P)},this.getViewport=function(E){return E.copy(Rt)},this.setViewport=function(E,O,X,q){E.isVector4?Rt.set(E.x,E.y,E.z,E.w):Rt.set(E,O,X,q),wt.viewport(P.copy(Rt).multiplyScalar(Y).round())},this.getScissor=function(E){return E.copy(Ht)},this.setScissor=function(E,O,X,q){E.isVector4?Ht.set(E.x,E.y,E.z,E.w):Ht.set(E,O,X,q),wt.scissor(D.copy(Ht).multiplyScalar(Y).round())},this.getScissorTest=function(){return oe},this.setScissorTest=function(E){wt.setScissorTest(oe=E)},this.setOpaqueSort=function(E){ot=E},this.setTransparentSort=function(E){_t=E},this.getClearColor=function(E){return E.copy(xt.getClearColor())},this.setClearColor=function(){xt.setClearColor(...arguments)},this.getClearAlpha=function(){return xt.getClearAlpha()},this.setClearAlpha=function(){xt.setClearAlpha(...arguments)},this.clear=function(E=!0,O=!0,X=!0){let q=0;if(E){let B=!1;if(R!==null){const st=R.texture.format;B=st===Fo||st===No||st===Uo}if(B){const st=R.texture.type,mt=st===Dn||st===Ei||st===ks||st===Os||st===Lo||st===Do,Tt=xt.getClearColor(),yt=xt.getClearAlpha(),Nt=Tt.r,Ot=Tt.g,Lt=Tt.b;mt?(g[0]=Nt,g[1]=Ot,g[2]=Lt,g[3]=yt,U.clearBufferuiv(U.COLOR,0,g)):(_[0]=Nt,_[1]=Ot,_[2]=Lt,_[3]=yt,U.clearBufferiv(U.COLOR,0,_))}else q|=U.COLOR_BUFFER_BIT}O&&(q|=U.DEPTH_BUFFER_BIT),X&&(q|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ct,!1),e.removeEventListener("webglcontextrestored",Mt,!1),e.removeEventListener("webglcontextcreationerror",it,!1),xt.dispose(),$.dispose(),nt.dispose(),Et.dispose(),L.dispose(),H.dispose(),I.dispose(),pt.dispose(),Wt.dispose(),z.dispose(),at.dispose(),at.removeEventListener("sessionstart",wn),at.removeEventListener("sessionend",nl),oi.stop()};function ct(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function Mt(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;const E=fe.autoReset,O=lt.enabled,X=lt.autoUpdate,q=lt.needsUpdate,B=lt.type;k(),fe.autoReset=E,lt.enabled=O,lt.autoUpdate=X,lt.needsUpdate=q,lt.type=B}function it(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Q(E){const O=E.target;O.removeEventListener("dispose",Q),At(O)}function At(E){Vt(E),Et.remove(E)}function Vt(E){const O=Et.get(E).programs;O!==void 0&&(O.forEach(function(X){z.releaseProgram(X)}),E.isShaderMaterial&&z.releaseShaderCache(E))}this.renderBufferDirect=function(E,O,X,q,B,st){O===null&&(O=bt);const mt=B.isMesh&&B.matrixWorld.determinant()<0,Tt=Eh(E,O,X,q,B);wt.setMaterial(q,mt);let yt=X.index,Nt=1;if(q.wireframe===!0){if(yt=y.getWireframeAttribute(X),yt===void 0)return;Nt=2}const Ot=X.drawRange,Lt=X.attributes.position;let Qt=Ot.start*Nt,pe=(Ot.start+Ot.count)*Nt;st!==null&&(Qt=Math.max(Qt,st.start*Nt),pe=Math.min(pe,(st.start+st.count)*Nt)),yt!==null?(Qt=Math.max(Qt,0),pe=Math.min(pe,yt.count)):Lt!=null&&(Qt=Math.max(Qt,0),pe=Math.min(pe,Lt.count));const Re=pe-Qt;if(Re<0||Re===1/0)return;pt.setup(B,q,Tt,X,yt);let be,xe=gt;if(yt!==null&&(be=w.get(yt),xe=kt,xe.setIndex(be)),B.isMesh)q.wireframe===!0?(wt.setLineWidth(q.wireframeLinewidth*Le()),xe.setMode(U.LINES)):xe.setMode(U.TRIANGLES);else if(B.isLine){let Dt=q.linewidth;Dt===void 0&&(Dt=1),wt.setLineWidth(Dt*Le()),B.isLineSegments?xe.setMode(U.LINES):B.isLineLoop?xe.setMode(U.LINE_LOOP):xe.setMode(U.LINE_STRIP)}else B.isPoints?xe.setMode(U.POINTS):B.isSprite&&xe.setMode(U.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)Gs("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),xe.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if(zt.get("WEBGL_multi_draw"))xe.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{const Dt=B._multiDrawStarts,Ee=B._multiDrawCounts,re=B._multiDrawCount,rn=yt?w.get(yt).bytesPerElement:1,Ci=Et.get(q).currentProgram.getUniforms();for(let an=0;an<re;an++)Ci.setValue(U,"_gl_DrawID",an),xe.render(Dt[an]/rn,Ee[an])}else if(B.isInstancedMesh)xe.renderInstances(Qt,Re,B.count);else if(X.isInstancedBufferGeometry){const Dt=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Ee=Math.min(X.instanceCount,Dt);xe.renderInstances(Qt,Re,Ee)}else xe.render(Qt,Re)};function Se(E,O,X){E.transparent===!0&&E.side===Ve&&E.forceSinglePass===!1?(E.side=tn,E.needsUpdate=!0,Ks(E,O,X),E.side=Xn,E.needsUpdate=!0,Ks(E,O,X),E.side=Ve):Ks(E,O,X)}this.compile=function(E,O,X=null){X===null&&(X=E),f=nt.get(X),f.init(O),v.push(f),X.traverseVisible(function(B){B.isLight&&B.layers.test(O.layers)&&(f.pushLight(B),B.castShadow&&f.pushShadow(B))}),E!==X&&E.traverseVisible(function(B){B.isLight&&B.layers.test(O.layers)&&(f.pushLight(B),B.castShadow&&f.pushShadow(B))}),f.setupLights();const q=new Set;return E.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;const st=B.material;if(st)if(Array.isArray(st))for(let mt=0;mt<st.length;mt++){const Tt=st[mt];Se(Tt,X,B),q.add(Tt)}else Se(st,X,B),q.add(st)}),f=v.pop(),q},this.compileAsync=function(E,O,X=null){const q=this.compile(E,O,X);return new Promise(B=>{function st(){if(q.forEach(function(mt){Et.get(mt).currentProgram.isReady()&&q.delete(mt)}),q.size===0){B(E);return}setTimeout(st,10)}zt.get("KHR_parallel_shader_compile")!==null?st():setTimeout(st,10)})};let ce=null;function Nn(E){ce&&ce(E)}function wn(){oi.stop()}function nl(){oi.start()}const oi=new dh;oi.setAnimationLoop(Nn),typeof self<"u"&&oi.setContext(self),this.setAnimationLoop=function(E){ce=E,at.setAnimationLoop(E),E===null?oi.stop():oi.start()},at.addEventListener("sessionstart",wn),at.addEventListener("sessionend",nl),this.render=function(E,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),at.enabled===!0&&at.isPresenting===!0&&(at.cameraAutoUpdate===!0&&at.updateCamera(O),O=at.getCamera()),E.isScene===!0&&E.onBeforeRender(x,E,O,R),f=nt.get(E,v.length),f.init(O),v.push(f),et.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),he.setFromProjectionMatrix(et,Rn,O.reversedDepth),j=this.localClippingEnabled,ee=J.init(this.clippingPlanes,j),p=$.get(E,b.length),p.init(),b.push(p),at.enabled===!0&&at.isPresenting===!0){const st=x.xr.getDepthSensingMesh();st!==null&&Xr(st,O,-1/0,x.sortObjects)}Xr(E,O,0,x.sortObjects),p.finish(),x.sortObjects===!0&&p.sort(ot,_t),jt=at.enabled===!1||at.isPresenting===!1||at.hasDepthSensing()===!1,jt&&xt.addToRenderList(p,E),this.info.render.frame++,ee===!0&&J.beginShadows();const X=f.state.shadowsArray;lt.render(X,E,O),ee===!0&&J.endShadows(),this.info.autoReset===!0&&this.info.reset();const q=p.opaque,B=p.transmissive;if(f.setupLights(),O.isArrayCamera){const st=O.cameras;if(B.length>0)for(let mt=0,Tt=st.length;mt<Tt;mt++){const yt=st[mt];sl(q,B,E,yt)}jt&&xt.render(E);for(let mt=0,Tt=st.length;mt<Tt;mt++){const yt=st[mt];il(p,E,yt,yt.viewport)}}else B.length>0&&sl(q,B,E,O),jt&&xt.render(E),il(p,E,O);R!==null&&C===0&&(Gt.updateMultisampleRenderTarget(R),Gt.updateRenderTargetMipmap(R)),E.isScene===!0&&E.onAfterRender(x,E,O),pt.resetDefaultState(),S=-1,M=null,v.pop(),v.length>0?(f=v[v.length-1],ee===!0&&J.setGlobalState(x.clippingPlanes,f.state.camera)):f=null,b.pop(),b.length>0?p=b[b.length-1]:p=null};function Xr(E,O,X,q){if(E.visible===!1)return;if(E.layers.test(O.layers)){if(E.isGroup)X=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(O);else if(E.isLight)f.pushLight(E),E.castShadow&&f.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||he.intersectsSprite(E)){q&&Ft.setFromMatrixPosition(E.matrixWorld).applyMatrix4(et);const mt=I.update(E),Tt=E.material;Tt.visible&&p.push(E,mt,Tt,X,Ft.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||he.intersectsObject(E))){const mt=I.update(E),Tt=E.material;if(q&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Ft.copy(E.boundingSphere.center)):(mt.boundingSphere===null&&mt.computeBoundingSphere(),Ft.copy(mt.boundingSphere.center)),Ft.applyMatrix4(E.matrixWorld).applyMatrix4(et)),Array.isArray(Tt)){const yt=mt.groups;for(let Nt=0,Ot=yt.length;Nt<Ot;Nt++){const Lt=yt[Nt],Qt=Tt[Lt.materialIndex];Qt&&Qt.visible&&p.push(E,mt,Qt,X,Ft.z,Lt)}}else Tt.visible&&p.push(E,mt,Tt,X,Ft.z,null)}}const st=E.children;for(let mt=0,Tt=st.length;mt<Tt;mt++)Xr(st[mt],O,X,q)}function il(E,O,X,q){const B=E.opaque,st=E.transmissive,mt=E.transparent;f.setupLightsView(X),ee===!0&&J.setGlobalState(x.clippingPlanes,X),q&&wt.viewport(P.copy(q)),B.length>0&&Zs(B,O,X),st.length>0&&Zs(st,O,X),mt.length>0&&Zs(mt,O,X),wt.buffers.depth.setTest(!0),wt.buffers.depth.setMask(!0),wt.buffers.color.setMask(!0),wt.setPolygonOffset(!1)}function sl(E,O,X,q){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[q.id]===void 0&&(f.state.transmissionRenderTarget[q.id]=new Ti(1,1,{generateMipmaps:!0,type:zt.has("EXT_color_buffer_half_float")||zt.has("EXT_color_buffer_float")?qs:Dn,minFilter:Mi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ae.workingColorSpace}));const st=f.state.transmissionRenderTarget[q.id],mt=q.viewport||P;st.setSize(mt.z*x.transmissionResolutionScale,mt.w*x.transmissionResolutionScale);const Tt=x.getRenderTarget(),yt=x.getActiveCubeFace(),Nt=x.getActiveMipmapLevel();x.setRenderTarget(st),x.getClearColor(G),W=x.getClearAlpha(),W<1&&x.setClearColor(16777215,.5),x.clear(),jt&&xt.render(X);const Ot=x.toneMapping;x.toneMapping=ii;const Lt=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),f.setupLightsView(q),ee===!0&&J.setGlobalState(x.clippingPlanes,q),Zs(E,X,q),Gt.updateMultisampleRenderTarget(st),Gt.updateRenderTargetMipmap(st),zt.has("WEBGL_multisampled_render_to_texture")===!1){let Qt=!1;for(let pe=0,Re=O.length;pe<Re;pe++){const be=O[pe],xe=be.object,Dt=be.geometry,Ee=be.material,re=be.group;if(Ee.side===Ve&&xe.layers.test(q.layers)){const rn=Ee.side;Ee.side=tn,Ee.needsUpdate=!0,rl(xe,X,q,Dt,Ee,re),Ee.side=rn,Ee.needsUpdate=!0,Qt=!0}}Qt===!0&&(Gt.updateMultisampleRenderTarget(st),Gt.updateRenderTargetMipmap(st))}x.setRenderTarget(Tt,yt,Nt),x.setClearColor(G,W),Lt!==void 0&&(q.viewport=Lt),x.toneMapping=Ot}function Zs(E,O,X){const q=O.isScene===!0?O.overrideMaterial:null;for(let B=0,st=E.length;B<st;B++){const mt=E[B],Tt=mt.object,yt=mt.geometry,Nt=mt.group;let Ot=mt.material;Ot.allowOverride===!0&&q!==null&&(Ot=q),Tt.layers.test(X.layers)&&rl(Tt,O,X,yt,Ot,Nt)}}function rl(E,O,X,q,B,st){E.onBeforeRender(x,O,X,q,B,st),E.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),B.onBeforeRender(x,O,X,q,E,st),B.transparent===!0&&B.side===Ve&&B.forceSinglePass===!1?(B.side=tn,B.needsUpdate=!0,x.renderBufferDirect(X,O,q,B,E,st),B.side=Xn,B.needsUpdate=!0,x.renderBufferDirect(X,O,q,B,E,st),B.side=Ve):x.renderBufferDirect(X,O,q,B,E,st),E.onAfterRender(x,O,X,q,B,st)}function Ks(E,O,X){O.isScene!==!0&&(O=bt);const q=Et.get(E),B=f.state.lights,st=f.state.shadowsArray,mt=B.state.version,Tt=z.getParameters(E,B.state,st,O,X),yt=z.getProgramCacheKey(Tt);let Nt=q.programs;q.environment=E.isMeshStandardMaterial?O.environment:null,q.fog=O.fog,q.envMap=(E.isMeshStandardMaterial?H:L).get(E.envMap||q.environment),q.envMapRotation=q.environment!==null&&E.envMap===null?O.environmentRotation:E.envMapRotation,Nt===void 0&&(E.addEventListener("dispose",Q),Nt=new Map,q.programs=Nt);let Ot=Nt.get(yt);if(Ot!==void 0){if(q.currentProgram===Ot&&q.lightsStateVersion===mt)return ol(E,Tt),Ot}else Tt.uniforms=z.getUniforms(E),E.onBeforeCompile(Tt,x),Ot=z.acquireProgram(Tt,yt),Nt.set(yt,Ot),q.uniforms=Tt.uniforms;const Lt=q.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Lt.clippingPlanes=J.uniform),ol(E,Tt),q.needsLights=Ah(E),q.lightsStateVersion=mt,q.needsLights&&(Lt.ambientLightColor.value=B.state.ambient,Lt.lightProbe.value=B.state.probe,Lt.directionalLights.value=B.state.directional,Lt.directionalLightShadows.value=B.state.directionalShadow,Lt.spotLights.value=B.state.spot,Lt.spotLightShadows.value=B.state.spotShadow,Lt.rectAreaLights.value=B.state.rectArea,Lt.ltc_1.value=B.state.rectAreaLTC1,Lt.ltc_2.value=B.state.rectAreaLTC2,Lt.pointLights.value=B.state.point,Lt.pointLightShadows.value=B.state.pointShadow,Lt.hemisphereLights.value=B.state.hemi,Lt.directionalShadowMap.value=B.state.directionalShadowMap,Lt.directionalShadowMatrix.value=B.state.directionalShadowMatrix,Lt.spotShadowMap.value=B.state.spotShadowMap,Lt.spotLightMatrix.value=B.state.spotLightMatrix,Lt.spotLightMap.value=B.state.spotLightMap,Lt.pointShadowMap.value=B.state.pointShadowMap,Lt.pointShadowMatrix.value=B.state.pointShadowMatrix),q.currentProgram=Ot,q.uniformsList=null,Ot}function al(E){if(E.uniformsList===null){const O=E.currentProgram.getUniforms();E.uniformsList=Dr.seqWithValue(O.seq,E.uniforms)}return E.uniformsList}function ol(E,O){const X=Et.get(E);X.outputColorSpace=O.outputColorSpace,X.batching=O.batching,X.batchingColor=O.batchingColor,X.instancing=O.instancing,X.instancingColor=O.instancingColor,X.instancingMorph=O.instancingMorph,X.skinning=O.skinning,X.morphTargets=O.morphTargets,X.morphNormals=O.morphNormals,X.morphColors=O.morphColors,X.morphTargetsCount=O.morphTargetsCount,X.numClippingPlanes=O.numClippingPlanes,X.numIntersection=O.numClipIntersection,X.vertexAlphas=O.vertexAlphas,X.vertexTangents=O.vertexTangents,X.toneMapping=O.toneMapping}function Eh(E,O,X,q,B){O.isScene!==!0&&(O=bt),Gt.resetTextureUnits();const st=O.fog,mt=q.isMeshStandardMaterial?O.environment:null,Tt=R===null?x.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:as,yt=(q.isMeshStandardMaterial?H:L).get(q.envMap||mt),Nt=q.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,Ot=!!X.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Lt=!!X.morphAttributes.position,Qt=!!X.morphAttributes.normal,pe=!!X.morphAttributes.color;let Re=ii;q.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(Re=x.toneMapping);const be=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,xe=be!==void 0?be.length:0,Dt=Et.get(q),Ee=f.state.lights;if(ee===!0&&(j===!0||E!==M)){const Ye=E===M&&q.id===S;J.setState(q,E,Ye)}let re=!1;q.version===Dt.__version?(Dt.needsLights&&Dt.lightsStateVersion!==Ee.state.version||Dt.outputColorSpace!==Tt||B.isBatchedMesh&&Dt.batching===!1||!B.isBatchedMesh&&Dt.batching===!0||B.isBatchedMesh&&Dt.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&Dt.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&Dt.instancing===!1||!B.isInstancedMesh&&Dt.instancing===!0||B.isSkinnedMesh&&Dt.skinning===!1||!B.isSkinnedMesh&&Dt.skinning===!0||B.isInstancedMesh&&Dt.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&Dt.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&Dt.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&Dt.instancingMorph===!1&&B.morphTexture!==null||Dt.envMap!==yt||q.fog===!0&&Dt.fog!==st||Dt.numClippingPlanes!==void 0&&(Dt.numClippingPlanes!==J.numPlanes||Dt.numIntersection!==J.numIntersection)||Dt.vertexAlphas!==Nt||Dt.vertexTangents!==Ot||Dt.morphTargets!==Lt||Dt.morphNormals!==Qt||Dt.morphColors!==pe||Dt.toneMapping!==Re||Dt.morphTargetsCount!==xe)&&(re=!0):(re=!0,Dt.__version=q.version);let rn=Dt.currentProgram;re===!0&&(rn=Ks(q,O,B));let Ci=!1,an=!1,fs=!1;const Te=rn.getUniforms(),hn=Dt.uniforms;if(wt.useProgram(rn.program)&&(Ci=!0,an=!0,fs=!0),q.id!==S&&(S=q.id,an=!0),Ci||M!==E){wt.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),Te.setValue(U,"projectionMatrix",E.projectionMatrix),Te.setValue(U,"viewMatrix",E.matrixWorldInverse);const en=Te.map.cameraPosition;en!==void 0&&en.setValue(U,vt.setFromMatrixPosition(E.matrixWorld)),Ut.logarithmicDepthBuffer&&Te.setValue(U,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&Te.setValue(U,"isOrthographic",E.isOrthographicCamera===!0),M!==E&&(M=E,an=!0,fs=!0)}if(B.isSkinnedMesh){Te.setOptional(U,B,"bindMatrix"),Te.setOptional(U,B,"bindMatrixInverse");const Ye=B.skeleton;Ye&&(Ye.boneTexture===null&&Ye.computeBoneTexture(),Te.setValue(U,"boneTexture",Ye.boneTexture,Gt))}B.isBatchedMesh&&(Te.setOptional(U,B,"batchingTexture"),Te.setValue(U,"batchingTexture",B._matricesTexture,Gt),Te.setOptional(U,B,"batchingIdTexture"),Te.setValue(U,"batchingIdTexture",B._indirectTexture,Gt),Te.setOptional(U,B,"batchingColorTexture"),B._colorsTexture!==null&&Te.setValue(U,"batchingColorTexture",B._colorsTexture,Gt));const dn=X.morphAttributes;if((dn.position!==void 0||dn.normal!==void 0||dn.color!==void 0)&&rt.update(B,X,rn),(an||Dt.receiveShadow!==B.receiveShadow)&&(Dt.receiveShadow=B.receiveShadow,Te.setValue(U,"receiveShadow",B.receiveShadow)),q.isMeshGouraudMaterial&&q.envMap!==null&&(hn.envMap.value=yt,hn.flipEnvMap.value=yt.isCubeTexture&&yt.isRenderTargetTexture===!1?-1:1),q.isMeshStandardMaterial&&q.envMap===null&&O.environment!==null&&(hn.envMapIntensity.value=O.environmentIntensity),an&&(Te.setValue(U,"toneMappingExposure",x.toneMappingExposure),Dt.needsLights&&Th(hn,fs),st&&q.fog===!0&&Z.refreshFogUniforms(hn,st),Z.refreshMaterialUniforms(hn,q,Y,tt,f.state.transmissionRenderTarget[E.id]),Dr.upload(U,al(Dt),hn,Gt)),q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(Dr.upload(U,al(Dt),hn,Gt),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&Te.setValue(U,"center",B.center),Te.setValue(U,"modelViewMatrix",B.modelViewMatrix),Te.setValue(U,"normalMatrix",B.normalMatrix),Te.setValue(U,"modelMatrix",B.matrixWorld),q.isShaderMaterial||q.isRawShaderMaterial){const Ye=q.uniformsGroups;for(let en=0,qr=Ye.length;en<qr;en++){const li=Ye[en];Wt.update(li,rn),Wt.bind(li,rn)}}return rn}function Th(E,O){E.ambientLightColor.needsUpdate=O,E.lightProbe.needsUpdate=O,E.directionalLights.needsUpdate=O,E.directionalLightShadows.needsUpdate=O,E.pointLights.needsUpdate=O,E.pointLightShadows.needsUpdate=O,E.spotLights.needsUpdate=O,E.spotLightShadows.needsUpdate=O,E.rectAreaLights.needsUpdate=O,E.hemisphereLights.needsUpdate=O}function Ah(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(E,O,X){const q=Et.get(E);q.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),Et.get(E.texture).__webglTexture=O,Et.get(E.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:X,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,O){const X=Et.get(E);X.__webglFramebuffer=O,X.__useDefaultFramebuffer=O===void 0};const Rh=U.createFramebuffer();this.setRenderTarget=function(E,O=0,X=0){R=E,A=O,C=X;let q=!0,B=null,st=!1,mt=!1;if(E){const yt=Et.get(E);if(yt.__useDefaultFramebuffer!==void 0)wt.bindFramebuffer(U.FRAMEBUFFER,null),q=!1;else if(yt.__webglFramebuffer===void 0)Gt.setupRenderTarget(E);else if(yt.__hasExternalTextures)Gt.rebindTextures(E,Et.get(E.texture).__webglTexture,Et.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const Lt=E.depthTexture;if(yt.__boundDepthTexture!==Lt){if(Lt!==null&&Et.has(Lt)&&(E.width!==Lt.image.width||E.height!==Lt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Gt.setupDepthRenderbuffer(E)}}const Nt=E.texture;(Nt.isData3DTexture||Nt.isDataArrayTexture||Nt.isCompressedArrayTexture)&&(mt=!0);const Ot=Et.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Ot[O])?B=Ot[O][X]:B=Ot[O],st=!0):E.samples>0&&Gt.useMultisampledRTT(E)===!1?B=Et.get(E).__webglMultisampledFramebuffer:Array.isArray(Ot)?B=Ot[X]:B=Ot,P.copy(E.viewport),D.copy(E.scissor),V=E.scissorTest}else P.copy(Rt).multiplyScalar(Y).floor(),D.copy(Ht).multiplyScalar(Y).floor(),V=oe;if(X!==0&&(B=Rh),wt.bindFramebuffer(U.FRAMEBUFFER,B)&&q&&wt.drawBuffers(E,B),wt.viewport(P),wt.scissor(D),wt.setScissorTest(V),st){const yt=Et.get(E.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+O,yt.__webglTexture,X)}else if(mt){const yt=O;for(let Nt=0;Nt<E.textures.length;Nt++){const Ot=Et.get(E.textures[Nt]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+Nt,Ot.__webglTexture,X,yt)}}else if(E!==null&&X!==0){const yt=Et.get(E.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,yt.__webglTexture,X)}S=-1},this.readRenderTargetPixels=function(E,O,X,q,B,st,mt,Tt=0){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let yt=Et.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&mt!==void 0&&(yt=yt[mt]),yt){wt.bindFramebuffer(U.FRAMEBUFFER,yt);try{const Nt=E.textures[Tt],Ot=Nt.format,Lt=Nt.type;if(!Ut.textureFormatReadable(Ot)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ut.textureTypeReadable(Lt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=E.width-q&&X>=0&&X<=E.height-B&&(E.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Tt),U.readPixels(O,X,q,B,Ct.convert(Ot),Ct.convert(Lt),st))}finally{const Nt=R!==null?Et.get(R).__webglFramebuffer:null;wt.bindFramebuffer(U.FRAMEBUFFER,Nt)}}},this.readRenderTargetPixelsAsync=async function(E,O,X,q,B,st,mt,Tt=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let yt=Et.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&mt!==void 0&&(yt=yt[mt]),yt)if(O>=0&&O<=E.width-q&&X>=0&&X<=E.height-B){wt.bindFramebuffer(U.FRAMEBUFFER,yt);const Nt=E.textures[Tt],Ot=Nt.format,Lt=Nt.type;if(!Ut.textureFormatReadable(Ot))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ut.textureTypeReadable(Lt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Qt=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,Qt),U.bufferData(U.PIXEL_PACK_BUFFER,st.byteLength,U.STREAM_READ),E.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Tt),U.readPixels(O,X,q,B,Ct.convert(Ot),Ct.convert(Lt),0);const pe=R!==null?Et.get(R).__webglFramebuffer:null;wt.bindFramebuffer(U.FRAMEBUFFER,pe);const Re=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Id(U,Re,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,Qt),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,st),U.deleteBuffer(Qt),U.deleteSync(Re),st}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,O=null,X=0){const q=Math.pow(2,-X),B=Math.floor(E.image.width*q),st=Math.floor(E.image.height*q),mt=O!==null?O.x:0,Tt=O!==null?O.y:0;Gt.setTexture2D(E,0),U.copyTexSubImage2D(U.TEXTURE_2D,X,0,0,mt,Tt,B,st),wt.unbindTexture()};const Ch=U.createFramebuffer(),Ph=U.createFramebuffer();this.copyTextureToTexture=function(E,O,X=null,q=null,B=0,st=null){st===null&&(B!==0?(Gs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),st=B,B=0):st=0);let mt,Tt,yt,Nt,Ot,Lt,Qt,pe,Re;const be=E.isCompressedTexture?E.mipmaps[st]:E.image;if(X!==null)mt=X.max.x-X.min.x,Tt=X.max.y-X.min.y,yt=X.isBox3?X.max.z-X.min.z:1,Nt=X.min.x,Ot=X.min.y,Lt=X.isBox3?X.min.z:0;else{const dn=Math.pow(2,-B);mt=Math.floor(be.width*dn),Tt=Math.floor(be.height*dn),E.isDataArrayTexture?yt=be.depth:E.isData3DTexture?yt=Math.floor(be.depth*dn):yt=1,Nt=0,Ot=0,Lt=0}q!==null?(Qt=q.x,pe=q.y,Re=q.z):(Qt=0,pe=0,Re=0);const xe=Ct.convert(O.format),Dt=Ct.convert(O.type);let Ee;O.isData3DTexture?(Gt.setTexture3D(O,0),Ee=U.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(Gt.setTexture2DArray(O,0),Ee=U.TEXTURE_2D_ARRAY):(Gt.setTexture2D(O,0),Ee=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,O.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,O.unpackAlignment);const re=U.getParameter(U.UNPACK_ROW_LENGTH),rn=U.getParameter(U.UNPACK_IMAGE_HEIGHT),Ci=U.getParameter(U.UNPACK_SKIP_PIXELS),an=U.getParameter(U.UNPACK_SKIP_ROWS),fs=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,be.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,be.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Nt),U.pixelStorei(U.UNPACK_SKIP_ROWS,Ot),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Lt);const Te=E.isDataArrayTexture||E.isData3DTexture,hn=O.isDataArrayTexture||O.isData3DTexture;if(E.isDepthTexture){const dn=Et.get(E),Ye=Et.get(O),en=Et.get(dn.__renderTarget),qr=Et.get(Ye.__renderTarget);wt.bindFramebuffer(U.READ_FRAMEBUFFER,en.__webglFramebuffer),wt.bindFramebuffer(U.DRAW_FRAMEBUFFER,qr.__webglFramebuffer);for(let li=0;li<yt;li++)Te&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Et.get(E).__webglTexture,B,Lt+li),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Et.get(O).__webglTexture,st,Re+li)),U.blitFramebuffer(Nt,Ot,mt,Tt,Qt,pe,mt,Tt,U.DEPTH_BUFFER_BIT,U.NEAREST);wt.bindFramebuffer(U.READ_FRAMEBUFFER,null),wt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(B!==0||E.isRenderTargetTexture||Et.has(E)){const dn=Et.get(E),Ye=Et.get(O);wt.bindFramebuffer(U.READ_FRAMEBUFFER,Ch),wt.bindFramebuffer(U.DRAW_FRAMEBUFFER,Ph);for(let en=0;en<yt;en++)Te?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,dn.__webglTexture,B,Lt+en):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,dn.__webglTexture,B),hn?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ye.__webglTexture,st,Re+en):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Ye.__webglTexture,st),B!==0?U.blitFramebuffer(Nt,Ot,mt,Tt,Qt,pe,mt,Tt,U.COLOR_BUFFER_BIT,U.NEAREST):hn?U.copyTexSubImage3D(Ee,st,Qt,pe,Re+en,Nt,Ot,mt,Tt):U.copyTexSubImage2D(Ee,st,Qt,pe,Nt,Ot,mt,Tt);wt.bindFramebuffer(U.READ_FRAMEBUFFER,null),wt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else hn?E.isDataTexture||E.isData3DTexture?U.texSubImage3D(Ee,st,Qt,pe,Re,mt,Tt,yt,xe,Dt,be.data):O.isCompressedArrayTexture?U.compressedTexSubImage3D(Ee,st,Qt,pe,Re,mt,Tt,yt,xe,be.data):U.texSubImage3D(Ee,st,Qt,pe,Re,mt,Tt,yt,xe,Dt,be):E.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,st,Qt,pe,mt,Tt,xe,Dt,be.data):E.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,st,Qt,pe,be.width,be.height,xe,be.data):U.texSubImage2D(U.TEXTURE_2D,st,Qt,pe,mt,Tt,xe,Dt,be);U.pixelStorei(U.UNPACK_ROW_LENGTH,re),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,rn),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Ci),U.pixelStorei(U.UNPACK_SKIP_ROWS,an),U.pixelStorei(U.UNPACK_SKIP_IMAGES,fs),st===0&&O.generateMipmaps&&U.generateMipmap(Ee),wt.unbindTexture()},this.initRenderTarget=function(E){Et.get(E).__webglFramebuffer===void 0&&Gt.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Gt.setTextureCube(E,0):E.isData3DTexture?Gt.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Gt.setTexture2DArray(E,0):Gt.setTexture2D(E,0),wt.unbindTexture()},this.resetState=function(){A=0,C=0,R=null,wt.reset(),pt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Rn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=ae._getDrawingBufferColorSpace(t),e.unpackColorSpace=ae._getUnpackColorSpace()}}const Jt={minX:-23.5,maxX:23.5,minZ:-62,maxZ:62,towerZ:{outer:27,inner:39},coreZ:51},ie=s=>1.6*Math.sin(s*.075),ws=s=>s===0?1:0,_h={Marksman:{icon:"bow",label:"Marksman"},Fighter:{icon:"sword",label:"Fighter"},Mage:{icon:"staff",label:"Mage"},Tank:{icon:"shield",label:"Tank"},Assassin:{icon:"axes",label:"Assassin"},Support:{icon:"heart",label:"Support"}},Wr=[{id:"liora",name:"Liora",title:"Dawnlight Archer",role:"Marksman",difficulty:2,specialty:"Long-range burst / Siege",tagline:"Her arrows carry the first light of dawn — and the last thing her enemies ever see.",lore:"Raised in the Sky Citadel, Liora traded courtly life for the frontier, guarding the realm with a bow forged from a fallen star.",basicType:"physical",look:{skin:"#f6c9a8",hair:"#f7d36d",hairHi:"#fff1b5",primary:"#f6f0e2",secondary:"#2f5ccf",accent:"#ffd36b",dark:"#1d2c52",metal:"#efc66d",eye:"#2a83d8",glow:"#79e8ff",cape:"#2e5bd1"},base:{hp:640,hpLv:96,mp:380,mpLv:40,attack:64,attackLv:8.2,power:0,powerLv:0,armor:22,armorLv:3.2,mr:24,mrLv:2.6,attackSpeed:1.08,attackSpeedLv:.022,range:8.4,moveSpeed:7,mpRegen:2.4},rating:{damage:5,defense:2,mobility:4,difficulty:2},skills:[{name:"Piercing Radiance",icon:"arrowRight",desc:"Fires a lance of dawnlight that pierces through enemies in a line.",type:"line",cd:5.5,mana:45,range:11.5,speed:30,radius:.85,pierce:5,dmgType:"physical",base:85,growth:16,ad:.85,color:"#ffe08a",sfx:"shot"},{name:"Starlight Volley",icon:"bow",desc:"Looses a fan of five starlight arrows that slow enemies hit.",type:"fan",count:5,spread:.62,cd:7.5,mana:55,range:8.8,speed:26,radius:.65,pierce:1,dmgType:"physical",base:44,growth:8,ad:.42,slow:.22,slowDur:1.2,color:"#7de3ff",sfx:"shot"},{name:"Celestial Barrage",icon:"star",desc:"Calls down a storm of starlight arrows on a wide area for 2.3s.",type:"aoe",cd:42,mana:120,range:12,radius:5.2,delay:.55,duration:2.3,interval:.38,ticks:6,dmgType:"physical",base:66,growth:14,ad:.5,color:"#ffd86b",sfx:"barrage"}]},{id:"kael",name:"Kael",title:"Obsidian Blade",role:"Fighter",difficulty:2,specialty:"Dive / Sustained damage",tagline:"The edge of his blade is matched only by the fire in his oath.",lore:"A disgraced captain of the Iron Legion, Kael wanders the lane seeking worthy opponents and redemption in equal measure.",basicType:"physical",look:{skin:"#e9b48f",hair:"#1c1b24",hairHi:"#3b3448",primary:"#2b2d3a",secondary:"#b23434",accent:"#ffb35a",dark:"#15161f",metal:"#d9a84f",eye:"#ff8c42",glow:"#ff6a3c",cape:"#b52d2d"},base:{hp:780,hpLv:118,mp:340,mpLv:36,attack:68,attackLv:9,power:0,powerLv:0,armor:32,armorLv:4.2,mr:28,mrLv:3.2,attackSpeed:.95,attackSpeedLv:.02,range:2.5,moveSpeed:7.5,mpRegen:2.1},rating:{damage:4,defense:3,mobility:3,difficulty:2},skills:[{name:"Crescent Charge",icon:"arrowRight",desc:"Dashes forward, carving everything in his path and gaining a shield.",type:"dash",cd:7,mana:40,range:6.8,dist:6.8,speed:31,width:1.7,dmgType:"physical",base:80,growth:16,ad:.7,shieldBase:60,shieldGrowth:20,shieldAd:.35,color:"#ff7a52",sfx:"dash"},{name:"Blade Cyclone",icon:"axes",desc:"Spins his obsidian blade in a deadly circle, slowing nearby enemies.",type:"nova",cd:8,mana:50,radius:4.2,dmgType:"physical",base:72,growth:14,ad:.62,slow:.28,slowDur:1.5,color:"#ffb057",sfx:"whirl"},{name:"Heaven Splitter",icon:"boom",desc:"Leaps toward a target area and cleaves it, stunning enemies hit.",type:"aoe",cd:48,mana:110,range:8.5,radius:4.8,delay:.5,dmgType:"physical",base:210,growth:46,ad:1,stun:1.05,color:"#ff5a3c",sfx:"quake"}]},{id:"lyra",name:"Lyra",title:"Arcane Bloom",role:"Mage",difficulty:3,specialty:"Area control / Burst",tagline:"Every star she plucks from the heavens becomes a spell of impossible beauty.",lore:"Prodigy of the Astral Academy, Lyra keeps a fragment of a dying nebula in her staff and a far brighter spark in her heart.",basicType:"magic",look:{skin:"#f1c3ad",hair:"#b78be8",hairHi:"#e0c4ff",primary:"#5a3f9e",secondary:"#2a1f5e",accent:"#ff8fe1",dark:"#1d1642",metal:"#f0cc7a",eye:"#c15cff",glow:"#d58bff",cape:"#7b52d6"},base:{hp:600,hpLv:88,mp:460,mpLv:50,attack:50,attackLv:6,power:34,powerLv:8,armor:20,armorLv:3,mr:28,mrLv:3,attackSpeed:.86,attackSpeedLv:.018,range:7.2,moveSpeed:7.1,mpRegen:3},rating:{damage:5,defense:1,mobility:3,difficulty:3},skills:[{name:"Astral Spark",icon:"star",desc:"Hurls a crackling star that bursts on impact.",type:"line",cd:5.5,mana:50,range:10,speed:27,radius:.9,pierce:0,explodeRadius:2.1,dmgType:"magic",base:90,growth:20,ap:1,color:"#c08bff",sfx:"magic"},{name:"Gravity Well",icon:"target",desc:"Opens a well that drags enemies inward, slowing and damaging them.",type:"aoe",cd:10,mana:60,range:9.5,radius:4,delay:.35,duration:2.1,interval:.38,ticks:6,dmgType:"magic",base:30,growth:7,ap:.24,slow:.35,slowDur:.6,pull:1.5,color:"#9f6cff",sfx:"void"},{name:"Eclipse Meteor",icon:"boom",desc:"Summons a falling star after a brief delay, stunning all it strikes.",type:"aoe",cd:46,mana:130,range:12.5,radius:5.4,delay:1.05,dmgType:"magic",base:250,growth:60,ap:1.2,stun:1,color:"#ff7be5",sfx:"meteor"}]},{id:"thorne",name:"Thorne",title:"Iron Warden",role:"Tank",difficulty:1,specialty:"Crowd control / Frontline",tagline:"Behind his aegis, there is nothing to fear.",lore:"The last warden of the Sunken Gate, Thorne has held the line against a thousand sieges without ever taking a single step back.",basicType:"physical",look:{skin:"#d7a27f",hair:"#d9dee6",hairHi:"#ffffff",primary:"#4d6470",secondary:"#1e9c97",accent:"#ffd36b",dark:"#1a2b33",metal:"#aebbc4",eye:"#53e0d0",glow:"#6ffff0",cape:"#157f82"},base:{hp:940,hpLv:150,mp:360,mpLv:38,attack:56,attackLv:7.2,power:0,powerLv:0,armor:42,armorLv:5,mr:36,mrLv:4,attackSpeed:.8,attackSpeedLv:.018,range:2.6,moveSpeed:7,mpRegen:2.2},rating:{damage:2,defense:5,mobility:2,difficulty:1},skills:[{name:"Bulwark Charge",icon:"shield",desc:"Charges with his aegis, stunning the first enemies he crashes into.",type:"dash",cd:9,mana:45,range:6.2,dist:6.2,speed:27,width:2,dmgType:"magic",base:62,growth:12,ad:.5,stun:.8,shieldBase:100,shieldGrowth:34,shieldHpPct:.05,color:"#54e0d0",sfx:"dash"},{name:"Aegis Pulse",icon:"shield",desc:"Releases a shockwave of iron light, slowing foes and shielding himself.",type:"nova",cd:10,mana:55,radius:4.2,dmgType:"magic",base:48,growth:9,ad:.35,slow:.32,slowDur:1.6,shieldBase:120,shieldGrowth:36,shieldHpPct:.05,shieldAd:.2,color:"#6ff7e6",sfx:"pulse"},{name:"Titan's Wrath",icon:"boom",desc:"Slams the earth after a short wind-up, stunning everyone nearby.",type:"aoe",cd:50,mana:120,range:0,radius:5.6,delay:.55,dmgType:"magic",base:175,growth:38,ad:.8,stun:1.3,color:"#ffe08a",sfx:"quake"}]},{id:"nyx",name:"Nyx",title:"Shadow Fang",role:"Assassin",difficulty:3,specialty:"Burst / Execution",tagline:"You will not hear the blade. You will only feel the silence.",lore:"A phantom of the Umbral Court, Nyx slips between shadows to collect debts that are always paid in full.",basicType:"physical",look:{skin:"#b9a7c9",hair:"#231b35",hairHi:"#5b3a8c",primary:"#2a2140",secondary:"#6f2a8f",accent:"#ff5fb8",dark:"#120e1e",metal:"#9aa0b8",eye:"#ff4fa3",glow:"#ff4fa3",cape:"#3b1c5c"},base:{hp:660,hpLv:102,mp:340,mpLv:36,attack:74,attackLv:9.6,power:0,powerLv:0,armor:25,armorLv:3.4,mr:24,mrLv:2.8,attackSpeed:1.22,attackSpeedLv:.025,range:2.45,moveSpeed:7.9,mpRegen:2.2},rating:{damage:5,defense:2,mobility:4,difficulty:3},skills:[{name:"Shadow Step",icon:"arrowRight",desc:"Blinks through the shadows, cutting every enemy along her path.",type:"dash",cd:5.5,mana:35,range:7.4,dist:7.4,speed:43,width:1.5,dmgType:"physical",base:90,growth:19,ad:.8,color:"#ff69c7",sfx:"blink"},{name:"Fan of Knives",icon:"axes",desc:"Throws a fan of shadow daggers that slow enemies hit.",type:"fan",count:5,spread:.8,cd:6.5,mana:45,range:7.6,speed:31,radius:.6,pierce:1,dmgType:"physical",base:44,growth:9,ad:.4,slow:.22,slowDur:1,color:"#d17bff",sfx:"blades"},{name:"Death Blossom",icon:"boom",desc:"Unleashes a storm of blades that deals bonus damage to wounded foes.",type:"nova",cd:38,mana:100,radius:4.7,dmgType:"physical",base:165,growth:35,ad:.9,execute:.25,slow:.3,slowDur:1.5,color:"#ff4fa3",sfx:"blades"}]},{id:"seraphine",name:"Seraphine",title:"Celestial Muse",role:"Support",difficulty:2,specialty:"Healing / Teamfight",tagline:"Hope is a song — and she knows every word.",lore:"A wandering songstress blessed by the dawn, Seraphine mends wounds with her hymns and turns the tide with a single radiant verse.",basicType:"magic",look:{skin:"#f8d2bd",hair:"#ff9ebf",hairHi:"#ffd4e4",primary:"#fff5f2",secondary:"#e3648f",accent:"#ffd98a",dark:"#3b2647",metal:"#f6d27c",eye:"#ff6f9f",glow:"#ffe6a3",cape:"#ffd5e2"},base:{hp:690,hpLv:105,mp:450,mpLv:48,attack:48,attackLv:5.8,power:28,powerLv:6.8,armor:24,armorLv:3.4,mr:30,mrLv:3.4,attackSpeed:.9,attackSpeedLv:.018,range:6.9,moveSpeed:7.2,mpRegen:3.1},rating:{damage:3,defense:3,mobility:3,difficulty:2},skills:[{name:"Radiant Chord",icon:"star",desc:"Sings a piercing note of light that strikes every enemy in its path.",type:"line",cd:5.5,mana:45,range:9.5,speed:25,radius:.95,pierce:2,dmgType:"magic",base:74,growth:15,ap:.62,color:"#ffe28f",sfx:"chime"},{name:"Guiding Light",icon:"heart",desc:"Heals herself and nearby allies, granting a shield and a burst of speed.",type:"heal",cd:10,mana:60,radius:6.2,healBase:85,healGrowth:20,healAp:.65,healHpPct:.03,shieldBase:45,shieldGrowth:14,shieldAp:.3,speedBoost:.28,speedBoostDur:2,color:"#8fffe4",sfx:"heal"},{name:"Seraphic Hymn",icon:"wing",desc:"Calls down a hymn of judgement that stuns enemies and heals allies in the area.",type:"aoe",cd:55,mana:130,range:10,radius:6,delay:.75,dmgType:"magic",base:155,growth:33,ap:.8,stun:1,allyHealBase:110,allyHealGrowth:24,healAp:.5,color:"#ffe9a8",sfx:"hymn"}]}],ri=Object.fromEntries(Wr.map(s=>[s.id,s])),xh=[{id:"swift_boots",name:"Swift Boots",icon:"wing",cost:420,color:"#6fe3ff",stats:{moveSpeedPct:.08,attackSpeed:.1},desc:"+8% Move Speed · +10% Attack Speed"},{id:"bloodlust_axe",name:"Bloodlust Axe",icon:"axes",cost:640,color:"#ff6a5a",stats:{attack:34,lifesteal:.08},desc:"+34 Attack · +8% Lifesteal"},{id:"arcane_staff",name:"Arcane Staff",icon:"staff",cost:650,color:"#b58bff",stats:{power:55,cdr:.1},desc:"+55 Magic Power · +10% Cooldown Reduction"},{id:"ogre_armor",name:"Ogre Armor",icon:"shield",cost:620,color:"#7fd3a1",stats:{maxHp:320,armor:32},desc:"+320 Health · +32 Physical Defense"},{id:"oracle_cloak",name:"Oracle Cloak",icon:"heart",cost:600,color:"#ff9fc9",stats:{maxHp:240,mr:32},desc:"+240 Health · +32 Magic Defense"},{id:"wind_chaser",name:"Wind Chaser",icon:"bow",cost:720,color:"#ffe08a",stats:{attack:16,attackSpeed:.22,moveSpeedPct:.05},desc:"+16 Attack · +22% Attack Speed · +5% Move Speed"},{id:"crystal_tome",name:"Crystal Tome",icon:"book",cost:820,color:"#7cb8ff",stats:{power:85,cdr:.1,maxMp:150},desc:"+85 Magic Power · +10% CDR · +150 Mana"},{id:"titan_plate",name:"Titan Plate",icon:"shield",cost:840,color:"#a9c7ff",stats:{maxHp:620,armor:26},desc:"+620 Health · +26 Physical Defense"},{id:"vampire_scythe",name:"Vampire Scythe",icon:"axes",cost:800,color:"#ff77a8",stats:{attack:46,lifesteal:.14},desc:"+46 Attack · +14% Lifesteal"},{id:"immortal_blade",name:"Immortal Blade",icon:"sword",cost:980,color:"#ffd36b",stats:{attack:65,armor:18},desc:"+65 Attack · +18 Physical Defense"}],yc=Object.fromEntries(xh.map(s=>[s.id,s])),Dg=[{name:"Kael",rank:"Mythic · IV",hero:"kael",status:"In lobby"},{name:"LunaVale",rank:"Legend · II",hero:"lyra",status:"In match"},{name:"IronWard",rank:"Mythic · V",hero:"thorne",status:"In lobby"}],Qi=["Last-hitting minions grants bonus gold. Every coin counts!","Your Ultimate unlocks at level 4. Save it for the right moment.","Towers prioritize minions. Push with your wave before diving.","Red buff increases damage; blue buff grants cooldown reduction and mana.","Buy items any time from the Shop — power up before the next fight.","Hold Tab to inspect the scoreboard and enemy items.","Don't fight alone under an enemy tower. Wait for your minions."],He={name:"Regen",cd:45,duration:4,healPct:.28,speedBoost:.18};function Ra(s,t){return t===2?s>=4?Math.min(3,1+Math.floor((s-4)/4)):0:Math.min(5,1+Math.floor(Math.max(0,s-(t===0?1:2))/2))}function Ca(s){return 100+(s-1)*35}function Ig(s){return Math.min(21,5.5+s*1.05)}const Mc={coin:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5.5"/><path d="M12 8.2v7.6M9.7 10.2h4.6M9.7 13.8h4.6"/>',gem:'<path d="M6 4h12l4 5.5L12 21 2 9.5 6 4Z"/><path d="M2 9.5h20M9 4l-2 5.5L12 21l5-11.5L15 4"/>',ticket:'<path d="M3 8a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v1.6a2.4 2.4 0 0 0 0 4.8V16a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-1.6a2.4 2.4 0 0 0 0-4.8V8Z"/><path d="M14 6v12" stroke-dasharray="2 3"/>',plus:'<path d="M12 5v14M5 12h14"/>',gear:'<circle cx="12" cy="12" r="3.2"/><path d="M19.4 15a1.7 1.7 0 0 0 .34 1.87l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.7 1.7 0 0 0-1.87-.34 1.7 1.7 0 0 0-1.03 1.56V21a2 2 0 1 1-4 0v-.09A1.7 1.7 0 0 0 8.9 19.3a1.7 1.7 0 0 0-1.87.34l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.7 1.7 0 0 0 4.7 15a1.7 1.7 0 0 0-1.56-1.03H3a2 2 0 1 1 0-4h.09A1.7 1.7 0 0 0 4.7 8.9a1.7 1.7 0 0 0-.34-1.87l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.7 1.7 0 0 0 9 4.6a1.7 1.7 0 0 0 1.03-1.56V3a2 2 0 1 1 4 0v.09A1.7 1.7 0 0 0 15 4.7a1.7 1.7 0 0 0 1.87-.34l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.7 1.7 0 0 0 19.4 9v.01a1.7 1.7 0 0 0 1.56 1.02H21a2 2 0 1 1 0 4h-.09a1.7 1.7 0 0 0-1.51 1Z"/>',sound:'<path d="M11 5 6 9H3v6h3l5 4V5Z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13"/>',mute:'<path d="M11 5 6 9H3v6h3l5 4V5Z"/><path d="m16 9 5 6M21 9l-5 6"/>',shop:'<path d="M4 9h16l-1.2 11H5.2L4 9Z"/><path d="M8 9V7a4 4 0 0 1 8 0v2"/><path d="M9 13h6"/>',calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/><path d="m9 15 2 2 4-4"/>',users:'<circle cx="9" cy="8" r="3.4"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><path d="M16 5.2a3.3 3.3 0 0 1 0 6.4M17.5 14.2A5.6 5.6 0 0 1 21.5 20"/>',book:'<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16H6.5A2.5 2.5 0 0 0 4 21.5v-16Z"/><path d="M4 19a2.5 2.5 0 0 1 2.5-2.5H20"/><path d="M8 7.5h8M8 11h5"/>',chest:'<path d="M3 10a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3v9H3v-9Z"/><path d="M3 10h18M10 13h4v3h-4z"/><path d="M5 7V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v2"/>',sword:'<path d="M14.5 4H20v5.5L9.5 20 4 14.5 14.5 4Z"/><path d="m6 12 6 6M4 20l3-3M13 7l4 4"/>',shield:'<path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6l-8-3Z"/><path d="m9 12 2.2 2.2L15.5 10"/>',bow:'<path d="M5 19C15 19 19 15 19 5"/><path d="M5 19 19 5"/><path d="m15 5 4 0 0 4"/><path d="m5 15 4 4"/>',staff:'<path d="M5 21 15 9"/><circle cx="17" cy="7" r="3"/><path d="M17 1v1.5M23 7h-1.5M21.2 2.8l-1 1M12.8 2.8l1 1"/>',star:'<path d="m12 2.5 2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.1 1.2-6.5L2.5 9.4l6.6-.9 2.9-6Z"/>',fire:'<path d="M12 22c4 0 7-2.8 7-6.8 0-3.2-2-5.6-4.2-7.4-.4 1.4-1.3 2.5-2.6 3.2.2-3.4-1.2-7-4.2-9 .2 3.4-3 5.8-3 10.2C5 19 8 22 12 22Z"/><path d="M12 18.5c1.6 0 2.7-1.1 2.7-2.6 0-1.3-.9-2.2-1.7-3-.1.8-.7 1.3-1.3 1.7-.6.4-.9.9-.9 1.6 0 1.3.8 2.3 1.2 2.3Z"/>',bolt:'<path d="M13 2 4.5 13.5H11L9.5 22 19 10h-6.5L13 2Z"/>',heart:'<path d="M12 20.5S3 15 3 8.8A4.8 4.8 0 0 1 12 6a4.8 4.8 0 0 1 9 2.8c0 6.2-9 11.7-9 11.7Z"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/>',skull:'<path d="M5 11a7 7 0 1 1 14 0c0 2.2-1 3.6-2.4 4.7V19a2 2 0 0 1-2 2h-5.2a2 2 0 0 1-2-2v-3.3C6 14.6 5 13.2 5 11Z"/><circle cx="9.2" cy="11.2" r="1.5"/><circle cx="14.8" cy="11.2" r="1.5"/><path d="M10.5 17.5v2M13.5 17.5v2"/>',flag:'<path d="M5 21V4M5 4h12l-2 4 2 4H5"/>',arrowRight:'<path d="M5 12h14M13 6l6 6-6 6"/>',arrowLeft:'<path d="M19 12H5M11 6l-6 6 6 6"/>',pause:'<path d="M8 5v14M16 5v14"/>',play:'<path d="M7 4.5 20 12 7 19.5v-15Z"/>',bag:'<path d="M5 8h14l1.5 12h-17L5 8Z"/><path d="M8.5 8V6a3.5 3.5 0 0 1 7 0v2"/>',crown:'<path d="m3 8 4.5 4L12 4l4.5 8L21 8l-2 11H5L3 8Z"/><path d="M5 19h14"/>',mail:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',check:'<path d="m4.5 12.5 5 5 10-11"/>',lock:'<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/><circle cx="12" cy="15.5" r="1.4"/>',heal:'<path d="M9 3h6v6h6v6h-6v6H9v-6H3V9h6V3Z"/>',target:'<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3"/><path d="M12 1.5v4M12 18.5v4M1.5 12h4M18.5 12h4"/>',map:'<path d="m3 6 6-2 6 2 6-2v14l-6 2-6-2-6 2V6Z"/><path d="M9 4v14M15 6v14"/>',revive:'<path d="M20 11A8 8 0 1 0 5.2 16.7"/><path d="M20 4v7h-7"/><path d="M12 8v8M8 12h8"/>',gem2:'<path d="m12 2 7 6-7 14L5 8l7-6Z"/><path d="M5 8h14M12 2v20"/>',wing:'<path d="M3 19C5 10 11 5 21 4c-2 4-4 6-7 8 2 0 4-.5 6-1-2 3.5-5 5.5-9 6.5-2.5.6-5 .3-8 .5Z"/>',axes:'<path d="M4 20 14 10M14 20 4 10"/><path d="M11 7c1.8-2.2 5-3 8-2l-2 5-5 1M13 17c1.8 2.2 5 3 8 2l-2-5-5-1"/>',boom:'<path d="m12 2 1.8 6.2L20 6l-3.4 5.2L22 14l-6.2 1.8L18 21l-6-3.4L7 21l2.2-5.2L3 14l5.4-2.8L5 6l6.2 2.2L12 2Z"/>'};function fn(s,t=""){const e=Mc[s]||Mc.star,n=["star","fire","bolt","heart","crown","play","gem2"].includes(s);return`<svg class="ic ${t}" viewBox="0 0 24 24" fill="${n?"currentColor":"none"}" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${e}</svg>`}function Sc(){return`<svg class="crest-svg" viewBox="0 0 120 110" aria-hidden="true">
    <defs>
      <linearGradient id="cg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff3c4"/><stop offset=".45" stop-color="#f2c45b"/><stop offset="1" stop-color="#9c6a1d"/></linearGradient>
      <linearGradient id="cb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7fe8ff"/><stop offset="1" stop-color="#1e6bff"/></linearGradient>
    </defs>
    <path d="M60 4 108 20v34c0 27-19 43-48 52C31 97 12 81 12 54V20L60 4Z" fill="#071524" stroke="url(#cg)" stroke-width="3.5"/>
    <path d="M60 14 98 27v27c0 21-14 34-38 42-24-8-38-21-38-42V27L60 14Z" fill="none" stroke="#f2c45b" stroke-opacity=".4" stroke-width="1.4"/>
    <path d="M60 26 75 48 64 48 60 82 56 48 45 48 60 26Z" fill="url(#cb)" stroke="#fff4cc" stroke-width="1.6"/>
    <path d="M36 42c8 4 14 4 20 0M84 42c-8 4-14 4-20 0" fill="none" stroke="url(#cg)" stroke-width="3" stroke-linecap="round"/>
    <circle cx="60" cy="20" r="3.2" fill="#ffe7a3"/>
  </svg>`}const bc=new Map;function Un(s,t){let e=bc.get(s);return e||(e=t(),bc.set(s,e)),e}const me=(s=1,t=12,e=8)=>Un(`s${s}_${t}_${e}`,()=>new yn(s,t,e)),Xt=(s,t,e)=>Un(`b${s}_${t}_${e}`,()=>new Pe(s,t,e)),Qe=(s,t,e=6)=>Un(`c${s}_${t}_${e}`,()=>new qo(s,t,4,e)),ne=(s,t,e,n=10)=>Un(`cy${s}_${t}_${e}_${n}`,()=>new Bt(s,t,e,n)),Me=(s,t,e=8)=>Un(`co${s}_${t}_${e}`,()=>new Ue(s,t,e)),te=(s,t,e=6,n=Math.PI*2)=>Un(`t${s}_${t}_${e}_${n.toFixed(2)}`,()=>new nn(s,t,e,24,n)),Ce=s=>Un(`o${s}`,()=>new vn(s,0)),xi=s=>Un(`d${s}`,()=>new Gr(s,0));function St(s,t={}){return new De({color:s,roughness:t.roughness??.62,metalness:t.metalness??.12,emissive:t.emissive??0,emissiveIntensity:t.emissiveIntensity??1,transparent:!!t.transparent,opacity:t.opacity??1,flatShading:!!t.flat,side:t.side??Xn,depthWrite:t.depthWrite??!0})}function we(s,t={}){return new ds({color:s,transparent:t.transparent??!0,opacity:t.opacity??1,blending:t.additive?sn:Si,depthWrite:t.depthWrite??!1,side:t.side??Ve,fog:t.fog??!1})}function F(s,t,e,n=[0,0,0],i=[0,0,0],r=[1,1,1],o=!0){const a=new Yt(t,e);return a.position.set(n[0],n[1],n[2]),a.rotation.set(i[0],i[1],i[2]),typeof r=="number"?a.scale.setScalar(r):a.scale.set(r[0],r[1],r[2]),a.castShadow=o,s.add(a),a}function vi(s){s.traverse?.(t=>{if(t.isMesh||t.isSprite){const e=Array.isArray(t.material)?t.material:[t.material];for(const n of e)n&&!n.userData?.shared&&n.dispose?.()}})}function Qo(s,t={}){const n=(ri[s]||ri.liora).look,i=!!t.lobby,r=new Pt,o=new Pt;r.add(o);const a={skin:St(n.skin,{roughness:.72}),hair:St(n.hair,{roughness:.5}),hairHi:St(n.hairHi,{roughness:.45}),primary:St(n.primary,{roughness:.5,metalness:.12}),secondary:St(n.secondary,{roughness:.55,metalness:.15}),accent:St(n.accent,{roughness:.3,metalness:.6,emissive:n.accent,emissiveIntensity:.18}),metal:St(n.metal,{roughness:.28,metalness:.82}),dark:St(n.dark,{roughness:.5,metalness:.25}),glow:St(n.glow,{roughness:.25,emissive:n.glow,emissiveIntensity:1.8,color:n.glow}),eye:St(n.eye,{roughness:.3,emissive:n.eye,emissiveIntensity:.65,color:n.eye}),cape:St(n.cape,{roughness:.82,side:Ve}),white:St("#fff8ea",{roughness:.55}),black:St("#0d0d15",{roughness:.35})},c=Object.values(a).map(v=>({mat:v,emissive:v.emissive.clone(),intensity:v.emissiveIntensity})),l=new Pt;l.position.set(-.155,.82,0),o.add(l);const h=new Pt;h.position.set(.155,.82,0),o.add(h);for(const[v,x]of[[l,-1],[h,1]])F(v,Qe(.12,.36,7),a.dark,[0,-.28,0],[0,0,0],[1,1,1]),F(v,Xt(.22,.26,.32),a.primary,[0,-.67,.035]),F(v,Xt(.23,.085,.36),a.metal,[0,-.79,.055]),F(v,Xt(.24,.05,.26),a.accent,[0,-.5,.03]),x>0&&F(v,Xt(.1,.22,.06),a.metal,[.1,-.34,.08]);const d=new Pt;d.position.set(0,.82,0),o.add(d),F(d,Qe(.265,.3,9),a.primary,[0,.27,0],[0,0,0],[1.12,1,.8]),F(d,ne(.25,.23,.16,10),a.dark,[0,.03,0],[0,0,0],[1.05,1,.78]),F(d,te(.245,.05,6),a.accent,[0,.1,0],[Math.PI/2,0,0],[1.06,.82,1]),F(d,Xt(.17,.18,.07),a.metal,[0,.32,.22]),F(d,Ce(.09),a.glow,[0,.32,.265]),F(d,ne(.095,.115,.15,8),a.skin,[0,.64,0]);for(const v of[-1,1]){const x=F(d,me(.2,9,7),a.accent,[v*.38,.49,0],[0,0,0],[1.15,.8,1]);v===1&&(x.scale.x*=-1),F(d,Me(.11,.24,6),a.metal,[v*.47,.58,0],[0,0,-v*.45])}const u=new Pt;u.position.set(-.41,.47,0),d.add(u);const m=new Pt;m.position.set(.41,.47,0),d.add(m);for(const v of[u,m])F(v,Qe(.1,.2,7),a.skin,[0,-.17,0]),F(v,Qe(.105,.2,7),a.secondary,[0,-.42,0]),F(v,te(.115,.035,6),a.metal,[0,-.3,0],[Math.PI/2,0,0]),F(v,me(.105,8,6),a.dark,[0,-.6,.01],[0,0,0],[1,1.05,1]);const g=new Pt;g.position.set(0,.8,0),d.add(g),F(g,me(.26,14,10),a.skin,[0,.12,0],[0,0,0],[.96,1.04,.95]);for(const v of[-1,1])F(g,me(.05,8,6),a.eye,[v*.102,.125,.225],[0,0,0],[.85,1.25,.5]),F(g,me(.016,6,5),a.white,[v*.088,.155,.252]),F(g,Xt(.095,.022,.02),a.hair,[v*.105,.215,.23],[0,0,v*.15]);F(g,Xt(.05,.02,.02),St("#b75b63",{roughness:.7}),[0,.01,.245]),F(g,me(.292,14,10),a.hair,[0,.185,-.062],[0,0,0],[1.03,1,1]);for(const[v,x,T]of[[-.15,.35,.85],[.15,-.35,.85],[-.02,.08,1.05],[.07,-.2,.9]])F(g,Me(.105*T,.26,6),a.hair,[v,.285,.205],[.55,0,x]);F(g,me(.09,8,6),a.hairHi,[-.13,.38,.08],[0,0,0],[1.2,.55,1.2]);for(const v of[-1,1])F(g,Qe(.085,.3,6),a.hair,[v*.255,.02,-.01],[.08,0,v*.12]);const _=new Pt;_.position.set(0,.55,-.21),d.add(_),F(_,Xt(.62,.9,.045),a.cape,[0,-.45,0]),F(_,Xt(.66,.06,.06),a.metal,[0,-.02,.01]);const p={rig:o,torso:d,head:g,armL:u,armR:m,legL:l,legR:h,capePivot:_,armBaseL:{x:0,z:.16,y:0},armBaseR:{x:0,z:-.16,y:0},hairTails:[],orbiters:[],wings:null,halo:null,weapon:null},f=p.hairTails;let b="slash";if(s==="liora"){_.visible=!1;const v=a.accent;F(d,ne(.21,.36,.34,9),a.white,[0,-.1,0],[0,0,0],[1.15,1,.9]),F(d,ne(.37,.4,.07,9),v,[0,-.26,0],[0,0,0],[1.15,1,.9]),F(d,Me(.17,.34,4),a.secondary,[0,-.12,.24],[.08,0,0],[1,1,.35]),F(d,Me(.17,.34,4),a.secondary,[0,-.12,-.24],[-.08,0,0],[1,1,.35]),F(d,me(.17,8,6),a.primary,[-.36,.48,0],[0,0,0],[.95,.72,1]),F(d,me(.17,8,6),a.primary,[.36,.48,0],[0,0,0],[.95,.72,1]);for(const A of[-1,1]){const C=new Pt;C.position.set(A*.27,.3,-.1),g.add(C),F(C,me(.13,8,6),a.hairHi,[A*.07,.03,0],[0,0,0],[1,1.1,1]),F(C,te(.105,.032,6),a.accent,[A*.11,.02,0],[Math.PI/2,0,.3*A]);for(let R=0;R<5;R++){const S=.15-R*.012;F(C,me(S,9,7),R<2?a.hair:a.hairHi,[A*(.16+Math.sin(R*.9)*.07),-.2-R*.27,-.02-R*.035],[0,0,0],[.9,1.35,.9])}F(C,Me(.12,.34,6),a.hair,[A*.2,-1.62,-.2],[.1,0,.1*A]),f.push({group:C,baseX:.06,baseZ:A*.12,phase:A*1.3})}F(g,Ce(.07),a.glow,[-.22,.33,.13]);const x=new Pt;x.position.set(0,-.58,.06),u.add(x),F(x,te(.68,.045,7,Math.PI*1.25),a.metal,[0,0,0],[0,0,-Math.PI*.625]),F(x,te(.64,.02,6,Math.PI*1.15),a.glow,[0,0,.02],[0,0,-Math.PI*.575]);const T=St("#e9fbff",{emissive:"#9fefff",emissiveIntensity:1.2,roughness:.2});F(x,ne(.012,.012,1.27,5),T,[-.26,0,0]),F(x,Ce(.11),a.glow,[.68,0,0],[0,0,0],[1,1.4,.6]),p.bow=x,p.bowString=T,p.weapon=x,p.armBaseL={x:i?-1.05:-1.12,z:.34,y:0},p.armBaseR={x:-.18,z:-.3,y:0},b="bow"}if(s==="kael"){for(const[T,A,C,R]of[[-.15,.2,.5,.36],[.02,0,.05,.44],[.16,-.2,-.45,.38],[-.05,.4,.15,.32],[.1,-.4,-.1,.34]])F(g,Me(.115,R,5),a.hair,[T,.42,-.02],[.12,A,C]);F(g,me(.294,12,8),a.hair,[0,.2,-.07],[0,0,0],[1.03,.95,1]),F(d,te(.22,.085,7),a.secondary,[0,.58,.01],[Math.PI/2,0,0],[1.05,.9,1]);const v=new Pt;v.position.set(-.18,.58,-.17),d.add(v),F(v,Xt(.17,.72,.045),a.secondary,[0,-.34,0],[.15,0,.12]),F(v,Xt(.17,.52,.045),a.cape,[.17,-.25,-.03],[.1,0,-.18]),f.push({group:v,baseX:.22,baseZ:.04,phase:.7}),F(_,Xt(.72,.98,.05),a.primary,[0,-.5,0]),F(_,Xt(.75,.08,.07),a.secondary,[0,-.04,0]),F(_,Xt(.08,.9,.06),a.accent,[-.3,-.52,.02]),F(_,Xt(.08,.9,.06),a.accent,[.3,-.52,.02]),F(d,me(.25,8,6),a.dark,[-.42,.5,0],[0,0,0],[1.15,.9,1.1]),F(d,Me(.12,.3,5),a.accent,[-.56,.6,0],[0,0,.85]),F(d,te(.2,.035,6),a.accent,[-.42,.5,0],[0,0,Math.PI/2],[1.1,1,1]);const x=new Pt;x.position.set(0,-.6,.04),m.add(x),F(x,ne(.04,.045,.36,7),a.dark,[0,-.02,0]),F(x,Xt(.46,.085,.11),a.metal,[0,-.22,0]),F(x,Ce(.075),a.glow,[0,-.34,0]),F(x,Xt(.25,1.38,.075),St("#3a3d4c",{roughness:.32,metalness:.7}),[0,-1.02,0],[0,0,0],[1,1,.55]),F(x,Xt(.075,1.42,.1),a.glow,[.085,-1.04,0]),F(x,Me(.125,.32,4),St("#5b6070",{roughness:.3,metalness:.7}),[0,-1.82,0],[0,Math.PI/4,0],[1.1,1,.55]),p.weapon=x,p.armBaseL={x:-.05,z:.22,y:0},p.armBaseR={x:i?-.62:-.25,z:-.26,y:0},i&&(x.rotation.set(-.35,0,.3),p.armBaseR={x:-2.35,z:-.42,y:.15},x.rotation.set(.55,0,.42)),b="sword"}if(s==="lyra"){_.visible=!1;const v=new Pt;v.position.set(0,.36,-.02),v.rotation.x=-.12,g.add(v),F(v,ne(.56,.6,.055,16),a.secondary,[0,.01,0]),F(v,ne(.31,.36,.07,14),a.accent,[0,.06,0]),F(v,Me(.3,.72,12),a.primary,[.1,.42,-.05],[.08,0,-.22]),F(v,te(.19,.025,5),a.glow,[.24,.6,-.1],[.2,0,-.55]),F(v,Ce(.085),a.glow,[-.24,.15,.14]),F(v,Ce(.06),a.glow,[.31,.1,.2]);for(const T of[-1,1]){const A=new Pt;A.position.set(T*.25,.08,-.06),g.add(A);for(let C=0;C<4;C++)F(A,Qe(.09-C*.008,.3,7),C===0?a.hair:a.hairHi,[T*(.04+C*.035),-.16-C*.26,-.05-C*.04],[.1,0,T*.15]);f.push({group:A,baseX:.05,baseZ:T*.06,phase:T*.9})}F(d,ne(.26,.52,.78,12),a.primary,[0,-.36,0],[0,0,0],[1,1,.82]),F(d,ne(.27,.5,.75,12),a.secondary,[0,-.33,.02],[0,0,0],[.82,1,.88]),F(d,te(.36,.035,6),a.accent,[0,-.57,0],[Math.PI/2,0,0],[1.05,.86,1]),F(d,Ce(.12),a.accent,[0,.16,.24]),F(d,Ce(.07),a.glow,[0,.16,.32]);for(const T of[-1,1])F(d,me(.17,8,6),a.accent,[T*.38,.5,0],[0,0,0],[1.05,.8,1]);const x=new Pt;x.position.set(0,-.58,.06),m.add(x),F(x,ne(.036,.044,1.9,7),a.metal,[0,.3,0]),F(x,te(.16,.035,6),a.accent,[0,1.32,0],[0,0,0]),F(x,Ce(.17),a.glow,[0,1.32,0],[0,0,0],[1,1.15,1]),F(x,Me(.09,.22,6),a.accent,[0,1.58,0]),F(x,te(.08,.025,5),a.glow,[0,-.64,0],[Math.PI/2,0,0]),p.weapon=x,p.armBaseL={x:-.2,z:.32,y:.1},p.armBaseR={x:-.45,z:-.28,y:0};for(let T=0;T<3;T++){const A=F(d,Ce(.075+T*.012),T===1?a.accent:a.glow,[.7,.3,0],[0,0,0],[1,1,1],!1);p.orbiters.push({mesh:A,radius:.68+T*.1,speed:.9+T*.25,phase:T*2.1,y:.35+T*.18})}b="staff"}if(s==="thorne"){F(g,me(.3,12,8),a.metal,[0,.25,-.07],[0,0,0],[1.02,.86,1]);for(let T=-1;T<=1;T++)F(g,Me(.085,.26,5),a.hairHi,[T*.12,.42,.06],[.1,0,-T*.25]);F(g,Xt(.5,.12,.14),a.accent,[0,.24,.16]),F(d,Xt(.6,.42,.12),a.primary,[0,.3,.19]),F(d,Xt(.68,.2,.5),a.metal,[0,.46,0]),F(d,te(.32,.055,6),a.accent,[0,.55,0],[.25,0,0],[1.06,.82,1]),F(d,me(.13,8,6),a.glow,[0,.3,.27]);for(const T of[-1,1])F(d,me(.29,9,7),a.metal,[T*.47,.5,0],[0,0,0],[1.15,.86,1.18]),F(d,te(.24,.045,6),a.accent,[T*.5,.48,0],[0,0,Math.PI/2],[1.1,1,1]),F(d,Me(.11,.3,5),a.accent,[T*.62,.66,0],[0,0,-T*.65]),F(d,Xt(.26,.38,.1),a.primary,[T*.27,-.12,.16],[.08,0,T*.08]),F(d,Xt(.26,.4,.1),a.primary,[T*.27,-.12,-.16],[-.08,0,T*.08]),F(d,Xt(.28,.06,.11),a.accent,[T*.28,-.3,.17],[.08,0,T*.08]);F(_,Xt(.86,1.05,.05),a.cape,[0,-.53,0]);const v=new Pt;v.position.set(-.08,-.42,.2),v.rotation.y=-.12,u.add(v),F(v,ne(.64,.64,.11,14),a.metal,[0,0,0],[Math.PI/2,0,0]),F(v,te(.58,.055,7),a.accent,[0,0,.06]),F(v,te(.28,.085,7),a.primary,[0,0,.075]),F(v,Ce(.19),a.glow,[0,0,.1],[0,0,0],[1,1.25,.5]),p.shield=v;const x=new Pt;x.position.set(0,-.6,.04),m.add(x),F(x,ne(.05,.06,1.5,8),a.dark,[0,-.5,0]),F(x,te(.075,.03,5),a.accent,[0,-.18,0],[Math.PI/2,0,0]),F(x,Xt(.62,.42,.44),a.metal,[0,-1.22,0]),F(x,Xt(.68,.12,.5),a.accent,[0,-1.22,0]),F(x,Me(.16,.28,4),a.accent,[0,-1.56,0],[0,Math.PI/4,0],[1.4,1,1]),p.weapon=x,p.armBaseL={x:i?-.75:-.8,z:.38,y:-.1},p.armBaseR={x:-.1,z:-.3,y:0},i&&(p.armBaseR={x:-.35,z:-.4,y:0}),b="maul"}if(s==="nyx"){F(g,me(.34,12,8),a.dark,[0,.23,-.09],[0,0,0],[1.02,1.08,1.02]),F(g,Me(.24,.44,7),a.dark,[.02,.5,-.14],[-.45,0,.05]),F(g,Xt(.38,.17,.12),a.secondary,[0,.005,.205],[.08,0,0]),F(g,Xt(.43,.05,.15),a.accent,[0,.07,.22]);for(const x of[-1,1])F(g,Me(.075,.36,5),a.dark,[x*.3,.26,-.1],[0,0,-x*.55]);F(d,Xt(.42,.3,.08),a.secondary,[0,.27,.2]),F(d,te(.23,.06,6),a.secondary,[0,.57,.01],[Math.PI/2,0,0]);const v=new Pt;v.position.set(.12,.57,-.18),d.add(v),F(v,Xt(.15,.8,.04),a.secondary,[-.12,-.38,0],[.22,0,.2]),F(v,Xt(.13,.6,.04),a.accent,[.1,-.28,-.04],[.15,0,-.28]),f.push({group:v,baseX:.15,baseZ:.04,phase:1.9}),F(_,Xt(.44,.62,.04),a.cape,[0,-.32,0]);for(const x of[-1,1])F(d,me(.19,8,6),a.dark,[x*.4,.5,0],[0,0,0],[1.1,.8,1]);for(const[x,T]of[[u,-1],[m,1]]){const A=new Pt;A.position.set(0,-.6,.03),A.rotation.x=-.35,x.add(A),F(A,ne(.035,.04,.25,6),a.primary,[0,0,0]),F(A,Xt(.2,.055,.07),a.accent,[0,.15,0]),F(A,Me(.085,.6,4),a.metal,[0,.47,.02],[.2,Math.PI/4,0],[1,1,.42]),F(A,Me(.045,.6,4),a.glow,[0,.47,.04],[.2,Math.PI/4,0],[1,1,.5],!1),T===1?p.weapon=A:p.offWeapon=A}p.armBaseL={x:-.32,z:.36,y:.25},p.armBaseR={x:-.32,z:-.36,y:-.25},p.rigBaseY=-.05,b="daggers"}if(s==="seraphine"){_.visible=!1,F(d,ne(.23,.5,.62,12),a.primary,[0,-.27,0],[0,0,0],[1.05,1,.88]),F(d,ne(.4,.62,.3,12),a.secondary,[0,-.46,0],[0,0,0],[1.12,1,.92]),F(d,te(.26,.045,6),a.accent,[0,.06,0],[Math.PI/2,0,0],[1.08,.86,1]);for(let R=0;R<5;R++){const S=R/5*Math.PI*2;F(d,me(.17,8,6),R%2?a.cape:a.white,[Math.sin(S)*.36,-.36,Math.cos(S)*.3],[0,S,0],[1.1,.55,.8])}F(d,Ce(.1),a.glow,[0,.28,.27]);for(const R of[-1,1])F(d,me(.16,8,6),a.accent,[R*.36,.5,0],[0,0,0],[1.2,.65,1]);for(const R of[-1,1]){const S=new Pt;S.position.set(R*.24,.1,-.06),g.add(S);for(let M=0;M<4;M++)F(S,me(.11-M*.01,8,6),M%2?a.hairHi:a.hair,[R*(.05+M*.045),-.14-M*.23,-.06-M*.03],[0,0,0],[.9,1.3,.9]);F(S,Me(.1,.28,6),a.hair,[R*.22,-1.08,-.18]),f.push({group:S,baseX:.05,baseZ:R*.1,phase:R*1.4})}F(g,me(.14,8,6),a.hair,[.23,.37,-.02],[0,0,0],[1,1,1]),F(g,te(.12,.035,6),a.accent,[.26,.37,-.02],[.3,.4,.6]),F(g,Ce(.09),a.glow,[.36,.42,0]);const v=F(g,te(.25,.028,6),a.accent,[0,.58,-.03],[Math.PI/2-.12,0,0],[1,1,1],!1);v.material=St(n.accent,{emissive:n.accent,emissiveIntensity:1.4,metalness:.6,roughness:.25}),c.push({mat:v.material,emissive:v.material.emissive.clone(),intensity:v.material.emissiveIntensity}),p.halo=v;const x=new De({color:"#fff2fa",emissive:"#ffc1e3",emissiveIntensity:.55,roughness:.4,transparent:!0,opacity:.74,side:Ve,depthWrite:!1});c.push({mat:x,emissive:x.emissive.clone(),intensity:x.emissiveIntensity});const T=new sh;T.moveTo(0,0),T.quadraticCurveTo(.55,.42,.95,.15),T.quadraticCurveTo(.75,-.12,.82,-.5),T.quadraticCurveTo(.45,-.38,.3,-.62),T.quadraticCurveTo(.15,-.25,0,0);const A=Un("wingGeo",()=>new Zo(T,10));p.wings=[];for(const R of[-1,1]){const S=new Pt;S.position.set(R*.12,.5,-.23),d.add(S);const M=new Yt(A,x);M.scale.x=R*1.05,M.scale.y=1.15,M.castShadow=!1,S.add(M),p.wings.push({group:S,side:R,baseY:R*.55})}const C=new Pt;C.position.set(0,-.58,.06),m.add(C),F(C,ne(.032,.04,1.8,7),a.white,[0,.3,0]),F(C,te(.09,.03,6),a.accent,[0,-.1,0],[Math.PI/2,0,0]),F(C,te(.18,.032,6),a.accent,[0,1.3,0]),F(C,Ce(.16),a.glow,[0,1.3,0],[0,0,0],[1,1.25,1]),F(C,Me(.11,.25,6),a.secondary,[0,1.57,0]),F(C,Me(.075,.25,6),a.accent,[0,1.07,0],[Math.PI,0,0]),p.weapon=C,p.armBaseL={x:-.15,z:.34,y:.1},p.armBaseR={x:-.45,z:-.26,y:0},b="staff"}return r.userData={heroId:s,parts:p,flashMats:c,flash:0,meleeStyle:b,lobby:i,seed:(s.charCodeAt(0)+s.length*7)%6.28,orbitAngle:0},r}function ts(s,t,e,n={}){const i=s.userData,r=i.parts;if(!r)return;const o=i.seed,a=!!n.moving,c=n.dead||0,l=n.speed||1,h=e+o,d=n.lobby,u=h*(8.2+l*1.4),m=a&&!c?Math.sin(u)*.72:0;r.legL.rotation.x=Ze.lerp(r.legL.rotation.x,m,1-Math.exp(-t*16)),r.legR.rotation.x=Ze.lerp(r.legR.rotation.x,-m,1-Math.exp(-t*16)),r.legL.rotation.z===0&&i.heroId==="nyx"&&(r.legL.rotation.z=.08,r.legR.rotation.z=-.08);const g=r.rigBaseY||0,_=c>.02?0:a?Math.abs(Math.sin(u))*.055:Math.sin(h*2.1)*.02;r.rig.position.y=Ze.lerp(r.rig.position.y,g+_-c*.25,1-Math.exp(-t*14)),r.rig.position.z=Ze.lerp(r.rig.position.z,-c*.3,1-Math.exp(-t*8)),r.rig.rotation.x=Ze.lerp(r.rig.rotation.x,-c*1.42,1-Math.exp(-t*8)),r.torso.rotation.x=(a?.08*Math.min(1,l):.015)*(1-c),r.torso.rotation.y=a?Math.sin(u)*.06:Math.sin(h*1.2)*.025;const p=n.attack>0?Math.sin((1-Math.min(1,n.attack))*Math.PI):0,f=n.cast>0?Math.sin((1-Math.min(1,n.cast))*Math.PI):0,b=r.armBaseL,v=r.armBaseR;let x=a?Math.sin(u)*.42*Math.min(1.2,l):Math.sin(h*1.8)*.035,T=b.x+(d?0:x)+Math.sin(h*1.4+.7)*.03,A=v.x-(d?0:x*.8)+Math.sin(h*1.2)*.03,C=b.z+(d?0:Math.sin(h*1.5)*.03),R=v.z-(d?0:Math.sin(h*1.5+.5)*.03),S=b.y,M=v.y;if(p>0)switch(i.meleeStyle){case"bow":T-=.12*p,A-=1.05*p,M+=.35*p,R-=.35*p;break;case"sword":A=v.x-2.3*p,R=v.z+.55*p,r.torso.rotation.y+=.42*p;break;case"staff":A=v.x-1.15*p,R=v.z+.12*p,T-=.35*p;break;case"maul":A=v.x-2*p,R=v.z+.35*p,r.torso.rotation.y-=.3*p;break;case"daggers":A=v.x-1.65*p,M+=.5*p,T=b.x-1.2*p,S-=.35*p;break}if(f>0)switch(i.meleeStyle){case"bow":T-=.18*f,A-=1.25*f,M+=.45*f,R-=.3*f;break;case"staff":A=v.x-1.7*f,T=b.x-1.1*f,C+=.25*f,R+=.12*f;break;default:A=v.x-(i.meleeStyle==="daggers"?1.9:1.55)*f,T=b.x-1.2*f,C+=.3*f,R+=.25*f}d&&(i.heroId==="liora"&&(T=b.x+Math.sin(h*1.1)*.03,A=v.x+Math.sin(h*1.4)*.04),i.heroId==="nyx"&&(T+=Math.sin(h*1.3)*.05,A+=Math.cos(h*1.2)*.05));const P=1-Math.exp(-t*18);r.armL.rotation.x=Ze.lerp(r.armL.rotation.x,T,P),r.armR.rotation.x=Ze.lerp(r.armR.rotation.x,A,P),r.armL.rotation.z=Ze.lerp(r.armL.rotation.z,C,P),r.armR.rotation.z=Ze.lerp(r.armR.rotation.z,R,P),r.armL.rotation.y=Ze.lerp(r.armL.rotation.y,S,P),r.armR.rotation.y=Ze.lerp(r.armR.rotation.y,M,P),r.head.rotation.y=d?Math.sin(h*.55)*.16-.05:Math.sin(h*.8)*.04,r.head.rotation.x=d?Math.sin(h*.8)*.035:0,r.head.rotation.z=d?.05+Math.sin(h*.7)*.025:0;const D=a?.34:0;r.capePivot.rotation.x=Ze.lerp(r.capePivot.rotation.x,.12+D+Math.sin(h*1.9)*.055,P*.6),r.capePivot.rotation.z=Math.sin(h*1.4+.5)*.04+(a?Math.sin(u*.5)*.05:0);for(const G of r.hairTails)G.group.rotation.x=Ze.lerp(G.group.rotation.x,G.baseX+Math.sin(h*1.5+G.phase)*.06+D*.5,P*.5),G.group.rotation.z=Ze.lerp(G.group.rotation.z,G.baseZ+Math.sin(h*1.25+G.phase*1.4)*.055,P*.5);if(r.wings)for(const G of r.wings){const W=.22+Math.sin(h*2.6)*.22+(d?.1:0);G.group.rotation.y=Ze.lerp(G.group.rotation.y,G.side*(.16+W),P*.6),G.group.rotation.z=Math.sin(h*1.9+G.side)*.06}if(r.halo&&(r.halo.position.y=.58+Math.sin(h*2.2)*.035,r.halo.rotation.z=h*.5),r.orbiters.length){i.orbitAngle+=t*1.1;for(const G of r.orbiters){const W=i.orbitAngle*G.speed+G.phase;G.mesh.position.set(Math.cos(W)*G.radius,G.y+Math.sin(h*2.2+G.phase)*.08,Math.sin(W)*G.radius*.8),G.mesh.rotation.y=W*2}}i.heroId==="liora"&&r.bow&&(r.bow.rotation.z=Math.sin(h*1.1)*.03+(d?.08:0)-p*.15,r.bow.rotation.x=.04);const V=n.flash||0;if(i.flash+=(V-i.flash)*Math.min(1,t*20),Math.abs(i.flash)>.005||i._wasFlashing){for(const G of i.flashMats)G.mat.emissive.copy(G.emissive).lerp(Ug,Math.min(1,i.flash*.85)),G.mat.emissiveIntensity=G.intensity+i.flash*.9;i._wasFlashing=Math.abs(i.flash)>.005}}const Ug=new It("#ffffff");function Ng(s,t="melee"){const e=s===0?"#3f7de6":"#d6474f",n=s===0?"#7fe4ff":"#ffae7a",i={armor:St(e,{roughness:.5,metalness:.25}),cloth:St(s===0?"#1e3f78":"#6f242c",{roughness:.75}),metal:St("#d8dce2",{roughness:.32,metalness:.7}),dark:St("#1c1f2a",{roughness:.6}),glow:St(n,{emissive:n,emissiveIntensity:1.8,roughness:.3}),skin:St("#e8bf9e",{roughness:.7})},r=new Pt,o=new Pt;if(r.add(o),t==="melee"){const a=F(o,Qe(.1,.2,6),i.dark,[-.13,.3,0]),c=F(o,Qe(.1,.2,6),i.dark,[.13,.3,0]);F(o,Qe(.25,.26,7),i.armor,[0,.72,0],[0,0,0],[1.05,1,.82]),F(o,me(.25,9,7),i.metal,[0,1.14,0],[0,0,0],[1,.95,1]),F(o,Me(.24,.22,8),i.armor,[0,1.38,-.02]),F(o,Xt(.07,.26,.06),i.glow,[0,1.18,.22]),F(o,Xt(.22,.22,.09),i.armor,[-.36,.74,.12],[0,0,.1]),F(o,Qe(.075,.16,6),i.skin,[.36,.74,0]);const l=new Pt;l.position.set(.36,.82,0),o.add(l),F(l,Qe(.075,.16,6),i.skin,[0,-.14,0]),F(l,Xt(.07,.55,.1),i.metal,[0,-.45,.1],[.2,0,0]),F(l,Xt(.22,.05,.12),i.glow,[0,-.25,.13],[.2,0,0]),r.userData={rig:o,legL:a,legR:c,armR:l,armBaseX:0,type:t,seed:Math.random()*6}}else{F(o,Me(.34,.85,8),i.cloth,[0,.48,0]),F(o,te(.24,.04,5),i.armor,[0,.66,0],[Math.PI/2,0,0]),F(o,me(.22,9,7),i.skin,[0,1.04,0],[0,0,0],[.95,1,.95]),F(o,Me(.34,.48,8),i.armor,[0,1.35,-.02]),F(o,te(.3,.035,5),i.metal,[0,1.2,0],[Math.PI/2,0,0]),F(o,Xt(.08,.05,.05),i.glow,[0,1.07,.21]);const a=new Pt;a.position.set(.28,.82,0),o.add(a),F(a,Qe(.07,.14,6),i.skin,[0,-.14,0]),F(a,ne(.03,.035,1.15,6),i.cloth,[0,.04,.05]),F(a,Ce(.13),i.glow,[0,.68,.05]),F(a,te(.13,.025,5),i.metal,[0,.68,.05],[.4,0,0]),r.userData={rig:o,armR:a,armBaseX:-.2,type:t,seed:Math.random()*6}}return r}function Fg(s,t,e,n,i){const r=s.userData,o=e*9+r.seed,a=r.rig;if(a.position.y=n?Math.abs(Math.sin(o))*.07:Math.sin(o*.25)*.02,a.rotation.z=n?Math.sin(o)*.06:0,r.legL&&(r.legL.rotation.x=n?Math.sin(o)*.7:0,r.legR.rotation.x=n?-Math.sin(o)*.7:0),r.armR){const c=i>0?Math.sin((1-i)*Math.PI):0;r.armR.rotation.x=r.armBaseX-c*2+(n?Math.sin(o)*.15:0)}}const vh=()=>St("#cfd3c4",{roughness:.82}),yh=()=>St("#e6b95f",{roughness:.3,metalness:.72}),Mh=()=>St("#6f7a76",{roughness:.88});function kg(s){const t=s===0?"#48b7ff":"#ff5a55",e=s===0?"#1d5dd6":"#a9242b",n=vh(),i=yh(),r=Mh(),o=St(t,{emissive:t,emissiveIntensity:2.1,roughness:.2,metalness:.2,transparent:!0,opacity:.95}),a=we(t,{opacity:.75,additive:!0}),c=St(e,{roughness:.75,side:Ve}),l=new Pt,h=new Pt;l.add(h),F(h,ne(2.1,2.35,.42,10),r,[0,.21,0]),F(h,ne(1.72,1.96,.36,10),n,[0,.58,0]),F(h,ne(1.42,1.58,.26,10),n,[0,.88,0]),F(h,te(1.62,.07,6),i,[0,.74,0],[Math.PI/2,0,0]),F(h,ne(.94,1.14,3.5,8),n,[0,2.72,0]),F(h,ne(.86,.94,.22,8),i,[0,4.44,0]),F(h,te(1.02,.075,6),i,[0,1.55,0],[Math.PI/2,0,0]);for(let b=0;b<4;b++){const v=b/4*Math.PI*2+Math.PI/4;F(h,ne(.2,.27,3,6),r,[Math.cos(v)*1.05,2.4,Math.sin(v)*1.05]),F(h,Me(.28,.42,6),i,[Math.cos(v)*1.05,4.1,Math.sin(v)*1.05])}F(h,ne(1.3,.9,.42,8),r,[0,4.72,0]),F(h,ne(1.42,1.34,.16,8),i,[0,4.98,0]);for(let b=0;b<4;b++){const v=b/4*Math.PI*2;F(h,Me(.18,.7,5),n,[Math.cos(v)*1.16,5.35,Math.sin(v)*1.16],[0,0,0])}for(const b of[-1,1])F(h,ne(.045,.045,1.7,5),i,[b*1.12,3.55,.66]),F(h,Xt(.52,1.1,.04),c,[b*1.12,3.35,.68],[.03,b*.25,0]),F(h,Ce(.12),s===0?St("#bfeaff",{emissive:"#68c8ff",emissiveIntensity:1.2}):St("#ffd0b0",{emissive:"#ff6b4a",emissiveIntensity:1.2}),[b*1.12,3.45,.72],[0,0,0],[.8,.8,.35]);const d=F(h,Ce(.62),o,[0,6.15,0],[0,0,0],[.8,1.45,.8]);F(d,Ce(.33),St("#ffffff",{emissive:"#ffffff",emissiveIntensity:1.4,transparent:!0,opacity:.7,roughness:.1}),[0,0,0],[0,0,0],[.7,1.2,.7],!1);const u=F(h,te(.95,.045,6),a,[0,6,0],[Math.PI/2,0,0],[1,1,1],!1),m=F(h,te(.78,.035,6),a,[0,6.15,0],[0,0,.5],[1,1,1],!1),g=new bi(t,8,10,2);g.position.set(0,6.1,0),h.add(g);const _=new Pt;_.visible=!1,l.add(_),F(_,ne(2,2.2,.36,9),r,[0,.18,0],[.04,.2,.07]);const p=xi(.45),f=[[-.6,.55,.2,.9],[.55,.5,-.25,.75],[.1,.72,.55,.6],[-.1,.42,-.6,.55],[.85,.35,.6,.4],[-.9,.35,-.45,.36],[.2,1,-.05,.5]];for(const[b,v,x,T]of f)F(_,p,Math.random()>.35?n:r,[b,v,x],[Math.random()*2,Math.random()*2,Math.random()*2],[T,T*.8,T]);for(let b=0;b<3;b++)F(_,Qe(.15,.7,6),r,[(b-1)*.9,.55,b%2?.5:-.4],[.8,b*.8,.9]);return l.userData={main:h,rubble:_,crystal:d,crystalMat:o,ring1:u,ring2:m,light:g,teamCol:t,seed:Math.random()*6},l}function Og(s){const t=s===0?"#49c6ff":"#ff5a55",e=vh(),n=yh(),i=Mh(),r=St(t,{emissive:t,emissiveIntensity:2.2,roughness:.15,metalness:.25,transparent:!0,opacity:.95}),o=we(t,{opacity:.8,additive:!0}),a=new Pt;F(a,ne(5.4,5.7,.24,24),i,[0,.12,0]),F(a,ne(4.6,5,.24,24),e,[0,.34,0]),F(a,te(4.9,.1,6),n,[0,.48,0],[Math.PI/2,0,0]),F(a,te(5.45,.1,6),n,[0,.25,0],[Math.PI/2,0,0]),F(a,ne(3.4,3.7,.3,20),e,[0,.62,0]);for(let p=0;p<6;p++){const f=p/6*Math.PI*2,b=Math.cos(f)*3.95,v=Math.sin(f)*3.95;F(a,ne(.36,.5,2.5,6),e,[b,1.7,v]),F(a,ne(.44,.38,.22,6),n,[b,3,v]),F(a,Ce(.23),o,[b,3.36,v],[0,0,0],[.8,1.3,.8],!1)}F(a,ne(1.7,2.1,.6,12),i,[0,1.05,0]),F(a,ne(1.35,1.55,.45,12),n,[0,1.55,0]),F(a,te(1.38,.1,6),n,[0,1.78,0],[Math.PI/2,0,0]);const c=new Pt;c.position.set(0,5,0),a.add(c),F(c,Ce(1.35),r,[0,0,0],[0,0,0],[.8,1.75,.8]),F(c,Ce(.72),St("#ffffff",{emissive:"#ffffff",emissiveIntensity:1.6,transparent:!0,opacity:.72,roughness:.08}),[0,0,0],[0,0,0],[.65,1.5,.65],!1);const l=F(c,te(1.9,.075,7),n,[0,-.2,0],[Math.PI/2,0,0]),h=F(c,te(2.2,.045,6),o,[0,.35,0],[.5,0,.3],[1,1,1],!1),d=F(c,te(2.5,.04,6),o,[0,-.7,0],[-.4,.4,0],[1,1,1],!1),u=[];for(let p=0;p<4;p++){const f=F(c,Ce(.28),r,[0,0,0],[0,0,0],[.7,1.4,.7],!1);u.push({mesh:f,phase:p/4*Math.PI*2,radius:2.7,y:p%2?.7:-.5})}const m=new bi(t,14,16,2);m.position.set(0,5,0),a.add(m);const g=new Yt(new yn(3.8,20,12),new ds({color:t,transparent:!0,opacity:.12,wireframe:!0,blending:sn,depthWrite:!1}));g.position.set(0,3.2,0),g.scale.y=1.15,a.add(g);const _=new Pt;_.visible=!1,a.add(_);for(let p=0;p<9;p++){const f=p*1.8,b=.7+p%3*.8;F(_,xi(.55+p%2*.25),p%3?e:i,[Math.cos(f)*b,.45+p%3*.15,Math.sin(f)*b*.8],[p,p*.7,p*.3])}return a.userData={crystalRoot:c,rubble:_,crystalMat:r,ringA:l,ringB:h,ringC:d,orbiters:u,shield:g,light:m,teamCol:t,seed:1.3},a}function Bg(s,t,e,n=!0,i=!0){const r=s.userData;if(r.crystalRoot){const o=e+r.seed;r.crystalRoot.position.y=5+Math.sin(o*1.4)*.22,r.crystalRoot.rotation.y+=t*.45,r.ringB.rotation.x+=t*.7,r.ringB.rotation.y+=t*.4,r.ringC.rotation.z+=t*.6,r.ringC.rotation.x-=t*.3,r.orbiters.forEach(a=>{const c=o*.85+a.phase;a.mesh.position.set(Math.cos(c)*a.radius,a.y+Math.sin(o*1.8+a.phase)*.25,Math.sin(c)*a.radius),a.mesh.rotation.y=c*2}),r.light.intensity=12+Math.sin(o*2.2)*3,r.shield.visible=!i,r.shield.rotation.y+=t*.35,i||(r.shield.material.opacity=.07+Math.sin(o*2.6)*.035),r.crystalMat.emissiveIntensity=i?2.2+Math.sin(o*3)*.45:1.3}else if(r.crystal){const o=e+r.seed;r.crystal.position.y=6.15+Math.sin(o*1.6)*.16,r.crystal.rotation.y+=t*(n?1:.15),r.ring1.rotation.z+=t*.7,r.ring2.rotation.y+=t*.9,r.light.intensity=n?7+Math.sin(o*2.2)*2:0,r.crystalMat.opacity=n?.95:.2}}function zg(s,t){const e=s.userData;e.main.visible=!t,e.rubble.visible=t}function Hg(s,t){const e=s.userData;e.crystalRoot.visible=!t,e.rubble.visible=t,e.shield.visible=!1}function Gg(s="red"){const t=s==="red",e=St(t?"#4d2f2b":"#243b4d",{roughness:.9,flat:!0}),n=St(t?"#6a3a2d":"#2e5068",{roughness:.88,flat:!0}),i=St(t?"#ff7a36":"#54e4ff",{emissive:t?"#ff5a1f":"#24c8ff",emissiveIntensity:2.1,roughness:.3}),r=St(t?"#f1c27a":"#bfe9ff",{roughness:.4,metalness:.3}),o=new Pt,a=new Pt;o.add(a);for(const u of[-1,1])F(a,Qe(.34,.35,6),e,[u*.62,.5,.15],[.1,0,u*.08]),F(a,Qe(.3,.3,6),e,[u*.55,.48,-.42],[-.15,0,u*.05]);F(a,xi(1),e,[0,1.36,-.05],[.1,.4,0],[1,.95,.82]),F(a,xi(.72),n,[0,1.72,.24],[0,.8,.1],[1.1,.72,.8]),F(a,me(.3,9,7),i,[0,1.4,.58],[0,0,0],[1,1.1,.6],!1),F(a,te(.38,.07,5),n,[0,1.4,.56],[0,0,0],[1,1.1,.7]);const c=new Pt;c.position.set(0,2.32,.28),a.add(c),F(c,xi(.54),e,[0,0,0],[.2,.3,0],[1,.86,.95]),F(c,Xt(.5,.16,.34),n,[0,-.2,.24],[.15,0,0]);for(const u of[-1,1])F(c,me(.09,7,5),i,[u*.21,.08,.46],[0,0,0],[1,.7,.6],!1),F(c,Me(.14,.52,5),r,[u*.36,.42,.02],[.1,0,-u*.65]);const l=new Pt;l.position.set(-.95,1.72,.05),a.add(l);const h=new Pt;h.position.set(.95,1.72,.05),a.add(h);for(const u of[l,h])F(u,xi(.44),n,[0,-.45,.08],[0,.4,0],[1,1.1,.95]),F(u,xi(.52),e,[0,-1.02,.24],[.3,.2,0],[1,.9,1.05]),F(u,me(.25,8,6),i,[0,-.95,.56],[0,0,0],[1,.9,.65],!1);for(const[u,m,g,_,p]of[[-.7,2.25,-.3,.9,-.4],[.72,2.2,-.36,.7,-.5],[0,2.25,-.58,1,-.7],[.42,2.05,-.6,.6,-.65]])F(a,Me(.2,.95,5),t?i:r,[u,m,g],[p,0,0],[_,1,_]);const d=new bi(t?"#ff7a36":"#54e4ff",5,8,2);return d.position.set(0,1.6,.8),a.add(d),o.userData={rig:a,head:c,armL:l,armR:h,light:d,seed:Math.random()*6,buffType:s},o}function Ar(s,t,e,n={}){const i=s.userData,r=e*1.7+i.seed;i.rig.position.y=Math.sin(r)*.06,i.rig.rotation.z=Math.sin(r*.7)*.025,i.head.rotation.x=Math.sin(r*.8)*.06;const o=n.attack>0?Math.sin((1-n.attack)*Math.PI):0;i.armL.rotation.x=Math.sin(r*.9)*.08-o*1.9,i.armR.rotation.x=-Math.sin(r*.9)*.08-o*1.9,i.armL.rotation.z=.1,i.armR.rotation.z=-.1,i.light.intensity=(n.combat?8:4.5)+Math.sin(r*2.5)*1.5;const a=n.dead||0;i.rig.scale.setScalar(Math.max(.001,1-a*.9)),i.rig.rotation.x=-a*.9}function Cn(s="rgba(255,255,255,1)",t="rgba(255,255,255,0)"){const e=document.createElement("canvas");e.width=e.height=64;const n=e.getContext("2d"),i=n.createRadialGradient(32,32,0,32,32,32);i.addColorStop(0,s),i.addColorStop(.35,s.replace(/[\d.]+\)$/,"0.55)")),i.addColorStop(1,t),n.fillStyle=i,n.fillRect(0,0,64,64);const r=new Xo(e);return r.colorSpace=Ge,r}function Sh(s=.82,t=1,e=56){return Un(`ring_${s}_${t}_${e}`,()=>new Gn(s,t,e))}function Vg(){const s={};let t;try{t=new gh({antialias:!0,alpha:!0,preserveDrawingBuffer:!0,powerPreference:"high-performance"}),t.setPixelRatio(1),t.setSize(192,192,!1),t.outputColorSpace=Ge,t.toneMapping=Co,t.toneMappingExposure=1.15,t.setClearColor(0,0)}catch(c){return console.warn("Portrait renderer unavailable",c),s}const e=new Go,n=new Je(27,1,.1,40);n.position.set(.55,2.95,6.5),n.lookAt(0,2.18,0),e.add(new jo(14676479,3814216,1.25));const i=new wi(16773848,2.6);i.position.set(-2.2,4.5,4.5),e.add(i);const r=new wi(9428223,2.2);r.position.set(3,3.2,-3.5),e.add(r);const o=new bi(16763256,4,9,2);o.position.set(1.5,2.2,2.5),e.add(o);const a=new si(new Wn({map:Cn("rgba(255,220,150,0.9)","rgba(255,220,150,0)"),transparent:!0,opacity:.45,depthWrite:!1,blending:sn}));a.position.set(0,2.2,-1.2),a.scale.set(5.2,5.2,1),e.add(a);try{for(const c of Wr){let l;try{l=Qo(c.id,{lobby:!0}),l.scale.setScalar(1.38),l.rotation.y=.16,e.add(l),ts(l,1,.6,{lobby:!0}),t.render(e,n),s[c.id]=t.domElement.toDataURL("image/png")}catch(h){console.warn("Portrait failed for",c.id,h)}finally{l&&(e.remove(l),vi(l))}}}finally{a.material.map?.dispose(),a.material.dispose(),t.dispose(),t.forceContextLoss?.()}return s}function es(s,t,e=""){const n=t[s.id];return n?`<span class="avatar ${e}" style="--h1:${s.look.accent};--h2:${s.look.secondary}"><img src="${n}" alt="" draggable="false"></span>`:`<span class="avatar avatar-fallback ${e}" style="--h1:${s.look.accent};--h2:${s.look.secondary}">${s.name[0]}</span>`}function dt(s,t,e,n=[0,0,0],i=[0,0,0],r=[1,1,1]){const o=new Yt(t,e);return o.position.set(...n),o.rotation.set(...i),typeof r=="number"?o.scale.setScalar(r):o.scale.set(...r),s.add(o),o}function wc(s,t,e){const n=document.createElement("canvas");n.width=s,n.height=t,e(n.getContext("2d"),s,t);const i=new Xo(n);return i.colorSpace=Ge,i.anisotropy=4,i}class Wg{constructor(t){this.renderer=t,this.scene=new Go,this.scene.fog=new Hr(13625339,34,105),this.camera=new Je(34,1.6,.1,160),this.time=0,this.pointer={x:0,y:0,tx:0,ty:0},this.heroRoot=new Pt,this.heroRoot.position.set(0,.52,1.65),this.scene.add(this.heroRoot),this.heroModel=null,this.currentHero=null,this.switchT=1,this.accent=new It("#79e8ff"),this.pulse=0,this.clouds=[],this.islands=[],this.banners=[],this.motes=null,this._lights(),this._sky(),this._terrace(),this._city(),this._clouds(),this._islands(),this._motes()}_lights(){const t=this.scene;t.add(new jo(14676735,7307151,1.35));const e=new wi(16773846,2.9);e.position.set(-7,13,9),e.target.position.set(0,1.6,1.2),e.castShadow=!0,e.shadow.mapSize.set(1024,1024),e.shadow.camera.left=-6,e.shadow.camera.right=6,e.shadow.camera.top=7,e.shadow.camera.bottom=-5,e.shadow.camera.near=1,e.shadow.camera.far=40,e.shadow.bias=-8e-4,e.shadow.normalBias=.03,t.add(e,e.target),this.sun=e;const n=new wi(16766089,2.2);n.position.set(4,5.5,-7),t.add(n);const i=new wi(8183039,1.1);i.position.set(-6,3,-1),t.add(i),this.heroKey=new bi(16773328,16,12,2),this.heroKey.position.set(1.8,3.2,4.4),t.add(this.heroKey),this.heroRim=new bi(8382975,22,12,2),this.heroRim.position.set(-1.8,3,.2),t.add(this.heroRim)}_sky(){const t=new qn({side:tn,depthWrite:!1,fog:!1,uniforms:{top:{value:new It("#2a76d8")},mid:{value:new It("#7bc5f6")},horizon:{value:new It("#eef7ff")},bottom:{value:new It("#b8d8ee")}},vertexShader:"varying vec3 vDir; void main(){ vDir = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`varying vec3 vDir; uniform vec3 top; uniform vec3 mid; uniform vec3 horizon; uniform vec3 bottom;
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
        }`}),e=new Yt(new yn(130,28,16),t);e.renderOrder=-20,this.scene.add(e);const n=new si(new Wn({map:Cn("rgba(255,235,190,1)","rgba(255,210,140,0)"),transparent:!0,opacity:.9,depthWrite:!1,blending:sn,fog:!1}));n.position.set(8,15,-70),n.scale.set(42,42,1),this.scene.add(n);const i=we("#ffe8b0",{opacity:.07,additive:!0});for(let r=0;r<5;r++){const o=dt(this.scene,new mn(1.4+r*.4,46),i,[3.5+(r-2)*2,27,-35],[0,0,(r-2)*.24]);o.material=i}}_terrace(){const t=this.scene,e=wc(512,512,(d,u,m)=>{const g=d.createRadialGradient(u/2,m/2,10,u/2,m/2,u/2);g.addColorStop(0,"#e7f2f8"),g.addColorStop(.5,"#bcd8e8"),g.addColorStop(1,"#8fb9d6"),d.fillStyle=g,d.fillRect(0,0,u,m),d.strokeStyle="rgba(255,255,255,0.55)",d.lineWidth=2;for(let _=0;_<16;_++){const p=_/16*Math.PI*2;d.beginPath(),d.moveTo(u/2,m/2),d.lineTo(u/2+Math.cos(p)*u,m/2+Math.sin(p)*m),d.stroke()}for(const _ of[70,130,190,246])d.beginPath(),d.arc(u/2,m/2,_,0,Math.PI*2),d.strokeStyle="rgba(214,170,86,0.55)",d.lineWidth=_===246?8:3,d.stroke()}),n=dt(t,new Ln(24,64),new De({map:e,roughness:.55,metalness:.12}),[0,-.01,0],[-Math.PI/2,0,0]);n.receiveShadow=!0;const i=St("#e8ecf0",{roughness:.45,metalness:.08}),r=St("#d7d3c8",{roughness:.55,metalness:.06}),o=St("#eac36a",{roughness:.28,metalness:.78}),a=St("#17365f",{roughness:.5,metalness:.2});for(const[d,u,m,g]of[[6.3,.18,.09,r],[5.5,.2,.19,i],[4.65,.22,.3,r]]){const _=dt(t,new Bt(d,d+.12,u,48),g,[0,m,1.45]);_.receiveShadow=!0,_.castShadow=!0}const c=dt(t,new Bt(3.75,3.95,.34,56),i,[0,.51,1.45]);c.receiveShadow=!0,dt(t,new nn(3.78,.075,8,72),o,[0,.69,1.45],[Math.PI/2,0,0]),dt(t,new nn(4.7,.05,7,72),o,[0,.42,1.45],[Math.PI/2,0,0]);const l=wc(512,512,(d,u,m)=>{const g=d.createRadialGradient(u/2,m/2,8,u/2,m/2,u/2);g.addColorStop(0,"#dff6ff"),g.addColorStop(.42,"#7ec5ef"),g.addColorStop(.62,"#2f6fbe"),g.addColorStop(.68,"#f1d184"),g.addColorStop(.76,"#23477b"),g.addColorStop(.9,"#1b3765"),g.addColorStop(1,"#e9c36c"),d.fillStyle=g,d.fillRect(0,0,u,m),d.translate(u/2,m/2),d.strokeStyle="rgba(255,236,180,0.85)",d.lineWidth=3;for(let _=0;_<12;_++)d.save(),d.rotate(_/12*Math.PI*2),d.beginPath(),d.moveTo(0,-70),d.lineTo(18,-180),d.lineTo(-18,-180),d.closePath(),d.stroke(),d.restore();for(const[_,p,f]of[[72,5,"#ffe7a6"],[116,2,"#9fe4ff"],[150,3,"#ffe7a6"],[184,2,"#b9cff2"]])d.beginPath(),d.arc(0,0,_,0,Math.PI*2),d.strokeStyle=f,d.lineWidth=p,d.stroke();for(let _=0;_<24;_++){const p=_/24*Math.PI*2;d.beginPath(),d.arc(Math.cos(p)*184,Math.sin(p)*184,4,0,Math.PI*2),d.fillStyle="#ffe7a6",d.fill()}d.beginPath();for(let _=0;_<8;_++){const p=_/8*Math.PI*2-Math.PI/2,f=_%2?34:64;d.lineTo(Math.cos(p)*f,Math.sin(p)*f)}d.closePath(),d.fillStyle="rgba(255,246,214,0.92)",d.fill()}),h=dt(t,new Ln(3.72,64),new De({map:l,roughness:.3,metalness:.25,emissive:"#163d68",emissiveIntensity:.35}),[0,.685,1.45],[-Math.PI/2,0,0]);h.receiveShadow=!0,this.accentRingMat=we(this.accent,{opacity:.85,additive:!0}),this.accentRing=dt(t,Sh(.94,1,72),this.accentRingMat,[0,.7,1.45],[-Math.PI/2,0,0],3.78),this.glowDiscMat=we(this.accent,{opacity:.2,additive:!0}),this.glowDisc=dt(t,new Ln(1,48),this.glowDiscMat,[0,.703,1.45],[-Math.PI/2,0,0],3.5);for(let d=0;d<14;d++){const u=Math.PI*1.08+d/13*Math.PI*.84,m=Math.cos(u)*6.05,g=Math.sin(u)*6.05+1.45;g>4.8||(dt(t,new Bt(.16,.2,1.05,8),i,[m,.62,g]),dt(t,new yn(.22,10,7),o,[m,1.2,g]))}for(const[d,u,m,g]of[[-5.1,.4,"#2e6fd8",-1],[5.1,.4,"#c9973f",1]]){const _=new Pt;_.position.set(d,0,u),t.add(_),dt(_,new Bt(.45,.58,.45,10),a,[0,.24,0]),dt(_,new Bt(.32,.4,3.9,10),i,[0,2.4,0]),dt(_,new Bt(.46,.36,.22,10),o,[0,4.42,0]),dt(_,new Bt(.46,.36,.2,10),o,[0,.64,0]),dt(_,new Ue(.5,1.1,8),o,[0,5.08,0]),dt(_,new yn(.32,12,8),o,[0,5.78,0]);const p=new De({color:"#fff4cf",emissive:"#ffd77a",emissiveIntensity:2.4,roughness:.2}),f=dt(_,new yn(.2,12,8),p,[0,6.2,0]);f.castShadow=!1;const b=new si(new Wn({map:Cn("rgba(255,225,150,1)","rgba(255,200,100,0)"),transparent:!0,opacity:.75,depthWrite:!1,blending:sn}));b.position.set(0,6.2,0),b.scale.set(2.4,2.4,1),_.add(b);const v=new bi(m==="#2e6fd8"?8377599:16764794,14,13,2);v.position.set(0,6,.3),_.add(v);const x=new Pt;x.position.set(0,4.15,.35),_.add(x);const T=new De({color:m,roughness:.75,side:Ve});dt(x,new mn(1,2.4,1,4),T,[0,-1.2,0]),dt(x,new Ue(.52,.55,4),T,[0,-2.66,0],[Math.PI,Math.PI/4,0]),dt(x,new Bt(.045,.045,1.2,6),o,[0,-.04,0],[0,0,Math.PI/2]),dt(x,new vn(.23,0),o,[0,-1.1,.03],[0,0,0],[.8,1.1,.25]),this.banners.push({group:x,phase:g*1.2,x:d})}this.runes=[];for(let d=0;d<6;d++){const u=.4+d*1.05,m=new De({color:"#bfe9ff",emissive:"#63cfff",emissiveIntensity:1.5,roughness:.25,metalness:.3,transparent:!0,opacity:.9}),g=dt(t,new vn(.18+d%3*.05,0),m,[Math.cos(u)*4.9,1.5+d%3*.55,Math.sin(u)*4.9+1.2],[0,u,0],[.7,1.45,.7]);this.runes.push({mesh:g,baseY:1.5+d%3*.55,phase:d*1.1,a:u})}}_makeTower(t,e,n,i,r,o={}){const a=this.cityMats.white,c=this.cityMats.cream,l=this.cityMats.gold,h=o.blue?this.cityMats.blueRoof:this.cityMats.goldRoof,d=this.cityMats.window,u=new Pt;u.position.set(e,0,n),u.rotation.y=o.rot||0,t.add(u),dt(u,new Bt(r*1.5,r*1.8,i*.1,10),c,[0,i*.05,0]),dt(u,new Bt(r*.86,r*1.05,i*.62,10),o.cream?c:a,[0,i*.41,0]),dt(u,new Bt(r*1.06,r*.92,i*.05,10),l,[0,i*.12,0]),dt(u,new Bt(r*.94,r*.98,i*.055,10),l,[0,i*.56,0]),dt(u,new Bt(r*.72,r*.82,i*.2,8),a,[0,i*.78,0]);const m=5;for(let _=0;_<m;_++){const p=_/m*Math.PI*2;dt(u,new Bt(r*.085,r*.1,i*.2,6),o.cream?a:c,[Math.cos(p)*r*.92,i*.78,Math.sin(p)*r*.92])}dt(u,new nn(r*.92,r*.07,6,12),l,[0,i*.89,0],[Math.PI/2,0,0]),dt(u,new Ue(r*1.12,i*.16,10),h,[0,i*.975,0]),dt(u,new Bt(r*.14,r*.2,i*.1,6),l,[0,i*1.09,0]),dt(u,new Ue(r*.2,i*.12,6),h,[0,i*1.19,0]),dt(u,new yn(r*.13,8,6),l,[0,i*1.265,0]);const g=Math.max(2,Math.round(i/5));for(let _=0;_<g;_++){const p=i*(.2+_/g*.5);for(let f=0;f<3;f++){const b=f*2.1+.4;dt(u,new Pe(r*.28,i*.055,r*.1),d,[Math.cos(b)*r*.96,p,Math.sin(b)*r*.96],[0,-b+Math.PI/2,0])}}for(let _=0;_<3;_++){const p=_*2.1+.2;dt(u,new Pe(r*.28,i*.34,r*.5),o.cream?a:c,[Math.cos(p)*r*1.1,i*.17,Math.sin(p)*r*1.1],[0,-p,0]),dt(u,new Ue(r*.2,i*.12,4),h,[Math.cos(p)*r*1.1,i*.4,Math.sin(p)*r*1.1])}return u}_city(){const t=this.scene,e=St("#eceee8",{roughness:.72}),n=St("#d9d2bf",{roughness:.78}),i=St("#edc775",{roughness:.32,metalness:.72}),r=St("#3e7fd8",{roughness:.42,metalness:.3,emissive:"#1d4aa0",emissiveIntensity:.15}),o=St("#d8b05f",{roughness:.38,metalness:.55}),a=St("#8ad0ff",{roughness:.25,emissive:"#5db6ff",emissiveIntensity:1,metalness:.2}),c=St("#8f9eaa",{roughness:.9,flat:!0}),l=St("#75b56a",{roughness:.85});this.cityMats={white:e,cream:n,gold:i,blueRoof:r,goldRoof:o,window:a,rock:c,grass:l};const h=new Pt;t.add(h),dt(h,new Pe(86,5,16),n,[0,-1.5,-26]),dt(h,new Pe(70,3.5,14),e,[0,1.5,-40]);for(let R=0;R<9;R++){const S=-36+R*9;dt(h,new Bt(1.15,1.4,8,8),e,[S,3.2,-22]),dt(h,new Bt(1.5,1.3,.9,8),i,[S,7.4,-22]),dt(h,new Pe(9,1.2,2.2),n,[S+4.5,9.4,-22])}const d=new De({color:"#87d2ff",emissive:"#3d9eff",emissiveIntensity:.5,transparent:!0,opacity:.72,roughness:.2});for(const R of[-31.5,-13.5,13.5,31.5])dt(h,new mn(2.2,17),d,[R,4.5,-25.8],[.12,0,0]);const u=[[-33,-46,24,2.4,{blue:!0}],[-25,-34,16,1.9,{blue:!1}],[-18,-44,25,2.2,{blue:!0}],[-11,-31,12,1.5,{blue:!1,cream:!0}],[-5.5,-43,21,1.9,{blue:!0}],[12.5,-40,19,1.9,{blue:!0}],[19,-33,14,1.7,{blue:!1}],[26,-46,26,2.4,{blue:!0}],[34,-35,15,1.8,{blue:!1}],[41,-50,22,2.2,{blue:!0}],[7.5,-49,16,1.8,{blue:!1,cream:!0}]];for(const[R,S,M,P,D]of u)this._makeTower(h,R,S,M,P,D);const m=3.6,g=-36,_=new Pt;_.position.set(m,0,g),h.add(_),dt(_,new Bt(7.2,8.2,5,12),n,[0,1.2,0]),dt(_,new Bt(5.6,6.4,2.2,12),e,[0,4.8,0]),dt(_,new Bt(4.3,5.2,12,12),e,[0,11.8,0]),dt(_,new nn(4.6,.42,6,24),i,[0,8.6,0],[Math.PI/2,0,0]),dt(_,new nn(4,.36,6,24),i,[0,14.8,0],[Math.PI/2,0,0]),dt(_,new Bt(2.6,3.5,9,10),e,[0,22.2,0]),dt(_,new Bt(3.2,2.7,.8,12),i,[0,17.2,0]);for(let R=0;R<6;R++){const S=R/6*Math.PI*2;dt(_,new Bt(.55,.75,10.5,7),e,[Math.cos(S)*4.4,11,Math.sin(S)*4.4]),dt(_,new Ue(.75,2.8,6),i,[Math.cos(S)*4.4,17.7,Math.sin(S)*4.4])}dt(_,new nn(3.2,.28,6,24),i,[0,25.5,0],[Math.PI/2,0,0]),dt(_,new Ue(2.5,6,10),r,[0,30.2,0]),dt(_,new Ue(1.1,6.5,8),i,[0,35.2,0]);const p=we("#ffe6a6",{opacity:.55,additive:!0}),f=dt(_,new nn(5.8,.13,6,40),p,[0,19.5,0],[Math.PI/2+.25,0,0]),b=dt(_,new nn(7.6,.1,6,40),we("#9de7ff",{opacity:.45,additive:!0}),[0,20.6,0],[Math.PI/2-.3,0,.2]),v=we("#ffe6a8",{opacity:.36,additive:!0,depthWrite:!1}),x=dt(_,new Bt(.55,.9,85,10,1,!0),v,[0,55,0]),T=dt(_,new Bt(1.7,2.5,85,12,1,!0),we("#ffd98c",{opacity:.1,additive:!0,depthWrite:!1}),[0,55,0]),A=dt(_,new Bt(.2,.35,85,8,1,!0),we("#ffffff",{opacity:.6,additive:!0,depthWrite:!1}),[0,55,0]),C=new si(new Wn({map:Cn("rgba(255,236,180,1)","rgba(255,200,90,0)"),transparent:!0,opacity:.95,depthWrite:!1,blending:sn}));C.position.set(0,24,2),C.scale.set(16,16,1),_.add(C),this.beam=x,this.beam2=T,this.beam3=A,this.coreGlow=C,this.halo1=f,this.halo2=b;for(const R of[-1,1]){const S=R*15.5,M=-17;dt(h,new Pe(1.6,13,1.6),e,[S,6.5,M]),dt(h,new Pe(2.2,.9,2.2),i,[S,13.2,M]),dt(h,new Ue(1.2,2.6,4),r,[S,14.9,M],[0,Math.PI/4,0]);for(let P=0;P<3;P++)dt(h,new Pe(.35,5.5,.35),i,[S-R*(1.4+P*1.5),10.8,M]);dt(h,new Pe(7.2,.35,.4),i,[S-R*3.4,13.4,M])}for(const[R,S,M,P]of[[-52,-62,28,3],[-43,-72,36,3.6],[48,-66,30,3.2],[58,-74,40,4],[-66,-80,42,4],[12,-74,34,3.6],[-20,-76,30,3.2]])dt(h,new Bt(P*.55,P,M,7),St("#c9d9e8",{roughness:.9}),[R,M*.5-2,S]),dt(h,new Ue(P*.7,M*.25,7),St("#a9c4df",{roughness:.9}),[R,M*1.08,S])}_clouds(){const t=new Gu({color:"#ffffff",emissive:"#dcecff",emissiveIntensity:.22,transparent:!0,opacity:.9,fog:!0}),e=[[-24,13,-32,4.5],[-11,19,-48,5.5],[16,15,-36,5],[28,20,-50,6],[-34,22,-58,6],[-3,23,-62,7],[8,12,-49,4],[-17,9,-40,3.8],[23,9,-30,4.2],[0,27,-72,8],[-42,12,-42,5],[39,15,-45,5],[3,14,-31,2.6],[-6,17,-39,3.2],[11,21,-43,3.6]],n=new yn(1,9,7);for(const[i,r,o,a]of e){const c=new Pt;c.position.set(i,r,o);const l=[[0,0,0,1],[.8,.12,.1,.75],[-.85,-.05,.05,.7],[.35,.42,-.05,.68],[-.35,.3,.1,.62],[1.45,-.12,0,.48],[-1.45,-.15,0,.44]];for(const[h,d,u,m]of l){const g=new Yt(n,t);g.position.set(h*a*.7,d*a*.7,u*a),g.scale.set(m*a,m*a*.62,m*a*.8),c.add(g)}this.scene.add(c),this.clouds.push({group:c,baseX:i,speed:.12+Math.random()*.16,phase:Math.random()*6})}}_islands(){const t=this.cityMats,e=[[-15.5,8.5,-19,1.15,!0],[16.5,11,-24,1.35,!1],[9.5,6.2,-16,.7,!0],[-24,13,-34,1.5,!1]];for(const[n,i,r,o,a]of e){const c=new Pt;c.position.set(n,i,r),c.scale.setScalar(o),this.scene.add(c),dt(c,new Bt(2.6,2.1,.7,9),t.grass,[0,0,0]),dt(c,new Ue(2.1,3.6,8),t.rock,[0,-2.1,0],[Math.PI,.3,0]),dt(c,new nn(2.4,.12,6,20),t.gold,[0,.2,0],[Math.PI/2,0,0]),this._makeTower(c,.2,-.2,6.5,.85,{blue:a});for(const[h,d]of[[-1.4,.6],[1.5,.8],[-.8,-1.2]])dt(c,new Bt(.12,.16,1,6),St("#7a6245",{roughness:.8}),[h,.85,d]),dt(c,new Ue(.75,1.8,7),St("#5ea86c",{roughness:.85}),[h,2.1,d]),dt(c,new Ue(.55,1.3,7),St("#7fc57f",{roughness:.85}),[h,2.85,d]);const l=new ds({color:"#c5f0ff",transparent:!0,opacity:.6,side:Ve,depthWrite:!1,fog:!0});dt(c,new mn(.9,7),l,[.9,-3.4,1.7],[.02,.4,0]),dt(c,new mn(.5,6),l,[-.2,-3,2],[.02,.2,0]),this.islands.push({group:c,baseY:i,phase:n*.37,s:o})}}_motes(){const e=new Float32Array(570),n=new Float32Array(570),i=new Float32Array(190),r=new It("#ffe4a0"),o=new It("#8fe8ff");for(let h=0;h<190;h++){e[h*3]=(Math.random()-.5)*17,e[h*3+1]=.4+Math.random()*8,e[h*3+2]=-7+Math.random()*14;const d=Math.random()>.45?r:o;n[h*3]=d.r,n[h*3+1]=d.g,n[h*3+2]=d.b,i[h]=Math.random()*6.28}const a=new Fe;a.setAttribute("position",new $e(e,3)),a.setAttribute("color",new $e(n,3));const c=new Wo({size:.16,map:Cn("rgba(255,255,255,1)","rgba(255,255,255,0)"),transparent:!0,opacity:.9,vertexColors:!0,depthWrite:!1,blending:sn,sizeAttenuation:!0}),l=new jc(a,c);this.scene.add(l),this.motes={points:l,base:e.slice(),seed:i}}setHero(t,e=!1){const n=ri[t]||ri.liora;this.currentHero=t,this.heroModel&&(this.heroRoot.remove(this.heroModel),vi(this.heroModel));const i=Qo(t,{lobby:!0});i.scale.setScalar(1.48),this.heroRoot.add(i),this.heroModel=i,this.heroRoot.rotation.y=0,this.accent.set(n.look.accent),this.accentRingMat.color.copy(this.accent),this.glowDiscMat.color.copy(this.accent),this.heroRim.color.set(n.look.accent),this.switchT=e?1:0,this.pulse=e?0:1,this.heroModel.userData.flash=e?0:.8}setPointer(t,e){this.pointer.tx=Math.max(-1,Math.min(1,t)),this.pointer.ty=Math.max(-1,Math.min(1,e))}resize(t,e){const n=t/e;this.camera.aspect=n,n<.8?(this.camera.fov=37,this.camera.position.set(0,2.95,12.6),this.camera.lookAt(0,2.42,.6)):n<1.25?(this.camera.fov=34,this.camera.position.set(.2,2.85,10.2),this.camera.lookAt(.05,2.25,.8)):(this.camera.fov=33,this.camera.position.set(.35,2.8,8.9),this.camera.lookAt(.05,2.2,.6)),this.camera.updateProjectionMatrix()}update(t){const e=this.time+=t,n=this.pointer;n.x+=(n.tx-n.x)*Math.min(1,t*2.5),n.y+=(n.ty-n.y)*Math.min(1,t*2.5),this.switchT<1&&(this.switchT=Math.min(1,this.switchT+t*3.4));const i=this.switchT,r=i<1?1-Math.pow(1-i,3):1,o=i<1?Math.sin(i*Math.PI)*.06:0;if(this.heroModel){const h=1.48*(.82+.18*r+o);this.heroModel.scale.setScalar(h),this.heroRoot.position.y=.52-(1-r)*.25,this.heroRoot.rotation.y=(1-r)*-.65+Math.sin(e*.35)*.1+n.x*.24,ts(this.heroModel,t,e,{lobby:!0,flash:Math.max(0,.8-e*0)*0}),this.heroModel.userData.flash=Math.max(0,this.heroModel.userData.flash-t*2.8),this.heroModel.userData.flash=Math.max(0,this.heroModel.userData.flash-t*2.8),this.heroModel.userData.flashMatOverride=null}this.pulse=Math.max(0,this.pulse-t*1.8);const a=1+this.pulse*.12+Math.sin(e*1.8)*.012;this.accentRing.scale.setScalar(3.78*a),this.accentRingMat.opacity=.55+Math.sin(e*2.2)*.18+this.pulse*.4,this.glowDiscMat.opacity=.16+Math.sin(e*1.7)*.05+this.pulse*.22;const c=this.camera.position.z,l=this.camera.aspect<.8;this.camera.position.x=.35+n.x*(l?.25:.5),this.camera.position.y=(l?2.95:2.8)+n.y*-.18+Math.sin(e*.5)*.035,this.camera.position.z=c,this.camera.lookAt(.05+n.x*(l?.08:.22),(l?2.42:2.2)-n.y*.08,.6),this.heroKey.intensity=15+Math.sin(e*2.3)*2.5,this.heroRim.intensity=20+Math.sin(e*1.7+1)*4;for(const h of this.clouds)h.group.position.x=h.baseX+Math.sin(e*h.speed*.4+h.phase)*2.6,h.group.position.y+=Math.sin(e*.4+h.phase)*5e-4;for(const h of this.islands)h.group.position.y=h.baseY+Math.sin(e*.55+h.phase)*.28,h.group.rotation.y=Math.sin(e*.22+h.phase)*.07;for(const h of this.banners)h.group.rotation.x=Math.sin(e*1.25+h.phase)*.06+.04;for(const h of this.runes)h.mesh.position.y=h.baseY+Math.sin(e*1.2+h.phase)*.22,h.mesh.rotation.y+=t*.7;if(this.beam&&(this.beam.material.opacity=.3+Math.sin(e*1.9)*.08,this.beam2.material.opacity=.08+Math.sin(e*1.3+1)*.035,this.beam3.material.opacity=.5+Math.sin(e*3.1)*.18,this.coreGlow.material.opacity=.8+Math.sin(e*2.2)*.14,this.halo1.rotation.z+=t*.12,this.halo2.rotation.z-=t*.09),this.motes){const h=this.motes.points.geometry.attributes.position.array;for(let d=0;d<h.length/3;d++){const u=this.motes.seed[d];h[d*3]=this.motes.base[d*3]+Math.sin(e*.32+u)*.55,h[d*3+1]=this.motes.base[d*3+1]+Math.sin(e*.5+u*1.7)*.6,h[d*3+2]=this.motes.base[d*3+2]+Math.cos(e*.27+u)*.4}this.motes.points.geometry.attributes.position.needsUpdate=!0,this.motes.points.material.opacity=.72+Math.sin(e*1.4)*.16}}}const Ec=3.75,Pa=11;function Rs(s,t){const e=t==="outer"?Jt.towerZ.outer:Jt.towerZ.inner,n=s===0?e:-e;return{x:ie(n)+(s===0?Ec:-Ec),z:n}}function Ir(s){const t=s===0?Jt.coreZ:-51;return{x:ie(t),z:t}}function To(s){const t=s===0?59:-59;return{x:ie(t),z:t}}const ji=[{id:"redA",type:"red",x:ie(17.5)+13.4,z:17.5},{id:"blueA",type:"blue",x:ie(17.5)-13.4,z:17.5},{id:"redB",type:"red",x:ie(-17.5)+13.4,z:-17.5},{id:"blueB",type:"blue",x:ie(-17.5)-13.4,z:-17.5}];function Xg(s){return function(){s|=0,s=s+1831565813|0;let t=Math.imul(s^s>>>15,1|s);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function ve(s,t,e,n=[0,0,0],i=[0,0,0],r=[1,1,1]){const o=new Yt(t,e);return o.position.set(...n),o.rotation.set(...i),typeof r=="number"?o.scale.setScalar(r):o.scale.set(...r),s.add(o),o}function Es(s,t,e,n={}){const i=document.createElement("canvas");i.width=s,i.height=t,e(i.getContext("2d"),s,t);const r=new Xo(i);return r.colorSpace=Ge,r.anisotropy=4,n.repeat&&(r.wrapS=r.wrapT=Fs,r.repeat.set(n.repeat[0],n.repeat[1])),n.wrapT&&(r.wrapT=Fs),r}function Tc(s,t,e,n,i,r=4){const o=[],a=[],c=[];let l=0;for(let d=t;d<=e+.001;d+=n,l++){const u=ie(d),m=u-s/2,g=u+s/2;if(o.push(m,i,d,g,i,d),a.push(0,(d-t)/r,1,(d-t)/r),l>0){const _=(l-1)*2,p=_+1,f=_+2,b=_+3;c.push(_,f,p,p,f,b)}}const h=new Fe;return h.setAttribute("position",new se(o,3)),h.setAttribute("uv",new se(a,2)),h.setIndex(c),h.computeVertexNormals(),h}function qg(s,t){const e=Xg(20261227),n={obstacles:t,campDefs:ji,animated:{}},i=Es(256,256,(L,H,w)=>{L.fillStyle="#1a5136",L.fillRect(0,0,H,w);const y=["#256844","#144430","#2f7b4f","#1e5c3c","#38895a","#0f3b2a"];for(let I=0;I<1700;I++){L.strokeStyle=y[e()*y.length|0],L.globalAlpha=.25+e()*.5,L.lineWidth=1;const z=e()*H,Z=e()*w;L.beginPath(),L.moveTo(z,Z),L.lineTo(z+(e()-.5)*4,Z-2-e()*5),L.stroke()}L.globalAlpha=1;for(let I=0;I<14;I++)L.fillStyle=e()>.5?"#7cd6a0":"#ffe08a",L.beginPath(),L.arc(e()*H,e()*w,1.3,0,6.3),L.fill()},{repeat:[11,24]}),r=Es(256,256,(L,H,w)=>{L.fillStyle="#6f7c69",L.fillRect(0,0,H,w);const y=4,I=4,z=H/I,Z=w/y,$=["#808b77","#74806c","#8a927e","#6a7565","#7c8672","#919987"];for(let nt=0;nt<y;nt++)for(let J=0;J<I;J++)L.fillStyle=$[e()*$.length|0],L.fillRect(J*z+1.5+(e()-.5)*2,nt*Z+1.5,z-3,Z-3),L.strokeStyle="rgba(35,48,36,0.35)",L.lineWidth=2,L.strokeRect(J*z+1.5,nt*Z+1.5,z-3,Z-3);for(let nt=0;nt<500;nt++)L.fillStyle=e()>.5?"rgba(255,255,255,0.05)":"rgba(20,30,20,0.09)",L.fillRect(e()*H,e()*w,2+e()*3,1+e()*2);L.strokeStyle="rgba(28,38,30,0.45)",L.lineWidth=1.5;for(let nt=0;nt<6;nt++){let J=e()*H,lt=e()*w;L.beginPath(),L.moveTo(J,lt);for(let xt=0;xt<4;xt++)J+=(e()-.5)*26,lt+=(e()-.5)*26,L.lineTo(J,lt);L.stroke()}for(const[nt,J]of[[0,26],[H-26,H]]){const lt=L.createLinearGradient(nt===0?0:H,0,nt===0?26:H-26,0);lt.addColorStop(0,"rgba(26,81,54,0.88)"),lt.addColorStop(1,"rgba(26,81,54,0)"),L.fillStyle=lt,L.fillRect(nt,0,J-nt,w);for(let xt=0;xt<26;xt++)L.fillStyle="rgba(47,123,79,0.8)",L.beginPath(),L.arc(nt===0?e()*24:H-e()*24,e()*w,2+e()*4,0,6.3),L.fill()}},{wrapT:!0}),o=Es(256,256,(L,H,w)=>{const y=L.createLinearGradient(0,0,H,w);y.addColorStop(0,"#145a7a"),y.addColorStop(.5,"#1e7fa2"),y.addColorStop(1,"#155f80"),L.fillStyle=y,L.fillRect(0,0,H,w);for(let I=0;I<34;I++){L.strokeStyle=`rgba(160,235,255,${.08+e()*.25})`,L.lineWidth=1+e()*2;const z=e()*w,Z=e()*H;L.beginPath(),L.moveTo(Z,z),L.bezierCurveTo(Z+20,z-5,Z+40,z+5,Z+64,z),L.stroke()}for(let I=0;I<28;I++)L.fillStyle="rgba(220,250,255,0.4)",L.fillRect(e()*H,e()*w,1+e()*5,1)},{repeat:[5,1.6]}),a=Es(256,128,(L,H,w)=>{L.fillStyle="#8d917f",L.fillRect(0,0,H,w);for(let y=0;y<2;y++)for(let I=0;I<5;I++)L.fillStyle=["#a3a691","#969b86","#8b907c","#aaad98"][e()*4|0],L.fillRect(I*(H/5)+2,y*(w/2)+2,H/5-4,w/2-4);L.fillStyle="rgba(224,190,110,0.65)",L.fillRect(0,0,H,5),L.fillRect(0,w-5,H,5)},{repeat:[1,2]}),c=new De({map:i,roughness:.94,metalness:0}),l=new Yt(new mn(82,158),c);l.rotation.x=-Math.PI/2,l.receiveShadow=!0,s.add(l);const h=new De({color:"#233c2c",roughness:.95}),d=new Yt(Tc(10.9,-63,63,2,.022,4),h);s.add(d);const u=new De({map:r,roughness:.9,metalness:.02,side:Ve}),m=new Yt(Tc(9.4,-63,63,2,.04,4),u);m.receiveShadow=!0,s.add(m);const g=-5.5,_=new De({map:o,color:"#a4e3f2",roughness:.16,metalness:.35,transparent:!0,opacity:.9}),p=new Yt(new mn(80,6.6),_);p.rotation.x=-Math.PI/2,p.position.set(0,.065,g),s.add(p),n.animated.riverTex=o;const f=new De({color:"#6f7d66",roughness:.95});for(const L of[-3.75,3.75]){const H=new Yt(new mn(80,1),f);H.rotation.x=-Math.PI/2,H.position.set(0,.052,g+L),s.add(H)}const b=St("#9aa08f",{roughness:.86}),v=St("#566158",{roughness:.9}),x=St("#e3b95f",{roughness:.3,metalness:.72}),T=new De({map:a,roughness:.82}),A=new Pt;s.add(A);for(let L=0;L<5;L++){const H=-10.3+L*2.05,w=ie(H),y=ve(A,new Pe(9.9,.26,2.12),T,[w,.13,H]);y.receiveShadow=!0;for(const I of[-1,1])ve(A,new Pe(.48,1,.5),b,[w+I*4.95,.5,H]),ve(A,new Pe(.6,.16,.62),x,[w+I*4.95,1.05,H]),ve(A,new Pe(.3,.2,2),b,[w+I*4.95,.72,H])}for(const[L,H]of[[-10.9,-1],[-10.9,1],[-.1,-1],[-.1,1]]){const w=ie(L)+H*4.95;ve(A,new Bt(.26,.4,1.9,8),v,[w,1,L]),ve(A,new Bt(.34,.28,.18,8),x,[w,2,L]),ve(A,new vn(.28,0),St("#8fe9ff",{emissive:"#5cd6ff",emissiveIntensity:2.2,roughness:.2}),[w,2.42,L],[0,0,0],[.8,1.3,.8]);const y=new si(new Wn({map:Cn("rgba(150,235,255,1)","rgba(70,190,255,0)"),transparent:!0,opacity:.8,depthWrite:!1,blending:sn}));y.position.set(w,2.42,L),y.scale.set(2.6,2.6,1),A.add(y)}for(const L of[-11.45,.45])ve(A,new Pe(10.2,.44,.5),v,[ie(L),.12,L]);const C=L=>Es(512,512,(H,w,y)=>{const I=w/2,z=y/2,Z=L===0?"#48b8ff":"#ff665c",$=L===0?"#1d4c9c":"#74222a",nt=H.createRadialGradient(I,z,10,I,z,w/2);nt.addColorStop(0,"#c8c9bc"),nt.addColorStop(.42,"#9da295"),nt.addColorStop(.6,"#727c72"),nt.addColorStop(.63,"#e9c16b"),nt.addColorStop(.72,$),nt.addColorStop(.9,"#35443f"),nt.addColorStop(.95,"#e9c16b"),nt.addColorStop(1,"#4b5b52"),H.fillStyle=nt,H.fillRect(0,0,w,y),H.strokeStyle="rgba(30,40,36,0.4)",H.lineWidth=2;for(let J=0;J<12;J++){const lt=J/12*Math.PI*2;H.beginPath(),H.moveTo(I+Math.cos(lt)*60,z+Math.sin(lt)*60),H.lineTo(I+Math.cos(lt)*w*.46,z+Math.sin(lt)*w*.46),H.stroke()}for(const[J,lt,xt]of[[w*.2,4,"#f2cf82"],[w*.32,6,Z],[w*.45,4,"#f2cf82"]])H.beginPath(),H.arc(I,z,J,0,Math.PI*2),H.strokeStyle=xt,H.lineWidth=lt,H.stroke();H.beginPath();for(let J=0;J<8;J++){const lt=J/8*Math.PI*2-Math.PI/2,xt=J%2?w*.12:w*.23;H.lineTo(I+Math.cos(lt)*xt,z+Math.sin(lt)*xt)}H.closePath(),H.fillStyle="rgba(242,207,130,0.5)",H.fill(),H.strokeStyle="#fff0bf",H.lineWidth=3,H.stroke()});for(const L of[0,1]){const H=Ir(L),w=new De({map:C(L),roughness:.62,metalness:.12}),y=new Yt(new Ln(8.6,56),w);y.rotation.x=-Math.PI/2,y.position.set(H.x,.048,H.z),y.receiveShadow=!0,s.add(y);const I=To(L),z=St(L===0?"#2b7ee8":"#d63f4a",{emissive:L===0?"#4fc4ff":"#ff6d5e",emissiveIntensity:.9,roughness:.18,metalness:.3,transparent:!0,opacity:.86});ve(s,new Bt(3.2,3.4,.16,24),v,[I.x,.09,I.z]),ve(s,new Bt(2.8,2.8,.1,24),z,[I.x,.19,I.z]),ve(s,new nn(3.2,.12,6,32),x,[I.x,.2,I.z],[Math.PI/2,0,0]);for(let $=0;$<5;$++){const nt=$/5*Math.PI*2+.4,J=I.x+Math.cos(nt)*3.9,lt=I.z+Math.sin(nt)*3.9;ve(s,new Bt(.24,.34,1.5,6),b,[J,.8,lt]),ve(s,new vn(.24,0),z,[J,1.82,lt],[0,0,0],[.8,1.3,.8])}const Z=new si(new Wn({map:Cn(L===0?"rgba(140,220,255,1)":"rgba(255,170,140,1)","rgba(0,0,0,0)"),transparent:!0,opacity:.6,depthWrite:!1,blending:sn}));Z.position.set(I.x,1.2,I.z),Z.scale.set(8,8,1),s.add(Z),n.obstacles.push({x:H.x,z:H.z,r:2.7},{x:I.x,z:I.z,r:2.35,isFountain:!0})}for(const L of ji){const H=L.type==="red"?"#ff7b3d":"#54dcff",w=new Yt(new Ln(3.6,28),new De({color:L.type==="red"?"#4d4034":"#31464c",roughness:.96}));w.rotation.x=-Math.PI/2,w.position.set(L.x,.047,L.z),s.add(w),ve(s,Sh(.84,1,40),we(H,{opacity:.5,additive:!0}),[L.x,.075,L.z],[-Math.PI/2,0,0],3.55).castShadow=!1;for(let I=0;I<6;I++){const z=I/6*Math.PI*2+.3,Z=3.35+I%2*.22,$=L.x+Math.cos(z)*Z,nt=L.z+Math.sin(z)*Z,J=.65+I%3*.3;ve(s,new Bt(.24,.4,J,6),v,[$,J/2,nt],[.08*(I%2?1:-1),z,.1]),ve(s,new vn(.13,0),we(H,{opacity:.85,additive:!0}),[$,J+.16,nt],[0,z,0],[.8,1.3,.8]).castShadow=!1}const y=L.z+(L.z>0?-3.9:3.9);ve(s,new Bt(.07,.1,2.8,6),v,[L.x,1.4,y]),ve(s,new Pe(.9,.6,.05),St(L.type==="red"?"#8f2f25":"#1f5a8f",{roughness:.8,side:Ve}),[L.x+.45,2.35,y]),ve(s,new vn(.15,0),St(H,{emissive:H,emissiveIntensity:1.8}),[L.x,2.95,y])}for(const L of[-46,-33,-11,10,33,46])for(const H of[-1,1]){const w=ie(L)+H*8.2,y=L+(H>0?.8:-.8);n.obstacles.push({x:w,z:y,r:.95});const I=2.2+((L*7+H*13)%17+17)%17*.13;if(ve(s,new Bt(1,1.25,.38,8),v,[w,.19,y]),ve(s,new Bt(.62,.72,.25,8),b,[w,.5,y]),ve(s,new Bt(.5,.58,I,8),b,[w,.62+I/2,y],[.04*H,.3,.05*H]),ve(s,new nn(.57,.085,6,14),x,[w,.95,y],[Math.PI/2,0,0]),ve(s,new Bt(.58,.5,.24,8),x,[w+.03*H,.62+I+.05,y]),ve(s,new Ue(.48,.7,6),b,[w+.04,.95+I+.3,y],[.1,.4,.14],[1,1,.85]),(H+Math.round(L))%2===0){const z=St("#ffdd8a",{emissive:"#ffc75c",emissiveIntensity:2,roughness:.2});ve(s,new vn(.34,0),z,[w-H*.2,1.05+I+.55,y],[0,.4,0],[.7,1.35,.7]);const Z=new si(new Wn({map:Cn("rgba(255,225,150,1)","rgba(255,180,70,0)"),transparent:!0,opacity:.75,depthWrite:!1,blending:sn}));Z.position.set(w-H*.2,1.05+I+.55,y),Z.scale.set(3.6,3.6,1),s.add(Z)}ve(s,new Pe(.3,1.7,.9),v,[w+.75*H,.75,y+.45],[.3,.5,.45*H])}const R=new Ne,S=new It,M=(L,H,w=7.7,y=4.8,I=4.6)=>{if(Math.abs(L-ie(H))<w||Math.abs(L)>28.5||Math.abs(H)>61.5)return!1;for(const z of ji)if(Math.hypot(L-z.x,H-z.z)<y)return!1;for(const z of n.obstacles)if(Math.hypot(L-z.x,H-z.z)<Math.max(I,z.r+1.2))return!1;for(const z of[Rs(0,"outer"),Rs(0,"inner"),Rs(1,"outer"),Rs(1,"inner"),Ir(0),Ir(1)])if(Math.hypot(L-z.x,H-z.z)<I+1.8)return!1;return!0},P=(L,H,w,y,I,z,Z,$,nt,J)=>{R.position.set(w,y,I),R.rotation.set(0,nt,0),R.scale.set(z,Z,$),R.updateMatrix(),L.setMatrixAt(H,R.matrix),J&&L.setColorAt(H,S.set(J))},D=[];for(let L=0;L<900&&D.length<74;L++){const H=-28+e()*56,w=-60+e()*120;w>-12.5&&w<1.2||M(H,w,7.8,5,4.4)&&(D.some(y=>Math.hypot(y.x-H,y.z-w)<2.5)||D.push({x:H,z:w,h:2+e()*2.6,s:.75+e()*.65,c:e(),ry:e()*6.28}))}for(const L of D)n.obstacles.push({x:L.x,z:L.z,r:.55*L.s});const V=new De({color:"#6a4b36",roughness:.95,flatShading:!0}),G=new De({color:"#ffffff",roughness:.9,flatShading:!0}),W=new Yi(new Bt(.24,.42,1,6),V,D.length),K=new Yi(new Or(1.35,1),G,D.length*2),tt=["#1e6d4a","#2b8358","#399765","#206b57","#27795a","#44a36e","#1c6046"];D.forEach((L,H)=>{const w=2.4+L.h*.55;P(W,H,L.x,w/2,L.z,L.s,w,L.s,L.ry,null);const y=tt[L.c*tt.length|0];P(K,H*2,L.x,w+.25*L.s,L.z,1.15*L.s,.95*L.s,1.15*L.s,L.ry,y),P(K,H*2+1,L.x+Math.cos(L.ry)*.7*L.s,w+.95*L.s,L.z+Math.sin(L.ry)*.7*L.s,.8*L.s,.72*L.s,.8*L.s,L.ry+1.2,tt[(L.c*3.7+.23)%1*tt.length|0])}),W.instanceMatrix.needsUpdate=!0,K.instanceMatrix.needsUpdate=!0,K.instanceColor&&(K.instanceColor.needsUpdate=!0),s.add(W,K);const Y=[];for(let L=0;L<600&&Y.length<78;L++){const H=-56+e()*112,w=e()>.5?1:-1,y=ie(H)+w*(5.5+e()*2.7);H>-11.8&&H<.6||M(y,H,5.3,4.6,2.8)&&(Math.abs(y-ie(H))<5.25||Y.push({x:y,z:H,s:.65+e()*.55,c:e(),ry:e()*6.28}))}const ot=new Yi(new Or(.85,1),new De({color:"#ffffff",roughness:.95,flatShading:!0}),Y.length),_t=["#2b8358","#37935f","#3ea26a","#246f52","#55a86d"];Y.forEach((L,H)=>P(ot,H,L.x,.48*L.s,L.z,L.s*1.15,L.s*.82,L.s,L.ry,_t[L.c*_t.length|0])),ot.instanceColor&&(ot.instanceColor.needsUpdate=!0),s.add(ot);const Rt=[];for(let L=0;L<400&&Rt.length<42;L++){const H=-27+e()*54,w=-59+e()*118;if(Math.abs(w+5.5)<2.4||Math.abs(H-ie(w))<5.6||Math.abs(w+5.5)<4.3&&Math.abs(H)<6.5||Math.abs(H-ie(w))>15&&Math.abs(w)>55||ji.some(z=>Math.hypot(H-z.x,w-z.z)<4.4)||n.obstacles.some(z=>Math.hypot(H-z.x,w-z.z)<z.r+1.1))continue;const I=.5+e()*.95;Rt.push({x:H,z:w,s:I,r:e()*6.28,c:e()}),Math.abs(H)<23&&n.obstacles.push({x:H,z:w,r:I*.62})}const Ht=new Yi(new Gr(.8,0),new De({color:"#ffffff",roughness:.95,flatShading:!0}),Rt.length*2),oe=["#7f8e8c","#6a7b7c","#8f9b94","#5d706f","#788a7e"];Rt.forEach((L,H)=>{P(Ht,H*2,L.x,.42*L.s,L.z,L.s,L.s*.8,L.s,L.r,oe[L.c*oe.length|0]),P(Ht,H*2+1,L.x+.55*L.s,.26*L.s,L.z+.3*L.s,L.s*.55,L.s*.5,L.s*.55,L.r+1,oe[(L.c*2.3+.2)%1*oe.length|0])}),Ht.instanceColor&&(Ht.instanceColor.needsUpdate=!0),s.add(Ht);const he=[];for(let L=0;L<500&&he.length<110;L++){const H=e()>.5?-9.4+e()*.8:-1.9+e()*.8,w=-26+e()*52;Math.abs(w-ie(H))<6.2||he.push({x:w,z:H,h:.8+e()*1,ry:e()*6.28,c:e()})}const ee=new Yi(new Ue(.07,1,5),new De({color:"#ffffff",roughness:.9,flatShading:!0}),he.length),j=["#3d8a5d","#2d7450","#4c9c68","#6aa86b"];he.forEach((L,H)=>P(ee,H,L.x,.25+L.h*.5,L.z,1,L.h,1,L.ry,j[L.c*j.length|0])),ee.instanceColor&&(ee.instanceColor.needsUpdate=!0),s.add(ee);const et=[];for(let L=0;L<400&&et.length<130;L++){const H=-56+e()*112,w=ie(H)+(e()>.5?1:-1)*(5+e()*16);Math.abs(H+5.5)<3.6||ji.some(y=>Math.hypot(w-y.x,H-y.z)<3.7)||Math.abs(w-ie(H))<4.9||et.push({x:w,z:H,s:.7+e()*.8,c:e(),h:.08+e()*.2})}const vt=new Yi(new vn(.13,0),new ds({color:"#ffffff"}),et.length),Ft=["#ffe38d","#8ef0ff","#ff9bd2","#b7f7d0","#ffd36b"];et.forEach((L,H)=>P(vt,H,L.x,L.h,L.z,L.s,L.s,L.s,L.c*6,Ft[L.c*Ft.length|0])),vt.instanceColor&&(vt.instanceColor.needsUpdate=!0),s.add(vt);const bt=190,jt=new Float32Array(bt*3),Le=new Float32Array(bt*3),U=new Float32Array(bt),le=new Float32Array(bt*3),zt=new It("#ffe38a"),Ut=new It("#8ff3ff"),wt=new It("#b9ffcb");for(let L=0;L<bt;L++){const H=-58+Math.random()*116,w=ie(H)+(Math.random()-.5)*44,y=.5+Math.random()*4.2;le[L*3]=w,le[L*3+1]=y,le[L*3+2]=H,U[L]=Math.random()*6.28;const I=e()>.66?e()>.5?Ut:wt:zt;Le[L*3]=I.r,Le[L*3+1]=I.g,Le[L*3+2]=I.b}jt.set(le);const fe=new Fe;fe.setAttribute("position",new $e(jt,3)),fe.setAttribute("color",new $e(Le,3));const Et=new Wo({size:.22,map:Cn("rgba(255,255,255,1)","rgba(255,255,255,0)"),transparent:!0,opacity:.9,vertexColors:!0,depthWrite:!1,blending:sn,sizeAttenuation:!0}),Gt=new jc(fe,Et);return s.add(Gt),n.animated.fireflies={points:Gt,base:le,seeds:U},n}const ye=(s,t,e)=>Math.max(t,Math.min(e,s)),Ac=(s,t,e)=>s+(t-s)*e,La=s=>document.getElementById(s),ke=(s=0,t=0)=>new ft(s,t),Rc={Marksman:["swift_boots","wind_chaser","immortal_blade","bloodlust_axe","vampire_scythe","titan_plate"],Fighter:["bloodlust_axe","ogre_armor","immortal_blade","swift_boots","titan_plate","vampire_scythe"],Mage:["arcane_staff","crystal_tome","swift_boots","oracle_cloak","titan_plate","vampire_scythe"],Tank:["ogre_armor","titan_plate","oracle_cloak","swift_boots","immortal_blade","vampire_scythe"],Assassin:["swift_boots","bloodlust_axe","immortal_blade","vampire_scythe","wind_chaser","titan_plate"],Support:["arcane_staff","swift_boots","crystal_tome","oracle_cloak","titan_plate","bloodlust_axe"]},$g=[[-4.1,41],[3.9,40.4],[-2,43.4],[2.3,42.8]];class Yg{constructor({renderer:t,audio:e,portraits:n,selectedHeroId:i,onExit:r,onRematch:o}){this.renderer=t,this.audio=e,this.portraits=n||{},this.selectedHeroId=i||"liora",this.onExit=r,this.onRematch=o,this.scene=new Go,this.scene.background=new It("#0c3436"),this.scene.fog=new Hr("#0c3436",46,92),this.camera=new Je(42,1.6,.1,170),this.camera.position.set(0,22,62),this.canvas=t.domElement,this.active=!0,this.disposed=!1,this.ended=!1,this.paused=!1,this.modal=null,this.scoreTab=!1,this.time=0,this.matchTime=0,this.frame=0,this.uiAcc=0,this.minimapAcc=0,this.idSeq=1,this.teamKills=[0,0],this.firstBlood=!1,this.shake=0,this.winner=null,this.endReason="",this.camTarget=new N(ie(44),0,40),this.camLook=new N(ie(44),0,40),this.heroes=[],this.minions=[],this.towers={0:{},1:{}},this.cores={},this.structures=[],this.monsters=[],this.projectiles=[],this.zones=[],this.floats=[],this.floatPool=[],this.feedEls=[],this.announce={cur:null,until:0,queue:[]},this.nextWaveAt=.9,this.waveNo=0,this.autoPlay=!1,this.keys=new Set,this.joy={x:0,y:0,active:!1,id:null,cx:0,cy:0,radius:40},this.mouseNDC=new ft(0,0),this.aim=ke(0,28),this.touchMode=!1,this.hasMouseAim=!1,this.raycaster=new Yu,this.groundPlane=new ti(new N(0,1,0),0),this._v=new N,this._v2=new N,this._bound=[],this.dom={};for(const a of["world-bars","float-layer","minimap","score-blue","score-red","game-timer","hud-kda","hud-gold","hud-cs","kill-feed","announce","announce-main","announce-sub","game-hint","joystick","joy-knob","hero-hud","hud-portrait","hud-level","hud-hero-name","hud-role","hud-hp-fill","hud-hp-text","hud-mp-fill","hud-mp-text","hud-xp-fill","hud-xp-text","buff-bar","btn-recall","btn-heal","btn-attack","recall-cd","heal-cd","channel-bar","channel-text","channel-fill","respawn-overlay","respawn-count","respawn-time","respawn-tip","btn-pause","btn-shop","btn-score-toggle","btn-pause-resume","btn-pause-surrender","btn-pause-quit","modal-pause","modal-shop","modal-score","modal-end","shop-close","shop-gold","shop-grid","score-close","score-body","score-sub","end-title","end-sub","end-kda","end-gold","end-damage","end-time","end-score","end-hero","end-again","end-lobby","pause-score-line","shop-hint","respawn-icon"])this.dom[a.replace(/-([a-z])/g,(c,l)=>l.toUpperCase())]=La(a);this._initLights(),this._initWorld(),this._initStructures(),this._initHeroes(),this.player&&this.aim.set(this.player.pos.x,this.player.pos.y-6),this._initMonsters(),this._initAimIndicator(),this._initFloatPool(),this._initUI(),this._bindEvents();try{(window.matchMedia?.("(pointer: coarse)").matches||(navigator.maxTouchPoints||0)>0)&&this._setTouchMode(!0)}catch{}for(let a=0;a<24;a++)this._step(.05);this._snapCamera(),this.resize(),this._updateUI(.016)}_initLights(){this.scene.add(new jo(13234175,1456941,1.25));const t=new wi(16773328,2.55);t.castShadow=!0,t.shadow.mapSize.set(1024,1024),t.shadow.camera.left=-22,t.shadow.camera.right=22,t.shadow.camera.top=24,t.shadow.camera.bottom=-24,t.shadow.camera.near=1,t.shadow.camera.far=70,t.shadow.bias=-7e-4,t.shadow.normalBias=.04,this.scene.add(t,t.target),this.sun=t;const e=new wi(7854591,.9);e.position.set(-14,10,-18),this.scene.add(e)}_initWorld(){this.obstacles=[],this.world=qg(this.scene,this.obstacles);const t={0:To(0),1:To(1)};this.fountains=t}_initAimIndicator(){const t=new Pt,e=new Yt(new Gn(.62,.78,32),we("#ffe08a",{opacity:.9}));e.rotation.x=-Math.PI/2;const n=new Yt(new Ln(.14,16),we("#fff2c4",{opacity:.9}));n.rotation.x=-Math.PI/2;const i=new Yt(new Gn(.28,.33,24),we("#ffe08a",{opacity:.5}));i.rotation.x=-Math.PI/2;const r=new Yt(new Ue(.2,.46,3),we("#ffe08a",{opacity:.85}));r.rotation.x=Math.PI/2,r.position.set(0,.02,.98),r.rotation.z=Math.PI,t.add(e,n,i,r),t.position.y=.1,this.scene.add(t),this.aimIndicator=t}_initFloatPool(){for(let t=0;t<44;t++){const e=document.createElement("div");e.className="float-num",this.dom.floatLayer.appendChild(e),this.floatPool.push({el:e,busy:!1})}}resize(){const t=window.innerWidth,e=window.innerHeight;this.camera.aspect=t/e,this.portrait=this.camera.aspect<.8,this.camera.fov=this.portrait?45:42,this.camera.updateProjectionMatrix(),this.viewW=t,this.viewH=e}_snapCamera(){const t=this.player;if(!t)return;const e=this.portrait?{y:27.5,z:23,look:3.8}:{y:21.5,z:17.5,look:4.6};this.camTarget.set(t.pos.x,e.y,t.pos.y+e.z),this.camLook.set(t.pos.x+t.facing.x*1.4,.6,t.pos.y-e.look),this.camera.position.copy(this.camTarget),this.camera.lookAt(this.camLook)}_on(t,e,n,i){t.addEventListener(e,n,i),this._bound.push([t,e,n,i])}_setTouchMode(t){this.touchMode=!!t,document.body.classList.toggle("touch-mode",!!t)}dispose(){if(!this.disposed){this.disposed=!0,this.active=!1;for(const[t,e,n,i]of this._bound)t.removeEventListener(e,n,i);this._bound=[],this._resetJoystick();for(const t of this.heroes)this.dom.worldBars.removeChild(t.barEl),vi(t.model),this.scene.remove(t.model);for(const t of this.minions)t.barEl?.parentNode&&t.barEl.remove(),this.scene.remove(t.model);for(const t of this.structures)this.dom.worldBars.removeChild(t.barEl),vi(t.model),this.scene.remove(t.model);for(const t of this.monsters)this.dom.worldBars.removeChild(t.barEl),vi(t.model),this.scene.remove(t.model);for(const t of this.projectiles)this.scene.remove(t.group);for(const t of this.zones)this.scene.remove(t.group);for(const t of this.floatPool)t.el.remove();this.dom.killFeed.innerHTML="",this.feedEls=[];for(const t of[this.dom.modalPause,this.dom.modalShop,this.dom.modalScore,this.dom.modalEnd])t?.classList.remove("show");this.dom.respawnOverlay?.classList.remove("show"),this.dom.channelBar?.classList.remove("show"),this.dom.announce?.classList.remove("show"),this.aimIndicator?.parent?.remove(this.aimIndicator),document.body.classList.remove("touch-mode"),vi(this.scene)}}_initStructures(){for(const t of[0,1]){for(const i of["outer","inner"]){const r=Rs(t,i),o=i==="outer"?2500:2900,a={id:this.idSeq++,kind:"tower",team:t,tier:i,pos:ke(r.x,r.z),radius:1.65,hp:o,maxHp:o,dead:!1,invulnerable:!1,range:Pa,nextAttackAt:0,target:null,retargetAt:0,barY:8,model:kg(t),name:i==="outer"?"Outer Tower":"Inner Tower",hitFlash:0,deadAt:0,lastHitTime:-10};a.model.position.set(r.x,0,r.z),this.scene.add(a.model),a.model.traverse(h=>{h.isMesh&&(h.castShadow=!1)}),this.obstacles.push({x:r.x,z:r.z,r:1.75,structure:!0});const c=we(t===0?"#54c8ff":"#ff635c",{opacity:.34,additive:!0}),l=new Yt(new Gn(Pa-.18,Pa,72),c);l.rotation.x=-Math.PI/2,l.position.set(r.x,.13,r.z),l.visible=!1,this.scene.add(l),a.rangeRing=l,this.towers[t][i]=a,this.structures.push(a),this._createBar(a)}const e=Ir(t),n={id:this.idSeq++,kind:"core",team:t,pos:ke(e.x,e.z),radius:2.75,hp:4200,maxHp:4200,dead:!1,invulnerable:!0,barY:9.6,model:Og(t),name:t===0?"Dawn Core":"Ember Core",hitFlash:0,deadAt:0,lastHitTime:-10};n.model.position.set(e.x,0,e.z),this.scene.add(n.model),n.model.traverse(i=>{i.isMesh&&(i.castShadow=!1)}),this.cores[t]=n,this.structures.push(n),this._createBar(n)}this._refreshInvulnerability()}_refreshInvulnerability(){for(const t of[0,1]){const e=this.towers[t],n=this.cores[t];e.outer.invulnerable!==!1&&(e.outer.invulnerable=!1);const i=!e.outer.dead;e.inner.invulnerable!==i&&(e.inner.invulnerable=i);const r=!e.inner.dead;n.invulnerable!==r&&(n.invulnerable=r);for(const o of[e.outer,e.inner,n])o.barEl&&this._refreshBar(o)}}_createBar(t){const e=document.createElement("div");return t.kind==="hero"?(e.className=`wbar hero team-${t.team} ${t.isPlayer?"is-player ally":t.team===this.player?.team?"ally":"enemy"}`,e.innerHTML=`<div class="wbar-top">${t.isPlayer?'<em class="you">YOU</em>':""}<span class="wlv">1</span><span class="wname">${t.hero.name}</span></div><div class="wbar-hp"><i></i><b class="wsh"></b></div><div class="wbar-mp"><i></i></div>`):t.kind==="monster"?(e.className=`wbar monster ${t.buffType}`,e.innerHTML=`<div class="wbar-top"><span class="wlv buff">${t.buffType==="red"?"DMG":"CDR"}</span><span class="wname">${t.name}</span></div><div class="wbar-hp"><i></i></div>`):(e.className=`wbar ${t.kind} team-${t.team}`,e.innerHTML=`<div class="wbar-top"><span class="wname">${t.name}</span><span class="wtag"></span></div><div class="wbar-hp"><i></i><b class="wsh"></b></div>`),this.dom.worldBars.appendChild(e),t.barEl=e,t.barFill=e.querySelector(".wbar-hp > i"),t.barSh=e.querySelector(".wsh"),t.barMpFill=e.querySelector(".wbar-mp > i"),t.barLv=e.querySelector(".wlv"),t.barTag=e.querySelector(".wtag"),e}_initHeroes(){const t=Wr.filter(o=>o.id!==this.selectedHeroId).map(o=>o.id),e=[this.selectedHeroId,...t.slice(0,4)],n=[t[4],...t.slice(0,4)],i=41;this._createHero(e[0],0,!0,ie(i),i,0),$g.forEach(([o,a],c)=>this._createHero(e[c+1],0,!1,ie(a)+o,a,c+1));const r=[[3.9,41.6],[-3.8,41],[2.1,44],[-2.2,43.4],[0,41.2]];n.forEach((o,a)=>{const[c,l]=r[a];this._createHero(o,1,!1,ie(-l)+c,-l,a+5)}),this.blueRoster=e,this.redRoster=n}_createHero(t,e,n,i,r,o){const a=ri[t],c=Qo(t,{lobby:!1});c.scale.setScalar(1.2),c.position.set(i,0,r);const l=ke(0,e===0?-1:1);c.rotation.y=Math.atan2(l.x,l.y),c.traverse(d=>{d.isMesh&&(d.castShadow=n)}),this.scene.add(c);const h={id:this.idSeq++,kind:"hero",heroId:t,hero:a,team:e,isPlayer:n,name:a.name,slot:o,pos:ke(i,r),facing:l,radius:.64,level:1,xp:0,gold:500,goldEarned:500,items:[],kills:0,deaths:0,assists:0,cs:0,damageDealt:0,streak:0,dead:!1,respawnAt:0,deathAnim:0,stunUntil:0,slowUntil:0,slowPct:0,hasteUntil:0,hastePct:0,shield:0,shieldUntil:0,hot:null,channel:null,dash:null,attackCooldown:0,attackAnim:0,castAnim:0,castLockUntil:0,flashT:0,cds:[0,0,0],cdMax:[1,1,1],healCd:0,recallCd:0,buffs:{redUntil:0,blueUntil:0},lastDamagedTime:-99,lastDealtTime:-99,contributors:new Map,moving:!1,moveInput:ke(),model:c,barY:3.25,stats:{},maxHp:1,maxMp:1,hp:1,mp:1,shopCount:0,ai:{laneSide:[.5,2.4,-2.2,1.5,-1,0][o%6],retargetAt:0,nextSkillAt:0,shopAt:1+Math.random()*2.5,retreat:!1,strafeDir:Math.random()>.5?1:-1,target:null,seed:Math.random()*6}};this._recalcStats(h,!0),this.heroes.push(h),this._createBar(h),n&&(this.player=h)}_recalcStats(t,e=!1){const n=t.hero.base,i=t.level-1,r=t.stats;r.maxHp=n.hp+n.hpLv*i,r.maxMp=n.mp+n.mpLv*i,r.attack=n.attack+n.attackLv*i,r.power=n.power+n.powerLv*i,r.armor=n.armor+n.armorLv*i,r.mr=n.mr+n.mrLv*i,r.attackSpeed=n.attackSpeed+(n.attackSpeedLv||0)*i,r.range=n.range,r.moveSpeed=n.moveSpeed,r.cdr=0,r.lifesteal=0,r.moveSpeedPct=0,r.mpRegen=(n.mpRegen||2.2)+(n.mpRegen||2.2)*.09*i;for(const o of t.items){const a=o.stats;r.maxHp+=a.maxHp||0,r.maxMp+=a.maxMp||0,r.attack+=a.attack||0,r.power+=a.power||0,r.armor+=a.armor||0,r.mr+=a.mr||0,r.attackSpeed+=a.attackSpeed||0,r.cdr+=a.cdr||0,r.lifesteal+=a.lifesteal||0,r.moveSpeedPct+=a.moveSpeedPct||0}if(r.moveSpeed*=1+r.moveSpeedPct,r.cdr=Math.min(.4,r.cdr),r.attackSpeed=Math.min(2.7,r.attackSpeed),e)t.maxHp=r.maxHp,t.maxMp=r.maxMp,t.hp=r.maxHp,t.mp=r.maxMp;else{const o=r.maxHp-t.maxHp,a=r.maxMp-t.maxMp;t.maxHp=r.maxHp,t.maxMp=r.maxMp,o>0&&(t.hp+=o),a>0&&(t.mp+=a),t.hp=Math.min(t.maxHp,t.hp),t.mp=Math.min(t.maxMp,t.mp)}}_initMonsters(){for(const t of ji){const e=Gg(t.type);e.position.set(t.x,0,t.z),e.rotation.y=t.z>0?Math.PI:0,e.traverse(i=>{i.isMesh&&(i.castShadow=!1)}),this.scene.add(e);const n={id:this.idSeq++,kind:"monster",team:-1,neutral:!0,camp:t,buffType:t.type,pos:ke(t.x,t.z),home:ke(t.x,t.z),radius:1.15,hp:860,maxHp:860,attack:40,range:2.9,attackSpeed:.8,moveSpeed:4.6,attackCooldown:0,attackAnim:0,state:"idle",target:null,dead:!1,respawnAt:0,deathAnim:0,model:e,barY:4.1,name:t.type==="red"?"Infernal Golem":"Azure Sentinel",buffTypeLabel:t.type==="red"?"DMG":"CDR",def:18,lastProvoked:-99,facing:ke(0,1),moving:!1};this.scene.add(e),this.monsters.push(n),this._createBar(n)}}_initUI(){const t=this.player,e=t.hero;this.dom.hudPortrait.innerHTML=es(e,this.portraits,"hud-avatar"),this.dom.hudHeroName.textContent=e.name,this.dom.hudRole.textContent=e.role.toUpperCase(),this.dom.heroHud.style.setProperty("--accent",e.look.accent),this.dom.respawnIcon.innerHTML=es(e,this.portraits,"respawn-avatar"),document.querySelectorAll("[data-ic]").forEach(n=>{n.innerHTML=fn(n.dataset.ic)}),this.skillBtns=[...document.querySelectorAll(".skill-btn")];for(const n of this.skillBtns){const i=Number(n.dataset.skill),r=e.skills[i];n.querySelector(".skill-ic").innerHTML=fn(r.icon),n.querySelector(".skill-name").textContent=r.name,n.querySelector(".skill-cost").textContent=r.mana,n.style.setProperty("--sc",r.color),n.classList.add(`s${i}`)}this.dom.gameHint.innerHTML='<span class="hint-desktop">WASD move · Mouse aim · Click / Space attack · Q E R skills · F Regen · B Recall · P Shop · Tab Scores · Esc Menu</span><span class="hint-touch">Left stick to move · Right buttons to cast · Push with minions and shatter the enemy Core</span>',this.dom.endHero.innerHTML=es(e,this.portraits,"end-avatar"),this.dom.endHero.insertAdjacentHTML("beforeend",`<div><b>${e.name}</b><span>${e.title} · ${e.role}</span></div>`),this.dom.scoreBlue.textContent="0",this.dom.scoreRed.textContent="0",this.dom.minimap.width=280,this.dom.minimap.height=360,this.mm=this.dom.minimap.getContext("2d")}_bindEvents(){this._on(window,"keydown",n=>this._onKeyDown(n)),this._on(window,"keyup",n=>this._onKeyUp(n)),this._on(window,"blur",()=>{this.keys.clear(),this._resetJoystick()}),this._on(window,"pointerdown",n=>{n.pointerType==="touch"&&this._setTouchMode(!0)},!0),this._on(this.canvas,"pointermove",n=>this._onPointerMove(n)),this._on(this.canvas,"pointerdown",n=>this._onCanvasDown(n)),this._on(this.canvas,"contextmenu",n=>n.preventDefault());const t=this.dom.joystick;this._on(t,"pointerdown",n=>{if(this.modal||this.ended)return;n.preventDefault();const i=t.getBoundingClientRect();this.joy.cx=i.left+i.width/2,this.joy.cy=i.top+i.height/2,this.joy.radius=i.width*.34,this.joy.id=n.pointerId,this.joy.active=!0;try{t.setPointerCapture(n.pointerId)}catch{}this._joyMove(n)}),this._on(t,"pointermove",n=>{this.joy.active&&n.pointerId===this.joy.id&&(n.preventDefault(),this._joyMove(n))});const e=n=>{n.pointerId===this.joy.id&&this._resetJoystick()};this._on(t,"pointerup",e),this._on(t,"pointercancel",e);for(const n of this.skillBtns)this._on(n,"pointerdown",i=>{i.preventDefault(),!(this.modal||this.ended)&&this.playerCast(Number(n.dataset.skill),i.pointerType==="touch"||this.touchMode)});this._on(this.dom.btnAttack,"pointerdown",n=>{n.preventDefault(),!(this.modal||this.ended)&&this.playerBasicAttack(!0,n.pointerType==="touch"||this.touchMode)}),this._on(this.dom.btnHeal,"pointerdown",n=>{n.preventDefault(),!(this.modal||this.ended)&&this.playerHeal()}),this._on(this.dom.btnRecall,"pointerdown",n=>{n.preventDefault(),!(this.modal||this.ended)&&this.playerRecall()}),this._on(this.dom.btnPause,"click",()=>{!this.modal&&!this.ended&&this.openModal("pause")}),this._on(this.dom.btnShop,"click",()=>{!this.modal&&!this.ended&&this.openModal("shop")}),this._on(this.dom.btnScoreToggle,"click",()=>{this.ended||(this.modal==="score"?(this.scoreTab=!1,this.closeModal()):this.modal||(this.scoreTab=!1,this.openModal("score")))}),this._on(this.dom.btnPauseResume,"click",()=>this.closeModal()),this._on(this.dom.btnPauseSurrender,"click",()=>{this.ended||(this.closeModal(),this._endMatch(ws(this.player.team),"surrender"))}),this._on(this.dom.btnPauseQuit,"click",()=>this.onExit?.()),this._on(this.dom.shopClose,"click",()=>this.closeModal()),this._on(this.dom.scoreClose,"click",()=>this.closeModal()),this._on(this.dom.endAgain,"click",()=>this.onRematch?.()),this._on(this.dom.endLobby,"click",()=>this.onExit?.()),this._on(this.dom.shopGrid,"click",n=>{const i=n.target.closest("[data-buy]");i&&!i.disabled&&this._buyPlayerItem(i.dataset.buy)})}_onKeyDown(t){if(!this.active)return;const e=t.code;if(e==="Escape"){if(t.preventDefault(),this.ended)return;this.modal?this.closeModal():this.openModal("pause");return}if(!this.ended){if(e==="Tab"){if(t.preventDefault(),this.modal==="score"||this.modal)return;this.scoreTab=!0,this.openModal("score");return}if(!this.modal){switch(e){case"KeyQ":case"Digit1":t.repeat||this.playerCast(0,!1),t.preventDefault();return;case"KeyE":case"Digit2":t.repeat||this.playerCast(1,!1),t.preventDefault();return;case"KeyR":case"Digit3":t.repeat||this.playerCast(2,!1),t.preventDefault();return;case"Space":t.preventDefault(),t.repeat||this.playerBasicAttack(!0,!1);return;case"KeyF":t.repeat||this.playerHeal();return;case"KeyB":t.repeat||this.playerRecall();return;case"KeyP":case"KeyV":t.repeat||this.openModal("shop");return}this.keys.add(e)}}}_onKeyUp(t){this.keys.delete(t.code),t.code==="Tab"&&this.scoreTab&&this.modal==="score"&&(this.scoreTab=!1,this.closeModal())}_onPointerMove(t){if(t.pointerType!=="mouse")return;this.touchMode&&this._setTouchMode(!1),this.hasMouseAim=!0;const e=this.canvas.getBoundingClientRect();this.mouseNDC.x=(t.clientX-e.left)/e.width*2-1,this.mouseNDC.y=-((t.clientY-e.top)/e.height)*2+1,this._updateAimFromMouse()}_onCanvasDown(t){if(!(this.modal||this.ended)&&t.pointerType==="mouse"&&t.button===0){this.hasMouseAim=!0;const e=this.canvas.getBoundingClientRect();this.mouseNDC.x=(t.clientX-e.left)/e.width*2-1,this.mouseNDC.y=-((t.clientY-e.top)/e.height)*2+1,this._updateAimFromMouse(),this.playerBasicAttack(!0,!1)}}_updateAimFromMouse(){this.raycaster.setFromCamera(this.mouseNDC,this.camera);const t=this.raycaster.ray.intersectPlane(this.groundPlane,this._v);t&&(this.aim.x=ye(t.x,Jt.minX,Jt.maxX),this.aim.y=ye(t.z,Jt.minZ,Jt.maxZ))}_joyMove(t){let e=t.clientX-this.joy.cx,n=t.clientY-this.joy.cy;const i=Math.hypot(e,n),r=this.joy.radius||40;i>r&&(e*=r/i,n*=r/i),this.joy.x=e/r,this.joy.y=n/r,this.dom.joyKnob.style.transform=`translate(${e}px, ${n}px)`}_resetJoystick(){this.joy.x=0,this.joy.y=0,this.joy.active=!1,this.joy.id=null,this.dom.joyKnob&&(this.dom.joyKnob.style.transform="translate(0px, 0px)")}_playerInput(){let t=0,e=0;const n=this.keys;(n.has("KeyW")||n.has("ArrowUp"))&&(e-=1),(n.has("KeyS")||n.has("ArrowDown"))&&(e+=1),(n.has("KeyA")||n.has("ArrowLeft"))&&(t-=1),(n.has("KeyD")||n.has("ArrowRight"))&&(t+=1),Math.hypot(this.joy.x,this.joy.y)>.14&&(t+=this.joy.x,e+=this.joy.y);const i=Math.hypot(t,e);return i>1&&(t/=i,e/=i),{x:t,z:e,len:Math.min(1,i)}}_dist(t,e,n,i){return Math.hypot(t-n,e-i)}_nearPlayer(t,e,n=28){return!!this.player&&this._dist(t,e,this.player.pos.x,this.player.pos.y)<=n}_fmtTime(t){const e=Math.max(0,Math.floor(t));return`${String(Math.floor(e/60)).padStart(2,"0")}:${String(e%60).padStart(2,"0")}`}_enemyHeroes(t){const e=[];for(const n of this.heroes)n.team!==t&&!n.dead&&e.push(n);return e}_allyHeroes(t,e=!1){const n=[];for(const i of this.heroes)i.team===t&&(e||!i.dead)&&n.push(i);return n}_skillVictims(t,e,n,i,r=[]){r.length=0;const o=a=>this._dist(a.pos.x,a.pos.y,e,n)<=i+(a.radius||0)*.5;for(const a of this.heroes)a.team!==t&&!a.dead&&o(a)&&r.push(a);for(const a of this.minions)a.team!==t&&!a.dead&&o(a)&&r.push(a);for(const a of this.monsters)!a.dead&&o(a)&&r.push(a);return r}_nearestEnemy(t,e,n,i,r={}){const{structures:o=!0,monsters:a=!0,minions:c=!0,heroes:l=!0,fromPos:h=!1}=r;let d=null,u=i;const m=g=>{if(!g||g.dead||g.kind==="hero"&&g.invulnUntil>this.time)return;const _=this._dist(e,n,g.pos.x,g.pos.y);_<u&&(u=_,d=g)};if(l)for(const g of this.heroes)g.team!==t.team&&m(g);if(c)for(const g of this.minions)g.team!==t.team&&m(g);if(a)for(const g of this.monsters)m(g);if(o)for(const g of this.structures)g.team===t.team||g.invulnerable||m(g);return d}_colDist(t,e,n){const i=(t.kind==="hero",t.pos.x),r=(t.kind==="hero",t.pos.y);return this._dist(i,r,e,n)}_floatText(t,e,n,i,r="phys"){if(!this.floatPool||!this.floatPool.length)return;let o=this.floatPool.find(a=>!a.busy);if(!o){o=this.floatPool[0];for(const a of this.floatPool)a.born<o.born&&(o=a)}o.busy=!0,o.born=this.time,o.x=t,o.y=e,o.z=n,o.life=r==="big"||r==="info"||r==="immune"?1.2:.92,o.rise=r==="gold"?26:42,o.el.className=`float-num ${r}`,o.el.textContent=i,o.el.style.opacity="0"}_updateFloats(){if(!this.floatPool)return;const t=this.viewW||window.innerWidth,e=this.viewH||window.innerHeight,n=this._pv||(this._pv=new N);for(const i of this.floatPool){if(!i.busy){i.el.style.opacity!=="0"&&(i.el.style.opacity="0");continue}const r=this.time-i.born;if(r>=i.life){i.busy=!1,i.el.style.opacity="0";continue}if(n.set(i.x,i.y,i.z).project(this.camera),n.z>1||n.z<-1){i.el.style.opacity="0";continue}const o=(n.x*.5+.5)*t,a=(-n.y*.5+.5)*e-r*i.rise,c=r<.12?.72+r/.12*.46:1.18-Math.min(1,(r-.12)/.2)*.18,l=r>i.life*.65?1-(r-i.life*.65)/(i.life*.35):Math.min(1,r/.06+.3);i.el.style.left=`${o}px`,i.el.style.top=`${a}px`,i.el.style.opacity=String(Math.max(0,l)),i.el.style.transform=`translate(-50%, -50%) scale(${c.toFixed(3)})`}}_refreshBar(t){if(!t||!t.barEl)return;const e=ye(t.hp/t.maxHp,0,1)*100;t.barFill&&(t.barFill.style.width=`${e}%`),t.kind==="hero"?(t.barSh&&(t.barSh.style.width=`${ye(t.shield/t.maxHp,0,1)*100}%`),t.barMpFill&&(t.barMpFill.style.width=`${ye(t.mp/t.maxMp,0,1)*100}%`),t.barLv&&(t.barLv.textContent=String(t.level))):(t.kind==="tower"||t.kind==="core")&&t.barTag&&(t.barTag.textContent=t.invulnerable?"SHIELDED":"",t.barTag.classList.toggle("shield",!!t.invulnerable))}_projectBar(t,e,n,i){const r=this.viewW||window.innerWidth,o=this.viewH||window.innerHeight,a=this._pv||(this._pv=new N);if(a.set(e,n,i).project(this.camera),a.z>1||a.z<-1||a.x<-1.12||a.x>1.12||a.y<-1.12||a.y>1.12){t.classList.add("hidden");return}t.classList.remove("hidden"),t.style.left=`${(a.x*.5+.5)*r}px`,t.style.top=`${(-a.y*.5+.5)*o}px`}_updateBars(){const t=this.player;if(!t)return;const e=t.pos.x,n=t.pos.y;for(const i of this.heroes)if(i.barEl){if(i.dead){i.barEl.classList.add("hidden");continue}if(!i.isPlayer&&i.team!==t.team&&this._dist(i.pos.x,i.pos.y,e,n)>23&&this.time-i.lastDamagedTime>5&&this.time-i.lastDealtTime>5){i.barEl.classList.add("hidden");continue}this._projectBar(i.barEl,i.pos.x,i.barY,i.pos.y),i.barEl.style.opacity=i.team!==t.team?"0.95":"1"}for(const i of this.minions)if(i.barEl){if(i.dead){i.barEl.classList.add("hidden");continue}this._projectBar(i.barEl,i.pos.x,2.35,i.pos.y)}for(const i of this.structures)if(i.barEl){if(i.dead){i.barEl.classList.add("hidden");continue}this._projectBar(i.barEl,i.pos.x,i.barY,i.pos.y),i.kind==="tower"&&i.rangeRing&&(i.rangeRing.visible=!t.dead&&this._dist(i.pos.x,i.pos.y,e,n)<i.range+2.5)}for(const i of this.monsters)if(i.barEl){if(i.dead){i.barEl.classList.add("hidden");continue}if(this._dist(i.pos.x,i.pos.y,e,n)>34&&i.state!=="combat"){i.barEl.classList.add("hidden");continue}this._projectBar(i.barEl,i.pos.x,i.barY,i.pos.y)}}_announce(t,e,n="gold",i=2.3){this.announce.queue.push({main:t,sub:e,kind:n,dur:i}),this.announce.queue.length>4&&this.announce.queue.shift()}_updateAnnounce(){const t=this.announce,e=this.dom.announce;if(e){if(t.cur&&this.time>=t.cur.until&&(t.cur=null,e.classList.remove("show")),!t.cur&&t.queue.length){const n=t.queue.shift();t.cur={...n,start:this.time,until:this.time+n.dur},this.dom.announceMain.textContent=n.main,this.dom.announceSub.textContent=n.sub||"",e.classList.remove("blue","red","gold"),e.classList.add("show",n.kind||"gold"),this.audio?.sfx("announce",{vol:.8})}t.cur&&(t.cur.start,this.time)}}_feed(t,e="gold",n=5){const i=document.createElement("div");for(i.className=`feed-item ${e}`,i.innerHTML=t,this.dom.killFeed.prepend(i),this.feedEls.push({el:i,until:this.time+n,outAt:0});this.feedEls.length>5;)this.feedEls.shift().el.remove()}_updateFeed(){for(let t=this.feedEls.length-1;t>=0;t--){const e=this.feedEls[t];!e.outAt&&this.time>=e.until&&(e.outAt=this.time+.42,e.el.classList.add("out")),e.outAt&&this.time>=e.outAt&&(e.el.remove(),this.feedEls.splice(t,1))}}_grantGold(t,e,n=!1){!t||t.dead||e<=0||(t.gold+=e,t.goldEarned+=e,n&&this._floatText(t.pos.x,3.3,t.pos.y,`+${Math.round(e)}`,"gold"))}_grantXp(t,e){if(!t||t.dead||e<=0||t.level>=15)return;t.xp+=e;let n=!1;for(;t.level<15&&t.xp>=Ca(t.level);)t.xp-=Ca(t.level),t.level++,n=!0;t.level>=15&&(t.xp=0),n&&(this._recalcStats(t),t.dead||(t.hp=Math.min(t.maxHp,t.hp+t.maxHp*.16),t.mp=Math.min(t.maxMp,t.mp+t.maxMp*.16)),this._floatText(t.pos.x,3.7,t.pos.y,`LEVEL ${t.level}`,"big"),t.isPlayer?(this.audio?.sfx("levelup"),t.level===4&&this._announce("ULTIMATE UNLOCKED",`${t.hero.skills[2].name} is ready to cast`,"gold")):t.team===this.player.team&&this.audio?.sfx("levelup",{vol:.22}),this._refreshBar(t))}_healEntity(t,e,n=null,i={}){if(!t||t.dead||t.kind!=="hero"||e<=0)return 0;const r=t.hp;t.hp=Math.min(t.maxHp,t.hp+e);const o=t.hp-r;return o>.8&&!i.silent&&this._floatText(t.pos.x,3.3,t.pos.y,`+${Math.round(o)}`,"heal"),o>0&&this._refreshBar(t),o}_applyShield(t,e,n=4){!t||t.dead||e<=0||(t.shield=Math.min(t.maxHp*.8,t.shield+e),t.shieldUntil=Math.max(t.shieldUntil||0,this.time+n),(t.isPlayer||t.shield>=1)&&this._floatText(t.pos.x,3.5,t.pos.y,`+${Math.round(e)} SHIELD`,"shield"),this._refreshBar(t))}_applySlow(t,e,n){!t||t.dead||t.kind!=="hero"&&t.kind!=="monster"||(t.slowUntil>this.time?t.slowPct=Math.max(t.slowPct,e):t.slowPct=e,t.slowUntil=Math.max(t.slowUntil,this.time+n))}_applyStun(t,e){!t||t.dead||t.kind!=="hero"&&t.kind!=="monster"||(t.stunUntil=Math.max(t.stunUntil||0,this.time+e),t.kind==="hero"&&(t.channel&&(this._interruptChannel(t),t.channel=null),t.isPlayer&&this._floatText(t.pos.x,3.7,t.pos.y,"STUNNED","info")))}_interruptChannel(t){t.channel&&(t.channel=null,t.isPlayer&&this._floatText(t.pos.x,3.6,t.pos.y,"Interrupted","info"))}_mitigate(t,e,n){let i=0;return t.kind==="hero"?i=n==="magic"?t.stats.mr:t.stats.armor:t.kind==="tower"||t.kind==="core"?i=n==="magic"?20:30:t.kind==="minion"?i=10:t.kind==="monster"&&(i=12),e*(100/(100+Math.max(0,i)))}_dealDamage(t,e,n="physical",i=null,r={}){if(!t||t.dead||e<=0)return 0;if((t.kind==="tower"||t.kind==="core")&&t.invulnerable)return(r.forceFloat||i?.isPlayer)&&this._floatText(t.pos.x,4.6,t.pos.y,"SHIELDED","immune"),0;if(t.kind==="hero"&&t.invulnUntil&&this.time<t.invulnUntil)return 0;let o=e;i&&i.kind==="hero"&&i.buffs.redUntil>this.time&&(o*=1.22);let c=this._mitigate(t,o,n),l=0;t.kind==="hero"&&t.shield>0&&t.shieldUntil>this.time&&(l=Math.min(t.shield,c),t.shield-=l,c-=l);const h=c;if(t.hp=Math.max(0,t.hp-h),t.lastDamagedTime=this.time,t.hitFlash=.14,t.kind==="hero"&&(i&&i.kind==="hero"&&t.contributors.set(i.id,this.time),t.channel&&this._interruptChannel(t),i&&i.kind==="hero"&&i.team!==t.team))for(const d of this.structures)d.kind!=="tower"||d.team!==t.team||d.dead||this._dist(d.pos.x,d.pos.y,i.pos.x,i.pos.y)<=d.range&&(d.forcedTarget=i,d.forcedUntil=this.time+2.2);if(t.kind==="monster"&&i&&i.kind==="hero"&&(t.state="combat",t.target=i,t.lastProvoked=this.time),i&&i.kind==="hero"&&(i.damageDealt+=h,i.lastDealtTime=this.time,r.basic&&i.stats.lifesteal>0&&h>0&&this._healEntity(i,h*i.stats.lifesteal,i,{silent:h*i.stats.lifesteal<4})),h>=1&&(r.floatAlways||i?.isPlayer||t.isPlayer)){const d=t.isPlayer?"player-hit":n==="magic"?"magic":"phys",u=String(Math.round(h));h>=1&&this._floatText(t.pos.x+(Math.random()-.5)*.6,t.barY?Math.min(t.barY*.72,3.2):2.4,(t.kind==="hero",t.pos.y),u,d)}else l>=1&&(i?.isPlayer||t.isPlayer)&&this._floatText(t.pos.x,3.2,t.pos.y,"ABSORBED","shield");return t.hp<=0?this._killEntity(t,i):t.barEl&&this._refreshBar(t),h}_killEntity(t,e){!t||t.dead||(t.kind==="hero"?this._onHeroDeath(t,e):t.kind==="minion"?this._onMinionDeath(t,e):t.kind==="monster"?this._onMonsterDeath(t,e):(t.kind==="tower"||t.kind==="core")&&this._onStructureDeath(t,e))}_onHeroDeath(t,e){if(t.dead)return;t.dead=!0,t.hp=0,t.shield=0,t.shieldUntil=0,t.deathAt=this.time,t.deathAnim=0,t.deaths++,t.respawnAt=this.time+Ig(t.level),t.channel=null,t.dash=null,t.hot=null,t.chase=null,t.attackAnim=0,t.castAnim=0,t.moving=!1,t.moveInput.set(0,0),t.lastDamagedTime=this.time;const n=ws(t.team);let i=e&&e.kind==="hero"&&e.team===n?e:null;if(!i){let l=null,h=-1e9;for(const d of this.heroes){if(d.team!==n||d.dead)continue;const u=t.contributors.get(d.id);u!==void 0&&u>h&&(h=u,l=d)}l&&this.time-h<8&&(i=l)}const r=t.streak;if(t.streak=0,i){i.kills++,i.streak++;const l=i.level<t.level-1,h=Math.round((110+t.level*6+Math.min(90,r*18))*(l?1.3:1));if(this._grantGold(i,h,!1),this._grantXp(i,68+t.level*12),this._floatText(i.pos.x,3.5,i.pos.y,`+${h}`,"gold"),i.streak===3||i.streak===5||i.streak===8||i.streak===12){const d=i.streak>=12?"LEGENDARY":i.streak>=8?"UNSTOPPABLE":i.streak>=5?"RAMPAGE":"DOMINATING";this._announce(`${i.name} IS ${d}!`,`${i.streak} kill streak`,i.team===0?"blue":"red")}}for(const l of this.heroes){if(l===i||l.dead||l.team!==n)continue;const h=t.contributors.get(l.id);h!==void 0&&this.time-h<8&&(l.assists++,this._grantGold(l,45,!1),this._grantXp(l,38))}const o=24+t.level*4;for(const l of this.heroes)l===t||l.dead||l.team!==t.team||(this._grantXp(l,o),this._grantGold(l,18,!1));this.teamKills[n]++,this.firstBlood?t.isPlayer?this._announce("YOU HAVE BEEN SLAIN",`${i?i.name:"The enemy"} claims your bounty`,"red",2.2):i&&i.isPlayer&&this._announce("ENEMY SLAIN",`${t.name} has fallen`,"gold",1.9):(this.firstBlood=!0,this._announce("FIRST BLOOD",`${i?i.name:"The hunt"} draws first blood`,"gold",2.6));const a=i?i.team===0?"#8fdcff":"#ff9d92":"#ffe6a3",c=t.team===0?"#8fdcff":"#ff9d92";this._feed(`${i?`<b style="color:${a}">${i.name}</b>`:"<b>Minions</b>"} <span class="f-ic">${fn("sword")}</span> <b style="color:${c}">${t.name}</b>`,i?.isPlayer||t.isPlayer?"you":i?i.team===0?"blue":"red":"gold"),this.audio?.sfx(t.isPlayer?"death":"kill",{vol:t.isPlayer?1:.5}),this.shake=Math.max(this.shake,t.isPlayer?.55:.12),t.isPlayer&&(this.dom.respawnTip.textContent=Qi[Math.floor(Math.random()*Qi.length)]),this._refreshBar(t)}_onMinionDeath(t,e){if(t.dead)return;t.dead=!0,t.hp=0,t.barEl&&t.barEl.parentNode&&t.barEl.remove(),t.barEl=null,this.scene.remove(t.model),vi(t.model);const n=t.type==="siege"?62:t.type==="ranged"?36:44,i=t.type==="siege"?64:t.type==="ranged"?38:48;e&&e.kind==="hero"?(e.cs++,this._grantGold(e,n,!1),this._grantXp(e,i),e.isPlayer&&this._floatText(t.pos.x,2,t.pos.y,`+${n}`,"gold")):e&&e.owner&&e.owner.kind==="hero"&&(e.owner.cs++,this._grantGold(e.owner,n,!1),this._grantXp(e.owner,i));for(const r of this.heroes)r.dead||r.team!==ws(t.team)||r!==e&&this._dist(r.pos.x,r.pos.y,t.pos.x,t.pos.y)<7.5&&this._grantXp(r,i*.35)}_onMonsterDeath(t,e){if(t.dead)return;t.dead=!0,t.hp=0,t.state="dead",t.target=null,t.respawnAt=this.time+36,t.deathAnim=0;const n=e&&e.kind==="hero"?e:null;if(n){this._grantGold(n,90,!1),this._grantXp(n,130),this._floatText(n.pos.x,3.3,n.pos.y,"+90","gold"),t.buffType==="red"?(n.buffs.redUntil=this.time+48,this._floatText(n.pos.x,4.2,n.pos.y,"RED BUFF","big")):(n.buffs.blueUntil=this.time+48,n.mp=Math.min(n.maxMp,n.mp+n.maxMp*.3),this._floatText(n.pos.x,4.2,n.pos.y,"BLUE BUFF","magic"));const i=n.team===0?"#8fdcff":"#ff9d92";this._feed(`<b style="color:${i}">${n.name}</b> <span class="f-ic">${fn("boom")}</span> ${t.name}`,n.isPlayer?"you":"gold")}this.audio?.sfx("kill",{vol:.35}),t.barEl&&(t.barEl.classList.add("hidden"),this._refreshBar(t))}_onStructureDeath(t,e){if(t.dead)return;t.dead=!0,t.hp=0,t.deadAt=this.time,t.forcedTarget=null,t.invulnerable=!1,t.kind==="tower"?zg(t.model,!0):Hg(t.model,!0),t.rangeRing&&(t.rangeRing.visible=!1);const n=t.team===this.player.team;e&&e.kind==="hero"&&t.kind==="tower"&&(this._grantGold(e,170,!1),this._grantXp(e,100)),this.audio?.sfx("tower",{vol:n?.9:.75}),this.shake=Math.max(this.shake,t.kind==="core"?1.2:.8),t.kind==="tower"?(this._announce(n?"ALLIED TOWER DESTROYED":"TOWER DESTROYED",n?`${t.name} has fallen — defend your base!`:`Enemy ${t.name.toLowerCase()} shattered`,n?"red":"blue",2.1),this._feed(`${fn("flag")} ${t.team===0?"Dawn":"Ember"} ${t.name.toLowerCase()} destroyed`,n?"red":"blue"),this._refreshInvulnerability()):(this._announce(t.team===0?"DAWN CORE SHATTERED":"EMBER CORE SHATTERED",t.team===0?"The Ember legion claims victory":"Victory for the Dawn!",t.team===0?"red":"blue"),this._refreshBar(t),this._endMatch(ws(t.team),"core"))}_castFail(t,e){t.isPlayer&&(this._floatText(t.pos.x,3.7,t.pos.y,e,"info"),this.audio?.sfx("error",{vol:.6}))}_skillRaw(t,e,n=1){const i=t.level-1,r=t.stats;let o=(e.base||0)+(e.growth||0)*(i*.9+(n-1)*.25);return e.ad&&(o+=r.attack*e.ad),e.ap&&(o+=r.power*e.ap),o}_shieldAmount(t,e,n=1){return e.shieldBase?(e.shieldBase||0)+(e.shieldGrowth||0)*((t.level-1)*.8+(n-1)*.2)+(e.shieldAd?t.stats.attack*e.shieldAd:0)+(e.shieldHpPct?t.maxHp*e.shieldHpPct:0):0}_castSkill(t,e,n){if(!t||t.dead)return!1;if(this.time<t.stunUntil)return this._castFail(t,"Stunned"),!1;if(t.channel||t.dash)return!1;const i=t.hero.skills[e],r=Ra(t.level,e);if(r<=0)return this._castFail(t,e===2?"Unlocks at Lv 4":"Not learned"),!1;if(t.cds[e]>0)return this._castFail(t,"Cooldown"),!1;if(t.mp<i.mana)return this._castFail(t,"Not enough mana"),!1;const o=t.stats,a=Math.min(.45,o.cdr+(t.buffs.blueUntil>this.time?.2:0)),c=Math.max(.6,i.cd*(1-a));t.mp=Math.max(0,t.mp-i.mana),t.cds[e]=c,t.cdMax[e]=c,t.castAnim=1,t.castLockUntil=this.time+.12,t.attackCooldown=Math.max(t.attackCooldown,.2),t.moving=!1;const l=t.pos.x,h=t.pos.y,d=n?n.x:l+t.facing.x*4,u=n?n.y:h+t.facing.y*4,m=i.range||0;let g=d,_=u,p=g-l,f=_-h,b=Math.hypot(p,f);const v=b;m<=0?(p=t.facing.x,f=t.facing.y,b=1,g=l+p*1.2,_=h+f*1.2):(b>m&&(p*=m/b,f*=m/b),b<.01&&(p=t.facing.x,f=t.facing.y,b=1),g=l+p,_=h+f);const x=Math.hypot(p,f)||1,T=p/x,A=f/x;i.type!=="nova"&&i.type!=="heal"&&(t.facing.x=T,t.facing.y=A);const C=this._skillRaw(t,i,r),R=i.color||"#ffe08a";switch(i.type){case"line":this._spawnProjectile({owner:t,team:t.team,kind:"skill",shape:"lance",x:l+T*.9,z:h+A*.9,dirX:T,dirZ:A,speed:i.speed||28,range:i.range||10,radius:i.radius||.8,dmg:C,dmgType:i.dmgType||"magic",pierce:i.pierce??0,explodeRadius:i.explodeRadius||0,slow:i.slow||0,slowDur:i.slowDur||0,color:R,skill:i,y:1.55});break;case"fan":{const S=i.count||5,M=i.spread||.6;for(let P=0;P<S;P++){const D=S>1?(P/(S-1)-.5)*M:0,V=Math.cos(D),G=Math.sin(D),W=T*V-A*G,K=T*G+A*V;this._spawnProjectile({owner:t,team:t.team,kind:"skill",shape:"shard",x:l+W*.8,z:h+K*.8,dirX:W,dirZ:K,speed:i.speed||26,range:i.range||8,radius:i.radius||.6,dmg:C,dmgType:i.dmgType||"physical",pierce:i.pierce??1,slow:i.slow||0,slowDur:i.slowDur||0,color:R,skill:i,y:1.45})}break}case"aoe":{const S=ye(g,Jt.minX,Jt.maxX),M=ye(_,Jt.minZ,Jt.maxZ),P=!!(i.duration&&i.interval);this._spawnZone({owner:t,team:t.team,sk:i,x:S,z:M,radius:i.radius||4,delay:i.delay??0,color:R,persistent:P,duration:i.duration||0,interval:i.interval||0,ticks:i.ticks||1,dmg:C});break}case"nova":this._castNova(t,i,C,r);break;case"dash":{const S=i.dist||i.range||6,M=v<.6?S:ye(v,1.4,S),P=ye(l+T*M,Jt.minX+.5,Jt.maxX-.5),D=ye(h+A*M,Jt.minZ+.5,Jt.maxZ-.5),V=Math.hypot(P-l,D-h);t.dash={fromX:l,fromZ:h,toX:P,toZ:D,start:this.time,dur:Math.max(.1,V/(i.speed||30)),width:i.width||1.6,sk:i,raw:C,hit:new Set,color:R,slv:r},t.facing.x=T,t.facing.y=A;break}case"heal":this._castHeal(t,i,r);break}return(t.isPlayer||this._nearPlayer(l,h,24))&&this.audio?.sfx(i.sfx||"magic",{vol:t.isPlayer?1:.5}),!0}_castNova(t,e,n,i){this._spawnBurst(t.pos.x,t.pos.y,e.radius,e.color||"#ffe08a");const r=this._skillVictims(t.team,t.pos.x,t.pos.y,e.radius);for(const a of r){let c=n;e.execute&&(c*=1+e.execute*(1-a.hp/a.maxHp)*2),(this._dealDamage(a,c,e.dmgType||"physical",t,{skill:!0})>0||a.kind!=="hero")&&(e.stun&&this._applyStun(a,e.stun),e.slow&&this._applySlow(a,e.slow,e.slowDur||1.2))}const o=this._shieldAmount(t,e,i);o>0&&this._applyShield(t,o,3.5)}_castHeal(t,e,n){this._spawnBurst(t.pos.x,t.pos.y,e.radius,e.color||"#8fffe4");for(const i of this.heroes){if(i.dead||i.team!==t.team||this._dist(i.pos.x,i.pos.y,t.pos.x,t.pos.y)>e.radius)continue;const r=(e.healBase||0)+(e.healGrowth||0)*(t.level-1)+t.stats.power*(e.healAp||0)+i.maxHp*(e.healHpPct||0);if(this._healEntity(i,r,t),e.shieldBase){const o=e.shieldBase+(e.shieldGrowth||0)*(t.level-1)+t.stats.power*(e.shieldAp||0);this._applyShield(i,o,3.2)}e.speedBoost&&(i.hastePct=e.speedBoost,i.hasteUntil=this.time+(e.speedBoostDur||1.5))}}_allyAreaHeal(t,e,n,i,r,o){for(const a of this.heroes)a.dead||a.team!==t||this._dist(a.pos.x,a.pos.y,e,n)<=i&&this._healEntity(a,r,o)}_spawnProjectile(t){this._geo||(this._geo={orb:new yn(1,12,8),shard:new Ue(.22,1.15,5)},this._glowTex=Cn("rgba(255,255,255,1)","rgba(255,255,255,0)"));const e=t.color||"#ffe08a",n=new Pt,i=t.kind||"skill";let r;if(t.shape==="shard")r=new Yt(this._geo.shard,we(e,{opacity:.98})),r.rotation.x=Math.PI/2,r.scale.set(1.15,1.25,1.15);else if(i==="basic"||i==="minion"||i==="tower")r=new Yt(this._geo.orb,we(e,{opacity:1})),r.scale.setScalar(i==="tower"?.36:.2);else{const l=t.radius||.7;r=new Yt(this._geo.orb,we(e,{opacity:.95})),r.scale.set(l*.55,l*.55,l*1.8)}n.add(r);const o=new si(new Wn({map:this._glowTex,color:e,transparent:!0,opacity:.85,depthWrite:!1,blending:sn})),a=i==="tower"?2.5:Math.max(1.5,(t.radius||.5)*3.1);o.scale.setScalar(a),n.add(o),n.position.set(t.x,t.y??1.5,t.z),this.scene.add(n);const c={group:n,mesh:r,glow:o,owner:t.owner||null,team:t.team,kind:i,pos:ke(t.x,t.z),dir:ke(t.dirX||0,t.dirZ||1),speed:t.speed||26,remaining:t.range||10,life:t.life||2.4,radius:t.radius||.5,dmg:t.dmg||0,dmgType:t.dmgType||"physical",hitsLeft:(t.pierce??0)+1,hit:new Set,explodeRadius:t.explodeRadius||0,slow:t.slow||0,slowDur:t.slowDur||0,stun:t.stun||0,sk:t.skill||null,homing:t.homing||null,target:t.target||null,y:t.y??1.5,color:e,vsMinion:t.vsMinion||1,done:!1,spin:Math.random()*6,isSkill:i==="skill"};return this.projectiles.push(c),c}_projVictimList(t,e){e.length=0;const n=i=>{!i||i.dead||i.team===t.team||t.hit.has(i.id)||this._dist(i.pos.x,i.pos.y,t.pos.x,t.pos.y)<=t.radius+i.radius&&e.push(i)};for(const i of this.heroes)n(i);for(const i of this.minions)n(i);for(const i of this.monsters)n(i);return e}_projectileHit(t,e){t.hit.add(e.id);let n=t.dmg;t.vsMinion!==1&&e.kind==="minion"&&(n*=t.vsMinion);const i=this._dealDamage(e,n,t.dmgType,t.owner,{skill:t.isSkill,basic:t.kind==="basic"});return t.sk&&(i>0||e.kind!=="hero")&&(t.sk.stun&&this._applyStun(e,t.sk.stun),t.slow&&this._applySlow(e,t.slow,t.slowDur||1.2)),i}_projectileExplode(t){if(t.exploded)return;t.exploded=!0;const e=t.sk;this._spawnBurst(t.pos.x,t.pos.y,t.explodeRadius,t.color);const n=this._skillVictims(t.team,t.pos.x,t.pos.y,t.explodeRadius);for(const i of n){if(t.hit.has(i.id))continue;t.hit.add(i.id);const r=this._dealDamage(i,t.dmg,t.dmgType,t.owner,{skill:!0});e&&(r>0||i.kind!=="hero")&&t.slow&&this._applySlow(i,t.slow,t.slowDur||1.2)}this._nearPlayer(t.pos.x,t.pos.y,26)&&this.audio?.sfx("magic",{vol:.35})}_updateProjectiles(t){const e=this._victimScratch||(this._victimScratch=[]);for(const n of this.projectiles)if(!n.done){if(n.homing){const i=n.target;if(!i||i.dead||i.kind==="hero"&&i.invulnUntil>this.time){n.done=!0;continue}const r=i.pos.x,o=(i.kind==="hero",i.pos.y),a=r-n.pos.x,c=o-n.pos.y,l=Math.hypot(a,c)||.001,h=(i.radius||.5)+.3;if(l<=h+.06){this._projectileHit(n,i),n.done=!0;continue}n.dir.x=a/l,n.dir.y=c/l;const d=Math.min(n.speed*t,l-h);n.pos.x+=n.dir.x*d,n.pos.y+=n.dir.y*d;const u=i.kind==="tower"||i.kind==="core"?4.2:1.35;n.y+=(u-n.y)*Math.min(1,t*5),n.life-=t,n.life<=0&&(n.done=!0)}else{const i=Math.min(n.remaining,n.speed*t);if(n.pos.x+=n.dir.x*i,n.pos.y+=n.dir.y*i,n.remaining-=i,(Math.abs(n.pos.x)>31||Math.abs(n.pos.y)>66)&&(n.done=!0),!n.done){const r=this._projVictimList(n,e);for(const o of r){if(n.done)break;if(this._projectileHit(n,o),n.hitsLeft--,n.explodeRadius>0){this._projectileExplode(n),n.done=!0;break}if(n.hitsLeft<=0){n.done=!0;break}}}!n.done&&n.remaining<=1e-4&&(n.explodeRadius>0&&this._projectileExplode(n),n.done=!0)}n.group.position.set(n.pos.x,n.y,n.pos.y),n.homing||(n.group.rotation.y=Math.atan2(n.dir.x,n.dir.y),n.spin+=t*14,n.mesh.rotation.z=n.spin),n.glow.material.opacity=.7+Math.sin(this.time*22+n.spin)*.2}if(this.projectiles.some(n=>n.done)){for(const n of this.projectiles)if(n.done&&(this.scene.remove(n.group),n.glow?.material&&n.glow.material.dispose(),n.mesh)){n.mesh.material&&n.mesh.material.dispose();const i=n.mesh.geometry;i&&i!==this._geo?.orb&&i!==this._geo?.shard&&i.dispose()}this.projectiles=this.projectiles.filter(n=>!n.done)}}_spawnZone(t){const e=new Pt;e.position.set(t.x,.09,t.z);const n=t.color||"#ffe08a",i=we(n,{opacity:.85,additive:!0}),r=new Yt(new Gn(.94,1,56),i);r.rotation.x=-Math.PI/2,r.scale.setScalar(t.radius);const o=we("#ffffff",{opacity:.45,additive:!0}),a=new Yt(new Gn(.9,1,40),o);a.rotation.x=-Math.PI/2,a.scale.setScalar(t.radius*.55);const c=we(n,{opacity:.14,additive:!0}),l=new Yt(new Ln(1,44),c);l.rotation.x=-Math.PI/2,l.position.y=-.02,l.scale.setScalar(t.radius),e.add(l,r,a),this.scene.add(e);const h={group:e,ring:r,inner:a,disc:l,ringMat:i,innerMat:o,discMat:c,owner:t.owner,team:t.team,sk:t.sk||null,x:t.x,z:t.z,radius:t.radius,color:n,delay:t.delay||0,persistent:!!t.persistent,duration:t.duration||0,interval:t.interval||.4,ticks:Math.max(1,t.ticks||1),ticksDone:0,dmg:t.dmg||0,start:this.time,triggerAt:this.time+(t.delay||0),triggered:!1,endAt:this.time+(t.delay||0)+(t.persistent?t.duration||1:0),expireAt:0,flashAt:0,nextTick:0,visual:!1,dead:!1,random:Math.random()*6.28};return this.zones.push(h),h}_spawnBurst(t,e,n,i){const r=new Pt;r.position.set(t,.11,e);const o=we(i||"#ffe08a",{opacity:.9,additive:!0}),a=new Yt(new Gn(.82,1,48),o);a.rotation.x=-Math.PI/2,a.scale.setScalar(n*.5);const c=we(i||"#ffe08a",{opacity:.3,additive:!0}),l=new Yt(new Ln(1,36),c);l.rotation.x=-Math.PI/2,l.scale.setScalar(n*.5),r.add(l,a),this.scene.add(r),this.zones.push({group:r,ring:a,disc:l,ringMat:o,discMat:c,inner:null,innerMat:null,visual:!0,mode:"burst",radius:n||1,start:this.time,end:this.time+.36,dead:!1,random:0})}_triggerZone(t,e){const n=t.sk,i=t.owner;if(n){if(t.dmg>0){const r=this._skillVictims(t.team,t.x,t.z,t.radius);for(const o of r)if((this._dealDamage(o,t.dmg,n.dmgType||"magic",i,{skill:!0})>0||o.kind!=="hero")&&(e&&n.stun&&this._applyStun(o,n.stun),n.slow&&this._applySlow(o,n.slow,n.slowDur||1.2)),n.pull&&o.kind==="hero"&&!o.dead){const c=t.x-o.pos.x,l=t.z-o.pos.y,h=Math.hypot(c,l);if(h>.9){const d=Math.min(h-.8,n.pull*.6);o.pos.x+=c/h*d,o.pos.y+=l/h*d}}}if(e&&n.allyHealBase){const r=n.allyHealBase+(n.allyHealGrowth||0)*(i.level-1)+i.stats.power*(n.healAp||0);this._allyAreaHeal(t.team,t.x,t.z,t.radius,r,i)}this._nearPlayer(t.x,t.z,28)&&(n.sfx==="meteor"||n.sfx==="quake"?e&&this.audio?.sfx(n.sfx,{vol:.8}):n.sfx==="barrage"?this.audio?.sfx("shot",{vol:.55}):n.type!=="heal"&&n.sfx&&e&&this.audio?.sfx(n.sfx,{vol:.6})),e&&(n.sfx==="quake"||n.sfx==="meteor")&&this._nearPlayer(t.x,t.z,18)&&(this.shake=Math.max(this.shake,.4))}}_updateZones(t){if(!this.zones.length)return;const e=this.time;for(const n of this.zones)if(!n.dead){if(n.visual){const i=ye((e-n.start)/(n.end-n.start),0,1),r=n.radius*(.5+i*.75);n.ring.scale.setScalar(r),n.disc.scale.setScalar(r),n.ringMat.opacity=(1-i)*.9,n.discMat.opacity=(1-i)*.32,e>=n.end&&(n.dead=!0);continue}if(n.triggered)if(n.persistent){for(;n.ticksDone<n.ticks&&e>=n.nextTick-1e-4;)e<=n.endAt+.08&&this._triggerZone(n,!1),n.ticksDone++,n.nextTick+=n.interval;const i=n.endAt-e,r=i<.3?ye(i/.3,0,1):1;n.ringMat.opacity=.72*r,n.discMat.opacity=(.14+.05*Math.sin(e*6+n.random))*r,n.ring.rotation.z+=t*.9,n.disc.rotation.z-=t*.6,n.expireAt||(n.expireAt=n.endAt+.25),e>=n.expireAt&&(n.dead=!0)}else{const i=ye((e-n.flashAt)/.34,0,1);n.ring.scale.setScalar(n.radius*(1+i*.3)),n.ringMat.opacity=(1-i)*.95,n.discMat.opacity=(1-i)*.42,e>=n.expireAt&&(n.dead=!0)}else{const i=1+Math.sin(e*9+n.random)*.025;n.ring.scale.setScalar(n.radius*i),n.ringMat.opacity=.7+Math.sin(e*9+n.random)*.2,n.discMat.opacity=n.delay>0?.1+.06*Math.sin(e*7+n.random):.16,n.inner&&(n.inner.rotation.z+=t*1.2),e>=n.triggerAt&&(n.triggered=!0,n.inner&&(n.inner.visible=!1),this._triggerZone(n,!0),n.ticksDone=1,n.nextTick=e+n.interval,n.persistent||(n.flashAt=e,n.expireAt=e+.34))}}if(this.zones.some(n=>n.dead)){for(const n of this.zones)n.dead&&(this.scene.remove(n.group),n.group.traverse(i=>{i.geometry&&i.geometry.dispose(),i.material&&i.material.dispose()}));this.zones=this.zones.filter(n=>!n.dead)}}_updateDashes(){for(const t of this.heroes){const e=t.dash;if(!e)continue;if(t.dead){t.dash=null;continue}const n=ye((this.time-e.start)/e.dur,0,1);t.pos.x=Ac(e.fromX,e.toX,n),t.pos.y=Ac(e.fromZ,e.toZ,n),t.moving=!0,t.speedAnim=1.8;const i=this._skillVictims(t.team,t.pos.x,t.pos.y,e.width*.5+.25);for(const r of i){if(e.hit.has(r.id))continue;e.hit.add(r.id),(this._dealDamage(r,e.raw,e.sk.dmgType||"physical",t,{skill:!0})>0||r.kind!=="hero")&&(e.sk.stun&&this._applyStun(r,e.sk.stun),e.sk.slow&&this._applySlow(r,e.sk.slow,e.sk.slowDur||1.2))}if(n>=1){t.pos.x=e.toX,t.pos.y=e.toZ,this._resolveCollisions(t);const r=this._shieldAmount(t,e.sk,e.slv||1);r>0&&this._applyShield(t,r,3.5),t.dash=null}}}_playerAim(t){const e=this.player;if(!(this.touchMode||!this.hasMouseAim))return ke(this.aim.x,this.aim.y);const i=t.range||0,r=this._nearestEnemy(e,e.pos.x,e.pos.y,Math.max(7,i+2),{structures:!1,fromPos:!0});if(r)return ke(r.pos.x,r.pos.y);const o=Math.max(3.5,i>0?Math.min(i,7):4);return ke(e.pos.x+e.facing.x*o,e.pos.y+e.facing.y*o)}playerCast(t,e){if(!this.active||this.modal||this.ended)return;const n=this.player;if(!n||n.dead)return;e&&this._setTouchMode(!0);const i=n.hero.skills[t];if(!i)return;const r=this._playerAim(i);this._castSkill(n,t,r)&&(n.chase=null,this.touchMode&&(this.aim.x=r.x,this.aim.y=r.y))}_pickPlayerTarget(){const t=this.player,e=t.stats.range;let n=null,i=1/0;const r=o=>{if(!o||o.dead||(o.kind==="tower"||o.kind==="core")&&o.invulnerable)return;const a=o.pos.x,c=o.pos.y,l=Math.hypot(a-t.pos.x,c-t.pos.y)-(o.radius||0);if(l>e+6.5)return;const h=Math.hypot(a-this.aim.x,c-this.aim.y),d=l<=e+.45;let u=l*.78+h*.42;d||(u+=6),o.kind==="hero"&&(u-=1.3),o.kind==="monster"&&(u+=.9),(o.kind==="tower"||o.kind==="core")&&(u+=1.8),u<i&&(i=u,n=o)};for(const o of this.heroes)o.team!==t.team&&!o.dead&&r(o);for(const o of this.minions)o.team!==t.team&&!o.dead&&r(o);for(const o of this.monsters)o.dead||r(o);for(const o of this.structures)o.team!==t.team&&!o.dead&&!o.invulnerable&&r(o);return n}playerBasicAttack(t,e){if(!this.active||this.modal||this.ended)return;const n=this.player;if(!n||n.dead)return;if(e&&this._setTouchMode(!0),this.time<n.stunUntil){this._castFail(n,"Stunned");return}if(this.time<n.castLockUntil)return;const i=this._pickPlayerTarget();if(!i)return;Math.hypot(i.pos.x-n.pos.x,i.pos.y-n.pos.y)-(i.radius||0)+(i.kind==="tower"||i.kind==="core",0)-n.stats.range<=.6?(n.chase=null,this._heroBasicAttack(n,i)):n.chase={target:i,until:this.time+1.9}}playerHeal(){if(!this.active||this.modal||this.ended)return;const t=this.player;if(!(!t||t.dead)){if(t.healCd>0){this._castFail(t,"Regen on cooldown");return}if(this.time<t.stunUntil){this._castFail(t,"Stunned");return}t.healCd=He.cd,t.hot={perSec:t.maxHp*He.healPct/He.duration,until:this.time+He.duration},t.hastePct=Math.max(t.hasteUntil>this.time?t.hastePct:0,He.speedBoost),t.hasteUntil=this.time+He.duration,this._floatText(t.pos.x,3.7,t.pos.y,"REGEN","heal"),this.audio?.sfx("heal")}}playerRecall(){if(!this.active||this.modal||this.ended)return;const t=this.player;if(!(!t||t.dead)){if(t.channel){this._interruptChannel(t);return}if(t.recallCd>0){this._castFail(t,"Recall on cooldown");return}if(this.time<t.stunUntil){this._castFail(t,"Stunned");return}t.dash||(t.chase=null,t.channel={type:"recall",start:this.time,until:this.time+3.4},t.recallCd=18,this.audio?.sfx("recall",{vol:.7}))}}_basicRaw(t){const e=t.stats;return t.hero.basicType==="magic"?e.power*.9+e.attack*.42+8:e.attack}_heroBasicAttack(t,e){if(!t||t.dead||!e||e.dead||this.time<t.stunUntil||t.attackCooldown>0||t.dash||t.channel||(e.kind==="tower"||e.kind==="core")&&e.invulnerable)return!1;const n=t.stats,i=e.pos.x,r=e.pos.y;if(this._dist(t.pos.x,t.pos.y,i,r)-(e.radius||0)>n.range+.6)return!1;t.attackCooldown=Math.max(.26,1/Math.max(.35,n.attackSpeed)),t.attackAnim=1;const a=i-t.pos.x,c=r-t.pos.y,l=Math.hypot(a,c)||1;t.facing.x=a/l,t.facing.y=c/l;const h=this._basicRaw(t),d=n.range<=3.2;return(t.isPlayer||this._nearPlayer(t.pos.x,t.pos.y,22))&&this.audio?.sfx("attack",{vol:t.isPlayer?.65:.28}),d?this._dealDamage(e,h,t.hero.basicType||"physical",t,{basic:!0}):this._spawnProjectile({owner:t,team:t.team,kind:"basic",homing:e,target:e,x:t.pos.x+t.facing.x*.8,z:t.pos.y+t.facing.y*.8,dirX:t.facing.x,dirZ:t.facing.y,speed:n.range>6?28:23,dmg:h,dmgType:t.hero.basicType||"physical",radius:.42,y:1.5,color:t.hero.basicType==="magic"?t.hero.look.glow||"#c58bff":t.hero.look.accent||"#ffe08a",life:2.6}),!0}_moveEnt(t,e,n){let i=t.pos.x+e,r=t.pos.y+n;i=ye(i,Jt.minX,Jt.maxX),r=ye(r,Jt.minZ,Jt.maxZ);const o=t.radius||.5,a=this.obstacles;for(let c=0;c<a.length;c++){const l=a[c],h=l.r+o,d=i-l.x,u=r-l.z;if(d>h||d<-h||u>h||u<-h)continue;const m=d*d+u*u;if(m<h*h){const g=Math.sqrt(m);if(g>1e-4){const _=h-g;i+=d/g*_,r+=u/g*_}else i+=h}}t.pos.x=ye(i,Jt.minX,Jt.maxX),t.pos.y=ye(r,Jt.minZ,Jt.maxZ)}_resolveCollisions(t){this._moveEnt(t,0,0)}_updateFacing(t,e,n,i){const r=Math.min(1,i*13);t.facing.x+=(e-t.facing.x)*r,t.facing.y+=(n-t.facing.y)*r;const o=Math.hypot(t.facing.x,t.facing.y)||1;t.facing.x/=o,t.facing.y/=o}_spawnWave(){this.waveNo++;const t=this.waveNo,e=1+Math.min(1.9,this.matchTime/220),n=1+Math.min(1.2,this.matchTime/300),i=[-1.9,-.65,.65,1.9];for(const r of[0,1]){const o=r===0?-1:1,a=r===0?44:-44;for(let c=0;c<4;c++){const l=c===3?"ranged":"melee",h=a-o*(c*.95);this._spawnMinion(r,l,ie(h)+i[c],h,o,i[c],e,n)}if(t%3===0){const c=a-o*4.3;this._spawnMinion(r,"siege",ie(c),c,o,0,e,n)}}}_spawnMinion(t,e,n,i,r,o,a=1,c=1){const l=e==="siege"?{hp:920,atk:54,range:6.3,as:.72,speed:3.25,radius:.72,scale:1.32,model:"ranged"}:e==="ranged"?{hp:335,atk:34,range:5.6,as:.85,speed:3.6,radius:.5,scale:.95,model:"ranged"}:{hp:540,atk:26,range:1.9,as:.95,speed:3.8,radius:.55,scale:1,model:"melee"},h=Ng(t,l.model);h.scale.setScalar(l.scale),h.position.set(n,0,i),h.rotation.y=r<0?Math.PI:0,h.traverse(m=>{m.isMesh&&(m.castShadow=!1)}),this.scene.add(h);const d=document.createElement("div");d.className=`wbar minion team-${t}`,d.innerHTML='<div class="wbar-hp"><i></i></div>',this.dom.worldBars.appendChild(d);const u={id:this.idSeq++,kind:"minion",team:t,type:e,pos:ke(n,i),dir:r,laneOffset:o,radius:l.radius,hp:l.hp*a,maxHp:l.hp*a,attack:l.atk*c,range:l.range,attackSpeed:l.as,speed:l.speed,attackCooldown:Math.random()*.4,attackAnim:0,target:null,nextTargetAt:0,dead:!1,facingX:0,facingZ:r,slowUntil:0,slowPct:0,stunUntil:0,model:h,barEl:d,barFill:d.querySelector("i"),hitFlash:0,lastDamagedTime:this.time};return d.querySelector("i").style.width="100%",this.minions.push(u),u}_minionFindTarget(t){let e=null,n=9;const i=(r,o)=>{if(!r||r.dead||(r.kind==="tower"||r.kind==="core")&&r.invulnerable)return;const c=(this._dist(t.pos.x,t.pos.y,r.pos.x,r.pos.y)-(r.radius||0))*o;c<n&&(n=c,e=r)};for(const r of this.heroes)r.team!==t.team&&!r.dead&&i(r,1.04);for(const r of this.minions)r.team!==t.team&&r!==t&&!r.dead&&i(r,1);for(const r of this.structures)r.team!==t.team&&!r.dead&&!r.invulnerable&&i(r,.78);return e}_updateMinions(t){if(this.minions.length){for(const e of this.minions)e.dead||this._updateMinion(e,t);this.minions.some(e=>e.dead)&&(this.minions=this.minions.filter(e=>!e.dead))}}_updateMinion(t,e){const n=this.time;t.attackCooldown=Math.max(0,t.attackCooldown-e),t.attackAnim=Math.max(0,t.attackAnim-e*3.1);let i=!1;if(!(n<t.stunUntil)){if(t.target){const l=t.target;(l.dead||(l.kind==="tower"||l.kind==="core")&&l.invulnerable||this._dist(t.pos.x,t.pos.y,l.pos.x,l.pos.y)>11)&&(t.target=null)}!t.target&&n>=t.nextTargetAt&&(t.nextTargetAt=n+.35+Math.random()*.2,t.target=this._minionFindTarget(t));const c=t.target;if(c){const l=c.pos.x,h=c.pos.y,d=l-t.pos.x,u=h-t.pos.y,m=Math.hypot(d,u)||.001,g=t.range+(c.radius||0)*.85;if(t.facingX=d/m,t.facingZ=u/m,m>g){const _=t.speed*(t.slowUntil>n?Math.max(.4,1-t.slowPct):1);this._moveEnt(t,d/m*_*e,u/m*_*e),i=!0}else t.attackCooldown<=0&&(t.attackCooldown=1/t.attackSpeed,t.attackAnim=1,t.type==="ranged"||t.type==="siege"?this._spawnProjectile({owner:null,team:t.team,kind:"minion",homing:c,target:c,x:t.pos.x+t.facingX*.5,z:t.pos.y+t.facingZ*.5,dirX:t.facingX,dirZ:t.facingZ,speed:t.type==="siege"?22:20,dmg:t.attack,dmgType:"physical",radius:.38,y:1.25,color:t.team===0?"#8fe2ff":"#ff9d8f",life:2.2}):this._dealDamage(c,t.attack,"physical",null,{}))}else{const h=ie(t.pos.y+t.dir*2)+t.laneOffset*.7-t.pos.x,d=t.dir*4,u=Math.hypot(h,d)||1,m=t.speed*(t.slowUntil>n?Math.max(.4,1-t.slowPct):1);this._moveEnt(t,h/u*m*e,d/u*m*e),t.facingX=h/u,t.facingZ=d/u,i=!0}}t.model.position.set(t.pos.x,0,t.pos.y);let a=Math.atan2(t.facingX,t.facingZ)-t.model.rotation.y;for(;a>Math.PI;)a-=Math.PI*2;for(;a<-Math.PI;)a+=Math.PI*2;t.model.rotation.y+=a*Math.min(1,e*12),Fg(t.model,e,n,i,Math.max(0,t.attackAnim))}_updateStructures(t){for(const e of this.structures)if(Bg(e.model,t,this.time,!e.dead,!e.invulnerable),!(e.kind!=="tower"||e.dead)){if(e.nextAttackAt-=t,e.target){const n=e.target;(n.dead||this._dist(e.pos.x,e.pos.y,n.pos.x,n.pos.y)>e.range+.6)&&(e.target=null)}if(e.forcedTarget){const n=e.forcedTarget;n.dead||this.time>e.forcedUntil||this._dist(e.pos.x,e.pos.y,n.pos.x,n.pos.y)>e.range+.8?e.forcedTarget=null:e.target!==n&&(e.target=n,e.nextAttackAt=Math.min(e.nextAttackAt,.25))}if(this.time>=e.retargetAt&&(e.retargetAt=this.time+.3,!e.forcedTarget&&(!e.target||e.target.kind==="hero"))){let n=null,i=1/0,r=null,o=1/0;for(const c of this.minions){if(c.team===e.team||c.dead)continue;const l=this._dist(e.pos.x,e.pos.y,c.pos.x,c.pos.y);l<=e.range&&l<i&&(i=l,n=c)}for(const c of this.heroes){if(c.team===e.team||c.dead)continue;const l=this._dist(e.pos.x,e.pos.y,c.pos.x,c.pos.y);l<=e.range&&l<o&&(o=l,r=c)}const a=n||r;if(a)e.target=a;else if(!e.target||e.target.kind!=="hero")e.target=null;else{const c=e.target;(c.dead||this._dist(e.pos.x,e.pos.y,c.pos.x,c.pos.y)>e.range)&&(e.target=null)}}if(e.target&&e.nextAttackAt<=0){e.nextAttackAt=.95;const n=e.target,i=150+Math.min(135,this.matchTime*.9);this._spawnProjectile({owner:e,team:e.team,kind:"tower",homing:n,target:n,x:e.pos.x,z:e.pos.y,dirX:0,dirZ:1,speed:27,dmg:i,dmgType:"physical",radius:.5,y:6.6,color:e.team===0?"#ffe08a":"#ff8a7e",life:2.8,vsMinion:1.35}),this._nearPlayer(e.pos.x,e.pos.y,28)&&this.audio?.sfx("shot",{vol:.35})}}}_respawnMonster(t){t.dead=!1,t.hp=t.maxHp,t.state="idle",t.target=null,t.deathAnim=0,t.pos.x=t.home.x,t.pos.y=t.home.y,t.slowUntil=0,t.stunUntil=0,t.model.position.set(t.pos.x,0,t.pos.y),t.model.rotation.y=t.home.y>0?Math.PI:0,Ar(t.model,.016,this.time,{attack:0,dead:0,combat:!1}),t.barEl&&(t.barEl.classList.remove("hidden"),this._refreshBar(t))}_updateMonsters(t){for(const e of this.monsters){if(e.dead){e.deathAnim=Math.min(1,e.deathAnim+t*2.4),Ar(e.model,t,this.time,{attack:0,dead:e.deathAnim,combat:!1}),this.time>=e.respawnAt&&this._respawnMonster(e);continue}if(e.attackCooldown=Math.max(0,e.attackCooldown-t),e.attackAnim=Math.max(0,e.attackAnim-t*1.9),e.hitFlash>0&&(e.hitFlash-=t),e.stunUntil>this.time){Ar(e.model,t,this.time,{attack:0,dead:0,combat:!0});continue}const n=e.home;let i=!1;if(e.state!=="combat"){for(const o of this.heroes)if(!(o.dead||o.invulnUntil&&o.invulnUntil>this.time)&&this._dist(o.pos.x,o.pos.y,e.pos.x,e.pos.y)<3.2){e.state="combat",e.target=o,e.lastProvoked=this.time;break}}if(e.state==="combat"){const o=e.target;if(!o||o.dead||this.time>e.lastProvoked+9||this._dist(o.pos.x,o.pos.y,n.x,n.y)>14)e.state="return",e.target=null;else{const a=o.pos.x-e.pos.x,c=o.pos.y-e.pos.y,l=Math.hypot(a,c)||.001;if(e.facing.x=a/l,e.facing.y=c/l,l>e.range+(o.radius||0)*.7){const h=e.moveSpeed*(e.slowUntil>this.time?Math.max(.4,1-e.slowPct):1);this._moveEnt(e,a/l*h*t,c/l*h*t),i=!0}else e.attackCooldown<=0&&(e.attackCooldown=1/e.attackSpeed,e.attackAnim=1,e.lastProvoked=this.time,this._dealDamage(o,e.attack,"physical",null,{}))}}else if(e.state==="return"){const o=n.x-e.pos.x,a=n.y-e.pos.y,c=Math.hypot(o,a);if(c<.7)e.state="idle",e.pos.x=n.x,e.pos.y=n.y,e.hp=e.maxHp,e.facing.x=0,e.facing.y=n.y>0?1:-1,this._refreshBar(e);else{const l=e.moveSpeed*1.3*t;this._moveEnt(e,o/c*l,a/c*l),e.facing.x=o/c,e.facing.y=a/c,i=!0}}else e.hp=Math.min(e.maxHp,e.hp+e.maxHp*.05*t);e.model.position.set(e.pos.x,0,e.pos.y);let r=Math.atan2(e.facing.x,e.facing.y)-e.model.rotation.y;for(;r>Math.PI;)r-=Math.PI*2;for(;r<-Math.PI;)r+=Math.PI*2;e.model.rotation.y+=r*Math.min(1,t*8),e.moving=i,Ar(e.model,t,this.time,{attack:Math.max(0,e.attackAnim),dead:0,combat:e.state==="combat"})}}_respawnHero(t){this.fountains[t.team];const e=t.team===0?42:-42;t.dead=!1,t.deathAnim=0,t.hp=t.maxHp,t.mp=t.maxMp,t.shield=0,t.hot=null,t.channel=null,t.dash=null,t.chase=null,t.stunUntil=0,t.slowUntil=0,t.pos.x=ye(ie(e)+(t.isPlayer?0:(t.slot%5-2)*.95),Jt.minX,Jt.maxX),t.pos.y=e,t.facing.x=0,t.facing.y=t.team===0?-1:1,t.invulnUntil=this.time+2.2,t.lastDamagedTime=-99,t.model.position.set(t.pos.x,0,t.pos.y),t.model.rotation.y=Math.atan2(t.facing.x,t.facing.y),ts(t.model,.016,this.time,{moving:!1,dead:0,attack:0,cast:0,flash:0}),this._refreshBar(t),t.isPlayer?(this._snapCamera(!0),this._floatText(t.pos.x,3.8,t.pos.y,"RESPAWNED","info"),this.audio?.sfx("revive",{vol:.6})):t.team===this.player.team&&this._floatText(t.pos.x,3.8,t.pos.y,"RESPAWNED","info")}_updateHeroes(t){const e=this.time;for(const n of this.heroes){n.attackCooldown>0&&(n.attackCooldown=Math.max(0,n.attackCooldown-t)),n.attackAnim>0&&(n.attackAnim=Math.max(0,n.attackAnim-t/.32)),n.castAnim>0&&(n.castAnim=Math.max(0,n.castAnim-t/.45)),n.healCd>0&&(n.healCd=Math.max(0,n.healCd-t)),n.recallCd>0&&(n.recallCd=Math.max(0,n.recallCd-t));for(let _=0;_<3;_++)n.cds[_]>0&&(n.cds[_]=Math.max(0,n.cds[_]-t));if(n.hitFlash>0&&(n.hitFlash=Math.max(0,n.hitFlash-t)),n.shield>0&&n.shieldUntil<=e&&(n.shield=0,this._refreshBar(n)),n.dead){if(n.deathAnim=Math.min(1,n.deathAnim+t*2.8),e>=n.respawnAt){this._respawnHero(n);continue}n.model.position.set(n.pos.x,0,n.pos.y),ts(n.model,t,e,{moving:!1,dead:n.deathAnim,attack:0,cast:0,flash:0,speed:0});continue}n.deathAnim>0&&(n.deathAnim=Math.max(0,n.deathAnim-t*4));const i=n.stats;n.mp=Math.min(n.maxMp,n.mp+i.mpRegen*(n.buffs.blueUntil>e?1.8:1)*t+(n.buffs.blueUntil>e?n.maxMp*.012*t:0)),e-n.lastDamagedTime>6&&(n.hp=Math.min(n.maxHp,n.hp+n.maxHp*.012*t));const r=this.fountains[n.team];((n.team===0?n.pos.y>39.4:n.pos.y<-39.4)||this._dist(n.pos.x,n.pos.y,r.x,r.z)<6.4)&&(n.hp=Math.min(n.maxHp,n.hp+n.maxHp*.075*t),n.mp=Math.min(n.maxMp,n.mp+n.maxMp*.075*t)),n.hot&&(e>=n.hot.until?n.hot=null:this._healEntity(n,n.hot.perSec*t,n,{silent:!0}));let a=!1;if(n.channel&&n.channel.type==="recall"&&(a=!0,e>=n.channel.until)){const _=n.team===0?42.4:-42.4;n.pos.x=ye(ie(_),Jt.minX,Jt.maxX),n.pos.y=_,n.facing.x=0,n.facing.y=n.team===0?-1:1,n.channel=null,n.chase=null,a=!1,this._floatText(n.pos.x,3.6,n.pos.y,"Recalled","info"),n.isPlayer&&this.audio?.sfx("recall",{vol:.55})}if(n.dash){ts(n.model,t,e,{moving:!0,speed:1.8,attack:0,cast:Math.max(0,n.castAnim),dead:0,flash:n.hitFlash>0?.85:0});continue}const c=e<n.stunUntil;let l=0,h=0,d=!1,u=1;if(n.slowUntil>e&&(u*=Math.max(.35,1-n.slowPct)),n.hasteUntil>e&&(u*=1+n.hastePct),!c&&!a)if(n.isPlayer){const _=this._playerInput();if(_.len>.14){n.channel&&this._interruptChannel(n),n.chase=null;let p=_.x,f=_.z;const b=Math.hypot(p,f);b>1&&(p/=b,f/=b),l=p*i.moveSpeed*u,h=f*i.moveSpeed*u,d=!0}else if(n.chase){const p=n.chase.target;if(!p||p.dead||e>=n.chase.until||(p.kind==="tower"||p.kind==="core")&&p.invulnerable)n.chase=null;else{const f=p.pos.x-n.pos.x,b=p.pos.y-n.pos.y,v=Math.hypot(f,b)||.001,x=i.range+(p.radius||0)+.15;v>x?(l=f/v*i.moveSpeed*u,h=b/v*i.moveSpeed*u,d=!0,this._updateFacing(n,f/v,b/v,t)):n.attackCooldown<=0&&this._heroBasicAttack(n,p)}}}else{const _=this._updateBotAI(n,t);if(_&&(_.x!==0||_.z!==0)){const p=Math.hypot(_.x,_.z)||1,f=Math.min(1,p);l=_.x/p*f*i.moveSpeed*u,h=_.z/p*f*i.moveSpeed*u,d=!0}}else n.attackCooldown<.1&&n.isPlayer;if(d){const _=n.pos.x,p=n.pos.y;this._moveEnt(n,l*t,h*t);const f=n.pos.x-_,b=n.pos.y-p,v=Math.hypot(f,b);v>5e-4&&this._updateFacing(n,f/v,b/v,t),n.isPlayer||(n.ai.stuck=v<8e-4?(n.ai.stuck||0)+t:0)}n.moving=d,n.model.position.set(n.pos.x,0,n.pos.y);let g=Math.atan2(n.facing.x,n.facing.y)-n.model.rotation.y;for(;g>Math.PI;)g-=Math.PI*2;for(;g<-Math.PI;)g+=Math.PI*2;n.model.rotation.y+=g*Math.min(1,t*14),ts(n.model,t,e,{moving:d,speed:u,attack:Math.max(0,n.attackAnim),cast:Math.max(0,n.castAnim),dead:n.deathAnim,flash:n.hitFlash>0?.85:0}),n._barAcc=(n._barAcc||0)+t,n._barAcc>.22&&(n._barAcc=0,this._refreshBar(n))}}_botUseHeal(t){return t.healCd>0||this.time<t.stunUntil?!1:(t.healCd=He.cd,t.hot={perSec:t.maxHp*He.healPct/He.duration,until:this.time+He.duration},t.hastePct=Math.max(t.hasteUntil>this.time?t.hastePct:0,He.speedBoost),t.hasteUntil=this.time+He.duration,!0)}_botAllyNeedsHeal(t,e){for(const n of this.heroes)if(!(n.team!==t.team||n.dead)&&!(n.hp/n.maxHp>.58)&&this._dist(n.pos.x,n.pos.y,t.pos.x,t.pos.y)<=e)return!0;return!1}_updateBotAI(t,e){const n=t.ai,i=this.time,r=t.stats,o=t.pos.x,a=t.pos.y;if(i>=n.shopAt&&(n.shopAt=i+2.2+Math.random()*2.4,t.items.length<6)){const S=(Rc[t.hero.role]||Rc.Fighter).find(P=>!t.items.some(D=>D.id===P)),M=S?yc[S]:null;M&&t.gold>=M.cost&&(t.gold-=M.cost,t.items.push(M),t.shopCount++,this._recalcStats(t),M.stats.maxHp&&(t.hp=Math.min(t.maxHp,t.hp+M.stats.maxHp*.45)),t.items.length>1&&i-(n.lastBuyFx||-99)>1.5&&(n.lastBuyFx=i,this._floatText(o,3.8,a,M.name,"info")))}const c=this.fountains[t.team],l=this._dist(o,a,c.x,c.z),h=t.hp/t.maxHp;if(!n.retreat&&h<.27&&(n.retreat=!0,n.target=null),n.retreat&&h>.72&&(n.retreat=!1),n.retreat){if(h<.5&&t.healCd<=0&&this._botUseHeal(t),l>4.4){const R=c.x-o,S=c.z-a,M=Math.hypot(R,S)||1;return{x:R/M,z:S/M}}return{x:0,z:0}}if(h<.42&&t.healCd<=0&&i>t.lastDamagedTime-.2&&this._botUseHeal(t),(n.stuck||0)>.45&&i>=(n.unstickUntil||0)&&(n.stuck=0,n.unstickUntil=i+.55,n.strafeDir=-(n.strafeDir||1)),i<(n.unstickUntil||0)){const R=t.team===0?-1:1;return{x:(n.strafeDir||1)*.85,z:R*.5}}let d=null;for(const R of this.structures){if(R.kind!=="tower"||R.team===t.team||R.dead||this._dist(o,a,R.pos.x,R.pos.y)>R.range+.8)continue;let S=0;for(const M of this.minions)M.team!==t.team||M.dead||this._dist(M.pos.x,M.pos.y,R.pos.x,R.pos.y)<=R.range&&S++;if(S===0){d=R;break}}if(d){const R=o-d.pos.x,S=a-d.pos.y,M=Math.hypot(R,S)||1;return{x:R/M,z:S/M}}const u=ws(t.team),m=this.towers[u],g=t.team===0?-1:1;let _=null;m.outer.dead?m.inner.dead||(_=m.inner):_=m.outer;const p=R=>!!_&&(g<0?R<_.pos.y-2.5:R>_.pos.y+2.5);if(i>=n.retargetAt){n.retargetAt=i+.38+Math.random()*.3;let R=null,S=1/0;const M=(D,V=!1)=>{if(!D||D.dead||D.kind==="hero"&&D.invulnUntil>i||(D.kind==="tower"||D.kind==="core")&&D.invulnerable||!V&&D.kind!=="tower"&&D.kind!=="core"&&p(D.pos.y))return;const G=this._dist(o,a,D.pos.x,D.pos.y);if(G>15.5)return;let W=G;D.kind==="hero"?(W-=2.8+(1-D.hp/D.maxHp)*2.4,D.isPlayer&&(W-=.4)):D.kind==="minion"?W+=.9:D.kind==="monster"?(W+=.8,D.state==="combat"&&D.target&&D.target.team===t.team&&(W-=2.2)):D.kind==="tower"?W+=1.2:D.kind==="core"&&(W+=.8),W<S&&(S=W,R=D)};for(const D of this.heroes)D.team!==t.team&&M(D);for(const D of this.minions)D.team!==t.team&&M(D);for(const D of this.structures)D.team!==t.team&&M(D);const P=n.target;if(!R&&h>.55&&P&&P.kind==="monster"&&!P.dead)R=P;else if(!R&&h>.6)for(const D of this.monsters)D.dead||this._dist(o,a,D.pos.x,D.pos.y)<11&&M(D);if(P&&!P.dead&&P.kind==="hero"&&P.invulnUntil<=i&&!p(P.pos.y)&&this._dist(o,a,P.pos.x,P.pos.y)<r.range+5&&(!R||R.kind!=="hero"||S>this._dist(o,a,P.pos.x,P.pos.y)-1.2))return n.target=P,this._botFight(t,P,n,r,h);n.target=R}const f=n.target;if((!f||f.dead||(f.kind==="tower"||f.kind==="core")&&f.invulnerable||f.kind==="hero"&&f.invulnUntil>i)&&(n.target=null),n.target)return this._botFight(t,n.target,n,r,h);let b=null;m.outer.dead?m.inner.dead?b=this.cores[u]:b=m.inner:b=m.outer;let v=ye(a+g*8,Jt.minZ+4,Jt.maxZ-4);b&&(v=ye(b.pos.y-g*12.2,Jt.minZ+3.5,Jt.maxZ-3.5));const T=ie(v)+n.laneSide*.9-o,A=v-a,C=Math.hypot(T,A)||1;return C<1.6?{x:0,z:0}:{x:T/C,z:A/C}}_botFight(t,e,n,i,r){const o=this.time,a=t.pos.x,c=t.pos.y,l=e.pos.x,h=e.pos.y,d=l-a,u=h-c,m=Math.hypot(d,u)||.001,g=d/m,_=u/m,p=i.range+(e.radius||0)*.72+.25;if(o>=n.nextSkillAt&&!t.dash&&!t.channel){let f=-1,b=ke(l,h);for(let v=0;v<3;v++){const x=t.hero.skills[v];if(!(!x||t.cds[v]>0||t.mp<x.mana||Ra(t.level,v)<=0)){if(x.type==="heal"){if((r<.62||this._botAllyNeedsHeal(t,x.radius||5))&&(f=v,b=ke(a,c)),f>=0)break;continue}if(x.type==="dash"){if(m>p+.8&&m<=Math.min(x.dist||x.range||6,7.5)){f=v,b=ke(l,h);break}continue}if(x.type==="nova"){if(m>(x.radius||4)*.82+(e.radius||0))continue}else if(x.type==="aoe"){if(m>(x.range||8)+(e.radius||0))continue;if(v===2&&e.kind==="minion"&&r>.55){let T=0;for(const A of this.minions)A.team===t.team||A.dead||this._dist(A.pos.x,A.pos.y,l,h)<=(x.radius||4)&&T++;if(T<3)continue}}else if(m>(x.range||8)+(e.radius||0))continue;f=v,b=ke(l+g*.9,h+_*.9);break}}f>=0&&this._castSkill(t,f,b)&&(n.nextSkillAt=o+.55+Math.random()*.9)}if(m<=p+.35){if(this._heroBasicAttack(t,e),e.kind==="hero"&&t.attackCooldown>.12&&!t.dash&&!t.channel){const f=n.strafeDir||1;return{x:-_*f*.6-g*.08,z:g*f*.6-_*.08}}return{x:0,z:0}}return{x:g,z:_}}openModal(t){if(!t||this.ended||this.modal===t)return;this.modal=t;const e={pause:this.dom.modalPause,shop:this.dom.modalShop,score:this.dom.modalScore};for(const n of Object.keys(e))e[n]?.classList.toggle("show",n===t);if(this.keys.clear(),this._resetJoystick(),t==="pause"){this.dom.pauseScoreLine&&(this.dom.pauseScoreLine.textContent=`${this.teamKills[0]} — ${this.teamKills[1]} · ${this._fmtTime(this.matchTime)}`);const n=La("pause-tip");n&&(n.textContent=Qi[Math.floor(Math.random()*Qi.length)])}else t==="shop"?this._renderShop():t==="score"&&this._renderScore();this.audio?.sfx("click",{vol:.6})}closeModal(){if(!(!this.modal||this.modal==="end")){this.modal=null,this.scoreTab=!1;for(const t of[this.dom.modalPause,this.dom.modalShop,this.dom.modalScore])t?.classList.remove("show");this.audio?.sfx("click",{vol:.45})}}_renderShop(){const t=this.player;if(!t||!this.dom.shopGrid)return;const e=new Set(t.items.map(r=>r.id)),n=Math.floor(t.gold);this.dom.shopGold&&(this.dom.shopGold.textContent=String(n));const i=t.items.length>=6;this.dom.shopGrid.innerHTML=xh.map(r=>{const o=e.has(r.id),a=o||i||t.gold<r.cost;return`<button class="shop-item${o?" owned":""}" type="button" data-buy="${r.id}" style="--ic-col:${r.color}"${a?" disabled":""}>
        <span class="si-icon">${fn(r.icon)}</span>
        <span class="si-body"><span class="si-name">${r.name}</span><span class="si-desc">${r.desc}</span></span>
        ${o?'<span class="si-owned">OWNED</span>':`<span class="si-cost">${fn("coin")}${r.cost}</span>`}
      </button>`}).join(""),this.dom.shopHint&&(this.dom.shopHint.textContent=i?"Item slots full · 6 / 6 equipped":`Up to 6 items · ${t.items.length} / 6 equipped · purchases apply immediately`)}_buyPlayerItem(t){const e=this.player,n=yc[t];return!e||!n||this.modal!=="shop"?!1:e.items.length>=6||e.items.some(i=>i.id===t)||e.gold<n.cost?(this.audio?.sfx("error",{vol:.5}),!1):(e.gold-=n.cost,e.items.push(n),e.shopCount++,this._recalcStats(e),this.audio?.sfx("buy",{vol:.9}),this._renderShop(),this._updateUI(0),!0)}_renderScore(){if(!this.player||!this.dom.scoreBody)return;const e=this.time,n=(i,r,o)=>{const a=this.heroes.filter(h=>h.team===i).sort((h,d)=>d.kills*2+d.assists+d.cs*.05-(h.kills*2+h.assists+h.cs*.05)),c=a.reduce((h,d)=>h+d.kills,0),l=a.map(h=>{const d=Array.from({length:6},(g,_)=>h.items[_]?`<span class="sr-item" style="--c:${h.items[_].color}">${fn(h.items[_].icon)}</span>`:'<span class="sr-item empty">·</span>').join(""),u=h.dead?` · <span class="sr-resp">Respawn ${Math.max(0,Math.ceil(h.respawnAt-e))}s</span>`:"",m=Math.round(h.stats.attack+h.stats.power);return`<div class="score-row${h.isPlayer?" is-me":""}${h.dead?" dead":""}">
          <div class="sr-hero">${es(h.hero,this.portraits,"")}<div><b>${h.name}${h.isPlayer?" (You)":""}</b><em>Lv ${h.level} · ${h.hero.role}${u}</em></div></div>
          <div class="sr-num">${h.kills}/${h.deaths}/${h.assists}</div>
          <div class="sr-num">${Math.floor(h.gold)}</div>
          <div class="sr-num">${h.cs}</div>
          <div class="sr-num">${Math.round(h.damageDealt)}</div>
          <div class="sr-items">${d}</div>
          <div class="sr-num">${m}</div>
        </div>`}).join("");return`<div class="score-table ${r}">
        <div class="score-table-head">${o}<b>${c} Kills</b></div>
        <div class="scroll-x">${l}</div>
      </div>`};this.dom.scoreBody.innerHTML=n(0,"blue","DAWN")+n(1,"red","EMBER"),this.dom.scoreSub&&(this.dom.scoreSub.textContent=`${this._fmtTime(this.matchTime)} · KDA / Gold / CS / Damage / Items / Power`)}_endMatch(t,e="core"){if(this.ended)return;this.ended=!0,this.winner=t,this.endReason=e,this.modal="end";for(const a of[this.dom.modalPause,this.dom.modalShop,this.dom.modalScore])a?.classList.remove("show");this.dom.modalEnd?.classList.add("show"),this.keys.clear(),this._resetJoystick();const n=this.player,i=t===n.team,r=La("end-card");r&&r.classList.toggle("lose",!i),this.dom.endTitle&&(this.dom.endTitle.textContent=i?"VICTORY":"DEFEAT");let o;e==="surrender"?o="Your squad conceded the battle. Regroup and reclaim the bridge.":i?o="The enemy Core lies shattered. Dawn reigns over the Celestial Bridge!":o="Your Core has fallen. The Ember legion claims the bridge — for now.",this.dom.endSub&&(this.dom.endSub.textContent=o),this.dom.endKda&&(this.dom.endKda.textContent=`${n.kills} / ${n.deaths} / ${n.assists}`),this.dom.endGold&&(this.dom.endGold.textContent=String(Math.floor(n.goldEarned))),this.dom.endDamage&&(this.dom.endDamage.textContent=String(Math.round(n.damageDealt))),this.dom.endTime&&(this.dom.endTime.textContent=this._fmtTime(this.matchTime)),this.dom.endScore&&(this.dom.endScore.textContent=`${this.teamKills[0]} — ${this.teamKills[1]}`),this.audio?.sfx(i?"victory":"defeat",{vol:1})}_step(t){this.ended||(this.time+=t,this.matchTime+=t,this.frame++,this.matchTime>=this.nextWaveAt&&(this._spawnWave(),this.nextWaveAt+=22),this._updateDashes(),this._updateHeroes(t),this._updateProjectiles(t),this._updateZones(t),this._updateMinions(t),this._updateStructures(t),this._updateMonsters(t),this._updateFloats(),this._updateAnnounce(),this._updateFeed(),this._updateBars())}_updateCamera(t){const e=this.player;if(!e)return;const n=this.portrait?{y:27.5,z:23,look:3.8}:{y:21.5,z:17.5,look:4.6},i=e.pos.x,r=e.pos.y,o=1-Math.exp(-t*(this.ended?1.2:5.2));this.camTarget.x+=(i-this.camTarget.x)*o,this.camTarget.y+=(n.y-this.camTarget.y)*o,this.camTarget.z+=(r+n.z-this.camTarget.z)*o,this.camLook.x+=(i+e.facing.x*1.2-this.camLook.x)*o,this.camLook.y+=(.6-this.camLook.y)*o,this.camLook.z+=(r-n.look-this.camLook.z)*o;let a=0,c=0;if(this.shake>.001){this.shake=Math.max(0,this.shake-t*2.4);const l=this.shake*.4;a=(Math.random()-.5)*l,c=(Math.random()-.5)*l}this.camera.position.set(this.camTarget.x+a,this.camTarget.y+c,this.camTarget.z),this.camera.lookAt(this.camLook.x,this.camLook.y,this.camLook.z),this.sun&&(this.sun.position.set(i-15,38,r+13),this.sun.target.position.set(i,0,r),this.sun.target.updateMatrixWorld())}_updateAim(t){const e=this.player,n=this.aimIndicator;if(!n)return;this.hasMouseAim&&!this.touchMode&&!this.modal&&this._updateAimFromMouse();const i=!this.modal&&!this.ended&&!e.dead&&!this.touchMode;n.visible=i,i&&(n.position.x=this.aim.x,n.position.z=this.aim.y,n.rotation.y=this.time*.7)}_drawMinimap(){const t=this.mm,e=this.dom.minimap;if(!t||!e)return;const n=e.width,i=e.height,r=c=>(c-Jt.minX)/(Jt.maxX-Jt.minX)*n,o=c=>(c-Jt.minZ)/(Jt.maxZ-Jt.minZ)*i;t.clearRect(0,0,n,i);const a=t.createLinearGradient(0,0,0,i);a.addColorStop(0,"rgba(74, 24, 32, 0.94)"),a.addColorStop(.48,"rgba(9, 36, 42, 0.94)"),a.addColorStop(1,"rgba(12, 42, 76, 0.95)"),t.fillStyle=a,t.fillRect(0,0,n,i),t.fillStyle="rgba(70, 165, 215, 0.24)",t.fillRect(0,o(-5.2),n,o(5.2)-o(-5.2)),t.strokeStyle="rgba(160, 230, 255, 0.22)",t.lineWidth=1,t.beginPath(),t.moveTo(0,o(-5.2)),t.lineTo(n,o(-5.2)),t.moveTo(0,o(5.2)),t.lineTo(n,o(5.2)),t.stroke(),t.lineCap="round",t.lineJoin="round",t.strokeStyle="rgba(255, 226, 165, 0.16)",t.lineWidth=22,t.beginPath();for(let c=-62;c<=62;c+=4){const l=r(ie(c)),h=o(c);c===-62?t.moveTo(l,h):t.lineTo(l,h)}t.stroke(),t.strokeStyle="rgba(255, 232, 180, 0.32)",t.lineWidth=2,t.stroke();for(const c of this.structures){const l=r(c.pos.x),h=o(c.pos.y);if(c.dead){const u=c.kind==="core"?5.5:3.6;t.strokeStyle="rgba(255, 255, 255, 0.2)",t.lineWidth=1.5,t.beginPath(),t.moveTo(l-u,h-u),t.lineTo(l+u,h+u),t.moveTo(l+u,h-u),t.lineTo(l-u,h+u),t.stroke();continue}const d=c.team===0?"#67d0ff":"#ff756b";t.fillStyle=d,t.strokeStyle="rgba(0, 0, 0, 0.55)",t.lineWidth=1,c.kind==="core"?(t.beginPath(),t.arc(l,h,6,0,6.283),t.fill(),t.stroke(),t.fillStyle="rgba(255, 255, 255, 0.85)",t.beginPath(),t.arc(l,h,2.3,0,6.283),t.fill()):(t.fillRect(l-4,h-4,8,8),t.strokeRect(l-4,h-4,8,8))}for(const c of this.monsters){if(c.dead)continue;const l=r(c.pos.x),h=o(c.pos.y);t.fillStyle=c.buffType==="red"?"#ffb06c":"#8fdcff",t.beginPath(),t.arc(l,h,3.2,0,6.283),t.fill()}for(const c of this.minions)c.dead||(t.fillStyle=c.team===0?"rgba(110, 205, 255, 0.85)":"rgba(255, 126, 116, 0.85)",t.fillRect(r(c.pos.x)-1.2,o(c.pos.y)-1.2,2.4,2.4));for(const c of this.heroes){if(c.dead)continue;const l=r(c.pos.x),h=o(c.pos.y);c.isPlayer?(t.fillStyle="#ffe08a",t.strokeStyle="#ffffff",t.lineWidth=1.6,t.beginPath(),t.arc(l,h,5.4,0,6.283),t.fill(),t.stroke(),t.strokeStyle="rgba(255, 255, 255, 0.9)",t.lineWidth=2,t.beginPath(),t.moveTo(l,h),t.lineTo(l+c.facing.x*9,h+c.facing.y*9),t.stroke()):(t.fillStyle=c.team===0?"#57b8ff":"#ff5a52",t.strokeStyle="rgba(0, 0, 0, 0.6)",t.lineWidth=1,t.beginPath(),t.arc(l,h,4.3,0,6.283),t.fill(),t.stroke(),t.fillStyle="rgba(255, 255, 255, 0.9)",t.beginPath(),t.arc(l-1.2,h-1.2,1.1,0,6.283),t.fill())}}_updateUI(t){const e=this.player,n=this.dom;if(!e||!n.hudHpFill)return;n.scoreBlue.textContent=String(this.teamKills[0]),n.scoreRed.textContent=String(this.teamKills[1]),n.gameTimer.textContent=this._fmtTime(this.matchTime),n.hudKda.textContent=`${e.kills} / ${e.deaths} / ${e.assists}`,n.hudGold.textContent=String(Math.floor(e.gold)),n.hudCs.textContent=String(e.cs),n.hudLevel.textContent=String(e.level),n.hudHeroName.textContent=e.hero.name;const i=ye(e.hp/e.maxHp,0,1);n.hudHpFill.style.width=`${i*100}%`,n.hudHpText.textContent=`${Math.ceil(e.hp)} / ${Math.round(e.maxHp)}`,n.hudHpFill.parentElement.classList.toggle("low",i<.3),n.hudMpFill.style.width=`${ye(e.mp/e.maxMp,0,1)*100}%`,n.hudMpText.textContent=`${Math.floor(e.mp)} / ${Math.round(e.maxMp)}`;const r=Ca(e.level),o=e.level>=15?0:ye(e.xp/r,0,1);if(n.hudXpFill.style.width=`${o*100}%`,n.hudXpText.textContent=e.level>=15?"MAX LEVEL":`${Math.floor(e.xp)} / ${r}`,this.skillBtns)for(let a=0;a<this.skillBtns.length;a++){const c=this.skillBtns[a],l=e.hero.skills[a];if(!l)continue;const h=Ra(e.level,a),d=e.cds[a],u=h>0&&d>.04;c.classList.toggle("is-locked",h<=0),c.classList.toggle("cooling",u),c.classList.toggle("no-mana",h>0&&e.mp<l.mana);const m=c.querySelector(".skill-cd"),g=c.querySelector(".skill-lv");m&&(h<=0?(m.textContent=a===2?"LV 4":"LOCKED",m.style.setProperty("--pct","100")):u?(m.textContent=d>=1?String(Math.ceil(d)):d.toFixed(1),m.style.setProperty("--pct",String(ye((1-d/Math.max(.01,e.cdMax[a]))*100,0,100)))):(m.textContent="",m.style.setProperty("--pct","0"))),g&&(g.textContent=h>0?`Lv ${h}`:a===2?"Lv 4":"Lv 1")}if(n.btnHeal&&(n.btnHeal.classList.toggle("cooling",e.healCd>.04),n.healCd.textContent=e.healCd>.04?String(Math.ceil(e.healCd)):""),n.btnRecall&&(n.btnRecall.classList.toggle("cooling",e.recallCd>.04),n.recallCd.textContent=e.recallCd>.04?String(Math.ceil(e.recallCd)):""),n.channelBar){const a=e.channel&&e.channel.type==="recall"?e.channel:null;if(n.channelBar.classList.toggle("show",!!a&&!this.ended),a){const c=ye((this.time-a.start)/Math.max(.01,a.until-a.start),0,1);n.channelText.textContent=`Recalling... ${Math.ceil(Math.max(0,a.until-this.time))}s`,n.channelFill.style.width=`${c*100}%`}}if(n.respawnOverlay){const a=e.dead&&!this.ended;n.respawnOverlay.classList.toggle("show",a),a&&(n.respawnTime.textContent=String(Math.max(0,Math.ceil(e.respawnAt-this.time))))}if(n.buffBar){const a=this.time,c=[];e.buffs.redUntil>a&&c.push(`<span class="buff red">DMG <b>${Math.ceil(e.buffs.redUntil-a)}s</b></span>`),e.buffs.blueUntil>a&&c.push(`<span class="buff blue">CDR <b>${Math.ceil(e.buffs.blueUntil-a)}s</b></span>`),e.hot&&e.hot.until>a&&!e.dead&&c.push(`<span class="buff green">Regen <b>${Math.ceil(e.hot.until-a)}s</b></span>`),e.shield>.5&&e.shieldUntil>a&&!e.dead&&c.push(`<span class="buff">Shield <b>${Math.round(e.shield)}</b></span>`),e.stunUntil>a&&!e.dead&&c.push('<span class="buff red">Stunned</span>');const l=c.join("");l!==this._buffHtml&&(this._buffHtml=l,n.buffBar.innerHTML=l)}!this._hintFaded&&this.matchTime>18&&(this._hintFaded=!0,n.gameHint&&(n.gameHint.style.opacity="0")),this.minimapAcc=(this.minimapAcc||0)+t,this.minimapAcc>.1&&(this.minimapAcc=0,this._drawMinimap()),this.uiAcc=(this.uiAcc||0)+t,this.uiAcc>.05&&(this.uiAcc=0,this.modal==="score"&&(this._scoreAcc=(this._scoreAcc||0)+.05,this._scoreAcc>.45&&(this._scoreAcc=0,this._renderScore())),this.modal==="shop"&&n.shopGold&&(n.shopGold.textContent=String(Math.floor(e.gold))))}update(t){this.disposed||(!this.modal&&!this.ended?this._step(t):this.ended&&(this.time+=t*.35,this._updateFloats(),this._updateFeed(),this._updateBars()),this._updateCamera(t),this._updateAim(t),this._updateUI(t),this.renderer&&this.renderer.render(this.scene,this.camera))}}class Zg{constructor(){this.ctx=null,this.master=null,this.musicGain=null,this.sfxGain=null,this.muted=!1,this.mode="off",this.timer=null,this.step=0,this.lastSfx=new Map;try{this.muted=localStorage.getItem("dawnverse_muted")==="1"}catch{}}unlock(){if(this.ctx){this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{});return}try{const t=window.AudioContext||window.webkitAudioContext;if(!t)return;if(this.ctx=new t,this.master=this.ctx.createGain(),this.master.gain.value=this.muted?0:.6,this.master.connect(this.ctx.destination),this.musicGain=this.ctx.createGain(),this.musicGain.gain.value=.17,this.musicGain.connect(this.master),this.sfxGain=this.ctx.createGain(),this.sfxGain.gain.value=.42,this.sfxGain.connect(this.master),this.pendingMode){const e=this.pendingMode;this.pendingMode=null,this.setMode(e)}}catch{this.ctx=null}}setMuted(t){this.muted=!!t;try{localStorage.setItem("dawnverse_muted",this.muted?"1":"0")}catch{}this.master&&this.ctx&&this.master.gain.setTargetAtTime(this.muted?0:.6,this.ctx.currentTime,.03)}toggle(){return this.setMuted(!this.muted),this.muted}setMode(t){if(!this.ctx){this.pendingMode=t,this.mode=t;return}if(this.mode=t,this.timer&&(clearInterval(this.timer),this.timer=null),t==="off"||this.muted)return;this.step=0;const e=t==="lobby"?430:310;this.timer=setInterval(()=>this._tick(),e)}_tick(){if(!this.ctx||this.muted||this.mode==="off"||this.ctx.state!=="running")return;const t=this.ctx.currentTime+.03,e=this.step++;if(this.mode==="lobby"){const n=[293.66,369.99,440,554.37,659.25,739.99,880,1108.73],i=[0,2,4,3,5,4,2,1,0,3,5,7,6,4,2,3],r=n[i[e%i.length]];this._note(r,.9,"triangle",.11,t,this.musicGain),e%4===0&&this._note(r/4,1.7,"sine",.2,t,this.musicGain),e%8===0&&(this._note(r*1.5,1.8,"sine",.06,t,this.musicGain),this._note(r*.75,1.2,"sine",.07,t+.21,this.musicGain))}else{const n=[110,110,130.81,98,110,110,146.83,123.47],i=n[e%n.length];e%2===0&&(this._note(i,.25,"sine",.32,t,this.musicGain),this._noise(.05,.05,180,t,this.musicGain)),e%4===1&&this._noise(.08,.04,2600,t,this.musicGain,.8),e%8===4&&this._note(i*2,.4,"triangle",.12,t,this.musicGain),e%16===12&&this._note(i*3,.7,"sawtooth",.045,t,this.musicGain,380)}}_note(t,e,n,i,r,o,a){const c=this.ctx;if(!c)return;const l=c.createOscillator(),h=c.createGain();l.type=n,l.frequency.setValueAtTime(t,r),a&&l.frequency.exponentialRampToValueAtTime(Math.max(30,a),r+e),h.gain.setValueAtTime(1e-4,r),h.gain.exponentialRampToValueAtTime(Math.max(2e-4,i),r+Math.min(.025,e*.2)),h.gain.exponentialRampToValueAtTime(1e-4,r+e),l.connect(h),h.connect(o||this.sfxGain),l.start(r),l.stop(r+e+.03)}_noise(t,e,n,i,r,o=.9){const a=this.ctx;if(!a)return;const c=Math.max(1,Math.floor(a.sampleRate*t)),l=a.createBuffer(1,c,a.sampleRate),h=l.getChannelData(0);for(let g=0;g<c;g++)h[g]=(Math.random()*2-1)*(1-g/c);const d=a.createBufferSource();d.buffer=l;const u=a.createBiquadFilter();u.type="bandpass",u.frequency.value=n,u.Q.value=o;const m=a.createGain();m.gain.value=e,d.connect(u),u.connect(m),m.connect(r||this.sfxGain),d.start(i)}sfx(t,e={}){if(!this.ctx||this.muted||this.ctx.state!=="running")return;const n=performance.now(),i=t==="hit"||t==="attack"?55:30;if(n-(this.lastSfx.get(t)||0)<i)return;this.lastSfx.set(t,n);const r=this.ctx.currentTime+.005,o=e.vol??1,a=(l,h,d,u,m,g=0)=>this._note(l,h,d,u*o,r+g,null,m),c=(l,h,d,u=0)=>this._noise(l,h*o,d,r+u);switch(t){case"hover":a(740,.05,"sine",.07);break;case"click":a(520,.07,"triangle",.2,760),a(1040,.08,"sine",.08,1300,.03);break;case"select":a(392,.12,"triangle",.22,523),a(784,.2,"sine",.14,1046,.08);break;case"error":a(180,.14,"sawtooth",.16,120),a(140,.18,"sawtooth",.12,90,.08);break;case"attack":c(.07,.16,1900),a(280,.06,"triangle",.1,160);break;case"hit":c(.08,.22,620+Math.random()*200),a(130,.08,"sine",.2,70);break;case"shot":a(820,.14,"triangle",.2,280),c(.08,.1,3200);break;case"magic":a(660,.2,"sine",.2,1320),a(990,.28,"triangle",.1,1980,.05),c(.2,.06,1400);break;case"dash":c(.2,.2,1100),a(240,.2,"sawtooth",.14,520);break;case"blink":a(1200,.1,"sine",.16,420),a(420,.14,"triangle",.1,1500,.05);break;case"whirl":c(.26,.2,800),a(300,.25,"sawtooth",.12,560);break;case"blades":c(.15,.2,2600),a(900,.12,"triangle",.12,400);break;case"pulse":a(180,.35,"sine",.3,70),a(540,.22,"triangle",.1,980);break;case"quake":c(.45,.32,140,0),a(90,.5,"sine",.4,38);break;case"meteor":a(1200,.7,"sawtooth",.1,140),c(.6,.2,500,.1),a(80,.55,"sine",.5,36,.72),c(.5,.36,170,.72);break;case"void":a(300,.45,"sine",.2,110),a(220,.5,"triangle",.1,90,.08);break;case"barrage":a(440,.2,"triangle",.15,880);for(let l=0;l<4;l++)c(.08,.1,2400,l*.14);break;case"chime":a(1046,.3,"sine",.2,1318),a(1568,.4,"sine",.1,1568,.07);break;case"heal":[523,659,784,1046].forEach((l,h)=>a(l,.35,"sine",.13,l,h*.08));break;case"hymn":[392,523,659,784].forEach((l,h)=>a(l,.9,"sine",.14,l,h*.12)),c(.5,.16,160,.4);break;case"death":a(330,.3,"sawtooth",.18,110),c(.3,.16,500,.05);break;case"kill":[523,659,784,1046].forEach((l,h)=>a(l,.25,"triangle",.2,l,h*.07));break;case"announce":a(392,.35,"triangle",.22,392),a(587,.55,"triangle",.2,587,.14),a(784,.5,"sine",.1,784,.14);break;case"levelup":[523,784,1046,1318].forEach((l,h)=>a(l,.32,"triangle",.16,l,h*.06));break;case"buy":a(880,.08,"triangle",.18,1320),a(1320,.16,"sine",.14,1760,.06);break;case"recall":a(262,.5,"sine",.16,1046),a(523,.4,"triangle",.08,2093,.25);break;case"tower":a(70,.9,"sine",.5,32),c(.8,.35,160,0),[330,392,523].forEach((l,h)=>a(l,.5,"triangle",.12,l,.25+h*.09));break;case"victory":[392,523,659,784,1046,1318].forEach((l,h)=>{a(l,.7,"triangle",.2,l,h*.12),a(l*2,.5,"sine",.08,l*2,h*.12)});break;case"defeat":[392,349,293,220,164].forEach((l,h)=>a(l,.8,"sawtooth",.12,l*.94,h*.18));break}}}const Zt=s=>document.getElementById(s),Ki=s=>new Promise(t=>setTimeout(t,s)),ht={scene:"loading",selectedHero:"liora",portraits:{},lobby:null,arena:null,audio:new Zg,renderer:null,tipIndex:0};try{const s=localStorage.getItem("dawnverse_hero");s&&ri[s]&&(ht.selectedHero=s)}catch{}let Cc=null;function Cs(s){let t=Zt("toast");t||(t=document.createElement("div"),t.id="toast",Zt("app").appendChild(t)),t.textContent=s,t.classList.add("show"),clearTimeout(Cc),Cc=setTimeout(()=>t.classList.remove("show"),2200)}function Qn(s,t){const e=Zt("loading-fill");e&&(e.style.width=`${s}%`),t&&(Zt("loading-msg").textContent=t)}function Kg(s){const t=_h[s.role];Zt("hero-role").textContent=t.label,Zt("hero-role").innerHTML=`${fn(t.icon)}<span>${t.label}</span>`,Zt("hero-specialty").textContent=s.specialty,Zt("hero-name").textContent=s.name,Zt("hero-title").textContent=s.title,Zt("hero-tagline").textContent=`${s.tagline}”`,Zt("hero-lore").textContent=s.lore,Zt("hero-role-meta").textContent=t.label;const e=Zt("hero-ratings"),n=[["damage","Damage"],["defense","Defense"],["mobility","Mobility"],["difficulty","Difficulty"]];e.innerHTML=n.map(([r,o])=>{const a=s.rating[r];return`<div class="rating"><div class="rating-top"><span>${o}</span><b>${a}/5</b></div><div class="rating-pips">${[1,2,3,4,5].map(c=>`<i class="${c<=a?"on":""}"></i>`).join("")}</div></div>`}).join(""),Zt("hero-difficulty").innerHTML=[1,2,3,4,5].map(r=>`<i class="${r<=s.difficulty?"on":""}"></i>`).join(""),Zt("enter-sub").textContent=`Play as ${s.name}`;const i=Zt("lobby-screen");i.style.setProperty("--accent",s.look.accent),i.style.setProperty("--h1",s.look.accent)}function jg(){const s=Zt("hero-list");s.innerHTML=Wr.map(t=>{const e=_h[t.role];return`<button class="hero-card" type="button" role="option" data-hero="${t.id}" style="--h1:${t.look.accent};--h2:${t.look.secondary}" aria-label="${t.name}, ${t.role}">
      ${es(t,ht.portraits,"hc-avatar")}
      <span class="hc-name">${t.name}</span>
      <span class="hc-role">${fn(e.icon)}${e.label}</span>
    </button>`}).join("")}function Jg(){Zt("squad-list").innerHTML=Dg.map(s=>{const t=ri[s.hero],e=s.status==="In match";return`<div class="squad-row">
      ${es(t,ht.portraits,"sq-avatar")}
      <div><div class="sq-name">${s.name}</div><div class="sq-rank">${s.rank}</div></div>
      <span class="sq-status ${e?"busy":""}">${s.status}</span>
    </div>`}).join("")}function Qg(){Zt("spell-name").textContent=He.name,Zt("spell-desc").textContent=`Restores ${Math.round(He.healPct*100)}% Health over ${He.duration}s and grants ${Math.round(He.speedBoost*100)}% bonus Movement Speed.`;const s=document.querySelector(".spell-cd");s&&(s.textContent=`${He.cd}s`)}function tl(s,t={}){const e=ri[s];if(!e)return;const n=ht.selectedHero!==s;ht.selectedHero=s;try{localStorage.setItem("dawnverse_hero",s)}catch{}Kg(e),document.querySelectorAll("#hero-list .hero-card").forEach(i=>{const r=i.dataset.hero===s;i.classList.toggle("selected",r),i.setAttribute("aria-selected",r?"true":"false")}),ht.lobby&&ht.lobby.setHero(s,t.instant),!t.silent&&ht.scene==="lobby"&&ht.audio.sfx(n?"select":"hover")}function el(s){ht.scene=s,Zt("lobby-screen").classList.toggle("active",s==="lobby"),Zt("arena-screen").classList.toggle("active",s==="arena"),Zt("vignette").style.opacity=s==="lobby"?"0.55":"1"}function bh(){ht.arena&&(ht.arena.dispose(),ht.arena=null),document.body.classList.remove("in-arena"),el("lobby"),ht.audio.setMode("lobby"),ht.lobby&&ht.lobby.resize(window.innerWidth,window.innerHeight)}function Br(s=ht.selectedHero){ht.audio.unlock(),ht.audio.sfx("click"),ht.arena&&(ht.arena.dispose(),ht.arena=null),ht.selectedHero=s;try{localStorage.setItem("dawnverse_hero",s)}catch{}el("arena"),document.body.classList.add("in-arena"),ht.arena=new Yg({renderer:ht.renderer,audio:ht.audio,portraits:ht.portraits,selectedHeroId:s,onExit:()=>bh(),onRematch:()=>Br(s)}),ht.audio.setMode("battle"),Ps()}function Ps(){if(!ht.renderer)return;const s=window.innerWidth,t=window.innerHeight,e=Math.min(window.devicePixelRatio||1,2);ht.renderer.setPixelRatio(e),ht.renderer.setSize(s,t),ht.lobby&&ht.lobby.resize(s,t),ht.arena&&ht.arena.resize()}async function t_(){Qn(8,"Summoning the citadel"),Zt("lobby-crest").innerHTML=Sc(),Zt("loading-crest").innerHTML=Sc(),document.querySelectorAll("#lobby-screen [data-ic], #loading [data-ic]").forEach(e=>{e.innerHTML=fn(e.dataset.ic)}),Qg(),await Ki(30),Qn(22,"Painting hero portraits"),await Ki(20),ht.portraits=Vg(),Qn(58,"Constructing the sky citadel"),await Ki(20);const s=Zt("game-canvas");let t;try{t=new gh({canvas:s,antialias:!0,powerPreference:"high-performance"})}catch(e){console.error("WebGL unavailable",e),Qn(100,"WebGL is required to run this game"),Zt("loading-msg").textContent="WebGL could not be initialised in this browser.";return}ht.renderer=t,t.outputColorSpace=Ge,t.toneMapping=Co,t.toneMappingExposure=1.06,t.shadowMap.enabled=!0,t.shadowMap.type=Dc,Qn(72,"Raising the showroom dais"),await Ki(20),ht.lobby=new Wg(t),jg(),Jg(),tl(ht.selectedHero,{instant:!0,silent:!0}),Ps(),Qn(94,"Warming up the arena"),await Ki(20),e_(),Ps(),window.addEventListener("resize",Ps),window.addEventListener("orientationchange",()=>setTimeout(Ps,120)),Qn(100,"Ready"),await Ki(60),el("lobby"),Zt("loading").classList.add("hide"),ht.audio.setMode("lobby"),requestAnimationFrame(wh),setTimeout(()=>{const e=Zt("loading");e&&(e.style.display="none")},800)}function e_(){Zt("hero-list").addEventListener("click",n=>{const i=n.target.closest("[data-hero]");i&&tl(i.dataset.hero)}),Zt("hero-list").addEventListener("pointerover",n=>{const i=n.target.closest("[data-hero]");i&&i.dataset.hero!==ht.selectedHero&&ht.audio.sfx("hover")}),Zt("enter-arena").addEventListener("click",()=>Br()),Zt("enter-arena").addEventListener("pointerenter",()=>ht.audio.sfx("hover")),Zt("lobby-mute").addEventListener("click",()=>{ht.audio.unlock();const n=ht.audio.toggle();Da(n)}),Da(ht.audio.muted),Zt("lobby-gear").addEventListener("click",()=>{ht.audio.sfx("click"),Cs("Audio can be toggled from the speaker button or with M.")}),document.querySelectorAll("[data-lobby-nav]").forEach(n=>{n.addEventListener("click",()=>{ht.audio.unlock(),ht.audio.sfx("click");const i=n.dataset.lobbyNav;i==="heroes"?Cs("Pick any hero from the roster on the right."):i==="codex"?Cs("Codex: last-hit minions for gold, push with waves, shatter the Core."):i==="events"?Cs("No live events — the Celestial Bridge brawl is always open."):document.querySelectorAll("[data-lobby-nav]").forEach(r=>r.classList.toggle("active",r===n))})});const s=Zt("lobby-tip"),t=()=>{s.textContent=Qi[ht.tipIndex%Qi.length],ht.tipIndex++};t(),setInterval(()=>{ht.scene==="lobby"&&t()},6500),window.addEventListener("pointermove",n=>{ht.scene!=="lobby"||!ht.lobby||ht.lobby.setPointer(n.clientX/window.innerWidth*2-1,n.clientY/window.innerHeight*2-1)});const e=()=>{ht.audio.unlock(),ht.audio.mode&&ht.audio.mode!=="off"&&ht.audio.setMode(ht.audio.mode)};window.addEventListener("pointerdown",e,{capture:!0}),window.addEventListener("keydown",n=>{n.code==="KeyM"&&!n.repeat&&(ht.audio.unlock(),Da(ht.audio.toggle())),n.code==="Enter"&&ht.scene==="lobby"&&(n.preventDefault(),Br())})}function Da(s){const t=Zt("lobby-mute");t&&(t.innerHTML=fn(s?"mute":"sound"),t.classList.toggle("off",s),document.querySelector('#arena-screen [data-ic="sound"]'))}let Pc=0;function wh(s){const t=Math.min(.05,Math.max(.001,(s-Pc)/1e3||.016));Pc=s,ht.scene==="lobby"&&ht.lobby&&ht.renderer?(ht.lobby.update(t),ht.renderer.render(ht.lobby.scene,ht.lobby.camera)):ht.scene==="arena"&&ht.arena&&ht.arena.update(t),requestAnimationFrame(wh)}window.__dawnverse={get scene(){return ht.scene},get arena(){return ht.arena},get lobby(){return ht.lobby},state:ht,selectHero:tl,startArena:Br,exitArena:bh,toast:Cs};t_().catch(s=>{console.error("Boot failed",s),Qn(100,"Something went wrong while starting the game");const t=Zt("loading-msg");t&&(t.textContent=`Startup error: ${s?.message||s}`)});
