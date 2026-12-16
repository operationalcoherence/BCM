(()=>{var tc="187",qs={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Ys={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},pf=0,iu=1,mf=2;var pr=1,ec=2,ua=3,Zs=0,An=1,Gn=2,mr=0,da=1,su=2,ru=3,au=4,gf=5;var gr=100,xf=101,_f=102,yf=103,vf=104,Mf=200,Sf=201,bf=202,Ef=203,ou=204,lu=205,wf=206,Tf=207,Af=208,Rf=209,Cf=210,Pf=211,If=212,Lf=213,Nf=214,gl=0,xl=1,_l=2,Kr=3,yl=4,vl=5,Ml=6,Sl=7,cu=0,Df=1,Uf=2,Gi=0,hu=1,uu=2,du=3,xo=4,fu=5,pu=6,mu=7;var gu=300,xr=301,fa=302,nc=303,ic=304,bl=1e3,ki=1001,El=1002,mn=1003,Of=1004;var _o=1005;var zn=1006,sc=1007;var ds=1008;var Yn=1009,xu=1010,_u=1011,pa=1012,rc=1013,Ai=1014,_i=1015,Ri=1016,ac=1017,oc=1018,_r=1020,yu=35902,vu=35899,Mu=1021,Su=1022,Ci=1023,rs=1026,fs=1027,lc=1028,cc=1029,Js=1030,hc=1031;var uc=1033,yo=33776,vo=33777,Mo=33778,So=33779,dc=35840,fc=35841,pc=35842,mc=35843,gc=36196,xc=37492,_c=37496,yc=37488,vc=37489,bo=37490,Mc=37491,Sc=37808,bc=37809,Ec=37810,wc=37811,Tc=37812,Ac=37813,Rc=37814,Cc=37815,Pc=37816,Ic=37817,Lc=37818,Nc=37819,Dc=37820,Uc=37821,Oc=36492,Fc=36494,Bc=36495,kc=36283,zc=36284,Eo=36285,Hc=36286;var Ja=2300,wl=2301,pl=2302,Jh=2303,$h=2400,Kh=2401,jh=2402;var Ff=3200;var Gc=0,Bf=1,ps="",on="srgb",$a="srgb-linear",Ka="linear",ze="srgb";var ml=7680;var kf=519,zf=512,Hf=513,Gf=514,bu=515,Vf=516,Wf=517,Eu=518,wu=519,Xf=35044;var Tu="300 es",pi=2e3,jr=2001;function Nm(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Dm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ja(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function qf(){let i=ja("canvas");return i.style.display="block",i}var Dd={},Qr=null;function Au(...i){let t="THREE."+i.shift();Qr?Qr("log",t,...i):console.log(t,...i)}function Yf(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function he(...i){i=Yf(i);let t="THREE."+i.shift();if(Qr)Qr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function xe(...i){i=Yf(i);let t="THREE."+i.shift();if(Qr)Qr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Wa(...i){let t=i.join(" ");t in Dd||(Dd[t]=!0,he(...i))}function Zf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Jf={[gl]:gl,[_l]:Ml,[yl]:yl,[Kr]:vl,[xl]:xl,[Ml]:_l,[Sl]:Sl,[vl]:Kr},wi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Ln=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ud=1234567,Xa=Math.PI/180,ta=180/Math.PI;function ma(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ln[i&255]+Ln[i>>8&255]+Ln[i>>16&255]+Ln[i>>24&255]+"-"+Ln[t&255]+Ln[t>>8&255]+"-"+Ln[t>>16&15|64]+Ln[t>>24&255]+"-"+Ln[e&63|128]+Ln[e>>8&255]+"-"+Ln[e>>16&255]+Ln[e>>24&255]+Ln[n&255]+Ln[n>>8&255]+Ln[n>>16&255]+Ln[n>>24&255]).toLowerCase()}function Ae(i,t,e){return Math.max(t,Math.min(e,i))}function Ru(i,t){return(i%t+t)%t}function Um(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Om(i,t,e){return i!==t?(e-i)/(t-i):0}function qa(i,t,e){return(1-e)*i+e*t}function Fm(i,t,e,n){return qa(i,t,1-Math.exp(-e*n))}function Bm(i,t=1){return t-Math.abs(Ru(i,t*2)-t)}function km(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function zm(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Hm(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Gm(i,t){return i+Math.random()*(t-i)}function Vm(i){return i*(.5-Math.random())}function Wm(i){i!==void 0&&(Ud=i);let t=Ud+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Xm(i){return i*Xa}function qm(i){return i*ta}function Ym(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Zm(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Cu(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Jm(i,t,e,n,s){let r=Math.cos,a=Math.sin,l=r(e/2),h=a(e/2),u=r((t+n)/2),f=a((t+n)/2),p=r((t-n)/2),m=a((t-n)/2),d=r((n-t)/2),y=a((n-t)/2);switch(s){case"XYX":i.set(l*f,h*p,h*m,l*u);break;case"YZY":i.set(h*m,l*f,h*p,l*u);break;case"ZXZ":i.set(h*p,h*m,l*f,l*u);break;case"XZX":i.set(l*f,h*y,h*d,l*u);break;case"YXY":i.set(h*d,l*f,h*y,l*u);break;case"ZYZ":i.set(h*y,h*d,l*f,l*u);break;default:he("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Pu(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function $f(i,t){if(t.constructor===Float32Array)return i;let e=Pu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Kf(i,t){if(t.constructor===Float32Array)return i;let e=Pu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Iu={DEG2RAD:Xa,RAD2DEG:ta,generateUUID:ma,clamp:Ae,euclideanModulo:Ru,mapLinear:Um,inverseLerp:Om,lerp:qa,damp:Fm,pingpong:Bm,smoothstep:km,smootherstep:zm,randInt:Hm,randFloat:Gm,randFloatSpread:Vm,seededRandom:Wm,degToRad:Xm,radToDeg:qm,isPowerOfTwo:Ym,ceilPowerOfTwo:Zm,floorPowerOfTwo:Cu,setQuaternionFromProperEuler:Jm,normalize:Kf,denormalize:$f},jt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Ae(this.x,t.x,e.x),this.y=Ae(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Ae(this.x,t,e),this.y=Ae(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ae(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ae(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ni=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,l){let h=n[s+0],u=n[s+1],f=n[s+2],p=n[s+3],m=r[a+0],d=r[a+1],y=r[a+2],T=r[a+3];if(p!==T||h!==m||u!==d||f!==y){let _=h*m+u*d+f*y+p*T;_<0&&(m=-m,d=-d,y=-y,T=-T,_=-_);let x=1-l;if(_<.9995){let R=Math.acos(_),O=Math.sin(R);x=Math.sin(x*R)/O,l=Math.sin(l*R)/O,h=h*x+m*l,u=u*x+d*l,f=f*x+y*l,p=p*x+T*l}else{h=h*x+m*l,u=u*x+d*l,f=f*x+y*l,p=p*x+T*l;let R=1/Math.sqrt(h*h+u*u+f*f+p*p);h*=R,u*=R,f*=R,p*=R}}t[e]=h,t[e+1]=u,t[e+2]=f,t[e+3]=p}static multiplyQuaternionsFlat(t,e,n,s,r,a){let l=n[s],h=n[s+1],u=n[s+2],f=n[s+3],p=r[a],m=r[a+1],d=r[a+2],y=r[a+3];return t[e]=l*y+f*p+h*d-u*m,t[e+1]=h*y+f*m+u*p-l*d,t[e+2]=u*y+f*d+l*m-h*p,t[e+3]=f*y-l*p-h*m-u*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,l=Math.cos,h=Math.sin,u=l(n/2),f=l(s/2),p=l(r/2),m=h(n/2),d=h(s/2),y=h(r/2);switch(a){case"XYZ":this._x=m*f*p+u*d*y,this._y=u*d*p-m*f*y,this._z=u*f*y+m*d*p,this._w=u*f*p-m*d*y;break;case"YXZ":this._x=m*f*p+u*d*y,this._y=u*d*p-m*f*y,this._z=u*f*y-m*d*p,this._w=u*f*p+m*d*y;break;case"ZXY":this._x=m*f*p-u*d*y,this._y=u*d*p+m*f*y,this._z=u*f*y+m*d*p,this._w=u*f*p-m*d*y;break;case"ZYX":this._x=m*f*p-u*d*y,this._y=u*d*p+m*f*y,this._z=u*f*y-m*d*p,this._w=u*f*p+m*d*y;break;case"YZX":this._x=m*f*p+u*d*y,this._y=u*d*p+m*f*y,this._z=u*f*y-m*d*p,this._w=u*f*p-m*d*y;break;case"XZY":this._x=m*f*p-u*d*y,this._y=u*d*p-m*f*y,this._z=u*f*y+m*d*p,this._w=u*f*p+m*d*y;break;default:he("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],l=e[5],h=e[9],u=e[2],f=e[6],p=e[10],m=n+l+p;if(m>0){let d=.5/Math.sqrt(m+1);this._w=.25/d,this._x=(f-h)*d,this._y=(r-u)*d,this._z=(a-s)*d}else if(n>l&&n>p){let d=2*Math.sqrt(1+n-l-p);this._w=(f-h)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+u)/d}else if(l>p){let d=2*Math.sqrt(1+l-n-p);this._w=(r-u)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(h+f)/d}else{let d=2*Math.sqrt(1+p-n-l);this._w=(a-s)/d,this._x=(r+u)/d,this._y=(h+f)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ae(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,l=e._x,h=e._y,u=e._z,f=e._w;return this._x=n*f+a*l+s*u-r*h,this._y=s*f+a*h+r*l-n*u,this._z=r*f+a*u+n*h-s*l,this._w=a*f-n*l-s*h-r*u,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,l=this.dot(t);l<0&&(n=-n,s=-s,r=-r,a=-a,l=-l);let h=1-e;if(l<.9995){let u=Math.acos(l),f=Math.sin(u);h=Math.sin(h*u)/f,e=Math.sin(e*u)/f,this._x=this._x*h+n*e,this._y=this._y*h+s*e,this._z=this._z*h+r*e,this._w=this._w*h+a*e,this._onChangeCallback()}else this._x=this._x*h+n*e,this._y=this._y*h+s*e,this._z=this._z*h+r*e,this._w=this._w*h+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},W=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Od.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Od.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,l=t.z,h=t.w,u=2*(a*s-l*n),f=2*(l*e-r*s),p=2*(r*n-a*e);return this.x=e+h*u+a*p-l*f,this.y=n+h*f+l*u-r*p,this.z=s+h*p+r*f-a*u,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Ae(this.x,t.x,e.x),this.y=Ae(this.y,t.y,e.y),this.z=Ae(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Ae(this.x,t,e),this.y=Ae(this.y,t,e),this.z=Ae(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ae(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,l=e.y,h=e.z;return this.x=s*h-r*l,this.y=r*a-n*h,this.z=n*l-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return wh.copy(this).projectOnVector(t),this.sub(wh)}reflect(t){return this.sub(wh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ae(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},wh=new W,Od=new ni,Me=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,a,l,h,u){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,l,h,u)}set(t,e,n,s,r,a,l,h,u){let f=this.elements;return f[0]=t,f[1]=s,f[2]=l,f[3]=e,f[4]=r,f[5]=h,f[6]=n,f[7]=a,f[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],l=n[3],h=n[6],u=n[1],f=n[4],p=n[7],m=n[2],d=n[5],y=n[8],T=s[0],_=s[3],x=s[6],R=s[1],O=s[4],C=s[7],z=s[2],N=s[5],v=s[8];return r[0]=a*T+l*R+h*z,r[3]=a*_+l*O+h*N,r[6]=a*x+l*C+h*v,r[1]=u*T+f*R+p*z,r[4]=u*_+f*O+p*N,r[7]=u*x+f*C+p*v,r[2]=m*T+d*R+y*z,r[5]=m*_+d*O+y*N,r[8]=m*x+d*C+y*v,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],l=t[5],h=t[6],u=t[7],f=t[8];return e*a*f-e*l*u-n*r*f+n*l*h+s*r*u-s*a*h}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],l=t[5],h=t[6],u=t[7],f=t[8],p=f*a-l*u,m=l*h-f*r,d=u*r-a*h,y=e*p+n*m+s*d;if(y===0)return this.set(0,0,0,0,0,0,0,0,0);let T=1/y;return t[0]=p*T,t[1]=(s*u-f*n)*T,t[2]=(l*n-s*a)*T,t[3]=m*T,t[4]=(f*e-s*h)*T,t[5]=(s*r-l*e)*T,t[6]=d*T,t[7]=(n*h-u*e)*T,t[8]=(a*e-n*r)*T,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,l){let h=Math.cos(r),u=Math.sin(r);return this.set(n*h,n*u,-n*(h*a+u*l)+a+t,-s*u,s*h,-s*(-u*a+h*l)+l+e,0,0,1),this}scale(t,e){return Wa("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Th.makeScale(t,e)),this}rotate(t){return Wa("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Th.makeRotation(-t)),this}translate(t,e){return Wa("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Th.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Th=new Me,Fd=new Me().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Bd=new Me().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function $m(){let i={enabled:!0,workingColorSpace:$a,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ze&&(s.r=ss(s.r),s.g=ss(s.g),s.b=ss(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ze&&(s.r=$r(s.r),s.g=$r(s.g),s.b=$r(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ps?Ka:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[$a]:{primaries:t,whitePoint:n,transfer:Ka,toXYZ:Fd,fromXYZ:Bd,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:on},outputColorSpaceConfig:{drawingBufferColorSpace:on}},[on]:{primaries:t,whitePoint:n,transfer:ze,toXYZ:Fd,fromXYZ:Bd,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:on}}}),i}var De=$m();function ss(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function $r(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Or,Tl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Or===void 0&&(Or=ja("canvas")),Or.width=t.width,Or.height=t.height;let s=Or.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Or}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ja("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ss(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ss(e[n]/255)*255):e[n]=ss(e[n]);return{data:e,width:t.width,height:t.height}}else return he("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Km=0,ea=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Km++}),this.uuid=ma(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,l=s.length;a<l;a++)s[a].isDataTexture?r.push(Ah(s[a].image)):r.push(Ah(s[a]))}else r=Ah(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Ah(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Tl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(he("Texture: Unable to serialize Texture."),{})}var jm=0,Rh=new W,Hn=class i extends wi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=ki,s=ki,r=zn,a=ds,l=Ci,h=Yn,u=i.DEFAULT_ANISOTROPY,f=ps){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:jm++}),this.uuid=ma(),this.name="",this.source=new ea(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=u,this.format=l,this.internalFormat=null,this.type=h,this.offset=new jt(0,0),this.repeat=new jt(1,1),this.center=new jt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Me,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Rh).x}get height(){return this.source.getSize(Rh).y}get depth(){return this.source.getSize(Rh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){he(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){he(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==gu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case bl:t.x=t.x-Math.floor(t.x);break;case ki:t.x=t.x<0?0:1;break;case El:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case bl:t.y=t.y-Math.floor(t.y);break;case ki:t.y=t.y<0?0:1;break;case El:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Hn.DEFAULT_IMAGE=null;Hn.DEFAULT_MAPPING=gu;Hn.DEFAULT_ANISOTROPY=1;var tn=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,h=t.elements,u=h[0],f=h[4],p=h[8],m=h[1],d=h[5],y=h[9],T=h[2],_=h[6],x=h[10];if(Math.abs(f-m)<.01&&Math.abs(p-T)<.01&&Math.abs(y-_)<.01){if(Math.abs(f+m)<.1&&Math.abs(p+T)<.1&&Math.abs(y+_)<.1&&Math.abs(u+d+x-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let O=(u+1)/2,C=(d+1)/2,z=(x+1)/2,N=(f+m)/4,v=(p+T)/4,A=(y+_)/4;return O>C&&O>z?O<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(O),s=N/n,r=v/n):C>z?C<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(C),n=N/s,r=A/s):z<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(z),n=v/r,s=A/r),this.set(n,s,r,e),this}let R=Math.sqrt((_-y)*(_-y)+(p-T)*(p-T)+(m-f)*(m-f));return Math.abs(R)<.001&&(R=1),this.x=(_-y)/R,this.y=(p-T)/R,this.z=(m-f)/R,this.w=Math.acos((u+d+x-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Ae(this.x,t.x,e.x),this.y=Ae(this.y,t.y,e.y),this.z=Ae(this.z,t.z,e.z),this.w=Ae(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Ae(this.x,t,e),this.y=Ae(this.y,t,e),this.z=Ae(this.z,t,e),this.w=Ae(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ae(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Al=class extends wi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:zn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new tn(0,0,t,e),this.scissorTest=!1,this.viewport=new tn(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Hn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:zn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new ea(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},ii=class extends Al{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Qa=class extends Hn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=mn,this.minFilter=mn,this.wrapR=ki,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Rl=class extends Hn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=mn,this.minFilter=mn,this.wrapR=ki,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Be=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,a,l,h,u,f,p,m,d,y,T,_){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,l,h,u,f,p,m,d,y,T,_)}set(t,e,n,s,r,a,l,h,u,f,p,m,d,y,T,_){let x=this.elements;return x[0]=t,x[4]=e,x[8]=n,x[12]=s,x[1]=r,x[5]=a,x[9]=l,x[13]=h,x[2]=u,x[6]=f,x[10]=p,x[14]=m,x[3]=d,x[7]=y,x[11]=T,x[15]=_,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Fr.setFromMatrixColumn(t,0).length(),r=1/Fr.setFromMatrixColumn(t,1).length(),a=1/Fr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),l=Math.sin(n),h=Math.cos(s),u=Math.sin(s),f=Math.cos(r),p=Math.sin(r);if(t.order==="XYZ"){let m=a*f,d=a*p,y=l*f,T=l*p;e[0]=h*f,e[4]=-h*p,e[8]=u,e[1]=d+y*u,e[5]=m-T*u,e[9]=-l*h,e[2]=T-m*u,e[6]=y+d*u,e[10]=a*h}else if(t.order==="YXZ"){let m=h*f,d=h*p,y=u*f,T=u*p;e[0]=m+T*l,e[4]=y*l-d,e[8]=a*u,e[1]=a*p,e[5]=a*f,e[9]=-l,e[2]=d*l-y,e[6]=T+m*l,e[10]=a*h}else if(t.order==="ZXY"){let m=h*f,d=h*p,y=u*f,T=u*p;e[0]=m-T*l,e[4]=-a*p,e[8]=y+d*l,e[1]=d+y*l,e[5]=a*f,e[9]=T-m*l,e[2]=-a*u,e[6]=l,e[10]=a*h}else if(t.order==="ZYX"){let m=a*f,d=a*p,y=l*f,T=l*p;e[0]=h*f,e[4]=y*u-d,e[8]=m*u+T,e[1]=h*p,e[5]=T*u+m,e[9]=d*u-y,e[2]=-u,e[6]=l*h,e[10]=a*h}else if(t.order==="YZX"){let m=a*h,d=a*u,y=l*h,T=l*u;e[0]=h*f,e[4]=T-m*p,e[8]=y*p+d,e[1]=p,e[5]=a*f,e[9]=-l*f,e[2]=-u*f,e[6]=d*p+y,e[10]=m-T*p}else if(t.order==="XZY"){let m=a*h,d=a*u,y=l*h,T=l*u;e[0]=h*f,e[4]=-p,e[8]=u*f,e[1]=m*p+T,e[5]=a*f,e[9]=d*p-y,e[2]=y*p-d,e[6]=l*f,e[10]=T*p+m}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Qm,t,tg)}lookAt(t,e,n){let s=this.elements;return jn.subVectors(t,e),jn.lengthSq()===0&&(jn.z=1),jn.normalize(),Ds.crossVectors(n,jn),Ds.lengthSq()===0&&(Math.abs(n.z)===1?jn.x+=1e-4:jn.z+=1e-4,jn.normalize(),Ds.crossVectors(n,jn)),Ds.normalize(),Xo.crossVectors(jn,Ds),s[0]=Ds.x,s[4]=Xo.x,s[8]=jn.x,s[1]=Ds.y,s[5]=Xo.y,s[9]=jn.y,s[2]=Ds.z,s[6]=Xo.z,s[10]=jn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],l=n[4],h=n[8],u=n[12],f=n[1],p=n[5],m=n[9],d=n[13],y=n[2],T=n[6],_=n[10],x=n[14],R=n[3],O=n[7],C=n[11],z=n[15],N=s[0],v=s[4],A=s[8],Q=s[12],X=s[1],$=s[5],tt=s[9],ct=s[13],q=s[2],ht=s[6],dt=s[10],at=s[14],St=s[3],ut=s[7],vt=s[11],Mt=s[15];return r[0]=a*N+l*X+h*q+u*St,r[4]=a*v+l*$+h*ht+u*ut,r[8]=a*A+l*tt+h*dt+u*vt,r[12]=a*Q+l*ct+h*at+u*Mt,r[1]=f*N+p*X+m*q+d*St,r[5]=f*v+p*$+m*ht+d*ut,r[9]=f*A+p*tt+m*dt+d*vt,r[13]=f*Q+p*ct+m*at+d*Mt,r[2]=y*N+T*X+_*q+x*St,r[6]=y*v+T*$+_*ht+x*ut,r[10]=y*A+T*tt+_*dt+x*vt,r[14]=y*Q+T*ct+_*at+x*Mt,r[3]=R*N+O*X+C*q+z*St,r[7]=R*v+O*$+C*ht+z*ut,r[11]=R*A+O*tt+C*dt+z*vt,r[15]=R*Q+O*ct+C*at+z*Mt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],l=t[5],h=t[9],u=t[13],f=t[2],p=t[6],m=t[10],d=t[14],y=t[3],T=t[7],_=t[11],x=t[15],R=h*d-u*m,O=l*d-u*p,C=l*m-h*p,z=a*d-u*f,N=a*m-h*f,v=a*p-l*f;return e*(T*R-_*O+x*C)-n*(y*R-_*z+x*N)+s*(y*O-T*z+x*v)-r*(y*C-T*N+_*v)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],l=t[9],h=t[2],u=t[6],f=t[10];return e*(a*f-l*u)-n*(r*f-l*h)+s*(r*u-a*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],l=t[5],h=t[6],u=t[7],f=t[8],p=t[9],m=t[10],d=t[11],y=t[12],T=t[13],_=t[14],x=t[15],R=e*l-n*a,O=e*h-s*a,C=e*u-r*a,z=n*h-s*l,N=n*u-r*l,v=s*u-r*h,A=f*T-p*y,Q=f*_-m*y,X=f*x-d*y,$=p*_-m*T,tt=p*x-d*T,ct=m*x-d*_,q=R*ct-O*tt+C*$+z*X-N*Q+v*A;if(q===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let ht=1/q;return t[0]=(l*ct-h*tt+u*$)*ht,t[1]=(s*tt-n*ct-r*$)*ht,t[2]=(T*v-_*N+x*z)*ht,t[3]=(m*N-p*v-d*z)*ht,t[4]=(h*X-a*ct-u*Q)*ht,t[5]=(e*ct-s*X+r*Q)*ht,t[6]=(_*C-y*v-x*O)*ht,t[7]=(f*v-m*C+d*O)*ht,t[8]=(a*tt-l*X+u*A)*ht,t[9]=(n*X-e*tt-r*A)*ht,t[10]=(y*N-T*C+x*R)*ht,t[11]=(p*C-f*N-d*R)*ht,t[12]=(l*Q-a*$-h*A)*ht,t[13]=(e*$-n*Q+s*A)*ht,t[14]=(T*O-y*z-_*R)*ht,t[15]=(f*z-p*O+m*R)*ht,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,l=t.y,h=t.z,u=r*a,f=r*l;return this.set(u*a+n,u*l-s*h,u*h+s*l,0,u*l+s*h,f*l+n,f*h-s*a,0,u*h-s*l,f*h+s*a,r*h*h+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,l=e._z,h=e._w,u=r+r,f=a+a,p=l+l,m=r*u,d=r*f,y=r*p,T=a*f,_=a*p,x=l*p,R=h*u,O=h*f,C=h*p,z=n.x,N=n.y,v=n.z;return s[0]=(1-(T+x))*z,s[1]=(d+C)*z,s[2]=(y-O)*z,s[3]=0,s[4]=(d-C)*N,s[5]=(1-(m+x))*N,s[6]=(_+R)*N,s[7]=0,s[8]=(y+O)*v,s[9]=(_-R)*v,s[10]=(1-(m+T))*v,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Fr.set(s[0],s[1],s[2]).length(),l=Fr.set(s[4],s[5],s[6]).length(),h=Fr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Mi.copy(this);let u=1/a,f=1/l,p=1/h;return Mi.elements[0]*=u,Mi.elements[1]*=u,Mi.elements[2]*=u,Mi.elements[4]*=f,Mi.elements[5]*=f,Mi.elements[6]*=f,Mi.elements[8]*=p,Mi.elements[9]*=p,Mi.elements[10]*=p,e.setFromRotationMatrix(Mi),n.x=a,n.y=l,n.z=h,this}makePerspective(t,e,n,s,r,a,l=pi,h=!1){let u=this.elements,f=2*r/(e-t),p=2*r/(n-s),m=(e+t)/(e-t),d=(n+s)/(n-s),y,T;if(h)y=r/(a-r),T=a*r/(a-r);else if(l===pi)y=-(a+r)/(a-r),T=-2*a*r/(a-r);else if(l===jr)y=-a/(a-r),T=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return u[0]=f,u[4]=0,u[8]=m,u[12]=0,u[1]=0,u[5]=p,u[9]=d,u[13]=0,u[2]=0,u[6]=0,u[10]=y,u[14]=T,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(t,e,n,s,r,a,l=pi,h=!1){let u=this.elements,f=2/(e-t),p=2/(n-s),m=-(e+t)/(e-t),d=-(n+s)/(n-s),y,T;if(h)y=1/(a-r),T=a/(a-r);else if(l===pi)y=-2/(a-r),T=-(a+r)/(a-r);else if(l===jr)y=-1/(a-r),T=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return u[0]=f,u[4]=0,u[8]=0,u[12]=m,u[1]=0,u[5]=p,u[9]=0,u[13]=d,u[2]=0,u[6]=0,u[10]=y,u[14]=T,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Fr=new W,Mi=new Be,Qm=new W(0,0,0),tg=new W(1,1,1),Ds=new W,Xo=new W,jn=new W,kd=new Be,zd=new ni,as=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],l=s[8],h=s[1],u=s[5],f=s[9],p=s[2],m=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Ae(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(m,u),this._z=0);break;case"YXZ":this._x=Math.asin(-Ae(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(l,d),this._z=Math.atan2(h,u)):(this._y=Math.atan2(-p,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ae(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(-p,d),this._z=Math.atan2(-a,u)):(this._y=0,this._z=Math.atan2(h,r));break;case"ZYX":this._y=Math.asin(-Ae(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(m,d),this._z=Math.atan2(h,r)):(this._x=0,this._z=Math.atan2(-a,u));break;case"YZX":this._z=Math.asin(Ae(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-f,u),this._y=Math.atan2(-p,r)):(this._x=0,this._y=Math.atan2(l,d));break;case"XZY":this._z=Math.asin(-Ae(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(m,u),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-f,d),this._y=0);break;default:he("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return kd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(kd,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return zd.setFromEuler(this),this.setFromQuaternion(zd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};as.DEFAULT_ORDER="XYZ";var na=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},eg=0,Hd=new W,Br=new ni,Qi=new Be,qo=new W,Fa=new W,ng=new W,ig=new ni,Gd=new W(1,0,0),Vd=new W(0,1,0),Wd=new W(0,0,1),Xd={type:"added"},sg={type:"removed"},kr={type:"childadded",child:null},Ch={type:"childremoved",child:null},Mn=class i extends wi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:eg++}),this.uuid=ma(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new W,e=new as,n=new ni,s=new W(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Be},normalMatrix:{value:new Me}}),this.matrix=new Be,this.matrixWorld=new Be,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new na,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Br.setFromAxisAngle(t,e),this.quaternion.multiply(Br),this}rotateOnWorldAxis(t,e){return Br.setFromAxisAngle(t,e),this.quaternion.premultiply(Br),this}rotateX(t){return this.rotateOnAxis(Gd,t)}rotateY(t){return this.rotateOnAxis(Vd,t)}rotateZ(t){return this.rotateOnAxis(Wd,t)}translateOnAxis(t,e){return Hd.copy(t).applyQuaternion(this.quaternion),this.position.add(Hd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Gd,t)}translateY(t){return this.translateOnAxis(Vd,t)}translateZ(t){return this.translateOnAxis(Wd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Qi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?qo.copy(t):qo.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Fa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Qi.lookAt(Fa,qo,this.up):Qi.lookAt(qo,Fa,this.up),this.quaternion.setFromRotationMatrix(Qi),s&&(Qi.extractRotation(s.matrixWorld),Br.setFromRotationMatrix(Qi),this.quaternion.premultiply(Br.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(xe("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Xd),kr.child=t,this.dispatchEvent(kr),kr.child=null):xe("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(sg),Ch.child=t,this.dispatchEvent(Ch),Ch.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Qi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Qi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Qi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Xd),kr.child=t,this.dispatchEvent(kr),kr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fa,t,ng),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fa,ig,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,l=r.length;a<l;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(l=>({...l})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(l,h){return l[h.uuid]===void 0&&(l[h.uuid]=h.toJSON(t)),h.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let h=l.shapes;if(Array.isArray(h))for(let u=0,f=h.length;u<f;u++){let p=h[u];r(t.shapes,p)}else r(t.shapes,h)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let h=0,u=this.material.length;h<u;h++)l.push(r(t.materials,this.material[h]));s.material=l}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){let h=this.animations[l];s.animations.push(r(t.animations,h))}}if(e){let l=a(t.geometries),h=a(t.materials),u=a(t.textures),f=a(t.images),p=a(t.shapes),m=a(t.skeletons),d=a(t.animations),y=a(t.nodes);l.length>0&&(n.geometries=l),h.length>0&&(n.materials=h),u.length>0&&(n.textures=u),f.length>0&&(n.images=f),p.length>0&&(n.shapes=p),m.length>0&&(n.skeletons=m),d.length>0&&(n.animations=d),y.length>0&&(n.nodes=y)}return n.object=s,n;function a(l){let h=[];for(let u in l){let f=l[u];delete f.metadata,h.push(f)}return h}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Mn.DEFAULT_UP=new W(0,1,0);Mn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Mn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ei=class extends Mn{constructor(){super(),this.isGroup=!0,this.type="Group"}},rg={type:"move"},ia=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ei,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ei,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ei,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,l=this._targetRay,h=this._grip,u=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(u&&t.hand){a=!0;for(let T of t.hand.values()){let _=e.getJointPose(T,n),x=this._getHandJoint(u,T);_!==null&&(x.matrix.fromArray(_.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=_.radius),x.visible=_!==null}let f=u.joints["index-finger-tip"],p=u.joints["thumb-tip"],m=f.position.distanceTo(p.position),d=.02,y=.005;u.inputState.pinching&&m>d+y?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!u.inputState.pinching&&m<=d-y&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else h!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(h.matrix.fromArray(r.transform.matrix),h.matrix.decompose(h.position,h.quaternion,h.scale),h.matrixWorldNeedsUpdate=!0,r.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(r.linearVelocity)):h.hasLinearVelocity=!1,r.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(r.angularVelocity)):h.hasAngularVelocity=!1,h.eventsEnabled&&h.dispatchEvent({type:"gripUpdated",data:t,target:this})));l!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(rg)))}return l!==null&&(l.visible=s!==null),h!==null&&(h.visible=r!==null),u!==null&&(u.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ei;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},jf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Us={h:0,s:0,l:0},Yo={h:0,s:0,l:0};function Ph(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var ve=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=on){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,De.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=De.workingColorSpace){return this.r=t,this.g=e,this.b=n,De.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=De.workingColorSpace){if(t=Ru(t,1),e=Ae(e,0,1),n=Ae(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Ph(a,r,t+1/3),this.g=Ph(a,r,t),this.b=Ph(a,r,t-1/3)}return De.colorSpaceToWorking(this,s),this}setStyle(t,e=on){function n(r){r!==void 0&&parseFloat(r)<1&&he("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],l=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:he("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);he("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=on){let n=jf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):he("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ss(t.r),this.g=ss(t.g),this.b=ss(t.b),this}copyLinearToSRGB(t){return this.r=$r(t.r),this.g=$r(t.g),this.b=$r(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=on){return De.workingToColorSpace(Nn.copy(this),t),Math.round(Ae(Nn.r*255,0,255))*65536+Math.round(Ae(Nn.g*255,0,255))*256+Math.round(Ae(Nn.b*255,0,255))}getHexString(t=on){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=De.workingColorSpace){De.workingToColorSpace(Nn.copy(this),e);let n=Nn.r,s=Nn.g,r=Nn.b,a=Math.max(n,s,r),l=Math.min(n,s,r),h,u,f=(l+a)/2;if(l===a)h=0,u=0;else{let p=a-l;switch(u=f<=.5?p/(a+l):p/(2-a-l),a){case n:h=(s-r)/p+(s<r?6:0);break;case s:h=(r-n)/p+2;break;case r:h=(n-s)/p+4;break}h/=6}return t.h=h,t.s=u,t.l=f,t}getRGB(t,e=De.workingColorSpace){return De.workingToColorSpace(Nn.copy(this),e),t.r=Nn.r,t.g=Nn.g,t.b=Nn.b,t}getStyle(t=on){De.workingToColorSpace(Nn.copy(this),t);let e=Nn.r,n=Nn.g,s=Nn.b;return t!==on?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Us),this.setHSL(Us.h+t,Us.s+e,Us.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Us),t.getHSL(Yo);let n=qa(Us.h,Yo.h,e),s=qa(Us.s,Yo.s,e),r=qa(Us.l,Yo.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Nn=new ve;ve.NAMES=jf;var sa=class extends Mn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new as,this.environmentIntensity=1,this.environmentRotation=new as,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Si=new W,ts=new W,Ih=new W,es=new W,zr=new W,Hr=new W,qd=new W,Lh=new W,Nh=new W,Dh=new W,Uh=new tn,Oh=new tn,Fh=new tn,ks=class i{constructor(t=new W,e=new W,n=new W){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Si.subVectors(t,e),s.cross(Si);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Si.subVectors(s,e),ts.subVectors(n,e),Ih.subVectors(t,e);let a=Si.dot(Si),l=Si.dot(ts),h=Si.dot(Ih),u=ts.dot(ts),f=ts.dot(Ih),p=a*u-l*l;if(p===0)return r.set(0,0,0),null;let m=1/p,d=(u*h-l*f)*m,y=(a*f-l*h)*m;return r.set(1-d-y,y,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,es)===null?!1:es.x>=0&&es.y>=0&&es.x+es.y<=1}static getInterpolation(t,e,n,s,r,a,l,h){return this.getBarycoord(t,e,n,s,es)===null?(h.x=0,h.y=0,"z"in h&&(h.z=0),"w"in h&&(h.w=0),null):(h.setScalar(0),h.addScaledVector(r,es.x),h.addScaledVector(a,es.y),h.addScaledVector(l,es.z),h)}static getInterpolatedAttribute(t,e,n,s,r,a){return Uh.setScalar(0),Oh.setScalar(0),Fh.setScalar(0),Uh.fromBufferAttribute(t,e),Oh.fromBufferAttribute(t,n),Fh.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Uh,r.x),a.addScaledVector(Oh,r.y),a.addScaledVector(Fh,r.z),a}static isFrontFacing(t,e,n,s){return Si.subVectors(n,e),ts.subVectors(t,e),Si.cross(ts).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Si.subVectors(this.c,this.b),ts.subVectors(this.a,this.b),Si.cross(ts).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,l;zr.subVectors(s,n),Hr.subVectors(r,n),Lh.subVectors(t,n);let h=zr.dot(Lh),u=Hr.dot(Lh);if(h<=0&&u<=0)return e.copy(n);Nh.subVectors(t,s);let f=zr.dot(Nh),p=Hr.dot(Nh);if(f>=0&&p<=f)return e.copy(s);let m=h*p-f*u;if(m<=0&&h>=0&&f<=0&&h-f>0)return a=h/(h-f),e.copy(n).addScaledVector(zr,a);Dh.subVectors(t,r);let d=zr.dot(Dh),y=Hr.dot(Dh);if(y>=0&&d<=y)return e.copy(r);let T=d*u-h*y;if(T<=0&&u>=0&&y<=0)return l=u/(u-y),e.copy(n).addScaledVector(Hr,l);let _=f*y-d*p;if(_<=0&&p-f>=0&&d-y>=0)return qd.subVectors(r,s),l=(p-f)/(p-f+(d-y)),e.copy(s).addScaledVector(qd,l);let x=1/(_+T+m);return a=T*x,l=m*x,e.copy(n).addScaledVector(zr,a).addScaledVector(Hr,l)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},zi=class{constructor(t=new W(1/0,1/0,1/0),e=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(bi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(bi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=bi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,l=r.count;a<l;a++)t.isMesh===!0?t.getVertexPosition(a,bi):bi.fromBufferAttribute(r,a),bi.applyMatrix4(t.matrixWorld),this.expandByPoint(bi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Zo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Zo.copy(n.boundingBox)),Zo.applyMatrix4(t.matrixWorld),this.union(Zo)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,bi),bi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ba),Jo.subVectors(this.max,Ba),Gr.subVectors(t.a,Ba),Vr.subVectors(t.b,Ba),Wr.subVectors(t.c,Ba),Os.subVectors(Vr,Gr),Fs.subVectors(Wr,Vr),cr.subVectors(Gr,Wr);let e=[0,-Os.z,Os.y,0,-Fs.z,Fs.y,0,-cr.z,cr.y,Os.z,0,-Os.x,Fs.z,0,-Fs.x,cr.z,0,-cr.x,-Os.y,Os.x,0,-Fs.y,Fs.x,0,-cr.y,cr.x,0];return!Bh(e,Gr,Vr,Wr,Jo)||(e=[1,0,0,0,1,0,0,0,1],!Bh(e,Gr,Vr,Wr,Jo))?!1:($o.crossVectors(Os,Fs),e=[$o.x,$o.y,$o.z],Bh(e,Gr,Vr,Wr,Jo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,bi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(bi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ns[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ns[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ns[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ns[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ns[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ns[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ns[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ns[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ns),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ns=[new W,new W,new W,new W,new W,new W,new W,new W],bi=new W,Zo=new zi,Gr=new W,Vr=new W,Wr=new W,Os=new W,Fs=new W,cr=new W,Ba=new W,Jo=new W,$o=new W,hr=new W;function Bh(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){hr.fromArray(i,r);let l=s.x*Math.abs(hr.x)+s.y*Math.abs(hr.y)+s.z*Math.abs(hr.z),h=t.dot(hr),u=e.dot(hr),f=n.dot(hr);if(Math.max(-Math.max(h,u,f),Math.min(h,u,f))>l)return!1}return!0}var pn=new W,Ko=new jt,ag=0,Ei=class extends wi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ag++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Xf,this.updateRanges=[],this.gpuType=_i,this.version=0,this._normalizationScale=t!==void 0?Pu(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ko.fromBufferAttribute(this,e),Ko.applyMatrix3(t),this.setXY(e,Ko.x,Ko.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)pn.fromBufferAttribute(this,e),pn.applyMatrix3(t),this.setXYZ(e,pn.x,pn.y,pn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)pn.fromBufferAttribute(this,e),pn.applyMatrix4(t),this.setXYZ(e,pn.x,pn.y,pn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)pn.fromBufferAttribute(this,e),pn.applyNormalMatrix(t),this.setXYZ(e,pn.x,pn.y,pn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)pn.fromBufferAttribute(this,e),pn.transformDirection(t),this.setXYZ(e,pn.x,pn.y,pn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):$f(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Kf(t,this.array)}};var to=class extends Ei{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var eo=class extends Ei{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Ve=class extends Ei{constructor(t,e,n){super(new Float32Array(t),e,n)}},og=new zi,ka=new W,kh=new W,os=class{constructor(t=new W,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):og.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ka.subVectors(t,this.center);let e=ka.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(ka,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(kh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ka.copy(t.center).add(kh)),this.expandByPoint(ka.copy(t.center).sub(kh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},lg=0,fi=new Be,zh=new Mn,Xr=new W,Qn=new zi,za=new zi,wn=new W,Tn=class i extends wi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:lg++}),this.uuid=ma(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Nm(t)?eo:to)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Me().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return fi.makeRotationFromQuaternion(t),this.applyMatrix4(fi),this}rotateX(t){return fi.makeRotationX(t),this.applyMatrix4(fi),this}rotateY(t){return fi.makeRotationY(t),this.applyMatrix4(fi),this}rotateZ(t){return fi.makeRotationZ(t),this.applyMatrix4(fi),this}translate(t,e,n){return fi.makeTranslation(t,e,n),this.applyMatrix4(fi),this}scale(t,e,n){return fi.makeScale(t,e,n),this.applyMatrix4(fi),this}lookAt(t){return zh.lookAt(t),zh.updateMatrix(),this.applyMatrix4(zh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Xr).negate(),this.translate(Xr.x,Xr.y,Xr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ve(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&he("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new zi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){xe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Qn.setFromBufferAttribute(r),this.morphTargetsRelative?(wn.addVectors(this.boundingBox.min,Qn.min),this.boundingBox.expandByPoint(wn),wn.addVectors(this.boundingBox.max,Qn.max),this.boundingBox.expandByPoint(wn)):(this.boundingBox.expandByPoint(Qn.min),this.boundingBox.expandByPoint(Qn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&xe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new os);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){xe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new W,1/0);return}if(t){let n=this.boundingSphere.center;if(Qn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let l=e[r];za.setFromBufferAttribute(l),this.morphTargetsRelative?(wn.addVectors(Qn.min,za.min),Qn.expandByPoint(wn),wn.addVectors(Qn.max,za.max),Qn.expandByPoint(wn)):(Qn.expandByPoint(za.min),Qn.expandByPoint(za.max))}Qn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)wn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(wn));if(e)for(let r=0,a=e.length;r<a;r++){let l=e[r],h=this.morphTargetsRelative;for(let u=0,f=l.count;u<f;u++)wn.fromBufferAttribute(l,u),h&&(Xr.fromBufferAttribute(t,u),wn.add(Xr)),s=Math.max(s,n.distanceToSquared(wn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&xe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){xe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Ei(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let l=[],h=[],u=new Uint8Array(n.count);for(let Q=0;Q<n.count;Q++)l[Q]=new W,h[Q]=new W;let f=new W,p=new W,m=new W,d=new jt,y=new jt,T=new jt,_=new W,x=new W;function R(Q,X,$){u[Q]=u[X]=u[$]=1,f.fromBufferAttribute(n,Q),p.fromBufferAttribute(n,X),m.fromBufferAttribute(n,$),d.fromBufferAttribute(r,Q),y.fromBufferAttribute(r,X),T.fromBufferAttribute(r,$),p.sub(f),m.sub(f),y.sub(d),T.sub(d);let tt=1/(y.x*T.y-T.x*y.y);isFinite(tt)&&(_.copy(p).multiplyScalar(T.y).addScaledVector(m,-y.y).multiplyScalar(tt),x.copy(m).multiplyScalar(y.x).addScaledVector(p,-T.x).multiplyScalar(tt),l[Q].add(_),l[X].add(_),l[$].add(_),h[Q].add(x),h[X].add(x),h[$].add(x))}let O=this.groups;O.length===0&&(O=[{start:0,count:t.count}]);for(let Q=0,X=O.length;Q<X;++Q){let $=O[Q],tt=$.start,ct=$.count;for(let q=tt,ht=tt+ct;q<ht;q+=3)R(t.getX(q+0),t.getX(q+1),t.getX(q+2))}let C=new W,z=new W,N=new W,v=new W;function A(Q){N.fromBufferAttribute(s,Q),v.copy(N);let X=l[Q];C.copy(X),C.sub(N.multiplyScalar(N.dot(X))).normalize(),z.crossVectors(v,X);let tt=z.dot(h[Q])<0?-1:1;a.setXYZW(Q,C.x,C.y,C.z,tt)}for(let Q=0,X=n.count;Q<X;++Q)u[Q]&&A(Q);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Ei(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let m=0,d=n.count;m<d;m++)n.setXYZ(m,0,0,0);let s=new W,r=new W,a=new W,l=new W,h=new W,u=new W,f=new W,p=new W;if(t)for(let m=0,d=t.count;m<d;m+=3){let y=t.getX(m+0),T=t.getX(m+1),_=t.getX(m+2);s.fromBufferAttribute(e,y),r.fromBufferAttribute(e,T),a.fromBufferAttribute(e,_),f.subVectors(a,r),p.subVectors(s,r),f.cross(p),l.fromBufferAttribute(n,y),h.fromBufferAttribute(n,T),u.fromBufferAttribute(n,_),l.add(f),h.add(f),u.add(f),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(T,h.x,h.y,h.z),n.setXYZ(_,u.x,u.y,u.z)}else for(let m=0,d=e.count;m<d;m+=3)s.fromBufferAttribute(e,m+0),r.fromBufferAttribute(e,m+1),a.fromBufferAttribute(e,m+2),f.subVectors(a,r),p.subVectors(s,r),f.cross(p),n.setXYZ(m+0,f.x,f.y,f.z),n.setXYZ(m+1,f.x,f.y,f.z),n.setXYZ(m+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)wn.fromBufferAttribute(t,e),wn.normalize(),t.setXYZ(e,wn.x,wn.y,wn.z)}toNonIndexed(){function t(l,h){let u=l.array,f=l.itemSize,p=l.normalized,m=new u.constructor(h.length*f),d=0,y=0;for(let T=0,_=h.length;T<_;T++){l.isInterleavedBufferAttribute?d=h[T]*l.data.stride+l.offset:d=h[T]*f;for(let x=0;x<f;x++)m[y++]=u[d++]}return new Ei(m,f,p)}if(this.index===null)return he("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let l in s){let h=s[l],u=t(h,n);e.setAttribute(l,u)}let r=this.morphAttributes;for(let l in r){let h=[],u=r[l];for(let f=0,p=u.length;f<p;f++){let m=u[f],d=t(m,n);h.push(d)}e.morphAttributes[l]=h}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let l=0,h=a.length;l<h;l++){let u=a[l];e.addGroup(u.start,u.count,u.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let h=this.parameters;for(let u in h)h[u]!==void 0&&(t[u]=h[u]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let h in n){let u=n[h];t.data.attributes[h]=u.toJSON(t.data)}let s={},r=!1;for(let h in this.morphAttributes){let u=this.morphAttributes[h],f=[];for(let p=0,m=u.length;p<m;p++){let d=u[p];f.push(d.toJSON(t.data))}f.length>0&&(s[h]=f,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let l=this.boundingSphere;return l!==null&&(t.data.boundingSphere=l.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let u in s){let f=s[u];this.setAttribute(u,f.clone(e))}let r=t.morphAttributes;for(let u in r){let f=[],p=r[u];for(let m=0,d=p.length;m<d;m++)f.push(p[m].clone(e));this.morphAttributes[u]=f}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let u=0,f=a.length;u<f;u++){let p=a[u];this.addGroup(p.start,p.count,p.materialIndex)}let l=t.boundingBox;l!==null&&(this.boundingBox=l.clone());let h=t.boundingSphere;return h!==null&&(this.boundingSphere=h.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Hh=new W,cg=new W,hg=new Me,ti=class{constructor(t=new W(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Hh.subVectors(n,e).cross(cg.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Hh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||hg.getNormalMatrix(t),s=this.coplanarPoint(Hh).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},ug=0,ls=class extends wi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ug++}),this.uuid=ma(),this.name="",this.type="Material",this.blending=da,this.side=Zs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ou,this.blendDst=lu,this.blendEquation=gr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ve(0,0,0),this.blendAlpha=0,this.depthFunc=Kr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=kf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ml,this.stencilZFail=ml,this.stencilZPass=ml,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){he(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){he(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let l in r){let h=r[l];delete h.metadata,a.push(h)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new ve().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new ti().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new jt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new jt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var is=new W,Gh=new W,jo=new W,Qo=new W,zs=class{constructor(t=new W,e=new W(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,is)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=is.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(is.copy(this.origin).addScaledVector(this.direction,e),is.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Gh.copy(t).add(e).multiplyScalar(.5),jo.copy(e).sub(t).normalize(),Qo.copy(this.origin).sub(Gh);let r=t.distanceTo(e)*.5,a=-this.direction.dot(jo),l=Qo.dot(this.direction),h=-Qo.dot(jo),u=Qo.lengthSq(),f=Math.abs(1-a*a),p,m,d,y;if(f>0)if(p=a*h-l,m=a*l-h,y=r*f,p>=0)if(m>=-y)if(m<=y){let T=1/f;p*=T,m*=T,d=p*(p+a*m+2*l)+m*(a*p+m+2*h)+u}else m=r,p=Math.max(0,-(a*m+l)),d=-p*p+m*(m+2*h)+u;else m=-r,p=Math.max(0,-(a*m+l)),d=-p*p+m*(m+2*h)+u;else m<=-y?(p=Math.max(0,-(-a*r+l)),m=p>0?-r:Math.min(Math.max(-r,-h),r),d=-p*p+m*(m+2*h)+u):m<=y?(p=0,m=Math.min(Math.max(-r,-h),r),d=m*(m+2*h)+u):(p=Math.max(0,-(a*r+l)),m=p>0?r:Math.min(Math.max(-r,-h),r),d=-p*p+m*(m+2*h)+u);else m=a>0?-r:r,p=Math.max(0,-(a*m+l)),d=-p*p+m*(m+2*h)+u;return n&&n.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(Gh).addScaledVector(jo,m),d}intersectSphere(t,e){if(t.radius<0)return null;is.subVectors(t.center,this.origin);let n=is.dot(this.direction),s=is.dot(is)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),l=n-a,h=n+a;return h<0?null:l<0?this.at(h,e):this.at(l,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,l,h,u=1/this.direction.x,f=1/this.direction.y,p=1/this.direction.z,m=this.origin;return u>=0?(n=(t.min.x-m.x)*u,s=(t.max.x-m.x)*u):(n=(t.max.x-m.x)*u,s=(t.min.x-m.x)*u),f>=0?(r=(t.min.y-m.y)*f,a=(t.max.y-m.y)*f):(r=(t.max.y-m.y)*f,a=(t.min.y-m.y)*f),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),p>=0?(l=(t.min.z-m.z)*p,h=(t.max.z-m.z)*p):(l=(t.max.z-m.z)*p,h=(t.min.z-m.z)*p),n>h||l>s)||((l>n||n!==n)&&(n=l),(h<s||s!==s)&&(s=h),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,is)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,l=this.direction,h=l.x,u=l.y,f=l.z,p=t.x-a.x,m=t.y-a.y,d=t.z-a.z,y=e.x-a.x,T=e.y-a.y,_=e.z-a.z,x=n.x-a.x,R=n.y-a.y,O=n.z-a.z,C=Math.abs(h),z=Math.abs(u),N=Math.abs(f),v,A,Q,X,$,tt,ct,q,ht,dt,at,St;if(C>=z&&C>=N?(Q=h,tt=p,ht=y,St=x,h>=0?(v=u,A=f,X=m,$=d,ct=T,q=_,dt=R,at=O):(v=f,A=u,X=d,$=m,ct=_,q=T,dt=O,at=R)):z>=N?(Q=u,tt=m,ht=T,St=R,u>=0?(v=f,A=h,X=d,$=p,ct=_,q=y,dt=O,at=x):(v=h,A=f,X=p,$=d,ct=y,q=_,dt=x,at=O)):(Q=f,tt=d,ht=_,St=O,f>=0?(v=h,A=u,X=p,$=m,ct=y,q=T,dt=x,at=R):(v=u,A=h,X=m,$=p,ct=T,q=y,dt=R,at=x)),Q===0)return null;let ut=v/Q,vt=A/Q,Mt=1/Q,ne=X-ut*tt,_e=$-vt*tt,xt=ct-ut*ht,Gt=q-vt*ht,Qt=dt-ut*St,Ft=at-vt*St,At=Qt*Gt-Ft*xt,pe=ne*Ft-_e*Qt,ln=xt*_e-Gt*ne;if(s){if(At<0||pe<0||ln<0)return null}else if((At<0||pe<0||ln<0)&&(At>0||pe>0||ln>0))return null;let Zt=At+pe+ln;if(Zt===0)return null;let ue=Mt*(At*tt+pe*ht+ln*St);return(Zt>0?ue<0:ue>0)?null:this.at(ue/Zt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Dn=class extends ls{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ve(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new as,this.combine=cu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Yd=new Be,ur=new zs,tl=new os,Zd=new W,el=new W,nl=new W,il=new W,Vh=new W,sl=new W,Jd=new W,rl=new W,ae=class extends Mn{constructor(t=new Tn,e=new Dn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let l=this.morphTargetInfluences;if(r&&l){sl.set(0,0,0);for(let h=0,u=r.length;h<u;h++){let f=l[h],p=r[h];f!==0&&(Vh.fromBufferAttribute(p,t),a?sl.addScaledVector(Vh,f):sl.addScaledVector(Vh.sub(e),f))}e.add(sl)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),tl.copy(n.boundingSphere),tl.applyMatrix4(r),ur.copy(t.ray).recast(t.near),!(tl.containsPoint(ur.origin)===!1&&(ur.intersectSphere(tl,Zd)===null||ur.origin.distanceToSquared(Zd)>(t.far-t.near)**2))&&(Yd.copy(r).invert(),ur.copy(t.ray).applyMatrix4(Yd),!(n.boundingBox!==null&&ur.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ur)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,l=r.index,h=r.attributes.position,u=r.attributes.uv,f=r.attributes.uv1,p=r.attributes.normal,m=r.groups,d=r.drawRange;if(l!==null)if(Array.isArray(a))for(let y=0,T=m.length;y<T;y++){let _=m[y],x=a[_.materialIndex],R=Math.max(_.start,d.start),O=Math.min(l.count,Math.min(_.start+_.count,d.start+d.count));for(let C=R,z=O;C<z;C+=3){let N=l.getX(C),v=l.getX(C+1),A=l.getX(C+2);s=al(this,x,t,n,u,f,p,N,v,A),s&&(s.faceIndex=Math.floor(C/3),s.face.materialIndex=_.materialIndex,e.push(s))}}else{let y=Math.max(0,d.start),T=Math.min(l.count,d.start+d.count);for(let _=y,x=T;_<x;_+=3){let R=l.getX(_),O=l.getX(_+1),C=l.getX(_+2);s=al(this,a,t,n,u,f,p,R,O,C),s&&(s.faceIndex=Math.floor(_/3),e.push(s))}}else if(h!==void 0)if(Array.isArray(a))for(let y=0,T=m.length;y<T;y++){let _=m[y],x=a[_.materialIndex],R=Math.max(_.start,d.start),O=Math.min(h.count,Math.min(_.start+_.count,d.start+d.count));for(let C=R,z=O;C<z;C+=3){let N=C,v=C+1,A=C+2;s=al(this,x,t,n,u,f,p,N,v,A),s&&(s.faceIndex=Math.floor(C/3),s.face.materialIndex=_.materialIndex,e.push(s))}}else{let y=Math.max(0,d.start),T=Math.min(h.count,d.start+d.count);for(let _=y,x=T;_<x;_+=3){let R=_,O=_+1,C=_+2;s=al(this,a,t,n,u,f,p,R,O,C),s&&(s.faceIndex=Math.floor(_/3),e.push(s))}}}};function dg(i,t,e,n,s,r,a,l){let h;if(t.side===An?h=n.intersectTriangle(a,r,s,!0,l):h=n.intersectTriangle(s,r,a,t.side===Zs,l),h===null)return null;rl.copy(l),rl.applyMatrix4(i.matrixWorld);let u=e.ray.origin.distanceTo(rl);return u<e.near||u>e.far?null:{distance:u,point:rl.clone(),object:i}}function al(i,t,e,n,s,r,a,l,h,u){i.getVertexPosition(l,el),i.getVertexPosition(h,nl),i.getVertexPosition(u,il);let f=dg(i,t,e,n,el,nl,il,Jd);if(f){let p=new W;ks.getBarycoord(Jd,el,nl,il,p),s&&(f.uv=ks.getInterpolatedAttribute(s,l,h,u,p,new jt)),r&&(f.uv1=ks.getInterpolatedAttribute(r,l,h,u,p,new jt)),a&&(f.normal=ks.getInterpolatedAttribute(a,l,h,u,p,new W),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));let m={a:l,b:h,c:u,normal:new W,materialIndex:0};ks.getNormal(el,nl,il,m.normal),f.face=m,f.barycoord=p}return f}var no=class extends Hn{constructor(t=null,e=1,n=1,s,r,a,l,h,u=mn,f=mn,p,m){super(null,a,l,h,u,f,s,r,p,m),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var io=class extends Ei{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},qr=new Be,$d=new Be,ol=[],Kd=new zi,fg=new Be,Ha=new ae,Ga=new os,Hs=class extends ae{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new io(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,fg)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new zi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,qr),Kd.copy(t.boundingBox).applyMatrix4(qr),this.boundingBox.union(Kd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new os),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,qr),Ga.copy(t.boundingSphere).applyMatrix4(qr),this.boundingSphere.union(Ga)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let l=0;l<n.length;l++)n[l]=s[a+l]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Ha.geometry=this.geometry,Ha.material=this.material,Ha.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ga.copy(this.boundingSphere),Ga.applyMatrix4(n),t.ray.intersectsSphere(Ga)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,qr),$d.multiplyMatrices(n,qr),Ha.matrixWorld=$d,Ha.raycast(t,ol);for(let a=0,l=ol.length;a<l;a++){let h=ol[a];h.instanceId=r,h.object=this,e.push(h)}ol.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new io(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new no(new Float32Array(s*this.count),s,this.count,lc,_i));let r=this.morphTexture.source.data.data,a=0;for(let u=0;u<n.length;u++)a+=n[u];let l=this.geometry.morphTargetsRelative?1:1-a,h=s*t;return r[h]=l,r.set(n,h+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},dr=new os,pg=new jt(.5,.5),ll=new W,Gs=class{constructor(t=new ti,e=new ti,n=new ti,s=new ti,r=new ti,a=new ti){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let l=this.planes;return l[0].copy(t),l[1].copy(e),l[2].copy(n),l[3].copy(s),l[4].copy(r),l[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=pi,n=!1){let s=this.planes,r=t.elements,a=r[0],l=r[1],h=r[2],u=r[3],f=r[4],p=r[5],m=r[6],d=r[7],y=r[8],T=r[9],_=r[10],x=r[11],R=r[12],O=r[13],C=r[14],z=r[15];if(s[0].setComponents(u-a,d-f,x-y,z-R).normalize(),s[1].setComponents(u+a,d+f,x+y,z+R).normalize(),s[2].setComponents(u+l,d+p,x+T,z+O).normalize(),s[3].setComponents(u-l,d-p,x-T,z-O).normalize(),n)s[4].setComponents(h,m,_,C).normalize(),s[5].setComponents(u-h,d-m,x-_,z-C).normalize();else if(s[4].setComponents(u-h,d-m,x-_,z-C).normalize(),e===pi)s[5].setComponents(u+h,d+m,x+_,z+C).normalize();else if(e===jr)s[5].setComponents(h,m,_,C).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),dr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),dr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(dr)}intersectsSprite(t){dr.center.set(0,0,0);let e=pg.distanceTo(t.center);return dr.radius=.7071067811865476+e,dr.applyMatrix4(t.matrixWorld),this.intersectsSphere(dr)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(ll.x=s.normal.x>0?t.max.x:t.min.x,ll.y=s.normal.y>0?t.max.y:t.min.y,ll.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ll)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},jd=new Be,Cl=class i{constructor(){this.coordinateSystem=pi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];jd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Gs),n[s].setFromProjectionMatrix(jd,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Gs),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var ra=class extends ls{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ve(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Pl=new W,Il=new W,Qd=new Be,Va=new zs,cl=new os,Wh=new W,tf=new W,so=class extends Mn{constructor(t=new Tn,e=new ra){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Pl.fromBufferAttribute(e,s-1),Il.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Pl.distanceTo(Il);t.setAttribute("lineDistance",new Ve(n,1))}else he("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),cl.copy(n.boundingSphere),cl.applyMatrix4(s),cl.radius+=r,t.ray.intersectsSphere(cl)===!1)return;Qd.copy(s).invert(),Va.copy(t.ray).applyMatrix4(Qd);let l=r/((this.scale.x+this.scale.y+this.scale.z)/3),h=l*l,u=this.isLineSegments?2:1,f=n.index,m=n.attributes.position;if(f!==null){let d=Math.max(0,a.start),y=Math.min(f.count,a.start+a.count);for(let T=d,_=y-1;T<_;T+=u){let x=f.getX(T),R=f.getX(T+1),O=hl(this,t,Va,h,x,R,T);O&&e.push(O)}if(this.isLineLoop){let T=f.getX(y-1),_=f.getX(d),x=hl(this,t,Va,h,T,_,y-1);x&&e.push(x)}}else{let d=Math.max(0,a.start),y=Math.min(m.count,a.start+a.count);for(let T=d,_=y-1;T<_;T+=u){let x=hl(this,t,Va,h,T,T+1,T);x&&e.push(x)}if(this.isLineLoop){let T=hl(this,t,Va,h,y-1,d,y-1);T&&e.push(T)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}};function hl(i,t,e,n,s,r,a){let l=i.geometry.attributes.position;if(Pl.fromBufferAttribute(l,s),Il.fromBufferAttribute(l,r),e.distanceSqToSegment(Pl,Il,Wh,tf)>n)return;Wh.applyMatrix4(i.matrixWorld);let u=t.ray.origin.distanceTo(Wh);if(!(u<t.near||u>t.far))return{distance:u,point:tf.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var ro=class extends Hn{constructor(t=[],e=xr,n,s,r,a,l,h,u,f){super(t,e,n,s,r,a,l,h,u,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},si=class extends Hn{constructor(t,e,n,s,r,a,l,h,u){super(t,e,n,s,r,a,l,h,u),this.isCanvasTexture=!0,this.needsUpdate=!0}};var cs=class extends Hn{constructor(t,e,n=Ai,s,r,a,l=mn,h=mn,u,f=rs,p=1){if(f!==rs&&f!==fs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let m={width:t,height:e,depth:p};super(m,s,r,a,l,h,f,n,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ea(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},ao=class extends cs{constructor(t,e=Ai,n=xr,s,r,a=mn,l=mn,h,u=rs){let f={width:t,height:t,depth:1},p=[f,f,f,f,f,f];super(t,t,e,n,s,r,a,l,h,u),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},oo=class extends Hn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Ti=class i extends Tn{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let l=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let h=[],u=[],f=[],p=[],m=0,d=0;y("z","y","x",-1,-1,n,e,t,a,r,0),y("z","y","x",1,-1,n,e,-t,a,r,1),y("x","z","y",1,1,t,n,e,s,a,2),y("x","z","y",1,-1,t,n,-e,s,a,3),y("x","y","z",1,-1,t,e,n,s,r,4),y("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(h),this.setAttribute("position",new Ve(u,3)),this.setAttribute("normal",new Ve(f,3)),this.setAttribute("uv",new Ve(p,2));function y(T,_,x,R,O,C,z,N,v,A,Q){let X=C/v,$=z/A,tt=C/2,ct=z/2,q=N/2,ht=v+1,dt=A+1,at=0,St=0,ut=new W;for(let vt=0;vt<dt;vt++){let Mt=vt*$-ct;for(let ne=0;ne<ht;ne++){let _e=ne*X-tt;ut[T]=_e*R,ut[_]=Mt*O,ut[x]=q,u.push(ut.x,ut.y,ut.z),ut[T]=0,ut[_]=0,ut[x]=N>0?1:-1,f.push(ut.x,ut.y,ut.z),p.push(ne/v),p.push(1-vt/A),at+=1}}for(let vt=0;vt<A;vt++)for(let Mt=0;Mt<v;Mt++){let ne=m+Mt+ht*vt,_e=m+Mt+ht*(vt+1),xt=m+(Mt+1)+ht*(vt+1),Gt=m+(Mt+1)+ht*vt;h.push(ne,_e,Gt),h.push(_e,xt,Gt),St+=6}l.addGroup(d,St,Q),d+=St,m+=at}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var mi=class i extends Tn{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,l=0,h=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:l,thetaLength:h};let u=this;s=Math.floor(s),r=Math.floor(r);let f=[],p=[],m=[],d=[],y=0,T=[],_=n/2,x=0;R(),a===!1&&(t>0&&O(!0),e>0&&O(!1)),this.setIndex(f),this.setAttribute("position",new Ve(p,3)),this.setAttribute("normal",new Ve(m,3)),this.setAttribute("uv",new Ve(d,2));function R(){let C=new W,z=new W,N=0,v=(e-t)/n;for(let A=0;A<=r;A++){let Q=[],X=A/r,$=X*(e-t)+t;for(let tt=0;tt<=s;tt++){let ct=tt/s,q=ct*h+l,ht=Math.sin(q),dt=Math.cos(q);z.x=$*ht,z.y=-X*n+_,z.z=$*dt,p.push(z.x,z.y,z.z),C.set(ht,v,dt).normalize(),m.push(C.x,C.y,C.z),d.push(ct,1-X),Q.push(y++)}T.push(Q)}for(let A=0;A<s;A++)for(let Q=0;Q<r;Q++){let X=T[Q][A],$=T[Q+1][A],tt=T[Q+1][A+1],ct=T[Q][A+1];(t>0||Q!==0)&&(f.push(X,$,ct),N+=3),(e>0||Q!==r-1)&&(f.push($,tt,ct),N+=3)}u.addGroup(x,N,0),x+=N}function O(C){let z=y,N=new jt,v=new W,A=0,Q=C===!0?t:e,X=C===!0?1:-1;for(let tt=1;tt<=s;tt++)p.push(0,_*X,0),m.push(0,X,0),d.push(.5,.5),y++;let $=y;for(let tt=0;tt<=s;tt++){let q=tt/s*h+l,ht=Math.cos(q),dt=Math.sin(q);v.x=Q*dt,v.y=_*X,v.z=Q*ht,p.push(v.x,v.y,v.z),m.push(0,X,0),N.x=ht*.5+.5,N.y=dt*.5*X+.5,d.push(N.x,N.y),y++}for(let tt=0;tt<s;tt++){let ct=z+tt,q=$+tt;C===!0?f.push(q,q+1,ct):f.push(q+1,q,ct),A+=3}u.addGroup(x,A,C===!0?1:2),x+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},aa=class i extends mi{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,l=Math.PI*2){super(0,t,e,n,s,r,a,l),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:l}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var gi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){he("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let l=0,h=r-1,u;for(;l<=h;)if(s=Math.floor(l+(h-l)/2),u=n[s]-a,u<0)l=s+1;else if(u>0)h=s-1;else{h=s;break}if(s=h,n[s]===a)return s/(r-1);let f=n[s],m=n[s+1]-f,d=(a-f)/m;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),l=this.getPoint(r),h=e||(a.isVector2?new jt:new W);return h.copy(l).sub(a).normalize(),h}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new W,s=[],r=[],a=[],l=new W,h=new Be;for(let d=0;d<=t;d++){let y=d/t;s[d]=this.getTangentAt(y,new W)}r[0]=new W,a[0]=new W;let u=Number.MAX_VALUE,f=Math.abs(s[0].x),p=Math.abs(s[0].y),m=Math.abs(s[0].z);f<=u&&(u=f,n.set(1,0,0)),p<=u&&(u=p,n.set(0,1,0)),m<=u&&n.set(0,0,1),l.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],l),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),l.crossVectors(s[d-1],s[d]),l.length()>Number.EPSILON){l.normalize();let y=Math.acos(Ae(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(h.makeRotationAxis(l,y))}a[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(Ae(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(l.crossVectors(r[0],r[t]))>0&&(d=-d);for(let y=1;y<=t;y++)r[y].applyMatrix4(h.makeRotationAxis(s[y],d*y)),a[y].crossVectors(s[y],r[y])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},lo=class extends gi{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,l=!1,h=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=l,this.aRotation=h}getPoint(t,e=new jt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let l=this.aStartAngle+t*r,h=this.aX+this.xRadius*Math.cos(l),u=this.aY+this.yRadius*Math.sin(l);if(this.aRotation!==0){let f=Math.cos(this.aRotation),p=Math.sin(this.aRotation),m=h-this.aX,d=u-this.aY;h=m*f-d*p+this.aX,u=m*p+d*f+this.aY}return n.set(h,u)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Ll=class extends lo{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Lu(){let i=0,t=0,e=0,n=0;function s(r,a,l,h){i=r,t=l,e=-3*r+3*a-2*l-h,n=2*r-2*a+l+h}return{initCatmullRom:function(r,a,l,h,u){s(a,l,u*(l-r),u*(h-a))},initNonuniformCatmullRom:function(r,a,l,h,u,f,p){let m=(a-r)/u-(l-r)/(u+f)+(l-a)/f,d=(l-a)/f-(h-a)/(f+p)+(h-l)/p;m*=f,d*=f,s(a,l,m,d)},calc:function(r){let a=r*r,l=a*r;return i+t*r+e*a+n*l}}}var ef=new W,nf=new W,Xh=new Lu,qh=new Lu,Yh=new Lu,ri=class extends gi{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new W){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,l=Math.floor(a),h=a-l;this.closed?l+=l>0?0:(Math.floor(Math.abs(l)/r)+1)*r:h===0&&l===r-1&&(l=r-2,h=1);let u,f;this.closed||l>0?u=s[(l-1)%r]:(nf.subVectors(s[0],s[1]).add(s[0]),u=nf);let p=s[l%r],m=s[(l+1)%r];if(this.closed||l+2<r?f=s[(l+2)%r]:(ef.subVectors(s[r-1],s[r-2]).add(s[r-1]),f=ef),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,y=Math.pow(u.distanceToSquared(p),d),T=Math.pow(p.distanceToSquared(m),d),_=Math.pow(m.distanceToSquared(f),d);T<1e-4&&(T=1),y<1e-4&&(y=T),_<1e-4&&(_=T),Xh.initNonuniformCatmullRom(u.x,p.x,m.x,f.x,y,T,_),qh.initNonuniformCatmullRom(u.y,p.y,m.y,f.y,y,T,_),Yh.initNonuniformCatmullRom(u.z,p.z,m.z,f.z,y,T,_)}else this.curveType==="catmullrom"&&(Xh.initCatmullRom(u.x,p.x,m.x,f.x,this.tension),qh.initCatmullRom(u.y,p.y,m.y,f.y,this.tension),Yh.initCatmullRom(u.z,p.z,m.z,f.z,this.tension));return n.set(Xh.calc(h),qh.calc(h),Yh.calc(h)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new W().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function sf(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,l=i*i,h=i*l;return(2*e-2*n+r+a)*h+(-3*e+3*n-2*r-a)*l+r*i+e}function mg(i,t){let e=1-i;return e*e*t}function gg(i,t){return 2*(1-i)*i*t}function xg(i,t){return i*i*t}function Ya(i,t,e,n){return mg(i,t)+gg(i,e)+xg(i,n)}function _g(i,t){let e=1-i;return e*e*e*t}function yg(i,t){let e=1-i;return 3*e*e*i*t}function vg(i,t){return 3*(1-i)*i*i*t}function Mg(i,t){return i*i*i*t}function Za(i,t,e,n,s){return _g(i,t)+yg(i,e)+vg(i,n)+Mg(i,s)}var Nl=class extends gi{constructor(t=new jt,e=new jt,n=new jt,s=new jt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new jt){let n=e,s=this.v0,r=this.v1,a=this.v2,l=this.v3;return n.set(Za(t,s.x,r.x,a.x,l.x),Za(t,s.y,r.y,a.y,l.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Dl=class extends gi{constructor(t=new W,e=new W,n=new W,s=new W){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new W){let n=e,s=this.v0,r=this.v1,a=this.v2,l=this.v3;return n.set(Za(t,s.x,r.x,a.x,l.x),Za(t,s.y,r.y,a.y,l.y),Za(t,s.z,r.z,a.z,l.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ul=class extends gi{constructor(t=new jt,e=new jt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new jt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new jt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ol=class extends gi{constructor(t=new W,e=new W){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new W){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new W){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Fl=class extends gi{constructor(t=new jt,e=new jt,n=new jt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new jt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Ya(t,s.x,r.x,a.x),Ya(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},co=class extends gi{constructor(t=new W,e=new W,n=new W){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new W){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Ya(t,s.x,r.x,a.x),Ya(t,s.y,r.y,a.y),Ya(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Bl=class extends gi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new jt){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),l=r-a,h=s[a===0?a:a-1],u=s[a],f=s[a>s.length-2?s.length-1:a+1],p=s[a>s.length-3?s.length-1:a+2];return n.set(sf(l,h.x,u.x,f.x,p.x),sf(l,h.y,u.y,f.y,p.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new jt().fromArray(s))}return this}},Sg=Object.freeze({__proto__:null,ArcCurve:Ll,CatmullRomCurve3:ri,CubicBezierCurve:Nl,CubicBezierCurve3:Dl,EllipseCurve:lo,LineCurve:Ul,LineCurve3:Ol,QuadraticBezierCurve:Fl,QuadraticBezierCurve3:co,SplineCurve:Bl});var hs=class i extends Tn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,l=Math.floor(n),h=Math.floor(s),u=l+1,f=h+1,p=t/l,m=e/h,d=[],y=[],T=[],_=[];for(let x=0;x<f;x++){let R=x*m-a;for(let O=0;O<u;O++){let C=O*p-r;y.push(C,-R,0),T.push(0,0,1),_.push(O/l),_.push(1-x/h)}}for(let x=0;x<h;x++)for(let R=0;R<l;R++){let O=R+u*x,C=R+u*(x+1),z=R+1+u*(x+1),N=R+1+u*x;d.push(O,C,N),d.push(C,z,N)}this.setIndex(d),this.setAttribute("position",new Ve(y,3)),this.setAttribute("normal",new Ve(T,3)),this.setAttribute("uv",new Ve(_,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var us=class i extends Tn{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:l},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let h=Math.min(a+l,Math.PI),u=0,f=[],p=new W,m=new W,d=[],y=[],T=[],_=[];for(let x=0;x<=n;x++){let R=[],O=x/n,C=a+O*l,z=t*Math.cos(C),N=Math.sqrt(t*t-z*z),v=0;x===0&&a===0?v=.5/e:x===n&&h===Math.PI&&(v=-.5/e);for(let A=0;A<=e;A++){let Q=A/e,X=s+Q*r;p.x=-N*Math.cos(X),p.y=z,p.z=N*Math.sin(X),y.push(p.x,p.y,p.z),m.copy(p).normalize(),T.push(m.x,m.y,m.z),_.push(Q+v,1-O),R.push(u++)}f.push(R)}for(let x=0;x<n;x++)for(let R=0;R<e;R++){let O=f[x][R+1],C=f[x][R],z=f[x+1][R],N=f[x+1][R+1];(x!==0||a>0)&&d.push(O,C,N),(x!==n-1||h<Math.PI)&&d.push(C,z,N)}this.setIndex(d),this.setAttribute("position",new Ve(y,3)),this.setAttribute("normal",new Ve(T,3)),this.setAttribute("uv",new Ve(_,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var fr=class i extends Tn{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,l=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:l},n=Math.floor(n),s=Math.floor(s);let h=[],u=[],f=[],p=[],m=new W,d=new W,y=new W;for(let T=0;T<=n;T++){let _=a+T/n*l;for(let x=0;x<=s;x++){let R=x/s*r;d.x=(t+e*Math.cos(_))*Math.cos(R),d.y=(t+e*Math.cos(_))*Math.sin(R),d.z=e*Math.sin(_),u.push(d.x,d.y,d.z),m.x=t*Math.cos(R),m.y=t*Math.sin(R),y.subVectors(d,m).normalize(),f.push(y.x,y.y,y.z),p.push(x/s),p.push(T/n)}}for(let T=1;T<=n;T++)for(let _=1;_<=s;_++){let x=(s+1)*T+_-1,R=(s+1)*(T-1)+_-1,O=(s+1)*(T-1)+_,C=(s+1)*T+_;h.push(x,R,C),h.push(R,O,C)}this.setIndex(h),this.setAttribute("position",new Ve(u,3)),this.setAttribute("normal",new Ve(f,3)),this.setAttribute("uv",new Ve(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var Hi=class i extends Tn{constructor(t=new co(new W(-1,-1,0),new W(-1,1,0),new W(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let l=new W,h=new W,u=new jt,f=new W,p=[],m=[],d=[],y=[];T(),this.setIndex(y),this.setAttribute("position",new Ve(p,3)),this.setAttribute("normal",new Ve(m,3)),this.setAttribute("uv",new Ve(d,2));function T(){for(let O=0;O<e;O++)_(O);_(r===!1?e:0),R(),x()}function _(O){f=t.getPointAt(O/e,f);let C=a.normals[O],z=a.binormals[O];for(let N=0;N<=s;N++){let v=N/s*Math.PI*2,A=Math.sin(v),Q=-Math.cos(v);h.x=Q*C.x+A*z.x,h.y=Q*C.y+A*z.y,h.z=Q*C.z+A*z.z,h.normalize(),m.push(h.x,h.y,h.z),l.x=f.x+n*h.x,l.y=f.y+n*h.y,l.z=f.z+n*h.z,p.push(l.x,l.y,l.z)}}function x(){for(let O=1;O<=e;O++)for(let C=1;C<=s;C++){let z=(s+1)*(O-1)+(C-1),N=(s+1)*O+(C-1),v=(s+1)*O+C,A=(s+1)*(O-1)+C;y.push(z,N,A),y.push(N,v,A)}}function R(){for(let O=0;O<=e;O++)for(let C=0;C<=s;C++)u.x=O/e,u.y=C/s,d.push(u.x,u.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Sg[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function yr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(rf(s))s.isRenderTargetTexture?(he("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(rf(s[0])){let r=[];for(let a=0,l=s.length;a<l;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Un(i){let t={};for(let e=0;e<i.length;e++){let n=yr(i[e]);for(let s in n)t[s]=n[s]}return t}function rf(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function bg(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Nu(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:De.workingColorSpace}var Qf={clone:yr,merge:Un},Eg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,wg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,xi=class extends ls{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Eg,this.fragmentShader=wg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=yr(t.uniforms),this.uniformsGroups=bg(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new ve().setHex(s.value);break;case"v2":this.uniforms[n].value=new jt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new W().fromArray(s.value);break;case"v4":this.uniforms[n].value=new tn().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Me().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Be().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},kl=class extends xi{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},He=class extends ls{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ve(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ve(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Gc,this.normalScale=new jt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new as,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var zl=class extends ls{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ff,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Hl=class extends ls{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Yr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function ul(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Vs=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];t:{e:{let a;n:{i:if(!(t<s)){for(let l=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===l)break;if(r=s,s=e[++n],t<s)break e}a=e.length;break n}if(!(t>=r)){let l=e[1];t<l&&(n=2,r=l);for(let h=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===h)break;if(s=r,r=e[--n-1],t>=r)break e}a=n,n=0;break n}break t}for(;n<a;){let l=n+a>>>1;t<e[l]?a=l:n=l+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Gl=class extends Vs{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:$h,endingEnd:$h}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,l=s[r],h=s[a];if(l===void 0)switch(this.getSettings_().endingStart){case Kh:r=t,l=2*e-n;break;case jh:r=s.length-2,l=e+s[r]-s[r+1];break;default:r=t,l=n}if(h===void 0)switch(this.getSettings_().endingEnd){case Kh:a=t,h=2*n-e;break;case jh:a=1,h=n+s[1]-s[0];break;default:a=t-1,h=e}let u=(n-e)*.5,f=this.valueSize;this._weightPrev=u/(e-l),this._weightNext=u/(h-n),this._offsetPrev=r*f,this._offsetNext=a*f}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,h=t*l,u=h-l,f=this._offsetPrev,p=this._offsetNext,m=this._weightPrev,d=this._weightNext,y=(n-e)/(s-e),T=y*y,_=T*y,x=-m*_+2*m*T-m*y,R=(1+m)*_+(-1.5-2*m)*T+(-.5+m)*y+1,O=(-1-d)*_+(1.5+d)*T+.5*y,C=d*_-d*T;for(let z=0;z!==l;++z)r[z]=x*a[f+z]+R*a[u+z]+O*a[h+z]+C*a[p+z];return r}},Vl=class extends Vs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,h=t*l,u=h-l,f=(n-e)/(s-e),p=1-f;for(let m=0;m!==l;++m)r[m]=a[u+m]*p+a[h+m]*f;return r}},Wl=class extends Vs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Xl=class extends Vs{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,h=t*l,u=h-l,f=this.inTangents,p=this.outTangents;if(!f||!p){let y=(n-e)/(s-e),T=1-y;for(let _=0;_!==l;++_)r[_]=a[u+_]*T+a[h+_]*y;return r}let m=l*2,d=t-1;for(let y=0;y!==l;++y){let T=a[u+y],_=a[h+y],x=d*m+y*2,R=p[x],O=p[x+1],C=t*m+y*2,z=f[C],N=f[C+1],v=Ag(n,e,R,z,s);r[y]=tp(v,T,O,N,_)}return r}};function tp(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Tg(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Ag(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let l=tp(r,t,e,n,s)-i;if(Math.abs(l)<1e-10)break;let h=Tg(r,t,e,n,s);if(Math.abs(h)<1e-10)break;r=Math.max(0,Math.min(1,r-l/h))}return r}var ai=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Yr(e,this.TimeBufferType),this.values=Yr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Yr(t.times,Array),values:Yr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),ul(t.settings)&&(n.settings={inTangents:Yr(t.settings.inTangents,Array),outTangents:Yr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Wl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Vl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Gl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Xl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Ja:e=this.InterpolantFactoryMethodDiscrete;break;case wl:e=this.InterpolantFactoryMethodLinear;break;case pl:e=this.InterpolantFactoryMethodSmooth;break;case Jh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return he("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ja;case this.InterpolantFactoryMethodLinear:return wl;case this.InterpolantFactoryMethodSmooth:return pl;case this.InterpolantFactoryMethodBezier:return Jh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;ul(this.settings)&&(af(this.settings.inTangents,t),af(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;ul(this.settings)&&(of(this.settings.inTangents,t),of(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let l=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*l,a*l)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(xe("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(xe("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let l=0;l!==r;l++){let h=n[l];if(typeof h=="number"&&isNaN(h)){xe("KeyframeTrack: Time is not a valid number.",this,l,h),t=!1;break}if(a!==null&&a>h){xe("KeyframeTrack: Out of order keys.",this,l,h,a),t=!1;break}a=h}if(s!==void 0&&Dm(s))for(let l=0,h=s.length;l!==h;++l){let u=s[l];if(isNaN(u)){xe("KeyframeTrack: Value is not a valid number.",this,l,u),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===pl,r=t.length-1,a=1;for(let l=1;l<r;++l){let h=!1,u=t[l],f=t[l+1];if(u!==f&&(l!==1||u!==t[0]))if(s)h=!0;else{let p=l*n,m=p-n,d=p+n;for(let y=0;y!==n;++y){let T=e[p+y];if(T!==e[m+y]||T!==e[d+y]){h=!0;break}}}if(h){if(l!==a){t[a]=t[l];let p=l*n,m=a*n;for(let d=0;d!==n;++d)e[m+d]=e[p+d]}++a}}if(r>0){t[a]=t[r];for(let l=r*n,h=a*n,u=0;u!==n;++u)e[h+u]=e[l+u];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,ul(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function af(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function of(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}ai.prototype.ValueTypeName="";ai.prototype.TimeBufferType=Float32Array;ai.prototype.ValueBufferType=Float32Array;ai.prototype.DefaultInterpolation=wl;var Ws=class extends ai{constructor(t,e,n){super(t,e,n)}};Ws.prototype.ValueTypeName="bool";Ws.prototype.ValueBufferType=Array;Ws.prototype.DefaultInterpolation=Ja;Ws.prototype.InterpolantFactoryMethodLinear=void 0;Ws.prototype.InterpolantFactoryMethodSmooth=void 0;var ql=class extends ai{constructor(t,e,n,s){super(t,e,n,s)}};ql.prototype.ValueTypeName="color";var Yl=class extends ai{constructor(t,e,n,s){super(t,e,n,s)}};Yl.prototype.ValueTypeName="number";var Zl=class extends Vs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,h=(n-e)/(s-e),u=t*l;for(let f=u+l;u!==f;u+=4)ni.slerpFlat(r,0,a,u-l,a,u,h);return r}},ho=class extends ai{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Zl(this.times,this.values,this.getValueSize(),t)}};ho.prototype.ValueTypeName="quaternion";ho.prototype.InterpolantFactoryMethodSmooth=void 0;var Xs=class extends ai{constructor(t,e,n){super(t,e,n)}};Xs.prototype.ValueTypeName="string";Xs.prototype.ValueBufferType=Array;Xs.prototype.DefaultInterpolation=Ja;Xs.prototype.InterpolantFactoryMethodLinear=void 0;Xs.prototype.InterpolantFactoryMethodSmooth=void 0;var Jl=class extends ai{constructor(t,e,n,s){super(t,e,n,s)}};Jl.prototype.ValueTypeName="vector";var $l=class{constructor(t,e,n){let s=this,r=!1,a=0,l=0,h,u=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(f){l++,r===!1&&s.onStart!==void 0&&s.onStart(f,a,l),r=!0},this.itemEnd=function(f){a++,s.onProgress!==void 0&&s.onProgress(f,a,l),a===l&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return f=f.normalize("NFC"),h?h(f):f},this.setURLModifier=function(f){return h=f,this},this.addHandler=function(f,p){return u.push(f,p),this},this.removeHandler=function(f){let p=u.indexOf(f);return p!==-1&&u.splice(p,2),this},this.getHandler=function(f){for(let p=0,m=u.length;p<m;p+=2){let d=u[p],y=u[p+1];if(d.global&&(d.lastIndex=0),d.test(f))return y}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},ep=new $l,Kl=class{constructor(t){this.manager=t!==void 0?t:ep,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Kl.DEFAULT_MATERIAL_NAME="__DEFAULT";var uo=class extends Mn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ve(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},oa=class extends uo{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Mn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ve(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Zh=new Be,lf=new W,cf=new W,jl=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new jt(512,512),this.mapType=Yn,this.map=null,this.mapPass=null,this.matrix=new Be,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Gs,this._frameExtents=new jt(1,1),this._viewportCount=1,this._viewports=[new tn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;lf.setFromMatrixPosition(t.matrixWorld),e.position.copy(lf),cf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(cf),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Zh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Zh,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,l=s?s.w/r.y:1,h=s?s.x/r.x:0,u=s?s.y/r.y:0;t.coordinateSystem===jr||t.reversedDepth?e.set(.5*a,0,0,.5*a+h,0,.5*l,0,.5*l+u,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+h,0,.5*l,0,.5*l+u,0,0,.5,.5,0,0,0,1),e.multiply(Zh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},dl=new W,fl=new ni,Bi=new W,fo=class extends Mn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Be,this.projectionMatrix=new Be,this.projectionMatrixInverse=new Be,this.coordinateSystem=pi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(dl,fl,Bi),Bi.x===1&&Bi.y===1&&Bi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(dl,fl,Bi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(dl,fl,Bi),Bi.x===1&&Bi.y===1&&Bi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(dl,fl,Bi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Bs=new W,hf=new jt,uf=new jt,kn=class extends fo{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ta*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Xa*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ta*2*Math.atan(Math.tan(Xa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Bs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Bs.x,Bs.y).multiplyScalar(-t/Bs.z),Bs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Bs.x,Bs.y).multiplyScalar(-t/Bs.z)}getViewSize(t,e){return this.getViewBounds(t,hf,uf),e.subVectors(uf,hf)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Xa*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let h=a.fullWidth,u=a.fullHeight;r+=a.offsetX*s/h,e-=a.offsetY*n/u,s*=a.width/h,n*=a.height/u}let l=this.filmOffset;l!==0&&(r+=t*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var po=class extends fo{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,l=s+e,h=s-e;if(this.view!==null&&this.view.enabled){let u=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=u*this.view.offsetX,a=r+u*this.view.width,l-=f*this.view.offsetY,h=l-f*this.view.height}this.projectionMatrix.makeOrthographic(r,a,l,h,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Qh=class extends jl{constructor(){super(new po(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},la=class extends uo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Mn.DEFAULT_UP),this.updateMatrix(),this.target=new Mn,this.shadow=new Qh}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Zr=-90,Jr=1,ca=class extends Mn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new kn(Zr,Jr,t,e);s.layers=this.layers,this.add(s);let r=new kn(Zr,Jr,t,e);r.layers=this.layers,this.add(r);let a=new kn(Zr,Jr,t,e);a.layers=this.layers,this.add(a);let l=new kn(Zr,Jr,t,e);l.layers=this.layers,this.add(l);let h=new kn(Zr,Jr,t,e);h.layers=this.layers,this.add(h);let u=new kn(Zr,Jr,t,e);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,l,h]=e;for(let u of e)this.remove(u);if(t===pi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),h.up.set(0,1,0),h.lookAt(0,0,-1);else if(t===jr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),h.up.set(0,-1,0),h.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let u of e)this.add(u),u.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,l,h,u,f]=this.children,p=t.getRenderTarget(),m=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),y=t.xr.enabled;t.xr.enabled=!1;let T=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let _=!1;t.isWebGLRenderer===!0?_=t.state.buffers.depth.getReversed():_=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,3,s),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(n,4,s),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),n.texture.mipmapsAutoUpdate=T,t.setRenderTarget(n,5,s),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,f),t.setRenderTarget(p,m,d),t.xr.enabled=y,n.texture.needsPMREMUpdate=!0}},Ql=class extends kn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Du="\\[\\]\\.:\\/",Rg=new RegExp("["+Du+"]","g"),Uu="[^"+Du+"]",Cg="[^"+Du.replace("\\.","")+"]",Pg=/((?:WC+[\/:])*)/.source.replace("WC",Uu),Ig=/(WCOD+)?/.source.replace("WCOD",Cg),Lg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Uu),Ng=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Uu),Dg=new RegExp("^"+Pg+Ig+Lg+Ng+"$"),Ug=["material","materials","bones","map"],tu=class{constructor(t,e,n){let s=n||$e.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},$e=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Rg,"")}static parseTrackName(t){let e=Dg.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Ug.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let l=r[a];if(l.name===e||l.uuid===e)return l;let h=n(l.children);if(h)return h}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){he("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let u=e.objectIndex;switch(n){case"materials":if(!t.material){xe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){xe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){xe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let f=0;f<t.length;f++)if(t[f].name===u){u=f;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){xe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){xe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){xe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(u!==void 0){if(t[u]===void 0){xe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[u]}}let a=t[s];if(a===void 0){let u=e.nodeName;xe("PropertyBinding: Trying to update property for track: "+u+"."+s+" but it wasn't found.",t);return}let l=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?l=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let h=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){xe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){xe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}h=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(h=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(h=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[h],this.setValue=this.SetterByBindingTypeAndVersioning[h][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};$e.Composite=tu;$e.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};$e.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};$e.prototype.GetterByBindingType=[$e.prototype._getValue_direct,$e.prototype._getValue_array,$e.prototype._getValue_arrayElement,$e.prototype._getValue_toArray];$e.prototype.SetterByBindingTypeAndVersioning=[[$e.prototype._setValue_direct,$e.prototype._setValue_direct_setNeedsUpdate,$e.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[$e.prototype._setValue_array,$e.prototype._setValue_array_setNeedsUpdate,$e.prototype._setValue_array_setMatrixWorldNeedsUpdate],[$e.prototype._setValue_arrayElement,$e.prototype._setValue_arrayElement_setNeedsUpdate,$e.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[$e.prototype._setValue_fromArray,$e.prototype._setValue_fromArray_setNeedsUpdate,$e.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Wv=new Float32Array(1);var df=new Be,mo=class{constructor(t,e,n=0,s=1/0){this.ray=new zs(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new na,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):xe("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return df.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(df),this}intersectObject(t,e=!0,n=[]){return eu(t,this,n,e),n.sort(ff),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)eu(t[s],this,n,e);return n.sort(ff),n}};function ff(i,t){return i.distance-t.distance}function eu(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,l=r.length;a<l;a++)eu(r[a],t,e,!0)}}var ha=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Ae(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(Ae(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var nu=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};var go=class extends wi{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function Ou(i,t,e,n){let s=Og(n);switch(e){case Mu:return i*t;case lc:return i*t/s.components*s.byteLength;case cc:return i*t/s.components*s.byteLength;case Js:return i*t*2/s.components*s.byteLength;case hc:return i*t*2/s.components*s.byteLength;case Su:return i*t*3/s.components*s.byteLength;case Ci:return i*t*4/s.components*s.byteLength;case uc:return i*t*4/s.components*s.byteLength;case yo:case vo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Mo:case So:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case fc:case mc:return Math.max(i,16)*Math.max(t,8)/4;case dc:case pc:return Math.max(i,8)*Math.max(t,8)/2;case gc:case xc:case yc:case vc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case _c:case bo:case Mc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Sc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case bc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Ec:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case wc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Tc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Ac:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Rc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Cc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Pc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Ic:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Lc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Nc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Dc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Uc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Oc:case Fc:case Bc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case kc:case zc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Eo:case Hc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Og(i){switch(i){case Yn:case xu:return{byteLength:1,components:1};case pa:case _u:case Ri:return{byteLength:2,components:1};case ac:case oc:return{byteLength:2,components:4};case Ai:case rc:case _i:return{byteLength:4,components:1};case yu:case vu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:tc}}));typeof window<"u"&&(window.__THREE__?he("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=tc);function bp(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Fg(i){let t=new WeakMap;function e(l,h){let u=l.array,f=l.usage,p=u.byteLength,m=i.createBuffer();i.bindBuffer(h,m),i.bufferData(h,u,f),l.onUploadCallback();let d;if(u instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)d=i.HALF_FLOAT;else if(u instanceof Uint16Array)l.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)d=i.SHORT;else if(u instanceof Uint32Array)d=i.UNSIGNED_INT;else if(u instanceof Int32Array)d=i.INT;else if(u instanceof Int8Array)d=i.BYTE;else if(u instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:m,type:d,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:p}}function n(l,h,u){let f=h.array,p=h.updateRanges;if(i.bindBuffer(u,l),p.length===0)i.bufferSubData(u,0,f);else{p.sort((d,y)=>d.start-y.start);let m=0;for(let d=1;d<p.length;d++){let y=p[m],T=p[d];T.start<=y.start+y.count+1?y.count=Math.max(y.count,T.start+T.count-y.start):(++m,p[m]=T)}p.length=m+1;for(let d=0,y=p.length;d<y;d++){let T=p[d];i.bufferSubData(u,T.start*f.BYTES_PER_ELEMENT,f,T.start,T.count)}h.clearUpdateRanges()}h.onUploadCallback()}function s(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function r(l){l.isInterleavedBufferAttribute&&(l=l.data);let h=t.get(l);h&&(i.deleteBuffer(h.buffer),t.delete(l))}function a(l,h){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=t.get(l);(!f||f.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=t.get(l);if(u===void 0)t.set(l,e(l,h));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,l,h),u.version=l.version}}return{get:s,remove:r,update:a}}var Bg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,kg=`#ifdef USE_ALPHAHASH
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
#endif`,zg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Hg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Gg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Vg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Wg=`#ifdef USE_AOMAP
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
#endif`,Xg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,qg=`#ifdef USE_BATCHING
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
#endif`,Yg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Zg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Jg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,$g=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Kg=`#ifdef USE_IRIDESCENCE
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
#endif`,jg=`#ifdef USE_BUMPMAP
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
#endif`,Qg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,t0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,e0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,n0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,i0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,s0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,r0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,a0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,o0=`#define PI 3.141592653589793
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
} // validated`,l0=`vec3 transformedNormal = objectNormal;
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
#endif`,c0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,h0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,u0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,d0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,f0="gl_FragColor = linearToOutputTexel( gl_FragColor );",p0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,m0=`#ifdef USE_ENVMAP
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
#endif`,g0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,x0=`#ifdef USE_ENVMAP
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
#endif`,_0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,y0=`#ifdef USE_ENVMAP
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
#endif`,v0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,M0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,S0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,b0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,E0=`#ifdef USE_GRADIENTMAP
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
}`,w0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,T0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,A0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,R0=`uniform bool receiveShadow;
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#endif
#include <lightprobes_pars_fragment>`,C0=`#ifdef USE_ENVMAP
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
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,P0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,I0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,L0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,N0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,D0=`PhysicalMaterial material;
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
#endif`,U0=`uniform sampler2D dfgLUT;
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
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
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
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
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
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,O0=`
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
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,F0=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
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
#endif`,B0=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,k0=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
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
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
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
#endif`,z0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,H0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,G0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,V0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,W0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,X0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,q0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Y0=`#if defined( USE_POINTS_UV )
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
#endif`,Z0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,J0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,$0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,K0=`#if defined( USE_MORPHCOLORS )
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
#endif`,j0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Q0=`#ifdef USE_MORPHTARGETS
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
#endif`,tx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ex=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,nx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ix=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,sx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,rx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,ax=`#ifdef USE_NORMALMAP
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
#endif`,ox=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,lx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,cx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,hx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ux=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,dx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,fx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,px=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,mx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,gx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,xx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,_x=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,yx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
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
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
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
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,vx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Mx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Sx=`float getShadowMask() {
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
}`,bx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ex=`#ifdef USE_SKINNING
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
#endif`,wx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Tx=`#ifdef USE_SKINNING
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
#endif`,Ax=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Rx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Cx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Px=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ix=`#ifdef USE_TRANSMISSION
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
#endif`,Lx=`#ifdef USE_TRANSMISSION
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
#endif`,Nx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Dx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ux=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ox=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Fx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Bx=`uniform sampler2D t2D;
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
}`,kx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,zx=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Hx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Gx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Vx=`#include <common>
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
}`,Wx=`#if DEPTH_PACKING == 3200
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
}`,Xx=`#define DISTANCE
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
}`,qx=`#define DISTANCE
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
}`,Yx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Zx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Jx=`uniform float scale;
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
}`,$x=`uniform vec3 diffuse;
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
}`,Kx=`#include <common>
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
}`,jx=`uniform vec3 diffuse;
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
}`,Qx=`#define LAMBERT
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
}`,t_=`#define LAMBERT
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
}`,e_=`#define MATCAP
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
}`,n_=`#define MATCAP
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
}`,i_=`#define NORMAL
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
}`,s_=`#define NORMAL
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
}`,r_=`#define PHONG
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
}`,a_=`#define PHONG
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
}`,o_=`#define STANDARD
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
}`,l_=`#define STANDARD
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
}`,c_=`#define TOON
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
}`,h_=`#define TOON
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
}`,u_=`uniform float size;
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
}`,d_=`uniform vec3 diffuse;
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
}`,f_=`#include <common>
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
}`,p_=`uniform vec3 color;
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
}`,m_=`uniform float rotation;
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
}`,g_=`uniform vec3 diffuse;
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
}`,Re={alphahash_fragment:Bg,alphahash_pars_fragment:kg,alphamap_fragment:zg,alphamap_pars_fragment:Hg,alphatest_fragment:Gg,alphatest_pars_fragment:Vg,aomap_fragment:Wg,aomap_pars_fragment:Xg,batching_pars_vertex:qg,batching_vertex:Yg,begin_vertex:Zg,beginnormal_vertex:Jg,bsdfs:$g,iridescence_fragment:Kg,bumpmap_pars_fragment:jg,clipping_planes_fragment:Qg,clipping_planes_pars_fragment:t0,clipping_planes_pars_vertex:e0,clipping_planes_vertex:n0,color_fragment:i0,color_pars_fragment:s0,color_pars_vertex:r0,color_vertex:a0,common:o0,defaultnormal_vertex:l0,displacementmap_pars_vertex:c0,displacementmap_vertex:h0,emissivemap_fragment:u0,emissivemap_pars_fragment:d0,colorspace_fragment:f0,colorspace_pars_fragment:p0,envmap_fragment:m0,envmap_common_pars_fragment:g0,envmap_pars_fragment:x0,envmap_pars_vertex:_0,envmap_physical_pars_fragment:C0,envmap_vertex:y0,fog_vertex:v0,fog_pars_vertex:M0,fog_fragment:S0,fog_pars_fragment:b0,gradientmap_pars_fragment:E0,lightmap_pars_fragment:w0,lights_lambert_fragment:T0,lights_lambert_pars_fragment:A0,lights_pars_begin:R0,lights_toon_fragment:P0,lights_toon_pars_fragment:I0,lights_phong_fragment:L0,lights_phong_pars_fragment:N0,lights_physical_fragment:D0,lights_physical_pars_fragment:U0,lights_fragment_begin:O0,lights_fragment_maps:F0,lights_fragment_end:B0,lightprobes_pars_fragment:k0,logdepthbuf_fragment:z0,logdepthbuf_pars_fragment:H0,logdepthbuf_pars_vertex:G0,logdepthbuf_vertex:V0,map_fragment:W0,map_pars_fragment:X0,map_particle_fragment:q0,map_particle_pars_fragment:Y0,metalnessmap_fragment:Z0,metalnessmap_pars_fragment:J0,morphinstance_vertex:$0,morphcolor_vertex:K0,morphnormal_vertex:j0,morphtarget_pars_vertex:Q0,morphtarget_vertex:tx,normal_fragment_begin:ex,normal_fragment_maps:nx,normal_pars_fragment:ix,normal_pars_vertex:sx,normal_vertex:rx,normalmap_pars_fragment:ax,clearcoat_normal_fragment_begin:ox,clearcoat_normal_fragment_maps:lx,clearcoat_pars_fragment:cx,iridescence_pars_fragment:hx,opaque_fragment:ux,packing:dx,premultiplied_alpha_fragment:fx,project_vertex:px,dithering_fragment:mx,dithering_pars_fragment:gx,roughnessmap_fragment:xx,roughnessmap_pars_fragment:_x,shadowmap_pars_fragment:yx,shadowmap_pars_vertex:vx,shadowmap_vertex:Mx,shadowmask_pars_fragment:Sx,skinbase_vertex:bx,skinning_pars_vertex:Ex,skinning_vertex:wx,skinnormal_vertex:Tx,specularmap_fragment:Ax,specularmap_pars_fragment:Rx,tonemapping_fragment:Cx,tonemapping_pars_fragment:Px,transmission_fragment:Ix,transmission_pars_fragment:Lx,uv_pars_fragment:Nx,uv_pars_vertex:Dx,uv_vertex:Ux,worldpos_vertex:Ox,background_vert:Fx,background_frag:Bx,backgroundCube_vert:kx,backgroundCube_frag:zx,cube_vert:Hx,cube_frag:Gx,depth_vert:Vx,depth_frag:Wx,distance_vert:Xx,distance_frag:qx,equirect_vert:Yx,equirect_frag:Zx,linedashed_vert:Jx,linedashed_frag:$x,meshbasic_vert:Kx,meshbasic_frag:jx,meshlambert_vert:Qx,meshlambert_frag:t_,meshmatcap_vert:e_,meshmatcap_frag:n_,meshnormal_vert:i_,meshnormal_frag:s_,meshphong_vert:r_,meshphong_frag:a_,meshphysical_vert:o_,meshphysical_frag:l_,meshtoon_vert:c_,meshtoon_frag:h_,points_vert:u_,points_frag:d_,shadow_vert:f_,shadow_frag:p_,sprite_vert:m_,sprite_frag:g_},Wt={common:{diffuse:{value:new ve(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Me},alphaMap:{value:null},alphaMapTransform:{value:new Me},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Me}},envmap:{envMap:{value:null},envMapRotation:{value:new Me},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Me}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Me}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Me},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Me},normalScale:{value:new jt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Me},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Me}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Me}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Me}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ve(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new ve(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Me},alphaTest:{value:0},uvTransform:{value:new Me}},sprite:{diffuse:{value:new ve(16777215)},opacity:{value:1},center:{value:new jt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Me},alphaMap:{value:null},alphaMapTransform:{value:new Me},alphaTest:{value:0}}},Wi={basic:{uniforms:Un([Wt.common,Wt.specularmap,Wt.envmap,Wt.aomap,Wt.lightmap,Wt.fog]),vertexShader:Re.meshbasic_vert,fragmentShader:Re.meshbasic_frag},lambert:{uniforms:Un([Wt.common,Wt.specularmap,Wt.envmap,Wt.aomap,Wt.lightmap,Wt.emissivemap,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,Wt.fog,Wt.lights,{emissive:{value:new ve(0)},envMapIntensity:{value:1}}]),vertexShader:Re.meshlambert_vert,fragmentShader:Re.meshlambert_frag},phong:{uniforms:Un([Wt.common,Wt.specularmap,Wt.envmap,Wt.aomap,Wt.lightmap,Wt.emissivemap,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,Wt.fog,Wt.lights,{emissive:{value:new ve(0)},specular:{value:new ve(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Re.meshphong_vert,fragmentShader:Re.meshphong_frag},standard:{uniforms:Un([Wt.common,Wt.envmap,Wt.aomap,Wt.lightmap,Wt.emissivemap,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,Wt.roughnessmap,Wt.metalnessmap,Wt.fog,Wt.lights,{emissive:{value:new ve(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Re.meshphysical_vert,fragmentShader:Re.meshphysical_frag},toon:{uniforms:Un([Wt.common,Wt.aomap,Wt.lightmap,Wt.emissivemap,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,Wt.gradientmap,Wt.fog,Wt.lights,{emissive:{value:new ve(0)}}]),vertexShader:Re.meshtoon_vert,fragmentShader:Re.meshtoon_frag},matcap:{uniforms:Un([Wt.common,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,Wt.fog,{matcap:{value:null}}]),vertexShader:Re.meshmatcap_vert,fragmentShader:Re.meshmatcap_frag},points:{uniforms:Un([Wt.points,Wt.fog]),vertexShader:Re.points_vert,fragmentShader:Re.points_frag},dashed:{uniforms:Un([Wt.common,Wt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Re.linedashed_vert,fragmentShader:Re.linedashed_frag},depth:{uniforms:Un([Wt.common,Wt.displacementmap]),vertexShader:Re.depth_vert,fragmentShader:Re.depth_frag},normal:{uniforms:Un([Wt.common,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,{opacity:{value:1}}]),vertexShader:Re.meshnormal_vert,fragmentShader:Re.meshnormal_frag},sprite:{uniforms:Un([Wt.sprite,Wt.fog]),vertexShader:Re.sprite_vert,fragmentShader:Re.sprite_frag},background:{uniforms:{uvTransform:{value:new Me},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Re.background_vert,fragmentShader:Re.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Me}},vertexShader:Re.backgroundCube_vert,fragmentShader:Re.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Re.cube_vert,fragmentShader:Re.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Re.equirect_vert,fragmentShader:Re.equirect_frag},distance:{uniforms:Un([Wt.common,Wt.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Re.distance_vert,fragmentShader:Re.distance_frag},shadow:{uniforms:Un([Wt.lights,Wt.fog,{color:{value:new ve(0)},opacity:{value:1}}]),vertexShader:Re.shadow_vert,fragmentShader:Re.shadow_frag}};Wi.physical={uniforms:Un([Wi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Me},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Me},clearcoatNormalScale:{value:new jt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Me},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Me},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Me},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Me},sheen:{value:0},sheenColor:{value:new ve(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Me},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Me},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Me},transmissionSamplerSize:{value:new jt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Me},attenuationDistance:{value:0},attenuationColor:{value:new ve(0)},specularColor:{value:new ve(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Me},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Me},anisotropyVector:{value:new jt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Me}}]),vertexShader:Re.meshphysical_vert,fragmentShader:Re.meshphysical_frag};var Vc={r:0,b:0,g:0},x_=new Be,Ep=new Me;Ep.set(-1,0,0,0,1,0,0,0,1);function __(i,t,e,n,s,r){let a=new ve(0),l=s===!0?0:1,h,u,f=null,p=0,m=null;function d(R){let O=R.isScene===!0?R.background:null;if(O&&O.isTexture){let C=R.backgroundBlurriness>0;O=t.get(O,C)}return O}function y(R){let O=!1,C=d(R);C===null?_(a,l):C&&C.isColor&&(_(C,1),O=!0);let z=i.xr.getEnvironmentBlendMode();z==="additive"?e.buffers.color.setClear(0,0,0,1,r):z==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||O)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function T(R,O){let C=d(O);C&&C.isCubeTexture?(u===void 0&&(u=new ae(new Ti(1,1,1),new xi({name:"BackgroundCubeMaterial",uniforms:yr(Wi.backgroundCube.uniforms),vertexShader:Wi.backgroundCube.vertexShader,fragmentShader:Wi.backgroundCube.fragmentShader,side:An,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(z,N,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(u)),u.material.uniforms.envMap.value=C,u.material.uniforms.backgroundBlurriness.value=O.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=O.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(x_.makeRotationFromEuler(O.backgroundRotation)).transpose(),C.isRenderTargetTexture===!1&&u.material.uniforms.backgroundRotation.value.premultiply(Ep),u.material.toneMapped=De.getTransfer(C.colorSpace)!==ze,(f!==C||p!==C.version||m!==i.toneMapping)&&(u.material.needsUpdate=!0,f=C,p=C.version,m=i.toneMapping),u.layers.enableAll(),R.unshift(u,u.geometry,u.material,0,0,null)):C&&C.isTexture&&(h===void 0&&(h=new ae(new hs(2,2),new xi({name:"BackgroundMaterial",uniforms:yr(Wi.background.uniforms),vertexShader:Wi.background.vertexShader,fragmentShader:Wi.background.fragmentShader,side:Zs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(h)),h.material.uniforms.t2D.value=C,h.material.uniforms.backgroundIntensity.value=O.backgroundIntensity,h.material.toneMapped=De.getTransfer(C.colorSpace)!==ze,C.matrixAutoUpdate===!0&&C.updateMatrix(),h.material.uniforms.uvTransform.value.copy(C.matrix),(f!==C||p!==C.version||m!==i.toneMapping)&&(h.material.needsUpdate=!0,f=C,p=C.version,m=i.toneMapping),h.layers.enableAll(),R.unshift(h,h.geometry,h.material,0,0,null))}function _(R,O){R.getRGB(Vc,Nu(i)),e.buffers.color.setClear(Vc.r,Vc.g,Vc.b,O,r)}function x(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0)}return{getClearColor:function(){return a},setClearColor:function(R,O=1){a.set(R),l=O,_(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(R){l=R,_(a,l)},render:y,addToRenderList:T,dispose:x}}function y_(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=m(null),r=s,a=!1;function l($,tt,ct,q,ht){let dt=!1,at=p($,q,ct,tt);r!==at&&(r=at,u(r.object)),dt=d($,q,ct,ht),dt&&y($,q,ct,ht),ht!==null&&t.update(ht,i.ELEMENT_ARRAY_BUFFER),(dt||a)&&(a=!1,C($,tt,ct,q),ht!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(ht).buffer))}function h(){return i.createVertexArray()}function u($){return i.bindVertexArray($)}function f($){return i.deleteVertexArray($)}function p($,tt,ct,q){let ht=q.wireframe===!0,dt=n[tt.id];dt===void 0&&(dt={},n[tt.id]=dt);let at=$.isInstancedMesh===!0?$.id:0,St=dt[at];St===void 0&&(St={},dt[at]=St);let ut=St[ct.id];ut===void 0&&(ut={},St[ct.id]=ut);let vt=ut[ht];return vt===void 0&&(vt=m(h()),ut[ht]=vt),vt}function m($){let tt=[],ct=[],q=[];for(let ht=0;ht<e;ht++)tt[ht]=0,ct[ht]=0,q[ht]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:tt,enabledAttributes:ct,attributeDivisors:q,object:$,attributes:{},index:null}}function d($,tt,ct,q){let ht=r.attributes,dt=tt.attributes,at=0,St=ct.getAttributes();for(let ut in St)if(St[ut].location>=0){let Mt=ht[ut],ne=dt[ut];if(ne===void 0&&(ut==="instanceMatrix"&&$.instanceMatrix&&(ne=$.instanceMatrix),ut==="instanceColor"&&$.instanceColor&&(ne=$.instanceColor)),Mt===void 0||Mt.attribute!==ne||ne&&Mt.data!==ne.data)return!0;at++}return r.attributesNum!==at||r.index!==q}function y($,tt,ct,q){let ht={},dt=tt.attributes,at=0,St=ct.getAttributes();for(let ut in St)if(St[ut].location>=0){let Mt=dt[ut];Mt===void 0&&(ut==="instanceMatrix"&&$.instanceMatrix&&(Mt=$.instanceMatrix),ut==="instanceColor"&&$.instanceColor&&(Mt=$.instanceColor));let ne={};ne.attribute=Mt,Mt&&Mt.data&&(ne.data=Mt.data),ht[ut]=ne,at++}r.attributes=ht,r.attributesNum=at,r.index=q}function T(){let $=r.newAttributes;for(let tt=0,ct=$.length;tt<ct;tt++)$[tt]=0}function _($){x($,0)}function x($,tt){let ct=r.newAttributes,q=r.enabledAttributes,ht=r.attributeDivisors;ct[$]=1,q[$]===0&&(i.enableVertexAttribArray($),q[$]=1),ht[$]!==tt&&(i.vertexAttribDivisor($,tt),ht[$]=tt)}function R(){let $=r.newAttributes,tt=r.enabledAttributes;for(let ct=0,q=tt.length;ct<q;ct++)tt[ct]!==$[ct]&&(i.disableVertexAttribArray(ct),tt[ct]=0)}function O($,tt,ct,q,ht,dt,at){at===!0?i.vertexAttribIPointer($,tt,ct,ht,dt):i.vertexAttribPointer($,tt,ct,q,ht,dt)}function C($,tt,ct,q){T();let ht=q.attributes,dt=ct.getAttributes(),at=tt.defaultAttributeValues;for(let St in dt){let ut=dt[St];if(ut.location>=0){let vt=ht[St];if(vt===void 0&&(St==="instanceMatrix"&&$.instanceMatrix&&(vt=$.instanceMatrix),St==="instanceColor"&&$.instanceColor&&(vt=$.instanceColor)),vt!==void 0){let Mt=vt.normalized,ne=vt.itemSize,_e=t.get(vt);if(_e===void 0)continue;let xt=_e.buffer,Gt=_e.type,Qt=_e.bytesPerElement,Ft=Gt===i.INT||Gt===i.UNSIGNED_INT||vt.gpuType===rc;if(vt.isInterleavedBufferAttribute){let At=vt.data,pe=At.isInterleavedBuffer===!0?At.stride:At.itemSize,ln=vt.offset;if(At.isInstancedInterleavedBuffer||At.isInstancedBufferAttribute){for(let Zt=0;Zt<ut.locationSize;Zt++)x(ut.location+Zt,At.meshPerAttribute);$.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=At.meshPerAttribute*At.count)}else for(let Zt=0;Zt<ut.locationSize;Zt++)_(ut.location+Zt);i.bindBuffer(i.ARRAY_BUFFER,xt);for(let Zt=0;Zt<ut.locationSize;Zt++)O(ut.location+Zt,ne/ut.locationSize,Gt,Mt,pe*Qt,(ln+ne/ut.locationSize*Zt)*Qt,Ft)}else{if(vt.isInstancedBufferAttribute){for(let At=0;At<ut.locationSize;At++)x(ut.location+At,vt.meshPerAttribute);$.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=vt.meshPerAttribute*vt.count)}else for(let At=0;At<ut.locationSize;At++)_(ut.location+At);i.bindBuffer(i.ARRAY_BUFFER,xt);for(let At=0;At<ut.locationSize;At++)O(ut.location+At,ne/ut.locationSize,Gt,Mt,ne*Qt,ne/ut.locationSize*At*Qt,Ft)}}else if(at!==void 0){let Mt=at[St];if(Mt!==void 0)switch(Mt.length){case 2:i.vertexAttrib2fv(ut.location,Mt);break;case 3:i.vertexAttrib3fv(ut.location,Mt);break;case 4:i.vertexAttrib4fv(ut.location,Mt);break;default:i.vertexAttrib1fv(ut.location,Mt)}}}}R()}function z(){Q();for(let $ in n){let tt=n[$];for(let ct in tt){let q=tt[ct];for(let ht in q){let dt=q[ht];for(let at in dt)f(dt[at].object),delete dt[at];delete q[ht]}}delete n[$]}}function N($){if(n[$.id]===void 0)return;let tt=n[$.id];for(let ct in tt){let q=tt[ct];for(let ht in q){let dt=q[ht];for(let at in dt)f(dt[at].object),delete dt[at];delete q[ht]}}delete n[$.id]}function v($){for(let tt in n){let ct=n[tt];for(let q in ct){let ht=ct[q];if(ht[$.id]===void 0)continue;let dt=ht[$.id];for(let at in dt)f(dt[at].object),delete dt[at];delete ht[$.id]}}}function A($){for(let tt in n){let ct=n[tt],q=$.isInstancedMesh===!0?$.id:0,ht=ct[q];if(ht!==void 0){for(let dt in ht){let at=ht[dt];for(let St in at)f(at[St].object),delete at[St];delete ht[dt]}delete ct[q],Object.keys(ct).length===0&&delete n[tt]}}}function Q(){X(),a=!0,r!==s&&(r=s,u(r.object))}function X(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:Q,resetDefaultState:X,dispose:z,releaseStatesOfGeometry:N,releaseStatesOfObject:A,releaseStatesOfProgram:v,initAttributes:T,enableAttribute:_,disableUnusedAttributes:R}}function v_(i,t,e){let n;function s(h){n=h}function r(h,u){i.drawArrays(n,h,u),e.update(u,n,1)}function a(h,u,f){f!==0&&(i.drawArraysInstanced(n,h,u,f),e.update(u,n,f))}function l(h,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,h,0,u,0,f);let m=0;for(let d=0;d<f;d++)m+=u[d];e.update(m,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=l}function M_(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let v=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(v){return!(v!==Ci&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(v){let A=v===Ri&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==Yn&&v!==_i&&!A&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function h(v){if(v==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=e.precision!==void 0?e.precision:"highp",f=h(u);f!==u&&(he("WebGLRenderer:",u,"not supported, using",f,"instead."),u=f);let p=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),m=e.logarithmicDepthBuffer===!0&&p===!1;e.reversedDepthBuffer===!0&&p===!1&&he("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&p===!0&&he("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),T=i.getParameter(i.MAX_TEXTURE_SIZE),_=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),x=i.getParameter(i.MAX_VERTEX_ATTRIBS),R=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),O=i.getParameter(i.MAX_VARYING_VECTORS),C=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),z=i.getParameter(i.MAX_SAMPLES),N=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:h,textureFormatReadable:a,textureTypeReadable:l,precision:u,logarithmicDepthBuffer:m,reversedDepthBuffer:p,maxTextures:d,maxVertexTextures:y,maxTextureSize:T,maxCubemapSize:_,maxAttributes:x,maxVertexUniforms:R,maxVaryings:O,maxFragmentUniforms:C,maxSamples:z,samples:N}}function S_(i){let t=this,e=null,n=0,s=!1,r=!1,a=new ti,l=new Me,h={value:null,needsUpdate:!1};this.uniform=h,this.numPlanes=0,this.numIntersection=0,this.init=function(p,m){let d=p.length!==0||m||n!==0||s;return s=m,n=p.length,d},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(p,m){e=f(p,m,0)},this.setState=function(p,m,d){let y=p.clippingPlanes,T=p.clipIntersection,_=p.clipShadows,x=i.get(p);if(!s||y===null||y.length===0||r&&!_)r?f(null):u();else{let R=r?0:n,O=R*4,C=x.clippingState||null;h.value=C,C=f(y,m,O,d);for(let z=0;z!==O;++z)C[z]=e[z];x.clippingState=C,this.numIntersection=T?this.numPlanes:0,this.numPlanes+=R}};function u(){h.value!==e&&(h.value=e,h.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function f(p,m,d,y){let T=p!==null?p.length:0,_=null;if(T!==0){if(_=h.value,y!==!0||_===null){let x=d+T*4,R=m.matrixWorldInverse;l.getNormalMatrix(R),(_===null||_.length<x)&&(_=new Float32Array(x));for(let O=0,C=d;O!==T;++O,C+=4)a.copy(p[O]).applyMatrix4(R,l),a.normal.toArray(_,C),_[C+3]=a.constant}h.value=_,h.needsUpdate=!0}return t.numPlanes=T,t.numIntersection=0,_}}var Ao=class extends ii{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new ro(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ti(5,5,5),r=new xi({name:"CubemapFromEquirect",uniforms:yr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:An,blending:mr});r.uniforms.tEquirect.value=e;let a=new ae(s,r),l=e.minFilter;return e.minFilter===ds&&(e.minFilter=zn),new ca(1,10,this).update(t,a),e.minFilter=l,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},np=256,b_=3,E_=20,wp=256,Tp=16,w_=3,T_=new W,A_=new ve,xa=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new ca(1,10,null),this._boxMesh=new ae(new Ti(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:l=T_}=r,h=this._renderer;this._setSize(a);let u=this._allocateTarget(),f=this._getSourceTarget(!0);e>0&&(f.texture.mipmapsAutoUpdate=!1);let p=h.autoClear,m=h.autoClearColor,d=h.autoClearDepth,y=h.autoClearStencil,T=t.background;h.autoClear=!0,h.autoClearColor=!0,h.autoClearDepth=!0,h.autoClearStencil=!0,T===null&&(t.background=h.getClearColor(A_));let _=new ca(n,s,f);return _.position.copy(l),_.update(h,t),h.autoClear=p,h.autoClearColor=m,h.autoClearDepth=d,h.autoClearStencil=y,t.background=T,e>0&&(f.texture.mipmapsAutoUpdate=!0,this._blur(u,e)),this._applyPMREM(u),u}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=rp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=sp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(np,Cu(t))}_fromTexture(t,e){t.mapping===xr||t.mapping===fa?this._setSize(t.image.length===0?np:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=ip(t,!1,!1),n=Math.log2(t)-b_;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=ip(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===xr||t.mapping===fa?(this._cubemapMaterial===null&&(this._cubemapMaterial=rp()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=sp()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=R_(),this._integrationMaterial=C_());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Tp);for(let a=0;a<=n;a++){let l=i.lodToRoughness(a,n);if(a>n-w_)r.roughness.value=l,this._renderCube(t,a,this._integrationMaterial);else{let h=l>0?Math.log2(e)+.5*Math.log2(6/(wp*Math.pow(l,4)))+.5:0;s.roughness.value=l,s.lodBias.value=h,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=P_());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function ip(i,t,e){return new Ao(i,{minFilter:ds,generateMipmaps:t,type:Ri,colorSpace:$a,depthBuffer:e})}function Ro(i,t,e){return new xi({name:i,uniforms:t,vertexShader:Re.cube_vert,fragmentShader:e,side:An,blending:mr,depthTest:!1,depthWrite:!1})}function R_(){return Ro("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${wp}u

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
	`)}function C_(){return Ro("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Tp}},`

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
	`)}function P_(){return Ro("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${E_}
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
	`)}function sp(){return Ro("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function rp(){return Ro("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function I_(i){let t=new WeakMap,e=new WeakMap,n=null;function s(m,d=!1){return m==null?null:d?a(m):r(m)}function r(m){if(m&&m.isTexture){let d=m.mapping;if(d===nc||d===ic)if(t.has(m)){let y=t.get(m).texture;return l(y,m.mapping)}else{let y=m.image;if(y&&y.height>0){let T=new Ao(y.height);return T.fromEquirectangularTexture(i,m),t.set(m,T),m.addEventListener("dispose",u),l(T.texture,m.mapping)}else return null}}return m}function a(m){if(m&&m.isTexture&&m.isPMREMTexture!==!0){let d=m.mapping,y=d===nc||d===ic,T=d===xr||d===fa;if(y||T){let _=e.get(m),x=_!==void 0?_.texture.pmremVersion:0;if(m.isRenderTargetTexture&&m.pmremVersion!==x)return n===null&&(n=new xa(i)),_=y?n.fromEquirectangular(m,_):n.fromCubemap(m,_),_.texture.pmremVersion=m.pmremVersion,e.set(m,_),_.texture;if(_!==void 0)return _.texture;{let R=m.image;return y&&R&&R.height>0||T&&R&&h(R)?(n===null&&(n=new xa(i)),_=y?n.fromEquirectangular(m):n.fromCubemap(m),_.texture.pmremVersion=m.pmremVersion,e.set(m,_),m.addEventListener("dispose",f),_.texture):null}}}return m}function l(m,d){return d===nc?m.mapping=xr:d===ic&&(m.mapping=fa),m}function h(m){let d=0,y=6;for(let T=0;T<y;T++)m[T]!==void 0&&d++;return d===y}function u(m){let d=m.target;d.removeEventListener("dispose",u);let y=t.get(d);y!==void 0&&(t.delete(d),y.dispose())}function f(m){let d=m.target;d.removeEventListener("dispose",f);let y=e.get(d);y!==void 0&&(e.delete(d),y.dispose())}function p(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:p}}function L_(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Wa("WebGLRenderer: "+n+" extension not supported."),s}}}function N_(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(y=>delete s[y]);function l(y){h(y.target)}function h(y){y.index!==null&&t.remove(y.index);for(let _ in y.attributes)t.remove(y.attributes[_]);y.removeEventListener("dispose",l),delete s[y.id],a.unregister(y);let T=r.get(y);T&&(t.remove(T),r.delete(y)),n.releaseStatesOfGeometry(y),y.isInstancedBufferGeometry===!0&&delete y._maxInstanceCount,e.memory.geometries--}function u(y,T){return s[T.id]!==void 0||(T.addEventListener("dispose",l),s[T.id]=new WeakRef(T),a.register(T,T.id,T),e.memory.geometries++),T}function f(y){let T=y.attributes;for(let _ in T)t.update(T[_],i.ARRAY_BUFFER)}function p(y){let T=y.index,_=y.attributes.position,x=0;if(_===void 0)return;let R=T!==null?T.array.length:_.array.length/3-1,O=_.count>=65535?eo:to,C=new O(Math.ceil(R/3)*6,1),z=C.array;if(T!==null){let v=T.array;x=T.version;for(let A=0,Q=0;A<R;A+=3){let X=v[A+0],$=v[A+1],tt=v[A+2];z[Q++]=X,z[Q++]=$,z[Q++]=$,z[Q++]=tt,z[Q++]=tt,z[Q++]=X}}else{x=_.version;for(let v=0,A=0;v<R;v+=3){let Q=v+0,X=v+1,$=v+2;z[A++]=Q,z[A++]=X,z[A++]=X,z[A++]=$,z[A++]=$,z[A++]=Q}}C.version=x;let N=r.get(y);N&&t.remove(N),r.set(y,C)}function m(y){let T=r.get(y);if(T){let _=y.index;_!==null&&T.version<_.version&&p(y)}else p(y);return r.get(y)}function d(){for(let y in s){let T=s[y].deref();T!==void 0&&h(T)}}return{get:u,update:f,getWireframeAttribute:m,dispose:d}}function D_(i,t,e){let n;function s(p){n=p}let r,a;function l(p){r=p.type,a=p.bytesPerElement}function h(p,m){i.drawElements(n,m,r,p*a),e.update(m,n,1)}function u(p,m,d){d!==0&&(i.drawElementsInstanced(n,m,r,p*a,d),e.update(m,n,d))}function f(p,m,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,r,p,0,d);let T=0;for(let _=0;_<d;_++)T+=m[_];e.update(T,n,1)}this.setMode=s,this.setIndex=l,this.render=h,this.renderInstances=u,this.renderMultiDraw=f}function U_(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,l){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=l*(r/3);break;case i.LINES:e.lines+=l*(r/2);break;case i.LINE_STRIP:e.lines+=l*(r-1);break;case i.LINE_LOOP:e.lines+=l*r;break;case i.POINTS:e.points+=l*r;break;default:xe("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function O_(i,t,e){let n=new WeakMap,s=new tn;function r(a,l,h){let u=a.morphTargetInfluences,f=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,p=f!==void 0?f.length:0,m=n.get(l);if(m===void 0||m.count!==p){let Q=function(){v.dispose(),n.delete(l),l.removeEventListener("dispose",Q)};m!==void 0&&m.texture.dispose();let d=l.morphAttributes.position!==void 0,y=l.morphAttributes.normal!==void 0,T=l.morphAttributes.color!==void 0,_=l.morphAttributes.position||[],x=l.morphAttributes.normal||[],R=l.morphAttributes.color||[],O=0;d===!0&&(O=1),y===!0&&(O=2),T===!0&&(O=3);let C=l.attributes.position.count*O,z=1;C>t.maxTextureSize&&(z=Math.ceil(C/t.maxTextureSize),C=t.maxTextureSize);let N=new Float32Array(C*z*4*p),v=new Qa(N,C,z,p);v.type=_i,v.needsUpdate=!0;let A=O*4;for(let X=0;X<p;X++){let $=_[X],tt=x[X],ct=R[X],q=C*z*4*X;for(let ht=0;ht<$.count;ht++){let dt=ht*A;d===!0&&(s.fromBufferAttribute($,ht),N[q+dt+0]=s.x,N[q+dt+1]=s.y,N[q+dt+2]=s.z,N[q+dt+3]=0),y===!0&&(s.fromBufferAttribute(tt,ht),N[q+dt+4]=s.x,N[q+dt+5]=s.y,N[q+dt+6]=s.z,N[q+dt+7]=0),T===!0&&(s.fromBufferAttribute(ct,ht),N[q+dt+8]=s.x,N[q+dt+9]=s.y,N[q+dt+10]=s.z,N[q+dt+11]=ct.itemSize===4?s.w:1)}}m={count:p,texture:v,size:new jt(C,z)},n.set(l,m),l.addEventListener("dispose",Q)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)h.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let d=0;for(let T=0;T<u.length;T++)d+=u[T];let y=l.morphTargetsRelative?1:1-d;h.getUniforms().setValue(i,"morphTargetBaseInfluence",y),h.getUniforms().setValue(i,"morphTargetInfluences",u)}h.getUniforms().setValue(i,"morphTargetsTexture",m.texture,e),h.getUniforms().setValue(i,"morphTargetsTextureSize",m.size)}return{update:r}}function F_(i,t,e,n,s){let r=new WeakMap;function a(u){let f=s.render.frame,p=u.geometry,m=t.get(u,p);if(r.get(m)!==f&&(t.update(m),r.set(m,f)),u.isInstancedMesh&&(u.hasEventListener("dispose",h)===!1&&u.addEventListener("dispose",h),r.get(u)!==f&&(e.update(u.instanceMatrix,i.ARRAY_BUFFER),u.instanceColor!==null&&e.update(u.instanceColor,i.ARRAY_BUFFER),r.set(u,f))),u.isSkinnedMesh){let d=u.skeleton;r.get(d)!==f&&(d.update(),r.set(d,f))}return m}function l(){r=new WeakMap}function h(u){let f=u.target;f.removeEventListener("dispose",h),n.releaseStatesOfObject(f),e.remove(f.instanceMatrix),f.instanceColor!==null&&e.remove(f.instanceColor)}return{update:a,dispose:l}}var B_={[hu]:"LINEAR_TONE_MAPPING",[uu]:"REINHARD_TONE_MAPPING",[du]:"CINEON_TONE_MAPPING",[xo]:"ACES_FILMIC_TONE_MAPPING",[pu]:"AGX_TONE_MAPPING",[mu]:"NEUTRAL_TONE_MAPPING",[fu]:"CUSTOM_TONE_MAPPING"};function k_(i,t,e,n,s,r){let a=new ii(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,h=null,u=null,f=new Tn;f.setAttribute("position",new Ve([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new Ve([0,2,0,0,2,0],2));let p=new kl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),m=new ae(f,p),d=new po(-1,1,1,-1,0,1),y=null,T=null,_=!1,x,R=null,O=[],C=!1;this.setSize=function(z,N){a.setSize(z,N),l!==null&&l.setSize(z,N),h!==null&&h.setSize(z,N);for(let v=0;v<O.length;v++){let A=O[v];A.setSize&&A.setSize(z,N)}},this.setEffects=function(z){O=z,C=O.length>0&&O[0].isRenderPass===!0;let N=a.width,v=a.height;O.length>0&&l===null&&(l=new ii(N,v,{type:Ri,depthBuffer:!1,stencilBuffer:!1}),h=new ii(N,v,{type:Ri,depthBuffer:!1,stencilBuffer:!1}));let A=s===!0&&O.some(Q=>Q.needsDepthTexture===!0);A!==(a.depthTexture!==null)&&(A===!0&&u===null&&(u=new cs(N,v),r===!0&&(u.format=fs,u.type=_r)),a.dispose(),a.depthTexture=A?u:null,a.resolveDepthBuffer=A,a.storeMultisampledDepthBuffer=A);for(let Q=0;Q<O.length;Q++){let X=O[Q];X.setSize&&X.setSize(N,v),A&&X.needsDepthTexture===!0&&X.setDepthTexture&&X.setDepthTexture(u)}},this.begin=function(z,N){if(_||z.toneMapping===Gi&&O.length===0)return!1;if(R=N,N!==null){let v=N.width,A=N.height;(a.width!==v||a.height!==A)&&this.setSize(v,A)}return C===!1&&z.setRenderTarget(a),x=z.toneMapping,z.toneMapping=Gi,!0},this.hasRenderPass=function(){return C},this.end=function(z,N){z.toneMapping=x,_=!0;let v=a,A=l;for(let Q=0;Q<O.length;Q++){let X=O[Q];X.enabled!==!1&&(X.render(z,A,v,N),X.needsSwap!==!1&&(v=A,A=A===l?h:l))}if(y!==z.outputColorSpace||T!==z.toneMapping){y=z.outputColorSpace,T=z.toneMapping,p.defines={},De.getTransfer(y)===ze&&(p.defines.SRGB_TRANSFER="");let Q=B_[T];Q&&(p.defines[Q]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=v.texture,z.setRenderTarget(R),z.render(m,d),R=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){a.dispose(),l!==null&&l.dispose(),h!==null&&h.dispose(),f.dispose(),p.dispose()}}var Ap=new Hn,Rp=new cs(1,1),Cp=new ao(1),Pp=new Qa,Ip=new Rl,Lp=new ro,ap=[],op=[],lp=new Float32Array(16),cp=new Float32Array(9),hp=new Float32Array(4);function _a(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=ap[s];if(r===void 0&&(r=new Float32Array(s),ap[s]=r),t!==0){n.toArray(r,0);for(let a=1,l=0;a!==t;++a)l+=e,i[a].toArray(r,l)}return r}function Sn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function bn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function qc(i,t){let e=op[t];e===void 0&&(e=new Int32Array(t),op[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function z_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function H_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Sn(e,t))return;i.uniform2fv(this.addr,t),bn(e,t)}}function G_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Sn(e,t))return;i.uniform3fv(this.addr,t),bn(e,t)}}function V_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Sn(e,t))return;i.uniform4fv(this.addr,t),bn(e,t)}}function W_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Sn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),bn(e,t)}else{if(Sn(e,n))return;hp.set(n),i.uniformMatrix2fv(this.addr,!1,hp),bn(e,n)}}function X_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Sn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),bn(e,t)}else{if(Sn(e,n))return;cp.set(n),i.uniformMatrix3fv(this.addr,!1,cp),bn(e,n)}}function q_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Sn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),bn(e,t)}else{if(Sn(e,n))return;lp.set(n),i.uniformMatrix4fv(this.addr,!1,lp),bn(e,n)}}function Y_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Z_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Sn(e,t))return;i.uniform2iv(this.addr,t),bn(e,t)}}function J_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Sn(e,t))return;i.uniform3iv(this.addr,t),bn(e,t)}}function $_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Sn(e,t))return;i.uniform4iv(this.addr,t),bn(e,t)}}function K_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function j_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Sn(e,t))return;i.uniform2uiv(this.addr,t),bn(e,t)}}function Q_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Sn(e,t))return;i.uniform3uiv(this.addr,t),bn(e,t)}}function ty(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Sn(e,t))return;i.uniform4uiv(this.addr,t),bn(e,t)}}function Yc(i){return i.version===0&&(i.compareFunction=wu,i.needsUpdate=!0),i}function ey(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Yc(Rp):r=Ap,e.setTexture2D(t||r,s)}function ny(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Ip,s)}function iy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Yc(Cp):r=Lp,e.setTextureCube(t||r,s)}function sy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Pp,s)}function ry(i){switch(i){case 5126:return z_;case 35664:return H_;case 35665:return G_;case 35666:return V_;case 35674:return W_;case 35675:return X_;case 35676:return q_;case 5124:case 35670:return Y_;case 35667:case 35671:return Z_;case 35668:case 35672:return J_;case 35669:case 35673:return $_;case 5125:return K_;case 36294:return j_;case 36295:return Q_;case 36296:return ty;case 35678:case 36198:case 36298:case 36306:case 35682:return ey;case 35679:case 36299:case 36307:return ny;case 35680:case 36300:case 36308:case 36293:return iy;case 36289:case 36303:case 36311:case 36292:return sy}}function ay(i,t){i.uniform1fv(this.addr,t)}function oy(i,t){let e=_a(t,this.size,2);i.uniform2fv(this.addr,e)}function ly(i,t){let e=_a(t,this.size,3);i.uniform3fv(this.addr,e)}function cy(i,t){let e=_a(t,this.size,4);i.uniform4fv(this.addr,e)}function hy(i,t){let e=_a(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function uy(i,t){let e=_a(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function dy(i,t){let e=_a(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function fy(i,t){i.uniform1iv(this.addr,t)}function py(i,t){i.uniform2iv(this.addr,t)}function my(i,t){i.uniform3iv(this.addr,t)}function gy(i,t){i.uniform4iv(this.addr,t)}function xy(i,t){i.uniform1uiv(this.addr,t)}function _y(i,t){i.uniform2uiv(this.addr,t)}function yy(i,t){i.uniform3uiv(this.addr,t)}function vy(i,t){i.uniform4uiv(this.addr,t)}function My(i,t,e){let n=this.cache,s=t.length,r=qc(e,s);Sn(n,r)||(i.uniform1iv(this.addr,r),bn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Yc(Rp):a=Ap;for(let l=0;l!==s;++l)e.setTexture2D(t[l]||a,r[l])}function Sy(i,t,e){let n=this.cache,s=t.length,r=qc(e,s);Sn(n,r)||(i.uniform1iv(this.addr,r),bn(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Ip,r[a])}function by(i,t,e){let n=this.cache,s=t.length,r=qc(e,s);Sn(n,r)||(i.uniform1iv(this.addr,r),bn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Yc(Cp):a=Lp;for(let l=0;l!==s;++l)e.setTextureCube(t[l]||a,r[l])}function Ey(i,t,e){let n=this.cache,s=t.length,r=qc(e,s);Sn(n,r)||(i.uniform1iv(this.addr,r),bn(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Pp,r[a])}function wy(i){switch(i){case 5126:return ay;case 35664:return oy;case 35665:return ly;case 35666:return cy;case 35674:return hy;case 35675:return uy;case 35676:return dy;case 5124:case 35670:return fy;case 35667:case 35671:return py;case 35668:case 35672:return my;case 35669:case 35673:return gy;case 5125:return xy;case 36294:return _y;case 36295:return yy;case 36296:return vy;case 35678:case 36198:case 36298:case 36306:case 35682:return My;case 35679:case 36299:case 36307:return Sy;case 35680:case 36300:case 36308:case 36293:return by;case 36289:case 36303:case 36311:case 36292:return Ey}}var ku=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=ry(e.type)}},zu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=wy(e.type)}},Hu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let l=s[r];l.setValue(t,e[l.id],n)}}},Fu=/(\w+)(\])?(\[|\.)?/g;function up(i,t){i.seq.push(t),i.map[t.id]=t}function Ty(i,t,e){let n=i.name,s=n.length;for(Fu.lastIndex=0;;){let r=Fu.exec(n),a=Fu.lastIndex,l=r[1],h=r[2]==="]",u=r[3];if(h&&(l=l|0),u===void 0||u==="["&&a+2===s){up(e,u===void 0?new ku(l,i,t):new zu(l,i,t));break}else{let p=e.map[l];p===void 0&&(p=new Hu(l),up(e,p)),e=p}}}var ga=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let l=t.getActiveUniform(e,a),h=t.getUniformLocation(e,l.name);Ty(l,h,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let l=e[r],h=n[l.id];h.needsUpdate!==!1&&l.setValue(t,h.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function dp(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Ay=37297,Ry=0;function Cy(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let l=a+1;n.push(`${l===t?">":" "} ${l}: ${e[a]}`)}return n.join(`
`)}var fp=new Me;function Py(i){De._getMatrix(fp,De.workingColorSpace,i);let t=`mat3( ${fp.elements.map(e=>e.toFixed(4))} )`;switch(De.getTransfer(i)){case Ka:return[t,"LinearTransferOETF"];case ze:return[t,"sRGBTransferOETF"];default:return he("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function pp(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let l=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Cy(i.getShaderSource(t),l)}else return r}function Iy(i,t){let e=Py(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Ly={[hu]:"Linear",[uu]:"Reinhard",[du]:"Cineon",[xo]:"ACESFilmic",[pu]:"AgX",[mu]:"Neutral",[fu]:"Custom"};function Ny(i,t){let e=Ly[t];return e===void 0?(he("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Wc=new W;function Dy(){De.getLuminanceCoefficients(Wc);let i=Wc.x.toFixed(4),t=Wc.y.toFixed(4),e=Wc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Uy(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(To).join(`
`)}function Oy(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Fy(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,l=1;r.type===i.FLOAT_MAT2&&(l=2),r.type===i.FLOAT_MAT3&&(l=3),r.type===i.FLOAT_MAT4&&(l=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:l}}return e}function To(i){return i!==""}function mp(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function gp(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var By=/^[ \t]*#include +<([\w\d./]+)>/gm;function Gu(i){return i.replace(By,ky)}function ky(i,t){let e=Re[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Gu(e)}var zy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function xp(i){return i.replace(zy,Hy)}function Hy(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function _p(i){let t=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var Gy={[pr]:"SHADOWMAP_TYPE_PCF",[ua]:"SHADOWMAP_TYPE_VSM"};function Vy(i){return Gy[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Wy={[fa]:"ENVMAP_MODE_REFRACTION"};function Xy(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Wy[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var qy={[cu]:"ENVMAP_BLENDING_MULTIPLY",[Df]:"ENVMAP_BLENDING_MIX",[Uf]:"ENVMAP_BLENDING_ADD"};function Yy(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":qy[i.combine]||"ENVMAP_BLENDING_NONE"}function Zy(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,l=e.fragmentShader,h=Vy(e),u=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",f=Xy(e),p=Yy(e),m=Uy(e),d=Oy(r),y=s.createProgram(),T,_,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(T=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(To).join(`
`),T.length>0&&(T+=`
`),_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(To).join(`
`),_.length>0&&(_+=`
`)):(T=[_p(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+h:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(To).join(`
`),_=[_p(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.envMap?"#define "+f:"",e.envMap?"#define "+p:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+h:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Gi?"#define TONE_MAPPING":"",e.toneMapping!==Gi?Re.tonemapping_pars_fragment:"",e.toneMapping!==Gi?Ny("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Re.colorspace_pars_fragment,Iy("linearToOutputTexel",e.outputColorSpace),Dy(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(To).join(`
`)),a=Gu(a),a=mp(a,e),a=gp(a,e),l=Gu(l),l=mp(l,e),l=gp(l,e),a=xp(a),l=xp(l),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,T=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+T,_=["#define varying in",e.glslVersion===Tu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Tu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+_);let R=x+T+a,O=x+_+l,C=dp(s,s.VERTEX_SHADER,R),z=dp(s,s.FRAGMENT_SHADER,O);s.attachShader(y,C),s.attachShader(y,z),e.index0AttributeName!==void 0?s.bindAttribLocation(y,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function N(X){if(i.debug.checkShaderErrors){let $=s.getProgramInfoLog(y)||"",tt=s.getShaderInfoLog(C)||"",ct=s.getShaderInfoLog(z)||"",q=$.trim(),ht=tt.trim(),dt=ct.trim(),at=!0,St=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(at=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,y,C,z);else{let ut=pp(s,C,"vertex"),vt=pp(s,z,"fragment");xe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+X.name+`
Material Type: `+X.type+`

Program Info Log: `+q+`
`+ut+`
`+vt)}else q!==""?he("WebGLProgram: Program Info Log:",q):(ht===""||dt==="")&&(St=!1);St&&(X.diagnostics={runnable:at,programLog:q,vertexShader:{log:ht,prefix:T},fragmentShader:{log:dt,prefix:_}})}s.deleteShader(C),s.deleteShader(z),v=new ga(s,y),A=Fy(s,y)}let v;this.getUniforms=function(){return v===void 0&&N(this),v};let A;this.getAttributes=function(){return A===void 0&&N(this),A};let Q=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return Q===!1&&(Q=s.getProgramParameter(y,Ay)),Q},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Ry++,this.cacheKey=t,this.usedTimes=1,this.program=y,this.vertexShader=C,this.fragmentShader=z,this}var Jy=0,Vu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Wu(t),e.set(t,n)),n}},Wu=class{constructor(t){this.id=Jy++,this.code=t,this.usedTimes=0}};function $y(i){return i===Js||i===bo||i===Eo}function Ky(i,t,e,n,s,r){let a=new na,l=new Vu,h=new Set,u=[],f=new Map,p=n.logarithmicDepthBuffer,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(v){return h.add(v),v===0?"uv":`uv${v}`}function y(v,A,Q,X,$,tt){let ct=X.fog,q=$.geometry,ht=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?X.environment:null,dt=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,at=t.get(v.envMap||ht,dt),St=m[v.type],ut=n.precision;v.precision!==null&&(ut=n.getMaxPrecision(v.precision),ut!==v.precision&&he("WebGLProgram.getParameters:",v.precision,"not supported, using",ut,"instead."));let vt=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,Mt=vt!==void 0?vt.length:0,ne=0;q.morphAttributes.position!==void 0&&(ne=1),q.morphAttributes.normal!==void 0&&(ne=2),q.morphAttributes.color!==void 0&&(ne=3);let _e,xt,Gt,Qt;if(St){let Lt=Wi[St];_e=Lt.vertexShader,xt=Lt.fragmentShader}else{_e=v.vertexShader,xt=v.fragmentShader;let Lt=l.getVertexShaderStage(v),Oe=l.getFragmentShaderStage(v);l.update(v,Lt,Oe),Gt=Lt.id,Qt=Oe.id}let Ft=i.getRenderTarget(),At=i.state.buffers.depth.getReversed(),pe=$.isInstancedMesh===!0,ln=$.isBatchedMesh===!0,Zt=!!v.map,ue=!!v.matcap,Ie=!!at,me=Ie&&at.isPMREMTexture===!0,Bt=!!v.aoMap,de=!!v.lightMap,en=!!v.bumpMap&&v.wireframe===!1,qe=!!v.normalMap,Vn=!!v.displacementMap,Ye=!!v.emissiveMap,hn=!!v.metalnessMap,Rn=!!v.roughnessMap,On=v.anisotropy>0,H=v.clearcoat>0,Fn=v.diffuseRoughness>0,ie=v.dispersion>0,fe=v.retroreflectivity>0,Ct=v.iridescence>0,We=v.sheen>0,se=v.transmission>0,ce=On&&!!v.anisotropyMap,I=H&&!!v.clearcoatMap,S=H&&!!v.clearcoatNormalMap,st=H&&!!v.clearcoatRoughnessMap,bt=Fn&&!!v.diffuseRoughnessMap,yt=Ct&&!!v.iridescenceMap,It=Ct&&!!v.iridescenceThicknessMap,kt=We&&!!v.sheenColorMap,pt=We&&!!v.sheenRoughnessMap,gt=!!v.specularMap,Ut=!!v.specularColorMap,B=!!v.specularIntensityMap,et=se&&!!v.transmissionMap,j=se&&!!v.thicknessMap,_t=!!v.gradientMap,wt=!!v.alphaMap,Nt=v.alphaTest>0,te=!!v.alphaHash,be=!!v.extensions,Tt=Gi;v.toneMapped&&(Ft===null||Ft.isXRRenderTarget===!0)&&(Tt=i.toneMapping);let Rt=me?at.isCompressedCubeTexture?at.image[0].mipmaps:at.mipmaps:null,Ht={shaderID:St,shaderType:v.type,shaderName:v.name,vertexShader:_e,fragmentShader:xt,defines:v.defines,customVertexShaderID:Gt,customFragmentShaderID:Qt,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:ut,batching:ln,batchingColor:ln&&$._colorsTexture!==null,instancing:pe,instancingColor:pe&&$.instanceColor!==null,instancingMorph:pe&&$.morphTexture!==null,outputColorSpace:Ft===null?i.outputColorSpace:Ft.isXRRenderTarget===!0?Ft.texture.colorSpace:De.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Zt,matcap:ue,envMap:Ie,envMapMode:Ie&&at.mapping,envMapPMREM:me,envMapMaxLod:me?Rt.length-1:null,envMapSize:me?Rt[0].width:null,aoMap:Bt,lightMap:de,bumpMap:en,normalMap:qe,displacementMap:Vn,emissiveMap:Ye,normalMapObjectSpace:qe&&v.normalMapType===Bf,normalMapTangentSpace:qe&&v.normalMapType===Gc,packedNormalMap:qe&&v.normalMapType===Gc&&$y(v.normalMap.format),metalnessMap:hn,roughnessMap:Rn,anisotropy:On,anisotropyMap:ce,clearcoat:H,clearcoatMap:I,clearcoatNormalMap:S,clearcoatRoughnessMap:st,diffuseRoughness:Fn,diffuseRoughnessMap:bt,dispersion:ie,retroreflection:fe,iridescence:Ct,iridescenceMap:yt,iridescenceThicknessMap:It,sheen:We,sheenColorMap:kt,sheenRoughnessMap:pt,specularMap:gt,specularColorMap:Ut,specularIntensityMap:B,transmission:se,transmissionMap:et,thicknessMap:j,gradientMap:_t,opaque:v.transparent===!1&&v.blending===da&&v.alphaToCoverage===!1,alphaMap:wt,alphaTest:Nt,alphaHash:te,combine:v.combine,mapUv:Zt&&d(v.map.channel),aoMapUv:Bt&&d(v.aoMap.channel),lightMapUv:de&&d(v.lightMap.channel),bumpMapUv:en&&d(v.bumpMap.channel),normalMapUv:qe&&d(v.normalMap.channel),displacementMapUv:Vn&&d(v.displacementMap.channel),emissiveMapUv:Ye&&d(v.emissiveMap.channel),metalnessMapUv:hn&&d(v.metalnessMap.channel),roughnessMapUv:Rn&&d(v.roughnessMap.channel),anisotropyMapUv:ce&&d(v.anisotropyMap.channel),clearcoatMapUv:I&&d(v.clearcoatMap.channel),clearcoatNormalMapUv:S&&d(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:st&&d(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:bt&&d(v.diffuseRoughnessMap.channel),iridescenceMapUv:yt&&d(v.iridescenceMap.channel),iridescenceThicknessMapUv:It&&d(v.iridescenceThicknessMap.channel),sheenColorMapUv:kt&&d(v.sheenColorMap.channel),sheenRoughnessMapUv:pt&&d(v.sheenRoughnessMap.channel),specularMapUv:gt&&d(v.specularMap.channel),specularColorMapUv:Ut&&d(v.specularColorMap.channel),specularIntensityMapUv:B&&d(v.specularIntensityMap.channel),transmissionMapUv:et&&d(v.transmissionMap.channel),thicknessMapUv:j&&d(v.thicknessMap.channel),alphaMapUv:wt&&d(v.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(qe||On),vertexNormals:!!q.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:$.isPoints===!0&&!!q.attributes.uv&&(Zt||wt),fog:!!ct,useFog:v.fog===!0,fogExp2:!!ct&&ct.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||q.attributes.normal===void 0&&qe===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:At,skinning:$.isSkinnedMesh===!0,hasPositionAttribute:q.attributes.position!==void 0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:Mt,morphTextureStride:ne,numSunLights:A.sun.length,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numSunLightShadows:A.sunShadowMap.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbes:A.numLightProbes,numLightProbeGrids:tt.filter(Lt=>Lt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&Q.length>0,shadowMapType:i.shadowMap.type,toneMapping:Tt,decodeVideoTexture:Zt&&v.map.isVideoTexture===!0&&De.getTransfer(v.map.colorSpace)===ze,decodeVideoTextureEmissive:Ye&&v.emissiveMap.isVideoTexture===!0&&De.getTransfer(v.emissiveMap.colorSpace)===ze,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Gn,flipSided:v.side===An,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:be&&v.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(be&&v.extensions.multiDraw===!0||ln)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Ht.vertexUv1s=h.has(1),Ht.vertexUv2s=h.has(2),Ht.vertexUv3s=h.has(3),h.clear(),Ht}function T(v){let A=[];if(v.shaderID?A.push(v.shaderID):(A.push(v.customVertexShaderID),A.push(v.customFragmentShaderID)),v.defines!==void 0)for(let Q in v.defines)A.push(Q),A.push(v.defines[Q]);return v.isRawShaderMaterial===!1&&(_(A,v),x(A,v),A.push(i.outputColorSpace)),A.push(v.customProgramCacheKey),A.join()}function _(v,A){v.push(A.precision),v.push(A.outputColorSpace),v.push(A.envMapMode),v.push(A.envMapPMREM),v.push(A.envMapMaxLod),v.push(A.envMapSize),v.push(A.mapUv),v.push(A.alphaMapUv),v.push(A.lightMapUv),v.push(A.aoMapUv),v.push(A.bumpMapUv),v.push(A.normalMapUv),v.push(A.displacementMapUv),v.push(A.emissiveMapUv),v.push(A.metalnessMapUv),v.push(A.roughnessMapUv),v.push(A.anisotropyMapUv),v.push(A.clearcoatMapUv),v.push(A.clearcoatNormalMapUv),v.push(A.clearcoatRoughnessMapUv),v.push(A.diffuseRoughnessMapUv),v.push(A.iridescenceMapUv),v.push(A.iridescenceThicknessMapUv),v.push(A.sheenColorMapUv),v.push(A.sheenRoughnessMapUv),v.push(A.specularMapUv),v.push(A.specularColorMapUv),v.push(A.specularIntensityMapUv),v.push(A.transmissionMapUv),v.push(A.thicknessMapUv),v.push(A.combine),v.push(A.fogExp2),v.push(A.sizeAttenuation),v.push(A.morphTargetsCount),v.push(A.numSunLights),v.push(A.numDirLights),v.push(A.numPointLights),v.push(A.numSpotLights),v.push(A.numSpotLightMaps),v.push(A.numHemiLights),v.push(A.numRectAreaLights),v.push(A.numSunLightShadows),v.push(A.numDirLightShadows),v.push(A.numPointLightShadows),v.push(A.numSpotLightShadows),v.push(A.numSpotLightShadowsWithMaps),v.push(A.numLightProbes),v.push(A.numLightProbeGrids),v.push(A.shadowMapType),v.push(A.toneMapping),v.push(A.numClippingPlanes),v.push(A.numClipIntersection),v.push(A.depthPacking)}function x(v,A){a.disableAll(),A.instancing&&a.enable(0),A.instancingColor&&a.enable(1),A.instancingMorph&&a.enable(2),A.matcap&&a.enable(3),A.envMap&&a.enable(4),A.normalMapObjectSpace&&a.enable(5),A.normalMapTangentSpace&&a.enable(6),A.clearcoat&&a.enable(7),A.iridescence&&a.enable(8),A.alphaTest&&a.enable(9),A.vertexColors&&a.enable(10),A.vertexAlphas&&a.enable(11),A.vertexUv1s&&a.enable(12),A.vertexUv2s&&a.enable(13),A.vertexUv3s&&a.enable(14),A.vertexTangents&&a.enable(15),A.anisotropy&&a.enable(16),A.alphaHash&&a.enable(17),A.batching&&a.enable(18),A.dispersion&&a.enable(19),A.retroreflection&&a.enable(24),A.diffuseRoughness&&a.enable(25),A.batchingColor&&a.enable(20),A.gradientMap&&a.enable(21),A.packedNormalMap&&a.enable(22),A.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),A.fog&&a.enable(0),A.useFog&&a.enable(1),A.flatShading&&a.enable(2),A.logarithmicDepthBuffer&&a.enable(3),A.reversedDepthBuffer&&a.enable(4),A.skinning&&a.enable(5),A.morphTargets&&a.enable(6),A.morphNormals&&a.enable(7),A.morphColors&&a.enable(8),A.premultipliedAlpha&&a.enable(9),A.shadowMapEnabled&&a.enable(10),A.doubleSided&&a.enable(11),A.flipSided&&a.enable(12),A.useDepthPacking&&a.enable(13),A.dithering&&a.enable(14),A.transmission&&a.enable(15),A.sheen&&a.enable(16),A.opaque&&a.enable(17),A.pointsUvs&&a.enable(18),A.decodeVideoTexture&&a.enable(19),A.decodeVideoTextureEmissive&&a.enable(20),A.alphaToCoverage&&a.enable(21),A.numLightProbeGrids>0&&a.enable(22),A.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function R(v){let A=m[v.type],Q;if(A){let X=Wi[A];Q=Qf.clone(X.uniforms)}else Q=v.uniforms;return Q}function O(v,A){let Q=f.get(A);return Q!==void 0?++Q.usedTimes:(Q=new Zy(i,A,v,s),u.push(Q),f.set(A,Q)),Q}function C(v){if(--v.usedTimes===0){let A=u.indexOf(v);u[A]=u[u.length-1],u.pop(),f.delete(v.cacheKey),v.destroy()}}function z(v){l.remove(v)}function N(){l.dispose()}return{getParameters:y,getProgramCacheKey:T,getUniforms:R,acquireProgram:O,releaseProgram:C,releaseShaderCache:z,programs:u,dispose:N}}function jy(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let l=i.get(a);return l===void 0&&(l={},i.set(a,l)),l}function n(a){i.delete(a)}function s(a,l,h){i.get(a)[l]=h}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Qy(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function yp(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function vp(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(m){let d=0;return m.isInstancedMesh&&(d+=2),m.isSkinnedMesh&&(d+=1),d}function l(m,d,y,T,_,x){let R=i[t];return R===void 0?(R={id:m.id,object:m,geometry:d,material:y,materialVariant:a(m),groupOrder:T,renderOrder:m.renderOrder,z:_,group:x},i[t]=R):(R.id=m.id,R.object=m,R.geometry=d,R.material=y,R.materialVariant=a(m),R.groupOrder=T,R.renderOrder=m.renderOrder,R.z=_,R.group=x),t++,R}function h(m,d,y,T,_,x,R){R.reversedDepth===!0&&(_=-_);let O=l(m,d,y,T,_,x);y.transmission>0?n.push(O):y.transparent===!0?s.push(O):e.push(O)}function u(m,d,y,T,_,x){let R=l(m,d,y,T,_,x);y.transmission>0?n.unshift(R):y.transparent===!0?s.unshift(R):e.unshift(R)}function f(m,d){e.length>1&&e.sort(m||Qy),n.length>1&&n.sort(d||yp),s.length>1&&s.sort(d||yp)}function p(){for(let m=t,d=i.length;m<d;m++){let y=i[m];if(y.id===null)break;y.id=null,y.object=null,y.geometry=null,y.material=null,y.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:h,unshift:u,finish:p,sort:f}}function tv(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new vp,i.set(n,[a])):s>=r.length?(a=new vp,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function ev(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new W,color:new ve};break;case"SpotLight":e={position:new W,direction:new W,color:new ve,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new W,color:new ve,distance:0,decay:0};break;case"HemisphereLight":e={direction:new W,skyColor:new ve,groundColor:new ve};break;case"RectAreaLight":e={color:new ve,position:new W,halfWidth:new W,halfHeight:new W};break}return i[t.id]=e,e}}}function nv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new jt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new jt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new jt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var iv=0;function sv(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function rv(i){let t=new ev,e=nv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)n.probe.push(new W);let s=new W,r=new Be,a=new Be;function l(u){let f=0,p=0,m=0;for(let tt=0;tt<9;tt++)n.probe[tt].set(0,0,0);let d=0,y=0,T=0,_=0,x=0,R=0,O=0,C=0,z=0,N=0,v=0,A=0,Q=0,X=0;u.sort(sv);for(let tt=0,ct=u.length;tt<ct;tt++){let q=u[tt],ht=q.color,dt=q.intensity,at=q.distance,St=null;if(q.shadow&&q.shadow.map&&(q.shadow.map.texture.format===Js?St=q.shadow.map.texture:St=q.shadow.map.depthTexture||q.shadow.map.texture),q.isAmbientLight)f+=ht.r*dt,p+=ht.g*dt,m+=ht.b*dt;else if(q.isLightProbe){for(let ut=0;ut<9;ut++)n.probe[ut].addScaledVector(q.sh.coefficients[ut],dt);X++}else if(q.isSunLight){let ut=t.get(q);if(ut.color.copy(q.color).multiplyScalar(q.intensity),q.castShadow){let vt=q.shadow,Mt=e.get(q);Mt.shadowIntensity=vt.intensity,Mt.shadowBias=vt.bias,Mt.shadowNormalBias=vt.normalBias,Mt.shadowRadius=vt.radius,Mt.shadowMapSize.copy(vt.mapSize).multiply(vt.getFrameExtents()),n.sunShadow[y]=Mt,n.sunShadowMap[y]=St;let ne=vt.getViewportCount();for(let _e=0;_e<ne;_e++)n.sunShadowMatrix[T+_e]=vt.getMatrix(_e),n.sunShadowCascade[T+_e]=vt._cascadeData[_e];T+=ne,y++}n.sun[d]=ut,d++}else if(q.isDirectionalLight){let ut=t.get(q);if(ut.color.copy(q.color).multiplyScalar(q.intensity),q.castShadow){let vt=q.shadow,Mt=e.get(q);Mt.shadowIntensity=vt.intensity,Mt.shadowBias=vt.bias,Mt.shadowNormalBias=vt.normalBias,Mt.shadowRadius=vt.radius,Mt.shadowMapSize=vt.mapSize,n.directionalShadow[_]=Mt,n.directionalShadowMap[_]=St,n.directionalShadowMatrix[_]=q.shadow.matrix,z++}n.directional[_]=ut,_++}else if(q.isSpotLight){let ut=t.get(q);ut.position.setFromMatrixPosition(q.matrixWorld),ut.color.copy(ht).multiplyScalar(dt),ut.distance=at,ut.coneCos=Math.cos(q.angle),ut.penumbraCos=Math.cos(q.angle*(1-q.penumbra)),ut.decay=q.decay,n.spot[R]=ut;let vt=q.shadow;if(q.map&&(n.spotLightMap[A]=q.map,A++,vt.updateMatrices(q),q.castShadow&&Q++),n.spotLightMatrix[R]=vt.matrix,q.castShadow){let Mt=e.get(q);Mt.shadowIntensity=vt.intensity,Mt.shadowBias=vt.bias,Mt.shadowNormalBias=vt.normalBias,Mt.shadowRadius=vt.radius,Mt.shadowMapSize=vt.mapSize,n.spotShadow[R]=Mt,n.spotShadowMap[R]=St,v++}R++}else if(q.isRectAreaLight){let ut=t.get(q);ut.color.copy(ht).multiplyScalar(dt),ut.halfWidth.set(q.width*.5,0,0),ut.halfHeight.set(0,q.height*.5,0),n.rectArea[O]=ut,O++}else if(q.isPointLight){let ut=t.get(q);if(ut.color.copy(q.color).multiplyScalar(q.intensity),ut.distance=q.distance,ut.decay=q.decay,q.castShadow){let vt=q.shadow,Mt=e.get(q);Mt.shadowIntensity=vt.intensity,Mt.shadowBias=vt.bias,Mt.shadowNormalBias=vt.normalBias,Mt.shadowRadius=vt.radius,Mt.shadowMapSize=vt.mapSize,Mt.shadowCameraNear=vt.camera.near,Mt.shadowCameraFar=vt.camera.far,n.pointShadow[x]=Mt,n.pointShadowMap[x]=St,n.pointShadowMatrix[x]=q.shadow.matrix,N++}n.point[x]=ut,x++}else if(q.isHemisphereLight){let ut=t.get(q);ut.skyColor.copy(q.color).multiplyScalar(dt),ut.groundColor.copy(q.groundColor).multiplyScalar(dt),n.hemi[C]=ut,C++}}O>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Wt.LTC_FLOAT_1,n.rectAreaLTC2=Wt.LTC_FLOAT_2):(n.rectAreaLTC1=Wt.LTC_HALF_1,n.rectAreaLTC2=Wt.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=p,n.ambient[2]=m;let $=n.hash;($.sunLength!==d||$.directionalLength!==_||$.pointLength!==x||$.spotLength!==R||$.rectAreaLength!==O||$.hemiLength!==C||$.numSunShadows!==y||$.numDirectionalShadows!==z||$.numPointShadows!==N||$.numSpotShadows!==v||$.numSpotMaps!==A||$.numLightProbes!==X)&&(n.sun.length=d,n.directional.length=_,n.spot.length=R,n.rectArea.length=O,n.point.length=x,n.hemi.length=C,n.sunShadow.length=y,n.sunShadowMap.length=y,n.sunShadowMatrix.length=T,n.sunShadowCascade.length=T,n.directionalShadow.length=z,n.directionalShadowMap.length=z,n.directionalShadowMatrix.length=z,n.pointShadow.length=N,n.pointShadowMap.length=N,n.pointShadowMatrix.length=N,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+A-Q,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=Q,n.numLightProbes=X,$.sunLength=d,$.directionalLength=_,$.pointLength=x,$.spotLength=R,$.rectAreaLength=O,$.hemiLength=C,$.numSunShadows=y,$.numDirectionalShadows=z,$.numPointShadows=N,$.numSpotShadows=v,$.numSpotMaps=A,$.numLightProbes=X,n.version=iv++)}function h(u,f){let p=0,m=0,d=0,y=0,T=0,_=0,x=f.matrixWorldInverse;for(let R=0,O=u.length;R<O;R++){let C=u[R];if(C.isSunLight){let z=n.sun[p];z.direction.setFromMatrixPosition(C.matrixWorld),z.direction.transformDirection(x),p++}else if(C.isDirectionalLight){let z=n.directional[m];z.direction.setFromMatrixPosition(C.matrixWorld),s.setFromMatrixPosition(C.target.matrixWorld),z.direction.sub(s),z.direction.transformDirection(x),m++}else if(C.isSpotLight){let z=n.spot[y];z.position.setFromMatrixPosition(C.matrixWorld),z.position.applyMatrix4(x),z.direction.setFromMatrixPosition(C.matrixWorld),s.setFromMatrixPosition(C.target.matrixWorld),z.direction.sub(s),z.direction.transformDirection(x),y++}else if(C.isRectAreaLight){let z=n.rectArea[T];z.position.setFromMatrixPosition(C.matrixWorld),z.position.applyMatrix4(x),a.identity(),r.copy(C.matrixWorld),r.premultiply(x),a.extractRotation(r),z.halfWidth.set(C.width*.5,0,0),z.halfHeight.set(0,C.height*.5,0),z.halfWidth.applyMatrix4(a),z.halfHeight.applyMatrix4(a),T++}else if(C.isPointLight){let z=n.point[d];z.position.setFromMatrixPosition(C.matrixWorld),z.position.applyMatrix4(x),d++}else if(C.isHemisphereLight){let z=n.hemi[_];z.direction.setFromMatrixPosition(C.matrixWorld),z.direction.transformDirection(x),_++}}}return{setup:l,setupView:h,state:n}}function Mp(i){let t=new rv(i),e=[],n=[],s=[];function r(p){f.camera=p,e.length=0,n.length=0,s.length=0}function a(p){p.isLightProbeGrid?s.push(p):e.push(p)}function l(p){n.push(p)}function h(){t.setup(e),s.sort((p,m)=>p.priority-m.priority||p.id-m.id)}function u(p){t.setupView(e,p)}let f={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:f,setupLights:h,setupLightsView:u,pushLight:a,pushShadow:l}}function av(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),l;return a===void 0?(l=new Mp(i),t.set(s,[l])):r>=a.length?(l=new Mp(i),a.push(l)):l=a[r],l}function n(){t=new WeakMap}return{get:e,dispose:n}}var ov=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,lv=`uniform sampler2D shadow_pass;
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
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,cv=[new W(1,0,0),new W(-1,0,0),new W(0,1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1)],hv=[new W(0,-1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1),new W(0,-1,0),new W(0,-1,0)],Sp=new Be,wo=new W,Bu=new W;function uv(i,t,e){let n=new Gs,s=new jt,r=new jt,a=new tn,l=new zl,h=new Hl,u={},f=e.maxTextureSize,p={[Zs]:An,[An]:Zs,[Gn]:Gn},m=new xi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new jt},radius:{value:4}},vertexShader:ov,fragmentShader:lv}),d=m.clone();d.defines.HORIZONTAL_PASS=1;let y=new Tn;y.setAttribute("position",new Ei(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let T=new ae(y,m),_=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=pr;let x=this.type;this.render=function(N,v,A){if(_.enabled===!1||_.autoUpdate===!1&&_.needsUpdate===!1||N.length===0)return;this.type===ec&&(he("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=pr);let Q=i.getRenderTarget(),X=i.getActiveCubeFace(),$=i.getActiveMipmapLevel(),tt=i.state;tt.setBlending(mr),tt.buffers.depth.getReversed()===!0?tt.buffers.color.setClear(0,0,0,0):tt.buffers.color.setClear(1,1,1,1),tt.buffers.depth.setTest(!0),tt.setScissorTest(!1);let ct=x!==this.type;ct&&v.traverse(function(q){q.material&&(Array.isArray(q.material)?q.material.forEach(ht=>ht.needsUpdate=!0):q.material.needsUpdate=!0)});for(let q=0,ht=N.length;q<ht;q++){let dt=N[q],at=dt.shadow;if(at===void 0){he("WebGLShadowMap:",dt,"has no shadow.");continue}if(at.autoUpdate===!1&&at.needsUpdate===!1)continue;s.copy(at.mapSize);let St=at.getFrameExtents();s.multiply(St),r.copy(at.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/St.x),s.x=r.x*St.x,at.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/St.y),s.y=r.y*St.y,at.mapSize.y=r.y));let ut=i.state.buffers.depth.getReversed();if(at.camera._reversedDepth=ut,at.map===null||ct===!0){if(at.map!==null&&(at.map.depthTexture!==null&&(at.map.depthTexture.dispose(),at.map.depthTexture=null),at.map.dispose()),this.type===ua){if(dt.isPointLight){he("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}at.map=new ii(s.x,s.y,{format:Js,type:Ri,minFilter:zn,magFilter:zn,generateMipmaps:!1}),at.map.texture.name=dt.name+".shadowMap",at.map.depthTexture=new cs(s.x,s.y,_i),at.map.depthTexture.name=dt.name+".shadowMapDepth",at.map.depthTexture.format=rs,at.map.depthTexture.compareFunction=null,at.map.depthTexture.minFilter=mn,at.map.depthTexture.magFilter=mn}else dt.isPointLight?(at.map=new Ao(s.x),at.map.depthTexture=new ao(s.x,Ai)):(at.map=new ii(s.x,s.y),at.map.depthTexture=new cs(s.x,s.y,Ai)),at.map.depthTexture.name=dt.name+".shadowMap",at.map.depthTexture.format=rs,this.type===pr?(at.map.depthTexture.compareFunction=ut?Eu:bu,at.map.depthTexture.minFilter=zn,at.map.depthTexture.magFilter=zn):(at.map.depthTexture.compareFunction=null,at.map.depthTexture.minFilter=mn,at.map.depthTexture.magFilter=mn);at.camera.updateProjectionMatrix()}at.map.isWebGLCubeRenderTarget!==!0&&(at.map.width!==s.x||at.map.height!==s.y)&&at.map.setSize(s.x,s.y);let vt=at.map.isWebGLCubeRenderTarget?6:at.getViewportCount();dt.isPointLight!==!0&&at.updateMatrices(dt,A);let Mt=at.camera.layers.mask&4294967294?at.camera.layers:A.layers;for(let ne=0;ne<vt;ne++){let _e=at.getCamera(ne);if(dt.isPointLight){let xt=at.camera,Gt=at.matrix,Qt=dt.distance||xt.far;Qt!==xt.far&&(xt.far=Qt,xt.updateProjectionMatrix()),wo.setFromMatrixPosition(dt.matrixWorld),xt.position.copy(wo),Bu.copy(xt.position),Bu.add(cv[ne]),xt.up.copy(hv[ne]),xt.lookAt(Bu),xt.updateMatrixWorld(),Gt.makeTranslation(-wo.x,-wo.y,-wo.z),Sp.multiplyMatrices(xt.projectionMatrix,xt.matrixWorldInverse),at._frustum.setFromProjectionMatrix(Sp,xt.coordinateSystem,xt.reversedDepth)}if(at.map.isWebGLCubeRenderTarget)i.setRenderTarget(at.map,ne),i.clear();else{ne===0&&(i.setRenderTarget(at.map),i.clear());let xt=at.getViewport(ne);a.set(r.x*xt.x,r.y*xt.y,r.x*xt.z,r.y*xt.w),tt.viewport(a)}n=at.getFrustum(ne),C(v,A,_e,dt,Mt,this.type)}at.isPointLightShadow!==!0&&this.type===ua&&R(at,A),at.needsUpdate=!1}x=this.type,_.needsUpdate=!1,i.setRenderTarget(Q,X,$)};function R(N,v){let A=t.update(T);m.defines.VSM_SAMPLES!==N.blurSamples&&(m.defines.VSM_SAMPLES=N.blurSamples,d.defines.VSM_SAMPLES=N.blurSamples,m.needsUpdate=!0,d.needsUpdate=!0),N.mapPass===null?N.mapPass=new ii(s.x,s.y,{format:Js,type:Ri}):(N.mapPass.width!==N.map.width||N.mapPass.height!==N.map.height)&&N.mapPass.setSize(N.map.width,N.map.height),m.uniforms.shadow_pass.value=N.map.depthTexture,m.uniforms.resolution.value.set(N.map.width,N.map.height),m.uniforms.radius.value=N.radius,i.setRenderTarget(N.mapPass),i.clear(),i.renderBufferDirect(v,null,A,m,T,null),d.uniforms.shadow_pass.value=N.mapPass.texture,d.uniforms.resolution.value.set(N.map.width,N.map.height),d.uniforms.radius.value=N.radius,i.setRenderTarget(N.map),i.clear(),i.renderBufferDirect(v,null,A,d,T,null)}function O(N,v,A,Q){let X=null,$=A.isPointLight===!0?N.customDistanceMaterial:N.customDepthMaterial;if($!==void 0)X=$;else if(X=A.isPointLight===!0?h:l,i.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let tt=X.uuid,ct=v.uuid,q=u[tt];q===void 0&&(q={},u[tt]=q);let ht=q[ct];ht===void 0&&(ht=X.clone(),q[ct]=ht,v.addEventListener("dispose",z)),X=ht}if(X.visible=v.visible,X.wireframe=v.wireframe,Q===ua?X.side=v.shadowSide!==null?v.shadowSide:v.side:X.side=v.shadowSide!==null?v.shadowSide:p[v.side],X.alphaMap=v.alphaMap,X.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,X.map=v.map,X.clipShadows=v.clipShadows,X.clippingPlanes=v.clippingPlanes,X.clipIntersection=v.clipIntersection,X.displacementMap=v.displacementMap,X.displacementScale=v.displacementScale,X.displacementBias=v.displacementBias,X.wireframeLinewidth=v.wireframeLinewidth,X.linewidth=v.linewidth,A.isPointLight===!0&&X.isMeshDistanceMaterial===!0){let tt=i.properties.get(X);tt.light=A}return X}function C(N,v,A,Q,X,$){if(N.visible===!1)return;if(N.layers.test(X)&&(N.isMesh||N.isLine||N.isPoints)&&(N.castShadow||N.receiveShadow&&$===ua)&&(!N.frustumCulled||N.intersectsFrustum(n))){N.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,N.matrixWorld);let q=t.update(N),ht=N.material;if(Array.isArray(ht)){let dt=q.groups;for(let at=0,St=dt.length;at<St;at++){let ut=dt[at],vt=ht[ut.materialIndex];if(vt&&vt.visible){let Mt=O(N,vt,Q,$);N.onBeforeShadow(i,N,v,A,q,Mt,ut),i.renderBufferDirect(A,null,q,Mt,N,ut),N.onAfterShadow(i,N,v,A,q,Mt,ut)}}}else if(ht.visible){let dt=O(N,ht,Q,$);N.onBeforeShadow(i,N,v,A,q,dt,null),i.renderBufferDirect(A,null,q,dt,N,null),N.onAfterShadow(i,N,v,A,q,dt,null)}}let ct=N.children;for(let q=0,ht=ct.length;q<ht;q++)C(ct[q],v,A,Q,X,$)}function z(N){N.target.removeEventListener("dispose",z);for(let A in u){let Q=u[A],X=N.target.uuid;X in Q&&(Q[X].dispose(),delete Q[X])}}}function dv(i,t){function e(){let B=!1,et=new tn,j=null,_t=new tn(0,0,0,0);return{setMask:function(wt){j!==wt&&!B&&(i.colorMask(wt,wt,wt,wt),j=wt)},setLocked:function(wt){B=wt},setClear:function(wt,Nt,te,be,Tt){Tt===!0&&(wt*=be,Nt*=be,te*=be),et.set(wt,Nt,te,be),_t.equals(et)===!1&&(i.clearColor(wt,Nt,te,be),_t.copy(et))},reset:function(){B=!1,j=null,_t.set(-1,0,0,0)}}}function n(){let B=!1,et=!1,j=null,_t=null,wt=null;return{setReversed:function(Nt){if(et!==Nt){let te=t.get("EXT_clip_control");Nt?te.clipControlEXT(te.LOWER_LEFT_EXT,te.ZERO_TO_ONE_EXT):te.clipControlEXT(te.LOWER_LEFT_EXT,te.NEGATIVE_ONE_TO_ONE_EXT),et=Nt;let be=wt;wt=null,this.setClear(be)}},getReversed:function(){return et},setTest:function(Nt){Nt?At(i.DEPTH_TEST):pe(i.DEPTH_TEST)},setMask:function(Nt){j!==Nt&&!B&&(i.depthMask(Nt),j=Nt)},setFunc:function(Nt){if(et&&(Nt=Jf[Nt]),_t!==Nt){switch(Nt){case gl:i.depthFunc(i.NEVER);break;case xl:i.depthFunc(i.ALWAYS);break;case _l:i.depthFunc(i.LESS);break;case Kr:i.depthFunc(i.LEQUAL);break;case yl:i.depthFunc(i.EQUAL);break;case vl:i.depthFunc(i.GEQUAL);break;case Ml:i.depthFunc(i.GREATER);break;case Sl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}_t=Nt}},setLocked:function(Nt){B=Nt},setClear:function(Nt){wt!==Nt&&(wt=Nt,et&&(Nt=1-Nt),i.clearDepth(Nt))},reset:function(){B=!1,j=null,_t=null,wt=null,et=!1}}}function s(){let B=!1,et=null,j=null,_t=null,wt=null,Nt=null,te=null,be=null,Tt=null;return{setTest:function(Rt){B||(Rt?At(i.STENCIL_TEST):pe(i.STENCIL_TEST))},setMask:function(Rt){et!==Rt&&!B&&(i.stencilMask(Rt),et=Rt)},setFunc:function(Rt,Ht,Lt){(j!==Rt||_t!==Ht||wt!==Lt)&&(i.stencilFunc(Rt,Ht,Lt),j=Rt,_t=Ht,wt=Lt)},setOp:function(Rt,Ht,Lt){(Nt!==Rt||te!==Ht||be!==Lt)&&(i.stencilOp(Rt,Ht,Lt),Nt=Rt,te=Ht,be=Lt)},setLocked:function(Rt){B=Rt},setClear:function(Rt){Tt!==Rt&&(i.clearStencil(Rt),Tt=Rt)},reset:function(){B=!1,et=null,j=null,_t=null,wt=null,Nt=null,te=null,be=null,Tt=null}}}let r=new e,a=new n,l=new s,h={},u=new WeakMap,f={},p={},m={},d=new WeakMap,y=[],T=null,_=!1,x=null,R=null,O=null,C=null,z=null,N=null,v=null,A=new ve(0,0,0),Q=0,X=!1,$=null,tt=null,ct=null,q=null,ht=null,dt=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),at=!1,St=0,ut=i.getParameter(i.VERSION);ut.indexOf("WebGL")!==-1?(St=parseFloat(/^WebGL (\d)/.exec(ut)[1]),at=St>=1):ut.indexOf("OpenGL ES")!==-1&&(St=parseFloat(/^OpenGL ES (\d)/.exec(ut)[1]),at=St>=2);let vt=null,Mt={},ne=i.getParameter(i.SCISSOR_BOX),_e=i.getParameter(i.VIEWPORT),xt=new tn().fromArray(ne),Gt=new tn().fromArray(_e);function Qt(B,et,j,_t){let wt=new Uint8Array(4),Nt=i.createTexture();i.bindTexture(B,Nt),i.texParameteri(B,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(B,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let te=0;te<j;te++)B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY?i.texImage3D(et,0,i.RGBA,1,1,_t,0,i.RGBA,i.UNSIGNED_BYTE,wt):i.texImage2D(et+te,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,wt);return Nt}let Ft={};Ft[i.TEXTURE_2D]=Qt(i.TEXTURE_2D,i.TEXTURE_2D,1),Ft[i.TEXTURE_CUBE_MAP]=Qt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ft[i.TEXTURE_2D_ARRAY]=Qt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ft[i.TEXTURE_3D]=Qt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),l.setClear(0),At(i.DEPTH_TEST),a.setFunc(Kr),en(!1),qe(iu),At(i.CULL_FACE),Bt(mr);function At(B){f[B]!==!0&&(i.enable(B),f[B]=!0)}function pe(B){f[B]!==!1&&(i.disable(B),f[B]=!1)}function ln(B,et){return m[B]!==et?(i.bindFramebuffer(B,et),m[B]=et,B===i.DRAW_FRAMEBUFFER&&(m[i.FRAMEBUFFER]=et),B===i.FRAMEBUFFER&&(m[i.DRAW_FRAMEBUFFER]=et),!0):!1}function Zt(B,et){let j=y,_t=!1;if(B){j=d.get(et),j===void 0&&(j=[],d.set(et,j));let wt=B.textures;if(j.length!==wt.length||j[0]!==i.COLOR_ATTACHMENT0){for(let Nt=0,te=wt.length;Nt<te;Nt++)j[Nt]=i.COLOR_ATTACHMENT0+Nt;j.length=wt.length,_t=!0}}else j[0]!==i.BACK&&(j[0]=i.BACK,_t=!0);_t&&i.drawBuffers(j)}function ue(B){return T!==B?(i.useProgram(B),T=B,!0):!1}let Ie={[gr]:i.FUNC_ADD,[xf]:i.FUNC_SUBTRACT,[_f]:i.FUNC_REVERSE_SUBTRACT};Ie[yf]=i.MIN,Ie[vf]=i.MAX;let me={[Mf]:i.ZERO,[Sf]:i.ONE,[bf]:i.SRC_COLOR,[ou]:i.SRC_ALPHA,[Cf]:i.SRC_ALPHA_SATURATE,[Af]:i.DST_COLOR,[wf]:i.DST_ALPHA,[Ef]:i.ONE_MINUS_SRC_COLOR,[lu]:i.ONE_MINUS_SRC_ALPHA,[Rf]:i.ONE_MINUS_DST_COLOR,[Tf]:i.ONE_MINUS_DST_ALPHA,[Pf]:i.CONSTANT_COLOR,[If]:i.ONE_MINUS_CONSTANT_COLOR,[Lf]:i.CONSTANT_ALPHA,[Nf]:i.ONE_MINUS_CONSTANT_ALPHA};function Bt(B,et,j,_t,wt,Nt,te,be,Tt,Rt){if(B===mr){_===!0&&(pe(i.BLEND),_=!1);return}if(_===!1&&(At(i.BLEND),_=!0),B!==gf){if(B!==x||Rt!==X){if((R!==gr||z!==gr)&&(i.blendEquation(i.FUNC_ADD),R=gr,z=gr),Rt)switch(B){case da:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case su:i.blendFunc(i.ONE,i.ONE);break;case ru:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case au:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:xe("WebGLState: Invalid blending: ",B);break}else switch(B){case da:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case su:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case ru:xe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case au:xe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:xe("WebGLState: Invalid blending: ",B);break}O=null,C=null,N=null,v=null,A.set(0,0,0),Q=0,x=B,X=Rt}return}wt=wt||et,Nt=Nt||j,te=te||_t,(et!==R||wt!==z)&&(i.blendEquationSeparate(Ie[et],Ie[wt]),R=et,z=wt),(j!==O||_t!==C||Nt!==N||te!==v)&&(i.blendFuncSeparate(me[j],me[_t],me[Nt],me[te]),O=j,C=_t,N=Nt,v=te),(be.equals(A)===!1||Tt!==Q)&&(i.blendColor(be.r,be.g,be.b,Tt),A.copy(be),Q=Tt),x=B,X=!1}function de(B,et){B.side===Gn?pe(i.CULL_FACE):At(i.CULL_FACE);let j=B.side===An;et&&(j=!j),en(j),B.blending===da&&B.transparent===!1?Bt(mr):Bt(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),a.setFunc(B.depthFunc),a.setTest(B.depthTest),a.setMask(B.depthWrite),r.setMask(B.colorWrite);let _t=B.stencilWrite;l.setTest(_t),_t&&(l.setMask(B.stencilWriteMask),l.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),l.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),Ye(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?At(i.SAMPLE_ALPHA_TO_COVERAGE):pe(i.SAMPLE_ALPHA_TO_COVERAGE)}function en(B){$!==B&&(B?i.frontFace(i.CW):i.frontFace(i.CCW),$=B)}function qe(B){B!==pf?(At(i.CULL_FACE),B!==tt&&(B===iu?i.cullFace(i.BACK):B===mf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):pe(i.CULL_FACE),tt=B}function Vn(B){B!==ct&&(at&&i.lineWidth(B),ct=B)}function Ye(B,et,j){B?(At(i.POLYGON_OFFSET_FILL),(q!==et||ht!==j)&&(q=et,ht=j,a.getReversed()&&(et=-et,j=-j),i.polygonOffset(et,j))):pe(i.POLYGON_OFFSET_FILL)}function hn(B){B?At(i.SCISSOR_TEST):pe(i.SCISSOR_TEST)}function Rn(B){B===void 0&&(B=i.TEXTURE0+dt-1),vt!==B&&(i.activeTexture(B),vt=B)}function On(B,et,j){j===void 0&&(vt===null?j=i.TEXTURE0+dt-1:j=vt);let _t=Mt[j];_t===void 0&&(_t={type:void 0,texture:void 0},Mt[j]=_t),(_t.type!==B||_t.texture!==et)&&(vt!==j&&(i.activeTexture(j),vt=j),i.bindTexture(B,et||Ft[B]),_t.type=B,_t.texture=et)}function H(){let B=Mt[vt];B!==void 0&&B.type!==void 0&&(i.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function Fn(){try{i.compressedTexImage2D(...arguments)}catch(B){xe("WebGLState:",B)}}function ie(){try{i.compressedTexImage3D(...arguments)}catch(B){xe("WebGLState:",B)}}function fe(){try{i.texSubImage2D(...arguments)}catch(B){xe("WebGLState:",B)}}function Ct(){try{i.texSubImage3D(...arguments)}catch(B){xe("WebGLState:",B)}}function We(){try{i.compressedTexSubImage2D(...arguments)}catch(B){xe("WebGLState:",B)}}function se(){try{i.compressedTexSubImage3D(...arguments)}catch(B){xe("WebGLState:",B)}}function ce(){try{i.texStorage2D(...arguments)}catch(B){xe("WebGLState:",B)}}function I(){try{i.texStorage3D(...arguments)}catch(B){xe("WebGLState:",B)}}function S(){try{i.texImage2D(...arguments)}catch(B){xe("WebGLState:",B)}}function st(){try{i.texImage3D(...arguments)}catch(B){xe("WebGLState:",B)}}function bt(B){return p[B]!==void 0?p[B]:i.getParameter(B)}function yt(B,et){p[B]!==et&&(i.pixelStorei(B,et),p[B]=et)}function It(B){xt.equals(B)===!1&&(i.scissor(B.x,B.y,B.z,B.w),xt.copy(B))}function kt(B){Gt.equals(B)===!1&&(i.viewport(B.x,B.y,B.z,B.w),Gt.copy(B))}function pt(B,et){let j=u.get(et);j===void 0&&(j=new WeakMap,u.set(et,j));let _t=j.get(B);_t===void 0&&(_t=i.getUniformBlockIndex(et,B.name),i.uniformBlockBinding(et,_t,_t),j.set(B,_t))}function gt(B,et,j){let wt=u.get(et).get(B);h[wt]!==j&&(i.bindBufferBase(i.UNIFORM_BUFFER,wt,j),h[wt]=j)}function Ut(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),f={},p={},vt=null,Mt={},m={},h={},d=new WeakMap,y=[],T=null,_=!1,x=null,R=null,O=null,C=null,z=null,N=null,v=null,A=new ve(0,0,0),Q=0,X=!1,$=null,tt=null,ct=null,q=null,ht=null,xt.set(0,0,i.canvas.width,i.canvas.height),Gt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),l.reset()}return{buffers:{color:r,depth:a,stencil:l},enable:At,disable:pe,bindFramebuffer:ln,drawBuffers:Zt,useProgram:ue,setBlending:Bt,setMaterial:de,setFlipSided:en,setCullFace:qe,setLineWidth:Vn,setPolygonOffset:Ye,setScissorTest:hn,activeTexture:Rn,bindTexture:On,unbindTexture:H,compressedTexImage2D:Fn,compressedTexImage3D:ie,texImage2D:S,texImage3D:st,pixelStorei:yt,getParameter:bt,updateUBOMapping:pt,uniformBlockBinding:gt,texStorage2D:ce,texStorage3D:I,texSubImage2D:fe,texSubImage3D:Ct,compressedTexSubImage2D:We,compressedTexSubImage3D:se,scissor:It,viewport:kt,reset:Ut}}function fv(i,t,e,n,s,r,a){let l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new jt,f=new WeakMap,p=new Set,m,d=new WeakMap,y=new Set,T=new FinalizationRegistry(I=>y.delete(I)),_=!1;try{_=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(I,S){return _?new OffscreenCanvas(I,S):ja("canvas")}function R(I,S,st){let bt=1,yt=ce(I);if((yt.width>st||yt.height>st)&&(bt=st/Math.max(yt.width,yt.height)),bt<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let It=Math.floor(bt*yt.width),kt=Math.floor(bt*yt.height);m===void 0&&(m=x(It,kt));let pt=S?x(It,kt):m;return pt.width=It,pt.height=kt,pt.getContext("2d").drawImage(I,0,0,It,kt),he("WebGLRenderer: Texture has been resized from ("+yt.width+"x"+yt.height+") to ("+It+"x"+kt+")."),pt}else return"data"in I&&he("WebGLRenderer: Image in DataTexture is too big ("+yt.width+"x"+yt.height+")."),I;return I}function O(I){return I.generateMipmaps}function C(I){i.generateMipmap(I)}function z(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function N(I,S,st,bt,yt,It=!1){if(I!==null){if(i[I]!==void 0)return i[I];he("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let kt;bt&&(kt=t.get("EXT_texture_norm16"),kt||he("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let pt=S;if(S===i.RED&&(st===i.FLOAT&&(pt=i.R32F),st===i.HALF_FLOAT&&(pt=i.R16F),st===i.UNSIGNED_BYTE&&(pt=i.R8),st===i.UNSIGNED_SHORT&&kt&&(pt=kt.R16_EXT),st===i.SHORT&&kt&&(pt=kt.R16_SNORM_EXT)),S===i.RED_INTEGER&&(st===i.UNSIGNED_BYTE&&(pt=i.R8UI),st===i.UNSIGNED_SHORT&&(pt=i.R16UI),st===i.UNSIGNED_INT&&(pt=i.R32UI),st===i.BYTE&&(pt=i.R8I),st===i.SHORT&&(pt=i.R16I),st===i.INT&&(pt=i.R32I)),S===i.RG&&(st===i.FLOAT&&(pt=i.RG32F),st===i.HALF_FLOAT&&(pt=i.RG16F),st===i.UNSIGNED_BYTE&&(pt=i.RG8),st===i.UNSIGNED_SHORT&&kt&&(pt=kt.RG16_EXT),st===i.SHORT&&kt&&(pt=kt.RG16_SNORM_EXT)),S===i.RG_INTEGER&&(st===i.UNSIGNED_BYTE&&(pt=i.RG8UI),st===i.UNSIGNED_SHORT&&(pt=i.RG16UI),st===i.UNSIGNED_INT&&(pt=i.RG32UI),st===i.BYTE&&(pt=i.RG8I),st===i.SHORT&&(pt=i.RG16I),st===i.INT&&(pt=i.RG32I)),S===i.RGB_INTEGER&&(st===i.UNSIGNED_BYTE&&(pt=i.RGB8UI),st===i.UNSIGNED_SHORT&&(pt=i.RGB16UI),st===i.UNSIGNED_INT&&(pt=i.RGB32UI),st===i.BYTE&&(pt=i.RGB8I),st===i.SHORT&&(pt=i.RGB16I),st===i.INT&&(pt=i.RGB32I)),S===i.RGBA_INTEGER&&(st===i.UNSIGNED_BYTE&&(pt=i.RGBA8UI),st===i.UNSIGNED_SHORT&&(pt=i.RGBA16UI),st===i.UNSIGNED_INT&&(pt=i.RGBA32UI),st===i.BYTE&&(pt=i.RGBA8I),st===i.SHORT&&(pt=i.RGBA16I),st===i.INT&&(pt=i.RGBA32I)),S===i.RGB&&(st===i.UNSIGNED_SHORT&&kt&&(pt=kt.RGB16_EXT),st===i.SHORT&&kt&&(pt=kt.RGB16_SNORM_EXT),st===i.UNSIGNED_INT_5_9_9_9_REV&&(pt=i.RGB9_E5),st===i.UNSIGNED_INT_10F_11F_11F_REV&&(pt=i.R11F_G11F_B10F)),S===i.RGBA){let gt=It?Ka:De.getTransfer(yt);st===i.FLOAT&&(pt=i.RGBA32F),st===i.HALF_FLOAT&&(pt=i.RGBA16F),st===i.UNSIGNED_BYTE&&(pt=gt===ze?i.SRGB8_ALPHA8:i.RGBA8),st===i.UNSIGNED_SHORT&&kt&&(pt=kt.RGBA16_EXT),st===i.SHORT&&kt&&(pt=kt.RGBA16_SNORM_EXT),st===i.UNSIGNED_SHORT_4_4_4_4&&(pt=i.RGBA4),st===i.UNSIGNED_SHORT_5_5_5_1&&(pt=i.RGB5_A1)}return(pt===i.R16F||pt===i.R32F||pt===i.RG16F||pt===i.RG32F||pt===i.RGBA16F||pt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),pt}function v(I,S){let st;return I?S===null||S===Ai||S===_r?st=i.DEPTH24_STENCIL8:S===_i?st=i.DEPTH32F_STENCIL8:S===pa&&(st=i.DEPTH24_STENCIL8,he("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Ai||S===_r?st=i.DEPTH_COMPONENT24:S===_i?st=i.DEPTH_COMPONENT32F:S===pa&&(st=i.DEPTH_COMPONENT16),st}function A(I,S){return O(I)===!0||I.isFramebufferTexture&&I.minFilter!==mn&&I.minFilter!==zn?Math.log2(Math.max(S.width,S.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?S.mipmaps.length:1}function Q(I){let S=new WeakRef(I);n.get(I).__ref=S,y.add(S),T.register(I,S,S)}function X(I){let S=n.get(I).__ref;S!==void 0&&(y.delete(S),T.unregister(S))}function $(I){ct(I.target)}function tt(I){q(I.target)}function ct(I){I.removeEventListener("dispose",$),X(I),dt(I),I.isVideoTexture&&f.delete(I),I.isHTMLTexture&&p.delete(I)}function q(I){I.removeEventListener("dispose",tt),X(I),St(I)}function ht(){for(let I of y){let S=I.deref();S!==void 0&&(S.isRenderTarget===!0?q(S):ct(S))}y.clear(),p.clear()}function dt(I){let S=n.get(I);if(S.__webglInit===void 0)return;let st=I.source,bt=d.get(st);if(bt){let yt=bt[S.__cacheKey];yt.usedTimes--,yt.usedTimes===0&&at(I),Object.keys(bt).length===0&&d.delete(st)}n.remove(I)}function at(I){let S=n.get(I);i.deleteTexture(S.__webglTexture);let st=I.source,bt=d.get(st);delete bt[S.__cacheKey],a.memory.textures--}function St(I){let S=n.get(I);S.__depthDisposeCallback&&S.__depthDisposeCallback();let st=I.depthTexture;if(st&&st.renderTarget===I&&ct(st),I.isWebGLCubeRenderTarget)for(let yt=0;yt<6;yt++){if(Array.isArray(S.__webglFramebuffer[yt]))for(let It=0;It<S.__webglFramebuffer[yt].length;It++)i.deleteFramebuffer(S.__webglFramebuffer[yt][It]);else i.deleteFramebuffer(S.__webglFramebuffer[yt]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[yt])}else{if(Array.isArray(S.__webglFramebuffer))for(let yt=0;yt<S.__webglFramebuffer.length;yt++)i.deleteFramebuffer(S.__webglFramebuffer[yt]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let yt=0;yt<S.__webglColorRenderbuffer.length;yt++)S.__webglColorRenderbuffer[yt]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[yt]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let bt=I.textures;for(let yt=0,It=bt.length;yt<It;yt++){let kt=n.get(bt[yt]);kt.__webglTexture&&(i.deleteTexture(kt.__webglTexture),a.memory.textures--),n.remove(bt[yt])}n.remove(I)}let ut=0;function vt(){ut=0}function Mt(){return ut}function ne(I){ut=I}function _e(){let I=ut;return I>=s.maxTextures&&he("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+s.maxTextures),ut+=1,I}function xt(I){let S=[];return S.push(I.wrapS),S.push(I.wrapT),S.push(I.wrapR||0),S.push(I.magFilter),S.push(I.minFilter),S.push(I.anisotropy),S.push(I.internalFormat),S.push(I.format),S.push(I.type),S.push(I.generateMipmaps),S.push(I.mipmapsAutoUpdate),S.push(I.premultiplyAlpha),S.push(I.flipY),S.push(I.unpackAlignment),S.push(I.colorSpace),S.join()}function Gt(I,S){let st=n.get(I);if(I.isVideoTexture&&We(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&st.__version!==I.version){let bt=I.image;if(bt===null)he("WebGLRenderer: Texture marked for update but no image data found.");else if(bt.complete===!1)he("WebGLRenderer: Texture marked for update but image is incomplete");else{de(st,I,S);return}}else I.isExternalTexture&&(st.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,st.__webglTexture,i.TEXTURE0+S)}function Qt(I,S){let st=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&st.__version!==I.version){de(st,I,S);return}else I.isExternalTexture&&(st.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,st.__webglTexture,i.TEXTURE0+S)}function Ft(I,S){let st=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&st.__version!==I.version){de(st,I,S);return}e.bindTexture(i.TEXTURE_3D,st.__webglTexture,i.TEXTURE0+S)}function At(I,S){let st=n.get(I);if(I.version>0&&st.__version!==I.version){en(st,I,S);return}e.bindTexture(i.TEXTURE_CUBE_MAP,st.__webglTexture,i.TEXTURE0+S)}let pe={[bl]:i.REPEAT,[ki]:i.CLAMP_TO_EDGE,[El]:i.MIRRORED_REPEAT},ln={[mn]:i.NEAREST,[Of]:i.NEAREST_MIPMAP_NEAREST,[_o]:i.NEAREST_MIPMAP_LINEAR,[zn]:i.LINEAR,[sc]:i.LINEAR_MIPMAP_NEAREST,[ds]:i.LINEAR_MIPMAP_LINEAR},Zt={[zf]:i.NEVER,[wu]:i.ALWAYS,[Hf]:i.LESS,[bu]:i.LEQUAL,[Gf]:i.EQUAL,[Eu]:i.GEQUAL,[Vf]:i.GREATER,[Wf]:i.NOTEQUAL};function ue(I,S){if(S.type===_i&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===zn||S.magFilter===sc||S.magFilter===_o||S.magFilter===ds||S.minFilter===zn||S.minFilter===sc||S.minFilter===_o||S.minFilter===ds)&&he("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(I,i.TEXTURE_WRAP_S,pe[S.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,pe[S.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,pe[S.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,ln[S.magFilter]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,ln[S.minFilter]),S.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,Zt[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===mn||S.minFilter!==_o&&S.minFilter!==ds||S.type===_i&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let st=t.get("EXT_texture_filter_anisotropic");i.texParameterf(I,st.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function Ie(I,S){let st=!1;I.__webglInit===void 0&&(I.__webglInit=!0,S.addEventListener("dispose",$),Q(S));let bt=S.source,yt=d.get(bt);yt===void 0&&(yt={},d.set(bt,yt));let It=xt(S);if(It!==I.__cacheKey){yt[It]===void 0&&(yt[It]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,st=!0),yt[It].usedTimes++;let kt=yt[I.__cacheKey];kt!==void 0&&(yt[I.__cacheKey].usedTimes--,kt.usedTimes===0&&at(S)),I.__cacheKey=It,I.__webglTexture=yt[It].texture}return st}function me(I,S,st){return Math.floor(Math.floor(I/st)/S)}function Bt(I,S,st,bt){let It=I.updateRanges;if(It.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,st,bt,S.data);else{It.sort((B,et)=>B.start-et.start);let kt=0;for(let B=1;B<It.length;B++){let et=It[kt],j=It[B],_t=et.start+et.count,wt=me(j.start,S.width,4),Nt=me(et.start,S.width,4);j.start<=_t+1&&wt===Nt&&me(j.start+j.count-1,S.width,4)===wt?et.count=Math.max(et.count,j.start+j.count-et.start):(++kt,It[kt]=j)}It.length=kt+1;let pt=e.getParameter(i.UNPACK_ROW_LENGTH),gt=e.getParameter(i.UNPACK_SKIP_PIXELS),Ut=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let B=0,et=It.length;B<et;B++){let j=It[B],_t=Math.floor(j.start/4),wt=Math.ceil(j.count/4),Nt=_t%S.width,te=Math.floor(_t/S.width),be=wt,Tt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Nt),e.pixelStorei(i.UNPACK_SKIP_ROWS,te),e.texSubImage2D(i.TEXTURE_2D,0,Nt,te,be,Tt,st,bt,S.data)}I.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,pt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,gt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Ut)}}function de(I,S,st){let bt=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(bt=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(bt=i.TEXTURE_3D);let yt=Ie(I,S),It=S.source;e.bindTexture(bt,I.__webglTexture,i.TEXTURE0+st);let kt=n.get(It);if(It.version!==kt.__version||yt===!0){if(e.activeTexture(i.TEXTURE0+st),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let Tt=De.getPrimaries(De.workingColorSpace),Rt=S.colorSpace===ps?null:De.getPrimaries(S.colorSpace),Ht=S.colorSpace===ps||Tt===Rt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ht)}e.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment);let gt=R(S.image,!1,s.maxTextureSize);gt=se(S,gt);let Ut=r.convert(S.format,S.colorSpace),B=r.convert(S.type),et=N(S.internalFormat,Ut,B,S.normalized,S.colorSpace,S.isVideoTexture);ue(bt,S);let j,_t=S.mipmaps,wt=S.isVideoTexture!==!0,Nt=kt.__version===void 0||yt===!0,te=It.dataReady,be=A(S,gt);if(S.isDepthTexture)et=v(S.format===fs,S.type),Nt&&(wt?e.texStorage2D(i.TEXTURE_2D,1,et,gt.width,gt.height):e.texImage2D(i.TEXTURE_2D,0,et,gt.width,gt.height,0,Ut,B,null));else if(S.isDataTexture)if(_t.length>0){wt&&Nt&&e.texStorage2D(i.TEXTURE_2D,be,et,_t[0].width,_t[0].height);for(let Tt=0,Rt=_t.length;Tt<Rt;Tt++)j=_t[Tt],wt?te&&e.texSubImage2D(i.TEXTURE_2D,Tt,0,0,j.width,j.height,Ut,B,j.data):e.texImage2D(i.TEXTURE_2D,Tt,et,j.width,j.height,0,Ut,B,j.data);S.generateMipmaps=!1}else wt?(Nt&&e.texStorage2D(i.TEXTURE_2D,be,et,gt.width,gt.height),te&&Bt(S,gt,Ut,B)):e.texImage2D(i.TEXTURE_2D,0,et,gt.width,gt.height,0,Ut,B,gt.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){wt&&Nt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,be,et,_t[0].width,_t[0].height,gt.depth);for(let Tt=0,Rt=_t.length;Tt<Rt;Tt++)if(j=_t[Tt],S.format!==Ci)if(Ut!==null)if(wt){if(te)if(S.layerUpdates.size>0){let Ht=Ou(j.width,j.height,S.format,S.type);for(let Lt of S.layerUpdates){let Oe=j.data.subarray(Lt*Ht/j.data.BYTES_PER_ELEMENT,(Lt+1)*Ht/j.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Tt,0,0,Lt,j.width,j.height,1,Ut,Oe)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Tt,0,0,0,j.width,j.height,gt.depth,Ut,j.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Tt,et,j.width,j.height,gt.depth,0,j.data,0,0);else he("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else wt?te&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Tt,0,0,0,j.width,j.height,gt.depth,Ut,B,j.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Tt,et,j.width,j.height,gt.depth,0,Ut,B,j.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{wt&&Nt&&e.texStorage2D(i.TEXTURE_2D,be,et,_t[0].width,_t[0].height);for(let Tt=0,Rt=_t.length;Tt<Rt;Tt++)j=_t[Tt],S.format!==Ci?Ut!==null?wt?te&&e.compressedTexSubImage2D(i.TEXTURE_2D,Tt,0,0,j.width,j.height,Ut,j.data):e.compressedTexImage2D(i.TEXTURE_2D,Tt,et,j.width,j.height,0,j.data):he("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):wt?te&&e.texSubImage2D(i.TEXTURE_2D,Tt,0,0,j.width,j.height,Ut,B,j.data):e.texImage2D(i.TEXTURE_2D,Tt,et,j.width,j.height,0,Ut,B,j.data)}else if(S.isDataArrayTexture)if(wt){if(Nt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,be,et,gt.width,gt.height,gt.depth),te)if(S.layerUpdates.size>0){let Tt=Ou(gt.width,gt.height,S.format,S.type);for(let Rt of S.layerUpdates){let Ht=gt.data.subarray(Rt*Tt/gt.data.BYTES_PER_ELEMENT,(Rt+1)*Tt/gt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Rt,gt.width,gt.height,1,Ut,B,Ht)}S.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,gt.width,gt.height,gt.depth,Ut,B,gt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,et,gt.width,gt.height,gt.depth,0,Ut,B,gt.data);else if(S.isData3DTexture)wt?(Nt&&e.texStorage3D(i.TEXTURE_3D,be,et,gt.width,gt.height,gt.depth),te&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,gt.width,gt.height,gt.depth,Ut,B,gt.data)):e.texImage3D(i.TEXTURE_3D,0,et,gt.width,gt.height,gt.depth,0,Ut,B,gt.data);else if(S.isFramebufferTexture){if(Nt)if(wt)e.texStorage2D(i.TEXTURE_2D,be,et,gt.width,gt.height);else{let Tt=gt.width,Rt=gt.height;for(let Ht=0;Ht<be;Ht++)e.texImage2D(i.TEXTURE_2D,Ht,et,Tt,Rt,0,Ut,B,null),Tt>>=1,Rt>>=1}}else if(S.isHTMLTexture){if("texElementImage2D"in i){let Tt=i.canvas;if(Tt.hasAttribute("layoutsubtree")||Tt.setAttribute("layoutsubtree","true"),gt.parentNode!==Tt){Tt.appendChild(gt),p.add(S),Tt.onpaint=Rt=>{let Ht=Rt.changedElements;for(let Lt of p)Ht.includes(Lt.image)&&(Lt.needsUpdate=!0)},Tt.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,gt);else{let Ht=i.RGBA,Lt=i.RGBA,Oe=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Ht,Lt,Oe,gt)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(_t.length>0){if(wt&&Nt){let Tt=ce(_t[0]);e.texStorage2D(i.TEXTURE_2D,be,et,Tt.width,Tt.height)}for(let Tt=0,Rt=_t.length;Tt<Rt;Tt++)j=_t[Tt],wt?te&&e.texSubImage2D(i.TEXTURE_2D,Tt,0,0,Ut,B,j):e.texImage2D(i.TEXTURE_2D,Tt,et,Ut,B,j);S.generateMipmaps=!1}else if(wt){if(Nt){let Tt=ce(gt);e.texStorage2D(i.TEXTURE_2D,be,et,Tt.width,Tt.height)}te&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Ut,B,gt)}else e.texImage2D(i.TEXTURE_2D,0,et,Ut,B,gt);O(S)&&S.mipmapsAutoUpdate===!0&&C(bt),kt.__version=It.version,S.onUpdate&&S.onUpdate(S)}I.__version=S.version}function en(I,S,st){if(S.image.length!==6)return;let bt=Ie(I,S),yt=S.source;e.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+st);let It=n.get(yt);if(yt.version!==It.__version||bt===!0){e.activeTexture(i.TEXTURE0+st);let kt=De.getPrimaries(De.workingColorSpace),pt=S.colorSpace===ps?null:De.getPrimaries(S.colorSpace),gt=S.colorSpace===ps||kt===pt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,gt);let Ut=S.isCompressedTexture||S.image[0].isCompressedTexture,B=S.image[0]&&S.image[0].isDataTexture,et=[];for(let Lt=0;Lt<6;Lt++)!Ut&&!B?et[Lt]=R(S.image[Lt],!0,s.maxCubemapSize):et[Lt]=B?S.image[Lt].image:S.image[Lt],et[Lt]=se(S,et[Lt]);let j=et[0],_t=r.convert(S.format,S.colorSpace),wt=r.convert(S.type),Nt=N(S.internalFormat,_t,wt,S.normalized,S.colorSpace),te=S.isVideoTexture!==!0,be=It.__version===void 0||bt===!0,Tt=yt.dataReady,Rt=A(S,j);ue(i.TEXTURE_CUBE_MAP,S);let Ht;if(S.isDepthTexture){if(Nt=v(S.format===fs,S.type),be)if(te)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Nt,j.width,j.height);else for(let Lt=0;Lt<6;Lt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,0,Nt,j.width,j.height,0,_t,wt,null)}else if(Ut){te&&be&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Rt,Nt,j.width,j.height);for(let Lt=0;Lt<6;Lt++){Ht=et[Lt].mipmaps;for(let Oe=0;Oe<Ht.length;Oe++){let Ze=Ht[Oe];S.format!==Ci?_t!==null?te?Tt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,Oe,0,0,Ze.width,Ze.height,_t,Ze.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,Oe,Nt,Ze.width,Ze.height,0,Ze.data):he("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):te?Tt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,Oe,0,0,Ze.width,Ze.height,_t,wt,Ze.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,Oe,Nt,Ze.width,Ze.height,0,_t,wt,Ze.data)}}}else{if(Ht=S.mipmaps,te&&be){Ht.length>0&&Rt++;let Lt=ce(et[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Rt,Nt,Lt.width,Lt.height)}for(let Lt=0;Lt<6;Lt++)if(B){te?Tt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,0,0,0,et[Lt].width,et[Lt].height,_t,wt,et[Lt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,0,Nt,et[Lt].width,et[Lt].height,0,_t,wt,et[Lt].data);for(let Oe=0;Oe<Ht.length;Oe++){let Ke=Ht[Oe].image[Lt].image;te?Tt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,Oe+1,0,0,Ke.width,Ke.height,_t,wt,Ke.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,Oe+1,Nt,Ke.width,Ke.height,0,_t,wt,Ke.data)}}else{te?Tt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,0,0,0,_t,wt,et[Lt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,0,Nt,_t,wt,et[Lt]);for(let Oe=0;Oe<Ht.length;Oe++){let Ze=Ht[Oe];te?Tt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,Oe+1,0,0,_t,wt,Ze.image[Lt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,Oe+1,Nt,_t,wt,Ze.image[Lt])}}}O(S)&&S.mipmapsAutoUpdate===!0&&C(i.TEXTURE_CUBE_MAP),It.__version=yt.version,S.onUpdate&&S.onUpdate(S)}I.__version=S.version}function qe(I,S,st,bt,yt,It){let kt=r.convert(st.format,st.colorSpace),pt=r.convert(st.type),gt=N(st.internalFormat,kt,pt,st.normalized,st.colorSpace),Ut=n.get(S),B=n.get(st);if(B.__renderTarget=S,!Ut.__hasExternalTextures){let et=Math.max(1,S.width>>It),j=Math.max(1,S.height>>It);yt===i.TEXTURE_3D||yt===i.TEXTURE_2D_ARRAY?e.texImage3D(yt,It,gt,et,j,S.depth,0,kt,pt,null):e.texImage2D(yt,It,gt,et,j,0,kt,pt,null)}e.bindFramebuffer(i.FRAMEBUFFER,I),Ct(S)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,bt,yt,B.__webglTexture,0,fe(S)):(yt===i.TEXTURE_2D||yt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&yt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,bt,yt,B.__webglTexture,It),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Vn(I,S,st){if(i.bindRenderbuffer(i.RENDERBUFFER,I),S.depthBuffer){let bt=S.depthTexture,yt=bt&&bt.isDepthTexture?bt.type:null,It=v(S.stencilBuffer,yt),kt=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Ct(S)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,fe(S),It,S.width,S.height):st?i.renderbufferStorageMultisample(i.RENDERBUFFER,fe(S),It,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,It,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,kt,i.RENDERBUFFER,I)}else{let bt=S.textures;for(let yt=0;yt<bt.length;yt++){let It=bt[yt],kt=r.convert(It.format,It.colorSpace),pt=r.convert(It.type),gt=N(It.internalFormat,kt,pt,It.normalized,It.colorSpace);Ct(S)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,fe(S),gt,S.width,S.height):st?i.renderbufferStorageMultisample(i.RENDERBUFFER,fe(S),gt,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,gt,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ye(I,S,st){let bt=S.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,I),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let yt=n.get(S.depthTexture);yt.__renderTarget=S;let It=bt?S.depthTexture.image[0]:S.depthTexture.image;(!yt.__webglTexture||It.width!==S.width||It.height!==S.height)&&(It.width=S.width,It.height=S.height,S.depthTexture.needsUpdate=!0),bt?At(S.depthTexture,0):Gt(S.depthTexture,0);let kt=yt.__webglTexture,pt=fe(S),gt=bt?i.TEXTURE_CUBE_MAP_POSITIVE_X+st:i.TEXTURE_2D,Ut=S.depthTexture.format===fs?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(S.depthTexture.format===rs)Ct(S)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ut,gt,kt,0,pt):i.framebufferTexture2D(i.FRAMEBUFFER,Ut,gt,kt,0);else if(S.depthTexture.format===fs)Ct(S)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ut,gt,kt,0,pt):i.framebufferTexture2D(i.FRAMEBUFFER,Ut,gt,kt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function hn(I){let S=n.get(I),st=I.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==I.depthTexture){let bt=I.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),bt){let yt=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,bt.removeEventListener("dispose",yt)};bt.addEventListener("dispose",yt),S.__depthDisposeCallback=yt}S.__boundDepthTexture=bt}if(I.depthTexture&&!S.__autoAllocateDepthBuffer)if(st)for(let bt=0;bt<6;bt++)Ye(S.__webglFramebuffer[bt],I,bt);else I.texture.mipmaps.length>0?Ye(S.__webglFramebuffer[0],I,0):Ye(S.__webglFramebuffer,I,0);else if(st){S.__webglDepthbuffer=[];for(let bt=0;bt<6;bt++)if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[bt]),S.__webglDepthbuffer[bt]===void 0)S.__webglDepthbuffer[bt]=i.createRenderbuffer(),Vn(S.__webglDepthbuffer[bt],I,!1);else{let yt=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,It=S.__webglDepthbuffer[bt];i.bindRenderbuffer(i.RENDERBUFFER,It),i.framebufferRenderbuffer(i.FRAMEBUFFER,yt,i.RENDERBUFFER,It)}}else if(I.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),Vn(S.__webglDepthbuffer,I,!1);else{let yt=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,It=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,It),i.framebufferRenderbuffer(i.FRAMEBUFFER,yt,i.RENDERBUFFER,It)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Rn(I,S,st){let bt=n.get(I);S!==void 0&&qe(bt.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),st!==void 0&&hn(I)}function On(I){let S=I.texture,st=n.get(I),bt=n.get(S);I.addEventListener("dispose",tt),Q(I);let yt=I.textures,It=I.isWebGLCubeRenderTarget===!0,kt=yt.length>1;if(kt||(bt.__webglTexture===void 0&&(bt.__webglTexture=i.createTexture()),bt.__version=S.version,a.memory.textures++),It){st.__webglFramebuffer=[];for(let pt=0;pt<6;pt++)if(S.mipmaps.length>0){st.__webglFramebuffer[pt]=[];for(let gt=0;gt<S.mipmaps.length;gt++)st.__webglFramebuffer[pt][gt]=i.createFramebuffer()}else st.__webglFramebuffer[pt]=i.createFramebuffer()}else{if(S.mipmaps.length>0){st.__webglFramebuffer=[];for(let pt=0;pt<S.mipmaps.length;pt++)st.__webglFramebuffer[pt]=i.createFramebuffer()}else st.__webglFramebuffer=i.createFramebuffer();if(kt)for(let pt=0,gt=yt.length;pt<gt;pt++){let Ut=n.get(yt[pt]);Ut.__webglTexture===void 0&&(Ut.__webglTexture=i.createTexture(),a.memory.textures++)}if(I.samples>0&&Ct(I)===!1){st.__webglMultisampledFramebuffer=i.createFramebuffer(),st.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,st.__webglMultisampledFramebuffer);for(let pt=0;pt<yt.length;pt++){let gt=yt[pt];st.__webglColorRenderbuffer[pt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,st.__webglColorRenderbuffer[pt]);let Ut=r.convert(gt.format,gt.colorSpace),B=r.convert(gt.type),et=N(gt.internalFormat,Ut,B,gt.normalized,gt.colorSpace,I.isXRRenderTarget===!0),j=fe(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,j,et,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.RENDERBUFFER,st.__webglColorRenderbuffer[pt])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(st.__webglDepthRenderbuffer=i.createRenderbuffer(),Vn(st.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(It){e.bindTexture(i.TEXTURE_CUBE_MAP,bt.__webglTexture),ue(i.TEXTURE_CUBE_MAP,S);for(let pt=0;pt<6;pt++)if(S.mipmaps.length>0)for(let gt=0;gt<S.mipmaps.length;gt++)qe(st.__webglFramebuffer[pt][gt],I,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,gt);else qe(st.__webglFramebuffer[pt],I,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0);O(S)?C(i.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}else if(kt){for(let pt=0,gt=yt.length;pt<gt;pt++){let Ut=yt[pt],B=n.get(Ut),et=i.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(et=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(et,B.__webglTexture),ue(et,Ut),qe(st.__webglFramebuffer,I,Ut,i.COLOR_ATTACHMENT0+pt,et,0),O(Ut)&&C(et)}e.unbindTexture()}else{let pt=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(pt=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(pt,bt.__webglTexture),ue(pt,S),S.mipmaps.length>0)for(let gt=0;gt<S.mipmaps.length;gt++)qe(st.__webglFramebuffer[gt],I,S,i.COLOR_ATTACHMENT0,pt,gt);else qe(st.__webglFramebuffer,I,S,i.COLOR_ATTACHMENT0,pt,0);O(S)?C(pt):S.mipmaps.length>0&&i.texParameteri(pt,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}I.depthBuffer&&hn(I)}function H(I){let S=I.textures;for(let st=0,bt=S.length;st<bt;st++){let yt=S[st];if(O(yt)&&yt.mipmapsAutoUpdate===!0){let It=z(I),kt=n.get(yt).__webglTexture;e.bindTexture(It,kt),C(It),e.unbindTexture()}}}let Fn=[];function ie(I){if(I.samples>0){if(Ct(I)===!1){let S=I.textures,st=I.width,bt=I.height,yt=i.COLOR_BUFFER_BIT,It=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,kt=n.get(I),pt=S.length>1;if(pt)for(let Ut=0;Ut<S.length;Ut++)e.bindFramebuffer(i.FRAMEBUFFER,kt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ut,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,kt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ut,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,kt.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,kt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,kt.__webglFramebuffer);for(let Ut=0;Ut<S.length;Ut++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(yt|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(yt|=i.STENCIL_BUFFER_BIT)),pt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,kt.__webglColorRenderbuffer[Ut]);let B=n.get(S[Ut]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,B,0)}i.blitFramebuffer(0,0,st,bt,0,0,st,bt,yt,i.NEAREST),h===!0&&(Fn.length=0,Fn.push(i.COLOR_ATTACHMENT0+Ut),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&Fn.push(It),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Fn))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),pt)for(let Ut=0;Ut<S.length;Ut++){e.bindFramebuffer(i.FRAMEBUFFER,kt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ut,i.RENDERBUFFER,kt.__webglColorRenderbuffer[Ut]);let B=n.get(S[Ut]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,kt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ut,i.TEXTURE_2D,B,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,kt.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&h){let S=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function fe(I){return Math.min(s.maxSamples,I.samples)}function Ct(I){let S=n.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function We(I){let S=a.render.frame;f.get(I)!==S&&(f.set(I,S),I.update())}function se(I,S){let st=I.colorSpace,bt=I.format,yt=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||st!==$a&&st!==ps&&(De.getTransfer(st)===ze?(bt!==Ci||yt!==Yn)&&he("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):xe("WebGLTextures: Unsupported texture color space:",st)),S}function ce(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(u.width=I.naturalWidth||I.width,u.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(u.width=I.displayWidth,u.height=I.displayHeight):(u.width=I.width,u.height=I.height),u}this.allocateTextureUnit=_e,this.resetTextureUnits=vt,this.getTextureUnits=Mt,this.setTextureUnits=ne,this.setTexture2D=Gt,this.setTexture2DArray=Qt,this.setTexture3D=Ft,this.setTextureCube=At,this.rebindTextures=Rn,this.setupRenderTarget=On,this.updateRenderTargetMipmap=H,this.updateMultisampleRenderTarget=ie,this.setupDepthRenderbuffer=hn,this.setupFrameBufferTexture=qe,this.useMultisampledRTT=Ct,this.dispose=ht}function pv(i,t){function e(n,s=ps){let r,a=De.getTransfer(s);if(n===Yn)return i.UNSIGNED_BYTE;if(n===ac)return i.UNSIGNED_SHORT_4_4_4_4;if(n===oc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===yu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===vu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===xu)return i.BYTE;if(n===_u)return i.SHORT;if(n===pa)return i.UNSIGNED_SHORT;if(n===rc)return i.INT;if(n===Ai)return i.UNSIGNED_INT;if(n===_i)return i.FLOAT;if(n===Ri)return i.HALF_FLOAT;if(n===Mu)return i.ALPHA;if(n===Su)return i.RGB;if(n===Ci)return i.RGBA;if(n===rs)return i.DEPTH_COMPONENT;if(n===fs)return i.DEPTH_STENCIL;if(n===lc)return i.RED;if(n===cc)return i.RED_INTEGER;if(n===Js)return i.RG;if(n===hc)return i.RG_INTEGER;if(n===uc)return i.RGBA_INTEGER;if(n===yo||n===vo||n===Mo||n===So)if(a===ze)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===yo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===vo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Mo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===So)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===yo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===vo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Mo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===So)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===dc||n===fc||n===pc||n===mc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===dc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===fc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===pc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===mc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===gc||n===xc||n===_c||n===yc||n===vc||n===bo||n===Mc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===gc||n===xc)return a===ze?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===_c)return a===ze?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===yc)return r.COMPRESSED_R11_EAC;if(n===vc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===bo)return r.COMPRESSED_RG11_EAC;if(n===Mc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Sc||n===bc||n===Ec||n===wc||n===Tc||n===Ac||n===Rc||n===Cc||n===Pc||n===Ic||n===Lc||n===Nc||n===Dc||n===Uc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Sc)return a===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===bc)return a===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ec)return a===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===wc)return a===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Tc)return a===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ac)return a===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Rc)return a===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Cc)return a===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Pc)return a===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ic)return a===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Lc)return a===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Nc)return a===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Dc)return a===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Uc)return a===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Oc||n===Fc||n===Bc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Oc)return a===ze?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Fc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Bc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===kc||n===zc||n===Eo||n===Hc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===kc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===zc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Eo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Hc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===_r?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var mv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,gv=`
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

}`,Xu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new oo(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new xi({vertexShader:mv,fragmentShader:gv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ae(new hs(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},qu=class extends wi{constructor(t,e){super();let n=this,s=null,r=1,a=null,l="local-floor",h=1,u=null,f=null,p=null,m=null,d=null,y=null,T=typeof XRWebGLBinding<"u",_=new Xu,x={},R=e.getContextAttributes(),O=null,C=null,z=[],N=[],v=new jt,A=null,Q=null,X=new kn;X.viewport=new tn;let $=new kn;$.viewport=new tn;let tt=[X,$],ct=new Ql,q=null,ht=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(xt){let Gt=z[xt];return Gt===void 0&&(Gt=new ia,z[xt]=Gt),Gt.getTargetRaySpace()},this.getControllerGrip=function(xt){let Gt=z[xt];return Gt===void 0&&(Gt=new ia,z[xt]=Gt),Gt.getGripSpace()},this.getHand=function(xt){let Gt=z[xt];return Gt===void 0&&(Gt=new ia,z[xt]=Gt),Gt.getHandSpace()};function dt(xt){let Gt=N.indexOf(xt.inputSource);if(Gt===-1)return;let Qt=z[Gt];Qt!==void 0&&(Qt.update(xt.inputSource,xt.frame,u||a),Qt.dispatchEvent({type:xt.type,data:xt.inputSource}))}function at(){s.removeEventListener("select",dt),s.removeEventListener("selectstart",dt),s.removeEventListener("selectend",dt),s.removeEventListener("squeeze",dt),s.removeEventListener("squeezestart",dt),s.removeEventListener("squeezeend",dt),s.removeEventListener("end",at),s.removeEventListener("inputsourceschange",St);for(let xt=0;xt<z.length;xt++){let Gt=N[xt];Gt!==null&&(N[xt]=null,z[xt].disconnect(Gt))}q=null,ht=null,_.reset();for(let xt in x)delete x[xt];if(t.setRenderTarget(O),d=null,m=null,p=null,s=null,C=null,_e.stop(),n.isPresenting=!1,t.setPixelRatio(A),t.setSize(v.width,v.height,!1),Q!==null){let xt=Q.camera;xt.fov=Q.fov,xt.zoom=Q.zoom,xt.updateProjectionMatrix(),Q=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(xt){r=xt,n.isPresenting===!0&&he("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(xt){l=xt,n.isPresenting===!0&&he("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||a},this.setReferenceSpace=function(xt){u=xt},this.getBaseLayer=function(){return m!==null?m:d},this.getBinding=function(){return p===null&&T&&(p=new XRWebGLBinding(s,e)),p},this.getFrame=function(){return y},this.getSession=function(){return s},this.setSession=async function(xt){if(s=xt,s!==null){if(O=t.getRenderTarget(),s.addEventListener("select",dt),s.addEventListener("selectstart",dt),s.addEventListener("selectend",dt),s.addEventListener("squeeze",dt),s.addEventListener("squeezestart",dt),s.addEventListener("squeezeend",dt),s.addEventListener("end",at),s.addEventListener("inputsourceschange",St),R.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(v),T&&"createProjectionLayer"in XRWebGLBinding.prototype){let Qt=null,Ft=null,At=null;R.depth&&(At=R.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Qt=R.stencil?fs:rs,Ft=R.stencil?_r:Ai);let pe={colorFormat:e.RGBA8,depthFormat:At,scaleFactor:r};p=this.getBinding(),m=p.createProjectionLayer(pe),s.updateRenderState({layers:[m]}),t.setPixelRatio(1),t.setSize(m.textureWidth,m.textureHeight,!1),C=new ii(m.textureWidth,m.textureHeight,{format:Ci,type:Yn,depthTexture:new cs(m.textureWidth,m.textureHeight,Ft,void 0,void 0,void 0,void 0,void 0,void 0,Qt),stencilBuffer:R.stencil,colorSpace:t.outputColorSpace,samples:R.antialias?4:0,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}else{let Qt={antialias:R.antialias,alpha:!0,depth:R.depth,stencil:R.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,Qt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),C=new ii(d.framebufferWidth,d.framebufferHeight,{format:Ci,type:Yn,colorSpace:t.outputColorSpace,stencilBuffer:R.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}C.isXRRenderTarget=!0,this.setFoveation(h),u=null,a=await s.requestReferenceSpace(l),_e.setContext(s),_e.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function St(xt){for(let Gt=0;Gt<xt.removed.length;Gt++){let Qt=xt.removed[Gt],Ft=N.indexOf(Qt);Ft>=0&&(N[Ft]=null,z[Ft].disconnect(Qt))}for(let Gt=0;Gt<xt.added.length;Gt++){let Qt=xt.added[Gt],Ft=N.indexOf(Qt);if(Ft===-1){for(let pe=0;pe<z.length;pe++)if(pe>=N.length){N.push(Qt),Ft=pe;break}else if(N[pe]===null){N[pe]=Qt,Ft=pe;break}if(Ft===-1)break}let At=z[Ft];At&&At.connect(Qt)}}function ut(xt,Gt){Gt===null?xt.matrixWorld.copy(xt.matrix):xt.matrixWorld.multiplyMatrices(Gt.matrixWorld,xt.matrix),xt.matrixWorldInverse.copy(xt.matrixWorld).invert()}this.updateCamera=function(xt){if(s===null)return;let Gt=xt.near,Qt=xt.far;_.texture!==null&&(_.depthNear>0&&(Gt=_.depthNear),_.depthFar>0&&(Qt=_.depthFar)),ct.near=$.near=X.near=Gt,ct.far=$.far=X.far=Qt,(q!==ct.near||ht!==ct.far)&&(s.updateRenderState({depthNear:ct.near,depthFar:ct.far}),q=ct.near,ht=ct.far),ct.layers.mask=xt.layers.mask|6,X.layers.mask=ct.layers.mask&-5,$.layers.mask=ct.layers.mask&-3;let Ft=xt.parent,At=ct.cameras;ut(ct,Ft);for(let pe=0;pe<At.length;pe++)ut(At[pe],Ft);ct.projectionMatrix.copy(X.projectionMatrix),ct.projectionMatrixInverse.copy(X.projectionMatrixInverse),Q===null&&xt.isPerspectiveCamera&&(Q={camera:xt,fov:xt.fov,zoom:xt.zoom}),vt(xt,ct,Ft)};function vt(xt,Gt,Qt){Qt===null?xt.matrix.copy(Gt.matrixWorld):(xt.matrix.copy(Qt.matrixWorld),xt.matrix.invert(),xt.matrix.multiply(Gt.matrixWorld)),xt.matrix.decompose(xt.position,xt.quaternion,xt.scale),xt.updateMatrixWorld(!0),xt.projectionMatrix.copy(Gt.projectionMatrix),xt.projectionMatrixInverse.copy(Gt.projectionMatrixInverse),xt.isPerspectiveCamera&&(xt.fov=ta*2*Math.atan(1/xt.projectionMatrix.elements[5]),xt.zoom=1)}this.getCamera=function(){return ct},this.getFoveation=function(){if(!(m===null&&d===null))return h},this.setFoveation=function(xt){h=xt,m!==null&&(m.fixedFoveation=xt),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=xt)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(ct)},this.getCameraTexture=function(xt){return x[xt]};let Mt=null;function ne(xt,Gt){if(f=Gt.getViewerPose(u||a),y=Gt,f!==null){let Qt=f.views;d!==null&&(t.setRenderTargetFramebuffer(C,d.framebuffer),t.setRenderTarget(C));let Ft=!1;Qt.length!==ct.cameras.length&&(ct.cameras.length=0,Ft=!0);for(let Zt=0;Zt<Qt.length;Zt++){let ue=Qt[Zt],Ie=null;if(d!==null)Ie=d.getViewport(ue);else{let Bt=p.getViewSubImage(m,ue);Ie=Bt.viewport,Zt===0&&(t.setRenderTargetTextures(C,Bt.colorTexture,Bt.depthStencilTexture),t.setRenderTarget(C))}let me=tt[Zt];me===void 0&&(me=new kn,me.layers.enable(Zt),me.viewport=new tn,tt[Zt]=me),me.matrix.fromArray(ue.transform.matrix),me.matrix.decompose(me.position,me.quaternion,me.scale),me.projectionMatrix.fromArray(ue.projectionMatrix),me.projectionMatrixInverse.copy(me.projectionMatrix).invert(),me.viewport.set(Ie.x,Ie.y,Ie.width,Ie.height),Zt===0&&(ct.matrix.copy(me.matrix),ct.matrix.decompose(ct.position,ct.quaternion,ct.scale)),Ft===!0&&ct.cameras.push(me)}let At=s.enabledFeatures;if(At&&At.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&T){p=n.getBinding();let Zt=p.getDepthInformation(Qt[0]);Zt&&Zt.isValid&&Zt.texture&&_.init(Zt,s.renderState)}if(At&&At.includes("camera-access")&&T){t.state.unbindTexture(),p=n.getBinding();for(let Zt=0;Zt<Qt.length;Zt++){let ue=Qt[Zt].camera;if(ue){let Ie=x[ue];Ie||(Ie=new oo,x[ue]=Ie);let me=p.getCameraImage(ue);Ie.sourceTexture=me}}}}for(let Qt=0;Qt<z.length;Qt++){let Ft=N[Qt],At=z[Qt];Ft!==null&&At!==void 0&&At.update(Ft,Gt,u||a)}Mt&&Mt(xt,Gt),Gt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Gt}),y=null}let _e=new bp;_e.setAnimationLoop(ne),this.setAnimationLoop=function(xt){Mt=xt},this.dispose=function(){}}},xv=new Be,Np=new Me;Np.set(-1,0,0,0,1,0,0,0,1);function _v(i,t){function e(_,x){_.matrixAutoUpdate===!0&&_.updateMatrix(),x.value.copy(_.matrix)}function n(_,x){x.color.getRGB(_.fogColor.value,Nu(i)),x.isFog?(_.fogNear.value=x.near,_.fogFar.value=x.far):x.isFogExp2&&(_.fogDensity.value=x.density)}function s(_,x,R,O,C){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?r(_,x):x.isMeshLambertMaterial?(r(_,x),x.envMap&&(_.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(r(_,x),p(_,x)):x.isMeshPhongMaterial?(r(_,x),f(_,x),x.envMap&&(_.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(r(_,x),m(_,x),x.isMeshPhysicalMaterial&&d(_,x,C)):x.isMeshMatcapMaterial?(r(_,x),y(_,x)):x.isMeshDepthMaterial?r(_,x):x.isMeshDistanceMaterial?(r(_,x),T(_,x)):x.isMeshNormalMaterial?r(_,x):x.isLineBasicMaterial?(a(_,x),x.isLineDashedMaterial&&l(_,x)):x.isPointsMaterial?h(_,x,R,O):x.isSpriteMaterial?u(_,x):x.isShadowMaterial?(_.color.value.copy(x.color),_.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(_,x){_.opacity.value=x.opacity,x.color&&_.diffuse.value.copy(x.color),x.emissive&&_.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(_.map.value=x.map,e(x.map,_.mapTransform)),x.alphaMap&&(_.alphaMap.value=x.alphaMap,e(x.alphaMap,_.alphaMapTransform)),x.bumpMap&&(_.bumpMap.value=x.bumpMap,e(x.bumpMap,_.bumpMapTransform),_.bumpScale.value=x.bumpScale,x.side===An&&(_.bumpScale.value*=-1)),x.normalMap&&(_.normalMap.value=x.normalMap,e(x.normalMap,_.normalMapTransform),_.normalScale.value.copy(x.normalScale),x.side===An&&_.normalScale.value.negate()),x.displacementMap&&(_.displacementMap.value=x.displacementMap,e(x.displacementMap,_.displacementMapTransform),_.displacementScale.value=x.displacementScale,_.displacementBias.value=x.displacementBias),x.emissiveMap&&(_.emissiveMap.value=x.emissiveMap,e(x.emissiveMap,_.emissiveMapTransform)),x.specularMap&&(_.specularMap.value=x.specularMap,e(x.specularMap,_.specularMapTransform)),x.alphaTest>0&&(_.alphaTest.value=x.alphaTest);let R=t.get(x),O=R.envMap,C=R.envMapRotation;O&&(_.envMap.value=O,_.envMapRotation.value.setFromMatrix4(xv.makeRotationFromEuler(C)).transpose(),O.isCubeTexture&&O.isRenderTargetTexture===!1&&_.envMapRotation.value.premultiply(Np),_.reflectivity.value=x.reflectivity,_.ior.value=x.ior,_.refractionRatio.value=x.refractionRatio),x.lightMap&&(_.lightMap.value=x.lightMap,_.lightMapIntensity.value=x.lightMapIntensity,e(x.lightMap,_.lightMapTransform)),x.aoMap&&(_.aoMap.value=x.aoMap,_.aoMapIntensity.value=x.aoMapIntensity,e(x.aoMap,_.aoMapTransform))}function a(_,x){_.diffuse.value.copy(x.color),_.opacity.value=x.opacity,x.map&&(_.map.value=x.map,e(x.map,_.mapTransform))}function l(_,x){_.dashSize.value=x.dashSize,_.totalSize.value=x.dashSize+x.gapSize,_.scale.value=x.scale}function h(_,x,R,O){_.diffuse.value.copy(x.color),_.opacity.value=x.opacity,_.size.value=x.size*R,_.scale.value=O*.5,x.map&&(_.map.value=x.map,e(x.map,_.uvTransform)),x.alphaMap&&(_.alphaMap.value=x.alphaMap,e(x.alphaMap,_.alphaMapTransform)),x.alphaTest>0&&(_.alphaTest.value=x.alphaTest)}function u(_,x){_.diffuse.value.copy(x.color),_.opacity.value=x.opacity,_.rotation.value=x.rotation,x.map&&(_.map.value=x.map,e(x.map,_.mapTransform)),x.alphaMap&&(_.alphaMap.value=x.alphaMap,e(x.alphaMap,_.alphaMapTransform)),x.alphaTest>0&&(_.alphaTest.value=x.alphaTest)}function f(_,x){_.specular.value.copy(x.specular),_.shininess.value=Math.max(x.shininess,1e-4)}function p(_,x){x.gradientMap&&(_.gradientMap.value=x.gradientMap)}function m(_,x){_.metalness.value=x.metalness,x.metalnessMap&&(_.metalnessMap.value=x.metalnessMap,e(x.metalnessMap,_.metalnessMapTransform)),_.roughness.value=x.roughness,x.roughnessMap&&(_.roughnessMap.value=x.roughnessMap,e(x.roughnessMap,_.roughnessMapTransform)),x.envMap&&(_.envMapIntensity.value=x.envMapIntensity)}function d(_,x,R){_.ior.value=x.ior,x.diffuseRoughness>0&&(_.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(_.diffuseRoughnessMap.value=x.diffuseRoughnessMap,e(x.diffuseRoughnessMap,_.diffuseRoughnessMapTransform))),x.sheen>0&&(_.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),_.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(_.sheenColorMap.value=x.sheenColorMap,e(x.sheenColorMap,_.sheenColorMapTransform)),x.sheenRoughnessMap&&(_.sheenRoughnessMap.value=x.sheenRoughnessMap,e(x.sheenRoughnessMap,_.sheenRoughnessMapTransform))),x.clearcoat>0&&(_.clearcoat.value=x.clearcoat,_.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(_.clearcoatMap.value=x.clearcoatMap,e(x.clearcoatMap,_.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(_.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,e(x.clearcoatRoughnessMap,_.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(_.clearcoatNormalMap.value=x.clearcoatNormalMap,e(x.clearcoatNormalMap,_.clearcoatNormalMapTransform),_.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===An&&_.clearcoatNormalScale.value.negate())),x.dispersion>0&&(_.dispersion.value=x.dispersion),x.retroreflectivity>0&&(_.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(_.iridescence.value=x.iridescence,_.iridescenceIOR.value=x.iridescenceIOR,_.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,_.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(_.iridescenceMap.value=x.iridescenceMap,e(x.iridescenceMap,_.iridescenceMapTransform)),x.iridescenceThicknessMap&&(_.iridescenceThicknessMap.value=x.iridescenceThicknessMap,e(x.iridescenceThicknessMap,_.iridescenceThicknessMapTransform))),x.transmission>0&&(_.transmission.value=x.transmission,_.transmissionSamplerMap.value=R.texture,_.transmissionSamplerSize.value.set(R.width,R.height),x.transmissionMap&&(_.transmissionMap.value=x.transmissionMap,e(x.transmissionMap,_.transmissionMapTransform)),_.thickness.value=x.thickness,x.thicknessMap&&(_.thicknessMap.value=x.thicknessMap,e(x.thicknessMap,_.thicknessMapTransform)),_.attenuationDistance.value=x.attenuationDistance,_.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(_.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(_.anisotropyMap.value=x.anisotropyMap,e(x.anisotropyMap,_.anisotropyMapTransform))),_.specularIntensity.value=x.specularIntensity,_.specularColor.value.copy(x.specularColor),x.specularColorMap&&(_.specularColorMap.value=x.specularColorMap,e(x.specularColorMap,_.specularColorMapTransform)),x.specularIntensityMap&&(_.specularIntensityMap.value=x.specularIntensityMap,e(x.specularIntensityMap,_.specularIntensityMapTransform))}function y(_,x){x.matcap&&(_.matcap.value=x.matcap)}function T(_,x){let R=t.get(x).light;_.referencePosition.value.setFromMatrixPosition(R.matrixWorld),_.nearDistance.value=R.shadow.camera.near,_.farDistance.value=R.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function yv(i,t,e,n){let s={},r={};function a(R,O){let C=O.program;n.uniformBlockBinding(R,C,s[R.id])}function l(R,O){let C=s[R.id];C===void 0&&(y(R),C=h(R),s[R.id]=C,R.addEventListener("dispose",_));let z=O.program;n.updateUBOMapping(R,z);let N=t.render.frame;r[R.id]!==N&&(u(R),r[R.id]=N)}function h(R){let O=i.createBuffer(),C=R.__size,z=R.usage;return i.bindBuffer(i.UNIFORM_BUFFER,O),i.bufferData(i.UNIFORM_BUFFER,C,z),i.bindBuffer(i.UNIFORM_BUFFER,null),O}function u(R){let O=s[R.id],C=R.uniforms,z=R.__cache;i.bindBuffer(i.UNIFORM_BUFFER,O);for(let N=0,v=C.length;N<v;N++){let A=C[N];if(Array.isArray(A))for(let Q=0,X=A.length;Q<X;Q++)f(A[Q],N,Q,z);else f(A,N,0,z)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(R,O,C,z){if(m(R,O,C,z)===!0){let N=R.__offset,v=R.value;if(Array.isArray(v)){let A=0;for(let Q=0;Q<v.length;Q++){let X=v[Q],$=T(X,!0);p(X,R.__data,A),A+=$.storage/Float32Array.BYTES_PER_ELEMENT}}else p(v,R.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,N,R.__data)}}function p(R,O,C){typeof R=="number"||typeof R=="boolean"?O[C]=R:R.isMatrix3?(O[C]=R.elements[0],O[C+1]=R.elements[1],O[C+2]=R.elements[2],O[C+3]=0,O[C+4]=R.elements[3],O[C+5]=R.elements[4],O[C+6]=R.elements[5],O[C+7]=0,O[C+8]=R.elements[6],O[C+9]=R.elements[7],O[C+10]=R.elements[8],O[C+11]=0):ArrayBuffer.isView(R)?O.set(R.subarray(0,O.length-C),C):R.toArray(O,C)}function m(R,O,C,z){let N=R.value,v=O+"_"+C;if(Array.isArray(N)){z[v]===void 0&&(z[v]=[]);let A=z[v],Q=!1;for(let X=0;X<N.length;X++)d(N[X],A,X)===!0&&(Q=!0);return Q}return d(N,z,v)}function d(R,O,C){if(O[C]===void 0)return typeof R=="number"||typeof R=="boolean"?O[C]=R:ArrayBuffer.isView(R)?O[C]=R.slice():O[C]=R.clone(),!0;{let z=O[C];if(typeof R=="number"||typeof R=="boolean"){if(z!==R)return O[C]=R,!0}else{if(ArrayBuffer.isView(R))return!0;if(z.equals(R)===!1)return z.copy(R),!0}}return!1}function y(R){let O=R.uniforms,C=0,z=16;for(let v=0,A=O.length;v<A;v++){let Q=Array.isArray(O[v])?O[v]:[O[v]];for(let X=0,$=Q.length;X<$;X++){let tt=Q[X],ct=Array.isArray(tt.value)?tt.value:[tt.value],q=Array.isArray(O[v])||Array.isArray(tt.value),ht=C;for(let at=0,St=ct.length;at<St;at++){let ut=ct[at],vt=T(ut,q),Mt=C%z,ne=Mt%vt.boundary,_e=Mt+ne;C+=ne,_e!==0&&z-_e<vt.storage&&(C+=z-_e),at===0&&(ht=C),C+=vt.storage}let dt=tt.type==="int"?Int32Array:tt.type==="uint"?Uint32Array:Float32Array;tt.__data=new dt((C-ht)/Float32Array.BYTES_PER_ELEMENT),tt.__offset=ht}}let N=C%z;return N>0&&(C+=z-N),R.__size=C,R.__cache={},this}function T(R,O){let C={boundary:0,storage:0};return typeof R=="number"||typeof R=="boolean"?(C.boundary=4,C.storage=4):R.isVector2?(C.boundary=8,C.storage=8):R.isVector3||R.isColor?(C.boundary=16,C.storage=12):R.isVector4?(C.boundary=16,C.storage=16):R.isMatrix3?(C.boundary=16,C.storage=48):R.isMatrix4?(C.boundary=16,C.storage=64):R.isTexture?he("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(R)?(C.boundary=16,C.storage=R.byteLength):he("WebGLRenderer: Unsupported uniform value type.",R),O===!0&&(C.boundary=16,C.storage=Math.ceil(C.storage/16)*16),C}function _(R){let O=R.target;O.removeEventListener("dispose",_),i.deleteBuffer(s[O.id]),delete s[O.id],delete r[O.id]}function x(){for(let R in s)i.deleteBuffer(s[R]);s={},r={}}return{bind:a,update:l,dispose:x}}var vv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Vi=null;function Mv(){return Vi===null&&(Vi=new no(vv,16,16,Js,Ri),Vi.name="DFG_LUT",Vi.minFilter=zn,Vi.magFilter=zn,Vi.wrapS=ki,Vi.wrapT=ki,Vi.generateMipmaps=!1,Vi.needsUpdate=!0),Vi}var Xc=class{constructor(t={}){let{canvas:e=qf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:l=!1,premultipliedAlpha:h=!0,preserveDrawingBuffer:u=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:m=!1,outputBufferType:d=Yn}=t;this.isWebGLRenderer=!0;let y;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");y=n.getContextAttributes().alpha}else y=a;let T=d,_=new Set([uc,hc,cc]),x=new Set([Yn,Ai,pa,_r,ac,oc]),R=new Uint32Array(4),O=new Int32Array(4),C={textures:[],min:[],max:[],resolution:[]},z=null,N=null,v=[],A=[],Q=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Gi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let X=this,$=!1,tt=null,ct=null,q=null,ht=null;this._outputColorSpace=on;let dt=0,at=0,St=null,ut=-1,vt=null,Mt=new tn,ne=new tn,_e=null,xt=new ve(0),Gt=0,Qt=e.width,Ft=e.height,At=1,pe=null,ln=null,Zt=new tn(0,0,Qt,Ft),ue=new tn(0,0,Qt,Ft),Ie=!1,me=new Gs,Bt=new Cl,de=!1,en=!1,qe=new Be,Vn=new W,Ye=new tn,hn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Rn=!1;function On(){return St===null?At:1}let H=n;function Fn(E,J){return e.getContext(E,J)}let ie,fe,Ct,We,se,ce,I,S,st,bt,yt,It,kt,pt,gt,Ut,B,et,j,_t,wt,Nt,te;try{let E={alpha:!0,depth:s,stencil:r,antialias:l,premultipliedAlpha:h,preserveDrawingBuffer:u,powerPreference:f,failIfMajorPerformanceCaveat:p};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${tc}`),e.addEventListener("webglcontextlost",Rt,!1),e.addEventListener("webglcontextrestored",Ht,!1),e.addEventListener("webglcontextcreationerror",Lt,!1),H===null){let J="webgl2";if(H=Fn(J,E),H===null)throw Fn(J)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}be()}catch(E){throw e.removeEventListener("webglcontextlost",Rt,!1),e.removeEventListener("webglcontextrestored",Ht,!1),e.removeEventListener("webglcontextcreationerror",Lt,!1),xe("WebGLRenderer: "+E.message),E}function be(){ie=new L_(H),ie.init(),wt=new pv(H,ie),fe=new M_(H,ie,t,wt),Ct=new dv(H,ie),fe.reversedDepthBuffer&&m&&Ct.buffers.depth.setReversed(!0),ct=H.createFramebuffer(),q=H.createFramebuffer(),ht=H.createFramebuffer(),We=new U_(H),se=new jy,ce=new fv(H,ie,Ct,se,fe,wt,We),I=new I_(X),S=new Fg(H),Nt=new y_(H,S),st=new N_(H,S,We,Nt),bt=new F_(H,st,S,Nt,We),et=new O_(H,fe,ce),gt=new S_(se),yt=new Ky(X,I,ie,fe,Nt,gt),It=new _v(X,se),kt=new tv,pt=new av(ie),B=new __(X,I,Ct,bt,y,h),Ut=new uv(X,bt,fe),te=new yv(H,We,fe,Ct),j=new v_(H,ie,We),_t=new D_(H,ie,We),We.programs=yt.programs,X.capabilities=fe,X.extensions=ie,X.properties=se,X.renderLists=kt,X.shadowMap=Ut,X.state=Ct,X.info=We}T!==Yn&&(Q=new k_(T,e.width,e.height,l,s,r));let Tt=new qu(X,H);this.xr=Tt,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let E=ie.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=ie.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return At},this.setPixelRatio=function(E){E!==void 0&&(At=E,this.setSize(Qt,Ft,!1))},this.getSize=function(E){return E.set(Qt,Ft)},this.setSize=function(E,J,lt=!0){if(Tt.isPresenting){he("WebGLRenderer: Can't change size while VR device is presenting.");return}Qt=E,Ft=J,e.width=Math.floor(E*At),e.height=Math.floor(J*At),lt===!0&&(e.style.width=E+"px",e.style.height=J+"px"),Q!==null&&Q.setSize(e.width,e.height),this.setViewport(0,0,E,J)},this.getDrawingBufferSize=function(E){return E.set(Qt*At,Ft*At).floor()},this.setDrawingBufferSize=function(E,J,lt){Qt=E,Ft=J,At=lt,e.width=Math.floor(E*lt),e.height=Math.floor(J*lt),this.setViewport(0,0,E,J)},this.setEffects=function(E){if(T===Yn){xe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let J=0;J<E.length;J++)if(E[J].isOutputPass===!0){he("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}Q.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(Mt)},this.getViewport=function(E){return E.copy(Zt)},this.setViewport=function(E,J,lt,nt){E.isVector4?Zt.set(E.x,E.y,E.z,E.w):Zt.set(E,J,lt,nt),Ct.viewport(Mt.copy(Zt).multiplyScalar(On()).round())},this.getScissor=function(E){return E.copy(ue)},this.setScissor=function(E,J,lt,nt){E.isVector4?ue.set(E.x,E.y,E.z,E.w):ue.set(E,J,lt,nt),Ct.scissor(ne.copy(ue).multiplyScalar(On()).round())},this.getScissorTest=function(){return Ie},this.setScissorTest=function(E){Ct.setScissorTest(Ie=E)},this.setOpaqueSort=function(E){pe=E},this.setTransparentSort=function(E){ln=E},this.getClearColor=function(E){return E.copy(B.getClearColor())},this.setClearColor=function(){B.setClearColor(...arguments)},this.getClearAlpha=function(){return B.getClearAlpha()},this.setClearAlpha=function(){B.setClearAlpha(...arguments)},this.clear=function(E=!0,J=!0,lt=!0){let nt=0;if(E){let rt=!1;if(St!==null){let Dt=St.texture.format;rt=_.has(Dt)}if(rt){let Dt=St.texture.type,$t=x.has(Dt),Ot=B.getClearColor(),Vt=B.getClearAlpha(),Kt=Ot.r,re=Ot.g,oe=Ot.b;$t?(R[0]=Kt,R[1]=re,R[2]=oe,R[3]=Vt,H.clearBufferuiv(H.COLOR,0,R)):(O[0]=Kt,O[1]=re,O[2]=oe,O[3]=Vt,H.clearBufferiv(H.COLOR,0,O))}else nt|=H.COLOR_BUFFER_BIT}J&&(nt|=H.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),lt&&(nt|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),nt!==0&&H.clear(nt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),tt=E},this.dispose=function(){e.removeEventListener("webglcontextlost",Rt,!1),e.removeEventListener("webglcontextrestored",Ht,!1),e.removeEventListener("webglcontextcreationerror",Lt,!1),B.dispose(),kt.dispose(),pt.dispose(),ce.dispose(),se.dispose(),I.dispose(),bt.dispose(),st.dispose(),Nt.dispose(),te.dispose(),yt.dispose(),Tt.dispose(),Tt.removeEventListener("sessionstart",gs),Tt.removeEventListener("sessionend",va),Xi.stop()};function Rt(E){E.preventDefault(),Au("WebGLRenderer: Context Lost."),$=!0}function Ht(){Au("WebGLRenderer: Context Restored."),$=!1;let E=We.autoReset,J=Ut.enabled,lt=Ut.autoUpdate,nt=Ut.needsUpdate,rt=Ut.type;be(),We.autoReset=E,Ut.enabled=J,Ut.autoUpdate=lt,Ut.needsUpdate=nt,Ut.type=rt}function Lt(E){xe("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Oe(E){let J=E.target;J.removeEventListener("dispose",Oe),Ze(J)}function Ze(E){Ke(E),se.remove(E)}function Ke(E){let J=se.get(E).programs;J!==void 0&&(J.forEach(function(lt){yt.releaseProgram(lt)}),E.isShaderMaterial&&yt.releaseShaderCache(E))}this.renderBufferDirect=function(E,J,lt,nt,rt,Dt){J===null&&(J=hn);let $t=rt.isMesh&&rt.matrixWorld.determinantAffine()<0,Ot=Cn(E,J,lt,nt,rt);Ct.setMaterial(nt,$t);let Vt=lt.index,Kt=1;if(nt.wireframe===!0){if(Vt=st.getWireframeAttribute(lt),Vt===void 0)return;Kt=2}let re=lt.drawRange,oe=lt.attributes.position,Yt=re.start*Kt,ye=(re.start+re.count)*Kt;Dt!==null&&(Yt=Math.max(Yt,Dt.start*Kt),ye=Math.min(ye,(Dt.start+Dt.count)*Kt)),Vt!==null?(Yt=Math.max(Yt,0),ye=Math.min(ye,Vt.count)):oe!=null&&(Yt=Math.max(Yt,0),ye=Math.min(ye,oe.count));let nn=ye-Yt;if(nn<0||nn===1/0)return;Nt.setup(rt,nt,Ot,lt,Vt);let Ge,Fe=j;if(Vt!==null&&(Ge=S.get(Vt),Fe=_t,Fe.setIndex(Ge)),rt.isMesh)nt.wireframe===!0?(Ct.setLineWidth(nt.wireframeLinewidth*On()),Fe.setMode(H.LINES)):Fe.setMode(H.TRIANGLES);else if(rt.isLine){let sn=nt.linewidth;sn===void 0&&(sn=1),Ct.setLineWidth(sn*On()),rt.isLineSegments?Fe.setMode(H.LINES):rt.isLineLoop?Fe.setMode(H.LINE_LOOP):Fe.setMode(H.LINE_STRIP)}else rt.isPoints?Fe.setMode(H.POINTS):rt.isSprite&&Fe.setMode(H.TRIANGLES);if(rt.isBatchedMesh)if(ie.get("WEBGL_multi_draw"))Fe.renderMultiDraw(rt._multiDrawStarts,rt._multiDrawCounts,rt._multiDrawCount);else{let sn=rt._multiDrawStarts,Xt=rt._multiDrawCounts,xn=rt._multiDrawCount,we=Vt?S.get(Vt).bytesPerElement:1,_n=se.get(nt).currentProgram.getUniforms();for(let yn=0;yn<xn;yn++)_n.setValue(H,"_gl_DrawID",yn),Fe.render(sn[yn]/we,Xt[yn])}else if(rt.isInstancedMesh)Fe.renderInstances(Yt,nn,rt.count);else if(lt.isInstancedBufferGeometry){let sn=lt._maxInstanceCount!==void 0?lt._maxInstanceCount:1/0,Xt=Math.min(lt.instanceCount,sn);Fe.renderInstances(Yt,nn,Xt)}else Fe.render(Yt,nn)};function ms(E,J,lt,nt){tt!==null&&E.isNodeMaterial&&tt.setObject(nt,E),de===!0&&gt.setState(E,lt,!1),E.transparent===!0&&E.side===Gn&&E.forceSinglePass===!1?(E.side=An,E.needsUpdate=!0,_s(E,J,nt),E.side=Zs,E.needsUpdate=!0,_s(E,J,nt),E.side=Gn):_s(E,J,nt)}this.compile=function(E,J,lt=null){lt===null&&(lt=E),tt!==null&&tt.renderStart(E,J,lt),N=pt.get(lt),N.init(J),A.push(N),lt.traverseVisible(function(rt){rt.isLight&&rt.layers.test(J.layers)&&(N.pushLight(rt),rt.castShadow&&N.pushShadow(rt))}),E!==lt&&E.traverseVisible(function(rt){rt.isLight&&rt.layers.test(J.layers)&&(N.pushLight(rt),rt.castShadow&&N.pushShadow(rt))}),N.setupLights(),tt!==null&&tt.updateLights(N.state.lightsArray),en=this.localClippingEnabled,de=gt.init(this.clippingPlanes,en),de===!0&&gt.setGlobalState(this.clippingPlanes,J),tt!==null&&Ut.render(N.state.shadowsArray,lt,J);let nt=new Set;return E.traverse(function(rt){if(!(rt.isMesh||rt.isPoints||rt.isLine||rt.isSprite))return;let Dt=rt.material;if(Dt)if(Array.isArray(Dt))for(let $t=0;$t<Dt.length;$t++){let Ot=Dt[$t];ms(Ot,lt,J,rt),nt.add(Ot)}else ms(Dt,lt,J,rt),nt.add(Dt)}),N=A.pop(),tt!==null&&tt.renderEnd(),nt},this.compileAsync=function(E,J,lt=null){let nt=this.compile(E,J,lt);return new Promise(rt=>{function Dt(){if(nt.forEach(function($t){let Vt=se.get($t).currentProgram;(Vt===void 0||Vt.isReady())&&nt.delete($t)}),nt.size===0){rt(E);return}setTimeout(Dt,10)}ie.get("KHR_parallel_shader_compile")!==null?Dt():setTimeout(Dt,10)})};let $n=null;function ya(E){$n&&$n(E)}function gs(){Xi.stop()}function va(){Xi.start()}let Xi=new bp;Xi.setAnimationLoop(ya),typeof self<"u"&&Xi.setContext(self),this.setAnimationLoop=function(E){$n=E,Tt.setAnimationLoop(E),E===null?Xi.stop():Xi.start()},Tt.addEventListener("sessionstart",gs),Tt.addEventListener("sessionend",va),this.render=function(E,J){if(J!==void 0&&J.isCamera!==!0){xe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if($===!0)return;tt!==null&&tt.renderStart(E,J);let lt=Tt.enabled===!0&&Tt.isPresenting===!0,nt=Q!==null&&(St===null||lt)&&Q.begin(X,St);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),J.parent===null&&J.matrixWorldAutoUpdate===!0&&J.updateMatrixWorld(),Tt.enabled===!0&&Tt.isPresenting===!0&&(Q===null||Q.isCompositing()===!1)&&(Tt.cameraAutoUpdate===!0&&Tt.updateCamera(J),J=Tt.getCamera()),E.isScene===!0&&E.onBeforeRender(X,E,J,St),N=pt.get(E,A.length),N.init(J),N.state.textureUnits=ce.getTextureUnits(),A.push(N),qe.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),J.isArrayCamera?Bt.setFromArrayCamera(J):me.setFromProjectionMatrix(qe,pi,J.reversedDepth),en=this.localClippingEnabled,de=gt.init(this.clippingPlanes,en),z=kt.get(E,v.length),z.init(),v.push(z),this.info.render.frame++,Tt.enabled===!0&&Tt.isPresenting===!0){let $t=X.xr.getDepthSensingMesh();$t!==null&&vr($t,J,-1/0,X.sortObjects)}vr(E,J,0,X.sortObjects),z.finish(),tt!==null&&tt.updateLights(N.state.lightsArray),X.sortObjects===!0&&z.sort(pe,ln),Rn=Tt.enabled===!1||Tt.isPresenting===!1||Tt.hasDepthSensing()===!1,Rn&&B.addToRenderList(z,E),this.info.autoReset===!0&&this.info.reset(),de===!0&&gt.beginShadows();let rt=N.state.shadowsArray;if(Ut.render(rt,E,J),de===!0&&gt.endShadows(),(nt&&Q.hasRenderPass())===!1){let $t=z.opaque,Ot=z.transmissive;if(N.setupLights(),J.isArrayCamera){let Vt=J.cameras;if(Ot.length>0)for(let Kt=0,re=Vt.length;Kt<re;Kt++){let oe=Vt[Kt];xs($t,Ot,E,oe)}Rn&&B.render(E);for(let Kt=0,re=Vt.length;Kt<re;Kt++){let oe=Vt[Kt];qi(z,E,oe,oe.viewport)}}else Ot.length>0&&xs($t,Ot,E,J),Rn&&B.render(E),qi(z,E,J)}St!==null&&at===0&&(ce.updateMultisampleRenderTarget(St),ce.updateRenderTargetMipmap(St)),nt&&Q.end(X),E.isScene===!0&&E.onAfterRender(X,E,J),Nt.resetDefaultState(),ut=-1,vt=null,A.pop(),A.length>0?(N=A[A.length-1],ce.setTextureUnits(N.state.textureUnits),de===!0&&gt.setGlobalState(X.clippingPlanes,N.state.camera)):N=null,v.pop(),v.length>0?z=v[v.length-1]:z=null,tt!==null&&tt.renderEnd()};function vr(E,J,lt,nt){if(E.visible===!1)return;if(E.layers.test(J.layers)){if(E.isGroup)lt=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(J);else if(E.isLight)N.pushLight(E),E.castShadow&&N.pushShadow(E);else if(E.isSprite){let $t=J.isArrayCamera?Bt:me;if(!E.frustumCulled||E.intersectsFrustum($t)){nt&&Ye.setFromMatrixPosition(E.matrixWorld).applyMatrix4(qe);let Ot=bt.update(E),Vt=E.material;Vt.visible&&z.push(E,Ot,Vt,lt,Ye.z,null,J)}}else if(E.isMesh||E.isLine||E.isPoints){let $t=J.isArrayCamera?Bt:me;if(!E.frustumCulled||E.intersectsFrustum($t)){let Ot=bt.update(E),Vt=E.material;if(nt&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Ye.copy(E.boundingSphere.center)):(Ot.boundingSphere===null&&Ot.computeBoundingSphere(),Ye.copy(Ot.boundingSphere.center)),Ye.applyMatrix4(E.matrixWorld).applyMatrix4(qe)),Array.isArray(Vt)){let Kt=Ot.groups;for(let re=0,oe=Kt.length;re<oe;re++){let Yt=Kt[re],ye=Vt[Yt.materialIndex];ye&&ye.visible&&z.push(E,Ot,ye,lt,Ye.z,Yt,J)}}else Vt.visible&&z.push(E,Ot,Vt,lt,Ye.z,null,J)}}}let Dt=E.children;for(let $t=0,Ot=Dt.length;$t<Ot;$t++)vr(Dt[$t],J,lt,nt)}function qi(E,J,lt,nt){let{opaque:rt,transmissive:Dt,transparent:$t}=E;N.setupLightsView(lt),de===!0&&gt.setGlobalState(X.clippingPlanes,lt),nt&&Ct.viewport(Mt.copy(nt)),rt.length>0&&$s(rt,J,lt),Dt.length>0&&$s(Dt,J,lt),$t.length>0&&$s($t,J,lt),Ct.buffers.depth.setTest(!0),Ct.buffers.depth.setMask(!0),Ct.buffers.color.setMask(!0),Ct.setPolygonOffset(!1)}function xs(E,J,lt,nt){if((lt.isScene===!0?lt.overrideMaterial:null)!==null)return;if(N.state.transmissionRenderTarget[nt.id]===void 0){let Yt=ie.has("EXT_color_buffer_half_float")||ie.has("EXT_color_buffer_float");N.state.transmissionRenderTarget[nt.id]=new ii(1,1,{generateMipmaps:!0,type:Yt?Ri:Yn,minFilter:ds,samples:Math.max(4,fe.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:De.workingColorSpace})}let Dt=N.state.transmissionRenderTarget[nt.id],$t=nt.viewport||Mt;Dt.setSize($t.z*X.transmissionResolutionScale,$t.w*X.transmissionResolutionScale);let Ot=X.getRenderTarget(),Vt=X.getActiveCubeFace(),Kt=X.getActiveMipmapLevel();X.setRenderTarget(Dt),X.getClearColor(xt),Gt=X.getClearAlpha(),Gt<1&&X.setClearColor(16777215,.5),X.clear(),Rn&&B.render(lt);let re=X.toneMapping;X.toneMapping=Gi;let oe=nt.viewport;if(nt.viewport!==void 0&&(nt.viewport=void 0),N.setupLightsView(nt),de===!0&&gt.setGlobalState(X.clippingPlanes,nt),$s(E,lt,nt),ce.updateMultisampleRenderTarget(Dt),ce.updateRenderTargetMipmap(Dt),ie.has("WEBGL_multisampled_render_to_texture")===!1){let Yt=!1;for(let ye=0,nn=J.length;ye<nn;ye++){let Ge=J[ye],{object:Fe,geometry:sn,material:Xt,group:xn}=Ge;if(Xt.side===Gn&&Fe.layers.test(nt.layers)){let we=Xt.side;Xt.side=An,Xt.needsUpdate=!0,Co(Fe,lt,nt,sn,Xt,xn),Xt.side=we,Xt.needsUpdate=!0,Yt=!0}}Yt===!0&&(ce.updateMultisampleRenderTarget(Dt),ce.updateRenderTargetMipmap(Dt))}X.setRenderTarget(Ot,Vt,Kt),X.setClearColor(xt,Gt),oe!==void 0&&(nt.viewport=oe),X.toneMapping=re}function $s(E,J,lt){let nt=J.isScene===!0?J.overrideMaterial:null;for(let rt=0,Dt=E.length;rt<Dt;rt++){let $t=E[rt],{object:Ot,geometry:Vt,group:Kt}=$t,re=$t.material;re.allowOverride===!0&&nt!==null&&(re=nt),Ot.layers.test(lt.layers)&&Co(Ot,J,lt,Vt,re,Kt)}}function Co(E,J,lt,nt,rt,Dt){tt!==null&&rt.isNodeMaterial&&tt.setObject(E,rt),E.onBeforeRender(X,J,lt,nt,rt,Dt),E.modelViewMatrix.multiplyMatrices(lt.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),rt.onBeforeRender(X,J,lt,nt,E,Dt),rt.transparent===!0&&rt.side===Gn&&rt.forceSinglePass===!1?(rt.side=An,rt.needsUpdate=!0,X.renderBufferDirect(lt,J,nt,rt,E,Dt),rt.side=Zs,rt.needsUpdate=!0,X.renderBufferDirect(lt,J,nt,rt,E,Dt),rt.side=Gn):X.renderBufferDirect(lt,J,nt,rt,E,Dt),E.onAfterRender(X,J,lt,nt,rt,Dt)}function Ma(E){let J=0;for(let lt of E)lt.texture!==null&&J++;return J}function _s(E,J,lt){J.isScene!==!0&&(J=hn);let nt=se.get(E),rt=N.state.lights,Dt=N.state.shadowsArray,$t=rt.state.version,Ot=yt.getParameters(E,rt.state,Dt,J,lt,N.state.lightProbeGridArray),Vt=yt.getProgramCacheKey(Ot),Kt=nt.programs;nt.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?J.environment:null,nt.fog=J.fog;let re=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;nt.envMap=I.get(E.envMap||nt.environment,re),nt.envMapRotation=nt.environment!==null&&E.envMap===null?J.environmentRotation:E.envMapRotation,Kt===void 0&&(E.addEventListener("dispose",Oe),Kt=new Map,nt.programs=Kt,nt.programVariants=new Map);let oe=Kt.get(Vt);if(oe!==void 0){if(nt.currentProgram===oe&&nt.lightsStateVersion===$t)return li(E,Ot),oe}else Ot.uniforms=yt.getUniforms(E),tt!==null&&E.isNodeMaterial&&tt.build(E,lt,Ot),E.onBeforeCompile(Ot,X),oe=yt.acquireProgram(Ot,Vt),Kt.set(Vt,oe),nt.uniforms=Ot.uniforms;let Yt=nt.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Yt.clippingPlanes=gt.uniform),li(E,Ot),nt.needsLights=jc(E),nt.lightsStateVersion=$t,nt.needsLights&&(Yt.ambientLightColor.value=rt.state.ambient,Yt.lightProbe.value=rt.state.probe,Yt.sunLights.value=rt.state.sun,Yt.sunLightShadows.value=rt.state.sunShadow,Yt.directionalLights.value=rt.state.directional,Yt.directionalLightShadows.value=rt.state.directionalShadow,Yt.spotLights.value=rt.state.spot,Yt.spotLightShadows.value=rt.state.spotShadow,Yt.rectAreaLights.value=rt.state.rectArea,Yt.ltc_1.value=rt.state.rectAreaLTC1,Yt.ltc_2.value=rt.state.rectAreaLTC2,Yt.pointLights.value=rt.state.point,Yt.pointLightShadows.value=rt.state.pointShadow,Yt.hemisphereLights.value=rt.state.hemi,Yt.sunShadowMatrix.value=rt.state.sunShadowMatrix,Yt.sunShadowCascade.value=rt.state.sunShadowCascade,Yt.directionalShadowMatrix.value=rt.state.directionalShadowMatrix,Yt.spotLightMatrix.value=rt.state.spotLightMatrix,Yt.spotLightMap.value=rt.state.spotLightMap,Yt.pointShadowMatrix.value=rt.state.pointShadowMatrix),nt.numLightProbeGrids=Ma(N.state.lightProbeGridArray),nt.currentProgram=oe,nt.uniformsList=null,oe}function Pi(E,J,lt,nt,rt){let Dt=se.get(E),$t=Dt.currentProgram.id+","+nt+","+rt,Ot=Dt.programVariants.get($t);return Ot===void 0?(Ot=_s(E,J,lt),Dt.programVariants.set($t,Ot)):(Dt.currentProgram=Ot,Dt.uniformsList=null,Dt.outputColorSpace=nt,Dt.toneMapping=rt),Ot}function Ii(E){if(E.uniformsList===null){let J=E.currentProgram.getUniforms();E.uniformsList=ga.seqWithValue(J.seq,E.uniforms)}return E.uniformsList}function li(E,J){let lt=se.get(E);lt.outputColorSpace=J.outputColorSpace,lt.batching=J.batching,lt.batchingColor=J.batchingColor,lt.instancing=J.instancing,lt.instancingColor=J.instancingColor,lt.instancingMorph=J.instancingMorph,lt.skinning=J.skinning,lt.morphTargets=J.morphTargets,lt.morphNormals=J.morphNormals,lt.morphColors=J.morphColors,lt.morphTargetsCount=J.morphTargetsCount,lt.numClippingPlanes=J.numClippingPlanes,lt.numIntersection=J.numClipIntersection,lt.vertexAlphas=J.vertexAlphas,lt.vertexTangents=J.vertexTangents,lt.toneMapping=J.toneMapping}function Cn(E,J,lt,nt,rt){J.isScene!==!0&&(J=hn),ce.resetTextureUnits();let Dt=J.fog,$t=nt.isMeshStandardMaterial||nt.isMeshLambertMaterial||nt.isMeshPhongMaterial?J.environment:null,Ot=St===null?X.outputColorSpace:St.isXRRenderTarget===!0?St.texture.colorSpace:De.workingColorSpace,Vt=nt.isMeshStandardMaterial||nt.isMeshLambertMaterial&&!nt.envMap||nt.isMeshPhongMaterial&&!nt.envMap,Kt=I.get(nt.envMap||$t,Vt),re=nt.vertexColors===!0&&!!lt.attributes.color&&lt.attributes.color.itemSize===4,oe=!!lt.attributes.tangent&&(!!nt.normalMap||nt.anisotropy>0),Yt=!!lt.morphAttributes.position,ye=!!lt.morphAttributes.normal,nn=!!lt.morphAttributes.color,Ge=Gi;nt.toneMapped&&(St===null||St.isXRRenderTarget===!0)&&(Ge=X.toneMapping);let Fe=lt.morphAttributes.position||lt.morphAttributes.normal||lt.morphAttributes.color,sn=Fe!==void 0?Fe.length:0,Xt=se.get(nt),xn=N.state.lights;if(de===!0&&(en===!0||E!==vt)){let Je=E===vt&&nt.id===ut;gt.setState(nt,E,Je)}let we=!1,_n=!1;nt.version===Xt.__version?Xt.needsLights&&Xt.lightsStateVersion!==xn.state.version||rt.isBatchedMesh&&Xt.batching===!1||!rt.isBatchedMesh&&Xt.batching===!0||rt.isBatchedMesh&&Xt.batchingColor===!0&&rt._colorsTexture===null||rt.isBatchedMesh&&Xt.batchingColor===!1&&rt._colorsTexture!==null||rt.isInstancedMesh&&Xt.instancing===!1||!rt.isInstancedMesh&&Xt.instancing===!0||rt.isSkinnedMesh&&Xt.skinning===!1||!rt.isSkinnedMesh&&Xt.skinning===!0||rt.isInstancedMesh&&Xt.instancingColor===!0&&rt.instanceColor===null||rt.isInstancedMesh&&Xt.instancingColor===!1&&rt.instanceColor!==null||rt.isInstancedMesh&&Xt.instancingMorph===!0&&rt.morphTexture===null||rt.isInstancedMesh&&Xt.instancingMorph===!1&&rt.morphTexture!==null||Xt.envMap!==Kt||nt.fog===!0&&Xt.fog!==Dt||Xt.numClippingPlanes!==void 0&&(Xt.numClippingPlanes!==gt.numPlanes||Xt.numIntersection!==gt.numIntersection)||Xt.vertexAlphas!==re||Xt.vertexTangents!==oe||Xt.morphTargets!==Yt||Xt.morphNormals!==ye||Xt.morphColors!==nn||Xt.morphTargetsCount!==sn||Xt.numLightProbeGrids!==Ma(N.state.lightProbeGridArray)?we=!0:(Xt.outputColorSpace!==Ot||Xt.toneMapping!==Ge)&&(_n=!0):(we=!0,Xt.__version=nt.version);let yn=Xt.currentProgram;(we===!0||_n===!0)&&(yn=_n===!0?Pi(nt,J,rt,Ot,Ge):_s(nt,J,rt),tt&&nt.isNodeMaterial&&tt.onUpdateProgram(nt,yn,Xt));let Sr=!1,Li=!1,Ni=!1,Le=yn.getUniforms(),rn=Xt.uniforms;if(Ct.useProgram(yn.program)&&(Sr=!0,Li=!0,Ni=!0),nt.id!==ut&&(ut=nt.id,Li=!0),Sr||vt!==E){Ct.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),Le.setValue(H,"projectionMatrix",E.projectionMatrix),Le.setValue(H,"viewMatrix",E.matrixWorldInverse);let dn=Le.map.cameraPosition;dn!==void 0&&dn.setValue(H,Vn.setFromMatrixPosition(E.matrixWorld)),fe.logarithmicDepthBuffer&&Le.setValue(H,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(nt.isMeshPhongMaterial||nt.isMeshToonMaterial||nt.isMeshLambertMaterial||nt.isMeshBasicMaterial||nt.isMeshStandardMaterial||nt.isShaderMaterial)&&Le.setValue(H,"isOrthographic",E.isOrthographicCamera===!0),vt!==E&&(vt=E,Li=!0,Ni=!0)}if(Xt.needsLights&&(xn.state.sunShadowMap.length>0&&Le.setValue(H,"sunShadowMap",xn.state.sunShadowMap,ce),xn.state.directionalShadowMap.length>0&&Le.setValue(H,"directionalShadowMap",xn.state.directionalShadowMap,ce),xn.state.spotShadowMap.length>0&&Le.setValue(H,"spotShadowMap",xn.state.spotShadowMap,ce),xn.state.pointShadowMap.length>0&&Le.setValue(H,"pointShadowMap",xn.state.pointShadowMap,ce)),rt.isSkinnedMesh){Le.setOptional(H,rt,"bindMatrix"),Le.setOptional(H,rt,"bindMatrixInverse");let Je=rt.skeleton;Je&&(Je.boneTexture===null&&Je.computeBoneTexture(),Le.setValue(H,"boneTexture",Je.boneTexture,ce))}rt.isBatchedMesh&&(Le.setOptional(H,rt,"batchingTexture"),Le.setValue(H,"batchingTexture",rt._matricesTexture,ce),Le.setOptional(H,rt,"batchingIdTexture"),Le.setValue(H,"batchingIdTexture",rt._indirectTexture,ce),Le.setOptional(H,rt,"batchingColorTexture"),rt._colorsTexture!==null&&Le.setValue(H,"batchingColorTexture",rt._colorsTexture,ce));let Xn=lt.morphAttributes;if((Xn.position!==void 0||Xn.normal!==void 0||Xn.color!==void 0)&&et.update(rt,lt,yn),(Li||Xt.receiveShadow!==rt.receiveShadow)&&(Xt.receiveShadow=rt.receiveShadow,Le.setValue(H,"receiveShadow",rt.receiveShadow)),(nt.isMeshStandardMaterial||nt.isMeshLambertMaterial||nt.isMeshPhongMaterial)&&nt.envMap===null&&J.environment!==null&&(rn.envMapIntensity.value=J.environmentIntensity),rn.dfgLUT!==void 0&&(rn.dfgLUT.value=Mv()),Li){if(Le.setValue(H,"toneMappingExposure",X.toneMappingExposure),Xt.needsLights&&Mr(rn,Ni),Dt&&nt.fog===!0&&It.refreshFogUniforms(rn,Dt),It.refreshMaterialUniforms(rn,nt,At,Ft,N.state.transmissionRenderTarget[E.id]),Xt.needsLights&&Xt.numLightProbeGrids>0){let Je=C,dn=0;for(let yi of N.state.lightProbeGridArray)yi.texture!==null&&(Je.textures[dn]=yi.texture,Je.min[dn]=yi.boundingBox.min,Je.max[dn]=yi.boundingBox.max,Je.resolution[dn]=yi.resolution,dn++);for(let yi in Je)Je[yi].length=dn;rn.probesSH.value=Je.textures,rn.probesMin.value=Je.min,rn.probesMax.value=Je.max,rn.probesResolution.value=Je.resolution}ga.upload(H,Ii(Xt),rn,ce)}if(nt.isShaderMaterial&&nt.uniformsNeedUpdate===!0&&(ga.upload(H,Ii(Xt),rn,ce),nt.uniformsNeedUpdate=!1),nt.isSpriteMaterial&&Le.setValue(H,"center",rt.center),Le.setValue(H,"modelViewMatrix",rt.modelViewMatrix),Le.setValue(H,"normalMatrix",rt.normalMatrix),Le.setValue(H,"modelMatrix",rt.matrixWorld),nt.uniformsGroups!==void 0){let Je=nt.uniformsGroups;for(let dn=0,yi=Je.length;dn<yi;dn++){let Ks=Je[dn];te.update(Ks,yn),te.bind(Ks,yn)}}return yn}function Mr(E,J){E.ambientLightColor.needsUpdate=J,E.lightProbe.needsUpdate=J,E.sunLights.needsUpdate=J,E.sunLightShadows.needsUpdate=J,E.directionalLights.needsUpdate=J,E.directionalLightShadows.needsUpdate=J,E.pointLights.needsUpdate=J,E.pointLightShadows.needsUpdate=J,E.spotLights.needsUpdate=J,E.spotLightShadows.needsUpdate=J,E.rectAreaLights.needsUpdate=J,E.hemisphereLights.needsUpdate=J}function jc(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return dt},this.getActiveMipmapLevel=function(){return at},this.getRenderTarget=function(){return St},this.setRenderTargetTextures=function(E,J,lt){let nt=se.get(E);nt.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,nt.__autoAllocateDepthBuffer===!1&&(nt.__useRenderToTexture=!1),se.get(E.texture).__webglTexture=J,se.get(E.depthTexture).__webglTexture=nt.__autoAllocateDepthBuffer?void 0:lt,nt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,J){let lt=se.get(E);lt.__webglFramebuffer=J,lt.__useDefaultFramebuffer=J===void 0},this.setRenderTarget=function(E,J=0,lt=0){St=E,dt=J,at=lt;let nt=null,rt=!1,Dt=!1;if(E){let Ot=se.get(E);if(Ot.__useDefaultFramebuffer!==void 0){Ct.bindFramebuffer(H.FRAMEBUFFER,Ot.__webglFramebuffer),Mt.copy(E.viewport),ne.copy(E.scissor),_e=E.scissorTest,Ct.viewport(Mt),Ct.scissor(ne),Ct.setScissorTest(_e),ut=-1;return}else if(Ot.__webglFramebuffer===void 0)ce.setupRenderTarget(E);else if(Ot.__hasExternalTextures)ce.rebindTextures(E,se.get(E.texture).__webglTexture,se.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let re=E.depthTexture;if(Ot.__boundDepthTexture!==re){if(re!==null&&se.has(re)&&(E.width!==re.image.width||E.height!==re.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ce.setupDepthRenderbuffer(E)}}let Vt=E.texture;(Vt.isData3DTexture||Vt.isDataArrayTexture||Vt.isCompressedArrayTexture)&&(Dt=!0);let Kt=se.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Kt[J])?nt=Kt[J][lt]:nt=Kt[J],rt=!0):E.samples>0&&ce.useMultisampledRTT(E)===!1?nt=se.get(E).__webglMultisampledFramebuffer:Array.isArray(Kt)?nt=Kt[lt]:nt=Kt,Mt.copy(E.viewport),ne.copy(E.scissor),_e=E.scissorTest}else Mt.copy(Zt).multiplyScalar(At).floor(),ne.copy(ue).multiplyScalar(At).floor(),_e=Ie;if(lt!==0&&(nt=ct),Ct.bindFramebuffer(H.FRAMEBUFFER,nt)&&Ct.drawBuffers(E,nt),Ct.viewport(Mt),Ct.scissor(ne),Ct.setScissorTest(_e),rt){let Ot=se.get(E.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+J,Ot.__webglTexture,lt)}else if(Dt){let Ot=J;for(let Vt=0;Vt<E.textures.length;Vt++){let Kt=se.get(E.textures[Vt]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+Vt,Kt.__webglTexture,lt,Ot)}}else if(E!==null&&lt!==0){let Ot=se.get(E.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Ot.__webglTexture,lt)}ut=-1};function Wn(E){let J=se.get(E);return(J.__readFormat!==E.format||J.__readType!==E.type)&&(J.__readFormat=E.format,J.__readType=E.type,J.__formatReadable=fe.textureFormatReadable(E.format),J.__typeReadable=fe.textureTypeReadable(E.type)),J}this.readRenderTargetPixels=function(E,J,lt,nt,rt,Dt,$t,Ot=0){if(!(E&&E.isWebGLRenderTarget)){xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Vt=se.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&$t!==void 0&&(Vt=Vt[$t],Array.isArray(Vt)&&(Vt=Vt[0])),Vt){Ct.bindFramebuffer(H.FRAMEBUFFER,Vt);try{let Kt=E.textures[Ot],re=Kt.format,oe=Kt.type;E.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+Ot);let Yt=Wn(Kt);if(Yt.__formatReadable===!1){xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Yt.__typeReadable===!1){xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}J>=0&&J<=E.width-nt&&lt>=0&&lt<=E.height-rt&&H.readPixels(J,lt,nt,rt,wt.convert(re),wt.convert(oe),Dt)}finally{let Kt=St!==null?se.get(St).__webglFramebuffer:null;Ct.bindFramebuffer(H.FRAMEBUFFER,Kt)}}},this.readRenderTargetPixelsAsync=async function(E,J,lt,nt,rt,Dt,$t,Ot=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Vt=se.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&$t!==void 0&&(Vt=Vt[$t],Array.isArray(Vt)&&(Vt=Vt[0])),Vt)if(J>=0&&J<=E.width-nt&&lt>=0&&lt<=E.height-rt){Ct.bindFramebuffer(H.FRAMEBUFFER,Vt);let Kt=E.textures[Ot],re=Kt.format,oe=Kt.type;E.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+Ot);let Yt=Wn(Kt);if(Yt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Yt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ye=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,ye),H.bufferData(H.PIXEL_PACK_BUFFER,Dt.byteLength,H.STREAM_READ),H.readPixels(J,lt,nt,rt,wt.convert(re),wt.convert(oe),0),H.bindBuffer(H.PIXEL_PACK_BUFFER,null);let nn=St!==null?se.get(St).__webglFramebuffer:null;Ct.bindFramebuffer(H.FRAMEBUFFER,nn);let Ge=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await Zf(H,Ge,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,ye),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,Dt),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),H.deleteBuffer(ye),H.deleteSync(Ge),Dt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,J=null,lt=0){let nt=Math.pow(2,-lt),rt=Math.floor(E.image.width*nt),Dt=Math.floor(E.image.height*nt),$t=J!==null?J.x:0,Ot=J!==null?J.y:0;ce.setTexture2D(E,0),H.copyTexSubImage2D(H.TEXTURE_2D,lt,0,0,$t,Ot,rt,Dt),Ct.unbindTexture()},this.copyTextureToTexture=function(E,J,lt=null,nt=null,rt=0,Dt=0){let $t,Ot,Vt,Kt,re,oe,Yt,ye,nn,Ge=E.isCompressedTexture?E.mipmaps[Dt]:E.image;if(lt!==null)$t=lt.max.x-lt.min.x,Ot=lt.max.y-lt.min.y,Vt=lt.isBox3?lt.max.z-lt.min.z:1,Kt=lt.min.x,re=lt.min.y,oe=lt.isBox3?lt.min.z:0;else{let Le=Math.pow(2,-rt);$t=Math.floor(Ge.width*Le),Ot=Math.floor(Ge.height*Le),E.isDataArrayTexture?Vt=Ge.depth:E.isData3DTexture?Vt=Math.floor(Ge.depth*Le):Vt=1,Kt=0,re=0,oe=0}nt!==null?(Yt=nt.x,ye=nt.y,nn=nt.z):(Yt=0,ye=0,nn=0);let Fe=wt.convert(J.format),sn=wt.convert(J.type),Xt;J.isData3DTexture?(ce.setTexture3D(J,0),Xt=H.TEXTURE_3D):J.isDataArrayTexture||J.isCompressedArrayTexture?(ce.setTexture2DArray(J,0),Xt=H.TEXTURE_2D_ARRAY):(ce.setTexture2D(J,0),Xt=H.TEXTURE_2D),Ct.activeTexture(H.TEXTURE0),Ct.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,J.flipY),Ct.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,J.premultiplyAlpha),Ct.pixelStorei(H.UNPACK_ALIGNMENT,J.unpackAlignment);let xn=Ct.getParameter(H.UNPACK_ROW_LENGTH),we=Ct.getParameter(H.UNPACK_IMAGE_HEIGHT),_n=Ct.getParameter(H.UNPACK_SKIP_PIXELS),yn=Ct.getParameter(H.UNPACK_SKIP_ROWS),Sr=Ct.getParameter(H.UNPACK_SKIP_IMAGES);Ct.pixelStorei(H.UNPACK_ROW_LENGTH,Ge.width),Ct.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Ge.height),Ct.pixelStorei(H.UNPACK_SKIP_PIXELS,Kt),Ct.pixelStorei(H.UNPACK_SKIP_ROWS,re),Ct.pixelStorei(H.UNPACK_SKIP_IMAGES,oe);let Li=E.isDataArrayTexture||E.isData3DTexture,Ni=J.isDataArrayTexture||J.isData3DTexture;if(E.isDepthTexture){let Le=se.get(E),rn=se.get(J),Xn=se.get(Le.__renderTarget),Je=se.get(rn.__renderTarget);Ct.bindFramebuffer(H.READ_FRAMEBUFFER,Xn.__webglFramebuffer),Ct.bindFramebuffer(H.DRAW_FRAMEBUFFER,Je.__webglFramebuffer);for(let dn=0;dn<Vt;dn++)Li&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,se.get(E).__webglTexture,rt,oe+dn),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,se.get(J).__webglTexture,Dt,nn+dn)),H.blitFramebuffer(Kt,re,Kt+$t,re+Ot,Yt,ye,Yt+$t,ye+Ot,H.DEPTH_BUFFER_BIT,H.NEAREST);Ct.bindFramebuffer(H.READ_FRAMEBUFFER,null),Ct.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(rt!==0||E.isRenderTargetTexture||se.has(E)){let Le=se.get(E),rn=se.get(J);Ct.bindFramebuffer(H.READ_FRAMEBUFFER,q),Ct.bindFramebuffer(H.DRAW_FRAMEBUFFER,ht);for(let Xn=0;Xn<Vt;Xn++)Li?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Le.__webglTexture,rt,oe+Xn):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Le.__webglTexture,rt),Ni?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,rn.__webglTexture,Dt,nn+Xn):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,rn.__webglTexture,Dt),rt!==0?H.blitFramebuffer(Kt,re,Kt+$t,re+Ot,Yt,ye,Yt+$t,ye+Ot,H.COLOR_BUFFER_BIT,H.NEAREST):Ni?H.copyTexSubImage3D(Xt,Dt,Yt,ye,nn+Xn,Kt,re,$t,Ot):H.copyTexSubImage2D(Xt,Dt,Yt,ye,Kt,re,$t,Ot);Ct.bindFramebuffer(H.READ_FRAMEBUFFER,null),Ct.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else Ni?E.isDataTexture||E.isData3DTexture?H.texSubImage3D(Xt,Dt,Yt,ye,nn,$t,Ot,Vt,Fe,sn,Ge.data):J.isCompressedArrayTexture?H.compressedTexSubImage3D(Xt,Dt,Yt,ye,nn,$t,Ot,Vt,Fe,Ge.data):H.texSubImage3D(Xt,Dt,Yt,ye,nn,$t,Ot,Vt,Fe,sn,Ge):E.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,Dt,Yt,ye,$t,Ot,Fe,sn,Ge.data):E.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,Dt,Yt,ye,Ge.width,Ge.height,Fe,Ge.data):H.texSubImage2D(H.TEXTURE_2D,Dt,Yt,ye,$t,Ot,Fe,sn,Ge);Ct.pixelStorei(H.UNPACK_ROW_LENGTH,xn),Ct.pixelStorei(H.UNPACK_IMAGE_HEIGHT,we),Ct.pixelStorei(H.UNPACK_SKIP_PIXELS,_n),Ct.pixelStorei(H.UNPACK_SKIP_ROWS,yn),Ct.pixelStorei(H.UNPACK_SKIP_IMAGES,Sr),Dt===0&&J.generateMipmaps===!0&&J.mipmapsAutoUpdate===!0&&H.generateMipmap(Xt),Ct.unbindTexture()},this.initRenderTarget=function(E){se.get(E).__webglFramebuffer===void 0&&ce.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?ce.setTextureCube(E,0):E.isData3DTexture?ce.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?ce.setTexture2DArray(E,0):ce.setTexture2D(E,0),Ct.unbindTexture()},this.resetState=function(){dt=0,at=0,St=null,Ct.reset(),Nt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return pi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=De._getDrawingBufferColorSpace(t),e.unpackColorSpace=De._getUnpackColorSpace()}};var Dp={type:"change"},Zu={type:"start"},Op={type:"end"},Zc=new zs,Up=new ti,bv=Math.cos(70*Iu.DEG2RAD),En=new W,Zn=2*Math.PI,ke={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Yu=1e-6,Jc=class extends go{constructor(t,e=null){super(t,e),this.state=ke.NONE,this.target=new W,this.cursor=new W,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:qs.ROTATE,MIDDLE:qs.DOLLY,RIGHT:qs.PAN},this.touches={ONE:Ys.ROTATE,TWO:Ys.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new W,this._lastQuaternion=new ni,this._lastTargetPosition=new W,this._quat=new ni().setFromUnitVectors(t.up,new W(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new ha,this._sphericalDelta=new ha,this._scale=1,this._panOffset=new W,this._rotateStart=new jt,this._rotateEnd=new jt,this._rotateDelta=new jt,this._panStart=new jt,this._panEnd=new jt,this._panDelta=new jt,this._dollyStart=new jt,this._dollyEnd=new jt,this._dollyDelta=new jt,this._dollyDirection=new W,this._mouse=new jt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=wv.bind(this),this._onPointerDown=Ev.bind(this),this._onPointerUp=Tv.bind(this),this._onContextMenu=Nv.bind(this),this._onMouseWheel=Cv.bind(this),this._onKeyDown=Pv.bind(this),this._onTouchStart=Iv.bind(this),this._onTouchMove=Lv.bind(this),this._onMouseDown=Av.bind(this),this._onMouseMove=Rv.bind(this),this._interceptControlDown=Dv.bind(this),this._interceptControlUp=Uv.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=ke.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Dp),this.update(),this.state=ke.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;En.copy(e).sub(this.target),En.applyQuaternion(this._quat),this._spherical.setFromVector3(En),this.autoRotate&&this.state===ke.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=Zn:n>Math.PI&&(n-=Zn),s<-Math.PI?s+=Zn:s>Math.PI&&(s-=Zn),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(En.setFromSpherical(this._spherical),En.applyQuaternion(this._quatInverse),e.copy(this.target).add(En),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let l=En.length();a=this._clampDistance(l*this._scale);let h=l-a;this.object.position.addScaledVector(this._dollyDirection,h),this.object.updateMatrixWorld(),r=!!h}else if(this.object.isOrthographicCamera){let l=new W(this._mouse.x,this._mouse.y,0);l.unproject(this.object);let h=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=h!==this.object.zoom;let u=new W(this._mouse.x,this._mouse.y,0);u.unproject(this.object),this.object.position.sub(u).add(l),this.object.updateMatrixWorld(),a=En.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(Zc.origin.copy(this.object.position),Zc.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Zc.direction))<bv?this.object.lookAt(this.target):(Up.setFromNormalAndCoplanarPoint(this.object.up,this.target),Zc.intersectPlane(Up,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Yu||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Yu||this._lastTargetPosition.distanceToSquared(this.target)>Yu?(this.dispatchEvent(Dp),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Zn/60*this.autoRotateSpeed*t:Zn/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){En.setFromMatrixColumn(e,0),En.multiplyScalar(-t),this._panOffset.add(En)}_panUp(t,e){this.screenSpacePanning===!0?En.setFromMatrixColumn(e,1):(En.setFromMatrixColumn(e,0),En.crossVectors(this.object.up,En)),En.multiplyScalar(t),this._panOffset.add(En)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;En.copy(s).sub(this.target);let r=En.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,a=n.width,l=n.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/l)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Zn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Zn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(Zn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-Zn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(Zn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-Zn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Zn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Zn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(t.pageX+e.x)*.5,l=(t.pageY+e.y)*.5;this._updateZoomParameters(a,l)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new jt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function Ev(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function wv(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function Tv(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Op),this.state=ke.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function Av(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case qs.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=ke.DOLLY;break;case qs.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=ke.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=ke.ROTATE}break;case qs.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=ke.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=ke.PAN}break;default:this.state=ke.NONE}this.state!==ke.NONE&&this.dispatchEvent(Zu)}function Rv(i){switch(this.state){case ke.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case ke.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case ke.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function Cv(i){this.enabled===!1||this.enableZoom===!1||this.state!==ke.NONE||(i.preventDefault(),this.dispatchEvent(Zu),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Op))}function Pv(i){this.enabled!==!1&&this._handleKeyDown(i)}function Iv(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Ys.ROTATE:if(this.enableRotate===!1){this.state=ke.NONE;break}this._handleTouchStartRotate(i),this.state=ke.TOUCH_ROTATE;break;case Ys.PAN:if(this.enablePan===!1){this.state=ke.NONE;break}this._handleTouchStartPan(i),this.state=ke.TOUCH_PAN;break;default:this.state=ke.NONE}break;case 2:switch(this.touches.TWO){case Ys.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=ke.TOUCH_DOLLY_PAN;break;case Ys.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=ke.TOUCH_DOLLY_ROTATE;break;default:this.state=ke.NONE}break;default:this.state=ke.NONE}this.state!==ke.NONE&&this.dispatchEvent(Zu)}function Lv(i){switch(this._trackPointer(i),this.state){case ke.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case ke.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case ke.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case ke.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=ke.NONE}}function Nv(i){this.enabled!==!1&&i.preventDefault()}function Dv(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Uv(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Ov=`
.grel{position:relative;width:100%;background:#fff;border:1px solid #e4e4e4;overflow:hidden;touch-action:none}
.grel canvas{display:block}
.grel .lbs{position:absolute;inset:0;pointer-events:none;overflow:hidden}
.grel .lb{position:absolute;left:0;top:0;white-space:nowrap}
.grel .ldr{position:absolute;left:0;top:0;height:1px;background:rgba(20,20,20,.75);box-shadow:0 0 0 1px rgba(255,255,255,.55);transform-origin:0 50%;pointer-events:none;display:none}
.grel .nl{font:bold 12.5px Helvetica,Arial,sans-serif;color:#111;text-shadow:0 0 3px #fff,0 0 3px #fff,0 0 3px #fff}
.grel .lb.on,.grel .lb:hover,.grel .lb.tfoc{filter:none!important}.grel .lb.tfoc{background:#fff;border-radius:5px;padding:1px 4px;box-shadow:0 0 0 2px #fff,0 0 12px 4px rgba(255,255,255,.95);z-index:5}
.grel .tourbar .tpn{font:14px Questrial,Helvetica,Arial,sans-serif;padding:8px 14px;border-radius:20px;background:#fff;border:1px solid #222;display:none}
.grel .ql{font:bold 12px Helvetica,Arial,sans-serif;background:#111;color:#fff;padding:2px 5px}
.grel .pl{font:bold 13px Helvetica,Arial,sans-serif;letter-spacing:.1em;color:#111;text-shadow:0 0 3px #fff,0 0 3px #fff,0 0 4px #fff}
.grel .side{font:bold 17.5px Helvetica,Arial,sans-serif;letter-spacing:.14em;color:#1f6f66;text-shadow:0 0 3px #fff,0 0 3px #fff}.grel .side.hd{color:#8a2a22}@media(max-width:560px){.grel .side{font-size:12px;letter-spacing:.08em}}.grel .side.ax{color:#333}.grel .lb.hit{pointer-events:auto;cursor:pointer}.grel .tip{position:absolute;display:none;z-index:4;max-width:340px;max-height:60%;overflow:auto;background:#222;color:#fff;font:13px/1.45 Questrial,Helvetica,Arial,sans-serif;padding:8px 10px;border-radius:2px;box-shadow:0 2px 8px rgba(0,0,0,.3)}.grel .tip b{display:block;margin-bottom:3px}.grel .tip .sm{opacity:.75;font-size:12px;margin-top:4px}
.grel .rdm{font:bold 12px Helvetica,Arial,sans-serif;color:#fff;background:#111;width:22px;height:22px;line-height:20px;text-align:center;border-radius:50%;border:2px solid #fff;box-shadow:0 1px 3px rgba(0,0,0,.4)}
.grel .clt{font:600 12px Helvetica,Arial,sans-serif;color:#111;background:#fff;border:1.5px solid #111;border-radius:999px;padding:3px 9px 3px 3px;display:inline-flex;align-items:center;gap:6px;box-shadow:0 1px 3px rgba(0,0,0,.25);transition:opacity .15s}.grel .clt i{font-style:normal;width:20px;height:20px;border-radius:50%;display:inline-flex;align-items:center;justify-content:center;font-size:11px;font-weight:700}
.grel .rdm.on{background:#7a1d12;transform:scale(1.25)}
.grel .wn{font:bold 11px Helvetica,Arial,sans-serif;min-width:18px;height:18px;line-height:15px;padding:0 3px;text-align:center;border-radius:9px;border:1.5px solid #fff;box-shadow:0 1px 2px rgba(0,0,0,.45)}.grel .wl{font:bold 14px Helvetica,Arial,sans-serif;width:26px;height:26px;line-height:22px;text-align:center;border-radius:50%;border:2px solid #fff;box-shadow:0 1px 3px rgba(0,0,0,.45)}.grel .bt{position:absolute;top:8px;background:#fff;border:1px solid #222;font:12px Questrial,Helvetica,Arial,sans-serif;padding:4px 9px;cursor:pointer;z-index:3}
.grel.fs{position:fixed;inset:0;z-index:2147483000;border:0}.grel .grfs{display:none!important}.grel.fs .grfs,.grel.cfs .grfs{display:block!important}.grel .fsleg{position:absolute;top:0;bottom:0;left:0;width:min(340px,86vw);background:rgba(255,255,255,.82);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);border-right:1px solid #ddd;padding:52px 14px 14px;overflow:auto;z-index:4;transform:translateX(0);transition:transform .2s}.grel .fsleg.shut{transform:translateX(-100%)}.grel .fsleg .grleg{margin:0}.grel .fslb{position:absolute;top:8px;left:8px;z-index:5;background:#fff;border:1px solid #222;font:12px Questrial,Helvetica,Arial,sans-serif;padding:4px 9px;cursor:pointer}.grel .brand{position:absolute;top:auto;left:auto;width:auto;height:auto;pointer-events:none;right:12px;bottom:10px;z-index:3;font:12px Questrial,Helvetica,Arial,sans-serif;letter-spacing:.12em;color:#333;background:rgba(255,255,255,.75);padding:3px 8px}.grel .brand b{font-weight:700}
.grel .tourcap{position:absolute;left:12px;right:12px;top:48px;z-index:3;max-width:640px;background:rgba(255,255,255,.96);border:1px solid #222;box-shadow:0 2px 10px rgba(0,0,0,.25);padding:12px 16px 12px;font:17px/1.5 Questrial,Helvetica,Arial,sans-serif;color:#111;display:none;pointer-events:none}.grel .tourcap .ta{font-size:12.5px;letter-spacing:.14em;font-weight:700;color:#555}.grel .tourcap .tm{font-size:15px;line-height:1.45;color:#333;margin:4px 0 8px;padding:0 0 8px;border-bottom:1px solid #ddd}.grel .tourcap .tt{font-weight:700;font-size:20px;line-height:1.3;margin:3px 0 4px}.grel .tourcap .tp{height:4px;background:#e4e1d8;margin-top:10px}.grel .fslay{position:absolute;top:46px;z-index:4;margin:0!important;padding:8px 10px;background:rgba(255,255,255,.88);border:1px solid #ccc;display:flex;flex-wrap:wrap;gap:6px;align-items:center}.grel .fslay .lhelp{display:none}.grel.touring .fslay{display:none!important}.grel .tourbar{position:absolute;bottom:44px;left:50%;transform:translateX(-50%);z-index:4;display:flex;gap:10px;align-items:center}.grel .tourbar .bt{position:static}.grel .tourbar .tpb{font:bold 17px Questrial,Helvetica,Arial,sans-serif;padding:11px 24px 11px 20px;background:#111;color:#fff;border:2px solid #fff;border-radius:28px;box-shadow:0 2px 10px rgba(0,0,0,.35);letter-spacing:.02em}.grel .tourbar .tpb::before{content:'\\25B6';display:inline-block;margin-right:10px;font-size:14px}.grel .tourbar .tpb[data-st=pause]::before{content:'\\275A\\275A';font-size:12px;letter-spacing:-2px}.grel .tourbar .tpb:hover{background:#7a1d12}.grel .tourbar .tpe{font:14px Questrial,Helvetica,Arial,sans-serif;padding:8px 14px;border-radius:20px;background:#fff;border:1px solid #222;display:none}.grel .tourcap .tp i{display:block;height:3px;background:#111;width:0}
.grel .walkbar{display:flex;gap:8px;align-items:center;margin-top:9px}
.grel .walkbar .bt{position:static;font:14px Questrial,Helvetica,Arial,sans-serif;padding:7px 14px;border-radius:18px;background:#fff;border:1px solid #222}
.grel .walkbar .bt.wnx{background:#111;color:#fff;border-color:#fff;font-weight:700;box-shadow:0 2px 8px rgba(0,0,0,.3)}
.grel .walkbar .bt:disabled{opacity:.35;cursor:default}
.grel .bt.wgo{font-weight:700;background:#111;color:#fff;border-color:#111}
.grel .wad{position:absolute;top:10px;left:50%;transform:translateX(-50%);z-index:4;display:flex;flex-direction:column;align-items:center;gap:5px;pointer-events:none}.grel .wad>*{pointer-events:auto}.grel .wadt{font:13px Questrial,Helvetica,Arial,sans-serif;letter-spacing:.08em;color:#111;background:rgba(255,255,255,.9);padding:2px 10px;border-radius:10px}.grel .wad .bt.wgo{font:700 15px Questrial,Helvetica,Arial,sans-serif;padding:9px 20px;border-radius:22px;box-shadow:0 2px 10px rgba(0,0,0,.3);animation:wadp 1.6s ease-in-out 3}.grel.walking .wad{display:none!important}@media (max-width:620px){.grel .wad{top:40px}}@media (prefers-reduced-motion:reduce){.grel .wad .bt.wgo{animation:none}}@keyframes wadp{0%,100%{box-shadow:0 2px 10px rgba(0,0,0,.3),0 0 0 0 rgba(242,180,0,.75)}50%{box-shadow:0 2px 10px rgba(0,0,0,.3),0 0 0 9px rgba(242,180,0,0)}}
.grel.console .bt{display:none!important}.grel.console .walkbar .bt{display:inline-block!important}.grel.console .walkbar .bt.wnts{margin-left:auto}.grel.console .walkbar .bt.off{display:none!important}.grel .tourcap .wrow{display:flex;gap:10px 26px;align-items:flex-start}.grel .tourcap .wrow>.tx{flex:1 1 56%;min-width:0}.grel .tourcap .wrow>.wbk{flex:1 1 44%;min-width:0;margin:3px 0 0!important;padding:0 0 0 18px!important;border-top:0!important;border-left:1px solid #ddd}@media (max-width:900px){.grel .tourcap .wrow{flex-direction:column}.grel .tourcap .wrow>.wbk{padding:6px 0 0!important;border-left:0;border-top:1px solid #eee!important}}.grel.console .grfs.fslb{top:10px;left:10px}
.grel.console .tourcap{left:0!important;right:0!important;bottom:0!important;top:auto!important;max-width:none!important;max-height:none!important;overflow:visible!important;border-width:1px 0 0!important;box-shadow:0 -2px 10px rgba(0,0,0,.08)!important;padding:8px 18px 10px!important;background:#fff!important;font-size:15px!important}
.grel.console .tourcap .wk{order:0;margin:0 0 6px;padding:0 0 6px;border-top:0;border-bottom:1px solid #ddd;font-size:13px}.grel.console .tourcap .ta{font-size:12px;margin:0 0 2px}
.grel.console .tourcap .tx{max-height:none!important;overflow:visible!important;font-size:16px!important;line-height:1.5!important;color:#111!important;}
.grel .tourcap .wbr{margin:8px 0 0;border-left:4px solid #111;padding:2px 0 2px 10px}.grel .tourcap .wbrh{font-size:12px;font-weight:700;letter-spacing:.12em;color:#111;margin:0 0 3px}.grel .tourcap .wbrr{display:flex;gap:8px;margin:2px 0;font-size:14.5px;line-height:1.4}.grel .tourcap .wbrr b{flex:0 0 92px;font-size:11.5px;letter-spacing:.1em;padding-top:2px}.grel .tourcap .tx>p{margin:0}.grel .tourcap .wk span{cursor:pointer}.grel .tourcap .wk span:hover{text-decoration:underline}.grel .walkbar .bt.wpl{min-width:84px}.grel.console .walkbar .bt.wpl,.grel.console .walkbar .bt:not(.wend):not(.wnts){display:none!important}.grel.console .walkbar .bt.wnts.off{display:inline-block!important;visibility:hidden}.grel .walkbar .wsld{flex:1 1 auto;min-width:160px;margin:6px 14px 6px 0;height:22px;-webkit-appearance:none;appearance:none;background:transparent;cursor:pointer}.grel .walkbar .wsld::-webkit-slider-runnable-track{height:6px;border-radius:3px;background:linear-gradient(to right,#f2b400 var(--p,0%),#dedad0 var(--p,0%))}.grel .walkbar .wsld::-moz-range-track{height:6px;border-radius:3px;background:#dedad0}.grel .walkbar .wsld::-moz-range-progress{height:6px;border-radius:3px;background:#f2b400}.grel .walkbar .wsld::-webkit-slider-thumb{-webkit-appearance:none;width:20px;height:20px;margin-top:-7px;border-radius:50%;background:#111;border:3px solid #fff;box-shadow:0 1px 4px rgba(0,0,0,.4)}.grel .walkbar .wsld::-moz-range-thumb{width:16px;height:16px;border-radius:50%;background:#111;border:3px solid #fff}.grel .tourcap .wbr{display:grid;grid-template-columns:repeat(2,minmax(0,560px));justify-content:start;gap:3px 36px}.grel .tourcap .wbrh{grid-column:1/-1}@media (max-width:900px){.grel .tourcap .wbr{grid-template-columns:1fr}}.grel.console .walkbar .bt.wend{position:absolute;top:6px;right:12px;margin:0;padding:2px 9px;border:0;background:none;box-shadow:none;font-size:18px;line-height:1;color:#555}.grel.console .walkbar .bt.wend:hover{color:#111}.grel.console .walkbar .bt.wnts{border:0;background:none;box-shadow:none;text-decoration:underline;color:#444;padding:4px 2px}.grel .tourcap .wplb{position:absolute;left:0;right:0;top:0;height:4px;background:#e6e3da;display:none}.grel .tourcap .wplb i{display:block;height:100%;width:0;background:#f2b400}.grel .tourcap .wbk:empty{display:none}.grel .tourcap .wbk{margin:6px 0 0;padding:6px 0 0;border-top:1px solid #eee;font-size:14px;line-height:1.45;color:#333}.grel .tourcap .wb1{margin:2px 0}.grel .tourcap .wtold{margin:8px 0 0;border-left:4px solid #999;padding:2px 0 2px 10px}.grel .tourcap .wtold p{margin:0;font-size:14.5px;line-height:1.45;color:#333}.grel .tourcap .wnq{margin:6px 0 0;padding:2px 0 2px 10px;border-left:4px solid #999;font-size:15px;line-height:1.45}.grel .tourcap .wnq b{font-size:12px;letter-spacing:.08em;margin-right:6px}.grel .tourcap .wnq .wne{display:inline-block;width:10px;height:10px;border-radius:50%;margin:0 4px 0 0}.grel .tourcap .wbl{font-size:12px;font-weight:700;letter-spacing:.12em;color:#111;margin-right:5px}
.grel .tourcap .wah p{margin:0 0 6px}.grel .tourcap .wdh{font-size:13px;font-weight:700;letter-spacing:.12em;color:#111;margin:0 0 3px}.grel .tourcap .wnt{font-size:13px;color:#777}.grel .tourcap .wfb{margin:4px 0 8px;max-width:760px}.grel .tourcap .wfbh{font-size:11.5px;font-weight:700;letter-spacing:.12em;color:#555;margin-bottom:3px}.grel .tourcap .wfbb{display:flex;height:16px;border:1px solid #222}.grel .tourcap .wfbb i{display:block;height:100%;transition:width .5s}.grel .tourcap .wfbl{display:flex;flex-wrap:wrap;gap:4px 14px;font-size:13px;margin-top:4px}.grel .tourcap .wfbl em{display:inline-block;width:11px;height:11px;margin-right:5px;vertical-align:-1px;border:1px solid rgba(0,0,0,.25)}
.grel .wnp{display:none;position:absolute;right:12px;top:12px;z-index:7;width:min(440px,calc(100% - 24px));max-height:calc(100% - 300px);min-height:80px;overflow:auto;background:#fff;border:1px solid #222;box-shadow:0 2px 10px rgba(0,0,0,.2);padding:10px 14px;font:14px/1.45 Questrial,Helvetica,Arial,sans-serif;color:#111}.grel.walking .wnp.on{display:block}.grel .wnph{font-size:11.5px;font-weight:700;letter-spacing:.12em;color:#555;margin-bottom:6px}.grel .wnr{margin:0 0 6px}.grel .wne{display:inline-block;width:10px;height:10px;border-radius:50%;margin:0 4px 0 2px;vertical-align:0}
.grel.walking .tourcap{display:block!important;pointer-events:auto;z-index:6;top:44px;max-width:min(620px,calc(100% - 24px));font-size:15px;padding:9px 13px}
.grel.walking .tourcap .tt{font-size:17px}
.grel.walking .tourcap .tx{font-size:14px;line-height:1.4;color:#333;max-height:4.3em;overflow:hidden}
.grel .tourcap .wk{display:flex;flex-wrap:wrap;gap:3px 2px;margin-top:8px;padding-top:7px;border-top:1px solid #ddd;font:12px/1.2 Helvetica,Arial,sans-serif}
.grel .tourcap .wk span{cursor:pointer;padding:2px 5px;border-radius:9px;border:1px solid #bbb;color:#888;background:#fff;white-space:nowrap}
.grel .tourcap .wk span.dn{color:#111;border-color:#111}
.grel .tourcap .wk span.at{color:#111;background:#f2b400;border-color:#111;font-weight:700}
.grel .tourcap .wk span.fr{color:#fff;background:#111;border-color:#111;font-weight:700}
.grel .tourcap .wk i{color:#999;font-style:normal;padding:2px 0}
.grel.capdock:not(.fs):not(.cfs){height:auto!important}.grel.capdock:not(.fs):not(.cfs) .tourcap{position:relative!important;left:0!important;right:auto!important;top:auto!important;max-width:none!important;margin:0;box-shadow:none;border-width:1px 0 0;background:#fff}
.grel.capdock.fs{align-items:flex-start!important}.grel.capdock.fs .tourcap,.grel.capdock.cfs .tourcap{top:auto!important;bottom:8px;right:12px;max-width:none!important;max-height:40vh;overflow:auto;box-shadow:none;padding:8px 12px;font-size:14px}
.grel.capdock .tourcap .wk{flex-wrap:nowrap;overflow-x:auto;scrollbar-width:thin;padding-bottom:4px}.grel.capdock .tourcap .tx{max-height:2.9em}.grel.capdock .tourcap .tt{font-size:16px}
.grel .dlm{position:absolute;top:44px;right:8px;z-index:7;background:#fff;border:1px solid #222;box-shadow:0 2px 10px rgba(0,0,0,.2);display:flex;flex-direction:column;min-width:220px}.grel .dlm button{border:0;border-top:1px solid #e4e4e4;background:#fff;color:#111;text-align:left;padding:10px 14px;font:14px Questrial,Helvetica,Arial,sans-serif;cursor:pointer}.grel .dlm button:first-child{border-top:0}.grel .dlm button:hover{background:#f1efe9}.grel .dlm .dlh{padding:8px 14px 2px;font:11px Helvetica,Arial,sans-serif;letter-spacing:.12em;color:#666}
.grel .recb{position:absolute;top:10px;left:50%;transform:translateX(-50%);z-index:8;background:#b3261e;color:#fff;font:bold 12px Helvetica,Arial,sans-serif;letter-spacing:.08em;padding:5px 12px;border-radius:14px;display:none}.grel.recording .recb{display:block}
.grbrand{text-align:right;margin:5px 2px 0;font:12px Questrial,Helvetica,Arial,sans-serif;letter-spacing:.12em;color:#333}.grbrand b{font-weight:700}
.grel .attr{position:absolute;left:6px;bottom:4px;z-index:3;font:10px Helvetica,Arial,sans-serif;color:#333;background:rgba(255,255,255,.75);padding:1px 6px;pointer-events:none}.grel .busy{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;color:#888;font:13px Questrial,Helvetica,Arial,sans-serif}
.grel .rtog{display:inline-flex;padding:0!important;overflow:hidden;border-radius:14px}.grel .rtog button{border:0;background:#fff;color:#111;font:12px Questrial,Helvetica,Arial,sans-serif;padding:4px 10px;cursor:pointer;white-space:nowrap}.grel .rtog button+button{border-left:1px solid #222}.grel .rtog button.on{background:#111;color:#fff;font-weight:700;cursor:default}.grel .rbar{flex-wrap:wrap;justify-content:flex-end;max-width:calc(100% - 16px)}@media(max-width:560px){.grel .rbar .bt{font-size:11px;padding:3px 7px}.grel .rtog button{font-size:11px;padding:4px 8px}}
.grleg{margin:8px 0 2px;font-size:12.5px;line-height:1.45;color:#333}
.grleg .r{display:flex;gap:8px;align-items:flex-start;margin:3px 0}
.grleg i{flex:0 0 26px;height:12px;border-radius:2px;margin-top:2px;border:1px solid #ccc}
.grleg b{letter-spacing:.12em;font-size:11px;display:block;margin:6px 0 2px}
.grleg .grlf>summary{cursor:pointer;font-size:12.5px;color:#666;text-decoration:underline;margin:2px 0}`;function Xe(i,t){let e=i*374761393+t*668265263;return e=(e^e>>>13)*1274126177,((e^e>>>16)>>>0)/4294967295}function Jn(i,t){let e=Math.floor(i),n=Math.floor(t),s=i-e,r=t-n,a=s*s*(3-2*s),l=r*r*(3-2*r),h=Xe(e,n),u=Xe(e+1,n),f=Xe(e,n+1),p=Xe(e+1,n+1);return h+(u-h)*a+(f-h)*l+(h-u-f+p)*a*l}function oi(i,t,e=5){let n=0,s=.5,r=1;for(let a=0;a<e;a++)n+=s*Jn(i*r,t*r),r*=2.03,s*=.5;return n}function Fv(i,t,e=4){let n=0,s=.5,r=1;for(let a=0;a<e;a++){let l=1-Math.abs(Jn(i*r,t*r)*2-1);n+=s*l*l,r*=2.1,s*=.5}return n}var Ee=(i,t,e)=>{let n=Math.min(1,Math.max(0,(e-i)/(t-i)));return n*n*(3-2*n)},gn=(i,t,e)=>[i[0]+(t[0]-i[0])*e,i[1]+(t[1]-i[1])*e,i[2]+(t[2]-i[2])*e];function Bv(i,t){let[e,n,s]=i.map(y=>y/255),r=Math.max(e,n,s),a=Math.min(e,n,s),l=(r+a)/2,h=0,u=0,f=r-a;f>1e-6&&(h=l>.5?f/(2-r-a):f/(r+a),u=r===e?(n-s)/f+(n<s?6:0):r===n?(s-e)/f+2:(e-n)/f+4,u/=6),h=Math.min(1,h*1.5+.08),l=t?Math.min(.36,Math.max(.24,l)):Math.min(.62,Math.max(.42,l));let p=l<.5?l*(1+h):l+h-l*h,m=2*l-p,d=y=>(y=(y+1)%1,y<1/6?m+(p-m)*6*y:y<.5?p:y<2/3?m+(p-m)*(2/3-y)*6:m);return[d(u+1/3)*255,d(u)*255,d(u-1/3)*255]}var $c=new Map;function kv(i){let t=0;for(let e=0;e<i.hn.length;e+=97)t+=i.hn[e]*(e+1);return(i.dataView&&i.place?"dv|":i.plain&&i.place?"pl|":"")+i.VX+","+i.VY+","+i.notes.length+","+t.toFixed(4)+","+i.notes.map(e=>e.k+":"+e.e+":"+Math.round(e.x)+":"+Math.round(e.y)).join(";")}function Kc(i,t){if(!document.getElementById("gsm-relcss")){let o=document.createElement("style");o.id="gsm-relcss",o.textContent=Ov,document.head.appendChild(o)}let e=t.VX,n=t.VY,s=t.CX,r=t.CY,a=(e-1)*s,l=(n-1)*r,h=58,u=.45,f=t.place||null,p=f&&!t.dataView?f:null,m=!!(f&&!p),d=document.createElement("div");d.className="grel pnet",i.appendChild(d);let y=document.createElement("div");y.className="lbs",d.appendChild(y);let T=document.createElement("div");T.className="attr",T.style.display="none",T.textContent="Imagery \xA9 Esri, Maxar, Earthstar Geographics, and the GIS User Community \xB7 Powered by Esri",d.appendChild(T);let _=document.createElement("div");_.className="busy",_.textContent="Building the landscape\u2026",d.appendChild(_);let x=document.createElement("div");x.className="grbrand",x.innerHTML="<b>THE BEAR CANYON METHOD</b> \xB7 BY OPERATIONAL COHERENCE",i.appendChild(x);let R=document.createElement("div");R.className="grleg",i.appendChild(R);function O(o,c,g){let M=Math.max(0,Math.min(e-1.001,c/s)),b=Math.max(0,Math.min(n-1.001,g/r)),w=M|0,P=b|0,F=M-w,k=b-P,D=(U,Z)=>o[Z*e+U];return D(w,P)*(1-F)*(1-k)+D(w+1,P)*F*(1-k)+D(w,P+1)*(1-F)*k+D(w+1,P+1)*F*k}let C=12,z=28,N=24,v=65,A=(t.notes||[]).filter(o=>o.e!=null),Q=(o,c)=>{let g=1e9;for(let M of A){let b=(M.x-o)**2+(M.y-c)**2;b<g&&(g=b)}return Math.sqrt(g)},X=220,$=Math.max(2,Math.round(X*l/a)),tt=new Float32Array(X*$);if(!p&&A.length)for(let o=0;o<$;o++)for(let c=0;c<X;c++)tt[o*X+c]=Q(c/(X-1)*a,o/($-1)*l);let ct=(o,c)=>{let g=Math.max(0,Math.min(X-1.001,o/a*(X-1))),M=Math.max(0,Math.min($-1.001,c/l*($-1))),b=g|0,w=M|0,P=g-b,F=M-w,k=(D,U)=>tt[U*X+D];return k(b,w)*(1-P)*(1-F)+k(b+1,w)*P*(1-F)+k(b,w+1)*(1-P)*F+k(b+1,w+1)*P*F},q=(o,c)=>p||!A.length?1:1-Ee(C,z,ct(o,c)),ht=(o,c)=>p||!A.length?1:1-Ee(N,v,ct(o,c)),dt=0;if(!p)if(t.__hneu!=null)dt=t.__hneu;else{let o=Array.from(t.hn).sort((c,g)=>c-g);dt=o[o.length>>1]}let at=(o,c)=>{let g=O(t.hn,o,c)*h;if(p)return g;let M=ht(o,c);return M>.999?g:g*M+(dt*h+(oi(o*.02+40,c*.02-9,3)-.5)*9)*(1-M)},St=p?156543.03392*Math.cos(Math.atan(Math.sinh(Math.PI*(1-2*(p.Y0+l/2/p.k)/256))))/p.k:1,ut=p&&p.elev&&p.elev.hi>p.elev.lo?(p.elev.hi-p.elev.lo)/St:0,vt=ut?Math.max(1,Math.min(2.5,140/ut)):2.5,Mt=vt>1.05?"with heights exaggerated "+Math.round(vt*10)/10+"\xD7 so its slopes and benches show":"true to scale";function ne(o,c){let g=Math.floor(o),M=Math.floor(c),b=9,w=9,P=0;for(let F=-1;F<=1;F++)for(let k=-1;k<=1;k++){let D=g+F,U=M+k,Z=D+Xe(D,U)-o,V=U+Xe(U+71,D+13)-c,Y=Z*Z+V*V;Y<b?(w=b,b=Y,P=Xe(D+5,U+3)):Y<w&&(w=Y)}return[Math.sqrt(b),Math.sqrt(w),P]}let _e=6,xt=(o,c,g)=>{let M=g/_e+o*.025-c*.012+(oi(o*.05+11,c*.05,3)-.5)*1.8;return M+.3*Math.sin(M*2.1+1.3)+.12*Math.sin(M*4.7)};function Gt(o,c){if(p)return p.elev?p.elev(o,c)/St*vt:0;let g=.6,M=(at(o+g,c)-at(o-g,c))/(2*g),b=(at(o,c+g)-at(o,c-g))/(2*g),w=Math.hypot(M,b),P=Ee(.25,1.1,w),F=w>1e-4?-b/w:1,k=w>1e-4?M/w:0,D=o*F+c*k,U=(o*M+c*b)/(w||1),Z=(Fv(D*.18+Jn(o*.04,c*.04)*2,U*.025,3)-.4)*1.6*P,V=at(o,c),Y=xt(o,c,V),K=Math.floor(Y),G=Y-K,L=.2+.8*Ee(.55,.7,Xe(K+77,31)*.6+Jn(o*.035+K*1.7,c*.035-K*.9)*.7),it=Ee(.5,1.25,w)*Ee(.2,.45,oi(D*.07+K*3.7,U*.05+5,3)),ft=(Ee(.68,.9,G)-G+.29)*_e*.95*it*L;return V+Z*(1-.5*it)+ft+(oi(o*.08+3,c*.08+7,4)-.5)*1.1*(1-.8*it)+(oi(o*.35,c*.35,3)-.5)*.3*(1-.6*it)}let Qt=p?2:3,Ft=Qt*(e-1)+1,At=Qt*(n-1)+1,pe=kv(t),ln=$c.has(pe),Zt=$c.get(pe)||{},ue=Zt.hGrid||new Float32Array(Ft*At),Ie=1e9;if(!Zt.hGrid)for(let o=0;o<At;o++)for(let c=0;c<Ft;c++){let g=Gt(c/(Ft-1)*a,o/(At-1)*l);ue[o*Ft+c]=g}for(let o=0;o<ue.length;o++)ue[o]<Ie&&(Ie=ue[o]);Zt.hGrid=ue,$c.set(pe,Zt);let me=Ie-7;function Bt(o,c){let g=Math.max(0,Math.min(Ft-1.001,o/a*(Ft-1))),M=Math.max(0,Math.min(At-1.001,c/l*(At-1))),b=g|0,w=M|0,P=g-b,F=M-w,k=(D,U)=>ue[U*Ft+D];return k(b,w)*(1-P)*(1-F)+k(b+1,w)*P*(1-F)+k(b,w+1)*(1-P)*F+k(b+1,w+1)*P*F}let de=t.emo.length,en=t.emo.map(o=>/accept/i.test(o[0])?0:/indiff/i.test(o[0])?1:/distrust/i.test(o[0])?2:/aggress/i.test(o[0])?3:4),qe=en.indexOf(4),Vn=t.notes.filter(o=>o.e!=null),Ye=t.emo.map((o,c)=>Bv(o[1],c===qe)),hn=en.indexOf(1),Rn=[];if(hn>=0&&!p){let o=Vn.filter(b=>b.e===hn),c=o.map((b,w)=>w),g=b=>c[b]===b?b:c[b]=g(c[b]),M=[];for(let b=0;b<o.length;b++)for(let w=b+1;w<o.length;w++)M.push([Math.hypot(o[b].x-o[w].x,o[b].y-o[w].y),b,w]);M.sort((b,w)=>b[0]-w[0]).forEach(([b,w,P])=>{b>95||g(w)===g(P)||(c[g(w)]=g(P),Rn.push([o[w].x,o[w].y,o[P].x,o[P].y]))})}let On=(o,c)=>{let g=0;return Rn.forEach(([M,b,w,P])=>{let F=w-M,k=P-b,D=Math.max(0,Math.min(1,((o-M)*F+(c-b)*k)/(F*F+k*k||1))),U=(M+D*F-o)**2+(b+D*k-c)**2;g+=2.4*Math.exp(-U/(2*8*8))}),g},H={w:150};H.h=Math.round(H.w*l/a),H.a=new Float32Array(H.w*H.h*(de+3));for(let o=0;o<H.h;o++)for(let c=0;c<H.w;c++){let g=c/(H.w-1)*a,M=o/(H.h-1)*l,b=new Float32Array(de),w=(o*H.w+c)*(de+3);Vn.forEach(G=>{b[G.e]+=Math.exp(-((G.x-g)**2+(G.y-M)**2)/(2*26*26))}),Rn.length&&(b[hn]+=On(g,M));let P=0,F=0;for(let G=0;G<de;G++){let L=(b[G]*(G===qe?1.6:1))**2.2;H.a[w+G]=L,F+=L,P+=b[G]}for(let G=0;G<de;G++)H.a[w+G]/=F||1;H.a[w+de]=Ee(.04,.5,P),H.a[w+de+2]=Rn.length?Ee(.9,2,On(g,M)):0;let k=[...b.keys()].sort((G,L)=>b[L]-b[G]),D=k[0],U=k[1],Z=b[D],V=b[U];H.a[w+de+1]=Math.abs(en[D]-en[U])<2||en[D]===1||en[U]===1||V<.03?0:Ee(.22,.42,V/(Z+V));let Y=-1,K=0;if(Vn.forEach(G=>{let L=Math.exp(-((G.x-g)**2+(G.y-M)**2)/128);L>K&&(K=L,Y=G.e)}),Y>=0){let G=Ee(.25,.7,K)*(1-H.a[w+Y]);if(G>.001){for(let L=0;L<de;L++)H.a[w+L]=H.a[w+L]*(1-G)+(L===Y?G:0);H.a[w+de+1]*=1-G,Y!==hn&&(H.a[w+de+2]*=1-G),H.a[w+de]=Math.max(H.a[w+de],G)}}{let G=q(g,M);H.a[w+de]*=G,H.a[w+de+1]*=G}}function Fn(o,c){let g=Math.min(H.w-1.001,o/a*(H.w-1)),M=Math.min(H.h-1.001,c/l*(H.h-1)),b=g|0,w=M|0,P=g-b,F=M-w,k=(Z,V,Y)=>H.a[(V*H.w+Z)*(de+3)+Y],D=Z=>k(b,w,Z)*(1-P)*(1-F)+k(b+1,w,Z)*P*(1-F)+k(b,w+1,Z)*(1-P)*F+k(b+1,w+1,Z)*P*F,U=[0,0,0];for(let Z=0;Z<de;Z++){let V=D(Z);U=[U[0]+Ye[Z][0]*V,U[1]+Ye[Z][1]*V,U[2]+Ye[Z][2]*V]}return[U,D(de),D(de+1),D(de+2)]}let ie=p?2560:1600,fe=Math.round(ie*l/a),Ct=t.__into||null,We=Ct?Ct.tcv:Zt.tcv||document.createElement("canvas");!Ct&&!Zt.tcv&&(We.width=ie,We.height=fe);let se=p?null:Ct?Ct.ncv:Zt.ncv||document.createElement("canvas");se&&!Ct&&!Zt.ncv&&(se.width=ie,se.height=fe);let ce=p?null:Ct?Ct.mcv:Zt.mcv||document.createElement("canvas");ce&&!Ct&&!Zt.mcv&&(ce.width=ie,ce.height=fe);let I=Qt,S=Math.floor((Ft-1)/I)+1,st=Math.floor((At-1)/I)+1,bt=Zt.hao||new Float32Array(S*st);if(!p&&!Zt.hao)for(let o=0;o<st;o++)for(let c=0;c<S;c++){let g=Math.min(a,c*I/(Ft-1)*a),M=Math.min(l,o*I/(At-1)*l),b=Bt(g,M),w=0;for(let P=0;P<8;P++){let F=P*Math.PI/4+.3,k=Math.cos(F),D=Math.sin(F),U=0;for(let Z of[1.5,3,5,8,12,17,24]){let V=g+k*Z,Y=M+D*Z;if(V<0||Y<0||V>a||Y>l)break;U=Math.max(U,(Bt(V,Y)-b)/Z)}w+=U/Math.sqrt(1+U*U)}bt[o*S+c]=w/8}p||(Zt.hao=bt);let yt=(o,c)=>{let g=Math.max(0,Math.min(S-1.001,o/a*(Ft-1)/I)),M=Math.max(0,Math.min(st-1.001,c/l*(At-1)/I)),b=g|0,w=M|0,P=g-b,F=M-w,k=(D,U)=>bt[U*S+D];return k(b,w)*(1-P)*(1-F)+k(b+1,w)*P*(1-F)+k(b,w+1)*(1-P)*F+k(b+1,w+1)*P*F};function It(o,c,g){c=c||[[0,0,ie,fe]],g=g||{};let M=We.getContext("2d"),b=g.img||(g.img=M.createImageData(ie,fe)),w=b.data,P=o&&o.data,F=se?g.DT||(g.DT=new Float32Array(ie*fe)):null,k=se?g.RW||(g.RW=new Uint8Array(ie*fe)):null,D=[98,108,62],U=[140,134,86],Z=[124,96,66],V=[86,68,50],Y=[122,118,112],K=[168,160,148],G=qt=>.3*qt[0]+.59*qt[1]+.11*qt[2],L=[184,170,150],it=[176,144,126],ft=[150,146,140],mt=[158,156,108],ot=[104,96,88],Pt=[150,138,94],Et=[100,112,64],zt=[66,80,50],ee=[142,98,70],Te=[100,74,56],Se=[170,156,138];for(let qt of c)for(let Ce=qt[1];Ce<qt[3];Ce++)for(let Pe=qt[0];Pe<qt[2];Pe++){let le=Pe/(ie-1)*a,ge=Ce/(fe-1)*l,an=a/ie*1.5,Ki=Bt(le,ge),Ps=(Bt(le+an,ge)-Bt(le-an,ge))/(2*an),Ne=(Bt(le,ge+an)-Bt(le,ge-an))/(2*an),fn=Math.hypot(Ps,Ne),Kn=Bt(le+3*an,ge)+Bt(le-3*an,ge)+Bt(le,ge+3*an)+Bt(le,ge-3*an)-4*Ki,Fi=oi(le*.08,ge*.08,4),Mh=Jn(le*1.7,ge*1.7),Ho=Xe(Pe,Ce),Na=oi(le*.05+9,ge*.05,4),Da=Ee(.55,1.15,fn+(Fi-.5)*.5),Ua=p?1:q(le,ge),hi=Da*Ua,or=Math.min(1,Ee(.25,.55,fn+(Fi-.5)*.6)*(1-hi)+Da*(1-Ua)*.85),[Sh,Sm,Lr,Td]=Fn(le,ge);p&&(Lr=0);let Is,Go,Oa,Ad=0,Vo=0;if(p)Is=gn(D,U,Ee(.35,.75,Na)),Go=gn(Z,V,Ee(-.2,-.9,Ki/h)*.8),Oa=gn(Y,K,Mh*.7).map(cn=>cn*(.92+.08*Jn(le*.6,ge*.6)));else{let cn=Math.max(hi,Lr),Ls=Math.min(1,or+Ee(-.4,-1,Ki/h)*.5*(1-hi));if(Oa=Go=Is=[0,0,0],cn>.003){let Ns=fn>1e-4?-Ne/fn:1,ji=fn>1e-4?Ps/fn:0,ui=le*Ns+ge*ji,Dr=(le*Ps+ge*Ne)/(fn||1),Ur=xt(le,ge,at(le,ge)),lr=Ur*3,di=Math.floor(Ur),Rd=lr-Math.floor(lr),Cd=Xe(di+300,17),Tm=Ee(.45,.6,Ur-di)*(1-Ee(.9,.97,Ur-di)),Am=Cd<.42?gn(L,ft,Xe(di+9,4)*.5):Cd<.75?gn(it,L,Xe(di+2,8)*.6):gn(ft,it,Xe(di+5,1)*.4),Pd=Ee(.78,.98,Rd),Id=1-Ee(0,.07,Rd),[Rm,Cm]=ne(ui*.42+lr*.35,lr*.9+ui*.05),Eh=1-Ee(.015,.09,Cm-Rm),Ld=(1-Ee(0,.06,Math.abs(Math.sin(ui*.55+(Jn(le*.2,ge*.2)-.5)*4))))*Ee(.55,.75,Xe(di+40,2)),Pm=Ee(.62,.72,oi(le*.22+40,ge*.22,3))*(1-Eh)*.4,Im=Ee(.62,.82,Jn(ui*1.1,Dr*.07+di*.3))*.3,Nd=oi(le*2.2,ge*2.2,3)-.5;Oa=gn(gn(Am,mt,Pm),ot,Math.max(Im,Eh*.2,Ld*.15,Pd*.2,Tm*.22)).map(Lm=>Lm*(1+Nd*.1)*(1+Id*.04)),Ad=(-.32*Pd+.08*Id-.45*Eh-.25*Ld+.36*Nd)*.3}if(Ls>.003&&hi<.997){let[Ns,,ji]=ne(le*1.6,ge*1.6),ui=Ee(.3,.16,Ns)*Ee(.62,.75,ji);Go=gn(gn(ee,Te,Ee(-.2,-.9,Ki/h)*.8+(Jn(le*.3,ge*.3)-.5)*.5),Se.map(Dr=>Dr*(.8+.25*ji)),ui*.55),Vo+=.1*ui*Ls}if(Ls<.997&&hi<.997){let Ns=Jn(le*6.5,ge*6.5)*.65+Jn(le*13.1,ge*13.1)*.35,ji=oi(le*.6+7,ge*.6-3,2);Is=gn(gn(Et,Pt,Ee(.3,.7,Na)),zt,Ee(.55,.85,ji)*.3).map(di=>di*(.94+.12*Ns)),Vo+=(.06*(Ns-.5)+.08*(ji-.5))*(1-Ls);let ui=Jn(le*22+Jn(le*3,ge*3)*2,ge*5.5)-.5,Dr=Ee(.62,.74,oi(le*.18-13,ge*.18+5,3))*(1-Ee(.4,.75,Na)),Ur=Ee(.5,.72,oi(le*.035+21,ge*.035-4,3)),lr=Ee(.55,.8,Xe(Pe*3+1,Ce*7+2));Is=gn(Is.map(di=>di*(1+ui*.14)),gn(ee,Se,.35+lr*.35),Dr*.7),Is=gn(Is,[92,78,58],Ur*.35*(.6+.4*Jn(le*2.5,ge*2.5))),Vo+=(ui*.05+lr*Dr*.08)*(1-Ls)}}let bh=(Ce*ie+Pe)*4,In=P?[P[bh],P[bh+1],P[bh+2]]:gn(gn(Is,Go,or+Ee(-.4,-1,Ki/h)*.5*(1-hi)),Oa,hi),bm=P?1:p?.93+.14*Ho:.96+.08*Ho;In=In.map(cn=>cn*bm);let Nr=Math.max(-.28,Math.min(.18,-Kn*(p?.5:.11)));if(!p){Nr=Math.max(-.42,Nr*.7-yt(le,ge)*.5);let cn=Bt(le+an,ge)+Bt(le-an,ge)+Bt(le,ge+an)+Bt(le,ge-an)-4*Ki;Nr+=Math.min(.1,Math.max(0,-cn-.02)*.6)*Ee(.15,.5,fn)}if(In=In.map(cn=>cn*(1+Nr)),p){let cn=(Bt(le+an,ge)-Bt(le-an,ge))/(2*an),Ls=(Bt(le,ge+an)-Bt(le,ge-an))/(2*an),Ns=Math.hypot(cn,Ls,1),ji=((cn+Ls)*.7071+1)*.7071/Ns/.7071-1;In=In.map(ui=>Math.min(255,ui*(1+Math.max(-.45,Math.min(.3,ji*.9)))))}Lr>.01&&(In=gn(In,Oa.map(cn=>cn*(1+Nr)),Lr*.85));let Em=G(In),wm=G(Sh)||1;In=gn(In,p?Sh:Sh.map(cn=>Math.min(255,cn*Em/wm*1.05)),(p?t.plain?0:.42:u)*Sm*(1-Lr)),Td>.01&&!(p&&t.plain)&&(In=gn(In,Ye[hn].map(cn=>cn*(.9+.1*(1+Nr))),.8*Td));let Wo=(Ce*ie+Pe)*4;if(w[Wo]=In[0],w[Wo+1]=In[1],w[Wo+2]=In[2],w[Wo+3]=255,F){let cn=Math.max(hi,Lr);F[Ce*ie+Pe]=Vo*(1-cn)+Ad*cn,k[Ce*ie+Pe]=cn*255}}if(c.forEach(qt=>M.putImageData(b,0,0,qt[0],qt[1],qt[2]-qt[0],qt[3]-qt[1])),F){let qt=se.getContext("2d"),Ce=g.ni||(g.ni=qt.createImageData(ie,fe)),Pe=Ce.data,le=.5/(a/ie),ge=c.map(Ne=>[Ne[0]?Ne[0]+1:0,Ne[1]?Ne[1]+1:0,Ne[2]<ie?Ne[2]-1:ie,Ne[3]<fe?Ne[3]-1:fe]);for(let Ne of ge)for(let fn=Ne[1];fn<Ne[3];fn++)for(let Kn=Ne[0];Kn<Ne[2];Kn++){let Fi=F[fn*ie+Math.max(0,Kn-1)],Mh=F[fn*ie+Math.min(ie-1,Kn+1)],Ho=F[Math.max(0,fn-1)*ie+Kn],Na=F[Math.min(fe-1,fn+1)*ie+Kn],Da=-(Mh-Fi)/2*le,Ua=(Na-Ho)/2*le,hi=Math.hypot(Da,Ua,1),or=(fn*ie+Kn)*4;Pe[or]=(Da/hi*.5+.5)*255,Pe[or+1]=(Ua/hi*.5+.5)*255,Pe[or+2]=(1/hi*.5+.5)*255,Pe[or+3]=255}ge.forEach(Ne=>qt.putImageData(Ce,0,0,Ne[0],Ne[1],Ne[2]-Ne[0],Ne[3]-Ne[1]));let an=ce.getContext("2d"),Ki=g.mi||(g.mi=an.createImageData(ie,fe)),Ps=Ki.data;for(let Ne of c)for(let fn=Ne[1];fn<Ne[3];fn++)for(let Kn=Ne[0];Kn<Ne[2];Kn++){let Fi=fn*ie+Kn;Ps[4*Fi]=Ps[4*Fi+1]=Ps[4*Fi+2]=k[Fi],Ps[4*Fi+3]=255}c.forEach(Ne=>an.putImageData(Ki,0,0,Ne[0],Ne[1],Ne[2]-Ne[0],Ne[3]-Ne[1]))}}function kt(o){let c=!o||!o.hGrid||o.hGrid.length!==ue.length||!o.EF,g=new Float32Array((Ft+1)*(At+1)),M=de+3,b=H.w,w=H.h,P=!c&&o.EF.a&&o.EF.a.length===H.a.length;if(!c)for(let Y=0;Y<At;Y++)for(let K=0;K<Ft;K++){let G=Y*Ft+K,L=Math.abs(ue[G]-o.hGrid[G])>.12?1:0;if(!L)if(!P)L=1;else{let it=(Math.round(Y/(At-1)*(w-1))*b+Math.round(K/(Ft-1)*(b-1)))*M;for(let ft=0;ft<M;ft++)if(Math.abs(H.a[it+ft]-o.EF.a[it+ft])>.02){L=1;break}}g[(Y+1)*(Ft+1)+K+1]=L+g[Y*(Ft+1)+K+1]+g[(Y+1)*(Ft+1)+K]-g[Y*(Ft+1)+K]}let F=(Y,K,G,L)=>g[(L+1)*(Ft+1)+G+1]-g[K*(Ft+1)+G+1]-g[(L+1)*(Ft+1)+Y]+g[K*(Ft+1)+Y],k=48,D=26,U=[],Z=Y=>Math.max(0,Math.min(Ft-1,Math.floor(Y/a*(Ft-1)))),V=Y=>Math.max(0,Math.min(At-1,Math.floor(Y/l*(At-1))));for(let Y=0;Y<fe;Y+=k)for(let K=0;K<ie;K+=k){let G=K/(ie-1)*a-D,L=Math.min(ie,K+k)/(ie-1)*a+D,it=Y/(fe-1)*l-D,ft=Math.min(fe,Y+k)/(fe-1)*l+D;if(!c&&F(Z(G),V(it),Math.min(Ft-1,Z(L)+1),Math.min(At-1,V(ft)+1))<=0)continue;let mt=[Math.max(0,K-2),Math.max(0,Y-2),Math.min(ie,K+k+2),Math.min(fe,Y+k+2)];mt.k=K+","+Y,mt.x=(K+k/2)/(ie-1)*a,mt.y=(Y+k/2)/(fe-1)*l,U.push(mt)}return U}let pt=null,gt={};if(Ct?pt=kt(t.__prev):Zt.tcv||It(null),Ct||(Zt.tcv=We,se&&(Zt.ncv=se,Zt.mcv=ce)),t.__ground)return ln||$c.delete(pe),{hGrid:ue,tcv:We,ncv:se,mcv:ce,EF:H,tiles:pt||[],paintTiles:o=>It(null,o,gt)};function Ut(){if(!p)return;if(Zt.placed){T.style.display="";return}let o=a/p.k,c=Math.max(1,Math.min(18,Math.round(Math.log2(ie*1.3/o)))),g,M,b,w,P=()=>{let V=2**c;g=Math.floor(p.X0*V/256),M=Math.floor((p.X0+o)*V/256),b=Math.floor(p.Y0*V/256),w=Math.floor((p.Y0+l/p.k)*V/256)};for(P();(M-g+1)*(w-b+1)>64&&c>1;)c--,P();let F=2**c,k=ie/(o*F),D=fe/(l/p.k*F),U=(V,Y)=>new Promise(K=>{let G=document.createElement("canvas");G.width=ie,G.height=fe;let L=G.getContext("2d");Y&&(L.fillStyle="#c9c4b8",L.fillRect(0,0,ie,fe));let it=(M-g+1)*(w-b+1),ft=0,mt=()=>{--it===0&&K(ft?G:null)};setTimeout(()=>{it=1,mt()},2e4);for(let ot=g;ot<=M;ot++)for(let Pt=b;Pt<=w;Pt++){let Et=new Image;Et.crossOrigin="anonymous",Et.onload=()=>{try{L.drawImage(Et,(ot*256-p.X0*F)*k,(Pt*256-p.Y0*F)*D,256*k+1,256*D+1),ft++}catch{}mt()},Et.onerror=mt,Et.src=V.replace("{z}",c).replace("{y}",Pt).replace("{x}",ot)}}),Z="https://server.arcgisonline.com/ArcGIS/rest/services/";Promise.all([U(Z+"World_Imagery/MapServer/tile/{z}/{y}/{x}",1),U(Z+"Reference/World_Transportation/MapServer/tile/{z}/{y}/{x}"),U(Z+"Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}")]).then(([V,Y,K])=>{if(!Cr)return;let G=null;try{G=V&&V.getContext("2d").getImageData(0,0,ie,fe)}catch{G=null}G&&It(G);let L=We.getContext("2d");(t.plain?[]:[Y,K]).forEach(it=>{if(it)try{L.drawImage(it,0,0)}catch{}}),(t.plain?[]:p.areas||[]).forEach(it=>{if(!it.pts||it.pts.length<3)return;L.beginPath(),it.pts.forEach((mt,ot)=>L[ot?"lineTo":"moveTo"](mt[0]/a*ie,mt[1]/l*fe)),L.closePath();let ft=it.e==null?[255,255,255]:Ye[it.e];L.fillStyle=`rgba(${ft.map(mt=>mt|0).join(",")},0.5)`,L.fill(),L.lineJoin="round",L.lineWidth=10,L.strokeStyle="rgba(255,255,255,0.9)",L.stroke(),L.lineWidth=5,L.strokeStyle=`rgb(${ft.map(mt=>mt*.7|0).join(",")})`,L.stroke()}),G&&(Zt.placed=1,T.style.display=""),Ze.needsUpdate=!0,Ue=!0})}let B=new Xc({antialias:!0,preserveDrawingBuffer:!0});B.setPixelRatio(Math.min(2,window.devicePixelRatio||1)),B.shadowMap.enabled=!0,B.shadowMap.type=p?pr:ec,B.outputColorSpace=on,B.toneMapping=xo,B.toneMappingExposure=1.3,d.insertBefore(B.domElement,y),_.remove();let et=new sa;et.background=new ve("#ffffff");let j=new kn(30,1.6,1,5e3),_t=new Jc(j,B.domElement);_t.enableDamping=!0,_t.maxPolarAngle=Math.PI*.47,_t.minDistance=120,_t.maxDistance=1400,et.add(p?new oa(16777215,10130308,1):new oa(14871541,9403494,.85));let wt=new la(p?16774890:16773340,3.3);p?wt.position.set(-260,260,-160):wt.position.set(-290,215,-175),wt.castShadow=!0,wt.shadow.mapSize.set(p?2048:4096,p?2048:4096),wt.shadow.bias=-6e-4,wt.shadow.normalBias=.6,Object.assign(wt.shadow.camera,{left:-260,right:260,top:200,bottom:-200,near:10,far:900}),et.add(wt);let Nt=new la(16777215,.9);if(Nt.position.set(120,90,400),et.add(Nt),!p){let o=new sa,c=new us(10,32,16),g=new xi({side:An,vertexShader:"varying vec3 d; void main(){ d = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:"varying vec3 d; void main(){ float y = normalize(d).y; vec3 c = y > 0.0 ? mix(vec3(0.95, 0.93, 0.88), vec3(0.55, 0.68, 0.88), pow(y, 0.6)) : mix(vec3(0.62, 0.52, 0.42), vec3(0.32, 0.27, 0.22), -y); gl_FragColor = vec4(c * 1.4, 1.0); }"});o.add(new ae(c,g));let M=new xa(B);et.environment=M.fromScene(o,.02).texture,et.environmentIntensity=.3,M.dispose()}let te={n:{value:1e5},f:{value:2e5}},be=!1,Tt=()=>{if(!p&&be)te.n.value=1e5,te.f.value=2e5;else if(!p){let o=j.position.distanceTo(_t.target);te.n.value=o*.9,te.f.value=o*1.5}B.render(et,j)},Rt=o=>o-a/2,Ht=o=>o-l/2,Lt=new hs(a,l,Ft-1,At-1);Lt.rotateX(-Math.PI/2);let Oe=Lt.attributes.position;for(let o=0;o<Ft*At;o++)Oe.setY(o,ue[o]);Lt.computeVertexNormals();let Ze=new si(We);Ze.colorSpace=on,Ze.anisotropy=8;let Ke=new He({map:Ze,roughness:.95});if(se){let o=new si(se);o.anisotropy=8,Ke.normalMap=o,Ke.normalScale.set(1,1)}if(ce){let o=new si(ce);Ke.userData.mt=o,Ke.onBeforeCompile=c=>{c.uniforms.rockMask={value:o},c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWP;`).replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
vWP = (modelMatrix * vec4(transformed, 1.0)).xyz;`),c.fragmentShader=c.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWP; uniform sampler2D rockMask;
float h3(vec3 p){ p = fract(p * 0.1031); p += dot(p, p.zyx + 31.32); return fract((p.x + p.y) * p.z); }
float n3(vec3 x){ vec3 i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(mix(h3(i), h3(i + vec3(1,0,0)), f.x), mix(h3(i + vec3(0,1,0)), h3(i + vec3(1,1,0)), f.x), f.y),
             mix(mix(h3(i + vec3(0,0,1)), h3(i + vec3(1,0,1)), f.x), mix(h3(i + vec3(0,1,1)), h3(i + vec3(1,1,1)), f.x), f.y), f.z); }
float rockH(vec3 p, float fw, out float tone){
  float s = p.y * 1.7 + p.x * 0.06 + (n3(p * 0.25) - 0.5) * 2.4, lay = floor(s), b = s - lay;
  tone = h3(vec3(lay, 3.0, 7.0));
  float h = smoothstep(0.72, 0.9, b) * 0.3 * smoothstep(0.5, 0.18, fw * 1.7);
  float a = 0.55, f = 1.1;
  for (int k = 0; k < 3; k++) { h += a * (n3(p * f + float(k) * 7.1) - 0.5) * smoothstep(0.45, 0.15, fw * f); f *= 2.15; a *= 0.5; }
  return h; }
vec3 bumpN(vec3 sp, vec3 n, float h){ vec3 dx = dFdx(sp), dy = dFdy(sp), r1 = cross(dy, n), r2 = cross(n, dx); float det = dot(dx, r1);
  vec3 g = sign(det) * (dFdx(h) * r1 + dFdy(h) * r2); return normalize(abs(det) * n - g); }
float rkM; float rkH; float rkT;`).replace("#include <map_fragment>",`#include <map_fragment>
rkM = texture2D(rockMask, vMapUv).r; { float fw = length(fwidth(vWP)); rkH = rockH(vWP, fw, rkT); }
diffuseColor.rgb *= mix(1.0, (0.86 + 0.28 * rkT) * (1.0 + rkH * 0.55), rkM);`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
normal = bumpN(-vViewPosition, normal, rkH * rkM * 0.9);`).replace("#include <fog_fragment>",`#include <fog_fragment>
{ float hz = clamp((length(vViewPosition) - hazeN) / max(1.0, hazeF - hazeN), 0.0, 1.0); gl_FragColor.rgb = mix(gl_FragColor.rgb, vec3(0.86, 0.89, 0.93), hz * 0.2); }`).replace("uniform sampler2D rockMask;","uniform sampler2D rockMask; uniform float hazeN; uniform float hazeF;"),c.uniforms.hazeN=te.n,c.uniforms.hazeF=te.f}}let ms=new ae(Lt,Ke);ms.castShadow=ms.receiveShadow=!0,ms.userData.fix=1,et.add(ms);let $n=null,ya=null;if(m){let o=f.ref,c=document.createElement("canvas");c.width=o?o.width:1600,c.height=o?o.height:Math.round(1600*l/a);let g=c.getContext("2d");if(o)try{g.drawImage(o,0,0)}catch{}try{let w=g.getImageData(0,0,c.width,c.height).data,P=new Uint8Array(c.width*c.height),F=0;for(let k=0;k<P.length;k++)P[k]=w[4*k+3],P[k]>60&&(F=1);F&&($n={A:P,w:c.width,h:c.height})}catch{}(f.areas||[]).forEach(w=>{if(!w.pts||w.pts.length<3)return;let P=c.width/a,F=c.height/l;g.beginPath(),w.pts.forEach((D,U)=>g[U?"lineTo":"moveTo"](D[0]*P,D[1]*F)),g.closePath();let k=w.e==null?[255,255,255]:Ye[w.e];g.lineJoin="round",g.lineWidth=6,g.strokeStyle="rgba(255,255,255,0.9)",g.stroke(),g.lineWidth=3,g.strokeStyle=`rgb(${k.map(D=>D*.7|0).join(",")})`,g.setLineDash([10,6]),g.stroke(),g.setLineDash([])});let M=new si(c);M.colorSpace=on,M.anisotropy=8;let b=new ae(Lt,new He({map:M,transparent:!0,roughness:.95,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4}));b.renderOrder=1,b.receiveShadow=!0,et.add(b),ya=b,T.textContent="Roads and place names \xA9 Esri, HERE, Garmin, \xA9 OpenStreetMap contributors, and the GIS User Community \xB7 Powered by Esri",o&&(T.style.display="")}let gs=(o,c)=>{if(!$n)return 0;let g=Math.max(0,Math.min($n.w-1,Math.round(o/a*($n.w-1)))),M=Math.max(0,Math.min($n.h-1,Math.round(c/l*($n.h-1))));return $n.A[M*$n.w+g]/255};if(!p){let o=[],c=[],M=[];(t.routes||[]).forEach(P=>P.pts.forEach((F,k)=>{k%3===0&&M.push(F)}));for(let P=3;P<l-3;P+=2)for(let F=3;F<a-3;F+=2){let k=F+(Xe(F*7|0,P*13|0)-.5)*2,D=P+(Xe(P*11|0,F*5|0)-.5)*2,[,U,Z,V]=Fn(k,D);if(Z>.03||V>.03||$n&&Math.max(gs(k,D),gs(k+1.5,D),gs(k-1.5,D),gs(k,D+1.5),gs(k,D-1.5))>.2)continue;let Y=1e9;for(let ot of t.notes||[]){let Pt=Math.hypot(ot.x-k,ot.y-D);Pt<Y&&(Y=Pt)}let K=0;if(U>.34||Math.hypot(k-t.GOAL.x,D-t.GOAL.y)<24||Math.hypot(k-t.START.x,D-t.START.y)<12||M.some(ot=>Math.hypot(ot[0]-k,ot[1]-D)<7))continue;let G=.8;if(Math.hypot(Bt(k+G,D)-Bt(k-G,D),Bt(k,D+G)-Bt(k,D-G))/(2*G)>.55)continue;let it=oi(k*.035+21,D*.035-4,3),ft=Xe(k*31|0,D*17|0),mt=Math.max(1-Ee(.04,.34,U),K);ft<Math.min(.95,Ee(.28,.58,it)*1.05+.12)*mt?o.push([k,D,.75+.5*Xe(D*3|0,k*9|0),Xe(k|0,D*29|0)]):ft>1-(.08+Ee(.3,.6,it)*.16)*mt?o.push([k,D,.4+.25*Xe(k*5|0,D*3|0),Xe(D*7|0,k|0)]):ft>1-.85*mt*(1-.6*Ee(.55,.75,it))&&c.push([k,D,1.5+.9*Xe(k*3|0,D*19|0),Xe(D*23|0,k*3|0)])}let b=new Mn,w=(P,F,k)=>{F.forEach((D,U)=>{k(D),b.updateMatrix(),P.setMatrixAt(U,b.matrix)}),P.instanceMatrix.needsUpdate=!0,P.castShadow=!0,P.receiveShadow=!0,et.add(P)};if(o.length){let P=new aa(1.35,4.6,7);P.translate(0,3.9,0);let F=new aa(1.05,3.2,6);F.rotateY(.5),F.translate(.12,5.8,-.08);let k=new mi(.16,.24,2.2,5);k.translate(0,1.1,0);let D=new He({color:16777215,roughness:.85,flatShading:!0,emissive:1054475,emissiveIntensity:.35}),U=new He({color:5916214,roughness:.95}),Z=new Hs(P,D,o.length),V=new Hs(F,D,o.length),Y=new Hs(k,U,o.length),K=new ve,G=L=>{b.position.set(Rt(L[0]),Bt(L[0],L[1])-.2,Ht(L[1])),b.rotation.set((L[3]-.5)*.08,L[3]*6.28,(L[2]-1)*.1),b.scale.set(L[2]*(.9+.2*L[3]),L[2],L[2]*(.9+.2*L[3]))};w(Z,o,G),w(V,o,G),w(Y,o,G),o.forEach((L,it)=>{K.setRGB(.2+.05*L[3],.28+.06*L[3],.17+.04*L[3],on),Z.setColorAt(it,K),K.setRGB(.24+.05*L[3],.33+.06*L[3],.2+.04*L[3],on),V.setColorAt(it,K)})}if(c.length){let P=[];for(let Z=0;Z<14;Z++){let V=Z/14*6.28+Xe(Z,3)*.6,Y=.25+.35*Xe(Z,7),K=1.1+.9*Xe(Z,11),G=.09,L=Math.cos(V)*.18,it=Math.sin(V)*.18,ft=L+Math.cos(V)*Y,mt=it+Math.sin(V)*Y,ot=-Math.sin(V)*G,Pt=Math.cos(V)*G;P.push(L-ot,0,it-Pt,L+ot,0,it+Pt,ft,K,mt)}let k=new Tn;k.setAttribute("position",new Ve(P,3)),k.computeVertexNormals();let D=new Hs(k,new He({color:16777215,roughness:1,side:Gn}),c.length),U=new ve;w(D,c,Z=>{b.position.set(Rt(Z[0]),Bt(Z[0],Z[1])-.05,Ht(Z[1])),b.rotation.set(0,Z[3]*6.28,0),b.scale.set(Z[2],Z[2]*(.9+.4*Z[3]),Z[2])}),c.forEach((Z,V)=>{let Y=Z[3];U.setRGB(.6-.2*Y,.55-.08*Y,.3-.06*Y,on),D.setColorAt(V,U)}),D.castShadow=!1}}function va(o){let c=new Tn,g=[],M=[];o.forEach(b=>{g.push(Rt(b[0]),Bt(b[0],b[1]),Ht(b[1]),Rt(b[0]),me,Ht(b[1]))});for(let b=0;b<o.length-1;b++){let w=2*b;M.push(w,w+1,w+2,w+2,w+1,w+3)}return c.setAttribute("position",new Ve(g,3)),c.setIndex(M),c.computeVertexNormals(),c}let Xi=new He({color:1907738,roughness:1,side:Gn}),vr=200,qi={s:[],n:[],w:[],e:[]};for(let o=0;o<=vr;o++){let c=o/vr;qi.s.push([c*a,l]),qi.n.push([a-c*a,0]),qi.w.push([0,c*l]),qi.e.push([a,l-c*l])}Object.values(qi).forEach(o=>{let c=new ae(va(o),Xi);c.receiveShadow=!0,c.userData.wall=o,et.add(c)});{let o=1e9;qi.s.forEach(g=>{o=Math.min(o,Bt(g[0],g[1]))});let c=o-me;if(c>1.5){let g=document.createElement("canvas");g.width=2048,g.height=96;let M=g.getContext("2d");M.fillStyle="#d8d4cc",M.textAlign="center",M.textBaseline="middle",M.font="600 52px Helvetica, Arial, sans-serif";let b="The Bear Canyon Method by Operational Coherence";"letterSpacing"in M&&(M.letterSpacing="4px"),M.fillText(b,1024,50);let w=Math.min(2040,M.measureText(b).width+40),P=Math.min(c*.42,9),F=P*g.width/g.height*.98,k=new si(g);k.colorSpace=on,k.anisotropy=8;let D=new ae(new hs(Math.min(F,a*.9),P),new Dn({map:k,transparent:!0,opacity:.85,depthWrite:!1}));F>a*.9&&(D.scale.y=a*.9/F),D.userData.fix=1,D.position.set(0,me+c*.5,l/2+.25),P>=4&&et.add(D)}if(!(c>1.5)||Math.min(c*.42,9)<4){let g=document.createElement("canvas");g.width=2048,g.height=96;let M=g.getContext("2d");M.fillStyle="#55524c",M.textAlign="center",M.textBaseline="middle",M.font="600 52px Helvetica, Arial, sans-serif","letterSpacing"in M&&(M.letterSpacing="4px"),M.fillText("The Bear Canyon Method by Operational Coherence",1024,50);let b=new si(g);b.colorSpace=on,b.anisotropy=8;let w=7,P=Math.min(w*g.width/g.height*.98,a*.9),F=new Dn({map:b,transparent:!0,opacity:.85,depthWrite:!1}),k=new ae(new hs(P,w*P/(w*g.width/g.height*.98)),F);k.rotation.x=-Math.PI/2,k.userData.fix=1,k.position.set(0,me+.05,l/2+8),et.add(k)}}let xs=new ae(new Ti(a+30,4,l+30),new He({color:15658732,roughness:.9}));xs.position.y=me-2,xs.receiveShadow=!0,xs.userData.fix=1,et.add(xs);let $s=t.notes.map(o=>[o.x,o.y]).concat([[t.GOAL.x,t.GOAL.y],[t.START.x,t.START.y]]),Co=[0,Math.PI,.35,Math.PI-.35,-.35,Math.PI+.35,.8,Math.PI-.8,-.8,Math.PI+.8,Math.PI/2,-Math.PI/2];function Ma(o,c){let M=(w,P)=>w>=3&&w<=a-3&&P>=3&&P<=l-3&&$s.every(F=>Math.hypot(F[0]-w,F[1]-P)>=15),b=[o,c];if(!M(o,c))t:for(let w=4;w<=40;w+=4)for(let P of Co){let F=o+Math.cos(P)*w,k=c+Math.sin(P)*w;if(M(F,k)){b=[F,k];break t}}return $s.push(b),b}let _s=(t.qpos||[]).map(o=>{if(!o)return o;let c=Ma(o.x,o.y);return Object.assign({},o,{x:c[0],y:c[1]})}),Pi=(t.read||[]).map(o=>o.at?Ma(o.at[0],o.at[1]):o.at),Ii=[],li=new He({color:1118481,roughness:.6});function Cn(o,c,g,M,b,w,P,F,k){let D=document.createElement("div");D.className="lb "+c+(k?" hit":""),D.textContent=o,y.appendChild(D);let U={el:D,v:new W(Rt(g),Bt(g,M)+b,Ht(M)),pri:w,ax:P||0,ay:F||0,info:k};return Ii.push(U),k&&(D.addEventListener("mouseenter",Z=>{oe||Yt(U,Z)}),D.addEventListener("mouseleave",()=>{oe||ye()}),D.addEventListener("click",Z=>{Z.stopPropagation(),oe=oe===U?null:U,oe?Yt(U,Z):ye()})),U}let Mr=[],jc=new ra({color:2236962,transparent:!0,opacity:.55}),Wn=t.clusters||null,E={},J=[];Wn&&Wn.list.forEach((o,c)=>o.ks.forEach(g=>{E[g]=c}));let lt={},nt=[];Wn&&(t.read||[]).forEach((o,c)=>((o.text||"")+" "+(o.title||"")+" "+(o.cap||"")).replace(new RegExp("\\b"+(t.np||"N")+"(\\d+)\\b","g"),(g,M)=>((lt[+M]=lt[+M]||{})[c]=1,g)));function rt(o){nt.forEach(c=>{c.hid=!(o!=null&&c.rds[o]),c.hid&&(c.el.style.display="none")}),Ue=!0}let Dt=!!t.card;t.notes.forEach(o=>{if(Dt)return;let c=Bt(o.x,o.y);if(Wn){let F=E[o.k],k=F!=null,D=o.e==null?16777215:new ve(`rgb(${t.emo[o.e][1].join(",")})`),U=new He({color:D,roughness:.5,transparent:!0,opacity:k?1:.5}),Z=new ae(new us(k?2.4:1.5,14,10),U);Z.position.set(Rt(o.x),c+(k?7:4.5),Ht(o.y)),k&&(Z.castShadow=!0),et.add(Z);let V=new Dn({color:16777215,side:An,transparent:!0,opacity:k?1:.5}),Y=new ae(new us(k?3.1:1.9,14,10),V);Y.position.copy(Z.position),et.add(Y);let K=null;k&&(K=new ae(new mi(.3,.3,7,6),li),K.position.set(Rt(o.x),c+3.5,Ht(o.y)),et.add(K)),J.push({ci:k?F:-1,m:U,rm:V,st:K,base:k?1:.5});let G={el:document.createElement("div")};lt[o.k]&&(G=Cn((t.np||"N")+o.k,"nl",o.x,o.y,k?7:4.5,1,6,-8,{head:(t.np||"N")+o.k+" \xB7 "+(o.e==null?"no emotion marked":t.emo[o.e][0].toUpperCase())+(o.q?" \xB7 Q."+o.q:""),body:o.t||""}),G.head=Z.position,G.isN=1,G.rds=lt[o.k],G.hid=!0,G.el.style.display="none",nt.push(G)),Mr.push({q:o.q,st:Y,hd:Z,lo:G,sp:null}),K&&Mr.push({q:o.q,st:K,hd:Z,lo:{el:document.createElement("div")},sp:null});return}let g=new ae(new mi(.4,.4,10,6),li);g.position.set(Rt(o.x),c+5,Ht(o.y)),g.castShadow=!0,et.add(g);let M=!String(o.t||"").trim(),b=new ae(new us(M?2.2:2.8,18,12),new He({color:o.e==null?16777215:new ve(`rgb(${t.emo[o.e][1].join(",")})`),roughness:.5}));b.position.set(Rt(o.x),c+11,Ht(o.y)),b.castShadow=!0,et.add(b);let w=M?Cn("","nl nw",o.x,o.y,11,0,6,-8,{head:(t.np||"N")+o.k+" \xB7 "+(o.e==null?"no emotion marked":t.emo[o.e][0].toUpperCase())+(o.q?" \xB7 Q."+o.q:""),body:"No words on this note."}):Cn((t.np||"N")+o.k,"nl",o.x,o.y,11,1,6,-8,{head:(t.np||"N")+o.k+" \xB7 "+(o.e==null?"no emotion marked":t.emo[o.e][0].toUpperCase())+(o.q?" \xB7 Q."+o.q:""),body:o.t||""});M&&(w.hid=!0);let P=null;if(t.spokes&&o.q){let F=_s.find(k=>k&&k.q===o.q);if(F){let k=[];for(let D=0;D<=24;D++){let U=D/24,Z=F.x+(o.x-F.x)*U,V=F.y+(o.y-F.y)*U;k.push(new W(Rt(Z),Bt(Z,V)+1.4,Ht(V)))}P=new so(new Tn().setFromPoints(k),jc),et.add(P)}}w.head=b.position,w.isN=1,Mr.push({q:o.q,st:g,hd:b,lo:w,sp:P})});let $t=[];_s.forEach(o=>{if(!o||Dt)return;let c=Bt(o.x,o.y),g=new ae(new mi(.55,.55,18,6),li);g.position.set(Rt(o.x),c+9,Ht(o.y)),g.castShadow=!0,et.add(g);let M=new ae(new Ti(7,4.2,.6),li);M.position.set(Rt(o.x)+3.2,c+16.4,Ht(o.y)),M.castShadow=!0,et.add(M),$t.push(g,M),Cn("Q."+o.q,"ql",o.x,o.y,16.4,2,-4,-10,{head:"Q."+o.q+(o.title?" \xB7 "+o.title:""),body:o.ans||"No answer written yet.",sm:o.n?"Placed at the middle of its "+o.n+" note"+(o.n>1?"s":"")+".":"No notes yet; placed on the line between present and goal."})});{let o=t.START,c=Bt(o.x,o.y),g=new ae(new mi(.6,.6,22,6),li);g.position.set(Rt(o.x),c+11,Ht(o.y)),g.castShadow=!0,et.add(g);let M=new ae(new Ti(.5,7,11),new He({color:3054405,roughness:.55}));M.position.set(Rt(o.x),c+18.5,Ht(o.y)+5.5),M.castShadow=!0,et.add(M),Cn("START","pl",o.x,o.y,24,3,-30,-24,f?{head:"START",body:"The note farthest from the goal. The ways run from here to the goal."}:{head:"START",body:"Where things stand now. The landscape runs from here toward the goal."})}let Ot=(o,c,g)=>{let M=[];for(let b=0;b<=64;b++){let w=b/64*Math.PI*2,P=o+Math.cos(w)*g,F=c+Math.sin(w)*g;M.push(new W(Rt(P),Bt(P,F)+.5,Ht(F)))}return M},Vt=[];[22,14,6].forEach(o=>{let c=Ot(t.GOAL.x,t.GOAL.y,o);for(let g=0;g<64;g+=o>10?2:4)Vt.push(c[g])}),[22,14,6].forEach(o=>{let c=new ri(Ot(t.GOAL.x,t.GOAL.y,o),!0);et.add(new ae(new Hi(c,80,1,6,!0),new He({color:16777215}))),et.add(new ae(new Hi(c,80,.5,6,!0),li))});{let o=t.GOAL,c=Bt(o.x,o.y),g=new ae(new mi(.6,.6,16,6),li);g.position.set(Rt(o.x),c+8,Ht(o.y)),et.add(g),g.scale.y=1.5,g.position.y=c+12;let M=document.createElement("canvas");M.width=96,M.height=64;{let P=M.getContext("2d");for(let F=0;F<6;F++)for(let k=0;k<4;k++)P.fillStyle=(F+k)%2?"#111111":"#ffffff",P.fillRect(F*16,k*16,16,16)}let b=new si(M);b.colorSpace=on,b.magFilter=mn;let w=new ae(new Ti(.5,8,12),new He({map:b,roughness:.6}));w.position.set(Rt(o.x),c+20,Ht(o.y)+6),w.castShadow=!0,et.add(w),Cn("GOAL","pl",o.x,o.y,25,3,-22,-22,{head:"GOAL",body:t.goalText||"No goal written yet."})}if(!f){let o=-1e9;for(let w=0;w<=60;w++)o=Math.max(o,Bt(0,w/60*20));let c=Cn("\u2191 HELP","side",0,2,0,4,-104,-10);c.rt=1,c.v.set(Rt(-6),o+4,Ht(2));let g=Cn("\u2193 HINDER","side hd",0,l-2,0,4,-128,-10);g.rt=1,g.v.set(Rt(-6),(Bt(0,l-2)+me)/2,Ht(l)),Cn("\u2190 PRESENT","side ax",0,l,0,4,0,10).v.set(Rt(0),me,Ht(l)+4);let b=Cn("FUTURE \u2192","side ax",a,l,0,4,-120,10);b.rt=1,b.v.set(Rt(a),me,Ht(l)+4)}let Kt=(t.read||[]).map((o,c)=>{let g=Cn(String(c+1),"rdm",Pi[c][0],Pi[c][1],21,5,-11,-11,{head:c+1+" \xB7 "+(o.title||""),body:o.text||"",rd:c}),M=Bt(Pi[c][0],Pi[c][1]),b=new ae(new mi(.35,.35,20,6),li);b.position.set(Rt(Pi[c][0]),M+10,Ht(Pi[c][1])),b.castShadow=!0,et.add(b);let w=new ae(new us(2.6,16,12),li);w.position.set(Rt(Pi[c][0]),M+21,Ht(Pi[c][1])),w.castShadow=!0,et.add(w);let P=new ae(new fr(2.7,.35,6,24),new He({color:16777215}));return P.position.copy(w.position),et.add(P),$t.push(b,w,P),g.rim=P,g.head=w.position,g}),re=document.createElement("div");re.className="tip",d.appendChild(re);let oe=null;function Yt(o,c){if(un&&un.paused==null)return;re.innerHTML="";let g=document.createElement("b");g.textContent=o.info.head,re.appendChild(g);let M=String(o.info.body||"");if(re.appendChild(document.createTextNode(M.length>(o.info.long?900:420)?M.slice(0,400).replace(/\s+\S*$/,"")+"\u2026":M)),o.info.sm){let F=document.createElement("div");F.className="sm",F.textContent=o.info.sm,re.appendChild(F)}Ue=!0,re.style.display="block";let b=d.getBoundingClientRect(),w=(c?c.clientX:b.left)-b.left,P=(c?c.clientY:b.top)-b.top;re.style.left=Math.max(4+(parseFloat(y.style.left)||0),Math.min(b.width-re.offsetWidth-4,w+12))+"px",re.style.top=Math.max(4,P-10-re.offsetHeight)+"px",Kt.forEach((F,k)=>F.el.classList.toggle("on",k===o.info.rd)),nt.length&&rt(o.info.rd),t.onHL&&t.onHL(o.info.rd==null?null:o.info.rd),o.info.way&&Yi(o.info.way)}function ye(){Ue=!0,oe||Yi(null),re.style.display="none",Kt.forEach(o=>o.el.classList.remove("on")),nt.length&&rt(null),t.onHL&&t.onHL(null)}function nn(o){let c=B.domElement.getBoundingClientRect(),g=o.clientX-c.left,M=o.clientY-c.top,b=null,w=20;return Ii.forEach(P=>{if(!P.info||P.sx==null||P.off)return;let F=Math.hypot(P.sx-g,P.sy-M);F<w&&(w=F,b=P)}),b}let Ge=o=>{oe&&!d.contains(o.target)&&(oe=null,Yi(null),ye())};document.addEventListener("click",Ge,!0);let Fe=null;B.domElement.addEventListener("pointermove",o=>{if(o.buttons||oe)return;let c=nn(o);if(c){Yt(c,o);return}let g=Ku(o);if(Yi(g),g){let M=t.routes.find(b=>b.key===g);Yt({info:{head:g+" \xB7 "+M.name,body:M.text||""}},o)}else re.style.display!=="none"&&ye()}),B.domElement.addEventListener("pointerdown",o=>{Fe=[o.clientX,o.clientY]}),B.domElement.addEventListener("pointerup",o=>{if(!Fe||Math.hypot(o.clientX-Fe[0],o.clientY-Fe[1])>5)return;let c=nn(o);if(c){oe=c,Yt(c,o);return}let g=Ku(o);if(g){let M=t.routes.find(b=>b.key===g);oe={info:{head:g+" \xB7 "+M.name,body:M.text||""}},Yi(g),Yt(oe,o)}else{let M=t.onGround&&Hp(o),b=M&&t.onGround(M[0],M[1]);b?(oe={info:b},Yi(null),Yt(oe,o)):(oe=null,Yi(null),ye())}}),B.domElement.addEventListener("pointerleave",()=>{oe||(Yi(null),re.style.display!=="none"&&ye())});let sn={A:"#111111",B:"#f4f4f4",C:"#e0007a"},Xt={},xn=[];function we(o,c,g,M,b,w,P){b=b||0,w=w??1,M=M||Math.max(60,Math.min(1400,Math.ceil(o.getLength()*(w-b)/.7)));let F=[],k=[],D=[];for(let V=0;V<=M;V++)F.push(o.getPointAt(b+(w-b)*V/M));let U=(V,Y)=>Bt(V+a/2,Y+l/2);for(let V=0;V<=M;V++){let Y=F[Math.max(0,V-1)],K=F[Math.min(M,V+1)],G=K.x-Y.x,L=K.z-Y.z,it=Math.hypot(G,L)||1,ft=-L/it,mt=G/it,ot=P?c*(1-V/M):c,Pt=U(F[V].x,F[V].z);for(let Et of[-1,1]){let zt=F[V].x+ft*ot/2*Et,ee=F[V].z+mt*ot/2*Et;k.push(zt,Math.max(U(zt,ee),Pt,U((zt+F[V].x)/2,(ee+F[V].z)/2))+g,ee)}}for(let V=0;V<M;V++){let Y=2*V;D.push(Y,Y+1,Y+2,Y+1,Y+3,Y+2)}let Z=new Tn;return Z.setAttribute("position",new Ve(k,3)),Z.setIndex(D),Z.computeVertexNormals(),Z}let _n=(o,c)=>(o.side=Gn,o.transparent=!0,o.depthWrite=!1,o.polygonOffset=!0,o.polygonOffsetFactor=-c,o.polygonOffsetUnits=-c*2,o),yn=[];Wn&&Wn.list.forEach((o,c)=>{let g=t.notes.filter(L=>E[L.k]===c);if(!g.length)return;let M=g.reduce((L,it)=>L+it.x,0)/g.length,b=g.reduce((L,it)=>L+it.y,0)/g.length,w=Math.max(8,Math.min(60,Math.max(...g.map(L=>Math.abs(L.x-M)))+6)),P=Math.max(8,Math.min(45,Math.max(...g.map(L=>Math.abs(L.y-b)))+6)),F=[];for(let L=0;L<72;L++){let it=L/72*Math.PI*2,ft=Math.max(1,Math.min(a-1,M+Math.cos(it)*w)),mt=Math.max(1,Math.min(l-1,b+Math.sin(it)*P));F.push(new W(Rt(ft),Bt(ft,mt),Ht(mt)))}let k=new ri(F,!0),D=new ve(`rgb(${t.emo[o.e][1].join(",")})`),U=_n(new He({color:D,roughness:.8,opacity:1}),5),Z=_n(new He({color:16777215,roughness:.9,opacity:.85}),4),V=Math.max(14,Math.round(k.getLength()/7));for(let L=0;L<V;L++){let it=L/V,ft=(L+.55)/V,mt=new ae(we(k,3.4,3.2,12,it,ft),Z);mt.renderOrder=4,et.add(mt);let ot=new ae(we(k,2,3.4,12,it,ft),U);ot.renderOrder=5,et.add(ot)}let Y=Math.max(2,b-P),K=Cn("","clt",M,Y,3,4,0,-30,{head:o.head,body:o.body,long:1});K.cen=1,K.el.textContent="";let G=document.createElement("i");G.textContent=String(o.k),G.style.background=`rgb(${t.emo[o.e][1].join(",")})`,G.style.color=o.ink||"#fff",K.el.appendChild(G),K.el.appendChild(document.createTextNode(o.tag)),K.el.addEventListener("click",()=>{t.onCluster&&t.onCluster(o.k)}),yn.push({k:o.k,mat:U,wm:Z,tg:K})});function Sr(o){let c=Wn?Wn.list.findIndex(g=>g.k===o):-1;yn.forEach((g,M)=>{let b=c<0||Wn.list[c]&&Wn.list[c].k===g.k;g.mat.opacity=b?1:.25,g.wm.opacity=b?.85:.2,g.tg.el.style.opacity=b?"":"0.3"}),J.forEach(g=>{let M=c<0?g.base:g.ci===c?1:g.ci<0?.15:.22;g.m.opacity=M,g.rm.opacity=M,g.st&&(g.st.visible=c<0||g.ci===c)}),Ue=!0}let Li=(t.routes||[]).length,Ni=[],Le=(o,c,g)=>{let M=1e9;return(t.routes||[]).forEach((b,w)=>{if(w!==g)for(let P=0;P<b.pts.length;P+=2)M=Math.min(M,Math.hypot(b.pts[P][0]-o,b.pts[P][1]-c))}),M};(t.routes||[]).forEach((o,c)=>{let g=(c-(Li-1)/2)*2.6,M=o.pts.map((Et,zt,ee)=>{let Te=ee[Math.max(0,zt-2)],Se=ee[Math.min(ee.length-1,zt+2)],qt=Se[0]-Te[0],Ce=Se[1]-Te[1],Pe=Math.hypot(qt,Ce)||1;return Le(Et[0],Et[1],c)<4?[Et[0]-Ce/Pe*g,Et[1]+qt/Pe*g]:Et}),b=M.filter((Et,zt)=>zt%2===0||zt===M.length-1).map(Et=>new W(Rt(Et[0]),Bt(Et[0],Et[1])+1.6+c*.4,Ht(Et[1])));if(b.length<2)return;let w=new ri(b),P=new He({color:sn[o.key]||"#111",roughness:.45,emissive:o.key==="B"?"#ffffff":"#000000",emissiveIntensity:o.key==="B"?.35:0,transparent:!0});P.roughness=.8,_n(P,4+c);let F=new ae(we(w,3.4,1.1+c*.2),P);F.receiveShadow=!0,F.renderOrder=3+c*2,et.add(F);let k=new ae(we(w,4.6,.9+c*.2),_n(new He({color:o.key==="B"?"#222":"#f3efe6",roughness:.9,transparent:!0,opacity:.8}),3+c));k.receiveShadow=!0,k.renderOrder=2+c*2,et.add(k);let D=new ae(new Hi(w,200,5,6),new Dn({transparent:!0,opacity:0,depthWrite:!1}));D.userData.key=o.key,et.add(D),xn.push(D);let U={head:o.key+" \xB7 "+o.name,body:o.text||"",way:o.key},Z=Math.floor(M.length/2),V=-1;for(let Et=.2;Et<=.8;Et+=.04){let zt=Math.floor(M.length*Et),ee=M[zt],Te=Math.min(Le(ee[0],ee[1],c),40)+Math.min(40,...Ni.map(Se=>Math.hypot(Se[0]-ee[0],Se[1]-ee[1])),40)-Math.abs(Et-.5)*10;Te>V&&(V=Te,Z=zt)}Ni.push(M[Z]);let Y=[M[Z]].map(Et=>{let zt=Cn(o.key,"wl",Et[0],Et[1],5,6,-13,-13,U);return zt.el.style.background=sn[o.key],zt.el.style.color=o.key==="B"?"#111":"#fff",zt.el.style.borderColor=o.key==="B"?"#111":"#fff",zt}),K=_n(new Dn({color:o.key==="B"?"#222222":"#ffffff",transparent:!0,opacity:.95}),3+c),G=[],L=w.getLength(),it=Math.max(2,Math.min(14,Math.round(L/42))),ft=new W(0,1,0),mt=new W(Rt(M[Z][0]),0,Ht(M[Z][1]));for(let Et=0;Et<it;Et++){let zt=(Et+.5)/it,ee=w.getPointAt(zt),Te=w.getTangentAt(zt).normalize();if(Math.hypot(ee.x-mt.x,ee.z-mt.z)<9)continue;let Se=11/L,qt=Math.max(0,zt-Se*.4),Ce=Math.min(1,zt+Se*.6),Pe=new ae(we(w,9,1.5+c*.2,16,qt,Ce,!0),P);Pe.renderOrder=4+c*2,et.add(Pe),G.push(Pe);let le=new ae(we(w,12.5,1.5+c*.2,16,Math.max(0,qt-Se*.12),Math.min(1,Ce+Se*.12),!0),K);le.renderOrder=3+c*2,et.add(le),G.push(le)}let ot=[],Pt=null;(Dt&&(o.stops||[]).length>14?[]:(o.stops||[]).slice(1,-1)).forEach(Et=>{if(Pt&&Math.hypot(Et[0]-Pt[0],Et[1]-Pt[1])<3)return;Pt=Et;let zt=0,ee=1e9;M.forEach((Se,qt)=>{let Ce=Math.hypot(Se[0]-Et[0],Se[1]-Et[1]);Ce<ee&&(ee=Ce,zt=qt)});let Te=Cn(String(ot.length+1),"wn",M[zt][0],M[zt][1],4,7,-9,-9,null);Te.el.style.background=sn[o.key],Te.el.style.color=o.key==="B"?"#111":"#fff",Te.el.style.borderColor=o.key==="B"?"#111":"#fff",Te.hid=o.key!=="A",ot.push(Te)}),Xt[o.key]={tube:F,edge:k,badges:Y,mat:P,arrows:G,shell:K,nums:ot,rp:M,ri:c,stops:o.stops||null,name:o.name}});let rn=new ei;et.add(rn);let Xn="",Je=new He({color:3809036,roughness:.5,emissive:2757125,emissiveIntensity:.4}),dn=new He({color:16777215,roughness:.8});function yi(o){let c=(o||[]).map(g=>g.w).join("|");if(c!==Xn){for(Xn=c;rn.children.length;)rn.children.pop().geometry.dispose();(o||[]).forEach(g=>(g.lines||[]).forEach(M=>{if(!M||M.length<2)return;let b=M.map(F=>new W(Rt(F[0]),Bt(F[0],F[1])+1.2,Ht(F[1]))),w=new ri(b),P=Math.max(24,b.length*3);rn.add(new ae(new Hi(w,P,1.05,6),dn)),rn.add(new ae(new Hi(w,P,.9,6),Je))})),Ue=!0}}let Ks=new ei;et.add(Ks);let Qc=0;function zp(o){for(;Ks.children.length;){let c=Ks.children.pop();c.geometry.dispose(),c.material.dispose()}if(Qc=0,o&&o.pts&&o.pts.length>1){let c=o.pts,g=!!o.ask;for(let M=1;M<c.length;M++){let b=c[M-1],w=c[M],P=Math.max(8,Math.ceil(Math.hypot(w[0]-b[0],w[1]-b[1])/3)),F=[];for(let U=0;U<=P;U++){let Z=U/P,V=b[0]+(w[0]-b[0])*Z,Y=b[1]+(w[1]-b[1])*Z;F.push(new W(Rt(V),Bt(V,Y)+2+Math.sin(Math.PI*Z)*4,Ht(Y)))}let k=new ri(F),D=g?Math.max(4,Math.round(k.getLength()/6)):1;for(let U=0;U<D;U+=g?2:1){let Z=[];for(let V=0;V<=8;V++)Z.push(k.getPoint((U+V/8)/D));Ks.add(new ae(new Hi(new ri(Z),g?8:P*4,.85,6),new He({color:g?"#b3261e":"#111111",roughness:.5,emissive:g?"#5a0d08":"#000000",emissiveIntensity:g?.35:0})))}Qc++}}Ue=!0}let Sa=null,th=null;function eh(){if(typeof je<"u"&&je)return;let o=th||Sa;Object.keys(Xt).forEach(c=>{let g=Xt[c],M=!o||c===o;g.mat.opacity=M?1:.15,g.edge&&(g.edge.material.opacity=M?.9:.1),g.shell&&(g.shell.opacity=M?.95:.12),(g.nums||[]).forEach(b=>{b.hid=!(o?c===o:c==="A")}),g.badges.forEach(b=>{b.el.style.opacity=M?1:.25})}),Ue=!0}let Po=new mo,Io=new jt;function Ku(o){if(!xn.length)return null;let c=B.domElement.getBoundingClientRect();Io.set((o.clientX-c.left)/c.width*2-1,-(o.clientY-c.top)/c.height*2+1),Po.setFromCamera(Io,j);let g=Po.intersectObjects(xn,!1)[0];return g?g.object.userData.key:null}function Hp(o){let c=B.domElement.getBoundingClientRect();Io.set((o.clientX-c.left)/c.width*2-1,-(o.clientY-c.top)/c.height*2+1),Po.setFromCamera(Io,j);let g=Po.intersectObject(ms,!1)[0];return g?[g.point.x+a/2,g.point.z+l/2]:null}function Yi(o){o!==th&&(th=o,eh(),t.onWay&&t.onWay(o))}let Gp=o=>`rgb(${o.map(c=>c|0).join(",")})`,Vp=[[0,"the highest ground"],[1,"a ridge"],[2,"low ground"],[3,"lower ground"],[4,"the lowest ground"]];R.innerHTML="<b>LEGEND</b>"+Vp.map(([o,c])=>{let g=en.indexOf(o);return g<0?"":`<div class="r"><i style="background:${Gp(Ye[g])}"></i><span>${t.emo[g][0]}${p?"":": "+c}</span></div>`}).join("")+(p?'<div class="r"><i style="background:linear-gradient(#cfc8b8,#7d7566)"></i><span>The ground is the real terrain, '+Mt+". Emotion shows only as color.</span></div>":m?'<div class="r"><i style="background:linear-gradient(90deg,rgb(42,157,143),rgb(233,196,106),rgb(178,34,34))"></i><span>Your landscape: the land is built from your notes\u2019 emotions, not from the real land. Each note stays where you pinned it. Roads and place names are kept so you can find your way. Choose Real land to see the ground as it is.</span></div>':"")+(p?'<div class="r"><i style="background:rgba(120,160,120,.45);border:2px solid #2a9d8f"></i><span>Shaded patches: areas you drew on the place map, in their emotion\u2019s color.</span></div><div class="r"><i style="background:#8a8577"></i><span>The hinterlands: satellite image without color. No notes are near, so there is no information here.</span></div>':'<div class="r"><i style="background:rgb(140,135,127)"></i><span>Bare rock face: two distant emotions meet with no ridge of indifference between them, so getting across is a climb. A big move takes energy either way; most moves go through indifference.</span></div><div class="r"><i style="background:linear-gradient(90deg,rgb(42,157,143),rgb(27,42,143))"></i><span>How high or deep a note\u2019s ground goes follows its own words: strong ones (\u201Cnever\u201D, \u201Cfurious\u201D, \u201Ceveryone\u201D) go further, soft ones (\u201Ca little\u201D, \u201Csome\u201D, \u201Cfor now\u201D) less. Each emotion keeps its place in the order above.</span></div><div class="r"><i style="background:rgb(116,122,74)"></i><span>The hinterlands: trees, tall grass, and soil with no color. Your questions and notes are the data set that drives this landscape; no notes are near here, so the data set says nothing about this land.</span></div>')+(t.routes&&t.routes.length?t.routes.map(o=>`<div class="r"><i style="background:${sn[o.key]};border-color:#111;height:6px;margin-top:5px"></i><span><b style="display:inline;letter-spacing:0;font-size:12.5px">${o.key}</b> \xB7 ${o.name.replace(/[<>&]/g,"")}</span></div>`).join(""):"")+(t.spokes?'<div class="r"><i style="background:#222;height:2px;margin-top:7px"></i><span>Thin lines: from each question\u2019s flag to its notes.</span></div>':"")+((t.read||[]).length?'<div class="r"><i style="background:#111;border-radius:50%"></i><span>Numbered: what the landscape says'+(t.spokes?" (from Pattern Synthesis). Hover or tap a number to read it.":", read above the map.")+'</span></div><div class="r"><i style="background:#3a1f0c;height:6px;margin-top:5px;border:1px solid #fff;box-shadow:0 0 0 1px #bbb"></i><span>A brown line: a pattern you ticked under PATTERNS THAT RUN THROUGH IT.</span></div>':"")+(Dt?'<div class="r"><span>Notes and questions are left off this map: the landscape and the ways only. The green flag is '+(f?"the start":"the present")+"; the checkered flag is the goal. Walk a pathway stop by stop to see what may change along it.</span></div>":f?'<div class="r"><i style="background:#111;border-radius:50%"></i><span>Pins are notes in their emotion\u2019s color, where you placed them; black flags are questions.'+((t.notes||[]).some(o=>!String(o.t||"").trim())?" A pin with no number is a note with an emotion and no words; hover or tap it to see its number and emotion.":"")+" The green flag (START) is the note farthest from the goal; the checkered flag is the goal, at "+(f.name?f.name.replace(/[<>&]/g,""):"your location")+". North is at the back.</span></div>":'<div class="r"><i style="background:#111;border-radius:50%"></i><span>Pins are notes in their emotion\u2019s color; black flags are questions.'+((t.notes||[]).some(o=>!String(o.t||"").trim())?" A pin with no number is a note with an emotion and no words; hover or tap it to see which.":"")+" The green flag is the present; the checkered flag is the goal. \u2190 PRESENT and FUTURE \u2192 run along the front; \u2191 HELP and \u2193 HINDER run back to front.</span></div>")+(Wn?'<div class="r"><i style="background:#fff;border:2px dashed #111;border-radius:50%"></i><span>A dashed ring: a cluster, notes from three or more people with the same emotion about the same thing. A faint dot: a note in no cluster. Tap a tag to read it; the list is under the map.</span></div>':"")+'<div class="r"><span style="color:#666">Drag to turn, scroll or pinch to zoom. '+(Dt?"Hover or tap the goal or a way to read it.":"Hover or tap a note, question, the goal, a number, or a way to read it.")+"</span></div>",(t.card||t.bare)&&(R.innerHTML='<details class="grlf"><summary>Legend</summary>'+R.innerHTML.replace("<b>LEGEND</b>","")+"</details>");let Bn=document.createElement("div");Bn.className="grfs fsleg";let Di=document.createElement("button");Di.type="button",Di.className="grfs fslb",Di.textContent="Hide legend";let nh=document.createElement("div");nh.className="grfs brand",nh.innerHTML="<b>THE BEAR CANYON METHOD</b> \xB7 BY OPERATIONAL COHERENCE",Di.onclick=o=>{o.stopPropagation();let c=!Bn.classList.contains("shut");Bn.classList.toggle("shut",c),Di.textContent=c?"Legend":"Hide legend",ci=!1,vn()},[Bn,Di,nh].forEach(o=>d.appendChild(o));let ih=()=>{Bn.innerHTML="";let o=R.cloneNode(!0);o.style.display="",o.querySelectorAll("details").forEach(c=>{c.open=!0}),Bn.appendChild(o)},Lo=document.createElement("button"),qn=document.createElement("button");Lo.className=qn.className="bt",Lo.textContent="Reset view",qn.textContent="Full screen";let Pn=document.createElement("button");Pn.className="bt tpb",Pn.textContent="Play the tour",Pn.dataset.st="play";let br=document.createElement("button");br.className="bt tpe",br.textContent="End tour";let js=document.createElement("button"),Qs=document.createElement("button");js.className=Qs.className="bt tpn",js.textContent="\u2039 Back",Qs.textContent="Next \u203A",js.title="The stop before",Qs.title="The next stop";let Ui=document.createElement("div");Ui.className="tourbar",Ui.appendChild(js),Ui.appendChild(Pn),Ui.appendChild(Qs),Ui.appendChild(br),d.appendChild(Ui);let ys=(t.intro||[]).concat(t.read||[]),ba=(t.intro||[]).length,Zi=document.createElement("div");Zi.style.cssText="position:absolute;top:8px;right:8px;display:flex;gap:6px;z-index:3",[Lo,qn].forEach(o=>{o.style.position="static",Zi.appendChild(o)});let Vv=Zi;if(Zi.classList.add("rbar"),t.__tog){let o=document.createElement("div");o.className="bt rtog",o.style.position="static",o.setAttribute("role","group"),o.setAttribute("aria-label","Which land to show"),[["Real land",!1],["Your landscape",!0]].forEach(([c,g])=>{let M=document.createElement("button");M.type="button",M.textContent=c;let b=g===m;M.className=b?"on":"",M.setAttribute("aria-pressed",b?"true":"false"),M.title=g?"The land your notes build: their emotions shape it, as on a problem map. Your pins stay where you put them.":"The real ground at this place, with your notes pinned on it.",M.onclick=w=>{w.stopPropagation(),b||t.__tog(g)},o.appendChild(M)}),Zi.insertBefore(o,Zi.firstChild)}(t.card||ys.length<2)&&(Ui.style.display="none"),t.card&&(qn.style.display="none"),d.appendChild(Zi);let Er=document.createElement("button");Er.type="button",Er.className="bt",Er.textContent="Download",Er.style.position="static",Zi.insertBefore(Er,Zi.firstChild);let Wp=!t.card&&ys.length>=2&&!!window.MediaRecorder&&!!HTMLCanvasElement.prototype.captureStream,Ji=document.createElement("div");Ji.className="dlm",Ji.style.display="none",Ji.innerHTML='<div class="dlh">DOWNLOAD, WITH THE LEGEND</div><button type="button" data-k="png">Picture of this view (PNG)</button>'+(Wp?'<button type="button" data-k="vid">Video of the tour</button>':""),d.appendChild(Ji);let sh=document.createElement("div");sh.className="recb",sh.textContent="\u25CF RECORDING \xB7 the video downloads when the tour ends",d.appendChild(sh),Er.onclick=o=>{o.stopPropagation(),Ji.style.display=Ji.style.display==="none"?"flex":"none"},d.addEventListener("pointerdown",o=>{o.target.closest&&o.target.closest(".dlm,.bt")||(Ji.style.display="none")}),Ji.onclick=o=>{let c=o.target.closest("button");c&&(o.stopPropagation(),Ji.style.display="none",c.dataset.k==="png"?qp():Yp())};let rh=()=>{if(t.title)return t.title;let o=P=>{let F=P.cloneNode(!0);return F.querySelectorAll("span,button,i,a,.psum,.chev").forEach(k=>k.remove()),F.textContent.replace(/[+\u2212\u25BE\u25B8]\s*$/,"").replace(/\s+/g," ").trim()},c=i.closest&&i.closest(".secb"),g=c&&c.previousElementSibling;if(g&&/plab/.test(g.className)&&o(g))return o(g);let M=i.closest&&i.closest(".coa"),b=M&&M.querySelector(".hd b");if(b&&b.textContent.trim())return b.textContent.trim();let w=i;for(let P=0;P<30&&w;P++){let F=w.previousElementSibling;for(;F;){let k=F.matches&&F.matches(".plab,.gsec,h2,h3")?[F]:F.querySelectorAll?[].slice.call(F.querySelectorAll(".plab,h2,h3")):[],D=Z=>!(Z.style&&Z.style.display==="none")&&getComputedStyle(Z).display!=="none",U=k.filter(D)[k.filter(D).length-1];if(U){let Z=U.cloneNode(!0);Z.querySelectorAll(".psum,.chev,button").forEach(Y=>Y.remove());let V=Z.textContent.replace(/[+\u2212\u25BE\u25B8]\s*$/,"").replace(/\s+/g," ").trim();if(V)return V}F=F.previousElementSibling}w=w.parentElement}return"The landscape"},Xp=()=>[].slice.call(R.querySelectorAll(".r")).map(o=>{let c=o.querySelector("i"),g=o.textContent.replace(/\s+/g," ").trim();if(!g||/^Drag to turn/.test(g))return null;let M=null;if(c){let b=getComputedStyle(c);M={bg:b.backgroundColor,img:b.backgroundImage,br:b.borderTopColor,bw:parseFloat(b.borderTopWidth)||0,round:parseFloat(b.borderTopLeftRadius)>4,h:Math.min(12,c.offsetHeight||12)}}return{c:M,t:g}}).filter(Boolean);function No(o,c,g){let M=String(c).split(/\s+/),b=[],w="";return M.forEach(P=>{let F=w?w+" "+P:P;o.measureText(F).width>g&&w?(b.push(w),w=P):w=F}),w&&b.push(w),b}function Do(o,c,g,M){let b=18*c,w=g>760*c?2:1,P=(g-b*2-(w-1)*24*c)/w,F=Xp(),k=0;o.font=`${12.5*c}px Helvetica,Arial,sans-serif`;let D=F.map(G=>({r:G,L:No(o,G.t,P-36*c)})),U=16*c,Z=Math.ceil(D.length/w),V=[0,0];D.forEach((G,L)=>{let it=w===2&&L>=Z?1:0,ft=b+it*(P+24*c),mt=V[it]+30*c;if(M){if(G.r.c){let ot=G.r.c;o.save();let Pt=ft,Et=mt+2*c,zt=26*c,ee=ot.h*c;if(/gradient/.test(ot.img)){let Te=o.createLinearGradient(0,Et,0,Et+ee);Te.addColorStop(0,"#cfc8b8"),Te.addColorStop(1,"#7d7566"),o.fillStyle=Te}else o.fillStyle=ot.bg&&!/rgba\(0, 0, 0, 0\)/.test(ot.bg)?ot.bg:"#ccc";o.beginPath(),ot.round?o.arc(Pt+ee/2,Et+ee/2,ee/2,0,7):o.rect(Pt,Et,zt,ee),o.fill(),ot.bw&&(o.lineWidth=ot.bw*c,o.strokeStyle=ot.br,o.stroke()),o.restore()}o.fillStyle="#333",o.textBaseline="top",o.font=`${12.5*c}px Helvetica,Arial,sans-serif`,G.L.forEach((ot,Pt)=>o.fillText(ot,ft+(G.r.c?36*c:0),mt+Pt*U))}V[it]+=G.L.length*U+6*c}),k=Math.max(V[0],V[1])+30*c;let Y=[(f?T.textContent+". ":"")+"Landscape after Vigneaux (2026) and Juarrero (2023).","The Bear Canyon Method is free to use; attribution to Operational Coherence is required. operationalcoherence.com/bcm \xB7 "+new Date().toISOString().slice(0,10)];o.font=`${11*c}px Helvetica,Arial,sans-serif`;let K=[];return Y.forEach(G=>No(o,G,g-b*2).forEach(L=>K.push(L))),M&&(o.fillStyle="#222",o.font=`bold ${11*c}px Helvetica,Arial,sans-serif`,o.textBaseline="top",o.fillText("LEGEND",b,10*c),o.fillStyle="#666",o.font=`${11*c}px Helvetica,Arial,sans-serif`,K.forEach((G,L)=>o.fillText(G,b,k+L*15*c))),k+K.length*15*c+14*c}function ju(o,c,g,M,b,w,P,F){let k=B.domElement;o.drawImage(k,g,M,b*c,w*c);let D=y.getBoundingClientRect();if(o.save(),o.beginPath(),o.rect(g,M,b*c,w*c),o.clip(),[].slice.call(y.children).forEach(U=>{let Z=getComputedStyle(U);if(Z.display==="none"||Z.visibility==="hidden"||+Z.opacity<.05)return;if(U.classList.contains("ldr")){let zt=/translate\(([-\d.]+)px,\s*([-\d.]+)px\)\s*rotate\(([-\d.]+)rad\)/.exec(U.style.transform||"");if(!zt)return;let ee=+zt[1],Te=+zt[2],Se=+zt[3],qt=parseFloat(U.style.width)||0;o.strokeStyle="rgba(255,255,255,.7)",o.lineWidth=3*c,o.beginPath(),o.moveTo(g+ee*c,M+Te*c),o.lineTo(g+(ee+Math.cos(Se)*qt)*c,M+(Te+Math.sin(Se)*qt)*c),o.stroke(),o.strokeStyle="rgba(20,20,20,.8)",o.lineWidth=1*c,o.stroke();return}let V=U.getBoundingClientRect();if(!V.width)return;let Y=g+(V.left-D.left)*c,K=M+(V.top-D.top)*c,G=V.width*c,L=V.height*c,it=U.textContent.trim();if(!it)return;let ft=/opacity\(([\d.]+)\)/.exec(U.style.filter||"");o.globalAlpha=(+Z.opacity||1)*(ft?+ft[1]:1);let mt=Z.backgroundColor,ot=mt&&!/rgba\(0, 0, 0, 0\)|transparent/.test(mt),Pt=Math.min(L/2,(parseFloat(Z.borderTopLeftRadius)||0)*c);if(ot){o.fillStyle=mt,o.beginPath(),o.roundRect?o.roundRect(Y,K,G,L,Pt):o.rect(Y,K,G,L),o.fill();let zt=parseFloat(Z.borderTopWidth)||0;zt&&(o.lineWidth=zt*c,o.strokeStyle=Z.borderTopColor,o.stroke())}o.font=`${Z.fontWeight} ${parseFloat(Z.fontSize)*c}px ${Z.fontFamily}`,o.textBaseline="middle",o.textAlign="center";let Et=parseFloat(Z.letterSpacing)||0;try{o.letterSpacing=Et*c+"px"}catch{}ot||(o.strokeStyle="rgba(255,255,255,.95)",o.lineWidth=3.5*c,o.lineJoin="round",o.strokeText(it,Y+G/2,K+L/2+.5*c)),o.fillStyle=Z.color,o.fillText(it,Y+G/2,K+L/2+.5*c);try{o.letterSpacing="0px"}catch{}o.textAlign="left",o.globalAlpha=1}),P&&Jt.style.display==="block"){let U=(Jt.querySelector(".tt")||{}).textContent||"",Z=(Jt.querySelector(".tx")||{}).textContent||"",V=Math.min(620,b*.62)*c,Y=14*c;o.font=`bold ${17*c}px Helvetica,Arial,sans-serif`;let K=U?No(o,U,V-Y*2):[];o.font=`${15*c}px Helvetica,Arial,sans-serif`;let G=Z?No(o,Z,V-Y*2):[],L=Y*2+K.length*22*c+G.length*20*c+(K.length&&G.length?6*c:0),it=g+12*c,ft=M+14*c;o.fillStyle="rgba(255,255,255,.96)",o.fillRect(it,ft,V,L),o.strokeStyle="#222",o.lineWidth=c,o.strokeRect(it,ft,V,L),o.fillStyle="#111",o.textBaseline="top";let mt=ft+Y;o.font=`bold ${17*c}px Helvetica,Arial,sans-serif`,K.forEach(ot=>{o.fillText(ot,it+Y,mt),mt+=22*c}),K.length&&(mt+=6*c),o.font=`${15*c}px Helvetica,Arial,sans-serif`,o.fillStyle="#333",G.forEach(ot=>{o.fillText(ot,it+Y,mt),mt+=20*c})}F||ah(o,c,g,M,b,w),o.restore()}function Qu(o,c,g){o.save(),o.font=`bold ${12*c}px Helvetica,Arial,sans-serif`;try{o.letterSpacing="0px"}catch{}let M=o.measureText("THE BEAR CANYON METHOD \xB7 BY OPERATIONAL COHERENCE").width+48*1.4*c;return o.restore(),M<=g*c-36*c}function ah(o,c,g,M,b,w){o.save();let P="THE BEAR CANYON METHOD \xB7 BY OPERATIONAL COHERENCE";o.font=`bold ${12*c}px Helvetica,Arial,sans-serif`;try{o.letterSpacing=1.4*c+"px"}catch{}let F=o.measureText(P).width;if(Qu(o,c,b))o.fillStyle="rgba(255,255,255,.78)",o.fillRect(g+b*c-F-26*c,M+8*c,F+16*c,22*c),o.fillStyle="#222",o.textBaseline="middle",o.fillText(P,g+b*c-F-18*c,M+19*c);else{let k=["THE BEAR CANYON METHOD","BY OPERATIONAL COHERENCE"],D=Math.max.apply(null,k.map(Z=>o.measureText(Z).width)),U=g+b*c/2;o.fillStyle="rgba(255,255,255,.78)",o.fillRect(U-D/2-8*c,M+8*c,D+16*c,38*c),o.fillStyle="#222",o.textBaseline="middle",o.textAlign="center",k.forEach((Z,V)=>o.fillText(Z,U+.7*c,M+(19+16*V)*c)),o.textAlign="left"}try{o.letterSpacing="0px"}catch{}if(!w){o.restore();return}o.globalAlpha=.09,o.translate(g+b*c/2,M+w*c/2),o.rotate(-.32),o.font=`bold ${Math.max(28,b/17)*c}px Helvetica,Arial,sans-serif`,o.textAlign="center",o.fillStyle="#fff",o.fillText("THE BEAR CANYON METHOD",0,0),o.restore()}function td(o,c,g,M){o.fillStyle="#111";let b=15,w=M.toUpperCase();for(;b>9;b-=.5){o.font=`bold ${b*c}px Helvetica,Arial,sans-serif`;try{o.letterSpacing="0px"}catch{}if(o.measureText(w).width+w.length*1.6*c*b/15<=g-36*c)break}try{o.letterSpacing=1.6*c*b/15+"px"}catch{}o.textBaseline="middle",o.fillText(M.toUpperCase(),18*c,24*c);try{o.letterSpacing="0px"}catch{}o.strokeStyle="#222",o.lineWidth=c,o.beginPath(),o.moveTo(18*c,44*c),o.lineTo(g-18*c,44*c),o.stroke()}let ed=o=>"bcm-"+rh().toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"").slice(0,48)+"-"+new Date().toISOString().slice(0,10)+"."+o;function nd(o,c){let g=document.createElement("a");g.href=URL.createObjectURL(o),g.download=c,document.body.appendChild(g),g.click(),setTimeout(()=>{URL.revokeObjectURL(g.href),g.remove()},4e3)}function qp(){let o=B.getPixelRatio(),c=Math.max(2,o);B.setPixelRatio(c),vn(),Tt(),Sd();let g=B.domElement,M=g.clientWidth,b=g.clientHeight,w=g.width/M,P=rh(),F=document.createElement("canvas").getContext("2d"),k=Do(F,w,M*w,!1),D=52*w,U=document.createElement("canvas");U.width=Math.round(M*w),U.height=Math.round(b*w);let Z=U.getContext("2d");Z.fillStyle="#fff",Z.fillRect(0,0,U.width,U.height),ju(Z,w,0,0,M,b,!0,!0);let V=0,Y=U.height;try{let Pt=Z.getImageData(0,0,U.width,U.height).data,Et=U.width*4,zt=ee=>{for(let Te=ee*Et;Te<ee*Et+Et;Te+=4)if(Pt[Te]<238||Pt[Te+1]<238||Pt[Te+2]<238)return!0;return!1};for(;V<U.height&&!zt(V);)V++;for(;Y>V&&!zt(Y-1);)Y--;Y<=V&&(V=0,Y=U.height)}catch{}let K=Qu(F,w,M),G=K?0:44*w,L=14*w;V=Math.max(0,V-L-(K?34*w:0)),Y=Math.min(U.height,Y+L);let it=Y-V,ft=it/w,mt=document.createElement("canvas");mt.width=Math.round(M*w),mt.height=Math.round(D+G+it+k);let ot=mt.getContext("2d");ot.fillStyle="#fff",ot.fillRect(0,0,mt.width,mt.height),td(ot,w,mt.width,P),ot.drawImage(U,0,V,U.width,it,0,D+G,U.width,it),K?ah(ot,w,0,D,M,ft):(ah(ot,w,0,D-4*w,M,0),ot.save(),ot.globalAlpha=.09,ot.translate(M*w/2,D+G+it/2),ot.rotate(-.32),ot.font=`bold ${Math.max(28,M/17)*w}px Helvetica,Arial,sans-serif`,ot.textAlign="center",ot.fillStyle="#fff",ot.fillText("THE BEAR CANYON METHOD",0,0),ot.restore()),ot.save(),ot.translate(0,D+G+it),Do(ot,w,mt.width,!0),ot.restore(),B.setPixelRatio(o),vn(),Ue=!0;try{mt.toBlob(Pt=>{Pt&&nd(Pt,ed("png"))},"image/png")}catch{alert("This picture could not be saved: the map imagery would not allow it.")}}var Ea=null;function Yp(){if(Ea)return;un&&er(),lh();let o=!Bn.classList.contains("shut");o&&Di.onclick({stopPropagation(){}});let c=B.domElement,g=c.clientWidth,M=c.clientHeight,b=c.width/g,w=rh(),P=document.createElement("canvas").getContext("2d"),F=Do(P,b,g*b,!1),k=52*b,D=document.createElement("canvas");D.width=Math.round(g*b)&-2,D.height=Math.round(k+M*b+F)&-2;let U=document.createElement("canvas");U.width=D.width,U.height=Math.ceil(F),Do(U.getContext("2d"),b,D.width,!0);let Z=["video/mp4;codecs=avc1","video/webm;codecs=vp9","video/webm;codecs=vp8","video/webm"],V=Z.find(L=>MediaRecorder.isTypeSupported(L))||"",Y=D.captureStream(30),K=new MediaRecorder(Y,V?{mimeType:V,videoBitsPerSecond:8e6}:void 0),G=[];K.ondataavailable=L=>{L.data&&L.data.size&&G.push(L.data)},K.onstop=()=>{let L=K.mimeType||V||"video/webm";nd(new Blob(G,{type:L}),ed(/mp4/.test(L)?"mp4":"webm"))},Ea={cv:D,c:D.getContext("2d"),s:b,vw:g,h:M,TOP:k,bandCv:U,title:w,mr:K,legOpen:o,t0:performance.now()},d.classList.add("recording"),K.start(500)}function Zp(){let o=Ea;if(!un){Ea=null,d.classList.remove("recording");try{o.mr.stop()}catch{}o.legOpen&&Bn.classList.contains("shut")&&Di.onclick({stopPropagation(){}});return}let c=B.domElement;if(c.clientWidth!==o.vw||c.clientHeight!==o.h)return;let g=o.c;g.fillStyle="#fff",g.fillRect(0,0,o.cv.width,o.cv.height),td(g,o.s,o.cv.width,o.title),ju(g,o.s,0,o.TOP,o.vw,o.h,!0),g.drawImage(o.bandCv,0,o.TOP+o.h*o.s)}let vs=-1e9;for(let o=0;o<ue.length;o++)ue[o]>vs&&(vs=ue[o]);let Uo=[];[-a/2-16,a/2].forEach(o=>[me-30,vs+14].forEach(c=>[-l/2,l/2].forEach(g=>Uo.push(new W(o,c,g)))));function tr(){let o=new W(0,(me+vs)/2-6,8),c=new W(0,290,330).normalize(),g=440;for(let Z=0;Z<6;Z++){j.position.copy(o).addScaledVector(c,g),j.lookAt(o),j.updateMatrixWorld();let V=0;Uo.forEach(Y=>{let K=Y.clone().project(j);V=Math.max(V,Math.abs(K.x),Math.abs(K.y))}),g*=V/.99}j.position.copy(o).addScaledVector(c,g),j.lookAt(o),j.updateMatrixWorld();let M=1,b=-1,w=1,P=-1;Uo.forEach(Z=>{let V=Z.clone().project(j);M=Math.min(M,V.y),b=Math.max(b,V.y),w=Math.min(w,V.x),P=Math.max(P,V.x)});let F=new W(0,1,0).applyQuaternion(j.quaternion),k=new W(1,0,0).applyQuaternion(j.quaternion),D=Math.tan(j.fov*Math.PI/360)*g,U=F.multiplyScalar((M+b)/2*D).add(k.multiplyScalar((w+P)/2*D*j.aspect));o.add(U),j.position.copy(o).addScaledVector(c,g),_t.target.copy(o),_t.update(),Ue=!0}let Jt=document.createElement("div");Jt.className="tourcap",Jt.setAttribute("aria-live","polite"),d.appendChild(Jt);let un=null,Jp=new Dn({color:"#ffffff",transparent:!0,opacity:.95,depthTest:!1,depthWrite:!1}),id=new Dn({color:"#ffffff",transparent:!0,opacity:.3,depthTest:!1,depthWrite:!1}),Ms=new ei,$p=new ae(new fr(16,.9,8,72),Jp),Kp=new ae(new fr(16,3.4,8,72),id);[$p,Kp].forEach(o=>{o.rotation.x=-Math.PI/2,o.renderOrder=999,Ms.add(o)}),Ms.visible=!1,et.add(Ms);function wa(o){if(Ii.forEach(g=>g.el.classList.remove("tfoc")),!o||!o.at){Ms.visible=!1,Ue=!0;return}Ms.position.set(Rt(o.at[0]),Bt(o.at[0],o.at[1])+2,Ht(o.at[1])),Ms.visible=!0;let c={};(((o.title||"")+" "+(o.cap||o.text||"")).match(/\b[NP]\d+\b/g)||[]).forEach(g=>{c[g]=1}),Ii.forEach(g=>{/\bnl\b/.test(g.el.className)&&c[g.el.textContent.trim()]&&g.el.classList.add("tfoc")}),Ue=!0}function jp(o){if(!Ms.visible)return;let c=Math.sin(o/280);Ms.scale.setScalar(1+.07*c),id.opacity=.26+.14*c}let sd=o=>o<.5?2*o*o:1-Math.pow(-2*o+2,2)/2;function Qp(){let o=j.position.clone(),c=_t.target.clone();tr();let g=j.position.clone(),M=_t.target.clone();return j.position.copy(o),_t.target.copy(c),j.lookAt(c),[g,M]}function rd(o){let c=ys[o];if(o<ba||!c||c.grp==null||!t.actMean)return"";let g=ys[o-1];return(o===ba||!g||g.grp!==c.grp)&&t.actMean[c.grp]||""}function tm(o){let c=ys[o],g=t.groups||[];Jt.innerHTML='<div class="ta"></div><div class="tm"></div><div class="tt"></div><div class="tx"></div><div class="tp"><i></i></div>';let M=rd(o);Jt.querySelector(".tm").textContent=M,Jt.querySelector(".tm").style.display=M?"":"none",Jt.querySelector(".ta").textContent=c.act||g[c.grp]||"",Jt.querySelector(".tt").textContent=(o<ba?"":o-ba+1+" \xB7 ")+(c.title||""),Jt.querySelector(".tx").textContent=String(c.cap||c.text||"").replace(/\s*\(\s*(?:after\s+)?Vigneaux,?\s*2026\s*\)/g,"").replace(/\s+in Vigneaux \(2026\)/g,"")}let oh=!1;function er(){un&&(un=null,wa(null),d.classList.remove("touring"),_t.enabled=!0,Jt.style.display="none",Pn.textContent="Play the tour",Pn.dataset.st="play",Pn.title="",br.style.display=js.style.display=Qs.style.display="none",oh&&(oh=!1,d.classList.contains("fs")&&qn.onclick()),Kt.forEach(o=>o.el.classList.remove("on")),t.onHL&&t.onHL(null),ci=!1,tr(),Ue=!0)}function ad(){let o=un;!o||o.paused!=null||(o.paused=(performance.now()-o.start)/1e3,_t.enabled=!0,Pn.textContent="Play",Pn.dataset.st="play",Ue=!0)}function em(){let o=un;if(!o||o.paused==null)return;let c=o.legs[0];for(let g of o.legs)o.paused>=g.t0&&(c=g);c.a=[j.position.clone(),_t.target.clone()],o.start=performance.now()-c.t0*1e3,o.paused=null,_t.enabled=!1,Pn.textContent="Pause",Pn.dataset.st="pause",oe=null,ye(),Ue=!0}function lh(){if(un)return un.paused!=null?em():ad();!t.card&&!d.classList.contains("fs")&&(oh=!0,qn.onclick());let[o,c]=Qp(),g=o.distanceTo(c),M=ys.length,b=+window.gsmTourSlow||1,w=1.2*b,P=[],F=(U,Z)=>(Math.max(2.4,Math.min(6,((U.title||"")+" "+(U.cap||U.text||"")).split(/\s+/).length/3.3))+Math.min(5,rd(Z).split(/\s+/).filter(Boolean).length/3.6))*b,k=[j.position.clone(),_t.target.clone()];ys.forEach((U,Z)=>{if(!U.at){P.push({i:Z,a:k,b:[o.clone(),c.clone()],fly:w,hold:F(U,Z)}),k=[o.clone(),c.clone()];return}let V=new W(Rt(U.at[0]),Bt(U.at[0],U.at[1]),Ht(U.at[1])),Y=-.55+1.1*(M>1?Z/(M-1):.5),K=.74,G=Math.max(_t.minDistance+10,g*.55),L=V.clone().add(new W(Math.sin(K)*Math.sin(Y),Math.cos(K),Math.sin(K)*Math.cos(Y)).multiplyScalar(G)),it=V.clone().add(new W(0,G*.08,0));P.push({i:Z,a:k,b:[L,it],fly:w,hold:F(U,Z)}),k=[L,it]}),P.push({i:-1,a:k,b:[o,c],fly:1.4*b,hold:0});let D=0;P.forEach(U=>{U.t0=D,D+=U.fly+U.hold}),d.classList.add("touring"),un={legs:P,start:performance.now(),total:D,cur:-2,paused:null},_t.enabled=!1,Jt.style.display="block",Pn.textContent="Pause",Pn.dataset.st="pause",Pn.title="Escape also ends the tour",br.style.display=js.style.display=Qs.style.display="inline-block",oe=null,ye(),Ue=!0}function od(o){let c=un;if(!c)return;let g=c.legs.findIndex(w=>w.i===c.cur);g<0&&(g=0);let M=Math.max(0,Math.min(c.legs.length-1,g+o));if(M===c.legs.length-1&&o>0&&g===c.legs.length-2){er();return}let b=c.legs[M];b.a=[j.position.clone(),_t.target.clone()],c.start=performance.now()-b.t0*1e3,c.paused=null,c.cur=-2,_t.enabled=!1,Pn.textContent="Pause",Pn.dataset.st="pause",oe=null,ye(),Ue=!0}js.onclick=o=>{o.stopPropagation(),od(-1)},Qs.onclick=o=>{o.stopPropagation(),od(1)};function nm(o){let c=un;if(c.paused!=null){_t.update();return}let g=(o-c.start)/1e3;if(g>=c.total){er();return}let M=c.legs[0];for(let P of c.legs)g>=P.t0&&(M=P);if(jp(o),M.i!==c.cur)if(c.cur=M.i,wa(M.i>=0?ys[M.i]:null),M.i>=0){tm(M.i);let P=M.i-ba;Kt.forEach((F,k)=>F.el.classList.toggle("on",k===P)),t.onHL&&t.onHL(P>=0?P:null)}else Jt.style.display="none",Kt.forEach(P=>P.el.classList.remove("on")),t.onHL&&t.onHL(null);let b=sd(Math.min(1,(g-M.t0)/M.fly));j.position.lerpVectors(M.a[0],M.b[0],b),_t.target.lerpVectors(M.a[1],M.b[1],b),j.lookAt(_t.target);let w=Jt.querySelector(".tp i");w&&(w.style.width=(100*g/c.total).toFixed(1)+"%"),Ue=!0}var je=null;let vi=new ei;et.add(vi);let Ta=new He({color:"#f2b400",roughness:.4,emissive:"#5a3c00",emissiveIntensity:.35}),Aa=new Dn({color:"#111111"});_n(Ta,9),_n(Aa,8);let ch=new Dn({color:"#f2b400",transparent:!0,opacity:.5,depthTest:!1,depthWrite:!1,side:Gn}),ld=(o,c,g)=>{if(c===0)return"START";if(c===g-1)return"GOAL";let M=null,b=4.5;return t.notes.forEach(w=>{let P=Math.hypot(w.x-o[0],w.y-o[1]);P<b&&(b=P,M=w)}),M?{k:(t.np||"N")+M.k,n:M}:{k:"a turn",n:null}};function cd(o){let c=Xt[o];if(!c||!c.stops||c.stops.length<3)return null;let g=c.rp,M=[],b=[],w=0,P={};c.stops.forEach((D,U)=>{if(U&&Math.hypot(D[0]-c.stops[U-1][0],D[1]-c.stops[U-1][1])<3&&U<c.stops.length-1){(P[M.length-1]=P[M.length-1]||[]).push(D);return}let Z=-1,V=1e9;for(let Y=w;Y<g.length;Y++){let K=Math.hypot(g[Y][0]-D[0],g[Y][1]-D[1]);if(K<4.5){Z=Y;break}K<V&&(V=K,Z=Y)}U===c.stops.length-1&&(Z=g.length-1),U===0&&(Z=0),w=Z,M.push(D),b.push(Z)});let F=M.map((D,U)=>{let Z=ld(D,U,M.length);if(typeof Z=="string"||!P[U])return Z;let V=[Z.k];return P[U].forEach(Y=>{let K=ld(Y,1,3);typeof K!="string"&&K.n&&V.indexOf(K.k)<0&&V.push(K.k)}),{k:V.join(" + "),n:Z.n,all:V}}),k=M.length-2;if(k>9){let D=Math.min(7,Math.max(3,Math.round(k/7))),U=ft=>typeof F[ft]=="string"||!F[ft].n?null:F[ft].n.e,Z=[];for(let ft=1;ft<k;ft++)Z.push({at:ft,s:Math.hypot(M[ft+1][0]-M[ft][0],M[ft+1][1]-M[ft][1])+(U(ft)!==U(ft+1)?14:0)});let V=Z.sort((ft,mt)=>mt.s-ft.s).slice(0,D-1).map(ft=>ft.at).sort((ft,mt)=>ft-mt),Y=[],K=1;V.concat([k]).forEach(ft=>{let mt=[];for(let ot=K;ot<=ft;ot++)mt.push(ot);mt.length&&Y.push(mt),K=ft+1});let G=[M[0]],L=[0],it=[F[0]];return Y.forEach((ft,mt)=>{let ot=ft.reduce((Se,qt)=>Se+M[qt][0],0)/ft.length,Pt=ft.reduce((Se,qt)=>Se+M[qt][1],0)/ft.length,Et=[],zt={},ee=null,Te=1e9;ft.forEach(Se=>{let qt=F[Se];if(typeof qt=="string"||!qt.n)return;(qt.all||[qt.k]).forEach(Pe=>{Et.indexOf(Pe)<0&&Et.push(Pe)}),qt.n.e!=null&&(zt[qt.n.e]=(zt[qt.n.e]||0)+(qt.all?qt.all.length:1));let Ce=Math.hypot(qt.n.x-ot,qt.n.y-Pt);Ce<Te&&(Te=Ce,ee=qt.n)}),G.push([ot,Pt]),L.push(b[ft[ft.length-1]]),it.push({k:"Cluster "+(mt+1),n:ee,cl:{i:mt+1,ids:Et,E:zt,pts:ft.map(Se=>M[Se]),cx:ot,cy:Pt}})}),G.push(M[M.length-1]),L.push(b[b.length-1]),it.push(F[F.length-1]),{k:o,w:c,st:G,idx:L,names:it,ncl:Y.length,nstops:k}}return{k:o,w:c,st:M,idx:b,names:F}}let Ss=new ei;et.add(Ss);let wr=[];function im(o){for(;Ss.children.length;)Ss.children.pop().geometry.dispose();wr.forEach(c=>{c.hid=!0,c.el.style.display="none"}),wr=[],o.names.forEach(c=>{if(typeof c=="string"||!c.cl)return;let g=c.cl,M=Object.keys(g.E).sort((Y,K)=>g.E[K]-g.E[Y])[0],b=M!=null?`rgb(${t.emo[M][1].join(",")})`:"#555",w=Math.max(7,Math.min(60,Math.max(...g.pts.map(Y=>Math.abs(Y[0]-g.cx)))+6)),P=Math.max(7,Math.min(45,Math.max(...g.pts.map(Y=>Math.abs(Y[1]-g.cy)))+6)),F=[];for(let Y=0;Y<72;Y++){let K=Y/72*Math.PI*2,G=Math.max(1,Math.min(a-1,g.cx+Math.cos(K)*w)),L=Math.max(1,Math.min(l-1,g.cy+Math.sin(K)*P));F.push(new W(Rt(G),Bt(G,L),Ht(L)))}let k=new ri(F,!0),D=_n(new He({color:new ve(b),roughness:.8,opacity:1}),10),U=_n(new He({color:16777215,roughness:.9,opacity:.9}),9),Z=Math.max(14,Math.round(k.getLength()/7));for(let Y=0;Y<Z;Y++){let K=Y/Z,G=(Y+.55)/Z,L=new ae(we(k,3.6,3.4,12,K,G),U);L.renderOrder=23,L.userData.cl=g.i,Ss.add(L);let it=new ae(we(k,2.2,3.6,12,K,G),D);it.renderOrder=24,it.userData.cl=g.i,Ss.add(it)}let V=Cn(String(g.i),"wl",g.cx,Math.max(2,g.cy-P),4,7,-13,-13);V.el.style.background=b,V.el.style.color="#fff",V.el.style.borderColor="#fff",V.cl=g.i,wr.push(V)})}function hd(o){Ss.children.forEach(c=>{let g=c.userData.cl===o;c.material=c.material,c.visible=!0,c.material.opacity=g?1:.35}),wr.forEach(c=>{c.el.style.opacity=c.cl===o?"1":"0.45"})}let Oo=(o,c,g)=>{let M=o.filter((w,P)=>P%2===0||P===o.length-1).map(w=>new W(Rt(w[0]),Bt(w[0],w[1])+2+c*.4,Ht(w[1])));if(M.length<2)return null;M.length===2&&M.splice(1,0,M[0].clone().lerp(M[1],.5));let b=new ri(M);return{c:b,g:we(b,g*2.4,g>2.5?1.6:g>1.5?1.8:1.6)}};function hh(){for(;vi.children.length;){let o=vi.children.pop();o.geometry.dispose(),o.material!==Ta&&o.material!==Aa&&o.material!==ch&&o.material.dispose()}}let ud=0;function dd(o){let c=window.gsmNav;if(!c)return;let g=ud;ud=o,!(c.busy()||o===g)&&(!g&&o?c.push("walk",()=>$i(),{h:i}):o?o>g?c.push("walkstep",()=>bs(g-1),{h:i,f:g}):c.dropWhile(M=>M.k==="walkstep"&&M.x&&M.x.h===i&&M.x.f>=o):c.dropLast(M=>M.k==="walk"&&M.x&&M.x.h===i))}let sm=o=>{let c=String(o).slice((t.np||"N").length);return t.notes.find(g=>String(g.k)===c)||null};function uh(o,c){let g=o.names[c],M=o.st.length-1,b={i:c,n:M,k:o.k,goal:c===M,x:o.st[c]?o.st[c][0]:null,y:o.st[c]?o.st[c][1]:null,name:typeof g=="string"?g:g.k,ks:[],E:{},cl:!1};if(typeof g!="string"){let w=g.cl?g.cl.ids:g.n?g.all||[g.k]:[];b.cl=!!g.cl,b.nt=[],w.forEach(P=>{let F=sm(P);F&&(b.ks.push(+F.k),b.nt.push({id:(t.np||"N")+F.k,t:String(F.t||""),e:F.e,emo:F.e!=null&&t.emo[F.e]?t.emo[F.e][0].toLowerCase():null,rgb:F.e!=null&&t.emo[F.e]?"rgb("+t.emo[F.e][1].join(",")+")":null}),F.e!=null&&(b.E[F.e]=(b.E[F.e]||0)+1))})}return b}let nr=document.createElement("div");nr.className="wnp",d.appendChild(nr);let dh=o=>String(o??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");function rm(o){nr.innerHTML='<div class="wnph">THE NOTES HERE</div>'+o.ks.map(c=>{let g=t.notes.find(M=>String(M.k)===String(c));return g?'<div class="wnr"><b>'+dh((t.np||"N")+g.k)+"</b>"+(g.e!=null?' <span class="wne" style="background:rgb('+t.emo[g.e][1].join(",")+')"></span>'+t.emo[g.e][0].toLowerCase():"")+" \xB7 "+dh(String(g.t||"").replace(/\s+/g," "))+"</div>":""}).join("")}function fd(o,c,g,M){let b=Jt.querySelector(".wk"),w=o.names,P=F=>typeof F=="string"?F:F.k;if(w.forEach((F,k)=>{if(k){let U=document.createElement("i");U.textContent="\u203A",b.appendChild(U)}let D=document.createElement("span");D.textContent=P(F),D.className=g?"dn":k===c?"at":k===c-1?"fr":k<c?"dn":"",D.title=k?"Go to stop "+k:"The start",D.onclick=U=>{U.stopPropagation(),bs(k)},b.appendChild(D)}),t.onAhead){let F=document.createElement("i");F.textContent="\u203A",b.appendChild(F);let k=document.createElement("span");k.textContent="LOOKING AHEAD",k.className=g?M&&M.names&&M.names.length>1?"dn":"at":"",k.title="What the landscape may be disposed to do, if this pathway is followed to the end",k.onclick=D=>{D.stopPropagation(),Tr(0)},b.appendChild(k),g&&M&&M.names&&M.names.length>1&&M.names.forEach((D,U)=>{let Z=document.createElement("i");Z.textContent="\u203A",b.appendChild(Z);let V=document.createElement("span");V.textContent=D,V.className=U===M.step?"at":U<M.step?"dn":"",V.onclick=Y=>{Y.stopPropagation(),Tr(U)},b.appendChild(V)})}}function bs(o){let c=je;if(!c)return;let g=c.st.length;o=Math.max(0,Math.min(g-1,o)),c.i=o,c.ah=null,dd(o+1),hh();let M=c.w.ri,b=c.idx[Math.max(0,o-1)],w=c.idx[o];if(o&&b>0){let V=Oo(c.w.rp.slice(0,b+1),M,.9);V&&vi.add(new ae(V.g,_n(new He({color:c.k==="B"?"#666666":sn[c.k]||"#111",roughness:.8}),7)))}let P=o?Oo(c.w.rp.slice(b,Math.max(b+2,w+1)),M,2.1):null;if(P){vi.add(new ae(P.g,Ta)),vi.add(new ae(P.g.clone(),ch));let V=Oo(c.w.rp.slice(b,Math.max(b+2,w+1)),M,3.6);V&&vi.add(new ae(V.g,Aa));let Y=P.c.getLength(),K=Math.max(0,1-13/Y);vi.add(new ae(we(P.c,11,1.9,16,K,1,!0),Ta)),vi.add(new ae(we(P.c,14.5,1.8,16,Math.max(0,K-1.5/Y),1,!0),Aa))}vi.children.forEach(V=>{V.renderOrder=V.material===Ta?22:V.material===Aa?21:V.material===ch?19:20});let F=c.names,k=F[o],D=F[Math.max(0,o-1)];wa({at:c.st[o],title:(o?[D,k]:[k]).map(V=>typeof V=="string"?"":V.k).join(" ")}),c.ncl&&hd(k&&k.cl?k.cl.i:-1);let U=uh(c,o),Z=null;if(t.onStop)try{Z=t.onStop(U)}catch{Z=null}else if(t.onWalk)try{t.onWalk(o,g-1)}catch{}pd(c,o,U,Z),Jt.scrollTop=0,Es.disabled=o<=0,ws.textContent=o>=g-1?t.onAhead?"Look ahead \u203A":"Done":"Next \u203A",xd(o),ph(),Ue=!0}function pd(o,c,g,M){let b=o.st.length,w=o.names[c];if(_d(!1),fd(o,c,!1),Jt.querySelector(".ta").textContent="PATHWAY "+o.k+(c?" \xB7 STOP "+c+" OF "+(b-1)+" \xB7 "+(g.goal?"THE GOAL":String(g.name).toUpperCase()):" \xB7 START \xB7 THE LANDSCAPE AS IT IS NOW"),M)Jt.querySelector(".tx").innerHTML=M.story||"",Jt.querySelector(".wbk").innerHTML=(M.blocks||[]).map(P=>'<div class="wb1"><span class="wbl">'+dh(P.lab)+"</span> "+P.html+"</div>").join("");else{let P=typeof w=="string"?null:w.n;Jt.querySelector(".tx").textContent=w==="GOAL"?t.goalText||"The goal.":P?String(P.t||"").slice(0,220):""}nr.classList.remove("on"),Ts.classList.toggle("off",!g.ks.length||!!(M&&M.said)),Ts.textContent="The notes here",rm(g)}function Tr(o){let c=je;if(!c||!t.onAhead)return;let g=null;try{g=t.onAhead(o)}catch{g=null}if(!g){$i();return}c.ah=g,hh(),wa(null),c.ncl&&hd(-1);let M=Oo(c.w.rp,c.w.ri,1.2);if(M){let b=new ae(M.g,_n(new He({color:c.k==="B"?"#666666":sn[c.k]||"#111",roughness:.8}),7));b.renderOrder=20,vi.add(b)}md(c,g),Jt.scrollTop=0,Es.disabled=!1,ws.textContent=g.max&&g.step<g.max?"Next \u203A":"Done",xd(c.st.length+(g.step||0)),ph(),Ue=!0}function md(o,c){_d(!0),fd(o,-1,!0,c),Jt.querySelector(".ta").textContent="PATHWAY "+o.k+" \xB7 LOOKING AHEAD, IF THIS PATHWAY IS FOLLOWED TO THE END"+(c.label?" \xB7 "+c.label:c.max?" \xB7 STEP "+c.step+" OF "+c.max:""),Jt.querySelector(".tx").innerHTML=c.story||"",Jt.querySelector(".wbk").innerHTML=c.side||"",nr.classList.remove("on"),Ts.classList.add("off")}function am(o){if(!t.card)return;Jt.style.removeProperty("height"),Jt.style.removeProperty("overflow-y");let c=0,g=()=>{c=Math.max(c,Jt.offsetHeight)};for(let b=0;b<o.st.length;b++){let w=uh(o,b),P=null;if(t.onStop)try{P=t.onStop(w)}catch{P=null}pd(o,b,w,P),g()}for(let b=0;b<(o.na||0);b++){let w=null;try{w=t.onAhead(b,"text")}catch{w=null}w&&(md(o,w),g())}let M=Math.max(160,Math.round(window.innerHeight*.45));c=Math.min(M,c||M),o.capH=c,Jt.style.setProperty("height",c+"px","important"),Jt.style.setProperty("overflow-y","auto","important")}function om(){Jt.style.removeProperty("height"),Jt.style.removeProperty("overflow-y")}let fh=new W;function ph(){let o=je;if(!o)return;if(d.classList.contains("capdock")){Jt.style.top="",(d.classList.contains("fs")||d.classList.contains("cfs"))&&Math.abs(Jt.offsetHeight+16-(d._capH||0))>2&&vn();return}let c=B.domElement.clientWidth,g=B.domElement.clientHeight,M=parseFloat(B.domElement.style.marginLeft)||0,b=o.idx[Math.max(0,o.i-1)],w=o.idx[o.i],P=[];for(let L=b;L<=w;L+=Math.max(1,Math.floor((w-b)/12)))P.push(o.w.rp[L]);P.push(o.w.rp[w]);let F=P.map(L=>(fh.set(Rt(L[0]),Bt(L[0],L[1])+2,Ht(L[1])).project(j),[M+(fh.x*.5+.5)*c,(-fh.y*.5+.5)*g])),k=Jt.offsetWidth,D=Jt.offsetHeight,U=d.clientWidth,Z=d.clientHeight,V=18,Y=[[M+12,44],[M+12,Z-D-12],[U-k-12,Z-D-12],[U-k-12,44]],K=Y[0],G=1e9;Y.forEach(([L,it])=>{let ft=F.filter(([mt,ot])=>mt>L-V&&mt<L+k+V&&ot>it-V&&ot<it+D+V).length;ft<G&&(G=ft,K=[L,it])}),Jt.style.left=Math.max(M+4,K[0])+"px",Jt.style.right="auto",Jt.style.top=Math.max(4,K[1])+"px"}let Ar=null;function lm(){!t.card||Ar||(Ar={fs:!d.classList.contains("fs"),leg:!Bn.classList.contains("shut"),z:_t.enableZoom,p:_t.enablePan},Ar.fs&&(ih(),d.classList.add("fs"),document.documentElement.style.overflow="hidden"),d.classList.add("console"),Bn.classList.add("shut"),Di.textContent="Legend",_t.enableZoom=!1,_t.enablePan=!1,ci=!1,vn())}function cm(){if(!Ar)return;let o=Ar;Ar=null,d.classList.remove("console"),_t.enableZoom=o.z,_t.enablePan=o.p,nr.classList.remove("on"),o.leg&&(Bn.classList.remove("shut"),Di.textContent="Hide legend"),o.fs&&(d.classList.remove("fs"),document.documentElement.style.overflow="",qn.textContent="Full screen"),ci=!1,vn()}function gd(o){un&&er(),o=o||Sa||"A";let c=cd(o);if(!c)return;if(t.onWalkStart)try{t.onWalkStart(o,c.names.map((b,w)=>w?uh(c,w):null))}catch{}let g=cd(o)||c;je=g,d.classList.add("walking"),oe=null,ye(),lm(),Object.keys(Xt).forEach(b=>{let w=Xt[b];w.mat.opacity=b===g.k?.22:.06,w.edge&&(w.edge.material.opacity=b===g.k?.15:.05),w.shell&&(w.shell.opacity=.05),(w.nums||[]).forEach(P=>{P.hid=!0}),w.badges.forEach(P=>{P.el.style.opacity=.2})}),g.ncl&&im(g);let M=0;if(t.onAhead)try{let b=t.onAhead(0,!0);M=b?b.names&&b.names.length?b.names.length:1:0}catch{M=0}g.na=M,Qe.min=0,Qe.max=String(g.st.length-1+M),am(g),vn(),bs(0)}_t.addEventListener("end",()=>{je&&ph()});function $i(){if(je){for(Fo(!1),je=null,dd(0),hh();Ss.children.length;)Ss.children.pop().geometry.dispose();if(wr.forEach(o=>{o.hid=!0,o.el.style.display="none"}),wr=[],wa(null),d.classList.remove("walking"),Jt.style.display="none",om(),Jt.innerHTML="",Jt.style.top="",Jt.style.right="",eh(),xh(),t.onWalk)try{t.onWalk(null)}catch{}cm(),Ue=!0}}let Ra=document.createElement("div");Ra.className="walkbar";let Ca=document.createElement("button"),Es=document.createElement("button"),ws=document.createElement("button"),Rr=document.createElement("button"),Ts=document.createElement("button");Ca.className="bt wpl",Es.className="bt",Rr.className="bt wend",ws.className="bt wnx",Ts.className="bt wnts",Es.textContent="\u2039 Back",ws.textContent="Next \u203A",Rr.textContent="\u2715",Rr.title="End the walk (Esc)",Rr.setAttribute("aria-label","End the walk"),Ts.textContent="The notes here",[Es,ws,Rr,Ts].forEach(o=>{o.type="button",Ra.appendChild(o)}),Ca.type="button";let Qe=document.createElement("input");Qe.type="range",Qe.className="wsld",Qe.step="1",Qe.min="0",Qe.max="2",Qe.value="0",Qe.setAttribute("aria-label","Move along the pathway"),Ra.insertBefore(Qe,Es);let mh=0,gh=!1;function xd(o){gh=!0,Qe.value=String(o);let c=(o-+Qe.min)/Math.max(1,+Qe.max-+Qe.min);Qe.style.setProperty("--p",(100*c).toFixed(1)+"%"),gh=!1}function hm(){mh=0;let o=je;if(!o)return;let c=+Qe.value,g=o.st.length;if(c<=g-1)(o.ah||o.i!==c)&&bs(c);else{let M=c-g;(!o.ah||o.ah.step!==M)&&Tr(M)}}Qe.addEventListener("input",o=>{o.stopPropagation(),!gh&&(Qe.style.setProperty("--p",(100*(+Qe.value-+Qe.min)/Math.max(1,+Qe.max-+Qe.min)).toFixed(1)+"%"),mh||(mh=requestAnimationFrame(hm)))}),["pointerdown","click","keydown"].forEach(o=>Qe.addEventListener(o,c=>c.stopPropagation()));function _d(o){(Ra.parentNode!==Jt||!Jt.querySelector(":scope > .wrow"))&&(Jt.innerHTML='<div class="wk"></div><div class="ta"></div><div class="wrow"><div class="tx"></div><div class="wbk"></div></div>',Jt.appendChild(Ra)),Jt.querySelector(".wk").innerHTML="",Jt.querySelector(".ta").textContent="",Jt.querySelector(".tx").innerHTML="",Jt.querySelector(".wbk").innerHTML="",Jt.querySelectorAll(".tx, .wbk").forEach(c=>c.classList.toggle("wah",o))}let As=!1,Pa=null,ir=document.createElement("div");ir.className="wplb",ir.innerHTML="<i></i>";function yd(o){let c=ir.firstChild;if(c.style.transition="none",c.style.width="0%",!o){ir.style.display="none";return}ir.parentNode!==Jt&&Jt.appendChild(ir),ir.style.display="block",c.offsetWidth,c.style.transition="width "+o+"ms linear",c.style.width="100%"}function Fo(o){As=!!o,clearTimeout(Pa),Pa=null,yd(0),Ca.textContent=As?"\u275A\u275A Pause":"\u25B6 Play",Ca.title=As?"Pause the walk":"Play the walk on its own",d.classList.toggle("wplaying",As)}function um(){if(clearTimeout(Pa),Pa=null,!As||!je)return;let o=je;if(o.ah&&!(o.ah.max&&o.ah.step<o.ah.max)){Fo(!1);return}let c=Jt.querySelector(".tx"),g=c?c.textContent.length:300,M=Math.min(14e3,5e3+g*12);yd(M),Pa=setTimeout(()=>{As&&je===o&&ws.onclick({stopPropagation(){}})},M)}Ca.onclick=o=>{o.stopPropagation(),je&&(Fo(!As),As&&um())},Fo(!1),Es.onclick=o=>{o.stopPropagation();let c=je;c&&(c.ah?c.ah.max&&c.ah.step>c.ah.min?Tr(c.ah.step-1):bs(c.st.length-1):bs(c.i-1))},ws.onclick=o=>{o.stopPropagation();let c=je;c&&(c.ah?c.ah.max&&c.ah.step<c.ah.max?Tr(c.ah.step+1):$i():c.i>=c.st.length-1?t.onAhead?Tr(0):$i():bs(c.i+1))},Rr.onclick=o=>{o.stopPropagation(),$i()},Ts.onclick=o=>{o.stopPropagation();let c=nr.classList.toggle("on");Ts.textContent=c?"Hide the notes":"The notes here"};let Ia=document.createElement("div");Ia.className="wad",Ia.innerHTML='<span class="wadt">See the dynamics of change in action</span>',d.appendChild(Ia);let sr=document.createElement("button");sr.type="button",sr.className="bt wgo",sr.style.position="static",sr.textContent="Walk through it and look ahead",Ia.appendChild(sr);function xh(){let o=Sa||"A",c=Xt[o]&&Xt[o].stops&&Xt[o].stops.length>=3;Ia.style.display=t.card&&c?"":"none",sr.title="Pathway "+o+", stop by stop, then what the landscape may be disposed to do if it is followed to the end"}sr.onclick=o=>{o.stopPropagation(),je?$i():gd()},document.addEventListener("keydown",o=>{!je||!i.isConnected||o.target!==Qe&&(o.key==="ArrowRight"?(o.preventDefault(),ws.onclick(o)):o.key==="ArrowLeft"?(o.preventDefault(),Es.onclick(o)):o.key==="Escape"&&$i())}),xh(),Pn.onclick=o=>{o.stopPropagation(),lh()},br.onclick=o=>{o.stopPropagation(),er()},d.addEventListener("pointerdown",o=>{un&&!(o.target.closest&&o.target.closest(".bt,.grfs"))&&ad()}),Lo.onclick=()=>{un&&er(),ci=!1,tr()},qn.onclick=()=>{let o=!d.classList.contains("fs");o&&ih(),ci=!1,d.classList.toggle("fs",o),t.onFs&&t.onFs(o,d),qn.textContent=o?"Close full screen":"Full screen",document.documentElement.style.overflow=o?"hidden":"",vn()};let vd=o=>{if(o.key!=="Escape")return;un?er():d.classList.contains("fs")&&qn.onclick();let c=d.classList.contains("fs");qn.textContent==="Close full screen"!==c&&(qn.textContent=c?"Close full screen":"Full screen",c||(document.documentElement.style.overflow=""),ci=!1,vn())};document.addEventListener("keydown",vd);let Ue=!0,Cr=!0,Md=0,_h=!1;function vn(){let o=d.classList.contains("fs"),c=o?window.innerWidth:d.clientWidth;if(!c)return;let g=t.card&&i.closest(".gtfs-on"),M=(o||g)&&d.classList.contains("capdock"),b=o?window.innerHeight:Math.round(g?Math.max(M?520:420,window.innerHeight*(M?1:.78)-(M?72:0)):Math.max(c<480&&!t.card?240:300,Math.min(t.card?520:620,c*(t.card?.62:.56))));d.classList.toggle("cfs",!!g),g&&ih(),R.style.display=x.style.display=g?"none":"";let w=(o||g)&&!Bn.classList.contains("shut")?Math.min(340,Math.round(c*.86)):0,P=Math.max(200,c-w);typeof Jt<"u"&&(Jt.style.right=M?"12px":Jt.style.right);let F=M&&typeof Jt<"u"?Jt.offsetHeight+16:0,k=Math.max(240,b-F-(F&&B.domElement.offsetTop||0));d._capH=F,d.style.height=o?"":b+"px",B.setSize(P,k),B.domElement.style.marginLeft=w+"px",y.style.left=w+"px",T.style.left=w+6+"px",typeof Jt<"u"&&(Jt.style.left=w+12+"px"),typeof Ui<"u"&&(Ui.style.left=w+P/2+"px",Ui.style.bottom=F?F+14+"px":"");let D=d.querySelector(".fslay");D&&(D.style.left=w+12+"px",D.style.maxWidth=Math.max(220,P*.62)+"px"),j.aspect=P/k,j.fov=30,j.updateProjectionMatrix(),Md=c,typeof tr=="function"&&!ci&&tr(),Ue=!0}let Bo=window.ResizeObserver?new ResizeObserver(vn):null;Bo&&Bo.observe(d),window.addEventListener("resize",vn);let ci=!1;_t.addEventListener("start",()=>{ci=!0}),_t.addEventListener("change",()=>{Ue=!0,oe||(re.style.display="none")});let ko=new W,Oi=new W,yh=new W;function Sd(){let o=B.domElement.clientWidth,c=B.domElement.clientHeight,g=[],M=[],b=new W(0,1,0).applyQuaternion(j.quaternion);Ii.forEach(D=>{if(!D.head||D.hid||D.off||(Oi.copy(D.head).project(j),Oi.z>1))return;yh.copy(D.head).addScaledVector(b,2.8).project(j);let U=1.5*Math.max(3,Math.hypot((yh.x-Oi.x)*.5*o,(yh.y-Oi.y)*.5*c));M.push({o:D,x:(Oi.x*.5+.5)*o,y:(-Oi.y*.5+.5)*c,r:U})});let w=[];Vt.forEach(D=>{Oi.copy(D).project(j),Oi.z<=1&&w.push([(Oi.x*.5+.5)*o,(-Oi.y*.5+.5)*c])});let P=(D,U,Z,V,Y)=>{if(D.el.textContent==="GOAL")return 0;let K=0;for(let G of w)G[0]>U-3&&G[0]<U+V+3&&G[1]>Z-3&&G[1]<Z+Y+3&&(K+=30);return K},F=(D,U,Z,V)=>{let Y=0;for(let K of g)D<K[0]+K[2]&&D+Z>K[0]&&U<K[1]+K[3]&&U+V>K[1]&&(Y+=Math.min(D+Z,K[0]+K[2])-Math.max(D,K[0])+1);return Y},k=(D,U,Z,V,Y)=>{let K=0;if(!D.isN)return 0;for(let G of M){if(G.o===D)continue;let L=Math.max(U,Math.min(G.x,U+V)),it=Math.max(Z,Math.min(G.y,Z+Y));(L-G.x)**2+(it-G.y)**2<(G.r+1)**2&&(K+=40+G.r)}return K};Ii.map(D=>(ko.copy(D.v).project(j),D.sx=(ko.x*.5+.5)*o,D.sy=(-ko.y*.5+.5)*c,{o:D,x:D.sx+(D.rt&&o<560?-(D.el.offsetWidth||0)-6:D.ax)-(D.cen?(D.el.offsetWidth||0)/2:0),y:D.sy+D.ay,off:ko.z>1})).sort((D,U)=>U.o.pri-D.o.pri||D.o.sy-U.o.sy).forEach(D=>{let U=D.o,Z=/\bside\b/.test(U.el.className);if(U.hid||D.off||!Z&&(D.x<-24||D.x>o+24||D.y<-24||D.y>c+24)){U.el.style.display="none",U.ld&&(U.ld.style.display="none");return}U.el.style.display="";let V=U.el.offsetWidth||30,Y=U.el.offsetHeight||16,K=D.x,G=D.y;if(!/\bside\b/.test(U.el.className)&&(F(K,G,V,Y)||k(U,K,G,V,Y)||P(U,K,G,V,Y))){let ot=U.sx,Pt=U.sy,Et=4,zt=[];[0,1,2,3].forEach(Se=>{let qt=Se*(Y+2);zt.push([D.x,D.y-qt-0],[ot+Et+qt,Pt-Y/2],[ot-Et-V-qt,Pt-Y/2],[ot-V/2,Pt-Et-Y-qt],[ot-V/2,Pt+Et+qt],[ot+Et+qt*.7,Pt-Et-Y-qt*.7],[ot-Et-V-qt*.7,Pt-Et-Y-qt*.7],[ot+Et+qt*.7,Pt+Et+qt*.7],[ot-Et-V-qt*.7,Pt+Et+qt*.7])});let ee=null,Te=1e9;for(let Se=0;Se<zt.length;Se++){let[qt,Ce]=zt[Se];if(qt<2||qt+V>o-2||Ce<2||Ce+Y>c-2)continue;let Pe=F(qt,Ce,V,Y)*20+k(U,qt,Ce,V,Y)*20+P(U,qt,Ce,V,Y)*20+Se;if(Pe<Te&&(Te=Pe,ee=zt[Se]),Pe===Se)break}ee&&(K=ee[0],G=ee[1])}if(U.isN){let ot=j.position.distanceTo(U.v),Pt=j.position.distanceTo(_t.target),Et=Math.max(0,Math.min(1,(ot-Pt*.95)/(Pt*.4))),zt=(1-.35*Et).toFixed(2);U.el.style.filter=zt==="1.00"?"":"opacity("+zt+")"}K=Math.max(2,Math.min(o-V-2,K)),Z&&(G=Math.max(2,Math.min(c-Y-2-0,G))),Z&&o<560?g.push([K-8,G-6,V+16,Y+12]):g.push([K,G,V,Y]),U.el.style.transform=`translate(${K.toFixed(1)}px,${G.toFixed(1)}px)`;let L=Math.max(K,Math.min(U.sx,K+V)),it=Math.max(G,Math.min(U.sy,G+Y)),ft=Math.hypot(L-U.sx,it-U.sy);if(Math.hypot(K-D.x,G-D.y)>3&&ft>7&&!Z){U.ld||(U.ld=document.createElement("div"),U.ld.className="ldr",y.insertBefore(U.ld,y.firstChild));let ot=3.5,Pt=ft-ot;U.ld.style.display="block",U.ld.style.width=Pt.toFixed(1)+"px";let Et=Math.atan2(it-U.sy,L-U.sx);U.ld.style.transform=`translate(${(U.sx+Math.cos(Et)*ot).toFixed(1)}px,${(U.sy+Math.sin(Et)*ot).toFixed(1)}px) rotate(${Et.toFixed(3)}rad)`,U.ld.style.opacity=U.el.style.opacity||""}else U.ld&&(U.ld.style.display="none")})}let Rs=null,Pr=null,rr=null,vh={};t.notes.forEach(o=>{vh[o.k]=o.e});let ar=[];function bd(){if(Cr){if(!i.isConnected){Ed();return}un?nm(performance.now()):_t.update(),Pr&&wd(performance.now()),rr&&mm(performance.now()),ar.fade&&ar.fade(performance.now()),!!(t.card&&i.closest(".gtfs-on"))!==_h&&(Ue=!0);{let o=Jt.style.display==="block"||d.classList.contains("walking");if(o!==d.classList.contains("capdock")&&(d.classList.toggle("capdock",o),Jt.style.top=Jt.style.right="",vn(),o&&vn(),Ue=!0),o&&(d.classList.contains("fs")||d.classList.contains("cfs"))&&Math.abs(Jt.offsetHeight+16-(d._capH||0))>2&&(vn(),Ue=!0),o){let c=Jt.querySelector(".wk .at"),g=Jt.querySelector(".wk");c&&g&&g._at!==c&&(g._at=c,g.scrollLeft=Math.max(0,c.offsetLeft-g.clientWidth/2))}}Ue&&d.clientWidth&&(Kt.forEach(o=>o.rim&&o.rim.quaternion.copy(j.quaternion)),(d.clientWidth!==Md||!!(t.card&&i.closest(".gtfs-on"))!==_h)&&!d.classList.contains("fs")&&(_h=!!(t.card&&i.closest(".gtfs-on")),vn()),Tt(),Sd(),Ue=!1),Ea&&Zp(),requestAnimationFrame(bd)}}function Ed(){if(Cr){Cr=!1,Bo&&Bo.disconnect(),window.removeEventListener("resize",vn),document.removeEventListener("keydown",vd),document.removeEventListener("click",Ge,!0),B.dispose();try{B.forceContextLoss()}catch{}}}vn(),tr(),bd(),Ut();let Cs=null;function dm(o){if(Cs&&(et.remove(Cs),Cs.material.alphaMap.dispose(),Cs.material.dispose(),Cs=null),Ue=!0,o==null||o<0||o>=de)return;let c=document.createElement("canvas");c.width=H.w,c.height=H.h;let g=c.getContext("2d"),M=g.createImageData(H.w,H.h);for(let P=0;P<H.h;P++)for(let F=0;F<H.w;F++){let k=(P*H.w+F)*(de+3),D=Ee(.2,.5,H.a[k+o])*Ee(.1,.4,H.a[k+de])+(o===hn?H.a[k+de+2]:0),U=(P*H.w+F)*4;M.data[U]=M.data[U+1]=M.data[U+2]=Math.round(255*(1-Math.min(1,D))),M.data[U+3]=255}g.putImageData(M,0,0);let b=new si(c),w=new Dn({color:855309,transparent:!0,opacity:.62,alphaMap:b,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4});Cs=new ae(Lt,w),Cs.renderOrder=1,et.add(Cs)}let zo=(o,c,g)=>{let M=Math.max(0,Math.min(Ft-1.001,c/a*(Ft-1))),b=Math.max(0,Math.min(At-1.001,g/l*(At-1))),w=M|0,P=b|0,F=M-w,k=b-P,D=(U,Z)=>o[Z*Ft+U];return D(w,P)*(1-F)*(1-k)+D(w+1,P)*F*(1-k)+D(w,P+1)*(1-F)*k+D(w+1,P+1)*F*k};function wd(o){let c=Pr;if(!c)return;let g=c.dur?sd(Math.min(1,(o-c.t0)/c.dur)):1,M=g-c.f;c.f=g;for(let b=0;b<Ft*At;b++)Oe.setY(b,c.old[b]+(ue[b]-c.old[b])*g);Oe.needsUpdate=!0,Lt.computeVertexNormals(),c.ops.forEach(b=>b(M)),Ue=!0,g>=1&&(Pr=null,Lt.computeBoundingSphere(),Lt.computeBoundingBox(),c.walls.forEach(b=>{b.geometry.dispose(),b.geometry=va(b.userData.wall)}),c.done())}function fm(o){if(ar.splice(0).forEach(Y=>{et.remove(Y),Y.material.alphaMap.dispose(),Y.material.dispose()}),!o)return;let c=240,g=Math.max(2,Math.round(c*l/a)),M=new Float32Array(c*g);for(let Y=0;Y<g;Y++)for(let K=0;K<c;K++)M[Y*c+K]=o(K/(c-1)*a,Y/(g-1)*l);let b=new Float32Array(M.length);for(let Y=0;Y<g;Y++)for(let K=0;K<c;K++){let G=0,L=0;for(let it=-2;it<=2;it++)for(let ft=-2;ft<=2;ft++){let mt=K+ft,ot=Y+it;mt>=0&&ot>=0&&mt<c&&ot<g&&(G+=M[ot*c+mt],L++)}b[Y*c+K]=G/L}let w=!1,P=Y=>{let K=document.createElement("canvas");K.width=c,K.height=g;let G=K.getContext("2d"),L=G.createImageData(c,g);for(let it=0;it<b.length;it++){let ft=Math.round(255*Math.max(0,Math.min(1,Y(b[it]))));L.data[4*it]=L.data[4*it+1]=L.data[4*it+2]=ft,L.data[4*it+3]=255,b[it]>.5&&(w=!0)}return G.putImageData(L,0,0),new si(K)},F=P(Y=>1-Ee(.3,.55,Y)),k=P(Y=>1-Math.min(1,Math.abs(Y-.45)/.07));if(!w){F.dispose(),k.dispose();return}let D=(Y,K,G)=>new Dn({color:Y,transparent:!0,opacity:0,alphaMap:K,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-G,polygonOffsetUnits:-G*2}),U=new ae(Lt,D(855309,F,3)),Z=new ae(Lt,D(16777215,k,4));U.renderOrder=2,Z.renderOrder=3,et.add(U),et.add(Z),ar.push(U,Z);let V=performance.now();ar.fade=Y=>{let K=(Y-V)/1e3,G=K<.35?K/.35:K<2.2?1:Math.max(0,1-(K-2.2)/1.2);U.material.opacity=.5*G,Z.material.opacity=.95*G,Ue=!0,G<=0&&K>1&&(ar.fade=null,ar.splice(0).forEach(L=>{et.remove(L),L.material.alphaMap.dispose(),L.material.dispose()}))}}function pm(o,c,g){Pr&&(Pr.dur=0,wd(performance.now()));let M=ue,b=ue,w=H.a;ue=o.hGrid,o.EF&&o.EF.a.length===H.a.length&&(H.a=o.EF.a);let P=(L,it)=>zo(ue,L+a/2,it+l/2)-zo(b,L+a/2,it+l/2),F=new Set,k=new Be,D=[],U=[];et.traverse(L=>{if(!(L.isMesh||L.isLine||L.isPoints)||L.userData.fix||L.geometry===Lt)return;if(L.userData.wall){U.push(L);return}if(L.isInstancedMesh){let ot=[];for(let Pt=0;Pt<L.count;Pt++)L.getMatrixAt(Pt,k),ot.push(P(k.elements[12],k.elements[14]));D.push(Pt=>{for(let Et=0;Et<L.count;Et++)L.getMatrixAt(Et,k),k.elements[13]+=ot[Et]*Pt,L.setMatrixAt(Et,k);L.instanceMatrix.needsUpdate=!0});return}let it=L.position;if(L.geometry&&L.geometry.attributes.position&&it.lengthSq()<1e-9&&L.parent&&L.parent.position.lengthSq()<1e-9){if(F.has(L.geometry))return;F.add(L.geometry);let ot=L.geometry.attributes.position,Pt=new Float32Array(ot.count),Et=!1;for(let zt=0;zt<ot.count;zt++)Pt[zt]=P(ot.getX(zt),ot.getZ(zt)),Math.abs(Pt[zt])>1e-4&&(Et=!0);Et&&D.push(zt=>{for(let ee=0;ee<ot.count;ee++)ot.setY(ee,ot.getY(ee)+Pt[ee]*zt);ot.needsUpdate=!0,L.geometry.computeBoundingSphere()});return}let mt=P(it.x,it.z);Math.abs(mt)>1e-4&&D.push(ot=>{it.y+=mt*ot})}),Ii.forEach(L=>{if(L.el.classList.contains("side"))return;let it=P(L.v.x,L.v.z);Math.abs(it)>1e-4&&D.push(ft=>{L.v.y+=it*ft})});let Z=[];(c.notes||[]).forEach(L=>{L.e!=null&&vh[L.k]!==L.e&&Z.push(L),vh[L.k]=L.e}),Pr={t0:performance.now(),dur:700,f:0,old:M,ops:D,walls:U,done:()=>fm(g||!Z.length?null:(L,it)=>{let ft=de+3,mt=(Math.round(it/l*(H.h-1))*H.w+Math.round(L/a*(H.w-1)))*ft,ot=0;if(w!==H.a)for(let Pt=0;Pt<de;Pt++)ot=Math.max(ot,Math.abs(H.a[mt+Pt]-w[mt+Pt]));return Math.min(1,Math.abs(zo(ue,L,it)-zo(b,L,it))/1.5+ot*4)})},Ue=!0;let V={},Y=[];(o.tiles||[]).concat(rr?rr.list.slice(rr.i):[]).forEach(L=>{V[L.k]||(V[L.k]=1,Y.push(L))});let K=Z.length?Z:c.notes.filter(L=>L.e!=null),G=L=>{let it=1e9;return K.forEach(ft=>{it=Math.min(it,Math.hypot(ft.x-L.x,ft.y-L.y))}),it};Y.forEach(L=>{L.d=G(L)}),Y.sort((L,it)=>L.d-it.d),rr=Y.length?{G:o,list:Y,i:0,up:0}:null}function mm(o){let c=rr;if(!c)return;let g=performance.now(),M=Math.min(400,Math.max(14,c.last?(o-c.last)*.6:14));for(c.last=o;c.i<c.list.length&&performance.now()-g<M;){try{c.G.paintTiles([c.list[c.i]])}catch{}c.i++}let b=c.i>=c.list.length;(b||o-c.up>140)&&(c.up=o,Ze.needsUpdate=!0,Ke.normalMap&&(Ke.normalMap.needsUpdate=!0),Ke.userData.mt&&(Ke.userData.mt.needsUpdate=!0),Ue=!0),b&&(rr=null)}function gm(o){return p||!Cr||!o?Promise.resolve(!1):new Promise(c=>{setTimeout(()=>{if(!Cr)return c(!1);let M=null;if(!Rs){let b=w=>{if(!w)return null;let P=document.createElement("canvas");return P.width=w.width,P.height=w.height,P.getContext("2d").drawImage(w,0,0),P};Rs={tcv:b(Ze.image),ncv:Ke.normalMap?b(Ke.normalMap.image):null,mcv:Ke.userData.mt?b(Ke.userData.mt.image):null},Ze.image=Rs.tcv,Rs.ncv&&(Ke.normalMap.image=Rs.ncv),Rs.mcv&&(Ke.userData.mt.image=Rs.mcv)}try{M=Kc(document.createElement("div"),Object.assign({},o,{dataView:t.dataView,__ground:1,__into:Rs,__prev:{hGrid:ue,EF:H},__hneu:dt}))}catch{M=null}if(!M||!M.hGrid||M.hGrid.length!==ue.length)return c(!1);pm(M,o,o.__quick),c(!0)},30)})}function xm(o){Mr.forEach(c=>{let g=!o||c.q===o;c.st.visible=c.hd.visible=g,c.sp&&(c.sp.visible=g),c.lo.off=!g,c.lo.el.style.opacity=g?"":"0",c.lo.el.style.pointerEvents=g?"":"none"}),Ue=!0}let Ir=null,La=null;function _m(o){o&&o.print&&La==null?(La=Bn.classList.contains("shut")?1:0,Bn.classList.add("shut"),ci=!0,vn()):!o&&La!=null&&(La||Bn.classList.remove("shut"),La=null,vn()),$t.forEach(P=>{P.visible=!(o&&o.print)}),xs.visible=!(o&&o.bg),ya&&(ya.visible=!(o&&o.noref));{let P=o&&o.zoom||1;j.zoom!==P&&(j.zoom=P,j.updateProjectionMatrix())}if(!o){Ir&&(et.background=Ir,Ir=null),be=!1,tr(),ci=!1;return}ci=!0,be=!!o.bg,Ir=Ir||et.background,et.background=o.bg?new ve(o.bg):Ir;let c=(o.az||0)*Math.PI/180,g=(o.el||41.3)*Math.PI/180,M=new W(Math.sin(c)*Math.cos(g),Math.sin(g),Math.cos(c)*Math.cos(g)),b=Math.tan(j.fov*Math.PI/360),w=(P,F)=>{j.position.copy(P).addScaledVector(M,F),_t.target.copy(P),j.lookAt(P),j.updateMatrixWorld()};if(o.at){let P=o.at[0],F=o.at[1];w(new W(Rt(P),Bt(P,F),Ht(F)),Math.max(_t.minDistance,(o.span||190)/2/(b*j.aspect)))}else{let P=new W(0,(me+vs)/2,0),F=440,k=o.bg?[]:Uo.slice();if(o.bg)for(let D=0;D<=12;D++)[[D/12*a,0],[D/12*a,l/2],[D/12*a,l],[0,D/12*l],[a,D/12*l]].forEach(U=>k.push(new W(Rt(U[0]),Bt(U[0],U[1])+(U[1]?0:10),Ht(U[1]))));for(let D=1;D<16;D++)for(let U=1;U<12;U++){let Z=D/16*a,V=U/12*l;k.push(new W(Rt(Z),Bt(Z,V),Ht(V)))}for(let D=0;D<8;D++){w(P,F);let U=9,Z=-9,V=9,Y=-9;k.forEach(L=>{let it=L.clone().project(j);U=Math.min(U,it.x),Z=Math.max(Z,it.x),V=Math.min(V,it.y),Y=Math.max(Y,it.y)});let K=new W(0,1,0).applyQuaternion(j.quaternion),G=new W(1,0,0).applyQuaternion(j.quaternion);P.add(K.multiplyScalar((V+Y)/2*b*F)).add(G.multiplyScalar((U+Z)/2*b*F*j.aspect)),F*=Math.max(Z-U,(Y-V)/(o.band||1))/2/.96}w(P,F)}_t.update(),Ue=!0}function ym(){let o=t.notes.map(w=>[w.x,w.y,1]).concat([[t.GOAL.x,t.GOAL.y,Math.max(4,t.notes.length/5)]]),c=null,g=46*Math.PI/180,M=Math.tan(g),b=Math.max(1,vs-Ie);for(let w=0;w<360;w+=15){if(Math.abs(Math.sin(w*Math.PI/180))>.51)continue;let P=w*Math.PI/180,F=Math.sin(P),k=Math.cos(P),D=0,U=0,Z=0,V=0;o.forEach(K=>{U+=K[2];let G=Bt(K[0],K[1])+5;for(let L=4;L<420;L+=4){let it=K[0]+F*L,ft=K[1]+k*L;if(it<0||ft<0||it>a||ft>l)break;if(Bt(it,ft)>G+L*M)return}D+=K[2]});for(let K=-1;K<=1;K+=.05){let G=a/2+k*K*a/2,L=l/2-F*K*l/2;for(;G>=0&&L>=0&&G<=a&&L<=l;G+=F*3,L+=k*3);Z+=Bt(Math.max(0,Math.min(a,G)),Math.max(0,Math.min(l,L)))-Ie,V++}let Y=D/U-.75*Z/V/b-.4*Math.abs(F)-4e-4*Math.min(w,360-w);(!c||Y>c.sc)&&(c={sc:Y,az:w,seen:D/U})}return c}function vm(){if(p)return[];let o=4,c=j.position.x+a/2,g=j.position.z+l/2,M=j.position.y,b=(G,L)=>{let it=Math.max(0,Math.min(H.w-1,Math.round(G/a*(H.w-1)))),ft=Math.max(0,Math.min(H.h-1,Math.round(L/l*(H.h-1)))),mt=(ft*H.w+it)*(de+3);return{p:ot=>H.a[mt+ot],st:H.a[mt+de],gap:H.a[mt+de+1],rb:H.a[mt+de+2]}},w=(G,L)=>Math.hypot(Bt(G+2,L)-Bt(G-2,L),Bt(G,L+2)-Bt(G,L-2))/4,P=(G,L)=>{let it=0,ft=0;for(let mt=-1;mt<=1;mt++)for(let ot=-1;ot<=1;ot++)it+=Bt(G+mt*5,L+ot*5),ft++;return it/ft},F=(G,L)=>{let it=Bt(G,L)+1.2,ft=c-G,mt=g-L,ot=Math.hypot(ft,mt),Pt=ft/ot,Et=mt/ot,zt=(M-it)/ot;if((Bt(G+Pt*3,L+Et*3)-Bt(G,L))/3>zt*.8)return 0;for(let ee=3;ee<ot;ee+=3){let Te=G+Pt*ee,Se=L+Et*ee;if(Te<0||Se<0||Te>a||Se>l)return 1;if(Bt(Te,Se)>it+ee*zt)return 0}return 1},k=(G,L,it,ft)=>{let mt=0,ot=0;for(let Pt=-2;Pt<=2;Pt++)for(let Et=-2;Et<=2;Et++){let zt=G+Pt*it/2,ee=L+Et*it/2;if(zt<0||ee<0||zt>a||ee>l){ot++;continue}mt+=ft(zt,ee),ot++}return mt/ot},D=Math.max(1,vs-Ie),U=[],Z=[[t.GOAL.x,t.GOAL.y,34],[t.START.x,t.START.y,20]],V=(G,L,it,ft)=>{let mt=null;for(let ot=14;ot<=l-12;ot+=o)for(let Pt=14;Pt<=a-14;Pt+=o){if(Z.some(ee=>Math.hypot(ee[0]-Pt,ee[1]-ot)<ee[2]))continue;let Et=L(Pt,ot);if(!(Et>it))continue;let zt=Et*(.3+.7*Ee(8,40,Math.min(Pt,ot,a-Pt,l-ot)));mt&&zt<=mt.v||F(Pt,ot)&&k(Pt,ot,ft||8,F)>(ft?.75:.6)&&(mt={v:zt,x:Pt,y:ot})}mt&&(U.push({k:G,at:[mt.x,mt.y],v:mt.v}),Z.push([mt.x,mt.y,30]))},Y=G=>en.indexOf(G),K=(G,L,it)=>{let ft=Y(G);return ft<0?()=>0:(mt,ot)=>k(mt,ot,9,(Pt,Et)=>{let zt=b(Pt,Et);return zt.p(ft)>.6&&zt.st>.35?1:0})>=.55?(L?(vs-P(mt,ot))/D:(P(mt,ot)-Ie)/D)+.2:0};V("rock",(G,L)=>k(G,L,6,(it,ft)=>b(it,ft).gap>.5?1:0),.3),hn>=0&&V("ridge",(G,L)=>{let it=k(G,L,6,(ft,mt)=>b(ft,mt).rb>.6?1:0);return it>=.6?it+(P(G,L)-Ie)/D*.2:0},.5),hn>=0&&!U.some(G=>G.k==="ridge")&&V("ridge",K(1,0),.2),V("hole",K(4,1),.2,12),V("raised",K(0,0),.2);{let G=K(2,1),L=K(3,1);V("hollow",(it,ft)=>Math.max(G(it,ft),L(it,ft)),.2,16)}return V("canyon",(G,L)=>{let it=P(G,L),ft=0;for(let mt=0;mt<8;mt++){let ot=mt*Math.PI/8,Pt=Math.cos(ot),Et=Math.sin(ot),zt=qt=>{let Ce=-1e9;for(let Pe=8;Pe<=24;Pe+=4){let le=G+Pt*Pe*qt,ge=L+Et*Pe*qt;if(le<0||ge<0||le>a||ge>l)break;Ce=Math.max(Ce,Bt(le,ge))}return Ce-it},ee=Math.min(zt(1),zt(-1));if(ee<5)continue;let Te=0,Se=0;for(let qt of[-28,-21,-14,-7,7,14,21,28]){let Ce=G-Et*qt,Pe=L+Pt*qt,le=Ce<0||Pe<0||Ce>a||Pe>l?12:Bt(Ce,Pe)-it;Te=Math.max(Te,le),Se=Math.max(Se,-le)}ft=Math.max(ft,ee-Te*1.2-Math.max(0,Se-16)*.8)}return ft},7),V("scree",(G,L)=>k(G,L,8,(it,ft)=>{let mt=b(it,ft),ot=w(it,ft);return mt.st<.22&&mt.gap<.1&&mt.rb<.1&&ot>.55?1:0}),.5),V("hinter",(G,L)=>{let it=k(G,L,14,(ft,mt)=>b(ft,mt).st<.04&&ct(ft,mt)>z&&w(ft,mt)<.5?1:0);return it>=.7?it+Math.min(1,ct(G,L)/80)*.5:0},.6),U.forEach(G=>{let L=/hole|hollow|canyon/.test(G.k),it=(ft,mt,ot)=>Math.max(mt,Math.min(ot,ft));G.el=G.k==="canyon"?58:L?46:36,G.aim=[it(G.at[0],48,a-48),it(G.at[1],L?40:44,l-(L?44:50))]}),U}function Mm(o){return j.updateMatrixWorld(),o.map(c=>{let g=new W(Rt(c[0]),Bt(c[0],c[1])+(c[2]||0),Ht(c[1])).project(j);return[(g.x+1)/2,(1-g.y)/2]})}return{emo:dm,cluster:Sr,loops:yi,hoses:zp,_pose:_m,_best:ym,_marks:vm,_see:Mm,_spots(){return{n:t.notes.map(o=>[o.x,o.y,o.e]),start:[t.START.x,t.START.y],goal:[t.GOAL.x,t.GOAL.y]}},hoseCount(){return Qc},focusQ:xm,tour:lh,touring(){return!!un},paused(){return!!un&&un.paused!=null},hl(o){oe||(Kt.forEach((c,g)=>c.el.classList.toggle("on",g===o)),nt.length&&rt(o))},setWay(o){o!==Sa&&(Sa=o,je&&$i(),eh(),xh())},walk(o){gd(o)},walking(){return je?{k:je.k,i:je.i,n:je.st.length-1,names:je.names.map(o=>typeof o=="string"?o:o.k)}:null},walkStep(o){bs(o)},walkEnd(){$i()},hoverWay(o){Yi(o)},_isFs(){return d.classList.contains("fs")},_fsClose(){d.classList.contains("fs")&&qn.onclick()},_fsOpen(){d.classList.contains("fs")||qn.click()},repaint:gm,snap(){return Tt(),B.domElement.toDataURL("image/jpeg",.85)},height(){return d.offsetHeight},dispose:Ed}}var Ju=new Map;function kp(i){if(!i||i.elev!==void 0)return Promise.resolve();let t=[i.X0,i.Y0,i.k].map(e=>(+e).toFixed(7)).join("|");return Ju.has(t)||Ju.set(t,Hv(i)),$u.has(t)||$u.set(t,zv(i)),Promise.all([Ju.get(t).then(e=>{i.elev=e},()=>{i.elev=null}),$u.get(t).then(e=>{i.ref=e},()=>{i.ref=null})])}var $u=new Map;function zv(i){let s=Math.round(1082.3529411764705),r=340/i.k,a=Math.max(1,Math.min(18,Math.round(Math.log2(1600*1.3/r)))),l,h,u,f,p=()=>{let x=2**a;l=Math.floor(i.X0*x/256),h=Math.floor((i.X0+r)*x/256),u=Math.floor(i.Y0*x/256),f=Math.floor((i.Y0+230/i.k)*x/256)};for(p();(h-l+1)*(f-u+1)>64&&a>1;)a--,p();let m=2**a,d=1600/(r*m),y=s/(230/i.k*m),T="https://server.arcgisonline.com/ArcGIS/rest/services/Reference/",_=x=>new Promise(R=>{let O=document.createElement("canvas");O.width=1600,O.height=s;let C=O.getContext("2d"),z=(h-l+1)*(f-u+1),N=0,v=!1,A=()=>{!v&&--z<=0&&(v=!0,R(N?O:null))};setTimeout(()=>{v||(v=!0,R(N?O:null))},12e3);for(let Q=l;Q<=h;Q++)for(let X=u;X<=f;X++){let $=new Image;$.crossOrigin="anonymous",$.onload=()=>{try{C.drawImage($,(Q*256-i.X0*m)*d,(X*256-i.Y0*m)*y,256*d+1,256*y+1),N++}catch{}A()},$.onerror=A,$.src=T+x+"/MapServer/tile/"+a+"/"+X+"/"+Q}});return Promise.all([_("World_Transportation"),_("World_Boundaries_and_Places")]).then(([x,R])=>{if(!x&&!R)return null;let O=document.createElement("canvas");O.width=1600,O.height=s;let C=O.getContext("2d");return[x,R].forEach(z=>{z&&C.drawImage(z,0,0)}),O})}function Hv(i){let n=340/i.k,s=Math.max(1,Math.min(15,Math.round(Math.log2(640/n)))),r,a,l,h,u=()=>{let _=2**s;r=Math.floor(i.X0*_/256),a=Math.floor((i.X0+n)*_/256),l=Math.floor(i.Y0*_/256),h=Math.floor((i.Y0+230/i.k)*_/256)};for(u();(a-r+1)*(h-l+1)>36&&s>1;)s--,u();let f=2**s,p=(a-r+1)*256,m=(h-l+1)*256,d=document.createElement("canvas");d.width=p,d.height=m;let y=d.getContext("2d",{willReadFrequently:!0}),T=(a-r+1)*(h-l+1);return new Promise(_=>{let x=T,R=0,O=!1,C=()=>{if(O)return;if(O=!0,R<T)return _(null);let z;try{z=y.getImageData(0,0,p,m).data}catch{return _(null)}let N=new Float32Array(p*m);for(let $=0,tt=0;$<N.length;$++,tt+=4)N[$]=z[tt]*256+z[tt+1]+z[tt+2]/256-32768;let v=($,tt)=>{let ct=Math.max(0,Math.min(p-1.001,(i.X0+$/i.k)*f-r*256)),q=Math.max(0,Math.min(m-1.001,(i.Y0+tt/i.k)*f-l*256)),ht=ct|0,dt=q|0,at=ct-ht,St=q-dt,ut=(vt,Mt)=>N[Mt*p+vt];return ut(ht,dt)*(1-at)*(1-St)+ut(ht+1,dt)*at*(1-St)+ut(ht,dt+1)*(1-at)*St+ut(ht+1,dt+1)*at*St},A=1e9,Q=-1e9;for(let $=0;$<=40;$++)for(let tt=0;tt<=60;tt++){let ct=v(tt/60*340,$/40*230);A=Math.min(A,ct),Q=Math.max(Q,ct)}if(!isFinite(A)||Q-A>9e3)return _(null);let X=($,tt)=>v($,tt)-A;X.lo=A,X.hi=Q,_(X)};setTimeout(C,12e3);for(let z=r;z<=a;z++)for(let N=l;N<=h;N++){let v=new Image;v.crossOrigin="anonymous",v.onload=()=>{try{y.drawImage(v,(z-r)*256,(N-l)*256),R++}catch{}--x===0&&C()},v.onerror=()=>{--x===0&&C()},v.src="https://s3.amazonaws.com/elevation-tiles-prod/terrarium/"+s+"/"+z+"/"+N+".png"}})}var Fp=!1,Bp=["setWay","focusQ","cluster","loops","hoses"];function Gv(i,t){if(!t||!t.place||t.__ground)return Kc(i,t);let e=document.createElement("div");i.appendChild(e);let n={},s=null,r=!1,a=l=>{if(r||!s||!!l==!!t.dataView)return;Fp=!!l;let h=s._isFs();h&&s._fsClose(),s.dispose(),e.innerHTML="",t.dataView=!!l,Promise.resolve(l?kp(t.place):null).then(()=>{if(!r){if(s=Kc(e,t),t.__after)try{t.__after(e)}catch{}Bp.forEach(u=>{if(n[u]&&s[u])try{s[u](...n[u])}catch{}}),h&&s._fsOpen()}})};return t.__tog=a,t.dataView=Fp,s=Kc(e,t),new Proxy({},{get(l,h){if(h==="dispose")return()=>{r=!0,s&&s.dispose()};if(Bp.includes(h))return(...f)=>(n[h]=f,s[h](...f));let u=s[h];return typeof u=="function"?u.bind(s):u},has(l,h){return h in s}})}window.gsmRelief={mount:Gv,prep:kp,version:"r4"};})();
/*! Bundled license information:

three/build/three.core.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
